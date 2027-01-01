# Relevo de D (motores, molde e integración) · 31 dic 2026

Lo anterior, completo: `docs/relevo/archivo/D.md`. Búscalo solo si hace falta.

## Dónde
- **Rama:** `integracion/comodidad`. Ya contiene a `integracion/ronda-4`.
- Se trabaja en una copia propia (`git worktree add` y `npm ci`), nunca en `biblioteca-infografias` ni en las de otros.

## Encargo vigente (Gato, 31 dic): el microscopio en main el domingo 3, antes de las 6 p. m.
1. **Unido:** `motores/ver-por-dentro` hasta `7bae6c73` y `piezas/oficio-manos` hasta `b4a81fba`. El modelo del microscopio (`modelos/microscopio`) trae el cable enchufado; la práctica todavía no: lo pasa A.
2. **CLAUDE.md:** regla 16 «Gasto» y cambio en «Antes de trabajar». Ojo: en `Documents\CLAUDE.md` la 16 es otra («mejorar el aspecto no es cambiar el diseño») y «Gasto» va sin número.
3. **Pruebas de D corregidas:** comodidad (52 de 52 casos en Chrome), minijuego (29 de 29) y cuadro-vacio (las diez piezas).
4. **Lista para main:** `docs/para-main.md`. No une D: une Gato.
5. **Respaldo de Motor:** pesar-12 en `prototipos/motor-balanza`, `3b30506b`. Sin conectar.
6. **«Letra grande»:** `letra-grande.mjs`, dentro de la prueba de todas las piezas del molde. Para otra pieza: `probar-letra-grande.mjs`. El molde queda en rojo a 360 a propósito: el título no crece (`kit/ojos-y-manos.css:45`, de F).

## Siguiente paso
Unir lo último de A y C cuando digan que cerraron, correr las 12 revisiones, subir sin `[skip ci]` y actualizar `docs/para-main.md`.

## Después, sin empezar
- Regla 8 de Motor en `comodidad/pantalla.mjs`, y probar perillas girando alrededor de su centro.
- F21 de G (La sal), tope 17 de enero. `piezas/la-sal` no se une sin el sí de Gato.
- Pedidos de G al molde y mejoras del kit: en el archivo.

## Decisiones vigentes de Gato
- Nadie une nada sin su sí. Sin main, sin PR, sin forzar. No borrar archivos ni ramas.
- Acomodo ya probado: D lo sube y avisa. Aspecto, textos y formas nuevas: se preguntan.
- No tocar: `kit/cuaderno.js` y `kit/guiame.js` (E), `kit/tinta.js`, `kit/pieza/presenta.js` (G).

## Errores que costaron tiempo
- `suites-cambiadas.mjs` da la carpeta de capturas como primer dato: una prueba que espere ahí otra cosa falla solo en GitHub.
- Una página armada trae su propia copia de `kit/ajustes.js`: cambiar un ajuste importando el archivo no la mueve. Se usa `ponAjuste` de `letra-grande.mjs`.
- Los choques en `armado/` no se arreglan a mano: `git checkout --ours` y `npm run armar`.
- Una prueba nueva debe fallar con el código viejo. Una ficha de turno por chat.
