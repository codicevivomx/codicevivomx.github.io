# Dentro de la flama · minijuego de C (24 dic 2026)

Explica **una idea**: el fuego está en la pared del cono, no adentro. Dura menos de un minuto y no da puntos. No toca el mechero.

- **Probar:** `plantilla/interactivos/sub-flama/`. Esa página hace de práctica: de ahí se abre y ahí se regresa.
- **Usarlo en una pieza:** `conMinijuegos({ "dentro-de-la-flama": () => import("../sub-flama/flama.js") })` y su renglón en `minijuegos` (docs/minijuegos.md). `kit/minijuego.js` es de D, copiado igual de `integracion/ronda-4`.
- **No estorba a quien lo abre:** vive en su propia raíz (shadow), así que ni sus estilos ni sus nombres se mezclan. Al cerrarse suelta la tarjeta de video, el sonido y los avisos.

## Cómo va

1. Un cerillo sostenido con un alfiler, dentro de la flama, que no se prende. ¿Por qué?
2. El alumno entra: cruza la pared azul y adentro no hay fuego, solo gas que sube.
3. «¿Con más gas o con menos?» Con más, el cono crece y el cerillo sigue igual. Con menos, la punta baja hasta él y prende.
4. El porqué, en dos frases, y «Volver».

## Para que no se atore ni salte

- **Pasos:** la mirada avanza a zancadas según lo lejos que esté de cada pared, y son las mismas en todos los equipos. Antes, en un equipo lento, se acababan los pasos con el gas a tope y la imagen cambiaba de golpe.
- **Dos pasadas:** la luz del fuego y del gas, que es suave, se pinta a la mitad de los puntos; encima van nítidos el cerillo, el alfiler y el tubo. Donde hay una orilla cerca, cada punto toma más de sus vecinos que están a la misma distancia, y no queda halo. Sin tarjeta de video, el cuadro de adentro bajó de 71 a 27 ms; la imagen no cambia a la vista (diferencia media menor de 0.5 de 255).
- **Nitidez:** lo único que baja es cuántos puntos se pintan, y baja en unos cuadros, no de un brinco. El lienzo cambia de tamaño **antes** de pintar; hacerlo después dejaba un cuadro vacío.
- **Vidrio de los paneles:** el desenfoque de la interfaz costaba tanto como la flama. Si el equipo no alcanza, se quita (`data-nitido`) y los paneles quedan lisos.
- **Medido en la página, a 360 px y en la misma PC con otros programas corriendo (24 dic 2026):** con tarjeta de video, 60 cuadros por segundo o más. Sin tarjeta, por dentro, pasó de 19 a entre 25 y 35.
- **Portada:** `portada.webp` (celular) y `portada-ancha.webp` (PC) son capturas de la misma flama, ligeras, para que la página no abra con el dibujo en vivo.

## Fuentes

| Lo que se dice | De dónde sale |
|---|---|
| El cono de adentro es gas que todavía no arde y no prende el cerillo; al bajar la flama, sí | [Flinn Scientific, guía del mechero](https://www.flinnsci.com/api/library/Download/8da5921ef5fd46c890be345ff2c06292) |
| Dentro del cono, 300 a 350 °C | La misma guía de Flinn |
| En la punta, 1200 a 1500 °C | 1500 °C, Flinn; cerca de 1200 °C, [Universidad Estatal de Arizona](https://www.asu.edu/ehs/documents/bunsen-burner-safety-tips.pdf) |
| La cabeza del cerillo no prende en el centro y la madera sí se quema en la orilla (flama amarilla) | [Universidad de Waterloo, Chem 13 News](https://uwaterloo.ca/chem13-news-magazine/node/256) |

**Verificar** (no se le dice al alumno): cuánto tarda en prender la cabeza cuando la toca la punta (aquí 0.35 s, de sensación); el alto exacto del cono con cada posición de la llave (sale de la inclinación de una llama contra un gas más rápido, ajustada a los 25 mm de la página del mechero); el largo y el grueso del alfiler.

Los puntos de gas son un modelo y la página lo dice.

## Motores

- **Ollin:** decide el tipo de flama y su potencia con la llave; de ahí salen el alto del cono y el volumen del sonido.
- **Maitl:** el gesto de entrar y la llave del gas, con su tope y su fricción.
- **Caquiztli:** flama, gas y cerillo, con los eventos del mechero.
- **Tlamatini:** lo invita, lo abre y regresa al alumno a su lugar (`kit/minijuego.js`).
- **Amatl:** guarda la idea en el cuaderno de la pieza que lo abrió. En esta página de prueba no hay cuaderno.
- **Tlahcuilo:** no aplica todavía; la razón está en `motores.json`.
