// Las dos manos, para compararlas (en la balanza y en «¿Y si…?»): la del alumno (de C, manos/personaje.js) vista desde sus ojos, y la de siempre (holograma, del kit). La pieza sigue hablando con «MANO»
// y no sabe cuál está puesta: aquí se le pasa a la que toque. Dónde va la mano lo decide la pieza; lo único propio es desde dónde entra el brazo.
import * as THREE from "three";
import { registrarMano } from "../../../../interactivos/kit/manos.js";
import { crearPersonaje, ESTILOS, MANO_PERSONAJE } from "./personaje.js";

registrarMano("personaje", { ...MANO_PERSONAJE, url: { alta: "manos/personaje.glb", ligera: "manos/personaje-ligera.glb" } });
const u = new THREE.Vector3(), todas = new Set(), hombro = new THREE.Vector3(), x = new THREE.Vector3(), y = new THREE.Vector3(), z = new THREE.Vector3();
export const manos = globalThis.__manos = { cual: "personaje", /** lo que hay que poder leer: si la mano lo tapa, se transparenta (kit/mano-clara.js) */ lee: null, pon(c) { manos.cual = c; for (const m of todas) m.cambia(); }, todas,
  // desde dónde entra el brazo (del agarre a la muñeca, en metros del mundo) y cuánto gira la mano sobre sí misma; «agarra» corre la pinza a la orilla de la cosa
  de: { cosa: [.72, .10, .62], giraCosa: 1.7, hombroCosa: [.50, -.40, .80], pesa: [.42, .80, .42], giraPesa: .5, hombroPesa: [.42, .80, .42], palma: [.30, .50, .80], /* la base, con las dos manos: los brazos entran por los lados */ base: [.86, .10, .50], giraBase: -1.2, hombroBase: [.62, -.22, .75], agarra: .018, sube: .012, subePesa: .010 },
  /** true si lleva una cosa; si no, mueve una pesa */ lleva: () => true, /** true si lleva el instrumento de la base */ base: () => false };
const que = () => (manos.base() ? "base" : manos.lleva() ? "cosa" : "pesa"), CON = { base: ["giraBase", "hombroBase"], cosa: ["giraCosa", "hombroCosa"], pesa: ["giraPesa", "hombroPesa"] };

/** crear(o) → crearManos con los datos de la pieza y los que se agreguen */
export function manosDe(lado, crear, { renderer, camara, nivel }) {
  const s = lado === "der" ? 1 : -1, lados = new THREE.Vector3(s, 1, 1), holo = crear({}), YO = crearPersonaje({ renderer, persona: "corto", prenda: "bata", estilo: "azul" }), UNO = { value: 1 }; let regla = null; const suya = crear({ modelo: "personaje", calidad: nivel === "ligera" ? "ligera" : "alta", url: undefined, particulas: 0, /* siempre azul y transparente (uClara fijo en 1). La regla del kit, que dice cuándo la mano tapa lo que se lee, la lleva casi al puro contorno */ vestir: (m, K) => { regla = K?.uClara ?? regla; return YO.vestir(m, { ...K, uClara: UNO }); } });
  suya.hayQueVer(() => manos.lee?.() ?? null, camara); const es = () => (manos.cual === "personaje" ? suya : holo); let lleno = ESTILOS.azul; const claro = { cuerpo: .05, orilla: .40 }, mezcla = (a, b, k) => a + (b - a) * k; const D = (k) => u.fromArray(manos.de[k]).multiply(lados); let t = performance.now();
  const propio = {
    // desde mis ojos: la muñeca queda abajo y hacia mi lado, y los dedos bajan al objeto
    orientarDesde: (cam, de, gira) => (es() === suya ? suya.orientarDesde(cam, D(que()), manos.de[CON[que()][0]] * s) : holo.orientarDesde(cam, de, gira)),
    orientar: (cam) => (es() === suya ? suya.orientarDesde(cam, D("palma"), 0) : holo.orientar(cam)),
    /** la pinza toma la orilla de la moneda, no su centro: así se ve entera */
    colocar(p, q) { const m = es(); if (m === suya && que() === "cosa") { D("cosa").setY(0).normalize(); p = p.clone().addScaledVector(u, manos.de.agarra); p.y += manos.de.sube; } else if (m === suya && m.poseActual === "pellizcar") { p = p.clone(); p.y += manos.de.subePesa; } m.colocar(p, q); },
    cargar: () => Promise.all([holo.cargar(), suya.cargar()]),
    paso(dt) { const m = es(), r = m.paso(dt); if ((m === suya ? holo : suya).paso(dt) && m !== suya) return true; if (m !== suya) return r; /* la que se quitó termina de irse */ const a = performance.now(), d = Math.min(.05, (a - t) / 1000); t = a; camara.matrixWorld.extractBasis(x, y, z); hombro.copy(suya.raiz.position).add(D(CON[que()][1])); YO.brazo(hombro); YO.paso(d, suya); { /* en la mesa Pesar, la mano de Diseño; con «Antes», la azul de siempre */ const M = globalThis.__motor, e = M?.mundo === "pesar" && M.pintura !== "antes" ? "diseno" : "azul"; if (YO.modo !== e) { YO.estilo(e); lleno = ESTILOS[e]; } } if (regla) { const k = regla.value, q = YO.uniformes; q.uCuerpo.value = mezcla(lleno.cuerpo, claro.cuerpo, k); q.uOrilla.value = mezcla(lleno.orilla, claro.orilla, k); } return r || suya.visible; },
    encender(v) { holo.encender(v); suya.encender(v); },
  };
  const M = new Proxy({}, { get: (_, k) => { if (k in propio) return propio[k]; const m = es(), v = m[k]; return typeof v === "function" ? v.bind(m) : v; }, set: (_, k, v) => { es()[k] = v; return true; }, has: (_, k) => k in es() });
  todas.add({ lado, YO, suya, holo, cambia() { const m = es(), otra = m === suya ? holo : suya; if (otra.visible) { const p = otra.poseActual; otra.soltar(); m.mostrar(p || "pellizcar"); } } }); return M;
}
