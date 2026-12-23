# Separación más rápida

Rama `piezas/separacion-rapida`. Meta en ligera: abrir en menos de 5 s y al menos 30 cuadros por segundo al girar, con las mismas
interacciones.

## Causa (23 dic, medida antes de cambiar nada)

Chrome sin tarjeta gráfica, CPU frenada 6 veces, 3G simulada, cel de 390 × 844. Es la misma prueba de `medir-arranque.mjs`.

### Dónde se van los segundos al abrir
| Tramo | Tiempo | Por qué |
|---|---|---|
| Red | hasta 5.1 s de 6.6 en la corrida con detalle | 686 KB a la vez: código 316, mesa 226, portada 69, letra 30, lo demás 45. El código llega al último y sin él no empieza nada |
| Etiquetas de los frascos | 0.48 s | `rotuloTextura` escribe «Sal» y «Arena» en un lienzo y se queda esperando a la tarjeta gráfica |
| Un cuadro que no sirve | 0.15 s, y es la causa del renglón anterior | la página dibuja los modelos sin acomodar antes de estar lista; ahí se compilan los materiales y la tarjeta queda ocupada |
| Lo demás del código | 0.8 s | leer el paquete, crear el 3D, armar la mesa y encuadrar |

En la red va también el mechero (física del calor, flama), que no se usa hasta que llega la segunda etapa.

### Dónde se van los cuadros al girar
- El tope lo pone el dibujo, no el código: de cada cuadro, casi la mitad es espera a la tarjeta gráfica.
- Un cuadro completo tarda cerca de 30 ms; antes de los niveles tardaba cerca de 23. Hay menos triángulos (95 mil contra 125 mil), pero
  cada pixel cuesta más: el material nuevo revisa en cada pixel la trama del cambio de nivel, aunque no haya ningún cambio, y pinta el
  cromo en ocho bandas. Quitar la trama ahorra cerca de 4 ms. La medida brinca varios milisegundos; sirve para ordenar, no para sumar.
- La mitad del tiempo se va en los triángulos aunque no pinten nada. El mechero solo es más de un tercio, y de él la manguera: 9 mil, que se
  dibujan dos veces por el contorno.
- En cada cuadro la página reescribe los textos de la barra aunque no hayan cambiado, y el navegador rehace el acomodo.

### Los dos defectos de deluxe
Los dos salen de `kit/tinta.js`:
- **Puntos tenues.** La línea se busca comparando la profundidad a la misma distancia hacia un lado y hacia el otro. La distancia no es
  un número entero de pixeles: cuando cae justo a la mitad, un lado se redondea hacia arriba y el otro hacia abajo. En un plano visto de
  canto esa diferencia parece un borde y sale un punto suelto.
- **Arena rosada.** La escena se dibuja en una textura que mezcla en luz lineal; el lienzo normal mezcla en color de pantalla. Lo
  translúcido queda más claro y la arena pierde lo ocre.
