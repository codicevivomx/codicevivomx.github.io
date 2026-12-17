# Fichero de referencias · calor y mechero (15 dic 2026)

Para calibrar **Ollin** (calor) y **Tlahcuilo** (cómo se ve lo caliente). Cada valor tiene su fuente, un margen y la prueba automática que lo verifica. Regla: ningún número de física entra al código sin una fila aquí, o marcado «ilustrativo» con la razón.

Estado: ✓ el código actual coincide · ⚠ hay que corregir · ? falta un dato

## 1. Flama del mechero (gas LP: propano/butano)

| Dato | Valor de referencia | Margen | Código hoy | Prueba |
|---|---|---|---|---|
| Dentro del cono interior (gas sin quemar) | 300–350 °C | ±50 | 300–360 ✓ | sonda en el cono → 250–400 °C |
| Punto más caliente: justo arriba de la punta del cono azul | 1200–1500 °C (las fuentes difieren) | — | 1300 ✓ | sonda ahí → 1200–1500 °C y es el máximo de toda la flama |
| Tope teórico de la flama de propano o butano con aire | ≈ 1970 °C (adiabática, nunca se alcanza) | — | — | ninguna zona > 1970 |
| Flama amarilla (collarín cerrado) | más fría que la azul, pero pico ≈ 2000 K ≈ 1700 °C; el amarillo es hollín incandescente | — | 520 ⚠ | flama amarilla: más fría que la azul pero > 1000 °C en su zona caliente; tizna |
| Por qué es amarilla | partículas de hollín incandescentes; produce CO; al abrir el aire, menos hollín → azul | — | ✓ (tizna) | cerrar collarín → hollín > 0; abrir → 0 |
| Potencia de un mechero de LP escolar | 1342–7300 BTU/h ≈ 0.4–2.1 kW | — | ? | calentar 8 mL de agua de 20 °C a hervir: tiempo coherente con ~0.5 kW y pérdidas |
| Temperatura de ignición del gas | propano 493–604 °C, butano 482–538 °C | — | — | el cerillo (> 600 °C) prende el gas; un alambre a 400 °C no |
| Distancia segura | objetos inflamables a más de 30 cm | — | — | Tlamatini avisa si un papel está a < 30 cm |

## 2. Metal al rojo (alambre, puntas de las pinzas)

**Escala de color** (Chapman / Stirling, acero; sirve para cualquier metal porque es radiación de cuerpo negro):

| °C | Color |
|---|---|
| < 525 | no brilla (punto de Draper: todo sólido empieza a verse rojo a ≈ 525 °C) |
| 525 | rojo apenas visible |
| 700 | rojo opaco |
| 800 | rojo cereza opaco |
| 900 | rojo cereza pleno |
| 1000 | rojo cereza claro |
| 1100 | naranja intenso |
| 1200 | naranja claro |
| 1300+ | blanco |

- Código hoy: `brilloCalor` usa esta escala ✓. La bandera `alambre_rojo` salta a 900 °C: está bien como «rojo vivo», pero el brillo debe empezar a 525.
- Prueba de Tlahcuilo: a 500 °C brillo = 0; a 550 °C brillo > 0; a 900 °C cereza; a 1200 °C naranja (foto de referencia por cada fila).

**Alambre de nicrom (Ni 80 / Cr 20)**:
- densidad ≈ 8.3–8.4 g/cm³;
- calor específico 0.44–0.46 J/(g·°C) a 20 °C, sube a ≈ 0.63 a 800 °C;
- emisividad oxidado ≈ 0.88 (lo que hace que se enfríe rápido por radiación);
- temperatura máxima de uso ≈ 1200 °C; funde ≈ 1380–1400 °C.
- **Verificado con Claude Science (16 dic)**, modelo de bloque único (convección forzada Churchill–Bernstein en la flama, natural Churchill–Chu fuera, radiación ε 0.70–0.88, aire a 2300 m, cp de la ficha Kanthal). Script: calculos_lab.py (en esta misma carpeta) y re-corrido en el chat coordinador con los mismos números.

