# Tlamatini · registro de cambios

Una fila por cambio de la forma de uso (`crearTlamatini` en `kit/guiame.js`, `kit/tlamatini.css` y `kit/por-que.js`). Lo más nuevo arriba.
La versión es `VERSION` en `kit/guiame.js` (también `T.version`). Sube el primer número si algo de antes deja de servir; el segundo, si
se agrega; el tercero, si solo se arregla.

| Fecha | Versión | Cambio | ¿Hay que tocar las páginas? |
|---|---|---|---|
| 23 dic 2026 | 1.2.0 | Nuevo, pedido por B: predicciones que se repiten, fuera de Guíame (`"repetible": true` en los datos y `T.repetir(id, { en })`), y `"como": "<id>"` para no escribir dos veces las mismas opciones. En «¿Por qué?», 13 textos cambian solo cuándo salen | No. Todo lo nuevo es opcional |
| 23 dic 2026 | 1.1.0 | Nuevo, pedido por B: `recordar` (la predicción y su resultado siguen al recargar), `T.resultado(id)` y `T.prediccion(id)` (leer sin guardar), `T.olvidar()`, `T.version`. Hoja propia `kit/tlamatini.css` para páginas sin `demo.css`. «¿Por qué?» se puede usar fuera de `.zona-conocer`; su clase pasó de `.porque` a `.cv-porque` antes de que alguna pieza lo conectara | No. Todo lo nuevo es opcional |
| 23 dic 2026 | 1.0.0 | «¿Por qué?» (`kit/por-que.js`): botón con tres escalones ([por-que.md](por-que.md)) | No |
| 21 dic 2026 | 1.0.0 | Primera versión: misterio, predicción y comparación dentro de Guíame ([amatl-tlamatini.md](amatl-tlamatini.md)) | — |
