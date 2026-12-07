# Microscopio · tutorial interactivo (inicio 3 dic 2026)

Primera pieza del **piloto escolar** (material gratis en la secundaria de Gato, propuesto vía el representante de
un diputado). Es la puerta al «libro de química/biología» por niveles. Se trabaja con el método de
`docs/metodo-piezas.md`: una pieza a la vez en el laboratorio, aprobación de Gato y luego integración.
Nombre provisional del proyecto: **Amoxtli**.

## Rumbo (decisiones de Gato, 3 dic)
- Microscopio **óptico compuesto, monocular, con luz LED**, como los de secundaria. Todas las partes funcionan.
- Tutorial paso a paso **con reacción en cada paso y con errores que tienen consecuencia**.
- Sonidos (siempre apagados al inicio; ninguna información depende solo del audio).
- Catálogo de muestras en un «cajón de laminillas»: cada una en **versión ilustrada animada** (enseña qué buscar)
  y **versión real** (foto por el ocular), con un deslizador entre las dos. Empezar con 3; el catálogo crece después;
  idea a futuro: paquetes temáticos de pago.
- Estilo: misma familia que el taller (render ilustrado NPR), ver «Estilo» abajo.

## Estilo
- **El aparato:** NPR del taller (3 tonos, metal pintado, contorno en lo tocable), **pero con proporciones
  reales**: aquí se enseña a reconocer las partes, así que no se deforma la silueta. Lo único que se agranda
  (~120 %) son los controles que se tocan (tornillos, revólver, perillas del carro, interruptor) para que sean
  fáciles de usar con el dedo en el cel.
- **Grabados y textos** (aumentos 4×/10×/40×/100×, escalas del carro): nítidos, como lo impreso del taller.
- **Vista por el ocular:** otro lenguaje a propósito: círculo de luz con viñeta, desenfoque real según el foco,
  brillo según el diafragma. Versión ilustrada = dibujo científico limpio con etiquetas; versión real = foto.
- Sin imágenes de IA para las muestras reales.

## Partes (todas modeladas y nombradas; cada una se puede tocar para ver su ficha)
| Parte | Qué hace | Interacción |
|---|---|---|
| Ocular (10×) y tubo | Amplía la imagen del objetivo | Mirar (abre la vista por el ocular) |
| Revólver | Cambia de objetivo | Tocar/girar; clic al quedar en posición |
| Objetivos 4×, 10×, 40×, 100× | Primera ampliación; aumento total = ocular × objetivo (40×, 100×, 400×, 1000×) | — |
| Platina con pinzas | Sostiene la laminilla | Colocar laminilla (vista desde arriba) |
| Carro (perillas X/Y) | Mueve la laminilla | Arrastrar perillas; la imagen se mueve al **revés** |
| Condensador | Concentra la luz en la muestra | Subir/bajar |
| Diafragma | Regula cuánta luz y el contraste | Palanca |
| Tornillo macrométrico | Enfoque grueso (sube/baja la platina) | Girar |
| Tornillo micrométrico | Enfoque fino | Girar |
| Fuente de luz LED + perilla de intensidad | Ilumina desde abajo | Interruptor + perilla |
| Brazo y base | Estructura; por donde se carga | Paso 1 |

## Guion del tutorial (cadena: algo funciona → aparece un problema → se resuelve)
1. **Cargarlo:** una mano en el brazo y la otra bajo la base. *Error:* cargarlo de un lado → se ladea, aviso.
2. **Ponerlo en la mesa y prender la luz** con la intensidad baja. *Error:* luz al máximo → al mirar, todo blanco.
3. **Revólver a 4×** (el objetivo más corto). Clic.
4. **Colocar la laminilla** (vista desde arriba) con la muestra centrada sobre el orificio y sujetarla con las pinzas.
5. **Subir la platina mirando de lado** con el macrométrico, hasta que el objetivo quede cerca sin tocar.
6. **Mirar por el ocular y bajar despacio** con el macrométrico hasta que aparezca la imagen; afinar con el
   micrométrico.
7. **Ajustar el diafragma** hasta que se vean bordes y contraste. *Problema:* muy abierto → lavado; muy cerrado → oscuro.
8. **Buscar con el carro:** mover la laminilla a la derecha → la imagen va a la izquierda (la imagen está invertida).
   Momento de «¡ah!».
9. **Cambiar a 10×:** casi queda enfocado (objetivos parfocales); solo micrométrico.
10. **Cambiar a 40×:** solo micrométrico. *Error:* usar el macrométrico aquí → el objetivo choca y la laminilla se
    estrella (crujido, grieta en el vidrio, se reinicia el paso).
