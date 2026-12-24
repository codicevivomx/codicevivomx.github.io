# Ollin · materia y causas (diseño, 22 dic 2026)

Carril D. **Esto es diseño: todavía no hay código de piezas ni se toca ninguna página de pieza.** Rama
`motores/ollin-materia`, desde `motores/ollin-3`.

**Meta.** Que la unidad de separación (pesar, disolver, filtrar, evaporar, volver a pesar) se viva como real y se
pueda explicar: que el agua se mueva, caiga y se derrame como agua, que la sal y la arena se comporten como granos, y
que de cada cosa que pasa Ollin pueda decir **por qué pasó, con los números de ese momento**.

**Qué leí.** `motor.md` §8.3 y §12, `kit/mezcla.js`, `kit/liquido.js` (encabezado), `vivirlo.md`, `termico.js`
(libros, acciones, eventos), `nucleo.js` (cuentas, eventos, consultas) y cómo usa todo esto `separacion.js` (solo sus
llamadas; no la leí entera).

**Orden de importancia si no cabe antes del 17 de enero:** A, D, B, C.

---

## 0. Resumen en una pantalla

| Parte | Qué propongo | Tamaño |
|---|---|---|
| A · una sola cuenta | La masa vive en **un solo lugar: el libro `masa` del térmico**. `mezcla.js` queda como fachada: mismas funciones, pero si se le da un mundo, lee y escribe ahí. Sin mundo sigue igual (pH y probeta no cambian) | chico en Ollin, mediano en la fachada |
| B · materia | Un módulo nuevo, `materia.js`, con **unos pocos números por recipiente** (inclinación de la superficie, giro, cuánto está en suspensión por tamaño, forma de la pila). Nada de partículas | grande: 9 fenómenos |
| C · materiales | `datos/materia.json`: lo que falta por material (moja, absorbe, se rompe, sonido, reposo, grano), con fuente por dato. Lo que ya tiene `termico.json` no se repite | mediano; depende de las fuentes |
| D · causas | Cada evento declara una función `causa`. El núcleo la llama **en el paso en que ocurre** y guarda el resultado. `M.porque(evento)` lo entrega | chico en el núcleo, una función por evento |
| E · prototipo | `ollin/materia.html`: vaso, agitador, sal, arena y agua, dibujados en 2D, con el panel de la causa | mediano |

---

## A. Una sola cuenta

### Qué hay hoy

- **`termico.js`** lleva un libro `masa` por sustancia (agua, etanol, sal, azúcar, arena) con tres partes (líquido,
  disuelto, sólido) y un libro `energia`. Todo movimiento es un asiento entre dos cuentas: se conserva por construcción
  y `M.balance(id)` dice quién le dio qué a quién. Ya sabe evaporar, hervir, disolver, saturar, cristalizar y secar.
- **`mezcla.js`** lleva otra cuenta, suya: `partes` (mL por líquido), `solidos`, `disuelto`, `cristales` (g),
  `suspendido` (0 a 1) y una temperatura con su propio calentamiento (`calentar`, 4.18 J/(g·°C), 2257 J/g).
- **`separacion.js` usa solo la de `mezcla.js`** (cuatro contenidos: vaso, papel, vaso de abajo y cápsula) y de Ollin
  toma nada más la flama, por `quemador.js`. Lo que se pierde lo anota a mano (`E.sal_perdida_g`) y el charco es un
  dibujo que se prende (`pz.charco.visible = true`): **ahí es donde la masa puede dejar de cuadrar.**

### Propuesta

**La cuenta única es el libro `masa` del térmico.** No se crea otro libro.

1. **Lugares nuevos donde puede haber materia**, todos entidades del mismo libro: la **mesa** (charco), el **papel**
   filtro (lo que absorbe y lo que retiene) y **fuera** (lo que saltó o se tiró: un depósito, como ya lo son
   `ambiente` y `estante`). El vapor ya va a `ambiente`.
