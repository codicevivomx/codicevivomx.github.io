# Estándar del instrumento interactivo (desde 5 dic 2026)

Lo que todo instrumento u objeto interactivo debe llevar y cumplir (microscopio, balanza, mechero, termómetro,
probeta…). Nace del microscopio. Se lee junto con `docs/metodo-piezas.md` (cómo se produce cada pieza) y
`docs/microscopio-tutorial.md` (el primer caso completo).

**Primero van las [reglas de Gato](../CLAUDE.md).** Si algo de aquí las contradice, ganan ellas. Corregido el 24 dic: sin crema, papel, cantos
gastados ni tornillos por obligación.
Este estándar es el piso de todas las piezas. Cuánto debe impresionar cada una lo dice la regla 13: woow grande, un detalle que sorprende o impecable.

**Ventaja que defendemos** (comparado con BioNetwork, LabXchange, Labster): el instrumento se mueve con la mano,
como el real; los errores tienen consecuencias; la guía es interactiva (no texto); español y escuelas mexicanas;
cel, PC, proyector y USB sin internet.

## 1. Conocer (las partes)
- **Resaltado:** al tocar una parte en modo «Conocer» (botón ⓘ), se ilumina con el color de realce y aparece una
  etiqueta con su nombre que la señala.
- **Recorrido de partes:** botón «Conocer las partes»: una por una, con la cámara acercándose a cada pieza.
- **Ficha en 3 líneas:** Para qué sirve · Cómo se usa · Error común. Corta y concreta.

## 2. Usar (como en la vida real)
- Modo «Usar» por defecto: tocar/arrastrar mueve la pieza, nunca abre fichas.
- Manipulación directa en el 3D con física (inercia, topes, encaje) y zonas de agarre invisibles generosas.
- Sonido (sintetizado o foley corto) y vibración en cada acción importante. Obedece solo al volumen de Ajustes: con 0, silencio;
  con más, suena desde el primer toque (Gato, 23 dic). Sin botón de sonido en la pieza.
- Los errores tienen consecuencias visibles (y sonido), nunca un simple «incorrecto».

## 3. Guíame
- Pasos numerados que se marcan solos al cumplirse; la guía (contorno + flecha) apunta al control del paso.
- **Cada paso dice qué tocar y dónde, con palabras del objeto real**: «toca el interruptor rojo, en la base, a la
  derecha», «gira el tornillo grande, abajo a un lado del brazo». Nunca nombres de botones de la interfaz («abre
  Leer de cerca», «toca ⓘ») ni de controles en pantalla. Si el paso pide ver algo de cerca, se llega tocando la
  pieza (el ocular, los brazos de la balanza, el termómetro), no un botón.
- En el 3D, una **flecha y un contorno sobre la pieza** del paso (`kit/senal.js`); si la pieza queda fuera de la
  pantalla, la flecha se pega a la orilla y apunta hacia ella.
- El texto del paso **nunca se corta**: la tarjeta crece lo que haga falta y el instrumento se reencuadra en la
  franja libre (`kit/camara.js`, `marco: true`).
- **Un paso, una acción** (10 dic: Gato no entendió «gira el selector a 4× y afina con las perillas negras»). Cambiar el
  aumento y enfocar son dos pasos, cada uno con su pieza señalada.
- **Nunca pedir lo ya hecho.** Los pasos se marcan solos en orden: si el selector ya está en 4×, ese paso se salta y
  aparece el de enfocar. Dentro de un paso, lo que cambia con el estado va en `textos` del JSON:
  `"textos": [{ "si": "ojo == izq", "texto": "Gira una de las perillas negras…" }]` (el primero que se cumple
  reemplaza a `texto`; en la página, `texto` puede ser una función del estado).
- **La cámara va a la pieza del paso**: al cambiar de paso, el 3D (también el de cerca bajo los oculares) encuadra lo que
  hay que tocar, con algo alrededor para ubicarlo; la prueba revisa en cada paso que la pieza esté dentro del lienzo, sin
  nada encima, y la flecha sobre ella (en 360, 390 y 412 px con DPR 3).
- **Un número que el alumno no conoce se explica en una línea**: «Son 40 aumentos: selector 4× por ocular 10×».

### La prueba del alumno nuevo (obligatoria antes de cerrar un instrumento)
Se lee cada paso de Guíame como alguien que **nunca ha visto la interfaz** y solo tiene el instrumento enfrente:
1. ¿El paso nombra una pieza del objeto (no un botón) y dice dónde está (arriba, en la base, a un lado de…)?
2. ¿Dice qué hacer con el dedo (toca, gira, desliza, arrastra hacia abajo)?
3. ¿Se puede cumplir tocando esa pieza en el 3D, sin abrir menús ni «Controles alternativos»?
4. ¿La flecha y el contorno están sobre esa pieza y se ven en un celular de 412 × 915?
5. ¿El texto se lee completo, sin puntos suspensivos?
6. Si se pierde con la cámara (acercó de más, giró a lo loco), ¿regresa con «Ver todo» o con dos toques?
Si alguna respuesta es «no», el paso se reescribe (o se hace tocable la pieza). Los pasos que piden escribir o
elegir una respuesta llevan sus botones en la tarjeta del paso: esos sí se nombran.

## 4. Cuidar y seguridad (interactivo)
- Pasos de antes y después: cargar, limpiar, guardar, apagar.
- Errores de cuidado con consecuencia (ej. microscopio: dedo en la lente → mancha borrosa → limpiar con papel
  para lentes).

## 5. Resultado
- Lo que el instrumento muestra o mide, en versión ilustrada (qué buscar) y real (foto propia o con licencia
  libre y crédito; lectura real). La licencia de cada imagen (y de lo que se derive de ella) sigue a su origen.
- **Elegir muestras por la imagen real que existe:** para un catálogo nuevo (laminillas, especímenes, lecturas),
  se priorizan las que tienen imagen real **explorable** (escaneo completo o mosaico grande) con licencia libre
  verificada, del temario y aptas para escuela. Las que solo tienen fotos sueltas usan modo Realista generado
  (con texturas tomadas de esas fotos) y la foto aparte en «Así se ve en la vida real».
- **Regla de muestras (8 dic, obligatoria):** ninguna muestra, laminilla o espécimen entra al catálogo si **antes** no
  tiene una foto real que cumpla las cuatro:
  1. **Licencia libre verificada** en la página del archivo: CC0, dominio público, CC BY o CC BY-SA (con crédito
     completo en `fotos/creditos.json`: título, autor, licencia, enlace, tamaño del original y cambios hechos).
  2. **Alta resolución:** el original mide **2500 px o más de lado largo** (se anota en `original_px`).
  3. **Área útil:** quitando borde del ocular, puntero, barras de escala y texto, quedan **1500 px o más por lado**.
  4. **Explorable:** se recorre y se acerca hasta el detalle máximo de la foto (mosaicos multirresolución, ver
     «Zoom de verdad»), no es una miniatura fija.
  Si una muestra del temario no tiene foto que pase, se cambia por otra que sí (8 dic: el nopal del microscopio, con
  foto de 1603 px, se cambió por la epidermis de maguey morado). Una foto secundaria de un aumento que no pasa se
  retira sin reemplazo (queda anotada en `retiradas` de `creditos.json`). Las texturas del modo Realista (recortes
  chicos que solo dan grano) no son la foto de la muestra y pueden venir de fotos retiradas, con su crédito.
- **Zoom de verdad (8 dic):** la foto real va en **mosaico multirresolución**, como un mapa: primero una vista de
  ≤ 1024 px y, al acercarse, solo los cuadros de 512 px que se ven, del nivel que hace falta, hasta el detalle del
  original (1 px del original = 1 px de la pantalla). Se arma con
  `node plantilla/modelos/kit-instrumentos/fuentes/hacer-mosaico.mjs <original> <carpeta> [--girar=g] [--recorte=w:h:x:y] [--alfa=negro]`
  (necesita ffmpeg) y se ve con `kit/mosaico.js` (dibujar en un lienzo propio) o `kit/visor-mosaico.js` (visor con
  arrastre, dos dedos, rueda, doble toque y − / +). Microscopio: «Ver foto real» (`fotos/mosaicos/<muestra>-<aumento>`,
  campo `mosaico` en `creditos.json`). Estereoscópico: el campo por los oculares (`FOTOS[id].mosaico`) con la lupa
  − Foto + abajo a la izquierda (también con dos dedos o la rueda): acerca la foto más allá del objetivo hasta su
  detalle; vuelve a ×1 al cambiar de aumento o de muestra, y no sale si la foto ya da todo su detalle (nopal).
  Medido en cel (390×844): abrir una foto del microscopio baja 20–60 KB; acercarla al máximo, 100–250 KB en total;
  el estereoscópico, 90–350 KB por muestra con 20×, 40× y la lupa (antes se bajaba la foto entera de cada muestra). Un
  px del nivel puede verse hasta 1.25 veces más grande antes de pedir el siguiente (`HOLGURA`): casi no se nota y baja la mitad.

- **Explorar como de verdad (muestras):** cada muestra tiene 2–3 **planos de enfoque**; el control fino pasa de uno a
  otro con transición continua (lo enfocado nítido, lo demás borroso), nunca un corte. **«Señalar»** pone etiquetas finas
  con su línea sobre las estructuras, solo las que se ven en ese aumento y en el plano enfocado (máx. 4, sin encimarse ni
  tapar controles). Cada muestra lleva su **guía** en tarjetas cortas (ver «Laminilla nueva»).

## 6. Ponte a prueba
- Preguntas rápidas de partes y uso.
- **Reto práctico** con condiciones (ej. «enfoca la mejilla a 40× sin romper la laminilla en menos de 2 min»).

## 7. Niveles
- Secundaria / prepa / examen: mismo instrumento, más profundidad (ej. medir, aceite de inmersión).
- El nivel llega por la dirección: `?nivel=prepa` o `?nivel=examen` (`kit/datos.js`, `nivelDeLaPagina`); sin nada,
  secundaria. Cada nivel incluye las preguntas y los retos de los de abajo. **Sin selector a la vista** (decisión de Gato, 9 dic): el nivel
  lo pone el enlace de la ficha docente. Lista de enlaces por instrumento en `docs/carriles/B.md`.

## 8. Para todos
- Controles alternativos que funcionen con dedo, mouse (arrastre y rueda) y teclado.
- Nada depende solo del sonido o del color; contraste suficiente.
- Cel vertical, PC/proyector horizontal y versión USB sin internet.
- Arranque siempre en el mismo estado inicial.

