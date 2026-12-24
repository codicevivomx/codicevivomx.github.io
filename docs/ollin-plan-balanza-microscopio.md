# Plan para conectar Ollin a la balanza y al microscopio · D · 22 dic 2026

**Esto es un plan. Nada está conectado**: la balanza y el microscopio siguen con su código propio. Lo general (mesa,
mano, dibujo, Guíame, sonido, prueba) está en [ollin-piezas.md](ollin-piezas.md); aquí va lo concreto de estas dos
piezas, con lo que hay que decidir antes y el orden de trabajo.

**Cómo se hizo.** Leí `balanza.js`, `balanza.json`, `demo.js` y sus suites con dos agentes de lectura y comprobé a mano
los datos que se citan con número de línea (rama `motores/ollin-3`, `main` d41f0b32). No corrí nada de las piezas. Los
tiempos y tamaños de abajo que no dicen «medido» son cuentas, no mediciones.

## 0. Decisiones del coordinador (22 dic 2026)

| # | Decisión | Estado |
|---|---|---|
| B1 | Brazo de 0.075 m, como **supuesto** | hecho en `calibracion-mecanica.json` (inercia y freno escalados ×1.5 para conservar 0.8 s y 0.25 del crítico con el brazo vacío) |
| B2 | No hay balanza real: el tiempo con carga se fija con un manual o video público, o queda «supuesto» | **con fuente pública, sin aplicar (22 dic):** dos fichas de fabricante de balanzas de triple brazo de 610 g con amortiguación magnética declaran el tiempo de estabilización: **3 s** (Adam Equipment, TBB 610S/2610S/2610T, ficha EN/FR/SP-6062, 2016) y **2 s** (Velab VE-2610, ficha «MX»). D abrió los dos PDF. **Ninguna dice con qué carga ni desde qué oscilación**, así que sirven de referencia («2 a 3 s»), no de calibración. Con la calibración de hoy, 610 g tardarían ≈ 10 s (cuenta): queda fuera de eso y apunta a subir el freno, que es el hallazgo 3 de E (en espera). No cambié ningún número |
| B3 | Golpe y temblor en el módulo | hecho: `golpe_grados_s` y `temblor_g` (mecánica 1.1.0), con sus casos de suite |
| B4 | `en_cero` sale de Ollin | el módulo ya lo da; la pieza lo usará al conectar |
| M2 | Brillo de Ollin ((apertura ÷ aumento)²) | el módulo ya lo da |
| M4 | Afinar el paso del tornillo, no la física | para la pieza. Cuenta: «en foco» es ±0.65 µm a 40× y ±0.27 µm a 100× con aceite; el tornillo chico necesita pasos de **0.5 µm o menos** (hoy 2 µm por px). Sin probar en la pieza |
| M5 | El revólver no entra si la platina está muy arriba | hecho: evento `no_entra` (óptica 1.1.0) |
| M6 | Choque con cualquier objetivo | el módulo ya lo hace: sale de las distancias de trabajo de la ficha |

Hallazgos de E aplicados al módulo: 2, 4, 6 y 7. El 3 (tiempo con carga) y el 8 esperan. **Sigue sin conectarse nada.**
Lo de abajo es el plan tal como se escribió antes de estas decisiones.

## 1. Balanza

### Qué hay hoy

- La pieza ya tiene su propia física (`fisica`, `balanza.js` l. 508–528): un resorte amortiguado integrado por pasos,
  `vel += (−70·(ang − meta) − 6·vel)·h`. Eso da un periodo de ≈ 0.75 s y 0.36 del freno crítico (cuenta: √70 = 8.37
  rad/s; 6 ÷ (2 × 8.37)). No cambia con la carga.
- `en_cero` **no sale del fiel**: es la fórmula `abs(desequilibrio) <= 0.05` de `balanza.json`. El fiel solo decide
  `fiel_quieto` (1 s seguido casi sin moverse).
- La pieza le hace al fiel tres cosas que el módulo **no recibe todavía**: «patadas» a la velocidad (poner una muestra
  +2.5, bajarla de golpe +6, recargarse en la mesa +4, l. 376, 445 y 949) y un temblor sumado a la meta cuando el crisol
  está caliente o hay una mano recargada (l. 511–512).
