import assert from 'node:assert/strict'
import test from 'node:test'
import { crearCatalogo } from '../../scripts/importar-gtfs.js'
import { leerCsv } from '../../scripts/leer-gtfs.js'

// Dos sentidos ficticios sobre una sola geometría que pasa por A, B y vuelve a A.
function datosFicticios() {
  const viaje = (id, campos = {}) => ({
    trip_id: id, route_id: 'ruta', shape_id: 'trazado', service_id: 'especial', direction_id: '0', ...campos,
  })
  const paso = (id, parada, orden, hora) => ({
    trip_id: id, stop_id: parada, stop_sequence: orden, arrival_time: hora, departure_time: hora,
  })
  const punto = (orden, latitud) => ({
    shape_id: 'trazado', shape_pt_sequence: orden, shape_pt_lat: latitud, shape_pt_lon: '-7',
  })
  return {
    agency: [{ agency_name: 'Operador ficticio', agency_timezone: 'Europe/Madrid' }],
    routes: [{ route_id: 'ruta', route_type: '3', route_short_name: 'L de prueba' }],
    stops: ['A', 'B', 'C'].map((stop_id, i) => ({
      stop_id, stop_name: stop_id, stop_lat: `${38 + i / 100}`, stop_lon: '-7',
    })),
    trips: [
      viaje('ida'),
      viaje('vuelta', { direction_id: '1' }),
      viaje('sin-referencias', { route_id: 'ausente', shape_id: 'ausente' }),
      viaje('una-parada'),
      viaje('sin-servicio', { service_id: 'suprimido' }),
      viaje('incoherente'),
    ],
    stop_times: [
      paso('ida', 'B', '2', '24:10:00'),
      paso('ida', 'A', '0', '23:50:00'),
      { ...paso('vuelta', 'B', '0', '9:00:00'), pickup_type: '1' },
      paso('vuelta', 'A', '1', '9:10:00'),
      paso('sin-referencias', 'A', '0', '9:00:00'),
      paso('sin-referencias', 'B', '1', '9:10:00'),
      paso('una-parada', 'C', '0', '9:00:00'),
      paso('sin-servicio', 'A', '0', '9:00:00'),
      paso('sin-servicio', 'B', '1', '9:10:00'),
      paso('incoherente', 'A', '0', '9:20:00'),
      paso('incoherente', 'X', '1', '9:10:00'),
      paso('incoherente', 'B', '1', '9:20:00'),
      paso('huerfano', 'A', '0', '9:00:00'),
    ],
    calendar_dates: [
      { service_id: 'especial', date: '20260721', exception_type: '1' },
      { service_id: 'especial', date: '20260717', exception_type: '1' },
      { service_id: 'especial', date: '20260718', exception_type: '2' },
      { service_id: 'suprimido', date: '20260719', exception_type: '2' },
    ],
    shapes: [punto('3', '38'), punto('1', '38'), punto('2', '38.01')],
  }
}

const fuenteFicticia = { sha256: 'prueba' }

test('CSV: BOM, CRLF, comas, acentos, saltos y comillas escapadas', () => {
  const texto = '\uFEFFid,nombre,nota\r\n01,"Ávila, ""Centro""","Una línea\r\notra"\r\n02,Parada,\r\n'
  assert.deepEqual(leerCsv(texto, 'prueba.txt', ['id']), [
    { id: '01', nombre: 'Ávila, "Centro"', nota: 'Una línea\r\notra' },
    { id: '02', nombre: 'Parada', nota: '' },
  ])
})

test('CSV rechaza archivos ambiguos o mal formados', () => {
  assert.throws(() => leerCsv('id,nombre\n1,"Sin cerrar', 'prueba.txt'), /sin cerrar/)
  assert.throws(() => leerCsv('id,id\n1,2', 'prueba.txt'), /columnas duplicadas/)
  assert.throws(() => leerCsv('id,nombre\n1', 'prueba.txt'), /número de columnas/)
  assert.throws(() => leerCsv('id,nombre\n1,x', 'prueba.txt', ['fecha']), /faltan columnas/)
})

