// Maitl en la mesa de la laminilla (Célula vegetal y Paramecio): un gotero por frasco y la tira de papel filtro. La mesa es
// un render en capas, sin 3D, así que se usa el núcleo de la mano (kit/maitl-nucleo.js), que solo hace números.
// Aquí se dice QUÉ hay (tacto.json de cada pieza) y a dónde va cada cosa; cómo se mueve, dónde asienta y qué se puede dejar lo decide Maitl:
//   - cada gotero entra en SU frasco (encaje «meter»): no cabe en el de otro líquido;
//   - el papel se queda en la orilla del cubreobjetos (superficie que solo recibe papel) o va con los usados;
//   - al levantar el dedo la mano lo regresa por un camino: nada brinca de un lugar a otro.
// Unidades de la práctica: mm de la escena de Blender (+x derecha, +y hacia el fondo, +z arriba). Maitl usa metros, con y
// hacia arriba y z hacia el alumno: (x, y, z) mm → (x, z, −y) / 1000.
//
//   const MANO = crearMesaMano({ T, tipos, usados: [x, y, z], orilla: () => ({ x, y }), zLlevar, zPapel, avisos });
//   MANO.tomar(id) · MANO.llevar(x, y) · MANO.regresar(aUsados?) · MANO.dejar() · MANO.ir(x, y, z, alLlegar) · MANO.paso(dt)
//   MANO.ver(id) → { x, y, z } en mm · MANO.enMano · MANO.yendo · MANO.revisar()
//   avisos: { alAsentar(id), alPoner(id, lugar), alTomar(id) }        ids: gotero_<tipo> y papel
import { crearAgarre } from "../../kit/maitl-nucleo.js";
import { paraAgarre } from "../../kit/tacto.js";

const T_CAMINO = 0.45, ARCO = 18;                          // s y mm: lo que tarda la mano y cuánto sube a la mitad
const suave = (/** @type {number} */ u) => u * u * (3 - 2 * u);

