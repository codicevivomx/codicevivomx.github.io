// El microscopio de la entrada: el modelo del carril A (nivel ligera), con luz de estudio y un ocular propio de cerca. Aquí no
// se maneja: solo se mira por él. Unidades: metros. El lente del ocular está en LENTE y mira hacia EJE.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { GLSL_CAMPO } from "./campo.js";

export const LENTE = new THREE.Vector3(0, 0.317, 0.094), EJE = new THREE.Vector3(0, Math.SQRT1_2, Math.SQRT1_2);
export const PUPILA = 0.011;                                   // a esta distancia del lente se pone el ojo y se ve todo el campo
const R_LENTE = 0.0112;
const FUERA = /ocular|funda|aceite|papel_seda|caja_laminillas|laminilla_mejilla/;
const COLORES = [                                              // color, rugosidad y metal de cada material del modelo
  [/crema/, 0xf1f4f9, 0.28, 0], [/negro_gastado|negro_mate|hule/, 0x14171d, 0.42, 0.1], [/cromo|metal_carro/, 0xc3c9d4, 0.2, 1], [/metal_pintado/, 0x6b7484, 0.34, 0.75],
  [/grabado_blanco/, 0xf2f4f8, 0.6, 0], [/grabado/, 0x22262e, 0.6, 0], [/coral/, 0xe2483f, 0.35, 0], [/led/, 0xffffff, 0.4, 0], [/lente|vidrio_lente/, 0x0b1230, 0.05, 0.2],
  [/banda_4x/, 0xd63a34, 0.4, 0], [/banda_10x/, 0xf0b429, 0.4, 0], [/banda_40x/, 0x3d7fd6, 0.4, 0], [/banda_100x/, 0xf2f4f8, 0.4, 0], [/filtro/, 0x6fa8e8, 0.3, 0], [/muestra_cebolla$/, 0xb06ab8, 0.5, 0],
];

/** junta todas las piezas de un mismo material en una sola malla: 90 llamadas de dibujo se vuelven unas 12 */
function juntar(raiz) {
  raiz.updateMatrixWorld(true);
  const lotes = new Map(), v = new THREE.Vector3(), nm = new THREE.Matrix3();
  raiz.traverse((m) => {
    if (!m.isMesh) return;
    for (let p = m; p; p = p.parent) if (FUERA.test(p.name)) return;
    const c = COLORES.find(([re]) => /** @type {RegExp} */ (re).test(m.material.name)), vidrio = /vidrio_laminilla|vidrio_canto|esmerilado|agua/.test(m.material.name);
    if (!c && !vidrio) return;
    const k = c ? c[0].toString() : "vidrio", l = lotes.get(k) || { c, p: [], n: [], i: [] }; lotes.set(k, l);
    const P = m.geometry.attributes.position, N = m.geometry.attributes.normal, base = l.p.length / 3; nm.getNormalMatrix(m.matrixWorld);
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld); l.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); l.n.push(v.x, v.y, v.z); }
    for (const i of m.geometry.index.array) l.i.push(base + i);
    m.geometry.dispose();
  });
  const g = new THREE.Group();
  for (const l of lotes.values()) {
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(l.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(l.n, 3)); geo.setIndex(l.i);
    const mat = l.c ? new THREE.MeshStandardMaterial({ color: l.c[1], roughness: l.c[2], metalness: l.c[3] }) : new THREE.MeshStandardMaterial({ color: 0xdcecff, roughness: 0.08, transparent: true, opacity: 0.35 });
    if (l.c && /led/.test(l.c[0].source)) { mat.emissive.set(0xffffff); mat.emissiveIntensity = 1.6; }
    const m = new THREE.Mesh(geo, mat); m.castShadow = !!l.c; m.receiveShadow = true; g.add(m);
  }
  return g;
}

/** un estudio de fotos: cuarto claro con tres pantallas de luz; de él salen los reflejos */
function estudio(renderer) {
  const s = new THREE.Scene(), caja = (w, h, x, y, z, color, f) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(f), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.background = new THREE.Color(0x9aa5b8).multiplyScalar(0.62);
  caja(5, 3.4, -4, 5, 3, 0xffffff, 7); caja(1.1, 7, 6, 1.5, 2, 0xdfe9ff, 6); caja(7, 1.2, 0, 2, -6, 0xffffff, 3); caja(14, 14, 0, -4, 0, 0xdde3ee, 0.7);
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, 0.03).texture; p.dispose();
  s.traverse((m) => { if (/** @type {any} */ (m).isMesh) { /** @type {any} */ (m).geometry.dispose(); /** @type {any} */ (m).material.dispose(); } });
  return t;
}

