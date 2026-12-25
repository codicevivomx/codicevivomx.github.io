// Lentes, banda y cabello, sin Chrome: ¿la mano toca lo que agarra?, ¿algo brinca?, ¿la pieza suelta termina donde queda la fija? · node probar-agarre.mjs <quién> [lentes|pelo]
import assert from "node:assert"; import { THREE, cargador, textura } from "./visor.mjs"; const { crearVestidor } = await import("../vestidor.js");
const base = new URL("../../../pagina/horneado/", import.meta.url).href, [quien, solo] = process.argv.slice(2), V = () => new THREE.Vector3(), cam = new THREE.PerspectiveCamera(26, 1, 0.1, 30), CM = 145; cam.position.set(-1.4, 0.8, 4);
const vest = await crearVestidor({ cargador: cargador(), carga: async (n) => textura(`${base}${n}.webp`) }), { G } = vest, { C, CH, TR } = G, a = vest.A[quien], fallas = [];
for (const que of solo ? [solo] : ["lentes", ...(a.recoge ? ["pelo"] : [])]) {
  vest.desviste(a); vest.modo("elige", quien); vest.modo("prepara", quien); a.conBata = true; a.viaje = null; a.g.position.set(G.sitio(a).x, 0, G.sitio(a).z); a.giro = a.metaGiro = G.sitio(a).giro; vest.pasa(a, "atento"); for (let i = 0; i < 40; i++) vest.paso(1 / 60, cam); vest.pasa(a, que);
  const aro = que === "lentes" ? a.goggles : a.banda, M = a.melena, mallas = aro ? [aro.malla] : [M.S.malla, M.A.malla], antes = new Map(), p = V(), q = V(), toca = {}, tri = new THREE.Triangle(); let salto = [0, 0], fin = 0;
  const cerca = (l) => { G.pellizco(a, l, p); let d = 9; for (const m of mallas) if (m.visible) { const P = m.geometry.attributes.position, I = m.geometry.index; for (let k = 0; k < I.count; k += 3) { tri.setFromAttributeAndIndices(P, I.getX(k), I.getX(k + 1), I.getX(k + 2)); d = Math.min(d, tri.closestPointToPoint(p, q).distanceTo(p)); } } return d; }, mide = (n, s, d) => { if (!toca[n] || d > toca[n][0]) toca[n] = [d, s]; };
  const hasta = aro ? C.fin : quien === "chongo" ? CH.fin : TR.fin; let ultima = null;
  for (let i = 0; i <= hasta * 60 + 12; i++) {
    const s = i / 60; vest.paso(1 / 60, cam);
    if (aro) { if (s > C.llega + 0.04 && s < C.frente) mide("derecha", s, cerca(-1)); if (s > C.abre + 0.04 && s < C.atras + 0.22) for (const l of [1, -1]) mide("las dos", s, cerca(l)); }
    else if (s > 1.35 && s < (quien === "chongo" ? 2.30 : 2.50)) mide("alguna", s, Math.min(cerca(1), cerca(-1)));
    for (const m of mallas) { if (!m.visible) { antes.delete(m); continue; } const P = m.geometry.attributes.position.array, A = antes.get(m); if (A) for (let k = 0; k < P.length; k += 3) { const d = Math.hypot(P[k] - A[k], P[k + 1] - A[k + 1], P[k + 2] - A[k + 2]); if (d > salto[0]) salto = [d, s]; } antes.set(m, P.slice()); }
    if (aro?.malla.visible) ultima = { P: aro.malla.geometry.attributes.position.array.slice(), m: aro.malla, q: a.al.mundo.cabeza.clone(), d: a.al.donde.cabeza.clone() };
  }
  if (ultima) { const R = ultima.m.geometry.attributes.reposo; for (let k = 0; k < R.count; k++) { q.fromBufferAttribute(R, k).sub(a.al.reposo.cabeza).applyQuaternion(ultima.q).add(ultima.d); fin = Math.max(fin, q.distanceTo(p.fromArray(ultima.P, 3 * k))); } }
  const f = ([d, s]) => `${(d * CM).toFixed(1)} cm (${s.toFixed(2)} s)`; console.log(quien, que, "·", Object.entries(toca).map(([n, x]) => `${n} ${f(x)}`).join(" · "), "· salto mayor", f(salto), aro ? `· al fijarse se mueve ${(fin * CM).toFixed(1)} cm` : "");
  for (const n in toca) if (toca[n][0] * CM > 2) fallas.push(`${que}: la mano no toca (${n})`); if (salto[0] * CM > 7) fallas.push(`${que}: brinca`); if (fin * CM > 1) fallas.push(`${que}: no termina en su lugar`);
}
assert(!fallas.length, quien + " · " + fallas.join(" · ")); process.exit(0);
