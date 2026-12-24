# Tlahcuilo · registro de cambios

Una fila por cambio en la forma de uso (`kit/tlahcuilo.js` → `crearTlahcuilo` y `niveles.json`). Lo más nuevo arriba. La versión
vive en `kit/versiones.js` y la puerta la da como `VERSION`; `npm run revisar:versiones` falla si no coincide con la primera fila.
Las versiones empezaron a contarse el 23 dic 2026: las filas de antes se reconstruyeron del historial. **Mayor:** una pieza que ya
lo usa tiene que revisarse. **Menor:** crece y nada se rompe. Ejemplo mínimo: `plantilla/interactivos/tlahcuilo/`.

| Fecha | Versión | Cambio | Qué hace una pieza que ya lo usaba |
|---|---|---|---|
| 23 dic 2026 | 1.2.0 | Opciones `sol` (sombra en la mesa) y `calca` (lo que no lleva tinta de pantalla); `T.pintorDe`, `T.tintaAjustes`; la tinta de deluxe se elige con una letra (`TINTA_DELUXE` en `kit/tinta.js`); «deluxe» se recuerda en Ajustes; el cambio de nivel ya no espera a que la página dibuje | Nada. Sin `sol` no hay sombra |
| 21 dic 2026 | 1.1.0 | Nivel `deluxe` con tinta en pantalla y cono de luz (`luz` en el manifiesto, `T.luz`); subida y bajada solas; la página dibuja con `T.dibujar(escena, camara)` | Cambiar `renderer.render` por `T.dibujar`. Sin `deluxe` en el manifiesto, igual que antes |
| 21 dic 2026 | 1.0.0 | Primera versión: esqueleto desde el manifiesto, niveles ligera y alta, `T.empezar`, `T.cuadro`, `T.poner`, `T.elegir` | — |
