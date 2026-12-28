import marcaBadaBus from '../img/marca-badabus.svg'

function PiePagina() {
  return (
    <footer className="pie-badabus mt-auto">
      <div className="container">
        <div className="pie-principal">
          <div>
            <p className="pie-marca">
              <img src={marcaBadaBus} alt="" width="26" height="26" />
              BadaBus
            </p>
            <p className="mb-0">Proyecto académico de 2.º DAW · Autor: Vicente Ayuso Pino</p>
          </div>
          <ul className="pie-enlaces list-unstyled mb-0">
            <li><a href="https://github.com/vicenteayusodaw/Badabus">Repositorio en GitHub</a></li>
            <li><a href="https://tubasa.es/">Web oficial de TUBASA</a></li>
          </ul>
        </div>
        <p className="pie-aviso mb-0">BadaBus es una aplicación independiente sin vinculación oficial con TUBASA.</p>
      </div>
    </footer>
  )
}

export default PiePagina
