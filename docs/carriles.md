# Tablero de carriles

Reglas en [metodo-paralelo.md](metodo-paralelo.md). Cada sesión lee este tablero al empezar y actualiza su fila al
terminar. Máximo 3 carriles a la vez.

Mientras A no se fusione a main, este tablero y las reglas solo existen en la carpeta de A: el carril B los lee
(y actualiza su fila) en `C:\Users\Gato\Documents\biblioteca-infografias\docs\`. Después de la fusión, B trae main
y los usa desde su propia carpeta.

| Carril | Rama | Carpeta | Archivos que posee | Encargo actual | Estado | Pedidos al núcleo |
|---|---|---|---|---|---|---|
| A | `demo/microscopio` | `C:\Users\Gato\Documents\biblioteca-infografias` | `plantilla/interactivos/microscopio-demo/`, `plantilla/modelos/microscopio/`, `docs/microscopio-tutorial.md` y el **núcleo** (`tema.css`, `tema.js`, `npr.js`, `sonido.js`, `docs/estandar-instrumentos.md`, kit cuando exista) · puerto 8001 | Demo del microscopio (§12, arranque ligero, laminillas) | Listo para PR a main | — |
| B | `biblioteca/catalogo` (desde main) | `C:UsersGatoDocumentsiblioteca-B` | `plantilla/biblioteca/` (nueva) · puerto 8002 | «Biblioteca»: `catalogo.json` (solo el microscopio «listo»; 8 «próximamente»; contenidos SEP oficiales del Programa Sintético Fase 6, 2024, con página) y página: microscopio destacado, mapa «Lo que viene», filtros y búsqueda, estilo B fijo | Rediseño: 3 direcciones en `plantilla/biblioteca/direcciones/` (A noche añil con 3D, B lámina de códice, C plano del laboratorio), capturas en `capturas/direcciones/`, prueba `pruebas/direcciones.mjs`; Gato elige una. Versión actual intacta: lista para revisión (capturas en `plantilla/biblioteca/capturas/`; prueba: `node plantilla/biblioteca/pruebas/captura.mjs`). Tarjetas de «Lo que viene» compactas y desplegables, solo búsqueda + Materia, marca en un solo lugar (catalogo.json) | 1) Pasar a `tema.css` (o a un `base.css` del núcleo) el `@font-face` de Instrument Sans y los valores base (`--ui`, paleta): hoy viven en `demo.css` y la Biblioteca los repite en `biblioteca.css`. |