## 9. Datos reales
- Cada dato verificado con fuente. Si el instrumento existe, es el que usaría un profesional. Exagerar la forma,
  nunca los datos.

## 10. Evidencia para el piloto
- Cuenta pasos completados, errores y tiempo de los retos, **sin datos personales**, para el antes/después que se
  le entrega al maestro y a la DGEST.

## 11. Acabado: nada se traspasa
- Ninguna pieza atraviesa a otra (geometría sin intersecciones visibles) y no hay parpadeo de caras encimadas.
- Resaltados, brillos y contornos respetan la profundidad: nunca se ven a través de otra pieza. Para una pieza
  tapada se mueve la cámara o se atenúa el resto (sin transparencias), no se pinta encima.
- Las etiquetas no tapan la pieza que señalan: van al lado, con su línea visible.
- Regla para revisar cada captura: si algo se ve «fantasma», encimado o atravesado, no pasa.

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

## 14. Acabado común (9 dic)
Todos los modelos se ven hechos por la misma mano, y cada uno con los colores y las partes del objeto real. Un modelo «liso y plano»
(cajas y cilindros limpios, sin nada chico) no pasa, pero el detalle sale de la foto de referencia, no de una lista de adornos.

**Dónde vive cada cosa** (para no buscar la textura donde no está):
- La **textura pintada** (orilla de pincel en la sombra) está en los **renders de
  Blender**: portada y capturas de revisión, con los materiales de `plantilla/modelos/kit/npr.py`.
- El **3D en vivo** de la página usa `kit/npr.js`: 3 tonos sin textura, igual para todos. Ahí el acabado lo dan la
  geometría chica, los biseles, los grabados y el contorno. No se le pone textura a un solo instrumento: si
  se quiere grano en vivo, se cambia `npr.js` para todos (decisión de Gato).
- **Grano en vivo, a prueba** (9 dic): solo en el estereoscópico y solo con `?grano=1` (`usarGrano()` de `npr.js`,
  variante `GRANO` del sombreador: manchas suaves y orilla de pincel en lo mate, ruido por código, sin texturas; no
  toca el contorno ni el metal). Sin el parámetro el sombreador es el de siempre. Se queda o se quita según lo que
  Gato vea en su cel.

**Lo que debe tener todo modelo:**
1. **Materiales `cv_*`**: cada material del `.glb` lleva extras `cv_tipo`, `cv_hex` y `cv_gris`, y sale de la paleta
   de la familia. Sin texturas de imagen ni UV en el `.glb` (`export_texcoords=False`).

   La tabla registra lo que usan los modelos de hoy; no es la receta de los nuevos. El crema es el color real del microscopio y se queda ahí:
   otro objeto lleva el suyo. Los valores de `papel` y los materiales `*_gastado` ya no se piden; se quitan cuando se rehaga cada modelo.

   | Material | `cv_hex` | `cv_tipo` | En Blender (portada) |
   |---|---|---|---|
   | `crema_toon` (cuerpo) | FFF4D6 | toon | `papel=0.35, giro_sombra=0.08, sat_sombra=1.1` |
   | `crema_gastado` (cantos) | FFFAEE | toon | `papel=0.25`, lo demás igual |
   | `negro_mate` | 2B2D33 | toon | `papel=0.6, sombra=0.62, luz=1.45, borde=0.35` |
   | `negro_gastado` (crestas de perillas) | 4A4D55 | toon | `papel=0.5`, lo demás igual |
   | `hule_toon` (copas, patas, cable) | 1F2024 | toon | `papel=0.5, sombra=0.62, luz=1.35, borde=0.3` |
   | `coral_interruptor` (un solo acento) | D9694F | coral | `papel=0, giro_sombra=0, sombra=0.78` |
   | `metal_pintado` · `cromo_*` · `metal_carro` | ADAEB3 · C3C4C8 · 95969C | metal (`cv_gris` 0.42 · 0.55 · 0.30) | `material_metal_pintado` |
   | `grabado_negro` · `grabado_blanco` · `grabado_crema` | 1C1C21 · F1F0EA · CDBE98 | plano | emisión plana (nítidos) |
   | `lente` · `led` · vidrio · líquido | 16263D · FFE9B0 · … | plano · led · vidrio · liquido | — |

   Un color nuevo sale de la foto del objeto real y se agrega a esta tabla; no se inventa un negro o un metal parecido.
2. **Superficie del cuerpo**: metal, vidrio, plástico, hule y madera se distinguen entre sí por su brillo y su sombra. Sin grano de papel y sin
   cantos gastados de adorno: el desgaste va solo si el objeto real de la foto lo tiene.
3. **Contorno** (casco invertido, del color oscuro de la pieza, solo en `toon`, `metal` y `coral`):
   **1.1 mm** en el cuerpo (base, brazo o columna, cabeza), **0.8–1.0 mm** en las demás piezas, **0.6–0.7 mm** en
   vidrio delgado y piezas de menos de 2 cm. El realce de la guía va en 1.6–1.8 mm. Mismos números en la página
   (`contorno(o, GROSOR[o.name] || 0.0008)`) y en la portada (`npr.agregar_contorno`).
4. **Nivel de detalle**, lo que tiene el objeto real y se ve a un palmo:
   - tornillos y uniones **donde el objeto real los tiene**, con su forma real; sin mínimo y nunca de adorno;
   - hule donde el real lo trae: patas, copas de ocular, anillos antiderrapantes, cable **si el real se enchufa**
     (el estereoscópico es de pilas: no lleva);
   - grabados reales y nítidos, hechos malla: aumentos, escalas, «WF10X/20», marcas de + y −;
   - logo «amoxtli» grabado al frente de la base, en un color que se lea sobre ella;
   - biseles en todo (ningún filo de 90°) y solo lo que se toca al ~120 %;
   - nada de esto cambia nombres de nodos ni pivotes, ni rompe §11 (nada se traspasa).
   Presupuesto: instrumento grande ≤ 30 000 triángulos y ≤ 170 KB el `.glb` comprimido; material de vidrio ≤ 60 KB.
5. **Portada** = render de Blender en 3/4 (`revision.DIR_TALLER`), fondo transparente, 720 px de ancho, webp, con
   los materiales pintados y los contornos. Nunca una captura de la página (sale plana).
6. **Encuadre**: en la vista completa el instrumento ocupa al menos dos tercios del alto de la franja libre del
   celular (390 × 844).

**Cómo se revisa con captura** (antes de cerrar un modelo o de cambiarlo):
1. `node plantilla/modelos/kit-instrumentos/fuentes/captura-acabado.mjs <carpeta>`: abre todos los instrumentos en
   390 × 844 y deja `acabado-todo.png` y `acabado-cerca.png`, uno junto al otro.
2. Se pone la portada nueva junto a la del microscopio.
3. Se responde, mirando las tres: ¿el contorno se ve del mismo grosor que el del microscopio? ¿los colores y
   las partes son los de la foto real? ¿se distingue cada material? ¿de cerca hay detalle del objeto real? ¿el instrumento llena el cuadro como
   los demás? ¿la captura sola da ganas de abrirla? Si alguna es «no», no pasa.

Estado al 9 dic (con la regla de entonces; los cantos gastados y los tornillos que «faltan» ya no se piden): microscopio (referencia) y estereoscópico cumplen. Las piezas del carril C (balanza, termómetro,
probeta, dinamómetro, tiras de pH) cumplen 1 y 5 (materiales `cv_*` y portada pintada de Blender). Les falta: en la
página, el contorno va parejo en 0.7 mm (punto 3); la balanza no tiene cantos gastados, tornillos a la vista ni logo
(2 y 4); y el soporte y el mechero del termómetro, cantos gastados. El vidrio (termómetro, probeta, vaso) no lleva
desgaste. Pendiente concreto en `docs/carriles/C.md`.

## 15. Como en la vida real (regla de Gato, 9 dic)

El alumno debe poder ir al laboratorio de su escuela y reconocer el instrumento y saber usarlo. Por eso:

1. **Un modelo real concreto, con foto.** Cada pieza (y cada accesorio) parte de un producto de laboratorio escolar
   con marca y modelo, su ficha del fabricante y 2 o 3 fotos de referencia de licencia libre (con crédito). Si no hay
   foto libre de ese modelo exacto, se usa una del mismo diseño y se dice. Proporciones, partes, escalas, materiales
   y datos salen de ahí; lo que no se pudo leer se marca «verificar» (lección 9).
2. **Todo con el mismo detalle, aunque sea accesorio.** El mechero, el soporte, el vaso, los cilindros, el gotero o
   las tiras llevan el mismo cuidado que el instrumento principal: las partes y los colores del objeto real, grabados,
   materiales `cv_*` y contorno del §14. Un accesorio pobre hace que todo se vea de juguete.
3. **Cada control funciona como el real**, con su gesto y su consecuencia:
   - el mechero se abre con su llave de gas, se enciende con el cerillo y se regula con el anillo del aire: llama
     amarilla y temblorosa con el aire cerrado, azul con cono interior con el aire abierto;
   - el agua se calienta poco a poco: primero burbujitas en el fondo, luego hierve, echa vapor y baja de nivel;
     en un tubo o probeta forma menisco;
   - la perilla gira, el fiel oscila y se asienta, el resorte se estira lo que dicta su constante, la tira cambia de
     color al mojarse.
4. **Sin botones que en la vida real no existen.** Nada de «Encender», «Calentar», «Pesar» o «Medir» en la pantalla
   principal: se hace con el control del instrumento. El botón equivalente vive **solo** en «Controles alternativos»
   (§8, para quien no puede hacer el gesto). Los botones de la página (Guíame, Conocer, Ponte a prueba, Ver todo) sí
   van: son de la lección, no del instrumento.
5. **Detalle ligero, medido en el peor caso.** El detalle fino va en normales y texturas pequeñas (atlas de 256–512
   px, KTX2), no en millones de triángulos. Se mide con GPU por software y CPU ×4 (lección 4) antes y después: si el
   detalle baja de 60 cuadros o sube el arranque más de 0.3 s, se aligera.

**Cómo se revisa:** una hoja lado a lado (render contra foto) por pieza y la calificación de 1 a 5 en diseño, detalle
y fidelidad de `docs/fidelidad.md`. No pasa con fidelidad menor a 4.