11. **Al terminar:** bajar la platina, regresar a 4×, quitar la laminilla, bajar la luz y apagar.
- 100× con aceite de inmersión: fuera del piloto (nivel prepa/examen, después).
- Otros errores con consecuencia: empezar directo en 40× → no se encuentra nada; tocar la lente con el dedo →
  mancha borrosa que hay que limpiar con papel para lentes.

## Muestras del piloto (3)
| Muestra | Tinción | Qué se ve | Por aumento |
|---|---|---|---|
| Epidermis de cebolla | Lugol (yodo) | Células rectangulares tipo ladrillo, pared celular, núcleo | 4×: capa; 10×: «ladrillos»; 40×: núcleo |
| Mucosa de la mejilla | Azul de metileno | Células planas irregulares sueltas, núcleo, membrana | 10×: manchitas; 40×: núcleo; comparar con cebolla (sin pared) |
| Epidermis de hoja (envés) | Sin tinción o ligera | Estomas y células oclusivas | 10×: patrón; 40×: estoma abierto/cerrado |
- Versión real: fotos por el ocular de un microscopio de la escuela (si se puede) o colecciones con licencia libre,
  siempre con crédito.

## Sonidos
Clic del revólver, trinquete suave de los tornillos, perillas del carro, laminilla sobre la platina (vidrio con
metal), pinzas, interruptor y zumbido muy bajo del LED, crujido del vidrio en el error de 40×.

## Niveles (después del piloto)
Cada muestra con nivel secundaria / prepa / examen de admisión (más partes, cálculo de aumento y campo visual,
100× con aceite, células procariotas).

## Orden de producción
1. Este guion (✔ borrador 3 dic; la demo lo usa).
2. **Microscopio en el laboratorio** (Claude Code + skill): ✔ aprobado 3 dic (+ detalle de cerca: grabados reales,
   tornillos de la platina, resorte de la pinza). Faltan fotos de un microscopio real de la secundaria como referencia.
3. Laminilla + cajón de laminillas: ✔ en la demo (cajón con 3 muestras; la laminilla 3D va sin muestra).
4. Vista por el ocular (página): ✔ en la demo (enfoque, diafragma, intensidad, carro invertido, aumentos).
5. Las 3 muestras: ilustradas ✔ (dibujadas en canvas, con burbujas, basura, pliegues, grano y capa desenfocada, 5 dic);
   realista ✔ (5 dic): deslizador «Dibujo ↔ Realista» (generado, sin fotos) en todas las muestras y aumentos.
   Fotos reales ✔ parcial: 6 de Wikimedia Commons (cebolla 4×, 10× y 40×, mejilla 40×, hoja 10× y 40×), fuera del
   campo. La cebolla 4× está teñida de rosa (no lugol) y lo dice una nota. Faltan
   mejilla 4× y 10× y hoja 4× (ahí solo dibujo): no hay en Commons ni en Berkshire con licencia permitida; tomarlas en la
   escuela (razones en `fotos/creditos.json`, «faltan»).
6. Tutorial: «Guíame» en 6 pasos ✔ (versión corta del guion). Sonidos ✔ (4 dic). Pendientes: los errores con consecuencia completos
   (cargarlo de lado, estrellar la laminilla en 40×, empezar en 40×, dedo en la lente), prueba en el cel
   real y presentación para el piloto.

## Demo (rama `demo/microscopio`, 3 dic, sin push)
- Página: `plantilla/interactivos/microscopio-demo/` (se publica sola: three r187 copiado, fuente local, rutas
  relativas). Modelo: `plantilla/modelos/microscopio/microscopio.glb` (`fuentes/exportar.sh`).
