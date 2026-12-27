# Ollin · motor de física de Amoxtli (diseño, versión 3)

**Ollin** (náhuatl: movimiento, cambio). **Estado:** Gato aprobó la versión 3 el 16 dic. **La fase 1 ya tiene
código: núcleo y módulo térmico** (`kit/ollin/nucleo.js`, `termico.js`, `mates.js`, `ambiente.js`, `datos/`), con su
suite (`probar-ollin.mjs`). Qué quedó construido, en qué se apartó de este diseño y qué falta: **§19**. Ninguna pieza
lo usa todavía (eso es de C, fases 2 a 4). El prototipo de rendimiento (`kit/ollin/prototipo/`, §11.3) sigue siendo
código de medición aparte. En este documento `kit/` es `plantilla/interactivos/kit/`.

**Qué cambió en la versión 3.** B hizo una revisión independiente (`docs/revision-ollin.md`, rama
`biblioteca/catalogo`). Rehízo las cuentas, abrió las fuentes y encontró cinco errores de fondo. Esta versión aplica
sus 13 cambios obligatorios y sus 12 recomendados, deja anotados los 6 opcionales (§18) y contesta punto por punto en
§17, con las cuentas rehechas. Lo más importante:

- **La energía es la casilla que se guarda** (entalpía, en joules). La temperatura se calcula de ella (§1.5).
- **El calor se reparte resolviendo toda la mesa a la vez** (Euler implícito, §2.2). El integrador de la versión 2
  inventaba energía: hasta 18 % en un solo paso.
- **Cada paso es una transacción:** si algo falla se descarta el paso entero y el culpable sale con un asiento, así
  los libros siempre cuadran (§11.2).
- **Determinismo de verdad:** tiempo contado en pasos enteros, acciones con número de paso, funciones matemáticas
  propias (§3).
- **El prototipo ya se midió** con ese diseño (§11.3).
- Secciones nuevas: versionado (§13), validación contra experimentos (§14), inspector (§15) y **«Ollin en una
  página»** para quien hace piezas (§16).

Decisión de Gato: las piezas que provocan fenómenos dejan de ser un guion de pasos y pasan a un motor que simula el
mundo, y ese motor es **uno solo para todo Amoxtli**. El microscopio y el estereoscópico se quedan como están
(corregido el 21 dic 2026: su óptica sí pasa a Ollin, §8.5).

Idea en una línea: la pieza ya no dice «en el paso 6 el agua hierve»; dice «hay un vaso de vidrio con 10 mL de agua
sobre una flama azul» y Ollin calcula qué pasa. El Guíame deja de esperar toques y pregunta al mundo.

Dos clases de números, que nunca se mezclan:

- **Dato físico:** sale de una fuente abierta que se abrió y se leyó (lecciones 9 y 10). Sin fuente = «verificar».
- **Parámetro de calibración:** no existe en tablas (cuánto calor de la flama llega al vaso, qué tan rápido se enfría
  *este* vaso). Se marca «calibrar» y se mide en la escuela de Gato con el protocolo de §10.

**Mapa del documento**

| § | Qué | Estado en la versión 3 |
|---|---|---|
| 0 | Arquitectura: núcleo común e interfaz de los módulos | corregida (libros, transacción, unidades) |
| 1 y 2 | Módulo térmico: estado, datos con fuente, procesos y fórmulas | **rehecho el integrador**; entalpía; es el único que se implementa primero |
| 3 | Tiempo: paso fijo, determinista y acelerable (es del núcleo) | rehecho |
| 4 | API para las piezas, física visible y Guíame | nombres congelados (versión 1 de la API) |
| 5 | Pruebas del térmico: a mano, de propiedades, de regresión y de convergencia | ampliada |
| 6 | Plan de migración | actualizado |
| 7 | Qué emerge solo | sin cambio |
| 8 | Los demás módulos: química, mecánica, fluidos y, como esbozo, electricidad y óptica | corregidos mecánica y pH |
| 9 | Capa que enseña: historiales, gráficas y balance legible | corregida la compactación |
| 10 | Calibración en la escuela | ampliada (ambiente, T3 tapado, margen de error) |
| 11 | Blindaje, prototipo de rendimiento (medido) y rendimiento vigilado | rehecho |
| 12 | Límites declarados de cada módulo | actualizados |
| 13 | Versionado de la interfaz, la API, los datos y la calibración | nuevo |
| 14 | Validación contra experimentos, con margen de error | nuevo |
| 15 | Inspector de depuración (`?ollin=1`) | nuevo |
| 16 | Ollin en una página (para quien hace piezas) | nuevo |
| 17 | Respuesta a la revisión de B | nuevo |
| 18 | Pendientes (los cambios opcionales) | nuevo |
| 19 | Fase 1 construida: qué hay, diferencias con el diseño y qué falta | nuevo (16 dic) |

---

## 0. Arquitectura: un núcleo y módulos que se enchufan

### 0.1 Qué hace el núcleo (y qué no)

El núcleo **no sabe física**. No conoce la palabra «temperatura» ni «fuerza». Hace seis cosas, iguales para todos:

| Servicio | Qué hace |
|---|---|
| **Tiempo** | paso fijo contado con enteros, acumulador, aceleración, freno y pausa (§3) |
| **Estado** | registro de entidades (objetos, contenidos, fuentes, depósitos) y sus casillas en arreglos de tamaño fijo; se recorre siempre por índice, nunca por las llaves de un objeto |
| **Semilla** | el único generador de azar, guardado en el estado |
| **Eventos** | cola ordenada: cada evento **una vez por ocurrencia**, con el número de paso. Los eventos de umbral llevan histéresis declarada (§4.3) |
| **Libros de conservación** | toda cantidad que se conserva (masa por sustancia, **energía**, carga) vive en casillas de un libro y solo se mueve con un asiento: de dónde, a dónde, cuánto y por qué. Los libros son acumuladores por (origen, destino, motivo) en arreglos fijos; el motivo es un número. De ahí salen el balance legible (§9) y la revisión de que todo cuadra (§11) |
| **Transacción** | cada paso se calcula sobre una copia del estado (doble búfer) y se confirma solo si pasa los invariantes (§11.2) |
| **Guardar y repetir** | el estado se guarda con un codificador propio (los 8 bytes de cada número; `JSON.stringify` pierde NaN, infinito y −0). Además guarda la bitácora de acciones de la mano, **cada una con el número de paso en que entró**. Estado inicial + semilla + bitácora = la misma práctica, paso por paso |

Más dos servicios de apoyo: **historiales** (§9) y **blindaje** (§11).

### 0.2 Interfaz de un módulo (definida desde ahora)

Un módulo es un archivo que exporta un objeto con esta forma. El núcleo solo conoce esta forma.

```
export const modulo = {
  id: "termico",  version: "1.0.0",  interfaz: 1,   // versión propia y versión de la interfaz núcleo–módulo que usa (§13)
  requiere: [],                      // módulos cuyas casillas lee (el núcleo revisa que estén y el orden)
  libros: {                          // cantidades conservadas: una casilla por entidad, en la unidad guardada (SI)
    energia: { unidad: "J" },                       // entalpía de cada cuerpo y de cada contenido (§1.5)
    masa:    { unidad: "kg", porSustancia: true, noNegativa: true },
  },
  campos: {                          // lo demás que agrega a cada entidad: unidad guardada (SI), inicial y rango válido
    potencia_flama: { unidad: "W", inicial: 0, min: 0, max: 5000 },
  },
  derivadas: {                       // no se guardan: se calculan del estado y nadie las escribe
    temperatura: { unidad: "K", min: 1, max: 5000, lectura: "°C" },
  },
  subpasos: 1,                       // en cuántas partes iguales divide el paso del núcleo (mecánica: 10)
  datos: "datos/termico.json",       // tabla con fuente o «verificar», con su versión, más su calibración
  acciones: { },                     // lo que la mano puede hacer en este módulo (regla M2)
  armar(ctx) { },                    // registra sus cuentas (origen, destino, motivo): nada se reserva dentro del paso
  paso(ctx, dt) { },                 // lee el estado; escribe solo sus campos y solo mueve cantidades con ctx.mover()
  eventos: {                         // los que puede emitir; los de umbral declaran su histéresis (§4.3)
    hierve: { umbral: true, entra_pasos: 4, sale_pasos: 20, atencion: true },
    se_seca: { atencion: true },
  },
  vista(ctx, id) { },                // números ya digeridos para la física visible (§4.1)
  invariantes(ctx) { },              // revisiones propias (§11)
  culpables(ctx) { },                // si un paso falla: qué entidad lo causó (§11.2)
  limites: [ ],                      // simplificaciones y cuándo dejan de valer (§12), legibles por la ficha
};
```

**Unidades (una sola convención).** Lo que se **guarda** va siempre en SI: kg, K, J, W, m, m², m³, Pa, s, mol. Lo que
las piezas **leen y escriben** por la API va en unidades de laboratorio (°C, g, mL, cm², kPa), y el nombre lo dice:
`masa_g`, `temperatura_C`, `volumen_mL`. La conversión vive en un solo lugar (la frontera de la API, §4). Las tablas
de este documento muestran las dos columnas.

Lo que el núcleo le presta al módulo (`ctx`):

- `ctx.leer(id, campo)` y `ctx.escribir(id, campo, valor)`: escribir solo en campos propios (un dueño por casilla).
- `ctx.cuenta(libro, de, a, motivo)` (al armar) y `ctx.mover(cuenta, cantidad)` (en el paso): la **única** forma de
  mover masa, energía o carga. Nunca deja en negativo una casilla que no puede serlo y devuelve lo que de verdad movió.
  **Si varios procesos piden de la misma casilla en el mismo paso y no alcanza** (evaporar y verter a la vez), no gana
  el primero: los pedidos se juntan y se reparten en proporción a lo pedido.
- `ctx.emitir(evento, id, datos)`, `ctx.azar()` (el de la semilla), `ctx.dato(tabla, id, propiedad)`.
- `ctx.exp(x)`, `ctx.ln(x)`, `ctx.potencia(x, y)`: las funciones matemáticas del núcleo. Un módulo **no usa** `Math.exp`,
  `Math.log`, `Math.pow`, `**` con exponente no entero ni las trigonométricas de `Math` (§3). Lo vigila
  `revisar-duenos.mjs`.

### 0.3 Cómo se hablan los módulos sin conocerse

Los módulos **no se llaman entre sí**. Se comunican por casillas comunes del estado y por los libros:

| Casilla o libro común | Dueño (quien escribe) | Quién la lee |
|---|---|---|
| Masa por sustancia y fase de cada contenido | el núcleo, por `ctx.mover` (la pide cualquiera) | todos |
| Entalpía de cada cuerpo y contenido (libro `energia`) | el núcleo, por `ctx.mover`. Le asienta calor quien lo produzca: flama, reacción, resistencia eléctrica, fricción | térmico (reparte el calor y deriva la temperatura) |
| `temperatura` (derivada de la entalpía y la composición; nadie la escribe) | — | química (rapidez), eléctrico (resistencia), fluidos (densidad) |
| `posicion`, `velocidad`, `angulo` | mecánica; o la mano mientras sostiene el objeto | térmico (zona de flama), fluidos, óptica |
| `fuerza_externa_N` de cada cuerpo (se suma y se borra) | fluidos (empuje, presión), la mano | mecánica |
| `presion` y `humedad` del ambiente (salen de `calibracion.json`, sin valor por omisión) y presión de cada recipiente | fluidos (hoy, el valor del ambiente) | térmico (punto de ebullición, evaporación) |
| Moles por especie, `pH` | química | física visible (color), Guíame |

Así, cuando entre la química, el calor de una neutralización llega al líquido como un asiento de energía, sin que el
térmico cambie una línea: en su turno, el térmico ve más entalpía y la reparte. Lo mismo el foco que se calienta (eléctrico) o la balanza que baja al evaporarse el agua
(mecánica lee la masa).

**Orden dentro de un paso**, fijo: copiar el estado → acciones de la mano anotadas para ese paso → mecánica → fluidos →
electricidad → química → térmico → óptica → eventos → invariantes → confirmar (o descartar, §11.2) → historiales.
Un módulo ausente se salta.

**La combustión** es el caso que cruza módulos. En la primera entrega el térmico trae su flama (§2.1) como fuente de
calor. Cuando entre la química, la combustión pasa a ser una reacción más (§8.1) que llena las mismas casillas
(`potencia_W`, `tipo_de_flama`, `hollin`), y la flama interna del térmico se apaga con un interruptor. Las piezas no
se enteran.

### 0.4 Reglas para que un módulo entre sin tocar el núcleo

- **N1** El núcleo no importa ningún módulo ni nombra magnitudes físicas. Lo vigila `revisar-duenos.mjs`.
- **N2** Un dueño por casilla: el núcleo rechaza en depuración la escritura en un campo ajeno.
- **N3** Toda cantidad conservada vive en un libro y se mueve con `ctx.mover`; nunca sumando a mano. La energía
  también: por eso la temperatura no es una casilla, es una cuenta (§1.5).
- **N4** Un módulo nuevo entra con su tabla de datos con fuente, sus pruebas a mano, sus invariantes y sus límites.
  Sin las cuatro cosas no se enchufa.
- **N5** La prueba de que la interfaz alcanza: desde la fase 1, la suite del núcleo enchufa un **módulo de juguete**
  (un reloj de arena: mueve granos de una casilla a otra) junto al térmico. Si para eso hubiera que tocar el núcleo, la
  interfaz está mal y se corrige antes de seguir.

### 0.5 Archivos

| Archivo | Qué | Dueño |
|---|---|---|
| `kit/ollin/nucleo.js` | núcleo (sin three, sin DOM; corre en node) | A |
| `kit/ollin/termico.js` + `kit/ollin/datos/termico.json` | módulo térmico y su tabla | A |
| `kit/ollin/datos/calibracion.json` | lo medido en la escuela, con fecha y quién midió (§10) | A, con medidas de Gato |
| `kit/ollin/quimica.js`, `mecanica.js`, `fluidos.js`, `electricidad.js`, `optica.js` | después, uno por uno | A |
| `kit/fenomenos.js`, `kit/grafica.js` | física visible y gráficas (con three o lienzo) | A |
| `kit/ollin/mates.js` | exponencial, logaritmo y potencia propias (§3) | A |
| `kit/ollin/inspector.js` | inspector de depuración; solo se carga con `?ollin=1` (§15) | A |
| `kit/ollin/prototipo/` | prototipo de rendimiento (§11.3). **No es el motor** y ninguna pieza lo carga | A |
| `docs/ollin-piezas.md`, `docs/validacion-ollin.md`, `docs/ollin-cambios.md` | guía y referencia generada (§16), resultados de validación (§14) y registro de cambios (§13). Nacen con la fase 1 | A |

---

## 1. Módulo térmico · modelo de estado

### 1.1 Objeto

Un objeto es un cuerpo con **una sola temperatura** (modelo de capacidad concentrada). Vaso, cápsula, tubo de ensayo,
alambre, tela de asbesto, tripié, cañón del mechero, termómetro, cerillo.

| Propiedad | Se guarda en | La pieza la lee o la da en | Nota |
|---|---|---|---|
| `id` | — | — | el mismo del nodo del GLB (`capsula`, `mechero_canon`) |
| `material` | id de §1.4 | — | da calor específico, conductividad, emisividad y límites |
| `masa` | kg | g | del cuerpo vacío (de la ficha del modelo real; si no se pesó, «verificar») |
| `energia` (entalpía) | J | — | **la casilla conservada** (libro `energia`, §1.5) |
| `temperatura` | K, derivada | °C | una por cuerpo; se calcula de la entalpía, nadie la escribe |
| `area_aire` | m² | cm² | superficie que da al aire (enfriamiento y radiación) |
| `contenido` | ver 1.2 | — | solo los recipientes |
| `capacidad` | m³ | mL | solo los recipientes |
| `posicion` | m (x, y, z) | m | la pone la página (la mano lo mueve); el motor solo la lee |
| `cercania_flama` | 0 a 1 por zona | — | la calcula el motor con la posición y la flama; es continua (§2.1) |
| `contactos` | lista | — | con qué toca y por cuánta área (§1.3) |
| `hollin` | kg | mg | depósito acumulado (lo pinta la física visible) |
| `daño` | ninguno · agrietado · quemado | — | irreversible, como en la vida real |

### 1.2 Contenido (por sustancia y fase)

Dentro de un recipiente la masa se guarda **por sustancia y por fase** (en kg; la pieza lee gramos). Nada se crea ni se
pierde: lo que sale de una casilla entra a otra o a `ambiente`.

| Casilla | Ejemplo (como lo lee la pieza) | Qué la mueve |
|---|---|---|
| `liquido[s]` | agua 50 g, etanol 10 g | calentar, evaporar, verter |
| `disuelto[s]` | sal 10 g | disolver, cristalizar |
| `solido[s]` | arena 20 g, cristales de sal 4.6 g | asentarse, filtrar, cristalizar |
| `suspendido` | fracción 0–1 de los sólidos | agitar, reposar |
| `vapor_salida[s]` | g/s que se van en este paso | evaporar, hervir (lo lee la física visible) |
| `energia` (entalpía) | J | **una sola casilla para todo el contenido**: al verter, evaporar o disolver, la energía viaja con la masa en el mismo movimiento (§1.5) |
| `temperatura` | °C, derivada | el líquido es un cuerpo aparte de su recipiente |
| `capa_fondo` | entalpía y masa de la capa | solo si el líquido está quieto y se calienta del fondo (§2.7): es un segundo nodo |

Hoy `kit/mezcla.js` ya guarda `partes` (mL), `solidos`, `disuelto`, `cristales` y `temperatura`. El motor conserva esa
forma hacia afuera (en gramos y °C; el volumen se deriva con la densidad) para que `liquido.js` siga dibujando igual.

### 1.3 Contacto y ambiente

- **Contacto:** par de cuerpos + área (m²; la pieza da cm²) + tipo (`apoyado`, `dentro`, `sumergido`, `pinza`). Lo crea
  la página cuando la mano pone una cosa sobre otra; lo quita cuando la levanta.
- **Ambiente:** temperatura del aire, presión, **humedad relativa (0–1)** y corriente de aire (0–1).
  **Presión y humedad no tienen valor por omisión:** salen de `calibracion.json` (§10, T9). Si faltan, el mundo no se
  arma y la falla sale en las pruebas, no frente al alumno. Una escuela en altura no debe ver «100 °C» por descuido.
  La presión cambia el punto de ebullición (§2.3): es un ajuste del laboratorio, no un caso programado.
- **Fuente de calor:** la flama (§2.1), una parrilla, el Sol. Entregan watts a los cuerpos según su cercanía. Son
  depósitos del libro de energía: lo que dan queda asentado.
- **Depósitos:** `ambiente`, cada fuente, `estante` (de donde sale lo que la mano agrega) y `cuarentena` (§11.2).
  Tienen casilla en cada libro, sin límite. Por eso la suma de **todas** las casillas de un libro no cambia nunca.

### 1.4 Tabla de datos (cada valor con su fuente)

Fuentes abiertas el 15 dic (todas respondieron y se leyó el valor en la página):

- **[N]** NIST Chemistry WebBook · agua `webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=4` (y `Mask=2`) ·
  etanol `ID=C64175&Mask=4` y `Mask=2` · propano `ID=C74986&Mask=1` · butano `ID=C106978&Mask=1` ·
  cloruro de sodio `ID=C7647145&Mask=2`.
- **[O]** OpenStax, *University Physics Volume 2* (CC BY), cap. 1: tabla 1.3 (calores específicos,
  `openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry`), tabla 1.4
  (fusión y vaporización, `…/1-5-phase-changes`) y tabla 1.5 (conductividades, `…/1-6-mechanisms-of-heat-transfer`).
- **[Q]** OpenStax, *Chemistry 2e* (CC BY): apéndice G (entalpías de formación; el 15 dic se volvió a abrir y se leyó
  H₂O(g) −241.82, H₂O(l) −285.83, CO₂(g) −393.51 y C₃H₈(g) −103.8 kJ/mol; el butano no viene) y tabla 11.2
  (constante de elevación del punto de ebullición del agua; la abrió B, revisión F3).
- **[R]** Rard, LLNL, UCRL-TR-207054: salmuera saturada hierve a 107.7 ± 0.1 °C a 0.98 atm (lo abrió B, revisión F3;
  A no lo volvió a abrir).
- **[NOM]** NOM-016-CRE-2016, tabla 13 (DOF, 29 ago 2016; la abrió B). El texto del DOF viene mal formateado y hay un
  acuerdo modificatorio posterior sin revisar: **confirmar la tabla en el PDF** antes de fijar el valor.
- **[IF97]** IAPWS, «Revised Release on the IAPWS Industrial Formulation 1997 for the Thermodynamic Properties of
  Water and Steam», R7-97(2012) (`iapws.org`). El 15 dic se abrió la página y se bajó el PDF, pero **no se pudo leer
  su texto**: los coeficientes de la región 4 quedan **«verificar»** hasta copiarlos con el PDF a la vista.
- **[P]** PubChem (PUG-View): propano CID 6334, butano 7843, etanol 702, cloruro de sodio 5234, sacarosa 5988. Entre
  paréntesis, la referencia que PubChem atribuye.
- **[L]** LibreTexts, «Flame Tests», tabla 1 (CC BY-NC-SA).
- **[S]** SCHOTT, DURAN, «Technical details» (`schott.com/en-gb/products/duran-p1000368/technical-details`).
- **[F]** Flinn Scientific y **[A]** Arizona State University: ya citadas y leídas en
  `plantilla/modelos/mechero/datos.json` (fuentes S1 y S2 de ese archivo; hoy no se volvieron a abrir).

**Sustancias**

