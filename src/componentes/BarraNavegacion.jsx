import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const enlaces = [
  { texto: 'Inicio', ruta: '/' },
  { texto: 'Mapa', ruta: '/mapa' },
  { texto: 'Líneas', ruta: '/lineas' },
  { texto: 'Favoritos', ruta: '/favoritos' },
]

function BarraNavegacion() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  const cerrarMenu = () => setMenuAbierto(false)

  return (
    <header>
      <nav
        className="navbar navbar-expand-md navbar-dark bg-dark"
        aria-label="Navegación principal"
      >
        <div className="container">
          <NavLink
            className="navbar-brand fw-semibold"
            to="/"
            onClick={cerrarMenu}
          >
            BadaBus
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            aria-controls="menu-principal"
            aria-expanded={menuAbierto}
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuAbierto((abierto) => !abierto)}
          >
            <span className="navbar-toggler-icon" aria-hidden="true" />
          </button>

          <div
            id="menu-principal"
            className={`collapse navbar-collapse ${menuAbierto ? 'show' : ''}`}
          >
            <ul className="navbar-nav ms-auto">
              {enlaces.map(({ texto, ruta }) => (
                <li className="nav-item" key={ruta}>
                  <NavLink
                    className={({ isActive }) =>
                      `nav-link ${isActive ? 'active' : ''}`
                    }
                    to={ruta}
                    end={ruta === '/'}
                    onClick={cerrarMenu}
                  >
                    {texto}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default BarraNavegacion
