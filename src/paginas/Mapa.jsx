import { lazy, Suspense } from 'react'

const MapaInteractivo = lazy(() => import('../componentes/MapaInteractivo.jsx').catch(() => ({
  default: () => <p className="p-3" role="alert">No se pudo abrir el mapa. Recarga la página para volver a intentarlo.</p>,
})))

function Mapa() {
  return (
    <main className="mapa-pagina" aria-labelledby="titulo-mapa" tabIndex={-1}>
      <h1 id="titulo-mapa" className="visually-hidden">Mapa de Badajoz</h1>
      <Suspense fallback={<p className="p-3" role="status">Cargando el mapa…</p>}>
        <MapaInteractivo />
      </Suspense>
    </main>
  )
}

export default Mapa
