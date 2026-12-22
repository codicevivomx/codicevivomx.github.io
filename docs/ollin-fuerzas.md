# Ollin · módulo de mecánica: fuerzas (diseño corto, 21 dic 2026)

Carril D. Módulo `mecanica` 1.1.0 en `plantilla/interactivos/kit/ollin/mecanica.js`, con su tabla
`datos/mecanica.json` y su calibración en `datos/calibracion-mecanica.json` (aparte desde el 22 dic 2026, para que las
piezas de calor no la carguen). Cubre tres instrumentos: **balanza de
tres brazos**, **dinamómetro** y **prensa de jeringas**. Diseño general: [motor.md](motor.md) §8.2 y §8.3. Ninguna pieza
lo usa todavía: cómo se conectará está en [ollin-piezas.md](ollin-piezas.md).

No toca el núcleo ni el térmico: se enchufa con la interfaz 1. La API 1.0 y la huella del térmico
(`25d8ee2e2cbb0857`) quedan igual, y la suite lo comprueba.

## 1. Qué pregunta contesta cada uno

| Instrumento | Pregunta | Proceso SEP |
|---|---|---|
| Balanza | ¿Por qué el fiel no se queda quieto al instante, y por qué hay que ajustar el cero antes de pesar? | medición de masa (el de `balanza.json`) |
| Dinamómetro | ¿Cuánto jala lo que cuelgo, y cuánto «pesa menos» dentro del agua? | Física 2.º, «Principios de Pascal y de Arquímedes», p. 67 (el de `dinamometro.json`) |
| Prensa | ¿De dónde sale la fuerza que levanta la pesa, y qué se pierde a cambio? | el mismo, p. 67 (el de `prensa-jeringas.json`) |

## 2. Fórmulas y fuentes

Fuentes abiertas el 21 dic 2026 (todas respondieron y se leyó la ecuación):

- **[O1]** OpenStax, *University Physics Volume 1*: §10.6 (torque), §10.7 (segunda ley para la rotación), §12.1
  (equilibrio), §14.3 (Pascal), §15.1 (movimiento armónico), §15.4 (péndulo de torsión), §15.5 (oscilación amortiguada).
- **[C]** NIST, CODATA 2022, `physics.nist.gov/cgi-bin/cuu/Value?gn`: gravedad estándar.
- **[V2]** OpenStax, *University Physics Volume 2*, §2.1: ley de Boyle (para el límite del aire atrapado).

| Qué | Fórmula | Fuente |
|---|---|---|
| Torque con su brazo de palanca | τ = r⊥ F | [O1] ec. 10.23; τ = r F sen θ, ec. 12.10 |
| Equilibrio de giro | Σ τ = 0 | [O1] ec. 12.5 y 12.9 |
| Segunda ley para la rotación | Σ τ = I α | [O1] ec. 10.25 |
| Torque que regresa al brazo a su lugar | τ = −κ θ; periodo T = 2π √(I/κ) | [O1] §15.4, ec. 15.22 |
| Resorte | F = −k x; ω₀ = √(k/m); T = 2π √(m/k) | [O1] §15.1, ec. 15.9 y 15.10 (la ley de Hooke va sin número) |
| Oscilación amortiguada | m x″ + b x′ + k x = 0 → x(t) = A₀ e^(−(b/2m)t) cos(ωt + φ), ω = √(ω₀² − (b/2m)²) | [O1] ec. 15.23 a 15.26 |
| Amortiguamiento crítico | b² = 4 m k | [O1] §15.5, figura 15.27 |
| Pascal | F₁/A₁ = F₂/A₂, «pistones a la misma altura y fricción despreciable» | [O1] ec. 14.12 |
| El líquido no se aplasta | A₁ d₁ = A₂ d₂ | **verificar**: [O1] §14.3 lo dice en palabras («se mueve una distancia menor», «no puede hacer más trabajo»), sin ecuación; es la conservación del volumen |
| Gravedad | g = 9.806 65 m/s², exacta | [C] |

