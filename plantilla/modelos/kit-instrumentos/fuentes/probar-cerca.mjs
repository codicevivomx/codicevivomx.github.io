// probar-cerca.mjs — kit v3: las vistas de cerca nunca piden algo que no se ve (Node ≥ 22, Chrome; puerto 8011)
//   node probar-cerca.mjs [raiz plantilla/interactivos] [carpeta de capturas]
// En 360×740, 390×844 y 412×915: estereoscópico por los oculares (las 6 piezas a la vista y tocables, gira con el dedo,
// «Ver todo» y dos toques regresan, el interruptor 3D prende la luz) y microscopio por el ocular (sus 8 controles a la vista).
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const R = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SAL = process.argv[3] || join(tmpdir(), "carril-A", "cerca-capturas");
let mal = 0; const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
for (const m of ["360x740", "390x844", "412x915"]) {
  const [ancho, alto] = m.split("x").map(Number);
  const A = await arrancar({ raiz: R, salida: SAL });
  try {
    console.log("==", m);
    await A.abrir("estereoscopio/index.html?captura=1", { ancho, alto, listo: "!!window.__estereo && __estereo.listo()" });
    await A.w(600); await A.evalua("__estereo.abrirOcular()"); await A.w(1200);
    const vis = async () => JSON.parse(await A.evalua(`JSON.stringify((() => { const r = document.querySelector('#lienzo-o canvas').getBoundingClientRect();
      return ["enfoque", "selector", "dioptrias", "tubos", "interruptor_arriba", "interruptor_abajo"].filter((k) => { const p = __estereo.pantallaControl(k); return !(p && p.x >= r.left + 4 && p.x <= r.right - 4 && p.y >= r.top + 4 && p.y <= r.bottom - 4 && document.elementFromPoint(p.x, p.y)?.tagName === 'CANVAS'); }); })())`));
    let f = await vis(); ok(!f.length, `se ven y se pueden tocar las 6 piezas (${f.join(",") || "todas"})`);
    const r = JSON.parse(await A.evalua(`JSON.stringify(document.querySelector('#lienzo-o canvas').getBoundingClientRect())`));
    const cam = async () => JSON.parse(await A.evalua("JSON.stringify(__estereo.cam())")); const igual = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 0.004; const c0 = await cam();
    await A.arrastrar(r.x + 12, r.y + r.height * 0.75, 120, -30); await A.w(900);
    const c1 = await cam();
    ok(!igual(c0, c1), "arrastrar en un lugar libre gira el 3D (no está congelado)");
    await A.foto(`oc2-${m}-girado.png`);
    for (let k = 0; k < 5; k++) await A.pellizco(r.x + r.width / 2, r.y + r.height / 2, 30, 300);
    await A.arrastrar(r.x + 12, r.y + r.height * 0.75, -300, 120, 6, 8);
    await A.w(900);
    const v = await A.evalua(`(() => { const b = document.getElementById('o-vertodo').getBoundingClientRect(); return b.width > 0 && b.top >= 0 && b.bottom <= innerHeight && document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2)?.id === 'o-vertodo'; })()`);
    ok(v, "«Ver todo» visible y tocable estando perdido");
    await A.evalua("document.getElementById('o-vertodo').click()"); await A.w(500);
    const cv = await cam(); ok(igual(cv, c0), JSON.stringify([c0, cv]) + " «Ver todo» regresa al encuadre completo");
    await A.arrastrar(r.x + 12, r.y + r.height * 0.75, 150, 0); await A.w(600);
    await A.toque(r.x + 12, r.y + 40, 90); await A.toque(r.x + 12, r.y + 40, 1200);
    const cd = await cam(); ok(igual(cd, c0), JSON.stringify([c0, cd]) + " dos toques regresan al encuadre completo");
    // prende la luz tocando el interruptor 3D (lo que pide la pista)
    const p = JSON.parse(await A.evalua(`JSON.stringify(__estereo.pantallaControl("interruptor_arriba"))`));
    await A.toque(p.x, p.y, 700);
    ok(await A.evalua("__estereo.E.luz_arriba"), "tocar el interruptor 3D prende la luz de arriba");
    f = await vis(); ok(!f.length, "tras girar y regresar, siguen a la vista");
    await A.foto(`oc2-${m}-luz.png`);
    ok(await A.evalua("JSON.stringify(window.__errores||[])") === "[]", "sin errores");
  } finally { A.cerrar(); }
}
for (const m of ["360x740", "390x844", "412x915"]) {
  const [ancho, alto] = m.split("x").map(Number);
  const A = await arrancar({ raiz: R, salida: SAL });
  try {
    console.log("== microscopio", m);
    await A.abrir("microscopio-demo/index.html?captura=1", { ancho, alto, listo: "!!window.__demo" });
    await A.w(1500); await A.evalua("__demo.abrirOcular()"); await A.w(2500);
    const no = JSON.parse(await A.evalua(`JSON.stringify((() => { const c = document.querySelector('.lienzo-o canvas'), r = c.getBoundingClientRect();
      return ["interruptor", "intensidad", "revolver", "macro", "micro", "diafragma", "pinza", "laminilla"].filter((k) => { const p = __demo.pantallaControl(k); return !(p && p.x >= r.left + 4 && p.x <= r.right - 4 && p.y >= r.top + 4 && p.y <= r.bottom - 4 && document.elementFromPoint(p.x, p.y) === c); }); })())`));
    ok(!no.length, `por el ocular se ven sus 8 controles (${no.join(",") || "todos"})`);
    await A.foto(`micro-ocular-${m}.png`);
  } finally { A.cerrar(); }
}
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN"); process.exit(mal ? 1 : 0);
