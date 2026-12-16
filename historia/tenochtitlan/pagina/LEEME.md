# Página «Tenochtitlan, 1519»

Muestra de historia. Se abre con `index.html` (necesita servidor: `python -m http.server` o GitHub Pages).

| Archivo | Qué es |
|---|---|
| `contenido.json` | **Todo lo que la página dice**: textos, puntos (x, y sobre la imagen de 1920 × 1080) y la fuente de cada dato. |
| `fuentes.json` | Bibliografía de las fuentes citadas. Lo genera `fuentes/construir.mjs`: no se edita a mano. |
| `img/` | Imágenes que carga la página. Las genera `fuentes/construir.mjs`. |
| `vuelos/` | Videos cortos (3 s, sin sonido) de la cámara volando a cada lugar de la parada 1, de ida y de vuelta, para cel (960) y PC (1280). Los genera `fuentes/construir.mjs`. |
| `pagina.js`, `relieve.js`, `estilos.css` | Código. `relieve.js` es el efecto 3D de la parada 2. |
| `pruebas/probar-pagina.mjs` | Prueba y capturas (`docs/historia/capturas/`). |

## Cambiar las imágenes provisionales por las pintadas

Las pintadas deben medir **1920 × 1080** y tener **la misma cámara** que el render de la maqueta
(`referencias/<vista>/color.png`), porque los puntos, el efecto 3D y el contorno de las etapas dependen de ella.

1. Guarda cada una en `fuentes/pintadas/` con este nombre:

   | Nombre | Vista de la maqueta |
   |---|---|
   | `aerea.png` | `7-aerea-diagonal` (paradas 1, 2 y 5) |
   | `templo.png` | `4-frente-templo-mayor` (paradas 2, 3 y 4) |
   | `corte.png` | `4-frente-templo-mayor-corte` (parada 5) |
   | `zocalo-1519.png` | `8-zocalo-foto` (parada 6: el mismo encuadre que la foto de hoy) |
   | `lugar-<id>.png` | `lugares/<id>` (vista de llegada de cada vuelo de la parada 1) |

2. Corre `node historia/tenochtitlan/pagina/fuentes/construir.mjs` (necesita ffmpeg). Salen en `img/` con el mismo
   nombre y tamaño (`<nombre>-960.webp` para cel y `<nombre>-1920.webp` para PC).
3. En `contenido.json` cambia `etiqueta.provisional` a `false`: la etiqueta pasa a «Recreación con IA basada en…» y se
   quitan las marcas «imagen provisional».
4. Corre la prueba.

El código no se toca.

## El video del recorrido (parada 2)

Cuando llegue, guárdalo en `img/` (sin sonido) y escribe su nombre en `contenido.json` →
`escenas[1].video.archivo` (por ejemplo `"img/recorrido.mp4"`); `poster` es opcional. La parada muestra el video en
lugar del efecto 3D.

## La foto de hoy

`fuentes/originales/zocalo.jpg`: «Zócalo, Ciudad de México», Comisión Mexicana de Filmaciones, 13 de febrero de 2017,
CC BY-SA 2.0, de Wikimedia Commons. La página la muestra recortada a 16:9, con su crédito y su licencia.

## Cuadros de las etapas (parada 4)

`fuentes/construir.mjs` saca `img/etapa-1-960.webp` … `img/etapa-8-1920.webp` (etapa I a VII, misma cámara) desde
`referencias/etapas/`. La parada 4, «Así creció el Templo Mayor», los muestra como línea de tiempo; sus fechas, textos y
fuentes son los de la parada del corte (`contenido.json` → `escenas[corte].etapas`).

## La cámara que vuela (parada 1)

Cada lugar de la lista es un punto de `contenido.json` → `escenas[0].puntos` y su `id` es el de `datos.json` → `lugares`
(ahí está la cámara de llegada). Al tocarlo, la página pide `vuelos/<id>-ida-<960|1280>.mp4`, lo reproduce y al final pone
encima la vista fija `img/lugar-<id>-<960|1920>.webp`; «Volver a la vista general» reproduce `<id>-vuelta-…`. Con
«reducir movimiento», con ahorro de datos o si el video no llega, la vista fija entra con disolvencia.

Para cambiar un encuadre o agregar un lugar:

1. Edita `lugares` en `historia/tenochtitlan/fuentes/construir-datos.mjs` y corre `node fuentes/construir-datos.mjs`.
2. Renderiza con Blender: `blender -b -P maqueta.py -- --solo=lugares,vuelos` (escribe `referencias/lugares/<id>/` y los
   cuadros en `vuelos-cuadros/<id>/`, que no se suben).
3. Corre `node pagina/fuentes/construir.mjs`: arma las imágenes y los 4 videos de cada lugar.
4. Si el lugar es nuevo, agrega su punto (con texto y fuente) en `contenido.json` y corre la prueba.

Los videos son de la maqueta: cuando lleguen las imágenes pintadas, la vista de llegada se cambia con `lugar-<id>.png`,
pero el vuelo seguirá siendo de maqueta hasta que haya video pintado (mismo nombre de archivo, mismo tamaño).

## El encuadre de la foto del Zócalo (parada 6)

`historia/tenochtitlan/fuentes/camara-zocalo.mjs` calca la cámara de la foto con nueve puntos de OpenStreetMap y
escribe `camara-zocalo.json`; de ahí sale la vista `8-zocalo-foto` de la maqueta. Es aproximada (el error medio está en
ese JSON). Si se cambia la foto hay que volver a marcar los puntos en ese script.