### Balanza

El brazo gira sobre su cuchilla. La carga del platillo lo jala con su brazo de palanca r; las pesas (jinetes) lo
equilibran del otro lado, y la perilla de cero mueve una masa chica que suma o resta:

- **Torque neto:** τ = g r (carga − pesas + cero), en kilogramos. Las escalas de los tres brazos ya están graduadas en
  gramos de carga, así que «pesas» es lo que marcan: no hace falta la masa de cada jinete ni su distancia.
- **Movimiento:** I θ″ + b θ′ + κ θ = τ. κ es la restitución (el centro de masa del brazo queda bajo la cuchilla) y b
  el freno magnético. El fiel oscila, se frena y se detiene solo en θ = τ/κ.
- **Sensibilidad:** θ por gramo = g r / κ. Con ella y con r se saca κ.
- **Inercia:** I = I₀ + carga × r² (la carga cuelga a la distancia r). Con más carga el brazo oscila más lento.
- **Topes:** el brazo no pasa de ±tope; ahí se queda, quieto, hasta que el equilibrio vuelve a quedar dentro.
- **En cero:** el fiel está quieto y a menos de media raya (`en_cero_g`) de la marca. Solo entonces se puede leer.

### Dinamómetro

- **Fuerza en el gancho:** F = m g + jalón − empuje, nunca negativa (con más empuje que peso el hilo se afloja).
- **Movimiento:** (m₀ + m) x″ + b x′ + k x = F. m₀ es lo que se mueve del propio instrumento (indicador y gancho).
- **Lectura:** k (x + cero). El desajuste del cero corre la raya del indicador.
- **Topes:** el indicador no pasa del fondo del tubo (sobrecarga) ni sube más allá del resorte cerrado.

### Cómo avanzan (los dos)

Son el mismo oscilador lineal. No se integra con un método que aproxima: cada paso usa la **matriz de transición
exacta** del paso, e^(B), con B = [[0, Δt], [−(k/m) Δt, −(b/m) Δt]]. Se calcula con serie de Taylor de 12 términos y
cuadrados sucesivos: solo sumas, productos y divisiones, así que da los mismos bits en todo aparato (motor.md §3) y no
hace falta seno, coseno ni exponencial. El método no inventa ni pierde energía; la que se va es la del freno.

**Quieto**, con histéresis (motor.md §4.3): entra tras `quieto_s` seguidos a menos de la tolerancia del equilibrio (o
descansando en un tope) y sale al alejarse más del doble. Eventos: `se_aquieta`, `se_mueve`, `tope`, `deja_el_tope`.

### Prensa de jeringas

La mano pone el émbolo chico (cuánta agua le queda, `chica_mL`); el motor resuelve lo demás al instante:

- **Volumen:** V chica + V grande = agua. Cada émbolo queda a V ÷ A de su fondo; lo que uno baja, el otro sube
  A₁/A₂ veces.
- **Presión:** p = peso de la carga ÷ A grande (manométrica), mientras el émbolo grande flote en el agua. Es la misma
  en todo el líquido.
- **Fuerza del dedo:** p × A chica: la que hace falta para sostener la carga. Ventaja = A grande ÷ A chica.
- **Topes:** ningún émbolo pasa de su jeringa. Con el grande en el fondo la carga descansa en la jeringa (`asentada`).

## 3. Datos y calibración

