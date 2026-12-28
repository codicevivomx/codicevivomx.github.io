// COPIA de prototipos/f-personajes 69934f7f (manos/personaje.js, de C). Solo cambian las dos rutas de import.
// La mano de los alumnos del salón: su tono de piel, su manga y cómo se transparenta. La forma sale de modelos/manos/fuentes/mano-personaje.mjs
// y las personas, de pagina/personas.js (de F): si allá cambia un color, aquí también. Prototipo (24 dic 2026): ninguna pieza lo usa.
//
// Con las manos del kit (docs/manos.md), que la colocan, la hacen transparente y la ponen en rojo:
//   import { MANO_PERSONAJE, crearPersonaje } from "../manos/personaje.js";
//   registrarMano("personaje", MANO_PERSONAJE);
//   const YO = crearPersonaje({ renderer, persona: "chongo", prenda: "bata", estilo: "suave" });
//   const MANO = crearManos({ escena, renderer, cargador, modelo: "personaje", calidad: CAL.nivel, particulas: 0, vestir: YO.vestir });
//   MANO.hayQueVer([...], camara); MANO.mostrar("hilo");
//   en cada cuadro, después de MANO.colocar(punto, giro):  MANO.paso(dt); YO.paso(dt, MANO);
//   YO.persona(id) · YO.prenda("bata" | "ropa") · YO.estilo("suave" | "cristal" | "holograma")
//   YO.brazo(punto)   el antebrazo sale hacia «punto» (mundo): el hombro, fuera de la pantalla
// Los dedos llegan a la postura uno tras otro, se pasan tantito y se asientan. Sin el kit: vestirMano(raizDelGlb, { renderer, … }).
import * as THREE from "three";
import { uSolVista } from "../../../../interactivos/kit/npr.js";
import { PERSONAS } from "./personas.js";

export { PERSONAS };
export const MANO_PERSONAJE = { url: { alta: "manos/personaje.glb", ligera: "manos/personaje-ligera.glb" }, aspecto: "propio", posturas: { pellizco: "pellizcar", "puño": "apretar", palma: "recorrer", dos_dedos: "pellizcar", punta: "pellizcar", lapiz: "cerillo" } };
/** Cómo queda la mano cuando se hace transparente. cuerpo: lo que se ve de la piel de frente · orilla: lo que se ve en el borde ·
 *  linea: el contorno [en la palma, en la yema] · tinte: hacia qué color y cuánto · brillo · rayas del escáner */
export const ESTILOS = {
  suave: { nombre: "Suave", cuerpo: 0.10, orilla: 0.42, linea: [0.50, 1.0], tinte: ["#ffffff", 0.12], tinta: ["#3a241c", 0.22], brillo: 0, rayas: 0 },
  cristal: { nombre: "Cristal", cuerpo: 0.13, orilla: 0.62, linea: [0.55, 1.0], tinte: ["#dff1ff", 0.80], tinta: ["#79aee6", 1.0], brillo: 0.85, rayas: 0 },
  /** la de las prácticas (decisión de Gato, 27 dic; punto de partida: claude/mano-del-personaje.md) */
  azul: { nombre: "Azul", cuerpo: 0.46, orilla: 0.92, linea: [0.95, 1.0], tinte: ["#4fb0ff", 0.92], tinta: ["#0b4c9e", 1.0], brillo: 0.25, rayas: 0.12 },
  /** la de las imágenes de Diseño (27 dic; claude/pintura-suave.md): clara y transparente hacia el brazo, azul fuerte en los dedos, sin rayas. Solo en la mesa Pesar */
  diseno: { nombre: "Diseño", cuerpo: 0.78, orilla: 0.96, linea: [0.95, 1.0], tinte: ["#4fb0ff", 0.94], tinta: ["#0a3f88", 1.0], brillo: 0.12, rayas: 0, suave: 1 },
  holograma: { nombre: "Holograma", cuerpo: 0.10, orilla: 0.80, linea: [0.55, 1.0], tinte: ["#2fa4ff", 0.94], tinta: ["#58b8ff", 1.0], brillo: 0, rayas: 0.34 },
};

