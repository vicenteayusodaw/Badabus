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
