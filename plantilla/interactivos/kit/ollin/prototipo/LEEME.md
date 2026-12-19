# Ollin · prototipo de rendimiento

**Código de medición, no el motor.** Es el único código permitido antes de que Gato apruebe la versión 3 de
`docs/motor.md` (§11.3). Ninguna pieza lo carga. Cuando se construya el motor, esto se tira o se reescribe.

**Qué trae:** solo el núcleo y el integrador térmico, con los cambios 1 a 4 de `docs/revision-ollin.md`:

| Archivo | Qué |
|---|---|
| `nucleo.js` | libros de conservación (casillas y acumuladores en arreglos fijos, cola de asientos, suma compensada), paso como transacción con doble búfer, cuarentena con asiento explícito, tiempo entero, acciones con número de paso, freno dentro del paso, codificador del estado y huella |
| `termico.js` | entalpía como casilla conservada (la temperatura se deriva), Euler implícito sobre la red completa (Cholesky denso), meseta de ebullición, evaporación, radiación siempre encendida |
| `mates.js` | exponencial propia (transcripción de `e_exp.c` de FreeBSD/fdlibm) y huella |
| `mesas.js` | mesa (a) de la separación: 12 cuerpos, 20 contactos, 1 flama; mesa (b) laboratorio libre: 50 cuerpos, 100 contactos, 2 flamas. **Números de prueba**, no datos de ninguna pieza |
| `pruebas.js`, `criterio.js` | las pruebas y el criterio, iguales en node y en el navegador |
| `medir.mjs` | corre todo en node y, con `--navegadores`, en Chrome (CPU ×1 y ×6) y Firefox |
| `medir.html` | página en blanco con el botón «Medir», para abrirla en un cel |

**Cómo se corre** (con el semáforo de pruebas, lección 13):

```
node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --medida "ollin" "node plantilla/interactivos/kit/ollin/prototipo/medir.mjs --navegadores"
```

## Criterio pasa o no pasa (escrito antes de medir)

Los números viven en `criterio.js`. El tope de costo es el de `docs/motor.md` §11.3 y se juzga **con CPU ×6**.

| # | Medida | Pasa si | Si no pasa, se propone |
|---|---|---|---|
| 1 | µs por paso, mesa (a), percentil 95 de 200 bloques de 500 pasos, Chrome con CPU ×6 | ≤ 20 µs | partir la red en islas (grupos de cuerpos que se tocan) y resolver cada una; si no basta, térmico cada 2 pasos (Δt 100 ms) |
| 2 | Lo mismo, mesa (b) | ≤ 100 µs | islas; factorización rala; tope de objetos activos en el laboratorio libre |
| 3 | Bloque de 500 pasos más lento, mesa (a), CPU ×6 | promedia ≤ 40 µs por paso (el doble del tope) | buscar la reserva de memoria que quede dentro del paso |
| 4 | En node, paso por paso, 100 000 pasos | 0 pasos de más de 1 ms y 0 recolecciones de memoria | lo mismo |
| 5 | Auditoría de libros cada 20 pasos (invariantes «del cel») | ≤ 10 % del paso | auditar cada 2 s |
| 6 | Conservación de energía y de masa, mesa (a), 100 000 pasos con calentar, hervir, secar, verter y levantar; se revisa cada 1000 pasos | error relativo ≤ 1 × 10⁻⁹ en todas las revisiones | suma compensada donde falte; si el error crece con los pasos, hay un asiento que no pasa por el libro |
| 7 | Determinismo en un mismo motor: huella del estado tras 100 000 pasos con 1 paso por cuadro, con 200, con cuadros irregulares y tras guardar y cargar a medio camino | las cuatro idénticas, bit a bit | buscar qué depende del cuadro (acumulador, orden, freno) |
| 8 | Determinismo entre motores: la misma huella en node, Chrome y Firefox con la exponencial propia | idéntica | revisar qué operación no es + − × ÷ o raíz |
| 9 | Cuarentena: tres fallas provocadas en un cuerpo y un error lanzado por el módulo | no lanza a la página; se aísla solo el culpable; un aviso por falla; los vecinos siguen con valores finitos; energía y masa cuadran a 1 × 10⁻⁹ | corregir el aislamiento |
| 10 | Cuentas a mano: dos cuerpos (E1), lámina de cobre en un paso (R8), 10 g de agua hasta secar (§5.1 y §5.2), Newton (§5.5), mezcla (§5.7) | todas dentro de su tolerancia | el integrador está mal |

**Se anotan, sin criterio:** costo del doble búfer y de la suma compensada (entran al total del renglón 1); costo en
modo depuración; conservación sin suma compensada; si `Math.exp` da lo mismo que la exponencial propia y si da lo
mismo en node, Chrome y Firefox.

**Escala del error relativo:** el error absoluto del libro (J o kg) entre lo mayor de: lo guardado al inicio (suma de
valores absolutos) o lo que ha entrado desde los depósitos (flama, estante).

