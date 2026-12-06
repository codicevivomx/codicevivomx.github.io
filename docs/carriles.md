# Tablero de carriles

Reglas en [metodo-paralelo.md](metodo-paralelo.md). Cada sesión lee este tablero al empezar y actualiza su fila al
terminar. Máximo 3 carriles a la vez.

Mientras A no se fusione a main, este tablero y las reglas solo existen en la carpeta de A: el carril B los lee
(y actualiza su fila) en `C:\Users\Gato\Documents\biblioteca-infografias\docs\`. Después de la fusión, B trae main
y los usa desde su propia carpeta.

| Carril | Rama | Carpeta | Archivos que posee | Encargo actual | Estado | Pedidos al núcleo |
|---|---|---|---|---|---|---|
| A | `demo/microscopio` | `C:\Users\Gato\Documents\biblioteca-infografias` | `plantilla/interactivos/microscopio-demo/`, `plantilla/modelos/microscopio/`, `docs/microscopio-tutorial.md` y el **núcleo** (`tema.css`, `tema.js`, `npr.js`, `sonido.js`, `docs/estandar-instrumentos.md`, kit cuando exista) · puerto 8001 | Demo del microscopio (§12, arranque ligero, laminillas) | Listo para PR a main | — |
| B | `biblioteca/catalogo` (desde main) | `C:\Users\Gato\Documents\biblioteca-B` | `plantilla/biblioteca/` (nueva) · puerto 8002 | Catálogo de la biblioteca (por definir) | Sin empezar | ✔ Fuente (Instrument Sans) y valores base (`--ui`, paleta crema, `--arriba`/`--abajo`, box-sizing) movidos de `demo.css` a `tema.css` (hecho por A, 7 dic): enlazar `../interactivos/microscopio-demo/tema.css` |
