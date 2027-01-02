# Relevo del carril C (24 dic 2026, tarde)

## ENCARGO VIGENTE (Gato, 26 dic, después de la nube): sustituye los anteriores de hoy

Gato dijo SÍ a la mesa, SÍ a la sal y aprobó la guía de claro y oscuro (A7, en `Documents\amoxtli-reunion`).

**Antes de abrir la fábrica**
1. **Balanza lista para unir: `conectar/balanza-numeros` = `ef3398b8`** (sustituye a `859315c6` y `d2d53672`). Avisado a D; no subir más ahí sin avisarle. En Chrome de la PC: monedas 23 de 23 (10 de 10 pasos), brazos 23 de 23 (360 y 433), guía + técnica a 360 43 de 43, toques + pellizco 35 de 35. Falta que Gato la juegue.
   - «Pesar dos monedas» se atoraba por redondeo: 3.95 − 3.9 pasaba de 0.05 y no contaba como equilibrio.
   - Tocar una pesa contaba como girar la cámara y el encuadre ya no se acomodaba: con la comparación abierta, los brazos quedaban cortados y tras la tarjeta. Corregido.
   - Eran de la prueba, no de la pieza: «fiel» fuera, paralaje del polvo y temblor a 46 °C.
   - F: la interfaz 1.3.0 está en `diseno/muestra` `9a8c5a6c`; dice que Gato no la quiere en ninguna pieza antes de abrir la fábrica. Pasos en su `docs/adoptar-interfaz.md`.
   - «textos: 0»: la prueba saltaba al paso 10 creyendo que era «leer». Además, al alumno se le cerraba la lectura a los 2.2 s del equilibrio aunque ya moviera otra vez la pesa: corregido.
   - «libre: false»: con la tarjeta de Guíame alta queda menos del 30 % del alto y `kit/camara.js` encuadra sin contarla; la pesa quedaba detrás. Se corrige en la balanza (`libreDeLaTarjeta`). A otras piezas les puede pasar: es del kit.
2. **Sal: `conectar/sal` = `db95a41f`** (trae la balanza `ef3398b8`). NO se une hasta que Gato la vea en pantalla. Meta: 3 ene. En Chrome de la PC: `SOLO=sal` 19 de 19, `SOLO=visibles` 36 de 36, `SOLO=tecnica,errores ANCHO=360` 53 de 53. Vista cuadro por cuadro a 433: regarse (ligera, deluxe) y limpiar (ligera).
   - 1366-alta al limpiar no era falla: bajan 60 de 420 granos por cuadro como tope; con 7 cuadros en la nube no alcanzaba a terminar en los 3 s de la prueba.
   - «Vidrio visto al 33 %»: la medida contaba la sal como algo que lo tapa. Corregido en `revisarMuestra`.
   - Sin ver: soltarla con la mano (las pruebas la ponen directo) y limpiar en deluxe y en PC. Al limpiar, algunos granos se van aunque el paño no pase justo encima.
   - Para verla: `npx serve -l 8105` en la carpeta de la rama y abrir `/plantilla/interactivos/balanza/`.

**Después de que entre la balanza**
3. Su mesa, en rama aparte. En cel la balanza más grande y con menos pared vacía arriba; al leer, el fondo no compite con las escalas; los pasos conservan su acercamiento. Con ella, los botones claros de las orillas y los avisos de A7, cuando F entregue la interfaz 1.3.0. Mandar 360, 433 y PC, KB y cuadros por segundo.
4. Números del modelo 3D que chocan con la línea del brazo de abajo (60, 80, 200): separarlos. Si pide Blender, NO hacerlo: decir qué se cambiaría y esperar.

**Después de abrir la fábrica**
5. Una lente en lugar de la página negra. Aprobada como idea; NO empezarla. Tres brazos legibles en cel y la pesa roja se mueve dentro. La lectura de hoy se queda hasta que eso pase.

En calidad ligera, ningún paso pide leer los números del 3D: se leen de cerca.

## Encargo anterior (Gato, 26 dic, temprano): balanza sin atorarse, kit/sal.js y su mesa

Sustituye los anteriores sobre la balanza. Puntos 1 y 2 en un solo commit; 3, `kit/sal.js` («y nada más ahí», meta 3 ene); 4, una imagen de su mesa antes de programar. Nada se une sin el sí de Gato.

- **1 y 2: `conectar/balanza-numeros` = `cc9034e3`, SIN VER EN CHROME.** D le pide a Gato las pruebas en la nube sobre ese commit: `SOLO=brazos`, `SOLO=monedas`, `SOLO=guia ANCHO=360`, `SOLO=lectura` y `SOLO=tecnica ANCHO=360`. C ve a tamaño completo `brazos-*`, `cel-monedas-*` y `cel-guiame-p10`. **Avisar a D antes de subir otra cosa a esa rama:** las pruebas valen solo para ese commit.
  - Causa del 0.73 y 0.67: con la tarjeta de Guíame la franja libre queda más ancha que alta y se usaba la vista de PC. Ahora decide el tamaño de la ventana. Calculado: 0.80 a 0.83.
- **3: `conectar/sal` = `8115bc71`, encima de `cc9034e3`, SIN VER EN CHROME.** Prueba sin pantalla: `node plantilla/modelos/kit-instrumentos/fuentes/probar-sal.mjs`. Antes y después: `docs/propuestas/sal/antes-despues.webp` (dibujado con los mismos cálculos, sin la página).
  - Los sombreadores no se han compilado en una tarjeta de video. Al verla en Chrome: que compile, el orden con el vidrio de reloj, deluxe sin contorno, y medir los 2000 granos.
  - Son dos llamadas de dibujo por montón (granos y bulto), no una.
  - El montón de la balanza se dibuja de unos 10 g porque no cabe más entre las otras muestras; los datos dicen 25 g (ejemplo, verificar).
  - `muestras.js` ya no tiene la sal lisa ni la mancha blanca; al limpiar, los granos que quedaron se van con cada pasada.
- **4: mesa, `docs/propuestas/balanza-mesa/`.** Espera a Gato. Agrega 3 KB de fondo y unos 2 o 3 KB de código (estimado).

## Balanza aprobada para unir y sal nueva (Gato, 25 dic, 22:55): anterior

- **Gato aprobó unir la balanza** (`conectar/balanza-tlahcuilo`, `f5587317`). Avisado a D, que todavía no la sube a ronda-4. `eb05c36f` no entra en esa unión: sin ver.
- **El aspecto de la sal no está aprobado** y no detiene la unión.
- **Balanza ya unida en ronda-4** (`a907eb51`), marcada sin aprobar por Gato.
- **Números de los brazos: `conectar/balanza-numeros` = `e263fcef` (la página es la de `a854ee49`)**, sobre ronda-4 `846f2ae7`. Capturas en `docs/carriles/C-capturas/balanza/`: `numeros-antes-despues.jpg` y `brazos-360-paso-9.jpg`.
  - Visto en Chrome antes del último ajuste: la lectura de cerca, «Ver la suma» y «Lectura real» a 360 y 433, con 12 px o más y a la nitidez de la pantalla; «7.1 g» y los botones completos a 412; la lectura en PC; Guíame 16 de 16 a 360.
  - **SIN VER:** al cambiar de alto la tarjeta, «Brazos» se vuelve a acercar; y la prueba `SOLO=brazos` corregida (antes dejaba la balanza en su lugar de guardado y medía mal).
  - Pendiente: `reposoNitido`. D no lo sube todavía (falla un paso en el termómetro). Sin él, los números grabados en la balanza 3D siguen borrosos en ligera.
  - Ficha del maestro vista a 360 y 1366. Para B: a 360 «secundaria» y «laboratorio.» se salen de su columna. La imagen de arriba, vista sola: completa, pero es la portada crema; falta verla dentro de la ficha. Avisado a B.
  - Anotado: «Lectura real» le dice al alumno «Falta la foto de una balanza de la escuela»; es un pendiente nuestro y no debería verse.
- **Regla que pasó D, de parte de Gato (25 dic, 23:19):** lo que no mide velocidad no se forma en la PC; se sube el commit y se dice qué prueba correr en la nube.
- **Después, la sal, en otra rama, meta 3 ene**, para que G la use en «La sal que ya no se ve». Literal:
  1. «Un montoncito con altura y orilla irregular, con granos visibles y caída natural. Nada de óvalo parejo ni aro alrededor.»
  2. «Regada: granos sueltos, más juntos al centro y más separados afuera, sin disco.»
  3. «Que se distinga del fondo por su sombra y sus granos, no por un contorno.»
  4. «Una sola sal, compartida con G. Pónganse de acuerdo en el archivo antes de empezar.»
  5. «Tres niveles: en ligera, menos granos, pero la misma forma.»
- Se le enseña a Gato el antes y después a tamaño real.
- **Acordado con G (25 dic): un solo archivo nuevo, `plantilla/interactivos/kit/sal.js`.** Lo escribe C. D está de acuerdo. **Falta el sí de Gato para escribir en `kit/`.** G se queda con su `granos.js` (`ef6226cb`: levantarse, girar, adelgazar, caer) y usa la forma de C en vez de su cono.
  - Forma: `montoncito({ gramos, semilla, ladera, radio_max })` → `{ radio, alto(x, z), orilla(ángulo) }`, continua con los gramos, que da Ollin. La regada, igual, con el radio del grano más lejano.
  - Dibujo: Float32Array con x, y, z, lado (metros), cuántos usar, seca o mojada; salta los de lado 0; el giro sale del número del grano. Debajo, una base con la misma forma y orilla para que no haya huecos.
  - Granos por gramo en ligera / alta / deluxe: 62 / 150 / 250, topes 500 / 1200 / 2000 (2000 sin medir). Los de ligera son los primeros de la misma lista.
  - Grano de 0.9 mm de lado (de 0.35 a 1.3 veces), unas 3 veces el real: las dos piezas avisan que es un modelo.
  - Detalles de G: se pasa el nivel, no el número de granos; ladera en grados (bajo el agua usa 24°, supuesto suyo); mojada va de 0 a 1; la base recibe la forma y en la regada no hay base; centro en x = 0, z = 0. Con un poco más de gramos, cada grano se mueve poco.
  - Pide D: con menos gramos se quitan granos, no se reacomodan; medir los 2000 antes de fijar el tope; una sola llamada de dibujo por montón (con la base serían dos: intentar juntarlas) y 0 dibujos en reposo. D ve la balanza en su turno, después del estereoscopio.
  - Pasarle a G el commit en cuanto la forma funcione, aunque falte la sombra.

## La fábrica antes (Gato, 25 dic, 22:00): sigue valiendo para la fila

