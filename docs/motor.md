# Ollin · motor de física de Amoxtli (diseño, versión 2)

**Ollin** (náhuatl: movimiento, cambio). **Estado:** diseño para revisión de Gato (versión 2, 15 dic).
**No hay código del motor todavía.**

Decisión de Gato: las piezas que provocan fenómenos dejan de ser un guion de pasos y pasan a un motor que simula el
mundo, y ese motor es **uno solo para todo Amoxtli**. El microscopio y el estereoscópico se quedan como están.

Idea en una línea: la pieza ya no dice «en el paso 6 el agua hierve»; dice «hay un vaso de vidrio con 10 mL de agua
sobre una flama azul» y Ollin calcula qué pasa. El Guíame deja de esperar toques y pregunta al mundo.

Dos clases de números, que nunca se mezclan:

- **Dato físico:** sale de una fuente abierta que se abrió y se leyó (lecciones 9 y 10). Sin fuente = «verificar».
- **Parámetro de calibración:** no existe en tablas (cuánto calor de la flama llega al vaso, qué tan rápido se enfría
  *este* vaso). Se marca «calibrar» y se mide en la escuela de Gato con el protocolo de §10.

**Mapa del documento**

| § | Qué | Estado |
|---|---|---|
| 0 | Arquitectura: núcleo común e interfaz de los módulos | nuevo en la versión 2 |
| 1 y 2 | Módulo térmico: estado, datos con fuente, procesos y fórmulas | versión 1; **es el único que se implementa primero** |
| 3 | Tiempo: paso fijo, determinista y acelerable (es del núcleo) | versión 1 |
| 4 | API para las piezas, física visible y Guíame | versión 1, ajustada a módulos |
| 5 | Pruebas a mano del térmico | versión 1 |
| 6 | Plan de migración | actualizado |
| 7 | Qué emerge solo | versión 1 |
| 8 | Los demás módulos: química, mecánica, fluidos y, como esbozo, electricidad y óptica | nuevo |
| 9 | Capa que enseña: historiales, gráficas y balance legible | nuevo |
| 10 | Calibración en la escuela | nuevo |
| 11 | Blindaje y prototipo de rendimiento | nuevo |
| 12 | Límites declarados de cada módulo | nuevo |

---

## 0. Arquitectura: un núcleo y módulos que se enchufan

### 0.1 Qué hace el núcleo (y qué no)

El núcleo **no sabe física**. No conoce la palabra «temperatura» ni «fuerza». Hace seis cosas, iguales para todos:

| Servicio | Qué hace |
|---|---|
| **Tiempo** | paso fijo, acumulador, aceleración, pausa (§3) |
| **Estado** | registro de entidades (objetos, contenidos, fuentes) y sus casillas en arreglos; un nombre plano por casilla |
| **Semilla** | el único generador de azar, guardado en el estado |
| **Eventos** | cola ordenada: cada evento una vez, con paso y segundo del mundo |
| **Libros de conservación** | toda cantidad que se conserva (masa por sustancia, energía, carga) se mueve con un asiento: de dónde, a dónde, cuánto y por qué. De ahí salen el balance legible (§9) y la revisión de que todo cuadra (§11) |
| **Guardar y repetir** | el estado es JSON plano; además guarda la bitácora de acciones de la mano. Estado inicial + semilla + bitácora = la misma práctica, paso por paso |

Más dos servicios de apoyo: **historiales** (§9) y **blindaje** (§11).

### 0.2 Interfaz de un módulo (definida desde ahora)

Un módulo es un archivo que exporta un objeto con esta forma. El núcleo solo conoce esta forma.

```
export const modulo = {
  id: "termico",  version: 1,
  requiere: [],                      // módulos cuyas casillas lee (el núcleo revisa que estén y el orden)
  campos: {                          // estado que agrega a cada entidad: nombre, unidad SI, valor inicial y rango válido
    temperatura: { unidad: "K", inicial: 295.15, min: 0, max: 5000 },
  },
  libros: ["energia_J", "masa_g"],   // en cuáles asienta
  subpasos: 1,                       // en cuántas partes iguales divide el paso del núcleo (mecánica: 10)
  datos: "datos/termico.json",       // tabla con fuente o «verificar», más su calibración
  acciones: { },                     // lo que la mano puede hacer en este módulo (regla M2)
  paso(ctx, dt) { },                 // lee el estado; escribe solo sus campos y solo mueve cantidades con ctx.mover()
  eventos: ["hierve", "se_seca"],    // los que puede emitir
  vista(ctx, id) { },                // números ya digeridos para la física visible (§4.1)
  invariantes(ctx) { },              // revisiones propias en modo depuración (§11)
  limites: [ ],                      // simplificaciones y cuándo dejan de valer (§12), legibles por la ficha
};
```

Lo que el núcleo le presta al módulo (`ctx`):

- `ctx.leer(id, campo)` y `ctx.escribir(id, campo, valor)`: escribir solo en campos propios (un dueño por casilla).
- `ctx.mover(libro, de, a, cantidad, motivo)`: la **única** forma de mover masa, energía o carga. Si no alcanza, mueve
  lo que hay y lo dice; nunca deja una casilla en negativo.
- `ctx.emitir(evento, id, datos)`, `ctx.azar()` (el de la semilla), `ctx.dato(tabla, id, propiedad)`.

### 0.3 Cómo se hablan los módulos sin conocerse

Los módulos **no se llaman entre sí**. Se comunican por casillas comunes del estado y por los libros:

