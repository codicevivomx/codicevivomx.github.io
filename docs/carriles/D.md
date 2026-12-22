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

**22 dic 2026, tras el push de `1b1fe567` y con los cambios de fuentes y recuadros de prueba** (todo lo de Chrome por
`turno.mjs`, carril D): `armar` y `armar:revisar` al día (ningún armado cambió), `tipos`, `lint` y las tres suites de node en
verde. `probar-ollin-paginas-d.mjs` TODO BIEN (comprueba los recuadros «de prueba» a la vista: 3 en fuerzas, 1 en óptica).
`probar-ollin-pagina.mjs` TODO BIEN, huella en Chrome `25d8ee2e2cbb0857` (igual que en node).
`probar-referencias-calor.mjs` TODO BIEN (43 bien, 0 mal, 20 pendientes). Termómetro: 97 ok, 0 fallas.

**Mechero y separación: fallas inestables, no una corrida completa en verde.**

| Corrida | Mechero | Separación |
|---|---|---|
| 1 · suite completa (puertos 8003 y 8023, libres) | 342 ok, 8 fallas (39.3 min) | 102 ok, 12 fallas (30.8 min) |
| 2 · solo los grupos que fallaron (puerto 8054) | 126 ok, 0 fallas (`guia`, `manos`, `sonda`, `guia2`) | 70 ok, 2 fallas (`guia`, `errores`, `realismo`): otras, el paso de esperar «enfriar» a 412 px traía flecha |
| 3 · `SOLO=guia ANCHO=412` | — | 10 ok, 0 fallas |

Cada revisión que falló pasó en una corrida posterior sin cambiar código, y las fallas de la 1 y la 2 de separación no
son las mismas: son de tiempo (en la 1 la mano dio 17–21 cuadros por segundo). Lo único que esta rama cambia en esas
piezas es la sección de datos `mecanica` dentro del `calibracion.json` que empaqueta su armado. **No comprobado:** que
fallen igual en `main` (no se corrió la base). Las dos suites completas rebasan los 30 min de tanda: conviene partirlas
con `SOLO`.

**No se corrió:** nada en cel real ni en Firefox o Safari (lección 4). Ninguna medida de rendimiento de estas corridas
vale como medida.

## Pedidos

- **A A (dueño del motor):**
  1. Revisar y adoptar los dos módulos, y decir si la calibración de mecánica se queda en `calibracion.json`.
  2. Mechero y separación dieron fallas inestables (tabla de arriba): decidir si se corren contra `main` antes de
     fusionar. El resto ya corrió en verde.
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
- **A Gato:** de los tres «verificar» de óptica (iris, aceite del condensador, 100× sin aceite), el del condensador
  quedó resuelto y los otros dos en parte, con Evident/Olympus, Leica y el primer de Florida State
  (`ollin-optica.md` §2). Sigue sin fuente el «70–80 %» del iris: lo abierto dice «≈ 70 %» en un ejemplo y «60 a 90 %
  del disco de luz». No se le presenta al alumno como dato.
