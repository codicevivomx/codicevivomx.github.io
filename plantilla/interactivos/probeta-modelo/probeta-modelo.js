// La probeta de Amoxtli: cuánto espacio ocupa algo que no se puede medir con una regla. Los pasos, textos y números están en
// probeta-modelo.json; aquí solo se dice qué motores lleva. Cada conector explica lo suyo en su encabezado; qué hace cada motor: LEER.md
import DATOS from "./probeta-modelo.json" with { type: "json" };
import TACTO from "./tacto.json" with { type: "json" };
import { crearPieza } from "../kit/pieza.js";
import { conAmatl } from "../kit/pieza/amatl.js";
import { conCaquiztli } from "../kit/pieza/caquiztli.js";
import { conMaitl } from "../kit/pieza/maitl.js";
import { conOllin } from "../kit/pieza/ollin.js";
import { fluidos } from "../kit/ollin/fluidos.js";
import { conDibujo } from "./dibujo.js";
import { conHilos } from "./hilos.js";
import { conMano } from "./mano.js";
import { conPractica } from "./practica.js";
import { conVierte } from "./vierte.js";

crearPieza({ id: "probeta-modelo", datos: DATOS, motores: [conDibujo(), conMaitl(TACTO), conHilos(), conOllin({ modulos: [fluidos], dtMs: 10 }), conCaquiztli(), conAmatl(), conPractica(), conVierte(), conMano()] });
