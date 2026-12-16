# Rendimiento de las 11 piezas

Presupuesto y calidad automática: `docs/estandar-instrumentos.md` §16. Regla de Gato: **en un cel débil se baja lo que
se ve, nunca lo que se hace.**

**Cómo se mide:**

```
node plantilla/modelos/kit-instrumentos/fuentes/medir-arranque.mjs              # las 11 piezas, las tres calidades
ESCRIBIR=1 node plantilla/modelos/kit-instrumentos/fuentes/medir-arranque.mjs   # y actualiza la tabla de abajo
node plantilla/modelos/kit-instrumentos/fuentes/medir-arranque.mjs microscopio estereoscopio   # solo esas
CORRIDAS=3 CALIDADES=ligera ESCRIBIR=1 node plantilla/modelos/kit-instrumentos/fuentes/medir-arranque.mjs   # la tabla de abajo: mediana de 3
```

- **Entorno:** Chrome sin ventana, GPU por software (SwiftShader), CPU ×6 y cel de 390 × 844 @3.
- **Arranque:** de abrir la página a que la pieza avisa que está lista. Con caché vacía, 3G simulada (1.6 Mb/s, 562 ms
  de latencia) y gzip como GitHub Pages; toca «Empezar» en cuanto aparece.
- **Cuadros por segundo:** 3 s girando el 3D con el dedo; se cuentan los cuadros del 3D dibujados de verdad.
- **Llamadas, triángulos y textura más grande:** del lienzo 3D, en el peor cuadro del giro, con los contornos incluidos.
- **Varias corridas:** con `CORRIDAS=3` el arranque es la mediana y entre paréntesis van las tres medidas.
- **Portada:** cuándo acabó de llegar la imagen de la portada (lo primero que ve el alumno). **Pedidos:** archivos
  pedidos hasta que la pieza avisa que está lista.
- **PC libre:** solo vale medido con el semáforo de pruebas tomado (`docs/lecciones.md`, 13; lanzador `turno.mjs`).
- **Armado:** las 11 piezas se miden armadas (`npm run armar`; el medidor se detiene si un paquete quedó viejo).
- **Si se sale:** la suite sale con código 1 cuando una pieza rompe el presupuesto.
- **Calidad real:** entre paréntesis, si la calidad automática bajó de nivel durante la medida.
- **Guíame:** se prueba en cada calidad con la suite de cada pieza y `CALIDAD=ligera|media|alta`.

**Qué no dice esta tabla:** la GPU por software es mucho más lenta que la de un cel real para el 3D, pero no simula
memoria ni temperatura. El dato que decide es el de un cel real (lección 4). Mientras no se mida en uno, se dice.

## Antes y después (11 dic): las 11 piezas

Calidad ligera, 3G simulada, CPU ×6, GPU por software, 390 × 844 @3. Las dos medidas son del 11 dic con el semáforo
tomado y la PC libre (nadie más corrió suites), mediana de 3 corridas. «Antes» es main tal como estaba (14:35);
«después», con la receta de arranque rápido en las 9 piezas de C (17:12).

| Pieza | Arranque antes | Arranque después | Portada a la vista | Pedidos | KB bajados | Cuadros/s al girar, antes | después | ¿Cumple? |
|---|---|---|---|---|---|---|---|---|
| microscopio | 4.5 s | **4.3 s** | 1.8 → 1.8 s | 13 → 13 | 494 → 494 | 27 | 37 | sí |
| estereoscopio | 4.1 s | **4.0 s** | 1.8 → 1.7 s | 11 → 11 | 447 → 447 | 40 | 45 | sí |
| balanza | 6.1 s | **3.8 s** | 5.3 → 2.3 s | 36 → 11 | 526 → 416 | 49 | 56 | sí |
| termómetro | 7.3 s | **4.6 s** | 5.7 → 2.1 s | 40 → 14 | 644 → 530 | 40 | 49 | sí |
| probeta | 6.4 s | **4.4 s** | sin dato → 3.1 s | 37 → 12 | 474 → 512 | 55 | 57 | sí |
| pH | 6.5 s | **4.1 s** | 5.6 → 1.8 s | 41 → 14 | 498 → 376 | 27 | 33 | sí |
| dinamómetro | 6.6 s | **4.5 s** | 5.3 → 2.3 s | 37 → 13 | 581 → 470 | 21 | 42 | sí |
| mechero | 6.5 s | **3.8 s** | 5.4 → 1.8 s | 36 → 11 | 527 → 418 | 28 | 55 | sí |
| separación | 8.4 s | **6.3 s** | 6.2 → 2.9 s | 48 → 21 | 868 → 748 | 19 | 38 | **no: arranque 6.3 s y GLB 377 KB** |
| clasifica | 3.9 s | **2.4 s** | 5.2 → 3.3 s | 25 → 13 | 215 → 192 | — | — | sí |
| vacunas | 3.8 s | **2.4 s** | 3.3 → 1.6 s | 23 → 9 | 143 → 88 | — | — | sí |

