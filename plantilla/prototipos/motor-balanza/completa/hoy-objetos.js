// Cuelga una forma con detalle en un grupo de three, para que la dibuje el motor de HOY (kit/npr.js, kit/liquido.js) con todo lo que sabe hacer. Cada malla lleva
// además su «parte»: con eso el motor nuevo la lee sin convertir nada. Es lo mismo que motor/hoy.js hace con la pieza entera, pero objeto por objeto.
import * as THREE from "three";
import { materialNPR, contornoTinta, vidrioSobreVacio } from "../../../interactivos/kit/npr.js?original";
import { PINTURAS } from "../../../interactivos/kit/tlahcuilo.js?original";
import { TINTA_FRIA } from "../../../interactivos/kit/pintura.js";
import { crearLiquido } from "../../../interactivos/kit/liquido.js";
import { MATS } from "../formas/materiales.js";
import { Modelo } from "../formas/utiles.js";
import { DETALLE } from "../motor/mejorado.js";

const perfiles = {}, tinta = { value: new THREE.Color(TINTA_FRIA) }, vivos = new Set();
const perfilDe = (n) => (perfiles[n] ??= { id: `mb-${n}`, instrumento: true, ...PINTURAS[n], tinta, vela: { value: new THREE.Vector2(1, 1) } });
export const crudo = (mat) => { const x = MATS[mat], m = new THREE.MeshBasicMaterial(); m.name = "mb_" + mat; m.userData = { cv_hex: x.hex, ...x.hoy }; return m; };
export let nivelActual = "alta";
/** otro nivel: cada objeto se vuelve a armar con el detalle que le toca */
export function aNivel(n) { if (n === nivelActual) return; nivelActual = n; for (const g of vivos) g.userData.viste(n); }

function fusion(L) { let nv = 0, ni = 0; for (const p of L) { nv += p.geo.attributes.position.count; ni += p.geo.index.count; } const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let a = 0, b = 0;
  for (const { geo: g } of L) { const k = g.attributes.position.count; P.set(g.attributes.position.array.subarray(0, k * 3), a * 3); N.set(g.attributes.normal.array.subarray(0, k * 3), a * 3); for (let i = 0; i < g.index.count; i++) I[b + i] = g.index.array[i] + a; a += k; b += g.index.count; }
  const x = new THREE.BufferGeometry(); x.setAttribute("position", new THREE.BufferAttribute(P, 3)); x.setAttribute("normal", new THREE.BufferAttribute(N, 3)); x.setIndex(new THREE.BufferAttribute(I, 1)); return x; }
/** dibuja(nodo, detalle) → un objeto suelto. Se rehace solo al cambiar de nivel */
export function objeto(dibuja, { nivel = null } = {}) {
  const g = new THREE.Group(); g.userData.cvCuerpo = true; vivos.add(g);
  g.userData.viste = (n) => {
    n = DETALLE[n] ? n : "alta"; for (const h of [...g.children]) h.removeFromParent(); const M = new Modelo("objeto"), B = new Modelo("bajo"); dibuja(M.nodos.get("raiz"), DETALLE[n]); dibuja(B.nodos.get("raiz"), DETALLE.ligera);
    const perfil = perfilDe(n), partes = M.nodos.get("raiz").partes, bajas = B.nodos.get("raiz").partes; if (partes[0]) partes[0].bajas = bajas;
    // lo opaco del mismo material se junta en una sola malla: menos llamadas, y se puede tocar y medir como cualquier muestra
    const juntas = new Map(); for (const p of partes) if (!MATS[p.mat].clase) { const k = `${p.mat}|${p.tinta >= 0.6 ? 2 : p.tinta > 0 ? 1 : 0}`; (juntas.get(k) ?? juntas.set(k, []).get(k)).push(p); }
    for (const L of juntas.values()) {
      const c = crudo(L[0].mat), m = materialNPR(c, perfil), o = new THREE.Mesh(L.length > 1 ? fusion(L) : L[0].geo, m), tinta = L.reduce((a, p) => a + p.tinta, 0) / L.length; m.name = c.name; o.userData.partes = L; g.add(o);
      if (tinta && m.userData.tipo !== "plano" && !perfil.tintaPantalla) contornoTinta(o, 0.0005 * tinta, perfil);
    }
    for (const p of partes) {
      if (!MATS[p.mat].clase) continue;
      if (p.mat === "agua") { const o = new THREE.Mesh(p.geo); g.add(o); o.updateWorldMatrix(true, false); const l = crearLiquido(o, {}); l.volumen = l.total * 0.985; l.pintar({ color: "B4DCF2", opacidad: 0.26 }); l.actualizar(true); o.onBeforeRender = () => l.actualizar(); o.userData.parte = p; continue; }
      const c = crudo(p.mat), m = materialNPR(c, perfil), o = new THREE.Mesh(p.geo, m); m.name = c.name; o.userData.parte = p; g.add(o);
      const lugar = (r, _e, _c, _g, q) => { vidrioSobreVacio(q, r); if (!q.uniforms?.uCentro) return; q.uniforms.uCentro.value.setFromMatrixPosition(g.matrixWorld); q.uniformsNeedUpdate = true; };
      const hija = (q, orden) => { const h = new THREE.Mesh(p.geo, q); h.raycast = () => {}; h.renderOrder = orden; h.userData.cvVidrio = true; o.add(h); return h; };
      o.renderOrder = p.capa; o.onBeforeRender = lugar; hija(m.userData.brillo, p.capa).onBeforeRender = lugar; const f = hija(new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true, side: THREE.DoubleSide }), 10); f.material.userData.tipo = "vidrio";
      if (!perfil.tintaPantalla) { const h = contornoTinta(o, 0.0005 * p.tinta, perfil); h.material.transparent = true; h.renderOrder = 11; h.userData.cvContorno = false; h.userData.cvVidrio = true; }
    }
  };
  g.userData.viste(nivel ?? nivelActual); return g;
}
