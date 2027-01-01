import assert from 'node:assert/strict'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { importarZip } from '../../scripts/importar-gtfs.js'
import { normalizarParadas } from '../../src/lib/transporte/normalizarParadas.js'
import { indexarDetalleParadas } from '../../src/lib/transporte/indexarDetalleParadas.js'
import { indexarLineas } from '../../src/lib/transporte/lineas.js'

const rutaZip = fileURLToPath(new URL('../../datos/20260721_085147_Tubasa.zip', import.meta.url))
const archivos = await importarZip(rutaZip)
const catalogo = archivos['catalogo.json']
const informe = archivos['informe-exclusiones.json']
const { expediciones } = archivos['expediciones.json']
const { features } = archivos['geometrias.geojson']

test('El ZIP local coincide con el inventario validado y las exclusiones', () => {
  assert.equal(informe.procesados['trips.txt'], 13341)
  assert.deepEqual(informe.aceptados, {
    lineas: 20, paradas: 393, paradasConServicio: 345, paradasSinServicio: 48, variantes: 54,
    geometrias: 20, expediciones: 12941, pasos: 269687, fechasServicio: 16,
  })
  assert.deepEqual(informe.descartados, { viajes: 400, pasos: 5312 })
  assert.deepEqual(informe.motivosExclusion, {
    linea_inexistente: 389, geometria_inexistente: 389, recorrido_incompleto: 11,
  })
  assert.equal(informe.viajesExcluidos.length, 400)
  assert.equal(informe.avisos.pasosConHoraCoincidente, 9595)
  assert.equal(informe.avisos.pasosConHoraDesde24, 0)
  assert.deepEqual(informe.avisos.pasosHuerfanos, [])
  assert.deepEqual(informe.avisos.variantesSinAjusteGeometrico, [])
})

test('Catálogo operativo sin referencias rotas, con identificadores únicos y horarios coherentes', () => {
  const indices = [catalogo.lineas, catalogo.paradas, catalogo.variantes, catalogo.calendarios, features, expediciones]
    .map((filas) => {
      const indice = new Map(filas.map((fila) => [fila.id, fila]))
      assert.equal(indice.size, filas.length)
      return indice
    })
  const [lineas, paradas, variantes, calendarios, geometrias] = indices
  const paradasUsadas = new Set()
  const sentidosPorLinea = new Map()
  for (const variante of variantes.values()) {
    assert.ok(lineas.has(variante.lineaId))
    assert.ok(geometrias.has(variante.geometriaId))
    if (!sentidosPorLinea.has(variante.lineaId)) sentidosPorLinea.set(variante.lineaId, new Set())
    sentidosPorLinea.get(variante.lineaId).add(variante.sentido.directionId)
    for (const id of variante.paradasOrdenadas) {
      assert.ok(paradas.get(id)?.conServicioDocumentado)
      paradasUsadas.add(id)
    }
  }
  assert.equal(sentidosPorLinea.size, 20)
  for (const sentidos of sentidosPorLinea.values()) assert.deepEqual(sentidos, new Set(['0', '1']))
  for (const { id, conServicioDocumentado, coordenadas } of paradas.values()) {
    assert.equal(conServicioDocumentado, paradasUsadas.has(id))
    assert.ok(Math.abs(coordenadas.latitud) <= 90 && Math.abs(coordenadas.longitud) <= 180)
  }
  for (const { geometry } of features) {
    assert.equal(geometry.type, 'LineString')
    assert.ok(geometry.coordinates.length >= 2)
    assert.ok(geometry.coordinates.every(([lon, lat]) => Math.abs(lon) <= 180 && Math.abs(lat) <= 90))
  }
  const excluidos = new Set(informe.viajesExcluidos.map(({ tripId }) => tripId))
  for (const viaje of expediciones) {
    assert.ok(!excluidos.has(viaje.tripId))
    assert.equal(viaje.horasPorPaso.length, variantes.get(viaje.varianteId).paradasOrdenadas.length)
    assert.ok(calendarios.get(viaje.calendarioId).fechasServicio.length)
    let previa = 0
    for (const [llegada, salida] of viaje.horasPorPaso) {
      assert.ok(Number.isInteger(llegada) && Number.isInteger(salida) && llegada >= previa && salida >= llegada)
      previa = salida
    }
  }
  assert.equal(catalogo.vigencia.desde, '2026-07-17')
  assert.equal(catalogo.vigencia.hasta, '2026-08-01')
  assert.equal(catalogo.vigencia.fechasServicio.length, 16)
})

test('Leer el mismo ZIP produce exactamente el mismo JSON', async () => {
  const repeticion = await importarZip(rutaZip)
  for (const nombre of Object.keys(archivos)) {
    assert.ok(JSON.stringify(archivos[nombre]) === JSON.stringify(repeticion[nombre]), nombre)
  }
})

test('El índice real conserva cobertura, rótulos y accesibilidad sin leer expediciones en el mapa', () => {
  const { paradas, periodo } = normalizarParadas(catalogo)
  const detalles = [...indexarDetalleParadas(catalogo, paradas, periodo).values()]
  assert.equal(detalles.length, 345)
  assert.equal(detalles.filter((detalle) => detalle.lineas.length > 1).length, 191)
  assert.equal(detalles.filter((detalle) => detalle.accesibilidad === 'accesible').length, 345)
  assert.equal(catalogo.paradas.filter(({ wheelchairBoarding }) => wheelchairBoarding === '1').length, 393)
  assert.equal(catalogo.variantes.filter(({ rotulos }) => rotulos.length > 1).length, 7)
  for (const viaje of expediciones) {
    assert.equal(viaje.wheelchairAccessible, '1')
    assert.ok(catalogo.variantes.find(({ id }) => id === viaje.varianteId).rotulos.includes(viaje.destino))
  }
})

test('El selector real contiene las 20 líneas y conserva los miembros y el orden de cada variante', () => {
  const { paradas, periodo } = normalizarParadas(catalogo)
  const detalles = indexarDetalleParadas(catalogo, paradas, periodo)
  const { lineas, fichas } = indexarLineas(catalogo, detalles)
  assert.equal(lineas.length, 20)
  assert.equal(lineas.reduce((total, linea) => total + linea.cantidadVariantes, 0), 54)
  for (const linea of lineas) {
    const origen = catalogo.variantes.filter(({ lineaId }) => lineaId === linea.id)
    assert.deepEqual(new Set(linea.paradasIds), new Set(origen.flatMap(({ paradasOrdenadas }) => paradasOrdenadas)))
    assert.deepEqual(fichas.get(linea.id).variantes.map(({ paradas }) => paradas.map(({ id }) => id)),
      origen.map(({ paradasOrdenadas }) => paradasOrdenadas))
  }
})
