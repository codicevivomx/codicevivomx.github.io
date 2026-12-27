// Maitl (kit/maitl-nucleo.js): regresión de cada regla del agarre y prueba del «mono» (miles de gestos al azar), en node.
// Sin navegador: es solo la lógica. La parte con dedos de verdad es probar-maitl.mjs.
// uso: node probar-maitl-nucleo.mjs [gestos del mono = 60000] [semilla = 20261215]
import { crearAgarre } from "../../../interactivos/kit/maitl-nucleo.js";
import { sacarPunto, solido, tocan } from "../../../interactivos/kit/formas.js";
import { leerTacto, paraAgarre, retraso_s, MATERIALES } from "../../../interactivos/kit/tacto.js";
import { readFileSync } from "node:fs";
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

console.log("== 8 · revisión de B (docs/revision-maitl.md): sin brincos, cancelar limpio, zonas parejas, un objeto por lugar");
{
  // riesgo 1: llevarlo bajo y cruzar el mechero (14 cm). Antes subía 12 cm en un cuadro
  const { N } = mesa({ zonas: () => [] }); N.tomar("tubo"); N.altura(0.03); correr(N, 2); N.llevar(0.2, -0.05);   // sin zonas: la flama lo acomodaría a su altura
  let maxDy = 0, maxD = 0, dentro = 0, cruzo = false, arriba = 0;
  for (let i = 0; i < 240; i++) {
    const a = { ...N.objeto("tubo") }; N.paso(1 / 60); const o = N.objeto("tubo");
    maxDy = Math.max(maxDy, Math.abs(o.y - a.y)); maxD = Math.max(maxD, Math.hypot(o.x - a.x, o.z - a.z));
    if (o.y < N.apoyo(o.x, o.z).y - 1e-9) dentro++;
    if (Math.hypot(o.x, o.z) <= 0.02) { cruzo = true; arriba = Math.max(arriba, o.y); }
  }
  const o = N.objeto("tubo");
  ok(maxDy <= 0.5 / 60 + 1e-9, `al cruzar el mechero a baja altura no brinca: lo más que sube en un cuadro es ${(maxDy * 100).toFixed(2)} cm (velocidad de mano: 0.83)`);
  ok(dentro === 0 && cruzo && arriba >= 0.14 - 1e-9, "no lo atraviesa: se detiene en la orilla, sube y cruza por arriba de la boca");
  ok(maxD <= 1.2 / 60 + 1e-9 && cerca(o.x, 0.2) && cerca(o.z, -0.05) && cerca(o.y, 0.03), "y llega a donde iba, de vuelta a su altura (3 cm)");
  // un obstáculo delgado que cabe entre dos cuadros tampoco se salta
  const POSTE = { id: "poste", x: 0, y: 0.3, z: 0.05, radio: 0.004, acepta: () => false };
  const { N: N2 } = mesa({ superficies: () => [POSTE, AZULEJO, GRADILLA] }); N2.tomar("tubo"); N2.altura(0.05); correr(N2, 2); N2.llevar(0.1, 0.05);
  let brinco = 0, metido = 0;
  for (let i = 0; i < 60; i++) { const y = N2.objeto("tubo").y; N2.paso(1 / 20); const q = N2.objeto("tubo"); brinco = Math.max(brinco, Math.abs(q.y - y)); if (q.y < N2.apoyo(q.x, q.z).y - 1e-9) metido++; }
  ok(brinco <= 0.5 / 20 + 1e-9 && metido === 0 && cerca(N2.objeto("tubo").x, 0.1), "un poste de 8 mm no se salta entre dos cuadros lentos (20 por segundo)");
}
{
  // riesgo 3: reiniciar con algo en la mano
  const { N, ev } = mesa(); N.tomar("tubo"); correr(N, 1); N.llevar(0.1, 0.1); correr(N, 1);
  const n0 = ev.length;
  ok(N.cancelar({ x: -0.2, y: 0.02, z: 0.05, sobre: "gradilla" }) === "tubo" && N.mano === null, "cancelar() vacía la mano");
  const o = N.objeto("tubo");
  ok(o.estado === "quieto" && cerca(o.x, -0.2) && cerca(o.y, 0.02) && o.sobre === "gradilla", "y el objeto queda quieto donde dijo la página");
  correr(N, 2);
  ok(ev.length === n0 && N.sueltas === 0 && N.puestas === 0, "sin avisos: ni soltar, ni caer, ni poner, y no cuenta como soltada");
  ok(N.cancelar() === null && N.revisar().length === 0, "cancelar sin nada en la mano no hace nada");
  N.tomar("tubo"); correr(N, 1); N.llevar(0, 0); correr(N, 3);
  ok(N.mano.zona === "flama", "(dentro de la flama)");
  N.cancelar(); const q = N.objeto("tubo");
  ok(q.estado === "quieto" && cerca(q.y, 0.14) && q.sobre === "mechero" && ev.at(-1)[0] === "salir" && !ev.slice(n0).some((e) => ["soltar", "caer", "poner"].includes(e[0])), "sin destino queda apoyado en lo que tiene abajo; si estaba en una zona, solo llega su «salir»");
  ok(N.colocar("tubo", { x: -0.2, y: 0.02, z: 0.05, sobre: "gradilla" }) && N.tomar("tubo"), "después se puede colocar y volver a tomar");
}
{
  // punto 4: avisos de zona parejos
  const Z2 = { id: "z2", x: 0.05, y: 0.19, z: 0, radio: 0.025, tol: 0.02 };
  const pares = (ev) => { let n = 0, malo = 0; for (const e of ev) { if (e[0] === "entrar") n++; if (e[0] === "salir") { n--; if (n < 0) malo++; } if (n > 1) malo++; } return { n, malo }; };
  const a = mesa(); a.N.tomar("tubo"); a.N.altura(0.3); correr(a.N, 2); a.N.llevar(0, 0); correr(a.N, 3);
  ok(a.N.mano.alineada === "flama" && a.N.mano.zona === null, "(alineado sin entrar)");
  a.N.soltar(); correr(a.N, 2);
  ok(!a.ev.some((e) => e[0] === "salir"), "soltar estando solo alineado no manda «salir» (nunca hubo «entrar»)");
  const b = mesa(); b.N.tomar("tubo"); correr(b.N, 1); b.N.llevar(0, 0); correr(b.N, 3); b.N.soltar(); correr(b.N, 2);
  ok(b.ev.filter((e) => e[0] === "entrar").length === 1 && b.ev.filter((e) => e[0] === "salir").length === 1, "soltar dentro de la zona: un «entrar» y un solo «salir»");
  const c = mesa({ zonas: () => [FLAMA, Z2], superficies: () => [AZULEJO, GRADILLA] }); c.N.tomar("tubo"); correr(c.N, 1); c.N.llevar(0, 0); correr(c.N, 3); c.N.llevar(0.05, 0); correr(c.N, 3);
  const zs = c.ev.filter((e) => e[0] === "entrar" || e[0] === "salir").map((e) => `${e[0]} ${e[2]}`).join(", ");
  ok(zs === "entrar flama, salir flama, entrar z2", `de una zona a otra pegada: sale de la primera y entra en la segunda (${zs})`);
  ok([a, b, c].every((m) => pares(m.ev).malo === 0), "nunca un «salir» sin su «entrar», ni dos zonas abiertas a la vez");
}
{
  // punto 5: una superficie, un objeto
  const DOS = { id: "charola", x: 0.2, y: 0.008, z: 0.05, radio: 0.05 };
  const { N, ev } = mesa({ superficies: () => [MECHERO, DOS, GRADILLA] });
  N.colocar("capsula", { x: 0.2, y: 0.008, z: 0.05, sobre: "charola" });
  N.tomar("tubo"); N.llevar(0.2, 0.05); correr(N, 2); N.altura(0); correr(N, 2);
  ok(N.mano?.id === "tubo" && ev.some((e) => e[0] === "negar" && e[2] === "ocupado"), "donde ya hay otra cosa no se deja: la mano avisa «ocupado» y lo sigue teniendo");
  const m2 = mesa({ superficies: () => [MECHERO, { ...DOS, varios: true, centra: false }, GRADILLA] });
  m2.N.colocar("capsula", { x: 0.2, y: 0.008, z: 0.05, sobre: "charola" });
  m2.N.tomar("tubo"); m2.N.llevar(0.23, 0.05); correr(m2.N, 2); m2.N.altura(0); correr(m2.N, 2);
  ok(m2.N.mano === null && m2.N.objeto("tubo").sobre === "charola", "una superficie con varios: true sí recibe más de uno");
}
{
  // punto 6: al ponerlo se va al centro deslizándose, no de un brinco
  const { N } = mesa(); N.tomar("tubo"); correr(N, 1); N.llevar(-0.175, 0.06); correr(N, 2); N.altura(0);
  let maxD = 0, puesto = -1;
  for (let i = 0; i < 180; i++) { const a = { ...N.objeto("tubo") }; N.paso(1 / 60); const o = N.objeto("tubo"); maxD = Math.max(maxD, Math.hypot(o.x - a.x, o.z - a.z)); if (puesto < 0 && !N.mano) puesto = i; }
  const o = N.objeto("tubo");
  ok(puesto >= 0 && cerca(o.x, -0.2) && cerca(o.z, 0.05) && !o.asienta, "puesto a 2.7 cm del centro de la gradilla, termina en su centro");
  ok(maxD <= 1.2 / 60 + 1e-9, `sin brinco: lo más que avanza en un cuadro son ${(maxD * 100).toFixed(1)} cm (paso de mano: 2.0)`);
}

