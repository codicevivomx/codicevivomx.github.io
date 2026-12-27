// Guíame en el cel: en cada paso la pieza queda fuera de la tarjeta, responde al dedo y la flecha cae sobre ella; y por los oculares,
// «Seguir» está en la pantalla y se puede tocar, se cumpla o no la predicción.
//   node plantilla/interactivos/estereoscopio/pruebas/captura-guia-celular.mjs <carpeta> [360x640,390x844] [fuente]      (con turno: abre Chrome; unos 40 s por tamaño)
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const TAM = (process.argv[3] || "360x640,360x740,360x800,390x844,433x961").split(",").map((t) => t.split("x").map(Number)), FUENTE = process.argv[4] === "fuente" ? "&fuente" : "";
const A = await arrancar({ raiz: join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), salida: process.argv[2], puerto: 8063, gpu: true }); let mal = 0;
const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const hasta = async (c, ms = 15000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await A.evalua(c)) return true; } catch { /* cambia la página */ } await A.w(100); } ok(false, "no llegó: " + c); return false; };
const pon = (est) => A.evalua(`(() => { Object.assign(__estereo.E, { placa: "blanca", luz_arriba: true, luz_abajo: false, aumento: 2, ipd: 60, altura: 56.75, dioptria: 0 }, ${JSON.stringify(est)}); __estereo.cambio(); return true; })()`);
const alPaso = async (id) => { await A.evalua(`__estereo.irPaso(__estereo.pasoDe("${id}"))`); return hasta(`__estereo.paso()?.id === "${id}"`); };
const quieta = async () => { await A.w(250); await hasta("!__estereo.viajando()"); let a = ""; for (let i = 0; i < 30; i++) { const b = await A.evalua("JSON.stringify([__estereo.cam(), __estereo.camaraKit().marco(), document.querySelector('.kit-senal')?.className])"); if (a === b) return; a = b; await A.w(150); } };
// cada paso con lo que falta por hacer en él
const PASOS = [["placa", { placa: "cristal" }], ["luz", { luz_arriba: false }], ["aumento2", { aumento: 4 }], ["tubos", { ipd: 72 }], ["enfoca", { altura: 70 }], ["dioptria", { dioptria: 4 }], ["luz_abajo", {}], ["luz_abajo", { placa: "cristal" }],
  ["luz_regresa", { placa: "cristal", luz_arriba: false, luz_abajo: true }], ["aumento4", {}], ["afina", { aumento: 4, altura: 70 }], ["apaga", { aumento: 4 }], ["regresa", { aumento: 4, luz_arriba: false }]];
try {
  for (const [ancho, alto] of TAM) {
    const n = `${ancho} × ${alto}`;
    await A.abrir(`interactivos/estereoscopio/index.html?captura=1${FUENTE}`, { ancho, alto, dpr: 2, listo: "!!window.__estereo" });
    await A.evalua(`document.getElementById("empezar").click()`);
    if (!await hasta("__estereo.listo()", 20000)) continue;
    await A.evalua(`document.querySelectorAll(".kit-bienvenida").forEach((x) => x.remove()); document.querySelectorAll("dialog[open]").forEach((d) => d.close()); __estereo.abrirGuia(true)`);
    for (const [id, est] of PASOS) {
      await pon(est); if (!await alPaso(id)) continue;
      await A.w(700); await quieta();
      const v = JSON.parse(await A.evalua("JSON.stringify(__estereo.aLaVista())"));
      ok(v?.dentro && v.tocable && v.libre && v.flecha === true, `${n} · ${id}: «${v?.c}» a la vista, se puede tocar y la flecha cae sobre ella`);
      await A.foto(`${ancho}x${alto}-${id}-${v?.c}.png`);
    }
    await A.evalua("__estereo.abrirOcular()");
    for (const [predice, compara, est] of [["predice_luz", "compara_luz", { placa: "cristal", luz_arriba: false, luz_abajo: true }], ["predice_aumento", "compara_aumento", { aumento: 4 }]]) for (const cual of [0, 1, 2]) {
      await A.evalua("__estereo.tlamatini().olvidar()"); await pon({}); if (!await alPaso(predice)) continue; await A.w(400);      // que la tarjeta ya sea la de este paso
      const dijo = await A.evalua(`(async () => { for (let i = 0; i < 40; i++) { const b = [...document.querySelectorAll("#pasos .paso-acciones button")].filter((x) => x.checkVisibility() && !/^\\s*Seguir/.test(x.textContent)); if (b.length > 1) { const e = b[${cual}]; if (!e) return ""; e.click(); return e.textContent; } await new Promise((r) => setTimeout(r, 100)); } return "sin opciones"; })()`);
      if (!dijo) continue;
      await A.w(300); await pon(est); if (!await alPaso(compara)) continue;
      await A.w(700);
      const m = JSON.parse(await A.evalua(`(() => { const b = [...document.querySelectorAll("#pasos button")].find((x) => /^\\s*Seguir/.test(x.textContent) && x.checkVisibility()); if (!b) return "null"; const q = b.getBoundingClientRect(); const e = (y) => document.elementFromPoint(q.left + q.width / 2, y); return JSON.stringify({ y: [Math.round(q.top), Math.round(q.bottom)], x: q.left + q.width / 2, libre: [q.top + 3, q.bottom - 3].every((y) => b.contains(e(y))) }); })()`));
      await A.foto(`${ancho}x${alto}-${compara}-${cual}.png`);
      ok(m?.libre, `${n} · ${compara} («${dijo.trim()}»): «Seguir» entero en la pantalla ${m ? m.y : "(no está)"}`);
      if (m?.libre && cual === 0) { await A.toque(m.x, (m.y[0] + m.y[1]) / 2); ok(await A.evalua(`__estereo.paso()?.id !== "${compara}"`), `${n} · ${compara}: al tocar «Seguir» se avanza`); }
    }
  }
} finally { const e = A.consola.filter((x) => !/favicon/.test(x)); if (e.length) { mal++; console.log("consola:", JSON.stringify(e).slice(0, 900)); } await A.cerrar(); }
console.log(mal ? `MAL: ${mal}` : "TODO BIEN");
process.exitCode = mal ? 1 : 0;
