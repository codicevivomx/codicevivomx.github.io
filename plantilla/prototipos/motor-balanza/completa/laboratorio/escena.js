// El laboratorio vivo, del lado del motor: el cuarto (mundo.js), los cuatro alumnos y la cámara que viaja. No sabe de botones: lab.js le dice a dónde ir.
// Los alumnos son los de la página de Amoxtli (plantilla/pagina, de F), tal cual: aquí solo se les dice cómo pararse. Metros del cuarto.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js"; import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearMundo, abreCuarto, MEDIDA } from "./mundo.js";
import { crearAlumno } from "../../../../pagina/alumno.js"; import { crearActor, MANO, pon } from "../../../../pagina/actuacion.js"; import { PERSONAS } from "../../../../pagina/personas.js"; import { caja, palo, pinta } from "../../../../pagina/formas.js"; import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), G = Math.PI / 180, suave = (k) => k * k * (3 - 2 * k), limita = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ALTO = 1.65;
/** la vista desde la esquina, ajustada punto por punto a las imágenes aprobadas: celular (433 × 872) y PC (1920 × 1080). cx, cy: dónde queda el centro óptico */
const ESQUINA = { cel: { p: [16.7, 26.82, 29.84], g: 23.7, b: 39.4, f: 37.3, cx: .568, cy: .344, asp: 433 / 872 }, pc: { p: [9.12, 11.21, 16.01], g: 24.5, b: 38.8, f: 35.4, cx: .598, cy: .461, asp: 16 / 9 } };
/** los cuadros del camino (estacion-1 a estacion-6): de, a, ángulo de alto en celular y en PC */
export const CUADROS = { mesa: [[5.95, 1.42, 6.95], [8.85, .92, 6.53], 56, 44], ojos: [[8.22, 1.42, 7.02], [8.72, .90, 6.05], 52, 44], sale: [[6.75, 1.42, 5.75], [8.80, 1.02, 6.36], 58, 42] };
/** dónde está cada mesa, para su línea y para tocarla */
export const PUNTOS = { fuerzas: [1.25, .82, 3.34], tenochtitlan: [4.66, 1.72, .90], agua: [6.55, .82, .36], calor: [5.35, .86, 3.30], observar: [4.05, .82, 6.02], pesar: [8.46, .82, 6.12] };

// ---- posturas. En el espacio del alumno, que mide 1 y mira a +z
const enMesa = (y = .50, z = .205, a = .10) => ({ brazoI: { mano: V(a, y, z), codo: V(.9, -.1, -.5), dedos: V(-.22, -.10, .96), dorso: V(.1, 1, .1), cierra: MANO.plana }, brazoD: { mano: V(-a, y, z), codo: V(-.9, -.1, -.5), dedos: V(.22, -.10, .96), dorso: V(-.1, 1, .1), cierra: MANO.plana } });
const POSES = {
  rizos: { ...enMesa(.51, .19, .11), brazoD: { mano: V(-.10, .56, .25), codo: V(-.9, 0, -.4), dedos: V(.1, -.1, 1), dorso: V(-.3, .9, .1), cierra: MANO.agarra }, cuerpo: { inclina: .06, gira: -.10 }, cabeza: { x: .18, y: -.12 }, cara: { ancho: 1.9, curva: .9 } },
  trenza: { ...enMesa(.505, .21, .09), cuerpo: { inclina: .12 }, cabeza: { x: .30, y: .10, z: .05 }, cara: { ancho: 2.0, curva: .9 } },
  corto: { ...enMesa(.49, .22, .10), cuerpo: { y: -.085, inclina: .08 }, pieI: { z: .17, y: .055 }, pieD: { z: .17, y: .055 }, cabeza: { x: .18, y: .1 }, cara: { ancho: 2.0, curva: .9 } },
  llega: { cabeza: { x: .10 }, cara: { ancho: 2.3, curva: 1.1 } }, mira: { ...enMesa(.505, .19, .10), cuerpo: { inclina: .07 }, cabeza: { x: .26 }, cara: { ancho: 2.2, curva: 1.1 } },
sonrie: { ...enMesa(.51, .20, .12), cuerpo: { inclina: .04, gira: .22 }, cabeza: { x: .06, y: .92, z: .05 }, cara: { ancho: 3.0, curva: 1.7, abre: .25, feliz: .35, cejaI: .7, cejaD: .7 } },
};
const acto = (P) => ({ sigue: () => ({ nombre: "esta", dura: 5 }), esta(A, s, _m, meta) { pon(meta, P.pose); if (P.anda > 0) anda(meta, P); if (P.pose === POSES.sonrie) A.mira(V(.9, .92, 1.2)); void s; } });
/** caminar: el pie de apoyo se queda en el piso mientras el cuerpo avanza, y los brazos van al revés de las piernas */
function anda(m, P) { const PASO = .30, f = P.camino / PASO * Math.PI, a = P.anda; for (const [l, s] of [["I", 0], ["D", Math.PI]]) { const q = f + s, pie = m["pie" + l], c = Math.cos(q), sn = Math.sin(q); pie.z += a * PASO / ALTO * .5 * c; pie.y += a * .045 * Math.max(0, sn); pie.punta += a * .35 * Math.max(0, sn) * -Math.sign(c); const b = m[l === "I" ? "brazoI" : "brazoD"]; b.mano.z -= a * .07 * c; b.mano.y += a * .012; } m.cuerpo.y += a * (.010 * Math.cos(f * 2) - .006); m.cuerpo.inclina += a * .05; m.cuerpo.ladea += a * .03 * Math.sin(f); }