2. **Movimientos nuevos**, cada uno una cuenta con su motivo, declarados por el módulo `materia` sobre ese mismo libro:
   `derramar` (recipiente → mesa), `absorber` (→ papel), `filtrar` (papel → recipiente de abajo; el sólido se queda),
   `salpicar` (→ fuera), `secar charco` (mesa → ambiente; lo disuelto se queda en la mesa como residuo), `sacar con
   espátula`. La energía viaja con la masa, igual que en `verter`.
3. **La regla que se prueba:** en cualquier paso,
   `vaso + papel + vaso de abajo + cápsula + mesa (charco y residuo) + vapor + fuera = lo que salió del estante`,
   por sustancia, con 1 × 10⁻¹² kg de tolerancia. Es la auditoría que el núcleo ya hace; la suite la pide además
   después de cada acción de una práctica completa de separación y de un «mono» de 2000 acciones al azar.
4. **`mezcla.js` como fachada.** `crearContenido(S, { …, mundo: { M, id } })`:
   - con `mundo`, `partes`, `solidos`, `disuelto`, `cristales`, `temperatura` y `suspendido` son lecturas de
     `M.ver(id)` (convertidas a mL y g), y `agregar`, `sacar`, `evaporar`, `calentar`, `agitar` y `paso` se vuelven
     acciones del mundo. `calentar` deja de hacer su cuenta: el calor lo pone la flama de Ollin;
   - sin `mundo`, todo sigue como hoy, línea por línea. **pH y probeta no cambian** (sus sustancias, vinagre,
     bicarbonato y demás, no están en la tabla del térmico: seguirán así hasta que exista el módulo de química);
   - `apariencia()`, `ph()`, `identificar()` y las tablas de nivel no cambian: son dibujo y lectura.
5. **Separación no se toca ahora.** La fachada se prueba en node repitiendo la secuencia de llamadas que hace
   `separacion.js` (las que leí) contra las dos cuentas, y comparando gramos. Conectar la pieza es trabajo de C, después.

### Hecho (noche del 23 dic 2026)

- **Motor:** `M.pasar(de, a, { liquido_g, disuelto_g, solido_g })` en `materia.js`: cantidades exactas por sustancia entre dos
  contenidos cualesquiera, con su energía; nunca saca más de lo que hay. `M.levantar(id, { fraccion })` para el meneo.
- **Fachada:** `crearContenido(S, { mundo: { M, id, transito, densidad_g_mL } })` en `kit/mezcla.js`. No guarda nada: lee el libro
  y asienta en él. Lo que `sacar` entrega viaja por el recipiente `transito`; lo que nadie recibe **se queda ahí, a la vista**.
  Las órdenes de Ollin se aplican al paso siguiente: mientras, la fachada suma lo que ya pidió, así que se puede sacar y
  agregar varias veces en un mismo cuadro.
- **Ya no hacen cuentas** (se cuentan en `ignoradas`): `calentar`, `enfriar`, `evaporar`, `paso` y escribir `temperatura` o
  `suspendido`. Escribir a mano en `partes`, `disuelto`, `solidos` o `cristales` da error.
- **Pruebas** (`probar-ollin-materia.mjs`, sección 9): la secuencia de `separacion.js` en las dos cuentas (líquido y disuelto
  iguales a 5 × 10⁻⁵ g, que es lo que Ollin evapora en 5 pasos; la arena difiere 0.85 g por el modelo de suspensión por tamaño
  de grano), conservación exacta y un mono de 2000 acciones.
- **Para conectar la pieza (trabajo de C, después):** declarar en el mundo `papel`, `fuera`, `transito` y la mesa como
  recipientes; cambiar `cA.disuelto.sal = 10` por `agregar`; entregar a `fuera` lo que hoy solo se resta
  (`E.sal_perdida_g`); y quitar `calentar` y `evaporar`, que pasan a ser de la flama y del térmico. `nuevo(c)` (reinicio copiando
  campos) no sirve con la fachada: se reinicia creando otro mundo.
- **Límites:** al pasar arena, la fracción en suspensión del recipiente que recibe no se mezcla (se queda la suya); los cristales
  no viajan con `sacar` (igual que antes); vinagre, bicarbonato y demás no están en la tabla del térmico: pH y probeta siguen sin mundo.

### Lo que hay que decidir

