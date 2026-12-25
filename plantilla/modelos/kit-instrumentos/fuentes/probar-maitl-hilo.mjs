// Maitl: el freno del agua y lo que cuelga de un hilo (kit/maitl-agua.js, kit/maitl-hilo.js). En node, sin navegador ni semáforo.
// uso: node probar-maitl-hilo.mjs [semilla = 20261224]
import { crearFreno, sumergido } from "../../../interactivos/kit/maitl-agua.js";
import { crearHilo } from "../../../interactivos/kit/maitl-hilo.js";
import { crearControles } from "../../../interactivos/kit/maitl-controles.js";
import { leerTacto } from "../../../interactivos/kit/tacto.js";
const SEMILLA = +(process.argv[2] || 20261224);
let mal = 0; const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const TUBO = { x: 0, radio_m: 0.0129, boca_m: 0.224, fondo_m: 0 }, PIEDRA = { id: "piedra", masa_g: 24, volumen_ml: 9, medio_m: 0.02, radio_m: 0.0108, y: 0.2475, limites: { x: [-0.06, 0.06], y: [0.02, 0.26] } };
const con = (mas = {}) => { const ev = []; const H = crearHilo({ ...PIEDRA, tubo: TUBO, agua: () => 0.1, alContacto: (c) => ev.push(c), ...mas }); return { H, ev, que: () => ev.map((c) => c.que) }; };
// baja la mano a `v` m/s durante `s` segundos
const baja = (H, v, s, dt = 1 / 60, ver = () => {}) => { for (let t = 0; t < s - 1e-9; t += dt) { H.arrastrar(0, -v * dt); H.paso(dt); ver(); } };
const deja = (H, s, dt = 1 / 60, ver = () => {}) => { let vivo = true; for (let t = 0; t < s - 1e-9; t += dt) { vivo = H.paso(dt); ver(); } return vivo; };

