# «¿Por qué?» de Tlamatini (23 dic 2026)

Cuando un paso o un error **ya ocurrió**, sale un botón con su pregunta. El alumno lo toca y abre tres escalones, de uno en uno:
qué pasó, por qué y la regla. **Ninguna pieza está conectada.**

- Componente: `kit/por-que.js` y `kit/por-que.css`. Textos: solo en `contenido/por-que/<pieza>.json`; el código no los copia.
- Página de prueba: `plantilla/interactivos/por-que/` (`?pieza=mechero` elige la pieza).
- Suite: `probar-por-que.mjs`.

## Cómo se comporta

- Un solo botón a la vez; lo más nuevo reemplaza a lo anterior. Mientras se lee, o con un dedo en la pantalla, lo nuevo espera.
- Se cierra con el mismo botón o con Escape. En el cel, la tarjeta de Guíame se quita al leer y regresa al cerrar.
- A 360 px, con esa tarjeta abierta, el botón dice solo «¿Por qué?» para no tapar el instrumento; la pregunta sale al abrirlo.
- Va dentro de `.zona-conocer`, que las cinco piezas ya tienen y la cámara del kit ya toma en cuenta al encuadrar.
- En el cel, mechero y separación tienen otra fila sobre los botones («Prepárate», «Controles alternativos», la lectura de los
  brazos). Al abrir el panel esa fila se quita y regresa al cerrar; con «Prepárate» o «Controles alternativos» desplegado, el
  botón espera. El renglón de ayuda (`#pista`) se quita mientras el botón está a la vista.
- **Excepción, seguridad:** `huele_a_gas` sale abierto, con la instrucción completa, y se anuncia como alerta sin mover el foco.
  La lista `SEGURIDAD` está en el componente, para que nadie la olvide al conectar.
- Si el JSON no se puede leer, no sale nada y la práctica sigue.

## Conectar una pieza, en tres pasos

1. **Estilo y botón.** En `index.html`: `<link rel="stylesheet" href="../kit/por-que.css">`. En el código de la pieza:

   ```js
   import { crearPorQue } from "../kit/por-que.js";
   const PQ = crearPorQue({ pieza: "balanza" });        // el nombre del archivo en contenido/por-que/
   ```

2. **Avisarle lo que pasa.** En `crearGuiame`: `alCambiarPaso: (n) => PQ.guia(pasos, n)`, con la misma lista de pasos. Donde la
   pieza cuenta cada error (`alEntrar` de `vigilarErrores` o junto a `sesion.error(id)`): `PQ.ocurrio("error", id)`. Al
   reiniciar la práctica: `PQ.limpiar()`.
3. **Armar y probar.** `npm run armar`, la suite de la pieza y `probar-por-que.mjs`. En esa suite se quita la pieza de «ninguna está
   conectada», y el servidor de la suite de la pieza debe servir también `contenido/`. La copia para USB debe llevar esa carpeta.

**Fuera de `.zona-conocer`** (una unidad con pasos propios): `crearPorQue({ pieza, en })`; el detalle está en la receta, §4.

## «sale» que la pieza todavía no avisa

| Texto | Pide | Qué hay hoy |
|---|---|---|
| Microscopio, `al_reves` (5) | pregunta «mover la laminilla a la derecha» | Ningún evento. Falta `PQ.ocurrio("pregunta", "mover la laminilla a la derecha")` al soltarla |
| Microscopio, `aceite_100x` (6) | aviso «100× sin aceite» | El aviso sale en pantalla (`encajarRevolver`), pero sin id. Falta `PQ.ocurrio("aviso", "100× sin aceite")` ahí |

Los otros 39 existen. `restar` (balanza) solo ocurre en la práctica de la sal; `t_mover` y `t_inclinar` (mechero), en la del tubo.

## Antes de conectar: 13 textos que saldrían cuando no toca

El paso o el error existe, pero al ocurrir **no pasó** lo que cuenta «Qué pasó». El texto está bien: se cambia solo `sale`.

| Texto | Problema | `sale` propuesto |
|---|---|---|
| 1 `empezar_4x` | en «Objetivo 4×» todavía no ha encontrado nada | paso `Enfoca` |
| 23 `cerillo_primero` | quien hace bien el paso `gas` leería que prendió de golpe | solo error `gas_antes` |
| 25 `aire_cerrado` | en `aire` aún no hay flama | paso `gas` |
| 26 `amarilla_o_azul` | en `azul` no hubo hollín | solo error `calentar_con_amarilla` |
| 27 `punta_del_cono` | en `caliente` no estuvo dentro del cono | solo error `dentro_del_cono` |
| 31 `mover_el_tubo` | quien lo movió leería que lo dejó quieto | solo error `tubo_quieto` |
| 32 `boca_a_la_pared` | quien lo inclinó bien leería que apuntó a alguien | solo error `boca_hacia_alguien` |
| 36 `agitador_de_guia` | en `guia` no salpicó | solo error `salpicar` |
| 37 `no_llenar_el_papel` | en `verter` no rebasó | solo error `rebasar_el_papel` |
| 39 `se_va_el_agua` | en `hervir` aún queda líquido | paso `secar` |
| 40 `la_sal_brinca` | en `bajar` no brincó | solo error `flama_alta_al_final` |
| 33 `la_sal_no_desaparece` | en `no_disolvio` la sal **sí** se ve | solo paso `agitar` |
| 20 `pesar_por_diferencia` | en `directo_al_platillo` no pesó el vidrio ni restó | solo paso `restar` |

No se cambió aquí: `contenido/por-que` espera los cambios de Gato.
