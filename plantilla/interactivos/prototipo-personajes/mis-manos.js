// Mis manos, vistas desde mis ojos. La mano es de C (manos/personaje.js); cuándo se hace transparente lo decide la regla de A (kit/mano-clara.js).
// Aquí solo se dice dónde va cada una: la derecha sostiene el hilo y la izquierda pone la liga. Todo en metros; la cámara calca la del agua de E.
import * as THREE from "three";
import { crearManos, ESTILOS, registrarMano } from "../kit/manos.js";
import { crearPersonaje, MANO_PERSONAJE } from "../manos/personaje.js";
import { uSolVista } from "../kit/npr.js";

registrarMano("personaje", MANO_PERSONAJE);
for (const e of Object.values(ESTILOS)) e.muneca ??= [0, 0.07];      // las manos de siempre se desvanecen en la muñeca: aquí se alcanzaba a ver dónde acaba el brazo
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), OJO = 0.7, SOL = V(-0.55, 0.9, 0.75).normalize(), CM = 1 / (Math.PI * 1.29 * 1.29), TAMANO = 0.56;
const AL_REVES = { der: "izq", izq: "der" };      // la malla que el kit llama «der» es una mano izquierda (pulgar en +X, palma en −Z; pruebas/probar-lado.mjs). Si A lo corrige en el kit, esto se quita

