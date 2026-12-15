# Revisión independiente de Ollin (docs/motor.md, versión 2)

**Quién revisa:** carril B, 15 dic. **Qué se revisó:** `docs/motor.md` de la rama `demo/microscopio` (commit `fc6a319`).
**No se tocó** `docs/motor.md`. No hay código que revisar: todo es sobre el diseño.

**Cómo se revisó**

- Rehíce a mano (y con un script de node que se tira) todas las cuentas de §2, §5, §8 y §10.
- Abrí las fuentes citadas y comparé valor por valor (lista en §2 de esta revisión).
- Abrí la página, el registro de npm o el repositorio de cada biblioteca comparada; los pesos se midieron bajando el
  archivo y comprimiéndolo con gzip.
- Lo que no pude abrir o medir va marcado **«verificar»** (lecciones 9 y 10).

**Veredicto en tres líneas**

1. Los datos y las cuentas a mano están bien: de unos 150 valores, ninguno está mal copiado; solo hay 6 detalles de cita.
2. El diseño tiene **cinco errores de fondo** que hay que corregir antes de programar. El más grave: el integrador
   térmico de §2.2 no conserva la energía, y eso contradice la regla N3 y los invariantes de §11.
3. A Ollin le falta lo que distingue a un motor profesional: validación contra experimentos con margen de error,
   inspector, interfaz versionada, documentación para quien hace piezas y pruebas de rendimiento automáticas.

---

## 1. Errores

### 1.1 Errores de fondo (bloquean la versión 3)

**E1 · El integrador de §2.2 crea o destruye energía.**
La fórmula T ← T\* + (T − T\*) × e^(−Δt × ΣG / C) avanza cada cuerpo por separado, con los vecinos congelados. Lo que
pierde un cuerpo no es lo que gana el otro, salvo que tengan la misma capacidad C. Lo calculé con dos cuerpos y
Δt = 50 ms:

| Caso | Resultado con la fórmula de §2.2 | Lo correcto |
|---|---|---|
| Vaso de vidrio (16.8 J/K, 100 °C) y su agua (41.86 J/K, 20 °C), G = 6 W/K, 10 s | quedan a 43.2 y 42.7 °C; sobran 5.1 J (2.7 × 10⁻⁴ de la energía) | los dos a 42.8 °C; 0 J de diferencia |
| Lámina de cobre (7.7 J/K, 127 °C) y 50 g de agua (209.3 J/K, 27 °C), G = 3900 W/K, **un paso** | el agua salta a 87.5 °C: aparecen 11 916 J (18 % de la energía) | el agua sube 3.5 °C |
| Alambre de 0.08 g (0.037 J/K, 1000 °C) y cápsula (40 J/K), G = 0.05 W/K, un paso | error de 6.8 × 10⁻⁶ | 0 |

- El invariante de §11.1 pide 1 × 10⁻⁹. Con este integrador falla en el primer paso de cualquier mesa.
- Además la fórmula no dice cuánta energía pasó **de quién a quién**, así que no se puede asentar con `ctx.mover`.
- «No oscila con ningún Δt» es cierto, pero estable no es lo mismo que correcto.
- **Corrección:** resolver la red completa con Euler implícito: (C/Δt + L) T_nuevo = (C/Δt) T + fuentes, donde L es la
  matriz de conductancias. Es incondicionalmente estable, no oscila y conserva la energía exactamente porque L es
  simétrica. Con 12 cuerpos es un sistema de 12 × 12; con 50, una matriz rala. El flujo de cada par sale de
  G × (T_a − T_b)_nuevo × Δt y se asienta en el libro.
- Alternativa más barata: avanzar par por par con la solución exacta de dos cuerpos,
  Q = (T_a − T_b) × C_r × (1 − e^(−G Δt / C_r)), con C_r = C_a C_b / (C_a + C_b), en orden fijo. Conserva, pero el
  resultado depende del orden de los pares.

**E2 · La temperatura no puede ser la variable de estado si la energía se lleva en un libro.**
- N3 dice que toda cantidad conservada se mueve con `ctx.mover`. Pero §0.2 declara `temperatura` como campo que el
  térmico escribe directo, y la energía guardada (Σ m c T) no vive en ninguna casilla.
- Consecuencia: al verter, evaporar o disolver, la masa se mueve por un libro y su energía no la acompaña sola.
  Dos contabilidades que pueden separarse.
