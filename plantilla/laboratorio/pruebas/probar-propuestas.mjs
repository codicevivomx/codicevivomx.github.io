// Las dos propuestas se arman con los datos reales, sin navegador: cada tema tiene su lugar, nada se sale del tope y nada listo va tapado.
//   node plantilla/laboratorio/pruebas/probar-propuestas.mjs
import { register } from "node:module"; import { readFileSync } from "node:fs";
const P = new URL("../../", import.meta.url).href, V = P + "interactivos/microscopio-demo/vendor/";
register("data:text/javascript," + encodeURIComponent(`export const resolve=(s,c,n)=>s==="three"?{url:"${V}three.module.min.js",shortCircuit:true}:s.startsWith("three/addons/")?{url:"${V}addons/"+s.slice(13),shortCircuit:true}:n(s,c)`));
const lee = (u) => JSON.parse(readFileSync(new URL(u, P))), THREE = await import("three"), { armarTemas } = await import("../datos.js"), D = armarTemas({ catalogo: lee("biblioteca/catalogo.json"), curriculo: lee("biblioteca/curriculo.json"), clase: lee("biblioteca/maestros/clase.json"), historia: lee("../historia/tenochtitlan/pagina/contenido.json"), temas: lee("laboratorio/temas.json") });
THREE.TextureLoader.prototype.loadAsync = async () => new THREE.Texture(); const aviso = console.error; console.error = () => {};      // en node no hay imágenes ni GLB: sale la maqueta sencilla
let mal = 0; const prueba = (n, si, d = "") => { console.log(si ? "  bien" : "  MAL ", n, d); if (!si) mal++; };
for (const cual of ["estante", "mesa"]) {
  console.log(cual); const E = new THREE.Scene(), L = await (await import(`../propuestas/${cual}.js`)).crear({ E, D });
  prueba("cada tema tiene su lugar", D.todos.every((t) => L.lugares.filter((l) => l.tema === t).length === 1), L.lugares.length + " de " + D.todos.length); prueba("un título por materia", L.titulos.length === D.materias.length);
  for (const u of [0, 0.4, 1]) L.avanzar({ dt: 0.016, vida: 1, u, ancha: true, materia: 0 }); for (const l of L.lugares) { l.cosa.grupo.visible = true; l.cosa.vive(1, 2); } E.updateMatrixWorld(true);
  let tri = 0, ll = 0, nan = 0; E.traverseVisible((o) => { if (o.isMesh) { const g = o.geometry; tri += (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); ll++; if (o.matrixWorld.elements.some(Number.isNaN)) nan++; } });
  prueba("cabe en 120,000 triángulos", tri <= 120000, Math.round(tri)); prueba("cabe en 200 llamadas", ll <= 200, ll); prueba("sin números rotos", !nan);
  for (const ancha of [true, false]) for (const v of [L.vista({ materia: L.inicio(ancha), ancha }), ...L.lugares.map((l) => L.vista({ tema: l.tema, materia: l.materia, ancha }))]) if (![v.x, v.y, v.z, v.w, v.h].every(Number.isFinite) || v.w <= 0) prueba("vista", false, JSON.stringify(v));
}
console.error = aviso; console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