## 16. Rendimiento: calidad automática y presupuesto (regla de Gato, 9 dic)

**En un cel débil se baja lo que se VE, nunca lo que se HACE.**

**Calidad automática** (`kit/calidad.js`). El alumno no tiene selector. La calidad se ajusta sola:

- **Al arrancar:** mira la tarjeta de video (por software o de gama baja: ligera), la memoria (2 GB o menos: ligera;
  4 GB o menos: media), los núcleos y el ahorro de datos.
- **En los primeros cuadros reales y durante la sesión:** si la mediana de 45 cuadros seguidos pasa de 1/24 s, baja un
  nivel; si pasa de 1/12 s, baja directo a ligera. Lo hace sin recargar y nunca vuelve a subir sola.
- **Para forzarla:** `?calidad=ligera|media|alta` en el enlace (pruebas y soporte). Forzada, ya no se mueve.

| Se baja (lo que se ve) | ligera | media | alta |
|---|---|---|---|
| Resolución del lienzo 3D (px por px de CSS) | 1 | 1.5 | 2 |
| Resolución de oculares y lecturas 2D | 1 | 1.5 | 2 |
| Suavizado de bordes (antialias) | no | sí | sí |
| Contorno de piezas chicas (menos de 6 mm) | no | sí | sí |
| Grano pintado y sombras | no | grano | sí |
| Detalle lejano (piezas `cv_detalle`) | hasta 0.6 m | hasta 1.5 m | siempre |
| Texturas (lado máximo) | 512 px | 1024 px | 2048 px |
| Mosaico de fotos: holgura de nivel / cuadros en memoria | 2 / 24 | 1.5 / 80 | 1.25 / 160 |

**Nunca se quita:** perillas y controles, física, sonidos, Guíame, errores con consecuencia y el zoom de las fotos
reales. Cerca del tamaño real de la foto, la holgura vuelve a 1.25 en todas las calidades.

Cómo se conecta una pieza:

- `const Q = crearCalidad({ alCambiar })` antes de crear el renderer (el antialias se decide al crearlo);
- `new THREE.WebGLRenderer({ antialias: Q.p.antialias, … })` y `renderer.setPixelRatio(Q.dpr())`;
- `contornosChicos(escena, Q.p.contornoMin)` después de poner los contornos;
- `Q.dprCampo()` en los lienzos 2D;
- `limitarTexturas(modelo, Q.p.texturas)` al cargar;
- `Q.cuadro(t)` cada vez que de verdad se dibuja.

**Presupuesto** (punto de partida; `medir-arranque.mjs` falla si una pieza se sale):

| Medida | Tope | Cómo se mide |
|---|---|---|
| Arranque (pieza usable) | < 5 s | 3G simulada (1.6 Mb/s, 562 ms de latencia), CPU ×6, GPU por software, caché vacía |
| Cuadros al girar | ≥ 30 por segundo | calidad ligera, GPU por software, CPU ×6, 390 × 844 @3 |
| GLB por instrumento | < 300 KB | suma de los GLB que carga la página (Meshopt) |
| Texturas | ≤ 1024 px de lado | imágenes dentro de los GLB y texturas de la escena |
| Triángulos por cuadro | ≤ 120 000 | `renderer.info.render.triangles`, contornos incluidos (el contorno dibuja la malla otra vez) |
| Llamadas de dibujo por cuadro | ≤ 200 | `renderer.info.render.calls`, contornos incluidos |
| Triángulos por GLB | ≤ 40 000 | antes de los contornos |

**El detalle va en normales y texturas pequeñas, no en geometría.** Un tornillo o un grabado es una textura de
normales de 256–512 px; un canto suave es el bisel del §14, no más segmentos. Una pieza que necesita más triángulos
para verse bien se revisa primero: casi siempre sobran en lo que no se ve.

**Medirlo:**

- `node plantilla/modelos/kit-instrumentos/fuentes/medir-arranque.mjs` (tabla en `docs/rendimiento.md`);
- el Guíame en cada calidad con `CALIDAD=ligera|media|alta` en la suite de cada pieza.
- `CORRIDAS=3` mide cada pieza tres veces y se queda con la mediana; `CASCADA=1` lista cada archivo (cuándo se
  pidió, cuándo llegó y cuánto pesa);
- `node plantilla/modelos/kit-instrumentos/fuentes/revisar-precargas.mjs` avisa de lo que falta de la receta de abajo.

**Arranque rápido (receta, 10 dic).** Con 3G cada archivo cuesta 0.6 s de espera antes de empezar a llegar y solo
caben 6 a la vez. Lo que manda es el orden y cuántos archivos se piden antes de poder tocar.

1. **La portada y el modelo, primero.** En el `<head>`, justo después del `viewport` y antes de las hojas de estilo:

   ```html
   <link rel="preload" as="image" href="portada.webp" fetchpriority="high">
   <link rel="preload" as="fetch" href="mi-pieza.glb" crossorigin>
   <link rel="preload" as="fetch" href="mi-pieza.json" crossorigin>
   ```

   El `crossorigin` es obligatorio: sin él, el `fetch()` (o el `GLTFLoader`) de la página no reutiliza la precarga y
   el modelo baja dos veces. Sin estas líneas la portada llega detrás de todo el código (5.4 s en el microscopio; con
   ellas, 1.7 s) y el modelo no se pide hasta que llegó el último módulo.
2. **«Empezar» nunca se pierde y la pantalla nunca queda vacía** (`kit/arranque.js`, ya lo heredan todas). Si el
   alumno toca «Empezar» antes de que llegue el código, el kit enseña de inmediato la pantalla del instrumento (título
   y controles), deja la imagen de la portada en el lugar del 3D y entrega el toque al código en cuanto llega. La
   imagen se quita sola cuando `#cargando` se oculta. Solo pide los ids de siempre: `#portada` (con su `<img>`),
   `#empezar`, `#escena`, `#lienzo` y `#cargando`.
3. **Solo se precarga lo que se importa.** Un `modulepreload` de un módulo que la página ya no usa es un viaje de más
   (`revisar-precargas.mjs` los lista como «sobran»).
4. **Lo que no hace falta para el primer toque, después.** Lo que se usa una vez el instrumento ya está en pantalla
   (bienvenida, créditos, fotos, mosaicos, texturas de la muestra) se pide con `import()` o `fetch()` después del
   aviso `<pieza>-listo`, no con `import` estático. Ejemplo (microscopio y estereoscópico):

   ```js
   const bienvenida = (o) => import("../kit/bienvenida.js").then((m) => m.bienvenida(o)).catch((err) => reportar(err, "bienvenida"));
   ```

5. **El código, en un paquete: `npm run armar`.** Una página que carga sus módulos uno por uno pide 20 o más
   archivos de código (three son dos, más los del kit y los suyos); armada, pide uno (más las partes que comparte con
   lo diferido) y minificado. El código fuente no cambia ni se mueve, y la página lo carga tal cual con `?fuente`.
   Para armar una pieza:

   - en su `index.html`, quita la lista de `<link rel="modulepreload">` y el `<script type="module" src="…">`, y pon
     en el `<head>`, después del `importmap` (que se queda: lo usan el armado y `?fuente`):

     ```html
     <!-- armado:inicio entrada="mi-pieza.js" -->
     <!-- armado:fin -->
     ```

   - corre `npm run armar` en la raíz (la primera vez, `npm install`): escribe `mi-pieza/armado/` y llena el
     bloque con las precargas y el cargador. Lo armado **se sube al repo**;
   - cada `import()` dinámico sale como archivo aparte que se pide hasta que hace falta (punto 4);
   - `import.meta.url` sigue apuntando a la carpeta del archivo fuente (los sonidos del kit no cambian de lugar);
   - las suites, `medir-arranque.mjs`, `revisar-precargas.mjs` y `empaquetar-usb.mjs` se detienen si el armado
     quedó viejo. **Cuándo hay que volver a armar: `docs/lecciones.md`, 12.**

**Menos llamadas de dibujo: `juntar()` (10 dic).** Cada malla es una llamada y su contorno otra. `juntar(raiz, {
cuerpoDe, sinJuntar })` de `kit/npr.js` funde en una sola malla las piezas opacas (toon, metal, coral) de cada
cuerpo rígido, con el color, la sombra y los ajustes de cada una en sus vértices; en otra, sus contornos (color y
grosor por vértice); y en una tercera, los grabados planos.

- **Cuándo:** una vez, con el modelo ya armado (`materialNPR` y `contorno()` puestos) y antes de
  `contornosChicos()`.
- **`cuerpoDe(malla)`:** regresa el nodo más cercano que se mueve como una sola cosa o que tiene ficha propia en
  «Conocer» (la perilla, el revólver, la base). Nada entre la malla y su cuerpo puede moverse ni ocultarse solo.
- **`sinJuntar(malla)`:** `true` para las piezas cuyo material cambia en vivo (color, opacidad) o que se ocultan
  solas. Vidrio, líquido, llama, luz, LED y lo marcado `_detalle` nunca se juntan.
- **Lo que sigue igual:** las mallas originales se quedan en su lugar con un material que no se dibuja. Sirven para
  tocar (raycast), medir cajas y colgar el realce de la guía y de «Conocer». `kit/resaltado.js` y
  `contornosChicos()` ya entienden las juntas.
- **Para comparar:** `?juntar=0` en el enlace lo apaga.

## 17. Pulido en celular: toques, paneles, etiquetas, encuadre, portada y sonidos (regla de Gato, 11 dic)

Regla: **cada instrumento se usa libre, como en el laboratorio, sin depender del Guíame; cada acción se hace a mano
y cómoda en un cel de 360 px.** Todo lo de esta sección salió del cel de Gato. Prueba del kit: `pulido.html`
(dentro de `probar-kit.mjs`, a 360 × 640).

### 17.1 Toques (`kit/toques.js`)

- **Quién gana cuando hay varias piezas bajo el dedo:** primero la del paso actual, luego la más chica en pantalla,
  luego la más cercana al dedo. Una pieza tocada de verdad le gana a una zona de toque.
- **Zona mínima de 40 px** (`MIN_PX`) para las piezas chicas: si la pieza mide menos de 40 px en pantalla, se agarra
  hasta a 20 px de su centro. La zona nunca le quita el toque a una vecina que el dedo sí tocó.