- **Corrección:** la casilla conservada es la **entalpía H (J)** de cada cuerpo y de cada contenido, con un estado de
  referencia fijo (por ejemplo, líquido a 0 °C). La temperatura se **deriva** de H y de la composición. Ventajas:
  - la meseta de ebullición sale sola (H sigue subiendo, T no), sin el caso especial «en T_eb se queda fija»;
  - verter y mezclar es sumar entalpías: la prueba de 50.0 °C de §5.7 sale sin código propio;
  - el vapor se lleva m × (c T + L_v) en un solo asiento.

**E3 · Mecánica: Euler semiimplícito no cumple las pruebas ni el invariante de §8.2.**
- Caída de 1.00 m con el método declarado (10 subpasos de 5 ms): toca la mesa a los **0.450 s** con 4.413 m/s.
  La prueba a mano pide 0.4516 s y 4.43 m/s. Error de 0.35 %; la tolerancia de §5 es 0.1 %.
- El invariante «energía mecánica más calor constante a 1 × 10⁻⁹» es imposible con ese método: su error de energía es
  proporcional al paso.
- **Corrección:** con fuerza constante, cinemática exacta (o Verlet de velocidad, que es exacto en ese caso) y el
  instante del choque calculado dentro del paso. El invariante de energía se queda en 1 × 10⁻⁹ solo donde hay
  solución exacta; donde no, lleva una tolerancia declarada que depende de Δt.

**E4 · Cuarentena y apagado de módulo (§11.2) rompen los libros.**
- Punto 1: un cuerpo «vuelve a su último estado válido», pero lo que dio o recibió en ese paso ya está asentado en
  sus vecinos. La masa y la energía dejan de cuadrar, el siguiente invariante falla en los vecinos y la cuarentena
  se propaga a toda la mesa.
- Punto 2: «deshace ese paso del módulo» exige que los asientos de `ctx.mover` sean reversibles, y el diseño no lo dice.
- **Corrección:** el paso completo es una transacción. Se calcula sobre una copia (doble búfer) y se confirma solo si
  pasa los invariantes; si no, se descarta el paso **entero** y después se aísla al culpable con un asiento explícito
  «salió por cuarentena», para que el balance siga cerrando y el reporte lo muestre.

**E5 · La radiación no empieza a pesar a 400 °C; pesa desde temperatura ambiente.**
Con emisividad 0.9, aire a 22 °C y convección natural de 8 W/(m²·K) (valor típico, **verificar**):

| Temperatura del cuerpo | Radiación (W/m²) | Convección (W/m²) |
|---|---|---|
| 50 °C | 169 | 224 |
| 100 °C | 601 | 624 |
| 200 °C | 2168 | 1424 |
| 400 °C | 10 082 | 3024 |

- A 100 °C ya van a la par; a 400 °C la radiación es el triple. La frase de §2.2 «solo arriba de 400 °C, donde ya
  pesa» y el renglón de §12 están mal.
- Prenderla con un umbral mete además un escalón en la curva de enfriamiento a los 400 °C.
- **Corrección:** radiación siempre encendida. Cuesta una multiplicación por cuerpo. La calibración T3 medirá
  entonces solo la parte de convección y evaporación, y τ dejará de servir para todo.

### 1.2 Errores de física más acotados

**F1 · Calor de combustión superior en vez de inferior (§2.1).**
- −2219.2 kJ/mol de NIST supone que el agua producida termina líquida. En una flama abierta sale como vapor.
- Con los datos del propio documento: 4 mol de agua × 18.015 g/mol × 2256 kJ/kg = 162.6 kJ/mol que no se entregan.
  Quedan unos 2057 kJ/mol = **46.6 kJ/g, no 50.3** (7 % menos; el valor de tabla del calor inferior: **verificar**).
- `potencia_util_W` se calibra y lo absorbe, pero la eficiencia η de T8 y los «839 W por gramo por minuto» salen 7 %
  altos.

**F2 · Agua con alcohol: Raoult ideal falla por 10 °C (§2.3).**
Punto de ebullición de la mezcla, con las ecuaciones de Antoine del documento:

| Fracción molar de etanol | Raoult ideal (lo que dice §2.3) | Con coeficientes de actividad (van Laar) |
|---|---|---|
| 0.10 | 96.8 °C | 86.6 °C |
| 0.50 | 86.8 °C | 79.9 °C |
| 0.90 | 79.8 °C | 78.2 °C |

- Los coeficientes de van Laar que usé (1.6798 y 0.9227) son de libro y **no los abrí: verificar**. Sirven para el
  tamaño del error, no para la tabla de datos.
