// «Ver por dentro» (28 dic): la carcasa se vuelve de vidrio claro y el instrumento se sigue usando. El piñón y la cremallera son los del modelo y se mueven
// con el tornillo; el haz sale del estado real (interruptor, perilla, diafragma, objetivo y platina). ESQUEMA, sin fuente de su lugar exacto: lentes, prisma y rayo.
// No cambia el modelo: guarda qué material tenía cada malla, pone el de vidrio y al salir los regresa. Entra y sale con un velo: el último cuadro se difumina encima.
import * as THREE from "three";

const VELO_MS = 480, AMBAR = "#ffb70a", LENTE = "#0f9f80", RAYO = "#ffd21f";
const VERT = `#ifdef JUNTO
attribute vec3 aColor;
#endif
uniform vec3 uColor; varying vec3 vN, vV, vC;
void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -p.xyz;
#ifdef JUNTO
vC = aColor;
#else
vC = uColor;
#endif
gl_Position = projectionMatrix * p; }`;
// el vidrio: casi nada de frente y más en la orilla, que es donde se ve su grueso. Lo que era negro queda ahumado: así la platina se distingue del brazo
const VIDRIO = `varying vec3 vN, vV, vC;
void main() { float d = abs(dot(normalize(vN), normalize(vV))), orilla = pow(1.0 - d, 2.4), negro = 1.0 - smoothstep(0.02, 0.3, dot(vC, vec3(0.3333)));
  float a = mix(0.11, 0.36, negro) + orilla * 0.55; gl_FragColor = vec4(mix(mix(vec3(0.66, 0.72, 0.79), vec3(0.15, 0.18, 0.24), negro), vec3(0.2, 0.25, 0.33), orilla * 0.8), min(a, 0.86)); }`;
const SOLIDO = `varying vec3 vN, vV, vC; void main() { vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; float l = dot(n, normalize(vec3(-0.45, 0.6, 0.66))) * 0.5 + 0.5; gl_FragColor = vec4(vC * mix(0.62, 1.04, smoothstep(0.3, 0.85, l)) * (vV.z < 0.2 ? mix(1.0, 0.72, smoothstep(0.084, 0.092, vV.z)) : 1.0), 1.0); }`;      // en el círculo, lo de atrás va más oscuro: así el eje no se confunde con el piñón
const TINTE = `uniform float uF; varying vec3 vN, vV, vC; void main() { float o = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.6); gl_FragColor = vec4(mix(vC, vC * 0.6, o), uF * (0.6 + 0.35 * o)); }`;
const VERT_HAZ = `attribute vec3 radial; attribute float tramo; varying vec3 vN, vV; varying float vT; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * radial; vV = -p.xyz; vT = tramo; gl_Position = projectionMatrix * p; }`;
const HAZ = `uniform float uF, uArriba; uniform vec3 uColor; varying vec3 vN, vV; varying float vT;
void main() { float d = abs(dot(normalize(vN), normalize(vV))), a = smoothstep(0.02, 0.45, d) * uF * (vT > 0.5 ? uArriba : 1.0) * mix(0.72, 0.9, d); if (a < 0.004) discard; gl_FragColor = vec4(mix(uColor, vec3(1.0, 0.95, 0.72), 0.35 * smoothstep(0.75, 1.0, d)), a); }`;
const LADOS = 28;

