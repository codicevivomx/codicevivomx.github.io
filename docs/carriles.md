# Tablero de carriles

Reglas en [metodo-paralelo.md](metodo-paralelo.md). Cada sesión lee este tablero al empezar y actualiza su fila al
terminar. Máximo 3 carriles a la vez.

Mientras A no se fusione a main, este tablero y las reglas solo existen en la carpeta de A: el carril B los lee
(y actualiza su fila) en `C:\Users\Gato\Documents\biblioteca-infografias\docs\`. Después de la fusión, B trae main
y los usa desde su propia carpeta.

| Carril | Rama | Carpeta | Archivos que posee | Encargo actual | Estado | Pedidos al núcleo |
|---|---|---|---|---|---|---|
| A | `demo/microscopio` | `C:\Users\Gato\Documents\biblioteca-infografias` | `plantilla/interactivos/microscopio-demo/`, `plantilla/modelos/microscopio/`, `docs/microscopio-tutorial.md` y el **núcleo** (`tema.css`, `tema.js`, `npr.js`, `sonido.js`, `docs/estandar-instrumentos.md`, kit cuando exista) · puerto 8001 | Demo del microscopio (§12, arranque ligero, laminillas) | Listo para PR a main | — |
| B | `biblioteca/catalogo` (desde main) | `C:\Users\Gato\Documents\biblioteca-B` | `plantilla/biblioteca/` (nueva) · puerto 8002 | «Biblioteca»: catálogo (`catalogo.json`, 27 piezas) y página con tarjetas, filtros y búsqueda | Maqueta lista, en espera del visto bueno de Gato (pruebas: `node plantilla/biblioteca/pruebas/captura.mjs`) | 1) Pasar a `tema.css` (o a un `base.css` del núcleo) el `@font-face` de Instrument Sans y los valores base (`--ui`, paleta crema): hoy viven en `demo.css` y la Biblioteca los repite en `biblioteca.css`. |
