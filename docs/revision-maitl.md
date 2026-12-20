# Revisión de Maitl (el agarre del kit) — carril B, 16 dic 2026

Revisión independiente del sistema de agarre que hizo el carril A. No cambié nada de A: solo leí y probé.

- **Qué revisé:** rama `origin/demo/microscopio` (punta `08b3ce1`; Maitl cambió por última vez en `e2315cc`).
  Archivos: `plantilla/interactivos/kit/maitl-nucleo.js`, `kit/maitl.js`, la página de prueba
  `plantilla/interactivos/maitl/`, y las pruebas `probar-maitl-nucleo.mjs` y `probar-maitl.mjs`.
- **Cómo:** leí el código completo y comprobé en node, con el núcleo solo, los riesgos marcados «comprobado».
- **Lo que no hice:** no corrí la suite de Chrome de A (13 min de semáforo) ni lo probé en un cel.
  No leí el estándar §17.11 ni `docs/arquitectura.md`; si alguno de los puntos de abajo ya está decidido ahí, sobra.

## Resumen

El agarre está bien pensado y bien probado para lo que se pidió: lo que se toma no se suelta solo. Lo recomiendo
como base. Antes de meterlo a una pieza real hay **tres cosas que arreglar** (riesgos 1, 2 y 3) y **cuatro pruebas
que faltan** (mouse, pieza real, otros anchos, reinicio con algo en la mano). Hoy solo lo usa la página de prueba:
ninguna pieza lo trae todavía.

## Qué está bien

- **Lógica separada del 3D.** El núcleo son solo números y corre en node en segundos. Por eso se pudo probar con
  60 000 gestos al azar, con números raros y con la página fallando 1 de cada 20 veces.
- **El agarre pegado sí se cumple.** Solo hay dos salidas de la mano: ponerlo en una superficie válida o el gesto de
  soltar. Levantar el dedo, un segundo dedo, un toque cancelado o una condición rota no lo sueltan.
- **El movimiento sale de la mesa, no de la pantalla.** El objeto conserva su distancia al dedo (no brinca al tocar
  lejos) y avanza a velocidad de mano. El mismo trazo da el mismo resultado desde cinco vistas (probado).
- **La página no puede tumbar a la mano.** Todo lo que da la página (zonas, superficies, condición, avisos) va
  protegido: si falla, la mano sigue y deja un aviso en consola.
- **`revisar()`** lista lo que nunca debe pasar (dos objetos en la mano, fuera de la mesa, posiciones que no son
  número). Las pruebas lo llaman después de cada gesto.
- **Las pruebas no pasan de vacías:** el mono comprueba que sí tomó, puso y soltó cosas.
- **Decisiones con motivo anotado:** la flecha se decide por su rectángulo exacto, un gesto que movió el objeto no
  cuenta como toque, la altura de tarea deja el objeto «cerca» y no «dentro».
- **Accesibilidad básica:** flecha y perilla con rol de deslizador y teclado; «Soltar» mide como los botones del kit.

## Riesgos

### Para arreglar antes de usarlo en una pieza

1. **El objeto brinca de altura al cruzar la orilla de una superficie (comprobado).** Si se lleva bajo y pasa por el
   lugar de una superficie más alta (un aro, la boca del mechero), sube de golpe: 12 cm en un solo cuadro en mi
   prueba, cuando la velocidad de altura daría 0.8 cm. La regla 3 dice «sin brincos». Tampoco hay choque de lado:
   el objeto atraviesa lo que haya en su camino y aparece arriba.
2. **Un gesto puede quedarse abierto para siempre (leído, sin comprobar).** La mano no pide la captura del puntero y
   no hay salida por tiempo. Con mouse, si el botón se suelta fuera de la ventana del navegador, no llega el
   `pointerup`: el gesto sigue abierto y el mouse ya no hace nada en el lienzo. Lo mismo si la ventana pierde el foco
   a medio gesto. Falta cerrar el gesto en `blur`, `visibilitychange` o `lostpointercapture`.
