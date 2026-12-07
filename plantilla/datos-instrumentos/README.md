# Datos de los instrumentos (`<id>.json`)

Un archivo por instrumento, todos con la **misma forma**, para que un solo kit los lea
(`docs/estandar-instrumentos.md`, §1–§10). Hoy: `balanza.json`, `probeta.json`, `mechero.json` (carril C).
La investigación con fuentes de cada uno está en `plantilla/modelos/<id>/datos.json`.

| Clave | Qué trae | Estándar |
|---|---|---|
| `modelo` | rutas del `.glb` y la portada, nodo raíz, prefijo de los nodos, modelo real de referencia | §9 |
| `variables` | el estado del instrumento: lo que la mano cambia (`min`, `max`, `paso`, `inicial`; `encaja` si tiene muescas) | §2, §8 |
| `derivadas` | lo que se calcula del estado (lectura, ángulo del fiel, tipo de flama…), con su fórmula en texto | §2, §5 |
| `partes` | `nodo` del `.glb`, `nombre`, `para_que`, `como`, `error` (la ficha en 3 líneas); en orden de recorrido | §1 |
| `controles` | `nodo` que se agarra, `variable` que mueve, `gesto`, `alternativo` (botón, perilla o teclado), `sonido`, `vibra_ms` | §2, §8 |
| `movimientos` | por nodo: `tipo` (girar, deslizar, escalar), `eje_three`, `rango` con su fórmula, `topes`, `encajes` | §2 |
| `guia` | pasos de «Guíame»: `texto`, `apunta` (nodo), `se_cumple` (condición sobre variables), `pide_respuesta` | §3 |
| `cuidado` | `antes`, `despues` (pasos con `se_cumple`) y `seguridad` (avisos) | §4 |
| `errores` | `cuando`, `consecuencia` (lo que se ve), `sonido`, `se_corrige`; su `id` es lo que cuenta la evidencia | §2, §4, §10 |
| `resultado` | `lectura` (cómo se lee), `vistas` (dibujo y real), `muestras` (objetos con su valor real) y `lecturas_reales` | §5 |
| `prueba` | `preguntas` (`opciones`, `correcta` = índice desde 0, `porque`, `nivel`) y `retos` (`condiciones`, `tiempo_s`, `arranque`) | §6 |
| `niveles` | qué se ve en secundaria, prepa y examen | §7 |
| `evidencia` | qué se cuenta, sin datos personales | §10 |
| `fuentes` | de dónde salen los datos y lo que falta confirmar | §9 |

Convenciones:

- **Ejes y medidas en three.js**: metros, Y arriba, X a la derecha, Z hacia el usuario. Los pivotes son el origen
  de cada nodo en el `.glb`.
- **Condiciones** (`se_cumple`, `cuando`) y **fórmulas**: van en texto legible con los `id` de `variables` y
  `derivadas`. Todavía no son código: al armar el kit se decide si se vuelven expresiones evaluables.
- **Textos** para 1.° de secundaria, español de México, máximo 2 renglones en el cel.
- `"verificar": true` marca un valor de ejemplo o sin fuente abierta: no se publica sin confirmarlo.
- Tipos de material nuevos en los `.glb` (extras `cv_tipo`): `liquido` (probeta) y `flama` (mechero). `npr.js`
  todavía no los conoce y los pinta opacos.
