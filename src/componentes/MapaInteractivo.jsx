import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const ParadasMapa = __PARADAS_LOCALES__
  ? import('./mapa/ParadasMapa.jsx').then(({ default: Componente }) => Componente, () => null)
  : null

const centroBadajoz = [38.8794, -6.9707]
const zoomInicial = 14
const urlTeselas = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'

function MapaInteractivo() {
  const contenedor = useRef(null)
  const mapaActual = useRef(null)
  const [CapaParadas, setCapaParadas] = useState(null)
  const [estado, setEstado] = useState('cargando')

  useEffect(() => {
    const lienzo = contenedor.current
    const animar = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mapa = L.map(lienzo, {
      zoomControl: false,
      zoomAnimation: animar,
      fadeAnimation: animar,
      markerZoomAnimation: animar,
      inertia: animar,
    }).setView(centroBadajoz, zoomInicial)
    mapaActual.current = mapa

    L.control.zoom({
      position: 'topright',
      zoomInTitle: 'Acercar',
      zoomOutTitle: 'Alejar',
    }).addTo(mapa)
    mapa.attributionControl.setPrefix('<a href="https://leafletjs.com/">Leaflet</a>')

    // El navegador pide solo las teselas de la vista y gestiona su caché HTTP.
    let falloEnCarga = false
    const capaBase = L.tileLayer(urlTeselas, {
      maxZoom: 19,
      referrerPolicy: 'strict-origin-when-cross-origin',
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    })
    capaBase.on({
      loading: () => { falloEnCarga = false },
      tileerror: () => {
        falloEnCarga = true
        setEstado('error')
      },
      load: () => setEstado(falloEnCarga ? 'error' : 'listo'),
    })
    capaBase.addTo(mapa)

    // Recalcula la vista cuando cambia el espacio disponible, sin recrear el mapa.
    const observador = new ResizeObserver(() => {
      mapa.invalidateSize({ animate: false, debounceMoveend: true })
    })
    observador.observe(lienzo)

    return () => {
      observador.disconnect()
      capaBase.off()
      mapa.remove()
      mapaActual.current = null
    }
  }, [])

  function centrarEnBadajoz() {
    const mapa = mapaActual.current
    mapa?.fire('badabus:recentrar')
    mapa?.setView(centroBadajoz, zoomInicial, { animate: false })
  }

  useEffect(() => {
    if (!ParadasMapa) return
    let activo = true
    ParadasMapa.then((Componente) => {
      if (activo) setCapaParadas(() => Componente ?? ParadasNoDisponibles)
    })
    return () => { activo = false }
  }, [])

  return (
    <div className="mapa-escena">
      <button
        type="button"
        className="mapa-centrar"
        aria-label="Centrar en Badajoz"
        onClick={centrarEnBadajoz}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.75" strokeLinecap="round" aria-hidden="true" focusable="false">
          <circle cx="12" cy="12" r="7" />
          <circle cx="12" cy="12" r="2" />
          <path d="M12 2v3m0 14v3M2 12h3m14 0h3" />
        </svg>
        <span>Centrar en Badajoz</span>
      </button>
      <div className="mapa-lienzo" ref={contenedor} role="region" aria-label="Mapa interactivo de Badajoz" />
      {CapaParadas && <CapaParadas mapa={mapaActual.current} />}
      {!__PARADAS_LOCALES__ && <ParadasNoDisponibles />}
      <div className="mapa-estado" role="status">
        {estado === 'cargando' && <p>Cargando el mapa…</p>}
        {estado === 'error' && <p>No se pudo cargar parte del mapa. Comprueba tu conexión y recarga la página.</p>}
      </div>
    </div>
  )
}

function ParadasNoDisponibles() {
  return <p className="mapa-sin-paradas">Paradas no disponibles en esta vista.</p>
}

export default MapaInteractivo