- Cómo se usa: modo «Usar» (por defecto): arrastrar tornillos, revólver (encaja), perillas del carro, palanca del
  diafragma y perilla de luz; tocar el interruptor; nunca abre fichas. Modo «Conocer» (botón ⓘ, con la banda «Toca
  una parte para conocerla» y «Volver a Usar»): tocar una parte → ficha compacta abajo (para qué sirve / cómo se usa /
  error común); la parte conserva su color con un contorno de realce que pulsa y respeta la profundidad, y el resto se
  atenúa (menos saturación y contraste, sin transparencias; uniforme `uAtenuar` en npr.js). La laminilla (vidrio) se
  resalta con sus aristas. Una etiqueta con su nombre va al lado de la pieza (derecha o izquierda si cabe; si no, arriba
  o abajo, donde no tape otra pieza) con una línea visible hasta un punto sobre la pieza (estándar §11).
  «Conocer las partes»: recorrido de las 22 partes de arriba abajo, con la cámara viajando a cada una (un poco lejos,
  con contexto; ángulos que dejan a la vista condensador, diafragma, LED y objetivo 40×). Anterior / «N de 22» /
  Siguiente van en la cabecera de la ficha, una sola × para salir (teclado: ← → y Esc). En cel vertical, modo enfoque:
  se esconden título, A/B, laminilla y acercamientos.
  Acercamientos: Tornillos, Revólver, Platina, Luz, Vista completa. Ocular en vivo en la esquina.
  Arranca siempre igual: 4×, luz apagada, vista completa en 3/4 (se reencuadra si la página cambia de tamaño).
- «Mirar por el ocular»: la cámara viaja al ocular; campo arriba (~45 % en cel) + 3D grande y cercano de tornillos,
  perilla de luz, interruptor y diafragma, que se manejan con el dedo (zonas de agarre amplias). La guía resalta en coral
  la pieza que conviene mover. «Controles alternativos»: 4 perillas (Macro, Micro, Luz, Diafragma) + revólver y luz.
- Sonido (Web Audio, sintetizado, `sonido.js`): clic del revólver, trinquete de los tornillos, interruptor y zumbido del
  LED, vidrio al cambiar laminilla, crujido al chocar con 40×. Arranca silenciado (botón de bocina siempre visible).
  Vibración de 10 ms en cada encaje del revólver y en los topes del tornillo (si el cel la tiene).
- «Guíame»: luz → 4× → subir la platina con el macro mirando de lado → enfocar con el micro → diafragma → 10×;
  cada paso se marca solo.
- Cajón de laminillas: epidermis de cebolla (lugol), mucosa de la mejilla (azul de metileno, sin pared celular) y
  epidermis de hoja (envés, sin tinción; estomas), con lo que se ve a 4×, 10× y 40×.
- Laminillas más reales (5 dic, `celulas.js`): burbujas de aire (borde negro grueso, centro claro), tamaños variables,
  células encimadas, citoplasma granulado, capa desenfocada detrás, basura y pliegues en las orillas. Ficha de la
  laminilla: «Error común: confundir una burbuja con una célula».
- Modo «Realista» (5 dic): la misma muestra explorable de 8 × 6 mm con acabado de foto: colores de cada tinción
  tomados de las fotos (lugol amarillo-café, azul de metileno, hoja sin teñir gris verdosa), luz cálida con viñeta,
  sin contornos de dibujo, bordes y núcleos suaves, grano, zonas un poco fuera de foco e intensidad desigual
  (`pintar*R` en `celulas.js`; acabado en `hornearRealista` de `campo.js`, una vez por baldosa y atado a la muestra,
  sin costuras). El deslizador mezcla las baldosas de los dos estilos. En ratos libres se precargan las baldosas
  vecinas cuando el campo lleva 400 ms quieto, y las de la vista en el otro estilo. `?estilo=realista` arranca en
  realista (capturas).
- Laminilla 5: raíz de jitomate (6 dic): FOTO real explorable (no dibujada), corte transversal de ~0.4 mm (Zenodo
  20677866, Marco D'Agostino, UCLouvain, CC BY 4.0), recortada sin la barra de escala a 0.35 µm/px (`fotos/raiz/raiz.webp`,
  190 KB; `plantilla/modelos/microscopio/fuentes/recortar-raiz.py`). A 4× es un puntito, a 10× se ve completa y a 40× se
  recorre; el carro no sale de la foto. El botón de estilo dice «Foto» (no hay dibujo). En el cajón: ficha de tejidos
  (epidermis, corteza, endodermis, xilema). Crédito siempre a la vista bajo los botones del ocular y en creditos.json.
