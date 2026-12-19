# PR de B · `historia/tenochtitlan` → `main`

Para Gato. Se fusiona **después de C**. Título sugerido: **«B · qué trae · 19 dic 2026»**. **El PR no está abierto**:
lo abres tú cuando lo pruebes.

- **Commits:** la rama trae 62 commits propios sobre `main` (`git log --oneline --no-merges origin/main..origin/historia/tenochtitlan`).
- **Mezcla:** ya tiene mezclado `main` con el PR #75 de A.
- **`kit/ajustes.js`:** es idéntico al de `main`.

## Qué trae

| Tema | Qué es | Dónde |
|---|---|---|
| **Página «Tenochtitlan, 1519»** | Viaje al deslizar con 11 paradas pintadas. La cámara vuela entre paradas (video de la maqueta). Luego: «Así creció el Templo Mayor» (8 etapas), corte del templo y «Antes y ahora» (foto del Zócalo CC BY-SA 2.0). Las etiquetas con flecha se calculan desde la maqueta. Tiene modo clase para proyector (`?clase`, flechas, F, B, Esc). Cada dato lleva su fuente con clave y página; lo que no tiene fuente se dice en pantalla. No usa el kit de instrumentos. | `historia/tenochtitlan/pagina/` (receta en su `LEEME.md`) |
| **Boceto de hoja** | Estilo «hoja de libro» para comparar, sin tocar la página. Usa tres paradas reales y botones para elegir disposición, papel (crema, amate, blanco), color de títulos y tamaño de proyector. | `historia/tenochtitlan/boceto-hoja.html` |
| **Pantalla de Ajustes** | Pantalla sobre el almacén `kit/ajustes.js` de A. Grupos Ver, Sonido y Laboratorio, más Avanzadas. Funciona en cel (pestañas), computadora y proyector. Incluye «Preparar para proyector» (con deshacer), «Restablecer todo», la tecla «,» para abrir y teclado o control de presentaciones. Guarda la ciudad, nunca la ubicación. Diseño en `docs/ajustes.md`; boceto viejo en `biblioteca/ajustes-boceto.html`. **Solo la usa su página de prueba**: ninguna pieza la abre todavía. | `kit/ajustes-pantalla.{js,css}`, `interactivos/ajustes/` |
| **Maqueta de Tenochtitlan** (experimental) | Script de Blender que arma la ciudad de 1519 desde `datos.json`, con 6.7 millones de caras y 305 objetos. Saca las vistas que se pintan (`color`, `guia`, `bordes`, profundidad) y la lista anti-IA por vista. Lo que no tiene fuente va en gris o marcado como supuesto. Pasó dos rondas de revisión de A. **Sin la etiqueta `maqueta-final-v3`** (la pone el coordinador). | `historia/tenochtitlan/maqueta.py`, `datos.json`, `fuentes/`, `referencias/`, `docs/maqueta-revision.md` |
| **Recorrido 3D por mosaicos** (experimental) | La ciudad entera en three.js, en tres niveles de detalle por distancia (cerca, medio, lejos). Se descarga lo que hace falta, con calidad Lite en el cel. **Los modelos no van en el repo**: se regeneran con la receta del `LEEME` (Blender + gltfpack). | `historia/tenochtitlan/prueba-3d/` |
| **Docs** | Tabla de fuentes y dudas de Tenochtitlan, bugs de la noche, revisión del sonido de A y de Maitl, inventario de limpieza y bitácora. | `docs/historia/`, `docs/bugs-noche-B.md`, `docs/revision-*-por-B.md`, `docs/revision-maitl.md`, `docs/carriles/B.md` |

## Qué probar (en tu cel, unos 15 min)

1. **Página** (`historia/tenochtitlan/pagina/`): baja con el dedo por las 11 paradas.
   - Entre paradas vecinas la cámara debe volar; si saltas varias, entra con disolvencia.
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

- **Peso en el repo público:** la rama agrega unos 129 MB.

  | Carpeta | MB |
  |---|---|
  | `referencias/` (las vistas para pintar: PNG grandes) | 83 |
  | `pagina/` (imágenes y 44 videos de vuelo) | 25 |
  | Capturas de las pruebas | 15 |

  - Las referencias son material de trabajo, no del sitio. Antes de fusionar conviene decidir si se quedan en el repo
    (regla «solo muestras») o salen a un lugar aparte.
  - No las quité: no tengo permiso de borrar.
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
- **Archivos que ya no se usan y no borré** (falta tu OK):
  - `pagina/relieve.js` y los mapas de profundidad viejos;
  - las capturas `1-llegada-*`, `2-recorrido-*` y `3-frente-*`;
  - los mosaicos viejos en la carpeta local `prueba-3d/ciudad/` (fuera del repo).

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

**Ojo: la suite de la página es sensible a una PC cargada.** Las dos primeras corridas (11:50 y 12:33) se hicieron con
juegos y Discord abiertos en la PC; el 3D de la PC bajó a 97 fps en la primera.

- **Primera corrida:** se cayó en el modo clase.
- **Segunda:** falló en 3 revisiones de tiempos, a 390 px y en PC:
  - con el dedo, un solo arrastre saltó dos paradas;
  - un acercamiento no se alcanzó a ver;
  - la revisión de la etiqueta.

La página no cambió desde el 17 dic ni carga nada del kit. La tercera, sola, pasó entera. Si la CI la marca en rojo,
primero repetirla.
