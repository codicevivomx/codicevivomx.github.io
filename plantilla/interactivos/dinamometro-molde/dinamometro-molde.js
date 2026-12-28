// Peso y masa, hecha con el molde (docs/molde.md). COPIA DE PRUEBA para compararla con ../dinamometro/, que no se toca.
// Los datos están en dinamometro-molde.json; lo que no cabe en datos (llevar un cilindro, las pesitas, la escala que se lee), en propio.js.
import { crearPieza } from "../kit/pieza.js";
import { conTlahcuilo } from "../kit/pieza/tlahcuilo.js";
import { conMaitl } from "../kit/pieza/maitl.js";
import { conOllin } from "../kit/pieza/ollin.js";
import { conCaquiztli } from "../kit/pieza/caquiztli.js";
import { conPractica } from "../kit/pieza/practica.js";
import { conPresenta } from "../kit/pieza/presenta.js";
import { conSeguir } from "../kit/pieza/seguir.js";
import { conMarca } from "../kit/pieza/marca.js";
import { conLectura } from "../kit/pieza/lectura.js";
import { conAmatl } from "../kit/pieza/amatl.js";
import { mecanica } from "../kit/ollin/mecanica.js";
import calibracion from "../kit/ollin/datos/calibracion-mecanica.json" with { type: "json" };
import datos from "./dinamometro-molde.json" with { type: "json" };
import niveles from "./niveles.json" with { type: "json" };
import tacto from "./tacto.json" with { type: "json" };
import propio, { dorado } from "./propio.js";

crearPieza({ id: "dinamometro-molde", datos, motores: [conTlahcuilo(niveles, { alArmar: dorado }), conMaitl(tacto), conOllin({ modulos: [mecanica], calibracion, dtMs: 5 }), conCaquiztli(), conAmatl(), conPractica(), conPresenta(), conSeguir(), conMarca(), conLectura(), propio] });
