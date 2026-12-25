// El microscopio en PC con la tarjeta de Guíame (25 dic): la mesa va en el hueco de la derecha, la tarjeta no tapa la calidad ni el cuaderno, y con el
// dedo en una perilla la vista no se corre aunque crezca lo de arriba. En cel la tarjeta no cuenta de lado. Es lo que pide probar-tarjeta-lado.mjs a las
// demás piezas; el microscopio tiene su propio marco (demo.js). También mide si la perilla sigue bajo el dedo.
//   node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-marco-pc" "node plantilla/modelos/microscopio/fuentes/probar-marco-pc.mjs"
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { mkdirSync } from "node:fs";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SALIDA = process.argv[2] || join(tmpdir(), "carril-A", "marco-pc"); mkdirSync(SALIDA, { recursive: true });
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8063 }); let mal = 0; const ok = (/** @type {boolean} */ c, /** @type {string} */ t) => { console.log(`  ${c ? "ok " : "MAL"} ${t}`); if (!c) mal++; };
const marco = () => A.evalua("__demo.marco()"), dist = (/** @type {any} */ p, /** @type {any} */ q) => Math.hypot(p.x - q.x, p.y - q.y), barra = (/** @type {number} */ px) => A.evalua(`(document.querySelector(".barra").style.paddingBottom = "${px}px", 1)`);
const quieto = async () => { let a = await marco(); for (let i = 0; i < 40; i++) { await A.w(300); const b = await marco(); if (!(await A.evalua("__demo.viajando()")) && Math.abs(a.a - b.a) + Math.abs(a.b - b.b) + Math.abs(a.i - b.i) < 0.5) return b; a = b; } return a; };
// lo que hay en la mesa cabe entero: las esquinas de cada malla visible, dentro del lienzo y arriba de la ayuda (el cable y las sombras no cuentan)
const caben = async (/** @type {string} */ cuando) => { const r = await A.evalua(`(() => { const { THREE, escena, camara, renderer } = __demo.tres(), q = renderer.domElement.getBoundingClientRect(), ay = document.getElementById("pista"), a = ay && !ay.hidden && ay.offsetHeight ? ay.getBoundingClientRect().top : q.bottom, out = [], v = new THREE.Vector3(); escena.updateMatrixWorld();
  for (const [id, o] of Object.entries(__tlahcuilo.nodos)) { if (!/caja|papel|frasco|laminilla/.test(id) || !o.visible) continue; let y = -1e9, x0 = 1e9, x1 = -1e9; o.traverse((m) => { if (!m.isMesh || !m.visible || !m.geometry.attributes.position) return; const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i += 3) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).project(camara); y = Math.max(y, q.top + (1 - v.y) / 2 * q.height); const x = q.left + (v.x + 1) / 2 * q.width; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }); if (y > -1e8) out.push({ n: id, y: Math.round(y), x0: Math.round(x0), x1: Math.round(x1) }); }
  return { a: Math.round(a), out, llaves: Object.keys(__tlahcuilo.nodos) }; })()`);
  ok(r.out.length > 0 && r.out.every((/** @type {any} */ o) => o.y <= r.a), `${cuando}, lo de la mesa cabe entero (límite ${r.a}): ${r.out.map((/** @type {any} */ o) => `${o.n} ${o.y}`).join(", ") || "nada medido: " + r.llaves}`); };
// en cel, el microscopio entero (de la punta del ocular a la base) dentro de la franja libre: ni pestañas ni tarjeta encima
const entero = async (/** @type {string} */ cuando) => { const m = await marco(), r = await A.evalua(`(() => { const { THREE, escena, camara, renderer } = __demo.tres(), H = renderer.domElement.clientHeight, v = new THREE.Vector3(); escena.updateMatrixWorld();
  const orilla = (id) => { let y0 = 1e9, y1 = -1e9; __tlahcuilo.nodos[id].traverse((o) => { if (!o.isMesh || !o.visible || !o.geometry.attributes.position) return; const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).project(camara); const y = (1 - v.y) / 2 * H; y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }); return [Math.round(y0), Math.round(y1)]; };
  return { arriba: orilla("micro_ocular")[0], abajo: orilla("micro_base")[1] }; })()`);
  ok(m.a > 0 && r.arriba >= m.a - 2 && r.abajo <= m.b + 2, `${cuando}, el microscopio cabe entero: ${r.arriba}–${r.abajo} en la franja ${m.a.toFixed(0)}–${m.b.toFixed(0)}`); };
