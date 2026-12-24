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
> - **Medido otra vez el 22 dic, tras la segunda vuelta y con la PC quieta** (3 corridas por ancho, mediana): célula
>   105 comprobaciones, todas pasan; 120 / 85 / 75 cuadros por segundo; carga 3.5 / 3.6 / 3.7 s y 230 / 273 / 327 KB en
>   15 capas. Paramecio: 133 comprobaciones, todas pasan; 177 / 168 / 160 cuadros por segundo (la peor corrida, 138);
>   carga 3.8 / 4.0 / 4.1 s y 275 / 329 / 378 KB en 20 capas. Estas son las que valen.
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
  | La célula vegetal tiene por fuera una pared dura, hecha sobre todo de celulosa, que la cubre y le da su forma | — | [B] §4.3 (dato; redacción propia) |
  | Lo que distingue a la célula vegetal: pared, cloroplastos (y otros plástidos) y una vacuola central grande | — | [B] §4.3 (dato; redacción propia) |
  | La vacuola central guarda el agua de la célula y, llena, aprieta el contenido contra la pared | — | [B] §4.3 y su fig. 4.8 (dato; redacción propia) |
  | Ósmosis: el agua pasa por la membrana del lado con menos solutos al lado con más | — | [B] §5.2 (dato; redacción propia) |
  | En agua salada sale agua: la membrana se separa de la pared (plasmólisis) y la pared, que no cede, conserva la forma | — | [B] §5.2 (dato; redacción propia) |
  | En agua sola entra agua y la célula se pone firme (turgencia); la pared pone el tope y por eso no revienta | — | [B] §5.2 (dato; redacción propia) |
  | La cebolla (bulbo) no tiene cloroplastos | — | **verificar**. El sub-simulador no los dibuja y lo dice como pregunta: «¿dónde están los cloroplastos?» → «búscalos en la laminilla de hoja» |
  | Tamaño de la célula: 140–380 × 44–84 µm; núcleo de radio 8–11.5 µm | — | el dibujo de `celulas.js` (`crearCebolla`), que sale de `docs/microscopio-tutorial.md` y de las fotos de `fotos/creditos.json` (µm por píxel estimados: **verificar**) |
  | Rapidez de la plasmólisis (minutos) y concentración de la sal que la causa | — | **verificar**. El prototipo usa una escala de tiempo de prueba (k) marcada así |

#### Los motores en la célula (23 dic 2026, `sub-celula-vegetal/c/`)

- **Conectados:** Tlamatini (misterio y dos predicciones: la sal y el agua de la llave), Amatl (página, dos descubrimientos;
  las páginas viejas siguen) y Caquiztli (gota, gotero, papel y guardar, prestados de `ph`). Lo declarado: `comun/datos.js`.
- **Desde la unidad** (`?unidad=…`): sin misterio, sin predicción y sin cuaderno, porque los pone la unidad.
- **Tlahcuilo, no aplica:** la célula son renders en capas; no hay un `.glb` con niveles que elegir.
- **Maitl, pendiente:** los gestos (gotero, papel, perillas) son propios; pasan cuando Maitl tenga gestos de una mesa 2D.
- **Ollin, pendiente:** ver abajo.

**Ollin en la célula: ¿debe llevar el agua y la sal? Sí.** Hoy las lleva `comun/osmosis.js` con números de prueba (**verificar**),
y es la misma sal que ya disuelve el módulo térmico: una sola cuenta de masa evita dos verdades. No se hizo. A
`kit/ollin/materia` (0.1.0, prototipo) le falta:

1. **Una membrana entre dos recipientes:** que pase el agua y no la sal, según la diferencia de solutos. Hoy todo lo que pasa
   de un recipiente a otro pasa junto.
2. **Un tope elástico:** la pared celular, que no deja crecer más y hace que la célula empuje (turgencia). El aviso de
   «se despegó» y «se recuperó» saldría de ahí como evento, con su causa.
3. **Una película delgada con zonas:** el agua bajo el cubreobjetos no es pareja; la sal entra por una orilla y avanza. Sus
   recipientes son de un solo valor, y cada célula necesita la concentración de su lugar.
