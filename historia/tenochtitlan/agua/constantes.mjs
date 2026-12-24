// constantes.mjs — trae del kit las constantes que ya existen, para no escribirlas dos veces.  node historia/tenochtitlan/agua/constantes.mjs
import { readFileSync, writeFileSync } from "node:fs";
const KIT = new URL("../../../plantilla/interactivos/kit/ollin/datos/", import.meta.url), lee = (n) => JSON.parse(readFileSync(new URL(n, KIT), "utf8"));
const busca = (o, k) => { if (o && typeof o === "object") { if (o[k] !== undefined) return o[k]; for (const v of Object.values(o)) { const r = busca(v, k); if (r !== undefined) return r; } } };
export function delKit() {
  const g = busca(lee("mecanica.json"), "g_m_s2").valor, n_aire = lee("optica.json").indices.aire.valor, densidad = busca(busca(lee("termico.json"), "agua"), "densidad_kg_m3").valor;
  return { nota: "Generado por constantes.mjs desde plantilla/interactivos/kit/ollin/datos (mecanica, optica y termico). No se edita a mano; prueba.mjs avisa si el kit cambió.", g, n_aire, densidad };
}
if (process.argv[1]?.endsWith("constantes.mjs")) { const c = delKit(); writeFileSync(new URL("constantes.json", import.meta.url), JSON.stringify(c, null, 1) + "\n"); console.log(c); }
