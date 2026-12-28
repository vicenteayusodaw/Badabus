import { useEffect, useState } from 'react'
import IconoInformacion from '../componentes/IconoInformacion.jsx'
import tarifas from '../datos/tarifas.json'
import { tarifasVigentes } from '../lib/vigenciaTarifas.js'

const euros = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })
const fechaLarga = new Intl.DateTimeFormat('es-ES', {
  dateStyle: 'long',
  timeZone: 'Europe/Madrid',
})

const recargas = [
  { nombre: 'Importe de recarga', euros: tarifas.recargas.multiploEuros, prefijo: 'Múltiplos de' },
  { nombre: 'Límite máximo', euros: tarifas.recargas.maximoEuros },
]

function TablaTarifas({ id, titulo, filas, encabezadoImporte = 'Precio' }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="titulo-apartado">
        <IconoInformacion nombre={id} />
        {titulo}
      </h2>
      <div className="table-responsive tarifas-tabla">
        <table className="table mb-0" aria-labelledby={id}>
          <thead>
            <tr>
              <th scope="col">Modalidad</th>
              <th scope="col" className="text-end">{encabezadoImporte}</th>
            </tr>
          </thead>
          <tbody>
            {filas.map(({ nombre, euros: importe, condicion, prefijo }) => (
              <tr key={nombre}>
                <th scope="row">
                  {nombre}
                  {condicion && <span className="tarifas-condicion">{condicion}</span>}
                </th>
                <td className="tarifas-precio text-end">
                  {prefijo && <span className="tarifas-prefijo">{prefijo}{' '}</span>}
                  <span className="tarifas-importe">{importe === 0 ? 'Gratuito' : euros.format(importe)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function Tarifas() {
  const [vigentes, setVigentes] = useState(() => tarifasVigentes(tarifas.vigenteHasta))
  const fecha = fechaLarga.format(new Date(`${tarifas.vigenteHasta}T12:00:00Z`))

  useEffect(() => {
    const actualizar = () => setVigentes(tarifasVigentes(tarifas.vigenteHasta))
    const intervalo = window.setInterval(actualizar, 60_000)
    window.addEventListener('focus', actualizar)
    return () => {
      window.clearInterval(intervalo)
      window.removeEventListener('focus', actualizar)
    }
  }, [])

  return (
    <main className="container informacion" id="contenido-principal">
      <header className="informacion-cabecera">
        <h1>Tarifas</h1>
        <p>Consulta los precios de los billetes, bonos y abonos del autobús urbano de Badajoz.</p>
      </header>

      <div className={`informacion-aviso${vigentes ? '' : ' informacion-aviso-historico'}`} aria-live="polite">
        {vigentes ? (
          <p>Tarifas vigentes hasta el <time dateTime={tarifas.vigenteHasta}>{fecha}</time>.</p>
        ) : (
          <>
            <p><strong>Tarifas históricas.</strong> Vigentes hasta el <time dateTime={tarifas.vigenteHasta}>{fecha}</time>.</p>
            <p>Estas tarifas corresponden a un periodo anterior y pueden haber cambiado. Consulta las tarifas actualizadas en la web oficial de TUBASA.</p>
          </>
        )}
        <a href={tarifas.fuente}>Consultar tarifas en TUBASA</a>
      </div>

      <div className="tarifas-apartados">
        <div className="tarifas-columna">
          <TablaTarifas id="billetes" titulo="Billetes" filas={tarifas.billetes} />
          <TablaTarifas id="abonos" titulo="Abonos" filas={tarifas.abonos} />
        </div>
        <div className="tarifas-columna">
          <TablaTarifas id="bonos" titulo="Bonos" filas={tarifas.bonos} encabezadoImporte="Precio por viaje" />
          <TablaTarifas id="recargas" titulo="Recargas" filas={recargas} encabezadoImporte="Importe" />
        </div>
      </div>
    </main>
  )
}

export default Tarifas
