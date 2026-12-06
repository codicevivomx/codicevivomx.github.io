# Tablero de carriles

Reglas en [metodo-paralelo.md](metodo-paralelo.md). Cada sesión lee este tablero al empezar y actualiza su fila al
terminar. Máximo 3 carriles a la vez.

Mientras A no se fusione a main, este tablero y las reglas solo existen en la carpeta de A: el carril B los lee
(y actualiza su fila) en `C:\Users\Gato\Documents\biblioteca-infografias\docs\`. Después de la fusión, B trae main
y los usa desde su propia carpeta.

| Carril | Rama | Carpeta | Archivos que posee | Encargo actual | Estado | Pedidos al núcleo |
|---|---|---|---|---|---|---|
| A | `demo/microscopio` | `C:\Users\Gato\Documents\biblioteca-infografias` | `plantilla/interactivos/microscopio-demo/`, `plantilla/modelos/microscopio/`, `docs/microscopio-tutorial.md` y el **núcleo** (`tema.css`, `tema.js`, `npr.js`, `sonido.js`, `docs/estandar-instrumentos.md`, kit cuando exista) · puerto 8001 | Demo del microscopio (§12, arranque ligero, laminillas) | Listo para PR a main | — |
| B | `biblioteca/catalogo` (desde main) | `C:UsersGatoDocumentsiblioteca-B` | `plantilla/biblioteca/` (nueva) · puerto 8002 | «Biblioteca»: v3 simple (b7c3a64) con retoques: menos aire bajo la intro, texto centrado con el dibujo, foto del ocular más grande con aro, fila de 3 datos reales de la demo, íconos de línea en el color de su materia; botón grana. Toque mexicano sutil: glifo propio (`glifo.svg`, también ícono de pestaña), «Amoxtli: libro, en náhuatl.», franja grana arriba y «Hecho en México» en el pie. Marca «Amoxtli» desde `catalogo.json` | Encargo B · Toque mexicano sutil: hecho, prueba `pruebas/captura.mjs` en verde, capturas en `capturas/`; 3 propuestas de glifo en `muestrario/glifo/` (en uso la 2, «cartucho»; Gato decide). Antes: Vuelta a la v3 con retoques: hecho, prueba `pruebas/captura.mjs` en verde, capturas en `capturas/`. Respaldos: `respaldo-v3/` (b7c3a64 sin retoques), `respaldo-producto/` (0b60b81), `respaldo-vidrio/` (3c3a6ac, con sus capturas e `iconos/`), `respaldo-oscuro/`; muestrario en `muestrario/`; las 3 direcciones exploradas siguen en `direcciones/` (se pueden borrar) | La página usa Unbounded + Hanken Grotesk de `assets/fuentes/` y su paleta (tinta #111318, grana, jade, azul maya, ocre) en `biblioteca.css`, sin nada del núcleo. Pedidos: 1) si la marca adopta esta tipografía y paleta, un `base.css` del núcleo con ambas para que demo y Biblioteca no las repitan; 2) una `portada.webp` del microscopio más grande (≈1440 px de alto, fondo transparente): la actual mide 720 × 1008 y a 2× se ve un poco suave. |
