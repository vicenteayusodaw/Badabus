# Modelo de datos de transporte de BadaBus

**Modelo conceptual aprobado por Vicente el 28/12/2026.** La [investigación de BadaBus](investigacion-transporte-badajoz.md) explica los casos que dieron origen al modelo. El [GTFS histórico oficial validado](validacion-gtfs.md) define qué campos se pueden poblar en el primer catálogo. Los ejemplos documentales no se mezclan con los datos del ZIP.

El modelo separa tres preguntas: **por dónde pasa una línea**, **cuándo presta servicio** y **qué se ha podido verificar**. Así se puede mostrar un horario de cabecera aunque falte la geometría, o mostrar una parada aunque no se conozcan sus horas de paso.

## 1. Entidades y relaciones

| Entidad | Qué representa | Campos principales |
|---|---|---|
| **Línea** (`LINEA`) | El servicio programado que el viajero reconoce por su código público. | `id`, `codigoPublico`, `nombre`, `operador`, `tipo` (regular o especial), `colorMapa` opcional e `identificadoresExternos` cuando consten. |
| **Variante de recorrido** (`VARIANTE`) | Un patrón de viaje en **un solo sentido**: habitual, por obras, abreviado u otro documentado. La vuelta tiene su propia variante, aunque comparta muchas paradas con la ida. | `id`, `lineaId`, `sentido`, `origenPublicado`, `destinoPublicado`, `paradasOrdenadas`, `secuenciaCompleta`, `geometria` opcional e `identificadoresExternos` cuando consten. |
| **Parada** (`PARADA`) | Un punto de subida o bajada identificado. Dos andenes o postes en sentidos opuestos pueden tener el mismo nombre y ser paradas distintas. | `id`, `nombre`, `identificadoresExternos` cuando consten y `coordenadas` opcionales (`latitud` y `longitud`). |
| **Paso por parada** (`PASO_PARADA`) | La posición de una parada dentro de la variante. Se guarda como un elemento de `paradasOrdenadas`. | `orden`, `paradaId` o, si todavía no se ha identificado de forma inequívoca, `rotuloPublicado` sin `paradaId`. Una circular puede repetir una parada en posiciones distintas. |
| **Expedición** (`EXPEDICION`) | Una salida programada asociada a una variante y a un calendario. Los viajes que se saltan paradas o terminan antes usan una variante distinta cuando el patrón se conoce. | `id`, `varianteId`, `calendarioId`, `horaSalidaCabecera` si se conoce y `horasPorPaso` con `orden`, `llegada` y/o `salida`. Se conserva si la fuente publica horas programadas o estimadas. |
| **Franja de frecuencia** (`FRANJA_FRECUENCIA`) | Un intervalo publicado cuando no hace falta o no es posible enumerar todas las expediciones de la línea. Puede referirse a una cabecera o a una parada concreta si la fuente lo dice. | `varianteId`, `calendarioId`, `desde`, `hasta`, `intervaloMinutos` y referencia al punto al que se aplica, si se conoce. Una franja informativa y una tabla de salidas del mismo servicio no se cuentan dos veces. |
| **Calendario de servicio** (`CALENDARIO`) | Los días en los que se programan expediciones o se ofrecen franjas, durante el periodo documentado. Se puede compartir cuando la regla y el periodo coinciden. | `id`, `desde`, `hasta` si están documentados, regla de días (días de la semana, laborables, festivos, vísperas u otra condición publicada) y `excepciones` (lista opcional de elementos `EXCEPCION` de ese calendario). Se conserva el rótulo original si no se puede traducir con seguridad a fechas concretas. |
| **Excepción de calendario** (`EXCEPCION`) | Un cambio para un día concreto: añadir o suprimir servicio. Se guarda dentro del calendario. | `fecha`, `accion` (`añadir` o `suprimir`). Si ese día se utiliza otro patrón, se suprime el calendario habitual para la fecha y se añade la fecha al calendario de las expediciones alternativas. |
| **Geometría** (`GEOMETRIA`) | El trazado geográfico de una variante. Se guarda dentro de ella, separado del orden de paradas. | Una `LineString` de GeoJSON si se dispone de un trazado verificable. Un esquema de paradas no es una geometría. |
| **Fuente** (`FUENTE`) | El documento o archivo que respalda un dato, aunque no tenga una URL accesible. | `id`, `entidadEditora`, `url` opcional, `tipo`, `fechaPublicacion` si consta, `fechaConsulta`, referencia a la ficha o aviso, y `licencia` y `atribucion` si se han confirmado. |
| **Servicio a demanda** (`SERVICIO_A_DEMANDA`) | Una modalidad BusKme, como Nocturno o Pedanías, separada de las líneas con expediciones. | `id`, `nombre`, `canalSolicitud`, `destinosConfirmados` y `condicionesConfirmadas` cuando consten, y `franjas` propias. |
| **Franja a demanda** (`FRANJA_DEMANDA`) | Una oferta horaria o de cobertura documentada dentro de una modalidad. Se guarda dentro de `franjas`. | `calendarioId`, `horaInicio` y `horaFin` si constan (con indicación de final al día siguiente cuando proceda); `destinosConfirmados` y `condicionesConfirmadas` si son específicos de esa franja. Sin frecuencia ni horas de recogida. |

