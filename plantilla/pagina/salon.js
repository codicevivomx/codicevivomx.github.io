// El salón: lo que aparece cuando la cámara retrocede. Se baja aparte (import() en pagina.js) y no existe hasta que hace falta.
// Medidas en el mundo del inicio; dentro de cada alumno, en su propio espacio (mide 1 de alto).
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { uSolVista, materialNPR, contornoTinta, juntar } from "../interactivos/kit/npr.js";
import { crearAlumno } from "./alumno.js";
import { crearActor, actoMicroscopio, actoMatraz, actoBalanza, actoCuaderno } from "./actuacion.js";
import { PERSONAS } from "./personas.js";
import { suave, limitar, ruido, azar } from "./ritmo.js";

const PISO = -1.75, S = 1.45, MESA = PISO + 0.335 * S, V = (...a) => new THREE.Vector3(...a);
export const REPISA = -0.3;                                                          // la altura del estante: ahí terminan las columnas del inicio
export const ENCUADRE = { x: 0.03, y: -0.6, ancho: 3.2, alto: 2.95, el: 0.2 };
//                 quién, dónde está parado y hacia dónde ve
const LUGARES = { chongo: { x: -1.0, z: 1.2, giro: 1.12, semilla: 2 }, trenza: { x: -0.36, z: 0.5, giro: 0.18, semilla: 5 }, rizos: { x: 0.36, z: 0.5, giro: -0.12, semilla: 9 }, corto: { x: 1.03, z: 1.24, giro: -1.08, semilla: 14 } };

// ---------------------------------------------------------------- pintura de lo que no es instrumento: tres tonos y tinta, un color por vértice
const VS = /* glsl */ `attribute vec3 color; uniform float uGrosor; varying vec3 vN, vV, vC;
void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vC = color; mv.xyz += vN * uGrosor; gl_Position = projectionMatrix * mv; }`;
const FS = /* glsl */ `varying vec3 vN, vV, vC; uniform vec3 uSol, uLuz, uTinta; uniform float uGrosor;
void main() {
  if (uGrosor > 0.0) { gl_FragColor = vec4(uTinta, 1.0); return; }
  vec3 n = normalize(vN); float l = dot(n, uSol) * 0.5 + 0.5, r = 1.0 - max(dot(n, normalize(vV)), 0.0);
  vec3 c = mix(vC * vec3(0.56, 0.6, 0.76), vC, smoothstep(0.32, 0.38, l)); c = mix(c, min(vC * 1.16 + 0.02, vec3(1.0)), smoothstep(0.68, 0.74, l));
  c += 0.12 * smoothstep(0.7, 0.8, r) * smoothstep(0.5, 0.7, l);
  gl_FragColor = vec4(c * uLuz, 1.0);
  #include <colorspace_fragment>
}`;
// piso, mesa y pared: un color, sombras de contacto y, en la pared, la luz de la ventana
const VS_PLANO = /* glsl */ `varying vec3 vM; void main() { vec4 m = modelMatrix * vec4(position, 1.0); vM = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }`;
const FS_PLANO = /* glsl */ `varying vec3 vM; uniform vec3 uColor, uLuz; uniform vec4 uManchas[7]; uniform float uBrillo;
void main() {
  float s = 1.0; for (int i = 0; i < 7; i++) { vec4 m = uManchas[i]; float d = length((vM.xz - m.xy) / vec2(m.z, m.z * 0.8)); s *= 1.0 - m.w * (1.0 - smoothstep(0.35, 1.0, d)); }
  vec3 c = uColor * s + uBrillo * smoothstep(0.012, 0.0, abs(fract((vM.x * 0.55 + vM.z * 0.9) * 0.8 + 0.12) - 0.5) - 0.07) * vec3(0.05, 0.06, 0.08);
  gl_FragColor = vec4(c * uLuz, 1.0);
  #include <colorspace_fragment>
}`;
const FS_PARED = /* glsl */ `varying vec3 vM; uniform float uL, uT;
void main() {
  float y = vM.y; vec3 c = mix(vec3(0.50, 0.60, 0.70), vec3(0.66, 0.75, 0.83), smoothstep(-1.7, 0.9, y));
  vec2 az = abs(fract(vec2(vM.x, y + 0.02) / 0.16) - 0.5); float junta = smoothstep(0.478, 0.488, max(az.x, az.y));
  if (y < -0.72) c = mix(mix(vec3(0.33, 0.49, 0.58), vec3(0.42, 0.58, 0.66), smoothstep(-1.7, -0.72, y)), vec3(0.30, 0.43, 0.52), junta * 0.7);
  c = mix(c, vec3(0.78, 0.86, 0.92), smoothstep(0.022, 0.018, abs(y + 0.71)));
  // la ventana, que no se ve, deja su luz: seis vidrios inclinados y la sombra de unas hojas que se mecen
  vec2 q = vec2(vM.x - 0.62 + (y - 0.1) * 0.34, y - 0.12) / vec2(0.4, 0.56), k = abs(fract((q * 0.5 + 0.5) * vec2(2.0, 3.0)) - 0.5);
  float v = step(max(abs(q.x), abs(q.y)), 1.0) * smoothstep(0.468, 0.455, k.x) * smoothstep(0.475, 0.465, k.y), hojas = 0.0;
  if (v > 0.0) for (int i = 0; i < 7; i++) { float f = float(i); vec2 h = vec2(0.32 + 0.55 * sin(f * 2.4) + 0.035 * sin(uT * (0.5 + 0.06 * f) + f), 0.45 + 0.42 * cos(f * 1.7) + 0.02 * sin(uT * 0.7 + f * 2.0)) - q; float a = f * 1.9 + 0.12 * sin(uT * 0.6 + f); h = mat2(cos(a), -sin(a), sin(a), cos(a)) * h; hojas = max(hojas, 1.0 - smoothstep(0.9, 1.0, length(h / vec2(0.3, 0.085 * (1.2 - abs(h.x) * 2.0))))); }
  c = mix(c, min(c * vec3(1.42, 1.32, 1.14), vec3(1.0)), v * (1.0 - 0.8 * hojas) * smoothstep(0.55, 0.95, uL));
  // se prende por zonas, de la izquierda a la derecha
  float zona = smoothstep(0.0, 0.35, uL * 1.5 - 0.5 * smoothstep(-1.2, 1.2, vM.x));
  gl_FragColor = vec4(c * mix(0.25, 1.0, zona), smoothstep(0.02, 0.5, uL));
  #include <colorspace_fragment>
}`;