| Casilla o libro común | Dueño (quien escribe) | Quién la lee |
|---|---|---|
| Masa por sustancia y fase de cada contenido | el núcleo, por `ctx.mover` (la pide cualquiera) | todos |
| `calor_entrante_W` de cada cuerpo (se suma en el paso y se borra) | quien produzca calor: flama, reacción, resistencia eléctrica, fricción | térmico |
| `temperatura` | térmico | química (rapidez), eléctrico (resistencia), fluidos (densidad) |
| `posicion`, `velocidad`, `angulo` | mecánica; o la mano mientras sostiene el objeto | térmico (zona de flama), fluidos, óptica |
| `fuerza_externa_N` de cada cuerpo (se suma y se borra) | fluidos (empuje, presión), la mano | mecánica |
| `presion` del ambiente y de cada recipiente | fluidos (hoy, un valor del ambiente) | térmico (punto de ebullición) |
| Moles por especie, `pH` | química | física visible (color), Guíame |

Así, cuando entre la química, el calor de una neutralización llega al térmico por `calor_entrante_W` sin que el
térmico cambie una línea. Lo mismo el foco que se calienta (eléctrico) o la balanza que baja al evaporarse el agua
(mecánica lee la masa).

**Orden dentro de un paso**, fijo: acciones de la mano → mecánica → fluidos → electricidad → química → térmico →
óptica → eventos → historiales → blindaje. Un módulo ausente se salta.

**La combustión** es el caso que cruza módulos. En la primera entrega el térmico trae su flama (§2.1) como fuente de
calor. Cuando entre la química, la combustión pasa a ser una reacción más (§8.1) que llena las mismas casillas
(`potencia_W`, `tipo_de_flama`, `hollin`), y la flama interna del térmico se apaga con un interruptor. Las piezas no
se enteran.

### 0.4 Reglas para que un módulo entre sin tocar el núcleo

- **N1** El núcleo no importa ningún módulo ni nombra magnitudes físicas. Lo vigila `revisar-duenos.mjs`.
- **N2** Un dueño por casilla: el núcleo rechaza en depuración la escritura en un campo ajeno.
- **N3** Toda cantidad conservada se mueve con `ctx.mover`; nunca sumando a mano.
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

---

## 1. Módulo térmico · modelo de estado

### 1.1 Objeto

Un objeto es un cuerpo con **una sola temperatura** (modelo de capacidad concentrada). Vaso, cápsula, tubo de ensayo,
alambre, tela de asbesto, tripié, cañón del mechero, termómetro, cerillo.

| Propiedad | Unidad | Nota |
|---|---|---|
| `id` | — | el mismo del nodo del GLB (`capsula`, `mechero_canon`) |
| `material` | id de §1.4 | da calor específico, conductividad, emisividad y límites |
| `masa` | g | del cuerpo vacío (de la ficha del modelo real; si no se pesó, «verificar») |
| `temperatura` | °C | una por cuerpo |
| `area_aire` | cm² | superficie que da al aire (enfriamiento) |
| `contenido` | ver 1.2 | solo los recipientes |
| `capacidad` | mL | solo los recipientes |
| `posicion` | m (x, y, z) | la pone la página (la mano lo mueve); el motor solo la lee |
| `zona_de_flama` | fuera · cono frío · punta del cono · penacho | la calcula el motor con la posición y la flama |
| `contactos` | lista | con qué toca y por cuánta área (§1.3) |
| `hollin` | mg | depósito acumulado (lo pinta la física visible) |
| `daño` | ninguno · agrietado · quemado | irreversible, como en la vida real |

### 1.2 Contenido (por sustancia y fase)

Dentro de un recipiente la masa se guarda **por sustancia y por fase**, en gramos. Nada se crea ni se pierde: lo que
sale de una casilla entra a otra o a `ambiente`.

| Casilla | Ejemplo | Qué la mueve |
|---|---|---|
| `liquido[s]` | agua 50 g, etanol 10 g | calentar, evaporar, verter |
| `disuelto[s]` | sal 10 g | disolver, cristalizar |
| `solido[s]` | arena 20 g, cristales de sal 4.6 g | asentarse, filtrar, cristalizar |
| `suspendido` | fracción 0–1 de los sólidos | agitar, reposar |
| `vapor_salida[s]` | g/s que se van en este paso | evaporar, hervir (lo lee la física visible) |
| `temperatura` | °C del líquido | el líquido es un cuerpo aparte de su recipiente |
| `capa_fondo` | °C | solo si el líquido está quieto y se calienta del fondo (§2.7) |

Hoy `kit/mezcla.js` ya guarda `partes` (mL), `solidos`, `disuelto`, `cristales` y `temperatura`. El motor conserva esa
forma (en gramos; el volumen se deriva con la densidad) para que `liquido.js` siga dibujando igual.

### 1.3 Contacto y ambiente

- **Contacto:** par de cuerpos + área (cm²) + tipo (`apoyado`, `dentro`, `sumergido`, `pinza`). Lo crea la página cuando
  la mano pone una cosa sobre otra; lo quita cuando la levanta.
- **Ambiente:** temperatura del aire (°C), presión (kPa) y corriente de aire (0–1). La presión cambia el punto de
  ebullición (§2.3): es un ajuste del laboratorio, no un caso programado.
- **Fuente de calor:** la flama (§2.1), una parrilla, el Sol. Entregan watts a los cuerpos según la zona.

### 1.4 Tabla de datos (cada valor con su fuente)

Fuentes abiertas el 15 dic (todas respondieron y se leyó el valor en la página):

- **[N]** NIST Chemistry WebBook · agua `webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=4` (y `Mask=2`) ·
  etanol `ID=C64175&Mask=4` y `Mask=2` · propano `ID=C74986&Mask=1` · butano `ID=C106978&Mask=1` ·
  cloruro de sodio `ID=C7647145&Mask=2`.
