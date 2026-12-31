import { readFile } from 'node:fs/promises'
import { normalizarParadas } from '../src/lib/transporte/normalizarParadas.js'

const catalogoLocal = new URL('../datos/gtfs-local/catalogo.json', import.meta.url)
const rutaParadas = '/__badabus/paradas'
const hostsLocales = /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i
const ipsLocales = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1'])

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
export function paradasLocales(leerCatalogo = () => readFile(catalogoLocal, 'utf8')) {
  return {
    name: 'badabus-paradas-locales',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const ruta = req.url.split('?', 1)[0]
        if (ruta !== rutaParadas) return next()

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

        try {
          const { periodo, paradas } = normalizarParadas(JSON.parse(await leerCatalogo()))
          return responder(200, { periodo, paradas })
        } catch (error) {
          if (error.code === 'ENOENT') return responder(404, { error: 'Catálogo local no disponible' })
          return responder(500, { error: 'No se pudo leer el catálogo local' })
        }
      })
    },
  }
}
