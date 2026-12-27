# Yollotl · registro de cambios

Lo más nuevo arriba. La versión vive en `kit/yollotl.js` hasta conectarlo (etapa 2); después, en `kit/versiones.js` con las demás. `npm run revisar:versiones` falla si no coincide con la primera fila.

| Fecha | Versión | Cambio | Qué hace una pieza que ya lo usaba |
|---|---|---|---|
| 27 dic 2026 | 0.1.0 | **A prueba en el molde,** solo con `?yollotl` (`kit/yollotl-molde.js`). No cambia `kit/yollotl.js` | Nada: sin `?yollotl` no se baja |
| 26 dic 2026 | 0.1.0 | Etapa 1, **sin conectar.** Probada en Chrome con la probeta (26 dic, en la nube). En la pieza, `crearYollotl`: tapada no dibuja, sus relojes se detienen y siguen donde iban, y suelta todo al cerrar. En la página, `crearPuesto`: nunca dos piezas vivas. Usa los límites de D (`kit/arranque.js`) y el aviso de cierre de B, D y F (`kit/cierre.js`) | Nada: ninguna lo usa |
