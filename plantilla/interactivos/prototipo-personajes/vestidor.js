// El vestidor: los cuatro alumnos del salón, vistos desde afuera. Aquí saludan, se preparan (cabello, bata y lentes) y reaccionan al final.
// Medidas: cada alumno mide 1 de alto; +X es su izquierda y ve hacia +Z.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { uSolVista } from "../kit/npr.js";
import { crearAlumno } from "../../pagina/alumno.js";
import { crearActor, pon, MANO } from "../../pagina/actuacion.js";
import { PERSONAS } from "../../pagina/personas.js";
import { suave, limitar, ruido } from "../../pagina/ritmo.js";
import { V, caja, palo, torno, bola, pinta, VS, FS } from "../../pagina/formas.js";

export { PERSONAS };
export const COMO = { chongo: "Cabello negro largo y suéter amarillo", trenza: "Cabello castaño largo y suéter morado", rizos: "Cabello rizado, lentes y suéter verde", corto: "Cabello corto, silla de ruedas y suéter rojo" };
const SOL = V(-0.55, 0.9, 0.75).normalize(), IDS = ["chongo", "trenza", "rizos", "corto"], SENTADO = 0.085;
const PERCHERO = V(0.53, 0, -0.06), GANCHO = V(0.53, 1.0, 0.03);

// ---------------------------------------------------------------- piezas que se ponen: el material del alumno con tres números más
/** k: encogida hacia «ancla» (0 no está) · puesta: hasta dónde va la bata (0 a 1) · mueve: corrida, en reposo */
function suelta(mallas, ancla = V(), tela = false) {
  const E = { uAncla: { value: ancla }, uK: { value: 1 }, uPuesta: { value: 2 }, uMueve: { value: V() } };
  for (const m of mallas) {
    const o = m.material, c = o.clone(); c.uniforms = { ...o.uniforms, ...E };
    c.vertexShader = "uniform vec3 uAncla, uMueve; uniform float uK;\n" + o.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n  transformed = mix(uAncla, transformed, uK) + uMueve;");
    const tinta = !/varying vec3 vN, vV, vP/.test(o.fragmentShader);
    if (tinta && tela) c.vertexShader = c.vertexShader.replace("gl_Position = projectionMatrix * mv;", "gl_Position = projectionMatrix * mv; vec4 atras = projectionMatrix * (mv - vec4(0.0, 0.0, 0.03, 0.0)); gl_Position.z = atras.z / atras.w * gl_Position.w;");      // la línea se va atrás: queda el contorno y no rayitas sobre la tela
    c.fragmentShader = (tinta ? "varying vec3 vP;\n" : "") + "uniform float uPuesta;\n" + o.fragmentShader.replace("void main() {", `void main() {
  // la bata entra por la espalda, rodea el cuerpo y sale por las mangas
  { float ax = abs(vP.x), d = ax > 0.135 ? 0.42 + (ax - 0.09) * 2.7 : 0.42 * clamp((vP.z + 0.15) / 0.3, 0.0, 1.0); if (d > uPuesta) discard; }`);
    m.material = c;
  }
  return { mallas, E, pon(k) { E.uK.value = k; for (const m of mallas) m.visible = k > 0.03; }, ver(si) { for (const m of mallas) m.visible = si; } };
}

/** Debajo de la bata, el suéter adelgaza tantito y sus mangas se quitan justo por donde ya va la bata: así no se asoma. */
function debajo(mallas, uPuesta) {
  const uBata = { value: 0 };
  for (const m of mallas) {
    const o = m.material, c = o.clone(), tinta = !/varying vec3 vN, vV, vP/.test(o.fragmentShader); c.uniforms = { ...o.uniforms, uBata, uPuesta };
    c.vertexShader = "uniform float uBata;\n" + o.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n  if (color.r * 255.0 / 16.0 > 1.5 && position.y > 0.30 && position.y < 0.68) transformed -= normal * 0.010 * uBata;");
    c.fragmentShader = (tinta ? "varying vec3 vP; varying vec2 vC;\n" : "") + "uniform float uBata, uPuesta;\n" + o.fragmentShader.replace("void main() {", `void main() {
  { float q = vC.r * 255.0 / 16.0, ax = abs(vP.x); if (uBata > 0.5 && q > 1.5 && q < 3.5 && ax > 0.15 && 0.42 + (ax - 0.09) * 2.7 < uPuesta) discard; }`);
    m.material = c;
  }
  return uBata;
}