- Choques y enfoque visible (6 dic, §11): con cualquier objetivo en uso, los demás libran la platina, la laminilla y
  el carro en todo el rango de la platina (comprobado con las mallas reales en Blender en los 4 encajes, platina arriba
  y abajo, y en el giro del revólver). Para lograrlo: tope de la platina 4× +4 mm (antes +15) y 10× +3 mm (antes +6),
  barra del carro de 3 mm (antes 5) y, mientras el revólver gira, la platina que se ve no pasa del tope más bajo de los
  dos objetivos (al encajar se baja de verdad, como antes). Más inclinación del revólver no sirve: el objetivo de atrás
  choca con el brazo. Mecanismo nuevo: canal con guía de cola de milano al frente del brazo, la platina entra con una
  lengüeta; cremallera vertical en la platina y piñón (10 mm por vuelta, igual que el macro) en el eje que atraviesa el
  brazo. La cremallera va en el bloque de la platina, no fija al brazo: si las dos piezas fueran fijas, nada se movería.
  Fichas nuevas: «Cremallera y piñón» (el piñón comparte ficha) y «Guía de la platina»; el recorrido pasa de 22 a 24.
- Texturas reales en Realista (6 dic): el acomodo sigue generado, pero dentro de cada célula va el detalle de una foto
  real: citoplasma y pared (cebolla, lugol, Zituba), vetas a 10× (cebolla sin teñir, Berkshire, CC0), citoplasma y
  núcleo (mejilla, Fritzmann2002), superficie (hoja, ChrisInMilton) y núcleos recortados. Parches en
  `fotos/texturas/` (~24 KB), hechos con `plantilla/modelos/microscopio/fuentes/recortar-texturas.mjs`, que también
  escribe `creditos.json` → «texturas» (cada una con la licencia de su foto: CC0 o CC BY-SA). El detalle es gris
  (sin la luz de fondo, sin costuras); `texturas.js` lo pasa a claro/oscuro con transparencia y `celulas.js` lo pinta
  sobre el color de cada célula en 5 variantes (giro, escala, intensidad) atadas a la célula: 5 rellenos por baldosa.
  Crédito: línea «Texturas: …» bajo la fila (solo con algo de Realista) y párrafo en la tarjeta de la foto. Con
  `?captura` el arranque espera a las texturas.
- Realismo óptico en Realista (6 dic): (1) profundidad: cada célula tiene altura (onda suave + azar) y cae en uno de
  3 planos (`PLANOS`/`planoDe` en `celulas.js`); a 10× y 40× las baldosas de los planos alto/bajo van a media
  resolución con su propia pirámide, y cada plano se desenfoca según su distancia al foco (`Z_PLANO` en `campo.js`):
  al girar el micro, unas células se aclaran mientras otras se borran. (2) Diafragma: cerrar da más contraste y más
  profundidad de foco (`dof = 0.55 + 0.9·diafragma`) y menos luz. (3) Polvo en el ocular: motas fijas al campo, no se
  mueven con el carro. (4) Halos: arriba del foco las orillas se ven con halo claro y abajo con halo oscuro (se invierte
  al pasar por el foco). (5) Donde se enciman células de mejilla o hay pliegues, la tinción se suma (multiplicar).
  Solo en Realista (Dibujo no cambia) y no con aceite. Rendimiento con CPU 4× (realista): carro p95 11–17 ms, foco 17 ms.
- Cuidar al terminar (6 dic, estándar §4): Guíame pasa de 6 a 12 pasos. Después de 10×: bajar la platina, regresar
  a 4×, quitar la laminilla (botón; desaparece en el 3D y el campo queda vacío), limpiar el ocular (botones «Papel para
  lentes» y «Con el dedo»), bajar la luz y apagar. El dedo es el error: deja una mancha de huella borrosa en el campo
  (`manchaDedo` en `campo.js`) hasta limpiarla con papel; el papel también quita el polvo del modo Realista.
- Ponte a prueba (6 dic, estándar §6): botón ✓ junto a ⓘ. 5 preguntas de opción múltiple (`PREGUNTAS` en `demo.js`),
  cada una con explicación al contestar; al final, «N de 5 bien» y opción de repetir. Luego el reto: «Enfoca la mejilla
  a 40× sin romper la laminilla en menos de 2 min» (empieza apagado, en 4×, con la mejilla; reloj abajo, arriba de la
  pista). Se logra con luz, 40×, centrado y enfocado; subir la platina al tope con 40× la rompe → «Esta vez no» con el
  motivo y «Repetir reto».
- Evidencia para el piloto (6 dic, estándar §10): contador local en `localStorage` («microscopio-sesion-v1»), SIN nombre
  ni datos personales: tiempo desde el inicio, pasos de Guíame, errores (choque con 40×, mancha del dedo, forzar el
  tornillo en el tope: se cuenta máx. 1 cada 2.5 s), preguntas, último examen y retos (intentos, logrados, mejor
  tiempo). Pantalla «Resumen de la sesión» desde Ponte a prueba (inicio y final del reto); «Nueva sesión (borrar)» lo
  reinicia (p. ej. entre alumnos en el mismo equipo). En la consola: `__sesion.datos()`.
