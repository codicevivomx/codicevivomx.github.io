// Render ilustrado (NPR) del taller, hecho en three.js para la demo: 3 tonos con sombra de color, metal pintado en
// bandas con brillo dibujado, luz de borde, contorno de color (casco invertido) y grabados planos. Los materiales del
// .glb traen extras {cv_tipo, cv_hex, cv_gris} (exportar-microscopio.py).
import * as THREE from "three";

// Grano pintado (prueba, 9 dic): con usarGrano() los materiales se compilan con GRANO y pintan, como las portadas de
// Blender (kit/npr.py, rampa_pintada): orilla de pincel en los cambios de tono, manchas suaves y grano de papel en lo
// mate (uPapel: crema 0.35, negro 0.6, hule 0.5; metal, coral y grabados 0). Sin usarGrano() el material es el de siempre.
// El ruido va en el espacio de la pieza (en metros): no «nada» cuando la pieza se mueve ni cuando gira la cámara.
// Color por vértice (10 dic): con JUNTO el color, la sombra y los ajustes de cada pieza no vienen del material sino de
// atributos del vértice, y así muchas piezas de materiales distintos se dibujan en una sola llamada (juntar(), abajo).
const VS = /* glsl */ `
varying vec3 vN; varying vec3 vV;
#ifdef GRANO
varying vec3 vP;
#endif
#ifdef JUNTO
attribute vec3 aColor; attribute vec4 aSombra; attribute vec4 aPar;
varying vec3 vColor; varying vec3 vSombra; varying vec4 vPar;
#endif
void main() {
  #ifdef JUNTO
  vColor = aColor; vSombra = aSombra.xyz; vPar = vec4(aPar.x * 2.0, aSombra.w, aPar.y, aPar.z);   // luz, metal, gris, papel
  #endif
  #ifdef GRANO
  vP = position * vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
  #endif
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
const FS = /* glsl */ `
#ifdef JUNTO
uniform vec3 uSol; uniform float uOpacidad, uAtenuar, uElegida;
varying vec3 vColor; varying vec3 vSombra; varying vec4 vPar;
#define uColor vColor
#define uSombra vSombra
#define uLuz vPar.x
#define uMetal vPar.y
#define uGris vPar.z
#define PAPEL (vPar.w * uPapel)
#define ATENUAR (uAtenuar * (1.0 - uElegida))
#else
uniform vec3 uColor, uSol, uSombra; uniform float uLuz, uMetal, uGris, uOpacidad, uAtenuar;
#define PAPEL uPapel
#define ATENUAR uAtenuar
#endif
varying vec3 vN; varying vec3 vV;
#ifdef GRANO
uniform float uPapel; varying vec3 vP;
float azar(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ruido(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(azar(i), azar(i + vec3(1, 0, 0)), f.x), mix(azar(i + vec3(0, 1, 0)), azar(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(azar(i + vec3(0, 0, 1)), azar(i + vec3(1, 0, 1)), f.x), mix(azar(i + vec3(0, 1, 1)), azar(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
#endif
void main() {
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(vV);
  float l = dot(n, uSol) * 0.5 + 0.5;
  #ifdef GRANO
  if (uMetal < 0.5) {               // orilla de pincel: la luz tiembla antes del escalón (dos tamaños de mancha)
    float tiembla = ruido(vP * 55.0) * 0.65 + ruido(vP * 140.0) * 0.35 - 0.5;
    l += tiembla * (0.06 + 0.16 * PAPEL);
  }
  #endif
  vec3 c;
  if (uMetal > 0.5) {               // metal pintado: casi sin medio tono, brillo blanco dibujado y banda oscura
    float g = uGris;
    vec3 s = vec3(g * 0.30, g * 0.32, g * 0.44), m = vec3(g, g, g * 1.04), h = min(vec3(1.0), vec3(g * 1.6, g * 1.6, g * 1.58));
    c = mix(mix(s, m, smoothstep(0.36, 0.40, l)), h, smoothstep(0.74, 0.78, l));
    float e = max(dot(reflect(-uSol, n), v), 0.0);
    float alto = smoothstep(0.955, 0.965, e), cerca = smoothstep(0.86, 0.875, e);
    c = mix(c, vec3(0.008, 0.008, 0.014), cerca * (1.0 - alto));
    c = mix(c, vec3(1.0), alto);
  } else {                          // toon: sombra de color (más azul), luz cálida
    vec3 s = uColor * uSombra;
    vec3 h = min(uColor * uLuz * vec3(1.03, 1.0, 0.93), vec3(1.0));
    #ifdef GRANO
    c = mix(mix(s, uColor, smoothstep(0.24, 0.33, l)), h, smoothstep(0.61, 0.70, l));     // escalón más suave: pincel, no regla
    #else
    c = mix(mix(s, uColor, smoothstep(0.26, 0.31, l)), h, smoothstep(0.63, 0.68, l));
    #endif
  }
  #ifdef GRANO
  if (PAPEL > 0.0) {               // papel: manchas grandes y suaves + grano fino (se apaga de lejos para que no chispee)
    float fino = clamp(1.6 - length(fwidth(vP)) * 1400.0, 0.0, 1.0);
    float manchas = ruido(vP * 18.0) * 0.6 + ruido(vP * 45.0) * 0.4 - 0.5;
    c *= 1.0 + ((manchas - 0.08) * 0.5 + (ruido(vP * 1400.0) - 0.5) * 0.2 * fino) * PAPEL;   // un poco hacia abajo: en lo claro la luz ya topa en blanco
  }
  #endif
  float rasante = 1.0 - max(dot(n, v), 0.0);                       // luz de borde del lado del sol
  c = mix(c, min(c * 1.25 + vec3(0.08, 0.05, 0.0), vec3(1.0)), smoothstep(0.62, 0.7, rasante) * smoothstep(0.55, 0.65, l) * 0.55);
  // atenuado (modo «Conocer»: todo menos la parte elegida): menos saturación y contraste, sin transparencia
  float gris = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(c, mix(mix(c, vec3(gris), 0.7), vec3(0.42), 0.4), ATENUAR);
  gl_FragColor = vec4(c, uOpacidad);
  #include <colorspace_fragment>
}`;
const VS_CONTORNO = /* glsl */ `
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`;
const FS_CONTORNO = /* glsl */ `
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;
// contorno de varias piezas en una llamada: color y grosor por vértice; las piezas más chicas que uMinRadio no se dibujan
// (calidad ligera, kit/calidad.js contornosChicos): sus vértices se mandan fuera de la pantalla
const VS_CONTORNO_J = /* glsl */ `
attribute vec3 aColor; attribute float aGrosor; attribute float aRadio;
uniform float uMinRadio;
varying vec3 vColor;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * aGrosor;
  gl_Position = aRadio < uMinRadio ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`;
const FS_CONTORNO_J = /* glsl */ `
varying vec3 vColor;
void main() { gl_FragColor = vec4(vColor, 1.0);
  #include <colorspace_fragment>
}`;

// llama y luz (kit v2): emisivas, aditivas, sin sombra; la llama ondula con uTiempo (la página lo avanza cada cuadro)
const VS_LUZ = /* glsl */ `
uniform float uTiempo, uOndula;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  vec3 p = position;
  float a = max(p.y, 0.0) * uOndula;                               // más arriba, más se mueve
  p.x += sin(uTiempo * 9.0 + p.y * 160.0) * a * 0.06;
  p.z += cos(uTiempo * 7.0 + p.y * 130.0) * a * 0.05;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vY = p.y;
  gl_Position = projectionMatrix * mv;
}`;
const FS_LUZ = /* glsl */ `
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`;
export const uTiempo = { value: 0 };
export const uSolVista = { value: new THREE.Vector3() };     // dirección del sol en espacio de vista (cada cuadro)
export const uAtenuar = { value: 0 };                         // 0: normal · 1: atenuado (compartido por todos los materiales)
const cache = new Map();
export const LED_ON = new THREE.Color("#fff3c4"), LED_OFF = new THREE.Color("#c9c2ae");
export const materiales = { led: null };

function oscuro(hex) {
  const c = new THREE.Color("#" + hex), h = {};
  c.getHSL(h, THREE.SRGBColorSpace);
  return new THREE.Color().setHSL(h.h, Math.min(1, h.s * 0.9 + 0.08), h.l * 0.24, THREE.SRGBColorSpace);
}

let GRANO = false;
export function usarGrano(si = true) { GRANO = !!si; }       // antes de crear los materiales (hoy solo el estereoscópico, con ?grano=1)
const PAPEL = { FFF4D6: 0.35, FFFAEE: 0.25, "2B2D33": 0.6, "4A4D55": 0.5, "1F2024": 0.5 };   // lo mate; lo demás, 0.2 (como material_toon sin ajuste sería 1: aquí va discreto)

export function materialNPR(m) {
  const x = m.userData || {};
  const tipo = x.cv_tipo || "toon", hex = x.cv_hex || "888888";
  if (cache.has(m.name)) return cache.get(m.name);
  let nuevo;
  if (tipo === "flama" || tipo === "luz") {
    nuevo = new THREE.ShaderMaterial({
      vertexShader: VS_LUZ, fragmentShader: FS_LUZ, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uColor: { value: new THREE.Color("#" + hex) }, uOpacidad: { value: x.cv_opacidad ?? (tipo === "flama" ? 0.8 : 0.9) },
        uTiempo, uOndula: { value: tipo === "flama" ? 1 : 0 } },
    });
  } else if (tipo === "plano" || tipo === "led") {
    nuevo = new THREE.MeshBasicMaterial({ color: "#" + hex });
    if (tipo === "led") { materiales.led = nuevo; nuevo.color.copy(LED_OFF); }
  } else {
    const negro = hex === "2B2D33", crema = hex === "FFF4D6";
    nuevo = new THREE.ShaderMaterial({
      vertexShader: VS, fragmentShader: FS,
      uniforms: {
        uColor: { value: new THREE.Color("#" + hex) }, uSol: uSolVista,
        uSombra: { value: new THREE.Vector3(...(tipo === "coral" ? [0.78, 0.78, 0.78] : crema ? [0.7, 0.66, 0.74] : negro ? [0.62, 0.64, 0.82] : [0.5, 0.53, 0.72])) },
        uLuz: { value: negro ? 1.45 : crema ? 1.0 : 1.12 }, uMetal: { value: tipo === "metal" ? 1 : 0 }, uGris: { value: x.cv_gris || 0 },
        // liquido: translúcido mientras la página no lo pase a crearLiquido (liquido.js, que lo recorta al nivel)
        uOpacidad: { value: tipo === "vidrio" ? 0.32 : tipo === "liquido" ? x.cv_opacidad ?? 0.55 : 1 }, uAtenuar,
        ...(GRANO ? { uPapel: { value: tipo === "toon" ? PAPEL[hex] ?? 0.2 : 0 } } : {}),
      },
      ...(GRANO ? { defines: { GRANO: 1 } } : {}),
      transparent: tipo === "vidrio" || tipo === "liquido", depthWrite: tipo !== "vidrio" && tipo !== "liquido", side: THREE.DoubleSide,
    });
  }
  if (tipo === "liquido") nuevo.userData.renderOrder = -1;
  nuevo.userData.tipo = tipo;
  nuevo.userData.hex = hex;
  cache.set(m.name, nuevo);
  return nuevo;
}

// casco invertido con el color oscuro de la pieza (solo lo tocable); no participa en el raycast
// material: opcional (p. ej. el realce coral de la guía, que comparte uniforms para pulsar)
export function contorno(malla, grosor, material = null) {
  const hull = new THREE.Mesh(malla.geometry, material || new THREE.ShaderMaterial({
    vertexShader: VS_CONTORNO, fragmentShader: FS_CONTORNO, side: THREE.BackSide,
    uniforms: { uGrosor: { value: grosor }, uColor: { value: oscuro(malla.material.userData.hex) } },
  }));
  hull.raycast = () => {};
  if (!material) hull.userData.cvContorno = true;      // kit/calidad.js: en calidad ligera las piezas chicas van sin contorno (los realces no)
  malla.add(hull);
  return hull;
}

// ---------------------------------------------------------------- juntar mallas (10 dic, pedido de C)
// Cada malla es una llamada de dibujo, y otra su contorno: un instrumento de 60 mallas pasa de 100 llamadas. juntar() funde
// en UNA malla las piezas opacas (toon, metal, coral) de cada cuerpo rígido, con el color de cada una en sus vértices, y
// en otra sus contornos; los grabados planos, en una tercera. Las mallas originales se quedan en su lugar con un material
// que no se dibuja: siguen sirviendo para tocar (raycast), para medir cajas y para colgarles el realce de la guía y de
// «Conocer» (kit/resaltado.js prende uElegida en la junta de la parte elegida para que no se atenúe).
//   juntar(raiz, { cuerpoDe, sinJuntar }) → { antes, despues, ms } (llamadas que ahorra: antes − despues; ms: lo que tardó)
//     cuerpoDe(malla) → el nodo que se mueve como una sola cosa y contiene a la malla (p. ej. la perilla, el revólver);
//                       si regresa null va con lo que no se mueve (raiz). Nada entre la malla y su cuerpo puede moverse.
//     sinJuntar(malla) → true para dejarla como está: piezas cuyo material cambia en vivo (color, opacidad) o que se
//                       ocultan solas. Vidrio, líquido, llama, luz y LED nunca se juntan; tampoco lo marcado «_detalle».
// Se llama UNA vez, con el modelo ya armado (materialNPR y contorno() puestos) y antes de contornosChicos().
const CLASE_TOON = new Set(["toon", "metal", "coral"]);
const ocultos = new Map();
function materialOculto(m) {                            // no se dibuja; conserva cara y userData (tipo, hex) para raycast y realces
  let o = ocultos.get(m);
  if (!o) { o = new THREE.MeshBasicMaterial({ visible: false, side: m.side }); o.name = m.name; o.userData = m.userData; ocultos.set(m, o); }
  return o;
}
export function juntar(raiz, { cuerpoDe = () => null, sinJuntar = () => false } = /** @type {Record<string, any>} */ ({})) {
  raiz.updateMatrixWorld(true);
  const grupos = new Map();
  raiz.traverse((o) => {
    if (!o.isMesh || o.isSkinnedMesh || o.userData.cvContorno || o.userData.cvJunta || o.morphTargetInfluences?.length) return;
    const g = o.geometry, m = o.material, tipo = m?.userData?.tipo;
    if (!g?.attributes?.position || !g.attributes.normal || Array.isArray(m)) return;
    const clase = CLASE_TOON.has(tipo) && m.isShaderMaterial && m.uniforms.uOpacidad?.value === 1 && !m.transparent ? "toon"
      : tipo === "plano" && m.isMeshBasicMaterial && !m.map && !m.transparent ? "plano" : null;
    if (!clase || sinJuntar(o)) return;
    const cuerpo = cuerpoDe(o) || raiz;
    for (let p = o; p && p !== cuerpo; p = p.parent) if (!p.visible || p.userData?.cv_detalle || /_detalle/.test(p.name)) return;
    let G = grupos.get(cuerpo); if (!G) grupos.set(cuerpo, G = { toon: [], plano: [] });
    G[clase].push(o);
  });
  const inv = new THREE.Matrix4(), mat = new THREE.Matrix4(), nm = new THREE.Matrix3(), v = new THREE.Vector3(), esc = new THREE.Vector3();
  // geometría fundida en el espacio del cuerpo; tramos: [{ o, a (primer vértice), n }]
  const fundir = (cuerpo, mallas) => {
    let nv = 0, ni = 0;
    for (const o of mallas) { const g = o.geometry; nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
    const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni), tramos = [];
    inv.copy(cuerpo.matrixWorld).invert();
    let a = 0, b = 0;
    for (const o of mallas) {
      const g = o.geometry, P = g.attributes.position, Nn = g.attributes.normal, n = P.count, I = g.index, k = I ? I.count : n;
      mat.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(mat);
      const volteada = mat.determinant() < 0;
      for (let i = 0; i < n; i++) {
        v.fromBufferAttribute(P, i).applyMatrix4(mat); pos[(a + i) * 3] = v.x; pos[(a + i) * 3 + 1] = v.y; pos[(a + i) * 3 + 2] = v.z;
        v.fromBufferAttribute(Nn, i).applyMatrix3(nm).normalize(); nor[(a + i) * 3] = v.x; nor[(a + i) * 3 + 1] = v.y; nor[(a + i) * 3 + 2] = v.z;
      }
      for (let i = 0; i + 2 < k; i += 3) {
        const x = I ? I.getX(i) : i, y = I ? I.getX(i + 1) : i + 1, z = I ? I.getX(i + 2) : i + 2;
        idx[b + i] = a + x; idx[b + i + 1] = a + (volteada ? z : y); idx[b + i + 2] = a + (volteada ? y : z);
      }
      tramos.push({ o, a, n }); a += n; b += k;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    geo.computeBoundingSphere(); geo.computeBoundingBox();
    return { geo, tramos, nv };
  };
  const nueva = (cuerpo, geo, material, nombre) => {
    const j = new THREE.Mesh(geo, material); j.name = nombre; j.userData.cvJunta = true; j.raycast = () => {}; cuerpo.add(j); return j;
  };
  let antes = 0, despues = 0;
  const t0 = performance.now();
  for (const [cuerpo, G] of grupos) {
    // --- contornos (antes de cambiar materiales: su color sale del material de la pieza)
    const cascos = G.toon.map((o) => [o, o.children.find((h) => h.userData.cvContorno)]).filter(([, h]) => h);
    // lo normal es que todas las piezas del cuerpo lleven contorno: entonces la geometría se funde una sola vez y las
    // dos juntas (piezas y contornos) comparten posiciones, normales e índices
    const comun = G.toon.length > 1 && cascos.length === G.toon.length ? fundir(cuerpo, G.toon) : null;
    if (cascos.length > 1) {
      const F = comun || fundir(cuerpo, cascos.map(([o]) => o)), { tramos, nv } = F;
      let geo = F.geo;
      if (comun) {
        geo = new THREE.BufferGeometry();
        geo.setAttribute("position", comun.geo.attributes.position); geo.setAttribute("normal", comun.geo.attributes.normal); geo.setIndex(comun.geo.index);
        geo.boundingSphere = comun.geo.boundingSphere.clone(); geo.boundingBox = comun.geo.boundingBox.clone();
      }
      const col = new Float32Array(nv * 3), gro = new Float32Array(nv), rad = new Float32Array(nv);
      tramos.forEach(({ o, a, n }, t) => {
        const h = cascos[t][1], c = h.material.uniforms.uColor.value, gr = h.material.uniforms.uGrosor.value;
        if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
        o.getWorldScale(esc);
        const r = o.geometry.boundingSphere.radius * Math.max(esc.x, esc.y, esc.z);      // misma cuenta que contornosChicos
        for (let i = a; i < a + n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; gro[i] = gr; rad[i] = r; }
        o.remove(h); h.material.dispose();
      });
      geo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
      geo.setAttribute("aGrosor", new THREE.BufferAttribute(gro, 1));
      geo.setAttribute("aRadio", new THREE.BufferAttribute(rad, 1));
      const j = nueva(cuerpo, geo, new THREE.ShaderMaterial({ vertexShader: VS_CONTORNO_J, fragmentShader: FS_CONTORNO_J, side: THREE.BackSide, uniforms: { uMinRadio: { value: 0 } } }), "cv_junta_contorno");
      j.userData.cvContornoJunto = true;
      antes += cascos.length; despues += 1;
    }
    // --- piezas opacas
    if (G.toon.length > 1) {
      const { geo, tramos, nv } = comun || fundir(cuerpo, G.toon);
      const col = new Float32Array(nv * 3), som = new Uint8Array(nv * 4), par = new Uint8Array(nv * 4), b8 = (x) => Math.max(0, Math.min(255, Math.round(x * 255)));
      for (const { o, a, n } of tramos) {
        const u = o.material.uniforms, c = u.uColor.value, s = u.uSombra.value;
        const S = [b8(s.x), b8(s.y), b8(s.z), u.uMetal.value > 0.5 ? 255 : 0], Q = [b8(u.uLuz.value / 2), b8(u.uGris.value), b8(u.uPapel?.value ?? 0), 0];
        for (let i = a; i < a + n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; som.set(S, i * 4); par.set(Q, i * 4); }
      }
      geo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
      geo.setAttribute("aSombra", new THREE.BufferAttribute(som, 4, true));
      geo.setAttribute("aPar", new THREE.BufferAttribute(par, 4, true));
      nueva(cuerpo, geo, new THREE.ShaderMaterial({
        vertexShader: VS, fragmentShader: FS, side: THREE.DoubleSide, defines: { JUNTO: 1, ...(GRANO ? { GRANO: 1 } : {}) },
        uniforms: { uSol: uSolVista, uOpacidad: { value: 1 }, uAtenuar, uElegida: { value: 0 }, ...(GRANO ? { uPapel: { value: 1 } } : {}) },
      }), "cv_junta");
      for (const o of G.toon) o.material = materialOculto(o.material);
      antes += G.toon.length; despues += 1;
    }
    // --- grabados planos
    if (G.plano.length > 1) {
      const { geo, tramos, nv } = fundir(cuerpo, G.plano);
      const col = new Float32Array(nv * 3);
      for (const { o, a, n } of tramos) { const c = o.material.color; for (let i = a; i < a + n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; } }
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      nueva(cuerpo, geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: G.plano[0].material.side }), "cv_junta_plano");
      for (const o of G.plano) o.material = materialOculto(o.material);
      antes += G.plano.length; despues += 1;
    }
  }
  for (let p = raiz; p; p = p.parent) if (p.userData) delete p.userData.cvDetalles;      // kit/calidad.js detalleLejano: que rehaga su lista
  return { antes, despues, ms: Math.round(performance.now() - t0) };
}

export function materialRealce(color = "#a8323e") {   // contorno grueso de color para resaltar un control
  return new THREE.ShaderMaterial({
    vertexShader: VS_CONTORNO, fragmentShader: FS_CONTORNO, side: THREE.BackSide, depthWrite: false,
    uniforms: { uGrosor: { value: 0.0018 }, uColor: { value: new THREE.Color(color) } },
  });
}

export function halo() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, "rgba(255,255,255,1)");
  r.addColorStop(0.35, "rgba(255,240,190,.55)");
  r.addColorStop(1, "rgba(255,240,190,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