- **Qué se hizo:** lo mismo que ya tenían el microscopio y el estereoscópico, sin tocar el código de las piezas: la
  portada, los modelos y los datos se piden desde la primera línea de la página (antes el modelo se pedía hasta que
  llegaba el código) y el código va armado en un paquete (`npm run armar`): de ~25 archivos a 1. La portada pintada se
  ve en ~2 s y el 3D carga detrás. Nada de lo que se hace cambió: las 9 suites de C pasan sobre lo armado (vacunas 76,
  clasifica 88, mechero 68, balanza 112, probeta 103, termómetro 96, pH 154, dinamómetro 103, separación 50; 0 fallas).
- **La separación no llega (6.3 s).** Ya todo baja a la vez; lo que queda es peso: 748 KB a 1.6 Mb/s son ~4.2 s de pura
  bajada más dos viajes de 0.6 s. Sus 10 modelos suman 377 KB (el tope es 300 por pieza; solo el mechero pesa 104).
  Para bajar de 5 s hay que quitar ~200 KB de antes del «listo»: modelos más ligeros, o armar la mesa por etapas (lo
  de pesar y filtrar primero; tripié, cápsula, pinzas y mechero, 181 KB, mientras el alumno ya trabaja). Es rehacer
  cómo la página arma su escena: pedido a C en `docs/carriles/A.md`. Las medidas de 8.4–8.8 s que C tomó con la PC
  ocupada resultaron ciertas: 8.4 s con la PC libre.
- **Portada de la probeta:** pesa 152 KB (las demás, 30–70) y por eso tarda 3.1 s en verse. Pedido a C.
- **Cuadros por segundo:** el dibujo no se tocó. La medida se mueve sola entre corridas (el microscopio, sin ningún
  cambio, dio 27 y luego 37), así que las subidas de la tabla no se le pueden atribuir al armado. Todas pasan de 30 en
  la segunda medida; pH (27 y 33) y microscopio (27 y 37) quedan en el límite. Sigue faltando el dato de un cel real
  (lección 4).
- **Probeta, KB:** sube de 474 a 512 porque antes la portada no terminaba de bajar antes del «listo» y no se contaba.

## Antes y después (10 dic)

Calidad ligera, 3G simulada, PC libre. «Antes» es la tabla del 9 dic (una corrida); «después», la mediana de 3 corridas.

| Pieza | | Arranque | Portada a la vista | Pedidos | KB bajados | Llamadas de dibujo | Cuadros/s al girar |
|---|---|---|---|---|---|---|---|
| microscopio | antes | 7.0 s | 5.4 s | 35 | 612 | 115 | 10 |
| microscopio | después | **4.8 s** (5.5 · 4.7 · 4.8) | 2.0 s | 13 | 494 | 75 | 13 |
| estereoscopio | antes | 7.5 s | sin medir | sin medir | 552 | 101 | 7 |
| estereoscopio | después | **4.4 s** (4.7 · 4.2 · 4.4) | 1.8 s | 11 | 447 | 53 | 18 |

- **Con HTTP/2** (`H2=1`, como GitHub Pages y Shopify): microscopio 4.8 s (5.2 · 4.5 · 4.8) y estereoscópico 4.2 s
  (4.4 · 4.2 · 4.2). Casi igual: ya armadas, lo que manda son los KB, no la fila de pedidos.
- **Qué lo bajó:** (1) portada, modelo y datos se piden primero; (2) el código va armado en un paquete minificado
  (`npm run armar`): de ~25 archivos de código a 1 en el estereoscópico y 5 en el microscopio, y ~115 KB menos;
  (3) la bienvenida y lo de después se piden cuando el instrumento ya está; (4) `juntar()` funde las mallas por
  cuerpo. Receta en `docs/estandar-instrumentos.md` §16.