- Interfaz que no estorba (7 dic, estándar §12): la cámara encuadra la pieza en la franja libre del lienzo (`marcoMeta`/
  `proyectar` en `demo.js`, con `setViewOffset`): debajo de la barra, el mini ocular, el sonido y la caja de Guíame, y arriba
  de la pista, los botones, la ficha y el reloj del reto. Solo cuenta lo que cae sobre el 30–70 % central del lienzo (en PC el
  mini ocular de la derecha no achica nada). El cambio es suave (se mide cada 150 ms). Mensajes: un solo lugar por vista. Sin
  guía, el aviso va arriba (sobre el título y los chips, a la izquierda del mini ocular) con ×; con la guía, dentro de su caja
  bajo el paso (la guía manda); en el ocular, bajo la indicación. Duran 4 s y se van solos; al entrar o salir del ocular se
  limpian. «¡Listo!» de Guíame se cierra solo a los 4 s.
- Laminilla con la mano (7 dic, §12): la pinza del carro es un control (`pinza`): se abre arrastrándola (gira sobre su
  resorte, 0.9 rad hacia el frente, lejos de la laminilla). Si se suelta antes de su tope, el resorte la regresa con clic
  (`sonar.pinza`) y vibración; en su tope (> 85 %) se queda abierta y un toque la suelta. Con la pinza abierta, la laminilla
  (control `laminilla`, zonas en sus orillas) se desliza hacia el frente de la platina (6.2 cm; por ahí no hay nada en el
  camino, §11) y, al soltarla, se va al lado más cercano: afuera (sin laminilla) o al centro (puesta, con vidrio). Con la pinza
  cerrada no se agarra (arrastrar gira la cámara). Tocarla por el centro avisa «Tómala por las orillas…» y cuenta como error
  «huella» (fila nueva en el Resumen). Paso 9 de Guíame: sin botón; la guía señala la pinza y luego la laminilla. Cajón: elegir
  otra muestra la deja pendiente (aviso: sácala y pon la nueva); desde el ocular regresa al microscopio. Al sacarla, la que
  queda afuera ya es la elegida. «Quitar / Poner la laminilla» solo en Controles alternativos. Sin laminilla: el chip dice
  «Sin laminilla» (en el ocular «Ninguna»), el campo queda vacío y la pista (también sin Guíame) dice qué hacer. Decisión: al
  abrir la página la laminilla sigue puesta (Guíame no cambia); se pone con la mano solo cuando falta.
- Raíz de jitomate en tres vistas (7 dic, §12): Dibujo y Realista generados (`crearRaiz` en celulas.js) con la forma de la
  foto: disco de ~355 µm, epidermis, 5 anillos de corteza, endodermis (en Dibujo, con su banda marcada) y el cilindro
  vascular corrido a la derecha con los vasos del xilema (dos grandes a los lados, uno arriba, varios chicos) y una célula
  granulosa abajo. Coordenadas medidas en la foto y negadas (la foto ya está invertida). Sin burbujas, basura ni capa de
  atrás (`sinComunes`): es un corte, no una capa de epidermis. Botón: Dibujo → Realista → Foto → Dibujo en las laminillas
  con foto explorable (arrastrarlo de lado sigue mezclando Dibujo ↔ Realista). El crédito de la foto queda a la vista en las
  tres (el dibujo sale de ella).
- Diatomeas de río (7 dic, §12): foto real del escaneo M4 de Kloster, Burfeid-Castellanos y Beszteri (Zenodo 7078938,
  CC BY 4.0; el reintento de la descarga funcionó). Recorte de 581 µm con la luz de fondo igualada (las franjas del escáner
  se quitaron con la mediana por columna y por fila). Decisión: la «pirámide» son 4 imágenes completas (2, 1, 0.5 y
  0.25 µm/px; 1, 4, 17 y 59 KB en webp), no baldosas: pesan tan poco que partirlas no ahorra nada. `nivelFoto` baja solo el
  nivel que pide el aumento (el más burdo con ~1 px de foto por px de pantalla) y, mientras llega, usa el más fino que ya
  esté. Dibujo y Realista generados (`crearDiatomeas`): naviculoides, cimbeloides, nitzschias, gonfonemas y céntricas en el
  mismo cuadro, con el cúmulo de restos arriba como en la foto; las demás en posiciones al azar (semilla fija), más
  abundantes que en la foto para que haya qué ver en cada campo. A 40×: estrías y rafe. Botón Dibujo → Realista → Foto.
