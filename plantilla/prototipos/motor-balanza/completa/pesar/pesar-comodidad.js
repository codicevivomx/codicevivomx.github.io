// Lo que la estación Pesar le presta a las pruebas de comodidad (window.__comodidad, docs/comodidad.md): qué pasos hay, dónde está cada cosa y qué dice la pantalla. Solo se carga en la página de prueba.
// No cambia nada de la práctica. Lo que declara de cada control y de cada paso está en comodidad.json; aquí solo se mira la pantalla de verdad.
//   Además de lo que pide el contrato, presta cuatro cosas al medidor visual (visual/regla8.mjs): cajas(), cifras(), prueba y haz(paso)
const $ = (x) => document.getElementById(x), P = () => globalThis.__pz, PS = () => globalThis.__pesar, LAB = () => globalThis.__lab, espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
const PESAS = { pesa_500: ["mover_500", "jinete_500", "balanza_jinete_500g"], pesa_100: ["mover_100", "jinete_100", "balanza_jinete_100g"], pesa_10: ["mover_10", "jinete_10", "balanza_jinete_10g"] }, NODO = { perilla: "balanza_tornillo_cero" };
/** los pasos de pesar la moneda de $10 (10.3 g): cómo queda la balanza al empezar cada uno y qué se mueve */
const PASOS = { poner: { v: "completa", usa: ["moneda"] }, grande: { v: "brazos", m: 1, usa: ["pesa_100"] }, chica: { v: "brazos", m: 1, cien: 10, usa: ["pesa_10"] }, leer: { v: "brazos", m: 1, cien: 10, diez: .33, usa: [] } }; let en = "poner";
const px = (v) => { const q = P().aPantalla(v); return [q.x, q.y]; }, V = (...a) => new (P().THREE.Vector3)(...a);
const caja = (L) => { const x = L.map((q) => q[0]), y = L.map((q) => q[1]), a = Math.min(...x), b = Math.min(...y); return [a, b, Math.max(...x) - a, Math.max(...y) - b]; };
const nodo = (n) => P().partes[n] ?? P().escena.getObjectByName(n), esquinas = (o) => { const b = new (P().THREE.Box3)().setFromObject(o), L = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) L.push(px(V(x, y, z))); return caja(L); };
const parte = (c) => (c === "moneda" ? P().objetos.moneda_10 : nodo(PESAS[c]?.[2] ?? NODO[c])), rect = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 && getComputedStyle(e).visibility !== "hidden" && +getComputedStyle(e).opacity > .1 ? [r.x, r.y, r.width, r.height] : null; };
const enLienzo = (x, y) => { if (x < 3 || y < 3 || x > innerWidth - 3 || y > innerHeight - 3) return false; const q = document.elementFromPoint(x, y); return q?.tagName === "CANVAS" || !!q?.closest?.("#lienzo, #c-ayuda"); };
const mano = () => { const A = $("c-ayuda"); return A && !("no" in A.dataset) && A.firstChild ? rect(A.firstChild) : null; };
/** dónde está cada número grabado que hay que leer ahora: en la regla de 100, el de la pesa; para leer la masa, los tres. En metros desde el centro de la balanza con el brazo nivelado, medido en el modelo. Alto, en mm: el del .glb («Ahora») y el que se agrandó en formas/balanza.js (las demás pinturas); crecen hacia abajo */
const REGLA = { mover_500: [500, 100, .106, .005, [2.5, 3.2]], mover_100: [100, 10, .116, -.013, [2.2, 3.1]], mover_10: [10, 1, .096, .023, [2.2, 3.3]] };
function cifras() {
  const L = [], B = nodo("balanza_brazo"), que = en === "grande" ? ["mover_100"] : en === "chica" ? ["mover_10"] : en === "leer" ? ["mover_500", "mover_100", "mover_10"] : [], circulo = [...document.querySelectorAll("#c-aros .aro[data-toma]")].map(rect)[0]; if (!B) return L;
  for (const c of que) { const [max, cada, y0, z0, [chico, grande]] = REGLA[c], alto = globalThis.__motor.pintura === "ahora" ? chico : grande, baja = (alto - chico) / 2000, y = y0 - baja * .94, z = z0 + baja * .34, v = P().E[c.replace("mover", "jinete")], n = Math.round(v / cada) * cada, x = -.030 + .18 * n / max, w = (.0011 * String(n).length + .0004) * alto / 3.1, h = alto / 2000;
    if (c === "mover_10" && circulo) { L.push({ t: `${n} de la pesa roja, en su círculo`, caja: [circulo[0], circulo[1], circulo[2], circulo[3]], alto: alto / 1000 * circulo[2] / .034, soloAlto: true }); continue; }
    const q = [[-w, -h], [w, -h], [-w, h], [w, h]].map(([a, b]) => px(B.localToWorld(V(x + a - B.position.x, y + b * .94 - B.position.y, z - b * .34 - B.position.z)))), k = caja(q); L.push({ t: `${n} de la regla de ${max}`, caja: k, alto: k[3] }); }
  return L;
}
const estado = () => { const E = P().E, o = P().objetos.moneda_10?.position; return { jinete_500: E.jinete_500, jinete_100: E.jinete_100, jinete_10: E.jinete_10, cero: E.cero, muestra: E.muestra, ...(E.muestra === "moneda_10" ? { x: 0, y: 0, z: 0 } : { x: +(o?.x ?? 0).toFixed(4), y: +(o?.y ?? 0).toFixed(4), z: +(o?.z ?? 0).toFixed(4) }), lugar: E.lugar }; };      // ya en el platillo sube y baja con él: eso es la balanza, no el dedo
const quieta = () => !P().viaje() && !P().M()?.ocupada() && !PS().momento && globalThis.__balanza.quieto();
async function hasta(f, ms = 9000) { const t = performance.now(); while (performance.now() - t < ms) { if (f()) return true; await espera(50); } return false; }
/** deja la práctica al empezar ese paso, como si los de antes ya se hubieran hecho */
async function irA(id) {
  const Q = PASOS[id], p = P(); if (!Q) return 0; en = id; if (LAB()?.activo) { await LAB().rapido(); await hasta(() => LAB().fase === "trabaja" && PS().vista === "completa"); }
  if (!$("c-capa").hidden) document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); if (p.M()?.sostiene()) { p.acomodarMuestras(true); await hasta(() => !p.M().sostiene() && !p.M().ocupada(), 4000); } PS().frente = 0;
  for (const c of ["mover_500", "mover_100", "mover_10"]) p.moverPesa(c, 0, true); if (p.E.cero) p.moverCero(-p.E.cero); if (p.E.muestra !== "ninguna") p.quitarMuestra(); p.acomodarMuestras(true); p.cambio(); await espera(120); await hasta(() => p.E.muestra === "ninguna" && !p.viaje());
  if (Q.m) { p.ponerMuestra("moneda_10"); p.cambio(); await hasta(() => p.E.muestra === "moneda_10"); PS().yaVista("brazos"); if (Q.cien) p.moverPesa("mover_100", Q.cien, true); if (Q.diez) p.moverPesa("mover_10", Q.diez, true); p.cambio(); await espera(300); if (Q.diez) await hasta(() => PS().momento > 1 || PS().frente === 1, 6000); await hasta(() => quieta() && !PS().momento, 6000); if (PS().frente === 1) { PS().seguir(); await espera(100); } }
  else PS().yaVista("completa"); p.cambio(); await hasta(quieta); if (PS().vista !== Q.v) { PS().yaVista(Q.v); p.cambio(); } await espera(200); await hasta(quieta); return 1;
}
globalThis.__comodidad = {
  nombre: { moneda: "moneda", pesa_500: "pesa de 500 g", pesa_100: "pesa de 100 g", pesa_10: "pesa roja", perilla: "perilla del cero" }, valores: { moneda: ["muestra", "x", "y", "z"], pesa_500: ["jinete_500"], pesa_100: ["jinete_100"], pesa_10: ["jinete_10"], perilla: ["cero"] }, toca: [], mueveImagen: [],
  pasos: () => Object.keys(PASOS), acciones: () => ["poner", "grande", "chica"], paso: () => en, usa: () => PASOS[en].usa, frase: () => $("c-tit").textContent.trim(), irA,
  controles: () => Object.fromEntries(Object.keys(globalThis.__comodidad.nombre).map((c) => { const o = parte(c); if (!o) return [c, { x: 0, y: 0, ve: false }]; const q = c === "moneda" ? null : P().pantallaControl(PESAS[c]?.[0] ?? "girar_cero"), k = esquinas(o), x = q?.x ?? k[0] + k[2] / 2, y = q?.y ?? k[1] + k[3] / 2; return [c, { x, y, ve: enLienzo(x, y) }]; })),
  estado, lleva: () => (P().M()?.sostiene() ? "moneda" : Object.keys(PESAS).find((c) => PESAS[c][0] === P().E.agarrado) ?? null), tomar: () => ({ que: "moneda", paso: "poner", ...(({ x, y }) => ({ x, y }))(globalThis.__comodidad.controles().moneda) }),
  imagen: () => null, camara: () => P().camara.position.toArray().map((v) => v.toFixed(4)).join() + "|" + P().camara.quaternion.toArray().map((v) => v.toFixed(4)).join(), quieta, senal: () => !!mano(), rotulos: () => [...document.querySelectorAll("#c-aros .rot")].filter((e) => /pesa/i.test(e.textContent)).map((e) => e.textContent),
  principal: () => { const b = $("c-pie").querySelector(".principal"); return b && rect(b) ? b : null; },
  // ---- para el medidor visual
  /** [x, y, ancho, alto] de cada control, en px */ cajas: () => Object.fromEntries(Object.keys(globalThis.__comodidad.nombre).filter(parte).map((c) => [c, c === "pesa_10" && document.querySelector("#c-aros .aro[data-toma]") ? rect(document.querySelector("#c-aros .aro[data-toma]")) : esquinas(parte(c))])), cajaSenal: mano, cifras,
  /** lo que es solo de la prueba y no verá el alumno */ prueba: ["#c-tira", "#c-cps", "#c-ojo", "#c-quema"], /** la frase del paso y su velo: se leen antes, no compiten */ titulo: ["#c-tit", "#c-txt", ".cab"],
  /** qué cambió en la pantalla que explique un movimiento: lo que se lee arriba y en qué parte de la visita va */ porque: () => `${$("c-tit").textContent.trim()}|${LAB()?.fase ?? ""}`,
  camaraDe: () => { const c = LAB()?.activo ? LAB().esc?.camara : P().camara; return c ? { p: c.position.toArray(), q: c.quaternion.toArray(), fov: c.fov } : null; }, lienzo: () => P().lienzo,
  /** hace ese paso como queda cuando el alumno ya lo hizo, para ver qué hace la cámara después. Regresa cuántos ms hay que mirar */
  haz: (id) => { const p = P(); if (id === "abrir") { void LAB()?.rapido(); return 1600; } if (id === "poner") { p.ponerMuestra("moneda_10"); p.cambio(); return 4200; } if (id === "grande") { p.moverPesa("mover_100", 10, true); p.cambio(); return 1800; } if (id === "chica") { p.moverPesa("mover_10", .33, true); p.cambio(); return 6000; } if (id === "leer") { PS().seguir(); return 1500; } return 0; }, hechos: ["abrir", "poner", "grande", "chica", "leer"],
};
