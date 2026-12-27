# Medidas de rendimiento pendientes

D corre una sola ronda con todas cuando la construcción quede integrada, con la PC libre: primero ligera; alta y deluxe después.
Si una no pasa, vuelve a su dueño con el dato y la causa probable. **Mientras tanto: rendimiento sin medir.**

| Pieza | Dueño | Página | Nivel | Qué medir | Tope |
|---|---|---|---|---|---|
| «¿Por qué?» de Tlamatini | E | Las cinco piezas que lo usarán, ya conectadas: `microscopio-demo/`, `estereoscopio/`, `balanza/`, `mechero/`, `separacion/` | ligera | Cuadros por segundo con el panel cerrado y al abrirlo (la cámara reencuadra); arranque con y sin el componente | 30 cuadros por segundo; arranque de 5 s |
| Probeta modelo (agua en Tlahcuilo) | E | `probeta-modelo/` | alta y ligera | Segundos hasta ver el agua, desde cero, con la PC quieta (con la PC cargada fueron de 13 a 22 s; el boceto se puede usar a los 2 s). Y en un celular de verdad: segundos y cuadros por segundo | 12 s |
| Amatl y Tlamatini 1.3.0 | E | `unidad-lo-vivo-de-cerca/` y las cuatro piezas que ya los usan: `ph/`, `probeta/`, `dinamometro/`, `termometro/` | ligera | Arranque con y sin los dos motores; tirón al abrir el cuaderno con 30 páginas | arranque de 5 s; 30 cuadros por segundo |
| Agua del tubo en Ollin (paso 5) | C | `mechero/`, práctica del tubo | ligera | Cuadros por segundo con el agua hirviendo y mientras corre «Adelantar el tiempo» (Ollin da más pasos por cuadro); arranque con Tlamatini, Amatl y «¿Por qué?». Rendimiento sin medir | 30 cuadros por segundo o más |

## Revisado sin medir

| Pieza | Triángulos | Llamadas de dibujo | Texturas | Descarga que agrega |
|---|---|---|---|---|
| «¿Por qué?» de Tlamatini | 0 | 0 | ninguna | 16.1 KB por pieza en la más pesada (mechero: `por-que.js` 5.8, `por-que.css` 4.6 y sus textos 5.8 KB, 6 KB comprimido) |
| Amatl y Tlamatini 1.3.0 | 0 | 0 | ninguna | Comprimido, por pieza conectada: 5.2 KB de código (termómetro 9.1, con los lugares de Ollin) y 6.9 KB de estilos con los fundamentos de la interfaz. La letra Inter y la hoja de la red solo se piden al usarlas |

Al abrirse no dibuja nada en 3D, pero cambia el tamaño del instrumento en pantalla: por eso falta medirlo en las piezas.
## Química completa y separación rápida (C)

Lo que falta medir con la PC libre, en una sola ronda, al quedar todo integrado: primero ligera; alta y deluxe después. Estar aquí
significa **rendimiento sin medir**: no se da por bueno.

| Página | Nivel | Qué medir | Tope |
|---|---|---|---|
| `plantilla/interactivos/separacion/` | ligera | cuadros al girar otra vez, con la PC libre: medidos el 23 dic, quedaron justos (mediana 30, de 23 a 35) | 30 cps o más |
| `plantilla/interactivos/separacion/` | alta y deluxe | cuadros al girar y tiempo en prepararse, con tarjeta gráfica (solo hay una corrida sin ella) | sin tope fijado |
| `plantilla/interactivos/mechero/` | ligera | abrir y girar: cambió su código armado; sus controles pasaron a Maitl y el tipo de flama, a Ollin | menos de 5 s · 30 cps o más |
| `plantilla/interactivos/mechero/` | deluxe | cuadros al girar: cambió su pasada de tinta | sin tope fijado |
| `plantilla/interactivos/termometro/` | ligera | abrir y girar: cambió su código armado (`quemador.js`) | menos de 5 s · 30 cps o más |

Paso 3 del mechero (controles en Maitl, 23 dic): no agrega triángulos, llamadas ni modelos. El código pesa 7 KB más, comprimido, en el
mechero y en separación; en separación esa parte baja después de abrir.

Paso 4 (gas suelto con Ollin, 23 dic): tampoco agrega triángulos, llamadas ni modelos. El código pesa 0.4 KB más, comprimido, en
mechero, separación y termómetro.

## Revisado sin turno (23 dic)

