// La sal que ya no se ve, hecha con el molde (docs/molde.md). Los datos están en la-sal.json; lo que no cabe en datos (ladear la cucharadita,
// revolver, los granos y la caja de escribir), en propio.js. El agua va en un mundo y la aguja en otro: así el tiempo rápido no apura la balanza.
import { crearPieza } from "../kit/pieza.js";
import { conTlahcuilo } from "../kit/pieza/tlahcuilo.js";
import { conMaitl } from "../kit/pieza/maitl.js";
import { conOllin } from "../kit/pieza/ollin.js";
import { conCaquiztli } from "../kit/pieza/caquiztli.js";
import { conPractica } from "../kit/pieza/practica.js";
import { conPresenta } from "../kit/pieza/presenta.js";
import { conMarca } from "../kit/pieza/marca.js";
import { conLectura } from "../kit/pieza/lectura.js";
import { conMano } from "../kit/pieza/mano.js";
import { conLleva } from "../kit/pieza/lleva.js";
import { conBalanza } from "../kit/pieza/balanza.js";
import { conAmatl } from "../kit/pieza/amatl.js";
import { PARAMETROS } from "../kit/calidad.js";
import { termico } from "../kit/ollin/termico.js";
import { materia } from "../kit/ollin/materia.js";
import { mecanica } from "../kit/ollin/mecanica.js";
import CALOR from "../kit/ollin/datos/calibracion.json" with { type: "json" };
import MATERIA from "../kit/ollin/datos/calibracion-materia.json" with { type: "json" };
import MECANICA from "../kit/ollin/datos/calibracion-mecanica.json" with { type: "json" };
import datos from "./la-sal.json" with { type: "json" };
import niveles from "./niveles.json" with { type: "json" };
import tacto from "./tacto.json" with { type: "json" };
import propio, { alArmar } from "./propio.js";

// En celular, «ligera» dibujaba un punto por píxel de la página y lo impreso salía en picos. A dos puntos, una pantalla de 360 × 640 pinta menos que una de 1366 × 768 a uno.
// Si el equipo no puede, el kit baja la nitidez solo, hasta donde estaba (propio.js, «vestir»). shortcut: se quita si el kit lo decide por el tamaño de la pantalla (pedido a D, 28 dic)
if (matchMedia("(max-width: 599px)").matches) PARAMETROS.ligera.dpr = 2;

crearPieza({ id: "la-sal", datos, motores: [conTlahcuilo(niveles, { alArmar }), conMano(tacto), conMaitl(tacto),
  conOllin({ modulos: [termico, materia], calibracion: { ...CALOR, ...MATERIA }, aparte: { modulos: [mecanica], calibracion: MECANICA, dtMs: 5 } }),
  conCaquiztli(), conAmatl(), conPractica(), conPresenta(), conMarca(), conLectura(), conLleva(), conBalanza(), propio] });
