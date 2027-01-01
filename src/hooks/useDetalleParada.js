import { useEffect, useState } from 'react'
import { cargarDetalleParada } from '../servicios/transporte/paradas.js'

/** Se monta por ID; la caché en memoria pertenece a la visita al mapa. */
export function useDetalleParada(id, cache) {
  const [intento, setIntento] = useState(0)
  const [resultado, setResultado] = useState(() => {
    const datos = cache.get(id)
    return datos ? { estado: 'disponible', datos } : { estado: 'cargando' }
  })

  useEffect(() => {
    if (cache.has(id)) return
    const peticion = new AbortController()
    const inicio = setTimeout(async () => {
      try {
        const datos = await cargarDetalleParada(id, peticion.signal)
        if (peticion.signal.aborted) return
        cache.set(id, datos)
        setResultado({ estado: 'disponible', datos })
      } catch {
        if (!peticion.signal.aborted) setResultado({ estado: 'error' })
      }
    }, 0)
    return () => {
      clearTimeout(inicio)
      peticion.abort()
    }
  }, [id, cache, intento])

  function reintentar() {
    setResultado({ estado: 'cargando' })
    setIntento((actual) => actual + 1)
  }

  return { ...resultado, reintentar }
}
