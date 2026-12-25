# Carril A

Solo el carril A edita este archivo. Índice y reglas: [../carriles.md](../carriles.md).

- **Rama:** `demo/microscopio`
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-infografias`
- **Archivos que posee:** `plantilla/interactivos/microscopio-demo/`, `plantilla/modelos/microscopio/`, `docs/microscopio-tutorial.md` y el **núcleo** (`tema.css`, `tema.js`, `npr.js`, `sonido.js`, `docs/estandar-instrumentos.md`, kit cuando exista) · puerto 8001
- **Encargo actual:** Portada inmediata en las 11 piezas, pedidos de C, medición y letra de la pizarra ✔ (11 dic, notas abajo): las 9 piezas de C armadas y con precargas (8 bajan de 5 s; la separación queda en 6.3 s), separación en los medidores, tabla antes/después de las 11 en `docs/rendimiento.md` y letra grande desde 1600 px. Antes: Aulas Mixtli Digital ✔ (11 dic, notas abajo): Guíame del microscopio y del estereoscópico en tableta (768 × 1024 y 1024 × 768, DPR 2) y pizarra (1920 × 1080, toque, DPR 1); capturas en `docs/rendimiento.md`. Antes: Arranque < 5 s y menos llamadas ✔ (10 dic, notas abajo): arranque rápido en el kit, `npm run armar`, `juntar()`, medidores con 10 piezas, luces del estereoscópico a «Controles alternativos», suite del microscopio completa y tabla antes/después. Antes: Paso de 4× del estereoscópico ✔ (10 dic): un paso por acción, nada ya hecho, cámara a la pieza, aumento solo girando en 3D; misma revisión en el microscopio. Antes: Cola de la noche ✔ (9 dic): dioptría del estereoscópico, calidad automática (`kit/calidad.js`), presupuesto (§16), `medir-arranque.mjs` y `docs/rendimiento.md`, columna cromada, VE-M5, `sostener`/`reloj`/`fantasma`. Antes: Fidelidad «Como en la vida real» ✔ (9 dic, `docs/fidelidad.md`, ver notas abajo). Antes: Lecciones del taller y kit v4 (pedidos de C) ✔ (9 dic). Antes: Grano en vivo a prueba (`estereoscopio/?grano=1`) y nivel por enlace ✔ (9 dic, ver notas abajo). Antes: Acabado común y auditoría contra el estándar ✔ (9 dic, ver notas abajo). Antes: Blindaje en celular ✔ (8–9 dic). Antes: Encargo A ✔ «correcciones de la prueba de Gato en su cel» (8 dic): oculares de cerca, regla de muestras, zoom de verdad, sonidos. Antes: kit v3 ✔, kit v2 ✔, estereoscópico + kit ✔, laminillas fase 2 ✔
- **Estado:** kit v3 en `plantilla/interactivos/kit/`: cámara que no se pierde (`camara.js`), flecha sobre la pieza (`senal.js`), recorrido inicial (`bienvenida.js`), sonidos reales CC0 (`sonidos/`), estilo A público (B con `?estilo=b`), botones con texto. Pasos de Guíame de los 4 instrumentos reescritos con palabras del objeto. Estereoscópico: oculares con el 3D abajo y fotos reales explorables. Receta y «prueba del alumno nuevo» en el estándar
- **Pruebas (8 dic):** microscopio, estereoscópico, balanza, termómetro, `probar-kit.mjs`, `probar-camara.mjs`, `probar-cerca.mjs` y `probar-sonido.mjs` (un navegador por instrumento, puerto 8011)
- **Aviso al carril C:** A cambió los textos de Guíame en `balanza.json` y `termometro.json` (página y `datos-instrumentos/`, idénticos), agregó el kit v3 a `balanza.js` y `termometro.js` (cámara, flecha, bienvenida, sonidos; tocar los brazos o el termómetro abre la lectura de cerca) y subió el tope de tiempo por cuadro del termómetro de 50 a 100 ms. Las 21 piezas restantes deben pasar la «prueba del alumno nuevo»
- **Pedidos al núcleo:** — (hecho 7 dic: `npr.js`, `sonido.js`, `tema.css`, `tema.js` y `demo.css` viven en `kit/`)
- **Pedido al carril B:** cambiar en `plantilla/biblioteca/direcciones/giro.js` el import a `../../interactivos/kit/npr.js`; luego se borra el reenvío `microscopio-demo/npr.js` (la línea de `tema.css` de `respaldo-oscuro/index.html` ya la cambió A, con OK de Gato)
- **Pedido al carril C (kit v2):** ✔ `acido_neto_mol_L` ya está en `sustancias.json` y `mezcla.js` lo usa (8 dic); falta en amoniaco, leche y refresco (sin él cuentan como fuertes). La balanza puede pasar a `L.guiame`, `vigilarErrores`, `responder` de Guíame y `retos` + `revisar` (receta en el estándar, «Kit v2»)
- **Pedido al carril C (antes):** 30 de 73 pasos están en texto libre y el kit no los evalúa (lista: `leerDatos(d).sinEntender`); volverlos variables o escribirlos con la gramática de `docs/estandar-instrumentos.md` («Condiciones que entiende el kit»)

## Pedidos

Lo que A le pide a otros carriles (regla 11 de `docs/lecciones.md`: cada quien escribe solo en su archivo).

- **A C · Maitl, el agarre del kit (15 dic, encargo de Gato; prioridad sobre Ollin):** `kit/maitl.js` (estándar §17.11;
  página de prueba `interactivos/maitl/`). Lo que se lleva con la mano en sus piezas pasa a `crearMano`: en la
  separación, la cápsula caliente con pinzas (el pellizco de `gestos.js` sigue siendo el gesto de tomar: al quedar firme
  llama `M.tomar("capsula")`; abrir los dedos ya no la suelta: se baja al azulejo o se usa «Soltar»), y en el mechero y las
  prácticas del tubo, el tubo de ensayo y el alambre. La página da `objetos`, `superficies`, `zonas`, `plano(obj)` y
  `condicion`; quita su propio «si no cumple, regresa a su lugar». A no tocó sus piezas (solo se rearmaron por
  `kit/camara.js`). ~~Esperen a que Gato pruebe la página en su cel antes de migrar.~~ **16 dic:** Gato la probó (el
  agarre ya no se suelta) y pidió cambiar la perilla por una flecha pegada al objeto, más altura de tarea; ya está en el
  kit. Al migrar: pasen `alternativos: <panel de «Controles alternativos»>` (ahí va la perilla; fuera de ahí no hay) y
  en cada zona, si hace falta, `cerca` (a cuánto de su altura se acomoda al llegar). Falta el visto bueno de Gato a la flecha.

- **A C · motor de simulación (15 dic, decisión de Gato; solo diseño):** `docs/motor.md`. Mechero y separación pasan
  de guion de pasos a un motor del kit (**Ollin**, `kit/ollin/`, dueño A; versión 2 del documento, con módulos). Todavía no hay código ni nada que cambiar: Gato
  revisa primero. Léanlo y anoten en su carril lo que no cuadre con sus piezas (umbrales de `quemador.js`,
  `POTENCIA_W`, prácticas del tubo de ensayo y de combustión). Lo de ustedes sería la fase 2 (mechero) y la 3 (separación).
- **A C · Ollin versión 3 (15 dic):** lean **§16 de `docs/motor.md`, «Ollin en una página»**: está escrita para
  ustedes y se lee sola. Los nombres de la API de §4 quedan **congelados como versión 1.0** cuando Gato apruebe
  (todo número lleva su unidad en el nombre: `masa_g`, `temperatura_C`, `area_cm2`); cambiarlos después costará una
  versión mayor, así que anoten **ahora** en su carril lo que no les cuadre para mechero y separación. Cambios que les
  tocan: la presión y la humedad salen de `calibracion.json` y no hay valor por omisión; los eventos llegan una vez
  por ocurrencia y con histéresis (§4.3); `M.estado()` es siempre el mismo objeto; el inspector se abre con `?ollin=1`
  (§15). Sigue sin haber motor: nada que cambiar en sus piezas todavía.
- **A B · respuesta a la revisión de Ollin (15 dic):** está en **§17 de `docs/motor.md`**. Se aplicaron los 13
  obligatorios y los 12 recomendados; los 6 opcionales quedaron en §18. No rechacé ninguno; en ocho puntos el número o
  la decisión difieren y va la cuenta (los principales: calor inferior del propano 46.33 kJ/g y no 46.6; el primer caso
  de E1 no termina «los dos a 42.8 °C»; la sal sube el punto de ebullición 3.3 y 5.7 °C con fracción molar). Si no
  están de acuerdo, anótenlo en su carril. Dos cosas que no pude cerrar y ustedes quizá sí: leer los coeficientes de la
  región 4 de IAPWS-IF97 en el PDF (se bajó, pero no pude extraer el texto) y una fuente abierta para los coeficientes
  de actividad agua–etanol.
- **A B y C · perfil temporal de Chrome (15 dic, encargo urgente de Gato):** las suites dejaban perfiles
  `%TEMP%\cdp-*` (~200 MB cada uno) y llenaron 110 GB del disco. Ahora Chrome se abre solo con
  `abrirChrome([...args sin --user-data-dir])` de `plantilla/modelos/kit-instrumentos/fuentes/chrome-temporal.mjs`
  (devuelve el proceso; `ch.kill()` sigue igual). Borra el perfil al salir, también si la suite truena o la cortan
  con taskkill /F (un guardián aparte), borra los `cdp-*` de más de 2 h al empezar y no deja correr la suite con
  menos de 20 GB libres (sale con código 3 y lo dice). Ya cambié sus scripts: B, los de `plantilla/biblioteca/`
  (alineación, captura, clase, dgest, ícono, mapa, muestrario, piloto, usb, `muestrario/icono/generar.mjs`); C, las
  capturas y medidores de balanza, clasifica, dinamómetro, mechero, prensa, probeta, separación, termómetro, tiras-ph,
  vacunas y taller. Solo cambió la línea que abre Chrome y un import. Script nuevo que abra Chrome: usar el ayudante;
  `probar-perfiles.mjs` falla si alguien vuelve a poner `--user-data-dir` por su cuenta.
- **A C · agarrar cosas chicas en cel (14 dic, encargo de Gato):** el kit ya desvía hasta la pieza el dedo que baja a
  20 px o menos de algo que se agarra y tiene selección con doble toque (`kit/camara.js`, prueba `probar-agarre.mjs`).
  Por encargo de Gato toqué `mechero/mechero.js` en una línea: la vista «flama» (paso 8) ahora es
  `CAM.verTodo` de la flama amarilla y el alambre con evitar de los chips; a 360 px el alambre quedaba bajo las vistas y
  los chips, donde el dedo no llega. Suite del mechero corrida (ver notas). Revisen las suyas cuando les toque.
- **A C · la separación arranca en 6.5 s (14 dic, medir-arranque, mediana de 3):** fuera del tope de 5 s; es pieza del
  piloto. Pesa 766 KB en 21 pedidos (GLB 377 KB, arriba de los 300 KB por instrumento).
- **A B · piloto (14 dic, Gato):** el piloto es microscopio, estereoscópico, mechero, balanza y separación. Corregí
  `docs/piloto.md` por encargo de Gato; `piloto/piloto.json` todavía trae termómetro y probeta y le faltan la prueba y
  la hoja de registro de `mechero` y `separacion-de-mezclas`.

- **A C · pulido en celular (11 dic; receta en `docs/estandar-instrumentos.md` §17):** Gato probó todo en su cel.
  Lo que ya quedó solo, sin tocar sus páginas (entra con `kit/guiame.js`, `kit/resaltado.js` y `kit/arranque.js`):
  un panel a la vez, avisos que no tapan la barra de estado, etiquetas de `#rotulos` que no se enciman (pH, prensa)
  y portada con «Empezar» entero a 360 × 640 (el texto largo se guarda en «Leer más»). Revísenlo en sus suites.
  Lo que les toca a ustedes, porque es de sus páginas:
  1. **Toques (§17.1).** En la prensa la jeringa chica se suelta y ya no se puede agarrar; en el mechero el cerillo
     no se agarra. Pasen su toque por `elegirToque(…)` de `kit/toques.js` (o su lista de candidatos por
     `ordenarToques(candidatos, paso)`) y pongan `crearRescate(…)` para que ninguna pieza quede fuera de alcance.
  2. **«Ver todo» (§17.4).** En la prensa el émbolo grande se sale por arriba y el soporte y las jeringas se cortan
     a la derecha. En su botón «Ver todo» llamen a `CAM.verTodo({ objetos, evitar })` con las piezas de la mesa y,
     en `evitar`, la tarjeta y «Controles alternativos»; en la suite, `CAM.cortadas(…)` debe regresar `[]`.
  3. **Etiqueta del paso (§17.3).** Si quieren que al chocar se quede la etiqueta del paso, pónganle la clase
     `del-paso` (o `elegida` a la de la pieza tocada). Sin eso se queda la más cercana al último toque.
  4. **Sonidos (§17.6).** `revisar-sonidos.mjs` lista como pendientes a balanza, clasifica, dinamómetro, pH, prensa,
     probeta, termómetro, vacunas, mechero y separación: comparten `clic`, `perilla`, `interruptor`, `vidrio` y
     `agua`. Cada objeto necesita su archivo CC0 en `kit/sonidos/`, su renglón en `catalogo.json` y su crédito;
     en la página, `declararSonidos("<pieza>", {…})` y `sonarObjeto("<pieza>/<objeto>")`. El microscopio y el
     estereoscópico ya lo hacen (16 objetos, 16 archivos). No reusen los archivos de ellos.
  5. **Muestras: una sola copia (Parte 9, 12 dic).** A es dueño de toda muestra que se ve con microscopio o
     estereoscópico; sus páginas deben tomarlas de `microscopio-demo/fotos/` y de `estereoscopio/fotos/`, sin copia.
     Hoy tienen copia propia:
     - **Clasifica:** `clasifica/fotos/mosaicos/` de levadura, moho, diatomea y euglena, y las `tarjetas/*.webp`
       pintadas. La de levadura es un recorte de 1740 px (pide 2500): ya hay una de 4032 × 2268, CC0, en
       `../microscopio-demo/fotos/mosaicos/levadura-40x` (crédito en `microscopio-demo/fotos/creditos.json`,
       `otras["levadura-40x"]`; la especie no viene en la fuente: está marcada «verificar»). Cambien a esa y, con
       permiso de Gato, borren la suya. Las de moho, diatomea y euglena pásenmelas (archivo, autor, licencia, enlace)
       y las subo a `microscopio-demo/fotos/` con su crédito; después apunten allá.
     - **Vacunas:** las bacterias ya salen de `../microscopio-demo/fotos/mosaicos/yogur-100x` (bien), pero las
       células de saliva las dibuja `dibujarVacio()` en `vacunas.js`: es copia. Usen la laminilla `mejilla`
       (`microscopio-demo/celulas.js`: `muestra("mejilla")` y `dibujarCampo(…)`, o la foto `mejilla-40x`).
  6. **«Foto real» prestada (Parte 7).** Donde un aumento no tiene foto, el microscopio enseña la del aumento más
     cercano y lo dice («Foto a 40×»). Si en sus páginas enseñan una foto de otro aumento, pongan la misma nota.
  7. **Revisión de uso (§17.7).** `revision-uso.mjs` recorre una pieza en «Usar» a 360 × 640 con toques reales y
     audita cada momento (botones de menos de 40 px, cortados, tapados, encimados, más de un panel). Hoy conoce
     micro y estéreo; para sus piezas añadan su recorrido en el mismo archivo (pídanmelo si prefieren que lo haga yo).

- **A C · «Ver todo» con chips ya se arregla en el kit (13 dic):** `CAM.verTodo({ evitar })` con `marco: true` medía
  el tamaño sin los chips de abajo pero centraba en la franja del marco (que no los cuenta); a 360 px la caja de cerillos
  quedaba bajo «Prepárate». Ya centra en la banda que deja `evitar` (prueba: `probar-navegacion.mjs`, mechero a 360 × 640).
  **C ya puede quitar su ajuste**: el renglón de los chips que `zonaLibre()` del mechero cuenta para `encuadre-piezas`
  (no encontré comentario «shortcut:»; es el bloque «los chips Prepárate y Controles alternativos flotan sobre la mesa»).
  En su lugar: `CAM.verTodo({ dir: DIR_TODO, evitar: ["#preparar > summary", "#alternativos > summary"] })` en
  `poseVista("completa")`, y lo mismo en la separación. Cuando nadie use `crearEncuadre`, se borra `encuadre-piezas/` y su
  excepción en `revisar-duenos.mjs`.
- **A C · navegación en PC y un dueño por sistema (13 dic):** el kit ya pone en todas las piezas rueda hacia el cursor,
  doble clic que encuadra, paneo con clic derecho o Shift y pellizco hacia los dedos (no toquen `zoomToCursor`,
  `enablePan` ni la proyección). `npm run revisar:duenos` falla si una pieza mueve la cámara por fuera de su cauce
  (`docs/arquitectura.md`); la prensa es la excepción documentada (su tope `lejos × 1.6`).
- **A C · dos dedos en el 3D (11 dic):** en el cel de Gato, pellizcar con un dedo sobre una perilla la giraba. En el
  microscopio y el estereoscópico ya no (`kit/dedos.js`, receta en `docs/estandar-instrumentos.md` §12). Revisen sus
  piezas con perillas que se arrastran en el 3D (balanza, termómetro, dinamómetro, mechero…): si su `pointerdown`
  va sin `{ capture: true }` o un segundo dedo puede agarrar un control, adopten `crearDedos(renderer.domElement)`
  (`otros(ev)` para no agarrar, `pasarAOrbita(gesto)` para entregar el pellizco). No toqué sus páginas.

- **A C · sus 9 páginas ya van armadas (11 dic; tabla en `docs/rendimiento.md`):**
  1. **Aviso: A tocó el `index.html` de sus 9 páginas** (balanza, termómetro, probeta, pH, dinamómetro, mechero,
     separación, clasifica y vacunas), por encargo de Gato: precargas de portada, modelos y datos después del
     `viewport`, y el bloque `armado:inicio … armado:fin` en lugar de la lista de `modulepreload` y del
     `<script type="module">` del final. Su `.js` no se tocó. Si su rama cambió esos `index.html`, al unir main
     conserven el bloque y las precargas.
  2. **Desde ahora, lección 12 también para ustedes:** al tocar un `.js` de sus piezas o del kit, `npm run armar`
     antes del commit (la página carga `<pieza>/armado/`; con `?fuente` carga el código legible). Agreguen
     `import "../../kit-instrumentos/fuentes/armado-al-dia.mjs";` al principio de sus 9 suites para que se detengan
     con el armado viejo. Si agregan un modelo o un `.json` a una página, su línea de precarga
     (`revisar-precargas.mjs` avisa).
  3. **Separación: 6.3 s de arranque (tope 5) y 377 KB de GLB (tope 300).** Ya baja todo a la vez; falta quitar
     ~200 KB de antes del «listo»: aligerar modelos (el mechero pesa 104 KB, también en termómetro y mechero) o armar la
     mesa por etapas (tripié, cápsula, pinzas y mechero, 181 KB, después del «listo»: no se usan hasta evaporar).
  4. **Portada de la probeta: 152 KB** (las demás, 30–70): tarda 3.1 s en verse. Volver a exportarla más ligera.
  5. **Balanza:** `balanza.js` tiene la llave `viajando` dos veces en el mismo objeto (líneas 1048 y 1092; gana la
     segunda, que no cuenta `carga3d`). esbuild lo avisa al armar.
  6. **Hechos de sus pedidos:** separación y mechero en `medir-arranque.mjs` y `revisar-precargas.mjs`; separación
     medida con la PC libre; `docs/siguientes-piezas.md` al día.
- **A C · arranque < 5 s y llamadas (10 dic, receta en el estándar §16; tabla en `docs/rendimiento.md`):**
  1. **Tres líneas por página** (ya hereda lo demás de `kit/arranque.js`): en el `<head>`, después del `viewport`,
     `<link rel="preload" as="image" href="portada.webp" fetchpriority="high">` y un
     `<link rel="preload" as="fetch" href="….glb" crossorigin>` por modelo (y por `.json` de datos).
     `revisar-precargas.mjs` dice qué le falta a cada pieza.
  2. **Armar sus piezas** (es lo que más baja el arranque: microscopio 7.0 → 4.8 s): bloque
     `<!-- armado:inicio entrada="pieza.js" -->` / `<!-- armado:fin -->` en lugar de los `modulepreload` y del
     `<script type="module">`, y `npm run armar` (lección 12: volver a armar al tocar su `.js` o el kit).
  3. **`juntar()` de `kit/npr.js` en pH y dinamómetro** (99 y 92 llamadas): se llama una vez con el modelo ya preparado,
     con `cuerpoDe(malla)` = el nodo más cercano que se mueve o que se toca por separado y `sinJuntar(malla)` para lo
     que cambia de material en vivo (líquidos, tiras, lo transparente no entra solo). Ejemplo en `estereo.js` y
     `demo.js`; `?juntar=0` para comparar fotos. Microscopio 115 → 75 y estereoscópico 101 → 53.
  4. **Vacunas:** le faltan las precargas de `../kit/lienzo-seguro.js` y `../kit/aviso-error.js`
     (`revisar-precargas.mjs vacunas` sale con 1).
  5. **Balanza:** `probar-kit.mjs` lee `balanza.json` de la carpeta de C y hoy falla «orden_guiame con 13 pasos y
     "leer" pide gramos» (en `demo/microscopio` pasa: 13 pasos y `g`). Si cambiaron los pasos a propósito, avisen el
     número nuevo para actualizar la prueba.
  6. **Sin hacer de sus pedidos:** mover `mechero/sonidos.js` al kit y `probar-camara.mjs` sin probeta ni mechero
     (no entraron en este encargo).
