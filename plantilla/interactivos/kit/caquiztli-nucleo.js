// Kit · Caquiztli · núcleo (docs/sonido.md). Solo datos y reglas: sin DOM, sin AudioContext; corre igual en node (la
// revisión de la CI) y en el navegador (kit/caquiztli.js). Dos trabajos:
//
// 1. ELEGIR (cambio de Gato, 17 dic: «el motor elige solo; yo solo veto»). Cada evento declara de qué es y qué pasa
//    («vidrio · golpe suave», «metal · girar», «cerillo · raspar»); cada sonido del banco (kit/sonidos/banco.js) lleva
//    las mismas dos etiquetas. El motor elige el mejor de forma fija: mismo catálogo + mismos vetos → mismo sonido.
//      · solo entran los sonidos con la MISMA acción (nunca se cruza un golpe con un giro);
//      · gana el material igual (4) sobre el de la misma familia (2);
//      · el empate lo rompe un número fijo sacado de «material|acción|archivo» (hash por cita, «rendezvous»): agregar
//        o quitar OTROS sonidos no mueve la elección salvo que el nuevo le gane;
//      · la elección depende SOLO de las etiquetas (Gato, 17 dic: se retira la regla del 12 dic «cada objeto su sonido,
//        sin reciclar»): «vidrio · golpe suave» suena igual en todos los instrumentos;
//      · en las piezas de PROPIOS (Gato, 28 dic: por ahora solo el microscopio), si el objeto ya tiene su grabación con esa acción, suena la suya y no la de otro.
//        Las demás piezas no cambian. Para sumar una, se avisa antes: cambia cómo suena;
//      · un archivo vetado no se elige nunca (vetos del repo, kit/sonidos/vetos.js, y los del aparato en ajustes).
//
// 2. MEZCLAR (docs/sonido.md §3.4): decide si un sonido suena o no, y lo anota en el registro (anillo de 500).
//      continuo  (girar, deslizar, sisear…)  uno por evento, se mezclan con todo.
//      efecto    (golpes, clics, gotas…)     hasta 4 a la vez; el mismo evento no se repite antes de `cada` ms; si ya
//                                             hay 4, entra solo si su prioridad es mayor que la del más débil (que se corta).
//      aviso     (error, logro)              uno; el siguiente espera (cola de 2; el tercero se descarta y se anota).
//    El reloj lo da quien llama (segundos): en las suites se registra lo que HABRÍA sonado aunque no haya audio.

// ---- vocabulario. Los nombres son los que se escriben en las declaraciones (minúsculas, sin acentos).
export const MATERIALES = {
  metal: "duro", vidrio: "duro", porcelana: "duro", plastico: "duro", madera: "duro",
  hule: "blando", papel: "blando", tela: "blando", granos: "blando",
  agua: "fluido", gas: "fluido",
  fuego: "fuego", cerillo: "fuego",
  pantalla: "pantalla",
};
// clase y prioridad (mayor = más importante cuando hay que escoger); `cada`: ms mínimos entre dos del mismo evento
export const ACCIONES = {
  "golpe suave": { clase: "efecto", prioridad: 2, cada: 120 },
  golpe: { clase: "efecto", prioridad: 3, cada: 120 },
  clic: { clase: "efecto", prioridad: 3, cada: 90 },
  tocar: { clase: "efecto", prioridad: 1, cada: 90 },
  raspar: { clase: "efecto", prioridad: 3, cada: 200 },
  encender: { clase: "efecto", prioridad: 4, cada: 300 },
  apagar: { clase: "efecto", prioridad: 3, cada: 300 },          // 18 dic (C): cerillo.apaga, flama.apaga. La sala aún no tiene sonido
  gotear: { clase: "efecto", prioridad: 2, cada: 150 },
  burbuja: { clase: "efecto", prioridad: 1, cada: 120 },
  chapotear: { clase: "efecto", prioridad: 2, cada: 200 },
  derramar: { clase: "efecto", prioridad: 3, cada: 300 },
  crujir: { clase: "efecto", prioridad: 4, cada: 300 },
  romper: { clase: "efecto", prioridad: 5, cada: 500 },
  doblar: { clase: "efecto", prioridad: 2, cada: 150 },
  estirar: { clase: "efecto", prioridad: 2, cada: 150 },
  apretar: { clase: "efecto", prioridad: 2, cada: 150 },
  sacudir: { clase: "efecto", prioridad: 2, cada: 200 },
  aviso: { clase: "aviso", prioridad: 5, cada: 300 },
  girar: { clase: "continuo", prioridad: 1, cada: 0 },
  deslizar: { clase: "continuo", prioridad: 1, cada: 0 },
  frotar: { clase: "continuo", prioridad: 1, cada: 0 },
  verter: { clase: "continuo", prioridad: 2, cada: 0 },
  burbujear: { clase: "continuo", prioridad: 1, cada: 0 },
  sisear: { clase: "continuo", prioridad: 2, cada: 0 },
  arder: { clase: "continuo", prioridad: 1, cada: 0 },
};
export const MAX_EFECTOS = 4, COLA_AVISOS = 2, ANILLO = 500, UMBRAL_NIVEL = 0.02;
// gracia: un paso de Guíame se marca en cuanto el estado lo cumple y el sonido de ese hecho puede llegar un poco después
// (el revólver: el paso se cumple al soltar y el clic suena cuando el objetivo llega, hasta 1.4 s). Un renglón guarda
// también los pasos que estuvieron vigentes en los últimos GRACIA_S segundos (`recientes`).
export const GRACIA_S = 1.5;

