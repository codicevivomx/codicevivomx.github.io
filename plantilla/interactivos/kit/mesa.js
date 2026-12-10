// Kit · varios modelos en una mesa (pedido del carril C: termómetro, probeta, pH y dinamómetro los acomodaban a mano).
// Carga varios .glb, pone cada uno en su lugar (metros; x a la derecha, z hacia el alumno), saca copias de un mismo
// modelo (cinco frascos, tres cilindros) sin que choquen sus nombres de nodo, les pone el material del kit y su
// contorno, y deja a la mano lo que las demás piezas del kit piden: nodos por nombre, mallas, caja y «¿de quién es
// esto que toqué?».
//
//   const previos = precargar(["soporte.glb", "dinamometro.glb"]);          // al abrir la página, antes que lo demás
//   const M = await cargarMesa({ cargador, escena, modelos: [
//     { id: "soporte", datos: previos[0], en: [-0.1, 0, 0], ocultar: ["soporte_anillo"] },
//     { id: "dinamometro", datos: previos[1], en: [-0.1, 0, 0] },
//     { id: "frasco", url: "frasco.glb", en: [0, 0, 0.1], copias: [
//         { id: "frasco_limon", en: [0.06, 0, 0.1], color: { "C9CBD0": "E8D44D" } } ] } ] });
//   M.nodo("dinamometro", "dinamometro_tubo") · M.pieza("frasco_limon").raiz · M.mallas() (para crearCamara)
//   M.de(objetoTocado) → { pieza: "frasco_limon", nodo: "frasco_tapa" }     · M.caja() → Box3 de toda la mesa
//
// cargador: un GLTFLoader ya armado por la página (`new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)`).
// Cada modelo: id · url o datos (ArrayBuffer o promesa) · en [x, y, z] · giro (rad, eje vertical) · escala ·
//   ocultar [nombres de nodo] · contorno (m; false = sin contorno) · copias [{ id, en, giro, escala, ocultar, color }]
//   color: { hexDelModelo: hexNuevo } cambia ese material solo en esa pieza (el cilindro de latón, el de hierro).
import * as THREE from "three";
import { materialNPR, contorno } from "./npr.js";

const pedir = (url) => fetch(url).then((r) => { if (!r.ok) throw new Error(`no cargó ${url}`); return r.arrayBuffer(); });
export const precargar = (urls) => urls.map(pedir);

const CON_CONTORNO = new Set(["toon", "metal", "coral"]);

export async function cargarMesa({ modelos, cargador, escena = null, grosor = 0.0006 }) {
  const grupo = new THREE.Group(); grupo.name = "mesa";
  const piezas = {}, orden = [];
  const leer = (buf) => new Promise((ok, mal) => cargador.parse(buf, "", (g) => ok(g.scene), mal));
  const raices = await Promise.all(modelos.map(async (m) => leer(await (m.datos || pedir(m.url)))));

  function montar(id, raiz, m, base) {
    if (piezas[id]) throw new Error(`mesa: dos piezas se llaman «${id}»`);
    const [x = 0, y = 0, z = 0] = m.en || [];
    raiz.position.set(x, y, z); raiz.rotation.y = m.giro || 0; raiz.scale.setScalar(m.escala || 1);
    raiz.userData.pieza = id;
    const nodos = {}, mallas = [], mats = new Map();
    raiz.traverse((o) => {
      if (o.name) nodos[o.name] = o;
      if (!o.isMesh || o.material?.visible === false) return;
      if (!o.material.isShaderMaterial && !o.material.userData?.tipo) {
        const clave = o.material.uuid;                           // un material del kit por material del .glb (y por pieza si cambia de color)
        if (!mats.has(clave)) {
          const hex = o.material.userData?.cv_hex, nuevo = m.color?.[hex];
          mats.set(clave, nuevo ? materialNPR({ name: `${o.material.name}_${id}`, userData: { ...o.material.userData, cv_hex: nuevo } }) : (base?.get(clave) || materialNPR(o.material)));
        }
        o.material = mats.get(clave);
      }
      if (o.material.userData?.renderOrder) o.renderOrder = o.material.userData.renderOrder;
      mallas.push(o);
    });
    for (const n of m.ocultar || []) { if (!nodos[n]) throw new Error(`mesa: «${id}» no tiene el nodo «${n}»`); nodos[n].visible = false; }
    const g = m.contorno === undefined ? grosor : m.contorno;
    if (g) for (const o of mallas) if (CON_CONTORNO.has(o.material.userData?.tipo)) contorno(o, g);
    grupo.add(raiz);
    piezas[id] = { id, raiz, nodos, mallas, modelo: m.modelo || id };
    orden.push(id);
    return mats;
  }
  modelos.forEach((m, i) => {
    // las copias se sacan antes de tocar el original: comparten geometría, y material si no cambian de color
    const copias = (m.copias || []).map((c) => [c, raices[i].clone(true)]);
    const hechos = montar(m.id, raices[i], m, null);
    for (const [c, raiz] of copias) montar(c.id, raiz, { contorno: m.contorno, ...c, modelo: m.id }, hechos);
  });
  if (escena) escena.add(grupo);
  grupo.updateMatrixWorld(true);

  const visible = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const M = {
    grupo, piezas,
    pieza: (id) => piezas[id] || null,
    nodo: (id, nombre) => piezas[id]?.nodos[nombre] || null,
    // las mallas que se ven (sin los contornos): para el raycast de la página y para crearCamara({ mallas })
    mallas: (ids = orden) => ids.flatMap((id) => piezas[id].mallas.filter(visible)),
    // ¿de qué pieza y de qué nodo con nombre es este objeto? `validos` (Set o arreglo): sube hasta un nombre que sirva
    de(o, validos = null) {
      const ok = validos ? (n) => (validos.has ? validos.has(n) : validos.includes(n)) : () => true;
      let nodo = null;
      for (; o; o = o.parent) {
        if (!nodo && o.name && ok(o.name)) nodo = o.name;
        if (o.userData?.pieza) return { pieza: o.userData.pieza, nodo };
      }
      return null;
    },
    caja(ids = orden) { const b = new THREE.Box3(); for (const id of ids) b.expandByObject(piezas[id].raiz); return b; },
    // mover una pieza entera (la página anima; esto solo la deja en su lugar)
    poner(id, [x, y, z], giro) { const r = piezas[id].raiz; r.position.set(x, y, z); if (giro !== undefined) r.rotation.y = giro; r.updateMatrixWorld(true); },
  };
  return M;
}