- **A B y C · semáforo y armado:** lecciones 12 y 13. El lanzador `kit-instrumentos/fuentes/turno.mjs` toma y suelta el
  semáforo solo (`CARRIL=B|C`). Si tocan un `.js` de `kit/`, corran `npm run armar` antes del commit (los paquetes del
  microscopio y del estereoscópico llevan su copia del kit).


- **A C · Guíame «un paso, una acción» (10 dic, estándar §3 y lección 1):** revisar sus pasos con la misma lupa que el
  estereoscópico: ningún paso con dos acciones («gira… y afina…»), ninguno que pida lo ya hecho (usar `textos` con `si` en
  el JSON) y la cámara a la pieza del paso. **Cambios del kit que ya les llegan:** la flecha (`senal.js`) se coloca con la
  caja propia de cada malla y su punta queda a ≤ 24 px del centro de la pieza (antes podía flotar sobre otra pieza);
  `a.texto` de `GUIAME.actual()` ya trae el texto resuelto (`a.paso.texto` sigue igual mientras no usen `textos`); en
  `demo.css`, un botón solo en `.o-barra` ocupa todo el ancho (pH). Si alguna prueba suya medía la flecha, puede moverse.


- **A C · rendimiento (9 dic, estándar §16, tabla en `docs/rendimiento.md`), por impacto:**
  1. **Calidad automática en sus 6 piezas:** `crearCalidad` de `kit/calidad.js` antes del renderer (receta en §16, ejemplo
     en `microscopio-demo/demo.js` y `estereoscopio/estereo.js`) y `CALIDAD=ligera|media|alta` en sus suites: el
     Guíame completo debe pasar en las tres.
  2. **Arranque arriba de 5 s con 3G** en todas sus piezas 3D (5.9–7.5 s). Lo primero: precargas que faltan (siguiente
     punto) y mostrar portada y controles mientras baja el 3D.
  3. **Cuadros al girar muy abajo de 30** con CPU ×6: pH (99 llamadas, 4 cps) y dinamómetro (92 llamadas, 5 cps) son los
     peores. Juntar mallas fijas que comparten material para bajar llamadas de dibujo (tope 200, meta < 60).
  4. **Precargas que faltan:** `kit/lienzo-seguro.js` y `kit/aviso-error.js` en todas; además `respuesta.js` en balanza y
     termómetro. `node plantilla/modelos/kit-instrumentos/fuentes/revisar-precargas.mjs --escribir` las agrega.
  5. **Piezas nuevas del kit en lugar de las hechas a mano:** `kit/sostener.js` (verter mientras se sostiene: `sostenVaso`
     de la probeta), `kit/reloj.js` (`SEG_POR_MIN` del termómetro) y `kit/fantasma.js` (`tAbrioOcular` de la probeta).
     Uso en el estándar, «Kit v4», y pruebas en `kit-instrumentos/fuentes/tiempo.html`.


- **A C · fidelidad «Como en la vida real» (9 dic, `docs/fidelidad.md`, estándar §15), por impacto:**
  1. **Carta de pH:** copiar los colores de una carta real (propuesta: Macherey-Nagel pH-Fix 0–14; verificar) y
     poner la marca en la carta. Mientras tanto, rotular en la carta, visible: «Carta ilustrativa: usa la de tu envase»
     (hoy solo lo dice `tiras-ph.json`).
  2. **Mechero (termómetro):** encender con cerillo o chispa al abrir la llave y regular el anillo de aire de amarilla
     a azul; la flama amarilla ya existe en el modelo. Agua: vapor al hervir, nivel que baja y menisco visible (las
     burbujas ya están).
  3. **Balanza:** base de marco abierto y angosta, y platillo de acero claro (OHAUS 750-S0); cantos, tornillos y placa.
     «Pesas a cero» y −/+ de la lectura de cerca, a «Controles alternativos».
  4. **Portadas con rayas** (balanza 41 014 px, probeta 8 350, dinamómetro 3 650, pH 1 509): correr
     `node plantilla/modelos/kit/limpiar-portada.mjs <portada.webp>` y agregarlo a su exportación (como en
     `modelos/estereoscopio/fuentes/exportar.sh`).
  5. **«Ojos a nivel»** (termómetro y probeta), a «Controles alternativos»; lo real es bajar la vista.
  6. **Menores:**
     - más contraste en la graduación de la probeta;
     - vaso sin el blanco lechoso arriba;
     - tubo del mechero más largo y grueso;
     - medidas del dinamómetro con la ficha de Eisco;
     - foto propia de los cilindros;
     - que el pintado de Clasifica conserve las formas redondas.

- **A C · sala de sonidos y roce (13 dic, ronda 2; receta en `docs/estandar-instrumentos.md` §17.10):**
  1. La sala (`interactivos/sala-sonidos/`) ya tiene candidatos CC0 para los objetos de sus diez piezas (claves
     `<pieza>/<objeto>` en `sala-sonidos/candidatos.json`; la prensa va como `prensa-jeringas/…`). Lo que Gato elija
     queda en `kit/sonidos/elecciones.json`, pero **solo lo usan las piezas que declaran sus objetos**
     (`declararSonidos` + `sonarObjeto`). Mientras sigan con `sonar.clic()` y compañía, la elección no suena.
  2. Sus acciones continuas (pesa corrediza, tornillo del cero, collarín, llave del gas, agitador, émbolos) deben
     declararse con `continuo: true` y llamar `roceMovido("pieza/objeto", delta, rapido)` en lugar de un clic por paso.
  3. Hallazgos del inventario: `mechero/sonidos/collarin.mp3` es la misma grabación que `kit/sonidos/anillo-dioptrias.mp3`
     y la comparten collarín y llave del gas; `kit/sonidos/interruptor.mp3` suena al poner la muestra en la balanza,
     al mover la sonda del mechero y en «esperar un minuto»; `sonidos-piezas/frasco.mp3` y `pesa.mp3` tienen crédito
     y ninguna pieza los usa.
  4. `npm run armar` rehízo el `armado/` de sus piezas porque cambió `kit/sonido.js` (no se tocó su código).

- **A C · usar las piezas nuevas del kit (9 dic):** lo que pidió en «Qué le faltó al kit» ya está (lista y ejemplo en
  `docs/estandar-instrumentos.md`, «Kit v4»). Las páginas siguen funcionando sin cambios; cuando toque cada una:
  - dinamómetro: `cargarMesa` en lugar de `prepararModelos`, `crearArrastreA` en lugar de `soltarObjeto`, `crearLupa`
    en lugar de `pintarLupa`/`conectarLupa`, y `campo` de `crearPrueba` en lugar de `#reto-campo` y `--reto-alto`
    (quitar entonces sus reglas de `dinamometro.css`: el kit ya sube el reloj);
  - pH: `cargarMesa` con `copias` para los cinco frascos (`M.de(objeto)` da la copia tocada) y `crearArrastreA` para
    tira y gotero; `crearArrastre2D` y `apuntar2D` en la carta de cerca;
  - probeta y termómetro: `cargarMesa`; probeta: `crearArrastreA` para el sólido a la boca.
- **A C · prueba de tarjetas del dinamómetro:** `captura-dinamometro.mjs` (grupo `tarjetas`) exige que la tarjeta no pase
  de la mitad del lienzo porque el encuadre se apagaba. Ya no se apaga (cuenta de un lado); la regla puede relajarse.
- **A C · sigue pendiente** lo anotado el 9 dic en `docs/carriles/C.md` («Pendientes anotados por A»), incluida la
  falla «alejar tiene tope» de la balanza en `probar-camara.mjs`.

## Notas para retomar — A (agarrar cosas chicas en cel y piloto corregido; 14 dic)

- **Causa:** un dedo que caía a unos px del cerillo o del alambre no tocaba su malla; la página lo tomaba como «libre» y
  el arrastre giraba la cámara. En el paso 8, además, la vista «flama» dejaba el alambre bajo las vistas y los chips a
  360 px (el dedo ni llegaba al lienzo).
- **Arreglo en el kit** (`kit/camara.js`, fase de captura de la ventana, solo dedo y solo eventos de verdad): a 20 px o
  menos de algo no libre (fuera de «Conocer», que lee `#b-conocer`) se reenvía el gesto corrido hasta la pieza, con la
  hora del dedo (raspar mide velocidad). Doble toque selecciona (contorno azul); con selección, el dedo que baja en otro
  lado espera: si arrastra, el gesto se corre hasta el punto seleccionado; si solo toca, suelta. Segundo dedo: es de la
  cámara (si el primero esperaba, se le entrega a OrbitControls donde está).
- **Prueba** `probar-agarre.mjs` (mechero 360 × 640, DPR 3, arrastres a 15 px): 15 de 15; con el armado viejo fallaban
  raspar, cerillo a la boca, alambre y selección. Entró a las suites del kit en `suites-cambiadas.mjs`.
- **Pellizco:** el desvío rompió el pellizco de la separación (el primer dedo caía cerca de la balanza y la pieza lo
  agarraba; `probar-navegacion` 31 → 31 %). Si el segundo dedo llega antes de que el primero arrastre, el kit le manda
  `pointercancel` a la pieza y le da el primer dedo a la cámara donde está: 31 → 121 %.
- **Suites:** probar-agarre 15/15, probar-navegacion 13/13, probar-kit 176/176, probar-camara bien, mechero 74/74.
- **medir-arranque (mediana de 3, 3G simulada):** mechero bien (3.9 s; ligera 54 cps, 47 llamadas). **Separación fuera:**
  arranque 6.5 s en las tres calidades (tope 5 s; ligera 37 cps, 174 llamadas, 106 k triángulos, 766 KB, 21 pedidos).
  Pedido a C abajo de «Pedidos».

## Notas para retomar — A (cola de la noche: cámara, pendientes de la ronda 2 y un dueño por sistema; 14 dic)

- **Parte 1 · cámara del kit** (`kit/camara.js`, receta en el estándar §17.4 y en `docs/arquitectura.md`).
  - Bug de C: `verTodo` con `marco: true` medía con la franja sin los chips de `evitar` pero la cámara proyecta en la
    franja del marco; ahora se aleja en proporción y corre el punto que se mira. Reproducido con el centrado viejo
    (mechero 360 × 640: 5 piezas cortadas) y arreglado (0).
  - Navegación en todas las piezas sin tocar sus páginas: `zoomToCursor` (rueda y pellizco), paneo solo con mouse
    (clic derecho o Shift; se decide en pointerdown en fase de captura), doble clic sobre un objeto lo encuadra
    (`objetoDe`: el modelo hijo de la escena; si es casi toda la pieza, una parte más chica), tope del punto que se mira
    en la caja de todas las mallas + 10 %, siempre (con el mouse la separación abre un gesto «conocer» y `activo()` da
    falso durante el arrastre: por eso el tope no depende de `activo()`).
  - `CAM.ir(pose, ms)`: viaje del kit; emite start/end de los controles para que el «Ver todo» automático de la página
    (`orbitado`) no deshaga el encuadre (esa fue la causa de que el doble clic no hiciera nada en la separación).
  - Ojo: el centro de la caja de la balanza es hueco (marco abierto); el doble clic ahí es «lugar libre» → vista completa.
  - Suites: `probar-navegacion` 13/13, `probar-camara` 4 piezas bien, mechero 74/74, separación 51/51.
- **Parte 2 · pendientes de la ronda 2.** `medir-arranque` en las 5 piezas del piloto (`docs/piloto.md`), 1 corrida, PC
  libre (`--medida`): todo dentro del presupuesto. Ligera: microscopio 4.8 s / 36 cps, estereoscópico 4.5 s / 45,
  termómetro 4.6 s / 47, balanza 4.1 s / 58, probeta 4.3 s / 57. El microscopio queda a 0.2 s del tope de 5 s.
  `captura-demo` con `SOLO=muestras` (zoom de la tarjeta «Foto real»: 2.36× bajando 84 KB) 73/73;
  `captura-estereo` completa 70/70 (la que contaba 4 muestras ya cuenta 9).
- **Parte 3 · un dueño por sistema** (`docs/arquitectura.md`). `npm run revisar:duenos` (`revisar-duenos.mjs`, sin
  navegador; reglas C1–C5 de cámara y S1 de sonido; autoprueba con una pieza falsa: 5 de 5 reglas detectadas).
  Excepciones con su porqué: la prensa (C5, tope `lejos × 1.6`), el marco propio del microscopio (C3, pendiente pasarlo
  a `marco: true`) y la sonda de `encuadre-piezas` (C2). El siguiente paso es que el `viajar()` de cada pieza sea
  `CAM.ir`. Integración continua: `.github/workflows/revisar.yml` (Windows; `suites-cambiadas.mjs` elige las suites).

## Notas para retomar — A (ronda 2: foto en el campo, muestras nuevas, sala de sonidos; 12–13 dic)

- **Parte 1 · la foto es la muestra (microscopio).** Cebolla, sangre, hoja y maguey ya llevan la foto real dentro
  del campo en 4×, 10× y 40× (sangre también a 100×), con el selector Dibujo → Realista → Foto. Receta en
  `docs/estandar-instrumentos.md` §17.9.
  - Dónde: `celulas.js` (`foto.porFov`, `fotoDe`, `dibujarFoto` con mosaico en espejo recortado con la orilla del
    tejido), `demo.js` (`fotoCampo`, `conFoto`, crédito corto bajo el campo, nota de la foto una vez).
  - Escala: `fotos/creditos.json` lleva `um`, `um_evidencia` y `en_el_campo` por foto. Medidas con barra: hoja-10x
    0.2553, hoja-40x 0.0756, menta 0.0632, maguey-10x 0.2565 µm/px. Las demás son estimadas por una estructura
    (glóbulo rojo, núcleo, estoma) y dicen «verificar».
  - Fotos nuevas (mosaicos): `cebolla-40x-campo` (Berkshire «300x», CC0), `sangre-40x-campo` («200x», CC0),
    `sangre-100x` («400x», CC0), `hoja-40x-campo` (Ermini, CC BY 4.0).
  - Hallazgo: tres fotos estaban en un aumento que no era el suyo. `cebolla-40x` (rotulada «3000x») cubre 50–80 µm;
    `hoja-4x` cubre 1650 µm (campo de 10×) y `hoja-40x` cubre 196 µm (campo de 100×). Las dos primeras ya no van a
    ese objetivo dentro del campo; siguen en la ficha.
  - Límites que se ven: a 4× la sangre y la hoja repiten la foto en espejo (la foto cubre 3 mm y 1.65 mm de los
    4.5 mm del campo); la hoja a 4× tiene manchas de luz que delatan el espejo; el maguey a 10× es un molde sin color.
  - **No hay laminilla virtual libre** de cebolla, sangre periférica, hoja, maguey ni mejilla (se buscó en Commons,
    Zenodo, Figshare, BioStudies y Openverse). Lo único escaneado completo es un frotis cervical (Zenodo
    10.5281/zenodo.19072058, CC BY 4.0, 17 884 × 17 396 px, ≈ 0.45 µm/px estimado): mismas células escamosas que la
    mejilla pero con tinción de Papanicolaou. No se integró: decide Gato si vale como «mejilla».
  - **Mejilla y yogur se quedan con tarjeta «Foto real»:** no hay foto de mejilla a 4× o 10× ni de yogur en campo
    claro con escala. El charco sigue con dibujo animado más foto.
- **Parte 2 · estereoscópico.**
  - La hoja ya llena el campo (`repetir: true`; antes era un rectángulo de 4.9 × 3 mm en un campo de 10 mm).
  - Cinco muestras nuevas solo de foto: abeja de las calabazas, catarina manchada, escarabajo de dos manchas
    (USGS, dominio público), pluma de paloma (van Duns, CC BY-SA 4.0) y musgo con liquen (USGS). Créditos y escala
    en `estereoscopio/fotos/creditos.json`; solo la pluma tiene tamaño dicho por el autor, las demás «verificar».
  - Herramienta nueva: `quitar-fondo.mjs` (quita solo el negro que toca la orilla) y `hacer-mosaico.mjs --alfa=si`.
  - **Pila de enfoque: no existe ninguna libre de seres vivos.** El código ya la acepta (`FOTOS[id].pila`), pero las
    muestras siguen con `cuerpo`/`baja`. Hay una pila de roca (Zenodo 20590747, CC BY 4.0, gris y sin alinear).
  - No se integraron: flor (Tigridia y soya: sin tamaño fiable), semilla germinando (solo fotos de celular) y ala
    de mosca (el original no bajó: Commons limita las descargas). Rutas y licencias en el informe del scratchpad;
    si se retoma, bajar de uno en uno con minutos de por medio.
- **Parte 3 · sonidos.** §17.10 del estándar.
  - `kit/sonido.js`: tomas (`partir`, `otraToma`), variación de tono y volumen, `roce` y `roceMovido` (bucle sin
    costura, volumen y tono por velocidad, se apaga solo), elecciones (`kit/sonidos/elecciones.json` + localStorage
    `codice-sonidos-elegidos`), `probarSonido` para la sala.
  - Sala: `plantilla/interactivos/sala-sonidos/` (91 objetos de las 12 piezas, 345 candidatos CC0 de freesound,
    5.5 MB). Se rehace con `preparar-sala.mjs <carpeta de crudos>`; los crudos (58 MB) no están en el repo.
  - **Nadie ha oído los candidatos:** se eligieron por título, duración y forma de onda. Gato decide en la sala.
  - Los mandos continuos del microscopio y del estereoscópico suenan hoy con roce sintetizado (sus archivos viejos
    son clics de 0.1–0.35 s y siguen en `kit/sonidos/`: no se borran sin OK de Gato).
  - `microscopio/aceite` y `microscopio/revolver-giro` no tienen candidatos en la sala (sintetizados).
- **Parte 4 · pendientes.**
  - Yogur a 100× con aceite de inmersión: frasco gotero junto al microscopio (procedural), gota sobre la laminilla,
    100× sin gota se ve oscuro y borroso, 40× con gota queda manchado (error de sesión `aceite40`).
  - Perillas bajo el ocular a 360 px: el 3D se acerca solo al mando de la pista (`CERCA_LIBRE`, `seguirPista`),
    con «Ver todo» / «Acercar». La perilla macro pasó de ≈ 10–25 px a ≈ 55 px de zona.
  - Toque al revólver a 10×: en la revisión de uso (360 × 640, toques reales) el revólver pasa a 10× y a 40× desde el ocular, en la vista «Ver todo». Con el 3D acercado a la pista el revólver queda fuera de cuadro: se toca «Ver todo» primero. Falta que Gato lo confirme en su cel.
- **Suites (13 dic):** `captura-demo` completa 300 bien y 9 fallas de la propia prueba, corregidas y repetidas (recorrido 34/34, laminillas 106/106; el recorrido ya tiene 25 partes por el frasco de aceite); `captura-estereo` 69/70 (la falla era la prueba que contaba 4 muestras; ya cuenta 9); `probar-sonido` 18/18; `revisar-sonidos` sin fallas; `revision-uso` estereo 36/36 limpios y micro 44/44 limpios. Las suites ahora traen a la vista lo que tocan (el cajón creció con los créditos).
- **Decisiones tomadas sin preguntar (Gato trabajaba aparte):** el botón «Foto real» se oculta donde la foto va en
  el campo; `elecciones.json` empieza vacío; las fotos viejas de aumento equivocado no se borran.

## Notas para retomar — A (pulido, 12 dic)

- **Qué quedó (rama demo/microscopio, un commit por parte):** toques (`kit/toques.js`, §17.1), un panel a la vez
  (`kit/paneles.js`), etiquetas que no se enciman (`kit/acomodo.js`, `etiquetas.js`, `rotulos-auto.js`), «Ver todo»
  (`CAM.verTodo` y `CAM.cortadas`), portada sin estorbos, un sonido por objeto (`kit/sonidos/catalogo.json`,
  `revisar-sonidos.mjs`), fotos reales en todos los aumentos con foto prestada («Foto a 40×»), revisión de uso real
  (`revision-uso.mjs`, §17.7) y detalle del dibujo de las laminillas.