- El modelo ideal tampoco tiene azeótropo: «destilaría» alcohol puro, que en la vida real no se logra.
- **Corrección:** cada par de líquidos lleva sus coeficientes de actividad con fuente, o el par se declara «no se
  simula». «Sale la destilación sin programarla» solo vale como tendencia.

**F3 · La sal sí sube el punto de ebullición, y se nota en el termómetro.**
- Con la constante del propio OpenStax *Chemistry 2e* (tabla 11.2, K_b = 0.512 °C·kg/mol, abierta hoy) y 2 iones:
  la mezcla de la prueba 5.3 (10 g en 50 g) empieza **3.5 °C** arriba; saturada, 6.3 °C (cuenta ideal).
- Medido: salmuera saturada hierve a 107.7 ± 0.1 °C a 0.98 atm (Rard, LLNL, UCRL-TR-207054, abierto hoy).
- En la práctica de separación el alumno lee el termómetro mientras evapora: vería 100.0 °C donde un termómetro real
  marca de 103 a 108 °C. Es incoherente meter las mezclas de líquidos en la presión de vapor y dejar fuera al soluto:
  es la misma ecuación (la fracción molar del agua baja).

**F4 · La conductancia de pared G = k × A / d ignora la película del líquido.**
- Vidrio de 1 mm: k/d = 1200 W/(m²·K). Con una película de agua de 500 W/(m²·K) (valor típico de convección natural,
  **verificar**) la conductancia real es 353: la fórmula da 3.4 veces de más.
- **Corrección:** resistencias en serie, 1/G = 1/(h_dentro A) + d/(k A) + 1/(h_fuera A), con h de calibración.

**F5 · Solubilidad con unidades mezcladas (§1.4 y §2.5).** Se interpola entre 36.0 g por 100 **g** de agua (25 °C) y
38.5 g por 100 **mL** (hirviendo). A 100 °C, 100 mL de agua pesan 95.8 g. Hay que pasar todo a gramos de agua.

**F6 · Falta la humedad.** §2.4 usa `humedad`, pero el ambiente de §1.3 solo tiene temperatura, presión y corriente.

**F7 · La presión por omisión es la del nivel del mar.** El ejemplo de §4 arma el mundo con 101.3 kPa. Si la escuela
está en altura, T1 dará una meseta de unos 93 °C y la pieza dirá 100 °C. La presión debe salir de `calibracion.json`,
sin valor por omisión.

### 1.3 Contradicciones internas

| # | Dónde | Contradicción |
|---|---|---|
| C1 | §0.2 contra §1.1 y §1.2 | §0.2 declara la temperatura en K y «unidad SI»; las tablas de estado la dan en °C, la masa en g y el área en cm². Hay que decir cuál es la unidad guardada y cuál la de lectura |
| C2 | §9.1 | «Se compacta a la mitad guardando mínimo y máximo de cada par»: dos valores por cada dos puntos no compacta nada. Debe ser mínimo y máximo de cada **cuatro** |
| C3 | §4 y §11.1 | «Cada evento una vez» contra `hierve` y `deja_de_hervir`, que se repiten. Falta decir «una vez por ocurrencia» y poner histéresis (ver R4) |
| C4 | §5 y §8.1 | Las pruebas a mano usan las masas atómicas de Fe y Cu, que la tabla marca «verificar» |
| C5 | §6 | Los riesgos van numerados 1–7, 10, 11, 8, 9 |
| C6 | §3 y §11.2 | «En tiempo normal siempre alcanza» se afirma sin medir; no hay regla para cuando el paso tarda más que el tiempo real |
| C7 | §10.1 T6 c | «Agua a unos 60 °C» y «45 °C es el 63 %» solo coinciden si el aire está a 20 y el agua a 60 exactos. El 63.2 % se calcula con las dos temperaturas medidas |
| C8 | §10.2 | El 5 % de error en la potencia es optimista: ±1 °C en cada lectura sobre un tramo de 30 °C ya son 4.7 %, más 2.8 % del cronómetro, más el retardo del termómetro. Cuenta: 5 a 6 % sin contar el retardo |

### 1.4 Cuentas rehechas

Todas las pruebas a mano de §5 y §8 dan lo que dice el documento, con estas dos salvedades:

| Dónde | Documento | Rehecho | Nota |
|---|---|---|---|
| §2.1 propano | 50.33 kJ/g | 2219.2 / 44.10 = **50.32** | redondeo; con 44.097 sale 50.33 |
| §5.6 a 1 atm | 373.15 K | **373.149 K** | bien |

