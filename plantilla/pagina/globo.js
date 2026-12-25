// Globo: viste un modelo con la pintura de Tlahcuilo (kit/npr.js) y le da a cada pieza la capacidad de inflarse.
// La malla no solo crece: cada vértice viaja de una bola a su lugar real, y al pasarse de aire engorda por sus normales.
import * as THREE from "three";
import { materialNPR, contornoTinta, juntar, uSolVista } from "../interactivos/kit/npr.js";
import { pose } from "./ritmo.js";

const INFLA = /* glsl */ `
uniform float uBola, uInflado, uRadio; uniform vec3 uCentroGlobo, uMitad; uniform mat4 uAPieza, uDePieza;
void inflar(inout vec3 p, inout vec3 n) {
  vec3 q = (uAPieza * vec4(p, 1.0)).xyz - uCentroGlobo, m = normalize(mat3(uAPieza) * n);
  vec3 k = q / uMitad; float l = max(length(k), 1e-6); vec3 d = k / l;
  q = mix(q, d * uRadio * (0.8 + 0.2 * min(l, 1.0)), uBola);             // lo de afuera queda afuera también en la bola
  m = normalize(mix(m, d, uBola * 0.98));
  q += m * uInflado;
  p = (uDePieza * vec4(q + uCentroGlobo, 1.0)).xyz; n = normalize(mat3(uDePieza) * m);
}
`;
// cambia un renglón del sombreador del kit; si el kit cambió y ya no está, avisa en vez de dibujar mal
function cambiar(texto, de, a) {
  if (!texto.includes(de)) throw new Error(`globo: kit/npr.js cambió y ya no trae «${de}»`);
  return texto.replace(de, a);
}
/** corte: { value: Vector4 } plano del mundo; lo que queda de su lado negativo no se dibuja. Solo para lo que asoma de una manta. */
function inflable(m, u, corte) {
  const n = m.clone(), recorta = (f) => "varying float vCorte;\n" + cambiar(f, "void main() {", "void main() { if (vCorte < 0.0) discard;"), mide = (p) => ` vCorte = dot(uCorte, modelMatrix * vec4(${p}, 1.0));`;
  n.userData = m.userData; if (corte) { n.corte = corte; u = { ...u, uCorte: corte }; } const DECLARA = INFLA + (corte ? "uniform vec4 uCorte; varying float vCorte;\n" : "");
  if (n.isShaderMaterial) {
    n.uniforms = { ...m.uniforms, ...u };                 // los compartidos (sol, tinta, tiempo) siguen compartidos
    if (n.vertexShader.includes("objectNormal")) {
      n.vertexShader = DECLARA + cambiar(n.vertexShader, "vec4 mv =", `inflar(transformed, objectNormal);${corte ? mide("transformed") : ""}\n  vec4 mv =`);
    } else {
      let v = cambiar(n.vertexShader, "vec4 mv = modelViewMatrix * vec4(position, 1.0);", `vec3 pg = position, ng = normal; inflar(pg, ng);${corte ? mide("pg") : ""}\n  vec4 mv = modelViewMatrix * vec4(pg, 1.0);`);
      v = cambiar(v, "normalMatrix * normal)", "normalMatrix * ng)");
      n.vertexShader = DECLARA + v;
    }
    if (corte) n.fragmentShader = recorta(n.fragmentShader);
  } else {
    n.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = DECLARA + cambiar(s.vertexShader, "#include <begin_vertex>", `vec3 transformed = position, ng = normal; inflar(transformed, ng);${corte ? mide("transformed") : ""}`); if (corte) s.fragmentShader = recorta(s.fragmentShader);
    };
    n.customProgramCacheKey = () => (corte ? "globo-corte" : "globo");
  }
  return n;
}

// superficie de una malla: el color del estallido es el que más se ve en la pieza
function area(m) {
  const p = m.geometry.attributes.position, i = m.geometry.index, s = m.getWorldScale(new THREE.Vector3()).x, [a, b, c] = [0, 1, 2].map(() => new THREE.Vector3()); let t = 0;
  for (let k = 0; k < i.count; k += 3) { a.fromBufferAttribute(p, i.getX(k)); b.fromBufferAttribute(p, i.getX(k + 1)).sub(a); c.fromBufferAttribute(p, i.getX(k + 2)).sub(a); t += b.cross(c).length(); }
  return t * s * s;
}