export async function crearVestidor({ renderer, cargador, quieto = false }) {
  const escena = new THREE.Scene(), gltf = await cargador.loadAsync(new URL("alumnos.glb", import.meta.url).href), luzCosas = { value: new THREE.Color(1, 1, 1) }, uFoco = { value: V(0, 0, 0) }, uT = { value: 0 };
  const pintura = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { uSol: uSolVista, uLuz: luzCosas, uTinta: { value: new THREE.Color("#0b1120") }, uGrosor: { value: 0 } } }), filo = pintura.clone(); filo.uniforms = { ...pintura.uniforms, uGrosor: { value: 0.0032 } }; filo.side = THREE.BackSide;
  const arma = (padre, formas, conFilo = true) => { const g = mergeGeometries(formas), o = new THREE.Group(); if (conFilo) o.add(new THREE.Mesh(g, filo)); o.add(new THREE.Mesh(g, pintura)); padre.add(o); return o; };

  // ---- el cuarto: la misma noche del agua de E (pared azul, una lámpara fría y una cálida), para entrar a los ojos sin que cambie el lugar
  const PARED = "varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }";
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(16, 9), new THREE.ShaderMaterial({ uniforms: { uFoco, uT }, vertexShader: PARED, fragmentShader: `varying vec3 vW; uniform vec3 uFoco;
float franja(float x, float a, float b, float s) { return smoothstep(a - s, a + s, x) * (1.0 - smoothstep(b - s, b + s, x)); }
void main() { vec2 p = vW.xy; vec3 c = mix(vec3(.007, .014, .030), vec3(.014, .032, .066), smoothstep(-.2, 2.4, p.y)); vec2 q = p - vec2(uFoco.x, .95); c += vec3(.020, .085, .160) * exp(-dot(q, q) * .85);
  c += vec3(.30, .50, .62) * .5 * franja(p.x, -2.55, -2.2, .1) * franja(p.y, .3, 2.6, .5); c += vec3(.62, .30, .12) * .5 * franja(p.x, 2.3, 2.5, .08) * franja(p.y, .5, 2.2, .4);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}` })); pared.position.set(0, 2, -1.7); escena.add(pared);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(16, 8).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: { uFoco, uT }, vertexShader: PARED, fragmentShader: `varying vec3 vW; uniform vec3 uFoco;
void main() { vec2 q = vW.xz - uFoco.xz; float d = length(q * vec2(1.0, 1.25)); vec3 c = vec3(.007, .014, .030) + vec3(.050, .135, .240) * exp(-d * d * 1.5) + vec3(.018, .040, .070) * smoothstep(.018, .0, abs(d - .52)); c = mix(c, vec3(.010, .021, .044), smoothstep(-.9, -1.7, vW.z));
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}` })); piso.position.z = 2; escena.add(piso);
  const lejos = new THREE.Group(); escena.add(lejos); {      // una repisa con frascos, en penumbra
    const p = pintura.clone(); p.uniforms = { ...pintura.uniforms, uLuz: { value: new THREE.Color(0.16, 0.24, 0.40) } }; const F = [], az = "#8fb0d8"; for (const y of [1.18, 1.72, 2.26]) F.push(caja(0, y, -1.5, 3.7, 0.045, 0.3, az)); for (const x of [-1.84, 1.84]) F.push(caja(x, 1.3, -1.5, 0.05, 2.6, 0.3, az));
    const frasco = (x, y, h, r, c) => torno([[0, 0], [r, 0], [r, h * 0.62], [r * 0.4, h * 0.8], [r * 0.4, h], [0, h]], c, x, y + 0.022, -1.48, 14); const C = ["#2fa7ff", "#19c7b1", "#8a63ff", "#ff9f1c", "#ff5470"]; for (let i = 0; i < 22; i++) { const f = i % 3, x = -1.6 + ((i * 0.618) % 1) * 3.2; F.push(frasco(x, [1.18, 1.72, 2.26][f], 0.2 + 0.08 * (i % 4) / 3, 0.05 + 0.022 * (i % 3), C[i % 5])); }
    lejos.add(new THREE.Mesh(mergeGeometries(F), p));
  }
  const sombra = (padre, r = 0.27) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * r, 2 * r).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: "varying vec2 u; void main() { u = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: "varying vec2 u; void main() { gl_FragColor = vec4(0.0, 0.004, 0.016, 0.72 * smoothstep(1.0, 0.15, length(u))); }" })); m.position.y = 0.003; padre.add(m); return m; };
  const grada = arma(escena, [caja(0, 0.48, -0.62, 1.5, 0.96, 0.62, "#223a63"), caja(0, 0.965, -0.62, 1.52, 0.02, 0.64, "#7fc4ff")]);

  // ---- el perchero: ahí espera lo que se van a poner
  const perchero = new THREE.Group(); perchero.position.copy(PERCHERO); escena.add(perchero);
  arma(perchero, [torno([[0, 0], [0.13, 0], [0.12, 0.018], [0.02, 0.03], [0, 0.03]], "#7d8fb0", 0, 0, 0, 24), palo(V(0, 0.02, 0), V(0, 1.08, 0), 0.0105, "#9fb2d2", 10), bola(0, 1.09, 0, 0.02, "#ffb547"), palo(V(0, 1.0, 0), V(0, 1.015, 0.085), 0.0075, "#9fb2d2", 8), bola(0, 1.015, 0.088, 0.012, "#ffb547"), palo(V(0, 0.655, 0), V(0.05, 0.665, 0.03), 0.0075, "#9fb2d2", 8)]);

  // ---- los alumnos
  const A = {};
  for (const id of IDS) {
    const P = PERSONAS[id], recoge = P.pelo !== "corto", luz = { value: new THREE.Color(1, 1, 1) }, al = crearAlumno(gltf, { ...P, extras: [...(P.extras || []).filter((x) => x !== "goggles"), ...(recoge ? [`pelo_suelto_${P.pelo}`, `pelo_atado_${P.pelo}`] : []), "goggles", "bata"] }, { tinta: "#0d0f1c", luz });
    const g = new THREE.Group(); g.scale.setScalar(P.alto); g.add(al.grupo); escena.add(g); sombra(g, id === "corto" ? 0.34 : 0.27); const y0 = id === "corto" ? -SENTADO : 0;
    const a = { id, al, g, luz, recoge, y0, giro: 0, vg: 0, metaGiro: 0, estado: "espera", desde: 0, hechos: {}, metaLuz: 1 };
    const nuca = V(0, P.pelo === "chongo" ? 0.93 : 0.74, P.pelo === "chongo" ? -0.04 : -0.15);
    if (recoge) { a.suelto = suelta(al.mallas[`pelo_suelto_${P.pelo}`], P.pelo === "rizos" ? V(0, 0.9, 0.06) : nuca); a.atado = suelta(al.mallas[`pelo_atado_${P.pelo}`], P.pelo === "rizos" ? V(0, 0.80, 0) : nuca); if (P.pelo === "rizos") { const pon = a.atado.pon; a.atado.pon = (k) => pon(k * 1.1); } }      // su diadema va por fuera de los rizos, no hundida entre ellos
    a.lentes = suelta(al.mallas.goggles, V(0, 0.75, 0.12)); a.bata = suelta(al.mallas.bata, V(), true); { const u = debajo(al.mallas.cuerpo, a.bata.E.uPuesta), ver = a.bata.ver; a.bata.ver = (si) => { ver(si); u.value = si ? 1 : 0; }; }
    if (id === "corto") {      // su silla, la misma del salón
      const neg = "#2f3947", az = "#3D7DE0", metal = "#b9c6d3", rueda = (x) => [pinta(new THREE.TorusGeometry(0.158, 0.011, 6, 34).rotateY(Math.PI / 2).translate(x, 0.165, -0.035), neg), pinta(new THREE.TorusGeometry(0.128, 0.0045, 4, 26).rotateY(Math.PI / 2).translate(x * 1.09, 0.165, -0.035), metal), ...Array.from({ length: 9 }, (_, i) => { const q = i * Math.PI * 2 / 9; return palo(V(x, 0.165, -0.035), V(x, 0.165 + 0.152 * Math.cos(q), -0.035 + 0.152 * Math.sin(q)), 0.0022, "#cfdae4", 4); }), pinta(new THREE.CylinderGeometry(0.02, 0.02, 0.022, 12).rotateZ(Math.PI / 2).translate(x, 0.165, -0.035), az)];
      a.silla = arma(g, [...rueda(0.158), ...rueda(-0.158), caja(0, 0.236, 0.0, 0.25, 0.026, 0.2, neg), caja(0, 0.37, -0.118, 0.24, 0.2, 0.018, az), ...[1, -1].flatMap((s) => [palo(V(s * 0.125, 0.24, -0.118), V(s * 0.125, 0.5, -0.13), 0.008, metal), palo(V(s * 0.125, 0.5, -0.13), V(s * 0.125, 0.505, -0.18), 0.011, neg), palo(V(s * 0.11, 0.236, 0.1), V(s * 0.075, 0.05, 0.19), 0.007, metal), caja(s * 0.06, 0.044, 0.2, 0.09, 0.012, 0.09, neg), pinta(new THREE.TorusGeometry(0.026, 0.009, 5, 12).rotateY(Math.PI / 2).translate(s * 0.115, 0.035, 0.12), neg)])]);
      a.silla.traverse((o) => { if (o.isMesh) { const m = o.material.clone(); m.uniforms = { ...o.material.uniforms, uLuz: luz }; o.material = m; } });
    }
    a.actor = crearActor(al, acto(a), { semilla: 2 + 3.3 * IDS.indexOf(id), fase: IDS.indexOf(id) * 0.7 }); desviste(a); A[id] = a;
  }

  // ---- lo que cuelga: la misma bata y los mismos lentes, fuera del cuerpo
  const cuelga = (n, a) => { const g = new THREE.Group(); for (const m of a.al.mallas[n]) { const c = m.material.clone(); c.uniforms = { ...m.material.uniforms, uLuz: luzCosas, uK: { value: 1 }, uPuesta: { value: 2 }, uMueve: { value: V() } }; g.add(new THREE.Mesh(m.geometry, c)); } const e = new THREE.Group(); e.add(g); escena.add(e); return { e, g }; };
  const bata = cuelga("bata", A.chongo), gafas = cuelga("goggles", A.trenza); bata.g.position.y = -0.62; gafas.g.position.set(0, -0.752, -0.05);
  // colgados, la correa se junta arriba en el gancho; al ponérselos se abre alrededor de la cabeza
  const uCuelga = { value: 1 }; for (const m of gafas.g.children) { m.material.uniforms.uCuelga = uCuelga; m.material.vertexShader = "uniform float uCuelga;\n" + m.material.vertexShader.replace("uK) + uMueve;", "uK) + uMueve;\n  { float s = clamp((0.10 - position.z) / 0.25, 0.0, 1.0) * uCuelga; transformed.y += 0.16 * s; transformed.x *= 1.0 - 0.82 * s; transformed.z = mix(transformed.z, 0.09, 0.9 * s); vR = normal; }");
    // por dentro la correa es un disco macizo (en la cabeza no se nota): colgada se quitan sus tapas y lo que se vería por los cristales
    m.material.side = m.material.side === THREE.BackSide ? THREE.BackSide : THREE.DoubleSide; m.material.vertexShader = "varying vec3 vR;\n" + m.material.vertexShader; m.material.fragmentShader = (/varying vec3 vN, vV, vP/.test(m.material.fragmentShader) || /varying vec3 vP;/.test(m.material.fragmentShader) ? "" : "varying vec3 vP;\n") + "varying vec3 vR;\n" + m.material.fragmentShader.replace("void main() {", "void main() { if ((vP.z < 0.085 && abs(vR.y) > 0.55) || length(vec2(abs(vP.x) - 0.055, vP.y - 0.752)) < 0.040) discard;"); }

  // ---------------------------------------------------------------- qué hace cada quien. t: segundos desde que empezó ese estado
  const lado = (P, l) => (l > 0 ? P.brazoI : P.brazoD);
  function brazo(a, P, l, mano, dedos, dorso, cierra, codo = [0.7, -0.6, -0.3], hombro = 0) { const B = lado(P, l); B.mano.set(mano[0] * l, mano[1] + a.y0, mano[2]); B.dedos.set(dedos[0] * l, dedos[1], dedos[2]); B.dorso.set(dorso[0] * l, dorso[1], dorso[2]); B.codo.set(codo[0] * l, codo[1], codo[2]); B.hombro = hombro; Object.assign(B.cierra, cierra); }
  const LADOS = [1, -1], alegre = (P, k = 1) => pon(P.cara, { ancho: 2.5 + 0.5 * k, curva: 1.4, abre: 1.1 * k, feliz: 0.35 * k, cejaI: 0.9, cejaD: 0.9, cierreI: 0, cierreD: 0 });
  const GESTOS = {
    espera(a, t, P, T) { const s = a.actor.semilla; P.cuerpo.x = 0.006 * ruido(T * 0.4, s); P.cuerpo.gira = 0.1 * ruido(T * 0.27, s + 4); P.cabeza.y = 0.32 * ruido(T * 0.3, s + 8); P.cabeza.z = 0.05 * ruido(T * 0.33, s + 2); pon(P.cara, { curva: 1.1, ancho: 2.3, cejaI: 0.4, cejaD: 0.4 }); a.actor.mira(V(0.5 * ruido(T * 0.21, s), 0.85, 1.4)); },
    // primero se agacha tantito, brinca y luego saluda
    saluda(a, t, P) {
      const salta = t < 0.16 ? -0.035 * suave(t / 0.1) : 0.05 * Math.max(0, Math.sin((t - 0.16) * 9)) * Math.exp(-(t - 0.16) * 2.2), va = t < 2.6 ? 1 : 0; P.cuerpo.y += salta; P.cuerpo.ladea = -0.06 * va; P.cabeza.z = 0.13 * va;
      if (va && t > 0.12) { const o = Math.sin((t - 0.12) * 12.5); brazo(a, P, -1, [0.238 + 0.014 * o, 0.742, 0.08], [0.18 + 0.42 * o, 1, 0.1], [0, 0.05, -1], MANO.abierta, [0.9, -0.5, 0], 0.18); }
      alegre(P, va ? 1 : 0.25); a.actor.mira(camara0(a));
    },
    atento(a, t, P, T) { pon(P.cara, { curva: 1.1, ancho: 2.4, cejaI: 0.7, cejaD: 0.7 }); const q = a.siguiente === "pelo" ? null : a.siguiente === "bata" ? V(0.5, 0.45, 0.2) : a.siguiente === "lentes" ? V(0.5, 0.9, 0.2) : null, ve = q && Math.sin(T * 0.9) > 0.1; if (ve) { P.cabeza.y = 0.42; P.cuerpo.gira = 0.08; a.actor.mira(q); } else a.actor.mira(camara0(a)); },
    pelo(a, t, P) {
      const sube = t < 0.95, junta = suave((t - 0.3) / 0.35), z = -0.05 - 0.05 * junta, y = a.al && a.recoge && PERSONAS[a.id].pelo === "chongo" ? 0.80 : 0.765;
      if (sube) { for (const l of LADOS) brazo(a, P, l, [0.175 - 0.02 * junta, y + 0.012 * Math.sin(t * 22 + l), z], [-0.45, 0.72, -0.5], [0.75, 0.25, -0.2], a.recoge ? MANO.agarra : MANO.plana, [0.95, -0.1, 0.1], 0.35); P.cabeza.x = 0.16 * junta; P.cuerpo.y -= 0.012 * junta; pon(P.cara, { cierreI: 0.9, cierreD: 0.9, curva: 0.9, ancho: 2.0 }); }
      else { P.cabeza.x = -0.08; P.cabeza.y = 0.3 * Math.sin((t - 0.95) * 13) * Math.exp(-(t - 0.95) * 3.5); alegre(P, 0.8); a.actor.mira(camara0(a)); }
      if (!a.recoge) return; const k = suave((t - 0.34) / 0.3), s = limitar((t - 0.62) / 0.55), r = t < 0.62 ? 0 : 1 + Math.exp(-7 * s) * 0.32 * Math.sin(s * 15);      // el pelo suelto se junta y el recogido se pasa tantito
      a.suelto.pon(1 - k); a.atado.pon(limitar(r, 0, 1.4)); if (t > 1.25) { a.suelto.pon(0); a.atado.pon(1); }
    },
    bata(a, t, P) {
      if (t < 0.34) { brazo(a, P, 1, [0.32, 0.62, 0.10], [0.9, 0.2, 0.3], [0, 1, 0], MANO.abierta, [0.4, -0.8, -0.2], 0.1); P.cuerpo.ladea = 0.1; P.cabeza.y = 0.5; a.actor.mira(V(0.5, 0.5, 0.1)); }
      else if (t < 0.72) { for (const l of LADOS) brazo(a, P, l, [0.27, 0.42, -0.12], [0.6, -0.6, -0.4], [0.3, 0.5, -0.6], MANO.suelta, [0.5, 0.1, -0.9]); P.cuerpo.inclina = 0.08; P.cabeza.y = -0.15; pon(P.cara, { curva: 1.2, ancho: 2.4 }); }
      else if (t < 1.28) { for (const l of LADOS) brazo(a, P, l, [0.24, 0.52, 0.16], [0.35, 0.1, 0.95], [0.2, 1, 0], t < 1.0 ? MANO.puno : MANO.abierta, [0.8, -0.5, -0.4]); P.cuerpo.inclina = -0.05; alegre(P, 0.6); a.actor.mira(V(0, 0.45, 0.4)); }
      else { const j = Math.sin(limitar((t - 1.3) / 0.3) * Math.PI); for (const l of LADOS) brazo(a, P, l, [0.062, 0.5 - 0.015 * j, 0.135], [-0.5, 0.75, 0.3], [0.5, 0.2, 0.9], MANO.pinza, [0.9, -0.3, 0.2]); P.cuerpo.y -= 0.012 * j; alegre(P, 0.8); a.actor.mira(camara0(a)); }
      const f = limitar((t - 0.3) / 0.4); if (f < 1) { const e = suave(f); bata.e.position.lerpVectors(bata.casa, a.g.localToWorld(V(0, 0.62 + a.y0, -0.13)), e); bata.e.position.y += 0.16 * Math.sin(e * Math.PI); bata.e.rotation.y = bata.giro * (1 - e) + a.g.rotation.y * e; bata.e.rotation.z = -0.3 * Math.sin(e * Math.PI); bata.e.scale.setScalar(PERSONAS[a.id].alto); } bata.e.visible = f < 1; a.bata.ver(f >= 1); a.bata.E.uPuesta.value = t > 1.3 ? 2 : 0.24 + 0.86 * suave((t - 0.7) / 0.5);
    },
    lentes(a, t, P) {
      const toma = t < 0.3, sube = limitar((t - 0.28) / 0.42), cara = suave(sube);
      if (toma) { brazo(a, P, 1, [0.31, 0.78, 0.10], [0.75, 0.6, 0.2], [0, 0.2, -1], MANO.pinza, [0.7, -0.6, 0.1], 0.15); P.cuerpo.ladea = 0.1; P.cabeza.y = 0.5; a.actor.mira(V(0.5, 0.9, 0.1)); }
      else if (t < 1.02) { const e = 1 - cara; for (const l of LADOS) brazo(a, P, l, [0.172 + (l > 0 ? 0.12 * e : 0), 0.748 - 0.03 * e, 0.07 + 0.05 * e], [-0.55, 0.55, 0.45], [0.8, 0, 0.35], MANO.pinza, [0.95, -0.35, 0.1], 0.3); P.cabeza.x = t > 0.74 ? -0.1 : 0.1; pon(P.cara, { cierreI: 1, cierreD: 1, curva: 0.7, ancho: 2 }); }
      else { alegre(P, 0.9); P.cabeza.x = -0.03; a.actor.mira(camara0(a)); }
      if (sube < 1) { P2.copy(a.al.donde.cabeza).add(P3.set(0, 0.137, 0.10).applyQuaternion(a.al.mundo.cabeza)); a.g.localToWorld(P2); gafas.e.position.lerpVectors(gafas.casa, P2, cara); gafas.e.position.z += 0.16 * Math.sin(cara * Math.PI); gafas.e.rotation.set(0.1 * (1 - cara), a.g.rotation.y * cara, 0.06 * (1 - cara)); gafas.e.scale.setScalar(PERSONAS[a.id].alto); }
      uCuelga.value = 1 - cara; gafas.e.visible = sube < 1; a.lentes.ver(sube >= 1); const r = Math.max(0, t - 0.7); a.lentes.E.uMueve.value.set(0, 0.012 * Math.exp(-9 * r) * Math.cos(r * 34), 0.016 * Math.exp(-8 * r) * Math.cos(r * 30)); a.al.uniformes.uRasgos.value.z = sube >= 1 ? 1 : 0; if (a.al.mallas.lentes) for (const m of a.al.mallas.lentes) m.visible = sube < 0.8;
    },
    listo(a, t, P) { const b = t < 0.14 ? -0.03 * suave(t / 0.1) : 0.04 * Math.max(0, Math.sin((t - 0.14) * 9)) * Math.exp(-(t - 0.14) * 3); P.cuerpo.y += b; for (const l of LADOS) brazo(a, P, l, [0.128, 0.405, 0.05], [-0.75, -0.55, 0.35], [0.7, 0, 0.6], MANO.puno, [1, 0.1, -0.35], 0.06); P.cuerpo.inclina = -0.05; alegre(P, 0.9); a.actor.mira(camara0(a)); },
    // se queda quieto y ve a la cámara: por ahí entra uno
    ojos(a, t, P) { pon(P.cara, { curva: 1, ancho: 2.2, cejaI: 1.1, cejaD: 1.1, cierreI: -0.08, cierreD: -0.08, miraX: 0, miraY: 0 }); P.cabeza.x = -0.02; },
    // se congela, la cara se da cuenta y al final se le va el cuerpo; luego se ríe y lo señala
    sorpresa(a, t, P) {
      const m = V(0.24, 0.5, 0.42);
      if (t < 0.3) { a.actor.mira(m); pon(P.cara, { cejaI: 1.6, cejaD: 1.5, abre: 0.3, ancho: 1.4 }); if (t > 0.16) { P.cuerpo.y -= 0.02; P.cuerpo.inclina += 0.07; } return; }
      if (t < 1.5) { const k = suave((t - 0.3) / 0.2); P.cuerpo.z = -0.05; P.cuerpo.inclina = -0.14; P.cabeza.estira = 0.03; P.cabeza.y = 0.12; for (const l of LADOS) brazo(a, P, l, [0.235, 0.56, 0.13], [0.35, 0.9, 0.25], [0.35, 0.2, -0.95], MANO.abierta, [0.7, -0.7, -0.3], 0.22); pon(P.cara, { cierreI: -0.12, cierreD: -0.12, cejaI: 1.9 * k, cejaD: 1.9 * k, inclina: 0.08, ancho: 1.45, abre: 2.3 * k, redonda: 1, curva: 0 }); a.actor.mira(m); return; }
      const c = (t - 1.5) % 6.4;
      if (c < 1.5) { const b = Math.abs(Math.sin(c * 8.5)) * (1 - c / 1.7); P.cuerpo.y += -0.012 + 0.03 * b; P.cuerpo.inclina = 0.05; P.cabeza.x = -0.1; P.cabeza.z = 0.09; for (const l of LADOS) brazo(a, P, l, [0.045, 0.5, 0.165], [-0.35, 0.85, 0], [0.6, 0, 0.9], MANO.puno, [0.8, -0.6, 0], 0.3); pon(P.cara, { ancho: 3.1, abre: 1.9, curva: 1.7, feliz: 0.5, cejaI: 1.3, cejaD: 1.3, cierreI: 0, cierreD: 0 }); }
      else { const v = c > 3.6 && c < 5.6, l = v ? -1 : 1, h = Math.max(0, Math.sin(t * 11)) * (c < 5 ? 1 : 0); brazo(a, P, l, [0.22, 0.52 + 0.012 * Math.sin(t * 5), 0.17], [0.25, -0.1, 1], [0.1, 1, 0.1], MANO.apunta, [0.8, -0.6, -0.2], 0.08); P.cuerpo.gira = 0.1 * l; P.cabeza.z = 0.05 * l; pon(P.cara, { ancho: 2.7, abre: 0.6 + 1.1 * h, curva: 1.4, feliz: 0.2, cejaI: 1.1, cejaD: 1.1, cierreI: 0, cierreD: 0 }); if (Math.sin(t * 1.9) > 0) a.actor.mira(camara0(a)); else a.actor.mira(V(0.24 * l, 0.5, 0.42)); }
    },
  };
  const P2 = V(), P3 = V(), ojo0 = V();
  function acto(a) { return { sigue: () => ({ nombre: "vive", dura: 1e9 }), vive(actor, _s, _m, P) { a.actor ||= actor; if (a.id === "corto") pon(P, { cuerpo: { y: -SENTADO }, pieI: { z: 0.17, x: 0, y: 0.055, gira: 0.1 }, pieD: { z: 0.17, x: 0, y: 0.055, gira: -0.1 } }); if (a.id === "corto") for (const l of LADOS) brazo(a, P, l, [0.115, 0.395, 0.13], [-0.1, -0.2, 0.95], [0.25, 0.95, 0], MANO.suelta); GESTOS[a.estado](a, T - a.desde, P, T); } }; }
  let T = 0, camara = null; const camara0 = (a) => { ojo0.copy(camara.position); a.g.worldToLocal(ojo0); return ojo0.clone(); };

  // ---------------------------------------------------------------- mandos
  const pasa = (a, estado) => { a.estado = estado; a.desde = T; };
  function desviste(a) { a.hechos = {}; a.suelto?.pon(1); a.atado?.pon(0); a.bata.ver(false); a.lentes.ver(false); a.al.uniformes.uRasgos.value.z = 0; if (a.al.mallas.lentes) for (const m of a.al.mallas.lentes) m.visible = true; }
  function viste(a) { a.hechos = { pelo: 1, bata: 1, lentes: 1 }; a.suelto?.pon(0); a.atado?.pon(1); a.bata.ver(true); a.bata.E.uPuesta.value = 2; a.lentes.ver(true); a.lentes.E.uMueve.value.set(0, 0, 0); a.al.uniformes.uRasgos.value.z = 1; if (a.al.mallas.lentes) for (const m of a.al.mallas.lentes) m.visible = false; bata.e.visible = gafas.e.visible = false; }
  function cuelgaTodo(a) { bata.casa = V(PERCHERO.x + 0.05, 0.655 * 1, PERCHERO.z + 0.03); bata.giro = -0.95; bata.e.position.copy(bata.casa); bata.e.rotation.set(0, bata.giro, 0); gafas.casa = GANCHO.clone().add(V(0, -0.15, -0.02)); gafas.e.position.copy(gafas.casa); gafas.e.rotation.set(0.1, 0, 0.06); uCuelga.value = 1; for (const m of gafas.g.children) if (m.material.uniforms.uPaleta) m.material.uniforms.uPaleta = a.al.uniformes.uPaleta; bata.e.scale.setScalar(PERSONAS[a.id].alto); gafas.e.scale.setScalar(PERSONAS[a.id].alto); bata.e.visible = gafas.e.visible = true; }
  cuelgaTodo(A.chongo);

  // ---- la mesa del final, con las dos probetas como quedaron
  const mesa = new THREE.Group(); mesa.visible = false; escena.add(mesa); arma(mesa, [caja(0, 0.318, 0.42, 1.02, 0.034, 0.27, "#33507f"), caja(0, 0.338, 0.42, 1.03, 0.008, 0.28, "#7fc4ff"), ...[-0.46, 0.46].map((x) => caja(x, 0.15, 0.42, 0.035, 0.3, 0.22, "#22365a"))]);
  const vidrio = (color, base, orilla, fuera = false) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: fuera ? THREE.FrontSide : THREE.DoubleSide, uniforms: { c: { value: new THREE.Color(color) }, b: { value: base }, o: { value: orilla } }, vertexShader: "varying vec3 n, v; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalMatrix * normal; v = -p.xyz; gl_Position = projectionMatrix * p; }", fragmentShader: "uniform vec3 c; uniform float b, o; varying vec3 n, v; void main() { float r = 1.0 - abs(dot(normalize(n), normalize(v))), s = smoothstep(0.93, 0.97, dot(normalize(n), normalize(vec3(-0.75, 0.25, 0.6)))); gl_FragColor = vec4(c + s * 0.5, b + (o - b) * pow(r, 2.2) + s * 0.35);\n#include <colorspace_fragment>\n}" });
  const RT = 0.036, ALTO = 0.33, ml = (v) => 0.014 + v * (ALTO - 0.03) / 100;
  for (const [x, nivel, tipo] of [[0.24, 59, 1], [-0.24, 54, 2]]) {      // la piedra queda a la izquierda de la pantalla, como en la probeta
    const g = new THREE.Group(); g.position.set(-x, 0.342, 0.42); mesa.add(g); const pone = (geo, mat, y, orden) => { const m = new THREE.Mesh(geo, mat); m.position.y = y; m.renderOrder = orden; g.add(m); return m; };
    pone(new THREE.CylinderGeometry(RT * 1.7, RT * 1.85, 0.012, 36), vidrio("#cfe6ff", 0.3, 0.85), 0.006, 1); pone(new THREE.CylinderGeometry(RT * 0.92, RT * 0.92, ml(nivel) - 0.012, 36, 1), vidrio("#25b4ff", 0.62, 0.95, true), (ml(nivel) + 0.012) / 2, 3); pone(new THREE.CircleGeometry(RT * 0.92, 36).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#a5e9ff", transparent: true, opacity: 0.85, depthWrite: false }), ml(nivel), 4);
    pone(new THREE.CylinderGeometry(RT, RT, ALTO, 36, 1, true), vidrio("#cfe6ff", 0.06, 0.8), ALTO / 2 + 0.01, 6); pone(new THREE.TorusGeometry(RT * 1.02, 0.0022, 6, 40).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#ffffff" }), ml(50), 5);
    arma(g, tipo === 1 ? [pinta(new THREE.SphereGeometry(1, 22, 16).scale(0.024, 0.044, 0.022).translate(0, ml(22), 0), "#7d8796")] : [pinta(new THREE.CylinderGeometry(0.0095, 0.0095, 0.09, 14).translate(0, ml(20), 0), "#b8c6d8"), pinta(new THREE.CylinderGeometry(0.019, 0.019, 0.014, 6).translate(0, ml(20) + 0.05, 0), "#dbe6f2")]);
  }

  // ---------------------------------------------------------------- acomodo: en vertical, dos filas; en horizontal, una
  let vertical = false; const casa = {};
  function acomoda(v) { vertical = v; const L = v ? { trenza: [-0.33, 0.976, -0.56, 0.22], rizos: [0.33, 0.976, -0.56, -0.22], chongo: [-0.33, 0, 0.12, 0.3], corto: [0.34, 0, 0.12, -0.35] } : { chongo: [-1.02, 0, 0, 0.42], trenza: [-0.36, 0, -0.08, 0.16], rizos: [0.33, 0, -0.08, -0.16], corto: [1.02, 0, 0, -0.45] }; for (const id of IDS) casa[id] = L[id]; }
  /** «elige»: los cuatro · «prepara» y «fin»: solo el elegido, al centro */
  function modo(que, quien) {
    grada.visible = que === "elige" && vertical; perchero.visible = que === "prepara"; mesa.visible = que === "fin"; if (que !== "prepara") bata.e.visible = gafas.e.visible = false; lejos.visible = true; escena.visible = que !== "ojos";
    for (const id of IDS) { const a = A[id], solo = que !== "elige"; a.g.visible = !solo || id === quien; if (!solo) { const [x, y, z, g] = casa[id]; a.g.position.set(x, y, z); a.metaGiro = id === quien ? 0 : g; if (que !== a.antes) { a.giro = a.metaGiro; desviste(a); if (id !== quien) pasa(a, "espera"); } } else if (id === quien) { a.g.position.set(0, 0, 0); a.metaGiro = 0; } a.antes = que; }
    if (que === "elige") foco(quien); else { uFoco.value.set(0, 0, 0); for (const id of IDS) A[id].metaLuz = 1; }
  }
  function foco(quien) { for (const id of IDS) { A[id].metaLuz = !quien ? 0.92 : id === quien ? 1.06 : 0.5; A[id].metaGiro = id === quien ? 0 : casa[id][3]; } const p = quien ? A[quien].g.position : null; focoMeta.set(p ? p.x : 0, 0, p && p.y < 0.1 ? p.z : 0); }
  const focoMeta = V();

  /** Dónde está su ojo (mundo), un poco abajo del brillo: ahí la pupila es toda oscura. */
  function ojo(a, fuera = V()) { fuera.set(0.0555 - 0.0045, 0.1335 - 0.0055, 0.149).applyQuaternion(a.al.mundo.cabeza).add(a.al.donde.cabeza); return a.g.localToWorld(fuera); }
  function paso(dt, cam) {
    camara = cam; T += dt; uT.value = T; uSolVista.value.copy(SOL).transformDirection(cam.matrixWorldInverse); uFoco.value.lerp(focoMeta, 1 - Math.exp(-dt * 6));
    for (const id of IDS) { const a = A[id]; if (!a.g.visible) continue; for (let r = dt; r > 0; r -= 0.008) { const h = Math.min(r, 0.008); a.vg += (62 * (a.metaGiro - a.giro) - 9.4 * a.vg) * h; a.giro += a.vg * h; } a.g.rotation.y = a.giro; const l = a.luz.value, k = 1 - Math.exp(-dt * 7), m = a.metaLuz; l.r += (m * (m < 0.7 ? 0.72 : 1) - l.r) * k; l.g += (m * (m < 0.7 ? 0.86 : 1) - l.g) * k; l.b += (m * (m < 0.7 ? 1.25 : 1) - l.b) * k; a.g.updateMatrixWorld(true); a.actor.avanzar(dt, null); }
  }
  acomoda(false); modo("elige", null);
  return { escena, A, IDS, paso, modo, foco, acomoda, pasa, desviste, viste, cuelgaTodo, ojo, get vertical() { return vertical; }, DURA: { pelo: 1.35, bata: 1.75, lentes: 1.35, listo: 0.9 }, donde: { bata: V(PERCHERO.x + 0.04, 0.42, 0.05), lentes: GANCHO }, quieto, renderer };
}
