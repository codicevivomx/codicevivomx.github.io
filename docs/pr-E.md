# E · amatl y tlamatini · 23 dic 2026

Rama `motores/amatl` → `main`. El PR lo abre Gato.

**Qué trae**

- **Amatl, el cuaderno del alumno:** guarda dibujos, fotos del ocular, mediciones y descubrimientos. Todo queda en el
  aparato, sin nombre ni cuenta. Se puede borrar e imprimir. «Terminar clase» lo deja limpio para el siguiente alumno.
- **Tlamatini:** un misterio al abrir, una predicción antes del experimento y la comparación con lo que pasó. Sin puntos,
  rachas ni reloj.
- **Página de prueba:** `plantilla/interactivos/amatl/`.
- **Documentos:** diseño y cómo conectar las piezas (`docs/amatl-tlamatini.md`), revisión de Ollin 2
  (`docs/revision-ollin2-por-E.md`).

**Qué no cambia:** ninguna pieza está conectada, y lo guardado por la célula y el paramecio en `cv-cuaderno` se conserva.

**Qué probar en tu cel (5 min)**

1. Abre la página, toca «Investigar» y sigue los pasos. Predice mal a propósito: el texto no debe sentirse como regaño.
2. Toca «Dibujar», haz dos trazos y toca «Deshacer»: debe quitar solo el último.
3. Guarda una foto, cierra el navegador y vuelve: debe seguir ahí.
4. Pon modo avión con la página abierta y guarda otra.
5. «Mi cuaderno» → «Terminar clase» → «Dejar limpio»: pide confirmar y queda vacío.

**Al fusionar:** ya trae `main` en `480c941a` y sus armados. Si `main` avanza, traerlo y correr `npm run armar`; no resolver
`armado/` a mano.

**Pruebas**

- Amatl y Tlamatini: 137 revisiones a 360, 390, 412 y 16:9, todo bien.
- Kit y las 12 piezas: sin fallas nuevas atribuibles a este cambio.
- Fallas que ya estaban en `main`: `probar-navegacion` (1), `probar-agarre` (5), `revisar:manifiesto` (9), y en la prensa la
  tarjeta de Guíame a 360 px y la manguera. Intermitentes también en `main`: vacunas a 360 y 390 px y mechero a 16:9.
- La cámara de separación en «secar» también ya estaba: en GitHub sale siempre en `main`.
- Salió una vez en esta rama, no se repitió y no se vio en `main`: pH, «agarrar la tira por la zona». Causa sin encontrar.
- Sin probar: celular real, Safari y Firefox.

Detalle en `docs/carriles/E.md`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
