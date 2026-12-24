# Prototipo: ser el personaje

Un alumno elige quién quiere ser, se prepara, entra a sus ojos, baja una piedra a la probeta con sus propias manos y al final ve la cara que puso. **Es una prueba aparte: ninguna pieza lo usa y Gato todavía no lo aprueba.**

Abrir: `plantilla/interactivos/prototipo-personajes/`

## Los pasos
1. **Elegir.** Los cuatro alumnos del salón. Al tocarlos se giran y saludan. Ninguno es mejor para nada y no se pide nombre, edad ni otro dato. Lo que se elige se guarda solo en ese aparato (`amoxtli-personaje`).
2. **Prepararse.** Se toca el cabello, la bata y los lentes, en el orden que sea. Se puede saltar. Dura unos 6 segundos si se toca seguido. Quien tiene el cabello corto solo se lo acomoda.
3. **Entrar a sus ojos.** La cámara se acerca hasta la pupila sin corte; se abre el párpado y uno se ve las manos: con su tono de piel y la manga de la bata.
4. **La probeta.** Es una copia de la de E: poner la liga donde uno cree que llegará el agua, bajar la piedra, leer y repetir con el tornillo.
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
