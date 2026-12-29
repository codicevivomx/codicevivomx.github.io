# Toques, paneles, etiquetas, encuadre, portada y revisión de uso (§17, §17.1 a §17.5 y §17.7)

Parte de [docs/estandar-instrumentos.md](../estandar-instrumentos.md), que tiene el índice. Mandan las [reglas de Gato](../../CLAUDE.md).

## 17. Pulido en celular: toques, paneles, etiquetas, encuadre, portada y sonidos (regla de Gato, 11 dic)

Regla: **cada instrumento se usa libre, como en el laboratorio, sin depender del Guíame; cada acción se hace a mano
y cómoda en un cel de 360 px.** Todo lo de esta sección salió del cel de Gato. Prueba del kit: `pulido.html`
(dentro de `probar-kit.mjs`, a 360 × 640).

### 17.1 Toques (`kit/toques.js`)

- **Quién gana cuando hay varias piezas bajo el dedo:** manda el dedo (Gato, 28 dic). Una pieza tocada de verdad le gana a
  una zona de toque; entre las tocadas, la más chica en pantalla; entre zonas, la de centro más cercano al dedo. La del
  paso actual gana solo si hay empate: el dedo cayó también sobre ella, o son zonas con centros a menos de 6 px de diferencia.
- **Zona mínima de 40 px** (`MIN_PX`) para las piezas chicas: si la pieza mide menos de 40 px en pantalla, se agarra
  hasta a 20 px de su centro. La zona nunca le quita el toque a una vecina que el dedo sí tocó.
- **Ninguna pieza queda irrecuperable:** una pieza tapada por otra sigue siendo agarrable (cuenta como zona), y la
  que se cae, se suelta lejos o sale de la vista regresa sola a un lugar visible de la mesa.
- **Cómo se usa:**
  - `elegirToque({ camara, lienzo, x, y, piezas, tapan, paso })` → la pieza que se agarra (o `null`). `piezas` es
    una lista de `{ id, objeto }`; `tapan`, las mallas que no se agarran pero estorban (el cuerpo, la mesa).
  - Si la página ya tiene su propio rayo: arma la lista de candidatos y pásala por `ordenarToques(candidatos, paso)`
    (así lo hacen el microscopio en `controlEn` y el estereoscópico en `nodoEn`).
  - `crearRescate({ piezas, limites, camara, lienzo, ocupada, alRescatar })`: revisa cada 0.4 s; la pieza
    que lleva 1.5 s fuera de `limites` o de la pantalla (con «Ver todo» puesto) vuelve a su lugar de inicio.
    `ocupada(id)` regresa `true` mientras el alumno la trae en la mano o va en una animación.
- **Prohibido:** piezas que se sueltan y quedan detrás de otra sin zona de toque, y zonas invisibles que tapan a
  una vecina.

### 17.2 Un panel a la vez (`kit/paneles.js`, se instala solo)

- En pantallas de menos de 600 px: abrir o agrandar la tarjeta del Guíame sale de «Conocer»; entrar a «Conocer» o
  abrir una ficha deja la tarjeta del Guíame minimizada. Nunca hay dos paneles abiertos y la escena siempre se ve.
- Los avisos (`.aviso`) se acomodan solos en el primer hueco que no tapa botones ni la barra de estado.
- No hay que llamar nada: entra con `kit/guiame.js` o `kit/resaltado.js`. `?paneles=no` lo apaga para comparar.

### 17.3 Etiquetas que no se enciman (`kit/acomodo.js`, `kit/etiquetas.js`, `kit/rotulos-auto.js`)

- Las etiquetas de `#rotulos .rotulo` se acomodan solas (entra con `guiame.js` o `resaltado.js`): si dos chocan,
  una baja de renglón; si aun así chocan, solo se ve la de la pieza tocada (4 s) o la del paso. Para marcar la del
  paso o la elegida, ponle la clase `del-paso` o `elegida`. `?rotulos=no` lo apaga.