| # | Decisión | Recomiendo |
|---|---|---|
| A1 | ¿Un módulo puede asentar en el libro de otro? | **Resuelto (22 dic): sí.** `materia.js` asienta el derrame en `masa:<sustancia>` y en `energia` por nombre, sin tocar el térmico, y la auditoría del núcleo cuadra. Un detalle: el núcleo corre los módulos que no conoce **antes** que el térmico, así que `materia` no puede declarar `requiere: ["termico"]`; revisa por su cuenta que el libro `energia` exista y, si no, lo dice |
| A2 | Arena fina, media y gruesa: ¿tres sustancias o una con tres fracciones? | una sustancia (`arena`) y las fracciones como estado de `materia`: la masa sigue siendo una |
| A3 | Diferencias de números: `mezcla.js` usa 100 °C fijos y densidad 1; Ollin, 92.6 °C en la Ciudad de México y densidades de tabla | manda Ollin. Las lecturas de la pieza cambiarán un poco (se documenta cuánto al conectar) |

---

## B. Materia

**Regla de diseño.** Nada de partículas de agua. Cada fenómeno es un modelo de pocos números por recipiente, que
avanza con el paso de 50 ms y cuesta lo mismo con 5 mL que con 500. **Ollin calcula** esos números, **Tlahcuilo
dibuja** con ellos, **Maitl mueve** (le dice a Ollin dónde está cada cosa y cómo se mueve la mano) y **Caquiztli
suena** con los eventos y los valores continuos.

| # | Fenómeno | Estado (por recipiente) | Cómo se calcula | Qué entrega | Fuente de la fórmula |
|---|---|---|---|---|---|
| 1 | **Oleaje que se calma** | inclinación de la superficie en dos ejes y su velocidad | un oscilador amortiguado por eje, empujado por la aceleración del recipiente. Frecuencia del primer modo de un cilindro: ω² = (1.841 g ÷ R) × tanh(1.841 h ÷ R). Avanza con la solución exacta que ya usa `mecanica.js` (`transicion`) | `superficie_grados_x/z`; evento `se_calma`; si la orilla alta pasa el borde, derrame (6) | frecuencia: [RE] (arXiv 1412.0919, ec. 3); freno: calibración «de prueba» ([NA] no se pudo leer completa) |
| 2 | **Remolino al revolver** | giro del líquido (rad/s) | sube hacia el giro del agitador y baja solo con un tiempo de frenado. Hundimiento del centro: ω² R² ÷ 2g | `giro_rad_s`, `hundimiento_mm`; sube la agitación que ya usa el térmico para disolver, y levanta lo asentado (9) | paraboloide: [WB]; frenado: calibración «de prueba» ([OR] solo da la escala de tiempo) |
| 3 | **Chorro según inclinación y pico** | caudal (g/s), punto de salida y velocidad | lo que ya no cabe con esa inclinación sale (tabla `cabe_mL` por ángulo, de la geometría del recipiente). Velocidad de salida √(2 g h) (Torricelli); cae en parábola: de ahí sale dónde pega. Con pico el chorro es uno; sin pico escurre por la pared (bandera `escurre`) | `caudal_g_s`, `chorro` (salida, velocidad, llegada), `cae_en` (recipiente, papel o mesa) | Torricelli: [OC] §12.3; el «escurre»: calibración, **verificar** |
| 4 | **Goteo** | masa de la gota que cuelga | con caudal bajo, el chorro se parte en gotas: la gota cae cuando pesa 2π r γ (ley de Tate, con su factor de corrección) | evento `gota` (dato: mg) con su punto de caída | [WT] (Wikipedia; sin fuente primaria abierta) |
| 5 | **Salpicadura según altura** | — | velocidad al llegar √(2 g × altura); número de Weber ρ v² d ÷ γ. Arriba de un umbral, una fracción sale del recipiente (a `fuera` o a la mesa). La dirección sale del azar de la semilla | evento `salpica` (dato: mg) y a dónde va | umbral: [GI], solo orden de magnitud; fracción: calibración, **verificar** |
| 6 | **Derrame con charco que se seca** | masa en la mesa, área mojada | lo derramado pasa a la mesa. Área = volumen ÷ grosor del charco. Se evapora con la misma ley de superficie del térmico (k_e, humedad del lugar). Al secarse, lo disuelto queda como residuo | `charco_mL`, `charco_cm2`, evento `se_seca` en la mesa, residuo en g | grosor del charco: sin fuente, **verificar** |
| 7 | **Granos** que caen, se apilan y se sacan | masa en la pila, radio y alto | caen con un caudal (g/s) según la inclinación de la espátula o del frasco. La pila es un cono con el **ángulo de reposo** del material: V = π r³ tan φ ÷ 3. Si el recipiente es más angosto, se llena parejo. La espátula saca su cucharada (volumen de la ficha × densidad a granel) | `pila_g`, `pila_radio_mm`, `pila_alto_mm`; eventos `grano_cae`, `se_derrumba` | arena 34°: [WA]; sal: [PT], una sola fuente; densidad a granel: [ET], segunda opción |
| 8 | **Disolución con saturación** | (ya existe en el térmico) | no se rehace: `k_d`, la agitación y el máximo según la temperatura. Lo nuevo: la agitación sale del remolino (2) y la sal en granos se disuelve desde la pila | `se_satura`, `cristaliza` (ya existen) | solubilidad: `termico.json` (un punto, 25 °C; el segundo sigue en «verificar») |
| 9 | **Arena que se asienta por tamaño** | fracción en suspensión de cada clase (fina, media, gruesa) | cada clase baja con su velocidad de caída (Stokes para la fina; fórmula para grano grande si hay fuente) y se asienta a razón velocidad ÷ altura del líquido. El remolino la vuelve a levantar | `suspendido` por clase, `turbidez`, `asentado_g`; evento `se_aclara` | tamaños: [WG]; caída: [FC], de notas de curso, no del artículo |

