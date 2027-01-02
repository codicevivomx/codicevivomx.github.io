# Lo que falta para llevar el microscopio a main

Lo escribió D el 31 dic 2026; al día el 1 ene 2027. Meta de Gato: domingo 3 de enero, antes de las 6 p. m. **Une Gato, nadie más.** Causas y corridas: `docs/rojos-de-github.md`.

## Qué se uniría
- `integracion/comodidad` ya contiene completa a `integracion/ronda-4`: basta unir esta.
- No entra solo el microscopio: son más de 1,100 archivos, con la célula, la página de F y las demás piezas. La portada pública (`index.html` de la raíz) no cambia. Solo se quitan 5 archivos `armado/` viejos.

## La unión final (1 ene): hecha en `integracion/comodidad`, sin aprobar por Gato
Ya están dentro: A `d736c275`, F `c200f37b`, B `bfa547db` y E `de0e4c86`. `main` (`290eb263`) se une sin choques (ensayado).
- **`encontrar.mjs`:** la de B, con un cambio: recorre hasta la orilla de la muestra (`m.limite || tejido`), porque A abrió ese recorrido en la práctica. Con la de B tal cual, la prueba medía menos de lo que el alumno alcanza.
- **`comodidad/pantalla.mjs`:** quedaron los dos arreglos, el de A (texto corto y fundido) y el de D (aviso partido en renglones).
- **Cebolla morada:** en el cajón, entre la cebolla y la mejilla. Su vidrio lleva el pedacito de piel, morado, y la etiqueta «Cebolla», sin «lugol». No tiene foto: con «Foto» usa Realista y lo avisa.
- **Nucléolo de la célula abierta:** más claro, sin quitarlo (`entrar-celula/sombreadores.js`, `nu * .55`; antes, `.75`).
- **Fotos de la portada:** repetidas con la platina en −19 mm.

- **Pruebas de la unión, 0 mal:** práctica completa a 360, 433, 1920, deluxe y zurdo; explorar y las diez muestras a 360, 433 y 1920; la entrada en sus 12 casos.

### Lo nuevo de F: unido el 1 ene (`c599ceeb`)
`interfaz/ojos-y-manos` hasta `c16cd4c7`. En `conectarToques` (`demo.js`) quedaron las dos partes: `enLetrero` y su línea de «toque», de F, y la línea de «paso» de A. No cambia la escena: las fotos de la portada sirven.

### También el 1 ene, después de la unión
- **Diez laminillas con su nombre (`47e63602`):** hoja, raíz, diatomeas, charco, sangre, yogur y maguey morado ya no dicen «Cebolla lugol». A lápiz va solo el nombre; el pedacito lleva el color que se ve en su propio dibujo del ocular. El vidrio no cambió.
- **Cuatro laminillas con su figura:** sangre y yogur llevan una capa delgada, y charco y diatomeas, una gota de agua casi transparente bajo el cubreobjetos. Las cuatro usan mallas que el modelo ya traía. No cambian el ocular, el vidrio ni los nombres.
- **Medidor de `pantalla.mjs` (`d504582c`):** causa encontrada. Sin portada, la prueba parte de una pestaña vacía; con la PC ocupada, ese vacío duraba más de 0.3 s y se contaba como una escena de la pieza.
- **Burbuja al centro a 40× y 100×, en cebolla y morada: solo sale en la prueba.** La burbuja (82 µm de radio) está a 84 µm del centro exacto, donde la prueba pone la laminilla. El alumno siempre entra a 1,030 µm de ella. No se cambió nada.

**Falta unir:** `motores/ver-por-dentro` de A (caja, gota y fallas de modo libre), cuando lo entregue.

**No entran:** `piezas/quimica-completa`, `unidades/entrar-celula`, `conectar/ph`, `diseno/pagina`, `piezas/la-sal` ni los respaldos.

**Lo que falta para main, en orden:** unir lo último de A (D) → repetir la práctica → subir sin `[skip ci]` y esperar a GitHub, cerca de 70 minutos (D) → Gato la juega en su celular → Gato acepta o no los rojos de otras piezas → Gato une.

## Condición para llegar a main: cinco fallas con dueño (Gato, 1 ene)
| # | Falla | Dueño | Cómo va |
|---|---|---|---|
| 1 | Con el dedo muy rápido, la laminilla roza el lente de 40× | A | Arreglada y ya unida. A midió cero choques, cuadro por cuadro |
| 2 | A 1920, igual y peor: 40× y revólver | A | Arreglada y ya unida; misma medición |
| 3 | A 1920, la pinza no se mueve y nada dice por qué | A | Arreglada y ya unida: dice para qué sirve y cuál se arrastra |
| 4 | «Sigue en tu mano» sale justo a los 2 s | A | Arreglada y ya unida: sale a 1.5 s |
| 5 | A 433, «Ya está sobre la luz» en tres renglones, sobre el tubo | F | Arreglada y ya unida |