4. **Papel que jala agua:** `absorbe_g_por_g` está sin dato y no hay capilaridad.
5. **Gotas:** están en el diseño (goteo), sin programar; aquí además son de microlitros.
6. **Datos con fuente:** concentración del agua con sal, solutos de la vacuola de la cebolla y rapidez con que pasa el agua por
   la membrana. Sin ellos Ollin daría la misma animación con más código.

El orden que conviene: primero 6 (los datos), luego 1 y 2 (se puede probar con una sola célula), y al final 3 a 5.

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
  | Procariontes: 0.1 a 5.0 µm; eucariontes: 10 a 100 µm | — | [B] §4.2 (dato) |
  | La bacteria no tiene núcleo ni organelos con membrana; su ADN está en una zona del centro, el nucleoide | — | [B] §4.2 (dato; redacción propia) |
  | Todos tienen nucleoide, ribosomas, membrana y pared; lo demás solo algunos | — | [B] fig. 4.5 |
  | La pared de la bacteria: una capa más que la cuida, le mantiene la forma y evita que se seque | — | [B] §4.2 (dato; redacción propia) |
  | *Lactobacillus bulgaricus* 0.6 × 2–7 µm; *Streptococcus thermophilus* 0.8 µm | — | `celulas2.js` (encabezado) y `docs/microscopio-tutorial.md`, sin fuente abierta citada: **verificar** |
  | Si el lactobacilo del yogur tiene flagelo o cápsula | — | **verificar**. Mientras, no se dibujan (fig. 4.5 dice que no todas las bacterias los tienen) |

### 3. Protozoario (paramecio del charco)

