# Motor de simulación del laboratorio (diseño)

**Estado:** diseño para revisión de Gato (15 dic). **No hay código del motor todavía.**
Decisión de Gato: las piezas que provocan fenómenos (mechero, separación, balanza, termómetro…) dejan de ser un guion
de pasos y pasan a un motor que simula el mundo. El microscopio y el estereoscópico se quedan como están.

Idea en una línea: la pieza ya no dice «en el paso 6 el agua hierve»; dice «hay un vaso de vidrio con 10 mL de agua
sobre una flama azul» y el motor calcula qué pasa. El Guíame deja de esperar toques y pregunta al mundo.

Dos clases de números, que nunca se mezclan:

- **Dato físico:** sale de una fuente abierta que se abrió y se leyó (lecciones 9 y 10). Sin fuente = «verificar».
- **Parámetro de calibración:** no existe en tablas (cuánto calor de la flama llega al vaso, qué tan rápido se enfría
  *este* vaso). Se marca «calibrar», se ajusta contra una medición real de Gato y se anota la medición.

---

## 1. Modelo de estado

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
| Agua | densidad | 1.00 g/mL | **verificar** |
| Etanol | calor específico | 2450 J/(kg·°C) | [O] t. 1.3 |
| Etanol | punto de ebullición | 78.3 °C (351.5 ± 0.2 K) | [O] t. 1.4 · [N] |
| Etanol | calor latente de vaporización | 854 kJ/kg | [O] t. 1.4 |
| Etanol | presión de vapor (292.77–366.63 K) | A 5.24677 · B 1598.673 · C −46.424 (bar, K) | [N] (Ambrose y Sprake, 1970) |
| Etanol | calor de combustión (líquido) | −1367.6 ± 0.3 kJ/mol | [N] (Chao y Rossini, 1965) |
| Etanol | punto de inflamación (copa cerrada) | 13 °C | [P] (NFPA, 14.ª ed.) |
| Etanol | temperatura de autoignición | 363 °C | [P] (NFPA, 14.ª ed.); ICSC dice 400 °C |
| Etanol | densidad · masa molar | — | **verificar** |
| Sal (NaCl) | solubilidad en agua a 25 °C | 36.0 g por 100 g de agua | [P] (CRC, 94.ª ed.); ya está en `sustancias.json` |
| Sal (NaCl) | solubilidad en agua hirviendo | 1 g en 2.6 mL (≈ 38.5 g por 100 mL) | [P] (Merck Index, 2013) |
| Sal (NaCl) | punto de fusión | 800.7 °C | [P] (CRC, 94.ª ed.) |
| Sal (NaCl) | densidad | 2.17 g/cm³ (25 °C) | [P] (CRC, 94.ª ed.) |
| Sal (NaCl) | calor específico del sólido | 50.50 J/(mol·K) a 298 K → 0.864 J/(g·K) | [N] (Shomate, Chase 1998; calculado aquí, §5.7; masa molar 58.44 g/mol **verificar**) |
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

## 2. Procesos y fórmulas

Todo en SI por dentro (J, W, kg, K, s); las piezas leen °C, g y mL. Cada proceso es una función pura del estado que
mueve energía o masa de una casilla a otra.

### 2.1 Combustión y calor de la flama

Reacciones: C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O · C₄H₁₀ + 6.5 O₂ → 4 CO₂ + 5 H₂O.

- **Aire necesario** (por volumen de gas, con 20.95 % de O₂): propano 5 / 0.2095 = 23.9; butano 6.5 / 0.2095 = 31.0.
  La mezcla exacta lleva 1 / (1 + 23.9) = **4.0 % de propano**: cae dentro de 2.1–9.5 % [P], como debe.
- **Gas:** `gasto` (g/s) = `gasto_max` × llave / 90.
- **Potencia química:** P_q (W) = gasto × calor de combustión. Propano: 2219.2 kJ/mol ÷ 44.10 g/mol = **50.33 kJ/g**
  (masa molar: verificar). 1 g de propano por minuto son 839 W.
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

## 3. Tiempo: paso fijo, determinista y acelerable