| Sustancia | Propiedad | Valor | Fuente |
|---|---|---|---|
| Agua | calor específico (líquido, 15 °C) | 4186 J/(kg·°C) | [O] t. 1.3 |
| Agua | punto de ebullición a 1 atm | 100.0 °C (373.17 ± 0.04 K) | [O] t. 1.4 · [N] |
| Agua | calor latente de vaporización | 2256 kJ/kg | [O] t. 1.4 |
| Agua | calor latente de fusión · punto de fusión | 334 kJ/kg · 0.00 °C | [O] t. 1.4 |
| Agua | presión de vapor, de 273.15 a 647 K, **una sola ecuación** | IAPWS-IF97, región 4 (10 coeficientes) | [IF97]; coeficientes **verificar** al copiarlos. Prueba de la copia: los tres valores de comprobación de su tabla 35 |
| Agua | presión de vapor (344–373 K) — mientras no esté IF97 | log₁₀ P(bar) = 5.08354 − 1663.125 / (T(K) − 45.622) | [N] (Bridgeman y Aldrich, 1964) |
| Agua | presión de vapor (273–303 K) — mientras no esté IF97 | A 5.40221 · B 1838.675 · C −31.737 | [N] (misma referencia). **Entre 303 y 344 K (30 a 71 °C) estos dos tramos dejan un hueco**, justo donde se calienta |
| Agua | presión de vapor (255.9–373 K), un solo tramo, menos fino | A 4.6543 · B 1435.264 · C −64.848 (bar, K) | [N] (Stull, 1947; leído el 15 dic). Lo usa el prototipo; da 373.60 K a 1 atm (0.45 K de más) |
| Agua | entalpía de formación: líquido · gas (25 °C) | −285.83 · −241.82 kJ/mol → evaporar a 25 °C cuesta 44.01 kJ/mol = **2443 kJ/kg** | [Q] G (calculado aquí) |
| Agua | elevación del punto de ebullición, K_b | 0.512 °C·kg/mol | [Q] t. 11.2 |
| Salmuera saturada | punto de ebullición medido | 107.7 ± 0.1 °C a 0.98 atm | [R] |
| Agua | vapor: calor específico (100 °C, presión constante) | 2020 J/(kg·°C) | [O] t. 1.3 |
| Agua | hielo: calor específico | 2090 J/(kg·°C) | [O] t. 1.3 |
| Agua | conductividad | 0.6 W/(m·°C) | [O] t. 1.5 |
| Agua | densidad | 998.2 kg/m³ a 20 °C; 958.4 a 100 °C | [O1] t. 14.2 (§8) |
| Etanol | calor específico | 2450 J/(kg·°C) | [O] t. 1.3 |
| Etanol | punto de ebullición | 78.3 °C (351.5 ± 0.2 K) | [O] t. 1.4 · [N] |
| Etanol | calor latente de vaporización | 854 kJ/kg | [O] t. 1.4 |
| Etanol | presión de vapor (292.77–366.63 K) | A 5.24677 · B 1598.673 · C −46.424 (bar, K) | [N] (Ambrose y Sprake, 1970) |
| Etanol | calor de combustión (líquido) | −1367.6 ± 0.3 kJ/mol | [N] (Chao y Rossini, 1965) |
| Etanol | punto de inflamación (copa cerrada) | 13 °C | [P] (NFPA, 14.ª ed.) |
| Etanol | temperatura de autoignición | 363 °C | [P] (NFPA, 14.ª ed.); ICSC dice 400 °C |
| Etanol | densidad · masa molar | 0.7893 g/cm³ a 20 °C · 46.07 g/mol | [P] (CRC, 95.ª ed.) · [P] |
| Sal (NaCl) | solubilidad en agua a 25 °C | 36.0 g por 100 g de agua | [P] (CRC, 94.ª ed.); ya está en `sustancias.json` |
| Sal (NaCl) | solubilidad en agua hirviendo | 1 g en 2.6 mL → 38.5 g por 100 mL → **40.1 g por 100 g de agua** (100 mL de agua a 100 °C pesan 95.84 g, [O1] t. 14.2) | [P] (Merck Index, 2013). Supone que los mL se miden en caliente: **verificar** con T7 |
| Sal (NaCl) | punto de fusión | 800.7 °C | [P] (CRC, 94.ª ed.) |
| Sal (NaCl) | densidad | 2.17 g/cm³ (25 °C) | [P] (CRC, 94.ª ed.) |
| Sal (NaCl) | calor específico del sólido | 50.50 J/(mol·K) a 298 K → 0.864 J/(g·K) | [N] (Shomate, Chase 1998, válido de 298 a 1073 K; calculado aquí, §5.7; masa molar 58.44 g/mol, [P]) |
| Sal (NaCl) | color en la flama (sodio) | «strong, persistent orange» (naranja intenso) | [L] |
| Azúcar (sacarosa) | solubilidad en agua a 25 °C | 200 g por 100 mL → 200.6 g por 100 g de agua (agua a 25 °C: 997 kg/m³, **verificar**; la diferencia es menor que la del dato) | [P] (ICSC) |
| Azúcar (sacarosa) | al calentar | se descompone entre 160 y 186 °C (320–367 °F); no hierve | [P] (NIOSH, OSHA; CRC: 185.5 °C) |
| Arena | calor específico | 840 J/(kg·°C) (como «concreto, granito») | [O] t. 1.3 (aproximación) |
| Arena | densidad | 2.6 g/mL | **verificar** (ya marcado en `sustancias.json`) |
| Propano | calor de combustión **superior** (gas; el agua producida queda líquida) | −2219.2 ± 0.46 kJ/mol | [N] (Pittam y Pilcher, 1972) |
| Propano | calor de combustión **inferior** (el agua sale como vapor: es el de una flama abierta) | 2219.2 − 4 × 44.01 = **2043.2 kJ/mol = 46.33 kJ/g** | calculado aquí con [N] y [Q] G; el valor de tabla del inferior: **verificar** |
| Propano | límites de inflamabilidad en aire | 2.1 % a 9.5 % en volumen | [P] (NFPA, 13.ª ed.) |
| Propano | temperatura de autoignición | 450 °C | [P] (NFPA, 13.ª ed.; ICSC) |
| Butano | calor de combustión superior (gas) · inferior | −2877.5 ± 0.63 kJ/mol · 2877.5 − 5 × 44.01 = 2657.4 kJ/mol = 45.72 kJ/g | [N] (Pittam y Pilcher, 1972) · calculado aquí |
| Butano | temperatura de autoignición | 287 °C (NFPA) o 365 °C (ICSC): las fuentes no coinciden | [P]; **verificar** cuál usar |
| Gas LP de la escuela | proporción propano/butano | propano 60 % mínimo en volumen; butanos 40 % máximo | [NOM] (confirmar en el PDF). Es un intervalo, no una mezcla exacta: el gasto medido en T8 sigue haciendo falta |
| Aire | calor específico (presión constante) | 1015 J/(kg·°C) | [O] t. 1.3 |
| Aire | conductividad | 0.023 W/(m·°C) | [O] t. 1.5 |
| Aire | oxígeno en volumen | 20.95 % | **verificar** (valor de libro, no abierto) |
| Colores de flama | Li rojo · K lila · Ca rojo naranja · Sr rojo · Ba verde pálido · Cu azul verdoso | — | [L] t. 1 |

**Materiales**

| Material | Calor específico J/(kg·°C) | Conductividad W/(m·°C) | Otros | Fuente |
|---|---|---|---|---|
| Vidrio (genérico) | 840 | 0.84 | — | [O] t. 1.3 y 1.5 (toda la tabla 1.5 es «cerca de 0 °C») |
| Vidrio de borosilicato (DURAN) | **verificar** (la página solo trae gráfica; mientras, 840) | 1.2 (a 90 °C) | densidad 2.23 g/cm³; se transforma a 525 °C; se ablanda a 825 °C | [S] |
| Cobre | 387 | 390 | funde a 1083 °C | [O] t. 1.3, 1.5 y 1.4 |
| Hierro, acero | 452 | 80 | — | [O] |
| Acero inoxidable | **verificar** | 14 | — | [O] t. 1.5 |
| Aluminio | 900 | 220 | funde a 660 °C | [O] |
| Madera (pinza, cerillo) | 1700 | 0.08–0.16 | temperatura de ignición: **verificar** | [O] |
| Porcelana (cápsula) | **verificar** | **verificar** | — | — |
| Nicromo (alambre), latón (cañón), tela de asbesto, hule (manguera) | **verificar** | **verificar** | — | — |
| Papel filtro | **verificar** | — | temperatura de ignición: **verificar** | — |

**Radiación y flama**

| Dato | Valor | Fuente |
|---|---|---|
| Constante de Stefan–Boltzmann | 5.67 × 10⁻⁸ W/(m²·K⁴) | [O] §1.6 |
| Emisividad: filamento de tungsteno · negro de carbón | 0.5 · 0.95 | [O] §1.6. La fuente dice «carbon black (printer toner)»; usar 0.95 para el hollín es una **suposición** nuestra |
| Emisividad de vidrio, porcelana y metal oxidado | — | **verificar**; mientras, 0.9 de prueba |
| Coeficiente de convección natural del aire · de la película de agua junto a una pared | 8 · 500 W/(m²·K) | valores típicos sin fuente abierta: **verificar**; los fija la calibración T3 |
| Flama azul, punta del cono interno | 1500 °C ([F]) · «about 1200 °C» ([A]) | `mechero/datos.json` |
| Interior del cono (gas sin quemar) | 300 °C | [F] |
| Flama amarilla: temperatura | — | **verificar** (no se encontró) |
| Temperatura a la que el metal empieza a verse rojo | — | **verificar** |
| Gasto de gas del mechero Humboldt H-5835 (g/h) o potencia | — | **verificar** (no está en lo leído del fabricante; medir, §5.1) |
| Presión atmosférica en la escuela | — | **verificar** (leer un barómetro o el dato del SMN) |

**Calibración (no son datos de tabla; se miden en la escuela)**

| Parámetro | Hoy | Cómo se calibra |
|---|---|---|
| `potencia_util_W`: watts que entran al recipiente con flama azul y gas abierto | 250 W (`POTENCIA_W` de `separacion.js`, marcado «verificar») | cronometrar 100 mL de agua de 20 a 90 °C (§5.1 al revés) |
| `h_aire` de cada recipiente (convección; la radiación se calcula aparte) | sale de τ = 240 s (`mezcla.js`) | T3 tapado (§10) |
| `k_e` (evaporación de la superficie) | — | diferencia entre T3 destapado y tapado |
| `h_pelicula` (película del líquido junto a la pared, §2.2) | 500 W/(m²·K) de prueba | diferencia de temperatura entre vaso y agua al calentar (T1 con dos termómetros) |
| `presion` y `humedad` del ambiente | — (sin valor por omisión) | T9 |
| `aire_primario_max`: fracción del aire necesario que mete el collarín abierto | — | ajustar hasta que el cambio amarilla → azul caiga donde cae hoy |
| Umbrales de flama calada y flama que sopla | los de `quemador.js` | se copian tal cual (§6, riesgo 1) |
| `sobrecalentamiento_golpe_C` (§2.7) | — | video de un tubo real; mientras, **verificar** |

### 1.5 Entalpía: la casilla que se conserva

En la versión 2 la temperatura era una casilla que el térmico escribía directo, y la energía guardada no vivía en
ningún lado. Eran dos contabilidades que podían separarse: al verter o evaporar, la masa se movía por un libro y su
energía no la acompañaba. Ahora:

- Cada cuerpo y cada contenido tiene **una casilla de entalpía H (J)** en el libro `energia`.
- Estado de referencia, fijo: **0 °C (T₀ = 273.15 K)**, agua líquida y sólidos a esa temperatura. H solo importa por
  sus diferencias; bajo 0 °C es negativa y no pasa nada.
- Entalpía por kilogramo de cada cosa:

| Qué | h (J/kg) |
|---|---|
| Sólido (el cuerpo de un vaso, arena, sal, lo disuelto) | c × (T − T₀) |
| Líquido | c_l × (T − T₀) |
| Vapor | c_l × (T_n − T₀) + L_v + c_v × (T − T_n), con T_n el punto de ebullición normal (el de la tabla de L_v) |
| Hielo | −L_f + c_h × (T − T₀) |

- H = Σ mᵢ × hᵢ(T) y C = Σ mᵢ × cᵢ (J/K). **La temperatura se deriva:** T = T₀ + H / C. Si hay líquido y H pasa de
  C × (T_eb − T₀), la temperatura es T_eb y lo que sobra está hirviendo (§2.3).

Lo que sale solo, sin código propio:

- **La meseta de ebullición:** H sigue subiendo, T no.
- **Verter y mezclar** es mover masa y su m × h(T) en el mismo movimiento. La prueba de 50.0 °C de §5.7 sale exacta.
- **El vapor se lleva su energía** en un solo asiento: m × h_vapor.
- **Evaporar en frío cuesta más que hirviendo**, como en la realidad: h_vapor(T) − h_líquido(T) =
  L_v + (c_l − c_v) × (T_n − T). A 25 °C: 2256 + (4.186 − 2.02) × 75 = **2418 kJ/kg**. Con las entalpías de formación
  ([Q] G) son 2443 kJ/kg: queda 1.0 % abajo sin agregar ningún dato. Se declara en §12.

No entra (límite, §12): el calor de disolución (la sal enfría un poco el agua al disolverse) y el calor de mezcla.

---

## 2. Módulo térmico · procesos y fórmulas

Todo en SI por dentro (J, W, kg, K, s, m², Pa); las piezas leen °C, g y mL (§0.2). Cada proceso es una función pura del
estado que mueve energía o masa de una casilla a otra con un asiento.

### 2.1 Combustión y calor de la flama

Reacciones: C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O · C₄H₁₀ + 6.5 O₂ → 4 CO₂ + 5 H₂O.

- **Aire necesario** (por volumen de gas, con 20.95 % de O₂): propano 5 / 0.2095 = 23.9; butano 6.5 / 0.2095 = 31.0.
  La mezcla exacta lleva 1 / (1 + 23.9) = **4.0 % de propano**: cae dentro de 2.1–9.5 % [P], como debe.
- **Gas:** `gasto` (g/s) = `gasto_max` × llave / 90.
- **Potencia química:** P_q (W) = gasto × calor de combustión **inferior** (en una flama abierta el agua sale como
  vapor y se lleva su calor). Propano: 2043.2 kJ/mol ÷ 44.10 g/mol = **46.33 kJ/g** (masa molar: [P]). 1 g de propano
  por minuto son **772 W**. Con el superior (50.32 kJ/g, 839 W) la eficiencia η de T8 saldría 8 % baja.
- **Aire primario:** λ = `aire_primario_max` × collarín / 90 (fracción del aire necesario que entra por las ventanas;
  el resto lo toma la flama de alrededor).
- **Tipo de flama, color, temperatura y hollín salen de λ y del gasto:**

| λ (aire primario) | Flama | Color | Temperatura de la zona caliente | Hollín |
|---|---|---|---|---|
| < λ₁ | luminosa, alta, ondulante | amarilla | **verificar** | sí: `hollin_g_s` = k_h × gasto × (1 − λ/λ₁) sobre lo que esté encima y frío |
| λ₁ a λ₂ | azul con cono interno | azul; cono azul verdoso | 1200–1500 °C en la punta del cono; 300 °C dentro del cono | no; el hollín ya depositado se quema si el cuerpo pasa de T_quema (**verificar**) |
| > λ₂ con poco gas | calada (arde dentro del tubo) | — | el cañón se calienta desde dentro | no |
| > λ₂ con mucho gas | sopla (se despega y se apaga) | — | — | sale gas sin quemar |

  λ₁, λ₂ y k_h son de calibración. Desde el 19 dic (térmico 1.4.0) los cortes son los mismos que usa la pieza del
  mechero: λ₁ = 0.25, λ₂ = 0.85 y «poco gas» = menos de 0.4 de llave, «verificar». La flama que sopla dura
  `sopla_apaga_s` (2.5 s) despegada de la boca antes de apagarse, y la calada entrega `factor_calada` (0.15) de la
  potencia de la azul: Ollin decide el tipo de flama y la pieza solo lo dibuja. El gas sin quemar (gramos en el aire cerca de la boca) se integra con el gasto y se
  ventila con el tiempo; si llega una flama cuando la fracción está entre 2.1 % y 9.5 %: llamarada. Hoy eso es «más de
  3 s de gas suelto».
- **Calor que llega a un cuerpo:** P = η × P_q. **η es continua con la posición**: cada zona (punta del cono, penacho,
  lado) tiene su η de calibración en el centro, y entre zonas se interpola en una franja de ancho declarado (1 cm de
  prueba). Con la mano temblando en la frontera la potencia cambia poco a poco, no a saltos. η × P_q con flama azul y
  recipiente sobre la tela debe dar `potencia_util_W`. Para un alambre delgado en la flama se usa convección:
  P = h_f × A × (T_flama − T), con h_f de calibración y T_flama interpolada igual.
- Lo que la flama entrega es un asiento del depósito `flama` al cuerpo; así aparece en el balance (§9.2).

### 2.2 Cómo se reparte el calor: toda la mesa a la vez

**Conductancias (W/K)**

- **A través de una pared** (vaso ↔ su líquido, tela ↔ cápsula): resistencias en serie,
  1/G = 1/(h_dentro × A) + d/(k × A) + 1/(h_fuera × A). La conducción sola (k × A / d, [O] ec. 1.9) ignora la película
  del líquido pegada a la pared. Vidrio de 1 mm con k = 1.2: k/d = 1200 W/(m²·K); con una película de agua de 500
  queda en **353**. La fórmula de la versión 2 daba 3.4 veces de más. Las h son de calibración.
- **Apoyos** (pinza ↔ tubo, tripié ↔ tela): un G de contacto calibrado.
- **Al aire, convección (Newton):** G_aire = h × A. h depende de la corriente de aire; es de calibración por recipiente.
- **Al aire, radiación: siempre encendida.** P = σ × e × A × (T⁴ − T_aire⁴), T en kelvin ([O] ec. 1.10). La versión 2
  la prendía «arriba de 400 °C», y era un error: con emisividad 0.9, aire a 22 °C y convección de 8 W/(m²·K)
  («verificar»), la radiación pesa desde el principio.

| Temperatura del cuerpo | Radiación (W/m²) | Convección (W/m²) |
|---|---|---|
| 50 °C | 169 | 224 |
| 100 °C | 602 | 624 |
| 200 °C | 2170 | 1424 |
| 400 °C | 10 091 | 3024 |

  Dentro del paso se usa linealizada: G_rad = σ × e × A × (T² + T_aire²) × (T + T_aire), con la T del inicio del paso
  (a 100 °C son 7.7 W/(m²·K), casi lo mismo que la convección). Cuesta dos multiplicaciones por cuerpo y no mete
  ningún escalón en la curva de enfriamiento. Consecuencia: el enfriamiento ya no es una exponencial con una sola τ
  (§10, T3).

**Integración: Euler implícito sobre la red completa**

La versión 2 avanzaba cada cuerpo por separado, con los vecinos congelados: lo que perdía uno no era lo que ganaba
el otro. Ahora se despejan las temperaturas nuevas de **todos** los cuerpos a la vez:

> (C/Δt + L) × T_nueva = (C/Δt) × T + P + G_aire × T_aire

- C: capacidades (J/K), en la diagonal. L: matriz de conductancias de los contactos (simétrica). P: fuentes (flama,
  y con signo menos lo que enfría la evaporación).
- **Cómo se resuelve:** la matriz es simétrica y definida positiva → factorización de Cholesky. Solo usa + − × ÷ y
  raíz cuadrada, que dan los mismos bits en todos los navegadores (§3). La mesa de la separación es un sistema de
  12 × 12. Con más de unos 20 cuerpos, la mesa se parte en **islas** (grupos de cuerpos que se tocan) y se resuelve
  cada una (§11.3).
- **Cada flujo se asienta:** Q = G × (T_a − T_b)_nueva × Δt pasa por `ctx.mover`. Lo que sale de un cuerpo entra al
  otro: la energía se conserva **por construcción**, aunque la solución tenga redondeo. La entalpía solo cambia por
  asientos y la temperatura se vuelve a derivar de ella.
- **Estable con cualquier Δt:** no oscila ni con un alambre de 0.1 g ni con una lámina de cobre en agua.
- **Los contenidos que hierven** entran fijos en T_eb (§2.3).

Las tres cuentas de la revisión, rehechas (Δt = 50 ms; las reproduce el prototipo):

| Caso | Versión 2 | Solución exacta | Versión 3 (implícito) |
|---|---|---|---|
| Vaso de vidrio (16.8 J/K, 100 °C) y su agua (41.86 J/K, 20 °C), G = 6 W/K, a los 10 s | 43.37 y 42.85 °C; **sobran 5.09 J** | 43.29 y 42.76 °C (equilibrio: 42.91) | 43.32 y 42.75 °C; 0 J |
| Lámina de cobre (7.7 J/K, 127 °C) y agua (209.3 J/K, 27 °C), G = 3900 W/K, **un paso** | el agua salta a 87.6 °C: **aparecen 11 916 J** | los dos a 30.55 °C | cobre 34.09, agua 30.42 °C; 0 J |
| Alambre (0.037 J/K, 1000 °C) y cápsula (40 J/K, 22 °C), G = 0.05 W/K, un paso | 936.10 y 22.06 °C; sobran 0.08 J | 936.10 y 22.06 °C | 938.10 y 22.06 °C; 0 J |

**Lo que cuesta en exactitud (y se declara).** Euler implícito es de primer orden: suaviza de más lo que pasa rápido.
El error es de alrededor de Δt / (2τ) del cambio.

- Enfriamiento con τ = 240 s, a los 240 s: 0.0031 °C de más (0.006 %). Con Δt a la mitad, 0.0015; a la cuarta parte,
  0.0008: baja a la mitad cada vez, como promete el método (prueba de convergencia, §5.8).
- Un cuerpo con τ = 1 s (un alambre): al segundo le queda 37.7 % de la diferencia en vez de 36.8 %.
- Lo que es más rápido que el paso (el caso del cobre, τ = 2 ms) llega al equilibrio en dos o tres pasos en vez de
  en milisegundos: el camino no se ve, pero el final y la energía están bien. Nadie lo distingue a 20 pasos por segundo.

No se adoptó la alternativa «par por par con la solución exacta de dos cuerpos»: conserva, pero el resultado depende
del orden de los pares.

### 2.3 Calentamiento y ebullición con calor latente

- **Mientras no hierve**, la temperatura sale de la entalpía (§1.5): T = T₀ + H / Σ(mᵢ × cᵢ), con el líquido y lo
  disuelto.
- **T_eb no es constante.** El líquido hierve cuando la suma de las presiones de vapor de lo que contiene iguala la
  presión del ambiente: Σ xᵢ × γᵢ × P_vapor,ᵢ(T_eb) = P. Con agua sola es la ecuación de la presión de vapor al revés.
