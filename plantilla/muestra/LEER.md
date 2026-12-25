# Muestra de Amoxtli

Rama `diseno/muestra`. No se publica: es para que Gato la vea. Orden de Gato del 24 dic 2026; el boceto de referencia (solo el orden) está fuera del repositorio.

| Parte | Estado |
|---|---|
| Portada aprobada, tal cual | escrita, **sin ver** |
| Tlacuache, la curiosidad | escrita, **sin ver**; el dibujo es un **boceto** y va a cambiar |
| «Cómo funciona», con la probeta de verdad | escrita, **sin ver**; falta grabar el clip |
| Laboratorio, En camino, Para maestros | falta: después del visto bueno de lo de arriba |

## Cómo está hecha

- `index.html` lo escribe `fuentes/arma.mjs`: toma `../pagina/index.html` tal cual y le mete `partes.html`. **Se edita `partes.html`, no `index.html`.**
- Un solo fondo (`#cielo`) se tiñe al bajar y los actos se funden en su lugar. Ninguna sección tiene caja de color: no hay raya.
- «Cómo funciona» es una sola toma (`clips/probeta-cel.mp4`, `-pc.mp4`) que avanza al bajar. Se graba con `fuentes/graba-probeta.mjs`, jugando la probeta de E con un dedo. Si E cambia la pieza, se vuelve a grabar.
- El botón abre la práctica completa en un marco: lo de atrás se queda hasta que la práctica ya se ve, y al regresar se vuelve al mismo lugar.

## Cambiar el dibujo del tlacuache

Reemplaza `clips/tlacuache.webp` y `clips/tlacuache.mp4` con el mismo nombre. Si solo hay imagen, quita `data-clip` en `partes.html` y corre `arma.mjs`. Al llegar el definitivo, quita también el letrero «Boceto». La flama del boceto traía recortes cuadrados: `fuentes/anima-tlacuache.mjs` la borró y puso una calculada.

## Sin fuente

«Se cuenta que un tlacuache fue por el fuego y lo compartió»: **verificar** la fuente antes de mostrarlo a alumnos.

## Atajos conocidos

- «Entrar al laboratorio» baja a «Cómo funciona» mientras no exista la parte de las carteleras.
- Las entradas Célula, Flama y Tenochtitlan de la portada abren lo mismo que en la portada de siempre.