const sinAcentos = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim().replace(/\s+/g, " ");
/** «vidrio · golpe suave» (o { material, accion }) → { material, accion }; truena si no es del vocabulario. */
export function etiqueta(e) {
  const [material, accion] = typeof e === "string" ? e.split("·").map(sinAcentos) : [sinAcentos(e?.material || ""), sinAcentos(e?.accion || "")];
  if (!MATERIALES[material]) throw new Error(`Caquiztli: material desconocido «${material}» (en «${typeof e === "string" ? e : JSON.stringify(e)}»). Hay: ${Object.keys(MATERIALES).join(", ")}`);
  if (!ACCIONES[accion]) throw new Error(`Caquiztli: acción desconocida «${accion}» (en «${typeof e === "string" ? e : JSON.stringify(e)}»). Hay: ${Object.keys(ACCIONES).join(", ")}`);
  return { material, accion };
}
export const claseDe = (accion) => ACCIONES[accion]?.clase || "efecto";

// FNV-1a de 32 bits: el mismo número en node y en cualquier navegador
export function hash(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h >>> 0;
}

export const PROPIOS = new Set(["microscopio"]);
/** la grabación de ese mismo objeto («microscopio/macro.gira» → origen «microscopio/macro»), de la misma acción. Golpes y clics: primero la original del kit; si está vetada, sus candidatas.
 *  Lo que gira o desliza suena en bucle y necesita una grabación larga (kit/sonido.js, bucleDe: 0.6 s): las originales del kit son un solo clic, así que van sus candidatas */
function laSuya(nombre, t, lista) {
  const [pieza, cosa] = nombre.split("/"); if (!cosa || !PROPIOS.has(pieza)) return null;
  const suyas = lista.filter((s) => s.origen === `${pieza}/${cosa.split(".")[0]}` && s.accion === t.accion), kit = suyas.filter((s) => s.archivo.startsWith("kit/")), larga = claseDe(t.accion) === "continuo";
  return mejorPara(t, larga ? suyas.filter((s) => !kit.includes(s)) : kit.length ? kit : suyas);
}

/** Puntuación de un sonido para unas etiquetas (−1 = no sirve). */
export function puntos(ev, s) {
  if (s.accion !== ev.accion) return -1;
  return s.material === ev.material ? 4 : MATERIALES[s.material] === MATERIALES[ev.material] ? 2 : 0;
}

/**
 * El mejor sonido para unas etiquetas, o null si no hay ninguno con esa acción.
 * @param {{material: string, accion: string}} t
 * @param {Array<{archivo: string, material: string, accion: string}>} lista  el banco sin lo vetado
 */
