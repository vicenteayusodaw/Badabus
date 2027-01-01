# Importación local del GTFS de TUBASA

## Cómo ejecutarla

Desde la raíz del proyecto, con Node.js compatible con el proyecto y `tar` con soporte ZIP en el `PATH` (comprobado con el `tar.exe` de Windows, basado en `bsdtar`):

```text
npm run importar:gtfs
npm test
npm run test:gtfs-local
npm run build
```

El primer comando lee `datos/20260721_085147_Tubasa.zip`. El segundo ejecuta pruebas con datos ficticios y no necesita el ZIP ni `tar`. El tercero comprueba la copia oficial local, sus relaciones y recuentos, y la reproducibilidad. El cuarto compila la aplicación React, sin incorporar el catálogo.

Para analizar otra copia local compatible se puede usar `npm run importar:gtfs -- "datos/otro-archivo.zip"`. La salida usa la misma carpeta y sustituye los cuatro archivos tras validar el nuevo ZIP. El formato admite versiones del GTFS de TUBASA con una agencia en `Europe/Madrid`, archivos UTF-8 y fechas explícitas en `calendar_dates.txt`. Si hay `calendar.txt` o `frequencies.txt` se detiene: el importador no deduce un calendario ni expande frecuencias. Para otra copia conserva el hash y las fechas comprobadas; la fecha de actualización y el identificador de fichero NAP solo se asignan a la copia oficial documentada.

## Qué hace el importador

1. `scripts/leer-gtfs.js` lee los siete miembros con `tar` sin extraerlos al disco. El lector CSV de Node admite BOM, caracteres UTF-8, campos entre comillas, comas dentro del texto y comillas escapadas. Rechaza cabeceras, codificación o filas mal formadas. No se añadieron dependencias npm.
2. `scripts/importar-gtfs.js` cruza los identificadores, comprueba calendarios, ordena los pasos y puntos según sus secuencias y convierte las horas en segundos desde el comienzo del día de servicio. `24:10:00`, por ejemplo, equivale a `87.000` segundos de **ese** día; no se cambia al calendario del día siguiente.
3. Se excluye un viaje si no tiene línea, geometría o fecha de servicio activa, si el sentido no es válido, si tiene menos de dos paradas distintas o si tiene referencias, secuencias, horas o restricciones de acceso inválidas. Los pasos con un viaje inexistente también se descartan y se registran aparte. Si hay un error que impide interpretar una tabla de forma inequívoca —por ejemplo, un `trip_id` duplicado, una fecha de calendario inválida o una coordenada de parada fuera de rango— se detiene antes de reemplazar las salidas. Las horas coincidentes entre dos pasos se conservan; los huecos en la numeración se notifican y no se rellenan.
4. Se genera una variante por línea, código de sentido, geometría y secuencia ordenada de paradas. Su ID se deriva de esa combinación, no del orden de lectura. El trazado se guarda una sola vez por `shape_id`. El control geométrico comprueba si las paradas encajan en el orden de la polilínea hasta a 25 m de sus segmentos. Una variante sin ajuste se marca `sinConfirmar`, sin invertir el trazado ni deducir otro. Incluso con ajuste `compatible`, queda por delimitar el tramo de cada variante al integrar el mapa.
5. Se preparan las cuatro salidas antes de sustituirlas y se evita que dos procesos escriban a la vez. No se añaden registros a los JSON existentes ni fechas de ejecución. Si se interrumpe el proceso durante la escritura, los campos `fuenteSha256` permiten detectar salidas mezcladas; si quedó el directorio `.importacion-en-curso`, debe retirarse solo cuando no haya una importación activa y volver a ejecutar el comando. El ZIP no se modifica.

## Archivos resultantes

Todos se guardan en **`datos/gtfs-local/`** y comparten versión de formato y hash de la fuente.

| Archivo | Bytes | Contenido |
|---|---:|---|
| `catalogo.json` | 165.176 | Procedencia, estado histórico, vigencia efectiva, calendarios, líneas, paradas y variantes. `conServicioDocumentado` distingue las paradas que pueden participar en futuras consultas o rutas. |
| `geometrias.geojson` | 247.122 | `FeatureCollection` con un `LineString` por geometría. Contiene puntos `[longitud, latitud]` ordenados por `shape_pt_sequence`. |
| `expediciones.json` | 7.700.684 | Expediciones con destino, accesibilidad declarada del vehículo, variante, calendario y parejas `[llegada, salida]` en segundos. La posición de cada pareja corresponde a la de la parada en `variante.paradasOrdenadas`; no se vuelven a guardar sus IDs. Las restricciones GTFS de subida o bajada, si existen, usan esa misma posición (empezando en cero). El mapa no lee este archivo. |
| `informe-exclusiones.json` | 67.057 | Recuentos de entrada, aceptados y descartados, motivos, IDs de los viajes excluidos y advertencias de calidad. |

`variante.lineaId` apunta a una línea y `variante.geometriaId` al `id` de una geometría. Una expedición enlaza su `varianteId` y `calendarioId`; este último contiene las fechas activas de `calendar_dates.txt`. Los códigos de sentido `0` y `1` se conservan sin atribuirles un significado común de ida o vuelta.

La fase 4.3 añade campos compatibles al catálogo v1: `descripcion` y `wheelchairBoarding` por parada, `colorTexto` por línea y `rotulos` únicos a partir de `trip_headsign` de los viajes aceptados por variante. `wheelchairAccessible` se guarda aparte por expedición y no se usa para inferir la accesibilidad de la parada. Solo se conservan afirmaciones explícitas (`1`/`2`); la falta de valor no implica una restricción. Los IDs y recuentos se mantienen.

La importación comprobada produjo **20 líneas, 393 paradas** (345 con servicio y 48 sin él), **54 variantes**, **20 geometrías**, **12.941 expediciones** de las **13.341** de origen y **269.687 pasos** utilizables en **16 fechas**. El [informe de validación](validacion-gtfs.md) explica los 400 viajes excluidos y la vigencia histórica del **17/07/2026 al 01/08/2026**.

## Comprobaciones y publicación

Pasaron seis pruebas sin ZIP y tres con la copia local. Dos ejecuciones del comando de importación obtuvieron los mismos cuatro SHA-256 y el hash del ZIP siguió intacto. La compilación de Vite terminó correctamente y se verificó que no había datos GTFS ni archivos del catálogo en `dist/`.

El ZIP y las salidas están ignorados por Git. Hasta confirmar la redistribución, mantenerlos fuera de `public/`, de GitHub Pages y de servicios externos. La información representa una demostración histórica y no sustituye los horarios actuales de TUBASA.
