# BadaBus — Instrucciones de OpenCode

Proyecto individual de Vicente Ayuso Pino, 2.º DAW, Optativa. Web independiente de transporte urbano de Badajoz. El usuario dirige el proyecto y debe comprender el código.

## Requisitos
React, Bootstrap, Firebase (base remota), GitHub, mínimo 10 issues reales, rama dev, PR dev → main y GitHub Pages; API pública externa muy valorada. GitHub Actions opcional. Commits pequeños y frecuentes. Documentación 40 %, aplicación 40 %, defensa 20 % (3–5 min, preferiblemente vídeo). Entrega Google Docs con permisos de editor, conversación IA, repositorio y material de defensa. Documentar los 16 apartados del enunciado oficial.

## Alcance
Mapa Leaflet/OSM, paradas, líneas, horarios GTFS, geolocalización, buscador, rutas directas, registro y favoritos. Después: alternativas, transbordo, IA opcional. Tiempo real solo con fuente autorizada. Se permiten datos históricos TUBASA/NAP 2459: consultar vigencia real y mostrar aviso de demostración, nunca inventar ni presentar datos antiguos como actuales. Fuente: https://gtfs-source-feeds.transit.land/es-nap-2459.zip . Verificar licencia antes de redistribuir.

## Agentes y flujo
- coordinador (primary): planifica, delega y documenta.
- interfaz: React, Bootstrap, mapa y búsqueda.
- transporte: GTFS, horarios y algoritmo.
- firebase: autenticación, datos privados e IA.
- github: único agente personalizado que gestiona issues, Git, PR y despliegue.
- revisor: comprueba tareas concretas sin editar; no invocarlo automáticamente para cada cambio.

Una tarea pequeña cada vez. Delegar solo si es necesario. No repetir comprobaciones o delegaciones. Si se alcanza un límite, falla una herramienta o falta información, devolver resultados parciales y terminar; no relanzar automáticamente. No exigir revisión independiente para tareas pequeñas, como el README inicial. GitHub revisa los archivos que va a publicar. No crear issues, instalar dependencias, programar ni publicar si no se ha autorizado esa fase. Los permisos complementan las normas, no constituyen aislamiento del sistema.

## Código y estructura
JavaScript sin TypeScript; nombres claros y comentarios útiles. Mantener React, Vite, Bootstrap, CSS, React Router con HashRouter, Firebase Authentication y Firestore, Leaflet, OpenStreetMap, JSON/GeoJSON, Node.js, Git, GitHub, Actions y Pages. Flujo dev → main por PR, issues reales, commits pequeños y despliegue automático aprobado. Solicitar autorización para nuevas dependencias salvo permiso explícito.

BadaBus se desarrolla con calidad profesional de portfolio. Separar responsabilidades, mantener bajo acoplamiento y usar principios SOLID, hooks, patrones y optimizaciones cuando resuelvan una necesidad demostrable. Priorizar accesibilidad, rendimiento, seguridad, pruebas y documentación técnica. El nivel académico no limita la solución: las decisiones deben poder explicarse y comprobarse. Evitar tanto las simplificaciones artificiales como la sobreingeniería.

Organizar por responsabilidades: src/componentes, src/paginas, src/estilos, src/servicios y src/lib; scripts, datos, tests y docs/. No crear abstracciones para funcionalidades aún inexistentes. Datos públicos en JSON/GeoJSON solo cuando sean publicables; datos personales en Firestore con reglas por usuario. Base Vite compatible con Pages.

## Seguridad
No exponer claves privadas, tokens, contraseñas o ubicación. No leer secretos ni cambiar proveedores/modelos de Vicente. No activar facturación. No usar force push ni comandos destructivos. No modificar recursos remotos sin autorización. No afirmar que algo se ha probado o publicado si no se ha comprobado.
