# Rojos de GitHub

## Corrida 53071508161 (31 dic, `bf38a8c4`)
20 trabajos en rojo, 52 fallas nuevas contra main. La lista al día, con dueño: `docs/para-main.md`. Gana sobre lo de abajo.

- **Ya en verde:** cuadro-vacio (D), demo-2 y paramecio-3.
- **Nuevo:** f-interfaz (F).

## Corrida 53056137594 (31 dic, `042108eb`)
21 trabajos en rojo, 67 fallas nuevas contra main.

- **Ya en verde:** minijuego y mechero-1.
- **cuadro-vacio (D), corregido después:** la prueba tomaba la carpeta de capturas como la de las piezas y abría páginas vacías.
- **Nuevos desde `5126c818`:** demo-2, micro-objetos, mechero-2, paramecio-3 y separacion-1.
- Varios trabajos no dejan detalle fuera de su registro, que pide entrar con cuenta.

## Corrida 52411884925 (28 dic, `5126c818`, el commit definitivo para A)
Comparada con la 52400929791, la de abajo. Lo que diga esta sección gana.

- **Ya en verde:** molde, ollin-pagina y demo-2.
- **Sigue en rojo por lo mismo:** armado y reglas (A), amatl (E), f-salon (F), micro-seis (A), dinamometro y balanza (C), maitl-intencion (A), unidad-3 y toque-firme (B), cuadro-vacio (D), prensa y separacion-2 (abajo). La falla de las gotas de celula-2 (B) ahora sale en celula-3: es la misma prueba en otra tanda.
- **minijuego (D): no quedó corregido.** Pasa de donde se cortaba y se corta más adelante: en uno de los pasos siguientes el juego no llega a abrirse (`__mini.vivos === 1`). Causa sin confirmar.
- **mechero-1: nuevo.** A 360 se consume el cerillo en «boca» y la práctica no sigue; y el alambre todavía chasquea en «compara». El código del mechero no cambió. De lo que usa del kit cambió `sonido.js`, con una parte que solo atiende los tornillos del microscopio. Esa máquina dio 19 cuadros por segundo contra 26 de la vez pasada, así que puede ser el tiempo. Sin confirmar.
- **Sin terminar cuando se escribió:** demo-1, demo-3 y micro-revolver.

Faltaban en la lista de abajo, porque esa corrida no había acabado:

| Trabajo | Qué falla | Causa | Dueño |
|---|---|---|---|
| prensa | A 360 y 390, la tarjeta de Guíame pasa de la mitad en «aparatos» | Sin confirmar | Quien lleve las prensas |
| separacion-2 | Con «alta» o «deluxe», la mesa se queda en ligera; a 360 × 640 las etapas no caben completas | Sin confirmar | Quien lleve separación |
| demo-1 | «Enfoca a 10×» no se cumple con el tornillo chico, y un sonido por paso | Sin confirmar | A |

## Corrida 52400929791 (28 dic, `c7c6402b`)

Es la primera corrida completa desde el 25 de diciembre. «Antes» compara con las dos últimas completas: `46ac36c6` (24 dic) y `82f4de24` (25 dic). Son de otras ramas: dicen si la prueba ya fallaba, no quién la rompió. Nada se cambió para que salga en verde, salvo lo mío.

| Trabajo | Qué falla | Causa | Dueño | ¿Antes? |
|---|---|---|---|---|
| armado, dueños, tipos y linter | `revisar:comodidad` y `revisar:reglas` | Ocho pasos sin conectar y cuatro tonos crema en `ojos.js`. Con la segunda unión quedan tres pasos y ningún tono crema | A | No existían |
| minijuego | `__pieza.mini` no existe | La página nueva del molde perdió su lugar. Eso se corrigió en `3d2154fb`; ahora se corta más adelante | D | No |
| molde | No encuentra la predicción | La prueba miraba el dato equivocado; en pantalla sí sale. Corregido en `b6751464` y `25c99581` | D | No |
| ollin-pagina | Se guarda `codice-manos` | Es el ajuste de la mano, nuevo desde el 27 dic. La prueba no lo conocía. Corregido en `3d2154fb` | D | No |
| amatl | `cuaderno.css` con un color fijo | Línea 68, desde `32426a03` (28 dic) | E | No |
| f-salon | 120,024 triángulos; el tope es 120,000 | El modelo ligero del microscopio pasó de 24,976 a 25,504 | F, con quien lleva el modelo | No |
| micro-seis | No sale la tarjeta del misterio | La práctica desde los ojos ya no la muestra al llegar (relevo de A, 27 dic). La prueba espera la de antes | A | No |
| demo-3 | Guía del maguey: «Qué buscar» ocupa 3 renglones; el tope es 2 | Sin confirmar | A | No |
| celula-2 | Caen 3 gotas y se juntan | Sin confirmar. Salió igual en los dos intentos | B | No |
| dinamometro | A 1920 se leen 3 de 4 nombres | Sin confirmar | C | No |
| balanza | A 360, la vista no baja en «altura» y la práctica no sigue | Sin confirmar. Maitl cambió el 28 dic (`dfc53937`), pero la prueba ya fallaba en otras partes el 25 | C, con A | Sí, en otros puntos |
| maitl-intencion | El dedo no mueve la llave ni el alambre del mechero | Sin confirmar. A ya lo tenía anotado el 27 dic | A, con quien lleve el mechero | Sí, en otros puntos |
| unidad-3 | Proyector: dos acentos en el misterio | La misma falla del 24 y del 25 | B | Sí, igual |
| cuadro-vacio | `__calidad` no existe en las diez piezas | La misma falla del 25 | D | Sí, igual |
| toque-firme | Clasifica: frenar fuera del botón, 5 de 6. No junta los 12 toques | Sin confirmar. En la corrida del 25 también salió en rojo | B | Sí |
