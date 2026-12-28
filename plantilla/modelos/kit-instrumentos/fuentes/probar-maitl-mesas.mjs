// Mesas de ejemplo de Maitl (interactivos/maitl/mesas/) con dedos de verdad: etapa 3 (huecos y objetos acostados),
// etapa 4 (agarres, herramientas y la mano que rodea el aire caliente) y etapa 5 (encajes). La lógica sola: probar-maitl-huecos, -agarres y -encajes.mjs. Las ayudas (llevar, bajar…) son las de probar-maitl.mjs.
// uso: node probar-maitl-mesas.mjs [raiz plantilla/interactivos] [carpeta de capturas]   (Node ≥ 22, Chrome, con turno)
//      ANCHO=360 MESA=agarres node probar-maitl-mesas.mjs      (un solo tamaño, una sola mesa)
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SALIDA = process.argv[3] || join(tmpdir(), "carril-A", "mesas");
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const P = "__mesas";
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8032, gpu: process.env.GPU === "1" });
const ev = (e) => A.evalua(e);
async function hasta(expr, tope = 8000) { const t0 = Date.now(); while (Date.now() - t0 < tope) { if (await ev(expr).catch(() => false)) return true; await A.w(60); } return false; }
// quieto: ningún gesto abierto y nada cambia entre dos cuadros separados 200 ms (posiciones, mano y cámara)
const foto = `JSON.stringify([${P}.M.estado().objetos, ${P}.M.estado().mano, ${P}.cam()])`;
// y al menos tres cuadros dibujados: con la PC cargada, en 200 ms puede no haber ninguno
const quieto = () => hasta(`(() => { if (${P}.M.gesto()) return false; const a = ${foto}; return new Promise((r) => setTimeout(() => { let k = 0; const c = () => (++k < 3 ? requestAnimationFrame(c) : r(a === ${foto})); c(); }, 200)); })()`);
const toca = (type, pts) => A.cdp("Input.dispatchTouchEvent", { type, touchPoints: pts.map((p, i) => ({ x: Math.round(p.x), y: Math.round(p.y), id: p.id ?? i })) });
async function toque(p, ms = 50) { await toca("touchStart", [p]); await A.w(ms); await toca("touchEnd", []); }
async function arrastre(a, b, pasos = 10, soltar = true) {
  await toca("touchStart", [a]);
  for (let k = 1; k <= pasos; k++) { await toca("touchMove", [{ x: a.x + (b.x - a.x) * k / pasos, y: a.y + (b.y - a.y) * k / pasos }]); await A.w(16); }
  if (soltar) await toca("touchEnd", []);
}
const pantalla = (id) => ev(`${P}.M.pantalla("${id}")`);
const reiniciar = async (vista = "completa") => { await ev(`(${P}.reiniciar(), ${P}.ponerCam(${JSON.stringify(vista)}), true)`); await quieto(); };
async function tomar(id) { await toque(await pantalla(id)); await hasta(`${P}.M.sostiene() === "${id}"`, 2000); await quieto(); }
// un punto del lienzo sin nada encima (ni botones ni textos) desde el que cabe un arrastre de (dx, dy)
const libre = (dx, dy) => ev(`(() => { const c = document.querySelector("canvas"), r = c.getBoundingClientRect(), es = (x, y) => document.elementFromPoint(x, y) === c;
  for (const fy of [0.62, 0.7, 0.5, 0.78, 0.42, 0.56]) for (const fx of [0.5, 0.35, 0.65, 0.2, 0.8]) {
    const x = r.left + r.width * fx, y = r.top + r.height * fy;
    if (es(x, y) && es(x + ${dx}, y + ${dy}) && es(x + ${dx} / 2, y + ${dy} / 2) && x + ${dx} > 20 && x + ${dx} < r.right - 70 && y + ${dy} > r.top + 150 && y + ${dy} < r.bottom - 150) return { x, y };
  } return null; })()`);
