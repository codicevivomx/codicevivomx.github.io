# Página «Tenochtitlan, 1519»

Muestra de historia. Se abre con `index.html` (necesita servidor: `python -m http.server` o GitHub Pages).

Tiene cuatro partes: **1** el viaje (tarjetas que se deslizan y cámara que viaja), **2** así creció el Templo Mayor
(línea de tiempo), **3** el templo por dentro (corte) y **4** antes y ahora (el Zócalo).

| Archivo | Qué es |
|---|---|
| `contenido.json` | **Todo lo que la página dice**: textos, la fuente de cada dato, las etiquetas de cada parada y qué vistas van de maqueta o pintadas. |
| `viaje.json` | Dónde va cada etiqueta en la imagen de su parada. Lo genera `fuentes/construir.mjs` desde la maqueta: no se edita a mano. |
| `fuentes.json` | Bibliografía de las fuentes citadas. Lo genera `fuentes/construir.mjs`: no se edita a mano. |
| `img/` | Imágenes que carga la página. Las genera `fuentes/construir.mjs`. |
| `vuelos/` | Videos cortos (3 o 4 s, sin sonido) de la cámara volando de una parada del viaje a la siguiente, de ida y de vuelta, para cel (960) y PC (1280). Los genera `fuentes/construir.mjs`. |
| `pagina.js`, `estilos.css` | Código. |
| `pruebas/probar-pagina.mjs` | Prueba y capturas (`docs/historia/capturas/`). |

`relieve.js`, `img/aerea-profundidad.webp` e `img/templo-profundidad.webp` eran del efecto 3D de la parada «Baja al
Templo Mayor», que el viaje reemplazó: la página ya no los carga.

## El viaje (parte 1)

La imagen se queda fija (arriba en cel; a la derecha en PC, desde 900 px de ancho) y las tarjetas se deslizan. Manda
la tarjeta que cruza una línea de la pantalla: al cambiar, la cámara vuela a ese lugar y aparecen sus etiquetas.

- **Paradas.** `contenido.json` → `escenas[viaje].pasos`, en el mismo orden y con el mismo `id` que `datos.json` →
  `viaje.pasos` (ahí está la cámara de cada una). `imagen` es su vista fija.
- **Vuelos.** `vuelos/<id>-ida-<960|1280>.mp4` va de la parada anterior a la parada `<id>`; `<id>-vuelta-…` es el
  mismo al revés. Solo hay vuelo entre paradas vecinas: si se salta a otra, con «reducir movimiento», con ahorro de
  datos o si el video no llega en 4 s, la vista entra con disolvencia.
- **Etiquetas.** Cada una señala un `punto` de su parada en `datos.json` → `viaje.pasos[].etiquetas` (un lugar de la
  maqueta, en metros). `maqueta.py` lo proyecta con la cámara de la parada y deja su lugar en la imagen en
  `referencias/viaje/etiquetas.json`; `fuentes/construir.mjs` lo pasa a `viaje.json`. En `contenido.json` solo va el
  texto. Hacia dónde abre la caja (arriba, abajo, a un lado) lo decide la página según lo que quepa.

Para cambiar un encuadre, mover una etiqueta o agregar una parada:

1. Edita `lugares` o `pasosViaje` en `historia/tenochtitlan/fuentes/construir-datos.mjs` y corre
   `node fuentes/construir-datos.mjs`.
2. Renderiza con Blender: `blender -b -P maqueta.py -- --solo=lugares,vuelos` (escribe `referencias/lugares/<id>/`,
   los cuadros en `vuelos-cuadros/<id>/`, que no se suben, y `referencias/viaje/etiquetas.json`). Solo las etiquetas:
   `--solo=etiquetas` (unos segundos).
3. Corre `node pagina/fuentes/construir.mjs`: arma las imágenes, los videos y `viaje.json`. Se detiene si una
   etiqueta cae fuera de la imagen y avisa si su punto queda tapado.
4. Si la parada o la etiqueta es nueva, agrégala (con texto y fuente) en `contenido.json` y corre la prueba.

## Cambiar maqueta por pintada, vista por vista

Las pintadas deben medir **1920 × 1080** y tener **la misma cámara** que el render de la maqueta
(`referencias/<vista>/color.png`), porque las etiquetas y el contorno de las etapas dependen de ella.

1. Guarda la imagen en `fuentes/pintadas/` con el nombre de la vista:

   | Nombre | Vista de la maqueta | Dónde se ve |
   |---|---|---|
   | `aerea.png` | `7-aerea-diagonal` | viaje, parada 1 |
   | `lugar-<id>.png` | `lugares/<id>` | viaje (recinto, templo, palacio, iztapalapa, calzada, acueducto, chinampas, lago) |
   | `templo.png` | `4-frente-templo-mayor` | viaje, «Al pie del Templo Mayor», y el corte cerrado |
   | `etapa-<1…8>.png` | `etapas/<n>-<etapa>` | línea de tiempo |
   | `corte.png` | `4-frente-templo-mayor-corte` | corte |
   | `zocalo-1519.png` | `8-zocalo-foto` | antes y ahora |

2. En `contenido.json` → `vistas`, cambia esa vista de `"maqueta"` a `"pintada"`.
3. Corre `node historia/tenochtitlan/pagina/fuentes/construir.mjs` (necesita ffmpeg): sale
   `img/<nombre>-pintada-960.webp` y `-1920.webp`. La de maqueta se queda, así que regresar es volver a escribir
   `"maqueta"`.
4. Corre la prueba.

Qué cambia en la página: esa vista usa la imagen pintada y pierde la marca «imagen provisional»; cuando todas las
vistas estén pintadas, la etiqueta de arriba pasa a «Recreación con IA basada en…». El código no se toca.

Dos cosas a saber:

- **Los vuelos son de la maqueta.** Si una de las dos paradas de un vuelo está pintada, la página no pone ese video:
  la vista entra con disolvencia. Para tener vuelo pintado hace falta el video pintado, con el mismo nombre y tamaño,
  y quitar esa condición en `pagina.js` (`viajar`).
- `index.html` adelanta `img/aerea-960.webp` (la primera imagen en cel). Si `aerea` pasa a pintada, cambia ahí el
  nombre a `aerea-pintada-960.webp`.

## La foto de hoy

`fuentes/originales/zocalo.jpg`: «Zócalo, Ciudad de México», Comisión Mexicana de Filmaciones, 13 de febrero de 2017,
CC BY-SA 2.0, de Wikimedia Commons. La página la muestra recortada a 16:9, con su crédito y su licencia.

## Cuadros de las etapas (parte 2)

`fuentes/construir.mjs` saca `img/etapa-1-960.webp` … `img/etapa-8-1920.webp` (etapa I a VII, misma cámara) desde
`referencias/etapas/`. «Así creció el Templo Mayor» los muestra como línea de tiempo; sus fechas, textos y fuentes son
los de la parte del corte (`contenido.json` → `escenas[corte].etapas`).

## El encuadre de la foto del Zócalo (parte 4)

`historia/tenochtitlan/fuentes/camara-zocalo.mjs` calca la cámara de la foto con nueve puntos de OpenStreetMap y
escribe `camara-zocalo.json`; de ahí sale la vista `8-zocalo-foto` de la maqueta. Es aproximada (el error medio está en
ese JSON). Si se cambia la foto hay que volver a marcar los puntos en ese script.
