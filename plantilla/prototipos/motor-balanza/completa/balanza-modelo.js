// El modelo con detalle de la balanza, entregado a Tlahcuilo como si saliera del .glb: mismos nodos, mismos pivotes, mismos materiales del kit. No se baja nada
import * as THREE from "three";
import GRABADOS from "../formas/grabados.js";
import { conBalanza, abreGrabados, NODOS } from "../formas/balanza.js";
import { DETALLE } from "../motor/mejorado.js";
import { crudo } from "./hoy-objetos.js";

const hacer = conBalanza(abreGrabados(GRABADOS), { muestras: "sola" });
export function leer(nivel) {
  const M = hacer(DETALLE[nivel]), B = hacer(DETALLE.ligera), raiz = new THREE.Group(), g = { balanza: new THREE.Group() }; g.balanza.name = "balanza"; raiz.add(g.balanza);
  for (const [n, [, pos]] of Object.entries(NODOS)) { g[n] = new THREE.Group(); g[n].name = n; g[n].position.set(...pos); }
  for (const [n, [pa]] of Object.entries(NODOS)) g[pa ?? "balanza"].add(g[n]);
  for (const n of ["balanza_amortiguador", "balanza_escala_cero"]) { const o = new THREE.Group(); o.name = n; o.position.set(...(n === "balanza_amortiguador" ? [0.2045, 0.108, 0] : [0.2087, 0.108, 0.0249])); g.balanza_base.add(o); }
  for (const n of Object.keys(NODOS)) { const P = M.nodos.get(n).partes; if (P[0]) P[0].bajas = B.nodos.get(n).partes; for (const p of P) { const o = new THREE.Mesh(p.geo, crudo(p.mat)); o.userData.parte = p; g[n].add(o); } }
  return raiz;
}
/** los contornos del motor de hoy: finos en lo chico (tornillos, muescas) */
export const grosor = (g, malla) => g * (malla.userData.parte?.tinta ?? 1);
