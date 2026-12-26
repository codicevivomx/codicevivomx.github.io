// Kit · Caquiztli · el motor de sonido en el navegador (docs/sonido.md). Las piezas ya no nombran archivos: dicen qué
// pasó y el motor decide qué suena, cuánto y si cabe.
//
//   import { crearSonido } from "../kit/caquiztli.js";
//   const S = crearSonido({ pieza: "microscopio" });     // sus eventos están en kit/sonidos/eventos.js
//   S.suena("pinza.cierra", { fuerza: 0.8 });            // un golpe, un clic, una gota (fuerza 0…1, opcional)
//   S.mueve("macro.gira", delta, rapido);                // un mando que gira o desliza: suena de corrido mientras se mueve
//   S.registro()                                         // lo que sonó (o habría sonado) y por qué no, para las suites
//
// Continuos que siguen a Ollin (18 dic, docs/sonido.md §3.3): el sonido sale del MISMO número que el dibujo.
//   S.seguir("vaso.hierve", deOllin(M, "vaso", "hierve"));                     // continuo: nivel 0…1 cada cuadro
//   S.seguir("quemador.arde", deOllin(M, "quemador", "util_W"), { curva: [0, 0, 1200, 1] });   // watts → nivel
//   S.seguir("bureta.gotea", () => gotasPorSegundo, { curva: [0, 0, 1, 1] });  // efecto: golpes por segundo
// El motor lee la fuente una vez por cuadro (su propio requestAnimationFrame); pestaña oculta o S.callar(true): todo a 0.
// Guíame: crearSonido({ pieza, paso: () => título del paso vigente }) y cada renglón del registro lleva su paso;
// revisarSonido(registro, guion) (kit/caquiztli-nucleo.js) dice qué faltó o sobró en cada paso.
//
// Debajo sigue kit/sonido.js (el AudioContext, la salida única con limitador, la igualación de volumen por RMS, las
// tomas que no se repiten): Caquiztli le declara a cada evento el archivo elegido, con la misma ganancia para todos
// (volumen parejo) y una variación leve de tono (±2 %). Las reglas de quién suena cuando coinciden y el registro son
// del núcleo (kit/caquiztli-nucleo.js), que es el mismo código que revisa la CI.
// Para las suites: window.__caquiztli → { registro(), eleccion(), vaciar() }.
import { declararSonidos, sonarObjeto, roceMovido, sonidoActivo, bucle, bajarToma, tocarToma, seguirChorro } from "./sonido.js";
import { crearTurnos, grupoPara } from "./caquiztli-objetos.js";
import { GRUPOS, INTERFAZ, PEDIDOS } from "./sonidos/objetos.js";
import { elegir, crearMezcla, etiqueta, seguirValor, ACCIONES } from "./caquiztli-nucleo.js";
import { EVENTOS } from "./sonidos/eventos.js";
import { BANCO } from "./sonidos/banco.js";
import { VETOS } from "./sonidos/vetos.js";
import * as ajustes from "./ajustes.js";
export { CAQUIZTLI as VERSION } from "./versiones.js";      // cambios: docs/caquiztli-cambios.md

const turno = crearTurnos(), RUTA = "kit/sonidos/objetos/";
/** El objeto de un evento (kit/sonidos/objetos.js), con lo que la pieza diga en ese momento: { objeto, contra, tamano_cm }. null: no lo dice o no hay toma. */
function porObjeto(ev, dicho) {
  const p = PEDIDOS[ev]; if (!p && !dicho?.objeto) return null;
  const q = { ...p, ...dicho }, id = grupoPara(q, GRUPOS); if (!id) return null;
  const g = GRUPOS[id], k = turno(id, g.tomas.length);
  return { archivo: RUTA + g.tomas[k], razon: q.tamano_cm ? q.tamano_cm / g.tamano_cm : 1, veces: INTERFAZ[q.familia] || [[1, 0]], gan: q.familia ? 0.32 : 0.75, radio_cm: q.radio_cm || 1.3 };
}
const GAN = 0.6, VARIA = 0.04;
// mientras el archivo baja (o si falta), el sintetizado de kit/sonido.js que más se le parece
const RESPALDO = { clic: "interruptor", golpe: "tope", "golpe suave": "tope", gotear: "gota", crujir: "crujido" };
const reloj = () => performance.now() / 1000;
// las tomas por objeto bajan con el primer toque; mientras llegan, suena «material · acción»
const porBajar = new Set(), listas = new Set(); let esperaToque = false;
function bajarPendientes() {
  if (!porBajar.size) return;
  if (!sonidoActivo()) {
    if (!esperaToque && typeof window !== "undefined") { esperaToque = true; for (const e of ["pointerup", "keydown", "click"]) window.addEventListener(e, () => { if (porBajar.size) setTimeout(bajarPendientes, 0); }, { passive: true }); }
    return;
  }
  for (const n of [...porBajar]) { porBajar.delete(n); bajarToma(n).then((ya) => { if (ya) listas.add(n); }); }
}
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
 * La fuente de un continuo: un campo de la vista de Ollin (M.ver(id)[campo]); true/false cuentan como 1/0.
 * @param {{ ver: (id: string) => any }} M @param {string} id @param {string} campo
 */
export const deOllin = (M, id, campo) => () => { const v = M.ver(id)?.[campo]; return v === true ? 1 : v === false ? 0 : Number(v) || 0; };

