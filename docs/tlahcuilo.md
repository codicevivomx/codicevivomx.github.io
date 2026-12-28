# Tlahcuilo · el motor que pinta (diseño, 19 dic 2026)

Carril A. Diseño aprobado por Gato el 19 dic (decisiones en §9). **La construcción arranca la semana del 4 de enero.**

Tlahcuilo («el que pinta y escribe» en náhuatl) es el dueño de **cómo se ve** una pieza 3D: materiales, contorno,
niveles de calidad, carga y calidad automática. Completa la familia: Maitl es la mano, Ollin la física, Caquiztli el
sonido y Tlahcuilo la pintura.

**Primer objetivo: el microscopio deluxe, como adelanto para finales de enero de 2027.**

## 1. La regla

**Los tres niveles cambian lo que se ve, nunca lo que se hace.** En ligera, alta y deluxe hay las mismas piezas, los
mismos controles, el mismo tacto, la misma física, los mismos sonidos, el mismo Guíame y los mismos errores con
consecuencia. Es la regla de Gato del 9 dic (estándar §16), ahora con un nivel más arriba.

De ahí sale todo el diseño:

- El estado de la práctica (lo que el alumno ya hizo) **no vive en lo que se pinta**. Vive en la página, en Ollin y en
  Maitl. Por eso se puede cambiar de nivel a media práctica sin perder nada.
- Los tres niveles comparten **el mismo esqueleto**: los mismos nodos con los mismos nombres y pivotes, y las mismas
  formas de choque. Un nivel solo cambia la malla y el material que cuelgan de cada nodo.

## 2. El estilo ilustrado (decisión de Gato)

No es realismo. Es un dibujo técnico pintado que se mueve: lo que hoy hace `kit/npr.js` (3 tonos, sombra de color,
metal en bandas, contorno de casco invertido), llevado hasta el detalle fino. Cinco rasgos:

| Rasgo | Ligera | Alta | Deluxe |
|---|---|---|---|
| **Contorno de tinta** | silueta de las piezas grandes (casco invertido, como hoy) | silueta de todas + **aristas dibujadas** que ya vienen del modelo (líneas horneadas en Blender) | pasada de tinta en pantalla: silueta gruesa, aristas finas, línea que adelgaza con la distancia y un pulso de mano muy leve |
| **Metal en bandas** | 3 bandas | 5 bandas y brillo dibujado | las bandas siguen el torneado de cada pieza (a lo largo de tubos y perillas) y se rompen con pincel en la orilla |
| **Moleteado fino** | dos tonos planos | trama de rombos dibujada por el material, que se apaga de lejos para no hacer muaré | la trama además quiebra las bandas del metal y da destellos al girar la perilla |
| **Anillos de color y marcas grabadas en los objetivos** | anillo de color (va en el color del vértice: no cuesta) y marca legible de cerca | grabado nítido a cualquier zoom (letras en un atlas de distancias), con su surco oscuro y su filo claro | el surco recoge la luz de borde y lleva pintura de relleno, como un objetivo real |
| **Luz bajo la platina** | disco encendido y halo | la luz sale por la abertura del diafragma, baña el envés de la platina y hace brillar la laminilla | cono de luz dibujado con rayas, rebote cálido en las puntas de los objetivos y en el brazo, y resplandor suave |

Notas:

- **La tinta no es negra**: la propuesta es la tinta del códice (`--tinta`, #3A2716, el sepia oscuro de
  `plantilla/codice/codice.css`). Se usa esa mientras Gato no diga otra (§9).
- **El pulso de la línea está fijo al objeto**: no «hierve» de un cuadro a otro. Con «reducir movimiento» se apaga.
- **La luz bajo la platina obedece al estado real** en los tres niveles: la perilla de luz y el diafragma la cambian
  igual. Solo cambia qué tan rica se pinta.
- **Los anillos y las marcas son contenido**, no adorno: el alumno aprende a leer el objetivo. Siguen el **código
  internacional** (decisión de Gato, 19 dic): 4× rojo, 10× amarillo, 40× azul claro y 100× blanco con la marca «Oil».
  Con el ajuste de colores para daltonismo los
  anillos no cambian (son contenido); la marca grabada es la segunda vía para leerlos.
- **El detalle va en el material, no en triángulos** (estándar §16): moleteado, grabados y aristas no suman geometría
  en ligera ni en alta.

## 3. Los tres niveles

Hoy `kit/calidad.js` tiene ligera, media y alta. Pasan a ser **ligera, alta y deluxe**; la «media» de hoy queda como
un escalón interno entre ligera y alta (misma pieza, más resolución), y `?calidad=media` sigue funcionando.

| | Ligera | Alta | Deluxe |
|---|---|---|---|
| Para quién | cualquier cel, red lenta, el primer segundo de todos | cel de gama media en adelante | cel bueno, PC y pizarra del aula |
| Qué baja | un GLB sin texturas (≤ 170 KB) | + paquete alta (≤ 250 KB): atlas de grabados, aristas horneadas, piezas de detalle | + paquete deluxe (≤ 600 KB): mallas más redondas en perillas y objetivos, pasada de tinta, cono de luz |
| Triángulos por cuadro | ≤ 60 000 | ≤ 120 000 (el tope de hoy) | ≤ 250 000 (tope nuevo, por decidir) |
| Resolución del lienzo | 1 a 1.5 | hasta 2 | hasta 2 (3 en PC) |
| Pasadas | una | una | dos (escena + tinta y resplandor a media resolución) |
| Meta de cuadros | ≥ 30 | ≥ 30 | ≥ 50 |

Los números de alta y deluxe son **metas de diseño**: se fijan al medir en el cel de Gato y en la tableta del aula.
Los de ligera son el presupuesto de hoy.

La opción `deluxe` va **dentro de «Calidad»** en Ajustes (decisión de Gato, 19 dic): es un valor más del ajuste
`calidad` de `kit/ajustes.js` (auto, ligera, media, alta, deluxe), no un control aparte. Por omisión sigue en «auto».

## 4. Carga: instantánea en ligera, y sube sola

1. **Portada** (imagen): lo primero que se ve, como hoy.
2. **Ligera**: un solo archivo con todo lo necesario para trabajar. La pieza ya se usa completa. Presupuesto de hoy:
   menos de 5 s en 3G; meta con Tlahcuilo: 3.5 s (el microscopio está en 4.3 s).
3. **Sube sola a alta**: mientras el alumno ya trabaja, se baja el paquete alta en segundo plano y sus materiales se
   preparan sin detener el dibujo. Cuando todo está listo, el cambio entra **en un cuadro sin dedo en la pantalla** y
   con una transición de 300 ms: no hay parpadeo ni tirón a medio gesto.
4. **Sube a deluxe** igual, solo si el aparato pasa dos filtros: lo que dice el equipo (tarjeta de video, memoria, sin
   ahorro de datos) y lo que se mide (en alta le sobra tiempo en cada cuadro durante 2 s seguidos).

