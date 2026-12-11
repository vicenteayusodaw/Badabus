# BadaBus

- **Nombre:** BadaBus
- **Autor:** Vicente Ayuso Pino
- **Curso:** 2.º Desarrollo de Aplicaciones Web
- **Módulo:** Optativa

## Descripción

BadaBus es el proyecto de una aplicación web independiente para consultar y planificar el transporte urbano de Badajoz. La propuesta se centra en un mapa como elemento principal y busca una forma sencilla de consultar las paradas, las líneas, los recorridos y los horarios del servicio municipal de autobuses, TUBASA.

El proyecto se desarrolla de forma incremental con React y Vite como base técnica. Su objetivo es aprender, aplicar y defender con criterio los fundamentos del desarrollo web, la integración de datos de transporte, los mapas interactivos y el trabajo colaborativo con Git y GitHub.

## Problema que resuelve

Consultar la información del transporte urbano de Badajoz resulta más complejo cuando esa información se encuentra dispersa entre horarios, mapas y fuentes de datos con formatos técnicos. BadaBus busca centralizar esa información en una interfaz visual y fácil de utilizar, especialmente a través del mapa.

La aplicación prevé ayudar a consultar las paradas y líneas disponibles, conocer los horarios históricos y orientar los desplazamientos urbanos sin obligar al usuario a depender de una única tabla de horarios.

> **Estado de los datos:** la fuente disponible es un conjunto GTFS histórico. No representa la programación vigente del servicio y deberá mostrarse siempre como información histórica.

## Objetivos

- Crear una aplicación web responsive centrada en un mapa interactivo del transporte urbano de Badajoz.
- Facilitar la consulta de paradas, líneas, recorridos y horarios de TUBASA.
- Importar y validar de forma reproducible los datos GTFS históricos autorizados.
- Incorporar un buscador de lugares y geolocalización como ayudas al usuario.
- Ofrecer un planificador de rutas directo para el MVP, dejando las alternativas y los transbordos para mejoras posteriores.
- Implementar registro de usuarios y favoritos mediante Firebase, con reglas de seguridad adecuadas.
- Documentar el proceso de desarrollo, las decisiones adoptadas y las pruebas realizadas.
- Practicar un flujo de trabajo reproducible con issues, ramas, Pull Requests y GitHub Pages.

## Funcionalidades previstas

Las siguientes funcionalidades están **previstas y pendientes de implementación**; todavía no forman parte de una aplicación funcional:

- **Prevista:** mapa interactivo con Leaflet y OpenStreetMap.
- **Prevista:** visualización de paradas y líneas de TUBASA.
- **Prevista:** detalle de una línea y de sus recorridos.
- **Prevista:** consulta de horarios y calendario del GTFS histórico.
- **Prevista:** geolocalización del usuario.
- **Prevista:** búsqueda de lugares y direcciones.
- **Prevista:** planificador de ruta directa entre dos ubicaciones.
- **Mejora posterior prevista:** alternativas y dibujo de ruta.
- **Mejora posterior prevista:** un transbordo y rutas peatonales más precisas.
- **Prevista:** registro e inicio de sesión de usuarios.
- **Prevista:** favoritos y reglas personalizadas.
- **Prevista:** diseño responsive para uso en distintos dispositivos.
- **Mejora posterior prevista:** asistente conversacional.

La información temporal se basará en el dataset histórico identificado, con avisos visibles en el mapa, los horarios, los resultados y cualquier asistente. No se publicarán ni se presentarán datos históricos como información actual.

## Tecnologías previstas

- **React:** interfaz SPA y componentes reutilizables.
- **Vite:** entorno de desarrollo y compilación.
- **Bootstrap:** base visual y componentes responsivos.
- **Leaflet/OpenStreetMap:** mapa interactivo y capas geográficas.
- **Firebase:** autenticación, Firestore, favoritos y reglas de seguridad.
- **API pública externa:** servicio previsto para buscar lugares y geocodificar direcciones, siempre dentro de los límites de uso de su API pública.
- **GitHub/GitHub Pages:** control de versiones, issues, Pull Requests, CI/CD y publicación del sitio.

