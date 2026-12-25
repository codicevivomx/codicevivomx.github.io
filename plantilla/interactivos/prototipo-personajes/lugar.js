// El lugar de los alumnos: el mismo laboratorio de las carteleras (pagina/cuarto.js), en medidas de alumno (mide 1 de alto; el piso es y = 0).
// Tres distancias: hojas y vidrio borrosos muy cerca, los alumnos, y el cuarto apenas borroso atrás. La luz cae en ellos: el cuarto se queda en sombra azul.
import * as THREE from "three";
import { crearCuarto, S, PISO, MESA } from "../../pagina/cuarto.js";
import { V, caja, palo, torno, bola } from "../../pagina/formas.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { ruido, suave } from "../../pagina/ritmo.js";

const MAPAS = ["frente", "luz", "sol", "cielo", "arboles", "patio"], ZO = 2.709;      // ZO deja la orilla de la mesa 0.62 atrás de los alumnos
/** De metros del cuarto a medidas de alumno. */
export const aqui = (x, y, z) => V(x / S, (y - PISO) / S, (z - ZO) / S);
export const ALTO_MESA = (MESA - PISO) / S, ORILLA = -0.62, SOL = V(-1.5, 1.75, 1.7).normalize();
export const PERCHERO = V(-1.80, 0, -0.42), GANCHO = 0.735, GANCHO_BAJO = 0.515, GANCHO_LENTES = V(-0.02, 0.745, 0.150), LENTES_BAJO = 0.565;      // junto a las batas de la pared, lejos de los demás

