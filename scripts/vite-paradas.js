import { readFile, stat } from 'node:fs/promises'
import { normalizarParadas } from '../src/lib/transporte/normalizarParadas.js'
import { indexarDetalleParadas } from '../src/lib/transporte/indexarDetalleParadas.js'

const catalogoLocal = new URL('../datos/gtfs-local/catalogo.json', import.meta.url)
const rutaParadas = '/__badabus/paradas'
const hostsLocales = /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i
const ipsLocales = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1'])

function proyectar(texto) {
  const catalogo = JSON.parse(texto)
  const { periodo, paradas } = normalizarParadas(catalogo)
  return { listado: { periodo, paradas }, detalles: indexarDetalleParadas(catalogo, paradas, periodo) }
}

function lectorLocal() {
  let cache
  return async () => {
    const { mtimeNs, size, ino } = await stat(catalogoLocal, { bigint: true })
    const version = `${mtimeNs}:${size}:${ino}`
    if (cache?.version !== version) {
      const nueva = { version, datos: readFile(catalogoLocal, 'utf8').then(proyectar) }
      cache = nueva
      nueva.datos.catch(() => { if (cache === nueva) cache = undefined })
    }
    return cache.datos
  }
}

function mismoOrigenLocal(req) {
  const { host, origin, 'sec-fetch-site': sitio } = req.headers
  return ipsLocales.has(req.socket.remoteAddress) && hostsLocales.test(host)
    && (!origin || origin === `${req.socket.encrypted ? 'https' : 'http'}://${host}`)
    && (!sitio || sitio === 'same-origin' || sitio === 'none')
}

/**
 * Plugin de desarrollo: lee una única ruta fija y no sirve el catálogo en bruto.
 * El lector se puede sustituir en pruebas sin usar datos de TUBASA.
 * @param {() => Promise<string>} leerCatalogo
 */
export function paradasLocales(leerCatalogo) {
  const obtenerDatos = leerCatalogo ? async () => proyectar(await leerCatalogo()) : lectorLocal()
  return {
    name: 'badabus-paradas-locales',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const ruta = req.url.split('?', 1)[0]
        const esDetalle = ruta === `${rutaParadas}/detalle`
        if (ruta !== rutaParadas && !esDetalle) return next()

        const responder = (estado, cuerpo) => {
          res.writeHead(estado, {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
            'Cross-Origin-Resource-Policy': 'same-origin',
          })
          res.end(JSON.stringify(cuerpo))
        }

        if (!mismoOrigenLocal(req)) return responder(403, { error: 'Acceso local requerido' })
        if (req.method !== 'GET') {
          res.setHeader('Allow', 'GET')
          return responder(405, { error: 'Método no permitido' })
        }

        const id = esDetalle ? new URLSearchParams(req.url.split('?')[1]).get('id') : null
        if (esDetalle && (!id || id.length > 160 || /[\u0000-\u001f\u007f/\\]/.test(id) || id !== id.trim())) {
          return responder(400, { error: 'Identificador de parada inválido' })
        }
        try {
          const { listado, detalles } = await obtenerDatos()
          if (!esDetalle) return responder(200, listado)
          const detalle = detalles.get(id)
          if (!detalle) return responder(404, { error: 'Parada no disponible' })
          return responder(200, detalle)
        } catch (error) {
          if (error.code === 'ENOENT') return responder(404, { error: 'Catálogo local no disponible' })
          return responder(500, { error: 'No se pudo leer el catálogo local' })
        }
      })
    },
  }
}
