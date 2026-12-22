# Sub-simuladores de las dos unidades del piloto (diseño, carril B, 20 dic 2026)

Dueño: carril B (decisión de Gato, 20 dic). Un sub-simulador es una pieza chica que **sale de un instrumento**
(no se abre desde un menú): lo que el alumno encontró o hizo en el instrumento se amplía, se toca y se guarda en su
cuaderno. Este archivo es el diseño escrito de los seis; el primero (célula vegetal) tiene prototipo en
`plantilla/interactivos/sub-celula-vegetal/` con su `prueba-gato.html`.

Fuentes: cada dato lleva la suya; sin fuente, **verificar** (lección 9). Cada fuente se abrió el 20 dic antes de
citarla (lección 10). Claves al final.

## Reglas comunes de los seis

1. **Tacto real** (lección 14, estándar §15). Cada gesto se describe con mano, dedos, dirección, rapidez y fuerza. Nada
   se deshace con un toque. Los gestos no dependen del ángulo de la cámara. No hay botones que en la vida real no
   existen: el botón equivalente vive solo en «Controles alternativos» (§8).
2. **Nada aparece de la nada.** El sub-simulador abre **desde la imagen del instrumento**: la misma célula, la misma
   flama, la misma piedra en el mismo lugar, y la vista sigue acercándose (o se abre la tapa, o se baja la lupa). Al
   cerrar, regresa al mismo punto del instrumento. Lo que entra en escena llega por un camino que se ve (el gotero
   entra desde la orilla, el agua corre bajo el cubreobjetos, el cristal crece capa por capa).
3. **Tres niveles con las mismas interacciones** (Tlahcuilo, `docs/tlahcuilo.md`): ligera, alta y deluxe cambian lo
   que se ve, nunca lo que se hace. Mismos nodos, mismos gestos, mismos datos y misma prueba.
   - **Ligera:** lienzo 2D, línea de tinta y 2 tonos planos, sin animación de fondo.
   - **Alta:** 3 tonos con orilla de pincel, grano de papel, animación de fondo (el citoplasma se mueve).
   - **Deluxe:** lo de alta más profundidad: planos de enfoque con desenfoque real, luz que atraviesa, sombra de color.
4. **Estilo ilustrado**, tinta sepia `--tinta` #3A2716 (`plantilla/codice/codice.css`, `docs/estilo-codice.md`).
   Nada fotorrealista; la foto real del microscopio sigue en «Ver foto real».
5. **Química sigue «Vivirlo»** (`docs/vivirlo.md`, lo escribe A; al 20 dic todavía no existe en el repo). Mientras,
   las cinco reglas como las dio el coordinador:
   - tu mano causa todo;
   - los sentidos coinciden;
   - nada se repite igual;
   - el riesgo se siente;
   - lo que haces deja huella.

   Cuando A entregue `vivirlo.md`, se revisa este diseño contra él.
6. **Se guarda en el cuaderno.** Al terminar, el alumno pega en su cuaderno una página con **lo que él hizo**: su
   dibujo con las partes que tocó, su medida, su cristal. No hay `cuaderno.js` en el kit todavía (el de
   `diseno-laminas-2.md` es de las láminas); se pide en «Pedidos» de `docs/carriles/B.md`. El prototipo guarda en
   `localStorage` con el mismo formato que usaría el cuaderno.
7. **Lo de siempre:** nace con `aviso-error.js`, `arranque.js` y `lienzo-seguro.js` (lección 5). Presupuesto del peor
   caso (lección 4). Guíame probado completo con toques reales a 360/390/412 DPR 3 (lección 1).

## Unidad «Lo vivo de cerca» (Biología 1.°)

SEP, *Programa Sintético de la Fase 6* (2024), bio-8, «Importancia del microscopio…», p. 65 (como en `docs/piloto.md`).
Los tres se abren al **encontrarlos en el microscopio** (`plantilla/interactivos/microscopio-demo/`): célula centrada,
enfocada y en el objetivo en que se distingue. Entonces la vista sigue acercándose desde ese campo.

Los tres comparten un hilo: **el agua entra y sale de las células**. La planta la detiene con su pared, el paramecio la
bombea fuera y la bacteria es tan chica que cabe entera en el núcleo de la cebolla. Así se conectan en el cuaderno.

### 1. Célula vegetal (cebolla) — prototipo

