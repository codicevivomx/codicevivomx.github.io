# Motores 1.0 · estado real

*De D, 24 dic 2026 (cierre de motores). La tabla de piezas no se escribe a mano: sale de `npm run revisar:motores`.*

Un motor está **listo** cuando cumple las seis: (1) tiene versión; (2) su forma de uso no cambia sin avisar; (3) cabe en una
receta de una página; (4) trae un ejemplo que funciona; (5) trae una prueba; (6) una pieza lo conecta declarando datos, sin
copiar código. La receta de los seis es `docs/receta-conectar-pieza.md` (de A). Una pieza nueva nace conectada con
`npm run pieza:nueva -- <id>`.

| Motor | Qué resuelve | Dueño | Puerta | Estado |
|---|---|---|---|---|
| Ollin | lo que pasa (física, química, óptica) | A (núcleo y térmico), D (mecánica, óptica, materia) | `kit/ollin/nucleo.js` → `crearMundo` | **listo**, salvo materia |
| Maitl | agarrar objetos y sentir controles | A | `kit/maitl.js` → `crearMano` · `kit/maitl-controles.js` → `crearControles` | falta la versión |
| Tlahcuilo | cargar y dibujar el modelo en tres niveles | A | `kit/tlahcuilo.js` → `crearTlahcuilo` | faltan versión y ejemplo propio |
| Caquiztli | sonido | A | `kit/caquiztli.js` → `crearSonido` | falta la versión |
| Tlamatini | misterio y predicciones en el Guíame | E | `kit/guiame.js` → `crearTlamatini` | faltan versión y una pieza real |
| Amatl | cuaderno del alumno y colección | E | `kit/cuaderno.js` → `crearCuaderno` | faltan versión y una pieza real |

## Las seis condiciones, motor por motor

| Motor | 1 · versión | 2 · avisa los cambios | 3 · receta | 4 · ejemplo que funciona | 5 · prueba | 6 · se conecta con datos |
|---|---|---|---|---|---|---|
| Ollin | sí: API 1.0, núcleo 1.0.0, interfaz 1; térmico 1.4.0, mecánica 1.1.1, óptica 1.1.0, **materia 0.1.0 (prototipo)**. `M.version` las da todas | sí: `docs/ollin-cambios.md` y huella de regresión | sí (§2 de la receta; detalle en `docs/motor.md` §16) | `ollin/` (cinco páginas de prueba) | `probar-ollin`, `-fuerzas`, `-optica`, `-materia`, `-pagina`, `-paginas-d`, `probar-referencias-calor` | a medias: la mesa se declara con llamadas (`M.flama`, `M.optico`), no con un archivo de la pieza |
| Maitl | **no** (solo el formato de `tacto.json` dice `version: 1`) | **no hay registro de cambios** | sí (§1) | `maitl/` | `probar-maitl`, `-nucleo`, `-gestos`, `-intencion`, `-controles` | sí en controles (`tacto.json`); la mano pide la lista de objetos en código |
| Tlahcuilo | **no** | **no** (los cambios van en `docs/pr-tlahcuilo*.md`) | sí (§3) | **no hay página propia**: el ejemplo es el microscopio | `probar-tlahcuilo`, `probar-cambio-nivel`, `revisar:niveles`, `revisar:manifiesto` | sí: `niveles.json`; lo demás son avisos (`alArmar`, `alCambiar`) |
| Caquiztli | **no** | **no** | sí (§5) | `sala-sonidos/` | `probar-sonido`, `revisar:sonido` | sí, pero en un archivo común (`kit/sonidos/eventos.js`), no en la carpeta de la pieza |
| Tlamatini | **no** | **no** | sí (§4) | `amatl/` | `probar-amatl` | sí: `"tlamatini"` en el .json de la pieza |
| Amatl | **no** | **no** | sí (§6) | `amatl/` | `probar-amatl` | a medias: `coleccion` va en la llamada, no en un archivo |

## Uso real (24 dic, `npm run revisar:motores` sobre `integracion/ronda-3`)

15 piezas. Con los seis motores: **0**. Con tres o más: 2 (mechero: Ollin, Tlahcuilo, Caquiztli · microscopio: Maitl, Tlahcuilo,
Caquiztli). Sin ninguno: 4 (las dos prensas, la célula vegetal y la unidad).

| Motor | Piezas que lo tienen conectado |
|---|---|
| Caquiztli | 11 |
| Ollin | 3 (balanza, mechero, termómetro) |
| Tlahcuilo | 3 (mechero, microscopio, separación) |
| Maitl | 1 (microscopio, solo controles) |
| Tlamatini | 0 (solo la página de ejemplo) |
| Amatl | 0 (solo la página de ejemplo) |

Ojo: mechero, balanza y separación mueven la mano con `manos/manos.js`, que **no es Maitl**. Separación no usa Ollin: lleva su
propia cuenta de líquidos (`docs/ollin-materia.md` dice cómo pasarla a la cuenta única).

## Lo que falta para 1.0

- **A · Maitl, Tlahcuilo y Caquiztli:** una constante `VERSION` en la puerta de cada uno y un registro de cambios como el de
  Ollin (una fila por cambio que mueva la forma de uso). Tlahcuilo: una página de ejemplo propia y mínima (la pieza de
  `pieza:nueva` puede servir de ejemplo si A la da por buena).
- **E · Tlamatini y Amatl:** `VERSION` y registro de cambios; `coleccion` leída de un archivo de la pieza; una pieza real que
  los use (hoy ninguna).
- **D · Ollin:** materia sigue en 0.1.0 y sin fusionar a main; la mesa todavía se declara con llamadas.
- **Todos:** nadie tiene los seis conectados. La primera será el microscopio (plan en la receta de A, «Estado»).

- **Plantilla:** `npm run pieza:nueva -- <id>` ya genera una pieza con los seis conectados (6 de 6 en `revisar:motores`), comprobada
  en una carpeta temporal; es el ejemplo de «conectar declarando datos».

Pedidos anotados en `docs/carriles/A.md` y `docs/carriles/E.md` (24 dic).

## «No aplica» (23 dic, pedido de B)

Un motor que una pieza no necesita no cuenta como «falta» si la pieza lo declara con su razón en `<pieza>/motores.json`:

```json
{ "no_aplica": { "Ollin": "Es una página de lectura: nada cae ni se calienta." } }
```

`npm run revisar:motores` lo muestra como «no aplica», lista la razón y cuenta «conectados de los que le aplican». Sin razón sigue
siendo «falta». La razón la escribe el dueño de la pieza.