/** carga(nombre): la imagen horneada como textura · renderer: sin él (pruebas en node) no hay reflejos */
export async function crearLugar({ cargador, renderer = null, carga = (n) => new THREE.TextureLoader().loadAsync(new URL(`../../pagina/horneado/${n}.webp`, import.meta.url).href) }) {
  const grupo = new THREE.Group(), modelo = (n) => cargador.loadAsync(new URL(`../../pagina/modelos/${n}.glb`, import.meta.url).href);
  const [micro, balanza, matraz, probeta, ...T] = await Promise.all([...["microscopio", "balanza", "matraz", "probeta"].map(modelo), ...MAPAS.map(carga)]);
  const mapas = Object.fromEntries(T.map((t, i) => { t.flipY = false; if (MAPAS[i] !== "sol") t.colorSpace = THREE.SRGBColorSpace; return [MAPAS[i], t]; })), cuarto = crearCuarto({ tinta: { value: new THREE.Color("#0d0f1c") }, mapas });
  const caja0 = new THREE.Group(); caja0.scale.setScalar(1 / S); caja0.position.set(0, -PISO / S, -ZO / S); caja0.add(cuarto.grupo); grupo.add(caja0);
  // los muebles, con la misma luz y sin línea negra, como los alumnos; la pared y el piso siguen con su luz horneada, en sombra azul y un poco borrosos
  const mueble = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, color: "#c3d2ec" }), tono = new THREE.Color(0.50, 0.62, 0.86), a = (n) => n.toFixed(4), mete = (t, x, y) => { if (!t.includes(x)) throw new Error("cuarto.js cambió: falta " + x); return t.replaceAll(x, y); };
  caja0.traverse((o) => {
    if (!o.isMesh) return; const m = o.material;
    if (m.side === THREE.BackSide) { o.visible = false; return; }
    if (!m.vertexShader.includes("vM = m.xyz;")) { o.material = mueble; o.castShadow = o.receiveShadow = true; return; }
    m.vertexShader = mete(m.vertexShader, "vM = m.xyz;", `vM = m.xyz * ${a(S)} + vec3(0.0, ${a(PISO)}, ${a(ZO)});`); let f = m.fragmentShader.replaceAll("cameraPosition", `(cameraPosition * ${a(S)} + vec3(0.0, ${a(PISO)}, ${a(ZO)}))`);
    if (f.includes("texture2D(uFrente, u)")) f = f.replace("texture2D(uFrente, u)", "texture2D(uFrente, u, 1.3)"); if (f.includes("uPatio, capa")) f = mete(mete(f, "texture2D(uArboles, q)", "texture2D(uArboles, q, 1.2)"), "capa(p, c, 0.025))", "capa(p, c, 0.025), 1.2)");
    m.fragmentShader = f; m.uniforms.uTono.value = tono;
  });
  cuarto.prender([1, 1, 1, 1], 0); cuarto.zonas.estante.grupo.traverse((o) => { if (o.isMesh) o.castShadow = false; });

  // ---- la mesa, con instrumentos nuestros
  const pon = (g, x, z, e, giro, quita = []) => { const o = g.scene; for (const n of quita) o.getObjectByName(n)?.removeFromParent(); o.scale.setScalar(e); o.position.set(x, ALTO_MESA, z); o.rotation.y = giro; o.traverse((m) => { if (m.isMesh) { m.castShadow = !m.material.transparent; m.receiveShadow = true; } }); grupo.add(o); o.updateMatrixWorld(true); return o; };
  const M = pon(micro, -0.44, -0.98, 1.07, 0.5, ["micro_aceite", "micro_caja_laminillas", "micro_papel_seda", "micro_funda", "clavija"]); { const f = []; M.getObjectByName("micro_base")?.traverse((o) => { if (o.isMesh) { o.geometry.computeBoundingBox(); if (o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld).getSize(V()).length() > 0.45) f.push(o); } }); f.forEach((o) => o.removeFromParent()); }      // sin el cable
  pon(balanza, 0.30, -1.02, 0.8, -0.12, ["balanza_espatula", "balanza_frasco_sal", "balanza_vidrio_reloj"]); const F = pon(matraz, -0.12, -1.04, 1.35, 0); pon(probeta, 0.03, -1.12, 0.95, 0.3);
  const burbuja = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 12, 8), new THREE.MeshStandardMaterial({ color: "#d8f1ff", roughness: 0.1, transparent: true, opacity: 0.85 })); grupo.add(burbuja);

  // ---- el perchero, que se mueve cuando algo se cuelga o se descuelga
  const perchero = new THREE.Group(); perchero.position.copy(PERCHERO); grupo.add(perchero); { const c = "#8fa6c9", g = mergeGeometries([torno([[0, 0], [0.13, 0], [0.125, 0.014], [0.03, 0.026], [0, 0.028]], "#4d5f80", 0, 0, 0, 28), palo(V(0, 0.02, 0), V(0, 0.98, 0), 0.011, c, 14), bola(0, 0.99, 0, 0.02, "#3D7DE0", 16), ...[[0.07, 0, GANCHO], [0.018, 0.068, GANCHO], [-0.07, 0, GANCHO], [0.07, 0, GANCHO_BAJO], [0.018, 0.068, GANCHO_BAJO], [-0.07, 0, GANCHO_BAJO]].flatMap(([x, z, y]) => [palo(V(0, y + 0.03, 0), V(x, y, z), 0.007, c, 10), palo(V(x, y, z), V(x * 1.25, y + 0.028, z * 1.25), 0.007, c, 10), bola(x * 1.25, y + 0.032, z * 1.25, 0.011, "#3D7DE0", 12)]), ...[GANCHO_LENTES.y, LENTES_BAJO].flatMap((y) => { const { x, z } = GANCHO_LENTES; return [palo(V(0, y + 0.045, 0), V(x, y, z), 0.0062, c, 10), palo(V(x, y, z), V(x, y + 0.026, z + 0.016), 0.0062, c, 10), bola(x, y + 0.030, z + 0.018, 0.0100, "#3D7DE0", 12)]; }), ...[[0.05, 0.02], [-0.04, 0.05]].flatMap(([x, z]) => [palo(V(0, 0.90, 0), V(x, 0.885, z), 0.006, c, 10), bola(x, 0.887, z, 0.009, "#3D7DE0", 12)])]); const o = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.15 })); o.castShadow = o.receiveShadow = true; perchero.add(o); }
  const vaiven = { x: 0, z: 0, vx: 0, vz: 0 };

  // ---- luz: sol tibio de la izquierda, cielo frío de la derecha; las mismas de la comparación de texturas
  const sol = new THREE.DirectionalLight("#ffe6c6", 2.9), frio = new THREE.DirectionalLight("#8cc0ff", 2.4); sol.castShadow = true; sol.shadow.mapSize.setScalar(1024); sol.shadow.radius = 3.6; sol.shadow.bias = -0.0008; sol.shadow.normalBias = 0.012; grupo.add(sol, sol.target, frio, frio.target);
  const sombras = new THREE.Mesh(new THREE.PlaneGeometry(9, 5).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ color: "#0a1c3c", opacity: 0.42 })); sombras.position.set(0, 0.002, 0); sombras.receiveShadow = true; grupo.add(sombras);
  let entorno = null; if (renderer) {
    const cielo = new THREE.Scene(), panel = (c, k, x, y, z, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); return m; };
    cielo.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: "varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: "varying vec3 d; void main() { float t = normalize(d).y * .5 + .5; gl_FragColor = vec4(mix(vec3(.10, .14, .20), vec3(.50, .62, .80), smoothstep(.2, 1., t)), 1.0); }" })), panel("#fff0d8", 9, -8, 5, 7, 5, 6), panel("#a9d2ff", 5, 9, 4, 1, 3, 7), panel("#ffffff", 2.2, 0, 10, 2, 9, 5)); entorno = new THREE.PMREMGenerator(renderer).fromScene(cielo, 0.03).texture;
  }
  /** Las sombras se calculan solo alrededor de donde se está mirando. */
  function alumbra(c, r) { for (const [l, d] of [[sol, SOL], [frio, V(2.2, 1.5, -1.1).normalize()]]) { l.target.position.copy(c); l.position.copy(c).addScaledVector(d, 5); } Object.assign(sol.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 9 }); sol.shadow.camera.updateProjectionMatrix(); }
  alumbra(V(0, 0.4, 0), 1.7);

  // ---- los rayos y el polvo que flota en ellos
  const uT = { value: 0 }, aire = new THREE.Group(); grupo.add(aire);
  const rayo = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT }, vertexShader: "varying vec2 u; void main() { u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: `varying vec2 u; uniform float uT;