| Dato | Valor | De dónde |
|---|---|---|
| g | 9.806 65 m/s² | [C] |
| Balanza: sensibilidad y tope | 0.65°/g · ±1.3° | sugeridos por C en `balanza.json`; **calibrar** (motor.md §10, MEC2) |
| Balanza: brazo del platillo | 0.075 m | **supuesto**: el que usa la pieza de la balanza (`balanza.js`); la ficha de OHAUS no lo da y no hay balanza real a la mano. **verificar** |
| Balanza: inercia y freno | 1.05 × 10⁻³ kg·m² · 4.125 × 10⁻³ N·m·s | de prueba (escalados ×1.5 con el brazo, el 22 dic): periodo vacío de 0.8 s y 0.25 del freno crítico («2 o 3 oscilaciones cortas, ≈ 2 s», `balanza.json`). **calibrar** |
| Balanza: quieto y en cero | 0.02 g · 0.055 g | de prueba. «En cero» es la media raya de `balanza.json` (0.05 g) más 0.005 g de holgura para el redondeo (22 dic 2026) |
| Dinamómetro: resorte | 50 N/m (20 mm por newton) | estimado de C en `dinamometro.json`; la ficha de Eisco (abierta el 21 dic) da capacidad y división, no medidas. **verificar** |
| Dinamómetro: masa móvil y freno | 10 g · 0.6 kg/s | de prueba (se detiene en ≈ 1 s con el cilindro). **calibrar** (MEC1) |
| Dinamómetro: topes | −4 mm y 108 mm | los del modelo de C |
| Jeringas: diámetros y capacidades | los da la pieza al declarar la prensa | `prensa-jeringas.json` (C los leyó de la carta de Henke-Sass Wolf; D no la volvió a abrir) |

## 4. Para quien hace piezas

```js
import { mecanica } from "../kit/ollin/mecanica.js";
import calibracion from "../kit/ollin/datos/calibracion-mecanica.json" with { type: "json" };
// con el térmico en la misma mesa: calibracion: { ...calibracionDeCalor, ...calibracion }
const M = crearMundo({ modulos: [mecanica], calibracion, semilla: 1 });
M.balanza("balanza", {});                       // se declaran completos en la primera llamada, antes del primer paso
M.dinamometro("dina", {});
M.prensa("prensa", { d_chica_mm: 12.45, d_grande_mm: 20.05, capacidad_chica_mL: 5, capacidad_grande_mL: 20, agua_mL: 5 });
// lo que hace la mano (lo que no se da, se queda como estaba)
M.balanza("balanza", { carga_g: 10.329, pesas_g: 10.3, cero_g: 0 });
M.balanza("balanza", { golpe_grados_s: 2.5 });   // 1.1.0 · un golpe: se suma UNA vez a la velocidad del fiel (no se guarda)
M.balanza("balanza", { temblor_g: 0.08 });       // 1.1.0 · temblor: desequilibrio extra mientras dure la causa; la página lo varía y lo regresa a 0
M.dinamometro("dina", { colgado_g: 66.3, jalon_N: 0, empuje_N: 0, cero_mm: 0 });
M.prensa("prensa", { chica_mL: 3, carga_g: 100 });
```

| Se lee con `M.ver(id)` | Campos |
|---|---|
| balanza | `angulo_grados`, `velocidad_grados_s`, `desequilibrio_g`, `torque_mN_m`, `quieto`, `tope` (−1, 0, 1), `en_cero`, `carga_g`, `pesas_g`, `cero_g`, `temblor_g` (no cuenta en `desequilibrio_g`) |
| dinamómetro | `lectura_N`, `lectura_g`, `alargamiento_mm`, `velocidad_mm_s`, `fuerza_N`, `quieto`, `tope`, `colgado_g`, `cero_mm` |
| prensa | `chica_mL`, `grande_mL`, `embolo_chico_mm`, `embolo_grande_mm`, `presion_kPa`, `fuerza_dedo_N`, `fuerza_carga_N`, `ventaja`, `asentada`, `carga_g` |

Para el Guíame, `M.estado()`: `<id>_angulo`, `<id>_desequilibrio_g`, `<id>_en_cero`, `<id>_quieto`, `<id>_tope`,
`<id>_lectura_N`, `<id>_chica_mL`, `<id>_grande_mL`, `<id>_presion_kPa`.
Eventos: `se_aquieta`, `se_mueve`, `tope` (dato: +1 o −1), `deja_el_tope`.