/** Prepara un modelo. piezas: [{ n: nodo, masa, t, de: [x, y, z] metros, ancla: [x, y, z] de -1 a 1 en su caja }]. */
export function prepararModelo(raiz, piezas, perfil, { grosor = 0.0011, sueltos = [], asoman = [], corte } = {}) {
  const porNodo = new Map();
  for (const p of piezas) {
    const o = raiz.getObjectByName(p.n);
    if (!o) throw new Error(`globo: el modelo no trae la pieza «${p.n}»`);
    porNodo.set(o, { ...p, o, mallas: [] });
  }
  const libres = new Set(sueltos.map((n) => raiz.getObjectByName(n)));     // las flamas y el agua llevan su propio movimiento
  const cuerpo = (o) => { for (; o; o = o.parent) if (porNodo.has(o) || libres.has(o)) return o; return null; };
  const mallas = []; raiz.traverse((o) => o.isMesh && mallas.push(o));
  const colores = new Map();
  for (const m of mallas) {
    const c = cuerpo(m); if (!c) continue;
    m.material = materialNPR(m.material, perfil);
    const { tipo, hex } = m.material.userData;
    if (["toon", "metal", "coral"].includes(tipo) && !m.material.transparent) {
      contornoTinta(m, grosor, perfil);
      const k = colores.get(c) || {}; k[hex] = (k[hex] || 0) + area(m); colores.set(c, k);
    }
  }
  juntar(raiz, { cuerpoDe: cuerpo });
  raiz.updateMatrixWorld(true);
  const inv = new THREE.Matrix4(), caja = new THREE.Box3(), v = new THREE.Vector3();
  for (const [o, P] of porNodo) {
    inv.copy(o.matrixWorld).invert(); caja.makeEmpty();
    o.traverse((m) => {
      if (!m.isMesh || cuerpo(m) !== o || m.material.visible === false) return;
      const M = new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld);
      P.mallas.push([m, M]);
      m.geometry.computeBoundingBox();
      caja.union(m.geometry.boundingBox.clone().applyMatrix4(M));
    });
    const c = caja.getCenter(new THREE.Vector3()), s = caja.getSize(new THREE.Vector3()).multiplyScalar(0.5);
    const radio = Math.cbrt(Math.max(s.x, 0.006) * Math.max(s.y, 0.006) * Math.max(s.z, 0.006)) * 1.12;
    P.u = { uBola: { value: 0 }, uInflado: { value: 0 }, uRadio: { value: radio * 1.3 }, uMitad: { value: s.clone().clampScalar(0.004, 9) }, uCentroGlobo: { value: c } };
    P.radio = radio; P.centro = c; P.mitad = s;
    P.ancla = v.fromArray(P.ancla || [0, -1, 0]).clone().multiply(s).add(c);
    P.de = new THREE.Vector3(...(P.de || [0, 0.03, 0]));
    P.pos = o.position.clone(); P.giro = o.quaternion.clone(); P.esc = o.scale.clone();
    P.extra = { giro: new THREE.Quaternion(), pos: new THREE.Vector3() };           // lo que le suma la vida en reposo
    const cs = colores.get(o); P.color = cs ? Object.entries(cs).sort((a, b) => b[1] - a[1])[0][0] : "C9CDD6";
    const hechos = new Map();
    for (const [m, M] of P.mallas) {
      if (["flama", "luz"].includes(m.material.userData.tipo)) continue;
      const clave = m.material.uuid + M.elements.join();
      if (!hechos.has(clave)) hechos.set(clave, inflable(m.material, { ...P.u, uAPieza: { value: M }, uDePieza: { value: M.clone().invert() } }, asoman.includes(P.n) ? corte : null));
      m.material = hechos.get(clave);
      m.frustumCulled = false;
    }
  }
  return [...porNodo.values()];
}

