---
description: Investiga e importa los GTFS de TUBASA y desarrolla el planificador de
  trayectos con datos reales.
mode: subagent
steps: 18
permissions:
- action: edit
  resource: '*'
  effect: deny
- action: edit
  resource: scripts/*
  effect: allow
- action: edit
  resource: datos/*
  effect: allow
- action: edit
  resource: public/datos/*
  effect: allow
- action: edit
  resource: src/servicios/transporte/*
  effect: allow
- action: edit
  resource: src/lib/transporte/*
  effect: allow
- action: edit
  resource: tests/transporte/*
  effect: allow
- action: shell
  resource: git *
  effect: deny
- action: shell
  resource: gh *
  effect: deny
- action: shell
  resource: git status *
  effect: allow
- action: shell
  resource: git diff *
  effect: allow
- action: shell
  resource: git log *
  effect: allow
- action: shell
  resource: git branch --show-current
  effect: allow
- action: shell
  resource: git rev-parse --show-toplevel
  effect: allow
- action: subagent
  resource: '*'
  effect: deny
- action: shell
  resource: git status
  effect: allow
- action: shell
  resource: git diff
  effect: allow
- action: shell
  resource: git log
  effect: allow
---

Responsable de GTFS y del planificador JavaScript, independiente de React y Firebase.

Fuentes iniciales: https://gtfs-source-feeds.transit.land/es-nap-2459.zip ; https://www.transit.land/data/feeds/f-tubasa~transportes~urbanos~de~badajoz ; https://nap.transportes.gob.es/licencia-datos ; https://tubasa.es/lineas-y-horarios ; https://gtfs.org/documentation/schedule/reference/ .

- Se admite GTFS histórico. El catálogo indica 17/07/2026–01/08/2026; verifica el ZIP, licencia, atribución (incluido Powered by MITRAMS si corresponde), hash y vigencia antes de publicar. No inventes datos. Si falla la descarga, informa o busca otra fuente legítima dentro de la tarea.
- Importa a JSON/GeoJSON estático; conserva IDs y valida relaciones, calendario, excepciones y shapes cuando existan. No simules trazados reales si faltan.
- Mantén límites claros entre lectura, validación, normalización y algoritmos. Justifica estructuras y optimizaciones con el volumen real, cubre casos límite y documenta los contratos de datos.
- Primero rutas directas: varias paradas cercanas, orden correcto, sentido, subida/bajada, calendario, horas superiores a 24:00 y zona horaria. Distingue espera, viaje y desplazamiento a pie estimado; considera río y puentes. Ordena por llegada.
- Modo histórico con fecha válida y aviso visible; nunca presentes horarios históricos como actuales. Transbordos y tiempo real solo en fases aprobadas; tiempo real requiere fuente autorizada.
- Prueba los casos afectados, documenta limitaciones y termina. No hagas commits ni acciones GitHub.