Reglas de la subida:

- **Nunca se espera a un nivel alto para empezar.** Si el paquete no llega (sin red, datos agotados), la pieza se
  queda en el nivel que tiene y funciona completa.
- **Con ahorro de datos** no se baja ningún paquete por su cuenta.
- **El techo se recuerda**: si un aparato tuvo que bajar, guarda su techo unos días y en la siguiente visita ya no
  intenta el nivel que no aguantó.
- **Los paquetes solo agregan o sustituyen mallas bajo el mismo nodo.** No traen nodos con función nueva. Un revisor
  (`revisar-niveles.mjs`) comprueba que cada nodo y control de ligera existe en alta y en deluxe, con el mismo pivote.

## 5. Calidad automática: baja sin perder estado

Es el `crearCalidad` de hoy, con más escalones y con Tlahcuilo haciendo el cambio.

- **Mide los cuadros reales** (mediana de 45 cuadros, como hoy). Si se pasa del tiempo, baja.
- **Baja por escalones finos antes de cambiar de nivel**: primero el resplandor, luego la tinta a media resolución,
  luego la resolución del lienzo; y solo entonces el nivel. Si los cuadros caen a menos de 12 por segundo, baja directo.
- **Bajar es cambiar de material y de malla, no recargar.** La página no se entera: sus controles, Ollin, Maitl y el
  Guíame siguen en el mismo paso.
- **No vuelve a subir sola en la misma sesión** una vez que bajó por lentitud (regla vigente). La subida de §4 solo
  ocurre al cargar, hasta el techo del aparato.
- **Si el cel pierde el contexto gráfico** (pasa al cambiar de app con poca memoria), Tlahcuilo vuelve a armar la
  escena en ligera con el estado intacto, en lugar de dejar la pantalla en negro.
- **Con poca memoria**, suelta las texturas del nivel que ya no usa.
- **Nunca se toca**: controles, física, sonidos, Guíame, errores con consecuencia y el zoom de las fotos reales.

## 6. Cómo se arma por dentro

| Archivo | Qué es |
|---|---|
| `kit/tlahcuilo.js` | el dueño: niveles, paquetes, subir y bajar, transición |
| `kit/npr.js` | la biblioteca de materiales ilustrados (ya existe; crece con bandas torneadas, moleteado, grabado y luz bajo la platina) |
| `kit/calidad.js` | queda como el medidor (detección y cuadros); mantiene su interfaz para las piezas que aún no migran |
| `kit/tinta.js` | la pasada de tinta de deluxe |

- **La pieza no crea materiales ni toca la resolución.** Declara, en los datos del modelo, de qué es cada parte
  (`cv_tipo`: metal, moleteado, grabado, anillo, vidrio, hule, luz) y Tlahcuilo decide cómo se pinta en cada nivel.
  Entra como regla de dueños en `revisar-duenos.mjs`.
- **Un solo archivo de Blender por instrumento**, con tres colecciones (ligera, alta, deluxe). El exportador saca los
  tres paquetes con los mismos nombres. Así no hay tres modelos que mantener a mano.
- **La imagen fija** (portada y PDF) sale de una captura en deluxe hecha en el taller: el respaldo se ve tan bien
  como el mejor nivel.
- Corre en WebGL 2 con el three.js que ya trae el repo (r187). No depende de WebGPU.

## 7. Cómo se prueba

- **Estado idéntico**: se toma la huella del estado (página, Ollin, Maitl), se sube y se baja de nivel a media
  práctica y a medio gesto del mono, y la huella no cambia.
- **La suite del microscopio pasa en los tres niveles** (el mecanismo `CALIDAD=` ya existe).
- **Mono con cambios de nivel al azar**: nada truena, nada se traba, ningún nodo se pierde.
- **Pérdida de contexto forzada**: la pieza vuelve sola, en ligera y en el mismo paso.
- **Presupuesto por nivel** en `medir-arranque.mjs`: arranque, cuadros, triángulos, llamadas y KB de cada paquete.
- **`revisar-niveles.mjs`**: mismos nodos y pivotes en los tres paquetes.
- **Hoja de fidelidad** con capturas de los tres niveles lado a lado, para que Gato apruebe el estilo.
- **El dato que decide es el del cel real** (lección 4): el cel de Gato y la tableta del aula.

## 8. Adelanto: el microscopio deluxe (finales de enero de 2027)

Qué se enseña: el microscopio de hoy con los cinco rasgos de §2 en deluxe, cargando en ligera y subiendo solo, y
bajando sin perder el paso si el cel no puede. Las prácticas no cambian.

| Semana (la 1 es la del 4 de enero) | Entrega |
|---|---|
| 1 | Tlahcuilo con niveles, paquetes y cambio sin perder estado, probado con el modelo de hoy (sin arte nuevo) |
| 2 | materiales de alta: 5 bandas, moleteado, anillos y grabados, luz bajo la platina |
| 3 | deluxe: modelo con las mallas redondas, pasada de tinta, cono de luz |
| 4 | medición en el cel de Gato, la PC y la tableta; ajustes; hoja de fidelidad y adelanto |

Arranca la semana del 4 de enero (decisión de Gato): la semana 4 cierra el 29 de enero. Lo que puede retrasarlo:

1. **El modelo deluxe** (perillas y objetivos redondos, aristas horneadas) es trabajo de Blender y lo hace **C**
   (decisión de Gato). A le entrega en la semana 1 la lista de nodos, pivotes y `cv_tipo` que el modelo debe respetar;
   el modelo tiene que llegar al inicio de la semana 3.
2. **La pasada de tinta** es lo más caro de deluxe. Si no da 50 cuadros en un cel bueno, deluxe usa las aristas
   horneadas de alta con trazo más grueso, y la tinta en pantalla queda solo para PC y pizarra.
3. El microscopio comparte calendario con los controles de Maitl (`docs/maitl-tacto.md`, etapa 1): conviene que entren
   juntos al adelanto, porque tacto y pintura se notan a la vez.

## 9. Decisiones de Gato (19 dic)

1. **Modelo deluxe en Blender**: lo hace C.
2. **Objetivos**: código internacional de colores (rojo 4×, amarillo 10×, azul claro 40×, blanco 100× con «Oil»).
3. **Opción `deluxe`**: dentro de «Calidad», en Ajustes.
4. **Arranque**: la deluxe del microscopio empieza la semana del 4 de enero.

## 10. Decisiones de Gato (20 dic)