- Su suite mide con reloj real: «se detiene solo en menos de 4 s», topes en ±1.3° con 0.01 de margen, `ang > 0.05` con
  0.1 g de más, y unas 20 esperas a `quieto()`.
- `balanza.js` ya arrastra a Ollin sin usarlo: importa `mechero/quemador.js`, que carga `nucleo.js`, `termico.js` y
  `calibracion.json`. Conectar mecánica solo añade `mecanica.js` al armado.

### Qué hay que decidir antes (cada una cambia el trabajo)

| # | Decisión | Opciones | Recomiendo |
|---|---|---|---|
| B1 | **El brazo del platillo.** La pieza usa 0.075 m (l. 60) y la calibración de Ollin 0.05 m («supuesto») | medirlo en la balanza real · tomar el del modelo 3D | poner 0.075 m en `calibracion.json` hasta que se mida: un solo número en todo el proyecto. No cambia el ángulo de reposo (lo fija la sensibilidad), sí el torque que se muestra |
| B2 | **Con carga el fiel tarda más** (hallazgo 3 de E): en Ollin la inercia crece con lo que hay en el platillo; hoy la pieza tarda lo mismo con 1 g que con 600 g. Con la calibración de prueba, 610 g tardarían ≈ 8 s y la suite pide menos de 4 s | calibrar MEC2 con carga alta y subir el freno · dejar el tope de la suite solo para la moneda | **medir MEC2 antes de conectar.** No bajar el tope de la suite para que pase |
| B3 | **Patadas y temblor.** El módulo necesita dos entradas nuevas: un golpe (`golpe_grados_s`, se suma una vez a la velocidad) y un temblor (`temblor_g`, desequilibrio que la página varía) | agregarlas al módulo (mecánica 1.1.0, la API crece sin romperse) · que la pieza siga moviendo `carga_g` a mano para simularlas | agregarlas al módulo: son ≈ 15 líneas y dos casos de suite, y quedan dentro del determinismo |
| B4 | **De dónde sale `en_cero`.** Hoy es la fórmula; en Ollin es «quieto y a menos de media raya» | que Guíame lea `balanza_en_cero` de `M.estado()` · conservar la fórmula y usar Ollin solo para el fiel | usar el de Ollin y borrar la derivada del JSON: una sola regla. Ya coinciden en 0.05 g (corrección del 22 dic) |
| B5 | **La perilla de cero.** La pieza guarda `cero` en gramos (±1.5) y Ollin recibe `cero_g` | — | se pasa tal cual; nada que decidir |

### Pasos (en este orden; cada uno deja la suite de la pieza en verde)

1. **Módulo (D):** entradas `golpe_grados_s` y `temblor_g` (B3), brazo de 0.075 m (B1) y los casos de suite. Sin tocar
   la pieza.
2. **Ficha (C):** `balanza.json` declara lo que el módulo pide y hoy vive como constante en el código: sensibilidad,
   tope y brazo (hoy l. 59–60). Si falta uno, la mesa no se arma y el error lo nombra.
3. **Mesa (C):** `crearMundo({ modulos: [mecanica], calibracion, semilla })` y `M.balanza("balanza", {})` al cargar; mismo
   patrón que `quemador.js`.
4. **Mano (C):** `moverPesa`, `moverCero`, `ponerMuestra`, `cargar` y quitar la muestra terminan en una sola llamada,
   `M.balanza("balanza", { carga_g, pesas_g, cero_g })`, con `carga_g` = muestra + recipiente y `pesas_g` = la suma de los
   tres jinetes. Las tres patadas pasan a `golpe_grados_s`; caliente y recargado, a `temblor_g`.
5. **Dibujo (C):** en `cuadro(t)`, `M.cuadro(dt)` y `E.ang = M.ver("balanza").angulo_grados`. Se borra `fisica()` entera,
   `E.vel` y `tQuieto`. `actualizarModelo` y `dibujarBrazos` no cambian: siguen leyendo `E.ang`.
6. **Guíame y errores (C):** `estado()` suma `M.estado()`; `fiel_quieto` ← `balanza_quieto`, `en_cero` ← `balanza_en_cero`
   (B4). Los `se_cumple` no cambian de texto. `se_paso` (`desequilibrio < -0.05`) sigue con la fórmula: es una cuenta, no
   el fiel.