try {
  for (const [ancho, alto] of [[1366, 768], [1920, 1080], [433, 880], [360, 740], [360, 640]]) {
    console.log(`== ${ancho} × ${alto}`); const pc = ancho > 600;
    await A.abrir("microscopio-demo/index.html?captura=1&calidad=ligera", { ancho, alto, movil: !pc, dpr: pc ? 1 : 2, listo: "!!window.__tlahcuilo && !!__tlahcuilo.nivel && !!window.__demo" }); await A.w(2500);
    ok(!(await quieto()).i, "sin la tarjeta, la mesa va al centro"); await A.foto(`marco-${ancho}x${alto}-inicio.png`); await (pc ? caben : entero)("al abrir"); await A.evalua(`(document.getElementById("b-guia").click(), 1)`); await A.w(1500); const m = await quieto(); await A.foto(`marco-${ancho}x${alto}-guia.png`);
    const t = await A.evalua(`(() => { const q = document.getElementById("pasos").getBoundingClientRect(); const tapa = [...document.querySelectorAll("button")].filter((b) => !b.closest("#pasos") && b.offsetWidth && b.offsetHeight && getComputedStyle(b).visibility !== "hidden").filter((b) => { const r = b.getBoundingClientRect(); return r.right > q.left + 1 && r.left < q.right - 1 && r.bottom > q.top + 1 && r.top < q.bottom - 1; }).map((b) => (b.id || b.textContent.trim()).slice(0, 24)); return { der: q.right, tapa }; })()`);
    ok(pc ? Math.abs(m.i - (t.der + 12)) < 3 : !m.i, pc ? `con la tarjeta, la mesa va en el hueco de la derecha (${Math.round(m.i)} px)` : "en cel la tarjeta no cuenta de lado"); ok(!t.tapa.length, `la tarjeta no tapa ningún botón ${t.tapa.join(", ")}`);
    await (pc ? caben : entero)("con la tarjeta");
    // el dedo en el tornillo grande mientras lo de arriba crece, como un letrero que pasa a dos renglones
    const p = await A.evalua(`__demo.pantallaControl("macro")`); ok((await A.evalua(`__demo.controlEn(${p.x}, ${p.y})`)) === "macro", "el tornillo grande está a la vista y se deja tomar");
    const m0 = await marco(); await A.puntero("abajo", p.x, p.y); await A.w(150); await barra(150); await A.w(1200); const m1 = await marco(), p1 = await A.evalua(`__demo.pantallaControl("macro")`); await A.puntero("arriba", p.x, p.y);
    ok(Math.abs(m1.a - m0.a) + Math.abs(m1.b - m0.b) + Math.abs(m1.i - m0.i) < 0.5 && dist(p, p1) < 1.5, `con el dedo puesto la vista no se corre (${dist(p, p1).toFixed(1)} px)`);
    await A.w(600); const m2 = await quieto(); console.log(`     al soltar, la franja va de ${m1.a.toFixed(0)}–${m1.b.toFixed(0)} a ${m2.a.toFixed(0)}–${m2.b.toFixed(0)}`); await barra(0); await quieto();
    if (pc) { await A.evalua(`(document.getElementById("pasos-cerrar").click(), 1)`); await A.w(800); ok(!(await quieto()).i, "al cerrar la tarjeta, la mesa regresa al centro"); }
  }
  const er = A.consola.filter((/** @type {string} */ x) => x.startsWith("ERROR")); ok(!er.length, "sin errores en la página " + (er[0] || "").slice(0, 200));
} finally { A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
