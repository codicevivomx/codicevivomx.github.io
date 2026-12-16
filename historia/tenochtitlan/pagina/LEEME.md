# Página «Tenochtitlan, 1519»

Muestra de historia. Se abre con `index.html` (necesita servidor: `python -m http.server` o GitHub Pages).

| Archivo | Qué es |
|---|---|
| `contenido.json` | **Todo lo que la página dice**: textos, puntos (x, y sobre la imagen de 1920 × 1080) y la fuente de cada dato. |
| `fuentes.json` | Bibliografía de las fuentes citadas. Lo genera `fuentes/construir.mjs`: no se edita a mano. |
| `img/` | Imágenes que carga la página. Las genera `fuentes/construir.mjs`. |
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
   | `corte.png` | `4-frente-templo-mayor-corte` (parada 4) |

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

## Cuadros de las etapas (fase 1c)

`fuentes/construir.mjs` también saca `img/etapa-1-960.webp` … `img/etapa-8-1920.webp` (etapa I a VII, misma cámara) desde
`referencias/etapas/`. La página todavía no los muestra.
