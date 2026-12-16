// Maitl (kit/maitl-nucleo.js): regresión de cada regla del agarre y prueba del «mono» (miles de gestos al azar), en node.
// Sin navegador: es solo la lógica. La parte con dedos de verdad es probar-maitl.mjs.
// uso: node probar-maitl-nucleo.mjs [gestos del mono = 60000] [semilla = 20261215]
import { crearAgarre } from "../../../interactivos/kit/maitl-nucleo.js";
let mal = 0;
const ok = (c, t) => { if (!c) { mal++; console.log("  MAL", t); } else console.log("  ok ", t); };
const cerca = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol;

// una mesa de prueba: mechero al centro (su boca es una superficie donde nada se deja), azulejo a la derecha, gradilla
// a la izquierda; zona «flama» sobre el mechero
const MECHERO = { id: "mechero", x: 0, y: 0.14, z: 0, radio: 0.02, acepta: () => false };
const AZULEJO = { id: "azulejo", x: 0.2, y: 0.008, z: 0.05, radio: 0.05, acepta: (o) => o.id === "capsula" };
const GRADILLA = { id: "gradilla", x: -0.2, y: 0.02, z: 0.05, radio: 0.03, acepta: (o) => o.id === "tubo" };
const FLAMA = { id: "flama", x: 0, y: 0.19, z: 0, radio: 0.025, tol: 0.02 };
function mesa(extra = {}) {
  const ev = [];
  const N = crearAgarre({
    objetos: [{ id: "capsula", x: 0.2, y: 0.008, z: 0.05, radio: 0.035, sobre: "azulejo" }, { id: "tubo", x: -0.2, y: 0.02, z: 0.05, radio: 0.01, sobre: "gradilla" }],
    mesa: { y: 0, valida: false }, limites: { x: [-0.4, 0.4], z: [-0.25, 0.25], yMax: 0.35 },
    superficies: () => [MECHERO, AZULEJO, GRADILLA], zonas: () => [FLAMA], plano: () => 0.19,
    alTomar: (o) => ev.push(["tomar", o.id]), alPoner: (o, s) => ev.push(["poner", o.id, s?.id ?? "mesa"]), alSoltar: (o, d) => ev.push(["soltar", o.id, d.altura]),
    alCaer: (o, d) => ev.push(["caer", o.id, d.sup?.id ?? "mesa", d.valida]), alAvisar: (o, m) => ev.push(["avisar", o.id, m]), alCorregir: (o, m) => ev.push(["corregir", o.id, m]),
    alNegar: (o, m) => ev.push(["negar", o.id, m]), alEntrar: (o, z) => ev.push(["entrar", o.id, z.id]), alSalir: (o, z) => ev.push(["salir", o.id, z]), ...extra });
  return { N, ev };
}
const correr = (N, s = 2, dt = 1 / 60) => { for (let t = 0; t < s; t += dt) N.paso(dt); };
// el dedo visto desde una cámara en `cam` que apunta al punto (x, y, z)
const rayo = (cam, p) => ({ o: cam, d: [p[0] - cam[0], p[1] - cam[1], p[2] - cam[2]] });
const CAMS = { frente: [0, 0.5, 0.9], derecha: [0.9, 0.4, 0.1], atras: [0.1, 0.7, -0.8], arriba: [0.01, 1.2, 0.01], izquierda: [-0.8, 0.3, 0.3] };

