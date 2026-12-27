# Muestra de Amoxtli

Rama `diseno/muestra`. No se publica: es para que Gato la vea. Orden de Gato del 24 dic 2026; el boceto de referencia (solo el orden) está fuera del repositorio.

| Parte | Estado |
|---|---|
| Portada aprobada | **visto bueno de Gato** (25 dic). Después: ninguna pieza atraviesa su manta y se detiene cuando no se ve. El 26 dic, vidrio de la probeta y sin botón de Tenochtitlan; **por aprobar** |
| Tlacuache, cuatro escenas | pedido el 25 dic; **por aprobar**. Sigue siendo boceto |
| «Cómo funciona», se juega ahí mismo | pedido el 25 dic; **por aprobar** |
| Laboratorio, Para maestros | vistas en Chrome a 360, 433, PC y proyector (25 dic); **por aprobar**. La portada de Flama ya la **aprobó Gato** en su celular (26 dic). Sonido sin oír |
| «En camino» | Gato la **quitó** el 26 dic (Ciudad, Personajes y Más temas). Del Laboratorio se pasa a «Para maestros» |

## Cómo está hecha

- `index.html` lo escribe `fuentes/arma.mjs`: toma `../pagina/index.html` tal cual y le mete `partes.html`. **Se edita `partes.html`, no `index.html`.**
- Un solo fondo (`#cielo`) se tiñe al bajar y los actos se funden en su lugar. Ninguna sección tiene caja de color: no hay raya.
- «Cómo funciona» se juega con el dedo y es solo 2D (`juego-probeta.js`): imágenes del agua, el vidrio y la piedra de verdad, una por cada altura, en `clips/piedra.bin`. Las pinta `fuentes/pinta-probeta.mjs` (con turno). Si E cambia el agua o la piedra, se corre otra vez. Lo que se toca (`.agarre`) detiene a la página; todo lo demás la deja bajar. Quien no juega ve bajar la piedra sola en «Descubre por qué».
- Regla de Gato: si algo se ve como que se toca, se toca; si es video, no pide usar el dedo.
- El salón de la portada se prende poco a poco al bajar (`aLaLuz`, en `../pagina/salon.js`): muebles, alumnos, vidrio y grabados nacen con la misma luz. Otros cambios a la portada: la hoja del salón sube entera; la balanza no se dibuja debajo de su manta mientras se arma (`corte`, en `globo.js`); y baja sola de nitidez y luego de calidad con menos de 45 cuadros por 2 s (`../interactivos/kit/calidad.js`, de D). La tela se calcula igual pero más rápido, no se calcula antes de salir, y en pantallas de menos de 640 lleva 18 nudos por lado en vez de 26 (`manta.js`).
- Los fundidos tardan al menos 0.2 s: si un cuadro se traba, la luz no brinca.
- **Flama ya no lleva orilla dibujada:** su portada es el umbral (`../laboratorio/umbral.js`, `data-umbral` en su `<li>`). Parte de una sola imagen de la escena, la mueve en vivo a 30 cuadros y se ladea con el dedo. «Entrar a la flama» cruza la pared del cono y la práctica abre ya por dentro (`cruza` en `PRACTICAS`), para no pedir dos veces el mismo botón.
- **Probeta tampoco** (imagen aprobada por Gato el 27 dic; en movimiento, por aprobar): `../laboratorio/umbral-probeta.js`. El dedo gira la piedra y al soltarla se destuerce; «Medir con agua» baja la vista hasta la altura del agua y llega justo a donde la práctica abre, en su primer paso. Todo sale grabado de la pieza de E con `../laboratorio/tomas/graba-probeta-umbral.mjs` (con turno). Si E cambia la piedra, el agua o su cámara de inicio, se corre otra vez: con `mide` dice a dónde hay que llegar. Célula y Canal, después.
- Las carteleras (`.carteles`) usan lo mismo que `../laboratorio/`: sus clips, su orilla viva (`orillas.js`) y su toma sin brinco (`toma.js`). Una cartelera nueva es un `<li>` en `partes.html`; si se abre, un renglón en `PRACTICAS` (`muestra.js`).
- De dónde viene cada práctica: probeta `40658164` (E), célula `a257a190` y canal `99ceeeaf` (B), flama `e46ea1d7` (C). Son copias tal cual: si algo falla, se avisa a su chat y se vuelve a traer.
- Un solo toque para entrar: la página toca por el alumno el «Empezar» de la célula y del canal, y abre directo el minijuego de la flama. Al cerrarlo se regresa a la cartelera.
- También se abre tocando su escena grande y, en la portada, tocando el microscopio (célula) o el mechero (flama). Deslizar encima no abre nada. La maqueta del Templo Mayor solo dice «Muy pronto», en la portada y en el salón.
- Con internet lento dice «Sigue cargando» y deja regresar. «No se pudo abrir» sale solo si la página no existe, o si algo falló y llevan 10 s sin llegar archivos.
- Un solo botón de regresar: mientras la práctica enseña el suyo (salir de la célula, salir del agua), el de la página se quita (`acompaña`).
- El botón abre la práctica completa en un marco: lo de atrás se queda hasta que la práctica ya se ve, y al regresar se vuelve al mismo lugar y el clip sigue donde iba.
- **Lo que no se ve no trabaja.** Antes de abrir una práctica solo se bajan sus archivos; hay a lo más un marco, y al salir se suelta su tarjeta gráfica. La portada se detiene cuando ya es de noche. El tope de 60, los 30 de los adornos y `?medir` son de `../interactivos/kit/arranque.js` y `medir.js` (de D; `arranque.js` y `calidad.js` van juntos, `6ec217d2`).
- Para medir en un celular: abre la muestra con `?medir`; `?medir=0` lo apaga.

