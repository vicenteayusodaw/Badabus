# BadaBus

**Aplicación pública:** [vicenteayusodaw.github.io/Badabus/](https://vicenteayusodaw.github.io/Badabus/)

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

## Información al viajero

El menú **Información** permite consultar [Tarifas y Recomendaciones](docs/informacion-viajeros.md) sin iniciar sesión:

- `#/tarifas`: billetes, bonos, abonos y recargas, con vigencia calculada según la fecha de `Europe/Madrid`. Los importes y la fecha se mantienen en `src/datos/tarifas.json`, independientemente del GTFS.
- `#/recomendaciones`: siete apartados desplegables basados en las indicaciones publicadas por TUBASA, con la referencia a la ordenanza y el enlace oficial.

## Mapa y paradas

**Mapa** (`/#/mapa`) abre una vista de Badajoz con Leaflet y OpenStreetMap. Con `npm run dev`, si el catálogo local está generado, se muestran las paradas históricas de TUBASA con servicio documentado. Al seleccionar una se puede consultar el detalle en un panel lateral o inferior. Ejecuta `npm run importar:gtfs` con el ZIP local para incorporar al catálogo los rótulos, descripciones y datos de accesibilidad de la fase 4.3. La compilación de producción incluye el mapa base; la capa privada queda en local mientras se resuelve la [issue #5](https://github.com/vicenteayusodaw/Badabus/issues/5). Consulta [cómo funciona el mapa](docs/mapa-interactivo.md) y el [informe de auditoría](docs/auditoria-tecnica.md).

En local, **Líneas** permite buscar por código o nombre, consultar las variantes y sus paradas en orden, y abrir el mapa con una línea filtrada. También puedes buscar y aplicar el filtro directamente desde **Mapa**. La selección queda en `?linea=` dentro de la ruta del `HashRouter`. Véase [selector y ficha de líneas](docs/mapa-interactivo.md#selector-y-ficha-de-líneas-fase-44).

## Funcionalidades previstas

Las siguientes funcionalidades están **previstas y pendientes de implementación**; todavía no forman parte de una aplicación funcional:

- **Prevista:** visualización de geometrías de recorridos y publicación de los datos de transporte cuando se autorice.
- **Prevista:** consulta de horarios y calendario del GTFS histórico.
- **Prevista:** geolocalización del usuario.
- **Prevista:** búsqueda de lugares y direcciones.
- **Prevista:** planificador de ruta directa entre dos ubicaciones.
- **Mejora posterior prevista:** alternativas y dibujo de ruta.
- **Mejora posterior prevista:** un transbordo y rutas peatonales más precisas.
- **Prevista:** registro e inicio de sesión de usuarios.
- **Prevista:** favoritos y reglas personalizadas.
- **Prevista:** adaptar las futuras pantallas de transporte a distintos dispositivos.
- **Mejora posterior prevista:** asistente conversacional.

La información temporal se basará en el dataset histórico identificado, con avisos visibles en el mapa, los horarios, los resultados y cualquier asistente. No se publicarán ni se presentarán datos históricos como información actual.

## Tecnologías previstas

- **React y JavaScript:** interfaz SPA con React Router y `HashRouter`.
- **Vite:** entorno de desarrollo y compilación.
- **Bootstrap:** base visual y componentes responsivos.
- **Leaflet/OpenStreetMap:** mapa interactivo y capas geográficas.
- **JSON/GeoJSON:** catálogo público de transporte cuando se confirme su redistribución.
- **Firebase:** Firebase Authentication para las cuentas y Firestore para favoritos y datos personales, con reglas por usuario.
- **API pública externa:** servicio previsto para buscar lugares y geocodificar direcciones, siempre dentro de los límites de uso de su API pública.
- **GitHub/GitHub Pages:** control de versiones, issues, Pull Requests, CI/CD y publicación del sitio.

## Fuentes de transporte

Vicente descargó la copia oficial de [TUBASA en el NAP (conjunto 1710, fichero 2459)](https://nap.transportes.gob.es/ConjuntoDato/Detail/1710), actualizada el **21/07/2026**. El ZIP local confirma el periodo de servicio del **17/07/2026 al 01/08/2026**. La [validación](docs/validacion-gtfs.md) documenta 400 viajes que deben excluirse y las comprobaciones del resto.

El ZIP y sus derivados se mantienen fuera del repositorio hasta confirmar las condiciones de redistribución de esta copia histórica. Se conservarán la procedencia, la fecha de actualización, el hash, la licencia y las transformaciones. El aviso previsto para mapa, horarios, resultados y cualquier asistente es:

> Proyecto académico independiente. Los datos de transporte corresponden al periodo del 17 de julio al 1 de agosto de 2026 y se utilizan con fines demostrativos. Consulta TUBASA para obtener información actualizada.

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
- GitHub Actions comprueba los Pull Requests hacia `main`. El despliegue de GitHub Pages solo se realiza desde `main`.
- No se publica información real, GTFS ni credenciales sin las comprobaciones de licencia, seguridad y atribución correspondientes.

## Estado actual

La versión de GitHub Pages incluye Inicio y las pantallas públicas de Tarifas y Recomendaciones; allí Mapa, Líneas y Favoritos siguen siendo páginas provisionales. En `dev` están aprobados el mapa base y la capa local de paradas. El [importador GTFS](docs/importacion-gtfs.md) genera y valida el catálogo histórico en local. La redistribución sigue pendiente.

### Importar y probar el GTFS en local

- `npm run importar:gtfs`: genera el catálogo local a partir del ZIP oficial en `datos/`; requiere `tar` con soporte ZIP.
- `npm test`: ejecuta las pruebas de vigencia, importación sintética, proyección de paradas, acceso local y compilación pública. No necesita el ZIP.
- `npm run test:gtfs-local`: valida la copia oficial local y comprueba los recuentos y la reproducibilidad.

El [manual de importación](docs/importacion-gtfs.md) detalla los archivos, sus tamaños y las restricciones de publicación.

### Despliegue en GitHub Pages

El [workflow de Pages](.github/workflows/pages.yml) usa Node.js 24, ejecuta `npm ci`, las pruebas unitarias y `npm run build`. Las pruebas que dependen del ZIP se omiten cuando la copia local no está disponible. Solo se sube `dist/`; antes se comprueba que no contenga el GTFS ni su catálogo histórico.

En **Settings → Pages**, el origen debe ser **GitHub Actions**. Un merge en `main` activa el despliegue; también se puede volver a publicar desde **Actions → GitHub Pages → Run workflow**, seleccionando `main`. Las rutas de Vite son relativas y `HashRouter` conserva el acceso directo a `#/tarifas` y `#/recomendaciones` bajo la ruta del repositorio.

En el [primer despliegue verificado](https://github.com/vicenteayusodaw/Badabus/actions/runs/52351565200) se comprobó que la web y sus recursos estáticos se sirven correctamente y que las rutas de [Tarifas](https://vicenteayusodaw.github.io/Badabus/#/tarifas) y [Recomendaciones](https://vicenteayusodaw.github.io/Badabus/#/recomendaciones) conservan la página al recargar.

## Plan por fases

| Fase | Trabajo |
| --- | --- |
| 1 — completada | Aprobar y adaptar el modelo, validar el ZIP, revisar la reutilización y documentar el catálogo. La comprobación de permisos de publicación sigue abierta. |
| 2 — completada | Importador en Node.js, catálogo JSON/GeoJSON local, informe de exclusiones y pruebas automatizadas. |
| 3 — publicada | [Tarifas y Recomendaciones](docs/informacion-viajeros.md), menú Información y pruebas de vigencia y navegación. |
| 4.1 — aprobada en local | Mapa base de Badajoz con Leaflet y OpenStreetMap. |
| 4.2 — aprobada para uso local | Capa de paradas históricas con agrupaciones y ficha breve. |
| 4.3 — aprobada para uso local | Detalle adaptable de parada: líneas, variantes, rótulos y accesibilidad histórica. |
| 4.4 — aprobada para uso local | Selector de líneas, filtro cartográfico y ficha con variantes y paradas en orden. |
| Siguientes | Capas de transporte cuando corresponda. |
| 5 | Implementar la consulta de líneas y horarios y el planificador de rutas directas. |
| Posteriores | Firebase, registro y favoritos; geolocalización, buscador y las mejoras ya previstas, cuando se aprueben. |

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
