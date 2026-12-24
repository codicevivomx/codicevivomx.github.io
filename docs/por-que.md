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
- **Excepción, seguridad:** `huele_a_gas` sale abierto, con la instrucción completa (aprobada el 23 dic; el mechero debe usar esas mismas palabras), y se anuncia como alerta sin mover el foco.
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
   reiniciar la práctica: `PQ.limpiar()`. Si algún texto tiene `casos`, pasa también el estado: `crearPorQue({ pieza, estado: () => estado() })`.
3. **Armar y probar.** `npm run armar`, la suite de la pieza y `probar-por-que.mjs`. En esa suite se quita la pieza de «ninguna está
   conectada», y el servidor de la suite de la pieza debe servir también `contenido/`. La copia para USB debe llevar esa carpeta.

**Fuera de `.zona-conocer`** (una unidad con pasos propios): `crearPorQue({ pieza, en })`; el detalle está en la receta, §4.

**Un texto que depende de lo que pasó** (`casos`, desde el 23 dic): `"casos": [{ "si": "<condición>", "que_paso": "…", "por_que": "…" }]`. Sale el
primero que se cumple con el `estado` de la pieza; sin `estado`, el texto general. Lo usa `cuanto_recuperaste` (separación): no dice «un poco
menos» si recuperó casi toda la sal.

## «sale» que la pieza todavía no avisa

| Texto | Pide | Qué hay hoy |
|---|---|---|
| Microscopio, `al_reves` (5) | pregunta «mover la laminilla a la derecha» | Ningún evento. Falta `PQ.ocurrio("pregunta", "mover la laminilla a la derecha")` al soltarla |
| Microscopio, `aceite_100x` (6) | aviso «100× sin aceite» | El aviso sale en pantalla (`encajarRevolver`), pero sin id. Falta `PQ.ocurrio("aviso", "100× sin aceite")` ahí |

Los otros 39 existen. `restar` (balanza) solo ocurre en la práctica de la sal; `t_mover` y `t_inclinar` (mechero), en la del tubo.

## Cuándo sale cada texto

**Regla: quien hace bien un paso nunca lee que se equivocó.** Un texto que cuenta un error va solo con `error`; con `paso` van los que
cuentan lo que el alumno acaba de lograr. El 23 dic se cambiaron así 13 (1, 20, 23, 25, 26, 27, 31, 32, 33, 36, 37, 39 y 40), aprobados
por Gato: solo su `sale`; las palabras no se tocaron.

- `contenido/por-que/revisar.mjs` (sin navegador) tiene la lista `CON_PASO`: los 21 que salen al hacer bien un paso, ya leídos así. Uno
  nuevo falla hasta que alguien lo lea. No detecta un cambio de palabras en uno que ya está en la lista: quien lo cambie, que lo relea.
- `probar-por-que.mjs` hace bien **todos** los pasos de las cinco piezas y falla si sale un texto de error.
- Cuatro salen con el paso y también con su error, porque sus palabras sirven para los dos: `luz_arriba`, `poner_en_cero`,
  `de_grande_a_chica` y `ojos_a_la_altura`.
