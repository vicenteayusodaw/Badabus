/** Consulta el selector local sin descargar los catálogos o las expediciones. */
export async function cargarLineas(signal, solicitar = fetch) {
  const respuesta = await solicitar('/__badabus/lineas', { signal, mode: 'same-origin' })
  if (respuesta.status === 404) return null
  if (!respuesta.ok) throw new Error('No se pudieron cargar las líneas')
  const datos = await respuesta.json()
  if (!Array.isArray(datos?.lineas) || !datos.periodo) throw new Error('Listado de líneas inválido')
  return datos.lineas.length ? datos : null
}

/** Consulta las variantes y el inventario ordenado de una sola línea. */
export async function cargarFichaLinea(id, signal) {
  const consulta = new URLSearchParams({ id })
  const respuesta = await fetch(`/__badabus/lineas/detalle?${consulta}`, { signal, mode: 'same-origin' })
  if (respuesta.status === 404) return null
  if (!respuesta.ok) throw new Error('No se pudo consultar la línea')
  const ficha = await respuesta.json()
  if (ficha?.id !== id || !Array.isArray(ficha.variantes)) throw new Error('Ficha de línea inválida')
  return ficha
}
