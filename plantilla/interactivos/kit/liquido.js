// Kit · líquidos que se ven, se recortan al nivel, se vierten y cambian de color (separar mezclas, medir pH).
// El contenido (cuánto, de qué, turbio o no, pH) es de mezcla.js; aquí se dibuja y se mueve.
//
// Cada recipiente trae un nodo `<id>_liquido` con su interior completo (carril C). crearLiquido(malla) lo recorta con un
// plano horizontal a la altura que corresponde al volumen. La «tapa» del corte no es otra malla: las caras de atrás del
// interior se pintan como superficie (se ven por la boca abierta), así sirve igual para cilindro, cono, embudo y frasco
// y sigue horizontal al inclinar. El nivel sale de la geometría (volumen bajo el plano, en el mundo), así que al
// inclinar el plano baja o sube solo para conservar el volumen; cuando rebasa el punto más bajo de la boca, sale.
//
//   const vaso = crearLiquido(nodo("vaso_liquido"), { contenido })     · contenido: crearContenido de mezcla.js
//   vaso.actualizar()            · cada cuadro (o al moverlo): recorte, color, turbidez
//   verter(vaso, [matraz, embudo], dt, { chorro, guia, piso })        · lo que rebasa sale por el pico al que esté debajo
//   crearChorro(escena) · crearGota(nodo, {…}) · materialMancha(hex) + mojar(mat, punto, hex) · solidoVisible(nodo, f)
//   sedimentoAlFrente(malla)     · la arena del fondo no se tiñe con el líquido (se dibuja después de él)
import * as THREE from "three";
import { uSolVista, uAtenuar } from "./npr.js";

const ML = 1e6;                                   // m³ → mL
const SIN_CORTE = 1e6;