- **[O]** OpenStax, *University Physics Volume 2* (CC BY), cap. 1: tabla 1.3 (calores específicos,
  `openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry`), tabla 1.4
  (fusión y vaporización, `…/1-5-phase-changes`) y tabla 1.5 (conductividades, `…/1-6-mechanisms-of-heat-transfer`).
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
| Agua | presión de vapor (344–373 K) | log₁₀ P(bar) = 5.08354 − 1663.125 / (T(K) − 45.622) | [N] (Bridgeman y Aldrich, 1964) |
| Agua | presión de vapor (273–303 K) | A 5.40221 · B 1838.675 · C −31.737 | [N] (misma referencia) |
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
| Sal (NaCl) | solubilidad en agua hirviendo | 1 g en 2.6 mL (≈ 38.5 g por 100 mL) | [P] (Merck Index, 2013) |
| Sal (NaCl) | punto de fusión | 800.7 °C | [P] (CRC, 94.ª ed.) |
| Sal (NaCl) | densidad | 2.17 g/cm³ (25 °C) | [P] (CRC, 94.ª ed.) |
| Sal (NaCl) | calor específico del sólido | 50.50 J/(mol·K) a 298 K → 0.864 J/(g·K) | [N] (Shomate, Chase 1998; calculado aquí, §5.7; masa molar 58.44 g/mol, [P]) |
| Sal (NaCl) | color en la flama (sodio) | «strong, persistent orange» (naranja intenso) | [L] |
| Azúcar (sacarosa) | solubilidad en agua a 25 °C | 200 g por 100 mL | [P] (ICSC) |
| Azúcar (sacarosa) | al calentar | se descompone entre 160 y 186 °C (320–367 °F); no hierve | [P] (NIOSH, OSHA; CRC: 185.5 °C) |
| Arena | calor específico | 840 J/(kg·°C) (como «concreto, granito») | [O] t. 1.3 (aproximación) |
| Arena | densidad | 2.6 g/mL | **verificar** (ya marcado en `sustancias.json`) |
| Propano | calor de combustión (gas) | −2219.2 ± 0.46 kJ/mol | [N] (Pittam y Pilcher, 1972) |
| Propano | límites de inflamabilidad en aire | 2.1 % a 9.5 % en volumen | [P] (NFPA, 13.ª ed.) |
| Propano | temperatura de autoignición | 450 °C | [P] (NFPA, 13.ª ed.; ICSC) |
| Butano | calor de combustión (gas) | −2877.5 ± 0.63 kJ/mol | [N] (Pittam y Pilcher, 1972) |
| Butano | temperatura de autoignición | 287 °C (NFPA) o 365 °C (ICSC): las fuentes no coinciden | [P]; **verificar** cuál usar |
| Gas LP de la escuela | proporción propano/butano | — | **verificar** (proveedor o norma) |
| Aire | calor específico (presión constante) | 1015 J/(kg·°C) | [O] t. 1.3 |
| Aire | conductividad | 0.023 W/(m·°C) | [O] t. 1.5 |
| Aire | oxígeno en volumen | 20.95 % | **verificar** (valor de libro, no abierto) |
| Colores de flama | Li rojo · K lila · Ca rojo naranja · Sr rojo · Ba verde pálido · Cu azul verdoso | — | [L] t. 1 |

**Materiales**

| Material | Calor específico J/(kg·°C) | Conductividad W/(m·°C) | Otros | Fuente |
|---|---|---|---|---|
| Vidrio (genérico) | 840 | 0.84 | — | [O] t. 1.3 y 1.5 |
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
| Emisividad: filamento de tungsteno · negro de humo (hollín) | 0.5 · 0.95 | [O] §1.6 |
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
| `tau_enfriar_s` de cada recipiente | 240 s (`mezcla.js`) | termómetro y cronómetro: tiempo de 80 a 50 °C |
| `aire_primario_max`: fracción del aire necesario que mete el collarín abierto | — | ajustar hasta que el cambio amarilla → azul caiga donde cae hoy |
| Umbrales de flama calada y flama que sopla | los de `quemador.js` | se copian tal cual (§6, riesgo 1) |
| `sobrecalentamiento_golpe_C` (§2.7) | — | video de un tubo real; mientras, **verificar** |

---

## 2. Módulo térmico · procesos y fórmulas

Todo en SI por dentro (J, W, kg, K, s); las piezas leen °C, g y mL. Cada proceso es una función pura del estado que
mueve energía o masa de una casilla a otra.

### 2.1 Combustión y calor de la flama

Reacciones: C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O · C₄H₁₀ + 6.5 O₂ → 4 CO₂ + 5 H₂O.

- **Aire necesario** (por volumen de gas, con 20.95 % de O₂): propano 5 / 0.2095 = 23.9; butano 6.5 / 0.2095 = 31.0.
  La mezcla exacta lleva 1 / (1 + 23.9) = **4.0 % de propano**: cae dentro de 2.1–9.5 % [P], como debe.
- **Gas:** `gasto` (g/s) = `gasto_max` × llave / 90.
- **Potencia química:** P_q (W) = gasto × calor de combustión. Propano: 2219.2 kJ/mol ÷ 44.10 g/mol = **50.33 kJ/g**
  (masa molar: [P]). 1 g de propano por minuto son 839 W.
- **Aire primario:** λ = `aire_primario_max` × collarín / 90 (fracción del aire necesario que entra por las ventanas;
  el resto lo toma la flama de alrededor).
- **Tipo de flama, color, temperatura y hollín salen de λ y del gasto:**

