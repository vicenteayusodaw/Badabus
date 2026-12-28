import { useState } from 'react'
import IconoInformacion from '../componentes/IconoInformacion.jsx'

const apartados = [
  {
    id: 'antes-de-subir',
    titulo: 'Antes de subir al autobús',
    puntos: [
      'Sigue las indicaciones del personal ante cualquier duda.',
      'Espera a una distancia prudente de la calzada y respeta el orden de llegada.',
      'Señala al conductor que quieres subir. El conductor no puede recoger viajeros fuera de las paradas.',
      'Prepara el abono o el importe del billete.',
    ],
  },
  {
    id: 'acceso-y-pago',
    titulo: 'Acceso y pago',
    puntos: [
      'Accede por la puerta delantera y valida el título de transporte o paga el billete al subir.',
      'Conserva el título durante todo el trayecto como justificante del Seguro Obligatorio de Viajeros y para posibles reclamaciones.',
      'Para el billete ordinario, el conductor solo facilita cambio hasta 10,00 €.',
    ],
  },
  {
    id: 'durante-el-viaje',
    titulo: 'Durante el viaje',
    puntos: [
      'Sitúate al fondo para facilitar el paso de los demás viajeros y evita bloquear pasillos y puertas.',
      'Pulsa el timbre con suficiente antelación para avisar de que vas a bajar en la siguiente parada.',
      'Respeta los asientos reservados.',
    ],
  },
  {
    id: 'accesibilidad',
    titulo: 'Accesibilidad y movilidad reducida',
    puntos: [
      'Los autobuses son de piso bajo y disponen de rampa para sillas de ruedas. El conductor la acciona cuando observa que es necesaria.',
      'Las sillas de ruedas deben ocupar el espacio reservado, en sentido contrario a la marcha y con el freno accionado.',
      'Las personas con movilidad reducida pueden solicitar la rampa o ayuda al conductor.',
      'Si están cerca de la puerta delantera, pueden bajar por ella previa solicitud al conductor.',
      'Facilita el descenso de las personas mayores o con movilidad reducida.',
    ],
  },
  {
    id: 'carritos-de-bebe',
    titulo: 'Carritos de bebé',
    puntos: [
      'Pueden subir desplegados si el bebé permanece en ellos durante el trayecto. Deben ocupar el espacio reservado en sentido contrario a la marcha.',
      'Pueden viajar hasta dos sillitas a la vez, según las características del vehículo.',
      'Por seguridad, no pueden coincidir un cochecito de niño y una silla de ruedas.',
    ],
  },
  {
    id: 'descenso',
    titulo: 'Descenso del autobús',
    puntos: [
      'Usa la puerta trasera. Si hay mucha ocupación, el conductor puede autorizar el uso de la delantera.',
      'Presta atención al recorrido de apertura de las puertas.',
      'Espera a que el vehículo esté completamente detenido antes de bajar.',
    ],
  },
  {
    id: 'prohibiciones',
    titulo: 'Prohibiciones',
    puntos: [
      'Molestar al conductor, salvo para comunicar una incidencia.',
      'Fumar.',
      'Entrar cuando se indique que el vehículo está completo.',
      'Forzar o impedir la apertura o el cierre de las puertas.',
      'Viajar con animales, salvo perros de asistencia, perros de seguridad y animales pequeños que vayan en cestas, jaulas, recipientes similares o en brazos de sus propietarios.',
      'Transportar materiales peligrosos.',
      'Transportar paquetes que superen 100 × 60 × 25 cm, excepto cochecitos de bebé.',
      'Distribuir publicidad.',
    ],
  },
]

function Recomendaciones() {
  const [apartadoAbierto, setApartadoAbierto] = useState(apartados[0].id)

  return (
    <main className="container informacion" id="contenido-principal">
      <header className="informacion-cabecera">
        <h1>Recomendaciones</h1>
        <p>Indicaciones de TUBASA para esperar, subir y viajar en el autobús urbano de Badajoz.</p>
      </header>

      <div className="recomendaciones-disposicion">
        <div className="accordion recomendaciones-acordeon">
          {apartados.map(({ id, titulo, puntos }) => {
            const abierto = apartadoAbierto === id
            return (
              <section className={id === 'prohibiciones' ? 'accordion-item recomendaciones-prohibiciones' : 'accordion-item'} key={id}>
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button${abierto ? '' : ' collapsed'}`}
                    id={`boton-${id}`}
                    type="button"
                    aria-expanded={abierto}
                    aria-controls={`panel-${id}`}
                    onClick={() => setApartadoAbierto(abierto ? null : id)}
                  >
                    <IconoInformacion nombre={id} />
                    <span>{titulo}</span>
                  </button>
                </h2>
                <div id={`panel-${id}`} role="region" aria-labelledby={`boton-${id}`} hidden={!abierto}>
                  <div className="accordion-body">
                    <ul className="mb-0">
                      {puntos.map((punto) => <li key={punto}>{punto}</li>)}
                    </ul>
                  </div>
                </div>
              </section>
            )
          })}
        </div>

        <aside className="informacion-aviso recomendaciones-fuente" aria-labelledby="titulo-ordenanza">
          <h2 id="titulo-ordenanza">
            <IconoInformacion nombre="ordenanza" />
            Sobre la ordenanza
          </h2>
          <p>Estas recomendaciones están supeditadas a la Ordenanza reguladora de la gestión del servicio público de transporte.</p>
          <p>Son indicaciones del operador. BadaBus no ha verificado el texto vigente de la ordenanza.</p>
          <a href="https://tubasa.es/recomendaciones">Consultar recomendaciones en TUBASA</a>
        </aside>
      </div>
    </main>
  )
}

export default Recomendaciones
