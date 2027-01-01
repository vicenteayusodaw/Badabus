import { useCargaLocal } from './useCargaLocal.js'
import { cargarParadas } from '../servicios/transporte/paradas.js'

async function cargarInventario(signal) {
  const datos = await cargarParadas(signal)
  return datos?.paradas.length ? datos : null
}

export function useParadas() {
  return useCargaLocal(cargarInventario)
}
