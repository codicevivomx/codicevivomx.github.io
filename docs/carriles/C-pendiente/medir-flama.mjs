import { writeFileSync } from "node:fs";
const C = "C:/Users/Gato/Documents/biblioteca-C";
export default async ({ chrome, anota }) => {
  const op = { ancho: 360, alto: 800, dpr: 2, movil: true, listo: "!!document.querySelector(\"[data-mini]\")" }, A = await chrome("sw", C);
  const mide = (ms) => A.evalua(`new Promise((ok) => { const t = []; let a = performance.now(); const t0 = a; const f = (n) => { t.push(n - a); a = n; if (n - t0 < ${ms}) requestAnimationFrame(f); else { t.sort((x, y) => x - y); ok(JSON.stringify({ cps: Math.round(t.length * 1000 / (n - t0)), p50: Math.round(t[t.length >> 1]), escala: +__flama.estado().escala.toFixed(2), fase: __flama.estado().fase })); } }; requestAnimationFrame(f); })`);
  try {
    await A.abrir("interactivos/sub-flama/index.html", op); await A.w(800);
    await A.evalua("(document.querySelector(\"[data-mini]\").click(),1)"); for (let i = 0; i < 60 && !(await A.evalua("!!window.__flama")); i++) await A.w(200); await A.w(1500);
    anota("afuera", await mide(2000)); await A.evalua("(__flama.$('entrar').click(),1)"); await A.w(6000); anota("dentro", await mide(3000)); await A.foto("a98-dentro");
    await A.evalua("(() => { const g = __flama.$('gas'); g.value = 18; g.dispatchEvent(new Event('input', { bubbles: true })); return 1; })()"); await A.w(700); anota("bajando el gas", await mide(2000));
    await A.w(3000); anota("al final", await mide(2500)); await A.w(1500); await A.foto("a98-final");
  } finally { writeFileSync(new URL("../fin", import.meta.url), ""); }
};