| Separación, ligera | Hoy | Tope |
|---|---|---|
| Triángulos por cuadro, con contornos | 48 492 | 120 000 |
| Llamadas de dibujo | 107 | 200 |
| Modelo de la mesa · del fuego | 176 KB · 128 KB (comprimidos, 82 y 66) | 300 KB cada uno |
| Textura más grande | 256 px | 1024 px |

En alta la mesa pesa 287 KB y el fuego 283 (tope 400); en deluxe, 322 y 343 (tope 600). En triángulos del modelo también caben.

## Microscopio (A)

Las mediciones (cuadros por segundo, arranque, procesador frenado) están pospuestas durante la construcción. Cada
carril anota aquí su pieza al cerrar una etapa; D corre una sola ronda con todas, con la PC libre: primero ligera,
después alta y deluxe. **Nada de esta lista está medido: no se da por bueno.**

| Carril · rama | Página | Nivel | Qué medir | Tope |
|---|---|---|---|---|
| A · `motores/microscopio-pendientes` | `plantilla/interactivos/microscopio-demo/` (también con `?incognita=1&muestra=mejilla&guia=enfocar`) | ligera; después alta y deluxe | Cuadros por segundo girando la vista y moviendo la platina, durante un cambio de nivel (ligera → alta → deluxe): la página vuelve a acomodar el modelo en cada cuadro de la transición (300 ms) | El de la pieza: 30 cuadros por segundo en cel de gama baja con ligera; sin cuadros de más de 50 ms durante la transición |
| A · `motores/microscopio-pendientes` | la misma, por el ocular, laminilla de cebolla a 40× | deluxe | Cada cuánto la calidad automática cambia la resolución del campo (676 ↔ 507 px en 390 px de ancho) mientras se enfoca: en la prueba pasó a medio barrido con la tarjeta de la PC | Que no cambie más de una vez por barrido de enfoque ni se note un brinco |
| A · `motores/microscopio-seis` | `plantilla/interactivos/microscopio-demo/` sin `?captura=` (con misterio y Guíame de 17 pasos) y por el ocular | ligera; después alta y deluxe | Cuadros por segundo moviendo el tornillo grande y el chico (cada cuadro con cambios llama a Ollin: `aOllin` + `darPasos(1)`); arranque (la página carga ahora el núcleo de Ollin, la óptica y el cuaderno); tiempo de «Al cuaderno» (copia el campo a JPEG de 1024 px) | los de la pieza: 30 cuadros por segundo en ligera; arranque sin subir más de 10 % contra `integracion/ronda-2` |

## Cuentas sin turno (23 dic, rama `motores/microscopio-pendientes`)

Esta etapa no cambió modelos ni texturas. Paquetes del microscopio (los de C, sin tocar):

| Nivel | Descarga | Triángulos | Llamadas de dibujo |
|---|---|---|---|
| ligera | 190 KB (tope 190) | 24,976 (tope 60,000) | 40 |
| alta | 278 KB (tope 280) | 49,534 (tope 120,000) | 40 |
| deluxe | 531 KB (tope 600) | 135,839 (tope 250,000) | 26 |

Triángulos y llamadas: de `probar-tlahcuilo` del 23 dic sobre `motores/tlahcuilo-retoques` (mismos paquetes). El código
de la página (`armado/demo.js`) pesa 1,100 KB sin comprimir, igual que antes de esta etapa (cambian 21 líneas). Texturas:
no se agregó ni cambió ninguna.
## Unidad «Lo vivo de cerca», segunda vuelta (B)

Piezas cuyo rendimiento **no se ha medido** (durante la construcción relámpago no se miden cuadros por segundo,
arranque ni procesador frenado). D las corre en una sola ronda, con la PC libre: primero ligera.

