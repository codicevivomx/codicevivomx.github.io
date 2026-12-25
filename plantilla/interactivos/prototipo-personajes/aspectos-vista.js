// Los alumnos de cerca y de cuerpo completo, quietos o en movimiento, para revisar su textura. (Aquí se compararon las tres: están en df31c0b1.)
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearAlumno } from "../../pagina/alumno.js";
import { NEUTRA, MANO, pon, crearActor } from "../../pagina/actuacion.js";
import { suave } from "../../pagina/ritmo.js";
import { PERSONAS } from "../../pagina/personas.js";
import { crearAspecto, cargaAlumnos } from "./aspectos.js";
import { caja, palo, pinta } from "../../pagina/formas.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const ASPECTOS = { mano: { n: 0, nombre: "Hecha a mano" } };
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), q = new URLSearchParams(location.search), todos = q.has("todos"), solo = q.get("solo"), una = q.get("vista"), lienzo = document.getElementById("tres"), letras = document.getElementById("letras");
const renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: "high-performance" }); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false; renderer.setScissorTest(true);
const escena = new THREE.Scene();

// ---- la luz: sol tibio de la izquierda, cielo frío del otro lado
const SOL = V(-1.5, 1.75, 1.7), sol = new THREE.DirectionalLight("#ffe6c6", 2.9); sol.position.copy(SOL).multiplyScalar(2); sol.castShadow = true; sol.shadow.mapSize.setScalar(todos ? 1024 : 512); sol.shadow.radius = 3.6; sol.shadow.bias = -0.0008; sol.shadow.normalBias = 0.012;
// el mapa de sombra es chico a propósito: así su orilla sale suave
const a0 = todos ? 1.75 : 0.75; Object.assign(sol.shadow.camera, { left: -a0, right: a0, top: a0, bottom: -a0, near: 0.5, far: 9 }); sol.target.position.set(0, 0.5, 0); escena.add(sol, sol.target);
const frio = new THREE.DirectionalLight("#8cc0ff", 2.4); frio.position.set(2.2, 1.5, -1.1); escena.add(frio);
const PANEL = (c, k, x, y, z, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); return m; };
{ const cielo = new THREE.Scene(); cielo.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: "varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: "varying vec3 d; void main() { vec3 n = normalize(d); float t = n.y * .5 + .5; vec3 c = mix(vec3(.10, .14, .20), vec3(.50, .62, .80), smoothstep(.1, .95, t)); c += vec3(.34, .22, .10) * smoothstep(.1, 1., -n.x) + vec3(.02, .12, .28) * smoothstep(.1, 1., n.x); gl_FragColor = vec4(c, 1.0); }" })));
  cielo.add(PANEL("#fff0d8", 9, -8, 5, 7, 5, 6), PANEL("#a9d2ff", 5, 9, 4, 1, 3, 7), PANEL("#ffffff", 2.2, 0, 10, 2, 9, 5)); escena.environment = new THREE.PMREMGenerator(renderer).fromScene(cielo, 0.03).texture; escena.environmentIntensity = 0.75; }
{ const p = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI / 2; p.push([-1.5 - 0.7 * Math.sin(a), 0.7 - 0.7 * Math.cos(a)]); } const F = [[4, 0], [-1.5, 0], ...p, [-2.2, 5]], g = new THREE.BufferGeometry(), pos = [], ix = []; F.forEach(([z, y], i) => { pos.push(-9, y, z, 9, y, z); if (i) { const b = 2 * i; ix.push(b - 2, b - 1, b, b - 1, b + 1, b); } }); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: "#5b6472", roughness: 0.92, side: THREE.DoubleSide })); m.receiveShadow = true; escena.add(m); }
const luz = { uSolV: { value: V() }, uSolC: { value: sol.color.clone().multiplyScalar(sol.intensity) } };

