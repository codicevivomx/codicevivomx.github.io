# Lecciones del taller

Reglas que salieron de errores reales. **Todo chat las lee antes de trabajar** y las cumple sin que se le recuerden.
Si una regla estorba, no se salta: se anota la duda en el archivo de carril y Gato decide.

## Al probar

1. **El Guíame se prueba completo y con toques.** Todos los pasos, de principio a fin, con toques reales (no llamando
   funciones), a **360, 390 y 412 px de ancho con DPR 3**. En cada paso: la flecha se ve, la tarjeta no la tapa y el
   texto no se corta. Y se lee como alumno nuevo: **un paso pide una sola acción**, nunca algo ya hecho
   (si ya está en 4×, no pide girar el selector), y la cámara muestra la pieza que hay que tocar (estándar §3; 10 dic,
   Gato no entendió «gira el selector a 4× y afina con las perillas negras»).
2. **Las pruebas esperan a que todo esté quieto, no un tiempo fijo.** Se espera la condición (la pieza cargó, la
   cámara dejó de moverse, el resorte se detuvo), con un tope de tiempo que hace fallar la prueba. Un `esperar(800)`
   pasa en una PC libre y falla en una ocupada.
3. **No se corren suites si otro carril corre las suyas.** Antes de empezar se revisan los puertos (8001, 8002, 8003,
   8011…) y el uso de CPU. Si hay otro corriendo, se espera. Las medidas de tiempo tomadas con la PC ocupada no valen.
4. **El rendimiento se mide en el peor caso.** Con GPU por software y CPU limitada, no solo en la PC: ahí todo va a
   179 cuadros y nada se distingue. El dato que decide es el de un celular real; si no se midió, se dice.
   - **En un cel débil se baja lo que se ve, nunca lo que se hace** (estándar §16). La calidad automática del kit baja
     la resolución, el grano, las texturas y el detalle lejano. Nunca quita controles, física, sonidos, Guíame,
     errores con consecuencia ni el zoom de fotos reales. No hay selector para el alumno.
   - **Presupuesto:**
     - arranque < 5 s con 3G simulada;
     - ≥ 30 cuadros al girar en calidad ligera con GPU por software y CPU ×6;
     - GLB < 300 KB por instrumento;
     - texturas ≤ 1024 px;
     - ≤ 120 000 triángulos y ≤ 200 llamadas de dibujo por cuadro.

     `medir-arranque.mjs` falla si una pieza se sale.

## Al hacer una pieza

5. **Toda pieza nueva nace con el blindaje**: `aviso-error.js` (avisa en pantalla si algo falla), `arranque.js`
   (carga por etapas, con respaldo) y `lienzo-seguro.js` (lienzos 2D que se pintan igual en todos los celulares).
   No se agrega después. Detalle: `docs/estandar-instrumentos.md` §13.
6. **Toda pieza cumple el §14 «Acabado común»** del estándar: materiales `cv_*`, cantos gastados, grosor de contorno,
   nivel de detalle y portada pintada de Blender (nunca una captura de la página).
7. **Cada pieza parte de una pregunta de ciencia y dice qué proceso SEP atiende.** Primero la pregunta que el alumno
   va a contestar con ella y el proceso de desarrollo de aprendizaje que cubre (contenido y página del programa);
   después el modelo. Una pieza sin pregunta es un adorno.
8. **Como en la vida real** (estándar §15). Cada pieza y cada accesorio parte de un modelo real concreto (marca y
   modelo) con foto de referencia libre; todo lleva el mismo detalle, aunque sea accesorio; cada control funciona
   como el real (el mechero se abre con su llave, se enciende y se regula de amarillo a azul con el aire; el agua
   burbujea, hierve, echa vapor y forma menisco); no hay botones que en la vida real no existen (el botón solo en
   «Controles alternativos»); y el detalle va en normales y texturas pequeñas, medido en el peor caso.

## Con los datos

9. **Dato sin fuente = «verificar».** Medidas, temperaturas, colores, tiempos: si no se leyó en una fuente, se marca
   «verificar» en el archivo de datos y en la ficha, y sale en el reporte. No se rellena con un número creíble.
10. **Ninguna referencia sin abrir su DOI.** Antes de citar un artículo se abre el enlace y se confirma que existe, que
   es ese y que dice lo que se le atribuye. Una cita que no se pudo abrir no se pone.

## Entre carriles