- **Ninguna pieza queda irrecuperable:** una pieza tapada por otra sigue siendo agarrable (cuenta como zona), y la
  que se cae, se suelta lejos o sale de la vista regresa sola a un lugar visible de la mesa.
- **Cómo se usa:**
  - `elegirToque({ camara, lienzo, x, y, piezas, tapan, paso })` → la pieza que se agarra (o `null`). `piezas` es
    una lista de `{ id, objeto }`; `tapan`, las mallas que no se agarran pero estorban (el cuerpo, la mesa).
  - Si la página ya tiene su propio rayo: arma la lista de candidatos y pásala por `ordenarToques(candidatos, paso)`
    (así lo hacen el microscopio en `controlEn` y el estereoscópico en `nodoEn`).
  - `crearRescate({ piezas, limites, camara, lienzo, ocupada, alRescatar })`: revisa cada 0.4 s; la pieza
    que lleva 1.5 s fuera de `limites` o de la pantalla (con «Ver todo» puesto) vuelve a su lugar de inicio.
    `ocupada(id)` regresa `true` mientras el alumno la trae en la mano o va en una animación.
- **Prohibido:** piezas que se sueltan y quedan detrás de otra sin zona de toque, y zonas invisibles que tapan a
  una vecina.

### 17.2 Un panel a la vez (`kit/paneles.js`, se instala solo)

- En pantallas de menos de 600 px: abrir o agrandar la tarjeta del Guíame sale de «Conocer»; entrar a «Conocer» o
  abrir una ficha deja la tarjeta del Guíame minimizada. Nunca hay dos paneles abiertos y la escena siempre se ve.
- Los avisos (`.aviso`) se acomodan solos en el primer hueco que no tapa botones ni la barra de estado.
- No hay que llamar nada: entra con `kit/guiame.js` o `kit/resaltado.js`. `?paneles=no` lo apaga para comparar.

### 17.3 Etiquetas que no se enciman (`kit/acomodo.js`, `kit/etiquetas.js`, `kit/rotulos-auto.js`)

- Las etiquetas de `#rotulos .rotulo` se acomodan solas (entra con `guiame.js` o `resaltado.js`): si dos chocan,
  una baja de renglón; si aun así chocan, solo se ve la de la pieza tocada (4 s) o la del paso. Para marcar la del
  paso o la elegida, ponle la clase `del-paso` o `elegida`. `?rotulos=no` lo apaga.
- Para piezas nuevas: `crearEtiquetas({ contenedor, camara, lienzo })` con `poner(id, texto, objeto)` y
  `colocar({ tocada, paso })` en cada cuadro. `acomodar(cajas, opciones)` es la cuenta pura (sin DOM).

### 17.4 «Ver todo» encuadra todo (`kit/camara.js`)

- `CAM.verTodo({ objetos, dir, margen, evitar })` pone la cámara donde **todas** las piezas caben en la banda libre
  de la pantalla; `evitar` es la lista de elementos que tapan (la tarjeta, «Controles alternativos», la barra).
- `CAM.cortadas({ objetos, evitar })` regresa las piezas cortadas por el borde o tapadas: úsala en la suite
  (debe regresar una lista vacía a 360 × 640).
- No es automático: cada página lo llama en su botón «Ver todo» con las piezas que tiene en la mesa.
- Con `marco: true` también centra en la banda que deja `evitar` (13 dic; antes medía sin los chips pero centraba
  como si no estuvieran).
- **Navegación (13 dic, la pone el kit en todas las piezas):** rueda hacia el cursor, doble clic que encuadra el objeto,
  clic derecho o Shift + arrastrar para desplazar, pellizco hacia el punto entre los dedos; el punto que se mira no sale
  de la caja de la pieza. La página no toca `zoomToCursor`, `enablePan` ni la proyección (`docs/arquitectura.md`,
  `npm run revisar:duenos`). Prueba: `probar-navegacion.mjs`.
- **Agarrar cosas chicas con el dedo (14 dic, la pone el kit en todas las piezas):** si el dedo baja a 20 px o menos
  de algo que se agarra (lo que no es `libre(ev)`, fuera de «Conocer»), la página recibe el gesto corrido hasta la pieza
  y la cámara no se mueve. Doble toque sobre algo que se agarra lo selecciona (contorno azul): el siguiente arrastre, empiece
  donde empiece, lo mueve; otro doble toque o un toque fuera lo suelta. Solo con el dedo. Prueba: `probar-agarre.mjs`.

### 17.5 Portada sin estorbos (`kit/arranque.js`, `kit/demo.css`)

- A 360 × 640, «Empezar» se ve entero sin deslizar. El kit deja el título y el primer párrafo, sube el botón y
  guarda el resto del texto en «Leer más»; si aun así no cabe, encoge la imagen. No hay que tocar la página.
- Al escribir una portada: el primer párrafo es el que se ve; que diga lo esencial en dos renglones.

### 17.6 Cada objeto, su sonido (`kit/sonido.js`, `kit/sonidos/catalogo.json`)

- Ningún objeto recicla el sonido de otro. Cada pieza declara los suyos y los toca por nombre:
  `declararSonidos("microscopio", { macro: { archivo: "tornillo-macro", respaldo: "trinquete" }, … })` y
  `sonarObjeto("microscopio/macro", fuerza)`.
- El catálogo (`kit/sonidos/catalogo.json`) dice qué archivo es de qué objeto. Sonidos reales CC0, suaves y cortos
  (≤ 1.5 s, ≤ 40 KB), con su crédito en `kit/sonidos/creditos.json` (título, autor, enlace).
- Revisión: `node plantilla/modelos/kit-instrumentos/fuentes/revisar-sonidos.mjs`. Falla si dos objetos comparten
  archivo, si falta el archivo o su crédito, o si la página declara algo distinto del catálogo. Las piezas que aún
  usan los genéricos (`sonar.revolver()`, `sonar.trinquete()`…) salen como «pendientes»; con `--estricto`, fallan.

### 17.7 Revisión de uso real (`revision-uso.mjs`)

- Antes de cerrar un instrumento se usa completo en «Usar», sin Guíame, a 360 × 640 con DPR 3 y toques reales:
  `node plantilla/modelos/kit-instrumentos/fuentes/revision-uso.mjs micro|estereo [carpeta]` (con el semáforo).
- En cada momento toma una captura y revisa: nada encimado ni tapado, nada cortado por la orilla, ningún botón de
  menos de 40 px, un panel a la vez, cada control del 3D a la vista y agarrable, y que cada gesto cambie lo que debe.
- Lo que salió de la primera revisión (12 dic) y ya es regla:
  - el chip de la muestra, «Ver todo» del 3D chico, la × de los avisos, la barra de pasos y los botones de la lupa
    miden 40 px también en el cel;
  - las vistas y la tarjeta de Guíame bajan con la barra de arriba si el estado ocupa dos renglones
    (`--barra-abajo`, lo mide `kit/arranque.js`); antes le tapaban el chip al estereoscópico;
  - la × de un cajón sigue a la vista al bajar la lista (`kit/paneles.js`);
  - «Controles alternativos» no parte la palabra en 360 px;
  - en pantallas de menos de 700 px de alto el campo del ocular cede alto al 3D de los controles;
  - `pxPorMetro` del kit mide proyectando (con el recorte del marco no daba los 40 px a las zonas chicas).
- Para otra pieza: copia el bloque del estereoscópico, cambia la lista de controles y el nombre del gancho de
  pruebas (`pantallaControl`, `controlDeNodo` o `controlEn`, `E`).

### 17.8 Muestras: una sola copia y el dibujo al nivel de la foto

- **Dueño:** el carril A. Toda muestra que se ve con microscopio o estereoscópico vive en `microscopio-demo/` o en
  `estereoscopio/` (dibujo, foto y crédito). Las demás piezas la toman de ahí; ninguna guarda copia propia.
- **Foto en cada aumento:** real, de 2500 px o más, con licencia libre y crédito a la vista. Donde falta, «Foto real»
  enseña la del aumento más cercano y lo dice («Foto a 40×»); la lista de faltantes está en `creditos.json` (`faltan`).
- **Dibujo contra foto:** se comparan lado a lado a 360 px en cada aumento. Si el dibujo se ve más simple (células
  parejas, sin textura, sin estructuras que la foto sí enseña), se le sube el detalle.
- **El detalle fino va por aumento, no por tamaño de lienzo.** En un cel el ocular mide unos 295 px (calidad ligera):
  un umbral como `s > 1` (px por µm) nunca se cumple ahí y el dibujo se queda plano. Usar el campo (`lim < 520` =
  40×) o un umbral que el cel sí alcance (`s > 0.55`).
- **Rendimiento:** tras subir detalle se mide con `medir-ocular.mjs` (`Q="&calidad=ligera"`, CPU ×4): arriba de 30
  cuadros por segundo moviendo el carro y enfocando. Lo muy denso (glóbulos a 4× y 10×) se pinta con un patrón, no
  con miles de círculos.

### 17.9 La foto real es la muestra, dentro del campo (regla de Gato, 12 dic, ronda 2)

Modelo: la raíz de jitomate y la hormiga. La foto no va aparte: es lo que se ve por el ocular, se recorre con el
carro y se desenfoca con el enfoque. El selector va de Dibujo a Realista a Foto.

- **Microscopio.** La laminilla declara `foto: { fase, porFov: { 4500: {…}, 1800: {…}, 450: {…}, 180: {…} } }` en
  `celulas.js` (una foto por objetivo; a 100× se usa la de 40× si no hay otra). Cada foto es un mosaico
  (`hacer-mosaico.mjs`) con `um` (µm por pixel del original) y `tapiz: true` (se repite en espejo hasta la orilla
  del trozo de muestra, que es la misma del dibujo).
- **Escala a la vista.** `um` sale de la barra de la foto (se mide en pixeles) o, si no hay barra, de una
  estructura de tamaño conocido (glóbulo rojo 7.5 µm, núcleo, estoma). `fotos/creditos.json` lleva `um`,
  `um_evidencia` (cómo se midió; «estimada, verificar» si no hubo barra) y `en_el_campo` (en qué objetivos se usa).
  Una foto cuyo campo real no llena el objetivo no va en ese objetivo, aunque su título diga «400×».
- **Licencia:** debe permitir cambios (CC0, CC BY, CC BY-SA): la foto se recorta y se repite. El crédito corto
  («Foto: autor (licencia)») sale bajo el campo; el completo, en la ficha.