console.log("== 1 · agarre pegado");
{
  const { N, ev } = mesa();
  ok(N.tomar("tubo") && N.mano?.id === "tubo", "tomar deja el tubo en la mano");
  N.apuntar(rayo(CAMS.frente, [-0.2, 0.19, 0.05])); N.mover(rayo(CAMS.frente, [-0.1, 0.19, 0.05])); N.desapuntar();
  correr(N, 3);
  ok(N.mano?.id === "tubo" && N.objeto("tubo").estado === "mano", "levantar el dedo no lo suelta");
  ok(cerca(N.objeto("tubo").y, 0.19) && cerca(N.objeto("tubo").x, -0.1), `se queda donde lo dejó el dedo, a la altura de trabajo (x ${N.objeto("tubo").x.toFixed(3)}, y ${N.objeto("tubo").y.toFixed(3)})`);
  correr(N, 30);
  ok(N.mano?.id === "tubo", "30 s sin tocar nada: sigue en la mano");
  ok(!N.tomar("capsula") && N.mano.id === "tubo" && ev.some((e) => e[0] === "negar" && e[2] === "mano_ocupada"), "con la mano ocupada no se toma otra cosa (y avisa)");
  ok(N.soltar() && N.mano === null && ev.some((e) => e[0] === "soltar"), "el gesto de soltar sí lo suelta");
  correr(N, 2);
  const o = N.objeto("tubo");
  ok(o.estado === "quieto" && cerca(o.y, 0) && ev.some((e) => e[0] === "caer" && e[3] === false), "soltado en el aire cae a la mesa y la página se entera (no era lugar válido)");
}
{
  const { N, ev } = mesa();
  N.tomar("capsula"); N.llevar(0.2, 0.05); correr(N, 1);
  N.altura(0); correr(N, 2);
  ok(N.mano === null && N.objeto("capsula").sobre === "azulejo" && ev.at(-1)[0] === "poner", "bajarla hasta el azulejo la deja ahí (superficie válida)");
  N.tomar("capsula"); N.llevar(0.2, -0.15); correr(N, 2); N.altura(0); correr(N, 2);
  ok(N.mano?.id === "capsula" && ev.some((e) => e[0] === "negar" && e[2] === "aqui_no"), "bajarla donde no se puede dejar: la mano avisa y no la suelta");
  N.llevar(0, 0); correr(N, 2); N.altura(0); correr(N, 2);
  ok(N.mano?.id === "capsula" && N.objeto("capsula").y >= 0.14 - 1e-9, "sobre el mechero no baja de su boca ni se suelta");
  N.llevar(0.2, 0.05); N.altura(0.019); correr(N, 3);
  ok(N.soltar() && N.objeto("capsula").sobre === "azulejo" && N.puestas === 2, "«Soltar» a 1 cm de una superficie válida la deja puesta, no la tira");
}
{
  const { N, ev } = mesa({ puede: (o) => (o.id === "capsula" ? "caliente" : true) });
  ok(!N.tomar("capsula") && N.mano === null && ev.some((e) => e[0] === "negar" && e[2] === "caliente"), "si hoy no se puede tomar, no se toma y dice por qué");
}

