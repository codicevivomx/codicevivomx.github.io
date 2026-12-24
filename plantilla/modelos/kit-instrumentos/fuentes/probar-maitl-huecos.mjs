// Maitl, etapa 3 (docs/maitl-tacto.md §9): huecos, formas compuestas y giradas, objetos acostados, lo mal apoyado y lo que
// se sale de la mesa. En node, sin navegador ni semáforo. Corre sobre los datos del ejemplo (interactivos/maitl/mesas/huecos.json).
// uso: node probar-maitl-huecos.mjs [gestos del mono = 30000] [semilla = 20261224]
import { readFileSync } from "node:fs";
import { crearAgarre } from "../../../interactivos/kit/maitl-nucleo.js";
import { solido, tocan, cabe, apoyoEn, acostada, sacarPunto, cadaParte } from "../../../interactivos/kit/formas.js";
import { leerTacto, paraAgarre } from "../../../interactivos/kit/tacto.js";
const GESTOS = +(process.argv[2] || 30000), SEMILLA = +(process.argv[3] || 20261224);
let mal = 0;
const ok = (c, t) => { if (!c) { mal++; console.log("  MAL", t); } else console.log("  ok ", t); };
const cerca = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol;
const DATOS = JSON.parse(readFileSync(new URL("../../../interactivos/maitl/mesas/huecos.json", import.meta.url), "utf8"));

function mesa(cambio = (x) => x, extra = {}) {
  const T = leerTacto(cambio(structuredClone(DATOS))), A = paraAgarre(T), ev = [];
  const N = crearAgarre({ objetos: A.objetos, inventario: A.inventario, obstaculos: () => A.obstaculos, mesa: { y: 0, valida: true, ...A.mesa }, limites: { x: [-0.27, 0.27], z: [-0.21, 0.23], yMax: 0.32 }, plano: () => 0.2,
    alPoner: (o, s, d) => ev.push(["poner", o.id, s?.id ?? "mesa", d.rapidez]), alCaer: (o, d) => ev.push(["caer", o.id, d.sup?.id ?? "mesa", d.rapidez]), alNegar: (o, m) => ev.push(["negar", o.id, m]), alSalirse: (o) => { ev.push(["salirse", o.id]); }, ...extra });
  N.paso(1 / 60);
  return { N, ev, T };
}
const correr = (N, s = 2, dt = 1 / 60) => { for (let t = 0; t < s; t += dt) N.paso(dt); };
const lleva = (N, id, x, z, h = 0.2) => { if (N.mano?.id !== id) N.tomar(id); N.altura(h); correr(N, 0.6); N.llevar(x, z); correr(N, 1.2); };
const deja = (N) => { N.altura(0); correr(N, 1.5); };
const bien = (N, t) => { const r = N.revisar(); ok(r.length === 0, `${t}${r.length ? ` · ${r.join("; ")}` : ""}`); };

