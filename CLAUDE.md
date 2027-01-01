# pulso-web — página oficial de la marca PULSO

Landing single-page del canal build-in-public de Guille. Construida el 16/07/2026 a partir del
"prompt madre" de `C:\Users\Cript\pulso-marca\` (BRIEF-MARCA.md, IDENTIDAD.md, VOZ.md — leer
antes de tocar identidad o copy). Voz rioplatense, primera persona, cero hype.

## Stack

Vite + React 19 + TypeScript + CSS plano (sin Tailwind, decisión deliberada: el CSS de identidad
se portó literal). Deploy previsto: Vercel. Comandos: `npm run dev`, `npm run build`, `npm run preview`.

## Sistema visual (v2 — dirección de arte de Guille del 16/07)

Base identidad del canal: papel `#F3ECDD`, tinta `#221A12`, noche `#211911`, ember `#FF5B35`
(firma, nunca cambia), mostaza `#F2B705`, turquesa `#1ECBC0` SOLO en el filete del badge
"nació en pulso" de Pulso Cripto. Tipos: Bricolage Grotesque (títulos), IBM Plex Sans/Mono, Caveat
(anotaciones/tagline). Animación del latido del hero dibujándose (0.8s); desde v2.1 se suma
movimiento de interacción (ver abajo).

Extensiones v2 pedidas por Guille (concepto "la gran tela"):

- **Fondo = gran tela**: `.grain` ahora es trama tejida (repeating-linear-gradients) + grano.
- **Tipografía escrita**: descripciones (hero-bio, manifiesto salvo 1er párrafo, descripciones de
  proyectos, cuerpo de bitácora, footer) en **Shantell Sans** 400.
- **Nuevo token** `--verde: #8bc061` (verde claro alegre, junto a ember y mostaza = colores de
  "lo que se está haciendo").
- **Sección proyectos = muestras colgadas de un hilo de sisal** (`.hilo-sisal`, SVG ondulado
  `#A98E5F`): tarjetas con rotación alternada.
  - Trabajo **en proceso** = retazo de tela de color (`.proyecto-card.retazo` + `retazo-mostaza`
    / `retazo-verde`: fondo color, trama textil, borde dashed = costura, tag `.tag-costura`),
    colgado con **brochecito de color** (`Broche.tsx`).
  - Trabajo **terminado** = "prisma más detallado" (`.proyecto-card.terminado`: marco firme,
    chips de detalle, dot verde "live"), prendido con **alfiler** (`Alfiler.tsx`).

Extensiones v2.1 (feedback de Guille del 16/07, tras su revisión visual):