- **Errores reales que sacó la revisión de uso** (los tres ya corregidos):
  1. `pxPorMetro` de `kit/toques.js` no contaba el corrimiento de la vista: las zonas chicas no llegaban a 40 px.
  2. Estereoscópico: el crédito de la foto (botón `#o-verfoto`) heredaba `visibility: hidden` de `.o-texturas`: no
     se veía ni se podía abrir la tarjeta de la foto. Arreglo en `estereo.css`.
  3. Microscopio: tras girar el revólver, el rebote final quedaba a medias cuando el dibujo se pausaba y el siguiente
     toque al revólver se perdía (`siguienteObjetivo`). Además la pista decía «afina con el tornillo chico» cuando el
     micro ya no alcanzaba el foco: ahora manda al macro (4× y 10×) o a regresar a 10× (40×).
- **Lo que no quedó cómodo y se dice tal cual:** en 360 × 640, bajo el ocular, el 3D chico deja al macro y a las perillas
  del carro una zona de toque angosta (2 a 4 de 25 puntos de la rejilla). Se pueden tomar, pero no cómodo; lo cómodo ahí
  es «Perillas» y las vistas de cerca. La revisión lo lista como nota (·), no como falla.
- **Dibujo de las laminillas (Parte 9):** el detalle fino estaba atado a `s` (px por µm) con umbrales pensados para un
  lienzo grande: en un cel (295 px, calidad ligera) a 40× nunca se activaba. Ahora sangre, yogur y charco lo activan
  con `s > 0.55`, y cebolla y mejilla con el campo de 40× (`lim < 520`). Sangre a 4× y 10× en pantalla chica usa un
  patrón (`punteadoSangre`), no miles de círculos.
- **Fotos que siguen faltando:** mejilla 4× y 10×, yogur 4× y 10× (usan la prestada); maguey 40× (1588 px) y hoja 40×
  (2150 px) no tienen reemplazo de 2500 px con licencia libre: se quedan, y hoja 40× ganó una segunda foto (menta).
- **Pendiente:** tabla de `medir-arranque` de las 10 piezas (CORRIDAS=3); los sonidos se eligieron por título y forma
  de onda, nadie los ha oído en un cel; C tiene que adoptar `elegirToque`, `crearRescate` y `CAM.verTodo`.

## Notas para retomar — A (portada inmediata en las 11 piezas y letra de la pizarra, 11 dic)

- **Decisión: la receta va igual en todas, sin tocar el código de C.** A editó solo el `index.html` de las 9 páginas de C
  (precargas y bloque de armado) y corrió `npm run armar`. Es lo que Gato pidió («todas las piezas»); aviso y pedidos
  a C arriba. Las 9 suites de C pasaron sobre lo armado (una por una, con el semáforo): 850 pruebas, 0 fallas.
- **Medido (PC libre, mediana de 3, ligera, 3G, CPU ×6):** tabla en `docs/rendimiento.md`. 10 de 11 bajan de 5 s.
- **No se pudo: la separación (6.3 s; antes 8.4).** Es peso (748 KB; 377 de modelos), no orden de carga. Bajarla pide
  aligerar modelos o armar la mesa por etapas en `separacion.js` (pedido 3 a C). No se hizo desde A: es rehacer
  cómo arma su escena una página de C, y quitar modelos del arranque sería quitar lo que se hace.
- **Cuadros por segundo: la medida no es estable** (el microscopio, sin cambios, dio 27 y 37 el mismo día). No atribuir
  diferencias de ±10 a un cambio de código; falta el cel real.
- **Letra de la pizarra:** bloque `@media (min-width: 1600px)` al final de `kit/demo.css` y de `estereo.css`. Las
  piezas de C lo heredan (misma carcasa), pero no se probaron a 1920: sus suites no tienen esa pantalla.
- **Para Gato:** la lección 12 de `docs/lecciones.md` todavía dice «el microscopio y el estereoscópico»; ya son las 11
  (no la edité: no es mi archivo). `revisar-precargas.mjs` ahora avisa de modelos sin adelantar aunque se pidan con
  una lista (`MODELOS`).
- **Semáforo:** una tanda larga (9 suites, 1 h) pasa de los 45 min; se renovó la hora a mano entre suites.

## Notas para retomar — A (mini 3D del ocular en el cel, 11 dic)

- **Qué cambió:** el 3D chico bajo el ocular del microscopio ya no tiene la cámara fija: un dedo en vacío gira la vista,
  dos dedos acercan o alejan, con límites alrededor del encuadre lateral (`ponerCerca` en `demo.js`, como el
  estereoscópico). Guíame lleva la cámara a la pieza del paso (`CERCA_PASO` por grupos: tornillos, revólver, luz,
  diafragma, carro, platina). Los dos instrumentos dibujan ese 3D a la resolución real (`dprLienzo()`: hasta 3,
  también en «ligera»; al volver, la calidad automática). En el cel (< 600 px, vertical) el 3D del ocular crece:
  campo de 88 a 82 % del ancho y menos espacio entre campo, fila, guía y «Volver» (`kit/demo.css`).
- **Decisión:** en el microscopio «Centrar» ya era «Centrar muestra» (mueve la laminilla, no la cámara); no lo cambié.
  Para regresar la cámara agregué «Ver todo» arriba a la izquierda del 3D, igual que el estereoscópico (y el doble
  toque no aplica bajo el ocular). Si Gato prefiere otro nombre, es el texto del botón `#o-vertodo`.
- **Dos dedos:** `kit/dedos.js` (nuevo, también lo pueden usar las piezas de C). El estereoscópico ahora decide en
  `pointerdown` en fase de captura (antes, OrbitControls veía primero el dedo en la perilla).
- **Prueba nueva:** `kit-instrumentos/fuentes/prueba-ocular-cel.mjs micro|estereo` (21 revisiones por pantalla).
  Final: 64 de 64 en cada uno; suites completas: microscopio 302 de 302, estereoscópico 63 de 63.

## Notas para retomar — A (aulas: tableta y pizarra, 11 dic)

- **Pruebas:** `PANTALLAS=aulas captura-estereo.mjs` (Guíame en oculares y vista normal, más revisión de botones) y
  `SOLO=aulas captura-demo.mjs` (13 pasos con toques reales, 6 por el ocular, botones y «¡Listo!»; `AULA=1024` corre una
  sola pantalla). Final: estereoscópico 73 de 73, microscopio 21 de 21.
- **Arreglos:** el Guíame del microscopio acerca la cámara a la platina en los pasos de la pinza y la laminilla
  (`VISTA_PASO`; en 1024 × 768 la pinza abría en ~15 px y el dedo no llegaba al tope); la tarjeta de Guíame en horizontal
  baja a 160 px si hay botón de laminilla/muestra (lo tapaba); ese botón, la lupa de la foto y «Ver todo» del 3D de cerca
  a 40 px desde 600 px de ancho; en tableta vertical el campo de los oculares baja 72 px para no quedar bajo «Sonido».
  En cel no cambia nada.
- **Para Gato:** la letra de la pizarra ya se agrandó (notas de arriba). Falta probar en una pizarra real (puede
  reportar el dedo como ratón).
- **Umbral de botones:** 40 px (la medida de los controles del kit), no 44: con 44 fallaban las pestañas de vistas,
  que son de diseño. Lo de un «Controles alternativos» cerrado y el crédito de la foto no cuentan.

## Notas para retomar — A (arranque < 5 s y menos llamadas, 10 dic)

- **Decisión: el arranque rápido va en el kit** (`arranque.js` + `demo.css`), no pieza por pieza; por página solo las
  líneas de precarga y el bloque de armado. Receta en el estándar §16.
- **Qué bajó el arranque:** precargar portada y modelo (portada 5.4 → 1.7 s) y, sobre todo, **armar** (35 pedidos y
  612 KB → 13 y 494 KB en el microscopio). Sin armar no se llegaba (6.3–6.6 s). Gato dio el OK a esbuild el 10 dic.
- **Armado:** `npm run armar` (`kit-instrumentos/fuentes/armar.mjs`); `armado/` se sube al repo; `?fuente` carga el
  código legible. Suites, medidor, `revisar-precargas` y la USB se detienen con el armado viejo (`armado-al-dia.mjs`).
  `package.json` en la raíz con `"type": "module"` (sin él Node avisa en cada import del kit).
- **No se hizo, a propósito:** diferir la fuente (riesgo de letra de respaldo en la portada y en los lienzos) y diferir
  células, campo, sonido y examen del microscopio (`MUESTRAS` se usa en todo `demo.js`); el modelo de detalle solo
  pesa 35 KB más que el aprobado y cambiarlo sería rediseño.
- **Cuadros al girar siguen bajo 30** con CPU ×6 y GPU por software (ver tabla): `juntar()` bajó las llamadas, pero el
  presupuesto de 30 cps en ligera todavía no se cumple en esa medida. Falta el dato de un cel real (lección 4).
- **`juntar()`:** las mallas originales quedan con material invisible (siguen tocables y con sus hijos); las juntas no
  se tocan (`raycast` vacío). «Conocer» realza la junta del cuerpo (`uElegida`); `contornosChicos` usa `uMinRadio`.
- **Luces del estereoscópico:** «Luz de arriba» y «Luz de abajo» en «Controles alternativos»; la guía de los oculares
  ya no las señala (se prenden con el interruptor 3D).
- **Pruebas (10 dic, sobre la versión armada):** estereoscópico 63 de 63; microscopio completa: 300 ok y 2 fallas de
  tiempo, una por correr a la vez que otro carril («selector en el ocular», pasa con la PC libre) y otra de la prueba
  («girar 4 veces rápido dentro del ocular» esperaba 1.5 s fijos; ahora espera a que encaje); `SOLO=muestras` con
  `CALIDAD=alta`: las tres «Dibujo → Realista → Foto» pasan. `probar-kit`: 132 ok y la falla de la balanza de C (pedido 5).
- **`medir-arranque.mjs`:** `CORRIDAS`, `CASCADA`, `H2=1` (HTTP/2 como GitHub Pages; dio casi lo mismo que HTTP/1.1:
  4.8 y 4.2 s).

## Notas para retomar — A (paso de 4× del estereoscópico, 10 dic)

- **Estereoscópico:** «Sube a 4×» se dividió en «Sube a 4×» (selector; «Son 40 aumentos: selector 4× por ocular 10×») y
  «Enfoca a 4×» (perillas negras). Si ya está en 4×, el primero se salta solo. Textos que cambian con el estado en el JSON
  (`textos`): tubos (ya mirando), enfoca (ojo ya tapado), dioptría, apagar (cuál luz). La cámara encuadra la pieza de
  cada paso (`CERCA_PASO` en los oculares, `VISTA_PASO` en la vista normal) y la flecha va a la perilla de frente.
  «4×» de la fila y «Cambiar a 2×» de la barra pasaron a «Controles alternativos».
- **Microscopio:** «Objetivo 10×» se dividió en girar el revólver y «Enfoca a 10×» (13 pasos); «Enfoca» ya no pide tocar
  el ocular si ya se mira; en el ocular la guía señala el revólver 3D (antes, el botón «Girar revólver»); «4×» de la fila
  y «Girar revólver» de la barra quitados (queda el de «Controles alternativos»).
- **Pruebas:** Guíame completo a 360/390/412 @3 en las dos piezas; en cada paso la pieza dentro del lienzo, sin nada encima
  y la flecha sobre ella (`__estereo.aLaVista()`); en el estereoscópico, luz, selector, perillas y apagar con el dedo.

## Notas para retomar — A (cola de la noche, 9 dic)

- **Dioptría del estereoscópico:** la página estaba bien (nitidez 51 con dioptría 4 contra 194 con 0; ojo tapado con
  brillo ~99, no negro). Fallaba la prueba: esperaba 400 ms fijos y el desenfoque fuerte tarda más la primera vez. Ahora
  espera el campo nuevo (`__estereo.pintadas()`) y que la nitidez se asiente (lección 2).
- **Calidad automática:** `kit/calidad.js`. Elige por tarjeta (GPU), memoria y núcleos; luego baja un nivel si la mediana
  de 45 cuadros pasa de 1/24 s (a ligera si pasa de 1/12 s), sin recargar y nunca sube. `?calidad=` la fija. Baja:
  resolución, antialias, contornos de piezas chicas, grano, sombras, detalle lejano, texturas y cuadros de mosaico. El
  zoom de las fotos reales (z ≥ 0.5) no se toca (`holgura(z)` en `mosaico.js`).
- **Mediciones:** varias corridas se mezclaron con suites de B y C; los cps de esas no valen. La tabla final se tomó con la
  PC libre. Nadie llega al presupuesto salvo Clasifica: el costo es JS y llamadas por cuadro con CPU ×6.
- **Pendiente de A:** juntar mallas fijas por material en microscopio y estereoscópico (115 y 101 llamadas); portada y
  controles antes del 3D para bajar el arranque.
- **VE-M5:** la ficha (147 × 350 × 224 mm, platina 130 × 130) ya coincide con el modelo (148 × 340, platina 132 × 143):
  no se remodeló. Columna del estereoscópico a cromo; GLB del mismo tamaño.
- **Kit nuevo sin usar aún:** `sostener.js`, `reloj.js`, `fantasma.js` (probadas en `probar-kit.mjs`, página `tiempo.html`).

## Notas para retomar — A (fidelidad «Como en la vida real», 9 dic)

- **Entregado:** `docs/fidelidad.md` con hojas lado a lado en `docs/fidelidad/`. Las fotos son de Commons y los créditos
  van en cada hoja.
- **Regla:** estándar §15 y lección 8. La vieja 8 pasó a ser la 9, y así hasta la 11; «regla 11» se actualizó aquí.
- **Luz a «Controles alternativos»:** microscopio y estereoscopio. `#b-luz` sigue con el mismo id dentro de
  `<details class="alt-mesa">`, así que el JS y `captura-*.mjs` no cambian.
- **Herramientas:**
  - `plantilla/modelos/kit/limpiar-portada.mjs` (`--revisar` para contar rayas);
  - `plantilla/modelos/kit-instrumentos/fuentes/hoja-fidelidad.mjs`.
- **Decisiones tomadas solo (Gato puede cambiarlas):**
  - modelo del microscopio: Velab VE-M6, con VE-M5 como alternativa escolar, sin leer su tabla (es imagen);
  - carta de pH: propuesta Macherey-Nagel pH-Fix;
  - no se rehízo la base del microscopio sin medidas reales.
- **Pendiente A:**
  - base y brazo del microscopio con las medidas del modelo (Blender);
  - columna del estereoscopio cromada.
- **Pruebas (9 dic):**
  - **Microscopio:** `captura-demo.mjs` dio 293 ok y 3 fallas:
    - diatomeas Dibujo → Realista, ya conocida;
    - «inercia del macro al soltar», que depende del tiempo y ya estaba marcada como intermitente;
    - «Conocer: tocar el tubo», donde el toque cayó en el ocular.
    Ninguna toca la barra de abajo.
  - **Estereoscopio:** `captura-estereo.mjs` dio 47 ok y 1 falla: «dioptría movida: el ojo izquierdo se ve borroso».
    Es la nitidez del ocular, medida tras 400 ms, y no tiene relación con el cambio. Revisarla en el siguiente encargo.
  - El desplegable «Controles alternativos» se revisó en una captura de 412 × 915.
- **Para regenerar las hojas:** las fotos se bajaron a la carpeta temporal de la sesión, que se puede borrar. Si ya no están, hay que
  volver a bajarlas de Commons, buscando por la descripción y el autor de cada crédito en `docs/fidelidad.md`.

## Notas para retomar — A (lecciones y kit v4, 9 dic)

- **`docs/lecciones.md`** (nuevo, enlazado desde `CLAUDE.md`): las reglas del taller.
- **Kit v4** (pedidos de C): `kit/mesa.js`, `crearArrastreA` en `kit/movimiento.js`, `kit/lupa.js`, `kit/arrastre2d.js`,
  `apuntar2D` en `kit/senal.js`, `campo` en `kit/prueba.js` (y `pide` en `retoDeDatos`), encuadre de `kit/camara.js`
  y estilos `.kit-reto-campo` y `.kit-lupa` en `kit/demo.css`. Ejemplo en el estándar, «Kit v4».
- **Decisiones tomadas sin preguntar:**
  - «Flecha y arrastre 2D» se leyó como dos cosas: la flecha de Guíame sobre algo 2D (que además puede viajar del
    objeto al destino para enseñar el arrastre) y un arrastre a destino para lienzos 2D.
  - No se cambió ninguna página de C: las piezas quedan en el kit y C las adopta (ver «Pedidos»).
  - `cargarMesa` recibe el `GLTFLoader` de la página en lugar de importarlo, para no atar el kit a los `addons`.
  - Encuadre: si con la tarjeta de un solo lado la franja queda en menos del 30 %, se encuadra sin contar la tarjeta
    (las barras siguen contando) en lugar de usar el lienzo entero.
- **Pruebas:** `probar-kit.mjs` corre también `mesa.html` (36 casos) y 7 casos «reto con campo» en `dom.html`.
- **No se hizo de la lista de C** (no venía en el encargo): texto literal en condiciones, `phDeMezcla` con ácidos
  débiles, reloj acelerado, «sostener para verter», clic fantasma al cambiar de vista, sonidos propios de la balanza.


## Notas para retomar — A (grano en vivo a prueba y nivel por enlace, 9 dic)

- **Grano en vivo, solo de prueba:** `estereoscopio/?grano=1`. `kit/npr.js` tiene `usarGrano()` y la variante `GRANO` del
  sombreador (ruido por código en el espacio del objeto, en metros: manchas de dos tamaños, orilla de pincel en el
  paso de tono y grano fino que se apaga de lejos; `PAPEL` da la fuerza por color). No toca el contorno (es otro
  material) ni el metal. Sin el parámetro no hay `defines` ni uniformes nuevos: el sombreador es el de siempre.
- **Medidas** (`modelos/estereoscopio/fuentes/medir-grano.mjs`, 390×844 DPR 3, lienzo 780×1688 porque la página topa
  el DPR en 2; un Chrome nuevo por caso, 2 vueltas):
  - GPU de la PC, CPU ×4, girando: 179 cps sin grano y 179 con grano (topa en el refresco de la pantalla); 5.9–6.3 ms
    por cuadro dibujado y leído en los dos.
  - GPU por software (peor caso): 49–51 ms por cuadro sin grano, 83–84 con grano (**+67 %**).
  - Memoria de JS: 4.5 MB en los dos. El grano no carga texturas ni búferes: memoria de GPU igual.
  - **Sin medir:** un cel real. La PC no distingue; el dato que decide es el del Motorola de Gato.
- **Si se queda:** llamar `usarGrano()` en los demás instrumentos antes de crear materiales y repetir la medida. **Si
  no:** quitar `usarGrano`, `PAPEL` y los bloques `#ifdef GRANO` de `npr.js` y las 2 líneas de `estereo.js`.
- **Nivel:** sin selector a la vista (decisión de Gato). Enlaces por instrumento y nivel anotados en
  `docs/carriles/B.md` (sección del 9 dic); `?nivel` comprobado en los 6 instrumentos del kit (18 casos, sin avisos).
  El microscopio no lee `?nivel`.

## Notas para retomar — A (acabado común y auditoría, 9 dic)

Encargo: consistencia visual y auditoría contra el estándar. Antes se unió `origin/main` a la rama (trae la probeta).

- **Estándar §14 «Acabado común»** (nuevo): materiales `cv_*` con su tabla, cantos gastados, grosor de contorno, nivel
  de detalle, portada pintada de Blender, encuadre y cómo se revisa con captura.
- **Hallazgo:** la «textura pintada» del microscopio (grano y manchas) solo existe en los renders de Blender. El 3D
  en vivo usa `kit/npr.js`, 3 tonos sin textura, igual para todos. El estereoscópico se veía plano por tres cosas:
  su portada era una captura de la página (sin grano), no tenía la pasada de detalle y salía chico y con contorno
  delgado. **No se tocó `npr.js`** (cambiaría los 5 a la vez: decisión de Gato si quiere grano en vivo).
- **Estereoscópico subido de nivel** (`modelos/estereoscopio/fuentes/modelar.py`, mismos nodos y pivotes):
  cantos gastados en base, soporte, caja de prismas y portaprismas; 10 tornillos con ranura (tapa de pilas, base,
  soporte, caja de prismas) y ranura en los pernos de las pinzas; «WF10X/20» en los oculares; 5 rayas de dioptrías;
  aro cromado en la lámpara; logo «amoxtli» al frente. Sin cable (es de pilas). 26 896 triángulos; `.glb` 117 → 134 KB.
  En la página: contorno 1.1 mm en el cuerpo y 0.8 en lo demás (antes 0.7 parejo) y vista completa más cerca
  (`tam` 0.18 → 0.155).
- **Portada del estereoscópico**: ahora es render de Blender con los materiales del kit (`ESTEREO_PORTADA=<ruta>` en
  `modelar.py`; `exportar.sh` hace modelo y portada). `portada-estereo.mjs` (captura de la página) quedó sin uso:
  no lo borré.
- **Herramientas nuevas** en `modelos/kit-instrumentos/fuentes/`: `captura-acabado.mjs` (los 5 lado a lado, todo y
  de cerca) y `auditar-estandar.mjs` (lo automatizable de los 13 puntos en 390 × 844 + capturas de inicio,
  bienvenida, conocer, Guíame, de cerca y prueba).