> **Prototipo (20 dic):** `plantilla/interactivos/sub-celula-vegetal/` (`index.html`, `celula.js`, `osmosis.js`,
> `prueba-gato.html`). Prueba `pruebas/probar-sub-celula.mjs`: 48 de 48 a 360, 390 y 412 px (DPR 3, toques reales).
> Peor caso en ligera con CPU ×6: 55 a 100 cuadros por segundo. Alta y deluxe no llegan a 30 con CPU ×6; un equipo
> débil arranca solo en ligera. Los lienzos se pintan en el procesador («blandos»): en la tarjeta de video por
> software iban 3 a 10 veces más lento.
> **Célula final (21 dic), técnica C por decisión de Gato:** `sub-celula-vegetal/c/` (página y piel de renders) y
> `sub-celula-vegetal/comun/` (cerebro `osmosis.js`, ocular, manos e interfaz). Cómo se decidió:
> `docs/look-dev-sub.md`. El prototipo café de arriba sigue en la carpeta; quitarlo es decisión de Gato.
> - **La mesa es el microscopio del alumno:** la platina mecánica del deluxe de C (carro, vernier, pinza de laminilla,
>   condensador, brazo, base y revólver en 40×), traída de su archivo de trabajo con sus nodos `micro_*` y sus
>   materiales, y rendida con la misma luz y tinta. `plantilla/modelos/sub-celula/fuentes/modelos.py` y `render.py`.
> - **El gotero se lleva inclinado** (32° hacia el frente y la izquierda) para entrar bajo el revólver, y **el papel
>   llega en diagonal** desde el frente, porque a la derecha del cubreobjetos está la pinza de la laminilla.
> - **Ocular:** células con puntas en cuña u oblicuas y esquinas matadas, 85–330 × 40–72 µm, acomodo escalonado,
>   pared gruesa de doble línea; al 100 % el contenido llena la célula. Sin hilos de Hecht (no hay fuente abierta que
>   los respalde aquí; si se quieren, primero la fuente). El agua que corre se ve en motitas redondas, no en rayas.
>   Foto y pintura: `docs/fidelidad/celula-final/ocular-lado-a-lado.webp`.
> - **Interfaz «propuesta»** (a prueba): ocular sobre negro, mesa y textos claros. Contraste menor medido 6.9:1. La
>   lectura del protoplasto va en dos renglones; lo simulado del % queda para la ficha (pendiente).
> - **Niveles:** ligera, alta y deluxe salen de los mismos renders (50 / 67 / 100 %): 125 / 174 / 229 KB en 14 capas.
> - **Medido** (PC de Gato, GPU por software, cel emulado a DPR 3): prueba completa con toques reales a 360 / 390 /
>   412, 25 comprobaciones por ancho, todas pasan; peor caso (ligera, CPU ×6): 57 / 52 / 59 cuadros por segundo; carga con
>   4G lenta y sin caché: 4.0 / 4.2 / 4.5 s y 228 / 278 / 333 KB en total (ligera / alta / deluxe).
> - **Hoja para el coordinador:** `docs/fidelidad/celula-final/hoja-cuadros-clave.webp` (cuadros clave a tamaño
>   completo, cel de 412 y proyector 16:9); cada paso a los tres anchos en `docs/fidelidad/celula-final/pasos/`.
> - **No probado en un celular de verdad.** Distancia de trabajo del 40× (0.6 mm) y tiempos de la plasmólisis:
>   **verificar**.
> - **Detalles de la revisión del coordinador (21 dic):** la pipeta del gotero es un tubo de vidrio casi
>   transparente, con canto y punta pulida; el bulbo es redondo (17 mm) y se aplasta al apretar; las células sin
>   color siguen, pero ninguna queda pegada a la del centro (cambian de lugar con una de color más lejos). Alta,
>   ligera y deluxe a tamaño completo: `docs/fidelidad/celula-final/hoja-alta-ligera-deluxe.webp`. Capas ahora:
>   128 / 180 / 239 KB en 16 (cada frasco trae su líquido en el gotero).
> Falta: Guíame, sonidos (Caquiztli), la entrada desde el microscopio (pedido a C) y `kit/cuaderno.js` (pedido a A).

**Pregunta:** ¿por qué la célula de la cebolla no se arruga aunque pierda agua?

- **Se abre:** en la laminilla de cebolla a 40×, con una célula centrada y enfocada.
  Ojo de biología: la del lugol ya está teñida y muerta, así que el experimento pide **una laminilla nueva**: epidermis
  de cebolla morada sin teñir, cuya vacuola se ve morada. Lo de la cebolla morada y que el lugol mata la célula:
  **verificar**. El prototipo arranca directo en esa célula viva.
- **Qué se ve:** una célula con:
  - pared rígida (borde grueso);
  - membrana pegada a ella;
  - citoplasma delgado con el núcleo a un lado;
  - una gran vacuola morada que llena casi todo;
  - las vecinas alrededor.
- **Qué se toca:**
  1. **Conocer por dentro:**
     - un dedo toca una parte: se marca y dice su nombre;
     - el micrométrico se gira con el dedo, en arrastre vertical lento sobre la perilla dibujada a la derecha, y pasa
       por tres planos: pared de arriba, núcleo, pared de abajo.
  2. **Agua salada por un lado:**
     - el pulgar aprieta el bulbo del gotero, sosteniendo; cada 0.6 s de apretar cae una gota en la orilla del
       cubreobjetos;
     - luego el índice arrastra una tira de papel filtro hasta tocar la orilla de enfrente.

     El agua corre bajo el cubreobjetos (un frente visible avanza). Cuando el frente llega a la célula, la vacuola
     se encoge poco a poco y la membrana se **despega de la pared** (plasmólisis); la pared no se encoge.
  3. **Agua de la llave por el mismo camino:** la vacuola se vuelve a llenar y la membrana regresa a la pared.

  Sin el papel filtro el agua no corre: avisa «el agua no pasa si no jalas del otro lado».
