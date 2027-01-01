// Cada cuadro de la práctica del microscopio, parado en el mismo momento, para comparar encuadres. Con turno.mjs. Un Chrome, una página por ancho.
//   node fotos-cuadros.mjs <carpeta> <nombre>     (RAIZ=<plantilla/interactivos de otra copia>; ANCHOS=360,433,1920; PRUEBA='{"luz":{"p":[…],"t":[…]}}' prueba un encuadre sin tocar el código; LEJOS=1 agrega vistas giradas y de lejos)
// Dice qué parte de la pantalla ocupan el microscopio y la caja, y si algo de la caja queda fuera o bajo un botón.
import { arrancar } from "./probador.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const [SAL, NOMBRE] = process.argv.slice(2), RAIZ = process.env.RAIZ || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8482, gpu: true }), ALTO = /** @type {Record<number, number>} */ ({ 360: 740, 433: 905, 1920: 1080 });
const MIDE = `(() => { const D = __demo, P = D.tres().partes, r = (x) => Math.round(x), W = innerWidth, H = innerHeight;
  let raiz = P.micro_base; while (raiz.parent) raiz = raiz.parent; const caja = (ns) => { let a = [1e9, 1e9, -1e9, -1e9]; for (const n of ns) (P[n] || raiz.getObjectByName(n)).traverse((o) => { if (!o.isMesh || o.userData.cvContorno || o.userData.control || /cable|clavija/.test(o.name + (o.parent?.name || ""))) return; o.geometry.boundingBox || o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox; for (let i = 0; i < 8; i++) { const v = b.min.clone().set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld), q = D.pantallaDe(v.toArray()); a = [Math.min(a[0], q.x), Math.min(a[1], q.y), Math.max(a[2], q.x), Math.max(a[3], q.y)]; } }); return a.map(r); };
  const t = [...document.querySelectorAll(".om-frase, .om-esquina, .om-lado > button, .om-decide, .om-cerca, .om-rotulo")].filter((b) => b.getClientRects().length && !b.closest("[data-fuera]")).map((b) => { const q = b.getBoundingClientRect(); return [b.className.split(" ").pop(), r(q.left), r(q.top), r(q.right), r(q.bottom)]; });
  const letras = [], F = document.querySelector(".om-frase"); if (F) { const tw = document.createTreeWalker(F, 4); for (let n; (n = tw.nextNode());) if (n.textContent.trim() && n.parentElement.checkVisibility({ opacityProperty: true, visibilityProperty: true })) { const g = document.createRange(); g.selectNodeContents(n); for (const q of g.getClientRects()) if (q.width > 2 && q.height > 2 && q.bottom <= F.getBoundingClientRect().bottom + 1) letras.push([q.left, q.top, q.right, q.bottom]); } }
  const oc = caja(["micro_ocular"]), toca = letras.some((q) => q[0] < oc[2] && q[2] > oc[0] && q[1] < oc[3] && q[3] > oc[1]);
  const m = caja(["micro_ocular", "micro_platina", "micro_base"]), k = caja(["micro_caja_laminillas"]); return JSON.stringify({ letras: letras.length, ocular: oc, tocaFrase: toca, alto: +((Math.min(H, m[3]) - Math.max(0, m[1])) / H).toFixed(2), micro: m, caja: k, cajaCompleta: k[0] >= 0 && k[1] >= 0 && k[2] <= W && k[3] <= H && !t.some((b) => b[1] < k[2] && b[3] > k[0] && b[2] < k[3] && b[4] > k[1]), tapan: t }); })()`;
let mal = 0;
for (const ancho of (process.env.ANCHOS || "360,433,1920").split(",").map(Number)) {
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=deluxe&fuente`, { ancho, alto: ALTO[ancho], movil: ancho < 900, dpr: ancho < 900 ? 2 : 1, listo: `window.__demo?.ojos?.()?.P.activa && __tlahcuilo.nivel === "deluxe" && !__tlahcuilo.cambiando` });
  await A.evalua(`(() => { const C = __demo.ojos().CUADROS, N = ${process.env.PRUEBA || "{}"}; for (const k in N) Object.assign(C[k], N[k]); return 1; })()`);
  const pasos = [["llegas", 0, ""], ["luz", 1, ""], ["laminilla", 2, "E.luz = true"], ["objetivo", 3, "D.objetos().aLaPlatina(); E.laminilla = true; E.lam = 0"], ["platina", 4, "E.rev = E.revVis = 0"]];
  for (const [n, k, antes] of pasos) {
    await A.evalua(`(() => { const D = __demo, E = D.E; ${antes}; D.cambio(); D.ojos().irAPaso(${k}, 0); return 1; })()`); await A.w(1300);
    const m = await A.evalua(MIDE); console.log(ancho, n, m); if (!/"tocaFrase":false/.test(m || "")) { mal++; console.log("MAL el ocular toca la frase"); } if (n === "laminilla" && !/"cajaCompleta":true/.test(m || "")) { mal++; console.log("MAL la caja no se ve completa"); } await A.foto(`${n}-${ancho}-${NOMBRE}.png`);
  }
  if (process.env.LEJOS) for (const [n, p] of /** @type {[string, number[]][]} */ ([["lejos", [0, 0.45, 1.05]], ["lejos-lado", [0.9, 0.35, 0.6]], ["lejos-bajo", [-0.55, 0.16, 0.95]], ["lejos-atras", [0.5, 0.5, -0.85]]])) { await A.evalua(`(__demo.ojos().modo("libre"), __demo.ojos().O.ir({ p: ${JSON.stringify(p)}, t: [0, 0.12, 0] }, { dur: 1 }), 1)`); await A.w(700); await A.foto(`${n}-${ancho}-${NOMBRE}.png`); }
}
const er = A.consola.filter((/** @type {string} */ x) => /^ERROR|mesa:/.test(x)); if (er.length) { mal++; console.log("MAL", er[0].slice(0, 400)); }
A.cerrar(); console.log(mal ? "MAL" : "TODO BIEN"); process.exit(mal);