**Lo que no se simula y se declara en `limites`:** la forma del chorro más allá de una parábola, olas de más de un
modo, el menisco, burbujas de aire al verter, granos uno por uno, y mezclado de colores dentro del líquido.

**Para cada motor:**

- **Maitl** entrega por cuadro: posición e inclinación de lo que se sostiene, velocidad de la mano, giro del agitador.
- **Tlahcuilo** recibe: plano de la superficie (inclinación y hundimiento), puntos del chorro, gotas, charco (centro y
  área), pila (radio y alto), turbidez por altura. Con «reducir movimiento»: superficie plana, sin oleaje ni
  salpicadura dibujada; **la física no cambia**, solo lo que se dibuja.
- **Caquiztli** recibe: continuos (`caudal_g_s`, `giro_rad_s`, `grano_g_s`) y golpes (`gota`, `salpica`, `choca`). El
  nombre del sonido lo declara el material (§C), no la pieza.

**Costo.** Por paso: unas 40 operaciones por recipiente. Con 6 recipientes no se nota junto al térmico (que resuelve
un sistema completo cada paso). Se mide en el prototipo, no se supone.

---

## C. Materiales

Un archivo, `kit/ollin/datos/materia.json`, con una fila por material y **fuente por dato**. Materiales: agua, agua
salada, sal, arena, vidrio, porcelana, acero, hule y papel.

| Columna | Para qué | Ejemplo |
|---|---|---|
| `densidad_a_granel_kg_m3`, `angulo_de_reposo_grados` | granos (7) | sal, arena |
| `grano_mm` (por clase) y `caida_m_s` | asentamiento (9) | arena fina, media, gruesa |
| `tension_superficial_N_m`, `viscosidad_Pa_s` (por temperatura) | goteo, salpicadura, frenado | agua, agua salada |
| `moja` (ángulo de contacto con el agua) | si el agua escurre o hace gota; grosor del charco | vidrio, porcelana, acero, hule |
| `absorbe_g_por_g`, `retiene_um` | papel filtro | papel |
| `se_rompe` (salto de temperatura y golpe) | grieta por choque térmico; caída | vidrio, porcelana |
| `sonido` | nombre que Caquiztli busca al chocar, raspar o caer | `vidrio`, `porcelana`, `metal`, `grano`, `agua` |

