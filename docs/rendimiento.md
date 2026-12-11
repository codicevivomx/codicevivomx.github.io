# Rendimiento de las 10 piezas

Presupuesto y calidad automática: `docs/estandar-instrumentos.md` §16. Regla de Gato: **en un cel débil se baja lo que
se ve, nunca lo que se hace.**

**Cómo se mide:**

```
node plantilla/modelos/kit-instrumentos/fuentes/medir-arranque.mjs              # las 10 piezas, las tres calidades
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
- **Armado:** el microscopio y el estereoscópico se miden armados (`npm run armar`; el medidor se detiene si el
  paquete quedó viejo).
- **Si se sale:** la suite sale con código 1 cuando una pieza rompe el presupuesto.
- **Calidad real:** entre paréntesis, si la calidad automática bajó de nivel durante la medida.
- **Guíame:** se prueba en cada calidad con la suite de cada pieza y `CALIDAD=ligera|media|alta`.

**Qué no dice esta tabla:** la GPU por software es mucho más lenta que la de un cel real para el 3D, pero no simula
memoria ni temperatura. El dato que decide es el de un cel real (lección 4). Mientras no se mida en uno, se dice.

Las piezas de C todavía no usan `kit/calidad.js`: en ellas las tres calidades miden lo mismo (pedido en
`docs/carriles/A.md`).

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

- **Letra chica en la pizarra.** Con DPR 1 los textos de la tarjeta (13–14 px) y los nombres de los pasos (11 px) se
  ven chicos proyectados desde el fondo del salón. Agrandar todo en pantallas grandes es un cambio de diseño: queda
  para que Gato decida (por ejemplo, una escala mayor desde 1600 px de ancho).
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

<!-- tabla de medir-arranque.mjs -->
Medido el 10 dic 2026 a las 19:37 · CPU ×6 · GPU por software · 390 × 844 @3 · 3G simulada · HTTP/1.1 · mediana de 3 corridas (solo las piezas de A; las de C, pendientes de medir con la PC libre)

| Pieza | Carril | Calidad | Arranque | Portada | Pedidos | KB bajados | GLB KB | Cuadros/s al girar | Llamadas | Triángulos | Textura px | Presupuesto |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| microscopio | A | ligera | 4.8 s (5.5 · 4.7 · 4.8) | 2.0 s | 13 | 494 | 162 | 13 | 75 | 67,303 | 1 | **13 cps al girar** |
| estereoscopio | A | ligera | 4.4 s (4.7 · 4.2 · 4.4) | 1.8 s | 11 | 447 | 131 | 18 | 53 | 49,790 | 256 | **18 cps al girar** |
<!-- fin de la tabla -->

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
