import { createHash } from 'node:crypto'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { basename, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { leerGtfs } from './leer-gtfs.js'

const zipOriginal = fileURLToPath(new URL('../datos/20260721_085147_Tubasa.zip', import.meta.url))
const salidaLocal = fileURLToPath(new URL('../datos/gtfs-local/', import.meta.url))
const hashCopiaDocumentada = 'e01d6a7caa8e2ea46577ca134be6fce8b662ff04409deda146abe1d00f614382'
const estadoDato = { verificacion: 'confirmado', vigencia: 'historico' }

function sha256(dato) {
  return createHash('sha256').update(dato).digest('hex')
}

function identificar(tipo, valor) {
  return `tubasa:${tipo}:${valor}`
}

function indexar(filas, campo, archivo) {
  const indice = new Map()
  for (const fila of filas) {
    const id = fila[campo]
    if (!id?.trim() || indice.has(id)) {
      throw new Error(`${archivo}: ${campo} vacío o duplicado (${id}).`)
    }
    indice.set(id, fila)
  }
  return indice
}

function agrupar(filas, campo) {
  const grupos = new Map()
  for (const fila of filas) {
    const clave = fila[campo]
    if (!grupos.has(clave)) grupos.set(clave, [])
    grupos.get(clave).push(fila)
  }
  return grupos
}

function coordenadas(longitud, latitud, referencia) {
  const decimal = /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/
  if (!decimal.test(longitud) || !decimal.test(latitud)
      || !(Math.abs(Number(longitud)) <= 180 && Math.abs(Number(latitud)) <= 90)) {
    throw new Error(`${referencia}: coordenadas fuera de rango o inválidas.`)
  }
  return [Number(longitud), Number(latitud)]
}

function enteroNoNegativo(texto) {
  const numero = Number(texto)
  return /^\d+$/.test(texto) && Number.isSafeInteger(numero) ? numero : null
}

function fechaIso(texto) {
  if (!/^\d{8}$/.test(texto)) return null
  const fecha = `${texto.slice(0, 4)}-${texto.slice(4, 6)}-${texto.slice(6)}`
  const instante = new Date(`${fecha}T00:00:00Z`)
  return Number.isNaN(instante.getTime()) || !instante.toISOString().startsWith(fecha) ? null : fecha
}

function normalizarCalendarios(filas) {
  const calendarios = new Map()
  for (const [servicio, fechas] of agrupar(filas, 'service_id')) {
    const fechasVistas = new Set()
    const activas = []
    for (const fila of fechas) {
      const fecha = fechaIso(fila.date)
      if (!servicio.trim() || !fecha || fechasVistas.has(fecha) || !['1', '2'].includes(fila.exception_type)) {
        throw new Error(`calendar_dates.txt: servicio, fecha o excepción inválida o duplicada (${servicio}, ${fila.date}).`)
      }
      fechasVistas.add(fecha)
      if (fila.exception_type === '1') activas.push(fecha)
    }
    calendarios.set(servicio, { id: identificar('servicio', servicio), serviceId: servicio, fechasServicio: activas.sort() })
  }
  return calendarios
}

function normalizarGeometrias(filas) {
  const geometrias = new Map()
  for (const [shapeId, puntos] of agrupar(filas, 'shape_id')) {
    const ordenes = new Set()
    const posiciones = puntos.map((punto) => {
      const orden = enteroNoNegativo(punto.shape_pt_sequence)
      if (!shapeId.trim() || orden === null || ordenes.has(orden)) {
        throw new Error(`shapes.txt: identificador o secuencia inválida o duplicada (${shapeId}, ${punto.shape_pt_sequence}).`)
      }
      ordenes.add(orden)
      return { orden, posicion: coordenadas(punto.shape_pt_lon, punto.shape_pt_lat, `Geometría ${shapeId}`) }
    }).sort((a, b) => a.orden - b.orden).map(({ posicion }) => posicion)
    if (new Set(posiciones.map((posicion) => posicion.join(','))).size < 2) {
      throw new Error(`shapes.txt: la geometría ${shapeId} no tiene dos puntos distintos.`)
    }
    const id = identificar('geometria', shapeId)
    geometrias.set(shapeId, {
      type: 'Feature', id, properties: { shapeId, estadoDato },
      geometry: { type: 'LineString', coordinates: posiciones },
    })
  }
  return geometrias
}

function segundosGtfs(texto) {
  const partes = /^(\d{1,2}):([0-5]\d):([0-5]\d)$/.exec(texto)
  return partes ? Number(partes[1]) * 3600 + Number(partes[2]) * 60 + Number(partes[3]) : null
}

// El orden sirve de enlace entre los pasos de la variante y los horarios del viaje.
function validarPasos(filas, paradas, motivos) {
  if (new Set(filas.map((fila) => fila.stop_id)).size < 2) motivos.add('recorrido_incompleto')
  const ordenes = new Set()
  const pasos = filas.map((fila) => {
    const orden = enteroNoNegativo(fila.stop_sequence)
    if (orden === null || ordenes.has(orden)) motivos.add('secuencia_invalida_o_duplicada')
    ordenes.add(orden)
    if (!paradas.has(fila.stop_id)) motivos.add('parada_inexistente')
    const llegada = segundosGtfs(fila.arrival_time)
    const salida = segundosGtfs(fila.departure_time)
    const subida = fila.pickup_type || '0'
    const bajada = fila.drop_off_type || '0'
    if (llegada === null || salida === null) motivos.add('hora_invalida_o_ausente')
    if (!['0', '1', '2', '3'].includes(subida) || !['0', '1', '2', '3'].includes(bajada)) {
      motivos.add('restriccion_de_acceso_invalida')
    }
    return { orden, paradaId: identificar('parada', fila.stop_id), llegada, salida, subida, bajada }
  }).sort((a, b) => a.orden - b.orden)

  let salidaAnterior = null
  let horasCoincidentes = 0
  let saltoDeSecuencia = false
  for (const [i, paso] of pasos.entries()) {
    const { llegada, salida, orden } = paso
    if (llegada !== null && ((salida !== null && salida < llegada) || (salidaAnterior !== null && llegada < salidaAnterior))) {
      motivos.add('horario_no_cronologico')
    }
    if (salidaAnterior !== null && llegada === salidaAnterior) horasCoincidentes++
    if (i > 0 && orden - pasos[i - 1].orden > 1) saltoDeSecuencia = true
    salidaAnterior = salida
  }
  return { pasos, horasCoincidentes, saltoDeSecuencia }
}

// Control orientativo: cada parada debe encajar a un máximo de 25 m, sin retroceder.
// Se busca la primera posición posible en cada segmento para dejar margen al paso siguiente.
function encajaEnGeometria(pasos, puntos, paradas) {
  const metrosPorGrado = 111195
  const escalaLongitud = metrosPorGrado * Math.cos(puntos[0][1] * Math.PI / 180)
  const radioCuadrado = 25 ** 2
  let segmento = 0
  let posicion = 0
  for (const { paradaId } of pasos) {
    const { longitud, latitud } = paradas.get(paradaId).coordenadas
    let encaja = false
    for (; segmento < puntos.length - 1; segmento++, posicion = 0) {
      const [lon, lat] = puntos[segmento]
      const dx = (puntos[segmento + 1][0] - lon) * escalaLongitud
      const dy = (puntos[segmento + 1][1] - lat) * metrosPorGrado
      const x = (longitud - lon) * escalaLongitud
      const y = (latitud - lat) * metrosPorGrado
      const largoCuadrado = dx ** 2 + dy ** 2
      if (largoCuadrado === 0) {
        if (x ** 2 + y ** 2 > radioCuadrado) continue
      } else {
        const proyeccion = (x * dx + y * dy) / largoCuadrado
        const perpendicular = (x - proyeccion * dx) ** 2 + (y - proyeccion * dy) ** 2
        if (perpendicular > radioCuadrado) continue
        const margen = Math.sqrt((radioCuadrado - perpendicular) / largoCuadrado)
        const primera = Math.max(posicion, proyeccion - margen)
        if (primera > Math.min(1, proyeccion + margen)) continue
        posicion = primera
      }
      encaja = true
      break
    }
    if (!encaja) return false
  }
  return true
}

const accesibilidadGtfs = (valor) => ['1', '2'].includes(valor) ? valor : undefined
const colorGtfs = (valor) => /^[0-9a-f]{6}$/i.test(valor?.trim()) ? `#${valor.trim()}` : undefined

function prepararInventario(datos) {
  if (datos.agency.length !== 1) throw new Error('Se esperaba una sola agencia TUBASA.')
  const [agencia] = datos.agency
  if (!agencia.agency_name.trim() || agencia.agency_timezone !== 'Europe/Madrid') {
    throw new Error('agency.txt: falta el nombre del operador o la zona no es Europe/Madrid.')
  }
  const lineas = indexar(datos.routes, 'route_id', 'routes.txt')
  for (const linea of lineas.values()) {
    if ((linea.agency_id && linea.agency_id !== agencia.agency_id)
        || !(linea.route_short_name?.trim() || linea.route_long_name?.trim())) {
      throw new Error(`routes.txt: agencia desconocida o nombre vacío (${linea.route_id}).`)
    }
  }
  const paradas = indexar(datos.stops, 'stop_id', 'stops.txt')
  const inventarioParadas = new Map()
  for (const parada of paradas.values()) {
    if (!parada.stop_name.trim()) throw new Error(`stops.txt: parada sin nombre (${parada.stop_id}).`)
    const id = identificar('parada', parada.stop_id)
    const [longitud, latitud] = coordenadas(parada.stop_lon, parada.stop_lat, `Parada ${parada.stop_id}`)
    inventarioParadas.set(id, {
      id, stopId: parada.stop_id, codigo: parada.stop_code || undefined,
      nombre: parada.stop_name, coordenadas: { latitud, longitud },
      descripcion: parada.stop_desc?.trim() || undefined,
      wheelchairBoarding: !parada.location_type || parada.location_type === '0'
        ? accesibilidadGtfs(parada.wheelchair_boarding) : undefined,
      conServicioDocumentado: false, estadoDato,
    })
  }
  return { agencia, lineas, paradas, inventarioParadas }
}

export function crearCatalogo(datos, fuente) {
  const { agencia, lineas, paradas, inventarioParadas } = prepararInventario(datos)
  const viajes = indexar(datos.trips, 'trip_id', 'trips.txt')
  const pasosPorViaje = agrupar(datos.stop_times, 'trip_id')
  const calendarios = normalizarCalendarios(datos.calendar_dates)
  const geometrias = normalizarGeometrias(datos.shapes)
  const variantes = new Map()
  const rotulosPorVariante = new Map()
  const expediciones = []
  const excluidos = []
  const avisos = {
    pasosHuerfanos: [], variantesSinAjusteGeometrico: [], expedicionesConSaltosDeSecuencia: [],
    pasosConHoraCoincidente: 0, expedicionesConHorasCoincidentes: 0, pasosConHoraDesde24: 0,
    geometriasConSegmentosSinLongitud: [],
  }
  for (const { properties, geometry } of geometrias.values()) {
    const puntos = geometry.coordinates
    const segmentosSinLongitud = puntos.slice(1).filter(([lon, lat], indice) =>
      lon === puntos[indice][0] && lat === puntos[indice][1],
    ).length
    if (segmentosSinLongitud) avisos.geometriasConSegmentosSinLongitud.push({
      shapeId: properties.shapeId, segmentos: segmentosSinLongitud,
    })
  }
  const fechasUsadas = new Set()
  const motivosExclusion = {}
  let pasosAceptados = 0

  for (const [id, filas] of pasosPorViaje) {
    if (!viajes.has(id)) avisos.pasosHuerfanos.push({ tripId: id, secuencias: filas.map((fila) => fila.stop_sequence) })
  }
  for (const viaje of viajes.values()) {
    const motivos = new Set()
    const calendario = calendarios.get(viaje.service_id)
    const geometria = geometrias.get(viaje.shape_id)
    if (!lineas.has(viaje.route_id)) motivos.add('linea_inexistente')
    if (!geometria) motivos.add('geometria_inexistente')
    if (!calendario?.fechasServicio.length) motivos.add('servicio_sin_fecha_activa')
    if (!['0', '1'].includes(viaje.direction_id)) motivos.add('sentido_invalido')

    const filas = pasosPorViaje.get(viaje.trip_id) ?? []
    const { pasos, horasCoincidentes, saltoDeSecuencia } = validarPasos(filas, paradas, motivos)
    if (motivos.size) {
      for (const motivo of motivos) motivosExclusion[motivo] = (motivosExclusion[motivo] ?? 0) + 1
      excluidos.push({
        tripId: viaje.trip_id, routeId: viaje.route_id, shapeId: viaje.shape_id,
        serviceId: viaje.service_id, pasosDescartados: filas.length, motivos: [...motivos],
      })
      continue
    }

    const clave = JSON.stringify([viaje.route_id, viaje.direction_id, viaje.shape_id, pasos.map((paso) => paso.paradaId)])
    let variante = variantes.get(clave)
    if (!variante) {
      const id = identificar('variante', sha256(clave))
      const ajuste = encajaEnGeometria(pasos, geometria.geometry.coordinates, inventarioParadas)
      variante = {
        id, lineaId: identificar('linea', viaje.route_id),
        sentido: { directionId: viaje.direction_id, tipo: 'sinConfirmar' },
        geometriaId: geometria.id, ajusteGeometrico: ajuste ? 'compatible' : 'sinConfirmar',
        secuenciaCompleta: true, paradasOrdenadas: pasos.map(({ paradaId }) => paradaId), estadoDato,
      }
      if (!ajuste) avisos.variantesSinAjusteGeometrico.push(id)
      variantes.set(clave, variante)
      rotulosPorVariante.set(variante.id, new Set())
    }

    const destino = viaje.trip_headsign?.trim() || undefined
    if (destino) rotulosPorVariante.get(variante.id).add(destino)
    const restricciones = pasos.flatMap(({ subida, bajada }, posicion) =>
      subida === '0' && bajada === '0' ? [] : [{ posicion, pickupType: subida, dropOffType: bajada }],
    )
    expediciones.push({
      id: identificar('expedicion', viaje.trip_id), tripId: viaje.trip_id,
      varianteId: variante.id, calendarioId: calendario.id, destino,
      wheelchairAccessible: accesibilidadGtfs(viaje.wheelchair_accessible),
      horasPorPaso: pasos.map(({ llegada, salida }) => [llegada, salida]),
      restriccionesPorPaso: restricciones.length ? restricciones : undefined,
    })
    for (const paso of pasos) inventarioParadas.get(paso.paradaId).conServicioDocumentado = true
    for (const fecha of calendario.fechasServicio) fechasUsadas.add(fecha)
    pasosAceptados += pasos.length
    avisos.pasosConHoraCoincidente += horasCoincidentes
    if (horasCoincidentes) avisos.expedicionesConHorasCoincidentes++
    if (saltoDeSecuencia) avisos.expedicionesConSaltosDeSecuencia.push(viaje.trip_id)
    avisos.pasosConHoraDesde24 += pasos.filter((paso) => paso.llegada >= 86400 || paso.salida >= 86400).length
  }

  const fechas = [...fechasUsadas].sort()
  if (!expediciones.length) throw new Error('El GTFS no contiene expediciones utilizables.')
  const paradasExportadas = [...inventarioParadas.values()]
  const conServicio = paradasExportadas.filter((parada) => parada.conServicioDocumentado).length
  const metadatos = { version: 1, fuenteSha256: fuente.sha256 }
  const catalogo = {
    ...metadatos, fuente: { ...fuente, operador: agencia.agency_name, agencyId: agencia.agency_id || undefined },
    zonaHoraria: agencia.agency_timezone, estadoDato,
    vigencia: { desde: fechas[0], hasta: fechas.at(-1), fechasServicio: fechas },
    lineas: [...lineas.values()].map((linea) => ({
      id: identificar('linea', linea.route_id), routeId: linea.route_id,
      codigoPublico: linea.route_short_name || undefined, nombre: linea.route_long_name || linea.route_short_name,
      routeType: linea.route_type, colorMapa: colorGtfs(linea.route_color),
      colorTexto: colorGtfs(linea.route_text_color),
      estadoDato,
    })),
    paradas: paradasExportadas,
    variantes: [...variantes.values()].map((variante) => ({
      ...variante, rotulos: [...rotulosPorVariante.get(variante.id)].sort(),
    })),
    calendarios: [...calendarios.values()],
  }
  const informe = {
    ...metadatos,
    procesados: Object.fromEntries(Object.entries(datos).map(([tabla, filas]) => [`${tabla}.txt`, filas.length])),
    aceptados: {
      lineas: lineas.size, paradas: paradas.size, paradasConServicio: conServicio,
      paradasSinServicio: paradas.size - conServicio, variantes: variantes.size, geometrias: geometrias.size,
      expediciones: expediciones.length, pasos: pasosAceptados, fechasServicio: fechas.length,
    },
    descartados: { viajes: excluidos.length, pasos: datos.stop_times.length - pasosAceptados },
    motivosExclusion, avisos, viajesExcluidos: excluidos,
  }
  return {
    'catalogo.json': catalogo,
    'geometrias.geojson': { type: 'FeatureCollection', ...metadatos, features: [...geometrias.values()] },
    'expediciones.json': { ...metadatos, unidadHoraria: 'segundos_desde_inicio_del_dia_de_servicio', expediciones },
    'informe-exclusiones.json': informe,
  }
}

export async function importarZip(ruta) {
  const rutaZip = resolve(ruta)
  const zip = await readFile(rutaZip)
  if (zip.readUInt32LE(0) !== 0x04034b50) throw new Error('Se esperaba un ZIP con archivos en su raíz.')
  const hash = sha256(zip)
  const copiaConocida = hash === hashCopiaDocumentada
  const fuente = {
    id: 'nap-tubasa', archivo: basename(rutaZip), sha256: hash, distribuidor: 'NAP / MITRAMS',
    ficha: 'https://nap.transportes.gob.es/ConjuntoDato/Detail/1710',
    ficheroNap: copiaConocida ? '2459' : undefined,
    fechaActualizacion: copiaConocida ? '2026-07-21' : undefined,
    licencia: 'https://nap.transportes.gob.es/licencia-datos',
    atribucion: { texto: 'Powered by MITRAMS', url: 'https://www.transportes.gob.es/' },
    reutilizacion: 'redistribucion_pendiente_de_confirmar',
  }
  const datos = leerGtfs(rutaZip)
  if (hash !== sha256(await readFile(rutaZip))) throw new Error('El ZIP cambió durante la lectura.')
  return crearCatalogo(datos, fuente)
}

async function ejecutar(rutaZip = zipOriginal) {
  const archivos = await importarZip(rutaZip)
  await mkdir(salidaLocal, { recursive: true })
  const temporal = join(salidaLocal, '.importacion-en-curso')
  await mkdir(temporal)
  const tamanos = {}
  try {
    // Preparar los cuatro archivos antes de reemplazar las salidas existentes.
    for (const [nombre, contenido] of Object.entries(archivos)) {
      const texto = `${JSON.stringify(contenido)}\n`
      await writeFile(join(temporal, nombre), texto, 'utf8')
      tamanos[nombre] = Buffer.byteLength(texto)
    }
    for (const nombre of Object.keys(archivos)) {
      await rename(join(temporal, nombre), join(salidaLocal, nombre))
    }
  } finally {
    await rm(temporal, { recursive: true, force: true })
  }
  const { aceptados, descartados } = archivos['informe-exclusiones.json']
  console.log('Catálogo local en datos/gtfs-local/')
  console.log({ aceptados, descartados, bytes: tamanos })
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length > 3) throw new Error('Uso: npm run importar:gtfs -- [ruta-al-zip]')
    await ejecutar(process.argv[2])
  } catch (error) {
    console.error(`Importación GTFS: ${error.message}`)
    process.exitCode = 1
  }
}