Confirmadas sin cambio: 3348.8 J y 13.4 s; 18.8 s; 22 560 J y 90.2 s; 27.8 g, 4.60 g, 129 544 J, 518 s y 521 s;
1428 J y 8540 J; 49.4 °C y 332.7 s; 365.98 K; 50.50 J/(mol·K); 12.3 W; 839 W; pH 2.88, 6.13 y 2.41; 6.67 °C;
0.077 g y 3.68 °C; 0.0981 m, 0.628 s, 9.950 rad/s, 0.693 s, 2.0 kg/s, 0.4516 s y 4.43 m/s; 978.9 Pa, 0.167 N y 91.9 %;
0.147 A, 1.47 V, 0.216 W y 5.09 Ω; 15 cm, −10 cm y 48.6°.

---

## 2. Datos contra su fuente

Se abrieron hoy: OpenStax *University Physics* 1 y 2, OpenStax *Chemistry 2e* (apéndices G y L, §11.4 y §14.1),
NIST WebBook (agua, etanol, propano, butano, cloruro de sodio) y SCHOTT DURAN.

**Coinciden con la página (unos 90 valores):** tablas 1.3, 1.4 y 1.5 completas; Stefan–Boltzmann; las tres ecuaciones
de Antoine; los tres calores de combustión con su incertidumbre; los cinco coeficientes de Shomate; densidades de las
tablas 14.1 y 14.2; módulos de Young; resistividades y coeficientes de temperatura; entalpías de formación;
potenciales de electrodo (Cu²⁺/Cu es +0.337, como dice el documento); K_w a 100 °C; los cuatro datos de DURAN.

**Detalles de cita por corregir**

| # | Documento | La fuente dice |
|---|---|---|
| D1 | emisividad del «negro de humo (hollín)» 0.95 | «carbon black (printer toner)», cerca de 0.95. No habla de hollín: usarlo para el hollín es una suposición y debe decirse |
| D2 | hielo 917 y agua de mar 1030 en la tabla 14.1 | están en la tabla 14.2 |
| D3 | la tabla 14.1 «a 0 °C» solo se anota para el etanol | toda la tabla es a 0 °C (sólidos y líquidos); vale para glicerina, aceite y metales |
| D4 | resistividades, sin sección | es la §9.3; ahí está también R = R₀(1 + α ΔT), que el documento marca «verificar»: ya se puede quitar la marca |
| D5 | conductividades de la tabla 1.5, sin temperatura | la tabla es «cerca de 0 °C» |
| D6 | Shomate del NaCl sólido | el intervalo de la página es de 298 a 1073 K |

**«Verificar» que ya se pueden cerrar**

- **Gas LP:** NOM-016-CRE-2016, tabla 13 (DOF, 29 ago 2016, abierta hoy): propano 60 % mínimo en volumen; butanos 40 %
  máximo. El texto del DOF viene mal formateado y hay un acuerdo modificatorio posterior que no se revisó: **confirmar
  la tabla en el PDF** antes de fijar el valor. Da un intervalo, no una mezcla exacta: el gasto medido en T8 sigue
  haciendo falta.
- **Subida del punto de ebullición por la sal:** ver F3.

**No se revisaron hoy:** los valores de PubChem (inflamabilidad, autoignición, solubilidades, masas molares), LibreTexts
(colores de flama), CODATA y la tabla 1.1 de *University Physics 3*. Quedan con la revisión que hizo A.

---

## 3. Construir o reusar

Pesos medidos hoy bajando el archivo de cada paquete; «gz» es comprimido con gzip. El presupuesto de referencia es el
de la lección 4: un instrumento completo pesa menos de 300 KB de modelo.

