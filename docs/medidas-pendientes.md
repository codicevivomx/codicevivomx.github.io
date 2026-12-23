# Medidas pendientes

Piezas cuyo rendimiento **no se ha medido** (durante la construcción relámpago no se miden cuadros por segundo,
arranque ni procesador frenado). D las corre en una sola ronda, con la PC libre: primero ligera.

| Carril | Página | Nivel | Qué medir | Tope |
|---|---|---|---|---|
| B | `plantilla/interactivos/unidad-lo-vivo-de-cerca/` (segunda vuelta, 23 dic) | no tiene niveles: es una página sin 3D | Arranque hasta poder tocar «Seguir»; al abrir el paso 2, arranque del microscopio dentro del marco (`microscopio-demo/?incognita=1&muestra=charco&guia=enfocar`) a 360 × 640 | Página: **verificar** (no encontré tope escrito para una página sin 3D). Microscopio en el marco: el mismo tope que tenga suelto (es de A) |
| B | `plantilla/interactivos/sub-celula-vegetal/c/?unidad=lo-vivo-de-cerca` | ligera | Cuadros por segundo en el peor caso (`__sub.peorCaso(true)`, procesador ×6). Cambió el alto de la escena en pantallas de menos de 640 px de alto y el orden de capas de la guía | 30 cuadros por segundo o más |
| B | `plantilla/interactivos/sub-paramecio/` | ligera | Lo mismo. Cambió dónde se dibuja la etiqueta del ocular y las tiras de papel usadas | 30 cuadros por segundo o más |

Para medir célula y paramecio basta correr sus suites **sin** `SIN_MEDIR=1` (`sub-celula-vegetal/pruebas/probar-sub-celula.mjs`,
`sub-paramecio/pruebas/probar-paramecio.mjs`): el bloque de «ligera con CPU ×6» es la medición.

## Lo que sí se revisó sin medir (23 dic, segunda vuelta de la unidad)

- Triángulos, llamadas de dibujo y texturas: **sin cambio**. Esta vuelta no toca modelos, capas ni imágenes.
- Peso propio de la página de la unidad: 48 KB de HTML, CSS y JS sin comprimir (`unidad.js` 27 KB, `unidad.css` 10 KB,
  `datos.js` 8 KB, `index.html` 3 KB) más una foto propia de 127 KB (`fotos/mejilla-rosa.webp`). Las otras fotos y el
  microscopio se descargan solo al abrir su paso.
