Leyenda: ✓ hecho · … en curso · — no aplica · (vacío) pendiente

| Tema | Materia | Contenido | Figura | Interactivo | 3D | Video | PDF |
|---|---|---|---|---|---|---|---|
| prensa-hidraulica | física | ✓ | ✓ (2.5D+ Anatomy, plus/) | ✓ | premium-hero (WebGL) | ✓ (28 s) | |
| principio-de-arquimedes | física | ✓ | ✓ (SVG 2.5D+) | ✓ (2.5D+ · antes v1 2D y v2 2.5D) | — | | |
| tiro-parabolico | física | ✓ | ✓ (SVG del generador) | ✓ (2.5D+, plus/) | — | | |
| leyes-de-newton-1 | física | ✓ | ✓ (SVG del generador) | ✓ (2.5D+, plus/, pantalla completa) | — | | |
| leyes-de-newton-2 | física | ✓ | ✓ (SVG del generador) | ✓ (2.5D+, plus/, pantalla completa) | — | | |
| leyes-de-newton-3 | física | ✓ | ✓ | ✓ plus | — | pendiente | pendiente |
| caida-libre | física | ✓ | ✓ (SVG del generador) | ✓ (2.5D+, plus/) | — | | |
| gravitacion-universal | física | ✓ | ✓ (SVG del generador) | ✓ (2.5D+, plus/) | — | | |
| conservacion-de-la-energia | física | ✓ | ✓ (SVG del generador) | ✓ (2.5D+, plus/) | — | | |
| cantidad-de-movimiento | física | ✓ | ✓ (SVG del generador) | ✓ (2.5D+, plus/) | — | | |
| calor-y-temperatura | física | ✓ | ✓ (SVG del generador) | ✓ (2.5D+, plus/) | — | | |
| ondas | física | ✓ | ✓ (SVG del generador) | ✓ (2.5D+, plus/) | — | | |
| ley-de-ohm | física | ✓ | ✓ (SVG del generador) | ✓ (2.5D+, plus/) | — | | |
| reflexion | física | ✓ | ✓ (SVG del generador) | ✓ (2.5D+, plus/) | — | | |
| refraccion | física | ✓ | ✓ (SVG del generador) | ✓ (2.5D+, plus/) | — | | |

## Rutas por tema (convención)
- Contenido: `contenido/<materia>/<tema>.md`
- Datos del interactivo: `contenido/<materia>/<tema>-interactivo.json`
- Figura SVG: `contenido/<materia>/img/<tema>.svg`
- Interactivo 2D: `plantilla/interactivos/<tema>/` (index.html, estilos.css, <tema>.js)
- 3D (opcional): `plantilla/interactivos/<tema>/3d/`
- Video (composición): `plantilla/videos/<tema>/` · MP4: `contenido/<materia>/video/` (fuera del repo)
- Script de figura Anatomy (solo temas estrella): `plantilla/figuras/<tema>.mjs`

## Notas por tema
- **prensa-hidraulica** (tema modelo): sus datos están en `contenido/fisica/prensa-interactivo.json`
  (excepción a la convención; no renombrar fuera de una tanda). Publicado en
  https://codicevivomx.github.io/plantilla/interactivos/prensa-hidraulica/
  Experimentos Anatomy: `premium/` (lámina 1) y `premium-hero/` (✓ 25-oct: gato hidráulico en corte
  + modo 3D que se carga al tocar; script `plantilla/figuras/prensa-hidraulica-hero.mjs`; 3D a ~20 fps
  en perfil celular). Vigilante de fps agregado 26-oct: 33 ms durante 2 s → (1) canvas 1.5 → 1,
  (2) `uLite` (ruido de 4 capas → 1 y se saltan los conductos apagados), (3) WebGL apagado y
  respaldo SVG; sin partículas en esta lámina; ganchos `window.__phFps`. Probado a 390 px y
  CPU 4× en claro y oscuro. Celular real probado 27-oct: todo bien salvo el 3D, que dejaba de
  responder al arrastre después de soltar (también en PC); arreglado en fix/premium-hero-3d
  (probado en PC y celular). Celular real: fluido, sin defectos. Sin comprobar: parpadeo al bajar al nivel 1 y pausa al
  salir de pantalla. Pendiente: auditoría 3D completa y 8 avisos de continuidad en la base 3D.
- **principio-de-arquimedes**: v1 (2D códice) en `plantilla/interactivos/principio-de-arquimedes/`;
  v2 (2.5D fusión códice + moderno) en `.../principio-de-arquimedes/v2/`. Encuesta IG (11 votos):
  fusión 6, 2D 4, moderna 1. La v2 trae el contenido dentro del index.html (aún no lee el JSON).
- **tiro-parabolico**: primer tema hecho con la 2.5D+ partiendo del generador de la prensa.
  Generador `plantilla/figuras/tiro-parabolico-2_5d.mjs` → `plantilla/interactivos/tiro-parabolico/plus/`
  (132 KB, 1 ronda). Costo: 4 % sesión (82 → 86 %), <1 % semana (9 → 9 %), Opus 5.5.
  37° y 53° usan los valores del examen (campo `aproximaciones`); los demás ángulos, la calculadora.
  El CSS de página va copiado de la prensa dentro del generador (pasará a piezas compartidas).
  Pendiente: salida `.svg` fija (6b).
- **leyes-de-newton-1** (primera ley, inercia): 2.5D+ partiendo del generador de tiro, dibujo nuevo.
  Generador `plantilla/figuras/leyes-de-newton-1-2_5d.mjs` → `plantilla/interactivos/leyes-de-newton-1/plus/`
  (151 KB) y `contenido/fisica/img/leyes-de-newton-1.svg` (figura fija, del mismo generador). 2 rondas.
  Lámina: disco con lanzador de resorte, pista con tramo de fricción μ, regla y marcas estroboscópicas
  (cada 0.2 s de tiempo real); 9 rótulos. Interacciones: Empujar por fases (contacto → suelta →
  desliza → se detiene o sigue), deslizadores v₀ y μ, trampa con fantasma («si moverse necesitara
  fuerza»), predice con μ = 0, recorrido automático que no revela d.
  Escala: ventana de 14 m; la cámara sigue al disco y la regla se desplaza; barra 0 → d abajo;
  cámara rápida ×N (se indica) si el frenado dura más de 6 s. Campos nuevos en el JSON: `escena`,
  `prediccion` y textos de `figura`/`controles` (los existentes sin cambios).
  Primer tema con **pantalla completa** (modo lámina): ver tarea de piezas compartidas.
  Costo: inicio no anotado; Opus 5.5.
  Pendiente: probar pantalla completa en Android e iPhone reales.
- **leyes-de-newton-2** (segunda ley, F = m·a): 2.5D+ partiendo del generador de leyes-de-newton-1, dibujo nuevo.
  Generador `plantilla/figuras/leyes-de-newton-2-2_5d.mjs` → `plantilla/interactivos/leyes-de-newton-2/plus/`
  (188 KB) y `contenido/fisica/img/leyes-de-newton-2.svg` (figura fija, del mismo generador). 2 rondas (plan + ajustes).
  Lámina: caja con pesas de 1 kg sobre riel de aire (sin fricción), dos dinamómetros enganchados (F₁ derecha,
  F₂ izquierda), traba, soplador, regla con signo, cronómetro y velocímetro; 10 rótulos.
  Interacciones: Soltar por fases (listo con traba → suelta → acelera → pausa en t; la caja no frena),
  deslizadores F₁, F₂, m y t (con la toma en pausa, t recorre el movimiento), trampa con fantasma que
  acelera solo con la fuerza mayor, predice con las 4 opciones del paso 1, recorrido automático que mueve
  los dinamómetros sin soltar ni revelar a.
  Signos: F₂ > F₁ → flecha neta y caja a la izquierda; F₁ = F₂ → «F neta = 0 → a = 0 (1.ª ley)».
  Escala: ventana de 12 m; la cámara sigue a la caja hacia los dos lados y la regla se desplaza; barra 0 → x.
  Sin cámara rápida (t ≤ 3 s, tiempo real). Campos nuevos en el JSON: `escena`, `prediccion` y textos de
  `figura`/`controles` (los existentes sin cambios).
  Costo: inicio no anotado (≈ 10-15 % sesión, estimado); Opus 5.5.
  Pendiente: probar pantalla completa en Android e iPhone reales.

## Experimento lámina premium (rama experimento/anatomy-premium, cerrado 26-oct-2026)
Anatomy sí hace 3D interactivo (premium-hero de la prensa). Guía resultante: docs/estilo-premium.md.
Premium solo para ocasiones muy especiales, como máximo una cada 1-2 semanas.
Pendiente: confirmar con otra lámina las reglas marcadas «nuevo» en estilo-premium.md (zoom y arrastre).