> **Paramecio (21 dic), técnica C e interfaz «propuesta»:** `plantilla/interactivos/sub-paramecio/` (cerebro
> `paramecio.js`, pintor `ocular.js`, manos `practica.js`, página `index.html`). Usa de la célula la piel de renders
> (`sub-celula-vegetal/c/piel.js`), la interfaz (`comun/interfaz.css`) y el agua bajo el cubreobjetos
> (`comun/osmosis.js`).
> - **La mesa:** el mismo microscopio deluxe de C, con la laminilla rotulada «charco». Cuatro frascos con gotero
>   (metilcelulosa, levadura, agua con sal, agua destilada), la tira de papel filtro y, a la izquierda, el **frasco
>   del charco** (agua verdosa con hojas, etiqueta «AGUA DE CHARCO»): de ahí salió la gota («nada aparece de la
>   nada»). Sale del mismo `modelos.py` con el argumento `paramecio`.
> - **Frenarlo (21 dic, segunda vuelta):** en agua sola el paramecio nada a su **rapidez real, unos 949 µm/s**
>   ([N18]): cruza el campo de 40× en medio segundo y no se le puede seguir; no hay cámara lenta. La práctica empieza
>   por frenarlo: gotas de **metilcelulosa** por la orilla y papel del otro lado, el mismo gesto de siempre. Donde
>   ya llegó, nada a 42 µm/s: ese número es escala de prueba (**verificar**) y no se le dice al alumno; la pantalla
>   solo dice «frenado con metilcelulosa». Simplificación (**verificar**): la metilcelulosa que ya llegó se queda
>   aunque después corra otra agua.
> - **Seguirlo:** dos perillas «Carro» a la izquierda del ocular, como las de la platina mecánica: la de arriba se
>   arrastra en vertical y la de abajo en horizontal; la imagen va al revés. Son 4 µm por píxel. Si se sale del campo
>   hay que buscarlo. **La laminilla también se mueve en la mesa**, a escala (el recorrido completo son 3.6 mm de
>   lado a lado: unos 11 px de cel con la mesa de cerca), y mientras se giran las perillas la mesa se acerca sola a
>   la laminilla. La laminilla va en su propia capa (`render.py`, «laminilla»), recortada para que el objetivo y la
>   pinza la sigan tapando. Lo que no se mueve: la pinza y la barra del carro del dibujo (**pendiente**; son un solo
>   nodo del deluxe).
> - **Medir:** «Latidos/min» solo cuenta los de la vacuola del paramecio que está en el campo, con dos latidos
>   seguidos sin perderlo y en la misma agua, y después de haberlo seguido 8 s. Lleva el rótulo **«simulado»** en la
>   pantalla, en la pista y en el cuaderno: no hay fuente abierta con los latidos por minuto según la sal; solo el
>   sentido del cambio tiene fuente ([CV]).
> - **Detalles de la revisión del 21 dic, noche (célula y paramecio):**
>   - **Un gotero por frasco** (uno solo los contaminaría): se toma el del frasco que se quiere y al soltarlo
>     regresa al suyo; ya no se cambia de frasco soltándolo sobre otro. En «Controles alternativos», «Gotero de…».
>   - **Aguas incoloras:** la destilada, la de la llave y la que lleva sal son casi transparentes; se distinguen por
>     la etiqueta, no por el color.
>   - **Letreros de los frascos** con letra de la página, a la izquierda de cada frasco (`.rotulo-frasco`, 10.5 px):
>     la letra del render no se lee en un cel en ningún nivel. Solo con la mesa completa a la vista.
>   - **Etiquetas de las partes** (`comun/etiqueta.js`): a un lado de la parte, unidas por una línea, sin taparla;
>     siguen al paramecio y se quitan a los 5 s, al desenfocar o si la parte sale del campo.
>   - **Pista:** «No hay ningún paramecio en el campo» solo si no se ve ninguno; si asoma uno, «se está saliendo».
>   - **Controles alternativos abiertos:** la página crece y se desplaza; el ocular y la mesa no se achican.
>   - **Ocular del paramecio a 390 px:** de 204 a 238 px (columnas de los lados más angostas; perillas de 48 px o más).
>   - **Orilla del cubreobjetos** marcada con un canto de vidrio; «objetivo 40×» en el título y en la pista.
> - **Carga en dos tiempos** (`c/piel.js`, también para la célula): primero las capas que se ven al abrir (mesa,
>   laminilla, papel, gotero en su frasco); las de las piezas en la mano y el acercamiento se piden en cuanto esas
>   llegan. `index.html` precarga los módulos y `escena.json`.
> - **Ocular:** cuerpo gris translúcido y granuloso con orilla clara, fleco de cilios, surco oral en canal con embudo,
>   macronúcleo y micronúcleo, dos vacuolas contráctiles con canales, vacuolas de alimento que dan la vuelta. Cinco
>   paramecios por gota; la semilla cambia en cada sesión (`?semilla=N` la fija). Foto y pintura:
>   `docs/fidelidad/paramecio/ocular-lado-a-lado.webp`. Los cilios van un poco más gruesos y oscuros desde la
>   segunda vuelta (1.35 px de pantalla; antes 1.05), sin cambiar su largo.
> - **Medido y hoja para el coordinador:** en `docs/carriles/B.md` («21 dic · paramecio») y
>   `docs/fidelidad/paramecio/hoja-cuadros-clave.webp`.
> - **No probado en un celular de verdad.** Faltan Guíame, sonidos, la entrada desde el microscopio (pedido a C) y
>   `kit/cuaderno.js` (pedido a A). Los gestos de la mesa están copiados de los de la célula: anotado para Maitl en
>   `docs/carriles/B.md`, «Pedidos»; no se unifican todavía (decisión del coordinador).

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
| Rapidez | 949 µm/s en agua sola; 42 µm/s con metilcelulosa | en agua: [N18], 948.9 ± 30.0 µm/s (*P. caudatum*, agua libre); frenado: **verificar** |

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
  0. **Frenarlo:** gotas de metilcelulosa por la orilla y papel del otro lado. Sin eso nada a su rapidez real y
     cruza el campo en medio segundo.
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
  | Come por el surco oral, su «boca»; lo que entra queda en una vacuola de alimento, donde lo digieren enzimas | — | [B] §23.3 (dato; redacción propia); [P] |
  | Vacuolas contráctiles: juntan el agua que entra por ósmosis y se contraen para echarla fuera | — | [B] §23.3 (dato; redacción propia); [CV] |
  | Dos núcleos: un macronúcleo y un micronúcleo | — | [B] §23.3 (dato); [PC] |
  | Poro anal | — | [B] §23.3 |
  | En agua con más solutos el ciclo de la vacuola se alarga | — | [CV]: «In hyperosmotic environments, less water will be expelled and the contraction cycle will be longer» |
  | Ritmo de la vacuola en segundos (8 s en agua de charco, ~5 s en destilada, ~20 s con sal) | escala de prueba; en pantalla va con el rótulo «simulado» | **verificar**: buscado otra vez el 21 dic y no hay fuente abierta con números ([CV] solo dice que el ciclo dura «several seconds»; los artículos con tablas no abrieron) |
  | Rapidez en agua sola | 949 µm/s (la real, sin cámara lenta) | [N18]: «The traveling speed in bulk water was 948.9 ± 30.0 μms−1 (mean ± SEM, n = 73)», *P. caudatum*. El mismo artículo mide 81.9 µm/s cuando se desliza pegado al vidrio. [S21] mide 1.86 mm/s en *P. aurelia* |
  | La metilcelulosa lo frena | sí; se dice en pantalla sin número | [MC] (se usa para frenar protozoarios); [S21]: en *P. aurelia* la rapidez baja al subir la viscosidad (ajuste s ≈ 1.95·v^−0.73, s en mm/s y v en cP, de 1 a 40 cP; metilcelulosa de 0.01 a 0.5 %) |
  | Rapidez ya frenado | 42 µm/s, escala de prueba | **verificar**: [S21] es otra especie y llega a 0.5 %; la del salón es más espesa (un instructivo comercial dice 3 %, visto solo en un resultado de búsqueda, sin abrir). No se presenta al alumno |
  | Que la metilcelulosa se queda donde llegó aunque corra otra agua | simplificación del modelo | **verificar** |
  | Come bacterias, algas y levadura | — | [P] |
  | La vacuola de alimento se vuelve ácida: de pH 7 a 3 en unos cinco minutos | no se pinta | [P]: «Within five minutes of a vacuole's formation, the pH of its contents drops from 7 to 3» |
  | El rojo Congo es azul abajo de pH 3.0 y rojo arriba de 5.2 | no se pinta | [RC] |
  | Levadura teñida con rojo Congo como práctica de salón, y que la vacuola pase de rojo a azul | la levadura va roja para verse; **el cambio de color no se pinta ni se dice** | **verificar**: no hay fuente abierta que lo muestre junto (solo una foto con derechos reservados, que además dice que no siempre cambia) |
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

