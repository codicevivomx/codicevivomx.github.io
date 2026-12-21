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

1. **Tinta del contorno**: el sepia del códice, `--tinta` #3A2716. No negra.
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
| Manifiesto | Qué archivo baja cada nivel, topes y esqueleto (33 nodos con padre y pivote). Cambiar un paquete es cambiar su «archivo» | `microscopio-demo/niveles.json` |
| Selector | Auto · Ligera · Alta, visible en la barra de la página, con el nivel en uso | `microscopio-demo/index.html` |

**El contrato es el esqueleto del deluxe** (decisión del coordinador, 20 dic): Tlahcuilo y la página trabajan con los
nodos y pivotes de `microscopio-deluxe.glb`. No hay código especial para `microscopio-detalle.glb`.

**Pendiente de los paquetes de C**

- **Ligera usa `microscopio-detalle.glb` y le faltan 7 nodos** (no 6): `micro_aceite`, `micro_iris`,
  `micro_portafiltros`, `micro_objetivo_40x_punta`, `micro_objetivo_40x_resorte`, `micro_objetivo_100x_punta` y
  `micro_objetivo_100x_resorte`. Están en `niveles.json` como «faltan», con `provisional: true`. Hoy
  `revisar-niveles.mjs` y `probar-tlahcuilo.mjs` los reportan como aviso; al quitar `provisional` (cuando exista el
  paquete ligera de C) un nodo faltante hace fallar las dos. El frasco de aceite de ligera es uno de respaldo que
  arma la página.
- **Alta usa el deluxe completo y pasa sus topes**: 123 411 triángulos (tope 120 000, 3 411 arriba) y 481 KB (tope
  250 KB). En 4G lenta alta entra a los 11.2 s, 3.3 s después de que ligera ya se usa. Se cierra cuando C entregue
  el paquete alta.
- **Tinta en aristas**: alta solo tiene la tinta de la silueta. Las aristas marcadas esperan el paquete alta de C
  (aristas horneadas).

**Medidas** (`medir-tlahcuilo.mjs`, PC con RTX 3060 Ti, CPU frenada ×6; el dato que decide sigue siendo el del cel real)

| | Ligera | Alta |
|---|---|---|
| Archivo | `microscopio-detalle.glb` | `microscopio-deluxe.glb` |
| KB | 162 (tope 170) | 481 (tope 250) |
| Triángulos | 30 399 (tope 60 000) | 123 411 (tope 120 000) |
| Llamadas de dibujo (sin juntar → juntando) | 79 → 31 | 113 → 37 |

| Pantalla | Ligera, girando | Alta, girando | Peor cuadro al entrar alta |
|---|---|---|---|
| 360 × 640 | 176 fps (peor cuadro 16.8 ms) | 169 fps (11.2 ms) | 16.6 ms |
| 390 × 844 | 180 fps (11.2 ms) | 178 fps (11.2 ms) | 16.6 ms |
| 412 × 915 | 179 fps (11.1 ms) | 179 fps (11.2 ms) | 16.7 ms |
| PC 1920 × 1080 | 180 fps (5.7 ms) | 180 fps (11.2 ms) | 11.1 ms |

Los fps están topados por la pantalla de la PC (180 Hz): dicen que sobra tiempo, no cuánto. Esta PC no es un cel:
la medida que falta es la del cel de Gato.

Carga con red 4G lenta (1.6 Mbps, 150 ms de retraso, CPU ×4, sin caché; dos vueltas):

| | Vuelta 1 | Vuelta 2 |
|---|---|---|
| Ligera lista para usarse | 7.9 s | 8.0 s |
| Alta entra (ligera ya en uso desde los 8.0 s) | 11.3 s | 11.2 s |
| De esos, bajar el paquete alta | 3.0 s | 3.0 s |
| Preparar alta (mallas y materiales) | 0.29 s | 0.26 s |

Ligera tarda 8 s con esta red. El modelo se pide desde el arranque, junto con el código, y cuando Tlahcuilo lo necesita
ya casi llegó (espera menos de 0.1 s): el tiempo se va en bajar y arrancar lo demás de la página. La meta de §4 (3.5 s
en 3G) no se midió aquí con 3G y con esta red no se cumple; queda abierta.