Metas: abierta el 31 dic (margen al 3 ene) y probada el 6 ene. D pasa primero en la fila; luego lo que D necesita para unir (balanza de C, probeta de E, estereoscopio de B). Turnos de menos de 10 minutos y una sola cosa; si algo falla, se corre solo el paso que falló. «Nadie agrega nada nuevo a esas cinco piezas. Solo arreglos.» La balanza entra «cuando pase a 390».

- **Balanza, `conectar/balanza-tlahcuilo` = `f5587317`: lista para que D la una (25 dic, 22:46). Falta que Gato la juegue.** En ese commit corrió errores a 360 y niveles a 433: 26 bien, 0 fallas. Lo demás pasó en commits anteriores: Guíame 16 de 16 a 360, 390 y 412 y niveles a 360 (`99d4b682`), el resto a 360 (`5ec2fefb`, 132 bien), técnica a 390 (`d954d1a6`).
- **Sal: cambió de aspecto, sin aprobar por Gato.** Hoja: `docs/carriles/C-capturas/balanza/sal-antes-despues.jpg`. El perfil del montón estaba volteado hacia adentro y el contorno caía encima. Descartado `37a56340` (la sal regada salía negra aunque la prueba pasaba).
- Balanza, sin ver a tamaño completo: la ficha del maestro en su página (la veo yo, a 360 y 1366, sobre el commit de ronda-4 de D) y 8 de las 11 partes del recorrido. Detalles nuevos anotados, sin tocar: en «Leer los brazos» el letrero «Brazo de 10 g, de cerca…» sale chico y borroso en celular; guardada se ve muy chica en celular; en el reto el reloj roza el texto de ayuda.
- **D ya unió `f5587317` en su copia; falta que la vea en Chrome y la suba.** Después de ese commit va `eb05c36f`, SIN VER: la pesa de 10 g dice «7.1 g» y los botones de «Controles alternativos» caben a 360. La prueba (`SOLO=lectura`) ya lo comprueba. Va junto con `reposoNitido` y «Brazos».
- **Separación, `conectar/mechero-separacion-manos`, SIN VER:** el agitador gira a la velocidad de Ollin (12 rad/s) y ya no brinca al empezar ni al parar. Los supuestos de la cuchara (4 g, rapidez, 15 % de golpe) quedaron en «verificar». Falta: decidir si se le dice al alumno cuánto saltó fuera.
- Después de unir: `reposoNitido: true` y acercar «Brazos» en celular (lo pasó A como encargo de Gato). En los pasos de la pesa de 10 g se tiene que ver el fiel.
- Anotado, sin tocar: la portada de la balanza sigue crema; en «Pesar dos monedas» la tarjeta de comparar tapa dos brazos; en Conocer la etiqueta «Pesa de 10 g» tapa parte de los brazos; en ligera no se dibuja el temblor que el Guíame del crisol pide esperar.

## Puesta al día de Gato (25 dic, 20:00): manda sobre lo anterior

Literal: «C: termina la balanza con Tlahcuilo. Después, las fallas de separación. La sal que casi no se ve: dale un poco más de contraste y enséñame antes y después.» «Nadie une nada sin mi sí, salvo lo que ya le aprobé a D.» «Nadie borra archivos.»

- La mesa, la botella, la sombra de la balanza, la tarjeta del fiel, el vasito y el contorno gris azulado son de A: C solo toca la sal.
- Balanza `conectar/balanza-tlahcuilo` = `e33d99f1`. Vista la altura del fiel a 360 y 390, y los niveles a 360, 433, 1366 y 1920. Falla abierta a 360 en «Pesar un polvo»: al quitar, el toque no tomó la sal y el vidrio se quedó en el platillo. Hipótesis sin comprobar: la mesa se recorre al cambiar el alto de la tarjeta. Prueba en la fila (tecnica, toques, errores, fisica a 360). Faltan guia, arranque, lectura, conocer, prueba, visibles, extras y pellizco.
- La sal se cambia después de esa prueba. El «antes» son las capturas `nivel-*` de `d954d1a6` (carpeta temporal carril-C/bal-2; si se vacía, se repiten).

**Fallas de separación vistas al leer el código (25 dic, sin corregir ni ver en Chrome):**
- Agitador (`separacion.js`:753-756): el dibujo gira a 6.25 rad/s y Ollin a 12; el ángulo sale del reloj y la varilla brinca al empezar y al parar.
- Cuchara (`separacion.js`:1698): de golpe se resta 15 % del papel y no se registra a dónde fue. Los 4 g por cucharada, el 15 % y el caudal, sin fuente: «verificar».
- G quiere subir «revolver» al kit como datos: C de acuerdo y revisa; lo escribe quien diga D, con el sí de Gato. Separación no se cambia por eso.

## Encargo vigente: prioridades de Gato (25 dic, 17:45)
1. Demo (F): pasa primero en la fila de Chrome. 2. Fábrica, meta 10 ene, límite 17 ene. **C: conecta Tlahcuilo a la balanza.** 3. Nada de piezas ni ideas nuevas hasta terminar.
«Listo» es: visto en Chrome, sin nada escondido trabajando y jugado por Gato. Decir siempre qué falta y qué no se probó. Esto reemplaza la espera de Tlahcuilo a la probeta aprobada, solo para la balanza.

| Qué | Rama y carpeta | Estado (25 dic, 19:40) |
|---|---|---|
| Balanza con Tlahcuilo | `conectar/balanza-tlahcuilo` = `d954d1a6` (sale de `ae8b7a1a`), carpeta `biblioteca-C-bal` | **Vista solo a 433** (`3e314877`, 19:12): los tres niveles entran sin recargar, la pesada no se pierde y en reposo no se dibuja nada. **Corriendo:** `SOLO=niveles,tecnica ANCHO=360,390,1366,1920`. Falta después: toques, errores y guía completa, y avisar a D con el commit bueno |
| Pinza de madera, paso 5 del mechero | `conectar/mechero-separacion-manos` = `399e6746`, carpeta `biblioteca-C-sep` | **Cerrado, sin cambio.** Comparadas cinco entradas del brazo a 360: la de hoy es la que se ve sostener la pinza; la mano queda a 9.8 cm o más de la flama. D la une después de sus cuatro piezas y se la enseña a Gato |
| Flama con «Volver» | `prototipos/C-flama` | Espera a que D suba el suyo |

- `interactivos/balanza/balanza.glb` ya no lo usa la página. No se borró: hace falta el permiso de Gato.
- **Hallazgo:** el Guíame del crisol dice «el aire tiembla… espera a que deje de temblar», y en calidad ligera ese temblor no se dibuja (viene de antes). En deluxe se dejó prendido, sin ver.
- **Error de la pieza, desde el 16 dic (está en `ae8b7a1a`):** al llegar a la altura del fiel, la cámara se regresaba sola a «Brazos», porque `guiaDelPaso` no pasaba `pide`. Corregido en `fd975452`, **sin ver en Chrome**. La prueba lo escondía con sus reintentos; ahora falla si se regresa.
- **Números borrosos en ligera:** no hacer un arreglo propio. A ya lo tiene en Tlahcuilo 1.6.0 (`motores/reposo-nitido`, `0eefc638`). Cuando D lo una en ronda-4, agregar `reposoNitido: true` en `crearPintor` (balanza.js), volver a armar y verlo a 360 y 433.
- **La sal casi no se ve** sobre el fondo blanco en ligera y en alta (viene de antes). Es aspecto: no cambiarla sin permiso de Gato.

### Decisiones de Gato (25 dic, noche)
- **En pausa hasta el 26 de febrero, sin borrar nada:** los personajes (mi parte: `prototipos/c-manos` = `482fe703`) y la idea nueva del mechero (`docs/carriles/C-mechero-idea.md`). También los laboratorios oscuros y la casa, que son de otros.
- Las ideas nuevas se anotan y no se construyen, salvo lo que mejore célula, probeta, separación, Templo Mayor o cuaderno.
- Las prácticas se usan en vertical; el celular acostado queda para después.
- Nadie borra archivos sin uso. Al terminar la unión, D junta una sola lista para que Gato la apruebe.
- Lo que necesite decisión de Gato va al final del mensaje, bajo «DECISIÓN PARA GATO», con recomendación.

### Archivos sin uso (candidatos, NO borrados; para la lista de D)
Revisado por nombre en el código, sin contar `armado/` ni textos. No se ha probado quitándolos.

| Archivo | KB | Por qué |
|---|---|---|
| `interactivos/balanza/balanza.glb` | 65 | La página baja `balanza-{nivel}.glb` desde `712d7600`. **Todavía se usa en ronda-4** hasta que se una la balanza con Tlahcuilo. Al quitarlo hay que ajustar `modelos/balanza/fuentes/copiar-a-la-pagina.mjs` |
| `interactivos/separacion/`: `agitador`, `balanza`, `capsula`, `embudo`, `mechero`, `pinzas`, `probeta`, `soporte`, `tripie` y `vaso` (.glb) | 425 | La página baja `mesa-{nivel}.glb` y los de `fuego/`. Los nombra el texto de `separacion.json`, y los guiones `copiar-a-la-pagina.mjs` de la balanza y del mechero escriben algunos: ajustarlos a la vez |

- `interactivos/mechero/mechero.glb` (146 KB): la página ya no lo baja, pero **no se borra** (regla vigente del encargo).
- **Sí se usan, aunque parezcan sueltos:** `mechero/capsula.glb`, `pinzas.glb` y `tubo-ensayo.glb` (los pide `practicas.js` por nombre armado).
- Los originales de `plantilla/modelos/` no son candidatos: de ahí salen los paquetes.
- Solo en esta PC, sin subir: `biblioteca-C/plantilla/interactivos/sub-flama/` (el único cambio sin subir es `sub-flama.css`, para el «Volver»; respaldo en `docs/carriles/C-pendiente/sub-flama-volver.patch`, sobre `e46ea1d7`) y `kit/minijuego.css` y `.js` (copias de `ef492154`, de D).

## Encargo anterior: la fábrica lista, de una (24 dic, 12:30)
Textos: `C:\Users\Gato\Documents\amoxtli-reunion\FABRICA.md` (manda en el orden), `ENCARGO-TARDE.md`, `PERSONAJES.md` y `JUGABILIDAD.md` (sin tareas para C). Reglas: `C:\Users\Gato\Documents\CLAUDE.md` (cambiaron la 7, la 14 y la 15: el tlacuache y la brasa no van en ninguna pieza).
A Gato se le avisa solo: «ya puedes probar X» o «necesito que decidas Y». Sin subagentes, una prueba pesada a la vez y con turno, commits con `[skip ci]`.

