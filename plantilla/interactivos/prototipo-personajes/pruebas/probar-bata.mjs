// La bata, sin Chrome: ¿la mano toca lo que agarra?, ¿la tela da saltos?, ¿se mete al cuerpo? · node probar-bata.mjs [quién]
import assert from "node:assert"; import { THREE, cargador, textura } from "./visor.mjs"; const { crearVestidor } = await import("../vestidor.js");
const base = new URL("../../../pagina/horneado/", import.meta.url).href, solo = process.argv[2], V = () => new THREE.Vector3(), cam = new THREE.PerspectiveCamera(26, 1, 0.1, 30); cam.position.set(-1.4, 0.8, 4);
const vest = await crearVestidor({ cargador: cargador(), carga: async (n) => textura(`${base}${n}.webp`) }), { G } = vest, B = G.B;
for (const id of solo ? [solo] : vest.IDS) {
  const a = vest.A[id]; vest.modo("elige", id); vest.modo("prepara", id); a.conBata = true; let t = 0; while (a.viaje && t < 8) { vest.paso(1 / 60, cam); t += 1 / 60; } const llego = t; vest.pasa(a, "atento"); for (let i = 0; i < 40; i++) vest.paso(1 / 60, cam);
  vest.pasa(a, "bata"); const E = a.bata.E, p = V(), h = V(), m = a.bata.malla.geometry.attributes.position, antes = new Float32Array(m.count * 3); const rep = a.bata.malla.geometry.attributes.reposo; let base = 0; for (let k = 0; k < m.count; k++) if (Math.abs(rep.getY(k) - a.al.reposo.pecho.y) < 0.07 && Math.hypot(rep.getX(k) / 0.088, rep.getZ(k) / 0.072) < 1) base++;      // el forro ya está por dentro desde el modelo
  let salto = [0, 0], dentro = [0, 0], toca = {}, giro = [0, 0], g0 = null;
  const mide = (n, d) => { toca[n] = Math.max(toca[n] ?? 0, d); };
  for (let i = 0; i <= B.fin * 60 + 20; i++) {
    const s = i / 60; vest.paso(1 / 60, cam);
    if (s > B.llega - 0.02 && s < B.llega + 0.04) mide("gancho", G.pellizco(a, -1, p).distanceTo(G.gancho(a, h)));
    if (s > B.frente + 0.1 && s < B.sale1) mide("izquierda sostiene el cuello", G.pellizco(a, 1, p).distanceTo(E.pos));
    if (s > B.sale2 + 0.40 && s < B.hombros - 0.05) for (const l of [1, -1]) mide("solapas", G.pellizco(a, l, p).distanceTo(a.bata.punto(0.040 * l, 0.545, 0.088, h, true)));
    for (const b of B.botones) if (s > b + 0.06 && s < b + 0.2) for (const l of [1, -1]) mide("botones", G.pellizco(a, l, p).distanceTo(a.bata.punto(0.016 * l, [0.505, 0.445, 0.385][B.botones.indexOf(b)], 0.108, h, true)));
    if (a.bata.malla.visible) { let d = 0, n = 0; const c = a.al.donde.pecho, q = a.al.mundo.pecho.clone().invert(); for (let k = 0; k < m.count; k++) { const x = m.getX(k), y = m.getY(k), z = m.getZ(k); if (i > 1) d = Math.max(d, Math.hypot(x - antes[3 * k], y - antes[3 * k + 1], z - antes[3 * k + 2])); antes[3 * k] = x; antes[3 * k + 1] = y; antes[3 * k + 2] = z; if (s > B.sale && Math.abs(y - c.y) < 0.07) { p.set(x - c.x, 0, z - c.z).applyQuaternion(q); if (Math.hypot(p.x / 0.088, p.z / 0.072) < 1) n++; } } if (d > salto[0]) salto = [d, s]; if (n > dentro[0]) dentro = [n, s]; }
  }
  for (const n in toca) assert(toca[n] * 1.45 < 0.012, `${id}: la mano no toca (${n}: ${(toca[n] * 145).toFixed(1)} cm)`); assert(salto[0] < 0.045, `${id}: la tela brinca ${(salto[0] * 145).toFixed(1)} cm en el segundo ${salto[1].toFixed(2)}`); assert(dentro[0] < base + 90, `${id}: ${dentro[0] - base} puntos de tela dentro del cuerpo en el segundo ${dentro[1].toFixed(2)}`);
  const f = (x) => (x * 100).toFixed(1) + " cm"; console.log(id, "· llega en", llego.toFixed(1) + " s ·", Object.entries(toca).map(([n, d]) => `${n} ${f(d * 1.45)}`).join(" · "), "· salto mayor", f(salto[0] * 1.45), "en", salto[1].toFixed(2), "· tela dentro del cuerpo", Math.max(0, dentro[0] - base), "de", m.count, "puntos");
  a.g.position.set(5, 0, 0);
}
