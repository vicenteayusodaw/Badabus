import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useParadas } from '../../hooks/useParadas.js'
import { crearCapaParadas, iconoAutobus } from '../../servicios/mapas/capaParadas.js'
import PanelParada, { mostrarFecha } from './PanelParada.jsx'
import '../../estilos/paradas.css'

function ParadasMapa({ mapa }) {
  const { datos, estado, reintentar } = useParadas()
  const [visible, setVisible] = useState(true)
  const [seleccion, setSeleccion] = useState(null)
  const [cache] = useState(() => new Map())
  const capaActual = useRef(null)
  const focoPendiente = useRef(null)

  useLayoutEffect(() => {
    if (!mapa || !datos) return
    const capa = crearCapaParadas(mapa, datos.paradas, setSeleccion)
    capaActual.current = capa
    return () => {
      capa.destruir()
      capaActual.current = null
    }
  }, [mapa, datos])

  useLayoutEffect(() => {
    if (visible) capaActual.current?.mostrar()
    else capaActual.current?.ocultar()
  }, [visible, mapa, datos])

  useLayoutEffect(() => {
    capaActual.current?.resaltar(seleccion?.id)
    if (focoPendiente.current) {
      capaActual.current?.devolverFoco(focoPendiente.current)
      focoPendiente.current = null
    }
  }, [seleccion, mapa, datos])

  useEffect(() => {
    if (!seleccion || !mapa) return
    const escena = mapa.getContainer().parentElement
    function cerrarConEscape(evento) {
      if (evento.key !== 'Escape') return
      evento.preventDefault()
      evento.stopPropagation()
      focoPendiente.current = seleccion.id
      setSeleccion(null)
    }
    escena.addEventListener('keydown', cerrarConEscape, true)
    return () => escena.removeEventListener('keydown', cerrarConEscape, true)
  }, [seleccion, mapa])

  return (
    <>
      <div className="mapa-paradas-controles">
        {datos && (
          <button type="button" className="mapa-control-paradas" aria-pressed={visible}
            aria-describedby="ayuda-paradas" onClick={() => {
              setSeleccion(null)
              setVisible((actual) => !actual)
            }}>
            <span className="mapa-icono-paradas" aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconoAutobus }} />
            Paradas
          </button>
        )}
        <div className="mapa-paradas-estado" role="status">
          {estado === 'cargando' && <p>Cargando paradas…</p>}
          {estado === 'no-disponibles' && <p>No hay paradas disponibles para mostrar.</p>}
          {estado === 'error' && <p>No se pudieron cargar las paradas.</p>}
          {datos && !seleccion && (
            <p>
              <strong>Datos históricos de TUBASA</strong>
              {' · '}<span>{mostrarFecha(datos.periodo.desde)} – {mostrarFecha(datos.periodo.hasta)}</span>
              {!visible && <span className="d-block">Capa de paradas oculta.</span>}
            </p>
          )}
        </div>
        {estado === 'error' && <button className="mapa-control-paradas" type="button" onClick={reintentar}>Reintentar</button>}
        {datos && <p id="ayuda-paradas" className="visually-hidden">Usa Tab para entrar en la capa, las flechas para recorrerla y Enter para abrir una parada o agrupación.</p>}
      </div>
      {seleccion && (
        <PanelParada key={seleccion.id} parada={seleccion} periodo={datos.periodo} cache={cache} cerrar={() => {
          focoPendiente.current = seleccion.id
          setSeleccion(null)
        }} />
      )}
    </>
  )
}

export default ParadasMapa