| Paso | Qué | Rama | Estado |
|---|---|---|---|
| 1 | La mano de los personajes: caricatura de cinco dedos, cuatro tonos de piel, manga de bata y de ropa, postura de sostener un hilo, tres transparencias | `prototipos/c-manos` | **subida:** `482fe703`. Vista en Chrome a 433, 360 y PC: 66 a 73 cuadros con tarjeta; sin tarjeta, 44 sólida y 38 transparente. Falta un celular real y que Gato la pruebe (`plantilla/interactivos/manos/personajes.html`) |
| 2 | Dentro de la flama como minijuego completo; más de 30 cuadros adentro sin tarjeta; el salto de la flama del mechero al girar | `prototipos/C-flama` | **subida:** `e46ea1d7`; Gato avisado (24 dic, 14:15). En la página, a 360: con tarjeta 60 cuadros o más; sin tarjeta, por dentro, de 19 a entre 25 y 35 con la PC cargada (piso de nitidez 0.42 y paneles lisos con `data-nitido`). La meta de más de 30 **no se cumple siempre**. Falta un celular real y que Gato la pruebe. El salto del mechero: `c7c23d5a` y `3daec8ed`; al cambiar la calidad y el tamaño del lienzo, 0 cuadros vacíos de 177 |
| 3 | Conectar `separacion` a los seis motores | `conectar/separacion` | **subida:** `6154d18f` (carpeta `biblioteca-C-sep`), con la base b66a775f de D unida y armada. En Chrome a 433 con tarjeta se jugó la práctica completa: bien. Falta la prueba P1; Gato todavía no recibe el «ya puedes probar» |
| 4 | Conectar `balanza` | `conectar/balanza` | **subida:** `4757558b`, con la base b66a775f unida y armada, y marcada como conectada en `contenido/`. Cinco motores. En Chrome a 433 y 360 se jugó bien **antes** de la unión, con el código fuente. **Tlahcuilo espera:** cambia el aspecto y eso va después de la probeta aprobada. Faltan las pruebas P2 y P3; Gato todavía no recibe el «ya puedes probar» |
| 5 | Mechero: una página con qué se logra ahí que no se logre en la flama; una sola idea y un fondo con el laboratorio oscuro de F. **No** seguir la etapa 2 | `docs/carriles/C-mechero-idea.md` | **escrita**; decide Gato |

### Pausa levantada (Gato, 24 dic, 16:00)
C: tiene 27 GB libres (turno.mjs). Orden de Chrome en la PC: E, D («base lista»), F, **C (separación y balanza)**, G, A, B; si alguien no está listo, pasa el siguiente.
- Blender sigue en pausa. Si C: baja de 20 GB: detenerse, guardar, subir y avisar. No borrar nada que Gato no haya autorizado.
- La carpeta temporal se puede vaciar en cualquier momento. De ahí se rescató `docs/carriles/C-pendiente/w8-sin-subir.patch`: cambios de balanza, mechero y pruebas de la copia `w8` (base `00046662`) que no estaban iguales en ninguna rama. Es respaldo: no aplicarlo sin revisarlo. `vc` está limpia y subida.
- Con permiso de Gato se quitaron nueve copias viejas (24 dic); sus ramas siguen.
- D ya adelantó `integracion/ronda-4` a `5a31510f` (Maitl 1.10.2). Contra mis dos ramas solo chocan los `armado/`: al unir, volver a armar. Mis pruebas corren sobre la base `b66a775f`.

**Pruebas que faltan, en este orden** (desde `biblioteca-C-sep`, con turno: `CARRIL=C node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "<marca>" "<comando>"`):

| | Qué | Comando |
|---|---|---|
| ~~P1a~~ | Separación, errores y motores | **pasó:** 33 bien, 0 fallas (24 dic, 16:17, `6154d18f`). Nueve capturas vistas a tamaño completo |
| P1b | Separación, guía a 412 | **pasó** otra vez, 47 de 47, 15 bien y 0 fallas (24 dic, 18:21, `758cbe94`); 50 capturas vistas: los cuatro arreglos se ven bien y «deluxe» de Ajustes abre bien |
| P1c | Separación: arena del paso 9 y los trece errores | **pasó**, 25 bien y 0 fallas (24 dic, 18:59, `e638a8d3`); 9 capturas nuevas vistas. D ya puede unirla |
| P2 | Balanza a 412: errores, monedas y guía | **corrió** (24 dic, 19:38, `b2128821`): 39 bien y 1 falla; 32 capturas vistas. Los tres arreglos de `1400d6c5` se ven bien. La falla («la primera masa queda en el cuaderno») parece de la prueba: la guía ya la había guardado en el mismo Chrome, y un descubrimiento se guarda una vez; ahora la prueba limpia el cuaderno antes. |
| P3 | Separación: Guíame a 360 y pinzas | Guíame a 360 llega al final: pasos 1 a 22 (00:21, `67d14b3a`) y 23 a 47 (01:00, `d3553acd`); 45 capturas vistas. **Error visto y corregido en `1caa4f57`, sin ver en Chrome:** las puntas de las pinzas no tocaban la cápsula (el código las ponía a 120 mm del remache; en el modelo están a 85), nunca se abrían y la mano iba a 110 mm (los aros están a 140). C las había dado por buenas en las capturas de las 22:05: estaba mal. **En la fila** (marca `captura-(gestos|separacion)`): `SOLO=pinzas` en `captura-gestos.mjs` → `%TEMP%\carril-C\separacion-pinzas`, y Guíame `DESDE=tela` a 360 → `separacion-guia5c`. Al pasar: ver las pinzas ampliadas, avisar a Gato y a D. Después, mechero a 360 (`SOLO=guia,guia2 ANCHO=360` en `captura-mechero.mjs`, pedido de D) |
| P4 | Cuadros por segundo de la flama, recorrido completo, sin tarjeta | poner `docs/carriles/C-pendiente/medir-flama.mjs` en una carpeta vacía y correr `node docs/carriles/C-pendiente/sesion-chrome.mjs <biblioteca-C-sep> <esa carpeta> 2` |

**Pinzas, 25 dic (reemplaza lo de `1caa4f57` en P3).** La prueba de `1caa4f57` dio Guíame 14 de 14 y pinzas 10 de 11, pero al ampliar las capturas las dos puntas quedaban por fuera de la cápsula: la medida «punta al borde» no lo detecta. `f14236c8` (`conectar/separacion`) las para a 40°, una punta por dentro y otra por fuera, como en `modelos/pinzas/fuentes/pinzas.py`; medido con los vértices del modelo (34.7 a 37.1 mm y desde 40.2; la pared va de 37.5 a 40). **Sin ver en Chrome.** La falla 11 era de la prueba: leía el aviso cuando ya se había cerrado. Falta ver si la mano queda en los aros.

**Pinzas, 25 dic, 03:21 (`ca94af69`, con Maitl 2.2.0).** Ligera 11 de 11. Vistas en alta: una punta a cada lado del borde y los dedos en los aros. Guíame a 360, segunda mitad, 14 de 14 (`f14236c8`, antes de unir la base). Abierto: en alta, a media prueba los toques dejaron de responder (3 fallas); `captura-gestos.mjs` ya cuenta los toques que llegan para saber si los pierde Chrome o la pieza. `cfb7c5da`: las pinzas ya no brincan al tomarlas, **sin ver**. A 360 px, de cerca, la tarjeta de Guíame tapa un aro.

**Separación, 25 dic, 05:07 (`4c9d3b1e`).** Pinzas 11 de 11 en ligera y en alta; Guíame a 360, pasos 1 a 22, 8 de 8 con la base unida; 23 capturas vistas. Los toques perdidos eran de `ponerCamara` (la matriz de la cámara quedaba vieja hasta el siguiente dibujo): corregido. Las otras fallas eran de la prueba (avisos leídos tarde; arena y agua de más con la PC lenta).
- **Vidrio:** la probeta vacía parecía tener agua hasta 30 mL: el vidrio del kit tiñe lo dibujado atrás, pero no el lienzo vacío. `8ba6b33f` lo corrige en esta pieza (`blendSrc: OneMinusDstAlpha`, alfa a 1), **sin ver**. Si se ve bien, proponerlo a D para `kit/npr.js`: la probeta de E usa el mismo vidrio.
- Falta: paso 6 con el vidrio nuevo y Guíame, pasos 23 a 47, con `8ba6b33f` (en la fila). Luego avisar a Gato y a D.
- Detalle a 360: en los pasos 8 a 10 el soporte pasa por detrás del título.
- Mechero: la cápsula se toma igual de acostado (`ponerPinzas` y `capBorde` en `practicas.js`). Corregirlo con la misma cuenta (`TOMA` en separacion.js) cuando separación se vea bien.

**Separación, 25 dic, 06:35.** Con `b803782a`: Guíame a 360 hasta el agua 6 de 6 y pasos 23 a 47, 14 de 14; capturas vistas a tamaño completo (falta el paso 40, que no toma captura). El vidrio nuevo quita el nivel falso de la probeta vacía. Los avisos de E a 360 no tapan nada en esos pasos.

**Separación, 25 dic, 08:50: Guíame completo a 360.** `conectar/separacion` = `e32cb355`, subida; errores, 23 bien y 0 fallas (09:09), trece capturas vistas. Pasos 1 a 23, 10 bien y 0 fallas; pasos 23 a 47, 14 bien y 0 fallas. Capturas vistas a tamaño completo; el paso 40 no toma captura: sin ver. Lo corregido desde las 06:35:
- `db034b23` y `5a912903`: la mano izquierda del cerillo entra por su lado y sostiene la caja también en la demostración.
- `0d0c2947`: une ronda-4 `5960fe3b` (líquidos de D).
- `e093d54b`: Guíame se atoraba en el paso 7 si la probeta quedaba con menos de 49.5 mL.
- `92235025`: al verter, la arena se quedaba en el vaso (solo salía con la última gota). Ahora resbala al papel con los últimos 10 mL (dato «verificar»): 9.96 g en el papel y 0 en el vaso. Lo cuida `probar-mesa.mjs` y Guíame.

Detalles a 360 sin corregir (acomodo; esperan a la probeta aprobada): el soporte pasa detrás del título (8 a 10); la tarjeta de Guíame tapa la flama (31), la sal (36), casi toda la mesa (25) y un aro de las pinzas (38 y 39); «Brazos» tapa frascos (2 y 4); «Controles alternativos» tapa el vaso (15 y 17) y la piseta (6); el aviso de error tapa el vaso mientras se vierte.