/** las letras del ocular, en una tira que da la vuelta al barril */
function letrero() {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 64; const g = /** @type {CanvasRenderingContext2D} */ (c.getContext("2d"));
  g.fillStyle = "#fff"; g.font = "600 46px Inter, system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("10× / 18", 512, 34);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t;
}

function crearOcular(U, fino) {
  const g = new THREE.Group(), V = (r, y) => new THREE.Vector2(r / 1000, y / 1000), lados = fino ? 96 : 56;
  const hule = new THREE.MeshStandardMaterial({ color: 0x0f1116, roughness: 0.62, side: THREE.DoubleSide }), barril = new THREE.MeshStandardMaterial({ color: 0x171b23, roughness: 0.3, metalness: 0.35 }), aro = new THREE.MeshStandardMaterial({ color: 0xcfd6e2, roughness: 0.16, metalness: 1, side: THREE.DoubleSide });
  const torno = (pts, mat, n = lados) => { const m = new THREE.Mesh(new THREE.LatheGeometry(pts, n), mat); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  const arco = (cx, cy, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return V(cx + r * Math.cos(a), cy + r * Math.sin(a)); });
  torno([V(14.4, -42.6), V(15.2, -42.8), V(15.4, -43.4), V(15.4, -60)], new THREE.MeshStandardMaterial({ color: 0xf1f4f9, roughness: 0.28 }));      // el tubo
  torno([V(15.4, -59), V(18.6, -59.4), V(19.4, -60.4), V(19.4, -66), V(18.6, -67), V(15, -67)].reverse(), barril);      // el aro que lo sujeta al cabezal
  torno([V(20.4, -66), V(20.8, -67), V(20.8, -84)].reverse(), new THREE.MeshStandardMaterial({ color: 0xf1f4f9, roughness: 0.28 }));
  torno([V(14.4, -43), V(14.4, -27), V(15.1, -26.4), V(15.1, -20)], barril);
  torno([V(15.12, -20), V(15.5, -19.6), V(15.5, -18.6), V(15.12, -18.2)], aro);
  torno([V(15.1, -18.2), V(15.1, -8.4)], barril);
  torno([V(15.1, -8.4), V(16.3, -7.6), V(16.6, -6), V(16.6, 1.2), ...arco(14.6, 3.2, 2.05, -0.6, Math.PI * 0.82, fino ? 12 : 7), V(12.4, 1.6), V(11.9, 0.4)], hule);      // la orilla suave donde se apoya el ojo
  torno([V(12.1, 0.7), V(11.6, 0.95), V(11.15, 0.4), V(11.1, -2.6)], aro);
  { // moleteado: costillas que de verdad salen, para que la luz las recorra
    const n = fino ? 84 : 48, geo = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0004, 0.0004, 0.0062, 5, 1, true), hule, n), o = new THREE.Object3D();
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; o.position.set(Math.cos(a) * 0.01652, -0.0024, Math.sin(a) * 0.01652); o.updateMatrix(); geo.setMatrixAt(i, o.matrix); }
    g.add(geo);
  }
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.01516, 0.01516, 0.0056, lados, 1, true), new THREE.MeshStandardMaterial({ map: letrero(), transparent: true, roughness: 0.6 })); t.position.y = -0.0135; t.rotation.y = Math.PI; g.add(t);

  // El lente. Lo que se ve depende del ángulo con que se mira (la imagen está «en el infinito») y solo sale por la pupila de
  // salida: de lejos es un disco chico y brillante; al acercar el ojo a su lugar, el campo se abre completo.
  const uL = { uTan: { value: 0.2 }, uU: { value: new THREE.Vector3() }, uW: { value: new THREE.Vector3() }, uEje: { value: EJE }, uLente: { value: LENTE }, uPupila: { value: new THREE.Vector2(PUPILA, 0.0027) }, uCerca: { value: 0 } };
  const casquete = new THREE.SphereGeometry(0.028, fino ? 56 : 32, fino ? 16 : 9, 0, Math.PI * 2, 0, Math.asin(R_LENTE / 0.028)); casquete.translate(0, -0.028, 0);
  const lente = new THREE.Mesh(casquete, new THREE.ShaderMaterial({ uniforms: { ...U, ...uL },
    vertexShader: "varying vec3 vP, vN; void main() { vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }",
    fragmentShader: GLSL_CAMPO + /* glsl */ `uniform float uTan, uCerca; uniform vec3 uU, uW, uEje, uLente; uniform vec2 uPupila; varying vec3 vP, vN;
      float ventana(vec3 r, vec3 c, vec3 a, vec3 b, vec2 m) { float d = dot(r, c); if (d <= 0.) return 0.; vec2 q = abs(vec2(dot(r, a), dot(r, b)) / d) - m; return smoothstep(.06, -.02, max(q.x, q.y)); }
      vec3 cielo(vec3 r) { vec3 a = normalize(vec3(-.45, .72, .52)), t = normalize(cross(a, vec3(0., 1., 0.))), s = cross(t, a), b = normalize(vec3(.86, .32, .4)), t2 = normalize(cross(b, vec3(0., 1., 0.)));
        float w = ventana(r, a, t, s, vec2(.42, .3)); w *= .75 + .25 * step(.02, abs(dot(r, t) / max(.01, dot(r, a)))); return vec3(1.) * w + vec3(.8, .9, 1.) * ventana(r, b, t2, cross(t2, b), vec2(.1, .8)) * .8 + vec3(.2, .24, .32) * smoothstep(-.2, 1., r.y); }
      void main() {
        vec3 V = normalize(vP - cameraPosition), N = normalize(vN); float a = -dot(V, uEje); vec3 c = vec3(0.);
        if (a > .05) {
          vec2 tg = vec2(dot(V, uU), dot(V, uW)) / a;                                                    // hacia dónde mira este rayo
          vec3 o = vP - uLente, q = o - V * ((uPupila.x - dot(o, uEje)) / a);                              // por dónde cruza el plano de la pupila
          float ab = length(vec2(dot(q, uU), dot(q, uW))), pasa = 1. - smoothstep(uPupila.y * .82, uPupila.y * 1.12, ab);
          c = campo(tg / uTan * uRadio) * pasa;
          c += (vec3(.10, .12, .28) * exp(-ab * ab * 6e4) + vec3(.80, .52, .78) * exp(-ab * ab * 2.2e4) * .62 + vec3(.40, .24, .48) * exp(-ab * ab * 6e3) * .45) * (1. - pasa * smoothstep(1.25, .95, length(tg) / uTan)) * (1. - smoothstep(0., .45, uCerca));      // la luz de la muestra que sube por el tubo
        }
        vec3 R = reflect(V, N), R2 = reflect(V, normalize(mix(uEje, N, -.7)));                            // la cara de afuera y la de adentro
        float f = .05 + .6 * pow(1. - max(0., -dot(V, N)), 4.), lejos = 1. - uCerca;
        c += (cielo(R) * vec3(.62, .55, 1.) * (f + .10) + cielo(R2) * vec3(.35, 1., .75) * .05) * lejos;
        gl_FragColor = vec4(c, 1.);
      }` })); g.add(lente);
  g.position.copy(LENTE); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), EJE);
  uL.uW.value.set(0, Math.SQRT1_2, -Math.SQRT1_2); uL.uU.value.set(1, 0, 0);
  return { grupo: g, uL };
}

