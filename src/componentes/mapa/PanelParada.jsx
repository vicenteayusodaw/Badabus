import { useLayoutEffect, useRef, useState } from 'react'
import { useDetalleParada } from '../../hooks/useDetalleParada.js'
import { iconoAutobus } from '../../servicios/mapas/capaParadas.js'

export const mostrarFecha = (fecha) => fecha.split('-').reverse().join('/')

function luminancia(hex) {
  const canales = hex.slice(1).match(/../g).map((parte) => {
    const valor = parseInt(parte, 16) / 255
    return valor <= .04045 ? valor / 12.92 : ((valor + .055) / 1.055) ** 2.4
  })
  return .2126 * canales[0] + .7152 * canales[1] + .0722 * canales[2]
}

function InsigniaLinea({ linea }) {
  const valido = (color) => /^#[a-f\d]{6}$/i.test(color)
  let estilo
  if (valido(linea.color)) {
    const fondo = luminancia(linea.color)
    const texto = valido(linea.colorTexto) ? luminancia(linea.colorTexto) : null
    const contraste = texto === null ? 0 : (Math.max(fondo, texto) + .05) / (Math.min(fondo, texto) + .05)
    estilo = {
      backgroundColor: linea.color,
      color: contraste >= 4.5 ? linea.colorTexto : fondo > .179 ? '#000000' : '#ffffff',
    }
  }
  return <span className="parada-insignia" style={estilo}>{linea.codigo ?? 'Línea'}</span>
}

// Agrupa únicamente patrones con la misma información visible en esta parada.
function agruparVariantes(variantes) {
  const grupos = new Map()
  for (const variante of variantes) {
    const clave = JSON.stringify([variante.esPaso, variante.esTerminal, variante.circular, variante.sentido,
      variante.rotulos, variante.rotulos.length ? null : variante.ultimaParada])
    const grupo = grupos.get(clave)
    if (grupo) grupo.cantidad++
    else grupos.set(clave, { ...variante, cantidad: 1 })
  }
  return [...grupos.values()]
}