const LUGARES = { chongo: [8.90, 7.16, 180], corto: [7.40, .98, 180], rizos: [4.85, 3.96, 180], trenza: [5.25, 6.66, 180] }, EN_MESA = 6.68;
const cosasDe = {}, trae = (u, f) => (cosasDe[u] ??= fetch(u).then((r) => { if (!r.ok) throw Error(u); return f(r); }).catch((e) => { delete cosasDe[u]; throw e; }));
/** lo que se baja (KB). Se guarda comprimido, para poder volver al laboratorio sin bajarlo otra vez */
export const bajar = (U) => Promise.all([trae(U.cuarto, (r) => r.arrayBuffer()), trae(U.luz, (r) => r.blob()), trae(U.laminas, (r) => r.blob()), trae(U.piso, (r) => r.blob()), trae(U.alumnos, (r) => r.arrayBuffer())]);
let datos = null, gltf = null;

export async function crearEscena({ renderer, nivel, urls }) {
  const [ab, bl, bm, bp, ga] = await bajar(urls), chica = nivel === "ligera", abre = (b, w, h) => createImageBitmap(b, { colorSpaceConversion: "none", premultiplyAlpha: "none", ...(chica ? { resizeWidth: w / 2, resizeHeight: h / 2, resizeQuality: "high" } : {}) });
  datos ??= await abreCuarto(ab, MeshoptDecoder); gltf ??= await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(ga.slice(0), "");
  const [luz, laminas, piso] = await Promise.all([abre(bl, 1024, 1024), abre(bm, 2048, 1024), abre(bp, 1024, 1024)]), M = crearMundo({ renderer, nivel, datos, luz, laminas, piso }), cam = M.camara, sol = { value: V() }, SOL_A = V(-.52, .66, .55).normalize();
  // ---- los alumnos
  const quien = {}; for (const id in LUGARES) {
    const [x, z, giro] = LUGARES[id], A = crearAlumno(gltf, PERSONAS[id], { tinta: "#1B2433" }), g = new THREE.Group(), P = { id, A, g, pose: POSES[id] ?? POSES.llega, anda: 0, camino: 0 }; A.uniformes.uSol = sol; for (const m of Object.values(A.materiales)) m.uniforms === A.uniformes || (m.uniforms.uGrosor.value = .0026);
    g.scale.setScalar(ALTO * PERSONAS[id].alto * .97); g.position.set(x, 0, z); g.rotation.y = giro * G; g.add(A.grupo); M.escena.add(g); P.actor = crearActor(A, acto(P), { semilla: { chongo: 2, trenza: 5, rizos: 9, corto: 14 }[id] }); P.actor.avanzar(.016); quien[id] = P; }
  { // la silla de ruedas de Agua: las mismas formas que en el salón de la página
    const neg = "#2f3947", az = "#3D7DE0", met = "#b9c6d6", W = (x, y, z) => V(x, y, z), rueda = (x) => [pinta(new THREE.TorusGeometry(.158, .011, 5, 24).rotateY(Math.PI / 2).translate(x, .165, -.035), neg), ...Array.from({ length: 7 }, (_, i) => { const a = i * Math.PI * 2 / 7; return palo(W(x, .165, -.035), W(x, .165 + .152 * Math.cos(a), -.035 + .152 * Math.sin(a)), .0026, "#cfdae4", 4); }), pinta(new THREE.CylinderGeometry(.02, .02, .022, 10).rotateZ(Math.PI / 2).translate(x, .165, -.035), az)];
    const L = [...rueda(.158), ...rueda(-.158), caja(0, .236, 0, .25, .026, .2, neg), caja(0, .37, -.118, .24, .2, .018, az), ...[1, -1].flatMap((s) => [palo(W(s * .125, .24, -.118), W(s * .125, .5, -.13), .008, met), palo(W(s * .125, .5, -.13), W(s * .125, .505, -.18), .011, neg), palo(W(s * .11, .236, .1), W(s * .075, .05, .19), .007, met), caja(s * .06, .044, .2, .09, .012, .09, neg), pinta(new THREE.TorusGeometry(.026, .009, 5, 10).rotateY(Math.PI / 2).translate(s * .115, .035, .12), neg)])];
    quien.corto.g.add(new THREE.Mesh(mergeGeometries(L), new THREE.ShaderMaterial({ vertexColors: true, uniforms: { uSol: sol }, vertexShader: "varying vec3 vN, vC; void main() { vN = normalize(normalMatrix * normal); vC = color.rgb; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: "uniform vec3 uSol; varying vec3 vN, vC; void main() { float h = dot(normalize(vN), uSol) * .5 + .5; gl_FragColor = vec4(vC * mix(.62, 1.12, smoothstep(.30, .72, h)), 1.0);\n#include <colorspace_fragment>\n}" }))); }
  // ---- la cámara
  const E = { p: V(), t: V(), f: 40, ox: 0, oy: 0, l: 0 }; let viaje = null, camina = null, W = 1, H = 1;
  /** la vista desde la esquina para esta pantalla: a lo ancho del celular, o a lo alto de la PC, siempre cabe lo mismo */
  function esquina() { const cel = W < H, Q = cel ? ESQUINA.cel : ESQUINA.pc, asp = W / H, t = Math.tan(Q.f * G / 2), f = 2 * Math.atan(t * Math.max(1, Q.asp / asp)) / G, d = V(-Math.sin(Q.g * G) * Math.cos(Q.b * G), -Math.sin(Q.b * G), -Math.cos(Q.g * G) * Math.cos(Q.b * G)), p = V(...Q.p), k = (p.y - .9) / -d.y; return { p, t: p.clone().addScaledVector(d, k), f, ox: Q.cx * 2 - 1, oy: 1 - Q.cy * 2, l: 0 }; }
  const cuadro = (n) => { const [p, t, a, b] = CUADROS[n]; return { p: V(...p), t: V(...t), f: W < H ? a : b, ox: 0, oy: 0, l: 1 }; }, donde = (n) => (n === "esquina" ? esquina() : cuadro(n)), copia = (S) => { E.p.copy(S.p); E.t.copy(S.t); E.f = S.f; E.ox = S.ox; E.oy = S.oy; E.l = S.l; };
  function apunta() { cam.position.copy(E.p); cam.up.set(0, 1, 0); cam.lookAt(E.t); cam.fov = E.f; cam.aspect = W / H; cam.near = E.p.y > 4 ? .8 : .08; cam.far = 95; cam.updateProjectionMatrix(); const e = cam.projectionMatrix.elements; e[8] = -E.ox; e[9] = -E.oy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld(); sol.value.copy(SOL_A).transformDirection(cam.matrixWorldInverse); M.U.uLejos.value = E.l; }
  copia(donde("esquina"));
  /** un punto del cuarto en la pantalla (0 a 1) */ const enPantalla = (a) => { const v = V(...a).project(cam); return [v.x * .5 + .5, .5 - v.y * .5]; };
  let antes = 0, vivoHasta = 0, sucia = true;
  const X = {
    quien, camara: cam, enPantalla, pesa: () => M.pesa() / 1048576, triangulos: M.triangulos, get viajando() { return !!viaje; },
    tam(w, h) { W = w; H = h; sucia = true; if (!viaje) copia(donde(X.vista)); apunta(); }, vista: "esquina",
    /** ponerse en un cuadro sin viajar */ pon(n) { viaje = null; X.vista = n; copia(donde(n)); apunta(); sucia = true; },
    /** pasar por varios cuadros sin detenerse: [[cuadro, ms], …] */
    va(L) { return new Promise((ok) => { const P = [{ ...E, p: E.p.clone(), t: E.t.clone() }, ...L.map(([n]) => donde(n))]; let t = 0; viaje = { P, T: [0, ...L.map(([, ms]) => (t += ms))], t0: null, ok }; X.vista = L.at(-1)[0]; sucia = true; }); },
    /** el alumno camina hasta su mesa */ camina(ms) { const P = quien.chongo; camina = { t0: null, ms, de: P.g.position.z }; sucia = true; },
    /** en qué está el alumno: llega · mesa · sonrie */ alumno(que) { const P = quien.chongo; camina = null; P.anda = 0; P.camino = 0; P.pose = POSES[{ llega: "llega", mesa: "mira", sonrie: "sonrie" }[que]]; P.g.position.set(8.90, 0, que === "llega" ? LUGARES.chongo[1] : EN_MESA); P.g.rotation.y = 180 * G; for (let i = 0; i < 40; i++) P.actor.avanzar(.05); sucia = true; },
    vive(ms) { vivoHasta = performance.now() + ms; sucia = true; },
    /** un paso. Regresa si hay que seguir dibujando */
    paso(t) {
      const dt = Math.min(.05, (t - antes) / 1000 || .016); antes = t; const vivo = t < vivoHasta; let sigue = vivo;
      if (viaje) { viaje.t0 ??= t; const { P, T } = viaje, u = Math.min(t - viaje.t0, T.at(-1)); let i = 0; while (i < P.length - 2 && u >= T[i + 1]) i++; const h = T[i + 1] - T[i], k = (u - T[i]) / h, a = P[i], b = P[i + 1], vel = (j, q, r) => (j <= 0 || j >= P.length - 1 ? 0 : (P[j + 1][q][r] - P[j - 1][q][r]) / (T[j + 1] - T[j - 1]) * .8), H1 = (x0, v0, x1, v1) => { const k2 = k * k, k3 = k2 * k; return (2 * k3 - 3 * k2 + 1) * x0 + (k3 - 2 * k2 + k) * h * v0 + (-2 * k3 + 3 * k2) * x1 + (k3 - k2) * h * v1; }; for (const q of ["p", "t"]) for (const r of ["x", "y", "z"]) E[q][r] = H1(a[q][r], vel(i, q, r), b[q][r], vel(i + 1, q, r)); const s = suave(k); for (const q of ["f", "ox", "oy", "l"]) E[q] = a[q] + (b[q] - a[q]) * s; apunta(); if (u >= T.at(-1)) { const f = viaje.ok; viaje = null; f(); } sigue = true; }
      if (camina) { camina.t0 ??= t; const P = quien.chongo, k = limita((t - camina.t0) / camina.ms), z = camina.de + (EN_MESA - camina.de) * suave(k); P.camino = camina.de - z; P.g.position.z = z; P.anda = Math.min(1, Math.min(k, 1 - k) * 6); if (k > .8) P.pose = POSES.mira; if (k >= 1) camina = null; sigue = true; }
      if (sigue && (!chica || viaje || camina)) for (const id in quien) if (!chica || id === "chongo") quien[id].actor.avanzar(dt);
      const hay = sigue || sucia; sucia = false; return hay ? (sigue ? 2 : 1) : 0;
    },
    dibuja(t) { M.prepara(chica ? 3000 : t); renderer.setRenderTarget(null); const c = renderer.getClearColor(new THREE.Color()), a = renderer.getClearAlpha(), au = renderer.autoClear, so = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.setClearColor(0xd3e6e2, 1); renderer.autoClear = true; renderer.render(M.escena, cam); renderer.setClearColor(c, a); renderer.autoClear = au; renderer.shadowMap.enabled = so; },
    suelta() { for (const P of Object.values(quien)) { M.escena.remove(P.g); P.A.grupo.traverse((o) => { o.material?.dispose(); o.skeleton?.dispose(); }); } M.suelta(); for (const n of Object.values(gltf.scene.children)) n.traverse((o) => o.geometry?.dispose()); },
  };
  void MEDIDA; return X;
}
