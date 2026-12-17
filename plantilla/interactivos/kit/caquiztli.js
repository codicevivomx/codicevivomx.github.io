// Kit · Caquiztli · el motor de sonido en el navegador (docs/sonido.md). Las piezas ya no nombran archivos: dicen qué
// pasó y el motor decide qué suena, cuánto y si cabe.
//
//   import { crearSonido } from "../kit/caquiztli.js";
//   const S = crearSonido({ pieza: "microscopio" });     // sus eventos están en kit/sonidos/eventos.js
//   S.suena("pinza.cierra", { fuerza: 0.8 });            // un golpe, un clic, una gota (fuerza 0…1, opcional)
//   S.mueve("macro.gira", delta, rapido);                // un mando que gira o desliza: suena de corrido mientras se mueve
//   S.registro()                                         // lo que sonó (o habría sonado) y por qué no, para las suites
//
// Debajo sigue kit/sonido.js (el AudioContext, la salida única con limitador, la igualación de volumen por RMS, las
// tomas que no se repiten): Caquiztli le declara a cada evento el archivo elegido, con la misma ganancia para todos
// (volumen parejo) y una variación leve de tono (±2 %). Las reglas de quién suena cuando coinciden y el registro son
// del núcleo (kit/caquiztli-nucleo.js), que es el mismo código que revisa la CI.
// Para las suites: window.__caquiztli → { registro(), eleccion(), vaciar() }.
import { declararSonidos, sonarObjeto, roceMovido, sonidoActivo } from "./sonido.js";
import { elegir, crearMezcla, etiqueta, ACCIONES } from "./caquiztli-nucleo.js";
import { EVENTOS } from "./sonidos/eventos.js";
import { BANCO } from "./sonidos/banco.js";
import { VETOS } from "./sonidos/vetos.js";
import * as ajustes from "./ajustes.js";

const GAN = 0.6, VARIA = 0.04;
// mientras el archivo baja (o si falta), el sintetizado de kit/sonido.js que más se le parece
const RESPALDO = { clic: "interruptor", golpe: "tope", "golpe suave": "tope", gotear: "gota", crujir: "crujido" };
const reloj = () => performance.now() / 1000;
/** @type {string[]} */
let vetosAparato = [];
/** @type {ReturnType<typeof elegir>} */
let eleccion = {};
const piezas = new Map();                                  // pieza → S (para volver a declarar si cambian los vetos)
const mezcla = crearMezcla({ reloj, encendido: sonidoActivo });

function recalcular() {
  eleccion = elegir(EVENTOS, BANCO, [...VETOS, ...vetosAparato]);
  for (const S of piezas.values()) S._declarar();
}
recalcular();

/** Vetos de este aparato (kit/ajustes.js, sonidosVetados): el motor vuelve a elegir sin esos archivos. */
export function vetarEnAparato(lista) {
  const l = [...new Set((lista || []).filter((x) => typeof x === "string"))].sort();
  if (l.join("|") === vetosAparato.join("|")) return;
  vetosAparato = l;
  recalcular();
}
export const eleccionActual = () => ({ ...eleccion });

/**
 * @param {{ pieza: string }} o
 */
export function crearSonido({ pieza }) {
  const propios = Object.keys(EVENTOS).filter((e) => e.startsWith(pieza + "/"));
  if (!propios.length) console.warn(`Caquiztli: la pieza «${pieza}» no tiene eventos en kit/sonidos/eventos.js`);
  const corto = (ev) => ev.slice(pieza.length + 1);
  const S = {
    _declarar() {
      /** @type {Record<string, any>} */
      const mapa = {};
      for (const ev of propios) {
        const e = eleccion[ev], { accion } = etiqueta(EVENTOS[ev]), a = ACCIONES[accion];
        mapa[corto(ev)] = { archivo: e?.archivo, gan: GAN, varia: a.clase === "continuo" ? 0 : VARIA, cada: 0, continuo: a.clase === "continuo", respaldo: RESPALDO[accion] };
      }
      declararSonidos(pieza, mapa);
    },
    /** @param {string} hecho «pinza.cierra» (sin la pieza) @param {{ fuerza?: number }} [o] */
    suena(hecho, { fuerza = 1 } = {}) {
      const ev = pieza + "/" + hecho;
      if (!EVENTOS[ev]) return noDeclarado(ev);
      const e = eleccion[ev], { accion } = etiqueta(EVENTOS[ev]);
      const r = mezcla.pedir(ev, { sonido: e?.archivo || null, accion });
      if (r.sono) sonarObjeto(ev, fuerza);
      return r.sono;
    },
    /** Un mando que gira o desliza: `delta` lo que se movió desde la última llamada, `rapido` su velocidad «rápida» por segundo. */
    mueve(hecho, delta, rapido) {
      const ev = pieza + "/" + hecho;
      if (!EVENTOS[ev]) return noDeclarado(ev);
      const e = eleccion[ev], { accion } = etiqueta(EVENTOS[ev]);
      const r = mezcla.pedir(ev, { sonido: e?.archivo || null, accion });
      if (r.sono) roceMovido(ev, delta, rapido);
      return r.sono;
    },
    eventos: () => propios.slice(),
    eleccion: () => Object.fromEntries(propios.map((ev) => [ev, eleccion[ev]?.archivo || null])),
    registro: mezcla.registro,
    vaciarRegistro: mezcla.vaciar,
    quitar() { piezas.delete(pieza); },
  };
  function noDeclarado(ev) {
    mezcla.pedir(ev, { sonido: null, accion: "golpe", declarado: false });
    console.warn(`Caquiztli: «${ev}» no está declarado en kit/sonidos/eventos.js`);
    return false;
  }
  piezas.set(pieza, S);
  S._declarar();
  return S;
}

// los vetos de este aparato (kit/ajustes.js): al cargar y cada vez que cambian
vetarEnAparato(ajustes.leer("sonidosVetados"));
ajustes.alCambiar((c) => vetarEnAparato(c.valor), "sonidosVetados");

/** @type {any} */ (window).__caquiztli = { registro: mezcla.registro, vaciar: mezcla.vaciar, eleccion: eleccionActual };
