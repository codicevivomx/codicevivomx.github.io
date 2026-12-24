# Agua

Agua para las escenas 3D de Tenochtitlan: olas de viento, reflejo y color salen de leyes físicas y de datos declarados. Nada se pinta a mano. No usa librerías.

Se usa en `../dia-claro/` (laguna, a ras del agua) y se probó en un canal de 4 m entre chinampas (`prueba-canal.webp`).

## Archivos

| Archivo | Qué hace |
|---|---|
| `lugares.json` | Lo único que se edita: viento, hondo, sedimento y fondo de cada lugar, con su fuente o su supuesto. También las constantes físicas con su fuente |
| `agua.js` | Calcula las olas y el color de un lugar; dibuja las tres losas de olas en la tarjeta |
| `olas.frag` | Suma 24 olas por losa |
| `agua.glsl` | La superficie: refleja, deja ver el fondo, devuelve la luz del lodo y brilla con el sol |
| `constantes.json` | Gravedad, densidad e índice del aire, copiados del kit por `constantes.mjs`. No se edita |
| `prueba.mjs` | `node prueba.mjs`: 16 comprobaciones de física, sin abrir el navegador |

## Cómo se comporta

- **Reflejo:** Fresnel exacto. De frente refleja 2 %; a 85°, 58 %. Por eso a ras se ve el cielo y desde arriba se ve el fondo.
- **Olas:** 72 olas en tres losas de 23.7, 5.3 y 1.27 m, giradas entre sí para que no se note que repiten. Su tamaño sale del viento y del tramo de agua que recorre (JONSWAP). Cada una avanza a su propia velocidad según gravedad, tensión superficial y hondo.
- **Rizo lejano:** lo que ya no cabe en un píxel no se borra: se guarda cuánto está inclinado y ensancha el reflejo y el brillo del sol.
- **Color:** absorción del agua, de la materia disuelta y del lodo, en tres bandas (650, 550 y 450 nm). El azul que se ve en la laguna es cielo reflejado; el agua misma es verdosa.
- **Fondo:** el rayo se dobla al entrar y se apaga con cada metro que recorre.

## Ponerla en otra escena

1. Agrega el lugar en `lugares.json`, dentro de `lugares`, con los mismos campos.
2. Prepara los datos y las olas:

```js
import { prepara, uniformes, Olas } from "../agua/agua.js";
const agua = prepara(lugares, constantes, "canal_de_barrio", norte);   // norte: ángulo del norte desde el eje x, en radianes
const olas = new Olas(gl, agua, vertice, olasFrag, 256);               // lado de cada losa: 128, 256 o 512
olas.mueve(segundos, triangulo);                                        // en cada cuadro
const u = uniformes(agua);                                              // uAguaN, uAguaA, uAguaBB, uAguaR…
```

3. Pega `agua.glsl` antes de tu sombreador y dale lo que pide:
   - `aguaRefleja(P, R)`: qué hay en esa dirección, arriba del agua. Lo normal es dibujar la escena de cabeza en una textura («espejo») y usar el cielo donde no haya nada.
   - `aguaDebajo(P, T, d)`: qué se ve por debajo y cuántos metros de agua cruza.
   - `uSol`, `uOlas0`, `uOlas1`, `uOlas2`.
4. Llama `aguaColor(P, V, viento, sol, cielo, sombra, azar)`. `viento` va de 0 a 1 por losa: bájalo junto a tules, orillas y canoas. `aguaPaso` trae cuánto gira el reflejo de una muestra a la siguiente: si `aguaRefleja` suaviza ese tramo a lo alto (con `textureGrad`), manda `azar = .5`. Si no lo suavizas, manda un número distinto por píxel, y a lo lejos saldrá grano. El ejemplo completo está en `../dia-claro/sombras/lago.frag`.

Al cambiar de tamaño de losa haz otras `Olas` y llama `suelta()` en las anteriores; si no, sus texturas se quedan en la tarjeta.

Si la tarjeta no acepta texturas de medios flotantes, define `OLA8` en los dos sombreadores.

## En un canal angosto

- Usa `canal_de_barrio`: 60 m de tramo y 1.2 m/s de viento. Quedan rizos de milímetros, no oleaje.
- **Dibuja siempre el fondo.** Sin fondo el agua se toma por muy honda y sale verde encendido.
- Las orillas quedan cerca y llenan el reflejo. Dibuja el espejo con más ángulo que la cámara: en la prueba, el reflejo se estira en la esquina de abajo a la izquierda porque ahí se acaba.
- La sombra de árboles y bardas importa más que en la laguna: al sol se ve el lodo, a la sombra se ve el reflejo.

## De dónde sale cada número

«Original» = se abrió el documento y se leyó ahí. «Resumen» = solo se leyó el resumen publicado.

| Dato | Fuente | Cómo se comprobó |
|---|---|---|
| Índice del agua, 1.3334 | IAPWS R9-97, ec. 1 | Original; la cuenta reproduce su tabla |
| Tensión superficial, 72.74 mN/m | IAPWS R1-76 (2014), tabla 1 | Original |
| Absorción del agua pura | Pope y Fry (1997) | Tabla de datos publicada por OMLC |
| Retrodispersión del agua pura; R = 0.33 × retrodispersión ÷ absorción | Morel y Prieur (1977), pp. 710 y 711 | Original |
| Olas: 3.5 y −0.33; 0.076 y −0.22; 3.3; 0.07 y 0.09 | Hasselmann y otros (1973), figs. 2.6 y 2.7, p. 37 | Original |
| Pendiente de las olas, 0.003 + 0.00512 × viento | Cox y Munk (1954) | Citado en Mobley (2015); el original no abrió |
| Materia disuelta, 0.0176 por nm | Babin y otros (2003) | Resumen |
| Absorción del lodo, 0.0123 por nm | Babin y otros (2003) | Resumen |
| Retrodispersión del lodo, 0.0072 m²/g | Woźniak y otros (2018) | Resumen |

## Supuestos

- Viento, sedimento, materia disuelta, hondo y color del fondo de los dos lugares. No hay medidas de la laguna de 1519.
- Absorción del lodo por gramo, 0.041 m²/g: se recuerda de Babin (2003) y no se pudo comprobar.
- Exponente −0.6 de la retrodispersión del lodo: sin fuente.
- Las leyes del oleaje y de la pendiente se midieron en el mar. En una laguna y en un canal son una aproximación.
- En agua turbia, R se divide entre absorción + retrodispersión, no solo entre absorción.

## Lo que no hace

- No hay corriente, estela de canoa, salpicaduras ni espuma. Con 1 a 2 m/s de viento tampoco habría espuma.
- La superficie es plana: las olas cambian la luz, no la forma. A ras y con olas de centímetros no se nota; con oleaje alto sí.
- Rendimiento sin medir.