- **Qué se aprende:** la pared de celulosa no se dobla. Cuando sale agua, la membrana se despega de ella y la célula
  conserva su forma; cuando entra agua, la vacuola empuja contra la pared y la deja firme.
- **Motor:**
  - un modelo chico de ósmosis, local en el prototipo, que se propone como módulo de Ollin (§8):
    dV/dt = −k (c_fuera − n/V), con V ≤ V_pared;
  - si V baja de V_pared, la membrana se despega;
  - Maitl para el gotero y el papel;
  - Caquiztli para la gota y el roce del papel (catálogo de sonidos del kit);
  - Tlahcuilo para el dibujo.
- **Datos:**

  | Dato | Valor | Fuente |
  |---|---|---|
  | La pared es rígida, protege, sostiene y da forma; es de celulosa | — | [B] §4.3: «a rigid covering that protects the cell, provides structural support, and gives shape to the cell»; «the major organic molecule in the plant … cell wall is cellulose» |
  | Pared, cloroplastos y vacuola central son de la célula vegetal | — | [B] §4.3: «Plant cells have a cell wall, chloroplasts and other specialized plastids, and a large central vacuole» |
  | La vacuola central regula el agua y empuja la pared | — | [B] §4.3: «plays a key role in regulating the cell's concentration of water»; fig. 4.8b: «maintains pressure against the cell wall» |
  | Ósmosis: el agua cruza la membrana hacia donde hay más solutos | — | [B] §5.2: «water will move from the membrane's side with lower osmolarity (and more water) to the side with higher osmolarity» |
  | En agua salada la membrana se despega y la pared no se encoge | — | [B] §5.2: «the cell does not shrink because the cell wall is not flexible»; «the cell membrane detaches from the wall… We call this plasmolysis» |
  | En agua sola, presión de turgencia; la pared evita que reviente | — | [B] §5.2: «This water inflow produces turgor pressure»; «The plasma membrane can only expand to the cell wall's limit» |
  | La cebolla (bulbo) no tiene cloroplastos | — | **verificar**. El sub-simulador no los dibuja y lo dice como pregunta: «¿dónde están los cloroplastos?» → «búscalos en la laminilla de hoja» |
  | Tamaño de la célula: 140–380 × 44–84 µm; núcleo de radio 8–11.5 µm | — | el dibujo de `celulas.js` (`crearCebolla`), que sale de `docs/microscopio-tutorial.md` y de las fotos de `fotos/creditos.json` (µm por píxel estimados: **verificar**) |
  | Rapidez de la plasmólisis (minutos) y concentración de la sal que la causa | — | **verificar**. El prototipo usa una escala de tiempo de prueba (k) marcada así |

### 2. Bacteria (yogur)

**Pregunta:** ¿qué tiene por dentro algo que a 40× es solo una rayita?

- **Se abre:** en la laminilla de yogur con azul de metileno a 40×, sobre una «rayita» (bacilo) centrada. A 10× no se
  distingue y no abre (como en el microscopio). La vista sigue acercándose: el campo de 450 µm baja a unos 10 µm, y en
  la orilla queda una regla que va cambiando de escala.
- **Qué se ve:**
  - un bacilo de 0.6 × 2–7 µm, con cadenas de cocos de 0.8 µm al lado;
  - adentro: pared, membrana, el ADN suelto en el **nucleoide** (sin núcleo) y ribosomas como granitos.
- **Qué se toca:**
  1. Dos dedos separándose despacio abren el bacilo como un corte: se ven la pared, la membrana y el nucleoide. Al
     soltar, se vuelve a cerrar despacio.
  2. Un dedo arrastra la bacteria a la célula de cebolla que el alumno ya tiene en su cuaderno. Las dos quedan a la
     **misma escala**: la bacteria cabe en el núcleo de la cebolla.
  3. Un dedo toca el nucleoide: los hilos de ADN se mueven sueltos, sin membrana alrededor.
- **Qué se aprende:** la bacteria no tiene núcleo: su ADN está suelto en el nucleoide, y es cientos de veces más chica
  que una célula de cebolla.