/** @param {{ T: any, tipos: string[], usados: number[], orilla: () => { x: number, y: number }, zLlevar: number, zPapel: number, avisos?: Record<string, any> }} o */
export function crearMesaMano({ T, tipos, usados, orilla, zLlevar, zPapel, avisos = {} }) {
  const P = paraAgarre(T), casa = Object.fromEntries(P.objetos.map((o) => [o.id, [o.x, o.y, o.z]]));
  // Sin choques entre piezas: el render no tiene fondo que rodear y la mano pasa por delante de los frascos.
  const objetos = P.objetos.map((o) => ({ ...o, forma: undefined, reposo: "de_pie" }));
  let dedo = false, camino = /** @type {any} */ (null), seco = true;
  const lugar = (/** @type {string} */ id, /** @type {number[]} */ p, /** @type {number} */ radio, /** @type {() => boolean} */ si, /** @type {any} */ mas = {}) =>
    ({ id, x: p[0] / 1000, y: p[2] / 1000, z: -p[1] / 1000, radio, centra: false, acepta: (/** @type {any} */ o) => o.id === "papel" && si(), ...mas });
  const pila = casa.papel, PILA = { id: "pila", x: pila[0], y: pila[1], z: pila[2], radio: 0.012, acepta: (/** @type {any} */ o) => o.id === "papel" && seco };
  const N = crearAgarre({
    objetos, inventario: P.inventario,
    mesa: { y: Math.min(...objetos.map((o) => o.y)) - 0.0005, acepta: () => false },
    limites: { x: [-0.26, 0.26], z: [-0.16, 0.42], yMax: 0.12 },
    superficies: () => { const o = orilla(); return [PILA, lugar("usados", usados, 0.012, () => !seco, { varios: true }), lugar("orilla", [o.x + 2, o.y, zPapel], 0.014, () => true)]; },
    encajes: () => (dedo ? [] : P.encajes),               // con el dedo encima nadie jala la pieza hacia un frasco
    plano: (/** @type {any} */ o) => (o.id === "papel" ? zPapel : zLlevar) / 1000,
    velocidad: 1.6, velocidadY: 0.8,
    alTomar: (/** @type {any} */ o) => avisos.alTomar?.(o.id),
    alEncajar: (/** @type {any} */ o, /** @type {any} */ e, /** @type {any} */ x) => { if (!x.inicio) avisos.alAsentar?.(o.id); },
    alPoner: (/** @type {any} */ o, /** @type {any} */ s) => { if (o.id === "papel" && s) avisos.alPoner?.(o.id, s.id); },
  });
  N.paso(1e-3);                                            // reconoce lo que ya está en su frasco
  const enSuPila = () => N.colocar("papel", { x: pila[0], y: pila[1], z: pila[2], sobre: "pila" }, { motivo: "reinicio" });
  enSuPila();                                              // la tira empieza en la pila: sin esto, el primer toque al botón «papel» la regresaba en vez de ponerla

  const ver = (/** @type {string} */ id) => { const o = N.objeto(id); return { x: o.x * 1000, y: -o.z * 1000, z: o.y * 1000 }; };
  // la mano guía la pieza hasta (x, y, z): arranca suave, sube un poco y termina suave
  function ir(/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ z, /** @type {any} */ alLlegar = null, arco = ARCO, aCasa = false) {
    if (!N.mano) return false;
    dedo = !aCasa;                                         // si apenas sale, su frasco no la vuelve a jalar
    camino = { de: ver(N.mano.id), a: { x, y, z }, u: 0, arco, alLlegar };
    return true;
  }
  function guiar(/** @type {number} */ dt) {
    const c = camino; if (!c) return;
    c.u = Math.min(1, c.u + dt / T_CAMINO); const e = suave(c.u);
    N.llevar((c.de.x + (c.a.x - c.de.x) * e) / 1000, -(c.de.y + (c.a.y - c.de.y) * e) / 1000);
    N.altura((c.de.z + (c.a.z - c.de.z) * e + Math.sin(c.u * Math.PI) * c.arco) / 1000);
  }
  function llego() {
    const c = camino; if (!c || c.u < 1) return;
    if (!N.mano) { camino = null; c.alLlegar?.(); return; }   // ya la puso en su lugar
    const p = ver(N.mano.id); if (Math.hypot(p.x - c.a.x, p.y - c.a.y, p.z - c.a.z) > 0.3) return;
    camino = null; c.alLlegar?.();
  }
  function paso(/** @type {number} */ dt) { guiar(dt); N.paso(dt); llego(); }
  /** termina de una vez lo que la mano iba a dejar (el alumno ya tomó otra cosa) */
  function terminar() { for (let i = 0; i < 120 && N.mano; i++) { if (!camino) regresar(); paso(1 / 60); } }
  function tomar(/** @type {string} */ id) {
    if (N.mano && N.mano.id !== id) terminar();
    camino = null; dedo = true;
    if (N.mano) { N.altura((id === "papel" ? zPapel : zLlevar) / 1000); return true; }
    const o = N.objeto(id); if (o?.asienta) o.asienta = null;
    return N.tomar(id);
  }
  function regresar() {
    if (!N.mano) return false;
    const id = N.mano.id;
    if (id === "papel" && !seco) return ir(usados[0], usados[1], usados[2], null, ARCO, true);
    const c = casa[id]; return ir(c[0] * 1000, -c[2] * 1000, c[1] * 1000, null, ARCO, true);
  }
  return {
    N, ver, ir, paso, tomar, regresar, terminar,
    llevar: (/** @type {number} */ x, /** @type {number} */ y) => N.llevar(x / 1000, -y / 1000),
    /** levanta el dedo ahí mismo: el papel se queda en la orilla; regresa false si Maitl no lo deja */
    dejar() { dedo = false; if (!N.mano) return false; if (N.mano.id !== "papel") return false; const o = orilla(), p = ver("papel"); if (Math.hypot(p.x - o.x - 2, p.y - o.y) > 14 || Math.abs(p.z - zPapel) > 0.5) return false; return N.soltar() && N.objeto("papel").sobre === "orilla"; },
    /** la laminilla se movió (mm) y lleva pegado el papel que toca su orilla */
    lleva(/** @type {number} */ dx, /** @type {number} */ dy) { const o = N.objeto("papel"); if (o.estado !== "quieto" || o.sobre !== "orilla") return; o.x += dx / 1000; o.z -= dy / 1000; o.px = o.x; o.pz = o.z; },
    /** la tira que sigue de la pila (la empapada ya quedó con las usadas) */
    otraTira() { seco = true; enSuPila(); },
    mojar() { if (!seco) return; seco = false; if (N.mano?.id === "papel" && !dedo) regresar(); },   // si se mojó cuando ya iba de regreso, cambia de rumbo a las usadas: en la pila no cabe
    get enMano() { return N.mano ? N.mano.id : null; },
    get yendo() { return !!camino; },
    enFrasco: (/** @type {string} */ id) => !!N.objeto(id)?.encaje,
    enPila: () => N.objeto("papel").sobre === "pila",
    revisar: () => [...N.revisar(), ...N.teletransportes.map((/** @type {any} */ t) => `«${t.id}» saltó de lugar (${t.motivo})`)],
  };
}