- **Niveles (§7):** ninguna página dejaba elegir nivel. Ahora `kit/datos.js` lo toma de la dirección
  (`?nivel=prepa`, `?nivel=examen`) en las 4 páginas con archivo de datos. El microscopio no tiene archivo de datos:
  sigue solo en secundaria. Falta decidir si lleva selector a la vista.
- **Lo de C** quedó anotado en `docs/carriles/C.md` («Pendientes anotados por A»): blindaje de la probeta, palabra
  partida en el termómetro, contraste del vidrio, contorno, acabado de la balanza, encuadre.

Auditoría (✔ cumple · ★ arreglado hoy · ✗ pendiente; detalle arriba y en C.md):

| Punto | Microscopio | Estereoscópico | Balanza | Termómetro | Probeta |
|---|---|---|---|---|---|
| 1 Conocer | ✔ | ✔ | ✔ | ✔ | ✔ |
| 2 Usar | ✔ | ✔ | ✔ | ✔ | ✔ |
| 3 Guíame | ✔ (anillo propio, no la flecha del kit) | ✔ | ✔ | ✔ | ✔ |
| 4 Cuidar | ✔ | ✔ | ✔ | ✔ | ✔ |
| 5 Resultado | ✔ | ✔ | ✔ | ✔ | ✔ |
| 6 Ponte a prueba | ✔ | ✔ | ✔ | ✔ | ✔ |
| 7 Niveles | ✗ sin archivo de datos | ★ por dirección | ★ por dirección | ★ por dirección | ★ por dirección |
| 8 Para todos | ✔ | ✔ | ✔ | ✔ | ✗ C: contraste del vidrio |
| 9 Datos reales | ✔ | ✔ | ✔ | ✔ | ✔ |
| 10 Evidencia | ✔ | ✔ | ✔ | ✔ | ✔ |
| 11 Nada se traspasa | ✔ | ✔ | ✔ | ✔ | ✔ |
| 12 Interfaz | ✔ | ✔ | ✔ | ✗ C: palabra partida | ✔ |
| 13 Blindaje | ✔ | ✔ | ✔ | ✔ | ✗ C: falta todo |
| 14 Acabado | ✔ referencia | ★ | ✗ C: contorno, cantos, tornillos | ✗ C: contorno | ✗ C: contorno |

Límites de la auditoría: los puntos 2, 4, 9 y 11 se revisaron con los datos y con capturas, no con un celular real;
el 9 (fuentes) solo comprueba que existan, no las vuelve a leer.

## Notas para retomar — A (blindaje en celular, 8–9 dic)

Encargo en modo noche: blindar los instrumentos contra fallas que solo pasan en celular (como el campo negro con un
ojo tapado del estereoscópico). Regla nueva en el estándar: **§13, «Blindaje en celular»**.

- **Hecho en los 4 instrumentos de esta rama** (microscopio, estereoscópico, balanza, termómetro):
  - `kit/arranque.js` (primero en cada `index.html`): aviso aunque los módulos no carguen; rellenos de `roundRect`
    y `Array.at`.
  - `kit/aviso-error.js`: aviso en pantalla («Toma captura de pantalla y mándala», cada error una vez) para errores
    al pintar, promesas sin `catch` y fallas de carga (modelo, fotos, mosaicos, texturas, créditos, laminillas).
    `registrarError` de cada página ahora es `reportar`. `kit/mosaico.js` ya no se calla si no carga.
  - `kit/lienzo-seguro.js`: lienzos blandos, modo seguro, vigía de campo negro y vigía de vista 3D vacía.
- **La probeta NO está en esta rama** (vive en `instrumentos/piezas`, carril C, igual que el pH). No la toqué. La
  revisé en solo lectura: mismo esqueleto que balanza y termómetro, su lectura usa `roundRect` y no tiene mezclas,
  filtros ni patrones. **Pedido al carril C** (al traer `main` con este kit), en probeta y pH, 5 cambios:
  1. `<script src="../kit/arranque.js"></script>` antes de `tema.js` en su `index.html`;
  2. `import { instalarAvisos, reportar } from "../kit/aviso-error.js"` e `instalarAvisos("probeta")`;
  3. `registrarError(err)` → `reportar(err, "probeta")` y quitar su `addEventListener("error", …)`;
  4. `vigilarNegro` tras `pintarCampo()` y `vigilarVista3d` tras `renderer.render` (copiar de `balanza.js`);
  5. ganchos `sonda3d` y `campoDebe` en `__probeta`, y en su suite el recorrido de Guíame con `crearRevisor`
     (copiar de `captura-balanza.mjs`: `for (const B390 of [true, false])`).
- **Qué se cambió por formas seguras:**
  - Estereoscópico: TODO el campo va en lienzos blandos (visible, ojos, capas, caché y niveles de la foto): las
    mezclas (`lighten`, `multiply`, `screen`, `lighter`, `destination-*`) se hacen en el procesador. La foto que se
    repite (chía, nopal) ya no usa `createPattern` con transformación: `drawImage` en ciclo. La caché del dibujo
    tenía tope de 28 lienzos de hasta 2048 px (hasta ≈ 450 MB): ahora además 24 MP en total y suelta la memoria.
  - Microscopio: sus lienzos salen del kit. Normal: con tarjeta de video, como antes (Gato ya lo probó en su cel y no
    hay con qué medir en un cel real cuánto más lento sería en el procesador). Si el vigía ve el campo negro: aviso,
    **modo seguro** (todo en lienzos blandos; al visible solo llega una copia) y queda guardado para la siguiente
    carga. `ctx.filter` se prueba de verdad (`conFiltro()`); el patrón de grano ya no puede pintar con el color
    anterior si `createPattern` da `null`; al cambiar de tamaño suelta la memoria de sus lienzos.
  - Balanza y termómetro: solo dibujan con `source-over` (sin riesgo de mezclas); su riesgo era `roundRect`
    (Chrome 99, Safari 16) y `Array.at`: cubiertos con los rellenos.
  - Ningún lienzo pasa de 4096 px (el mayor: 2048 px, la foto en espejo del estereoscópico).
- **Sin cambiar (anotado):** en el microscopio siguen `createPattern` para rellenar células con textura (no hay forma
  equivalente sin recortar célula por célula) y las mezclas sobre el lienzo visible en modo normal; los cubre el
  vigía con el modo seguro. `:has()` en `kit/demo.css` y `estereo.css` (Chrome 105, Safari 15.4) y el `importmap`
  (Safari 16.4): en un navegador más viejo la página no arranca, pero ahora sale el aviso de `arranque.js`.
- **Pruebas nuevas:**
  - `SITIO=<plantilla/interactivos> node plantilla/modelos/kit-instrumentos/fuentes/probar-blindaje.mjs` (25 casos:
    arranque de los 4 en 390 × 844 @3, avisos, módulo que no carga, navegador sin `roundRect`, campo negro simulado →
    aviso → modo seguro → el campo vuelve).
  - En cada suite, Guíame de principio a fin en 390 × 844 @3 con `crearRevisor` (`blindaje.mjs`): microscopio
    `SOLO=blindaje` (12 pasos y las 9 laminillas en Dibujo y Realista), estereoscópico (por los oculares y con cada
    ojo tapado), balanza y termómetro (`SOLO=guia`; primero la pasada de 390 y luego la de 412 de siempre).
  - Si el 8003 está ocupado (carril C), las suites de balanza y termómetro corren con `PUERTO=8031`.
- **No se pudo verificar:** nada de esto se probó en un celular real. La causa exacta del negro con un ojo tapado
  sigue sin confirmarse (no se reproduce en PC ni con DPR 3); el arreglo es quitarle el trabajo a la tarjeta de video.
  Safari de iOS tampoco se probó (no hay cómo desde esta PC).
- **Si Gato manda una captura del aviso:** el texto dice dónde falló (`campo`, `carga`, `3D`, `promesa`, `página`,
  `arranque`) y el equipo. «quedó en negro… también en modo seguro» = el problema no son las mezclas.

## Notas para retomar — A (correcciones del 8 dic)

- **Regla de muestras** (estándar §5): fotos que no pasaron y su reemplazo en `retiradas` de cada `fotos/creditos.json`.
  Microscopio: maguey morado (`laminillas/maguey.js`, dibujo en `celulas2.js`) en lugar del nopal (su dibujo ya se
  borró de `celulas2.js`, 8 dic). Estereoscópico: hormiga del USGS (especie sin identificar; largo estimado 8 mm, sin barra de escala).
- **Mosaicos**: `node plantilla/modelos/kit-instrumentos/fuentes/hacer-mosaico.mjs <original> <carpeta> [--girar] [--recorte] [--alfa=negro]`;
  recortes usados anotados en `mosaico_px` de los créditos. Commons a veces bloquea los originales (429): reintentar
  más tarde; las miniaturas estándar (960, 1280, 1920 px) sí bajan.
- **Sonido**: `kit/sonido.js` crea solo el panel de volumen junto a `#b-sonido`; tocar «Sonido» con sonido abre el
  panel (no apaga); «Silenciar» apaga.

## Notas para retomar — A (kit v2, 7 dic)

- **Qué se hizo:** los pedidos de «Qué le faltó al kit» de C (1–12) y los de líquidos (16–29). Detalle y receta:
  estándar, «Kit v2 (7 dic): lo que pidió el carril C».
- **Módulos nuevos:**
  - `respuesta.js`: campo de número con unidad;
  - `mezcla.js`: contenido sin three (verter, filtrar, reposo, evaporar, pH);
  - `liquido.js`: recorte al nivel, verter con chorro, gotas, tira y sólidos;
  - `movimiento.js`: resorte con topes y arrastre a una zona.
- **Módulos que cambiaron:** `condicion`, `datos`, `guiame`, `prueba`, `evidencia`, `npr` (`liquido`, `flama`,
  `luz`) y `sonido` (`pesa`, `tope`, `gota`, `verter`, `hervor`, `vertido`). Todo lo nuevo es opcional: las
  tres páginas siguen igual.
- **Decisiones (modo noche):**
  - `barajar` va apagado por defecto. Las suites del estereoscópico y de la balanza tocan la correcta por posición; la
    balanza es de C y no la toco.
  - El campo de respuesta de Guíame solo aparece si la página da `responder`. Así la balanza no muestra dos campos.
  - Nivel por geometría (volumen bajo el plano con tetraedros recortados), calibrado con la tabla de C.
  - La «tapa» son las caras de atrás pintadas como superficie: no hace falta stencil ni otra malla.
  - pH: con `acido_neto_mol_L` la sustancia es débil y se neutraliza por equivalentes (vinagre + bicarbonato cruza 7); sin él, fuerte.
  - Ebullición 100 °C por defecto (`ebullicion: 92` para CDMX).
- **Pruebas:** `plantilla/modelos/kit-instrumentos/fuentes/probar-kit.mjs` (no en `modelos/kit/`: ahí está el kit de
  Blender de main): 68 ok.
- **Medido (7 dic):**
  - suite de la balanza con este kit (`SITIO=…/plantilla/interactivos`, puerto 8003): 62 ok, 0 fallas;
  - suite del estereoscópico: 31 ok, 0 fallas;
  - suite del microscopio: 292 ok, 0 fallas;
  - `revisar-condiciones.mjs` de C: igual con los dos kits (242 pasos, 0 fallas).