- **Motor:** Tlahcuilo (dibujo y corte); Maitl (dos dedos y arrastre al cuaderno). Sin física.
- **Datos:**

  | Dato | Valor | Fuente |
  |---|---|---|
  | Procariontes: 0.1 a 5.0 µm; eucariontes: 10 a 100 µm | — | [B] §4.2: «At 0.1 to 5.0 μm in diameter, prokaryotic cells are significantly smaller than eukaryotic cells», «which have diameters ranging from 10 to 100 μm» |
  | Sin núcleo; ADN en el nucleoide | — | [B] §4.2: «lacks a nucleus, or any other membrane-bound organelle»; «Prokaryotic DNA is in the cell's central part: the nucleoid» |
  | Todos tienen nucleoide, ribosomas, membrana y pared; lo demás solo algunos | — | [B] fig. 4.5 |
  | Para qué sirve la pared | — | [B] §4.2: «acts as an extra layer of protection, helps the cell maintain its shape, and prevents dehydration» |
  | *Lactobacillus bulgaricus* 0.6 × 2–7 µm; *Streptococcus thermophilus* 0.8 µm | — | `celulas2.js` (encabezado) y `docs/microscopio-tutorial.md`, sin fuente abierta citada: **verificar** |
  | Si el lactobacilo del yogur tiene flagelo o cápsula | — | **verificar**. Mientras, no se dibujan (fig. 4.5 dice que no todas las bacterias los tienen) |

### 3. Protozoario (paramecio del charco)

> **Paramecio (21 dic), técnica C e interfaz «propuesta»:** `plantilla/interactivos/sub-paramecio/` (cerebro
> `paramecio.js`, pintor `ocular.js`, manos `practica.js`, página `index.html`). Usa de la célula la piel de renders
> (`sub-celula-vegetal/c/piel.js`), la interfaz (`comun/interfaz.css`) y el agua bajo el cubreobjetos
> (`comun/osmosis.js`).
> - **La mesa:** el mismo microscopio deluxe de C, con la laminilla rotulada «charco». Tres frascos con gotero
>   (levadura, agua con sal, agua destilada), la tira de papel filtro y, a la izquierda, el **frasco del charco**
>   (agua verdosa con hojas, etiqueta «AGUA DE CHARCO»): de ahí salió la gota («nada aparece de la nada»). Sale del
>   mismo `modelos.py` con el argumento `paramecio`; 19 capas por nivel.
> - **Seguirlo:** dos perillas «Carro» a la izquierda del ocular, como las de la platina mecánica: la de arriba se
>   arrastra en vertical y la de abajo en horizontal; la imagen va al revés. Son 4 µm por píxel. Si se sale del campo
>   hay que buscarlo. **La mesa no dibuja el movimiento del carro** (el render es fijo): pendiente.
> - **Medir:** «Latidos/min» solo cuenta los de la vacuola del paramecio que está en el campo, con dos latidos
>   seguidos sin perderlo y en la misma agua, y después de haberlo seguido 8 s.
> - **Ocular:** cuerpo gris translúcido y granuloso con orilla clara, fleco de cilios, surco oral en canal con embudo,
>   macronúcleo y micronúcleo, dos vacuolas contráctiles con canales, vacuolas de alimento que dan la vuelta. Cinco
>   paramecios por gota; la semilla cambia en cada sesión (`?semilla=N` la fija). Foto y pintura:
>   `docs/fidelidad/paramecio/ocular-lado-a-lado.webp`. Los cilios se ven poco a campo completo: pendiente de afinar.
> - **Medido y hoja para el coordinador:** en `docs/carriles/B.md` («21 dic · paramecio») y
>   `docs/fidelidad/paramecio/hoja-cuadros-clave.webp`.
> - **No probado en un celular de verdad.** Faltan Guíame, sonidos, la entrada desde el microscopio (pedido a C) y
>   `kit/cuaderno.js` (pedido a A). Los gestos de la mesa están copiados de los de la célula: hay que sacarlos a un
>   módulo común antes del tercer sub-simulador.

**Lista de partes** (fuentes abiertas el 21 dic; claves al final; fotos en `sub-paramecio/fotos/creditos.json`):

| Parte | Cómo se pinta | Fuente |
|---|---|---|
| Forma | huso: redondo adelante, punta roma atrás | [PC] y foto de Deuterostome |
| Tamaño | 240 × 64 µm | largo: [PC] «170–330 µm (usually 200–300)» y barra de 0.1 mm de la foto de Reischig; ancho: medido en las fotos, **verificar** |
| Cilios | fleco de 11 µm, más largos atrás (19 µm) | que cubren el cuerpo: [B] §23.3; más largos atrás: solo es.wikipedia [PE]; largo y número: **verificar** |
| Surco oral | canal desde adelante hasta la mitad, que acaba en embudo (citostoma) | [P] |
| Vacuolas contráctiles | dos, en estrella, una adelante y otra atrás, de 13 µm | dos y en estrella con canales: [P]; 13 µm de diámetro en promedio: [CV]; lugar: diagrama de Deuterostome; número de canales: **verificar** |
| Vacuolas de alimento | se forman en el citostoma, dan la vuelta (ciclosis) y salen por el poro anal | [P]; [B] §23.3 |
| Núcleos | macronúcleo grande al centro y un micronúcleo pegado | uno y uno: [PC]; forma del macronúcleo: diagrama, **verificar** |
| Película | la orilla clara del cuerpo | **verificar** (no se abrió fuente para el nombre) |
| Nado | avanza girando; si topa, retrocede y cambia de rumbo | [P] (reacción de evitación) |

