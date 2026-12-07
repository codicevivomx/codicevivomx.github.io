# Tablero de carriles

Reglas en [metodo-paralelo.md](metodo-paralelo.md). Cada sesión lee este tablero al empezar y actualiza su fila al
terminar. Máximo 3 carriles a la vez.

Mientras A no se fusione a main, este tablero y las reglas solo existen en la carpeta de A: el carril B los lee
(y actualiza su fila) en `C:\Users\Gato\Documents\biblioteca-infografias\docs\`. Después de la fusión, B trae main
y los usa desde su propia carpeta.

| Carril | Rama | Carpeta | Archivos que posee | Encargo actual | Estado | Pedidos al núcleo |
|---|---|---|---|---|---|---|
| A | `demo/microscopio` | `C:\Users\Gato\Documents\biblioteca-infografias` | `plantilla/interactivos/microscopio-demo/`, `plantilla/modelos/microscopio/`, `docs/microscopio-tutorial.md` y el **núcleo** (`tema.css`, `tema.js`, `npr.js`, `sonido.js`, `docs/estandar-instrumentos.md`, kit cuando exista) · puerto 8001 | Demo del microscopio (§12, arranque ligero, laminillas) | Listo para PR a main | — |
| B | `biblioteca/catalogo` (desde main) | `C:UsersGatoDocumentsiblioteca-B` | `plantilla/biblioteca/` (nueva) · puerto 8002 | «Biblioteca»: fusión v3 + producto (escenario oscuro del microscopio, «Lo que verás», lista numerada) con dos caminos: «Abrir el microscopio» (alumno) y «Soy maestro» → ficha docente `maestros/<id>.html`, armada desde el campo `docente` de `catalogo.json` y lista para imprimir en carta. Ícono de pestaña provisional `icono-amoxtli.png`. Marca «Amoxtli» desde `catalogo.json` | Encargo B · Dos caminos (alumno y maestro): hecho, prueba `pruebas/captura.mjs` en verde, capturas en `capturas/`. Falta el contenido de la ficha del microscopio (duración, usos, actividad, logros: hoy «[por definir]»). Respaldos: `respaldo-v3-retocada/`, `respaldo-v3/`, `respaldo-producto/`, `respaldo-vidrio/`, `respaldo-oscuro/`; muestrarios en `muestrario/`; las 3 direcciones exploradas siguen en `direcciones/` (se pueden borrar) | La página usa Unbounded + Hanken Grotesk de `assets/fuentes/` y su paleta (tinta #111318, grana, jade, azul maya, ocre) en `biblioteca.css`, sin nada del núcleo. Pedidos: 1) si la marca adopta esta tipografía y paleta, un `base.css` del núcleo con ambas para que demo y Biblioteca no las repitan; 2) una `portada.webp` del microscopio más grande (≈1440 px de alto, fondo transparente): la actual mide 720 × 1008 y a 2× se ve un poco suave. |
