// Molde · el oficio de cada mano: al mover un control de la pieza, la mano que le toca llega sola, en su postura medida. La pieza solo dice qué es
// cada control en su comodidad.json («tipo»: "perilla"); la mano, la postura, los zurdos y lo que no se tapa salen de kit/oficio-mano.js.
//   motores: [conTlahcuilo(…), conMaitl(tacto), conOficio(comodidad), …]      después de Tlahcuilo y de Maitl. Sin «controles», no carga nada.
// El nombre de cada control es el mismo que en tacto.json. Si «cuerpo.mueve» lo hace girar, la muñeca gira con él hasta 20°, que es lo que se midió.
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { leer as leerAjuste, movimientoReducido } from "../ajustes.js";
import { crearManos, registrarMano } from "../manos.js";
import { crearOficios, llevaMano } from "../oficio-mano.js";
import { crearDosManos, MANO_PERSONAJE } from "./mano-personaje.js";

const TOPE = 0.35, REGRESA_S = 0.18;

/** @param {any} comodidad comodidad.json */
export const conOficio = (comodidad) => (/** @type {any} */ P) => {
  // lo que no lleva mano (una tarjeta de la pantalla, o lo que se desliza mientras no tenga postura medida) lo avisa revisar:comodidad; aquí la pieza abre igual
  const C = Object.fromEntries(Object.entries(comodidad?.controles || {}).filter(([, c]) => llevaMano(c))); if (!Object.keys(C).length) return null;
  const MUEVE = P.datos.cuerpo?.mueve || [], TUERCE = /** @type {Record<string, { v: number, de: number }>} */ ({}), TL = () => P.motores.Tlahcuilo, CT = () => P.motores.Maitl?.CT; let OF = /** @type {any} */ (null), D = /** @type {any} */ (null), listo = /** @type {Promise<any> | null} */ (null);
  const zurdo = () => !!leerAjuste("zurdo"), ids = Object.keys(C);
  /** cuánto lleva girado el control, en radianes, sobre hacia donde sale */
  function giro(/** @type {string} */ id) { const m = MUEVE.find((/** @type {any} */ x) => x.con === id && x.gira), t = P.motores.Maitl.tacto.controles[id]; if (!m) return 0; const [a, b] = m.de || [t.min, t.max]; return (CT().valor(id) - a) / (b - a || 1) * m.grados * Math.PI / 180 * (Math.sign(C[id].sale["xyz".indexOf(m.gira)]) || 1); }
  return {
    nombre: "oficio", get D() { return D; }, get OF() { return OF; }, get listo() { return listo; },
    conectar() { if (!TL() || !CT()) return void P.problemas.push("oficio: hacen falta Tlahcuilo y Maitl"); for (const id of ids) if (!CT().ids.includes(id)) P.problemas.push(`comodidad.json: el control «${id}» no está en tacto.json`);
      listo = TL().listo.then(() => {
        registrarMano("personaje", MANO_PERSONAJE); OF = crearOficios({ controles: C, nodo: (n) => TL().TLA.nodos[n], zurdo }); for (const id of ids) if (!OF.lista(id)) P.problemas.push(`comodidad.json: el modelo no tiene «${C[id].nodo}»`);
        D = crearDosManos({ escena: TL().escena, lienzo: P.$("lienzo").querySelector("canvas"), camara: () => TL().camara, cargador: new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), crearManos, calidad: TL().CAL.nivel, zurdo, reducido: movimientoReducido });
      }); },
    /** la mano enseña el gesto, sin mover el control. k: de 0 a 1. false: no puede, y la interfaz lo dibuja @param {string} id @param {number} k */
    ensena(id, k) {
      if (!D?.lista || !C[id] || !leerAjuste("verManos") || !OF.lista(id)) return false; const q = Math.min(1, k / 0.75), s = CT().estado(id).tope > 0 ? -1 : 1;
      const p = OF.de(id, { gira: s * (-TOPE / 2 + TOPE * 1.5 * q * q * (3 - 2 * q)) * 0.66 }); if (!p) return false; D.poner(id, p); return true;
    },
    abre() { setTimeout(() => D?.cargar(), 800); },      // después del arranque: no pesa en él
    paso(/** @type {number} */ ms) {
      if (!D || !CT()) return; const dt = Math.min(0.05, ms / 1000);
      for (const id of ids) {
        const t = (TUERCE[id] ||= { v: 0, de: giro(id) }), g = giro(id), d = g - t.de; t.de = g; if (!CT().ids.includes(id)) continue;
        if (CT().estado(id).tomado) { t.v = Math.max(-TOPE, Math.min(TOPE, t.v + d)); if (leerAjuste("verManos")) { const p = OF.de(id, { gira: t.v }); if (p) D.poner(id, p); } } else t.v *= Math.exp(-dt / REGRESA_S);
      }
      if (D.paso(dt)) TL().pedir();
    },
    pausa(/** @type {boolean} */ si) { if (si) D?.quitarTodas(); },
    revisar: () => (OF?.problemas || []).map((/** @type {string} */ x) => `oficio: ${x}`),
  };
};
