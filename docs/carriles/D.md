# Carril D

Solo el carril D edita este archivo. Índice y reglas: [../carriles.md](../carriles.md).

- **Rama:** `motores/ollin-2` (desde `origin/main` en `54804bc`, sin seguirla)
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-d` (worktree del repo principal)
- **Archivos que posee (temporal, por este encargo):** `plantilla/interactivos/kit/ollin/`. Dueño de siempre: A.
  `npm run revisar:duenos` no pidió registrar nada (TODO BIEN): no se registró.
- **Encargo actual:** «D · ollin fuerzas y óptica» (21 dic 2026): módulos de fuerzas y de óptica para Ollin, con
  diseño, pruebas y página de prueba; revisión de Amatl (rama de E). Sin conectar piezas.
- **Estado:** terminado en la rama, **sin push** (se pide permiso a Gato). PR previsto: «D · ollin fuerzas y óptica ·
  24 dic 2026».

## Lo que se hizo

| Qué | Dónde |
|---|---|
| Módulo `mecanica` 1.0.0: balanza de tres brazos, dinamómetro, prensa de jeringas | `kit/ollin/mecanica.js`, `kit/ollin/datos/mecanica.json` |
| Módulo `optica` 1.0.0: microscopio y estereoscopio | `kit/ollin/optica.js`, `kit/ollin/datos/optica.json` |
| Diseño corto con fórmulas, fuentes, cuentas a mano y «Decisiones que tomé» | [../ollin-fuerzas.md](../ollin-fuerzas.md), [../ollin-optica.md](../ollin-optica.md) |
| Pruebas en node contra casos calculados aparte | `kit-instrumentos/fuentes/probar-ollin-fuerzas.mjs`, `probar-ollin-optica.mjs` |
| Páginas de prueba con controles a la vista y su suite en Chrome | `interactivos/ollin/fuerzas.html`, `optica.html`; `probar-ollin-paginas-d.mjs` |
| Cómo se conectarán las cinco piezas (no se conectó ninguna) | [../ollin-piezas.md](../ollin-piezas.md), sección «Fuerzas y óptica» |
| Corrección de motor.md §8.5 con fecha (el microscopio sí pasa a Ollin) | [../motor.md](../motor.md) |
| Fila nueva del registro de cambios | [../ollin-cambios.md](../ollin-cambios.md) |
| Revisión de Amatl | [../revision-amatl-por-D.md](../revision-amatl-por-D.md) |

**Lo que no cambió:** `nucleo.js`, `termico.js`, la API 1.0 y la huella del térmico (`25d8ee2e2cbb0857`).

## Archivos de otros dueños que toqué (avisos)

- **`kit/ollin/datos/calibracion.json` (A):** sección nueva `mecanica` y tres notas. Todo de prueba, «calibrar». La
  versión de la calibración no se movió. Como mechero, separación y termómetro empaquetan ese archivo, `npm run armar`
  regeneró sus tres `armado/`: van en el commit. Su comportamiento no cambia (el térmico no lee esa sección).
- **`kit-instrumentos/fuentes/suites-cambiadas.mjs` (A):** una constante `OLLIN_D` con las tres suites nuevas, que se
  suman cuando cambia algo de Ollin y en `--todas`.
- **`interactivos/ollin/ollin.css` (A):** reglas nuevas al final para los controles de las dos páginas; no se cambió
  ninguna de las que había.
- **`docs/motor.md` (A):** cuatro lugares que decían que el microscopio y el estereoscopio «se quedan como están»,
  corregidos con fecha (lo pidió el coordinador).
- **`docs/carriles.md`:** fila del carril D (se abre el carril).

## Revisiones corridas (21 dic 2026)

`probar-ollin.mjs`, `probar-ollin-fuerzas.mjs`, `probar-ollin-optica.mjs`: TODO BIEN. `probar-ollin-paginas-d.mjs` (con
turno, 0.5 min): TODO BIEN a 360, 390 y 412 px. `npm run armar:revisar`, `revisar:duenos`, `revisar:sonido`,
`revisar:ajustes`, `tipos` y `lint`: en verde.

**No se corrió:** `probar-ollin-pagina.mjs` (la página del térmico; su código no cambió, pero comparte `ollin.css`),
`probar-referencias-calor.mjs`, ni las suites de mechero, separación y termómetro tras regenerar sus armados. Nada en
cel real ni en Firefox o Safari (lección 4).

## Pedidos

- **A A (dueño del motor):**
  1. Revisar y adoptar los dos módulos, y decir si la calibración de mecánica se queda en `calibracion.json`.
  2. Correr `probar-ollin-pagina.mjs` y las suites de mechero, separación y termómetro antes de fusionar (por
     `ollin.css` y los armados).
  3. Actualizar en `motor.md` la tabla de §2 (dice que `mecanica.js` y `optica.js` vendrán «después») y §8.2: el calor
     del freno no entra al libro de energía y no hay Verlet (la solución del oscilador es exacta).
  4. `fluidos.js`: cuando nazca, la prensa se muda allá (las acciones no cambian de nombre) y gana ρ g h.
- **A C (dueño de las piezas y sus fichas):**
  1. Aperturas y distancias de trabajo de los objetivos reales del microscopio y del estereoscopio en sus fichas:
     hoy no están y el módulo no arma sin ellas.
  2. Medir MEC1 y MEC2 (motor.md §10): resorte y freno del dinamómetro; sensibilidad, periodo y freno de la balanza;
     brazo del platillo.
  3. Conectar las cinco piezas cuando A lo apruebe; el cómo está en `ollin-piezas.md`.
- **A E:** los hallazgos de `revision-amatl-por-D.md`; el 1 (comparación tardía) afecta a cualquier pieza con Ollin.
  Quien fusione segundo corre `npm run armar` después de traer `main`.
- **A Gato:** las fuentes que no abrieron (error 500 de MicroscopyU el 21 dic) dejaron en «verificar» la regla del
  iris al 70–80 %, el aceite del condensador y el 100× sin aceite. Lista completa en `ollin-optica.md` §2.
