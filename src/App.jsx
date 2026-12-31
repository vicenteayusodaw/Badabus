import { useEffect, useRef } from 'react'
import { HashRouter, matchPath, Route, Routes, useLocation } from 'react-router-dom'
import BarraNavegacion from './componentes/BarraNavegacion.jsx'
import PiePagina from './componentes/PiePagina.jsx'
import Favoritos from './paginas/Favoritos.jsx'
import Inicio from './paginas/Inicio.jsx'
import Lineas from './paginas/Lineas.jsx'
import Mapa from './paginas/Mapa.jsx'
import Recomendaciones from './paginas/Recomendaciones.jsx'
import Tarifas from './paginas/Tarifas.jsx'

function RutasAplicacion() {
  const { pathname } = useLocation()
  const esMapa = Boolean(matchPath('/mapa', pathname))
  const rutaAnterior = useRef(pathname)
  const contenido = useRef(null)

  useEffect(() => {
    if (rutaAnterior.current === pathname) return
    rutaAnterior.current = pathname

    // Al navegar, el foco pasa al título en vez de quedarse en un menú oculto.
    const destino = contenido.current.querySelector(esMapa ? 'main' : 'main h1')
    if (destino) {
      if (!esMapa) destino.tabIndex = -1
      destino.focus({ preventScroll: esMapa })
    }
  }, [pathname, esMapa])

  return (
    <div className={`d-flex flex-column ${esMapa ? 'aplicacion-mapa' : 'min-vh-100'}`} ref={contenido}>
      <BarraNavegacion />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/mapa" element={<Mapa />} />
        <Route path="/lineas" element={<Lineas />} />
        <Route path="/favoritos" element={<Favoritos />} />
        <Route path="/tarifas" element={<Tarifas />} />
        <Route path="/recomendaciones" element={<Recomendaciones />} />
        <Route path="*" element={<Inicio />} />
      </Routes>
      {!esMapa && <PiePagina />}
    </div>
  )
}

function App() {
  return (
    <HashRouter>
      <RutasAplicacion />
    </HashRouter>
  )
}

export default App
