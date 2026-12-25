// El lugar de la maqueta de G, sin Chrome: node plantilla/pagina/pruebas/probar-maqueta.mjs
// Arma un modelo de relleno con el tope de triángulos y comprueba que entra igual que la maqueta sencilla.
import { register } from "node:module";
const V = new URL("../../interactivos/microscopio-demo/vendor/", import.meta.url).href;
register("data:text/javascript," + encodeURIComponent(`export const resolve=(s,c,n)=>s==="three"?{url:"${V}three.module.min.js",shortCircuit:true}:s.startsWith("three/addons/")?{url:"${V}addons/"+s.slice(13),shortCircuit:true}:n(s,c)`));
const THREE = await import("three"), { crearTemplo, ETAPAS, MAQUETA, TOPE } = await import("../templo.js");
let mal = 0; const ver = (ok, q) => { if (!ok) mal++; console.log((ok ? "bien  " : "FALLA ") + q); }, tinta = { value: new THREE.Color() };
const relleno = (tri, sin) => { const g = new THREE.Group(); ETAPAS.forEach((n, i) => { if (n === sin) return; const m = new THREE.Mesh(new THREE.PlaneGeometry(MAQUETA.ancho, 5, tri / 16, 1), new THREE.MeshBasicMaterial({ color: "#c8342f" })); m.name = n; m.position.y = i * 7 + 2.5; g.add(m); }); return g; };
const falla = (f) => { try { f(); return ""; } catch (e) { return e.message; } };
const a = crearTemplo({ ancho: 0.205, tinta }), b = crearTemplo({ ancho: 0.205, tinta, modelo: relleno(2976) }), g = b.grupo.children[1].geometry; g.computeBoundingBox();
ver(a.triangulos <= TOPE, `la sencilla: ${a.triangulos} triángulos`); ver(b.triangulos === 2976, "el relleno entra completo: " + b.triangulos); ver(Math.abs(g.boundingBox.max.x - g.boundingBox.min.x - 0.205) < 1e-6, "a su tamaño: 20.5 cm de la escena");
ver(new Set(g.attributes.aObra.array.filter((_, i) => i % 2 === 0)).size === 8, "sus ocho etapas se construyen por separado"); ver(b.puerta[0].distanceTo(a.puerta[0]) === 0 && b.alto === a.alto, "la cámara entra por la misma puerta");
ver(/tope/.test(falla(() => crearTemplo({ ancho: 0.205, tinta, modelo: relleno(3200) }))), "si pasa del tope, lo dice"); ver(/capilla_sur/.test(falla(() => crearTemplo({ ancho: 0.205, tinta, modelo: relleno(1600, "capilla_sur") }))), "si falta una etapa, dice cuál");
// el modelo de G, el de verdad: entra, mide lo mismo que la sencilla y la cámara llega a su puerta
const { GLTFLoader } = await import("three/addons/loaders/GLTFLoader.js"), { readFileSync } = await import("node:fs"), glb = readFileSync(new URL("../modelos/templo.glb", import.meta.url));
const G = (await new GLTFLoader().parseAsync(glb.buffer.slice(glb.byteOffset, glb.byteOffset + glb.byteLength), "")).scene, t = crearTemplo({ ancho: 0.205, tinta, modelo: G }), caja3 = (m) => new THREE.Box3().setFromObject(m.grupo.children[1]), A3 = caja3(a), T3 = caja3(t);
ver(t.triangulos <= TOPE, `la de G: ${t.triangulos} triángulos`); ver(Math.abs(T3.max.y - t.alto) < 1e-4 && Math.abs(A3.max.y - a.alto) < 1e-4, "las dos llegan a 45 m: la manta y la luz les quedan igual");
const sur = new THREE.Box3().setFromObject(G.getObjectByName("capilla_sur")), k = 0.205 / MAQUETA.ancho, p = t.puerta[0].clone().divideScalar(k); p.z += 6.8; ver(p.x > sur.min.x && p.x < sur.max.x && p.y > sur.min.y && p.y < sur.min.y + 4 && Math.abs(p.z - sur.max.z) < 0.5, "la puerta está en el frente de la capilla del sur");
// el contorno del cuarto: en una caja, las tres caras de cada esquina salen juntas; en una bola no engorda
const { orilla } = await import("../cuarto.js"), largo = (g) => { const n = orilla(g).attributes.normal, v = new THREE.Vector3(), l = []; for (let i = 0; i < n.count; i++) l.push(v.fromBufferAttribute(n, i).length()); return [Math.min(...l), Math.max(...l)]; };
const [c0, c1] = largo(new THREE.BoxGeometry(1, 0.2, 0.1)), [, s1] = largo(new THREE.SphereGeometry(0.1, 12, 8)); ver(Math.abs(c0 - Math.sqrt(3)) < 1e-3 && Math.abs(c1 - Math.sqrt(3)) < 1e-3 && s1 < 1.05, "contorno sin cortes en las esquinas");
console.log(mal ? mal + " fallas" : "TODO BIEN"); process.exit(mal ? 1 : 0);
