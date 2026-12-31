/** @typedef {{id:string,nombre:string,codigo:string|null,latitud:number,longitud:number}} ParadaMapa */

function fechaValida(valor) {
  if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false
  const fecha = new Date(`${valor}T00:00:00Z`)
  return Number.isFinite(fecha.getTime()) && fecha.toISOString().slice(0, 10) === valor
}

/**
 * Reduce el catálogo a lo que necesita el mapa. Un ID repetido es ambiguo:
 * se excluyen todas sus copias en vez de elegir una por el orden del archivo.
 * @param {unknown} catalogo
 * @returns {{periodo:{desde:string,hasta:string}, paradas:ParadaMapa[], descartadas:Record<string,number>}}
 */
export function normalizarParadas(catalogo) {
  const desde = catalogo?.vigencia?.desde
  const hasta = catalogo?.vigencia?.hasta
  if (catalogo?.version !== 1 || catalogo.estadoDato?.vigencia !== 'historico'
    || !fechaValida(desde) || !fechaValida(hasta) || desde > hasta || !Array.isArray(catalogo.paradas)) {
    throw new TypeError('Formato o vigencia del catálogo incompatibles')
  }

  const ids = new Set()
  const repetidos = new Set()
  for (const parada of catalogo.paradas) {
    if (ids.has(parada?.id)) repetidos.add(parada.id)
    if (typeof parada?.id === 'string') ids.add(parada.id)
  }

  const descartadas = { incompletas: 0, idDuplicado: 0, sinServicio: 0, coordenadasInvalidas: 0 }
  const paradas = []
  for (const parada of catalogo.paradas) {
    if (typeof parada?.id !== 'string' || !parada.id.trim() || typeof parada.nombre !== 'string'
      || !parada.nombre.trim() || typeof parada.conServicioDocumentado !== 'boolean') {
      descartadas.incompletas++
    } else if (repetidos.has(parada.id)) {
      descartadas.idDuplicado++
    } else if (!parada.conServicioDocumentado) {
      descartadas.sinServicio++
    } else {
      const { latitud, longitud } = parada.coordenadas ?? {}
      // EPSG:3857 no representa los polos.
      if (!Number.isFinite(latitud) || Math.abs(latitud) > 85.05112878
        || !Number.isFinite(longitud) || Math.abs(longitud) > 180) {
        descartadas.coordenadasInvalidas++
        continue
      }
      paradas.push({
        id: parada.id,
        nombre: parada.nombre.trim(),
        codigo: typeof parada.codigo === 'string' ? parada.codigo.trim() || null : null,
        latitud,
        longitud,
      })
    }
  }
  return { periodo: { desde, hasta }, paradas, descartadas }
}