**Diferencias con la hoja de Blender** (hoja comparativa, 18 ángulos: `docs/fidelidad/tlahcuilo-etapa1-hoja.webp`)

- Las piezas oscuras salen más cálidas, hacia olivo.
- Las bandas de cromo de los objetivos salen más cargadas.
- La abertura del iris se ve clara en vez de oscura.
- El vidrio de la laminilla sale gris con la orilla verde gruesa (el tinte del vidrio queda para la etapa 2).
- El LED no es blanco frío todavía.
- Falta la tinta de las aristas (arriba).
- El grosor de la tinta se topa en los acercamientos (`TOPE_TINTA`, 0.34 % del alto de la vista) para parecerse a la hoja.

**Pruebas** (21 dic, todas por el semáforo; Chrome sin tarjeta de video salvo donde dice GPU)

| Prueba | Resultado |
|---|---|
| `probar-tlahcuilo.mjs` (10 partes: manifiesto, arranque, estado idéntico al cambiar de nivel, transición, cambio a medio gesto, subida sola, baja con techo, pérdida de contexto, selector, tinta) | TODO BIEN, 3 avisos (los 7 nodos y los dos topes de alta) |
| `revisar:niveles`, `revisar:duenos`, `armar:revisar`, `tipos`, `lint` | en verde |
| Suite del microscopio en ligera (`captura-demo.mjs`, tandas 1 a 4) | 118, 90, 106 y 7 ok. La tanda 1 falló una vez por 38 ms en un límite de tiempo (2 638 contra 2 600 ms) y pasó completa al repetirla |
| Suite en alta con GPU (`CALIDAD=alta GPU=1`) | 118, 90, 105 y 7 ok; 1 falla: «planos diatomeas 10×: paso suave» (salto de 0.49). Es del campo del ocular; no se había corrido antes con GPU y no se comparó con main |
| Suite en alta sin GPU | 118 y 7 ok en las tandas 1 y 4; 6 fallas en la tanda 2 (esperas fijas de 200 a 300 ms que no alcanzan: sin tarjeta, alta dibuja a unos 50 ms por cuadro). La tanda 3 tuvo 7 fallas por un defecto del guion, ya corregido: pegaba `calidad=` después del `#b` y no llegaban ni el tema ni la calidad |
| `probar-maitl`, `probar-maitl-gestos`, `probar-ollin-pagina`, `probar-camara`, `probar-sonido` (24), `captura-estereo` (70) | sin fallas |
| Mono, 16 piezas (semilla 20261216, 3000 eventos; en el microscopio cambia de nivel cada 25 gestos: 22 cambios) | ver abajo |

**El mono**

- **Microscopio**: el «inservible» del final en el ocular es el mismo de main. **Nuevo y sin causa encontrada**: en las
  3 corridas de la rama hubo un cuadro de 3.4 a 4.5 s dentro del ocular («trabada»), también en la corrida sin cambios
  de nivel (`SIN_CADA=1`); en main, corrido el mismo día, no salió. No se pudo repetir con acciones guiadas: el costo
  por cuadro de la rama y de main es igual (18 contra 21 ms en la mesa, 11 contra 10 ms en el ocular), mostrar la guía
  compila un material en 88 ms, y con «Alta» forzada sin tarjeta el peor cuadro fue de 193 ms. Queda abierto para la
  etapa 2; no se descarta que sea carga de la PC (las corridas de la rama fueron de noche, con otro carril en fila).
  Una de las tres corridas marcó además dos botones del ocular 26 px fuera de la pantalla tras un pellizco que agrandó
  la página.
- **Ningún nodo se perdió ni quedó con pose rara, y siempre hubo un solo nivel a la vista** en los 22 cambios.
- **Piezas de C**: probeta y termómetro («inservible» al final) y vacunas (un cuadro de 2.4 s dentro del iframe del
  microscopio) fallan igual que en main. Separación salió «inservible» al final (antes pasaba). Las demás, bien.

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