test('Separa viajes incoherentes, conserva el inventario y cruza los motivos', () => {
  const salida = crearCatalogo(datosFicticios(), fuenteFicticia)
  const informe = salida['informe-exclusiones.json']
  assert.deepEqual(informe.descartados, { viajes: 4, pasos: 9 })
  const motivos = Object.fromEntries(informe.viajesExcluidos.map(({ tripId, motivos }) => [tripId, motivos]))
  assert.deepEqual(motivos, {
    'sin-referencias': ['linea_inexistente', 'geometria_inexistente'],
    'una-parada': ['recorrido_incompleto'],
    'sin-servicio': ['servicio_sin_fecha_activa'],
    incoherente: ['parada_inexistente', 'secuencia_invalida_o_duplicada', 'horario_no_cronologico'],
  })
  assert.deepEqual(informe.avisos.pasosHuerfanos, [{ tripId: 'huerfano', secuencias: ['0'] }])
  const paradas = salida['catalogo.json'].paradas
  assert.deepEqual(paradas.map((parada) => parada.conServicioDocumentado), [true, true, false])
})

test('Ordena geometría, pasos y fechas; conserva horas GTFS y separa los sentidos', () => {
  const salida = crearCatalogo(datosFicticios(), fuenteFicticia)
  const { variantes, calendarios, vigencia } = salida['catalogo.json']
  const [ida, vuelta] = salida['expediciones.json'].expediciones
  assert.equal(variantes.length, 2)
  assert.notEqual(ida.varianteId, vuelta.varianteId)
  assert.deepEqual(variantes.map(({ sentido }) => sentido.directionId), ['0', '1'])
  assert.equal(variantes[0].geometriaId, variantes[1].geometriaId)
  assert.deepEqual(variantes[0].paradasOrdenadas, ['tubasa:parada:A', 'tubasa:parada:B'])
  assert.deepEqual(salida['geometrias.geojson'].features[0].geometry.coordinates, [[-7, 38], [-7, 38.01], [-7, 38]])
  assert.deepEqual(ida.horasPorPaso, [[85800, 85800], [87000, 87000]])
  assert.deepEqual(vuelta.restriccionesPorPaso, [{ posicion: 0, pickupType: '1', dropOffType: '0' }])
  assert.equal(ida.calendarioId, calendarios[0].id)
  assert.deepEqual(vigencia.fechasServicio, ['2026-07-17', '2026-07-21'])
  assert.deepEqual(calendarios[1].fechasServicio, [])
})

test('No certifica una geometría que no sigue el orden de las paradas', () => {
  const datos = datosFicticios()
  datos.shapes.pop() // Se ordenará del extremo A a A; sustituir por un trazado A → B.
  datos.shapes[0].shape_pt_lat = '38.01'
  const salida = crearCatalogo(datos, fuenteFicticia)
  const [ida, vuelta] = salida['catalogo.json'].variantes
  assert.equal(ida.ajusteGeometrico, 'compatible')
  assert.equal(vuelta.ajusteGeometrico, 'sinConfirmar')
  assert.deepEqual(salida['informe-exclusiones.json'].avisos.variantesSinAjusteGeometrico, [vuelta.id])
})

test('Rechaza identificadores duplicados, fechas inexistentes y coordenadas inválidas', () => {
  const duplicados = datosFicticios()
  duplicados.trips.push(duplicados.trips[0])
  assert.throws(() => crearCatalogo(duplicados, fuenteFicticia), /trip_id vacío o duplicado/)
  const fechaInvalida = datosFicticios()
  fechaInvalida.calendar_dates[0].date = '20260230'
  assert.throws(() => crearCatalogo(fechaInvalida, fuenteFicticia), /calendar_dates.txt/)
  const coordenadaInvalida = datosFicticios()
  coordenadaInvalida.stops[0].stop_lat = '120'
  assert.throws(() => crearCatalogo(coordenadaInvalida, fuenteFicticia), /coordenadas/)
})
