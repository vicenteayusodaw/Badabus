import { useLayoutEffect, useRef } from 'react'
import SelectorLineas from '../transporte/SelectorLineas.jsx'

export default function PanelLineasMapa({ resultado, activa, alElegir, cerrar }) {
  const titulo = useRef(null)
  useLayoutEffect(() => { titulo.current.focus({ preventScroll: true }) }, [])

  return (
    <aside id="panel-lineas" className="panel-parada panel-parada-expandido panel-lineas" aria-labelledby="titulo-selector-lineas">
      <header className="panel-parada-cabecera">
        <div>
          <h2 id="titulo-selector-lineas" ref={titulo} tabIndex={-1}>Líneas en el mapa</h2>
        </div>
        <button type="button" className="panel-parada-boton panel-lineas-restablecer" aria-pressed={!activa}
          aria-label="Mostrar todas las paradas" onClick={() => alElegir(null)}>Todas</button>
        <button type="button" className="panel-parada-boton panel-parada-cerrar" aria-label="Cerrar selector de líneas" onClick={cerrar}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
      </header>
      <div className="panel-parada-interior">
        <SelectorLineas resultado={resultado} activa={activa} alElegir={alElegir} />
      </div>
    </aside>
  )
}
