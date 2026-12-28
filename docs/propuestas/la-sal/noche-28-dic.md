# La sal · noche del 28 dic

Para A y D. Todo está en `piezas/la-sal`; el kit no se tocó.

## Qué cambió
- **`probar-ollin`:** la sal ya está en la lista. Falta la mirada de A. Dos números pasaron del código a los datos, con el mismo valor.
- **Mano azul:** la pieza la pide (`"modelo": "personaje"`). Con el arreglo de D dejó de tapar el vaso, pero el mango corría a lo largo de los dedos y los atravesaba. La pieza ahora da hacia dónde aprietan las yemas (`AZUL`, en `propio.js`).
- **360 en ligera:** se dibuja a dos puntos por píxel. Si el equipo no puede, el kit baja solo hasta uno, como antes.
- **Etiqueta del frasco:** lo mismo que dice, a su lado y en letra grande. El modelo no cambió.
- **1280 × 720:** ya está en `jugar-la-sal.mjs`.

## Pedidos al kit (los decide Gato)
1. **Pellizco de la mano azul.** `cv_pellizcar` no trae eje en `personaje.glb`: `orientarEje` no lo puede girar y cae en `orientarDesde`, que solo sabe de la muñeca. Con el eje, cualquier pieza podría decir por dónde corre lo que toma. Mientras, la sal usa la postura `lapiz`, que sí lo trae.
2. **Nitidez de ligera en celular.** `PARAMETROS.ligera.dpr = 1` deja en picos lo impreso en cualquier pieza del molde. La sal lo sube a 2 en pantallas angostas; debería decidirlo `kit/calidad.js`.

## Cómo se buscó el giro
Sin Chrome, sobre la malla de la mano: miles de giros, y se quedan los que no atraviesan un dedo, dejan ver el pellizco, sacan el brazo de abajo y no tapan el vaso a 360, 433 y 1280. Se comprueba en la página con `captura-mano.mjs`.
