# Roadmap — Atalaias Rou

> Mantener actualizado al final de cada sesión de trabajo.

## Estado actual

Sitio en producción en `atalaiasrou.netlify.app` (Netlify + GitHub App, deploy continuo
automático en cada push a `main`), con indexación desactivada (`noindex`) hasta pasar a
dominio propio. Home, institucional, subsitios IMTF Uruguay (ES) e IMTF Brasil (PT),
noticias (Content Collections) y páginas propias de radios (`/radios/{slug}/`) funcionando;
las 20 radios tienen stream HTTPS confirmado. Desde el 2026-10-01, cada tarjeta de radio de la
home muestra un contador de reproducciones que se actualiza solo (2 Edge Functions + Netlify
Blobs, la primera pieza de servidor del sitio; las páginas siguen siendo estáticas).

Bloqueado por el cliente (Pastor Manoel Da Luz) para dar la v1 por cerrada: logo definitivo
(el header sigue con placeholder de iniciales), declaración de fe específica de IMTF
Uruguay/Brasil (hoy copy de ejemplo — la historia real ya está cargada) y fotos/videos/horarios
reales de actividades de cada subsitio (arrays vacíos hoy). Todos los pastores (mundial,
nacional, liderazgo, regional y locales de Salto) ya tienen nombre y foto real. Sin bloqueos
técnicos de peso pendientes;
el resto del backlog (`og:image`, auditoría de `.grid-auto`, dominio propio, formulario de
contacto) es de prioridad media/baja y no depende del cliente.

## Decisiones tomadas

- **Migración de tipografía y paleta a `DESIGN-SYSTEM.md`** (2026-08-01): se reemplazó
  Fraunces + Mulish (Google Fonts) por Montserrat + Lora autohospedadas, y se adoptó la
  paleta accesible del documento con tokens renombrados (`--accent`/`--accent-fill`/`--cta`/
  `--text-soft`, etc.). El azul de marca (`--secondary*`) se mantuvo como acento secundario
  porque `DESIGN-SYSTEM.md` no lo contemplaba — no se descartó a favor del dorado.
- **`noindex` vía meta robots en vez de `Disallow` en `robots.txt`** (2026-08-01), mientras
  el sitio esté en `atalaiasrou.netlify.app`: un `Disallow` le impediría a Google leer la
  propia etiqueta `noindex` si descubre la URL por otro lado, así que el bloqueo de
  indexación se resuelve con `<meta name="robots" content="noindex, nofollow">` condicional
  al hostname (ver `SEO.astro`). Se apaga solo cuando `site` en `astro.config.mjs` pase al
  dominio propio.
