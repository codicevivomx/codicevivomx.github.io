# Look-dev de sub-simuladores: célula vegetal en versión C y en versión B (carril B, 20–22 dic 2026)

> **Decisión de Gato (21 dic 2026): técnica C** para los tres sub-simuladores del piloto (célula, paramecio y
> sal/cristal). Interfaz «propuesta» (ocular sobre negro, mesa clara) y fondo crema de la escena, las dos a prueba.
>
> **Por qué C:**
> - **Se ve como la hoja deluxe hoy**, porque es el mismo render. B solo llegaba con trabajo de A en `kit/npr.js`.
> - **Arranca en frío en 4 s** con 4G lenta; B tardaba 10 s (el tope del taller es 5 s), casi todo por el motor.
> - **Pesa la quinta parte:** 194–271 KB contra 1 369 KB.
> - **En esta práctica girar la cámara no enseña nada:** lo que importa pasa en el ocular y en la orilla del
>   cubreobjetos. Donde sí enseña (el cristal de sal) se resuelve con una vuelta de renders
>   (`docs/sub-simuladores.md` §4).
> - Los cuadros por segundo no decidieron: las dos pasaban el piso de 30.
>
> **Qué cambió después de la decisión:** la versión B salió de la página (carpeta `b/`, su `.glb` y sus pasos de
> prueba; quedan en el historial, último commit con B: `66f5b52`). Este documento se queda como registro de la
> comparación: la tabla, las capturas y el render «B meta» siguen abajo tal como se midieron el 20–21 dic. La
> célula final (platina del microscopio deluxe, ocular nuevo, interfaz «propuesta») está descrita en
> `docs/sub-simuladores.md` §1; sus números no son los de esta tabla.

Gato vio el prototipo de la célula: la lógica sirve, el aspecto no (el café se ve antiguo y queda muy por debajo del
microscopio deluxe). Antes de hacer más sub-simuladores hay que decidir **cómo se pinta la mesa**. Aquí está la misma
célula hecha de las dos maneras, con el mismo cerebro y las mismas manos, para decidir con datos.

- **C** = escena isométrica fija con renders de Blender (un solo ángulo, en capas) + ocular pintado con código.
  `plantilla/interactivos/sub-celula-vegetal/c/`
- **B** = escena 3D en la página (three.js) con los mismos modelos, cámara que se puede girar.
  `plantilla/interactivos/sub-celula-vegetal/b/`

Para ver la que quedó: servir `plantilla/interactivos/` y abrir `sub-celula-vegetal/c/`
(`?calidad=ligera|alta|deluxe`, `?tema=clara|oscuro` para las otras dos direcciones de interfaz). La versión B ya no está en la página.

## Qué se comparte y qué cambia

| Pieza | Archivo | C | B |
|---|---|---|---|
| Cerebro (ósmosis, agua bajo el cubreobjetos) | `comun/osmosis.js` | igual | igual |
| Ocular pintado con código | `comun/ocular.js` | igual | igual |
| Manos: gestos, práctica, cuaderno, controles alternativos, textos, gancho de pruebas | `comun/practica.js` | igual | igual |
| Interfaz provisional | `comun/interfaz.css` | igual | igual |
| Modelos de Blender (mismos nodos `sub_*`) | `plantilla/modelos/sub-celula/fuentes/modelos.py` | renders en capas | `.glb` |
| Encuadres («mesa» y «acción») | `comun/encuadres.json` | los mismos | los mismos |
| **Piel** (lo único distinto) | `c/piel.js` (8 KB) · `b/piel.js` (10 KB) | lienzo 2D con capas WebP | three.js + `kit/npr.js` de hoy |
| Prueba con toques reales | `pruebas/probar-look-dev.mjs` | la misma | la misma + girar la cámara |

La práctica habla en milímetros de la escena de Blender; la piel solo traduce mm ↔ pantalla. Por eso cambiar de C a B
(o al revés) después **no toca ni el cerebro ni las manos**: es cambiar un archivo de ~10 KB y los archivos de arte.

## 1 · Modelos compartidos

