# Interfaz que no estorba y blindaje en celular (§12 y §13)

Parte de [docs/estandar-instrumentos.md](../estandar-instrumentos.md), que tiene el índice. Mandan las [reglas de Gato](../../CLAUDE.md).

## 12. Interfaz que no estorba
- Lo protagonista (el instrumento, el campo del ocular) nunca queda tapado por botones, fichas ni mensajes.
- Mensajes con prioridad: la guía del paso actual manda; los avisos de logro («¡Listo!») duran unos segundos y
  se van solos; al cambiar de vista (p. ej. entrar al ocular) se limpian los mensajes de la vista anterior.
- Un solo mensaje a la vez en el mismo lugar; los botones van en filas compactas fuera del área de trabajo.
- Toda acción que el texto describe con la mano («abre la pinza», «quita la laminilla») se hace con la mano en el
  3D; el botón equivalente vive solo en Controles alternativos.
- Cada muestra del catálogo tiene sus tres vistas: Dibujo, Realista y (si existe) Foto real.
- **Botones con texto**, nunca íconos sueltos: «Guíame», «Conocer», «Ponte a prueba», «Ver todo». El volumen vive en Ajustes, sin botón de sonido suelto.
- **Cámara que no se pierde** (`kit/camara.js`, en todos): tope para alejar (no más de 1.25 veces la vista más
  lejana) y para acercar; «Ver todo» siempre visible (fijo al inicio de la fila de vistas); doble toque en un lugar
  libre regresa a la vista completa; si la cámara queda dentro de una pieza o pegada a ella (menos de 2.8 cm al
  frente), regresa sola. Prueba: `node plantilla/modelos/kit-instrumentos/fuentes/probar-camara.mjs` (gestos
  bruscos, «Ver todo», doble toque y cámara metida en una pieza, en los cuatro instrumentos).
- **La práctica empieza directo** (regla 1): en los primeros 20 segundos el alumno ya hizo algo y pasó algo. Las piezas viejas traen un recorrido
  de 3 tarjetas (`kit/bienvenida.js`); en las nuevas no se pone.
- El **selector de estilo A/B no es público**: la página abre en el estilo A; `?estilo=b` muestra el B y el selector.
- En la vista «por los oculares» (estereoscópico), el campo va arriba y **abajo el instrumento de cerca**, con sus
  perillas 3D que se giran con el dedo; las perillas 2D viven solo en «Controles alternativos» (cerrados).
- **El 3D chico bajo el ocular se maneja como el grande** (11 dic, el cel de Gato): un dedo en una perilla la gira;
  un dedo en vacío gira la vista; dos dedos acercan o alejan; límites alrededor del encuadre (no se pierde el
  instrumento); Guíame lleva la cámara a la pieza del paso y «Ver todo» (arriba a la izquierda del 3D) regresa.
  Se dibuja a la resolución real de la pantalla (hasta 3 px por px de CSS) aunque la calidad sea «ligera».
- **Dos dedos son de la cámara, nunca de un control** (`kit/dedos.js`, en el 3D grande y en el chico): si el primer
  dedo tenía una perilla y llega otro, la perilla se suelta (y si el gesto llevaba menos de 0.4 s, regresa a como
  estaba) y los dos dedos acercan o alejan; si el primer dedo giraba la vista, el segundo no agarra nada aunque caiga
  en una perilla. La pieza decide en `pointerdown` **en fase de captura** (antes que OrbitControls). Prueba:
  `kit-instrumentos/fuentes/prueba-ocular-cel.mjs micro|estereo` (360, 390 y 412 px con DPR 3, toques reales).
- Muestras con **foto real explorable** (licencia libre, con crédito): es la vista principal del campo; se arrastra
  y se acerca, con el desenfoque y la luz simulados encima (`estereoscopio/foto-campo.js`). Si no hay foto buena
  de una muestra, se cambia la muestra por otra que sí la tenga.

