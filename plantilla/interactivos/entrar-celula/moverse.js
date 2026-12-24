// Moverse dentro de la célula (carril B, 24 dic 2026). El ojo es un punto en micrómetros. Se mueve por tres razones: lo empuja
// un pellizco (hacia donde se mira), va a un lugar que el alumno tocó, o lo lleva la escena (la sal, el regreso al centro).
// Las orillas no lo frenan: le quitan solo la parte del paso que las cruzaría y el resto resbala. Si se empuja de frente
// contra una, resbala a lo largo de la célula. La membrana, al encogerse o al llenarse, puede pasar sobre el ojo; el ojo
// nunca la cruza. Sin DOM: se prueba con node (pruebas/probar-moverse.mjs).
import * as THREE from "three";

const limita = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), vuelta = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const MARGEN = { dentro: 6, paseo: 2.2, hueco: 1, pared: 1.2, nucleo: 4 };       // µm: más cerca, solo se ve una mancha y el alumno se pierde
const CADA = 0.8, TOPE = 1.35;                                                   // µm por paso chico; hasta dónde se inclina la vista

/** @param {{ cerca: Function, enEje: (u: number, z?: number) => THREE.Vector3, nucleo: THREE.Vector3, radioNucleo: number, eje: THREE.Vector3, centro: THREE.Vector3, xMin: number, LARGO: number }} c */
export function crearMovimiento(c) {
  const ojo = new THREE.Vector3(), vel = new THREE.Vector3(), empuje = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), t = new THREE.Vector3(), quiere = new THREE.Vector3(), n = new THREE.Vector3(), q = new THREE.Vector3();
  const rumbo = Math.atan2(c.eje.y, c.eje.x), mira = { yaw: 0, pitch: 0, vy: 0, vp: 0 };
  let meta = null, cara = null, atras = false, fuera = false, sentido = 1, preso = 0, cruces = 0;
  const holgado = (p) => { for (let i = 0; i < 12; i++) { const w = c.cerca(p, true); if (w.d >= 1.5) break; p.x += w.x * (1.55 - w.d); p.y += w.y * (1.55 - w.d); p.z += w.z * (1.55 - w.d); } return p; };      // en las células chuecas la punta queda a un lado del eje
  const centroLleno = holgado(c.enEje(c.xMin + c.LARGO * 0.17, -1)), centroSeco = holgado(c.enEje(c.xMin + c.LARGO * 0.035, -1));

  /** hacia dónde se mira @param {THREE.Vector3} v */
  function hacia(v) { const k = Math.cos(mira.pitch), g = rumbo + mira.yaw; return v.set(Math.cos(g) * k, Math.sin(g) * k, Math.sin(mira.pitch)); }
  /** qué tan lejos queda cada orilla de un punto: distancia (menos el margen) y hacia dónde se aleja uno de ella */
  function orillas(p) {
    const m = c.cerca(p, false), w = c.cerca(p, true), s = fuera ? -1 : 1, r = a.copy(p).sub(c.nucleo), l = r.length() || 1;
    return [{ d: m.d * s - (fuera ? MARGEN.hueco : meta?.que === "paseo" ? MARGEN.paseo : MARGEN.dentro), x: m.x * s, y: m.y * s, z: m.z * s, cruza: m.d * s < 0 }, { d: w.d - MARGEN.pared, x: w.x, y: w.y, z: w.z, cruza: w.d < 0 },
      { d: fuera ? 99 : l - c.radioNucleo * 1.17 - MARGEN.nucleo, x: r.x / l, y: r.y / l, z: r.z / l, cruza: !fuera && l < c.radioNucleo * 1.17 }];
  }
  /** da un paso chico; regresa cuánto avanzó de verdad. Una orilla de la que ya se está cerca no empuja: solo no deja acercarse más */
  function pasito(s) {
    const antes = orillas(ojo); q.copy(ojo).add(s);
    for (let i = 0; i < 5; i++) { let bien = true; orillas(q).forEach((o, k) => { const falta = Math.min(0, antes[k].d + 0.03) - o.d; if (falta > 1e-3) { q.x += o.x * falta; q.y += o.y * falta; q.z += o.z * falta; bien = false; } }); if (bien) break; }
    const fin = orillas(q); if (fin.some((o, k) => o.cruza || (o.d < -0.08 && o.d < antes[k].d - 1e-3))) return 0;
    const l = b.copy(q).sub(ojo).length(); ojo.copy(q); return l;
  }
  /** la orilla contra la que se empuja: la normal de la que más estorba */
  function estorba(d) { let peor = null, x = 0.6; for (const o of orillas(ojo)) { const f = -(d.x * o.x + d.y * o.y + d.z * o.z); if (o.d < 1 && f > 0 && o.d < x) { x = o.d; peor = o; } } return peor; }
  /** avanza por un vector: a pasos chicos, y si topa de frente resbala a lo largo de la célula @param {THREE.Vector3} s */
  function avanza(s) {
    const L = s.length(); if (L < 1e-5) return 0; const k = Math.ceil(L / CADA), u = s.clone().divideScalar(k); let hecho = 0;
    for (let i = 0; i < k; i++) {
      const l = pasito(u); hecho += l; if (l > (L / k) * 0.4) continue;
      const o = estorba(u); if (!o) continue; n.set(o.x, o.y, o.z);
      t.copy(u).addScaledVector(n, -u.dot(n)); if (t.length() < (L / k) * 0.4) { t.copy(c.eje).addScaledVector(n, -c.eje.dot(n)); if (t.length() < 0.2) t.set(-n.y, n.x, 0); t.multiplyScalar(sentido); }
      t.setLength(L / k); let m = pasito(t); if (m < (L / k) * 0.3) { sentido = -sentido; m = Math.max(m, pasito(t.negate())); }
      hecho += m;
    }
    return hecho;
  }
  /** en un rincón, empujar de frente no lleva a ningún lado: se prueban las demás direcciones y se toma la que más avanza */
  function rincon() {
    const de = ojo.clone(), g = hacia(new THREE.Vector3()), v = new THREE.Vector3(), mejor = new THREE.Vector3(); let m = 0.5;
    for (const [x, y, z] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1], [0.7, 0.7, 0], [0.7, -0.7, 0], [-0.7, 0.7, 0], [-0.7, -0.7, 0]]) {
      v.copy(c.eje).multiplyScalar(x); v.x += -c.eje.y * y; v.y += c.eje.x * y; v.z += z; v.multiplyScalar(0.7); let l = 0; for (let i = 0; i < 5; i++) l += pasito(v.clone()); l = de.distanceTo(ojo) * (1.3 + (atras ? -1 : 1) * 0.3 * v.dot(g)); if (l > m) { m = l; mejor.copy(ojo).sub(de); } ojo.copy(de);
    }
    if (mejor.lengthSq() > 0) empuje.copy(mejor).setLength(14); else empuje.set(0, 0, 0);
  }
  /** ¿la membrana ya pasó sobre el ojo? se pregunta cada vez que cambia el volumen */
  function membrana() { const d = c.cerca(ojo, false).d; if (d < 0 !== fuera) fuera = d < 0; }

  const M = {
    ojo, mira, hacia, orillas, get fuera() { return fuera; }, get cruces() { return cruces; }, get viaja() { return meta ? meta.que : ""; },
    pared: () => c.cerca(ojo, true).d, membrana,
    /** pellizco o rueda: k > 1 se acerca a lo que se mira @param {number} k */
    pellizca(k) { meta = null; cara = null; atras = k < 1; preso = 0; hacia(t); if (empuje.dot(t) * Math.log(k) < 0) empuje.set(0, 0, 0); empuje.addScaledVector(t, Math.log(k) * 34); if (empuje.length() > 60) empuje.setLength(60); },
    /** voltear con el dedo: quita solo el giro que traía la escena */
    voltea() { cara = null; },
    /** ir a un lugar @param {THREE.Vector3} p @param {{ v?: number, mirar?: THREE.Vector3 | null, que?: string, espera?: boolean }} [op] */
    ve(p, { v = 46, mirar = null, que = "toque", espera = false } = {}) { empuje.set(0, 0, 0); preso = 0; meta = { p: p.clone(), v, que, espera, de: ojo.clone() }; if (mirar) M.mirarA(mirar, p); },
    /** voltear poco a poco hacia un punto (visto desde donde se va a llegar) */
    mirarA(p, desde = ojo) { a.copy(p).sub(desde); const l = a.length(); if (l < 0.5) return; cara = { yaw: vuelta(Math.atan2(a.y, a.x) - rumbo), pitch: limita(Math.asin(a.z / l), -TOPE, TOPE), v: 3.2 }; },
    /** @param {number} yaw @param {number} pitch */
    inclina(yaw, pitch, v = 2.2) { cara = { yaw, pitch, v }; },
    /** el centro: donde se entra, o el hueco cuando la célula está encogida @param {boolean} seca */
    centro: (seca) => seca ? centroSeco : centroLleno,
    /** aparecer en un lugar, sin viaje */
    en(p) { ojo.copy(p); meta = cara = null; vel.set(0, 0, 0); empuje.set(0, 0, 0); mira.vy = mira.vp = 0; membrana(); },
    /** qué hay en esa dirección: el núcleo, la orilla o nada cerca @param {THREE.Vector3} dir */
    toca(dir) {
      a.copy(c.nucleo).sub(ojo); const k = a.dot(dir), r = c.radioNucleo * 1.17; if (k > 0 && a.lengthSq() - k * k < r * r && !fuera) return { que: "nucleo", p: c.nucleo.clone(), d: k };
      const s = fuera ? -1 : 1; let d = 0; q.copy(ojo);
      for (let i = 0; i < 60; i++) { const w = c.cerca(q, true), m = c.cerca(q, false), h = Math.min(w.d, m.d * s); if (h < 0.35) { const pared = w.d < m.d * s, o = pared ? w : m, z = pared ? 1 : s; return { que: pared ? "pared" : "membrana", p: q.clone(), d, n: new THREE.Vector3(o.x * z, o.y * z, o.z * z) }; } const x = Math.max(0.3, h * 0.9); d += x; q.addScaledVector(dir, x); }
      return { que: "nada", p: q.clone(), d };
    },
    /** tocar: va hacia lo que se tocó; si está lejos es un espacio libre y solo avanza un poco @param {THREE.Vector3} dir */
    toque(dir) {
      const x = M.toca(dir), r = c.radioNucleo * 1.17;
      if (x.que === "nucleo") { a.copy(ojo).sub(x.p).setLength(r + 9); const p = x.p.clone().add(a); if (p.distanceTo(ojo) < 2) p.addScaledVector(a.normalize(), -4.5); M.ve(p, { mirar: x.p }); return "nucleo"; }
      if (x.d > 42 || !x.n) { M.ve(ojo.clone().addScaledVector(dir, 24), { mirar: ojo.clone().addScaledVector(dir, 200) }); return "libre"; }
      const p = x.p.clone().addScaledVector(x.n, fuera ? 1.6 : 8); if (p.distanceTo(ojo) < 3) { t.copy(dir).addScaledVector(x.n, -dir.dot(x.n)); if (t.length() < 0.25) t.copy(c.eje).multiplyScalar(sentido); p.addScaledVector(t.normalize(), 9); }
      M.ve(p, { mirar: x.p }); return x.que;
    },
    /** un cuadro; regresa cuánto se movió @param {number} dt @param {boolean} [suelto] */
    paso(dt, suelto = true) {
      if (cara) { const f = limita(dt * cara.v), dy = vuelta(cara.yaw - mira.yaw), dp = cara.pitch - mira.pitch; mira.yaw += dy * f; mira.pitch += dp * f; mira.vy = mira.vp = 0; if (Math.abs(dy) + Math.abs(dp) < 0.004) cara = null; }
      else if (suelto) { mira.yaw += mira.vy * dt; mira.pitch = limita(mira.pitch + mira.vp * dt, -TOPE, TOPE); const f = Math.exp(-dt * 3.2); mira.vy *= f; mira.vp *= f; }
      quiere.set(0, 0, 0); let falta = 0;
      if (meta) { quiere.copy(meta.p).sub(ojo); falta = quiere.length(); quiere.setLength(Math.min(meta.v, falta * 3.2)); } else if (empuje.lengthSq() > 1e-4) quiere.copy(empuje).multiplyScalar(5);
      vel.lerp(quiere, limita(dt * 9)); if (vel.lengthSq() < 1e-3 && !meta) { vel.set(0, 0, 0); empuje.set(0, 0, 0); return 0; }
      const antes = b.copy(ojo).clone(), lado = fuera; avanza(quiere.copy(vel).multiplyScalar(dt)); if (!meta) empuje.multiplyScalar(Math.exp(-5 * dt));
      if (c.cerca(ojo, false).d < 0 !== lado) cruces++;                       // no debe pasar: la prueba lo cuenta
      const hizo = antes.distanceTo(ojo);
      // si resbala, la vista voltea hacia donde va: nadie se queda viendo una pared
      if (!meta && !cara && !atras && empuje.length() > 0.5 && hizo > 0.04) { a.copy(ojo).sub(antes).divideScalar(hizo); hacia(t); if (a.dot(t) < 0.9) { const f = limita(dt * 2.6); mira.yaw += vuelta(Math.atan2(a.y, a.x) - rumbo - mira.yaw) * f * (Math.abs(a.z) > 0.9 ? 0 : 1); mira.pitch += (limita(Math.asin(limita(a.z, -1, 1)), -TOPE, TOPE) - mira.pitch) * f; } }
      if (!meta && empuje.length() > 2) { preso = hizo < vel.length() * dt * 0.15 ? preso + dt : 0; if (preso > 0.16) { preso = 0; rincon(); } }
      if (meta) { const queda = meta.p.distanceTo(ojo); if (queda < 0.4) meta = null; else if (!meta.espera) { preso = queda > falta - 0.02 * dt * meta.v ? preso + dt : Math.max(0, preso - dt); if (preso > (meta.que === "centro" ? 1.2 : meta.que === "toque" ? 0.25 : 0.5)) { const nada = meta.que === "toque" && meta.de.distanceTo(ojo) < 3; meta = null; preso = 0; if (nada) { cara = null; rincon(); } } } }
      return hizo;
    },
  };
  M.en(centroLleno);
  return M;
}