7. **Sonido (C):** `M.cuando("tope", "balanza", …)` en vez de detectar el choque en `fisica` (l. 518–521).
8. **Suite (C):** el gancho `__balanza.E.vel` deja de existir (l. 299–301 de la suite lo lee): se cambia por
   `M.ver("balanza").velocidad_grados_s`. Los tiempos se quedan como están.
9. **Armar y medir:** `npm run armar`, y cuánto creció `armado/balanza.js` (hoy ≈ 981 KB).

### Riesgos

- **El tacto cambia.** El fiel de hoy está afinado a ojo; el de Ollin, a una calibración de prueba. Hay que verlo en cel
  antes de aprobar (lección 4) y comparar contra un video de la balanza real.
- **La pesa de 10 g** se mueve de 0.05 en 0.05 al arrastrar y de 0.1 con los botones: con 0.055 g de «en cero» las dos
  maneras llegan (probado en `probar-ollin-fuerzas.mjs` con todas las muestras de la ficha).
- **Guardar y volver:** si la pieza guarda su estado, también hay que guardar el de la mesa (`M.guardar()`).

## 2. Microscopio

### Qué hay hoy

- **No hay ficha.** No existe `datos-instrumentos/microscopio.json`; los datos ópticos son constantes de `demo.js`
  (`OBJ`, l. 83–88): aumento, campo en µm, tope de la platina y una tolerancia de foco **ajustada a ojo**. No hay
  apertura numérica, distancia de trabajo ni longitud de onda.
- La vista se calcula en `estadoOptico()` (l. 773–787) con fórmulas propias: el desenfoque es la distancia al foco entre
  esa tolerancia; el brillo depende de la lámpara y del diafragma, **no del objetivo**; el diafragma además da contraste.
- Guíame no usa condiciones escritas en datos: 13 pasos con funciones `hecho(s)` y umbrales en el código (`blur < 0.6`,
  `0.45 < b < 1.45`…).
- Choque: solo cuenta con 40× y 100×, y solo con el tornillo grande. Al girar el revólver la pieza baja la platina sola
  (lo mismo que E señaló en Ollin, hallazgo 2).
- No hay aceite en el condensador ni forma de limpiar el objetivo. `encontrada.js` existe y no está conectado.

### Qué hay que decidir antes

| # | Decisión | Por qué importa | Recomiendo |
|---|---|---|---|
| M1 | **Escribir la ficha** con las aperturas y distancias de trabajo del modelo real | sin ella el módulo no arma. Hoy solo hay aperturas de referencia (0.10, 0.25, 0.65, 1.25, tabla de MicroscopyU) y **ninguna distancia de trabajo con fuente** | C la escribe con el manual del modelo real. Lo que no tenga fuente va como «verificar» y no se le presenta al alumno como dato |
| M2 | **Brillo.** En Ollin la luz baja con el aumento ((apertura ÷ aumento)²) y el iris solo recorta el condensador. Hoy no baja al cambiar de objetivo | de 10× a 40× la imagen se oscurecería ≈ 2.4 veces (cuenta: (0.25÷10)² ÷ (0.65÷40)²) y el alumno tendría que subir la lámpara, como en uno real. Cambia el paso «Diafragma» de Guíame y sus umbrales | usar el de Ollin: es justo lo que el encargo quiere enseñar. Los umbrales de Guíame se vuelven a fijar sobre `micro_luz` |
| M3 | **Contraste del iris.** Ollin no da un número: las fuentes abiertas solo lo dicen en palabras (cerrado sube el contraste y baja la resolución) | hoy la pieza dibuja `c = 0.6 + 0.9·(1 − diafragma)`, sin fuente | la pieza puede seguir dibujándolo como efecto visual, sin presentarlo como dato ni usarlo en una condición de Guíame |
| M4 | **Desenfoque.** Ollin entrega `desenfoque_en_profundidades` (distancia al foco ÷ profundidad de campo). Hoy es distancia ÷ tolerancia a ojo | con las fórmulas reales el 40× tiene ≈ 1.3 µm de profundidad (ollin-optica.md): enfocar será más fino que hoy. «En foco» es ±0.65 µm y el tornillo chico avanza 2 µm por px (`demo.js` l. 473): **tal como está no alcanzaría** (cuenta, sin probar) | probarlo en la página de prueba de óptica con los pasos reales del tornillo **antes** de tocar la pieza. Si no alcanza, afinar el paso del tornillo, no la física |
| M5 | **Revólver contra platina** (hallazgo 2 de E) | la pieza y el módulo hoy bajan la platina solos | corregir primero el módulo (el objetivo no entra y sale un evento) y que la pieza haga lo mismo |
| M6 | **Choque con 4× y 10×.** Ollin avisa `toca_laminilla` con cualquier objetivo; la pieza solo con 40× y 100× | con distancias de trabajo reales el 4× casi nunca llega | seguir a Ollin: sale solo de la ficha |
| M7 | **Aceite del condensador y limpiar el objetivo** | Ollin los tiene; la pieza no | dejarlos fuera de esta conexión: el condensador en seco ya queda limitado a ≈ 1.0 y es correcto. Limpiar el objetivo sí hace falta si se conserva el 40× manchado |