- **Páginas propias `/radios/{slug}/` en vez de cloaking** (2026-08-01): para indexar los
  nombres de las 20 radios sin tocar el diseño de la home que aprobó el cliente, se evaluó
  mostrarle a Google una versión distinta de esas páginas y se descartó por ir contra las
  Search Essentials (riesgo de desindexación). La alternativa elegida — páginas reales,
  iguales para humanos y buscadores — quedó como regla permanente en CLAUDE.md ("Nunca hacer
  cloaking").
- **El reproductor no persiste entre navegaciones** (v1): se evaluó usar View Transitions +
  `transition:persist` para que la radio no se corte al cambiar de página, y se decidió no
  implementarlo todavía. Queda en el backlog técnico para retomar si el corte resulta molesto
  en el uso real.
- **Biografías largas de pastores → página propia, no texto inline** (2026-09-07): el material
  real que mandó el cliente sobre Manoel Nunes da Luz y sobre Hugo & Narci Palma es demasiado
  extenso para el campo `descripcion` de una línea que usa `PastorCard`. Se eligió el mismo
  patrón que ya usa el sitio para contenido extenso (páginas propias `/radios/{slug}/`): cada
  pastor con biografía tiene ahora su página en `/institucional/pastores/{slug}/`, con un link
  "Leer más" desde su tarjeta. La página institucional principal no se sobrecargó de texto.
- **Billy Roulet vuelve al organigrama** (2026-09-07): el 2026-08-01 se lo había agregado como
  "Responsable Internacional de Misiones" y el 2026-08-08 el cliente pidió sacarlo. El material
  nuevo que mandó el 2026-09-07 (historia de Manoel Nunes da Luz) lo vuelve a mencionar como
  parte de la estructura mundial de IMTF — confirmado con Néstor que el cliente cambió de
  opinión, así que la fila se reincorporó a `organigrama` en `contenido-institucional.ts`. Ojo
  con la ortografía: el material de 2026-08-01 lo escribía "Billy Roullet" (doble ele) y el de
  2026-09-07 lo escribe "Billy Roulet" (una sola ele) — se adoptó esta última grafía por ser la
  más reciente, pero si en algún momento el cliente aclara cuál es la correcta, corregir en
  `pastores.ts` (biografía de Manoel) y `contenido-institucional.ts` (organigrama) a la vez.
- **Nuevo nivel `'liderazgo'` en la grilla de pastores** (2026-09-08): al sumar a Billy Roulet
  (Representante Mundial de Misiones) y a Leonardo Rodríguez y su esposa Isabella (Coordinador
  general) como tarjetas en `/institucional/` con el mismo formato que el resto de los pastores,
  ninguno de los dos encajaba en los 3 niveles existentes (`mundial`/`nacional`/`regional`, que
  representan la jerarquía geográfica de IMTF) sin mostrar una etiqueta incorrecta — a Billy le
  hubiera quedado "Pastor nacional" pese a ser un rol internacional, y a Leonardo lo mismo pese a
  no ser pastor de un territorio. Se preguntó a Néstor y se optó por agregar un 4to nivel
  `liderazgo` (`NivelPastor` en `pastores.ts`, sección propia en `PastoresGrid.astro`) ubicado
  entre "Pastores nacionales" y "Pastores regionales", con etiqueta genérica "Liderazgo" en la
  tarjeta y el rol específico de cada uno en su `descripcion`. De paso, el rol de Billy en el
  organigrama de `contenido-institucional.ts` pasó de "Responsable Internacional de Misiones" a
  "Representante Mundial de Misiones", para que coincida con el material más reciente (su propia
  biografía) y con el título de su tarjeta/página nueva.
- **Nuevo nivel `'local'` en la grilla de pastores** (2026-09-15): el 2do pastor regional
  pendiente resultó ser, según el material que mandó Néstor, un caso distinto: Getulio Medeiros
  y Idoina son pastores **locales** de Salto (no regionales — la Primera Región/Litoránea, con
  sede también en Salto, ya la cubren Jorge de Abreu y Elisa Rodríguez). Se preguntó a Néstor
  cómo modelarlo y se optó por el mismo patrón que ya se usó para `liderazgo`: un nivel nuevo
  (`NivelPastor`, sección propia "Pastores locales" en `PastoresGrid.astro`, entre "Pastores
  regionales" y el final de la lista) en vez de forzarlos dentro del nivel `regional` con una
  etiqueta especial por tarjeta. `regional-2` (el placeholder "Nombre pendiente") se reemplazó
  por `local-1`.
- **Contador de reproducciones con Edge Functions + Netlify Blobs** (2026-10-01): pedido de
  Néstor ("contador de reproducciones en tiempo real en cada tarjeta"). Alternativas evaluadas y
  descartadas: (1) mostrar los oyentes reales que informa cada proveedor de streaming — no se
  puede, porque Zeno.fm (16 de las 20 radios) no lo expone públicamente: su API de estaciones
  pide credenciales (401) y su endpoint público solo trae el tema que suena; (2) Netlify Functions
  comunes — funcionan igual, pero comparten la cuota de 125.000 invocaciones/mes de la cuenta con
  los chats de otros clientes, mientras que Edge Functions tienen un cupo propio de 1.000.000;
  (3) un servicio externo de contadores gratuito — dependencia de un tercero sin garantías (el
  caso CountAPI, que cerró). Definiciones tomadas: "reproducción" = una sesión de escucha (se
  cuenta cuando el audio arranca de verdad, como mucho una vez cada 30 min por radio y por
  navegador); el contador queda oculto mientras la radio tiene 0, para no mostrar "0
  reproducciones" en las 20 tarjetas al lanzarlo; es un número indicativo, no auditable. Detalle
  técnico en README ("Contador de reproducciones") y gotcha de atomicidad de Blobs en CLAUDE.md.

## Hecho

- **2026-07-26** — Scaffold inicial del proyecto (Astro 7, `@astrojs/sitemap`), estructura completa de carpetas
- **2026-07-26** — Sistema de diseño: `global.css` con paleta placeholder dorado+azul+crema, tema claro por defecto con toggle a oscuro (persistencia en `localStorage`, script anti-FOUC), tipografía Fraunces + Mulish
- **2026-07-26** — `Layout.astro` + `SEO.astro` (canonical, OG/Twitter, JSON-LD `ReligiousOrganization`), `Header`/`Footer` bilingües (prop `lang`), `ThemeToggle`, página 404
- **2026-07-26** — Portal de radios: `radios.ts` (1 fixture de prueba + 19 placeholders), `RadioGrid`/`RadioCard`/`RadioPlayer` (reproductor sticky, cache-busting, manejo de errores en runtime, deshabilitado visual de emisoras sin HTTPS)
- **2026-07-26** — Home completa (Hero + grid de radios + teasers institucionales)
- **2026-07-26** — Sección institucional: `pastores.ts` (placeholders por nivel) + `/institucional/`
- **2026-07-26** — Content Collections de noticias (Content Layer API, `src/content.config.ts`) con colecciones separadas `noticias-uruguay`/`noticias-brasil`, 1 noticia de ejemplo por idioma, listado + detalle
- **2026-07-26** — Subsitios `/uruguay/` (ES) y `/brasil/` (PT) completos: declaración de fe/historia, fotos, videos (embeds YouTube), horarios, últimas noticias
- **2026-07-26** — Verificación visual con Playwright (capturas de las 9 páginas, toggle de tema, play/pause del reproductor) — se detectaron y corrigieron 2 bugs reales: (1) pausar el audio mostraba "Emisora temporalmente no disponible" por un evento `error` espurio al vaciar `audio.src`; (2) las fechas de noticias se mostraban un día antes por no fijar `timeZone: 'UTC'` en `Intl.DateTimeFormat`
- **2026-07-26** — `netlify.toml`, `robots.txt`, sitemap verificado en build (`dist/sitemap-index.xml`)
- **2026-07-26** — Proyecto renombrado a `atalaiasrou` (sin guion) en package.json/site/robots/placeholders; repo público creado en GitHub (`nestorhoracio/atalaiasrou`) y pusheado; sitio creado en Netlify (`atalaiasrou.netlify.app`) conectado al repo vía la GitHub App ya instalada en la cuenta (⚠️ crear el sitio por API con un objeto `repo` simple generó una conexión SSH que falló con "Host key verification failed" — hubo que hacer un `PATCH` al sitio agregando `installation_id: 126678153`, el mismo que usan los demás proyectos de esta cuenta, para que use la GitHub App en vez de una deploy key SSH). Deploy inicial verificado en `ready` y las rutas principales responden 200 en producción.
- **2026-07-26** — Confirmado el circuito de deploy continuo de punta a punta: un segundo push a `main` (con solo cambios de documentación) disparó automáticamente un nuevo build en Netlify sin intervención manual, y terminó en `ready`. El webhook GitHub → Netlify quedó funcionando correctamente.
- **2026-08-01** — Primer lote de material real del Pastor Manoel Da Luz distribuido en el sitio (carpeta `temporal/`, ya eliminada): `radios.ts` reescrito con las 20 emisoras reales (18 con `streamUrl` verificado — 17 confirmadas por el cliente + Continental, probada en vivo hoy y con el mismo patrón de redirect que las demás Zeno.fm; Sion y SC quedan pendientes, ver más abajo) y sus 20 logos en `public/images/radios/`; `pastores.ts` con foto y nombre real del pastor mundial (Hugo y Narci Palma) y del pastor nacional de Uruguay (Manoel Nunes da Luz y Shirley Rivero da Luz); WhatsApp (`+598 94 673 103`) y email (`mndaluz@hotmail.com`) reales en `Footer.astro`, reemplazando los placeholders; nueva sección "Quiénes somos" en `/institucional/` (`QuienesSomos.astro` + `contenido-institucional.ts`) con presentación/historia/misión/visión/valores/áreas de trabajo/organigrama/fundamento bíblico/lema, adaptados del informe institucional del cliente (sin datos bancarios).
- **2026-08-01** — Migración de sistema de diseño adoptando `DESIGN-SYSTEM.md` (documento armado con Claude.ai): tipografía Montserrat + Lora autohospedadas (reemplazan Fraunces + Mulish por Google Fonts), nueva paleta accesible con tokens renombrados (`--accent`/`--accent-fill`/`--cta`/`--text-soft`, etc.), manteniendo el azul de marca como acento secundario (`--secondary*`) porque el documento no lo contemplaba. Verificado visualmente con Playwright en las 4 páginas principales, ambos temas — sin errores de consola ni layout roto.
- **2026-08-01** — Incorporadas a `CLAUDE.md` las convenciones de `SEO.md` y `DESIGN-SYSTEM.md` (reglas de metadatos, accesibilidad, nombres de variables) como referencia permanente del proyecto.
- **2026-08-01** — Ronda de ajustes visuales sobre revisión del cliente: títulos y textos de encabezado centrados en todo el sitio (home, institucional, subsitios, listados/detalle de noticias — el cuerpo largo de cada noticia se dejó sin centrar por legibilidad); recorte de la foto de Manoel Nunes da Luz y Shirley Rivero da Luz corregido (`object-position: top`); confirmado que son los pastores nacionales del proyecto en general, no de un país — se sacó el tag "Uruguay" y la tarjeta placeholder de "pastor nacional de Brasil"; radios agrupadas en "Radios en español" / "Rádios em português" dentro de la misma grilla; crédito de desarrollador agregado al footer ("Desarrollado por NH Digital Space" → nestorhoracio.com, "Desenvolvido por" en portugués), mismo patrón que los demás sitios de Néstor; grilla de "Áreas de trabajo" fijada a 5 columnas en desktop con breakpoints responsive; "Organigrama" rediseñado de lista de 2 columnas a tarjetas (mismo estilo que "Áreas de trabajo") y ampliado a 6 cargos, sumando **Responsable Internacional de Misiones** (Pastor Evangelista Billy Roullet) y **Coordinador general** (Leonardo y su esposa Isabella); corregido un bug real de CSS Grid en la clase global `.grid-auto` que impedía centrar filas incompletas (ver detalle en CLAUDE.md); texto de marca del header corregido a "Proyecto Atalaias Rou".
- **2026-08-01** — Backlog técnico de `SEO.md` (parcial): JSON-LD `BreadcrumbList` en institucional/subsitios/noticias (helper nuevo `src/lib/seo.ts`) y JSON-LD `ItemList` de `RadioStation` en la home (solo emisoras con stream confirmado); `SEO.astro` ahora acepta un prop genérico `extraJsonLd` para estos casos. Bloqueo de indexación mientras el sitio esté en `atalaiasrou.netlify.app`: se resolvió con `<meta name="robots" content="noindex, nofollow">` condicional al hostname (no con `Disallow` en `robots.txt`, que impediría a Google leer esa misma etiqueta si descubre la URL por otro lado) — se apaga solo el día que `site` en `astro.config.mjs` pase al dominio propio. Queda pendiente del backlog el `og:image` real por sección (bloqueado por el logo definitivo del cliente) — ver también la entrada de páginas propias `/radios/{slug}/` más abajo.
- **2026-08-01** — Streams crudos de **Radio Atalaias Sion** y **Radio Atalaias SC** resueltos: en ambos casos la URL real está en un `<div id="urladdress" style="display:none">` dentro del HTML de la página embebida (`radioatalaiassion.radiostream321.com` / `atalaiassc.radiostream321.com`), que el propio JS del sitio (`audio.jquery.js`) pasa sin modificar al reproductor — no hacía falta un navegador con DevTools, alcanzó con traer el HTML crudo (`curl` con User-Agent de navegador) y buscar ese `div`. Sion confirmada en vivo por Néstor; SC confirmada acá mismo (respuesta Shoutcast v1 real, cabecera `ICY 200 OK` + `icy-name:Radio Atalaias SC`). La nota anterior de que SC era "una plataforma de 3 canales" no se pudo confirmar — la página solo expone un único stream, puede haber sido una confusión de una sesión anterior. Las 20 radios del portal quedan con stream HTTPS confirmado.
- **2026-08-01** — Páginas propias `/radios/{slug}/` (una por cada una de las 20 radios, `src/pages/radios/[slug].astro`): nombre, país, logo y botón "Escuchar en vivo" que lleva a `/#{id}` en la home (mismo ancla que ya usa el JSON-LD) para que el clic real de reproducción siga pasando por la tarjeta de siempre — **la grilla y el reproductor de la home no se tocaron**, tal cual lo pidió el cliente. Contenido en portugués (`lang="pt"`) para las radios con `pais: 'BR'`, en español para el resto. `radioStationList`/`radioStation` en `src/lib/seo.ts` ahora apuntan a estas URLs propias en vez de a un ancla dentro de la home. Evaluamos explícitamente mostrarle a Google una versión distinta de estas páginas (cloaking) para no chocar con el pedido del cliente sobre cómo se ven las tarjetas — se descartó por ir contra las Search Essentials de Google (riesgo de desindexación) y porque no hacía falta: las páginas son iguales para humanos y buscadores.
- **2026-08-08** — Segundo lote de material real del Pastor Manoel Da Luz: texto real de "Nuestra historia"/"Nossa história" de IMTF Uruguay e IMTF Brasil (`historia` en `contenido-uruguay.ts`/`contenido-brasil.ts`, ahora `string[]` de párrafos en vez de un string de ejemplo), con el versículo Proverbios/Provérbios 18:10 y el lema de cierre mostrados con estilo destacado en `DeclaracionFe.astro` (blockquote itálica + frase resaltada, mismo patrón visual que `fundamentoBiblico`/`lema` de la sección Institucional). La declaración de fe de cada subsitio sigue pendiente, no llegó en esta tanda. Menú principal (`Header.astro`) renombrado de "Uruguay"/"Brasil" a "IMTF Uruguay"/"IMTF Brasil" (pt: "IMTF Uruguai"/"IMTF Brasil"), igualando el nombre ya usado en el resto del sitio. Ajustes al organigrama de `/institucional/` pedidos por el cliente: se dio de baja la fila de Pastor Evangelista Billy Roullet; se fusionaron las filas "Fundador" y "Responsable de Estudios y Producción" en una sola ("Fundador del proyecto", Manoel y Shirley); la fila "Dirección nacional" (que nombraba al proyecto, no a una persona) ahora nombra a Shirley Rivero da Luz — de 6 filas quedaron 4. La descripción de la ficha de "Pastores nacionales" en `pastores.ts` se actualizó para no quedar desalineada con el organigrama nuevo. De paso se corrigió un bug de layout: el grid del organigrama tenía columnas fijas (`repeat(3, 1fr)`) y con 4 filas la última quedaba pegada a la izquierda en vez de centrada. El primer intento fue copiar el patrón `auto-fit` + máximo fijo de `.grid-auto`, pero verificando con las coordenadas reales del elemento (no a simple vista) se confirmó que ese patrón **no** resuelve este caso: `auto-fit` colapsa columnas vacías solo cuando ninguna fila las usa, así que con 3 columnas que caben por ancho y 4 tarjetas (3+1), las columnas 2 y 3 siguen "ocupadas" por la fila 1 y la tarjeta suelta de la fila 2 queda pegada a la columna 1, no centrada — el truco de `.grid-auto` solo funciona cuando **todos** los ítems entran en una sola fila (el caso que tenía documentado, ej. 1 pastor o 1 noticia). La solución real fue pasar `.quienes-somos__organigrama` a `flexbox` (`flex-wrap: wrap; justify-content: center`), que sí centra cada fila de forma independiente. Ver nota nueva en CLAUDE.md y el pendiente técnico de auditar el resto de los usos de `.grid-auto` más abajo.
- **2026-09-07** — Tercer lote de material real del Pastor Manoel Da Luz: biografía completa
  de Manoel Nunes da Luz (incluyendo el vínculo institucional con IMTF — Torre Fuerte, sede
  mundial en Richmond VA) y de los Pastores Hugo & Narci Palma (trayectoria misionera en
  Centroamérica, Brasil y Uruguay — Montevideo, Salto, San José de Mayo, Paso de los Toros),
  adaptadas a partir de `historia-Manoel-Nunes-Da-Luz.md` y `historia-Pastores-Hugo-Narci-
  Palma.md` (archivos ya eliminados del repo, contenido incorporado). Nuevo patrón `slug` +
  `biografia` (secciones con título y párrafos) en `Pastor` (`src/data/pastores.ts`), página
  dinámica `src/pages/institucional/pastores/[slug].astro` (mismo patrón que `/radios/{slug}/`:
  breadcrumbs + JSON-LD, acá `Person` en vez de `RadioStation`, helper nuevo `person()` en
  `src/lib/seo.ts`) y link "Leer más" condicional en `PastorCard.astro`. De paso, organigrama
  institucional: se reincorporó la fila de Billy Roulet a pedido del cliente (ver Decisiones
  tomadas, incluye nota de ortografía "Roulet" vs "Roullet"). Verificado con build de producción
  (31 páginas, sin errores) y capturas de pantalla en tema claro.
- **2026-09-07** — Primer pastor regional real cargado: Jorge de Abreu y Elisa Rodríguez,
  Primera Región (Región Litoránea), con sede en Salto. Foto movida de la raíz del repo a
  `public/images/pastores/jorge-de-abreu-elisa-rodriguez.webp`. Queda 1 pastor regional más
  pendiente (`regional-2`, ver Próximo/Pendiente).
- **2026-09-08** — Cuarto lote de material real del Pastor Manoel Da Luz: biografía de los
  fundadores (Manoel Nunes da Luz y Shirley Rivero da Luz) actualizada con el material nuevo
  (`historia-manoel-actualizado.md`, ya eliminado, contenido incorporado), con más énfasis en el
  vínculo con IMTF – Torre Fuerte. Se sumaron dos tarjetas nuevas en `/institucional/`, en un
  nivel nuevo `liderazgo` entre "Pastores nacionales" y "Pastores regionales" (ver Decisiones
  tomadas): **Billy Roulet**, Representante Mundial de Misiones, con biografía completa y página
  propia en `/institucional/pastores/billy-roulet/` (mismo patrón que Hugo/Narci y Manoel/Shirley);
  y **Leonardo Rodríguez y su esposa Isabella**, Coordinador general, con foto pero sin biografía
  todavía (mismo patrón que tuvo Jorge/Elisa antes de tener nombre real — solo tarjeta, sin página
  propia). Fotos reales de ambos movidas de la raíz del repo a `public/images/pastores/`.
  Verificado con `astro check`, build de producción (32 páginas) y captura de pantalla en tema
  claro: orden de tarjetas (mundial → nacional → liderazgo → regional), link "Leer más" en la
  tarjeta de Billy y su página de biografía completa, sin errores de consola.
- **2026-09-15** — Quinto lote de material real del Pastor Manoel Da Luz: nombre y foto real del
  2do pastor regional pendiente, que resultó ser un caso distinto — Getulio Medeiros y Idoina son
  pastores **locales** de Salto, Uruguay (no regionales). Se agregó el nivel `local` a
  `NivelPastor` (ver Decisiones tomadas) con su propia sección "Pastores locales" en
  `PastoresGrid.astro`, y `regional-2` se reemplazó por `local-1` en `pastores.ts`. Foto movida de
  la raíz del repo a `public/images/pastores/getulio-medeiros-idoina.webp`. De paso se actualizó
  la copy que mencionaba "pastores mundiales, nacionales y regionales" (meta description de
  `/institucional/`, teaser de la home) para incluir "locales". Verificado con `astro check` y
  build de producción (32 páginas, sin errores) — no se pudo verificar visualmente en navegador
  en esta sesión por no contar con Playwright/herramienta de captura disponible; se confirmó el
  contenido renderizado con `curl` sobre el preview server. Con esto ya no queda ningún pastor con
  placeholder de silueta pendiente.
- **2026-10-01** — Contador de reproducciones en tiempo real en cada tarjeta de radio de la home
  ("▶ 1 reproducción" / "1 reprodução" en las radios de Brasil). Dos Edge Functions
  (`netlify/edge-functions/reproducciones-leer.ts` y `reproducciones-sumar.ts`) sobre Netlify
  Blobs (`src/lib/reproducciones.ts`), y la lógica de cliente en `RadioGrid.astro`.
  `RadioPlayer.astro` no se tocó: el contador escucha su `<audio>` desde afuera. Verificado con
  deploys borrador en Netlify (no en producción): validaciones de origen e id, caché de CDN
  (`Cache-Status: stored`), rate limit (429 real), y en navegador real (Chrome headless) que el
  play suma y se ve al instante en su tarjeta, que pausar y volver a darle play no suma de nuevo,
  que otro visitante ve la suma sin recargar (a los 57 s, dentro del máximo esperado de ~60 s),
  que la altura de las tarjetas no cambia (180 px en todas), ambos temas, móvil sin scroll
  horizontal y sin errores de consola. En las pruebas apareció un gotcha real de Netlify Blobs:
  la escritura condicional no es atómica bajo concurrencia (ver CLAUDE.md). Se mitigó repartiendo
  los conteos en 8 blobs: 4 sumas simultáneas pasaron de perder 2 a no perder ninguna. Los datos
  de prueba se borraron antes del deploy, así que producción arranca en cero.

## En curso

- (nada registrado actualmente — completar en la próxima sesión de trabajo)

## Próximo / Pendiente

**Pendiente del lado del cliente (Pastor Manoel Da Luz) — bloqueante para dar la v1 por cerrada:**

- **Alta** — Logo definitivo. El material recibido el 2026-08-01 (`temporal/01-logos-institucionales/`, ahora en `public/images/logos/` sin usar) son flyers promocionales con mapa del mundo/contacto superpuestos o bocetos con el texto mal renderizado ("atalains"), no un logo limpio — el archivo que el cliente pidió mejorar manteniendo los colores fuertes ("Logo-Proyecto-Atalaias-Rou.jpg") no llegó en esta tanda. El header sigue con el placeholder de iniciales.
- **Media** — Texto real de declaración de fe **específica de IMTF Uruguay y de IMTF Brasil** — hoy con copy de ejemplo marcado como tal en `contenido-uruguay.ts`/`contenido-brasil.ts` (la historia de ambos países ya llegó el 2026-08-08, ver Hecho). (Distinto del contenido general de "Proyecto Atalaias Rou" que ya se cargó en `/institucional/` el 2026-08-01 — ver `contenido-institucional.ts`.)
- **Media** — Fotos y videos reales de actividades de cada subsitio (`fotos`/`videoIdsYoutube` en los mismos archivos de datos).
- **Media** — Horarios reales de actividades y eventos (`horarios-uruguay.ts`/`horarios-brasil.ts`).
- **Baja** — Definir si se publica algo de "cómo colaborar" (oración, difusión, voluntariado — todo eso sin problema) y si se llega a publicar algún dato de donación, en qué formato quiere el cliente que aparezca (el informe institucional trae cuentas bancarias reales que hoy NO están en el sitio ni en el repo, ver CLAUDE.md).

**Pendiente técnico, no bloqueante:**

- **Media** — Resto del backlog de `SEO.md`: `og:image` real por sección — bloqueado por el logo definitivo del cliente, no es resoluble con código.
- **Baja / Fase 2** — Formulario de contacto/inscripción real por subsitio (patrón Web3Forms, como en Santa Isabel FM). Falta definir a qué email/WhatsApp debe llegar cada inscripción. Por ahora el "contacto" es el `mailto:`/WhatsApp real del footer (WhatsApp/email reales ya cargados el 2026-08-01).
- **Baja** — Dominio propio (hoy el sitio usa el subdominio `atalaiasrou.netlify.app` en `astro.config.mjs`/`netlify.toml`/sitemap/JSON-LD).
- **Media** — Auditar el resto de los usos de `.grid-auto` (`RadioGrid.astro`, `PastoresGrid.astro`, listados de noticias en `uruguay/`/`brasil/`) por el mismo bug de centrado que se encontró y corrigió hoy en el organigrama (ver CLAUDE.md): el truco de `auto-fit` + máximo fijo solo centra de verdad cuando **todos** los ítems entran en una sola fila; si un grid tiene más filas de las que caben y la última queda incompleta, el ítem suelto no se centra. Hoy `radios.ts` tiene 12 radios en español y 8 en portugués (`RadioGrid.astro` las agrupa por idioma) — no se verificó si alguno de esos dos grupos, a algún ancho de pantalla real, cae justo en el caso de última fila incompleta. No es urgente porque no se detectó a simple vista, pero conviene revisarlo con coordenadas reales (como se hizo hoy) antes de confiar en que están bien centrados.

## Changelog resumido

- Scaffold Astro 7 + sitemap + estructura de carpetas
- Sistema de diseño (paleta, tipografía, dark/light) + shell (Layout/SEO/Header/Footer/ThemeToggle/404)
- Portal de radios (datos, grid, tarjetas, reproductor sticky) + fix de bug de pausa
- Home, institucional (pastores), Content Collections de noticias (ES/PT)
- Subsitios Uruguay y Brasil completos + fix de bug de zona horaria en fechas
- Verificación visual end-to-end con Playwright, netlify.toml, robots.txt, sitemap
- Rename a `atalaiasrou`, repo en GitHub, sitio en Netlify conectado vía GitHub App (fix del gotcha de `installation_id`), deploy continuo confirmado
- Primer lote de material real del Pastor Manoel Da Luz distribuido (radios, logos, fotos de pastores, contacto, contenido institucional general), migración a Montserrat+Lora y paleta accesible manteniendo el azul de marca, convenciones de SEO.md/DESIGN-SYSTEM.md incorporadas a CLAUDE.md
- Ronda de ajustes visuales sobre revisión del cliente: centrado sitewide, fix de foto de pastores nacionales, radios agrupadas por idioma, crédito de desarrollador en el footer, "Áreas de trabajo"/"Organigrama" en tarjetas (organigrama ampliado a 6 cargos), fix de bug de CSS Grid en `.grid-auto`, título del header corregido
- Backlog técnico de SEO.md (`BreadcrumbList`, `RadioStation`, `noindex` temporal mientras el sitio esté en Netlify), streams crudos de Sion/SC resueltos (las 20 radios quedan con stream HTTPS confirmado), páginas propias `/radios/{slug}/` para SEO individual sin tocar la grilla/reproductor de la home
- Segundo lote de material real del Pastor Manoel Da Luz: historia real de IMTF Uruguay/Brasil (versículo + párrafos + lema destacados en `DeclaracionFe.astro`), menú principal renombrado a "IMTF Uruguay"/"IMTF Brasil", ajustes de organigrama institucional (baja de Billy Roullet, fusión "Fundador del proyecto", "Dirección nacional" ahora nombra a Shirley), fix de grid del organigrama
- Biografías reales de pastores con página propia (`/institucional/pastores/{slug}/`, patrón `slug`+`biografia`): Hugo y Narci Palma, Manoel y Shirley; primer pastor regional real (Jorge de Abreu y Elisa Rodríguez); Billy Roulet vuelve al organigrama
- Cuarto lote de material real del Pastor Manoel Da Luz: biografía de los fundadores actualizada, nuevo nivel `liderazgo` en la grilla de pastores con tarjetas y página propia de Billy Roulet (Representante Mundial de Misiones) y tarjeta de Leonardo Rodríguez y su esposa Isabella (Coordinador general)
- Contador de reproducciones en tiempo real en las tarjetas de radio (Edge Functions + Netlify Blobs, primera pieza de servidor del sitio)