- Contador «forzar el tornillo en el tope» (7 dic): no contaba nunca (macroCrudo llegaba ya recortado al tope, así que
  la condición de moverPlatina no se cumplía). Ahora `empujarTope` acumula lo que la mano sigue girando más allá del tope
  y, pasado ~0.8 mm de giro de más, cuenta un error (uno cada 2.5 s como mucho). La inercia al soltar no cuenta. Probado a
  mano: bajar el macro 200 px más allá del tope cuenta 1; llegar al tope y soltar, 0. Prueba en el grupo usabilidad.
- Cambio de laminilla desde el ocular (7 dic, §12): elegir otra en el cajón ya no saca del ocular. Animación de 1.45 s en
  el 3D de abajo (`CAMBIO`, `animarCambio`): la pinza se abre (0.3 s), la laminilla sale (campo en blanco), entra la nueva,
  la pinza cierra con clic. Mismo aumento, muestra centrada; la pista dice «Cambiando la laminilla: …». Elegir otra a media
  animación: si la nueva aún no entra, entra la última elegida; si ya entró, sigue otra animación. El cambio a mano queda
  en la vista normal y en Guíame/Cuidar: con Guíame activo, desde el ocular se sale, el aviso dice por qué («Cambia la
  laminilla: abre la pinza…»), la guía señala la pinza (también en la vista normal cuando hay una pendiente) y, al poner la
  nueva, regresa solo al ocular (`VOLVER.ocular`).
- Arranque ligero (7 dic): al abrir solo se carga lo de cebolla · Dibujo · 4×. (1) `texturas.js` ya no baja nada al
  importarse: `pedirCreditos()` y `pedir(muestra)` traen creditos.json y las texturas de UNA laminilla al pasar a Realista
  o, 1.5 s después de «microscopio-listo», en un rato libre (requestIdleCallback) las de la laminilla puesta; al llegar,
  evento «texturas-listas». (2) Las fotos (raíz, diatomeas) se bajan al pedir la vista Foto, o al llegar a Realista (un
  toque antes). (3) campo.js no hornea baldosas realistas en ratos libres hasta tener las texturas (antes las horneaba dos
  veces). (4) Los módulos van con `<link rel="modulepreload">` (bajan a la vez) y el .glb empieza a bajar al cargar la
  página, no al tocar «Empezar». Medido con `medir-arranque` (cel simulado: CPU 4× más lenta, 1.6 Mbps y 150 ms, sin
  caché, gzip como GitHub Pages, mediana de 3): hasta poder usarlo 3.86 → 3.41 s tocando «Empezar» de inmediato; con 2 s
  leyendo la portada, de «Empezar» a listo 0.99 s → inmediato. Antes de usarlo: 28 → 20 archivos, 581 → 555 KB. Sin
  gzip (servidor local): 8.96 → 8.36 s. Lo que queda es three.js (~200 KB con gzip): no se tocó.
- Ocular sin laminilla (7 dic, §12): la pista dice «No hay laminilla en la platina.» con el botón «Poner laminilla» (en el
  mismo renglón: el cartel no crece), que hace la animación corta (entra la elegida en el cajón o la última) y te deja en
  el ocular. Con Guíame activo el botón te saca («Pon la laminilla: abre la pinza… Después regresas al ocular»), la guía
  va a la pinza y al ponerla regresa solo. Mientras se cambia a mano tras salir del ocular, la guía de la pinza manda
  sobre el paso de Guíame. En la vista normal, con otra muestra pendiente, la pista y el realce también van a la pinza.
- Guíame en cel (7 dic, §12; solo < 600 px, en PC sin cambios): tarjeta compacta (texto máx. 2 renglones); la
  cuadrícula de 12 pasos se cambia por una barra delgada «n/12» que al tocarla la despliega. «–» la minimiza a una
  pastilla («Paso 3 · Sube la platina»); un toque la abre. Nunca tapa el control guiado: el encuadre ya la cuenta como
  estorbo (arriba y abajo); si aun así la flecha o el control le caen encima dos revisiones seguidas, se va al borde de
  abajo (`data-lado="abajo"`) y, si ahí también, se vuelve pastilla sola (`cuidarTarjeta`, cada 150 ms con el encuadre;
  al cambiar de paso regresa arriba). Clase `.minimizada` (`.mini` ya era del mini ocular). Pruebas: `__demo.irPaso(k)`
  recorre los 12 pasos a 412 px; en ninguno hizo falta moverla.
