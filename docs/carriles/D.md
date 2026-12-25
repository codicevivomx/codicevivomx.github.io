# Carril D

Solo el carril D edita este archivo. Índice y reglas: [../carriles.md](../carriles.md).

- **Rama:** `motores/ollin-2` (desde `origin/main` en `54804bc`, sin seguirla)
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-d` (worktree del repo principal)
- **Archivos que posee (temporal, por este encargo):** `plantilla/interactivos/kit/ollin/`. Dueño de siempre: A.
  `npm run revisar:duenos` no pidió registrar nada (TODO BIEN): no se registró.
- **Encargo actual:** «D · ollin fuerzas y óptica» (21 dic 2026): módulos de fuerzas y de óptica para Ollin, con
  diseño, pruebas y página de prueba; revisión de Amatl (rama de E). Sin conectar piezas.
- **Estado:** terminado en la rama, **sin push** (se pide permiso a Gato). PR previsto: «D · ollin fuerzas y óptica ·
  24 dic 2026».

## Lo que se hizo

| Qué | Dónde |
|---|---|
| Módulo `mecanica` 1.0.0: balanza de tres brazos, dinamómetro, prensa de jeringas | `kit/ollin/mecanica.js`, `kit/ollin/datos/mecanica.json` |
| Módulo `optica` 1.0.0: microscopio y estereoscopio | `kit/ollin/optica.js`, `kit/ollin/datos/optica.json` |
| Diseño corto con fórmulas, fuentes, cuentas a mano y «Decisiones que tomé» | [../ollin-fuerzas.md](../ollin-fuerzas.md), [../ollin-optica.md](../ollin-optica.md) |
| Pruebas en node contra casos calculados aparte | `kit-instrumentos/fuentes/probar-ollin-fuerzas.mjs`, `probar-ollin-optica.mjs` |
| Páginas de prueba con controles a la vista y su suite en Chrome | `interactivos/ollin/fuerzas.html`, `optica.html`; `probar-ollin-paginas-d.mjs` |
| Cómo se conectarán las cinco piezas (no se conectó ninguna) | [../ollin-piezas.md](../ollin-piezas.md), sección «Fuerzas y óptica» |
| Corrección de motor.md §8.5 con fecha (el microscopio sí pasa a Ollin) | [../motor.md](../motor.md) |
| Fila nueva del registro de cambios | [../ollin-cambios.md](../ollin-cambios.md) |
| Revisión de Amatl | [../revision-amatl-por-D.md](../revision-amatl-por-D.md) |

**Lo que no cambió:** `nucleo.js`, `termico.js`, la API 1.0 y la huella del térmico (`25d8ee2e2cbb0857`).

## Archivos de otros dueños que toqué (avisos)

- **`kit/ollin/datos/calibracion.json` (A):** sección nueva `mecanica` y tres notas. Todo de prueba, «calibrar». La
  versión de la calibración no se movió. Como mechero, separación y termómetro empaquetan ese archivo, `npm run armar`
  regeneró sus tres `armado/`: van en el commit. Su comportamiento no cambia (el térmico no lee esa sección).
- **`kit-instrumentos/fuentes/suites-cambiadas.mjs` (A):** una constante `OLLIN_D` con las tres suites nuevas, que se
  suman cuando cambia algo de Ollin y en `--todas`.
- **`interactivos/ollin/ollin.css` (A):** reglas nuevas al final para los controles de las dos páginas; no se cambió
  ninguna de las que había.
- **`docs/motor.md` (A):** cuatro lugares que decían que el microscopio y el estereoscopio «se quedan como están»,
  corregidos con fecha (lo pidió el coordinador).
- **`docs/carriles.md`:** fila del carril D (se abre el carril).

## Revisiones corridas (21 dic 2026)

`probar-ollin.mjs`, `probar-ollin-fuerzas.mjs`, `probar-ollin-optica.mjs`: TODO BIEN. `probar-ollin-paginas-d.mjs` (con
turno, 0.5 min): TODO BIEN a 360, 390 y 412 px. `npm run armar:revisar`, `revisar:duenos`, `revisar:sonido`,
`revisar:ajustes`, `tipos` y `lint`: en verde.

**22 dic 2026, tras el push de `1b1fe567` y con los cambios de fuentes y recuadros de prueba** (todo lo de Chrome por
`turno.mjs`, carril D): `armar` y `armar:revisar` al día (ningún armado cambió), `tipos`, `lint` y las tres suites de node en
verde. `probar-ollin-paginas-d.mjs` TODO BIEN (comprueba los recuadros «de prueba» a la vista: 3 en fuerzas, 1 en óptica).
`probar-ollin-pagina.mjs` TODO BIEN, huella en Chrome `25d8ee2e2cbb0857` (igual que en node).
`probar-referencias-calor.mjs` TODO BIEN (43 bien, 0 mal, 20 pendientes). Termómetro: 97 ok, 0 fallas.

**Mechero y separación: fallas inestables, no una corrida completa en verde.**

| Corrida | Mechero | Separación |
|---|---|---|
| 1 · suite completa (puertos 8003 y 8023, libres) | 342 ok, 8 fallas (39.3 min) | 102 ok, 12 fallas (30.8 min) |
| 2 · solo los grupos que fallaron (puerto 8054) | 126 ok, 0 fallas (`guia`, `manos`, `sonda`, `guia2`) | 70 ok, 2 fallas (`guia`, `errores`, `realismo`): otras, el paso de esperar «enfriar» a 412 px traía flecha |
| 3 · `SOLO=guia ANCHO=412` | — | 10 ok, 0 fallas |

Cada revisión que falló pasó en una corrida posterior sin cambiar código, y las fallas de la 1 y la 2 de separación no
son las mismas: son de tiempo (en la 1 la mano dio 17–21 cuadros por segundo). Lo único que esta rama cambia en esas
piezas es la sección de datos `mecanica` dentro del `calibracion.json` que empaqueta su armado. **No comprobado:** que
fallen igual en `main` (no se corrió la base). Las dos suites completas rebasan los 30 min de tanda: conviene partirlas
con `SOLO`.

**No se corrió:** nada en cel real ni en Firefox o Safari (lección 4). Ninguna medida de rendimiento de estas corridas
vale como medida.

## Pedidos

- **A A (dueño del motor):**
  1. Revisar y adoptar los dos módulos, y decir si la calibración de mecánica se queda en `calibracion.json`.
  2. Mechero y separación dieron fallas inestables (tabla de arriba): decidir si se corren contra `main` antes de
     fusionar. El resto ya corrió en verde.
  3. Actualizar en `motor.md` la tabla de §2 (dice que `mecanica.js` y `optica.js` vendrán «después») y §8.2: el calor
     del freno no entra al libro de energía y no hay Verlet (la solución del oscilador es exacta).
  4. `fluidos.js`: cuando nazca, la prensa se muda allá (las acciones no cambian de nombre) y gana ρ g h.
- **A C (dueño de las piezas y sus fichas):**
  1. Aperturas y distancias de trabajo de los objetivos reales del microscopio y del estereoscopio en sus fichas:
     hoy no están y el módulo no arma sin ellas.
  2. Medir MEC1 y MEC2 (motor.md §10): resorte y freno del dinamómetro; sensibilidad, periodo y freno de la balanza;
     brazo del platillo.
  3. Conectar las cinco piezas cuando A lo apruebe; el cómo está en `ollin-piezas.md`.
- **A E:** los hallazgos de `revision-amatl-por-D.md`; el 1 (comparación tardía) afecta a cualquier pieza con Ollin.
  Quien fusione segundo corre `npm run armar` después de traer `main`.
- **A E · formato de las causas (22 dic 2026; diseño en `ollin-materia.md`, parte D).** Propuesta para que la aceptes
  o la cambies antes de que Tlamatini dependa de ella. Ollin entrega solo datos; los textos son tuyos.
  `M.porque(evento, id)` (o `M.porque(e)` con lo que da `M.cuando`) regresa `null` si no hay causa declarada, o:
  - `evento`, `id`, `paso`, `t_s`: cuál fue y cuándo.
  - `causa`: clave fija de una lista cerrada por evento (p. ej. `disuelto_llega_al_maximo`). **¿Te sirve como llave de tus textos?**
  - `datos`: números de ESE paso, con la unidad en el nombre (`disuelto_g`, `maximo_g`, `temperatura_C`, `agua_g`).
    Cuando hablan de una sustancia, viene aparte como `sustancia: "sal"` (así los nombres no cambian con el azúcar).
  - **Ya existe en la rama `motores/ollin-materia`** para `se_satura`, `cristaliza`, `hierve`, `derrame`, `turbio` y
    `se_aclara`; se ve en `plantilla/interactivos/ollin/materia.html`. Ojo: cuando la sal en grano «ya no se disuelve»,
    el evento que sale del térmico es `cristaliza` (98 % del máximo con sólido de sobra), no `se_satura`.
  - `regla`: la condición que se cumplió, escrita con los nombres de `datos`. Texto fijo por causa.
  - `que_lo_cambiaria`: lista de `{ que, hacia: "mas" | "menos", hasta }`; `hasta` es el valor al que habría que llegar,
    o `null` si no hay número con respaldo.
  Preguntas: (1) ¿necesitas las causas después de recargar la página? Hoy no se guardan. (2) ¿Prefieres `datos` plano o
  con `{ valor, unidad }`? (3) ¿Te hace falta la causa de algo que no es evento (p. ej. «por qué no hierve todavía»)?
- **A Gato:** de los tres «verificar» de óptica (iris, aceite del condensador, 100× sin aceite), el del condensador
  quedó resuelto y los otros dos en parte, con Evident/Olympus, Leica y el primer de Florida State
  (`ollin-optica.md` §2). Sigue sin fuente el «70–80 %» del iris: lo abierto dice «≈ 70 %» en un ejemplo y «60 a 90 %
  del disco de luz». No se le presenta al alumno como dato.

## Revisión de E a esta rama (`docs/revision-ollin2-por-E.md`, en `motores/amatl`) · 22 dic 2026

E revisó `1b1fe567` leyendo, sin correr. Ocho hallazgos; no halló errores en las fórmulas. Qué hice con cada uno:

| # | Qué dice | Qué se hizo |
|---|---|---|
| 1 | «En cero» pide 0.03 g y la ficha de la balanza 0.05 g; con pasos de 0.1 g hay masas que nunca darían «en cero» | **Pendiente, tiene razón** (la cuenta es correcta: la mejor posición puede quedar a 0.05 g). No se cambió esta noche: mover `en_cero_g` rehace tres armados ajenos y hay que probar cada muestra con los pasos reales. Hacerlo antes de conectar la balanza |
| 2 | Girar el revólver baja la platina de golpe | Pendiente de decisión de A/C: que el objetivo no entre, o declararlo en `limites` |
| 3 | Con carga alta tardan 6–8 s en aquietarse | Pendiente de las mediciones MEC1 y MEC2 (medir también con carga alta) |
| 4 | La calibración de mecánica viaja en mechero, separación y termómetro | Pendiente de A (ya estaba en mi pedido 1): pasarla a un archivo propio quita los tres armados de esta rama |
| 5 | El documento decía «más aumento, más oscuro» y de 4× a 10× la luz es igual | **Corregido** en `ollin-optica.md` §1 |
| 6 | El aceite cuenta aunque la gota no toque el objetivo | Pendiente (limpieza); fuera de foco casi no se nota |
| 7 | El error «se declara antes del primer paso» sale al declarar dos veces la misma ficha | Pendiente (mejorar el mensaje) |
| 8 | `M.estado()` recalcula la vista 8 veces | Sin cambio, como propone E |

## Decisiones que tomé (noche del 22 dic 2026)

1. **Mechero y separación se dieron por «verdes por partes»** para el push: no hubo una corrida completa sin fallas, pero
   cada revisión que falló pasó después sin cambiar código. Si se prefiere una corrida completa en verde o contra `main`,
   está pendiente.
2. **Las 8 imágenes de `docs/pulido/` que reescribió la suite de mechero** entraron por error en el commit `590bbd8b`
   (`git add -A`) y se devolvieron en `b33617dc`, sin forzar el push. El resultado neto en esos archivos es cero.
3. **No apliqué los hallazgos 1–4 y 6–7 de E**: cambian comportamiento o calibración y nadie los ha decidido. Solo el 5,
   que es una frase del documento.
4. **La revisión de Amatl se hizo sobre el commit `708a0f40`**, no sobre la carpeta de E, que seguía cambiando.

## Encargo del 22 dic 2026 (noche) · pruebas en GitHub · rama `motores/pruebas-en-github`

**Hecho**
- `.github/workflows/revisar.yml`: las suites corren en matriz, un trabajo por suite (mechero y separación en 2 tandas,
  microscopio en sus 4), con `fail-fast` apagado. Corrida completa medida: **25 min** (#227, 28 suites).
- `suites-cambiadas.mjs` cuenta bien y mal de cada suite y deja el nombre de cada falla; `resumen-github.mjs` escribe la
  tabla en la página de la corrida y dice qué se queda en la PC.
- `fallas-conocidas.json` (vacía): una falla que no esté ahí, o vencida, pone todo en rojo.
- `npm run github` (y `-- <rama>`, `-- --detalle <trabajo>`): resultado del último push, sin claves.
- `docs/lecciones.md`, regla 16.

**Lo que encontré** (corridas #225 y #227, las dos con el código de main)
- **Fijas** (fallan igual en las dos y en la PC): `probar-navegacion.mjs` (1: el pellizco no acerca) y
  `probar-agarre.mjs` (6: raspar a 15 px, cerillo a la boca, alambre, doble toque). Causa: pendiente, ver abajo.
- **Cambian de una corrida a otra** (inestables): Guíame atorado en un paso en mechero y separación, «doble toque vuelve
  a la vista completa» en `probar-camara`, «el mundo cambió con el lugar» en `probar-ollin-pagina`, y sueltas en
  balanza, dinamómetro, prensa, probeta y pH. La #223 de main solo vio dos porque solo corrió las suites de lo que cambió.
- La máquina de GitHub **no es mucho más lenta** que la PC en el pulso (27–38 ms contra 20 ms la cuenta fija); dibuja a
  66 cuadros por segundo con la página vacía contra 202 en la PC.

**Decisiones que tomé**
1. Push a una rama que no es main: corre las suites de **todo lo que la rama cambió contra main**, no solo las del último
   push. Así un push posterior no «olvida» una falla anterior. Un PR a main y un cambio al propio flujo corren todas.
2. Una falla cuyo nombre dice «cuadros por segundo», «cps» o «fps» **no pone en rojo en GitHub**: sale en amarillo como
   «medida de rendimiento: solo vale en la PC». No se oculta.
3. Las suites que no estaban en `suites-cambiadas.mjs` (maitl, tlahcuilo, sonido, blindaje, perfiles, mono, cerca…)
   siguen fuera: no las agregué.
4. No puse reintentos: taparían la inestabilidad.

**Censo de fallas en GitHub** (3 corridas completas del mismo código de main: #225, #227 y #231)

| suite | corridas en rojo | fijas (3 de 3) | intermitentes |
|---|---|---|---|
| `probar-agarre` | 3 de 3 | las 6: raspar a 15 px, cerillo a la boca, alambre, doble toque | — |
| `probar-navegacion` | 3 de 3 | el pellizco sobre la balanza no acerca (38 → 38 %) | — |
| `captura-prensa` | 3 de 3 | 360 px: la tarjeta de Guíame pasa de la mitad del lienzo | manguera doblada (2), pesa que brinca (1) |
| `captura-separacion` tanda 1 | 3 de 3 | la cámara se mueve sola en un paso («hervir»: 0.30 m, 1 viaje) | Guíame atorado en un paso (2), con todo lo que arrastra |
| `captura-mechero` tandas 1 y 2 | 3 de 3 | — | Guíame atorado (2), tubo (2), mano que demuestra (1), cono azul (1) |
| `captura-balanza` | 3 de 3 | — | cuatro distintas, una por corrida (una vez se cayó sin decir qué) |
| `captura-probeta` | 2 de 3 | — | campo de escribir (1), retos «justo_37» y «piedra» (1) |
| `probar-camara`, `probar-ollin-pagina`, `captura-ph`, `captura-dinamometro` | 1 de 3 cada una | — | doble toque; «el mundo cambió con el lugar»; Guíame a 360; disco moviéndose |
| las otras 13 | 0 de 3 | — | — |

Lectura mía: las fijas son de la prueba o del producto y se pueden atacar una por una; las intermitentes son la misma
familia que ya salía a ratos en la PC (Guíame que se atora, gestos con tiempo justo). Mientras existan, GitHub no puede
ser el juez: saldría rojo casi siempre.

**23 dic · lista de conocidas y arranque de Chrome**
- `fallas-conocidas.json`: 9 fijas y 53 intermitentes, con frecuencia, dueño y límite 10 ene 2027. Corrida #235: 42
  conocidas en amarillo y 3 nuevas en rojo, que eran:
  1. **pH, falla del producto que llegó con main** (dueño C): `11cbaec7` cambió `datos-instrumentos/sustancias.json` y
     la copia de separación, pero no `interactivos/ph/sustancias.json`. Anotada como fija.
  2. **Chrome tardó más de 10 s en abrir** y la suite se cayó sin decir qué falló (`probador.mjs:30`, «ws» sin
     definir). Es la causa común de «la suite terminó con 1 sin decir qué falló», que en esa corrida salió en cuatro
     trabajos. El probador y las suites de captura ahora esperan hasta 60 s y, si no abre, lo dicen. No cambia ningún
     tope de ninguna prueba: es la espera del arranque.
  3. **Intermitente nueva del mechero** («combustion: Guíame completa con toques reales», 360 px). Anotada, 1 de 5.
- **La PC no puede correr suites ahora:** quedan 12.4 GB libres en C: y `chrome-temporal.mjs` pide 20. Mis carpetas
  ocupan 0.7 GB; no borré nada. Lo que sigue lo verifico en GitHub.

**23 dic · disco lleno (urgente del coordinador)**
- Borré de `%TEMP%` 126 carpetas `cdp-*` y `scoped_dir*` de más de 30 min que ningún proceso usaba: de 12.4 a 16.1 GB
  libres. Nada más.
- **Por qué quedaron** (lo que se ve en el código; las carpetas ya no están para comprobar cada caso):
  `chrome-temporal.mjs` solo limpiaba `cdp-*` y solo de más de 2 h; los `scoped_dir*` (los deja Chrome cuando se le
  mata de golpe, y aquí siempre se le mata con `taskkill /F`) no los limpiaba nadie; y si el borrado al salir fallaba,
  no avisaba (en el guardián, en silencio; en la salida normal, una excepción dejaba sin borrar los demás perfiles).
- **Corregido** (`chrome-temporal.mjs`, de A; autorizado en el mismo mensaje): al abrir Chrome borra los `cdp-*` de más
  de 30 min que ningún Chrome vivo tenga abiertos y los `scoped_dir<pid>_*` de más de 30 min cuyo proceso ya no existe;
  avisa con nombre lo que no pueda borrar; el borrado al salir ya no se interrumpe. El mínimo sigue en 20 GB.
  Si no puede preguntar qué Chrome está vivo, se queda con la regla de 2 h.

## Encargo del 23 dic 2026 · fallas fijas · rama `motores/fallas-fijas`

| Falla | De quién era | Qué hice | Evidencia |
|---|---|---|---|
| Pellizco sobre la balanza | producto (`kit/camara.js`) | dos dedos sobre una pieza que aún no arrastra son de la cámara; `dosDedosDePieza` para pinzas y cono de papel | PC: 38 → 143 %, `probar-navegacion` TODO BIEN |
| Cerillo | prueba | sacar y luego raspar (cambio del 16 dic) | PC: los tres pasos del cerillo pasan |
| Alambre desde 15 px | prueba | se baja desde la nuez, del lado contrario a la flama (técnica segura del 16 dic, `alambreSobreFlama`) | la página contesta «El alambre se baja desde la pinza del soporte…»; `captura-mechero` ya usaba `nuez()` |
| Tarjeta de la prensa a 360 px | producto (CSS) | 13 px menos de aire en la tarjeta; la letra igual (el primer intento no cambió nada: en cel el kit ya daba esos valores) | sobraban 7 px (407 contra 400) |
| «La cámara se mueve sola en hervir» | prueba | es el encuadre del paso siguiente: hervir se cumple solo (tiempo × 30) dentro de los 5 s | `VISTA_PASO`; la suite lo anota aparte en `avanzaron` |
| Guíame atorado (mechero, balanza, pH) | prueba | causa común: la tarjeta terminada se cierra a los `AVISO_MS` y la prueba la leía tarde | #238: «completa» falla con `activa:false, paso:0` y «pasos contados» pasa |
| Guíame atorado (separación, «boca») | prueba | el cerillo de 8 s se apagaba en la máquina lenta: se saca otro | #235: `cerillo: guardado` en el paso «boca» |

## Decisiones que tomé (23 dic 2026)
- **No medí «10 corridas antes y después» del Guíame:** la PC quedó ocupada (`pc-ocupada.txt`, 00:34) y diez corridas son una ronda larga. El «antes» son las corridas de GitHub #225–#238 (3 de 4); el «después» sale de las corridas de esta rama. Queda para modo noche.
- **No revisé el pellizco en las demás piezas con Chrome:** dejé la sonda `sonda-pellizco-d.mjs` sin confirmar, lista para correr. Por lectura: solo separación pregunta `CAM.pasando()`; las demás páginas podrían volver a tomar la pieza con el primer dedo reenviado.
- **Doble toque en la nuez (agarre, corridas #247 y #248):** no era el producto ni la altura del alambre (falló igual a 0 y a 57 mm). El kit pide el segundo toque a menos de 380 ms del primero y, en la máquina lenta de GitHub, las esperas de la prueba (50 y 120 ms más las órdenes) no cabían. La prueba toca ahora con 20 y 40 ms. Era también la intermitente «otro doble toque suelta la selección».
- **pH y el tubo del mechero («t_inclinar») no los toqué:** no tengo evidencia de su causa; siguen en la lista o saldrán como inestables.
- **Ficha del microscopio en Ollin:** la usa la prueba de node (`probar-ollin-optica`), que exige `verificar: true` en lo del Nikon E100. La página de prueba de óptica conserva sus valores de prueba.

## Pellizco en las demás piezas (sonda en la PC, 23 dic 04:23)
Sonda `sonda-pellizco-d.mjs` (PC, 390 × 844, 23 dic 04:23): pellizco de 40 a 200 px centrado en una pieza que se agarra.
- **Bien (la cámara se acerca y el estado no cambia):** balanza, dinamómetro, estereoscopio, prensa, termómetro y microscopio.
- **Mechero:** el kit reconoce el pellizco (`pellizcos` 0 → 1) pero la cámara no se mueve. Falta en su `pointerdown` la línea `if (CAM?.pasando()) return;` (la que ya tiene separación).
- **pH:** la cámara se acerca, pero además sale el gotero del vinagre (`gotero_fuera: nada → vinagre`): el primer dedo actúa sobre la pieza.
- **Probeta:** la cámara no se mueve y se prende «ver de cerca» (`de_cerca: false → true`).
- **Separación:** bien; solo aparece el campo `revolviendo` en el estado.

## Corrida #250 de `motores/fallas-fijas`: dos fallas que la repetición no absorbió
- `captura-separacion` tanda 2 («11 · pesar la cápsula caliente») y `captura-termometro` («error orilla: rueda y cae») fallaron **las dos veces** en la #250 y habían pasado en la #245 y la #247 con el mismo producto. La repetición corre en la misma máquina: si esa máquina va lenta, falla igual las dos veces. **Queda para decidir:** repetir en otra máquina (otro trabajo) o anotarlas como intermitentes.
- `probar-agarre`: el doble toque en la nuez salió «inestable» otra vez en la #250 (falló y pasó al repetir) aun con esperas de 20 y 40 ms. En la PC pasa 16 de 16. La causa de los 380 ms explica parte, no todo.
- **Guíame después del arreglo (en lugar de las 10 corridas en la PC):** mechero y balanza, sin atorarse en #245, #247, #248 y #250 (antes 3 de 4 atoradas); separación, una vez inestable en «agua» (#245); pH, una vez inestable en la #250 con otra causa (`leer_tarde: 1`).
- **Corrida #257:** separación tanda 2 y termómetro pasaron (lo de la #250 no se repitió), pero el doble toque de agarre falló otra vez las dos veces. Tercera falla: lo anoté en `fallas-conocidas.json` como intermitente de D (4 de 5 corridas), sin darlo por arreglado.

## Integración · ronda 1 · rama `integracion/ronda-1` (24 dic 2026)

Desde `motores/fallas-fijas`, un commit de mezcla por rama: `motores/maitl-2`, `motores/amatl`, `motores/tlahcuilo-retoques`,
`piezas/separacion-niveles` (trae mechero-niveles).

- **Choques.** `docs/carriles/A.md`, `C.md` y `metodo-piezas.md`: se conserva lo de ambos lados. `armado/`: no se resolvió a mano,
  se rehízo con `npm run armar`. `captura-mechero.mjs` (alambre al rojo): quedan las tres condiciones de ambos lados y la foto
  `alambre-al-rojo`, que el choque dejaba comentada. `suites-cambiadas.mjs` mezcló limpio.
- **Pellizco en mechero, pH y probeta** (permiso del coordinador). Causa: cuando el kit ya había tomado la pieza con el primer
  dedo, le reenviaba ese dedo a la cámara sin la marca `pasando()` y dejaba pasar el segundo tal cual, así que la página volvía
  a tomar la pieza y apagaba la cámara. Ahora `kit/camara.js` reenvía los dos dedos con la marca; mechero, pH y probeta no
  toman piezas mientras `CAM.pasando()`, y en pH y probeta un gesto cancelado ya no cuenta como toque.
  Sonda en la PC (`sonda-pellizco-d.mjs`, 14:41): bien en las diez páginas.
- **Temblor del aire apagado en ligera** (orden del coordinador): `mechero.js`, `TEMBLOR.activo` solo en alta.
  `captura-mechero.mjs` ahora espera temblor solo en alta; es el cambio aprobado que justifica tocar esa comprobación.
- `capturas-niveles-d.mjs`: cada pieza con niveles (mechero, microscopio, separación) en ligera, alta y deluxe, lado a lado.
- **Corrida #279 (1d3a19d): BIEN, sin fallas nuevas respecto de main.** 29 suites, 2632 bien, 0 mal, 45 min. Inestables (fallaron a
  la primera y pasaron al repetir en la misma máquina; se anotan como intermitentes de máquina, una aparición cada una):
  `captura-demo` tanda 1 «Guíame en el ocular: sale y avisa "Cambia la laminilla"» y «"Poner laminilla" saca del ocular con aviso y
  regresa solo»; `probar-ollin-paginas-d` «se detiene solo en la raya»; `captura-separacion` tanda 2 «agua de más: inclinar la
  probeta sobre la tarja la deja en 50 mL» (quedó en 48.4). No entran a `fallas-conocidas.json` con una sola aparición.
## Encargo del 22 dic 2026 (rama `motores/ollin-3`, desde `main` d41f0b32)

### 1. Hallazgo 1 de E: corregido

`en_cero_g` pasa de 0.03 a **0.055 g** (`calibracion.json`): la media raya que pide `balanza.json` (0.05 g) más 0.005 g
de holgura para el redondeo. `probar-ollin-fuerzas.mjs` gana una revisión que lee las muestras de `balanza.json` y
comprueba que cada una, y los peores casos a media raya (0.05, 3.95, 10.35, 99.95 y 609.95 g), da «en cero» en su décima
más cercana y no a 0.2 g. Con el valor anterior esa revisión falla (comprobado). Rehace los armados de mechero,
separación y termómetro (solo datos). Diseño: `ollin-fuerzas.md` §5 y decisión 9.

### Los demás hallazgos de E: propuesta con ventaja y costo (sin aplicar)

| # | Propuesta | Ventaja | Costo | Recomiendo |
|---|---|---|---|---|
| 2 | Si la platina está más arriba de lo que admite el objetivo nuevo, el revólver **no entra**: se queda el objetivo anterior y sale un evento (`no_entra`) | Es lo que pasa en uno real; el tornillo de la pieza nunca queda desfasado de `platina_um`; el alumno aprende a bajar la platina antes de girar | Cambia lo que hace `M.optico` (óptica 1.1.0, evento nuevo: la API crece, no se rompe); ~20 líneas y 2 casos de la suite; la página de prueba muestra el aviso | **Sí, antes de conectar el microscopio** |
| 3 | No tocar el freno hoy. Al medir MEC1 y MEC2, medir también con carga alta y entonces poner un tope de tiempo en la suite | No se inventa un número: un tope puesto hoy sería un dato sin fuente | Cero ahora. El alumno espera hasta ≈ 8 s con 610 g mientras no se calibre (cuenta de E, sin medir) | **Esperar a la medición.** Si se quiere algo ya: avisar «el brazo todavía se mueve» en la pieza, sin tocar el motor |
| 4 | Pasar la sección `mecanica` a `kit/ollin/datos/calibracion-mecanica.json`; quien use mecánica la suma al crear la mesa | Mechero, separación y termómetro dejan de cargar datos que no usan y sus armados ya no cambian cuando cambia la mecánica (hoy cambiaron otra vez) | ~10 líneas en las 2 páginas y 2 suites de D, y rehacer 3 armados una última vez. El archivo es de A: necesita su visto bueno | **Sí**, junto con el siguiente cambio de calibración |
| 6 | El aceite solo cuenta si la gota toca el objetivo (distancia libre < `gota_um`) | Lejos del foco el 100× ya no presume apertura 1.25 | 3 líneas y 1 caso de suite; cambia números que casi no se ven (fuera de foco). Óptica 1.0.1 | **Sí**, barato |
| 7 | El error de declarar dos veces dice «se declara completo en la primera llamada» y compara los datos por valor | La pieza que arme su ficha en dos partes entiende qué hizo mal | ~6 líneas en cada módulo y 2 casos de suite | **Sí**, junto con el 2 |
| 8 | Nada | — | Si un cel lento lo resiente, una sola vista por paso (~10 líneas) | **No hacer** hasta medirlo |

### 3. Plan de conexión (sin conectar nada)

[ollin-plan-balanza-microscopio.md](../ollin-plan-balanza-microscopio.md): qué hace hoy cada pieza, decisiones que
necesitan visto bueno (B1–B5 y M1–M7), pasos y riesgos. Enlazado desde `ollin-piezas.md`.

### 2. Suites de mechero y separación: solo diagnóstico, sin cambios

Las fallas son de tiempo real (esperas fijas y gestos con reloj) y aparecen tarde en corridas largas con un solo Chrome;
en corridas cortas con Chrome nuevo no salen. Es hipótesis: no está comprobada. Plan pendiente de visto bueno porque
toca suites de C y `suites-cambiadas.mjs` de A.

### Revisiones corridas en `motores/ollin-3` (22 dic 2026)

- Sin Chrome: `probar-ollin`, `probar-ollin-fuerzas`, `probar-ollin-optica`, `probar-referencias-calor`: TODO BIEN;
  `armar:revisar`, `tipos`, `lint` y `revisar:duenos`: sin fallas.
- Por turno: `probar-ollin-paginas-d` y `probar-ollin-pagina`: TODO BIEN (0.6 min).
- **Sin correr tras el armado nuevo:** termómetro, mechero y separación (el cambio en sus armados es solo el dato
  `en_cero_g`, que ninguna de las tres lee).

### Decisiones que tomé

- Holgura de 0.055 g y no 0.05 g: con 0.05 exacto el redondeo de coma flotante deja fuera casos a media raya.
- El plan va en archivo aparte y no dentro de `ollin-piezas.md`, que ya es largo.
- No apliqué ningún otro hallazgo de E: se pidió solo proponerlos.
- No toqué las suites de C sin visto bueno.

## Encargo del 22 dic 2026, segunda parte (coordinador): cerrar `motores/ollin-3`

### Hallazgos de E aplicados: 2, 4, 6 y 7 (el 3 y el 8 esperan)

- **2 · revólver:** si la platina está más arriba de lo que admite el objetivo pedido, no entra: se queda el anterior, la
  platina no se mueve y sale `no_entra`. Si la llamada trae objetivo y platina, cuenta la platina nueva. Óptica 1.1.0.
- **4 · calibración aparte:** la sección `mecanica` sale de `calibracion.json` (de A) a
  `kit/ollin/datos/calibracion-mecanica.json`. Los armados de mechero, separación y termómetro bajan ≈ 1.5 KB cada uno.
- **6 · aceite:** solo cuenta si la gota toca el objetivo de inmersión.
- **7 · ficha:** se compara por valor y el error dice «se declara completo en la primera llamada».

### Decisiones de conexión aplicadas al módulo (sin conectar nada)

- **B1:** brazo de 0.075 m como supuesto; inercia y freno ×1.5 para conservar el periodo (0.8 s) y el freno (0.25 del
  crítico) del brazo vacío. Con carga alta el fiel tarda más que antes (≈ 10 s con 610 g, cuenta): es el hallazgo 3.
- **B3:** `golpe_grados_s` y `temblor_g` en `M.balanza` (mecánica 1.1.0).
- **B2:** hay referencia pública: fichas de Adam Equipment TBB (3 s) y Velab VE-2610 (2 s), abiertas por D; no dicen la
  carga. El módulo daría ≈ 10 s con 610 g: no cuadra. No cambié nada (el hallazgo 3 espera); detalle en el plan, §0.
- El resto (B4, M2, M4, M5, M6) quedó anotado en `ollin-plan-balanza-microscopio.md` §0.

## Encargo del 22 dic 2026, parte 2: materia y causas (rama `motores/ollin-materia`, desde `motores/ollin-3` a23471c1)

Diseño con riesgos y decisiones pedidas: `docs/ollin-materia.md`. Ninguna pieza usa nada de esto.

### Lo que hay

- **Causas (D del encargo):** `M.porque(evento, id)` en el núcleo. Con causa: `se_satura`, `cristaliza`, `hierve`,
  `se_apaga`, `llamarada` (térmico), `derrame`, `turbio`, `se_aclara` (materia), `tope` y `se_aquieta` de la balanza
  (mecánica). Faltan: cambio de tipo de flama, `peligro_rojo`, `se_mueve`, `casi_seco` y `se_seca`.
- **Materia (B):** `kit/ollin/materia.js` 0.1.0 con oleaje que se calma, remolino, derrame asentado en los libros del
  térmico, arena en suspensión por tamaño y pila con ángulo de reposo. Faltan chorro, goteo, salpicadura, espátula y
  charco con área.
- **Materiales (C):** `kit/ollin/datos/materia.json`, 9 materiales; 19 datos con fuente y 6 en «verificar».
- **Prototipo (E):** `interactivos/ollin/materia.html`.
- **Una sola cuenta (A):** el derrame ya vive en el libro del térmico y la masa cuadra. La fachada de `mezcla.js`
  **no está hecha**: espera a que el coordinador revise el diseño (toca un archivo del kit que usan tres piezas).

### Revisiones corridas (22 dic 2026)

| Revisión | Resultado |
|---|---|
| `probar-ollin-materia.mjs` (node; cuentas a mano, conservación, determinismo, causas) | TODO BIEN |
| `probar-ollin`, `probar-ollin-fuerzas`, `probar-ollin-optica`, `probar-referencias-calor` | TODO BIEN; huella del térmico `25d8ee2e2cbb0857`, sin cambio |
| `npm run tipos`, `lint`, `armar`, `armar:revisar`, `revisar:duenos` | sin fallas |
| `probar-ollin-paginas-d.mjs` (Chrome; ahora con la página de materia, CPU ×6 y «reducir movimiento») | **pendiente: formada en turno** |
| Suites de piezas en Chrome con el núcleo nuevo en sus armados | **sin correr** |

### Decisiones que tomé

- `materia` corre antes que el térmico (así ordena el núcleo a los módulos que no conoce) y no declara `requiere`.
- Los datos de la causa no llevan la sustancia en el nombre (`disuelto_g` + `sustancia`), distinto del ejemplo del encargo.
- «Ya no se disuelve» con sal en grano es el evento `cristaliza` del térmico, no `se_satura`: no cambié el térmico, le
  puse causa a los dos.
- Un campo de estado más en materia (`mat_derrame_cresta`) para que la causa del derrame tenga la altura real de la ola.
- Las fuentes de `materia.json` las abrió un agente de búsqueda; yo no las reabrí. Las dos fichas de B2 sí las abrí.
- La página agita el térmico desde el remolino con `M.agitar` (pegamento en la página, no en el módulo).
- B2 quedó anotado en esta rama, no en `motores/ollin-3` (ya subida).
- Para correr las tandas de mechero y separación sin estorbar esta rama usé una copia de trabajo aparte,
  `C:\Users\Gato\Documents\biblioteca-d-ollin3` (fuera de mi carpeta). Se retira al terminar las tandas.
- No hice la fachada de `mezcla.js`, ni chorro, goteo, salpicadura y espátula.

## Modo noche del 23 dic 2026 · una sola contabilidad de líquidos (`motores/ollin-materia`)
- **Hecho:** `M.pasar` y `M.levantar` en `materia.js`; fachada `mundo` en `kit/mezcla.js`; 16 comprobaciones nuevas en `probar-ollin-materia.mjs`. Detalle en `docs/ollin-materia.md`, parte A, «Hecho».
- **Decidí:** lo que se saca viaja por un recipiente `transito` (lo no entregado queda visible ahí, no se borra); `calentar` y `evaporar` de la fachada no hacen nada y se cuentan; la densidad la da quien conecta (por omisión 1 g/mL, como la cuenta vieja).
- **El mono encontró un error mío:** `pasar` tomaba la temperatura del campo, que va un paso atrás; con varias órdenes en un paso quedaba energía sin masa y el térmico mandaba todo a cuarentena. Ahora la saca de la energía del contenido, como `verter`.
- **Toqué `kit/mezcla.js`** (lo usan pH y separación): sin `mundo` no cambia nada; el armado de separación se rehízo por regla. No toqué `separacion.js`.
- **No comprobé:** la fachada dentro de una página (no hay ninguna conectada) ni las suites de Chrome de pH y separación con el `mezcla.js` nuevo; las corre GitHub al subir.
- **Corrida #282 (112ada8, con el arreglo del pellizco): ROJA solo por `separacion-1`.** El Guíame de separación se quedó en un
  paso las dos veces (en «gas» con la llave ya a 90° y 22 s de gas suelto; al repetir, en «sal» y «masa2»). No es la mezcla:
  la #279 pasó y la #283 de `integracion/ronda-2` (mismo código y más) falló igual a la primera y pasó al repetir. Queda en
  `fallas-conocidas.json` como intermitente (3 de 5, dueño C): «Guíame completo con el archivo de datos», «Guíame: paso «» y
  «la cámara se queda quieta sin tocar nada en cada paso». En `motores/fallas-fijas` las di por arregladas: no lo están en GitHub.
  En la PC: `probar-agarre` TODO BIEN (16 de 16, 15:25) con el arreglo del kit.

## Integración · ronda 2 · rama `integracion/ronda-2` (25 dic 2026)

Desde `integracion/ronda-1`, un commit de mezcla por rama: `motores/microscopio-unidad`, `unidades/lo-vivo-de-cerca`,
`motores/ollin-3`, `motores/ollin-materia`.

- **Choques.** `microscopio-demo/index.html`: quedan las dos reglas de estilo (el margen del selector de nivel y `body.incognita`).
  `suites-cambiadas.mjs`: queda el flujo nuevo (trabajos, tandas del microscopio, repetición) y `probar-ollin-materia.mjs` entra
  a las suites de D y al trabajo `ollin-node`. `captura-mechero.mjs`: queda el lado de la ronda 1 (ya contenía al de Ollin, con la
  foto `alambre-al-rojo` fuera del comentario). `docs/carriles/A.md`, `C.md`, `D.md`: ambos lados. `armado/`: `npm run armar`.
  `unidades/lo-vivo-de-cerca` mezcló limpio.
- **Corrida #283 (0de10bc): BIEN, sin fallas nuevas respecto de main.** 30 suites, 2758 bien, 0 mal, 54 min. Inestables (pasaron al
  repetir): `captura-demo` (selector en el ocular, foto real mejilla 40×, clic del interruptor, señalar hoja 40×), `captura-mechero`
  tanda 1 (cámara quieta en «gas»), `captura-ph` (chorro; Guíame 360), `captura-probeta` (Guíame 390) y `captura-separacion` tanda 1.
## Semáforo de dos carriles · `turno.mjs` (24 dic 2026, urgente del coordinador)

- Hasta **dos turnos normales** a la vez (pruebas funcionales y capturas); **exclusivo** para `--medida`, `--exclusivo` y lo que
  nombre blender, `medir-` o cuadros por segundo. Un exclusivo formado cierra la entrada y pasa cuando acaban los que corren.
- Registro en `semaforo-pruebas-turnos/` (carril, PID, hora, latido). PID muerto: se libera en la siguiente vuelta (5 s). A un
  proceso vivo no se le quita por edad. Tope de 15 min (normal) y 30 (exclusivo): termina solo sus hijos, sale 4 y lo anota en
  `semaforo-pruebas-registro.txt`.
- Una ficha por chat; integración (`--integracion`) y exclusivos primero, sin rebasar a nadie más de dos veces.
- El segundo turno entra con 4 GB libres y procesador ≤ 65 % (PC de 32 GB y 16 hilos: una suite ocupa cerca de 60 %); lleva
  `PUERTO=8600` y `TURNO_DESFASE=400` (lo suma `probador.mjs`) y no entra si otro turno corre la misma marca.
- Convive con la versión vieja: respeta sus fichas (pasan solas) y su semáforo; mientras corre uno nuevo el semáforo dice «v2 · …».
- `node turno.mjs --estado`. Las pruebas de node sin Chrome ni Blender no piden turno.
- `probar-turno.mjs`: TODO BIEN, 33 comprobaciones (marca, cola, prioridad, dos turnos, memoria, exclusivo, dueño muerto, tope,
  versión vieja). **Sin comprobar todavía:** una suite de Chrome sola contra dos a la vez (la fila real seguía con la versión vieja).
- Decisiones: las suites con puerto escrito en el guion y sin `probador.mjs` ni `PUERTO` siguen con su puerto (no chocan salvo
  misma marca, que ya se impide); el dueño viejo con `--medida` se reconoce por cualquier `turno.mjs` viejo sin ficha.
- **Prueba de carga (PC, 17:44):** `probar-agarre` corriendo como segundo turno junto a la captura de otro chat falló 3 de 16
  (doble toque en la nuez; sola pasó 16 de 16 dos veces el mismo día); `probar-camara` pasó 55 de 55. Por la orden del
  coordinador **queda un solo turno normal** (`TURNO_MAX=1` por defecto); el segundo está hecho y probado, y se enciende con
  `TURNO_MAX=2`. La prueba halló además una carrera (el latido reescribía el registro a medias y un turno no veía al exclusivo):
  el registro ahora se escribe de un golpe. `probar-turno.mjs` tres vueltas seguidas, 33 de 33.
- **Corridas #286 (ronda 1) y #287 (ronda 2): ROJAS por lo mismo**, `separacion-2` («pesar la cápsula caliente: el fiel tiembla» y
  su consecuencia «los 13 errores quedan contados») y `mechero-2` («fuera de la flama el alambre se enfría poco a poco», con dos
  lecturas iguales a 350 ms: la máquina no dibujó un cuadro en ese lapso). Empezaron a la misma hora; el mismo código de pieza
  pasó en #279, #282 y #283. Quedan en `fallas-conocidas.json` como intermitentes de máquina lenta (dueño C). Las corridas #295 y
  #296 las canceló mi siguiente push (la #296 alcanzó a repetir la de separación).

## Integración · ronda 3 · rama `integracion/ronda-3` (cierre de motores, 24 dic 2026)

Desde `integracion/ronda-2` (congelada: va en el PR de Gato), un commit de mezcla por rama: `motores/por-que`,
`piezas/quimica-completa` (trae separacion-rapida), `motores/microscopio-pendientes`, `unidades/lo-vivo-vuelta-2`.

- **Choques.** `turno.mjs` y `probar-turno.mjs` (por-que traía una copia anterior del semáforo): queda el de D. `armado/`: `npm run
  armar`. `docs/carriles/A.md`: ambos lados. `docs/medidas-pendientes.md` lo crearon cuatro ramas: quedan las cuatro listas, cada
  una con su subtítulo (¿Por qué?, química y separación rápida, microscopio, unidad segunda vuelta).
- En local: armado al día, lint, tipos, dueños, niveles, manifiesto, sonido, ajustes y las suites de node, bien. `por-que` entra a la
  matriz de GitHub (27 trabajos). **Rendimiento sin medir.** Sin abrir todavía cada pieza en los tres niveles en esta ronda.

## Cierre de motores · puntos 3, 4 y 5 (24 dic 2026, `integracion/ronda-3`)

- **`docs/motores.md`**: los seis motores contra las seis condiciones de «listo». Solo Ollin tiene versión y registro de cambios
  (materia sigue en 0.1.0); a Maitl, Tlahcuilo, Caquiztli, Tlamatini y Amatl les falta `VERSION` y registro (pedido a A y E).
- **`npm run revisar:motores`** (`revisar-motores.mjs`): tabla de piezas por motores sacada del código (sigue los import de cada
  página y busca sus datos). Corre en GitHub y escribe en el resumen. Hoy: 15 piezas, ninguna con los seis, dos con tres.
- (24 dic: hoy es el molde, ver `docs/molde.md`) - **`npm run pieza:nueva -- <id>`** (`pieza-nueva.mjs` + `plantilla-pieza/`): pieza mínima con los seis motores, tres niveles
  (escribe sus .glb sin Blender), interfaz con las variables de `tema.css`, Guíame de dos pasos, misterio con predicción, cuaderno
  y su prueba. Comprobado: generador en node 37 de 37; pieza de ejemplo en carpeta temporal, por el semáforo, 29 de 29 (38 con
  las del generador); capturas vistas en ligera, alta y deluxe; `revisar:motores` le da 6 de 6. **Rendimiento sin medir.**
- **Falta en los motores (hallado al generar):** en mecánica, `M.ver(id).quieto` sigue en `true` hasta el paso siguiente a la
  acción de la mano (mío: lo arreglo en Ollin); la calibración de mecánica es de prueba; agregar eventos a `eventos.js` deja viejo
  el armado de 11 piezas; `revisar-manifiesto` y `revisar-caquiztli` no aceptan otra raíz.
- **Ojo, puertos:** durante la prueba apareció en el puerto de control 9347 (el de `probador.mjs` por defecto) la página de otro
  chat que corría a la vez. Causa sin confirmar; quien use `probador.mjs` sin `puerto` propio comparte el 8011/9347.
- Sin comprobar: celular real, sonido audible, temas A/B, otras pantallas, la pieza pasada por `npm run armar`.

## Pedidos de B y doble corrida en el PR (23 dic, ronda 3)

- **`unidades/lo-vivo-motores` (5824f162) ya está en la ronda 3**: entró sin choques.
- **Suites nuevas en GitHub** (`suites-cambiadas.mjs`, lista `FUERA`: suites que viven junto a su página). Diez trabajos más:
  `motores` (probar-motores de la unidad), `unidad-1..3`, `sub-celula-1..3` y `paramecio-1..3` (una tanda por ancho: 360, 390 y 412;
  todas con `SIN_MEDIR=1`). Corren cuando cambia la carpeta de su página, y siempre en un PR a main. En la PC, `motores` por turno:
  69 bien, 0 mal, 1.5 min. **Las otras nueve no las corrí en la PC**: su primer resultado es el de GitHub.
- **La página de F** (`plantilla/pagina/pruebas/probar-pagina.mjs` y `probar-salon.mjs`, rama `diseno/pagina`) queda registrada como
  `f-pagina` y `f-salon`, pero **esa rama no está en la ronda 3** (no venía en mi orden): la lista solo toma las suites que existen, así
  que entran solas cuando llegue. El contador ya entiende su «bien» / «MAL».
- **`revisar:motores` separa «no aplica» de «falta»**. La pieza lo declara en `<pieza>/motores.json`:
  `{ "no_aplica": { "Ollin": "por qué esta pieza no lo necesita" } }`. Sin razón (menos de 10 letras) sigue siendo «falta»; si el código
  sí usa el motor, manda el código; las dos cosas salen en «Avisos». La cuenta pasa a «N de los que le aplican». Hoy **ninguna pieza
  declara nada**: decidir qué no aplica es de cada dueño, no lo puse yo.
- **Suites dos veces en un PR**: `pr-abierto.mjs` + trabajo «plan». En un push a una rama con PR abierto a main (misma punta y sin
  choque con main) corre solo lo rápido y lo dice en el resumen; las suites las corre el PR. Sin PR, igual que antes. Si la consulta
  falla, o el PR choca con main (GitHub no corre `pull_request`), el push corre TODAS. Probado contra el PR #102 real: ronda-2 → «102»,
  ronda-3 → «no», sin datos → «duda». No toqué `integracion/ronda-2`.

## Punto 6 · reloj controlado: sondas (23 dic, sin terminar)

Tres sondas en el mechero con el tiempo virtual de Chrome (CDP `Emulation.setVirtualTimePolicy`), por turno:

- **El reloj de la página obedece exacto**: presupuesto de 1000 ms → `performance.now` y `Date` +1000; 350 → +350; 100 → +100. En
  pausa: 0 cuadros y +0 ms en 500 ms de pared. Un segundo virtual pasa en unos 185 ms de pared.
- **Pero salta**: ese segundo virtual pasa en 2 a 5 cuadros. El mechero limita cada cuadro a 100 ms (`mechero.js:1089`,
  `dt = min(100, …)`), así que simularía 0.2 a 0.5 s por cada segundo pedido. No sirve tal cual.
- **Avanzar por pasos de un cuadro (50 ms) no terminó** en 150 s, dos veces; causa sin confirmar. Y combinado con el freno de
  procesador (`setCPUThrottlingRate`) también se queda colgado. Tres intentos: lo dejo anotado y sigo.
- **Causa común probable de las intermitentes (sin comprobar en GitHub)**: ese mismo tope de 100 ms por cuadro. En la PC la página
  sin ventana da unos 190 cuadros por segundo y 3 s reales son 3.0 s simulados; en la máquina de GitHub, sin tarjeta de video, si un
  cuadro tarda más de 100 ms, cada segundo de espera real simula menos de un segundo, y «espera 2 s y mira» llega antes de tiempo.
- **Siguiente paso**: comprobarlo en GitHub (que la suite imprima segundos simulados contra reales), y que las esperas de
  captura-mechero y captura-separacion sean en tiempo simulado (`hastaQue` sobre el reloj de la pieza), no en segundos de pared.
  Si hace falta un gancho en la pieza para leer su reloj, es un pedido a C.

## Panel de motores y «quieto» (23 dic 2026, rama `motores/panel`)

- **Panel:** `docs/panel-motores.md`. Se enciende con `?panel`; ningún motor ni pieza trae código suyo. Prueba: `probar-panel.mjs`.
- **«quieto» de la mecánica (1.1.1):** deja de ser cierto en cuanto la mano pide algo, sin esperar al paso siguiente.
- **Reloj controlado:** en pausa.

## Cierre de la ronda 3 (23 dic 2026)

- **Entró:** main (PR #102 ya fusionado), `unidades/lo-vivo-motores` 53b2d30a, `motores/por-que` 29536f5d y `diseno/pagina` cc6938f4. En
  `turno.mjs` y `probar-turno.mjs` quedó la versión de D; `medidas-pendientes.md` conserva todas las listas.
- **A la ronda 4:** lo nuevo de A (`motores/microscopio-seis`), de C (`piezas/quimica-completa`) y de B, que seguían con cosas sin subir.
- **`revisar:motores` lee la célula final** (`sub-celula-vegetal/c`), también el código que va dentro del HTML. Da 3 de 6.
- **De D a F · dos pedidos atendidos y cuatro archivos tuyos que toqué:**
  - `f-pagina` y `f-salon` corren en GitHub, y `armar:revisar` ya cubre `plantilla/pagina`. Al activarlo salió que tu `armado/` no tenía el
    kit mezclado: quedó rearmado.
  - Con el kit al día se rompía el vidrio del microscopio y del estereoscopio: tu `globo.js` y `kit/npr.js` declaraban los dos `uCentro`.
    En `globo.js` ahora se llama `uCentroGlobo`; nada cambia a la vista.
  - `probar-pagina.mjs` y `probar-salon.mjs` fallaban en GitHub en «la pausa detiene todo» y «vuelve a caer». Causa comprobada
    repitiéndolo en la PC: esa máquina (Windows Server) pide «reducir movimiento», así que la página abría en pausa y el botón la
    echaba a andar. Ahora las pruebas dicen al empezar que hay movimiento, y las esperas cuentan segundos de la página (avanza 0.05 s por
    cuadro como mucho), no de reloj. Lo que comprueban es lo mismo.
  - Tráete `integracion/ronda-3` antes de seguir y corre `npm run armar`: tu `armado/` va a chocar.
- **De D a C:** `captura-clasifica.mjs`, «Mi cuaderno»: en GitHub 600 ms no alcanzaban; ahora espera a ver las páginas. Misma condición.
- **Ojo todos:** en GitHub, toda suite que no lo diga corre con «reducir movimiento» prendido. Una animación puede no haberse probado ahí
  aunque la suite salga en verde. No lo cambié en `probador.mjs` para no mover las demás suites al cierre: va en la ronda 4.
- **De D a F · el vidrio de tu página:** el kit nuevo pinta el vidrio en dos capas que viste Tlahcuilo; tu página solo ponía una y la probeta y la
  laminilla desaparecían. Ahora `globo.js` tiene `pintar()`, que conserva tu vidrio de una capa; la usan `globo.js` y `salon.js`, y
  `probar-pagina.mjs` lo comprueba. Si pintas otro modelo, usa `pintar()` y no `materialNPR()`.
- **De D a A · `captura-demo.mjs`:** en GitHub la página del microscopio a veces tarda más de 30 s y la prueba seguía a medio cargar. Ahora espera hasta
  2 min, y a que «Controles alternativos» abra. Lo que comprueba es lo mismo.
- **De D a B · `probar-paramecio.mjs`:** los plazos cuentan el reloj de la página (0.05 s por cuadro como mucho), con tope real de 4 veces.
  «Lo sigue mientras nada» se mide desde dentro de la página: la etiqueta dura 5 s de reloj y las fotos de la prueba se los comían. Tocar una
  parte se intenta hasta 8 veces (antes 3), porque nada mientras baja el dedo.