**Pregunta:** si al paramecio le entra agua todo el tiempo, ¿por qué no revienta?

- **Se abre:** en la laminilla de agua de charco (en vivo, sin tinción), a 10× o 40×, siguiendo un paramecio hasta
  dejarlo centrado y enfocado unos segundos. Es lo difícil de la práctica real: se mueve.
- **Qué se ve:**
  - el paramecio (240 µm) nadando y girando;
  - cilios que baten en ola;
  - el surco oral;
  - vacuolas de alimento;
  - macronúcleo y micronúcleo;
  - dos **vacuolas contráctiles en estrella**, que se llenan y se vacían.
- **Qué se toca:**
  1. **Alimento:** el pulgar aprieta el gotero con levadura teñida en la orilla. El paramecio barre con el surco
     oral y aparecen vacuolas de alimento coloreadas que circulan. Lo de la levadura teñida: **verificar**.
  2. **Agua:** el mismo gesto del gotero y el papel filtro de la célula vegetal, con agua de charco más diluida o
     más salada. La vacuola contráctil late más rápido o más lento, y un contador de latidos lo cuenta.
  3. **Seguir:** las dos perillas del carro mueven la laminilla, con la imagen invertida, como en el microscopio,
     para no perderlo. Si se sale del campo, hay que buscarlo; no reaparece solo. (El diseño del 20 dic decía «un
     dedo arrastra la laminilla»; en la platina mecánica del deluxe la laminilla se mueve con las perillas.)
- **Qué se aprende:** el paramecio no tiene pared que lo detenga: le entra agua por ósmosis y la saca con sus vacuolas
  contráctiles; se mueve y come con sus cilios.
- **Motor:**
  - el mismo modelo de ósmosis de la célula vegetal, sin pared: el volumen se mantiene porque la vacuola bombea;
  - un nado sencillo de cilios (velocidad y giro con ruido de semilla variable);
  - Maitl y Tlahcuilo.
- **Datos:**

  | Dato | Valor | Fuente |
  |---|---|---|
  | Ciliados de 10 a 3000 µm, cubiertos de cilios; un paramecio de la figura mide ~50 × 150 µm | — | [B] §23.3 y fig. 23.24 |
  | *Paramecium caudatum* 170–330 µm, casi siempre 200–300 | 240 | [PC] |
  | Surco oral que atrapa bacterias; vacuola de alimento con enzimas | — | [B] §23.3: «a plate-like primitive mouth, called an oral groove»; «enters a food vacuole, where it combines with digestive enzymes» |
  | Vacuolas contráctiles: se llenan del agua que entra por ósmosis y la exprimen fuera | — | [B] §23.3: «osmoregulatory vesicles that fill with water as it enters the cell by osmosis and then contract to squeeze water from the cell» |
  | Macronúcleo y micronúcleo | — | [B] §23.3: «Paramecium has two nuclei, a macronucleus and a micronucleus» |
  | Poro anal | — | [B] §23.3 |
  | En agua con más solutos el ciclo de la vacuola se alarga | — | [CV]: «In hyperosmotic environments, less water will be expelled and the contraction cycle will be longer» |
  | Ritmo de la vacuola en segundos (8 s en agua de charco, ~5 s en destilada, ~20 s con sal) | escala de prueba | **verificar** (no se encontró fuente abierta con números) |
  | Nada a unos 500 µm/s; la metilcelulosa lo frena para poder mirarlo | simulado: 42 µm/s | [PL], [MC]. La rapidez ya frenado: **verificar**. La mesa no muestra la metilcelulosa: pendiente |
  | Come bacterias, algas y levadura | — | [P] |
  | Levadura teñida (rojo Congo) y su cambio de color en la vacuola | no se pinta el cambio | **verificar** |
  | Cada cuánto come y cuánto dura una vacuola de alimento | escala de prueba | **verificar** |

## Unidad «Separar mezclas» (Química 3.°)

SEP, *Programa Sintético de la Fase 6* (2024):
- qui-3, mezclas y métodos de separación, p. 69;
- qui-10, reacciones químicas y energía en forma de calor, p. 71;
- qui-2, propiedades extensivas e intensivas, p. 69;
- fis-2, unidades y medidas, p. 66.

Salen de los instrumentos de C (separación, mechero, balanza). Los tres siguen «Vivirlo»; abajo, cómo cumple cada uno
las cinco reglas.

### 4. La sal: se disuelve en partículas y el cristal cúbico crece

**Pregunta:** ¿a dónde se va la sal cuando «desaparece» en el agua, y cómo vuelve?

- **Se abre:** en la separación de mezclas, con el vaso de agua y sal. El alumno acerca la lupa (arrastre) a un grano
  que se está disolviendo; la lupa baja hasta las partículas. Al evaporar en la cápsula, la misma lupa se pone sobre
  la costra.
