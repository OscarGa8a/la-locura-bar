# PROGRESS — Corrección V2 (rama develop)

Encargo de Oscar vía NEXUS (10 dic 2026, 6:02 pm Bogotá). Fuente de verdad de datos: producción (`main`, https://lalocurabar.com.co).
Despliegue: Cloudflare Pages, proyecto `la-locura-bar` (Git integration). Vista previa de develop: https://develop.la-locura-bar.pages.dev (noindex).
Reglas: sin merge/push a `main`, sin deploy a producción, sin tocar DNS, sin imágenes IA.

## Hecho
- (commit 1) Datos de producción: FAQ con las 8 preguntas de producción (horario real incluido), «bolirana», «Redd's», horario en Ubicación, indicador «EN VIVO · ABIERTO HOY» (lunes muestra cerrado), JSON-LD con `openingHours`, `openingHoursSpecification` y `priceRange`, geo 4.1264921,-73.628148, anclas JSON-LD/llms.txt a los ids V2 (#carta, #reservas, #ubicacion, #calculadora, #preguntas), title sin marca duplicada, enlace «Saltar al contenido», mapa con embed real de Google Maps (sin API key).

## Pendiente
- Ver secciones siguientes (se actualiza en cada commit).

## Decisiones
- Title: si el título ya contiene «La Locura Bar», SEOHead no vuelve a añadir la marca.
- «ABIERTO HOY»: texto de producción; como los lunes el bar cierra, un script con la hora de Bogotá cambia el texto ese día.

## Dudas para Oscar
- (se completan abajo)
