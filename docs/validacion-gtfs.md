# Validación del GTFS histórico de TUBASA

## Fuente y alcance

- **Operador:** Transportes Urbanos de Badajoz S. A. **Distribuidor:** Punto de Acceso Nacional del Ministerio de Transportes y Movilidad Sostenible (MITRAMS), [conjunto 1710, fichero 2459](https://nap.transportes.gob.es/ConjuntoDato/Detail/1710).
- **Copia revisada el 28/12/2026:** `datos/20260721_085147_Tubasa.zip`, facilitada por Vicente tras descargarla del NAP. Tamaño: **1.721.437 bytes**. El ZIP pasó la comprobación de integridad CRC y se leyó sin modificarlo ni extraerlo en el repositorio.
- **SHA-256:** `e01d6a7caa8e2ea46577ca134be6fce8b662ff04409deda146abe1d00f614382`. El SHA-1 `28fe18169ff5649852079ce2fb91d598c2455493` coincide con el de la versión descrita en la investigación de Transitland.
- **Actualización declarada por el NAP:** 21/07/2026. **Fechas de servicio comprobadas en el ZIP:** del 17/07/2026 al 01/08/2026, ambas incluidas. Datos históricos, en hora local de Badajoz (`Europe/Madrid`).

## Comprobaciones sobre los siete archivos

En la fase 1 se leyeron los CSV con la biblioteca estándar de Python, sin instalar dependencias. La tabla describe esa comprobación independiente: se contaron registros sin cabecera y se cruzaron los identificadores. Más abajo se explica qué confirmó el importador en la fase 2.

| Archivo | Registros | Resultado |
|---|---:|---|
| `agency.txt` | 1 | Agencia `9`, con zona `Europe/Madrid`; todas las rutas la referencian. |
| `routes.txt` | 20 | `route_id` y códigos públicos únicos; todas son de autobús (`route_type=3`). |
| `stops.txt` | 393 | `stop_id` y `stop_code` únicos. Coordenadas dentro de rango: latitud 38,784264–39,023965 y longitud −7,025720–−6,740917. |
| `trips.txt` | 13.341 | `trip_id` únicos. Todos tienen un servicio definido y código de sentido `0` o `1`. Hay 389 viajes con ruta y geometría inexistentes. |
| `stop_times.txt` | 274.999 | Sin duplicados de (`trip_id`, `stop_sequence`), viajes huérfanos ni referencias a paradas inexistentes. Todos los viajes tienen pasos; hay 11 con uno solo. |
| `calendar_dates.txt` | 16 | 16 `service_id` usados, una fecha válida por servicio y todas de tipo `1` (alta). Sin fechas duplicadas para el mismo servicio, bajas ni `calendar.txt`. |
| `shapes.txt` | 9.364 | 20 polilíneas distintas, con puntos en orden y sin duplicados de (`shape_id`, `shape_pt_sequence`) ni coordenadas fuera de rango. Hay 10 segmentos consecutivos sin longitud; no invalidan la polilínea y no se debe dividir por su longitud al comprobar el ajuste. |

Las secuencias de pasos son crecientes y sin huecos en la copia. Las llegadas y salidas tienen un formato válido, no faltan horas, no hay una salida anterior a la llegada de la misma parada ni un retroceso entre pasos. La última hora registrada es **23:57:00**; no hay horas iguales o superiores a `24:00:00`. Sí hay **9.683** pares de pasos consecutivos en los que la salida de una parada y la llegada a la siguiente coinciden. En la selección resultante quedan **9.595**, repartidos en **5.001 viajes**. Se conservan como horarios programados con la precisión de origen: de ahí no se deduce que el desplazamiento sea instantáneo, ni se recalculan horas de paso.

## Incidencias y selección para la fase 2

| Procedencia | Viajes | Tratamiento |
|---|---:|---|
| `route_id=48` y `shape_id=017_A` inexistentes | 176 | Excluir viaje y sus pasos. |
| `route_id=61` y `shape_id=0S2_A` inexistentes | 165 | Excluir viaje y sus pasos. |
| `route_id=10` y `shape_id=021_A` inexistentes | 48 | Excluir viaje y sus pasos. |
| LM2, `shape_id=TRIP_100007`, `direction_id=1`: solo el paso por la parada `202` (por ejemplo, viaje `20260717_D_100007_22`) | 11 | Excluir viaje y su paso. Falta un recorrido mínimo; no deducirlo de otros viajes. |

Los primeros tres grupos suman **389 viajes, 778 referencias rotas y 5.301 pasos**. Son los mismos 778 errores que anuncia la ficha del NAP en número; su **aviso adicional** no se ha identificado aquí y los 11 viajes de una parada son un hallazgo independiente. De los **12.952** viajes que tienen línea y geometría existentes, **12.941** superan los controles de esta fase.

Tras excluir los **400 viajes** y sus **5.312 pasos**, quedan **269.687 pasos**, **54 variantes**, **20 líneas**, **20 geometrías** y servicio en las **16 fechas**. De las 393 paradas, 345 tienen al menos un paso de un viaje retenido. Las otras 48 se pueden conservar en el inventario como paradas sin horario importado: 41 no tenían pasos en el ZIP y 7 solo tenían viajes excluidos.

**Correspondencia geométrica.** Las 20 geometrías se asocian cada una a su línea y se comparten entre los dos códigos de sentido. Se agruparon los viajes por ruta, sentido, geometría y secuencia de paradas. Para las 54 variantes retenidas se proyectaron las paradas sobre los segmentos en metros aproximados y se comprobó que existe una sucesión de posiciones crecientes sobre la polilínea original a no más de 25 m de cada parada, sin invertirla. El margen se usó como control de coherencia en este análisis, no como prueba de circulación real ni como regla GTFS universal. Las variantes retenidas tienen de 10 a 36 pasos; distintas secuencias dentro del mismo sentido pueden usar solo parte de la polilínea. El catálogo no debe enseñar el trazado completo de línea como si fuera el tramo de cada expedición. La selección tampoco demuestra que el GTFS describa la red completa de julio ni representa la red vigente.

**Resultado de la fase 2:** el importador confirmó esos recuentos y generó los [archivos locales](importacion-gtfs.md#archivos-resultantes). El informe generado registra los 400 IDs excluidos y sus motivos. Todas las variantes retenidas superaron el control de ajuste orientativo. Las pruebas verificaron las relaciones, las exclusiones, el orden, las fechas y, con un caso ficticio, las horas a partir de `24:00:00`. Dos importaciones obtuvieron los mismos cuatro hashes y el original conservó el suyo.

## Licencia y publicación

1. La [LDA del MITRAMS](https://nap.transportes.gob.es/licencia-datos) permite copiar, distribuir y transformar los datos que cubre, para fines comerciales y no comerciales. Para compartir los datos originales exige la misma clase de licencia; los productos derivados con valor añadido pueden tener otra. Las [condiciones de uso del NAP](https://nap.transportes.gob.es/condiciones-uso) requieren aceptar previamente la licencia correspondiente.
2. Si se autoriza la publicación, citar NAP/MITRAMS y TUBASA, identificar el catálogo como **datos tratados**, conservar los metadatos de actualización y reutilización, e incluir visiblemente [Powered by MITRAMS](https://www.transportes.gob.es/). No sugerir participación o respaldo oficial ni aplicar automáticamente al GTFS la GPL del código.
3. La LDA exige mantener actualizada la información mostrada y establece que prevalecen las condiciones más restrictivas de la fuente original. El [aviso legal de TUBASA](https://tubasa.es/aviso-legal-tubasa) restringe la reproducción de lo publicado en su web; no especifica si esa cláusula cubre el GTFS distribuido a través del NAP. La ficha pública y el ZIP revisados no aclaran las condiciones específicas de esta copia histórica. El aviso de demostración evita confundirla con el servicio actual, pero no confirma por sí solo el cumplimiento de la licencia. Queda por confirmar con el NAP o TUBASA que se pueden redistribuir esta copia histórica y sus derivados.

**Estado:** el catálogo está generado únicamente en `datos/gtfs-local/`, fuera de `public/`. Se comprobó que `.gitignore` protege el ZIP y las cuatro salidas y que la compilación no los incluye. No colocar los datos provisionalmente en `public/`: Vite copiaría también los archivos ignorados a `dist/`. La publicación sigue pendiente.