## 13. Blindaje en celular (8 dic)
Lo que falla solo en un celular no se ve en la PC ni en la consola. Todo instrumento lleva:
- **Aviso de error en pantalla** (`kit/aviso-error.js`): «Algo falló en este dispositivo. Toma captura de pantalla y
  mándala», con el error, el instrumento y el equipo; cada error distinto una sola vez; se cierra con ✕. Lo disparan
  los errores sin atrapar, las promesas sin `catch`, los archivos que no cargan (modelo, fotos, mosaicos, texturas,
  datos) y lo que la página reporte con `reportar(err, "dónde")` o envuelva con `proteger(fn)`. Nada de
  `.catch(() => {})` callado, salvo donde hay un respaldo que sí funciona (sonidos sintetizados).
- **Arranque** (`kit/arranque.js`, script normal y primero en la página): avisa aunque los módulos no carguen o el
  navegador sea viejo, y rellena lo que falta en celulares de hace unos años (`roundRect`, `Array.at`).
- **Límites para celular** (Gato, 25 dic). Los da el kit; la pieza solo cumple lo suyo:
  - 60 cuadros por segundo como tope aunque la pantalla pida 120 o 144, y 30 para fondos y adornos (`__ritmo.adorno(f)`
    en vez de `requestAnimationFrame(f)`). El movimiento va por tiempo, nunca por cuadro.
  - Si nada cambia, no se dibuja. Se revisa con `probar-ritmo.mjs <salida> quieto`.
  - Con menos de 45 por 2 segundos baja sola la nitidez y luego la calidad, sin aviso, y no vuelve a subir. Una pieza que
    calcula sus puntos por su cuenta los multiplica por `calidad.escala`; si no, no puede bajar.
  - `?medir` enseña cuadros por segundo y en qué parte vas; una página larga lo dice con `window.__parte()`.
- **Lo que no se ve no dibuja** (25 dic, `kit/arranque.js`): dentro de un marco escondido, transparente o fuera de la
  pantalla, la pieza se detiene y se calla; al verse, sigue. Recién abierta tiene 40 cuadros lentos para armar su primera
  imagen. Al quitar el marco suelta la tarjeta gráfica. Quien necesite saberlo escucha `vista` (`detail.seVe`) en
  `window`. La página que la contiene no pone más de un marco con pieza a la vez. Prueba: `probar-ritmo.mjs`.
- **Lienzos 2D seguros** (`kit/lienzo-seguro.js`). Formas seguras:
  - las mezclas que leen lo ya pintado (`lighten`, `multiply`, `screen`, `difference`, `soft-light`…) solo en
    lienzos «blandos» (`lienzoBlando`: se pintan en el procesador, igual en todos los cel) o con modo seguro de
    respaldo; al lienzo visible, de preferencia, solo `source-over`;
  - `createPattern` nunca con transformación ni sin revisar que no sea `null` (si falla se pinta con el color
    anterior: negro); para repetir una foto, `drawImage` en ciclo;
  - `ctx.filter` solo si `conFiltro()` dice que sirve de verdad (Safari anterior a 18 no lo tiene), con respaldo;
  - ningún lienzo de más de 4096 px de lado (`LADO_MAX`); cachés de lienzos con tope de memoria (≈ 100 MB) y
    `soltar(lienzo)` al sacar uno (en iOS la memoria de lienzos es poca y, pasada, los nuevos salen en blanco).
- **Vigías**: `vigilarNegro` después de pintar el campo (si debía verse y quedó negro: aviso una vez y **modo
  seguro**, que queda guardado en el equipo; `?seguro=1` lo fuerza y `?seguro=0` lo apaga) y `vigilarVista3d`
  después de `renderer.render` (vista vacía: aviso).
- **Prueba**: el flujo de Guíame de principio a fin en 390 × 844 con devicePixelRatio 3, revisando en cada paso
  (`kit-instrumentos/fuentes/blindaje.mjs`) que la vista 3D no quede vacía, que el campo no quede en negro (captura
  de pantalla) y que no salga ningún aviso. Y `probar-blindaje.mjs` (avisos, arranque, rellenos, vigía y modo seguro).
- Lo que **no** cubre una prueba en PC: la tarjeta de video y el navegador de cada cel. Por eso el aviso: si sale, la
  captura dice qué falló y en qué equipo.