**«Tabla única» sin duplicar.** `termico.json` (de A) ya tiene densidad, calores y solubilidad de estas sustancias.
Propongo que `materia.json` use **los mismos nombres** y traiga **solo las columnas nuevas**; una revisión en la suite
falla si un mismo dato aparece en los dos archivos o si un nombre no coincide. Juntarlos en un solo archivo se puede
hacer después, con el visto bueno de A (decisión C1).

**Estado de las fuentes (22 dic):** `materia.json` ya existe, con 22 fuentes y sus claves (las de la tabla de B). De
los datos de materiales, 19 traen fuente y 6 quedaron en `valor: null` con «verificar»: viscosidad del agua salada,
absorción del papel, porcelana (mojado y choque térmico), hule y altura de rotura del vidrio. **Las páginas las abrió
un agente de búsqueda; D no las volvió a abrir una por una** (el archivo lo dice en `como_se_abrieron`). Varias son de
segunda mano (Wikipedia, Engineering ToolBox, una patente): sirven para el prototipo, no para un dato al alumno.
Regla del proyecto: lo que no tenga fuente entra con `valor: null` y `verificar`, y **no se le presenta al alumno como dato**. Con valor nulo el
fenómeno que lo necesita no se arma (error que nombra el dato), salvo que la calibración de prueba lo dé marcado «de
prueba».

---

## D. Causas

### Qué es

Cada evento guarda **por qué ocurrió**, con los números del paso en que ocurrió. Solo datos: ningún texto para el
alumno (eso lo redacta Tlamatini).

```js
M.porque("se_satura", "vaso")        // o M.porque(e), con el objeto que entrega M.cuando
→ {
  evento: "se_satura", id: "vaso", paso: 1234, t_s: 61.7,
  causa: "disuelto_llega_al_maximo",                 // clave fija, en minúsculas y sin espacios
  sustancia: "sal",                                  // de qué soluto hablan los datos (así los nombres no cambian con el azúcar)
  datos: { disuelto_g: 18.0, maximo_g: 18.0, sin_disolver_g: 2.0, agua_g: 50.0, temperatura_C: 22.0, solubilidad_g_100g: 36.0 },
  regla: "disuelto_g >= maximo_g",
  que_lo_cambiaria: [
    { que: "agua_g", hacia: "mas", hasta: 55.6 },    // con cuánta agua cabría toda la sal (número calculado)
    { que: "temperatura_C", hacia: "mas", hasta: null }   // null: no hay dato para decir cuánto
  ]
}
```

- `causa`: una clave de una lista cerrada por evento (se publica en el diseño de cada módulo).
- `datos`: números con la unidad en el nombre, como en `M.ver`. Son los de **ese paso**, no los de ahora.
- `regla`: la condición que se cumplió, escrita con los nombres de `datos`. Texto fijo por causa: sirve para que
  Tlamatini y las pruebas sepan qué se comparó.
- `que_lo_cambiaria`: lista de cosas que la mano puede cambiar, con dirección (`mas` o `menos`) y, cuando se puede
  calcular, el valor al que habría que llegar (`hasta`). Sin número con respaldo, `null`.
- Si un evento no tiene causa declarada, `M.porque` regresa `null`. Nunca inventa.

### Cómo se hace

- Cada módulo agrega a sus eventos una función: `eventos.se_satura.causa = (ctx, e, i, dato) => ({ causa, datos,
  regla, que_lo_cambiaria })` (y `causa_salida` para el evento de salida, como `se_aclara`).
- El núcleo la llama **al terminar el paso en que salió el evento** (con el estado ya firme de ese paso) y guarda la
  última de cada pareja evento–objeto, y la última de cada evento en cualquier objeto (tope: 512 entradas).
- Si la función lanza, se avisa en consola y no hay causa: la simulación sigue.
- **No entra al estado ni a la huella**: es un dato derivado, como los historiales. La huella del térmico no se mueve.
  Consecuencia que se declara: al `M.cargar()` una práctica guardada, las causas anteriores no están.
