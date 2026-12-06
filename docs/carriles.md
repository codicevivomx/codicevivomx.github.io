# Tablero de carriles

Reglas en [metodo-paralelo.md](metodo-paralelo.md). Cada sesión lee este tablero al empezar y actualiza su fila al
terminar. Máximo 3 carriles a la vez.

Mientras A no se fusione a main, este tablero y las reglas solo existen en la carpeta de A: el carril B los lee
(y actualiza su fila) en `C:\Users\Gato\Documents\biblioteca-infografias\docs\`. Después de la fusión, B trae main
y los usa desde su propia carpeta.

| Carril | Rama | Carpeta | Archivos que posee | Encargo actual | Estado | Pedidos al núcleo |
|---|---|---|---|---|---|---|
| A | `demo/microscopio` | `C:\Users\Gato\Documents\biblioteca-infografias` | `plantilla/interactivos/microscopio-demo/`, `plantilla/modelos/microscopio/`, `docs/microscopio-tutorial.md` y el **núcleo** (`tema.css`, `tema.js`, `npr.js`, `sonido.js`, `docs/estandar-instrumentos.md`, kit cuando exista) · puerto 8001 | Demo del microscopio (§12, arranque ligero, laminillas) | Listo para PR a main | — |
| B | `biblioteca/catalogo` (desde main) | `C:UsersGatoDocumentsiblioteca-B` | `plantilla/biblioteca/` (nueva) · puerto 8002 | «Biblioteca»: página principal con la v3 del muestrario (títulos en Unbounded, lo demás en Hanken Grotesk; fondo blanco liso, tinta #111318, grana solo en el botón; Fig. 1 microscopio + Fig. 2 foto real del ocular; índice numerado por materia). Marca «Amoxtli» desde `catalogo.json` | Encargo B · v3 en la página principal: hecho, prueba `pruebas/captura.mjs` en verde, capturas en `capturas/`. Anterior: Encargo B · muestrario de tipografías: 4 versiones en `plantilla/biblioteca/muestrario/` (v1 Familjen, v2 Schibsted, v3 Unbounded + Hanken, v4 Funnel), capturas en `muestrario/capturas/`, prueba `pruebas/muestrario.mjs`; fuentes OFL nuevas en `assets/fuentes/` (fuera de mi carpeta, por encargo). Gato elige una. Página principal: lista para revisión (capturas en `plantilla/biblioteca/capturas/`; prueba: `node plantilla/biblioteca/pruebas/captura.mjs`). Respaldo de la versión oscura en `respaldo-oscuro/`; las 3 direcciones exploradas siguen en `direcciones/` (se pueden borrar) | 1) La página nueva es clara y ya no enlaza `tema.css` (solo trae estilos A/B de la demo); usa la fuente Instrument Sans del núcleo y repite en `biblioteca.css` la paleta base (papel, añil, grana) que hoy vive en `demo.css`: convendría un `base.css` del núcleo con fuente y paleta. |