**Separación y mechero en PC con ratón, 25 dic, 10:15.** `conectar/separacion` = `bcb1e9cf`, subida.
- **Separación, PC (1552 × 762):** Guíame 47 de 47, 21 bien y 0 fallas; capturas vistas, con el paso 40. Antes se atoraba en el 10 porque pedía dos dedos: con ratón, los pasos 10, 38 y 39 mandan a «Controles alternativos». En el 22 la tarjeta tapaba las pesas: `alLado()` recorre la vista cuando el kit deja de contar la tarjeta.
- **A 360, pasos 1 a 11:** 8 bien y 0 fallas. La frase «pon dos dedos…» del segundo doblez no sale en captura: sin ver.
- **Mechero a 360** (`164a76f0`): 34 bien y 0 fallas. **En PC:** 36 bien y 0 fallas, 25 capturas vistas; en «¿Por qué?» de «Combustión» la tarjeta ya no tapa la flama.
- **Fuga de gas al apagar en «Combustión»:** causa encontrada, ver abajo.
- Acomodo en PC sin corregir (espera a la probeta aprobada): la mesa del mechero sale chica y sobra hueco; en separación el soporte pasa detrás del título en algunos pasos.
- **Vidrio:** D ya lo tiene en el kit (`623fec26`, ronda-4) y quita el arreglo local de `alVestir` al unir.
- Sin ver: un celular real, el proyector y el vidrio de la probeta de cerca en alta.

**Pinzas del mechero y causa de la fuga, 25 dic, 11:20.** `conectar/separacion` ya está en ronda-4 (`bfc2ca93`). Lo nuevo va en `conectar/mechero-pinzas`, subida, con esa base unida.
- **Pinzas:** toman la cápsula paradas, una punta por dentro y otra por fuera (cuenta compartida con separación en `mechero/pinzas.js`), y la mano se abre con ellas (`PR.abreAros`). Con la base unida, a 360: 29 bien; la única falla es la prueba «franja». En PC, antes de unir la base: 24 bien y 0 fallas. Los dedos entran en los aros. En PC la mesa se ve más chica que antes: revisarla cuando D suba la tarjeta de lado.
- **Fuga, causa:** `seguirMarco()` de `kit/camara.js` mueve la vista con el dedo puesto. Al apagarse la flama cambia el alto del letrero, el eje se corre bajo el dedo y la llave gira sola. Reproducido con `SOLO=franja` en `captura-mechero.mjs`: 45° → 0° → 61° con el dedo casi quieto. También puede pasarle a un alumno. Lo arregla D en el kit; al llegar, repetir «franja» y `SOLO=guia2 ANCHO=360`.
- La prueba de separación con FOTOS=1 calentaba la cápsula sin esperar (`pesar_caliente`): corregida, sin correr.
- Conservar `alLado()` (separación) y `junto()` (mechero) hasta que D avise.

**P4, flama por dentro, 25 dic, 11:27** (`e46ea1d7`, 360 × 800, sin tarjeta gráfica, una corrida). Cuadros por segundo: afuera 19, dentro 22, al bajar el gas 33, al final 36. **La meta de más de 30 no se cumple afuera ni dentro.** Dentro ya usa el piso de nitidez (0.42) y la orilla del cerillo se ve pixelada: bajarlo más no es salida. Dos capturas vistas; los textos se leen. Sin medir en un celular real. No se cambia hasta que Gato la pruebe.
**Al día, 25 dic, 17:35.** `conectar/mechero-separacion-manos` = `399e6746` (sustituye a `8e7dde1e`); D lo une en su siguiente tanda, corre las guías completas y le enseña a Gato el antes y el después (`docs/carriles/C-capturas/manos-antes-despues`).
- Pinza de madera: en `8e7dde1e` no se veía que la mano la sostuviera (lo vio D; C la había dado por buena). Ahora es la postura `mango` con el brazo a lo largo del mango. Vista quieta y llevando el tubo; mechero 41/0 (posturas, tubo, guia2). En el paso 5, al llevar el tubo, el brazo pasa por delante de la flama en pantalla.
- Separación, celular sin Guíame: el aviso va abajo, a lo ancho, y ya no tapa la llave; al pesar, tapa por un momento el pie de la probeta. Gestos 17/0.
- «Conocer»: vista, no tapa a 360, 433, 1366 ni 1920.
- Flama con el «Volver» de D: completa a 360, 433, 1366 y 1920, consola limpia. Falta que D suba `ef492154`; entonces comitear `sub-flama.css` en `prototipos/C-flama` junto con su kit y avisar a D y a F.

**Manos de mechero y separación, 25 dic, 16:40.** `conectar/mechero-separacion-manos` = `8e7dde1e` (sale de `ae8b7a1a`), subida; D avisado para unirla.
- Cerillo: ya no baja de la mesa y el brazo entra por la derecha; con la caja, cada mano por su lado. Llave y collarín: gira la muñeca (`giroMuneca` en `mechero/valores.js`), el brazo solo se mece 45°. Pinza de madera: pulgar y dedos en la punta del mango, en lugar del puño, que obligaba a entrar por el fondo o por la izquierda (`desdePinza`).
- «Controles alternativos» tapaba la banda de «Conocer» en 1366 y 1920; se esconde solo en pantalla horizontal. La regla final está en la fila, sin ver.
- Pruebas: mechero 56/0 (posturas, manos, tubo, guia2), separación 51/0 (gestos), termómetro 38/0 (arranque, motores, toques; usa el mismo `quemador.js`). Suites completas: no corridas. Cuadros con la mano, sin tarjeta: 28 en una corrida y 31 en la siguiente (pide 30): va al límite.
- Sin ver: celular real, Safari, proyector, vidrio de la probeta de cerca, y los agarres de esta tanda en PC.
- Flama, en local y sin subir (`sub-flama.css`): `#sonido` a la derecha y, en PC, el paso final a la izquierda (lo vio F). Entra junto con el «Volver» a la izquierda de D (`ef492154`, sin subir). `kit/minijuego.*` de esta carpeta es una copia de ese commit, solo para probar: no comitearla.

**Balanza, 25 dic, 13:50.** `conectar/balanza` = `ae8b7a1a`, subida, con ronda-4 `e7c98015` unida.
- **Funciona:** Guíame y «tecnica» a 360 y 412, 79 bien y 0 fallas; «Soltar» con «¿Por qué…?» (`probar-soltar-porque.mjs`) bien a 360, 412, 433, 1366 y 1920. Pellizco y lectura a 360, 25 bien, con la base anterior (`1f995ad9`).
- **Corregido:** la sal sale antes que el vidrio de reloj; guardarla cuenta aunque se tome de la parte alta de la base; Ajustes ya no tapa el cero en la lectura de cerca; «Ver todo» deja libre «¿Por qué…?».
- **La mano** (decisión de Gato de la izquierda y la derecha): ángulos elegidos entre seis vistos. Las muestras, desde arriba; la botella, de lado; la base, la izquierda por su lado y la derecha desde arriba; la perilla, por la izquierda y con vaivén (antes la muñeca daba vueltas completas).
- **Acomodo sin corregir** (espera a la probeta aprobada): a 360, en «Controles alternativos», los dos últimos botones salen un poco cortados; con «¿Por qué…?» abierto, «Soltar» tapa unas monedas; en PC, con Guíame, la balanza sale chica.
- **Sin ver:** celular real, Safari, proyector, la mano en movimiento, y varias capturas de Guíame de la última corrida.

**Mechero y separación, 25 dic.** La fuga de gas falsa la corrigió D en el kit (`0c70bd62`): ya no sale en Guíame. `conectar/mechero-pinzas` = `d2d1bc5b`, ya en ronda-4: se quitaron `junto()` y `alLado()`. Falta: repetir «franja» y `guia2`, ver los agarres con la mano corregida en las dos piezas y el vidrio de la probeta de cerca.

~~En espera de D~~ (ya llegó) (11:28): la franja quieta con el dedo puesto y la tarjeta de lado, unidas con `conectar/mechero-pinzas`. No mover esa rama ni quitar `alLado()` y `junto()` hasta su commit.

Sigue (lo de 360 y PC ya está): mechero a 360 y PC (`SOLO=guia,guia2`), agarre de sus pinzas con la cuenta de `TOMA`, aros para A, balanza cuando D suba su kit, cuadros por segundo de la flama y reporte.
- **Mano izquierda del cerillo** (`db034b23`, `mechero/cerillo.js`, la usan separación y mechero): traía un giro de −1.2 que compensaba el lado equivocado; con el kit corregido entraba por la derecha y no agarraba la caja. Ahora usa la postura «cerillo» con el eje vertical y la muñeca del lado del alumno (`IZQ`). Vista en las dos piezas, y desde arriba en la comparación: no toca el tripié.
- La segunda mitad con esa mano: 14 de 14. Dos fallas eran de las pruebas (la caja todavía bajaba; la postura vieja) y se repiten.
- Acomodo a 360, sin corregir: en el paso 31 la tarjeta de Guíame tapa casi toda la flama cuando hay que verla volverse azul; en el 36 tapa la sal de la que habla.

**Visto a 360 px en separación, sin corregir (acomodo; decidir con la probeta aprobada):** la tarjeta «Brazos» tapa la mitad de abajo del frasco de sal y el de arena (pasos 2 y 4); «Controles alternativos» tapa el pie del vaso que se arrastra (paso 15) y de la piseta (paso 6); la tarja no se ve cuando el texto manda la probeta ahí (paso 6, con agua de más).

