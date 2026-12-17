// Kit · Caquiztli · núcleo (docs/sonido.md). Solo datos y reglas: sin DOM, sin AudioContext; corre igual en node (la
// revisión de la CI) y en el navegador (kit/caquiztli.js). Dos trabajos:
//
// 1. ELEGIR (cambio de Gato, 17 dic: «el motor elige solo; yo solo veto»). Cada evento declara de qué es y qué pasa
//    («vidrio · golpe suave», «metal · girar», «cerillo · raspar»); cada sonido del banco (kit/sonidos/banco.js) lleva
//    las mismas dos etiquetas. El motor elige el mejor de forma fija: mismo catálogo + mismos vetos → mismo sonido.
//      · solo entran los sonidos con la MISMA acción (nunca se cruza un golpe con un giro);
//      · gana el material igual (4) sobre el de la misma familia (2); el sonido grabado para ese mismo objeto
//        (su «origen» coincide con el del evento) suma 3;
//      · el empate lo rompe un número fijo sacado del nombre del evento y del archivo (hash por cita, «rendezvous»):
//        agregar o quitar OTROS sonidos no mueve la elección de un evento salvo que el nuevo le gane;
//      · dos vueltas para no reciclar (regla de Gato del 12 dic): primero eligen los eventos que tienen sonidos de su
//        propio objeto; después los demás, evitando los ya tomados mientras quede otro con la misma puntuación;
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
export const MAX_EFECTOS = 4, COLA_AVISOS = 2, ANILLO = 500;

const sinAcentos = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim().replace(/\s+/g, " ");
/** «vidrio · golpe suave» (o { material, accion }) → { material, accion }; truena si no es del vocabulario. */
export function etiqueta(e) {
  const [material, accion] = typeof e === "string" ? e.split("·").map(sinAcentos) : [sinAcentos(e?.material || ""), sinAcentos(e?.accion || "")];
  if (!MATERIALES[material]) throw new Error(`Caquiztli: material desconocido «${material}» (en «${typeof e === "string" ? e : JSON.stringify(e)}»). Hay: ${Object.keys(MATERIALES).join(", ")}`);
  if (!ACCIONES[accion]) throw new Error(`Caquiztli: acción desconocida «${accion}» (en «${typeof e === "string" ? e : JSON.stringify(e)}»). Hay: ${Object.keys(ACCIONES).join(", ")}`);
  return { material, accion };
}
export const claseDe = (accion) => ACCIONES[accion]?.clase || "efecto";
/** «microscopio/macro.gira» → «microscopio/macro» (el objeto que hace el ruido) */
export const origenDe = (evento) => evento.split(".")[0];

// FNV-1a de 32 bits: el mismo número en node y en cualquier navegador
export function hash(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h >>> 0;
}

/** Puntuación de un sonido para un evento (−1 = no sirve). */
export function puntos(ev, s) {
  if (s.accion !== ev.accion) return -1;
  let p = s.material === ev.material ? 4 : MATERIALES[s.material] === MATERIALES[ev.material] ? 2 : 0;
  if (s.origen && s.origen === ev.origen) p += 3;
  return p;
}

/**
 * Elige un sonido para cada evento.
 * @param {Record<string, string | {material: string, accion: string, origen?: string}>} eventos  evento → etiqueta
 * @param {Array<{archivo: string, material: string, accion: string, origen?: string}>} banco
 * @param {Iterable<string>} [vetos]  archivos que no se eligen
 * @returns {Record<string, {archivo: string, material: string, accion: string, clase: string, puntos: number, comparte: boolean} | null>}
 */
export function elegir(eventos, banco, vetos = []) {
  const vetado = new Set(vetos);
  const lista = banco.filter((s) => !vetado.has(s.archivo));
  const evs = Object.keys(eventos).sort().map((nombre) => {
    const d = eventos[nombre], t = etiqueta(d);
    return { nombre, ...t, origen: (typeof d === "object" && d.origen) || origenDe(nombre) };
  });
  const tomados = new Set(), out = {};
  const mejor = (ev, evitar) => {
    let gana = null, gp = -1, gh = -1, ganaLibre = null, lp = -1, lh = -1;
    for (const s of lista) {
      const p = puntos(ev, s);
      if (p < 0) continue;
      const h = hash(ev.nombre + "|" + s.archivo);
      if (p > gp || (p === gp && h > gh)) { gana = s; gp = p; gh = h; }
      if (!evitar.has(s.archivo) && (p > lp || (p === lp && h > lh))) { ganaLibre = s; lp = p; lh = h; }
    }
    if (ganaLibre && lp === gp) return [ganaLibre, lp];     // uno libre igual de bueno: no se recicla
    return [gana, gp];
  };
  const propios = evs.filter((ev) => lista.some((s) => s.origen === ev.origen && s.accion === ev.accion));
  const ajenos = evs.filter((ev) => !propios.includes(ev));
  for (const vuelta of [propios, ajenos]) for (const ev of vuelta) {
    const [s, p] = mejor(ev, tomados);
    if (!s) { out[ev.nombre] = null; continue; }
    out[ev.nombre] = { archivo: s.archivo, material: ev.material, accion: ev.accion, clase: claseDe(ev.accion), puntos: p, comparte: tomados.has(s.archivo) };
    tomados.add(s.archivo);
  }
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
  /** @type {Array<{t: number, evento: string, clase: string, sonido: string | null, sono: boolean, motivo: string | null, fin?: number}>} */
  let registro = [];
  const efectos = [], ultimo = {}, cola = [], continuos = {};
  let aviso = null;
  const anotar = (r) => { registro.push(r); if (registro.length > ANILLO) registro.splice(0, registro.length - ANILLO); return r; };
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
    sonando() { limpiar(reloj()); return { efectos: efectos.length, aviso: aviso?.evento || null, cola: cola.length }; },
    registro: () => registro.slice(),
    vaciar() { registro = []; },
  };
}
