const calendarioMadrid = new Intl.DateTimeFormat('es-ES', {
  timeZone: 'Europe/Madrid',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

export function tarifasVigentes(vigenteHasta, ahora = new Date()) {
  // Se comparan días de calendario en Madrid, no horas UTC o del dispositivo.
  const partes = Object.fromEntries(
    calendarioMadrid.formatToParts(ahora).map(({ type, value }) => [type, value]),
  )
  const hoyEnMadrid = `${partes.year}-${partes.month}-${partes.day}`
  return hoyEnMadrid <= vigenteHasta
}
