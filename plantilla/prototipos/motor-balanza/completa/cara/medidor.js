// Solo para las páginas de prueba: una tira con motor, calidad, mano y sonido de la moneda a un toque, los cuadros por segundo a la vista y «Medir», que gira la vista sola con las cuatro
// combinaciones. Cuenta cuadros de verdad: cada uno espera al anterior, así que si la tarjeta no alcanza, se nota. No se carga si la página no lo pide (data-cps)
const $ = (x) => document.getElementById(x), M = () => globalThis.__motor, META = 60, SEG = 4, CENTRO = [.012, .075, .03];
const PINTURA = { antes: "Antes", mezcla: "Mezcla", fuerte: "Fuerte", ahora: "Ahora" }, NIVEL = { ligera: "Ligera", alta: "Alta", deluxe: "Deluxe" }, espera = (ms) => new Promise((ok) => setTimeout(ok, ms)), cuadro = () => new Promise((ok) => requestAnimationFrame(ok));
let A = null, ocupada = false, son = 0, puesta = "";
/** qué suena al poner esa muestra, o al quitar la que está. undefined: lo de siempre */
globalThis.__moneda = (id) => { if (id) puesta = id; return son && puesta.startsWith("moneda") ? "moneda." + son : undefined; };
const yo = () => [...M().piezas].at(-1), T = () => yo().T;
async function nivel(v) { if (T().nivel === v) return; await T().elegir(v); for (let i = 0; i < 120 && (T().nivel !== v || T().cambiando); i++) await espera(60); }
const CAMBIA = {
  /* la mesa Pesar: cuatro pinturas, con su modelo y su mano */ pintura: () => { const L = ["antes", "mezcla", "fuerte", "ahora"]; M().pon({ pintura: L[(L.indexOf(M().pintura) + 1) % 4] }); },
  vista: () => A.PS.otra(A.va), cual: () => M().pon({ cual: M().cual === "nuevo" ? "hoy" : "nuevo" }), nivel: () => nivel(T().nivel === "alta" ? "ligera" : "alta"),
  /* el sonido de la moneda: el de hoy o uno de los tres que ya existen. Se oye al tocar y al ponerla o quitarla */
  son: () => { son = (son + 1) % 4; if (A.P.volumenActual() <= 0) A.sale("<p>El sonido está apagado. Préndelo en Ajustes para oír la moneda.</p>", "medidor", "Sin sonido"); else A.P.S.suena(son ? "moneda." + son : "muestra.pone"); },
  mano: () => { const m = globalThis.__manos; m.pon(m.cual === "personaje" ? "holograma" : "personaje"); },
};
function pinta() {
  const t = $("c-tira"); if (!t || t.hidden) return; const pon = (k, x) => { const b = t.querySelector(`[data-t=${k}] b`); if (b && b.textContent !== x) b.textContent = x; };
  if (ocupada) return;      // al medir, el contador se apaga: en un Moto costó 2 cuadros
  pon("cual", M().cual === "nuevo" ? "Nuevo" : "De hoy"); if (A.PS) pon("vista", A.PS.nombre); pon("nivel", NIVEL[T().nivel] ?? "…"); pon("pintura", PINTURA[M().pintura]); pon("mano", globalThis.__manos?.cual === "holograma" ? "De hoy" : "Azul");
  pon("son", son ? "N.º " + son : "De hoy"); const L = M().cuadros, a = performance.now(), v = L.filter((x) => a - x < 1000), d = v.length > 3 && a - v.at(-1) < 350 ? Math.round((v.length - 1) * 1000 / (v.at(-1) - v[0])) : null; pon("cps", d == null ? "—" : String(d)); t.querySelector("[data-t=cps] small").textContent = d == null ? "quieta" : "por seg.";
}
/** la vista de ida y vuelta: pon(segundo) dibuja un cuadro */
function vuelta() {
  const { T, op } = yo(), cam = op.camara, V = cam.position.constructor, c = new V(...CENTRO), p0 = cam.position.clone(), q0 = cam.quaternion.clone(), r = p0.clone().sub(c), dibuja = T.dibujar; T.dibujar = () => { M().recien = false; };      // el lazo de la pieza no pinta mientras se mide, y su revisión de «vista vacía» lo sabe
 
  return { pon(k) { const g = .5 * Math.sin(k * 1.9), s = Math.sin(g), o = Math.cos(g); cam.position.set(c.x + r.x * o + r.z * s, p0.y, c.z - r.x * s + r.z * o); cam.lookAt(c); cam.updateMatrixWorld(); dibuja.call(T); }, quita() { T.dibujar = dibuja; cam.position.copy(p0); cam.quaternion.copy(q0); cam.updateMatrixWorld(); } };
}
/** cuánto trabaja el aparato en cada cuadro, en ms: 60 no lo dice, porque la pantalla no pasa de ahí. Dibuja cuadros seguidos sin esperar a la pantalla y, en cada uno, espera a que la tarjeta
 *  termine (leer un punto la obliga). Página y tarjeta van aquí una tras otra; en uso normal trabajan a la vez, así que el tiempo libre de verdad es igual o mayor. No cuenta lo que el navegador
 *  tarda en juntar los botones con la imagen: para eso está «al doble», que dibuja todo dos veces en cada cuadro y vuelve a contar */