const VS = /* glsl */ `
#include <common>
#include <skinning_pars_vertex>
uniform float uLinea; uniform vec2 uLienzo; varying vec3 vN, vV, vP; varying vec2 vC; varying float vZ;
void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  if (position.y < -0.10) transformed.y = -0.10 + (position.y + 0.10) * 4.0;      // beta «¿Y si…?»: la manga sale de la pantalla y no se le ve el corte
  #include <skinning_vertex>
  vec4 mv = modelViewMatrix * vec4(transformed, 1.0); vZ = (modelMatrix * vec4(transformed, 1.0)).z;
  vN = normalize(normalMatrix * objectNormal); vV = normalize(-mv.xyz); vP = position; vC = uv;
  gl_Position = projectionMatrix * mv;
  #ifdef TINTA
  vec2 d = (projectionMatrix * vec4(vN, 0.0)).xy; gl_Position.xy += d / max(length(d), 1e-4) * uLinea * 2.0 / uLienzo * gl_Position.w;   // la línea mide lo mismo de cerca y de lejos
  #endif
}`;
const COMUN = /* glsl */ `
uniform float uClara, uPeligro, uVida, uAparece, uDiseno; varying vec3 vN, vV, vP; varying vec2 vC; varying float vZ;
float visible() { return uClara * (1.0 - smoothstep(0.0, 0.4, uPeligro)); }
// Diseño junta la mano con la pieza en luz (lineal) y después da los ajustes finales; aquí la pieza ya está en el lienzo con su color final.
// Se busca el color y la transparencia que dan lo mismo sobre dos fondos: la mesa y un costado claro de la balanza. Sobre blanco puro la mano se ve un poco más llena que en su imagen: así se distingue.
vec3 fin(vec3 c) { c = mix(c, 1.0 - 0.28 * exp(-(c - 0.72) / 0.28), step(vec3(0.72), c)); c = max(mix(vec3(dot(c, vec3(0.25, 0.62, 0.13))), c, 1.12), 0.0); return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c)); }
vec4 comoDiseno(vec3 k, float a) {
  const vec3 B1 = vec3(0.75, 0.80, 0.86), B2 = vec3(0.40, 0.50, 0.68); vec3 b1 = fin(B1), b2 = fin(B2), r1 = fin(mix(B1, k, a)), r2 = fin(mix(B2, k, a));
  float A = clamp(1.0 - dot(r1 - r2, vec3(1.0)) / dot(b1 - b2, vec3(1.0)), 0.02, 1.0); return vec4(clamp(((r1 + r2) - (b1 + b2) * (1.0 - A)) * 0.5 / A, 0.0, 1.0), A); }
float brazo() { return 1.0 - clamp((vZ - 0.150) / 0.245, 0.0, 1.0) * smoothstep(0.0, -0.08, vP.y); }      // el brazo se pierde hacia ti igual que la mesa; los dedos, nunca`;
const FS = /* glsl */ `${COMUN}
uniform vec3 uSol, uBase, uTinte; uniform float uCuerpo, uOrilla, uMezcla, uBrillo, uRayas, uT; uniform int uParte;
void main() {
  vec3 base = uBase, n = normalize(vN), v = normalize(vV); if (!gl_FrontFacing) n = -n;
  if (uParte == 0) base = mix(base, base * vec3(1.08, 0.86, 0.84), vC.y * 0.42);                 // las yemas, más rosadas
  float vuelta = atan(vP.x, vP.z * 1.22);
  if (uParte == 2) { float s = cos(vuelta * 26.0), w = fwidth(vuelta) < 1.0 ? fwidth(vuelta) * 26.0 : 0.2; base *= mix(1.0, mix(0.74, 1.0, smoothstep(-0.55 - w, -0.55 + w, s)), (1.0 - smoothstep(-0.040, -0.037, vP.y)) * (1.0 - smoothstep(0.8, 1.8, w))); }      // el resorte
  if (uParte == 4) { float y = vP.y + 0.0765, w = fwidth(vP.y), d = abs(fract(vuelta * 7.6) - 0.5); base *= mix(1.0, 0.66, (1.0 - smoothstep(0.0006, 0.0006 + w, abs(y))) * (1.0 - smoothstep(0.30, 0.34, d))); }      // la costura del dobladillo
  base = mix(base, vec3(0.64, 0.035, 0.03), uPeligro * 0.86);
  // la misma pintura de los alumnos: tres tonos con orilla limpia, y los rincones en sombra
  float l = dot(n, uSol) * 0.5 + 0.5 - (1.0 - vC.x) * 0.36, aa = max(fwidth(l), 0.004);
  vec3 sombra = base * (uParte < 2 ? vec3(0.68, 0.47, 0.50) : uParte == 4 ? vec3(0.60, 0.69, 0.88) : vec3(0.50, 0.53, 0.72)), luz = min(base * (uParte == 4 ? vec3(1.17, 1.13, 1.07) : vec3(1.16, 1.12, 1.04)) + 0.012, vec3(1.0));
  float t1 = smoothstep(0.32 - 0.02 - aa, 0.32 + 0.02 + aa, l), t2 = smoothstep(0.68 - 0.02 - aa, 0.68 + 0.02 + aa, l);
  vec3 c = mix(mix(sombra, base, t1), luz, t2);
  c *= 0.97 + 0.05 * smoothstep(0.1, 0.9, l);
  float ndv = max(dot(n, v), 0.0), r = 1.0 - ndv;
  c = mix(c, min(c * 1.2 + vec3(0.07, 0.05, 0.02), vec3(1.0)), smoothstep(0.66, 0.74, r) * smoothstep(0.55, 0.65, l) * 0.5);
  c += vec3(0.03, 0.06, 0.12) * smoothstep(0.62, 0.8, r) * smoothstep(0.2, 0.7, n.x);
  if (uParte == 1) c += 0.16 * smoothstep(0.90, 0.94, dot(n, normalize(uSol + v)));                 // la uña brilla tantito
  float t = visible(), a = 1.0;
  if (uDiseno > 0.5 && t > 0.0) {      // tres tonos con orilla angosta y luz fija desde la cámara
    const vec3 S = vec3(-0.5531, 0.6235, 0.5531); float l = dot(n, S) * 0.5 + 0.5 - (1.0 - vC.x) * 0.36, aa = max(fwidth(l), 0.004), d1 = smoothstep(0.30 - aa, 0.34 + aa, l), d2 = smoothstep(0.66 - aa, 0.70 + aa, l), esp = uBrillo * smoothstep(0.93, 0.97, dot(n, normalize(S + v))) * smoothstep(0.42, 0.66, r);
    vec3 k = mix(c, mix(uTinte * vec3(0.42, 0.60, 0.86), mix(uTinte, vec3(1.0), 0.20), 0.5 * d1 + 0.5 * d2), uMezcla) + esp;
    float lejos = 0.45 + 0.55 * smoothstep(-0.14, 0.02, vP.y); a = clamp((uCuerpo + (uOrilla - uCuerpo) * pow(r, 2.2)) * lejos + esp, 0.0, 1.0) * brazo();
    vec4 q = comoDiseno(k, a); if (t < 1.0) { q.rgb = mix(fin(c), q.rgb, smoothstep(0.0, 0.7, t)); q.a = mix(1.0, q.a, t); } gl_FragColor = vec4(q.rgb, q.a * uVida * uAparece); return;
  }
  if (t > 0.0) {
    float borde = pow(r, 2.2), esp = uBrillo * smoothstep(0.93, 0.97, dot(n, normalize(uSol + v))) * smoothstep(0.42, 0.66, r);      // solo en lo que da la vuelta: de frente taparía lo que hay que leer
    float yl = vP.y * 170.0 + uT * 1.4, ph = fract(yl), lw = max(fwidth(yl), 1e-4), raya = uRayas * (1.0 - smoothstep(0.0, lw * 1.4, min(ph, 1.0 - ph))) * (1.0 - smoothstep(0.2, 0.5, lw));
    vec3 k = mix(c, uTinte * (0.72 + 0.28 * smoothstep(0.2, 0.8, l)), uMezcla) + esp;
    float lejos = 0.45 + 0.55 * smoothstep(-0.14, 0.02, vP.y);                                       // la manga se va más que los dedos
    c = mix(c, k, smoothstep(0.0, 0.7, t)); a = mix(1.0, clamp((uCuerpo + (uOrilla - uCuerpo) * borde + raya) * lejos + esp, 0.0, 1.0), t);
  }
  gl_FragColor = vec4(c, a * uVida * uAparece);
  #include <colorspace_fragment>
}`;
const FS_TINTA = /* glsl */ `${COMUN}
uniform vec3 uTinta, uTintaClara; uniform vec2 uLineaClara;
void main() {
  float t = visible(), lejos = 0.25 + 0.75 * smoothstep(-0.12, 0.0, vP.y);
  if (uDiseno > 0.5 && t >= 1.0) { vec4 q = comoDiseno(uTintaClara, mix(uLineaClara.x * lejos, uLineaClara.y, vC.y) * brazo()); gl_FragColor = vec4(q.rgb, q.a * uVida * uAparece); return; }
  gl_FragColor = vec4(mix(mix(uTinta, vec3(0.32, 0.03, 0.03), uPeligro), uTintaClara, t), mix(1.0, mix(uLineaClara.x * lejos, uLineaClara.y, vC.y), t) * uVida * uAparece);
  #include <colorspace_fragment>
}`;

