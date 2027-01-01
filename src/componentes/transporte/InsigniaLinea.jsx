import '../../estilos/lineas.css'

function luminancia(hex) {
  const canales = hex.slice(1).match(/../g).map((parte) => {
    const valor = parseInt(parte, 16) / 255
    return valor <= .04045 ? valor / 12.92 : ((valor + .055) / 1.055) ** 2.4
  })
  return .2126 * canales[0] + .7152 * canales[1] + .0722 * canales[2]
}

export default function InsigniaLinea({ linea }) {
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
  return <span className="transporte-insignia" style={estilo}>{linea.codigo ?? 'Línea'}</span>
}
