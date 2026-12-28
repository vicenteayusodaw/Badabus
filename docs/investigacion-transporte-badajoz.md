# Investigación del transporte urbano de Badajoz y TUBASA

> **Actualización, 28/12/2026:** se ha validado una copia local del GTFS oficial de TUBASA. El [apartado 17](#17-validación-del-gtfs-oficial-de-tubasa) actualiza las conclusiones de acceso al fichero y los recuentos de los apartados 1, 9 y 12–15. El [apartado 10](#10-análisis-específico-de-mdb-2690) ya resolvía la duda inicial sobre MDB-2690. La investigación de la red operativa y la del GTFS histórico describen periodos distintos.

## 1. Resumen general

TUBASA (Transportes Urbanos de Badajoz S.A.) explota la red de autobuses urbanos de Badajoz. Se localizaron páginas oficiales de líneas, horarios, tarifas, avisos y planos, además de referencias a un rediseño reciente de la red.

Los intentos anteriores de descargar los feeds recomendados por el proyecto devolvieron **HTTP 401**:

- `https://gtfs-source-feeds.transit.land/es-nap-2459.zip`
- `https://nap.transportes.gob.es/api/Fichero/download/2459`

Transitland muestra metadatos de una versión histórica de TUBASA, pero aún no se ha abierto el ZIP para comprobar directamente sus archivos y recuentos.

## 2. Fuentes consultadas y enlaces

| Fuente | URL | Tipo | Estado |
|---|---|---|---|
| TUBASA, líneas y horarios | http://tubasa.es/lineas-y-horarios | Oficial | Localizada, pendiente de lectura completa |
| TUBASA, tarifas | https://tubasa.es/tarifas-e-inforamc | Oficial | Localizada, pendiente de lectura completa |
| TUBASA, avisos | http://tubasa.es/aviso_tubasa2 | Oficial | Localizada, pendiente de lectura completa |
| TUBASA, planos de líneas | https://tubasa.eu/planos_de_lineas/ | Corporativa | Localizada, pendiente de lectura completa |
| Ayuntamiento, rediseño de líneas | https://aytobadajoz.es/es/ayto/noticias/59882/rediseno-y-actualizacion-en-las-lineas-de-autobus-urbano-en-badajoz | Oficial municipal | Localizada, pendiente de lectura completa |
| Portal municipal, autobuses urbanos | https://badajoz.portaldetuciudad.com/interes/transporte/autobuses-urbanos | Oficial municipal | Localizada, pendiente de lectura completa |
| AENA, autobús al aeropuerto | https://tramitesyreclamaciones.aena.es/es/badajoz/como-llegar/autobus.html | Oficial secundaria | Localizada, pendiente de lectura completa |
| HOY, actualización del plano | https://hoy.es/badajoz/tubasa-actualiza-plano-lineas-comprueba-cambiado-recorrido-20251017111159-nt.html | Periódico local | Localizada, pendiente de lectura completa |
| Mobility Database, MDB-2690 | https://files.mobilitydatabase.org/mdb-2690/latest.zip | Catálogo comunitario | Descarga directa aún no comprobada |
| Transitland, feed histórico de TUBASA | https://gtfs-source-feeds.transit.land/es-nap-2459.zip | Catálogo comunitario | HTTP 401 en el intento anterior |
| NAP, identificador 2459 | https://nap.transportes.gob.es/api/Fichero/download/2459 | Oficial | HTTP 401 en el intento anterior |

Fecha de consulta de esta búsqueda: **15 de diciembre de 2026**.

## 3. Líneas urbanas identificadas

Las búsquedas iniciales mencionan **L6, L6F, L11, L12, L13, L18, L18F, LCA y LCM**. Todavía no se ha contrastado la numeración completa, la denominación oficial, el número de líneas vigentes ni cuáles son urbanas y cuáles designadas o especiales. La lista es preliminar y no certifica la red actual.

## 4. Ficha detallada de cada línea

Pendiente de verificar en planos, horarios y/o GTFS. Se documentarán nombre, origen, destino, barrios, paradas, recorrido de ida y vuelta, calles confirmadas, tramos estimados, horarios, frecuencias y cambios conocidos.

## 5. Paradas identificadas

Pendiente de obtener y validar. No se incluyen todavía nombres, direcciones ni coordenadas para evitar repetir información incorrecta de terceros o presentar paradas históricas como actuales.

## 6. Calles y recorridos de cada línea

Pendiente. La reconstrucción diferenciará calles confirmadas por planos, GTFS o información oficial, tramos compartidos, recorridos de ida y vuelta y calles estimadas entre paradas. No se asumirá que el autobús utiliza el camino más corto entre dos paradas.

## 7. Horarios y frecuencias

Pendiente de verificar en fuentes oficiales. Se incluirán, cuando estén disponibles, horarios de laborables, sábados, domingos y festivos, primeros y últimos servicios, frecuencias y cambios estacionales o especiales.

## 8. Tarifas

Las búsquedas sugieren un billete ordinario de **1,20 €** y tarifas especiales para cementerios, vigentes según las fuentes oficiales hasta el **31 de diciembre de 2026**. El importe, las condiciones, los bonos, los descuentos y las formas de pago deben comprobarse directamente antes de considerarse datos utilizables.

## 9. Análisis de GTFS encontrados

No se ha analizado todavía un ZIP GTFS completo. El catálogo de Transitland identifica para TUBASA una versión histórica con:

- Operador: Transportes Urbanos de Badajoz S.A.
- Fecha de versión publicada: 30 de julio de 2026.
- Periodo de servicio indicado: 17 de julio de 2026 a 1 de agosto de 2026.
- SHA-1 publicado: `28fe18169ff5649852079ce2fb91d598c2455493`.
- Metadatos del catálogo: 1 agencia, 20 rutas y 393 paradas.

Estos recuentos son **metadatos del catálogo**, no estadísticas verificadas en los archivos GTFS. El periodo indicado es histórico y, si se confirma, el conjunto solo podrá presentarse como demostración.

## 10. Análisis específico de MDB-2690

**Resultado: MDB-2690 es un GTFS regional histórico de la Junta de Extremadura. Sus rutas que sirven Badajoz son interurbanas; el archivo no contiene la red urbana de TUBASA y no sustituye al GTFS TUBASA/NAP 2459.** Esta comprobación actualiza el estado preliminar de MDB-2690 que figura en los demás apartados.

### Descarga y procedencia

- Consulta del **19/12/2026 a las 16:26 UTC**. Descarga sin autenticación: **HTTP 200**, URL final `https://files.mobilitydatabase.org/mdb-2690/latest.zip`, **63.977 bytes**.
- La prueba de integridad del ZIP fue satisfactoria. El ZIP y su extracción quedaron en una carpeta temporal de OpenCode, fuera del repositorio.
- SHA-256: `c66f3163d4fbb8d7f69c0f3f9291b368807095cf1284052dde9220d146038565`. Coincide con la versión `mdb-2690-202507190140` de la [ficha de Mobility Database](https://mobilitydatabase.org/feeds/gtfs/mdb-2690), que identifica el conjunto como «Junta de Extremadura (Extremadura Regional Government Buses)», lo marca como inactivo y enlaza el [ZIP original de IDEEX](https://ideex.es/Geoportal/files/gtfs/Gtfs_Ex.zip).

### Inventario comprobado en el ZIP

Recuentos de registros CSV sin cabecera, calculados en los archivos descargados:

| Archivo | Registros | Resultado |
|---|---:|---|
| `agency.txt` | 32 | 32 agencias declaradas; TUBASA no figura. Autocares de Badajoz S. L. (`agency_id=1`) es otra empresa. |
| `routes.txt` | 184 | 184 rutas de autobús (`route_type=3`); 182 tienen viajes. `3L1919` y `1L151` no los tienen. El tipo `3` identifica el modo autobús, no el ámbito urbano o interurbano. |
| `trips.txt` | 751 | 751 viajes programados; contienen `direction_id`, pero no `shape_id`. |
| `stops.txt` | 520 | 520 paradas con nombre y coordenadas, todas referenciadas en `stop_times.txt`. |
| `stop_times.txt` | 4.719 | Llegadas, salidas y orden de parada. Agrupando por ruta y secuencia ordenada de `stop_id` se obtienen 430 patrones distintos. |
| `calendar.txt` | 49 | Horarios semanales con intervalo global del 01/01/2024 al 31/12/2025. |
| `calendar_dates.txt` | 251 | 100 incorporaciones y 151 supresiones de fechas de servicio. |
| `shapes.txt` | Ausente | Se puede recuperar el orden de las paradas, pero no la geometría, las calles ni el trazado entre ellas. |
| `feed_info.txt` | 1 | La entidad editora es la Consejería de Infraestructuras, Transporte y Vivienda de la Junta de Extremadura; versión `20050221`. Declara un periodo de metadatos del 01/01/2023 al 30/09/2026. |

Al aplicar las excepciones del calendario a los servicios referenciados por los viajes, las fechas efectivas van del **01/01/2024 al 31/12/2025**, tanto para el conjunto como para los viajes que paran en la estación de Badajoz. El 30/09/2026 de `feed_info.txt` no es una fecha con viajes programados en este ZIP.

### Rutas y paradas en Badajoz

Se cruzaron `stops` → `stop_times` → `trips` → `routes` → `agency` por sus identificadores. En la parada `136`, «Badajoz» (`38.866909, -6.974566`), hay **33 rutas y 173 viajes programados** en el archivo; no son frecuencias diarias. La dirección del registro, C/ José Rebollo López, 2, corresponde a la [estación de autobuses según la Junta](https://www.juntaex.es/w/transportes-3).

| Operador en el ZIP | Rutas con parada en la estación (códigos del GTFS) |
|---|---|
| Autocares de Badajoz S. L. (12) | `1L11`, `1L31`, `1L71`, `1L81`, `1L101`, `1L111`, `1L141`, `1L161`, `1L171`, `1L181`, `1L241`, `1L251` |
| Damas Extremadura S. L. (19) | `3L12`, `3L13`, `3L14`, `3L121`, `45L11`, `45L21`, `45L31`, `45L41`, `45L51`, `45L61`, `45L71`, `45L91`, `45L101`, `45L111`, `45L121`, `45L131`, `45L141`, `45L151`, `45L161` |
| Radibus S. L. (1) | `24L11` — Almendralejo–Badajoz |
| Autocares del Noreste S. A. (1) | `29L11` — Cáceres–Badajoz |

El nombre de la ruta no basta: `3L13` y `3L14` tienen viajes que paran en la estación aunque su título no dice «Badajoz»; `1L131` menciona Badajoz, pero ninguno de sus viajes referencia la parada `136`.

Entre las demás paradas del entorno aparecen:

| ID | Parada | Latitud, longitud | Rutas que la sirven en el ZIP |
|---|---|---|---:|
| `342` | Cruce Centro Penitenciario de Badajoz (EX-107) | `38.823331, -7.027094` | 6 (todas también paran en la estación) |
| `534` | Gévora | `38.922545, -6.939721` | 6 |
| `535` | Empalme de Gévora | `38.920490, -6.947220` | 1 |
| `1061` | Sagrajas | `38.921564, -6.902131` | 2 |
| `838` | Novelda del Guadiana | `38.938300, -6.833223` | 2 |
| `1352` | Villafranco del Guadiana | `38.885101, -6.861232` | 5 |
| `1263` | Valdebótoa | `38.968286, -6.925652` | 4 |
| `100` | Alvarado | `38.808407, -6.790501` | 1 |
| `400` | B. M. Gral. Menacho | `39.024507, -6.903042` | 5 |

Por ejemplo, el viaje `970` de `29L11` pasa por Cáceres → Aldea Moret → El Corral de los Toros → Puebla de Obando → La Roca de la Sierra → Caseta del Comandante → Empalme de Gévora → Badajoz. Esa secuencia prueba las paradas del viaje, pero no describe las carreteras que recorre.

### Contraste con la red urbana y licencia

- [TUBASA](https://tubasa.es/lineas-y-horarios) publica la `L11` urbana **Estación de Autobuses–Alcazaba** y la `L13` **Badajoz–Gévora–Valdebótoa**. Compartir la estación, una localidad o parte del código no convierte un viaje regional de MDB-2690 en una línea de TUBASA.
- El [Ayuntamiento](https://www.aytobadajoz.es/es/ayto/noticias/59882/rediseno-y-actualizacion-en-las-lineas-de-autobus-urbano-en-badajoz) documenta un rediseño urbano con entrada en vigor el **29/06/2026** y dos conexiones desde Badajoz a la Base General Menacho. El ZIP contiene una parada en la base y, por ejemplo, la ruta regional `34L11` **Cáceres–B. M. General Menacho**; eso no acredita las conexiones urbanas anunciadas en 2026.
- **Licencia sin confirmar para este GTFS.** El ZIP no incluye licencia y la ficha de Mobility Database no declara ninguna. [SITEX](https://sitex.juntaex.es/SITEX/pages/licencia) publica CC BY 4.0 para información del CICTEX, pero no se ha verificado que cubra este GTFS editado por la Consejería de Transportes. La descarga pública no acredita permiso de redistribución.

## 11. Datos actuales e históricos

Las páginas de TUBASA, el rediseño municipal y el cambio de plano publicado en 2025 sugieren que la red ha cambiado recientemente. Los datos actuales, temporales e históricos deben mantenerse separados hasta comprobar la vigencia de cada conjunto.

## 12. Contradicciones encontradas

- La información antigua que habla de una red pequeña no coincide con las referencias a líneas adicionales de la web actual y de publicaciones recientes. La diferencia no está resuelta.
- Los metadatos históricos de Transitland ofrecen una cifra de rutas y paradas, pero no permiten conocer su contenido real sin descargar el ZIP.

## 13. Información pendiente de verificar

- Número y nombre oficial de todas las líneas urbanas vigentes.
- Identificadores y códigos de cada línea.
- Paradas, orden, coordenadas y líneas asociadas.
- Calles y recorridos completos de ida y vuelta.
- Horarios, frecuencias y primeros y últimos servicios.
- Tarifas, bonos, descuentos, pagos y condiciones.
- Descarga y análisis real de MDB-2690.
- Licencia aplicable al proveedor original de los datos.

## 14. Limitaciones de la investigación

- Las descargas candidatas de NAP y Transitland requieren autenticación y devolvieron HTTP 401.
- La descarga directa de MDB-2690 no llegó a completarse en esta ronda.
- Varias webs oficiales no llegaron a leerse y verificarse en detalle antes de finalizar el trabajo del agente.
- No se han añadido datos de terceros sin contrastar ni coordenadas sin una fuente identificable.

## 15. Información que podemos utilizar en BadaBus

Todavía no puede construirse un conjunto de datos definitivo. Sí se ha confirmado que debe distinguirse la red urbana de TUBASA de las rutas interurbanas que sirven Badajoz, que la información de recorridos debe conservar una fecha de vigencia y que cualquier conjunto histórico debe incluir un aviso de demostración. No se deben publicar todavía los recuentos del catálogo como si fueran estadísticas comprobadas.

## 16. Red urbana de TUBASA: fuentes oficiales, recorridos y horarios

**Fecha de consulta: 19/12/2026.** El operador publica 25 entradas con código de línea y dos servicios a demanda. Hay esquemas y horarios oficiales por línea, y el visor de TUBASA publica coordenadas, secuencias de paradas y geometrías por sentido. Sus datos no siempre coinciden con las fichas y los avisos más recientes. Se distingue entre el rediseño de junio, las obras de agosto y el nuevo desvío, **anunciado para el 21/12/2026 y todavía futuro en la fecha de consulta**.

### Fuentes y fiabilidad

| Fuente | Fecha | Qué aporta y cómo interpretarla |
|---|---|---|
| [TUBASA: Líneas y Horarios](https://tubasa.es/lineas-y-horarios) | Consulta 19/12/2026 | **Alta** para el inventario publicado. Enlaza fichas PNG/JPG de las líneas y el visor; no se localizaron PDF de horarios en esta página. Cuatro imágenes consultadas directamente desde `tubasa.es` (L11, L12, L13 y LCA) devolvieron HTTP 403 en la descarga. Para la lectura se usaron las copias disponibles en el Ayuntamiento, identificadas por fecha más abajo. |
| [TUBASA: visor de planos](https://tubasa.eu/planos_de_lineas/) e [índice de líneas del visor](https://tubasa.eu/planos_de_lineas/datos/LINEAS.json) | Consulta 19/12/2026; `Last-Modified` del índice y archivos de muestra: 06/11/2026 | **Alta** para saber qué dibuja el visor del operador; **limitada** para la vigencia. El índice enlaza referencias con rótulos y planos anteriores. La fecha HTTP no es una fecha efectiva de servicio. Los archivos de paradas tienen código, nombre, coordenadas y sentido; las geometrías están en archivos separados. No incluyen el calendario ni indican qué expediciones omiten paradas. |
| [TUBASA: tiempos de llegada](https://tubasa.es/Tiempos-de-pasos-autobus) y [app oficial](https://tubasa.es/descarga-app-tubasa) | Consulta 19/12/2026 | **Alta** como canales del operador. La app anuncia información en tiempo real y bus a demanda. No se ha identificado aquí un calendario estático ni una fuente autorizada para integrar predicciones en BadaBus. |
| [Ayuntamiento: mapa general](https://www.aytobadajoz.es/es/ayto/especiales/especial/58620/lneas-de-autobs-urbano-de-badajoz) y [material cartográfico de octubre de 2025](https://www.aytobadajoz.es/imagenes/ayto/2025_10/lineas_autobus_urbano_badajoz_2025.jpg) | Octubre de 2025, según la ruta del archivo | **Alta** como referencia histórica municipal. El mapa general es anterior al rediseño de 2026; no acredita el trazado vigente. |
| [Ayuntamiento: rediseño y fichas descargables](https://www.aytobadajoz.es/es/ayto/noticias/59882/rediseno-y-actualizacion-en-las-lineas-de-autobus-urbano-en-badajoz) | 11/06/2026; cambios anunciados desde 29/06/2026 | **Alta** para el rediseño. Documenta cambios en L2, L5, L6/L6F, L18F, LCA, LC2, M1, M2, M3 y la recuperación de las dos conexiones con la Base General Menacho. Incluye esquemas de más líneas y un mapa aparte de LCA. |
| [TUBASA: obras en avenida de Huelva](https://tubasa.es/aviso_tubasa) y [aviso de Reina Sofía](https://tubasa.es/aviso_tubasa2) | Huelva: desde 16/03/2026. Reina Sofía: aviso 01/08/2026, aplicación desde 03/08/2026 | **Alta** para las afecciones anunciadas. El segundo identifica calles y paradas por sentido; ninguno permite asumir por sí solo que el desvío siga activo en diciembre. |
| [Ayuntamiento: desvío de diciembre y planos adjuntos](https://www.aytobadajoz.es/es/ayto/noticias/noticia/60624/modificacion-en-las-lineas-de-autobus-urbano-l11-l13-y-l18-a-partir-del-21-de-diciembre) | Publicado 17/12/2026; efectivo desde 21/12/2026 | **Alta** para la fecha, los tramos y las paradas enumeradas de L11, L13 y L18. También enlaza una ficha L18F con el desvío dibujado, aunque la noticia no la nombra en el texto. |
| [Aena: autobús al aeropuerto](https://www.aena.es/es/badajoz/como-llegar/autobus.html) | Consulta 19/12/2026 | **Alta** como contraste institucional de la conexión de L12: Valdepasillas–Villafranco–Aeropuerto–Balboa. No confirma el horario completo ni que todos los viajes pasen por el aeropuerto. |
| [Digital Extremadura: cambios de paradas](https://digitalextremadura.com/badajoz-autobus-paradas-11-13-18-desvio-21-diciembre/) y [Moovit: PDF de L13](https://appassets.mvtdev.com/map/149/l/4221/277891902.pdf) | Prensa: 18/12/2026. PDF consultado 19/12/2026; vigencia sin confirmar | **Media** como contraste. La prensa coincide con el aviso municipal sobre las paradas y sentidos del nuevo desvío. El PDF secundario identifica ambos sentidos de L13; para el calendario, las excepciones y el desvío se utiliza la ficha municipal fechada. |

El [PDF ambiental de TUBASA, ejercicio 2024](https://tubasa.es/uploads/files/Declaraci_n_medioambiental_EMAS_-_Tubasa_2024_compressed_1758724138.pdf) es documentación institucional sobre el operador, no un plano operativo. El carácter oficial de un documento no implica que sirva para determinar el servicio actual.

### Líneas publicadas y cabeceras de referencia

Son los rótulos de la web de TUBASA, con la ortografía normalizada. Un rótulo puede incluir puntos intermedios o identificar solo el servicio; las variantes y el sentido contrario se comprueban en la ficha de cada línea.

| Línea | Cabeceras o recorrido publicado |
|---|---|
| L2 | Plaza de Minayo – Polígono Industrial El Nevero |
| L3 | Antonio Domínguez – Estación de Autobuses |
| L4 | Ciudad Jardín – Cerro del Viento |
| L5 | Suerte de Saavedra – Barriada de Llera |
| L6 / L6F | Las Vaguadas – Gurugú (L6); Las Vaguadas – Estación de Ferrocarril (L6F) |
| L7 | Barriada de San Miguel – La Granadilla |
| L9 / L9F | Las Vaguadas – Universidad (L9); Las Vaguadas – Estación de Autobuses (L9F) |
| L11 | Estación de Autobuses – Gévora – Sagrajas – Novelda – Alcazaba; el rótulo abreviado de TUBASA omite las pedanías, detalladas en la ficha municipal |
| L12 | Valdepasillas – Villafranco – Aeropuerto – Balboa; la ficha municipal también identifica Cerro Gordo |
| L13 | Badajoz (Estación de Autobuses) – Gévora – Valdebótoa |
| L18 / L18F | Cerro Gordo – San Roque – Hospital Universitario – Universidad (L18); Cerro Gordo – Facultad de Medicina (rótulo L18F), con paradas intermedias en su ficha |
| L21 | Festivos: Gurugú – Estación de Ferrocarril – San Roque – Puerta Pilar |
| LC1 / LC2 | Hospital Universitario – Valdepasillas – Estación de Ferrocarril (LC1); Hospital Universitario – Valdepasillas (LC2, circular en el material municipal) |
| LCA / LCM | Casco Antiguo (LCA); Cementerio (LCM) |
| M1 / M2 | Barriada de Llera – Estación de Ferrocarril (M1); Campomanes – Plaza de la Libertad (M2) |
| M3 / M4 | La Pilara – Dehesilla Calamón (M3); Avenida de Huelva – Alvarado (M4) |
| GM1 / GM2 | Menacho 1: Estación de Autobuses → Base General Menacho; Menacho 2: Enrique Segura Otaño → Base General Menacho, según el anuncio municipal de junio. |

La web presenta los servicios **Nocturno** y **Pedanías** aparte, bajo BusKme: nocturno los sábados y vísperas de festivos de 23:00 a 04:00; pedanías los sábados de 07:15 a 23:15 y los domingos y festivos de 10:00 a 23:00. Son franjas publicadas de servicio a demanda, no horarios de paso de las líneas regulares.

### Recorridos, paradas y horarios comprobados en fichas concretas

Las flechas indican **orden de paso en la fuente**, no una lista completa de calles. Se han seleccionado paradas representativas; los esquemas pueden agrupar paradas con el mismo nombre de avenida.

| Línea y ficha | Ida | Vuelta |
|---|---|---|
| [L11, obras de diciembre](https://www.aytobadajoz.es/imagenes/ayto/2026_12/l11_2026_obras_dic26.jpg.jpeg) | Estación de Autobuses → Damián Téllez Lafuente → Juan Pereda Pila → Miguel Celdrán → Av. de Huelva → Plaza de la Libertad → tramo temporal por Colón y Masa Campos → Adolfo Díaz Ambrona → Adolfo Suárez → Escuela de Ingenierías Agrarias → Semillero de Empresas → Cantina Gévora → Gévora (Afrodita, Ntra. Sra. de Guadalupe) → EX-209 (Marle, Las Machucas) → Sagrajas → Finca Sagrajas → Novelda → Alcazaba. | Alcazaba → Novelda → Sagrajas → Las Machucas → Mercoguadiana → Gévora (Ntra. Sra. de Guadalupe, Afrodita) → Casas Aisladas Gévora → Semillero de Empresas → I.T.A. → Adolfo Suárez → Adolfo Díaz Ambrona → Santa Marina → Colón → Plaza de la Libertad → Enrique Segura Otaño → Fernando Calzadilla → Damián Téllez Lafuente → Estación. |
| [L12, ficha municipal de junio](https://www.aytobadajoz.es/imagenes/ayto/2026_06/l12_2026_con_tabla.png) | Valdepasillas (Sinforiano Madroñero) → Condes de Barcelona → plaza Hermanos Mediero → Damián Téllez Lafuente → Fernando Calzadilla → Enrique Segura Otaño → Pardaleras → Ronda del Pilar → Ricardo Carapeto → José Caldito Ruiz → IES Ntra. Sra. de Bótoa → Av. de la Independencia → Golf Guadiana → Hotel Golf → Villafranco → Aeropuerto → Balboa. | Balboa → Villafranco → Hotel Golf → Golf Guadiana → Av. de la Independencia → Lady Smith → José Caldito Ruiz → Ricardo Carapeto → Ronda del Pilar → Av. de Europa → Fernando Calzadilla → Damián Téllez Lafuente → Antonio de Chaves → Condes de Barcelona → Jesús Rincón Jiménez → Sinforiano Madroñero. El esquema no dibuja el aeropuerto en este sentido. |
| [L13, obras de diciembre](https://www.aytobadajoz.es/imagenes/ayto/2026_12/l13_2026_obras_dic26.jpg.jpeg) | Estación de Autobuses → Damián Téllez Lafuente → Juan Pereda Pila → Miguel Celdrán → Av. de Huelva → Plaza de la Libertad → tramo temporal por Colón y Masa Campos → Adolfo Díaz Ambrona → Adolfo Suárez → Escuela de Ingenierías Agrarias → Semillero de Empresas → Cantina Gévora → Gévora (Ntra. Sra. de Guadalupe, Afrodita) → Valdebótoa (Ntra. Sra. de Guadalupe) → Valdebótoa. | Valdebótoa → Gévora (Afrodita, Ntra. Sra. de Guadalupe) → Casas Aisladas Gévora → Semillero de Empresas → I.T.A. → Adolfo Suárez → Adolfo Díaz Ambrona → Santa Marina → Colón → Plaza de la Libertad → Enrique Segura Otaño → Fernando Calzadilla → Damián Téllez Lafuente → Estación. |
| [L18, obras de diciembre](https://www.aytobadajoz.es/imagenes/ayto/2026_12/l18_2026_con_tabla_obras_dic26.jpg.jpeg) y [L18F, ficha adjunta](https://www.aytobadajoz.es/imagenes/ayto/2026_12/l18f_2026_con_tabla_y_anexa_obras_dic26.jpg.jpeg) | Ambas fichas muestran Cerro Gordo (Lady Smith) → José Caldito Ruiz → Ricardo Carapeto → Ronda del Pilar → Plaza de la Libertad → tramo temporal por Colón y Masa Campos → Carolina Coronado → Estación de Ferrocarril → Valladolid → Augusto Vázquez → Urbanización Guadiana → Hospital Universitario → Av. de Elvas → Facultad de Medicina, con diferencias de paradas en el campus. | Facultad de Medicina → Federico Mayor Zaragoza → Urbanización Guadiana → Adolfo Díaz Ambrona → Augusto Vázquez → Juan González Rodríguez → Carolina Coronado → tramo temporal por Santa Marina y Colón → Plaza de la Libertad → Enrique Segura Otaño → Pardaleras → Ronda del Pilar → Ricardo Carapeto → José Caldito Ruiz → La Pilara (solo expediciones indicadas) → IES Ntra. Sra. de Bótoa → Av. de la Independencia → Cerro Gordo. |
| [LCA, ficha de junio](https://www.aytobadajoz.es/imagenes/ayto/2026_06/lca_2026.png) y [mapa municipal](https://www.aytobadajoz.es/imagenes/ayto/2026_06/lca_map.png) | Plaza de España (sentido calle del Obispo) → Pedro de Valdivia → Ronda del Pilar → Plaza de la Libertad → Ramón y Cajal → Puerta Palmas → Joaquín Costa → Palacio de Godoy → Alcazaba → Plaza de San José → San Pedro de Alcántara → Plaza de la Soledad → José Lanot. | José Lanot → Joaquín Costa → Plaza Reyes Católicos → Prim → Juan Carlos I → Plaza San Atón → Plaza de España (parada intermedia) → Plaza de Cervantes → Puerta Trinidad → Ronda del Pilar → Zurbarán → cabecera de Plaza de España. |

| Línea | Días, horarios y excepciones de la ficha citada |
|---|---|
| L11 (diciembre) | Lunes a viernes laborables. Salidas de la estación: **06:30, 08:05, 13:05, 15:00, 16:35, 18:05 y 21:00**; última llegada **22:35**. La de 06:30 no para en Gévora, Sagrajas ni Novelda a la ida; la de 16:35 no para en Alcazaba. |
| L12 (junio) | Laborables **06:45–23:30**, frecuencia publicada **60 min**. La tabla distingue la primera salida de Sinforiano Madroñero a las **06:45**, seguida de **07:30** y después cada hora hasta **21:30**. Paso publicado por el aeropuerto de **07:20 a 20:20**, cada hora; las salidas de 20:30 y 21:30 no paran allí. La primera salida no entra en Cerro Gordo, Golf Guadiana ni Villafranco. |
| L13 (diciembre) | Laborables. Salidas de la estación: **06:50, 07:55, 09:00, 10:40, 12:30, 14:00, 15:15, 16:35, 17:45, 19:30 y 21:15**; última llegada **22:25**. No para en Gévora a la ida en las salidas de **06:50, 07:55, 09:00 y 16:35**; la fila de vuelta sí publica paso por Gévora para esos servicios. |
| L18 (diciembre) | Lunes a viernes laborables **07:00–23:20**, frecuencia **20 min** (cabeceras `:00`, `:20`, `:40`). Las últimas salidas completas son a las **22:20** desde ambas cabeceras. Desde Facultad de Medicina, las de **22:40** y **23:00** terminan en Plaza de la Libertad; desde Cerro Gordo la de **22:40** termina en Carolina Coronado (Estación FF.CC.). La tabla señala las entradas a La Pilara. |
| L18F (ficha adjunta de diciembre) | Sábados **07:00–23:30** (**30 min**); domingos **08:00–23:30** y festivos **11:00–23:30** (**30/60 min**, según tabla anexa). El anexo separa las salidas por cabecera y las entradas a La Pilara; el fin de la franja no equivale a una última expedición de recorrido completo. |
| LCA (junio) | Laborables **07:00–23:00**, sábados **10:00–14:00**, frecuencia **30 min** ambos días. Plaza de España `:00` y `:30`; José Lanot `:15` y `:45`. La ficha no especifica domingos ni festivos. |

### Desvíos y contraste cartográfico

**Agosto, aviso de TUBASA.** Desde el 03/08 las L6, L6F, L11, L18 y L18F, más las tres primeras expediciones de L13 hacia Valdebótoa, pasan a cruzar por el Puente de la Universidad en lugar del Puente de la Autonomía. Hacia la margen derecha: Puerta de Palmas → Entrepuentes → Puente de la Universidad → Adolfo Díaz Ambrona → Cuatro Caminos; la vuelta recorre ese tramo en sentido inverso. En L11 el aviso añade la parada **53** a la ida y las **52** y **237** a la vuelta. Para L6/L6F y L18/L18F también cita bajas de las paradas **18** o **19** según línea y sentido. Las denominaciones agrupadas de L6/L6F en este aviso no sustituyen a las cabeceras publicadas por separado.

**Diciembre, anuncio municipal para L11, L13 y L18.** La noticia del 17/12 fija el 21/12 como inicio previsto. En la consulta del 19/12/2026 son **cambios anunciados, pendientes de implantación**:

| Sentido | Orden de paradas y calles anunciadas | Dejan de prestar servicio para esas líneas |
|---|---|---|
| Ida hacia margen derecha | **202** Plaza de la Libertad (oficina de TUBASA) → **207** Colón (Audiencia Provincial) → **1** Colón (Edificio Montijo) → **225** Antonio Masa Campos (Edificio Montijo) → **226** Antonio Masa Campos (Venero) → Puente de la Universidad. | **203** Ramón y Cajal (Edificio Presidente) y **204** Reyes Católicos (Puerta de Palmas). |
| Vuelta hacia centro | Puente de la Universidad → **227** Santa Marina (Venero) → **210** Colón (Rafael Morales) → **211** Plaza de la Libertad. | **237** Santa Marina (Entrepuentes), **205** Ramón y Cajal (Castelar) y **206** Ramón y Cajal (Policía Nacional). |

La nota escrita permite desambiguar las paradas de una misma avenida que los esquemas agrupan. La ficha adjunta L18F dibuja el desvío, pero queda por confirmar con el operador que se le apliquen exactamente los mismos códigos, alcance y fecha. No se ha inferido que el cambio afecte a otras líneas por sus iconos de transbordo.

**Visor de TUBASA.** Ejemplos leídos directamente: L11 ([paradas](https://tubasa.eu/planos_de_lineas/datos/011_A.json), [trazados](https://tubasa.eu/planos_de_lineas/datos/shape011_A.json)), L12 ([paradas](https://tubasa.eu/planos_de_lineas/datos/012_A.json), [trazados](https://tubasa.eu/planos_de_lineas/datos/shape012_A.json)) y L13 ([paradas](https://tubasa.eu/planos_de_lineas/datos/013_A.json), [trazados](https://tubasa.eu/planos_de_lineas/datos/shape013_A.json)). El orden del archivo de L12 incluye **1773** Calle K (Villafranco, ida) → **1861** Aeropuerto (`lat` y `lon` publicados en el propio registro) → **1774** Plaza Conquistadores (Balboa, ida); la vuelta empieza en el listado con **1782** Calle K (Villafranco, vuelta) → **1862** Hotel Golf → **1781** Urbanización Golf Guadiana. Coincide con el esquema de junio y Aena en la conexión general. En L13 el visor permite distinguir **1765** Ntra. Sra. de Guadalupe (Valdebótoa, ida) de **1766** Calle de la Guarda (Valdebótoa, inicio del listado de vuelta). Sin embargo, para L11 y L13 conserva **203/204** y **205/206**; L13 también conserva **237**. No sirve como geometría del desvío de diciembre sin una actualización verificada.

Ejemplos de coordenadas (latitud, longitud) del visor: **115** Sinforiano Madroñero 21 (`38.868160, -6.987424`), **1861** Aeropuerto (`38.893818, -6.818224`), **1774** Plaza Conquistadores (`38.905194, -6.816888`), **150** Estación de Autobuses (`38.866723, -6.974287`), **1765** Ntra. Sra. de Guadalupe (`38.964439, -6.924101`) y **1766** Calle de la Guarda (`38.967728, -6.924624`). Son puntos publicados por TUBASA, no coordenadas inferidas ni códigos del GTFS regional.

**OpenStreetMap (contraste secundario, consulta 19/12/2026).** Se comprobaron el [Puente de la Universidad](https://www.openstreetmap.org/way/32653909), la [avenida Antonio Masa Campos](https://www.openstreetmap.org/way/23308086) y las plataformas cartografiadas [A. Masa Campos](https://www.openstreetmap.org/node/11462547197) y [Santa Marina](https://www.openstreetmap.org/node/11462547201). Los nodos no tienen los códigos de TUBASA; no se equiparan automáticamente con las paradas 225, 226 o 227. Además, las relaciones OSM de [línea 2](https://www.openstreetmap.org/relation/2954963) y [línea 3](https://www.openstreetmap.org/relation/2985034) conservan rótulos distintos a los actuales del operador y al rediseño municipal: la 2 apunta a Dragones–Estación FF.CC.–Cuestas de Orinaza, y la 3 a Estación–Materno–Clínico–Universidad. OSM confirma elementos físicos, no qué viaje los usa ni por qué calles enlaza cada parada.

### Inventario consolidado: clasificación y cobertura de la documentación

**Consulta: 19/12/2026.** La clasificación describe el servicio documentado y su calendario, no certifica que una expedición esté operando en un momento dado. «Ficha» indica que se han leído el esquema y el horario de cabecera; no equivale a disponer de todas las paradas codificadas, la geometría por variante o los horarios de paso. En las 19 líneas nuevas, el enlace de esta tabla es la fuente directa del recorrido y horario resumidos a continuación. Las seis líneas ya estudiadas conservan sus fuentes en las tablas anteriores.

| Entrada | Clasificación | Información disponible y estado |
|---|---|---|
| [L2](https://tubasa.es/uploads/files/L2_2026_1781764062.png) | Urbana regular | Ficha y rediseño municipal de junio. El visor no confirma las cabeceras del rediseño. |
| [L3](https://tubasa.es/uploads/files/L3_2026_1781764064.png) | Urbana regular | Ficha laborable. La estación figura en el retorno; la otra cabecera horaria es Facultad de Medicina. Rótulo del visor anterior. |
| [L4](https://tubasa.es/uploads/files/L4_2026__1__1790317708.png) | Urbana regular, circuito con una cabecera horaria publicada | Ficha diferenciada por días. Falta conciliar los extremos con el rótulo general y el visor. |
| [L5](https://tubasa.es/uploads/files/L5_2026__1__1790317710.png) | Urbana regular | Ficha diferenciada por días y rediseño municipal de junio; el sentido `1` del visor parte de Llera, al contrario que la ida de la ficha. |
| [L6](https://tubasa.es/uploads/files/L6_2026_Obras_1785499933.jpg) | Urbana regular, con desvío temporal documentado | Ficha laborable y aviso oficial de agosto. Falta confirmar fin de obras y trazado efectivo. |
| [L6F](https://tubasa.es/uploads/files/L6F_2026_Obras_1785499937.jpg) | Urbana regular de fin de semana y festivos, con desvío temporal documentado | Ficha y aviso de agosto. Gurugú es cabecera horaria; la estación de ferrocarril aparece en el retorno. |
| [L7](https://tubasa.es/uploads/files/L7_2026_V2_1790317707.jpg) | Urbana regular | Ficha diferenciada por días; visor coincide en cabeceras generales. |
| [L9](https://tubasa.es/uploads/files/L9_2026_1781764070.png) | Urbana regular | Ficha laborable. Prolongación ferial de junio documentada por separado y ya finalizada según su calendario. |
| [L9F](https://tubasa.es/uploads/files/L9F_2026_1781764071.png) | Urbana regular de fin de semana y festivos | Ficha y horarios por franja. La estación de autobuses figura en el retorno; no confundir con el servicio ferial del mismo código. |
| L11 | Urbana regular de enlace con pedanías | Ficha laborable; cambio anunciado para el 21/12, sin verificación posterior. |
| L12 | Urbana regular de enlace con pedanías y aeropuerto | Ficha laborable; Aena distingue el servicio a demanda de fin de semana. |
| L13 | Urbana regular de enlace con pedanías | Ficha laborable con expediciones que omiten Gévora; cambio anunciado para el 21/12, sin verificación posterior. |
| L18 | Urbana regular | Ficha laborable con finales parciales; cambio anunciado para el 21/12, sin verificación posterior. |
| L18F | Urbana regular de fin de semana y festivos | Ficha con anexo de La Pilara. Alcance y fecha del desvío pendientes de confirmar. |
| [L21](https://tubasa.es/uploads/files/L21_2026_1781764078.png) | Especial programada de domingos y festivos | Ficha con ambas cabeceras. No hay sábados ordinarios en la tabla. |
| [LC1](https://tubasa.es/uploads/files/LC1_2026_1781764079.png) | Urbana regular circular exterior | Esquema completo de referencia y horario con domingos de mercadillo diferenciados. |
| [LC2](https://tubasa.es/uploads/files/LC2_2026_1781764080.png) | Urbana regular circular exterior | Ficha y rediseño municipal de junio; servicio dominical documentado solo con mercadillo. |
| LCA | Urbana regular, microbús gratuito | Plano y ficha municipal de junio con laborables y sábados. |
| [LCM](https://tubasa.es/uploads/files/LCM_2026_1781764081.png) | Especial programada de cementerio | Ficha mensual con dos cabeceras. Falta calendario de refuerzos extraordinarios. |
| [M1](https://tubasa.es/uploads/files/LM1_2026_1781764083.png) | Urbana regular | Ficha y rediseño municipal de junio; tramo de subida a mano alzada. Código `LM1` en el visor. |
| [M2](https://tubasa.es/uploads/files/LM2_2026_1781764084.png) | Urbana regular | Ficha con tabla por expedición y tramos de subida a mano alzada. Código `LM2` en el visor. |
| [M3](https://tubasa.es/uploads/files/LM3_2026_1781764086.png) | Urbana regular | Ficha laborable y tramos de subida a mano alzada. Código `LM3` en el visor. |
| [M4](https://tubasa.es/uploads/files/LM4_2026_1781764087.png) | Urbana regular de enlace con pedanía | Ficha laborable con tramo de subida a mano alzada. Código `LM4` en el visor y sentido de vuelta rotulado de forma distinta al anuncio general. |
| [GM1](https://tubasa.es/uploads/files/LGM1_V2_1790317706.jpg) | Especial programada hacia Base General Menacho | Ficha del operador con horas estimadas por parada; el plano municipal de verano tiene otro horario de vuelta. `LBGM1` en el visor. |
| [GM2](https://tubasa.es/uploads/files/LGM2_V2_1790317705.png) | Especial programada hacia Base General Menacho | Ficha del operador con horas estimadas por parada; el plano municipal de verano tiene otro horario de vuelta. `LBGM2` en el visor. |
| [BusKme Nocturno](https://tubasa.es/lineas-y-horarios) | A demanda | Franja y canal de solicitud publicados. Sin itinerario fijo ni lista pública verificada de paradas habilitadas. |
| [BusKme Pedanías](https://tubasa.es/lineas-y-horarios) | A demanda | Franjas y canal de solicitud publicados. Aena confirma el aeropuerto como destino atendido en fines de semana y festivos; falta la cobertura completa. |

Ninguna de las 25 entradas se clasifica como una línea exclusivamente temporal o histórica solo por tener un plano antiguo o un desvío. Los servicios de feria, los desvíos de obras y el horario de verano de Menacho son **versiones o servicios fechados**, no otras entradas del inventario.

### Las 19 fichas restantes: recorridos esquemáticos y horarios

**Fuente de cada fila:** ficha oficial enlazada en el inventario, publicada como material de 2026 y consultada el 19/12/2026. «Ida» y «vuelta» describen las flechas de esa ficha; las circulares se dividen en dos tramos entre referencias horarias, no se invierte artificialmente el itinerario. Se resumen paradas y lugares nombrados, sin deducir calles de enlace. Salvo para las tablas que dan horas explícitas, las franjas son las del servicio publicado, no la hora exacta de llegada de cada expedición.

| Línea | Orden publicado de paradas principales | Horario, frecuencia y excepciones publicados |
|---|---|---|
| L2 | **Ida:** Minayo (Teatro López de Ayala) → Ronda del Pilar → Huelva → Miguel Celdrán → Antonio Masa Campos → Adolfo Díaz Ambrona → Carolina Coronado → Estación FF.CC. → Argüello Carvajal → Cardenal Cisneros → Padre Tacoronte → Av. del Sol → Ctra. de Campomayor → Nevero Cuatro → Antonio Nevado González → El Nevero. **Vuelta:** El Nevero → Nevero Quince → Viriato → Perca → Gurugú → Padre Tacoronte → Cardenal Cisneros → Argüello Carvajal → Estación FF.CC. → Carolina Coronado → Díaz Ambrona → Santa Marina → Enrique Segura Otaño → Av. de Europa → Minayo. | Laborables y sábados **07:00–23:00**, **30 min**; ambas cabeceras `:00/:30`. La ficha no trae horario de domingos o festivos. |
| L3 | **Hacia Medicina:** Antonio Domínguez (Pedro Balas López) → Materno Infantil → Téllez Lafuente → Fernando Calzadilla → Av. de Europa → Plaza de la Libertad → Colón → Masa Campos → Díaz Ambrona → Urb. Guadiana → Hospital Universitario → campus (Biología, Física, Investigación, Biblioteca Central, I.T.I.) → Facultad de Medicina. **Retorno:** Facultad → Federico Mayor Zaragoza → Urb. Guadiana → Díaz Ambrona → Santa Marina → Colón → Plaza de la Libertad → Segura Otaño → Calzadilla → Téllez Lafuente → Estación de Autobuses → Vicente Marcelo Nessi → La Retama (centro de salud) → Antonio Domínguez. | Laborables **07:00–23:00**, **30 min**; `:00/:30` en Antonio Domínguez y Facultad de Medicina. La ficha no ofrece un horario separado de fin de semana. |
| L4 | **Primer tramo:** Ciudad Jardín (Vicente Marcelo Nessi) → Pablo Neruda → Luis de Góngora → Antonio Hernández Gil → Ctra. de Sevilla → Santo Cristo de la Paz → Corte de Peleas → Isidro Pacense → Ricardo Carapeto. **Retorno:** Ricardo Carapeto → Ronda del Pilar → Av. de Europa → Fernando Calzadilla → Téllez Lafuente, junto a Estación de Autobuses → Antonio de Chaves → Plaza Hermanos Mediero → Ciudad Jardín. El esquema gira en Ricardo Carapeto; no muestra una segunda cabecera horaria en Cerro del Viento. | Laborables **07:00–23:20 / 20 min**; sábados **07:15–23:15 / 30 min**; domingos y festivos **11:00–23:00 / 30 min**. Ciudad Jardín: `:00/:20/:40`, `:15/:45` y `:00/:30`, respectivamente. |
| L5 | **Ida:** Suerte de Saavedra (Antonio Hernández Gil) → Ctra. de Sevilla → Juan Sebastián Elcano → Fernando Calzadilla → Av. de Europa → Plaza de la Libertad → Colón → Av. del Perú → República Dominicana → Sinforiano Madroñero → Godofredo Ortega y Muñoz → Arturo Barea → Del Arce → Llera (Del Tilo). **Vuelta:** Llera → República Dominicana vía Sinforiano Madroñero → Av. del Perú → Colón → Plaza de la Libertad → Segura Otaño → Calzadilla → Juan Sebastián Elcano → Lucas Vázquez Ayllón → Luis de Góngora → Suerte de Saavedra. | Laborables **07:00–23:10 / 15–20 min**; sábados **07:00–23:00 / 30 min**; domingos y festivos **11:00–23:00 / 60 min**. La ficha diferencia los cortes de frecuencia de ambas cabeceras: Llera cambia además a `:10/:30/:50` desde la franja de tarde; domingo/festivo sale a `:30` frente a `:00` en Suerte de Saavedra. |
| L6 | **Ida:** Las Vaguadas (Pantano de Puerto Peña) → Pantano de Cíjara → Av. de Las Vaguadas → Ctra. de Valverde → Téllez Lafuente → Juan Pereda Pila → Miguel Celdrán → Huelva → Plaza de la Libertad → Ramón y Cajal → Reyes Católicos → Díaz Ambrona (temporal en la ficha de obras) → Adolfo Suárez → Escuela de Ingenierías Agrarias → Santa Engracia/Las Palmeras → Gurugú. **Vuelta:** Gurugú → Padre Tacoronte → Cardenal Cisneros → Carolina Coronado → Díaz Ambrona y Santa Marina (temporales) → Ramón y Cajal → Plaza de la Libertad → Segura Otaño → Calzadilla → Téllez Lafuente → Valverde → Las Vaguadas. | Laborables **07:15–23:15 / 30 min**, `:15/:45` en ambas cabeceras. La ficha marca Ntra. Sra. de Bótoa fuera de servicio en la vuelta por las obras. |
| L6F | **Ida:** Las Vaguadas (Parque de las Cañadas) → Ctra. de Valverde → Téllez Lafuente → Juan Pereda Pila → Miguel Celdrán → Huelva → Plaza de la Libertad → Ramón y Cajal → Reyes Católicos → Díaz Ambrona (temporal) → Adolfo Suárez → Santa Engracia/Las Palmeras → Gurugú. **Vuelta:** Gurugú → Padre Tacoronte → Cardenal Cisneros → Argüello Carvajal → Estación FF.CC. → Carolina Coronado → Díaz Ambrona y Santa Marina (temporales) → Plaza de la Libertad → Segura Otaño → Calzadilla → Téllez Lafuente → Valverde → Las Vaguadas. | Sábados **07:15–23:15 / 60 min** (Las Vaguadas `:45`, Gurugú `:15`); domingos y festivos **11:00–23:00 / 60 min** (`:00` y `:30`). La ficha de obras también marca Ntra. Sra. de Bótoa fuera de servicio en la vuelta. |
| L7 | **Ida:** San Miguel (Corte de Peleas) → Santo Cristo de la Paz → Ronda del Pilar → Plaza de la Libertad → Colón → Av. del Perú → Sinforiano Madroñero → José M.ª Alcaraz y Alenda → Segovia → Sánchez Hueso (residencia) → La Granadilla. **Vuelta:** La Granadilla → Segovia → Alcaraz y Alenda → Sinforiano Madroñero → Av. del Perú → Colón → Plaza de la Libertad → Segura Otaño → Pardaleras → Ronda del Pilar → Santo Cristo → Corte de Peleas → San Miguel. | Laborables **07:05–23:15 / 20–30 min**; sábados **07:15–23:15 / 60 min**; domingos y festivos **10:45–22:45 / 60 min**. En fin de semana, San Miguel `:15`, La Granadilla `:45`. |
| L9 | **Ida:** Las Vaguadas (Pantano de la Serena) → Valverde → Téllez Lafuente → Calzadilla → Av. de Europa → Plaza de la Libertad → Colón → Av. del Perú → Tomás Romero de Castilla → Alcaraz y Alenda → Sinforiano Madroñero → Hospital Universitario → Biología → Av. de Elvas → Física → Investigación → Biblioteca Central → I.T.I. → Facultad de Medicina. **Vuelta:** Facultad → Federico Mayor Zaragoza → Sinforiano Madroñero → Alcaraz y Alenda → Romero de Castilla → Av. del Perú → Colón → Plaza de la Libertad → Segura Otaño → Calzadilla → Téllez Lafuente → Valverde → Las Vaguadas. | Lunes a viernes laborables **07:00–23:20 / 20 min**; cabeceras `:00/:20/:40`. |
| L9F | **Ida:** Las Vaguadas (Pantano de la Serena) → Valverde → Téllez Lafuente → Calzadilla → Av. de Europa → Plaza de la Libertad → Colón → Av. del Perú → Romero de Castilla → Alcaraz y Alenda → Sinforiano Madroñero → Hospital Universitario → Av. de Elvas → Parque Científico y Tecnológico → Facultad de Medicina. **Vuelta:** Facultad → Federico Mayor Zaragoza → Sinforiano Madroñero → Alcaraz y Alenda → Romero de Castilla → Av. del Perú → Colón → Plaza de la Libertad → Segura Otaño → Calzadilla → Téllez Lafuente → Estación de Autobuses → Téllez Lafuente → Valverde → Las Vaguadas. | Sábados **07:00–23:15 / 30 min** (Las Vaguadas `:00/:30`, Facultad `:15/:45`). Domingos y festivos **07:00–10:00 / 60 min**, **10:00–23:00 / 45 min**; la ficha da minutos por cabecera en la primera franja y una lista de horas para la segunda. |
| L21 | **Ida:** Gurugú → Padre Tacoronte → Cardenal Cisneros → Argüello Carvajal → Estación FF.CC. → Carolina Coronado → Díaz Ambrona → Santa Marina → Segura Otaño → Pardaleras → Ronda del Pilar → San Roque (Ricardo Carapeto). **Vuelta:** San Roque → Ronda del Pilar → Huelva → Miguel Celdrán → Masa Campos → Díaz Ambrona → Carolina Coronado → Estación FF.CC. → Argüello Carvajal → Cardenal Cisneros → Padre Tacoronte → Viriato → Perca → Gurugú. | Domingos y festivos **11:00–23:00 / 60 min**; Gurugú `:00`, San Roque `:30`. |
| LC1 | **Facultad → Suerte:** Facultad de Medicina → Federico Mayor Zaragoza → Sinforiano Madroñero → María Auxiliadora → Vicente Delgado Algaba → Téllez Lafuente → Vicente Marcelo Nessi → Pablo Neruda → Luis de Góngora → Antonio Hernández Gil → Suerte de Saavedra. **Continuación:** Suerte → Corte de Peleas → Isidro Pacense → Ricardo Carapeto → Ronda Reina Sofía → Adolfo Suárez → Santa Engracia → Gurugú → Padre Tacoronte → Cardenal Cisneros → Argüello Carvajal → Estación FF.CC. → Valladolid → Augusto Vázquez → Manuel Saavedra Martínez → Miguel de Fabra → Castillo de Puebla de Alcocer → Parque Científico → Facultad. | Laborables **07:00–23:00 / 30 min**; sábados **07:00–23:00 / 60 min**; domingos con mercadillo **08:00–15:00 / 30 min** y **15:00–23:00 / 60 min**; festivos **10:25–23:00 / 60 min**. |
| LC2 | **Facultad → Suerte:** Facultad → Parque Científico → Castillo de Puebla de Alcocer → Miguel de Fabra → Manuel Saavedra Martínez → Augusto Vázquez → Juan González Rodríguez → Estación FF.CC. → Argüello Carvajal → Cardenal Cisneros → Padre Tacoronte → Gurugú → Santa Engracia → Adolfo Suárez → Ronda Reina Sofía → Ricardo Carapeto → Isidro Pacense → Corte de Peleas → Suerte de Saavedra. **Continuación:** Suerte → Antonio Hernández Gil → Luis de Góngora → Pablo Neruda → Retama → Materno Infantil → Jacobo Rodríguez Pereira (incluida la referencia a Estación de Autobuses) → María Auxiliadora → Sinforiano Madroñero → Hospital Universitario → Consultas Externas → Facultad. | Laborables **07:00–23:00** y domingos con mercadillo **08:00–15:00**, ambos **30 min**. Facultad `:00/:30`, Suerte `:05/:35`. Sin servicio general de fin de semana acreditado fuera de lo indicado. |
| LCM | **Ida:** Plaza de la Libertad → Segura Otaño → Fernando Calzadilla → Téllez Lafuente → Estación de Autobuses → Téllez Lafuente → Ctra. de Valverde → Cementerio de la Soledad. **Vuelta:** Cementerio → Ctra. de Valverde → Téllez Lafuente → Calzadilla → Av. de Europa → Plaza de la Libertad. | **Primer y tercer domingo de cada mes, 10:00–13:00 / 60 min**; Plaza de la Libertad `:00`, Cementerio `:30`. |
| M1 | **Ida:** Llera (Del Tilo) → tramo de subida a mano alzada en Llera → Arturo Barea → Godofredo Ortega y Muñoz → Sinforiano Madroñero → Condes de Barcelona → Plaza Hermanos Mediero → Téllez Lafuente → Juan Pereda Pila → Masa Campos → Augusto Vázquez → Pedro de Alvarado → Padre Tacoronte → Cardenal Cisneros → Argüello Carvajal → Estación FF.CC. **Vuelta:** Estación → Embarcadero → Pedro de Alvarado → Augusto Vázquez → Masa Campos → Juan Pereda Pila → Téllez Lafuente → Plaza Hermanos Mediero → Condes de Barcelona → Jesús Rincón Jiménez → Sinforiano Madroñero → Godofredo Ortega y Muñoz → Arturo Barea → Distrito Rosales → Del Arce → Llera. | Laborables **07:00–23:00 / 30 min**, ambas cabeceras `:00/:30`. El tramo señalizado de subida a mano alzada incluye El Hibisco, Jacaranda, Camino del Almendro y su travesía. |
| M2 | **Ida:** Campomanes (C/ del Herrador) → N-432 (gasolinera) → Las Rozas → Las Lomas 2 → Los Montitos → Las Lomas 1 → Ctra. de Sevilla → Juan Sebastián Elcano → Calzadilla → Av. de Europa → Ronda del Pilar → Plaza de la Libertad. **Vuelta:** Plaza de la Libertad → Colón → Santa Marina → Segura Otaño → Calzadilla → Téllez Lafuente → Vicente Marcelo Nessi → Pablo Neruda → Luis de Góngora → Las Lomas 2 → Los Montitos → Las Lomas 1 → N-432 → Campomanes. | Lunes a viernes laborables **07:00–22:50 / 90 min**. Campomanes **07:00–22:00** en la tabla; Plaza de la Libertad **07:50–22:50**. La ficha señaliza tramos de subida a mano alzada en Campomanes y Las Rozas; la última columna no publica paso de vuelta por Los Montitos. |
| M3 | **Ida:** La Pilara (Torrequebrada) → La Atalaya → Torrequebrada → Rozas del Rey Don Pedro → Ctra. de Madrid → Mondego → Corte de Peleas → Santo Cristo de la Paz → Ronda del Pilar → Huelva → Miguel Celdrán → María Auxiliadora → Condes de Barcelona → Plaza Hermanos Mediero → La Banasta → Parque de las Cañadas → Pantano de la Serena → Las Vaguadas → Clara Campoamor → Juan Pablo II → Carmen Valero → Pantano de Puerto Peña → Dehesilla de Calamón. **Vuelta:** Dehesilla → Puerto Peña → Carmen Valero → Juan Pablo II → Clara Campoamor → Las Vaguadas → Pantano de la Serena → Parque de las Cañadas → La Banasta → Plaza Hermanos Mediero → Condes de Barcelona → María Auxiliadora → Miguel Celdrán → Segura Otaño → Pardaleras → Santo Cristo → Corte de Peleas → Ctra. de Madrid → Rozas/Pozas del Rey Don Pedro (dos rótulos del esquema) → La Pilara. | Laborables **07:00–23:00 / 60 min**, ambas cabeceras `:00`. La ficha marca tramos a mano alzada en La Atalaya y Dehesilla; no son paradas fijas numeradas. |
| M4 | **Ida:** Huelva → Segura Otaño → Pardaleras → Santo Cristo de la Paz → Corte de Peleas → San Miguel → La Atalaya → Las Mañocas → Tres Arroyos → Parque Solar II → Alvarado. **Vuelta:** Alvarado → Parque Solar I → Tres Arroyos → Las Mañocas → San Miguel → Corte de Peleas → Santo Cristo → Ronda del Pilar → Huelva. | Laborables **06:30–22:45**, frecuencia publicada **90 min**, pero la tabla da **06:30** y **07:45** desde Huelva antes del patrón de 90 min (última **21:15**); desde Alvarado **07:00–22:00**. Tramo a mano alzada en Tres Arroyos. |
| GM1 | **Ida:** Estación de Autobuses **150** → Téllez Lafuente **153** → Sinforiano Madroñero **122**, **113** → Urb. Guadiana **87** → Díaz Ambrona **53** → Adolfo Suárez **1748** → Base. **Vuelta:** Base → Adolfo Suárez **18** → Díaz Ambrona **52** → Urb. Guadiana **66** → Sinforiano Madroñero **114**, **116** → Téllez Lafuente **147** → Estación **150**. | Horas estimadas: lunes a viernes **06:10 y 06:40** desde la estación, llegada **07:10 y 07:40**. Vuelta lunes a jueves **14:40 y 15:10**; viernes **13:10 y 13:40**. Sin franja continua publicada. |
| GM2 | **Ida:** Enrique Segura Otaño **156** → Pardaleras **162** → Ronda del Pilar **164** → Ricardo Carapeto **166**, **168** → Lady Smith **230** → Base. **Vuelta:** Base → Lady Smith **230** → Ricardo Carapeto **175**, **177** → Ronda del Pilar **197**, **199** → Segura Otaño **156**. | Horas estimadas: lunes a viernes **06:10 y 06:40** desde Segura Otaño, llegada **07:10 y 07:40**. Vuelta lunes a jueves **14:40 y 15:10**; viernes **13:10 y 13:40**. Sin franja continua publicada. |

Para GM1 y GM2, las fichas municipales de verano ([GM1](https://www.aytobadajoz.es/imagenes/ayto/2026_06/lgm1_verano.png) y [GM2](https://www.aytobadajoz.es/imagenes/ayto/2026_06/lgm2_verano.png), adjuntas al rediseño del 11/06/2026) publican **14:10 y 14:40** para la vuelta de lunes a jueves **hasta el 15 de septiembre**. Se conserva ese horario como estacional, separado del de las fichas enlazadas por TUBASA en diciembre. El Ayuntamiento señala que la recuperación se autorizó sobre la concesión regional **JEV-026**. Son las conexiones programadas anunciadas por Ayuntamiento y TUBASA, sin identificarlas con las rutas regionales de MDB-2690. Quedan por confirmar las excepciones de calendario y las condiciones de acceso aplicables al viajero.

### Contraste del inventario y servicios especiales

- **Visor oficial:** se leyeron los 19 archivos de paradas correspondientes a las fichas nuevas mediante el [índice de TUBASA](https://tubasa.eu/planos_de_lineas/datos/LINEAS.json). Todos incluyen registros con ambos valores de `sentido`; eso no acredita que estén todas las variantes o que su geometría esté actualizada. Por ejemplo, [L3](https://tubasa.eu/planos_de_lineas/datos/003_A.json) conserva el rótulo del índice «Estación de Autobuses–Materno–Clínico–Universidad», pero los registros **143** Pedro Balas López y **71** Facultad de Medicina concuerdan con las cabeceras horarias de la ficha. [L9F](https://tubasa.eu/planos_de_lineas/datos/009_F.json) incluye **71** Facultad de Medicina y **150** Estación de Autobuses en el sentido `2`; la estación no sustituye a la Facultad como cabecera horaria.
- **Discrepancias que no se resuelven invirtiendo el sentido.** El [visor de L2](https://tubasa.eu/planos_de_lineas/datos/002_A.json) abre el sentido `1` en Pedro de Valdivia; se da prioridad al esquema de Minayo–El Nevero del operador y al rediseño municipal, y queda por confirmar la secuencia completa de códigos de la versión nueva. En [L4](https://tubasa.eu/planos_de_lineas/datos/004_A.json), el rótulo del visor tampoco coincide con el de la ficha; el visor divide los sentidos entre Isidro Pacense y Ricardo Carapeto, mientras la ficha solo tabula Ciudad Jardín. En [L5](https://tubasa.eu/planos_de_lineas/datos/005_A.json) el sentido `1` empieza en Del Tilo (Llera), mientras la ficha lee el viaje hacia Llera desde Suerte de Saavedra. En [M4](https://tubasa.eu/planos_de_lineas/datos/M04_A.json) el sentido de retorno termina en el registro de Ronda del Pilar y el índice nombra Alvarado primero; se mantiene la cabecera de Huelva en el resumen porque es la que usa la tabla oficial de salidas. En [GM2](https://tubasa.eu/planos_de_lineas/datos/MEN2.json), el **listado de paradas** de vuelta termina en el código **199** de Ronda del Pilar; la ficha añade la llegada a Enrique Segura Otaño **156**. El contraste detallado de abajo confirma que **la geometría sí llega a la 156**.
- **Ayuntamiento, rediseño del 11/06/2026, anunciado desde el 29/06:** respalda Minayo–El Nevero (L2), la cobertura de L5 en Antonio Domínguez y Cerro de Reyes, la reorganización de L6/L6F, el cambio de LC2, la nueva M2 y los ajustes de M1/M3. Los planos de junio y las fichas de obras no deben mezclarse como si describieran un solo itinerario. Para L6/L6F, las altas y bajas del aviso del 01/08 se documentan aparte en la sección de desvíos; **el anuncio del 21/12 no las incluye**.
- **Feria de San Juan:** [aviso municipal de 16/06/2026](https://aytobadajoz.es/es/ayto/noticias/59914/el-ayuntamiento-de-badajoz-conecta-el-casco-ubrano-y-sus-pedanias-con-el-recinto-ferial-junto-a-la-mejora-de-la-informacion-). Para el **19 al 27/06/2026** se anunciaron prolongaciones de L9 y L18 al recinto ferial de **12:00 a 23:00**, cinco servicios nocturnos especiales **2F, 5F, 7F, 9F y 18F**, y rutas específicas desde pedanías los días **20, 23 y 27/06**. Las 9F y 18F feriales no se tratan como los servicios ordinarios homónimos. El aviso es histórico y no permite fechar futuros refuerzos.

### BusKme: Nocturno y Pedanías

| Entrada | Confirmado en fuentes públicas | Pendiente de confirmar |
|---|---|---|
| Nocturno | [TUBASA, consulta 19/12/2026](https://tubasa.es/lineas-y-horarios): sábados y vísperas de festivos, **23:00–04:00**. Se solicita en la [app oficial](https://tubasa.es/descarga-app-tubasa). | Catálogo de paradas y zonas admitidas, antelación y límite de reserva, precio concreto, cancelaciones y disponibilidad real de cada solicitud. |
| Pedanías | [TUBASA, consulta 19/12/2026](https://tubasa.es/lineas-y-horarios): sábados **07:15–23:15**, domingos y festivos **10:00–23:00**. [Aena, consulta 19/12/2026](https://www.aena.es/es/badajoz/como-llegar/autobus.html), confirma que el aeropuerto usa BusKme sábados, domingos y festivos en lugar del paso regular laborable de L12. | Lista exhaustiva de pedanías, paradas habilitadas, combinaciones origen–destino, condiciones específicas del aeropuerto y reglas de reserva/cancelación. |

El proveedor de la app [XOne, caso BusKme](https://xone.es/casos-de-exito-xone/tubasa-buskme) (consulta 19/12/2026, sin fecha visible) describe la selección de **parada de origen, destino y hora** según la demanda. Su [nota de lanzamiento del 15/09/2021](https://xone.es/muevete-con-nosotros/) explica que los vehículos se asignan según solicitudes; es una referencia del mecanismo, no del horario actual. No se realizó una reserva ni se verificó la oferta dentro de una cuenta. Las franjas publicadas no son horas de paso garantizadas ni itinerarios fijos; los tramos a mano alzada de M1–M4 sí pertenecen a líneas programadas y son un caso distinto.

### Verificación de las dudas pendientes: L2/L4, GM2, L6/L6F y BusKme

**Consulta: 19/12/2026.** El índice del visor y los archivos de los recorridos consultados muestran `Last-Modified` del 06/11/2026. Esa cabecera indica cuándo se sirvió o modificó el archivo, no cuándo entraron en vigor el recorrido, sus paradas o sus variantes.

#### L2 y L4: qué ficha prevalece y dónde difiere el visor

Los nombres comerciales son **L2** y **L4** tanto en [Líneas y Horarios](https://tubasa.es/lineas-y-horarios) como en el [índice del visor](https://tubasa.eu/planos_de_lineas/datos/LINEAS.json). Los `route_id` **3** y **6** del visor, respectivamente, son identificadores internos y no una discrepancia de numeración.

| Línea | Ficha para viajeros | Diferencia exacta con las paradas y geometría del visor |
|---|---|---|
| **L2** (`route_id=3`, `002_A`) | La [ficha de TUBASA](https://tubasa.es/uploads/files/L2_2026_1781764062.png) y la [ficha municipal](https://www.aytobadajoz.es/imagenes/ayto/2026_06/l2_2026.png) concuerdan: **Plaza de Minayo (Teatro López de Ayala) ↔ El Nevero (Parque Comercial)**, con Estación FF.CC. y Gurugú en el esquema. El [rediseño municipal del 11/06/2026](https://www.aytobadajoz.es/es/ayto/noticias/59882/rediseno-y-actualizacion-en-las-lineas-de-autobus-urbano-en-badajoz) fija el 29/06 para el cambio. | El índice aún dice **Dragones Hernán Cortés–Estación FF.CC.–Gurugú**. Sin embargo, [las paradas del visor](https://tubasa.eu/planos_de_lineas/datos/002_A.json) sí llegan al polígono: ida **3** Complejo Campomayor → **4** Nevero Cuatro → **5–6** Antonio Nevado González; vuelta **7** Antonio Nevado González → **1865–1866** Nevero Quince → **8** Viriato → **9** Perca → **10** Gurugú. La carencia concreta está en Minayo: el sentido `1` empieza en **200** Pedro de Valdivia 3 → **201** Ronda del Pilar; el `2` lista como última parada **157** Av. de Europa 3, y [la polilínea](https://tubasa.eu/planos_de_lineas/datos/shape002_A.json) vuelve al entorno de Pedro de Valdivia. No hay un registro rotulado Minayo/Teatro López de Ayala. Entre Huelva y Masa Campos, el visor dice **213** Av. Villanueva 24 y la ficha **Av. Miguel Celdrán**; no consta una equivalencia oficial entre ambos rótulos. En la ida la ficha distingue Estación FF.CC.; el visor solo lista allí **54–56** bajo Carolina Coronado, frente a la **26** rotulada Estación FF.CC. en vuelta. |
| **L4** (`route_id=6`, `004_A`) | El rótulo abreviado es **Ciudad Jardín–Cerro del Viento**, pero la [ficha de TUBASA](https://tubasa.es/uploads/files/L4_2026__1__1790317708.png) dice **Ciudad Jardín–Cerro de Reyes–San Roque–Puerta Pilar–Cerro del Viento (circular)**. Señala una sola cabecera horaria, **Ciudad Jardín (Vicente Marcelo Nessi)**, y hace el giro esquemático en Ricardo Carapeto. Cerro del Viento figura en el nombre del itinerario, sin una segunda cabecera horaria ni una parada con ese nombre. | El índice acorta el nombre a **Ciudad Jardín–Cerro de Reyes–Puerta Pilar**. [Las paradas del visor](https://tubasa.eu/planos_de_lineas/datos/004_A.json) coinciden en la sucesión general: **141** Vicente Marcelo Nessi → **218** Pablo Neruda → **219–220** Luis de Góngora → **190–191** Hernández Gil/Ctra. de Sevilla → **193–194** Santo Cristo → **1752** Corte de Peleas → **196** Isidro Pacense. La ficha dibuja una parada de Ricardo Carapeto antes del giro y dos después; el visor coloca las tres (**176–178**) en `sentido=2`. Continúa por **197–199** Ronda del Pilar → **158** Europa → **236** Calzadilla → **149** Téllez Lafuente (junto a Estación de Autobuses en la ficha) → **155** Antonio de Chaves → **154** Hermanos Mediero. El listado de vuelta termina en **154**, pero [la polilínea de vuelta](https://tubasa.eu/planos_de_lineas/datos/shape004_A.json) cierra en el mismo punto de Ciudad Jardín donde empieza la ida. |

**Decisión de fuente.** Para el nombre, las cabeceras, el orden esquemático y el horario prevalece la ficha que TUBASA enlaza para viajeros. En L2, además, el anuncio fechado y el plano municipal corroboran el cambio de cabeceras. En L4, es la propia ficha la que identifica la circular y tabula una sola salida; el corte entre `sentido=1` y `sentido=2` del visor no constituye un segundo terminal. **Fiabilidad alta** para lo publicado en ambas fichas y para el contenido técnico observado en el visor; **limitada** para usar ese visor como trazado operativo. Pendientes: códigos y geometría de los extremos y paradas discrepantes de L2; asignación oficial de los códigos **176–178** a cada tramo del esquema de L4 y la confirmación de qué códigos corresponden a sus rótulos de barrio. No se asigna a Minayo el código **200** ni se crea una parada «Cerro del Viento».

#### GM2: parada final confirmada; el visor omite el marcador de vuelta

- La [ficha de TUBASA](https://tubasa.es/uploads/files/LGM2_V2_1790317705.png) (consulta 19/12/2026) y la [ficha municipal de verano](https://www.aytobadajoz.es/imagenes/ayto/2026_06/lgm2_verano.png) (rediseño anunciado el 11/06/2026) dibujan la misma secuencia final: **197** Ronda del Pilar (C.E.I.P. López de Vega) → **199** Ronda del Pilar (Puerta Pilar) → **156** Enrique Segura Otaño (Antonio Montero). La ficha de TUBASA incluye la última parada en las cuatro filas de vuelta: llegadas estimadas **15:40 y 16:10** de lunes a jueves, **14:10 y 14:40** los viernes. La ficha de verano tiene otros horarios de lunes a jueves, pero conserva ese mismo final.
- En el [listado de paradas `MEN2`](https://tubasa.eu/planos_de_lineas/datos/MEN2.json), la **156** aparece solo al comienzo de `sentido=1` (`38.873039, -6.971897`); el listado de `sentido=2` acaba en la **199**. En cambio, [la geometría `shapeMEN2`](https://tubasa.eu/planos_de_lineas/datos/shapeMEN2.json) **sí continúa en `sentido=2`** hasta `38.873042, -6.971914`, a unos **2 m** de la parada **156** del propio visor. No hace falta invertir el sentido ni completar el tramo por deducción.
- **Fiabilidad alta** para la parada final publicada y para la coincidencia entre esquema y extremo del trazado. **Resuelto el último enlace documentado**: la omisión está en el listado de paradas de vuelta, no en la polilínea. No se encontró una expedición publicada que terminase en la **199** o siguiera un recorrido diferente en el tramo final. No se confirma ninguna maniobra posterior ni el recorrido fuera de servicio.

#### L6 y L6F: alcance del desvío de agosto y qué muestra el visor

El [Ayuntamiento, 31/07/2026](https://www.aytobadajoz.es/es/ayto/noticias/noticia/60100/informacion-sobre-la-senalizacion-de-trafico-y-cambios-en-el-transporte-publico-con-motivo-del-inicio-de-las-obras-del-aparcamiento-subterraneo-de-entrepuentes), y [TUBASA, 01/08/2026](https://tubasa.es/aviso_tubasa2), coinciden para estas dos líneas desde el **03/08/2026**:

| Sentido | Alta y baja confirmadas por los avisos | Contraste con visor y fichas de obras |
|---|---|---|
| Ida hacia Gurugú | **Alta 53**, avenida Adolfo Díaz Ambrona. **Sin bajas** para L6/L6F. Desde Reyes Católicos, cruce por Entrepuentes y Puente de la Universidad en vez del Puente de la Autonomía. | Las fichas de obras [L6](https://tubasa.es/uploads/files/L6_2026_Obras_1785499933.jpg) y [L6F](https://tubasa.es/uploads/files/L6F_2026_Obras_1785499937.jpg) marcan Díaz Ambrona como temporal. Los listados del visor conservan **203**, **204** y **1748**, pero **no incluyen 53**. |
| Vuelta hacia Las Vaguadas | **Baja 19**, Ntra. Sra. de Bótoa. **Altas 52**, avenida Adolfo Díaz Ambrona, y **237**, avenida Santa Marina (Entrepuentes). Cruce inverso por Puente de la Universidad. | Ambas fichas marcan Ntra. Sra. de Bótoa fuera de servicio y Díaz Ambrona/Santa Marina como temporales. Ninguno de los dos listados de vuelta contiene **19**, **52** ni **237**; la ausencia de **19** es compatible con el aviso, pero el visor no registra las dos altas. L6F conserva además la **26** Estación FF.CC. en vuelta, como muestra su ficha. |

Se contrastaron los listados [L6](https://tubasa.eu/planos_de_lineas/datos/006_A.json) y [L6F](https://tubasa.eu/planos_de_lineas/datos/006_F.json) con las geometrías [L6](https://tubasa.eu/planos_de_lineas/datos/shape006_A.json) y [L6F](https://tubasa.eu/planos_de_lineas/datos/shape006_F.json). En ambos sentidos de las dos líneas, las polilíneas pasan a **0–6 m** de un punto central de la calzada del [Puente de la Universidad](https://www.openstreetmap.org/way/32653909); se mantienen a **más de 150 m** del punto de control en el [Puente de la Autonomía](https://www.openstreetmap.org/way/23551420). Es una comprobación geométrica aproximada de qué cruce dibuja el visor, no una prueba de paso de vehículos. **Fiabilidad alta** para las altas, bajas y el inicio anunciado; **limitada** para la vigencia operativa. El desvío es **temporal**, y a 19/12 tanto las fichas enlazadas como las geometrías lo siguen representando, pero no se ha localizado confirmación fechada de fin de obras, vuelta al itinerario habitual o servicio efectivo en esa fecha. Por tanto, **vigencia actual pendiente de confirmar**, sin etiquetarlo como finalizado o histórico. El aviso del **21/12** no incluye L6/L6F: la baja anunciada de **237** para L11/L13/L18 no se extiende a L6/L6F.

#### BusKme: cobertura, solicitud y límites de lo confirmado

| Fuente y fecha | Dato confirmado o comunicado | Fiabilidad y alcance |
|---|---|---|
| [TUBASA: Líneas y Horarios](https://tubasa.es/lineas-y-horarios) y [ficha oficial de la app en App Store](https://apps.apple.com/es/app/apptubasa-mu%C3%A9vete-por-badajoz/id1575680694), consulta 19/12/2026 | Nocturno: sábados y vísperas de festivos **23:00–04:00**. Pedanías: sábados **07:15–23:15**, domingos y festivos **10:00–23:00**. En BusKme se elige la parada de salida, el destino y la hora; se puede indicar si viajan varias personas. La descripción advierte que el servicio no está disponible ocasionalmente. | **Alta** para las franjas y el funcionamiento descrito por el operador. No garantiza una plaza ni publica un máximo de viajeros, plazo formal, política de cancelación o tarifa específica de BusKme. |
| [Ayuntamiento: balance del servicio](https://aytobadajoz.es/es/ayto/noticias/noticia/57452/los-autobuses-urbanos-de-badajoz-registran-un-incremento-de-ms-de-364000-pasajeros-en-2024), 18/03/2025 | Confirma el servicio en **pedanías y algunos puntos del extrarradio** en fines de semana y festivos y en las noches de sábados y vísperas. | **Alta** para el alcance descrito en el balance de 2024; no aporta el catálogo vigente de destinos ni del nocturno. |
| [Portal de tu Ciudad: lanzamiento del piloto](https://badajoz.portaldetuciudad.com/noticia/tubasa-estrena-este-fin-de-semana-el-servicio-de-autobus-a-demanda-en-badajoz), 04/08/2022 | Documenta paradas iniciales de origen y destino en **Balboa, Alvarado, Villafranco del Guadiana y La Pilara**, más **Estación de Autobuses, Estación de Ferrocarril, Plaza de la Libertad, Ricardo Carapeto, Sinforiano Madroñero y El Faro**; citaba Dehesilla de Calamón como incorporación prevista. Describía una propuesta de recogida y llegada que el usuario aceptaba antes de pagar y mostrar un QR. | **Media, histórica**. No acredita que esos puntos o ese flujo de pago sigan disponibles hoy. El tiempo de respuesta de una propuesta mencionado en la noticia no es la antelación mínima de reserva. |
| [CarrilBus: entrevista a Grupo Ruiz](https://carrilbus.com/grupo-ruiz-en-el-gmc-2026-la-tecnologia-como-motor-de-un-transporte-con-proposito), 10/06/2026 | El responsable del grupo citó solicitudes con **15 minutos de antelación** al describir la plataforma de transporte a demanda en las pedanías de Badajoz. | **Media**, declaración atribuida al operador en prensa especializada. No se ha encontrado esa cifra en unas condiciones oficiales de reserva ni confirmación de que sea un mínimo estricto, tiempo garantizado o aplicable al nocturno y al aeropuerto. Las **12 horas** de [«Quiénes somos» de TUBASA](https://tubasa.es/quienes-somos) corresponden al servicio puerta a puerta para colectivos iniciado en 1994, no a BusKme. |
| [Aena: autobús del Aeropuerto de Badajoz](https://www.aena.es/es/badajoz/como-llegar/autobus.html), consulta 19/12/2026 | **Conexión específica**: Aena publica paso regular laborable de L12 por el aeropuerto **07:20–20:20 / 60 min**; **sábados, domingos y festivos se presta mediante BusKme en la app de TUBASA**. | **Alta** para el destino y los días. Aena no publica horas concretas de recogida a demanda, paradas de origen habilitadas, antelación propia, reservas ligadas al vuelo ni una tarifa diferenciada. No se trasladan al aeropuerto las horas de paso laborables o una disponibilidad nocturna por analogía. |

**Resultado:** está documentado cómo iniciar una solicitud y qué días se ofrece cada modalidad, y el aeropuerto es un destino confirmado de fin de semana y festivos. Continúan pendientes el catálogo actual de paradas y pares origen–destino, las horas de recogida específicas del aeropuerto, el plazo vinculante por modalidad y las condiciones de disponibilidad, cancelación, equipaje y accesibilidad. No se realizó una reserva ni se consultó la oferta de una cuenta autenticada.

### Qué falta para reconstruir la red

- Completar la ficha de cada línea y variante: secuencia de paradas y geometría por sentido con fecha efectiva, incluidos finales parciales y enlaces entre cabeceras. Verificar los códigos y las coordenadas de las nuevas paradas, sin confundirlas con otras del mismo nombre.
- Conciliar las diferencias entre visor, fichas y avisos. El visor lista 25 códigos, pero para líneas como L2, L3 y L4 conserva denominaciones distintas a las de «Líneas y Horarios»; tampoco representa el desvío de diciembre de L11/L13 en los ejemplos revisados. Confirmar con TUBASA el alcance temporal y la fecha de fin de obras, y los casos como L18F.
- Completar expediciones, horas por parada, calendarios de festivos y excepciones de cada línea. Un intervalo publicado, una tabla de cabecera o un horario a demanda no permiten calcular horas de paso que la fuente no da.
- Para las 19 líneas adicionales hay esquemas y horarios publicados; el hueco no es la falta de ficha, sino el detalle operativo. Faltan, en particular, **códigos y geometría concordantes con la ficha** en L2 y la asignación de códigos al giro de L4, **fecha de fin y vigencia operativa de obras** en L6/L6F, **calendario completo de refuerzos** en LCM y **excepciones de servicio y condiciones de acceso** en GM1/GM2. El retorno publicado de GM2 hasta la **156** ya está corroborado por la geometría; queda la omisión del marcador de vuelta en el listado del visor. En las líneas con un único horario laborable o sin alguna categoría de día, no se ha deducido servicio para las franjas que la ficha no documenta.
- Mantener separado el [MDB-2690 regional histórico](#10-análisis-específico-de-mdb-2690): compartir topónimos como Gévora o Villafranco no vincula sus rutas, identificadores ni horarios a TUBASA. Antes de importar o redistribuir un conjunto urbano, confirmar su vigencia, procedencia y licencia.

## 17. Validación del GTFS oficial de TUBASA

Vicente obtuvo del [NAP (conjunto 1710, fichero 2459)](https://nap.transportes.gob.es/ConjuntoDato/Detail/1710) el ZIP `datos/20260721_085147_Tubasa.zip`. El HTTP 401 de las primeras pruebas ya no bloquea el análisis de esta copia local. Su SHA-1 coincide con el publicado por Transitland y el ZIP confirma las fechas de servicio del **17/07/2026 al 01/08/2026**, con actualización publicada por el NAP el **21/07/2026**.

El [informe de validación](validacion-gtfs.md) confirma en los archivos una agencia, 20 líneas, 393 paradas, 20 geometrías y 13.341 viajes. Hay **389 viajes con referencias rotas de línea y geometría**, y **11 adicionales de LM2 con una sola parada**. Quedan **12.941 candidatos para el catálogo histórico** tras los controles descritos en el informe. El GTFS de julio no completa ni sustituye el inventario de diciembre del apartado 16. Sigue pendiente confirmar la redistribución de los datos históricos y derivados.

El [contraste de la información al viajero](informacion-viajeros.md) recoge por separado las tarifas publicadas por TUBASA para 2026 y sus recomendaciones. Estas páginas no forman parte del GTFS.