/** @param {Record<string, any>} op lo que presta demo.js */
export function crearPorDentro({ escena, lienzo, camara, renderer, partes, E, dibuja, mallas, queEs, sombras, brillos, rayo, objetivo, girando, cambio }) {
  const color = (/** @type {string} */ c) => new THREE.Color().setStyle(c, THREE.LinearSRGBColorSpace);      // estos programas escriben el color tal como sale en pantalla
  const nuevo = (/** @type {string} */ frag, /** @type {any} */ mas = {}, /** @type {string} */ c = "#ffffff") => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms: { uColor: { value: color(c) }, uF: { value: 1 } }, ...mas });
  const claro = { transparent: true, depthWrite: false, side: THREE.FrontSide }, junto = nuevo(VIDRIO, { ...claro, defines: { JUNTO: 1 } }), ambar = nuevo(SOLIDO, { side: THREE.DoubleSide }, AMBAR), sueltos = new Map();
  const g = new THREE.Group(); g.visible = false; escena.add(g);
  const verde = nuevo(TINTE, { transparent: true, depthWrite: false, side: THREE.DoubleSide }, LENTE), eje = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), caja = new THREE.Box3();
  const pieza = (/** @type {any} */ geo) => { const m = new THREE.Mesh(geo, verde); m.raycast = () => {}; m.renderOrder = 4; g.add(m); return m; }, lente = (/** @type {number} */ r) => { const m = pieza(new THREE.SphereGeometry(1, 32, 12)); m.scale.set(r, r * 0.16, r); return m; };
  const L = { cond1: lente(0.0125), cond2: lente(0.0095), obj1: lente(0.0042), obj2: lente(0.0062), ocu1: lente(0.0105), ocu2: lente(0.0085) };
  // el prisma: cinco lados, visto de costado; dobla el camino de vertical a inclinado
  const perfil = new THREE.Shape([[-0.0125, -0.011], [0.0125, -0.011], [0.0125, 0.003], [0.004, 0.0115], [-0.0125, 0.003]].map(([x, y]) => new THREE.Vector2(x, y))), prisma = pieza(new THREE.ExtrudeGeometry(perfil, { depth: 0.018, bevelEnabled: false }).translate(0, 0, -0.009).rotateY(-Math.PI / 2));
  // el haz: anillos a lo largo del camino. tramo 1: después de la muestra
  const N = 13, geo = new THREE.BufferGeometry(), pos = new Float32Array(N * (LADOS + 1) * 3), rad = new Float32Array(pos.length), tramo = new Float32Array(N * (LADOS + 1)), idx = [];
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < LADOS; j++) { const p = i * (LADOS + 1) + j, q = p + LADOS + 1; idx.push(p, q, p + 1, p + 1, q, q + 1); }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("radial", new THREE.BufferAttribute(rad, 3)); geo.setAttribute("tramo", new THREE.BufferAttribute(tramo, 1)); geo.setIndex(idx);
  const uHaz = { uF: { value: 0 }, uArriba: { value: 1 }, uColor: { value: color(RAYO) } }, haz = new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: VERT_HAZ, fragmentShader: HAZ, uniforms: uHaz, transparent: true, depthWrite: false, side: THREE.DoubleSide })); haz.frustumCulled = false; haz.raycast = () => {}; haz.renderOrder = 3; g.add(haz);

  const velo = document.createElement("canvas"); velo.id = "velo-dentro"; velo.setAttribute("aria-hidden", "true"); velo.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0"; lienzo.after(velo);
  const P = { puesto: false, camino: /** @type {Record<string, any>} */ ({}), nodo: document.createElement("canvas"), nodoHaz: document.createElement("canvas"), abre, cierra, reviste, antes, punto, abierto: () => P.puesto };
  for (const n of [P.nodo, P.nodoHaz]) { n.setAttribute("aria-hidden", "true"); n.style.cssText = "display:block;width:100%;height:100%"; }
  let pide = /** @type {boolean | null} */ (null), guardado = /** @type {any[]} */ ([]), f = 0, arriba = 1, era = "", reloj = 0, luces = /** @type {any[] | null} */ (null), manos = /** @type {any[]} */ ([]), dientes = /** @type {any[]} */ ([]), vista = "";
  function abre() { pide = true; cambio(); } function cierra() { if (P.puesto || pide) { pide = false; cambio(); } }

  const delCondensador = (/** @type {any} */ o) => { for (; o; o = o.parent) if (o === partes.micro_condensador || o === partes.micro_diafragma_palanca) return true; return false; };
  for (const m of [haz, L.cond1, L.cond2]) m.layers.enable(2);
  function viste() {
    guardado = []; dientes = []; const vidrio = [];
    for (const o of mallas()) {
      const que = queEs(o); if (que === "igual" || o.material.visible === false) continue; guardado.push([o, o.material, o.visible, o.renderOrder, o.layers.mask]);
      if (que === "contorno" || que === "fuera") { o.visible = false; continue; }
      if (que === "engrane") { if (!o.geometry.attributes.normal) continue; o.material = ambar; o.layers.enable(1); dientes.push(o); continue; }
      const junta = !!o.geometry.attributes.aColor; let m = junta ? junto : null;
      if (!m) { const c = o.material.uniforms?.uColor?.value || o.material.color || new THREE.Color(0.8, 0.8, 0.8), k = c.getHexString(); if (!sueltos.has(k)) { const n = nuevo(VIDRIO, claro); n.uniforms.uColor.value = c.clone(); sueltos.set(k, n); } m = sueltos.get(k); }
      if (delCondensador(o)) o.layers.enable(2);
      o.material = m; if (!o.userData.cable) o.renderOrder = 5; vidrio.push(o);
    }
    rayo?.solo(true); g.visible = true; luces = escena.userData.trasTinta || []; manos = escena.userData.trasManos || []; escena.userData.trasManos = []; escena.userData.trasTinta = [...luces, ...brillos(), ...dientes, haz, ...Object.values(L), prisma, ...vidrio];      // deluxe: la tinta no se dibuja sobre el vidrio, ni sobre el resplandor y el piñón que se ven a través
    sombras(true);
  }
  function desviste() { for (const [o, m, v, r, l] of guardado) { o.material = m; o.visible = v; o.renderOrder = r; o.layers.mask = l; } guardado = []; dientes = []; g.visible = false; rayo?.solo(false); if (luces) { escena.userData.trasTinta = luces; escena.userData.trasManos = manos; } luces = null; sombras(false); }
  /** cambió la calidad estando adentro: se viste lo nuevo y lo de antes queda como estaba */
  function reviste() { if (!P.puesto) return; const l = escena.userData.trasTinta, c = escena.userData.trasManos; desviste(); escena.userData.trasTinta = l; escena.userData.trasManos = c; viste(); era = ""; }

  /** el camino de la luz, con las piezas donde están ahora */
  function traza() {
    const y = (/** @type {string} */ n) => partes[n].getWorldPosition(a).y, led = y("micro_luz_led") + 0.0015, iris = y("micro_diafragma_palanca"), con = y("micro_condensador"), mu = y("micro_platina") + 0.0014, o = objetivo(); caja.setFromObject(o); const pun = caja.min.y, ocu = partes.micro_ocular.getWorldPosition(b);
    dir.set(0, 0.3258 - ocu.y, 0.1022 - ocu.z).normalize(); const pri = ocu.y - ocu.z * (dir.y / dir.z), ab = 0.0014 + 0.0078 * E.diafragma, k = 0.45 + 0.55 * E.diafragma, en = (/** @type {number} */ s) => [ocu.y + dir.y * s, ocu.z + dir.z * s];
    const [o1y, o1z] = en(0.004), [o2y, o2z] = en(0.026), [fy, fz] = en(0.058), W = 0.0094;
    // alto, fondo, radio, tramo
    const l = [[led, 0, W, 0], [iris - 0.0006, 0, W, 0], [iris + 0.0006, 0, ab, 0], [con - 0.004, 0, ab, 0], [mu, 0, 0.0011, 0], [mu + 0.0002, 0, 0.0011, 1], [pun + 0.003, 0, 0.0011 + 0.0021 * k, 1], [pun + 0.018, 0, 0.0014 + 0.0024 * k, 1], [pri - 0.0008, 0, 0.0034, 1], [pri + dir.y * 0.0008, dir.z * 0.0008, 0.0034, 1], [o1y, o1z, 0.0062, 1], [o2y, o2z, 0.0046, 1], [fy, fz, 0.0009, 1]];
    l.forEach(([h, z, r, t], i) => {
      const incl = i > 8, cy = incl ? -dir.z : 0, cz = incl ? dir.y : 1;      // el ancho va a escuadra del camino
      for (let j = 0; j <= LADOS; j++) { const q = (j / LADOS) * 2 * Math.PI, s = Math.sin(q), c = Math.cos(q), w = i * (LADOS + 1) + j; rad.set([s, c * cy, c * cz], w * 3); pos.set([s * r, h + c * cy * r, z + c * cz * r], w * 3); tramo[w] = t; }
    });
    for (const n of ["position", "radial", "tramo"]) geo.attributes[n].needsUpdate = true;
    for (const [m, h] of /** @type {[any, number][]} */ ([[L.cond1, iris + 0.004], [L.cond2, con + 0.002], [L.obj1, pun + 0.003], [L.obj2, pun + 0.018]])) { m.position.set(0, h, 0); m.quaternion.identity(); }
    L.ocu1.position.set(0, o1y, o1z); L.ocu2.position.set(0, o2y, o2z); for (const m of [L.ocu1, L.ocu2]) m.quaternion.setFromUnitVectors(eje, dir); prisma.position.set(0, pri, 0);
    P.camino = { prisma: [0.009, pri, 0], condensador: [0.0125, con + 0.002, 0], haz: [0, (led + iris) / 2, 0], pinon: partes.micro_pinon.getWorldPosition(a).toArray() };
  }
  /** @param {string} n una parte del camino @returns {number[] | undefined} */
  function punto(n) { return P.camino[n]; }

  /** los círculos: «Piñón y cremallera», solo esas dos piezas y casi de frente al eje; y el haz al cruzar el diafragma y el condensador, de costado */
  const cam = new THREE.PerspectiveCamera(5.6, 1, 0.02, 1), camHaz = new THREE.PerspectiveCamera(12, 1, 0.02, 1), caben = new THREE.Vector4(), fondo = new THREE.Color(), CLARO = color("#dfe5ea"); cam.layers.set(1); camHaz.layers.set(2);
  function deCerca() {
    const esHaz = P.nodoHaz.clientWidth > 0, nodo = esHaz ? P.nodoHaz : P.nodo, ojo = esHaz ? camHaz : cam; if (!nodo.clientWidth || (!esHaz && !dientes.length)) return;
    const v = [esHaz, E.platina, E.micro, nodo.clientWidth, ...(esHaz ? [E.diafragma, uHaz.uF.value.toFixed(2)] : [])].join(); if (v === vista) return; vista = v;
    const lado = Math.min(renderer.domElement.width, renderer.domElement.height, Math.round(nodo.clientWidth * Math.min(2, devicePixelRatio || 1))), r = renderer.getPixelRatio(), c = /** @type {CanvasRenderingContext2D} */ (nodo.getContext("2d")); if (nodo.width !== lado) nodo.width = nodo.height = lado;
    if (esHaz) { a.fromArray(P.camino.condensador).setX(0); a.y -= 0.004; ojo.position.set(a.x + 0.06, a.y + 0.012, a.z + 0.16); } else { partes.micro_pinon.getWorldPosition(a); a.z -= 0.001; ojo.position.set(a.x - 0.09, a.y + 0.003, a.z + 0.004); }
    ojo.lookAt(a); ojo.updateMatrixWorld(); renderer.getViewport(caben); renderer.getClearColor(fondo); const alfa = renderer.getClearAlpha();
    try { renderer.setViewport(0, 0, lado / r, lado / r); renderer.setClearColor(CLARO, 1); renderer.clear(); renderer.render(escena, ojo); c.clearRect(0, 0, lado, lado); c.drawImage(renderer.domElement, 0, renderer.domElement.height - lado, lado, lado, 0, 0, lado, lado); } finally { renderer.setViewport(caben); renderer.setClearColor(fondo, alfa); }
  }
  /** justo antes de dibujar la escena @param {number} dt s */
  function antes(dt) {
    if (pide !== null) {
      const va = pide; pide = null;
      if (va !== P.puesto) {      // el cuadro de antes queda en el velo y se difumina; abajo ya está lo nuevo
        dibuja(); velo.width = lienzo.width; velo.height = lienzo.height; /** @type {CanvasRenderingContext2D} */ (velo.getContext("2d")).drawImage(lienzo, 0, 0); velo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: VELO_MS, easing: "ease-in-out" });      // no es una transición de CSS: «Menos movimiento» las apaga, y este difuminado se queda
         clearTimeout(reloj); reloj = window.setTimeout(() => { velo.width = velo.height = 1; }, VELO_MS + 80);
        P.puesto = va; if (va) { f = E.luz ? 1 : 0; arriba = 1; era = vista = ""; viste(); } else desviste();
      }
    }
    if (!P.puesto) return;
    const p = Math.min(1, dt / 0.22); f += ((E.luz ? 1 : 0) - f) * p; arriba += ((girando() ? 0 : 1) - arriba) * p; uHaz.uF.value = f < 0.004 ? 0 : f * (0.4 + 0.55 * E.intensidad); uHaz.uArriba.value = arriba; haz.visible = uHaz.uF.value > 0;
    const v = [E.platina, E.micro, E.diafragma, objetivo().name, girando()].join(); if (v !== era) { era = v; g.updateWorldMatrix(true, false); traza(); }
    deCerca();
  }
  P.velo = velo; P.haz = haz; P.VELO_MS = VELO_MS;
  return P;
}
