# C · microscopio deluxe, detalles · 20 dic 2026

Rama `piezas/deluxe-detalles` → `main`. La abre y la fusiona Gato. El filtro azul se queda realista
(`FILTRO_OPACO = False`).

## Qué trae

1. **Franja de la etiqueta del aceite:** ahora es rojo parejo, como el anillo del 4×; antes iba degradada de rojo a
   rosa.
2. **Brazo sin manchas cafés** en el cuadro de la zona de la luz. Eran sombras del condensador y del carro con la
   orilla borrosa. En la hoja, el brazo se pinta solo con su forma, limpio como la base.
3. **Punta del 40× vista de lado:** la media luna oscura era real, no un cuadro viejo. Las aristas de la punta no
   eran duras: la llamada que las marcaba no existe en Blender 5.2 y se saltaba sin avisar. Al marcarlas, la punta se
   ve limpia en el 40× y en el 100×.
4. **Metal:** brilla solo en bandas; ya no lleva el punto blanco redondo en el 4× ni en el 100×.
5. **Frasco de aceite:** está adelante a la izquierda de la base y no tapa nada en el frente, el lado ni el 3/4. Ya
   está avisado a A en `docs/carriles/C.md`.

Mismos 26 nodos y pivotes; 123.5 k triángulos y 520 KB (el tope es 250 k y 600 KB). **La página todavía no carga el
deluxe.**

**Hoja de los cuadros que cambian:** `docs/fidelidad/microscopio-detalles-hoja.webp`. La hoja completa
(`microscopio-deluxe-hoja.webp`, 18 cuadros) también quedó al día y la revisé entera.

## Qué revisar (≈ 2 min, sin celular)

Abre la hoja de detalles y revisa el lado y el 3/4 (el frasco), el 4×, el 40× y el 100× de cerca, el aceite y la zona
de la luz.

## Riesgos

- Las aristas duras tocan todas las mallas nuevas del deluxe, no solo la punta. Los demás cuadros se ven más nítidos;
  el GLB creció 31 KB.
- `ACEITE_POS` de la página ya no coincide con el frasco del deluxe. A tiene que quitar `crearAceite()` al cargarlo
  (está avisado).