- Para piezas nuevas: `crearEtiquetas({ contenedor, camara, lienzo })` con `poner(id, texto, objeto)` y
  `colocar({ tocada, paso })` en cada cuadro. `acomodar(cajas, opciones)` es la cuenta pura (sin DOM).

### 17.4 «Ver todo» encuadra todo (`kit/camara.js`)

- `CAM.verTodo({ objetos, dir, margen, evitar })` pone la cámara donde **todas** las piezas caben en la banda libre
  de la pantalla; `evitar` es la lista de elementos que tapan (la tarjeta, «Controles alternativos», la barra).
- `CAM.cortadas({ objetos, evitar })` regresa las piezas cortadas por el borde o tapadas: úsala en la suite
  (debe regresar una lista vacía a 360 × 640).
- No es automático: cada página lo llama en su botón «Ver todo» con las piezas que tiene en la mesa.
- Con `marco: true` también centra en la banda que deja `evitar` (13 dic; antes medía sin los chips pero centraba
  como si no estuvieran).
- **Navegación (13 dic, la pone el kit en todas las piezas):** rueda hacia el cursor, doble clic que encuadra el objeto,
  clic derecho o Shift + arrastrar para desplazar, pellizco hacia el punto entre los dedos; el punto que se mira no sale
  de la caja de la pieza. La página no toca `zoomToCursor`, `enablePan` ni la proyección (`docs/arquitectura.md`,
  `npm run revisar:duenos`). Prueba: `probar-navegacion.mjs`.
- **Agarrar cosas chicas con el dedo (14 dic, la pone el kit en todas las piezas):** si el dedo baja a 20 px o menos
  de algo que se agarra (lo que no es `libre(ev)`, fuera de «Conocer»), la página recibe el gesto corrido hasta la pieza
  y la cámara no se mueve. Doble toque sobre algo que se agarra lo selecciona (contorno azul): el siguiente arrastre, empiece
  donde empiece, lo mueve; otro doble toque o un toque fuera lo suelta. Solo con el dedo. Prueba: `probar-agarre.mjs`.

### 17.5 Portada sin estorbos (`kit/arranque.js`, `kit/demo.css`)

- A 360 × 640, «Empezar» se ve entero sin deslizar. El kit deja el título y el primer párrafo, sube el botón y
  guarda el resto del texto en «Leer más»; si aun así no cabe, encoge la imagen. No hay que tocar la página.
- Al escribir una portada: el primer párrafo es el que se ve; que diga lo esencial en dos renglones.

### 17.7 Revisión de uso real (`revision-uso.mjs`)

- Antes de cerrar un instrumento se usa completo en «Usar», sin Guíame, a 360 × 640 con DPR 3 y toques reales:
  `node plantilla/modelos/kit-instrumentos/fuentes/revision-uso.mjs micro|estereo [carpeta]` (con el semáforo).
- En cada momento toma una captura y revisa: nada encimado ni tapado, nada cortado por la orilla, ningún botón de
  menos de 40 px, un panel a la vez, cada control del 3D a la vista y agarrable, y que cada gesto cambie lo que debe.
- Lo que salió de la primera revisión (12 dic) y ya es regla:
  - el chip de la muestra, «Ver todo» del 3D chico, la × de los avisos, la barra de pasos y los botones de la lupa
    miden 40 px también en el cel;
  - las vistas y la tarjeta de Guíame bajan con la barra de arriba si el estado ocupa dos renglones
    (`--barra-abajo`, lo mide `kit/arranque.js`); antes le tapaban el chip al estereoscópico;
  - la × de un cajón sigue a la vista al bajar la lista (`kit/paneles.js`);
  - «Controles alternativos» no parte la palabra en 360 px;
  - en pantallas de menos de 700 px de alto el campo del ocular cede alto al 3D de los controles;
  - `pxPorMetro` del kit mide proyectando (con el recorte del marco no daba los 40 px a las zonas chicas).
- Para otra pieza: copia el bloque del estereoscópico, cambia la lista de controles y el nombre del gancho de
  pruebas (`pantallaControl`, `controlDeNodo` o `controlEn`, `E`).
