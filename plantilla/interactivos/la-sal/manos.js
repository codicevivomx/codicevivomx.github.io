// «La sal que ya no se ve» · lo que hacen las manos: echar una cucharadita y revolver. Sin three ni página: se prueba con probar-manos.mjs.
// La receta sale de Separación (C, 399e6746), que no se toca. No se copian sus dos fallas: aquí el dibujo y Ollin reciben la misma velocidad,
// y la varilla no brinca al empezar ni al parar.
import MATERIA from "../kit/ollin/datos/calibracion-materia.json" with { type: "json" };
import DATOS from "./la-sal.json" with { type: "json" };

/** gramos con que «ya no se ve»: menos de una milésima de lo que se echó. Con 0.0005 la sal ya no se veía y faltaban hasta ocho vueltas (S7, 28 dic) */
export const NADA_G = 0.007;
/** los gramos que se dibujan: van a cero justo con NADA_G, sin brinco. Sin esto, con 0.007 g quedaban 49 puntos de más de 0.1 mm y «ya no se ve» era mentira @param {number} quedan @param {number} echados */
export const seDibujan = (quedan, echados) => (quedan <= NADA_G ? 0 : quedan - NADA_G * (1 - Math.min(1, quedan / Math.max(echados, NADA_G))));
const limita = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ b) => Math.min(b, Math.max(a, v)), hacia = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ ms, /** @type {number} */ tau) => v + (a - v) * (1 - Math.exp(-ms / tau));

/** El dedo lleva la varilla: avanza lo que avanza el dedo alrededor del centro del vaso.
 * @param {{ mundo: any, vaso: string, tope?: number, rQuieta?: number, rGira?: number, veces?: number, queda?: () => number }} o   radios en m; queda(): gramos sin disolver */
export function crearRevolver({ mundo, vaso, tope = MATERIA.materia.remolino.giro_pleno_rad_s, rQuieta = 0.008, rGira = 0.012, veces = 15, queda = () => 1 }) {
  const DETIENE_MS = 250, BOTON_MS = 1600, SUAVE_MS = 150, RADIO_MS = 200, CENTRO = 0.35, SOBRA = 0.9;
 
  let angulo = 0.6, k = 0, giro = 0, falta = 0, desde = Infinity, boton = 0, dado = -1;
  /** @type {number[] | null} */
  let antes = null;
  const R = {
    get angulo() { return angulo; }, /** m del centro a la punta */ get radio() { return rQuieta + (rGira - rQuieta) * k; }, /** rad/s, el mismo que recibe Ollin */ get giro() { return Math.abs(giro); }, get revuelve() { return desde < DETIENE_MS || boton > 0; }, get veces() { return mundo.factor; },
    get punta() { return [Math.cos(angulo) * R.radio, Math.sin(angulo) * R.radio]; },
    /** el dedo sobre la boca del vaso, en radios del vaso (0,0 = el centro; 1 = la orilla) */
    toma(/** @type {number} */ x, /** @type {number} */ z) { antes = [x, z]; },
    mueve(/** @type {number} */ x, /** @type {number} */ z) {
      if (!antes) { antes = [x, z]; return; } const [a, b] = antes, dx = x - a, dz = z - b; antes = [x, z]; if (Math.hypot(dx, dz) < 1e-4) return;
      const r2 = Math.max(CENTRO ** 2, a * a + b * b); falta = limita(falta + (a * dz - b * dx) / r2, -SOBRA, SOBRA); desde = 0;      // cerca del centro un paso chico no vale media vuelta
    },
    suelta() { antes = null; desde = Infinity; falta = 0; },
    boton() { boton = BOTON_MS; },
    /** cada cuadro. Devuelve si algo se movió */
    paso(/** @type {number} */ ms) {
      const s = ms / 1000; if (!(s > 0)) return false;
      const con = boton > 0, quiere = con ? tope : limita(falta / s, -tope, tope); if (con) { boton -= ms; falta = 0; }
      const g0 = giro; giro = R.revuelve || con ? hacia(giro, quiere, ms, con ? SUAVE_MS : 40) : hacia(giro, 0, ms, SUAVE_MS); if (Math.abs(giro) < 0.02 && !R.revuelve) giro = 0;
      if (!con) falta -= limita(giro * s, Math.min(0, falta), Math.max(0, falta)); angulo += giro * s; desde += ms;
      const k0 = k; k = hacia(k, giro === 0 ? 0 : 1, ms, RADIO_MS); if (k < 0.002 && giro === 0) k = 0;
      const g = Math.round(Math.abs(giro) * 1000) / 1000; if (g !== dado) { dado = g; mundo.revolver(vaso, { giro_rad_s: g }); mundo.agitar(vaso, g / tope); }
      const v = R.revuelve && g > 0.5 && queda() > NADA_G ? veces : 1; if (v !== mundo.factor) mundo.adelantar(v > 1 ? 3600 : 0, v);
      return giro !== 0 || g0 !== 0 || k !== k0;
    },
  };
  return R;
}

