// La sal del kit, sin pantalla: node plantilla/modelos/kit-instrumentos/fuentes/probar-sal.mjs
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
const VENDOR = new URL("../../../interactivos/microscopio-demo/vendor/", import.meta.url);
registerHooks({ resolve: (s, c, sigue) => sigue(s === "three" ? new URL("three.module.min.js", VENDOR).href : s.startsWith("three/addons/") ? new URL("addons/" + s.slice(13), VENDOR).href : s, c) });
const { SAL, montoncito, granosDeMonton, granosRegados, crearGranosEnAgua, granosQueCaen, llenarBulto, carasDelBulto, VERTICES, crearSal } = await import("../../../interactivos/kit/sal.js");

const g = (/** @type {Float32Array} */ d, /** @type {number} */ i) => [...d.subarray(i * 4, i * 4 + 4)];
// el montón: guarda los gramos que dice, no es redondo ni parejo, y cabe donde debe
for (const [gr, ladera, radio_max] of [[25, 32, Infinity], [25, 32, 0.034], [4, 32, 0.0134], [8, 24, 0.03]]) {
  const m = montoncito({ gramos: gr, ladera, radio_max }); let vol = 0; const N = 160, R = m.radio * 1.2, p = 2 * R / N;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) vol += m.alto(-R + (i + 0.5) * p, -R + (j + 0.5) * p) * p * p;
  const orillas = Array.from({ length: 360 }, (_, i) => m.orilla(i * Math.PI / 180)), max = Math.max(...orillas), min = Math.min(...orillas);
  assert.ok(max <= radio_max + 1e-9, "se sale del radio"); assert.ok(max / min > 1.1, "orilla pareja");
  if (radio_max === Infinity || m.radio < radio_max / 1.18) assert.ok(Math.abs(vol * SAL.apretada / gr - 1) < 0.12, `volumen ${vol * SAL.apretada} g de ${gr}`);
  console.log(`${gr} g, ladera ${ladera}: radio ${(m.radio * 1000).toFixed(1)} mm, alto ${(m.cima * 1000).toFixed(1)} mm, en el dibujo ${(vol * SAL.apretada).toFixed(1)} g`);
}
for (const nivel of /** @type {const} */ (["ligera", "media", "alta", "deluxe"])) {
  const a = granosDeMonton({ gramos: 4, nivel }), b = granosDeMonton({ gramos: 3, nivel });
  assert.ok(a.cuantos <= SAL.tope[nivel] && a.cuantos > b.cuantos); assert.deepEqual(a.datos, granosDeMonton({ gramos: 4, nivel }).datos, "no se repite igual");
  let mueve = 0; for (let i = 0; i < b.cuantos; i++) { const [x, , z] = g(a.datos, i), [u, , w] = g(b.datos, i); mueve = Math.max(mueve, Math.hypot(x - u, z - w)); }
  assert.ok(mueve < 0.0012, `al quitar sal los granos corren ${mueve * 1000} mm`);
  assert.equal(granosDeMonton({ gramos: 0, nivel }).cuantos, 0);
}
{ const r = granosRegados({ gramos: 25, radio: 0.05 }), d = Array.from({ length: r.cuantos }, (_, i) => Math.hypot(g(r.datos, i)[0], g(r.datos, i)[2]));
  assert.ok(Math.max(...d) <= 0.0501); const dens = (/** @type {number} */ a, /** @type {number} */ b) => d.filter((x) => x >= a && x < b).length / (b * b - a * a);
  assert.ok(dens(0, 0.012) > 3 * dens(0.02, 0.03) && dens(0.02, 0.03) > 2 * dens(0.035, 0.05), "la regada debe ralear hacia afuera"); }
{ // en el agua: nada brinca, nada aparece ni desaparece de golpe, al final ni un grano
  const s = crearGranosEnAgua({ radio: 0.03, agua: 0.05 }); let echados = 0, disuelto = 0, antes = new Float32Array(s.datos.length), brinco = 0, golpe = 0, pared = 0, arriba = 0;
  for (let t = 0; t < 40000; t += 16) {
    echados = Math.min(8, echados + 0.05); const giro = t > 5000 && t < 30000 ? 8 : 0; if (giro) disuelto = Math.min(8, disuelto + 0.0064);
    s.paso(16, { echados, quedan: echados - disuelto, giro });
    for (let j = 0; j < s.datos.length; j += 4) { const D = s.datos; if (D[j + 3] > 0 && antes[j + 3] > 0) { brinco = Math.max(brinco, Math.hypot(D[j] - antes[j], D[j + 1] - antes[j + 1], D[j + 2] - antes[j + 2])); golpe = Math.max(golpe, antes[j + 3] - D[j + 3]); }
      if (antes[j + 3] > 0 && !D[j + 3]) golpe = Math.max(golpe, antes[j + 3]); pared = Math.max(pared, Math.hypot(D[j], D[j + 2])); arriba = Math.max(arriba, D[j + 1]); }
    antes.set(s.datos);
  }
  console.log(`en el agua: lo más que un grano avanza en un cuadro ${(brinco * 1000).toFixed(1)} mm; lo más que adelgaza ${(golpe * 1000).toFixed(3)} mm`);
  assert.equal(s.cuantos, 0, "quedaron granos"); assert.ok(pared <= 0.03 && arriba <= 0.05); assert.ok(brinco < 0.006 && golpe < 0.0002); assert.equal(s.agua, 0); }
{ const d = new Float32Array(40), c = granosQueCaen([{ g: 0.05, k: 0 }, { g: 0.05, k: 1 }], { x: 0, y: 0.1, z: 0 }, 0.01, d, { vale: 0.0161 }); assert.equal(c, 6); assert.ok(Math.abs(d[1] - 0.1) < 1e-6 && Math.abs(d[21] - 0.01) < 1e-6); }
{ const P = new Float32Array(VERTICES * 3), T = new Float32Array(VERTICES * 2); llenarBulto(montoncito({ gramos: 25 }), () => 0, P, T); assert.ok(P.every(Number.isFinite) && Math.max(...carasDelBulto()) < VERTICES);
  const sal = crearSal({ nivel: "ligera", gramos: 25 }), m = granosDeMonton({ gramos: 25 }); sal.pinta(m.datos, m.cuantos, m.monton); assert.equal(sal.grupo.children.length, 2); sal.pinta(m.datos, 0); assert.ok(!sal.grupo.children[0].visible && !sal.grupo.children[1].visible); sal.soltar(); }
{ let ms = performance.now(); const s = crearGranosEnAgua({ radio: 0.03, agua: 0.05 }); for (let i = 0; i < 600; i++) s.paso(16, { echados: 8, quedan: 5, giro: 8 }); ms = (performance.now() - ms) / 600; console.log(`ligera, 8 g girando: ${ms.toFixed(3)} ms de cálculo por cuadro en esta PC (en node)`); }
console.log("SAL BIEN");
