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
  const tamano = cantidad >= 50 ? 58 : cantidad >= 12 ? 50 : 44
  return L.divIcon({
    className: 'paradas-grupo', iconSize: [tamano, tamano],
    html: `<span aria-hidden="true">${cantidad}</span>`,
  })
}

function contenidoPopup(parada) {
  const ficha = document.createElement('article')
  ficha.className = 'parada-ficha'

  const icono = document.createElement('span')
  icono.className = 'parada-ficha-icono'
  icono.innerHTML = iconoAutobus // SVG estático de la aplicación.
  ficha.append(icono)

  const nombre = document.createElement('h2')
  nombre.textContent = parada.nombre
  ficha.append(nombre)
  if (parada.codigo) {
    const codigo = document.createElement('p')
    codigo.textContent = `Código de parada: ${parada.codigo}`
    ficha.append(codigo)
  }
  const aviso = document.createElement('p')
  aviso.textContent = 'Datos históricos de TUBASA'
  aviso.className = 'parada-ficha-historica'
  ficha.append(aviso)
  return ficha
}

const selectorMarcadores = '.parada-marcador, .paradas-grupo'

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
      '.mapa-centrar, .mapa-control-paradas, .mapa-paradas-estado p, .leaflet-control',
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
 */
export function crearCapaParadas(mapa, paradas) {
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
  const popup = L.popup({
    className: 'parada-popup',
    maxWidth: 250,
    autoPanPaddingTopLeft: L.point(15, 150),
    autoPanPaddingBottomRight: L.point(18, 30),
    offset: [0, -13],
  })
  let seleccion = null
  const teclado = habilitarTeclado(mapa)

  function cerrarPopup() {
    if (mapa.hasLayer(popup)) mapa.closePopup(popup)
  }

  popup.on('remove', () => {
    const elemento = seleccion?.getElement()
    elemento?.classList.remove('parada-seleccionada')
    elemento?.setAttribute('aria-pressed', 'false')
    seleccion?.setZIndexOffset(0)
    seleccion = null
  })

  grupo.addLayers(paradas.map((parada) => {
    const marcador = L.marker([parada.latitud, parada.longitud], { icon: iconoParada, autoPanOnFocus: false })
    marcador.on('add', () => {
      const elemento = marcador.getElement()
      elemento.setAttribute('aria-label', parada.codigo ? `${parada.nombre}. Código ${parada.codigo}` : parada.nombre)
      elemento.setAttribute('aria-pressed', 'false')
    })
    marcador.on('click', () => {
      const elemento = marcador.getElement()
      const desdeTeclado = document.activeElement === elemento && elemento.matches(':focus-visible')
      cerrarPopup()
      seleccion = marcador
      marcador.setZIndexOffset(1000)
      elemento.classList.add('parada-seleccionada')
      elemento.setAttribute('aria-pressed', 'true')

      popup.setLatLng(marcador.getLatLng()).setContent(contenidoPopup(parada)).openOn(mapa)
      const cierre = popup.getElement().querySelector('.leaflet-popup-close-button')
      cierre.setAttribute('aria-label', 'Cerrar información de la parada')
      cierre.addEventListener('click', () => {
        if (desdeTeclado) elemento.focus({ preventScroll: true })
      }, { once: true })
      cierre.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape' || evento.key === ' ') {
          evento.preventDefault()
          evento.stopPropagation()
          cierre.click()
        }
      })
      if (desdeTeclado) cierre.focus({ preventScroll: true })
    })
    return marcador
  }))

  mapa.on('zoomstart', cerrarPopup)
  grupo.on('unspiderfied', cerrarPopup)
  grupo.on('animationend spiderfied unspiderfied', teclado.actualizar)
  let primeraVista = true

  function ocultar() {
    cerrarPopup()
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
    ocultar,
    destruir() {
      ocultar()
      teclado.limpiar()
      mapa.off('zoomstart', cerrarPopup)
      grupo.off()
      popup.off()
      grupo.clearLayers()
    },
  }
}
