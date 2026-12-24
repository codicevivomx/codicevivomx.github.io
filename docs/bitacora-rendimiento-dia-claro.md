# Bitácora de rendimiento · vuelo de «Día claro»

Guía: [guia-rendimiento-3d.md](guia-rendimiento-3d.md). Cada renglón nace de una medida; también lo que falló. **Cuidado con la PC:** aquí se mide con una RTX 3060 Ti, que no trabaja por mosaicos como la del celular. Sirve para comparar una manera contra otra en imagen y en saltos; los milisegundos que mandan son los de `autopsia.html` en el celular de Gato.

## Cómo se mide
| Qué | Con qué |
|---|---|
| Milisegundos por parte, en el aparato | `T/dia-claro/autopsia.html`, botón «Medir» |
| Salto puro | `captura.mjs <carpeta> saltos:390:780:alta` |
| Agua a la vista | `captura.mjs <carpeta> agua:390:780:alta` |

- **Tope de la pantalla:** la autopsia no muestra los cuadros. Dibuja varios seguidos y le pide un píxel a la tarjeta, que no contesta hasta terminarlos. Repite tres veces, toma la de en medio y mide el cuadro completo tres veces por segundo del vuelo, para que el calor no parezca ganancia.
- **Salto puro, más estricto que en la guía:** la guía compara t − 0.0001 con t + 0.0001 cada 0.25 s. Una sombra que se rehace en 17.53 se le escapa. Aquí, en cada cuadro del vuelo, se dibuja el mismo instante con las listas y sombras del cuadro anterior y con las nuevas, sin mover la cámara. Además separa cuánto saltó por listas y cuánto por sombras.

## Etapa 0 · qué dice el código, antes de medir
Contado con los datos del vuelo, sin tarjeta de video:

- **Lo que entra y sale cada segundo.** Se confirma la guía: en el 17 entran 35,412 triángulos y salen 15,854. Pero no es el peor: en el 18 se mueven 57,160; en el 20, 60,237. Del 12 al 19 lo que más entra y sale son **hojas** (hasta 16,400 por segundo); del 20 al 22, casas y bardas; en el 23 entra la escalinata completa (17,400).
- **Las sombras se rehacen mucho más de lo que se ve.** En los 27 segundos, la zona más cercana se rehace 332 veces, unas 12 por segundo, y en 66 de ellas cambia de tamaño. Las otras tres: 99, 75 y 14. Cada cambio de tamaño cambia de golpe lo borroso de la orilla.
- **Hojas:** en el segundo 14 son 37,900 de 59,800 triángulos, y todas pasan por recorte y transparencia por muestra.

## Ciclos