// ---- quién sale y cómo está parado
const gltf = await cargaAlumnos(new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)), IDS = todos ? ["chongo", "trenza", "rizos", "corto"] : [PERSONAS[q.get("quien")] ? q.get("quien") : "trenza"], L = [];
const brazo = (B, l, mano, dedos, dorso, cierra, codo, hombro = 0) => { B.mano.set(mano[0] * l, mano[1], mano[2]); B.dedos.set(dedos[0] * l, dedos[1], dedos[2]); B.dorso.set(dorso[0] * l, dorso[1], dorso[2]); B.codo.set(codo[0] * l, codo[1], codo[2]); B.hombro = hombro; Object.assign(B.cierra, cierra); };
for (const [i, id] of IDS.entries()) {
  const Pe = PERSONAS[id], sienta = id === "corto", conBata = !todos || i % 2 === 1, suelto = Pe.pelo !== "corto", al = crearAlumno(gltf, { ...Pe, extras: [...(Pe.extras || []).filter((x) => x !== "goggles"), ...(suelto ? ["pelo_suelto_" + Pe.pelo] : []), ...(conBata && !sienta ? ["bata"] : [])] }), g = new THREE.Group(); g.add(al.grupo); g.scale.setScalar(todos ? Pe.alto : 1); escena.add(g);
  const P = NEUTRA(); pon(P, { cuerpo: { gira: 0.05, ladea: -0.03, x: 0.008, y: sienta ? -0.085 : 0 }, cabeza: { y: -0.06, z: 0.07, x: -0.02 }, cara: { curva: 1.35, ancho: 2.7, cejaI: 0.7, cejaD: 0.9, miraX: 0.12, miraY: 0.05, abre: 0.0 } });
  if (sienta) { const y0 = -0.085; pon(P, { pieI: { z: 0.17, y: 0.055, gira: 0.1 }, pieD: { z: 0.17, y: 0.055, gira: -0.1 } }); brazo(P.brazoI, 1, [0.115, 0.395 + y0, 0.13], [-0.1, -0.2, 0.95], [0.25, 0.95, 0], MANO.suelta, [0.9, 0.1, -0.5]); brazo(P.brazoD, -1, [0.238, 0.742 + y0, 0.08], [0.22, 1, 0.1], [0, 0.05, -1], MANO.abierta, [0.9, -0.5, 0], 0.18); }
  else { brazo(P.brazoD, -1, [0.236, 0.715, 0.10], [0.20, 1, 0.1], [0, 0.05, -1], MANO.abierta, [0.9, -0.5, 0], 0.16); brazo(P.brazoI, 1, [0.182, 0.415, 0.035], [-0.62, -0.70, 0.35], [0.75, 0.1, 0.6], MANO.puno, [1, 0.1, -0.35], 0.04); pon(P, { pieI: { z: 0.03, x: 0.012, gira: 0.32 } }); }
  // en movimiento: saluda, baja la mano, voltea y se ríe. Los resortes de siempre hacen el resto
  const vive = (A, s, _m, M) => {
    pon(M, P); const sal = suave((2.7 - s) / 0.5), o = Math.sin(s * 11.5) * sal; M.cuerpo.ladea += 0.03 * Math.sin(s * 2.3); M.cuerpo.x += 0.010 * Math.sin(s * 2.3); M.cuerpo.y += 0.018 * Math.max(0, Math.sin(s * 9)) * Math.exp(-s * 1.8);
    if (sal > 0.02) { M.brazoD.mano.x -= 0.014 * o; M.brazoD.dedos.x -= 0.40 * o; } else brazo(M.brazoD, -1, [0.165, 0.335 + (sienta ? 0.03 : 0), sienta ? 0.12 : 0.05], [0.05, -0.97, 0.18], [0.95, 0.05, 0.1], MANO.suelta, [0.5, -0.2, -0.9]);
    const mira = s > 3.1 && s < 4.3 ? 1 : 0; M.cabeza.y += 0.42 * mira - 0.10 * (s > 4.3 ? 1 : 0); M.cabeza.z += s > 4.3 ? 0.10 : 0; M.cara.miraX = 0.5 * mira; M.cara.miraY = 0.1; const rie = s > 4.5 && s < 5.9; if (rie) { M.cuerpo.y += 0.008 * Math.abs(Math.sin(s * 9)); pon(M.cara, { ancho: 3.0, abre: 1.7, curva: 1.6, feliz: 0.35, cejaI: 1.2, cejaD: 1.2 }); } };
  const actor = crearActor(al, { sigue: () => ({ nombre: "vive", dura: 1e9 }), vive }, { semilla: 3 + i });
  al.poner(P); if (al.mallas.lentes || Pe.extras?.includes("goggles")) al.uniformes.uRasgos.value.z = 0;
  let silla = null; if (sienta) {      // su silla, la misma del vestidor
    const neg = "#2f3947", az = "#3D7DE0", metal = "#b9c6d3", rueda = (x) => [pinta(new THREE.TorusGeometry(0.158, 0.011, 12, 48).rotateY(Math.PI / 2).translate(x, 0.165, -0.035), neg), pinta(new THREE.TorusGeometry(0.128, 0.0045, 8, 40).rotateY(Math.PI / 2).translate(x * 1.09, 0.165, -0.035), metal), ...Array.from({ length: 9 }, (_, k) => { const a = k * Math.PI * 2 / 9; return palo(V(x, 0.165, -0.035), V(x, 0.165 + 0.155 * Math.sin(a), -0.035 + 0.155 * Math.cos(a)), 0.0028, metal); })];
    const F = [...rueda(0.158), ...rueda(-0.158), caja(0, 0.236, 0, 0.25, 0.026, 0.2, az), caja(0, 0.37, -0.118, 0.24, 0.2, 0.018, az), ...[1, -1].flatMap((s) => [palo(V(s * 0.125, 0.24, -0.118), V(s * 0.125, 0.5, -0.13), 0.008, metal, 12), palo(V(s * 0.125, 0.5, -0.13), V(s * 0.125, 0.505, -0.18), 0.011, neg, 12), palo(V(s * 0.11, 0.236, 0.1), V(s * 0.075, 0.05, 0.19), 0.007, metal, 12), caja(s * 0.06, 0.042, 0.2, 0.09, 0.012, 0.09, neg)])];
    silla = new THREE.Mesh(mergeGeometries(F), new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.1, clearcoat: 0.3 })); silla.castShadow = silla.receiveShadow = true; g.add(silla); }
  L.push({ id, g, al, actor, x: todos ? [-1.02, -0.35, 0.35, 1.04][i] : 0, giro: todos ? [0.3, 0.12, -0.12, -0.38][i] : sienta ? 0.55 : 0.30, viste: Object.fromEntries(Object.keys(ASPECTOS).map((k) => [k, crearAspecto(al, luz)])) });
  g.position.x = L.at(-1).x;
}