| Módulo | Candidato | Licencia | Peso | Determinismo entre aparatos | Veredicto |
|---|---|---|---|---|---|
| Mecánica | Rapier 0.21 (`@dimforge/rapier3d-deterministic`) | Apache-2.0 | wasm 3.11 MB (gz 1.17 MB) | **sí, garantizado** (versión menos optimizada); guarda y restaura el mundo | **no ahora.** Pesa cuatro instrumentos y la mecánica de §8.2 son mecanismos de 1 o 2 grados de libertad. Es la opción para el laboratorio libre si algún día hay choques entre objetos sueltos |
| Mecánica | cannon-es 0.20 | MIT | 140 KB (gz 37 KB) | no lo ofrece | **no.** Sin versión nueva desde 2022 y usa `Math.*` |
| Mecánica | JoltPhysics.js 1.1.2 | MIT | wasm 2.03 MB (gz 747 KB) + 970 KB | solo recompilando con otra opción (8 % más lento) | no |
| Mecánica 2D | planck 1.5.1 · matter-js 0.20 | MIT · MIT | gz 55 KB · gz 26 KB | no lo ofrecen | no; no resuelven la balanza ni el resorte mejor que la solución exacta |
| Agua y vapor | CoolProp 8.1 (versión oficial para navegador) | MIT | wasm 9.98 MB (gz 4.61 MB) | no aplica | **no en la página. Sí en node**, como oráculo de las pruebas (ver P1) |
| Agua y vapor | IAPWS-IF97, región 4 (línea de saturación) | documento libre en iapws.org | unas 30 líneas propias | sí, si usa la exponencial propia | **construir con esto.** Una sola ecuación de 273 a 647 K sustituye a los dos tramos de Antoine, que dejan un hueco entre 303 y 344 K (30 a 71 °C) justo donde se calienta. Coeficientes: **verificar** al copiarlos |
| Química | Cantera 3.2 | tipo BSD de 3 cláusulas | sin versión para navegador (solo con Python dentro del navegador) | no aplica | no en la página; opcional en node para validar la combustión |
| Electricidad | CircuitJS de Falstad | GPL-2.0 o posterior | — | — | **prohibido copiar código** (obligaría a abrir el producto). Referencia visual solamente |
| Electricidad | ngspice en wasm (eecircuit-engine 1.9) | MIT; ngspice BSD modificada | 20.3 MB (gz 5.67 MB) | no aplica | no en la página; el análisis de nodos con menos de 16 nodos se construye. ngspice sirve de oráculo en node |
| Modelos | Simulaciones de PhET | código GPLv3; desde el 9 oct 2026 los repositorios quedaron solo con un LÉEME y el código nuevo no es público. Uso comercial de las simulaciones actuales: requiere licencia de la Universidad de Colorado | — | — | **no copiar modelos.** Sirven para comparar resultados a ojo. Sus bibliotecas (dot, kite, axon, scenery) sí son MIT |
| Funciones matemáticas | `@stdlib/math-base-special-exp` 0.2.5 (y `ln`, `pow`) | Apache-2.0 | 7 KB (gz 3 KB) más dependencias chicas | escrita solo con sumas y multiplicaciones (traducción de FreeBSD); no llama a `Math` | **reusar.** Resuelve el riesgo de §11.3 sin escribir una exponencial propia. La biblioteca no promete en su documentación resultados idénticos entre navegadores: lo comprueba el prototipo |
| Gráficas | uPlot 1.6.32 | MIT | 51 KB (gz 22 KB) | no aplica | **evaluar antes de escribir `kit/grafica.js`.** Dudas: si se pinta bien sobre `lienzo-seguro.js` y el cursor táctil |
| Pruebas | fast-check 4.11 | MIT | solo en desarrollo | — | **reusar** (ver P3) |
| Medición | tinybench 6.2.5 | MIT | 23 KB, solo en desarrollo | — | **reusar** en `medir-arranque.mjs` |

**Resumen:** el núcleo, el térmico, la química escolar, los circuitos y las lentes se **construyen** (son chicos y
ningún motor existente los hace con libros de conservación). Se **reusa** lo que rodea al motor: funciones
matemáticas, pruebas, medición y quizá gráficas. Los motores grandes (CoolProp, ngspice, Cantera) se usan **fuera de la
página**, como oráculos que generan los valores esperados de las pruebas.

No hay cifras de rendimiento comparables publicadas por estas bibliotecas (Rapier solo dice «alto rendimiento»; Jolt
da el 8 % del modo determinista). El rendimiento en cel barato **no se midió**: si se adopta alguna, entra al
prototipo de §11.3.

---

## 4. Lo que tienen los motores profesionales y a Ollin le falta

**P1 · Validación contra referencias con margen de error.**
- Las pruebas de §5 comprueban que el código hace la cuenta que se le escribió (verificación). Ninguna comprueba que
  la cuenta se parezca al laboratorio (validación).
- Falta un archivo `docs/validacion-ollin.md` con tres niveles por caso: valor de referencia, margen aceptado y
  resultado.
  - **Contra oráculo:** propiedades del agua contra CoolProp en node (presión de vapor de 0 a 100 °C, margen 0.1 %).
  - **Contra experimento publicado:** curva de enfriamiento, punto de ebullición de la salmuera, mezcla agua–etanol.
  - **Contra la escuela:** las curvas de T1 a T8 completas, no solo los parámetros ajustados. Se ajusta con la mitad
    de las repeticiones y se valida con la otra mitad; el motor pasa si la curva simulada cae dentro de la dispersión
    medida.
