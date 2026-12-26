# Sonidos calculados de la probeta: qué cambia en archivos de D y de E

Lista de A, 26 dic 2026. **Nada de esto está hecho.** El trabajo empieza el 4 de enero.
**E:** de acuerdo con sus diez cambios, con ajustes ya puestos aquí. **D:** de acuerdo, con las condiciones de abajo.
Los números de línea son de `piezas/probeta-mide` (40904d29), que es la probeta que ya vierte agua, y no de ronda-4. Se van a mover: hay que buscar cada línea por su texto.

Gato eligió los seis sonidos calculados: piedra al agua, piedra contra vidrio, liga, gota, verter y botón. Solo cambia la probeta.

## Para D: el puente del molde

| Archivo | Cambio | Por qué |
|---|---|---|
| `kit/pieza/caquiztli.js:19` | Al sonar un momento, agregar lo que la pieza declare de ese objeto: `S.suena(m.datos.suena, { ...deObjeto(m.donde), fuerza })` | Hoy el motor no sabe si cayó la piedra o el tornillo |
| El mismo, donde lee `P.datos.sonidos` | Leer un campo nuevo y opcional, `objetos`: `{ "t1": { "objeto": "piedra", "lleno_mL": "nivel_t1" } }`. `lleno_mL` es el nombre de una lectura; se pasa su valor | La nota del vidrio cambia con el agua que tiene |

La pieza que no ponga `objetos` suena igual que hoy. El único otro que usa el puente es `dinamometro-molde`.

**Condiciones de D** (lo pone A en una rama desde ronda-4; D lo revisa y lo une):
1. Sin `sonidos.objetos`, `S.suena` recibe exactamente lo mismo que hoy.
2. La fuerza del momento va al final, para que un dato del objeto no la pise.
3. `revisar()` avisa si `lleno_mL` nombra una lectura que no existe, o si `objetos` nombra algo que no está en la pieza.
4. En ese commit van solo ese archivo, su línea en `docs/molde.md` y los armados.
5. Pasan `probar-practica` y `probar-dinamometro-molde` a 360.

## Para E: la probeta

| # | Archivo | Cambio | Por qué |
|---|---|---|---|
| 1 | `probeta-modelo.json`, `sonidos.muesca` | `liga.brinca` → `liga.raya` en las dos ligas | Pasar una raya es un roce. `liga.brinca` se queda para «Tu liga se queda ahí» (`mano.js:35`) |
| 2 | `probeta-modelo.json`, `momentos` | Nuevo: `"liga_puesta": { "suena": "liga.encaja", "vibra": 8 }` | Hoy soltar la liga no suena |
| 3 | `practica.js:69`, `marcar(valor, fuerza)` | Antes de `sigue()`: `P.momento({ que: "liga_puesta", donde: a.v.marca.slice(5), fuerza })` | Un solo lugar sirve para el dedo y el teclado. Va `t1`, no `liga_t1`: `dibujo.js` busca el objeto por ese nombre |
| 4 | `mano.js:66` y `:68` | Pasar la fuerza a `marcar`: con el dedo, qué tan rápido venía al soltar (0 a 1); con mínimo de 0.25 para que nunca quede muda; con un toque o Enter, 0.6 | Sin eso, la liga suena siempre igual de fuerte |
| 5 | `practica.js:62` y `:63` | Al hacer clic, `boton.entra` en `#sigue` y `boton.toca` en `#sigue2` | Hoy no suenan. Va al empezar el clic, antes de revisar si ya son 37 mL: si sonara solo al avanzar, diría quién acertó. No va en `sigue()`, que también corre solo |
| 6 | `practica.js:44` | Las respuestas suenan `boton.toca` con la misma fuerza, sean correctas o no | Hoy la correcta suena `ojos.encajan` y la otra `vidrio.toca`: el sonido dice cuál acertó. Gato pidió que no haya sonido de premio ni de error |
| 7 | `dibujo.js:73` | La fuerza de `gota_cae` sale del tamaño y la rapidez de la gota: `Math.min(1, g.r / 0.13) * Math.min(1, -g.vy / 60)` | Hoy siempre es 0.12, así que todas suenan igual de fuerte |
| 8 | `dibujo.js:66` | Para `gota_cae`, la ola se queda con 0.12 fijo | Si no, el cambio 7 también haría más grande la ola, y lo que se ve no debe cambiar |
| 9 | `vierte.js:92` | Tercer dato: `{ aire: () => RECIPIENTE.boca_cm - nivel() }` | La nota sube conforme se llena. El caudal ya va bien. `RECIPIENTE` está en `dibujo.js:10` y hay que exportarlo |
| 10 | `probeta-modelo.json`, `sonidos.objetos` | `t1` piedra y `t2` acero, con su `lleno_mL`. `t5` (donde se vierte y cae el gotero) solo lleva `lleno_mL`. `t6`, la llave, es latón. `t3` y `t4`, el mismo material y **sin** `lleno_mL`; `t7` y `t8`, igual | En «¿Cuál es de oro?» y en las monedas el agua no empieza o no acaba a la misma altura. Con `lleno_mL`, una sonaría distinta de la otra |

**No cambian:** `ojos.encajan` al poner el ojo a la altura del agua (suena igual haya 37 o no), `hilos.js` (el choque ya trae su fuerza), los textos, los pasos ni lo que se ve.

## Lo que pone A

`kit/caquiztli.js`, `kit/sonido.js` y lo calculado. También los eventos nuevos en `kit/sonidos/eventos.js`: `liga.raya`, `liga.encaja`, `boton.toca` y `boton.entra`. `S.suena`, `S.mueve` y `S.seguir` se llaman igual que hoy.

## En qué orden

1. `piezas/probeta-mide` entra a ronda-4. Los cambios van encima, no en paralelo.
2. A sube el motor y declara los eventos nuevos. Si la pieza los pide antes, el motor avisa que no existen.
3. A pone el puente en su propio commit; D lo revisa y lo une.
4. A pone los diez cambios de la probeta en una rama suya, encima de ronda-4. E los revisa antes de que D los una (acordado con E).

`diseno/muestra` (F) también cambia `dibujo.js`, `figuras.js` y `probeta-modelo.json`. Conviene que entre antes del paso 4.

## Por confirmar

- Gato oyó la piedra. **No ha oído** el tornillo, la llave, las monedas ni las dos piezas de «¿Cuál es de oro?». Irán en la página para su celular.
- Los números de los cambios 4 y 7 son propuesta: se ajustan midiendo, con al menos 8 dB entre suave y fuerte en liga y gota.