- **Paleta repartida en las tarjetas**: nuevo token `--ocre: #e09a4a`; aa smart wallet =
  terminado con `tinte: 'ocre'` (`.terminado.tinte-ocre`), pulso cripto queda neutra (el "alguno
  neutro como el fondo"), ulises mostaza, Sol verde. Orden del array: pulso cripto → sol → aa →
  ulises, para que el verde caiga cerca del medio.
- **Hero centrado**: `.hero-zona` (min-height ~66vh, flex centrado) — el wordmark vive cerca
  del medio de la pantalla, no pegado arriba.
- **Movimiento al scroll**: `.reveal`/`.visible` (IntersectionObserver en App.tsx, toggle en
  ambas direcciones = aparece y desaparece). Usa `translate`, NO `transform`, para no pisar la
  rotación de las colgadas.
- **Balanceo al hover**: las tarjetas colgadas se hamacan (`@keyframes balanceo`, rotación
  base en `--rot`, pivote arriba donde agarra el hilo).
- **Cursor aguja + puntadas**: el mouse es una aguja (SVG data-uri en base.css, links
  conservan la manito) y deja puntadas de hilo ember que se desvanecen (`AgujaCursor.tsx`,
  canvas fixed). Solo `pointer: fine`; todo el movimiento respeta `prefers-reduced-motion`.
- La regla "única animación: el latido" quedó superada por pedido de Guille — el movimiento
  es parte del concepto (coser/hamacar la tela), no decoración.

OJO: estas extensiones (Shantell, verde, ocre, retazos/hilo/broche/alfiler, trama de tela,
movimiento v2.1, cursor aguja) todavía NO están registradas en `pulso-marca/IDENTIDAD.md` —
si se consolidan, actualizar allá también.

## Estructura

- `src/content/proyectos.ts` — array tipado de proyectos (flags: `nacioEnPulso`, `esPulsoDeX`,
  `retazo`, `detalles`).
- `src/content/bitacora/*.md` — entradas con frontmatter (`fecha`, `tipo: hito|proceso|resultado`,
  `titulo`, `proyecto`, opc. `imagen`/`anotacion`/`terminal`). **Agregar entrada = tirar un .md acá.**
  Parser propio sin deps en `src/lib/bitacora.ts` (rompe el build si el frontmatter está mal).
- `src/components/` — Latido (único dueño del path SVG del latido), Wordmark, Alfiler, Broche,
  Hero, Manifiesto, Proyectos, ProyectoCard, Bitacora, TarjetaEntrada, Footer.
- `src/styles/` — tokens.css (paleta), base.css (tela, tipografía, layout), components.css.
- `capturas/` — screenshots de verificación (v1 y v2, desktop y mobile).

## Reglas duras (heredadas de pulso-marca/CLAUDE.md)

- Manifiesto literal de VOZ.md §1 — no se reescribe.
- Faceta artística de Guille AFUERA; portfolio formal inglés sin cruces (no linkear).
- Nunca inventar hitos: la bitácora publica solo evidencia real.
- "Pulso de Sol" (Grisbill): jamás datos de la clienta ni link.

## Verificación

`npm run build` limpio → `npm run preview` → revisar consola sin errores y screenshots
desktop (1280) + mobile (390). Chequear siempre: latido clavado sobre "ul", turquesa solo bajo
"nació en pulso", anclas #manifiesto/#latiendo/#bitacora.

## v2.2 — el atril, el muro y el latido vivo (17/07/2026)

- **Atril** (`Atril.tsx`, fijo arriba a la derecha): abre el lienzo y presta el pincel.
  Ajustes compartidos en `src/lib/pincel.tsx` (paleta sin turquesa, grosores, tramas
  sólido/seco/tela).
- **Lienzo** (`LienzoModal.tsx`): el visitante dibuja/escribe y "cuelga en el muro".
  Cupo 3 huellas/día por navegador (localStorage).
- **Muro** (`Muro.tsx` + `api/huellas.ts` + `api/borrar.ts`, Vercel Blob store
  `pulso-huellas`): huellas EN VIVO, muestra las últimas 12, todas quedan archivadas por
  fecha para el compilado semanal/mensual (flujo: cronista → guardián → Guille).
  Salvaguardas del guardián (17/07): disclaimer publicado junto al muro, espacio rotulado
  de visitantes, borrado inmediato de lo que no va (datos de clientes, hype financiero,
  cruces de facetas, odio/spam), revisión 2 veces por día — si no hay guardia, se pausa el
  muro; una huella suelta nunca se repostea fuera del compilado.
  **Admin**: entrar a la web con `?llave=<token>` muestra la ✕ de borrado en cada huella.
  El token vive en `.llave-muro.txt` (gitignoreado) y en la env `MURO_ADMIN_TOKEN` de Vercel.
- **Se pinta SOLO en el lienzo del Atril** (decisión final de Guille, 17/07 noche): el
  modo pincel de página se quitó del todo (`PincelCapa.tsx` borrado; el contexto
  `pincel.tsx` quedó solo con lienzo + ajustes). La única huella al transitar son las
  puntadas ember del cursor (`AgujaCursor.tsx`, nítidas, lineWidth 3.5, se desvanecen
  en ~1.2s).
- **Latido vivo** (`Latido.tsx` con `animado`): nunca se queda quieto y late a SU propio
  ritmo, estable (1.8s) — decisión de Guille 17/07 noche: el tempo ya NO sigue la
  actividad del visitante ("el pulso tiene su timing").

## v2.3 — el maestro del taller (17/07/2026)

- **Guía acompañante** (`Guia.tsx`, fijo abajo del Atril): latido tenue que aparece al
  scrollear, sugiere según la sección visible (IntersectionObserver) y abre el chat.
- **Agente IA** (`api/guia.ts`): persona de "viejo maestro pintor de época" que acompaña la
  aventura (visitante + creaciones programáticas de Guille). Motor: **Google Gemini nivel
  gratuito** (`gemini-flash-lite-latest` — el 2.0-flash da 429 en el free tier 2026; env
  `GEMINI_API_KEY`, cargada el 17/07 con la key del proyecto "pulso marca" de Guille —
  OJO: las keys nuevas de Google empiezan con `AQ.`, no `AIza`; VIVO y verificado en
  producción; sin key responde 503 amigable).
  Prompt dictaminado apto por el guardián con 5 ajustes aplicados: "tracker educativo, sin
  plata real", modo afirmativo, nunca pedir datos sensibles, nunca firmar la obra como
  propia (es de Guille + agentes), y transparencia total si le preguntan si es IA.
  Cupo 10 preguntas/día por navegador. OJO: las fichas de proyectos están INLINE en
  api/guia.ts (la función no puede importar de src/) — mantener en sync con proyectos.ts.

## v2.4 — el maestro en persona (17/07/2026, misma tarde)

- **Avatar** (`MaestroAvatar.tsx`, SVG a línea): viejito pintor con boina ember, delantal
  manchado (paleta del canal + un corazón ember entre las manchas), cinturón de pinceles y
  paleta en mano. Parpadea, se mece, y el brazo del pincel pinta (más rápido si "piensa").
  Aparece arriba del chat del guía; solo colores del canal, jamás turquesa.
- **El caballete de los regalos**: junto al maestro, un lienzo donde pinta 5 dibujos
  dedicados, pincelada por pincelada (nunca dos trazos a la vez, ciclo de 60s):
  corazón con el latido adentro (el de la marca), mate, el gato del taller, barquito de
  papel, bici. OJO CSS: el shorthand `animation` SIN nombre lo colapsa el minificador a
  `animation:none` — siempre shorthand con nombre (comentario en components.css).
- **La intuición**: por señales locales (etapas hechas, movimiento reciente, hora) elige
  el dibujo inicial y la dedicatoria Caveat ("para vos, colega" / "un mate, hay tiempo" /
  "un mate, para arrancar" / "para vos, trasnochado" / "para vos, paseandero" — todas
  dictaminadas). La señal viaja a `api/guia.ts` como ID cerrado (nunca texto libre) y se
  vuelve una línea de contexto para el trato. Regla dura nueva del guardián: si preguntan
  cómo supo algo, lo blanquea (hora + movimiento, nada sale del navegador).
- **La paleta clickeable**: activa/devuelve el pincel ("¿pintamos?" / "¡a pintar!").
- **El recorrido del taller** (tipo videojuego, localStorage `pulso-recorrido`): 5 etapas
  (manifiesto, obras, bitácora, pintar, huella — el lienzo avisa con el evento
  `pulso:huella`). Al completarlas, el maestro pinta la estrella del visitante en el
  caballete ("tu estrella"). Guardián: nunca deficit framing, nunca CTA de compartir,
  el agente menciona el recorrido sin insistir.
- **La caminata**: si el maestro nombra un espacio en el chat aparece "vení, te lo
  muestro →" (también en cada etapa pendiente) y CAMINA llevando el scroll con easing
  propio (scrollTo `behavior:'instant'` por frame — el `scroll-behavior:smooth` global
  pisa el tween si no). Condición del guardián: interrumpible — wheel/touch/tecla del
  visitante suelta el control al instante. Con reduced-motion va directo.
- **Corazón al pensar**: mientras el guía responde, en el chat late un ♥ ember.
- Fix de paso: el autoscroll del chat usaba `scrollIntoView` y arrastraba la página
  entera al fondo — ahora scrollea solo la caja de mensajes.

## v2.5 — Apeles (17/07/2026, noche)

- **El maestro tiene nombre: APELES** — homenaje al pintor griego de "ni un día sin una
  línea" (lema hermano del build-in-public). Cabecera: "Apeles · maestro del taller".
  En SISTEMA: nombre prestado como juego declarado, nunca afirma ser el histórico.
- **Parado en la puerta**: el avatar es el botón del guía (`.guia-persona`) y se ve
  desde que entrás — 104px tenue, 160px con el chat abierto. Se quitó el gate de scroll
  y el botón-latido viejo.
- **La paleta y la etapa "pintá en el lienzo del Atril" abren el lienzo** (ya no hay
  pintura de página).
- **Manifiesto v2.1** (texto de Guille): arranque directo "Pulso: un taller con la
  puerta abierta..." — VOZ.md §1 actualizado.
- **El corazón del delantal LATE** (1.8s, `.maestro-corazon`), además del ♥ al pensar.

## Deploy (17/07/2026)

- Repo público: `https://github.com/guillemustafa-ux/pulso-web` (build in public).
- Producción en Vercel (proyecto `pulso-web`, deploy vía CLI — un push NO redeploya solo,
  correr `vercel --prod` tras cada cambio): **https://pulso-envozalta.vercel.app** (og:url ya
  apunta ahí).
