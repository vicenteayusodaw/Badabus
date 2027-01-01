const orden = new Intl.Collator('es', { numeric: true, sensitivity: 'base' })
const texto = (valor) => typeof valor === 'string' ? valor.trim() : ''
const color = (valor) => /^#[a-f\d]{6}$/i.test(valor) ? valor : null
const lista = (valor) => Array.isArray(valor) ? valor : []
const normalizar = (valor) => texto(valor).normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function idTransporteValido(id) {
  return typeof id === 'string' && id.length > 0 && id.length <= 160
    && id === id.trim() && !/[\u0000-\u001f\u007f/\\]/.test(id)
}

export function proyectarLinea(linea) {
  return {
    id: linea.id, codigo: texto(linea.codigoPublico) || null, nombre: texto(linea.nombre) || null,
    color: color(linea.colorMapa), colorTexto: color(linea.colorTexto),
  }
}

export const compararLineas = (a, b) => orden.compare(a.codigo || a.nombre || a.id, b.codigo || b.nombre || b.id)

/** Índice del selector y fichas de línea, sin geometrías ni expediciones. */
export function indexarLineas(catalogo, detallesParadas) {
  const fichas = new Map()
  for (const linea of lista(catalogo.lineas)) {
    if (idTransporteValido(linea?.id) && !fichas.has(linea.id)) {
      fichas.set(linea.id, { ...proyectarLinea(linea), variantes: [] })
    }
  }
  const paradasPorLinea = new Map([...fichas.keys()].map((id) => [id, []]))
  for (const parada of detallesParadas.values()) {
    for (const { id } of parada.lineas) paradasPorLinea.get(id)?.push(parada.id)
  }
  const vistas = new Set()
  for (const variante of lista(catalogo.variantes)) {
    const linea = fichas.get(variante?.lineaId)
    if (!linea || !idTransporteValido(variante.id) || vistas.has(variante.id)) continue
    vistas.add(variante.id)
    const secuencia = lista(variante.paradasOrdenadas)
    const paradas = secuencia.map((id) => {
      const parada = detallesParadas.get(id)
      return parada ? { id, nombre: parada.nombre, codigo: parada.codigo } : null
    })
    linea.variantes.push({
      id: variante.id,
      sentido: ['0', '1'].includes(variante.sentido?.directionId) ? variante.sentido.directionId : null,
      rotulos: [...new Set(lista(variante.rotulos).map(texto).filter(Boolean))].sort(orden.compare),
      secuenciaCompleta: variante.secuenciaCompleta === true && paradas.length > 0 && paradas.every(Boolean),
      paradas: paradas.filter(Boolean),
    })
  }
  const lineas = [...fichas.values()].map(({ variantes, ...linea }) => ({
    ...linea, cantidadVariantes: variantes.length, paradasIds: paradasPorLinea.get(linea.id),
  })).sort(compararLineas)
  return { lineas, fichas }
}

export function buscarLineas(lineas, consulta) {
  const palabras = normalizar(consulta).split(/\s+/).filter(Boolean)
  return lineas.filter(({ codigo, nombre }) => {
    const textoBusqueda = normalizar(`${codigo ?? ''} ${nombre ?? ''}`)
    return palabras.every((palabra) => textoBusqueda.includes(palabra))
  })
}

export function resolverLinea(lineas, id) {
  return idTransporteValido(id) ? lineas.find((linea) => linea.id === id) ?? null : null
}

/** null restablece el inventario; un filtro sin paradas devuelve un conjunto vacío. */
export function idsParadasDeLinea(linea) {
  return linea ? new Set(linea.paradasIds) : null
}