| λ (aire primario) | Flama | Color | Temperatura de la zona caliente | Hollín |
|---|---|---|---|---|
| < λ₁ | luminosa, alta, ondulante | amarilla | **verificar** | sí: `hollin_g_s` = k_h × gasto × (1 − λ/λ₁) sobre lo que esté encima y frío |
| λ₁ a λ₂ | azul con cono interno | azul; cono azul verdoso | 1200–1500 °C en la punta del cono; 300 °C dentro del cono | no; el hollín ya depositado se quema si el cuerpo pasa de T_quema (**verificar**) |
| > λ₂ con poco gas | calada (arde dentro del tubo) | — | el cañón se calienta desde dentro | no |
| > λ₂ con mucho gas | sopla (se despega y se apaga) | — | — | sale gas sin quemar |

  λ₁, λ₂ y k_h son de calibración. El gas sin quemar (gramos en el aire cerca de la boca) se integra con el gasto y se
  ventila con el tiempo; si llega una flama cuando la fracción está entre 2.1 % y 9.5 %: llamarada. Hoy eso es «más de
  3 s de gas suelto».
- **Calor que llega a un cuerpo:** P = η(zona) × P_q, con η por zona de flama (punta del cono > penacho > lado > fuera).
  η × P_q con flama azul y recipiente sobre la tela debe dar `potencia_util_W`. Para un alambre delgado en la flama se
  usa convección: P = h_f × A × (T_flama(zona) − T), con h_f de calibración.

### 2.2 Transferencia por contacto y enfriamiento al aire

- **Entre dos cuerpos que se tocan:** P = G × (T_a − T_b), con G (W/K) = k × A / d (conducción, [O] ec. 1.9) para
  paredes (vaso ↔ su líquido, tela ↔ cápsula) o un G de contacto calibrado para apoyos (pinza ↔ tubo).
- **Al aire (Newton):** P = h × A × (T − T_aire) → T(t) = T_aire + (T₀ − T_aire) × e^(−t/τ), τ = m × c / (h × A).
  h depende de la corriente de aire del ambiente. h o τ son de calibración por recipiente.
- **Radiación** (solo arriba de 400 °C, donde ya pesa): P = σ × e × A × (T⁴ − T_aire⁴), T en kelvin ([O] ec. 1.10).
- **Integración estable:** cada cuerpo suma sus conductancias ΣG y su temperatura de equilibrio T\* del paso, y avanza
  T ← T\* + (T − T\*) × e^(−Δt × ΣG / C), con C = m × c (J/K). No oscila con ningún Δt, ni con un alambre de 0.1 g.

### 2.3 Calentamiento y ebullición con calor latente

- Mientras T < T_eb: ΔT = Q / Σ(mᵢ × cᵢ) (el líquido y lo disuelto).
- **T_eb sale de la presión**, no es constante: se despeja de Antoine, T_eb(K) = B / (A − log₁₀ P(bar)) − C.
- En T_eb la temperatura se queda fija y el calor que sobra evapora: ṁ (kg/s) = P_sobra / L_v.
- Mezcla de líquidos (agua + etanol): cada uno con su presión de vapor; hierve cuando la suma iguala la presión del
  ambiente y se va primero más del volátil. Sale la destilación sin programarla.
- Simplificación declarada: no se sube el punto de ebullición por la sal disuelta (**verificar** el tamaño del efecto
  si se quiere mostrar).

### 2.4 Evaporación (sin hervir)

ṁ = k_e × A_superficie × (P_vapor(T) − humedad × P_vapor(T_aire)) × (1 + corriente), y se lleva L_v × ṁ del líquido
(por eso el líquido que se evapora se enfría). k_e es de calibración: un vaso con agua al aire no debe bajar a la vista
en una clase. Con etanol, P_vapor es mucho mayor y sí se nota: mismo código.

### 2.5 Disolución y cristalización

- Capacidad: m_max = solubilidad(T) × m_agua / 100. Solubilidad(T) se interpola entre los puntos con fuente (sal: 36.0 a
  25 °C y ≈ 38.5 a 100 °C).
- **Disolver:** d m_disuelto/dt = k_d × (1 + agitación) × (1 − m_disuelto / m_max) × m_sólido. Agitar o calentar lo
  apura; al llegar a m_max ya no entra más y el resto se queda en el fondo (saturada).
- **Cristalizar:** si m_disuelto > m_max (porque se evaporó agua o se enfrió), el exceso pasa a `solido` como cristales.
  Es lo que ya hace `cristalizar()` de `mezcla.js`.
- Al secarse, todo lo disuelto queda como costra. La masa se conserva al miligramo.

### 2.6 Lo que pasa cuando se acaba el líquido

Sin líquido, el calor entra solo al recipiente y a la costra: C es pequeña y la temperatura sube rápido (hoy es un tope
fijo de 300 °C). Con eso: la sal salta («crepita», calibración), el azúcar pasa de 160 °C y se quema, el vidrio pasa de
su límite o recibe agua fría estando caliente y se agrieta (umbral: **verificar**), la porcelana aguanta.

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
- **Determinista:** el estado después de N pasos es siempre el mismo. El motor no lee `performance.now()`, `Date` ni
  `Math.random()`; lo aleatorio (dónde nace la burbuja, cuándo salta la sal) usa un generador con semilla guardado en el
  estado. Los cuerpos y contactos se recorren en orden de creación. Un cel lento da menos pasos por cuadro, pero llega
  al mismo estado.
- **Acumulador:** cada cuadro la página da los ms reales; el motor acumula `ms × factor` y da los pasos enteros que
  quepan. Un cuadro trabado (pestaña oculta) no adelanta de golpe: tope de 250 ms reales, como `kit/reloj.js`.
- **Acelerar («calentar 5 minutos»):** `mundo.adelantar(300)` pone una meta de 6000 pasos. Se dan en tandas con tope de
  tiempo por cuadro; el reloj de la práctica corre a la vista (el de `kit/reloj.js`, que pasa a leer el tiempo del
  mundo). **Se frena solo** si en el camino hay un evento que pide atención (hierve, casi seco, proyecta, se quema):
  igual que en la vida real, nadie deja la cápsula 5 minutos sin mirar.