#### Diseño para construirlo (técnica C, escrito el 22 dic 2026; no hay nada construido)

Lo pidió el coordinador la noche del 21 dic: solo el diseño. Lo que sigue baja a detalle lo de arriba con lo que ya
se aprendió en la célula y el paramecio. Lo que es propuesta mía y no decisión tomada va marcado **«por decidir»**.

**1. Lo que se reusa tal cual (no se escribe de nuevo)**

| Pieza | De dónde | Para qué |
|---|---|---|
| `c/piel.js` (`crearPiel({ base, rotulos })`) | célula | la mesa: capas del render, proyección, acercamiento solo, letreros de los frascos |
| `comun/interfaz.css` (interfaz «propuesta») | célula | pantalla: arriba lo que se mira (sobre negro), abajo la mesa y la pista |
| `comun/etiqueta.js` | célula | el nombre de una parte, con línea, que no la tapa y se quita sola |
| `modelos.py`, `render.py`, `hacer-niveles.mjs` | `plantilla/modelos/sub-celula/fuentes/` | modelos, capas con fondo transparente, `escena.json` y los tres niveles |
| gotero y papel filtro (modelo, capas y gesto) | célula y paramecio | pasar gotas de la disolución al vidrio de reloj |
| `turno.mjs`, `probador.mjs`, el patrón de `probar-paramecio.mjs` | kit de instrumentos | pruebas con toques reales a 360/390/412 px, DPR 3 |

Carpeta: `plantilla/interactivos/sub-sal-cristal/` (index.html, practica.js, sal.js con el modelo, lupa.js con el
dibujo, `capas/<nivel>/`, `giro/<nivel>/`, `pruebas/`). Modelos en `modelos.py` con un cuarto modo, `sal`.

**2. La pantalla**

