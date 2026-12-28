# Información al viajero — fase 3

Secciones públicas implementadas en local: `src/paginas/Tarifas.jsx` (`#/tarifas`) y `src/paginas/Recomendaciones.jsx` (`#/recomendaciones`). Están en el desplegable **Información**, junto a Inicio, Mapa, Líneas y Favoritos. Se conserva `HashRouter` para que las rutas directas y las recargas funcionen también bajo una subruta de GitHub Pages. No se requiere cuenta.

## Tarifas

Contenido aportado por Vicente, separado del GTFS. La tabla se contrastó con [Tarifas e Información de TUBASA](https://tubasa.es/tarifas-e-inforamc) el 28/12/2026 y se volvió a consultar al implementar la página. Los importes documentados y la fecha publicada coinciden: **hasta el 31/12/2026 inclusive**. No se han incorporado tarifas de 2027 ni se ha deducido una prórroga.

`src/datos/tarifas.json` guarda `fuente`, `vigenteHasta` (`AAAA-MM-DD`), las listas `billetes`, `bonos` y `abonos`, y los importes de `recargas`. Cada tarifa tiene un nombre, un importe numérico en euros y, cuando se necesita, una condición. React muestra los importes con `Intl.NumberFormat` para `es-ES`; un importe de cero se presenta como «Gratuito». Los precios y fechas se actualizan editando el JSON cuando el operador publica otra tabla.

`src/lib/vigenciaTarifas.js` compara el día de calendario de Madrid con `vigenteHasta`. El último día está incluido, incluso si la fecha UTC o la del dispositivo difieren. La página comprueba la vigencia al abrirse, vuelve a comprobarla al recuperar el foco y la actualiza cada minuto mientras está abierta. Desde el día siguiente mantiene la tabla accesible, la identifica como histórica y dirige a la fuente oficial.

| Billetes | Precio | Condiciones |
|---|---:|---|
| Ordinario | 1,20 € | |
| Festivo | 1,20 € | Domingos y festivos. |
| Cementerio | 1,30 € | Primer y tercer domingo de cada mes. |
| Especiales | 1,30 € | |

| Bonos | Precio | Condiciones |
|---|---:|---|
| Tarifa ordinaria | 0,32 € por viaje | |
| Hora Valle | 0,20 € por viaje | Dentro de los horarios establecidos. |
| Reducida | 0,20 € por viaje | Mayores de 65 años jubilados, según condiciones. |
| Estudiante | 0,25 € por viaje | |
| Bono-peque | Gratuito | Niños de entre 4 y 14 años. |
| Abono mensual | 15,00 € | Válido durante 30 días desde su recarga. |
| Abono para desempleados | 3,00 € | Válido durante 60 días desde su recarga. |
| Recargas para bonos | Múltiplos de 5,00 € | Máximo de 50,00 €. |

## Recomendaciones

Contenido aportado por Vicente y contrastado con las [recomendaciones oficiales de TUBASA](https://tubasa.es/recomendaciones) el 28/12/2026 y de nuevo al implementar la página. El operador remite a la ordenanza municipal. BadaBus presenta las indicaciones como recomendaciones de TUBASA; el texto vigente de la ordenanza aún no está verificado.

### Antes de subir

- Sigue las indicaciones del personal ante cualquier duda.
- Espera a una distancia prudente de la calzada y respeta el orden de llegada.
- Señala al conductor que quieres subir. El conductor no puede recoger viajeros fuera de las paradas.
- Prepara el abono o el importe del billete.

### Acceso y pago

- Accede por la puerta delantera y valida el título de transporte o paga el billete al subir.
- Conserva el título durante todo el trayecto como justificante del Seguro Obligatorio de Viajeros y para posibles reclamaciones.
- Para el billete ordinario, el conductor solo facilita cambio hasta 10,00 €.

### Durante el viaje

- Sitúate al fondo para facilitar el paso de los demás viajeros y evita bloquear pasillos y puertas.
- Usa el timbre con suficiente antelación y respeta los asientos reservados.

### Accesibilidad y movilidad reducida

- Los autobuses son de piso bajo y disponen de rampa para sillas de ruedas. El conductor la acciona cuando observa que es necesaria.
- Las sillas de ruedas deben ocupar el espacio reservado, en sentido contrario a la marcha y con el freno accionado.
- Las personas con movilidad reducida pueden solicitar la rampa o ayuda al conductor. Si están cerca de la puerta delantera, pueden bajar por ella previa solicitud al conductor.
- Facilita el descenso de las personas mayores o con movilidad reducida.

### Carritos de bebé

- Pueden subir desplegados si el bebé permanece en ellos durante el trayecto. Deben ocupar el espacio reservado en sentido contrario a la marcha.
- Pueden viajar hasta dos sillitas a la vez, según las características del vehículo.
- Por seguridad, no pueden coincidir un cochecito de niño y una silla de ruedas.

### Descenso del autobús

- Usa la puerta trasera. Si hay mucha ocupación, el conductor puede autorizar el uso de la delantera.
- Presta atención al recorrido de apertura de las puertas y espera a que el vehículo esté completamente detenido antes de bajar.

### Prohibiciones

- Molestar al conductor, salvo para comunicar una incidencia.
- Fumar o entrar cuando se indique que el vehículo está completo.
- Forzar o impedir la apertura o el cierre de las puertas.
- Viajar con animales, salvo perros de asistencia, perros de seguridad y animales pequeños que vayan en cestas, jaulas, recipientes similares o en brazos de sus propietarios.
- Transportar materiales peligrosos o paquetes que superen 100 × 60 × 25 cm; el límite de tamaño no se aplica a los cochecitos de bebé.
- Distribuir publicidad.

Estas recomendaciones están supeditadas a la Ordenanza reguladora de la gestión del servicio público de transporte.

## Diseño y accesibilidad

Se mantiene la estructura de Bootstrap y las páginas anteriores. La barra común usa azul petróleo, una marca de recorrido en ámbar y un subrayado para señalar la sección activa. En las nuevas páginas, el verde destaca precios, enlaces y paneles abiertos sobre un fondo claro. Las tarifas se apilan en móvil y se distribuyen en dos columnas a partir de 768 px. Las tablas tienen encabezados de fila y columna y no necesitan desplazamiento lateral en los tamaños probados.

Los desplegables usan botones nativos con `aria-expanded` y estados de foco visibles. Se puede usar Tab para recorrer sus enlaces y Escape para cerrar el menú y recuperar el foco en el botón. Al cambiar de página, el foco pasa al título; el menú móvil se cierra al elegir un enlace. En Recomendaciones, Enter o Espacio abre o cierra un apartado y el resto del contenido no queda oculto para quien lo abra.

## Pruebas y revisión

- `npm test`: comprueba los días 30 y 31 de diciembre de 2026 y el cambio de vigencia a medianoche de Madrid, además de las pruebas unitarias de transporte.
- `npm run test:gtfs-local` y `npm run build`: correctos.
- En Chromium se comprobaron las dos rutas directas y sus recargas a 375, 768 y 1440 px, el indicador activo, la navegación con teclado en móvil y escritorio, los acordeones y las cuatro páginas anteriores. Se comprobó el aviso histórico con una fecha simulada solo en una pestaña. Sin errores de consola ni desplazamiento horizontal de la página en esos anchos.
- Vista local: con el servidor Vite en marcha, `/#/tarifas` y `/#/recomendaciones`. Pendientes la revisión visual de Vicente, la verificación de la ordenanza y cualquier actualización de tarifas posterior al periodo documentado.