- **Margen corto en el microscopio:** una de tres corridas dio 5.5 s. El medidor sigue marcándolo si la mediana pasa de 5 s.
- **Lo que no se cumple todavía:** 30 cuadros por segundo al girar en ligera con CPU ×6 y GPU por software (13 y 18).
  Las llamadas bajaron, pero ese dato hay que confirmarlo en un cel real (lección 4).
- **Piezas de C:** siguen con los números del 9 dic (tabla anterior, al final) hasta que adopten la receta y se midan.

## Aulas Mixtli Digital: tableta y pizarra (11 dic)

Las aulas tienen tabletas, pizarra digital táctil y proyector. Se probó el Guíame completo del microscopio y del
estereoscópico en tres pantallas, con toques reales (el dedo, no clics del código):

| Pantalla | Tamaño | DPR | Cómo se emula |
|---|---|---|---|
| Tableta vertical | 768 × 1024 | 2 | cel, táctil |
| Tableta horizontal | 1024 × 768 | 2 | cel, táctil |
| Pizarra digital | 1920 × 1080 | 1 | navegador de compu, táctil |

```
PANTALLAS=aulas node plantilla/modelos/estereoscopio/fuentes/captura-estereo.mjs     # oculares y vista normal
SOLO=aulas node plantilla/modelos/microscopio/fuentes/captura-demo.mjs              # AULA=1024: solo una pantalla
```

**Qué revisa, en cada pantalla:** nada se sale ni se puede desplazar; los botones a la vista miden al menos 40 px (la
medida de los controles del kit) y caben; «Guíame» se abre con el dedo; en cada paso la pieza que pide está dentro del
3D, nada la tapa (tampoco la tarjeta) y la flecha está encima; el gesto del paso mueve la pieza sin que la cámara se
mueva sola; por el ocular, lo mismo; nada queda en negro ni sale un aviso de error; el Guíame llega a «¡Listo!».

**Resultado final (PC libre, semáforo tomado):** estereoscópico 73 de 73 (11 pasos en oculares y vista normal, en las
tres pantallas); microscopio 21 de 21 (13 pasos y 6 por el ocular, en las tres). Las suites completas de cel siguen
pasando con los arreglos: estereoscópico 63 de 63; microscopio 301 de 302 (la falla, «Señalar hoja 40× abajo», no se repitió: el grupo de laminillas otra vez dio 106 de 106).

**Lo que falló y se arregló:**

| Pieza | Pantalla | Falla | Arreglo |
|---|---|---|---|
| microscopio | tableta horizontal | «Quita la laminilla»: en la vista completa la pinza abre en ~15 px de pantalla y con el dedo no llegaba al tope (regresaba sola) | el Guíame acerca la cámara a la platina en los pasos de la pinza y la laminilla (`VISTA_PASO` en `demo.js`, como el estereoscópico) |
| las dos | horizontal y pizarra | la tarjeta de Guíame tapaba el botón «Laminilla: …» / «Muestra: …» | la tarjeta baja a 160 px cuando la pieza tiene ese botón (`kit/demo.css`) |
| las dos | tableta y pizarra | el botón «Laminilla» / «Muestra» medía 31 px | 40 px de alto desde 600 px de ancho (`kit/demo.css`) |
| estereoscópico | tableta vertical | «Sonido» quedaba montado sobre la orilla del marco de los oculares | el campo baja 72 px (`estereo.css`) |
| estereoscópico | tableta y pizarra | la lupa de la foto (− / +) medía 32 px y «Ver todo» del 3D de cerca 36 px | 40 px desde 600 px de ancho (`estereo.css`) |

En cel (< 600 px) nada cambió de tamaño ni de lugar.

**Lo que queda, sin arreglar a propósito:**

- **Letra chica en la pizarra:** resuelto el 11 dic (abajo, «Letra grande en la pizarra»).
- **El crédito de la foto** («Foto: …», bajo el campo del estereoscópico) es una línea de texto de 14 px: no cuenta
  como botón en la revisión.
- **Pizarra con navegador de compu:** se emuló con toque y sin `mobile`; una pizarra real puede reportar el puntero
  como ratón. Falta probar en una del aula.

### Capturas

Tableta vertical · tableta horizontal · pizarra, en el mismo paso.

![Microscopio, paso 10 «Quita la laminilla»: la cámara ya va a la platina](rendimiento/aulas-microscopio-guiame.webp)

