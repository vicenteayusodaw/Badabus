# Información al viajero — fase 3

Secciones públicas previstas: `src/paginas/Tarifas.jsx` (`/tarifas`) y `src/paginas/Recomendaciones.jsx` (`/recomendaciones`). Irán en el desplegable **Información** de la navegación, manteniendo Inicio, Mapa, Líneas y Favoritos. Se conserva `HashRouter` para GitHub Pages y el diseño actual con Bootstrap, pensado primero para móvil. No se requiere cuenta.

## Tarifas

Contenido aportado por Vicente, separado del GTFS. El 28/12/2026 se contrastó la tabla con [Tarifas e Información de TUBASA](https://tubasa.es/tarifas-e-inforamc): los importes y condiciones de la tabla coinciden. TUBASA indica que estas tarifas son válidas **hasta el 31/12/2026**. Antes de publicar la página hay que volver a comprobar la vigencia; si no hay confirmación para la fecha de publicación, mostrar los datos como pendientes de actualización/verificación, con el enlace al operador. No inferir una prórroga.

La fase 3 guardará los datos en un JSON separado del componente. Usará tablas responsivas de Bootstrap, con encabezados claros y precios destacados.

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

Contenido aportado por Vicente y contrastado con las [recomendaciones oficiales de TUBASA](https://tubasa.es/recomendaciones) el 28/12/2026. Coincide con lo que publica el operador, que remite a la ordenanza municipal. No se ha confirmado el texto vigente de la ordenanza. Presentar los apartados como recomendaciones de TUBASA, no como transcripción ni certificación de la normativa. Usar acordeones accesibles de Bootstrap o un equivalente que se pueda manejar con teclado.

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