- **Costo: máximo 1 ms por cuadro en cel barato** (CPU ×6, lección 4).
  - Mesa típica: 12 cuerpos, 20 contactos, 1 flama. Un paso es un recorrido de arreglos (`Float64Array` creados al
    armar la mesa; ninguna reserva de memoria dentro del paso) con una exponencial por cuerpo.
  - Estimación, **sin medir** (la cambia el prototipo de §11.3): 5–20 µs por paso → 50 pasos o más por milisegundo → al menos ×150 de aceleración dentro
    del presupuesto. En tiempo normal es 1 paso cada 3 cuadros: no se nota.
  - El tope se cumple midiendo: la tanda se corta al llegar a 1 ms (cuántos pasos da un cuadro no cambia el resultado).
  - `medir-arranque.mjs` gana una medida: µs por paso con la mesa de la separación; falla si pasa de 20 µs en el peor
    caso.
- **Guardar y repetir:** el estado es un objeto plano (JSON). Una prueba fija la semilla, da N pasos y compara. Sirve
  también para «regresar al inicio de la práctica» sin recargar.

---

## 4. API para las piezas

Forma propuesta (nombres por confirmar; aquí no hay implementación). Un solo dueño: `kit/ollin/nucleo.js` con sus módulos, sin three ni DOM,
para probarse en node como `mezcla.js`.

```
const M = crearMundo({ modulos: [termico], ambiente: { temperatura: 22, presion_kPa: 101.3 }, semilla: 1 });

// objetos
M.objeto("capsula", { material: "porcelana", masa: 85, capacidad: 75, area_aire: 60 });
M.poner("capsula", { agua: 50, disuelto: { sal: 10 } });          // gramos
M.mover("alambre", posicion);                                      // la mano; el motor saca la zona de flama

// contactos y fuentes
M.contacto("tela", "capsula", { area: 20, tipo: "apoyado" });      // M.soltar("tela", "capsula") al levantar
M.flama("mechero", { gas: "lp", llave: 90, collarin: 45, boca: posicion });   // la página solo pasa llave y collarín
M.verter("vaso", "capsula", gramos);                               // conserva masa y energía

// tiempo
M.cuadro(msReales);      M.factor = 8;      M.adelantar(300);      M.pausar();

// consultar
M.ver("capsula") → { temperatura, liquido_g, liquido_mL, disuelto: { sal }, cristales_g, hierve, evapora_g_s, seco, hollin_mg, daño }
M.ver("mechero") → { tipo_de_flama, color, potencia_W, gas_suelto_g, zona_caliente_C }
M.masa("capsula")        // cuerpo + contenido: lo que marca la balanza
M.estado()               // todo, plano, para el Guíame y para guardar
M.seguir(casilla, { cada_s })  ·  M.historial(casilla)  ·  M.marcar(nombre)  ·  M.balance(id, { desde })   // §9

// eventos (cada uno una vez, con el paso y el segundo del mundo en que ocurrió)
M.cuando("hierve", "capsula", fn)     // también: deja_de_hervir, se_seca, casi_seco, cristaliza, se_satura,
                                      // se_quema, se_enciende, se_apaga, proyecta, se_agrieta, llamarada, hollin
```

Los números del ejemplo (85 g, 75 mL, 60 cm²) son de relleno: los reales salen de la ficha de cada modelo.

Reglas de dueño (entran a `docs/arquitectura.md` y a `revisar-duenos.mjs` al implementarlo):

- **M1** ninguna pieza integra temperatura, masa o tiempo de práctica por su cuenta (nada de `temperatura +=` ni
  cronómetros de fenómeno en la página).
- **M2** la página escribe en el mundo solo lo que hace la mano: mover, poner, verter, contactos, llave, collarín.
- **M3** la física visible y el Guíame solo leen.
- Y las reglas del núcleo **N1–N5** de §0.4 (el núcleo no importa módulos; un dueño por casilla; todo lo que se
  conserva se mueve con `ctx.mover`).

Las acciones de la mano (`M.flama`, `M.contacto`, `M.verter`…) las aporta cada módulo en su campo `acciones`; el núcleo
las anota en la bitácora antes de ejecutarlas, para poder repetir la práctica.

### 4.1 Física visible

Otro dueño, `kit/fenomenos.js` (con three): cada cuadro lee `M.ver()` y pinta. Nunca escribe en el mundo, y la calidad
automática le baja partículas y resolución, nunca el fenómeno (lección 4).

| Se ve | Se lee del mundo | Regla |
|---|---|---|
| Brillo del metal (rojo → naranja → amarillo) | `temperatura` del cuerpo | de 0 en T_rojo (**verificar**) a 1 en la zona caliente; color por temperatura |
| Aire que tiembla | watts que el cuerpo cede al aire | sobre todo cuerpo caliente, haya flama o no: el tubo recién apagado también |
| Vapor | `evapora_g_s` | cantidad ∝ gasto de vapor; nace en la superficie del líquido |
| Burbujas | fracción del calor que se va en hervir; `capa_fondo` | pocas y chicas antes de hervir, del fondo; a borbotones al hervir |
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
- Un paso se escribe con lo que pasó en el mundo, no con el toque:
  - antes: «tocar el collarín» → `collarin_tocado`;
  - ahora: `mechero_tipo_de_flama == azul` · `capsula_hierve durante 5 s` · `capsula_agua_mL < 5 y mechero_llave < 30`.
- El estado lleva `__t` = milisegundos **del mundo**, así «durante 10 s» vale igual con el tiempo acelerado.
- Si el alumno llega al resultado por otro camino (calentó con otra flama, usó otro vaso), el paso se cumple igual.
- Los errores con consecuencia dejan de ser banderas de 1.5 s: son eventos del mundo (`proyecta`, `llamarada`,
  `se_agrieta`) que el Guíame y la hoja de registro reciben.

