# Datos de los instrumentos (`<id>.json`)

Un archivo por instrumento, todos con la **misma forma**, para que un solo kit los lea
(`docs/estandar-instrumentos.md`, §1–§10). Hoy, 21 piezas del carril C: balanza, probeta, mechero, vaso, matraz,
embudo, soporte, agitador, tiras-ph, gotero, termometro, calorimetro, capsula, tripie, pinzas, prensa-jeringas,
dinamometro, prisma, espectroscopio, multimetro y circuito; y, para las prácticas nuevas, calorimetro-lata, clavo-cobre y calentador-solar. Además: `sustancias.json` (lo que va dentro
de los recipientes) y `practicas/` (prácticas que usan varias piezas).
La investigación con fuentes de cada uno está en `plantilla/modelos/<id>/datos.json`.

| Clave | Qué trae | Estándar |
|---|---|---|
| `modelo` | rutas del `.glb` y la portada, nodo raíz, prefijo de los nodos, modelo real de referencia | §9 |
| `contenido` | solo recipientes: nodo del líquido, nodos de sólidos, tabla `nivel_por_volumen` y la gota | §5 |
| `sep` | solo donde aplica: contenidos y procesos del programa de la SEP con su página | — |
| `constantes` | solo donde aplica: valores fijos que usan las fórmulas (diámetros, índices, ángulos calculados), cada uno con su fuente | §9 |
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

`microscopio.json` es distinta: solo trae datos ópticos y mecánicos para Ollin (`optica`, `tornillos`), y `origen` dice de
dónde sale cada uno. Sus textos y pasos siguen en `microscopio-demo/demo.js`.

Convenciones:

- **Ejes y medidas en three.js**: metros, Y arriba, X a la derecha, Z hacia el usuario. Los pivotes son el origen
  de cada nodo en el `.glb`.
- **Condiciones** (`se_cumple`, `cuando`) y **fórmulas**: van en texto legible con los `id` de `variables` y
  `derivadas`. Todavía no son código: al armar el kit se decide si se vuelven expresiones evaluables.
- **Textos** para 1.° de secundaria, español de México, máximo 2 renglones en el cel.
- `"verificar": true` marca un valor de ejemplo o sin fuente abierta: no se publica sin confirmarlo.
- Tipos de material nuevos en los `.glb` (extras `cv_tipo`): `liquido` (probeta), `flama` (mechero), `luz` (haz y
  colores del prisma, filamento), `pantalla` (cartulina que recibe la luz) y `rejilla` (película del espectroscopio).
  `npr.js` todavía no los conoce y los pinta opacos.

## Condiciones que evalúa el kit

Todo `se_cumple` de `guia.pasos`, `cuidado.antes` y `cuidado.despues` está en la gramática de
`plantilla/interactivos/kit/condicion.js` (y, o, no, comparaciones, `entre a y b`, `(± t)`, `durante N s`) y solo
usa ids declarados. Lo comprueba `node plantilla/datos-instrumentos/revisar-condiciones.mjs <carpeta del kit> [ids]`.

| Clave nueva | Dónde | Qué es |
|---|---|---|
| `lo_cambia` | variable | qué control o acción de la página la mueve (las que no tienen control propio) |
| `la_calcula: "pagina"` | derivada | no tiene fórmula en la gramática: la pone la página |
| `id`, `titulo`, `opciones` | paso | `opciones`: valores que puede tomar `respuesta` en ese paso |
| `orden_guiame` | `guia` | ids de pasos de cuidado y de guía en el orden real de uso |
| `arranque_guia` | `guia` | estado con el que empieza Guíame |
| `etiqueta` | error | nombre corto para el resumen de la sesión |
| `{ texto, se_cumple }` | `retos[].condiciones` | condición de reto que el kit puede evaluar (las de solo texto las pone la página) |
| `resultado.recipiente` | balanza | el vidrio de reloj y su masa |

## Líquidos y sólidos (`sustancias.json`)

Los recipientes no cambian de modelo al cambiar de contenido. Cada uno trae un nodo `<id>_liquido` con su interior
completo; la página lo recorta con un plano horizontal a la altura del nivel (tabla `nivel_por_volumen`) y toma el
color, la opacidad, la turbidez y el pH de la sustancia elegida en `sustancias.json`. Los sólidos son nodos aparte que
se muestran, se escalan o se ocultan: `vaso_arena`, `vaso_sal`, `embudo_residuo`, `capsula_sal`.

## Prácticas (`practicas/<id>.json`)

Una práctica usa varias piezas. Su forma: `sep` (contenidos y procesos oficiales con página), `instrumentos`,
`sustancias`, `cantidades`, `estado` (variables compartidas entre piezas), `calculos`, `etapas` (cada paso con su
`instrumento` y su `se_cumple`), `errores` (propios o que remiten al de una pieza con `"ver": "<pieza>.<id>"`),
`resultado` (tabla), `prueba`, `niveles`, `seguridad`, `evidencia` y `fuentes`. Hoy: `separar-mezcla` y `medir-ph`.