- **Arriba, la lupa** (círculo sobre negro, como el ocular; lienzo 2D pintado por código). Tiene tres vistas y pasa
  de una a otra sola, según dónde esté puesta la lupa en la mesa:
  1. *Granos* (lupa sobre el vaso o la cuchara): granos de sal a escala de lupa, cubitos con esquinas gastadas, que se
     achican mientras se disuelven.
  2. *Partículas* (la lupa se queda 1.5 s sobre un grano que se disuelve y «baja»): la red de esferas, Na⁺ chicas y
     Cl⁻ grandes a escala (102 y 181 pm, [Q] §10.6), y el agua que rodea a cada ion y se lo lleva. Lleva un letrero
     fijo: **«modelo: las partículas no se ven con ninguna lupa»**. Sin ese letrero la vista miente sobre lo que una
     lupa puede hacer.
  3. *Cristal* (lupa sobre el vidrio de reloj): los cubos que nacen en la orilla de la gota y crecen cara por cara.
- **A los lados de la lupa:** a la derecha la lectura (dos renglones: «Sal disuelta» y el número grande en gramos, con
  «simulado» abajo); a la izquierda nada (no hay perillas: la lupa se mueve con el dedo en la mesa). El círculo
  aprovecha ese espacio: a 390 px mide lo que deje el alto, con tope de `100vw − 110px`.
- **Abajo, la mesa** (render isométrico, ángulo fijo, 4:3), la pista de tres renglones como máximo, la lectura gris
  de dos y «Controles alternativos». Regla aprendida esta noche: **ningún texto bajo la mesa cambia de alto**, porque
  la mesa se movería bajo el dedo (la suite lo mide: menos de 1 px en toda la práctica).

**3. La mesa: objetos, capas y nodos**

Objetos (todos modelos nuevos salvo el gotero y el papel): vaso de precipitados de 100 mL con 50 mL de agua, salero
de vidrio con sal, cuchara, varilla de vidrio, vidrio de reloj sobre una hoja negra (para que los cristales blancos se
vean), lupa de mano y el frasco gotero vacío. Sin marcas.

| Capa | Qué es | Se mueve con |
|---|---|---|
| `base` | mesa, vaso, salero, hoja negra y vidrio de reloj | — |
| `base-accion` | el vidrio de reloj de cerca, a su resolución | el acercamiento |
| `agua` (4 cuadros: clara, 3 grados de turbia) | el agua del vaso; se cruza de un cuadro al otro | lo que falta por disolver |
| `sal-fondo` (se recorta de abajo hacia arriba) | la sal que ya no se disuelve | sólido en el vaso |
| `cuchara`, `cuchara-con-sal`, `cuchara-volcada` | la cuchara en la mano | el dedo; la inclinación |
| `varilla`, `varilla-llevada` | la varilla, derecha en el vaso o en la mano | el dedo |
| `vaso-frente` | el vidrio del vaso por delante de cuchara y varilla | — |
| `gotero…` (las mismas 6 de la célula) | el gotero | el dedo |
| `gota-reloj` (se escala) | la gota en el vidrio de reloj; se achica al evaporarse | agua que queda |
| `costra` (se revela de la orilla al centro) | los cristales vistos desde la mesa | cristales en gramos |
| `lupa`, `lupa-llevada` | la lupa de mano | el dedo |

Son unas 22 capas. La célula tiene 15 y pesa 207 / 153 / 110 KB; el paramecio, 20 y 241 / 192 / 138 KB (medidos el
22 dic). Con la misma calidad, la mesa de la sal queda cerca de **260 / 205 / 150 KB**: es una cuenta por regla de
tres, **verificar** al rendir. Más el giro (383 / 189 / 136 KB, que baja después y no cuenta para el arranque).

Nodos en `escena.json` (los lee la piel y la prueba; ninguna coordenada va escrita en el código de la página):
`sub_vaso`, `sub_vaso_boca`, `sub_salero`, `sub_cuchara`, `sub_varilla`, `sub_reloj`, `sub_reloj_orilla`, `sub_lupa`,
`sub_gotero`, `sub_frasco_gotero`.

**4. Los gestos (lección 14: como en la vida real)**