---

## 5. Pruebas del térmico contra valores conocidos (cálculo a mano)

Van en `probar-ollin.mjs` (node, sin navegador ni semáforo). Las pruebas 5.1–5.4 usan `potencia_util_W` = 250 W fijos y
sin pérdidas al aire (h = 0), para que el número exacto sea el del cálculo. Tolerancia: un paso (0.05 s) más 0.1 %.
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
- Con la solubilidad en caliente (≈ 38.5 g por 100 mL) el primer cristal sale con 26.0 g de agua: la prueba fija cuál
  curva usa.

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
- Potencia química: 1 g/min de propano = (1/60) × 50 330 = **839 W**.
- Conservación: en cualquier corrida, masa total y energía (entradas − salidas) cuadran a 1 × 10⁻⁹ relativo.
- Determinismo: misma semilla y mismas acciones → mismo estado bit a bit, con 1 o con 200 pasos por cuadro.

---

## 6. Plan de migración

**Fase 0 · Gato revisa este documento.** Nada se programa antes.

**Fase 0.5 · A: prototipo de rendimiento (§11.3).** Código de medición que se tira. Si no pasa el criterio, se corrige
el diseño antes de construir.

**Fase 0.6 · Gato: calibración en la escuela (§10.1, T0 a T8).** Puede ir en paralelo con la fase 1; el motor arranca
con los valores de hoy (250 W, 240 s) y los cambia por los medidos.

**Fase 1 · A, en el kit (dueño único): núcleo y térmico**

1. `kit/ollin/nucleo.js`, `kit/ollin/termico.js` y `kit/ollin/datos/termico.json` (las tablas de §1.4 con fuente y
   marca «verificar»). Los colores, el pH y los textos de las sustancias se quedan en `sustancias.json` de C; se
   enlazan por `id`.
2. `probar-ollin.mjs` con las pruebas de §5, los invariantes de §11 y el módulo de juguete de la regla N5.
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
reloj acelerado). La balanza de la mesa lee `M.masa()`. Decantar y filtrar siguen en `mezcla.js`.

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

**Se queda igual:** microscopio y estereoscópico; cámara, toques, gestos, sonido, paneles, etiquetas y calidad del kit;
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
5. **Rendimiento en cel barato:** la estimación de §3 no está medida. Mitigación: medirla en la fase 1, antes de migrar.
6. **Estados que nadie previó** (el alumno calienta la probeta, seca la cápsula tres veces). Es el objetivo, pero cada
   uno necesita verse bien. Mitigación: lo que el motor no sabe simular lo dice («esto no se simula») en vez de inventar.
7. **Crece sin fin.** Mitigación: primero solo el térmico; cada módulo siguiente entra con su diseño revisado, sus
   datos con fuente, sus pruebas y sus límites (regla N4), y sin tocar el núcleo (N1, N5).
10. **La interfaz de módulos se define antes de tener un segundo módulo real.** Mitigación: el módulo de juguete (N5)
    y revisar la interfaz contra §8 antes de congelarla; si la mecánica pide algo que no cabe, se corrige el núcleo
    una vez, antes de que haya piezas encima.
11. **Repetir en la PC una falla del cel** depende de que las funciones matemáticas den lo mismo en ambos
    (§11.3). Mitigación: lo mide el prototipo.
8. **El Guíame se reescribe en C** y hay que repetir la prueba completa con toques (lección 1) de mechero y separación.
9. **Armado:** todo cambio del kit obliga a `npm run armar` de las piezas armadas (lección 12).

---

## 7. Qué emerge solo (base del laboratorio libre)

Ninguno de estos casos se programa: salen de las mismas fórmulas con otros objetos o en otro orden.

- **La balanza baja mientras hierve:** `M.masa()` pierde lo que se evapora. Pesar antes y después da la sal.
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
  que haya. Es lo que ya hace `phDeMezcla()` de `kit/mezcla.js`; se muda aquí con la misma interfaz.
- **Neutralización:** H⁺ + OH⁻ → H₂O, completa. Calor: ΔH = −285.83 − (0 − 230.0) = **−55.83 kJ/mol** ([Q] G).
- **Rapidez:** rapidez = k [A]^m [B]^n ([Q] §12.3), con k = A × e^(−E_a / RT) ([Q] §12.5): más caliente, más rápido.
  En un sólido, además proporcional a su superficie mojada. k, A y E_a son de calibración salvo que tengan fuente.
- **¿Ocurre sola?** Se decide con los potenciales: E° = E°(se reduce) − E°(se oxida) > 0. Hierro en sulfato de cobre:
  0.337 − (−0.447) = **+0.784 V**, ocurre. Cobre en sulfato de hierro: −0.784 V, no pasa nada.
- **Calor de reacción:** Q = −ΔH × avance → `calor_entrante_W` del líquido (lo calienta el térmico).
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
  método); lo demás, con Euler semiimplícito en 10 subpasos de 5 ms.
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
- La energía mecánica más el calor asentado es constante a 1 × 10⁻⁹.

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
  R = R₀ (1 + α ΔT), con α de la misma tabla (fórmula: **verificar** que esté en esa sección antes de implementar).
- **Potencia:** P = I² R → `calor_entrante_W` del componente. El térmico lo calienta y la física visible lo hace
  brillar: el foco no necesita un caso especial.
- **Pila real:** fem con resistencia interna; en corto la corriente la limita esa resistencia y la pila se calienta.
- **LED:** conduce a partir de su voltaje directo; arriba de su corriente máxima, evento `se_quema`.
- **Líquidos que conducen:** la resistencia del tramo de líquido sale de su conductividad (agua con sal conduce más).

**Datos**

