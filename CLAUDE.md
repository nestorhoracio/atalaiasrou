# Atalaias Rou — Contexto para Claude Code

Sitio web de Atalaias Rou / IMTF Uruguay y Brasil. Portal que agrupa la transmisión en vivo de radios evangélicas/gospel, más subsitios institucionales de IMTF Uruguay (español) e IMTF Brasil (portugués). A diferencia de otros proyectos del mismo desarrollador, **este sitio NO incluye asistente de IA**.

## Modo de trabajo

- Claude Code propone; NH revisa y aprueba antes de aplicar. Diffs chicos y explicados por
  sobre reescrituras grandes. Si una tarea toca muchos archivos, plantear el plan y esperar OK.
- Español rioplatense en contenido y documentación. Nombres de archivo en minúsculas, con
  guiones, sin acentos.
- Las decisiones de negocio o de cliente se preguntan, no se deducen.
- Lo que está en "No tocar sin avisar" es intencional aunque parezca un error.

### Arranque de sesión

1. Leer ROADMAP.md → Estado actual y Próximo.
2. Leer las secciones Gotchas y No tocar sin avisar de este archivo.
3. `git status` y `git log --oneline -5`.
4. Decir en una frase dónde está el proyecto y qué se propone hacer. Esperar confirmación
   antes de escribir código.

Si el ROADMAP contradice el código, **gana el código**: avisar la discrepancia y corregir el
ROADMAP en el cierre.

### Cierre de sesión

1. ROADMAP.md: actualizar Estado actual, agregar entrada fechada en Hecho
   (`### AAAA-MM-DD — Título corto`), mover lo resuelto fuera de En curso / Próximo.
2. Gotcha nuevo descubierto → agregarlo acá con su evidencia (síntoma → causa → cómo se
   confirmó → patrón correcto → fecha).
3. Cambió cómo funciona algo → actualizar la sección correspondiente del README.
4. Lo que quedó a medias va a En curso, con qué falta exactamente.
5. Proponer el mensaje de commit. No commitear sin OK.

### Higiene de la documentación

El ROADMAP es un changelog resumido, no una bitácora: el detalle de *cómo funciona* migra al
README y en el ROADMAP queda el titular. Al pasar de ~150 líneas de changelog, condensar los
meses viejos en un párrafo y conservar completo el último trimestre.

## Stack

- **Astro 7** (SSG puro, `output` estático — sin adapter). La **única** pieza de servidor son las 2 Edge Functions del contador de reproducciones (`netlify/edge-functions/`, desde 2026-10-01), independientes de Astro: no hace falta adapter ni cambiar `output` por ellas
- Sin framework de UI (no React/Vue/Svelte), sin Tailwind — CSS vanilla con custom properties para theming (`src/styles/global.css`)
- **Content Collections** (Content Layer API de Astro, `loader: glob(...)`) para noticias — primer proyecto de este desarrollador que las usa. El archivo de configuración vive en `src/content.config.ts` (⚠️ no en `src/content/config.ts` — Astro 7 movió esa ubicación; ponerlo en el lugar viejo tira `LegacyContentConfigError`)
- **Netlify**: hosting estático + Edge Functions + Netlify Blobs (`@netlify/blobs`) solo para el contador. Se eligieron Edge Functions y no Netlify Functions comunes porque la cuenta (plan Free heredado) tiene 1.000.000 de invocaciones de Edge por mes, separadas de las 125.000 de Functions que usan los chats de los otros sitios del desarrollador (mimosos, Santa Isabel, 252plaza, empaquecentro)
- Tipografía **Montserrat** (títulos) + **Lora** (cuerpo), autohospedadas con `@fontsource-variable/montserrat` y `@fontsource/lora`, importadas en `Layout.astro` — no usar el CDN de Google Fonts (decisión de `DESIGN-SYSTEM.md`: RGPD + latencia). Base `18px` en `html`, cuerpo con `line-height: 1.75`. Montserrat nunca por debajo de 24px (`--fs-lg`/`--fs-xl`/`--fs-2xl`/`--fs-3xl` en `global.css`) — si un elemento de heading necesita verse más chico, no lo dejes en Montserrat sin revisar legibilidad

## Estructura