11. **Cada carril escribe solo en su archivo** (`docs/carriles/<letra>.md`). Lo que se le pide a otro carril va en una
    sección **«Pedidos»** del archivo propio, con el carril al que va y qué se necesita; el otro carril lo lee ahí.
    Nadie edita el archivo de otro, salvo encargo expreso de Gato.

## Armado

12. **Si tocas código de una pieza armada o del kit, corre `npm run armar` antes del commit.** El microscopio y el
    estereoscópico ya no cargan sus módulos uno por uno: la página carga un paquete minificado
    (`<pieza>/armado/`) que se genera del código fuente con `npm run armar` y **se sube al repo** (GitHub Pages
    sirve los archivos como están; no arma nada). Si cambias el fuente y no armas, el sitio y la USB siguen con el
    código viejo aunque en tu PC «el fuente» esté bien.
    - **Cuándo:** después de tocar cualquier `.js` de una pieza armada, **cualquier `.js` de `kit/`** (aunque el
      cambio sea para otra pieza: el paquete lleva su copia del kit) o `vendor/` (three). No hace falta por cambios
      de HTML, CSS, imágenes, modelos `.glb`, sonidos ni `.json`.
    - **Cómo saber si falta:** `npm run armar:revisar` (o `revisar-precargas.mjs`) falla y dice qué pieza quedó
      vieja. Córrelo antes de cada commit y antes de pedir el PR. `empaquetar-usb.mjs` se niega a empaquetar con
      el armado viejo.
    - **Nunca se edita `armado/` a mano** ni el bloque `armado:inicio … armado:fin` del `index.html`: los escribe
      el script. El código fuente sigue igual de legible en su lugar, y la página lo carga tal cual con `?fuente`
      al final de la dirección (para depurar: los errores salen con nombres y líneas de verdad).
    - **Las suites prueban lo armado** (lo que recibe el alumno): arma antes de correrlas.
    - **Primera vez en una PC:** `npm install` en la raíz del repo (instala esbuild; `node_modules/` no se sube).
    - Qué piezas se arman y cómo sumar otra: encabezado de `plantilla/modelos/kit-instrumentos/fuentes/armar.mjs`
      y estándar §16.

## Semáforo de pruebas

13. **Nunca dos suites a la vez** (regla de Gato, 10 dic, los tres carriles). Dos suites en la misma PC se contaminan:
    los tiempos y los cuadros por segundo salen falsos y aparecen fallas que no existen. Antes de correr cualquier
    suite o medición (capturas, `pruebas/*.mjs`, `medir-arranque.mjs`, tiempos):
    - revisa `C:\Users\Gato\Documents\semaforo-pruebas.txt` (fuera del repo);
    - **vacío, inexistente o con más de 45 min** → escribe «<carril> · HH:MM», corre y **vacíalo al terminar**
      (también si la suite falla);
    - **ocupado** → espera y mientras haz trabajo ligero (código, datos, textos);
    - si dice **«A · medición pendiente»**, nadie lo toma hasta que A lo suelte (las medidas de `docs/rendimiento.md`
      solo valen con la PC libre);
    - agentes en paralelo solo para trabajo ligero.
    - el lanzador `plantilla/modelos/kit-instrumentos/fuentes/turno.mjs` lo hace solo: espera el semáforo, lo toma,
      corre el comando y lo vacía al terminar (`--medida` escribe «A · medición pendiente» y cede si aparece otra
      suite; `CARRIL=B` o `C` para los otros carriles).
    - **`C:\Users\Gato\Documents\pc-ocupada.txt`** (20 dic): mientras exista, Gato está usando la PC y no arranca
      ninguna suite ni medición, aunque el semáforo esté libre. Lo que ya corre termina su tanda. Lo pone y lo quita
      Gato (vacío o con una nota); `turno.mjs` lo respeta solo y lo dice en la espera. Sin turno.mjs, se revisa a mano.

14. **Gestos como en la vida real** (regla de Gato, 14 dic, los tres carriles). Antes de diseñar o corregir cualquier
    interacción se describe cómo lo hace una persona real con sus manos: qué mano y qué dedos, en qué dirección, a qué
    velocidad, con cuánta fuerza, qué mira mientras lo hace y qué pasa si lo hace mal. Ese gesto se copia al 100 %.
    - Las correcciones de errores también son gestos reales: nada se deshace con un toque.
    - Los gestos no dependen del ángulo de cámara: el mismo movimiento de la mano hace lo mismo desde cualquier vista.

