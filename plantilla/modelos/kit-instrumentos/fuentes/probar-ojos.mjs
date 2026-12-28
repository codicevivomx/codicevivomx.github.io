// Los ojos del personaje y «de cerca» (kit/camara.js, crearOjos), sin navegador. uso: node probar-ojos.mjs   (desde la raíz del repositorio)
import { registerHooks } from "node:module"; import { pathToFileURL } from "node:url"; import { join } from "node:path";
const V = join(process.cwd(), "assets/js/vendor/three-r187"), url = (/** @type {string} */ x) => pathToFileURL(join(V, x)).href;
Object.assign(globalThis, { self: globalThis });
registerHooks({ resolve(e, c, n) { return e === "three" ? { url: url("three.module.min.js"), format: "module", shortCircuit: true } : e.startsWith("three/addons/") ? { url: url(e.slice(6)), format: "module", shortCircuit: true } : n(e, c); }, load(u, c, n) { return n(u, u.includes("three-r187") ? { ...c, format: "module" } : c); } });
const T = await import("three"), { crearOjos, OJOS } = await import(pathToFileURL(join(process.cwd(), "plantilla/interactivos/kit/camara.js")).href);
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const cuadros = { pie: { p: [0, 0.48, 0.66], t: [0, 0.195, 0.02] }, luz: { p: [0.36, 0.37, 0.54], t: [0.03, 0.165, 0] }, pones: { p: [0, 0.25, 0.36], t: [0, 0.12, 0], corre: [0.08, 0] } };
function mesa(/** @type {any} */ o = {}) {
  const camara = new T.PerspectiveCamera(30, 1, 0.005, 10), oyentes = /** @type {Record<string, any>} */ ({});
  const controles = { target: new T.Vector3(), object: camara, enableDamping: true, update() {}, addEventListener: (/** @type {string} */ n, /** @type {any} */ f) => { oyentes[n] = f; } };
  const S = { dedo: false, t: 0 }, O = crearOjos({ camara, controles, lienzo: { clientWidth: 433, clientHeight: 872 }, cuadros, ocupado: () => S.dedo, ...o });
  const corre = (/** @type {number} */ ms, /** @type {any} */ cada = null) => { for (const fin = S.t + ms; S.t < fin;) { S.t += 16; O.paso(S.t); cada?.(); } };
  return { O, S, camara, controles, oyentes, corre };
}
const en = (/** @type {any} */ v, /** @type {number[]} */ p) => v.distanceTo(new T.Vector3(...p)) < 1e-6;
{ // 1. los viajes
  const { O, camara, corre, controles } = mesa(); O.poner("pie"); O.proyectar();
  ok(camara.fov === 46 && en(camara.position, cuadros.pie.p), "llega de pie, a 46°");
  const c0 = camara.position.clone(); let mayor = 0, chueco = 0, ant = c0.clone(); O.ir("luz");
  corre(OJOS.viaje_ms + 40, () => { mayor = Math.max(mayor, ant.distanceTo(camara.position)); ant.copy(camara.position); chueco = Math.max(chueco, Math.abs(new T.Vector3(1, 0, 0).applyQuaternion(camara.quaternion).y)); });
  ok(en(camara.position, cuadros.luz.p) && en(controles.target, cuadros.luz.t) && !O.viajando(), "a los 0.5 s está en «luz»");
  ok(chueco < 1e-6, `el horizonte nunca se ladea (${chueco.toExponential(1)})`); ok(camara.fov === 46, "el ángulo no cambia en el camino");
  ok(mayor < c0.distanceTo(new T.Vector3(...cuadros.luz.p)) * 0.09, `sin saltos: lo más que avanza en un cuadro es ${(mayor * 1000).toFixed(1)} mm`);
  O.ir("pones"); corre(OJOS.viaje_ms + 40); ok(Math.abs(camara.view.offsetX + 0.08 * 433) < 0.01, "«la pones» recorre la imagen 8 % a la derecha");
}
{ // 2. nunca con el dedo abajo en un objeto
  const { O, S, camara, corre } = mesa(); O.poner("pie"); S.dedo = true; O.ir("luz"); corre(900); ok(en(camara.position, cuadros.pie.p) && O.pendiente() === "luz", "con el dedo en un objeto, la cabeza espera");
  S.dedo = false; corre(200); const medio = camara.position.clone(); S.dedo = true; corre(600); ok(medio.distanceTo(camara.position) < 1e-9 && !en(medio, cuadros.pie.p), "si el dedo baja a medio camino, se detiene ahí"); S.dedo = false; corre(560); ok(en(camara.position, cuadros.luz.p), "y al levantarlo termina de llegar");
}
{ // 3. girar en vacío y «Ver todo»
  const { O, camara, corre, oyentes } = mesa(); O.poner("luz"); ok(!O.girado, "«Ver todo» no sale si nadie giró"); oyentes.start(); ok(!O.girado, "un toque en vacío no cuenta como girar"); oyentes.change(); camara.position.set(0.5, 0.3, 0.1); ok(O.girado, "al girar en vacío, sí"); O.verTodo(); corre(540); ok(!O.girado && en(camara.position, cuadros.pie.p), "«Ver todo» lo pone de pie");
}
{ // 4. menos movimiento
  const { O, camara, corre } = mesa({ reducido: () => true }); O.poner("pie"); const ani = /** @type {any[]} */ ([]);
  Object.assign(globalThis, { document: { createElement: () => ({ style: {}, setAttribute() {}, getContext: () => ({ drawImage() {} }), animate: (/** @type {any} */ _k, /** @type {any} */ q) => ani.push(q.duration) }) } });
  O.ir("luz"); corre(100); ok(en(camara.position, cuadros.pie.p), "«menos movimiento»: la cámara no viaja"); O.dibujado(); ok(en(camara.position, cuadros.luz.p) && ani[0] === 250, "funde un cuadro en el otro en 0.25 s");
}
{ // 5. de cerca
  const hecho = { v: false }, { O, S, camara, corre } = mesa({ cerca: { gotero: [{ id: "gota", punto: [0, 0.12, 0.01], direccion: [0.2, 0.5, 1], distancia: 0.21, hecho: () => hecho.v }], laminilla: [{ id: "platina", punto: [0, 0.12, 0], lugar: () => [0, 0.12, 0.07], direccion: [0, 0.13, 0.36], distancia: 0.3828, corre: [0.08, 0] }] } });
  O.poner("luz"); let o = /** @type {any} */ ({ id: "laminilla", x: 0.12, z: 0.17 }); const anda = (/** @type {number} */ ms) => corre(ms, () => O.llevar(S.t, o, S.dedo));
  S.dedo = true; o.x = 0.01; o.z = 0.08; anda(800); ok(en(camara.position, cuadros.luz.p), "de cerca: con el dedo abajo no se acerca, aunque ya llegó");
  S.dedo = false; anda(100); ok(!O.enCerca(), "todavía de camino, Soltar no es azul"); anda(700); ok(O.enCerca() === "platina" && o, "al levantar el dedo se acerca, y la cosa sigue en la mano");
  ok(camara.position.distanceTo(new T.Vector3(0, 0.25, 0.36)) < 0.001, "la vista de cerca es el cuadro 4 de la hoja"); anda(4000); ok(O.enCerca() === "platina", "mientras no se suelta, ahí se queda");
  o = null; anda(1400); ok(O.enCerca() === "platina", "al soltar se ve el resultado"); anda(900); ok(!O.enCerca() && en(camara.position, cuadros.luz.p), "y a los 1.5 s la vista regresa sola");
  o = { id: "gotero", x: 0.02, z: 0.02 }; anda(900); ok(O.enCerca() === "gota", "el gotero también se acerca"); hecho.v = true; anda(2300); ok(!O.enCerca() && en(camara.position, cuadros.luz.p), "ya cayó la gota: regresa, con el gotero en la mano"); hecho.v = false; anda(1200); ok(!O.enCerca(), "y no se vuelve a acercar hasta que se aparte");
  o.x = 0.2; anda(50); o.x = 0; anda(900); ok(O.enCerca() === "gota", "al apartarlo y volver, sí"); o.x = 0.12; anda(700); ok(!O.enCerca(), "si se aleja con él, la vista regresa");
}
console.log(mal ? `${mal} FALLAS` : "TODO BIEN"); process.exit(mal ? 1 : 0);
