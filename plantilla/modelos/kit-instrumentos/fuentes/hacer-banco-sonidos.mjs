// hacer-banco-sonidos.mjs [--revisar] — arma kit/sonidos/banco.js: cada sonido que el motor de sonido (Caquiztli,
// kit/caquiztli-nucleo.js) puede elegir, con sus dos etiquetas (material · acción) y su origen (el objeto para el que
// se grabó o se buscó). Lo lee de la sala de sonidos (sala-sonidos/candidatos.json) y del catálogo viejo
// (kit/sonidos/catalogo.json); las etiquetas de cada objeto están aquí abajo, en ETIQUETAS (un objeto nuevo en la
// sala sin etiqueta hace fallar este script: así nunca entra un sonido sin saber de qué es).
//   node plantilla/modelos/kit-instrumentos/fuentes/hacer-banco-sonidos.mjs            escribe banco.js
//   node plantilla/modelos/kit-instrumentos/fuentes/hacer-banco-sonidos.mjs --revisar  falla si banco.js no está al día
// Fuera del banco: los archivos genéricos que varias piezas reciclaban (un mismo archivo para objetos de distinta
// acción): con ellos no se puede garantizar que un sonido no se cruce.
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { etiqueta, ACCIONES } from "../../../interactivos/kit/caquiztli-nucleo.js";

const INTER = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const SALIDA = join(INTER, "kit", "sonidos", "banco.js");

// objeto de la sala → «material · acción». Las acciones continuas (girar, deslizar…) deben ser objetos «continuo»
// de la sala, y las de un golpe, objetos «golpe»: el script lo revisa.
export const ETIQUETAS = {
  "microscopio/macro": "metal · girar", "microscopio/micro": "metal · girar", "microscopio/revolver": "metal · clic",
  "microscopio/carro": "metal · deslizar", "microscopio/pinza": "metal · golpe", "microscopio/interruptor": "plastico · clic",
  "microscopio/luz": "plastico · girar", "microscopio/diafragma": "metal · deslizar", "microscopio/laminilla": "vidrio · golpe suave",
  "microscopio/crujido": "vidrio · crujir",
  "estereoscopio/dioptrias": "plastico · girar", "estereoscopio/enfoque": "plastico · girar", "estereoscopio/interruptor": "hule · clic",
  "estereoscopio/pinzas": "metal · golpe", "estereoscopio/placa": "plastico · golpe suave", "estereoscopio/selector": "plastico · clic",
  "estereoscopio/tubos": "plastico · deslizar",
  "balanza/pesa-muesca": "metal · clic", "balanza/pesa-desliza": "metal · deslizar", "balanza/tornillo-cero": "metal · girar",
  "balanza/muestra": "metal · golpe suave", "balanza/recipiente": "vidrio · golpe suave", "balanza/fiel-tope": "metal · golpe",
  "balanza/base": "madera · golpe",
  "termometro/bulbo": "vidrio · golpe suave", "termometro/soporte": "metal · deslizar", "termometro/pinza": "metal · clic",
  "termometro/vaso": "vidrio · golpe suave", "termometro/servir": "agua · verter", "termometro/hervor": "agua · burbujear",
  "termometro/rotura": "vidrio · romper", "termometro/minuto": "plastico · clic",
  "mechero/gas": "gas · sisear", "mechero/cerillo": "cerillo · raspar", "mechero/encendido": "fuego · encender",
  "mechero/collarin": "metal · girar", "mechero/llave-gas": "metal · girar", "mechero/flama": "fuego · arder",
  "mechero/manguera": "hule · golpe suave", "mechero/sonda": "metal · golpe suave",
  "mechero/capsula": "porcelana · golpe suave", "mechero/pinzas-crisol": "metal · golpe", "mechero/papel": "papel · frotar",
  "mechero/tubo-ensayo": "vidrio · golpe suave", "mechero/pinza-madera": "madera · golpe", "mechero/borboteo": "agua · burbuja",   // C, 17 dic
  "probeta/vertido": "agua · verter", "probeta/gota": "agua · gotear", "probeta/derrame": "agua · derramar",
  "probeta/vidrio": "vidrio · golpe suave", "probeta/inclinar": "vidrio · deslizar", "probeta/protector": "plastico · golpe suave",
  "probeta/solido": "vidrio · golpe", "probeta/rotura": "vidrio · romper",
  "ph/gotero-frasco": "vidrio · golpe suave", "ph/gota": "agua · gotear", "ph/tira": "papel · golpe suave",
  "ph/envase": "plastico · clic", "ph/tira-mojada": "agua · chapotear", "ph/efervescencia": "agua · burbujear",
  "ph/carta": "papel · golpe suave", "ph/lavar": "agua · verter",
  "dinamometro/resorte": "metal · estirar", "dinamometro/tope": "plastico · golpe", "dinamometro/pesa-platillo": "metal · golpe suave",
  "dinamometro/cilindro-mesa": "metal · golpe", "dinamometro/tornillo-cero": "metal · girar", "dinamometro/soltar": "metal · golpe",
  "dinamometro/pesa-desliza": "metal · deslizar",
  "separacion/polvo": "granos · verter", "separacion/papel": "papel · doblar", "separacion/gota": "agua · gotear",
  "separacion/piseta": "plastico · apretar", "separacion/agitador": "vidrio · frotar", "separacion/capsula": "porcelana · golpe suave",
  "separacion/pinzas": "metal · clic", "separacion/tela": "metal · golpe suave", "separacion/pesa": "metal · clic",
  "separacion/verter": "agua · verter", "separacion/hervor": "agua · burbujear", "separacion/chisporroteo": "granos · crujir",
  "separacion/rotura": "porcelana · romper",
  "prensa-jeringas/embolo": "hule · frotar", "prensa-jeringas/burbuja": "agua · burbuja", "prensa-jeringas/manguera": "plastico · golpe suave",
  "prensa-jeringas/trapo": "tela · frotar", "prensa-jeringas/pesa": "metal · golpe suave", "prensa-jeringas/tope": "metal · golpe",
  "prensa-jeringas/abrazadera": "metal · clic", "prensa-jeringas/regla": "plastico · golpe suave", "prensa-jeringas/doblez": "plastico · doblar",
  "clasifica/tarjeta": "papel · golpe suave", "clasifica/boton": "pantalla · tocar",
  "vacunas/tarjeta": "papel · golpe suave", "vacunas/boton": "pantalla · tocar", "vacunas/contagio": "pantalla · aviso",
  "vacunas/antibiotico": "plastico · sacudir",
};