15. **Chrome de las suites, solo con `abrirChrome`** (encargo de Gato, 15 dic, los tres carriles). Cada perfil de
    Chrome en `%TEMP%\cdp-*` pesa unos 200 MB; las suites que no lo borraban juntaron 110 GB y llenaron el disco.
    Toda suite o medición abre Chrome con `abrirChrome` de `kit-instrumentos/fuentes/chrome-temporal.mjs`, nunca con
    `spawn(chrome.exe)` y su propio `--user-data-dir`. El ayudante borra el perfil siempre (fin normal, falla, Ctrl+C
    o taskkill), borra los `cdp-*` de más de 2 h y no corre con menos de 20 GB libres. `probar-perfiles.mjs` lo vigila.
    **Con candado de turno** (orden de Gato, 24 dic 2026): en la PC compartida `abrirChrome` no abre si la prueba no corre
    dentro de `turno.mjs` con el turno vivo; dice con qué comando formarse. En GitHub y en la nube abre sin turno. No hay
    variable para saltárselo ni se agrega sin permiso de Gato; tampoco se copia ni se cambia en cada rama. Un guion de sh
    toma su foto con `foto-chrome.mjs`. Lo vigila `probar-candado-chrome.mjs`, que no abre Chrome.

- **Lo pesado también pide turno, aunque no abra Chrome ni Blender** (regla de Gato para el carril G, 24 dic). Un video
    hecho con Python en bucle no soltaba memoria: dos copias llegaron a 22 GB cada una, llenaron memoria y disco 8 min y
    afectaron a D y a la fila de todos.
    - Un solo proceso pesado a la vez, por partes, con turno del semáforo.
    - Tope de 6 GB de memoria y siempre más de 20 GB de disco libres. Cerca del tope se detiene solo: lo hace
      `historia/tenochtitlan/dia-claro/fuentes/pesado.py`, que envuelve cualquier programa.
    - Antes de un bucle largo, 10 cuadros midiendo la memoria de cada uno: si sube y no baja, hay fuga.

## Pruebas en GitHub

16. **En la PC, solo el grupo que tocaste; la suite completa corre en GitHub al hacer push** (regla del coordinador,
    23 dic 2026, todos los carriles). La fila de pruebas de la PC frenaba a los cinco carriles.
    - **En la PC:** mientras programas, corre solo el grupo afectado (`SOLO=<grupo>`), por `turno.mjs`, y como máximo
      una prueba formada por chat. No repitas una suite que no usa el código que cambiaste.
    - **En GitHub:** cada push corre las suites de todo lo que tu rama cambió contra main, una por trabajo y todas a la
      vez (`.github/workflows/revisar.yml`); un PR a main corre todas. El trabajo «resumen» deja la tabla: suite, bien,
      mal, minutos y el nombre de cada falla.
    - **Para ver tu resultado, sin claves:** `npm run github` (tu rama) o `npm run github -- <rama>`. No lo pongas en
      un ciclo: la consulta sin clave da para unas 20 por hora entre todos.
    - **Se queda en la PC** (GitHub no lo revisa): todo lo que mide rendimiento (cuadros por segundo, tiempos de carga,
      CPU frenada), lo que pide tarjeta de video (`gpu: true`), las hojas de render, Blender y las capturas que se
      revisan a ojo. Las rondas largas y las medidas, solo en modo noche.
    - **Fallas conocidas:** `plantilla/modelos/kit-instrumentos/fuentes/fallas-conocidas.json`. Cada una lleva suite, un
      trozo del nombre de la falla, **tipo** («fija»: sale siempre; «intermitente»: sale a ratos), **frecuencia** (en
      cuántas corridas completas de GitHub salió, p. ej. «2 de 4»), **dueño** (el carril que la arregla) y **fecha
      límite**. Una conocida sale en amarillo; una nueva, o una vencida, pone todo en rojo. La primera línea del resumen
      dice si hay fallas NUEVAS respecto de main.
    - **Una repetición, nunca más** (coordinador, 23 dic): si una suite falla con algo que no está en la lista, se
      repite UNA vez solo esa suite. Falla igual las dos veces: rojo. Falló una de dos: amarillo, «inestable», con su
      nombre a la vista en el resumen. Nunca se oculta, y no se persiguen las intermitentes una por una.
    - No se agrega una falla a la lista para tapar un cambio propio, y al arreglar una se borra de ahí.
    - **Una suite nueva** se registra en `suites-cambiadas.mjs`; si pasa de 30 min, se parte en tandas (`TANDAS`).
