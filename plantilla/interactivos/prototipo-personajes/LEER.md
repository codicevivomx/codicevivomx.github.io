# Prototipo: ser el personaje

Un alumno elige quién quiere ser, se prepara, entra a sus ojos, baja una piedra a la probeta con sus propias manos y al final ve la cara que puso. **Es una prueba aparte: ninguna pieza lo usa y Gato todavía no lo aprueba.**

Abrir: `plantilla/interactivos/prototipo-personajes/`

## Los pasos
1. **Elegir.** Los cuatro alumnos del salón. Al tocarlos se giran y saludan. Ninguno es mejor para nada y no se pide nombre, edad ni otro dato. Lo que se elige se guarda solo en ese aparato (`amoxtli-personaje`).
2. **Prepararse.** Se toca el cabello, la bata y los lentes, en el orden que sea. Se puede saltar. Vestirse completo dura unos 20 segundos; tocar la pantalla lo apura. Quien ya tiene el cabello corto solo se pone la bata y los lentes.
3. **Entrar a sus ojos.** La cámara entra por la pupila, donde ya se asoma la probeta, y uno se ve las manos: con su tono de piel y la manga de la bata.
4. **La probeta.** Es una copia de la de E: poner la liga donde uno cree que llegará el agua, bajar la piedra pinzando el hilo, leer y repetir con el tornillo. La cámara se acerca a leer hasta que la piedra ya se hundió, para que la mano se vea siempre. Si uno la suelta medio hundida, termina de bajar sola.
5. **Su cara.** La cámara sale por el ojo y se ve cómo reaccionó.

Quien no quiere personaje toca «Sin personaje» y entra directo, con las manos de siempre.

## Las manos
- La forma, los dedos y las posturas son de C (`../manos/personaje.js`). Cuándo se hacen transparentes lo decide el kit (`kit/mano-clara.js`, de A): cuando quedan entre los ojos y la escala, el agua o lo que está bajo el dedo.
- Transparentes se ven siempre en «suave», que eligió Gato; el botón para cambiarlo ya no existe.
- La mano roja de peligro ya existe en el módulo de C, pero aquí no hay nada peligroso y no sale.

## Archivos
- `personajes.js`: el orden de los pasos y la cámara. `vestidor.js`: los alumnos por fuera. `mis-manos.js`: dónde va cada mano. `probeta.js` y `agua.js`: copias de `prototipos/e-probeta`; arriba de cada una dice qué cambió.
- `alumnos.glb`: los alumnos de la portada, con meñique, bata y el cabello suelto y recogido. Se rehace con `PERSONAJES=1` en `plantilla/pagina/modelos/fuentes/alumno.mjs`. El modelo de la portada no cambia.
- `pruebas/captura-personajes.mjs`: la historia en tiras, cuadro por cuadro.

## Correcciones del 24 dic, tarde
Vistas en Chrome a 433×831 y 1366×768, en tiras cuadro por cuadro. **Falta un celular de verdad.**
1. La cámara deja a la vista la mano, la piedra y el agua durante toda la bajada.
2. La mano pinza el hilo con las yemas, arriba de la piedra, con la muñeca a la derecha. Se ajusta con `HILO` en `mis-manos.js`; no hizo falta otra postura de C.
3. Se ve la manga de la bata. Con el tornillo, en celular, queda en la orilla y a ratos solo se ve el puño.
4. La mano izquierda sale por completo cuando no pone la liga.
5. El paso termina cuando la piedra queda bajo el agua; la flecha dura hasta entonces.
6. El suéter ya no se asoma por la bata.
7. Párpado, lentes colgados de su correa, cabello corto sin «Cabello» y diadema de `rizos`.
8. El hilo de la piedra ya sumergida se salía del primer tubo al bajar el tornillo: cada tubo tiene su propio tope. Visto, igual que el final del tornillo y la reacción.
9. Al esconderse la barra del navegador, el lienzo se pinta en ese momento (aviso de D). **Sin ver:** hace falta un celular.

10. Los pulgares se cruzaban al mostrar las palmas: van más separadas. Visto.
11. «Sin personaje» entra directo a la pregunta, sin enseñar las manos (saludaban con dos dedos), y esas manos se desvanecen en la muñeca. Visto a 433 y 1366. Tiras: `orden-sin.json`.
12. **Izquierda y derecha estaban cambiadas:** con las uñas a la vista, los pulgares apuntaban hacia afuera. Las mallas que el kit llama «der» (`personaje`, `personaje-ligera` y `mano2`) son manos izquierdas. A lo corrigió en el kit (`c4301075`) y aquí ya no se intercambia nada; `pruebas/probar-lado.mjs` lo comprueba sin Chrome. De ese commit se tomó `kit/manos.js`, su ejemplo y su prueba; el número de versión y el historial siguen en Maitl 1.10.0, porque esta rama no trae 1.10.1 ni 1.10.2. Visto a 433 y 1366, con personaje y sin él: el pulgar y el índice pinzan el hilo a la vista y la izquierda pone la liga. También con el tornillo y hasta la cara final, a 433. Vuelto a ver con el kit ya corregido. Tiras: `orden-final.json`.
13. Los alumnos por fuera (`alumnos.glb`) no pasan por `crearManos` y sus dos manos son del lado correcto: `pruebas/probar-lado-alumnos.mjs`.

