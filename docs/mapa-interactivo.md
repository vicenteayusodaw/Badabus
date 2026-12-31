# Mapa interactivo y capa local de paradas

## Qué utiliza

[Leaflet](https://leafletjs.com/) es una biblioteca de JavaScript para dibujar mapas interactivos en el navegador. Se ha instalado la versión estable **1.9.4**. Se integra directamente con React porque, para este mapa, basta con crear una instancia, añadir la capa de fondo y eliminarla al salir de la página.

[OpenStreetMap](https://www.openstreetmap.org/) es el proyecto colaborativo del que procede la cartografía. La capa base utiliza sus teselas públicas: pequeñas imágenes que el navegador coloca juntas para mostrar la zona visible. La integración funciona sin cuenta ni clave privada.

## Cómo probarlo

Ejecuta `npm run dev` y entra en **Mapa** o abre `/#/mapa`. La vista inicial se centra en Badajoz (`38.8794, -6.9707`) con zoom `14`. Permite arrastrar, acercar y alejar mediante los controles o los gestos del mapa. **Centrar en Badajoz** recupera las coordenadas y el zoom iniciales.

Si `datos/gtfs-local/catalogo.json` está generado, **Paradas** muestra u oculta la capa local. Entra en los marcadores visibles con Tab, recórrelos con las flechas y pulsa Enter o Espacio para activar un marcador o grupo. El aviso indica las fechas del catálogo. La ficha muestra el nombre y el código público, cuando existe, y se cierra con su botón, Escape desde el cierre, al pulsar el mapa, al cambiar de zoom o al ocultar la capa.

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

No se ha certificado WCAG ni realizado una prueba con lector de pantalla o en un dispositivo físico. Quedan pendientes el panel avanzado, las capas de líneas y recorridos, horarios, búsqueda, geolocalización y planificación.

## Arquitectura de la capa de paradas

| Responsabilidad | Implementación |
| --- | --- |
| Acceso local | `scripts/vite-paradas.js`: middleware de Vite para `GET /__badabus/paradas`, de mismo origen y solo loopback. Responde sin caché y sin CORS. Lee una ruta fija; `server.fs.deny` protege el ZIP y los derivados. |
| Proyección | `src/lib/transporte/normalizarParadas.js`: valida versión, periodo y registros. Los IDs repetidos se descartan; los nombres o coordenadas iguales no se fusionan. El JSON de respuesta solo contiene periodo, ID, nombre, código público y coordenadas. |
| Petición y estados | `src/servicios/transporte/paradas.js` y `src/hooks/useParadas.js`: separan el origen de datos, la cancelación, el estado vacío y el reintento. El montaje de comprobación de StrictMode se cancela antes de efectuar la petición. |
| Integración visual | `src/componentes/mapa/ParadasMapa.jsx`: controla visibilidad y mensajes. `src/servicios/mapas/capaParadas.js` crea la capa, los marcadores, la selección y la navegación de teclado; los textos de origen entran mediante `textContent`. |

Con los datos locales comprobados se representan **345 de 393** paradas; las **48** restantes no tienen servicio documentado. No hubo IDs duplicados, registros incompletos ni coordenadas inválidas en los descartes. La respuesta local ocupa **41.325 bytes**; no se leen los **7,35 MB** de `expediciones.json`. La atribución de transporte acompaña a la capa cuando está visible.

**Leaflet 1.9.4** se carga de forma diferida al abrir Mapa. **MarkerCluster 2.0.0** usa esa misma instancia de Leaflet; Vite preoptimiza ambos conjuntamente en desarrollo. Al acercarse, el radio de agrupación pasa de 52 a 36 píxeles desde zoom 17. Se contrastó con la distribución real: las vistas generales conservan la lectura de la ciudad y en detalle aparecen paradas separadas, mientras las que siguen solapadas se despliegan al pulsar el grupo. La selección actualiza un solo marcador y reutiliza la ventana; alternar la capa conserva los marcadores. Las animaciones de zoom y agrupación se desactivan si el usuario pide reducir el movimiento.

En `npm run build` Vite descarta la capa local, MarkerCluster y su cliente de datos. `npm run preview` permite verificar la compilación como mapa base. El acceso futuro a un origen autorizado puede cambiarse en el servicio de datos conservando el contrato de paradas; queda pendiente confirmar la redistribución en la [issue #5](https://github.com/vicenteayusodaw/Badabus/issues/5).