- **El botón «Foto real»** se queda solo donde la foto todavía no puede ser el campo (charco, mejilla, yogur).
- **Estereoscópico.** Toda muestra llena el campo: un ejemplar suelto (insecto) va sin fondo sobre la placa
  (`quitar-fondo.mjs` quita solo el negro que toca la orilla; las partes negras del ejemplar se quedan); una
  superficie (hoja, pluma, penca) lleva `repetir: true`. Una muestra nueva solo de foto se declara con
  `pintar: mancha(color, rx, ry)` y `deFoto: true` (`muestras.js`): no se inventa un dibujo.
- **Pila de enfoque.** `FOTOS[id].pila = [{ mosaico, z }]` mezcla los dos planos vecinos al foco
  (`foto-campo.js`). Al 13 dic no hay ninguna pila libre de seres vivos (se buscó en Commons, Zenodo y Figshare):
  las muestras usan `cuerpo` y `baja` (lo alto y lo bajo enfocan aparte).

### 17.10 Sonidos: tomas, roce y sala (regla de Gato, 12 dic, ronda 2)

- **Nunca dos iguales seguidas.** Un archivo puede traer hasta 4 tomas del mismo gesto separadas por silencio
  (`hacer-sonido.mjs --tomas=a-b,c-d`); el kit las parte al bajar y `sonarObjeto` toca una distinta de la anterior,
  con tono y volumen un poco distintos cada vez.
- **Lo continuo suena de corrido.** Girar un tornillo o deslizar el carro no son clics repetidos: el objeto se
  declara con `continuo: true` y la página llama `roceMovido("pieza/objeto", delta, rapido)` cada vez que el mando
  se mueve (`rapido` = el cambio por segundo que ya cuenta como rápido). El kit mantiene un bucle sin costura cuyo
  volumen y tono siguen la velocidad del dedo y se apaga solo al soltar. Sin grabación continua (≥ 0.6 s), el roce
  se sintetiza con el `tono` del objeto.
- **Sala de sonidos** (`interactivos/sala-sonidos/`): por cada objeto, 3 o 4 candidatos CC0 que se oyen con el
  mismo motor de las piezas. Lo elegido se guarda en el aparato (se oye al momento en las piezas) y se descarga
  como `elecciones.json`, que va en `kit/sonidos/` y manda sobre el catálogo. Los candidatos se preparan con
  `preparar-sala.mjs` y los vigila `revisar-sonidos.mjs`.

### 17.11 Maitl: el agarre de todas las piezas (`kit/maitl.js`, encargo de Gato, 15 dic)

Problema en el cel y en la PC: al llevar la cápsula o el tubo a la flama, el objeto se soltaba al levantar el dedo o al
no cumplir una condición; no se podía mover la cámara mientras se sostenía; la profundidad y la altura no se controlaban,
y el movimiento cambiaba con el ángulo de la cámara. Toda pieza donde algo se lleva con la mano usa `crearMano`:

- **Agarre pegado.** Tocar o arrastrar un objeto lo toma y se queda en la mano aunque se levante el dedo. Solo sale de
  ella de dos maneras: bajándolo hasta tocar una **superficie válida**, o con el **gesto de soltar** (doble toque sobre el
  objeto, o el botón «Soltar», que es un `.boton` del tamaño de los demás). Soltarlo en el aire lo deja caer: la página
  decide qué le pasa (`alCaer`).
- **Un dedo lleva, dos dedos son de la cámara.** Con algo en la mano, un dedo en cualquier parte del lienzo lo mueve (el
  objeto conserva su distancia al dedo: no hay que taparlo). Dos dedos giran y acercan la cámara sin soltar. Con mouse:
  botón derecho gira y la rueda acerca.
- **El movimiento sale de la mesa, no de la pantalla.** El dedo es un rayo que se corta con el plano de trabajo
  (horizontal, a la altura de la mano): el mismo recorrido sobre la mesa hace lo mismo desde cualquier ángulo. El objeto
  sigue ese punto a paso de mano (1.2 m/s): con la cámara casi al ras no brinca.
- **Ayudas de profundidad.** Sombra sobre lo que hay debajo y línea vertical hasta ella. Un aro por zona (`zonas`):
  tenue de lejos, ámbar cuando el objeto está encima o debajo, y brillante cuando además está a su altura. **El aro
  no jala en horizontal**: llevarlo hasta ahí es del alumno.
- **La altura va aparte: una flecha pegada al objeto** (Gato, 16 dic: la perilla de la orilla tapaba pantalla y se
  sentía ajena al objeto). Al tomarlo, el objeto sube al plano de trabajo de la tarea (`plano(obj)`). Mientras se
  sostiene lleva al lado una flecha vertical (44 × 68 px, del lado donde no estorba su pinza); arrastrarla lo sube y lo
  baja pegado al dedo (flechas del teclado sobre ella). Un segundo dedo durante ese gesto es de la cámara.
- **Altura de tarea.** Al llegar sobre una zona (alinearse con ella moviendo la mano) el objeto se acomoda **cerca** de
  su altura: a `cerca` m de ella (por omisión su tolerancia + 8 mm; `cerca: false` lo apaga). Queda en ámbar, no
  brillante, y nunca se pone solo en una superficie: el último tramo lo afina el alumno con la flecha, cuya punta
  ámbar dice hacia dónde. Si ya venía cerca, no se mueve; tomar algo que ya está en su zona no lo acomoda.
- **La perilla «Altura» vive solo en «Controles alternativos»**: `alternativos: elemento` es el panel de la página
  donde va; sin él no hay perilla. Nunca suelta en pantalla.
- **Una corrección fina no es un toque:** el gesto que movió el objeto (aunque sean 4 px) no cuenta para el doble toque
  de soltar.
- **Condición rota: avisa y espera.** Si `condicion(obj, …)` regresa un motivo, el objeto tiembla en la mano, el cel
  vibra y la página recibe `alAvisar`. No se suelta ni vuelve a su lugar: se corrige con el mismo gesto (`alCorregir`).
  Bajarlo donde no se puede dejar da el aviso `aqui_no`.
- **Gestos propios de la pieza** (las pinzas con pellizco, «Controles alternativos», teclado): `M.tomar(id)`,
  `M.llevar(x, z)`, `M.altura(h)` y `M.soltar()` mueven el mismo estado. `pasa(ev)` deja pasar a la página el dedo
  que cae en un control suyo (la llave del gas) mientras se sostiene algo.
- **Con `crearCamara`:** se le pasa `camaraKit: CAM`; los dedos que la mano atiende ya no pasan por el agarre de
  cosas chicas ni por la selección con doble toque de §17.4.
- **Pruebas:** `probar-maitl-nucleo.mjs` (node: regresión de cada regla y un «mono» de 60 000 gestos con números raros y
  la página fallando) y `probar-maitl.mjs` (Chrome a 360 × 640, DPR 3, multitoque: regresión de cada punto y dos monos).
  Página de prueba: `interactivos/maitl/`. Una pieza que adopte la mano corre las dos antes de cerrar.

**Tacto real, etapa 1 (19 dic; diseño completo en `docs/maitl-tacto.md`).** La pieza declara datos y Maitl hace el
tacto:

- **`tacto.json` junto a la pieza** (`kit/tacto.js` lo valida al cargar y truena con el renglón malo): cada objeto con
  su `material` (de `kit/datos/materiales-tacto.json`), su `masa_g`, su `forma` y su casa; los estorbos `fijos`; y los
  `controles` con su `friccion` (1 = se detiene al soltarlo, 0 = sigue por inercia). Se pasa con
  `crearMano({ tacto })`: un objeto que no esté en el archivo es error.
- **Lo soltado se queda donde cae y se apoya.** Ya no vuelve solo a su lugar. La página recibe `alCaer(o, { rapidez })`
  y `alPoner(o, sup, { rapidez })` y decide con los umbrales del material (aviso, rotura).
- **Nada atraviesa nada.** Ni al llevarlo, ni al caer, ni al acomodarse en una superficie. Si queda encimado sale
  subiendo a paso de mano, no de un brinco.
- **El peso se siente.** Lo pesado tarda más en seguir al dedo (tabla `peso` de los materiales: 0 s a 10 g, 0.18 s a
  1 kg) y se ladea hasta 4° al arrancar y frenar (no con «reducir movimiento»).
- **Inventario y teletransportes.** Los objetos del `tacto.json` son el inventario: ninguno desaparece ni se duplica.
  Un objeto solo cambia de lugar de golpe con `M.sincronizar(id, { motivo: "reinicio" | "rescate" })`; cualquier otro
  salto queda en `N.teletransportes` y `revisar()` lo reporta. El mono exige inventario conservado y cero
  teletransportes.
- **Vibración:** ajuste `vibracion` (encendido por omisión; se apaga en Ajustes). `vibrar()` del kit ya lo respeta.

## Laminilla nueva (microscopio; el mismo patrón sirve para cualquier catálogo de muestras)

Una laminilla = **una entrada en `MUESTRAS`** (`celulas.js`: cómo se dibuja) **+ un módulo de datos**
`laminillas/<id>.js` (planos, señales y guía). Si la laminilla es solo foto, el dibujo puede faltar; el módulo de datos no.

1. **Imagen.** Dibujo y Realista generados (`crear`, `pintar`, `pintarR`) o foto real con licencia libre (§5, `foto`,
   `credito`). Si es foto explorable, el Dibujo se calca de ella con las mismas coordenadas (así las señales sirven en las
   tres vistas).
2. **Planos de enfoque** (en el módulo): `planos: [{ id, z, nombre, ve }]`, 2 o 3, con `id` = `arriba` | `medio` | `abajo`.
   `medio` es obligatorio y va en `z: 0` (es el plano de la laminilla, con el fondo). `z` = altura en «tolerancias de foco»
   del objetivo (+ = más arriba en la muestra; ±2 da una vuelta corta del micrométrico a 40×). `ve` = qué se enfoca ahí
   (sale en el cartel de Señalar). Qué se pinta en cada plano lo dice la entrada de `MUESTRAS`:
   - `capaDe(c, estilo)` → 0 (medio), 1 (arriba) o 2 (abajo) para cada célula (sin él, todas en medio);
   - `capas: { 1: fn, 2: fn }` para lo que no es célula (granos, otra capa de células, cloroplastos del interior…):
     `fn(ctx, s, m, { fov, dx, dy, lim, estilo, pinta })`, con el ctx ya en µm y movido por el carro.
   Los planos solo se separan a 10× y 40× (a 4× todo enfoca junto, como en el real; en la Foto hay un solo plano).
