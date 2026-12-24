// Los controles del mechero en Maitl (kit/maitl-controles.js): la llave del gas, el collarín y la altura del alambre.
// Los topes y la fricción salen de tacto.json. Lo usan mechero y separación (que no tiene alambre).
//
//   const MANDOS = crearMandos({ MQ: () => MQ, anguloLlave(ev), centroCollarin(), alambre: { valor(), poner(mm), pxPorMm() }, deLado });
//   deLado (24 dic, mechero): el collarín también cede si el dedo lo arrastra de lado por el frente, como un anillo de verdad
//   MANDOS.gas | aire | sonda → { tomar(ev), mover(ev), soltar(), tope: "min" | "max" | null, girado }
//   MANDOS.paso(dt) → ¿hay que dibujar?      MANDOS.pintar(partes): lo que cede contra el tope, después de MQ.dibujar()
import { crearGiro } from "../kit/gestos.js";
import { leerTacto } from "../kit/tacto.js";
import { crearControles, limitarVibracion, VIBRA } from "../kit/maitl-controles.js";
import { vibrar } from "../kit/sonido.js";
import datos from "./tacto.json" with { type: "json" };

export const TACTO = leerTacto(datos);
const CEDE = 2 * Math.PI / 180;                          // lo que se dobla un control contra su tope, como en el microscopio

/** @param {Record<string, any>} o */
export function crearMandos({ MQ, anguloLlave, centroCollarin, alambre = null, deLado = false }) {
  const PAGINA = /** @type {Record<string, { valor: () => number, poner: (v: number) => void }>} */ ({
    llave: { valor: () => MQ().Q.llave, poner: (v) => MQ().ponerLlave(v) },
    collarin: { valor: () => MQ().Q.collarin, poner: (v) => MQ().ponerAire(v) },
    ...(alambre && { alambre }),
  });
  const avisos = /** @type {any[]} */ ([]), vibra = limitarVibracion(vibrar);
  const anota = (/** @type {string} */ que, /** @type {string} */ id, /** @type {number} */ dato) => { avisos.push([que, id, dato]); if (avisos.length > 200) avisos.shift(); };
  let alDia = false;
  const CT = crearControles(Object.values(TACTO.controles).filter((c) => PAGINA[c.id]), {
    alCambiar(/** @type {string} */ id, /** @type {number} */ v) { if (!alDia) PAGINA[id].poner(v); },
    alTope(/** @type {string} */ id, /** @type {number} */ lado) { anota("tope", id, lado); vibra(VIBRA.tope); },
    alDejarTope(/** @type {string} */ id, /** @type {number} */ lado) { anota("dejar", id, lado); },
  });
  // un toque, el Guíame o un reinicio pudieron moverlo: antes de empujar, el control toma el valor de la página. El alambre
  // va en mm enteros en la página: menos de 1 no es un cambio de otro, y tomarlo trabaría un arrastre despacio.
  function ponerAlDia(/** @type {string} */ id) { const v = PAGINA[id].valor(); if (Math.abs(v - CT.valor(id)) < 0.6) return; alDia = true; CT.poner(id, v, { motivo: "reinicio" }); alDia = false; }
  /** el dedo (medido por `D`) empuja el control `id`. @param {string} id @param {any} D */
  const mando = (id, D) => ({
    tomar(/** @type {any} */ ev) { ponerAlDia(id); CT.tomar(id); D.tomar(ev); },
    mover(/** @type {any} */ ev) { ponerAlDia(id); D.mover(ev); },
    soltar() { D.soltar(); CT.soltar(id); },
    get tope() { return { "-1": "min", 0: null, 1: "max" }[/** @type {any} */ (CT.estado(id)).tope]; },
    get girado() { return D.girado; },
  });
  // crearGiro solo mide cuánto giró el dedo (sin brincos junto al eje); los topes y la vibración son de Maitl
  const medir = (/** @type {string} */ id, /** @type {any} */ o) => crearGiro({ ...o, min: -Infinity, max: Infinity, muesca: 0, valor: () => 0, poner: (/** @type {number} */ d) => CT.empujar(id, d) });
  // El primer gesto de casi todos es arrastrarlo de lado, y junto al eje la vuelta no se puede medir (22 px de zona muerta). Por eso, al
  // frente, lo que el dedo avanza de lado siempre cuenta: 0.36 grados por px, poco a poco (un movimiento junto al eje no lo hace brincar:
  // 12:40, Gato). Lejos del eje la vuelta de siempre da más, y manda ella.
  const anillo = { x: 0, y: 0, girado: 0,
    tomar(/** @type {any} */ ev) { this.x = ev.clientX; this.y = ev.clientY; this.girado = 0; },
    mover(/** @type {any} */ ev) {
      const c = centroCollarin(), px = ev.clientX - c.x, py = ev.clientY - c.y, dx = ev.clientX - this.x, dy = ev.clientY - this.y, r = Math.hypot(px, py);
      const lejos = r >= 22, vuelta = lejos ? py / (r * r) : 0, g = (dx * (py > -24 ? Math.max(vuelta, 0.36 * Math.PI / 180) : vuelta) - (lejos ? px * dy / (r * r) : 0)) * 180 / Math.PI;
      this.x = ev.clientX; this.y = ev.clientY; this.girado += g; CT.empujar("collarin", g);
    }, soltar() {} };
  let y = 0, ppm = 1;
  const subir = { tomar(/** @type {any} */ ev) { y = ev.clientY; ppm = alambre.pxPorMm(); }, mover(/** @type {any} */ ev) { CT.empujar("alambre", (y - ev.clientY) / ppm); y = ev.clientY; }, soltar() {} };
  return {
    gas: mando("llave", medir("llave", { angulo: anguloLlave })),
    aire: mando("collarin", deLado ? anillo : medir("collarin", { centro: centroCollarin, sentido: -1, zonaMuerta: 22 })),   // Gato (16 dic, en su cel): un cuarto de vuelta del dedo lo abre todo; junto al eje (22 px) no cuenta
    ...(alambre && { sonda: mando("alambre", subir) }),
    paso(/** @type {number} */ dt) { const cede = () => CT.ids.some((id) => /** @type {any} */ (CT.estado(id)).cede !== 0), antes = cede(); CT.paso(dt); return cede() || antes; },
    pintar(/** @type {Record<string, any>} */ partes) {
      partes.mechero_llave_palanca.rotation.y -= /** @type {any} */ (CT.estado("llave")).cede * CEDE;
      partes.mechero_collarin.rotation.y += /** @type {any} */ (CT.estado("collarin")).cede * CEDE;
    },
    maitl: () => ({ estados: Object.fromEntries(CT.ids.map((id) => [id, CT.estado(id)])), avisos: avisos.slice(), declarados: TACTO.controles, revisar: CT.revisar() }),
    borrarAvisos() { avisos.length = 0; },
  };
}