| # | Qué hace la mano | En el cel | Qué causa |
|---|---|---|---|
| 1 | Toma sal con la cuchara | arrastrar la cuchara al salero y sacarla: sale con sal | la cuchara lleva una cucharada |
| 2 | Echa la sal al vaso | con la cuchara sobre la boca del vaso, seguir arrastrando hacia el centro: la cuchara se inclina con lo que avanza el dedo, y cae más mientras más se inclina | sal sólida en el vaso |
| 3 | Agita | arrastrar la varilla en círculos dentro del vaso | la rapidez de la vuelta es la «agitación» de la fórmula; sin vueltas se disuelve lento |
| 4 | Mira de cerca | arrastrar la lupa sobre el vaso o el vidrio de reloj y dejarla | cambia la vista de arriba; quieta 1.5 s sobre un grano, baja a partículas |
| 5 | Pasa gotas al vidrio de reloj | el gotero de la célula: se llena en el vaso (dedo quieto) y gotea sobre el vidrio de reloj (dedo quieto) | una gota de disolución en el vidrio |
| 6 | Espera a que se evapore | nada que tocar: un reloj visible corre acelerado y lo dice («1 s = 1 min») | el agua baja; al pasar de saturada nacen los cubos |
| 7 | Gira el cristal | arrastrar a los lados sobre el cristal ya crecido | recorre los cuadros del giro (15° por cada 12 px) |

- Nada se deshace con un toque. La sal que ya se echó no regresa a la cuchara.
- **Decidido (coordinador, 22 dic): evaporar sin calentar.** No se construye hasta el visto bueno de Gato. Arriba el diseño decía «calentar con el mechero de C o dejar en la ventana».
  El sub-simulador usa solo la gota en el vidrio de reloj con el tiempo acelerado: reusa el gotero, no
  duplica el mechero (que es de C y tiene su propio riesgo y su propio sub-simulador, el 5) y el cristal crece lento,
  que es cuando salen cubos. Calentar hasta secar queda en el instrumento de separación de C. Que una gota de
  salmuera deje cubos visibles con lupa al secarse a temperatura ambiente, y en cuánto tiempo: **verificar** (no lo
  he abierto en ninguna fuente).
- Controles alternativos (§8 del estándar): un botón por gesto («Echar una cucharada», «Agitar 5 s», «Lupa al vaso»,
  «Lupa al vidrio de reloj», «Pasar una gota», «Girar el cristal»), con los mismos efectos; al abrirlos la página se
  desplaza, nada se encima.

**5. El modelo (`sal.js`)**

- Estado del vaso: agua (g), sal disuelta (g), sal sólida (g), temperatura (25 °C fija). Estado del vidrio de reloj:
  agua, disuelta y cristales de la gota.
- Disolver, con la fórmula de Ollin §2.5 (`docs/motor.md`):
  `m_max = solubilidad × m_agua / 100` y `dm/dt = k_d · (1 + agitación) · (1 − m_disuelto / m_max) · m_sólido`.
- Cristalizar: lo que pase de `m_max` sale como cristal (`cristalizar()` de `kit/mezcla.js`, que es de A: se **usa**,
  no se toca; si no se puede importar sin tocar el kit, se copia la fórmula a `sal.js` con la referencia). La masa se
  conserva y la prueba lo comprueba en cada cuadro: disuelta + sólida + cristales = lo que se echó.
- Ejemplo trabajado (con la solubilidad de la tabla de arriba, 36.0 g por 100 g de agua a 25 °C):
  - 50 g de agua disuelven hasta 36.0 × 50 / 100 = **18.0 g** de sal. Lo que se eche de más se queda en el fondo.
  - Con 10.0 g disueltos en 50 g de agua, una gota lleva la misma proporción: 0.200 g de sal por cada gramo de agua.
    Empieza a cristalizar cuando en la gota queda 0.200 × 100 / 36.0 = **0.556 g de agua por cada gramo que tenía**
    (se evaporó el 44.4 %). Coincide con el ejemplo de `motor.md` (27.8 g de 50 g).
- Lo que no tiene fuente y por eso **no se enseña como dato** (lección 9): `k_d`, los gramos de una cucharada, el
  volumen de una gota, la rapidez de evaporación de la gota y el tamaño final del cristal. En pantalla van como
  «simulado» o no van. El número que sí se enseña es la solubilidad, con su fuente.
- La vista de partículas es una ilustración guiada por el modelo (cuántos iones se sueltan por segundo sale de
  `dm/dt`), no dinámica molecular; el letrero lo dice.
- Semilla nueva en cada corrida: dónde nacen los cubos en la orilla de la gota y cuánto crece cada uno. La suite fija
  la semilla y la imprime, como en el paramecio.

**6. Tres niveles (mismos gestos, mismos nodos, misma prueba)**