- **Qué se ve:**
  - el grano como red de esferas (Na⁺ chicas, Cl⁻ grandes, a escala: 102 y 181 pm);
  - moléculas de agua que rodean a cada ion, con el H hacia el Cl⁻ y el O hacia el Na⁺;
  - los iones se van sueltos.
  - Al evaporar, los iones vuelven a ordenarse en la red y el cubo crece cara por cara.
- **Qué se toca:**
  1. **Agitar:** el índice da vueltas con la cuchara o la varilla dentro del vaso; el arrastre es circular. La rapidez
     de la vuelta es la agitación del modelo: más rápido, se disuelve antes.
  2. **Echar sal:** la mano inclina la cuchara con sal sobre el vaso; mientras más se inclina, más cae. Llega un
     momento en que ya no se disuelve: queda sal en el fondo (saturada).
  3. **Calentar o dejar evaporar:** con el mechero de C, o tapada en la ventana con el tiempo acelerado. Aparecen
     cubos en la orilla y el fondo, y el alumno ve crecer uno bajo la lupa.
- **Qué se aprende:** la sal no desaparece: el agua separa sus iones y se los lleva sueltos. Cuando se va el agua,
  los iones se vuelven a ordenar en cubos.
- **Motor:**
  - Ollin §2.5: m_max = solubilidad(T) × m_agua / 100; dm/dt = k_d (1 + agitación)(1 − m_disuelto/m_max) m_sólido;
  - el exceso cristaliza con `cristalizar()` de `kit/mezcla.js`; la masa se conserva;
  - la vista de partículas es una ilustración guiada por esos números (cuántos iones se sueltan por segundo), no
    dinámica molecular.
  - Caquiztli: los granos raspan el fondo con la cuchara y el sonido se apaga conforme se disuelven.
  - Maitl: cuchara y varilla.
- **Vivirlo:**
  - **Tu mano causa todo:** sin agitar se disuelve lento; nada pasa solo.
  - **Los sentidos coinciden:** el raspado se oye mientras se ven granos y se calla cuando ya no hay.
  - **Nada se repite igual:** cada corrida siembra los cristales en otro lugar (semilla nueva) y salen de otro tamaño.
  - **El riesgo se siente:** al hervir hasta secar, la costra truena y salpica; lo de las salpicaduras: **verificar**.
  - **Deja huella:** el cristal que creció va al cuaderno con su tamaño, y la costra queda en la cápsula.
- **Datos:**

  | Dato | Valor | Fuente |
  |---|---|---|
  | Solubilidad a 25 °C | 36.0 g por 100 g de agua | [P] (CRC 94.ª ed.), ya en `docs/motor.md` §5 |
  | Solubilidad en agua hirviendo | 40.1 g por 100 g | [P] (Merck), **verificar** (motor.md) |
  | Red FCC: Cl⁻ en la red, Na⁺ en los huecos octaédricos; se tocan a lo largo de la arista; 4 Na⁺ y 4 Cl⁻ por celda | radios 102 y 181 pm | [Q] §10.6, «Unit Cells of Ionic Compounds» |
  | Al disolver, los iones se separan y el agua los rodea (disociación); H hacia el anión, O hacia el catión | — | [Q] §11.2 (el ejemplo del libro es KCl; para NaCl se aplica la misma regla) |
  | Saturada, no saturada y sobresaturada; la semilla inicia la cristalización | — | [Q] §11.3 |
  | Que el cubo crece por capas en sus caras y que se forman tolvas («hopper») al evaporar rápido | — | **verificar** (no está en [Q]) |

- **Técnica (decisión de Gato, 21 dic): C, renders de Blender, sin three.js.** Solo diseño; no hay nada hecho.
  - **La mesa** (vaso, cuchara, varilla, cápsula, lupa) va como la de la célula: un ángulo fijo, capas que se mueven
    y los tres niveles de los mismos renders.
  - **El giro del cristal:** el cristal que creció se rinde solo, con fondo transparente, **desde 24 ángulos (uno cada
    15°)** alrededor de su eje vertical, con la luz quieta (gira el cristal, no el sol). El dedo se arrastra a los
    lados sobre el cristal y recorre los cuadros: 15° por cada 12 px, sin inercia; al soltar se queda donde lo
    dejaste. No hay tornamesa libre ni inclinación: solo la vuelta. Con 36 cuadros (cada 10°) se ve más liso.
  - **Cuánto cuesta**, medido con un cubo de prueba con tolva (no es el arte final), a 520 px de lado en deluxe, WebP
    con la misma calidad que las capas de la célula (≈ 10.6 KB por cuadro en deluxe):

    | Cuadros | Deluxe (100 %) | Alta (67 %) | Ligera (50 %) |
    |---|---|---|---|
    | 24 (cada 15°) | 251 KB | 189 KB | 136 KB |
    | 36 (cada 10°) | 383 KB | 292 KB | 209 KB |
    | 72 (cada 5°) | 775 KB | 587 KB | 422 KB |

    Para comparar: todas las capas de la célula pesan 250 / 193 / 137 KB. El giro duplica el arte de la pieza.
  - **Propuesta:** 24 cuadros en ligera y alta y 36 en deluxe (136 / 189 / 383 KB). El primer cuadro baja con la mesa;
    los demás bajan después, mientras el alumno disuelve y evapora, así que no cuentan para el arranque (sí para los
    datos del plan). Si no han llegado cuando el cristal aparece, se ve quieto y gira en cuanto llegan.
  - **Lo que este camino no da:** girar mientras crece. El crecimiento se ve desde el ángulo fijo (cristales a
    escala, capa por capa); la vuelta es para el cristal ya crecido que va al cuaderno. Rendir la vuelta en cada
    tamaño multiplicaría el peso por el número de tamaños.
  - **Nada se repite igual** sigue valiendo para dónde nacen y de qué tamaño salen; la forma del cristal que gira es
    una sola (o dos o tres variantes rendidas, cada una con su vuelta y su peso).
  - Un cubo perfecto se repite cada 90° y bastarían 6 cuadros, pero entonces no se nota que gira: el cristal lleva un
    cubito pegado y la tolva, y por eso se rinde la vuelta entera.