- Footer con CTA "dejá tu mail" (`MailCTA.tsx`, FormSubmit) + copy propio en "vos" singular,
  ambos dictaminados aptos por el guardián el 17/07.

## v2.6 — cuatro proyectos más y el estado "código" (28/07/2026)

- **4 tarjetas nuevas** en `proyectos.ts` (vienen del portfolio de Upwork, ahora con
  evidencia real detrás): `shieldedpay` (pagos privados en Ethereum, stealth + privacy
  pool ZK, demo en shieldedpay.vercel.app), `clean handoff` (agente de voz Vapi + Node/TS
  con handoff estructurado, demo por micrófono en clean-handoff.onrender.com/demo),
  `market intelligence agent` (Cloudflare Workers + memoria KV, reportes por Telegram) y
  `lead scoring bot` (n8n, scoring HOT/COLD).
- **Se subieron 2 repos que no existían en GitHub** (28/07): `guillemustafa-ux/n8n-ia-demo`
  (tenía git local sin remoto) y `guillemustafa-ux/crypto-musta-agent` (no tenía ni
  `git init`; se le escribió el README). El market intelligence agent se verificó VIVO con
  `wrangler deployments list` + `curl .../status` (lastRun del día) — por eso va `live`
  aunque el link sea al repo.
- **Nuevo valor de estado: `'código'`** — para trabajo terminado y público en GitHub pero
  sin instancia corriendo (lead scoring bot). No es "en construcción" (no falta nada) ni
  "privado" (el código SÍ es público).