El **sentido** es un campo de la variante, no una entidad. Tiene un tipo (`ida`, `vuelta`, `circular` o `sinConfirmar`) y un rótulo visible como «Hacia Alcazaba». Si una fuente usa `1` o `2`, se conserva como identificador externo con su procedencia; no se supone que `1` signifique ida en todas las líneas.

Cada franja a demanda pertenece a una modalidad y tiene un calendario con los días que le corresponden. Los destinos y las condiciones comunes se guardan en la modalidad; los específicos, en la franja. Si una fuente solo confirma la cobertura de un destino en ciertos días, se registra esa cobertura sin completar sus horas ni atribuirla a otra modalidad.

```mermaid
erDiagram
    LINEA ||--o{ VARIANTE : tiene
    VARIANTE ||--o{ PASO_PARADA : ordena
    PARADA o|--o{ PASO_PARADA : identifica
    VARIANTE ||--o| GEOMETRIA : usa
    VARIANTE ||--o{ EXPEDICION : programa
    VARIANTE ||--o{ FRANJA_FRECUENCIA : publica
    CALENDARIO ||--o{ EXPEDICION : regula
    CALENDARIO ||--o{ FRANJA_FRECUENCIA : regula
    CALENDARIO ||--o{ EXCEPCION : contiene
    SERVICIO_A_DEMANDA ||--o{ FRANJA_DEMANDA : ofrece
    CALENDARIO ||--o{ FRANJA_DEMANDA : regula
    FUENTE }o--o{ LINEA : documenta
    FUENTE }o--o{ VARIANTE : documenta
    FUENTE }o--o{ PARADA : documenta
    FUENTE }o--o{ PASO_PARADA : documenta
    FUENTE }o--o{ EXPEDICION : documenta
    FUENTE }o--o{ FRANJA_FRECUENCIA : documenta
    FUENTE }o--o{ CALENDARIO : documenta
    FUENTE }o--o{ EXCEPCION : documenta
    FUENTE }o--o{ GEOMETRIA : documenta
    FUENTE }o--o{ SERVICIO_A_DEMANDA : documenta
    FUENTE }o--o{ FRANJA_DEMANDA : documenta
```

El diagrama representa las entidades y sus relaciones a nivel conceptual. En el catálogo JSON, algunas se guardarán como objetos o listas anidadas:

- `PASO_PARADA`: lista `VARIANTE.paradasOrdenadas`.
- `GEOMETRIA`: objeto opcional `VARIANTE.geometria`.
- `EXCEPCION`: lista opcional `CALENDARIO.excepciones`.
- `FRANJA_DEMANDA`: lista `SERVICIO_A_DEMANDA.franjas`.

Estos elementos no necesitan colecciones ni archivos independientes.

### Fuentes por dato

La relación con `FUENTE` es de varios a varios: un documento puede respaldar muchos registros y un registro puede usar varias fuentes. En JSON basta con una lista `referenciasFuentes` en cada registro, sin una colección intermedia. Cada referencia contiene un `fuenteId`, los `campos` concretos que respalda y, cuando haga falta, una `nota` con el apartado relevante o la razón para preferir esa fuente. Un dato pendiente puede carecer de referencias; un dato confirmado debe tener al menos una que lo respalde.