void main() { float x = u.x + 0.012 * sin(uT * 0.21 + u.y * 3.0), f = 0.0; for (int k = 0; k < 3; k++) { float c = 0.24 + 0.26 * float(k), d = (x - c) / 0.10; f += exp(-d * d) * (0.75 + 0.25 * sin(uT * 0.17 + float(k) * 2.1)); }
  gl_FragColor = vec4(vec3(1.0, 0.90, 0.74) * f * 0.085 * smoothstep(0.0, 0.35, u.y) * smoothstep(1.0, 0.75, u.y) * smoothstep(0.0, 0.12, u.x) * smoothstep(1.0, 0.88, u.x), 1.0); }` });
  for (const z of [-1.5, -0.95]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.6), rayo); m.position.set(-0.35, 0.95, z); m.rotation.z = -0.72; m.renderOrder = 60; aire.add(m); }
  const N = 90, g = new THREE.BufferGeometry(), azar = Float32Array.from({ length: N * 3 }, (_, i) => (Math.sin(i * 78.233 + 1.7) * 43758.5453) % 1 * 0.5 + 0.5); g.setAttribute("position", new THREE.BufferAttribute(azar, 3));
  const polvo = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT, uAlto: { value: 900 } }, vertexShader: `uniform float uT, uAlto; varying float b;
void main() { vec3 a = position, p = vec3(-1.7 + 3.2 * a.x + 0.05 * sin(uT * 0.31 + a.y * 40.0), fract(a.y - uT * 0.006 * (0.5 + a.z)) * 1.7, -1.4 + 2.0 * a.z + 0.04 * cos(uT * 0.27 + a.x * 30.0)); vec4 v = modelViewMatrix * vec4(p, 1.0);
  b = (0.45 + 0.55 * sin(uT * (0.6 + a.x) + a.z * 50.0)) * smoothstep(0.0, 0.25, fract(a.y - uT * 0.006 * (0.5 + a.z))); gl_Position = projectionMatrix * v; gl_PointSize = (0.0035 + 0.006 * a.x * a.z) * uAlto * projectionMatrix[1][1] / -v.z; }`, fragmentShader: "varying float b; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vec3(1.0, 0.93, 0.80) * 0.55 * b * smoothstep(1.0, 0.0, d), 1.0); }" })); polvo.frustumCulled = false; polvo.renderOrder = 61; aire.add(polvo);

  // ---- lo de muy cerca, fuera de foco: una planta y un matraz en las esquinas de abajo. Se recorre al revés que la cámara, como lo que está junto a uno
  const cerca = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { uT, uAire: { value: 1 }, uForma: { value: 0.46 }, uCorre: { value: 0 } }, vertexShader: "varying vec2 u; uniform float uForma; void main() { u = vec2(position.x * uForma, position.y * 0.5 + 0.5) ; gl_Position = vec4(position.x, -1.0 + 0.62 * (position.y * 0.5 + 0.5), 0.0, 1.0); u.y *= 0.31; }", fragmentShader: `varying vec2 u; uniform float uT, uAire, uForma, uCorre;
