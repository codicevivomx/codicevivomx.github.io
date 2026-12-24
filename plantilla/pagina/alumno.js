// Un alumno: malla con esqueleto, pintura de Tlahcuilo y cara dibujada. Aquí se arma y se posa; qué hace y cuándo, en actuacion.js.
import * as THREE from "three";
import { uSolVista } from "../interactivos/kit/npr.js";
import { CARA, REPOSADA } from "./cara.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion();
const VS = /* glsl */ `
#include <common>
#include <skinning_pars_vertex>
attribute vec4 color; uniform float uGrosor; varying vec3 vN, vV, vP; varying vec2 vC;
void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
  vN = normalize(normalMatrix * objectNormal); vV = normalize(-mv.xyz); vP = position; vC = color.rg;
  mv.xyz += vN * min(uGrosor, uGrosor * 0.42 * -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const FS = /* glsl */ `
varying vec3 vN, vV, vP; varying vec2 vC;
uniform vec3 uSol, uPaleta[11], uIris, uLuz; uniform vec4 uOjos, uCejas, uBoca, uRasgos; uniform vec2 uGesto;
${CARA}
void main() {
  int parte = int(vC.r * 255.0 / 16.0 + 0.5);
  vec3 base = uPaleta[parte], n = normalize(vN), v = normalize(vV); if (!gl_FrontFacing) n = -n;
  float l = dot(n, uSol) * 0.5 + 0.5 - (1.0 - vC.g) * 0.34;                       // los rincones caen en sombra: pesa y se asienta
  vec3 sombra = base * (parte == 0 ? vec3(0.68, 0.47, 0.5) : vec3(0.5, 0.53, 0.72)), luz = min(base * vec3(1.16, 1.12, 1.04) + 0.012, vec3(1.0));
  float t1 = smoothstep(0.30, 0.345, l), t2 = smoothstep(0.66, 0.71, l);
  vec3 c = mix(mix(sombra, base, t1), luz, t2);
  if (parte == 1) { float h = n.y + 0.05 * sin(atan(vP.x, vP.z) * 11.0) + 0.03 * sin(atan(vP.x, vP.z) * 26.0); c = mix(c, base * 1.8 + vec3(0.03, 0.045, 0.075), smoothstep(0.64, 0.67, h) * smoothstep(0.80, 0.77, h) * t1); }    // el brillo del pelo es una banda, no un punto
  if (parte == 0 && vP.z > 0.03 && vP.y > 0.6) {
    float x = vP.x * 100.0, y = (vP.y - 0.735) * 100.0, aa = max(length(vec2(fwidth(x), fwidth(y))) * 0.6, 0.02);
    cr = c.r; cg = c.g; cb = c.b;
    nariz(x, y, aa); cachete(x, y, 1.0, 0.3, uRasgos.y, aa); cachete(x, y, -1.0, 0.3, uRasgos.y, aa);
    vec3 p = uPaleta[1] * 0.8;
    ojo(x, y, 1.0, aa, uOjos.x, uOjos.y, uOjos.z, uGesto.x, uCejas.x, uCejas.z, uIris.r, uIris.g, uIris.b, p.r, p.g, p.b, uRasgos.x);
    ojo(x, y, -1.0, aa, uOjos.x, uOjos.y, uOjos.w, uGesto.x, uCejas.y, uCejas.z, uIris.r, uIris.g, uIris.b, p.r, p.g, p.b, uRasgos.x);
    boca(x, y, aa, uCejas.w, uBoca.x, uBoca.y, uBoca.z, uBoca.w);
    if (uRasgos.z > 0.5) {      // el cristal de los lentes: apenas azul, con su reflejo inclinado
      float d = min(length(vec2(abs(x) - 5.3, y - 1.7)), 9.0) - 5.4, u = x + y * 0.55; float w = smoothstep(aa, -aa, d);
      cr = mix(cr, 0.80, w * 0.10); cg = mix(cg, 0.93, w * 0.12); cb = mix(cb, 1.0, w * 0.14); float q = w * 0.34 * (smoothstep(-aa, aa, 0.75 - abs(u - 9.4)) + smoothstep(-aa, aa, 0.28 - abs(u - 7.8)) + smoothstep(-aa, aa, 0.75 - abs(u + 2.6)));
      cr += (1.0 - cr) * q; cg += (1.0 - cg) * q; cb += (1.0 - cb) * q;
    }
    c = vec3(cr, cg, cb);
  }
  float r = 1.0 - max(dot(n, v), 0.0);
  c = mix(c, min(c * 1.2 + vec3(0.07, 0.05, 0.02), vec3(1.0)), smoothstep(0.66, 0.74, r) * smoothstep(0.55, 0.65, l) * 0.6);
  c += vec3(0.03, 0.06, 0.12) * smoothstep(0.62, 0.8, r) * smoothstep(0.2, 0.7, n.x);     // filo frío del lado de la sombra, como en las columnas
  gl_FragColor = vec4(c * uLuz, 1.0);
  #include <colorspace_fragment>
}`;
const FS_TINTA = /* glsl */ `uniform vec3 uTinta; void main() { gl_FragColor = vec4(uTinta, 1.0);
  #include <colorspace_fragment>
}`;

/** gltf: modelos/alumnos.glb · persona: { pelo, colores: [piel, pelo, ropa, puño, pantalón, tenis, suela, cordón, extra, doblez], iris, pestanas, pecas, extras } */
export function crearAlumno(gltf, persona, { tinta = "#1d1712", luz = { value: new THREE.Color(1, 1, 1) } } = {}) {
  const grupo = new THREE.Group(), raiz = gltf.scene.getObjectByName("raiz").clone(true), H = {}; raiz.traverse((o) => { H[o.name] = o; }); grupo.add(raiz);
  const u = { uSol: uSolVista, uLuz: luz, uPaleta: { value: [...persona.colores.slice(0, 10), "#f3f8fd"].map((c) => new THREE.Color(c)) }, uIris: { value: new THREE.Color(persona.iris || "#6b3a1e") }, uOjos: { value: new THREE.Vector4() }, uCejas: { value: new THREE.Vector4() }, uBoca: { value: new THREE.Vector4() }, uGesto: { value: new THREE.Vector2() },
    uRasgos: { value: new THREE.Vector4(persona.pestanas ? 1 : 0, persona.pecas ? 1 : 0, persona.extras?.includes("goggles") ? 1 : 0, 0) }, uGrosor: { value: 0 } };
  const cuerpo = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: u }), filo = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS_TINTA, side: THREE.BackSide, uniforms: { uTinta: { value: new THREE.Color(tinta) }, uGrosor: { value: 0.0032 } } });
  let esqueleto = null; const mallas = {};
  for (const n of ["cuerpo", `pelo_${persona.pelo}`, ...(persona.extras || [])]) {
    const m = gltf.scene.getObjectByName(n), malla = m.isSkinnedMesh ? m : m.getObjectByProperty("isSkinnedMesh", true);
    esqueleto ||= new THREE.Skeleton(malla.skeleton.bones.map((b) => H[b.name]), malla.skeleton.boneInverses);
    for (const mat of [filo, cuerpo]) { const s = new THREE.SkinnedMesh(malla.geometry, mat); s.bind(esqueleto, malla.bindMatrix); s.frustumCulled = false; grupo.add(s); (mallas[n] ||= []).push(s); }
  }
  const D = {}; for (const n in H) D[n] = H[n].position.clone();                     // reposo, respecto del padre
  const R = {}; for (const n in H) { R[n] = V(); for (let o = H[n]; o && o !== grupo; o = o.parent) R[n].add(o.position); }      // reposo, en el espacio del alumno
  const lados = {};
  for (const l of ["i", "d"]) {
    const s = l === "i" ? 1 : -1, db = R["antebrazo_" + l].clone().sub(R["brazo_" + l]), da = R["mano_" + l].clone().sub(R["antebrazo_" + l]), L1 = db.length(), L2 = da.length();
    const Y = da.clone().normalize(), X = V(0, 0.258, 0.966).addScaledVector(Y, -V(0, 0.258, 0.966).dot(Y)).normalize(), Z = V().crossVectors(X, Y).multiplyScalar(s), base = new THREE.Matrix4().makeBasis(X, Y, V().crossVectors(X, Y));
    const mu = R["pierna_" + l].clone().sub(R["muslo_" + l]), pi = R["pie_" + l].clone().sub(R["pierna_" + l]);
    lados[l] = { s, db: db.normalize(), da: Y.clone(), L1, L2, dorso: Z, pulgar: X, base: new THREE.Quaternion().setFromRotationMatrix(base), mu: mu.clone().normalize(), pi: pi.clone().normalize(), M1: mu.length(), M2: pi.length() };
  }

  // ---- poses. Todo en el espacio del alumno: los giros que se piden son «de mundo» y aquí se pasan a cada hueso
  const mundo = {}, donde = {}, inv = Q(), t1 = V(), t2 = V(), t3 = V(), t4 = V(), q1 = Q(), q2 = Q(), M = new THREE.Matrix4(), E = new THREE.Euler();
  for (const n in H) { mundo[n] = Q(); donde[n] = V(); }
  const padre = {}; for (const n in H) padre[n] = H[n].parent.name in H ? H[n].parent.name : null;
  function gira(n, giro) {                                                        // giro: cuaternión en el espacio del alumno
    mundo[n].copy(giro); const p = padre[n];
    if (p) { donde[n].copy(D[n]).applyQuaternion(mundo[p]).add(donde[p]); H[n].quaternion.copy(inv.copy(mundo[p]).invert()).multiply(giro); } else { donde[n].copy(H[n].position); H[n].quaternion.copy(giro); }
  }
  const euler = (x, y, z, q = q1) => q.setFromEuler(E.set(x, y, z, "YXZ"));
  /** Dos huesos que llegan a un punto; polo: hacia dónde apunta el codo o la rodilla. */
  function alcanza(a, b, meta, d1, d2, L1, L2, polo) {
    const o = donde[a].copy(D[a]).applyQuaternion(mundo[padre[a]]).add(donde[padre[a]]); t1.copy(meta).sub(o); const l = Math.min(t1.length(), (L1 + L2) * 0.997); t1.normalize();
    const x = (L1 * L1 - L2 * L2 + l * l) / (2 * l), h = Math.sqrt(Math.max(0, L1 * L1 - x * x));
    t2.copy(polo).addScaledVector(t1, -polo.dot(t1)).normalize();
    t3.copy(t1).multiplyScalar(x).addScaledVector(t2, h);                             // el codo, desde el hombro
    t4.copy(d1).applyQuaternion(mundo[padre[a]]); q2.setFromUnitVectors(t4, t2.copy(t3).normalize()).multiply(mundo[padre[a]]); gira(a, q2);
    t2.copy(t1).multiplyScalar(l).sub(t3).normalize(); t4.copy(d2).applyQuaternion(mundo[a]); q2.setFromUnitVectors(t4, t2).multiply(mundo[a]); gira(b, q2);
  }
  /** P: ver NEUTRA en actuacion.js. */
  function poner(P) {
    const c = P.cuerpo;
    raiz.position.set(c.x, D.raiz.y + c.y, c.z); gira("raiz", euler(c.inclina * 0.35, c.gira * 0.5, c.ladea * 0.4));
    gira("pecho", euler(c.inclina, c.gira, c.ladea)); const f = 1 + c.aire * 0.03; H.pecho.scale.set(f, 1 + c.aire * 0.012, f);
    gira("cabeza", euler(P.cabeza.x, P.cabeza.y, P.cabeza.z)); H.cabeza.scale.setScalar(1).divide(H.pecho.scale); const e = P.cabeza.estira || 0; H.cabeza.scale.multiply(t1.set(1 - e * 0.5, 1 + e, 1 - e * 0.5));
    gira("copete", euler(P.cabeza.x + P.copete.x, P.cabeza.y, P.cabeza.z + P.copete.z));
    for (const l of ["i", "d"]) {
      const L = lados[l], B = P["brazo" + l.toUpperCase()], pi = P["pie" + l.toUpperCase()], n = (x) => x + "_" + l;
      q1.setFromAxisAngle(t1.set(0, 0, 1), L.s * B.hombro); gira(n("clavicula"), q2.copy(mundo.pecho).multiply(q1));
      alcanza(n("brazo"), n("antebrazo"), B.mano, L.db, L.da, L.L1, L.L2, B.codo);
      // la mano: dedos hacia «dedos», dorso hacia «dorso»
      const Y = t1.copy(B.dedos).normalize(), Z = t2.copy(B.dorso).addScaledVector(Y, -B.dorso.dot(Y)).normalize().multiplyScalar(L.s), X = t3.crossVectors(Y, Z);
      q1.setFromRotationMatrix(M.makeBasis(X, Y, Z)).multiply(q2.copy(L.base).invert());
      const giroMano = q1.clone(), a = n("antebrazo");                                 // la mitad de la torsión se queda en la manga
      q2.copy(mundo[a]).invert().premultiply(giroMano); t4.copy(L.da).applyQuaternion(mundo[a]); const w = q2.w, p = q2.x * t4.x + q2.y * t4.y + q2.z * t4.z, tor = 2 * Math.atan2(p, w), corta = tor > Math.PI ? tor - 2 * Math.PI : tor < -Math.PI ? tor + 2 * Math.PI : tor;
      gira(a, q2.setFromAxisAngle(t4, corta * 0.5).multiply(mundo[a])); gira(n("mano"), giroMano);
      const eje = t4.copy(L.pulgar), cu = B.cierra;
      for (const [d, k, ab] of [["ind", cu.ind, 1], ["med", cu.med, 0], ["anu", cu.anu, -1]]) {
        q1.setFromAxisAngle(eje, -k * 1.5 * L.s).premultiply(q2.setFromAxisAngle(L.dorso, -ab * cu.abre * 0.34 * L.s)); H[n(d + "1")].quaternion.copy(q1);
        H[n(d + "2")].quaternion.setFromAxisAngle(eje, -k * 1.65 * L.s);
      }
      if (H[n("men1")]) { const k = cu.men ?? cu.anu; q1.setFromAxisAngle(eje, -k * 1.5 * L.s).premultiply(q2.setFromAxisAngle(L.dorso, cu.abre * 0.6 * L.s)); H[n("men1")].quaternion.copy(q1); H[n("men2")].quaternion.setFromAxisAngle(eje, -k * 1.65 * L.s); }      // el meñique, si el modelo lo trae, sigue al anular
      // el pulgar se cierra cruzando la palma
      q1.setFromAxisAngle(L.da, cu.pul * 1.0 * L.s).premultiply(q2.setFromAxisAngle(L.dorso, (cu.pul * 0.55 - cu.abre * 0.25) * L.s)); H[n("pul1")].quaternion.copy(q1);
      H[n("pul2")].quaternion.setFromAxisAngle(L.dorso, cu.pul * 0.7 * L.s);
      const pie = R[n("pie")]; alcanza(n("muslo"), n("pierna"), t2.set(pie.x + pi.x, pie.y + pi.y, pie.z + pi.z).clone(), L.mu, L.pi, L.M1, L.M2, V(L.s * 0.25, 0, 1));
      gira(n("pie"), euler(pi.punta || 0, pi.gira || 0, 0));
    }
    const k = P.cara; u.uOjos.value.set(k.miraX, k.miraY, k.cierreI, k.cierreD); u.uCejas.value.set(k.cejaI, k.cejaD, k.inclina, k.bocaX); u.uBoca.value.set(k.ancho, Math.max(0, k.abre), k.curva, k.redonda); u.uGesto.value.set(k.feliz, 0);
  }
  return { grupo, mallas, huesos: H, donde, mundo, poner, materiales: { cuerpo, filo }, uniformes: u, REPOSADA, lados, reposo: R };
}