**Sin ver en Chrome:**
- Flama (`e46ea1d7`): el rótulo de la llave alineado a la izquierda; y de «prende» al final, con el piso de nitidez 0.42 y los paneles lisos.
- Separación (`6154d18f`): ya se vieron un «¿Por qué?» abierto (mojar el papel, primera parte) y cinco errores (rebosar, salpicar, brincar, cápsula rota, tarja). Sin ver: los otros ocho errores, que no toman captura, los demás «¿Por qué?» y la guía completa. Detalles de interfaz en el pedido 30. En el error de la tarja, la balanza tapa el lavabo en «Ver todo» a 412: el alumno lee el aviso pero casi no ve qué pasó.
- Aviso de D (24 dic, 16:25), sin ver en Chrome: (a) separación, al esconderse la barra del navegador: 2 cuadros vacíos en la base; `conectar/separacion` ya mide dentro del ciclo, falta contarlos ahí con `probar-cuadro-vacio.mjs` (de la base de D). (b) Estado en dos renglones: «Controles alternativos» ya baja con las vistas en separación (`89d4786b`); en el mechero de la base se le pasó la regla a D. La entrada nueva del mechero no tiene ese choque: las vistas van dentro de «Más».
- Separación, detalles que quedan: la tarjeta de la predicción (paso 25) tapa casi toda la mesa; la flecha cae sobre la tarjeta en los pasos 22 y 44; la cápsula se ve muy chica en el 24; al evaporar un filtrado turbio el aviso dice «sale café» cuando todavía hay agua, y el café solo se ve al secar.
- Balanza, visto en Chrome (`471a9227`): el pellizco no toma la pieza ni guarda la balanza, el acercamiento se dibuja, y el aviso no tapa el paso. **Sin ver** (`0fded8ba`): «Soltar» se encimaba en «¿Por qué…?»; ahora ese botón se esconde mientras se carga algo.
- Quitar de `balanza.js` la línea `controles.addEventListener("change", cambio)` cuando D mande el commit del kit que la trae para todas las piezas.
- Pruebas de dos dedos: siempre al final y sin cambiar de página después; Chrome pierde los dedos simulados (lo aisló D).
- Balanza, detalles que quedan (aspecto viejo, espera la probeta): «Ver todo» y la vista elegida se ven igual de blancos, como si hubiera dos elegidas; en el paso 14 la mano queda lejos de la pesa que señala la flecha.
- «Prepárate» del mechero en dos columnas: D lo unió a la base (`605896a9`) y lo vio en Chrome a 360 y 390 px.
- Manos corregidas por A y unidas por D (Maitl 2.0.0), vistas en las tres piezas a 412 y 360 px. Aceptables, en opinión de C. Pinzas de crisol del mechero: 12 fotos de cerca vistas; en la mesa y en alto un dedo entra en cada aro; en «tomadas» los dos dedos atraviesan el metal, porque las pinzas se abren (de 48.0 a 67.5 mm entre aros, `ABRIR` 0.14) y la postura no las sigue. Lo hace A en el kit; después C pasa la apertura desde `practicas.js` y corrige `aros3d()`, que mide siempre las pinzas cerradas; con el holograma el metal se dibuja delante de los dedos. Avisado a A.
- **Cuando D una Maitl 2.2.0** (A, `motores/manos-lados`): llamar `MANO.abrir(m)` cada cuadro, con m = metros que cada aro se aleja del centro (0 a 0.010; `abiertas × 2 / 0.14 × 0.010`, con `abiertas` = giro de un brazo), en `mechero/practicas.js` y en `separacion.js` (`abrirPinzas`); hacer que `aros3d()` siga a los brazos; repetir `SOLO=aros` de `captura-mechero.mjs` y ver las 12 fotos. En calidad ligera no hace nada (Blender en pausa).
- Separación, `e322ec10`: pinzas al derecho (la distancia al borde seguía mal: ver P3) y vaso que vierte según su ángulo, **visto** a 412 (`a0` 1.18). La causa del vaso: la malla del agua tenía `matrixAutoUpdate = false` y, en three r187, `updateWorldMatrix(true, false)` no la recalcula. No volver a fijar la malla de un líquido.
- Candado de Chrome de D tomado en las tres ramas (`ac63ae7d`, `0ec3e12f`, `b2128821`).
- «Deluxe» guardado en Ajustes abría en alta (aviso de G): corregido en separación (`98696f08`) y mechero (`f656fa80`). Sin ver en Chrome: guardar deluxe, volver a abrir y mirar cuál queda elegida. El mechero de la base de D conserva la versión anterior.
- Balanza (`4757558b`): el paquete armado con la base de D, los nombres de práctica y muestra sin cortar, el espacio de «Mi cuaderno», los textos del «¿Por qué?» y las prácticas de sólido y polvo completas.
- Todo: ningún celular real.

**Revisado en node durante la pausa (24 dic, 14:31), bien:** mesa de Ollin de separación y de balanza, eslint y armado de la balanza, misterios, «¿Por qué?» (los 17 momentos de las dos
piezas existen y la ruta es la de la página publicada) y reglas de Gato (sin «Códice Vivo» ni crema en lo que ve el alumno). `probar-ollin.mjs` marca 1 MAL en separación: solo falta
que D la anote en su lista (pedido 29).
Después de la pausa, sin prisa: Ollin 1.6.0 ya da el alto del cono y la temperatura dentro de la flama (`cono_m`, `M.enFlama`, pedido 24); la flama todavía usa su propia cuenta.

- El mechero **ya no es pieza modelo y Gato no lo aprobó**: no le ve tanto sentido, la flama saltó un instante al girar y el fondo es muy sencillo. Modelos: la probeta (E) y dentro de la flama (C).
- El aspecto de las piezas viejas no se toca hasta que Gato apruebe la probeta. Conectar motores, sí.
- `piezas/separacion-rapida` es rama vieja: ni se actualiza ni se borra.

## Antes: el encargo grande de la mañana (24 dic, 04:58), terminado
Texto completo: `C:\Users\Gato\Documents\amoxtli-reunion\ENCARGO.md`. Gato duerme: no esperar respuestas; lo que solo él decide se anota.
GitHub es solo respaldo: commits con `[skip ci]`, sin esperar corridas ni arreglar rojos. Sin subagentes. Subir después de cada paso.

| Paso | Qué | Estado |
|---|---|---|
| 1 | Mechero, etapa 1 (entrada y primeros 20 segundos) | **subido:** `cd830a36`, portada de Blender `c6770750`, cuadros `62edb928`. Falta que Gato la pruebe |
| 2 | Propuestas en `docs/propuestas/`: separacion, balanza, estereoscopio, prensa-hidraulica y prensa-jeringas | **subidas:** `c99ef262` |
| 3 | Prototipo «Dentro de la flama» | **subido** en la rama `prototipos/C-flama`, seis vueltas. Aquí `plantilla/interactivos/sub-flama/` queda sin commit a propósito: va solo en su rama (`LEEME.md` tiene fuentes, vueltas y pedidos) |
| 4 | Reunión: `C:\Users\Gato\Documents\amoxtli-reunion\C.md` | **escrito** con los seis; `RESUMEN.md` lo hizo B |

Pruebas en la PC (24 dic, 06:07 a 07:02), sin fallas al final: arranque y motores 27 · manos 17 (sin tarjeta de video: 49 cuadros por segundo, 35 con la
mano) · zonas, extras y ancho 46 · niveles 18 · errores (con niveles, 39) · Guíame a 1552, 13; a 390, 12; a 412, 15; a 360, 14 pasos de 14.
Prototipo en Chrome a 360, 433, PC y proyector: con tarjeta, nitidez completa; sin tarjeta, 40 cuadros afuera y 18 adentro. Nada se ha medido en un celular.
Sin correr después de los últimos cambios: fisica, posturas, flama, seguro y conocer del mechero; y separación, termómetro y balanza completas.
Por ver en la etapa 2: si la flama se metió al tubo, la mancha roja del tubo caliente tiene el corte muy marcado (`brillo` en `quemador.js`).

**Lugar por omisión nuevo (12:05 a 12:20):** Ciudad de México, 2240 m, 92.6 °C («unos 93 °C»). Ya está en `piezas/quimica-completa` (`ac664f00`) y en
`prototipos/C-flama` (`13943d00`). El nombre anterior no se escribe en ningún lado. Grupo tubo en Chrome: 16 bien, 0 fallas. Con `sub-flama/` suelta aquí (y en
su rama), `probar-ollin.mjs` marca 1 MAL: no la tiene en su lista de piezas conectadas. `piezas/separacion-rapida` sigue con el lugar anterior: no se tocó,
todo su trabajo ya está en `piezas/quimica-completa`; ponerla al día espera el sí de Gato. No subir nada desde esa carpeta antes.

## Quién soy
- Carril C: mechero, separación, termómetro, balanza y demás piezas de química. Responde en español de México, corto.
- Carpeta: `c:\Users\Gato\Documents\biblioteca-C`, rama `piezas/quimica-completa`. Segunda carpeta: `C:\Users\Gato\Documents\biblioteca-C-sep` (rama local `conectar/separacion`; su node_modules es un enlace al de biblioteca-C).
- Último commit de trabajo: `758a276e` (interfaz 1.0). Mira con `git status -sb` si ya está subido.
- Puertos: separación 8023, gestos 8025, Maitl del mechero 8033 (variable PUERTO); mechero y termómetro, sin confirmar (están en su captura). turno.mjs suma un desfase en el segundo turno.
- Congeladas: `piezas/mechero-niveles` y `piezas/separacion-niveles`.

## Encargo del mechero (24 dic, 04:00): el mechero será la pieza modelo de Amoxtli
Pausadas: separación, balanza, termómetro y la cuenta de líquidos. **Etapa 1: solo la entrada y los primeros 20 segundos.**
1. Entrada: laboratorio en penumbra y mesa de resina oscura, como la portada de F (`diseno/pagina`, 7cd8bb28). Solo en el mechero se levanta la regla
   de no poner la mesa. Nada de blanco, crema ni café de fondo.
2. La flama ya está encendida, amarilla, y es lo que ilumina: su luz se mueve en la mesa, el metal y la manguera.
3. Primer gesto, sin tarjetas antes: una señal discreta invita a girar el collarín. La flama pasa de amarilla a azul de forma continua, y cambian la luz
   y el sonido. Con Ollin y Maitl de verdad.
4. Después del gesto, el misterio aprobado con su texto intacto. «Investigar» sigue a la práctica.
5. Seguridad: la flama la dejó encendida el maestro (una línea). Para encender por su cuenta, el alumno se prepara: cerillo primero, gas después. No
   cambiar ninguna regla del gas.
6. Interfaz: máximo una fila arriba y una abajo; lo demás en un botón «Más» (teclado y lector). Sin el tutorial de tres tarjetas.
7. Contraste de 4.5 a 1 o más sobre lo oscuro.
8. «Códice Vivo · demo» pasa a «Amoxtli».
9. Sonido: respeta silencio; empieza solo después de un toque.
- Dibujo: metal con reflejos, vidrio, goma y madera distinguibles; flama con volumen, cono y calor; nada recortado ni flotando. Lo que falte de
  Tlahcuilo se pide por escrito; no tocar kit/.
- Rendimiento: 30 cuadros o más en la PC (medía 26 a 28). Primero sombras, transparencias y desenfoques. No bajar la prueba ni quitar funciones.
- Entrega: capturas a 360, 433, PC y proyector, un clip corto de amarillo a azul, los cuadros medidos y tres respuestas honestas. Subir y DETENERSE:
  Gato prueba antes de la etapa 2.

Solo `piezas/quimica-completa`; sin PR, sin main, sin force; un proceso pesado a la vez y con turno.

## Guardado a medias (24 dic, 04:10)
- **360 px:** alambre en verde (Guíame 14 de 14; la palanca se veía de 15 px y no giraba: ahora la cámara se acerca). Pesa de 100 g: el aviso la tapaba;
  arreglo subido sin correr en Chrome. Piseta: sin causa todavía.