No se han instalado dependencias ni se ha creado todavía el esqueleto de la aplicación.

## Fuentes de transporte

La fuente de partida autorizada es **NAP/TUBASA 2459**, un conjunto **GTFS histórico 2459** archivado en [Transitland](https://www.transit.land/data/feeds/f-tubasa~transportes~urbanos~de~badajoz), con [descarga del archivo GTFS](https://gtfs-source-feeds.transit.land/es-nap-2459.zip). La ficha de catálogo indica una vigencia del **17/07/2026–01/08/2026**.

Estos datos son **históricos y no representan el servicio actual**. En la aplicación se deberán conservar y mostrar la fuente, la licencia, el hash y la fecha del conjunto utilizado. Antes de publicar el GTFS, el responsable de datos confirmará la licencia y la atribución aplicables.

- [Licencia de los datos de transporte](https://nap.transportes.gob.es/licencia-datos)
- Atribución requerida: [Powered by MITRAMS](https://www.transportes.gob.es/)
- [Líneas y horarios de TUBASA](https://tubasa.es/lineas-y-horarios)
- [Especificación GTFS](https://gtfs.org/documentation/schedule/reference/)

## Organización de los agentes OpenCode

El proyecto se apoya en seis agentes especializados dentro de OpenCode:

| Agente | Responsabilidad |
| --- | --- |
| `coordinador` | Planificación, interlocución, integración y documentación. |
| `interfaz` | React, Bootstrap, mapas, búsqueda, geolocalización y experiencia de usuario. |
| `transporte` | GTFS, importación, validación, horarios y algoritmos de ruta. |
| `firebase` | Autenticación, Firestore, reglas de seguridad e IA. |
| `github` | Issues, Git, Pull Requests y despliegue. Es el único agente que realiza operaciones de Git y GitHub. |
| `revisor` | Revisión independiente y pruebas, sin editar código. |

El coordinador delega una tarea cada vez cuando intervienen archivos compartidos. Los agentes especialistas entregan informes y no ejecutan por su cuenta acciones de Git o GitHub.

## Flujo de trabajo con Git y GitHub

- `main` conserva las versiones estables.
- `dev` es la rama de desarrollo habitual y parte de `main`.
- Los commits se redactan en español, son pequeños y están vinculados a las tareas del backlog.
- Las mejoras se integran mediante Pull Requests de `dev` a `main`, tras revisión y comprobaciones.
- GitHub Pages se publicará desde `main` mediante GitHub Actions cuando la aplicación y el flujo de despliegue estén preparados y aprobados.
- No se publica información real, GTFS ni credenciales sin las comprobaciones de licencia, seguridad y atribución correspondientes.

## Estado actual

El repositorio se encuentra en fase de **preparación**. Se están documentando el alcance y las decisiones iniciales y preparando el control de versiones; **no hay una aplicación implementada, dependencias instaladas, issues creados ni flujos de despliegue activos**.

## Enlaces útiles

- [OpenCode](https://opencode.ai/docs/)
- [GitHub CLI](https://cli.github.com/manual/)
- [React](https://react.dev/)
- [Vite](https://vite.dev/guide/)
- [Bootstrap](https://getbootstrap.com/)
- [Leaflet](https://leafletjs.com/)
- [OpenStreetMap](https://www.openstreetmap.org/)
- [Firebase](https://firebase.google.com/docs/)
- [GTFS](https://gtfs.org/documentation/schedule/reference/)
- [Transitland](https://www.transit.land/)
- [TUBASA](https://tubasa.es/)

## Licencia

BadaBus se distribuye bajo la licencia [GNU General Public License v3.0](LICENSE) (GPL-3.0).
