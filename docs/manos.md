# Cambiar la mano sin tocar las piezas

*De A, 24 dic 2026. Para F, que probará una mano de personaje, y para C, dueño del estilo.*

La mano que se ve vive en `plantilla/interactivos/kit/manos.js`. Qué modelo usa y cómo se ve son **datos**:
`kit/datos/manos.json`. Ninguna pieza se edita para cambiarlos.

## Probar una mano nueva

1. Pon el `.glb` en `plantilla/interactivos/manos/`.
2. Agrega su ficha en `kit/datos/manos.json`, dentro de `modelos`:

```json
"personaje": {
  "url": { "ligera": "manos/personaje-ligera.glb", "alta": "manos/personaje.glb" },
  "aspecto": "propio",
  "escala": 1,
  "giro": [0, 0, 0],
  "posturas": { "pellizco": "pinch", "puño": "fist", "palma": "flat", "aros": "scissors", "mango": "grip",
                "dos_dedos": "pinch", "punta": "pinch", "lapiz": "pencil", "girar": "twist",
                "pellizcar": "pinch", "apretar": "fist", "recorrer": "flat", "cerillo": "pencil" },
  "puntos": { "pinch": [0.02, 0.12, -0.05] },
  "ejes": { "scissors": [1, 0, 0] }
}
```

3. Ábrela con `?mano=personaje` en cualquier pieza con mano, o en `maitl/mesas/?mesa=agarres&mano=personaje`.
4. Para que la usen todas las piezas, cambia `"elegida"`. Eso lo decide Gato.

Si el modelo no carga, sale la mano de siempre y la consola dice por qué.

## La mano de las prácticas: la de los personajes, en azul (27 dic)

Gato la aprobó el 27 dic. Sale **solo donde una pieza la pide**, con `"modelo": "personaje"` dentro de `"mano"` (`kit/pieza/mano.js`); sin eso sale la holograma. Hoy solo la pide el ejemplo `maitl/ejemplos/mano-molde.html`.

| Qué | Dónde |
|---|---|
| Forma y pintura (estilo `azul`) | `manos/personaje.js` |
| El brazo sale siempre de abajo de la pantalla y la mano se acomoda a lo que toma | `kit/pieza/mano-personaje.js` |
| Qué partes se aclaran | `kit/mano-zonas.js`: solo lo que tapa la escala, el lugar a donde va, lo que lleva y el dedo; tres a lo más |
| Elegir Azul u Holograma | Ajustes → Mano y sonido → Mano. En las pruebas, `?mano=personaje` o `?mano=holograma` |

Se aclara completa solo si el paso es de leer (`"lee": true`) o si tapa casi todo. `?sin_zonas` la aclara completa siempre, para comparar lo que cuesta.

La postura «cilindro» sale de la del puño, con los dedos más abiertos (`DERIVA` en `manos/personaje.js`), y está medida para un cilindro de 25 mm.
**Falta:** para algo mucho más grueso o más delgado hay que medir otra.

## Qué dice cada campo

| Campo | Qué es |
|---|---|
| `color` | Opcional, con `"propio"`: un color parejo para un `.glb` sin materiales (`"6F9BE8"`). Si la escena no tiene luces, el kit pone las suyas |
| `aspecto` | `"holograma"`: el brillo azul de hoy, con sus estilos. `"propio"`: los materiales del `.glb`. También aparece, se desvanece, se pone roja con el peligro y se hace transparente bajo el dedo |
| `escala`, `giro` | para acomodar el modelo: muñeca en el origen, dedos hacia +Y, palma hacia −Z, pulgar hacia +X, en metros. `giro` en grados |
| `posturas` | qué pose del modelo dibuja cada postura de Maitl. Las cuatro últimas son los nombres que usan hoy mechero, balanza y separación |
| `puntos` | por pose, dónde queda lo que toma, medido desde la muñeca. Sin esto se leen del `.glb` (extras `cv_<pose>`) |
| `ejes` | por pose, hacia dónde cruza la mano un mango o unos aros (extras `cv_<pose>_eje`) |

Las poses pueden ser *shape keys* o huesos. Con huesos, van en los extras del nodo `mano` (`poses.<pose>.<hueso>` = giro) o en `poses` de
la ficha. `manos/mano2.glb` es el ejemplo; `"solida"` es esa misma mano con aspecto propio.

**Falta:** animaciones hechas en Blender (*clips*) no se leen todavía; solo poses fijas, y la transición entre ellas la hace el kit.

## Conectarla a una pieza con Maitl

```js
import { crearManos, seguirMaitl } from "../kit/manos.js";
const MANO = crearManos({ escena, renderer, cargador, calidad: CAL.nivel });
const seguir = seguirMaitl(MANO, M, camara, { desvios });      // M: crearMano de kit/maitl.js
// cada cuadro, después de M.cuadro(dt):  seguir(); MANO.paso(dt);
```

La mano aparece al tomar algo, con la postura que dice el agarre, y se va al soltarlo.

## Mirar desde los ojos, con las dos manos (27 dic 2026)

Primera pieza que lo usa: el microscopio (`microscopio-demo/ojos.js`, ocho cuadros). Lo que sirve a cualquier pieza está en el kit.

```js
const O = crearOjos({ camara, controles, lienzo, cuadros, dePie: "llegas", ocupado, reducido, cerca });   // kit/camara.js
O.ir("luz");                     // la cabeza va en 0.5 s. Con el dedo abajo en un objeto, espera
O.paso(t); O.dibujado();         // cada cuadro, antes y después de dibujar
O.llevar(t, { id, x, z } || null, dedoAbajo);    O.enCerca();      // "platina": ya se ve de cerca y «Soltar» va en azul

const D = crearDosManos({ escena, lienzo, camara: () => camara, cargador, crearManos, zurdo });           // kit/pieza/mano-personaje.js
D.cargar();
D.poner("grande", { postura: "girar", punto, cara: [-1, 0, 0], eje: [1, 0, 0], gira, ve: [{ id, x, y, z, radio, fuera: true }] });
D.paso(dt);
```

- `cerca: { laminilla: [{ id: "platina", punto, direccion, distancia }] }` es todo lo que declara la pieza para «de cerca».
- El oficio «grande» va con la izquierda y lo demás con la derecha; «Soy zurdo» las cambia.
- `ladea: -0.8` pone la muñeca de canto: se ven el índice y el pulgar. De frente, el dorso tapa lo que se lleva.
- `ve` con `fuera: true` aclara solo esa zona. Sin él, si todo lo declarado queda tapado, se aclara la mano completa.
- Prueba en node: `probar-ojos.mjs`. En Chrome, con el dedo y de principio a fin: `probar-ocho-cuadros.mjs`.
- **Depende de F:** las claves `zurdo` y `botones` en Ajustes. Mientras, `?zurdo=1` y `?botones=1`. **Depende de C:** la postura de un solo índice para el interruptor.
