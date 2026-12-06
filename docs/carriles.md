# Tablero de carriles

Reglas en [metodo-paralelo.md](metodo-paralelo.md). Cada sesión lee este tablero al empezar y actualiza su fila al
terminar. Máximo 3 carriles a la vez.

Mientras A no se fusione a main, este tablero y las reglas solo existen en la carpeta de A: el carril B los lee
(y actualiza su fila) en `C:\Users\Gato\Documents\biblioteca-infografias\docs\`. Después de la fusión, B trae main
y los usa desde su propia carpeta.

| Carril | Rama | Carpeta | Archivos que posee | Encargo actual | Estado | Pedidos al núcleo |
|---|---|---|---|---|---|---|
| A | `demo/microscopio` | `C:\Users\Gato\Documents\biblioteca-infografias` | `plantilla/interactivos/microscopio-demo/`, `plantilla/modelos/microscopio/`, `docs/microscopio-tutorial.md` y el **núcleo** (`tema.css`, `tema.js`, `npr.js`, `sonido.js`, `docs/estandar-instrumentos.md`, kit cuando exista) · puerto 8001 | Demo del microscopio (§12, arranque ligero, laminillas) | Listo para PR a main | — |
| B | `biblioteca/catalogo` (desde main) | `C:UsersGatoDocumentsiblioteca-B` | `plantilla/biblioteca/` (nueva) · puerto 8002 | «Biblioteca»: página de producto con la tipografía v3 (Unbounded + Hanken Grotesk, tinta #111318): barra fija translúcida, escenario carbón con el microscopio, «Lo que verás» (foto por el ocular + 3 datos reales de la demo), «Lo que viene» en tarjetas; sin grana. Marca «Amoxtli» desde `catalogo.json` | Encargo B · Biblioteca premium: hecho, prueba `pruebas/captura.mjs` en verde (incluye carga en cel), capturas en `capturas/`, respaldo de b7c3a64 en `respaldo-v3/`. Anterior: v3 en la página principal (b7c3a64); Encargo B · muestrario de tipografías: 4 versiones en `plantilla/biblioteca/muestrario/` (v1 Familjen, v2 Schibsted, v3 Unbounded + Hanken, v4 Funnel), capturas en `muestrario/capturas/`, prueba `pruebas/muestrario.mjs`; fuentes OFL nuevas en `assets/fuentes/` (fuera de mi carpeta, por encargo). Gato elige una. Página principal: lista para revisión (capturas en `plantilla/biblioteca/capturas/`; prueba: `node plantilla/biblioteca/pruebas/captura.mjs`). Respaldo de la versión oscura en `respaldo-oscuro/`; las 3 direcciones exploradas siguen en `direcciones/` (se pueden borrar) | 1) La página nueva es clara y ya no enlaza `tema.css` (solo trae estilos A/B de la demo); usa la fuente Instrument Sans del núcleo y repite en `biblioteca.css` la paleta base (papel, añil, grana) que hoy vive en `demo.css`: convendría un `base.css` del núcleo con fuente y paleta. |