console.log("== 9 · choques por forma (kit/formas.js): no atraviesa, se apoya en lo que tiene abajo, nada encimado ni flotando");
// la mesa con formas: mechero (cilindro), un poste más alto que el tope de altura (caja), un aro a 20 cm (caja delgada,
// se pasa por abajo), el azulejo (caja) y tres objetos: tubo (cápsula), cápsula de porcelana y vaso (cilindros)
const F_MECHERO = { id: "mechero", x: 0, y: 0, z: 0, forma: { tipo: "cilindro", radio: 0.02, alto: 0.14 } };
const F_POSTE = { id: "poste", x: -0.05, y: 0, z: -0.15, forma: { tipo: "caja", ancho: 0.02, alto: 0.5, fondo: 0.02 } };
const F_ARO = { id: "aro", x: -0.1, y: 0.2, z: 0.15, forma: { tipo: "caja", ancho: 0.08, alto: 0.01, fondo: 0.08 } };
const F_AZULEJO = { id: "azulejo_s", x: 0.2, y: 0, z: 0.05, forma: { tipo: "caja", ancho: 0.1, alto: 0.008, fondo: 0.1 } };
const F_BASE = { id: "base", x: 0.3, y: 0, z: -0.15, forma: { tipo: "caja", ancho: 0.08, alto: 0.02, fondo: 0.08 }, acepta: () => true };
const OBST = [F_MECHERO, F_POSTE, F_ARO, F_AZULEJO, F_BASE];
function mesaF(extra = {}) {
  const ev = [];
  const N = crearAgarre({
    objetos: [{ id: "capsula", x: 0.2, y: 0.008, z: 0.05, radio: 0.035, sobre: "azulejo", forma: { tipo: "cilindro", radio: 0.035, alto: 0.03 } },
      { id: "tubo", x: -0.2, y: 0.02, z: 0.05, radio: 0.008, sobre: "gradilla", forma: { tipo: "capsula", radio: 0.008, alto: 0.15 } },
      { id: "vaso", x: 0.1, y: 0, z: 0.15, radio: 0.03, sobre: "mesa", forma: { tipo: "cilindro", radio: 0.03, alto: 0.08 } }],
    mesa: { y: 0, valida: true }, limites: { x: [-0.4, 0.4], z: [-0.25, 0.25], yMax: 0.35 },
    superficies: () => [AZULEJO, GRADILLA], obstaculos: () => OBST, zonas: () => [], plano: () => 0.19,
    alTomar: (o) => ev.push(["tomar", o.id]), alPoner: (o, s) => ev.push(["poner", o.id, s?.id ?? "mesa"]), alSoltar: (o, d) => ev.push(["soltar", o.id, d.altura]),
    alCaer: (o, d) => ev.push(["caer", o.id, d.sup?.id ?? "mesa", d.valida, d.altura]), alNegar: (o, m) => ev.push(["negar", o.id, m]), ...extra });
  return { N, ev };
}
// ¿lo que hay en la mano (o el objeto `id`) está metido en algún sólido?
const metido = (N, id) => { const o = N.objeto(id); return N.solidos(id).filter((s) => tocan(o.f, o.x, o.y, o.z, s)).map((s) => s.id); };
// corre y regresa lo peor que pasó: en qué se metió y cuánto subió en un cuadro
function vigilar(N, id, s = 3, dt = 1 / 60) {
  const r = { metido: new Set(), maxDy: 0, maxD: 0, maxY: -Infinity };
  for (let t = 0; t < s; t += dt) { const a = { ...N.objeto(id) }; N.paso(dt); const o = N.objeto(id); for (const q of metido(N, id)) r.metido.add(q); r.maxDy = Math.max(r.maxDy, Math.abs(o.y - a.y)); r.maxD = Math.max(r.maxD, Math.hypot(o.x - a.x, o.z - a.z)); r.maxY = Math.max(r.maxY, o.y); }
  return r;
}
{
  // las formas solas
  const caja = solido({ id: "c", x: 0, y: 0, z: 0, forma: { tipo: "caja", ancho: 0.1, alto: 0.05, fondo: 0.06 } });
  const cil = solido({ forma: { tipo: "cilindro", radio: 0.02, alto: 0.1 } }), cap = solido({ forma: { tipo: "capsula", radio: 0.008, alto: 0.15 } });
  ok(tocan(cil, 0.069, 0, 0, caja) && !tocan(cil, 0.071, 0, 0, caja), "cilindro contra caja: a 1 mm de meterse todavía no choca; 1 mm adentro, sí");
  ok(!tocan(cil, 0, 0.05, 0, caja) && tocan(cil, 0, 0.049, 0, caja), "apoyado encima no choca (rozarse no cuenta); 1 mm más abajo, sí");
  ok(tocan(cap, 0.0575, 0, 0, caja) && !tocan(cap, 0.0585, 0, 0, caja) && !tocan(cap, 0.0575, 0.0495, 0, caja), "cápsula: su parte recta choca a su radio; la punta redonda es más delgada y pasa más cerca");
  ok(solido({ forma: { tipo: "esfera", alto: 1 } }) === null && solido(null) === null && solido({ forma: { tipo: "caja", ancho: NaN, alto: 1, fondo: 1 } }) === null, "una forma que no sirve (tipo raro, números rotos) se ignora, no truena");
  // la misma regla para la cámara: una bolita que sale de los sólidos y queda arriba de la mesa
  const p = [0.3, -0.2, 0.1]; ok(sacarPunto(p, 0.015, [caja], 0) && cerca(p[1], 0.015) && cerca(p[0], 0.3), "la cámara bajo la mesa sale arriba de ella (a su radio), sin moverse de lado");
  const q = [0.02, 0.03, 0]; ok(sacarPunto(q, 0.015, [caja], 0) && cerca(q[1], 0.065) && !sacarPunto(q, 0.015, [caja], 0), "dentro de una caja sale por el camino más corto (aquí, arriba) y ahí se queda quieta");
  const l = [0.049, 0.02, 0.0]; sacarPunto(l, 0.01, [solido({ x: 0, y: 0, z: 0, forma: { tipo: "caja", ancho: 0.1, alto: 0.3, fondo: 0.06 } })], 0);
  ok(cerca(l[0], 0.06) && cerca(l[1], 0.02), "junto a una pared alta sale de lado");
  ok(!sacarPunto([0.5, 0.3, 0.5], 0.015, [caja, cil, cap], 0), "lejos de todo no se mueve");
}
{
  // no atraviesa: el tubo a 5 cm de altura cruza por donde está el mechero (14 cm)
  const { N } = mesaF(); N.tomar("tubo"); N.altura(0.05); correr(N, 2); N.llevar(0.1, -0.02);
  ok(N.objeto("tubo").y > 0.049 && N.objeto("tubo").y < 0.051, "(el tubo va a 5 cm)");
  N.llevar(0.2, -0.05); N.colocar("capsula", { x: 0.3, y: 0, z: 0.2, sobre: "mesa" });
  N.llevar(-0.2, 0.05); correr(N, 2); N.llevar(0.2, -0.05);
  const r = vigilar(N, "tubo", 4), o = N.objeto("tubo");
  ok(r.metido.size === 0, `al cruzar el mechero no se mete en él en ningún cuadro${r.metido.size ? " (" + [...r.metido] + ")" : ""}`);
  ok(r.maxDy <= 0.5 / 60 + 1e-9 && r.maxY >= 0.14 - 1e-9 && cerca(o.x, 0.2) && cerca(o.z, -0.05) && cerca(o.y, 0.05), `se detiene en su orilla, sube a velocidad de mano (${(r.maxDy * 100).toFixed(2)} cm por cuadro), cruza por arriba y llega`);
}
{
  // lo que no se puede librar por arriba (un poste de 50 cm, tope 35): no lo atraviesa, resbala por su lado y sigue
  const { N } = mesaF(); N.tomar("tubo"); N.altura(0.05); N.llevar(-0.2, -0.15); correr(N, 2); N.llevar(0.1, -0.15);
  const r = vigilar(N, "tubo", 3), o = N.objeto("tubo");
  ok(r.metido.size === 0 && r.maxY <= 0.05 + 1e-9 && o.x <= -0.05 - 0.01 - 0.008 + 1e-4 && o.x > -0.08, `de frente contra el poste: se queda pegado a su cara (x ${(o.x * 100).toFixed(1)} cm), no sube ni lo atraviesa`);
  N.llevar(0.1, -0.1); const r2 = vigilar(N, "tubo", 3), o2 = N.objeto("tubo");
  ok(r2.metido.size === 0 && cerca(o2.x, 0.1) && cerca(o2.z, -0.1), "en diagonal resbala por su cara hasta librarlo y llega a donde iba");
}
{
  // algo arriba: el aro a 20 cm. Por abajo se pasa; subir debajo de él topa
  const { N } = mesaF(); N.tomar("tubo"); N.altura(0.04); correr(N, 2); N.llevar(-0.1, 0.15);
  const r = vigilar(N, "tubo", 3);
  ok(r.metido.size === 0 && cerca(N.objeto("tubo").x, -0.1) && cerca(N.objeto("tubo").y, 0.04), "bajo el aro (a 20 cm) el tubo de 15 cm pasa a 4 cm de altura");
  N.altura(0.3); const r2 = vigilar(N, "tubo", 3);
  ok(r2.metido.size === 0 && cerca(N.objeto("tubo").y, 0.05), `subirlo debajo del aro topa con él: queda a ${(N.objeto("tubo").y * 100).toFixed(1)} cm (su punta toca el aro)`);
}
{
  // se apoya en lo que tiene abajo
  const { N, ev } = mesaF(); N.tomar("capsula"); N.altura(0.2); N.llevar(0.1, 0.15); correr(N, 3);
  N.soltar(); correr(N, 2);
  let c = N.objeto("capsula");
  ok(c.estado === "quieto" && cerca(c.y, 0.08) && c.sobre === "vaso" && ev.at(-1)[0] === "caer" && ev.at(-1)[2] === "vaso" && ev.at(-1)[3] === false, "soltada sobre el vaso cae y queda encima de él (8 cm), no dentro; la página sabe que no era su lugar");
  ok(N.revisar().length === 0 && metido(N, "capsula").length === 0, "y nada queda encimado ni flotando");
  // le quitan lo de abajo: cae
  N.tomar("vaso"); N.llevar(-0.1, -0.05); correr(N, 3); c = N.objeto("capsula");
  ok(c.estado === "quieto" && cerca(c.y, 0) && c.sobre === "mesa" && ev.filter((e) => e[0] === "caer" && e[1] === "capsula").length === 2, "al llevarse el vaso de abajo, la cápsula cae a la mesa (no se queda flotando)");
  ok(N.revisar().length === 0, "y sigue todo en orden");
  // bajarla hasta tocar un sólido: ahí no se deja, salvo que el sólido lo acepte
  N.cancelar(); N.colocar("vaso", { x: 0.1, y: 0, z: 0.15, sobre: "mesa" });
  N.tomar("capsula"); N.llevar(0.1, 0.15); correr(N, 2); N.altura(0); correr(N, 2);
  ok(N.mano?.id === "capsula" && cerca(N.objeto("capsula").y, 0.08) && ev.some((e) => e[0] === "negar" && e[2] === "aqui_no"), "bajarla sobre el vaso: no baja de su tapa, la mano avisa y la sigue teniendo");
  N.llevar(0.3, -0.15); correr(N, 2); N.altura(0); correr(N, 2);
  ok(N.mano === null && N.objeto("capsula").sobre === "base" && cerca(N.objeto("capsula").y, 0.02), "sobre un sólido que sí acepta (acepta: () => true) se deja, apoyada en su tapa");
  // dos objetos no caben en el mismo lugar (punto 5 de la revisión de B)
  N.tomar("tubo"); N.altura(0.01); N.llevar(0.3, -0.15); const r = vigilar(N, "tubo", 3);
  ok(r.metido.size === 0, "llevar el tubo a donde está la cápsula: nunca quedan uno dentro del otro");
  N.soltar(); correr(N, 2);
  ok(N.revisar().length === 0, `soltado ahí queda apoyado encima (sobre «${N.objeto("tubo").sobre}»), sin encimarse`);
}
{
  // si la página deja algo metido en lo que se carga, no lo atora: sale
  const { N } = mesaF(); N.tomar("tubo"); N.altura(0.05); N.llevar(0, 0.1); correr(N, 2);
  N.colocar("vaso", { x: 0.005, y: 0, z: 0.1, sobre: "mesa" });
  ok(metido(N, "tubo").includes("vaso"), "(la página puso el vaso encima del tubo)");
  N.llevar(0.2, -0.1); correr(N, 3);
  ok(cerca(N.objeto("tubo").x, 0.2) && metido(N, "tubo").length === 0, "el tubo no se queda atorado: sale y sigue");
}
{
  // costo: una mesa cargada (12 obstáculos, 3 objetos) con la mano yendo de un lado a otro
  const muchos = []; for (let i = 0; i < 12; i++) muchos.push({ id: "o" + i, x: -0.35 + (i % 6) * 0.14, y: 0, z: i < 6 ? -0.12 : 0.12, forma: i % 3 === 0 ? { tipo: "caja", ancho: 0.04, alto: 0.05 + 0.02 * i, fondo: 0.04 } : { tipo: i % 3 === 1 ? "cilindro" : "capsula", radio: 0.02, alto: 0.06 + 0.02 * i } });
  const { N } = mesaF({ obstaculos: () => muchos, superficies: () => [] }); N.tomar("tubo"); N.altura(0.03);
  let s = 7; const az = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  for (let i = 0; i < 3000; i++) { if (i % 30 === 0) N.llevar(-0.4 + 0.8 * az(), -0.25 + 0.5 * az()); N.paso(1 / 60); }   // calentar
  const tandas = [];
  for (let k = 0; k < 7; k++) { const t0 = performance.now(); for (let i = 0; i < 6000; i++) { if (i % 30 === 0) N.llevar(-0.4 + 0.8 * az(), -0.25 + 0.5 * az()); N.paso(1 / 60); } tandas.push((performance.now() - t0) / 6000); }
  tandas.sort((a, b) => a - b); const ms = tandas[3];
  ok(ms < 0.1, `costo por cuadro con algo en la mano entre 12 obstáculos y 2 objetos: ${(ms * 1000).toFixed(1)} µs (mediana de 7 tandas de 6000 cuadros; tope 100 µs = 0.1 ms)`);
  const cam = [0, 0, 0], sol = N.solidos(); const t1 = performance.now(); for (let i = 0; i < 20000; i++) { cam[0] = -0.4 + 0.8 * az(); cam[1] = -0.05 + 0.3 * az(); cam[2] = -0.25 + 0.5 * az(); sacarPunto(cam, 0.015, sol, 0); }
  ok((performance.now() - t1) / 20000 < 0.02, `la cámara contra los mismos sólidos: ${((performance.now() - t1) / 20).toFixed(1)} µs por cuadro`);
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
  // zonas parejas (nunca «salir» sin «entrar», nunca dos abiertas) y sin brincos con algo en la mano
  let abierta = false, zonasMal = 0, entradas = 0, brincos = 0, cancelas = 0;
  const { N } = mesa({
    condicion: (o) => { falla(); return azar() < 0.2 ? uno(["muy_abajo", "inclinado", "", null, 5]) : null; },
    puede: () => { falla(); return azar() < 0.9 ? true : "caliente"; },
    plano: () => { falla(); return azar() < 0.9 ? entre(0, 0.4) : uno(RAROS); },
    alTomar: falla, alPoner: falla, alSoltar: falla, alCaer: falla, alAvisar: falla, alCorregir: falla, alNegar: falla,
    alEntrar: () => { entradas++; if (abierta) zonasMal++; abierta = true; falla(); }, alSalir: () => { if (!abierta) zonasMal++; abierta = false; falla(); } });
  tirar = true;
  const pasoN = N.paso;
  N.paso = (dt) => {
    const id = N.mano?.id, a = id ? { ...N.objeto(id) } : null, r = pasoN(dt);
    if (a && N.mano?.id === id) {
      const o = N.objeto(id), t = typeof dt === "number" && Number.isFinite(dt) && dt > 0 ? Math.min(dt, 0.1) : 0;
      if (Math.abs(o.y - a.y) > 0.5 * t + 1e-9 || Math.hypot(o.x - a.x, o.z - a.z) > 1.2 * t + 1e-9) brincos++;
    }
    return r;
  };
  const w = console.warn; console.warn = () => {};
  const cuenta = {}, fallas = [];
  let solas = 0, tomas = 0, truenos = 0;
  for (let k = 0; k < GESTOS && fallas.length < 5; k++) {
    const antes = N.mano?.id ?? null, pAntes = N.puestas, sAntes = N.sueltas;
    const g = uno(["tomar", "tomar", "apuntar", "mover", "mover", "mover", "mover", "desapuntar", "llevar", "altura", "altura", "altura_abajo", "soltar", "paso", "paso", "paso", "paso", "paso_largo", "colocar", "poner_bien", "cancelar", "a_la_flama"]);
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
      else if (g === "colocar") { const x = entre(-0.3, 0.3), z = entre(-0.2, 0.2); N.colocar(uno(["capsula", "tubo"]), { x, y: N.apoyo(x, z).y, z }); }
      else if (g === "a_la_flama") { N.llevar(FLAMA.x + entre(-0.04, 0.04), FLAMA.z + entre(-0.04, 0.04)); N.altura(FLAMA.y + entre(-0.04, 0.04)); for (let i = 0; i < 60; i++) N.paso(1 / 30); }
      else if (g === "cancelar") { if (N.cancelar(azar() < 0.5 ? undefined : { x: num(), y: num(), z: num() })) cancelas++; }
    } catch (err) { truenos++; fallas.push(`gesto ${k} (${g}) tronó: ${err.message}`); }
    const despues = N.mano?.id ?? null;
    if (antes && despues !== antes) {
      // solo dos salidas legítimas: el gesto de soltar, o haberlo puesto en una superficie válida (lo bajaron hasta tocarla)
      const puesto = N.puestas > pAntes, o = N.objeto(antes);
      if (pidioSoltar && (N.sueltas > sAntes || puesto)) { /* bien */ }
      else if (g === "cancelar" && N.sueltas === sAntes && !puesto && o.estado === "quieto") { /* la página vació la mano: bien */ }
      else if (puesto && o.estado === "quieto" && N.valida(o, N.apoyo(o.x, o.z).sup)) { /* quedó puesto en un lugar válido: bien */ }
      else { solas++; fallas.push(`gesto ${k} (${g}): «${antes}» salió de la mano sin soltar ni ponerlo`); }
    }
    if (g !== "altura_abajo" && g !== "poner_bien" && g !== "soltar" && g !== "cancelar" && !g.startsWith("paso") && antes && despues !== antes && !fallas.length) fallas.push(`gesto ${k} (${g}) cambió la mano`);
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
  ok(brincos === 0, `con algo en la mano, ningún cuadro lo movió más que la velocidad de mano (brincos: ${brincos})`);
  ok(zonasMal === 0, `avisos de zona parejos en ${entradas} entradas (disparejos: ${zonasMal})`);
  ok(tomas > 100 && N.puestas > 20 && N.sueltas > 100 && cancelas > 100 && entradas > 20, `el mono sí tomó, puso, soltó y canceló cosas (la prueba no pasó de vacía; canceladas ${cancelas})`);
}
console.log(`== 10 · mono con choques: ${GESTOS / 2} gestos al azar en la mesa con formas`);
{
  let s = (SEMILLA ^ 0x5bd1e995) >>> 0;
  const azar = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const entre = (a, b) => a + (b - a) * azar(), uno = (l) => l[Math.floor(azar() * l.length)];
  const IDS = ["capsula", "tubo", "vaso"];
  let tirar = false; const falla = () => { if (tirar && azar() < 0.05) throw new Error("la página falló"); };
  const { N } = mesaF({ plano: () => entre(0, 0.4), alTomar: falla, alPoner: falla, alSoltar: falla, alCaer: falla, alNegar: falla });
  tirar = true;
  const w = console.warn; console.warn = () => {};
  const fallas = []; let entra = 0, brincos = 0, tomas = 0, encima = 0, cayo = 0, previo = "";
  // un cuadro vigilado: lo que se carga no ENTRA en nada que estuviera quieto y libre antes del cuadro, y no brinca
  const pasoV = (dt) => {
    const id = N.mano?.id; if (!id) { N.paso(dt); return; }
    const a = { ...N.objeto(id) }, antes = new Map(N.solidos(id).map((q) => [q.id, [q.x, q.y, q.z, tocan(a.f, a.x, a.y, a.z, q)]]));
    N.paso(dt);
    if (N.mano?.id !== id) return;
    const o = N.objeto(id);
    for (const q of N.solidos(id)) { const p = antes.get(q.id); if (p && !p[3] && p[0] === q.x && p[1] === q.y && p[2] === q.z && tocan(o.f, o.x, o.y, o.z, q)) { entra++; if (fallas.length < 5) fallas.push(`«${id}» entró en «${q.id}»`); } }
    if (Math.abs(o.y - a.y) > 0.5 * dt + 1e-9 || Math.hypot(o.x - a.x, o.z - a.z) > 1.2 * dt * Math.SQRT2 + 1e-9) brincos++;
  };
  for (let k = 0; k < GESTOS / 2 && fallas.length < 5; k++) {
    const g = uno(["tomar", "tomar", "llevar", "llevar", "llevar", "altura", "altura", "altura_abajo", "soltar", "pasos", "pasos", "pasos", "encima", "cancelar", "mover"]);
    try {
      if (g === "tomar") { if (N.tomar(uno(IDS))) tomas++; }
      else if (g === "llevar") N.llevar(entre(-0.45, 0.45), entre(-0.3, 0.3));
      else if (g === "altura") N.altura(entre(0, 0.4));
      else if (g === "altura_abajo") { N.altura(0); for (let i = 0; i < 60; i++) pasoV(1 / 30); }
      else if (g === "soltar") { N.soltar(); for (let i = 0; i < 40; i++) pasoV(1 / 30); }
      else if (g === "pasos") for (let i = 0; i < 20; i++) pasoV(entre(0.004, 0.05));
      else if (g === "cancelar") N.cancelar();
      else if (g === "mover") { N.apuntar(rayo(CAMS.frente, [entre(-0.3, 0.3), 0.2, entre(-0.2, 0.2)])); N.mover(rayo(CAMS.frente, [entre(-0.3, 0.3), 0.2, entre(-0.2, 0.2)])); N.desapuntar(); }
      else if (g === "encima" && N.mano) { const q = N.objeto(uno(IDS.filter((i) => i !== N.mano.id))); N.altura(0.3); N.llevar(q.x + entre(-0.02, 0.02), q.z + entre(-0.02, 0.02)); for (let i = 0; i < 60; i++) pasoV(1 / 30); N.soltar(); for (let i = 0; i < 40; i++) pasoV(1 / 30); encima++; }
    } catch (err) { fallas.push(`gesto ${k} (${g}) tronó: ${err.message}`); }
    const r = N.revisar(); if (r.length) fallas.push(`gesto ${k} (${g}): ${r.join("; ")}${fallas.length ? "" : " · antes: " + previo + " · ahora: " + JSON.stringify(N.estado().objetos.map((o) => [o.id, +o.x.toFixed(3), +o.y.toFixed(3), +o.z.toFixed(3), o.estado, o.sobre]))}`);
    previo = JSON.stringify(N.estado().objetos.map((o) => [o.id, +o.x.toFixed(3), +o.y.toFixed(3), +o.z.toFixed(3), o.estado, o.sobre])) + " mano " + (N.mano?.id ?? "-");
    if (N.objetos().some((o) => o.estado === "quieto" && IDS.some((i) => N.objeto(i).sobre === o.id))) cayo++;
  }
  console.warn = w;
  for (const f of fallas) console.log("    ·", f);
  ok(fallas.length === 0, "después de cada gesto: nada encimado, nada flotando, posiciones válidas (revisar() limpio)");
  ok(entra === 0, `lo que se carga nunca entró en un obstáculo ni en otro objeto (${entra})`);
  ok(brincos === 0, `ni brincó: ningún cuadro lo movió más que la velocidad de mano (${brincos})`);
  ok(tomas > 100 && encima > 100 && cayo > 100, `el mono sí tomó cosas (${tomas}), las soltó encima de otras (${encima}) y hubo objetos apoyados en otros (${cayo} revisiones)`);
}
console.log("== 11 · controles fijos: se agarran sin cargarlos y se sueltan solos si el dedo se aleja (17 dic)");
{
  const PAL = { id: "palanca", x: 0.1, y: 0.05, z: 0, radio: 0.02 }, COL = { id: "collarin", x: 0, y: 0.03, z: 0, radio: 0.015, suelta: 0.5 };
  const ev = []; let lista = [PAL, COL];
  const N = crearAgarre({ objetos: [{ id: "tubo", x: -0.2, y: 0, z: 0.05, radio: 0.01 }], mesa: { y: 0, valida: true }, fijos: () => lista,
    alTomarControl: (c) => ev.push(["toma", c.id]), alSoltarControl: (c, m) => ev.push(["suelta", c.id, m]) });
  // el dedo visto desde enfrente (la cámara en z = 1, mirando hacia −z): pasa a `d` metros del centro del control, de lado
  const dedo = (c, d, arriba = 0) => ({ o: [c.x + d, c.y + arriba, 1], d: [0, 0, -1] });
  ok(N.estado().postura === "neutra" && N.estado().control === null, "al empezar la mano está en postura neutra");
  ok(N.tomarControl("palanca") && N.control.id === "palanca" && N.estado().postura === "control", "tomarControl: agarra la palanca (postura «control»)");
  ok(cerca(N.distanciaAlRayo(PAL, dedo(PAL, 0.03)), 0.03), "la distancia del dedo al control se mide del centro al rayo (3 cm)");
  ok(N.dedoEnControl(dedo(PAL, 0.01)) && N.dedoEnControl(dedo(PAL, 0.039)) && N.control, "el dedo dentro del control, o a menos de un radio de su orilla, lo sigue agarrando");
  ok(N.dedoEnControl(dedo(PAL, 0, 0.039)) && N.control, "igual hacia arriba (la distancia es en cualquier dirección)");
  ok(!N.dedoEnControl(dedo(PAL, 0.041)) && N.control === null, "a más de un radio de la orilla se suelta solo");
  ok(JSON.stringify(ev) === '[["toma","palanca"],["suelta","palanca","alejado"]]' && N.alejados === 1, "avisa una vez: alTomarControl y alSoltarControl con el motivo «alejado»");
  ok(N.estado().postura === "neutra", "y la mano vuelve a la postura neutra");
  ok(!N.dedoEnControl(dedo(PAL, 0)) && ev.length === 2, "aunque el dedo regrese, ya no lo agarra (hay que volver a tocarlo) ni avisa otra vez");
  // `suelta` propio: el collarín suelta a medio radio de su orilla
  N.tomarControl("collarin");
  ok(N.dedoEnControl(dedo(COL, 0.022)) && !N.dedoEnControl(dedo(COL, 0.023)), "cada control puede fijar su margen (`suelta: 0.5` → medio radio)");
  // soltar con el dedo, y motivos
  ev.length = 0; N.tomarControl("palanca"); N.soltarControl();
  ok(JSON.stringify(ev) === '[["toma","palanca"],["suelta","palanca","dedo"]]' && !N.soltarControl(), "soltarControl(): motivo «dedo»; sin nada agarrado no avisa");
  // una sola mano: con algo cargado no se agarra un control; tomar algo suelta el control
  ev.length = 0; N.tomarControl("palanca"); ok(N.tomar("tubo") && N.control === null && N.mano.id === "tubo" && ev[1]?.[2] === "dedo", "tomar un objeto suelta el control (una sola mano)");
  ok(!N.tomarControl("palanca") && N.estado().postura === "carga", "con algo en la mano no se agarra un control (postura «carga»)");
  N.cancelar(); ev.length = 0; N.tomarControl("palanca"); N.cancelar();
  ok(N.control === null && ev[1]?.[2] === "cancelado" && N.estado().postura === "neutra", "cancelar() también suelta el control, con el motivo «cancelado»");
  // casos raros: control que no existe, datos rotos, la página lo quita a medio gesto, rayo roto
  ok(!N.tomarControl("no_existe") && N.control === null, "un control que no existe no se agarra");
  lista = [{ id: "rota", x: NaN, y: 0, z: 0, radio: 0.02 }, { id: "sin_radio", x: 0, y: 0, z: 0 }]; ok(!N.tomarControl("rota") && !N.tomarControl("sin_radio"), "ni uno con datos rotos");
  lista = [PAL]; ev.length = 0; N.tomarControl("palanca"); lista = [];
  ok(!N.dedoEnControl(dedo(PAL, 0)) && N.control === null && ev[1]?.[2] === "cancelado", "si la página quita el control a medio gesto, se suelta («cancelado»)");
  lista = [PAL]; N.tomarControl("palanca"); ok(!N.dedoEnControl(null) && N.control === null, "un rayo roto cuenta como alejado (no se queda agarrado)");
  lista = () => { throw new Error("falla de la página"); }; const N2 = crearAgarre({ fijos: () => { throw new Error("falla"); } });
  const w0 = console.warn; console.warn = () => {}; ok(!N2.tomarControl("palanca") && N2.revisar().length === 0, "si `fijos` truena, no tumba a nadie"); console.warn = w0;
  // mono: toma, mueve el dedo al azar y revisa la regla en cada paso
  lista = [PAL, COL]; let az = 99; const azar = () => (az = (az * 1664525 + 1013904223) >>> 0) / 4294967296;
  let malos = 0, alej = 0, tomas = 0;
  for (let i = 0; i < 20000; i++) {
    const c = azar() < 0.5 ? PAL : COL, lim = c.radio * (1 + (c.suelta ?? 1));
    if (!N.control) { if (azar() < 0.2) { N.tomar("tubo"); if (N.tomarControl(c.id)) malos++; N.cancelar(); } N.tomarControl(c.id); tomas++; continue; }
    const k = [PAL, COL].find((q) => q.id === N.control.id), l2 = k.radio * (1 + (k.suelta ?? 1)), d = azar() * l2 * 1.4, sigue = N.dedoEnControl(dedo(k, d));
    if (sigue !== (d <= l2)) malos++; if (!sigue) alej++;
    if (N.revisar().length) malos++;
    void lim;
  }
  ok(malos === 0 && alej > 1000 && tomas > 1000, `mono: en 20000 pasos la regla se cumple siempre (${alej} veces se alejó, ${tomas} tomas, ${malos} fallas)`);
}
// ---------------------------------------------------------------- tacto real, etapa 1 (docs/maitl-tacto.md)
const DATOS = JSON.parse(readFileSync(new URL("../../../interactivos/maitl/tacto.json", import.meta.url), "utf8"));
console.log("== 12 · tacto.json: los datos de la pieza se revisan al cargar (nunca un valor inventado)");
{
  const T = leerTacto(DATOS);
  ok(Object.keys(T.objetos).join() === "capsula,tubo,pesa" && T.fijos.length === 2 && T.controles.collarin.friccion === 1 && T.objetos.pesa.casa[2] === -0.13, "el de la página de prueba carga: 3 objetos con su casa, 2 fijos y 1 control");
  const falla = (cambio, texto) => { const d = structuredClone(DATOS); cambio(d); try { leerTacto(d); return false; } catch (e) { return e.message.startsWith("Tacto: ") && e.message.includes(texto); } };
  ok(falla((d) => { delete d.objetos.pesa.masa_g; }, "falta el peso"), "un objeto sin peso no carga");
  ok(falla((d) => { d.objetos.pesa.masa_g = -5; }, "masa_g"), "ni con un peso que no sirve");
  ok(falla((d) => { d.objetos.tubo.material = "cristal"; }, "no está en la tabla"), "ni con un material que no está en la tabla");
  ok(falla((d) => { d.objetos.tubo.forma = { tipo: "capsula", radio: 0.01 }; }, "forma"), "ni con una forma incompleta");
  ok(falla((d) => { d.inventario.pop(); }, "no en el inventario"), "todo lo que se carga tiene que estar en el inventario");
  ok(falla((d) => { d.inventario.push({ ...d.inventario[0] }); }, "dos veces"), "y una sola vez");
  ok(falla((d) => { d.inventario[0].zona = "bodega"; }, "zona"), "en una zona de la mesa común");
  ok(falla((d) => { d.objetos.tubo.pezo = 3; }, "no se conoce «pezo»"), "una clave mal escrita se dice (no se ignora)");
  ok(falla((d) => { d.controles[0].friccion = 2; }, "friccion"), "la fricción de un control va de 0 a 1");
  ok(falla((d) => { delete d.controles[0].max; }, "min y max"), "un control con topes dice su recorrido");
  ok(retraso_s(5) === 0 && retraso_s(10) === 0 && cerca(retraso_s(100), 0.06) && cerca(retraso_s(1000), 0.18) && retraso_s(180) > 0.06 && retraso_s(180) < 0.11 && cerca(retraso_s(9e9), 0.25),
    `tabla de peso: 10 g → 0 ms, 100 g → 60, 180 g → ${(retraso_s(180) * 1000).toFixed(0)}, 1 kg → 180, tope 250`);
  ok(MATERIALES.vidrio.golpe_aviso_m_s > 0 && MATERIALES.metal.golpe_rompe_m_s === null, "la tabla de materiales dice desde qué rapidez avisa cada uno (o que no le pasa nada)");
  let sinMasa = false; try { paraAgarre(leerTacto({ ...DATOS, objetos: { ...DATOS.objetos, pesa: { material: "metal", masa: "pieza", forma: DATOS.objetos.pesa.forma } } })); } catch (e) { sinMasa = e.message.includes("masa(id)"); }
  ok(sinMasa, "masa: \"pieza\" sin que la pieza diga la masa: no arma");
}
// la mesa de la página de prueba, armada desde sus datos
const SUPS12 = [{ id: "azulejo", x: 0.13, y: 0.007, z: 0.07, radio: 0.05, centra: false }, { id: "gradilla", x: -0.13, y: 0.012, z: 0.07, radio: 0.022, acepta: (o) => o.id === "tubo" }];
function mesaT(extra = {}) {
  const A = paraAgarre(leerTacto(DATOS)), ev = [];
  const N = crearAgarre({ objetos: A.objetos.map((o) => ({ ...o, sobre: o.id === "tubo" ? "gradilla" : "mesa" })), inventario: A.inventario, obstaculos: () => A.obstaculos,
    mesa: { y: 0, valida: true }, limites: { x: [-0.22, 0.22], z: [-0.2, 0.22], yMax: 0.34 }, superficies: () => SUPS12, plano: () => 0.185,
    alPoner: (o, s2, d) => ev.push(["poner", o.id, s2?.id ?? "mesa", d.rapidez]), alCaer: (o, d) => ev.push(["caer", o.id, d.rapidez, d.altura]), ...extra });
  return { N, ev, A };
}
console.log("== 13 · peso que se siente: lo cargado sigue a la mano con un retraso que sale de su masa");
{
  // cuánto tarda en recorrer el 90 % de 15 cm (sin tope de velocidad de mano, para medir solo el peso)
  const t90 = (id, fps, masa) => {
    const { N } = mesaT({ velocidad: 50, ...(masa ? { objetos: [{ id, x: 0.15, y: 0, z: -0.13, radio: 0.025, forma: DATOS.objetos.pesa.forma, masa, sobre: "mesa" }], inventario: [id] } : null) });
    N.tomar(id); correr(N, 2, 1 / 120); const x0 = N.objeto(id).x, z0 = N.objeto(id).z;
    const d = z0 > 0 ? -1 : 1, va = () => (N.objeto(id).z - z0) * d;       // hacia el centro de la mesa (cabe en sus límites)
    N.llevar(x0, z0 + 0.15 * d); let t = 0, pasado = 0;
    while (va() < 0.135 && t < 3) { N.paso(1 / fps); t += 1 / fps; }
    for (let i = 0; i < 3 * fps; i++) { N.paso(1 / fps); pasado = Math.max(pasado, va() - 0.15); }
    return { t, pasado, fin: va(), mal: N.revisar() };
  };
  const pesa = t90("pesa", 120), pesa30 = t90("pesa", 30), caps = t90("capsula", 120), tubo = t90("tubo", 120);
  ok(Math.abs(pesa.t - 0.18) <= 0.02, `la pesa de 1 kg tarda ${(pesa.t * 1000).toFixed(0)} ms en llegar al 90 % (180 ± 20)`);
  ok(caps.t > 0.03 && caps.t < pesa.t / 2 && tubo.t < caps.t, `la cápsula de 85 g, ${(caps.t * 1000).toFixed(0)} ms; el tubo de 25 g, ${(tubo.t * 1000).toFixed(0)} ms: lo ligero va casi pegado al dedo`);
  ok(pesa.pasado <= 1e-9 && cerca(pesa.fin, 0.15, 1e-6) && pesa.mal.length === 0, "llega justo a donde está la mano: no se pasa ni rebota");
  ok(Math.abs(pesa30.t - pesa.t) <= 1 / 30 + 1e-9 && cerca(pesa30.fin, 0.15, 1e-6), `igual a 30 que a 120 cuadros por segundo (${(pesa30.t * 1000).toFixed(0)} ms contra ${(pesa.t * 1000).toFixed(0)})`);
  let m = 1000; const viva = t90("pesa", 120, () => m), antes = viva.t; m = 5; const ligera = t90("pesa", 120, () => m);
  ok(Math.abs(antes - 0.18) <= 0.02 && ligera.t <= 2 / 120 + 1e-9, "la masa puede venir de la pieza (un vaso se aligera al vaciarlo): con 5 g va pegado al dedo");
  // sin masa declarada: como antes (pegado a la mano, a su velocidad)
  const { N } = mesa(); N.tomar("tubo"); correr(N, 2); N.llevar(0, 0.2); N.paso(0.05);
  ok(cerca(Math.hypot(N.objeto("tubo").x + 0.2, N.objeto("tubo").z - 0.05), 1.2 * 0.05, 1e-9) && N.objeto("tubo").ladeo.z === 0, "un objeto sin masa declarada se mueve como antes (pegado a la mano, sin ladearse)");
  // se ladea al arrancar y al frenar, hasta 4°, y queda derecho
  const T2 = mesaT().N; T2.tomar("pesa"); correr(T2, 2, 1 / 120); T2.llevar(-0.1, -0.13); let lad = 0; for (let i = 0; i < 240; i++) { T2.paso(1 / 120); lad = Math.max(lad, Math.abs(T2.objeto("pesa").ladeo.z)); }
  ok(lad > 0.01 && lad <= 4 * Math.PI / 180 + 1e-9 && T2.objeto("pesa").ladeo.z === 0 && T2.objeto("pesa").ladeo.x === 0, `al arrancar y frenar se ladea (hasta ${(lad * 180 / Math.PI).toFixed(1)}°, tope 4°) y termina derecho`);
  // con peso tampoco atraviesa: la pesa lanzada contra el mechero se detiene en su orilla
  const T3 = mesaT().N; T3.tomar("pesa"); T3.altura(0.02); correr(T3, 2, 1 / 120); T3.llevar(0.1, 0); correr(T3, 2, 1 / 120); T3.altura(0.02); correr(T3, 1, 1 / 120); T3.llevar(-0.15, 0);
  let dentro = 0; for (let i = 0; i < 360; i++) { T3.paso(1 / 120); const o = T3.objeto("pesa"); for (const q of T3.solidos("pesa")) if (tocan(o.f, o.x, o.y, o.z, q)) dentro++; }
  ok(dentro === 0 && T3.revisar().length === 0, "con todo y su peso, la pesa no se mete en el mechero (lo libra por arriba o se detiene)");
}
console.log("== 14 · lo soltado se queda donde cae, y la mesa sabe con qué rapidez tocó");
{
  const { N, ev } = mesaT();
  N.tomar("capsula"); correr(N, 2); N.llevar(-0.05, 0.16); correr(N, 2); N.altura(0.2); correr(N, 2); N.soltar(); correr(N, 2);
  const o = N.objeto("capsula"), r = ev.find((e) => e[0] === "caer");
  ok(o.estado === "quieto" && o.sobre === "mesa" && cerca(o.y, 0) && cerca(o.x, -0.05, 1e-3) && cerca(o.z, 0.16, 1e-3), "soltada en el aire, cae derecho y queda sobre la mesa, ahí donde cayó");
  ok(r && cerca(r[2], Math.sqrt(2 * 9.81 * 0.2), 1e-6), `alCaer dice la rapidez del golpe: ${r?.[2].toFixed(2)} m/s desde 20 cm (√(2·g·h))`);
  const p0 = [o.x, o.y, o.z]; correr(N, 30);
  ok(o.x === p0[0] && o.y === p0[1] && o.z === p0[2] && N.revisar().length === 0, "medio minuto después sigue ahí: nada la regresa a su lugar");
  ok(N.tomar("capsula"), "y se puede volver a tomar de donde quedó");
  correr(N, 2); N.llevar(0.13, 0.07); correr(N, 2); N.altura(0); correr(N, 3);
  const pu = ev.find((e) => e[0] === "poner");
  ok(pu && pu[2] === "azulejo" && pu[3] > 0 && pu[3] <= 0.5 + 1e-9, `alPoner dice a cuánto tocó al bajarla con la mano (${pu?.[3].toFixed(2)} m/s)`);
  // encima de otra cosa también se queda: la cápsula sobre la pesa
  N.tomar("capsula"); correr(N, 2); N.altura(0.25); N.llevar(0.15, -0.13); correr(N, 3); N.soltar(); correr(N, 2);
  ok(N.objeto("capsula").sobre === "pesa" && cerca(N.objeto("capsula").y, 0.06, 1e-6) && N.revisar().length === 0, "soltada sobre la pesa, queda apoyada en su tapa (a 6 cm)");
}
console.log("== 15 · inventario conservado y cero teletransportes");
{
  const { N } = mesaT();
  ok(N.revisar().length === 0, "la mesa recién armada está limpia");
  N.colocar("capsula", { x: 0.07, y: 0, z: 0.15, sobre: "mesa" });
  ok(N.revisar().length === 0, "dejar algo donde ya estaba no es un salto");
  N.colocar("capsula", { x: -0.1, y: 0, z: 0.1, sobre: "mesa" });
  ok(N.revisar().some((t) => t.startsWith("teletransporte: «capsula» (colocar)")), "mover un objeto sin la mano (regresarlo solo a su lugar) queda anotado como teletransporte");
  N.teletransportes.length = 0;
  N.colocar("capsula", { x: 0.07, y: 0, z: 0.15, sobre: "mesa" }, { motivo: "reinicio" }); N.colocar("tubo", { x: -0.13, y: 0.012, z: 0.07, sobre: "gradilla" }, { motivo: "rescate" });
  ok(N.revisar().length === 0 && N.reinicios === 1 && N.rescates === 1, "con su motivo sí se vale: «Empezar de nuevo» (reinicio) y lo que se salió de la mesa (rescate)");
  N.colocar("capsula", { x: 0, y: 0, z: 0.1, sobre: "mesa" }, { motivo: "porque sí" });
  ok(N.teletransportes.length === 1, "un motivo inventado no cuenta");
  N.teletransportes.length = 0; N.colocar("capsula", { x: 0.07, y: 0, z: 0.15, sobre: "mesa" }, { motivo: "reinicio" });
  N.tomar("tubo"); correr(N, 2); N.cancelar({ x: 0.1, y: 0, z: 0.1, sobre: "mesa" });
  ok(N.teletransportes.length === 1 && N.teletransportes[0].motivo === "cancelar", "quitarle algo a la mano y aparecerlo en otro lado, también");
  N.teletransportes.length = 0; N.colocar("tubo", { x: -0.13, y: 0.012, z: 0.07, sobre: "gradilla" }, { motivo: "reinicio" });
  N.tomar("tubo"); correr(N, 2); N.cancelar(); const enAire = N.objeto("tubo").estado; correr(N, 2);
  ok(enAire === "cae" && N.objeto("tubo").estado === "quieto" && N.revisar().length === 0, "vaciar la mano sin lugar (cambio de modo) lo deja caer donde está: no aparece abajo de golpe");
  N.colocar("pesa", { x: 0, y: 0.2, z: 0.1, sobre: null }, { motivo: "reinicio" });
  ok(N.revisar().some((t) => t.includes("quieto sin estar sobre nada")), "inventario: algo quieto que no está sobre nada se reporta");
  let dos = false; try { crearAgarre({ objetos: [{ id: "a" }, { id: "a" }] }); } catch { dos = true; }
  let falta = false; try { crearAgarre({ objetos: [{ id: "a" }], inventario: ["a", "b"] }); } catch { falta = true; }
  ok(dos && falta, "un objeto repetido, o uno del inventario que no existe, no arma la mesa");
}
console.log(`== 16 · mono de tacto: ${GESTOS / 2} gestos al azar en la mesa de tacto.json (inventario conservado, cero teletransportes)`);
{
  const corre = (semilla) => {
    let s = semilla >>> 0;
    const azar = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const entre = (a, b) => a + (b - a) * azar(), uno = (l) => l[Math.floor(azar() * l.length)];
    const { N, A } = mesaT({ plano: () => entre(0, 0.34) }), IDS = A.inventario, CASA = Object.fromEntries(A.objetos.map((o) => [o.id, [o.x, o.y, o.z]]));
    const fallas = []; let tomas = 0, caidas = 0, reinicios = 0, entra = 0, h = 0;
    const pasoV = (dt) => {
      const id = N.mano?.id, a = id ? { ...N.objeto(id) } : null, antes = id ? new Map(N.solidos(id).map((q) => [q.id, [q.x, q.y, q.z, tocan(a.f, a.x, a.y, a.z, q)]])) : null;
      N.paso(dt);
      if (!id || N.mano?.id !== id) return;
      const o = N.objeto(id);
      for (const q of N.solidos(id)) { const p = antes.get(q.id); if (p && !p[3] && p[0] === q.x && p[1] === q.y && p[2] === q.z && tocan(o.f, o.x, o.y, o.z, q)) entra++; }
    };
    for (let k = 0; k < GESTOS / 2 && fallas.length < 5; k++) {
      const g = uno(["tomar", "tomar", "llevar", "llevar", "llevar", "altura", "altura_abajo", "soltar", "soltar", "pasos", "pasos", "pasos", "encima", "cancelar", "mover", "reiniciar"]);
      try {
        if (g === "tomar") { if (N.tomar(uno(IDS))) tomas++; }
        else if (g === "llevar") N.llevar(entre(-0.3, 0.3), entre(-0.25, 0.25));
        else if (g === "altura") N.altura(entre(0, 0.34));
        else if (g === "altura_abajo") { N.altura(0); for (let i = 0; i < 60; i++) pasoV(1 / 30); }
        else if (g === "soltar") { if (N.mano) caidas++; N.soltar(); for (let i = 0; i < 40; i++) pasoV(1 / 30); }
        else if (g === "pasos") for (let i = 0; i < 20; i++) pasoV(entre(0.004, 0.05));
        else if (g === "cancelar") N.cancelar();
        else if (g === "mover") { N.apuntar(rayo(CAMS.frente, [entre(-0.2, 0.2), 0.2, entre(-0.2, 0.2)])); N.mover(rayo(CAMS.frente, [entre(-0.2, 0.2), 0.2, entre(-0.2, 0.2)])); N.desapuntar(); }
        else if (g === "encima" && N.mano) { const q = N.objeto(uno(IDS.filter((i) => i !== N.mano.id))); N.altura(0.3); N.llevar(q.x + entre(-0.02, 0.02), q.z + entre(-0.02, 0.02)); for (let i = 0; i < 60; i++) pasoV(1 / 30); N.soltar(); for (let i = 0; i < 40; i++) pasoV(1 / 30); }
        else if (g === "reiniciar" && azar() < 0.15) { N.cancelar(); for (const id of IDS) N.colocar(id, { x: CASA[id][0], y: CASA[id][1], z: CASA[id][2], sobre: id === "tubo" ? "gradilla" : "mesa" }, { motivo: "reinicio" }); reinicios++; }
      } catch (err) { fallas.push(`gesto ${k} (${g}) tronó: ${err.message}`); }
      const r = N.revisar(); if (r.length) fallas.push(`gesto ${k} (${g}): ${r.slice(0, 3).join("; ")}`);
      if (N.objetos().length !== IDS.length || N.objetos().filter((o) => o.estado === "mano").length > 1) fallas.push(`gesto ${k} (${g}): el inventario cambió`);
      for (const o of N.objetos()) h = (Math.imul(h, 31) + Math.round(o.x * 1e6) + Math.round(o.y * 1e6) * 7 + Math.round(o.z * 1e6) * 13) | 0;
    }
    return { fallas, tomas, caidas, reinicios, entra, h, tele: N.teletransportes.length };
  };
  const a = corre(SEMILLA ^ 0x7ac70), b = corre(SEMILLA ^ 0x7ac70);
  for (const f of a.fallas) console.log("    ·", f);
  ok(a.fallas.length === 0, "después de cada gesto: inventario completo, cada cosa en un solo lugar, nada encimado ni flotando");
  ok(a.tele === 0, `cero teletransportes: nada se movió sin la mano, sin caer o sin reinicio (${a.tele})`);
  ok(a.entra === 0, `con peso, lo que se carga nunca entró en otra cosa (${a.entra})`);
  ok(a.tomas > 100 && a.caidas > 100 && a.reinicios > 5, `el mono sí tomó (${a.tomas}), soltó (${a.caidas}) y reinició la mesa (${a.reinicios})`);
  ok(a.h === b.h, "misma semilla, mismos gestos, mismas posiciones (determinista)");
}
console.log("== el platillo baja con lo que tiene encima");
{
  // un platillo de balanza: baja 12 mm con peso y rebota. Con cuadros lentos baja varios milímetros entre dos cuadros (27 dic)
  for (const fps of [6, 10, 30, 60, 120]) for (const conMas of [false, true]) {
    const forma = { tipo: "cilindro", radio: 0.01, alto: 0.03 }, P = { id: "platillo", x: 0, y: 0.1, z: 0, radio: 0.05, varios: true }; let vy = 0, brincos = 0, separado = 0, caidas = 0, puesto = false;
    const N = crearAgarre({ objetos: [{ id: "a", x: 0.01, y: 0.105, z: 0, radio: 0.01, forma }, { id: "b", x: 0.2, y: 0, z: 0, radio: 0.01, sobre: "mesa", forma }], mesa: { y: 0 }, limites: { x: [-0.4, 0.4], z: [-0.25, 0.25], yMax: 0.35 }, inventario: ["a", "b"], superficies: () => [{ ...P }], plano: () => 0.2, alCaer: () => caidas++ });
    N.tomar("a"); N.llevar(0.01, 0); correr(N, 2, 1 / fps); N.soltar();
    const dt = 1 / fps; let antes = "";
    for (let t = 0; t < 6; t += dt) {
      N.paso(Math.min(0.1, dt)); const a = N.objeto("a"), en = a.estado === "quieto" ? a.sobre : a.estado; if (puesto && en !== "platillo") brincos++; if (en === "platillo") puesto = true; antes = en;
      for (let k = 0; k < 20; k++) { vy += (-90 * (P.y - 0.1) - (en === "platillo" ? 1.08 : 0) - 3 * vy) * dt / 20; P.y += vy * dt / 20; if (conMas) P.x = 0.01 * (0.1 - P.y) / 0.012; }
      N.acompanar(); if (puesto) separado = Math.max(separado, Math.abs(N.objeto("a").y - P.y));
    }
    ok(antes === "platillo" && brincos === 0 && caidas <= 1, `a ${fps} cuadros por segundo${conMas ? ", de lado también" : ""}: se queda en el platillo (se salió ${brincos} veces)`);
    ok(separado < 1e-9 && N.teletransportes.length === 0 && N.revisar().length === 0, `y siempre pegado a él (lo más separado: ${(separado * 1000).toFixed(2)} mm)${N.revisar().join("; ")}`);
    ok(N.objeto("b").x === 0.2 && N.objeto("b").y === 0, "lo que está en la mesa no se mueve");
    if (fps === 60 && !conMas) { P.x = 0.3; P.id = "otro"; correr(N, 2); ok(N.objeto("a").sobre === "mesa", "si se lo quitan, sí cae"); }
  }
}
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN");
process.exit(mal ? 1 : 0);