| Alambre | Temp. máxima en flama de 1300 °C (gases 1.5–6 m/s) | 20 → 900 °C | τ calentar | 900 → 525 °C (deja de brillar) | τ enfriar (hacia 20 °C) |
|---|---|---|---|---|---|
| 0.3 mm | 918–1002 °C | 1.2–2.9 s | 0.5–0.75 s | 1.3–1.4 s | 2.3–2.5 s |
| 0.5 mm | 862–955 °C | 2.8–6.0 s, condicionado (con flama de 1250 °C no llega) | 1.0–1.3 s | 2.5–2.9 s | 4.5–5.2 s |

- **20 → 800 °C (0.5 mm, bandera aprobada): 1.4–4.0 s** con flama 1300–1500 °C; con 1300 °C: 4.0 / 2.7 / 1.9 s a 1.5 / 3 / 6 m/s. La exponencial aprobada da 2.19 s (800 °C), 3.51 s (900 °C) y 2.67 s (enfriar 900 → 525): las tres dentro del modelo completo (Claude Science, encargo 1, con Reviewer). El simulador usa τ hacia la temperatura máxima, nunca un tiempo fijo a 900 °C.

- ⚠ El código usa 1.1 s / 2.2 s: no son del mismo alambre (1.1 al calentar ≈ 0.5 mm; 2.2 al enfriar ≈ 0.3 mm). Para un mismo alambre enfriar tarda ~4× más que calentar, porque en la flama entra calor por convección forzada y fuera solo sale por radiación y convección natural.
- **Aprobado por Gato (16 dic): alambre de 0.5 mm**, τ calentar 1.2 s hacia ≈950 °C, τ enfriar 4.8 s hacia 20 °C. La exponencial se aleja ≤ 27 °C del modelo completo.
- ⚠ **Bandera `alambre_rojo` a 900 °C**: con 0.5 mm y gases lentos el alambre se queda en 862 °C y nunca la dispara. **Aprobado (Gato, 16 dic): bajarla a 800 °C** (rojo cereza opaco), que se alcanza en todos los casos ≥ 1300 °C. El brillo sigue la escala de color desde 525 °C.
- Prueba de Ollin: 0.5 mm en la zona de 1300 °C → 900 °C entre 3 y 6 s; fuera de la flama deja de brillar entre 2.5 y 3 s.

## 3. Vidrio del tubo de ensayo (borosilicato 3.3, ISO 3585)

| Dato | Valor | Para qué |
|---|---|---|
| Choque térmico máximo | 160 °C de diferencia (muestra de 3.2 mm) | agua fría sobre tubo caliente → se estrella si la diferencia pasa de ~160 °C |
| Uso repetido en flama | hasta ≈ 230 °C (Corning) | rango normal de la práctica |
| Uso corto máximo | ≈ 500 °C | arriba de esto, el tubo vacío en la flama es un error |
| Punto de transformación | ≈ 525 °C | empieza a deformarse con el tiempo |
| Punto de reblandecimiento | ≈ 820–825 °C | se dobla (esto sí deforma el tubo: solo con un error grave) |
| Densidad | 2.23 g/cm³ | masa del tubo |

- Prueba: calentar el tubo con agua nunca lo deforma (el agua lo mantiene a ≈ 92 °C); tubo vacío en la flama > X s → aviso de error; tubo a 300 °C + agua fría → se estrella.

## 4. Cápsula de porcelana

- Aguanta hasta ≈ 1150 °C (porcelana vidriada de laboratorio): en la flama azul nunca se rompe por temperatura.
- El fabricante recomienda calentar y enfriar sin cambios bruscos: ponerla caliente sobre algo frío o mojado es un error que vale enseñar.
- Hollín: en la flama amarilla se ennegrece. El código usa 6 s (`T_HOLLIN`, ilustrativo; la fuente previa dice ≈ 1 min). ? Buscar un video de referencia para fijar el tiempo real.

## 5. Agua

| Dato | Valor |
|---|---|
| Calor específico | 4.18 J/(g·°C) |
| Calor para evaporarla | 2257 J/g |
| Punto de ebullición vs altitud | 1524 m → 94.7 °C · 1905 m → 93.4 · 2210 m → 92.4 · 2286 m → 92.1 · 2438 m → 91.6 |