// ---------------------------------------------------------------- material
const VS = /* glsl */ `
varying vec3 vN; varying vec3 vV; varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mv = viewMatrix * w;
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
const FS = /* glsl */ `
uniform vec3 uColor, uSol; uniform float uOpacidad, uNivel, uAtenuar, uFondo;
varying vec3 vN; varying vec3 vV; varying vec3 vW;
void main() {
  if (vW.y > uNivel) discard;
  vec3 n = normalize(vN), v = normalize(vV);
  vec3 c; float a;
  if (uFondo > 0.5) {                 // cara de atrás = superficie vista por la boca (o pared del fondo): plana y clara
    c = min(uColor * 1.1 + vec3(0.05), vec3(1.0));
    a = uOpacidad * 0.92 + 0.06;
  } else {
    float l = dot(n, uSol) * 0.5 + 0.5;
    c = mix(uColor * vec3(0.7, 0.74, 0.86), uColor, smoothstep(0.28, 0.5, l));
    float borde = 1.0 - abs(dot(n, v));                          // más grueso visto de canto
    a = uOpacidad + (1.0 - uOpacidad) * borde * 0.3;
    float men = 1.0 - smoothstep(0.0, 0.0009, uNivel - vW.y);    // raya del menisco a la altura del nivel
    c = mix(c, min(c * 1.35 + vec3(0.12), vec3(1.0)), men * 0.8);
    a = max(a, men * 0.85);
  }
  float gris = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(c, mix(mix(c, vec3(gris), 0.7), vec3(0.42), 0.4), uAtenuar);
  gl_FragColor = vec4(c, a);
  #include <colorspace_fragment>
}`;

// { frente, fondo }: dos pasadas con los mismos uniforms (color, opacidad y nivel)
export function materialLiquido({ color = "8CC4EC", opacidad = 0.55 } = {}) {
  const u = { uColor: { value: new THREE.Color("#" + color) }, uOpacidad: { value: opacidad }, uNivel: { value: SIN_CORTE }, uSol: uSolVista, uAtenuar };
  const hacer = (fondo) => {
    const m = new THREE.ShaderMaterial({
      vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false,
      side: fondo ? THREE.BackSide : THREE.FrontSide, uniforms: { ...u, uFondo: { value: fondo ? 1 : 0 } },
    });
    m.userData.tipo = "liquido"; m.userData.hex = color;
    return m;
  };
  return { frente: hacer(false), fondo: hacer(true), uniforms: u };
}
// apariencia de mezcla.js → uniforms
function pintar(u, ap) {
  if (!ap?.color) return;
  u.uColor.value.set("#" + ap.color);
  u.uOpacidad.value = Math.min(1, ap.opacidad ?? 0.55);
}

// ---------------------------------------------------------------- volumen bajo un plano horizontal (geometría)
// triángulos del interior en coordenadas locales de la malla
function triangulos(geo) {
  const p = geo.attributes.position, idx = geo.index, v = new THREE.Vector3();
  const n = idx ? idx.count : p.count, t = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { v.fromBufferAttribute(p, idx ? idx.getX(i) : i); t[i * 3] = v.x; t[i * 3 + 1] = v.y; t[i * 3 + 2] = v.z; }
  return t;
}
// volumen (m³) de la parte del sólido cerrado que queda abajo de y = h. Las caras del corte quedan en el plano: con el
// vértice de referencia en el plano no aportan, así que basta sumar los triángulos recortados (tetraedros con signo).
function volumenBajo(w, h, cx, cz) {
  let V = 0;
  const P = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], Q = [];
  for (let i = 0; i < w.length; i += 9) {
    for (let k = 0; k < 3; k++) { P[k][0] = w[i + k * 3] - cx; P[k][1] = w[i + k * 3 + 1] - h; P[k][2] = w[i + k * 3 + 2] - cz; }
    if (P[0][1] >= 0 && P[1][1] >= 0 && P[2][1] >= 0) continue;
    Q.length = 0;
    for (let k = 0; k < 3; k++) {                // recorte de Sutherland–Hodgman contra y <= 0
      const a = P[k], b = P[(k + 1) % 3];
      if (a[1] <= 0) Q.push(a);
      if ((a[1] <= 0) !== (b[1] <= 0)) { const t = a[1] / (a[1] - b[1]); Q.push([a[0] + (b[0] - a[0]) * t, 0, a[2] + (b[2] - a[2]) * t]); }
    }
    for (let k = 1; k + 1 < Q.length; k++) {
      const a = Q[0], b = Q[k], c = Q[k + 1];
      V += a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
    }
  }
  return V / 6;
}

// ---------------------------------------------------------------- un líquido en su recipiente
// nodo: `<id>_liquido` (o la malla dentro de él: gltfpack la pone en un hijo sin nombre) · contenido: de mezcla.js (o { volumen } a mano) · tabla: nivel_por_volumen.tabla (solo
// para graduaciones; si se da, calibra la geometría para que, derecho, el nivel coincida con ella: la malla es un poco
// más chica que el recipiente real) · raiz: el nodo cuyas coordenadas usa la tabla (por defecto el que se llama como el
// líquido sin «_liquido»). Crear el líquido con el recipiente derecho.
/** dónde está la malla ahora mismo. Una malla fija (matrixAutoUpdate = false) three no la pone al día aunque su vaso ya se haya movido, hasta que
 *  se pinta: el nivel se calculaba con el vaso de antes y salía toda el agua (separación, 24 dic; la causa la halló C) */
function alDia(malla) { malla.updateWorldMatrix(true, false); if (!malla.matrixAutoUpdate && malla.parent) malla.matrixWorld.multiplyMatrices(malla.parent.matrixWorld, malla.matrix); }
export function crearLiquido(nodo, { contenido = null, tabla = null, raiz = null } = {}) {
  let malla = nodo.isMesh ? nodo : null;
  if (!malla) nodo.traverse((o) => { if (!malla && o.isMesh) malla = o; });
  if (!malla) throw new Error(`${nodo.name}: no tiene malla`);
  alDia(malla);
  const mat = materialLiquido();
  malla.material = mat.frente;
  malla.renderOrder = -1;                         // antes que el vidrio (renderOrder 0), después del fondo
  const fondo = new THREE.Mesh(malla.geometry, mat.fondo);
  fondo.renderOrder = -2; fondo.raycast = () => {};
  malla.add(fondo);
  const local = triangulos(malla.geometry), w = new Float32Array(local.length);
  // la boca: los vértices más altos del interior (en sus coordenadas)
  let maxY = -Infinity;
  for (let i = 1; i < local.length; i += 3) maxY = Math.max(maxY, local[i]);
  const boca = [];
  for (let i = 0; i < local.length; i += 3) if (local[i + 1] > maxY - 2e-4) boca.push(new THREE.Vector3(local[i], local[i + 1], local[i + 2]));
  const ultima = new THREE.Matrix4().set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  let k = 1;                                      // calibración con la tabla
  const L = {
    nodo, malla, contenido, tabla, uniforms: mat.uniforms, nivel: SIN_CORTE, total: 0, cap: 0, pico: new THREE.Vector3(),
    centro: new THREE.Vector3(), eje: new THREE.Vector3(0, 1, 0), radio: 0, calibracion: 1, bocaY: 0, inclinacion: 0, _v: -1,
    get volumen() { return contenido ? contenido.volumen : L._manual ?? 0; },
    set volumen(v) { if (contenido) throw new Error("con contenido, el volumen cambia con agregar/sacar"); L._manual = v; },
    // recalcula el mundo si se movió, el nivel si cambió el volumen, y la apariencia
    actualizar(forzar = false) {
      alDia(malla);
      const m = malla.matrixWorld, movido = forzar || !m.equals(ultima);
      if (movido) { ultima.copy(m); mundo(); }
      const v = L.volumen;
      if (movido || Math.abs(v - L._v) > 1e-6) { L._v = v; L.nivel = nivelPara(v); mat.uniforms.uNivel.value = L.nivel; }
      malla.visible = v > 0.005;
      if (contenido?.apariencia) pintar(mat.uniforms, contenido.apariencia());
      return L;
    },
    // mL que caben con la inclinación de ahora (hasta el punto más bajo de la boca) y lo que sobra
    capacidad: () => L.cap,
    exceso: () => Math.max(0, L.volumen - L.cap),
    alturaDe: (mL) => nivelPara(mL),
    pintar: (ap) => pintar(mat.uniforms, ap),
  };
  let minY = 0, maxW = 0, cx = 0, cz = 0;
  function mundo() {
    const e = malla.matrixWorld.elements;
    minY = Infinity; maxW = -Infinity; cx = 0; cz = 0;
    for (let i = 0; i < local.length; i += 3) {
      const x = local[i], y = local[i + 1], z = local[i + 2];
      const X = e[0] * x + e[4] * y + e[8] * z + e[12], Y = e[1] * x + e[5] * y + e[9] * z + e[13], Z = e[2] * x + e[6] * y + e[10] * z + e[14];
      w[i] = X; w[i + 1] = Y; w[i + 2] = Z; cx += X; cz += Z;
      if (Y < minY) minY = Y; if (Y > maxW) maxW = Y;
    }
    cx /= local.length / 3; cz /= local.length / 3;
    L.total = vol(maxW + 1);
    // boca en el mundo: centro, radio y el punto más bajo (por ahí sale)
    L.centro.set(0, 0, 0); let bajo = Infinity;
    const q = new THREE.Vector3();
    for (const b of boca) { q.copy(b).applyMatrix4(malla.matrixWorld); L.centro.add(q); if (q.y < bajo) { bajo = q.y; L.pico.copy(q); } }
    L.centro.divideScalar(boca.length || 1);
    L.radio = 0; for (const b of boca) { q.copy(b).applyMatrix4(malla.matrixWorld); L.radio = Math.max(L.radio, Math.hypot(q.x - L.centro.x, q.z - L.centro.z)); }
    L.bocaY = L.centro.y; L.fondoY = minY;
    const up = new THREE.Vector3(0, 1, 0).applyMatrix3(new THREE.Matrix3().setFromMatrix4(malla.matrixWorld)).normalize();
    L.inclinacion = Math.acos(Math.min(1, Math.max(-1, up.y)));
    L.cap = Math.min(L.total, vol(bajo));
    L.eje.set(0, 1, 0).applyMatrix3(new THREE.Matrix3().setFromMatrix4(malla.matrixWorld)).normalize();
  }
  function vol(h) { return Math.abs(volumenBajo(w, h, cx, cz)) * ML * k; }
  function nivelPara(mL) {
    if (!(mL > 0)) return -SIN_CORTE;
    if (mL >= L.total) return maxW + 1e-4;
    let lo = minY, hi = maxW;
    for (let i = 0; i < 32; i++) { const h = (lo + hi) / 2; if (vol(h) < mL) lo = h; else hi = h; }
    return (lo + hi) / 2;
  }
  L.actualizar(true);
  if (tabla?.length > 1 && L.inclinacion < 0.02) {
    if (!raiz) { const base = nodo.name.replace(/_liquido$/, ""); for (let p = nodo.parent; p && !raiz; p = p.parent) if (p.name === base) raiz = p; }
    raiz ||= nodo.parent;
    const [vRef, hRef] = tabla[Math.round((tabla.length - 1) * 0.6)];
    const y = raiz.localToWorld(new THREE.Vector3(0, hRef, 0)).y, g = vol(y);
    if (g > 0 && vRef > 0) { k = vRef / g; L.calibracion = k; L.actualizar(true); }
  }
  return L;
}

// ---------------------------------------------------------------- verter
const G = 9.81;
// lo que rebasa la boca de `origen` sale por el pico; si el chorro cae dentro de un destino, entra (se conserva todo);
// si no, es derrame. guia: { arriba, abajo } (Vector3 del agitador): si el pico está a menos de 1.5 cm de la varilla, el
// chorro baja pegado a ella y cae donde termina. Con dt = 0 no mueve nada: solo predice. Devuelve { salio (mL), destino (o null), derrame (mL), caudal (mL/s) }.
export function verter(origen, destinos, dt, { chorro = null, guia = null, piso = 0, caudalMax = 60 } = {}) {
  origen.actualizar();
  const ex = origen.exceso();
  if (!(ex > 0.01)) { chorro?.ocultar(); return { salio: 0, destino: null, derrame: 0, caudal: 0, fin: null }; }
  const caudal = Math.min(caudalMax, 15 + 4 * ex), q = dt > 0 ? Math.min(ex, caudal * dt) : 0;
  // sale hacia donde mira la boca (el eje del recipiente, en horizontal)
  const p0 = origen.pico.clone(), dir = new THREE.Vector3(origen.eje.x, 0, origen.eje.z);
  if (dir.lengthSq() < 1e-8) dir.set(p0.x - origen.centro.x, 0, p0.z - origen.centro.z);
  if (dir.lengthSq() < 1e-10) dir.set(1, 0, 0); dir.normalize();
  const v0 = 0.08 + 0.025 * Math.sqrt(caudal);
  const enXZ = (p, d) => Math.hypot(p.x - d.centro.x, p.z - d.centro.z) < d.radio * 0.92;
  let puntos = [], destino = null, fin;
  const pegado = guia && distSegmento(p0, guia.arriba, guia.abajo) < 0.015;
  if (pegado) {
    puntos = [p0, cercano(p0, guia.arriba, guia.abajo), guia.abajo.clone()];
    fin = guia.abajo.clone();
    destino = destinos.find((d) => { d.actualizar(); return enXZ(fin, d) && fin.y <= d.bocaY + 0.005; }) || null;
  } else {
    for (const d of destinos) {                    // el primero (el más alto) cuya boca atraviesa el chorro
      d.actualizar();
      if (d.bocaY >= p0.y) continue;
      const t = Math.sqrt((2 * (p0.y - d.bocaY)) / G), p = p0.clone().addScaledVector(dir, v0 * t).setY(d.bocaY);
      if (enXZ(p, d) && (!destino || d.bocaY > destino.bocaY)) { destino = d; fin = p; }
    }
    const yFin = destino ? Math.max(destino.volumen > 0.005 ? destino.nivel : destino.fondoY, piso) : piso;
    const tf = Math.sqrt((2 * Math.max(0, p0.y - yFin)) / G);
    for (let k = 0; k <= 10; k++) { const t = (tf * k) / 10; puntos.push(new THREE.Vector3(p0.x + dir.x * v0 * t, p0.y - 0.5 * G * t * t, p0.z + dir.z * v0 * t)); }
    fin = puntos[puntos.length - 1];
  }
  if (!(dt > 0)) return { salio: 0, destino, derrame: 0, caudal, fin };      // dt = 0: solo dice dónde caería
  const parte = origen.contenido ? origen.contenido.sacar(q) : null;
  if (!origen.contenido) origen.volumen = origen.volumen - q;
  if (destino) {
    if (destino.contenido && parte) destino.contenido.agregar(parte); else if (!destino.contenido) destino.volumen = destino.volumen + q;
    destino.actualizar();
  }
  origen.actualizar();
  chorro?.mostrar(puntos, 0.0007 + 0.00025 * Math.sqrt(caudal), origen.contenido?.apariencia?.());
  return { salio: q, destino, derrame: destino ? 0 : q, caudal, fin, parte };
}
function cercano(p, a, b) {
  const ab = b.clone().sub(a), t = Math.min(1, Math.max(0, p.clone().sub(a).dot(ab) / ab.lengthSq()));
  return a.clone().addScaledVector(ab, t);
}
const distSegmento = (p, a, b) => cercano(p, a, b).distanceTo(p);

// chorro: un tubo delgado por los puntos (se rehace solo cuando cambia de forma)
export function crearChorro(escena) {
  const mat = materialLiquido({ opacidad: 0.7 });
  const malla = new THREE.Mesh(new THREE.BufferGeometry(), mat.frente);
  malla.renderOrder = -1; malla.visible = false; malla.raycast = () => {}; malla.frustumCulled = false;
  escena.add(malla);
  let firma = "";
  return {
    malla,
    mostrar(puntos, radio, ap) {
      const f = puntos.map((p) => `${p.x.toFixed(4)},${p.y.toFixed(4)},${p.z.toFixed(4)}`).join("|") + radio.toFixed(5);
      if (f !== firma) {
        firma = f;
        malla.geometry.dispose();
        malla.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(puntos), Math.max(8, puntos.length * 2), radio, 6, false);
      }
      if (ap) pintar(mat.uniforms, { ...ap, opacidad: Math.max(0.6, ap.opacidad) });
      malla.visible = true;
    },
    ocultar() { malla.visible = false; },
  };
}

// ---------------------------------------------------------------- gotas
// nodo: la gota del modelo (`embudo_gota`, `gotero_gota`), quieta en la punta. Se repite: crece en la punta (crecer s),
// cae hasta `hasta` (y en las coordenadas de su padre) y desaparece; alLlegar() al tocar. ritmo(): segundos entre gotas
// (puede cambiar: el embudo gotea más rápido con más líquido; null = no gotea). Para una sola gota: soltar().
export function crearGota(nodo, { hasta, crecer = 0.35, ritmo = () => null, alLlegar } = /** @type {Record<string, any>} */ ({})) {
  const y0 = nodo.position.y, s0 = nodo.scale.clone();
  let fase = "espera", t = 0, v = 0, espera = 0, una = false;
  nodo.visible = false;
  const g = {
    get fase() { return fase; },
    soltar() { una = true; if (fase === "espera") { fase = "crece"; t = 0; } },
    paso(dt) {
      if (fase === "espera") {
        const r = ritmo();
        if (r == null && !una) { nodo.visible = false; return; }
        espera += dt;
        if (una || espera >= r) { espera = 0; fase = "crece"; t = 0; }
        else { nodo.visible = false; return; }
      }
      if (fase === "crece") {
        t += dt; const k = Math.min(1, t / crecer);
        nodo.visible = true; nodo.position.y = y0; nodo.scale.copy(s0).multiplyScalar(0.3 + 0.7 * k);
        if (k >= 1) { fase = "cae"; v = 0; }
        return;
      }
      if (fase === "cae") {
        v += G * dt; nodo.position.y -= v * dt * (1 / (nodo.parent?.getWorldScale(new THREE.Vector3()).y || 1));
        if (nodo.position.y <= hasta) { nodo.visible = false; nodo.position.y = y0; fase = "espera"; una = false; alLlegar?.(); }
      }
    },
  };
  return g;
}

// ---------------------------------------------------------------- color por contacto (tira de pH)
const VS_M = /* glsl */ `
varying vec3 vN; varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
const FS_M = /* glsl */ `
uniform vec3 uSeco, uMojado, uCentro, uSol; uniform float uRadio, uAtenuar;
varying vec3 vN; varying vec3 vW;
void main() {
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  float d = distance(vW, uCentro);
  float k = 1.0 - smoothstep(uRadio * 0.8, uRadio, d);          // el color avanza desde donde cayó la gota
  vec3 c = mix(uSeco, uMojado, k);
  float l = dot(n, uSol) * 0.5 + 0.5;
  c = mix(c * vec3(0.62, 0.64, 0.8), c, smoothstep(0.26, 0.31, l));
  float gris = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(c, mix(mix(c, vec3(gris), 0.7), vec3(0.42), 0.4), uAtenuar);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;
// material de la zona que cambia de color (el `ph_zona` de la tira): seco hasta que se moja
export function materialMancha(hexSeco = "E6BE4A") {
  const m = new THREE.ShaderMaterial({
    vertexShader: VS_M, fragmentShader: FS_M, side: THREE.DoubleSide,
    uniforms: { uSeco: { value: new THREE.Color("#" + hexSeco) }, uMojado: { value: new THREE.Color("#" + hexSeco) }, uCentro: { value: new THREE.Vector3() },
      uRadio: { value: 0 }, uSol: uSolVista, uAtenuar },
  });
  m.userData.tipo = "mancha"; m.userData.hex = hexSeco; m.userData.anim = null;
  return m;
}
// la gota cae en `punto` (mundo): el color `hex` avanza hasta `radio` m en `dur` s (1 a 2 s en la tira). pasoMancha cada cuadro.
export function mojar(mat, punto, hex, { radio = 0.012, dur = 1.5 } = {}) {
  const u = mat.uniforms;
  u.uMojado.value.set("#" + hex); u.uCentro.value.copy(punto); u.uRadio.value = 0;
  mat.userData.anim = { t: 0, dur, radio };
}
export function pasoMancha(mat, dt) {
  const a = mat.userData.anim;
  if (!a) return false;
  a.t += dt; const k = Math.min(1, a.t / a.dur);
  mat.uniforms.uRadio.value = a.radio * (1 - (1 - k) ** 2);
  if (k >= 1) mat.userData.anim = null;
  return true;
}
export function secarMancha(mat) { mat.uniforms.uRadio.value = 0; mat.userData.anim = null; }

// ---------------------------------------------------------------- sólidos
// sedimento, residuo, costra: fraccion 0 → oculto; «y» escala solo la altura (arena asentada), «uniforme» las tres
// (residuo en el papel: raíz cúbica ya aplicada por quien llama)
export function solidoVisible(nodo, fraccion, modo = "y") {
  const f = Math.max(0, fraccion);
  nodo.visible = f > 1e-3;
  nodo.userData.escala0 ||= nodo.scale.clone();
  const e = nodo.userData.escala0;
  if (modo === "uniforme") nodo.scale.copy(e).multiplyScalar(f);
  else nodo.scale.set(e.x, e.y * f, e.z);
}
// el sólido del fondo se dibuja después del líquido para que no lo tiña (sigue antes que el vidrio)
export function sedimentoAlFrente(malla) {
  malla.traverse((o) => { if (o.isMesh) { o.material.transparent = true; o.material.opacity = 1; o.renderOrder = -0.5; } });
}
