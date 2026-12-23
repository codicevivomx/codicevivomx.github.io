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

## Qué se cambió

| Causa | Cambio |
|---|---|
| Red | El modelo se pide cuando ya bajó el código de la página y baja mientras el código se prepara. El código del mechero se pide en la segunda etapa. Portada: 70 a 55 KB. Modelo de la mesa: 226 a 177 KB |
| Cuadro inútil y etiquetas | No se dibuja hasta que la mesa está lista. Las etiquetas se escriben al empezar |
| Triángulos | 95 mil a 48 mil por cuadro, contornos incluidos. El agua y las cifras no cambian |
| Costo por pixel | En ligera ya no se revisa la trama del cambio de nivel |
| Llamadas de dibujo | 135 a 107: frascos, bote, tarja y piseta van juntos |
| Tirones al girar | El mechero se arma y la vista se revisa solo con el dedo levantado. La búsqueda bajo el dedo mide una vez por cuadro |
| Defectos de deluxe | `tinta-deluxe.js`, también en el mechero. La arena sale ocre y ya no hay puntos sueltos |
| Texto de abajo | Fondo de papel y tinta más oscura |

## Antes y después

Los dos códigos se midieron en la misma tanda, con la misma simulación. Mediana; entre paréntesis, la peor y la mejor corrida.

| Nivel y medida | Antes | Después |
|---|---|---|
| Ligera, abrir | 5.16 s (6.07 a 5.11; 5 corridas) | **4.70 s** (4.77 a 4.68; 10 corridas) |
| Ligera, girar | 22 cps (16 a 24) | **30 cps** (23 a 35) |
| Ligera, abrir con HTTP/2 | 4.94 s | 4.65 s |
| Media, abrir y girar | 5.30 s · 8 cps | 4.89 s · 11 cps |
| Alta automática, abrir y girar | 5.35 s · 7 cps | 4.89 s · 8 cps |
| Alta elegida, prepararse y girar | 2.3 s · 12 cps | 1.7 s · 11 cps (una corrida) |
| Deluxe elegido, prepararse y girar | 4.8 s · 2 cps | 2.4 s · 4 cps (una corrida) |

- **La meta de 30 cuadros queda justa.** La mitad de las corridas baja un poco de 30. La PC tenía otros programas abiertos.
- **Dos reglas de medir.** La tabla manda los `.glb` comprimidos, como lo hace GitHub Pages (revisado en el sitio publicado). El medidor del
  taller los manda enteros: con él, separación pasa de 5.57 a 5.23 s y sigue fuera de los 5 s. El pedido 10 a A corrige el medidor.
- **Alta y deluxe** son para equipos con tarjeta gráfica; aquí se midieron sin ella. Alta y media abren en ligera y suben después.
- El «listo» ahora sale antes del primer cuadro. Contado hasta que se ve la mesa: 6.0 a 6.7 s antes, 5.3 s después (la medida se tomó
  a mitad del trabajo, antes del último recorte de triángulos).

## La tela al rojo: qué tiene fuente y qué no

Los números viven en `mechero/quemador.js` (`TELA_*`). No se le muestran al alumno.

| Dato | En la página | Qué se encontró |
|---|---|---|
| Que un metal brilla desde cierta temperatura | se empieza a ver cerca de 525 °C | **Con fuente.** Punto de Draper: 525 °C ([Draper point](https://en.wikipedia.org/wiki/Draper_point)) |
| Color a 800 °C | rojo cereza opaco | **Con fuente.** Rojo cereza opaco a 800 °C (Stirling); rojo oscuro de 705 a 814 °C y cereza desde 815 (Chapman) ([Red heat](https://en.wikipedia.org/wiki/Red_heat)). Los nombres varían de una tabla a otra |
| Dónde brilla más | el centro, sobre la punta del cono azul | **Con fuente para un alambre**, no para la tela: «brilla más en la región más caliente», que es la punta del cono interior ([Flinn, publicación 10051](https://www.flinnsci.com/api/library/Download/8da5921ef5fd46c890be345ff2c06292)) |
| Que la flama azul da para eso | sí; la amarilla no llega al rojo | **Con fuente.** Hasta 1500 °C en la punta del cono azul y la amarilla «es una flama más fría» (Flinn); un termopar no pasó de 1400 °C ([Vernier](https://www.vernier.com/til/1303)) |
| Máxima de 800 °C en la tela | `TELA_MAX` | **Sin fuente directa.** Es compatible con lo anterior. Sigue en «verificar» |
| Tarda 9 s en subir y 6 s en bajar | `TELA_SUBE`, `TELA_BAJA` | **Sin fuente.** Nadie publica el tiempo. Se mide con cronómetro en el laboratorio |
| Mancha roja de 3.4 cm de radio | `TELA_RADIO` | **Sin fuente.** Se mide con regla y una foto |

**Para que Gato decida:** los datos del soporte y del tripié dicen «El hierro caliente no cambia de color» y «calientes se ven igual que
fríos». Vale para el hierro que todavía quema pero ya no brilla. Junto a una tela al rojo puede leerse como contradicción. Propuesta:
«Aunque ya no se vea roja, la tela sigue quemando». No se cambió ningún texto.

## Quién usa cada modelo suelto (23 dic)

Se buscó en todas las ramas, locales y de GitHub, y en los cambios sin guardar de la página de F. **No se borró nada.** «Copia» es el
archivo que está dentro de `plantilla/interactivos/<página>/`; el original está en `plantilla/modelos/<id>/`.

| Modelo | Páginas que lo cargan hoy | ¿La copia de `separacion/` hace falta? |
|---|---|---|
| `mechero.glb` | termómetro (su copia); la página de F (la copia de `mechero/`; en lo que F tiene sin guardar ya es `modelos/mechero/mechero-ligera.glb`) | no |
| `balanza.glb` | balanza, dinamómetro (su copia), la página de F (la copia de `balanza/`) | no |
| `probeta.glb` | probeta, la página de F (la copia de `probeta/`); el original también entra a los paquetes de separación | no |
| `soporte.glb` | dinamómetro, termómetro y prensa (sus copias) | no |
| `vaso.glb` | probeta, termómetro y prensa (sus copias); el original, en la prueba de líquidos del kit | no |
| `capsula.glb`, `pinzas.glb` | mechero (sus copias) | no |
| `agitador.glb`, `embudo.glb`, `tripie.glb` | ninguna | no |

- Las diez copias de `interactivos/separacion/` ya no las pide su página, que carga los paquetes `mesa-*.glb` y `fuego/fuego-*.glb`. En las
  ramas donde esto no se ha integrado, separación sí las pide: no se pueden quitar hasta que todas lo tengan.
- Si se quitan, hay que tocar también `copiar-a-la-pagina.mjs`, que las copia y las revisa.
- Los originales de `plantilla/modelos/` se quedan todos: `revisar-piezas.mjs` compara contra ellos los modelos por nivel.

## Mesa aprobada (Gato, 23 dic)

Resina oscura mate, estructura metálica, pared blanca fría y piso gris claro (`docs/fidelidad/mesa-resina.webp`; receta en
`plantilla/modelos/mesa/fuentes/muestras.py`). Todavía no se pone en ninguna pieza.