- **La meseta sale sola.** En la solución de §2.2 el contenido que hierve entra fijo en T_eb. Los asientos del paso
  dejan su entalpía por encima de C × (T_eb − T₀); lo que sobra se va como vapor: m = exceso / L_v, y ese vapor se
  lleva m × (c_l × (T_eb − T₀) + L_v) en un asiento de masa y otro de energía. No hay un caso especial «en T_eb la
  temperatura se queda fija».
- Si al resolver otro contenido llega a T_eb, se fija y el paso se vuelve a resolver (máximo 3 vueltas, número fijo).
- **Sal y azúcar suben el punto de ebullición.** Lo disuelto no se evapora, pero baja la fracción molar del agua:
  x_agua = n_agua / (n_agua + i × n_soluto), con i = 2 para la sal (dos iones) y 1 para el azúcar. Es la misma
  ecuación de arriba; no hay código aparte.

| Mezcla | x del agua | T_eb sube (cuenta ideal, a 1 atm) | Referencia |
|---|---|---|---|
| 5 g de sal en 100 g de agua | 0.970 | 0.9 °C | con K_b ([Q] t. 11.2): 0.9 °C |
| 10 g en 50 g (la prueba 5.3, al empezar) | 0.890 | **3.3 °C** | con K_b: 3.5 °C |
| Saturada (36 g en 100 g) | 0.818 | **5.7 °C** | con K_b: 6.3 °C. Medido [R]: 107.7 °C a 0.98 atm, unos 8.3 °C arriba del agua sola |

  En la práctica de separación el termómetro ya no marca 100.0 °C mientras se evapora la salmuera: sube de 103 a
  106 °C conforme se concentra. La cuenta ideal se queda unos 2.6 °C corta al saturar: límite declarado (§12) y caso
  de validación (§14).
- **Mezclas de líquidos (agua con alcohol).** La cuenta ideal (γ = 1) falla hasta por 10 °C y no tiene azeótropo
  (revisión F2). Regla: **cada par de líquidos lleva sus coeficientes de actividad con fuente** en la tabla de datos;
  sin ellos el par se marca «no se simula». Hoy el par agua–etanol **no tiene coeficientes con fuente abierta
  («verificar»)**: la mezcla se calienta y se evapora más del volátil, pero la ficha dice que la temperatura de
  ebullición y la composición del vapor son solo una tendencia, y no se hace una práctica de destilación sobre eso.

### 2.4 Evaporación (sin hervir)

ṁ = k_e × A_superficie × (P_vapor(T) − humedad × P_vapor(T_aire)) × (1 + corriente). `humedad` es del ambiente y sale
de la calibración (§1.3). El vapor se lleva ṁ × h_vapor(T) del líquido en un asiento (§1.5): por eso el líquido que se
evapora se enfría, y en frío le cuesta más que hirviendo. k_e es de calibración: un vaso con agua al aire no debe bajar a la vista
en una clase. Con etanol, P_vapor es mucho mayor y sí se nota: mismo código.

### 2.5 Disolución y cristalización

- Capacidad: m_max = solubilidad(T) × m_agua / 100, con la solubilidad **siempre en gramos por 100 g de agua** (nunca
  por 100 mL: el agua caliente pesa menos). Solubilidad(T) se interpola entre los puntos con fuente (sal: 36.0 a 25 °C
  y 40.1 a 100 °C; este último «verificar», §1.4).
- **Disolver:** d m_disuelto/dt = k_d × (1 + agitación) × (1 − m_disuelto / m_max) × m_sólido. Agitar o calentar lo
  apura; al llegar a m_max ya no entra más y el resto se queda en el fondo (saturada).
- **Cristalizar:** si m_disuelto > m_max (porque se evaporó agua o se enfrió), el exceso pasa a `solido` como cristales.
  Es lo que ya hace `cristalizar()` de `mezcla.js`.
- Al secarse, todo lo disuelto queda como costra. La masa se conserva al miligramo.

### 2.6 Lo que pasa cuando se acaba el líquido

Sin líquido, el calor entra solo al recipiente y a la costra: C es pequeña y la temperatura sube rápido (hoy es un tope
fijo de 300 °C). Con eso: la sal salta («crepita», calibración), el azúcar pasa de 160 °C y se quema, el vidrio pasa de
su límite o recibe agua fría estando caliente y se agrieta (umbral: **verificar**), la porcelana aguanta.

**Casi seco.** Con miligramos de líquido la capacidad tiende a cero y cualquier cociente se dispara. Regla: por debajo
de **1 mg** de líquido el contenido se da por seco. Ese residuo sale al ambiente con un asiento propio («residuo al
secarse»), y la entalpía que quede pasa a la costra o al recipiente con otro. Lo que se deja de cobrar es a lo más
1 mg × L_v = 2.3 J, y queda a la vista en el balance.

### 2.7 Hervor violento (líquido quieto calentado solo del fondo)

El líquido de un tubo se parte en dos capas: `capa_fondo` (la que recibe la flama) y el resto. Se mezclan con un
coeficiente que depende de la agitación (mover el tubo en la flama, inclinarlo, perlas de ebullición).

- Quieto y vertical: mezcla baja → la capa del fondo pasa de T_eb sin burbujear (sobrecalentada).
- Si el exceso pasa de `sobrecalentamiento_golpe_C`: evento **«proyecta»**. Se evapora de golpe la masa
  m_fondo × c × ΔT_exceso / L_v y empuja hacia la boca una fracción del líquido de arriba. Sale en la dirección del
  tubo: la página decide si había alguien enfrente.
- Tubo inclinado y en movimiento: mezcla alta → hierve parejo, sin evento. Es la técnica de la práctica «Calentar un
  tubo de ensayo» de C, pero como consecuencia y no como regla.

---

## 3. Tiempo (núcleo): paso fijo, determinista y acelerable

- **Paso fijo:** Δt = 50 ms de tiempo del mundo (20 pasos por segundo). La física visible interpola entre pasos.
  Un módulo que necesite más detalle divide el paso en partes iguales (`subpasos`, §0.2): la mecánica usa 10 (5 ms).
- **El tiempo se cuenta con enteros.** El reloj del mundo es `paso × Δt`, con `paso` entero; nunca se suma 0.05 cada
  vez (sumando, a la hora de mundo el reloj marca 3600.000000004331 s). `__t`, «durante 10 s» (= 200 pasos) y los
  historiales usan el número de paso.
- **Determinista:** el estado después de N pasos es siempre el mismo, en cualquier aparato. Para eso:
  - el motor no lee `performance.now()`, `Date` ni `Math.random()`; lo aleatorio (dónde nace la burbuja, cuándo salta
    la sal) usa un generador con semilla guardado en el estado;
  - cuerpos, contactos y cuentas viven en **arreglos y se recorren por índice**. Nunca por las llaves de un objeto: si
    un id parece número («1», «2»), JavaScript lo recorre primero y en orden numérico;
  - **funciones matemáticas propias.** La norma del lenguaje deja libre la aproximación de `Math.exp`, `Math.log`,
    `Math.pow`, `Math.sin` y demás; + − × ÷ y la raíz cuadrada sí están fijadas bit a bit (IEEE 754; JavaScript no
    fusiona multiplicación y suma). El núcleo trae su exponencial, su logaritmo y su potencia, hechas solo con esas
    operaciones (transcripción de `e_exp.c`, `e_log.c` y `e_pow.c` de FreeBSD, licencia libre con aviso; es el mismo
    algoritmo de `@stdlib`, que la revisión propone reusar: se decide al implementar). Lo medido está en §11.3;
  - **las acciones de la mano entran solo al inicio de un paso**, y la bitácora guarda el **número de paso** en que
    entró cada una, no los milisegundos. Repetir la bitácora no puede caer un paso antes o después.
- **Acumulador:** cada cuadro la página da los ms reales; el motor acumula `ms × factor` y da los pasos enteros que
  quepan. Un cuadro trabado no adelanta de golpe: tope de 250 ms reales, como `kit/reloj.js`. Un cel lento da menos
  pasos por cuadro, pero llega al mismo estado.
- **Pestaña oculta: el mundo se pausa** y el reloj de la práctica lo dice («en pausa»). Una práctica de «déjalo
  enfriar 10 minutos» no avanza si el alumno cambia de aplicación; al volver sigue donde iba.
- **Si el paso tarda más que el tiempo real** (cel muy lento, mesa muy grande): el mundo corre en **cámara lenta** y
  se avisa. Nunca se saltan pasos ni se cambia Δt. Con el tiempo acelerado, baja el factor.
- **Acelerar («calentar 5 minutos»):** `mundo.adelantar(300)` pone una meta de 6000 pasos. Se dan en tandas con tope de
  tiempo por cuadro; el reloj de la práctica corre a la vista (el de `kit/reloj.js`, que pasa a leer el tiempo del
  mundo). **Se frena solo** si en el camino hay un evento que pide atención (hierve, casi seco, proyecta, se quema):
  igual que en la vida real, nadie deja la cápsula 5 minutos sin mirar. **El freno se decide dentro del paso**, no
  por cuadro: el mundo se detiene en el mismo paso en todos los aparatos.
- **Costo: máximo 1 ms por cuadro en cel barato** (CPU ×6, lección 4).
  - Mesa típica: 12 cuerpos, 20 contactos, 1 flama. Un paso es: copiar el estado, armar y resolver un sistema de
    12 × 12, unos 50 asientos y los invariantes. Todo sobre `Float64Array` creados al armar la mesa; ninguna reserva
    de memoria dentro del paso.
  - **Medido** con el prototipo (§11.3), mesa de la separación: **2.2 µs por paso en la PC; con CPU ×6, mediana de 19
    a 20 y percentil 95 de 21 a 22 µs** (dos medidas). A 22 µs caben 45 pasos en 1 ms: acelerar ×135 dentro del presupuesto. En tiempo normal
    es 1 paso cada 3 cuadros: no se nota. La estimación de la versión 2 (5 a 20 µs) quedó corta por poco.
  - Falta el dato que decide: un cel real (lección 4).
  - `probar-ollin.mjs` gana la medida de µs por paso con las dos mesas, con tope (§11.4).
  - El tope se cumple midiendo: la tanda se corta al llegar a 1 ms (cuántos pasos da un cuadro no cambia el resultado).
- **Guardar y repetir:** el estado se guarda con el codificador del núcleo (§0.1) y se vuelve a leer idéntico, bit
  a bit. Una prueba fija la semilla, da N pasos y compara la huella. Sirve también para «regresar al inicio de la
  práctica» sin recargar.

---

## 4. API para las piezas

**Versión 1 de la API: estos nombres quedan congelados** (§13). Todo número lleva su unidad en el nombre (`_g`, `_mL`,
`_C`, `_cm2`, `_s`, `_W`). Un solo dueño: `kit/ollin/nucleo.js` con sus módulos, sin three ni DOM, para probarse en
node como `mezcla.js`.

```
// el ambiente sale de calibracion.json (temperatura, presión, humedad). Sin presión o sin humedad el mundo no se arma.
const M = crearMundo({ modulos: [termico], calibracion, semilla: 1 });

// objetos
M.objeto("capsula", { material: "porcelana", masa_g: 85, capacidad_mL: 75, area_aire_cm2: 60 });
M.poner("capsula", { agua_g: 50, disuelto_g: { sal: 10 }, temperatura_C: 22 });
M.mover("alambre", posicion_m);                                    // la mano; el motor saca la cercanía a la flama

// contactos y fuentes
M.contacto("tela", "capsula", { area_cm2: 20, tipo: "apoyado" });  // M.soltar("tela", "capsula") al levantar
M.flama("mechero", { gas: "lp", llave_grados: 90, collarin_grados: 45, boca_m: posicion_m });
M.verter("vaso", "capsula", { masa_g: 20 });                       // conserva masa y energía en el mismo movimiento

// tiempo
M.cuadro(msReales);      M.factor = 8;      M.adelantar(300);      M.pausar();      M.paso  // entero;  M.t_s = paso × 0.05

// consultar (unidades de laboratorio, dichas en el nombre)
M.ver("capsula") → { temperatura_C, liquido_g, liquido_mL, disuelto_g: { sal }, cristales_g, hierve, evapora_g_s, burbujeo, seco, hollin_mg, daño }
M.ver("mechero") → { tipo_de_flama, color, potencia_W, se_apaga_en_s, gas_g_s, gas_sale, gas_suelto_g, gas_fraccion, gas_inflamable, zona_caliente_C }
M.masa_g("capsula")      // cuerpo + contenido: lo que marca la balanza
M.estado()               // vista plana para el Guíame: SIEMPRE el mismo objeto, actualizado; no se crea nada por cuadro
M.guardar() → texto  ·  M.cargar(texto)
M.seguir(casilla, { cada_s })  ·  M.historial(casilla)  ·  M.marcar(nombre)  ·  M.balance(id, { desde })   // §9
M.version → { api: "1.0", nucleo, modulos: { termico }, datos: { termico }, calibracion }               // §13

// eventos (una vez por ocurrencia, con el número de paso en que ocurrió; §4.3)
M.cuando("hierve", "capsula", fn)     // también: deja_de_hervir, se_seca, casi_seco, cristaliza, se_satura,
                                      // se_quema, se_enciende, se_apaga, proyecta, se_agrieta, llamarada, hollin, ollin_falla
```

Los números del ejemplo (85 g, 75 mL, 60 cm²) son de relleno: los reales salen de la ficha de cada modelo.

Reglas de dueño (entran a `docs/arquitectura.md` y a `revisar-duenos.mjs` al implementarlo):

- **M1** ninguna pieza integra temperatura, masa o tiempo de práctica por su cuenta (nada de `temperatura +=` ni
  cronómetros de fenómeno en la página).
- **M2** la página escribe en el mundo solo lo que hace la mano: mover, poner, verter, contactos, llave, collarín.
- **M3** la física visible y el Guíame solo leen.
- Y las reglas del núcleo **N1–N5** de §0.4 (el núcleo no importa módulos; un dueño por casilla; todo lo que se
  conserva se mueve con `ctx.mover`).

Las acciones de la mano (`M.flama`, `M.contacto`, `M.verter`…) las aporta cada módulo en su campo `acciones`. El núcleo
las anota en la bitácora **con el número del paso** y las ejecuta al inicio de ese paso, dentro de la transacción
(§11.2), para poder repetir la práctica.

### 4.1 Física visible

Otro dueño, `kit/fenomenos.js` (con three): cada cuadro lee `M.ver()` y pinta. Nunca escribe en el mundo, y la calidad
automática le baja partículas y resolución, nunca el fenómeno (lección 4).

| Se ve | Se lee del mundo | Regla |
|---|---|---|
| Brillo del metal (rojo → naranja → amarillo) | `temperatura` del cuerpo | de 0 en T_rojo (**verificar**) a 1 en la zona caliente; color por temperatura |
| Aire que tiembla | watts que el cuerpo cede al aire | sobre todo cuerpo caliente, haya flama o no: el tubo recién apagado también |
| Vapor | `evapora_g_s` | cantidad ∝ gasto de vapor; nace en la superficie del líquido |
| Burbujas (y el sonido del hervor) | `burbujeo` 0–1 (18 dic: vapor que sale ÷ `BURBUJEO_G_S` = 0.2 g/s; 0 sin hervir); `capa_fondo` | pocas y chicas antes de hervir, del fondo; a borbotones al hervir. La escala no es física medida |
| Empañado | hay vapor y un vidrio cercano más frío que el punto de rocío | se quita al calentarse el vidrio |
| Humo | `se_quema` (papel, azúcar, madera), flama amarilla | — |
| Hollín | `hollin_mg` del cuerpo | mancha negra que crece; se borra si el motor lo quema |
| Costra y cristales | `cristales_g`, `seco` | ya lo hace `solidoVisible()` de `liquido.js` |
| Color de la flama | `color` de la flama + sustancia en el alambre que está en la zona caliente | sal → naranja ([L]) |
| Grieta | `daño` | irreversible |

### 4.2 Guíame

El Guíame ya evalúa condiciones escritas (`kit/condicion.js`). Cambia de dónde sale el estado:

- `M.estado()` entrega nombres planos que la gramática ya entiende: `capsula_temperatura`, `capsula_hierve`,
  `capsula_agua_mL`, `capsula_cristales_g`, `mechero_tipo_de_flama`, `alambre_temperatura`…
- **No reserva memoria por cuadro.** El Guíame lo pide 60 veces por segundo: construir cientos de cadenas y un objeto
  nuevo cada vez dispara el recolector de memoria, que es lo que traba un cel de 2 GB. `M.estado()` devuelve siempre
  **el mismo objeto**, con los nombres creados una vez al armar la mesa y los valores actualizados al confirmar cada
  paso. Quien quiera una copia la hace. Las casillas derivadas (`…_cambio_10s`, §9.3) se calculan solo si una condición
  o un `M.seguir` las pidió.
- Un paso se escribe con lo que pasó en el mundo, no con el toque:
  - antes: «tocar el collarín» → `collarin_tocado`;
  - ahora: `mechero_tipo_de_flama == azul` · `capsula_hierve durante 5 s` · `capsula_agua_mL < 5 y mechero_llave < 30`.
- El estado lleva `__t` = milisegundos **del mundo** (paso × 50, entero), así «durante 10 s» vale igual con el tiempo
  acelerado y en cualquier aparato.
- Si el alumno llega al resultado por otro camino (calentó con otra flama, usó otro vaso), el paso se cumple igual.
- Los errores con consecuencia dejan de ser banderas de 1.5 s: son eventos del mundo (`proyecta`, `llamarada`,
  `se_agrieta`) que el Guíame y la hoja de registro reciben.

### 4.3 Eventos: una vez por ocurrencia, con histéresis

- **«Una vez por ocurrencia»:** un evento se emite al **entrar** a su condición y no puede volver a emitirse hasta
  que la condición haya **salido**. `hierve` puede ocurrir varias veces en una práctica (hierve, se retira, vuelve a
  hervir); lo que no puede es repetirse dentro de la misma ocurrencia.
- **Histéresis:** en un umbral, el redondeo hace cruzar ida y vuelta en pasos seguidos. Sin histéresis hay ráfagas
  de eventos, sonidos repetidos y un Guíame que nunca ve «durante 5 s». Cada evento de umbral declara cómo entra y
  cómo sale (campo `eventos` del módulo, §0.2). La bandera del estado (`capsula_hierve`) es la misma con histéresis.

| Evento de umbral | Entra | Sale |
|---|---|---|
| `hierve` / `deja_de_hervir` | 4 pasos seguidos hirviendo (0.2 s) | 20 pasos seguidos sin hervir (1 s) |
| `se_satura` | lo disuelto llega al máximo | baja de 98 % del máximo |
| `casi_seco` | menos de 5 mL de líquido | más de 6 mL |
| `tipo_de_flama` (amarilla ↔ azul) | λ pasa de λ₁ × 1.02 | λ baja de λ₁ × 0.98 |
| cuerpo «caliente» (quema al tocarlo) | sube de 60 °C | baja de 57 °C |

  Los números de la tabla son de prueba (salvo `hierve`, que ya corre así en el prototipo): se fijan con cada pieza.
- Los eventos que no son de umbral (`se_agrieta`, `se_quema`, `proyecta`, `llamarada`) ocurren una vez por hecho y
  son irreversibles o instantáneos.
- El invariante «ningún evento repetido» de §11.1 revisa exactamente esto: dos entradas seguidas sin salida.

---

## 5. Pruebas del térmico contra valores conocidos (cálculo a mano)

Van en `probar-ollin.mjs` (node, sin navegador ni semáforo). Las pruebas 5.1–5.4 usan `potencia_util_W` = 250 W fijos y
sin pérdidas al aire (h = 0, emisividad 0), para que el número exacto sea el del cálculo. Tolerancia: un paso (0.05 s)
más 0.1 %; el evento `hierve` llega 0.2 s después por su histéresis (§4.3).
Los 250 W son el valor de hoy, sin medir: si la calibración lo cambia, los segundos cambian en proporción; los joules no.

**5.1 Calentar 10 mL de agua de 20 a 100 °C con flama azul**

- Agua sola: Q = m × c × ΔT = 0.010 kg × 4186 J/(kg·°C) × 80 °C = **3348.8 J** → t = 3348.8 / 250 = **13.4 s**.
- Con el tubo de vidrio (20 g supuestos; pesar el real): 0.020 × 840 × 80 = 1344 J → total 4692.8 J → **18.8 s**.
- Al revés sirve para calibrar: si en la escuela 100 mL tardan t segundos de 20 a 90 °C, potencia útil =
  (0.100 × 4186 × 70 + vaso) / t.
- Con pérdidas al aire activadas la prueba solo exige: tarda más que 18.8 s y el agua llega a hervir.

**5.2 Hervir hasta secar esos 10 mL**

- Q = m × L_v = 0.010 kg × 2 256 000 J/kg = **22 560 J** → **90.2 s** hirviendo, con la temperatura fija en 100.0 °C.
- A los 45.1 s de hervor deben quedar 5.00 g. Total desde 20 °C (agua sola): 13.4 + 90.2 = **103.6 s**.

**5.3 Sal que queda al evaporar una solución** (50 g de agua + 10.00 g de sal, con la solubilidad de 25 °C)

- Empieza a cristalizar cuando el agua baja a 10.00 × 100 / 36.0 = **27.8 g** (se evaporaron 22.2 g).
- Con 15.0 g de agua: disuelta 15.0 × 0.360 = 5.40 g → cristales **4.60 g**.
- Seca: **10.00 g** de sal, ni un miligramo más ni menos; agua en `ambiente`: 50.0 g.
- Energía: calentar 0.050 × 4186 × 80 = 16 744 J; evaporar 0.050 × 2 256 000 = 112 800 J; total **129 544 J** →
  **518 s (8 min 38 s)** a 250 W. Contando la sal (10 g × 0.864 × 80 = 691 J): 521 s.
- Con la solubilidad en caliente (40.1 g por 100 g de agua, «verificar») el primer cristal sale con 24.9 g de agua: la
  prueba fija cuál curva usa.
- La cuenta de energía supone que hierve a 100.0 °C. Con la sal subiendo el punto de ebullición (§2.3) la prueba pide
  además: el termómetro marca 103.3 °C al romper a hervir y pasa de 105 °C antes de secarse; la masa sigue cuadrando
  al miligramo.

**5.4 Etanol** (10 g, de 20 °C a secar)

