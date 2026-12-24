# Dentro de la flama · prototipo de C (24 dic 2026)

Los primeros 20 segundos y la sorpresa; no es la práctica completa. No toca el mechero ni el kit. Se abre en `plantilla/interactivos/sub-flama/`.

1. Un cerillo sostenido con un alfiler, dentro de la flama, que no se prende. ¿Por qué?
2. El alumno entra: cruza la pared azul y adentro no hay fuego, solo gas que sube.
3. «¿Con más gas o con menos?» Con más, el cono crece y el cerillo sigue igual. Con menos, la punta baja hasta él y prende.

## Qué corrigieron las vueltas

Seis vueltas en Chrome, a 360 y 433 px, PC y proyector.

- **Vueltas 1 a 4, lo que se veía simple o mal:** un destello blanco tapaba toda la pantalla al prender, los puntos de gas eran cuadros, el cono salía dentado, el cerillo se veía rosa, el tubo parecía de vidrio, la flama del cerillo tenía una raya y una etiqueta no salía en el proyector. También se podía volver a entrar sin querer al salir del cono.
- **Vuelta 5, lo que aburría:** por dentro la mirada era derecha y plana. Ahora va ladeada: el cerillo de un lado y la punta del otro. La boca del tubo ya tiene fondo.
- **Vuelta 6, equipos lentos:** iba a 2 o 3 cuadros por segundo y no bajaba la calidad. Ahora la nitidez se ajusta sola (`nitidez.js`) y el viaje dura lo mismo en cualquier equipo. Se quitó una mancha blanca que salía arriba de la flama en algunos equipos. Si el navegador no puede mostrarla, sale una imagen con su explicación.

**Medido:** sin tarjeta de video, a 360 px, 40 cuadros por segundo afuera y 18 adentro. Adentro todavía no llega a 30.

**Lo que sigue simple:** la madera del cerillo vista de cerca y el cuarto de atrás.

## Fuentes

| Lo que se dice | De dónde sale |
|---|---|
| El cono de adentro es gas que todavía no arde y no prende el cerillo; al bajar la flama, sí | [Flinn Scientific, guía del mechero](https://www.flinnsci.com/api/library/Download/8da5921ef5fd46c890be345ff2c06292) |
| Dentro del cono, 300 a 350 °C | La misma guía de Flinn |
| En la punta, 1200 a 1500 °C | 1500 °C, Flinn; cerca de 1200 °C, [Universidad Estatal de Arizona](https://www.asu.edu/ehs/documents/bunsen-burner-safety-tips.pdf) |
| La cabeza del cerillo no prende en el centro y la madera sí se quema en la orilla (flama amarilla) | [Universidad de Waterloo, Chem 13 News](https://uwaterloo.ca/chem13-news-magazine/node/256) |

**Verificar** (no se le dice al alumno): cuánto tarda en prender la cabeza cuando la toca la punta (aquí 0.35 s, de sensación); el alto exacto del cono con cada posición de la llave (aquí sale de la inclinación de una llama contra un gas más rápido, ajustada a los 25 mm de la página del mechero); el largo y el grueso del alfiler.

Los puntos de gas son un modelo y la página lo dice.

## Motores

- **Ollin:** decide el tipo de flama y su potencia con la llave; de ahí salen el alto del cono y el volumen del sonido.
- **Maitl:** el gesto de entrar y la llave del gas, con su tope y su fricción.
- **Caquiztli:** flama, gas y cerillo, con los eventos del mechero.
- **Amatl:** guarda el descubrimiento con su foto.
- **Tlahcuilo y Tlamatini:** no aplican; la razón está en `motores.json`.

## Pedidos por escrito

- **Ollin (D):** la temperatura en un punto de la flama. Hoy toda la flama es una sola zona caliente, así que dentro del cono también calentaría. Hace falta: dentro del cono, en la pared, en la punta y en la envoltura, y el alto del cono según el gas.
- **Tlahcuilo:** una manera de dibujar volúmenes que la cámara pueda atravesar (flama, vapor, humo).
- **Caquiztli:** un sonido «desde adentro»: el mismo rugido, apagado, cuando la cámara cruza una pared.
