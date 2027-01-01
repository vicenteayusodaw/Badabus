# Mapa interactivo y capa local de paradas

## Qué utiliza

[Leaflet](https://leafletjs.com/) es una biblioteca de JavaScript para dibujar mapas interactivos en el navegador. Se ha instalado la versión estable **1.9.4**. Se integra directamente con React porque, para este mapa, basta con crear una instancia, añadir la capa de fondo y eliminarla al salir de la página.

[OpenStreetMap](https://www.openstreetmap.org/) es el proyecto colaborativo del que procede la cartografía. La capa base utiliza sus teselas públicas: pequeñas imágenes que el navegador coloca juntas para mostrar la zona visible. La integración funciona sin cuenta ni clave privada.

## Cómo probarlo

Ejecuta `npm run dev` y entra en **Mapa** o abre `/#/mapa`. La vista inicial se centra en Badajoz (`38.8794, -6.9707`) con zoom `14`. Permite arrastrar, acercar y alejar mediante los controles o los gestos del mapa. **Centrar en Badajoz** recupera las coordenadas y el zoom iniciales.

Si `datos/gtfs-local/catalogo.json` está generado, **Paradas** muestra u oculta la capa local. Entra en los marcadores visibles con Tab, recórrelos con las flechas y pulsa Enter o Espacio para activar un marcador o grupo. El panel muestra el nombre, el código público y el periodo del catálogo. Se cierra con su botón, Escape, al pulsar el fondo del mapa, al cambiar de zoom, al recentrar o al ocultar la capa.

Si una tesela falla, se muestra un aviso sin quitar la navegación ni los controles del mapa. Las imágenes que sí hayan cargado siguen visibles. El servicio público de teselas no garantiza disponibilidad.

## Cómo funciona el componente

`Mapa.jsx` presenta la vista y `MapaInteractivo.jsx` se encarga de Leaflet. `useRef` guarda el elemento HTML y la instancia del mapa. Un `useEffect` la crea cuando el componente se monta y la destruye con `mapa.remove()` al salir de la página. Después del ciclo adicional de montaje y limpieza que hace React en modo estricto durante el desarrollo, queda una sola instancia y un solo juego de controles.

Un `ResizeObserver` avisa a Leaflet cuando cambia el tamaño de su contenedor; se desconecta al desmontar el componente. El mapa ocupa la pantalla por debajo de la barra superior. En móvil, el menú se abre sobre la vista sin reducir la altura del mapa. El pie común se mantiene en las demás rutas; en Mapa se deja visible la atribución cartográfica. La vista y el mapa están separados para permitir un panel lateral en escritorio o inferior en móvil en fases posteriores.

## Atribución y uso de teselas

La esquina inferior del mapa muestra enlaces a Leaflet y a la [atribución de OpenStreetMap](https://www.openstreetmap.org/copyright). Se usa el endpoint HTTPS oficial y se permite que el navegador envíe el origen de la página mediante `Referer`. El navegador aplica las cabeceras de caché del servidor. BadaBus no añade precarga, descargas masivas, almacenamiento sin conexión ni un proxy de teselas. Consulta la [política de uso de teselas](https://operations.osmfoundation.org/policies/tiles/).

## Verificación y alcance

- Se comprobó cartografía real en Chromium a **375, 768 y 1440 px**, y a **812 × 375 px** en horizontal. Se verificaron también la agrupación, el zoom, la ficha, la ocultación, teclado, recarga, menú móvil y regreso a Mapa; no se detectaron excepciones de aplicación ni controles duplicados.
- Con respuestas controladas se probaron fallos recuperables, catálogo vacío, dos paradas en el mismo punto y nombres con texto que parece HTML. No se incrustó ningún dato real en los archivos de pruebas.
- Pasaron `npm test`, `npm run test:gtfs-local` y `npm run build`. Se comprobó que la vista de producción no solicita el endpoint y se bloquearon las solicitudes directas de desarrollo a los archivos GTFS.

No se ha certificado WCAG ni realizado una prueba con lector de pantalla o en un dispositivo físico. Quedan pendientes las capas de líneas y recorridos, horarios, búsqueda, geolocalización y planificación.

## Arquitectura de la capa de paradas

| Responsabilidad | Implementación |
| --- | --- |
| Acceso local | `scripts/vite-paradas.js`: middleware de Vite para `GET /__badabus/paradas`, de mismo origen y solo loopback. Responde sin caché y sin CORS. Lee una ruta fija; `server.fs.deny` protege el ZIP y los derivados. |
| Proyección | `src/lib/transporte/normalizarParadas.js`: valida versión, periodo y registros. Los IDs repetidos se descartan; los nombres o coordenadas iguales no se fusionan. El JSON de respuesta solo contiene periodo, ID, nombre, código público y coordenadas. |
| Petición y estados | `src/servicios/transporte/paradas.js` y `src/hooks/useParadas.js`: separan el origen de datos, la cancelación, el estado vacío y el reintento. El montaje de comprobación de StrictMode se cancela antes de efectuar la petición. |
| Integración visual | `src/componentes/mapa/ParadasMapa.jsx`: controla visibilidad y mensajes. `src/servicios/mapas/capaParadas.js` crea la capa, los marcadores, la selección y la navegación de teclado; los textos de origen entran mediante `textContent`. |

Con los datos locales comprobados se representan **345 de 393** paradas; las **48** restantes no tienen servicio documentado. No hubo IDs duplicados, registros incompletos ni coordenadas inválidas en los descartes. La respuesta local ocupa **41.325 bytes**; no se leen los **7,35 MB** de `expediciones.json`. La atribución de transporte acompaña a la capa cuando está visible.

**Leaflet 1.9.4** se carga de forma diferida al abrir Mapa. **MarkerCluster 2.0.0** usa esa misma instancia de Leaflet; Vite preoptimiza ambos conjuntamente en desarrollo. Al acercarse, el radio de agrupación pasa de 52 a 36 píxeles desde zoom 17. Las agrupaciones conservan 44 px de área táctil y usan círculos de 34, 39 y 44 px según el número de paradas. Al pulsarlas se separan las paradas solapadas. La selección actualiza solo los marcadores afectados; alternar la capa conserva sus instancias. Las animaciones se reducen según la preferencia del usuario.

En `npm run build` Vite descarta la capa local, MarkerCluster y su cliente de datos. `npm run preview` permite verificar la compilación como mapa base. El acceso futuro a un origen autorizado puede cambiarse en el servicio de datos conservando el contrato de paradas; queda pendiente confirmar la redistribución en la [issue #5](https://github.com/vicenteayusodaw/Badabus/issues/5).

## Panel de parada (fase 4.3)

```mermaid
flowchart LR
  A[Catálogo local] --> B[Proyección de marcadores e índice inverso]
  B --> C[Endpoint Vite de mismo origen]
  C --> D[Selección por ID estable]
  D --> E[Petición de detalle cancelable]
  E --> F[Panel React adaptable]
```

`indexarDetalleParadas.js` recorre las secuencias una vez, agrupa por ID de parada y de línea, y conserva las variantes, el código GTFS de sentido y los rótulos documentados. El último punto de una secuencia completa se distingue de una parada de paso; si la misma parada abre y cierra un circuito puede desempeñar ambos papeles. Si falta un rótulo, solo se muestra «Última parada documentada» cuando el final consta **después** de la selección y corresponde a otra parada. Los rótulos del viaje no prometen un destino alcanzable desde la parada. En el panel se reúnen los patrones cuya información visible coincide, indicando cuántas variantes representan.

El middleware valida el ID y devuelve únicamente la ficha. Reutiliza el índice mientras la versión del fichero no cambie; la interfaz conserva las fichas cargadas en memoria hasta salir de Mapa. `ParadasMapa.jsx` es la única fuente de selección y proyecta el ID sobre Leaflet. `PanelParada.jsx` se monta con ese ID como clave, cancela solicitudes al cambiar y conserva nombre y código si falla el detalle. El botón de reintento vuelve a consultar sin recrear el mapa; el catálogo v1 anterior mantiene los campos ya conocidos.

La cuadrícula reserva un espacio real para el lateral a partir de 768 px de ancho y 320 px de alto, también en horizontal si cabe. En pantallas más estrechas o bajas se usa un panel inferior con resumen y controles explícitos de expansión y cierre. El mapa desplaza la selección lo mínimo necesario para separarla de los bordes y controles. Los rótulos aparecen separados, con su texto original, y el código GTFS se puede consultar en «Información adicional». El cierre explícito y Escape devuelven el foco al marcador cuando sigue visible. Las insignias aplican el color de texto GTFS si alcanza un contraste de 4,5:1.

### Datos y verificación

En el ZIP, las **393 paradas** tienen `stop_id`, `stop_code`, nombre y coordenadas; hay **221 descripciones** y todas declaran `wheelchair_boarding=1`. Los **13.341 viajes** traen referencias, sentido y rótulo; los **12.941 aceptados** conservan rótulo. Hay **7 de 54 variantes** con más de uno. Los viajes también declaran `wheelchair_accessible=1`, que se refiere al vehículo y no sustituye el dato de la parada. Las **20 líneas** tienen códigos, nombres comerciales y colores GTFS válidos; algunos nombres y colores se repiten. La [referencia GTFS](https://gtfs.org/documentation/schedule/reference/) define el significado de estos campos. La fuente es histórica, no una verificación física de accesibilidad.

El índice cubre **345 paradas**, **191 con más de una línea** y **203 con descripción**. El listado sigue pesando **41.325 bytes**; las fichas pesan entre **674 y 7.593 bytes**, con mediana de **1.112 bytes**, sin compresión. Se verificaron casos reales de una y varias líneas en Chromium, a 375, 768 y 1440 px y en horizontal, con teclado, ampliación, cambios rápidos de selección, reintento y producción sin peticiones al endpoint. Las capturas reutilizaron teselas de la caché de Chromium con el acceso externo bloqueado. Las pruebas versionadas usan datos sintéticos, excepto `test:gtfs-local`. Esta fase no añade dependencias y no carga `expediciones.json`.

## Selector y ficha de líneas (fase 4.4)

**Mapa → Líneas** abre un selector lateral si cabe y un panel inferior en móvil vertical. Comparte con `#/lineas` los resultados, la búsqueda por código o nombre (sin distinguir mayúsculas ni tildes) y las insignias con contraste. En la página Líneas la ficha muestra el ID interno en «Información adicional», los rótulos y las variantes con sus paradas en orden. «Ver paradas en el mapa» navega a `#/mapa?linea=<id-interno>`; recargar o usar Atrás conserva el significado de la URL. Un ID desconocido muestra un aviso y no aplica filtro.

El middleware expone dos proyecciones adicionales de mismo origen: `GET /__badabus/lineas` devuelve las líneas con un resumen de variantes y sus IDs de parada; `GET /__badabus/lineas/detalle?id=…` devuelve una ficha con paradas en orden. El primero se solicita desde Mapa solo cuando se abre el selector o hay filtro en la URL. El segundo se solicita desde la página Líneas al elegir una línea. Comparten la lectura del catálogo y la caché del índice de paradas del servidor. No incorporan geometrías, horarios ni expediciones.

Al cambiar de línea, el mapa cierra el detalle de parada, intercambia solo los marcadores que entran o salen de MarkerCluster y ajusta la vista al conjunto resultante. Se mantiene la instancia de Leaflet. «Todas» o el botón para quitar el filtro recuperan los marcadores sin forzar otro zoom. El selector y el panel de parada comparten el espacio disponible, así que nunca se superponen. Los datos históricos y la atribución siguen visibles.

La respuesta del selector real contiene **20 líneas** y pesa **20.403 bytes**. Las fichas de línea pesan **2.454–9.724 bytes**, con una mediana de **5.087 bytes**, sin compresión. Las pruebas verifican las **54 variantes**, su secuencia, la búsqueda, los filtros, el teclado y el acceso por enlace, además del caso sin datos en producción. `npm run build` elimina el selector privado y ambos endpoints del cliente; la ruta pública `#/lineas` explica que el catálogo local no está disponible.