| Dato | Valor | Fuente |
|---|---|---|
| Resistividad a 20 °C: plata · cobre · aluminio · tungsteno · hierro | 1.59 · 1.68 · 2.65 · 5.60 · 9.71 × 10⁻⁸ Ω·m | [O] t. 9.1 |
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

**Piezas que lo usan:** prisma, espectroscopio, refracción, reflexión y una futura banca óptica. **El microscopio y el
estereoscópico no:** se quedan como están.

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
- **Memoria fija:** 1024 puntos por serie. Al llenarse, la serie se compacta a la mitad (guarda mínimo y máximo de cada
  par, para no borrar picos) y sigue al doble de intervalo. Una práctica de una hora acelerada cabe igual que una de un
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

Como todo movimiento pasa por `ctx.mover(libro, de, a, cantidad, motivo)`, el núcleo puede sumar por origen, destino y
motivo desde cualquier momento marcado.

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

**T3 · Curva de enfriamiento.** Calienta de nuevo 100 mL hasta unos 80 °C. Apaga y retira el mechero. Anota la
temperatura cada minuto durante 15 minutos, sin agitar ni tapar.

**T4 · Flama amarilla.** Repite T1 solo de 20 a 50 °C con el collarín cerrado (flama amarilla). Anota el tiempo. Mira
el fondo del vaso: ¿quedó negro? Tómale una foto.

**T5 · Llave a la mitad.** Repite T1 de 20 a 50 °C con flama azul y la llave a la mitad. Anota el tiempo.

**T6 · El termómetro.** (a) Mételo en un vaso con hielo picado y poca agua; espera 2 minutos y anota. (b) Anota lo que
marcó en la meseta de T1. (c) Con el termómetro al aire, mételo de golpe en agua a unos 60 °C y mide cuánto tarda en
marcar 45 °C.

**T7 · Sal.** (a) En 100 g de agua, agrega sal de 5 g en 5 g (pesados) agitando un minuto cada vez; anota con cuántos
gramos queda sal sin disolver. (b) Disuelve 5.0 g de sal en 20 mL de agua en la cápsula ya pesada, evapora con flama
baja hasta secar, deja enfriar y pesa.

**T8 · Gas (solo si el mechero usa un tanque o cartucho que quepa en la balanza).** Pesa el tanque, deja el mechero
encendido con flama azul y gas abierto 10 minutos exactos, y vuelve a pesar.

### 10.2 Cómo se ajusta cada parámetro

c_a = 4186 J/(kg·°C), c_v = 840 J/(kg·°C), L_v = 2 256 000 J/kg (de §1.4); m_a, m_v = masas de agua y de vaso en kg.

| Parámetro | Con qué | Cómo |
|---|---|---|
| `masa` de cada recipiente | T0 | directo |
| `tau_enfriar_s` y la pérdida al aire G (W/°C) | T3 | graficar ln(T − T_aire) contra t: es una recta de pendiente −1/τ. G = (m_a c_a + m_v c_v) / τ |
| `potencia_util_W` (flama azul, gas abierto) | T1 y T3 | en el tramo de 40 a 70 °C: P = (m_a c_a + m_v c_v) × ΔT/Δt + G × (55 − T_aire) |
| La misma, por otro camino | T2 | P = Δm × L_v / 300 s + G × (T_meseta − T_aire). Debe coincidir con la anterior; si no, falta algo en el modelo |
| Presión del lugar | T1 y T6 | T_meseta, corregida con T6, en la fórmula de §2.3 al revés: log₁₀ P = A − B / (T + C) |
| Potencia con flama amarilla (y de ahí λ₁ y la η de cada zona) | T4 | misma cuenta que T1; se guarda la razón amarilla/azul |
| Curva potencia–llave | T5 | razón media/abierta; si no es 0.5, `gasto` deja de ser lineal con la llave |
| Hollín: k_h | T4 | por ahora solo sí o no y la foto (la balanza escolar no pesa miligramos) |
| Corrección y resolución del termómetro | T6 a y b | lo que marque en hielo debe ser 0 °C; la diferencia se resta |
| Retardo del termómetro | T6 c | de 20 a 60 °C, 45 °C es el 63 % del salto: ese tiempo es su τ |
| Solubilidad y rapidez de disolución k_d | T7 a | comprueba los 36 g por 100 g; el minuto de agitado ajusta k_d |
| Conservación y agua que retiene la costra | T7 b | deben quedar 5.0 g; lo que sobre es humedad |
| Gasto de gas y eficiencia η | T8 | gasto = Δm / 600 s; P_q = gasto × calor de combustión; η = `potencia_util_W` / P_q |
| `sobrecalentamiento_golpe_C` | — | **no se provoca en la escuela** (es peligroso); se ajusta con un video publicado y queda «verificar» |

**Cuánto se puede confiar:** con termómetro de ±1 °C, cronómetro a mano (±1 s) y balanza de ±0.1 g, la potencia sale
con un error de alrededor del 5 % (estimación; se confirma con la dispersión de las tres repeticiones). Es suficiente:
el alumno no distingue 13 s de 14 s.

**Dónde queda:** las hojas se pasan a `docs/calibracion/<fecha>.csv` (medidas crudas, sin nombres de alumnos). Un
script (`calibrar.mjs`, después) hace los ajustes y escribe `kit/ollin/datos/calibracion.json` con fecha, instrumentos
y la dispersión de cada valor. Las pruebas de §5 con pérdidas se regeneran con esos números.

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

