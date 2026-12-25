# Muestra de Amoxtli

Rama `diseno/muestra`. No se publica: es para que Gato la vea. Orden de Gato del 24 dic 2026; el boceto de referencia (solo el orden) está fuera del repositorio.

| Parte | Estado |
|---|---|
| Portada aprobada, tal cual | **visto bueno de Gato** (25 dic) |
| Tlacuache, la curiosidad | **visto bueno, como boceto**: el dibujo va a cambiar |
| «Cómo funciona», con la probeta de verdad | **visto bueno**; el último paso ahora dice «Entrar a la célula» y la abre |
| Laboratorio, En camino, Para maestros | vistas en Chrome a 360, 433, PC y proyector (25 dic); **por aprobar**. Sin probar en celular real; sonido sin oír |

## Cómo está hecha

- `index.html` lo escribe `fuentes/arma.mjs`: toma `../pagina/index.html` tal cual y le mete `partes.html`. **Se edita `partes.html`, no `index.html`.**
- Un solo fondo (`#cielo`) se tiñe al bajar y los actos se funden en su lugar. Ninguna sección tiene caja de color: no hay raya.
- «Cómo funciona» es una sola toma (`clips/probeta-cel.mp4`, `-pc.mp4`) que avanza al bajar. Se graba con `fuentes/graba-probeta.mjs`, jugando la probeta de E con un dedo. Si E cambia la pieza, se vuelve a grabar.
- El salón de la portada se prende poco a poco al bajar (`aLaLuz`, en `../pagina/salon.js`): muebles, alumnos, vidrio y grabados nacen con la misma luz. Es el único cambio a la portada aprobada, junto con la hoja del salón, que sube entera.
- Los fundidos tardan al menos 0.2 s: si un cuadro se traba, la luz no brinca. El dibujo del tlacuache se pinta una vez, invisible, mientras se ve la portada (`tibia`).
- Las carteleras (`.carteles`) usan lo mismo que `../laboratorio/`: sus clips, su orilla viva (`orillas.js`) y su toma sin brinco (`toma.js`). Una cartelera nueva es un `<li>` en `partes.html`; si se abre, un renglón en `PRACTICAS` (`muestra.js`).
- De dónde viene cada práctica: probeta `40658164` (E), célula `a257a190` y canal `e000204a` (B), flama `e46ea1d7` (C). Son copias tal cual: si algo falla, se avisa a su chat y se vuelve a traer.
- Un solo toque para entrar: la página toca por el alumno el «Empezar» de la célula y del canal, y abre directo el minijuego de la flama. Al cerrarlo se regresa a la cartelera.
- Un solo botón de regresar: mientras la práctica enseña el suyo (salir de la célula, salir del agua), el de la página se quita (`acompaña`).
- El botón abre la práctica completa en un marco: lo de atrás se queda hasta que la práctica ya se ve, y al regresar se vuelve al mismo lugar y el clip sigue donde iba.
- La práctica se carga **escondida** (`prepara`) mientras se ven los pasos: la primera vez, el agua tarda más de 20 s en prepararse y su aviso tapaba un botón.
- En celular el clip se encoge lo necesario (`--alto`) para que la piedra quepa entera entre el texto y el botón.

- Los clips van en rango normal de video (`tv`, `bt709`). En rango completo Chrome aplasta los negros y el clip no se parece a la práctica.
- El clip de «Cómo funciona» lleva a propósito el tono más oscuro que Gato aprobó: con el tono de la práctica se nota el recuadro contra el fondo de la página. Lo pone `TONO` en `graba-probeta.mjs`.

## Cambiar el dibujo del tlacuache

Reemplaza `clips/tlacuache.webp` y `clips/tlacuache.mp4` con el mismo nombre. Si solo hay imagen, quita `data-clip` en `partes.html` y corre `arma.mjs`. Al llegar el definitivo, quita también el letrero «Boceto». La flama del boceto traía recortes cuadrados: `fuentes/anima-tlacuache.mjs` la borró y puso una calculada.

## Fuente del tlacuache

«En varios pueblos de México se cuenta que un tlacuache fue por el fuego y lo compartió»: **confirmada**. Suplemento cultural *El Tlacuache*, núm. 984, Centro INAH Morelos, 2021, **página 3**, que transcribe un fragmento de «Las andanzas de un marsupial», en *Los mitos del tlacuache*, de Alfredo López Austin (`inah.gob.mx/images/suplementos/20210701_tlacuache_984.pdf`). Dice que el mito está muy extendido y cambia de un lugar a otro, que el tlacuache va hasta la hoguera, enciende su cola o esconde la brasa en su bolsa, y que reparte el fuego. También dice que no siempre es un tlacuache ni siempre acaba así: por eso la frase es «en varios pueblos» y no «en México». La línea que ve el público está al final de «Para maestros».

## Atajos conocidos

- Los tres letreros de «Para maestros» y los de «En camino» son texto en `partes.html`: si cambia el catálogo, se cambian a mano.
- «Volver» de la flama queda arriba a la derecha (así viene en `kit/minijuego.css`, de D). Ya se les pidió a D y a C pasarlo a la izquierda.