| Carril | Página | Nivel | Qué medir | Tope |
|---|---|---|---|---|
| B | `plantilla/interactivos/unidad-lo-vivo-de-cerca/` (segunda vuelta, 23 dic) | no tiene niveles: es una página sin 3D | Arranque hasta poder tocar «Seguir»; al abrir el paso 2, arranque del microscopio dentro del marco (`microscopio-demo/?incognita=1&muestra=charco&guia=enfocar`) a 360 × 640 | Página: **verificar** (no encontré tope escrito para una página sin 3D). Microscopio en el marco: el mismo tope que tenga suelto (es de A) |
| B | `plantilla/interactivos/unidad-lo-vivo-de-cerca/` con los tres motores (23 dic, noche) | no tiene niveles: es una página sin 3D | Arranque hasta poder tocar «Investigar». Suma 165 KB del kit sin comprimir (unos 53 KB comprimidos: `guiame.js`, `cuaderno.js`, `caquiztli.js`, `sonido.js` y lo que traen) y, al primer toque, los sonidos | Página: **verificar** (no hay tope escrito para una página sin 3D) |
| B | `plantilla/interactivos/sub-celula-vegetal/c/?unidad=lo-vivo-de-cerca` | ligera | Cuadros por segundo en el peor caso (`__sub.peorCaso(true)`, procesador ×6). Cambió el alto de la escena en pantallas de menos de 640 px de alto y el orden de capas de la guía | 30 cuadros por segundo o más |
| B | `plantilla/interactivos/sub-celula-vegetal/c/`, abierta sola, con tres motores (23 dic, noche) | ligera | Arranque hasta poder tocar «Investigar». Suma unos 165 KB del kit sin comprimir; triángulos 0 (son renders), capas y texturas sin cambio | Arranque de 5 s |
| B | `plantilla/interactivos/clasifica/` con Tlamatini y Amatl (23 dic, noche) | no tiene niveles: actividad 2D | Arranque hasta poder tocar «Investigar». `armado/clasifica.js` queda en 143 KB sin comprimir (antes 125); triángulos 0, imágenes sin cambio | Arranque de 5 s |
| B | `plantilla/interactivos/vacunas/` con Tlamatini y Amatl (23 dic, noche) | no tiene niveles: actividad 2D | Arranque hasta poder tocar «Investigar», y cuadros por segundo mientras corre el brote. `armado/vacunas.js`: 143 KB sin comprimir (antes 126); triángulos 0, imágenes sin cambio | Arranque de 5 s · 30 cuadros por segundo |
| B | `plantilla/interactivos/sub-paramecio/` | ligera | Lo mismo. Cambió dónde se dibuja la etiqueta del ocular y las tiras de papel usadas | 30 cuadros por segundo o más |
| B | Las cinco piezas con la interfaz 1.0 (23 dic, noche): unidad, célula, paramecio, Clasifica y Vacunas | ligera, donde hay niveles | Repetir las filas de arriba: cambiaron el HTML, los estilos y las capas. El vidrio (`backdrop-filter`) va encima del ocular en la unidad. Sin triángulos. `armado/clasifica.js`, 150 KB, y `armado/vacunas.js`, 149 KB, sin comprimir | Los mismos de cada fila |
| B | `plantilla/interactivos/entrar-celula/` (prototipo, 24 dic) | ligera; después alta y deluxe | Cuadros por segundo dentro de la célula, quieto, girando la vista y mientras sale el agua: el fondo se pinta a pantalla completa en cuatro capas. También el arranque al tocar «Empezar». **Contado, sin medir:** 58,606 triángulos por cuadro en el microscopio con su sombra (tope 60,000) y 49,978 en la célula; 51 y 14 llamadas de dibujo | 30 cuadros por segundo; arranque de 5 s |

Para medir célula y paramecio basta correr sus suites **sin** `SIN_MEDIR=1` (`sub-celula-vegetal/pruebas/probar-look-dev.mjs <carpeta> c <ancho>`,
`sub-paramecio/pruebas/probar-paramecio.mjs`): el bloque de «ligera con CPU ×6» es la medición.

## Lo que sí se revisó sin medir (23 dic, segunda vuelta de la unidad)

- Triángulos, llamadas de dibujo y texturas: **sin cambio**. Esta vuelta no toca modelos, capas ni imágenes.
- Peso propio de la página de la unidad: 48 KB de HTML, CSS y JS sin comprimir (`unidad.js` 27 KB, `unidad.css` 10 KB,
  `datos.js` 8 KB, `index.html` 3 KB) más una foto propia de 127 KB (`fotos/mejilla-rosa.webp`). Las otras fotos y el
  microscopio se descargan solo al abrir su paso.

## Página, salón y muestrario (F)

| Carril · rama | Página | Nivel | Qué medir | Tope |
|---|---|---|---|---|
| F · `diseno/pagina` | `plantilla/pagina/` (inicio, viaje y salón), 390×844: `MEDIR=1 node plantilla/pagina/pruebas/probar-pagina.mjs <carpeta>` y `MEDIR=1 … probar-salon.mjs <carpeta>` | ligera; después alta (la página no tiene deluxe) | Cuadros por segundo en la entrada, en reposo, durante el viaje y en el salón; el cuadro más largo del viaje, que es cuando se arma el salón | 30 cuadros por segundo o más |
| F · `diseno/pagina` | la misma, con `GPU=0 SOLO=fluidez` en `probar-salon.mjs` | ligera, dibujo por software | Lo mismo. **Es la que más probablemente no pase**: con la PC ocupada dio 11 en el viaje y 17 en el salón. Las cuentas son 8 de 55 ms, así que lo caro es dibujar: 119,000 triángulos, el contorno de tinta y el lienzo a toda la pantalla | 30 cuadros por segundo o más |
| F · `diseno/pagina` | `plantilla/interfaz/` (muestrario), direcciones A y B sobre el microscopio en uso, 390×844 | ligera | Cuadros por segundo con vidrio y sin él (`data-nitido`). A desenfoca 41 % de la pantalla y B 6 % | 30 cuadros por segundo o más |