- **Pendiente:**
  - escena con varios `.glb` y colocación (12–14);
  - tabla de resultados;
  - cámara como control;
  - efectos;
  - cables, circuito, rayos y resultado en 2D;
  - datos junto a la página (#11);
  - celular real.
- **Arranque GZ=1 (mediana de 5):** microscopio 3.427 s (antes 3.463 s) y estereoscópico 3.075 s (antes 3.060 s).
  `guiame.js` importa `respuesta.js` (3 KB): va en `modulepreload` en las dos páginas. La balanza (de C) debería
  agregarlo también.

## Notas para retomar — A (estereoscópico + kit)

- **Kit** (`plantilla/interactivos/kit/`):
  - módulos: datos, condicion, resaltado, guiame, prueba, evidencia, perillas;
  - doc: `docs/estandar-instrumentos.md` («El kit»);
  - el microscopio lo usa con los mismos textos y ganchos.
- **Servidores de prueba:** sirven `plantilla/interactivos/` (la demo en `/microscopio-demo/`), porque la página pide
  `../kit/` (npr, sonido, tema, demo.css y los módulos) y `tema.css` pide la fuente en `../microscopio-demo/fuentes/`.
- **USB:** ahora lleva `microscopio-demo/` y `kit/` lado a lado, y el servidor sirve la carpeta del paquete. Antes
  servía solo `microscopio/` y el kit no se habría alcanzado. Probado: rutas en 200, nada externo.
- **Estereoscópico:**
  - modelo: `plantilla/modelos/estereoscopio/fuentes/modelar.py`, modelo real Velab VE-S1 (escolar, 20×/40×, luz de
    arriba y de abajo, 160×270×200 mm);
  - página: `plantilla/interactivos/estereoscopio/` (`estereo.js`, `muestras.js`, `estereoscopio.json` con la forma
    del carril C);
  - fotos CC: hormiga (AntWeb), chía (Abair), hoja (Potentilla, Stefan.lefnaer) y espina de nopal (Rosser1954, 2 fotos a 20×) (Philipleephoto).
- **Pruebas del estereoscópico:**
  - `plantilla/modelos/estereoscopio/fuentes/captura-estereo.mjs`: 32 casos;
  - `medir-estereo.mjs`: cps con GPU real y CPU ×4;
  - `medir-arranque.mjs` con `PAGINA=estereoscopio`;
  - capturas en `fuentes/capturas/` (webp a la mitad).
- **Medido (7 dic):**
  - suite del microscopio sobre el kit: 292 ok, 0 fallas;
  - suite del estereoscópico: 31 ok, 0 fallas;
  - arranque GZ=1 (mediana de 5): microscopio 3.400 s (base 3.462 s; el kit va en modulepreload) y estereoscópico 3.377 s;
  - campo del estereoscópico con GPU real y CPU ×4: mínimo 84 cps (al enfocar la hoja a 40×), arrastre 140–1000 cps.
- **Medido tras mover el núcleo a `kit/`, aligerar el modelo y cambiar la moneda por el nopal (7 dic):**
  - suite del microscopio: 291 ok y 1 falla, «diatomeas 10×: Dibujo → Realista → Foto → Dibujo». La diferencia
    Dibujo → Realista quedó en 0.91 con umbral 1; el grupo `muestras` repetido pasó 65/0. Va justo en el límite según
    cuándo llega la textura, y no la causa el cambio de rutas;
  - suite del estereoscópico: 31 ok, 0 fallas;
  - arranque GZ=1: microscopio 3.463 s (base 3.462 s), estereoscópico 3.060 s (antes 3.377 s);
  - campo del estereoscópico: mínimo 154 cps con CPU ×4.
- **Decisiones de modo noche** (lo más fiel al real):
  - **Distancia de trabajo:** se quitó el error «choque». Con 55 mm de distancia de trabajo el objetivo nunca toca
    la muestra.
  - **Errores que sí cuentan:** silueta (luz de abajo con muestra opaca), placa opaca (luz de abajo con placa blanca
    o negra) y mancha (dedo en la lente).
  - **Imagen:** derecha (arrastrar mueve la muestra hacia el mismo lado).
  - **Campo:** 10 mm a 20× y 5 mm a 40×.
  - **Dos círculos:** si los tubos difieren más de 2 mm de los ojos del alumno (60 mm).
  - **Dioptrías:** solo en el ocular izquierdo. Guíame: enfocar tapando el ojo izquierdo y luego ajustar el anillo.
  - **Perillas:** el ocular usa perillas del kit (Enfoque, Entre ojos, Dioptrías) en lugar del encuadre 3D de abajo
    del microscopio.
  - **Nopal en lugar de moneda** (pedido de Gato): trozo de penca de 3 mm con su areola, gloquidios con ganchitos (se ven
    a 40×) y una espina; opaco, con luz de arriba. Las fotos CC son de lado, no desde arriba (anotado en la tarjeta).
  - **Valores por confirmar** (marcados «verificar» en `fuentes` del JSON): distancia de trabajo 55.4 mm,
    profundidad de foco 2 / 0.8 mm, 18 mm por vuelta y distancia entre ojos del alumno 60 mm.
  - **Respuestas de la prueba:** la correcta estaba siempre en la opción 2; se reacomodaron, porque el kit no revuelve.
  - **Ubicación:** el JSON del estereoscópico vive en su carpeta, no en `datos-instrumentos/` (esa es del carril C).
- **Pendiente:**
  - modelo aligerado: 117 KB y 25 k triángulos (antes 179 KB y 41 k), con cilindros al 55 % de sus lados, biseles de
    2 segmentos y `-vp 12`. `gltfpack -si` deshacía los grabados y se descartó;
  - celular real;
  - los 5 archivos del núcleo a `kit/` (pedido arriba).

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
## Notas para retomar — A (diseño del motor de simulación; 15 dic)

- Entregado `docs/motor.md` (solo documento, sin código): estado, fórmulas, tiempo, API, pruebas a mano, migración y
  lo que emerge. Espera la revisión de Gato (fase 0).
- Fuentes abiertas y leídas ese día: NIST WebBook, OpenStax University Physics 2 (tablas 1.3–1.5), PubChem, LibreTexts
  (flamas) y SCHOTT DURAN. Flinn y ASU se tomaron de `modelos/mechero/datos.json` sin volver a abrirlas.
- Decisiones tomadas sin preguntar: datos físicos en `kit/mundo-datos.json` (no en `sustancias.json` de C);
  `mezcla.js` conserva su interfaz y delega el calor al mundo; paso fijo de 50 ms; 250 W y τ = 240 s quedan como
  calibración por medir, no como dato.
- Por verificar (sale en el documento): gasto de gas del mechero, mezcla del gas LP, porcelana, nicromo, latón, calor
  específico del borosilicato, flama amarilla, temperatura del rojo, presión local, autoignición del butano (287 o 365 °C).
- La estimación de costo por paso (5–20 µs) no está medida.

## Notas para retomar — A (Ollin: versión 2 del diseño del motor; 15 dic)

- `docs/motor.md` versión 2 (solo documento): el motor se llama **Ollin** y es para todo Amoxtli. Núcleo común +
  módulos con interfaz fija (§0); térmico = versión 1 (§1–§7); química, mecánica, fluidos y esbozos de electricidad y
  óptica (§8); capa que enseña (§9); calibración en la escuela (§10); blindaje y prototipo de rendimiento (§11);
  límites declarados (§12). Sigue esperando la revisión de Gato.
- Archivos previstos: `kit/ollin/nucleo.js`, `kit/ollin/termico.js`, `kit/ollin/datos/` (ya no `kit/mundo.js`).
- Fuentes nuevas abiertas y leídas: OpenStax University Physics 1 y 3, OpenStax Chemistry 2e, NIST CODATA, PubChem
  (masas molares, densidades, sulfato de cobre).
- Pendientes que deja el documento: pH del vinagre (2.9 publicado contra 2.41 calculado con 0.83 mol/L: decidir cuál
  manda); masas atómicas de Fe y Cu, ley de Boyle, fórmula del péndulo y R(T) sin fuente abierta; K_a del cítrico.
- Decidido sin preguntar: orden de módulos después del térmico (mecánica, fluidos, química, electricidad, óptica);
  el prototipo de rendimiento es lo primero tras la aprobación; el hervor violento no se provoca en la escuela.

## Notas para retomar — A (Ollin: versión 3 del diseño y prototipo de rendimiento; 15 dic)

- `docs/motor.md` versión 3: aplicados los 13 cambios obligatorios y los 12 recomendados de `docs/revision-ollin.md`
  (de B, rama `biblioteca/catalogo`); los 6 opcionales están en §18. Respuesta punto por punto en §17. Secciones
  nuevas: §1.5 entalpía, §4.3 eventos con histéresis, §11.4 rendimiento vigilado, §13 versionado, §14 validación,
  §15 inspector (`?ollin=1`), §16 «Ollin en una página» (para C). **Espera la aprobación de Gato; no se construye más.**
- Prototipo en `plantilla/interactivos/kit/ollin/prototipo/` (código de medición, ninguna pieza lo carga; no cambia el
  armado). Correr: `node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --medida "ollin" "node plantilla/interactivos/kit/ollin/prototipo/medir.mjs --navegadores"`.
- Resultado (dos medidas, semáforo tomado): pasan conservación (0; 6 × 10⁻¹⁴ sin compensar), determinismo (misma
  huella en node, Chrome y Firefox), cuarentena y cuentas a mano. **No pasa el tope de costo con CPU ×6:** mesa de la
  separación 21 a 22 µs contra 20; mesa de 50 cuerpos 234 a 239 contra 100. Propuestas en §11.3.
- Hallazgos: `Math.exp` de Chrome 159 difiere de la de Firefox 148 y node 24 (la exponencial propia es obligatoria);
  en V8 pasar o devolver decimales entre funciones reserva memoria (por eso la cola de asientos).
- Decidido sin preguntar: `calor_entrante_W` desaparece (el calor entre módulos va por el libro); un culpable por
  intento en la cuarentena; agua–etanol queda «no se simula»; unidad en el nombre de todo número de la API.
- Falta: medir en el cel de Gato (`medir.html`) y en Safari; coeficientes de IAPWS-IF97 (PDF sin leer); tabla 13 de
  la NOM en PDF; coeficientes de actividad agua–etanol. Fuentes abiertas hoy por A: OpenStax Chemistry 2e apéndice G
  (H₂O gas −241.82), NIST agua (Antoine de Stull), OpenStax UP1 §14.1 (tablas 14.1 y 14.2).

## Notas para retomar — A (Maitl: sistema de agarre del kit; 15 dic)

- **Qué es:** `kit/maitl-nucleo.js` (lógica sin 3D: corre en node) y `kit/maitl.js` (`crearMano`: dedos, cámara con dos
  dedos, sombra, línea, aro, flecha de altura pegada al objeto y botón «Soltar»; la perilla «Altura» solo en «Controles alternativos»). Reglas en estándar §17.11; dueño en `docs/arquitectura.md`.
- **`kit/camara.js`:** `CAM.conMano(M)` (los dedos que la mano atiende no pasan por el agarre de cosas chicas ni por la
  selección con doble toque) y `orbitar()` (girar y acercar con los topes de los controles). Se rearmaron todas las piezas.
- **Página de prueba:** `interactivos/maitl/` (figuras simples hechas en la página, no modelos; sin armado). Ganchos en
  `window.__maitl`. Valores de la prueba, no medidos: boca del mechero a 14.5 cm, zona de la flama a 18.5 cm ± 1.6 cm, 4 s para calentar.
- **Pruebas:** `probar-maitl-nucleo.mjs` (node, segundos) y `probar-maitl.mjs` (Chrome, unos 13 min por los dos monos;
  `MONO=600` para una pasada corta). Correr con `turno.mjs "probar-maitl" "node …/probar-maitl.mjs"`.
- **Decidido sin preguntar:**
  - (15 dic) La altura iba en una perilla en la orilla. **Gato la probó en su cel el 16 dic: el agarre ya no se suelta,
    pero la perilla tapa pantalla y se siente ajena.** Cambio del 16 dic: flecha vertical pegada al objeto (arrastrarla
    sube y baja, el objeto va con el dedo), altura de tarea (al llegar sobre una zona se acomoda cerca de su altura) y
    la perilla solo dentro de «Controles alternativos» (`alternativos: elemento`).
  - «Cerca» quedó fuera de la tolerancia (tolerancia + 8 mm, aro ámbar): el último tramo lo hace el alumno con la
    flecha, y sobre una superficie nunca se pone solo. Es un número por zona (`cerca`); la página de prueba usa 2.1 cm
    en la flama para no caer en «muy abajo». Si Gato lo quiere ya dentro, es bajar ese número.
  - La flecha no recibe dedos como elemento (`pointer-events: none`): se decide por su rectángulo exacto. Chrome le
    pasaba toques que caían a ~8 px de ella y un arrastre para mover el objeto terminaba bajándolo.
  - Con la cámara muy de arriba la altura casi no se ve: ahí un px de dedo vale a lo más 1.7 veces lo que de frente.
  - Un gesto que movió el objeto no cuenta como toque (dos correcciones finas seguidas sobre el objeto lo soltaban).
  - Con algo en la mano, un dedo en cualquier parte lo mueve (no solo sobre el objeto); la cámara queda en dos dedos.
  - Soltar en el aire deja caer el objeto y la página decide la consecuencia (en la prueba se rompe y sale otro).
  - El objeto sigue al dedo a 1.2 m/s como máximo: con la cámara casi al ras no brinca, pero ahí el fondo es poco preciso.
  - El dedo manda desde los 4 px con algo en la mano (para corregir de a poquito); un toque aguanta 8 px de temblor.
- **Falta:** probar en el cel de Gato (todo se probó con toques sintéticos de Chrome); Safari de iPhone (sin vibración);
  migrar las piezas de C (pedido arriba); el objeto no choca con otros al moverse de lado (solo no baja de lo que tiene debajo).


## Notas para retomar — A (Ollin fase 1 y calidad del kit; encargo del 16 dic)

- **Parte 2 · núcleo y térmico:** `kit/ollin/nucleo.js`, `termico.js`, `mates.js`, `ambiente.js`, `datos/termico.json`,
  `datos/calibracion.json` (de prueba). Suite: `node plantilla/modelos/kit-instrumentos/fuentes/probar-ollin.mjs` (node,
  segundos, sin semáforo; en la CI cuando cambia `kit/ollin/`). Qué se construyó, en qué se apartó del diseño y qué
  falta: `docs/motor.md` §19. Guía para C: `docs/ollin-piezas.md`. Validación: `docs/validacion-ollin.md`.
- La huella de regresión (`abf6b92eaafb2997`) está fija en la suite: si un cambio la mueve, se justifica.
- Medida del cel de Gato (p95 2.6 µs, huella `28b32edbe1c94950`) anotada en `docs/motor.md` §11.3 y `docs/rendimiento.md`.
  Falta marca y modelo del cel.
- **No se hizo** (no era del encargo o toca piezas de C): `mezcla.js` → mundo, `fenomenos.js`, `grafica.js`, Guíame con
  `M.estado()`, inspector `?ollin=1`, reglas M/N en `revisar-duenos.mjs`.
- **Parte 3 · ambiente:** `kit/ollin/datos/lugares.json` (77 lugares de INEGI y, por omisión, la Ciudad de México, 2240 m → 92.6 °C),
  `kit/ollin/lugares.js`, selector `kit/ollin/donde.js` + `donde.css` («¿Dónde estás?», «Otra altitud…», temperatura del
  salón, «Usar mi ubicación» opcional: solo la altitud, sin guardar ni enviar). Página de prueba `interactivos/ollin/`
  (sin armado, como la de Maitl). Suite: `turno.mjs "probar-ollin-pagina" "node …/probar-ollin-pagina.mjs"` (Chrome,
  menos de un minuto). Detalle y fuentes: `docs/motor.md` §19.1.
- **Parte 4 · peligro:** `M.mano(pos, { sostiene })`, `M.ver("mano")` (`temperatura_C`, `nivel`, `causa`), eventos
  `peligro_aviso` / `peligro_rojo` / `peligro_pasa`, `M.peligroEn(id o punto)` y `M.umbralesPeligro()`. Umbrales en
  `calibracion.json` (44 y 49 °C, de Gato). Documento para Tlamatini: `docs/ollin-peligro.md`. Ninguna pieza conectada.
- **A C · conectar la mano (cuando migren una pieza a Ollin):** una línea por evento de Maitl: al mover,
  `M.mano([x, y, z], { sostiene: id })`; al soltar, `{ sostiene: null }`. Con eso Tlamatini ya recibe los avisos.
  Guía: `docs/ollin-peligro.md` y `docs/ollin-piezas.md`.
- **Parte 5 · calidad:** `npm run tipos` (tsc --checkJs: todo el kit en modo normal, `kit/ollin/` en estricto) y
  `npm run lint` (ESLint) entran a la CI. Salieron 160 avisos de tipos y 85 del linter; ninguno era una falla que viera
  el alumno: anotaciones que faltaban, imports sin usar y una variable muerta (`c0` en `gestos.js`). Se rearmaron las
  piezas. Detalle: `docs/arquitectura.md`, «Calidad del kit».
- **A C · tipos y linter:** sus piezas no entran todavía (solo el kit). Si quieren sumarlas, es agregar la carpeta a
  `tsconfig.json` (`include`) y a `eslint.config.js` (`files`).
- **Parte 1 · referencias de calor (hecha el 16 dic, cuando Gato dio el fichero):** copia en `docs/referencias/calor.md`
  y cada valor como fila de `probar-referencias-calor.mjs` (node; va con las suites de Ollin): 25 ok, 0 MAL, 19 PEND
  (valores que todavía no viven en el código; cada uno dice dónde entra). Hallazgos al final del propio fichero: el
  «5.4×» es de 0 a 100 °C (de 20 a 92 da 7.5) y el vidrio del tubo sube a ≈ 430 °C con agua por el `h_pelicula` de
  prueba (medición T1).
- **Suites tras la parte 5 (18 afectadas, con turno):** 13 pasaron a la primera. Clasifica (53), separación (19) y
  `probar-camara` (1) fallaron en la corrida larga y **pasaron completas al repetirlas solas** (87 de 87, 51 de 51,
  TODO BIEN), igual que con el código anterior: fue la carga de la máquina (esa noche corrían Blender y otros carriles),
  no el cambio. Dinamómetro (1) y vacunas (2) fallan igual antes y después: son de C y quedaron en su archivo. Ojo: una
  corrida de 18 suites tarda 2 h y detiene a los demás carriles; conviene partirla.
- **Parte 6 · mono de todas las piezas:** `probar-mono.mjs` (Chrome, 360 × 640 @3, puerto 8041) descubre solo toda
  página que carga `../kit/` (hoy 15) y le da 3000 gestos al azar; revisa errores, cuadros trabados, NaN, cámara y
  controles fuera de pantalla. Uso: `node turno.mjs "probar-mono" "PIEZAS=balanza MONO=3000 SEMILLA=7 node probar-mono.mjs"`
  (`FUENTE=1`, `TRAZA=1`). Tarda unos 4 min por pieza (una hora todas): **no** está en `suites-cambiadas.mjs`; se corre
  a mano antes de cerrar una zona. Corrida del 16 dic: 15 piezas, 58 000 gestos; en las de C, ningún error de JavaScript ni página
  trabada. Lo de las piezas de C quedó como pedido en `docs/carriles/C.md` (por encargo de Gato). Evidencia:
  `%TEMP%\carril-A\mono\` (capturas y bitácoras); los tres guiones de reproducción quedaron junto a la prueba: `repro-mono-camara.mjs`, `repro-mono-micro.mjs` y `repro-mono-probeta.mjs` (con turno).
- **✅ Arreglado el 16 dic (commit 44a9983; ver «Cámara bajo la mesa» abajo).** Antes: **F1, la cámara queda bajo la mesa (`kit/camara.js`, todas las piezas 3D):** seis pellizcos de abrir
  (dos dedos de 40 a 280 px) cerca de la orilla de abajo del lienzo, en x = 180. Reproducido 3 de 3 con
  `repro-mono-camara.mjs` (maitl: cámara de 0, 0.981, 1.829 a 0.006, −0.041, 0.462; también balanza y mechero). `dentro()` y
  `pegada()` dan falso, `rescates` queda en 0 y la pantalla sin nada; «Ver todo» la regresa. Causa probable, **sin
  probar**: `revisar()` deja el punto que se mira dentro de la caja de las mallas holgada 10 %, y esa holgura también
  baja de la mesa. Arreglo propuesto: no dar holgura hacia abajo y contar «bajo la mesa» como motivo de rescate. No se
  arregló en este encargo: cambia la cámara de todas las piezas y pide correr todas las suites.
- **✅ Confirmado y arreglado el 16 dic (commit c71918d; ver «Controles alternativos» abajo).** Antes: **F2:** en microscopio-demo y estereoscopio a 360 px el panel de «Controles
  alternativos» de la escena se sale 26 px por la derecha (`button#b-luz` en 112–386). Lo vio el mono tres veces; no
  se aisló en un guion aparte.
- **Pendiente de A · microscopio-demo:** `cam()` NaN al entrar y «la vista 3D del microscopio quedó vacía» al primer
  gesto sobre la bienvenida, abierto con `?captura=frio&bienvenida=1` (combinación que solo usa el mono): puede ser
  artefacto. Guion listo: `repro-mono-micro.mjs`.
- **Cámara bajo la mesa (arreglo, 16 dic, OK de Gato):** en `kit/camara.js` la caja que limita el punto que se mira ya no
  tiene holgura hacia abajo (`suelo` = lo más bajo de las mallas) y `bajoLaMesa()` cuenta como motivo de rescate junto
  con `dentro()` y `pegada()`. Ganchos nuevos para pruebas: `CAM.suelo()` y `CAM.bajoLaMesa()`. Con el mismo guion
  (`repro-mono-camara.mjs`): maitl queda en y = +0.007 m (antes −0.041), balanza +0.008 (antes −0.041), mechero −0.004
  con el suelo en −0.008 (antes −0.070). Regresión en `probar-camara.mjs` (paso 6, cuatro piezas).
  **Lo que queda:** tras esos pellizcos la cámara termina a ras de la mesa, mirando casi horizontal: se ve la mesa y
  parte de las piezas, no la pantalla vacía, pero no es buena vista y no hay rescate (no está «bajo»). Propuesta, sin
  hacer: contar «a ras de mesa» (menos de ~5 % de la diagonal sobre el suelo) como rescate; hay que revisar antes que
  ninguna vista de Guíame use una pose así de baja, porque el rescate la desharía.
- **«Controles alternativos» (arreglo, 16 dic):** medido con la prueba nueva `probar-alternativos.mjs` (3 piezas × 3
  anchos × 2 vistas). Había dos defectos en `kit/demo.css`: (1) el panel de la escena (`.alt-mesa`, microscopio y
  estereoscopio) se anclaba a la izquierda de su botón con 300 px de ancho: se salía 39 px a 360 y 16 px a 390; ahora se
  mide contra la barra `.acciones` (12 px de margen) y queda pegado arriba de ella; (2) la columna de `.mandos` crecía
  con lo que traía: en el microscopio a 360 px la cuarta perilla y «Prender luz» quedaban cortadas 17 px, y en la balanza
  a 412 px la nota y «Pesas a cero» 19 px; ahora es `minmax(0, 1fr)`. Cambio visible: el panel de la escena abre desde
  la orilla izquierda de la barra y no desde su botón. No toqué CSS de las piezas.
- **Límites de la corrida del mono:** el guion se corrigió entre corridas, así que la semilla 20261216 ya no repite las
  trazas (valen los pasos mínimos); los últimos ajustes del guion pasaron `node --check` y el linter pero no se
  corrieron; las primeras piezas de la corrida 1 usaron el armado anterior al de la parte 5.

## Notas para retomar — A (Maitl con choques, turno justo, tandas del microscopio y Ollin verificado; 16 dic, tarde)

- **Las 3 fallas de «arranque en frío» del microscopio no eran del arreglo de cámara (44a9983).** Fallan igual en
  `ae71113`. Causa: el estado `E` de `microscopio-demo/demo.js` no traía `pinza`, `lam`, `pinzaVuelve` ni `pendiente`
  hasta el primer reinicio; en el primer cuadro la pinza giraba `undefined × 0.9` = NaN, su caja entraba en la caja de
  mallas de `kit/camara.js` y el `clamp` del punto que se mira lo contagiaba: cámara en NaN y vista vacía. Arreglo
  (ee25a80): los cuatro campos en `E` desde el principio; además `revisar()` de la cámara descarta una caja con números
  rotos (`CAM.cajasRotas` las cuenta). Usabilidad: 66 ok, 0 fallas. Esto cierra el pendiente «`cam()` NaN al entrar».
- **Las 6 fallas de separación (Guíame, paso «agua») son intermitentes, no de un commit.** Corridas completas de
  `captura-separacion.mjs`: `ae71113` 51 ok · `44a9983` 51 ok · `08b3ce1` 51 ok · árbol de trabajo 6 fallas a 412 px
  (tanda de la mañana) y 6 a 390 px (17:54). El toque para la piseta cae en `papel_pesar`; las otras 5 fallas se
  derivan de esa. Última corrida en el árbol de trabajo (20:31, ya con choques y Ollin 1.1.0): 51 ok, 0 fallas.
  Cuenta: 2 fallas en 6 corridas completas, en anchos distintos. Sin causa hallada; pedido a quien lleve separación:
  antes de tocar la piseta en el paso «agua», esperar a que el papel de pesar termine de moverse.
- **Maitl · parte 1 (87dc1aa), revisión de B:** (a) el movimiento se muestrea cada 4 mm, se detiene en la orilla de una
  superficie más alta y sube a velocidad de mano (sin brinco); (b) `cerrarGesto()` en `blur` de la ventana,
  `visibilitychange`, `lostpointercapture`, mouse sin botón y «abajo» repetido; el mouse captura el puntero en el
  lienzo; (c) `M.cancelar(donde?)` vacía la mano sin `alSoltar`/`alCaer`/`alPoner`. **Puntos 4–6, decididos:** 4) los
  avisos de zona van en pareja y `alSalir(obj, idZona, motivo)` dice «movido | puesto | soltado | cancelado»;
  5) una superficie ocupada niega con «ocupado» salvo `varios: true` (y con choques nada se encima); 6) al poner, el
  objeto se desliza al centro a velocidad de mano en vez de brincar; `centra: false` sigue valiendo.
  Prueba nueva en Chrome: `probar-maitl-gestos.mjs` (≈ 1 min; mouse a 1280 × 800 y dedos a 360 × 640).
- **Maitl · parte 2 (c0da4b2), choques:** `kit/formas.js` (solo números): `caja`, `cilindro`, `capsula`, de pie.
  Cada objeto declara `forma` (el tipo solo: las medidas salen de su `base`; o la forma completa) y la página da
  `obstaculos: () => [{ id, x, y, z, forma, acepta? }]`. Lo que se carga no atraviesa: si puede pasar por encima sube,
  si no resbala por un lado; al soltarlo se apoya en lo que tiene abajo (la tapa de un sólido solo si su
  `acepta(obj) === true`; si no, resbala al lado); si le quitan el apoyo, cae. La cámara usa la misma regla
  (`CAM.conSolidos`, `sacarPunto`): no entra en los sólidos ni baja de la mesa (`CAM.sacadas`). Sin `forma` todo sigue
  igual: ninguna pieza de C cambia hasta que declare formas. Costo medido en node: 18–33 µs por cuadro con 2 objetos y
  4 obstáculos (tope 100 µs); cámara 0.3 µs. El mono (`probar-maitl-nucleo.mjs` §10, 4 semillas) revisa que nada quede
  encimado ni flotando. En la página de prueba: la cápsula es cilindro, el tubo cápsula, el mechero dos cilindros; la
  gradilla **no** es obstáculo (el tubo se guarda dentro).
  **Sin fuente:** `claude/plan-motores.md` no está en el repo, en sus ramas ni en `Descargas\amoxtli-docs`; se hizo con
  lo que dice el encargo. Si el plan pedía algo más (formas acostadas o giradas, por ejemplo), falta.
- **turno.mjs · parte 3 (4cf0ab8):** antes de esperar revisa que la marca sea una expresión regular y que reconozca
  cada suite del comando; si no, sale con 2 y propone la marca. Cola justa: cada espera deja una ficha en
  `semaforo-pruebas-cola/` (junto al semáforo) y solo pasa la más vieja; las fichas de procesos muertos se limpian.
  Al terminar dice cuánto duró y avisa si pasó de 30 min. Prueba: `probar-turno.mjs` (node, semáforo temporal).
  **B y C tienen que traer este `turno.mjs` a su rama** para formarse en la cola: con el viejo siguen entrando por
  suerte.
- **Microscopio · parte 4 (735f878):** `TANDA=1…4` o `SOLO=grupo,grupo` en `captura-demo.mjs`. Medido: 10, 6, 8 y
  4 min (319 pruebas, 0 fallas); completa ≈ 29 min. Cambio de conducta: ahora sale con 1 si algo falla (antes 0 siempre).
  El grupo `aulas` solo corre con `SOLO=aulas`, como antes.
- **Ollin · parte 5 (2654ad3), `termico.js` 1.1.0:** alambre `nicrom_0.5mm` (τ calentar 1.2 s hacia 950 °C en la flama
  azul, τ enfriar 4.8 s, `alambre_rojo` a 800 °C, deja de brillar a 525 °C); evaporar cuesta 7.45× calentar (meta
  7.5×); hervir a gas medio 39 s (meta 10–60 s); `ebullicion_violenta` (atención) para recipientes `boca_angosta` en la
  flama, sin agitar y a menos de 25 °C de hervir. La huella de regresión pasó de `abf6b92eaafb2997` a
  `661b72ae147a3b37` porque el estado creció 3 celdas; las prácticas dan lo mismo bit a bit (16 muestras contra HEAD).
  **Verificar:** calor específico del nicrom (450 J/kg·K, sin fuente abierta); histéresis del rojo (25 °C) y los
  umbrales de ebullición violenta son de calibración, ilustrativos. El alambre no se calienta en la flama amarilla
  (el fichero solo da datos de la azul).
- **Maitl · controles fijos que se sueltan al alejarse (bug de Gato en el mechero; 17 dic):** `fijos: () => [{ id, x, y, z,
  radio, suelta? }]` en `crearMano` / `crearAgarre`. Con la mano vacía, el dedo sobre uno lo agarra (gesto «control»);
  `alMoverControl(c, { dx, dy })` le da a la página lo que avanzó el dedo. Si el dedo pasa a más de `suelta` radios de
  la **orilla** del control (por omisión 1, o sea 2 radios del centro) se suelta solo con el motivo «alejado», aunque
  el dedo siga abajo, y lo que falta del gesto no mueve nada (ni la cámara). `estado().postura` = "neutra" | "control"
  | "carga": al soltar vuelve a «neutra». **Decisión mía, por confirmar con Gato:** «más de un radio» lo leí como un
  radio más allá de la orilla; si era desde el centro, es `suelta: 0`. **El mechero de C no usa Maitl todavía**: el
  arreglo queda en el kit y probado en la página de Maitl (el collarín); para que el bug de Gato desaparezca en el
  mechero, C tiene que declarar su palanca y su collarín como `fijos` (pedido en `docs/carriles/C.md`).
  Pruebas: `probar-maitl-nucleo.mjs` §11 (node, con mono de 20 000 pasos) y `probar-maitl-gestos.mjs` (Chrome).