`modelos.py` arma desde cero, en mm, con origen en el centro del cubreobjetos: mesa, platina con dos pinzas de resorte,
laminilla de 75 × 25 × 1 mm con canto verdoso, extremo esmerilado y «cebolla» escrito a lápiz, cubreobjetos de 22 × 22,
pedacito de piel de cebolla morada debajo, gotero de 85 mm (bulbo suelto y apretado, nivel que baja), dos frascos con
nivel y rótulo, tira de papel filtro (seca y mojada), pila de tiras y lugar de las usadas. Materiales con los extras
`cv_*` del microscopio deluxe (metal en bandas, vidrio F3F7F5 a 0.12 con canto 4E9C74, tinta #3A2716).

| Nodo | Triángulos |
|---|---|
| `sub_platina` | 2 132 |
| `sub_frasco_sal` · `sub_frasco_llave` (con sus líquidos) | 2 057 · 1 835 |
| `sub_gotero` (vidrio 240, líquido 124, bulbo 1 182, bulbo apretado 1 182) | 2 728 |
| `sub_pinza_izq` · `sub_pinza_der` | 374 · 374 |
| `sub_laminilla` (con rótulo), `sub_cubre`, `sub_cebolla`, `sub_charco`, `sub_gota` | 595 · 12 · 56 · 166 · 128 |
| `sub_papel`, `sub_papel_mojado`, `sub_papel_pila` | 68 · 16 · 204 |
| `sub_mesa` | 444 |
| **Total** | **11 189** (tope de la lección 4: 120 000) |

`.glb` sin comprimir: **283 KB** (tope: 300 KB). Revisión de la skill de modelado (tres vueltas): silueta reconocible
de cada pieza; biseles en platina, mesa y frascos; el metal en bandas se lee en las pinzas; **lo que no pasa**: la mesa
es un plano liso de un tono (sirve de fondo, no de arte) y las pinzas siguen simples vistas de cerca.

## 2 · Ocular (compartido)

Pintado con código a partir de tres fotos abiertas de Wikimedia Commons (autor y licencia leídos de la API de Commons
el 20 dic; `plantilla/interactivos/sub-celula-vegetal/fotos/creditos.json`): una sola capa de células, la vacuola de
un color distinto en cada célula (de magenta a violeta, una de cada ocho casi sin color), núcleo casi sin color, pared
de doble línea, sin «fibras». En plasmólisis el protoplasto se despega, se redondea y se oscurece. El **mismo %** se ve
en la pantalla y queda en el cuaderno (lo comprueba la prueba).

![Foto y pintura lado a lado](fidelidad/look-dev-sub/ocular-lado-a-lado.webp)

Lo que la pintura todavía no tiene de la foto: puntas de célula más afiladas, estomas, y el grano fino del citoplasma.
Página viva de la comparación: `sub-celula-vegetal/fotos/lado-a-lado.html`.

## 3 · Lado a lado con la hoja deluxe del microscopio

![C, B, B meta y la hoja deluxe](fidelidad/look-dev-sub/c-b-hoja-lado-a-lado.webp)

![C y B en el encuadre de acción](fidelidad/look-dev-sub/c-b-accion.webp)

![C y B en el celular](fidelidad/look-dev-sub/cel-c-b.webp)

- **C** se ve como la hoja: tinta sepia, sombras suaves, vidrio con canto, metal en bandas. Es el mismo render.
- **B con el kit de hoy** queda lejos: sin tinta sepia (el contorno del kit es del color oscuro de cada pieza y no se
  ve en lo claro), sin sombras arrojadas, el vidrio de los frascos casi desaparece, el metal va sin bandas y el papel
  claro se pierde sobre la mesa. No es defecto del modelo: es lo que `kit/npr.js` pinta hoy.
- **«B meta»** (`fidelidad/look-dev-sub/b-meta.webp`, marcada así en la imagen) es un **render de Blender, no la
  página**: cómo se vería B si Tlahcuilo llevara a three.js la tinta, las bandas, el vidrio y las sombras.

## 4 · Tabla de decisión

Medido en esta PC con Chrome sin ventana, GPU por software (swiftshader), cel emulado a DPR 3.

| | **C · renders** | **B · three.js** |
|---|---|---|
| Parecido a la hoja deluxe hoy | Sí (es el mismo render) | No; llega solo con trabajo de A en Tlahcuilo («B meta») |
| Peor caso: ligera, CPU ×6, todo repintándose (360 / 390 / 412 px) | **48 / 68 / 60** cuadros/s ¹ | **50 / 40 / 48** cuadros/s |
| Carga con 4G lenta, sin caché (ligera / alta / deluxe) | **3.9 / 4.1 / 4.2** s ² | **10.0 / 9.9 / 10.5** s ² |
| Peso total que baja (ligera / alta / deluxe) | **194 / 233 / 271** KB | **1 369 / 1 369 / 1 369** KB |
| Arte por nivel | capas WebP: 98 / 138 / 175 KB (mismos renders al 50 / 67 / 100 %) | `.glb` 283 KB en los tres (cambia la resolución y el suavizado) |
| Motor | ninguno (lienzo 2D) | three.js 383 + 412 KB, cargador glTF 122 + 40 KB (ya los usan los instrumentos: en caché si vienes de uno) |
| Llamadas de dibujo / triángulos | no aplica | 49–72 / ~14 700 (tope: 200 / 120 000) |
| Práctica completa con toques reales, 360 / 390 / 412, DPR 3 | Pasa completa en los tres anchos (22 comprobaciones por ancho) | Pasa completa en los tres anchos (24 por ancho: las mismas más girar la cámara y que regrese) |
| Girar la cámara | No se puede (un ángulo) | Sí: ±40° a los lados, −14° a +24° de altura; al soltar regresa sola |
| Sombras de lo que se mueve (gotero, papel) | No (las fijas sí, van en el render) | No (el kit no arroja sombras) |
| Si cambia un modelo | volver a rendir las capas (1 min en Blender) | volver a exportar el `.glb` |
| Piezas que se cruzan (el gotero detrás del frasco) | se resuelve a mano con una capa «frente» por caso | sale solo |

¹ En ligera, C repinta la mesa a 30 por segundo y el ocular a 24 (lo caro es pasar el lienzo a la pantalla, no
dibujar); los gestos y la física van a la velocidad de la pantalla. Sin ese tope, C daba 44 / 34 / 25–30. B no lo
necesita. La medida se mueve con lo que haga la PC: en otra corrida limpia salieron C 66 / 83 / 69 y B 48 / 56 / 53, y
con un juego abierto en la PC bajaron a 13–31 (esas no cuentan). El piso del taller es 30.

² Presupuesto del taller: arrancar en menos de 5 s. C lo cumple en los tres niveles. **B no lo cumple entrando en
frío (10 s)**: casi todo es el motor (three.js y el cargador, ~960 KB sin comprimir en el servidor de la prueba). Con
el motor ya en caché (si el alumno viene del microscopio) o con el servidor comprimiendo bajaría; eso no se midió.

### Qué enseña girar la cámara (o si estorba)

- **En la célula no enseña nada**: todo lo que importa pasa en un plano (una gota en una orilla, un papel en la otra) y
  se mira desde arriba; lo que se aprende está en el ocular. Girar sirve para «ver que es de verdad», pero estorba a
  la mano: con la mesa girada el gotero tapa la orilla, y por eso la cámara regresa sola en cuanto tomas algo.
- **En el paramecio tampoco**: es otra laminilla y otro ocular.
- **En sal y cristal sí puede enseñar**: un cristal es un cuerpo (caras, aristas, ángulos de 90° del cubo de sal) y
  girarlo es la manera natural de verlo. Ahí B da algo que C no (C necesitaría una «tornamesa» de 12–24 renders).

### Semanas por sub-simulador más (mi estimación, con +30 %)

Con lo de `comun/` ya hecho (cerebro aparte, que es de cada tema):

| | C | B |
|---|---|---|
| Paramecio (misma mesa; cambia el ocular: un ser que nada, y la práctica) | 1 semana → **1.3** | 1 semana → **1.3** (la mesa ya está; el ocular es el mismo trabajo) |
| Sal y cristal (modelos nuevos: vaso, cuchara, hilo, cristal que crece) | 1.5 → **2** (+0.5 si se quiere tornamesa del cristal) | 1.5 → **2**, y el cristal girando sale gratis |
| Para llegar al look deluxe | incluido | **aparte**: lo que A tarde en llevar Tlahcuilo a three.js (tinta, bandas, vidrio, sombras) |

### Qué se le pide a A y a C en cada caso

| | Si se elige C | Si se elige B |
|---|---|---|
| **A** | `kit/cuaderno.js` (hoy la página guarda en `localStorage`); nada de render | Además: en `kit/npr.js`, tinta sepia #3A2716 de grosor parejo, metal en bandas desde `cv_bandas_*`, vidrio con `cv_opacidad` y canto, tipo `plano` con transparencia, y sombra de contacto para lo que se mueve |
| **C** | El gancho «encontrado» del microscopio (ya pedido) y pasar la cámara/luz de `hoja-deluxe.py` al kit de Blender para no copiarla en cada `render.py` | El mismo gancho; nada más |

### Mi recomendación

**C para la mesa de la célula y del paramecio**, guardando los modelos y los nodos compartidos como están: hoy se ve
como el microscopio deluxe, pesa la sexta parte y no depende de nadie. **Dejar abierta B para sal y cristal**, que es
donde girar enseña; con esta estructura pasar de una a otra es cambiar la piel. La decisión es de Gato.

## 5 · Interfaz provisional y tres direcciones

La provisional (la misma en C y en B) es blanco cálido #FAF8F4 con texto #1F1D1A (15.6:1), texto suave #5C5852 (6.6:1),
sans tipo Inter (la del sistema si no está instalada), botones de 44 px o más. Sin café. Tres direcciones, en cel de
412 px y en proyector 16:9:

| | Cel 412 | Proyector 16:9 |
|---|---|---|
| Clara moderna (la provisional) | ![](fidelidad/look-dev-sub/interfaz-clara-cel.webp) | ![](fidelidad/look-dev-sub/interfaz-clara-proyector.webp) |
| Oscura de laboratorio (`?tema=oscuro`) | ![](fidelidad/look-dev-sub/interfaz-oscuro-cel.webp) | ![](fidelidad/look-dev-sub/interfaz-oscuro-proyector.webp) |
| Mi propuesta (`?tema=propuesta`): oscuro donde **miras** (el ocular), claro donde **trabajas** (la mesa y el texto); acento magenta de la cebolla | ![](fidelidad/look-dev-sub/interfaz-propuesta-cel.webp) | ![](fidelidad/look-dev-sub/interfaz-propuesta-proyector.webp) |

## 6 · Gestos (iguales en C y en B)

- **Gotero**: un dedo lo toma del bulbo de hule y lo lleva; queda 13 mm arriba del vidrio. Dejar el dedo quieto, sin
  soltar, es apretar el bulbo: cae una gota cada 0.6 s. Al soltarlo regresa a su frasco y se llena; soltarlo sobre el
  otro frasco lo cambia.
- **Papel filtro**: un dedo arrastra la tira hasta que su punta toca la orilla derecha del cubreobjetos; ahí se queda
  y jala. Empapado ya no jala: se arrastra fuera (va con los usados) y se toma otro.
- **Micrométrico**: un dedo gira la rueda junto al ocular; hacia arriba, plano de arriba.
- **La vista se acerca sola** a la laminilla cuando llevas el gotero o el papel a la platina y regresa al soltar. En B,
  además, un dedo en la mesa vacía gira la cámara.

## 7 · Pruebas y capturas

- `pruebas/probar-look-dev.mjs`: práctica completa con toques reales en las dos versiones, 360 / 390 / 412, DPR 3, con
  captura de cada paso (12 por corrida). Resultado: las dos versiones pasan completas en los tres anchos (última corrida, 21 dic 03:00–03:56). Capturas de cada paso en `docs/fidelidad/look-dev-sub/pasos/` (`<c|b>-<ancho>-<paso>.webp`, 75 archivos, reducidas a 540 px de ancho).
- `pruebas/medir-arranque-look-dev.mjs`: carga con 4G lenta (1.6 Mbps de bajada, 750 kbps de subida, 150 ms), sin
  caché; el tiempo incluye 1.6 s del acercamiento de 10× a 40×. El servidor de la prueba no comprime.
- `pruebas/captura-look-dev.mjs`: las capturas de este documento.

## Lo que falta o no quedó

- **La mesa es un plano liso** de un color; falta veta o variación de tono (en C va en el render, en B pediría textura).
- **Las pinzas** se ven sencillas de cerca (lámina arqueada sin remache ni resorte).
- **Lo que se mueve no da sombra** (gotero, papel, gota) en ninguna de las dos versiones.
- **Ocular:** una sola capa, vacuola distinta por célula, núcleo casi sin color y pared de doble línea ya están. Faltan
  las puntas en cuña de las células, los estomas y el grano fino de las fotos.
- **B queda muy por debajo de C** con el `kit/npr.js` de hoy (tinta del color de la pieza, metal sin bandas, vidrio
  de opacidad fija). «B meta» es un render de Blender, no la página.
- **B no cumple el arranque en frío** (10 s con 4G lenta contra el tope de 5 s). No se midió con el motor en caché ni
  con compresión en el servidor.
- **Cuadros por segundo:** las dos pasan el piso de 30 en las corridas limpias, pero la medida varía bastante de una
  corrida a otra en esta PC (C 48–83, B 40–56).
- **Cuaderno:** sigue en `localStorage`; falta `kit/cuaderno.js` (pedido a A).
- **La interfaz es provisional.** Dos arreglos de esta noche que valen para cualquier dirección que se elija: la pista y
  el renglón de lectura apartan su alto, porque al cambiar de 3 a 2 renglones movían la mesa bajo el dedo (así fallaba
  el primer papel en B a 390 px; la prueba ahora lo vigila).
- **No se probó en un celular de verdad**, solo emulado (DPR 3, GPU por software).
- Tiempos de la plasmólisis y concentración de la sal: siguen como **verificar** (ver `docs/sub-simuladores.md` §1).