- `src/pages/index.astro` — home: Hero + grid de 20 radios + reproductor + teasers institucional/UY/BR
- `src/pages/institucional.astro` — contenido institucional general (`QuienesSomos.astro`: presentación/historia/misión/visión/valores/áreas de trabajo/organigrama/fundamento bíblico/lema) + pastores mundiales/nacionales/liderazgo/regionales/locales
- `src/pages/institucional/pastores/[slug].astro` — página propia por cada pastor con biografía real (`getStaticPaths()` filtra `pastores.ts` a los que tienen `biografia`; hoy Hugo y Narci Palma, y Manoel y Shirley — 2026-09-07). Mismo patrón que `/radios/{slug}/`: existe porque la biografía real que manda el cliente es demasiado larga para la tarjeta (`descripcion` de una línea), no para SEO de búsqueda como en el caso de las radios. Link "Leer más" condicional desde `PastorCard.astro` (solo si el pastor tiene `biografia`)
- `src/pages/uruguay/` y `src/pages/brasil/` — subsitios (index + noticias/index + noticias/[slug]), en español y portugués respectivamente
- `src/pages/radios/[slug].astro` — página propia por cada radio (`getStaticPaths()` sobre `radios.ts`, 20 páginas), en español o portugués según `radio.pais`. Existe solo para SEO/indexación individual (ver bullet de JSON-LD más abajo); la reproducción real sigue pasando por la tarjeta de la home — el botón "Escuchar en vivo" de estas páginas linkea a `/#{radio.id}` y ahí el usuario le da play, no hay reproductor propio en la página
- `src/lib/seo.ts` — helpers de JSON-LD compartidos entre páginas: `breadcrumbList()`, `radioStation()`/`radioStationList()` y `person()` (para las páginas de pastor)
- `src/content.config.ts` + `src/content/noticias-uruguay/`, `src/content/noticias-brasil/` — una noticia = un archivo `.md`
- `src/data/` — datos hardcodeados tipados: `radios.ts`, `pastores.ts` (campos opcionales `slug` + `biografia`: solo los pastores con biografía real tienen página propia, ver bullet de `src/pages/institucional/pastores/`), `horarios-uruguay.ts`, `horarios-brasil.ts`, `contenido-uruguay.ts`, `contenido-brasil.ts`, `contenido-institucional.ts` (contenido general de "Proyecto Atalaias Rou", distinto del contenido específico de IMTF Uruguay/Brasil). En `contenido-uruguay.ts`/`contenido-brasil.ts`, `historia` es `string[]` (un párrafo por elemento, no un string único) y conviven con `versiculo: { referencia, texto }` y `lema: string` (texto real desde el 2026-08-08) — `declaracionFe`/`declaracaoDeFe` en cambio sigue siendo un string simple, todavía con copy de ejemplo. `DeclaracionFe.astro` es quien arma el blockquote del versículo y el lema destacado a partir de esos tres campos, mismo patrón visual que `fundamentoBiblico`/`lema` de `contenido-institucional.ts`
- `src/components/layout/` — `Header`/`Footer` (prop `lang: 'es' | 'pt'`, un solo componente para ambos idiomas, no duplicado), `ThemeToggle`, `SubsiteNav`
- `src/components/radios/` — `RadioGrid`, `RadioCard`, `RadioPlayer` (reproductor sticky). El script de `RadioGrid` también maneja el contador de reproducciones de cada tarjeta (consulta cada 30 s y suma cuando el audio arranca)
- `netlify/edge-functions/reproducciones-leer.ts` (`GET /api/reproducciones`, cacheado 30 s en la CDN) y `reproducciones-sumar.ts` (`POST /api/reproducciones/sumar`, con rate limit de Netlify por IP) + `src/lib/reproducciones.ts` (lógica compartida sobre Netlify Blobs, **solo servidor** — nunca importarlo desde un `<script>` de cliente ni desde una página). Cómo funciona, cómo probarlo y cómo resetear los conteos: README, sección "Contador de reproducciones"
- `src/components/subsite/` — `DeclaracionFe`, `Galeria`, `Videos`, `Horarios` (genéricos, reciben `lang` + datos por props)
- `src/components/seo/SEO.astro` — extraído aparte de `Layout.astro` porque hay 3 "sitios" (principal/UY/BR) con metadata y JSON-LD distintos. Prop `extraJsonLd?: Record<string, unknown>[]` para inyectar JSON-LD adicional por página (breadcrumbs, `RadioStation`) sin acoplar el componente a cada caso de uso — cada `<script type="application/ld+json">` sale por separado, no hace falta fusionarlos en un solo bloque
- `AGENTS.md` — guía genérica de Astro generada por el scaffold (no específica del proyecto); la fuente de verdad para trabajar acá es este archivo

## Convenciones y cosas que NO tocar sin avisar