- Calentar a 78.3 °C: 0.010 × 2450 × 58.3 = **1428 J** → 5.7 s. Evaporar: 0.010 × 854 000 = **8540 J** → 34.2 s.
- Se va 2.6 veces más rápido que la misma masa de agua (22 560 / 8540).

**5.5 Enfriamiento de Newton** (τ = 240 s, de 100 °C con aire a 20 °C)

- A los 240 s: 20 + 80 × e⁻¹ = **49.4 °C**. Llega a 40 °C en 240 × ln(80/20) = **332.7 s**.

**5.6 Ebullición según la presión** (Antoine, [N], 344–373 K)

- A 1.01325 bar: T = 1663.125 / (5.08354 − 0.00572) + 45.622 = **373.15 K = 100.0 °C** (comprueba la fórmula).
- A 0.78 bar (supuesto para la altura de la Ciudad de México; presión por **verificar**):
  1663.125 / (5.08354 + 0.10791) + 45.622 = **365.98 K = 92.8 °C**.

**5.7 Otras**

- Calor específico de la sal (Shomate [N], t = 0.298): 50.724 + 1.988 − 0.224 + 0.269 − 2.260 = **50.50 J/(mol·K)**.
- Mezclar 100 g de agua a 80 °C con 100 g a 20 °C, sin pérdidas: **50.0 °C**.
- Conducción: varilla de cobre de 2 mm de diámetro y 10 cm, con 1000 °C de diferencia:
  390 × 3.14 × 10⁻⁶ × 1000 / 0.10 = **12.3 W**.
- Potencia química (calor inferior): 1 g/min de propano = (1/60) × 46 330 = **772 W**.
- Pared con película: vidrio de 1 mm (1200) en serie con 500 W/(m²·K) → **353 W/(m²·K)**.
- Radiación a 100 °C con aire a 22 °C y emisividad 0.9: **602 W/m²**.
- Las tres cuentas de §2.2 (vidrio y agua, cobre y agua, alambre y cápsula): temperaturas de la columna «versión 3» y
  **0 J** de diferencia.
- Evaporar a 25 °C cuesta 2418 kJ/kg (§1.5).
- Conservación: en cualquier corrida, masa total y energía (entradas − salidas) cuadran a 1 × 10⁻⁹ relativo.
- Determinismo: misma semilla y mismas acciones → mismo estado bit a bit, con 1 o con 200 pasos por cuadro, tras
  guardar y cargar, y en node, Chrome, Firefox y Safari.

**5.8 Pruebas que no son cuentas a mano**

- **De propiedades** (con `fast-check`, MIT, solo en desarrollo): mesas y secuencias de acciones al azar. Con
  cualquier secuencia, los invariantes de §11.1 se cumplen, nada lanza un error y repetir la bitácora da la misma
  huella. Es la defensa del laboratorio libre contra «estados que nadie previó». Cuando una secuencia falla, la
  herramienta la reduce a la más corta y esa se guarda como prueba fija.
- **De regresión:** la huella de 10 prácticas grabadas (bitácoras reales) se guarda en el repo. Si un cambio la
  mueve, hay que justificarlo en el registro de cambios (§13).
- **De convergencia:** la misma mesa con Δt de 50, 25 y 12.5 ms. La diferencia contra la solución fina debe bajar a
  la mitad cada vez (método de primer orden, §2.2). Si no baja, hay un error en el integrador, no en el paso.
- **Con la calibración en sus extremos:** queda como pendiente opcional (§18).
- Nota: las pruebas a mano de §8.1 usan las masas atómicas de Fe y Cu, que siguen «verificar»; se abren antes de
  implementar la química.

---

## 6. Plan de migración

**Fase 0 · Gato revisa este documento.** Nada se programa antes.

**Fase 0.5 · A: prototipo de rendimiento (§11.3).** **Hecho el 15 dic**, ya con el diseño de la versión 3 (medir el de
la versión 2 habría sido medir un motor que no se va a construir). Resultado en §11.3. Falta la medida en el cel de
Gato (`kit/ollin/prototipo/medir.html`).

**Fase 0.6 · Gato: calibración en la escuela (§10.1, T0 a T8).** Puede ir en paralelo con la fase 1; el motor arranca
con los valores de hoy (250 W, 240 s) y los cambia por los medidos.

**Fase 1 · A, en el kit (dueño único): núcleo y térmico**

1. `kit/ollin/nucleo.js`, `kit/ollin/termico.js` y `kit/ollin/datos/termico.json` (las tablas de §1.4 con fuente y
   marca «verificar»). Los colores, el pH y los textos de las sustancias se quedan en `sustancias.json` de C; se
   enlazan por `id`.
2. `probar-ollin.mjs` con las pruebas de §5 (a mano, de propiedades, de regresión y de convergencia), los invariantes
   de §11, el módulo de juguete de la regla N5 y la medida de rendimiento (§11.4). Con eso nacen el inspector (§15),
   `docs/ollin-piezas.md` (§16) y `docs/validacion-ollin.md` (§14).
3. `kit/mezcla.js` se queda con su misma interfaz, pero `calentar`, `enfriar`, `evaporar` y `hierve` pasan a pedirle al
   mundo. Así nunca hay dos dueños del calor, y pH y separación siguen andando sin tocar sus páginas.
4. `kit/fenomenos.js` (física visible) a partir de lo que hoy pinta `quemador.js` (brillo del tubo, nube de gas, vapor)
   y `kit/grafica.js` (historiales, §9).
5. `kit/guiame.js` acepta `M.estado()` como estado y gana los pasos «observa» y «predice»; `kit/reloj.js` lee el
   tiempo del mundo; `kit/evidencia.js` recibe gráfica, eventos y balance.
6. Reglas M1–M3 y N1–N4 en `revisar-duenos.mjs`; `docs/arquitectura.md` y el estándar ganan su sección.
   `npm run armar`.

**Fase 2 · C, en el mechero (primero, es la fuente de calor de todo):**

- `quemador.js` conserva gestos, modelo y sonidos. Deja de decidir el tipo de flama: pasa llave y collarín a
  `M.flama()` y lee tipo, color y gas suelto.
- «Tubo caliente» deja de ser una bandera con reloj: es `mechero_canon_temperatura > 60` (umbral de quemadura:
  **verificar**). Se enfría con Newton, no con un contador.
- Las prácticas «Combustión completa e incompleta» (hollín en la cápsula) y «Calentar un tubo de ensayo» (§2.7) son las
  primeras que salen del motor en vez del guion. Sus pasos de Guíame se reescriben como condiciones del mundo.

**Fase 3 · C, en la separación:** la evaporación usa el mundo (se van `POTENCIA_W` y `RAPIDO_FINAL`; el tiempo lo da el
reloj acelerado). La balanza de la mesa lee `M.masa_g()`. Decantar y filtrar siguen en `mezcla.js`.

**Fase 4 · termómetro y calorímetro** (solo térmico): el bulbo del termómetro es un cuerpo más y el retardo de la
lectura sale solo.

**Fase 5 en adelante · un módulo a la vez, cada uno con su diseño revisado por Gato** (regla N4). Orden propuesto, por
lo que desbloquea:

| Orden | Módulo | Piezas que migran | Por qué en ese lugar |
|---|---|---|---|
| 1 | Mecánica | balanza, dinamómetro, peso y masa, caída libre | la balanza es del piloto y hoy oscila con animación propia |
| 2 | Fluidos | prensa de jeringas, Arquímedes, probeta | necesita la mecánica (fuerzas) |
| 3 | Química | pH, tiras de pH, clavo y cobre; la combustión pasa a ser reacción | necesita el térmico (calor de reacción) |
| 4 | Electricidad | circuito, multímetro | esbozo; su calor ya lo recibe el térmico |
| 5 | Óptica | prisma, espectroscopio, banca óptica | esbozo; el más independiente |

Después, el laboratorio libre (§7).

**Se queda igual:** microscopio y estereoscópico (hasta que se conecten a la óptica de Ollin, decisión del 21 dic 2026, §8.5); cámara, toques, gestos, sonido, paneles, etiquetas y calidad del kit;
los GLB y materiales; los textos y la gramática del Guíame; el blindaje (lección 5); las láminas 2D (no usan el kit);
vacunas y clasifica. Balanza, dinamómetro, prensa de jeringas, probeta y pH siguen como están hasta que entre su
módulo (fase 5 en adelante).

**Riesgos**

1. **Las suites actuales dependen de tiempos del guion** (llamarada a los 3 s, olor a gas a los 10 s, mechero 74/74).
   Mitigación: calibrar para que esos mismos números salgan del motor y migrar práctica por práctica con su suite en
   verde.
2. **Dos dueños durante la migración** (`mezcla.calentar` y el mundo). Mitigación: el punto 3 de la fase 1 va antes de
   que C toque nada.
3. **Faltan datos** (lista «verificar» de §1.4: gasto del mechero, gas LP, porcelana, nicromo, presión local, flama
   amarilla). Mitigación: el motor corre con calibración medida por Gato; lo no verificado sale marcado en la ficha.
4. **Real pero lento:** evaporar 50 mL tarda 8 min 38 s. Mitigación: tiempo acelerado a la vista, con freno en los
   eventos.
5. **Rendimiento en cel barato:** medido en la PC con CPU ×6 (§11.3), **no en un cel real**. Mitigación: Gato abre
   `medir.html` en su cel antes de la fase 1, y la medida queda dentro de la suite (§11.4).
6. **Estados que nadie previó** (el alumno calienta la probeta, seca la cápsula tres veces). Es el objetivo, pero cada
   uno necesita verse bien. Mitigación: lo que el motor no sabe simular lo dice («esto no se simula») en vez de inventar.
7. **Crece sin fin.** Mitigación: primero solo el térmico; cada módulo siguiente entra con su diseño revisado, sus
   datos con fuente, sus pruebas y sus límites (regla N4), y sin tocar el núcleo (N1, N5).
10. **La interfaz de módulos se define antes de tener un segundo módulo real.** Mitigación: el módulo de juguete (N5)
    y revisar la interfaz contra §8 antes de congelarla; si la mecánica pide algo que no cabe, se corrige el núcleo
    una vez, antes de que haya piezas encima.
11. **Repetir en la PC una falla del cel** depende de que las funciones matemáticas den lo mismo en ambos.
    Mitigación: funciones propias (§3); medido en node, Chrome y Firefox (§11.3). Falta Safari.
12. **La calibración mezcla pérdidas** (convección, radiación y evaporación en una sola curva). Mitigación: T3 tapado
    y destapado (§10) y validar con la mitad de las repeticiones que no se usó para ajustar (§14).
13. **El integrador implícito es de primer orden.** Mitigación: error declarado y prueba de convergencia (§2.2, §5.8).
8. **El Guíame se reescribe en C** y hay que repetir la prueba completa con toques (lección 1) de mechero y separación.
9. **Armado:** todo cambio del kit obliga a `npm run armar` de las piezas armadas (lección 12).

---

## 7. Qué emerge solo (base del laboratorio libre)

Ninguno de estos casos se programa: salen de las mismas fórmulas con otros objetos o en otro orden.

- **La balanza baja mientras hierve:** `M.masa_g()` pierde lo que se evapora. Pesar antes y después da la sal.
- **En un lugar alto el agua hierve antes de 100 °C:** basta la presión del ambiente (§5.6: 92.8 °C a 0.78 bar).
- **El vaso grande tarda más:** mismo mechero, más masa. Y con tapa (menos área al aire) tarda menos.
- **Flama amarilla tizna la cápsula; la azul la limpia:** el hollín se deposita en lo frío y se quema en lo caliente.
- **El alambre brilla según dónde se ponga:** casi nada dentro del cono (300 °C), al rojo en la punta (1200–1500 °C).
  Y con sal, la flama se pone naranja.
- **Lo recién apagado quema:** el cañón y la cápsula siguen calientes varios minutos y se ven iguales que fríos.
- **Cápsula seca en la flama:** sin agua se dispara la temperatura; la sal salta, el azúcar se quema, el vidrio se
  agrieta.
- **Agua fría en vidrio caliente:** grieta. En porcelana, no.
- **Azúcar en vez de sal:** se disuelve mucho más (200 contra 36 g), y al secarse no cristaliza limpia: pasa de 160 °C
  y se oscurece.
- **Agua con alcohol:** hierve antes de 100 °C y se va primero el alcohol; cerca de la flama, el vapor se enciende.
- **Agua caliente + agua fría:** la mezcla queda a la temperatura del promedio pesado (calorimetría).
- **El termómetro tarda en marcar:** su bulbo es un cuerpo con masa; si toca el fondo del vaso marca de más.
- **Tubo quieto y vertical proyecta; inclinado y en movimiento, no.**
- **Disolver en caliente y dejar enfriar:** cristaliza sin evaporar (más claro con sustancias de solubilidad muy
  sensible a la temperatura; datos por conseguir).
- **Gas abierto sin flama:** se junta; según cuánto haya, el cerillo da llamarada o nada.

Laboratorio libre = la misma mesa sin Guíame: el alumno toma cosas del estante, el motor responde y la hoja de registro
anota los eventos. Cada objeto nuevo es un renglón de datos (material, masa, capacidad) y su GLB, no código.

---

## 8. Los demás módulos

Ninguno se implementa en la primera entrega. Aquí queda definido qué agrega cada uno, para comprobar que caben en la
interfaz de §0.2 sin cambiar el núcleo. Los valores marcados «de prueba» son supuestos para hacer la cuenta a mano; no
son datos de ninguna pieza.

Fuentes abiertas el 15 dic para esta sección (todas respondieron y se leyó el valor):

- **[O1]** OpenStax, *University Physics Volume 1*: tablas 14.1 y 14.2 (densidades), §14.3 (Pascal), §14.4
  (Arquímedes), §15.5 (oscilaciones amortiguadas), tabla 12.1 (módulos elásticos).
- **[O]** OpenStax, *University Physics Volume 2*: tabla 9.1 (resistividades), además de las tablas del térmico.
- **[O3]** OpenStax, *University Physics Volume 3*: tabla 1.1 (índices de refracción), §2.4 (lentes delgadas).
- **[Q]** OpenStax, *Chemistry 2e*: §14.1 (K_w), apéndices G (entalpías de formación), H (K_a), I (K_b) y L
  (potenciales de electrodo), §12.3 y §12.5 (rapidez y Arrhenius), §17.4 (Nernst).
- **[C]** NIST, constantes CODATA 2022 (`physics.nist.gov/cgi-bin/cuu/Value?gn` y `?r`).
- **[P]** PubChem, como en §1.4.

### 8.1 Química

**Estado que agrega:** moles de cada especie en cada contenido (se derivan de los gramos y la masa molar); avance de
cada reacción en curso; `pH` (derivado); superficie de los sólidos que reaccionan (el clavo).

**Una reacción es un renglón de datos, no código:**

```
{ id: "hierro_cobre", reactivos: { Fe: 1, "Cu2+": 1 }, productos: { "Fe2+": 1, Cu: 1 },
  tipo: "superficie", rapidez: { k: «calibrar», orden: { "Cu2+": 1 } }, entalpia_kJ_mol: -153.87, fuente: "[Q] G y L" }
```

**Procesos**

- **Estequiometría con reactivo limitante:** el avance de un paso se recorta para que ningún reactivo quede en
  negativo; la masa de cada elemento se conserva (la revisa el libro, §11).
- **Equilibrio rápido (ácido-base):** en cada paso se resuelve [H⁺] con el balance de carga, K_w y los K_a o K_b de lo
  que haya. Es lo que ya hace `phDeMezcla()` de `kit/mezcla.js`; se muda aquí con la misma interfaz. **Se resuelve por
  bisección sobre el pH, de 0 a 14, con un número fijo de vueltas (52):** el método de Newton no converge siempre con
  ácidos de tres protones, y la bisección da el mismo resultado y el mismo costo en todos los aparatos.
- **Neutralización:** H⁺ + OH⁻ → H₂O, completa. Calor: ΔH = −285.83 − (0 − 230.0) = **−55.83 kJ/mol** ([Q] G).
- **Rapidez:** rapidez = k [A]^m [B]^n ([Q] §12.3), con k = A × e^(−E_a / RT) ([Q] §12.5): más caliente, más rápido.
  En un sólido, además proporcional a su superficie mojada. k, A y E_a son de calibración salvo que tengan fuente.
- **¿Ocurre sola?** Se decide con los potenciales: E° = E°(se reduce) − E°(se oxida) > 0. Hierro en sulfato de cobre:
  0.337 − (−0.447) = **+0.784 V**, ocurre. Cobre en sulfato de hierro: −0.784 V, no pasa nada.
- **Calor de reacción:** Q = −ΔH × avance, como un asiento de energía del depósito `reaccion` al líquido (§0.3); el
  térmico lo reparte en su turno.
- **Combustión como un caso:** reacción instantánea limitada por el gasto de gas y el aire disponible (§2.1). Lo que
  no alcanza a quemarse sale como hollín o como gas sin quemar.
- **Lo que no está declarado no reacciona:** si se juntan dos sustancias sin reacción en la tabla, Ollin no inventa:
  se mezclan y la ficha dice «esta mezcla no se simula».

**Datos**

| Dato | Valor | Fuente |
|---|---|---|
| K_w del agua | 1.0 × 10⁻¹⁴ a 25 °C; «about 5.6 × 10⁻¹³» a 100 °C | [Q] §14.1 |
| K_a ácido acético (25 °C) | 1.8 × 10⁻⁵ | [Q] H |
| K_a ácido carbónico · bicarbonato (25 °C) | 4.3 × 10⁻⁷ · 4.7 × 10⁻¹¹ | [Q] H |
| K_a ácido fosfórico (los tres, 25 °C) | 7.5 × 10⁻³ · 6.2 × 10⁻⁸ · 4.2 × 10⁻¹³ | [Q] H |
| K_a ácido cítrico | — | **verificar** (no está en el apéndice) |
| K_b amoniaco (25 °C) | 1.8 × 10⁻⁵ | [Q] I |
| E° Cu²⁺/Cu · Fe²⁺/Fe · Zn²⁺/Zn · Ag⁺/Ag · Mg²⁺/Mg · Al³⁺/Al | +0.337 · −0.447 · −0.7618 · +0.7996 · −2.372 · −1.662 V | [Q] L |
| ΔH°f: H₂O(l) · OH⁻(ac) · H⁺(ac) | −285.83 · −230.0 · 0 kJ/mol | [Q] G |
| ΔH°f: Cu²⁺(ac) · Fe²⁺(ac) · CO₂(g) · NaCl(s) | +64.77 · −89.1 · −393.51 · −411.2 kJ/mol | [Q] G |
| Constante de los gases R | 8.314 462 618 J/(mol·K) (exacta) | [C] |
| Constante de Faraday | 96 485 C/mol | [Q] §17.4 |
| Masa molar: agua · NaCl · etanol · propano · butano · sacarosa · ácido acético | 18.015 · 58.44 · 46.07 · 44.10 · 58.12 · 342.30 · 60.05 g/mol | [P] |
| Masa atómica de Fe y Cu | 55.85 · 63.55 g/mol | **verificar** (valores de libro, no abiertos) |
| Sulfato de cobre: solubilidad en agua | 203 g/L a 20 °C; 75.4 g/100 cm³ a 100 °C | [P] (ICSC 0751; CRC, 68.ª ed.) |
| Colores de las disoluciones (azul del Cu²⁺, verde del Fe²⁺) | — | **verificar**; revisar `clavo-cobre.json` de C |

**Piezas que lo usan:** pH y tiras de pH, clavo y cobre, mechero (combustión), calorímetro (neutralización), separación
(nada nuevo: disolver ya está en el térmico).

**Pruebas a mano**

- **pH de ácido acético 0.10 mol/L:** x² / (0.10 − x) = 1.8 × 10⁻⁵ → x = 1.333 × 10⁻³ mol/L → **pH 2.88**.
- **Agua pura a 100 °C:** [H⁺] = √(5.6 × 10⁻¹³) = 7.48 × 10⁻⁷ → **pH 6.13**, y sigue siendo neutra.
- **Neutralizar** 0.050 mol de H⁺ con 0.050 mol de OH⁻ en 100 g de agua: Q = 0.050 × 55 830 = **2791.5 J** →
  ΔT = 2791.5 / (0.100 × 4186) = **+6.67 °C**; pH final 7.0.
- **Clavo en sulfato de cobre** con 0.010 mol de Cu²⁺: se disuelven 0.5585 g de hierro y se depositan 0.6355 g de
  cobre → el clavo **gana 0.077 g**; ΔH = −89.1 − 64.77 = −153.87 kJ/mol → **1538.7 J** → 100 g de agua suben
  **3.68 °C**. Con el doble de clavo no pasa más: el cobre se acabó.
- **Pendiente abierto:** `sustancias.json` da al vinagre pH 2.9 (valor típico publicado) con 0.83 mol/L de ácido; la
  cuenta ideal da pH 2.41. Antes de implementar hay que decidir cuál manda en la tira de pH.

### 8.2 Mecánica

**Estado que agrega:** por cuerpo, posición y velocidad en los grados de libertad que tenga su mecanismo (la altura de
lo que cae, el alargamiento del resorte, el ángulo del brazo de la balanza); fuerzas del paso; vínculos (`colgado_de`,
`apoyado_en`, `pivote`); `en_la_mano` (mientras la mano lo sostiene, la posición la pone la mano).

**Procesos**

- **Peso:** w = m × g. La masa es la del cuerpo más su contenido, así que cambia sola si se evapora o se vierte.
- **Resorte de Hooke:** F = −k × x.
- **Oscilación amortiguada:** m x″ + b x′ + k x = 0 → x(t) = A₀ e^(−(b/2m)t) cos(ωt + φ), con ω = √(k/m − (b/2m)²)
  ([O1] ec. 15.23–15.26). Deja de oscilar (amortiguamiento crítico) cuando b² = 4mk.
- **Palanca y equilibrio:** Στ = Σ(r × F) alrededor del pivote. La balanza es un brazo con momento de inercia I,
  restitución κ (su centro de masa queda bajo el pivote) y freno magnético b: I θ″ + b θ′ + κ θ = τ de las cargas.
  El fiel oscila y se detiene solo; no hay animación de «oscilar».
- **Caída libre:** y = y₀ + v₀t − ½ g t²; al llegar a la mesa, rebote con un coeficiente de calibración o se queda.
  Arrastre del aire: apagado salvo que la pieza lo pida (§12).