// ---- los huecos: en vertical, un renglón por aspecto con su cuerpo y su cara; en horizontal, una columna
const cam = new THREE.PerspectiveCamera(20, 1, 0.1, 30); let vuelta = 0;
const VISTA = { cuerpo: { mira: V(-0.02, 0.485, 0), alto: 1.1, ancho: 0.60 }, cara: { mira: V(-0.03, 0.735, 0), alto: 0.56, ancho: 0.52 }, todos: { mira: V(0, 0.54, 0), alto: 1.3, ancho: 2.75 } };
function huecos() {
  const W = innerWidth, H = innerHeight, K = Object.keys(ASPECTOS).filter((k) => !solo || k === solo), n = K.length, S = []; letras.replaceChildren();
  K.forEach((k, i) => { const pone = (x, y) => { const p = document.createElement("p"); p.innerHTML = `<b>${"ABC"[ASPECTOS[k].n]}</b>`; p.append(ASPECTOS[k].nombre); p.style.left = x + "px"; p.style.top = y + "px"; letras.append(p); };
    if (una) { const c = Math.round(W / n); S.push([k, una, i * c, 0, c, H]); pone((i + 0.5) * c, 14); }
    else if (todos) { const h = H / n; S.push([k, "todos", 0, i * h, W, h]); pone(W > H ? 110 : 66, i * h + 12); }
    else if (W < H) { const h = Math.round(H / n), a = Math.round(W * 0.44); S.push([k, "cuerpo", 0, i * h, a, h], [k, "cara", a, i * h, W - a, h]); pone(64, i * h + 10); }
    else { const c = Math.round(W / n), m = Math.round(H * 0.56); S.push([k, "cuerpo", i * c, 0, c, m], [k, "cara", i * c, m, c, H - m]); pone((i + 0.5) * c, 12); } }); return S;
}
// a pantalla completa y en vertical el acercamiento va por el ancho de la cabeza; «cerca» (0 a 1) lleva la cámara del cuerpo a la cara
const ENTERA = { cuerpo: { mira: V(-0.02, 0.50, 0), alto: 1.2, ancho: 0.62 }, cara: { mira: V(-0.050, 0.70, 0), alto: 0.62, ancho: 0.51 } }; let cerca = null, giraMas = 0;
const encuadra = (v) => { if (!una) return v === "cuerpo" && innerWidth < innerHeight ? { mira: V(-0.02, 0.555, 0), alto: 1.27, ancho: 0.60 } : VISTA[v]; const k = cerca ?? (v === "cara" ? 1 : 0), a = ENTERA.cuerpo, b = ENTERA.cara; return { mira: a.mira.clone().lerp(b.mira, k), alto: a.alto + (b.alto - a.alto) * k, ancho: a.ancho + (b.ancho - a.ancho) * k }; };
let S = []; function pintaTodo() {
  const H = innerHeight; for (const l of L) l.g.rotation.y = l.giro + vuelta + giraMas;
  let antes = null; for (const [k, v, x, y, w, h] of S) {
    if (k !== antes) { for (const l of L) l.viste[k](); renderer.shadowMap.needsUpdate = true; antes = k; }
    const { mira, alto, ancho } = encuadra(v), t = Math.tan(cam.fov * Math.PI / 360), al = Math.max(alto, ancho * h / w); cam.aspect = w / h; cam.position.set(mira.x, mira.y + 0.045 * al / t, mira.z + al / 2 / t + 0.15); cam.lookAt(mira); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); luz.uSolV.value.copy(SOL).transformDirection(cam.matrixWorldInverse);
    renderer.setViewport(x, H - y - h, w, h); renderer.setScissor(x, H - y - h, w, h); renderer.render(escena, cam);
  }
}
function mide() { renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2.5)); renderer.setSize(innerWidth, innerHeight, false); S = huecos(); pintaTodo(); }
addEventListener("resize", mide); let x0 = null; lienzo.onpointerdown = (e) => { x0 = e.clientX; lienzo.setPointerCapture(e.pointerId); }; lienzo.onpointermove = (e) => { if (x0 === null) return; vuelta += (e.clientX - x0) * 0.01; x0 = e.clientX; requestAnimationFrame(pintaTodo); }; lienzo.onpointerup = lienzo.onpointercancel = () => { x0 = null; };
mide(); await document.fonts?.ready; mide(); /** @type {any} */ (window).__aspectos = { gira(a) { vuelta = a; pintaTodo(); },
  /** Un cuadro del movimiento: el segundo t, avanzando dt. Siempre sale igual, así las tres texturas se comparan en el mismo instante. */
  cuadro(t, dt) { for (const l of L) { l.g.updateMatrixWorld(true); l.actor.avanzar(dt, null); } giraMas = -0.75 * Math.sin(Math.min(1, Math.max(0, (t - 0.3) / 2.6)) * Math.PI) - 0.22 * Math.sin(Math.max(0, t - 3.4) * 0.9); const k = Math.min(1, Math.max(0, (t - 2.7) / 1.1)); cerca = k * k * (3 - 2 * k); pintaTodo(); }, info: renderer.info, L };
