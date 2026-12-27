# Qué lleva toda pieza (§1 a §11)

Parte de [docs/estandar-instrumentos.md](../estandar-instrumentos.md), que tiene el índice. Mandan las [reglas de Gato](../../CLAUDE.md).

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