async function trabajo(pon, tandas = 6, por = 10) {
  const gl = A.P.renderer.getContext(), x = new Uint8Array(4), D = [], acaba = () => { const f = gl.getParameter(gl.READ_FRAMEBUFFER_BINDING); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, x); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, f); }; let k = 0;
  for (let v = 0; v <= tandas; v++) { await cuadro(); acaba(); for (let i = 0; i < por; i++) { const t = performance.now(); pon(k += 1 / 60); acaba(); if (v) D.push(performance.now() - t); } }      // la primera tanda no vale: la tarjeta apenas despierta
  D.sort((a, b) => a - b); return D[D.length >> 1];
}
/** lo de arriba, girando la vista de la pieza */
async function cuesta() { const G = vuelta(); try { return await trabajo(G.pon); } finally { G.quita(); } }
/** gira la vista SEG segundos, de ida y vuelta, y cuenta. Lo primero no vale: ahí se preparan los programas de dibujo */
async function gira(seg = SEG, doble = false) {
  const G = vuelta(), L = []; let t0 = 0;
  try { for (;;) { const t = await cuadro(); t0 ||= t; const k = (t - t0) / 1000; if (k > seg + .8) break; if (doble) G.pon(k - .008); G.pon(k); if (k > .8) L.push(t); } } finally { G.quita(); }
  const D = L.slice(1).map((x, i) => x - L[i]), tarde = L.slice(1).filter((_, i) => D[i] > 21), cada = tarde.slice(1).map((x, i) => x - tarde[i]).sort((a, b) => a - b), d = [...D].sort((a, b) => a - b), n = d.length; if (!n) return { cps: 0, lento: 0, nitidez: 1 };
  return { cps: Math.round(n * 1000 / (L.at(-1) - L[0])), lento: Math.round(d[Math.floor(n * .95)]), /* cuántos cuadros llegaron tarde, y cada cuánto: si es parejo, es un reloj */ tarde: tarde.length, cada: cada.length > 2 ? Math.round(cada[cada.length >> 1]) : 0, nitidez: M().cual === "nuevo" ? (yo().U?.E.escala ?? 1) : 1 };
}
async function mide() {
  if (ocupada) return; ocupada = true; const antes = [M().cual, T().nivel], pintada = M().pintura, S = [], h = A.sale(`<p id="m-dice" class="chica" role="status">Preparando…</p><div id="m-tabla"></div>`, "medidor", "Medir girando"), dice = (x) => { const e = $("m-dice"); if (e) e.textContent = x; };
  if (!globalThis.__lab) { A.va("completa"); await espera(900); } const C = $("cara"); C.classList.add("midiendo"); let i = 0, doble = 0, sinFondo = 0; const TOPE = 1000 / META, libre = (s) => Math.max(0, TOPE - s.ms), un = (x) => x.toFixed(1);
  try {
    const LB = globalThis.__lab; if (LB) {
      dice("El laboratorio, en ligera y en alta"); await espera(300); for (const r of await LB.mide(trabajo)) S.push({ ...r, lab: "Laboratorio" }); await LB.rapido(); await espera(1200); await nivel("alta");
      dice("Al llegar, en alta"); A.PS.yaVista("llegada"); A.P.cambio(); let hay = false; for (let v = 0; v < 6 && !hay; v++) { hay = await A.PS.traeCaras(true); if (!hay) await espera(500); }      // primero la vista: al trabajar, cada cuadro suelta esas imágenes
      if (hay) { A.P.cambio(); await espera(900); S.push({ c: "llegada", n: "alta", lab: "Al llegar", ...await gira(3), ms: await cuesta() }); } A.PS.yaVista("completa"); A.P.cambio(); await espera(700);
    }
    for (const c of A.PS ? ["nuevo"] : ["nuevo", "hoy"]) for (const n of ["ligera", "alta"]) { dice(`${++i} de ${A.PS ? 2 : 4}: ${c === "nuevo" ? "motor nuevo" : "motor de hoy"}, ${NIVEL[n].toLowerCase()}`); M().pon({ cual: c }); await nivel(n); await espera(700); S.push({ c, n, ...await gira(), ms: await cuesta() }); }
    if (A.PS) {      // en alta, trabajando: qué tan cerca está del límite, y cuánto de eso es el cuarto de atrás (lo primero que se simplificaría)
      dice("Al doble: todo se dibuja dos veces en cada cuadro"); doble = (await gira(3, true)).cps; dice("Sin el cuarto de atrás"); globalThis.__pesar.sinFondo = true; A.P.cambio(); await espera(300); try { sinFondo = await cuesta(); } finally { globalThis.__pesar.sinFondo = false; A.P.cambio(); }
    }
  } finally { C.classList.remove("midiendo"); M().pon({ cual: antes[0] }); await nivel(antes[1]); ocupada = false; }
  const gl = A.P.renderer.getContext(), x = gl.getExtension("WEBGL_debug_renderer_info"), gpu = x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : "?", nom = (s) => s.lab ? `${s.lab} · ${NIVEL[s.n]}` : A.PS ? `Trabajando · ${NIVEL[s.n]}` : `${s.c === "nuevo" ? "Nuevo" : "De hoy"} · ${NIVEL[s.n]}`, fin = S.at(-1);
  /* lo que se copia: primero la pintura, y en cada renglón la calidad y los cuadros por segundo. Lo demás, entre paréntesis */
  const texto = [`${A.PS ? "Estación Pesar" : "Balanza"} ${globalThis.__cara.version ?? ""}${A.PS ? ` · Pintura: ${PINTURA[pintada]}` : ""}`,
    ...S.map((s) => `${s.lab ?? (A.PS ? "Trabajando" : s.c === "nuevo" ? "Motor nuevo" : "Motor de hoy")} · Calidad ${NIVEL[s.n].toLowerCase()} · ${s.cps} cuadros por segundo (trabaja ${un(s.ms)} ms, libres ${un(libre(s))} de ${un(TOPE)}; lento ${s.lento} ms${s.tarde ? `; ${s.tarde} tarde${s.cada ? `, uno cada ${s.cada} ms` : ""}` : ""}${s.nitidez < 1 ? `; nitidez ${Math.round(s.nitidez * 100)} %` : ""})`),
    ...(A.PS ? [`En alta, trabajando: al doble, ${doble} por segundo; sin el cuarto de atrás, ${un(sinFondo)} ms`, `Memoria del cuarto: ${S.filter((s) => s.mb).map((s) => `en vivo ${s.n} ${s.mb.toFixed(0)} MB`).join(", ")}, la que más ${Math.round(A.PS.memoria.pico)} MB`] : []), `Pantalla ${innerWidth}×${innerHeight} ×${Math.round(devicePixelRatio * 100) / 100} · ${gpu}`].join("\n");
  dice(`${A.PS ? `Pintura: ${PINTURA[pintada]}. ` : ""}Meta: ${META} por segundo al girar. Cada cuadro tiene ${un(TOPE)} ms.`); const t = $("m-tabla"); if (!t) return;
  t.innerHTML = `<table><tr><th></th><th>Por segundo</th><th>Trabaja</th><th>Libre</th></tr>${S.map((s) => `<tr class="${s.cps >= META - 2 ? "si" : "no"}"><th>${nom(s)}</th><td>${s.cps}</td><td>${un(s.ms)}</td><td>${un(libre(s))}</td></tr>`).join("")}</table>${A.PS ? `<p class="chica">En alta, trabajando: si todo se dibuja dos veces, ${doble} por segundo. El cuarto de atrás ocupa ${un(Math.max(0, fin.ms - sinFondo))} ms.</p>` : ""}${S.some((s) => s.nitidez < 1) ? `<p class="chica">Mientras gira, usa menos nitidez que quieto: ${[...new Set(S.filter((s) => s.nitidez < 1).map((s) => `${NIVEL[s.n].toLowerCase()} al ${Math.round(s.nitidez * 100)} %`))].join(", ")}.</p>` : ""}<button type="button" class="boton principal" id="m-copia">Copiar resultado</button><p class="chica copia" id="m-texto"></p>`;
  $("m-texto").textContent = texto; $("m-copia").addEventListener("click", async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText(texto); b.textContent = "Copiado"; } catch { const r = document.createRange(); r.selectNodeContents($("m-texto")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = "Mantén presionado el texto para copiarlo"; } });
}
/** el ojo del motor (visual/vivo.js) a la vista: qué midió en la imagen de ahora, y un cuadro punteado donde algo se quema */
let quitaOjo = null; function ojo(si, solo = false) {
  const O = M().ojo; if (!O) return; O.prende(si); O.solo(si && solo); quitaOjo?.(); quitaOjo = null; $("c-ojo")?.remove(); $("c-quema")?.remove(); if (!si) return;
  const e = document.createElement("p"), q = document.createElement("i"); e.id = "c-ojo"; q.id = "c-quema"; q.hidden = true; $("cara").append(q, e); const un = (x) => x.toFixed(1), ve = () => { const d = O.dice, L = M().VISUAL.LIMITES, f = O.vigia?.informe(), malC = f && (f.saltos.length + f.bruscos.length + f.solos.length + f.destellos), v = f?.viajes.filter((x) => !x.corte).at(-1);
    const t = d.lecturas ? `<b data-mal="${!d.pasa}">Blanco quemado: ${un(d.mancha)} %</b> <span>límite ${L.quemado.mancha} %</span><br><span>${O.luz ? (d.cede > .01 ? "La luz bajó sola, solo en lo más claro" : "Luz sola: no hizo falta") : "Luz sola: apagada"}</span><br><b data-mal="${!!malC}">Cámara: ${malC ? "un brinco" : "sin brincos"}</b>${v ? ` <span>${un(v.rapidez)} de ${L.camara.rapidez}</span>` : ""}` : "Mirando…"; if (e.innerHTML !== t) e.innerHTML = t;
    q.hidden = !(d.donde && !d.pasa); if (!q.hidden) q.style.cssText = `left:${d.donde[0]}px;top:${d.donde[1]}px;width:${d.donde[2]}px;height:${d.donde[3]}px`; }; ve(); quitaOjo = A.cada(300, ve);
}
globalThis.__medidor = { ojo,
  /** cuánto baja la escena para dejarle su lugar a la tira, en celular */ alto: 50, mide, gira, cuesta,
  inicia(a) {
    A = a; document.documentElement.classList.add("con-tira"); const t = document.createElement("div"); t.id = "c-tira"; t.className = "tira"; t.setAttribute("role", "group"); t.setAttribute("aria-label", "Esta prueba");
    t.innerHTML = [a.PS ? ["vista", "Vista"] : ["cual", "Motor"], ["nivel", "Calidad"], a.PS ? ["pintura", "Pintura"] : ["mano", "Mano"], ["son", "Moneda"]].map(([k, n]) => `<button type="button" class="boton" data-t="${k}"><small>${n}</small><b></b></button>`).join("") + `<p data-t="cps"><b>—</b><small>quieta</small></p><button type="button" class="boton" data-t="mide"><small>Girando</small><b>Medir</b></button>`; $("cara").append(t);
    t.addEventListener("click", async (e) => { const b = e.target.closest("button"); if (!b || ocupada || b.ariaBusy === "true") return; if (b.dataset.t === "mide") { mide(); return; } b.ariaBusy = "true"; try { await CAMBIA[b.dataset.t](); } finally { b.ariaBusy = "false"; } A.quitaCirculos(); A.P.cambio(); pinta(); });
    pinta(); A.cada(300, pinta); document.addEventListener("pesar-vista", pinta); if (a.PS) void import("./pesar-comodidad.js");      // lo que le presta a las pruebas de comodidad
  },
};
