# Revisión de Ollin 2 (rama de D) hecha por E · 21 dic 2026

**Qué se revisó.** El commit `1b1fe567` de `motores/ollin-2`: `mecanica.js`, `optica.js`, sus datos, la sección
«mecanica» de `calibracion.json`, las dos páginas de prueba, las dos suites de node y los documentos.

**Cómo.** **Solo leí** (`git show`), sin correr nada: la PC estaba ocupada (`pc-ocupada.txt`). Los tiempos de abajo son
cuentas a mano con la calibración de D, no mediciones. No abrí las fuentes citadas (OpenStax, MicroscopyU, NIST): que
cada número venga de donde dice queda sin comprobar por mí. No leí a fondo `probar-ollin-paginas-d.mjs`, `ollin.css` ni
los armados.

Gravedad: **A** puede atorar al alumno o enseñar algo falso · **M** se nota · **B** limpieza. No hallé errores en las
fórmulas.

## Lo que está bien (no cambiar)

- La matriz de transición: la serie, los cuadrados sucesivos y el uso en `paso()` son correctos, y la suite la compara
  con la solución de libro, sin freno, con freno y en el caso crítico.
- Los números esperados están escritos aparte, no salen del código que se prueba.
- Ningún dato con valor por omisión: si falta uno, la mesa no se arma y el error lo nombra.
- Lo que no tiene fuente está marcado «verificar» o «calibrar», y los límites dicen cuándo dejan de valer.
- La resolución no da un salto cuando el condensador iguala al objetivo, y el aceite solo cuenta con objetivo de inmersión.
- Ni el núcleo ni el térmico conocen a los módulos nuevos.

## Hallazgos

| # | Gravedad | Qué | Dónde | Cómo lo sé | Propuesta |
|---|---|---|---|---|---|
| 1 | **A** | **«En cero» es más exigente que la pieza y puede no alcanzarse.** El módulo pide 0.03 g; `balanza.json` pide 0.05 g. Los botones − / + de la pesa de 10 g, que son el control alternativo, avanzan de 0.1 g: desde una décima exacta la mejor posición puede quedar hasta a 0.05 g, así que cerca de 4 de cada 10 masas nunca darían «en cero» y Guíame no avanzaría. La moneda de $5 (7.07 g) con 7.1 g queda justo en 0.03, en el filo del redondeo | `calibracion.json` `en_cero_g`; `mecanica.js` `en_cero`; `balanza.json` línea 305; `balanza.js` `pasoPesa` | leído y con cuentas; no lo ejecuté | usar el 0.05 g de la ficha (con un poco de holgura para el redondeo) y probar todas las muestras de la pieza con pasos de 0.1 g. La moneda de $10 sigue leyéndose 10.3 g |
| 2 | **M** | **Girar el revólver mueve la platina sola.** Si está más arriba de lo que admite el objetivo nuevo, `acomodar` la baja de golpe: de 4× a 40× puede brincar de 23 000 a 20 600 µm. En uno real el objetivo pega de lado y el revólver no entra; la platina no se mueve. Además el tornillo de la página se queda en 23 000 y sus primeras vueltas hacia abajo no hacen nada | `optica.js` `acomodar`; `optica-prueba.js` `mano` | leído; la suite lo da por bueno («también choca») | que el cambio de objetivo no entre (se queda el anterior) y salga el evento. Si se prefiere así, declararlo en `limites` y decir en `ollin-piezas.md` que la pieza ponga su tornillo en `platina_um` después de cada choque |
| 3 | **M** | **Con carga, los instrumentos tardan mucho en quedarse quietos.** El freno se calibró con poca carga. Balanza con 610 g: γ = 0.00275 ÷ (2 × 0.002225) = 0.62 s⁻¹; bajar de 1.3° a 0.013° toma ≈ 7.5 s, más 1 s de «quieto» (la ficha dice ≈ 2 s). Dinamómetro con 300 g: γ = 0.6 ÷ (2 × 0.31) = 0.97 s⁻¹, ≈ 6 s más 1. El alumno espera sin saber por qué | `calibracion.json` `freno_N_m_s`, `freno_kg_s` | cuentas a mano | decidirlo al calibrar (MEC1 y MEC2) midiendo **también con carga alta**; agregar a la suite un tope de tiempo con 300 g y 600 g |
| 4 | **M** | **La calibración de mecánica viaja en las piezas de calor.** Mechero, separación y termómetro empaquetan `calibracion.json` completo, con las notas, y no usan esa sección: por eso cambiaron sus tres `armado/` | `calibracion.json` | leído; no medí los KB | pasarla a `datos/calibracion-mecanica.json`. De paso la rama ya no toca tres armados ajenos |
| 5 | **B** | **El documento promete algo que la cuenta no da.** «¿Por qué con más aumento veo menos campo y más oscuro?»: con las aperturas de la tabla, 4×/0.10 y 10×/0.25 dan la misma luz (6.25). Se oscurece de 10× a 40× | `ollin-optica.md` §1 | cuenta: (0.10 ÷ 4)² = (0.25 ÷ 10)² | decir «de 10× a 40×» y explicar que manda apertura ÷ aumento |
| 6 | **B** | **El aceite cuenta aunque no toque el objetivo.** Con `aceite: true` y la platina 19 mm abajo, el 100× ya reporta `medio: "aceite"` y apertura 1.25, porque `gota_um` solo se usa para manchar | `optica.js` `vista` | leído | `inmerso` solo si la distancia libre es menor que `gota_um`. Fuera de foco casi no se nota |
| 7 | **B** | **El error de «se declara antes del primer paso» sale cuando no toca.** Los datos fijos se comparan por referencia: declarar dos veces la misma ficha con objetos nuevos truena. También truena completar la ficha en una segunda llamada antes del primer paso, porque solo se guarda la primera | `optica.js` y `mecanica.js`, `preparar` y `definir` | leído | que el mensaje diga «se declara completo en la primera llamada» |
| 8 | **B** | **`M.estado()` recalcula toda la vista óptica 8 veces**, una por nombre plano | `optica.js` `planos` | leído; no medí el costo | nada por ahora. Si se nota en un cel lento, una sola vista por paso |

## Lo que falta probar

- Que se pueda dejar «en cero» cada muestra de la balanza moviendo las pesas con los pasos reales de la pieza (hallazgo 1).
- Tiempo hasta «quieto» con carga alta (hallazgo 3).
- Las suites de mechero, separación y termómetro después de rehacer sus armados: D avisa que no las corrió.
- Cel real, Safari y Firefox: tampoco se han probado, y D lo dice.

## Para la fusión

- `suites-cambiadas.mjs` y los `armado/` los tocamos los dos. Quien fusione segundo trae `main` y corre `npm run armar`;
  no se resuelven los armados a mano.
- Amatl y Ollin no se llaman entre sí. Lo único en común es que Tlamatini puede comparar contra `M.estado()`
  ([amatl-tlamatini.md](amatl-tlamatini.md) §4).