- Ciudad de México está a 2240 m → ≈ 92.3 °C. La escuela del piloto está en Tizapán San Ángel, Álvaro Obregón (CDMX). La alcaldía va de 2200 a 3700 m; Tizapán está en la parte baja, ≈ 2300 m (estimado, confirmar en un mapa de elevación) → **≈ 92 °C**. El termómetro usa 93 °C ⚠.
- **Decisión (Gato, 15 dic): la altitud se calibra según el lugar**, no se fija en el código. Ollin tiene un parámetro de ambiente (altitud, temperatura ambiente) y calcula la ebullición con la presión del aire. Valor por defecto: la escuela del piloto (≈ 2300 m).
  - Selector «¿Dónde estás?»: lista de ciudades y alcaldías con su altitud (tabla dentro de la página, funciona sin internet) o escribir la altitud.
  - «Usar mi ubicación» opcional: se calcula en el aparato con una tabla de elevación de México incluida; nunca se guarda ni se envía (alumnos menores de edad).
  - Bonus para enseñar (presión atmosférica, programa de la SEP): mover la altitud y ver cómo cambia el punto de ebullición (Veracruz ≈ 100 °C, CDMX ≈ 92 °C).
- Ebullición a 2300 m verificada (ISA + Antoine): 76.6 kPa → **92.4 °C** (91.8–92.9 con el clima).
- Prueba de Ollin: 8 mL de agua no pasan del punto de ebullición mientras quede agua; la energía para evaporarla toda es ≈ **7.5×** la de calentar solo el agua de 20 a 92 °C (6.55× si se cuenta también el vidrio del tubo). Corregido el 16 dic: antes decía 5.4×, que es de 0 a 100 °C.
- **Tiempos del tubo (Claude Science, 16 dic; modelo, sin medición publicada)**: tubo 16×150 mm, 8 mL, 2–4 cm en la flama. Al agua llega ≈ 7 % de la potencia (27–138 W). Estos son el **límite lento** (el modelo subestima cómo la flama abraza el fondo): hervir 104 s (0.4 kW) · 44 s (1.0 kW) · 21 s (2.1 kW); evaporar todo después 926 · 481 · 281 s. **Límite rápido** (10–30 % de la potencia): hervir 23–69 · 9–28 · 4–13 s; evaporar 151–454 · 61–182 · 29–86 s. Prueba: con el mechero medio, hierve entre **10 y 60 s**.
- Ebullición violenta («brincos»): el agua salpica y puede saltar del tubo. Tlamatini debe pedir la boca del tubo apuntando lejos de uno y de los compañeros, y calentar moviendo el tubo.

## 6. Piel y mano (aviso de peligro, Tlamatini)

| Temperatura de contacto | Qué pasa |
|---|---|
| < 43 °C | sin daño |
| 43–49 °C | dolor; daño solo con mucho tiempo (44 °C sostenidos 6 h) |
| 47.5–48.5 °C | ardor (primera sensación de dolor por calor prolongado) |
| > 49 °C | límite de daño en el tejido (NASA) |
| ≥ 52 °C | quemadura en menos de 1 min |
| arriba de 44 °C | cada grado de más reduce ~a la mitad el tiempo hasta el daño (hasta ~51 °C) |

- Decisión (16 dic): **aviso a 44 °C** y **peligro (mano roja / quemadura al tocar) a 49 °C**, para mano y para tocar objetos. Hoy vive en `mechero/quemador.js` (`CALOR = { quema: 49, aviso: 44 }`); pasará a Ollin. Los metales queman más rápido que el vidrio o la porcelana a la misma temperatura (conducen más).
- Copia para los chats de la PC: `Descargas\amoxtli-docs\referencias-calor.md` (16 dic).
- Prueba: mano a menos de X cm de un objeto > 49 °C → rojo siempre, en todas las piezas (una sola regla en Tlamatini, leyendo la temperatura de Ollin).