const s3 = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Quaternion(), EJE = new THREE.Vector3(0, 0, 1);
/** Pone la pieza P en su pose t segundos después de que asoma; aire: de más, por un toque. Mientras es globo no se dibuja: lo dibuja crearGlobos. */
export function posar(P, t, aire = 0) {
  const p = pose(t, P.masa);
  if (P.callada && p.globo) p.visible = false;                             // las piezas de apoyo salen sin globo: un protagonista a la vez
  P.o.visible = p.visible && !p.globo; P.escala = p.visible ? p.escala : 0; P.p = p;
  if (!p.visible) return p;
  const e = p.escala * (1 + aire), y = e * (1 + p.estira), xz = e * (1 - p.estira * 0.5);
  s3.set(xz, y, xz);
  q.setFromAxisAngle(EJE, p.giro * (P.vuelta ?? 0.35)).premultiply(P.giro).multiply(P.extra.giro);
  // el punto de unión se queda quieto: la pieza crece desde donde se une a la otra
  a.copy(P.ancla).applyQuaternion(P.giro); b.copy(P.ancla).multiply(s3).applyQuaternion(q);
  P.o.position.copy(P.pos).add(a).sub(b).addScaledVector(P.de, p.lejos).add(P.extra.pos);
  P.o.position.y += Math.max(0, p.inflado * 0.16) * P.radio;              // al pasarse de aire no se mete en lo que tiene abajo
  P.o.quaternion.copy(q); P.o.scale.copy(P.esc).multiply(s3);
  P.u.uBola.value = p.bola;
  P.u.uInflado.value = (p.inflado * 0.16 + aire * 0.5) * P.radio;
  return p;
}