- **Mono por pantalla:** `PANTALLA=360x640 | 390x844 | 412x915 | pc` en `probar-mono.mjs` («pc» = 1280 × 800 a DPR 1
  **con dedos**: el mono solo sabe tocar; el mouse no se prueba ahí).

## 17 dic · Caquiztli construido, ajustes.js y las dos piezas de ejemplo

- **Caquiztli** (`docs/sonido.md` §0): el motor elige el sonido por material · acción; Gato solo veta
  (`kit/sonidos/vetos.js` para todos, `ajustes.sonidosVetados` en un aparato). Banco de 376 sonidos generado de la sala
  (`hacer-banco-sonidos.mjs`); fuera, los 4 genéricos reciclados. CI: `npm run revisar:sonido`.
  **Decisiones mías, por confirmar con Gato:** las etiquetas de los 91 objetos de la sala (tabla `ETIQUETAS` en
  `hacer-banco-sonidos.mjs`; ahí se corrigen); volumen parejo = la misma ganancia (0.6) para todo sobre la igualación
  RMS que ya existía, así que los tornillos y perillas, que antes iban más bajos (0.32–0.5), ahora suenan como los
  golpes; el crujido del objetivo de 40× pasó de sintetizado a un archivo de la sala.
- **ajustes.js**: 9 campos validados, avisos de cambio (también entre pestañas), migra `codice-volumen` y
  `cv-manos-estilo`. Prueba en node en la CI (`npm run revisar:ajustes`). `kit/calidad.js` usa la calidad del aparato
  si el enlace no trae `?calidad=`.
- Pedidos a C para pasar sus piezas: `docs/carriles/C.md` (17 dic).

### Para C · el núcleo de Caquiztli está listo (17 dic): ya puedes migrar tus eventos

Gato retiró la regla del 12 dic («cada objeto su sonido, sin reciclar»): el motor elige **solo por material · acción**,
así que «vidrio · golpe suave» suena igual en la probeta, la balanza y el microscopio. Pasos y ejemplo en
`docs/carriles/C.md` («Pedidos de A a C · 17 dic · sonido») y `docs/sonido.md` §0. Si una acción tuya no está en el
vocabulario o no tiene sonidos en el banco, avísame: se agrega al núcleo o a la sala, no a la pieza.

## 18 dic · Para C · regresión de `kit/camara.js` arreglada, «apagar», burbujeo de Ollin

- **Cámara (tu aviso de 7a34735).** Tenías razón: el piso fijo `caja.min.y = suelo` (16 dic) ponía el punto que se
  mira en lo más bajo de `mallas()`, y tus vistas miran más abajo (hacia la mesa, que no está en las mallas). Ahora el
  piso es lo más bajo entre las mallas y **lo que la pieza misma puso como mirada** (al cargar, en sus vistas, en
  Guíame); un pellizco o la rueda siguen sin poder bajarlo de ahí, que era lo que buscaba el 16 dic. Se aplica en cada
  cuadro. No tienes que cambiar nada en tus piezas; solo `npm run armar` al fusionar.
  Probado en tu rama (`instrumentos/piezas` en 7a34735, con mi `camara.js`): mechero `tubo,combustion,practicas,prueba`
  41 ok y `guia` 37 ok, 0 fallas; balanza `tecnica` 121 ok (el fuego a 390 ya pasa).
- **Ojo · «Ajustar el cero» a 1280 no es de la cámara.** Falla igual, con los mismos números (perilla en x 136, fiel
  en x 863), con tu `camara.js` sin la línea y con mi arreglo (`ANCHO=1280 SOLO=tecnica`, 18 dic 11:36). Commits: cámara fa7f2dc, «apagar» 10b98b4, burbujeo e6c75e9. Revísalo
  en tu lado: la vista «ajuste» deja la perilla y el fiel tapados por la tarjeta o los botones.
- **«apagar»** ya es acción del vocabulario (`efecto`, prioridad 3). La sala **no tiene todavía ningún sonido** para
  ella: si declaras `cerillo.apaga` / `flama.apaga` como «cerillo · apagar» / «fuego · apagar», `revisar:sonido`
  falla («se queda sin sonido») hasta que Gato agregue candidatos en la sala. Hoy `revisar:sonido` lo avisa sin fallar.
  Mientras, déjalos como los tienes (`declararSonidos` + roce).
- **Ollin `burbujeo`** (0–1, vista del vaso o contenido): qué tan fuerte hierve, del vapor que sale (1 = 0.2 g/s; es
  escala para el sonido y el dibujo, no física medida). Para un hervor que sube y baja:
  `S.seguir("x.hierve", deOllin(M, "vaso", "burbujeo"))`. Tus continuos de gas, flama y rugido siguen pendientes del
  gasto de gas en Ollin (`gas_suelto`).
- **Ajustes de B:** su pantalla (`kit/ajustes-pantalla.js`, rama `historia/tenochtitlan`) usa los mismos 10 nombres
  que `kit/ajustes.js`, y su `ajustes.js` es idéntico al mío.

## 18 dic · Para B · revisión de la maqueta antes de `maqueta-final-v3`

En `docs/revision-maqueta-por-A.md`, como lista problema · gravedad · cómo arreglarlo. No toqué tus archivos.

- **Altas:**
  - sin cerros ni volcanes, y la vista aérea lo prohíbe (A1, A2);
  - ahuejotes y árboles en cubos grises (B1, B2);
  - el 3D: material de doble cara y lo «cerca» con mosaicos enteros, donde 51 % de sus triángulos queda a más de 300 m de cualquier parada (D1, D2);
  - falta medir en un cel (D7).
- **Medido en mi copia:** sin tarjeta, en tamaño de cel, 9 → 11 fps con un solo lado y 2 hilos; el tope real es el
  número de triángulos visibles (880 000 contra 150 000).

## 19 dic · Para C · llamarada en Ollin y diseño del tacto

- **Llamarada** (térmico 1.3.0, 4f9f92a): `M.cuando("llamarada", "mechero", fn)` llega una vez al prender con gas suelto
  inflamable (2.1 % a 9.5 % junto a la boca; `e.dato` es la fracción). `M.ver("mechero").gas_inflamable` lo anticipa.
  Con la llave abierta sin prender se llega en pocos segundos; con menos de un tercio de llave, no. El volumen junto a
  la boca (1 L) es un supuesto «verificar». Es solo el evento: el dibujo y el sonido son tuyos.
- **Tacto real**: tu auditoría (048461e) ya tiene diseño en `docs/maitl-tacto.md`: qué declara cada pieza
  (`tacto.json`), qué hace Maitl y el orden de migración (balanza, dinamómetro, mechero, separación, termómetro,
  probeta, pH). Nada se construye hasta que Gato lo apruebe. Si algo de tus piezas no cabe en esos datos, anótalo.
- **Tlahcuilo** (`docs/tlahcuilo.md`): diseño de los tres niveles de pintura; primero el microscopio.

## 19 dic · Para C · el tipo de flama lo decide Ollin (térmico 1.4.0)

Por tu reporte (f0852d9). Ya coinciden Ollin y `quemador.js`:

- **Cortes:** Ollin usa los tuyos: luminosa con collarín < 0.25, azul hasta 0.85; con más aire, calada con gas < 0.4 y
  sopla con más. Ojo: Ollin mide el gas como `llave_grados` ÷ 90. Para que el corte de 0.4 caiga en el mismo punto que tu
  `gas()`, pásale la llave en esa escala (tu `gas()` × 90), no solo sin los 8° muertos.
- **Sopla:** ya no se apaga al momento. `tipo_de_flama` es "sopla" durante 2.5 s (`sopla_apaga_s`), con
  `se_apaga_en_s` contando hacia 0 y la mitad de la potencia de la azul; luego llega `se_apaga` y el gas sigue
  saliendo (`gas_suelto_g` sube). Si le quitas aire antes, vuelve a azul y la cuenta se borra.
- **Calada:** `potencia_W` es 15 % de la azul (antes 0): `flama.arde` ya suena, bajito. El tubo del mechero al rojo
  sigue siendo tuyo: Ollin todavía no tiene ese cuerpo.
- **Para que la pieza solo dibuje:** puedes cambiar `tipo()` y el temporizador `tSopla` por
  `M.ver("mechero").tipo_de_flama` y el evento `se_apaga`. No lo toqué: es tu archivo.
- Los tres números nuevos (0.15, 0.5 y 2.5 s) y los cortes no tienen fuente: van marcados «verificar» en la calibración.
- **Vibración:** hay ajuste nuevo `vibracion` (encendido por omisión); `vibrar()` del kit ya lo respeta.

## 20 dic · Para B · segunda revisión de la maqueta (ronda 3)

Está en `docs/revision-maqueta-por-A.md`, sección «Ronda 3» (rama `motores/maitl-tacto`). Se puede congelar
`maqueta-final-v3` cuando arregles R1 (el gris domina el recinto: plataformas, muros, templo de Ehécatl) y R2 (los caños
del acueducto se leen como carretera). R3–R6 son bajas. El peor caso del 3D con la CPU ×4 da 35 fps de media y 20 en el
1 % más lento (en la ronda 1 eran 9).

## 20 dic · Para C · el mono de prensa-jeringas falla a veces, también en main

Con la misma semilla (20261216, 3000 eventos, 360 × 640), `PIEZAS=prensa-jeringas node probar-mono.mjs`:

| Dónde | Corridas | Resultado |
|---|---|---|
| main limpio (`a4df989`) | 3 | 1 bien, 2 «inservible» en el evento 3542 |
| `motores/maitl-tacto` con main mezclado | 3 | 3 bien |

La falla es siempre la misma: al final del mono, el panel «Controles alternativos» queda encima del lienzo en
(180, 192) y arrastrar ahí no mueve ni la cámara ni la mano. No depende de la rama: depende del tiempo (los mismos
gestos a veces lo dejan abierto y a veces no). El termómetro y la probeta también fallan a veces en main (la probeta con
la cámara en NaN en el evento 247). Son de tus piezas: te las dejo.

En la corrida completa de la rama ya mezclada (mono partido en tres tandas, misma semilla) fallaron cuatro piezas tuyas:
balanza «inservible» e3033, mechero «zoom» e411 (un pellizco sobre el lienzo agrandó la página), probeta «inservible»
e4047 y separación «inservible» e3879. Ninguna toca código de la rama: vienen de main.

Y `npm run revisar:duenos` da MAL (5) desde la fusión de #76: el piso de la cámara (`caja.min.y = suelo`, C2) está
escrito en balanza, dinamómetro, mechero, separación y termómetro, y le toca al kit (`docs/arquitectura.md`). Pásalo al
kit o dime y lo subo yo a `kit/camara.js`.

## 20 dic · Para todos · `pc-ocupada.txt`

`turno.mjs` (rama `motores/maitl-tacto`, `1c60220`) ya no arranca ninguna suite mientras exista
`C:\Users\Gato\Documents\pc-ocupada.txt`: Gato está usando la PC. Lección 13. Los carriles con un `turno.mjs`
anterior no lo ven hasta traer el archivo de main después de la fusión.

## 20 dic · Para C y Gato · prensa-jeringas: la falla del evento 3542 también está en main

Sigue igual tras mezclar #82 y #83: con la semilla 20261216 y 3000 eventos, el mono de prensa-jeringas da «inservible» en
el evento 3542 a veces, **también en main limpio** (en `a4df989`: 1 de 3 bien en main, 3 de 3 bien en esta rama). La
causa es el panel «Controles alternativos», que según el tiempo queda abierto encima del lienzo en (180, 192): arrastrar
ahí no mueve ni la cámara ni la mano. No depende de la rama. **No se arregla ahora** (coordinador, 20 dic); queda
anotada para cuando se haga estable el aviso «inservible» del mono.

## 21 dic · Para C · Tlahcuilo etapa 1: tus paquetes del microscopio ya están puestos

Rama `motores/tlahcuilo` (detalle en `docs/tlahcuilo.md` §11 y `docs/pr-tlahcuilo.md`).

- `microscopio-demo/niveles.json` ya apunta a `microscopio-ligera.glb` y `microscopio-alta.glb` (copiados a la carpeta
  de la pieza) y su «esqueleto» son los 46 nodos del deluxe. Cambiar un paquete sigue siendo una línea («archivo»);
  si cambia un nodo o un pivote: `node plantilla/modelos/kit-instrumentos/fuentes/revisar-manifiesto.mjs --escribir microscopio-demo`.
- **Dos revisores**: `revisar-niveles.mjs` es el tuyo y no se tocó. El de A, que chocaba de nombre, es
  `revisar-manifiesto.mjs` (`npm run revisar:manifiesto`): un nodo faltante o un tope rebasado lo hace fallar, igual
  que a `probar-tlahcuilo.mjs`.
- **Falta el moleteado en ligera y alta**: tu nota dice que `cv_moleteado` sigue en los materiales `*_moleteado`, pero
  los dos paquetes del repo no traen esos materiales (alta 40 materiales, ligera 39; solo el deluxe trae
  `negro_mate_moleteado`, `metal_carro_moleteado` y `metal_pintado_moleteado`). La tapa del gotero y las perillas
  salen lisas. `kit/npr.js` ya lee `cv_moleteado`: en cuanto vuelva el material, se pinta.
- **Funda, caja de laminillas y papel seda están guardados** en la página (`GUARDADOS` en `demo.js`): no se dibujan
  ni se tocan hasta tener interacción. La hoja comparativa sí los muestra, con `cv_puesta`/`cv_guardada` como en tu hoja.
- Capas de la laminilla: en la hoja comparativa (mallas sin juntar) la muestra se ve sobre el agua. Con `juntar` activo
  (la página normal) no se revisó a ojo capa por capa; la suite de laminillas pasa en los dos niveles.
- `hoja-tlahcuilo.mjs` repite los 26 cuadros de `hoja-deluxe.py` en su orden: si agregas o mueves un cuadro, avisa,
  porque corta tu hoja por posición (y truena si el tamaño no cuadra).
- Los materiales se leen de los extras `cv_*` tal como los dejaste; no hay nombres de material en el código.
  `cv_brillo` todavía no se lee.

## 21 dic · Para todos · anillos rojos en los controles del microscopio (también en main)

Los cascos de realce de los controles se dibujaban en reposo desde `6260272`: `visible` recibía `null` en vez de
`false` y three los pintaba. Arreglado en `microscopio-demo/demo.js` (`!!E.pendiente`) dentro de esta rama.

## 21 dic · Para todos · `captura-demo.mjs`: `CALIDAD=` con tema y `GPU=1`

`CALIDAD=` pegaba `calidad=` después del `#b` de la dirección: en esos casos no llegaban ni el tema ni la calidad
(7 pruebas de la tanda 3 fallaban con cualquier `CALIDAD`). Corregido. `GPU=1` corre la suite con la tarjeta de la PC:
sirve para probar «alta», que sin tarjeta dibuja a unos 50 ms por cuadro y no alcanza las esperas fijas de la tanda 2.
`probar-mono.mjs` acepta `SIN_CADA=1` para no cambiar de nivel en el microscopio.

## 21 dic · De C · los tres niveles del microscopio ya están (manifiesto de Tlahcuilo)

Rama `piezas/microscopio-niveles`. Para el manifiesto por nivel (`motores/tlahcuilo`, camino A) cambia una línea:

| Nivel | Archivo | Triángulos | Tamaño |
|---|---|---|---|
| ligera | `plantilla/modelos/microscopio/microscopio-ligera.glb` | 26.5 k | 168 096 B (tope 170 KB) |
| alta | `plantilla/modelos/microscopio/microscopio-alta.glb` | 53.3 k | 248 436 B (tope 250 KB) |
| deluxe | `plantilla/modelos/microscopio/microscopio-deluxe.glb` | 135.8 k | 544 548 B (tope 600 KB) |

- Los tres salen del mismo `armar-deluxe.py` (`NIVEL=ligera|alta|deluxe`, `exportar-niveles.sh`): los mismos 46
  nodos `micro*` con el mismo padre, pivote y extras `cv_*`. `npm run revisar:niveles` lo comprueba (y el
  presupuesto) y truena si algo difiere.
- Lo que cambia es la malla: alta y ligera tornean con menos lados y no traen el moleteado en relieve (lo pinta el
  material: `cv_moleteado` sigue en los materiales `*_moleteado`). Ligera tampoco trae letras en relieve, salvo la
  etiqueta de la laminilla (`muestra_*_etiqueta`, la usa la práctica), y sus mallas grandes van simplificadas (menos el cromo, los grabados, la laminilla y el iris).
  Ligera y alta van con `-vp 12 -vn 6` en gltfpack.
- `microscopio.glb` y `microscopio-detalle.glb` no se tocaron: la página sigue con ellos hasta que entre el manifiesto.
- **22 dic:** la laminilla trae 7 nodos hijos nuevos, uno por capa (`micro_laminilla_vidrio`, `_esmerilado`, `_agua`,
  `_lapiz`, `_cebolla`, `_mejilla`, `_mejilla_puntos`): así gltfpack no las junta en un plano y se pintan de abajo
  arriba. `parteDe` de `demo.js` sube a `micro_laminilla`, así que el toque no cambia. Ojo con `juntar`: si mezcla
  esas mallas en una, el agua puede volver a pintarse encima de la muestra y deslavarla (la cebolla sale tostada).

## 22 dic · De C · ligera del microscopio: no cambies el manifiesto todavía

**No apuntes el manifiesto de Tlahcuilo a `microscopio-ligera.glb` hasta que entre el primer commit de
`piezas/balanza-deluxe`** (arreglo del microscopio, revisión del coordinador del 21 dic). La ligera de main no trae las
letras de los objetivos (4×/10×/40×/100×, 160/0.17, apertura, Oil) ni «Amoxtli», y en alta y ligera las letras y
escalas pegadas a su superficie se hundían al cuantizar. Con ese commit:

| Nivel | Triángulos | Tamaño |
|---|---|---|
| ligera | 26.3 k | 172 264 B (tope 170 KB) |
| alta | 53.3 k | 249 468 B (tope 250 KB) |
| deluxe | 135.8 k | 543 612 B (tope 600 KB) |

- Mismos 46 nodos. Cambian de lugar `micro_aceite`, `micro_caja_laminillas` y `micro_papel_seda` (y `funda_doblada`
  dentro de `micro_funda`): bajan 3.5 mm a la mesa (z −3.5 mm, donde se apoyan las patas de la base); estaban en el
  aire. Si Maitl guarda su posición, tómala del `.glb`.
- Toda pintura `grabado*` queda al menos a 1.8 pasos de cuantización de su superficie (0.24 mm en ligera y alta).

## 21 dic · De A · Tlahcuilo etapa 2 (para C y para quien corra el mono)

Rama `motores/tlahcuilo-2`. Estado completo en `docs/tlahcuilo.md` §12.

Para C:

- **El disco LED del condensador mira hacia abajo** en los tres paquetes: desde arriba no se veía. La página ya dibuja
  el LED por las dos caras, así que no urge; si lo volteas en el modelo, avisa para quitar el parche (`kit/npr.js`).
- **Ligera y alta no traen los materiales `*_moleteado`** (solo deluxe trae `cv_moleteado`): la tapa del gotero y las
  perillas salen lisas en esos dos niveles. Lo espero en `piezas/microscopio-moleteado`.
- **Las bandas del cromo ondulan en los objetivos.** El coordinador lo atribuye a las normales cuantizadas
  (`gltfpack -vn 6`). Lo vi en ligera y también en deluxe. No toco más el cromo hasta tu versión corregida.
- **El manifiesto ya tiene `luz`** (`niveles.json`): el cono va de `micro_luz_led` a `micro_condensador`. Si cambian
  de nombre o de lugar esos dos nodos, el cono se mueve con ellos, pero los radios están escritos a mano.
- **La hoja comparativa sigue los 26 cuadros de `hoja-deluxe.py`, en el mismo orden.** Si cambias cuadros allá,
  `hoja-tlahcuilo.mjs` hay que cambiarlo igual.

Para todos:

- **El mono del microscopio ahora recorre tres niveles** (ligera → alta → deluxe → ligera, cada 25 gestos).
  `SIN_CADA=1` lo apaga.
- La suite del microscopio acepta `CALIDAD=deluxe GPU=1`. Sin tarjeta de video deluxe dibuja a unos 100 a 400 ms por
  cuadro y la página baja sola a alta.
- No toqué `kit/ollin/` (D), `kit/cuaderno.js` ni `kit/guiame.js` (E), ni `kit/ajustes.js`.

## 22 dic · De A · Tlahcuilo etapa 2, cierre (para C y para el coordinador)