- Cada pieza publica en su ficha «validado contra: … con margen de …» o «sin validar».

**P2 · Inspector de depuración.** `?ollin=depurar` hoy solo prende invariantes. Falta una herramienta:
- tabla viva de casillas por cuerpo, con unidad y dueño;
- flujos del paso (quién dio qué a quién y por qué: ya están en los libros);
- pausa, un paso adelante, y cargar un «reporte copiado» para repetirlo paso a paso;
- gráfica de cualquier casilla y línea de tiempo de eventos;
- costo de cada módulo por paso.
Sin esto, el reporte reproducible de §11.2 no tiene dónde abrirse.

**P3 · Pruebas de propiedades y regresión.**
- Pruebas con mesas y secuencias de acciones al azar (fast-check): con cualquier secuencia, los invariantes se cumplen
  y nada lanza error. Es la única defensa real del laboratorio libre («estados que nadie previó», riesgo 6).
- Corridas de referencia guardadas: la huella de 10 prácticas grabadas. Si un cambio la mueve, hay que justificarlo.
- Prueba de convergencia: la misma mesa con Δt de 50, 25 y 12.5 ms; la diferencia debe bajar como promete el método.

**P4 · Interfaz versionada.**
- `version: 1` en el módulo no dice qué pasa cuando cambia. Faltan: versión de la interfaz núcleo–módulo, versión de
  la API de piezas (§4, hoy «nombres por confirmar»), versión de cada tabla de datos y de la calibración.
- Regla propuesta: número mayor si rompe piezas, menor si agrega; aviso de un ciclo antes de quitar algo; registro
  de cambios; el núcleo se niega a enchufar un módulo de otra versión mayor.
- §11.2 punto 6 (estado de otra versión: empezar de cero) vale para el alumno, pero un reporte de falla necesita el
  código de **esa** versión: cada versión publicada se guarda armada.

**P5 · Documentación para quien hace piezas.** `docs/motor.md` es de diseño. C necesita:
- guía «tu primera mesa» y una receta por cada pieza migrada;
- referencia de la API generada del código, con unidades;
- catálogo de casillas y eventos de cada módulo, generado de sus campos `campos` y `eventos`;
- lista de errores frecuentes («escribiste en una casilla ajena», «falta un dato»).

**P6 · Rendimiento vigilado siempre.** §11.3 es un prototipo de una sola vez. Falta:
- la medida dentro de la suite (tinybench), con las mesas (a) y (b) y tope por paso;
- cero reservas de memoria dentro del paso, comprobado, no supuesto;
- historial de medidas en `docs/rendimiento.md` para ver la tendencia.

**P7 · Unidades comprobadas.** Las casillas declaran unidad, pero nada revisa que una fórmula no sume gramos con
kilogramos (el documento ya mezcla g, kg, cm² y m²). En depuración, `ctx.dato` y `ctx.leer` devuelven la unidad y el
núcleo revisa que cada asiento use la unidad de su libro.

**P8 · Incertidumbre de los datos.** Los datos traen su margen en la fuente (373.17 ± 0.04 K) y la calibración trae
dispersión, pero el motor entrega un solo número. Mínimo: correr cada prueba con la calibración en sus extremos y
publicar el intervalo.

---

## 5. Riesgos que A no vio

### 5.1 Determinismo

- **R1 · A qué paso entra una acción de la mano.** La mano actúa en tiempo real y los pasos son del mundo. Si la
  bitácora guarda milisegundos, la repetición puede caer un paso antes o después. La bitácora debe guardar el
  **número de paso** en que se aplicó cada acción, y las acciones entran solo al inicio de un paso.
- **R2 · El tiempo se cuenta con enteros.** Sumando 0.05 s por paso, a la hora de mundo el reloj marca
  3600.000000004331 s, no 3600 (lo corrí). El tiempo debe ser paso × Δt, con el paso entero. Afecta a `__t`, a
  «durante 10 s» y a los historiales.
- **R3 · Funciones matemáticas distintas en cada navegador.** A lo plantea como duda; está documentado: la norma del
  lenguaje deja libre la aproximación de `Math.exp`, `Math.sin` y demás, y hay casos publicados con resultados
  distintos entre Chrome, Firefox y Safari en la misma máquina. Con Safari en la mira (iPhone), la exponencial propia
  no es opcional. Aplica también a `**` y a `Math.pow` con exponente no entero.