### 5. La flama por dentro: zonas y temperaturas

**Pregunta:** ¿dónde quema más la flama del mechero?

- **Se abre:** en el mechero de C, con la flama azul encendida. La vista no cambia de lugar: el alumno toma un palito de
  madera (o una malla de alambre) de la mesa y lo mete en la flama. Lo que la flama le hace al palito es la imagen
  que se estudia.
- **Qué se ve:**
  - la flama del mechero con su cono interior;
  - el palito atravesándola;
  - al sacarlo, la marca quemada: dos manchas en los lados y el centro casi limpio (el interior del cono no quema).
  - Con la malla bajada dentro de la flama, el anillo incandescente con el centro oscuro.
- **Qué se toca:**
  1. **Palito:** pellizco con índice y pulgar; se cruza la flama horizontal y se sostiene. El tiempo dentro de la
     flama es el que dicta cuánto se quema: un segundo marca, tres prenden el palito.
  2. **Altura:** el mismo palito se sube y baja para medir a otras alturas.
  3. **Aire:** el anillo del aire del mechero (de C) cambia la flama a amarilla; el palito sale con hollín.
- **Qué se aprende:** la parte más caliente de la flama azul es la punta del cono interior; adentro del cono el gas
  todavía no arde y está más frío.
- **Motor:**
  - Ollin §2.1: λ del aire primario, temperatura por zona y `cercania_flama` continua;
  - la marca sale de integrar temperatura × tiempo en cada punto del palito.
  - Caquiztli: el chisporroteo del palito, y el zumbido de la flama azul contra el silencio de la amarilla.
  - Maitl: pellizco.
- **Vivirlo:**
  - **Tu mano causa todo:** la marca es la que dejó tu palito, a la altura y el tiempo que lo sostuviste.
  - **Los sentidos coinciden:** chisporrotea donde se ennegrece.
  - **Nada se repite igual:** la flama tiembla y cada marca sale distinta.
  - **El riesgo se siente:** si lo dejas, el palito prende y hay que soplarlo o soltarlo en la cápsula; la mano
    cerca de la flama se pone roja (como en la balanza de C).
  - **Deja huella:** el palito marcado va al cuaderno junto a la flama, con sus zonas.
- **Datos:**

  | Dato | Valor | Fuente |
  |---|---|---|
  | Punta del cono interior (flama azul) | 1500 °C ([F]) · «about 1200 °C» ([A]) | `plantilla/modelos/mechero/datos.json`, citado en `docs/motor.md` §5 |
  | Interior del cono (gas sin quemar) | 300 °C | [F] |
  | Flama amarilla: temperatura | — | **verificar** (motor.md) |
  | Cuánto tarda en prender el palito, y el patrón de quemado | — | **verificar**; mientras, el modelo usa un umbral de temperatura × tiempo marcado así |

### 6. La balanza mide masa y no peso (en la Luna marca lo mismo)

**Pregunta:** si te llevas la balanza a la Luna, ¿marca otra cosa?

- **Se abre:** en la balanza de C, con una piedra ya pesada. Al lado, un dinamómetro (resorte) con la misma piedra
  colgada. Por la ventana del laboratorio se ve la Tierra; el alumno toca la Luna en el cielo y todo el laboratorio
  «viaja» (fundido lento, sin corte). Es un control de la lección, no del instrumento (estándar §15.4).
- **Qué se ve:** las dos lecturas al mismo tiempo:
  - la balanza marca 250 g en la Tierra y 250 g en la Luna;
  - el dinamómetro marca 2.45 N en la Tierra y 0.41 N en la Luna.
