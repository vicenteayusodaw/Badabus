/**
 * Devuelve la proyección de paradas para el mapa, no el inventario GTFS.
 * @param {AbortSignal} signal
 * @param {typeof fetch} solicitar
 */
export async function cargarParadas(signal, solicitar = fetch) {
  const respuesta = await solicitar('/__badabus/paradas', { signal, mode: 'same-origin' })
  if (respuesta.status === 404) return null
  if (!respuesta.ok) throw new Error('No se pudieron cargar las paradas')
  const datos = await respuesta.json()
  if (!Array.isArray(datos?.paradas) || !datos.periodo) throw new Error('Respuesta de paradas inválida')
  return datos
}

/** Solicita exclusivamente la ficha del ID interno seleccionado. */
export async function cargarDetalleParada(id, signal, solicitar = fetch) {
  const consulta = new URLSearchParams({ id })
  const respuesta = await solicitar(`/__badabus/paradas/detalle?${consulta}`, { signal, mode: 'same-origin' })
  if (!respuesta.ok) throw new Error('No se pudo cargar el detalle de la parada')
  const detalle = await respuesta.json()
  if (detalle?.id !== id || !Array.isArray(detalle.lineas)) throw new Error('Detalle de parada inválido')
  return detalle
}
