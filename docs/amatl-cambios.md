# Amatl · registro de cambios

Una fila por cambio de la forma de uso (`crearCuaderno` en `kit/cuaderno.js` y `kit/cuaderno.css`) o de lo que queda guardado. Lo más
nuevo arriba. La versión es `VERSION` en `kit/cuaderno.js` (también `C.version`). Sube el primer número si algo de antes deja de
servir; el segundo, si se agrega; el tercero, si solo se arregla.

| Fecha | Versión | Cambio | ¿Hay que tocar las páginas? | ¿Cambia lo guardado? |
|---|---|---|---|---|
| 28 dic 2026 | 1.6.0 | Encargo de Gato: donde la página usa «Ojos y manos» (`[data-om]`), la hoja se viste como Menú y Ajustes, sube desde la mesa y regresa a ella. Cambia cómo se ve, no lo que hace. En las demás páginas queda igual. La hoja de la red (`cuaderno-red.js`) todavía no se viste | No. Se vuelve a armar la pieza | No |
| 25 dic 2026 | 1.5.0 | Nuevo, encargo de Gato: tipo de página `palabras` («Con mis palabras»), lo que el alumno explica en `kit/escribe.js`. «Terminar clase» también lo borra | No | No: solo se agrega un tipo |
| 25 dic 2026 | 1.4.0 | Nuevo, pedido 35 de B (lo vio Gato en «Entrar a la célula»): `centro: [x, y]` y `lado` en `guardar` y `hallazgo` recortan la foto en cuadro alrededor de lo que se mira, sin franjas blancas. **Sin ver en Chrome** | No. Una pieza con lienzo ancho puede quitar su recorte y mandar el centro. No ponerlo en reglas, tablas ni dibujos | No |
| 23 dic 2026 | 1.3.0 | Interfaz 1.0: cambia cómo se ve, no cómo funciona. El tono claro u oscuro lo dice la página (`data-tema`), ya no el reloj del aparato. Nuevo, pedido por B: `C.red({ seres, flechas })`, hoja para dibujar quién se come a quién (`kit/cuaderno-red.js`, se carga al pedirla), y su tipo de página `red`. `hallazgo` copia la imagen en el momento en que se le pide: con un lienzo 3D salía en blanco | No. Los nombres `--am-*` siguen; ahora toman su valor de la interfaz | Solo lo nuevo: páginas de tipo `red` |
| 23 dic 2026 | 1.2.0 | Nuevo, pedido por B: tipo de página `clasificacion` («Clasificación»), para lo que guarda Clasifica | No. Clasifica puede cambiar `tipo: "dibujo"` por `tipo: "clasificacion"` | No: las páginas que ya guardó como «Dibujo» siguen igual |
| 23 dic 2026 | 1.1.0 | `datos`: id, nombre y colección salen del archivo de la pieza. `C.faltan` y `C.version`. Colores en variables `--am-*`, neutros, sin crema ni café (la paleta final la da F). «Terminar clase» también borra lo que recuerda Tlamatini y avisa con el evento `cv-amatl-vacio` | No: `pieza`, `nombre` y `coleccion` en la llamada siguen sirviendo | No |
| 23 dic 2026 | 1.0.0 | Las páginas viejas del paramecio conservan latidos y vacuolas | No | No |
| 21 dic 2026 | 1.0.0 | Primera versión: dibujo, foto, medición, hallazgo, colección, imprimir y «Terminar clase» ([amatl-tlamatini.md](amatl-tlamatini.md)) | — | — |
