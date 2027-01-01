import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useCargaLocal } from '../../hooks/useCargaLocal.js'
import { useParadas } from '../../hooks/useParadas.js'
import { idsParadasDeLinea, resolverLinea } from '../../lib/transporte/lineas.js'
import { crearCapaParadas, iconoAutobus } from '../../servicios/mapas/capaParadas.js'
import { cargarLineas } from '../../servicios/transporte/lineas.js'
import InsigniaLinea from '../transporte/InsigniaLinea.jsx'
import PanelLineasMapa from './PanelLineasMapa.jsx'
import PanelParada, { mostrarFecha } from './PanelParada.jsx'
import '../../estilos/paradas.css'

function ParadasMapa({ mapa }) {
  const { datos, estado, reintentar } = useParadas()
  const [visible, setVisible] = useState(true)
  const [seleccion, setSeleccion] = useState(null)
  const [selectorAbierto, setSelectorAbierto] = useState(false)
  const [parametros, setParametros] = useSearchParams()
  const idSolicitado = parametros.get('linea')
  const resultadoLineas = useCargaLocal(cargarLineas, selectorAbierto || idSolicitado !== null)
  const linea = resolverLinea(resultadoLineas.datos?.lineas ?? [], idSolicitado)
  const [cache] = useState(() => new Map())
  const capaActual = useRef(null)
  const focoPendiente = useRef(null)
  const botonLineas = useRef(null)
  const seleccionarParada = useCallback((parada) => {
    if (parada) setSelectorAbierto(false)
    setSeleccion(parada)
  }, [])

  useLayoutEffect(() => {
    if (!mapa || !datos) return
    const capa = crearCapaParadas(mapa, datos.paradas, seleccionarParada)
    capaActual.current = capa
    return () => {
      capa.destruir()
      capaActual.current = null
    }
  }, [mapa, datos, seleccionarParada])

  useLayoutEffect(() => {
    setSeleccion(null)
  }, [idSolicitado])

  useLayoutEffect(() => {
    capaActual.current?.resaltar(null)
    capaActual.current?.filtrar(idsParadasDeLinea(linea))
    if (linea && capaActual.current) {
      setVisible(true)
      capaActual.current.ajustarAlFiltro()
    }
  }, [mapa, datos, linea])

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
    if ((!seleccion && !selectorAbierto) || !mapa) return
    const escena = mapa.getContainer().parentElement
    function cerrarConEscape(evento) {
      if (evento.key !== 'Escape') return
      evento.preventDefault()
      evento.stopPropagation()
      if (seleccion) focoPendiente.current = seleccion.id
      else botonLineas.current?.focus({ preventScroll: true })
      setSeleccion(null)
      setSelectorAbierto(false)
    }
    escena.addEventListener('keydown', cerrarConEscape, true)
    return () => escena.removeEventListener('keydown', cerrarConEscape, true)
  }, [seleccion, selectorAbierto, mapa])

  function cerrarSelector() {
    botonLineas.current?.focus({ preventScroll: true })
    setSelectorAbierto(false)
  }

  function elegirLinea(id) {
    cerrarSelector()
    setSeleccion(null)
    if (id) setVisible(true)
    if (id === idSolicitado) return
    setParametros((actual) => {
      const nuevos = new URLSearchParams(actual)
      if (id) nuevos.set('linea', id)
      else nuevos.delete('linea')
      return nuevos
    }, { preventScrollReset: true })
  }

  const filtroNoDisponible = idSolicitado !== null && !linea
    && ['disponibles', 'no-disponibles', 'error'].includes(resultadoLineas.estado)

  return (
    <>
      <div className="mapa-paradas-controles">
        <div className="mapa-paradas-botones">
          {datos && (
          <button type="button" className="mapa-control-paradas" aria-pressed={visible}
            aria-describedby="ayuda-paradas" onClick={() => {
              setSeleccion(null)
              setVisible((actual) => !actual)
            }}>
            <span className="mapa-icono-paradas" aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconoAutobus }} />
            <span>Paradas</span>
          </button>
          )}
          <button type="button" className="mapa-control-paradas mapa-control-lineas" ref={botonLineas}
            aria-expanded={selectorAbierto} aria-controls={selectorAbierto ? 'panel-lineas' : undefined}
            aria-label={linea ? `Elegir línea. Filtro activo: ${linea.codigo ?? linea.nombre}` : 'Elegir línea'}
            onClick={() => {
              setSeleccion(null)
              setSelectorAbierto(!selectorAbierto)
            }}>
            {linea ? <InsigniaLinea linea={linea} /> : <>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12M4 5v2m0 4v2m0 4v2" /></svg>
              <span>Líneas</span>
            </>}
          </button>
          {(linea || filtroNoDisponible) && <button type="button" className="mapa-control-paradas mapa-quitar-linea"
            aria-label="Quitar filtro de línea" title="Quitar filtro de línea" onClick={() => elegirLinea(null)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>}
          {estado === 'error' && <button className="mapa-control-paradas" type="button" onClick={reintentar}>Reintentar</button>}
        </div>
        <div className="mapa-paradas-estado" role="status">
          {estado === 'cargando' && <p>Cargando paradas…</p>}
          {estado === 'no-disponibles' && <p>No hay paradas disponibles para mostrar.</p>}
          {estado === 'error' && <p>No se pudieron cargar las paradas.</p>}
          {datos && !seleccion && (
            <p>
              <strong>Datos históricos de TUBASA</strong>
              {' · '}<span>{mostrarFecha(datos.periodo.desde)} – {mostrarFecha(datos.periodo.hasta)}</span>
              {!visible && <span className="d-block">Capa de paradas oculta.</span>}
              {linea && visible && <span className="d-block">{linea.paradasIds.length} paradas documentadas · {linea.codigo ?? linea.nombre}</span>}
            </p>
          )}
          {filtroNoDisponible && <p>{resultadoLineas.estado === 'error'
            ? 'No se pudo consultar la línea indicada.'
            : 'La línea indicada no está disponible.'}</p>}
        </div>
        {datos && <p id="ayuda-paradas" className="visually-hidden">Usa Tab para entrar en la capa, las flechas para recorrerla y Enter para abrir una parada o agrupación.</p>}
      </div>
      {seleccion && (
        <PanelParada key={seleccion.id} parada={seleccion} periodo={datos.periodo} cache={cache} cerrar={() => {
          focoPendiente.current = seleccion.id
          setSeleccion(null)
        }} />
      )}
      {!seleccion && selectorAbierto && (
        <PanelLineasMapa resultado={resultadoLineas} activa={linea} alElegir={elegirLinea} cerrar={cerrarSelector} />
      )}
    </>
  )
}

export default ParadasMapa