Detalles que quedan: unas rayitas grises en el faldón de la bata y, en celular, el meñique del saludo de `chongo` toca la orilla y, a media vuelta, las yemas de las dos manos se rozan un instante.

Velocidad en esta PC (25 dic, 05:30): 189 a 193 cuadros por segundo al elegir y 188 a 193 adentro, a 433 y a 1366×768; el peor cuadro, 15 ms. No dice nada de un celular sencillo.

En node, sin Chrome: `pruebas/probar-bajada.mjs`. Tiras: `pruebas/captura-personajes.mjs` con `orden-historia.json`, `orden-tornillo.json`, `orden-2.json` u `orden-correcciones.json`.

## Vestirse, 24 y 25 dic

Visto en Chrome a 433×936 con `trenza`, de elegir hasta la cara final, en tiras. Vistos también la silla de ruedas (1366×768), `rizos` y `chongo` vistiéndose. **Sin ver** en un celular.

- **Lentes:** los descuelga, los toma con las dos manos, se los pone y ajusta la correa. `suelto.js` es la pieza suelta; termina justo donde queda la fija.
- **Cabello:** se junta, se tuerce o se trenza y se ve la liga. `chongo` se voltea para peinarse de espaldas; `rizos` se pone su banda con las dos manos.
- **Bata:** normales en `Float32Array`; con las de 8 bits salía gris y plana en Chrome.
- **Entrar y salir por el ojo:** lo de adentro se asoma por la pupila; ya no hay párpado ni pantalla oscura.
- **Primera abierta, en frío, en esta PC a 1366×768:** antes 266 s (4 min 26 s); ahora 7.5 y 7.7 s. A 433 px, 4.6 y 5.1 s. El agua se sigue preparando de 21 a 27 s mientras uno se viste.

Pruebas, desde `pruebas/`: `node probar-agarre.mjs <quién> [lentes|pelo]` y `node probar-bata.mjs <quién>`. Topes de agarre: 2 cm de la mano a la pieza, 7 cm de salto por cuadro y 1 cm al fijarse. El de los lentes y la banda empezó en 1.5 cm; se subió a 2 porque la banda llegaba a 1.9 (los lentes, a 1.3; la banda, hoy a 1.7). `node probar-cuelga.mjs`: lo colgado no se mece porque el alumno camine, no brinca al tomarlo y cuesta menos de 1 ms por cuadro. El contacto se mide hasta 0.22 s después de fijarse; luego la mano ya se abre.

**Sonido** (`oye.js`, sin oír todavía): roce de tela que sigue a las manos, tres broches, la correa o la liga y el perchero. Los archivos los elige Caquiztli. `node probar-oye.mjs` pasa. `revisar-caquiztli.mjs` marca una falla de antes en `probeta.js` (crea dos sonidos en un archivo) y avisa de cuatro eventos que sí se tocan, desde `oye.js`.

Falta oírlo.

## Textura elegida: A, hecha a mano, 25 dic

Vista en Chrome a 360, 433, 1366 y 1920.

Gato eligió la A. Las otras dos y la página que las comparaba quedaron en `df31c0b1`.

- **Cabello:** `modelos/fuentes/cabello.mjs`. Cada mechón es un tubo aparte que acaba en punta; ninguno se funde con el de junto. Va en su propio archivo, `alumnos-cabello.glb`, porque al comprimir el cuerpo se simplifican los triángulos y los mechones perdían la punta.
- **Banda de `rizos`:** es una cinta hecha vuelta por vuelta; cortada de un volumen, su orilla salía dentada. Al ponérsela, lo de atrás pasa por encima del cabello (`alza` en `gestos.js`); en uno o dos cuadros asoma la punta de un rizo.
- **Tejidos:** `detalles.js` los dibuja una vez al cargar (0.1 s) en una textura por capas. Antes se calculaban en cada punto de la pantalla: tardaba en abrir y de lejos se veía cuadrícula.
- **Botones de la bata:** el círculo se recorta en el sombreador, no en la malla.
- **Manos de adentro:** `piel.js` cambia cómo se pintan las de C, sin tocar su archivo: sin línea oscura, con la misma luz y la misma piel que afuera.
- **Agua:** se prepara mientras se elige a quién ser; antes trababa la página.

**Medir la carga en frío:** en la orden de `captura-personajes.mjs`, `"consulta": "vivo&frio", "vivo": true`. Mete un número nuevo a cada sombreador, para que la tarjeta no use lo que ya tenía guardado.

Regenerar los modelos: `PERSONAJES=1 ASPECTOS=1 node plantilla/pagina/modelos/fuentes/alumno.mjs <salida>/fino.glb` da `fino.glb` y `fino-cabello.glb`; se pasan por gltfpack con `-cc -kn -km -ke -kv -vpf -vtf`, y al cuerpo además `-si 0.42`.