## Pendientes (?)
1. Altitud exacta de la escuela (Tizapán, ≈ 2300 m estimado): confirmar en un mapa de elevación.
2. Tiempo real de ennegrecimiento de la cápsula en flama amarilla (video).
3. ~~Tiempo para hervir 8 mL~~ calculado con modelo (16 dic); falta confirmarlo con un video o medición real.
4. Distancia de la mano a la flama que ya es peligrosa (radiación), para el aviso sin contacto.

## Fuentes
- Flinn Scientific, demostración de temperaturas del mechero: https://www.flinnsci.com/api/library/Download/8da5921ef5fd46c890be345ff2c06292
- Flinn Scientific, uso del mechero: https://www.flinnsci.com/globalassets/flinn-scientific/all-free-pdfs/dc10512.pdf
- Flinn, mecheros (máx. 1560 °C): https://www.flinnsci.com/bunsen-burners/
- ASU, seguridad del mechero (1200 °C, 30 cm): https://www.asu.edu/ehs/documents/bunsen-burner-safety-tips.pdf
- Wikipedia, Flame (flama amarilla ≈ 2000 K, hollín): https://en.wikipedia.org/wiki/Flame
- Wikipedia, Gas burner (temperaturas e ignición de gases): https://en.wikipedia.org/wiki/Gas_burner
- McMaster-Carr, mechero de propano 7300 BTU/h: https://www.mcmaster.com/product/1558N2/
- Wikipedia, Red heat (escala Chapman/Stirling): https://en.wikipedia.org/wiki/Red_heat
- Wikipedia, Draper point: https://en.wikipedia.org/wiki/Draper_point
- Ficha Nichrome 80: https://www.mikrocontroller.net/attachment/659182/Nichrome_80.pdf
- Kanthal Nikrothal (calor específico vs temperatura, emisividad): https://kanthal.com/en/products/material-datasheets/wire/resistance-heating-wire-and-resistance-wire/nikrothal-70
- SCHOTT BORO-8330 (borosilicato 3.3): https://media.schott.com/api/public/content/5d5a211762454c27b390611d94c4a70a
- Corning PYREX (choque térmico 160 °C, 230 °C): https://www.corning.com/pyrex
- Eisco, tubos de ensayo borosilicato: https://www.avantorsciences.com/us/en/product/33234151/eisco-light-wall-glass-test-tubes
- Fisherbrand, crisoles de porcelana (1150 °C): https://www.fishersci.com/shop/products/fisherbrand-high-form-porcelain-crucibles-8/p-4018215
- Engineering ToolBox, ebullición vs altitud: https://www.engineeringtoolbox.com/boiling-points-water-altitude-d_1344.html
- IEEE (ASTM C1055), superficies calientes y quemaduras: https://ewh.ieee.org/r4/chicago/pstc/content/Accessible-hot-surfaces-and-burn-hazards.pdf
- NASA, temperatura al tacto: https://nasa.gov/wp-content/uploads/2023/03/touch-temperature-technical-brief-ochmo.pdf

## Notas del carril A al volverlo pruebas (16 dic 2026)

Lo de arriba es la copia tal cual del fichero (versión de las 13:03 del 16 dic, con los valores verificados por Claude
Science). Cada valor es una fila de `plantilla/modelos/kit-instrumentos/fuentes/probar-referencias-calor.mjs` (node,
sin navegador: `node plantilla/modelos/kit-instrumentos/fuentes/probar-referencias-calor.mjs`). Cada fila sale **ok**,
**MAL** o **PEND** (el valor todavía no vive en Ollin ni en el kit: no hay qué medir). Hoy: **43 ok · 0 MAL · 20 PEND**.

**Probado (ok):** flama azul 1200–1500 °C y ninguna zona sobre 1970 °C (datos); la amarilla calienta menos que la azul;
potencia útil dentro de 0.4–2.1 kW; calor específico y de vaporización del agua (±1 %); los cinco puntos de ebullición
contra altitud, Ciudad de México, el nivel del mar y la escuela del piloto (±0.5 °C); 8 mL de agua no pasan de la
ebullición mientras queda agua; evaporar 8 g pide al menos su calor latente; el tubo con agua no llega a deformarse;
umbrales de la mano 44 y 49 °C exactos, y el aviso y el rojo llegan al cruzarlos.

