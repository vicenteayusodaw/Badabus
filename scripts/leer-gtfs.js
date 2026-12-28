import { spawnSync } from 'node:child_process'

const columnasObligatorias = {
  agency: ['agency_name', 'agency_timezone'],
  stops: ['stop_id', 'stop_name', 'stop_lat', 'stop_lon'],
  routes: ['route_id', 'route_type'],
  trips: ['trip_id', 'route_id', 'shape_id', 'service_id', 'direction_id'],
  stop_times: ['trip_id', 'stop_id', 'stop_sequence', 'arrival_time', 'departure_time'],
  calendar_dates: ['service_id', 'date', 'exception_type'],
  shapes: ['shape_id', 'shape_pt_sequence', 'shape_pt_lat', 'shape_pt_lon'],
}

function ejecutarTar(opciones) {
  const { stdout, stderr, status, error } = spawnSync('tar', opciones, {
    maxBuffer: 128 * 1024 * 1024,
  })
  if (error || status !== 0) {
    throw new Error(`No se pudo leer el ZIP con tar (se requiere soporte ZIP): ${error?.message ?? stderr.toString().trim()}`)
  }
  return stdout
}

// Lee los miembros por separado para no extraer ficheros ni perder sus límites.
export function leerGtfs(rutaZip) {
  const archivos = ejecutarTar(['-tf', rutaZip]).toString('utf8').trim().split(/\r?\n/)
  if (archivos.includes('calendar.txt') || archivos.includes('frequencies.txt')) {
    throw new Error('Este importador requiere fechas de servicio explícitas y expediciones sin frequencies.txt.')
  }

  const datos = {}
  for (const [tabla, columnas] of Object.entries(columnasObligatorias)) {
    const archivo = `${tabla}.txt`
    if (archivos.filter((nombre) => nombre === archivo).length !== 1) {
      throw new Error(`El ZIP debe contener exactamente un ${archivo} en su raíz.`)
    }
    const bytes = ejecutarTar(['-xOf', rutaZip, archivo])
    let texto
    try {
      texto = new TextDecoder('utf-8', { fatal: true }).decode(bytes)
    } catch (error) {
      throw new Error(`${archivo}: codificación UTF-8 inválida.`, { cause: error })
    }
    datos[tabla] = leerCsv(texto, archivo, columnas)
  }
  return datos
}

export function leerCsv(texto, archivo, obligatorias = []) {
  const filas = []
  let fila = []
  let campo = ''
  let entreComillas = false
  let cerrado = false

  function terminarCampo() {
    fila.push(campo)
    campo = ''
    cerrado = false
  }

  function terminarFila() {
    terminarCampo()
    if (fila.length !== 1 || fila[0] !== '') filas.push(fila)
    fila = []
  }

  // Dentro de comillas, las comas y saltos de línea pertenecen al campo.
  for (let i = texto.startsWith('\uFEFF') ? 1 : 0; i < texto.length; i++) {
    const caracter = texto[i]
    if (entreComillas) {
      if (caracter === '"' && texto[i + 1] === '"') {
        campo += '"'
        i++
      } else if (caracter === '"') {
        entreComillas = false
        cerrado = true
      } else {
        campo += caracter
      }
    } else if (caracter === ',') {
      terminarCampo()
    } else if (caracter === '\r' || caracter === '\n') {
      terminarFila()
      if (caracter === '\r' && texto[i + 1] === '\n') i++
    } else if (cerrado || (caracter === '"' && campo !== '')) {
      throw new Error(`${archivo}: comillas incorrectas en el registro ${filas.length + 1}.`)
    } else if (caracter === '"') {
      entreComillas = true
    } else {
      campo += caracter
    }
  }

  if (entreComillas) throw new Error(`${archivo}: campo entre comillas sin cerrar.`)
  terminarFila()

  const [cabecera, ...registros] = filas
  if (!cabecera || cabecera.some((columna) => !columna) || new Set(cabecera).size !== cabecera.length) {
    throw new Error(`${archivo}: cabecera vacía o con columnas duplicadas.`)
  }
  const faltantes = obligatorias.filter((columna) => !cabecera.includes(columna))
  if (faltantes.length) throw new Error(`${archivo}: faltan columnas: ${faltantes.join(', ')}.`)

  return registros.map((valores, indice) => {
    if (valores.length !== cabecera.length) {
      throw new Error(`${archivo}: número de columnas incorrecto en el registro ${indice + 2}.`)
    }
    return Object.fromEntries(cabecera.map((columna, i) => [columna, valores[i]]))
  })
}