// como el alumno: lleva lo que tiene en la mano hasta (x, z) de la mesa arrastrando desde un lugar libre, mira y corrige
async function llevar(x, z, tol = 0.004, vueltas = 4) {
  for (let k = 0; k < vueltas; k++) {
    // el dedo baja en un lugar libre; lo que recorra sobre el plano de trabajo es lo que se mueve el objeto
    const e = await ev(`(() => { const n = ${P}.M.nucleo, o = n.objeto(n.mano.id); return Math.hypot(o.x - ${x}, o.z - ${z}); })()`);
    if (e <= tol) return true;
    let hecho = false;
    for (const [fx, fy] of [[0.5, 0.62], [0.35, 0.7], [0.6, 0.5], [0.3, 0.55], [0.5, 0.75], [0.65, 0.68], [0.4, 0.45]]) {
      const d = await ev(`(() => { const m = ${P}.M, n = m.nucleo, o = n.objeto(n.mano.id), c = document.querySelector("canvas"), r = c.getBoundingClientRect(), s = { x: r.left + r.width * ${fx}, y: r.top + r.height * ${fy} };
        const q = m.enPlano(s.x, s.y); if (!q) return null;
        const b = m.pantallaDe([q[0] + ${x} - o.x, n.mano.meta, q[1] + ${z} - o.z]); if (!b) return null;
        const l = Math.hypot(b.x - s.x, b.y - s.y) || 1, f = { x: b.x + (b.x - s.x) / l * 4, y: b.y + (b.y - s.y) / l * 4 };   // 4 px: lo que el dedo anda antes de mandar
        const es = (p) => document.elementFromPoint(p.x, p.y) === c;
        const fr = m.elementos.flecha.getBoundingClientRect(); if (s.x > fr.left - 6 && s.x < fr.right + 6 && s.y > fr.top - 6 && s.y < fr.bottom + 6) return null;   // ahí está la flecha: ese dedo sería de la altura
        return es(s) && es(f) && es({ x: (s.x + f.x) / 2, y: (s.y + f.y) / 2 }) ? { s, f } : null; })()`);
      if (!d) continue;
      await arrastre(d.s, d.f, 12); await quieto(); hecho = true; break;
    }
    if (!hecho) return false;
  }
  const o = await ev(`(() => { const n = ${P}.M.nucleo, o = n.objeto(n.mano.id); return Math.hypot(o.x - ${x}, o.z - ${z}); })()`);
  return o <= tol * 2.5;
}
// la flecha pegada al objeto: dónde está y si el dedo la alcanza (ningún control de la página cae encima: el dedo llega al lienzo)
const flecha = () => ev(`(() => { const q = ${P}.M.elementos.flecha, r = q.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  return { ver: !q.hidden && getComputedStyle(q).visibility !== "hidden", x, y, w: r.width, h: r.height, izq: r.left, der: r.right, arr: r.top, aba: r.bottom, libre: document.elementFromPoint(x, y) === document.querySelector("canvas") }; })()`);
async function altura(h, tol = 0.002, vueltas = 4) {
  for (let k = 0; k < vueltas; k++) {
    const d = await ev(`(() => { const m = ${P}.M, n = m.nucleo; if (!n.mano) return null; const o = n.objeto(n.mano.id), a = m.pantallaDe([o.x, o.y, o.z]), b = m.pantallaDe([o.x, ${h}, o.z]); return { y: o.y, dy: b.y - a.y }; })()`);
    if (!d || Math.abs(d.y - h) <= tol) return true;
    const fl = await flecha(); if (!fl.ver) return false;
    const dy = Math.max(6 - fl.y, Math.min((await ev("innerHeight")) - 6 - fl.y, d.dy));
    await arrastre({ x: fl.x, y: fl.y }, { x: fl.x, y: fl.y + dy }, 10); await quieto();
  }
  return Math.abs((await ev(`(() => { const n = ${P}.M.nucleo; return n.mano ? n.objeto(n.mano.id).y : ${h}; })()`)) - h) <= tol * 2.5;
}
// bajar con la flecha hasta tocar lo que hay debajo (y un poco más, como quien lo asienta)
async function bajar(vueltas = 4) {
  for (let k = 0; k < vueltas; k++) {
    const d = await ev(`(() => { const m = ${P}.M, n = m.nucleo; if (!n.mano) return null; const o = n.objeto(n.mano.id), piso = n.apoyo(n.mano.tx, n.mano.tz).y, a = m.pantallaDe([o.x, o.y, o.z]), b = m.pantallaDe([o.x, piso, o.z]); return { h: o.y - piso, dy: b.y - a.y }; })()`);
    if (!d) return true;
    const fl = await flecha(); if (!fl.ver) return false;
    const dy = Math.min((await ev("innerHeight")) - 6 - fl.y, Math.max(8, d.dy) + 14);
    await arrastre({ x: fl.x, y: fl.y }, { x: fl.x, y: fl.y + dy }, 10); await A.w(350);
    if (d.h < 1e-4) break;
  }
  await quieto(); return true;
}

