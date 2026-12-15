import { HashRouter, Route, Routes } from 'react-router-dom'
import BarraNavegacion from './componentes/BarraNavegacion.jsx'
import Favoritos from './paginas/Favoritos.jsx'
import Inicio from './paginas/Inicio.jsx'
import Lineas from './paginas/Lineas.jsx'
import Mapa from './paginas/Mapa.jsx'

function App() {
  return (
    <HashRouter>
      <div className="d-flex flex-column min-vh-100">
        <BarraNavegacion />

        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/mapa" element={<Mapa />} />
          <Route path="/lineas" element={<Lineas />} />
          <Route path="/favoritos" element={<Favoritos />} />
          <Route path="*" element={<Inicio />} />
        </Routes>
      </div>
    </HashRouter>
  )
}

export default App