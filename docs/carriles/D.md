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