export function mejorPara(t, lista) {
  let gana = null, gp = -1, gh = -1;
  for (const s of lista) {
    const p = puntos(t, s);
    if (p < 0) continue;
    const h = hash(t.material + "|" + t.accion + "|" + s.archivo);
    if (p > gp || (p === gp && h > gh)) { gana = s; gp = p; gh = h; }
  }
  return gana ? { s: gana, p: gp } : null;
}

/**
 * Elige un sonido para cada evento: el de sus etiquetas (eventos con las mismas etiquetas suenan igual).
 * @param {Record<string, string | {material: string, accion: string}>} eventos  evento → etiqueta
 * @param {Array<{archivo: string, material: string, accion: string, origen?: string}>} banco
 * @param {Iterable<string>} [vetos]  archivos que no se eligen
 * @returns {Record<string, {archivo: string, material: string, accion: string, clase: string, puntos: number, comparte: boolean} | null>}
 */
export function elegir(eventos, banco, vetos = []) {
  const vetado = new Set(vetos);
  const lista = banco.filter((s) => !vetado.has(s.archivo));
  /** @type {Record<string, any>} */
  const out = {}, cuenta = {};
  for (const nombre of Object.keys(eventos).sort()) {
    const t = etiqueta(eventos[nombre]), gana = mejorPara(t, lista), suya = laSuya(nombre, t, lista), m = suya && gana?.s.origen !== suya.s.origen ? suya : gana;
    out[nombre] = m ? { archivo: m.s.archivo, material: t.material, accion: t.accion, clase: claseDe(t.accion), puntos: m.p, comparte: false } : null;
    if (m) cuenta[m.s.archivo] = (cuenta[m.s.archivo] || 0) + 1;
  }
  for (const e of Object.values(out)) if (e) e.comparte = cuenta[e.archivo] > 1;
  return out;
}

/**
 * Cruces de una elección: un mismo archivo para eventos de distinta acción (la CI falla con cualquiera).
 * @returns {string[]}
 */
export function cruces(eleccion) {
  const por = {};
  for (const [ev, e] of Object.entries(eleccion)) if (e) (por[e.archivo] ||= []).push([ev, e.accion]);
  const out = [];
  for (const [a, l] of Object.entries(por)) if (new Set(l.map((x) => x[1])).size > 1) out.push(`«${a}» suena para ${l.map(([e, x]) => `${e} (${x})`).join(" y ")}`);
  return out;
}

/**
 * La mezcla: decide si suena y lo anota. `reloj()` en segundos.
 * @param {{ reloj: () => number, encendido?: () => boolean }} o
 */
