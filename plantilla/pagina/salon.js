// El salón: lo que aparece cuando la cámara retrocede. Se baja aparte (import() en pagina.js) y no existe hasta que hace falta.
// Medidas en el mundo del inicio; dentro de cada alumno, en su propio espacio (mide 1 de alto).
import * as THREE from "three";
import { uSolVista, materialNPR, contornoTinta, juntar } from "../interactivos/kit/npr.js";
import { crearAlumno } from "./alumno.js";
import { crearActor, actoMicroscopio, actoMatraz, actoBalanza, actoCuaderno } from "./actuacion.js";
import { PERSONAS } from "./personas.js";
import { claro, graduar } from "./graduacion.js";
import { caja, palo, torno, pinta, V, NACE } from "./formas.js";
import { crearCuarto, S, PISO, MESA, REPISA } from "./cuarto.js";
import { crearSecretos } from "./secretos.js";
import { suave, limitar, azar } from "./ritmo.js";

export { REPISA };
const metal = "#b9c6d3";
export const ENCUADRE = { x: 0.03, y: -0.47, ancho: 3.3, alto: 3.3, el: 0.2 };
//                 quién, dónde está parado, hacia dónde ve y qué lámpara le toca
const LUGARES = { chongo: { x: -1.0, z: 1.38, giro: 1.12, semilla: 2, zona: "izq" }, trenza: { x: -0.36, z: 0.68, giro: 0.18, semilla: 5, zona: "izq" }, rizos: { x: 0.36, z: 0.68, giro: -0.12, semilla: 9, zona: "der" }, corto: { x: 1.03, z: 1.42, giro: -1.08, semilla: 14, zona: "der" } };
/** El viaje prende una lámpara tras otra: estante, izquierda, derecha y al final el cuarto entero. */
export const LAMPARAS = [[0.10, 0.1], [0.25, 0.06], [0.33, 0.07], [0.56, 0.16]];

/** Lo que se horneó en Blender para el cuarto (horno/laboratorio.py). */
const MAPAS = ["frente", "luz", "sol", "cielo", "arboles", "patio"];
/** El atardecer de la maqueta: cuánto tarda en llegar, cuánto se queda y cuánto tarda en volver el día. */
const OCASO = { llega: 2.6, dura: 9, vuelve: 4 };

const sinCable = (g) => { const f = []; g.updateMatrixWorld(true); g.getObjectByName("micro_base").traverse((o) => { if (o.isMesh && new THREE.Box3().setFromObject(o).min.z < -0.2) f.push(o); }); f.forEach((o) => o.removeFromParent()); };

/** Los instrumentos de la mesa también se prenden con su lámpara: el material del kit, con la luz del cuarto encima. */
function aLaLuz(o, luz) {
  const m = o.material, c = m.clone(), ve = NACE("max(uCuarto.r, uCuarto.b)");
  // el vidrio multiplica lo de atrás: sin luz no lo cambia (si se apagara, quedaría negro)
  const fin = m.defines?.VIDRIO ? `gl_FragColor.rgb = mix(vec3(1.0), gl_FragColor.rgb, ${ve});` : `gl_FragColor.rgb *= sqrt(uCuarto); gl_FragColor${m.transparent ? ".a" : ""} *= ${ve};`, con = (s) => "uniform vec3 uCuarto;\n" + s.slice(0, s.lastIndexOf("}")) + `  ${fin}\n}`;
  if (m.fragmentShader) { c.uniforms = { ...m.uniforms, uCuarto: luz }; c.fragmentShader = con(m.fragmentShader); } else c.onBeforeCompile = (s) => { s.uniforms.uCuarto = luz; s.fragmentShader = con(s.fragmentShader); };      // los grabados planos los pinta three
  o.material = c;
}
const respira = () => new Promise((r) => setTimeout(r));      // entre pieza y pieza, para que el inicio no se trabe mientras se arma