Página de prueba: `plantilla/interactivos/ollin/fuerzas.html`.

## 5. Cuentas hechas aparte (lo que comprueba `probar-ollin-fuerzas.mjs`)

Los números esperados se calcularon a mano o con la fórmula de libro, no con el módulo.

**Oscilador de libro** (motor.md §8.2: m = 0.100 kg, k = 10 N/m, b = 0.2 kg/s; se suelta en x₀ = 10 mm)

- γ = b/2m = 1 s⁻¹; ω = √(100 − 1) = 9.9499 rad/s.
- x(1 s) = x₀ e⁻¹ [cos ω + (γ/ω) sen ω] = **−3.368517 mm**; v(1 s) = −x₀ e⁻¹ (ω₀²/ω) sen ω = **18.53457 mm/s**.
- Sin freno: x(1 s) = 10 cos(10) = **−8.390715 mm**; la energía ½kx² + ½mv² se queda en **5.0 × 10⁻⁴ J**.
- Crítico (b = √(4 × 0.1 × 10) = 2.0 kg/s): x(1 s) = x₀ (1 + ω₀t) e^(−ω₀t) = 0.01 × 11 × e⁻¹⁰ = **4.9940 µm**, sin cruzar.

**Dinamómetro** (50 N/m)

- Cilindro de 66.3 g: 0.0663 × 9.80665 = **0.650181 N** → 0.650181 ÷ 50 = **13.0036 mm**.
- Dentro del agua: empuje = 998.2 kg/m³ × 24.54 × 10⁻⁶ m³ × 9.80665 = 0.240222 N → marca **0.409959 N** (la ficha: 0.41).
- Cero corrido 1 mm: 50 × 0.001 = +0.05 N → **0.700181 N**.
- 600 g: 5.884 N pedirían 117.7 mm; el tope está en 108 mm → marca 50 × 0.108 = **5.4 N**, en el tope.

**Balanza** (0.65°/g, r = 0.075 m)

- Moneda de $10 (10.329 g) sin pesas: 6.71° → tope de arriba (**1.3°**).
- Pesas en 10.3 g: desequilibrio 0.029 g → 0.029 × 0.65 = **0.01885°**; torque = 9.80665 × 0.075 × 0.029 × 10⁻³ =
  **0.02133 mN·m**. Está a menos de media raya (0.05 g): en cero, se lee 10.3 g.
- Pesas en 10.2 g: 0.129 × 0.65 = **0.08385°**: quieto, fuera de la raya.
- Vacía con el cero corrido 0.5 g: 0.5 × 0.65 = **0.325°**.
- κ = g r ÷ sensibilidad = 9.80665 × 0.075 ÷ (0.65 × π/180 × 1000) = 0.0648323 N·m/rad.
  Periodo sin freno, vacía: 2π √(1.05 × 10⁻³ ÷ 0.0648323) = **0.7996 s**. Con 610 g: I = 1.05 × 10⁻³ + 0.610 × 0.075² =
  4.48125 × 10⁻³ → **1.6519 s**.
- Golpe de 2.5 °/s a la balanza vacía sin freno: amplitud = v ÷ ω = 2.5 ÷ (2π ÷ 0.7996) = **0.3182°**.
- Temblor de 0.2 g: 0.2 × 0.65 = **0.13°** mientras dure.
- **Aviso (hallazgo 3 de E, abierto):** con el brazo de 0.075 m la carga pesa más en la inercia. Con 610 g el freno
  queda en γ = 4.125 × 10⁻³ ÷ (2 × 4.48125 × 10⁻³) = 0.46 s⁻¹: bajar de 1.3° a 0.013° tomaría ≈ 10 s (cuenta, no
  medición). Se resuelve al fijar el freno con un manual o video público de la balanza con carga (B2 del plan).

**Prensa**