3. **Señales**: `senales: [{ nombre, aumentos: [4, 10, 40], plano, donde }]`, en orden de prioridad (salen máx. 4).
   Sin `plano` = vale en el plano que esté enfocado. `donde`:
   - `{ puntos: [[x, y], …] }`: µm de la imagen desde su centro (x a la derecha, y hacia abajo, carro centrado), medidos
     sobre la foto o el dibujo; sirven en todas las vistas;
   - `{ regla: "nucleo" }`: la estructura más cercana al centro del campo, calculada del dibujo (reglas en
     `senalar.js`: tejido, celula, nucleo, nucleolo, pared, membrana, citoplasma, granos, burbuja, bacteria, atras,
     estoma, ostiolo, oclusiva, cloroplasto, mesofilo, diatomea, rafe, estrias, restos). Para una forma nueva se agrega
     su regla ahí;
   - `foto: [[x, y], …]`: puntos marcados a mano sobre la foto real, para la vista Foto cuando la regla solo sirve en el
     dibujo.
   Una señal sale solo si el aumento está en la lista, su plano está enfocado, el punto cae dentro del campo y no queda
   bajo una burbuja.
4. **Guía** (1.° de secundaria; **máx. 2 renglones por tarjeta** en el cel): `guia: { que, buscar, truco, error,
   reto: { pregunta, opciones: [2–3], correcta, porque } }`. `porque` = una línea que explica la respuesta.
5. **Muestras muy densas** (sangre, bacterias, epidermis de células chicas): las «células» son baldosas de 100 µm y su
   contenido se genera al verlas (`generar` en `celulas2.js`); las reglas de Señalar recorren el contenido de las baldosas
   cercanas. Foto suelta (sin escala para recorrerla): en `fotos/creditos.json` como `<id>-<aumento>` (o
   `<id>-<aumento>-<algo>` si hay varias) y `fichaFotos: true` en `MUESTRAS` (crédito corto bajo el campo, completo en la ficha).
6. **Pruebas**: agregar el id a `LAMS` y sus casos a `esperado` en el grupo `laminillas` de `captura-demo.mjs`
   (`SOLO=laminillas`, `PARTE=1|2|3`): planos distintos y paso suave, Señalar por aumento y plano, guía completa.

## El kit: cómo se arma un instrumento nuevo (modelo + archivo de datos)

Desde el estereoscópico (7 dic 2026) lo común vive en `plantilla/interactivos/kit/`, sacado del microscopio por la regla de
tres (lo que de verdad se repitió). El microscopio ya corre sobre el kit (misma suite en verde) y el estereoscópico
(`plantilla/interactivos/estereoscopio/`) es el primer instrumento hecho con él: es el ejemplo a copiar.

### Lo que pone cada instrumento

| Pieza | Dónde | Qué es |
|---|---|---|
| Modelo | `plantilla/modelos/<id>/fuentes/modelar.py` → `<id>.glb` | Blender por código; nodos `<prefijo>_<parte>` con el pivote en su eje; materiales simples con extras `cv_tipo`, `cv_hex`, `cv_gris` (los pinta `npr.js`) |
| Datos | `plantilla/interactivos/<id>/<id>.json` | la forma de `plantilla/datos-instrumentos/` (carril C, su `README.md`): partes, controles, guía, cuidado, errores, resultado, prueba, niveles, evidencia, fuentes |
| Página | `index.html` + `<id>.js` + `<id>.css` | la cáscara común (`../kit/demo.css`, `tema.css`, `tema.js`) con los mismos ids; el JS conecta modelo, datos y kit, y hace lo propio del instrumento (física, vista por el ocular, sonidos) |
| Pruebas | `plantilla/modelos/<id>/fuentes/captura-<id>.mjs`, `medir-<id>.mjs` | toques reales, Guíame completa, prueba, reto, evidencia; cps con GPU real y CPU ×4 |

### Los módulos del kit

| Módulo | Da | Ids que espera en la página |
|---|---|---|
| `datos.js` | `cargarDatos(url)` y `leerDatos(d, { hechos, cuando, formulas, nivel })` → fichas, orden, alias (`otros_nodos`), controles, pasos con `hecho(s)` ya compilado (y `cadaCuadro` si usa «durante», `pide` si pide respuesta), cuidado, **`guiame`** (cuidado y guía en el orden de `orden_guiame`), **`arranqueGuia`**, errores con **`f`** compilada y `resumenErrores`, preguntas y **retos con `condiciones[j].f`** (las de solo texto: `manual`), `derivar(s)`, `faltan` y `sinEntender` | — |
| `condicion.js` | `compilar(texto)` → función del estado, o `null` si no se entiende | — |
| `resaltado.js` | `crearResaltado({ partes, parteDe, parteEn, camara, lienzo, escena, zonaLibre, titulo, activo, cambio, grosor })` → seleccionar, quitar, colocar (etiqueta con línea), caja; `llenarFicha([nombre, para_que, como, error])` | `etiqueta`, `etiqueta-linea`, `ficha`, `ficha-titulo/sirve/uso/error` |
| `guiame.js` | `crearGuiame({ pasos, sesion, listo, alListo, alCambiarPaso, responder, arranque, aplicar })` → `G` (activa, paso), `reiniciar(v)` (aplica el arranque), `evaluar(s)` (marca sola los pasos en orden), `actual(s)` (control a resaltar, `cadaCuadro`), `llenarLista()`; un paso con `acciones: [[texto, f]]` muestra botones; con `pide` y `responder(variable, valor, paso)` muestra el campo para escribir el número | `pasos`, `paso-num`, `paso-texto`, `paso-acciones`, `pasos-lista`, `pasos-barra-txt`, `pasos-relleno`, `pasos-pastilla` |
| `prueba.js` | `crearPrueba({ preguntas, reto | retos, sesion, abrirResumen, perfecto, repaso, vibrar, aplicar, barajar })` → abrir, mostrarReto, empezarReto, terminarReto(ok), **`revisar(s, { final })`** (condiciones del reto), `irReto(i)`, `actual()`, `reto.activo`; **varios retos** se turnan («Otro reto», «Siguiente reto»); `retoDeDatos(L.retos[i], extras)` arma uno del archivo; `barajar: true` revuelve las opciones (`data-k` = índice del archivo) | `prueba`, `prueba-cuerpo`, `prueba-cerrar`, `reto-reloj` |
| `evidencia.js` | `crearSesion(clave, idsDeErrores)` (localStorage, sin datos personales) → pasos, error(id), pregunta, examen, reto (guarda el `id` del reto), **`anotar(lista, x)`** (datos propios, p. ej. respuestas), **`guardar()`**; **`vigilarErrores(L.errores, { sesion, alEntrar, alSalir })`** → `revisar(s)` cuenta cada error una vez por situación, `reiniciar()`; `filasResumen` + `llenarResumen` | `resumen`, `resumen-lista` |
| `perillas.js` | `crearPerilla(contenedor, { id, nombre, aria, continua }, { activo, mover(id, u), tocar? })`: arrastre vertical o en círculo, rueda, teclado (flechas, Enter); `girarPerilla(el, grados, valor, texto)` | un contenedor (p. ej. `consola`) |
| `respuesta.js` | `campoRespuesta(pide, alResponder)` → formulario con número y unidad (o un botón por opción); `leerNumero("12,4 g")` → 12.4. Lo usa Guíame; la página lo puede poner en un reto | — (clases `kit-respuesta*` en `demo.css`) |
| `movimiento.js` | `crearResorte({ frecuencia, amortiguamiento, min, max, alTope })` → `objetivo`, `paso(dt)`, `quieto()` (fiel, resorte, columna); `crearArrastre({ camara, lienzo, objetos, zonas, alSoltar, activo })` → `arrastrando()`, `poner(objeto, zona)` (para controles alternativos) | — |
| `mezcla.js` | sin three (se prueba en node): `crearContenido(S, { sustancia, mL, gramos })` → agregar, sacar (verter, filtrar), agitar/paso (turbio → se asienta en `reposo_s`), calentar(dt, W)/evaporar (deja la costra), `ph()`, `identificar()`, `apariencia()`, `sedimento()`, `costra()`; `alturaPorVolumen` / `volumenPorAltura` (tabla `nivel_por_volumen`), `phDeMezcla`, `colorDePH(ph, carta)`, `seguir(valor, objetivo, tau, dt)` | — |
| `liquido.js` | `crearLiquido(nodo, { contenido, tabla })` → recorte horizontal al nivel (calibrado con la tabla), tapa por las caras de atrás, `capacidad()`/`exceso()` al inclinar, pico, boca; `verter(origen, destinos, dt, { chorro, guia, piso })` (se conserva todo; derrame si no cae dentro; con `dt = 0` solo predice); `crearChorro(escena)`, `crearGota(nodo, { hasta, ritmo, alLlegar })`, `materialMancha` + `mojar` + `pasoMancha` (tira de pH), `solidoVisible`, `sedimentoAlFrente` | — |

También en `kit/` (desde el 7 dic, con OK de Gato):
- `npr.js`: materiales, contorno y realce; desde el kit v2 también `liquido` (translúcido hasta que `crearLiquido` lo toma), `flama` y `luz` (emisivas, aditivas; la llama ondula con `uTiempo`, que avanza la página);
- `sonido.js`: sonar, alternarSonido, vibrar y luzLED; kit v2: `sonar.pesa`, `tope(f)`, `gota(alto)`, `verter(f)`, `hervor`, `vertido`;
- `tema.css`: fuente, paleta y estilos A/B. La fuente sigue en `microscopio-demo/fuentes/`;
- `tema.js`;
- `demo.css`: la cáscara (portada, barra, vistas, ficha, Guíame, prueba, resumen, ocular).

Blindaje en celular (8 dic, §13):
- `arranque.js` (script normal, antes de `tema.js`): aviso de error desde el arranque y rellenos (`roundRect`, `Array.at`);
- `aviso-error.js`: `instalarAvisos(nombre)`, `reportar(err, donde)`, `proteger(fn, donde)`, `alFallarCarga(que)`; para las pruebas, `window.__avisosError`;
- `lienzo-seguro.js`: `lienzoBlando`, `lienzo` y `contexto2d` (según el modo seguro), `seguro`, `prenderSeguro`, `soltar`, `LADO_MAX`, `conFiltro()`, `medir`, `vigilarNegro`, `vigilarVista3d`;
- `mosaico.js` avisa si no carga la foto o un cuadro.

