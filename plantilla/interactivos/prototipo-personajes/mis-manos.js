// Mis manos, vistas desde mis ojos. La mano es de C (manos/personaje.js); cuándo se hace transparente lo decide la regla de A (kit/mano-clara.js).
// Aquí solo se dice dónde va cada una: la derecha sostiene el hilo y la izquierda pone la liga. Todo en metros; la cámara calca la del agua de E.
import * as THREE from "three";
import { crearManos, registrarMano } from "../kit/manos.js";
import { vestirMano } from "../manos/personaje.js";
import { uSolVista } from "../kit/npr.js";

registrarMano("personaje", { url: "manos/personaje.glb", aspecto: "propio", posturas: { pellizco: "pellizcar", "puño": "apretar", palma: "recorrer", dos_dedos: "pellizcar", punta: "pellizcar", lapiz: "cerillo" } });
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), OJO = 0.7, SOL = V(-0.55, 0.9, 0.75).normalize(), CM = 1 / (Math.PI * 1.29 * 1.29), TAMANO = 0.62;

export async function crearMisManos({ renderer, cargador, lienzo, quieto = false }) {
  const escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(20, 1, 0.05, 3); let P = null, manos = [], persona = undefined, t = 0, desde = 0, estilo = "suave", fase0 = "", E = null;
  escena.add(new THREE.HemisphereLight(0xffffff, 0x35507a, 2.2)); const sol = new THREE.DirectionalLight(0xffffff, 2.4); sol.position.copy(SOL); escena.add(sol);
  /** persona: uno de los cuatro, o null para las manos de siempre */
  async function viste(id) {
    if (persona === id) return; for (const m of manos) m.M.raiz.removeFromParent(); persona = id; manos = [];
    for (const lado of ["der", "izq"]) {
      let U = null; const M = crearManos({ escena, renderer, cargador, lado, particulas: 0, escala: TAMANO, ...(id ? { modelo: "personaje", vestir: (_m, u) => { U = u; return null; } } : {}) }); await M.cargar(); M.raiz.scale.set(lado === "izq" ? -TAMANO : TAMANO, TAMANO, TAMANO);
      const W = id ? vestirMano(M.raiz, { persona: id, prenda: "bata", estilo, lienzo }) : null; manos.push({ M, W, U: () => U, s: lado === "der" ? 1 : -1, p: V(0, -0.3, 0), v: V(), postura: "", q: new THREE.Quaternion() });
    }
    M0();
  }
  const M0 = () => { for (const m of manos) { m.M.hayQueVer(loQueSeVe, camara); m.M.mostrar(m.W ? "base" : "pellizcar"); } };
  const postura = (m, n) => { if (m.postura === n) return; m.postura = n; const k = m.W ? n : ({ hilo: "pellizcar", base: "recorrer" })[n] || n; m.M.pose(k); m.W?.posar(n); };

  /** Lo que importa en este paso: la escala junto al agua (o junto a la liga), la superficie y lo que está bajo el dedo. */
  function loQueSeVe() {
    if (!P || E !== "agua") return null; const x = P.T.x / 100, pone = P.fase.startsWith("liga"), y = (pone ? P.T.liga * CM : P.T.nivel) / 100, L = [{ de: [x - 0.008, y - 0.017, 0.0146], a: [x - 0.008, y + 0.017, 0.0146], radio: 0.012, lee: true }, { de: [x + 0.006, y - 0.017, 0.0146], a: [x + 0.006, y + 0.017, 0.0146], radio: 0.012, lee: true }, { x, y: P.T.nivel / 100, z: 0.0129, radio: 0.012 }];
    if (P.dedo) L.push({ x: (P.cam.x + (P.dedo[0] - P.vista.ox) / P.k) / 100, y: (P.cam.y + (P.vista.oy - P.dedo[1]) / P.k) / 100, z: 0, radio: 0.008 }); return L;
  }
  /** La cámara de three, igual a la del agua: el ojo a 70 cm, mirando de frente a (cam.x, cam.y), que cae en el punto (ox, oy). */
  function calca() { const { W, H, k, cam, vista } = P; camara.fov = 2 * Math.atan(H / k / 2 / 70) * 180 / Math.PI; camara.aspect = W / H; camara.position.set(cam.x / 100, cam.y / 100, OJO); camara.quaternion.identity(); camara.setViewOffset(W, H, W / 2 - vista.ox, H / 2 - vista.oy, W, H); camara.updateMatrixWorld(); }
  const enMundo = (px, py, z, f) => { const s = (0.7 - z) / 0.7; return f.set((P.cam.x + (px - P.vista.ox) / P.k) / 100 * 1, (P.cam.y + (P.vista.oy - py) / P.k) / 100, z).sub(camara.position).multiplyScalar(1).add(camara.position).setZ(z).lerp(camara.position.clone().setZ(z), 1 - s); };
  const meta = V(), de = V(), eje = V(), a = V(), ABAJO = V(0, -1, 0);

  function paso(dt) {
    if (!P || !manos.length) return; t += dt; calca(); uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
    if (P.fase !== fase0) { fase0 = P.fase; } const s = t - desde, T = P.T, mira = E === "presenta";
    for (const m of manos) {
      const l = m.s; let ajuste = 15, gira = 0, conEje = false;
      if (mira) {      // primero me veo las manos: suben, se voltean, se cierran y se abren
        const u = Math.min(1, s / 0.7), cx = P.vista.ox + l * Math.min(P.W * 0.23, 190), cy = P.vista.oy + (P.vista.abajo - P.vista.arriba) * 0.14; enMundo(cx, cy, 0.02, meta); if (u < 0.05) meta.y -= 0.25; meta.y += 0.003 * Math.sin(s * 2.4 + l);
        de.set(0.34 * l, -0.93, 0.12); gira = l * (s < 1.15 ? -0.25 : s < 2.1 ? Math.PI * 0.9 : -0.25); postura(m, s > 2.15 && s < 2.5 ? "apretar" : "base");
      } else if (l > 0) {      // la derecha, con el hilo; cuando ya se hundió, se quita
        const sostiene = /^(liga|baja)/.test(P.fase); if (sostiene) { meta.set((T.x - Math.sin(T.giro) * (P.mano - T.y)) / 100, P.mano / 100, 0); de.set(0.86, 0.06, 0.32); conEje = true; ajuste = 26; } else { enMundo(P.W + 260, P.vista.arriba - 60, 0.03, meta); de.set(0.86, 0.1, 0.3); } postura(m, sostiene ? "hilo" : "base");
      } else {      // la izquierda pone la liga; si nadie la jala, espera a un lado
        const pone = P.fase.startsWith("liga"), jala = P.dedo && P.dedo[2] === "liga"; if (pone) meta.set((T.x - 1.46 - (jala ? -0.12 : 1.5)) / 100, (T.liga * CM - (jala ? 0 : 0.5)) / 100, jala ? 0.004 : 0.016); else enMundo(-240, P.H * 0.9, 0.03, meta); de.set(-0.8, -0.5, 0.28); postura(m, pone ? "pellizcar" : "base"); ajuste = jala ? 30 : 13;
      }
      de.normalize(); if (!quieto) meta.y += 0.0004 * Math.sin(t * 1.7 + l); for (let r = dt; r > 0; r -= 0.006) { const h = Math.min(r, 0.006); m.v.addScaledVector(a.copy(meta).sub(m.p), ajuste * ajuste * h).multiplyScalar(Math.exp(-2 * 0.78 * ajuste * h)); m.p.addScaledVector(m.v, h); } if (quieto) m.p.copy(meta);
      const q = conEje && m.W ? m.M.orientarEje(camara, ABAJO, de) : m.M.orientarDesde(camara, de, gira); m.q.slerp(q, 1 - Math.exp(-dt * 9)); m.M.colocar(m.p, m.q);
      if (m.W) { m.M.raiz.quaternion.copy(m.q); m.M.raiz.position.copy(m.p).sub(a.copy(conEje || m.postura === "pellizcar" ? m.M.agarre(m.postura) : V(0, 0.08, 0)).multiply(m.M.raiz.scale).applyQuaternion(m.q)); }
      m.M.paso(dt); if (m.W) { m.W.brazo(eje.copy(m.p).addScaledVector(de, 0.5)); m.W.paso(dt); m.W.clara(m.U()?.uClara.value ?? 0); }
    }
  }
  return { escena, camara, viste, paso, pon(p) { P = p; }, etapa(e) { E = e; desde = t; if (e === "presenta") for (const m of manos) { m.p.set(0.1 * m.s, -0.2, 0.02); m.v.set(0, 0, 0); m.M.mostrar(m.W ? "base" : "pellizcar"); m.postura = ""; } }, estilo(n) { estilo = n; for (const m of manos) m.W?.estilo(n); },
    clara: () => manos.map((m) => +(m.W ? m.U()?.uClara.value ?? 0 : m.M.ver?.().clara ?? 0).toFixed(2)), manos: () => manos, get persona() { return persona; } };
}
