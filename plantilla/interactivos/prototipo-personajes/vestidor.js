// El vestidor: los cuatro alumnos en su laboratorio, vistos desde afuera. Aquí platican, saludan, caminan (o ruedan) al perchero, se preparan y reaccionan al final.
// Medidas: cada alumno mide 1 de alto; +X es su izquierda y ve hacia +Z.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { crearAlumno } from "../../pagina/alumno.js";
import { crearActor, pon, MANO, NEUTRA } from "../../pagina/actuacion.js";
import { PERSONAS } from "../../pagina/personas.js";
import { suave, limitar, ruido, mezcla } from "../../pagina/ritmo.js";
import { V, caja, palo, torno, pinta } from "../../pagina/formas.js";
import { crearLugar, ALTO_MESA, SOL } from "./lugar.js";
import { crearAspecto } from "./aspectos.js";
import { crearBata } from "./bata.js";
import { crearAro, crearCristal, crearMelena, crearLiga } from "./suelto.js";
import { crearGestos } from "./gestos.js";

export { PERSONAS };
export const COMO = { chongo: "Cabello negro largo y suéter amarillo", trenza: "Cabello castaño largo y suéter morado", rizos: "Cabello rizado, lentes y suéter verde", corto: "Cabello corto, silla de ruedas y suéter rojo" };
const IDS = ["chongo", "trenza", "rizos", "corto"], LADOS = [1, -1];
/** Dónde está cada quien: [x, z, giro]. Atrás, recargados en la mesa; adelante, en un banco y en su silla. */
export const CASA = { trenza: [-0.235, -0.44, 0.10], rizos: [0.24, -0.40, -0.20], chongo: [-0.545, 0.20, 0.55], corto: [0.545, 0.22, -0.50] };
/** Por dónde camina cada quien hasta el perchero, sin atravesar a los demás ni a la mesa. */
const PASOS = { trenza: [[-0.62, -0.36]], rizos: [[-0.02, -0.06], [-0.66, -0.26]], chongo: [[-0.80, 0.16]], corto: [[0.15, 0.62], [-0.70, 0.60]] };

/** Lo que aparece aparte (el cabello recogido, los lentes): encogido hacia «ancla» y corrido. */
const pieza = (ancla = V()) => ({ uAncla: { value: ancla }, uK: { value: 1 }, uMueve: { value: V() } });

