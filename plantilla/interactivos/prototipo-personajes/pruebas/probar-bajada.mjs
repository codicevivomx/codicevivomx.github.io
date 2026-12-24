// Sin Chrome: monta la probeta con una página simulada y revisa lo que no se ve pero sí se puede medir.
//   node plantilla/interactivos/prototipo-personajes/pruebas/probar-bajada.mjs
// 1) Mientras baja el sólido, la pinza, el sólido y el agua caben en pantalla. 2) El paso termina al quedar bajo el agua, también si se suelta a medias. 3) La flecha dura hasta el final.
import assert from "node:assert/strict";
let ahora = 0, cola = [], relojes = []; const W0 = [[433, 831], [433, 936], [360, 740], [1366, 768]], ids = {};
const el = (id) => ids[id] ||= { id, hidden: id === "sigue" || id === "fichas", style: {}, dataset: {}, oye: {}, textContent: "", innerHTML: "", offsetHeight: 60, setAttribute() {}, setPointerCapture() {}, focus() {}, getContext: () => null, addEventListener(n, f) { this.oye[n] = f; }, getBoundingClientRect: () => ({ top: innerHeight - 90, bottom: 118 }) };
const pon = (k, v) => Object.defineProperty(globalThis, k, { value: v, writable: true, configurable: true });
pon("document", { getElementById: el, createElement: () => el("x" + Math.random()), documentElement: { dataset: {}, toggleAttribute() {}, dispatchEvent() {}, setAttribute() {} }, body: el("body"), addEventListener() {}, visibilityState: "visible" }); pon("window", globalThis); pon("addEventListener", () => {}); pon("removeEventListener", () => {});
pon("matchMedia", () => ({ matches: false, addEventListener() {} })); pon("getComputedStyle", () => ({ getPropertyValue: () => "1" })); pon("localStorage", { getItem: () => null, setItem() {} }); pon("location", { search: "", href: "http://localhost/" }); pon("navigator", { vibrate() {}, hardwareConcurrency: 8 }); pon("devicePixelRatio", 1); pon("screen", { width: 433, height: 831 });
pon("requestAnimationFrame", (f) => cola.push(f)); pon("performance", { now: () => ahora }); const st = globalThis.setTimeout; pon("setTimeout", (f, ms = 0) => { relojes.push([ahora + ms, f]); return relojes.length; });
const { crearProbeta } = await import("../probeta.js"); let P = null;
const avanza = (s, ve) => { for (let i = 0; i < s * 60; i++) { ahora += 1000 / 60; const L = cola; cola = []; for (const f of L) f(ahora); relojes = relojes.filter(([t, f]) => (t <= ahora ? (f(), false) : true)); ve?.(); } };
const px = (y) => P.vista.oy - (y - P.cam.y) * P.k, equis = (x) => P.vista.ox + (x - P.cam.x) * P.k;
for (const [w, h] of W0) {
  pon("innerWidth", w); pon("innerHeight", h); const pr = crearProbeta({ alCuadro: (p) => { P = p; } });
  const cabe = (donde) => { if (!P.fase.startsWith("baja")) return; const m = px(P.mano), sol = px(P.T.y + P.medio), agua = px(P.T.nivel); assert(m > P.vista.arriba - 1, `${w}: la pinza se sale por arriba ${donde} (${m | 0} < ${P.vista.arriba | 0})`); assert(agua < P.vista.abajo, `${w}: el agua se sale por abajo ${donde}`); assert(sol - m > 2.3 * P.k, `${w}: la pinza queda encima del sólido ${donde}`); min = Math.min(min, m); };
  let min = 1e9; const flecha = () => ids.marcas.innerHTML.includes('class="flecha"');
  for (const [tipo, liga, medio] of [["piedra", 57, 2.0], ["tornillo", 55, 2.58]]) {
    if (tipo === "piedra") pr.prende(); else ids.sigue.onclick(); avanza(1.5); pr.liga(liga); avanza(0.6); const T = () => pr.ver().tubos.at(-1), f0 = P.fase; assert(f0.startsWith("baja"));
    for (let y = 24; y > 12.6; y -= 0.4) { pr.baja(y); avanza(0.12, () => cabe(tipo)); } avanza(0.8, () => cabe(tipo)); assert(!T().listo && flecha(), `${w} ${tipo}: a medias, sigue la flecha`);
    // se suelta con el centro apenas bajo el agua: debe terminar solo
    pr.baja(T().nivel - 0.15); avanza(1.0, () => cabe(tipo)); const antes = T().listo; ids.cuelga.oye.pointerdown({ clientX: 0, clientY: 0, pointerId: 1 }); ids.cuelga.oye.pointerup({}); avanza(2.6, () => { if (P.fase === f0 && !T().listo) assert(flecha(), "la flecha se quitó antes de tiempo"); cabe(tipo); });
    assert(T().listo && P.fase !== f0, `${w} ${tipo}: el paso no terminó (${P.fase})`); assert(T().y + medio < T().nivel, `${tipo} quedó fuera del agua`); console.log(`${w}x${h} ${tipo}: bien · la pinza más alta, a ${min | 0} px (libre desde ${P.vista.arriba | 0}) · ${P.k.toFixed(1)} px por cm al leer · ya estaba listo al soltar: ${antes}`);
  }
  avanza(1); console.log(`   borde derecho libre junto a la pinza: ${((w - equis(P.T.x)) / P.k).toFixed(1)} cm`); pr.apaga(); avanza(0.1);
}
// y que quien apenas lo hunde del todo, sin soltar, también termine
pon("innerWidth", 433); pon("innerHeight", 831); { const pr = crearProbeta({ alCuadro: (p) => { P = p; } }); pr.prende(); avanza(1); pr.liga(57); avanza(0.4); pr.baja(59 * 0.1913 - 2.0); avanza(4); assert.equal(P.fase, "mira", "hundida al ras, el paso debe terminar"); }
console.log("Todo bien"); st(() => process.exit(0), 10);