/** @param {THREE.WebGLRenderer} renderer @param {Record<string, { value: any }>} U @param {{ nivel: string }} op */
export async function crearAparato(renderer, U, { nivel }) {
  const g = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(new URL("../microscopio-demo/microscopio-ligera.glb", import.meta.url).href);
  const escena = new THREE.Scene(), cuerpo = juntar(g.scene), O = crearOcular(U, nivel !== "ligera"); escena.add(cuerpo, O.grupo);
  escena.environment = estudio(renderer); escena.environmentIntensity = 0.85; escena.background = null;
  const sol = new THREE.DirectionalLight(0xffffff, 1.7); sol.position.set(-0.35, 0.75, 0.42); sol.target.position.set(0, 0.15, 0); escena.add(sol, sol.target);
  if (nivel !== "ligera") { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); sol.shadow.radius = 5; sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.0006; const c = sol.shadow.camera; c.left = c.bottom = -0.24; c.right = c.top = 0.24; c.near = 0.3; c.far = 1.5; }
  { // la mesa: del color de la página, con la sombra de contacto pintada
    const m = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: "varying vec2 v; void main() { v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: "varying vec2 v; void main() { vec2 q = abs(v - vec2(.02, .01)) - vec2(.05, .075); float d = length(max(q, 0.)); gl_FragColor = vec4(.16, .2, .3, .42 * exp(-d * 34.) + .16 * exp(-d * 9.)); }" }));
    m.rotation.x = -Math.PI / 2; m.position.y = -0.003; escena.add(m); }
  let tri = 0, llamadas = 0; escena.traverse((m) => { const x = /** @type {any} */ (m); if (x.isMesh) { tri += (x.geometry.index ? x.geometry.index.count / 3 : 0) * (x.count || 1); llamadas++; } });
  /** con el ojo pegado al lente ya no entra luz de afuera @param {number} k */
  const apagar = (k) => { escena.environmentIntensity = 0.85 * (1 - k); sol.intensity = 1.7 * (1 - k); };
  return { escena, uL: O.uL, apagar, triangulos: tri, llamadas, soltar() { escena.traverse((m) => { const x = /** @type {any} */ (m); if (x.isMesh) { x.geometry.dispose(); x.material.dispose(); } }); escena.environment?.dispose(); } };
}
