# Carril A

Solo el carril A edita este archivo. Índice y reglas: [../carriles.md](../carriles.md).

- **Rama:** `demo/microscopio`
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-infografias`
- **Archivos que posee:** `plantilla/interactivos/microscopio-demo/`, `plantilla/modelos/microscopio/`, `docs/microscopio-tutorial.md` y el **núcleo** (`tema.css`, `tema.js`, `npr.js`, `sonido.js`, `docs/estandar-instrumentos.md`, kit cuando exista) · puerto 8001
- **Encargo actual:** Estereoscópico + kit (en curso). Antes: laminillas fase 2 ✔ (`97290b3`)
- **Estado:** Fase 2 de laminillas en commit sin push (PR #25 abierto). Empezando el estereoscópico y el kit
- **Pedidos al núcleo:** —

## Notas para retomar — A (fase 2 de laminillas)

- **Hecho:** 4 laminillas nuevas (charco, sangre, yogur, nopal). Su dibujo está en `microscopio-demo/celulas2.js`, que se
  baja solo al elegir una de ellas o al abrir el cajón (`cargarDibujo` en `celulas.js`), para no tocar el arranque; los
  datos del cajón (nombre, ficha, tinción) siguen en `celulas.js`. Sus reglas de «Señalar» están en `candidatos2()` de `celulas2.js`.
- **Fotos reales:** varias por aumento (`<id>-<clave>-<algo>` en `fotos/creditos.json`, botón «Otra foto»); con
  `fichaFotos` el crédito corto va bajo el campo y el completo en la ficha del cajón. No hay foto CC a 4× de ninguna.
- **Yogur:** a 100× sigue borroso a propósito (sin aceite de inmersión); el aceite queda como encargo aparte.
- **Pruebas:** `SOLO=laminillas` ya incluye las 4; `medir-ocular.mjs` acepta `LAMS`. Capturas en
  `plantilla/modelos/microscopio/fuentes/capturas/laminillas-fase2/`.
- **Medido:** arranque GZ=1 3.483 s (base 3.462 s, +2 KB de datos del cajón); ocular de las nuevas 104–144 fps al mover.
  Suite 291/302 ok, 1 fallo intermitente («ocular sin laminilla», pasa al repetir el grupo `muestras`).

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
