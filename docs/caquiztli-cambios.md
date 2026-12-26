# Caquiztli · registro de cambios

Una fila por cambio en la forma de uso (`kit/caquiztli.js` → `crearSonido`, `kit/sonidos/eventos.js`). Lo más nuevo arriba. La
versión vive en `kit/versiones.js` y la puerta la da como `VERSION`; `npm run revisar:versiones` falla si no coincide con la primera
fila. Las versiones empezaron a contarse el 23 dic 2026: las filas de antes se reconstruyeron del historial. **Mayor:** una pieza
que ya lo usa tiene que revisarse. **Menor:** crece y nada se rompe. Agregar eventos no cambia la versión.

| Fecha | Versión | Cambio | Qué hace una pieza que ya lo usaba |
|---|---|---|---|
| 25 dic 2026 | 2.1.0 | **Sin aprobar: Gato decide de oído.** Primero el objeto: el evento puede decir `objeto`, `contra` y `tamano_cm` (`kit/sonidos/objetos.js`, `kit/caquiztli-objetos.js`); «material · acción» queda de respaldo. Varias tomas sin repetir la misma dos veces seguidas; la fuerza cambia el brillo; el sonido empieza en su golpe; al verter, `S.seguir(…, { aire: () => cm })` sube la nota conforme se llena; una sola familia para la interfaz. Lo revisa `npm run revisar:objetos`. | Nada: solo la probeta dice su objeto. Para que su chorro suba de nota, pasar `aire` |
| 23 dic 2026 | 2.0.0 | El sonido obedece solo al volumen de Ajustes (decisión de Gato): con 0, silencio; con más, suena desde el primer toque en la página. Ya no hay botón de sonido; en su lugar el kit pone el de Ajustes, que abre con el volumen a la vista. `alternarSonido()` ya no alterna: cuenta como primer toque y dice si suena | Nada para seguir funcionando: si trae `#b-sonido`, queda oculto. Cuando su dueño la toque: cambiarlo por `<button id="b-ajustes" class="sonido-btn" type="button" hidden></button>` y quitar su código de prender y apagar |
| 18 dic 2026 | 1.1.0 | Continuos que siguen a un número: `S.seguir`, `deOllin`, `callar`; `paso` en `crearSonido` y revisión del sonido en cada paso de Guíame | Nada |
| 17 dic 2026 | 1.0.0 | Primera versión: la pieza dice qué pasó (`S.suena`, `S.mueve`) y el motor elige el sonido por «material · acción»; vetos por aparato | — |