- **R4 · Eventos que parpadean.** En un umbral (hierve o no, flama azul o amarilla, saturada o no) el redondeo hace
  cruzar ida y vuelta en pasos seguidos: ráfaga de eventos, sonidos repetidos y un Guíame que nunca ve «durante 5 s».
  Cada evento de umbral necesita histéresis o un tiempo mínimo declarado.
- **R5 · Orden de recorrido.** «En orden de creación» se rompe si los cuerpos viven en un objeto de JavaScript y algún
  id parece número («1», «2»): esos se recorren primero y en orden numérico. Usar arreglos e índices, nunca las llaves.
- **R6 · Guardar el estado.** `JSON.stringify` convierte NaN e infinito en `null` y un `Float64Array` en un objeto con
  llaves. «El estado es JSON plano» necesita un codificador propio y la prueba de ida y vuelta bit a bit.
- **R7 · El freno del tiempo acelerado.** Si se decide por cuadro y no por paso, el mundo se detiene en un paso
  distinto en cada aparato. El freno debe ser parte del paso.

### 5.2 Estabilidad numérica

- **R8 · Sistemas rígidos.** Recipiente metálico delgado con líquido: constante de tiempo de 2 ms contra pasos de
  50 ms. Es el caso del 18 % de E1. Lo cura Euler implícito.
- **R9 · Discontinuidades.** Las zonas de flama «cambian por saltos»: con la mano temblando en la frontera, la
  potencia salta cada paso. Mejor una eficiencia continua con la distancia. Lo mismo el umbral de radiación (E5).
- **R10 · Casi seco.** Con miligramos de líquido la capacidad tiende a cero y cualquier cociente se dispara. Hace
  falta una masa mínima declarada por debajo de la cual el contenido se da por seco, con su asiento.
- **R11 · Recorte de `ctx.mover`.** «Si no alcanza, mueve lo que hay» depende del orden cuando dos procesos piden de
  la misma casilla en el mismo paso (evaporar y verter). El reparto debe ser proporcional a lo pedido.
- **R12 · Equilibrio ácido-base.** El método de Newton no converge siempre con ácidos de tres protones. Usar
  bisección sobre el pH de 0 a 14 con número fijo de vueltas: mismo resultado y mismo costo en todos lados.
- **R13 · Suma de muchos asientos.** Una hora acelerada son 72 000 pasos; las sumas de los libros deben ser
  compensadas (Kahan) para sostener 1 × 10⁻⁹ en prácticas largas. Sin medir: lo confirma el prototipo.

### 5.3 Rendimiento en cel barato

- **R14 · El costo real no es el paso, es lo de alrededor.** `M.estado()` entrega «todo, plano» y el Guíame lo pide
  cada cuadro: construir cientos de cadenas y un objeto nuevo 60 veces por segundo dispara el recolector de memoria,
  que es lo que traba un cel de 2 GB. El estado plano debe ser una vista que se reutiliza, y las casillas derivadas
  (`_cambio_10s`) se calculan solo si alguien las pidió.
- **R15 · Los libros crecen.** Si cada asiento guarda de dónde, a dónde, cuánto y un motivo en texto, son miles de
  objetos por minuto. Los libros deben ser acumuladores por (origen, destino, motivo) en arreglos fijos, con los
  motivos como números.
- **R16 · CPU ×6 en una PC no es un cel barato.** La memoria caché y el compilador se portan distinto. La medida que
  decide es la del cel real más débil, con nombre y modelo (lección 4); §11.3 lo pide, pero el criterio de la tabla
  solo dice «CPU ×6».
- **R17 · El mundo más lento que el reloj.** Falta la regla: si en tiempo normal no alcanza, el mundo corre en cámara
  lenta y se avisa. Nunca se saltan pasos.
- **R18 · Pestaña oculta.** El tope de 250 ms evita el salto, pero una práctica de «déjalo enfriar 10 minutos» se
  congela si el alumno cambia de aplicación. Hay que decidir y declarar: se pausa (y el reloj de la práctica lo dice).
- **R19 · Costo de la transacción.** El doble búfer de E4 duplica las copias por paso. Con arreglos fijos es una copia
  de memoria, pero entra a la medida del prototipo.

### 5.4 Otros

- **R20 · La calibración T3 mezcla tres pérdidas** (convección, radiación y evaporación de la superficie) en una sola
  τ medida de 80 a 50 °C. A 80 °C la evaporación de un vaso destapado es parte importante de la pérdida (tamaño:
  **verificar**) y a 30 °C casi nada. Repetir T3 con el vaso tapado separa la evaporación.