- **Qué se toca:**
  1. Se vuelve a pesar en la Luna con el mismo gesto de C (pesas de la grande a la chica, fiel a la altura de los ojos).
  2. El alumno suelta una pesa a 5 cm del platillo: cae más lento en la Luna.
  3. Golpecito al platillo: el fiel oscila más lento en la Luna.
- **Qué se aprende:** la balanza compara la piedra con pesas; en la Luna las dos pesan menos por igual y marca la misma
  masa. El dinamómetro mide la fuerza del peso, que en la Luna es cerca de 1/6.
- **Motor:**
  - Ollin, mecánica: g como parámetro del mundo; w = mg en el dinamómetro;
  - el par de la balanza con g a los dos lados, así que se cancela en el equilibrio pero no en la oscilación.
  - Caquiztli: la pesa al caer suena igual pero después.
  - Maitl: el de la balanza de C.
- **Vivirlo:**
  - **Tu mano causa todo:** tú pesas otra vez, nada se lee solo.
  - **Los sentidos coinciden:** la pesa cae lento y su golpe llega tarde.
  - **Nada se repite igual:** la piedra se elige de varias, de masas distintas.
  - **El riesgo se siente:** una pesa soltada desde alto en la Tierra golpea fuerte y mueve el fiel; en la Luna no.
  - **Deja huella:** las dos medidas, Tierra y Luna, quedan en la tabla del cuaderno.
- **Datos:**

  | Dato | Valor | Fuente |
  |---|---|---|
  | g en la Tierra | 9.80 m/s² | [O1] §5.4 |
  | g en la Luna | 1.62 m/s² | [O1] §5.4: «On the Moon, for example, acceleration due to gravity is only 1.62m/s2». La misma sección más abajo usa 1.67 en un ejemplo; aquí va 1.62 |
  | La masa es la misma en la Tierra y en la Luna; el peso es w = mg | — | [O1] §5.4: «The mass of an object is the same on Earth, in orbit, or on the surface of the Moon»; «weight is the gravitational force acting on an object» |
  | El resorte marca el peso | — | [O1] §13.2 (la báscula de resorte da el peso aparente) |
  | La balanza de platillos compara masas y no cambia con g | — | razonamiento con w = mg ([O1] §5.4); [O1] no lo dice con esas palabras |
  | Que el fiel oscila más lento con g menor | — | se deduce del modelo (el par restaurador es proporcional a g); **verificar** en la balanza de C |

## Orden y lo que se pide a otros carriles

1. **Célula vegetal:** prototipo (este encargo).
2. Paramecio, que reusa el gotero, el papel y el modelo de ósmosis.
3. Bacteria.
4. Química (sal, flama, balanza): cuando A entregue `vivirlo.md`.

**Pedidos** (van también en `docs/carriles/B.md`):
- **C:** el gancho «encontrado» en el microscopio (célula centrada, enfocada y en su objetivo → abrir el
  sub-simulador con la posición y el aumento).
- **A:** `kit/cuaderno.js`; el módulo de ósmosis en Ollin, si lo quiere ahí.

## Claves de las fuentes (abiertas el 20 dic 2026)

- **[B]** OpenStax, *Biology 2e* (CC BY 4.0):
  - §4.2 `openstax.org/books/biology-2e/pages/4-2-prokaryotic-cells`;
  - §4.3 `…/4-3-eukaryotic-cells`;
  - §5.2 `…/5-2-passive-transport`;
  - §23.3 `…/23-3-groups-of-protists`.
  - **Ojo con la licencia (21 dic):** la página de *Biology 2e* que sirvió ese día dice **CC BY-NC-SA 4.0** y trae
    una cláusula contra usarla para entrenar modelos; aquí está citada como CC BY 4.0. Hay que revisarlo antes de
    vender: si es NC, las citas textuales de [B] se cambian por otra fuente. Decide Gato.
- Wikipedia (CC BY-SA 4.0), abiertas el 21 dic para el paramecio:
  - **[P]** `en.wikipedia.org/wiki/Paramecium`;
  - **[PC]** `en.wikipedia.org/wiki/Paramecium_caudatum`;
  - **[CV]** `en.wikipedia.org/wiki/Contractile_vacuole`;
  - **[PL]** `en.wikipedia.org/wiki/Protist_locomotion`;
  - **[MC]** `en.wikipedia.org/wiki/Methyl_cellulose`;
  - **[PE]** `es.wikipedia.org/wiki/Paramecium`.
- **[Q]** OpenStax, *Chemistry 2e* (CC BY 4.0):
  - §10.6 `openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids`;
  - §11.2 `…/11-2-electrolytes`;
  - §11.3 `…/11-3-solubility`.
- **[O1]** OpenStax, *University Physics Volume 1* (CC BY 4.0):
  - §5.4 `openstax.org/books/university-physics-volume-1/pages/5-4-mass-and-weight`;
  - §13.2 `…/13-2-gravitation-near-earths-surface`.
- **[P]**, **[F]**, **[A]**: como en `docs/motor.md` (no se volvieron a abrir hoy).