**Entró a Ollin el 16 dic con los valores aprobados (§2 y §5; módulo térmico 1.1.0):**

- **Alambre de 0.5 mm** (`alambre: "nicrom_0.5mm"`, tabla «alambres» de `datos/termico.json`): τ calentar 1.2 s hacia
  950 °C en la flama azul y τ enfriar 4.8 s hacia el ambiente. Medido en la prueba: 800 °C en 2.25 s (la exponencial da
  2.19), 900 °C en 3.60 s (3.51), se queda en 950.0 °C, y de 900 °C a dejar de brillar (525 °C) tarda 2.65 s (2.67).
  La diferencia de centésimas es del paso de 50 ms del motor.
- **Bandera `alambre_rojo` a 800 °C** (evento del mismo nombre; se quita al bajar de 775 °C, 25 °C de histéresis
  «ilustrativa» para que no parpadee). Ollin también dice si el alambre brilla (≥ 525 °C).
- **Evaporar entre calentar: 7.5×** (la prueba da 7.45 de 20 a 92.4 °C). Con el vidrio del tubo de la mesa de prueba
  (12 g) baja a 5.72×; el 6.55× del fichero es con su tubo.
- **Hervir 8 mL con el mechero a medio gas: 39.2 s** (referencia 10–60 s), con la calibración de prueba (125 W útiles).
- **Aviso de ebullición violenta** (evento `ebullicion_violenta`, con «atención» para Tlamatini): un recipiente con
  `boca_angosta: true`, quieto en la flama, avisa cuando le faltan 25 °C para hervir; se quita al agitarlo o sacarlo.
  Los 25 °C son de calibración y van marcados «ilustrativo» (es cuándo avisar, no física).

**Márgenes que puso A porque el fichero no los trae:** ebullición ±0.5 °C (lo que se lee en un termómetro escolar; el
cálculo de Ollin queda unos 0.3 °C arriba de la tabla de Engineering ToolBox en todos los puntos); agua ±1 %; tiempos
del alambre ±0.15 s (800 °C y enfriar) y ±0.2 s (900 °C) alrededor de la exponencial aprobada.

**Hallazgos para corregir en el fichero o decidir:**

1. ~~«≈ 5.4×» (§5) no corresponde al tramo que dice~~: corregido en el fichero el 16 dic (ahora 7.5×).
2. **El vidrio del tubo sube a ≈ 430 °C con agua adentro** en Ollin con la calibración de prueba (250 W sobre 12 cm²
   mojados con `h_pelicula_W_m2K` = 500). No llega a deformarse (525 °C), pero pasa del «uso repetido» de 230 °C y no es
   creíble: el fichero dice que el agua lo mantiene a ≈ 92 °C. Es de la calibración, no del modelo: se fija con la
   medición T1 (`docs/motor.md` §10). Queda como PEND visible en la prueba.
3. **Valores «Código hoy» del mechero (`brilloCalor`, `T_HOLLIN`, 520 °C de la flama amarilla, 93 °C del termómetro,
   `CALOR` de `quemador.js`, y las constantes 1.1 s / 2.2 s y la bandera a 900 °C del alambre)** viven en piezas de C:
   A no los probó ni los tocó. El alambre correcto ya está en Ollin; la pieza lo toma cuando migre.
4. **Calor específico del nicrom (450 J/(kg·K))**: entró con el valor del fichero y la marca «verificar», porque A no
   abrió la ficha de Kanthal (lección 10). No cambia los tiempos del alambre (salen de τ), solo la energía que guarda.
5. **El alambre en la flama amarilla no se calienta en Ollin**: no hay temperatura con fuente para esa flama
   (`amarilla_C` sin valor). Queda dicho en los límites del módulo y como PEND.

**Pendientes (PEND) y dónde entran:** cono interior, flama amarilla, hollín, ignición y 30 cm (mechero migrado y
Tlamatini); escala de color (Tlahcuilo); densidad, emisividad y temperaturas máximas del nicrom (sin fila en los
datos); choque térmico, reblandecimiento y porcelana (el daño no se simula en la fase 1); la proyección del hervor
violento y hacia dónde apunta el tubo (Ollin solo da el aviso); los «?» del fichero.
