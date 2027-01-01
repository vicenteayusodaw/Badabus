import { useEffect, useState } from 'react'

/** Reutiliza el resultado durante el montaje; cancela al salir o desactivar la consulta. */
export function useCargaLocal(cargar, activo = true) {
  const [resultado, setResultado] = useState({ estado: 'cargando' })
  const { estado } = resultado

  useEffect(() => {
    if (!activo || estado !== 'cargando') return
    const peticion = new AbortController()
    // StrictMode limpia el primer efecto antes de que arranque la petición.
    const inicio = setTimeout(async () => {
      try {
        const datos = await cargar(peticion.signal)
        if (!peticion.signal.aborted) {
          setResultado(datos ? { estado: 'disponibles', datos } : { estado: 'no-disponibles' })
        }
      } catch {
        if (!peticion.signal.aborted) setResultado({ estado: 'error' })
      }
    }, 0)
    return () => {
      clearTimeout(inicio)
      peticion.abort()
    }
  }, [activo, cargar, estado])

  return { ...resultado, reintentar: () => setResultado({ estado: 'cargando' }) }
}
