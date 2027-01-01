import { useState } from 'react'
import { buscarLineas } from '../../lib/transporte/lineas.js'
import InsigniaLinea from './InsigniaLinea.jsx'
import '../../estilos/lineas.css'

/** Presentación compartida entre la página Líneas y el panel del mapa. */
export default function SelectorLineas({ resultado, activa, alElegir }) {
  const [consulta, setConsulta] = useState('')
  const { datos, estado, reintentar } = resultado
  const encontradas = datos ? buscarLineas(datos.lineas, consulta) : []

  return (
    <div className="selector-lineas">
      <label className="lineas-busqueda">
        <span>Buscar por código o nombre</span>
        <input type="search" className="form-control" value={consulta}
          onChange={(evento) => setConsulta(evento.target.value)} />
      </label>
      {estado === 'cargando' && <p role="status">Cargando líneas…</p>}
      {estado === 'no-disponibles' && <p role="status">No hay líneas disponibles en esta vista.</p>}
      {estado === 'error' && <div>
        <p role="status">No se pudieron cargar las líneas.</p>
        <button type="button" className="lineas-accion" onClick={reintentar}>Reintentar</button>
      </div>}
      {datos && <>
        <p className="lineas-resultados" role="status">
          {!encontradas.length ? 'No hay líneas que coincidan con la búsqueda.'
            : `${encontradas.length} de ${datos.lineas.length} líneas`}
        </p>
        <ul className="lineas-lista list-unstyled">
          {encontradas.map((linea) => (
            <li key={linea.id}>
              <button type="button" className="lineas-opcion" aria-pressed={activa?.id === linea.id}
                onClick={() => alElegir(linea.id)}>
                <InsigniaLinea linea={linea} />
                <span>
                  <strong>{linea.nombre || 'Nombre no documentado'}</strong>
                  <small>{linea.cantidadVariantes === 1 ? '1 variante' : `${linea.cantidadVariantes} variantes`}</small>
                </span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
              </button>
            </li>
          ))}
        </ul>
      </>}
    </div>
  )
}
