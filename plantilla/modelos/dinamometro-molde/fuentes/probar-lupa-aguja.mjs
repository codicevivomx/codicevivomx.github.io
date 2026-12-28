// probar-lupa-aguja.mjs — el círculo «La aguja, de cerca» (kit/pieza/detalle.js): se ve el modelo de verdad, en todo el recorrido y en los tres niveles;
// si falla, la dibujada; quieta, 0 dibujos. Con turno (CARRIL=<carril> node turno.mjs "probar-lupa-aguja" "node probar-lupa-aguja.mjs <carpeta> [360,433,1366,1920]").
//   … <carpeta> costo    cuánto cuesta en ligera con el procesador frenado 6 veces: la misma aguja moviéndose, con el modelo y con la dibujada (turno --medida)
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), SALIDA = process.argv[2] || join(tmpdir(), "carril-D", "lupa"), COSTO = process.argv[3] === "costo";
const PANTALLAS = [[433, 961, true], [360, 640, true], [1366, 768, false], [1920, 1080, false]].filter(([a]) => COSTO ? a === 433 : !process.argv[3] || process.argv[3].split(",").includes(String(a)));
let mal = 0; const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8074, gpu: true }), J = async (x) => JSON.parse(await A.evalua(`JSON.stringify(${x})`));
const hasta = async (c, ms, que) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(c).catch(() => false)) return true; await A.w(80); } ok(false, "no llegó: " + que); return false; };
const L = "__pieza.motores.Tlahcuilo.DETALLES[0]", TL = "__pieza.motores.Tlahcuilo", G = "Math.abs(__pieza.estado().aguja_grados)";
/** la práctica, en el paso de equilibrar con el latón en el platillo; se queda ahí aunque ya esté en equilibrio */
async function balanza(ancho, alto, movil, nivel) {
  await A.abrir(`interactivos/dinamometro-molde/index.html?calidad=${nivel}&seguir=0&conoce=0`, { ancho, alto, movil, dpr: movil ? 2 : 1, listo: "!!(window.__pieza && __pieza.abierta)" });
  await A.evalua(`(() => { window.__d = 0; for (const G of [WebGL2RenderingContext]) for (const k of ["drawElements", "drawArrays", "drawElementsInstanced", "drawArraysInstanced"]) { const f = G.prototype[k]; G.prototype[k] = function (...a) { window.__d++; return f.apply(this, a); }; } })()`);
  await A.evalua(`(__pieza.motores.propio.pon("laton", "platillo"), __pieza.motores.Tlamatini.irA("equilibra"), __pieza.motores.Tlamatini.v.f = null, 1)`);
  await hasta(`!${TL}.viajando && ${TL}.TLA.nivel === "${nivel}" && !${TL}.TLA.cambiando`, 45000, "la balanza en " + nivel);
}
const pesas = (a, b, c) => A.evalua(`(__pieza.poner("jinete_500", ${a}), __pieza.poner("jinete_100", ${b}), __pieza.poner("jinete_10", ${c}), 1)`);
if (COSTO) {
  await balanza(433, 961, true, "ligera"); await A.cdp("Emulation.setCPUThrottlingRate", { rate: 6 });
  // la pesita fina va y viene, como con el dedo: cada cuadro cambia la aguja y se dibuja todo
  const corre = async (real) => JSON.parse(await A.evalua(`(async () => { ${L}.falla = ${!real}; const T = [], C = []; let u = 0, k = 0; const d0 = __d; await new Promise((ok) => { const f = (t) => { if (u) T.push(t - u); u = t; __pieza.poner("jinete_10", +(5 + 5 * Math.sin(k++ / 12)).toFixed(2)); const a = performance.now(); if (k < 300) requestAnimationFrame(f); else ok(); }; requestAnimationFrame(f); }); T.sort((a, b) => a - b); return JSON.stringify({ cps: 1000 / (T.reduce((a, b) => a + b, 0) / T.length), p95: T[Math.floor(T.length * 0.95)], dibujos: (__d - d0) / T.length, real: ${L}.real }); })()`));
  await corre(true); const V = [];
  for (let k = 0; k < 3; k++) for (const r of [true, false]) { const x = await corre(r); V.push({ r, ...x }); console.log(`  ${r ? "modelo real" : "dibujada   "} · ${x.cps.toFixed(1)} cuadros por segundo · 95 de cada 100 a menos de ${x.p95.toFixed(1)} ms · ${x.dibujos.toFixed(0)} dibujos por cuadro${x.real === r ? "" : " · ¡NO ERA LA QUE DECÍA!"}`); }
  const med = (r) => V.filter((x) => x.r === r).map((x) => x.cps).sort((a, b) => a - b)[1]; ok(V.every((x) => x.real === x.r), "cada vuelta midió lo suyo"); ok(med(true) >= 45, `ligera, procesador frenado 6 veces: ${med(true).toFixed(1)} con el modelo, ${med(false).toFixed(1)} con la dibujada (mínimo 45)`);
} else for (const [ancho, alto, movil] of PANTALLAS) for (const nivel of process.env.NIVEL ? [process.env.NIVEL] : ancho === 433 || ancho === 1366 ? ["ligera", "alta", "deluxe"] : ["ligera"]) try {
  console.log(`== ${ancho} · ${nivel}`); A.consola.length = 0; await balanza(ancho, alto, movil, nivel);
  const foto = (n) => A.foto(`lupa-${ancho}-${nivel}-${n}.png`), quieta = async () => { await A.evalua("(window.__q = 0, window.__g = 9, 1)"); await A.w(250); return hasta(`(() => { const s = __pieza.estado(); window.__q = Math.abs(s.aguja_grados - (window.__g ?? 9)) < 1e-4 ? (window.__q || 0) + 1 : 0; window.__g = s.aguja_grados; return window.__q > 5; })()`, 20000, "la aguja quieta"); };
  // a todo lo largo: arriba, abajo, a medias y en el centro. La punta y las cinco rayitas caben siempre en el círculo
  for (const [n, p] of [["arriba", [0, 0, 0]], ["abajo", [500, 100, 10]], ["casi", [200, 0, 6.6]], ["cero", [200, 0, 7.1]]]) {
    await pesas(...p); await quieta(); await A.w(200);
    const r = await J(`(() => { const D = ${L}, N = ${TL}.TLA.nodos, V = N.balanza_fiel.position.constructor, s = __pieza.estado(); const f = N.balanza_fiel; const t = f.localToWorld(new V(0, 0, 0)); const c = document.querySelector("#dibujo .lente"), b = c && c.getBoundingClientRect(); const q = [[0.1249, 0.1018, -0.2387], [0.1249, 0.1142, -0.2387], [0.1249, 0.1018, -0.2427], [0.1249, 0.1142, -0.2427], [0.1249, 0.108, -0.2509], [t.x, t.y, -0.2365]].map((x) => D.px(...x)), R = +c.getAttribute("r"), x0 = +c.getAttribute("cx"), y0 = +c.getAttribute("cy"); return { real: D.real, falla: D.falla, g: s.aguja_grados, dm: s.desequilibrio_g, lejos: Math.max(...q.map((p) => Math.hypot(p[0] - x0, p[1] - y0) / R)), punta: q[5][1] - y0, bien: !!document.querySelector("#dibujo .aro.bien"), texto: document.getElementById("dibujo").textContent.includes("La aguja, de cerca"), caja: [b.left, b.top, b.right, b.bottom], W: innerWidth }; })()`);
    ok(r.real && !r.falla, `${n}: es el modelo de verdad (aguja ${r.g.toFixed(2)}°, faltan ${r.dm.toFixed(2)} g)`); ok(r.lejos < 0.95, `${n}: la punta, las cinco rayitas y el 0 caben (lo más lejano, a ${(r.lejos * 100).toFixed(0)} % del radio)`);
    ok(r.caja[0] >= 0 && r.caja[2] <= r.W && r.caja[1] >= 0 && r.texto, `${n}: el círculo cabe en la pantalla, con su texto`); ok(r.bien === (n === "cero"), `${n}: el borde verde ${r.bien ? "sí" : "no"}`); if (n === "cero") ok(Math.abs(r.punta) < 1.5, `en equilibrio la punta queda en la rayita del centro (${r.punta.toFixed(1)} px)`);
    // en la orilla del círculo (de 0.9 a 1.1 de su radio: más lejos ya está el poste de la balanza) no queda ninguna raya: se dibuja, se copia el lienzo ahí mismo y cada renglón (y cada columna) se compara con sus vecinos
    const raya = await J(`(() => { ${TL}.pedir(); ${TL}.dibujar(performance.now()); const v = ${TL}.TLA ? document.querySelector("canvas") : null, b = v.getBoundingClientRect(), k = v.width / b.width, c = document.querySelector("#dibujo .lente"), R = +c.getAttribute("r"), cx = (+c.getAttribute("cx") - b.left) * k, cy = (+c.getAttribute("cy") - b.top) * k, L = Math.round(R * 1.35 * k), W = 2 * L, o = document.createElement("canvas"); o.width = o.height = W; const g = o.getContext("2d"); g.drawImage(v, Math.round(cx) - L, Math.round(cy) - L, W, W, 0, 0, W, W); const d = g.getImageData(0, 0, W, W).data, p = (i, j) => { const q = 4 * (j * W + i); return (d[q] + d[q + 1] + d[q + 2] + d[q + 3]) / 4; }; let peor = 0; const r = R * k;
      for (const eje of [0, 1]) for (let m = 2; m < W - 2; m++) if (Math.abs(m - L) > r * 0.9 && Math.abs(m - L) < r * 1.1) for (const s of [-1, 1]) { let t = 0, n = 0; for (let a = Math.round(r * 0.6); a < r; a++) { const f = (e) => (eje ? p(e, L + s * a) : p(L + s * a, e)), z = f(m); t += Math.min(Math.abs(z - f(m - 1)), Math.abs(z - f(m + 1))) * (Math.sign(z - f(m - 1)) === Math.sign(z - f(m + 1)) ? 1 : 0); n++; } peor = Math.max(peor, t / n); } return peor; })()`);
    ok(raya < 4, `${n}: sin rayas alrededor del círculo (${raya.toFixed(1)}; menos de 4)`);
    await foto(n);
  }
  if (process.env.RAYA) continue;                          // RAYA=1: solo hasta aquí, sin esperar el reposo
  await A.w(9500); const d0 = await A.evalua("__d"); await A.w(2000); const d1 = await A.evalua("__d"); ok(d1 === d0, `quieta: ${d1 - d0} dibujos en 2 segundos`);
  if (nivel === "ligera") { await A.evalua(`(${L}.falla = true, ${TL}.pedir(), 1)`); await A.w(300); ok(await A.evalua(`!!document.querySelector("#dibujo .lente-aguja") && !document.querySelector("#dibujo .aro")`), "si falla, regresa la aguja dibujada"); await pesas(200, 0, 6.6); await quieta(); await foto("dibujada"); }
  const err = A.consola.filter((x) => /error|falla/i.test(String(x))); ok(!err.length, "sin errores en la consola " + err.slice(0, 2).join(" | ").slice(0, 300));
} catch (e) { ok(false, `${ancho} ${nivel}: se cortó: ${String(e.message || e).slice(0, 240)}`); }
await A.cerrar(); console.log(mal ? `MAL: ${mal}` : "todo bien"); process.exit(mal ? 1 : 0);
