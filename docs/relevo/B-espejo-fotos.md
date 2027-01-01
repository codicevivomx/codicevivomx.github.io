# Fotos en el ocular: dónde se repiten y cuánto se recorren (31 dic 2026)

Medido con el tamaño de cada foto (`info.json` × `um`) y visto en el microscopio a 433. «Recorrido»: µm que se mueve el carro a cada lado (horizontal, vertical) sin que salga el espejo. Campo: 4× = 4500 µm, 10× = 1800, 40× = 450, 100× = 180.

| Laminilla | Aumento | Foto (µm) | ¿Se repite? | Recorrido a cada lado |
|---|---|---|---|---|
| Cebolla | 4× | sin foto | no | quedan Dibujo y Realista |
| Cebolla | 10× | 2690 × 2690 | no | 440, 440 |
| Cebolla | 40× | 1224 × 690 | no | 385, 118 |
| Cebolla | 100× | 490 × 276 | no | 152, 46 |
| Hoja | 4× | 1657 × 1207 | **sí, desde la entrada** | nada |
| Hoja | 10× | 1657 × 1207 | **sí, desde la entrada** | nada |
| Hoja | 40× | 1657 × 1207 (antes 341 × 288) | no, arreglada | 600, 375 |
| Hoja | 100× | 341 × 288 | no, con tope nuevo | 78, 52 |
| Maguey | 4× | 4272 × 2849 | **sí, desde la entrada** | nada |
| Maguey | 10× | 1219 × 650 | **sí, desde la entrada** | nada |
| Maguey | 40× | 1219 × 650 (antes 302 × 302) | no, arreglada | 382, 98 |
| Maguey | 100× | 302 × 302 | no, con tope nuevo | 60, 60 |
| Sangre | 4× | 3068 × 1730 | **sí, desde la entrada** | nada |
| Sangre | 10× | 1240 × 699 | **sí, desde la entrada** | nada |
| Sangre | 40× | 620 × 350 | **sí, arriba y abajo** | nada (faltan 50 a cada lado) |
| Sangre | 100× | 307 × 173 | **sí, arriba y abajo** | nada (faltan 4 a cada lado) |
| Raíz | todos | 414 × 399 | no | 200, 195: su límite de siempre; alrededor hay vidrio, como en el corte real |
| Diatomeas | todos | 582 × 582 | no | 260, 260: su límite de siempre; a 40×, después de 66 se pasa la orilla de la foto y queda vidrio vacío, con una raya muy tenue |

Morada, mejilla, charco y yogur no tienen foto en el ocular.

## Para A
- El dato está en `celulas.js`: `MUESTRAS[id].foto.porFov[campo].tope = [x, y]` y `entrada = [x, y]`, en µm. `demo.js` ya los lee (`topeFoto`, `acomodarFoto`); no lo toqué.
- Si no hay `tope`, esa foto no da para recorrerse: hoy el carro sigue con el límite del dibujo y se ve el espejo.

## Propuesta, sin aplicar (espera el sí de Gato)
Lo mismo que en la cebolla, con fotos que ya están:
- Sangre: la de 10× pasa a 40× (`tope` [392, 122]) y la de 40× pasa a 100× ([217, 82]). A 4× y 10×, `null`.
- Maguey: la de 4× pasa a 10× ([1233, 521]). A 4×, `null`.
- Hoja: a 4× y 10×, `null`. Se pierden `burbuja-foto-10` y `orilla-foto-10` de `comodidad.json`.
