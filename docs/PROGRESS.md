# PROGRESS — Corrección V2 (rama develop)

Encargo de Oscar vía NEXUS (10 dic 2026, 6:02 pm Bogotá). Fuente de verdad de los datos: producción (`main`, https://lalocurabar.com.co).
Despliegue: Cloudflare Pages, proyecto `la-locura-bar` (Git integration). Producción = `main`. Vista previa de develop: https://develop.la-locura-bar.pages.dev (Cloudflare añade `x-robots-tag: noindex`).
Reglas: sin merge ni push a `main`, sin deploy a producción, sin tocar DNS, sin force-push, sin imágenes IA.

## Hecho (commits en develop)
1. `fix: restaurar datos de producción…` — FAQ con las 8 preguntas y respuestas de producción (horario real, «¿Dónde queda?» y «¿Qué tipo de ambiente?» recuperadas); «bolirana» (no «bolirrana») y «Redd's» (no «Reeds»); horario en Ubicación (Ma–Mi 6 PM–2 AM, Ju–Sá 6 PM–4 AM, Do hasta 10 PM, lunes cerrado); indicador «EN VIVO · ABIERTO HOY»; JSON-LD con `openingHours`, `openingHoursSpecification`, `priceRange` y geo 4.1264921,-73.628148; anclas del JSON-LD y llms(-full).txt a ids V2 (#carta, #calculadora, #reservas, #preguntas, #ubicacion); `<title>` sin la marca repetida; enlace «Saltar al contenido»; mapa = embed real de Google Maps sin API key con el pin real.
2. `feat: fotos y video reales de Cloudinary…` — hero, experiencias, reservas y calculadora usan img1–img5 / póster de vid1 (cloud dca8ngh11, mismos public IDs que producción); nueva sección Galería (#galeria) con las 5 fotos + video en lightbox y cifras +8 / 6 / 2024; las 6 actividades de producción en Experiencias; og:image JPG 1200×630 (125 KB) recortado de img5.
3. `fix(calculadora)…` — pestañas sin `truncate` (2 columnas hasta 1280 px), subrayado rosa debajo de «EL PARCHE?», foto real de fondo, se quitan el vaso y la botella de los mockups; corona de Esencia ya no tapa «NO» a 1060 px.
4. `fix(reservas)…` — mensaje de WhatsApp igual a producción, 1 a 10 personas (+ «10+»), horas 6 PM a 12 AM, pantalla de éxito «¡Listo!» con «Hacer otra reserva».
5. `perf: borrar PNG/WebP sin uso…` — build de 29 MB a 4,9 MB.
6. `fix(a11y)…` — aria-label del enlace de ayuda de la FAQ coherente con el texto visible; este PROGRESS.md.
7. `perf(hero)…` — la foto real del hero (img1) se sirve desde el propio dominio en WebP (480–1920 px) para bajar el LCP móvil.

## Segunda ronda (10 dic 2026, pedida por NEXUS tras verificar 408b491)
- **Rendimiento:** fuentes autoalojadas en `public/fonts/*.woff2` (subset latino/español: Anton 8 KB, Manrope 400–800 ≈12 KB c/u, Caveat solo «BAR» 3 KB), `font-display: swap`, precarga de Anton y Manrope 400, y fuentes de respaldo con métricas ajustadas («Anton Fallback» size-adjust 69,4 % / ascent 169,6 % / descent 47,4 %; «Manrope Fallback» 102,1 % / 104,4 % / 29,4 %). Causa real del LCP simulado alto: las imágenes SVG de las tarjetas de escritorio de Experiencias (`<image href>` no admite `loading=lazy`) se descargaban en móvil aunque estaban ocultas (~260 KB antes del LCP); ahora el `href` se asigna por JS solo a partir de 1024 px. Medición local simulada: de 89 (LCP 3,7 s) a 98 (LCP 2,4 s).
- **Peso:** main compila a 3.557.492 bytes **solo con `PUBLIC_CLOUDINARY_CLOUD_NAME=dca8ngh11`** (sin esa variable la build de main falla en `.prerender`; en Cloudflare está configurada). Develop: 5.224.386 → 1.940.423 bytes. Se borraron: favicon.svg (1,5 MB), og-default.jpg (0,9 MB), logo-transparent.png (0,5 MB), 3 fuentes sin uso y los .woff de fontsource; `config.defaultOgImage` ahora apunta al og JPG nuevo.
- **Carta:** pestañas en cuadrícula 2×2 hasta 1023 px y en fila desde 1024 px; se revisaron 360, 390, 600 y 820 px (ninguna queda fuera de pantalla).
- **WhatsApp flotante:** más pequeño en celular (44 px) y oculto en celular mientras están a la vista Carta, Calculadora y Reservas (esas secciones tienen sus propios botones de WhatsApp).
- **Video del lightbox:** 9:16 ocupa `100dvh − 88 px` (CSS añadido a `public/css/glightbox.min.css`).
- **Reservas:** «1 persona» / «N personas» en selector, mensaje de WhatsApp y pantalla de éxito; los lunes no se pueden elegir (tachados, `aria-disabled`, aviso en el calendario y validación); 1 a 10 + «10+»; `#reservas` con `z-20` porque la lista de horas quedaba tapada por la sección siguiente.
- **JSON-LD:** Menu con sección «Otras bebidas» (agua $3.000, Gatorade $5.000). Meta description idéntica a la de producción.

## Tercera ronda (10 dic 2026, pedida por NEXUS tras verificar 50f0f6f)
- **Botón flotante de WhatsApp:** se oculta también en escritorio (se quitó el límite `max-md`) sobre Carta, Calculadora y Reservas, y ahora también sobre Experiencias (actividades) y Ubicación, en todos los anchos. Comprobado a 360, 390, 1280 y 1440: `data-suppressed=true` y opacidad 0 en esas secciones.
- **Calendario de Reservas:** al abrir, si no cabe debajo del campo pero sí encima, abre hacia arriba; si no cabe entero en ninguno de los dos lados, desplaza la página para que se vea completo. Se recalcula al cambiar el tamaño de la ventana. Comprobado a 1280×800, 1366×768, 1024×768, 390×844 y 360×740 con el campo en tres posiciones: el calendario y el aviso de los lunes quedan dentro de la pantalla.
- og-default.jpg: sin cambios (queda como está).

## Cuarta ronda (11 dic 2026, aprobada por Oscar vía NEXUS sobre d0e0395)
- **Medición de clics:** `data-event` + `data-event-location` en el botón flotante, la FAQ, la Ubicación y la 404 (`whatsapp_consulta`), el botón de la calculadora (`whatsapp_calculadora`, con `data-event-param-total-estimado` actualizado con el total real), el mapa y los botones Google Maps/Waze (`maps_como_llegar`), los `tel:` (`phone_click`) y las redes del footer (`social_click`). `Analytics.astro` sigue empujando `conversion_click` (mismo formato que producción, `cta_type` = data-event) y ahora añade los `data-event-param-*` (p. ej. `total_estimado`). Reservas empuja `reserve_submit` y `whatsapp_reserva` con `personas`, `dia_semana` y `hora` antes de abrir WhatsApp (sin el nombre: no se envían datos personales). El header no tiene botón de WhatsApp (solo «Reserva tu mesa» → #reservas), así que no lleva evento.
- **Mapa:** sin iframe. Imagen propia `/images/mapa-la-locura-bar.webp` (1000×750, ~31 KB) dibujada con las calles reales de OpenStreetMap (API oficial de OSM, datos ODbL) y atribución «© OpenStreetMap contributors»; pin en 4.1264921,-73.628148 sobre la Carrera 30A. Script en `/workspace/la-locura-bar-fix-work/map/render.py` (fuera del repo). Clic → https://maps.app.goo.gl/cALLfS7GvzKurkEx7. Botón Waze nuevo.
- **SEO local:** title de producción «Bar con bolirana, baile y fútbol en Villavicencio | La Locura Bar»; H1 con línea «Bar con bolirana en Villavicencio»; H2 con contexto local en texto solo para lectores de pantalla (`sr-only`), para no cambiar el diseño. NAP visible con `tel:+573180429823` en Ubicación y footer. Dirección unificada «Cra. 30A #10B-81, Barrio Embudo, Villavicencio, Meta» (también `streetAddress` del JSON-LD). JSON-LD: cid de Google Maps en `sameAs`, sin `BreadcrumbList`, sin `aggregateRating`. llms.txt y llms-full.txt reescritos en español con el copy V2, las 8 FAQ, el teléfono y fecha 2026-12-11.
- **Salud técnica:** `src/pages/404.astro` (noindex, sin canonical ni JSON-LD, botón al inicio). `/sitemap.xml` → 301 `/sitemap-index.xml` en `public/_redirects`; se quitó del `_headers` la regla que forzaba `application/xml` en `/sitemap.xml` (como no existía el archivo, Cloudflare servía la home como XML). Favicon `type="image/png"`. Borrados 7 componentes sin uso (About, Activities, BillCalculator, Events, MenuOverlay, MenuSection, Reserve) y `vercel.json`. Tarjetas móviles de Experiencias con `srcset` recortado al tamaño real (img2, img3, img5).
- **«Balde y torres»:** no existe en `main` (allí «para compartir» son Águila Litro, Club Colombia 850 ml, Poker Litro y Costeña 750 ml). Se cambió el subtítulo de la pestaña a «Litros y botellas grandes».

## Lanzamiento a producción (11 dic 2026, OK explícito de Oscar vía NEXUS a la 1:06 pm Bogotá)
- `main` pasó de 405e983 a **d475ab4** por fast-forward (`git push origin d475ab4:main`). Sin force-push, sin borrar ramas, sin tocar DNS.
- Deploy de producción en Cloudflare Pages: **0eab0639-023b-4c1b-a3d5-337237b276b7**, terminado a las 1:08:16 pm Bogotá (18:08:16 UTC).
- Verificado en vivo en https://lalocurabar.com.co:
  - `/` 200, `text/html; charset=utf-8`, sin `X-Robots-Tag`; meta robots `index, follow, max-image-preview:large`.
  - `/esta-ruta-no-existe-404/` → 404 real (página «Página no encontrada», noindex).
  - `/sitemap.xml` → 301 → `/sitemap-index.xml` (200); `/sitemap-0.xml` 200.
  - `/llms.txt` y `/llms-full.txt` 200, en español, con la frase de desambiguación y «Última actualización: 2026-12-11».
  - `og:image` = `https://lalocurabar.com.co/images/og/og-la-locura-bar.jpg` → 200 `image/jpeg` (124.956 bytes). `/og-la-locura-bar.jpg` → 404. El antiguo `/og-default.jpg` → 404.
  - Mapa `/images/mapa-la-locura-bar.webp` 200 (30.802 bytes); 0 iframes de mapa en el DOM (el único `<iframe>` del HTML es el `<noscript>` de GTM); botón Waze; 2 enlaces `tel:+573180429823`; 12 `data-event`.
  - Lighthouse móvil: 92 / 92 / 92 (LCP 3,0 · 3,0 · 3,1 s) y una 4.ª pasada 98 (LCP 2,1 s). Accessibility 100, Best Practices 100, SEO 100. Las pasadas de 92 coinciden con carga alta del equipo de pruebas; el retraso de render del LCP fue 2,18 s frente a 0,19 s en la 4.ª.
- Capturas: `/workspace/la-locura-bar-review/v2-prod/`.

## Alias #reserve → #reservas (11 dic 2026, autorizado por Oscar vía NEXUS a las 3:40 pm Bogotá)
- Script ligero en `Layout.astro`: si la URL llega con `#reserve` (ancla de la V1 indexada por Google) al cargar, salta a `#reservas` en `load`; si `location.hash` cambia a `#reserve`, se desplaza con scroll suave. Usa `scrollIntoView` sobre `#reservas`, así respeta su `scroll-margin-top` (5rem), y luego deja la URL en `#reservas` con `history.replaceState` (sin entrada nueva en el historial).
- Probado en local con Playwright a 1280 y 390: `#reservas`, carga con `#reserve` y `hashchange` a `#reserve` dejan `#reservas` a 80 px del borde superior, igual en los tres casos; CLS 0; sin errores de consola.
- Barrio descartado por Oscar (cercanía): no aparece en ningún archivo del repo ni en producción (HTML, llms.txt, llms-full.txt). No hubo que cambiar nada.

## Tracking del formulario de reservas (12 dic 2026, autorizado por Oscar vía NEXUS a las 2:42 pm Bogotá)
- `main` había avanzado: Oscar fusionó el PR #27 (Scrolltide y horario de 7 días, 0c608d5, 11 dic 10:56 pm Bogotá) sin pasar por `develop`. Se integró `main` en `develop` con un merge (28f4ce4) antes de este ajuste, para no perder ese trabajo.
- Reservas: el submit empujaba `reserve_submit` y `whatsapp_reserva`, que GTM no escucha. Ahora empuja un solo objeto `{ event: 'conversion_click', cta_type: 'whatsapp_reserva', cta_location: 'reservas_formulario', cta_label: 'Solicitar por WhatsApp', destination_url: 'https://wa.me/573180429823', personas, dia_semana, hora }`. Se quitaron los dos eventos anteriores.
- `destination_url` va sin los parámetros del enlace porque el texto de WhatsApp incluye el nombre del cliente (dato personal). Si Marketing lo necesita completo, hay que decidirlo.
- Auditoría: el botón de Waze ya tenía `data-event="maps_como_llegar"` y `data-event-location="ubicacion_boton_waze"`, y en vivo empuja `conversion_click`. Todos los enlaces de WhatsApp (calculadora, FAQ, ubicación, FAB, 404) tienen `data-event`. El único control de WhatsApp sin `data-event` es el botón de envío de Reservas, que es un `<button>` y se mide desde el script del formulario (solo cuando la validación pasa). No se le puso `data-event` para no contar clics con el formulario incompleto ni duplicar el evento.

## Tres detalles menores (12 dic 2026, aprobado por Oscar vía NEXUS a las 5:33 pm Bogotá)
- Estado previo: `origin/main` y `origin/develop` seguían en c64e5c8; no hubo nada nuevo que integrar.
- **Horario de domingo en Reservas:** el selector ofrecía 6 PM a 12 AM todos los días. Según el horario del sitio (PR #27: lunes a miércoles 6 PM–2 AM, jueves a sábado 6 PM–4 AM, domingo 6 PM–10 PM), solo el domingo quedaba fuera de rango. Ahora, si la fecha es domingo, se ocultan 11 PM y 12 AM (también se saltan con el teclado). Si ya había 11 PM o 12 AM elegida y se cambia a domingo, se limpia la hora y aparece el aviso «Los domingos cerramos a las 10 PM, así que la hora 11 PM no está disponible. Elige otra hora.»; en domingo se muestra «Los domingos atendemos de 6:00 PM a 10:00 PM.». Al enviar también se valida la hora contra el día.
- **Menú activo al hacer scroll:** la causa era que el scroll-spy de `scroll-engine.ts` (PR #27) recorría los enlaces en el orden del menú, donde FAQ va después de Ubicación, y Reservas no está en el menú. Ahora recorre todas las secciones en el orden de la página: inicio/esencia/galería → INICIO, experiencias, carta, calculadora, reservas → ningún enlace activo (no tiene ítem en el menú), preguntas → FAQ, ubicación y footer → UBICACIÓN. La línea de lectura queda justo bajo el header (máx. entre 96 px y 30 % del alto) y al llegar al fondo se marca UBICACIÓN.
- **`whatsapp_calculadora`:** `destination_url` se envía como `https://wa.me/573180429823`, sin `?text=`. El `href` real conserva el texto prellenado y `total_estimado` sigue igual.

## Pendiente
- OK de Oscar recibido y lanzamiento hecho el 11 dic 2026 (ver «Lanzamiento a producción»).
- Ajustes de espaciado finos según revisión visual de Oscar.

## Decisiones
- Title: si ya contiene «La Locura Bar», SEOHead no vuelve a añadir la marca.
- «ABIERTO HOY»: texto de producción; los lunes (hora de Bogotá) cambia a «HOY LUNES CERRADO · ABRIMOS EL MARTES 6 PM».
- Precios: agua $3.000 y Gatorade $5.000 se quedan (confirmado por Oscar).
- Se conservan favicon.svg (1,5 MB), og-default.jpg y logo-transparent.png porque están igual en producción.
- Mensaje de reserva idéntico al de producción (incluye «1 personas» cuando es 1, como producción).

- Hero: copia local en WebP de img1_wfnleb (misma foto real de Cloudinary) porque desde Cloudinary el LCP móvil quedaba en 3,7–4,3 s; el resto de fotos y el video siguen saliendo de Cloudinary.

## Dudas para Oscar
- Producción muestra el teléfono +57 318 042 9823 como texto (3 veces) pero sin enlace `tel:`; en develop ahora es clicable. Es el mismo número que el WhatsApp.
- H2: el contexto local va en `sr-only`. Si Oscar lo prefiere visible, se puede pasar a los antetítulos (eyebrows).
- (Pendiente de Oscar, NO tocado) botellitas ilustradas de la calculadora y foto de la bolirana.
- Se borró `og-default.jpg`: si alguien tiene guardada la URL antigua de la imagen social de producción, tras el merge dejaría de existir (el og:image nuevo es `/images/og/og-la-locura-bar.jpg`).
- No hay foto real de la mesa de bolirana: la tarjeta «La revancha se juega aquí» usa la foto de la entrada de noche (img2). ¿Hay foto real de la bolirana?
- «Vení al parche» está en producción (tarjeta del hero de main), no en develop; en develop no hay voseo. Si se corrige producción, sería «Ven al parche».
- Reservas: producción ofrecía 1–8, 10 y «10+» (faltaba 9). Se dejó 1–10 + «10+».
- Las botellitas ilustradas de la calculadora (images/v2/bottles) vienen del mockup; las fotos de producto son las de producción.