console.log("== 1 · el freno");
{
  const A = crearFreno({ masa_g: 24, volumen_ml: 9, radio_m: 0.0108 }), T = crearFreno({ masa_g: 24, volumen_ml: 9, radio_m: 0.0108, tubo_m: 0.0129 });
  ok(A.frena(0.3, 0, 0.1) === 0.3 && A.peso(0) === 1, "en el aire no frena y pesa lo suyo");
  ok(T.largo_m < A.largo_m / 3, `en el tubo frena más que en agua abierta (${(T.largo_m * 100).toFixed(1)} y ${(A.largo_m * 100).toFixed(1)} cm)`);
  ok(A.frena(0.3, 1, 0.05) < A.frena(0.3, 0.5, 0.05) && A.frena(-0.3, 1, 5) < 0 && Math.abs(A.frena(-0.3, 1, 5)) < 0.05, "frena más mientras más hondo, y nunca lo voltea");
  let v = 0.4; for (let i = 0; i < 8; i++) v = A.frena(v, 1, 0.025); ok(Math.abs(v - A.frena(0.4, 1, 0.2)) < 1e-12, "un paso de 0.2 s da lo mismo que ocho chicos");
  ok(A.peso(1) > 0.4 && A.peso(1) < 0.7 && !A.flota && crearFreno({ masa_g: 5, volumen_ml: 9 }).flota && crearFreno({ masa_g: 5, volumen_ml: 9 }).peso(1) === 0, "bajo el agua pesa menos; lo que flota no se hunde solo");
  ok(sumergido(0, 0.04, 0.02) === 0.5 && sumergido(0, 0.04, null) === 0, "qué parte está bajo el agua");
  let e = ""; try { crearFreno({ masa_g: 0 }); } catch (x) { e = x.message; } ok(/masa_g/.test(e), "sin masa no carga, y dice por qué");
}
console.log("== 2 · el tacto que le gustó a Gato (la física del prototipo de E) se conserva");
{
  // copia de fisica() de prototipos/e-probeta (cm), sin la ola ni el agua que sube
  const e = { y: 24.75, vy: 0, meta: 24.75 }, { H } = con(); let dif = 0, peor = 0;
  const paso = () => { for (let i = 0; i < 6; i++) { const w = e.y - 2 < 10 ? 7 : 11, dt = 1 / 360; e.vy += (w * w * (e.meta - e.y) - 2 * w * e.vy) * dt; e.y += e.vy * dt; } };
  for (let i = 0; i < 180; i++) { const v = i < 42 ? 0.25 : 0; e.meta -= v * 100 / 60; H.arrastrar(0, -v / 60); paso(); H.paso(1 / 60); dif = Math.abs(H.y * 100 - e.y); peor = Math.max(peor, dif); }
  ok(peor < 0.6 && dif < 0.05, `misma mano, misma respuesta: se apartan ${(peor * 10).toFixed(1)} mm a lo más y terminan igual (${(dif * 10).toFixed(2)} mm)`);
}
console.log("== 3 · se siente al entrar al agua, y avisa el contacto con su fuerza");
{
  const seco = con({ agua: () => null }), moj = con({ agua: () => 0.16 }); let brinco = 0, antes = 0, atras = 0;
  for (let i = 0; i < 54; i++) { for (const q of [seco, moj]) { q.H.arrastrar(0, -0.25 / 60); q.H.paso(1 / 60); } brinco = Math.max(brinco, Math.abs(moj.H.vy - antes)); antes = moj.H.vy; atras = Math.max(atras, moj.H.y - seco.H.y); }
  ok(atras > 0.015, `con la misma mano, en el agua se queda ${(atras * 1000).toFixed(0)} mm atrás`); ok(brinco < 0.08, `y sin saltos (${brinco.toFixed(3)} m/s por cuadro, a lo más)`);
  deja(moj.H, 1); const c = moj.ev[0]; ok(moj.que().join() === "entra_agua,hundido", `avisa una vez cada cosa: ${moj.que().join(", ")}`);
  ok(c.quien === "piedra" && c.con === "agua" && Math.abs(c.donde.y - 0.16) < 0.002 && c.masa_g === 24 && c.t > 0.3, `dice qué, con qué, dónde (${(c.donde.y * 100).toFixed(1)} cm) y cuándo (${c.t.toFixed(2)} s)`);
  const f = [0.06, 0.2, 0.6].map((v) => { const q = con(); for (let i = 0; i < 400 && !q.ev.length; i++) { q.H.arrastrar(0, -v / 60); q.H.paso(1 / 60); } return q.ev[0].fuerza; }); ok(f[0] < 0.25 && f[1] > f[0] * 2 && f[2] > f[1] * 1.4, `suave, normal y fuerte se distinguen (${f.map((v) => v.toFixed(2)).join(", ")})`);
  ok(moj.H.tension > 0.55 && moj.H.tension < 0.7, `quieto bajo el agua, el hilo carga menos (${moj.H.tension.toFixed(2)} de su peso)`);
  for (let i = 0; i < 60; i++) { moj.H.arrastrar(0, 0.004); moj.H.paso(1 / 60); } deja(moj.H, 1); ok(moj.que().at(-1) === "sale_agua" && Math.abs(moj.H.tension - 1) < 0.02, "al sacarlo avisa y vuelve a pesar");
}
console.log("== 4 · el hilo solo jala; el vidrio y la boca");
{
  const { H, que } = con(); let flojo = 0, a = 0, v = 0; H.llevar({ y: 0.05 }); deja(H, 0.3, 1 / 60, () => { a = Math.max(a, (v - H.vy) * 60); v = H.vy; flojo = Math.max(flojo, H.flojo); }); deja(H, 1);
  ok(a <= 9.9 && flojo > 0.1 && que().includes("tensa"), `bajando de golpe no cae más rápido que solo (${a.toFixed(1)} m/s²), el hilo queda flojo (${flojo.toFixed(2)}) y luego jala`);
  const S = con().H; baja(S, 0.3, 0.2); S.soltar(); const m = S.meta().y; ok(!deja(S, 3) && Math.abs(S.y - m) < 1e-3, "al soltar se queda colgado donde lo dejó la mano, y descansa");
  const c = con(); baja(c.H, 0.2, 0.1); c.H.cortar(); deja(c.H, 3); ok(c.que().at(-1) === "fondo" && Math.abs(c.H.y - 0.02) < 1e-6 && c.H.tension === 0, `si se corta el hilo, cae hasta el fondo (fuerza ${c.ev.at(-1).fuerza.toFixed(2)})`);
  c.H.tomar(); for (let i = 0; i < 60; i++) { c.H.arrastrar(0, 0.002); c.H.paso(1 / 60); } ok(c.H.y > 0.08, "y se puede volver a tomar");
  const p = con(); let g = 0; for (let i = 0; i < 12; i++) { p.H.arrastrar(0, 0.0005); p.H.arrastrar(0.004, 0); p.H.paso(1 / 60); g = Math.max(g, Math.abs(p.H.giro)); } p.H.soltar(); ok(g > 0.02 && !deja(p.H, 9) && Math.abs(p.H.giro) < 3e-3, `al mover la mano de lado se mece (${(g * 57.3).toFixed(1)}°) y termina quieto`);
  const q = con(); q.H.llevar({ x: 0.03, y: 0.258 }); deja(q.H, 2); q.H.llevar({ y: 0.05 }); let raro = 0; deja(q.H, 2, 1 / 60, () => { if (q.H.y - 0.02 < 0.224 - 1e-6 && Math.abs(q.H.x) > 0.0021 + 1e-6 && Math.abs(q.H.x) < 0.0237) raro++; }); ok(!raro, "desde la orilla no se mete en el vidrio");
  const r = con(); baja(r.H, 0.3, 0.45); let d = 0; for (let i = 0; i < 90; i++) { r.H.arrastrar(i % 30 < 15 ? 0.004 : -0.004, 0); r.H.paso(1 / 60); d = Math.max(d, Math.abs(r.H.x)); } ok(d <= 0.0021 + 1e-9 && r.que().includes("topa"), "dentro del tubo no atraviesa el vidrio: topa, y avisa");
}
console.log("== 5 · declarado en tacto.json, como control (en cm)");
{
  const hilo = { id: "hilo", tipo: "cuelga", min: 6.6, max: 24.7, masa_g: 24, medio_cm: 2 }, T = leerTacto({ version: 1, pieza: "probeta", controles: [hilo] }), ev = [], topes = [];
  const C = crearControles(T.controles, { alContacto: (c) => ev.push(c), alTope: (id, l) => topes.push(l), alDejarTope: (id, l) => topes.push(-10 * l) }); const u = () => Math.min(1, Math.max(0, (12 - (C.valor("hilo") - 2)) / 4));
  ok(C.valor("hilo") === 24.7 && C.ids.includes("hilo"), "empieza arriba"); C.tomar("hilo"); for (let i = 0; i < 120; i++) { C.empujar("hilo", -0.2); C.medio("hilo", { sumergido: u() }); C.paso(1 / 60); } for (let i = 0; i < 60; i++) C.paso(1 / 60);
  const e = C.estado("hilo"); ok(Math.abs(e.valor - 6.6) < 0.05 && e.tope === -1 && e.sumergido === 1 && e.tomado, `baja con la mano, se moja y llega a su tope (${e.valor.toFixed(2)} cm)`);
  ok(ev[0].que === "entra_agua" && ev[0].fuerza > 0 && topes.at(-1) === -1 && !ev.some((c) => c.que === "fondo"), "da el contacto con fuerza y el tope; sin fondo declarado, no dice que tocó fondo"); ok(C.revisar().length === 0, "revisar() sale limpio");
  C.ladear("hilo", 1); C.paso(1 / 60); ok(Math.abs(C.estado("hilo").giro) > 0.005, "ladear() lo mece"); const y = C.valor("hilo"); C.limites("hilo", 10, 24.7); C.paso(1 / 60); ok(C.valor("hilo") - y < 0.7, "si le mueven un tope, la mano lo lleva: no brinca");
  for (let i = 0; i < 120; i++) C.paso(1 / 60); ok(Math.abs(C.valor("hilo") - 10) < 0.05, "y llega"); const n = ev.length; C.soltar("hilo"); C.poner("hilo", 24.7, { motivo: "reinicio" }); ok(C.valor("hilo") === 24.7 && ev.length === n, "el reinicio lo regresa sin avisos");
  let err = ""; try { leerTacto({ version: 1, pieza: "x", controles: [{ ...hilo, medio_cm: 0 }] }); } catch (x) { err = x.message; } ok(/medio_cm/.test(err), "un dato que no sirve no carga, y dice cuál");
}
console.log("== 5b · el control, dentro de un tubo (pedido de E)");
{
  const d = { id: "hilo", tipo: "cuelga", min: 1, max: 24.7, masa_g: 24, medio_cm: 2, radio_cm: 1.08, tubo: { radio_cm: 1.32, boca_cm: 22.4 } }, lee = (o) => leerTacto({ version: 1, pieza: "probeta", controles: [{ ...d, ...o }] }), ev = [], C = crearControles(lee({}).controles, { alContacto: (c) => ev.push(c) });
  C.tomar("hilo"); let max = 0; for (let i = 0; i < 240; i++) { C.empujar("hilo", -0.2); C.ladear("hilo", i % 40 < 20 ? 0.6 : -0.6); C.medio("hilo", { sumergido: 0 }); C.paso(1 / 60); if (C.valor("hilo") < 20) max = Math.max(max, Math.abs(C.estado("hilo").giro)); }
  ok(max > 0.01 && max < 0.08, `dentro del tubo se mece poco (${max.toFixed(3)} rad)`); ok(ev.some((c) => c.que === "topa" && c.con === "tubo"), "y avisa cuando topa con el vidrio");
  ok(Math.abs(C.valor("hilo") - 2) < 0.05 && ev.some((c) => c.que === "fondo"), `llega al fondo del tubo, no a su min (${C.valor("hilo").toFixed(2)} cm)`); ok(C.revisar().length === 0, "revisar() sale limpio");
  let n = 0; for (const o of [{ tubo: { radio_cm: 1, boca_cm: 22 } }, { tubo: { radio_cm: 1.3 } }, { tubo: { radio_cm: 1.3, boca_cm: 22, x: 1 } }]) try { lee(o); } catch { n++; } ok(n === 3, "un tubo que no le queda, sin boca o con una clave de más no carga");
}
console.log("== 6 · igual a cualquier ritmo, y con 20000 gestos al azar");
{
  const fin = [30, 60, 120].map((hz) => { const { H } = con(); baja(H, 0.25, 0.6, 1 / hz); deja(H, 0.2, 1 / hz); return H.y; }); ok(Math.max(...fin) - Math.min(...fin) < 1.5e-3, `a 30, 60 y 120 cuadros termina igual (${fin.map((v) => (v * 1000).toFixed(1)).join(", ")} mm)`);
  let s = SEMILLA; const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; let nivel = 0.1; const { H, ev, que } = con({ agua: () => nivel }); let raro = 0, salto = 0, ya = H.y;
  for (let i = 0; i < 20000; i++) { const k = r(); if (k < 0.7) H.arrastrar((r() - 0.5) * 0.03, (r() - 0.5) * 0.05); else if (k < 0.75) H.soltar(); else if (k < 0.77) H.cortar(); else if (k < 0.8) H.tomar(); else if (k < 0.82) nivel = r() < 0.2 ? null : 0.05 + 0.12 * r(); const dt = r() < 0.05 ? 0.4 * r() : 1 / 60; H.paso(dt); if (![H.x, H.y, H.vy, H.giro, H.tension].every(Number.isFinite) || H.y < 0.02 - 1e-9 || H.y > 0.26 + 1e-9 || H.y - 0.02 < 0.224 - 1e-6 && Math.abs(H.x) > 0.0021 + 1e-6 && Math.abs(H.x) < 0.0237) raro++; salto = Math.max(salto, Math.abs(H.y - ya) / Math.min(dt, 0.1)); ya = H.y; }
  const n = (q) => que().filter((e) => e === q).length; ok(raro === 0, `nada raro ni fuera de lugar (${raro}); ${ev.length} avisos`); ok(salto < 3, `sin teletransportes (${salto.toFixed(2)} m/s a lo más)`); ok(Math.abs(n("entra_agua") - n("sale_agua")) <= 1, `entrar y salir van en pareja (${n("entra_agua")} y ${n("sale_agua")})`);
}
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
