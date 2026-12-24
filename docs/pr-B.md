# PR de B · sub-simuladores · `unidades/sub-simuladores` → `main`

- **Rama `unidades/lo-vivo-motores` (23 dic, la unidad estrena los motores; sin PR por ahora).** Sale de
  `integracion/ronda-3`. Tlamatini, Amatl y Caquiztli conectados y los colores juntos en `unidad.css`. **Rendimiento sin
  medir.** Detalle: `docs/carriles/B.md`, «23 dic (noche)».
  - **Qué probar en el cel:** abrir con `?nuevo`, leer el misterio, enfocar con sonido, guardar en el paso 7 y abrir el
    cuaderno. Luego Ajustes, volumen en 0: no debe sonar nada.
  - **Riesgos:** el sonido no se ha oído en un cel; la tarjeta del misterio sale sin su marco (pedido a E).
  - **También en esta rama:** los motores en la célula, Clasifica y Vacunas. Probar la célula abierta sola
    (`sub-celula-vegetal/c/`): misterio, predecir, poner sal, comparar y guardar.

- **Rama `unidades/lo-vivo-vuelta-2` (23 dic, segunda vuelta de la unidad; sin PR por ahora).** Sale de
  `unidades/lo-vivo-de-cerca` y trae `motores/microscopio-unidad`. Paso 2 con el microscopio de A y su aviso real,
  misión sin el atajo del color, paso 3 de una pregunta a la vez, huecos solo con `?maestro=1`, célula en página
  aparte en pantallas bajas, arreglos de célula y paramecio. Probado con toques a 360 / 390 / 412 sin simular nada.
  **Rendimiento sin medir** (`docs/medidas-pendientes.md`). Detalle: `docs/carriles/B.md`, «23 dic (tarde)».
  - **Qué probar en el cel:** el paso 2 completo (al llegar al revólver, si no gira: Perillas, «Girar revólver») y el
    paso 6 en un celular chico. Vista del maestro: agregar `?maestro=1`.
  - **Riesgos:** sin celular de verdad; el revólver no gira con el dedo mirando por el ocular (pedido a A).

- **PR «B · unidad lo vivo de cerca, etapa 1 · 28 dic 2026»** · `unidades/lo-vivo-de-cerca` → `main` (lo abre Gato).
  Probado el 23 dic con toques reales a 360 / 390 / 412 (detalle en `docs/carriles/B.md`, «23 dic»).

  | Parte | Qué | Estado |
  |---|---|---|
  | 1 | Cubreobjetos con sus cuatro orillas (célula y paramecio, tres niveles). En el paramecio el carro entero (barra, pinza y perillas) se mueve con la laminilla. Título viejo del PR fuera | Célula: 105 de 105. Paramecio: ver «23 dic» (las fallas fueron de la prueba, no de las capas) |
  | 2 | Diseño de la unidad: `docs/unidad-lo-vivo-de-cerca.md` | Hecho |
  | 3 | Recorrido que se toca: `plantilla/interactivos/unidad-lo-vivo-de-cerca/` y su suite. Misión con tres muestras con foto y licencia (dos de cebolla, una de mejilla) | 184 de 184; capturas revisadas a tamaño completo |

  - **Qué probar en el cel:** `plantilla/interactivos/unidad-lo-vivo-de-cerca/`: seguir los ocho pasos, salir a la
    mitad y volver, y fallar a propósito la razón («tiene núcleo», «por el color»). Para ver una muestra en
    particular: `?nuevo&muestra=mejilla-rosa` (o `cebolla-clara`, `cebolla-rosa`).
  - **Riesgos:** sin celular de verdad. Los minutos de cada paso son cálculo, no medida. Solo hay una muestra de
    animal en la misión, y teñida: queda el atajo «sin color = planta». El aumento de la foto de mejilla no viene
    en su página de origen. El paso 2 abre el microscopio con su portada de cebolla (hueco de A). A 360 × 640 la
    célula dentro de la unidad queda apretada (la mesa tapa medio renglón de la guía).