export async function crearVestidor({ renderer = null, cargador, quieto = false, aspecto = "mano", carga }) {
  const escena = new THREE.Scene(), [gltf, L] = await Promise.all([cargador.loadAsync(new URL("alumnos-textura.glb", import.meta.url).href), crearLugar({ cargador, renderer, ...(carga && { carga }) })]); escena.add(L.grupo); escena.background = new THREE.Color("#5f7fae"); escena.environment = L.entorno; escena.environmentIntensity = 0.75;
  const luz = { uSolV: { value: V() }, uSolC: { value: L.sol.color.clone().multiplyScalar(L.sol.intensity) }, uFondo: { value: new THREE.Color("#3f5870") } };
  const barniz = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.1, clearcoat: 0.3 }), arma = (padre, formas) => { const m = new THREE.Mesh(mergeGeometries(formas), barniz); m.castShadow = m.receiveShadow = true; padre.add(m); return m; };

  // ---- el banco, que se queda en su lugar cuando se levantan
  const banco = new THREE.Group(); escena.add(banco); arma(banco, [torno([[0, 0.222], [0.098, 0.224], [0.108, 0.234], [0.106, 0.246], [0.09, 0.252], [0, 0.254]], "#3D7DE0", 0, 0, 0, 36), ...[0, 1, 2, 3].flatMap((k) => { const a = k * Math.PI / 2 + 0.785, x = Math.cos(a), z = Math.sin(a), b = a + Math.PI / 2; return [palo(V(x * 0.075, 0.23, z * 0.075), V(x * 0.115, 0.006, z * 0.115), 0.008, "#b9c6d3", 12), palo(V(x * 0.1, 0.09, z * 0.1), V(Math.cos(b) * 0.1, 0.09, Math.sin(b) * 0.1), 0.0055, "#b9c6d3", 10)]; })]);

  let T = 0, camara = { position: V(0, 0.9, 6) }, modoAhora = "";
  // ---- los alumnos
  const A = {}, G = crearGestos({ L, quieto, IDS, A, camara0: (a) => { const o = V().copy(camara.position); return a.g.worldToLocal(o); } });
  for (const id of IDS) {
    const P = PERSONAS[id], recoge = P.pelo !== "corto", al = crearAlumno(gltf, { ...P, extras: [...(P.extras || []).filter((x) => x !== "goggles"), ...(recoge ? [`pelo_suelto_${P.pelo}`, `pelo_atado_${P.pelo}`] : []), "goggles", "bata"] });
    const g = new THREE.Group(); g.scale.setScalar(P.alto); g.add(al.grupo); escena.add(g);
    const a = { id, al, g, recoge, silla: null, y0: 0, sienta: id === "corto" || id === "chongo", sentado: id === "corto" || id === "chongo" ? 1 : 0, giro: 0, vg: 0, metaGiro: 0, estado: "platica", t: 0, hechos: {}, viaje: null, fase: 0, rapidez: 1 };
    const nuca = V(0, P.pelo === "chongo" ? 0.93 : 0.74, P.pelo === "chongo" ? -0.04 : -0.15), Z = { goggles: pieza(V(0, 0.75, 0.12)) }; if (recoge) { Z[`pelo_suelto_${P.pelo}`] = pieza(P.pelo === "rizos" ? V(0, 0.9, 0.06) : nuca); Z[`pelo_atado_${P.pelo}`] = pieza(P.pelo === "rizos" ? V(0, 0.80, 0) : nuca); }
    a.viste = { uBata: { value: 0 }, uManga: { value: new THREE.Vector2(9, 9) }, uCierra: { value: 0 }, uAsiento: { value: id === "corto" ? 0.256 : 0 } }; al.viste = a.viste; const ponte = crearAspecto(al, aspecto, luz, a.viste, Z); ponte(); for (const n in al.mallas) for (const m of al.mallas[n]) m.userData.alumno = al;
    const suelta = (n) => { const m = al.mallas[n][1], E = Z[n]; return { E, k: 1, pon(k) { E.uK.value = k * (n === "pelo_atado_rizos" ? 1.1 : 1); m.visible = k > 0.03; }, ver(si) { m.visible = si; } }; };      // la diadema va por fuera de los rizos, no hundida entre ellos
    if (recoge) { a.suelto = suelta(`pelo_suelto_${P.pelo}`); a.atado = suelta(`pelo_atado_${P.pelo}`); } a.lentes = suelta("goggles"); a.goggles = crearAro(al, al.mallas.goggles[1], ponte.suelta(), V(0, 0.755, 0.112), 0.30); a.cristal = crearCristal(); al.grupo.add(a.cristal);
    if (P.pelo === "rizos") a.banda = crearAro(al, al.mallas.pelo_atado_rizos[1], ponte.suelta(), V(0, 0.910, 0.143), 0.36, { e: 1.07, hasta: 9, crece: 1.1, ancla: V(0, 0.80, 0) }); else if (recoge) { a.melena = crearMelena(al, al.mallas[`pelo_suelto_${P.pelo}`][1], al.mallas[`pelo_atado_${P.pelo}`][1], ponte.suelta(), P.pelo); a.liga = crearLiga(P.pelo === "chongo" ? "#3D7DE0" : "#9fd6ea"); al.grupo.add(a.liga); } a.puesta = al.mallas.bata[1]; a.bata = crearBata(al, a.puesta, ponte.suelta()); a.bata.E.asiento = a.viste.uAsiento.value;
    if (id === "corto") {      // su silla, la misma del salón; las ruedas giran con lo que avanza
      const neg = "#2f3947", az = "#3D7DE0", metal = "#b9c6d3", rueda = (x) => [pinta(new THREE.TorusGeometry(0.158, 0.011, 10, 44).rotateY(Math.PI / 2).translate(x, 0, 0), neg), pinta(new THREE.TorusGeometry(0.128, 0.0045, 8, 36).rotateY(Math.PI / 2).translate(x * 1.09, 0, 0), metal), ...Array.from({ length: 9 }, (_, i) => { const q = i * Math.PI * 2 / 9; return palo(V(x, 0, 0), V(x, 0.152 * Math.cos(q), 0.152 * Math.sin(q)), 0.0026, "#cfdae4", 6); }), pinta(new THREE.CylinderGeometry(0.02, 0.02, 0.022, 16).rotateZ(Math.PI / 2).translate(x, 0, 0), az)];
      a.silla = new THREE.Group(); g.add(a.silla); a.ruedas = LADOS.map((s) => { const r = new THREE.Group(); r.position.set(0, 0.169, -0.035); arma(r, rueda(s * 0.158)); a.silla.add(r); return r; });
      arma(a.silla, [caja(0, 0.236, 0.0, 0.25, 0.026, 0.2, neg), caja(0, 0.37, -0.128, 0.24, 0.2, 0.018, az), ...LADOS.flatMap((s) => [palo(V(s * 0.125, 0.24, -0.128), V(s * 0.125, 0.5, -0.14), 0.008, metal, 12), palo(V(s * 0.125, 0.5, -0.14), V(s * 0.125, 0.505, -0.19), 0.011, neg, 12), palo(V(s * 0.11, 0.236, 0.1), V(s * 0.075, 0.05, 0.19), 0.007, metal, 12), caja(s * 0.06, 0.044, 0.2, 0.09, 0.012, 0.09, neg), pinta(new THREE.TorusGeometry(0.026, 0.009, 8, 18).rotateY(Math.PI / 2).translate(s * 0.115, 0.035, 0.12), neg)])]);
    }
    a.actor = crearActor(al, { sigue: () => ({ nombre: "vive", dura: 1e9 }), vive(actor, _s, _m, M) { a.actor ||= actor; G.vive(a, a.t, M, T); } }, { semilla: 2 + 3.3 * IDS.indexOf(id), fase: IDS.indexOf(id) * 0.7 }); A[id] = a; desviste(a);
  }

  // ---------------------------------------------------------------- mandos
  const pasa = (a, estado) => { a.estado = estado; a.t = 0; a.rapidez = 1; };
  function lentesPuestos(a, si) { a.lentes.ver(si); a.lentes.on = si; a.al.uniformes.uRasgos.value.z = si ? 1 : 0; if (a.al.mallas.lentes) a.al.mallas.lentes[1].visible = !si; }
  function desviste(a) { a.hechos = {}; a.suelto?.pon(1); a.atado?.pon(0); lentesPuestos(a, false); G.sinBata(a); G.sinPeinar(a); }
  function viste(a) { a.hechos = { pelo: 1, bata: 1, lentes: 1 }; a.suelto?.pon(0); a.atado?.pon(1); lentesPuestos(a, true); G.conBata(a); G.peinado(a); }
  a0(); function a0() { banco.position.set(CASA.chongo[0], 0, CASA.chongo[1]); banco.rotation.y = CASA.chongo[2]; }
  /** Llega caminando o rodando a (x, z), por en medio de los puntos que se le den. */
  function ve(a, puntos, giro) { const c = new THREE.CatmullRomCurve3([a.g.position.clone(), ...puntos.map(([x, z]) => V(x, 0, z))], false, "centripetal"); a.viaje = { c, largo: c.getLength(), s: 0, v: 0, giro }; if (quieto) { a.g.position.copy(c.getPoint(1)); a.giro = a.metaGiro = giro; a.viaje = null; a.sentado = a.id === "corto" ? 1 : 0; } }
  const alPerchero = (a) => ve(a, [...PASOS[a.id], [G.sitio(a).x, G.sitio(a).z]], G.sitio(a).giro);
  /** «elige»: los cuatro juntos · «prepara»: el elegido va al perchero · «ojos»: nadie se ve desde afuera · «fin»: el elegido adelante, con las dos probetas; los demás, en su lugar */
  function modo(que, quien) {
    escena.visible = que !== "ojos"; mesa.visible = que === "fin"; L.cerca(que === "elige" ? 1 : 0); if (que === modoAhora && que !== "elige") return; modoAhora = que; const a = A[quien]; for (const id of IDS) A[id].enMesa = que === "fin" && id === quien;
    if (que === "elige" || que === "fin") for (const id of IDS) { const b = A[id], [x, z, g] = CASA[id]; if (que === "fin" && id === quien) continue; b.viaje = null; b.g.position.set(x, 0, z); b.giro = b.metaGiro = g; b.sentado = b.sienta ? 1 : 0; desviste(b); pasa(b, "platica"); }
    if (que === "fin") { a.viaje = null; a.g.position.set(...FIN); a.giro = a.metaGiro = 0; a.sentado = a.silla ? 1 : 0; }
    if (que === "elige") foco(quien); if (que === "prepara") { foco(quien); pasa(a, "va"); alPerchero(a); }
  }
  function foco(quien) { for (const id of IDS) if (!A[id].viaje && modoAhora !== "fin") A[id].metaGiro = id === quien ? CASA[id][2] * 0.35 : CASA[id][2]; G.miran(quien); }

  // ---- la mesa del final, con las dos probetas como quedaron
  const FIN = [0.02, 0, 0.78], mesa = new THREE.Group(); mesa.position.set(FIN[0], 0, FIN[2] - 0.07); mesa.visible = false; escena.add(mesa); arma(mesa, [caja(0, 0.318, 0.42, 1.02, 0.034, 0.27, "#33507f"), caja(0, 0.338, 0.42, 1.03, 0.008, 0.28, "#7fc4ff"), ...[-0.46, 0.46].map((x) => caja(x, 0.15, 0.42, 0.035, 0.3, 0.22, "#22365a"))]);
  const vidrio = (color, base, orilla, fuera = false) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: fuera ? THREE.FrontSide : THREE.DoubleSide, uniforms: { c: { value: new THREE.Color(color) }, b: { value: base }, o: { value: orilla } }, vertexShader: "varying vec3 n, v; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalMatrix * normal; v = -p.xyz; gl_Position = projectionMatrix * p; }", fragmentShader: "uniform vec3 c; uniform float b, o; varying vec3 n, v; void main() { float r = 1.0 - abs(dot(normalize(n), normalize(v))), s = smoothstep(0.93, 0.97, dot(normalize(n), normalize(vec3(-0.75, 0.25, 0.6)))); gl_FragColor = vec4(c + s * 0.5, b + (o - b) * pow(r, 2.2) + s * 0.35);\n#include <colorspace_fragment>\n}" });
  const RT = 0.036, ALTO = 0.33, ml = (v) => 0.014 + v * (ALTO - 0.03) / 100;
  for (const [x, nivel, tipo] of [[0.24, 59, 1], [-0.24, 54, 2]]) {      // la piedra queda a la izquierda de la pantalla, como en la probeta
    const g = new THREE.Group(); g.position.set(-x, 0.342, 0.42); mesa.add(g); const pone = (geo, mat, y, orden) => { const m = new THREE.Mesh(geo, mat); m.position.y = y; m.renderOrder = orden; g.add(m); return m; };
    pone(new THREE.CylinderGeometry(RT * 1.7, RT * 1.85, 0.012, 36), vidrio("#cfe6ff", 0.3, 0.85), 0.006, 1); pone(new THREE.CylinderGeometry(RT * 0.92, RT * 0.92, ml(nivel) - 0.012, 36, 1), vidrio("#25b4ff", 0.62, 0.95, true), (ml(nivel) + 0.012) / 2, 3); pone(new THREE.CircleGeometry(RT * 0.92, 36).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#a5e9ff", transparent: true, opacity: 0.85, depthWrite: false }), ml(nivel), 4);
    pone(new THREE.CylinderGeometry(RT, RT, ALTO, 36, 1, true), vidrio("#cfe6ff", 0.06, 0.8), ALTO / 2 + 0.01, 6); pone(new THREE.TorusGeometry(RT * 1.02, 0.0022, 6, 40).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#ffffff" }), ml(50), 5);
    arma(g, tipo === 1 ? [pinta(new THREE.SphereGeometry(1, 22, 16).scale(0.024, 0.044, 0.022).translate(0, ml(22), 0), "#7d8796")] : [pinta(new THREE.CylinderGeometry(0.0095, 0.0095, 0.09, 14).translate(0, ml(20), 0), "#b8c6d8"), pinta(new THREE.CylinderGeometry(0.019, 0.019, 0.014, 6).translate(0, ml(20) + 0.05, 0), "#dbe6f2")]);
  }

  /** El centro de su pupila (mundo): por ahí se entra y se sale. */
  function pupila(a, fuera = V()) { const { x, y } = a.al.uniformes.uOjos.value; fuera.set(0.0555 + x / 100, 0.1335 + y / 100, 0.149).applyQuaternion(a.al.mundo.cabeza).add(a.al.donde.cabeza); return a.g.localToWorld(fuera); }
  const p0 = V(), p1 = V();
  function camina(a, dt) {
    const v = a.viaje, frena = Math.min(1, (v.largo - v.s) / 0.28 + 0.12), arranca = a.sienta && !a.silla ? limitar((a.t - 0.45) / 0.35) : 1; v.v += ((a.silla ? 0.95 : 0.88) * frena * arranca - v.v) * (1 - Math.exp(-dt * 7)); const antes = v.s; v.s = Math.min(v.largo, v.s + v.v * dt); a.g.position.copy(v.c.getPointAt(v.s / v.largo)); v.c.getTangentAt(Math.min(1, v.s / v.largo), p1);
    const rumbo = Math.atan2(p1.x, p1.z), queda = v.largo - v.s, da = (x) => Math.atan2(Math.sin(x), Math.cos(x)); a.metaGiro = a.giro + da((queda < 0.26 ? v.giro : arranca > 0 ? rumbo : a.giro) - a.giro); a.fase += (v.s - antes) / 0.30 * Math.PI; if (a.ruedas) for (const r of a.ruedas) r.rotation.x += (v.s - antes) / 0.169 / PERSONAS[a.id].alto;
    if (queda < 0.004) { a.viaje = null; a.metaGiro = a.giro + da(v.giro - a.giro); }
  }
  function paso(dt, cam) {
    camara = cam; T += dt; L.paso(dt, cam); luz.uSolV.value.copy(SOL).transformDirection(cam.matrixWorldInverse);
    for (const id of IDS) {
      const a = A[id], dl = dt * a.rapidez; a.t += dl; if (a.viaje) camina(a, dl); if (!a.silla) a.sentado = mezcla(a.sentado, a.sienta && !a.viaje && Math.hypot(a.g.position.x - CASA[id][0], a.g.position.z - CASA[id][1]) < 0.02 && modoAhora !== "prepara" ? 1 : a.sienta && (a.estado !== "va" || a.t > 0.08) && modoAhora === "prepara" && a.estado !== "platica" ? 0 : a.sentado, 1 - Math.exp(-dt * 6));
      for (let r = dl; r > 0; r -= 0.008) { const h = Math.min(r, 0.008); a.vg += (62 * (a.metaGiro - a.giro) - 14 * a.vg) * h; a.giro += a.vg * h; } a.g.rotation.y = a.giro; a.g.updateMatrixWorld(true); a.actor.avanzar(dl, null); G.tras(a, a.t, dl);
    }
  }
  modo("elige", null);
  return { escena, A, IDS, L, G, paso, modo, foco, pasa, desviste, viste, pupila, FIN: V(...FIN), dura: G.dura, donde: G.donde, alumbra: L.alumbra, get T() { return T; } };
}