- **`ProyectoCard.tsx` cambia el texto del link según el destino**: `"ver el código →"` si
  la url contiene `github.com`, `"probar en vivo →"` si es una demo real. Regla de marca:
  no prometer una demo donde no la hay.

## v3 «BRASA» — dirección de arte nueva (28/07/2026) [SUPERADA por v3 TALLER NOCTURNO]

Guille pidió rediseño de TODO el sitio hacia una estética futurista, conservando lema, voz,
latido y ember. El prompt de encargo quedó en `docs/prompt-direccion-arte-v3.md` (incluye
las dos tensiones que había que resolver: no colisionar con la cara de Pulso Cripto, y qué pasa
con Apeles). OJO: el mockup `mockups/v3-brasa.html` que se menciona abajo NUNCA se guardó
en el repo — la dirección de arte evolucionó en otra conversación al handoff "taller
nocturno" (ver sección v3 TALLER NOCTURNO), que es lo que quedó PORTADO al sitio real.

- **Concepto madre**: "el taller quedó a oscuras y se sigue trabajando" — **brasa, no
  neón**. Así esquiva el choque con Pulso Cripto (violeta/turquesa, frío, glassy): el
  ember no es un neón, es una brasa de luz cálida y tenue.
- **Tokens v3**: `--carbon #191410` (fondo, negro CÁLIDO, nunca azulado), `--placa #241C13`
  (superficies), `--linea #3A3022` (bordes), `--hueso #F3ECDD` (texto — el viejo papel
  ahora es la luz), `--ceniza #A8998A` (secundario), `--ember #FF5B35` (la firma, intacta),
  `--mostaza`, `--verde`, `--turquesa` (sigue reservado al filete de "nació en pulso").