`microscopio-demo/npr.js` quedó como reenvío de una línea para `plantilla/biblioteca/direcciones/giro.js`, del carril B.
Se borra cuando B cambie su import.

### Pasos para uno nuevo

1. **Modelo** con el instrumento real de referencia (ficha técnica con medidas) en `fuentes/modelar.py`; exportar con
   gltfpack (`-cc -kn -km -ke`) y copiar el `.glb` a la carpeta de la página.
2. **Datos**: copiar la forma de un JSON del carril C. Las condiciones van en texto con los `id` de `variables` y
   `derivadas`; correr `leerDatos` y dejar `faltan` vacío. Lo que quede en `sinEntender` lo da la página en `hechos`.
3. **Página**: copiar `estereoscopio/index.html` (mismos ids) y su JS como base:
   - modelo → `materialNPR`;
   - mapa nodo → control;
   - zonas de toque para lo chico;
   - gestos en el 3D con la cámara quieta mientras el dedo está en un control;
   - un `estado()` con las variables y lo que calcula la página;
   - cada cuadro: `GUIAME.evaluar(estado())`, `ERRORES.revisar(estado())` (`vigilarErrores`) y `PRUEBA.revisar(estado())`;
   - blindaje (§13): `<script src="../kit/arranque.js"></script>` antes de `tema.js`; `instalarAvisos("<nombre>")` al
     inicio del JS; `registrarError` → `reportar`; `vigilarNegro` tras pintar el campo y `vigilarVista3d` tras
     `renderer.render`; ganchos de prueba `sonda3d` y `campoDebe`.
4. **Conocer**: `crearResaltado` + recorrido por `L.orden`; la ficha sale de `L.fichas`.
5. **Pruebas y medidas**: copiar `captura-estereo.mjs` (trae el recorrido de Guíame en 390 × 844 @3 con
   `crearRevisor`) y `medir-estereo.mjs`; medir arranque con `medir-arranque.mjs`
   (`PAGINA=<carpeta>`; si el evento y el gancho no son `<carpeta>-listo` y `__<carpeta>`, `EVENTO=` y `GANCHO=`).

### Sonidos para audífonos (8 dic)

- Una sola salida para todo: repisa −8 dB desde 2.5 kHz + paso bajo de 5 kHz + compresor-limitador + volumen.
- Cada sonido real se iguala al bajarlo (RMS máximo en ventanas de 30 ms → ≈ −14 dBFS); los sintetizados ya no usan
  ruido agudo (crujido y salpicadura en banda de 1–3.5 kHz).
- Sin ráfagas: cada sonido tiene su intervalo mínimo (`listo(nombre, ms)`: trinquete 45 ms, interruptor 90, vidrio 200…)
  y nunca suenan más de 8 a la vez.
- Volumen: empieza en 60 % y se recuerda (`localStorage` «codice-volumen»). Se cambia en Ajustes, y
  el botón de la pieza es el de Ajustes, que abre con el volumen a la vista (23 dic; antes había un botón «Sonido» con su
  panelito). En cel angosto (< 480 px) el botón va solo con su ícono; en el microscopio, una fila más abajo.
- Prueba: `probar-sonido.mjs` (`SITIO=…`): igualados (el más fuerte ≤ 2.5 × el más suave), nada pasa de RMS 0.35 a 100 %.

### Kit v4 (9 dic): mesa de varios modelos, arrastre a un destino y piezas 2D

Lo que el carril C tuvo que hacer a mano en el termómetro, la probeta, el pH y el dinamómetro (`docs/carriles/C.md`,
«Qué le faltó al kit»). Las páginas que ya existen siguen funcionando igual: se cambian a estas piezas cuando C quiera.

| Módulo | Qué da |
|---|---|
| `mesa.js` | `precargar(urls)` y `cargarMesa({ cargador, escena, modelos })`: varios `.glb` cada uno en su lugar, copias de un mismo modelo (con otro color si hace falta), material del kit y contorno. `M.nodo(pieza, nombre)`, `M.mallas()`, `M.de(objeto)` → `{ pieza, nodo }`, `M.caja()`. |
| `movimiento.js` · `crearArrastreA` | Arrastrar un objeto hasta un destino. «Soltar sobre» se mide en pantalla (46 px o el radio del destino, lo que sea mayor). Un toque sin arrastrar llama a `alTocar`. Si `alSoltar` devuelve `false` o un texto, el objeto regresa. |
| `lupa.js` · `crearLupa` | Lectura de cerca en 2D: un tramo de la escala ampliado, con su marca. Con `alMover` se ajusta con el dedo o con ← →. |
| `arrastre2d.js` · `crearArrastre2D` | El mismo arrastre a un destino para lo que la página dibuja en un lienzo 2D. El toque nunca mide menos de 22 px de radio. |
| `senal.js` · `apuntar2D` | La flecha de Guíame sobre un elemento 2D o un punto de la pantalla. Con `hacia`, viaja del objeto al destino: «arrastra esto hasta allá». |
| `prueba.js` · `campo` | Reto con respuesta escrita: si el reto trae `pide`, el kit pone la tarjeta con el campo, sube el reloj (`--reto-alto`) y la quita al terminar. |
| `camara.js` · encuadre | La tarjeta de Guíame cuenta de un solo lado (donde cae su centro). Antes, si cruzaba media pantalla, el encuadre se apagaba. |
| `sostener.js` · `crearSostener` | Verter mientras se sostiene: con el dedo sobre el objeto o el botón, o con Espacio/Enter. Un clic suelto no vierte. `cuadro(dt)` cada cuadro; `alCambiar(sostenido)` para frenar la cámara y el sonido. |
| `reloj.js` · `crearReloj` | Reloj acelerado (`segPorMin`, 8 s reales por minuto; `?reloj=N` lo cambia). `cuadro(dt)` no salta más de 250 ms si la pestaña se durmió; `texto()` da «m:ss». |
| `fantasma.js` | `tragarClics(raiz)`: tras abrir una vista con un toque, el clic que el cel manda después no le pega al botón que quedó debajo. `abrioPorToque(raiz)` dice si se abrió con el dedo. El teclado no se traga. |

**Ejemplo** (un dinamómetro con soporte, tres cilindros que se cuelgan del gancho y una lupa para leer la escala):

```js
import { precargar, cargarMesa } from "../kit/mesa.js";
import { crearArrastreA } from "../kit/movimiento.js";
import { crearLupa } from "../kit/lupa.js";
import { crearSenal } from "../kit/senal.js";
import { crearPrueba, retoDeDatos } from "../kit/prueba.js";

const previos = precargar(["soporte.glb", "dinamometro.glb", "cilindro.glb"]);     // al abrir, antes que lo demás
const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);

// 1 · la mesa: metros; x a la derecha, z hacia el alumno
const M = await cargarMesa({ cargador, escena, modelos: [
  { id: "soporte", datos: previos[0], en: [-0.1, 0, 0], ocultar: ["soporte_anillo"] },
  { id: "dinamometro", datos: previos[1], en: [-0.1, 0, 0] },
  { id: "aluminio", datos: previos[2], en: [-0.16, 0, 0.135], copias: [
    { id: "hierro", en: [-0.12, 0, 0.135], color: { C9CBD0: "5E636D" } },
    { id: "laton", en: [-0.08, 0, 0.135], color: { C9CBD0: "C9A24A" } } ] },
] });
const camaraKit = crearCamara({ camara, controles, lienzo, mallas: () => M.mallas(), lejos, volver, marco: true });

// 2 · arrastrar un cilindro al gancho (o regresarlo a la mesa)
const gancho = () => puntoGancho();            // Vector3 del mundo donde cuelga el objeto (lo calcula la página)
const A = crearArrastreA({ camara, lienzo,
  objetos: ["aluminio", "hierro", "laton"].map((id) => ({ id, nodo: M.pieza(id).raiz })),
  destinos: () => [{ id: "gancho", punto: gancho(), radio: 0.03 }],
  alTomar: () => { controles.enabled = false; },
  alTocar: (o) => aviso("Arrástralo hasta el gancho del dinamómetro."),
  alSoltar: (o, destino) => {
    controles.enabled = true;
    if (destino && E.colgado !== "nada") return "Primero descuelga el que ya está.";   // regresa solo
    E.colgado = destino ? o.id : "nada"; cambio();
  } });
// controles alternativos (estándar §8): un botón por objeto hace lo mismo que el arrastre
boton.addEventListener("click", () => A.poner("hierro", "gancho"));
// al tocar una pieza en «Conocer»: M.de(objeto) → { pieza: "hierro", nodo: "cilindro_cuerpo" }

// 3 · la lupa de la escala (solo se lee: sin alMover)
const lupa = crearLupa({ contenedor: $("escena"), titulo: "Escala de cerca: cada raya es 0.1 N",
  min: 0, max: 5, ventana: 1.2, menor: 0.1, media: 0.5, mayor: 1, unidad: "N", valor: () => E.lectura });
function despuesDeCadaCuadro() { lupa.mostrar(vista === "dinamometro"); lupa.pintar(); SENAL.colocar(); }

// 4 · Guíame señala también lo 2D
const SENAL = crearSenal({ contenedor: $("escena"), camara, lienzo });
function alCambiarPaso(paso) {
  if (paso.id === "leer") SENAL.apuntar2D(() => lupa.xDe(E.lectura));              // la marca de la lupa
  else if (paso.id === "colgar") SENAL.apuntar2D(() => A.pantalla(cilindro()), { hacia: () => A.pantalla(gancho()) });
  else SENAL.apuntar(mallasDelPaso(paso));                                          // 3D, como siempre
}

// 5 · retos que piden escribir: en el archivo de datos, "pide": { "variable": "respuesta_peso", "etiqueta": "Peso del hierro", "unidad": "N" }
const PRUEBA = crearPrueba({ preguntas: L.preguntas, sesion, retos: L.retos.map((r) => retoDeDatos(r)), aplicar,
  campo: { alResponder: (variable, valor) => {
    E[variable] = valor; E.respondio = true;
    return Math.abs(valor - E.lectura) <= 0.1 ? PRUEBA.revisar(estado(), { final: true }) !== null : "No es lo que marca el dinamómetro.";
  } } });
```