// los que siguen a un número, de todas las piezas de la página: un solo ciclo
/** @type {Array<{ aire?: () => number, chorro: any, S: any, ev: string, hecho: string, fuente: () => number, curva: number[], clase: string, estado: { acum: number }, archivo: string | null }>} */
const seguidos = [];      // aire: solo para verter con objeto, los cm de aire que quedan arriba del agua
let callado = false, cicloVivo = false, tAnt = 0;
/** @type {any} */ let vigiaPaso = 0;               // mira el paso de Guíame cada 100 ms (para la gracia de la revisión)
function ciclo(ahora) {
  const dt = tAnt ? Math.min(0.25, (ahora - tAnt) / 1000) : 0;
  tAnt = ahora;
  const quieto = callado || (typeof document !== "undefined" && document.hidden);
  for (const x of seguidos) {
    let valor = 0;
    if (!quieto) { try { valor = x.fuente(); } catch { valor = 0; } }
    const e = eleccion[x.ev], { accion } = etiqueta(EVENTOS[x.ev]), { nivel, golpes } = seguirValor(x.estado, valor, dt, x.curva, x.clase);
    if (x.chorro) {
      const n = mezcla.nivel(x.ev, { sonido: x.chorro.archivo, accion, nivel }); let aire = 15; try { aire = x.aire?.() ?? 15; } catch { /* la pieza todavía no lo sabe */ }
      seguirChorro(x.ev, x.chorro.archivo, n, aire, x.chorro.radio_cm);
    } else if (x.clase === "continuo") {
      const n = mezcla.nivel(x.ev, { sonido: e?.archivo || null, accion, nivel });
      if (x.archivo && x.archivo !== e?.archivo) bucle(x.archivo, false, 0);    // un veto cambió su sonido: el viejo se calla
      x.archivo = e?.archivo || null;
      if (x.archivo) bucle(x.archivo, n > 0, n);
    } else for (let i = 0; i < golpes; i++) x.S.suena(x.hecho);
  }
  if (seguidos.length) requestAnimationFrame(ciclo); else { cicloVivo = false; tAnt = 0; }
}
/** Todos los continuos a 0 (pausa, «Conocer»); false los regresa. */
export function callar(on) { callado = !!on; }

/**
 * @param {{ pieza: string, paso?: () => string | null }} o  paso: el título del paso de Guíame vigente (o null)
 */
export function crearSonido({ pieza, paso }) {
  if (paso) { mezcla.ponerPaso(paso); if (!vigiaPaso) vigiaPaso = setInterval(() => mezcla.marcarPaso(), 100); }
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
      for (const ev of propios) { const id = PEDIDOS[ev] && grupoPara(PEDIDOS[ev], GRUPOS); if (id) for (const t of GRUPOS[id].tomas) porBajar.add(RUTA + t); }
      bajarPendientes();
    },
    /** @param {string} hecho «pinza.cierra» (sin la pieza) @param {{ fuerza?: number, objeto?: string, contra?: string, tamano_cm?: number }} [o] fuerza: suave suena apagado; fuerte, brillante */
    suena(hecho, { fuerza = 1, ...dicho } = {}) {
      const ev = pieza + "/" + hecho;
      if (!EVENTOS[ev]) return noDeclarado(ev);
      const o = porObjeto(ev, dicho);
      if (o && listas.has(o.archivo)) {
        const r = mezcla.pedir(ev, { sonido: o.archivo, accion: etiqueta(EVENTOS[ev]).accion }); if (r.sono) tocarToma(o.archivo, { fuerza, razon: o.razon, gan: o.gan, veces: o.veces }); return r.sono;
      }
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
    /**
     * Que el evento siga a un número cada cuadro. Continuo: la curva da el nivel 0…1 (por omisión el número tal cual);
     * efecto: la curva da golpes por segundo. Devuelve la función para dejar de seguirlo.
     * @param {string} hecho @param {() => number} fuente @param {{ curva?: number[], aire?: () => number }} [o] aire: al verter, los cm de aire que quedan arriba del agua: la nota sube al llenarse
     */
    seguir(hecho, fuente, { curva = [0, 0, 1, 1], aire } = {}) {
      const ev = pieza + "/" + hecho;
      if (!EVENTOS[ev]) { noDeclarado(ev); return () => {}; }
      const clase = ACCIONES[etiqueta(EVENTOS[ev]).accion].clase;
      const x = { S, ev, hecho, fuente, curva, clase, estado: { acum: 0 }, archivo: null, aire, chorro: clase === "continuo" && PEDIDOS[ev]?.objeto === "chorro" ? porObjeto(ev, null) : null };
      seguidos.push(x);
      if (!cicloVivo && typeof requestAnimationFrame !== "undefined") { cicloVivo = true; requestAnimationFrame(ciclo); }
      return () => { const k = seguidos.indexOf(x); if (k >= 0) seguidos.splice(k, 1); const e = eleccion[ev]; if (x.chorro) { mezcla.nivel(ev, { sonido: x.chorro.archivo, accion: etiqueta(EVENTOS[ev]).accion, nivel: 0 }); seguirChorro(ev, x.chorro.archivo, 0, 15, x.chorro.radio_cm); setTimeout(() => seguirChorro(ev, x.chorro.archivo, 0, 15, x.chorro.radio_cm), 700); } else if (clase === "continuo") { mezcla.nivel(ev, { sonido: e?.archivo || null, accion: etiqueta(EVENTOS[ev]).accion, nivel: 0 }); if (e?.archivo) bucle(e.archivo, false, 0); } };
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
