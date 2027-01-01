# Fotos en el ocular: qué se ve en cada aumento y cuánto se recorre (31 dic 2026)

Ninguna foto se repite en espejo. «Recorrido»: µm que se mueve el carro a cada lado (horizontal, vertical). Campo: 4× = 4500 µm, 10× = 1800, 40× = 450, 100× = 180.

| Laminilla | 4× | 10× | 40× | 100× |
|---|---|---|---|---|
| Cebolla | sin foto | 440, 440 | 385, 118 | 152, 46 |
| Hoja | sin foto | sin foto | 260, 100, contado desde (−160, 275) de la foto | 78, 52 |
| Maguey | sin foto | 1233, 521 (antes se veía a 4×) | 382, 98 (molde gris, aprobado por Gato) | 60, 60 |
| Sangre | sin foto | sin foto | 392, 122 (antes se veía a 10×) | 217, 82 (antes se veía a 40×) |
| Raíz | 200, 195 | 200, 195 | 200, 195 | 200, 195 |
| Diatomeas | sin foto | sin foto | 65, 65 | 200, 200 |

- **Sin foto:** quedan Dibujo y Realista. Morada, mejilla, charco y yogur no tienen foto en el ocular.
- **Raíz:** su límite de siempre; alrededor del corte hay vidrio, como en el real.
- **Diatomeas:** a 4× y 10× no se distingue ninguna: sin foto. A 40× y 100× el recorrido termina en 290 µm; la foto acaba en 290.5. Cada aumento entra donde está el grupo de la miniatura: al centro a 100×; a 40×, arriba del centro, porque más allá se vería la orilla.
- **Hoja a 40×:** el recorrido se queda en la franja nítida. `centro` dice qué punto de la foto queda bajo el campo con el carro en 0; `tope` y `entrada` se cuentan desde ahí. En `comodidad.json`, `en` sigue contado desde el centro de la foto: quien conecte esos puntos le resta `centro`.
- **Dónde está el dato:** `celulas.js`, `MUESTRAS[id].foto`: `porFov[campo].tope` y `entrada`; en diatomeas, `topes[campo]` y `entradas[campo]`. Siempre se lee con `fotoDe(m, campo)`.
- **La prueba:** `npm run revisar:encontrar` llama a la función que pinta la foto y cuenta las copias que caen en el campo, al entrar y en los topes, en todas las laminillas de `MUESTRAS`, también las nuevas y las que no están en el cajón. Corre en GitHub en cada push.

## Para A · falta el aviso (en `demo.js`, que es tuyo)
Cuando el alumno tiene puesto Foto y pasa a un objetivo sin foto, ya ve Realista, pero nada le dice por qué. Solo hay aviso si elige Foto desde el menú (`ponModoDeVer`): «Con este objetivo no hay foto: se ve Realista.», y no dice en qué aumento sí hay.
- **Qué hace falta:** un aviso corto al cambiar de objetivo o de laminilla con `ESTILO.foto` puesto y `fotoDe(...)` en `null`. Por ejemplo: «Aquí no hay foto. Gira a 40× o 100×.» El texto final es de E.
- **Qué aumentos decir:** los objetivos en que `fotoDe(MUESTRAS[id], campo)` no es `null`. Cebolla y maguey: 10×, 40× y 100×. Hoja, sangre y diatomeas: 40× y 100×.
- **El botón se queda en «Foto»:** al girar de 40× a 4×, la imagen ya es Realista, pero `o-estilo-txt` sigue diciendo «Foto» (visto en cebolla, sangre, maguey y hoja). Falta llamar a `ponerEstilo` cuando cambia el objetivo.
- **La nota de la foto anterior** se queda en pantalla sus 7 s aunque ya no haya foto (a 4× el maguey todavía dice «Molde en resina…»).
- Donde no hay foto en el campo vuelve a salir el botón «Foto real» (o «Foto a 10×»), con la foto aparte: así ya era en la cebolla.

## Para E
- El texto del maguey a 40× dice «células oclusivas verdes, con sus cloroplastos», y la foto es un molde sin color: Gato pidió que lo escribas tú.
- En hoja, los puntos `burbuja-foto-10` y `orilla-foto-10` pasaron a 40× (`burbuja-foto-40`, `orilla-foto-40`), con tus mismos textos.
- **Hoja, dos preguntas sin lugar:** `burbuja-foto-40` y `orilla-foto-40` quedaron fuera del nuevo recorrido. No se borraron ni cambió su texto: llevan `"fuera": "recorrido"` y la prueba no las cuenta. No hay que enseñarlas mientras lo lleven.
- **Diatomeas:** el `ve` de 10× habla del dibujo; en Foto ya no hay 10×.
