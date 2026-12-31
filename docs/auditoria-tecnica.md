# Auditoría técnica de BadaBus — fase 4.2

Se revisaron la aplicación, la integración Leaflet, el importador, el formato real del catálogo, las pruebas y el flujo de publicación. La fase 4.1 se conserva como base.

| Prioridad | Hallazgo y decisión |
|---|---|
| Crítico para 4.2 | Un archivo ignorado por Git sigue siendo accesible si Vite lo sirve desde la raíz. El catálogo requiere una proyección mínima para localhost y un bloqueo explícito de los archivos crudos. `public/` y el bundle no son vías válidas mientras siga abierta la #5. |
| Importante | El ciclo de vida de Leaflet (efecto, `ResizeObserver`, limpieza) es correcto. Añadir la descarga, selección y marcadores en el mismo efecto mezclaría responsabilidades y podría recrear el mapa. Se conserva el mapa base y se separa la capa, sus eventos y la fuente de datos. |
| Importante | La carga estática de Leaflet afectaba a todas las rutas. Se difiere a la vista de Mapa y el código de la capa privada se excluye de la compilación pública. |
| Importante | El inventario contiene paradas sin servicio. Consumir los cuatro ficheros sería innecesario y el listado de expediciones ocupa unos 7,35 MB. Se leen solo el catálogo principal y los campos necesarios; no se fusionan coincidencias por nombre ni por coordenadas. |
| Importante | La navegación y los acordeones tienen foco visible y teclado. Una capa con cientos de elementos tabulables degradaría esa experiencia: se usa un solo punto de entrada en la capa y paso entre elementos visibles con flechas. |
| Mejora recomendable | La interfaz comparte variables de color y los estilos tipográficos de Bootstrap; el mapa ya tiene un layout propio. Se añadieron estilos específicos para paradas y se difirió el CSS de Leaflet. El CSS del layout sigue disponible desde la primera renderización. |
| Mejora recomendable | El importador ya separa lectura CSV y transformación, valida IDs y referencias, filtra expediciones inválidas y genera resultados reproducibles. Lee miembros ZIP completos con `tar` y conserva tablas en memoria: es suficiente para el conjunto verificado, pero conviene medir y valorar streaming si crece el volumen. |
| Mejora futura | Cambiar el juego de cuatro salidas del importador de forma atómica como conjunto, si aparecen lectores concurrentes de varias salidas. Esta capa solo consume un fichero, y no modifica el importador. |
| Mejora futura | Ampliar verificación en dispositivos reales y lectores de pantalla, y automatizar regresiones de navegador en CI cuando se apruebe esa ampliación. Las pruebas nuevas de datos y seguridad usan únicamente datos sintéticos. |

El árbol mantiene JavaScript, React/HashRouter, Vite, Bootstrap y los contratos JSON/GeoJSON. Las pruebas del ZIP siguen separadas de CI; Vite conserva la base relativa y el workflow de Pages no cambia. La publicación y el acceso a datos personales siguen sujetos a las autorizaciones y condiciones previas.

## Observaciones por área

- **React y arquitectura.** Las rutas y los estados de tarifas y navegación tienen alcance local. El flujo de foco tras navegar se conserva con un destino disponible mientras carga Leaflet. La capa nueva se desmonta antes de destruir el mapa, cancela sus peticiones y se actualiza sin reconstruir marcadores al escoger una parada. La interfaz queda operativa ante fallos de teselas o del catálogo.
- **JavaScript y GTFS.** El lector comprueba cabeceras, columnas, filas y comillas; el importador indexa por ID, normaliza fechas y coordenadas, y registra exclusiones y avisos. Identifica su propio formato, no cualquier feed GTFS: el lector actual se apoya en `calendar_dates.txt`, no combina calendarios semanales y exige la geometría y los campos que consume. Validar una futura entrega de la fuente antes de ampliar estos contratos. La proyección de mapa tiene dos recorridos lineales por el inventario para poder descartar todas las copias de un ID ambiguo.
- **Mapa y experiencia.** Se conservaron atribución, recenter y controles de zoom. Los marcadores usan iconos SVG reutilizables, foco diferenciado, textos y estados explícitos. Las tarjetas y avisos usan la paleta existente; el comportamiento de teclado, la orientación y los tamaños se contrastaron en Chromium. Una auditoría con lector de pantalla y dispositivos físicos sigue pendiente.
- **Calidad y publicación.** La preoptimización conjunta de Leaflet y MarkerCluster evita un fallo de interoperabilidad CommonJS que apareció después de diferir la capa. La separación de desarrollo y producción depende del comando Vite, no de `NODE_ENV`. Las pruebas sintéticas verifican el contrato, el endpoint, los fallos y los módulos emitidos; se verificaron adicionalmente el contenido final de `dist/` y la ausencia de solicitudes del catálogo en la vista compilada.

Como mejoras fuera de la fase, conviene valorar pruebas de navegador versionadas con datos sintéticos, ampliar el lector únicamente cuando una entrega compatible lo requiera y definir un origen publicable para el catálogo antes de integrar su publicación. No se detectaron motivos para sustituir la arquitectura del importador ni rediseñar las vistas existentes en esta fase.

## Criterio profesional

`AGENTS.md` establece el nivel profesional de portfolio, con arquitectura proporcional, pruebas y decisiones explicables. Los seis agentes incorporan criterios de calidad en sus propias responsabilidades: coordinación y decisiones, interfaz accesible, contratos de transporte, reglas Firebase verificables, CI reproducible y revisión basada en evidencia. Se conservaron permisos, modelos, proveedores, funciones y restricciones.
