# Relevo de D (motores, molde e integración) · 31 dic 2026

Lo anterior, completo: `docs/relevo/archivo/D.md`. Búscalo solo si hace falta.

## Dónde
- **Rama:** `integracion/comodidad`. Ya contiene a `integracion/ronda-4`.
- Se trabaja en una copia propia (`git worktree add` y `npm ci`), nunca en `biblioteca-infografias` ni en las de otros.

## Encargo vigente (Gato, 31 dic): el microscopio en main el domingo 3, antes de las 6 p. m.
1. **Unido:** A `99edccf3`, F `37948967`, C `f6e74778` (solo su medidor; la postura nueva del diafragma no se conecta).
2. **Portada B y foto de carga:** `microscopio-demo/entrada.js` y el principio de `index.html`. La foto se queda hasta que el 3D está dibujado detrás, en el mismo lugar. Solo se pide la foto que toca. `portada.webp` (la crema) sigue para las unidades y la interfaz de antes. Las cuatro fotos se repitieron con el cable puesto; las de Diseño están en `amoxtli-reunion\comodidad\Diseno-portada-d9147110`. Foto «de pie»: sale con `?directo=1`, que ninguna página usa todavía. Velo, rueda y tiempos los puso D: no se encontró `portada-microscopio.md`.
3. **Cable enchufado** (opción b, caja gris clara): los tres modelos, su sombra en `demo.js` y la regla `esCable` en `cable.js`. Visto de cerca: la caja asienta entera en la mesa.
4. **Unión final preparada, sin hacer:** `docs/para-main.md` (orden, choques, renglones que tocó D, la morada y lo que falta). Une Gato.
5. **Herramienta nueva:** `foto-entrada.mjs fotos | prueba`. Si cambian la mesa, `llegas`, el modelo o la tinta, las fotos se repiten.
6. **Pruebas de D:** la de la crema medía `portada.webp` aunque nadie la pidiera; ya mide la foto que se ve.

## Siguiente paso
Cuando A, B y F (miniaturas) cierren y Gato lo pida: la unión final, en el orden de `docs/para-main.md`. Antes, Gato dice si la postura nueva del diafragma entra: A ya la trae. Registrar en `suites-cambiadas.mjs` `foto-entrada prueba`, y `probar-explorar` y `probar-fotos-ocular` de A.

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
