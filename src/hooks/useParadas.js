import { useEffect, useState } from 'react'
import { cargarParadas } from '../servicios/transporte/paradas.js'

export function useParadas() {
  const [intento, setIntento] = useState(0)
  const [resultado, setResultado] = useState({ estado: 'cargando' })

  useEffect(() => {
    const peticion = new AbortController()
    // StrictMode cancela el primer efecto antes de iniciar la petición.
    const inicio = setTimeout(async () => {
      try {
        const datos = await cargarParadas(peticion.signal)
        if (!peticion.signal.aborted) {
          setResultado(datos?.paradas.length ? { estado: 'disponibles', datos } : { estado: 'no-disponibles' })
        }
      } catch {
        if (!peticion.signal.aborted) setResultado({ estado: 'error' })
      }
    }, 0)
    return () => {
      clearTimeout(inicio)
      peticion.abort()
    }
  }, [intento])

  function reintentar() {
    setResultado({ estado: 'cargando' })
    setIntento((anterior) => anterior + 1)
  }
  return { ...resultado, reintentar }
}