- Laminillas al máximo, fase 1 (7 dic; estándar «Laminilla nueva»): cada laminilla tiene su módulo de datos
  `laminillas/<id>.js` (planos, señales y guía), que se importa al ponerla, al elegirla o al abrir su guía (no en el arranque).
  (1) **Planos de enfoque** en Dibujo y Realista, a 10× y 40×: cebolla (arriba granos · en medio pared y núcleo · abajo otra
  capa), mejilla (células encimadas · células · de abajo, repartidas por célula), hoja (epidermis · abajo los cloroplastos del
  interior, `mesofilo`), raíz (corte · paredes del otro lado) y diatomeas (cada una a su altura). Sustituye la división de
  Realista por «olas» del tejido (A1), que se queda solo en la cebolla realista. `campo.js`: cada plano se compone completo
  cuando está cerca del foco y a la mitad cuando está borroso; entre niveles de desenfoque las capas transparentes se mezclan
  de verdad (`ponerMezcla`), si no la capa «brincaba» al cambiar de nivel. (2) **Señalar** (botón en la fila del ocular,
  `senalar.js`, se importa al primer toque): cartel «En foco: …» y máx. 4 etiquetas con línea, dentro del círculo, sin
  encimarse, sin caer bajo una burbuja ni sobre la franja Macro/Micro/Luz ni fuera de la pantalla («ojo en el ocular»). Fuera
  de foco dice «Enfoca…». En raíz y diatomeas Foto, puntos marcados sobre la foto. (3) **Guía** en el cajón: cada laminilla
  tiene «Guía de la laminilla» (desplegable) con Qué es · Qué buscar · Truco · Error común · Mini reto (tocar una opción
  marca la correcta y da una línea de por qué). La tarjeta del cajón pasa de un solo botón a botón + guía.
  Pruebas: grupo `laminillas` de `captura-demo.mjs` (`PARTE=1|2|3`).
- Laminillas, fase 2 (7 dic): 4 nuevas con el formato «Laminilla nueva», dibujadas en `celulas2.js` (se baja solo al elegir una o
  al abrir el cajón, con `cargarDibujo`; sus datos del cajón siguen en `MUESTRAS` de celulas.js) y con su módulo en `laminillas/`: **agua de charco** (en vivo: paramecios con cilios, macronúcleo, vacuolas
  contráctiles y surco oral; espirogira con su cloroplasto en espiral; algas de una célula con mancha ocular; 3 planos),
  **frotis de sangre** (Giemsa: glóbulos rojos de 7.5 µm con centro claro, 1 blanco por ~550 rojos —neutrófilo,
  linfocito, monocito, eosinófilo—, plaquetas; grueso en un extremo y delgado hacia la punta; arriba, precipitado del
  colorante), **yogur** (azul de metileno: bacilos y cadenas de cocos de ~1 µm, que a 40× son puntitos y rayitas apenas
  visibles y a 10× no se distinguen; grumos de caseína; arriba, gotitas de grasa; el 100× sigue borroso sin aceite, como en
  el real, y la guía lo explica) y **epidermis de nopal** (células de ~22 µm de pared ondulada, ~25 estomas por mm² con 3
  anillos de células anexas, como en la foto de Amada44; abajo, la hipodermis con drusas de oxalato de calcio). Sangre,
  yogur y nopal tienen cientos de miles de células: van por **baldosas de 100 µm** (una entrada de `celulas` por baldosa)
  cuyo contenido se genera la primera vez que se ve (semilla fija); a 4× se pinta la mancha del frotis o la capa con sus
  estomas, sin generar las células. Fotos reales (7, de Commons, CC BY / CC BY-SA) en «Ver foto real», que ahora acepta
  varias por aumento (`<id>-<aumento>-<algo>`, botón «Otra foto (1/2)»); bajo el campo, el crédito corto de la foto de ese
  aumento (`fichaFotos`) y en la ficha del cajón el completo. Prueba `laminillas`: `nitidez()` lee de una copia del campo
  (leer el lienzo lo pasaba a la CPU y la reducción a 64 px de la sangre, muy fina, daba un «brinco» falso).
- Crédito de diatomeas: bajo el campo, corto («Foto: Kloster et al. (CC BY 4.0)», `autorCorto`); los nombres completos y
  el título, en la ficha de la laminilla en el cajón (`.laminilla-credito`, también en la raíz) y en creditos.json.