- **Ligera:** renders al 50 %; lupa a 240 px de lienzo como máximo y 15 repintados por segundo; partículas como
  discos de dos tonos, sin brillo; agua sin vaivén.
- **Alta:** renders al 67 %; partículas de tres tonos, las moléculas de agua giran; el agua del vaso tiene vaivén al
  agitar.
- **Deluxe:** renders al 100 %; brillo en las caras del cristal, sombra de color, y el giro de 36 cuadros.
- En los tres se lee todo texto de uso: los letreros de los frascos van con letra de la página.
- Rendimiento (lección 4): cada lienzo en su propia capa (`will-change: transform`) desde el primer día; sin eso el
  paramecio no llegaba a 30 cuadros por segundo a 412 px. Lo quieto (los frascos que nadie tocó) va en el fondo
  guardado. Con las dos cosas, el paramecio midió 160 a 412 px (22 dic, PC quieta).

**7. El cuaderno**

La página guarda lo que él hizo: cuánta sal echó y cuánta se disolvió, si llegó a saturar, el cristal que creció (el
cuadro del giro donde lo dejó) y su tamaño «simulado». Mismo formato de `localStorage` que la célula, hasta que exista
`kit/cuaderno.js` (es del carril E: no se toca).

**8. Pruebas que nacen con la pieza**

- Toques reales a 360, 390 y 412 px, DPR 3, práctica completa con espera por condición (lecciones 1 y 2).
- Nada encimado, con los controles alternativos cerrados y abiertos; la mesa no se mueve bajo el dedo.
- Sin agitar se disuelve más lento que agitando (se miden los dos tiempos y se comparan).
- Con más de 18.0 g en 50 g de agua queda sal en el fondo; con menos, no.
- La masa se conserva en cada cuadro (tolerancia de redondeo).
- La gota no cristaliza antes de saturarse y sí después; dos semillas dan cubos en lugares distintos.
- El giro: arrastrar 12 px cambia un cuadro; al soltar se queda; si los cuadros no han llegado, el cristal se ve
  quieto y no hay error.
- Letreros de los frascos legibles en ligera; etiquetas que no tapan lo que nombran.
- Peor caso: arranque en menos de 5 s con 4G lenta y 30 cuadros por segundo o más en ligera con CPU ×6.

**9. Orden de trabajo y lo que cuesta**

| Parte | Qué | Turnos pesados |
|---|---|---|
| 1 | Modelos (vaso, salero, cuchara, varilla, vidrio de reloj, lupa) y hoja de bloqueo para el coordinador | 1 de Blender |
| 2 | Capas, `escena.json` y niveles; la mesa en la página con cuchara, varilla y lupa | 1 de Blender, 1 de pruebas |
| 3 | `sal.js` y la vista de granos; echar, agitar, saturar | 1 de pruebas |
| 4 | Vista de partículas, con su letrero | 1 de pruebas |
| 5 | Gotero al vidrio de reloj, evaporación y cristales | 1 de Blender, 1 de pruebas |
| 6 | El giro (24 y 36 cuadros) y el cuaderno | 1 de Blender, 1 de pruebas |
| 7 | Suite completa, carga, cuadros por segundo (PC quieta), hojas | 2 de pruebas, 2 de medida |

Un commit por parte. No se empieza hasta que A entregue `docs/vivirlo.md` (regla 5 de arriba) o el coordinador diga
que se sigue con las cinco reglas como están.

**10. Lo que falta decidir o verificar antes de construir**

1. Evaporar sin calentar (propuesta del punto 4) o con el mechero de C.
2. Que el cubo crece por capas y que salen tolvas al evaporar rápido: sigue en **verificar** (no está en [Q]).
3. Tiempo real de secado de una gota y tamaño de los cubos: **verificar**; mientras, «simulado» y tiempo acelerado
   dicho en pantalla.
4. Solubilidad en agua hirviendo (40.1 g): **verificar**; no se usa si no se calienta.
5. Radios iónicos 102 y 181 pm: la fuente es [Q] §10.6, abierta el 20 dic; no se volvió a abrir hoy.
6. El sonido del raspado (Caquiztli) y los gestos de cuchara y varilla (Maitl) son de otros carriles: se piden; la
   pieza funciona sin sonido.