- **Materialidad**: se va la trama de tela; entra cuadrícula milimetrada de plano técnico +
  una luz cálida respirando detrás. **El grano sobrevive** (el carbón tiene textura).
- **Tipografía**: vuelve a Bricolage + IBM Plex Sans/Mono + Caveat. **Se cae Shantell Sans.**
- **Apeles no se vuelve robot: enciende el candil.** El taller se apagó, él sigue igual.
- **Cursor**: "estilete de luz" (punta ember, mango hueso) reemplaza a la aguja con puntadas.

## v3 «TALLER NOCTURNO» — PORTADA al sitio real (29/07/2026)

Port completo del handoff de diseño `design_handoff_pulso_taller_nocturno` (README con
"ADDENDUM v3 FINAL" = fuente de verdad + prototipo `PULSO Web v3.dc.html` + 14 imágenes;
el zip vino de la conversación de dirección de arte). Concepto madre: "el taller quedó a
oscuras y se sigue trabajando" — **brasa, no neón**.

- **Tokens** (`tokens.css`): `--carbon #191410` (fondo) · `--placa #241C13` · `--linea
  #3A3022` · `--hueso #F3ECDD` · `--ceniza #A8998A` · `--ember #FF5B35` (firma) ·
  `--ember-claro #FF8A5C` · `--rayito #FF2412` · `--mostaza` · `--verde` (dot live) ·
  `--turquesa` (SOLO el filete de `.badge-nacio` — verificado único uso).
- **Fuentes AUTOHOSPEDADAS** vía @fontsource (imports en `main.tsx`): Bricolage 500
  (títulos, nunca bold), IBM Plex Sans 400/500, IBM Plex Mono 400/500, Caveat 500/600.
  Sin Google Fonts, sin Shantell Sans, cero CDNs.
- **APELES, EL ATRIL Y EL RECORRIDO: ELIMINADOS** (decisión de Guille 29/07, según el
  addendum). Se borraron `Guia.tsx`, `MaestroAvatar.tsx`, `Atril.tsx`, `api/guia.ts` (viven
  en historial git). La env `GEMINI_API_KEY` de Vercel quedó sin uso (opcional limpiarla).
  El **LienzoModal sobrevive**: se abre con el botón "dejá tu huella →" del muro; cupo
  3/día, `/api/huellas`, `/api/borrar` y admin `?llave=` intactos.
- **LineaDeVida.tsx** (reemplaza al guía): rail fijo derecho, fill ember = % de scroll,
  6 nodos (el latido / manifiesto / lo que está latiendo / bitácora / muro / se completa
  el ciclo), el activo late `heartbeat`; click navega con `scrollTo` (NO scrollIntoView);
  oculto <760px.
