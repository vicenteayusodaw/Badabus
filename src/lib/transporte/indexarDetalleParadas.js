const orden = new Intl.Collator('es', { numeric: true, sensitivity: 'base' })
const lista = (valor) => Array.isArray(valor) ? valor : []
const texto = (valor) => typeof valor === 'string' ? valor.trim() : ''
const color = (valor) => /^#[a-f\d]{6}$/i.test(valor) ? valor : null

/**
 * Indexa las variantes por parada y línea sin cargar expediciones. Una parada
 * repetida en un circuito puede ser de paso y terminal en la misma variante.
 * @param {object} catalogo Catálogo histórico normalizado por el importador.
 * @param {import('./normalizarParadas.js').ParadaMapa[]} paradas Paradas publicables en la vista local.
 * @param {{desde:string,hasta:string}} periodo
 */
export function indexarDetalleParadas(catalogo, paradas, periodo) {
  const inventario = new Map(lista(catalogo.paradas).filter(Boolean).map((parada) => [parada.id, parada]))
  const lineas = new Map(lista(catalogo.lineas).filter((linea) => texto(linea?.id)).map((linea) => [linea.id, {
    id: linea.id, codigo: texto(linea.codigoPublico) || null, nombre: texto(linea.nombre) || null,
    color: color(linea.colorMapa), colorTexto: color(linea.colorTexto),
  }]))
  const indice = new Map(paradas.map(({ id }) => [id, new Map()]))
  const variantesVistas = new Set()
  for (const variante of lista(catalogo.variantes)) {
    const linea = lineas.get(variante?.lineaId)
    if (!linea || !texto(variante.id) || variantesVistas.has(variante.id)) continue
    variantesVistas.add(variante.id)
    const secuencia = lista(variante.paradasOrdenadas)
    const ultima = secuencia.at(-1)
    const circular = secuencia.length > 2 && secuencia[0] === ultima
    const rotulos = [...new Set(lista(variante.rotulos).map(texto).filter(Boolean))].sort(orden.compare)
    const sentido = ['0', '1'].includes(variante.sentido?.directionId) ? variante.sentido.directionId : null
    const anteriores = new Set(secuencia.slice(0, -1))
    for (const paradaId of new Set(secuencia)) {
      const porLinea = indice.get(paradaId)
      if (!porLinea) continue
      if (!porLinea.has(linea.id)) porLinea.set(linea.id, { ...linea, variantes: [] })
      const esPaso = anteriores.has(paradaId)
      porLinea.get(linea.id).variantes.push({
        id: variante.id, sentido, rotulos, circular, esPaso,
        esTerminal: variante.secuenciaCompleta === true && paradaId === ultima,
        ultimaParada: variante.secuenciaCompleta === true && esPaso && paradaId !== ultima
          ? texto(inventario.get(ultima)?.nombre) || null : null,
      })
    }
  }

  const fuente = {
    operador: texto(catalogo.fuente?.operador) || null,
    distribuidor: texto(catalogo.fuente?.distribuidor) || null,
  }
  return new Map(paradas.map((parada) => {
    const origen = inventario.get(parada.id)
    const acceso = origen?.wheelchairBoarding
    const relacionadas = [...indice.get(parada.id).values()].sort((a, b) =>
      orden.compare(a.codigo || a.nombre || a.id, b.codigo || b.nombre || b.id))
    return [parada.id, {
      ...parada, descripcion: texto(origen?.descripcion) || null,
      accesibilidad: acceso === '1' ? 'accesible' : acceso === '2' ? 'no-accesible' : 'desconocida',
      lineas: relacionadas, fuente, periodo,
    }]
  }))
}
