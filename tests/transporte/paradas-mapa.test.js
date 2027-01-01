import assert from 'node:assert/strict'
import { test } from 'node:test'
import { build, createServer } from 'vite'
import { paradasLocales } from '../../scripts/vite-paradas.js'
import { normalizarParadas } from '../../src/lib/transporte/normalizarParadas.js'
import { indexarDetalleParadas } from '../../src/lib/transporte/indexarDetalleParadas.js'
import { cargarDetalleParada } from '../../src/servicios/transporte/paradas.js'
import { buscarLineas, idTransporteValido, idsParadasDeLinea, indexarLineas, resolverLinea } from '../../src/lib/transporte/lineas.js'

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

test('indexa líneas y variantes sin duplicados, con sentidos, rótulos y el final posterior por variante', () => {
  const entrada = catalogo([
    parada,
    { ...parada, id: 'B', nombre: 'Zona B', wheelchairBoarding: '1' },
    { ...parada, id: 'C', nombre: 'Zona C', wheelchairBoarding: '2' },
  ])
  entrada.lineas = [
    { id: 'diez', codigoPublico: 'L10', colorMapa: '#234567', colorTexto: '#FFFFFF' },
    { id: 'dos', codigoPublico: 'L2', nombre: 'Mercado' },
  ]
  const directa = { id: 'v1', lineaId: 'dos', sentido: { directionId: '0' }, secuenciaCompleta: true, paradasOrdenadas: [parada.id, 'B'], rotulos: [' Mercado ', 'Centro', 'Centro'] }
  entrada.variantes = [
    directa, directa,
    { ...directa, id: 'v2', sentido: { directionId: '1' }, paradasOrdenadas: ['C', parada.id], rotulos: ['Otro rótulo'] },
    { ...directa, id: 'v3', lineaId: 'diez', sentido: {}, paradasOrdenadas: [parada.id, 'C', parada.id], rotulos: [] },
    { ...directa, id: 'v4', lineaId: 'desconocida' },
  ]
  const { paradas, periodo } = normalizarParadas(entrada)
  const indice = indexarDetalleParadas(entrada, paradas, periodo)
  const ficha = indice.get(parada.id)
  assert.deepEqual(ficha.lineas.map((linea) => linea.codigo), ['L2', 'L10'])
  const [paso, terminal] = ficha.lineas[0].variantes
  assert.equal(ficha.lineas[0].variantes.length, 2)
  assert.deepEqual(paso.rotulos, ['Centro', 'Mercado'])
  assert.equal(paso.ultimaParada, 'Zona B')
  assert.equal(paso.sentido, '0')
  assert.equal(terminal.sentido, '1')
  assert.equal(terminal.esTerminal, true)
  assert.equal(terminal.esPaso, false)
  assert.equal(terminal.ultimaParada, null)
  const [circular] = ficha.lineas[1].variantes
  assert.deepEqual([circular.circular, circular.esPaso, circular.esTerminal, circular.sentido, circular.ultimaParada], [true, true, true, null, null])
  assert.equal(ficha.lineas[1].colorTexto, '#FFFFFF')
  assert.equal(ficha.accesibilidad, 'desconocida')
  assert.equal(indice.get('B').accesibilidad, 'accesible')
  assert.equal(indice.get('C').accesibilidad, 'no-accesible')
  assert.equal(indice.get('no existe'), undefined)
})