const caja = (x, y, z, w, h, d, c) => pinta(new THREE.BoxGeometry(w, h, d).translate(x, y, z), c);
const palo = (a, b, r, c, n = 8) => { const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r, r, d.length(), n); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())); g.translate(...a.clone().add(b).multiplyScalar(0.5).toArray()); return pinta(g, c); };
const torno = (puntos, c, x = 0, y = 0, z = 0, n = 20) => pinta(new THREE.LatheGeometry(puntos.map((p) => new THREE.Vector2(...p)), n).translate(x, y, z), c);
function pinta(g, color) { const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); g.deleteAttribute("uv"); return g; }

const sinCable = (g) => { const f = []; g.updateMatrixWorld(true); g.getObjectByName("micro_base").traverse((o) => { if (o.isMesh && new THREE.Box3().setFromObject(o).min.z < -0.2) f.push(o); }); f.forEach((o) => o.removeFromParent()); };

const respira = () => new Promise((r) => setTimeout(r));      // entre pieza y pieza, para que el inicio no se trabe mientras se arma

export async function crearSalon({ E, perfil, cargador, R, C, actores: estante = [], manguera }) {
  const grupo = new THREE.Group(); grupo.visible = false; E.add(grupo);
  const luz = { value: new THREE.Color(0, 0, 0) }, tinta = perfil.tinta;
  const mat = (g) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, side: g ? THREE.BackSide : THREE.FrontSide, uniforms: { uSol: uSolVista, uLuz: luz, uTinta: tinta, uGrosor: { value: g } } }), pintura = mat(0), filo = mat(0.0042), filoChico = mat(0.003);
  /** Junta formas ya pintadas en una sola malla con su contorno. */
  const arma = (padre, formas, chico = true) => { const g = mergeGeometries(formas), o = new THREE.Group(); o.add(new THREE.Mesh(g, chico ? filoChico : filo), new THREE.Mesh(g, pintura)); padre.add(o); return o; };
  const base = new URL("./modelos/", import.meta.url).href;
  const [alumnos, micro, balanza, matraz, estereoscopio, mechero, probeta] = await Promise.all(["alumnos", "microscopio", "balanza", "matraz", "estereoscopio", "mechero", "probeta"].map((n) => cargador.loadAsync(`${base}${n}.glb`)));

  // ---- el cuarto
  const plano = (g, fs, u, orden) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VS_PLANO, fragmentShader: fs, transparent: orden < 0, depthWrite: orden >= 0, uniforms: u })); m.renderOrder = orden; grupo.add(m); return m; };
  const pared = plano(new THREE.PlaneGeometry(18, 9).translate(0, 2.7, -0.85), FS_PARED, { uL: { value: 0 }, uT: { value: 0 } }, -50);
  const manchas = (l) => ({ value: Array.from({ length: 7 }, (_, i) => new THREE.Vector4(...(l[i] || [9, 9, 1, 0]))) });
  const pies = Object.values(LUGARES).map((p) => [p.x, p.z, 0.3, 0.42]);
  plano(new THREE.PlaneGeometry(18, 9).rotateX(-Math.PI / 2).translate(0, PISO, 3.65), FS_PLANO, { uColor: { value: new THREE.Color("#9fb0c0") }, uLuz: luz, uBrillo: { value: 0 }, uManchas: manchas([...pies, [0, 1.15, 1.25, 0.34], [0, -0.1, 1.1, 0.3]]) }, 0);
  const metal = "#b9c6d3", oscuro = "#6f8092", tubo = (x, z, y0, y1) => caja(x, (y0 + y1) / 2, z, 0.036, y1 - y0, 0.036, metal);
  arma(grupo, [
    // el estante: las columnas del inicio salen de su repisa
    caja(0, REPISA - 0.022, -0.03, 1.5, 0.044, 0.84, "#cfdae4"), caja(0, REPISA - 0.055, 0.375, 1.5, 0.03, 0.02, "#19A394"), caja(0, -0.98, -0.1, 1.44, 0.034, 0.66, metal),
    ...[-0.72, 0.72].flatMap((x) => [tubo(x, -0.44, PISO, 0.74), tubo(x, 0.36, PISO, REPISA - 0.04), caja(x, -1.5, -0.04, 0.026, 0.026, 0.78, oscuro)]), caja(0, 0.74, -0.44, 1.476, 0.036, 0.036, metal), caja(0, 0.24, -0.45, 1.42, 0.02, 0.02, oscuro),
    // frascos de la repisa de abajo
    ...[[-0.58, "#E8573F", 0.2], [-0.44, "#F2B632", 0.15], [0.02, "#3D7DE0", 0.19], [0.14, "#F6F1E6", 0.13], [0.6, "#19A394", 0.17]].flatMap(([x, c, h]) => [torno([[0, 0], [0.052, 0], [0.056, 0.01], [0.056, h * 0.72], [0.03, h * 0.88], [0.03, h]], c, x, -0.962, 0.08), torno([[0, h + 0.03], [0.034, h + 0.03], [0.036, h + 0.02], [0.036, h - 0.012], [0, h - 0.012]], "#39414e", x, -0.962, 0.08)]),
  ], false);
  // la mesa: resina oscura, patas de metal
  arma(grupo, [caja(0, MESA - 0.026, 1.16, 1.78, 0.052, 0.94, "#343b48"), ...[-0.8, 0.8].flatMap((x) => [0.76, 1.56].map((z) => caja(x, (PISO + MESA - 0.05) / 2, z, 0.045, MESA - 0.05 - PISO, 0.045, metal))), caja(0, PISO + 0.12, 0.76, 1.6, 0.026, 0.026, oscuro)], false);
  plano(new THREE.PlaneGeometry(1.775, 0.935).rotateX(-Math.PI / 2).translate(0, MESA + 0.0012, 1.16), FS_PLANO, { uColor: { value: new THREE.Color("#343b48") }, uLuz: luz, uBrillo: { value: 1 }, uManchas: manchas([[-0.55, 1.36, 0.24, 0.55], [0.34, 0.9, 0.36, 0.5], [0.6, 1.44, 0.2, 0.4], [-0.32, 0.9, 0.12, 0.3]]) }, 1);
  // reloj con la hora de verdad y una planta: la vida lenta del cuarto
  const reloj = arma(grupo, [pinta(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 36).rotateX(Math.PI / 2), "#2f3947"), pinta(new THREE.CylinderGeometry(0.128, 0.128, 0.036, 36).rotateX(Math.PI / 2), "#F6F1E6"), ...[0, 1, 2, 3].map((i) => caja(Math.sin(i * Math.PI / 2) * 0.106, Math.cos(i * Math.PI / 2) * 0.106, 0.02, 0.012, 0.012, 0.004, "#2f3947"))]); reloj.position.set(-1.0, 0.36, -0.82);
  const mano = (w, h, c, z) => { const m = new THREE.Mesh(caja(0, h / 2 - 0.012, z, w, h, 0.004, c), pintura); reloj.add(m); return m; }, manos = [mano(0.016, 0.075, "#2f3947", 0.022), mano(0.011, 0.105, "#2f3947", 0.026), mano(0.006, 0.11, "#E8573F", 0.03)];
  arma(grupo, [caja(1.05, 0.02, -0.72, 0.42, 0.03, 0.24, metal), torno([[0, 0], [0.066, 0], [0.09, 0.13], [0.098, 0.13], [0.098, 0.155], [0.08, 0.155], [0.078, 0.14], [0, 0.14]], "#E8573F", 1.06, 0.036, -0.7)]);
  const hoja = (i) => { const g = new THREE.SphereGeometry(1, 8, 7).scale(0.036, 0.13, 0.012).translate(0, 0.13, 0), a = i * 2.4, t = 0.25 + 0.16 * (i % 4); g.rotateX(t); g.rotateY(a); return pinta(g, i % 3 ? "#2F9E6F" : "#48B97F"); };
  const planta = arma(grupo, Array.from({ length: 11 }, (_, i) => hoja(i))); planta.position.set(1.06, 0.16, -0.7);

  // ---- las herramientas de la mesa, en versión ligera
  /** Pinta un modelo y junta lo que no se mueve; móviles: nodos que se animan aparte. */
  function herramienta(g, moviles, quitar = []) {
    for (const n of quitar) g.getObjectByName(n)?.removeFromParent();
    const M = new Map(moviles.map((n) => [g.getObjectByName(n), n])), cuerpo = (o) => { for (; o; o = o.parent) if (M.has(o)) return o; return null; }, L = []; g.traverse((o) => o.isMesh && L.push(o));
    for (const m of L) { m.material = materialNPR(m.material, perfil); if (["toon", "metal", "coral"].includes(m.material.userData.tipo) && !m.material.transparent) contornoTinta(m, 0.0013, perfil); }
    juntar(g, { cuerpoDe: cuerpo }); return Object.fromEntries([...M].map(([o, n]) => [n, o]));
  }

  // las del estante: de lejos se cambian por estas (escena.js decide cuándo)
  const ligeros = { microscopio: micro, balanza, estereoscopio, mechero, probeta };
  for (const A of estante) {
    await respira();
    const g = ligeros[A.def.id].scene.clone(true); if (A.def.id === "microscopio") sinCable(g); if (A.def.id === "mechero") g.add(manguera());
    const partes = herramienta(g, ["probeta_liquido", "probeta_menisco", "balanza_soporte_platillo"].filter((n) => g.getObjectByName(n)), [...(A.def.quitar || []), ...(A.def.id === "mechero" ? A.def.sueltos : [])]);
    for (const n of ["probeta_liquido", "probeta_menisco"]) { const o = g.getObjectByName(n); if (!o) continue; if (n.endsWith("liquido")) o.scale.y = 0.72; else o.position.y = 0.012 + (o.position.y - 0.012) * 0.72; o.traverse((k) => { if (k.isMesh) { k.material = k.material.clone(); k.material.uniforms = { ...k.material.uniforms, uSol: uSolVista, uColor: { value: new THREE.Color(n.endsWith("liquido") ? "#e8308f" : "#ff86c2") }, uOpacidad: { value: 0.82 } }; k.renderOrder = 3; } }); }
    const c = new THREE.Group(); c.add(g); c.scale.setScalar(A.def.escala); g.position.y = A.caja?.children[0].position.y ?? 0; c.visible = false; c.partes = partes; A.raiz.add(c); A.ligero = c;
  }

  // ---- los alumnos
  const actores = {};
  function alumno(id, crea) {
    const L = LUGARES[id], P = PERSONAS[id], A = crearAlumno(alumnos, P, { tinta: tinta.value, luz }), g = new THREE.Group(); g.position.set(L.x, PISO, L.z); g.rotation.y = L.giro; g.scale.setScalar(S * P.alto); g.add(A.grupo); grupo.add(g);
    const mesa = 0.335 / P.alto, a = crearActor(A, crea(A, g, mesa, P), { semilla: L.semilla, fase: azar(L.semilla) * 1.5 }); a.g = g; g.updateMatrixWorld(true); actores[id] = a;
  }
  const lugarDe = (g, id, y = 0.75) => g.worldToLocal(V(LUGARES[id].x, PISO + y * S, LUGARES[id].z));

  await respira();
  alumno("chongo", (A, g, T) => {
    const m = micro.scene, e = 1.07, z = 0.33, caj = new THREE.Group();
    sinCable(m);
    const N = herramienta(m, ["micro_tornillo_macro", "micro_platina"], ["micro_aceite", "micro_caja_laminillas", "micro_papel_seda", "micro_funda", "clavija", "micro_cremallera", "micro_pinon", "micro_objetivo_100x"]);
    caj.add(m); caj.scale.setScalar(e); caj.rotation.y = Math.PI; caj.position.set(0.05, T, z); g.add(caj);
    const q0 = N.micro_tornillo_macro.quaternion.clone(), y0 = N.micro_platina.position.y, q = new THREE.Quaternion(), X = V(1, 0, 0);
    return actoMicroscopio(A, { ocular: V(0.05, T + 0.332 * e, z - 0.11 * e), perilla: V(0.05 - 0.078 * e, T + 0.09 * e, z + 0.022 * e), mesa: T, orilla: z - 0.21 }, { alGirar: (v) => { N.micro_tornillo_macro.quaternion.copy(q0).multiply(q.setFromAxisAngle(X, v)); N.micro_platina.position.y = y0 + 0.004 * Math.sin(v * 0.5); } });
  });
  await respira();
  alumno("trenza", (A, g, T) => {
    const m = matraz.scene, o = new THREE.Group(), e = 1.42; herramienta(m, ["matraz_liquido"]); o.add(m); m.scale.setScalar(e); g.add(o);
    const liq = m.getObjectByName("matraz_liquido"), tono = { value: new THREE.Color() }; liq.scale.y = 0.5; liq.traverse((k) => { if (k.isMesh) { k.material = k.material.clone(); k.material.uniforms = { ...k.material.uniforms, uSol: uSolVista, uColor: tono, uOpacidad: { value: 0.88 } }; k.renderOrder = 3; } });
    const gotero = arma(g, [torno([[0, 0], [0.003, 0], [0.0045, 0.02], [0.0075, 0.028], [0.0075, 0.075], [0, 0.075]], "#dff1f6", 0, 0, 0, 10), torno([[0.0105, 0.068], [0.0105, 0.082], [0.014, 0.092], [0.0145, 0.106], [0.009, 0.12], [0, 0.123]], "#E8573F", 0, 0, 0, 12)]);
    const gota = new THREE.Mesh(pinta(new THREE.SphereGeometry(0.0062, 8, 7), "#3D7DE0"), pintura); g.add(gota); const tonos = ["#36b8e8", "#5b6cf0", "#b04be0", "#ef4f9a", "#ff8a3c"].map((c) => new THREE.Color(c));
    return actoMatraz(A, { mesa: T, orilla: 0.12, cuello: 0.103 * e }, { matraz: o, gotero, alCambiar(c, iz, ix, cae) {
      const k = limitar(c, 0, 0.999) * 4, i = Math.floor(k); tono.value.lerpColors(tonos[i], tonos[i + 1], suave((k - i - 0.3) / 0.4)); liq.rotation.set(-ix * 0.8, 0, -iz * 0.8);
      gota.visible = cae >= 0; if (cae >= 0) { gota.position.copy(gotero.position); gota.position.y -= 0.01 + 0.075 * cae * cae; gota.scale.setScalar(Math.min(1, cae * 5)); }
    } });
  });
  await respira();
  alumno("rizos", (A, g, T, P) => {
    const m = balanza.scene, e = 0.86, z = 0.235, caj = new THREE.Group(); m.updateMatrixWorld(true);
    const N = herramienta(m, ["balanza_brazo", "balanza_jinete_10g", "balanza_soporte_platillo"], ["balanza_espatula", "balanza_frasco_sal", "balanza_vidrio_reloj", "balanza_amortiguador"]); caj.add(m); caj.scale.setScalar(e); caj.rotation.y = Math.PI; caj.position.set(0, T, z); g.add(caj);
    const j0 = N.balanza_jinete_10g.position.clone(), s0 = N.balanza_soporte_platillo.position.y, q0 = N.balanza_brazo.quaternion.clone(), q = new THREE.Quaternion(), Z = V(0, 0, 1);
    const limon = arma(N.balanza_soporte_platillo, [pinta(new THREE.SphereGeometry(0.034, 14, 10).scale(1.25, 0.95, 0.95), "#F2C832"), pinta(new THREE.SphereGeometry(0.009, 8, 6).translate(0.043, 0, 0), "#F2C832")]); limon.position.copy(N.balanza_soporte_platillo.worldToLocal(m.localToWorld(V(-0.14, 0.192, 0))));
    return actoBalanza(A, { mesa: T, orilla: 0.12, brazo: { x0: 0.02, x1: -0.14, y: T + 0.1 * e, z: z - 0.018 * e, fiel: -0.175 } }, { lentes: true, alMover(j, r) { N.balanza_jinete_10g.position.x = j0.x + j * 0.18; N.balanza_brazo.quaternion.copy(q0).multiply(q.setFromAxisAngle(Z, r)); N.balanza_soporte_platillo.position.y = s0 - r * 0.14; } });
  });
  await respira();
  alumno("corto", (A, g, T) => {
    const Z = 0.23, SENTADO = 0.085, neg = "#2f3947", az = "#3D7DE0", rueda = (x) => [pinta(new THREE.TorusGeometry(0.158, 0.011, 7, 36).rotateY(Math.PI / 2).translate(x, 0.165, -0.035), neg), pinta(new THREE.TorusGeometry(0.128, 0.0045, 5, 30).rotateY(Math.PI / 2).translate(x * 1.09, 0.165, -0.035), metal), ...Array.from({ length: 9 }, (_, i) => { const a = i * Math.PI * 2 / 9; return palo(V(x, 0.165, -0.035), V(x, 0.165 + 0.152 * Math.cos(a), -0.035 + 0.152 * Math.sin(a)), 0.0022, "#cfdae4", 4); }), pinta(new THREE.CylinderGeometry(0.02, 0.02, 0.022, 12).rotateZ(Math.PI / 2).translate(x, 0.165, -0.035), az)];
    arma(g, [...rueda(0.158), ...rueda(-0.158), caja(0, 0.236, 0.0, 0.25, 0.026, 0.2, neg), caja(0, 0.37, -0.118, 0.24, 0.2, 0.018, az), ...[1, -1].flatMap((s) => [palo(V(s * 0.125, 0.24, -0.118), V(s * 0.125, 0.5, -0.13), 0.008, metal), palo(V(s * 0.125, 0.5, -0.13), V(s * 0.125, 0.505, -0.18), 0.011, neg), palo(V(s * 0.11, 0.236, 0.1), V(s * 0.075, 0.05, 0.19), 0.007, metal), caja(s * 0.06, 0.044, 0.2, 0.09, 0.012, 0.09, neg), pinta(new THREE.TorusGeometry(0.026, 0.009, 6, 16).rotateY(Math.PI / 2).translate(s * 0.115, 0.035, 0.12), neg)])]);
    const cuaderno = arma(g, [caja(0, T + 0.006, Z, 0.23, 0.012, 0.165, "#E8573F"), caja(0.056, T + 0.0125, Z, 0.106, 0.006, 0.152, "#F6F1E6"), caja(-0.056, T + 0.0125, Z, 0.106, 0.006, 0.152, "#fffdf5"), ...Array.from({ length: 5 }, (_, i) => caja(0.056, T + 0.0158, Z + 0.05 - i * 0.022, 0.08 - 0.012 * (i % 3), 0.0012, 0.003, "#6f86b8")), ...Array.from({ length: 3 }, (_, i) => caja(-0.05, T + 0.0158, Z + 0.05 - i * 0.022, 0.07, 0.0012, 0.003, "#6f86b8"))]); void cuaderno;
    const lapiz = arma(g, [pinta(new THREE.CylinderGeometry(0.0062, 0.0062, 0.115, 6).translate(0, 0.012, 0), "#F2B632"), pinta(new THREE.ConeGeometry(0.0062, 0.02, 6).rotateX(Math.PI).translate(0, -0.055, 0), "#f0d2a8"), pinta(new THREE.CylinderGeometry(0.0066, 0.0066, 0.014, 6).translate(0, 0.076, 0), "#E8505B")]);
    return actoCuaderno(A, { mesa: T, orilla: 0.12, vecino: lugarDe(g, "rizos") }, { lapiz, sentado: SENTADO });
  });

  // ---- tiempo
  const cabeza = (id, y = 0.13) => { const a = actores[id]; return a.g.localToWorld(a.alumno.donde.cabeza.clone().add(V(0, y, 0))); };
  let t = 0, antes = "", oye = "corto";
  function avanzar(dt) {
    t += dt; pared.material.uniforms.uT.value = t;
    const c = actores.chongo; c.foco = null;
    if (c.momento === "cuenta" && antes !== "cuenta") oye = c.r(8) > 0.35 ? "corto" : "trenza";                       // casi siempre a quien tiene enfrente: así se le ve la cara
    const foco = c.momento === "cuenta" || c.momento === "hallazgo" ? c.g.worldToLocal(cabeza(oye)) : null;
    for (const id in actores) actores[id].avanzar(dt, id === "chongo" ? foco : null);
    if (c.momento !== antes) {      // descubre algo: los demás voltean, cada quien a su tiempo y no siempre todos
      if (c.momento === "hallazgo") for (const [id, tarda] of [["trenza", 0.5], ["corto", 1.0], ["rizos", 1.7]]) if (id !== "rizos" || c.r(tarda) > 0.45) { const a = actores[id]; a.llamar(a.g.worldToLocal(cabeza("chongo")), tarda); }
      antes = c.momento;
    }
    const d = new Date(), s = d.getSeconds() + d.getMilliseconds() / 1000, salto = Math.floor(s) + 1 - Math.exp(-(s % 1) * 9) * Math.cos((s % 1) * 34) , m = d.getMinutes() + s / 60;
    manos[2].rotation.z = -(salto - 1) / 60 * Math.PI * 2; manos[1].rotation.z = -m / 60 * Math.PI * 2; manos[0].rotation.z = -(d.getHours() % 12 + m / 60) / 12 * Math.PI * 2;
    planta.rotation.z = 0.03 * ruido(t * 0.4, 21); planta.rotation.x = 0.025 * ruido(t * 0.33, 22);
  }
  /** l: 0 apagado, 1 prendido. */
  function prender(l) { grupo.visible = l > 0.001; pared.material.uniforms.uL.value = l; const k = 0.12 + 0.88 * suave((l - 0.12) / 0.6); luz.value.setRGB(k, k, k).multiply(new THREE.Color(1, 1, 1).lerp(new THREE.Color(0.75, 0.85, 1.1), 1 - k)); }
  avanzar(1 / 60); prender(0); if (R) await R.compileAsync(grupo, C, E);      // que no se trabe al aparecer
  return { grupo, avanzar, prender, actores, cabeza };
}