- **Integración:** los osciladores lineales avanzan con su solución exacta (no ganan ni pierden energía por el
  método). **Con fuerza constante (caída libre) se usa la cinemática exacta**, y el instante del choque con la mesa se
  calcula **dentro** del paso (se despeja t de y(t) = 0), no al terminar el paso. El Euler semiimplícito de la versión 2
  no cumplía su propia prueba: en la caída de 1.00 m tocaba la mesa a los 0.450 s con 4.413 m/s (0.35 % de error
  contra 0.1 % de tolerancia). Lo que no tenga solución exacta (fricción, fuerzas que cambian) usa Verlet de
  velocidad en 10 subpasos de 5 ms.
- **Energía:** lo que el amortiguador o el rebote quitan se asienta en el libro como calor al ambiente.

**Datos**

| Dato | Valor | Fuente |
|---|---|---|
| Gravedad estándar g_n | 9.806 65 m/s² (exacta, por definición) | [C] |
| Gravedad en la escuela | — | **verificar** (se mide con un péndulo, §10 MEC3) |
| Densidades para sacar masa del volumen | tabla de §8.3 | [O1] |
| Módulo de Young: acero · cobre · aluminio · vidrio crown | 20 · 11 · 7.0 · 6.0 × 10¹⁰ Pa | [O1] t. 12.1 |
| Masas de las monedas | las de `balanza.json` | Banco de México (ya citado ahí) |
| Constante del resorte del dinamómetro, sensibilidad de la balanza (0.65°/g) y su tiempo de reposo (≈ 2 s) | los de `dinamometro.json` y `balanza.json` | sugeridos por C; **calibrar** (§10 MEC1 y MEC2) |

**Piezas que lo usan:** balanza, dinamómetro, peso y masa, caída libre, y la prensa de jeringas junto con fluidos.

**Pruebas a mano** (valores de prueba: m = 0.100 kg, k = 10 N/m, b = 0.2 kg/s)

- Alargamiento en reposo: x = mg/k = 0.980665 / 10 = **0.0981 m**.
- Sin freno: ω₀ = √(10 / 0.100) = 10 rad/s → periodo **0.628 s**.
- Con freno: b/2m = 1 s⁻¹ → ω = √(100 − 1) = **9.950 rad/s**; la amplitud baja a la mitad cada ln 2 / 1 = **0.693 s**.
- Crítico para esa masa y ese resorte: b = √(4 × 0.100 × 10) = **2.0 kg/s**.
- Caída de 1.00 m desde el reposo: t = √(2 × 1.00 / 9.80665) = **0.4516 s**; llega a **4.43 m/s**.
- Palanca: 200 g a 10 cm equilibran 100 g a 20 cm (0.200 × 0.10 = 0.100 × 0.20).
- La energía mecánica más el calor asentado es constante a 1 × 10⁻⁹ **donde hay solución exacta** (osciladores
  lineales, caída con fuerza constante). Donde se integra con Verlet, la tolerancia se declara y depende del paso:
  el error de energía baja con el cuadrado de Δt, y la prueba lo comprueba con 5 y 2.5 ms (debe bajar a la cuarta parte).

### 8.3 Fluidos

**Estado que agrega:** por recipiente, densidad de la mezcla, altura del líquido y presión en el fondo; por cuerpo
dentro de un líquido, volumen sumergido y empuje; por sistema cerrado (dos jeringas y su manguera), una presión común
y el volumen de cada lado; aire atrapado (moles).

**Procesos**

- **Presión con la profundidad:** p = p₀ + ρ g h ([O1] ec. 14.4; vale con densidad constante).
- **Pascal:** un cambio de presión en un líquido encerrado llega igual a todas partes: F₁/A₁ = F₂/A₂ ([O1] ec. 14.12).
  El volumen se conserva: A₁ d₁ = A₂ d₂ (lo que se gana en fuerza se pierde en recorrido).
- **Arquímedes:** el empuje es el peso del líquido desalojado: F_B = ρ_líquido × V_sumergido × g ([O1] §14.4). Sale
  como `fuerza_externa_N`: la mecánica decide si flota, se hunde o cuánto marca el dinamómetro.
- **Flotación:** en equilibrio, fracción sumergida = ρ_objeto / ρ_líquido.
- **Desplazamiento:** el nivel del recipiente sube por el volumen sumergido (la probeta mide volúmenes así).
- **Capas:** líquidos que no se mezclan se ordenan por densidad (decantar).
- **Aire atrapado:** p × V constante a temperatura fija; por eso una jeringa con burbuja «cede» y la prensa pierde
  fuerza. (Ley de Boyle: **verificar** fuente antes de implementar.)
- **Enlace con el térmico:** la presión de un recipiente es la que usa §2.3 para el punto de ebullición.

**Datos**

| Sustancia | Densidad (kg/m³) | Fuente |
|---|---|---|
| Agua a 0 · 4 · 20 · 100 °C | 999.8 · 1000 · 998.2 · 958.4 | [O1] t. 14.2 |
| Hielo (0 °C) · agua de mar (0 °C) | 917 · 1030 | [O1] t. 14.2 |
| Alcohol etílico | 806 (a 0 °C); 789.3 a 20 °C | [O1] t. 14.1 · [P] (CRC, 95.ª ed.) |
| **Nota** | toda la tabla 14.1 es a 0 °C (sólidos y líquidos): vale para glicerina, aceite y metales | revisión D3 |
| Glicerina · aceite de oliva · mercurio | 1260 · 920 · 13 600 | [O1] t. 14.1 |
| Aluminio · cobre · hierro · plomo · latón | 2700 · 8920 · 7860 · 11 300 · 8440 | [O1] t. 14.1 |
| Vidrio · corcho · roble · pino | 2600 · 240 · 710 · 373 | [O1] t. 14.1 |
| Aire (0 °C, 101.3 kPa) | 1.29 | [O1] t. 14.1 |
| Presión estándar | 101.3 kPa | [O1] §14.1 |
| Áreas de los émbolos de las jeringas | las de `prensa-jeringas.json` | ficha de C |

**Piezas que lo usan:** prensa de jeringas, principio de Arquímedes, probeta, dinamómetro (peso aparente), separación
(decantar).

**Pruebas a mano**

- Presión a 10 cm bajo el agua (20 °C): 998.2 × 9.80665 × 0.10 = **978.9 Pa** sobre la del aire.
- Cilindro de aluminio de 10.0 cm³ (27.0 g) colgado dentro del agua: peso 0.2648 N; empuje
  998.2 × 1.00 × 10⁻⁵ × 9.80665 = 0.0979 N → el dinamómetro marca **0.167 N**. La probeta sube **10.0 mL**.
- El hielo flota con 917 / 998.2 = **91.9 %** bajo el agua.
- Prensa con émbolos de prueba de 1 y 4 cm²: 10 N en el chico sostienen **40 N** en el grande; si el chico baja 4 cm,
  el grande sube **1 cm**.

### 8.4 Electricidad (esbozo: circuitos de corriente directa)

**Estado que agrega:** nodos (potencial), componentes (resistencia, pila con resistencia interna, foco, LED,
interruptor, cable), corriente de cada rama, energía disipada.

**Procesos**

- **No avanza por pasos:** la red se resuelve solo cuando cambia (se cierra un interruptor, se conecta un cable) con
  análisis de nodos; con menos de 16 nodos es una matriz pequeña. Entre cambios, las corrientes no se recalculan.
- **Ohm:** V = I R. **Resistencia de un alambre:** R = ρ L / A ([O] ec. 9.9). Con la temperatura:
  R = R₀ (1 + α ΔT), con α de la misma tabla ([O] §9.3; la sección la abrió B, revisión D4).
- **Potencia:** P = I² R × Δt, como un asiento de energía de la pila al componente. El térmico lo calienta y la física visible lo hace
  brillar: el foco no necesita un caso especial.
- **Pila real:** fem con resistencia interna; en corto la corriente la limita esa resistencia y la pila se calienta.
- **LED:** conduce a partir de su voltaje directo; arriba de su corriente máxima, evento `se_quema`.
- **Líquidos que conducen:** la resistencia del tramo de líquido sale de su conductividad (agua con sal conduce más).

**Datos**

| Dato | Valor | Fuente |
|---|---|---|
| Resistividad a 20 °C: plata · cobre · aluminio · tungsteno · hierro | 1.59 · 1.68 · 2.65 · 5.60 · 9.71 × 10⁻⁸ Ω·m | [O] §9.3, t. 9.1 |
| Resistividad: nicromo · constantán · carbono | 100 × 10⁻⁸ · 49 × 10⁻⁸ · 3.5 × 10⁻⁵ Ω·m | [O] t. 9.1 |
| Coeficiente α: cobre · tungsteno · nicromo | 0.0039 · 0.0045 · 0.0004 por °C | [O] t. 9.1 |
| Pila AA: fem y resistencia interna; LED rojo: voltaje y corriente máxima; conductividad del agua | los de `circuito.json` | hojas de datos ya citadas ahí por C |

**Piezas que lo usan:** circuito, multímetro, ley de Ohm.

**Pruebas a mano** (valores de prueba: pila de 1.5 V con 0.2 Ω internos)

- Con una resistencia de 10 Ω: I = 1.5 / 10.2 = **0.147 A**; el multímetro marca **1.47 V** en la pila; la resistencia
  disipa 0.147² × 10 = **0.216 W**.
- Alambre de nicromo de 1 m y 0.5 mm de diámetro: A = 1.963 × 10⁻⁷ m² → R = 1.00 × 10⁻⁶ / 1.963 × 10⁻⁷ = **5.09 Ω**.
- Dos resistencias de 10 Ω en serie dan 20 Ω; en paralelo, 5 Ω.

### 8.5 Óptica (esbozo: lentes)

**Estado que agrega:** elementos sobre un eje (objeto, lente con su distancia focal, pantalla), el medio de cada tramo
(índice de refracción) y la imagen calculada (posición, aumento, real o virtual, derecha o invertida).

**Procesos**

- **Tampoco avanza por pasos:** se recalcula cuando algo se mueve.
- **Lente delgada:** 1/d_o + 1/d_i = 1/f; aumento m = −d_i / d_o ([O3] ec. 2.19 y 2.22).
- **Fabricante de lentes:** 1/f = (n − 1)(1/R₁ − 1/R₂) para una lente en el aire ([O3] ec. 2.21); dentro del agua
  cambia con n₂/n₁ (ec. 2.20): la misma lente enfoca distinto.
- **Refracción en una cara:** ley de Snell y dispersión por color, con lo ya citado en `prisma.json`.
- **Enfoque:** si la pantalla no está en d_i, la física visible desenfoca en proporción a la distancia.

**Datos**

| Medio | Índice de refracción (589 nm) | Fuente |
|---|---|---|
| Aire (0 °C, 1 atm) · agua · hielo | 1.000293 · 1.333 · 1.309 | [O3] t. 1.1 |
| Etanol (20 °C) · glicerina | 1.361 · 1.473 | [O3] t. 1.1 |
| Vidrio crown · vidrio flint · plexiglás · diamante | 1.52 · 1.66 · 1.51 · 2.419 | [O3] t. 1.1 |
| Velocidad de la luz | 2.997 924 58 × 10⁸ m/s | [O3] ec. 1.1 |

**Piezas que lo usan:** prisma, espectroscopio, refracción, reflexión y una futura banca óptica.

**Corrección (decisión del 21 dic 2026, encargo del carril D aprobado por el coordinador):** aquí decía «El microscopio
y el estereoscópico no: se quedan como están». Ya no vale: su óptica **sí** pasa a Ollin, en el módulo `optica` 1.0.0
(`kit/ollin/optica.js`), con cuentas de apertura numérica (aumento, campo, resolución, profundidad de campo, enfoque,
luz según el iris y aceite de inmersión) y sin trazar rayos. Diseño, fórmulas y fuentes:
[ollin-optica.md](ollin-optica.md). Las lentes delgadas de este esbozo siguen pendientes y son para las otras piezas.
Ninguna pieza está conectada todavía: las dos siguen con su código propio hasta que su dueño las migre
([ollin-piezas.md](ollin-piezas.md)).

**Pruebas a mano**

- Lente de f = 10 cm con el objeto a 30 cm: 1/d_i = 1/10 − 1/30 → d_i = **15 cm**, m = **−0.5** (real, invertida, a la
  mitad).
- La misma con el objeto a 5 cm: d_i = **−10 cm**, m = **+2** (virtual, derecha: una lupa).
- Ángulo límite del agua al aire: sen θ = 1 / 1.333 → **48.6°**.

---

## 9. Capa que enseña

El motor no solo hace que pase: deja ver **por qué**. Dos servicios del núcleo, iguales para todos los módulos.

### 9.1 Historiales para graficar

- La pieza (o el Guíame) pide seguir una casilla: `M.seguir("capsula_temperatura", { cada_s: 1 })`.
- `M.historial("capsula_temperatura")` → `{ t: […], v: […], unidad: "°C", marcas: [{ t, evento: "hierve" }, …] }`.
- **Memoria fija:** 1024 puntos por serie. Al llenarse, la serie se compacta a la mitad: de cada **cuatro** puntos
  guarda dos, el mínimo y el máximo, en el orden en que ocurrieron (así no se borran los picos), y sigue al doble de
  intervalo. Una práctica de una hora acelerada cabe igual que una de un
  minuto.
- **El eje horizontal no siempre es el tiempo:** `contra: "gotero_vertido_mL"` da pH contra volumen agregado;
  `contra: "pesas_masa_g"` da alargamiento contra carga (Hooke).
- **Los eventos quedan marcados en la curva.** Es lo que enseña:

| Gráfica | Qué se ve | Qué enseña |
|---|---|---|
| Temperatura contra tiempo al calentar agua | sube, y al hervir se queda plana (meseta) aunque la flama siga | el calor latente; el punto de ebullición |
| Masa contra tiempo en la balanza | plana mientras calienta; baja en línea recta al hervir | evaporar cuesta energía a ritmo constante |
| Temperatura contra tiempo al enfriar | curva que se aplana hacia la del aire | ley de enfriamiento |
| pH contra gotas agregadas | casi plano y luego un salto | punto de neutralización |
| Alargamiento contra carga | recta | ley de Hooke; su pendiente es 1/k |
| Ángulo del fiel contra tiempo | oscilación que se apaga | amortiguamiento; por qué hay que esperar para leer |

- Las dibuja un solo dueño, `kit/grafica.js` (sobre `lienzo-seguro.js`): ejes con unidades, marcas de eventos y un
  cursor que se arrastra para leer un punto. La gráfica se llena **en vivo**, también con el tiempo acelerado.

### 9.2 Balance de energía y de masa, legible

Como todo movimiento pasa por `ctx.mover`, y los libros son acumuladores por (origen, destino, motivo) en arreglos
fijos, el núcleo puede restar dos fotos de esos acumuladores y decir qué pasó entre dos momentos marcados. Una marca
es una copia del arreglo (unos cientos de números), no una lista de asientos que crece.

- `M.marcar("inicio")` · `M.balance("capsula", { desde: "inicio" })` → entradas, salidas y lo que se quedó, por libro.
- `M.balanceTexto(…)` lo vuelve frases, con 3 cifras y la unidad que convenga (J o kJ, g o mg).

Con la prueba 5.3 (50 g de agua con 10 g de sal, hasta secar, sin pérdidas) diría:

> **Energía.** Entraron 130 kJ de la flama. 16.7 kJ calentaron el agua de 20 a 100 °C; 0.7 kJ calentaron la sal;
> 113 kJ se fueron con el vapor. **Masa.** Había 60.0 g. Salieron 50.0 g de agua como vapor. Quedan 10.0 g de sal.

Con pérdidas activadas aparece un renglón más, «al aire», y la suma sigue cuadrando: es la respuesta a «¿por qué
tardó más de lo que dice la cuenta?».

### 9.3 Cómo lo usan el Guíame y la hoja de registro

**Guíame**

- Sigue evaluando condiciones del estado (§4.2). El núcleo agrega casillas derivadas de los historiales, con nombres
  que la gramática actual ya entiende: `capsula_temperatura_cambio_10s` (cuánto cambió en los últimos 10 s del mundo).
  Un paso «espera la meseta» se escribe `capsula_hierve y abs(capsula_temperatura_cambio_10s) < 0.5`.
- Paso nuevo de tipo **«observa»**: abre la gráfica, la flecha del kit señala un punto de la curva (la marca del
  evento) y pregunta («¿por qué dejó de subir la temperatura si la flama sigue encendida?»). Se contesta con
  `kit/respuesta.js`.
- Paso de tipo **«predice»**: antes de calentar, el alumno dibuja o elige cómo cree que será la curva; al terminar se
  encima la real.
- Al final de la práctica, el Guíame muestra el balance en frases.

**Hoja de registro**

- **El motor nunca regala el dato.** Lo que se anota es lo que el alumno **leyó en el instrumento** (termómetro,
  balanza, probeta), con la resolución de ese instrumento. El valor del motor solo sirve para revisar la lectura con la
  tolerancia del instrumento, como ya hace «respuesta == nivel (± 0.5 mL)».
- La hoja recibe además, sin que el alumno las copie: la gráfica (como imagen del lienzo), la lista de eventos con su
  minuto («3:20 empezó a hervir») y el balance.
- Los errores con consecuencia quedan anotados como eventos, con lo que los causó («se secó con la flama alta»).
- Las lecturas del alumno contra el tiempo se pueden graficar encima de la curva del motor: ve su propio error de
  lectura.

---

## 10. Calibración en la escuela de Gato

Sirve para cambiar cada «calibrar» por un número medido. La primera parte usa solo **mechero, agua, termómetro,
cronómetro y balanza** (más el vaso, la probeta, el tripié y la tela de siempre).

### 10.1 Protocolo (lo puede seguir un alumno, con un adulto presente)

**Antes de empezar:** lentes de seguridad, cabello recogido, mesa despejada. Dos personas: una mide y otra anota. Cada
experimento se hace **tres veces** y se usa el valor de en medio (mediana). Se anota la hora, quién midió y con qué
termómetro y balanza.

**T0 · Pesar todo vacío.** Pesa el vaso, la cápsula y el tubo de ensayo vacíos y secos. Anota cada masa.

**T1 · Curva de calentamiento.**

1. Pon el vaso en la balanza y anota. Agrega 100 mL de agua con la probeta y vuelve a pesar. La resta es la masa de agua.
2. Mide la temperatura del aire y la del agua.
3. Pon el vaso sobre la tela. Enciende el mechero aparte y ajústalo a flama azul con el gas abierto.
4. Mete el mechero bajo el vaso y arranca el cronómetro en ese instante.
5. Agita suave con el termómetro, sin tocar el fondo. Anota la temperatura cada 30 s.
6. Cuando hierva, anota el minuto y sigue anotando 2 minutos más. Esa temperatura que ya no sube es la **meseta**.

**T2 · Evaporación.** Sin apagar, deja hervir **5 minutos exactos** más. Apaga. Deja enfriar 10 minutos (el vaso
caliente quema y descompone la lectura de la balanza) y pesa el vaso con lo que quedó.

**T3 · Curva de enfriamiento, dos veces.** Calienta de nuevo 100 mL hasta unos 80 °C. Apaga y retira el mechero.
(a) **Destapado:** anota la temperatura cada minuto durante 30 minutos, sin agitar ni tapar. Pesa el vaso al empezar y
al terminar: lo que falte se evaporó. (b) **Tapado** con un vidrio de reloj o un cartón con un agujero para el
termómetro: repite igual. La diferencia entre (a) y (b) es la evaporación; lo que queda en (b) es convección más
radiación.

**T4 · Flama amarilla.** Repite T1 solo de 20 a 50 °C con el collarín cerrado (flama amarilla). Anota el tiempo. Mira
el fondo del vaso: ¿quedó negro? Tómale una foto.

**T5 · Llave a la mitad.** Repite T1 de 20 a 50 °C con flama azul y la llave a la mitad. Anota el tiempo.

**T6 · El termómetro.** (a) Mételo en un vaso con hielo picado y poca agua; espera 2 minutos y anota. (b) Anota lo que
marcó en la meseta de T1. (c) Con el termómetro al aire, anota lo que marca (T_aire). Mide el agua caliente con otro
termómetro o deja uno dentro 2 minutos (T_agua, cerca de 60 °C). Calcula antes la meta:
T_meta = T_aire + 0.632 × (T_agua − T_aire). Mete el termómetro de golpe y mide cuánto tarda en marcar T_meta.

**T7 · Sal.** (a) En 100 g de agua, agrega sal de 5 g en 5 g (pesados) agitando un minuto cada vez; anota con cuántos
gramos queda sal sin disolver. (b) Disuelve 5.0 g de sal en 20 mL de agua en la cápsula ya pesada, evapora con flama
baja hasta secar, deja enfriar y pesa.

**T8 · Gas (solo si el mechero usa un tanque o cartucho que quepa en la balanza).** Pesa el tanque, deja el mechero
encendido con flama azul y gas abierto 10 minutos exactos, y vuelve a pesar.

**T9 · El aire del laboratorio.** Antes de T1 anota: la presión (barómetro de la escuela, o el dato de la estación
del SMN más cercana a esa hora, con su nombre), la humedad relativa (higrómetro o la misma estación) y la temperatura
del aire. Sin estos tres datos el motor no arma el mundo (§1.3).

### 10.2 Cómo se ajusta cada parámetro

c_a = 4186 J/(kg·°C), c_v = 840 J/(kg·°C), L_v = 2 256 000 J/kg (de §1.4); m_a, m_v = masas de agua y de vaso en kg.