const nuc = (expr) => ev(`(() => { const n = ${P}.M.nucleo; return ${expr}; })()`);
const donde = (id) => nuc(`(({ x, y, z, tumbo }) => ({ x, y, z, tumbo }))(n.objeto("${id}"))`);
const cerca = (a, b, tol = 0.003) => Math.hypot(a.x - b.x, a.z - b.z) < tol;
const TAM = [[360, 640], [390, 844], [412, 915], [1280, 720], [1920, 1080]].filter(([w]) => !process.env.ANCHO || +process.env.ANCHO === w);

const HAY = (m) => !process.env.MESA || process.env.MESA === m;

try {
  if (HAY("huecos")) for (const [ancho, alto] of TAM) {
    console.log(`== huecos · ${ancho} × ${alto}`);
    await A.abrir("maitl/mesas/index.html?mesa=huecos", { ancho, alto, dpr: ancho < 500 ? 3 : 1, listo: `!!window.${P} && ${P}.listo()` });
    await quieto(); await A.foto(`huecos-${ancho}-0-inicio.png`);
    ok((await ev(`${P}.revisar()`)).length === 0, "la mesa empieza sin nada encimado");
    const tapados = [];
    for (const id of ["vaso", "canica", "cubo", "termometro", "tubo", "botella"]) { const p = await pantalla(id); if (await ev(`document.elementFromPoint(${p.x}, ${p.y}) !== document.querySelector("canvas")`)) tapados.push(id); }
    ok(!tapados.length, `ningún control tapa un objeto${tapados.length ? ": " + tapados : ""}`);

    // la canica entra al vaso, y el vaso se la lleva
    let v = await donde("vaso");
    await tomar("canica"); await llevar(v.x, v.z); await bajar(); await quieto();
    let c = await donde("canica");
    ok(cerca(c, v, 0.03) && c.y > 0.002 && c.y < 0.02, `la canica quedó dentro del vaso, sobre su piso (y ${(c.y * 1000).toFixed(1)} mm)`);
    await A.foto(`huecos-${ancho}-1-canica.png`);
    await tomar("vaso"); ok((await nuc("n.mano?.id")) === "vaso", "un toque toma el vaso");
    await llevar(-0.04, 0.09); await bajar(); await quieto();
    v = await donde("vaso"); c = await donde("canica");
    ok(cerca(c, v, 0.03) && v.x > -0.07, `la canica viaja con el vaso (vaso x ${v.x.toFixed(3)})`);

    // el termómetro se para dentro del vaso
    await tomar("termometro"); await llevar(v.x + 0.018, v.z - 0.014); await bajar(); await quieto();
    const t = await donde("termometro");
    ok(cerca(t, v, 0.03) && !(t.tumbo?.k > 0), "el termómetro queda de pie dentro del vaso");
    await A.foto(`huecos-${ancho}-2-termometro.png`);

    // el tubo sale de la gradilla y se acuesta en la mesa; al volver a su hoyo queda de pie
    await tomar("tubo"); await llevar(0.06, 0.1); await bajar(); await quieto();
    let q = await donde("tubo");
    ok(q.tumbo?.k === 1 && q.y < 0.02, "el tubo fuera de su gradilla se acuesta");
    await A.foto(`huecos-${ancho}-3-tubo.png`);
    await tomar("tubo"); await llevar(-0.13, -0.08, 0.002); await bajar(); await quieto();
    q = await donde("tubo");
    ok(!(q.tumbo?.k > 0) && Math.abs(q.y - 0.008) < 0.002, `el tubo vuelve a su hoyo y queda de pie (y ${(q.y * 1000).toFixed(1)} mm)`);

    // fuera de la mesa: cae y regresa a su lugar
    await tomar("cubo"); await llevar(0.235, 0.05, 0.01); await ev(`${P}.M.soltar()`);
    ok(await hasta(`${P}.EV.some((e) => e[0] === "salirse" && e[1] === "cubo")`, 3000), "lo que se suelta fuera de la mesa se cae");
    ok(await ev(`document.getElementById("pista").classList.contains("aviso") && document.getElementById("pista").getBoundingClientRect().height < innerHeight * 0.16`), "el aviso de que se cayó no tapa la mesa");
    await A.w(900); await quieto(); const u = await donde("cubo");
    ok(cerca(u, { x: 0.03, z: 0.06 }, 0.01) && u.y < 0.001, `y regresa a su lugar (${u.x.toFixed(3)}, ${u.z.toFixed(3)})`);
    const h = await ev(`${P}.hechas()`); ok(h.length === 4, `las cuatro tareas quedan marcadas (${h})`);
    ok((await ev(`${P}.revisar()`)).length === 0, "nada quedó encimado");
    await A.foto(`huecos-${ancho}-4-final.png`);

    // dos dedos mueven la cámara sin soltar
    await tomar("botella"); const o0 = await donde("botella"), cam0 = JSON.stringify(await ev(`${P}.cam()`));
    ok((await nuc("n.mano?.id")) === "botella", "se toma la botella (dos cilindros)");
    const s = await libre(40, 0) || { x: ancho / 2, y: alto * 0.6 };
    await toca("touchStart", [s, { x: s.x + 60, y: s.y }]);
    for (let k = 1; k <= 10; k++) { await toca("touchMove", [{ x: s.x + 6 * k, y: s.y }, { x: s.x + 60 + 6 * k, y: s.y }]); await A.w(16); }
    await toca("touchEnd", []); await quieto();
    ok((await nuc("n.mano?.id")) === "botella" && cam0 !== JSON.stringify(await ev(`${P}.cam()`)) && cerca(o0, await donde("botella"), 0.002), "dos dedos giran la cámara; no la sueltan ni la mueven");
    await reiniciar(); ok((await ev(`${P}.hechas()`)).length === 0 && cerca(await donde("vaso"), { x: -0.1, z: 0.05 }, 0.001), "«Empezar de nuevo» deja todo en su lugar");
  }
  if (HAY("agarres")) for (const [ancho, alto] of TAM) {
    console.log(`== agarres · ${ancho} × ${alto}`);
    await A.abrir("maitl/mesas/index.html?mesa=agarres", { ancho, alto, dpr: ancho < 500 ? 3 : 1, listo: `!!window.${P} && ${P}.listo() && ${P}.MANO?.lista` });
    await quieto(); await A.foto(`agarres-${ancho}-0-inicio.png`);
    ok((await ev(`${P}.revisar()`)).length === 0, "la mesa empieza sin nada encimado");
    const paso = (q) => ev(`${P}.EV.some((e) => e.join() === "${q}")`);
    // la columna: cuánto se ha metido la mano en ella desde aquí (se mira en cada cuadro)
    await ev(`(() => { window.__peor = -1; const n = ${P}.M.nucleo, ver = () => { const p = n.puntoMano(); if (p && ${P}.X.E.prendida && p.y > 0.11501 && p.y < 0.31499) window.__peor = Math.max(window.__peor, 0.035 - Math.hypot(p.x, p.z + 0.04)); requestAnimationFrame(ver); }; ver(); return true; })()`);
    await toque(await pantalla("capsula")); await A.w(300);
    ok(!(await nuc("n.mano")) && (await paso("negar,capsula,caliente")), "caliente, con la mano no se toma");
    await tomar("pinzas"); ok((await ev(`${P}.MANO.estado().pose`)) === "aros" && (await ev(`${P}.MANO.visible`)), "la mano aparece con los dedos en los aros");
    await A.foto(`agarres-${ancho}-1-pinzas.png`);
    await toque(await pantalla("capsula")); ok(await hasta(`${P}.M.sostiene() === "capsula" && ${P}.M.herramienta() === "pinzas"`, 4000), "tocar la cápsula con las pinzas en la mano la prende"); await quieto();
    await llevar(0, -0.04, 0.003); await altura(0.15); await quieto();
    ok(await paso("entrar,capsula,flama"), "con las pinzas la cápsula llega a la flama");
    ok(await ev(`(() => { const e = document.getElementById("estado").getBoundingClientRect(), v = document.getElementById("vistas").getBoundingClientRect(); return e.bottom <= v.top + 2 || e.right <= v.left; })()`), "el renglón «En la mano» no queda bajo las vistas"); await A.foto(`agarres-${ancho}-2-flama.png`);
    ok((await ev("window.__peor")) < 1e-5, "y la mano queda fuera del aire caliente");
    await altura(0.2); await llevar(-0.015, 0.11, 0.003); await bajar(); await hasta(`${P}.M.sostiene() === "pinzas"`, 3000);
    ok(await paso("poner,capsula,azulejo") && (await nuc("n.mano?.id")) === "pinzas", "al dejarla en el azulejo, las pinzas siguen en la mano");
    // dos dedos sobre la herramienta: abren y aprietan; la cámara no se mueve
    await quieto(); await A.w(5200); const cam0 = JSON.stringify(await ev(`${P}.cam()`));
    const pt = await ev(`(() => { const o = ${P}.M.nucleo.objeto("pinzas"); return [-0.05, 0.03].map((d) => ${P}.M.pantallaDe([o.x + d, o.y + 0.006, o.z])); })()`), apr = await ev(`${P}.EV.filter((e) => e[0] === "apretar").length`);
    const m = { x: (pt[0].x + pt[1].x) / 2, y: (pt[0].y + pt[1].y) / 2 };
    await toca("touchStart", [pt[0]]); await A.w(30); await toca("touchStart", pt);
    for (let k = 1; k <= 10; k++) { await toca("touchMove", pt.map((q) => ({ x: q.x + (m.x - q.x) * k * 0.07, y: q.y + (m.y - q.y) * k * 0.07 }))); await A.w(16); }
    await toca("touchEnd", []); await quieto();
    ok((await ev(`${P}.EV.filter((e) => e[0] === "apretar").length`)) === apr + 1 && JSON.stringify(await ev(`${P}.cam()`)) === cam0, "dos dedos sobre las pinzas las aprietan y la cámara no se mueve");
    const s = await libre(40, 0) || { x: ancho / 2, y: alto * 0.6 };
    await toca("touchStart", [s, { x: s.x + 60, y: s.y }]); for (let k = 1; k <= 10; k++) { await toca("touchMove", [{ x: s.x + 6 * k, y: s.y }, { x: s.x + 60 + 6 * k, y: s.y }]); await A.w(16); } await toca("touchEnd", []); await quieto();
    ok(JSON.stringify(await ev(`${P}.cam()`)) !== cam0 && (await ev(`${P}.M.herramienta()`)) === "pinzas", "dos dedos fuera de ellas sí giran la cámara, sin soltarlas");
    // la punta seguía en el borde de la cápsula: al apretar la prendieron. «Soltar» abre las pinzas y la cápsula se queda donde estaba
    ok((await ev(`${P}.M.sostiene()`)) === "capsula", "apretadas sobre el borde de la cápsula, la vuelven a prender");
    await ev(`(${P}.M.soltar(), true)`); await quieto(); ok((await nuc("n.mano?.id")) === "pinzas" && !(await nuc("n.mano.con")), "«Soltar» abre las pinzas y no las suelta"); await A.w(4600);
    await ev(`${P}.ponerCam("completa")`); await llevar(0.137, 0.12, 0.01); await bajar(); await quieto(); ok(!(await nuc("n.mano")), "las pinzas se dejan en la mesa");
    // ya fría, con la mano; y al cruzar sobre la flama, la mano la rodea
    await tomar("capsula"); ok((await nuc("n.puntoMano()?.agarre")) === "borde" && (await ev(`${P}.MANO.estado().pose`)) === "pellizcar", "ya fría se toma del borde, con pellizco");
    await altura(0.18); await llevar(-0.12, -0.074); await llevar(0.12, -0.074); await quieto();
    ok((await paso("rodear,capsula,aire")) && (await ev("window.__peor")) < 1e-5 && (await donde("capsula")).x > 0.1, `la mano rodea el aire caliente y sigue (se metió ${((await ev("window.__peor")) * 1000).toFixed(2)} mm)`);
    await llevar(0, -0.074, 0.05); await A.foto(`agarres-${ancho}-3-rodea.png`);
    const h = await ev(`${P}.hechas()`); ok(h.length === 4, `las cuatro tareas quedan marcadas (${h})`); await ev(`${P}.M.soltar()`); await quieto(); await A.w(800);
    ok((await ev(`${P}.revisar()`)).length === 0 && !(await ev(`${P}.MANO.visible`)), "nada quedó encimado y la mano se fue");
    await reiniciar(); await tomar("tubo"); await A.foto(`agarres-${ancho}-4-tubo.png`);
  }
  if (HAY("encajes")) for (const [ancho, alto] of TAM) {
    console.log(`== encajes · ${ancho} × ${alto}`);
    await A.abrir("maitl/mesas/index.html?mesa=encajes", { ancho, alto, dpr: ancho < 500 ? 3 : 1, listo: `!!window.${P} && ${P}.listo()` });
    await quieto(); await A.foto(`encajes-${ancho}-0-inicio.png`);
    ok((await ev(`${P}.revisar()`)).length === 0 && (await nuc('n.enEncaje("hoyo_uno") + n.enEncaje("rosca")')) === "tubotapa", "la mesa empieza sin nada encimado, con los tubos y la tapa en su lugar");
    const en = (id) => nuc(`n.enEncaje("${id}")`), paso = (q) => ev(`${P}.EV.some((e) => e.join() === "${q}")`);
    // meter: sale, se acuesta en la mesa y vuelve a su hoyo
    await tomar("tubo"); await llevar(0.05, 0.03, 0.01); await quieto(); ok((await nuc("n.mano?.id")) === "tubo" && !(await en("hoyo_uno")), "el tubo sale de su hoyo");
    await llevar(-0.2, -0.03, 0.003); await bajar(); ok((await en("hoyo_uno")) === "tubo", "y vuelve a entrar"); await A.foto(`encajes-${ancho}-1-tubo.png`);
    // ocupado
    await tomar("tubo"); await llevar(-0.15, -0.03, 0.003); await bajar(); ok((await paso("negar,tubo,ocupado")) && (await nuc("n.mano?.id")) === "tubo", "en el hoyo del otro no entra: ocupado"); await altura(0.2); const llego = await llevar(-0.2, -0.03, 0.003), desde = await donde("tubo"); await ev(`${P}.M.soltar()`); await A.w(900); await quieto(); ok((await en("hoyo_uno")) === "tubo", `soltado arriba de su hoyo, cae adentro${(await en("hoyo_uno")) === "tubo" ? "" : " " + JSON.stringify({ llego, desde })}`);
    // colgar: de lado y a la altura del gancho
    await tomar("pesa"); await llevar(0.13, -0.05, 0.006); await altura(0.12); await llevar(0.13, -0.08, 0.004); await llevar(0.077, -0.08, 0.004); await bajar(); await quieto();
    ok((await en("gancho")) === "pesa" && !(await nuc("n.mano")), "la pesa queda colgada de su gancho"); await A.foto(`encajes-${ancho}-2-pesa.png`);
    await tomar("capsula"); await llevar(-0.04, 0.01, 0.005); await bajar(); ok((await en("aro")) === "capsula", "la cápsula queda en su aro");
    // enroscar: apretada no sale; arrastrar sobre ella la afloja, sin mover la cámara
    await toque(await pantalla("tapa")); await A.w(300); ok((await paso("negar,tapa,enroscado")) && !(await nuc("n.mano")), "apretada, la tapa no se toma");
    await quieto(); const cam0 = JSON.stringify(await ev(`${P}.cam()`));
    for (let k = 0; k < 14 && !(await paso("rosca,tapa,suelto")); k++) { const p = await pantalla("tapa"); await arrastre({ x: p.x - 5, y: p.y }, { x: Math.min(p.x + 90, ancho - 6), y: p.y }, 12); await A.w(60); }
    await quieto(); ok((await paso("rosca,tapa,suelto")) && JSON.stringify(await ev(`${P}.cam()`)) === cam0, "el dedo sobre la tapa la afloja y la cámara no se mueve"); await A.foto(`encajes-${ancho}-3-tapa.png`);
    await tomar("tapa"); ok((await nuc("n.mano?.id")) === "tapa", "ya suelta, se toma"); await llevar(0.1, 0.1, 0.006); await llevar(0.17, 0.08, 0.003); await bajar(); ok((await en("rosca")) === "tapa", "y vuelve a quedar en el frasco");
    await ev('(document.getElementById("alternativos").open = true, true)'); await A.w(200); for (let k = 0; k < 6; k++) await ev('(document.getElementById("b-apretar").click(), true)'); await quieto(); ok((await nuc('n.objeto("tapa").rosca')) === 540, "el botón «Apretar la tapa» hace lo mismo");
    await A.foto(`encajes-${ancho}-4-final.png`); await ev('(document.getElementById("alternativos").open = false, true)');
    const h = await ev(`${P}.hechas()`); ok(h.length === 4 && (await ev(`${P}.revisar()`)).length === 0, `las cuatro tareas quedan marcadas y nada encimado (${h})`);
  }
  if (HAY("mano")) {
    console.log("== otra mano, sin tocar la página");
    await A.abrir("maitl/mesas/index.html?mesa=agarres&mano=solida", { ancho: 390, alto: 844, dpr: 3, listo: `!!window.${P} && ${P}.listo() && ${P}.MANO?.lista` }); await quieto();
    await tomar("pinzas"); await A.w(500); ok((await ev(`${P}.MANO.modelo()`)) === "solida" && (await ev(`${P}.MANO.estado().pose`)) === "aros", "?mano=solida cambia modelo y aspecto, con la misma postura"); await A.foto("mano-solida.png");
  }
} catch (e) { console.log("  MAL se cortó:", e.message); mal++; }
const errs = await ev("JSON.stringify(window.__errores||[])").catch(() => "[]"); ok(errs === "[]", `sin errores (${errs})`);
const cons = A.consola.filter((l) => !/favicon/.test(l)); ok(cons.length === 0, `consola limpia${cons.length ? ": " + cons.slice(0, 3).join(" | ") : ""}`);
A.cerrar();
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN");
process.exit(mal ? 1 : 0);