float hoja(vec2 p, float a, float l) { p = mat2(cos(a), -sin(a), sin(a), cos(a)) * p; float t = clamp(p.y / l, 0.0, 1.0); return abs(p.x) - 0.026 * sin(3.14159 * pow(t, 0.8)) + max(0.0, p.y - l) + max(0.0, -p.y); }
void main() { vec2 p = vec2(u.x + uCorre, u.y); float d = 1.0, m = 0.02 * sin(uT * 0.6); vec2 q = p - vec2(-uForma - 0.015, -0.035);
  d = min(d, hoja(q, -0.10 + m, 0.235)); d = min(d, hoja(q - vec2(0.02, 0.0), -0.48 + m * 1.3, 0.21)); d = min(d, hoja(q - vec2(0.03, -0.01), -0.92 + m * 0.8, 0.17)); d = min(d, hoja(q + vec2(0.02, 0.0), 0.22 + m, 0.20));
  float v = smoothstep(0.022, -0.014, d); vec3 c = mix(vec3(0.008, 0.075, 0.060), vec3(0.030, 0.20, 0.13), smoothstep(0.0, 0.2, u.y));
  vec2 r = p - vec2(uForma + 0.005, -0.02); float ancho = mix(0.115, 0.026, smoothstep(0.0, 0.135, r.y)), e = max(abs(r.x) - ancho, r.y - 0.20), w = smoothstep(0.020, -0.012, e), borde = smoothstep(0.028, 0.0, abs(e)), agua = w * smoothstep(0.072, 0.050, r.y); vec3 c2 = mix(vec3(0.16, 0.32, 0.50), vec3(0.02, 0.30, 0.62), agua) + borde * vec3(0.10, 0.16, 0.22); float o2 = w * (0.30 + 0.46 * agua) + borde * 0.22;
  float o = max(v * 0.92, o2); gl_FragColor = vec4(mix(c2, c, step(o2, v * 0.92)), o * uAire);
  #include <colorspace_fragment>
}` })); cerca.frustumCulled = false; cerca.renderOrder = 90; grupo.add(cerca);

  let t = 0, aireMeta = 1; const liquido = F.getObjectByName("matraz_liquido"), b0 = liquido ? new THREE.Box3().setFromObject(liquido) : new THREE.Box3(V(-0.14, ALTO_MESA, -1.06), V(-0.10, ALTO_MESA + 0.05, -1.02));
  return {
    grupo, cuarto, perchero, sol, entorno, alumbra, mapas,
    /** Le pegan al perchero: fuerza en x y en z. */
    empuja(x, z) { vaiven.vx += x; vaiven.vz += z; },
    /** cuánto se ve lo de muy cerca: 1 al elegir, 0 cuando estorba */
    cerca(k) { aireMeta = k; },
    paso(dt, camara) {
      t += dt; uT.value = t; cuarto.avanzar(dt, t); tono.setRGB(0.50, 0.62, 0.86); for (const k of ["x", "z"]) { vaiven["v" + k] += (-90 * vaiven[k] - 3.2 * vaiven["v" + k]) * dt; vaiven[k] += vaiven["v" + k] * dt; } perchero.rotation.set(vaiven.z, 0, -vaiven.x);
      const c = (t % 3.4) / 1.5; burbuja.visible = c < 1; if (c < 1) { const k = suave(c); burbuja.position.set((b0.min.x + b0.max.x) / 2 + 0.006 * Math.sin(c * 9), b0.min.y + 0.004 + (b0.max.y - b0.min.y - 0.008) * k, b0.max.z - 0.012); burbuja.scale.setScalar(0.6 + 0.6 * k); }
      const u = cerca.material.uniforms; u.uAire.value += (aireMeta - u.uAire.value) * (1 - Math.exp(-dt * 4)); cerca.visible = u.uAire.value > 0.01; u.uForma.value = camara.aspect || 1; u.uCorre.value = camara.position.x * 0.10 + 0.004 * ruido(t * 0.2, 3); polvo.material.uniforms.uAlto.value = (renderer?.domElement.height || 900) / 2;
    },
  };
}