**Lo que este prototipo no mide:** un cel real (lección 4: es el dato que decide; se mide abriendo `medir.html` en el
cel de Gato) ni Safari. CPU ×6 en una PC no es un cel barato (R16).

## Resultados (15 dic)

PC de Gato (Ryzen 7 5700X), con el semáforo tomado. node 24.22 (V8 13.6), Chrome 159 sin ventana y Firefox 148.
Números completos: `resultados.json` (última medida) y `resultados-medida-1.json`. Tabla y lectura: `docs/motor.md` §11.3.

**Medida 1** (el código del commit del criterio, sin tocar):

| # | Medida | node | Chrome | Chrome ×6 | Firefox | ¿Pasa? |
|---|---|---|---|---|---|---|
| 1 | mesa (a), µs: mediana · p95 · peor bloque | 2.19 · 2.72 · 3.09 | 2.20 · 2.60 · 3.80 | 20.0 · 22.0 · 25.0 | 4 · 6 · 8 | **no** (22 > 20) |
| 2 | mesa (b), µs | 29.3 · 34.1 · 45.0 | 26.5 · 29.0 · 42.5 | 230 · 239 · 272 | 40 · 55 · 80 | **no** (239 > 100) |
| 3 | peor bloque, mesa (a) | 3.09 | 3.80 | 25.0 | 8 | sí |
| 4 | paso por paso en node | 0 pasos > 1 ms (peor 0.23 ms); 8 recolecciones | — | — | — | **a medias** |
| 5 | auditoría cada 20 pasos | 1.3 % | 0 % | 2.0 % | reloj de 1 ms: no se puede | sí |
| 6 | energía y masa, 100 000 pasos | 0 y 0 | 0 y 0 | 0 y 0 | 0 y 0 | sí |
| 7 | determinismo en el mismo motor | sí | sí | sí | sí | sí |
| 8 | huella entre motores | `28b32edbe1c94950` en los cuatro | | | | sí |
| 9 | cuarentena | 4 de 4 | 4 de 4 | 4 de 4 | 4 de 4 | sí |
| 10 | cuentas a mano | 5 de 5 | 5 de 5 | 5 de 5 | 5 de 5 | sí |

Anotado: doble búfer 0.06 µs (0.4 con ×6); suma compensada 0.24 µs (2.2 con ×6, 11 % del paso); sin compensar la
energía cierra a 6.3 × 10⁻¹⁴; `Math.exp` difiere de la propia en 1 punto de 200 001 en node y Firefox (x = 1) y en
19 367 en Chrome 159; con `Math.exp` la práctica termina en otra huella en Chrome (`431cf22c72b108d7`).

**Lo que se cambió después de la medida 1** (el remedio previsto para el renglón 4): se buscó la reserva de memoria.
No era ningún `new`: en V8, pasar o devolver un decimal a una función que no quedó integrada reserva memoria, sobre
todo antes de que el código se optimice. Ahora los asientos van por una cola en arreglos fijos (`colaCu`, `colaQ`,
`asentar()`), la exponencial lee y escribe en un arreglo (`expEn`) y la auditoría no devuelve decimales. La huella no
cambió ni un bit. Ya caliente, el mundo da 0 o 1 recolección en 100 000 pasos; el primer mundo de un proceso (código
aún sin optimizar) sigue dando decenas, todas cortas.

**Medida 2** (con esos cambios): mesa (a) con CPU ×6, 19.2 · 21.0 · 21.6 µs (**sigue sin pasar, por 5 %**); mesa (b), 222 · 234 · 277
(**no pasa**); node paso por paso: 1 recolección y paso más lento de 0.04 ms; sin suma compensada con ×6, p95 de 20.8
(en la medida 1 fue 19.0: quitarla no alcanza por sí sola). Todo lo demás, igual que en la medida 1, con la misma huella.

**Veredicto:** pasan 8 de 10 renglones. No pasan el 1 y el 2 (costo con CPU ×6); el 4 quedó en 1 recolección contra 0.
Propuestas en `docs/motor.md` §11.3: juzgar el tope en el cel real (a 22 µs se acelera ×135 en vez de ×150), islas
y solución aproximada de vueltas fijas para la mesa grande.

**No se midió:** cel real (abrir `medir.html` en el cel de Gato) ni Safari.

**Nota de honestidad sobre el criterio:** el renglón 3 decía «≤ 8 ms por bloque». Al probar que el script corría (con
la PC ocupada por otra suite, sin valor de medida) se vio que era imposible por aritmética: 500 pasos × 20 µs ya son
10 ms. Se cambió a «el doble del tope» **antes** de la medición formal. En esa misma corrida de cableado se vio
≈ 4 µs por paso en la PC: es decir, el renglón 1 puede quedar cerca del tope con CPU ×6. No se tocó ni el tope ni el
código por eso.
