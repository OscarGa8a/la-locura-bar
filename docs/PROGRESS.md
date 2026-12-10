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

## Pendiente
- OK de Oscar para llevar develop a main (no hecho: requiere aprobación explícita).
- Ajustes de espaciado finos según revisión visual de Oscar.

## Decisiones
- Title: si ya contiene «La Locura Bar», SEOHead no vuelve a añadir la marca.
- «ABIERTO HOY»: texto de producción; los lunes (hora de Bogotá) cambia a «HOY LUNES CERRADO · ABRIMOS EL MARTES 6 PM».
- Precios: agua $3.000 y Gatorade $5.000 se quedan (confirmado por Oscar).
- Se conservan favicon.svg (1,5 MB), og-default.jpg y logo-transparent.png porque están igual en producción.
- Mensaje de reserva idéntico al de producción (incluye «1 personas» cuando es 1, como producción).

- Hero: copia local en WebP de img1_wfnleb (misma foto real de Cloudinary) porque desde Cloudinary el LCP móvil quedaba en 3,7–4,3 s; el resto de fotos y el video siguen saliendo de Cloudinary.

## Dudas para Oscar
- No hay foto real de la mesa de bolirana: la tarjeta «La revancha se juega aquí» usa la foto de la entrada de noche (img2). ¿Hay foto real de la bolirana?
- «Vení al parche» está en producción (tarjeta del hero de main), no en develop; en develop no hay voseo. Si se corrige producción, sería «Ven al parche».
- Reservas: producción ofrecía 1–8, 10 y «10+» (faltaba 9). Se dejó 1–10 + «10+».
- Las botellitas ilustradas de la calculadora (images/v2/bottles) vienen del mockup; las fotos de producto son las de producción.