- Costo: cero cuando no hay eventos; con evento, una función y un objeto chico.
- **Cambio en el núcleo (de A): hecho en esta rama (22 dic)**, 20 líneas y `M.porque`. La API crece, nada se rompe:
  la huella de referencia del térmico sigue en `25d8ee2e2cbb0857` y sus suites pasan. Falta el visto bueno de A
  (aviso en `docs/carriles/A.md`).

### Con qué eventos se empieza

| Pieza | Evento | Causa (clave) | Datos principales | Estado |
|---|---|---|---|---|
| separación | `se_satura` | `disuelto_llega_al_maximo` | disuelto, máximo a esa temperatura, agua, sin disolver | **hecho**, con cuenta a mano |
| separación | `cristaliza` | `queda_solido_y_ya_casi_no_cabe` | los mismos | **hecho**. Es el evento que sale cuando la sal en grano «ya no se disuelve»: el térmico lo emite al 98 % del máximo con sólido de sobra; `se_satura` solo sale cuando lo disuelto rebasa el máximo (al enfriar o evaporar). Distinguir `se_evaporo_agua` de `se_enfrio` queda pendiente |
| separación | `hierve` | `llega_a_ebullicion` | temperatura, punto de ebullición de la mezcla y del agua en el lugar, presión, disuelto, calor de la flama | **hecho**, sin cuenta a mano todavía |
| separación | `turbio` · `se_aclara` | `el_remolino_levanta_la_arena` · `la_arena_se_asento` | fracción suspendida, umbral, giro, velocidad en la orilla | **hecho**, sin cuenta a mano todavía |
| separación | `casi_seco`, `se_seca` | `se_evaporo_el_liquido` | líquido que queda, vapor por segundo, potencia que entra | pendiente |
| separación | `derrame` | `mas_de_lo_que_cabe` · `oleaje` · `inclinado` | volumen, capacidad con esa inclinación, inclinación | **hecho** (`oleaje` y `mas_de_lo_que_cabe`, con cuenta a mano); `inclinado` llega con el chorro |
| separación | `salpica` | `cae_de_alto` · `hervor_violento` | altura, velocidad al llegar, umbral | pendiente |
| separación | `pasa_el_filtro` (nuevo) | `grano_mas_chico_que_el_poro` · `papel_roto` | tamaño del grano, poro del papel | pendiente |
| mechero | `se_apaga` | `flama_despegada` · `se_cerro_el_gas` · `se_apago_a_mano` | gas, aire primario, cortes, segundos que aguanta despegada | **hecho**. Límite: apagar a mano una flama que sopla también da `flama_despegada` (distinguirlo pide cambiar el dato del evento, que entra a la huella) |
| mechero | `llamarada` | `gas_suelto_en_rango` | fracción de gas, límites inferior y superior, volumen | **hecho** |
| mechero | tipo de flama cambia | `falta_aire` · `sobra_aire` | abertura del collarín, gas, cortes | pendiente |
| mechero | `peligro_rojo` | `calor_cerca_de_la_mano` | temperatura, qué la calienta, distancia | pendiente |
| balanza | `tope` | `desequilibrio_mayor_que_el_tope` · `la_oscilacion_llego_al_tope` | carga, pesas, cero, desequilibrio, lo que cabe en la escala | **hecho**, con cuenta a mano |
| balanza | `se_mueve` | `cambio_la_carga` · `golpe` · `temblor` | qué entrada cambió y cuánto | pendiente |
| balanza | `se_aquieta` | `el_freno_lo_detuvo` · `descansa_en_un_tope` | los mismos, ángulo y si quedó en cero | **hecho**. El tiempo que tardó no va: pide guardar cuándo empezó a moverse |

`salpica` y `pasa_el_filtro` llegan con B. De mechero y balanza faltan el cambio de tipo de flama, `peligro_rojo` y `se_mueve`.

### Formato con E

La propuesta de formato está en `docs/carriles/D.md`, «Pedidos», para que E la acepte o la cambie antes de que
Tlamatini dependa de ella.

---

## E. Prototipo

- **Página aparte:** `plantilla/interactivos/ollin/materia.html` (con `materia-prueba.js`), junto a las otras páginas
  de prueba de Ollin. Dibujo en 2D (SVG o lienzo, sin three): es para ver la física, no para lucir.