| Parámetro | Con qué | Cómo |
|---|---|---|
| `masa` de cada recipiente | T0 | directo |
| Pérdida al aire: `h_aire` (convección) | T3 b (tapado) | en cada tramo de la curva, la pérdida total es (m_a c_a + m_v c_v) × ΔT/Δt. Se le resta la radiación calculada (§2.2) y lo que queda, entre A × (T − T_aire), es h. Ya no se ajusta una sola τ: con radiación la curva no es una exponencial exacta |
| Evaporación de la superficie: `k_e` | T3 a menos T3 b | la pérdida extra de (a), entre L_v, es el gasto de vapor; se comprueba con la masa que faltó en la balanza |
| Para comparar con hoy: τ equivalente | T3 a | pendiente de ln(T − T_aire) contra t entre 80 y 50 °C (hoy 240 s) |
| `potencia_util_W` (flama azul, gas abierto) | T1 y T3 | en el tramo de 40 a 70 °C: P = (m_a c_a + m_v c_v) × ΔT/Δt + G × (55 − T_aire) |
| La misma, por otro camino | T2 | P = Δm × L_v / 300 s + G × (T_meseta − T_aire). Debe coincidir con la anterior; si no, falta algo en el modelo |
| Presión y humedad del lugar | T9; se comprueba con T1 y T6 | la presión de T9 debe dar la T_meseta de T1 (corregida con T6) con la fórmula de §2.3. Si no coinciden por más de 1 °C, manda el barómetro y se revisa el termómetro |
| Potencia con flama amarilla (y de ahí λ₁ y la η de cada zona) | T4 | misma cuenta que T1; se guarda la razón amarilla/azul |
| Curva potencia–llave | T5 | razón media/abierta; si no es 0.5, `gasto` deja de ser lineal con la llave |
| Hollín: k_h | T4 | por ahora solo sí o no y la foto (la balanza escolar no pesa miligramos) |
| Corrección y resolución del termómetro | T6 a y b | lo que marque en hielo debe ser 0 °C; la diferencia se resta |
| Retardo del termómetro | T6 c | el tiempo en llegar a T_meta (63.2 % del salto, con las dos temperaturas **medidas**) es su τ |
| Solubilidad y rapidez de disolución k_d | T7 a | comprueba los 36 g por 100 g; el minuto de agitado ajusta k_d |
| Conservación y agua que retiene la costra | T7 b | deben quedar 5.0 g; lo que sobre es humedad |
| Gasto de gas y eficiencia η | T8 | gasto = Δm / 600 s; P_q = gasto × calor de combustión **inferior** (§2.1); η = `potencia_util_W` / P_q |
| `sobrecalentamiento_golpe_C` | — | **no se provoca en la escuela** (es peligroso); se ajusta con un video publicado y queda «verificar» |

**Cuánto se puede confiar** (con termómetro de ±1 °C, cronómetro a mano de ±1 s y balanza de ±0.1 g):

- dos lecturas de ±1 °C sobre un tramo de 30 °C: 4.7 %;
- ±1 s de cronómetro sobre los 36 s que dura ese tramo: 2.8 %;
- juntos: **5.5 % si los errores no se suman, 7.5 % en el peor caso**, y eso sin contar el retardo del termómetro.

La potencia sale entonces con un margen de **5 a 8 %** (el «5 %» de la versión 2 era optimista). Se confirma con la
dispersión de las tres repeticiones, y ese margen medido es el que usa la validación (§14). Sigue siendo suficiente:
el alumno no distingue 13 s de 14 s.

**Dónde queda:** las hojas se pasan a `docs/calibracion/<fecha>.csv` (medidas crudas, sin nombres de alumnos). Un
script (`calibrar.mjs`, después) hace los ajustes y escribe `kit/ollin/datos/calibracion.json` con fecha, instrumentos
y la dispersión de cada valor. Las pruebas de §5 con pérdidas se regeneran con esos números. El archivo lleva su
versión (§13). Hoy es la calibración de **una** escuela; si es del producto o de cada escuela lo decide Gato (§18).

### 10.3 Para los módulos que vienen (mismo estilo, cuando toquen)

- **MEC1 · Resorte del dinamómetro:** colgar masas conocidas de la balanza (monedas) y medir el alargamiento con regla:
  la pendiente de la recta es 1/k. Contar 10 oscilaciones con cronómetro: T = 2π√(m/k) lo confirma.
- **MEC2 · Balanza:** soltar el brazo desviado y contar oscilaciones y segundos hasta el reposo: da b. Agregar 0.1 g y
  medir cuánto se mueve el fiel: da la sensibilidad.
- **MEC3 · Gravedad:** péndulo de 1.00 m, 10 oscilaciones chicas: g = 4π² L / T² (fórmula del péndulo: **verificar**
  fuente antes de usarla).
- **FLU1 · Jeringas:** diámetro de cada émbolo con regla o vernier; cuánto baja una y sube la otra.
- **QUI1 · Clavo y cobre:** pesar el clavo antes y después (seco); tiempo en que la disolución pierde el azul.

---

## 11. Blindaje del motor

Principio: **Ollin nunca tumba la pieza.** Si algo se rompe adentro, se aísla, se avisa y lo demás sigue.

### 11.1 Invariantes

| Invariante | Depuración (`?ollin=1` y siempre en las pruebas de node) | En el cel del alumno |
|---|---|---|
| Ningún número es NaN ni infinito | todas las casillas, cada paso | temperatura y masa total de cada cuerpo, cada paso |
| Nada negativo que no pueda serlo (masas, moles, volúmenes, temperatura en kelvin) | cada paso | cada 20 pasos (1 s) |
| Cada casilla dentro del rango que declaró su módulo | cada paso | cada 20 pasos |
| **Masa:** por sustancia (y por elemento, con química), lo de adentro + lo que salió = lo inicial + lo que entró, a 1 × 10⁻⁹ | cada paso | cada 20 pasos |
| **Energía:** guardada + salidas = inicial + entradas, a 1 × 10⁻⁹ | cada paso | cada 20 pasos |
| Solo el dueño escribió en cada casilla (N2) | cada paso | — |
| Ninguna ocurrencia repetida (dos entradas de un evento sin su salida, §4.3) ni fuera de orden | cada paso | — |
| El estado se puede guardar y volver a leer idéntico | al terminar cada prueba | — |
| Determinismo: repetir la bitácora da la misma huella del estado | cada prueba | — |
| Los invariantes propios de cada módulo (`invariantes(ctx)`) | cada paso | — |

**Contra qué se mide el 1 × 10⁻⁹:** el error absoluto del libro (J o kg) entre lo mayor de: lo guardado al inicio
(suma de valores absolutos) o lo que ha entrado desde los depósitos. Las sumas de los libros son **compensadas**
(Kahan–Neumaier). Medido en el prototipo (§11.3): sin compensar, 100 000 pasos dejan un error de 6 × 10⁻¹⁴; el
margen es de cuatro órdenes de magnitud, y la compensación se queda por las prácticas largas.

**Los invariantes corren antes de confirmar el paso**, sobre la copia. Un paso que no los cumple nunca llega al
estado que ven la pieza, el Guíame y los historiales.

### 11.2 Qué pasa si algo se rompe

1. **El paso completo es una transacción.** Se calcula sobre una copia del estado (doble búfer: dos arreglos que se
   intercambian) y se confirma solo si pasa los invariantes. **Si un cuerpo viola un invariante:**
   - se descarta el paso **entero**: los vecinos nunca recibieron ni dieron nada en ese paso;
   - el módulo dice quién fue (`culpables`): primero busca datos de entrada rotos; si no hay, el que más se salió de
     rango. Uno por intento, en orden fijo;
   - el culpable entra en **cuarentena** con un **asiento explícito** «salió por cuarentena»: su masa y su entalpía
     pasan al depósito `cuarentena`. Se congela, se cortan sus contactos y se emite `ollin_falla` con el cuerpo, el
     módulo y el invariante;
   - el paso se repite sin él. El balance sigue cerrando, y el reporte muestra el renglón «en cuarentena».

   En la versión 2 el cuerpo «volvía a su último estado válido» cuando sus vecinos ya habían asentado lo que le dieron:
   los libros dejaban de cuadrar y la cuarentena se propagaba a toda la mesa.
2. **Un módulo lanza un error en su paso:** el núcleo lo atrapa, descarta el paso entero (no hay nada que «deshacer»:
   la copia se tira) y apaga ese módulo por el resto de la práctica. Los otros módulos siguen. `M.cuadro()` jamás
   lanza hacia la página.
3. **La pieza se entera** por el evento y `kit/aviso-error.js` muestra un aviso discreto: «Este objeto dejó de
   simularse. Reinicia la práctica para seguir usándolo». Si un paso del Guíame dependía de ese cuerpo, ofrece
   reiniciar la práctica; no se queda esperando para siempre.
4. **Reporte reproducible:** el aviso trae «copiar reporte»: versión de la API, del núcleo, de cada módulo, de sus
   datos y de la calibración (§13), semilla, bitácora de acciones con sus números de paso y el invariante roto. Sin
   datos personales. Con eso la falla se repite paso por paso en node o en el inspector (§15), con el código de
   **esa** versión, que se guarda armado.
5. **Si el paso tarda de más** (cel muy lento): baja el tope de aceleración, nunca cambia Δt ni salta pasos (rompería
   el determinismo). Si ni en tiempo normal alcanza, el mundo corre en cámara lenta y se avisa (§3). Que «en tiempo
   normal alcanza» ya no se supone: se mide (§11.3 y §11.4).
6. **Estado guardado de otra versión:** no se intenta leer; la práctica empieza de cero.
7. **Dato faltante:** un material sin calor específico no entra en la mesa; la pieza falla al armarse (en las pruebas),
   no frente al alumno.

### 11.3 Prototipo de rendimiento (hecho y medido el 15 dic)

**Qué es.** Código de medición que se tira, no el motor: `kit/ollin/prototipo/`. Solo el núcleo y el integrador
térmico, **ya con los cambios 1 a 4** (entalpía como estado, Euler implícito sobre la red, libros que cuadran, paso
como transacción con cuarentena, tiempo entero, acciones con número de paso, exponencial propia). Un script de node
(`medir.mjs`) y una página en blanco con el botón «Medir» (`medir.html`) para abrirla en un cel.

- **Mesas** (números de prueba, no datos de piezas): (a) la de la separación: 12 cuerpos, 20 contactos, 1 flama;
  (b) laboratorio libre: 50 cuerpos, 100 contactos, 2 flamas, todos conectados (el peor caso).
- **Práctica:** 100 000 pasos (83 minutos de mundo): calentar, hervir, secar, enfriar, verter, levantar la cápsula y
  volver a calentar.
- **El criterio pasa o no pasa se escribió antes de medir** (`prototipo/LEEME.md` y `criterio.js`, en un commit
  anterior al de los resultados). El tope de costo es el de la versión 2 y se juzga con CPU ×6.
- **Dónde se midió:** PC de Gato (Ryzen 7 5700X), con el semáforo de pruebas tomado. node 24.22 (V8 13.6), Chrome 159
  sin ventana (con y sin freno de CPU ×6) y Firefox 148. **No se midió en un cel real ni en Safari.**

**Resultado**

| # | Medida | Criterio | node | Chrome | Chrome, CPU ×6 | Firefox | ¿Pasa? |
|---|---|---|---|---|---|---|---|
| 1 | µs por paso, mesa (a): mediana · percentil 95 · peor bloque | p95 ≤ 20 con ×6 | 2.19 · 2.72 · 3.09 | 2.20 · 2.60 · 3.80 | **20.0 · 22.0 · 25.0** | 4 · 6 · 8 | **no, por 10 %** |
| 2 | µs por paso, mesa (b) | p95 ≤ 100 con ×6 | 29.3 · 34.1 · 45.0 | 26.5 · 29.0 · 42.5 | **230 · 239 · 272** | 40 · 55 · 80 | **no** |
| 3 | Peor bloque de 500 pasos, mesa (a) | ≤ 40 µs por paso con ×6 | 3.09 | 3.80 | 25.0 | 8 | sí |
| 4 | Paso por paso en node, 100 000 pasos | 0 pasos de más de 1 ms y 0 recolecciones de memoria | 0 pasos de más de 1 ms (el peor: 0.23 ms); **8 recolecciones** | — | — | — | **a medias** (ver abajo) |
| 5 | Auditoría de libros cada 20 pasos | ≤ 10 % del paso | 1.3 % | 0 % | 2.0 % | no se puede medir | sí |
| 6 | Energía, peor de 100 revisiones (relativo) | ≤ 1 × 10⁻⁹ | 0 | 0 | 0 | 0 | sí |
| 6 | Masa, peor de 100 revisiones (relativo) | ≤ 1 × 10⁻⁹ | 0 | 0 | 0 | 0 | sí |
| 7 | Misma huella con 1 paso por cuadro, con 200, con cuadros irregulares y tras guardar y cargar | idéntica | sí | sí | sí | sí | sí |
| 8 | Misma huella entre motores (exponencial propia) | idéntica | `28b32edbe1c94950` | la misma | la misma | la misma | sí |
| 9 | Cuarentena: 3 fallas provocadas y un error lanzado por el módulo | se aísla solo el culpable; los libros cuadran | 4 de 4 | 4 de 4 | 4 de 4 | 4 de 4 | sí |
| 10 | Cuentas a mano (las de §2.2, §5.1, §5.2, §5.5 y §5.7) | dentro de su tolerancia | 5 de 5 | 5 de 5 | 5 de 5 | 5 de 5 | sí |

El reloj de Firefox es de 1 ms: con bloques de 500 pasos sus tiempos van de 2 en 2 µs. Sus renglones de costo son
gruesos y el 5 no se puede juzgar ahí; los de exactitud sí valen.

**Se anotó, sin criterio**

| Qué | Resultado |
|---|---|
| Doble búfer (el costo de la transacción, R19) | 0.06 µs por paso en la PC; 0.4 µs con CPU ×6 (2 % del paso). No es problema |
| Suma compensada en cada asiento (R13) | 0.24 µs en la PC; con CPU ×6, 2.2 µs (11 % del paso) en la medida 1 y 0.6 µs (3 %) en la 2 |
| Conservación **sin** suma compensada, 100 000 pasos | energía 6.3 × 10⁻¹⁴, masa 1.5 × 10⁻¹⁴: cuatro órdenes de magnitud dentro del criterio |
| Modo depuración (auditar los libros en cada paso) | 2.61 µs en la PC; 23.8 µs con CPU ×6 |
| Estado guardado de la mesa (a) | 5890 caracteres |
| **`Math.exp` contra la exponencial propia**, 200 001 puntos de −40 a 40 | node y Firefox: distinta en **1** punto (x = 1: devuelven el número e exacto). **Chrome 159: distinta en 19 367 puntos** (9.7 %), por una unidad en el último dígito |
| **`Math.exp` entre motores**, en la misma PC | **no da lo mismo**: la tabla de Chrome difiere de la de node y Firefox |
| La práctica completa usando `Math.exp` | node y Firefox: misma huella que con la propia. **Chrome: otra huella** (`431cf22c72b108d7`) |

**Lo que dice la medida**

- **El diseño de la versión 3 funciona.** Los libros cuadran exactamente, la cuarentena aísla sin tumbar a los
  vecinos y el estado es idéntico bit a bit en tres motores de JavaScript.
- **Las funciones matemáticas propias no son opcionales, y ya no es una sospecha:** en la misma máquina, Chrome y
  Firefox dan `Math.exp` distinta y la práctica termina en otro estado. Con la exponencial propia, no.
- **No pasa el tope de costo con CPU ×6:** 22 µs contra 20 en la mesa (a) (21 en la segunda medida), y 239 contra 100
  en la mesa (b).
- **Renglón 4, a medias.** Ningún paso tardó más de 1 ms, que es lo que el alumno notaría. Pero sí hubo
  recolecciones de memoria. Al buscarlas se vio que no vienen de `new` ni de arreglos: en V8, **pasar o devolver un
  número decimal a una función que el compilador no integró reserva memoria**, sobre todo en los primeros segundos,
  antes de que el código se optimice. Ya caliente, el mismo mundo da 0 o 1 recolección en 100 000 pasos.

**Medida 2, después de quitar esas reservas** (cola de asientos en arreglos fijos, exponencial que lee y escribe en un
arreglo, auditoría sin devolver decimales). La huella no cambió ni un bit y todas las pruebas de exactitud siguen igual.

| Medida | Medida 1 | Medida 2 |
|---|---|---|
| Mesa (a), Chrome con CPU ×6: mediana · p95 · peor bloque | 20.0 · 22.0 · 25.0 | **19.2 · 21.0 · 21.6** (sigue sin pasar, por 5 %) |
| Mesa (b), Chrome con CPU ×6 | 230 · 239 · 272 | 222 · 234 · 277 |
| Mesa (a) en node · en Chrome sin freno (mediana · p95) | 2.19 · 2.72 · y 2.20 · 2.60 | 2.20 · 2.86 · y 2.20 · 3.00 |
| Recolecciones de memoria en 100 000 pasos (node, paso por paso) | 8 | **1** |
| Paso más lento (node) | 0.23 ms | **0.04 ms** |
| Mesa (a) con CPU ×6 **sin** suma compensada: mediana · p95 | 17.8 · 19.0 | 18.6 · 20.8 |

Entre una medida y otra el costo con CPU ×6 se mueve alrededor de 1 µs: **la mesa (a) está en el tope, no debajo**.

**Qué se propone cambiar** (decide Gato)

| Problema | Propuesta | Efecto medido o esperado |
|---|---|---|
| Mesa (a): 21 a 22 µs contra 20 | **(1) Juzgar el tope en el cel real**, no con CPU ×6 de una PC, y fijarlo por lo que importa: 1 ms por cuadro. A 22 µs caben 45 pasos por cuadro: acelerar ×135 en vez de ×150. En tiempo normal (1 paso cada 3 cuadros) se usa menos del 1 % del presupuesto. Los 20 µs salieron de una estimación de la versión 2, no de una necesidad | decisión, no código. **Es la que recomiendo** |
| Lo mismo | **(2) Quitar la suma compensada de cada asiento** y dejarla solo en la auditoría. La conservación sin compensar es 6 × 10⁻¹⁴ | medido con CPU ×6: p95 de 19.0 µs en la medida 1 (pasaría) y de 20.8 en la 2 (no). **No alcanza por sí sola** |
| Mesa (b): 239 µs contra 100 | **(3) Partir la mesa en islas** (grupos de cuerpos que se tocan) y resolver cada una. Resolver cuesta como el cubo del tamaño: una isla de 50 cuesta 70 veces una de 12; cuatro islas de 12 cuestan 4 | sin medir. No ayuda si los 50 están conectados (el caso que se midió) |
| Mesa (b), si las islas no bastan | **(4) Solución aproximada con número fijo de vueltas** (Gauss–Seidel o gradiente conjugado). Como la energía se conserva por los asientos y no por la exactitud de la solución (§2.2), una solución aproximada **sigue conservando** y sigue siendo determinista | sin medir; cambia la exactitud del camino, no el balance |
| Mesa (b), último recurso | (5) Tope de objetos activos por isla en el laboratorio libre (unos 25) | 25³ contra 50³: ocho veces menos |
| Recolecciones de memoria | **(6) Regla nueva del núcleo: dentro del paso ningún decimal cruza una llamada.** Los asientos van por una cola en arreglos fijos (cuenta y cantidad) que el núcleo aplica de un jalón; las funciones matemáticas leen y escriben en un arreglo | ya está en el prototipo (medida 2) |
| Criterio del renglón 4 | cambiarlo a lo que importa: «0 pasos de más de 1 ms» y «ya caliente, a lo más 1 recolección por cada 100 000 pasos» | decisión |

No se propone «térmico cada 2 pasos»: duplica el error del método (§2.2) para ganar lo que da la propuesta 1.

**Decisión anotada:** el diseño sigue. La estimación «5 a 20 µs» de la versión 2 se cambia por la medida: **2.2 µs
por paso en la PC y de 19 a 20 µs con CPU ×6** (percentil 95: 21 a 22) para la mesa de la separación. Los números completos están en
`kit/ollin/prototipo/resultados.json` y en `docs/rendimiento.md`.

**Medida en el cel de Gato (16 dic).** Gato abrió `kit/ollin/prototipo/medir.html` en su cel. Dio **p95 de 2.6 µs
por paso** y la huella **`28b32edbe1c94950`**. Junto a lo medido en la PC (mesa (a), percentil 95):

| Dónde | p95, µs por paso | Huella |
|---|---|---|
| **Cel de Gato** | **2.6** | `28b32edbe1c94950` |
| node 24 (PC) | 2.72 (medida 1) · 2.86 (medida 2) | la misma |
| Chrome 159 (PC) | 2.60 · 3.00 | la misma |
| Chrome con CPU ×6 (PC) | 22.0 · 21.0 | la misma |
| Firefox 148 (PC, reloj de 1 ms) | 6 · 4 | la misma |

- **El cel de Gato va igual que la PC sin freno** (2.6 contra 2.6 a 3.0 µs) y unas 8 veces más rápido que «Chrome con
  CPU ×6». El freno ×6 era una alarma demasiado pesimista para ese cel.
- **Renglón 1 del criterio, juzgado en el cel real como proponía la propuesta (1): pasa** (2.6 contra un tope de 20).
  A 2.6 µs caben unos 380 pasos en 1 ms de cuadro: el tiempo acelerado ×150 (50 pasos por cuadro) usa 0.13 ms.
- **Misma huella en un cuarto motor y en otro aparato:** el estado final de 100 000 pasos es idéntico, bit a bit, en
  el cel y en la PC. Las funciones matemáticas propias cumplen lo que prometían.
- **Falta anotar:** marca, modelo, memoria y navegador del cel (lección 4; el dato vale «con nombre»), la mediana y el
  peor bloque, y la mesa (b). **No es el cel más débil que usarán los alumnos:** el tope se fija con ese, cuando se
  tenga. Safari sigue sin medir.

### 11.4 Rendimiento vigilado siempre

El prototipo es una foto. Para que el costo no se degrade sin que nadie lo vea:

- **La medida entra a la suite** (`probar-ollin.mjs`, con `tinybench`, MIT, solo en desarrollo): mesas (a) y (b), µs
  por paso, con tope. Falla si se pasa. Se corre con el semáforo de pruebas (lección 13).
- **Cero reservas dentro del paso, comprobado, no supuesto:** la suite cuenta las recolecciones de memoria de 100 000
  pasos ya calientes y falla si hay más de una.
- **El dato que decide es el de un cel real, con nombre:** marca, modelo, memoria y navegador del cel más débil que
  se tenga, medido con `medir.html` (lección 4). CPU ×6 en una PC es solo la alarma temprana: la memoria caché y el
  compilador de un cel se portan distinto.
- **Historial** en `docs/rendimiento.md`: una fila por medida, con fecha y versión, para ver la tendencia.
- **Reglas en marcha** (§3): si el paso no alcanza, cámara lenta con aviso; con la pestaña oculta, pausa. Nunca se
  saltan pasos.

---

## 12. Límites declarados

Cada módulo lleva estos límites en su campo `limites`, para que la ficha de la pieza los pueda mostrar. Regla común:
**cuando una simplificación deja de valer, Ollin lo dice («esto no se simula») en vez de inventar.**