## Rojos del microscopio
| Qué falla | ¿De la pieza o de la prueba? | Dueño |
|---|---|---|
| A 360, «Letra grande» no agrandaba los botones de Calidad, Tus manos y Dibujo, Realista o Foto | Pieza. Arreglado por F y ya unido; el título del paso (23 px) está por confirmar | F |
| A 360 con letra grande: la pregunta inicial ocupa 3 renglones; el círculo de cerca tapa el «+» de «Sube la platina»; a 40× la explicación tapa «Enfoca» y «Recorre» | Pieza | F, con A |
| A 360, sin letra grande, «Ya está sobre la luz» queda en tres renglones y «Toca «Soltar»…» cae sobre el tubo. El arreglo de F es para 400 px o más | Pieza, visto en captura el 1 ene | F |
| `revisar:comodidad`: por su cuenta, sin pasos, el revólver no respondió al arrastre de la prueba, a 360, 433 y 1920. Puede que pida otro gesto | Sin confirmar | A |
| La portada tenía 28 % de color crema | Ya no se ve en la práctica: entra la portada B. La crema sigue en las unidades y el catálogo | Cerrado en la práctica |
| `revolver.gira` suena con la grabación del collarín del mechero. Pone en rojo el trabajo «armado, dueños, tipos y linter»; sus otros pasos salen bien | Pieza: falta su grabación | A |
| micro-seis: con 40×, llegar al vidrio no cuenta choque ni avisa | Inestable: en GitHub falló a la primera y pasó al repetir | A |
| micro-seis: no sale la tarjeta del misterio | Prueba: la práctica nueva ya no la muestra | A |
| micro-objetos: un toque no toma papel ni laminilla; un objeto no queda en su frasco (9) | Sin confirmar. En la práctica nueva la laminilla sí se toma | A |
| micro-revolver: a 360 × 640 el revólver queda a 11 px de la orilla (pide 24). Dos veces | Sin confirmar | A |
| demo-1 (13) y demo-3 (5): enfocar a 10× con el tornillo chico, sonido por paso, cuidar las lentes, campo del ocular, señalar en yogur 40×, guía de cebolla y maguey | Sin confirmar: varias esperan la pantalla de antes | A |
| Muestras, con diez laminillas: Maguey queda sola en su renglón. A 1920, «Cómo se ve» (Dibujo, Realista, Foto) queda abajo y hay que deslizar para verlo | Acomodo, visto en captura el 1 ene. Nada se corta ni se encima | F |
| f-salon: con el modelo de G al tope serían 120,626 triángulos; el tope es 120,000 | Pieza: se pasa por 626 | F, con A |

## Rojos de otras piezas, que entran juntas
| Trabajo | Qué falla | Dueño |
|---|---|---|
| balanza | «Pesas a cero» y «Pasar el paño» no caben enteros; a 360 × 800, en «altura» no se puede bajar la vista con el dedo | C |
| dinamometro | A 1920 se leen 3 de 4 nombres | C |
| separacion-1, separacion-2 | Sin detalle en GitHub. Antes: a 360 × 640 las etapas no caben completas | C |
| maitl-intencion | El dedo no mueve la llave ni el alambre del mechero (4) | A, con C |
| mechero-2 | En el paso del alambre, el dedo cerca del alambre mueve el collarín y cambia el aire | C |
| prensa | Sin detalle. Antes: la tarjeta de Guíame pasa de la mitad a 360 y 390 | Quien lleve las prensas |
| celula-2 | Quieto en la orilla, caen 3 gotas y se juntan | B |
| unidad-3, toque-firme | Sin detalle. Antes: dos acentos en proyector; Clasifica, toque firme | B |
| f-interfaz | En PC, la pantalla 4 tiene un acento de más | F |
| amatl | `cuaderno.css` con un color fijo (línea 68) | E |
| molde | La misma falla de «Letra grande» a 360 | F |

Corrida usada: #389, sobre `bf38a8c4`: 20 trabajos en rojo (sin contar el resumen) y 52 fallas nuevas contra main; 5,170 comprobaciones bien. La anterior, #388, tuvo 67. Ya en verde: `cuadro-vacio`, `minijuego` (D), demo-2 y paramecio-3.

## Nombre (regla 9)
Siete páginas todavía dicen «Códice Vivo»: amatl, clasifica, ollin, por-que, principio-de-arquimedes, unidad-lo-vivo-de-cerca y vacunas. En Mechero y Probeta lo arreglan `arreglo/reunion-c` y `arreglo/reunion-e`, que no están unidas.