- Namespace de eventos/funciones globales: `atalaias:playing`, `atalaias:paused`, `window.__atalaiasPlayRadio` — no cambiar el prefijo sin actualizar todos los componentes que lo usan (`RadioPlayer.astro`, `RadioGrid.astro`). Además, el contador de `RadioGrid.astro` escucha el evento nativo `playing` del `<audio id="atalaias-audio">` de `RadioPlayer.astro` (no cambiar ese id) y guarda en `localStorage` la clave `atalaias:reproducciones` (última suma por radio, para no contar dos veces en 30 min)
- **Netlify Blobs no tiene incremento atómico, y `onlyIfMatch` tampoco es atómico bajo concurrencia** (gotcha encontrado el 2026-10-01). Síntoma: 4 sumas simultáneas a la misma radio devolvieron 1, 1, 1, 2 y el blob quedó en 2. Causa: el servidor de Blobs no verifica el ETag de forma atómica cuando las escrituras llegan juntas. Cómo se confirmó: en secuencia, `onlyIfNew`/`onlyIfMatch` funcionan bien (`modified: false` con etag viejo), tanto en Edge como en Node y vía API, pero 4 `setJSON(..., { onlyIfMatch })` en paralelo con el mismo etag dieron 1, 2 y 3 éxitos en 3 rondas. Patrón correcto: no confiar en lectura+escritura condicional como contador exacto; `src/lib/reproducciones.ts` reparte los conteos en 8 blobs (cada suma va a uno al azar y la lectura suma todos), lo que reduce mucho las pérdidas pero no las elimina. Si algún día hace falta un conteo exacto, va a hacer falta otro backend con incremento atómico real (ej. Redis `INCR`)
- Edge Functions + Blobs: un deploy **borrador** (`netlify deploy --build` sin `--prod`) usa el **mismo** store de Blobs que producción (`getStore` es por sitio, no por deploy), así que probar ahí suma conteos reales: hay que borrarlos al terminar. El rate limit de `config.rateLimit` tarda unos segundos en empezar a aplicarse (12 requests en ráfaga pasaron, el 429 llegó recién en la siguiente). Los imports relativos de las Edge Functions (y de lo que importan, ej. `src/lib/reproducciones.ts` → `../data/radios.ts`) llevan extensión `.ts` explícita porque corren en Deno
- `RadioPlayer.astro`: al pausar se hace `audio.src = ''` para no seguir bufferizando el stream en vivo — esto dispara un evento `error` espurio del `<audio>`, controlado con la bandera `pausaIntencional`. No borrar esa bandera sin entender por qué está (bug real detectado y corregido el 2026-07-26: sin ella, pausar mostraba "Emisora temporalmente no disponible" en vez de "Pausado")
- `src/data/radios.ts` — `estaDisponible()`/`esHttps()` son el único gate de mixed content; no cargar una URL nueva sin verificar que empieza con `https://`. Algunos proveedores de streaming bloquean con HTTP 403 cualquier `User-Agent` de navegador (hotlink protection) — probarlo con un navegador real, no solo con `curl` sin `-A`, antes de darla por válida
- Fechas de noticias: siempre formatear con `Intl.DateTimeFormat(..., { timeZone: 'UTC' })`. Sin fijar `timeZone: 'UTC'`, una fecha `2026-07-01` del frontmatter se muestra como "30 de junio" en husos horarios negativos (bug real detectado y corregido el 2026-07-26)
- Tema por defecto = **claro/cálido** (crema + dorado + azul) — decisión de branding explícita del cliente ("cálido y cercano"), invierte el default oscuro que usan los demás proyectos de este desarrollador. No cambiar el default sin confirmar
- `[data-theme]` / custom properties en `global.css` — no hardcodear colores nuevos fuera de esas variables. Nombres actuales (adoptados de `DESIGN-SYSTEM.md`, el documento de referencia que se armó con Claude.ai): `--bg`/`--surface`/`--surface-2`/`--border`/`--text`/`--text-soft`/`--text-faint` (neutros), `--accent`/`--accent-fill`/`--accent-dim` (dorado — `--accent-fill` es el dorado de marca, **nunca usarlo como color de texto en tema claro**, da 2.09:1 de contraste; para texto/enlaces/labels usar siempre `--accent`), `--cta`/`--cta-text` (botón principal — en oscuro el CTA pasa a dorado, es intencional), `--secondary`/`--secondary-bright`/`--secondary-dim` (el azul de marca — DESIGN-SYSTEM.md no lo contempla porque no conocía la paleta ya aprobada por el cliente; se mantiene como acento secundario junto al dorado, no reemplazarlo por accent/accent-fill)
- Placeholders de logo, fotos de pastores y fotos/videos de actividades — deben verse claramente como placeholders (siluetas, texto "pendiente"), nunca fotos de stock genéricas — pedido explícito del cliente de usar solo material fotográfico propio. Todos los pastores cargados hoy (mundial, nacional, liderazgo, el regional y los locales de Salto) ya tienen foto real; no queda ningún pastor con placeholder de silueta pendiente — solo sigue pendiente el logo del sitio (ver ROADMAP.md)
- `pastores.ts`: los "pastores nacionales" son del proyecto en general, **no** están divididos por país (Manoel Nunes da Luz y Shirley Rivero da Luz son los pastores nacionales de Proyecto Atalaias Rou, sin `pais` asociado) — confirmado explícitamente por Néstor el 2026-08-01. No reintroducir una división Uruguay/Brasil en ese nivel sin confirmarlo de nuevo
- `.grid-auto` (clase global de `global.css`, usada por radios/pastores/noticias): usa `auto-fit` + un máximo **fijo** (`280px`, no `1fr`) en vez de `auto-fill` + `1fr`. Es a propósito — con `auto-fill` las columnas vacías siguen ocupando espacio y `justify-content: center` no tiene nada para centrar; con `auto-fit` + `1fr` la única tarjeta de una fila incompleta se estira para ocupar todo el ancho libre. Solo la combinación `auto-fit` + máximo fijo centra de verdad una fila incompleta sin deformar la tarjeta, y no cambia el resultado visual de una fila ya completa (bug real detectado y corregido el 2026-08-01 — verificarlo con las coordenadas reales del elemento, no a simple vista, si se vuelve a tocar).
  ⚠️ **Límite real de este truco, encontrado el 2026-08-08**: solo centra cuando **todos** los ítems entran en una sola fila (ej. 1 pastor, 1 noticia). Si un grid tiene más ítems de los que caben en una fila y la última queda incompleta, `auto-fit` NO la centra — las columnas son compartidas por todas las filas (no se recalculan fila por fila), así que el/los ítem(s) sueltos de la última fila quedan pegados a la izquierda. Pasó con el organigrama de Institucional al bajar de 6 a 4 cargos (fila de 3 + fila de 1); se resolvió ahí cambiando `.quienes-somos__organigrama` a `flexbox` (`flex-wrap: wrap; justify-content: center`) en vez de grid — esa es la solución correcta para "última fila incompleta" en un grid de N filas, no `.grid-auto`. Queda pendiente auditar si `RadioGrid.astro`/`PastoresGrid.astro`/los listados de noticias caen en el mismo caso a algún ancho real (ver ROADMAP.md)