// ---------------------------------------------------------------- el globo
// Antes de estallar cada pieza es un globo de hule de su color, con su nudo. Uno por pieza que esté esperando.
const VS_GLOBO = /* glsl */ `varying vec3 vN, vV; varying vec3 vC; uniform float uGrosor;
void main() { vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * mat3(instanceMatrix) * normal); vV = normalize(-mv.xyz); vC = instanceColor; mv.xyz += vN * uGrosor; gl_Position = projectionMatrix * mv; }`;
const FS_GLOBO = /* glsl */ `varying vec3 vN, vV, vC; uniform vec3 uSol, uTinta; uniform float uGrosor;
void main() {
  if (uGrosor > 0.0) { gl_FragColor = vec4(uTinta, 1.0); return; }
  vec3 n = normalize(vN), v = normalize(vV); float l = dot(n, uSol) * 0.5 + 0.5, e = max(dot(reflect(-uSol, n), v), 0.0);
  vec3 c = mix(mix(vC * vec3(0.5, 0.52, 0.68), vC, smoothstep(0.26, 0.36, l)), min(vC * 1.18 + 0.03, vec3(1.0)), smoothstep(0.62, 0.72, l));
  c = mix(c, vC * 1.1 + 0.12, smoothstep(0.55, 0.8, 1.0 - dot(n, v)) * 0.5);        // el hule deja pasar luz en la orilla
  c = mix(c, vec3(1.0), smoothstep(0.93, 0.95, e) * 0.92);                          // brillo dibujado
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;
export function crearGlobos(escena, tinta, max = 6) {
  // perfil de gota con nudo: redondo arriba, se afila abajo
  const f = []; for (let i = 0; i <= 22; i++) { const a = -Math.PI / 2 + (i / 22) * Math.PI, c = Math.cos(a), s = Math.sin(a); f.push(new THREE.Vector2(c * (1 + 0.1 * s), s * (s < 0 ? 1.12 : 1))); }
  const nudo = [[0, -1.32], [0.17, -1.3], [0.14, -1.22], [0.05, -1.15]].map(([x, y]) => new THREE.Vector2(x, y));
  const g = new THREE.LatheGeometry([...nudo, ...f.slice(1)], 28);
  const mat = (grosor, side) => new THREE.ShaderMaterial({ vertexShader: VS_GLOBO, fragmentShader: FS_GLOBO, side, uniforms: { uSol: uSolVista, uTinta: { value: new THREE.Color(tinta) }, uGrosor: { value: grosor } } });
  const M = [mat(0, THREE.FrontSide), mat(0.0014, THREE.BackSide)].map((m) => { const o = new THREE.InstancedMesh(g, m, max); o.frustumCulled = false; o.setColorAt(0, new THREE.Color()); escena.add(o); return o; });
  const O = new THREE.Object3D(), color = new THREE.Color(); let n = 0;
  return {
    empezar() { n = 0; },
    poner(centro, radio, p, hex) {
      if (n >= max) return;
      const e = radio * p.escala * 2; O.position.copy(centro); O.rotation.z = p.giro; O.scale.set(e * (1 - p.estira * 0.5), e * (1 + p.estira), e * (1 - p.estira * 0.5)); O.updateMatrix();
      tenir(color, hex); for (const o of M) { o.setMatrixAt(n, O.matrix); o.setColorAt(n, color); } n++;
    },
    listo() { for (const o of M) { o.count = n; o.visible = n > 0; if (n) { o.instanceMatrix.needsUpdate = true; o.instanceColor.needsUpdate = true; } } },
  };
}
const hsl = {};
function tenir(color, hex) { color.set("#" + hex).getHSL(hsl); if (hsl.l < 0.12) color.setHSL(0.62, 0.16, 0.16); if (hsl.l > 0.72) color.setHSL(hsl.h, hsl.s, 0.72); return color; }     // el hule negro no se vería sobre el fondo; en el casi blanco no se vería el brillo

// ---------------------------------------------------------------- el estallido
// Tiras de hule del color de la pieza. Chico y corto: acompaña al inflado, no compite con él.
const TIRAS = 6, MAX = 6, VIDA = 0.36;
export function crearEstallidos(escena) {
  const g = new THREE.PlaneGeometry(1, 0.34, 6, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setY(i, p.getY(i) * (1 - 2.6 * x * x)); p.setZ(i, x * x * 1.1); }     // tira curva y afilada
  const tiras = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), TIRAS * MAX);
  tiras.frustumCulled = false; tiras.setColorAt(0, new THREE.Color()); tiras.renderOrder = 5;
  escena.add(tiras);
  const vivos = Array.from({ length: MAX }, () => null), O = new THREE.Object3D(), color = new THREE.Color();
  let sig = 0;
  return {
    tronar(centro, radio, hex, t) {
      tenir(color, hex);
      const i = sig++ % MAX; vivos[i] = { c: centro.clone(), r: radio, t, n: sig };
      for (let k = 0; k < TIRAS; k++) tiras.setColorAt(i * TIRAS + k, color);
      tiras.instanceColor.needsUpdate = true;
    },
    cuadro(t, camara) {
      let hay = false;
      vivos.forEach((e, i) => {
        const s = e ? t - e.t : 9, vivo = s >= 0 && s < VIDA;
        hay ||= vivo;
        for (let k = 0; k < TIRAS; k++) {
          if (vivo) {
            const z = e.n * 13 + k, f = (x) => { const y = Math.sin(z * x) * 43758.5; return y - Math.floor(y); };
            const ang = (k + f(1.7) * 1.5) / TIRAS * Math.PI * 2, vel = e.r * (5 + 16 * f(2.3) ** 2), d = e.r * 0.8 + vel * (1 - Math.exp(-s * 9)) / 9;
            O.position.set(Math.cos(ang) * d * (0.75 + 0.5 * f(6.1)), Math.sin(ang) * d - 1.6 * s * s, e.r * 0.4).applyQuaternion(camara.quaternion).add(e.c);
            O.quaternion.copy(camara.quaternion); O.rotateZ(ang + Math.PI / 2 + (f(7.7) - 0.5) + s * (f(3.1) - 0.5) * 26);     // acostadas sobre la piel del globo: radiales parecían una flor
            O.rotateX(s * 14 * f(4.7));
            O.scale.setScalar(e.r * (0.4 + 0.85 * f(5.3) ** 2) * (1 - (s / VIDA) ** 2));
          } else O.scale.setScalar(0);
          O.updateMatrix(); tiras.setMatrixAt(i * TIRAS + k, O.matrix);
        }
      });
      tiras.visible = hay; if (hay) tiras.instanceMatrix.needsUpdate = true;
    },
  };
}
