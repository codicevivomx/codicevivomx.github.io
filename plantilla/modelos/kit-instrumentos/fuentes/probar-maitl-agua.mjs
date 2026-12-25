// Maitl: el agua y el aviso de contacto dentro del agarre (kit/maitl-nucleo.js: `aguas`, `alContacto`). En node, sin navegador ni semáforo.
// uso: node probar-maitl-agua.mjs [semilla = 20261224]
import { crearAgarre } from "../../../interactivos/kit/maitl-nucleo.js";
const SEMILLA = +(process.argv[2] || 20261224);
let mal = 0; const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const POZO = { id: "pecera", x: 0, z: 0, radio: 0.08, y: 0.15, fondo: 0 };
function mesa({ aguas = () => [POZO], y = 0, x = -0.2, plano = () => 0.2, mas = [] } = {}) {
  const ev = [], N = crearAgarre({ objetos: [{ id: "pesa", x, y, z: 0, radio: 0.012, forma: { tipo: "cilindro", radio: 0.012, alto: 0.03 }, masa_g: 60 }, ...mas], limites: { x: [-0.3, 0.3], z: [-0.2, 0.2], yMax: 0.35 }, plano, aguas, alContacto: (c) => ev.push(c),
    alCaer: (o, d) => ev.push({ que: "alCaer", rapidez: d.rapidez }) }); return { N, ev, o: N.objeto("pesa"), que: () => ev.map((c) => c.que) };
}
const correr = (N, s, dt = 1 / 60, ver = () => {}) => { for (let t = 0; t < s - 1e-9; t += dt) { N.paso(dt); ver(); } };

console.log("== 1 · en la mano");
{
  const tarda = (aguas) => { const { N, o, que } = mesa({ aguas }); N.tomar("pesa"); correr(N, 1); N.llevar(0, 0); correr(N, 1); N.altura(0.02); let t = 0; while (o.y > 0.021 && t < 5) { N.paso(1 / 60); t += 1 / 60; } return { t, que: que() }; };
  const seco = tarda(() => []), moj = tarda(() => [POZO]); ok(moj.t > seco.t * 1.25 && moj.t < seco.t * 1.8, `bajar lo mismo tarda más en el agua (${moj.t.toFixed(2)} contra ${seco.t.toFixed(2)} s)`); ok(moj.que.join() === "entra_agua,hundido" && !seco.que.length, "y avisa una vez cada cosa");
  const { N, o, ev } = mesa(); N.tomar("pesa"); correr(N, 1); N.llevar(0, 0); correr(N, 1); N.altura(0.05); let v = 0, brinco = 0, y = o.y; correr(N, 1, 1 / 60, () => { const w = (y - o.y) * 60; if (v) brinco = Math.max(brinco, Math.abs(w - v)); v = w; y = o.y; }); N.altura(0.25); correr(N, 1.5);
  const c = ev[0]; ok(c.quien === "pesa" && c.con === "pecera" && c.donde.y === 0.15 && c.fuerza > 0 && c.masa_g === 60 && ev.at(-1).que === "sale_agua", "dice qué, dónde, con qué fuerza, y también cuándo sale"); ok(N.revisar().length === 0, "nada quedó fuera de lugar");
}
console.log("== 2 · suelto");
{
  const cae = (aguas) => { const { N, ev, o, que } = mesa({ aguas, x: 0, y: 0 }); N.tomar("pesa"); N.altura(0.3); correr(N, 1.5); N.soltar(); let v = 0; correr(N, 2, 1 / 60, () => { v = Math.max(v, o.vcae || 0); }); return { v, ev, que: que(), o, N }; };
  const seco = cae(() => []), moj = cae(() => [POZO]); ok(moj.ev.find((c) => c.que === "cae").rapidez < seco.ev.find((c) => c.que === "cae").rapidez * 0.6, `llega al fondo más despacio (${moj.ev.find((c) => c.que === "cae").rapidez.toFixed(2)} contra ${seco.ev.find((c) => c.que === "cae").rapidez.toFixed(2)} m/s): no se rompe por una caída que no hubo`);
  ok(moj.que.join() === "sale_agua,entra_agua,hundido,alCaer,cae" && moj.o.estado === "quieto" && Math.abs(moj.o.y) < 1e-9, `en orden: ${moj.que.join(", ")}`); ok(moj.ev[1].fuerza === 1 && moj.ev[4].fuerza < seco.ev.at(-1).fuerza, "entra con todo y toca el fondo con menos fuerza");
  const y = [30, 60, 120].map((hz) => { const { N, ev } = mesa({ x: 0 }); N.tomar("pesa"); N.altura(0.3); correr(N, 1.5, 1 / hz); N.soltar(); correr(N, 2, 1 / hz); return ev.at(-1).rapidez; }); ok(Math.max(...y) / Math.min(...y) < 1.12, `a 30, 60 y 120 cuadros llega igual de rápido (${y.map((q) => q.toFixed(2)).join(", ")} m/s)`);
  const n = moj.ev.length; correr(moj.N, 1); moj.N.tomar("pesa"); correr(moj.N, 0.05); ok(moj.ev.length === n, "lo que ya estaba bajo el agua no vuelve a avisar que entró");
}
console.log("== 3 · dejar y topar");
{
  const { N, ev, que } = mesa({ aguas: () => [], plano: () => 0.12, mas: [{ id: "bloque", x: 0, y: 0, z: 0, radio: 0.03, forma: { tipo: "caja", ancho: 0.06, alto: 0.345, fondo: 0.35 }, masa_g: 900 }] });
  N.tomar("pesa"); correr(N, 1); N.llevar(0.2, 0); correr(N, 1.5); const t = ev.filter((c) => c.que === "topa"); ok(t.length === 1 && t[0].con === "bloque" && t[0].fuerza > 0.5, `topa una vez, dice con qué y qué tan fuerte (${t.map((c) => c.fuerza.toFixed(2))})`);
  N.llevar(-0.2, 0); correr(N, 1); N.altura(0); correr(N, 1); ok(que().at(-1) === "apoya" && ev.at(-1).con === "mesa", "al dejarlo dice «apoya» y dónde");
}
console.log("== 4 · 20000 gestos al azar, con el nivel que sube y baja");
{
  let s = SEMILLA; const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; let nivel = 0.15; const { N, o, ev, que } = mesa({ aguas: () => [{ ...POZO, y: nivel }] }); let raro = 0;
  for (let i = 0; i < 20000; i++) { const k = r(); if (k < 0.1) N.tomar("pesa"); else if (k < 0.3) N.llevar((r() - 0.5) * 0.3, (r() - 0.5) * 0.2); else if (k < 0.5) N.altura(r() * 0.3); else if (k < 0.55) N.soltar(); else if (k < 0.57) nivel = 0.05 + 0.15 * r(); N.paso(r() < 0.05 ? 0.1 * r() : 1 / 60); if (![o.x, o.y, o.z].every(Number.isFinite) || N.revisar().length) raro++; }
  const n = (q) => que().filter((e) => e === q).length; ok(!raro, `nada raro (${ev.length} avisos)`); ok(ev.filter((c) => c.fuerza !== undefined).every((c) => c.fuerza >= 0 && c.fuerza <= 1), "toda fuerza va de 0 a 1"); ok(n("entra_agua") > 100, `entró ${n("entra_agua")} veces y salió ${n("sale_agua")}`);
}
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