### Pasos

1. **Módulo (D):** hallazgos 2, 6 y 7 de E (revólver que no entra, aceite solo si la gota toca, mensaje del error).
2. **Ficha (C):** `datos-instrumentos/microscopio.json` con `ocular` (aumento y número de campo), `objetivos` (aumento,
   apertura, distancia de trabajo, inmersión), `condensador`, `foco_um`, `detector_um`, `gota_um` (M1).
3. **Prueba en seco (D):** cargar esa ficha en `ollin/optica.html` y comprobar con los pasos reales de los tornillos que
   se puede enfocar a 4×, 10×, 40× y 100× (M4).
4. **Mesa (C):** `crearMundo({ modulos: [optica], … })` y `M.optico("micro", ficha)`.
5. **Mano (C):** `moverPlatina` y `moverMicro` terminan en `M.optico("micro", { platina_um })` (los dos suman al mismo
   número; la pieza guarda metros, se convierte en un solo lugar); `encajarRevolver` → `objetivo`; diafragma → `iris`;
   lámpara → `lampara` (apagada = 0); `ponerAceite` → `aceite`.
6. **Dibujo (C):** `estadoOptico()` se queda como función, pero su contenido sale de `M.ver("micro")`: `blur` ←
   `desenfoque_en_profundidades`, `b` ← `luz`, campo ← `campo_mm`, aumento ← el total. Se borran `tol`, `fov` y las
   fórmulas de brillo de `OBJ`. `campo.js` y `senalar.js` reciben los mismos nombres de siempre.
7. **Guíame (C):** los 13 `hecho(s)` leen de `M.estado()` (`micro_en_foco`, `micro_luz`, `micro_objetivo`); se vuelven a
   fijar los umbrales de luz (M2). Mejor momento para pasarlos a condiciones escritas en la ficha, pero es otro trabajo.
8. **Avisos (C):** `M.cuando("toca_laminilla" | "se_mancha", "micro", …)` en vez de las detecciones de l. 462–470 y 492.
9. **`encontrada.js` (C):** conectarlo con `micro_en_foco` y `micro_objetivo` (pedido de B a C).
10. **Suite (C):** los estados preparados en metros (`platina = −0.0002`, etc.) y `estadoFoco()` cambian de unidades; las
    revisiones de nitidez por plano (l. 997–1031) se rehacen sobre la profundidad de campo.
11. **Armar y medir** cuánto creció `armado/demo.js`.

### Riesgos

- **Es un cambio de comportamiento que el alumno nota** (más oscuro al subir de objetivo, enfoque más fino). Hay que
  aprobarlo viéndolo, no solo con la suite.
- **Sin las distancias de trabajo reales no se puede empezar**: no hay fuente abierta para ellas.
- La suite del microscopio es la más grande de las dos y prepara muchos estados a mano: es donde se irá el tiempo.

## 3. Orden propuesto y quién

1. D: los cambios del módulo (pasos 1 de cada pieza). Una rama, pruebas en node.
2. C: MEC2 con carga alta y la ficha del microscopio. **De aquí depende todo lo demás.**
3. C con D al lado: balanza primero (es la más chica y ya carga el núcleo), en su propia rama y su propio PR.
4. Microscopio después, cuando la balanza lleve unos días aprobada.

No lo estimo en horas: no he corrido las suites de estas piezas ni sé cuánto tardan en esta PC.
