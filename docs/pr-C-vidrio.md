# C · microscopio deluxe, vidrio · 20 dic 2026

Rama `piezas/deluxe-vidrio` → `main`. La abre y la fusiona Gato.

## Qué trae

1. **Vidrio de la laminilla y del cubreobjetos** (en la hoja): sobre la platina negra se ve casi negro, con reflejos
   en diagonal y el canto verdoso. Ya no parece esmerilado. El vidrio deja pasar lo de atrás teñido con su color, en
   vez de mezclarse con gris.
2. **Cebolla:** ámbar, como tiñe el lugol, y sigue translúcida: la luz de abajo la atraviesa.
3. **Lente frontal** del 4×, 10×, 40× y 100×: un círculo centrado en la punta, de su radio real.
4. **Filtro azul:** la media luna oscura (el condensador visto a través del filtro) se queda por ahora.
   **Decide Gato:** para hacerlo opaco, poner `FILTRO_OPACO = True` en
   `plantilla/modelos/microscopio/fuentes/armar-deluxe.py` y correr `exportar-deluxe.sh`.
5. **Aceite de inmersión:** frasco gotero de 30 mL modelado en el deluxe (nodo `micro_aceite`), anotado en el
   inventario de `docs/auditoria-tacto.md`. El procedimiento de la gota para A está en `docs/carriles/C.md`; la gota
   nunca aparece sola.

Mismos 26 nodos y pivotes; `micro_aceite` es nuevo y está avisado a A. Quedó en 123.5 k triángulos y 489 KB; el tope
es 250 k y 600 KB. **La página todavía no carga el deluxe.**

**Hoja (solo los cuadros que cambian):** `docs/fidelidad/microscopio-vidrio-hoja.webp`. La hoja completa
(`microscopio-deluxe-hoja.webp`, 18 cuadros) también quedó al día.

## Qué revisar (≈ 3 min, sin celular)

Abre la hoja del vidrio y revisa las dos laminillas, las puntas desde abajo, el frasco y el iris con el filtro.
Decide `FILTRO_OPACO`.

## Riesgos

- Nada de la página cambia. Los reflejos del vidrio son pintura de la hoja: en la página dependen de cómo Tlahcuilo
  pinte `vidrio`.
- El frasco del deluxe y el que arma `crearAceite()` quedarían encimados si A carga el deluxe sin quitar el suyo
  (está avisado).

## Commits

`03aaea2` modelo · `2b89557` hoja · y el de este documento, la nota para A y el inventario.
