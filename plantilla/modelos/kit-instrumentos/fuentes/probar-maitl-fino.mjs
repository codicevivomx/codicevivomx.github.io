// El grueso y el fino (kit/maitl-fino.js), sin Chrome: node plantilla/modelos/kit-instrumentos/fuentes/probar-maitl-fino.mjs
import { crearFino } from "../../../interactivos/kit/maitl-fino.js";
let mal = 0; const ok = (b, t, d = "") => { if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t}${d !== "" ? ` · ${JSON.stringify(d)}` : ""}`); };
const F = crearFino({ recorre: 0.0003, llega: -0.0003, acepta: 0.00015 }), L = [{ de: "4×", justo: 0.000034, primera: true }, { de: "10×", justo: 0.000018, corre: 0.0001 }, { de: "40×", justo: 0.000004, corre: 0.000055 }, { de: "100×", justo: 0.000002, corre: 0.00007 }];
ok(!F.revisa(L).length, "el microscopio de hoy cumple", F.revisa(L));
ok(F.revisa(L.map((l) => ({ ...l, corre: 0 }))).length === 3, "si todas las lentes enfocan en el mismo punto, avisa que no queda nada que hacer");
ok(F.revisa([L[0], { ...L[1], corre: 0.00016 }]).length === 1, "y si una se corre de más, avisa que el fino topa");
ok(crearFino({ recorre: 0.0003, llega: -0.0003, acepta: 0, alto: -0.0003 }).revisa(L).length >= 4, "con el alto de antes (a 0.3 mm), falla en todas las lentes");
for (const { de, justo, corre = 0 } of L) for (const g of [F.abajo - corre, F.arriba - corre]) {
  // un pulgar que no ve números: arrastra de 60 en 60 hacia el foco y se corrige al pasarse; eventos de 1 a 30 px
  for (const paso of [1, 7, 30]) {
    let m = F.llega, px = 0, brinco = false, dentro = 0; const rec = (x) => Math.max(-F.recorre, Math.min(F.recorre, x));
    for (; px < 1200 && dentro < 2; px += paso) { const f = g + m, s = -Math.sign(f) || 1; m = rec(m + F.avanza(f, s * paso, justo)); const f2 = g + m; if (Math.abs(f) > 2 * justo && f * f2 < 0 && Math.abs(f2) > 2 * justo) brinco = true; dentro = Math.abs(f2) <= justo ? dentro + 1 : 0; }
    ok(paso === 30 ? !brinco : dentro >= 1 && px <= 260 && !brinco, `${de}, grueso en ${(g * 1000).toFixed(2)} mm, de ${paso} en ${paso} px`, { px, falta_um: +((g + m) * 1e6).toFixed(1) });
  }
  let m = -g; const pasa = g + Math.max(-F.recorre, Math.min(F.recorre, m + F.avanza(0, 60, justo))), antes = g + Math.max(-F.recorre, Math.min(F.recorre, m + F.avanza(0, -60, justo)));
  ok(pasa > justo && antes < -justo, `${de}: se pasa de los dos lados y se puede regresar`, [pasa, antes].map((x) => +(x * 1e6).toFixed(1)));
}
ok(!F.alcanza(0.000299, 0.000004) && F.alcanza(0.00015, 0.000056), "avisa cuando ya no alcanza, antes de topar");
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