console.log("== 3 · el movimiento sale de la mesa, no de la pantalla");
{
  // el mismo gesto en la mesa (el dedo va del punto A al punto B del plano de trabajo) visto desde cinco cámaras
  const fines = [];
  for (const [nombre, cam] of Object.entries(CAMS)) {
    const { N } = mesa(); N.tomar("tubo"); correr(N, 1);
    N.apuntar(rayo(cam, [0.05, 0.19, 0.1])); N.mover(rayo(cam, [0.17, 0.19, -0.02])); correr(N, 2);
    const o = N.objeto("tubo"); fines.push([nombre, o.x, o.z]);
  }
  const [, x0, z0] = fines[0];
  ok(fines.every(([, x, z]) => cerca(x, x0, 1e-9) && cerca(z, z0, 1e-9)), `desde ${fines.map((f) => f[0]).join(", ")}: el tubo termina en el mismo punto (${x0.toFixed(4)}, ${z0.toFixed(4)})`);
  ok(cerca(x0, -0.2 + 0.12) && cerca(z0, 0.05 - 0.12), "y se movió lo mismo que el dedo sobre la mesa (12 cm y 12 cm)");
}
{
  const { N } = mesa(); N.tomar("tubo"); correr(N, 1);
  const antes = { ...N.objeto("tubo") };
  N.apuntar(rayo(CAMS.frente, [0.3, 0.19, 0.2])); N.desapuntar(); correr(N, 1);
  ok(cerca(N.objeto("tubo").x, antes.x) && cerca(N.objeto("tubo").z, antes.z), "tocar lejos del objeto no lo hace brincar al dedo");
  // cámara rasante: el rayo casi paralelo a la mesa no cuenta; uno que sí corta lejísimos se queda en la orilla
  ok(!N.apuntar({ o: [0, 0.19, 1], d: [0, 0.001, -1] }) && !N.apuntar({ o: [0, 0.5, 1], d: [0, 1, -1] }), "un rayo rasante o hacia arriba no mueve nada");
  N.apuntar(rayo(CAMS.frente, [0, 0.19, 0])); N.mover({ o: [0, 0.3, 0.9], d: [0.9, -0.03, -1] }); for (let i = 0; i < 6; i++) N.paso(1 / 60);
  const o = N.objeto("tubo"), d = Math.hypot(o.x - antes.x, o.z - antes.z);
  ok(d <= 1.2 * 0.1 + 1e-6, `con el dedo apuntando lejos el objeto no brinca: avanza a paso de mano (${(d * 100).toFixed(1)} cm en 0.1 s)`);
  correr(N, 3);
  ok(N.revisar().length === 0 && Math.abs(N.objeto("tubo").x) <= 0.4 && Math.abs(N.objeto("tubo").z) <= 0.25, "y nunca sale de la mesa");
}

console.log("== 4 · zonas: alineado y dentro");
{
  const { N, ev } = mesa(); N.tomar("tubo"); N.altura(0.3); correr(N, 2); N.llevar(0, 0); correr(N, 3);
  ok(N.mano.alineada === "flama" && N.mano.zona === null, "sobre la flama pero alto: alineado, todavía no dentro");
  N.altura(0.19); correr(N, 2);
  ok(N.mano.zona === "flama" && ev.some((e) => e[0] === "entrar" && e[2] === "flama"), "a la altura: dentro (y avisa una vez)");
  ok(ev.filter((e) => e[0] === "entrar").length === 1, "entrar se avisa una sola vez");
  N.llevar(0.1, 0); correr(N, 2);
  ok(N.mano.zona === null && N.mano.alineada === null && ev.some((e) => e[0] === "salir"), "al sacarlo, sale de la zona");
  const o = N.objeto("tubo");
  ok(cerca(o.x, 0.1) && cerca(o.y, 0.19), "al salir, la zona no lo regresa ni lo mueve: está donde lo puso la mano");
}