- **Paramecio** (ya fusionado: entró en el PR #99, «B · célula y paramecio · 22 dic 2026»).

  | Parte | Qué |
  |---|---|
  | 1 | Célula, revisión del coordinador: pipeta de vidrio con canto y punta, bulbo redondo que se aplasta, ninguna célula sin color pegada a la del centro; alta, ligera y deluxe a tamaño completo |
  | 2 | Tubería compartida: `modelos.py` por pieza, una capa de líquido por frasco, `piel.js` lee las capas de `escena.json` |
  | 3 | Paramecio (`plantilla/interactivos/sub-paramecio/`): mesa con el deluxe de C, tres frascos y el frasco del charco; ocular pintado; perillas del carro para seguirlo; latidos por minuto de la vacuola contráctil |
  | 4 | Lista de partes con fuentes abiertas y «verificar»; fotos de referencia con créditos |
  | 5 | Prueba con toques reales, capturas y hoja de cuadros clave |
  | 6 | Documentos |

  - **Medidas (22 dic, segunda vuelta, PC quieta y sin otro carril corriendo):** toques reales a 360 / 390 / 412
    (DPR 3). Paramecio: 133 comprobaciones, todas pasan. Célula: 105, todas pasan. Peor caso en ligera con CPU ×6,
    3 corridas por ancho (mediana; la peor entre paréntesis): célula 120 (119) / 85 (83) / 75 (73) cuadros por
    segundo; paramecio 177 (172) / 168 (168) / 160 (138). Carga con 4G lenta (ligera / alta / deluxe): célula
    3.5 / 3.6 / 3.7 s con 230 / 273 / 327 KB; paramecio 3.8 / 4.0 / 4.1 s con 275 / 329 / 378 KB (tope 5 s).
    Las medidas de la primera vuelta se tomaron con la PC en uso y ya no valen.
  - **Peso que agrega al repo:** capas del paramecio 0.7 MB (20 capas) y de la célula 0.6 MB (15);
    `docs/fidelidad/paramecio/` 4.3 MB (las 39 capturas de la primera vuelta con nombre viejo se borraron el
    22 dic, autorizado por Gato);
    `docs/fidelidad/celula-final/` 4.3 MB; fotos de referencia 4 WebP.
  - **Qué probar en el cel:** `plantilla/interactivos/sub-paramecio/`. Seguir al paramecio con las dos perillas
    «Carro» (la imagen va al revés) hasta que cuente los latidos; echar levadura con el gotero y jalar con el papel;
    repetir con agua destilada y con agua con sal y comparar los latidos; guardar en el cuaderno.
  - **Riesgos:** no se probó en un celular de verdad. Todos los tiempos del paramecio (latidos, comida, frenado)
    son escala de prueba, **verificar**; la rapidez libre sí tiene fuente. La licencia de OpenStax *Biology 2e*
    (CC BY-NC-SA 4.0) solo permite usarla como fuente de datos: así quedó. En la mesa la laminilla se mueve con el
    carro (desde el 22 dic, también la pinza y la barra: ver arriba). A 360 × 640 la perilla de enfoque no lleva su letrero
    «Micrométrico» y una etiqueta puede cruzar el borde del ocular. `revisar:manifiesto` falla por una pieza del
    carril C (`micro_papel_seda`), no por estas.
  - **Segunda vuelta (21 y 22 dic; revisión del coordinador): rendida y probada.**

    | Parte | Qué |
    |---|---|
    | 7 | `main` mezclado (merge); OpenStax solo como fuente de datos, sin citas textuales; licencias con fecha de consulta |
    | 8 | Frasco de metilcelulosa: sin ella el paramecio nada a su rapidez real (949 µm/s, con fuente) y no se le puede seguir; la laminilla se mueve en la mesa con el carro; cilios más visibles; «simulado» en los latidos; carga en dos tiempos |
    | 9 | Célula y paramecio: un gotero por frasco, aguas incoloras, letreros de los frascos con letra de la página, etiquetas con línea que siguen a la parte, «se está saliendo», controles alternativos que desplazan la página, ocular más grande a 390 px, orilla del cubreobjetos marcada, «objetivo 40×»; prueba de encimado |
    | 10 | Capas nuevas rendidas en Blender, las dos suites en verde, capturas revisadas una por una, hojas nuevas en `docs/fidelidad/`, medidas con la PC quieta |
    | 11 | Diseño del sub-simulador sal/cristal con técnica C (`docs/sub-simuladores.md`): solo diseño, nada construido |
    | 12 | Bordes completos de la laminilla y del cubreobjetos (vidrio con canto verde, sin tinta café) en paramecio y célula, tres niveles; en el paramecio se mueven con el carro. Fuera las 39 capturas viejas |

---

- **PR #99, «B · célula y paramecio · 22 dic 2026»: fusionado** (look-dev y célula final fueron juntos, por
  decisión del coordinador del 21 dic).
  - **Look-dev** (hasta `66f5b52`): la misma célula en versión C (renders) y B (three.js) con la tabla de decisión
    (`docs/look-dev-sub.md`).
  - **Célula final** (`05a3d60` … `0c5faff`): la célula con técnica C, por partes:

  | Parte | Qué |
  |---|---|
  | 1 | Sale la versión B de la página (`b/`, su `.glb`, sus pasos de prueba). Queda la tabla y «B meta» en el documento |
  | 2 | La mesa es el microscopio del alumno: platina mecánica del deluxe de C, revólver en 40×, gotero inclinado, papel en diagonal; tres niveles de los mismos renders |
  | 3 | Ocular: células con puntas en cuña, escalonadas, pared doble; sin rayitas ni hilos de Hecht |
  | 4 | Interfaz «propuesta» por omisión, lectura del protoplasto en dos renglones, contraste medido, letra de proyector |
  | 5 | Prueba completa, capturas de cada paso y hoja de cuadros clave |
  | 6 | Documentos y diseño del giro del cristal |

  - **Medidas:** prueba con toques reales a 360 / 390 / 412 (DPR 3), 25 comprobaciones por ancho, todas pasan; peor
    caso 57 / 52 / 59 cuadros por segundo; carga con 4G lenta 4.0 / 4.2 / 4.5 s; capas 125 / 174 / 229 KB.
  - **Peso que agrega al repo:** `docs/fidelidad/celula-final/` 3.1 MB (la hoja de cuadros clave pesa 1 MB) y las
    capas (0.5 MB, reemplazan a las del look-dev). Sale `b/sub-celula.glb` (283 KB).
  - **Qué probar en el cel:** `plantilla/interactivos/sub-celula-vegetal/c/`. Tomar el gotero del bulbo, llevarlo a
    la orilla izquierda del cubreobjetos y dejar el dedo quieto; arrastrar la tira de papel a la orilla derecha; mirar
    el ocular; repetir con agua de la llave; guardar en el cuaderno.
  - **Riesgos:** no se probó en un celular de verdad. La mesa depende del archivo de trabajo del deluxe de C (fuera
    del repo) para volver a rendir. Interfaz y fondo crema van «a prueba». `tipos` y `lint`: ver la bitácora.

