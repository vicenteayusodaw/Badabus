const trazados = {
  billetes: 'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4V7z M15 9v1m0 4v1',
  bonos: 'M7 6h13a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z M6 15H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h12 M6 10h15m-11 5h4',
  abonos: 'M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z M8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4',
  recargas: 'M19 11a7 7 0 1 0-2 6m2-10v4h-4 M16 19h6m-3-3v6',
  'antes-de-subir': 'M5 21h7m-3 0V3m0 1h10v7H9m3-4h4',
  'acceso-y-pago': 'M4 7h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z M3 11h18m-14 4h4',
  'durante-el-viaje': 'M6 17V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v10H6zm0-6h12m-9 3h.01m6 0h.01M8 17v3m8-3v3',
  accesibilidad: 'M12 5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm-1 2v7h6l2 5h2 M11 9h5m-8 3a5 5 0 1 0 7 6',
  'carritos-de-bebe': 'M3 5h3l3 9h8a4 4 0 0 0 4-4H9m5 0V4a7 7 0 0 1 7 6 M10 19a1.5 1.5 0 1 0 0 .01m8-.01a1.5 1.5 0 1 0 0 .01',
  descenso: 'M13 21H5V3h8v4m0 10v4m-3-9h11m-4-4 4 4-4 4',
  prohibiciones: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M6 6l12 12',
  ordenanza: 'M6 3h8l4 4v14H6z M14 3v5h4m-9 4h6m-6 4h6',
}

function IconoInformacion({ nombre }) {
  return (
    <svg
      className="informacion-icono"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={trazados[nombre]} />
    </svg>
  )
}

export default IconoInformacion
