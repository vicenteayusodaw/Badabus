import L from 'leaflet'
import { MarkerClusterGroup } from 'leaflet.markercluster'

export const iconoAutobus = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
  <rect x="5" y="4" width="14" height="14" rx="3"/><path d="M5 11h14M8 18v2m8-2v2M8 14.5h1m6 0h1"/>
</svg>`

const iconoParada = L.divIcon({
  className: 'parada-marcador', iconSize: [36, 36],
  html: `<span class="parada-marcador-circulo">${iconoAutobus}</span>`,
})

function iconoGrupo(grupo) {
  const cantidad = grupo.getChildCount()
  const nivel = cantidad >= 15 ? 'grande' : cantidad >= 6 ? 'mediano' : 'pequeno'
  return L.divIcon({
    className: `paradas-grupo paradas-grupo-${nivel}`, iconSize: [44, 44],
    html: `<span class="paradas-grupo-circulo" aria-hidden="true">${cantidad}</span>`,
  })
}

const selectorMarcadores = '.parada-marcador, .paradas-grupo'
const selectorControles = '.mapa-centrar, .mapa-paradas-botones button, .mapa-control-paradas'

/** Un punto de entrada con Tab; las flechas recorren el conjunto visible en orden visual. */
function habilitarTeclado(mapa) {
  const lienzo = mapa.getContainer()
  const panel = mapa.getPane('markerPane')
  let preferido = null
  let ultimoFoco = null
  let visibles = []

  function actualizar() {
    const limites = lienzo.getBoundingClientRect()
    const controles = [...lienzo.parentElement.querySelectorAll(
      `${selectorControles}, .mapa-paradas-estado p, .leaflet-control`,
    )].map((control) => control.getBoundingClientRect())
    const elementos = [...panel.querySelectorAll(selectorMarcadores)]
    visibles = elementos.map((el) => ({ el, rect: el.getBoundingClientRect() }))
      .filter(({ el, rect }) => {
        const x = rect.left + rect.width / 2
        const y = rect.top + rect.height / 2
        return el.style.opacity !== '0' && x > limites.left && x < limites.right
          && y > limites.top && y < limites.bottom
          && !controles.some((control) => x > control.left && x < control.right && y > control.top && y < control.bottom)
      })
      .sort((a, b) => a.rect.top - b.rect.top || a.rect.left - b.rect.left)
      .map(({ el }) => el)
    if (!visibles.includes(preferido)) preferido = visibles[0]
    for (const el of elementos) el.tabIndex = el === preferido ? 0 : -1
    // Al reagrupar, Leaflet puede quitar del DOM el botón que tenía el foco.
    if (ultimoFoco && !ultimoFoco.isConnected && document.activeElement === document.body) {
      ultimoFoco = null
      const destino = preferido ?? lienzo
      destino.focus({ preventScroll: true })
    }
  }

  function enfocar(evento) {
    ultimoFoco = panel.contains(evento.target) && evento.target.matches(selectorMarcadores) ? evento.target : null
    if (ultimoFoco) {
      preferido = ultimoFoco
      actualizar()
    }
  }

  function pulsar(evento) {
    const elemento = evento.target
    if (!elemento.matches(selectorMarcadores)) return
    if (evento.key === 'Enter' || evento.key === ' ') {
      evento.preventDefault()
      evento.stopPropagation()
      elemento.click()
      return
    }
    const paso = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[evento.key]
    if (!paso || !visibles.length) return
    evento.preventDefault()
    evento.stopPropagation()
    const i = visibles.indexOf(elemento)
    visibles[(i + paso + visibles.length) % visibles.length].focus({ preventScroll: true })
  }

  const observador = new MutationObserver(actualizar)
  observador.observe(panel, { childList: true })
  mapa.on('moveend', actualizar)
  document.addEventListener('focusin', enfocar)
  lienzo.addEventListener('keydown', pulsar, true)
  return {
    actualizar,
    limpiar() {
      observador.disconnect()
      mapa.off('moveend', actualizar)
      document.removeEventListener('focusin', enfocar)
      lienzo.removeEventListener('keydown', pulsar, true)
    },
  }
}

/**
 * Crea una capa por conjunto de datos. Seleccionar o alternar la visibilidad no
 * reconstruye ni las paradas ni la instancia de Leaflet.
 * @param {import('leaflet').Map} mapa
 * @param {import('../../lib/transporte/normalizarParadas.js').ParadaMapa[]} paradas
 * @param {(parada: import('../../lib/transporte/normalizarParadas.js').ParadaMapa | null) => void} alSeleccionar
 */
export function crearCapaParadas(mapa, paradas, alSeleccionar) {
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const grupo = new MarkerClusterGroup({
    attribution: '<a href="https://www.transportes.gob.es/">Powered by MITRAMS</a>',
    maxClusterRadius: (zoom) => zoom >= 17 ? 36 : 52,
    iconCreateFunction: iconoGrupo,
    clusterLabel: (cluster) => `${cluster.getChildCount()} paradas. Ampliar agrupación`,
    showCoverageOnHover: false,
    animate: !reducirMovimiento,
    animateAddingMarkers: false,
    spiderfyDistanceMultiplier: 1.4,
  })
  let resaltado = null
  const teclado = habilitarTeclado(mapa)
  const porId = new Map()
  let mostrados = new Set(paradas.map(({ id }) => id))

  function aplicarResaltado(marcador, activo) {
    if (!marcador) return
    marcador.setZIndexOffset(activo ? 1000 : 0)
    const elemento = marcador.getElement()
    elemento?.classList.toggle('parada-seleccionada', activo)
    elemento?.setAttribute('aria-pressed', String(activo))
  }

  function limpiarSeleccion() {
    if (resaltado) alSeleccionar(null)
  }

  function asegurarVisible() {
    if (!resaltado?.getElement()) return
    const posicion = mapa.latLngToContainerPoint(resaltado.getLatLng())
    const { x, y } = mapa.getSize()
    const lienzo = mapa.getContainer()
    const limites = lienzo.getBoundingClientRect()
    const margen = 29
    const acotar = (valor, maximo) => Math.round(Math.max(margen, Math.min(maximo - margen, valor)))
    const controles = lienzo.parentElement.querySelectorAll(
      `${selectorControles}, .leaflet-control-zoom, .leaflet-control-attribution`,
    )
    const obstaculos = [...controles].map((control) => {
      const rect = control.getBoundingClientRect()
      return {
        izquierda: Math.floor(rect.left - limites.left - margen),
        derecha: Math.ceil(rect.right - limites.left + margen),
        arriba: Math.floor(rect.top - limites.top - margen),
        abajo: Math.ceil(rect.bottom - limites.top + margen),
      }
    })
    // Los candidatos más cercanos quedan en el punto actual o en los bordes
    // del área útil y sus controles, sin recentrar todo el mapa por defecto.
    const xs = [posicion.x, ...obstaculos.flatMap(({ izquierda, derecha }) => [izquierda, derecha])]
    const ys = [posicion.y, ...obstaculos.flatMap(({ arriba, abajo }) => [arriba, abajo])]
    let objetivo = L.point(acotar(posicion.x, x), acotar(posicion.y, y))
    let distancia = Infinity
    for (const horizontal of xs) {
      for (const vertical of ys) {
        const punto = L.point(acotar(horizontal, x), acotar(vertical, y))
        if (obstaculos.some(({ izquierda, derecha, arriba, abajo }) =>
          punto.x > izquierda && punto.x < derecha && punto.y > arriba && punto.y < abajo)) continue
        const diferencia = punto.distanceTo(posicion)
        if (diferencia >= distancia) continue
        objetivo = punto
        distancia = diferencia
      }
    }
    const ajuste = posicion.subtract(objetivo)
    if (ajuste.x || ajuste.y) mapa.panBy(ajuste, { animate: false })
  }

  grupo.addLayers(paradas.map((parada) => {
    const marcador = L.marker([parada.latitud, parada.longitud], { icon: iconoParada, autoPanOnFocus: false })
    porId.set(parada.id, marcador)
    marcador.on('add', () => {
      const elemento = marcador.getElement()
      elemento.setAttribute('aria-label', parada.codigo ? `${parada.nombre}. Código ${parada.codigo}` : parada.nombre)
      aplicarResaltado(marcador, resaltado === marcador)
    })
    marcador.on('click', () => alSeleccionar(parada))
    return marcador
  }))

  mapa.on('click zoomstart badabus:recentrar', limpiarSeleccion)
  mapa.on('resize', asegurarVisible)
  grupo.on('unspiderfied', limpiarSeleccion)
  grupo.on('animationend spiderfied unspiderfied', teclado.actualizar)
  let primeraVista = true

  function ocultar() {
    if (mapa.hasLayer(grupo)) mapa.removeLayer(grupo)
  }

  return {
    mostrar() {
      grupo.addTo(mapa)
      if (primeraVista && !paradas.some(({ latitud, longitud }) => mapa.getBounds().contains([latitud, longitud]))) {
        mapa.fitBounds(grupo.getBounds(), { maxZoom: 14, padding: [40, 40], animate: false })
      }
      primeraVista = false
      teclado.actualizar()
    },
    filtrar(ids) {
      const siguientes = ids ?? porId.keys()
      const nuevos = new Set([...siguientes].filter((id) => porId.has(id)))
      const retirar = [...mostrados].filter((id) => !nuevos.has(id)).map((id) => porId.get(id))
      const incorporar = [...nuevos].filter((id) => !mostrados.has(id)).map((id) => porId.get(id))
      if (retirar.length) grupo.removeLayers(retirar)
      if (incorporar.length) grupo.addLayers(incorporar)
      mostrados = nuevos
      teclado.actualizar()
    },
    ajustarAlFiltro() {
      const limites = grupo.getBounds()
      if (!limites.isValid()) return
      mapa.invalidateSize({ animate: false })
      mapa.fitBounds(limites, { maxZoom: 15, paddingTopLeft: [42, 70], paddingBottomRight: [58, 42], animate: false })
    },
    resaltar(id) {
      aplicarResaltado(resaltado, false)
      resaltado = porId.get(id)
      aplicarResaltado(resaltado, true)
      // Primero actualiza el tamaño del lienzo tras el cambio de la cuadrícula.
      mapa.invalidateSize({ animate: false })
      asegurarVisible()
    },
    devolverFoco(id) {
      const elemento = porId.get(id)?.getElement() ?? mapa.getContainer()
      elemento.focus({ preventScroll: true })
    },
    ocultar,
    destruir() {
      ocultar()
      teclado.limpiar()
      mapa.off('click zoomstart badabus:recentrar', limpiarSeleccion)
      mapa.off('resize', asegurarVisible)
      grupo.off()
      grupo.clearLayers()
    },
  }
}