console.log("== 4b · altura de tarea: al llegar sobre una zona se acomoda cerca de su altura; en horizontal no jala");
{
  const EN_GRADILLA = { id: "gradilla", x: -0.2, y: 0.02, z: 0.05, radio: 0.03, tol: 0.012 };
  const { N, ev } = mesa({ zonas: () => [FLAMA, EN_GRADILLA] });
  N.tomar("tubo"); correr(N, 2);
  ok(cerca(N.objeto("tubo").y, 0.19) && N.mano.acomodos === 0, "tomarlo en su zona (la gradilla) no lo acomoda: sube al plano de trabajo");
  N.altura(0.3); correr(N, 2); N.llevar(0.015, 0.01); correr(N, 3);
  let o = N.objeto("tubo");
  ok(cerca(o.y, 0.19 + 0.028) && N.mano.acomodos === 1, `desde arriba (30 cm) queda cerca de la flama: ${(o.y * 100).toFixed(1)} cm (su altura es 19 ± 2)`);
  ok(N.mano.alineada === "flama" && N.mano.zona === null && !ev.some((e) => e[0] === "entrar" && e[2] === "flama"), "cerca, no dentro: falta afinar (el aro no brilla solo)");
  ok(cerca(o.x, 0.015) && cerca(o.z, 0.01), "en horizontal no jaló: quedó donde lo puso la mano, no en el centro");
  N.altura(o.y - 0.01); correr(N, 1);
  ok(N.mano.zona === "flama", "afinar 1 cm lo deja dentro");
  correr(N, 5);
  ok(cerca(N.objeto("tubo").y, 0.208) && N.mano.acomodos === 1, "después de afinar no lo vuelve a acomodar");
  N.llevar(-0.2, 0.05); correr(N, 3); o = N.objeto("tubo");
  ok(N.mano?.id === "tubo" && cerca(o.y, 0.02 + 0.02) && N.mano.alineada === "gradilla", `de vuelta sobre la gradilla baja solo hasta cerca (${(o.y * 100).toFixed(1)} cm) y sigue en la mano: no se pone solo`);
  N.altura(0); correr(N, 2);
  ok(N.mano === null && N.objeto("tubo").sobre === "gradilla", "el último tramo lo baja el alumno y ahí se deja");
}
{
  const { N } = mesa(); N.tomar("tubo"); correr(N, 2); N.llevar(0, 0); correr(N, 3);
  ok(cerca(N.objeto("tubo").y, 0.19) && N.mano.acomodos === 0 && N.mano.zona === "flama", "si ya venía a buena altura no se mueve");
  N.llevar(0.2, 0); correr(N, 2); N.altura(0.05); correr(N, 2); N.llevar(0, 0); correr(N, 3);
  ok(cerca(N.objeto("tubo").y, 0.19 - 0.028), `desde abajo sube hasta cerca (${(N.objeto("tubo").y * 100).toFixed(1)} cm)`);
}
{
  const { N } = mesa({ zonas: () => [{ ...FLAMA, cerca: false }] }); N.tomar("tubo"); N.altura(0.3); correr(N, 2); N.llevar(0, 0); correr(N, 3);
  ok(cerca(N.objeto("tubo").y, 0.3), "una zona con cerca: false no acomoda");
  const { N: N2 } = mesa({ zonas: () => [{ ...FLAMA, y: 0.1, cerca: 0.01 }] }); N2.tomar("tubo"); N2.altura(0.3); correr(N2, 2);
  N2.apuntar(rayo(CAMS.frente, [-0.2, 0.3, 0.05])); N2.mover(rayo(CAMS.frente, [0, 0.3, 0])); correr(N2, 3);
  const o = N2.objeto("tubo");
  ok(o.y >= 0.14 - 1e-9 && N2.revisar().length === 0, `nunca lo mete en lo que hay debajo (zona a 10 cm dentro del mechero: queda en ${(o.y * 100).toFixed(1)} cm)`);
  ok(cerca(o.x, 0) && cerca(o.z, 0), "acomodarse con el dedo abajo no lo hace brincar en planta");
}

console.log("== 5 · altura aparte");
{
  const { N } = mesa(); N.tomar("capsula"); correr(N, 2);
  ok(cerca(N.objeto("capsula").y, 0.19), "al tomarla sube sola al plano de trabajo de la tarea (19 cm)");
  const x = N.objeto("capsula").x, z = N.objeto("capsula").z;
  N.altura(0.3); correr(N, 2);
  ok(cerca(N.objeto("capsula").y, 0.3) && cerca(N.objeto("capsula").x, x) && cerca(N.objeto("capsula").z, z), "subir no la mueve en planta");
  N.altura(9); correr(N, 2);
  ok(cerca(N.objeto("capsula").y, 0.35), "tope de altura");
  N.apuntar(rayo(CAMS.frente, [0, 0.35, 0])); N.mover(rayo(CAMS.frente, [0.05, 0.35, 0])); correr(N, 1);
  const y = N.objeto("capsula").y;
  ok(cerca(y, 0.35), "mover en planta no cambia la altura");
  const x1 = N.objeto("capsula").x; N.altura(0.2); correr(N, 2);
  ok(cerca(N.objeto("capsula").x, x1), "cambiar la altura con el dedo abajo no hace brincar el objeto");
}