- **Hero 3D CSS puro**: wordmark extruido (8 capas text-shadow tonos brasa) + parallax
  con el cursor (`[data-depth]`, rAF); click en "pulso" redibuja el latido y suelta ráfaga
  de chispas (evento `pulso:chispas`). **Latido nuevo** en `Latido.tsx` (único dueño del
  path ECG, exporta `LATIDO_PATH`): doble trazo — base ember 0.55 (drawbeat+beatglow) +
  "rayito" #FF2412 que viaja (pulsetravel 1.8s) y late IRREGULAR (raybeat 3.7s). Clavado
  sobre "ul": left 24.5% / top 24% / width 55% (regla dura). Bio del hero NUEVA (literal
  del addendum: "Creo mundos, sistemas, formas de contar…").
- **UniversoFondo.tsx**: grilla milimetrada + luz cálida respirando (worldbeat 3.7s, el
  mismo ritmo irregular) + grano feTurbulence + 14 motas que viajan/titilan + 2 cometas +
  "latidos perdidos" (cada 22s un mini-ECG se dibuja en posición aleatoria, JS).
- **14 tarjetas** (`proyectos.ts`, tipo nuevo: +`kicker`/`imagen`/`footNote`, −`retazo`/
  `tinte`): las 8 de v2.6 + rwa yield protocol, botpass, yieldvault & asyncvault,
  scraping & arbitrage agents (→ crypto-arb-monitor), trading alert system (privado),
  telegram broker bot (privado), futures trading bot (privado). **ulises deco EXCLUIDA**
  por ahora (vuelve con estado 'en construcción' cuando Guille lo pida). Imagen con
  filtro **"tinta del taller"** (grayscale+sepia+hue-rotate cálido); la original a color
  SOLO en `Lightbox.tsx` al click. Tilt 3D al hover (pointer fine). pulso de sol tiene
  descripción nueva (fabricante B2B de fragancias, KV, 17 empresas) — dictamen heredado
  del handoff.
- **futures trading bot: PUBLICADO el 30/07** (`'</> código'` con link a
  `github.com/guillemustafa-ux/crypto-trading-bot`). Antes hubo que cerrar la API de los
  DOS bots — ver la sección "Seguridad de los bots" abajo.
- **Bitácora** ("Lo que fue pasando"): chips de tipo (hito ember / proceso mostaza /
  resultado verde), captura en ventana con tinta + lightbox, terminal + anotación Caveat
  para tipo proceso. `bitacora.ts` (parser) NO cambió.
- **ChispasCursor.tsx** (reemplaza AgujaCursor): estilete de luz — chispas que caen y se
  apagan (lightfade), umbral 15px, cap 50 nodos, DOM imperativo.
- **SeccionHeader.tsx**: kicker mono `[ 0N // nombre ]` + cursor blink + ornamento de
  circuito con luz (circuitflow) en las 4 secciones.
- **Reveal one-shot** (App.tsx): la sección aparece al entrar al viewport y SE QUEDA
  (antes aparecía/desaparecía).
- Todo el movimiento respeta `prefers-reduced-motion` (kill-switch CSS en base.css +
  guards JS con `useReducedMotion.ts`); foco visible ember; `::selection` ember.
- OJO CSS heredado: shorthand `animation` SIEMPRE con nombre (el minificador colapsa el
  anónimo a `animation:none`) — centinela comentado junto a los keyframes.
- Capturas: `capturas/v3-hero-desktop-1280.png`, `v3-completo-desktop-1280.png`,
  `v3-mobile-390.png`.

## Seguridad de los bots (30/07/2026) — fuera de pulso-web, pero condicionó la vidriera

Para poder publicar `crypto-trading-bot` hubo que cerrarle la API. En el camino apareció
algo peor: **`crypto-spot-bot` estaba vivo y con la API abierta**, y su `POST /exit-all`
liquidaba TODAS las posiciones sin pedir nada. Los dos bots operan en **testnet**
(`isTestnet: true`), así que nunca hubo plata real en riesgo — sí el experimento público
de 6 meses.

