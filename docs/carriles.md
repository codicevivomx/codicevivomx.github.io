# Tablero de carriles

Reglas en [metodo-paralelo.md](metodo-paralelo.md). Cada sesión lee este tablero al empezar y actualiza su fila al
terminar. Máximo 3 carriles a la vez.

Mientras A no se fusione a main, este tablero y las reglas solo existen en la carpeta de A: el carril B los lee
(y actualiza su fila) en `C:\Users\Gato\Documents\biblioteca-infografias\docs\`. Después de la fusión, B trae main
y los usa desde su propia carpeta.

| Carril | Rama | Carpeta | Archivos que posee | Encargo actual | Estado | Pedidos al núcleo |
|---|---|---|---|---|---|---|
| A | `demo/microscopio` | `C:\Users\Gato\Documents\biblioteca-infografias` | `plantilla/interactivos/microscopio-demo/`, `plantilla/modelos/microscopio/`, `docs/microscopio-tutorial.md` y el **núcleo** (`tema.css`, `tema.js`, `npr.js`, `sonido.js`, `docs/estandar-instrumentos.md`, kit cuando exista) · puerto 8001 | Laminillas al máximo, fase 1: planos de enfoque, «Señalar» y guía por laminilla ✔ | Commit de la fase 1 sin push sobre `origin/demo/microscopio` (PR #25 abierto). Ver «Notas para retomar — A» | — |
| B | `biblioteca/catalogo` (desde main) | `C:\Users\Gato\Documents\biblioteca-B` | `plantilla/biblioteca/` (nueva) · puerto 8002 | «Biblioteca»: fusión v3 + producto (escenario oscuro del microscopio, «Lo que verás», lista numerada) con dos caminos: «Abrir el microscopio» (alumno) y «Soy maestro» → ficha docente `maestros/<id>.html`, armada desde el campo `docente` de `catalogo.json` y lista para imprimir en carta. Ícono de pestaña `icono-amoxtli.png` («A» blanca en Unbounded sobre cuadro grana) como pata derecha; de `muestrario/icono/`). Marca «Amoxtli» desde `catalogo.json` | «Lo que verás» se usa: la foto de cebolla arranca desenfocada y se enfoca girando una perilla (el micrométrico, SVG con los colores del dibujo, pegada al aro del ocular) con dedo, mouse, rueda o teclado; el foco está a media carrera y si te pasas se desenfoca; clic = vibración, sin sonido. Al enfocar sale el «logro» con «Abrir el microscopio». Textos en `vista.enfoque` del catálogo; código en `enfoque.js` (≈ 9 KB con su CSS, sin three.js ni la demo). «Lo que viene» ya es plan: cada pieza de `catalogo.json` lleva `estado` («en desarrollo», «en diseño» o «planeado»; «listo» sigue para lo que abre) y `mes` opcional (vacío = no se muestra). Cada renglón muestra punto + estado (lleno en color de la materia / contorno / gris) y el mes a la derecha; dentro de cada materia, en orden de estado (desarrollo, diseño, planeado); bajo el título, el conteo calculado del catálogo. Solo se ve el filtro de materia (en cel, una fila que se desliza de lado); el de estado queda oculto en el código, como grado y tipo. Sin la línea «N piezas en camino» (queda solo para lector de pantalla). Para mover una pieza basta cambiar su `estado` o `mes` en el catálogo. Logo A-quetzal en pausa; retomar calcando dibujo de Gato. En uso la «A» simple (blanca en Unbounded sobre cuadro grana, `muestrario/icono/anterior-a-grana.png`). Todas las versiones de plumas siguen guardadas en `muestrario/icono/` (`ala/`, `barbas/`, `estela-suelta/`, `quetzal-v1/`, `quetzal-v2/` y la v3 en la raíz de esa carpeta). Ficha docente del microscopio completa. Prueba `pruebas/captura.mjs` en verde. Respaldos: `respaldo-v3-retocada/`, `respaldo-v3/`, `respaldo-producto/`, `respaldo-vidrio/`, `respaldo-oscuro/`; muestrarios en `muestrario/`; las 3 direcciones exploradas siguen en `direcciones/` (se pueden borrar) | La página usa Unbounded + Hanken Grotesk de `assets/fuentes/` y su paleta (tinta #111318, grana, jade, azul maya, ocre) en `biblioteca.css`, sin nada del núcleo. Pedidos: 1) si la marca adopta esta tipografía y paleta, un `base.css` del núcleo con ambas para que demo y Biblioteca no las repitan; 2) una `portada.webp` del microscopio más grande (≈1440 px de alto, fondo transparente): la actual mide 720 × 1008 y a 2× se ve un poco suave. Respuesta de A (7 dic): ✔ Fuente (Instrument Sans) y valores base (`--ui`, paleta crema, `--arriba`/`--abajo`, box-sizing) movidos de `demo.css` a `tema.css` (hecho por A, 7 dic): enlazar `../interactivos/microscopio-demo/tema.css` |

## Notas para retomar — A (fase 1 de laminillas)

- **Hecho:** planos de enfoque (2–3 por laminilla, Dibujo y Realista, 10× y 40×), botón «Señalar» en el ocular y guía
  por laminilla en el cajón. Datos de cada laminilla en `microscopio-demo/laminillas/<id>.js` (módulo, import dinámico);
  reglas de señales y colocación en `senalar.js`. Cómo agregar una: estándar, «Laminilla nueva».
- **Pruebas:** `SOLO=laminillas` (con `PARTE=1|2|3`) en `captura-demo.mjs`. La de «inercia del macro al soltar» ya no
  depende de la carga de la PC (suelta en el mismo turno del último movimiento).
- **Siguiente (fase 2, por definir):** más laminillas con el mismo formato; señales con toque (ficha de la estructura).

## Notas para retomar — A (7 dic)

- **Hecho en esta sesión:**
  - cambio de laminilla desde el ocular;
  - arranque ligero (texturas, créditos y fotos a demanda; modelo desde la portada);
  - aviso «No hay laminilla» en el ocular;
  - crédito corto de diatomeas;
  - merge de origin/main (PR #25 sin conflicto);
  - Guíame compacta en cel (`e406128`);
  - fuente y variables base a `tema.css` (`d7c9b91`).
- **Sin push:** `e406128` y `d7c9b91` (más este commit). El push lo pide Gato.
- **Pruebas:** `node plantilla/modelos/microscopio/fuentes/captura-demo.mjs <salida>`.
  - Grupos con `SOLO=`: muestras | usabilidad | alternativos | revolver | urgente…
  - Puerto 8001; Chrome en `PUERTO + 1336`; temporales en `%TEMP%\carril-A\`.
  - Último resultado: usabilidad 57/0, alternativos 32/32.
- **Pendiente:**
  - La prueba «inercia del macro al soltar» falla a veces cuando la PC está cargada (es por el tiempo, no por el código); si falla, repetir el grupo.
  - Al fusionar el PR #25: marcar el microscopio en `docs/temas.md` (regla: no antes de integrar).
- **Guíame en cel (< 600 px):**
  - barra «n/12» y pastilla (clase `.minimizada`; `.mini` es del mini ocular);
  - `cuidarTarjeta` la baja o la minimiza si tapa el control;
  - ganchos de prueba: `__demo.irPaso(k)` y `__demo.tarjeta()`.
- **Núcleo:** `tema.css` tiene la fuente, `:root` (paleta crema, `--ui`, `--arriba`/`--abajo`) y los estilos A/B. En `demo.css` solo va lo del microscopio. `tema.css` carga después de `demo.css`.
- **Detalle de la demo:** `docs/microscopio-tutorial.md` (sección «Demo»).
- **Reglas que siguen vigentes:**
  - nunca agregar `css-prensa.txt` (sin rastrear);
  - fotos solo CC0 / CC BY / CC BY-SA, con crédito;
  - 60 fps;
  - pedir OK antes de borrar archivos.