export async function crearSalon({ E, perfil, cargador, R, C, actores: estante = [], manguera }) {
  const grupo = new THREE.Group(); grupo.visible = false; E.add(grupo); const { updateMatrixWorld } = grupo; grupo.updateMatrixWorld = (f) => { if (grupo.visible) updateMatrixWorld.call(grupo, f); };      // escondido, el salón no recalcula dónde está cada cosa (three sí lo hace)
  const tinta = perfil.tinta, base = new URL("./modelos/", import.meta.url).href, imagenes = new THREE.TextureLoader(), bajanMapas = Promise.all(MAPAS.map((n) => imagenes.loadAsync(`${new URL("./horneado/", import.meta.url).href}${n}.webp`)));
  const [alumnos, micro, balanza, matraz, estereoscopio, mechero, probeta] = await Promise.all(["alumnos", "microscopio", "balanza", "matraz", "estereoscopio", "mechero", "probeta"].map((n) => cargador.loadAsync(`${base}${n}.glb`)));
  const mapas = Object.fromEntries((await bajanMapas).map((t, i) => { t.flipY = false; t.anisotropy = 4; if (MAPAS[i] !== "sol") t.colorSpace = THREE.SRGBColorSpace; return [MAPAS[i], t]; }));
  const cuarto = crearCuarto({ tinta, mapas }), { zonas, arma } = cuarto; grupo.add(cuarto.grupo);

  await respira(); const secretos = crearSecretos({ zonas, arma, tinta: tinta.value }); for (const k of secretos) { await respira(); for (let i = 0; i < 60; i++) k.manta.cuadro(1 / 24, { fuerza: 0, semilla: 0 }); }

  // ---- las herramientas de la mesa, en versión ligera
  /** Pinta un modelo y junta lo que no se mueve; móviles: nodos que se animan aparte. */
  function herramienta(g, moviles, quitar = [], luz) {
    for (const n of quitar) g.getObjectByName(n)?.removeFromParent();
    const M = new Map(moviles.map((n) => [g.getObjectByName(n), n])), cuerpo = (o) => { for (; o; o = o.parent) if (M.has(o)) return o; return null; }, L = []; g.traverse((o) => o.isMesh && L.push(o));
    for (const m of L) { m.material = materialNPR(m.material, perfil); if (["toon", "metal", "coral"].includes(m.material.userData.tipo) && !m.material.transparent) { m.geometry.computeBoundingSphere(); if (m.geometry.boundingSphere.radius > 0.022) contornoTinta(m, 0.0013, perfil); } }      // en lo chico la tinta no llega a medio píxel
    juntar(g, { cuerpoDe: cuerpo }); if (luz) g.traverse((o) => { if (o.isMesh) aLaLuz(o, luz); }); return Object.fromEntries([...M].map(([o, n]) => [n, o]));
  }

  // la maqueta del estante guarda otra sorpresa: al tocarla aquí, atardece en el cuarto y se abre la entrada a Historia
  const maqueta = estante.find((A) => A.maqueta); if (maqueta) { maqueta.raiz.updateWorldMatrix(true, true); secretos.push({ id: "tenochtitlan", especial: true, manta: maqueta.manta, caja: new THREE.Box3().setFromObject(maqueta.caja), avanzar() {} }); }

  // las del estante: de lejos se cambian por estas (escena.js decide cuándo)
  const ligeros = { microscopio: micro, balanza, estereoscopio, mechero, probeta };
  for (const A of estante) if (!A.maqueta) {
    await respira();
    const g = ligeros[A.def.id].scene.clone(true); if (A.def.id === "microscopio") sinCable(g); if (A.def.id === "mechero") g.add(manguera());
    const partes = herramienta(g, ["probeta_liquido", "probeta_menisco", "balanza_soporte_platillo"].filter((n) => g.getObjectByName(n)), [...(A.def.quitar || []), ...(A.def.id === "mechero" ? A.def.sueltos : [])]);
    for (const n of ["probeta_liquido", "probeta_menisco"]) { const o = g.getObjectByName(n); if (!o) continue; if (n.endsWith("liquido")) o.scale.y = 0.72; else o.position.y = 0.012 + (o.position.y - 0.012) * 0.72; o.traverse((k) => { if (k.isMesh) { k.material = k.material.clone(); k.material.uniforms = { ...k.material.uniforms, uSol: uSolVista, uColor: { value: new THREE.Color(n.endsWith("liquido") ? "#e8308f" : "#ff86c2") }, uOpacidad: { value: 0.82 } }; } }); }
    if (A.def.id === "probeta") graduar(g);
    const c = new THREE.Group(); c.add(g); c.scale.setScalar(A.def.escala); g.position.y = A.caja?.children[0].position.y ?? 0; c.visible = false; c.partes = partes; c.tinta = []; c.traverse((o) => { if (o.isMesh && o.material.side === THREE.BackSide) c.tinta.push(o); }); A.raiz.add(c); A.ligero = c;
  }

  // ---- los alumnos
  const actores = {};
  function alumno(id, crea) {
    const L = LUGARES[id], P = PERSONAS[id], A = crearAlumno(alumnos, P, { tinta: tinta.value, luz: zonas[L.zona].luz }), g = new THREE.Group(); g.position.set(L.x, PISO, L.z); g.rotation.y = L.giro; g.scale.setScalar(S * P.alto); g.add(A.grupo); zonas[L.zona].grupo.add(g);
    const mesa = 0.335 / P.alto, a = crearActor(A, crea(A, g, mesa, zonas[L.zona].luz), { semilla: L.semilla, fase: azar(L.semilla) * 1.5 }); a.g = g; g.updateMatrixWorld(true); actores[id] = a;
  }
  const lugarDe = (g, id, y = 0.75) => g.worldToLocal(V(LUGARES[id].x, PISO + y * S, LUGARES[id].z));

  await respira();
  alumno("chongo", (A, g, T, luz) => {
    const m = micro.scene, e = 1.07, z = 0.33, caj = new THREE.Group();
    sinCable(m);
    const N = herramienta(m, ["micro_tornillo_macro", "micro_platina"], ["micro_aceite", "micro_caja_laminillas", "micro_papel_seda", "micro_funda", "clavija", "micro_cremallera", "micro_pinon", "micro_objetivo_100x"], luz);
    caj.add(m); caj.scale.setScalar(e); caj.rotation.y = Math.PI; caj.position.set(0.05, T, z); g.add(caj);
    const q0 = N.micro_tornillo_macro.quaternion.clone(), y0 = N.micro_platina.position.y, q = new THREE.Quaternion(), X = V(1, 0, 0);
    return actoMicroscopio(A, { ocular: V(0.05, T + 0.332 * e, z - 0.11 * e), perilla: V(0.05 - 0.078 * e, T + 0.09 * e, z + 0.022 * e), mesa: T, orilla: z - 0.21 }, { alGirar: (v) => { N.micro_tornillo_macro.quaternion.copy(q0).multiply(q.setFromAxisAngle(X, v)); N.micro_platina.position.y = y0 + 0.004 * Math.sin(v * 0.5); } });
  });
  await respira();
  alumno("trenza", (A, g, T, luz) => {
    const m = matraz.scene, o = new THREE.Group(), e = 1.42; herramienta(m, ["matraz_liquido"], [], luz); o.add(m); m.scale.setScalar(e); g.add(o);
    const liq = m.getObjectByName("matraz_liquido"), tono = { value: new THREE.Color() }; liq.scale.y = 0.5; liq.traverse((k) => { if (k.isMesh) { k.material = k.material.clone(); k.material.uniforms = { ...k.material.uniforms, uSol: uSolVista, uColor: tono, uOpacidad: { value: 0.88 }, uCuarto: luz }; k.renderOrder = 3; } });
    const gotero = arma(g, [torno([[0, 0], [0.003, 0], [0.0045, 0.02], [0.0075, 0.028], [0.0075, 0.075], [0, 0.075]], "#dff1f6", 0, 0, 0, 10), torno([[0.0105, 0.068], [0.0105, 0.082], [0.014, 0.092], [0.0145, 0.106], [0.009, 0.12], [0, 0.123]], "#E8573F", 0, 0, 0, 12)], "izq");
    const gota = new THREE.Mesh(pinta(new THREE.SphereGeometry(0.0062, 8, 7), "#3D7DE0"), zonas.izq.pintura); g.add(gota); const tonos = ["#36b8e8", "#5b6cf0", "#b04be0", "#ef4f9a", "#ff8a3c"].map((c) => new THREE.Color(c));
    return actoMatraz(A, { mesa: T, orilla: 0.12, cuello: 0.103 * e }, { matraz: o, gotero, alCambiar(c, iz, ix, cae) {
      const k = limitar(c, 0, 0.999) * 4, i = Math.floor(k); tono.value.lerpColors(tonos[i], tonos[i + 1], suave((k - i - 0.3) / 0.4)); liq.rotation.set(-ix * 0.8, 0, -iz * 0.8);
      gota.visible = cae >= 0; if (cae >= 0) { gota.position.copy(gotero.position); gota.position.y -= 0.01 + 0.075 * cae * cae; gota.scale.setScalar(Math.min(1, cae * 5)); }
    } });
  });
  await respira();
  alumno("rizos", (A, g, T, luz) => {
    const m = balanza.scene, e = 0.86, z = 0.235, caj = new THREE.Group(); m.updateMatrixWorld(true);
    const N = herramienta(m, ["balanza_brazo", "balanza_jinete_10g", "balanza_soporte_platillo"], ["balanza_espatula", "balanza_frasco_sal", "balanza_vidrio_reloj", "balanza_amortiguador"], luz); caj.add(m); caj.scale.setScalar(e); caj.rotation.y = Math.PI; caj.position.set(0, T, z); g.add(caj);
    const j0 = N.balanza_jinete_10g.position.clone(), s0 = N.balanza_soporte_platillo.position.y, q0 = N.balanza_brazo.quaternion.clone(), q = new THREE.Quaternion(), Z = V(0, 0, 1);
    const vaso = arma(N.balanza_soporte_platillo, [torno([[0, 0], [0.026, 0], [0.028, 0.004], [0.028, 0.038], [0, 0.038]], "#3f8fd6", 0, 0, 0, 16), torno([[0.0285, 0.038], [0.0285, 0.062], [0.032, 0.066], [0.029, 0.067], [0.026, 0.062], [0.026, 0.038]], "#d5e8f1", 0, 0, 0, 16)], "der"); vaso.position.copy(N.balanza_soporte_platillo.worldToLocal(m.localToWorld(V(-0.14, 0.162, 0))));
    return actoBalanza(A, { mesa: T, orilla: 0.12, brazo: { x0: 0.02, x1: -0.14, y: T + 0.1 * e, z: z - 0.018 * e, fiel: -0.175 } }, { alMover(j, r) { N.balanza_jinete_10g.position.x = j0.x + j * 0.18; N.balanza_brazo.quaternion.copy(q0).multiply(q.setFromAxisAngle(Z, r)); N.balanza_soporte_platillo.position.y = s0 - r * 0.14; } });
  });
  await respira();
  alumno("corto", (A, g, T) => {
    const Z = 0.23, SENTADO = 0.085, neg = "#2f3947", az = "#3D7DE0", rueda = (x) => [pinta(new THREE.TorusGeometry(0.158, 0.011, 5, 26).rotateY(Math.PI / 2).translate(x, 0.165, -0.035), neg), pinta(new THREE.TorusGeometry(0.128, 0.0045, 3, 20).rotateY(Math.PI / 2).translate(x * 1.09, 0.165, -0.035), metal), ...Array.from({ length: 9 }, (_, i) => { const a = i * Math.PI * 2 / 9; return palo(V(x, 0.165, -0.035), V(x, 0.165 + 0.152 * Math.cos(a), -0.035 + 0.152 * Math.sin(a)), 0.0022, "#cfdae4", 4); }), pinta(new THREE.CylinderGeometry(0.02, 0.02, 0.022, 12).rotateZ(Math.PI / 2).translate(x, 0.165, -0.035), az)];
    arma(g, [...rueda(0.158), ...rueda(-0.158), caja(0, 0.236, 0.0, 0.25, 0.026, 0.2, neg), caja(0, 0.37, -0.118, 0.24, 0.2, 0.018, az), ...[1, -1].flatMap((s) => [palo(V(s * 0.125, 0.24, -0.118), V(s * 0.125, 0.5, -0.13), 0.008, metal), palo(V(s * 0.125, 0.5, -0.13), V(s * 0.125, 0.505, -0.18), 0.011, neg), palo(V(s * 0.11, 0.236, 0.1), V(s * 0.075, 0.05, 0.19), 0.007, metal), caja(s * 0.06, 0.044, 0.2, 0.09, 0.012, 0.09, neg), pinta(new THREE.TorusGeometry(0.026, 0.009, 5, 10).rotateY(Math.PI / 2).translate(s * 0.115, 0.035, 0.12), neg)])], "der");
    arma(g, [caja(0, T + 0.006, Z, 0.23, 0.012, 0.165, "#E8573F"), caja(0.056, T + 0.0125, Z, 0.106, 0.006, 0.152, "#eef4fa"), caja(-0.056, T + 0.0125, Z, 0.106, 0.006, 0.152, "#fbfdff"), ...Array.from({ length: 5 }, (_, i) => caja(0.056, T + 0.0158, Z + 0.05 - i * 0.022, 0.08 - 0.012 * (i % 3), 0.0012, 0.003, "#6f86b8")), ...Array.from({ length: 3 }, (_, i) => caja(-0.05, T + 0.0158, Z + 0.05 - i * 0.022, 0.07, 0.0012, 0.003, "#6f86b8"))], "der");
    const lapiz = arma(g, [pinta(new THREE.CylinderGeometry(0.0062, 0.0062, 0.115, 6).translate(0, 0.012, 0), "#F2B632"), pinta(new THREE.ConeGeometry(0.0062, 0.02, 6).rotateX(Math.PI).translate(0, -0.055, 0), "#f0d2a8"), pinta(new THREE.CylinderGeometry(0.0066, 0.0066, 0.014, 6).translate(0, 0.076, 0), "#E8505B")], "der");
    return actoCuaderno(A, { mesa: T, orilla: 0.12, vecino: lugarDe(g, "rizos") }, { lapiz, sentado: SENTADO });
  });

  // ---- tiempo
  const cabeza = (id, y = 0.13) => { const a = actores[id]; return a.g.localToWorld(a.alumno.donde.cabeza.clone().add(V(0, y, 0))); };
  let t = 0, antes = "", oye = "corto", z = [0, 0, 0, 0], meta = z, tarde = 0, ocaso = -1; const saludo = {};
  function avanzar(dt) {
    t += dt; if (z.some((v, i) => v !== meta[i])) { const h = Math.min(dt, 1 / 40) / 0.9; pon(z.map((v, i) => { const a = Math.sqrt(v), d = Math.sqrt(meta[i]) - a; return Math.abs(d) <= h ? meta[i] : (a + Math.sign(d) * h) ** 2; })); } cuarto.avanzar(dt, t); for (const k of secretos) k.avanzar(dt); if (ocaso >= 0) { ocaso += dt; const { llega, dura, vuelve } = OCASO; tarde = limitar(Math.min(ocaso / llega, (llega + dura + vuelve - ocaso) / vuelve)); if (ocaso > llega + dura + vuelve) ocaso = -1; cuarto.prender(z, suave(tarde)); }
    const c = actores.chongo; c.foco = null;
    if (c.momento === "cuenta" && antes !== "cuenta") oye = c.r(8) > 0.35 ? "corto" : "trenza";                       // casi siempre a quien tiene enfrente: así se le ve la cara
    const foco = c.momento === "cuenta" || c.momento === "hallazgo" ? c.g.worldToLocal(cabeza(oye)) : null;
    for (const id in actores) actores[id].avanzar(dt, id === "chongo" ? foco : null);
    if (c.momento !== antes) {      // descubre algo: los demás voltean, cada quien a su tiempo y no siempre todos
      if (c.momento === "hallazgo") for (const [id, tarda] of [["trenza", 0.5], ["corto", 1.0], ["rizos", 1.7]]) if (id !== "rizos" || c.r(tarda) > 0.45) { const a = actores[id]; a.llamar(a.g.worldToLocal(cabeza("chongo")), tarda); }
      antes = c.momento;
    }
  }
  /** Le toca ver a alguien (una sola vez cada tanto, aunque el dedo vaya y venga). */
  function saluda(id, punto, tarda) { if (t - (saludo[id] ?? -99) < 25) return; saludo[id] = t; const a = actores[id]; a.llamar(a.g.worldToLocal(punto.clone()), tarda); }
  /** Por dónde va el viaje, de 0 a 1. Cada lámpara tarda 0.9 s en prender o apagar aunque se baje de golpe, parejo para el ojo y sin adelantar en un trabón; «ya»: sin animar. */
  function prender(p, ya) { meta = LAMPARAS.map(([a, l]) => suave((p - a) / l)); if (ya) pon(meta); }
  function pon(n) {
    const antesZ = z; z = n; grupo.visible = z[0] > 0; claro.value = z[0]; cuarto.prender(z, suave(tarde));
    if (z[1] > 0.4 && antesZ[1] <= 0.4 && C) saluda("trenza", C.position, 0.25);                                       // recibe a la cámara con una mirada breve
    if (z[2] > 0.4 && antesZ[2] <= 0.4) saluda("rizos", V(0.9, 0.9, 1.6), 0.2);                                         // voltea a la lámpara que se acaba de prender
  }
  /** Se toca una manta. «asoma»: todavía no está lista · «destapa»: la maqueta; atardece un rato y luego vuelve la mañana. */
  function tocar(id) {
    const k = secretos.find((q) => q.id === id); if (!k) return null;
    if (k.especial) { if (ocaso >= 0) return null; if (k.manta?.puesta) k.manta.jalar(1); ocaso = 0; return "destapa"; }
    if (!k.manta.puesta) return null;
    if (k.manta.alzada) return null; k.manta.asomar(id === "telescopio" ? 0.3 : 0.12); return "asoma";
  }
  // lo que entra con las otras lámparas se funde encima del estante, que ya está prendido
  const encima = new Set([zonas.izq.grupo, zonas.der.grupo, zonas.fondo.grupo]), funde = (o, k) => { k ||= encima.has(o); if (o.isMesh && !o.material.transparent) { Object.assign(o.material, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }); if (k) o.renderOrder ||= 1; } for (const h of o.children) funde(h, k); };
  funde(grupo, false);
  const nuevos = [grupo, ...estante.flatMap((A) => A.ligero || [])], faltan = [];
  avanzar(1 / 60); prender(0, true); if (R) for (const g of nuevos) await R.compileAsync(g, C, E);      // que no se trabe al aparecer
  for (const g of nuevos) g.traverse((o) => { if (o.isMesh) faltan.push(o); });
  /** Justo antes de cada cuadro de la portada, estrena unas pocas mallas en un solo punto de la esquina: la tarjeta de video ya las tiene cuando de verdad se ven. */
  function estrenar() {
    if (!faltan.length) return; const fin = performance.now() + 4; R.setScissor(0, 0, 1, 1); R.setScissorTest(true);
    for (let i = 0; i < 3 && faltan.length && performance.now() < fin; i++) { const o = faltan.pop(), { visible, frustumCulled } = o; o.visible = true; o.frustumCulled = false; R.render(o, C); o.visible = visible; o.frustumCulled = frustumCulled; }
    R.setScissorTest(false);
  }
  return { grupo, get tarde() { return tarde; }, /** cuánta luz hay detrás de los textos */ get luz() { return Math.max(z[3], 0.55 * Math.max(z[1], z[2])); }, estrenar, get faltan() { return faltan.length; }, avanzar, prender, actores, cabeza, secretos, tocar };
}