- **En 2D** (una carta de colores, una laminilla dibujada): `crearArrastre2D({ lienzo, objetos: () => [{ id, x, y, radio }], destinos, alMover, alSoltar })`.
  El kit lleva el gesto; la página guarda la posición en `alMover` y vuelve a dibujar.
- **Pruebas:** `modelos/kit-instrumentos/fuentes/mesa.html` (36 casos, con los `.glb` del dinamómetro) y los 7 casos
  «reto con campo» de `dom.html`; corren con `probar-kit.mjs`.

### Kit v3 (7 dic): que un alumno nuevo lo use sin ayuda

| Módulo | Qué da | Cómo se usa |
|---|---|---|
| `kit/camara.js` | límites, doble toque, rescate y encuadre en la franja libre | `CAM = crearCamara({ camara, controles, lienzo, mallas, lejos, volver, activo, libre, marco: true, cambio })`; `CAM.revisar(t)` en cada cuadro y `CAM.limites()` al cambiar de tamaño |
| `kit/senal.js` | flecha sobre la pieza del paso | `SENAL = crearSenal({ contenedor, camara, lienzo })`; `SENAL.apuntar(mallas o null)` y `SENAL.colocar()` en cada cuadro |
| `kit/bienvenida.js` | recorrido inicial de 3 tarjetas | `bienvenida({ clave: "<id>-bienvenida-v1", pieza: "el termómetro" })` al terminar de cargar |
| `kit/sonido.js` + `kit/sonidos/` | sonidos reales CC0 (flama, hervor, agua, perilla, interruptor, clic, vidrio) con respaldo sintetizado | `sonar.*` como antes; `bucle("flama", encendida, volumen)` en cada cuadro para lo que suena de corrido; `sonar.servir()` |
| `kit/tema.js` | estilo A público; B solo con `?estilo=b` | sin cambios en la página |

- Los sonidos se bajan al prender el sonido (no al abrir la página): 7 archivos MP3, ~104 KB en total. Fuente,
  autor y licencia de cada uno en `kit/sonidos/creditos.json` (todos CC0 1.0, de freesound.org).
- Ganchos de prueba que usa `probar-camara.mjs`: `camaraKit()`, `ponerCam(p, t)` y, del kit,
  `CAM.posesDePrueba()`, `CAM.libreEn(x, y)`, `CAM.distancia()`, `CAM.rescates`, `CAM.dobles`.
- El archivo de datos de la página y el de `plantilla/datos-instrumentos/` siguen siendo copias idénticas: los
  textos de Guíame se cambian en los dos.

### Kit v2 (7 dic): lo que pidió el carril C

Lo que la balanza hacía por fuera ya lo da el kit (la balanza sigue pasando su suite sin cambios: todo es opcional):

```js
const L = await cargarDatos("balanza.json");
const ERRORES = vigilarErrores(L.errores, { sesion, alEntrar: (e, s) => aviso(TEXTO_ERROR[e.id]?.(s) || e.consecuencia) });
const GUIAME = crearGuiame({ pasos: L.guiame, sesion, listo, arranque: L.arranqueGuia, aplicar: (a) => Object.assign(E, a),
  responder: (v, x) => { E[v] = x; E.respondio = true; return fielQuieto() || "El fiel todavía se mueve: espera."; } });
const PRUEBA = crearPrueba({ preguntas: L.preguntas, sesion, barajar: true, aplicar: (a) => Object.assign(E, a),
  retos: L.retos.filter((r) => !r.usa).map((r) => retoDeDatos(r, { empezar, bien: "…", fueraDeTiempo: "…" })) });
// cada cambio: GUIAME.evaluar(s); ERRORES.revisar(s); al responder un reto: PRUEBA.revisar(s, { final: true })
sesion.anotar("respuestas", { dif });         // datos propios en la evidencia
```

| Pedido de C (pulido del 2.º encargo y «Lo que el kit tendrá que ofrecer») | Dónde quedó |
|---|---|
| 1 · 5 respuesta escrita con tolerancia | `pide_respuesta` → `paso.pide` (unidad de la tolerancia) + `responder` de Guíame; `respuesta.js` |
| 2 varios retos | `crearPrueba({ retos })`, `retoDeDatos`, `revisar`, `irReto` |
| 3 · 4 condiciones de errores y retos; Guíame con cuidado intercalado | `leerDatos`: `errores[i].f`, `retos[i].condiciones[j].f`, `guiame` (`orden_guiame`) |
| 5 · 10 arranque de Guíame y de cada reto | `arranqueGuia`, `retos[i].arranque` + `aplicar` |
| 6 · 11 evidencia | `anotar`, `guardar`, `vigilarErrores`; el reto guarda su `id` |
| 7 `medir-arranque` | `balanza` en la tabla; `EVENTO`/`GANCHO` para otros |
| 8 sonidos | `pesa`, `tope`, `gota`, `verter`, `hervor`, `vertido` |
| 9 gramática | redondeo, `(no X) durante`, `null`, ids con número, `durante 1s` |
| 10 opciones sin barajar | `barajar: true` (apagado por defecto: las suites que tocan por posición siguen igual) |
| 12 · 3 movimiento que resulta, arrastrar a una zona | `movimiento.js` |
| 8 · 30 tipos `liquido`, `flama`, `luz` | `npr.js` (`pantalla` y `rejilla` siguen como toon) |
| 16–25, 27–29 líquidos | `mezcla.js` + `liquido.js` (ver abajo) |

**Líquidos** (separar mezclas y pH). El contenido es de `mezcla.js` y el dibujo de `liquido.js`:

- `crearLiquido(nodo("vaso_liquido"), { contenido, tabla: d.contenido.nivel_por_volumen.tabla })`, creado con el
  recipiente derecho. La malla de C es ≈ 2 % más chica que el recipiente real; con la tabla se calibra (nivel a ±0.15 mm
  de la tabla en vaso y matraz).
- Al inclinar, el plano sigue horizontal y conserva el volumen. `verter(origen, [destinos], dt, { chorro })` saca lo que
  rebasa por el punto más bajo de la boca, hacia donde mira el recipiente. Si cae dentro de un destino, entra con todo:
  líquido, lo suspendido, lo disuelto y el calor. Si no, es derrame. Con `guia: { arriba, abajo }` (agitador) baja por la
  varilla.
- La arena asentada no se va al decantar (solo sale lo suspendido). Para que no se tiña: `sedimentoAlFrente(nodo)`.
  `solidoVisible(nodo, g / 20)` sigue la regla de escala de cada recipiente.
- Filtrar: `destino.agregar(embudo.sacar(q, { solidos: roto ? "suspendido" : "ninguno" }))`. Pasa agua con lo disuelto
  y `identificar()` da `agua_con_sal`. Evaporar: `capsula.calentar(dt, W)` sube a ebullición y evapora con 2257 J/g; al
  secarse, `costra()` son los gramos de sal. Para CDMX: `ebullicion: 92`.
- pH: `ph()` de la mezcla y `colorDePH(ph, carta)`; la tira con `materialMancha` + `mojar(mat, punto, hex)`. El color
  avanza desde la gota en 1.5 s. Contaminar un gotero = `frasco.agregar(otra, 0.05)`.
- **Modelo de pH (8 dic):** con `acido_neto_mol_L` (+ ácido, − base) la sustancia es débil: ácido y base se
  neutralizan por equivalentes y lo que sobra da el pH con su propia constante (sale de su pH y su `acido_neto`, así
  cada sustancia sola da el pH de su ficha). Sin `acido_neto_mol_L` se toma como fuerte. Los productos cuentan como
  neutros (el CO₂ del bicarbonato se va). 5 mL de vinagre se neutralizan con unos 18 mL de bicarbonato.

**Lo que el kit todavía no da:** escena con varios `.glb` y colocación por eje y punto de apoyo (12–14); tabla de
resultados (15); cámara como control (7); efectos de consecuencia (9); cables (34); circuito (35); rayos (36); resultado
en 2D (32). Y el #11 (datos junto a la página): los servidores de prueba siguen sirviendo `plantilla/interactivos/`. Mientras
tanto, `copiar-a-la-pagina.mjs` del carril C.

Pruebas del kit: `node plantilla/modelos/kit-instrumentos/fuentes/probar-kit.mjs`. Corre la gramática, la mezcla y `leerDatos` con
todos los archivos de C. En Chrome prueba Guíame con respuesta, los retos, la vigilancia de errores, el recorte y el
vertido con los `.glb` de C, la tira, las gotas, el resorte y el arrastre. Pide `PLANTILLA_C` (por defecto
`../biblioteca-C/plantilla`) y deja las capturas en `%TEMP%\carril-A\kit-capturas`.

### Condiciones que entiende el kit (para el carril C)

- `y`, `o`, `no`, paréntesis, `== != < > <= >=`, `+ − * × /`, `abs min max piso limitar`, `verdadero/falso/true/false`, `null/nulo`.
- Ids que empiezan con número si los sigue letra o «_» (`10_pesos`); «10 g» y «10g» son números con unidad (g, mg, kg, mL, L, mm, cm, °C, N).
- Las comparaciones aguantan el redondeo: `35.1 == 35 (± 0.1)` es verdadero (kit v2).
- `x entre a y b`; `A == B (± t)`; números con unidad (`10 mm`, `± 0.5 mL`, `°C`).
- `… durante N s` (o `Ns`): la página debe evaluarla en cada cuadro mientras el paso esté activo (el paso trae `cadaCuadro`). `no X durante N s` es «(no X) durante N s».
- Un id que no es variable vale como texto (`placa != cristal`).
- **No entiende** texto libre («platillo limpio», «papel en el bote», «dentro de ± 0.5 °C de t_final», «sin romper»,
  «mientras se vierte»). Dos salidas:
  - volverlo variable (`platillo_limpio`, `papel_en_bote`) y escribirlo con la gramática;
  - o dejarlo como paso que la página marca en `hechos`.
- Errores (`cuando`) y condiciones de retos se compilan igual (kit v2). Lo que no se entiende queda en `sinEntender` con su tipo (`paso`, `error`, `reto`, `derivada`); una derivada con `la_calcula: "pagina"` no cuenta, ni un error con `en_esta_pagina: false` (declarado, pero la página aún no lo simula: queda con `f: null`).
- Revisión de todo el carril C: `node plantilla/datos-instrumentos/revisar-condiciones.mjs <kit>` (carril C) y `node plantilla/modelos/kit-instrumentos/fuentes/probar-kit.mjs` (kit).