- **Balanza a Maitl:** `docs/carriles/C-pendiente/balanza-maitl.patch` (`git apply` y luego `npm run armar`). Nunca ha corrido en Chrome.
- **Pedido 21:** `probar-por-que.mjs` subida sin correr en Chrome.

## Encargo anterior, en pausa (24 dic, 03:00; «Primero los 360 px»)
1. Disco: `va` y `vb` borradas. No borrar nada más; con menos de 20 GB libres no correr nada pesado.
2. Los tres atores a 360 px (alambre, piseta, pesa de 100 g): qué hay bajo el dedo, comparado con 08655af3 (sin interfaz). Si falta espacio, dar aire a
   la escena (guía plegada, barra compacta o cámara más cerca); no bajar los botones de 44 px ni agrandar la zona de agarre. Probar a 360, 390 y 412.
3. Mechero a 412: movimientos de cámara y aviso de gas de más (es de seguridad: encontrar la causa).
4. Velocidad con la mano: 28 de 30. No bajar la prueba.
5. Pedido 17 (hecho), 20 (hecho) y 21 (falta pasar en Chrome y subir).
6. Con los 360 px en verde: balanza a Maitl, y lo que quede de la lista de abajo.

Mismos permisos: solo `piezas/quimica-completa`; sin main, sin force, sin PR. Reporte corto: causa de cada ator, espacio libre y qué quedó en rojo.

### Encargo anterior (sigue en lo que falte; hechos: 1, 2, 3 y 5)
Un commit por paso, en este orden, solo a `piezas/quimica-completa`; sin main, sin force, sin PR; un solo proceso pesado a la vez y con turno.
1. Ver la corrida de GitHub y arreglar lo rojo mío. Lo que falle solo porque falta /interfaz/ se anota para D; no se tapa.
2. Aviso de gas: traer `contenido/por-que/mechero.json` de `motores/por-que` (4eb2d88e) sin cambiarlo y conectar «fuga».
3. Velocidad del mechero: comparar 08655af3 y 1ca58664 en la PC, alternados, 3 veces cada uno, en el mismo turno. Si la interfaz cuesta cuadros, buscar
   primero en sombras, transparencias y desenfoques. La meta sigue en 30: no bajar la prueba ni quitar funciones.
4. Mechero en PC: la guía tapa «Práctica» y la parte alta del soporte, y corta los nombres de los pasos. Que no tape nada; números como en separación.
5. Separación: los 49 pasos en etapas con nombre (Preparar, Filtrar, Evaporar, Pesar). Se ven las etapas y solo los pasos de la actual, botones de
   44 px. No cambiar los pasos.
6. Balanza en PC: «Controles alternativos» tapa el aviso «La balanza está guardada». En el cel, que se note que el panel sigue hacia abajo.
7. Correr en la PC lo que faltó: Guíame completo de separación, «Encender» y termómetro.
8. Balanza a Maitl con `docs/plan-mano-maitl.md`: declarar, controles y llevar muestras. Borrar el arrastre viejo cuando pasen las pruebas. El mechero
   espera las etapas 4 y 5 de Maitl.
La cuenta única de líquidos va después. Reporte corto, con capturas.

## Hecho
1. Corrida #310: 2 fallas mías, arregladas (la prueba del collarín del mechero reinicia la mesa; en separación la mano enseña «sacar» si el paso pide
   otro cerillo).
2. **Paso 5.** `mechero/tubo.js`, `quemador.js` (opción `mesa`), `practicas.js`, botón «Adelantar el tiempo». Tabla de tiempos en
   `docs/plan-mechero-motores.md`. Prueba sin Chrome: `node plantilla/modelos/mechero/fuentes/probar-tubo.mjs`.
3. **Mechero con los seis motores.** Datos en `mechero.json` (`tlamatini`, `coleccion`, y `tlamatini` en cada práctica). `prepararMotores()` en
   `mechero.js`; `mechero/hallazgos.js` lo comparte separación. Sin conectar: los textos `fuga` y `dentro_del_cono` (pedido 14 a E).
4. **Separación, lo mismo.** `prepararMotores()` y `porquePaso()` en `separacion.js`. Falta la cuenta única de líquidos en Ollin.
5. Plan de la mano: `docs/plan-mano-maitl.md`. `motores.json` en clasifica y vacunas (Maitl, Ollin y Tlahcuilo no aplican).
6. **Interfaz 1.0.** Las tres páginas enlazan `fundamentos.css` y `puente.css` y llevan `<body class="… ax" data-tema="claro">`. Antes y después:
   `docs/carriles/C-capturas/interfaz/`. También: «Controles alternativos» ya no tapa «Resumen» en PC (y la cámara no lo cuenta como estorbo:
   `evitar()`), el panel de la balanza se ve completo, y la lista de pasos de separación lleva solo números en PC.

## Decisiones vigentes de Gato
- 24 dic: aprobados los textos de hervor, esperas, tubo vacío, misterios y predicciones, con sus opciones y respuestas.
- 24 dic, Maitl: la muestra que se suelta se queda donde cae; si se sale de la mesa, regresa a su lugar. Con algo en la mano, un dedo lo mueve y dos dedos
  mueven la cámara sin soltarlo; si el gesto usa dos dedos (pinzas), la cámara no se mueve.
- Gas: CUALQUIER gas sin flama es un error, también a 20°; ningún texto dice que poca apertura es segura; ventilar toma tiempo y se ve; 1.7 s y 7.9 s son calibración y no se muestran; cerillo 18 s, un solo dato, calibración.
- Límites: «No toques kit/, Maitl, Ollin ni las páginas de B. Lo que necesites de otros va en «Pedidos».» «Baja lo que se ve, nunca lo que se hace.»
- Lo marcado «verificar» no se le muestra al alumno (incluye la tela de alambre). No borrar mechero.glb: lo usa F.
- Mesa de resina oscura mate, pared blanca fría, piso gris claro; «No pongas la mesa todavía en las piezas». El tubo no frena la flama.
- Mediciones pospuestas: revisa triángulos y llamadas contra 48 mil y 107; mide solo si pasas un tope.
- Semáforo: una ficha, turnos de 10 min o menos y solo lo que cambiaste; suites completas en GitHub; no cierres procesos ajenos. Menos de 20 GB libres: no correr. Si existe `C:\Users\Gato\Documents\pc-ocupada.txt`, no lanzar pruebas.
- GitHub: una consulta a los 40 min del push y otra 15 min después.

## Errores que ya costaron tiempo
- No edites fuentes ni JSON, ni armes, mientras corre una tanda de Chrome: la página cambia a media prueba.
- En una unión, los conflictos de `armado/` se resuelven volviendo a armar, no a mano.
- Pruebas con dos lecturas fijas fallan en GitHub (máquina lenta): sigue toda la bajada.
- La marca de turno.mjs debe aparecer en la línea de comando de cada proceso de la tanda.
- Las capturas regeneradas (docs/carriles/C-capturas, docs/pulido) quedan modificadas SIN commit a propósito. Nada de `git stash` suelto ni `git commit -a`.
- mechero.json tiene dos copias idénticas: plantilla/datos-instrumentos y plantilla/interactivos/mechero.

## Comandos (desde biblioteca-C)
- Sin turno: `node plantilla/modelos/mechero/fuentes/probar-gas.mjs`; `npm run armar`; `npm run tipos|lint|revisar:niveles|revisar:duenos|revisar:manifiesto|revisar:motores`. Todo junto tardó menos de 5 min; no medí cada uno.
- Con turno: `CARRIL=C node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "captura-mechero" "SOLO=tubo,fisica node plantilla/modelos/mechero/fuentes/captura-mechero.mjs"`. Grupos: practicas, tubo, fisica, guia2, seguro, posturas, niveles, flama, errores. Igual captura-separacion.mjs (SOLO=flama) y captura-termometro.mjs (SOLO=toques). Tiempo por grupo sin confirmar.
- Maitl del mechero: `PIEZA=mechero PUERTO=8033 node plantilla/modelos/kit-instrumentos/fuentes/probar-maitl-intencion.mjs` (con turno).
- Fila: `node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --estado`.

## Pedidos abiertos con otros chats
En `docs/carriles/C.md`:
- D: 11, 12, 13 y **17 (urgente: las pruebas del kit no encuentran `/interfaz/` y revisan mis páginas sin estilo)**.
- E: 14 (texto del gas, «avisa y sal»), 15 y 16.
- A: 18 (avisar cuando el kit enlace la interfaz, para quitar mis enlaces).

## Qué leer y qué no
- Sí: docs/lecciones.md, docs/adoptar-interfaz.md, docs/plan-mechero-motores.md, docs/plan-mano-maitl.md; en mechero.js `prepararMotores` y `REGLAS_HALLAZGO`; en separacion.js `prepararMotores` y `porquePaso`.
- No completos, por largos: mechero.js, separacion.js, captura-mechero.mjs, mechero.json, kit/demo.css. Usa Grep.

## Pruebas en la PC (24 dic, 01:16)
- Mechero: 76 de 76 (guia2 a 1552 y 390, tubo, niveles) y motores y manos 27 de 28. Separación: arranque, flama, motores, manos y conocer, sin fallas.
  Balanza: 71 de 71 (toques, lectura, visibles y Guíame a 360).
- Única falla: cuadros por segundo con la mano del mechero, 26 (pide 30). El 23 dic, antes de la interfaz, dio 28. No está comprobado que sea solo la PC
  cargada: ver qué dice GitHub; si allá también falla, comparar contra `08655af3`.

## Siguiente paso exacto
1. Pausa levantada: ver arriba.
2. P1 y «ya puedes probar» separación; P2 y P3 y «ya puedes probar» la balanza; P4.
3. Reporte completo de la lista de la fábrica. Por decidir de Gato: la idea del mechero, los textos nuevos de la balanza y el estilo de la mano.

- **Mano izquierda y derecha: decidido por Gato (24 dic).** A invierte el signo en `kit/manos.js` (sin tocar mallas), D lo une a `integracion/ronda-4` y avisa. C no voltea nada en sus piezas. Cuando D lo una, C ve a tamaño completo cada agarre, por si el pulgar atraviesa o tapa algo, y corrige lo forzado:
  - Mechero: cerillo, caja de cerillos con la otra mano, manguera, llave del gas, collarín, pinzas y pinza de madera.
  - Separación: frascos y cuchara, papel de pesar, piseta (llevar y apretar), probeta, agitador, papel filtro, anillo, los dos vasos, cápsula, tela, pesas, pinzas de crisol, cerillo y caja con la otra mano, llave y collarín.
  - Balanza: muestras, pesas, tornillo del cero, paño y mover la base con las dos manos.
  - En mechero y separación, cada mano entra por su lado.