1. **Tinta del contorno** (Gato, 25 dic; reemplaza al sepia #3A2716 del 20 dic): gris azulado muy oscuro, #1B2433. No negra. Se cambia en `kit/pintura.js`.
2. **Tope de deluxe**: 250 000 triángulos (dos pasadas, solo en los aparatos que lo aguantan). Se confirma midiendo en
   el cel de Gato.
3. **Alcance del piloto**: 2 unidades por tema, las tres piezas en deluxe:
   - **Lo vivo de cerca** (Biología 1°): microscopio deluxe + estereoscopio (comparten materiales).
   - **Separar mezclas** (Química 3°): separación, con la balanza y el mechero como herramientas.
4. **Estándar «Vivirlo»** para la química: la mano causa todo, los sentidos coinciden, imperfección real, riesgo sin
   gore con huella, cámara a la altura de los ojos, manos que reaccionan al calor y ojos (aire que ondula, deslumbre,
   lentes). Está en `docs/vivirlo.md`, con el motor y la prueba automática de cada punto. A Tlahcuilo le toca la
   pasada de pantalla de los ojos, el azar sembrado de la flama y anotar qué cuadro usa cada gesto.

Orden de A (20 dic): Maitl etapa 1 fusionada → Tlahcuilo antes del 17 de enero, ya pensando en «Vivirlo».

## 11. Estado de la etapa 1 (21 dic 2026)

Rama `motores/tlahcuilo`. Estreno en `microscopio-demo`. Queda para la etapa 2: deluxe (pasada de tinta, cono de luz),
`kit/tinta.js`, los escalones finos de §5 y la migración de las demás piezas.

**Qué quedó hecho**

| De este documento | Cómo quedó | Dónde |
|---|---|---|
| §3 niveles | Ligera y alta. «Media» es la pintura de alta con menos resolución. Deluxe no existe todavía | `kit/tlahcuilo.js` (`PINTURAS`, `NIVELES_T`) |
| §4 carga | Ligera primero y la pieza ya se usa; alta baja en segundo plano y entra en un cuadro sin dedo, con una transición de 300 ms (inmediata con «reducir movimiento»). Sin red o con ahorro de datos se queda en ligera. El techo se recuerda 7 días (`cv-tlahcuilo-techo`) | `kit/tlahcuilo.js` |
| §5 calidad | Bajar cambia malla y material sin recargar; el estado de la página no cambia. No vuelve a subir sola en la sesión. Si se pierde el contexto gráfico, vuelve en ligera en el mismo paso | `kit/tlahcuilo.js`, `microscopio-demo/demo.js` |
| §6 materiales | `kit/npr.js` lee los extras `cv_*` del deluxe: bandas de cromo, moleteado, grabados, opacidad y grano | `kit/npr.js` (`materialNPR(m, perfil)`) |
| La tinta | Una sola línea: `export const TINTA = "#3A2716"` en `kit/tlahcuilo.js`. `T.tinta(hex)` la cambia en vivo | `kit/tlahcuilo.js` |
| Manifiesto | Qué archivo baja cada nivel, topes y esqueleto (46 nodos con padre y pivote). Cambiar un paquete es cambiar su «archivo» | `microscopio-demo/niveles.json` |
| Selector | Auto · Ligera · Alta, visible en la barra de la página, con el nivel en uso | `microscopio-demo/index.html` |

**El contrato es el esqueleto del deluxe** (decisión del coordinador, 20 dic): Tlahcuilo y la página trabajan con los
nodos y pivotes de `microscopio-deluxe.glb`. No hay código especial por archivo.

**Los paquetes de C ya están puestos** (#86 y #87, mezclados en la rama el 21 dic)

- Ligera baja `microscopio-ligera.glb` y alta `microscopio-alta.glb`, copiados a la carpeta de la pieza. Los dos traen
  los 46 nodos del deluxe: **ya no falta ninguno** (antes faltaban 7 en ligera, no 6) y **alta cabe en su tope**. Las
  condiciones 2 y 3 del coordinador quedan cerradas: hoy un nodo faltante o un tope rebasado hace fallar
  `npm run revisar:manifiesto` y `probar-tlahcuilo.mjs`.
- Hay dos revisores: `revisar-niveles.mjs` es el de C (compara los tres .glb entre sí); el de A quedó como
  `revisar-manifiesto.mjs` (compara `niveles.json` con lo que baja la página).
- **Funda, caja de laminillas y papel seda están guardados**: el modelo los trae, pero la página no los dibuja ni deja
  tocarlos hasta que tengan su interacción (`GUARDADOS` en `microscopio-demo/demo.js`, una línea). La funda puesta
  tapaba todo el microscopio. La hoja comparativa sí los muestra, como Blender.
- El frasco de aceite ya viene en el paquete ligera; se quitó el de respaldo que armaba la página.

**Medidas** (`medir-tlahcuilo.mjs`, PC con RTX 3060 Ti, CPU frenada ×6; el dato que decide sigue siendo el del cel real)

| | Ligera | Alta |
|---|---|---|
| Archivo | `microscopio-ligera.glb` | `microscopio-alta.glb` |
| KB | 164 (tope 170) | 243 (tope 250) |
| Triángulos | 26 517 (tope 60 000) | 53 329 (tope 120 000) |
| Mallas | 105 | 112 |
| Llamadas de dibujo (sin juntar → juntando) | 105 → 32 | 114 → 36 |

| Pantalla | Ligera, girando | Alta, girando | Peor cuadro al entrar alta |
|---|---|---|---|
| 360 × 640 | 169 fps (peor cuadro 22.3 ms) | 163 fps (11.2 ms) | 11.1 ms |
| 390 × 844 | 180 fps (11.1 ms) | 180 fps (5.8 ms) | 11.2 ms |
| 412 × 915 | 180 fps (5.7 ms) | 179 fps (16.7 ms) | 11.2 ms |
| PC 1920 × 1080 | 177 fps (22.3 ms) | 179 fps (11.2 ms) | 16.6 ms |

Los fps están topados por la pantalla de la PC (180 Hz): dicen que sobra tiempo, no cuánto. Esta PC no es un cel:
la medida que falta es la del cel de Gato.

Carga con red 4G lenta (1.6 Mbps, 150 ms de retraso, CPU ×4, sin caché; dos vueltas por caso):

| | Vuelta 1 | Vuelta 2 |
|---|---|---|
| Ligera lista para usarse | 8.8 s | 8.9 s |
| Alta entra (ligera ya en uso desde los 8.7–8.9 s) | 10.9 s | 10.7 s |
| De esos, bajar el paquete alta | 1.7 s | 1.7 s |
| Preparar alta (mallas y materiales) | 0.23 s | 0.22 s |

Ligera tarda casi 9 s con esta red (con el modelo anterior eran 8 s; no se buscó de dónde sale la diferencia). Bajar el
paquete ligera toma 0.9–1.0 s: el resto se va en bajar y arrancar lo demás de la página. Alta entra unos 2 s después
de ligera (antes 3.3 s: el paquete de C pesa la mitad). La meta de §4 (3.5 s en 3G) no se midió con 3G y con esta red
no se cumple; queda abierta.

**Diferencias con la hoja de Blender** (hoja comparativa, 26 cuadros, los mismos de `hoja-deluxe.py`:
la hoja resumen de la etapa 1 ya no está en el repo: la reemplaza `docs/fidelidad/tlahcuilo-hoja/`, ver §12)

- El encuadre de los 26 cuadros coincide con el de Blender.
- **El moleteado no sale en ligera ni en alta**: los paquetes de C no traen los materiales `*_moleteado` (solo el
  deluxe trae `cv_moleteado`), así que la tapa del gotero y las perillas salen lisas. Avisado a C en `carriles/A.md`.
- **Lo de la mesa sale sin tinta y plano**: la funda doblada es una mancha clara, la funda puesta sale azulada en vez de
  beige con contorno, y la caja y el papel no tienen línea. `cv_brillo` no se lee todavía.
- El aceite de la pipeta casi no se ve (en Blender es amarillo).
- En ligera, la regla del carro muestra una franja negra punteada, el revólver sale muy claro y las letras a lápiz de la
  etiqueta salen cortadas. En alta la regla sale más oscura que en Blender.
- El vidrio de la laminilla sale gris con la orilla verde gruesa y sin el reflejo de la ventana ni el círculo de luz bajo
  la muestra (tinte del vidrio y luz: etapa 2).
- Las piezas oscuras salen más cálidas; el LED no es blanco frío todavía.
- Alta solo tiene la tinta de la silueta; faltan las aristas interiores.
- El grosor de la tinta se topa en los acercamientos (`TOPE_TINTA`, 0.34 % del alto de la vista) para parecerse a la hoja.

**Pruebas** (21 dic, sobre la mezcla con main, todas por el semáforo; Chrome sin tarjeta de video salvo donde dice GPU)

| Prueba | Resultado |
|---|---|
| `probar-tlahcuilo.mjs` (10 partes: manifiesto, arranque, estado idéntico al cambiar de nivel, transición, cambio a medio gesto, subida sola, baja con techo, pérdida de contexto, selector, tinta) | TODO BIEN, 0 avisos |
| `revisar:manifiesto`, `revisar:niveles` (C), `revisar:duenos`, `armar:revisar`, `tipos`, `lint` | en verde |
| Suite del microscopio en ligera (`captura-demo.mjs`, tandas 1 a 4) | 118, 90, 106 y 7 ok, 0 fallas |
| Suite en alta con GPU (`CALIDAD=alta GPU=1`) | 118, 90, 105 y 7 ok; 1 falla que se repite: «planos diatomeas 10×: paso suave» (salto de 0.49; el campo del ocular se dibuja al doble de resolución en alta; no se comparó con main). «Conocer: tocar el tubo» falló 1 vez de 2: la prueba elige un punto en el borde entre tubo y ocular mientras la cámara todavía se acomoda |
| `probar-maitl`, `probar-maitl-gestos`, `probar-ollin-pagina`, `probar-camara`, `probar-sonido` (24), `captura-estereo` (70) | sin fallas |
| Mono, 16 piezas (semilla 20261216, 3000 eventos; en el microscopio cambia de nivel cada 25 gestos) | 15 bien; falla vacunas (C), ver abajo |

La suite en alta se corre con tarjeta de video: sin ella alta dibuja a unos 50 ms por cuadro y con el modelo anterior
fallaban 6 pruebas de la tanda 2, que se atribuyeron a esperas fijas de 200 a 300 ms sin comprobarlo una por una. Con
los paquetes de C no se volvió a correr sin tarjeta.

**El mono**

- **Microscopio: pasó** (3 019 eventos, sin «trabada» ni «inservible»). Con el modelo anterior, las 3 corridas de la
  rama marcaron un cuadro de 3.4 a 4.5 s dentro del ocular y main no; nunca se encontró la causa ni se pudo repetir con
  acciones guiadas. Con los paquetes de C no salió en 1 corrida: **una sola corrida no lo descarta**; queda en
  observación para la etapa 2.
- **Vacunas (C) falla**: un cuadro de 4.0 s dentro del iframe del microscopio (evento 2330). En main ya fallaba igual
  (2.4 s). Es la misma clase de «trabada» de arriba, vista desde otra pieza.
- Las otras 14 piezas, bien (probeta, termómetro y separación, que antes terminaban «inservibles», pasaron).

## 12. Estado de la etapa 2 (22 dic 2026)

Rama `motores/tlahcuilo-2` (sale de main `54804bc` y trae mezclado main `5810644`). Trae los arreglos de la revisión del
coordinador, el nivel deluxe, los paquetes de C con moleteado y «célula encontrada» conectada.

**Peso del microscopio (28 dic):** ligera 184 KB y alta 265 KB, con el piñón que engrana. Se volvieron a empacar con `kit-instrumentos/fuentes/compactar-glb.mjs` (misma forma y mismos triángulos; un visor sin `KHR_meshopt_compression` no los abre). `micro_aceite` va en (−0.115, −0.0035, −0.12) en el modelo y en `niveles.json`.

**Paquetes de C (22 dic, `piezas/microscopio-moleteado` `71f4165`)**: ligera 190 KB / 24 976 triángulos, alta 278 KB /
49 534, deluxe 531 KB / 135 839; ligera y alta van a 14 y 8 bits. Topes del manifiesto: 190, 280 y 600 KB. Con ellos
vienen `microscopio-demo/encontrada.js` y su prueba (son de C) y `revisar-niveles.mjs` con los topes propios del
microscopio. La página llama a `encontrada.js` desde `pintarOculares()` con las líneas que C dejó en `carriles/C.md`.

**Arreglos de la revisión** (hoja, filas 07, 10, 23 y 25)

| Punto | Causa | Arreglo |
|---|---|---|
| Óvalos negros sobre el revólver y los objetivos, en ligera | El metal viejo dibuja un brillo (punto blanco con anillo oscuro). Ligera no leía las bandas del modelo y pintaba el cromo con ese metal viejo | El brillo dibujado ya no va con Tlahcuilo (`kit/npr.js`) y ligera lee las bandas. Prueba nueva: `probar-tlahcuilo.mjs` parte 11 |
| Cromo en manchas, en ligera | `PINTURAS.ligera` tenía `bandas: false` | `bandas: true`. Con los paquetes de C a 14 y 8 bits, los cuerpos de los objetivos salen en bandas limpias en los tres niveles (cuadros 07 a 10). El revólver visto de tres cuartos todavía hace anillos tipo diana (cuadros 03 y 04) |
| La luz bajo la platina no se veía encendida | El disco LED del condensador mira hacia abajo en el modelo y el LED no prendía en blanco frío | El LED se dibuja por las dos caras y prende en el `cv_hex` del modelo (`EEF4FF`) |
| Hoja a tamaño completo en el repo | — | `docs/fidelidad/tlahcuilo-hoja/` (26 cuadros, 5.35 MB, tope 6 MB; cada ronda reemplaza a la anterior con los mismos nombres) |

La prueba de tinta fantasma mira el revólver desde 16 lados en los tres niveles, sin contornos ni grabados, y cuenta
los pixeles de metal casi negros. Cuenta solo el metal que cuelga del revólver y descarta la orilla de la máscara. Con
el defecto puesto a propósito marca 2 970 pixeles en ligera; sin él, 0 en los tres niveles. Fuera del revólver sí hay
cromo casi negro (una media luna en el condensador visto desde abajo): se tomó por sombra de la banda más oscura, sin
comprobarlo de otra forma.

**Deluxe**

| De este documento | Cómo quedó | Dónde |
|---|---|---|
| §3 nivel deluxe | Baja `microscopio-deluxe.glb` (531 KB, 135 839 triángulos). Moleteado en relieve, grano, bandas | `niveles.json`, `kit/tlahcuilo.js` (`PINTURAS.deluxe`) |
| Pasada de tinta | La tinta de deluxe se dibuja en pantalla, no con cascos: silueta gruesa y arista fina donde la profundidad se quiebra. El grosor se mide en metros (adelgaza al alejarse) y tiene tope. El pulso del trazo se apaga con «reducir movimiento» | `kit/tinta.js` (`crearTinta`) |
| Cono de luz | Cono rayado del LED al condensador. Su fuerza sale del estado real: luz prendida, intensidad y diafragma | `kit/tinta.js` (`conoDeLuz`), `luz` en `niveles.json` |
| Subir sola | De alta a deluxe solo si el equipo es de gama alta, no pide ahorro de datos y dibuja 2 s seguidos a 18.5 ms por cuadro o menos | `kit/tlahcuilo.js` (`equipoDeluxe`, `vigilar`) |
| Bajar sola | En automático, si la mediana de 2 s pasa de 20 ms por cuadro, o si hay tres cuadros seguidos de más de 250 ms, baja a alta y recuerda el techo «alta» 7 días | `kit/tlahcuilo.js` (`vigilar`) |
| Selector | Auto · Ligera · Alta · Deluxe. `?calidad=deluxe` también lo elige | `microscopio-demo/index.html`, `demo.js` |

**Arreglos que salieron de revisar la hoja nueva (22 dic)**

| Qué se vio | Causa | Arreglo |
|---|---|---|
| Alta: parches de rayitas y puntitos donde va el moleteado (revólver, perillas, tapa del frasco) | Los paquetes nuevos traen el material moleteado también en alta, sin relieve, y alta lo pintaba con la normal de cada cara | `PINTURAS.alta.facetado = false`: el facetado queda solo en deluxe, que sí trae el relieve |
| Deluxe: la tinta de pantalla emborronaba los grabados y volvía bolitas negras las células de la laminilla | La tinta sale de la profundidad y no distingue lo que va sin tinta | «Calcas»: los grabados planos y lo que la pieza pida con `calca` (la laminilla y sus muestras) no escriben profundidad y se pintan al final |
| Hoja, deluxe: el cono de luz salía como velo sobre los objetivos («puntas») y el iris | Esos cuadros ocultan lo que tapa al cono | La hoja no dibuja el cono si el cuadro oculta el condensador o el foco |
| `probar-camara`: «cámara pegada regresa sola» fallaba en el microscopio | La pose de prueba cae ahora sobre un accesorio de la mesa y el piso del punto que se mira la despega antes del rescate (queda a 4.8 cm, sin estar pegada) | La prueba exige que no se quede pegada ni dentro, con rescate o sin él, y toma captura |

| Mono con tarjeta de video: «a la vista alta+deluxe con el nivel en alta» | `conSolo` (deja un solo nivel visible mientras se junta o se compila) apuntaba dos veces el nivel que se compila, porque ya estaba en `vestidos`, y al restaurar lo dejaba a la vista. Solo pasa donde el navegador compila en paralelo (con tarjeta): el nivel recién preparado se veía encimado antes de su transición, y si al final no entraba se quedaba así | `conSolo` recorre cada nivel una sola vez. Lo detecta el mono con `GPU=1` (pide un solo nivel a la vista) |

**Arreglos de la segunda revisión del coordinador (22 dic, tarde)**

| Qué se vio | Causa | Arreglo |
|---|---|---|
| Los anillos del cromo tapan «4×» y «0.10»; el revólver de tres cuartos hace dianas | El sombreado tomaba la fila de la matriz de vista en vez de la columna para saber dónde queda «arriba». Coincide con la cámara horizontal (por eso el 4× de cerca salía bien) y se tuerce al inclinarla. Además, con cámara ortográfica la vista se calculaba pixel por pixel | `kit/npr.js`: «arriba» es la columna de la matriz de vista; con cámara ortográfica la vista es el eje de la cámara, como en Blender |
| La funda doblada sale como mancha sin contorno | Su material es pintado con `cv_opacidad` 0.85: se trataba como vidrio (sin profundidad y sin tinta). Además la página no daba contorno a lo que no tiene ficha | «Velo»: lo pintado con opacidad de 0.6 a 1 se mezcla con el fondo pero escribe profundidad y lleva contorno (casco en ligera y alta, tinta de pantalla en deluxe). La página da contorno a lo guardado de la mesa (funda, caja de laminillas, papel seda) |
| «Conocer: tocar el tubo» fallaba a ratos | La prueba tocaba el primer punto del tubo que encontraba, pegado al ocular | La prueba toca el punto más céntrico del tubo |

Cómo se revisó la hoja: en la ronda 1, los 104 recortes (26 cuadros × 4 columnas) a tamaño completo, por cuatro
revisores que no hicieron el trabajo. En la ronda 2, solo los 9 recortes que cambiaron con los arreglos (alta 05 y 08;
deluxe 01, 10, 11, 12, 17, 21 y 26): los arreglos se ven y no se rompió nada más. No hubo ronda 3, y la hoja no se
rehízo después del arreglo de `conSolo` (no cambia un cuadro fijo).

**Lo que falta o no se hizo**

- «Deluxe» no aparece en Ajustes «Calidad»: `kit/ajustes.js` no se tocó. Se elige en el selector de la página.
- El rebote cálido y el resplandor de §2 no están.
- Tinta de pantalla de deluxe: dibuja un óvalo sobre el frasco de aceite (el borde de la etiqueta visto a través del
  vidrio) y un anillo en el hueco de la platina bajo la laminilla; carga de tinta el moleteado (casi negro en el revólver
  y las perillas, y el diseño lo pide sin tinta propia); deja contornos dobles en base, brazo y tubo, y puntos sueltos en
  los anillos del 40× y el 100×. La funda no recibe tinta.
- La funda doblada: en ligera el contorno sale solo en las orillas de abajo (es una hoja delgada y abierta, y el casco
  no la rodea); en los tres niveles le faltan las manchas suaves de los pliegues que pinta Blender.
- El cono de luz se ve encima de la columna crema en las vistas de lado (cuadros 02 y 05).
- En los tres niveles (pintor o modelo, no es de esta etapa): falta la escala principal del vernier Y (cuadro 18) y la
  escala de la cara de la perilla del carro (06, 22); el vidrio de la laminilla y del cubreobjetos sale gris opaco; el
  frasco abierto muestra la boca tapada y el gotero casi invisible (13); la abertura del iris sale blanca (24); la funda
  es una mancha lisa sin pliegues; no hay sombras sobre la mesa; y varios colores se apartan de Blender (cuerpo más
  pálido, interruptor naranja, cara de la platina café, regla con tonos invertidos).
- Ligera: no se leen los textos más chicos («n = 1.515 · 30 mL», «para lentes», «50 hojas», «Amoxtli», «metileno»); los
  tornillos chicos salen deformes y los accesorios no llevan contorno.
- Alta: anillo beige ancho alrededor del cubreobjetos (16, 17) y pared translúcida sobre el hueco (25, 26). Alta no
  dibuja moleteado: sus franjas son solo material.
- La subida sola a deluxe no se ejercitó en un aparato real. No hay medida en cel.
- El cuadro trabado del ocular (§11) sigue sin causa: sale en el mono sin tarjeta de video (cuadros de 2.5 a
  3.6 s dentro del ocular; también en la rama de Maitl, que no trae deluxe, y en main dentro de «vacunas»). Con tarjeta
  (`GPU=1`) no salió en tres corridas de más de 3 000 eventos: dos de esta rama y una de la de Maitl.

**Medidas** (`medir-tlahcuilo.mjs`, 22 dic 03:52, PC libre, RTX 3060 Ti, ya con los paquetes nuevos; el dato que decide
sigue siendo el del cel real)

| Pantalla | Ligera | Alta | Deluxe |
|---|---|---|---|
| 360 × 640 | 168 fps (peor cuadro 19.9 ms) | 118 fps (15.1 ms) | 142 fps (24.9 ms) |
| 390 × 844 | 193 fps (10.1 ms) | 145 fps (55 ms) | 198 fps (10 ms) |
| 412 × 915 | 197 fps (15.1 ms) | 147 fps (25.1 ms) | 195 fps (14.9 ms) |
| PC 1920 × 1080 | 196 fps (19.9 ms) | 161 fps (15 ms) | 187 fps (15.1 ms) |

Peor cuadro al entrar un nivel: 15 a 25 ms en alta y 20 ms en deluxe. Llamadas de dibujo: 128 → 40 en ligera y alta,
80 → 26 en deluxe (antes de las calcas; con ellas deluxe sube algunas).

Carga con red 4G lenta (1.6 Mbps, 150 ms de retraso, CPU ×4, sin caché; dos vueltas por caso): ligera lista a los
9.0 y 9.1 s; alta entra a los 11.2 y 11.4 s; deluxe entra a los 12.6 s (su paquete baja en 3.2 s).

**Pruebas** (22 dic, por el semáforo, PC libre)

| Prueba | Resultado |
|---|---|
| `probar-tlahcuilo` (12 partes, con tinta fantasma en tres niveles) | TODO BIEN · 0 avisos, sobre el último código |
| Mono al azar del microscopio con tarjeta (`GPU=1`, 3 392 eventos, 23 cambios de nivel) | TODO BIEN, sobre el último código |
| Mono al azar del microscopio sin tarjeta | 1 falla: la trabada del ocular (ver arriba) |
| Mono al azar de las otras 15 piezas, sin tarjeta | 14 bien; «vacunas» falla por la misma trabada, en el microscopio que lleva dentro (también en main) |
| Suite del microscopio, ligera (4 tandas) | 321 ok, 0 fallas (tanda 1 sobre el último código; 2 a 4 antes del arreglo de `conSolo`) |
| Suite del microscopio, alta con tarjeta (4 tandas) | 319 ok, 2 fallas: «Conocer: tocar el tubo» y «planos diatomeas 10×». Corrida antes de las calcas y del arreglo de `conSolo` |
| Suite del microscopio, deluxe con tarjeta (4 tandas) | 319 ok, 2 fallas, las mismas dos de alta (tandas 1 y 2 repetidas sobre las calcas; la 2, sobre el último código). «realista: hoja a 100×» falló una vez en la tanda 1 y pasó al repetirla |
| `probar-camara`, `probar-maitl`, `probar-maitl-gestos`, `probar-ollin-pagina`, estereoscopio, sonido | TODO BIEN (antes de las calcas; esos cambios no tocan su código) |
| lint, tipos, `armar:revisar`, `revisar:manifiesto`, `revisar:niveles`, `probar-encontrada` | Verdes |

Las fallas de «Conocer» y «planos» solo salen con tarjeta y ya estaban en la etapa 1 (§11, también en main): no se buscó más su causa.

### Propuesta de carga (solo propuesta: no se cambió nada)

Meta de §4: ligera lista en 3.5 s. Hoy, en 4G lenta (1.6 Mbps, 150 ms de retraso, CPU ×4, sin caché): **9.0 s**.

Qué pesa (13 archivos, 1 602 KB sin comprimir, 746 KB con gzip):

| Archivo | KB | KB con gzip | Llega a los |
|---|---|---|---|
| `armado/demo.js` | 1 062 | 294 | 7.7 s |
| `microscopio-ligera.glb` | 190 | 190 | 8.9 s (se pide hasta los 7.8 s) |
| `microscopio-detalle.glb` | 162 | 162 | 3.0 s (**ya no se usa**) |
| `kit/demo.css` | 64 | 15 | 1.8 s |
| Lo demás (portada, fuente, partes chicas) | 124 | 86 | antes de 2.5 s |

Dentro de `armado/demo.js`: three.js 730 KB (70 %), sus complementos 91, la página 77, las células y el campo 105, y
el kit (npr, cámara, sonido, banco, Tlahcuilo) unos 80.

El primer dibujo (la portada) sale a los 1.8 s. Lo que tarda es el modelo: el paquete ligera se pide cuando termina de
bajar y arrancar `demo.js`, y `demo.js` baja sin comprimir en el servidor de pruebas.

| # | Cambio | Qué ahorra | Riesgo |
|---|---|---|---|
| 1 | `index.html` línea 8: precargar `microscopio-ligera.glb` en vez de `microscopio-detalle.glb` | 162 KB que se bajan para nada, y el modelo llega mientras baja `demo.js` en vez de después. Estimado: 1 a 2 s | Una línea. Ninguno conocido |
| 2 | Que el servidor del medidor comprima como GitHub Pages | No cambia la página: cambia la medida. `demo.js` pasa de 1 062 a 294 KB en el cable. Estimado: ligera lista cerca de 5 s | Solo toca el medidor |
| 3 | Partir `demo.js`: lo que el primer dibujo no usa (células, campo del ocular, banco de preguntas, sonido) baja después | Unos 150 KB sin comprimir fuera del arranque | Medio: cambia el orden de carga de la página; hay que correr toda la suite |
| 4 | three.js más chico: importar solo lo que se usa, o una versión recortada | Es el 70 % del paquete. No se sabe cuánto se puede quitar sin probar | Alto: toca todas las piezas del kit |

**Medido el 22 dic** (rama `motores/carga`; mismo medidor, `SOLO=carga`, 4G lenta, CPU ×4, sin caché, dos vueltas por caso):

| Paso | Ligera lista | Alta entra | Deluxe entra | En el cable |
|---|---|---|---|---|
| Antes | 9.1 s | 11.4 a 11.5 s | 12.7 a 12.8 s | 13 archivos, 1 604 KB |
| 1 · precargar `microscopio-ligera.glb` | 8.3 s | 10.5 a 10.8 s | 11.8 a 12.1 s | 12 archivos, 1 442 KB |
| 1 + 2 · el medidor comprime el texto como GitHub Pages | **3.7 a 3.8 s** | 5.8 a 5.9 s | 7.2 a 7.3 s | 12 archivos, 585 KB |

El paso 2 no cambia la página: corrige la medida (GitHub Pages ya comprime). El primer dibujo (la portada) pasa de
1.9 s a 0.7 s. Faltan unos 0.2 a 0.3 s para la meta de 3.5 s: `demo.js` (294 KB comprimido) termina de llegar a los
3.4 s y lo que queda es arrancar. El paso 3 no se hizo: cambia el orden de carga de la página y lleva plan aparte.
`SIN_GZIP=1` mide como antes. Las suites no comprimen (la opción `comprimir` del probador solo la pide el medidor).

Los estimados no están medidos. Orden sugerido: 1 y 2 juntos, medir, y solo si no alcanza la meta, 3. El 4 se decide
aparte. La meta dice «3G» y la medida es de 4G lenta: conviene fijar con qué red se mide.

## 13. Retoques (22 y 23 dic 2026)

Rama `motores/tlahcuilo-retoques` (sale de main `78e33e6`). Lo que pidió el coordinador al ver los 26 cuadros, más
tres puntos de la prueba de Gato en su cel. Pruebas y pendientes: `docs/pr-tlahcuilo-retoques.md`.

**Lo que el alumno tiene que leer**

- *Vernier Y y graduación de la perilla micrométrica* (cuadros 06, 18 y 22): las dos mallas vienen volteadas en el
  paquete y el pintor las descartaba por la cara. Los grabados planos se pintan ahora por las dos caras.
- *«Mejilla azul de metileno» en deluxe* (cuadro 26): la calca se dibujaba antes que el vidrio y quedaba debajo. Las
  calcas y juntas planas van después de lo que tienen detrás, y el papel esmerilado (calca pintada) después del vidrio
  que lo lleva: antes, según el ángulo, el vidrio se dibujaba encima y lo teñía de verde.
- *Prueba*: parte 13 de `probar-tlahcuilo` («los textos y escalas del paquete se ven en la página»). Con main sin
  arreglar falla en los tres niveles.

**Lo que vio Gato en su cel**

- *Tinta de deluxe*: `kit/tinta.js` acepta grosor de silueta, fuerza de las aristas interiores (y a qué distancia se
  apagan), pulso (y a qué distancia se apaga) y «sin tinta en el moleteado». La hoja `docs/fidelidad/tinta-variantes/`
  trae alta, la deluxe de antes y tres variantes (A 0.6 mm, B 0.45 mm, C 0.45 mm sin pulso y aristas a un tercio) a
  390 px, de lejos y de cerca. **La página usa la C** (recomendación del coordinador; Gato confirma). Es un solo valor:
  `TINTA_DELUXE = "c"` en `kit/tinta.js` (`"antes"`, `"a"`, `"b"` o `"c"`; la tabla `TINTAS` está arriba de esa línea).
  Después de cambiarlo: `npm run armar`. `T.tintaAjustes({...})` sigue sirviendo para probar al vuelo.
- *Deluxe se recuerda* (23 dic, con permiso del coordinador): `kit/ajustes.js` acepta `"deluxe"` en «calidad» y la
  pantalla de Ajustes lo nombra «Deluxe». Una pieza que no tiene nivel deluxe lo toma como alta (`kit/calidad.js`).
  Prueba: `probar-ajustes` (node) y parte 5 de `probar-cambio-nivel` (elegir Deluxe, cerrar, abrir: sigue en Deluxe).
- *Cambio lento de calidad*: un nivel listo solo entraba cuando la página dibujaba un cuadro, y con la escena quieta
  nadie lo pedía; además, la página podía creer que había un dedo abajo (un `pointerup` perdido) y no cambiar «a medio
  gesto». Ahora Tlahcuilo pide el cuadro al quedar listo un nivel (`pedirCuadro`), lo elegido en el selector entra
  aunque haya un gesto, y los dedos se cuentan por identificador y se limpian al salir de la página. Si un nivel tarda
  más de 1 s, el letrero dice «Cargando deluxe…». No se encontró pérdida de contexto en el ciclo. Prueba:
  `probar-cambio-nivel.mjs`.
- *Selector*: el nombre del nivel va aparte y solo en Auto; la fila baja 8 px para no tocar el botón de sonido.

**Lo visual**

- *Vidrio* (`kit/npr.js`, `VIDRIO`): dos pasadas, como el vidrio de la hoja de Blender. La primera multiplica lo de
  atrás por el color del vidrio (casi nada en una laminilla, ámbar en el frasco); la segunda aclara con el reflejo
  (mancha del sol, orilla rasante y las dos franjas de «ventana» sobre las caras que miran arriba). Con eso la laminilla
  y el cubreobjetos son casi transparentes, la cebolla sale ámbar, la funda deja ver el microscopio con su color y no
  se ve la pared del hueco de la platina. En ligera y alta el vidrio guardado, el frasco y el gotero llevan contorno.
- *Aceite pálido en ligera y alta* (23 dic, causa encontrada y arreglada): la segunda pasada del vidrio suma una capa
  de tono (`capa = opacidad² · 0.6`) como si fuera luz. En ligera y alta el lienzo guarda el color ya codificado
  (gamma), así que esa suma pesa mucho más que en deluxe (0.18 lineal es 0.46 codificado), y sobre el aceite caen dos:
  la del tubo del gotero y la del propio aceite. Medido en el cuadro 13 (rgb en el aceite): alta 191,194,150; sin la
  capa del aceite 180,177,137; sin la del tubo 150,150,75; sin las dos 132,122,52; Blender 166,151,63. Arreglo
  (`uVeloLienzo` en `kit/npr.js`): la capa de tono se pesa sobre el color codificado y se toma el máximo con el reflejo,
  en los tres niveles. Queda en 142,136,64 (ligera y alta) y 132,122,52 (deluxe). La hoja mide capa por capa con
  `MEDIR=<material>`, `SIN_VELO`, `SIN_VIDRIO` y `VELO=0|1`.
- *Negro de la platina*: la luz de contra se apaga en los colores oscuros (ya no tira a café verdoso).
- *Sombra de la mesa* (`kit/sombra.js`): la silueta del instrumento vista desde el sol, en una textura de 256 px,
  desenfocada una vez y pegada en un plano a la altura de la mesa. Se vuelve a dibujar solo si algo se movió y no más
  de 15 veces por segundo en ligera (30 en alta). Va en los tres niveles. Costo (`medir-sombra.mjs`, PC, CPU ×6): girar la vista
  no cuesta (no se redibuja); mover la platina cuesta 0.7 ms por cuadro en ligera, 2.0 en alta y 3.7 en deluxe. Tabla en
  `docs/pr-tlahcuilo-retoques.md`; en el cel real no está medido.

**Queda** (no es de estos retoques): en ligera, la caja de laminillas y el papel seda casi no llevan contorno y la funda
doblada lo lleva a medias; el paquete ligera no trae tres textos chicos (ver `carriles/A.md`, 22 dic).

## 14. Pintura suave (27 dic 2026, apagada y sin aprobar)

La receta de Diseño, en `kit/pintura-suave.js`. Sale igual en ligera, alta y deluxe; la pintura de siempre ni se compila cuando esta va prendida.

- **Prenderla:** `"pintura": { "suave": true, … }` en el `niveles.json` de la pieza. Para probar, `?pintura=suave` en la dirección de cualquier pieza.
- **Lugar y exposición:** `en` es el sitio del instrumento en el laboratorio de Diseño, en metros: de ahí salen las distancias a las lámparas. Exposición 0.8 en el microscopio y 1 en la balanza; la pieza que no dice nada usa la mesa de la balanza. Ya están escritos en esas dos piezas, con `suave: false`.
- **Cada material sigue siendo lo que es** (Gato, 28 dic): los metales conservan su color y su reflejo de siempre (`cv_bandas`), con orillas suaves; los que el modelo trae como color liso (tubo del mechero, latón, monedas) están en `ES_METAL` (`kit/npr.js`). También siguen el moleteado, el grano fino y el brazo negro de la balanza. Papel, etiquetas, sal y tiras del pH casi no se sombrean (`SE_LEE`). En esto manda la pintura de siempre y no los PNG de Diseño.
- **Comparar:** `?pintura=antes` la apaga aunque la pieza la traiga prendida.
- **Mesas de luces:** `observar` es la de Diseño, número por número. `pesar` (balanza) son las mismas tres lámparas recorridas 3.95 m: Diseño no dio la suya en fórmula corta y esta se comprobó contra sus imágenes.
- **Dónde va la cuenta:** lo caro (distancia, cono y luz de cielo) por vértice; el ángulo con cada lámpara, por pixel. Todo por vértice dejaba las caras grandes 20 puntos más claras. Las luces van escritas en el programa (`THREE.ShaderChunk`), no como uniforms: así costaban 34 % más en tamaño de celular; ahora ligera y alta salen cerca de 10 % más rápidas que con la pintura de siempre (PC, 28 dic).
- **Lo translúcido** (vidrio, agua) recibe la mitad de la sombra. Los líquidos de `kit/liquido.js` y la botella de la balanza siguen con su propia pintura.
- **La mano en deluxe** se dibuja después de la tinta (`kit/tinta.js`), con su contorno azul: antes salía con raya negra y picos en los dedos. En la lupa todavía lleva la raya.
- **Comprobar:** `medir-pintura.mjs` (color contra las imágenes de Diseño y tiempo por cuadro) y `fotos-pintura.mjs` (hoy y suave, lado a lado), en `modelos/kit-instrumentos/fuentes/`.
- **No trae** los rincones oscurecidos de Diseño ni la mesa, el fondo o el rayo.

## Para A · valores de material del microscopio deluxe (C, 19 dic)

El modelo deluxe (`plantilla/modelos/microscopio/microscopio-deluxe.glb`, lo arma `fuentes/exportar-deluxe.sh`) trae
en los extras de cada material lo que Tlahcuilo necesita para pintarlo como la hoja aprobada
(`docs/fidelidad/microscopio-deluxe-hoja.webp`). La página de hoy ignora los extras nuevos y lo pinta como siempre.
La hoja los lee de los mismos extras (`fuentes/hoja-deluxe.py`): esa es la referencia de cómo se ven.

**Metal: bandas de cromo marcadas** (blanco brillante junto a gris oscuro). Escalones duros, sin degradado, según la
altura del reflejo: `t = (R.y del reflejo en el mundo + 1) / 2` (en three.js, Y arriba). En `t` igual a cada
`cv_bandas_pos[i]` empieza el gris `cv_bandas_gris[i]` (0–1), teñido con `cv_hex` normalizado a su canal más alto.
Encima, el brillo del sol en blanco (especular recortado, como el `uMetal` de hoy). Las bandas siguen solas el
torneado de cada pieza.

| Material | Dónde | `cv_bandas_pos` | `cv_bandas_gris` |
|---|---|---|---|
| `cromo_objetivos` | objetivos y cremallera | 0, 0.40, 0.50, 0.56, 0.66, 0.76, 0.88 | 0.30, 0.10, 1.00, 0.22, 0.90, 0.35, 0.80 |
| `metal_pintado` | revólver | 0, 0.42, 0.51, 0.58, 0.70, 0.82 | 0.32, 0.14, 0.95, 0.28, 0.80, 0.45 |
| `metal_carro` | carro, pinza, perillas del carro, guía | 0, 0.44, 0.52, 0.60, 0.74 | 0.22, 0.09, 0.78, 0.20, 0.55 |

Los números salen de la hoja, no de la referencia de video de Gato (no la tengo): ajústalos al compararla. Con cámara
alta casi todo refleja cielo (`t` > 0.5), por eso arriba hay más alternancias.

**Moleteado** (`cv_moleteado: 1`, en las copias `<material>_moleteado`): pintarlo facetado (`flatShading: true`); el
.glb comparte vértices para no pesar (con normales por cara pesaba 846 KB, hoy 366 KB). Sin tinta propia: la silueta
la da la perilla de abajo (si la tinta dibuja cada pirámide, queda una mancha oscura). Sobre negro, las crestas van
un tono más claro: `negro_mate_moleteado` trae `cv_hex` 8D919B (la pieza es 2B2D33), para que se lea igual que el del
revólver.

**Toon y coral: papel limpio.** `cv_grano: 0.25` (grano fino muy leve, sin manchas grandes que parezcan suciedad) y
`cv_temblor: 0.015` (orilla de pincel casi quieta; con 0.09 la base crema salía manchada).

**Grabado** (`grabado_negro`, texto en negrita sobre el cañón): plano, sin tinta. `cv_grabado_dir` en cada objetivo
dice hacia dónde mira el texto (espacio del nodo), por si una vista de cerca quiere ponerlo de frente.

Presupuesto: 94 000 triángulos y 366 KB tras gltfpack (tope deluxe: 250 000 y 600 KB). Mismos 26 nodos `micro_*` con
los mismos pivotes y padres que `microscopio-detalle.glb`; materiales nuevos: las tres copias `_moleteado`; ya no se
usa `surco_revolver` (el moleteado reemplaza las muescas del revólver).
