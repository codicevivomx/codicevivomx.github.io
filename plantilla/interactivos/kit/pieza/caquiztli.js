// Molde · Caquiztli: el sonido. La pieza dice qué suena con qué; el archivo, el volumen y si cabe los decide el motor.
//   "sonidos": { "mueve": { "perilla_N": "perilla.gira" }, "tope": { "perilla_N": "perilla.tope" }, "muesca": {}, "accion": { "elegir": "tarjeta.elige" },
//                "hechos": [{ "cuando": "quieto y lectura_N > 0", "suena": "resorte.para" }] }          los hechos suenan una vez, al empezar a cumplirse
// Qué se oye se escoge aquí mismo, «material · acción» (vocabulario: kit/caquiztli-nucleo.js; para oírlos, sala-sonidos/):
//   "sonidos": { "eventos": { "perilla.gira": "metal · girar", "perilla.tope": "metal · golpe" }, … }      sin «eventos», se buscan en kit/sonidos/eventos.js
//   "momentos": { "entra_al_agua": { "suena": "solido.entra" } }      un momento suena con SU fuerza: suave, bajito
import { compilar } from "../condicion.js";
import { callar, crearSonido } from "../caquiztli.js";

export const conCaquiztli = () => (/** @type {any} */ P) => {
  const { mueve = {}, tope = {}, muesca = {}, accion = {}, hechos = [] } = P.datos.sonidos || {}, momentos = Object.values(P.datos.momentos || {});
  const S = crearSonido({ pieza: P.id, eventos: P.datos.sonidos?.eventos, paso: () => P.motores.Tlamatini?.pasoActual() ?? null });
  const HECHOS = hechos.map((/** @type {any} */ h) => { const f = compilar(h.cuando); if (!f) P.problemas.push(`sonidos: no se entiende «${h.cuando}»`); return { f, suena: h.suena, ya: true }; });      // «ya»: lo que se cumple al abrir no suena
  const rangoDe = (/** @type {string} */ id) => { const v = (P.datos.variables || []).find((/** @type {any} */ x) => x.id === id); return P.motores.Maitl?.tacto.controles[id] ? P.motores.Maitl.rango(id) : (v?.max ?? 1) - (v?.min ?? 0) || 1; };
  return {
    nombre: "Caquiztli", S,
    control(/** @type {any} */ c) { if (mueve[c.id] && typeof c.v === "number" && c.motivo !== "reinicio") S.mueve(mueve[c.id], c.v - c.antes, rangoDe(c.id)); },
    tope(/** @type {string} */ id) { if (tope[id]) S.suena(tope[id]); },
    muesca(/** @type {string} */ id) { if (muesca[id]) S.suena(muesca[id]); },
    accion(/** @type {string} */ id) { if (accion[id]) S.suena(accion[id]); },
    momento(/** @type {any} */ m) { if (m.datos.suena) S.suena(m.datos.suena, { fuerza: Math.max(0.08, m.fuerza) }); },
    pausa(/** @type {boolean} */ si) { callar(si); },
    evaluar(/** @type {any} */ s) { for (const h of HECHOS) { const v = !!h.f?.(s); if (v && !h.ya) S.suena(h.suena); h.ya = v; } },
    revisar() {
      const hay = S.eventos().map((/** @type {string} */ e) => e.replace(`${P.id}/`, "")), pide = [mueve, tope, muesca, accion].flatMap((x) => Object.values(x)).concat([...hechos, ...momentos].map((/** @type {any} */ h) => h.suena).filter(Boolean));
      return pide.filter((e) => !hay.includes(e)).map((e) => `sonidos: «${e}» no está en "sonidos.eventos" ni en kit/sonidos/eventos.js`);
    },
  };
};