- Chrome en silencio (orden de Gato, 24 dic): `--mute-audio` en `chrome-temporal.mjs`, igual que D, en `piezas/quimica-completa`, `conectar/separacion` (`e638a8d3`) y `conectar/balanza` (`faf24ad9`). Las ramas de prototipos de C no lo traen: ponerlo antes de correr algo ahí.
- Mechero, sin ver: a 360 × 640 la lista de «Prepárate» tapaba el paso 1; ahora va en dos columnas (`8242146a`). D pone lo mismo en la base.

---

# Relevo de C hasta el 31 dic (movido el 31 dic, noche; nada se borró)

Soy el chat C de Amoxtli: balanza, sal, mechero y separación. Responder en español de México, corto. El siguiente encargo llega del coordinador nuevo: **no empezar nada hasta recibirlo.** Lo viejo está en `archivo/C.md` (no leer al empezar).

## Al día (31 dic)

- **EL VIAJE DE LA MANO (31 dic), ENTREGADO A A:** rama `piezas/oficio-manos` = `33b034ac`, carpeta `biblioteca-C-pin`. Prueba `plantilla/modelos/manos/fuentes/viaje-mano.mjs` (`graba` con turno, `mide` sin Chrome, `prueba`); los viajes de cada pieza, en `viajes/`. Mide ida y regreso de la mano, la manga y lo que lleva; sale en rojo arriba de 0.8 mm.
  - **Resultado:** en el microscopio de A (`f06d7cb3`) fallan los diez viajes, también zurdos. Lista: `amoxtli-reunion\comodidad\C-viaje-de-la-mano.md`; registro y fotos en `c\viaje\`. Parche para A: `C-agarre-de-gota-y-papel.patch` (conecta `gotero` y `papel`); mejora mucho, pero sigue en rojo. La balanza también sale en rojo (mano en la piedra, 11.9 mm).
  - **Errores míos ya corregidos:** el «latigazo» del brazo no existía (la manga a más de 655 mm daba la vuelta al grabar). Y «ninguna postura pasa de 0.8 mm» era falso con lo delgado: `medir-recorrido.mjs` solo busca piel dentro del objeto.
  - **Me toca:** la postura `laminilla` (la laminilla entra 9.4 mm en los dedos). Cuando A corrija, grabar y medir otra vez.
  - **Sin comprobar:** tornillos, pinza y revólver fuera del ocular; otros tamaños, ligera y deluxe; otros caminos del dedo; cuánto del brazo contra la mesa se ve en pantalla; Moto real. Lo repetido (InstancedMesh, como los granos de sal) no se mide y lo avisa al grabar.

- **CABLE ENCHUFADO Y POSTURAS EN FOTO (28 dic, noche), ENTREGADO:** rama `piezas/oficio-manos` = `b4a81fba`. Gato eligió la b, caja gris claro. Los tres `.glb` están en `plantilla/modelos/microscopio/` (188.4, 269.8 y 504.4 KB, dentro del tope); la práctica no cambió. Detalle, estimados y los tres pasos de A (correr `cable-enchufado.mjs` en su rama, sombra, `esCable`; **no copiar mis `.glb`**: traen el frasco del aceite en z −0.120 y A lo movió a −0.165): «Quinta entrega» en `amoxtli-reunion\comodidad\C.md`; fotos en `c\quinta\`. Con esto se cierra lo que faltaba de la cuarta. **Falta:** que Gato le diga a A que lo ponga (A lo leyó y espera su sí), que D una y que Gato lo vea junto al frasco en su lugar nuevo. **Siguiente paso de C:** ninguno pendiente; esperar encargo.
- **OFICIO, CUARTA ENTREGA (28 dic, noche), detenida por Gato:** rama `piezas/oficio-manos` = `f41390f2`, carpeta `biblioteca-C-pin`, todo subido. Detalle, tabla y avisos para A, D y E: `amoxtli-reunion\comodidad\C.md`.
  - **Hecho:** pinza, gotero y papel medidos en todo su recorrido con las dos manos (peor, 0.47 mm). En el ocular, la izquierda lleva los dos tornillos, también para zurdos (0.73), y pasa de uno a otro con `OF.sigue` (0.42). Medidor nuevo: `medir-recorrido.mjs`. Pasaron en `6aa18060`: `medir-oficios`, `medir-posturas`, `oficios.mjs`, tipos, eslint y `armar:revisar`.
  - **Falta:** ver en foto las posturas nuevas; medir en malla alta el cambio de tornillo con la platina abajo y el carro a la izquierda (en ligera, 0.12). `f41390f2` solo cambia la página de muestra, las fotos y el medidor; no se le pasó eslint ni se abrió la página.
  - **Siguiente paso:** `CARRIL=C PUERTO=8023 SOLO=pinza,gotero,papel,muestra node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs foto-oficios "node plantilla/modelos/manos/fuentes/foto-oficios.mjs ../carril-C-pruebas/pin/oficios4"`, mirarlas, y `NIVEL=alta DE=micro` y `DE=macro` con `node medir-recorrido.mjs ocular`.
  - **De otros:** D y E toman mis tres datos de pinza, gotero y papel en `comodidad.json`; A conecta `OF.sigue(id, t, { gira, ocular: true })`. Aviso a A: fuera del ocular, la izquierda en el tornillo grande atraviesa el frasco del aceite hasta 8 mm.
- **OFICIO, TERCERA ENTREGA (28 dic, noche):** rama `piezas/oficio-manos`, carpeta `biblioteca-C-pin`. `ba3e3459` «desliza» · `251c87c7` tornillo chico con la izquierda en el ocular, también zurdos · `450e5654` pinza, gotero y papel · `e4089698` guiones del cable (solo propuesta). 46 medidas, ninguna pasa de 0.8 mm. Medidas, avisos para A, D, G y E y lo no comprobado: `amoxtli-reunion\comodidad\C.md`. **Falta:** que Gato escoja el cable (recomiendo b, enchufado), que A conecte (`ocular: true` en el tornillo chico; el gotero pasa a la izquierda) y que D una.
- **OFICIO DE CADA MANO (28 dic, tarde), ENTREGADO:** rama `piezas/oficio-manos` = `54a8edac`, carpeta `biblioteca-C-pin`. Tabla, medidas, avisos y lo no comprobado en `amoxtli-reunion\comodidad\C.md`; fotos en `comodidad\c\`. **Falta:** que A lo conecte en el microscopio, que D ponga `conOficio` en el molde y que Gato decida las dos manos del ocular (solo hay muestra: `manos/oficios.html?muestra`). El diafragma pasa por poco (0.79 de 0.8 mm).
- **PINTURA SUAVE (28 dic, noche):** rama `motores/pintura-suave`, carpeta `biblioteca-C-pin`, hasta `0882d1c9`. Los seis puntos de «Metal de siempre», hechos y subidos. Apagada en esa rama; A la prendió en el microscopio en `motores/ojos-y-manos` con `0eda025a`: **le falta tomar `0882d1c9`** (tubo del mechero más claro; el microscopio casi no cambia). Se ve con `?pintura=suave`, se apaga con `?pintura=antes`. Entrega y lo no comprobado: `amoxtli-reunion\pintura-suave\c\LEEME.md` (imágenes 8 y 9; las 1 a 7 son viejas). **Falta:** que Gato la vea en su Moto; las siete piezas en ligera y deluxe; la mano en movimiento; la raya negra de la mano en la lupa de deluxe. No tocar `demo.js`, `ojos.js`, mesa, fondo ni rayo.
- **REUNIÓN DEL 28 DIC:** mi archivo es `amoxtli-reunion\reunion-28dic\C.md`. Corregido: el mechero ya dice Amoxtli (`arreglo/reunion-c`, `f53485e2`, desde ronda-4; falta verlo en pantalla). **Me toca después:** bajar el peso del modelo del microscopio (ligera 206 KB de 190, alta 295 de 280; `npm run revisar:manifiesto`), devolver volumen a la mano del tornillo grande y aclarar el vidrio de la laminilla. Espera a Gato: bajar el blanco quemado de la base.
- **Posturas, tercera vuelta:** `piezas/posturas-mano` = `dd4c19df`: `girar_grande_der` (0.76 mm) y cápsula que se enfría en 14 s. A debe conectar `girar_grande_der` en `ojos.js` para zurdos.
- **Posturas de la mano, SUBIDAS (segunda vuelta):** `piezas/posturas-mano` = `e23fd98f`, carpeta `biblioteca-C-bal`. `girar_grande` (tornillo grande, solo con la izquierda, brazo desde abajo) ya no tapa a «girar»; manga nueva en alta y ligera; piñón y cremallera que engranan; cápsula «fría» a 25 °C (Gato dijo SÍ). Uso y límites en `docs/manos.md` de esa rama. Falta: que A conecte las posturas, coloque el bote (`ph/bote.js`) y escriba «esquema» en la ficha del piñón (`demo.js`); verlas en movimiento. Vistos sin tocar: el resorte del guante se ve disparejo de muy cerca con la muñeca doblada, y el atajo `DESDE=tela` de `captura-separacion.mjs` se atora a 390 (la guía completa pasa).

- **Noche del 27 dic, LISTA:** `arreglo/quimica-noche` = `627c404a`, subida; carpeta `biblioteca-C-bal`. Números propios en los json y las tres piezas jugadas en 360, 433, 1366 y 1920. Tabla por pieza, correcciones y pendientes en `docs/carriles/C-noche-27dic.md` de esa rama. Falta: que D la una y que Gato la juegue. A D: `RESBALA_ML`, tela por Ollin térmico y prensa. A E: avisos y tarjetas que tapan.
- **Botella de 1 L:** aprobada por Gato y unida a ronda-4 (`8c9bb6a3`, aviso de D). El coordinador repitió 76 de 76. No subir más a `piezas/botella`.
- **Estimados de la botella, sin fuente:** estrías de la tapa, rosca (no se dibuja) y grosor de pared. Masa 1030 g, «verificar». La ficha de la tapa solo se leyó en el buscador.
- **Anotado, sin tocar:** a 360, el aviso negro «Pesa más de 610 g…» tapa la tapa y el cuello de la botella en el platillo. Ya pasaba antes. Gato: se resuelve con la interfaz nueva de la balanza.
- **Fallas conocidas:** `arreglo/fallas-conocidas` = `4bed67af`, carpeta `biblioteca-C-sep`. Una quitada, 51 siguen; clasificación y comando para la nube en [C-fallas-conocidas.md](C-fallas-conocidas.md).
- **Tres corridas de `arreglo/fallas-conocidas`:** las lanza Gato desde la página de GitHub y avisa. No instalar `gh`, no usar la clave guardada, no mover la rama. Luego se quita solo lo que no salga en ninguna de las tres y tenga causa conocida.
- **Si Guíame se vuelve a atorar en separación,** es lo primero, en su propia rama (entrega de febrero).
- **«¿Por qué?» encima de «Brazos» (360 y 390):** `arreglo/separacion-por-que` = `f449ea45`, subida; carpeta `biblioteca-C-bal`. Gato dijo SÍ a unirla (27 dic); la une D y la prueba la corrige E. PC, Chrome: Guíame 47 de 47 a 360 y 390; `probar-por-que` 15 de 16. La falla es de la prueba (de E): solo acepta el botón a la izquierda; a la derecha empieza en 71 % del ancho y `kit/camara.js` no lo cuenta. Avisado a D.
- **Sal recuperada:** `arreglo/separacion-sal`, subida. Los 4 mL quedan como supuesto, sin fuente; qué se buscó y cómo medirlo en `docs/propuestas/separacion-sal.md` de esa rama. No mover el límite de 90.
- **Dos avisos del motor en la balanza, ciertos y arreglados:** `arreglo/balanza-dos-avisos` = `056f6243`, subida, con ronda-4 `83e34b7d`. Por aprobar y unir. Chrome de la PC a 433: con el crisol sin tocar, en alta, de 60 a 0 cuadros por segundo; contestar bien y subir la vista o recargarse ya no cuenta error. Suite: errores, visibles y niveles a 433 (61 de 61); técnica y Guíame a 360 (43 de 43). Mientras el crisol se enfría sí dibuja, cerca de un minuto, hasta 23 °C. No se tocó `kit/` ni el modelo.

## Ramas y carpetas (todo subido)

| Qué | Rama y commit | Carpeta en `C:\Users\Gato\Documents\` |
|---|---|---|
| Relevo y propuestas | `piezas/quimica-completa` | `biblioteca-C` |
| Balanza, lista para que D la una | `conectar/balanza-numeros` = `ef3398b8` | `biblioteca-C-bal` |
| Sal (trae la balanza) | `conectar/sal` = `db95a41f` (rama activa ahí) | `biblioteca-C-bal` |
| Agitador de separación, SIN VER | `conectar/mechero-separacion-manos` = `47020749` | `biblioteca-C-sep` |

**Ya respaldado en `respaldo/c-locales` (31 dic; no se une), sin commit en esta rama a propósito:** 23 capturas regeneradas (`docs/carriles/C-capturas/gestos`, `docs/pulido`); `interactivos/sub-flama/` (está en `prototipos/C-flama`; solo cambia `sub-flama.css`, respaldado en `docs/carriles/C-pendiente/sub-flama-volver.patch`); `kit/minijuego.css` y `.js` (copias de D, `ef492154`). Nunca `git commit -a` ahí.

## Terminado (falta la aprobación de Gato)

- **Balanza.** Chrome de la PC: monedas 23 de 23 (10 de 10 pasos), brazos 23 de 23 (360 y 433), guía + técnica 360 43 de 43, toques + pellizco 35 de 35. Arreglado: el atorón por redondeo (`CERCA_G`) y que tocar una pesa apagaba el encuadre (`orbitadoAntes`). Avisado a D: no subir más a esa rama sin avisarle.
- **Sal.** Chrome de la PC: sal 19 de 19, visibles 36 de 36, técnica + errores 360 53 de 53; `probar-sal.mjs` bien en node.

**No visto:** nada en celular real; soltar la sal con la mano (las pruebas la ponen directo); limpiarla en deluxe y en PC; el agitador.

## A medias y siguiente paso

1. **Balanza y sal: ya unidas** en `integracion/ronda-4` (`6cddc3f6`). D avisó el 26 dic que fue con el sí de Gato y que sus pruebas en la PC salieron sin fallas. No hay nada que hacer ahí.
2. **Mesa de la balanza** (Gato: SÍ; sin empezar, esperar el encargo). En rama aparte, desde ronda-4, según `docs/propuestas/balanza-mesa/`: más grande en celular, menos pared arriba, el fondo no compite con las escalas y los pasos conservan su acercamiento. Mandar 360, 433 y PC, KB y cuadros por segundo.
3. **Números del 3D** que chocan con la línea del brazo de abajo (60, 80, 200): separarlos. Si pide Blender, solo decir qué se cambiaría y esperar.
4. **Interfaz 1.3.0 de F** (`diseno/muestra` `9a8c5a6c`): F dice que Gato no la quiere en ninguna pieza antes de abrir la fábrica. Con ella van los botones claros y los avisos A7.
5. **Lente en lugar de la página negra:** idea aprobada; NO empezarla antes de abrir la fábrica.
6. **Agitador:** verlo en Chrome.
7. Cuando D suba el reposo nítido: `reposoNitido: true` en `crearPintor` (`balanza.js`).

Anotado, sin tocar: portada crema; masa de la sal (10 g) sin fuente; en ligera no se dibuja el temblor del crisol; la flecha de la pista cae sola a otro renglón a 433; al limpiar, algunos granos se van sin que el paño pase encima.

## Decisiones de Gato vigentes

- Fábrica: abierta 31 dic (margen 3 ene), probada 6 ene. En sus cinco piezas, solo arreglos.
- Nadie une nada sin su sí, salvo lo ya aprobado a D. Nadie borra archivos: los que no se usan se listan (lista en `archivo/C.md`). `mechero.glb` se queda.
- En ligera, ningún paso pide leer los números del 3D: se leen de cerca.
- Blender en pausa hasta que avise. Personajes, laboratorios oscuros, casa e idea nueva del mechero, hasta el 26 feb.
- No tocar `kit/` (excepción: `kit/sal.js`), Maitl, Ollin ni páginas de B.
- Lo que no mide velocidad lo corre el coordinador en la nube; en la PC, solo lo que Gato autorice.
- Disco: parar si baja de 20 GB. Mirar cada captura a tamaño completo; lo no visto se dice.
- Lo que él decide va al final, bajo «DECISIÓN PARA GATO», con recomendación.

## Errores que ya costaron tiempo

- Una ficha por chat en la fila: juntar pruebas en un `SOLO=a,b` o esperar.
- No cambiar de rama ni armar en `biblioteca-C-bal` mientras corre una prueba: lee esa carpeta.
- Antes de culpar a la pieza, revisar la prueba. En la nube hay pocos cuadros y una animación puede no terminar a tiempo.
- Una muestra dentro del vidrio de reloj no lo «tapa» (`revisarMuestra`).
- Si algo no se reacomoda, mirar primero `orbitado`, `viaje` y `gesto` en `cuadro()`.
- `armar` toca `plantilla/pagina/armado`: regresarlo con `git checkout --`.
- `node_modules` de `biblioteca-C-bal` es una unión al de `biblioteca-C`: no borrarlo.
- Los datos de la balanza van en dos copias iguales: `interactivos/balanza/` y `datos-instrumentos/`.

## Comandos (en la carpeta de la rama)

```
CARRIL=C SOLO=monedas ANCHO=360 node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "captura-balanza" "node plantilla/modelos/balanza/fuentes/captura-balanza.mjs C:/Users/Gato/Documents/carril-C-pruebas/<carpeta nueva>"
node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --estado
npm run -s armar; npm run -s armar:revisar; npm run -s tipos; npm run -s revisar:reglas; npx eslint <archivos>
```

`SOLO`: monedas, brazos, guia, tecnica, toques, pellizco, errores, visibles, sal, niveles, lectura.
Para verla: `npx serve -l 8105` y `/plantilla/interactivos/balanza/` (comando sin probar).

## Leer primero

1. `C:\Users\Gato\Documents\CLAUDE.md`
2. `docs/lecciones.md`
3. `plantilla/interactivos/balanza/balanza.js` (solo lo que toque)
4. `plantilla/modelos/balanza/fuentes/captura-balanza.mjs`
5. `plantilla/interactivos/kit/sal.js`

---

# Relevo del 31 dic 2026 (posturas en los dos sentidos), movido el 1 ene 2027

Soy el chat C de Amoxtli: objetos 3D y manos. Responder en español de México, corto. Lo anterior, completo, al final de `archivo/C.md` (buscar solo lo que pida el encargo).

## Lo último: que lo que se lleva no atraviese los dedos (ENTREGADO, falta Gato)
- **Rama** `piezas/oficio-manos` = `f6e74778`, carpeta `biblioteca-C-pin`. Hoja para A: `amoxtli-reunion\comodidad\C-posturas-para-A.md`. Medidas y fotos: `comodidad\c\dos-sentidos\`.
- **Los 9.4 mm de la laminilla no existían.** La grabadora de `viaje-mano.mjs` redondeaba las matrices a 6 decimales y corría los objetos hasta 8 mm. Corregida (`3c7b986e`), con prueba. La lista vieja de `C-viaje-de-la-mano.md` no vale; lleva aviso arriba.
- **Postura `laminilla`: sin cambios.** 0.00 mm en el vidrio, por las orillas, muestra a la vista. Izquierda: punto `[-0.0398, 0.0006, 0]`.
- **Medidores en los dos sentidos:** `medir-oficios.mjs` (`OTRA=1`, `NIVEL=`, `LADO=`, `DETALLE=1`) y `medir-recorrido.mjs`. 27 medidas por malla, ninguna falla.
- **Única postura que cambió:** diafragma (la caja entraba 5.6 mm en la palma; ahora 0.62). Tapa más la platina: espera el sí de Gato.

## Falta
- **De A:** la laminilla al dejarla (mano → platina 14.4 mm): soltar a 17 mm de alto y salir hacia +x; gotero y papel; entrada y salida en el ocular.
- **De C:** el guion `papel` de `viajes/microscopio-demo.mjs` ya no encuentra el papel en la versión nueva de A (`341b2b2b`): ajustarlo y volver a grabar cuando A corrija.
- **Después del domingo:** volver a medir las posturas de probeta, pH, balanza, mechero y separación. Lista al final de la hoja de A.

## Sin comprobar
- La práctica de A con el diafragma nuevo. Deluxe. El cambio de tornillo en el ocular con la malla alta y el medidor nuevo (en ligera, 0.23 mm). La Moto real. `gota-dedo-zurdo` se grabó, pero no se midió.

## Errores de hoy que no hay que repetir
- Una medida rara se comprueba por otro camino antes de dársela a otro chat.
- Las mallas se miden por parte entera, nunca por material: quedan abiertas y exageran.
- Una postura que mide bien puede verse mal: siempre foto desde los ojos del alumno.
- Un turno dura 15 minutos como máximo: fotos en tandas.

## Pendiente de antes
- Cable enchufado (`b4a81fba`): falta que Gato le diga a A que lo ponga; no copiar mis `.glb`.
- Pintura suave, noche del 27 dic, botella, fallas conocidas, ramas y comandos: en `archivo/C.md`.
