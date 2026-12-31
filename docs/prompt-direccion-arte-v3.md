Necesito una nueva dirección de arte para PULSO, la web del canal build-in-public de un
desarrollador argentino. La web ya existe y funciona; lo que cambia es la piel visual, no
la convicción ni el contenido.

## Qué es PULSO

Un taller con la puerta abierta. Guille muestra sus proyectos como están en este momento
— mientras se rompen, mientras los arregla, mientras arrancan por primera vez. Trabaja con
un equipo agéntico de IA y lo dice sin vueltas. Voz rioplatense, primera persona, cero
hype, cero promesa de rentabilidad.

Tagline: "Se construye en voz alta"
El nombre viene del latido: lo que está vivo y en proceso.

## Qué se conserva (innegociable)

1. **El símbolo del latido**: un trazo continuo, irregular, hecho a mano — nunca la onda
   perfecta y repetitiva de un monitor de hospital. Se superpone sobre las letras "ul" del
   wordmark "pulso" (minúsculas). Path de referencia (viewBox 150x50):
   M0 28 L38 28 L48 10 L62 44 L76 18 L86 28 L150 28
   Se dibuja de izquierda a derecha en ~0.8s y late a su propio ritmo, estable (1.8s).
2. **El ember #FF5B35** como firma cromática. Es el único color que nunca cambia entre
   modos. Puede acompañarse de otros, pero sigue siendo la firma.
3. **El tono**: bitácora hablada frente a amigos que también construyen. Nada de lenguaje
   de producto financiero, nada de "revolucionario", nada de métricas infladas.
4. **La hospitalidad**: el visitante no es audiencia, es alguien que entra al taller
   mientras se trabaja. Hay elementos donde deja su huella (dibuja y la cuelga en un muro).

## Qué cambia

La dirección de arte actual es deliberadamente artesanal: fondo de papel crema (#F3ECDD),
tinta café (#221A12), trama de tela tejida, tarjetas colgadas de un hilo de sisal con
broches y alfileres, tipografía manuscrita (Shantell Sans), cursor con forma de aguja que
deja puntadas de hilo.

Quiero moverme a una estética **futurista** — más técnica, más nocturna, con más
profundidad — sin perder la calidez ni volverme una landing cripto genérica.

## Los dos problemas de diseño que hay que resolver de verdad

**Problema 1 — la diferenciación con la hija.**
Pulso Cripto (un proyecto propio del canal) YA ES violeta #7c5cff / turquesa #1ECBC0,
oscura, glassy, neón — lenguaje de producto financiero. La identidad actual del canal se
construyó explícitamente en oposición a eso, para que la madre no se confunda con la hija.
Si el canal se vuelve "oscuro futurista" sin más, se come esa diferenciación.
Necesito una propuesta que sea futurista pero con una cara propia y distinta de la de
Pulso Cripto. El turquesa #1ECBC0 queda reservado: aparece SOLO como filete de 2-3px bajo el
badge "nació en pulso". Nunca como color del canal.

**Problema 2 — qué pasa con Apeles.**
El sitio tiene un maestro acompañante llamado Apeles (homenaje al pintor griego de "ni un
día sin una línea"): un viejito pintor dibujado a línea en SVG, con boina ember y delantal
manchado, que parpadea, se mece, pinta en un caballete y conversa por chat (agente de IA).
Es la pieza más querible del sitio y no se elimina. Necesito una propuesta de cómo se ve
Apeles en la estética nueva sin volverlo un robot ni un asistente corporativo — sigue
siendo un maestro artesano, aunque el taller ahora sea otro.

## Inventario: todo lo que la dirección de arte tiene que cubrir

Es una single page. Secciones, en orden:

- **Hero** — wordmark "pulso" con el latido encima, centrado vertical (~66vh), bio corta y
  tagline manuscrito.
- **Manifiesto** — 5 párrafos de texto, el arranque es "Pulso: un taller con la puerta
  abierta...".
- **Proyectos** ("// Lo que está latiendo") — 8 tarjetas. Necesitan distinguir tres cosas:
  (a) trabajo terminado vs. trabajo en proceso; (b) estados: live / en construcción /
  privado / código; (c) dos casos especiales: un badge "nació en pulso" con filete turquesa,
  y un lockup "PULSO · de X" para mini-proyectos hechos para otra persona.
  Cada tarjeta tiene: título, descripción, chips de detalle técnico, link y estado.
- **Bitácora** — entradas cronológicas de tres tipos (hito / proceso / resultado), algunas
  con captura de terminal y una anotación manuscrita señalando algo.
- **Muro de huellas** — grilla de dibujos hechos por visitantes, en vivo.
- **Footer** — CTA para dejar el mail.

Elementos flotantes y de interacción:
- **Atril** (fijo arriba a la derecha): abre un lienzo modal donde el visitante dibuja o
  escribe y lo cuelga en el muro. Tiene ajustes de pincel: paleta, grosores, tramas.
- **Apeles** (fijo abajo a la derecha): avatar + chat, con un caballete al lado donde pinta
  dibujitos dedicados pincelada por pincelada.
- **Recorrido del taller**: 5 etapas que el visitante completa (leer el manifiesto, ver las
  obras, leer la bitácora, pintar, dejar su huella). Al completarlas, Apeles le pinta una
  estrella.
- **Cursor**: hoy es una aguja que deja puntadas de hilo ember que se desvanecen. En la
  estética nueva necesita un equivalente — algo que deje rastro al transitar.
- **Movimiento**: hay reveal al scroll y microanimaciones. Todo respeta
  prefers-reduced-motion.

## Reglas duras

- Nada que suene a hype financiero, "100x", promesa de ganancia. Pesa doble porque hay
  proyectos cripto.
- El turquesa #1ECBC0 solo bajo el badge "nació en pulso".
- Accesibilidad: contraste real, foco visible, todo el movimiento cancelable por
  prefers-reduced-motion.
- Sin dependencias externas de CSS/JS por CDN: la web es Vite + React 19 + CSS plano (sin
  Tailwind, decisión deliberada). Lo que propongas tiene que poder portarse a CSS plano con
  tokens.

## Qué necesito de vuelta

1. **Concepto visual madre** en una frase — el equivalente futurista de "un latido a mano,
   no un monitor de hospital". Y qué se descarta deliberadamente, y por qué.
2. **Paleta completa** con hex y rol de cada color, incluyendo cómo convive con el ember y
   cómo se diferencia de Pulso Cripto.
3. **Tipografía** (títulos / cuerpo / mono / acento manuscrito o su reemplazo), con
   justificación — no defaults sin razón.
4. **Materialidad y fondo**: qué reemplaza a la trama de tela y al grano de papel.
5. **Anatomía de la tarjeta de proyecto** resolviendo los 4 estados y los 2 casos
   especiales.
6. **Propuesta para Apeles** en la estética nueva.
7. **Propuesta para el cursor** y el rastro al transitar.
8. Un **HTML autocontenido** que muestre todo esto renderizado: paleta, tipos en uso,
   wordmark con el latido, la grilla de tarjetas con sus estados, y el hero.
