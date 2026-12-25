# Muestra de Amoxtli

Rama `diseno/muestra`. No se publica: es para que Gato la vea. Orden de Gato del 24 dic 2026; el boceto de referencia (solo el orden) está fuera del repositorio.

| Parte | Estado |
|---|---|
| Portada aprobada, tal cual | vista en Chrome a 360, 433, 1366 y 1920; **por aprobar** |
| Tlacuache, la curiosidad | vista igual; el dibujo es un **boceto** y va a cambiar |
| «Cómo funciona», con la probeta de verdad | vista igual, con la práctica jugada completa adentro; **por aprobar** |
| Laboratorio, En camino, Para maestros | falta: después del visto bueno de lo de arriba |

## Cómo está hecha

- `index.html` lo escribe `fuentes/arma.mjs`: toma `../pagina/index.html` tal cual y le mete `partes.html`. **Se edita `partes.html`, no `index.html`.**
- Un solo fondo (`#cielo`) se tiñe al bajar y los actos se funden en su lugar. Ninguna sección tiene caja de color: no hay raya.
- «Cómo funciona» es una sola toma (`clips/probeta-cel.mp4`, `-pc.mp4`) que avanza al bajar. Se graba con `fuentes/graba-probeta.mjs`, jugando la probeta de E con un dedo. Si E cambia la pieza, se vuelve a grabar.
- El salón de la portada se prende poco a poco al bajar (`aLaLuz`, en `../pagina/salon.js`): muebles, alumnos, vidrio y grabados nacen con la misma luz. Es el único cambio a la portada aprobada, junto con la hoja del salón, que sube entera.
- Los fundidos tardan al menos 0.2 s: si un cuadro se traba, la luz no brinca. El dibujo del tlacuache se pinta una vez, invisible, mientras se ve la portada (`tibia`).
- El botón abre la práctica completa en un marco: lo de atrás se queda hasta que la práctica ya se ve, y al regresar se vuelve al mismo lugar y el clip sigue donde iba.
- La práctica se carga **escondida** (`prepara`) mientras se ven los pasos: la primera vez, el agua tarda más de 20 s en prepararse y su aviso tapaba un botón.
- En celular el clip se encoge lo necesario (`--alto`) para que la piedra quepa entera entre el texto y el botón.

## Cambiar el dibujo del tlacuache

Reemplaza `clips/tlacuache.webp` y `clips/tlacuache.mp4` con el mismo nombre. Si solo hay imagen, quita `data-clip` en `partes.html` y corre `arma.mjs`. Al llegar el definitivo, quita también el letrero «Boceto». La flama del boceto traía recortes cuadrados: `fuentes/anima-tlacuache.mjs` la borró y puso una calculada.

## Sin fuente

«En varios pueblos de México se cuenta que un tlacuache fue por el fuego y lo compartió»: **verificar** antes de mostrarlo a alumnos. Candidatas, encontradas por búsqueda y **aún sin leer**: Alfredo López Austin, *Los mitos del tlacuache* (UNAM); *Revista Digital Universitaria* de la UNAM, vol. 25 núm. 3 (dice que el relato cambia según el lugar o el pueblo); cuaderno del tlacuache de la CNDH (`hist.cndh.org.mx`, `tlacuache_esp.pdf`), donde lo lleva en la cola, como en el dibujo. En la versión wixárika lo lleva en la bolsa: no mezclarlas.

## Atajos conocidos

- Al armarse la portada, la pirámide atraviesa la manta rosa durante un cuadro. Viene de la portada aprobada: no se tocó.
- «Entrar al laboratorio» baja a «Cómo funciona» mientras no exista la parte de las carteleras.
- Las entradas Célula, Flama y Tenochtitlan de la portada abren lo mismo que en la portada de siempre.