3. **Reiniciar con algo en la mano no tiene camino limpio (comprobado).** `colocar()` y `sincronizar()` se niegan si
   el objeto está en la mano. La única salida es `soltar()`, que dispara los avisos de soltar y caer (vibración,
   «se rompió»). La página de prueba lo resuelve soltando y simulando 120 cuadros. Falta un `cancelar()` sin efectos.

### Para decidir (pueden ser a propósito)

4. **Avisos de zona disparejos (comprobado).** Al soltar o poner estando alineado con una zona, llega «salir» aunque
   nunca hubo «entrar», o llega dos veces. Y al pasar directo de una zona a otra pegada, la primera nunca recibe
   «salir». Una pieza que cuente entradas y salidas (un cronómetro de calentado) se puede desfasar.
5. **Dos objetos caben en el mismo lugar (comprobado).** Dos objetos puestos en la misma superficie quedan
   encimados en el mismo punto y `revisar()` no lo marca. Hoy solo lo evita la página con `acepta`.
6. **Al poner, el objeto brinca al centro de la superficie (comprobado):** hasta 4.5 cm de golpe en mi prueba.
   Es `centra`, activo por omisión. Se ve raro con superficies grandes (un azulejo).
7. **La mano es dueña del giro del objeto.** Mientras está en la mano, cada cuadro se reescribe `rotation.z` (para
   el temblor). Una pieza que necesite inclinar lo que se sostiene (verter de un tubo) no puede.
8. **Con algo en la mano la página dibuja sin parar.** `cuadro()` regresa «se movió» siempre que hay algo en la mano,
   y el agarre pegado permite dejarlo ahí minutos. Es batería en el cel. Además cada cuadro se miden cajas del
   modelo y se piden las zonas varias veces; con la página de prueba no pesa, con un modelo real no se ha medido.
9. **Doble toque para soltar.** Es fácil de hacer sin querer (ya pasó con dos correcciones finas) y soltar en el
   aire tira el objeto. Con el botón «Soltar» siempre a la vista, vale preguntarle a Gato si el doble toque se queda.
10. **Cámara baja.** A 3° sobre la mesa, un pixel de dedo pide unos 2 cm de fondo; a 1.5°, 4 cm (comprobado, con la
    cámara a 60 cm). Abajo de 1.15° el dedo ya no mueve nada y la mano no avisa. La velocidad de mano evita el
    brinco, pero ahí no se puede afinar.
11. **Cosas menores.** `quitar()` no libera geometrías ni materiales ni avisa a la cámara. Si `activo()` pasa a falso
    con algo en la mano, la flecha y «Soltar» siguen en pantalla. Para apoyar solo cuenta el centro del objeto: puede
    quedar con media base fuera de la superficie. En iPhone no hay vibración: el aviso queda en temblor y texto.

## Qué falta probar

- **Mouse.** Toda la suite de Chrome usa toques a 360 × 640. No hay prueba de botón derecho para girar, de la rueda,
  ni de soltar el botón fuera de la ventana (riesgo 2).
- **Una pieza real.** Solo existe la página de prueba, con figuras simples. Falta medir cuadros por segundo con un
  modelo de verdad en la mano y ver si la cámara de la pieza (viajes, «Conocer») convive con la mano.
- **Otros anchos.** Solo 360. Faltan 390, 412 y PC, sobre todo dónde cae la flecha junto a la orilla y junto a
  «Soltar».
- **Reinicio y cambio de modo con algo en la mano** (riesgo 3), y perder el foco a medio gesto.
- **Zonas pegadas o encimadas y dos objetos en la misma superficie** (riesgos 4 y 5): no hay caso en la regresión.
- **Cruzar la orilla de una superficie a baja altura** (riesgo 1): el mono revisa posiciones válidas, no brincos.
- **Cámara baja:** hay una prueba «de lado», pero solo mira que el objeto vaya a la derecha, no cuánto se pasa.
- **Teclado solo:** tomar, llevar, bajar y soltar sin dedo ni mouse, de principio a fin.
- **Un cel de verdad.** Gato ya probó que no se suelta; falta iPhone (sin vibración) y un Android de gama baja.
- **Valores reales.** Las alturas y tiempos de la página de prueba no están medidos (A ya lo anota).