export function armarBanco() {
  const fallas = [];
  const sala = JSON.parse(readFileSync(join(INTER, "sala-sonidos", "candidatos.json"), "utf8"));
  const cat = JSON.parse(readFileSync(join(INTER, "kit", "sonidos", "catalogo.json"), "utf8"));
  const usos = {};                                     // archivo → objetos que lo usan
  const agregar = (archivo, objeto, extra = {}) => { (usos[archivo] ||= { objetos: new Set(), extra: {} }).objetos.add(objeto); Object.assign(usos[archivo].extra, extra); };
  for (const [obj, o] of Object.entries(sala.objetos)) {
    const e = ETIQUETAS[obj];
    if (!e) { fallas.push(`el objeto «${obj}» de la sala no tiene etiqueta (material · acción) en ETIQUETAS`); continue; }
    const { accion } = etiqueta(e);
    const continua = ACCIONES[accion].clase === "continuo";
    if (continua !== (o.gesto === "continuo")) fallas.push(`«${obj}»: la acción «${accion}» no va con el gesto «${o.gesto}» de la sala`);
    for (const c of o.candidatos) agregar(c.archivo, obj, { titulo: c.titulo, autor: c.autor });
  }
  for (const [obj, arch] of Object.entries(cat.objetos)) agregar("kit/sonidos/" + arch, obj);
  for (const obj of Object.keys(ETIQUETAS)) if (!sala.objetos[obj] && !cat.objetos[obj]) fallas.push(`ETIQUETAS nombra «${obj}», que no está en la sala ni en el catálogo`);
  const banco = [], fuera = [];
  for (const [archivo, u] of Object.entries(usos).sort(([a], [b]) => (a < b ? -1 : 1))) {
    const objs = [...u.objetos].sort();
    if (new Set(objs.map((o) => ETIQUETAS[o])).size > 1) { fuera.push(`${archivo} (${objs.join(", ")})`); continue; }
    const f = join(INTER, archivo + ".mp3");
    if (!existsSync(f)) { fallas.push(`falta el archivo ${archivo}.mp3`); continue; }
    const { material, accion } = etiqueta(ETIQUETAS[objs[0]]);
    banco.push({ archivo, material, accion, origen: objs[0], kb: Math.round(statSync(f).size / 102.4) / 10 });
  }
  return { banco, fuera, fallas };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const { banco, fuera, fallas } = armarBanco();
  if (fallas.length) { console.error("FALLA:\n  " + fallas.join("\n  ")); process.exit(1); }
  const texto = `// GENERADO por plantilla/modelos/kit-instrumentos/fuentes/hacer-banco-sonidos.mjs: no se edita a mano.
// Cada sonido que Caquiztli puede elegir (kit/caquiztli-nucleo.js): archivo (desde interactivos/, sin .mp3), material,
// acción, origen (el objeto para el que se buscó) y peso en KB. ${banco.length} sonidos; fuera del banco, por reciclados
// (un archivo para objetos de distinta etiqueta): ${fuera.length}. Compacto: [archivo, material, acción, origen, KB]; «~/» es
// «sala-sonidos/candidatos/».
/** @type {Array<[string, string, string, string, number]>} */
const C = [
${banco.map((s) => "  " + JSON.stringify([s.archivo.replace("sala-sonidos/candidatos/", "~/"), s.material, s.accion, s.origen, s.kb]) + ",").join("\n")}
];
/** @type {Array<{archivo: string, material: string, accion: string, origen: string, kb: number}>} */
export const BANCO = C.map(([a, material, accion, origen, kb]) => ({ archivo: a.replace("~/", "sala-sonidos/candidatos/"), material, accion, origen, kb }));
`;
  if (process.argv.includes("--revisar")) {
    const hoy = existsSync(SALIDA) ? readFileSync(SALIDA, "utf8").replace(/\r\n/g, "\n") : "";
    if (hoy !== texto) { console.error("FALLA: kit/sonidos/banco.js no está al día: corre hacer-banco-sonidos.mjs"); process.exit(1); }
    console.log(`banco.js al día (${banco.length} sonidos)`);
  } else {
    writeFileSync(SALIDA, texto);
    console.log(`banco.js: ${banco.length} sonidos; fuera por reciclados: ${fuera.length}\n  ` + fuera.join("\n  "));
  }
}