**Núcleo**

| Simplificación | Deja de valer cuando | Qué hace |
|---|---|---|
| Paso de 50 ms | algo dura menos de 0.1 s (chispa, golpe, llamarada) | se trata como evento instantáneo, sin forma en el tiempo |
| Mundo de objetos sueltos, sin espacio continuo | importa la forma del flujo (humo, corrientes en el líquido) | eso es de la física visible, que lo imita sin simularlo |

**Térmico**

| Simplificación | Deja de valer cuando | Qué hace |
|---|---|---|
| Un cuerpo, una sola temperatura | el cuerpo es largo o grueso y se calienta de un lado: varilla en la flama, vaso de pared gruesa | la pieza lo parte en tramos (una varilla = 5 cuerpos en fila); así sí se ve avanzar el calor |
| El líquido es una temperatura (dos capas si está quieto) | líquido alto calentado arriba, capas de distinta densidad | fuera de alcance; el tubo de ensayo es el único caso con capas |
| El calor se reparte con un método de primer orden (§2.2) | algo cambia más rápido que el paso de 50 ms | llega al mismo final y conserva la energía; el camino se suaviza (error ≈ Δt / 2τ) |
| La flama son zonas con una eficiencia de calibración, interpolada entre zonas | viento, varias flamas juntas | la eficiencia cambia de forma continua con la posición; el viento no se simula |
| Convección al aire con coeficiente constante | corriente fuerte, cuerpos muy calientes | la radiación va aparte y siempre encendida; el resto, calibración |
| Pared con películas de coeficiente constante | líquido hirviendo o agitado (la película cambia mucho) | calibración; se declara |
| Lo disuelto sube el punto de ebullición con la cuenta ideal | salmuera concentrada: al saturar la cuenta da +5.7 °C y lo medido es unos +8.3 °C | se declara en la ficha; caso de validación (§14) |
| Mezclas de líquidos solo con coeficientes de actividad con fuente | agua con alcohol, hoy sin coeficientes | la temperatura de ebullición y el vapor son tendencia; no hay práctica de destilación |
| Calor latente que cambia con la temperatura solo por los calores específicos (§1.5) | — | a 25 °C queda 1.0 % abajo del valor de tabla |
| Sin calor de disolución ni de mezcla | sales que enfrían o calientan mucho al disolverse | lista cerrada de sustancias; se declara |
| El vapor desaparece al ambiente | recipiente tapado o cerrado (sube la presión) | **no se simula**: calentar algo cerrado da aviso y no avanza |
| Evaporación y disolución con constantes ajustadas | fuera del intervalo calibrado (20 a 100 °C, vasos escolares) | marcado «calibrar» |
| Hervor violento con un umbral | siempre es aproximado: en la vida real es azaroso | usa el azar de la semilla; enseña la causa, no predice el instante |
| Sólidos que no se funden | arriba del punto de fusión de la sal (800.7 °C) o del ablandamiento del vidrio (825 °C) | evento `se_agrieta` o `se_quema` antes; no hay metal ni vidrio fundido |

**Química**

| Simplificación | Deja de valer cuando | Qué hace |
|---|---|---|
| Disoluciones ideales (cuenta la concentración, no la actividad) | disoluciones concentradas; pH menor a 1 o mayor a 13 | el pH calculado se aparta del real; ver el pendiente del vinagre (§8.1) |
| El equilibrio ácido-base es instantáneo | nunca importa a escala del aula | — |
| Rapidez con orden fijo y k calibrada | reacciones de varios pasos, catálisis | solo las reacciones de la tabla, cada una calibrada |
| Solo ocurre lo declarado | cualquier mezcla fuera de la tabla | «esta mezcla no se simula»; lista cerrada de sustancias escolares |
| Los gases que se producen se van | se quiere recoger o medir el gas | fuera de alcance por ahora |
| K_a y K_w a 25 °C (K_w también a 100 °C) | pH en caliente de ácidos débiles | se usa el de 25 °C y se declara |

**Mecánica**

| Simplificación | Deja de valer cuando | Qué hace |
|---|---|---|
| Cuerpos rígidos con uno o dos grados de libertad por mecanismo | objetos que ruedan, giran libres o chocan entre varios | no es un motor de cuerpos rígidos en 3D; esos movimientos son animación de la página |
| Resorte lineal | se estira más allá de su límite | evento `se_deforma`; el límite viene de la ficha del resorte |
| Sin arrastre del aire | hoja de papel, pluma, caída larga | arrastre opcional de calibración; apagado, todo cae igual (y se declara) |
| Rebote con un coeficiente | objetos que se rompen | evento `se_rompe` por umbral de la ficha |
| Fricción simple en el pivote y en la mesa | deslizamientos finos | calibración |
| Energía exacta solo con solución exacta | fuerzas que cambian (Verlet) | tolerancia de energía declarada, que baja con el cuadrado del paso |

**Fluidos**

| Simplificación | Deja de valer cuando | Qué hace |
|---|---|---|
| Líquido en reposo, superficie horizontal | chorros, olas, remolinos, derrames | el vertido es del kit (`liquido.js`), que lo imita |
| Líquido incompresible, densidad fija por temperatura | — (vale en el aula) | — |
| Sin viscosidad en la manguera | manguera larga o muy delgada, movimiento rápido | la prensa responde al instante; retardo de calibración si hace falta |
| Sin tensión superficial | menisco, gotas, capilaridad, aguja que flota | el menisco es visual; lo demás no se simula |
| Aire atrapado a temperatura fija | compresión rápida | se ignora |

**Electricidad (esbozo)**

| Simplificación | Deja de valer cuando | Qué hace |
|---|---|---|
| Corriente directa ya establecida | encendido de capacitores, bobinas, corriente alterna | fuera de alcance |
| Componentes ideales; LED por tramos | cerca del voltaje de encendido del LED | brillo aproximado |
| La pila no se gasta | prácticas largas | opcional: capacidad de la hoja de datos |

**Óptica (esbozo)**

| Simplificación | Deja de valer cuando | Qué hace |
|---|---|---|
| Rayos cercanos al eje y lentes delgadas | lentes gruesas, ángulos grandes, objetivos de microscopio | el microscopio no usa lentes delgadas: desde el 21 dic 2026 va con cuentas de apertura ([ollin-optica.md](ollin-optica.md)) |
| Un índice por medio (más la dispersión del prisma) | colores en los bordes de una lente | no se simula |
| Sin difracción ni interferencia | rendijas, redes | el espectroscopio usa su propio modelo, ya citado en su ficha |

---

## 13. Versionado

Hoy `version: 1` en un módulo no dice qué pasa cuando algo cambia. Cinco cosas llevan versión, cada una por su lado:

| Qué | Forma | Ejemplo | Quién la lee |
|---|---|---|---|
| **Interfaz núcleo–módulo** (§0.2) | un entero | `interfaz: 1` | el núcleo, al enchufar |
| **API de piezas** (§4) | mayor.menor | `1.0` | las piezas y sus suites |
| Núcleo y cada módulo | mayor.menor.parche | `termico 1.0.0` | reportes de falla |
| **Cada tabla de datos** | número + fecha | `termico.json` 1 (15 dic 2026) | reportes; fichas de las piezas |
| **Calibración** | fecha + escuela + instrumentos | `2027-01-20 · la escuela` | reportes; validación (§14) |

**Reglas**

1. **Número mayor si rompe piezas; menor si solo agrega.** Rompe: quitar o renombrar una función, una casilla de
   `M.estado()`, un evento o una acción; cambiar una unidad; cambiar lo que significa un valor. Agrega: función,
   casilla, evento o dato nuevo. Un arreglo que no cambia resultados es parche.
2. **Aviso de un ciclo antes de quitar.** Lo que se va a quitar sigue funcionando una versión menor completa, marcado
   «se retira»: sale en el inspector (§15) y hace fallar la suite de la pieza que lo use, con el nombre del reemplazo.
3. **El núcleo se niega a enchufar un módulo de otra versión mayor de la interfaz.** Falla al armar el mundo, en las
   pruebas, con un mensaje que dice las dos versiones. No intenta adaptarse.
4. **Registro de cambios** en `docs/ollin-cambios.md`: una entrada por versión, con qué cambió, por qué y qué piezas
   toca. Un cambio que mueve las huellas de regresión (§5.8) no entra sin su entrada.
5. **Los nombres de §4 quedan congelados como API 1.0.** Cambiarlos antes de la fase 1 es gratis; después cuesta una
   versión mayor.
6. **Datos:** cada valor de una tabla lleva su fuente y la fecha en que se abrió. Cambiar un valor sube la versión de
   esa tabla. Cerrar un «verificar» también.
7. **`M.version`** entrega las cinco. Van dentro de cada estado guardado y de cada reporte de falla.
8. **Estado guardado de otra versión:** para el alumno la práctica empieza de cero (§11.2, punto 6). Pero un reporte
   de falla necesita el código de **esa** versión: cada versión publicada se guarda armada en
   `kit/ollin/versiones/<versión>/` (la escribe `npm run armar`; nunca a mano), y el inspector y `repetir.mjs` cargan
   la que diga el reporte. Solo las publicadas; las intermedias no.

---

## 14. Validación contra experimentos, con margen de error

Las pruebas de §5 comprueban que el código hace la cuenta que se le escribió (**verificación**). Ninguna comprueba que
la cuenta se parezca al laboratorio (**validación**). Son dos cosas, y la segunda es la que le importa al alumno.

**Tres niveles.** Cada caso lleva valor de referencia, margen aceptado y resultado.

1. **Contra un oráculo**, en node y fuera de la página: CoolProp (MIT; pesa 10 MB, por eso no entra a la página) para
   las propiedades del agua. Más adelante ngspice para los circuitos.
2. **Contra un experimento publicado**, con su cita abierta (lección 10).
3. **Contra la escuela:** las curvas completas de T1 a T9 (§10), no solo los parámetros ajustados. Cada experimento
   se hace **cuatro** veces: con dos se ajusta la calibración y con las otras dos se valida. El motor pasa si la curva
   simulada cae dentro de la **banda medida**: entre la menor y la mayor de las repeticiones de validación, ensanchada
   por la resolución del instrumento (±1 °C, ±1 s, ±0.1 g).

| # | Caso | Referencia | Margen aceptado | Resultado |
|---|---|---|---|---|
| V1 | Presión de vapor del agua, de 0 a 100 °C cada 5 °C | CoolProp | 0.1 % con IF97; 1 % mientras se use Antoine por tramos | pendiente |
| V2 | Punto de ebullición del agua a 0.78 bar y a 1 atm | CoolProp | 0.1 °C | pendiente (a mano: 92.8 y 100.0 °C, §5.6) |
| V3 | Calor para evaporar a 25, 60 y 100 °C | CoolProp | 1.5 % | pendiente (a mano, a 25 °C: 1.0 % abajo, §1.5) |
| V4 | Sube el punto de ebullición con 10 g de sal en 50 g de agua | K_b de [Q] t. 11.2: 3.5 °C | ± 0.5 °C | a mano: 3.3 °C, dentro |
| V5 | Salmuera saturada | [R]: 107.7 ± 0.1 °C a 0.98 atm | ± 3 °C | a mano: 105.1 °C, dentro por poco (2.6 °C abajo); límite declarado en §12 |
| V6 | Agua con alcohol: temperatura de ebullición | — | — | **sin validar** (§2.3: hoy no se simula) |
| V7 | Curva de calentamiento de 100 mL (T1) | escuela | banda medida | pendiente de T1 |
| V8 | Meseta de ebullición contra la presión medida (T1, T6 y T9) | escuela | ± 1 °C | pendiente |
| V9 | Masa evaporada en 5 minutos de hervor (T2) | escuela | banda medida (se espera 5 a 8 %) | pendiente |
| V10 | Curvas de enfriamiento, tapado y destapado (T3) | escuela | banda medida | pendiente |
| V11 | Flama amarilla y llave a la mitad (T4, T5) | escuela | banda medida | pendiente |
| V12 | Retardo del termómetro (T6 c) | escuela | ± 1 s | pendiente |
| V13 | Sal recuperada al evaporar (T7 b) | 5.0 g pesados | ± 0.1 g | pendiente |
| V14 | Curva de enfriamiento contra un experimento publicado | por buscar (no se abrió ninguno) | — | **sin validar** |

**Reglas**

- Los resultados viven en `docs/validacion-ollin.md`, con fecha y con las versiones de módulo, datos y calibración
  (§13). El archivo nace con la fase 1, cuando haya motor que validar. **Hoy todo está «pendiente» o «sin validar».**
- La suite de node corre V1 a V5 siempre; V7 a V13 se regeneran cuando cambia la calibración.
- **Cada pieza publica en su ficha** «validado contra: … con margen de …» o «sin validar», por fenómeno. Una pieza no
  puede decir «como en la vida real» de un fenómeno sin validar.
- Si un caso queda fuera de su margen, no se ensancha el margen: se corrige el modelo o se declara el límite en §12.

---

## 15. Inspector de depuración (`?ollin=1`)

Sin esto, el «reporte reproducible» de §11.2 no tiene dónde abrirse. El inspector es una herramienta del taller, no
del alumno.

**Cómo se abre:** `?ollin=1` al final de la dirección de cualquier pieza que use Ollin (sustituye a `?ollin=depurar`).
Solo entonces se carga `kit/ollin/inspector.js`: al alumno no le cuesta ni un byte. Funciona en la PC y en el cel
(panel del kit sobre la pieza). Además prende los invariantes de depuración en cada paso (§11.1).

| Parte | Qué muestra | De dónde sale |
|---|---|---|
| **Casillas** | tabla viva por cuerpo: cada casilla con su valor, su unidad guardada y la de lectura, su dueño y su rango | el estado y los `campos` de cada módulo |
| **Flujos del paso** | quién dio qué a quién y por qué, en este paso o entre dos marcas | la diferencia de los acumuladores de los libros |
| **Tiempo** | pausa, un paso, 20 pasos, ir al paso N, factor de aceleración | el núcleo |
| **Reporte** | pegar un «reporte copiado» y repetirlo paso por paso hasta el paso de la falla, con el código de esa versión | bitácora + semilla + versiones (§13) |
| **Gráfica y eventos** | cualquier casilla contra el tiempo y la línea de tiempo de eventos, con sus entradas y salidas | historiales (§9.1) |
| **Costo** | µs por paso de cada módulo, mediana y peor caso de los últimos 200 pasos | reloj de la página (el motor no lo lee) |
| **Avisos** | invariantes rotos, cuarentenas, escrituras en casilla ajena, usos de algo que «se retira» | blindaje (§11) y versionado (§13) |
| **Versiones y huella** | `M.version` y la huella del estado, para comparar con otro aparato | núcleo |

**Reglas**

- El inspector solo lee (regla M3), salvo sus controles de tiempo. No puede escribir casillas: un estado que no se
  alcanza con acciones de la mano no sirve para repetir nada.
- Lo mismo corre sin pantalla: `node kit/ollin/repetir.mjs reporte.json --hasta 5000` imprime las mismas tablas.
- **Prueba de aceptación:** se provoca una cuarentena, se copia el reporte, se pega en el inspector de otra máquina y
  se llega al mismo paso con la misma huella.

---

## 16. Ollin en una página (para quien hace piezas)

*Esta sección es para el carril C. Se lee sola; no hace falta el resto del documento.*

**La idea.** Tu pieza ya no dice qué pasa en cada paso. Describe la mesa y lo que hace la mano; Ollin calcula lo que
pasa, y tu página lo dibuja y lo pregunta.

**Tu primera mesa**

```
import { crearMundo } from "../kit/ollin/nucleo.js";
import { termico } from "../kit/ollin/termico.js";
import calibracion from "../kit/ollin/datos/calibracion.json" with { type: "json" };

const M = crearMundo({ modulos: [termico], calibracion, semilla: 1 });
M.objeto("vaso", { material: "borosilicato", masa_g: 98, capacidad_mL: 250, area_aire_cm2: 150 });
M.poner("vaso", { agua_g: 100, temperatura_C: 22 });
M.contacto("tela", "vaso", { area_cm2: 30, tipo: "apoyado" });
M.flama("mechero", { gas: "lp", llave_grados: 90, collarin_grados: 45, boca_m: [0, 0.12, 0] });
M.cuando("hierve", "vaso", () => sonido("hervor"));

function cuadro(ms) { M.cuadro(ms); pintar(M.ver("vaso")); }      // cada cuadro: avanza el mundo y dibuja lo que hay
```

**Cinco reglas**

1. **Tu página solo escribe lo que hace la mano:** `objeto`, `poner`, `mover`, `contacto`, `soltar`, `verter`, `flama`.
2. **Tu página no calcula fenómenos:** nada de `temperatura +=`, ni cronómetros de «a los 6 s hierve».
3. **Lo que se ve y el Guíame solo leen:** `M.ver(id)`, `M.estado()`, `M.cuando(evento, id, fn)`.
4. **Las unidades van en el nombre:** `masa_g`, `temperatura_C`, `area_cm2`, `volumen_mL`. Si un número no trae
   unidad en su nombre, está mal escrito.
5. **El tiempo es del mundo:** usa `M.t_s` y `__t`, no el reloj del navegador. Para esperar, `M.adelantar(segundos)`.

**Lo que puedes preguntar**

| Quiero… | Uso |
|---|---|
| dibujar un objeto | `M.ver("capsula")` → `temperatura_C`, `liquido_mL`, `hierve`, `cristales_g`, `hollin_mg`, `daño`… |
| una condición del Guíame | `capsula_hierve durante 5 s` · `mechero_tipo_de_flama == azul` · `capsula_agua_mL < 5` |
| enterarme de algo que pasó | `M.cuando("se_seca", "capsula", fn)`: llega una vez por ocurrencia |
| lo que marca la balanza | `M.masa_g("capsula")` |
| una gráfica | `M.seguir("capsula_temperatura", { cada_s: 1 })` y `kit/grafica.js` |
| explicar por qué | `M.marcar("inicio")` … `M.balanceTexto("capsula", { desde: "inicio" })` |
| volver a empezar | `M.cargar(estadoInicial)` (guárdalo con `M.guardar()` al armar la mesa) |

**Errores frecuentes**

| Lo que ves | Por qué | Qué hacer |
|---|---|---|
| «falta un dato: porcelana.calor_especifico» al armar | el material no tiene ese dato en la tabla | pídelo a A en tu archivo de carril; no pongas un número creíble (lección 9) |
| «falta la presión del ambiente» | no pasaste `calibracion` | pásala siempre; no hay valor por omisión |
| «escribiste en una casilla ajena» | tu página o tu módulo puso un valor que no es suyo | usa la acción de la mano que corresponde |
| el Guíame no avanza en «durante 5 s» | la condición usa un toque, no el estado del mundo | escríbela con casillas de `M.estado()` |
| aviso «Este objeto dejó de simularse» | Ollin aisló un objeto (`ollin_falla`) | copia el reporte del aviso y pásalo a A; no lo escondas |
| «esto no se simula» en la ficha | juntaste algo que no está en las tablas | es correcto: se declara, no se inventa (§12) |
| guardaste `M.estado()` y cambió solo | es siempre el mismo objeto, actualizado | copia los valores que necesites |
| todo va muy lento con el tiempo acelerado | el paso no alcanza en ese aparato | Ollin baja el factor solo; mira el costo en `?ollin=1` |

**Para depurar:** agrega `?ollin=1` a la dirección (§15).

**Lo demás, cuando exista el motor (fase 1):** `docs/ollin-piezas.md`, con una receta por cada pieza migrada y la
**referencia generada del código** (`generar-doc-ollin.mjs` lee `campos`, `derivadas`, `eventos`, `acciones` y `limites`
de cada módulo y escribe el catálogo de casillas, eventos y unidades). Lo generado nunca se edita a mano y la suite
falla si quedó viejo, igual que el armado (lección 12).

---

## 17. Respuesta a la revisión de B

La revisión (`docs/revision-ollin.md`) es correcta en lo importante: los cinco errores de fondo existían y los rehíce
uno por uno antes de corregirlos. **No se rechaza ningún cambio.** De los 31: 13 obligatorios y 12 recomendados
aplicados, 6 opcionales anotados (§18). En ocho puntos el cambio se aplicó con un número distinto al de la revisión o
con una decisión propia; van aquí con su cuenta.

### 17.1 Donde no coincido con la revisión

**a) F1 · El calor inferior del propano es 46.33 kJ/g, no 46.6.**
La revisión resta el calor latente del agua a 100 °C: 4 × 18.015 × 2.256 = 162.6 kJ/mol. Pero el calor de combustión
de NIST es a 25 °C, y a 25 °C evaporar agua cuesta más. Con las entalpías de formación de [Q] G (abiertas el 15 dic):
−241.82 − (−285.83) = 44.01 kJ/mol. Entonces 2219.2 − 4 × 44.01 = **2043.2 kJ/mol = 46.33 kJ/g** (772 W por gramo por
minuto). La diferencia con la revisión es 0.7 %; el cambio de fondo (usar el inferior) se aplica igual.

**b) E1 · La columna «lo correcto» del primer caso.** La revisión dice que vaso y agua quedan «los dos a 42.8 °C». El
equilibrio es (16.8 × 100 + 41.86 × 20) / 58.66 = **42.91 °C**, y a los 10 s todavía no llegan: la constante de tiempo
es 12.0 / 6 = 2.0 s y queda 80 × e⁻⁵ = 0.54 °C de diferencia, es decir **43.29 y 42.76 °C**. Con la fórmula de la
versión 2 me salen 43.37 y 42.85 °C (la revisión anota 43.2 y 42.7). Los **5.09 J** que sobran coinciden, y la
conclusión no cambia: el integrador inventaba energía.

**c) F3 · Cuánto sube el punto de ebullición con sal.** La revisión usa K_b (3.5 y 6.3 °C). El motor usa la fracción
molar del agua en la presión de vapor, que es lo que la misma revisión pide («es la misma ecuación»): da **3.3 y
5.7 °C**. Las dos cuentas son ideales y las dos quedan cortas contra lo medido (unos 8.3 °C al saturar). Se declara
(§12) y es el caso V5 de validación.

**d) E5 · Diferencias de redondeo en la tabla de radiación.** Con 295.15 K de aire salen 602, 2170 y 10 091 W/m² (la
revisión: 601, 2168 y 10 082). No cambia nada.