![Microscopio por el ocular, paso 5 «Diafragma»](rendimiento/aulas-microscopio-ocular.webp)

![Estereoscópico, paso 7 «Sube a 4×» en la vista normal](rendimiento/aulas-estereoscopio-guiame.webp)

![Estereoscópico por los oculares, paso 5 «Enfoca»](rendimiento/aulas-estereoscopio-oculares.webp)

### Letra grande en la pizarra (11 dic)

Solo en pantallas de **1600 px de ancho o más** (`kit/demo.css` y `estereo.css`, un bloque `@media (min-width: 1600px)`).
En celular, tableta y compu no cambia nada.

| Qué | Antes | Ahora |
|---|---|---|
| Texto del paso (tarjeta de Guíame) | 15 px | 24 px |
| «Paso n de N» y avisos del paso | 13 px | 20 px |
| Nombres de los pasos | 11 px, 6 por renglón (se cortaban) | 16 px, 4 por renglón |
| Paso de Guíame por el ocular | 14 px | 22 px |
| Botones (Guíame, Conocer, Ponte a prueba, Controles alternativos, Mirar por el ocular, Volver) | 13.5–16 px | 20–22 px, 64 px de alto |
| «Acercar a» (Tornillos, Platina…) | 14 px | 20 px |
| Fila del ocular (Dibujo, Centrar, Señalar, Perillas…) | 10 px | 16 px |
| Laminilla / Muestra, Sonido, Ver todo, lupa de la foto | 12–13 px | 18–20 px |

El panel de la derecha pasa de 340 a 460 px para que quepan, y sus cuatro botones van de 2 en 2.

**Repetido con la letra grande (PC libre, semáforo tomado):** `PANTALLAS=aulas` en el estereoscópico, 73 de 73;
`SOLO=aulas` en el microscopio, 21 de 21 (las tres pantallas; tableta sin cambio). No se agrandaron las fichas de
«Conocer» ni el título: no se pidió. Sigue faltando probar en una pizarra real.

![Pizarra, microscopio, paso 10: tarjeta y botones con letra grande](rendimiento/pizarra-letra-microscopio-guiame.webp)

![Pizarra, microscopio por el ocular, paso 6](rendimiento/pizarra-letra-microscopio-ocular.webp)

![Pizarra, estereoscópico por los oculares, paso 5](rendimiento/pizarra-letra-estereoscopio-oculares.webp)

<!-- tabla de medir-arranque.mjs -->
Medido el 11 dic 2026 a las 17:12 · CPU ×6 · GPU por software · 390 × 844 @3 · 3G simulada · HTTP/1.1 · mediana de 3 corridas

| Pieza | Carril | Calidad | Arranque | Portada | Pedidos | KB bajados | GLB KB | Cuadros/s al girar | Llamadas | Triángulos | Textura px | Presupuesto |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| microscopio | A | ligera | 4.3 s (4.7 · 4.3 · 4.3) | 1.8 s | 13 | 494 | 162 | 37 | 75 | 67,303 | 1 | ok |
| estereoscopio | A | ligera | 4.0 s (4.2 · 4.0 · 4.0) | 1.7 s | 11 | 447 | 131 | 45 | 53 | 49,790 | 256 | ok |
| balanza | C | ligera | 3.8 s (4.0 · 3.8 · 3.8) | 2.3 s | 11 | 416 | 64 | 56 | 70 | 26,231 | 1 | ok |
| termometro | C | ligera | 4.6 s (4.8 · 4.6 · 4.5) | 2.1 s | 14 | 530 | 195 | 49 | 87 | 49,386 | 1 | ok |
| probeta | C | ligera | 4.4 s (4.6 · 4.4 · 4.4) | 3.1 s | 12 | 512 | 72 | 57 | 27 | 14,274 | 1 | ok |
| ph | C | ligera | 4.1 s (4.4 · 4.1 · 4.1) | 1.8 s | 14 | 376 | 43 | 33 | 96 | 47,851 | 256 | ok |
| dinamometro | C | ligera | 4.5 s (4.6 · 4.5 · 4.3) | 2.3 s | 13 | 470 | 148 | 42 | 96 | 44,001 | 1 | ok |
| mechero | C | ligera | 3.8 s (4.0 · 3.8 · 3.7) | 1.8 s | 11 | 418 | 104 | 55 | 43 | 29,270 | 1 | ok |
| separacion | C | ligera | 6.3 s (6.5 · 6.3 · 6.3) | 2.9 s | 21 | 748 | 377 | 38 | 172 | 106,041 | 1 | **arranque 6325 ms, GLB 377 KB** |
| clasifica | C | ligera | 2.4 s (2.5 · 2.4 · 2.4) | 3.3 s | 13 | 192 | 0 | — | — | — | — | ok |
| vacunas | C | ligera | 2.4 s (2.4 · 2.4 · 2.4) | 1.6 s | 9 | 88 | 0 | — | — | — | — | ok |
<!-- fin de la tabla -->