- **Patrón compartido** (`src/auth.ts` + `src/env.ts` en cada repo): guard Bearer con
  comparación en tiempo constante, 503 si falta `ADMIN_TOKEN` (nunca abre por omisión),
  `isTestnet()` como única lectura de `BYBIT_TESTNET` con limpieza de comillas (antes eran
  7 lecturas sueltas con `.trim()`: una env var con comillas podía hacerle creer al bot que
  estaba en testnet), y `POST /config` que solo acepta claves conocidas y del mismo tipo.
- **trading-bot**: públicos quedan `/` (HTML sin datos) y `/ping`; el dashboard pide el
  token por prompt y lo guarda en sessionStorage.
- **spot-bot**: su dashboard se arma en el servidor (el HTML ya trae balance y holdings),
  así que ahí la sesión va por **cookie** HttpOnly + Secure + SameSite=Strict, con pantalla
  de acceso y `POST /login`. SameSite=Strict además corta el CSRF hacia `/exit-all`.
  **No tenía git**: se le hizo `git init` con `.gitignore` (el `.dev.vars` con las API keys
  quedó fuera, verificado). Sin remoto — vive local.
- Los dos tienen su `ADMIN_TOKEN` cargado como secret y deployados; 11 verificaciones
  contra producción en verde por bot (401 sin token, 200 con token, dashboard funcionando).
- **Los tokens los tiene Guille** (se los pasé en el chat del 30/07). Si se pierden:
  `npx wrangler secret put ADMIN_TOKEN` en la carpeta del bot y listo.

## Pendientes

1. Guille: pegar la URL en la bio de IG (@pulso.envozalta) — reemplaza el link a Pulso Cripto.
2. FormSubmit: al llegar el primer mail, activar la cuenta y reemplazar el mail plano del
   endpoint en `MailCTA.tsx` por el alias random que dan (no dejar el Gmail expuesto).
3. **pulso-marca/IDENTIDAD.md quedó MINTIENDO**: describe papel, tela e hilo de sisal, y el
   sitio ya es carbón y brasa (v3 taller nocturno). Registrar la v3 allá.
4. Decisión de Guille pendiente: ¿renombrar la tarjeta "aa smart wallet" a algo menos críptico?
5. **og-pulso.png sigue siendo crema** — rehacer la imagen OG en la estética carbón/brasa.
6. **ulises deco**: reincorporar la tarjeta (estado 'en construcción') cuando Guille lo pida.
7. **Bugs de los bots que siguen abiertos** (documentados en la AUDITORIA-SEGURIDAD.md de
   crypto-trading-bot, ahora pública): C2 en trading-bot y A1 en spot-bot — una posición
   abierta en un símbolo que se deshabilita (o que rota fuera del set activo) queda en KV
   **sin que nadie evalúe su stop-loss**. El arreglo tiene que unir los símbolos activos
   con los que tengan holding en KV, pero SEPARANDO gestionar-salida de buscar-entrada: si
   se suman sin más, el bot abriría posiciones nuevas en símbolos apagados. También siguen
   abiertos C1 (`marketUnit` en Market BUY de spot — ojo: aplica SOLO al spot-bot, el
   trading-bot usa `category: 'linear'` donde qty ya es cantidad base) y A5 (compra sin
   lock en spot).
8. Ubicar el código de "trading alert system" (dhan) y "telegram broker bot" (xm) — no
   están en GitHub ni en carpetas visibles; si se publican, sus tarjetas pasan a link real.
   Son las 2 tarjetas que siguen en 'privado'.
10. El dashboard del spot-bot dice "código 100% público en GitHub" pero ese repo sigue
    siendo local, sin remoto. O se publica, o se corrige el copy.