/** La cucharadita se ladea sobre la boca y la sal resbala según la inclinación. Cada gramo pasa por Ollin, de la cuchara al vaso, cuando cae.
 * Sin parada en el aire: algo que recibe y suelta en el mismo cuadro se queda con un resto de redondeo y Ollin lo aparta (27 dic).
 * Sale entre 25 y 32° (con fuente); el caudal es supuesto, el de Separación. Sus números van en la-sal.json, «echar». @param {{ mundo: any, vaso: string, cuchara?: string, gramos?: number, cae_m?: number }} o */
export function crearEchar({ mundo, vaso, cuchara = "cuchara", gramos = DATOS.echar.gramos, cae_m = 0.09 }) {
  const { desde_grados: DESDE, lleno_grados: LLENO, minimo_g_s: MINIMO, sube_g_s: SUBE } = DATOS.echar, CAE_MS = Math.sqrt(2 * cae_m / 9.81) * 1000, RESTO_G = 0.02;
  let trae = 0, cayeron = 0;
  /** @type {{ g: number, t: number }[]} */
  let vuelan = [];
  const E = {
    get trae() { return trae; }, get cayeron() { return cayeron; }, get enElAire() { return vuelan.reduce((a, v) => a + v.g, 0); }, /** 0 a 1 en su caída, para dibujar los granos */ get vuelo() { return vuelan.map((v) => ({ g: v.g, k: Math.min(1, v.t / CAE_MS) })); },
    /** gramos por segundo a esa inclinación */
    caudal(/** @type {number} */ grados) { const f = limita((grados - DESDE) / (LLENO - DESDE), 0, 1); return f > 0 ? MINIMO + SUBE * f * f : 0; },
    /** del frasco: la cucharadita se llena de una cosa que ya pesaba en el mundo */
    llena(/** @type {string} */ frasco) { if (trae > 0) return false; mundo.pasar(frasco, cuchara, { solido_g: { sal: gramos } }); trae = gramos; return true; },
    /** @param {number} ms @param {{ grados: number, sobre: boolean }} mano   sobre: la pala está sobre la boca del vaso. Fuera de ahí no se ladea */
    paso(ms, { grados, sobre }) {
      let sale = 0; if (sobre && trae > 0) { sale = Math.min(trae, E.caudal(grados) * ms / 1000); if (trae - sale < RESTO_G && sale > 0) sale = trae; }
      if (sale > 0) { trae = trae - sale < 1e-9 ? 0 : trae - sale; vuelan.push({ g: sale, t: 0 }); }
      let llega = 0; for (const v of vuelan) { v.t += ms; if (v.t >= CAE_MS) llega += v.g; } vuelan = vuelan.filter((v) => v.t < CAE_MS);
      if (llega > 0) { mundo.pasar(cuchara, vaso, { solido_g: { sal: llega } }); cayeron += llega; }
      return { sale, llega };
    },
  };
  return E;
}