- La liga se mueve desde «Una pregunta»: se predice en la misma pantalla de la pregunta, y al bajar se conserva lo que el alumno puso. La piedra no baja hasta que la mueva: si la toca antes, lo dice y vuelve a señalar la liga. Señalan los ayudantes de `interfaz/`: el asa con su número y la mano junto a la piedra. Quien no juega la ve bajar sola en «Descubre por qué».
- Los clips se graban en 960×1920 (celular) y 1920×1080 (PC), igual que su imagen fija. Los de Probeta, Célula y Canal son de 540×1080 y 1280×720 y no se regraban: el estilo de Flama los va a sustituir. Con qué se graba cada uno: `../laboratorio/tomas/recetas.json`.
- Los clips van en rango normal de video (`tv`, `bt709`). En rango completo Chrome aplasta los negros y el clip no se parece a la práctica.
- Las imágenes de «Cómo funciona» llevan a propósito el tono más oscuro que Gato aprobó: con el tono de la práctica se nota el recuadro contra el fondo.

## Cambiar las pinturas del tlacuache

Reemplaza `relato/C1`–`C4` (celular, 9:16) y `P1`–`P4` (PC, 16:9) con el mismo nombre y pon en `ESCENAS` (`relato.js`) dónde está su fuego y a dónde se acerca la cámara. El fuego del pebetero necesita cielo liso detrás: su flama pintada se tapa con ese cielo (`cieloDe`) y encima se mueve solo lo que arde. El valle va oscuro hasta la cuarta, donde se prenden sus luces: `node fuentes/apaga-valle.mjs <carpeta de las pinturas>` las borra de todas y saca aparte las de la última (`-luz1` a `-luz3`); sus zonas están ahí (`PUEBLOS`) y su lugar en `LUCES` (`relato.js`). Los textos están en `partes.html`. Al llegar las definitivas, quita también el letrero «Boceto».

## Fuente del tlacuache

«En varios pueblos de México se cuenta que un tlacuache fue por el fuego y lo compartió»: **confirmada**. Suplemento cultural *El Tlacuache*, núm. 984, Centro INAH Morelos, 2021, **página 3**, que transcribe un fragmento de «Las andanzas de un marsupial», en *Los mitos del tlacuache*, de Alfredo López Austin (`inah.gob.mx/images/suplementos/20210701_tlacuache_984.pdf`). Dice que el mito está muy extendido y cambia de un lugar a otro, que el tlacuache va hasta la hoguera, enciende su cola o esconde la brasa en su bolsa, y que reparte el fuego. También dice que no siempre es un tlacuache ni siempre acaba así: por eso la frase es «en varios pueblos» y no «en México». La línea que ve el público está al final de «Para maestros».

## Atajos conocidos

- Los tres letreros de «Para maestros» son texto en `partes.html`: si cambia el catálogo, se cambian a mano.
- «Volver» de la flama queda arriba a la derecha (así viene en `kit/minijuego.css`, de D). Ya se les pidió a D y a C pasarlo a la izquierda.

## Pruebas (abren Chrome: con turno)

- `pruebas/probar-escondidos.mjs`: nada escondido dibuja, un solo marco, ninguna tarjeta viva al salir. Con `mide`, cuadros por segundo de cada parte con el procesador frenado 6 veces. `temprano`: bajar a los 1, 3 y 6 s, y de golpe hasta el final. `lento`: red frenada, sin internet y archivos que no llegan. `toques`: tocar abre, deslizar no, y la maqueta no lleva a ningún lado.
- `pruebas/probar-dedo.mjs`: jala la liga y la piedra 10 veces en 433 y 360; la página no se mueve. También ve las cuatro escenas y que su texto no quede tapado.
- `pruebas/probar-umbral.mjs`: la portada de Flama en 360, 433, PC y proyector; quieta, con el dedo y a la mitad de la entrada. Mide que el texto se lea y que nada tape el cono.
- `pruebas/probar-umbral-probeta.mjs`: lo mismo para Probeta, y además que la piedra siga al dedo y se destuerza, los cuadros por segundo, que la práctica abra en su primer paso y que al salir nada siga trabajando.
- `../pagina/pruebas/probar-mantas.mjs` (sin Chrome): ninguna pieza atraviesa su manta, cuadro por cuadro.
- La muestra ya no los usa y siguen aquí: `clips/probeta-*`, `clips/tlacuache.*`, `clips/personajes-*`, `fuentes/graba-probeta.mjs`, `fuentes/anima-tlacuache.mjs`; y de `../laboratorio/`, `clips/flama-{v,h}.mp4`, `clips/vacunas-*` y `cuatro/clips/tenochtitlan-*`, que la página del laboratorio sí nombra.
