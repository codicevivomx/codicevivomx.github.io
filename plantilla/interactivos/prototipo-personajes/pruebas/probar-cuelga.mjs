// Lo colgado del perchero: no se mueve porque el alumno camine, no brinca al tomarlo y no cuesta en cada cuadro. Sin Chrome: node probar-cuelga.mjs
import { THREE, cargador, textura } from "./visor.mjs";
const { crearVestidor } = await import("../vestidor.js"), { normales } = await import("../suelto.js");      // después del visor, que dice dónde está three
const base = new URL("../../../pagina/horneado/", import.meta.url).href, vest = await crearVestidor({ cargador: cargador(), carga: async (n) => textura(`${base}${n}.webp`) }), c = new THREE.PerspectiveCamera(26, 0.5, 0.1, 30), anda = (n) => { for (let i = 0; i < n; i++) vest.paso(1 / 60, c); };
let mal = 0; const ver = (ok, que) => { console.log(ok ? "bien" : "MAL ", que); if (!ok) mal++; };
const puntos = (o) => { o.malla.updateWorldMatrix(true, false); const p = o.malla.geometry.attributes.position, s = []; for (let i = 0; i < p.count; i += 7) s.push(new THREE.Vector3().fromBufferAttribute(p, i).applyMatrix4(o.malla.matrixWorld)); return s; }, dif = (a, b) => Math.max(...a.map((p, i) => p.distanceTo(b[i]))) * 100;
const g = new THREE.SphereGeometry(1, 20, 12); g.computeVertexNormals(); const de3 = g.attributes.normal.array.slice(); normales(g); ver(de3.every((v, i) => Math.abs(v - g.attributes.normal.array[i]) < 1e-5), "las normales salen igual que con three");
for (const id of vest.IDS) {
  const a = vest.A[id]; for (const k of vest.IDS) { vest.desviste(vest.A[k]); vest.A[k].conBata = k === id; } vest.modo("elige", id); anda(90);
  const t = performance.now(); anda(120); const ms = (performance.now() - t) / 120, bata = puntos(a.bata), aro = puntos(a.goggles); vest.modo("prepara", id); let max = 0; for (let i = 0; i < 260; i++) { anda(1); max = Math.max(max, dif(bata, puntos(a.bata)), dif(aro, puntos(a.goggles))); }
  vest.pasa(a, "atento"); anda(30); const b0 = puntos(a.bata); vest.pasa(a, "bata"); anda(1); const toma = dif(b0, puntos(a.bata));
  ver(max < 2 && toma < 0.6 && ms < 2, `${id}: mientras camina se mueve ${max.toFixed(1)} cm · al tomarla ${toma.toFixed(1)} cm · ${ms.toFixed(2)} ms por cuadro`);
}
console.log(mal ? "HAY FALLAS" : "TODO BIEN"); process.exit(mal ? 1 : 0);