## Cuentas sin turno (23 dic, rama `diseno/pagina`, con ventana y luz horneadas)

| Celular, 390×844 | Inicio, con mantas | Salón, con mantas | Peor punto del viaje, destapado | Con la maqueta de G al tope | Tope |
|---|---|---|---|---|---|
| Triángulos | 105,254 | 117,357 | 117,050 | 119,217 | 120,000 |
| Llamadas de dibujo | 86 | 143 | 146 | sin contar | 200 |

- **Con la maqueta de G al tope queda menos de 1 % de margen en el salón.** Cualquier objeto nuevo obliga a quitar otro. La cifra de G es una suma: 117,357 más los 1,860 que le faltan a la maqueta provisional para llegar a 3,000.
- **Descarga:** inicio, 868 KB (modelos 564, código comprimido 215, fuente 48). El salón se baja aparte, solo si se pide: 369 KB de modelos, 178 KB de luz y ventana (tope 600) y 191 KB de código que ya viene, en parte, con el inicio.
- **Texturas:** 3 en memoria en el inicio y 14 en el salón. No hay un tope fijado. La más grande, la pared, mide 2048×964.
- De `probar-pagina` y `probar-salon` del 23 dic. **Rendimiento sin medir** con la luz nueva: los 119 cuadros por segundo del celular de Gato son de la versión anterior.

## Cuentas sin turno (23 dic, rama `motores/microscopio-seis`)

Sin modelos ni texturas nuevas (mismos paquetes de arriba). El código de la página al abrir (`armado/demo.js`) pasó de
1,110,707 a 1,166,723 bytes sin comprimir (55 KB más): entran el núcleo de Ollin con el módulo de óptica y su tabla, el cuaderno
(`kit/cuaderno.js`), la ficha del instrumento y `tlamatini.json`. `kit/cuaderno.css` es una hoja más al abrir.
Llamadas de dibujo y triángulos: sin cambio (no se tocó el 3D). **Rendimiento sin medir.**

Con los objetos en la mesa y la interfaz 1.0 (mismo día): `armado/demo.js` pesa 1213861 bytes; `kit/demo.css`, 64317 bytes, y la letra
Inter suma 48368 bytes a cada pieza. **Medir en cel de gama baja:** cuadros por segundo con el vidrio translúcido (`backdrop-filter`)
sobre el 3D mientras se gira la vista, y el arranque con la letra nueva. **Rendimiento sin medir.**

## Dinamómetro conectado a los seis motores (G)

| Página | Nivel | Qué medir | Tope |
|---|---|---|---|
| `plantilla/interactivos/dinamometro/` | ligera | arranque; cuadros al girar y mientras oscila el resorte | menos de 5 s · 30 cps o más |
| `plantilla/interactivos/dinamometro/` | alta y deluxe | cuadros al girar, tiempo del cambio de nivel y tinta en un celular real | sin tope fijado |

Revisado sin medir: la mesa trae 17,981 triángulos en ligera, 25,161 en alta y 28,059 en deluxe, en 52 partes y sin texturas (contados en los `.glb`, sin los contornos). Pesa 126, 155 y 167 KB. Código armado: 1,041 KB, 303 KB comprimido.

## Prensa de jeringas conectada a los seis motores (G)

| Página | Nivel | Qué medir | Tope |
|---|---|---|---|
| `plantilla/interactivos/prensa-jeringas/` | ligera | arranque; cuadros al girar y al empujar el émbolo | menos de 5 s · 30 cps o más |
| `plantilla/interactivos/prensa-jeringas/` | alta y deluxe | cuadros al girar, tiempo del cambio de nivel y tinta en un celular real | sin tope fijado |

Revisado sin medir: la mesa trae 28,490 triángulos en ligera, 35,411 en alta y 40,326 en deluxe, en 60 partes y sin texturas (contados en los `.glb`, sin los contornos). Pesa 185, 202 y 213 KB. Código armado: 1,077 KB, 315 KB comprimido.