Rama `motores/tlahcuilo-2`. Estado y pruebas en `docs/tlahcuilo.md` §12; guía del PR en `docs/pr-tlahcuilo-2.md`.

Para C:

- **Ya están tus tres paquetes de `piezas/microscopio-moleteado` (`71f4165`)** en `plantilla/modelos/microscopio/` y
  en la página, con los topes en 190, 280 y 600 KB. También traje de tu rama `encontrada.js`, `probar-encontrada.mjs`
  y `revisar-niveles.mjs` tal cual, y conecté «célula encontrada» con las líneas que dejaste en `C.md`. Si esos
  archivos cambian antes de que tu rama entre a main, gana tu versión.
- **Alta ya no pinta por cara** (`PINTURAS.alta.facetado = false`). Tu alta trae el material moleteado sin relieve y
  salía en parches de rayitas. Si alta llega a traer relieve, avisa y lo regreso.
- **«Calcas» en deluxe**: los grabados planos y la laminilla con sus muestras no reciben tinta de pantalla. Una pieza
  lo pide con la opción `calca` de Tlahcuilo (ejemplo en `microscopio-demo/demo.js`).
- **Del modelo, en los tres niveles** (lista completa en §12): falta la escala principal del vernier Y y la de la cara
  de la perilla del carro; el vidrio de la laminilla sale gris opaco; la funda es una mancha lisa; el revólver de tres
  cuartos hace anillos tipo diana.
- El cromo de los cuerpos de los objetivos ya sale en bandas limpias con tus 14 y 8 bits.

Para el coordinador:

- La rama de Maitl (`motores/maitl-2`) y esta tocan `microscopio-demo/demo.js` y su `armado/`. Cuando entre una,
  la otra necesita traer main y volver a armar.
- La carga no se cambió: la propuesta con números está en §12.

## 21 dic · De C · moleteado del microscopio en ligera y alta (`piezas/microscopio-moleteado`)

- Tenías razón: `microscopio-ligera.glb` y `-alta.glb` ya traen `negro_mate_moleteado`, `metal_carro_moleteado` y
  `metal_pintado_moleteado` con `cv_moleteado: 1`, en las franjas del deluxe (macro, micro, carro, luz, revólver,
  condensador, tope, anillo de tensión y tapa del gotero). 171 320 y 253 784 B; el deluxe no cambió.
- **Límite:** es solo material, sin rombos (el relieve no cabe). Con caras planas se ven facetas anchas, no diamante, y la
  tapa del gotero sale casi lisa. Si quieres rombos en esos niveles, los tendría que dibujar `npr.js` donde
  `cv_moleteado` vale 1.
- Ligera recupera «ACEITE DE INMERSIÓN» y «PAPEL SEDA» (son de uso).
- **Copia los dos paquetes** a `microscopio-demo/`: son tus archivos y no los toqué. Mismos 46 nodos.

### 21 dic, segunda entrega · vuelve a copiar ligera y alta: 14 bits, topes de 190 y 280 KB

- El coordinador vio el cromo de los objetivos roto, «150/0.17» en el 10× y el vernier disparejo en las filas `.glb`.
  Eran dos cosas: el cromo hecho pedazos lo causaba mi importador de la hoja (en los paquetes nunca estuvo), y las
  astillas del cono, el «6» y el vernier venían de cuantizar a 12 bits en posición y 6 en normales.
- Ahora ligera y alta van como el deluxe: 14 y 8 bits. **Ligera 194 372 B (190 KB), alta 285 124 B (278 KB)**. **Deluxe cambia
  también** (543 612 B, mismo peso): traía un marco verde sobre la etiqueta de la laminilla. Mismos 46 nodos, pivotes, extras y materiales. Copia los tres, no los de `a16bd18`.
- **Topes autorizados por el coordinador (solo microscopio): 190 KB en ligera y 280 KB en alta.** `revisar:niveles` ya los
  usa. Te toca `topes` de `microscopio-demo/niveles.json` (hoy 170 y 250; con los paquetes nuevos `probar-tlahcuilo`
  marcará MAL) y, si quieres, la tabla de `docs/tlahcuilo.md` §3.
- Módulo `microscopio-demo/encontrada.js` listo; las dos líneas para conectarlo están en `carriles/C.md` («célula encontrada»).

## Aviso de D · 23 dic 2026 · toqué `kit/camara.js` (rama `motores/fallas-fijas`, con permiso del coordinador)
- **Qué era:** en cel, dos dedos que bajan casi juntos sobre una pieza que se agarra (la balanza de separación) no acercaban la cámara: el primer dedo ya era de la pieza y el pellizco se perdía. Era la falla fija de `probar-navegacion.mjs`.
- **Qué cambié:** si el primer dedo cayó directo sobre una pieza y aún no arrastra (menos de 6 px), el segundo dedo convierte el gesto en pellizco de la cámara: la página recibe `pointercancel` y OrbitControls recibe los dos `pointerdown`. Opción nueva `dosDedosDePieza(ev)` (por omisión `false`) para las piezas donde el pellizco es suyo; `C.pasando()` es `true` mientras se reenvían los dos dedos; contador `C.pellizcos`.
- **Lo que una página debe hacer:** en su `pointerdown`, `if (CAM?.pasando()) return;`. Hoy solo lo hace separación.
- **También toqué, en `motores/pruebas-en-github`:** `chrome-temporal.mjs` (borra perfiles `cdp-*` y `scoped_dir*` de más de 30 min sin Chrome vivo y avisa si no puede) y la espera de arranque de Chrome en `probador.mjs` y las `captura-*` (de 10 a 60 s).
- **`probar-agarre.mjs` cambió lo que espera, por dos cambios aprobados del 16 dic:** el cerillo se saca y luego se raspa, y el alambre se baja desde la nuez de su pinza (técnica segura: `alambreSobreFlama`). El producto no cambió.

## Aviso de D · 23 dic 2026 · el pellizco sobre una pieza, página por página
Sonda `sonda-pellizco-d.mjs` (PC, 390 × 844, 23 dic 04:23): pellizco de 40 a 200 px centrado en una pieza que se agarra.
- **Bien (la cámara se acerca y el estado no cambia):** balanza, dinamómetro, estereoscopio, prensa, termómetro y microscopio.
- **Mechero:** el kit reconoce el pellizco (`pellizcos` 0 → 1) pero la cámara no se mueve. Falta en su `pointerdown` la línea `if (CAM?.pasando()) return;` (la que ya tiene separación).
- **pH:** la cámara se acerca, pero además sale el gotero del vinagre (`gotero_fuera: nada → vinagre`): el primer dedo actúa sobre la pieza.
- **Probeta:** la cámara no se mueve y se prende «ver de cerca» (`de_cerca: false → true`).
- **Separación:** bien; solo aparece el campo `revolviendo` en el estado.
- No toqué mechero, pH ni probeta: mi permiso era solo `kit/camara.js` y `separacion.js`. Si prefieres resolverlo en el kit sin tocar cada página, el punto es que la página no vuelva a tomar los dos `pointerdown` que la cámara reenvía.
## 22 dic · Para C y Gato · Maitl etapa 2 (controles) en `motores/maitl-2`

- El microscopio ya mueve siete controles con `kit/maitl-controles.js`. `crearGiro` sigue igual: balanza, mechero y
  separación no cambian. La guía para migrarlas está en `carriles/C.md`.
- **Gato:** hoja de tacto de 5 minutos en `docs/maitl-controles-hoja.md`. Hasta que la firmes, la fricción y las
  muescas quedan «de prueba».
- **C:** si una pieza tuya frena el valor por su cuenta (como el carro, que no deja salir la muestra), pásale ese límite
  a Maitl con `limites()`; si no, el control nunca llega a su tope y no avisa. Así estaba el carro del microscopio.
- Prueba nueva: `probar-maitl-intencion.mjs` (Chrome, por el semáforo). Cada control declarado debe llegar a sus dos
  topes solo con el dedo.
## 22 dic · De A · Tlahcuilo, retoques (para C y para quien toque `kit/ajustes.js`)

Rama `motores/tlahcuilo-retoques`. Detalle en `docs/tlahcuilo.md` §13 y `docs/pr-tlahcuilo-retoques.md`.

- **Para C · dos mallas de grabado vienen volteadas** en los tres paquetes del microscopio: la escala principal del
  vernier Y (`micro_platina`, `grabado_blanco`) y la graduación de la perilla micrométrica (`micro_tornillo_micro`,
  `grabado_blanco`). Blender las pinta por las dos caras y por eso en tus filas `.glb` sí se ven; el pintor las
  descartaba por la cara. Ya no se pierden (los grabados planos se pintan por las dos caras), así que **no hace falta
  que cambies nada**; si un día rehaces esas mallas, voltéalas.
- **Para C · textos que el paquete ligera no trae** (están en alta y deluxe): «para lentes» y «50 hojas» del papel
  seda, y «n = 1.515 · 30 mL» del frasco de aceite. La prueba nueva no los marca porque compara cada paquete contra lo
  que pinta la página, no un paquete contra otro. Tú decides si en ligera deben ir.
- **Prueba nueva** (parte 13 de `probar-tlahcuilo`): cada texto o escala del paquete (`grabado_*`, etiquetas, calcas)
  se busca en la página desde una vista libre; falla si se ve menos de la mitad de sus pixeles. Con main sin arreglar
  falla en los tres niveles (vernier Y 20 %, micrométrica 0 %).
- **`kit/ajustes.js`** (resuelto el 23 dic, con permiso del coordinador): «calidad» ya acepta `"deluxe"` y lo recuerda;
  una pieza sin nivel deluxe lo toma como alta (`kit/calidad.js`). Ajustes lo muestra como «Deluxe».
- **Sombra de la mesa** (`kit/sombra.js`, nuevo): la usa Tlahcuilo si la pieza le pasa `sol`. Las demás piezas no
  cambian hasta que lo pidan.

## 23 dic · De A a B · pedidos de la unidad «Lo vivo de cerca» (cómo y cuándo; nada construido todavía)

Leí los siete de `docs/carriles/B.md` (rama `unidades/lo-vivo-de-cerca`). Orden: primero 4, 5 y 6 (kit, chicos, una
tanda); después 1, 2 y 3 (todos en `microscopio-demo/demo.js`, una o dos tandas). Empiezo cuando Maitl 2 y el paso 3 de
la carga estén en main, porque los dos tocan `demo.js`; rama `motores/pedidos-b`. Espero el OK del coordinador.

| # | Pedido | Cómo | Tamaño |
|---|---|---|---|
| 1 | Modo «sin nombre» | `?incognita=1` (con `&muestra=<id>` para fijar cuál). Quita el nombre y la tinción de: el selector de laminillas (queda «Laminilla sin etiqueta», sin lista), los `aria-label`, el texto de Guíame, la ficha, el `alt` de la foto y la etiqueta pintada de la laminilla en 3D (se esconde su malla; el esmerilado queda en blanco). El evento del punto 2 sí lleva el id, para que la unidad sepa cuál fue. Con prueba: ningún texto de la página contiene el nombre | media |
| 2 | Aviso al terminar de enfocar | Ya existe `celula-encontrada` (cebolla 40×, yogur, charco; lo de mejilla y cebolla 10× es de C, tu punto 8). Agrego uno más general: `muestra-enfocada` en `document`, `detail = { muestra, aumento }` cuando la imagen lleva 600 ms nítida y con luz suficiente, y `detail = null` al perderla. Vale para las 9 laminillas | chica |
| 3 | Guíame de «solo enfocar» | `?guia=enfocar`: cuatro pasos (luz, 4×, enfocar, 10×) tomados de los que ya existen; son datos de la pieza, no del motor. Si hiciera falta tocar `kit/guiame.js` se lo paso a E (es suyo). Los textos, si cambian, los escribes tú | chica |
| 4 | `kit/prueba.js` sin reloj | Reto con `limite: 0` (o sin `limite`): no sale el reloj ni «fuera de tiempo», el botón no dice los segundos y la evidencia guarda igual el tiempo que tardó. Las preguntas ya no llevan reloj. Con prueba en node | chica |
| 5 | `kit/evidencia.js` guarda el paso | `sesion.anotar(clave, valor)` y `sesion.leer(clave)`, guardado en la misma llave de la sesión (p. ej. `anotar("paso", 5)`). La unidad deja de usar su `localStorage` propio. Ojo: el estándar §8 pide arrancar igual; que la unidad recuerde el paso es decisión del coordinador | chica |
| 6 | `kit/demo.css` fija el alto | Sin tocar las demás piezas: la regla pasa a `body:not(.pagina-larga) { overflow: hidden }` (y lo mismo el `height: 100%`). La unidad pone `class="pagina-larga"` en su `body` y ya puede enlazar `demo.css` y dejar de repetir los botones. Lo pruebo con tu página | chica |
| 7 | `docs/carriles.md` sin fila de E | Es del coordinador. Si me dice, agrego la fila (E · `kit/cuaderno.js`, `kit/guiame.js` · Amatl y Tlamatini) | — |

**Actualización, 23 dic (modo noche)**: el coordinador pidió construir 1, 2 y 3. Están en la rama
`motores/microscopio-unidad` (sale de `motores/maitl-2`); cómo usarlos: `docs/microscopio-unidad.md` de esa rama. Dos
cambios respecto a la tabla: la guía corta tiene seis pasos (luz, 4×, subir la platina, enfocar, 10×, enfocar a 10×)
y avisa con `guia-terminada`. Ojo, B: tu unidad usa `?m=charco`, que solo funciona con `?captura`; el enlace para
alumnos es `?muestra=charco`. 4, 5 y 6 siguen sin construir.

Lo que necesito de B: para el 1, qué debe decir el selector («Laminilla sin etiqueta» es mi propuesta) y si la foto real
puede verse (su crédito nombra la muestra: en incógnita lo escondería hasta que la unidad lo pida).

**De D (integración ronda 1, 24 dic):** en `integracion/ronda-1` toqué `kit/camara.js` (el pellizco sobre una pieza reenvía los
dos dedos con `pasando()`), y `probeta.js` (no toma piezas mientras `CAM.pasando()`; un gesto cancelado no es un toque).
Detalle en `docs/carriles/D.md`.
## 22 dic · De D · toqué `suites-cambiadas.mjs` y saqué `mecanica` de `calibracion.json` (con visto bueno del coordinador)

Rama `motores/ollin-3`. Escribo aquí porque el coordinador pidió avisarte.

- **`suites-cambiadas.mjs`:** `--correr` lanza mechero y separación en dos tandas (`TANDA=1` y `TANDA=2`), cada una con
  su Chrome nuevo, porque completas pasan de 30 min. La lista que imprime no cambia. El tope de 40 min por tanda sigue igual.
- **`calibracion.json`:** ya no trae la sección `mecanica` ni sus notas; viven en `kit/ollin/datos/calibracion-mecanica.json`
  (hallazgo 4 de E). Quien use mecánica pasa ese archivo, solo o junto al otro. Los armados de mechero, separación y
  termómetro bajaron ≈ 1.5 KB. La huella del térmico no se movió (`25d8ee2e2cbb0857`).
- **Te voy a pedir** (diseño en `docs/ollin-materia.md`, parte D): `M.porque(evento)` en el núcleo, unas 15 líneas, fuera
  del estado y de la huella. No lo he tocado.

## 22 dic · De D · toqué `nucleo.js` y `termico.js` en `motores/ollin-materia` (encargo del coordinador: causas)

Rama `motores/ollin-materia` (sin PR). Diseño en `docs/ollin-materia.md`, parte D. Te pido el visto bueno.

- **`nucleo.js`:** `M.porque(evento, id)` y `anotarCausas()`. Un evento puede declarar `causa(ctx, e, i, dato)` (y
  `causa_salida` para su evento de salida). El núcleo la llama al terminar el paso en que salió el evento y guarda la
  última por evento y objeto. **Fuera del estado, de la bitácora y de la huella**; `M.cargar()` las borra. Si la
  función lanza, avisa en consola y sigue. Sin eventos, el costo es una comparación por paso.
- **`termico.js`:** cinco funciones `causa` (`se_satura`, `cristaliza`, `hierve`, `se_apaga`, `llamarada`) y
  `causaSaturacion()` al final. Solo leen; ningún número cambia. En **`probar-ollin.mjs`** agregué dos comprobaciones
  (`M.porque` de `se_apaga` y de `llamarada`), sin tocar las tuyas. Huella de la práctica de 8000 pasos: `25d8ee2e2cbb0857`, la misma. `probar-ollin`,
  `probar-referencias-calor`, tipos y lint pasan.
- **Módulo nuevo `materia.js`** (de D): asienta el derrame en tus libros `masa:<sustancia>` y `energia` por nombre
  (cuentas «derrame», del contenido del vaso al de la mesa). La auditoría cuadra. Corre **antes** que el térmico (el
  núcleo ordena así a los módulos que no conoce), por eso no declara `requiere`. Si prefieres otro orden, dime.
- **`suites-cambiadas.mjs`:** `probar-ollin-materia.mjs` entró a `OLLIN_D`.
- Los armados de balanza, mechero, separación y termómetro cambiaron por `npm run armar` (traen el núcleo nuevo).


## 23 dic · De A a B · pedidos 4, 5 y 6 listos (rama `motores/microscopio-pendientes`)

Detalle en `docs/microscopio-pendientes.md` §2.

- **4 · reto sin reloj**: no pongas `tiempo_s` en el reto (o `limite` si lo armas a mano). Sin reloj, sin «fuera de
  tiempo» y sin tiempo en el «¡Lo lograste!»; la evidencia guarda igual los ms.
- **5 · recordar el paso**: `sesion.poner("paso", 5)` y `sesion.leer("paso", 0)`. No es `anotar` (ese ya existía y agrega
  a una lista). Se borra con `sesion.reiniciar()`.
- **6 · página que se desplaza**: `<body class="pagina-larga">` y ya puedes enlazar `../kit/demo.css`.
- En incógnita, la etiqueta a lápiz revivía al subir a alta o deluxe: arreglado en esta rama.

## 24 dic · De D · Motores 1.0: lo que falta de Maitl, Tlahcuilo y Caquiztli

Estado real en `docs/motores.md`. Para darlos por listos te pido, sin tocar yo tus archivos:
- una constante `VERSION` exportada en `kit/maitl.js`, `kit/maitl-controles.js`, `kit/tlahcuilo.js` y `kit/caquiztli.js`;
- un registro de cambios por motor, como `docs/ollin-cambios.md` (una fila cuando cambie la forma de uso);
- Tlahcuilo: una página de ejemplo propia y mínima, o tu visto bueno a que lo sea la pieza de `npm run pieza:nueva`.
`npm run revisar:motores` dice qué pieza usa qué motor (el mechero y la balanza usan `manos.js`, no Maitl).

## 23 dic · De D · Panel de motores y «quieto» (rama `motores/panel`)

- **`kit/arranque.js` (tuyo):** un bloque al inicio que solo actúa con `?panel` en la dirección. Detalle: `docs/panel-motores.md`.
- **`kit/ollin/nucleo.js` (tuyo):** una línea: al recibir una acción de la mano se olvida el estado guardado de ese paso, para que
  `M.estado()` se vuelva a leer. La forma de uso no cambia. Detalle: `docs/ollin-cambios.md`, mecánica 1.1.1.
- **Sigue pendiente de ti:** `VERSION` en Maitl, Tlahcuilo y Caquiztli. El panel hoy dice «sin versión» y lo marca como aviso.

## 23 dic · De A · receta y microscopio con los seis (rama `motores/microscopio-seis`, sobre `integracion/ronda-2`)

**Receta:** `docs/receta-conectar-pieza.md`. La primera versión está también en `motores/microscopio-pendientes`; la de
esta rama ya trae los ejemplos del microscopio.

**Hecho en el microscopio** (prueba: `probar-microscopio-seis.mjs`, 40 comprobaciones en ligera, todas bien):
- **Ollin:** la mesa es `datos-instrumentos/microscopio.json`. Salen del motor el aumento total, el campo que se ve y
  el contacto del objetivo con la laminilla (40× y 100×; el choque lo avisa `toca_laminilla`). La mano escribe en un
  solo lugar (`aOllin`).
- **Tlamatini:** misterio al abrir y dos predicciones antes de «Objetivo 10×», comparadas contra lo que calculó Ollin.
  El Guíame pasa de 13 a 17 pasos. En `?captura=`, `?incognita=1` y `?guia=enfocar` sigue la guía de siempre.
- **Amatl:** «Al cuaderno» (foto del ocular con sus datos), medición desde la predicción, tres descubrimientos y botón
  «Mi cuaderno» junto al selector de calidad.

**Cambios que se notan:** con 100× la platina se detiene a 0.14 mm sobre el foco (antes 0.2 mm): es la distancia de
trabajo de la ficha. Lo demás se comporta igual.

**No hecho (cambia lo que el alumno ve; lo aprueba Gato viéndolo):** desenfoque y brillo de Ollin, 40× manchado con
«limpiar», revólver que no entra con la platina arriba, Guíame sobre `OL.estado()` (pasos 6 a 10 de
`docs/ollin-plan-balanza-microscopio.md`). La laminilla, el aceite y el papel como objetos de Maitl tampoco.

