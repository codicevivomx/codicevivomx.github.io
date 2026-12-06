# Tablero de carriles

Reglas en [metodo-paralelo.md](metodo-paralelo.md). Cada sesión lee este tablero al empezar y actualiza su fila al
terminar. Máximo 3 carriles a la vez.

Mientras A no se fusione a main, este tablero y las reglas solo existen en la carpeta de A: el carril B los lee
(y actualiza su fila) en `C:\Users\Gato\Documents\biblioteca-infografias\docs\`. Después de la fusión, B trae main
y los usa desde su propia carpeta.

| Carril | Rama | Carpeta | Archivos que posee | Encargo actual | Estado | Pedidos al núcleo |
|---|---|---|---|---|---|---|
| A | `demo/microscopio` | `C:\Users\Gato\Documents\biblioteca-infografias` | `plantilla/interactivos/microscopio-demo/`, `plantilla/modelos/microscopio/`, `docs/microscopio-tutorial.md` y el **núcleo** (`tema.css`, `tema.js`, `npr.js`, `sonido.js`, `docs/estandar-instrumentos.md`, kit cuando exista) · puerto 8001 | Demo del microscopio (§12, arranque ligero, laminillas) | Listo para PR a main | — |
| B | `biblioteca/catalogo` (desde main) | `C:UsersGatoDocumentsiblioteca-B` | `plantilla/biblioteca/` (nueva) · puerto 8002 | «Biblioteca»: página principal en estilo «lámina editorial» (papel, añil y grana; Fig. 1 microscopio + Fig. 2 foto real del ocular; índice numerado por materia; Fraunces solo en títulos, lo demás Instrument Sans). Marca «Amoxtli» desde `catalogo.json` | Lista para revisión de Gato (capturas en `plantilla/biblioteca/capturas/`; prueba: `node plantilla/biblioteca/pruebas/captura.mjs`). Respaldo de la versión oscura en `respaldo-oscuro/`; las 3 direcciones exploradas siguen en `direcciones/` (se pueden borrar) | 1) La página nueva es clara y ya no enlaza `tema.css` (solo trae estilos A/B de la demo); usa la fuente Instrument Sans del núcleo y repite en `biblioteca.css` la paleta base (papel, añil, grana) que hoy vive en `demo.css`: convendría un `base.css` del núcleo con fuente y paleta. |