- Émbolos de 1 y 4 cm² (motor.md §8.3): 10 N sostienen **40 N**; el chico baja 40 mm y el grande sube **10 mm**;
  p = 40 N ÷ 4 cm² = **100 kPa**.
- Jeringas de 5 y 20 mL (Ø 12.45 y 20.05 mm → 1.2174 y 3.1573 cm²) con 100 g: ventaja **2.594**;
  p = 0.980665 ÷ 3.1573 × 10⁻⁴ = **3.106 kPa**; dedo = 3106 × 1.2174 × 10⁻⁴ = **0.3781 N**; 2 mL son **16.43 mm** del
  chico y **6.33 mm** del grande (8.214 y 3.167 mm por mL, los de la ficha).

**Además:** misma huella paso a paso, por cuadros y tras guardar y cargar; errores con el nombre del dato; un número
roto saca solo a ese mecanismo; con mecánica y óptica en la misma mesa el térmico da los mismos bits.

La cuenta de la palanca de motor.md §8.2 (200 g a 10 cm equilibran 100 g a 20 cm) no se prueba: en este modelo las
pesas ya entran en gramos de carga, sin su distancia.

## 6. Límites declarados (van en `mecanica.limites`)

- Oscilador lineal de un grado de libertad y ángulos chicos: balanza desnivelada, golpes o dinamómetro inclinado no se simulan.
- El tope detiene sin rebote y al final del paso (el instante exacto del golpe no se resuelve).
- La inercia de los jinetes va dentro de la inercia de calibración: correrlos no cambia el periodo.
- Resorte lineal hasta el tope; la sobrecarga no lo deforma.
- Prensa sin fricción (≈ 5.5 N por émbolo en `prensa-jeringas.json`, «verificar»), sin aire atrapado (Boyle, [V2]) y
  con respuesta instantánea.
- Prensa con los émbolos a la misma altura: no se suma ρ g h (5 cm de agua son 0.49 kPa contra 3.1 kPa de la pesa de
  100 g: se nota; llegará con el módulo de fluidos).

## 7. Decisiones que tomé

1. **La prensa vive en `mecanica.js`**, no en un `fluidos.js`. Ese módulo nacerá con Arquímedes; las acciones no
   cambian de nombre al mudarla.
2. **La carga de la balanza la da la página** (`carga_g`). El enlace con el libro de masa del térmico queda escrito
   en ollin-piezas.md, no hecho.
3. **El calor del freno no entra al libro de energía** (motor.md §8.2 lo pedía): son microjoules y evita tocar el
   libro del térmico. La suite comprueba la energía mecánica contra la solución exacta.
4. **Las pesas entran como una suma en gramos**, no jinete por jinete con su distancia: la ficha de OHAUS no da masas
   ni distancias de los jinetes.
5. **Sin `subpasos`:** la solución es exacta en el paso de 50 ms; los 10 subpasos de motor.md §8.2 son para Verlet.
6. **La prensa no tiene «fuerza del dedo» de entrada**, solo de lectura: con fuerza haría falta la rapidez del agua
   en la manguera, que no tiene dato.
7. **Caída libre, peso y masa, Arquímedes y Verlet** (lo demás de motor.md §8.2 y §8.3) no son de este encargo.
8. **Los mecanismos se declaran como depósitos** (igual que la flama del térmico): así el térmico no les pide material
   cuando comparten mesa.
9. **«En cero» tiene su propia tolerancia** (`en_cero_g`), aparte de «quieto» (0.02 g). **Corrección del 22 dic 2026 (hallazgo 1 de E):** valía 0.03 g y la pieza mueve la pesa de 10 g en pasos de 0.1 g, así que la mejor posición puede quedar a 0.05 g y había masas que nunca daban «en cero». Ahora vale 0.055 g: la media raya que pide `balanza.json` más 0.005 g de holgura. La suite prueba todas las muestras de la ficha con pasos de 0.1 g. Sigue sirviendo para que la moneda de
   $10 se lea 10.3 g como dice `balanza.json`.
