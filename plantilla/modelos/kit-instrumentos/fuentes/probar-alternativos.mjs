// «Controles alternativos» cabe en pantalla: en cada pieza que lo tiene, en la vista normal y en la de cerca (ocular o
// lectura), a 360, 390 y 412 px de ancho, se abre cada panel y se revisa que el panel y todo lo que trae (botones,
// perillas, textos) queden dentro del ancho de la pantalla. Lo halló probar-mono.mjs (16 dic): en microscopio y
// estereoscopio el panel de la escena se salía 26 px por la derecha a 360 px.
//   node turno.mjs "probar-alternativos" "node probar-alternativos.mjs"      (Node ≥ 22, Chrome; puerto 8043)
//   node probar-alternativos.mjs [raiz plantilla/interactivos] [carpeta de capturas] [pieza,…]
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SALIDA = process.argv[3] || join(tmpdir(), "carril-A", "alternativos");
// pieza, gancho y cómo se entra a su vista de cerca (null: no tiene)
const PIEZAS0 = [
  ["microscopio-demo", "__demo", `document.getElementById("b-ocular").click()`],
  ["estereoscopio", "__estereo", `document.getElementById("b-ocular").click()`],
  ["balanza", "__balanza", `__balanza.abrirOcular()`],
];
const PIEZAS = process.argv[4] ? PIEZAS0.filter((x) => process.argv[4].split(",").includes(x[0])) : PIEZAS0;
const ANCHOS = [[360, 640], [390, 844], [412, 915]];
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };

// abre cada panel que está a la vista y mide: regresa [{ id, panel: [izq, der], fuera: [{ que, izq, der }] }]
const MEDIR = `(async () => {
  const sal = [], W = document.documentElement.clientWidth, espera = (ms) => new Promise((r) => setTimeout(r, ms));
  for (const d of document.querySelectorAll("details.alternativos")) {
    if (!d.getClientRects().length) continue;                       // el de la otra vista: escondido
    d.open = true; await espera(350);
    const m = d.querySelector(".mandos"), r = m.getBoundingClientRect(), fuera = [];
    for (const el of [m, ...m.querySelectorAll("button, input, select, p, label, .perilla")]) {
      const q = el.getBoundingClientRect(); if (!q.width || !q.height) continue;
      if (q.left < -1 || q.right > W + 1) fuera.push({ que: el === m ? "el panel" : (el.id ? "#" + el.id : el.tagName.toLowerCase() + (el.className ? "." + String(el.className).split(" ")[0] : "")), izq: Math.round(q.left), der: Math.round(q.right) });
    }
    sal.push({ id: d.id || "(sin id)", ancho: W, panel: [Math.round(r.left), Math.round(r.right)], fuera });
    d.open = false; await espera(150);
  }
  return JSON.stringify(sal);
})()`;

for (const [pieza, g, cerca] of PIEZAS) {
  console.log("==", pieza);
  for (const [ancho, alto] of ANCHOS) {
    const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8043 });   // cada medida en su navegador
    try {
      await A.abrir(`${pieza}/index.html?captura=1`, { ancho, alto, dpr: 3, listo: `!!window.${g} && (${g}.listo ? ${g}.listo() : true)` });
      await A.w(800);
      for (const vista of ["normal", "de cerca"]) {
        if (vista === "de cerca") { if (!cerca) continue; await A.evalua(cerca); await A.w(1800); }
        const R = JSON.parse(await A.evalua(MEDIR));
        if (!R.length) { console.log(`  --  ${ancho} px, vista ${vista}: sin «Controles alternativos» a la vista`); continue; }
        for (const p of R) {
          ok(!p.fuera.length, `${ancho} px, vista ${vista}, #${p.id}: el panel (${p.panel[0]}–${p.panel[1]} px) y su contenido caben en ${p.ancho} px${p.fuera.length ? " — se salen: " + p.fuera.map((x) => `${x.que} ${x.izq}–${x.der}`).join(", ") : ""}`);
          if (p.fuera.length || process.env.FOTOS) { await A.evalua(`document.getElementById(${JSON.stringify(p.id)}).open = true`); await A.w(300); await A.foto(`${p.fuera.length ? "fuera" : "panel"}-${pieza}-${ancho}-${vista.replace(/ /g, "-")}-${p.id}.png`); await A.evalua(`document.getElementById(${JSON.stringify(p.id)}).open = false`); }
        }
      }
      const errs = await A.evalua("JSON.stringify(window.__errores||[])");
      ok(errs === "[]", `${ancho} px: sin errores (${errs})`);
    } finally { A.cerrar(); await A.w(600); }
  }
}
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN");
process.exit(mal ? 1 : 0);