export async function crearMisManos({ renderer, cargador, calidad, quieto = false }) {
  const escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(20, 1, 0.05, 3); let P = null, manos = [], persona = undefined, listas = null, t = 0, desde = 0, estilo = "suave", E = null;
  escena.add(new THREE.HemisphereLight(0xffffff, 0x35507a, 2.2)); const sol = new THREE.DirectionalLight(0xffffff, 2.4); sol.position.copy(SOL); escena.add(sol);
  /** persona: uno de los cuatro, o null para las manos de siempre */
  function viste(id) {
    if (persona !== undefined && !persona === !id) { persona = id; for (const m of manos) m.YO?.persona(id); return listas; }
    for (const m of manos) m.M.raiz.removeFromParent(); persona = id;
    manos = ["der", "izq"].map((lado) => { const YO = id ? crearPersonaje({ renderer, persona: id, prenda: "bata", estilo }) : null, M = crearManos({ escena, renderer, cargador, lado: AL_REVES[lado], particulas: 0, escala: TAMANO, ...(YO ? { modelo: "personaje", calidad, vestir: YO.vestir } : {}) }); M.hayQueVer(loQueSeVe, camara); return { M, YO, s: lado === "der" ? 1 : -1, p: V(0, -0.3, 0), v: V(), postura: "", q: new THREE.Quaternion() }; });
    return listas = Promise.all(manos.map((m) => m.M.cargar()));
  }
  const postura = (m, n) => { if (m.postura === n) return; m.postura = n; m.M.pose(m.YO ? n : { hilo: "pellizcar", base: "recorrer" }[n] || n); };

  /** Lo que importa en este paso: la escala junto al agua (o junto a la liga), la superficie y lo que está bajo el dedo. */
  function loQueSeVe() {
    if (!P || E !== "agua") return null; const x = P.T.x / 100, pone = P.fase.startsWith("liga"), y = (pone ? P.T.liga * CM : P.T.nivel) / 100, L = [{ de: [x - 0.008, y - 0.017, 0.0146], a: [x - 0.008, y + 0.017, 0.0146], radio: 0.012, lee: true }, { de: [x + 0.006, y - 0.017, 0.0146], a: [x + 0.006, y + 0.017, 0.0146], radio: 0.012, lee: true }, { x, y: P.T.nivel / 100, z: 0.0129, radio: 0.012 }];
    if (P.dedo) L.push({ x: (P.cam.x + (P.dedo[0] - P.vista.ox) / P.k) / 100, y: (P.cam.y + (P.vista.oy - P.dedo[1]) / P.k) / 100, z: 0, radio: 0.008 }); return L;
  }
  /** La cámara de three, igual a la del agua: el ojo a 70 cm, mirando de frente a (cam.x, cam.y), que cae en el punto (ox, oy). */
  function calca() { const { W, H, k, cam, vista } = P; camara.fov = 2 * Math.atan(H / k / 2 / 70) * 180 / Math.PI; camara.aspect = W / H; camara.position.set(cam.x / 100, cam.y / 100, OJO); camara.quaternion.identity(); camara.setViewOffset(W, H, W / 2 - vista.ox, H / 2 - vista.oy, W, H); camara.updateMatrixWorld(); }
  const enMundo = (px, py, z, f) => { const s = (OJO - z) / OJO / P.k / 100; return f.set(camara.position.x + (px - P.vista.ox) * s, camara.position.y + (P.vista.oy - py) * s, z); };
  const HILO = { de: [0.96, 0.08, 0.2], gira: 1.6 };      // la muñeca sale a la derecha y los dedos cuelgan: la pinza queda sobre el hilo y la piedra se ve entera
  const meta = V(), de = V(), eje = V(), a = V();

  function paso(dt) {
    if (!P || !manos.length) return; t += dt; calca(); uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
    const s = t - desde, T = P.T, mira = E === "presenta";
    for (const m of manos) {
      const l = m.s; let ajuste = 15, gira = 0;
      if (mira) {      // primero me veo las manos: suben, se voltean, se cierran y se abren
        const u = Math.min(1, s / 0.7), palma = s >= 1.15 && s < 2.1, cx = P.vista.ox + l * (Math.min(P.W * 0.25, 190) + (palma ? 3 : -5.2) * TAMANO * P.k),      // se coloca por la palma: se corre para que la mano gire en su lugar
           cy = P.vista.oy + (P.vista.abajo - P.vista.arriba) * 0.14; enMundo(cx, cy, 0.02, meta); if (u < 0.05) meta.y -= 0.25; meta.y += 0.003 * Math.sin(s * 2.4 + l);
        de.set(0.34 * l, -0.93, 0.12); gira = l * (palma ? Math.PI * 0.9 : -0.25); postura(m, s > 2.15 && s < 2.5 ? "apretar" : "base");
      } else if (l > 0) {      // la derecha, con el hilo; cuando ya se hundió, se quita
        const sostiene = /^(liga|baja)/.test(P.fase); if (sostiene) { meta.set((T.x - Math.sin(T.giro) * (P.mano - T.y)) / 100, P.mano / 100, 0); de.set(...HILO.de); gira = HILO.gira; ajuste = 26; } else { enMundo(P.W + 14 * P.k, P.vista.arriba - 60, 0.03, meta); de.set(0.86, 0.1, 0.3); } postura(m, sostiene ? "hilo" : "base");
      } else {      // la izquierda pone la liga; si nadie la jala, espera a un lado
        const pone = P.fase.startsWith("liga"), jala = P.dedo && P.dedo[2] === "liga"; if (pone) meta.set((T.x - 1.46 - (jala ? -0.12 : 1.5)) / 100, (T.liga * CM - (jala ? 0 : 0.5)) / 100, jala ? 0.004 : 0.016); else enMundo(-22 * P.k, P.H * 0.9, 0.03, meta); de.set(-0.8, -0.5, 0.28); postura(m, pone ? "pellizcar" : "base"); ajuste = jala ? 30 : 13;
      }
      de.normalize(); if (!quieto) meta.y += 0.0004 * Math.sin(t * 1.7 + l); for (let r = dt; r > 0; r -= 0.006) { const h = Math.min(r, 0.006); m.v.addScaledVector(a.copy(meta).sub(m.p), ajuste * ajuste * h).multiplyScalar(Math.exp(-2 * 0.78 * ajuste * h)); m.p.addScaledVector(m.v, h); } if (quieto) m.p.copy(meta);
      const q = m.M.orientarDesde(camara, de, gira); m.q.slerp(q, 1 - Math.exp(-dt * 9)); m.M.colocar(m.p, m.q);
      m.M.raiz.quaternion.copy(m.q); m.M.raiz.position.copy(m.p).sub(a.copy(m.M.agarre()).multiply(m.M.raiz.scale).applyQuaternion(m.q));      // el resorte ya va aquí: sin el retraso del kit
      m.M.paso(dt); m.YO?.brazo(eje.copy(m.p).addScaledVector(de, 0.5)); m.YO?.paso(dt, m.M);
    }
  }
  return { escena, camara, viste, paso, pon(p) { P = p; }, etapa(e) { E = e; desde = t; if (e === "presenta") for (const m of manos) { m.p.set((P?.cam.x || 0) / 100 + 0.1 * m.s, -0.2, 0.02); m.v.set(0, 0, 0); m.M.mostrar(m.YO ? "base" : "recorrer"); m.postura = ""; } }, estilo(n) { estilo = n; for (const m of manos) m.YO?.estilo(n); },
    clara: () => manos.map((m) => m.M.estado().clara), manos: () => manos, HILO, get persona() { return persona; } };
}