export function crearMezcla({ reloj, encendido = () => true }) {
  /** @type {Array<{t: number, evento: string, clase: string, sonido: string | null, sono: boolean, motivo: string | null, paso?: string | null, recientes?: string[], nivel?: number}>} */
  let registro = [];
  const efectos = [], ultimo = {}, cola = [], continuos = {}, siguiendo = {};
  let aviso = null, pasoDe = () => null;
  const vistos = new Map();                            // paso → último instante en que estuvo vigente
  const pasoAhora = () => { let p = null; try { p = pasoDe() ?? null; } catch { /* Guíame todavía no existe */ } if (p !== null) vistos.set(p, reloj()); return p; };
  // cada renglón lleva el paso de Guíame vigente (docs/sonido.md §3.5): así la suite revisa qué sonó en cada paso
  const anotar = (r) => {
    const p = pasoAhora();
    r.paso = p;
    const rec = [...vistos].filter(([q, t]) => q !== p && r.t - t <= GRACIA_S).map(([q]) => q);
    if (rec.length) r.recientes = rec;
    registro.push(r); if (registro.length > ANILLO) registro.splice(0, registro.length - ANILLO); return r;
  };
  const limpiar = (t) => {
    for (let i = efectos.length - 1; i >= 0; i--) if (efectos[i].fin <= t) efectos.splice(i, 1);
    while (aviso && aviso.fin <= t) { aviso = null; const sig = cola.shift(); if (sig) { aviso = { ...sig, fin: Math.max(t, sig.desde) + sig.dura }; anotar({ t, evento: sig.evento, clase: "aviso", sonido: sig.sonido, sono: true, motivo: "en_cola" }); sig.alSonar?.(); } }
  };
  return {
    /**
     * Pide un sonido. Devuelve el renglón del registro: `sono` dice si hay que tocarlo ya.
     * @param {string} evento @param {{ sonido: string | null, accion: string, dura?: number, cada?: number, declarado?: boolean, alSonar?: () => void }} o
     */
    pedir(evento, { sonido, accion, dura = 0.3, cada, declarado = true, alSonar }) {
      const t = reloj(), a = ACCIONES[accion] || ACCIONES.golpe, clase = a.clase;
      limpiar(t);
      const r = { t, evento, clase, sonido, sono: false, motivo: null };
      if (!declarado) { r.motivo = "no_declarado"; return anotar(r); }
      if (!sonido) { r.motivo = "sin_sonido"; return anotar(r); }
      if (!encendido()) { r.motivo = "apagado"; return anotar(r); }
      if (clase === "continuo") {             // el roce de corrido: se anota solo cuando empieza (no cada cuadro)
        const c = continuos[evento];
        continuos[evento] = t;
        r.sono = true;
        if (c !== undefined && t - c < 0.25) return r;
        return anotar(r);
      }
      const espera = (cada ?? a.cada) / 1000;
      if (ultimo[evento] !== undefined && t - ultimo[evento] < espera) { r.motivo = "repetido"; return anotar(r); }
      if (clase === "aviso") {
        if (aviso) {
          if (cola.length >= COLA_AVISOS) { r.motivo = "cola_llena"; return anotar(r); }
          cola.push({ evento, sonido, dura, desde: t, alSonar }); ultimo[evento] = t; r.motivo = "espera"; return anotar(r);
        }
        aviso = { evento, fin: t + dura }; ultimo[evento] = t; r.sono = true; return anotar(r);
      }
      if (efectos.length >= MAX_EFECTOS) {
        let k = 0;
        for (let i = 1; i < efectos.length; i++) if (efectos[i].prioridad < efectos[k].prioridad) k = i;
        if (efectos[k].prioridad >= a.prioridad) { r.motivo = "lleno"; return anotar(r); }
        anotar({ t, evento: efectos[k].evento, clase: "efecto", sonido: efectos[k].sonido, sono: false, motivo: "cortado" });
        efectos.splice(k, 1);
      }
      efectos.push({ evento, sonido, prioridad: a.prioridad, fin: t + dura });
      ultimo[evento] = t; r.sono = true;
      return anotar(r);
    },
    /** cuántos suenan ahora (para las pruebas) */
    /**
     * Un continuo que SIGUE a un número (docs/sonido.md §3.3: el hervor, la flama, el siseo salen del estado de Ollin):
     * cada cuadro se le da su nivel 0…1. Se anota al entrar (con su nivel) y al salir (motivo «termina»); entre tanto,
     * nada (no llena el registro). Devuelve el nivel con el que hay que tocarlo (0 = callado).
     * @param {string} evento @param {{ sonido: string | null, accion: string, nivel: number }} o
     */
    nivel(evento, { sonido, accion, nivel }) {
      const t = reloj(), n = Number.isFinite(nivel) ? Math.min(1, Math.max(0, nivel)) : 0, antes = siguiendo[evento] || 0;
      const clase = ACCIONES[accion]?.clase || "continuo", suena = n > UMBRAL_NIVEL;
      siguiendo[evento] = suena ? n : 0;
      if (suena && !antes) {
        const r = { t, evento, clase, sonido, sono: false, motivo: /** @type {string | null} */ (null), nivel: +n.toFixed(3) };
        if (!sonido) r.motivo = "sin_sonido"; else if (!encendido()) r.motivo = "apagado"; else r.sono = true;
        anotar(r);
      } else if (!suena && antes) anotar({ t, evento, clase, sonido, sono: false, motivo: "termina", nivel: 0 });
      return suena && sonido && encendido() ? n : 0;
    },
    /** el paso de Guíame vigente (una función: la pieza la da en crearSonido) */
    ponerPaso(fn) { pasoDe = typeof fn === "function" ? fn : () => null; },
    /** mira el paso vigente (la pieza lo llama seguido, p. ej. cada 100 ms, para saber cuándo cambió) */
    marcarPaso() { pasoAhora(); },
    sonando() { limpiar(reloj()); return { efectos: efectos.length, aviso: aviso?.evento || null, cola: cola.length }; },
    registro: () => registro.slice(),
    vaciar() { registro = []; },
  };
}