---

# PR de B · `historia/tenochtitlan` → `main`

## Estado (20 dic): primer PR fusionado; falta uno corto

- **PR #77 (fusionado el 20 dic, 00:04, en `711dfe1`):** todo lo de abajo, desde «Qué trae». Entró con 11.3 MB.
- **PR nuevo, por abrir:** se abre con el título **«B · maqueta-final-v3 · 20 dic 2026»**. Trae 4 commits propios (los dos de la tabla y dos de este documento)
  sobre `main`, y `main` ya está mezclado en la rama (PR #77 a #82, sin choques).

| Commit | Qué |
|---|---|
| `420856f` | **Maqueta, revisión de A ronda 3.** R1: el recinto ceremonial deja el gris y va en el crema del estuco del Templo Mayor (supuesto); los Templos Rojos van en rojo y los postes del tzompantli en madera. R2: los caños del acueducto son un cuerpo macizo de argamasa blanca con dos canales arriba, sobre un terraplén de tierra. Dos reglas anti-IA nuevas. |
| `c08e1d9` | `revision/` fuera del repo (35 archivos). Respaldo verificado en `Descargas\amoxtli-docs\respaldo-referencias\otros`. |

- **La etiqueta `maqueta-final-v3`** está en `420856f` y ya se subió. La maqueta queda congelada.
- **Antes y después de las dos zonas** (recinto, entrada, acueducto, calzada y 3D): en
  `Descargas\amoxtli-docs\maqueta-v3-antes-despues`, fuera del repo.
- **Respaldo de las referencias de la v3:** `respaldo-referencias\maqueta-final-v3` (329 archivos, 83 206 339 bytes,
  mismos SHA-256).
- **Peso:** el PR nuevo no agrega archivos. Cambia 5 (`maqueta.py`, `datos.json`, `construir-datos.mjs`,
  `arquitectura.md`, `.gitignore`) y **saca 1.65 MB de `main`** (`revision/`). Con eso, lo que la rama de B dejó
  en `main` baja de 11.3 a **9.6 MB**.
- **Qué probar:** nada en el cel; la página no cambia. Si quieres ver la maqueta, mira las 5 imágenes de antes y después.

**Medidas de la v3:**

- Maqueta: 6 748 148 caras y 305 objetos; el render completo, sin errores, tarda 1 038 s.
- 3D: 38 archivos y 8.6 MB.

| | PC | Cel Lite | Sin tarjeta |
|---|---|---|---|
| fps de media | 180 | 179 | 33 |
| fps del 1 % más lento | 175 | 175 | 16 |
| Triángulos visibles (máximo) | 169 k | 114 k | 118 k |

**Riesgos del PR nuevo:**

- El color del estuco del recinto es un **supuesto**. `arquitectura.md` §5 dice «estuco pintado», pero la página de
  LL2019 que lo respalda está por verificar.
- **Revisiones de la CI en node:** `armar:revisar`, `revisar:duenos`, `revisar:sonido` (1 336), `revisar:ajustes` (33) y
  `lint` pasan. `tipos` falla en `kit/gestos.js:195`, que ya falla en `main` y no es de esta rama.
- **Quedan bajas de A, sin hacer:**
  - R3: los 39 templos de barrio en retícula;
  - R4: desglosar `calzada_tlacopan_m`;
  - R6: la pasada «sin tarjeta» con la CPU ×4.

  Los templos con nombre del recinto siguen sin fuente abierta.

---

Lo que sigue es lo que trajo el **PR #77** (ya fusionado).

## Qué trae

| Tema | Qué es | Dónde |
|---|---|---|
| **Página «Tenochtitlan, 1519»** | Viaje al deslizar con 11 paradas pintadas. Entre paradas vecinas, la cámara se acerca con relieve 2.5D; en un tramo hay vuelo pintado (video). Luego: «Así creció el Templo Mayor» (8 etapas), corte del templo y «Antes y ahora» (foto del Zócalo CC BY-SA 2.0). Las etiquetas con flecha se calculan desde la maqueta. Tiene modo clase para proyector (`?clase`, flechas, F, B, Esc). Cada dato lleva su fuente con clave y página; lo que no tiene fuente se dice en pantalla. No usa el kit de instrumentos. | `historia/tenochtitlan/pagina/` (receta en su `LEEME.md`) |
| **Boceto de hoja** | Estilo «hoja de libro» para comparar, sin tocar la página. Usa tres paradas reales y botones para elegir disposición, papel (crema, amate, blanco), color de títulos y tamaño de proyector. | `historia/tenochtitlan/boceto-hoja.html` |
| **Pantalla de Ajustes** | Pantalla sobre el almacén `kit/ajustes.js` de A. Grupos Ver, Sonido y Laboratorio, más Avanzadas. Funciona en cel (pestañas), computadora y proyector. Incluye «Preparar para proyector» (con deshacer), «Restablecer todo», la tecla «,» para abrir y teclado o control de presentaciones. Guarda la ciudad, nunca la ubicación. Diseño en `docs/ajustes.md`; boceto viejo en `biblioteca/ajustes-boceto.html`. **Solo la usa su página de prueba**: ninguna pieza la abre todavía. | `kit/ajustes-pantalla.{js,css}`, `interactivos/ajustes/` |
| **Maqueta de Tenochtitlan** (experimental) | Script de Blender que arma la ciudad de 1519 desde `datos.json`, con 6.7 millones de caras y 305 objetos. Saca las vistas que se pintan (`color`, `guia`, `bordes`, profundidad) y la lista anti-IA por vista. Lo que no tiene fuente va en gris o marcado como supuesto. Pasó tres rondas de revisión de A. Congelada como **`maqueta-final-v3`** (20 dic). | `historia/tenochtitlan/maqueta.py`, `datos.json`, `fuentes/`, `docs/maqueta-revision.md` (las vistas que saca, `referencias/`, ya no van en el repo) |
| **Recorrido 3D por mosaicos** (experimental) | La ciudad entera en three.js, en tres niveles de detalle por distancia (cerca, medio, lejos). Se descarga lo que hace falta, con calidad Lite en el cel. **Los modelos no van en el repo**: se regeneran con la receta del `LEEME` (Blender + gltfpack). | `historia/tenochtitlan/prueba-3d/` |
| **Docs** | Tabla de fuentes y dudas de Tenochtitlan, bugs de la noche, revisión del sonido de A y de Maitl, inventario de limpieza y bitácora. | `docs/historia/`, `docs/bugs-noche-B.md`, `docs/revision-*-por-B.md`, `docs/revision-maitl.md`, `docs/carriles/B.md` |

## Qué probar (en tu cel, unos 15 min)

1. **Página** (`historia/tenochtitlan/pagina/`): baja con el dedo por las 11 paradas.
   - Entre paradas vecinas la cámara se acerca a la siguiente (de la entrada al frente, vuela en video); si saltas
     varias, entra con disolvencia.
   - Toca una tarjeta: debe traerla a su lugar.
   - Las etiquetas con flecha no deben taparse entre sí.
2. **«Así creció»**: «Ver crecer» y las flechas. **Corte**: el deslizador recorre las 8 etapas. **Antes y ahora**: el
   deslizador entre la pintada y la foto.
3. **Reducir movimiento** (en el sistema del cel): todo debe entrar con disolvencia, sin vuelos ni paralaje.
4. **Modo clase** en la PC con el proyector (`?clase`): flechas o Re Pág/Av Pág, F para pantalla completa y B para
   negro.
5. **Ajustes** (`plantilla/interactivos/ajustes/`):
   - Cambia la letra grande y el alto contraste: se ve al momento.
   - «Preparar para proyector» y luego deshacer.
   - Cierra, recarga: debe recordarse.
   - «Restablecer todo».
6. **Boceto de hoja** (`historia/tenochtitlan/boceto-hoja.html`): elige papel y disposición; es para decidir el estilo,
   no es la página.
7. **3D en tu cel** con el ZIP `Descargas\amoxtli-docs\ciudad-3d.zip`, servido por http (no abre como archivo suelto).
   Anota los fps que marca `?medir`.

## Riesgos

- **Peso en el repo público:** la rama agrega ahora **11.3 MB** (antes 129 MB). Qué salió: «Qué salió del repo», abajo.
- **Imágenes pintadas con IA:** las 12 imágenes pintadas de la página salieron de la maqueta con Higgsfield.
  `revisar-pintada.py` ayuda a comparar, pero no es juez: la revisión final es de ojo.
- **No medido en un cel real:**
  - que el video del vuelo arranque solo al deslizar en iPhone y Android;
  - la carga con datos móviles;
  - el 3D (en la PC: 180 fps, y 38 fps en la emulación de cel sin tarjeta).
- **Vuelos de maqueta entre pintadas:** donde las dos paradas están pintadas, el vuelo se cambia por un acercamiento
  con relieve 2.5D. Un vuelo pintado de verdad costaría créditos.
- **La maqueta cambió después de las pintadas:**
  - Lo que cambió: retícula deformada en las orillas, chinampas al poniente y al norte, adoratorios en el recinto, pueblos
    de la orilla y la orilla poniente movida.
  - Las 12 imágenes pintadas de la página son de la maqueta anterior. Se pintan de nuevo después de que A dé su segunda
    revisión y se ponga la etiqueta.
- **Pendientes de fuente:**
  - los templos con nombre del recinto (Tezcatlipoca, Coateocalli, Cihuacóatl), hasta encontrar fuente abierta;
  - la cita de Calnek 1972 para la retícula deformada, que no se verificó aquí;
  - las medidas que siguen marcadas «supuesto» en `datos.json → medidas_sin_fuente`.
- **Ajustes:**
  - `kit/ajustes.js` es de A y aquí es copia idéntica. Si A lo cambia otra vez, la pantalla lo sigue por nombres
    (`revisar:ajustes` lo cuida).
  - Arreglé 16 avisos de tipos en `kit/ajustes-pantalla.js` (anotaciones JSDoc, sin cambiar lo que hace), para que pase
    `npm run tipos` de la CI.
- **Conflictos con C:** si C fusiona antes, hay que volver a mezclar `main` y correr `npm run armar:revisar`. Archivos
  que podríamos tocar los dos:
  - `docs/carriles/*`;
  - `.gitignore`;
  - `docs/inventario-limpieza.md`.
- **Archivos viejos solo en el disco de B** (fuera del índice; no los borré, falta tu OK):
  - `pagina/relieve.js` y los mapas de profundidad viejos;
  - los mosaicos viejos de `prueba-3d/ciudad/`.

## Qué salió del repo (decisión de Gato, 19 dic)

| Qué | Archivos | MB | Commit |
|---|---|---|---|
| `referencias/` (las vistas de la maqueta para pintar) | 329 | 83.2 | `a3aa685` |
| Capturas de la suite de la página (`docs/historia/capturas/`) | 127 | 15.4 | `eabbd78` |
| 40 vuelos de maqueta (`pagina/vuelos/<parada>-ida/vuelta-960/1280.mp4`) que ya no se ven | 40 | 15.2 | `eabbd78` |
| Prueba 3D vieja (`index.html`, `prueba-3d.js`, `recinto.glb`, `edificios.webp`, `suelo.webp`, `*-falta.png`) | 7 | 1.5 | `eabbd78` |
| `zona-prueba/` | 13 | 1.5 | `eabbd78` |
| Foto original del Zócalo (`pagina/fuentes/originales/`) | 1 | 1.1 | `eabbd78` |

- **Dónde quedan:** en el disco de B, en el historial de la rama y en `.gitignore`, así que no vuelven a entrar.
- **Respaldo:** entero y verificado archivo por archivo con SHA-256, en `Descargas\amoxtli-docs\respaldo-referencias\`:
  - `referencias/`: 329 archivos, 83 222 715 bytes;
  - lo demás, en `otros\` con la misma ruta del repo: 188 archivos, 34 668 445 bytes.
- **Cómo se rehacen:** los vuelos de maqueta, con `pagina/fuentes/construir.mjs` si una vista vuelve a «maqueta»; la
  prueba 3D vieja, con la receta de `prueba-3d/LEEME.md`.
- **La suite de la página** ya no pide los vuelos de maqueta. Solo pide los videos de los tramos donde la página vuela:
  hoy, el vuelo pintado de la entrada al frente. Las capturas las sigue escribiendo, pero fuera del índice.
- **`revision/` (1.7 MB)** se quedó hasta la revisión de A y sale en el PR nuevo (`c08e1d9`).
- **Imágenes de maqueta de las 12 vistas pintadas (1 MB):** se quedan, como respaldo por si se rechaza una pintada.

**Peso final:** la rama agrega **11.3 MB en 174 archivos** (antes 129 MB):

| Qué | MB |
|---|---|
| La página (imágenes, relieves, etapas, corte, foto y los 4 videos del vuelo pintado) | 8.3 |
| `revision/` | 1.7 |
| Código, datos y docs | 1.3 |

Con el PR nuevo, que saca `revision/`, quedan **9.6 MB**.

## Pruebas corridas (19 dic, después de mezclar `main`)

Lo mismo que corre la CI, en node: `armar:revisar` (todo al día), `revisar:duenos`, `revisar:sonido` (520 revisiones),
`revisar:ajustes` (33), `tipos` y `lint`. Todo limpio.

| Suite (Chrome, con el semáforo) | Resultado |
|---|---|
| `probar-ajustes-pantalla.mjs` | sin fallas ni errores en consola; «Preparar para proyector» quita la mano |
| `probar-pagina.mjs` (360, 390, 412 con toques; 1280 y 1920 con mouse; modo clase y «reducir movimiento») | **TODO BIEN**, 240 revisiones (13:18) |
| `probar-ciudad.mjs` (3D) | sin errores en las tres pasadas; ver la tabla de abajo |

| Pasada del 3D | fps (media / 1 % más lento) | Triángulos visibles (máximo) | Llamadas de dibujo (máximo) | Descargado |
|---|---|---|---|---|
| PC, calidad alta | 180 / 172 | 169 k | 16 | 9.2 MB |
| Tamaño de cel, Lite | 179 / 175 | 106 k | 14 | 8.5 MB |
| Cel Lite sin tarjeta | 39 / 26 | 114 k | 14 | 8.5 MB |

**El arrastre con el dedo fallaba a veces, y ya no** (`5fe35af`). En 3 de 5 corridas, un solo arrastre saltaba
varias paradas: la prueba mandaba los movimientos tan rápido como respondía Chrome, así que la velocidad al soltar
dependía de qué tan ocupada estaba la PC. Ahora el dedo simulado lleva ritmo (16 ms entre movimientos) y se queda quieto
120 ms antes de soltar.

**Prueba final (19 dic, 23:26), en una copia limpia de la rama** (`git worktree`, como la vería la CI): sin
`referencias/`, sin capturas en el índice y sin los vuelos de maqueta. Dos corridas seguidas: **TODO BIEN, 240
revisiones cada una**.

- La suite pide solo los videos del tramo donde la página vuela (el vuelo pintado; el mayor pesa 560 KB en cel).
- Sin `referencias/`, compara la posición de las etiquetas con `viaje.json`.

**Después de mezclar el PR #76 de C** (`133f5ca`), las revisiones de la CI en node quedaron así:

| Revisión | Resultado |
|---|---|
| `armar:revisar` | limpio |
| `revisar:sonido` | limpio (1 336 revisiones) |
| `revisar:ajustes` | limpio (33) |
| `lint` | limpio |
| `revisar:duenos` | **falla en `main`**: `termometro/termometro.js:1024`, de C |
| `tipos` | **falla en `main`**: `kit/gestos.js:195` |

Los archivos de las dos fallas son idénticos a los de `main`: no son de esta rama y ya fallan en `main`. Hay que
pedírselo a C (y a A, por el kit).