## Mini 3D del ocular en el cel (11 dic)

Lo encontró Gato en su cel: en «Mirar por el ocular» el 3D chico de abajo tenía la cámara fija (no se giraba ni se
acercaba), se veía chico y, con la calidad ligera, borroso.

| Qué | Antes | Ahora |
|---|---|---|
| Cámara del 3D chico (microscopio) | fija | un dedo en vacío gira la vista, dos dedos acercan o alejan, con límites; Guíame la lleva a la pieza del paso; «Ver todo» regresa |
| Dos dedos con uno sobre una perilla (los dos) | la perilla giraba | la perilla se suelta (y si apenas empezaba, regresa) y los dos dedos acercan o alejan (`kit/dedos.js`) |
| Resolución del 3D chico (los dos) | la de la calidad (×1 en ligera) | la de la pantalla (×3 en un cel de DPR 3) |
| Alto del 3D chico, microscopio (360 · 390 · 412 px) | 225 · 242 · 294 px | 268 · 288 · 340 px |
| Alto del 3D chico, estereoscópico (360 · 390 · 412 px) | 290 · 333 · 390 px | 310 · 353 · 410 px |
| Campo del microscopio en el cel | 88 % del ancho | 82 % del ancho (no lo tapa nada: el 3D crece hacia abajo) |

**Pruebas (PC libre, semáforo tomado):** `prueba-ocular-cel.mjs` con toques reales a 360 × 800, 390 × 844 y
412 × 915 con DPR 3 y calidad ligera: microscopio 64 de 64, estereoscópico 64 de 64 (resolución, no tapa el campo,
un dedo en vacío gira sin mover controles, un dedo en la perilla la gira sin mover la cámara, tres pellizcos con un
dedo en la perilla sin girarla, pellizco en vacío, límites tras giros y pellizcos enormes, Guíame y «Ver todo»).
Suites completas: estereoscópico 63 de 63; microscopio 302 de 302 (en la primera corrida, 300: las dos fallas
eran revisiones que pedían el campo al 88 %; ahora piden 82 % y 3D ≥ 320 px).

Antes · ahora · con Guíame (360 × 800, DPR 3):

![Microscopio por el ocular en un cel de 360 px: antes, ahora y con Guíame en el tornillo macrométrico](rendimiento/ocular-cel-microscopio.webp)

![Estereoscópico por los oculares en un cel de 360 px: antes, ahora y con Guíame en los tubos](rendimiento/ocular-cel-estereoscopio.webp)

## Por qué nadie llegaba (análisis del 9 dic; los tres puntos del arranque ya se hicieron el 10 dic)

**Arranque (~7 s con 3G).** En el microscopio bajan ~610 KB en ~35 pedidos. Lo que más pesa, ya con gzip:

| Archivo | KB con gzip |
|---|---|
| three.core.js + three.module.min.js | 104 + 88 |
| microscopio-detalle.glb | 162 |
| demo.js | 38 |
| GLTFLoader.js | 26 |
| celulas.js | 21 |
| meshopt_decoder | 8 |

Con 1.6 Mb/s, 600 KB son ~3 s de pura bajada; el resto es latencia (562 ms por cada ronda de pedidos encadenados).
Ya se agregaron precargas (`modulepreload`) a las páginas de A para que los módulos bajen en paralelo
(`revisar-precargas.mjs` dice cuáles faltan). Para bajar de 5 s falta, en este orden:

1. Mostrar la portada (imagen fija) y los controles mientras baja el 3D, y contar «listo» cuando ya se puede tocar.
2. Bajar el GLB después del JS de la página y no en serie con él (precarga del GLB con `fetch` temprano).
3. Un solo archivo de three (core + módulo) recortado a lo que se usa: ahorra ~80 KB y un pedido.