- **Paso fijo:** Δt = 50 ms de tiempo del mundo (20 pasos por segundo). La física visible interpola entre pasos.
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
  - Estimación, **sin medir**: 5–20 µs por paso → 50 pasos o más por milisegundo → al menos ×150 de aceleración dentro
    del presupuesto. En tiempo normal es 1 paso cada 3 cuadros: no se nota.
  - El tope se cumple midiendo: la tanda se corta al llegar a 1 ms (cuántos pasos da un cuadro no cambia el resultado).
  - `medir-arranque.mjs` gana una medida: µs por paso con la mesa de la separación; falla si pasa de 20 µs en el peor
    caso.
- **Guardar y repetir:** el estado es un objeto plano (JSON). Una prueba fija la semilla, da N pasos y compara. Sirve
  también para «regresar al inicio de la práctica» sin recargar.

---

## 4. API para las piezas

Forma propuesta (nombres por confirmar; aquí no hay implementación). Un solo dueño: `kit/mundo.js`, sin three ni DOM,
para probarse en node como `mezcla.js`.

```
const M = crearMundo({ datos, ambiente: { temperatura: 22, presion_kPa: 101.3 }, semilla: 1 });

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

## 5. Pruebas contra valores conocidos (cálculo a mano)

Van en `probar-mundo.mjs` (node, sin navegador ni semáforo). Las pruebas 5.1–5.4 usan `potencia_util_W` = 250 W fijos y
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

**Fase 1 · A, en el kit (dueño único):**

1. `kit/mundo.js` (motor, sin three) y `kit/mundo-datos.json` (las tablas de §1.4 con fuente y marca «verificar»).
   Los colores, el pH y los textos de las sustancias se quedan en `sustancias.json` de C; se enlazan por `id`.
2. `probar-mundo.mjs` con las pruebas de §5 y la medida de µs por paso.
3. `kit/mezcla.js` se queda con su misma interfaz, pero `calentar`, `enfriar`, `evaporar` y `hierve` pasan a pedirle al
   mundo. Así nunca hay dos dueños del calor, y pH y separación siguen andando sin tocar sus páginas.
4. `kit/fenomenos.js` (física visible) a partir de lo que hoy pinta `quemador.js` (brillo del tubo, nube de gas, vapor).
5. `kit/guiame.js` acepta `M.estado()` como estado; `kit/reloj.js` lee el tiempo del mundo.
6. Reglas M1–M3 en `revisar-duenos.mjs`; `docs/arquitectura.md` y el estándar ganan su sección. `npm run armar`.

**Fase 2 · C, en el mechero (primero, es la fuente de calor de todo):**

- `quemador.js` conserva gestos, modelo y sonidos. Deja de decidir el tipo de flama: pasa llave y collarín a
  `M.flama()` y lee tipo, color y gas suelto.
- «Tubo caliente» deja de ser una bandera con reloj: es `mechero_canon_temperatura > 60` (umbral de quemadura:
  **verificar**). Se enfría con Newton, no con un contador.
- Las prácticas «Combustión completa e incompleta» (hollín en la cápsula) y «Calentar un tubo de ensayo» (§2.7) son las
  primeras que salen del motor en vez del guion. Sus pasos de Guíame se reescriben como condiciones del mundo.

**Fase 3 · C, en la separación:** la evaporación usa el mundo (se van `POTENCIA_W` y `RAPIDO_FINAL`; el tiempo lo da el
reloj acelerado). La balanza de la mesa lee `M.masa()`. Decantar y filtrar siguen en `mezcla.js`.

**Fase 4 · después:** termómetro (su bulbo es un cuerpo más: el retardo de la lectura sale solo), balanza, calorímetro,
calentador solar, clavo y cobre. Luego el laboratorio libre (§7).

**Se queda igual:** microscopio y estereoscópico; cámara, toques, gestos, sonido, paneles, etiquetas y calidad del kit;
los GLB y materiales; los textos y la gramática del Guíame; el blindaje (lección 5); las láminas; prensa, vacunas,
clasifica, dinamómetro, probeta y tiras de pH (no provocan fenómenos térmicos).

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
7. **Crece sin fin** (química, electricidad, presión). Mitigación: esta versión es solo calor, cambio de fase,
   disolución y combustión del mechero; lo demás entra con su propio diseño.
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