- **R21 · Un solo laboratorio calibra a todos.** `calibracion.json` es de la escuela de Gato. Otra escuela, a otra
  altura y con otro mechero, verá números que no son los suyos. Falta decidir si la calibración es del producto o de
  cada escuela.

---

## 6. Cambios para la versión 3, en orden

| # | Cambio | Prioridad |
|---|---|---|
| 1 | Sustituir el integrador de §2.2 por uno que conserve la energía y asiente cada flujo (Euler implícito sobre la red) — E1, R8 | **obligatorio** |
| 2 | Entalpía como casilla conservada; la temperatura se deriva — E2 | **obligatorio** |
| 3 | El paso como transacción: doble búfer, descarte del paso entero y asiento de cuarentena — E4 | **obligatorio** |
| 4 | Determinismo: acciones con número de paso, tiempo entero, funciones matemáticas propias, recorrido por índices, codificador del estado, freno dentro del paso — R1, R2, R3, R5, R6, R7 | **obligatorio** |
| 5 | Histéresis en todos los eventos de umbral y definir «una vez por ocurrencia» — C3, R4 | **obligatorio** |
| 6 | Mecánica: integrador exacto con fuerza constante y tolerancias de energía realistas — E3 | **obligatorio** |
| 7 | Radiación siempre encendida; quitar el umbral de 400 °C — E5 | **obligatorio** |
| 8 | Unidades: una sola convención guardada (SI) y otra de lectura; solubilidades en g por 100 g de agua — C1, F5 | **obligatorio** |
| 9 | Plan de validación con margen de error por caso y oráculo en node (`docs/validacion-ollin.md`) — P1 | **obligatorio** |
| 10 | Versionado de la interfaz, la API, los datos y la calibración; congelar los nombres de §4 — P4 | **obligatorio** |
| 11 | `M.estado()` y libros sin reservar memoria por cuadro; medirlo en el prototipo junto con el doble búfer — R14, R15, R19 | **obligatorio** |
| 12 | Corregir la compactación de historiales (mínimo y máximo de cada cuatro) — C2 | **obligatorio** |
| 13 | Presión y humedad del ambiente desde la calibración, sin valor por omisión — F6, F7 | **obligatorio** |
| 14 | Calor de combustión inferior en la flama — F1 | recomendado |
| 15 | Sal y azúcar en la presión de vapor (sube el punto de ebullición) — F3 | recomendado |
| 16 | Agua–etanol con coeficientes de actividad con fuente, o declarar que no se simula — F2 | recomendado |
| 17 | Conductancia de pared con película del líquido — F4 | recomendado |
| 18 | Presión de vapor del agua con IAPWS-IF97 en lugar de dos tramos de Antoine — §3 | recomendado |
| 19 | Inspector de depuración — P2 | recomendado |
| 20 | Pruebas de propiedades (fast-check), corridas de referencia y prueba de convergencia — P3 | recomendado |
| 21 | Rendimiento en la suite, con cel real nombrado y regla de cámara lenta — P6, R16, R17, R18 | recomendado |
| 22 | Documentación para quien hace piezas, generada de los módulos — P5 | recomendado |
| 23 | Eficiencia de flama continua con la distancia; masa mínima de «seco»; reparto proporcional en `ctx.mover`; bisección para el pH — R9, R10, R11, R12 | recomendado |
| 24 | Calibración: T3 tapado y destapado; 63.2 % con temperaturas medidas; margen de error recalculado — C7, C8, R20 | recomendado |
| 25 | Corregir las seis citas de §2 y cerrar los «verificar» ya resueltos (gas LP, fórmula de la resistencia) — D1 a D6 | recomendado |
| 26 | Revisión de unidades en depuración — P7 | opcional |
| 27 | Intervalos por incertidumbre de datos y calibración — P8 | opcional |
| 28 | uPlot para las gráficas, si pasa en `lienzo-seguro.js` — §3 | opcional |
| 29 | Decidir si la calibración es por producto o por escuela — R21 | opcional (decisión de Gato) |
| 30 | Rapier determinista, solo si el laboratorio libre llega a necesitar choques entre objetos sueltos — §3 | opcional |
| 31 | Renumerar los riesgos de §6 — C5 | opcional |

**Orden sugerido de trabajo:** los cambios 1 a 4 cambian la forma del núcleo y del térmico; conviene que el prototipo
de rendimiento de §11.3 se haga **ya con ellos** (implícito, entalpía, doble búfer, exponencial propia), porque son
los que deciden el costo por paso. Medir el diseño de la versión 2 mediría un motor que no se va a construir.
