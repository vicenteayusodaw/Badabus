import assert from 'node:assert/strict'
import { test } from 'node:test'
import { build, createServer } from 'vite'
import { paradasLocales } from '../../scripts/vite-paradas.js'
import { normalizarParadas } from '../../src/lib/transporte/normalizarParadas.js'

const parada = {
  id: 'sintetica:1', nombre: ' Parada de prueba ', codigo: ' 001 ',
  coordenadas: { latitud: 40, longitud: -6 }, conServicioDocumentado: true,
}

function catalogo(paradas) {
  return {
    version: 1, vigencia: { desde: '2020-02-29', hasta: '2020-03-01' },
    estadoDato: { vigencia: 'historico' }, paradas, otroCampo: 'NO_PUBLICAR_FIXTURE',
  }
}

test('proyecta solo los campos del mapa; conserva IDs y coordenadas coincidentes', () => {
  const entrada = catalogo([parada, { ...parada, id: 'sintetica:2', codigo: '' }])
  const resultado = normalizarParadas(entrada)
  assert.deepEqual(resultado.periodo, entrada.vigencia)
  assert.deepEqual(resultado.paradas, [
    { id: 'sintetica:1', nombre: 'Parada de prueba', codigo: '001', latitud: 40, longitud: -6 },
    { id: 'sintetica:2', nombre: 'Parada de prueba', codigo: null, latitud: 40, longitud: -6 },
  ])
})

test('descarta ambas copias de un ID ambiguo, ausencias, coordenadas inválidas y paradas sin servicio', () => {
  const entradas = [
    parada, { ...parada }, null, { ...parada, id: '2', nombre: '  ' },
    { ...parada, id: '3', conServicioDocumentado: false },
    { ...parada, id: '4', coordenadas: null },
    { ...parada, id: '5', coordenadas: { latitud: 90, longitud: 0 } },
    { ...parada, id: '6', coordenadas: { latitud: 0, longitud: 181 } },
    { ...parada, id: '7', coordenadas: { latitud: '40', longitud: -6 } },
  ]
  assert.deepEqual(normalizarParadas(catalogo(entradas)).descartadas, {
    incompletas: 2, idDuplicado: 2, sinServicio: 1, coordenadasInvalidas: 4,
  })
})

test('acepta inventario vacío y rechaza formatos o periodos incompatibles', () => {
  assert.deepEqual(normalizarParadas(catalogo([])).paradas, [])
  assert.throws(() => normalizarParadas({ ...catalogo([]), version: 2 }), TypeError)
  assert.throws(() => normalizarParadas({
    ...catalogo([]), vigencia: { desde: '2021-02-29', hasta: '2021-03-01' },
  }), TypeError)
})

test('Vite sirve solo la proyección local y distingue ausencia, fallo y vacío', async () => {
  let leer = async () => JSON.stringify(catalogo([parada]))
  const servidor = await createServer({
    configFile: false,
    plugins: [paradasLocales(() => leer())],
    server: { host: '127.0.0.1', port: 0, cors: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
    logLevel: 'silent',
  })
  try {
    await servidor.listen()
    const url = `http://127.0.0.1:${servidor.httpServer.address().port}/__badabus/paradas`
    const respuesta = await fetch(url)
    assert.equal(respuesta.status, 200)
    assert.equal(respuesta.headers.get('cache-control'), 'no-store')
    assert.equal(respuesta.headers.get('access-control-allow-origin'), null)
    const datos = await respuesta.json()
    assert.deepEqual(Object.keys(datos), ['periodo', 'paradas'])
    assert.equal(datos.paradas[0].codigo, '001')
    assert.equal((await fetch(url, { method: 'POST' })).status, 405)
    assert.equal((await fetch(url, { headers: { Origin: 'https://otro.example' } })).status, 403)
    assert.equal((await fetch(url, { headers: { 'Sec-Fetch-Site': 'same-site' } })).status, 403)
    leer = async () => { throw Object.assign(new Error('ruta privada'), { code: 'ENOENT' }) }
    assert.equal((await fetch(url)).status, 404)
    leer = async () => 'JSON inválido'
    assert.equal((await fetch(url)).status, 500)
    leer = async () => JSON.stringify(catalogo([]))
    assert.deepEqual((await (await fetch(url)).json()).paradas, [])
  } finally {
    await servidor.close()
  }
})

test('el build de producción excluye la capa privada, el endpoint y los archivos GTFS', async () => {
  const compilacion = await build({ logLevel: 'silent', build: { write: false } })
  const archivos = [compilacion].flat().flatMap(({ output }) => output)
  assert.ok(archivos.some(({ fileName }) => fileName.includes('MapaInteractivo')))
  for (const archivo of archivos) {
    assert.doesNotMatch(archivo.fileName, /ParadasMapa|(?:^datos\/)|\.(?:zip|geojson)$/i)
    const contenido = archivo.type === 'chunk' ? archivo.code : String(archivo.source)
    assert.doesNotMatch(contenido, /__badabus\/paradas|gtfs-local|tubasa:parada:|NO_PUBLICAR_FIXTURE/)
  }
})
