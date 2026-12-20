# PR de B · `historia/tenochtitlan` → `main`

Para Gato. Se fusiona **después de C**. Título sugerido: **«B · qué trae · 19 dic 2026»**. **El PR no está abierto**:
lo abres tú cuando lo pruebes.

- **Commits:** la rama trae 69 commits propios sobre `main` (`git log --oneline --no-merges origin/main..origin/historia/tenochtitlan`).
- **Mezcla:** ya tiene mezclado `main` con el PR #75 de A y el PR #76 de C (`133f5ca`, sin choques).
- **`kit/ajustes.js`:** es idéntico al de `main`.

## Qué trae

| Tema | Qué es | Dónde |
|---|---|---|
| **Página «Tenochtitlan, 1519»** | Viaje al deslizar con 11 paradas pintadas. Entre paradas vecinas, la cámara se acerca con relieve 2.5D; en un tramo hay vuelo pintado (video). Luego: «Así creció el Templo Mayor» (8 etapas), corte del templo y «Antes y ahora» (foto del Zócalo CC BY-SA 2.0). Las etiquetas con flecha se calculan desde la maqueta. Tiene modo clase para proyector (`?clase`, flechas, F, B, Esc). Cada dato lleva su fuente con clave y página; lo que no tiene fuente se dice en pantalla. No usa el kit de instrumentos. | `historia/tenochtitlan/pagina/` (receta en su `LEEME.md`) |
| **Boceto de hoja** | Estilo «hoja de libro» para comparar, sin tocar la página. Usa tres paradas reales y botones para elegir disposición, papel (crema, amate, blanco), color de títulos y tamaño de proyector. | `historia/tenochtitlan/boceto-hoja.html` |
| **Pantalla de Ajustes** | Pantalla sobre el almacén `kit/ajustes.js` de A. Grupos Ver, Sonido y Laboratorio, más Avanzadas. Funciona en cel (pestañas), computadora y proyector. Incluye «Preparar para proyector» (con deshacer), «Restablecer todo», la tecla «,» para abrir y teclado o control de presentaciones. Guarda la ciudad, nunca la ubicación. Diseño en `docs/ajustes.md`; boceto viejo en `biblioteca/ajustes-boceto.html`. **Solo la usa su página de prueba**: ninguna pieza la abre todavía. | `kit/ajustes-pantalla.{js,css}`, `interactivos/ajustes/` |
| **Maqueta de Tenochtitlan** (experimental) | Script de Blender que arma la ciudad de 1519 desde `datos.json`, con 6.7 millones de caras y 305 objetos. Saca las vistas que se pintan (`color`, `guia`, `bordes`, profundidad) y la lista anti-IA por vista. Lo que no tiene fuente va en gris o marcado como supuesto. Pasó dos rondas de revisión de A. **Sin la etiqueta `maqueta-final-v3`** (la pone el coordinador). | `historia/tenochtitlan/maqueta.py`, `datos.json`, `fuentes/`, `docs/maqueta-revision.md` (las vistas que saca, `referencias/`, ya no van en el repo) |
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
- **`revision/` (1.7 MB) se queda** hasta la segunda revisión de A, que ya está pedida. Después sale.
- **Imágenes de maqueta de las 12 vistas pintadas (1 MB):** se quedan, como respaldo por si se rechaza una pintada.

**Peso final:** la rama agrega **11.3 MB en 174 archivos** (antes 129 MB):

| Qué | MB |
|---|---|
| La página (imágenes, relieves, etapas, corte, foto y los 4 videos del vuelo pintado) | 8.3 |
| `revision/` | 1.7 |
| Código, datos y docs | 1.3 |

Cuando salga `revision/`, quedan **9.6 MB**.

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