console.log("== 6 · condición rota: avisa y espera");
{
  const { N, ev } = mesa({ condicion: (o, e) => (e.alineada === "flama" && o.y < 0.17 ? "muy_abajo" : null) });
  N.tomar("tubo"); correr(N, 2); N.llevar(0, 0); correr(N, 3); N.altura(0.15); correr(N, 2);
  ok(N.mano?.id === "tubo" && N.mano.aviso === "muy_abajo", "rota la condición: el tubo sigue en la mano y la mano avisa");
  const p = { ...N.objeto("tubo") }; correr(N, 5);
  ok(cerca(N.objeto("tubo").x, p.x) && cerca(N.objeto("tubo").y, p.y) && N.mano.aviso === "muy_abajo", "espera: ni lo suelta ni lo regresa a su lugar");
  ok(ev.filter((e) => e[0] === "avisar").length === 1, "avisa una vez, no en cada cuadro");
  N.altura(0.19); correr(N, 2);
  ok(N.mano.aviso === null && ev.some((e) => e[0] === "corregir" && e[2] === "muy_abajo"), "al corregir (subirlo) se quita el aviso");
  ok(ev.filter((e) => e[0] === "soltar" || e[0] === "poner" || e[0] === "caer").length === 0, "en todo eso nada se soltó");
}
{
  const { N } = mesa({ condicion: () => { throw new Error("falla de la página"); }, zonas: () => { throw new Error("otra"); }, superficies: () => null });
  const w = console.warn; console.warn = () => {};
  N.tomar("tubo"); N.llevar(0.1, 0.1); correr(N, 2); console.warn = w;
  ok(N.mano?.id === "tubo" && N.revisar().length === 0, "si la página falla en lo que le toca, la mano no truena ni suelta");
}