7. Cómo se abre desde el instrumento de separación de C (el gancho «encontrado»): pedido a C, igual que el del
   microscopio.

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
  | g en la Luna | 1.62 m/s² | [O1] §5.4 (dato). La misma sección usa 1.67 en un ejemplo; aquí va 1.62 |
  | La masa de un objeto no cambia de la Tierra a la Luna; el peso es la fuerza de gravedad sobre él, w = mg | — | [O1] §5.4 (dato; redacción propia) |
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

- **OpenStax se usa solo como fuente de datos** (decisión del coordinador, 21 dic 2026). Las tres páginas de abajo
  muestran hoy la licencia **CC BY-NC-SA 4.0** («Creative Commons Attribution-NonCommercial-ShareAlike 4.0»; consulta
  del 21 dic 2026) y una cláusula que prohíbe usar el libro para entrenar modelos de lenguaje o meterlo en productos
  de IA generativa sin permiso escrito. Hasta ese día este archivo decía CC BY 4.0: estaba mal.
  - De OpenStax no se copia ni se traduce texto, figura ni tabla: solo se toma el dato (un número, un nombre, qué
    tiene cada célula) y se escribe con palabras propias. Este archivo traía 16 citas textuales en inglés en sus
    tablas: se quitaron el 21 dic y los renglones se volvieron a redactar.
  - Revisado el 21 dic en lo que es de B: `plantilla/interactivos/sub-celula-vegetal/`, `sub-paramecio/`,
    `plantilla/modelos/sub-celula/` y `plantilla/biblioteca/` no traen texto, figura ni tabla de OpenStax (los
    dibujos son código propio; las fotos de referencia son de Wikimedia Commons, con sus créditos).
  - Fuera de lo de B hay citas textuales de OpenStax en archivos de otros carriles (por ejemplo los campos «cita» de
    `plantilla/datos-instrumentos/circuito.json` y `espectroscopio.json`): está pedido en `docs/carriles/B.md`.
- **[B]** OpenStax, *Biology 2e* (CC BY-NC-SA 4.0, consultada el 21 dic 2026; autores: Clark, Douglas y Choi):
  - §4.2 `openstax.org/books/biology-2e/pages/4-2-prokaryotic-cells`;
  - §4.3 `…/4-3-eukaryotic-cells`;
  - §5.2 `…/5-2-passive-transport`;
  - §23.3 `…/23-3-groups-of-protists`.
- Wikipedia (CC BY-SA 4.0), abiertas el 21 dic para el paramecio:
  - **[P]** `en.wikipedia.org/wiki/Paramecium`;
  - **[PC]** `en.wikipedia.org/wiki/Paramecium_caudatum`;
  - **[CV]** `en.wikipedia.org/wiki/Contractile_vacuole`;
  - **[PL]** `en.wikipedia.org/wiki/Protist_locomotion`;
  - **[MC]** `en.wikipedia.org/wiki/Methyl_cellulose`;
  - **[PE]** `es.wikipedia.org/wiki/Paramecium`;
  - **[RC]** `en.wikipedia.org/wiki/Congo_red`.
- Artículos de acceso abierto (CC BY 4.0), abiertos el 21 dic:
  - **[N18]** Nishigami y otros, 2018, *Communicative & Integrative Biology* 11(4), e1506666:
    `pmc.ncbi.nlm.nih.gov/articles/PMC6284593`;
  - **[S21]** Shunmugam, Subramanian y Fernandez, 2021, *Scientific Reports* 11, 11821:
    `www.nature.com/articles/s41598-021-91134-1`.
- **[Q]** OpenStax, *Chemistry 2e* (CC BY-NC-SA 4.0, consultada el 21 dic 2026; autores: Flowers, Theopold, Langley y Robinson):
  - §10.6 `openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids`;
  - §11.2 `…/11-2-electrolytes`;
  - §11.3 `…/11-3-solubility`.
- **[O1]** OpenStax, *University Physics Volume 1* (CC BY-NC-SA 4.0, consultada el 21 dic 2026; autores: Moebs, Ling y Sanny):
  - §5.4 `openstax.org/books/university-physics-volume-1/pages/5-4-mass-and-weight`;
  - §13.2 `…/13-2-gravitation-near-earths-surface`.
- **[P]**, **[F]**, **[A]**: como en `docs/motor.md` (no se volvieron a abrir hoy).