/**
 * Convierte el número que se sigue en lo que suena (docs/sonido.md §3.3). `curva`: [x0, y0, x1, y1] (lineal y con tope
 * en las puntas). Para un continuo, y es el nivel 0…1; para un efecto (el goteo), y son golpes por segundo y el
 * acumulado reparte los golpes cuadro a cuadro de forma fija (mismos números, mismos golpes).
 * @param {{ acum: number }} estado @param {number} valor @param {number} dt segundos @param {number[]} curva @param {string} clase
 * @returns {{ nivel: number, golpes: number }}
 */
export function seguirValor(estado, valor, dt, curva, clase) {
  const [x0, y0, x1, y1] = curva, v = Number.isFinite(valor) ? valor : 0;
  const k = x1 === x0 ? (v >= x1 ? 1 : 0) : Math.min(1, Math.max(0, (v - x0) / (x1 - x0)));
  const y = y0 + (y1 - y0) * k;
  if (clase === "continuo") return { nivel: Math.min(1, Math.max(0, y)), golpes: 0 };
  if (!(y > 0) || !(dt > 0)) { estado.acum = 0; return { nivel: 0, golpes: 0 }; }
  estado.acum += Math.min(y * dt, 4);                  // tope: una pausa larga no suelta una ráfaga
  const g = Math.floor(estado.acum + 1e-9);           // 2 gotas/s × 60 cuadros de 1/60 s suman 1.999…: son 2
  estado.acum = Math.max(0, estado.acum - g);
  return { nivel: 0, golpes: g };
}

/**
 * La revisión del sonido por paso de Guíame (docs/sonido.md §3.5). Cuenta como «sonó» lo que sonó o lo que habría
 * sonado con el sonido apagado (las suites corren sin audio).
 * @param {Array<{t: number, evento: string, paso?: string | null, recientes?: string[], sono: boolean, motivo: string | null}>} registro
 * @param {Array<{paso: string, espera?: string[], nunca?: string[]}>} guion
 * @param {{ pasos?: string[], siempreNunca?: string[] }} [op]  pasos: solo esos se revisan (los que la suite recorrió);
 *   siempreNunca: eventos que no deben sonar en NINGÚN paso
 * @returns {string[]} fallas, cada una dice el evento y el paso
 */
export function revisarSonido(registro, guion, op = {}) {
  const fallas = [], sono = (r) => r.sono || r.motivo === "apagado";
  for (const g of guion) {
    if (op.pasos && !op.pasos.includes(g.paso)) continue;
    const del = registro.filter((r) => r.paso === g.paso && sono(r)).map((r) => r.evento);
    // lo esperado puede llegar hasta GRACIA_S después de que el paso se cumplió; lo prohibido cuenta solo dentro del paso
    const conGracia = registro.filter((r) => (r.paso === g.paso || r.recientes?.includes(g.paso)) && sono(r)).map((r) => r.evento);
    for (const e of g.espera || []) if (!conGracia.includes(e)) fallas.push(`paso «${g.paso}»: faltó «${e}» (sonó: ${[...new Set(del)].join(", ") || "nada"})`);
    for (const e of g.nunca || []) if (del.includes(e)) fallas.push(`paso «${g.paso}»: sonó «${e}», que no debe sonar ahí`);
  }
  for (const e of op.siempreNunca || []) for (const r of registro) if (r.evento === e && sono(r)) fallas.push(`«${e}» sonó (paso «${r.paso ?? "fuera de Guíame"}», t = ${r.t.toFixed(2)} s) y no debe sonar nunca en este recorrido`);
  for (const r of registro) if (r.motivo === "no_declarado") fallas.push(`«${r.evento}» no está declarado (paso «${r.paso ?? "fuera de Guíame"}»)`);
  return fallas;
}
