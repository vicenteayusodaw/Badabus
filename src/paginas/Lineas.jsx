import { lazy, Suspense } from 'react'

const LineasLocales = __PARADAS_LOCALES__ ? lazy(() => import('../componentes/transporte/LineasLocales.jsx')) : null

function Lineas() {
  return (
    <main className="container py-5">
      <section aria-labelledby="titulo-lineas">
        <h1 id="titulo-lineas">Líneas</h1>
        {LineasLocales ? <>
          <p className="lead">Consulta las variantes y paradas documentadas del catálogo histórico.</p>
          <Suspense fallback={<p role="status">Abriendo el listado de líneas…</p>}><LineasLocales /></Suspense>
        </> : <p className="lead">El catálogo histórico de líneas no está disponible en esta versión.</p>}
      </section>
    </main>
  )
}

export default Lineas