console.log("== 1 · formas: huecos, giros y figuras compuestas");
{
  const vaso = solido({ id: "v", x: 0, y: 0, z: 0, forma: { tipo: "cilindro", radio: 0.04, alto: 0.1, hueco: { radio: 0.036, piso: 0.004 } } }), bola = solido({ forma: { tipo: "cilindro", radio: 0.01, alto: 0.02 } });
  ok(!tocan(bola, 0.02, 0.01, 0, vaso) && tocan(bola, 0.028, 0.01, 0, vaso) && tocan(bola, 0, 0.001, 0, vaso), "dentro del vaso no choca; con la pared y con el piso, sí");
  ok(cabe(bola, 0.02, 0, vaso) && !cabe(bola, 0.03, 0, vaso), "cabe solo si toda su huella entra en el hueco");
  ok(cerca(apoyoEn(bola, 0, 0.05, 0, vaso), 0.004) && cerca(apoyoEn(bola, 0.03, 0.12, 0, vaso), 0.1) && apoyoEn(bola, 0.2, 0.12, 0, vaso) === -Infinity, "se apoya en el piso del hueco; encima del borde, en el borde; afuera, en nada");
  const placa = solido({ x: 0, y: 0.06, z: 0, forma: { tipo: "caja", ancho: 0.1, alto: 0.008, fondo: 0.05, hueco: { radio: 0.012 } } });
  ok(!tocan(bola, 0, 0.05, 0, placa) && apoyoEn(bola, 0, 0.1, 0, placa) === -Infinity, "un hueco sin piso es un hoyo: lo que cabe lo atraviesa y no se apoya ahí");
  const larga = solido({ x: 0, y: 0, z: 0, forma: { tipo: "caja", ancho: 0.2, alto: 0.02, fondo: 0.02, giro: 90 } });
  ok(tocan(bola, 0, 0, 0.09, larga) && !tocan(bola, 0.09, 0, 0, larga), "una caja girada 90° choca a lo largo de z, no de x");
  const g45 = solido({ forma: { tipo: "caja", ancho: 0.2, alto: 0.02, fondo: 0.02, giro: 45 } }), cubo = solido({ forma: { tipo: "caja", ancho: 0.02, alto: 0.02, fondo: 0.02 } });
  ok(tocan(cubo, 0.06, 0, -0.06, g45) && !tocan(cubo, 0.06, 0, 0.06, g45), "el giro es el de three (rotation.y): a 45° va hacia +x y −z");
  const soporte = solido({ forma: [{ tipo: "caja", ancho: 0.1, alto: 0.01, fondo: 0.1 }, { tipo: "cilindro", radio: 0.005, alto: 0.3, en: [0, 0.01, 0] }] }); let n = 0; cadaParte(soporte, 0, 0, 0, () => n++);
  ok(n === 2 && cerca(soporte.alto, 0.31), "una forma compuesta mide lo de todas sus figuras");
  const t = acostada(solido({ forma: { tipo: "capsula", radio: 0.01, alto: 0.15 } }), 0);
  ok(cerca(t.alto, 0.02) && cerca(t.partes[0].dx, 0.075) && cerca(t.partes[0].hx, 0.075), "acostada: su base queda en su lugar y el cuerpo va hacia su rumbo");
  const p = [0.05, 0.005, -0.05]; ok(sacarPunto(p, 0.01, [g45], 0) && !tocan(solido({ forma: { tipo: "cilindro", radio: 0.009, alto: 0.018 } }), p[0], Math.max(0, p[1] - 0.009), p[2], g45), "la cámara también sale de una caja girada");
}
console.log("== 2 · los datos se revisan al cargar");
{
  const da = (f) => { try { const d = structuredClone(DATOS); f(d); leerTacto(d); return ""; } catch (e) { return e.message; } };
  ok(/hueco no sirve/.test(da((d) => { d.objetos.vaso.forma.hueco.radio = 0.05; })), "un hueco más ancho que su vaso no carga");
  ok(/hueco no sirve/.test(da((d) => { d.objetos.vaso.forma.hueco.piso = 0.2; })), "un piso más grueso que el vaso, tampoco");
  ok(/no está en objetos/.test(da((d) => { d.objetos.vaso.recibe = ["leche"]; })), "recibe solo nombra objetos que existen");
  ok(/fuera de la mesa/.test(da((d) => { d.inventario[0].casa = [0.5, 0, 0]; })), "una casa fuera de la mesa no carga");
  ok(/no se conoce «ueco»/.test(da((d) => { d.objetos.vaso.forma.ueco = {}; })), "un dato mal escrito se dice, no se ignora");
}
console.log("== 3 · dentro de un recipiente");
{
  const { N, ev } = mesa();
  bien(N, "la mesa abre bien puesta");
  lleva(N, "canica", -0.1, 0.05); deja(N);
  ok(ev.at(-1).slice(0, 3).join() === "poner,canica,vaso" && cerca(N.objeto("canica").y, 0.004), "la canica se deja dentro del vaso, en su piso");
  lleva(N, "cubo", -0.115, 0.05); N.soltar(); correr(N, 1);
  ok(N.objeto("cubo").sobre === "vaso" || N.objeto("cubo").sobre === "canica", `el cubo soltado arriba cae adentro (sobre ${N.objeto("cubo").sobre})`);
  bien(N, "las dos cosas adentro, sin encimarse");
  const antes = ["canica", "cubo"].map((i) => N.objeto(i).x - N.objeto("vaso").x);
  const solo = N.objeto("vaso").masa; lleva(N, "vaso", 0.0, -0.1);
  ok(N.objeto("canica").estado === "dentro" && cerca(N.masaDe(N.objeto("vaso")), solo + 10), "al cargar el vaso, lo de adentro va con él y pesa");
  ok(["canica", "cubo"].every((i, k) => cerca(N.objeto(i).x - N.objeto("vaso").x, antes[k], 1e-9)), "y conserva su lugar en el vaso");
  deja(N); correr(N, 1);
  ok(N.mano === null && N.objeto("canica").estado === "quieto" && N.objeto("canica").sobre === "vaso", "al dejar el vaso, lo de adentro queda quieto dentro de él");
  bien(N, "después de mover el vaso lleno");
  N.tomar("canica"); N.altura(0.2); correr(N, 1); ok(N.mano?.id === "canica" && N.objeto("canica").y > 0.15, "la canica sale del vaso por arriba");
  N.llevar(0.08, 0.1); correr(N, 1); N.altura(0); correr(N, 1.5); bien(N, "y se deja en otro lado");
}
{
  const { N } = mesa(); lleva(N, "canica", -0.1, 0.05); deja(N); lleva(N, "vaso", -0.1, 0.0); N.soltar(); correr(N, 1.5);
  ok(N.objeto("vaso").estado === "quieto" && N.objeto("canica").estado === "quieto" && cerca(N.objeto("canica").y - N.objeto("vaso").y, 0.004, 1e-6), "soltar el vaso lleno: caen juntos y lo de adentro sigue adentro"); bien(N, "vaso lleno que cayó");
  N.tomar("canica"); N.altura(0.03); correr(N, 0.5); const x0 = N.objeto("canica").x; N.llevar(0.05, 0.0); let toco = false;
  for (let i = 0; i < 90; i++) { N.paso(1 / 60); const c = N.objeto("canica"), v = N.objeto("vaso"); cadaParte(v.pie, v.x, v.y, v.z, (s) => { if (tocan(c.f, c.x, c.y, c.z, s)) toco = true; }); }
  ok(!toco && N.objeto("canica").x > x0 + 0.1, "sacarla de lado: sube por la pared y cruza el borde; nunca la atraviesa");
}
console.log("== 4 · lo que no se para solo se acuesta");
{
  const { N, ev } = mesa(), t = N.objeto("termometro"), tu = N.objeto("tubo");
  ok(t.f !== t.pie && t.tumbo.k === 1 && cerca(t.tumbo.rumbo, 4 * Math.PI / 180, 1e-9), "el termómetro empieza acostado en su casa, hacia su rumbo");
  ok(tu.f === tu.pie && tu.sobre === "gradilla", "el tubo, metido en su gradilla, empieza de pie");
  N.tomar("termometro"); correr(N, 0.5);
  ok(t.f === t.pie && t.tumbo.k === 0, "en la mano se endereza");
  N.llevar(-0.09, 0.13); correr(N, 1); deja(N);
  ok(ev.at(-1)[1] === "termometro" && t.estado === "quieto" && t.f !== t.pie && t.y === 0, "al dejarlo en la mesa se tumba y queda acostado"); bien(N, "termómetro acostado");
  lleva(N, "termometro", -0.1, 0.05); deja(N);
  ok(t.sobre === "vaso" && t.f === t.pie, "dentro del vaso se queda de pie"); bien(N, "termómetro en el vaso");
  N.tomar("termometro"); N.altura(0.25); correr(N, 1); N.llevar(0.0, 0.02); correr(N, 1); N.soltar(); correr(N, 1.5);
  ok(t.f !== t.pie, "soltado en el aire también acaba acostado"); bien(N, "termómetro que cayó");
  lleva(N, "tubo", 0.0, 0.1, 0.25); deja(N); ok(tu.f !== tu.pie, "el tubo fuera de su gradilla se acuesta"); bien(N, "tubo acostado");
}
{
  const { N } = mesa(), b = N.objeto("botella");
  lleva(N, "botella", 0.0, -0.05); deja(N); ok(b.f === b.pie, "«cualquiera»: puesta con cuidado se queda de pie");
  lleva(N, "botella", 0.0, -0.05); N.soltar(); correr(N, 1.5); ok(b.f !== b.pie && b.estado === "quieto", "soltada desde 20 cm se vuelca"); bien(N, "botella volcada");
}
{
  // sin lugar para tirarse: paredes a los cuatro lados
  const { N } = mesa((d) => { d.fijos.push(...[[0.03, 0.02], [-0.03, 0.02]].map(([x], i) => ({ id: `p${i}`, en: [x, 0, 0.12], forma: { tipo: "caja", ancho: 0.01, alto: 0.05, fondo: 0.07 } })), ...[0.155, 0.085].map((z, i) => ({ id: `q${i}`, en: [0, 0, z], forma: { tipo: "caja", ancho: 0.05, alto: 0.05, fondo: 0.01 } }))); d.inventario[1].casa = [0.08, 0, 0.12]; d.inventario[2].casa = [-0.06, 0, 0.0]; return d; });
  lleva(N, "termometro", 0, 0.12); deja(N); const t = N.objeto("termometro");
  ok(t.f === t.pie && t.estado === "quieto" && N.mano === null, "si no hay para dónde tumbarse, se queda recargado, de pie"); bien(N, "recargado");
}
console.log("== 5 · mal apoyado resbala y cae");
{
  const { N, ev } = mesa(), c = N.objeto("canica");
  lleva(N, "canica", 0.1, -0.1); deja(N); ok(c.sobre === "ladrillo" && c.estado === "quieto", "al centro del ladrillo se queda");
  lleva(N, "canica", 0.1 - 0.0435, -0.111); N.soltar(); correr(N, 2);
  ok(c.sobre === "mesa" && c.y === 0 && ev.filter((e) => e[0] === "caer" && e[1] === "canica").length === 2, `en la orilla, con el centro afuera, resbala y cae a la mesa (sobre ${c.sobre})`); bien(N, "después de resbalar");
}
console.log("== 6 · fuera de la mesa: regresa a su lugar");
{
  const { N, ev } = mesa(), c = N.objeto("canica"), casa = DATOS.inventario[1].casa;
  lleva(N, "canica", 0.26, 0.05); ok(N.mano?.id === "canica" && c.x > 0.2, "la mano sí puede pasar de la orilla");
  N.altura(0); correr(N, 1); ok(N.mano?.id === "canica" && c.y >= -1e-9, "bajarla fuera de la mesa no la deja en el aire: sigue en la mano");
  N.soltar(); let fondo = 0; for (let i = 0; i < 40; i++) { N.paso(1 / 60); fondo = Math.min(fondo, c.y); }
  ok(fondo < -0.4 && c.estado === "fuera", `suelta fuera, cae al piso (${fondo.toFixed(2)} m)`);
  correr(N, 1); ok(cerca(c.x, casa[0]) && cerca(c.z, casa[2]) && c.y === 0 && N.rescates === 1 && ev.filter((e) => e[0] === "salirse").length === 1, "y regresa a su casa, con un aviso"); bien(N, "después del regreso");
  // la casa ocupada
  lleva(N, "canica", -0.24, 0.0); lleva(N, "canica", -0.24, 0.1); N.soltar(); N.paso(1 / 60); N.tomar("cubo"); N.altura(0.1); N.llevar(casa[0], casa[2]); for (let i = 0; i < 12; i++) N.paso(1 / 60); N.soltar(); correr(N, 2);
  ok(c.estado === "quieto" && Math.hypot(c.x - casa[0], c.z - casa[2]) < 0.09, `con su casa ocupada, queda junto (${(100 * Math.hypot(c.x - casa[0], c.z - casa[2])).toFixed(1)} cm)`); bien(N, "casa ocupada");
  lleva(N, "termometro", 0, 0.21); N.soltar(); correr(N, 2.5); const t = N.objeto("termometro"); ok(t.f !== t.pie && t.y === 0, "el termómetro que se cayó regresa acostado"); bien(N, "termómetro de regreso");
  lleva(N, "vaso", 0.0, 0.04); deja(N); lleva(N, "canica", N.objeto("vaso").x, N.objeto("vaso").z); deja(N); lleva(N, "vaso", 0.26, 0.05); N.soltar(); correr(N, 2.5);
  ok(N.objeto("vaso").estado === "quieto" && c.estado === "quieto", "el vaso con la canica adentro también regresa"); bien(N, "vaso lleno de regreso");
}
{
  const { N } = mesa((x) => x, { alSalirse: () => false }), c = N.objeto("canica"); lleva(N, "canica", 0.26, 0.05); N.soltar(); correr(N, 2);
  N.colocar("canica", { x: 0, y: 0, z: 0.13, sobre: "mesa" }, { motivo: "rescate" }); correr(N, 0.2); ok(c.z === 0.13 && N.teletransportes.length === 0, "si la página dice que ella lo acomoda, Maitl no lo mueve");
}
console.log("== 7 · reiniciar y cuadros");
{
  const { N } = mesa(); lleva(N, "canica", -0.1, 0.05); deja(N); lleva(N, "vaso", 0, 0.0); lleva(N, "vaso", 0.0, 0.1);
  N.cancelar(); for (const r of DATOS.inventario) N.colocar(r.id, { x: r.casa[0], y: r.casa[1], z: r.casa[2], sobre: r.id === "tubo" ? "gradilla" : "mesa" }, { motivo: "reinicio" }); correr(N, 0.5);
  ok(DATOS.inventario.every((r) => cerca(N.objeto(r.id).x, r.casa[0]) && N.objeto(r.id).estado === "quieto") && N.objeto("termometro").f !== N.objeto("termometro").pie && N.objeto("canica").dentro === null, "«Empezar de nuevo» deja todo en su casa, y lo acostado, acostado"); bien(N, "mesa reiniciada");
  const fin = [30, 120].map((c) => { const { N: M } = mesa(); lleva(M, "termometro", 0.0, 0.1); M.soltar(); correr(M, 2, 1 / c); return M.objeto("termometro"); });
  ok(cerca(fin[0].x, fin[1].x, 1e-3) && cerca(fin[0].tumbo.rumbo, fin[1].tumbo.rumbo), "a 30 y a 120 cuadros cae igual");
}
console.log(`== 8 · mono: ${GESTOS} gestos al azar (semilla ${SEMILLA})`);
{
  const corre = () => {
    let s = SEMILLA >>> 0; const azar = () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const uno = (l) => l[Math.floor(azar() * l.length)], entre = (a, b) => a + azar() * (b - a);
    const { N } = mesa(), IDS = DATOS.inventario.map((r) => r.id), fallas = [], vistos = {}; let h = 0, entra = 0, lento = 0;
    const paso = (dt) => {
      N.paso(dt);
      for (const o of N.objetos()) vistos[o.estado] = (vistos[o.estado] || 0) + 1;
      if (N.mano) { const o = N.objeto(N.mano.id); const antes = N.solidos(o.id).some((q) => tocan(o.f, o.x, o.y, o.z, q)); if (antes && !paso.antes) entra++; paso.antes = antes; } else paso.antes = false;
    };
    for (let k = 0; k < GESTOS && fallas.length < 5; k++) {
      const g = uno(["tomar", "tomar", "llevar", "llevar", "altura", "poner", "poner", "soltar", "soltar", "pasos", "encima", "encima", "orilla", "cancelar", "reiniciar"]);
      try {
        if (g === "tomar") N.tomar(uno(IDS));
        else if (g === "llevar") N.llevar(entre(-0.3, 0.3), entre(-0.25, 0.25));
        else if (g === "altura") N.altura(entre(-0.05, 0.34));
        else if (g === "poner") { N.altura(0); for (let i = 0; i < 50; i++) paso(1 / 30); }
        else if (g === "soltar") { N.soltar(); for (let i = 0; i < 10; i++) paso(1 / 30); }
        else if (g === "pasos") for (let i = 0; i < 20; i++) paso(entre(0.004, 0.05));
        else if (g === "encima" && N.mano) { const q = uno(["vaso", "vaso", ...IDS, "charola", "ladrillo"].filter((i) => i !== N.mano.id)), c = N.objeto(q) || { charola: { x: 0.13, z: 0.02 }, ladrillo: { x: 0.1, z: -0.1 } }[q]; N.altura(0.25); N.llevar(c.x + entre(-0.04, 0.04), c.z + entre(-0.04, 0.04)); for (let i = 0; i < 40; i++) paso(1 / 30); if (azar() < 0.5) N.altura(0); else N.soltar(); for (let i = 0; i < 40; i++) paso(1 / 30); }
        else if (g === "orilla" && N.mano) { N.altura(0.15); N.llevar(uno([-0.26, 0.26, 0.2, -0.2]), entre(-0.2, 0.2)); for (let i = 0; i < 25; i++) paso(1 / 30); N.soltar(); }
        else if (g === "cancelar" && azar() < 0.3) N.cancelar();
        else if (g === "reiniciar" && azar() < 0.05) { N.cancelar(); for (const r of DATOS.inventario) N.colocar(r.id, { x: r.casa[0], y: r.casa[1], z: r.casa[2], sobre: r.id === "tubo" ? "gradilla" : "mesa" }, { motivo: "reinicio" }); }
      } catch (e) { fallas.push(`gesto ${k} (${g}) tronó: ${e.stack.split("\n").slice(0, 3).join(" ")}`); }
      const r = N.revisar(); if (r.length) fallas.push(`gesto ${k} (${g}): ${r.slice(0, 3).join("; ")}`);
      for (const o of N.objetos()) h = (Math.imul(h, 31) + Math.round(o.x * 1e6) + Math.round(o.y * 1e6) * 7 + Math.round(o.z * 1e6) * 13) | 0;
    }
    for (let i = 0; i < 300; i++) N.paso(1 / 60); const colgados = N.objetos().filter((o) => !["quieto", "mano", "dentro"].includes(o.estado)); if (colgados.length) fallas.push(`quedaron sin asentarse: ${colgados.map((o) => `${o.id} ${o.estado}`)}`);
    return { fallas, vistos, h, entra, res: N.rescates, lento };
  };
  const a = corre(), b = corre();
  for (const f of a.fallas) console.log("    ·", f);
  console.log("    estados vistos:", Object.entries(a.vistos).map(([k, v]) => `${k} ${v}`).join(" · "), "· regresos", a.res, "· metidos", a.entra);
  ok(a.fallas.length === 0, "después de cada gesto: nada encimado, flotando, perdido ni aparecido de la nada");
  ok(["dentro", "tumba", "resbala", "fuera", "cae"].every((k) => a.vistos[k] > 20) && a.res > 20, "el mono sí metió, tumbó, hizo resbalar y sacó cosas de la mesa");
  ok(a.h === b.h, "misma semilla, mismas posiciones (determinista)");
}
console.log("== 9 · costo con 40 sólidos");
{
  const fijos = Array.from({ length: 34 }, (_, i) => ({ id: `f${i}`, en: [-0.18 + 0.022 * (i % 17), 0, i < 17 ? -0.13 : 0.155], forma: { tipo: "caja", ancho: 0.01, alto: 0.03, fondo: 0.008, giro: i * 7 } }));
  const { N } = mesa((d) => { d.fijos.push(...fijos); return d; }); N.tomar("vaso"); N.altura(0.02);
  // la mediana de 9 tandas: otra cosa corriendo en la PC no cuenta como costo de Maitl
  const tandas = []; for (let t = 0; t < 9; t++) { const t0 = performance.now(); for (let k = 0; k < 800; k++) { if (k % 40 === 0) N.llevar(0.15 * Math.sin(k + t), 0.1 * Math.cos(k * 1.7)); N.paso(1 / 60); } tandas.push((performance.now() - t0) / 800); }
  const ms = tandas.sort((a, b) => a - b)[4]; ok(ms < 0.1, `un paso con ${N.solidos().length} figuras cuesta ${ms.toFixed(4)} ms (mediana de 9 tandas; tope 0.1)`);
}
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN");
process.exit(mal ? 1 : 0);