const PARTE = { mano: 0, unas: 1, puno: 2, manga_ropa: 3, manga_bata: 4, boton: 5 }, DEDOS = ["menique", "anular", "medio", "indice", "pulgar"];      // en este orden llegan a la postura
const mezcla = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t);

/** Sin las manos del kit. @param {any} raiz la escena del .glb @param {Parameters<typeof crearPersonaje>[0]} o */
export function vestirMano(raiz, o) { const V = crearPersonaje(o), l = []; raiz.traverse((m) => { if (m.isSkinnedMesh) l.push(m); }); for (const m of l) m.material = V.vestir(m); V.paso(0.001); return V; }

/** @param {{ renderer: any, persona?: string, prenda?: string, estilo?: string }} o */
export function crearPersonaje({ renderer, persona = "chongo", prenda = "bata", estilo = "suave" }) {
  let rojo = { value: 0 };
  const U = { uSol: uSolVista, uClara: { value: 0 }, uPeligro: { value: 0 }, uVida: { value: 1 }, uAparece: { value: 1 }, uT: { value: 0 }, uLienzo: { value: new THREE.Vector2(1, 1) }, uLinea: { value: 1.5 }, uCuerpo: { value: 0 }, uOrilla: { value: 0 }, uMezcla: { value: 0 }, uBrillo: { value: 0 }, uRayas: { value: 0 }, uDiseno: { value: 0 },
    uTinte: { value: new THREE.Color() }, uTinta: { value: new THREE.Color("#1d1712") }, uTintaClara: { value: new THREE.Color() }, uLineaClara: { value: new THREE.Vector2() } };
  const H = {}, pinturas = [], capas = { fondo: [], cuerpo: [], tinta: [] }; let nodo = null, quien = PERSONAS[persona] || PERSONAS.chongo;
  const V = { uniformes: U, huesos: H, actual: "base" };
  /** El material de una malla del .glb. K: los números del kit (U.uClara, uVida, uAparece, uRojo); así él manda cuándo */
  V.vestir = (m, K = null) => {
    if (K) { Object.assign(U, { uClara: K.uClara, uVida: K.uVida, uAparece: K.uAparece }); rojo = K.uRojo; }
    if (!nodo) esqueleto(m);
    const n = m.material.name || m.name, u = { ...U, uBase: { value: new THREE.Color() }, uParte: { value: PARTE[n] ?? 3 } };
    const cuerpo = new THREE.ShaderMaterial({ name: n, vertexShader: VS, fragmentShader: FS, uniforms: u });
    const otra = (mat, orden) => { const s = new THREE.SkinnedMesh(m.geometry, mat); s.bind(m.skeleton, m.bindMatrix); s.position.copy(m.position); s.quaternion.copy(m.quaternion); s.scale.copy(m.scale); s.frustumCulled = false; s.renderOrder = orden; s.userData.pieza = n; m.parent.add(s); return s; };
    // «fondo» escribe solo la profundidad: así, transparente, no se ve un dedo a través de otro
    capas.fondo.push(otra(new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: u, colorWrite: false, transparent: true }), 19));
    if (n !== "unas") capas.tinta.push(otra(new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS_TINTA, uniforms: u, side: THREE.BackSide, defines: { TINTA: "" } }), 21));
    m.frustumCulled = false; m.renderOrder = 20; m.userData.pieza = n; capas.cuerpo.push(m); pinturas.push([n, u]);
    colores(); V.prenda(V.lleva); return cuerpo;
  };
  function colores() {
    const [piel, , ropa, puno] = quien.colores;
    const c = { mano: piel, unas: mezcla(piel, "#ffe9e0", 0.52), puno, manga_ropa: ropa, manga_bata: "#cdd8e6", boton: "#a9bad0" };
    for (const [n, u] of pinturas) u.uBase.value.set(c[n] || piel);
  }
  V.persona = (id) => { quien = PERSONAS[id] || quien; colores(); V.estilo(V.modo); };
  V.prenda = (p) => { V.lleva = p; for (const o of [...capas.fondo, ...capas.cuerpo, ...capas.tinta]) { const n = o.userData.pieza; o.visible = n === "manga_ropa" ? p === "ropa" : n === "manga_bata" || n === "boton" ? p === "bata" : true; } mostrarFondo(); };
  V.estilo = (n) => { const e = ESTILOS[n] || ESTILOS.suave; V.modo = ESTILOS[n] ? n : "suave"; U.uCuerpo.value = e.cuerpo; U.uOrilla.value = e.orilla; U.uMezcla.value = e.tinte[1]; U.uTinte.value.set(e.tinte[0]); U.uBrillo.value = e.brillo; U.uRayas.value = e.rayas; U.uDiseno.value = e.suave ?? 0; U.uLineaClara.value.set(...e.linea); U.uTintaClara.value.copy(mezcla(quien.colores[0], e.tinta[0], e.tinta[1])); };
  // sólida se dibuja con lo demás de la mesa; al transparentarse pasa al final, para que se vea lo que hay detrás
  function mostrarFondo() {
    const t = U.uClara.value > 0.004 || U.uVida.value * U.uAparece.value < 0.999;
    capas.fondo.forEach((m, i) => { m.visible = t && capas.cuerpo[i].visible; });
    for (const l of [capas.cuerpo, capas.tinta]) for (const m of l) m.material.transparent = true;      // beta «¿Y si…?»: siempre en su turno (19–21), después de los aros de Maitl; si no, el aro se pintaba encima de la mano
  }
  V.clara = (v) => { U.uClara.value = Math.min(1, Math.max(0, v)); };
  V.peligro = (v) => { rojo.value = U.uPeligro.value = v; };

  // ---- posturas con peso: cada dedo es un resorte; el meñique sale primero y el índice y el pulgar cierran al final
  const Q = () => new THREE.Quaternion(), tabla = {}, estado = {}, q1 = Q(), q2 = Q(), q3 = Q(), eje = new THREE.Vector3();
  function esqueleto(m) {
    for (nodo = m; nodo.parent && !nodo.userData.poses;) nodo = nodo.parent;
    for (const b of m.skeleton.bones) H[b.name] = b;
    for (const [p, t] of Object.entries(nodo.userData.poses || {})) { tabla[p] = {}; for (const [h, q] of Object.entries(t)) tabla[p][h] = Q().fromArray(q); }
    if (H.antebrazo) { const codo = new THREE.Bone(); codo.name = "brazo"; codo.position.y = -0.2; H.antebrazo.add(codo); }      // para que el kit sepa que la manga también tapa
  }
  for (const d of DEDOS) estado[d] = { k: 1, v: 0, espera: 0, de: [1, 2, 3].map(() => Q()), a: "base" };
  V.posar = (p, { ya = false } = {}) => {
    p = tabla[p] ? p : "base"; if (p === V.actual && !ya) return; V.actual = p;
    DEDOS.forEach((d, i) => { const e = estado[d]; for (let j = 0; j < 3; j++) actual(d, j, e.de[j]); e.a = p; e.espera = ya ? 0 : i * 0.028; e.k = ya ? 1 : 0; e.v = ya ? 0 : -1.2; });      // v < 0: primero se abren tantito
  };
  function actual(d, j, fuera) {      // giro del hueso ahora mismo, con todo y lo que se pasa del final
    const e = estado[d], a = tabla[e.a]?.[d + (j + 1)]; if (!a) return fuera.identity();
    q1.copy(e.de[j]); if (q1.dot(a) < 0) q1.set(-q1.x, -q1.y, -q1.z, -q1.w); q2.copy(q1).invert().premultiply(a);
    const w = Math.min(1, Math.max(-1, q2.w)), ang = 2 * Math.acos(w), s = Math.sqrt(1 - w * w); if (s < 1e-4) return fuera.copy(a);
    return fuera.setFromAxisAngle(eje.set(q2.x / s, q2.y / s, q2.z / s), ang * e.k).multiply(q1);
  }
  // ---- el antebrazo apunta al hombro y se queda atrás tantito cuando la mano se mueve
  const sigue = Q(), hacia = new THREE.Vector3(), meta = new THREE.Vector3(0, -1, 0); let hombro = null, vBrazo = new THREE.Vector3(), dir = new THREE.Vector3(0, -1, 0);
  V.brazo = (punto) => { hombro = punto; };
  let estaba = false;
  V.paso = (dt, MANO = null) => {
    if (MANO) { const ya = MANO.visible && !estaba; estaba = MANO.visible; if (MANO.poseActual) V.posar(MANO.poseActual, { ya }); }      // aparece ya en su postura
    renderer.getDrawingBufferSize(U.uLienzo.value); U.uLinea.value = Math.max(1.5, 1.1 * renderer.getPixelRatio()); mostrarFondo();
    dt = Math.min(dt, 0.05); U.uT.value += dt; U.uPeligro.value += (rojo.value - U.uPeligro.value) * (1 - Math.exp(-dt * 14)); if (!nodo) return;
    for (const d of DEDOS) {
      const e = estado[d]; if (e.espera > 0) e.espera -= dt; else for (let r = dt; r > 0; r -= 0.008) { const h = Math.min(r, 0.008); e.v += ((1 - e.k) * 210 - e.v * 19) * h; e.k += e.v * h; }
      let papa = q3.identity(); for (let j = 0; j < 3; j++) { const b = H[d + (j + 1)]; if (!b) continue; const g = actual(d, j, Q()); b.quaternion.copy(papa).invert().multiply(g); papa = g; }
    }
    const a = H.antebrazo; if (a && hombro) {
      a.parent.updateWorldMatrix(true, false); a.parent.getWorldQuaternion(sigue).invert(); a.getWorldPosition(hacia); meta.copy(hombro).sub(hacia).normalize().applyQuaternion(sigue);
      const c = Math.acos(Math.min(1, Math.max(-1, -meta.y))), tope = 0.95; if (c > tope) { eje.set(meta.x, 0, meta.z).normalize(); meta.set(eje.x * Math.sin(tope), -Math.cos(tope), eje.z * Math.sin(tope)); }      // hasta donde dobla una muñeca
      for (let r = dt; r > 0; r -= 0.008) { const h = Math.min(r, 0.008); vBrazo.addScaledVector(eje.copy(meta).sub(dir), 160 * h).multiplyScalar(Math.exp(-15 * h)); dir.addScaledVector(vBrazo, h); }
      a.quaternion.setFromUnitVectors(eje.set(0, -1, 0), hacia.copy(dir).normalize());
    }
  };
  /** En el sistema de la mano: dónde queda lo que toma y hacia dónde cruza o cuelga. */
  V.agarre = (p = V.actual) => new THREE.Vector3(...(nodo?.userData[`cv_${p}`] || [0, 0.1, -0.05]));
  V.eje = (p = V.actual) => { const e = nodo?.userData[`cv_${p}_eje`]; return e ? new THREE.Vector3(...e) : null; };
  V.prenda(prenda); V.estilo(estilo); return V;
}