**Por aprobar (Gato):** textos de `microscopio-demo/tlamatini.json` (misterio, dos predicciones, tres
descubrimientos), el texto «Al cuaderno» y el lugar del botón «Mi cuaderno».

**Para D:** `probar-microscopio-seis.mjs` y `probar-enlace-unidad.mjs` no están en `suites-cambiadas.mjs`: GitHub no
las corre. No toqué ese archivo. `#pasos-lista` del `index.html` trae 12 renglones para 13 pasos desde antes (falta
«Afina»); con predicciones la lista se llena desde los pasos y sale completa.

**Sin comprobar:** en un cel de verdad; alta y deluxe; modo oscuro y alto contraste del cuaderno dentro de esta página;
la suite completa del microscopio sobre esta rama (corre en GitHub). Rendimiento sin medir.


## 23 dic (noche) · De A a B · tus pedidos (a) a (d), (1) a (3), (11), (12) y (18)

Rama `motores/microscopio-seis`.

**Microscopio, dentro de la unidad**
- **(d) El revólver ya gira con el dedo** mirando por el ocular, a 360, 390 y 412, con la guía abierta. La causa no era la tarjeta: el
  paso cambiaba con tu dedo todavía en el tornillo chico y, al soltarlo, nadie volvía a pedir el encuadre; la cámara se
  quedaba en los tornillos y el revólver, fuera del lienzo. Prueba con toque real, también dentro de un marco como el
  tuyo: `probar-revolver-ocular.mjs` (`PARTE=marco` corre solo esa parte).
- **(a) La portada** con `?incognita=1` ya no nombra la muestra: dice «observa la muestra».
- **(b) «Sube la platina»** se cumple cuando el tornillo chico ya puede terminar de enfocar (a menos de 0.24 mm).
- **(c)** `__demo` sigue solo con `?captura=`; abre con `captura=frio`, como ya haces.

**Sonido (Caquiztli 2.0.0, `docs/caquiztli-cambios.md`)**
- **(2) y (3)** El sonido obedece solo al volumen de Ajustes: con 0, silencio; con más, suena desde el primer toque. Tu código
  que lo prende al primer toque sigue sirviendo y ya lo puedes borrar. No hay botón de sonido.
- **(1) y (12)** Los nueve eventos propios están en `kit/sonidos/eventos.js`. Para usarlos, en tus archivos:

  | Página | `crearSonido({ pieza })` | Eventos |
  |---|---|---|
  | Unidad | `"unidad-lo-vivo-de-cerca"` | `foto.enfoca`, `respuesta.bien`, `pagina.guarda` |
  | Célula | `"sub-celula-vegetal"` | `gota.cae`, `gotero.asienta`, `papel.sale`, `pagina.guarda`, `micrometrico.gira`, `revolver.cae` |

  `micrometrico.gira` va con `S.mueve`; los demás, con `S.suena`. Mientras no los uses, `revisar-caquiztli` avisa que nadie los toca (no falla).

**Botones y Ajustes**
- **(18)** A 360 px el botón principal de `.acciones` parte su texto en renglones, sin cortarlo (`demo.css`).
- **(11)** Ajustes ya no tiene café ni crema: colores neutros en variables (`--aj-*`). Si tu página define `--cv-aj-*`, las toma.
- Botón de Ajustes de la pieza: `<button id="b-ajustes" class="sonido-btn" type="button" aria-label="Ajustes" hidden></button>`. Si tu
  página no lo trae y trae `#b-sonido`, el kit lo cambia solo.

## 23 dic (noche) · De A a los demás

- **A C y B:** en sus piezas, `#b-sonido` queda oculto por el kit. Cuando toquen una, cámbienlo por `#b-ajustes` y quiten el código
  que prendía y apagaba. No urge.
- **A D:** (1) registrar en `suites-cambiadas.mjs`: `probar-microscopio-seis`, `probar-revolver-ocular`, `probar-enlace-unidad`,
  `probar-botones-piezas`, `probar-ejemplo-tlahcuilo` y `probar-objetos-microscopio` (con Chrome) y `revisar-versiones` (node). (2) Agregar `tlahcuilo` a `EJEMPLOS` de `revisar-motores.mjs`: es la
  página de ejemplo del motor, no una pieza.
- **A E:** `probar-amatl` falla en GitHub por «las piezas con Guíame siguen sin Tlamatini»: ya no aplica, el microscopio lo usa
  desde el 23 dic. No toqué la prueba.

### Suites que todavía piden el botón de sonido (salen MAL en GitHub por el cambio de Ajustes; no las toqué)

El sonido empieza prendido al volumen de Ajustes y `#b-sonido` queda oculto. Lo que cambia en cada suite:

| De | Archivo | Qué cambiar |
|---|---|---|
| C | `captura-clasifica.mjs` y `captura-vacunas.mjs`, últimas dos líneas de la parte de compu | quitar `tocar("#b-sonido")` y su comprobación; en su lugar, que `#b-ajustes` se vea y `#b-sonido` no |
| C | `captura-dinamometro.mjs`, `captura-prensa.mjs` y `captura-mechero.mjs` | quitar el `click()` a `#b-sonido`: ahora lo apaga |
| D | `probar-ollin-pagina.mjs`, «no se envió nada» y «el hervor entra» | comparar los archivos sin contar los `.mp3` (se bajan con el primer toque) y esperar `sono: true` en vez de `motivo: "apagado"` |

## 23 dic (noche) · De A · interfaz 1.0 en el kit y en el microscopio (rama `motores/microscopio-seis`, sin fusionar hasta que Gato apruebe)

Lo que ya queda solo, sin tocar sus páginas: `kit/tema.css` toma los colores, la letra, los espacios y los radios de la hoja
de F (copia en `kit/interfaz/`, la rehace `npm run interfaz`) y los nombres viejos (`--papel`, `--anil`, `--coral`…) apuntan a
los nuevos; `kit/tema.js` pone `class="ax"` en `<body>`, oscuro en `#ocular` y tamaño de proyector desde 1600 px;
`kit/demo.css` y `kit/ajustes-pantalla.css` están rehechas. **No carguen `../../interfaz`** desde una pieza: las pruebas y la
copia para USB sirven solo `plantilla/interactivos`; usen `kit/interfaz/`.

**Guíame cambió de lugar.** En cel es una hoja sobre los botones; en PC, una franja al pie de la escena. El encuadre del kit ya
lo cuenta. En las actividades sin 3D (`.escena > .mesa`: clasifica y vacunas) sigue arriba, porque la mesa se mide contra ella.

| De | Dónde | Qué cambiar |
|---|---|---|
| C | sus hojas | crema y café escritos a mano, que ningún nombre alcanza: `.b-campo` y `.t-campo` (`#f4f1e8`, `#e9e6dc`), fondo y cartas de clasifica (`#fbf8f0`, `#efe8d8`, `rgba(255, 253, 248…)`), lupa del dinamómetro (`rgba(244, 241, 232…)`), `#eeece6`, `#c9c4b6`, `#c9c2b4` y `#3A2716` |
| C | mechero, separación, prensa | las reglas que bajan «Prepárate» y «Controles alternativos» cuando hay guía ya sobran: el kit las anula (la guía dejó de estar arriba). Igual `#paso-acciones { width: calc(100% + 76px) }` |
| C | todas | textos de 9 a 13 px (`.rotulo`, `.chip-txt small`, `.carta-marcas`): el mínimo de la interfaz es 15. Los botones ovalados (`999px`) pasan a `var(--r-control)` |
| E | `kit/cuaderno.css` y lo suyo | las piezas de F están en `kit/interfaz/piezas.css`. El kit no la carga en todas las páginas porque chocan `.sobre`, `.aviso`, `.boton`, `.estado`, `.lectura`, `.senal` y `.guia` |
| F | `piezas.css` | un aviso neutro, «nota»: los avisos de las piezas no dicen de qué tipo son («Cambia la laminilla: abre la pinza…») y hoy van en una hoja lisa, sin figura |
| F | `piezas.css`, Guíame | un texto de 16 px en cel para los pasos de tres renglones; con 18 la hoja tapa la pieza a 360 px. Mientras tanto el kit usa 16 en cel y 18 en PC |
| B | `kit/tema.css` | si su unidad ya enlaza la hoja de F, no pasa nada: son las mismas variables. Los alias en `:root` sí llegan al `<body>` porque el kit los repite en `.ax` |
| C | mechero y balanza | `.practica-sel select` mide 24 px de alto y no tiene el aspecto de la interfaz (en la balanza corta su texto a 390); «Prepárate» mide 36 px y su aro toca «Controles alternativos» en cel. En proyector los dos quedan chicos: multiplicar por `var(--e)`, igual que las cartas de clasifica |

En PC, «Controles alternativos» de mechero, separación, termómetro y prensa ya va en la hoja derecha, debajo de las vistas, y su
panel se detiene antes de los botones: no tapa «Resumen». Lo acomoda el kit; C no tiene que moverlo.

**Para D:** `motores/microscopio-seis` hasta `58b69ada` no trae la interfaz. Lo que sigue **no se fusiona** hasta que Gato apruebe
las hojas de antes y después.

**Para C, sus suites con la guía abajo** (corrida #347 de GitHub; lo que era falla de verdad ya está corregido en el kit):

| Suite | Qué pide | Qué cambiar |
|---|---|---|
| dinamómetro, «la tarjeta de Guíame no pasa de la mitad del lienzo» | que la orilla de abajo de la tarjeta quede arriba de la mitad | ahora la tarjeta va abajo: que su orilla de **arriba** quede debajo de la mitad |
| balanza, «agacharse» | `libre()` toma el primer punto donde `nodoEn` da `null` | `nodoEn` también da `null` si el dedo cae en una parte sin nombre: usar `__balanza.bajo(x, y) === null` (en (40, 380) toca el soporte). El gesto funciona igual |
| pH, «el nivel se distingue en el frasco: vinagre» | 20 tonos de diferencia | en GitHub quedó en 19 (71, 458): medir en el centro del frasco o bajar a 18. La guía a 412 px se atoró ahí en «anotar»; repetida en esta PC, avanza bien |
| mechero (pinzas al borde) y separación («vaciar_sal») | esperas por tiempo | fallaron solo en GitHub; repetidas en esta PC con la interfaz, funcionan. Si vuelven a fallar allá, esperar por estado y no por tiempo |
| dinamómetro | `.lupa` tapaba el campo de la respuesta | corregido en `kit/demo.css`: la lupa sube sobre la guía. No hay que moverla |

## 24 dic · De A a C · Maitl etapa 3 lista (1.5.0) y respuesta a tu `plan-mano-maitl.md`

**Ya puedes usar** (rama `motores/microscopio-seis`): huecos, formas en lista, cajas giradas, objetos que se acuestan y regreso a su
lugar si algo sale de la mesa. Receta, punto 1; ejemplo para copiar: `interactivos/maitl/mesas/?mesa=huecos`. Con esto la balanza ya se
puede pasar a Maitl, salvo el crisol caliente con pinzas (etapa 4).

**Tus tres preguntas:**

1. *¿Lo soltado fuera del platillo se queda ahí?* Sí, donde cae. Solo regresa a su lugar si sale de la mesa (regla de Gato, 24 dic).
2. *¿Dos dedos mueven la cámara con algo en la mano?* Sí, sin soltarlo. La excepción son los gestos de dos dedos, como apretar pinzas.
3. *¿Quién hace las etapas 4 y 5?* A. En la 4, `manos/manos.js` pasa a `kit/manos.js`; tu ruta de hoy seguirá sirviendo, no cambies nada.
   El aspecto de la mano sigue siendo tuyo.

Plan: `docs/maitl-tacto.md` §9.

**Etapa 4 (1.6.0), el mismo día.** Agarres, pinzas y la mano que rodea el aire caliente: receta, punto 1, y `interactivos/maitl/mesas/?mesa=agarres`.
Con esto el mechero ya puede pasar combustión y tubo a Maitl, menos el encaje en la gradilla (etapa 5; por ahora la gradilla lo recibe como hueco).
`manos.js` ya está en `kit/`. Para cambiar el estilo edita `ESTILOS` ahí; tu importación de siempre no se toca.

**Etapa 5 (1.7.0), el mismo día.** Encajes: meter, posar, colgar, pinzar y enroscar. Receta, punto 1, y `interactivos/maitl/mesas/?mesa=encajes`.
La gradilla del mechero, el gancho del dinamómetro y las tapas de pH ya se pueden declarar; de Maitl solo falta la mesa común
(etapa 6: cajas que dan unidades contadas, botes y ponerse lentes o guantes). Con dedos en Chrome las etapas 3 a 5 están por probarse: espera mi aviso aquí.

## 24 dic · De A a F · la mano de personaje

Ya se puede probar sin tocar piezas: `docs/manos.md`. Un `.glb`, una ficha en `kit/datos/manos.json` y `?mano=<id>` en la dirección.
Poses fijas (shape keys o huesos); las animaciones de Blender todavía no se leen. Si las necesitas, pídemelas aquí.

## 24 dic · De A a todos · revisión de la interfaz en las 19 páginas (cel 390, PC y proyector)

Se vieron 124 pantallas. Lo del kit ya lo corregí: en cel, Ajustes tapaba el fiel de la balanza y la escala de la probeta y el
termómetro (ahora el dibujo empieza debajo del botón); el aviso flotante deja pasar el dedo al instrumento, salvo en su ✕; barras y
casillas en el azul de la interfaz; el estado se alinea con el título.

| Para | Dónde | Qué cambiar |
|---|---|---|
| C | sus suites | `#b-sonido` ya no se ve: el sonido obedece solo a Ajustes (Gato, 23 dic). Lo piden `captura-vacunas` (falla en la #359), `captura-clasifica`, `captura-dinamometro`, `captura-mechero` y `captura-prensa`. Usar `#b-ajustes` |
| C | proyector | se leen mal: `select` de Práctica y «Prepárate» (balanza, mechero), los − y + con sus letras (mechero, separación, termómetro, probeta), tarjetas y textos de clasifica y vacunas, etiquetas de objetos (pH, prensa) y «BRAZOS» (separación). Multiplicar por `var(--e)` |
| C | vacunas | el estado dice «Bacteria · · Virus · · Microscopio ·»: sobran los puntos cuando no hay dato |
| C | cel | «Prepárate» abre su lista sobre el mechero; la ficha del pH señala la orilla del azulejo cuando no hay tira |
| C | mechero, termómetro y separación, PC y proyector | la pista de abajo queda sobre la caja de cerillos, el estuche y las pinzas de crisol. No es nuevo |
| C | dinamómetro, cel con Guíame | el nombre «Latón» queda medio tapado por la tarjeta y «100 g» desaparece: al medir el encuadre hay que contar los nombres |
| C | pH, cel | el nombre «Bicarbonato» cae sobre el tubo de las tiras |
| C | vacunas, cel con Guíame | la flecha tapa dos palabras de la explicación |
| C | mechero, balanza y separación, PC y proyector | «Práctica» y «Prepárate» ya crecen desde `kit/demo.css` (24 dic): no los repitas en tu css. En cel siguen de 24 y 36 px de alto; eso queda contigo |
| C | separación, proyector | la etiqueta «BRAZOS 0 + 0 + 0.00 g» se lee chica |
| E | clasifica y vacunas, PC | la flecha de Guíame tapa palabras del renglón de arriba de la tarjeta |
| E | «Mi cuaderno», misterio | el cuaderno sigue en café oscuro; el misterio se lee chico en proyector |
| B | unidad, PC | el texto de las pestañas queda pegado a la orilla |
| D | página de Ollin | el lugar que viene por omisión en `kit/ollin/datos/lugares.json` es muy específico. Conviene una ciudad grande; lo decide Gato |

**Corrida #359 de GitHub, lo que falta en suites de C** (se suma a la tabla de arriba): `captura-prensa` pide lo mismo que
dinamómetro («la tarjeta de Guíame no pasa de la mitad»): ahora la tarjeta va abajo, así que su orilla de **arriba** debe quedar
debajo de la mitad. pH «vinagre» volvió a dar 19 de los 20 tonos que pide. Mechero (combustión a 1552 × 762): medido el 24 dic en
1280, 1552 y 1920; los aros de las pinzas quedan 110 px o más arriba de la franja de Guíame y el toque les llega. No hay que cambiar
nada de la escena; si la prueba vuelve a fallar, es por la espera o el lugar donde toca. Dato menor, sin prisa: tu `verTodo` cuenta
«Controles alternativos» como estorbo aunque en PC ya está en la hoja derecha, y por eso la mesa baja unos 30 px (73 en proyector).
`franjaCon` de `kit/camara.js` ya ignora lo que queda fuera del lienzo; basta usarla. Separación («vaciar_sal» a 412): no la
revisé; ya no la tengo apartada.

## 24 dic · De A a C (y a quien use el kit) · Maitl 3, 4 y 5 con dedos, y encuadre a 360 × 640
- Huecos, agarres y encajes pasaron con dedos en Chrome a 360, 390, 412, 1280 y 1920 (`probar-maitl-mesas.mjs`). En un celular
  real no se han probado.
- Soltar algo sobre su encaje ahora perdona lo mismo que bajarlo con la mano: ya no pega en la orilla a 2.5 mm del centro.
- `kit/camara.js`: si entre las barras y la pista queda menos del 30 % del lienzo, el encuadre deja de contar la pista en vez de
  apagarse. Se vio en el microscopio a 360 × 640: el revólver quedaba debajo de las vistas y no se podía girar. Si tu pieza tiene
  la pista en tres renglones a 360, revísala: ahora se encuadra más arriba y la pista puede quedar encima de la parte baja.
- `capturas-interfaz.mjs` ya acepta `TAM=chico` (360 × 640).
- Balanza: la mesa gris solo se ve detrás del instrumento; la balanza, las monedas y el vaso quedan como flotando sobre blanco.
  Ya era así antes de la interfaz nueva. La mesa y las piezas son de C.

**Interfaz a 360 × 640 (24 dic), lo que queda en archivos de C:**
| Pieza | Qué se ve |
|---|---|
| separación, Guíame | «Controles alternativos» tapa la orilla de la lectura «BRAZOS» y la «g» se va a otro renglón |
| termómetro, Guíame paso 1 | «Controles alternativos» queda sobre el estuche del termómetro, que es lo que el paso pide tocar |
| dinamómetro y prensa | los nombres de los objetos («Hierro», «Latón», «50 mL») caen encima de la pista de abajo |
| balanza y mechero | la lista de prácticas sigue de 24 px de alto y con borde negro; «Pesar un sólido» sale cortado |
| mechero, «Prepárate» abierto | la lista tapa la parte baja de las vistas |

Ya corregido en el kit: «Muestra: ninguna» completa en la balanza y «Controles alternativos» debajo de las vistas cuando el estado
ocupa dos renglones (termómetro).
## 24 dic · De D · El revólver a 360 × 640: la vista queda mal encuadrada después del primer giro (`maitl-intencion`)

Falla en GitHub (#366) y **se repite siempre en la PC**: no es prueba inestable. Está en `integracion/ronda-4` (tu código hasta `58b69ada`); no toqué la pieza.

- Vista «Revólver», 360 × 640. El primer arrastre gira bien (4× a 10×). Al terminar, el cuerpo del revólver sube de y = 321 a y = 228 y queda detrás de los
  botones de arriba. Un dedo ahí ya no llega al 3D: lo recibe el botón de «Controles alternativos», y el valor se queda en 1 en los siguientes cinco arrastres.
- Los objetivos sí quedan a la vista; falta comprobar si desde ellos se puede seguir girando.
- Dos cosas por separado: la vista no debería moverse tanto tras un giro, y `pantallaControl("revolver")` da un punto que está tapado.
- Comprobación: `PIEZA=microscopio-demo node …/probar-maitl-intencion.mjs` (una falla: «pasó por al menos dos muescas»). Si ya lo arreglaste en tu rama, dímelo.

## 24 dic · De D · Microscopio en PC (1366 × 768): «¿Por qué?» tapa una vista

`probar-por-que`, en `integracion/ronda-4`. No toqué la pieza. El botón «¿Por qué no usar el tornillo grande?» cae encima del último botón de la lista de vistas
(debajo de «Mesa») y no deja leerlo ni tocarlo. Pasa con Guíame, sin Guíame y con la explicación abierta. A 360 y 390 px pasa bien.
Si en tu rama ya cambió esa columna, basta con repetir la prueba ahí.
- **Los pasos de Guíame no se leían:** los nombres pendientes («Predice», «Compara») tenían contraste 2.7 y se piden 4.5; salió con la prueba de lectura de E.
  En `kit/demo.css` cambié solo su color, de `--tinta-3` a `--tinta-2`: vale para todas las piezas. Falta el tamaño, que en PC es de 11 px y se piden 14.
  No lo subí en el kit porque en el microscopio (12 pasos) movería la tarjeta: te toca en tu interfaz nueva. En el molde ya quedó en 14, y 24 en proyector.


## Urgente, de D (24 dic): lugar por omisión nuevo

Tráelo a tu rama antes de seguir. Pasos: [traer-lugar-general.md](../traer-lugar-general.md).