Por ejemplo, el visor puede respaldar las coordenadas y el código de la parada del aeropuerto, mientras la franja de paso de L12 referencia tanto la ficha municipal como Aena. Si dos fuentes discrepan sobre un mismo campo, se conservan ambas referencias y se indica cuál respalda el valor elegido y por qué. No se combinan partes de distintas versiones para completar un recorrido.

### Identificadores internos y externos

- **`id`**: identificador estable de BadaBus. Las relaciones internas y los favoritos usan este valor. Para la primera carga se deriva del `route_id` o `stop_id` con un prefijo de TUBASA y del tipo de entidad. Si una versión posterior cambia esos códigos, se conserva el identificador de BadaBus solo si se verifica la equivalencia; no se decide por nombre o proximidad.
- **`codigoPublico`**: en una línea, el rótulo que ve el viajero (por ejemplo, **L2**).
- **`identificadoresExternos`**: lista opcional de referencias. Cada elemento tiene `fuenteId` (qué documento o archivo lo publica), `tipo` (qué campo o clase de código es, como `route_id`, `stop_code` o `sentido`) y `valor` (texto, tal como aparece en la fuente). Por ejemplo, **«3»** es el `route_id` de L2 en el índice del visor, no su `id` de BadaBus ni el código público. Si falta identificar una parada, se deja sin código externo; no se usa un código de MDB-2690 por coincidencia de nombre o lugar.

### Reglas para los datos incompletos

- **Orden de paradas:** `secuenciaCompleta` solo es verdadero cuando consta toda la secuencia de esa variante. Una lista parcial conserva el orden relativo conocido, sin deducir que dos elementos consecutivos sean paradas contiguas. Si falta identificar un paso, se puede mostrar su rótulo en la ficha, pero no crear un marcador ni usarlo como parada seleccionable.
- **Horas:** se distinguen la salida de cabecera, el paso por una parada y la frecuencia. Las horas se refieren al día de servicio en hora local de Badajoz; si una franja acaba de madrugada, se indica que el final corresponde al día siguiente. Una hora ausente significa «sin dato», no medianoche ni «el autobús no para». Una omisión solo se registra si la fuente la indica.
- **Calendarios:** una excepción fechada prevalece sobre la regla normal. Si no está confirmado que una fecha cumpla la regla publicada —por ejemplo, una condición especial—, se muestra la regla como texto y no se afirma que haya o no haya servicio ese día.
- **Geometrías:** no se invierte la ida para fabricar la vuelta ni se dibuja un recorrido uniendo paradas con líneas rectas. Si no consta un trazado compatible con la variante, el campo queda vacío.
- **BusKme:** una franja indica cuándo se ofrece el servicio, no la hora de recogida ni una plaza disponible. Los destinos conocidos no forman una lista exhaustiva. BadaBus puede informar y enlazar a la app oficial; no crea reservas ni guarda solicitudes de viaje.

## 2. Verificación y vigencia

El bloque común **`estadoDato`** se usa en variantes, paradas, pasos, geometrías, expediciones, franjas de frecuencia, calendarios y modalidades o franjas a demanda. También se puede usar en líneas, excepciones o en un dato concreto, como las coordenadas de una parada o una hora de paso, cuando su estado difiere del general. Todos usan los mismos campos: un estado general no confirma automáticamente los datos que contiene.

| Campo de `estadoDato` | Valores | Cómo se interpreta |
|---|---|---|
| `verificacion` | `confirmado`, `parcial`, `pendiente` | Confirmado: la fuente respalda el dato concreto. Parcial: solo respalda una parte o hay discrepancias. Pendiente: todavía no hay respaldo suficiente. |
| `vigencia` | `vigenteConfirmada`, `historico`, `anunciado`, `sinConfirmar` | Vigente confirmada: hay evidencia de aplicación para la fecha consultada. Histórico: corresponde a otro periodo. Anunciado: se ha publicado un cambio cuya implantación no se ha comprobado. Sin confirmar: no se sabe si aplica en la fecha consultada. |
| `inicioPrevisto` | Fecha opcional | Inicio publicado para un cambio anunciado. |
| `vigenteDesde`, `vigenteHasta` | Fechas opcionales | Límites de aplicación confirmados, si constan. No sustituyen la regla de días ni las excepciones del calendario. |
| `fechaComprobacion` | Fecha opcional | Cuándo se comprobó el estado, distinta de la fecha de publicación de la fuente. |