**Cuadros al girar (2–10 por segundo con CPU ×6).** El perfil muestra que el costo es JavaScript por cuadro más
llamadas de dibujo, no los triángulos: sin freno de CPU el estereoscópico da ~29 cps con la misma GPU por software. Con
CPU ×6, cada llamada de dibujo cuesta seis veces más. Lo que más ayuda: **juntar las mallas fijas que comparten material
en una sola** (100+ llamadas → ~30). Queda como pendiente de A para el microscopio y el estereoscópico, y como pedido a C.

**Variación entre corridas.** Los cuadros por segundo cambian mucho si hay otra suite corriendo en la PC (el
microscopio dio 22 cps y el estereoscópico 18 en una corrida tranquila, 10 y 7 en otra). Medir solo con la PC libre.

## Guíame en cada calidad (9 dic, 23:29–23:52, PC libre)

| Pieza | ligera | media | alta |
|---|---|---|---|
| microscopio (`SOLO=blindaje captura-demo.mjs`: 12 pasos de Guíame + 9 laminillas) | ok | ok | ok |
| estereoscopio (`captura-estereo.mjs` completa) | 50 ok, 0 fallas | 50 ok, 0 fallas | 50 ok, 0 fallas |

Las piezas de C se prueban así cuando usen `kit/calidad.js` (pedido en `docs/carriles/A.md`).

## Tabla anterior (9 dic, antes del arranque rápido, el armado y `juntar()`)

Medido el 9 dic 2026 a las 23:25 · CPU ×6 · GPU por software · 390 × 844 @3 · 3G simulada

| Pieza | Carril | Calidad | Arranque | KB bajados | GLB KB | Cuadros/s al girar | Llamadas | Triángulos | Textura px | Presupuesto |
|---|---|---|---|---|---|---|---|---|---|---|
| microscopio | A | ligera | 7.0 s | 612 | 162 | 10 | 115 | 67,303 | 1 | **arranque 7015 ms, 10 cps al girar** |
| microscopio | A | media | 7.2 s | 612 | 162 | 3 | 115 | 67,303 | 1 | **arranque 7218 ms** |
| microscopio | A | alta | 7.3 s | 612 | 162 | 2 | 115 | 67,303 | 1 | **arranque 7301 ms** |
| estereoscopio | A | ligera | 7.5 s | 552 | 131 | 7 | 101 | 49,790 | 256 | **arranque 7525 ms, 7 cps al girar** |
| estereoscopio | A | media | 6.9 s | 552 | 131 | 4 | 101 | 49,790 | 256 | **arranque 6895 ms** |
| estereoscopio | A | alta | 7.7 s | 552 | 131 | 5 | 101 | 49,790 | 256 | **arranque 7699 ms** |
| balanza | C | ligera | 5.9 s | 492 | 55 | 8 | 68 | 23,666 | 1 | **arranque 5941 ms, 8 cps al girar** |
| balanza | C | media | 5.9 s | 492 | 55 | 9 | 68 | 23,666 | 1 | **arranque 5941 ms** |
| balanza | C | alta | 5.9 s | 492 | 55 | 6 | 68 | 23,666 | 1 | **arranque 5944 ms** |
| termometro | C | ligera | 6.5 s | 592 | 173 | 8 | 64 | 43,234 | 1 | **arranque 6537 ms, 8 cps al girar** |
| termometro | C | media | 7.0 s | 592 | 173 | 7 | 64 | 43,234 | 1 | **arranque 6984 ms** |
| termometro | C | alta | 6.5 s | 592 | 173 | 7 | 64 | 43,234 | 1 | **arranque 6467 ms** |
| probeta | C | ligera | 6.7 s | 612 | 72 | 9 | 27 | 14,274 | 1 | **arranque 6713 ms, 9 cps al girar** |
| probeta | C | media | 6.2 s | 612 | 72 | 8 | 27 | 14,274 | 1 | **arranque 6180 ms** |
| probeta | C | alta | 6.3 s | 612 | 72 | 9 | 27 | 14,274 | 1 | **arranque 6271 ms** |
| ph | C | ligera | 6.6 s | 482 | 43 | 4 | 99 | 48,043 | 256 | **arranque 6572 ms, 4 cps al girar** |
| ph | C | media | 7.5 s | 482 | 43 | 4 | 99 | 48,043 | 256 | **arranque 7462 ms** |
| ph | C | alta | 7.0 s | 482 | 43 | 4 | 99 | 48,043 | 256 | **arranque 7001 ms** |
| dinamometro | C | ligera | 6.6 s | 552 | 133 | 5 | 92 | 40,959 | 1 | **arranque 6588 ms, 5 cps al girar** |
| dinamometro | C | media | 6.4 s | 552 | 133 | 6 | 92 | 40,959 | 1 | **arranque 6389 ms** |
| dinamometro | C | alta | 6.8 s | 552 | 133 | 6 | 92 | 40,959 | 1 | **arranque 6802 ms** |
| clasifica | C | ligera | 3.9 s | 174 | 0 | — | — | — | — | ok |
| clasifica | C | media | 4.3 s | 221 | 0 | — | — | — | — | ok |
| clasifica | C | alta | 4.1 s | 263 | 0 | — | — | — | — | ok |