| Invariante | Depuración (`?ollin=depurar` y siempre en las pruebas de node) | En el cel del alumno |
|---|---|---|
| Ningún número es NaN ni infinito | todas las casillas, cada paso | temperatura y masa total de cada cuerpo, cada paso |
| Nada negativo que no pueda serlo (masas, moles, volúmenes, temperatura en kelvin) | cada paso | cada 20 pasos (1 s) |
| Cada casilla dentro del rango que declaró su módulo | cada paso | cada 20 pasos |
| **Masa:** por sustancia (y por elemento, con química), lo de adentro + lo que salió = lo inicial + lo que entró, a 1 × 10⁻⁹ | cada paso | cada 20 pasos |
| **Energía:** guardada + salidas = inicial + entradas, a 1 × 10⁻⁹ | cada paso | cada 20 pasos |
| Solo el dueño escribió en cada casilla (N2) | cada paso | — |
| Ningún evento repetido ni fuera de orden | cada paso | — |
| El estado se puede guardar y volver a leer idéntico | al terminar cada prueba | — |
| Determinismo: repetir la bitácora da la misma huella del estado | cada prueba | — |
| Los invariantes propios de cada módulo (`invariantes(ctx)`) | cada paso | — |

### 11.2 Qué pasa si algo se rompe

1. **Un cuerpo viola un invariante:** entra en **cuarentena**. Vuelve a su último estado válido (el núcleo guarda el
   del paso anterior), se congela, se cortan sus contactos (ya no da ni recibe nada) y se emite `ollin_falla` con el
   cuerpo, el módulo y el invariante. Los demás cuerpos siguen.
2. **Un módulo lanza un error en su paso:** el núcleo lo atrapa, deshace ese paso del módulo y lo apaga por el resto de
   la práctica. Los otros módulos siguen. `M.cuadro()` jamás lanza hacia la página.
3. **La pieza se entera** por el evento y `kit/aviso-error.js` muestra un aviso discreto: «Este objeto dejó de
   simularse. Reinicia la práctica para seguir usándolo». Si un paso del Guíame dependía de ese cuerpo, ofrece
   reiniciar la práctica; no se queda esperando para siempre.
4. **Reporte reproducible:** el aviso trae «copiar reporte»: versión de cada módulo y de sus datos, semilla, bitácora de
   acciones y el invariante roto. Sin datos personales. Con eso la falla se repite en node, paso por paso.
5. **Si el paso tarda de más** (cel muy lento): baja el tope de aceleración, nunca cambia Δt ni salta pasos (rompería
   el determinismo). En tiempo normal siempre alcanza.
6. **Estado guardado de otra versión:** no se intenta leer; la práctica empieza de cero.
7. **Dato faltante:** un material sin calor específico no entra en la mesa; la pieza falla al armarse (en las pruebas),
   no frente al alumno.

### 11.3 Prototipo de rendimiento, antes de construir todo

Es lo primero que se hace cuando Gato apruebe el diseño, y **decide si el diseño sigue como está**. Es código de
medición que se tira, no el motor.

- **Qué es:** un núcleo mínimo (paso fijo, arreglos, libros) con el térmico reducido a conducción, enfriamiento y
  ebullición. Sin gráficos. Un script de node y una página en blanco con un botón «medir» que escribe el resultado en
  pantalla, para abrirla en el cel de Gato.
- **Mesas:** (a) la de la separación: 12 cuerpos, 20 contactos, 1 flama; (b) laboratorio libre: 50 cuerpos, 100
  contactos, 2 flamas.
- **Qué se mide**, en node, en Chrome con CPU ×6 (lección 4) y en un cel real:
  - µs por paso: mediana, percentil 95 y máximo, en 10 minutos de mundo (12 000 pasos);
  - pasos de más de 1 ms (pausas del recolector de memoria);
  - cuánto cuestan los invariantes del cel y cuánto los de depuración;
  - cuánto cuestan los historiales (8 series) y los libros;
  - la **huella del estado** al final, para compararla entre node, Chrome y el cel.
- **Criterio para seguir:**

| Medida (CPU ×6) | Pasa | Si no pasa |
|---|---|---|
| Percentil 95 por paso, mesa (a) | ≤ 20 µs | térmico cada 2 pasos (Δt 100 ms) o tabla en vez de exponencial |
| Percentil 95 por paso, mesa (b) | ≤ 100 µs | laboratorio libre con tope de objetos activos |
| Pasos de más de 1 ms en 10 min | 0 | quitar la reserva de memoria que quede |
| Invariantes del cel | ≤ 10 % del paso | revisarlos cada 2 s |
| Huella igual en node, Chrome y cel | igual | ver abajo |

- **Riesgo que el prototipo debe despejar:** `Math.exp`, `Math.log` y `Math.pow` no dan exactamente los mismos bits en
  todos los navegadores. En un mismo aparato el motor sí es determinista. Si la huella difiere entre aparatos y se
  quiere repetir en la PC una falla del cel paso por paso, el núcleo traerá su propia exponencial (solo sumas y
  multiplicaciones, que sí son idénticas en todos lados). Si no hace falta, las pruebas entre aparatos comparan con
  tolerancia de 1 × 10⁻⁹.
- **Resultado:** una tabla en `docs/rendimiento.md` y la decisión anotada aquí. La estimación de §3 (5–20 µs) se
  cambia por la medida.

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
| La flama son zonas con una eficiencia fija | viento, recipiente descentrado a medias, varias flamas juntas | la zona cambia por saltos, no gradualmente |
| Enfriamiento con coeficiente constante | más de unos 300 °C sobre el aire, o corriente fuerte | arriba de 400 °C se suma la radiación; el resto, calibración |
| Hierve a una temperatura fija que solo depende de la presión | mucha sal o azúcar disueltas (sube el punto de ebullición) | se ignora y se declara en la ficha |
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
| Rayos cercanos al eje y lentes delgadas | lentes gruesas, ángulos grandes, objetivos de microscopio | por eso el microscopio no pasa a Ollin |
| Un índice por medio (más la dispersión del prisma) | colores en los bordes de una lente | no se simula |
| Sin difracción ni interferencia | rendijas, redes | el espectroscopio usa su propio modelo, ya citado en su ficha |