- Fotos reales (estándar §5): fuera del campo. El botón «Ver foto real» (solo donde hay foto para la muestra y el
  aumento) abre la tarjeta «Así se ve en la vida real»: foto, muestra · aumento · tinción, nota de la tinción y crédito.
  Esc, × o tocar fuera la cierran. Sirvieron de referencia de color para el modo Realista. Fotos en
  `microscopio-demo/fotos/` (webp, ~860 KB en total, se descargan solo al usarlas) y créditos en `fotos/creditos.json` (también lo que falta). Solo
  CC0, CC BY o CC BY-SA, verificadas en la página de cada archivo. Campos opcionales por foto: `aumento_pantalla`
  (texto corto en la tarjeta) y `nota_pantalla` (p. ej. otra tinción).
- Modelo con más detalle (5 dic): `microscopio-detalle.glb` (copa de hule, tornillos, patas, iris, condensador con
  aro, grabados finos, logo «amoxtli», cable, desgaste). La constante `MODELO` en `demo.js` elige cuál cargar;
  `microscopio.glb` se conserva. Se exporta con `fuentes/exportar-detalle.sh`. La portada no cambió.
- Rendimiento del ocular en cel (5 dic, `campo.js`): la muestra se dibuja por baldosas del tamaño del campo, cada una
  una sola vez por laminilla, aumento, lugar y estilo (caché de 24; la muestra entera a 40× no cabe en un bitmap). Mover el carro
  solo desplaza bitmaps; el desenfoque mezcla 2 niveles de una pirámide precalculada; brillo y contraste van por capas
  de composición (sin filtro CSS por cuadro). Campo a máx. 2 px por px
  de CSS y mini ocular a la mitad. En el ocular, el 3D se dibuja solo cuando algo cambia (el realce de la guía pulsa a
  ~15 cuadros/s). La caja de la guía del ocular tiene alto fijo de 3 líneas: si cambiaba de alto, se recreaba el
  lienzo WebGL en cada cuadro. Medición: `node plantilla/modelos/microscopio/fuentes/medir-ocular.mjs` (CPU limitada 4×).
- Foto real movible (5 dic): reemplazada por el modo «Realista» (las fotos ya no van dentro del campo).
- Ocular en cel vertical (5 dic): el campo es el protagonista (≈ 88 % del ancho; 363 px en 412 px). Debajo, UNA fila
  compacta de botones con ícono: aumento (gira el revólver), Dibujo/Realista (tocar = fundido; arrastrarlo de lado =
  mezcla), Laminilla, Centrar, Foto real (solo donde hay) y Perillas (controles alternativos). El texto «Objetivo · aumento
  total» queda para el lector de pantalla. Créditos y notas solo en la tarjeta de la foto.
- «Ojo en el ocular» (5 dic): doble toque en el campo → el campo ocupa casi toda la pantalla (en vertical, 150 % del ancho;
  el círculo se sale por los lados) y abajo una franja delgada: Macro, Micro y Luz con arrastre de lado (tocar Luz la
  prende o apaga). Otro doble toque, «Salir» o Esc regresan; el carro no se mueve con el doble toque. Se queda la
  resolución del campo normal (el CSS lo amplía): entrar y salir no vuelve a hornear baldosas. El 3D no se dibuja.
- Estilos A/B (selector) y paleta añil y grana: de claude.ai.
- Sin internet: `node plantilla/modelos/microscopio/fuentes/empaquetar-usb.mjs` → `Documents\microscopio-usb`
  (LEEME.txt para el maestro; Windows: «Abrir microscopio (Windows).bat», que levanta un servidor local con
  PowerShell). Abrir `index.html` con doble clic no carga el 3D en Chrome (bloquea módulos desde archivo): la
  portada lo explica.
- Pruebas: `node plantilla/modelos/microscopio/fuentes/captura-demo.mjs <carpeta>` (cel 412×915 y 1280×720).
- Kit común (7 dic): lo que se repite con el estereoscópico salió a `plantilla/interactivos/kit/` (Guíame, Ponte a
  prueba y reto, evidencia, resaltado y ficha, perillas de la consola). `demo.js` lo usa con sus mismos pasos, preguntas y
  textos; la página, las pruebas y los ganchos `__demo` no cambian. El servidor de pruebas sirve `plantilla/interactivos/`
  (la demo en `/microscopio-demo/`, el kit en `/kit/`) y el USB copia `kit/` junto a la demo. Cómo se arma un instrumento
  con el kit: `docs/estandar-instrumentos.md` («El kit»).