**e) Cambio 9 · Dónde vive la validación.** El plan, con margen por caso, quedó en §14 de este documento. El archivo
`docs/validacion-ollin.md` que pide la revisión se crea con los primeros resultados (fase 1): hoy sería una tabla vacía.

**f) Cambio 18 · IAPWS-IF97.** Se adopta como decisión de diseño, pero **los coeficientes no se escribieron**: el PDF
se bajó y no se pudo leer su texto (lección 9). Mientras, siguen los tramos de Antoine con su hueco declarado.

**g) Cambio 16 · Agua con alcohol.** De las dos salidas que da la revisión se tomó «declarar que no se simula», porque
los coeficientes de actividad no tienen fuente abierta.

**h) §3 de la revisión · Reusar `@stdlib` para la exponencial.** El prototipo usa una transcripción directa del mismo
algoritmo (30 líneas, sin dependencias). Cuál de las dos entra al motor se decide al implementar: dan los mismos bits.

### 17.2 Lo que el prototipo agregó a la revisión

- **D2 ya estaba bien.** La revisión dice que el documento cita la tabla 14.1 para el hielo y el agua de mar. El
  documento ya citaba la 14.2 (§8.3). El 15 dic se volvió a abrir la página: hielo (917) y agua de mar (1030) están en
  la tabla 14.2, «Densities of Water»; la 14.1 es toda a 0 °C. Sin cambio.
- **E4 · Un culpable por intento.** Con el integrador implícito, una falla se reparte a los vecinos en el mismo paso:
  al meter 10¹² W en el agitador, cinco cuerpos se salieron de rango. Aislar a todos habría tumbado media mesa. La
  regla quedó: primero datos de entrada rotos; si no, **solo el que más se salió**, y el paso se repite (§11.2).
- **R3 · `Math.exp` sí difiere, medido:** en la misma PC, Chrome 159 y Firefox 148 dan resultados distintos en 9.7 %
  de los puntos probados, y la práctica termina en otro estado. node 24 y Firefox coinciden entre sí. Con la
  exponencial propia los tres dan la misma huella (§11.3).
- **R13 · La suma compensada no hace falta para el 1 × 10⁻⁹:** sin ella, 100 000 pasos dejan 6 × 10⁻¹⁴. Cuesta entre
  3 y 11 % del paso con CPU ×6, según la medida. Se puede dejar solo en la auditoría (§11.3).
- **R19 · El doble búfer es barato:** 2 % del paso.
- **R14 y R15 · Hay una reserva de memoria que la revisión no vio:** en V8, pasar o devolver un decimal a una función
  no integrada reserva memoria. De ahí la regla «ningún decimal cruza una llamada dentro del paso» y la cola de
  asientos (§11.3).
- **Consecuencia de E2 que la revisión no pidió:** desaparece la casilla `calor_entrante_W`. El calor entre módulos
  también viaja por el libro (§0.3).
- **Lo que cuesta el cambio 1:** Euler implícito es de primer orden. La revisión no lo dice; aquí queda declarado con
  números (§2.2) y con su prueba de convergencia (§5.8).
- **El tope de 20 µs no se cumple con CPU ×6** (22 µs en la primera medida, 21 en la segunda). Propuestas en §11.3.

### 17.3 Los 31 cambios, uno por uno

| # | Cambio | Estado | Dónde |
|---|---|---|---|
| 1 | Integrador que conserva la energía (Euler implícito sobre la red) | aplicado | §2.2; prototipo |
| 2 | Entalpía como casilla conservada; la temperatura se deriva | aplicado | §0.2, §0.3, §1.1, §1.2, §1.5, §2.3; prototipo |
| 3 | El paso como transacción, con asiento de cuarentena | aplicado | §0.1, §11.1, §11.2; prototipo |
| 4 | Determinismo (paso en las acciones, tiempo entero, funciones propias, índices, codificador, freno en el paso) | aplicado | §0.1, §3, §4; prototipo |
| 5 | Histéresis y «una vez por ocurrencia» | aplicado | §4.3, §11.1 |
| 6 | Mecánica con integrador exacto y tolerancias realistas | aplicado | §8.2, §12 |
| 7 | Radiación siempre encendida | aplicado | §2.2, §12; prototipo |
| 8 | Unidades: SI guardado, laboratorio en la lectura; solubilidad por 100 g de agua | aplicado | §0.2, §1.1–1.4, §2.5, §4 |
| 9 | Plan de validación con margen por caso | aplicado (ver 17.1 e) | §14 |
| 10 | Versionado; nombres de §4 congelados | aplicado | §13, §4 |
| 11 | `M.estado()` y libros sin reservar memoria; medido con el doble búfer | aplicado | §0.1, §4.2, §9.2, §11.3 |
| 12 | Compactación de historiales: mínimo y máximo de cada cuatro | aplicado | §9.1 |
| 13 | Presión y humedad desde la calibración, sin valor por omisión | aplicado | §1.3, §4, §10 (T9) |
| 14 | Calor de combustión inferior | aplicado, con otro número (17.1 a) | §1.4, §2.1, §5.7, §10.2 |
| 15 | Sal y azúcar en la presión de vapor | aplicado (17.1 c) | §2.3, §5.3, §12 |
| 16 | Agua–etanol: coeficientes con fuente o «no se simula» | aplicado: no se simula (17.1 g) | §2.3, §12 |
| 17 | Pared con película del líquido | aplicado | §2.2, §1.4 |
| 18 | Presión de vapor con IAPWS-IF97 | aplicado como decisión; coeficientes «verificar» (17.1 f) | §1.4, §14 |
| 19 | Inspector de depuración | aplicado | §15 |
| 20 | Pruebas de propiedades, de regresión y de convergencia | aplicado | §5.8 |
| 21 | Rendimiento en la suite, cel real con nombre, cámara lenta, pestaña oculta | aplicado | §3, §11.4 |
| 22 | Documentación para quien hace piezas | aplicado | §16 |
| 23 | Flama continua; masa mínima de «seco»; reparto proporcional; bisección del pH | aplicado | §2.1, §2.6, §0.2, §8.1 |
| 24 | Calibración: T3 tapado y destapado; 63.2 % con lo medido; margen recalculado | aplicado | §10 |
| 25 | Las seis citas y los «verificar» ya resueltos | aplicado; D2 ya estaba bien (17.2) | §1.4, §8 |
| 26 | Revisión de unidades en depuración | pendiente (opcional) | §18 |
| 27 | Intervalos por incertidumbre | pendiente (opcional) | §18 |
| 28 | uPlot para las gráficas | pendiente (opcional) | §18 |
| 29 | Calibración por producto o por escuela | pendiente (decisión de Gato) | §18 |
| 30 | Rapier determinista | pendiente (opcional) | §18 |
| 31 | Renumerar los riesgos de §6 | pendiente (opcional) | §18 |

Contradicciones internas de la revisión: C1 (unidades), C2 (compactación), C3 (eventos), C6 (se mide en vez de
afirmar), C7 y C8 (calibración) quedaron corregidas con los cambios de arriba. C4 (masas atómicas de Fe y Cu sin
abrir) queda anotada en §5.8. C5 es el cambio 31.

---

## 18. Pendientes

**Los seis cambios opcionales de la revisión** (no se aplicaron; se retoman cuando toque):

| # | Pendiente | Cuándo conviene |
|---|---|---|
| 26 | **Revisión de unidades en depuración:** `ctx.dato` y `ctx.leer` devuelven la unidad y el núcleo revisa que cada asiento use la unidad de su libro | con la fase 1; es barato si se hace junto con el inspector |
| 27 | **Intervalos por incertidumbre:** correr cada prueba con los datos y la calibración en sus extremos y publicar el intervalo, no un solo número | cuando haya calibración medida (su dispersión es el insumo) |
| 28 | **uPlot** (MIT, 22 KB comprimido) para las gráficas | antes de escribir `kit/grafica.js`: probar que pinta bien sobre `lienzo-seguro.js` y que el cursor táctil sirve |
| 29 | **¿La calibración es del producto o de cada escuela?** Otra escuela, a otra altura y con otro mechero, verá números que no son los suyos | **decisión de Gato**, antes de vender fuera de su escuela |
| 30 | **Rapier determinista** (Apache-2.0, 1.17 MB comprimido) | solo si el laboratorio libre llega a necesitar choques entre objetos sueltos |
| 31 | **Renumerar los riesgos de §6** (van 1–7, 10, 11, 8, 9, 12, 13) | en la siguiente edición del documento |

**Otros pendientes que deja la versión 3**

- **Medir en un cel real** (lección 4): **hecho en el cel de Gato el 16 dic** (p95 2.6 µs, misma huella; §11.3).
  Falta repetirlo en el cel más débil que se tenga y anotar marca y modelo en `docs/rendimiento.md`.
- **Safari:** no se midió (no hay dónde en esta PC). Es el motor de todos los iPhone.
- Copiar los coeficientes de IAPWS-IF97 con el PDF a la vista y comprobar sus tres valores de la tabla 35.
- Confirmar en el PDF la tabla 13 de la NOM-016-CRE-2016.
- Coeficientes de actividad agua–etanol con fuente abierta; un experimento publicado de curva de enfriamiento (V14).
- Los «verificar» que ya venían: gasto del mechero, porcelana, nicromo, latón, flama amarilla, temperatura del rojo,
  autoignición del butano, masas atómicas de Fe y Cu, ley de Boyle, fórmula del péndulo, K_a del cítrico, pH del vinagre.
- Emisividades y coeficientes de película con fuente (hoy 0.9, 8 y 500 de prueba).

---

## 19. Fase 1 construida (16 dic)

Encargo de Gato del 16 dic: núcleo y módulo térmico. Son los puntos 1 y 2 de la fase 1 de §6. Los puntos 3 a 6
(`mezcla.js`, `fenomenos.js`, `grafica.js`, Guíame, reglas en `revisar-duenos.mjs`) **no se hicieron**: tocan piezas
de C o esperan a que una pieza use el motor.

**Archivos** (en `kit/ollin/`)

| Archivo | Qué es |
|---|---|
| `nucleo.js` | el núcleo, sin física (regla N1, comprobada en la suite): estado en un solo arreglo con doble búfer, libros con asientos y suma compensada, paso como transacción, invariantes, cuarentena, tiempo en pasos enteros, acciones con número de paso, eventos, vista plana, guardar y cargar, huella |
| `termico.js` | módulo térmico 1.1.0 (desde el 16 dic: alambre delgado, bandera `alambre_rojo` y aviso `ebullicion_violenta`; docs/ollin-cambios.md): entalpía como estado, Euler implícito con Cholesky, ebullición con calor latente y presión, lo disuelto sube el punto de ebullición, evaporación, disolución y cristalización, secado, flama por zonas continuas, peligro para la mano (§19.2) |
| `mates.js` | exponencial, logaritmo y potencia propios (fdlibm); huella FNV-1a |
| `ambiente.js` | de la altitud a la presión y al punto de ebullición del agua (§19.1) |
| `datos/termico.json` | tablas de §1.4 con fuente; lo que no tiene fuente va sin valor y con «verificar» |
| `datos/calibracion.json` | calibración **de prueba** (nada medido en la escuela todavía) |
| `probar-ollin.mjs` (en `modelos/kit-instrumentos/fuentes/`) | la suite: node, sin Chrome ni semáforo; entra a la CI |

**Resultado de la suite** (node 24, PC de Gato)

| Qué | Resultado |
|---|---|
| Cuentas a mano de §5.1 a §5.7 | todas dentro de su tolerancia: 13.40 s · 90.25 s · 18.75 s · 103.29 °C · 27.78 g · 4.601 g · 10.000000000 g · 5.75 s y 34.15 s · 49.4334 °C · 332.75 s · 100.0 y 92.83 °C · 50.000000 °C · 602.1 W/m² · 2418.4 kJ/kg |
| Las tres cuentas de §2.2 | 43.32 y 42.75 · 34.09 y 30.42 · 938.10 y 22.06 °C; 0 J de diferencia |
| Convergencia (Δt 50, 25 y 12.5 ms) | error 0.00307 · 0.00153 · 0.00077 °C: baja a la mitad |
| Conservación | energía y masa: error relativo 0 en todas las corridas (tope 1 × 10⁻⁹) |
| Determinismo | misma huella de 1 en 1 paso, de 200 en 200, por cuadros acelerados, con y sin depuración, y tras guardar y cargar. Huella de regresión de la práctica de 8000 pasos: `abf6b92eaafb2997` |
| Cuarentena | un cuerpo que se sale de rango sale solo, con asiento; un NaN saca al recipiente con su contenido y el libro se vuelve a anclar; lo demás sigue |
| Módulo de juguete (N5) | entra con su libro, campo, evento y acción sin tocar el núcleo; si lanza un error o escribe en casilla ajena (N2) se apaga solo y el térmico da los mismos bits |
| Mono del motor | 5496 acciones al azar (y 504 rechazadas antes de entrar) en 94 216 pasos, 79 min de mundo: 0 fallas, todo finito, libros en 0 |
| Costo de un paso, mesa de 10 entidades | mediana 5.5 µs · p95 10 µs en node (informativo; tope de la suite: 2.5 ms) |

**En qué se apartó del diseño** (decidido sin preguntar; se puede cambiar)

1. **Los objetos y las flamas se declaran antes del primer paso.** El arreglo de estado se reserva una sola vez; un
   objeto nuevo a media práctica lanzaría un error claro. Lo que entra y sale de la mesa se declara desde el inicio y
   se «guarda» con `M.mover(id, null)`.
2. **Recipiente y contenido son dos cuerpos**; el contenido se llama `<id>:contenido` por dentro. La pieza solo usa el
   id del recipiente. Todo recipiente necesita `area_mojada_cm2` (lo que el líquido toca de pared): sin él no se arma.
3. **La flama entrega `potencia_util_W` × llave × cercanía**, no η × gasto × calor de combustión: el gasto del mechero
   sigue «verificar». Desde el 18 dic (térmico 1.2.0) sí hay **gas**: `gas_g_s` = `gasto_max_g_s` × llave / 90 (de
   calibración, 0.0216 g/s = 1 kW de propano, «verificar» T8), `gas_sale` 0–1 y `gas_suelto_g`: lo que sale sin arder
   se junta junto a la boca y se dispersa con τ = `gas_ventila_s` (4 s, supuesto). **Llamarada** (19 dic, térmico 1.3.0): cabe en el mismo modelo. Al
   prender, si el gas suelto ocupa 2.1 % o más (límite inferior del propano) de `flama.llamarada.volumen_L` (1 L junto a
   la boca, supuesto «verificar»), sale el evento `llamarada` con la fracción como dato y ese gas se quema. Con la
   llave abierta sin prender se equilibra en 6.2 % en la Ciudad de México (4.7 % al nivel del mar); con menos de un tercio de llave
   no pasa de 2.1 %. Es un
   evento: no tiene tamaño ni calor, y solo la prende la flama del propio quemador (un cerillo que pasa por la nube
   sin prender el mechero, todavía no). `M.ver("mechero").gas_inflamable` dice si prender ahora daría llamarada.
   Desde el 24 dic (térmico 1.5.0) no hay tope arriba: con más de 9.5 % (límite superior) el centro de la nube no arde, pero su orilla sí.
4. **Todavía no se simula** (declarado en `limites` del módulo): hervor violento (§2.7), hollín, daño por temperatura,
   capa del fondo, `suspendido`. El hielo ya se simula desde el térmico 1.7.0 (docs/ollin-cambios.md). `M.ver()` regresa `hollin_mg: null` y `daño: "ninguno"`.
5. **Solubilidad de la sal: solo el punto con fuente** (36.0 g por 100 g a 25 °C), constante con la temperatura. El de
   agua hirviendo (40.1, «verificar») está en la tabla como pendiente y no se usa.
6. **Presión de vapor del agua:** Antoine del NIST por tramos (344 a 373 K para hervir; Stull para evaporar en frío).
   IAPWS-IF97 sigue pendiente. Por eso la presión del ambiente se acepta solo de 50 a 110 kPa.
7. **La potencia a un exponente no entero es exp(y × ln x)** con las funciones propias, no la de fdlibm completa.
   Las potencias enteras salen por multiplicación. Solo la usa la fórmula de la altitud.
8. **Los datos entran con `import … with { type: "json" }`.** Lo soportan Chrome 123, Firefox 138 y Safari 17.2 en
   adelante; el armado (esbuild) lo resuelve para todos. Si una pieza se abre con `?fuente` en un navegador viejo, no carga.
9. **Mezcla de líquidos** (agua con alcohol): se simula con la cuenta ideal y `M.ver()` lo marca en `no_se_simula`.
10. **Las pruebas «de propiedades» no usan fast-check:** el mono de la suite es propio y con semilla fija.
11. **Nombres nuevos en la API** (suman, no cambian los de §4): `M.fuente`, `M.ambiente`, `M.agitar`, `M.mano`,
    `M.peligroEn`, `M.umbralesPeligro`, `M.darPasos`, `M.armar`. Las «consultas» de un módulo (`masa_g`, `peligroEn`)
    son una parte nueva de la interfaz núcleo–módulo; sigue en la versión 1 porque solo agrega.

### 19.1 Ambiente: dónde está el laboratorio

El punto de ebullición no es una constante: sale de la presión, y la presión sale de la altitud.

- **Altitud → presión:** modelo de atmósfera de la NASA (Glenn Research Center, «Earth Atmosphere Model», tropósfera):
  T = 15.04 − 0.00649 h (°C) y p = 101.29 × [(T + 273.1) / 288.08]^5.256 (kPa), h en metros. Página abierta y leída el
  16 dic: `grc.nasa.gov/www/k-12/airplane/atmosmet.html`. Es la atmósfera «de libro»: el clima del día la mueve cerca
  de ±1 kPa (±0.3 °C en la ebullición). Una presión medida con barómetro manda: se da con `presion_kPa`.
- **Presión → ebullición:** Antoine del NIST al revés (§1.4), el mismo tramo que usa el térmico.
- **Por omisión: Ciudad de México, 2240 m → 77.2 kPa → el agua hierve a 92.6 °C.** Es la altitud general de la ciudad
  (Gobierno de la Ciudad de México, «About Mexico City», leída el 24 dic 2026). Va como aproximada: muchas partes están
  más altas. Quien quiera más precisión elige su alcaldía o escribe la altitud.
- **Tabla de lugares** (`kit/ollin/datos/lugares.json`, viaja con la página, sin internet): las 16 alcaldías de la
  CDMX, las 31 capitales de los estados y 30 ciudades más. Altitud: INEGI, Censo 2020, resultados por localidad
  (ITER), columna ALTITUD (la del punto de referencia de la localidad, no el promedio de la ciudad). Las alcaldías
  traen además el intervalo de toda la demarcación (INEGI, Compendio 2010): Tlalpan va de 2200 a 3900 m, así que
  dentro de una misma alcaldía la ebullición cambia casi 6 °C. **Puerto Vallarta quedó fuera del selector:**
  el archivo de INEGI le da 101 m y es una ciudad costera («verificar»).
- **Selector «¿Dónde estás?»** (`kit/ollin/donde.js` y `donde.css`): lista agrupada, «Otra altitud…», temperatura del
  salón y la lectura «aquí el agua hierve a …». Avisa a la página con `alCambiar`, y la página llama
  `M.ambiente({ altitud_m, temperatura_C })`: se puede cambiar a media práctica.
- **«Usar mi ubicación» es opcional.** Solo se lee la altitud que da el aparato (`coords.altitude`); latitud y longitud
  no se usan. **Nada se guarda y nada se envía** (la suite de la página lo comprueba: ni almacenamiento ni peticiones
  nuevas). Si el aparato no da la altitud (pasa en muchas computadoras) se pide elegir la ciudad. Límite declarado:
  la altitud del GPS se mide contra el elipsoide, no contra el nivel del mar; la diferencia en México es de pocas
  decenas de metros (**verificar** el valor), unos 0.1 °C. El botón no aparece si la página no se abre por https.
- **Temperatura ambiente:** la del salón entra por el mismo selector (22 °C de prueba) y es la del aire para
  enfriar, evaporar y radiar. La humedad sigue siendo de calibración (0.4 de prueba).
- **Página de prueba:** `interactivos/ollin/` (no es una pieza): el selector conectado a un vaso con agua sobre una
  parrilla. Suite: `probar-ollin-pagina.mjs` (Chrome, con `turno.mjs`).

### 19.2 Peligro: la temperatura cerca de la mano

Interfaz para que Tlamatini avise antes de una quemadura. Documento propio, para quien la use:
**`docs/ollin-peligro.md`**. En corto:

- La página dice dónde está la mano y qué sostiene: `M.mano([x, y, z], { sostiene: id })`.
- Ollin calcula la temperatura más alta cerca (lo que sostiene, lo que está a menos de 5 cm, la zona de una flama
  encendida) y da un nivel: **aviso desde 44 °C, rojo desde 49 °C**, con 2 °C de histéresis.
- Se lee con `M.ver("mano")`, `M.estado().mano_peligro`, los eventos `peligro_aviso`, `peligro_rojo` y
  `peligro_pasa`, y `M.peligroEn(id o punto)` para preguntar antes de tocar.
- Los umbrales son de `calibracion.json` (`peligro`). 44 y 49 °C los dio Gato en el encargo; su fuente queda
  pendiente del fichero de referencias (`docs/referencias/calor.md`). Radio e histéresis: de prueba.
- **No se conectó ninguna pieza** (lo hace C); la suite comprueba que ningún archivo fuera de `kit/ollin/` y de la
  página de prueba carga el motor.

**Falta de la fase 1** (no se hizo en este encargo)

- El inspector `?ollin=1` (§15), `M.balanceTexto`, `kit/grafica.js`, `kit/fenomenos.js`.
- `generar-doc-ollin.mjs` (la referencia generada del código). `docs/ollin-piezas.md` se escribió a mano.
- Las reglas M1–M3 y N1–N4 en `revisar-duenos.mjs` (hoy N1 y N2 se comprueban en la suite del motor).
- Medir el motor real (no el prototipo) en Chrome, Firefox y el cel; cero reservas de memoria comprobado (§11.4).
- La partición en islas (§11.3, propuesta 3): hoy se resuelve la mesa entera.
- Los datos «verificar» que impiden armar mesas reales: **calor específico de la porcelana** (la cápsula), tela de
  asbesto, latón, nicromo y azúcar.