## Pendiente para Claude Code
- [x] premium-hero (prensa): el 3D no respondía al arrastre tras soltar. Arreglado: el bucle se detenía y nada lo reactivaba; ahora pointerdown y el temporizador de 4 s llaman a run(). No lo causó el vigilante. Pendiente menor: cancelar el temporizador anterior en up().
- [ ] Script de PDF carta reutilizable: lee `<tema>.md` + `img/<tema>.svg`; Gato lo corre por tema.
- [ ] Plantilla de video reutilizable a partir de `plantilla/videos/prensa-hidraulica/`; Gato renderiza por tema.
- [ ] Menor: renombrar `prensa-interactivo.json` → `prensa-hidraulica-interactivo.json` y actualizar sus referencias.
- [ ] Sacar las piezas compartidas del generador de la prensa 2.5D+ (tokens fusión + grises cálidos,
  CSS de página, lógica común) y que prensa, tiro-parabolico, leyes-de-newton-1 y leyes-de-newton-2 las importen.
  Arquímedes se rehace en 2.5D+ después.
  Incluir la **pantalla completa** («modo lámina») como pieza compartida. Origen:
  `plantilla/figuras/leyes-de-newton-1-2_5d.mjs` (bloque «Pantalla completa», CSS `.modo-lamina`,
  HTML #pantalla / #completa / #cerrar / #compacto). Hace: botón ⛶ → lámina a toda la pantalla
  con controles compactos (los mueve y los regresa); requestFullscreen + orientation.lock("landscape")
  en Android; capa fija + aviso «gira el teléfono» en iPhone; zoom 1×–4× con pellizco o Ctrl+rueda,
  arrastre con zoom, doble toque/Esc vuelve a 1×; Esc o ✕ para salir. Cada lámina solo dice qué
  controles (ids) van al modo compacto. Aplicarla a prensa y tiro. Idea para vertical: zoom ~2×
  siguiendo la pieza que se mueve.
- [ ] Menor: salida `.svg` fija en el generador de tiro (6b), como ya la tiene leyes-de-newton-1.
- [ ] Modelos 3D «taller» de caída libre · El salto (`plantilla/modelos/caida-libre/`, un .glb por modelo, script bpy
  en `fuentes/` que lo regenera con `blender -b --factory-startup -P`, PNG de vista previa y `ver.html` con toon de
  2 tonos + contorno). `.blend` fuera del repo (`Documents\codice-blender\caida-libre\`).
  - [x] avioneta (22-nov-2026): 2 036 triángulos, hélice/puerta/interior aparte, origen en centro de masa.
  - [x] paracaidista (22-nov-2026): 2 264 triángulos, 18 huesos (con `enganche` sobre la mochila para el
    paracaídas), acciones «parada», «arco» (cactus) y «vertical» (solo rotación, LINEAR). Cuerpo, arnés,
    esqueleto y poses en `fuentes/persona.py` (lo hereda el tándem). `ver.html`: botones por pose,
    «Todas las poses» y vista «Debajo». `.blend` renombrado a `caida-libre.blend` (una escena por modelo).
  - [x] tándem (22-nov-2026): 4 480 triángulos, 36 huesos. Instructor (menta, casco gris, mochila grande,
    `enganche`) y alumna (`alu_*`, #E3B95A) en un esqueleto; raíz «centro» en el centro de masa de los dos.
    Acciones «arco» (piernas de la alumna entre las del instructor) y «vertical» (instructor en los
    mandos, alumna sujeta la pechera).
  - [x] paracaídas (22-nov-2026): 1 164 triángulos, vela de 9 celdas en arco (4.8 m), cuerdas A/B/C, bandas,
    frenos y mandos. Origen = punto de enganche (se cuelga del hueso «enganche»). Celdas en materiales
    `vela_1/2/3` (recolorear con `colorearVela()` de `ver.html`). Acción «abrir» 1.5 s con morph targets:
    bolsa (0 s) → haz largo con cuerdas estiradas (0.5 s) → vela inflada (1.5 s). `ver.html`: «Montaje»
    (paracaidista + tándem con sus paracaídas, el del tándem 1.3× y azul) y `?t=` para congelar un instante.
  - Nota para la lámina: la vela se alinea al cuerpo con la rotación de reposo de `enganche` (ver `montaje()`).
- [x] Lámina «Caída libre · El salto» (taller, boceto 9 con modelos reales, 22-nov-2026, aprobada por Gato con 3
  arreglos de encuadre hechos: toma 5 encuadrada por fórmula (`llenadoRevelacion`), compensación de la hoja en
  pausas solo en celular, título «3 500 m» arriba de la avioneta):
  `plantilla/interactivos/caida-libre/taller/` (`index.html`, `estilos.css`, `taller.js` director, `datos.js` evaluador
  de `plus/`, `mesa.js` mesa e instrumentos, `escena.js` 3D, `toon.js`, `etiquetas.js`, `respaldo.webp`). El 3D
  (three + .glb) se carga al tocar «Ver la escena»; antes, imagen fija de la escena inicial. Números: bloque nuevo
  `taller` del JSON + `lecturas.formulas` + `prediccion` (n = 3). Etiquetas en HTML que no se enciman; en las pausas (solo celular) la
  cámara sube lo que tapa la hoja. three r187 en `assets/js/vendor/three-r187/`; fuentes Geist, Geist Mono y Bricolage
  en `assets/fuentes/` (Caveat de `laminas2/`). Peso: 218 KB gzip al abrir + 380 KB al tocar. En la lámina la avioneta
  vuela sin la hoja de la puerta y las personas van al 92 % de la escala de la avioneta (caben en el estribo).
  Pendiente menor: aligerar fuentes (Bricolage 77 KB y Caveat 51 KB son casi todo el peso inicial).
- [x] Lámina «El salto» · estuche con el juego del tablero del Taller (rama `lamina/caida-libre-estuche`, 28-nov-2026,
  **solo renders; en espera de OK de Gato**). `instrumentos.py` → pieza `compu` (`inst-compu.webp`, 160 × 190, ESCALA 3):
  la computadora de salto de `taller/fuentes/herramientas.py` a 2.52 u/mm; caja (80, 95) 116 × 146 radio 20, LCD vacía
  x 34–126 / y 58–128 en `C9DCC2` plano (emisión, sin reflejos) con marco negro y marco menta, 3 botones de hule con
  anillo de acero en y 146 (x 48.5 / 80 / 111.5; en 142 el anillo pisaba el marco), correas 55 u de y 0–20 y 170–190.
  `mesa.py`: huecos nuevos en `estuche.webp` y `estuche-v.webp` (velo → caja + correas de la computadora,
  alti → disco + elástico del altímetro analógico); cronómetro y tapa igual. % de cada hueco (left / top / width):
  h → crono 6.82 / 25.8 / 27.1 · compu 37.5 / 27.5 / 27.1 · altia 69.63 / 31.81 / 24.3;
  v → crono 7.27 / 7.04 / 37.95 · compu 54.78 / 8.39 / 37.95 · altia 20.49 / 50.35 / 34.03.
  `inst-velo.webp` e `inst-alti.webp` se quedan.
  ✓ Hecho (claude.ai, 28-nov-2026): velocímetro → pantalla de la computadora de salto y altímetro digital → altímetro
  analógico en su hueco (`mesa.js`, `index.html`, `estilos.css`, JSON con `computadoraMax` 80 y textos). Commit
  «lámina caída libre: pantalla de la computadora + altímetro en su hueco».
  Commit aparte antes: «lámina caída libre: cronómetro a 0.1 s» (cambio de Gato en `mesa.js`).
- [x] Lámina «El salto» versión cine (rama `lamina/caida-libre-cine`, 25-nov-2026; **aprobada por Gato el 26-nov, lista para publicar**): guion de 9 tomas en el bloque nuevo `taller.cine` del JSON (~45 s sin pausas; establecimiento
  desde la tierra, travelling, rampas tiempo real → cámara lenta ×⅓ → real, tilt down con la tierra al fondo, grúa
  final y órbita libre). Reloj de cine en `datos.js` (tiempo de escena → tiempo físico; la física y el cronómetro
  van en tiempo físico). Aviso «Cámara lenta ×⅓», botón «Ir al salto», línea de tiempo de 45 s. `tierra.js`
  (paisaje low-poly en 1 malla), halo y contorno del color de cada segundo, tramos que crecen. `paleta.js`:
  `?paleta=a` (+20 %) y `?paleta=b` (+40 %) aplicadas una vez al cargar (sin filtros). Instrumentos nuevos con
  biseles, cristal y sombra de agujas. 179 fps escritorio / 127 fps con emulación de celular (GPU de escritorio).
  Pendiente: cuando Gato elija paleta, dejarla como predeterminada y regenerar `respaldo.webp`.
  Ronda 2 (25-nov): a y b no convencieron. `?paleta=c` (sat +70 %, contraste +25 %, verde 60 %, cielo y coral +40 %)
  y `?paleta=ajuste` (panel flotante con saturación 0–120 %, contraste 0–50 % y verde 0–100 %; arranca en la c,
  aplica al soltar ~4 ms, muestra la línea para dictar).
  Ronda 3 (25-nov): paleta predeterminada en OKLCH (croma +55 % sin subir L, contraste +20 % con pivote 0.8, verde
  +40 %, cielo +30 %, coral +40 %; recorte a la gama sRGB); `?paleta=neutra` = originales; panel quitado.
  `respaldo.webp` regenerado (29 KB). Pose «parada» agachada con la mano en el montante y estribo movido delante
  del montante (el casco ya no atraviesa el ala); tándem separado 42 cm. `colisiones.js` (`?colisiones=1`):
  300 muestras del guion, 0 choques persona↔avioneta, persona↔velas, sola↔tándem e instructor↔alumna.
  Librea «Aerocódice» (calcas de canvas: «C» del ícono en la cola, AEROCÓDICE, XB-CDV) + franja coral, líneas de
  paneles, remaches, antena y luces en `avioneta.py`. Personas: costuras, hebillas, dedos y altímetro de muñeca;
  vela: costuras y slider; tierra: más verdes, caminos, granjas, huertos. Efectos: tramado en la sombra del toon,
  cielo pintado, líneas de velocidad y viento (44 tiras instanciadas), aleteo leve. Triángulos: avioneta 2 670,
  paracaidista 2 536, tándem 5 024, vela 1 320; escena 19 196. Modelos con meshopt (`fuentes/comprimir.sh`,
  decodificador en `assets/js/vendor/three-r187/addons/libs/`): 657 → 175 KB (gzip 161 → 74 KB).
  fps: 178 escritorio / 128 emulación de celular. Pendiente: medir en celular real y decidir si suben los topes (LOD).
  Ronda 4 (25-nov): tierra natural (parcelas irregulares, bosque y olivo, paleta de la tierra con croma 1.25 y sin
  empujón al verde); volcán al horizonte con bruma horneada; líneas de velocidad blancas, cortas y solo alrededor de
  ella; toma 6 sin nubes encima y con la cinta coral completa a lo ancho (nubes cercanas se mueven ±6 m, en tiempo
  de escena). Clima: perspectiva atmosférica (niebla y pie del cielo azul claro, niebla a 2 300 m), capa de nubes
  baja y alta, velo translúcido que la cámara atraviesa en la toma 5, sombras de nubes (instanciadas) y sprite del
  sol. Nubes unidas en una geometría (2 llamadas por nube). Mesa: lámpara articulada SVG arriba a la izquierda (la
  luz y las sombras salen de ahí). PC ≥ 1000 px: lámina (58 %, sticky) y mesa (42 %, retícula de 6 columnas) lado a
  lado; hoja levantada del ancho de la mesa; celular apilado. `respaldo.webp` regenerado. 0 choques; 178 / 128 fps.
  - [ ] Pendiente: cambiar el ícono de la cola de la avioneta (la «C» del logo no convenció a Gato).
  Ronda 5 (25-nov): mesa recta (cenital) también en PC, por estaciones: tapete con canto, bandeja de papeles
  (cuaderno, milimétrico, post-it, ficha) y estuche de espuma con cronómetro, velocímetro y altímetro en sus huecos
  (SVG animados encima), regla y lápiz en sus ranuras. Lámpara y estuche pre-renderizados en Blender
  (`plantilla/modelos/mesa/fuentes/mesa.py`, Cycles + Freestyle, fondo transparente con sombra, al doble de
  resolución): `lampara.webp` 33 KB, `estuche.webp` 39 KB. Celular: pestañas Instrumentos · Cuaderno · Datos (al
  levantar una hoja se abre Cuaderno). Sin bucle de «cámara de la mesa». 178 fps escritorio / 142 emulación.
  Ronda 6 (25-nov): lámpara nueva de metal gris (reflejos con softbox), ~1.8× y base ancha con canto y bisel, apoyada
  en el tapete con el brazo sobre la bandeja; luz cálida (spot) dentro de la pantalla renderizada como capa aparte
  (`lampara-luz.webp`, alfa = intensidad) que en la página va sobre la bandeja con mezcla screen + multiply (fija).
  Estuche hondo (huecos de 50 cm de modelo, sol más rasante) con tapa abierta 110° y espuma de huevera; versión
  vertical `estuche-v.webp` para celular (instrumentos ~1.5× más grandes, etiquetas de 12 px junto a cada uno).
  Pesos: lampara 58 KB, lampara-luz 23 KB, estuche 50 KB, estuche-v 38 KB. 178 fps escritorio / 137 emulación.
  Ronda 7 (25-nov): herramientas con cuerpo pre-renderizado (`fuentes/instrumentos.py`: crono con corona moleteada y
  argolla, velocímetro, altímetro digital, altímetro analógico 0–4000 m y registrador de cinta; 3–17 KB cada uno) y
  capa SVG animada encima. Crono: aguja principal + aguja de vueltas (1, 2, 3 s) y corona que se hunde al arrancar.
  Altímetro analógico en la tapa del estuche con la nota «45 m ≈ 4° de aguja». Registrador: tira con un punto cada
  0.1 s de tiempo físico (1:3:5 por segundo), escalada para que los 45 m quepan siempre. Cotas 0·5·20·45 m junto al
  video (vertical en PC, franja en celular), cada tramo se llena con su color en su segundo. Todo del JSON
  (`taller.cine.instrumentos`). La mesa solo se redibuja si se ve y en pasos de 0.02 s. fps sin cambio (178 / ~124
  emulación; la versión anterior mide lo mismo hoy).
- [ ] Unificar three.js: las láminas anteriores usan `assets/js/vendor/three.min.js` (r187, sin módulos). La lámina del
  taller y la copia de `ver.html` pueden usar `assets/js/vendor/three-r187/` (módulos); `ver.html` sigue con CDN.
  Llevar `taller/toon.js` (toon de 2 tonos + contorno) a pieza compartida para las siguientes láminas 3D.
- [x] Taller Códice Vivo · Fase 2, lote 2.1 «look dev» (27-nov-2026, **en espera de OK de Gato**): un rincón terminado
  del garaje (losa 4 × 3 m, mesa 2 × 1 × 0.9 m con tapete, lámpara colgante y el diorama de caída libre) en
  `plantilla/modelos/taller/`. Fuentes bpy en `fuentes/` (piso, mesa, lampara-colgante, diorama, `rincon.py` que funde,
  hornea y exporta; `comun.py` con la PALETA de `modelos/mesa/fuentes/mesa.py` + concreto/madera/tapete/esmalte).
  Orden: `diorama.py` → `rincon.py` → `comprimir.sh` → `captura.sh` (PNG = captura de `ver.html` con Chrome sin ventana).
  Taller táctil: 1 malla, 1 material; color de `paleta.png` (256 px, UV 0) × luz horneada en Cycles (foco cálido +
  portón frío por +X + rebote de muros, UV «lightmap», atlas 2048 → `rincon-mesa-luz.webp`, 95 KB, guardado en sRGB
  dividido entre `intensidad_luz` de los extras). Manchas, junta y retícula del tapete son «calcas»: toman la luz de la
  cara de abajo. Diorama sin hornear: avioneta 1:20 de 3/4, maniquí en el estribo (pose «parada», 92 %), 4 nubes;
  toon de 2 tonos + contorno con `toon-paleta.js` (shader de `taller/toon.js` leyendo la paleta). Números: rincón
  1 630 tri, diorama 5 772 tri; en pantalla **4 draw calls y 12 152 triángulos** (con contorno). Peso: 26 KB + 50 KB
  de .glb + 95 KB de luz. fps sin medir en navegador real (el contador está en `ver.html`).
  - v2 «look» (27-nov-2026, **en espera de OK de Gato**): roble claro apagado (`madera`, `madera_bisel`,
    `madera_canto`, `madera_oscura` nuevas en `comun.py`); canto redondo de 1.8 cm en 3 segmentos con brillo
    (portón movido a la diagonal del frente). Atlas = luz × AO (35 cm, fuerza 0.65) × pase EMIT de variación (veta
    procedural ±5 % y manchas del piso suaves, ya sin geometría: `piso.MANCHAS`), con curva de tono A·x/(1+x/B)
    para tener un foco fuerte (sombra nítida de la mesa en el piso, borde 0.54 vs 0.26) sin quemar la cubierta.
    Menos rebote y ambiente. Números: rincón 1 732 tri; **4 draw calls, 12 254 triángulos**. Atlas 222 KB (la veta
    y el AO pesan más que la v1).
  - Lote 2.2, ajuste de look (rama `taller/lote-2-2`, 27-nov-2026, **en espera de OK de Gato**): Gato prefiere los
    colores de la v1. Madera cálida un pelo menos saturada (`C59A6B`, filo `E0BE94`), concreto claro (`C9C4BB`),
    tapete verde intenso (`23875A`). Se conservan AO, canto redondo con filo claro y manchas tenues. Madera con veta
    ±9 % + poro fino (ruido alargado, 0.96-1.03), horneados en el pase EMIT. Luz de vuelta a niveles de la v1 (más
    ambiente y rebote, curva de tono suave 1.0·x/(1+x/4)). Pantalla de la lámpara a 1.1 m sobre la cubierta (boca en
    z = 2.0; florón en 3.6). Números: **4 draw calls, 12 254 triángulos**; atlas 199 KB.
  - Lote 2.2 «cascarón» (rama `taller/lote-2-2`, 27-nov-2026, **en espera de OK de Gato**): garaje-taller de
    12 × 6 m en corte de casa de muñecas. Fuentes nuevas: `cascaron.py` (muros de 3.4 m con zoclo, 3 ventanas altas,
    puerta trasera con ventanita, marco/rieles/tambor del portón, tapanco con 2 postes, barandal y escalera de 6
    peldaños), `cerchas.py` (4 cerchas + larguero), `porton.py` (6 paneles `porton_panel_1…6`, extras
    `cerrado_pos` / `abierto_pos` / `abierto_rot` en ejes de three); `piso.py` pasa a 12 × 6 (4 manchas, 1 junta).
    `rincon.py` arma y hornea todo: mesa en (2.6, 0.2) de three, lámpara colgada del larguero (cable hasta 3.74 m;
    queda 20 cm detrás del centro de la mesa porque el larguero va en z = 0).
    Horneado con techo, muro del frente y muro de la entrada INVISIBLES (oclusores solo para hornear) y portón
    abierto: cielo frío por el portón (área + cielo del mundo), ventanas altas (vidrio transparente al hornear y
    pintado de luz), foco cálido de 110 W y rebote desde el techo. Remate de los muros en color «corte» (luz plena,
    como maqueta). Atlas: `garaje-luz.webp` (2048, cascarón + cerchas, 359 KB) y `rincon-mesa-luz.webp` (1024,
    139 KB). Salidas: `garaje-cascaron.glb` 20 KB, `cerchas.glb` 9 KB, `porton.glb` 9 KB, `rincon-mesa.glb` 26 KB,
    `garaje.png` (todo, portón cerrado) y `rincon-mesa.png` (`?objetivo=rincon`). `ver.html` carga todo, con botones
    para abrir el portón y desvanecer las cerchas. Números: **12 draw calls, 14 194 triángulos** (presupuesto ≤ 12 /
    < 40 k). Sonda del piso: portón 0.78, centro 1.07, fondo 0.61, bajo el tapanco 0.22.
    Pendiente: los paneles abiertos tapan la mesa desde arriba (la página decide la cámara); fps sin medir en
    navegador real.
  - Ajuste del cascarón (27-nov-2026, misma rama, **en espera de OK de Gato**):
    1. Portón ENROLLABLE: sin rieles horizontales; quedan guías verticales, cabezal y tambor (`cascaron.TAMBOR`,
       eje en x 5.45, z 3.30, con soportes). Abiertos, los 6 paneles forman el rollo (hexágono de lado 0.45 m
       alrededor del eje); `abierto_pos` / `abierto_rot` actualizados. `ver.html` ya encuentra los paneles por el
       nombre del nodo (gltfpack deja la malla como hijo sin nombre) y los anima con el botón o `?porton=abierto`.
    2. Mesa en x = 1.8 (z = 0.2) con el diorama; la lámpara queda justo sobre el centro, colgada del larguero con
       una ménsula de 20 cm (`lampara-colgante.MENSULA`), pantalla a 1.1 m sobre la cubierta.
    3. Cerchas de ACERO: tubo cuadrado de 7 cm (5 cm las diagonales), bisel de 4 mm, gris azulado `6F87A3`
       (familia del zoclo), sin veta; larguero de 8 × 10 cm (cara de abajo en 3.80). Mismo trazo y mismo `cerchas.glb`.
    4. Rehorneado con la misma luz; el techo invisible sube a 4.5 m y el rebote a 4.3 m (arriba de las cerchas: si
       no, el larguero salía negro). Halo cálido sobre la mesa nueva (sonda: piso junto a la mesa 1.0, cubierta 1.8).
    Números: **12 draw calls, 15 014 triángulos** (cerchas 1 100 por los biseles). Atlas 307 KB + 132 KB.
- [x] Taller · lote 2.3 «mobiliario» (rama `taller/lote-2-3`, 27-nov-2026, **en espera de OK de Gato**). Un script por
  grupo en `plantilla/modelos/taller/fuentes/` (cada `construir()` devuelve `{"fijo", "lonas", "herramientas"}`):
  `banco.py` (banco corrido 3.75 × 0.68 con tornillo de banco, caja de herramientas y botes), `tablero-sombras.py`
  (tablero perforado 2.7 × 1.2 en 4 × 3: 9 siluetas pintadas + cronómetro, velocímetro y altímetro en 3D colgados
  de su gancho), `muro.py` (corcho con 3 notas y chinches; tablero de breakers con 3 conduit), `anaquel.py` (4
  entrepaños con cajas y PC vieja con CRT), `pizarron.py` (verde con ruedas, girado 20°, «v = g·t» y una parábola),
  `macetas.py` (3 en los alféizares), `llantas.py` (3 apiladas), `lonas.py` (banco de robótica y mesa de química
  con campana y ducto, bajo lona azul) y `tapanco-estantes.py` (estante de libros y estante de historia con manta).
  `rincon.py` hornea 5 mallas con la luz del 2.2: cascarón (2048), mobiliario (2048), lonas (1024), herramientas
  (512) y rincón (1024). Mientras hornea lo demás, las lonas son transparentes (lo de abajo ya trae su luz al
  destaparlo). Pase de variación nuevo: perforaciones del tablero (puntos cada 2.5 cm) y grano del corcho. Las
  herramientas se separan por el atributo de cara «grupo» (`comun.marcar`) y llevan el origen en su centro.
  Ajustes: tambor `50555F` (el negro venía de hornear con los paneles enrollados envolviéndolo: ahora se hornea
  sin paneles) y oclusor de la entrada 50 cm afuera (los postes salían negros).
  Salidas: `mobiliario.glb` 108 KB, `lonas.glb` 12 KB, `herramientas-tablero.glb` 29 KB (objetos `cronometro`,
  `velocimetro`, `altimetro`), atlas `mobiliario-luz.webp` 540 KB (pesado: candidato a 1024 o a calidad 80),
  `lonas-luz.webp` 177 KB, `herramientas-luz.webp` 66 KB; `garaje.png`, `rincon-mesa.png`, `banco-tablero.png`
  (`?objetivo=banco`, sin cerchas). `ver.html` carga todo; botón «Destapar» desvanece las lonas.
  Números: **17 draw calls, 26 056 triángulos** (presupuesto ≤ 20 / < 70 k). fps sin medir en navegador real.
  - Ajustes (27-nov-2026, misma rama, **en espera de OK de Gato**):
    1. Lonas de robótica y química en manta cruda (`lona` `D8D0BF`, pliegues suaves) con etiqueta menta de
       «próximamente» de 18 × 12 cm colgada de un cordón; la lona de robótica sube 4 cm (asomaba la caja). La manta
       coral del estante de historia se queda.
    2. Herramientas del tablero a 1.75× (`tablero-sombras.ESCALA_REAL`), centradas en su lugar, despegadas 2 cm del
       tablero (sombra horneada) sobre su silueta un poco más grande; correa del altímetro acortada para caber en su
       lugar. Mismos nombres y origen al centro.
    3. Atlas a calidad 80 (`rincon.CALIDAD_WEBP`), misma resolución: **1 324 782 B → 552 108 B** (−58 %). El
       cascarón y el rincón no se rehornearon: se recomprimieron desde su .webp de calidad 90 con ffmpeg (libwebp
       q80); mobiliario, lonas y herramientas sí se rehornearon.
    `rincon.py` tiene `--solo A,B`: hornea y exporta solo esas mallas (las demás dan luz, pero sus .glb y atlas no
    se tocan). Números: **17 draw calls, 26 220 triángulos**.
  Ojo: gltfpack cuantiza los dos UV con los mismos límites y pone KHR_texture_transform solo en la paleta; el lightmap
  y el toon copian esa transformación. `OrbitControls.js` r187 agregado a `assets/js/vendor/three-r187/addons/controls/`.
- [x] Taller · lote 2.4 «página» (rama `taller/lote-2-4` desde `taller/lote-2-3`, 27-nov-2026, **en espera de OK de
  Gato**). Página de claude.ai integrada sin cambios de diseño: `taller/index.html`, `estilos.css`, `taller.js`,
  `garaje.webp` (portada fija; el 3D carga al tocar «Entrar»). Usa los .glb y atlas de `plantilla/modelos/taller/`.
  Revisión con `npx serve` + Chrome sin ventana por CDP (412 × 860, render por software):
  · Consola sin errores de la página (solo el 404 de `/favicon.ico` que pide el navegador y avisos del driver por las
    capturas).
  · Las 7 zonas por botón llevan la cámara a su punto y marcan su chip; draw calls de 3 a 11, 10-26 k triángulos.
  · Ficha: tocar el cronómetro en «Herramientas» abre «Cronómetro de bolsillo» con sus datos; ✕ la cierra.
  · Zambullida: tocar el diorama en «Mesa» abre `plantilla/interactivos/caida-libre/taller/?desde=taller`; con
    «atrás» regresa a la zona Mesa con el aviso «Experimento completado: ya tiene su sello», el anillo verde en el
    tapete y `cv-hecho-caida-libre` guardado.
  · Intro del portón en la primera visita: corre y marca `cv-taller-intro`.
  Con render por software (~40 fps) la escala dinámica activó el modo ligero sola. Falta probar en celular real.
- [x] Taller · lote 2.5 «detalle de la mesa» (rama `taller/lote-2-5` desde `taller/lote-2-4`, 27-nov-2026, **en espera
  de OK de Gato**). LOD de cerca de la mesa: `fuentes/mesa-detalle.py` → `mesa-detalle.glb` (45 KB) +
  `mesa-detalle-luz.webp` (2048, calidad 80, 254 KB). Arma la mesa y la lámpara con `mesa.py` y
  `lampara-colgante.py` en el mismo `MESA` (mismo origen y lugar que `rincon-mesa.glb`; `ancla_diorama` en la misma
  posición: en las capturas no hay salto). Detalle:
  · Metal: acero a la vista (`acero_gastado` `8E9398`) en las aristas de las patas abajo (corte a 13 cm), en dos
    tramos del travesaño del frente donde se apoyan los pies y en el labio de la pantalla (72 lados, 7 despostilladas,
    más 3 diminutas en el cono).
  · Madera (pase de variación `material_madera_detalle` en `rincon.py`): veta de dos escalas, tablas de 20 cm con
    su junta y tono propio, cantos gastados más claros (más al frente) y `MARCAS`: anillo de taza, rayón y mancha
    de tinta azulada.
  · En la mitad libre de la mesa: libreta cerrada con liga, lápiz de carpintero, regla metálica (marcas como calca:
    `regla_marca`) y lata con 4 lápices. El tapete y el diorama quedan despejados.
  · Piso cercano: parche de 2.8 × 1.8 m, 1 mm arriba de la losa, con alfa por vértice (`COLOR_0`) que se desvanece en
    40 cm. Ocupa 0.45 del atlas (`ESCALA_UV_PISO`). No se ve costura con el piso del garaje.
  Horneado con la misma luz del garaje: `rincon.py -- --solo Detalle_malla` (cada mesa se hornea sin su gemela; las
  demás, sin la de detalle). Sonda: piso bajo la mesa 0.03 (igual que el garaje), tapete 2.01 (rincón 2.02).
  Colores nuevos en `comun.AL_FINAL`: van DESPUÉS de las celdas de caída libre para no recorrerlas (el diorama no
  se reexporta). `paleta.png` gana 2 celdas.
  `ver.html?objetivo=rincon&detalle=1` usa el detalle en lugar del rincón (`Piso_detalle` transparente con
  vertexColors). Capturas `rincon-mesa.png` y `mesa-detalle.png` con el mismo encuadre (`captura.sh` hace las dos).
  Números: detalle **3 152 triángulos, 2 draw calls**, atlas **254 KB** (presupuesto < 25 k / ≤ 3 / ≤ 300 KB). En
  `ver.html` (encuadre del rincón): 16 → 17 draw calls, 25 314 → 26 760 triángulos. fps sin medir en navegador real.
  Pendiente: que `taller/taller.js` cambie `rincon-mesa.glb` por `mesa-detalle.glb` al entrar a la zona Mesa (la
  página es de claude.ai: no se tocó). → Hecho por claude.ai (commit `6f6da93`, con la cámara por zona).
- [x] Taller · lote 2.6 «objetos héroe» (rama `taller/lote-2-6` desde `taller/lote-2-5`, 27-nov-2026, **en espera de
  OK de Gato**). Herramientas reales, las que usa un profesional:
  · `cronometro`: cronómetro analógico de bolsillo de 55 mm, 30 s por vuelta con marcas de 0.1 s (números rojos
    35-60 de la segunda vuelta) y contador de 15 min; corona estriada con botón, aro y cristal abombado.
  · `computadora`: computadora de salto de muñeca (sustituye al velocímetro de aguja): caja de 46 × 58 × 16 mm, LCD de
    segmentos con velocidad vertical «52 m/s» y altitud 2 350 m, 3 botones de hule y correa con hebilla.
  · `altimetro`: altímetro analógico de muñeca 0-4 000 m (marcas cada 100 m, zona roja 0-1 000 y amarilla 1 000-1 500),
    aguja, bisel estriado y correa de nylon con costura.
  Una sola fuente de medidas: `fuentes/herramientas.py` (versión de lejos y héroe; marco local, medidas reales ×
  1.75). Origen de las dos versiones = `tablero-sombras.origen()` (centro del lugar, a media profundidad): mismos
  nodos y posiciones en `herramientas-tablero.glb` y `herramientas-heroe.glb` (verificado).
  · Lejos: `tablero-sombras.py` usa herramientas.py; siluetas según la huella real (disco, caja y correas) y ganchos
    a la altura real. Rehorneado `--solo Herramientas_malla,Mobiliario_malla`.
  · Héroe: `fuentes/herramientas-heroe.sh` → atlas dibujado en canvas (`texturas-heroe.html`, Chrome sin ventana:
    carátulas, LCD, correa con costura, celdas de material; color 1024 + metal/rugosidad 256, fuera del repo en
    `Documents/codice-blender/taller/`) → `herramientas-heroe.py` → `herramientas-heroe.glb` (texturas WebP dentro).
    2 materiales PBR por objeto: «heroe» (baseColor + metallicRoughness: cromo rug. 0.12, acero 0.32, plástico,
    hule…) y «vidrio» (BLEND, rugosidad 0.03, una cara).
  · Entorno: `rincon.py -- --entorno` renderiza con Cycles `entorno.webp` (1024 × 512, equirectangular desde 25 cm
    frente al tablero, misma luz, techo y muros cerrados, portón abierto; exposición −1.3).
  · Texturas de detalle: `fuentes/texturas-detalle.mjs` (ruido periódico, ffmpeg): `detalle-madera.webp`,
    `detalle-concreto.webp`, `detalle-metal.webp` (512, gris neutro). ver.html las multiplica sobre el color horneado
    según la celda de paleta (madera, concreto, metal) con proyección triplanar.
  `ver.html?objetivo=banco&heroe=1` (héroe + entorno PMREM + texturas de detalle; `?texturas=1` solo las texturas),
  `?objetivo=herramientas` y `?objetivo=herramienta:<nombre>`. Capturas: `banco-tablero.png` y
  `herramientas-heroe.png` (3 acercamientos lado a lado; `captura.sh` los hace con `fuentes/captura-cdp.mjs`, porque
  con `--screenshot` la carga de las texturas dentro del .glb no termina).
  Números del paquete héroe: **18 350 triángulos** (6 562 / 5 770 / 6 018), **6 draw calls**, texturas **106 KB**
  (atlas dentro del .glb 50 KB + entorno 25 KB + detalle 33 KB); `herramientas-heroe.glb` 142 KB. Presupuesto
  < 30 k / ≤ 6 / ≤ 600 KB. En ver.html (banco): 16 → 19 draw calls, 24 124 → 41 454 triángulos. Versión de lejos:
  1 020 triángulos (antes 1 964). fps sin medir en navegador real.
  Pendiente (claude.ai): en `taller/taller.js` la ficha `velocimetro` → `computadora` y, si se quiere, cargar
  `herramientas-heroe.glb` + `entorno.webp` al entrar a la zona Herramientas (como la mesa de detalle).
  → Hecho por claude.ai (commit `879cdb8`: héroe, acercamiento, fichas reales, texturas, estilo ilustrado, brinco).
- [x] Taller · lote 2.7 «escala de juguete + vida» (rama `taller/lote-2-7` desde `taller/lote-2-6`, 28-nov-2026, **en
  espera de OK de Gato**). Cuarto más chico y objetos más grandes y gorditos (sin caricatura):
  · `fuentes/escala.py` (nuevo): una sola fuente del cuarto y de la disposición. Garaje de 10 × 5 (x −5…5, y −2.5…2.5
    de Blender = z de three), muros de 3.0, tirante a 2.8, cumbrera a 3.4; tapanco a 1.6 m con barandal de 0.8;
    portón de 4.0 × 2.3; ventanas a 2.5 m. Mismo orden de zonas. `JUGUETE = 1.3`. Piso, cascarón, cerchas, portón,
    lámpara y todos los muebles leen de aquí.
  · Muebles al ~130 %: mesa de 2.4 × 1.25 × 0.95 con cubierta de 9 cm y canto redondo de 3.5 cm, patas de 9 cm;
    banco de 3.2 m con cubierta de 8.5 cm; anaquel de 1.8 × 2.0; pizarrón al 120 %; tapanco con losa de 16 cm, postes
    y pasamanos gorditos; lámpara de 60 cm de boca; llantas gorditas; lonas, estantes y corcho más grandes; tornillo,
    caja, PC, macetas y objetos de la mesa al 130 % (`comun.incrustar` + `comun.en_punto`: se agrandan sobre su base).
    Herramientas del tablero a 2.1× (antes 1.75×; mismos datos y carátulas), tablero de 3.2 × 1.35. Diorama al 125 %
    (escala del nodo raíz).
  · Objetos sueltos para animar (pivote en su lugar, mismo atlas de luz):
    `lampara_colgante` (pantalla + cable + foco + labio; pivote en el techo, en `rincon-mesa.glb` y en
    `mesa-detalle.glb`, mismo lugar), `helice` (en `diorama-caida-libre.glb`; pivote en su eje, extras `eje` en ejes de
    three; sale del nodo `Helice` de `caida-libre/avioneta.glb` sin tocar ese archivo), `planta_1…3` (en
    `mobiliario.glb`; pivote en la base), `cronometro_aguja` y `altimetro_aguja` (hijas de su herramienta, pivote en el
    centro de la carátula, extras `eje` [0, 0, 1]; en `herramientas-tablero.glb` y en `herramientas-heroe.glb`, mismo
    punto).
  · `zonas.json` (nuevo, lo escribe `rincon.py`): caja del garaje, mesa, ancla del diorama, tablero y cada
    herramienta, pizarrón, biblioteca, historia, próximamente (robótica y química), portón, corcho y pivotes de lo animable,
    en ejes de three.
  · Horneado: gemela y lonas FUERA del render mientras se hornea lo demás (el pase AO ignoraba la transparencia y
    dejaba manchas: p. ej. la libreta sobre la mesa de lejos). Luces recolocadas al cuarto; cielo 3 600 W, ventanas
    280 W y rebote 330 W (el portón es más chico). Sonda: piso al centro 1.03 (antes 1.09), bajo la mesa 0.026 / 0.022
    (garaje / detalle). `mesa-detalle-luz.webp` a calidad 72 (`CALIDAD_POR_ATLAS`): 215 KB.
  · Regenerados: todos los .glb y atlas, `mesa-detalle`, `herramientas-heroe`, `diorama-caida-libre` y `entorno.webp`.
    Capturas: `garaje.png`, `rincon-mesa.png`, `mesa-detalle.png`, `banco-tablero.png`, `herramientas-heroe.png`.
  Números (ver.html): garaje base **25 draw calls, 28 106 triángulos** (presupuesto ≤ 25 / < 50 k; las agujas, las
  plantas y la lámpara sueltas suman 6 llamadas). Mesa de detalle: 3 448 triángulos, 3 draw calls (mesa, parche,
  lámpara), atlas 215 KB. Héroe: 18 350 triángulos, **8 draw calls** (6 + 2 agujas sueltas: se pasa de 6 por pedir
  las agujas aparte), texturas 112 KB. fps sin medir en navegador real.
  Pendiente (claude.ai): que `taller/taller.js` lea sus encuadres de `zonas.json` (las coordenadas viejas de ZONAS ya
  no coinciden con el garaje de 10 × 5), y animar `lampara_colgante`, `helice`, `planta_k` y las agujas.
  → Cambios de claude.ai en `taller.js` guardados en el commit `f372b90` (antes del lote 2.8).
- [x] Taller · lote 2.8 «pasada de detalle» (rama `taller/lote-2-8` desde `taller/lote-2-7`, 28-nov-2026, **en espera
  de OK de Gato**). Vibra: garaje mexicano con alma de artesano; sin fotos ni marcas; todo geometría.
  · De lejos por zona: `mobiliario.glb` = `Mobiliario_entrada`, `_herramientas`, `_pizarron`, `_biblioteca`,
    `_proximamente` (+ `planta_1…3`), todas con `mobiliario-luz.webp`; `lonas.glb` = `Lona_robotica`, `Lona_quimica`,
    `Manta_historia`. Zona de cada pieza en `escala.ZONA_DE` / `ZONA_MACETA` (atributo «zona»; lonas: «lona»).
  · Paquetes de cerca `detalle-<zona>.glb` + `detalle-<zona>-luz.webp`: las MISMAS piezas con `construir(col,
    detalle=True)` (gemelas exactas, mismo origen), horneadas con la misma luz y su gemela de lejos fuera del render
    (el mobiliario se hornea sin esa zona). Sus lonas comparten el atlas: se hornean aparte (con el resto del paquete
    visible) y se juntan con una máscara de sus islas. Plantas y lonas del paquete con los mismos nombres que de lejos.
    `fuentes/detalle.py` (nuevo): letra a mano de trazos propia, garabatos, tornillos, chinchetas, ganchos J, mecate,
    dibujo de banda.
    - entrada: notas escritas a mano (GIS, PILAS AA, v = g·t, SALTO 3, 5 15 25 m), chinchetas de colores; centro de
      carga sin puerta (en las dos versiones) con 10 breakers, palancas y etiquetas escritas; tornillos en las
      abrazaderas del conduit; llantas con dibujo de banda; pernos del portón.
    - herramientas: siluetas con borde pintado, ganchos J sueltos; tornillo de banco con quijadas estriadas, rosca,
      palanca con bolas y pernos; caja con broches y bisagra; brochas y lápices en los botes; trapo; cajonera (en las
      dos versiones) con jaladeras gastadas y etiquetas. Los agujeros del tablero NO son geometría (6 912 agujeros
      pasarían de 13 k triángulos): se hornean a la resolución del paquete.
    - pizarron: marco y repisa de aluminio (las dos versiones), «v = g·t», «g = 10 m/s» y el diagrama de tramos
      (0-3 s, 5-15-25 m) a mano, gis de tres colores, borrador y polvo; anaquel con cajas rotuladas a mano (CABLES,
      TUERCAS, PILAS…) y PC con teclas, ratón y cables.
    - biblioteca: lomos con franjas y títulos dibujados (FISICA, CALCULO, MAPAS…), sujetalibros, lámpara de lectura,
      banquito (las dos versiones) y manta con pliegues hondos.
    - proximamente: lonas con pliegues, amarres de mecate con nudo, etiquetas «PRONTO» y una caja asomando.
  · Plantas (`macetas.py` reescrito): suculenta en roseta, cactus de costillas con espinas y flor, sansevieria de hojas
    largas con borde amarillo; macetas de barro con borde, plato y tierra. `planta_1…3` con su pivote en las dos.
  · `zonas.json` → `"paquetes"`: archivo, luz, `lejos` (Mobiliario_<zona>), `lona` (lista de lonas de lejos que
    reemplaza) y `plantas` (las de lejos que también hay que ocultar).
  · `ver.html?objetivo=<zona>&detalle=1` (con `objetivo=rincon&detalle=1` sigue la mesa de detalle). Capturas
    `<zona>-detalle.png` (5) y `garaje.png`. Colores nuevos al final de la paleta (`comun.AL_FINAL`).
  Números: garaje base **31 draw calls, 29 275 triángulos** (presupuesto ≤ 32). Paquetes (draw calls / triángulos /
  lightmap): entrada 2 / 17 245 / 293 KiB (1 792 px, calidad 68), herramientas 3 / 13 286 / 291 KiB (q72), pizarron 1 /
  10 530 / 256 KiB (q76), biblioteca 2 / 12 686 / 278 KiB (q80), proximamente 3 / 6 750 / 180 KiB (q80); presupuesto
  ≤ 4 / < 25 k / ≤ 300 KB (`TOPE_PAQUETE`: la calidad baja sola hasta caber). fps sin medir en navegador real.
  Pendiente (claude.ai): que la página cambie `Mobiliario_<zona>` + sus lonas y plantas por `detalle-<zona>.glb` al
  entrar a cada zona (con `zonas.json` → `paquetes`).
- [x] Taller · lote 2.9 «KTX2» (rama `taller/lote-2-8`, 28-nov-2026): **herramienta lista, en pausa**. `fuentes/a-ktx2.sh`
  (toktx 4.4.2) → 15 `.ktx2` junto a sus `.webp`: 11 luces UASTC + zstd 18 + mipmaps (sRGB, sin RDO: con
  RDO λ 1 baja solo 20 % y el error máximo sube de 16 a 30 niveles); `detalle-madera|concreto|metal` ETC1S lineal y
  `entorno` ETC1S sRGB, con mipmaps. Orientación por omisión: `ktx info` → `KTXorientation: rd` en las 15. Entrada:
  no hay PNG sin pérdida del horneado (`guardar_atlas` escribe webp directo), así que se decodifican los webp a PNG
  con Pillow en temporal. `paleta.png` intacta. Vendor r187: `KTX2Loader.js`, `utils/WorkerPool.js`,
  `libs/ktx-parse.module.js`, `libs/zstddec.module.js`, `math/ColorSpaces.js`, `libs/basis/` (transcoder .js + .wasm).
  Prueba en Chrome (CDP): las 15 cargan con KTX2Loader (BC7 en escritorio), misma orientación que el webp con
  flipY = false (diferencia media 1–6 niveles; volteada 34–104). Peso y memoria: tabla en `docs/registro-tokens.md`
  (descarga 2.2 → 25.5 MB; memoria de video 184 → 46 MB). Pendiente (claude.ai): `taller.js` con KTX2Loader.
  Decisión de Gato: los `.ktx2` no se suben (`*.ktx2` en `.gitignore`; 12× más descarga y la memoria con webp ya
  está bien gracias a la liberación por zona). Se activa si la memoria pasa de ~250 MB o hay recargas en celulares:
  correr `a-ktx2.sh` y que la página use KTX2Loader.
- [x] Taller · lote 2.10b «Entrada estilo Ghibli» (rama `taller/lote-2-8`, 28-nov-2026, **en espera de OK de Gato**).
  Rebanada vertical: la zona Entrada terminada como referencia de estilo. Arte propio, todo geometría.
  · `fuentes/exterior.py` → paquete nuevo **exterior** (`exterior.glb` + `exterior-luz.webp`, sin gemela de lejos):
    cochera al ras de la losa, banqueta en losas con junta, guarnición, calle, pasto en manchas, barda con remate y
    castillo, bugambilia que la cubre y se descuelga, árbol del vecino con copa de 8 masas redondas, poste con
    cruceta, aisladores, cables hacia atrás y acometida a la mufa (los cables del frente cruzaban el portón: fuera).
  · `fuentes/entrada.py` (zona entrada, lejos y cerca): bici recargada bajo el corcho, escoba, cubeta con trapo,
    calendario con paisaje pintado y fecha encerrada, tapete; hiedra por el poste del portón (cruza el cabezal y
    cuelga adentro, detrás de las guías) y por la ventana del fondo; maceta de piso y maceta colgante de macramé en
    la cercha; hojas secas en el piso. Colores nuevos al final de la paleta (`comun.AL_FINAL`).
  · Viento (opción A, `fuentes/viento.py`): una malla `viento_<paquete>` por paquete con `_PIVOTE` (vec3, espacio
    local de la malla, ya en ejes glTF), `_PESO` (0 base/amarres → 1 punta/media catenaria), `_PIEZA` y `_FASE`
    (al azar por elemento; la copa entera con una sola fase). `zonas.json` → `paquetes.<p>.viento` =
    [{pieza, nombre, amplitud}] (m de vaivén con _peso 1) y `malla_viento`. Entrada: hiedra_porton 0.04,
    hiedra_ventana 0.03, maceta_colgante 0.06, planta_piso 0.03, hojas 0.05. Exterior: copa 0.03, bugambilia 0.05,
    cables 0.08. **gltfpack 1.3.0 tira los atributos propios** (aun con -kv): rincon.py exporta la malla de viento
    aparte (`fuentes/.viento/`, ignorada) y `fuentes/viento-glb.mjs` (en `comprimir.sh`) la mete sin cuantizar en
    el .glb comprimido, con sus UV llevadas al espacio de la corrección de gltfpack (KHR_texture_transform).
    Comprobado en `ver.html?viento=1` (se mecen; HUD): posición Float32 sin nodo de cuantización y vértice–pivote
    mínimo por pieza 0.3–1.5 cm (copa 55 cm: sus masas nacen lejos del tronco; cables 2.4 cm).
  · Pincel (`rincon.material_pincel`): en la Entrada y el exterior el pase de variación son manchas de borde suave
    (Voronoi «Smooth F1») + trazos en diagonal + tinte frío↔cálido, por clase (madera, concreto, follaje, lo demás).
  · Luz (todo el taller rehorneado, 1024 muestras, 20 min): SOL de tarde (cálido, 22° de altura, desde +x/−y) por el
    portón, cielo azul violeta (MUNDO), CIELO del portón más bajo (3600 → 500 W), REBOTE del techo frío (el cálido sale
    del piso asoleado), EXPOSICION 0.7 en el interior y el exterior llevado a su percentil 90 = 1.0. El rayo de sol
    se lee con el portón abierto pero sutil (≈1.9× la sombra antes de la curva de tono): se deja sutil; se ajusta al
    rehacer la Entrada con el kit nuevo (sol 2.5–3 veces más claro que la sombra).
  · Sin contorno en el escenario (el horneado no usa Freestyle; ver.html no le pone contorno).
  Números: paquete Entrada **3 draw calls, 24 903 triángulos, lightmap 276 KB** (1 536 px, q80; presupuesto ≤ 4 /
  < 25 k / ≤ 300 KB); exterior **2 draw calls, 4 342 triángulos**, lightmap 96 KB (presupuesto ≤ 3 / < 15 k).
  Peso: `detalle-entrada.glb` 250 → 472 KB y `exterior.glb` 205 KB (la malla de viento va sin comprimir: ~220 KB y
  ~170 KB). Garaje base 31 draw calls (+2 si la página carga el exterior siempre). `mobiliario-luz.webp` 311 KB.
  Capturas: `garaje.png`, `entrada-detalle.png` y demás regeneradas (antes: las del commit anterior).
  Pendiente (claude.ai): `taller.js` carga `exterior.glb` y hace el viento con los atributos (`_pivote`, `_peso`,
  `_pieza`, `_fase`) y las amplitudes de `zonas.json`; `entorno.webp` (reflejos de la héroe) no se rehízo con la luz nueva.
- [x] Taller · **kit Ghibli + NPR pintado** (rama `taller/lote-2-8`, 29-nov-2026; aprobado por Gato en el laboratorio
  `Documents\codice-blender\laboratorio\`, pasado al repo sin su OK paso a paso, ver «Reporte de la noche»).
  · `plantilla/modelos/kit/` (módulos bpy, `sys.path` al kit): `formas` (caja/cilindro gordito con bisel real, torneados,
    `arco`, `tubo`, `prisma_gordito`, `corona_estriada`, `toro`, `rama_organica` torcida con nudos), `pintado` (texturas
    por código con numpy: masas de color lobuladas con detalle solo en la orilla, brácteas, hojas de corazón, ramillete,
    tira de hiedra, atlas rectangular, webp; paleta leída de `taller/fuentes/comun.py` sin ejecutarlo), `follaje`
    (tarjetas con normales de volumen, 45 % hacia la cámara fija, atributo `cuelga`), `flores` (bugambilia en barda),
    `hiedra` (tallo continuo pegado a la malla, tiras apiladas), `luz` (sol de tarde + cielo frío), `revision` (render
    desde la cámara del taller, silueta, conteo, `valores_follaje` con mapa de oscuros), `npr` (Eevee: rampa pintada de
    3 tonos con orilla de pincel, sombra que gira de tono y se satura, luz de borde, grano solo en mate, metal pintado
    con banda oscura limpia y brillo blanco, carátula con la tinta fuera de la rampa, contorno por pieza más grueso en la
    sombra, aplanado, humedad, desgaste), `cables` (catenaria), `telas` y `exportar` (esqueletos).
  · `kit/pruebas/`: `prueba_bugambilia`, `prueba_hiedra`, `prueba_cronometro` (PBR) y `prueba_npr_bugambilia`,
    `prueba_npr_cronometro`. Salidas fuera del repo (`CODICE_LAB`, por defecto `Documents/codice-blender/laboratorio`).
  · Números (PBR, glTF con atlas WebP, `alphaMode: MASK`, doble cara, extra `translucidez: 0.35`): bugambilia en barda de
    2 × 1.2 m **5 226 triángulos, 2 draw calls**, atlas 1536 × 1024 (53 KB webp), .glb 157 KB; hiedra en poste de 2.4 m
    **2 108 triángulos, 2 draw calls**, atlas 37 KB, .glb 89 KB; follaje sin píxeles bajo valor 0.18 (p1 ≈ 0.27).
    Cronómetro gordito NPR (caja de 65 mm aprobada, carátula idéntica: región A del atlas héroe con el UV de `uv_de`):
    ~12 k triángulos sin contorno (23.8 k con el contorno inverted hull, que es solo de laboratorio).
  · Matcaps (`kit/matcaps.py`, esfera de frente, 256 px, fondo transparente): `plantilla/modelos/taller/matcap-`
    `metal-pintado`, `coral`, `menta`, `hule-negro`, `papel-caratula` `.webp` (3-6 KB). Referencias:
    `kit/referencias/cronometro-npr-frente.webp` y `cronometro-npr-3-4.webp` (55 KB c/u).
  Pendiente (claude.ai): en `taller.js` usar los matcaps para las herramientas (MeshMatcapMaterial) y llevar al shader
  «Pincel» lo que no viaja en glTF: rampa de 3 tonos con orilla de pincel, sombra con giro de tono, luz de borde, grano
  solo en mate, contorno del color oscuro de cada pieza, translucidez del follaje (extra `translucidez`).
  Pendiente (Claude Code): rehacer la bugambilia y la hiedra de la Entrada/exterior con el kit; cronómetro gordito en
  `herramientas.py`/`herramientas-heroe.py` (cambia la forma del héroe); construir `telas` y `exportar`.
- [x] Taller · **lote 2.10c** «Entrada y herramientas con el kit» (rama `taller/lote-2-8`, 29-nov-2026, **en espera de OK
  de Gato**; sin push). Antes, en commits aparte: `730a4fc` render ilustrado NPR de claude.ai (prueba) y `d3428ed` su
  arreglo del shader del follaje con viento.
  · Entrada/exterior: la bugambilia (`exterior.py`) y las dos hiedras de cerca (`entrada.py`: poste y cabezal del portón,
    8 tiras detrás de las guías; ventana del fondo, 5 tiras) son las del kit (`kit/flores.py`, `kit/hiedra.py`), en sus
    mismos lugares. Ramas y tallos van al paquete (paleta + lightmap); las tarjetas van en su material (`follaje_bugambilia`,
    `follaje_hiedra`: atlas WebP dentro del .glb, alphaMode MASK, doble cara, extra `translucidez`), SIN hornear, y son
    **hijas del nodo `viento_<paquete>`** con `_PIVOTE/_PESO/_PIEZA/_FASE` (`viento.Viento.adoptar`); amplitudes en
    zonas.json como siempre (bugambilia 0.05, hiedra_porton 0.04, hiedra_ventana 0.03). Al hornear, las tarjetas se ven
    solo con su paquete (la Entrada) o siempre (exterior), para que su sombra caiga donde debe. De lejos (mobiliario.glb,
    solo paleta) se quedan las hiedras simples. `viento-glb.mjs` copia ahora las hijas del nodo de viento con su material,
    textura, imagen y UV tal cual (y declara EXT_texture_webp y KHR_materials_specular).
  · Herramientas (`herramientas.py`, lejos y héroe): cronómetro gordito aprobado (caja de 65 mm tipo piedra de río,
    tambor con surcos, botón y aro coral con pivotes, agujas redondas) y la misma regla en la computadora (caja +35 %,
    esquinas más redondas, botones +35 %, correa más gruesa) y el altímetro (bisel alto con 36 estrías, aguja redonda).
    Sin cambio: carátulas y pantalla (mismo atlas y UV), lecturas de las agujas, nombres de nodos (`cronometro`,
    `cronometro_aguja`, …). `HUELLA`/`TOPE` siguen las medidas nuevas (siluetas pintadas y ganchos del tablero). Celda
    nueva «coral» (D9694F) en el atlas héroe (`texturas-heroe.html`, `HEROE`); de lejos, «puerta» (mismo color).
    Héroe: cronómetro 8 884, computadora 7 106, altímetro 9 797 triángulos (presupuesto 5-10 k c/u).
  · Luz (horneado normal de Cycles, sin npr.py): **el portón se horneaba cerrado** (el encabezado de rincon.py decía
    abierto, pero los paneles nunca se ocultaban: el sol de tarde casi no entraba y el rayo salía «sutil»). Ahora se ocultan
    solo al hornear. SOL 16 → 36: piso al sol / piso en la sombra junto a él = **2.56** antes de la curva de tono (promedio
    de 3 pares a 2.5-3.5 m del portón: 2.12, 2.68, 2.87; medido en garaje-luz.webp deshaciendo sRGB, intensidad y TONO).
    `entorno.webp` (reflejos de la héroe) regenerado con la luz nueva; `entorno.ktx2` no (herramienta KTX2 en pausa).
  · Presupuestos: Entrada **4 llamadas, 24 663 triángulos, lightmap 278 KB**; exterior **3 llamadas, 6 294 triángulos**,
    lightmap 115 KB. Peso: `detalle-entrada.glb` 472 → 580 KB y `exterior.glb` 205 → 430 KB (la malla de viento va sin
    cuantizar y ahora lleva ramas, tallos y los atlas WebP del follaje, ~54 + 40 KB). `mobiliario-luz.webp` 332 KB.
  · `ver.html`: el follaje del kit con su atlas (alfa recortado, doble cara, sin lightmap), como en taller.js; con
    `?viento=1` también se mecen las hijas del nodo de viento. `captura.sh`: las vistas de cerca ahora por
    `captura-cdp.mjs` (tiempo real), porque cargan exterior.glb con imágenes dentro y con `--screenshot` se quedaban en
    «Cargando el taller…». Capturas regeneradas; antes/después y revisión NPR de las herramientas en
    `Documents\codice-blender\laboratorio\capturas\lote-2-10c\`.
  · Kit: `hiedra.crecer_hiedra(pegar_colgantes=, paso_tallo=)` y `flores.bugambilia(paso_rama=, lados_rama=)` para el
    presupuesto de la escena.
  Pendiente (claude.ai): `taller.js` ya trata el follaje (MASK) y su viento; revisar en la página la bugambilia, las
  hiedras y las herramientas gorditas con el render ilustrado, y la mancha de sol nueva por el portón.
  Pendiente (Claude Code): bajar el peso de las mallas de viento (sin normales o con cuantización propia que
  `viento-glb.mjs` entienda); `mobiliario-luz.webp` pasa de 300 KB.

- [x] Láminas 2.0, piloto tiro parabólico (17-nov-2026, ronda 1, **en espera de OK de Gato**). Diseño: `docs/diseno-laminas-2.md`.
  Piezas compartidas en `plantilla/laminas2/` (módulos ES + `laminas2.css` + `fuentes/caveat-700.woff2`): `tiempo.js`,
  `prediccion.js`, `cuaderno.js`, `herramientas.js`, `escenas.js` (selector + ayudantes de tinta), `practica.js` (motor de retos
  + modo examen). Generador `plantilla/figuras/tiro-parabolico-v2.mjs` → `plantilla/interactivos/tiro-parabolico/v2/`
  (+ `cancha.js`, `practica-tiro.js`). JSON: bloque nuevo `laminas2` (plus no lo lee). `plus/` intacto.
  Ronda 2 (17-nov-2026, última del piloto): piezas nuevas `pantalla-completa.js` (API nativa o capa fija a 100dvh en
  iPhone/Instagram; aviso de girar; dentro: escena, tiempo, predicción compacta, herramientas y cuaderno encima) y
  `etiquetas.js` (ninguna etiqueta tapa a otra). Herramientas una a la vez y pegadas a la física (regla con imanes, cronómetro
  entre marcas, transportador en el balón, velocidad grande). Predicción vacía y obligatoria en una fila («Patear ▶» en 390 px).
  Escenas encuadradas a la trayectoria. Cancha: portería a 20 m, tiro libre 15 m/s a 37°, barrera de 5, portero, áreas,
  punto penal, red, sombra que sigue al balón (fondo estático, +5.2 KB). Cuaderno en celular a media altura y arrastrable.
  `plus/` y `tiro-parabolico-2_5d.mjs` conviven hasta probar con 3-5 alumnos; después v2 reemplaza a plus.
  La pantalla completa de leyes-de-newton-1 puede pasar a usar `pantalla-completa.js` (pendiente de arriba).
- [x] Sitio (prototipo, 15-nov-2026): `index.html`, `biblioteca/`, `libros/fisica-unam/`, un solo CSS
  `assets/css/sitio.css` y `assets/js/sitio.js` (mini reto). Logo B «Capitular» en `assets/logo/codice-vivo-*.svg`
  (texto en contornos; `-texto.svg` deja «ódice» editable). Mascotas Griseldo y Chikis en SVG + CSS dentro de la portada.
  Figura fija nueva `contenido/fisica/img/tiro-parabolico.svg` (sacada del interactivo, con estilos en línea).
  Logo final (16-nov-2026): B «Capitular» con «VIVO» pixel. Favicon = `codice-vivo-icono.svg`. PNG del ícono
  (1080 y 200) y video del esquiador con el logo claro renderizados en `C:\Users\Gato\Videos\codice-vivo\`.
  Borradas las propuestas A, C, la B anterior, el ícono oscuro y `muestra.html`; en `assets/logo/` quedan
  horizontal, horizontal-oscuro (clara), horizontal-texto e ícono. El PDF aparece como «Próximamente»
  en la portada hasta que exista.
  Ronda 1 (15-nov-2026, en espera de OK de Gato): portada como mundo en pixel art con parallax (sprites SVG en línea,
  gatos escondidos sin nombre), libros en CSS 3D sobre estante (portada y `biblioteca/`) y tarjetas con inclinación.
  Sin probar en celular real ni con giroscopio (solo Android; en iPhone pide permiso y se dejó fuera).
  Ronda 2 (15-nov-2026, última): la portada pasó a paisaje en pixel fino pintado en canvas por `assets/js/paisaje.js`
  (cielo, sierra, valle con río, castillo-biblioteca, primer plano; dragón, aves y los dos gatos como sprites SVG).
  Se quitaron torres de libros, islas y cascada. Placa como tarjeta de papel. Sin probar en celular real.
  Fase 3 (15-nov-2026): `libros/fisica-unam/` como página de venta (libro 3D, qué incluye, capítulos en acordeón,
  visor de lámina al tocar, espacio del video, preguntas, cierre); `biblioteca/` con sala interior en pixel
  (`assets/js/paisaje.js`) y mueble de madera; portada con grecas, capitular y viñetas; pie completo con gatos dormidos.
  Enlaces pendientes (preventa y TikTok) en un solo lugar: objeto `ENLACES` al inicio de `assets/js/sitio.js`.
  Precio, fecha, PDF y video siguen como «próximamente». Sin probar en celular real.
  Zona de compra (15-nov-2026): `libros/fisica-unam/` rediseñada como tienda moderna con escena 3D del libro
  (`assets/js/escena-libro.js` + three.js r187 vendorizado en `assets/js/vendor/`, 187 KB comprimido; se pide solo ahí,
  tras el primer pintado, con WebGL y sin «menos movimiento»; respaldo `assets/img/libro-fisica-unam.webp`).
  Panel de tienda, pestañas, barra fija en celular. `biblioteca/`: ficha lateral al tocar un libro.
  `ENLACES` suma `avisame`. Sin probar en celular real.
  Ritmo de la portada (15-nov-2026): títulos en Fraunces (`assets/fuentes/fraunces-es.woff2`, recortada al español, 42 KB)
  con palabra clave en itálica rúbrica, numerales romanos grandes, despliegue al bajar (`data-rev` + `html.anima`),
  reto animado (rampa que se traza, bola que baja), sección «Cómo enseñamos» (6 pasos) y «Lo que viene»
  (lista `LO_QUE_VIENE` al inicio de `assets/js/sitio.js`). Sin probar en celular real.
  Bandas de la portada (16-nov-2026): cada sección a todo lo ancho con su ambiente (claro, tostado, verde azulado,
  pergamino, rojo vino), divisores variados (papel rasgado, curva, friso de greca `assets/img/greca.svg`),
  «Cómo enseñamos» con íconos de línea que se dibujan y lámina en miniatura fija que resalta el paso activo
  (frases de `contenido/fisica/conservacion-de-la-energia.md`, solo lectura), cabeceras en dos columnas en PC,
  planta y vela vectoriales en el estante de la portada. Sin pixel fuera de portada, biblioteca y gatos.
  «Cómo enseñamos» elegible a mano (16-nov-2026): pasos como botones (pestañas con flechas del teclado y aria-selected),
  chips I-VI, deslizar la lámina en celular; la elección manda hasta desplazarse ~60 % de la pantalla.
  Tarjeta de prensa-hidraulica: usa `assets/img/tarjetas/prensa-hidraulica.svg` (figura 2.5D+ extraída de su
  interactivo); el SVG de `contenido/` no se tocó.
  Pie, dorado y profundidad (16-nov-2026): pie en banda verde azulado con friso de greca, 4 columnas
  («Próximamente» sale de `LO_QUE_VIENE`, «Comunidad» de `ENLACES`), gatos dormidos sobre libros que despiertan al tocarlos,
  páginas `aviso-de-privacidad/` y `terminos/` «en preparación». Palabras clave doradas (`em.oro`) con destello único,
  subrayado dorado en títulos, sombras en capas e inclinación 3D con reflejo en tarjetas y cajas de la portada.
  Carga (16-nov-2026): Fraunces y la itálica de EB Garamond ya no van en el CSS; las registra `assets/js/sitio.js`
  cuando la página terminó de cargar (respaldo `<noscript>` en el `<head>`), y cada página solo baja la que usa.
  La profundidad y el reflejo al pasar el cursor también están en `libros/fisica-unam/` (tarjetas, ventajas y «En camino»).
- [x] Reto «Aplica lo aprendido» de la catapulta (16-nov-2026): video `plantilla/videos/aplica-tiro-catapulta/`
  en estilo «tinta» (72 s, sin voz, 3 pausas de 4 s; falta el OK de la vista previa para renderizar el MP4) y
  reproductor de retos reutilizable `retos/reproductor.js` + `retos/reproductor.css`, usado en `retos/catapulta/`
  y `retos/esquiador/`. Sección «Retos» en `libros/fisica-unam/` y esquiador «listo» en `LO_QUE_VIENE`.
  `.waveform-cache/` fuera del índice de git. Pendiente: voz de la catapulta (`voz/NN.mp3` y `voz/pN.mp3`).
  Ronda 1 (16-nov-2026): cámara con movimiento (seguimiento de la piedra, acercamientos, temblor en los impactos),
  más detalle de tinta (vetas, amarres, cadena, achurado, sillares, flores, polvo), arco de 45° contra el de 37° tenue
  y captions con líneas equilibradas. Sigue pendiente el OK de la vista previa para renderizar.
  Ronda 2 (16-nov-2026): trabuquete con volumen (vigas de 3 caras, herrajes, ruedas, contrapeso de tablones con piedras,
  honda con bolsa de cuero), castillo como el de la portada (arenisca, techos cónicos de teja, antorchas, banderas),
  muralla con almenas que cae sólida, polvo de tinta y sombras achuradas. Falta: OK de la vista previa para renderizar
  y volver a probar retos/catapulta/ en el navegador con la escena nueva.
  Voz (16-nov-2026): terminado. Voz en `voz/01–15.mp3` y `voz/p1–p3.mp3`; cada toma = su audio + 0.6 s (mínimo 4 s),
  pausas = pregunta + 0.3 s + cuenta de 3 s; total 88 s. Animaciones y cámara ajustadas (en la toma 7 las notas se
  escriben mientras habla). Mezcla: SFX a `data-volume="0.55"` cuando coinciden con la voz. `retos/catapulta/` y
  `retos/esquiador/` probados en navegador (3 pausas, pista, acierto, pregunta grabada, silenciar). MP4 fuera del repo:
  `C:\Users\Gato\Videos\codice-vivo\aplica-tiro-catapulta-voz.mp4` (alta) y `-tiktok.mp4` (39 MB).
- [x] Parpadeo de los retos en celular (16-nov-2026, sin commit). El primer intento (`will-change` en la capa del mundo
  de 2600×3200) lo empeoró en celular real e Instagram: reservaba demasiada memoria gráfica; quitado.
  Solución: en celular el reproductor NO usa la composición en vivo sino un MP4 ligero con pausas por tiempo.
  · `retos/reproductor.js`: con `data-video="../../assets/video/<id>"` usa `<id>.mp4` + `<id>.json` si el puntero es táctil,
    el lado corto de la pantalla mide ≤ 600 px o es navegador interno (Instagram, Facebook, TikTok…). Mismas preguntas y
    pistas de `storyboard.json`; se detiene en t0 y al acertar salta a t1. `?video=mp4` / `?video=vivo` lo fuerza.
    Si el MP4 no carga, cae a la composición. En PC sigue la composición en vivo.
  · `retos/video-ligero.mjs <id> <mp4 de origen> [MB]`: genera `assets/video/<id>.mp4` (720×1280, faststart, cuadro clave
    al final de cada pausa) y `<id>.json` (tiempos leídos de la composición). Hechos: esquiador 8.4 MB, catapulta 8.5 MB,
    desde los `-voz.mp4` de `C:UsersGatoVideoscodice-vivo`. Si cambia un video, hay que volver a correrlo.
  · `.gitignore`: excepción `!assets/video/*.mp4` (los demás MP4 siguen fuera del repo).
  · Se quedan de la ronda anterior: nieve del esquiador con transform y `horneaTexturas` (solo cuentan en PC).
  Memoria del sitio en celular: el paisaje de la portada suelta sus capas al salir de la vista (`.mundo.es-fuera`) y ya no
  usa translate3d/will-change en táctil; en la tienda three.js solo se pide al tocar («Toca para ver en 3D») y se libera
  (contexto WebGL incluido) al salir de la vista; con mouse se pide al entrar a la vista. En táctil, tarjetas sin 3D y
  barras sin desenfoque de fondo. Memoria gráfica medida (Chrome emulado 390 px, volcado memory-infra, mosaicos + texturas):
  esquiador 57+60 MB → 4+26 MB (+12 de video); tienda abajo 19+38 → 10+12; portada abajo 28+34 → 20+26; juego 4+6.
  Falta: confirmar en celular real y en Instagram/TikTok. Scripts de medición no guardados en el repo.
  Pausas del modo MP4 (16-nov-2026): el audio aparte de la pregunta lo bloqueaban los celulares y el video se detenía
  antes de la pregunta grabada. Ahora en t0 sale la tarjeta interactiva (tapa la que el video trae dibujada) y el video
  sigue hasta `tq` = fin de la pregunta grabada (+0.3 s, sin pisar el primer tic de la cuenta); al acertar salta a t1.
  `<id>.json` lleva `{ t0, tq, t1 }`; se regenera sin recodificar con `node retos/video-ligero.mjs <id> --mapa`.
  En vivo (PC) el audio se desbloquea con un sonido mudo dentro del toque de «Empezar». Probado: las 6 pausas en
  celular emulado (se detiene en tq ± 0.01 s, salta a t1, 0 audios pedidos aparte) y la pregunta sonando en PC.
- [x] Reto interactivo de la catapulta + motor de retos (16-nov-2026, sin commit). Especificación: `docs/diseno-retos.md`.
  Motor reutilizable `retos/motor/motor.js` + `motor.css` (niveles, azar con semilla, tolerancia, pistas en 3 escalones,
  estrellas, progreso en localStorage `cv-reto-<id>`, «menos movimiento»; pasos tipo numeros / opciones / tiros / accion).
  Reto `retos/catapulta/reto.js` (física y los 4 niveles), `escena.js` (dibujo copiado de la composición del video y
  parametrizado; el video no se tocó: un retoque al dibujo hay que traerlo a mano) y `estilos.css`.
  `retos/catapulta/index.html`: el juego es lo principal y el reproductor queda plegado en «Ver el video del reto».
  Prueba: `node retos/catapulta/prueba.mjs` (20 semillas por nivel + barrido; 0 fallas). Probado en Chrome sin ventana a
  390 px, 1200 px y con «menos movimiento». Sin probar en celular real.
  Decisiones: nivel 2 con altura en opción múltiple (3 distractores con su explicación) y muralla de altura entera a
  1-3 m de la altura real; nivel 4 con 5 tiros (3★ en 1-2, 2★ en 3-4, 1★ en el 5.º); niveles 2-4 abiertos con etiqueta
  «En el libro». Pendiente: `libros/fisica-unam/` todavía describe el reto como «una puerta a 40 metros».
- [x] Reto interactivo del esquiador (17-nov-2026, sin commit), con el motor de retos. `retos/esquiador/reto.js` (física
  y 4 niveles: v = √(2gh) con h ∈ {5, 20, 45, 80}; predice la altura en opción múltiple con 3 errores típicos —olvidar
  el 2, quitar el borde, sin raíz en t o en v— y la pista final «Truco de examen: x = 2√(h·b), no depende de g»; fricción
  19/36/51 % con control de altura y 3 intentos; reto final con escalón o desnivel de 2-4 m y a veces fricción, 5 intentos).
  En 2-4, h·c es cuadrado perfecto y x sale entera; h ≤ 60 m. `escena.js`: dibujo copiado de la composición del video
  (terreno, plataforma, rampa escalada con k = h/20, pinos, rocas, esquiador con sus 4 poses); sin texturas de ruido ni
  nieve que cae, para el celular. `index.html`: juego arriba y «Ver el video del reto» plegado (MP4 ligero en táctil).
  Prueba: `node retos/esquiador/prueba.mjs` (20 semillas por nivel + barrido de 2000; 0 fallas). Probado en Chrome sin
  ventana a 420 px y 1280 px: los 4 niveles completos, pistas, desnivel hacia abajo y choque con la orilla del escalón.
  Sin probar en celular real ni con «menos movimiento».

## Reporte de la noche (29-nov-2026, kit Ghibli → repo)
Gato se fue a dormir y pidió hacerlo todo de corrido, sin esperar OK.
**Qué hice**
1. Los 3 ajustes en el laboratorio: metal sin grano, desgaste del aro sutil solo en la orilla de arriba, sombra de la
   barda menos roja. Rerendericé cronómetro y bugambilia NPR; capturas en `laboratorio\capturas\npr\` y antes/después
   en `laboratorio\capturas\npr\ajustes\`.
2. Kit a `plantilla/modelos/kit/` y 5 scripts de prueba a `kit/pruebas/`; corrí los 5 desde el repo y salen bien.
3. Matcaps (5) y referencias del cronómetro NPR (2).
4. Commits en `taller/lote-2-8`: kit (`b087f33`), matcaps y referencias (`79be0eb`), docs (este). Push a
   `taller/lote-2-8`. Sin PR ni merge; no toqué `taller/taller.js`, la página ni `main`.
**Qué decidí solo**
- «Grano solo en mate»: además del metal, sin grano también los plásticos (coral, menta, agujas, tinta) y el hule; con
  grano el papel, el yeso de la barda, la madera del tablero y el follaje.
- Desgaste del aro: fuerza 0.9 → 0.5, orilla más angosta y máscara por la normal del mundo hacia arriba (solo la orilla
  superior de la pieza colgada, donde se agarra).
- Barda: la sombra gira 0.05 hacia el azul (antes 0.11) y se satura 1.04 (antes 1.18), solo en barda y remate
  (parámetros nuevos `giro_sombra`/`sat_sombra` de `npr.rampa_pintada`; los demás materiales no cambian). Queda
  terracota, no rojo.
- Copié al repo las 3 pruebas en PBR y las 2 NPR; no copié `prueba_cronometro_variantes` (fue exploración A/B/C).
- El kit lee `comun.py` relativo a su carpeta (con respaldo a la ruta del repo si corre en el laboratorio).
- `cables.py` va con la catenaria escrita (corta), pero **sin probar en una escena**; `telas` y `exportar`, esqueletos.
- Matcaps: luz de sol desde arriba a la izquierda y al frente (35°); el hule negro es mate (sin brillo dibujado).
- Referencias a resolución completa en webp q85 (55 KB c/u).
- La bugambilia PBR subió de 4 668 a 5 226 triángulos por las ramas orgánicas (dentro de < 15 k del exterior).
**Qué quedó pendiente**
- Página (claude.ai): matcaps y shader «Pincel» (ver la entrada del kit arriba). El NPR del kit vive en nodos de Blender
  y no se exporta en glTF.
- Usar el kit en las zonas (Entrada/exterior) y el cronómetro gordito en las herramientas del tablero.
- La regla «translucidez; ninguna hoja visible queda negra» se escribió en la copia local de la skill
  `modelado-ghibli-blender`; hay que guardarla en la cuenta (ajustes de skills de claude.ai) o se pierde en la próxima
  sincronización. La skill tampoco menciona todavía `npr.py` ni los matcaps.
- No anoté consumo en `docs/registro-tokens.md` (no tengo el porcentaje de la sesión).
- `css-prensa.txt` sigue sin rastrear en la raíz; no es mío y no lo toqué.