test('el selector ordena y busca; cada filtro usa solo las paradas documentadas de su línea', () => {
  const entrada = catalogo([parada, { ...parada, id: 'B' }, { ...parada, id: 'C', conServicioDocumentado: false }])
  entrada.lineas = [
    { id: 'linea:10', codigoPublico: 'L10', nombre: 'Estación del Sur', colorMapa: '#000000', colorTexto: '#FFFFFF' },
    { id: 'linea:2', codigoPublico: 'L2', nombre: 'Mercado Central' },
    { id: 'linea:3', codigoPublico: 'L3', nombre: 'Sin variantes' },
  ]
  entrada.variantes = [
    { id: 'a', lineaId: 'linea:2', paradasOrdenadas: [parada.id, 'B'], secuenciaCompleta: true },
    { id: 'b', lineaId: 'linea:2', paradasOrdenadas: ['B', parada.id, 'B'], secuenciaCompleta: true },
    { id: 'c', lineaId: 'linea:10', paradasOrdenadas: ['B', 'C'], secuenciaCompleta: true },
  ]
  const { paradas, periodo } = normalizarParadas(entrada)
  const { lineas, fichas } = indexarLineas(entrada, indexarDetalleParadas(entrada, paradas, periodo))
  assert.deepEqual(lineas.map(({ codigo }) => codigo), ['L2', 'L3', 'L10'])
  assert.deepEqual(buscarLineas(lineas, 'l10 estacioN sur').map(({ id }) => id), ['linea:10'])
  assert.deepEqual(buscarLineas(lineas, 'central').map(({ id }) => id), ['linea:2'])
  assert.deepEqual(buscarLineas(lineas, 'inexistente'), [])
  assert.deepEqual(idsParadasDeLinea(resolverLinea(lineas, 'linea:2')), new Set([parada.id, 'B']))
  assert.deepEqual(idsParadasDeLinea(resolverLinea(lineas, 'linea:10')), new Set(['B']))
  assert.deepEqual(idsParadasDeLinea(resolverLinea(lineas, 'linea:3')), new Set())
  assert.equal(idsParadasDeLinea(null), null)
  assert.equal(resolverLinea(lineas, '../../archivo'), null)
  assert.equal(resolverLinea(lineas, 'linea:ausente'), null)
  assert.equal(idTransporteValido('a'.repeat(161)), false)
  assert.equal(fichas.get('linea:2').variantes.length, 2)
  assert.deepEqual(fichas.get('linea:2').variantes[1].paradas.map(({ id }) => id), ['B', parada.id, 'B'])
  assert.equal(fichas.get('linea:10').variantes[0].secuenciaCompleta, false)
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
    const urlDetalle = `${url}/detalle`
    const detalle = await fetch(`${urlDetalle}?id=sintetica%3A1`)
    assert.equal(detalle.status, 200)
    const ficha = await detalle.json()
    assert.equal(ficha.id, parada.id)
    assert.deepEqual(ficha.lineas, [])
    assert.equal(ficha.accesibilidad, 'desconocida')
    assert.equal(JSON.stringify(ficha).includes('NO_PUBLICAR_FIXTURE'), false)
    assert.equal((await fetch(`${urlDetalle}?id=otro`)).status, 404)
    assert.equal((await fetch(`${urlDetalle}?id=%2Fprivado`)).status, 400)
    assert.equal((await fetch(`${urlDetalle}?id=sintetica%3A1`, { headers: { Origin: 'https://otro.example' } })).status, 403)
    const urlLineas = url.replace('/paradas', '/lineas')
    assert.deepEqual((await (await fetch(urlLineas)).json()).lineas, [])
    assert.equal((await fetch(`${urlLineas}/detalle?id=ausente`)).status, 404)
    assert.equal((await fetch(`${urlLineas}/detalle?id=%2Fprivado`)).status, 400)
    assert.equal((await fetch(urlLineas, { headers: { 'Sec-Fetch-Site': 'cross-site' } })).status, 403)
    assert.equal((await fetch(url, { method: 'POST' })).status, 405)
    assert.equal((await fetch(url, { headers: { Origin: 'https://otro.example' } })).status, 403)
    assert.equal((await fetch(url, { headers: { 'Sec-Fetch-Site': 'same-site' } })).status, 403)
    leer = async () => { throw Object.assign(new Error('ruta privada'), { code: 'ENOENT' }) }
    assert.equal((await fetch(url)).status, 404)
    leer = async () => 'JSON inválido'
    assert.equal((await fetch(url)).status, 500)
    assert.equal((await fetch(`${urlDetalle}?id=sintetica%3A1`)).status, 500)
    leer = async () => JSON.stringify(catalogo([]))
    assert.deepEqual((await (await fetch(url)).json()).paradas, [])
  } finally {
    await servidor.close()
  }
})

test('el cliente solicita un solo ID, propaga la cancelación y rechaza respuestas de otra selección', async () => {
  const { signal } = new AbortController()
  await assert.rejects(cargarDetalleParada('A:1', signal, async (url, opciones) => {
    assert.equal(url, '/__badabus/paradas/detalle?id=A%3A1')
    assert.equal(opciones.signal, signal)
    assert.equal(opciones.mode, 'same-origin')
    return Response.json({ id: 'B:2', lineas: [] })
  }), /inválido/)
  await assert.rejects(cargarDetalleParada('A:1', signal, async () => new Response(null, { status: 500 })), /cargar/)
})

test('el build de producción excluye la capa privada, el endpoint y los archivos GTFS', async () => {
  const compilacion = await build({ logLevel: 'silent', build: { write: false } })
  const archivos = [compilacion].flat().flatMap(({ output }) => output)
  assert.ok(archivos.some(({ fileName }) => fileName.includes('MapaInteractivo')))
  for (const archivo of archivos) {
    assert.doesNotMatch(archivo.fileName, /ParadasMapa|PanelParada|LineasLocales|(?:^datos\/)|\.(?:zip|geojson)$/i)
    const contenido = archivo.type === 'chunk' ? archivo.code : String(archivo.source)
    assert.doesNotMatch(contenido, /__badabus\/(?:paradas|lineas)|panel-parada-cabecera|selector-lineas|gtfs-local|tubasa:parada:|NO_PUBLICAR_FIXTURE/)
  }
})
