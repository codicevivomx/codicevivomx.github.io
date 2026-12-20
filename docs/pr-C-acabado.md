# C · microscopio deluxe, acabado · 20 dic 2026

Rama `piezas/deluxe-acabado` → `main`. La abre y la fusiona Gato.

## Qué trae

Arreglos de la revisión contra la ficha de referencia, en `plantilla/modelos/microscopio/microscopio-deluxe.glb`:

1. **Tope de la platina:** ahora se lee como tornillo de cabeza moleteada con contratuerca. Va en una oreja de una
   sola pieza de la platina y topa con una ceja en escuadra atornillada al costado del brazo. Nada flota.
2. **Portafiltros:** abre hacia atrás, donde no hay nada abajo que se vea a través del filtro azul. El filtro es más
   opaco.
3. **«WF10×/18» del ocular:** claro, como el «10×». La hoja ya no le pone tinta a los grabados del modelo de detalle.
4. **10× y 40× de cerca:** cuadros nuevos para comprobar los grabados (0.25 y 0.65).
5. **Piel de cebolla:** membrana ámbar translúcida; la luz la atraviesa como al vidrio.
6. **Marca «Amoxtli»:** de 10 mm, en tinta café al frente de la base; se lee en la vista de frente.

Los mismos 26 nodos y pivotes (más `micro_portafiltros`, que ya venía de `piezas/laminilla`). Quedó en
115.1 k triángulos y 457 KB; el tope es 250 k y 600 KB. **La página todavía no carga el deluxe.**

**Hoja (solo los cuadros que cambian):** `docs/fidelidad/microscopio-acabado-hoja.webp`. La hoja completa
(`microscopio-deluxe-hoja.webp`, 16 cuadros) también quedó al día.

## Qué revisar (≈ 3 min, sin celular)

Abre la hoja del acabado y revisa el cuadro del tope, el del iris con el portafiltros abierto, la cebolla, el ocular
y la marca en el frente.

## Riesgos

- Nada de la página cambia (no carga el deluxe). A tiene la nota del giro nuevo del portafiltros (+1.6) en
  `docs/carriles/C.md`.
- Al bajar la platina del todo (−20 mm), la oreja del tope pasa cerca del cubo del macro; no está comprobado en
  movimiento.

## Commits

`43da7bb` modelo · `ec9d67b` hoja · y el de este documento y la nota para A.
