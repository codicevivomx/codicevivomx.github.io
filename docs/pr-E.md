# E · amatl y tlamatini · 24 dic 2026

Rama `motores/amatl` → `main`. El PR lo abre Gato.

**Qué trae**

- **Amatl, el cuaderno del alumno:** guarda dibujos, fotos del ocular, mediciones y descubrimientos. Todo queda en el
  aparato, sin nombre ni cuenta. Se puede borrar e imprimir. «Terminar clase» lo deja limpio para el siguiente alumno.
- **Tlamatini:** un misterio al abrir, una predicción antes del experimento y la comparación con lo que pasó. Sin puntos,
  rachas ni reloj.
- **Página de prueba:** `plantilla/interactivos/amatl/`.
- **Documentos:** diseño y cómo conectar las piezas (`docs/amatl-tlamatini.md`), revisión de Ollin 2
  (`docs/revision-ollin2-por-E.md`).

**Qué no cambia:** ninguna pieza está conectada, y lo guardado por la célula en `cv-cuaderno` se conserva.

**Qué probar en tu cel (5 min)**

1. Abre la página, toca «Investigar» y sigue los pasos. Predice mal a propósito: el texto no debe sentirse como regaño.
2. Toca «Dibujar», haz dos trazos y toca «Deshacer»: debe quitar solo el último.
3. Guarda una foto, cierra el navegador y vuelve: debe seguir ahí.
4. Pon modo avión con la página abierta y guarda otra.
5. «Mi cuaderno» → «Terminar clase» → «Dejar limpio»: pide confirmar y queda vacío.

**Al fusionar:** D también cambió `suites-cambiadas.mjs` y algunos armados. Quien fusione segundo trae `main` y corre
`npm run armar`.

**Pruebas:** PENDIENTE, se llena al correrlas.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
