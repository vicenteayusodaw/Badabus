import { readFile, stat } from 'node:fs/promises'
import { normalizarParadas } from '../src/lib/transporte/normalizarParadas.js'
import { indexarDetalleParadas } from '../src/lib/transporte/indexarDetalleParadas.js'
import { idTransporteValido, indexarLineas } from '../src/lib/transporte/lineas.js'

const catalogoLocal = new URL('../datos/gtfs-local/catalogo.json', import.meta.url)
const rutaParadas = '/__badabus/paradas'
const rutaLineas = '/__badabus/lineas'
const hostsLocales = /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i
const ipsLocales = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1'])

function proyectar(texto) {
  const catalogo = JSON.parse(texto)
  const { periodo, paradas } = normalizarParadas(catalogo)
  const detalles = indexarDetalleParadas(catalogo, paradas, periodo)
  const { lineas, fichas } = indexarLineas(catalogo, detalles)
  return { periodo, paradas, detalles, lineas, fichas }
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
 * Plugin de desarrollo: lee un único archivo fijo y solo sirve proyecciones.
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
        const esParada = ruta === rutaParadas || ruta === `${rutaParadas}/detalle`
        const esLinea = ruta === rutaLineas || ruta === `${rutaLineas}/detalle`
        if (!esParada && !esLinea) return next()
        const esDetalle = ruta.endsWith('/detalle')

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
        if (esDetalle && !idTransporteValido(id)) {
          return responder(400, { error: 'Identificador inválido' })
        }
        try {
          const { periodo, paradas, detalles, lineas, fichas } = await obtenerDatos()
          if (!esDetalle) return responder(200, esParada ? { periodo, paradas } : { periodo, lineas })
          const detalle = esParada ? detalles.get(id) : fichas.get(id)
          if (!detalle) return responder(404, { error: 'Detalle no disponible' })
          return responder(200, detalle)
        } catch (error) {
          if (error.code === 'ENOENT') return responder(404, { error: 'Catálogo local no disponible' })
          return responder(500, { error: 'No se pudo leer el catálogo local' })
        }
      })
    },
  }
}
