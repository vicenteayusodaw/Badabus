import { useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import marcaBadaBus from '../img/marca-badabus.svg'

const enlaces = [
  { texto: 'Inicio', ruta: '/' },
  { texto: 'Mapa', ruta: '/mapa' },
  { texto: 'Líneas', ruta: '/lineas' },
  { texto: 'Favoritos', ruta: '/favoritos' },
]

const enlacesInformacion = [
  { texto: 'Tarifas', ruta: '/tarifas' },
  { texto: 'Recomendaciones', ruta: '/recomendaciones' },
]

function BarraNavegacion() {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [informacionAbierta, setInformacionAbierta] = useState(false)
  const botonMenu = useRef(null)
  const botonInformacion = useRef(null)
  const { pathname } = useLocation()
  const informacionActiva = enlacesInformacion.some(({ ruta }) => pathname === ruta)

  function cerrarMenu() {
    setMenuAbierto(false)
    setInformacionAbierta(false)
  }

  function cerrarConEscape(evento) {
    if (evento.key !== 'Escape') return

    if (informacionAbierta) {
      setInformacionAbierta(false)
      botonInformacion.current.focus()
    } else if (menuAbierto && botonMenu.current.getClientRects().length) {
      cerrarMenu()
      botonMenu.current.focus()
    }
  }

  return (
    <header>
      <nav
        className="navbar navbar-expand-md navbar-dark navegacion-badabus"
        aria-label="Navegación principal"
        onKeyDown={cerrarConEscape}
      >
        <div className="container">
          <NavLink
            className="navbar-brand fw-semibold"
            to="/"
            onClick={cerrarMenu}
          >
            <img className="marca-badabus" src={marcaBadaBus} alt="" width="26" height="26" />
            BadaBus
          </NavLink>

          <button
            className="navbar-toggler"
            ref={botonMenu}
            type="button"
            aria-controls="menu-principal"
            aria-expanded={menuAbierto}
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => menuAbierto ? cerrarMenu() : setMenuAbierto(true)}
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
              <li
                className="nav-item dropdown"
                onBlur={(evento) => {
                  if (!evento.currentTarget.contains(evento.relatedTarget)) setInformacionAbierta(false)
                }}
              >
                <button
                  type="button"
                  className={`nav-link dropdown-toggle${informacionActiva ? ' active' : ''}`}
                  ref={botonInformacion}
                  aria-controls="enlaces-informacion"
                  aria-expanded={informacionAbierta}
                  onClick={() => setInformacionAbierta((abierta) => !abierta)}
                >
                  Información
                </button>
                <ul
                  id="enlaces-informacion"
                  className={`dropdown-menu dropdown-menu-end${informacionAbierta ? ' show' : ''}`}
                >
                  {enlacesInformacion.map(({ texto, ruta }) => (
                    <li key={ruta}>
                      <NavLink className="dropdown-item" to={ruta} end onClick={cerrarMenu}>
                        {texto}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default BarraNavegacion