function LineasParada({ lineas }) {
  return (
    <section aria-labelledby="lineas-parada">
      <h3 id="lineas-parada">Líneas documentadas <span>{lineas.length}</span></h3>
      {!lineas.length && <p>No hay información de líneas para esta parada.</p>}
      <ul className="parada-lineas list-unstyled">
        {lineas.map((linea) => (
          <li key={linea.id}>
            <h4><InsigniaLinea linea={linea} /> {linea.nombre || 'Nombre no documentado'}</h4>
            <ul className="parada-variantes list-unstyled">
              {agruparVariantes(linea.variantes).map((variante) => (
                <li key={variante.id}>
                  <p className="parada-tipo-variante">
                    {variante.esTerminal && !variante.esPaso ? 'Terminal en esta variante'
                      : variante.esTerminal ? 'Paso y terminal en esta variante'
                        : variante.esPaso ? 'Parada de paso' : 'Posición final sin confirmar'}
                    {variante.circular && ' · Circular'}
                    {variante.cantidad > 1 && ` · ${variante.cantidad} variantes`}
                  </p>
                   {variante.rotulos.length > 0
                     ? <div className="parada-rotulos">
                       <p>{variante.rotulos.length === 1 ? 'Rótulo del viaje' : 'Rótulos del viaje'}</p>
                       <ul className="list-unstyled">{variante.rotulos.map((rotulo) => <li key={rotulo}>{rotulo}</li>)}</ul>
                     </div>
                    : variante.ultimaParada && <p><strong>Última parada documentada:</strong> {variante.ultimaParada}</p>}
                  {!variante.rotulos.length && !variante.ultimaParada && <p>Destino no documentado.</p>}
                   <details className="parada-codigo-sentido">
                     <summary>Información adicional</summary>
                     <p>{variante.sentido === null
                       ? 'Sentido no documentado' : `Sentido sin confirmar · código GTFS ${variante.sentido}`}</p>
                   </details>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}

const acceso = {
  accesible: 'El GTFS histórico indica que es posible embarcar en silla de ruedas en esta parada.',
  'no-accesible': 'El GTFS histórico indica que no es posible embarcar en silla de ruedas en esta parada.',
  desconocida: 'El GTFS histórico no confirma la accesibilidad de esta parada.',
}

function PanelParada({ parada, periodo, cache, cerrar }) {
  const { datos, estado, reintentar } = useDetalleParada(parada.id, cache)
  const [expandido, setExpandido] = useState(false)
  const titulo = useRef(null)
  const interior = useRef(null)

  useLayoutEffect(() => {
    titulo.current.focus({ preventScroll: true })
  }, [])

  const lineas = datos?.lineas ?? []

  return (
    <aside id="panel-parada" className={`panel-parada${expandido ? ' panel-parada-expandido' : ''}`}
      aria-labelledby="titulo-panel-parada">
      <header className="panel-parada-cabecera">
        <span className="panel-parada-icono mapa-icono-paradas" aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconoAutobus }} />
        <div>
          {parada.codigo && <p className="panel-parada-codigo">Parada {parada.codigo}</p>}
          <h2 id="titulo-panel-parada" ref={titulo} tabIndex={-1}>{parada.nombre}</h2>
        </div>
        <button type="button" className="panel-parada-boton panel-parada-cerrar" aria-label="Cerrar información de la parada" onClick={cerrar}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
        <button type="button" className="panel-parada-boton panel-parada-expandir"
          aria-expanded={expandido} aria-controls="detalle-panel-parada" onClick={() => {
            if (expandido) interior.current.scrollTop = 0
            setExpandido(!expandido)
          }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d={expandido ? 'm6 9 6 6 6-6' : 'm6 15 6-6 6 6'} /></svg>
          {expandido ? 'Contraer' : 'Ver detalle'}
        </button>
      </header>
      <div className="panel-parada-interior" ref={interior} tabIndex={0} role="region" aria-label="Información de la parada">
        <p className="panel-parada-historico">
          <strong>Datos históricos</strong> · {mostrarFecha(periodo.desde)} – {mostrarFecha(periodo.hasta)}
        </p>
        {estado === 'cargando' && <p className="panel-parada-estado" role="status">Cargando información de la parada…</p>}
        {estado === 'error' && (
          <div className="panel-parada-estado">
            <p role="status">No se pudo cargar el detalle de esta parada.</p>
            <button type="button" className="panel-parada-boton" onClick={() => {
              titulo.current.focus({ preventScroll: true })
              reintentar()
            }}>Reintentar</button>
          </div>
        )}
        {datos && <>
          <p role="status" className="visually-hidden">Detalle cargado. {lineas.length} líneas documentadas.</p>
          <div className="panel-parada-resumen">
            {lineas.length > 0
              ? <ul className="list-unstyled" aria-label="Líneas documentadas">
                {lineas.slice(0, 4).map((linea) => <li key={linea.id}><InsigniaLinea linea={linea} /></li>)}
                {lineas.length > 4 && <li><span className="parada-insignia" aria-label={`${lineas.length - 4} líneas más`}>+{lineas.length - 4}</span></li>}
              </ul>
              : <p>No hay líneas documentadas.</p>}
          </div>
        </>}
        <div id="detalle-panel-parada" className="panel-parada-detalle">
          {datos && <>
            {datos.descripcion && <p className="panel-parada-descripcion">{datos.descripcion}</p>}
            <LineasParada lineas={lineas} />
            <section aria-labelledby="acceso-parada">
              <h3 id="acceso-parada">Accesibilidad de la parada</h3>
              <p>{acceso[datos.accesibilidad] ?? acceso.desconocida}</p>
            </section>
            <p className="panel-parada-fuente">Fuente: {[datos.fuente?.operador, datos.fuente?.distribuidor].filter(Boolean).join(' · ') || 'Catálogo GTFS histórico'}.</p>
          </>}
        </div>
      </div>
    </aside>
  )
}

export default PanelParada