- `astro.config.mjs` (`site: '...netlify.app'`) y `netlify.toml` — afectan build/deploy en producción; actualizar `site` en cuanto haya dominio propio. Al actualizarlo, el `<meta name="robots" content="noindex, nofollow">` que hoy se emite en todas las páginas (ver `SEO.astro`, condicional a que el hostname de `Astro.site` contenga `netlify.app`) se apaga solo — no hace falta tocar código para eso
- **Repo**: [github.com/nestorhoracio/atalaiasrou](https://github.com/nestorhoracio/atalaiasrou) (público). **Sitio**: `atalaiasrou.netlify.app`, conectado vía la GitHub App de esta cuenta (`installation_id: 126678153`, el mismo que usan los demás proyectos). Si algún día hay que recrear el sitio de Netlify por API en vez de por la UI, crearlo con ese `installation_id` desde el principio — crear el sitio con un objeto `repo` simple (sin `installation_id`) hace que Netlify intente clonar por SSH con una deploy key propia y el build falla con "Host key verification failed" (pasó el 2026-07-26, se corrigió con un `PATCH /sites/{id}` agregando el `installation_id`)
- Al buscar el stream crudo de una radio nueva: algunas plataformas (ej. `listen2myradio.com`) sirven una página HTML con reproductor embebido en el dominio público, no el audio directo. **No hace falta un navegador real ni su pestaña de red** (corregido 2026-08-01: esa era la hipótesis inicial con las emisoras Sion y SC, resultó innecesaria) — alcanza con traer el HTML crudo (`curl -A "<user-agent de navegador>" <url-de-la-página>`) y buscar un `<div id="urladdress" style="display:none">`: ese div trae la URL `.mp3` cruda en texto plano, y el propio JS del sitio (`audio.jquery.js`, `urlstream=$("#urladdress").html()`) la pasa sin modificar al reproductor, así que es literalmente la URL final. Antes de darla por buena, confirmar que responde audio real (`curl -sI` con esa URL debe dar `Content-Type: audio/mpeg` o, si el status inicial es `ICY 200 OK` en vez de HTTP, es protocolo Shoutcast v1 igual de válido) — un body de 1 byte con `Content-Type: text/html` no es bloqueo ni URL incorrecta, es que la fuente no está transmitiendo en ese momento; hay que confirmarla en un momento en que la radio esté al aire.
- Datos bancarios/de donación del cliente (cuentas BROU, Prex, PayPal, etc., del informe institucional) — **nunca publicarlos en el sitio sin confirmación explícita** del cliente sobre qué quiere visible y en qué formato. El PDF/Excel originales con esos datos no viven en este repo (se sacaron a una carpeta local fuera de Git, ver ROADMAP.md)
- **Nunca hacer cloaking** (mostrarle a Google/buscadores un HTML distinto del que ve un visitante real) para ganar SEO sin tocar el diseño que aprobó el cliente — va contra las Search Essentials de Google y el riesgo es que desindexen el sitio entero. Si en algún momento se vuelve a plantear "que lo vea el buscador pero no el usuario", la respuesta es no; la alternativa que sí funciona es la de `/radios/{slug}/`: páginas reales, iguales para humanos y bots, que no tocan la experiencia que el cliente ya aprobó (decisión tomada 2026-08-01, ver ROADMAP.md)

### Convenciones de SEO (de `SEO.md`, documento de referencia armado con Claude.ai)

Reglas a seguir de ahora en más al crear o tocar páginas. La mayoría ya está implementada sitewide (ver ROADMAP.md para el detalle de qué se hizo cuándo); lo único pendiente es el `og:image` real por sección, bloqueado por el logo definitivo del cliente:

- Canonical siempre derivado de `Astro.site` (`new URL(Astro.url.pathname, Astro.site).href`) — nunca hardcodear el dominio en un componente
- `title`: 50–60 caracteres, patrón `{Tema específico} — Atalaias Rou` (marca al final salvo en la home) — **el separador real usado en todo el sitio es el guion largo "—", no "|"** (SEO.md original sugería "|", pero la implementación ya consolidada en todas las páginas usa "—"; seguir ese patrón para no meter inconsistencia visual en pestañas/resultados de búsqueda)
- `description`: 140–160 caracteres, específica de esa página (no reutilizar la de la home), sin relleno de palabras clave
- `lang` por página: `'es'` salvo que el contenido sea en portugués (subsitio `/brasil/` y las páginas de `/radios/{slug}/` cuyo `radio.pais === 'BR'`), en cuyo caso `'pt'`. Si aparece un bloque en portugués dentro de una página en español (ej. el lema), envolverlo con `lang="pt-BR"` en el elemento
- Un solo `<h1>` por página, jerarquía de encabezados sin saltos (`h1`→`h2`→`h3`), nunca elegir un nivel de heading por su tamaño visual
- Los nombres de las 20 radios son activos de búsqueda: siempre como texto real en el HTML (no solo dentro del logo), con `alt` descriptivo tipo `"Logo de Radio Atalaias Gold"` (no `alt="logo"`) — además cada radio tiene su propia página indexable en `/radios/{slug}/` (ver bullet de Estructura) con JSON-LD `RadioStation` propio
- URLs en minúsculas, con guiones, sin acentos — ya aplicado a los nombres de archivo de imágenes (`public/images/radios/radio-atalaias-el-shaddai.webp`, etc.) y a las rutas (`/radios/radio-atalaias-el-shaddai/`)
- Ningún placeholder llega a producción como si fuera contenido real (ver bullet de arriba sobre fotos/logo)
- `BreadcrumbList` en JSON-LD en toda página que no sea la home, vía `breadcrumbList()` de `src/lib/seo.ts` pasado por el prop `extraJsonLd` de `<Layout>`

## Comandos

```bash
npm run dev       # http://localhost:4321
npm run build     # genera /dist
npm run preview   # sirve /dist localmente
npx astro check   # chequeo de tipos
```

Deploy: push a la rama principal → Netlify hace build (`npm run build`) y publica `dist/` automáticamente. Sin GitHub Actions.

---
Ver **ROADMAP.md** para estado actual y próximos pasos antes de empezar cualquier tarea nueva.