## Ollin · prototipo de rendimiento del motor (15 dic, PC con el semáforo tomado)

No es una pieza: es el prototipo de `plantilla/interactivos/kit/ollin/prototipo/` (núcleo + térmico de la versión 3 de
`docs/motor.md`). Criterio escrito antes de medir (`prototipo/LEEME.md`). Lectura completa en `docs/motor.md` §11.3.
PC: Ryzen 7 5700X. node 24.22, Chrome 159 sin ventana, Firefox 148. **Sin cel real y sin Safari.**

µs por paso del mundo (mediana · percentil 95 · peor bloque de 500 pasos):

| Medida | Mesa | node | Chrome | Chrome, CPU ×6 | Firefox (reloj de 1 ms) | Tope (con ×6) | |
|---|---|---|---|---|---|---|---|
| 1 | (a) separación: 12 cuerpos, 20 contactos | 2.19 · 2.72 · 3.09 | 2.20 · 2.60 · 3.80 | 20.0 · 22.0 · 25.0 | 4 · 6 · 8 | p95 ≤ 20 | **no pasa** |
| 1 | (b) libre: 50 cuerpos, 100 contactos | 29.3 · 34.1 · 45.0 | 26.5 · 29.0 · 42.5 | 230 · 239 · 272 | 40 · 55 · 80 | p95 ≤ 100 | **no pasa** |
| 2 | (a), tras quitar reservas de memoria | 2.20 · 2.86 · 4.45 | 2.20 · 3.00 · 4.60 | 19.2 · 21.0 · 21.6 | 2 · 4 · 6 | p95 ≤ 20 | **no pasa, por 5 %** |
| 2 | (b) | 29.5 · 34.0 · 34.8 | 26.5 · 32.5 · 45.0 | 222 · 234 · 277 | 40 · 50 · 65 | p95 ≤ 100 | **no pasa** |

- Conservación en 100 000 pasos: energía y masa, error 0 con suma compensada; 6.3 × 10⁻¹⁴ y 1.5 × 10⁻¹⁴ sin ella.
- Determinismo: huella `28b32edbe1c94950` en node, Chrome, Chrome ×6 y Firefox; igual con 1 y con 200 pasos por cuadro.
- `Math.exp` no da lo mismo en Chrome 159 que en Firefox 148 y node 24 (19 367 de 200 001 puntos distintos).
- Ningún paso de más de 1 ms en node (peor: 0.23 ms en la medida 1, 0.04 en la 2). Doble búfer: 2 % del paso. Suma compensada: de 3 a 11 % con ×6.
- Propuesta: fijar el tope con un cel real (falta medirlo con `medir.html`); islas para la mesa grande.

### Cel de Gato y motor real (16 dic)

| Qué | Dónde | Resultado |
|---|---|---|
| Prototipo, mesa (a), `medir.html` | **cel de Gato** (marca, modelo y navegador: falta anotarlos) | **p95 2.6 µs por paso**; huella `28b32edbe1c94950`, la misma que en node, Chrome y Firefox |
| Motor real (`kit/ollin/nucleo.js` + `termico.js` 1.0.0), mesa de 10 entidades | node 24, PC de Gato | mediana 5.5 µs · p95 10 µs (dentro de `probar-ollin.mjs`; incluye evaporación, disolución, eventos y la vista) |

El cel de Gato va como la PC sin freno; «Chrome con CPU ×6» resultó unas 8 veces más lento que ese cel. Falta medir el
motor real en navegadores y en un cel débil.
