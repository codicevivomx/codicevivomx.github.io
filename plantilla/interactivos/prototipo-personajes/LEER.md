# Prototipo: ser el personaje

Un alumno elige quién quiere ser, se prepara, entra a sus ojos, baja una piedra a la probeta con sus propias manos y al final ve la cara que puso. **Es una prueba aparte: ninguna pieza lo usa y Gato todavía no lo aprueba.**

Abrir: `plantilla/interactivos/prototipo-personajes/`

## Los pasos
1. **Elegir.** Los cuatro alumnos del salón. Al tocarlos se giran y saludan. Ninguno es mejor para nada y no se pide nombre, edad ni otro dato. Lo que se elige se guarda solo en ese aparato (`amoxtli-personaje`).
2. **Prepararse.** Se toca el cabello, la bata y los lentes, en el orden que sea. Se puede saltar. Dura unos 6 segundos si se toca seguido. Quien ya tiene el cabello corto solo se pone la bata y los lentes.
3. **Entrar a sus ojos.** La cámara se acerca hasta la pupila sin corte; se abre el párpado y uno se ve las manos: con su tono de piel y la manga de la bata.
4. **La probeta.** Es una copia de la de E: poner la liga donde uno cree que llegará el agua, bajar la piedra pinzando el hilo, leer y repetir con el tornillo. La cámara se acerca a leer hasta que la piedra ya se hundió, para que la mano se vea siempre. Si uno la suelta medio hundida, termina de bajar sola.
5. **Su cara.** La cámara sale por el ojo y se ve cómo reaccionó.

Quien no quiere personaje toca «Sin personaje» y entra directo, con las manos de siempre.

## Las manos
- La forma, los dedos y las posturas son de C (`../manos/personaje.js`). Cuándo se hacen transparentes lo decide el kit (`kit/mano-clara.js`, de A): cuando quedan entre los ojos y la escala, el agua o lo que está bajo el dedo.
- El botón redondo de la derecha cambia cómo se ven transparentes (suave, cristal u holograma). **Solo existe en esta prueba.** Recomendado: suave.
- La mano roja de peligro ya existe en el módulo de C, pero aquí no hay nada peligroso y no sale.

## Archivos
- `personajes.js`: el orden de los pasos y la cámara. `vestidor.js`: los alumnos por fuera. `mis-manos.js`: dónde va cada mano. `probeta.js` y `agua.js`: copias de `prototipos/e-probeta`; arriba de cada una dice qué cambió.
- `alumnos.glb`: los alumnos de la portada, con meñique, bata y el cabello suelto y recogido. Se rehace con `PERSONAJES=1` en `plantilla/pagina/modelos/fuentes/alumno.mjs`. El modelo de la portada no cambia.
- `pruebas/captura-personajes.mjs`: la historia en tiras, cuadro por cuadro.

## Correcciones del 24 dic, tarde: **sin ver**
Están escritas y pasan la revisión de sintaxis. **Nadie las ha visto en Chrome:** la fila de pruebas está parada por orden de Gato.
1. La cámara deja a la vista la mano y el agua mientras baja la piedra. **Sin ver.**
2. La mano pinza el hilo con la muñeca arriba a la derecha y la piedra a la vista. **Sin ver**; quizá haya que girarla (`HILO.gira` en `mis-manos.js`) o pedirle otra postura a C.
3. Mano más chica y encuadre corrido, para que se vea la manga de la bata. **Sin ver.**
4. La mano izquierda sale por completo cuando no pone la liga. **Sin ver.**
5. El paso termina cuando la piedra queda bajo el agua; la flecha dura hasta entonces y, si se suelta medio hundida, baja sola. **Sin ver.**
6. El suéter adelgaza bajo la bata y sus mangas se ocultan donde ya va la bata. **Sin ver.**
7. Además: párpado sin negro largo, sin marco de lentes al final, lentes que cuelgan de su correa y del color de cada quien, y cabello corto sin «Cabello». **Sin ver.**

8. Al esconderse la barra del navegador, el lienzo se pinta en ese mismo momento y la cámara ya no se reinicia (aviso de D). **Sin ver.**
9. La diadema de `rizos` se hundía entre los rizos y se veía a manchas: ahora queda por fuera. **Sin ver.**

Medido en node, sin Chrome (`pruebas/probar-bajada.mjs`): a 433×831, 433×936, 360×740 y 1366×768, con la piedra y con el tornillo, la pinza, el sólido y el agua caben mientras baja; la pinza queda arriba del sólido; la flecha dura hasta el final y el paso termina, también si se suelta a medias. Eso no dice cómo se ve.

**Prueba que falta**, cuando Gato avise y con turno: `captura-personajes.mjs <salida> pruebas/orden-correcciones.json` (433×831). Después, 1366×768, los cuatro alumnos, los tres estilos de mano, «Sin personaje», movimiento reducido y cuadros por segundo.