9. La cuenta pendiente del manifiesto v2 en afirmativo (versiones A/B de voz-de-marca)
   quedó vigente — el texto portado sigue siendo el v2.1 literal.

Dictamen del guardian-de-marca (17/07): copy APTO para deploy con correcciones YA aplicadas
en `proyectos.ts` (Pulso Cripto: evidencia en vez de promesa de Play; ulises deco: sin deficit
framing). "PULSO · de Sol" apto tal cual; manifiesto, hero, footer y bitácora aptos.

## v4 «nítido» — 28/12/2026 (manda sobre lo que diga v3 más arriba)

Guille, 28/12/2026: la portada tiene que quedar «con la misma estética» que la auditoría y
«todo pulso más definido, que nada quede esfumado».

- **Prohibido:** sombras con desenfoque, resplandores, `blur`, `drop-shadow`, degradados,
  máscaras, grano y apariciones por opacidad. Sí: líneas de 1px, colores sólidos y relieve sólido.
- **Compartido en `src/styles/base.css`** por la portada y las páginas de oferta: `.barra`,
  `.marca`, `.kicker`, `.boton`, `.link-mono`, `.lectura`. Se cambia ahí, no en cada página.
- Filas con regla en vez de cajas. `--ceniza` es `#d1c7b8` en todo el sitio.
- Se fueron: luz de fondo, grano, motas, brasas, fugaces, latidos perdidos, piso en perspectiva,
  circuito de los títulos, reveal e inclinación 3D de las tarjetas.
- Imágenes de proyectos: `.webp` de 1000×625, con lo tenue llevado a negro. Diez salen de
  miniaturas de 313 px ampliadas: reemplazarlas si aparecen las originales.
- Cursor de la portada: lapicera pluma fina, 24 px (pedido de Guille, 28/12). Sin rastro al mover; las chispas
  solo saltan al tocar el logo.

## El muro se quitó (28/12/2026)

Decisión de Guille: la opción de dibujar «ya no va, así como está por lo menos». Se fueron
`Muro`, `LienzoModal`, `pincel.tsx`, `api/huellas` y `api/borrar`. Lo de arriba sobre el muro
es historia; para otra versión, recuperarlo del historial de git. La huella guardada sigue en Vercel Blob.

## El muro, tercera versión (01/01/2027)

Guille: «La onda hippie no va acá», «Es más futurista» y sin la pluma del mouse. Se fueron ladrillos,
sogas, broches, postales de papel y el dibujo «Del primer muro» (`PRIMERA`, fijo en `Muro.tsx`).

- Cada mensaje dibuja su línea (`src/lib/pulso.ts`): vocales suben, consonantes bajan, espacio a cero.
  La última va en grande sobre una banda de brasa (excepción acordada a «ember, jamás área»).
- Puntero: flecha con un símbolo de matemática que cambia al moverse (`PunteroMate.tsx` y `base.css`).
  Reemplaza a la lapicera pluma en toda la portada.
- Lo demás sigue igual: `/postcards` del Worker `agente-consultas` y el visto bueno en Telegram.

## La página profesional, unificada (01/01/2027)

`/en|es/backtest-audit/` suma lo bueno del portfolio viejo. `src/backtest-audit/page.css` cambia los colores solo ahí
(negro, rojo, blanco y plateado, de la guía de marca). El fondo que se aclara con el mouse lo pidió Guille: es la excepción a «nítido».

- **Sale un script:** una entrada arriba de todo en `scripts-list.ts`. Cambia la lista y la cuenta en los dos idiomas.
- **Cambia un dato de Upwork o TradingView:** `figures.ts`, con la fecha de lectura.
- **Reseñas:** en los dos `index.html`, sección `#reviews`. Textuales, con su traducción en castellano.
- `#checklist`, `#losing-streak`, `#audit`, `#price` y `#free-audit` están enlazados desde perfiles y desde el asistente: no se renombran.
