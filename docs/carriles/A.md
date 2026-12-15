
## Notas para retomar — A (diseño del motor de simulación; 15 dic)

- Entregado `docs/motor.md` (solo documento, sin código): estado, fórmulas, tiempo, API, pruebas a mano, migración y
  lo que emerge. Espera la revisión de Gato (fase 0).
- Fuentes abiertas y leídas ese día: NIST WebBook, OpenStax University Physics 2 (tablas 1.3–1.5), PubChem, LibreTexts
  (flamas) y SCHOTT DURAN. Flinn y ASU se tomaron de `modelos/mechero/datos.json` sin volver a abrirlas.
- Decisiones tomadas sin preguntar: datos físicos en `kit/mundo-datos.json` (no en `sustancias.json` de C);
  `mezcla.js` conserva su interfaz y delega el calor al mundo; paso fijo de 50 ms; 250 W y τ = 240 s quedan como
  calibración por medir, no como dato.
- Por verificar (sale en el documento): gasto de gas del mechero, mezcla del gas LP, porcelana, nicromo, latón, calor
  específico del borosilicato, flama amarilla, temperatura del rojo, presión local, autoignición del butano (287 o 365 °C).
- La estimación de costo por paso (5–20 µs) no está medida.