**Verificación y vigencia son independientes.** Un dato puede estar confirmado como histórico o como parte de un anuncio sin que se haya comprobado su implantación. La fecha de publicación de una ficha no es la fecha de entrada en servicio y tampoco basta con que pase la fecha prevista para activar un anuncio. Las variantes temporales conservan el mismo `lineaId`, con su propia secuencia, geometría, vigencia y expediciones. Si se desconoce cuándo acabó un desvío, no se presupone que siga activo ni que haya terminado.

En cada variante, las paradas, el trazado y los horarios pueden tener fuentes y estados distintos. Una ficha con orden confirmado y geometría pendiente puede mostrarse como consulta documental sin dibujar un trazado; si su vigencia no está confirmada, se indica expresamente. Para mostrar una expedición como aplicable a una fecha deben estar confirmados su patrón, sus horarios y su calendario para esa fecha. Los datos históricos se muestran, si se incluyen, como demostración con aviso visible. Antes de publicar un conjunto se comprueba su licencia y atribución; que un archivo sea accesible no significa que se pueda redistribuir.

## 3. Ejemplos tomados de la investigación

| Caso | Cómo se representaría | Qué no se completa |
|---|---|---|
| **L11: desvío de diciembre** | Variante de ida hacia la margen derecha dentro de L11. El tramo anunciado conserva este orden: **202** Plaza de la Libertad → **207** Colón (Audiencia Provincial) → **1** Colón (Edificio Montijo) → **225** Antonio Masa Campos (Edificio Montijo) → **226** Antonio Masa Campos (Venero). El orden de ese tramo está confirmado como **anuncio**; `inicioPrevisto` sería **2026-12-21**. Fuente: [Ayuntamiento, 17/12/2026](https://www.aytobadajoz.es/es/ayto/noticias/noticia/60624/modificacion-en-las-lineas-de-autobus-urbano-l11-l13-y-l18-a-partir-del-21-de-diciembre). | Este tramo no es la secuencia completa. No se asignan horas de paso ni se reutiliza el trazado del visor para dibujar el desvío. |
| **L12: aeropuerto** | Parada con código externo **1861**, **Aeropuerto de Badajoz**, coordenadas del [visor de TUBASA](https://tubasa.eu/planos_de_lineas/datos/012_A.json): latitud **38.893818**, longitud **−6.818224**. En la ida documentada aparece entre **1773** Calle K (Villafranco) y **1774** Plaza Conquistadores (Balboa). Se registra una franja de paso por el aeropuerto en laborables, **07:20–20:20**, cada **60 min**, según la [ficha municipal de junio de 2026](https://www.aytobadajoz.es/imagenes/ayto/2026_06/l12_2026_con_tabla.png) y [Aena](https://www.aena.es/es/badajoz/como-llegar/autobus.html). | La ficha no dibuja el aeropuerto en la vuelta y las salidas de cabecera de **20:30** y **21:30** no paran allí. La franja del aeropuerto no se copia a todas las expediciones ni al fin de semana. |
| **L18: expediciones abreviadas** | Desde **Facultad de Medicina** hay dos expediciones distintas: la de **22:40** y la de **23:00**. Ambas tienen el mismo destino abreviado publicado: **Plaza de la Libertad**. Desde **Cerro Gordo** se documenta otra salida a las **22:40**, en el sentido opuesto, que termina en **Carolina Coronado (Estación FF.CC.)**. Fuente: [ficha municipal de obras de diciembre](https://www.aytobadajoz.es/imagenes/ayto/2026_12/l18_2026_con_tabla_obras_dic26.jpg.jpeg), laborables de lunes a viernes. Se conserva como información de la ficha asociada al anuncio. | Compartir la hora **22:40** no hace que sean la misma expedición. Para las dos salidas de Facultad de Medicina se confirma el mismo final, no el detalle de todas las paradas intermedias. No se añade una salida abreviada de **23:00** desde Cerro Gordo ni se da por implantado el cambio. |
| **L2: nombre conocido, correspondencia pendiente** | Código público **L2**, `route_id` externo del visor **3**. Se registran **Plaza de Minayo–El Nevero** como cabeceras publicadas por [TUBASA](https://tubasa.es/uploads/files/L2_2026_1781764062.png) y corroboradas por el [plano municipal de junio](https://www.aytobadajoz.es/imagenes/ayto/2026_06/l2_2026.png). «Plaza de Minayo» puede figurar como rótulo de la cabecera sin código de parada validado. | El [visor](https://tubasa.eu/planos_de_lineas/datos/002_A.json) empieza en **200**, Pedro de Valdivia; no se asigna ese código a Minayo ni se da por válido el trazado completo. |
| **BusKme: nocturno, pedanías y aeropuerto** | Nocturno: sábados y vísperas de festivos **23:00–04:00 del día siguiente**. Pedanías: sábados **07:15–23:15**, domingos y festivos **10:00–23:00**, según [TUBASA](https://tubasa.es/lineas-y-horarios). Se registra aparte la cobertura confirmada del **Aeropuerto de Badajoz** mediante BusKme los sábados, domingos y festivos, según [Aena](https://www.aena.es/es/badajoz/como-llegar/autobus.html). El canal de solicitud es la [app oficial de TUBASA](https://tubasa.es/descarga-app-tubasa). | Aena no publica horas específicas de recogida ni paradas de origen para el aeropuerto. No se presupone cobertura nocturna del aeropuerto, disponibilidad ni antelación mínima oficial. |

Las fuentes sin fecha de publicación indicada se registran con la fecha de consulta del informe (**19/12/2026**). Los códigos de los ejemplos son los publicados por las fuentes; los identificadores internos de BadaBus se asignarán al preparar el conjunto de datos.

## 4. Almacenamiento recomendado

| Opción | Ventaja | Limitación |
|---|---|---|
| **JSON estático en el proyecto** | Sencillo de revisar y versionar; todos los usuarios reciben el mismo catálogo. Se sirve desde GitHub Pages sin base de datos adicional para el mapa. | Una actualización requiere publicar otra versión. Los archivos son públicos y no sirven para guardar favoritos privados. |
| **Todo en Firestore** | Permite actualizar el catálogo sin volver a desplegar la web. | Añade lecturas remotas, reglas y mantenimiento a un catálogo compartido que no exige edición en tiempo real para la primera versión. |
| **JSON público + Firestore personal** | El mapa consulta una copia común y revisada; cada usuario conserva sus favoritos y preferencias en su cuenta. | Hay que conservar los identificadores internos entre versiones para que los favoritos sigan apuntando al mismo elemento. |

**Decisión: archivos estáticos para transporte y Firestore solo para datos personales.** Los favoritos referenciarán líneas o paradas por su `id` estable. Firestore separará los datos por usuario autenticado y el mapa público funcionará sin iniciar sesión.

### Formato del catálogo histórico

| Archivo | Contenido |
|---|---|
| `catalogo.json` | Versión del formato, fuente NAP/TUBASA, hash, fecha de actualización, zona `Europe/Madrid`, periodo y estado histórico; líneas, paradas, variantes y calendarios por ID. |
| `geometrias.geojson` | Una `FeatureCollection` con un `LineString` por `shape_id` de la fuente, guardado en orden GTFS y en coordenadas `[longitud, latitud]`. La variante referencia este ID; el trazado completo de línea no equivale al recorrido de un solo sentido. |
| `expediciones.json` | Expediciones con `trip_id` original como referencia (ID de BadaBus de la versión), variante, calendario y, cuando corresponda, rótulo de destino de la expedición. Los horarios de llegada y salida van por posición de la secuencia de la variante, sin repetir los IDs de las paradas. |
| `informe-exclusiones.json` | Informe local con recuentos, motivos e IDs de los viajes descartados y advertencias de calidad. |

- **Variantes:** una por combinación de línea, `direction_id`, `shape_id` y secuencia ordenada de IDs de parada. Conservar `0`/`1` como códigos externos; usar las cabeceras documentadas en lugar de asignarles «ida» y «vuelta» por regla general. El identificador de variante se deriva de esa combinación, no del orden de lectura ni de un `trip_id`. La secuencia incluye todos los pasos que el ZIP registra para ese patrón; puede dejar fuera paradas o tramos de otras expediciones de la línea.
- **Geometrías:** los dos códigos de sentido comparten el `shape_id` de cada línea. En la fase del mapa se dibujará el tramo compatible con los pasos de la variante cuando se pueda delimitar sin ambigüedad, por ejemplo, con referencias a posiciones de inicio y fin; no se duplicará la polilínea por sentido ni se invertirá para fabricar una vuelta. Si el tramo no se puede delimitar con confianza, la ficha podrá mostrar las paradas sin dibujarlo como recorrido de esa variante.
- **Calendarios:** `service_id` y lista `fechasServicio` con fechas ISO confirmadas por `calendar_dates.txt`. Cada uno de los 16 servicios tiene una fecha activa en este ZIP. No hay `calendar.txt`, regla semanal ni servicio extrapolable. Mantener el día de servicio de `Europe/Madrid` y admitir horas GTFS a partir de `24:00:00` para futuras versiones. En esta no se encontraron.
- **Horarios:** guardar segundos desde el comienzo del día de servicio y explicar su formato en la documentación del importador. Una pareja `[llegada, salida]` por paso mantiene ambos valores. Conservar las horas iguales que publica la fuente; no interpolar ni anticipar llegadas. La planificación a pie y los tiempos operativos reales quedan fuera del GTFS.
- **Cobertura:** conservar el inventario verificado de paradas para consulta. Distinguir las que tienen viajes importados de las que carecen de ellos; estas últimas no serán seleccionables para planificar. El ZIP no aporta franjas de frecuencia, BusKme ni tarifas. Conservar esos conceptos del modelo, sin poblarlos por deducción.

El [importador](importacion-gtfs.md) genera los cuatro archivos en `datos/gtfs-local/`, fuera de `public/`. En el JSON, `paradasOrdenadas` representa cada paso por su posición e ID de parada. Los horarios y las posibles restricciones de acceso de una expedición se vinculan por esa posición. Las variantes llevan `ajusteGeometrico` como control de coherencia, no como delimitación del tramo. Solo si se confirma y autoriza la redistribución se preparará una copia para la aplicación en `public/datos/gtfs/`. El informe con los IDs excluidos se mantiene local.

## 5. Uso posterior desde React y Leaflet

1. **Cargar el catálogo.** Mientras no se autorice su redistribución, Vite sirve solo proyecciones en desarrollo local: los marcadores y, bajo demanda, el detalle de una parada. El servidor relaciona líneas, variantes y paradas por sus identificadores. El frontend no descarga expediciones. Si falta el catálogo o un dato del detalle, se distinguen los estados de error, ausencia e información parcial.
2. **Mostrar las paradas.** Leaflet colocará un marcador por parada identificada con coordenadas verificadas y mostrará su nombre y las líneas que la incluyen. Una parada sin coordenadas puede aparecer en una ficha textual, pero no en el mapa.
3. **Dibujar líneas y sentidos.** Al elegir una línea y una variante, Leaflet dibujará su geometría publicada, si está verificada y aplica a la fecha. El color identifica la línea y el rótulo indica el sentido; si faltara un color verificado, se puede usar un color de la interfaz sin atribuírselo a TUBASA. Si se almacenan geometrías en GeoJSON, sus coordenadas son `[longitud, latitud]`; un marcador de Leaflet que usa coordenadas directas recibe `[latitud, longitud]`.
4. **Consultar horarios desde una parada.** React localizará la parada en las secuencias y filtrará las expediciones por fecha, sentido y excepciones. Mostrará las horas verificadas de **ese paso por la parada**, distinguiendo las estimadas de las programadas. Si solo existe una frecuencia aplicable, mostrará la franja y el intervalo; si solo se conocen horas de cabecera, podrá enseñarlas con ese rótulo y avisar «sin horario de paso confirmado». Ningún dato estático se presentará como llegada en tiempo real.
5. **Presentar anuncios, históricos y BusKme por separado.** El mapa de servicio vigente no sustituirá una variante confirmada por un desvío anunciado. Los datos históricos tendrán aviso de demostración. BusKme se mostrará como información de cobertura, disponibilidad horaria publicada y enlace a la app oficial, sin una polilínea fija ni una promesa de recogida.

**Estado:** la fase 4.3 consulta las proyecciones locales de paradas. El catálogo v1 añade opcionalmente descripción, accesibilidad de la parada, color de texto y los rótulos de viaje por variante. Véase [arquitectura del mapa](mapa-interactivo.md#panel-de-parada-fase-43).
