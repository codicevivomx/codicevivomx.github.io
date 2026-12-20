# C · microscopio deluxe, detalles · 20 dic 2026

Rama `piezas/deluxe-detalles` → `main`. La abre y la fusiona Gato. El filtro azul se queda realista
(`FILTRO_OPACO = False`).

## Qué trae

1. **Franja de la etiqueta del aceite:** ahora es rojo parejo, como el anillo del 4×; antes iba degradada de rojo a
   rosa.
2. **Brazo y base sin manchas cafés** en el cuadro de la zona de la luz. Eran sombras del condensador y del carro con
   la orilla borrosa. En la hoja, el brazo y la base se pintan solo con su forma, sin sombras proyectadas.
3. **Punta del 40× vista de lado:** la media luna oscura era real, no un cuadro viejo. Las aristas de la punta no
   eran duras: la llamada que las marcaba no existe en Blender 5.2 y se saltaba sin avisar. Ahora las aristas duras
   van **solo en las puntas retráctiles** del 40× y el 100×. En todo el modelo, el 4× perdía sus bandas (segunda
   revisión de Gato); ya las recuperó.
4. **Metal:** brilla solo en bandas; ya no lleva el punto blanco redondo en el 4× ni en el 100×.
5. **Frasco de aceite:** está adelante a la izquierda de la base y no tapa nada en el frente, el lado ni el 3/4. En la
   hoja sale solo en esas tres vistas y en su cuadro; en los de cerca se esconde (antes asomaba bajo el 10×). Ya está
   avisado a A en `docs/carriles/C.md`.

Mismos 26 nodos y pivotes; 123.5 k triángulos y 493 KB (el tope es 250 k y 600 KB). **La página todavía no carga el
deluxe.**

**Hoja de los cuadros que cambian:** `docs/fidelidad/microscopio-detalles-hoja.webp`. La hoja completa
(`microscopio-deluxe-hoja.webp`, 18 cuadros) también quedó al día y la revisé entera.

## Cambios que no se pidieron

Comparé la hoja completa contra la del PR #81, cuadro por cuadro.

- **Brazo y base sin sombras proyectadas:** en el revólver, las perillas del carro y el 100× de cerca, el brazo del
  fondo se ve claro donde antes tenía la sombra café del cabezal o de la platina. Su propio sombreado de forma se
  mantiene (el lado de atrás sigue en su tono de sombra).
- **Puntas desde abajo:** las puntas del 40× y el 100× tienen las orillas un poco más nítidas.
- **Encuadre:** el frente, el lado y el 3/4 cambiaron porque el frasco se movió.
- **100× de cerca:** el bloque negro de abajo ya estaba en el PR #81; es parte del microscopio, no el frasco.

Fuera de eso, los cuadros son iguales: el ocular, el tope, el iris y las dos laminillas no cambian.

## Qué revisar (≈ 2 min, sin celular)

Abre la hoja de detalles y revisa el 4×, el 10×, el 40× y el 100× de cerca, el revólver, la zona de la luz, el lado y
el 3/4.

## Riesgos

- Las aristas duras solo tocan las dos puntas retráctiles. El GLB volvió a 493 KB.
- `ACEITE_POS` de la página ya no coincide con el frasco del deluxe. A tiene que quitar `crearAceite()` al
  cargarlo (está avisado).
- Sin sombras proyectadas sobre la base, las piezas se ven un poco menos asentadas en los cuadros de cerca.
