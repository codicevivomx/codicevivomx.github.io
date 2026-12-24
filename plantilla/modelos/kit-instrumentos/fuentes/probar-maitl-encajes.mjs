// Maitl, etapa 5 (docs/maitl-tacto.md §9): encajes (meter, colgar, posar, enroscar), con tolerancia y con el motivo si algo no entra.
// En node, sin navegador ni semáforo. Corre sobre los datos del ejemplo (interactivos/maitl/mesas/encajes.json).
// uso: node probar-maitl-encajes.mjs [gestos del mono = 30000] [semilla = 20261224]
import { readFileSync } from "node:fs";
import { crearAgarre } from "../../../interactivos/kit/maitl-nucleo.js";
import { leerTacto, paraAgarre, leerEncaje } from "../../../interactivos/kit/tacto.js";
const GESTOS = +(process.argv[2] || 30000), SEMILLA = +(process.argv[3] || 20261224);
let mal = 0;
const ok = (c, t) => { if (!c) { mal++; console.log("  MAL", t); } else console.log("  ok ", t); };
const cerca = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol;
const DATOS = JSON.parse(readFileSync(new URL("../../../interactivos/maitl/mesas/encajes.json", import.meta.url), "utf8"));

function mesa({ ayuda = 1, cambio = (x) => x } = {}) {
  const T = leerTacto(cambio(structuredClone(DATOS))), A = paraAgarre(T), ev = [];
  const N = crearAgarre({ objetos: A.objetos, inventario: A.inventario, obstaculos: () => A.obstaculos, encajes: () => A.encajes, ayuda, mesa: { y: 0, valida: true, ...A.mesa }, limites: { x: [-0.29, 0.29], z: [-0.2, 0.22], yMax: 0.32 }, plano: () => 0.17,
    alPoner: (o, s) => ev.push(["poner", o.id, s?.id ?? "mesa"]), alCaer: (o, d) => ev.push(["caer", o.id, d.sup?.id ?? "mesa"]), alNegar: (o, m) => ev.push(["negar", o.id, m]),
    alEncajar: (o, e, d) => ev.push(["encaja", o.id, e.id, d]), alSalirEncaje: (o, e) => ev.push(["sale", o.id, e.id]), alRosca: (o, d) => ev.push(["rosca", o.id, d.tope, d]) });
  N.paso(1 / 60); return { N, ev, T };
}
const correr = (N, s = 2, dt = 1 / 60, ver = null) => { for (let t = 0; t < s; t += dt) { N.paso(dt); ver?.(); } };
const bien = (N, t) => { const r = N.revisar(); ok(r.length === 0, `${t}${r.length ? ` · ${r.join("; ")}` : ""}`); };
const tol = (ayuda) => 0.005 * ayuda + 1e-6;
const hay = (ev, ...q) => ev.some((e) => q.every((x, i) => e[i] === x));

