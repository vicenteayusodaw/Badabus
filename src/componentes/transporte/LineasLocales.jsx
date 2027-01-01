import { useCallback, useLayoutEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useCargaLocal } from '../../hooks/useCargaLocal.js'
import { resolverLinea } from '../../lib/transporte/lineas.js'
import { cargarFichaLinea, cargarLineas } from '../../servicios/transporte/lineas.js'
import InsigniaLinea from './InsigniaLinea.jsx'
import SelectorLineas from './SelectorLineas.jsx'

const fecha = (iso) => iso.split('-').reverse().join('/')

function FichaLinea({ linea }) {
  const cargar = useCallback((signal) => cargarFichaLinea(linea.id, signal), [linea.id])
  const { datos, estado, reintentar } = useCargaLocal(cargar)
  const titulo = useRef(null)
  useLayoutEffect(() => {
    titulo.current.focus()
  }, [])

  return (
    <section className="linea-ficha" aria-labelledby="titulo-ficha-linea">
      <div className="linea-ficha-cabecera">
        <InsigniaLinea linea={linea} />
        <h2 id="titulo-ficha-linea" ref={titulo} tabIndex={-1}>{linea.nombre || 'Nombre no documentado'}</h2>
      </div>
      <Link to={`/mapa?${new URLSearchParams({ linea: linea.id })}`} className="lineas-accion">Ver paradas en el mapa</Link>
      <details className="linea-id"><summary>Información adicional</summary><p>Identificador: <code>{linea.id}</code></p></details>
      {estado === 'cargando' && <p role="status">Cargando variantes…</p>}
      {estado === 'no-disponibles' && <p role="status">No hay información adicional para esta línea.</p>}
      {estado === 'error' && <div>
        <p role="status">No se pudieron cargar las variantes.</p>
        <button type="button" className="lineas-accion" onClick={reintentar}>Reintentar</button>
      </div>}
      {datos && <div className="linea-variantes">
        <h3>Variantes documentadas</h3>
        {!datos.variantes.length && <p>No hay variantes documentadas para esta línea.</p>}
        {datos.variantes.map((variante, indice) => (
          <details className="linea-variante" key={variante.id}>
            <summary>
              <strong>Variante {indice + 1}</strong>
              <span>{variante.rotulos.join(' · ') || (variante.secuenciaCompleta
                ? `Última parada documentada: ${variante.paradas.at(-1)?.nombre}` : 'Sin rótulo documentado')}</span>
            </summary>
            <p>{variante.sentido === null ? 'Sentido no documentado' : `Sentido sin confirmar · código GTFS ${variante.sentido}`}</p>
            {!variante.secuenciaCompleta && <p>Secuencia parcial.</p>}
            <ol>
              {variante.paradas.map((parada, posicion) => (
                <li key={`${parada.id}-${posicion}`}>
                  {parada.nombre}{parada.codigo && <small> · {parada.codigo}</small>}
                </li>
              ))}
            </ol>
          </details>
        ))}
      </div>}
    </section>
  )
}

export default function LineasLocales() {
  const resultado = useCargaLocal(cargarLineas)
  const [parametros, setParametros] = useSearchParams()
  const consulta = parametros.get('linea')
  const seleccion = resolverLinea(resultado.datos?.lineas ?? [], consulta)

  function elegir(id) {
    setParametros((actual) => {
      const nuevos = new URLSearchParams(actual)
      if (id) nuevos.set('linea', id)
      else nuevos.delete('linea')
      return nuevos
    })
  }

  return (
    <>
      {resultado.datos && <p className="lineas-historico">
        <strong>Datos históricos de TUBASA</strong> · {fecha(resultado.datos.periodo.desde)} – {fecha(resultado.datos.periodo.hasta)}
      </p>}
      {consulta !== null && ['disponibles', 'no-disponibles'].includes(resultado.estado) && !seleccion && (
        <p className="lineas-aviso" role="status">La línea indicada no está disponible. <button type="button" className="lineas-accion" onClick={() => elegir(null)}>Quitar selección</button></p>
      )}
      <div className="lineas-pagina-contenido">
        <section className="lineas-pagina-listado" aria-label="Listado de líneas">
          <SelectorLineas resultado={resultado} activa={seleccion} alElegir={elegir} />
        </section>
        {seleccion
          ? <FichaLinea key={seleccion.id} linea={seleccion} />
          : resultado.datos && <p className="linea-ficha linea-sin-seleccion">Selecciona una línea para consultar sus variantes y las paradas en orden.</p>}
      </div>
    </>
  )
}
