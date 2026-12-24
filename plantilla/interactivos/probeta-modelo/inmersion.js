// Lo que pasa cuando algo entra al agua. PROVISIONAL: aquí viven juntas dos cosas que ya se pidieron a los motores y que saldrán de este
// archivo cuando lleguen, con los mismos nombres:
//   · Ollin (D): cuánto desplaza un objeto según su forma y cuánto se ha metido → nivel_mL, sumergido, cubierto, y el aviso «entra al agua».
//   · Maitl (A): el objeto colgado de un hilo, con su peso, y el freno que se siente al entrar.
// Un «momento» es { que, donde, fuerza: 0…1 }. Lo dice quien lo sabe y todos responden en el mismo cuadro: dibujo, sonido, vibración y guía.
import { vibrar } from "../kit/sonido.js";
import { CM_POR_ML } from "./agua.js";

const G = 981, HILO_CM = 12, PASO = 0.003, limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const enPerfil = (p, h) => { if (h <= 0) return 0; for (let i = 1; i < p.length; i++) if (h <= p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (h - p[i - 1][0]) / (p[i][0] - p[i - 1][0]); return p.at(-1)[1]; };

export const conInmersion = () => (/** @type {any} */ P) => {
  const COSAS = Object.fromEntries(P.datos.mesa.cosas.map((c) => [c.id, { ...c, total: c.con.perfil.at(-1)[1], y: P.E["hilo_" + c.id], vy: 0, giro: 0, vg: 0, mL: c.con.agua_mL, sumergido: 0, dentro: false }]));
  P.momento = (m) => {
    const d = P.datos.momentos[m.que]; if (d?.suena) P.motores.Caquiztli?.S.suena(d.suena, { fuerza: limitar(m.fuerza, 0.08, 1) });
    if (d?.vibra && m.fuerza > 0.1) vibrar(Math.round(d.vibra * (0.4 + 0.6 * m.fuerza)));
    for (const c of Object.values(P.motores)) /** @type {any} */ (c).momento?.(m);
  };
  // la forma solo dice cuántos mL quedan bajo una altura; como el agua sube al meter el objeto, el nivel se busca repitiendo la cuenta
  function nivelar(c) { let mL = c.con.agua_mL; const base = c.y + c.abajo_cm; for (let i = 0; i < 6; i++) mL = c.con.agua_mL + enPerfil(c.con.perfil, mL * CM_POR_ML - base); c.mL = mL; c.sumergido = (mL - c.con.agua_mL) / c.total; }
  function avanza(c, dt) {
    const meta = P.E["hilo_" + c.id], agua = c.sumergido > 0, w = agua ? 7 : 11, antes = c.vy;
    c.vy += (w * w * (meta - c.y) - 2 * w * c.vy) * dt; c.y += c.vy * dt;                           // sigue a la mano con su peso; dentro del agua, más lento
    c.vg += (-(G / HILO_CM) * c.giro - (agua ? 6 : 1.2) * c.vg) * dt; c.giro += c.vg * dt;
    if (Math.abs(c.giro) > 0.07) { const golpe = Math.abs(c.vg); c.giro = Math.sign(c.giro) * 0.07; c.vg *= -0.3; if (golpe > 0.35 && c.y + c.abajo_cm < 22) P.momento({ que: "topa", donde: c.id, fuerza: limitar(golpe / 2, 0, 1) }); }
    nivelar(c); c.tiron = c.vy - antes;
    const base = c.y + c.abajo_cm, nivel = c.mL * CM_POR_ML;
    if (!c.dentro && base < nivel) { c.dentro = true; P.momento({ que: "entra_al_agua", donde: c.id, fuerza: limitar(-c.vy / 24, 0.06, 1) }); }
    else if (c.dentro && base > nivel + 0.15) { c.dentro = false; P.momento({ que: "sale_del_agua", donde: c.id, fuerza: 0.3 }); }
  }
  const visibles = () => P.datos.escenas[P.E.escena].map((id) => COSAS[id]);
  return {
    nombre: "Ollin", COSAS, visibles,
    /** el dedo la movió de lado */ ladear(id, dx) { COSAS[id].vg += dx; },
    paso(ms) { const dt = Math.min(ms, 50) / 1000, n = Math.ceil(dt / PASO); for (const c of visibles()) for (let i = 0; i < n; i++) avanza(c, dt / n); },
    estado() {
      const s = {}; for (const c of Object.values(COSAS)) { const arriba = c.y + c.arriba_cm; s["nivel_" + c.id] = c.mL; s["dentro_" + c.id] = c.dentro; s["cubierto_" + c.id] = c.sumergido > 0.999 && arriba < c.mL * CM_POR_ML - 0.1; s["calmado_" + c.id] = Math.abs(c.vy) < 1.2; } return s;
    },
    reinicio() { for (const c of Object.values(COSAS)) { Object.assign(c, { y: P.E["hilo_" + c.id], vy: 0, giro: 0, vg: 0, dentro: false }); nivelar(c); } },
  };
};