- **En la mesa:** vaso, agitador, sal, arena y agua. Se puede: echar sal o arena con la espátula, verter agua, revolver
  (arrastrando el agitador en círculo), mover el vaso de golpe (oleaje y derrame) e inclinarlo.
- **Panel de causa:** el último evento con su `M.porque` tal cual (clave, datos, regla y qué lo cambiaría), sin
  redactar. Y una línea con la suma de masa: vaso + mesa + vapor + fuera.
- **Valores de prueba a la vista**, en recuadro, como en las páginas de fuerzas y óptica.
- **Medición:** calidad ligera, CPU ×6, mínimo 30 cuadros por segundo, por `turno.mjs`. Se reporta el número medido y
  la máquina; si no llega, se dice.
- **«Reducir movimiento»:** superficie plana y sin salpicaduras dibujadas; los números y los eventos son los mismos
  (se prueba que la huella no cambia).
- **Suite:** `probar-ollin-materia.mjs` (node: cuentas a mano, conservación, causas) y una entrada en
  `probar-ollin-paginas-d.mjs` (la página abre, sin errores, cabe en 360 px).

---

## Riesgos

1. **Fuentes.** Varias fórmulas de B (umbral de salpicadura, frenado del oleaje y del remolino, grosor del charco,
   «escurre» sin pico) quizá no tengan una fuente abierta con número. Sin fuente quedan como calibración «de prueba» y
   marcadas: se ven bien, pero no se le pueden presentar al alumno como dato.
2. **No hay con qué calibrar.** No tenemos el material real a la mano (como con la balanza): el «se siente real» se
   juzgará contra video público, no contra mediciones.
3. **Tocar el núcleo y el térmico (de A).** Ya está hecho en esta rama: `M.porque` en el núcleo y dos funciones `causa`
   en el térmico (no cambian ningún número: la huella es la misma). Si A no lo acepta, las causas del térmico se pueden
   mover a `materia.js`, pero `M.porque` tiene que vivir en el núcleo.
4. **La fachada puede cambiar números que la suite de separación da por buenos** (ebullición a 92.6 °C y no a 100,
   densidades de tabla). Por eso separación no se conecta en este encargo.
5. **Tamaño.** Son 9 fenómenos. Antes del 17 de enero veo realista: A completo, D completo para los eventos que ya
   existen, y de B el oleaje, el remolino, los granos, el asentamiento y el derrame con charco. Chorro, goteo y
   salpicadura son los más inciertos (dependen de la geometría de cada recipiente, que es de C). **Es una estimación,
   no una medida.**
6. **Rendimiento en cel.** La cuenta es chica, pero se suma al térmico. Se mide con CPU ×6; no se promete antes.
7. **Dos dueños del dibujo del líquido.** `liquido.js` hoy calcula el nivel y el derrame con la geometría. Cuando
   Ollin mande, `liquido.js` debe solo dibujar; mientras convivan puede haber dos respuestas distintas a «¿se derramó?».
8. **Las causas no sobreviven a guardar y cargar.** Si Tlamatini necesita explicar algo de antes de recargar la
   página, habría que guardarlas aparte.

## Decisiones que pido

| # | Decisión | Recomiendo |
|---|---|---|
| A1 | Movimientos nuevos: en `materia.js` sobre el libro del térmico, o dentro del térmico | en `materia.js`: el prototipo confirmó que se puede |
| A3 | Al conectar, mandan los números de Ollin | sí |
| C1 | `materia.json` solo con columnas nuevas, sin repetir lo de `termico.json` | sí; juntar después con A |
| D1 | Las causas fuera del estado y de la huella | sí |
| D2 | `M.porque` entra al núcleo (archivo de A) | sí, con su visto bueno (ya está en la rama, sin PR) |
| D3 | Nombres de los datos sin la sustancia (`disuelto_g` y aparte `sustancia: "sal"`), en vez de `sal_disuelta_g` | sí: sirven igual para azúcar. E debe confirmarlo (D.md, «Pedidos») |
| B1 | Orden dentro de B: oleaje, remolino, granos, asentamiento, charco; después chorro, goteo y salpicadura | sí |