console.log("== 1 · los datos se revisan al cargar");
{
  const da = (f) => { try { const d = structuredClone(DATOS); f(d); leerTacto(d); return ""; } catch (e) { return e.message; } };
  ok(/falta tol_mm/.test(da((d) => { delete d.encajes[0].tol_mm; })), "un encaje sin tolerancia no carga");
  ok(/falta fondo_mm/.test(da((d) => { delete d.encajes[0].fondo_mm; })), "«meter» sin fondo no carga");
  ok(/holgura no puede/.test(da((d) => { d.encajes[0].holgura_mm = 9; })), "más holgura que tolerancia no carga");
  ok(/entra por arriba/.test(da((d) => { d.encajes[3].eje = [1, 0, 0]; })), "«posar» de lado no carga");
  ok(/no está en objetos/.test(da((d) => { d.encajes[0].recibe = ["leche"]; })), "solo recibe cosas que existen");
  ok(leerEncaje(DATOS.encajes[2]).puntos.pesa[1] === 0.048, "leerEncaje sirve para los que da la página");
}
console.log("== 2 · meter");
{
  const { N, ev } = mesa(); bien(N, "la mesa abre bien puesta");
  ok(N.enEncaje("hoyo_uno") === "tubo" && N.enEncaje("rosca") === "tapa" && ev.filter((e) => e[0] === "encaja").every((e) => e[3].inicio), "lo que empieza en su encaje, ahí está desde el principio");
  const t = N.objeto("tubo"); N.tomar("tubo"); ok(hay(ev, "sale", "tubo", "hoyo_uno") && N.enEncaje("hoyo_uno") === null, "al tomarlo, sale");
  let de = 0; correr(N, 1, 1 / 60, () => { if (t.y < 0.062) de = Math.max(de, Math.hypot(t.x + 0.2, t.z + 0.03)); }); N.llevar(0, -0.03); ok(de <= 0.0011, "sale derecho: adentro no se mueve de lado");
  correr(N, 1); N.llevar(-0.2 + 0.004, -0.03 + 0.002); correr(N, 1.2); ok(cerca(t.x, -0.196, 1e-4), "arriba, a 4.5 mm, el hoyo no jala");
  const d0 = Math.hypot(t.x + 0.2, t.z + 0.03); let salto = 0, xa = t.x; N.altura(0); correr(N, 1.5, 1 / 60, () => { salto = Math.max(salto, Math.abs(t.x - xa)); xa = t.x; });
  const e = ev.findLast((q) => q[0] === "encaja"); ok(e[1] === "tubo" && e[2] === "hoyo_uno" && hay(ev, "poner", "tubo", "hoyo_uno") && t.tumbo.k === 0 && cerca(t.y, 0.008, 1e-4), `a ${(d0 * 1000).toFixed(1)} mm del eje entra al bajarlo y queda de pie`);
  ok(e[3].descuadre_m > 0.0005 && e[3].descuadre_m <= 0.001 + 1e-9 && salto < 0.003, `queda con su descuadre (${(e[3].descuadre_m * 1000).toFixed(2)} mm) y se acomoda sin brinco (${(salto * 1000).toFixed(2)} mm por cuadro)`); bien(N, "nada quedó encimado");
  // desalineado y ocupado
  N.tomar("tubo"); correr(N, 1); N.llevar(-0.2 + 0.009, -0.03); correr(N, 1); N.altura(0); correr(N, 1.5); ok(ev.at(-1).slice(0, 3).join() === "negar,tubo,desalineado" && N.mano?.id === "tubo", "a 9 mm no entra: «desalineado», y sigue en la mano");
  N.altura(0.17); correr(N, 1); N.llevar(-0.15, -0.03); correr(N, 1); N.altura(0); correr(N, 1.5); ok(ev.at(-1).slice(0, 3).join() === "negar,tubo,ocupado", "en el hoyo del otro tubo: «ocupado»");
  N.altura(0.17); correr(N, 1); N.llevar(-0.2, -0.03); correr(N, 1); N.soltar(); correr(N, 1); ok(N.enEncaje("hoyo_uno") === "tubo" && hay(ev, "caer", "tubo", "hoyo_uno"), "soltado arriba de su hoyo, cae adentro"); bien(N, "nada quedó encimado");
  // soltarlo perdona lo mismo que bajarlo con la mano, a cualquier ritmo de cuadros; fuera de la tolerancia, no
  for (const [dx, dz, ayuda, entra] of [[0.0025, 0, 1, true], [0.004, 0.002, 1, true], [0.007, 0, 1.5, true], [0.0095, 0, 1, false]]) {
    const r = [1 / 60, 1 / 30, 1 / 12, 0.25].map((dt) => { const q = mesa({ ayuda }), Q = q.N, u = Q.objeto("tubo"); let salto = 0, xa = 0, za = 0;
      Q.tomar("tubo"); correr(Q, 1.2, dt); Q.altura(0.17); correr(Q, 1.2, dt); Q.llevar(-0.2 + dx, -0.03 + dz); correr(Q, 1.5, dt); xa = u.x; za = u.z; Q.soltar();
      correr(Q, 1.5, dt, () => { salto = Math.max(salto, Math.hypot(u.x - xa, u.z - za)); xa = u.x; za = u.z; });
      return (Q.enEncaje("hoyo_uno") === "tubo") === entra && (!entra || salto <= tol(ayuda)) && Q.revisar().length === 0; });
    ok(r.every(Boolean), `soltado a ${(Math.hypot(dx, dz) * 1000).toFixed(1)} mm del centro${ayuda > 1 ? " en el cel" : ""}, ${entra ? "cae adentro" : "no entra"} a 60, 30, 12 y 4 cuadros por segundo (${r})`);
  }
  const c = mesa({ ayuda: 1.5 }), k = c.N; k.tomar("tubo"); correr(k, 1); k.llevar(-0.2 + 0.007, -0.03); correr(k, 1); k.altura(0); correr(k, 1.5); ok(k.enEncaje("hoyo_uno") === "tubo", "en el cel (ayuda 1.5) entra a 7 mm");
}
console.log("== 3 · colgar");
{
  const { N, ev } = mesa(), p = N.objeto("pesa"); N.tomar("pesa"); N.altura(0.165 - 0.048); correr(N, 1); N.llevar(0.12, -0.08); correr(N, 1.2); N.llevar(0.077, -0.08); correr(N, 1.2);
  ok(p.entra === "gancho", "llega de frente al gancho y la argolla entra"); N.altura(0.05); correr(N, 1); ok(N.enEncaje("gancho") === "pesa" && !N.mano && cerca(p.y, 0.117, 2e-3), `al bajarla se queda colgada (base a ${(p.y * 100).toFixed(1)} cm)`); correr(N, 2); ok(N.enEncaje("gancho") === "pesa", "y ahí sigue"); bien(N, "nada quedó encimado");
  N.tomar("pesa"); ok(hay(ev, "sale", "pesa", "gancho"), "al tomarla sale del gancho"); N.llevar(0.13, -0.08); correr(N, 1); N.llevar(0.13, 0.02); correr(N, 1);
  // de lado: chueco
  N.altura(0.117); N.llevar(0.077, 0.0); correr(N, 1); N.llevar(0.077, -0.08); correr(N, 1.2); ok(hay(ev, "negar", "pesa", "chueco") && !N.enEncaje("gancho"), "llegando de lado no entra: «chueco»"); N.soltar(); correr(N, 1.5); ok(!N.enEncaje("gancho"), "y soltarla ahí no la cuelga"); bien(N, "nada quedó encimado");
}
console.log("== 3b · pinzar: el tubo en la pinza del soporte, entra de frente y no se acuesta");
{
  const { N, ev } = mesa({ cambio: (d) => { d.encajes.push({ id: "pinza", tipo: "pinzar", recibe: { tubo: [0, 0.1, 0] }, en: [0.1, 0.16, 0], eje: [0, 0, 1], tol_mm: 8, tol_grados: 50 }); return d; } }), t = N.objeto("tubo");
  N.tomar("tubo"); correr(N, 1); N.llevar(0.1, 0.06); correr(N, 1.5); N.altura(0.063); correr(N, 1); N.llevar(0.1, 0.002); correr(N, 1.2); N.soltar(); correr(N, 1.5);
  ok(N.enEncaje("pinza") === "tubo" && t.tumbo.k === 0 && cerca(t.y, 0.06, 2e-3), `queda en la pinza, de pie y en el aire (fondo a ${(t.y * 1000).toFixed(1)} mm)`); bien(N, "nada quedó encimado");
  N.tomar("tubo"); ok(hay(ev, "sale", "tubo", "pinza"), "al tomarlo sale"); correr(N, 0.3); N.llevar(0.1, 0.08); correr(N, 1.5); N.altura(0); correr(N, 2); ok(!N.enEncaje("pinza") && t.tumbo.k === 1, "y en la mesa se acuesta");
}
console.log("== 4 · posar y enroscar");
{
  const { N, ev } = mesa(), t = N.objeto("tapa"), c = N.objeto("capsula"); N.tomar("capsula"); correr(N, 1); N.llevar(-0.04 + 0.006, 0.01); correr(N, 1.2); N.altura(0); correr(N, 1.5);
  ok(N.enEncaje("aro") === "capsula" && Math.hypot(c.x + 0.04, c.z - 0.01) > 0.001 && Math.hypot(c.x + 0.04, c.z - 0.01) <= 0.0031, "la cápsula queda en su aro, un poco corrida, como la dejaron");
  ok(t.rosca === 540 && !N.tomar("tapa") && ev.at(-1)[2] === "enroscado", "la tapa empieza apretada y así no se quita: «enroscado»");
  N.enroscar("tapa", 90); ok(t.rosca === 540, "más apretada no se puede"); const y0 = t.y; for (let i = 0; i < 30; i++) N.enroscar("tapa", -20);
  ok(t.rosca === 0 && cerca(t.y - y0, 0.0045) && ev.filter((e) => e[0] === "rosca" && e[2] === "suelto").length === 1, "aflojarla 1.5 vueltas la sube 4.5 mm y avisa una vez");
  ok(N.tomar("tapa"), "ya suelta, se toma"); correr(N, 1); N.llevar(0.17 + 0.003, 0.08); correr(N, 1); N.altura(0); correr(N, 1.5); ok(N.enEncaje("rosca") === "tapa" && t.rosca === 0 && cerca(t.x, 0.17, 1e-4), "puesta otra vez, queda suelta y al centro");
  for (let i = 0; i < 30; i++) N.enroscar("tapa", 20); ok(t.rosca === 540 && cerca(t.y, 0.075, 1e-6) && ev.at(-1)[2] === "apretado", "y al apretarla llega a su tope"); bien(N, "nada quedó encimado");
  while (N.enroscar("tapa", -90)); N.tomar("tapa"); correr(N, 1); N.soltar(); correr(N, 1.5); ok(N.enEncaje("rosca") === "tapa" && t.rosca === 0, "soltada arriba del frasco, cae en su cuello"); bien(N, "nada quedó encimado");
}
console.log(`== 5 · mono: ${GESTOS} gestos al azar (semilla ${SEMILLA})`);
{
  const corre = () => {
    let s = SEMILLA >>> 0; const azar = () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const uno = (l) => l[Math.floor(azar() * l.length)], entre = (a, b) => a + azar() * (b - a);
    const { N, ev } = mesa({ ayuda: 1.5 }), IDS = DATOS.inventario.map((r) => r.id), fallas = [], dentro = new Map(), cuenta = {}; let h = 0, k = 0, g = "";
    const paso = (dt) => N.paso(dt);
    for (; k < GESTOS && fallas.length < 5; k++) {
      g = uno(["tomar", "tomar", "a_encaje", "a_encaje", "a_encaje", "llevar", "altura", "poner", "poner", "soltar", "soltar", "pasos", "rosca", "gancho", "orilla", "cancelar", "reiniciar"]);
      try {
        const m = N.mano;
        if (g === "tomar") N.tomar(uno(IDS)); else if (g === "llevar") N.llevar(entre(-0.29, 0.29), entre(-0.2, 0.22)); else if (g === "altura") N.altura(entre(-0.02, 0.33));
        else if (g === "a_encaje" && m) { const e = DATOS.encajes.filter((q) => (Array.isArray(q.recibe) ? q.recibe : Object.keys(q.recibe)).includes(m.id)), q = uno(e); N.altura(entre(0.1, 0.25)); N.llevar(q.en[0] + entre(-0.015, 0.015), q.en[2] + entre(-0.015, 0.015)); for (let i = 0; i < 25; i++) paso(1 / 30); if (azar() < 0.7) { N.altura(0); for (let i = 0; i < 30; i++) paso(1 / 30); } }
        else if (g === "gancho") { if (!m) N.tomar("pesa"); if (N.mano?.id === "pesa") { N.altura(0.117 + entre(-0.006, 0.006)); N.llevar(0.12, -0.08 + entre(-0.02, 0.02)); for (let i = 0; i < 25; i++) paso(1 / 30); N.llevar(0.075 + entre(0, 0.006), -0.08 + entre(-0.004, 0.004)); for (let i = 0; i < 20; i++) paso(1 / 30); if (azar() < 0.5) N.altura(0.02); else N.soltar(); for (let i = 0; i < 20; i++) paso(1 / 30); } }
        else if (g === "poner") { N.altura(0); for (let i = 0; i < 40; i++) paso(1 / 30); } else if (g === "soltar") { N.soltar(); for (let i = 0; i < 10; i++) paso(1 / 30); } else if (g === "pasos") for (let i = 0; i < 20; i++) paso(entre(0.004, 0.05));
        else if (g === "rosca") N.enroscar("tapa", uno([-1, 1]) * entre(100, 700)); else if (g === "orilla" && m && azar() < 0.4) { N.altura(0.15); N.llevar(uno([-0.28, 0.28]), entre(-0.2, 0.2)); for (let i = 0; i < 25; i++) paso(1 / 30); N.soltar(); }
        else if (g === "cancelar" && azar() < 0.2) N.cancelar(); else if (g === "reiniciar" && azar() < 0.05) { N.cancelar(); for (const r of DATOS.inventario) N.colocar(r.id, { x: r.casa[0], y: r.casa[1], z: r.casa[2], sobre: "mesa" }, { motivo: "reinicio" }); paso(1 / 60); }
      } catch (e) { fallas.push(`gesto ${k} (${g}) tronó: ${e.stack.split("\n").slice(0, 3).join(" ")}`); }
      const r = N.revisar(); if (r.length) fallas.push(`gesto ${k} (${g}): ${r.slice(0, 3).join("; ")}`);
      for (const e of ev.splice(0)) { if (e[0] === "encaja") { cuenta[e[2]] = (cuenta[e[2]] || 0) + 1; if (dentro.has(e[1])) fallas.push(`gesto ${k} (${g}): ${e[1]} encaja dos veces sin salir`); dentro.set(e[1], e[2]); } if (e[0] === "sale") { if (dentro.get(e[1]) !== e[2]) fallas.push(`gesto ${k} (${g}): ${e[1]} sale de ${e[2]} sin haber entrado`); dentro.delete(e[1]); } if (e[0] === "negar") cuenta[e[2]] = (cuenta[e[2]] || 0) + 1; }
      for (const o of N.objetos()) h = (Math.imul(h, 31) + Math.round(o.x * 1e6) + Math.round(o.y * 1e6) * 7 + Math.round(o.z * 1e6) * 13) | 0;
    }
    return { fallas, h, cuenta };
  };
  const a = corre(), b = corre(); for (const f of a.fallas) console.log("    ·", f);
  console.log("   ", Object.entries(a.cuenta).map(([k, v]) => `${k} ${v}`).join(" · "));
  ok(!a.fallas.length, "nada encimado, flotando ni perdido; cada «encaja» con su «sale»"); ok(["hoyo_uno", "hoyo_dos", "gancho", "aro", "rosca", "desalineado", "ocupado", "chueco", "enroscado"].every((k) => a.cuenta[k] > 5), "el mono sí usó los cinco encajes y vio los cuatro motivos"); ok(a.h === b.h, "misma semilla, mismas posiciones (determinista)");
}
console.log("== 6 · costo");
{
  const { N } = mesa(); N.tomar("tubo"); const tandas = []; for (let t = 0; t < 9; t++) { const t0 = performance.now(); for (let k = 0; k < 800; k++) { if (k % 40 === 0) N.llevar(0.2 * Math.sin(k + t), 0.1 * Math.cos(k * 1.7)); N.paso(1 / 60); } tandas.push((performance.now() - t0) / 800); }
  const ms = tandas.sort((x, y) => x - y)[4]; ok(ms < 0.1, `un paso con cinco encajes cuesta ${ms.toFixed(4)} ms (mediana de 9 tandas; tope 0.1)`);
}
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN");
process.exit(mal ? 1 : 0);