// ---------------------------------------------------------------- el mono
const GESTOS = +(process.argv[2] || 60000), SEMILLA = +(process.argv[3] || 20261215);
console.log(`== 7 · mono: ${GESTOS} gestos al azar (semilla ${SEMILLA})`);
{
  let s = SEMILLA >>> 0;
  const azar = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const entre = (a, b) => a + (b - a) * azar(), uno = (l) => l[Math.floor(azar() * l.length)];
  const RAROS = [NaN, Infinity, -Infinity, undefined, null, "x", 1e308, -1e308, 0, -0, {}, []];
  const num = () => (azar() < 0.08 ? uno(RAROS) : entre(-2, 2));
  const rayoAzar = () => (azar() < 0.03 ? uno([null, undefined, {}, { o: [1], d: "no" }, 7]) : { o: [num(), azar() < 0.9 ? entre(0.2, 1.5) : num(), num()], d: [num(), azar() < 0.9 ? entre(-1, -0.01) : num(), num()] });
  let tirar = false;
  const falla = () => { if (tirar && azar() < 0.05) throw new Error("la página falló"); };
  const { N } = mesa({
    condicion: (o) => { falla(); return azar() < 0.2 ? uno(["muy_abajo", "inclinado", "", null, 5]) : null; },
    puede: () => { falla(); return azar() < 0.9 ? true : "caliente"; },
    plano: () => { falla(); return azar() < 0.9 ? entre(0, 0.4) : uno(RAROS); },
    alTomar: falla, alPoner: falla, alSoltar: falla, alCaer: falla, alAvisar: falla, alCorregir: falla, alNegar: falla, alEntrar: falla, alSalir: falla });
  tirar = true;
  const w = console.warn; console.warn = () => {};
  const cuenta = {}, fallas = [];
  let solas = 0, tomas = 0, truenos = 0;
  for (let k = 0; k < GESTOS && fallas.length < 5; k++) {
    const antes = N.mano?.id ?? null, pAntes = N.puestas, sAntes = N.sueltas;
    const g = uno(["tomar", "tomar", "apuntar", "mover", "mover", "mover", "mover", "desapuntar", "llevar", "altura", "altura", "altura_abajo", "soltar", "paso", "paso", "paso", "paso", "paso_largo", "colocar", "poner_bien"]);
    cuenta[g] = (cuenta[g] || 0) + 1;
    let pidioSoltar = false, pidioPoner = false;
    try {
      if (g === "tomar") { if (N.tomar(uno(["capsula", "tubo", "nada", undefined])) && !antes) tomas++; }
      else if (g === "apuntar") N.apuntar(rayoAzar());
      else if (g === "mover") N.mover(rayoAzar());
      else if (g === "desapuntar") N.desapuntar();
      else if (g === "llevar") N.llevar(num(), num());
      else if (g === "altura") N.altura(azar() < 0.9 ? entre(0.03, 0.5) : num());
      else if (g === "altura_abajo") { N.altura(azar() < 0.5 ? 0 : -1); pidioPoner = true; for (let i = 0; i < 90; i++) N.paso(1 / 30); }
      else if (g === "soltar") { pidioSoltar = N.soltar(); }
      else if (g === "paso") N.paso(azar() < 0.9 ? entre(0.001, 0.05) : num());
      else if (g === "paso_largo") for (let i = 0; i < 40; i++) N.paso(1 / 30);
      else if (g === "poner_bien") { const d = N.mano?.id === "tubo" ? GRADILLA : AZULEJO; N.llevar(d.x + entre(-0.01, 0.01), d.z + entre(-0.01, 0.01)); for (let i = 0; i < 60; i++) N.paso(1 / 30); N.altura(0); for (let i = 0; i < 60; i++) N.paso(1 / 30); }
      else if (g === "colocar") N.colocar(uno(["capsula", "tubo"]), { x: entre(-0.3, 0.3), y: 0, z: entre(-0.2, 0.2) });
    } catch (err) { truenos++; fallas.push(`gesto ${k} (${g}) tronó: ${err.message}`); }
    const despues = N.mano?.id ?? null;
    if (antes && despues !== antes) {
      // solo dos salidas legítimas: el gesto de soltar, o haberlo puesto en una superficie válida (lo bajaron hasta tocarla)
      const puesto = N.puestas > pAntes, o = N.objeto(antes);
      if (pidioSoltar && (N.sueltas > sAntes || puesto)) { /* bien */ }
      else if (puesto && o.estado === "quieto" && N.valida(o, N.apoyo(o.x, o.z).sup)) { /* quedó puesto en un lugar válido: bien */ }
      else { solas++; fallas.push(`gesto ${k} (${g}): «${antes}» salió de la mano sin soltar ni ponerlo`); }
    }
    if (g !== "altura_abajo" && g !== "poner_bien" && g !== "soltar" && !g.startsWith("paso") && antes && despues !== antes && !fallas.length) fallas.push(`gesto ${k} (${g}) cambió la mano`);
    void pidioPoner;
    const r = N.revisar(); if (r.length) fallas.push(`gesto ${k} (${g}): ${r.join("; ")}`);
  }
  console.warn = w;
  console.log("   ", Object.entries(cuenta).map(([g, n]) => `${g} ${n}`).join(" · "));
  console.log(`    tomas ${tomas} · puestas en superficie válida ${N.puestas} · soltadas con el gesto ${N.sueltas}`);
  for (const f of fallas) console.log("    ·", f);
  ok(truenos === 0, `nada tronó en ${GESTOS} gestos (con números raros y con la página fallando 1 de cada 20 veces)`);
  ok(solas === 0, "nada se soltó solo");
  ok(fallas.length === 0, "posiciones siempre válidas: números de verdad, dentro de la mesa, un solo objeto en la mano");
  ok(tomas > 100 && N.puestas > 20 && N.sueltas > 100, "el mono sí tomó, puso y soltó cosas (la prueba no pasó de vacía)");
}
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN");
process.exit(mal ? 1 : 0);
