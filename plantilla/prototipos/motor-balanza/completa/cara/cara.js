// La cara de la práctica «Pesar la moneda de $10»: interfaz 1.3.0 encima de la balanza REAL. Aquí no hay física, ni reglas, ni masas: todo se le pregunta a la pieza
// (globalThis.__pz, lo publica el armador) y ella decide. Quién hace cada cosa: Maitl lleva la moneda y las pesas; Ollin mueve el fiel; Tlamatini dice en qué paso va y
// qué está mal; Caquiztli suena; Amatl anota en el cuaderno; el motor pinta la escena y los dos círculos. La cara solo pone cámara, texto, botón, mano y círculos.
import { crearYollotl } from "./yollotl.js";
const $ = (x) => document.getElementById(x), limita = (x, a, b) => Math.min(b, Math.max(a, x)), ancha = () => innerWidth >= 900 && innerWidth > innerHeight, ee = () => (document.body.dataset.tamano === "proyector" ? 1.65 : 1);
const C = $("cara"), nb = (t) => t.replace(/(\d) g/g, "$1\u00a0g"); let P = null, W = innerWidth, H = innerHeight, vista = "completa", paso = "pesar", S = null, regreso = false, circulos = [], centroRoja = .003, escribiendo = false, voz = "", botones = "", dedo = null, logrado = null;
/** lo que se puede pesar en esta práctica. El nombre largo y el corto; los datos (masa, fuente) son de la pieza */
const COSAS = { moneda_10: ["la moneda de $10", "la moneda"], moneda_5: ["la moneda de $5", "la moneda"], moneda_2: ["la moneda de $2", "la moneda"], moneda_1: ["la moneda de $1", "la moneda"], moneda_50c: ["la moneda de 50 centavos", "la moneda"], piedra: ["la piedra de río", "la piedra"], botella_1l: ["la botella de agua de 1 L", "la botella"] };
let cosa = "moneda_10", guiada = true, fuera = false, conoce = false, tapada = true;
const px = (x, y, z) => { const q = P.aPantalla(new P.THREE.Vector3(x, y, z)); return [q.x, q.y]; }, yo = () => [...globalThis.__motor.piezas].at(-1);
/** la estación (completa/pesar/pesar.js), si la página la trae: pone los ojos y decide cuándo se mueven */ const PS = globalThis.__pesar ?? null;

// ---------------------------------------------------------------- Yollotl (kit/yollotl.js de motores/yollotl, abd56d3e, copiado tal cual)
// Con la portada encima, o con el cuaderno a pantalla llena, la pieza está «tapada»: no dibuja, no suena y sus relojes esperan. Al cerrar suelta lo que ocupa
const Y = crearYollotl({ pieza: "balanza" }), quitan = new Map(); let nReloj = 0;
/** los setInterval y setTimeout de la pieza y del kit pasan por aquí al empaquetar (lista de docs/yollotl.md, «Para la etapa 2») */
globalThis.__relojes = { cada: (f, ms) => { const id = `y${++nReloj}`; quitan.set(id, Y.cada(ms, f)); return id; }, luego: (f, ms = 0) => { const id = `y${++nReloj}`; quitan.set(id, Y.luego(ms, () => { quitan.delete(id); f(); })); return id; }, quita: (id) => { quitan.get(id)?.(); quitan.delete(id); }, hora: Y.hora };

// ---------------------------------------------------------------- dónde va cada cosa
/** la franja que le toca a la escena: sin el texto y sin el botón (o la hoja) de abajo */
function zona() { const e = ee(); if (ancha()) return { x0: 394 * e, x1: W - 64 * e, y0: 12 * e, y1: H - 16 * e, e }; const h = escribiendo ? $("c-capa").getBoundingClientRect().top : 0; return { x0: 8, x1: W - 8, y0: (124 + (globalThis.__medidor && document.documentElement.classList.contains("con-tira") ? globalThis.__medidor.alto : 0)) * e, y1: (h || H - 68 * e) - 8, e }; }
/** arriba los tres brazos con su aguja; abajo, los dos círculos con su nombre. Lo que sobra se reparte */
function reparte() {
  const z = zona(), an = z.x1 - z.x0, al = z.y1 - z.y0, pc = ancha(), x0 = pc ? -.222 : -.052, x1 = pc ? .236 : .232, m = Math.min(an / (x1 - x0), al * (pc ? .46 : .36) / (pc ? .142 : .098)), arr = m * (pc ? .084 : .046), aba = m * (pc ? .058 : .052), rot = 34 * z.e;
  const l1 = Math.round(limita(Math.min(an * .51, al - arr - aba - rot - 16), 104, 220 * Math.min(1.5, z.e))), l2 = Math.round(l1 * (pc ? .8 : .69)), sobra = Math.max(0, al - arr - aba - l1 - rot); return { z, x0, x1, m, l1, l2, yb: z.y0 + sobra * .42 + arr, yc: Math.round(z.y0 + sobra * .80 + arr + aba) };
}
/** la cámara de la pieza abre 30°; la de la estación, lo que ven tus ojos */ const FOV_ = () => Math.tan((P?.camara.fov ?? 30) * Math.PI / 360);
/** la cámara del kit centra lo que mira en la franja que dejan libre dos barras: aquí se le dice cuál franja */
const franja = (a, b) => { document.body.style.setProperty("--c-arriba", `${Math.max(0, a - 6)}px`); document.body.style.setProperty("--c-abajo", `${Math.max(0, H - b - 6)}px`); return b - a; };
function pose(n) {
  if (!P) return null; W = innerWidth; H = innerHeight; vista = n; const V = P.THREE.Vector3, FOV = FOV_(), deOjos = PS?.pose(n, { zona, reparte, franja, W, H, ancha: ancha(), escribiendo }); if (deOjos) return deOjos;
  if (n === "completa") { const z = zona(), t = new V(.012, .075, .03), s = Math.min(H / 2 / .3057 / .9, (z.x1 - z.x0) / 2 / .3057 / .8045), hf = franja(ancha() ? 0 : H * .15, H); return { t, p: t.clone().addScaledVector(new V(.2, .36, 1).normalize(), hf / 2 / FOV / s) }; }
  if (n === "brazos") { const r = reparte(), hf = franja(0, limita(2 * r.yb, H * .4, H)), t = new V((r.x0 + r.x1) / 2, .103, 0), d = hf / 2 / (PS ? PS.tan() * hf / H : FOV) / r.m, el = 14.4 * Math.PI / 180; return { t, p: t.clone().add(new V(0, d * Math.sin(el), d * Math.cos(el))) }; }      // 14.4°: la práctica pide leer a menos de 15° de la altura del fiel
  franja(130, H - (n === "cero" ? 260 : 90)); return null;
}
/** la respuesta ya quedó revisada: si no se borra, al subir la vista la pieza cuenta «leer desde arriba» aunque se haya leído bien */
const yaLeida = () => { if (logrado !== null) P.E.respondio = false; };
const va = (n) => { quitaCirculos(); yaLeida(); PS ? PS.ve(n) : P.irA(n); };

// ---------------------------------------------------------------- los círculos «de cerca»: el modelo de verdad, con el motor que esté puesto
const xRoja = () => P.X0 + P.LARGO * P.E.jinete_10 / 10 - .065, miraRoja = () => [centroRoja - .03, .1035, .02];
/** en la estación los círculos van donde los puso Diseño (pesar-trabaja-corregido-433): debajo de la balanza, que se ve completa */
const enSuLugar = () => { const e = ee(); if (ancha()) { const l1 = Math.round(limita(H * .33 - 40 * e, 120, 300)), l2 = Math.round(l1 * .70), y = Math.round(H - 50 * e - l1); return { l1, l2, x1: Math.round(W * .475 - l1 / 2), x2: Math.round(W * .665 - l2 / 2), y1: y, y2: y + l1 - l2 }; } const l1 = Math.round(Math.min(W * .508, H - 138 - H * .575)), l2 = Math.round(l1 * .673), y = Math.round(H - 138 - l1); return { l1, l2, x1: Math.round(W * .291 - l1 / 2), x2: Math.round(W * .785 - l2 / 2), y1: y, y2: Math.round(H - 156 - l2) }; };
function ponCirculos() {
  quitaCirculos(); const r = reparte(), z = r.z, e = z.e, an = z.x1 - z.x0, b = 4 * e, m = ancha() ? 70 * e : limita((an - r.l1 - r.l2) * .42, 20, 44), x1 = Math.round((z.x0 + z.x1) / 2 - (r.l1 + r.l2 + m) / 2), x2 = Math.round(x1 + r.l1 + m), corto = W < 400 ? "" : ", de cerca"; siguePesa(true);
  const pon = (id, nombre, lado, x, y, mira, desde, radio) => { const a = document.createElement("div"), t = document.createElement("div"); a.className = "aro"; a.style.cssText = `left:${x - b}px;top:${y - b}px;width:${lado + 2 * b}px;height:${lado + 2 * b}px`; t.className = "rot"; t.textContent = nombre; t.style.cssText = `left:${x + lado / 2}px;top:${y + lado + 12 * e}px`; $("c-aros").append(a, t); if (id === "roja" && !escribiendo) { a.dataset.toma = ""; a.setAttribute("role", "slider"); a.setAttribute("aria-label", "Pesa roja, de cerca: arrástrala para moverla"); a.addEventListener("pointerdown", tomaRoja); } const c = { id, mira, desde, radio, x, y, lado }; circulos.push(c); return c; };
  if (vista === "cero" || guion()?.aguja()) { const l = Math.round(132 * e); pon("aguja", "La aguja" + corto, l, Math.round(z.x1 - l - 12 * e), Math.round(z.y1 - l - (vista === "cero" ? 42 : 78) * e), [.2102, .108, .025], [0, .017, .295], .0125); yo().circulos(circulos); $("c-aros").classList.add("ya"); return; }
  if (PS && !escribiendo) { const q = enSuLugar(); pon("roja", "La pesa roja" + corto, q.l1, q.x1, q.y1, miraRoja(), [0, .0815, .33], .0170); pon("aguja", "La aguja" + corto, q.l2, q.x2, q.y2, [.2118, .108, .025], [0, .017, .295], .0104); $("c-aros").insertAdjacentHTML("afterbegin", '<svg id="c-hilos" aria-hidden="true"><path/><path/></svg>'); hilos(); enRaya(); yo().circulos(circulos); $("c-aros").classList.add("ya"); return; }
  pon("roja", "La pesa roja" + corto, r.l1, x1, r.yc, miraRoja(), [0, .0815, .33], .0128); pon("aguja", "La aguja" + corto, r.l2, x2, r.yc + r.l1 - r.l2, [.2102, .108, .025], [0, .017, .295], .0125);
  yo().circulos(circulos); $("c-aros").classList.add("ya");
}
/** una línea une cada círculo con lo que enseña */
let deHilos = ""; function hilos() { const h = document.getElementById("c-hilos"); if (!h) { deHilos = ""; return; } const L = [px(xRoja() + .001, .0995, .021), px(.2022, .1080, .022)].map((p, i) => { const c = circulos[i], x = c.x + c.lado / 2, y = c.y + c.lado / 2, d = Math.hypot(p[0] - x, p[1] - y) || 1, r = c.lado / 2 + 3; return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${(x + (p[0] - x) * r / d).toFixed(1)} ${(y + (p[1] - y) * r / d).toFixed(1)}`; }), k = L.join(); if (k === deHilos) return; deHilos = k; L.forEach((d, i) => h.children[i].setAttribute("d", d)); }
/** la aguja llegó y se quedó quieta: su círculo se pone verde y lo dice */
function enRaya() { const i = circulos.findIndex((c) => c.id === "aguja"); if (i < 0 || !S) return; const si = S.en_cero && S.carga > 0, a = $("c-aros").querySelectorAll(".aro")[i], t = $("c-aros").querySelectorAll(".rot")[i]; if (a.classList.contains("logrado") === si) return; a.classList.toggle("logrado", si); t.textContent = si ? "La aguja, en la raya" : `La aguja${W < 400 ? "" : ", de cerca"}`; cabe(t); }
/** un letrero no se sale de la pantalla: se recorre lo que haga falta */
function cabe(t) { t.style.marginLeft = ""; const r = t.getBoundingClientRect(), m = Math.min(0, W - 8 - r.right) + Math.max(0, 8 - r.left); if (Math.abs(m) > .5) t.style.marginLeft = `${m.toFixed(1)}px`; }
/** con el teclado abierto se quedan si caben: es cuando más hacen falta */
const caben = () => { const r = reparte(); return r.yc + r.l1 + 34 * r.z.e <= r.z.y1 + 4; };
function quitaCirculos() { if (!circulos.length) return; circulos = []; deHilos = ""; $("c-aros").classList.remove("ya"); $("c-aros").replaceChildren(); yo().circulos([]); }
/** la pesa se mueve dentro de su círculo; al llegar cerca de la orilla, el círculo la acompaña */
function siguePesa(sin = false) { const x = P.LARGO * P.E.jinete_10 / 10, m = .0062, antes = centroRoja; if (x < centroRoja - m) centroRoja = x + m; else if (x > centroRoja + m) centroRoja = x - m; centroRoja = limita(centroRoja, .003, .178); if (sin || antes === centroRoja || !circulos[0]) return; circulos[0].mira = miraRoja(); yo().mueveCirculo(circulos[0]); }
/** en el círculo el dedo mueve la pesa a la escala del círculo: ahí una raya de 0.1 g mide varios puntos */
function tomaRoja(ev) {
  if (!P.enMesa() || dedo) return; ev.preventDefault(); const a = ev.currentTarget, gpp = circulos[0].radio * 2 / circulos[0].lado / P.LARGO * 10; let x = ev.clientX; dedo = { id: ev.pointerId }; try { a.setPointerCapture(ev.pointerId); } catch { /* viene de la mano */ } P.tomarControl("mover_10"); P.E.agarrado = "mover_10"; P.E.orden_mal = false; C.classList.add("arrastra"); P.cambio();
  const mueve = (e) => { if (e.pointerId !== dedo?.id) return; P.controlesDe().empujar("mover_10", (e.clientX - x) * gpp); x = e.clientX; }, suelta = (e) => { if (e.pointerId !== dedo?.id) return; dedo = null; for (const [n, f] of [["pointermove", mueve], ["pointerup", suelta], ["pointercancel", suelta]]) a.removeEventListener(n, f); P.soltarPesa("mover_10"); P.revisarOrden("mover_10"); P.E.agarrado = "nada"; C.classList.remove("arrastra"); P.cambio(); };
  a.addEventListener("pointermove", mueve); a.addEventListener("pointerup", suelta); a.addEventListener("pointercancel", suelta);
}

// ---------------------------------------------------------------- la mano: señala y se arrastra igual que su objeto
const junta = (L, m = 0) => ({ left: Math.min(...L.map((p) => p[0])) - m, right: Math.max(...L.map((p) => p[0])) + m, top: Math.min(...L.map((p) => p[1])) - m, bottom: Math.max(...L.map((p) => p[1])) + m });
/** la caja en pantalla de lo que se va a pesar. Su tamaño se mide una vez: recorrer todos sus puntos en cada cuadro cuesta */
const MEDIDA = {}; function cajaCosa() { const g = P.objetos[cosa], m = MEDIDA[cosa] ??= (() => { const b = new P.THREE.Box3().setFromObject(g); return [b.min.sub(g.position), b.max.clone().sub(g.position)]; })(), q = g.position, L = []; for (const x of [m[0].x, m[1].x]) for (const y of [m[0].y, m[1].y]) for (const z of [m[0].z, m[1].z]) L.push(px(q.x + x, q.y + y, q.z + z)); return junta(L); }
/** lo que hay que mirar en este paso, en cajas de la pantalla: nada lo tapa. Lo usan la mano para acomodarse y la prueba del lugar de los botones */
function protegidas() {
  const L = []; if (!P) return L; if (vista === "completa") { const c = P.centroPlatillo(); L.push({ ...junta([0, 1, 2, 3, 4, 5, 6, 7].map((i) => px(c.x + Math.cos(i * .785) * .076, c.y, c.z + Math.sin(i * .785) * .076))), que: "el platillo" }); if (P.objetos[cosa] && P.E.muestra !== cosa) L.push({ ...cajaCosa(), que: COSAS[cosa][1] }); }
  if (vista === "brazos") L.push({ ...junta([[-.046, .127, -.018], [.166, .127, -.018], [-.046, .094, .024], [.166, .094, .024]].map((k) => px(...k))), que: "los tres brazos" }); for (const c of circulos) L.push({ left: c.x, right: c.x + c.lado, top: c.y, bottom: c.y + c.lado, que: c.id === "roja" ? "la pesa roja" : "la aguja" }); return L;
}
const deRect = (e) => { const r = e.getBoundingClientRect(); return r.width && getComputedStyle(e).visibility !== "hidden" ? [{ left: r.left, right: r.right, top: r.top, bottom: r.bottom }] : []; };
/** de todos los lados del objeto, el que tiene espacio */
function lado(L, hacia) {
  const e = ee(), R = 28 * e + 2, z = zona(), o = [...protegidas(), ...[...C.querySelectorAll("#c-tit, #c-txt, .q, .pie .boton, .rot")].flatMap(deRect)], f = 26 * e; let mejor = null, m = 1e9;
  L.forEach(([x, y], i) => { const b = { left: x - R - (hacia === "izquierda" ? f : 0), right: x + R + (hacia === "derecha" ? f : 0), top: y - R - (hacia === "arriba" ? f : 0), bottom: y + R + (hacia === "abajo" ? f : 0) }; let k = i * 3; for (const [d, q] of [[z.x0 - b.left, 40], [b.right - z.x1, 40], [z.y0 - 30 - b.top, 40], [b.bottom - (H - 12), 40]]) if (d > 0) k += d * q; for (const r of o) { const w = Math.min(b.right, r.right) - Math.max(b.left, r.left), h = Math.min(b.bottom, r.bottom) - Math.max(b.top, r.top); if (w > 0 && h > 0) k += Math.min(w, h) * 12; } if (k < m) { m = k; mejor = [x, y]; } }); return mejor;
}
/** cuánto le falta a una pesa (g). La pieza lo sabe en sus pasos de pesar; al leer ya no, y aquí se sigue ayudando si la mueven */
const falta = (w) => { const E = P.E, piso = (v, p) => Math.floor(v / p + 1e-9) * p; return w === "mover_500" ? piso(S.carga, 100) - E.jinete_500 : w === "mover_100" ? piso(S.carga - E.jinete_500, 10) - E.jinete_100 : S.desequilibrio; };
let manoDe = "", manoEn = null;
function ayuda() {
  const A = $("c-ayuda"), e = ee(), D = 28 * e, libre = guiada && !guion()?.sinAyuda() && !conoce && !dedo && !P.gesto() && !P.M()?.ocupada() && $("c-capa").hidden && !P.viaje(); let d = null;
  if (libre && paso === "pesar" && P.objetos[cosa] && P.enMesa()) { const q = cajaCosa(), c = [(q.left + q.right) / 2, (q.top + q.bottom) / 2], m = D + 32 * e; d = [lado([[c[0], q.bottom + m], [q.right + m, c[1]], [q.left - m, c[1]]], "arriba"), "arriba", `Llevar ${COSAS[cosa][1]} al platillo`, c]; }
  if (libre && paso === "mover" && circulos.length === 2 && !S.en_cero) { const w = P.pesaQueSigue(), f = falta(w); if (Math.abs(f) > .051) { const h = f > 0 ? "derecha" : "izquierda"; if (w !== "mover_10") { const c = P.pantallaControl(w); d = [lado([[c.x, c.y - D - 24 * e], [c.x + D + 40 * e, c.y - D - 10 * e], [c.x, c.y + D + 54 * e]], h), h, `Mover la pesa de ${P.PESAS[w].max} g`, [c.x, c.y]]; } else { const k = circulos[0], c = [k.x + k.lado / 2, k.y + k.lado / 2]; d = [lado([[c[0], k.y - D - 14 * e], [k.x + k.lado + D + 6 * e, k.y + D], [c[0], k.y + k.lado + 46 * e + D]], h), h, "Mover la pesa roja", null]; } } }
  { const LB = globalThis.__lab, va = LB?.fase === "trae"; if (libre && !LB?.activo && !PS?.base && (va && P.E.cargada === "guardada" || LB?.fase === "guarda" && P.enMesa() && S.carga <= 0 && S.lectura <= 0)) { const c = px(.02, .012, .055 - .2 * P.E.lugar); d = [[c[0], c[1] + (va ? D + 8 * e : -D - 30 * e)], va ? "abajo" : "arriba", va ? "Traer la balanza" : "Guardar la balanza", c]; } }
  if (PS?.frente === 1 && vista === "altura" && !P.viaje() && $("c-capa").hidden) {      // el ojo, a la altura de la aguja y pegado a su torre: dice desde dónde se mira
    const c = px(.236, .108, .025); delete A.dataset.no; manoEn = null; if (manoDe !== "ojo") { manoDe = "ojo"; A.innerHTML = ayudante("ojo", { nombre: "Tus ojos, a la altura de la aguja", hacia: "izquierda", estado: "logrado" }) + '<i class="mirada"></i>'; A.firstChild.tabIndex = -1; A.firstChild.style.pointerEvents = "none"; } const ox = Math.round(Math.min(W - D - 8, c[0] + D + 30 * e)); A.style.setProperty("--hueco", `${Math.max(0, Math.min(38 * e, ox - D - px(.2235, .108, .025)[0] - 3 * e)).toFixed(1)}px`); A.style.transform = `translate(${ox}px,${Math.round(c[1])}px)`; return; }
  if (!d) { A.dataset.no = ""; manoEn = null; return; } delete A.dataset.no; const k = d[1] + d[2]; if (k !== manoDe) { manoDe = k; A.innerHTML = ayudante("mano", { nombre: d[2], hacia: d[1], estado: "mueve" }); } manoEn = d; A.style.transform = `translate(${Math.round(d[0][0])}px,${Math.round(d[0][1])}px)`;
}
/** arrastrar la mano es arrastrar su objeto: el gesto se le pasa al lienzo (o al círculo), corrido hasta donde está el objeto. Va con otro número de dedo: con el mismo, el
    lienzo se quedaba con el dedo de verdad y el gesto llegaba sin correr */
$("c-ayuda").addEventListener("pointerdown", (ev) => {
  if (!manoEn) return; ev.preventDefault(); const dst = manoEn[3] ? P.lienzo : $("c-aros").querySelector("[data-toma]"), dx = manoEn[3] ? manoEn[3][0] - ev.clientX : 0, dy = manoEn[3] ? manoEn[3][1] - ev.clientY : 0, A = $("c-ayuda"); A.dataset.toma = ""; A.setPointerCapture(ev.pointerId);
  const pasa = (n) => (e) => { if (e.pointerId !== ev.pointerId) return; dst.dispatchEvent(new PointerEvent(n, { bubbles: true, cancelable: true, pointerId: 9001, pointerType: e.pointerType, isPrimary: true, button: 0, buttons: n === "pointerup" ? 0 : 1, clientX: e.clientX + dx, clientY: e.clientY + dy })); if (n === "pointerup" || n === "pointercancel") { delete A.dataset.toma; for (const [x, f] of F) A.removeEventListener(x, f); } }, F = [["pointermove", pasa("pointermove")], ["pointerup", pasa("pointerup")], ["pointercancel", pasa("pointercancel")]];
  pasa("pointerdown")(ev); for (const [x, f] of F) A.addEventListener(x, f);
});

// ---------------------------------------------------------------- qué dice en cada paso
/** ¿lo que trae la mano caería en el platillo? El plato mide 7.6 cm de radio */
/** hacia dónde falta: en una pantalla plana, algo puede verse encima del platillo y estar atrás */
const haciaDonde = () => { if (sobrePlatillo()) return PS ? "Toca Soltar" : "Ya está sobre el platillo: suéltala."; const o = P.objetos[P.M().sostiene()?.id ?? P.M().sostiene()]?.position, c = P.centroPlatillo(); if (!o) return "Llévala al platillo."; const e = P.camara.matrixWorld.elements, n = Math.hypot(e[8], e[10]) || 1, fx = -e[8] / n, fz = -e[10] / n, dx = c.x - o.x, dz = c.z - o.z, hondo = dx * fx + dz * fz, lado = -dx * fz + dz * fx;
  if (PS) return Math.hypot(dx, dz) < .058 ? "Súbela con la flecha" : Math.abs(lado) > Math.abs(hondo) ? (lado > 0 ? "Llévala más a la derecha" : "Llévala más a la izquierda") : hondo < 0 ? "Tráela un poco hacia ti" : "Aléjala un poco";
  if (Math.hypot(dx, dz) < .058) return "Está muy abajo: súbela con la flecha."; if (Math.abs(lado) > Math.abs(hondo)) return lado > 0 ? "Muévela a la derecha, hasta el platillo." : "Muévela a la izquierda, hasta el platillo."; return hondo < 0 ? "Está detrás del platillo: tráela hacia ti." : "Está delante del platillo: aléjala un poco."; };
const sobrePlatillo = () => { const o = P.objetos[P.M().sostiene()?.id ?? P.M().sostiene()], c = P.centroPlatillo(); return !!o && Math.hypot(o.position.x - c.x, o.position.z - c.z) < .058 && o.position.y > c.y - .004; };
const CARGA = () => nb(`${S.jinete_500 ? `${S.jinete_500} g de la de 500, ` : ""}${S.jinete_100} g de la pesa de 100 y ${S.jinete_10.toFixed(1)} g de la roja.`);
const OTRA = ["sobre", "Pesar otra cosa", otra];
/** otra práctica encima de esta (completa/y-si/ysi.js): dice sus textos y botones; lo que no dice, sigue igual */
const guion = () => (fuera ? null : globalThis.__guion);
/** la estación: una sola frase corta por paso; la explicación sale al tocarla (interfaz-unica.md, 5). Regresa [frase, explicación, botones] */
function pasoCorto() {
  const [larga, corta] = COSAS[cosa], M = P.M(), LAB = globalThis.__lab, dL = LAB?.dice(S, { logrado, porQue, corta: corta[0].toUpperCase() + corta.slice(1) }); if (dL && !(avisoDe && LAB.fase !== "cuarto" && !LAB.activo)) { dL[1] ??= `${CARGA()} Ya está en tu cuaderno.`; return dL; }
  if (avisoDe) return [avisoDe.t, avisoDe.x, logrado === null && paso === "mover" && S.en_cero && !escribiendo && !PS.momento ? [["principal", "Escribir la masa", escribe]] : []];
  if (P.carga3d()) return [P.E.cargada === "guardada" ? "Se está guardando" : "La balanza viene hacia ti", "Va tomada de la base, despacio.", []];
  if (!P.enMesa()) return ["La balanza está lista", "", [["principal", "Pesar algo", PS.rapido]]];
  if (PS.momento === 1) return ["Lleva la aguja a la raya", "", []]; if (PS.momento > 1) return [PS.momento === 3 ? "¡En equilibrio!" : "", "", []];
  if (PS.frente === 1) return ["Mira la aguja de frente", "Desde arriba parece que marca otra raya: es el error de paralaje. A la altura de tus ojos se lee bien.", P.viaje() ? [] : [["principal", "Seguir", PS.seguir]]];
  if (vista === "cero") return Math.abs(S.desequilibrio) <= .051 || S.carga > 0 ? [S.carga > 0 ? `Quita ${corta} del platillo` : "La aguja ya está en 0", S.carga > 0 ? "El cero se ajusta con el platillo vacío." : "Así empieza bien la siguiente pesada.", [["principal", "Listo", () => va("completa")]]] : ["Gira la perilla hasta el 0", "La perilla está a la izquierda. Cada vuelta mueve un poco la aguja.", [["principal", "Listo", () => va("completa")]]];
  if (vista === "platillo") return [P.E.platillo_limpio ? "El platillo está limpio" : "Pasa el paño por el platillo", "El polvo también pesa.", [["sobre", "Pasar el paño", () => P.limpiarPlatillo()], ["principal", "Listo", () => va("completa")]]];
  if (logrado !== null) return [`${logrado.toFixed(1)} g: así se pesa`, `${CARGA()} Ya está en tu cuaderno.`, [["sobre", "¿Por qué?", porQue], ["principal", "Pesar otra cosa", otra]]];
  if (paso === "pesar") { if (!M?.sostiene()) return [`Lleva ${corta} al platillo`, `Es ${larga}. Tómala con el dedo: no cae hasta que tocas Soltar.`, []]; const h = haciaDonde(); return sobrePlatillo() ? ["Toca Soltar", "Ya está sobre el platillo. Al soltarla, el platillo baja.", []] : [h, "Tiene que quedar arriba del platillo para soltarla ahí.", []]; }
  if (vista === "puesta") return ["El platillo bajó", `Ahora ${corta} pesa más que las pesas en cero. Falta equilibrar.`, []];
  if (S.carga > 610) return ["Pesa demasiado para esta balanza", `Llega a 610 g y ${corta} tiene más. Quítala del platillo.`, [["principal", "Pesar otra cosa", otra]]];
  if (regreso) return ["Mueve las pesas", "Para saber la masa hay que equilibrarla.", [["principal", "Volver a las pesas", () => { regreso = false; va("brazos"); }]]];
  if (S.en_cero && S.carga > 0) return ["¿Cuánto marca?", "Suma lo que marcan las tres pesas: la de 500, la de 100 y la roja.", escribiendo ? [] : [["principal", "Escribir la masa", escribe]]];
  const w = P.pesaQueSigue(), f = falta(w); if (Math.abs(f) <= .051) return ["Suelta y espera a la aguja", "Se mece un poco antes de quedarse quieta.", []];
  return ["Lleva la aguja a la raya", !guiada ? "Mueve las tres pesas, de la grande a la chica." : P.textoAtoro(S) || (w === "mover_10" ? (f > 0 ? "Falta poco: recorre la pesa roja." : "Te pasaste un poco: regresa la roja.") : f > 0 ? `Falta masa: recorre la pesa de ${P.PESAS[w].max} g.` : `Te pasaste: regresa la pesa de ${P.PESAS[w].max} g.`), []];
}
let avisoDe = null; const CORTOS = [[/muy cerca/i, "Despacio: ya casi llega"], [/recarg/i, "No te recargues en la mesa"], [/espera a que se detenga/i, "Espera a que se detenga"], [/no coincide/i, "Todavía no: vuelve a sumar"], [/bájala despacio/i, "Bájala más despacio"], [/desde arriba/i, "Baja los ojos a su altura"], [/hasta su lugar/i, "Llévala hasta el fondo"], [/hasta la mesa, al frente/i, "Tráela hasta el frente"], [/lleno|primero lleva la balanza/i, "Primero trae la balanza"]];
/** lo que avisa la pieza ocupa el lugar del paso y luego se lo regresa: nunca hay dos mensajes */
function avisa(t, ms) { t = nb(t.replace(/\bel fiel\b/g, "la aguja").replace(/\bEl fiel\b/g, "La aguja").replace(/\bdel fiel\b/g, "de la aguja").replace(/\bal fiel\b/g, "a la aguja")); const c = CORTOS.find(([r]) => r.test(t))?.[1] ?? t.split(/(?<=[.!?])\s|:\s/)[0].replace(/\.$/, ""); avisoDe = { t: c, x: t }; quitaNota?.(); quitaNota = Y.luego(ms, () => { avisoDe = null; P.cambio(); }); P.cambio(); }
function abreFrase(si) { const e = $("c-tit"), b = si && !!$("c-txt").textContent; C.classList.toggle("explica", b); e.setAttribute("aria-expanded", String(b)); }
function dice() {
  let t = "", x = "", b = []; const [larga, corta] = COSAS[cosa], de = `Pesa ${larga}`;
  const g = !conoce && !P.carga3d() && P.enMesa() && vista !== "cero" && vista !== "platillo" ? guion()?.dice(S) : null;
  if (g) [t, x, b] = g; else if (PS && !conoce) [t, x, b] = pasoCorto();
  else if (conoce) { t = "Conoce las partes"; x = $("ficha").hidden ? "Toca una parte de la balanza." : ""; b = [["sobre", "Una por una", () => P.abrirRecorrido()], ["principal", "Volver a pesar", () => conocer(false)]]; }
  else if (P.carga3d()) { t = P.E.cargada === "guardada" ? "Se está guardando" : "La balanza"; x = "Va tomada de la base, despacio."; }
  else if (!P.enMesa()) { t = "La balanza está guardada"; x = "Se guarda con las pesas en cero y el platillo vacío."; b = [["principal", "Ponerla en la mesa", () => P.cargar()]]; }
  else if (vista === "cero") { t = "Ajusta el cero"; x = S.carga > 0 ? "Quita lo que hay en el platillo para ajustarlo." : Math.abs(S.desequilibrio) <= .051 ? "La aguja ya está en 0." : "Gira la perilla hasta que la aguja quede en 0."; b = [["principal", "Listo", () => va("completa")]]; }
  else if (vista === "platillo") { t = "El platillo, de cerca"; x = P.E.platillo_limpio ? "Está limpio." : "Tiene polvo. Pásale el paño."; b = [["sobre", "Pasar el paño", () => P.limpiarPlatillo()], ["principal", "Listo", () => va("completa")]]; }
  else if (logrado !== null) { t = `${logrado.toFixed(1)} g: así se pesa`; x = `${CARGA()} Ya está en tu cuaderno.`; b = [["sobre", "¿Por qué?", porQue], ["principal", "Pesar otra cosa", otra]]; }
  else if (paso === "pesar") { t = de; x = !P.M()?.sostiene() ? "Llévala al platillo." : haciaDonde(); b = [OTRA]; }
  else if (S.carga > 610) { t = "Pesa demasiado"; x = `Esta balanza llega a 610 g y ${corta} tiene más. Quítala del platillo.`; b = [["principal", "Pesar otra cosa", otra]]; }
  else if (regreso) { t = "Ya está en el platillo"; x = "Para saber su masa, mueve las pesas."; b = [["principal", "Volver a las pesas", () => { regreso = false; va("brazos"); }]]; }
  else if (S.en_cero && S.carga > 0) { t = `¿Qué masa tiene ${corta}?`; x = W < 400 ? "La aguja ya está en 0. Suma las tres pesas." : "La aguja ya está en 0. Suma lo que marcan las tres pesas."; b = escribiendo ? [] : [["principal", "Escribir la masa", escribe]]; }
  else { t = "Lleva la aguja al 0"; const w = P.pesaQueSigue(), f = falta(w), pista = P.textoAtoro(S); x = !guiada ? "Mueve las tres pesas, de la grande a la chica." : pista || (Math.abs(f) <= .051 ? "Ahí es. Suelta y espera a la aguja." : w === "mover_10" ? (f > 0 ? "Falta poco: recorre la pesa roja." : "Te pasaste un poco: regresa la roja.") : f > 0 ? `Falta masa: recorre la pesa de ${P.PESAS[w].max} g.` : `Te pasaste: regresa la pesa de ${P.PESAS[w].max} g.`); }
  x = nb(x); t = nb(t); if (t + x !== voz) { const otra1 = $("c-tit").textContent !== t; voz = t + x; $("c-tit").textContent = t; $("c-txt").textContent = x; if (PS) { $("c-tit").disabled = !x; if (otra1) abreFrase(false); } }
  const f = b.map((k) => k[1]).join(); if (f !== botones) { botones = f; $("c-pie").replaceChildren(...b.map(([c, n, h]) => { const e = document.createElement("button"); e.type = "button"; e.className = `boton ${c}`; e.textContent = n; e.addEventListener("click", h); return e; })); }
}

// ---------------------------------------------------------------- las hojas: Ajustes y lo que se abre desde ahí
const sale = (html, clase, titulo) => hoja(`<div class="panel-cabeza"><h2 class="tit">${titulo}</h2><button type="button" class="boton icono" data-a="cerrar" aria-label="Cerrar">${ic("cerrar")}</button></div>${html}`, clase);
function hoja(html, clase) { const c = $("c-capa"); c.innerHTML = `<div class="superficie ${clase}" role="dialog" aria-modal="true">${html}</div>`; c.hidden = false; C.classList.add("hoja"); c.firstChild.addEventListener("click", (e) => { if (e.target.closest("[data-a=cerrar]")) cierraHoja(); }); return c.firstChild; }
function cierraHoja() { const era = escribiendo; escribiendo = false; $("c-capa").hidden = true; $("c-capa").replaceChildren(); C.classList.remove("hoja"); if (era && vista === "brazos") { yaLeida(); P.irA("brazos"); quitaCirculos(); } P.cambio(); }
/** qué se pesa: la cosa elegida aparece en la mesa y se lleva con la mano, igual que la moneda. Lo que necesita otros pasos abre su práctica */
function otra() {
  const f = (id, n, d) => `<button type="button" class="boton fila" data-id="${id}"${id === cosa ? ' aria-current="true"' : ""}><span>${n}<small>${d}</small></span></button>`, h = sale(`<div class="lista">${Object.keys(COSAS).map((id) => f(id, P.MUESTRAS()[id].nombre, id === "botella_1l" ? "¿La aguanta esta balanza?" : id === "piedra" ? "Usa también la pesa de 100 g." : "Va directo al platillo.")).join("")}${f("polvo", "Sal de mesa", "Es polvo: se pesa dentro del vidrio de reloj.")}${f("caliente", "Crisol recién calentado", "¿Se puede pesar así?")}</div>`, "elige", "¿Qué quieres pesar?");
  h.addEventListener("click", (e) => { const b = e.target.closest("[data-id]"); if (!b) return; cierraHoja(); COSAS[b.dataset.id] ? elige(b.dataset.id) : comoHoy(b.dataset.id); });
}
const CASA = { vidrio_reloj: [-.105, .135], moneda_1: [.026, .163] }, LEJOS = {}; let casas = null;
function acomoda() {      // sobre la mesa, solo lo de esta práctica
  casas ??= Object.fromEntries(Object.entries(P.FORMAS).map(([id, f]) => [id, [f.casa, f.casaCel]])); let i = 0;
  for (const [id, f] of Object.entries(P.FORMAS)) { const si = id === cosa ? (id === "botella_1l" ? [-.02, .19] : [-.018, .150]) : cosa === "moneda_10" || id === "vidrio_reloj" ? CASA[id] : null; f.casa = f.casaCel = si ?? (LEJOS[id] ??= [-.40 + .085 * i, -.345]); i++; if (P.objetos[id]) P.objetos[id].visible = !!si; }
  P.escena.getObjectByName("tapete").visible = false;
}
function elige(id) { cosa = id; logrado = null; regreso = false; acomoda(); P.elegirPractica("una"); P.abrirGuia(guiada && id === "moneda_10"); P.acomodarMuestras(true); P.irA("completa"); P.cambio(); globalThis.__lab?.eligio(); }
/** las prácticas que todavía no tienen su versión 1.3.0 abren la pieza como es hoy, entera. Regresar vuelve a la moneda */
function comoHoy(practica, antes = null) {
  quitaCirculos(); fuera = true; logrado = null; document.body.classList.remove("con-cara"); C.classList.add("fuera"); for (const [id, f] of Object.entries(P.FORMAS)) { [f.casa, f.casaCel] = casas[id]; if (P.objetos[id]) P.objetos[id].visible = true; } P.escena.getObjectByName("tapete").visible = true;
  if (practica) { P.elegirPractica(practica); P.abrirGuia(true); } P.acomodarMuestras(true); dispatchEvent(new Event("resize")); antes?.(); P.cambio();
}
function volverALaCara() { P.modoConocer(false); P.abrirGuia(false); fuera = false; document.body.classList.add("con-cara"); C.classList.remove("fuera"); dispatchEvent(new Event("resize")); voz = botones = ""; elige("moneda_10"); }
function conocer(si) { conoce = si; quitaCirculos(); yaLeida(); $("c-nota").hidden = true; document.body.classList.toggle("conociendo", si); P.modoConocer(si); P.irA("completa"); P.cambio(); }
/** la explicación de Tlamatini (contenido/por-que/balanza.json): un escalón a la vez */
function porQue() {
  const L = P.PQ().momentos(), m = L.find((k) => k.id === P.PQ().estado().id) ?? L.find((k) => k.id === "palanca"); if (!m) return; let n = 1;
  const E3 = [["que_paso", "Qué pasó"], ["por_que", "Por qué"], ["regla", "La regla"]], h = sale(`<div class="escalones"></div><button type="button" class="boton principal" data-n></button>`, "porques", m.titulo), pinta = () => { h.querySelector(".escalones").innerHTML = E3.slice(0, n).map(([k, t], i) => `<div class="escalon${i === n - 1 ? " nuevo" : ""}"><b>${i + 1}</b><div><h3>${t}</h3><p></p></div></div>`).join(""); h.querySelectorAll(".escalon p").forEach((p, i) => { p.textContent = m[E3[i][0]]; }); h.querySelector("[data-n]").textContent = n < 3 ? E3[n][1] : "Entendido"; }; pinta();
  h.querySelector("[data-n]").addEventListener("click", () => { if (n < 3) { n++; pinta(); } else cierraHoja(); });
}
/** los mismos controles de la pieza, con botones: para quien no puede arrastrar */
function alternativos() {
  const F = [["mover_500", "Pesa de 500 g"], ["mover_100", "Pesa de 100 g"], ["mover_10", "Pesa roja, de 10 g"], ["girar_cero", "Perilla del cero"]], h = sale(`${F.map(([c, n]) => `<div class="paso" data-c="${c}"><button type="button" class="boton icono" data-d="-1" aria-label="${n}: menos">${ic("menos")}</button><span>${n}<b></b></span><button type="button" class="boton icono" data-d="1" aria-label="${n}: más">${ic("mas")}</button></div>`).join("")}<button type="button" class="boton" data-pone></button>`, "botones", "Mover con botones");
  const pinta = () => { for (const p of h.querySelectorAll(".paso")) { const c = p.dataset.c; p.querySelector("b").textContent = c === "girar_cero" ? (P.E.cero ? `${P.E.cero > 0 ? "+" : "−"}${Math.abs(P.E.cero).toFixed(2)} g` : "al centro") : nb(`${c === "mover_10" ? P.E.jinete_10.toFixed(1) : P.E[P.PESAS[c].v]} g`); } h.querySelector("[data-pone]").textContent = P.E.muestra === "ninguna" ? `Poner ${COSAS[cosa][1]}` : `Quitar ${COSAS[cosa][1]}`; }; pinta();
  h.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.d) { const c = b.closest(".paso").dataset.c, d = +b.dataset.d; if (c === "girar_cero") P.moverCero(d * .05); else P.pasoPesa(c, d); } else if ("pone" in b.dataset) P.E.muestra === "ninguna" ? P.ponerMuestra(cosa) : P.quitarMuestra(); else return; P.cambio(); requestAnimationFrame(pinta); });
}
const suma = () => aviso3(S.carga > 0 || S.lectura > 0 ? `${S.jinete_500} g + ${S.jinete_100} g + ${S.jinete_10.toFixed(1)} g: súmalos.` : "Las tres pesas están en cero.");
const aviso3 = (t) => globalThis.__cara.aviso(t, 6000);
/** Ajustes: lo que no hace falta en el paso. Ninguna función de la pieza se perdió; la tabla está en LEEME.md */
function ajustes() {
  const M = globalThis.__motor, T = yo().T, tr = (que, nombre, L, va) => `<div class="renglon"><h3>${nombre}</h3><div class="pestanas" role="radiogroup" aria-label="${nombre}" data-que="${que}">${L.map(([v, n]) => `<button type="button" class="pestana" role="radio" aria-checked="${v === va}" data-v="${v}">${n}</button>`).join("")}</div></div>`, sw = (que, nombre, si, d = "") => `<label class="interruptor"><span>${nombre}${d ? `<small>${d}</small>` : ""}</span><input type="checkbox" data-que="${que}"${si ? " checked" : ""}><i></i></label>`, bo = (que, n) => `<button type="button" class="boton" data-que="${que}">${n}</button>`;
  const h = sale(`${tr("cual", "Motor", [["nuevo", "El nuevo"], ["hoy", "El de hoy"]], M.cual)}${tr("nivel", "Calidad", [["ligera", "Ligera"], ["alta", "Alta"], ["deluxe", "Deluxe"]], T.nivel)}${guion() ? guion().ajustes() : tr("mundo", "Salón", [["tierra", "De día"], ["noche", "De noche"]], M.mundo)}
    <div class="grupo-s">${sw("sonido", "Sonido", P.volumenActual() > 0)}${sw("guia", "Ayuda paso a paso", guiada, "La mano y las pistas")}${sw("manos", "Mano al arrastrar", $("a-manos").checked)}${sw("luz", "Luz del salón prendida", C.dataset.luz === "prendida", "Letra y botones más marcados")}${sw("cps", "Cuadros por segundo", !$("c-cps").hidden, "Solo para esta prueba")}</div>
    ${guion() ? "" : `<h3>La balanza</h3><div class="dos">${bo("cero", "Ajustar el cero")}${bo("ceros", "Pesas a cero")}${bo("platillo", "Limpiar el platillo")}${bo("guardar", "Guardarla")}${bo("alternativos", "Mover con botones")}${bo("suma", "Ver la suma")}</div>
    <h3>Aprender</h3><div class="dos">${PS ? "" : bo("conocer", "Conocer las partes")}${bo("foto", "Una lectura real")}${PS ? "" : bo("prueba", "Ponte a prueba")}${bo("resumen", "Mi sesión")}</div>
    ${PS ? "" : `<h3>Otras prácticas <small>abren con la interfaz de hoy</small></h3><div class="dos">${bo("p:solido", "Un sólido")}${bo("p:monedas", "Dos monedas")}${bo("p:polvo", "Un polvo")}${bo("p:caliente", "Algo caliente")}</div>`}`}
    <h3>Esta prueba</h3><div class="dos">${bo("medir", "Medir los dos motores")}${bo("mas", "Más ajustes")}</div><p id="c-mide" class="chica" aria-live="polite" hidden></p>`, "ajustes", "Ajustes");
  const cierra = (f) => () => { cierraHoja(); f(); }, HAZ = { cero: cierra(() => va("cero")), ceros: cierra(() => { for (const c of Object.keys(P.PESAS)) P.moverPesa(c, 0, true); }), platillo: cierra(() => va("platillo")), guardar: cierra(() => P.cargar()), alternativos: () => { cierraHoja(); alternativos(); }, suma: cierra(suma), conocer: cierra(() => conocer(true)), foto: cierra(() => P.abrirFoto()), prueba: cierra(() => P.PRUEBA()?.abrir(true)), resumen: cierra(() => P.abrirResumen()), mas: cierra(() => $("b-ajustes").click()), "ef-mide": async () => { const p = $("c-mide"); p.hidden = false; p.textContent = "Midiendo cada efecto…"; p.scrollIntoView({ block: "end" }); await new Promise((ok) => setTimeout(ok, 80)); try { p.textContent = await guion().mide(); } catch (e) { p.textContent = "No se pudo medir: " + String(e).slice(0, 80); } p.scrollIntoView({ block: "end" }); }, medir: async () => { const p = $("c-mide"); p.hidden = false; p.textContent = "Midiendo…"; p.scrollIntoView({ block: "end" }); await new Promise((ok) => setTimeout(ok, 80)); try { p.textContent = await globalThis.__motorMide(); } catch (e) { p.textContent = "No se pudo medir: " + String(e).slice(0, 80); } p.scrollIntoView({ block: "end" }); } };
  h.addEventListener("click", async (e) => {
    const p = e.target.closest(".pestana"), b = e.target.closest(".boton[data-que]"); if (b) return b.dataset.que.startsWith("p:") ? (cierraHoja(), comoHoy(b.dataset.que.slice(2))) : HAZ[b.dataset.que]?.(); if (!p) return;
    const q = p.parentNode.dataset.que, v = p.dataset.v; if (q === "nivel") { p.setAttribute("aria-busy", "true"); await T.elegir(v); for (let i = 0; i < 80 && T.nivel !== v; i++) await new Promise((ok) => setTimeout(ok, 60)); p.removeAttribute("aria-busy"); } else M.pon({ [q]: v }); for (const k of p.parentNode.children) k.setAttribute("aria-checked", String(k === p)); if (circulos.length) quitaCirculos(); P.cambio();
  });
  h.addEventListener("change", (e) => { const i = e.target, q = i.dataset.que, si = i.checked; if (q === "sonido") { if (!si) volumen = P.volumenActual() || volumen; P.ponerVolumen(si ? volumen : 0); } else if (q === "guia") { guiada = si; if (cosa === "moneda_10" && P.E.muestra === "ninguna" && P.enMesa()) P.abrirGuia(si); } else if (q === "manos") { $("a-manos").checked = si; $("a-manos").dispatchEvent(new Event("change")); } else if (q === "luz") { if (si) C.dataset.luz = "prendida"; else delete C.dataset.luz; } else if (q === "cps") verCps(si); else if (q.startsWith("ef:")) guion()?.ajuste(q.slice(3), si); P.cambio(); });
}
function cuaderno() { P.C().abrir().then(() => { const d = document.querySelector("dialog.cv-amatl, dialog[open]"); if (!d) return; const l = d.querySelector("header > button"); if (!l.dataset.ya) { l.dataset.ya = ""; l.innerHTML = ic("regresar"); l.setAttribute("aria-label", "Regresar a la balanza"); } const r = d.getBoundingClientRect(), llena = r.width >= innerWidth - 2 && r.height >= innerHeight - 2; if (llena) { Y.tapar(true); d.addEventListener("close", () => Y.tapar(false), { once: true }); } }); }
// ---- cuadros por segundo: cuenta los que el motor de verdad dibujó en el último segundo. Quieta no dibuja, y así lo dice
let paraCps = null; function verCps(si) { const e = $("c-cps"); e.hidden = !si; paraCps?.(); paraCps = null; if (!si) return; const pinta = () => { if ($("cara").classList.contains("midiendo")) { e.style.visibility = "hidden"; return; } e.style.visibility = ""; const L = globalThis.__motor.cuadros, a = performance.now(); while (L.length && a - L[0] > 1000) L.shift(); let peor = 0, n = 0; for (let i = 1; i < L.length; i++) { const d = L[i] - L[i - 1]; if (d < 400) { peor = Math.max(peor, d); n += d; } } const t = L.length < 4 || a - L.at(-1) > 350 ? "<b>quieta</b>no dibuja" : `<b>${Math.round((L.length - 1) * 1000 / n)}</b>por segundo<br>peor ${Math.round(peor)} ms`; if (e.innerHTML !== t) e.innerHTML = t; }; pinta(); paraCps = Y.cada(400, pinta); }
/** Amatl guarda solo la primera pesada (su regla «primera_masa»). Las que siguen se anotan aquí, para que «ya está en tu cuaderno» siempre sea cierto */
async function anota() { const C2 = P.C(), que = P.MUESTRAS()[cosa].nombre, g = `${logrado.toFixed(1)} g`; if ((await C2.paginas()).some((p) => p.id === "h:balanza:primera_masa")) C2.guardar({ tipo: "medicion", titulo: `Masa: ${que}`, datos: [["Qué pesé", que], ["Masa", g]] }); }
/** la masa se escribe aquí y la revisa la pieza, con sus reglas de siempre: aguja quieta, ojos a su altura y la suma de los tres brazos */
function escribe() {
  let n = ""; const h = hoja(`<div class="cifra" aria-live="polite"><span>0</span><small>g</small></div><button type="button" class="boton principal" id="c-revisa" disabled>Revisar</button>${["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ".", "←"].map((k) => `<button type="button" class="boton sobre" data-k="${k}"${k === "←" ? ' aria-label="Borrar"' : k === "." ? ' aria-label="Punto"' : ""}>${k}</button>`).join("")}`, "teclado"); escribiendo = true; quitaCirculos(); P.irA("brazos"); P.cambio();
  const pon = (k) => { if (k === "←") n = n.slice(0, -1); else if (k === ".") { if (!n.includes(".")) n = (n || "0") + "."; } else if (n.replace(".", "").length < 5) n = n === "0" ? k : n + k; h.querySelector(".cifra span").textContent = n || "0"; h.querySelector("#c-revisa").disabled = !n; }, revisa = () => { P.responder(n); if (P.E.respondio) { logrado = parseFloat(n); $("c-nota").hidden = true; anota(); cierraHoja(); } };
  h.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) pon(b.dataset.k); else if (e.target.closest("#c-revisa")) revisa(); });
}

// ---------------------------------------------------------------- lo que la pieza le avisa a la cara
const REPITE = /^(Llévala con el dedo|Arrástrala del platillo|¡Bien!|¡Equilibrio!|Conoces la balanza|Guardado en tu cuaderno)/;      // ya lo dice el texto de arriba
let sola = 0;
globalThis.__cara = { version: PS ? "pesar-8" : "27dic-8",
  pose: (n) => (fuera ? null : pose(n)), protegidas, zona, get fuera() { return fuera; }, Y,
  /** la práctica de una moneda: son los pasos que la pieza ya trae (los tres de «Pesar dos monedas» y el de leer), en otro orden. No se escribió ningún dato */
  datos(D) {
    P = globalThis.__pz; PS?.inicia(P); for (const f of ["setPointerCapture", "releasePointerCapture"]) P.lienzo[f] = (id) => { if (id !== 9001) Element.prototype[f].call(P.lienzo, id); };      // el dedo prestado por la mano no es un dedo del navegador
    const de = (L, ids) => ids.map((i) => L.find((x) => x.id === i)); D.practicas.una = { ...D.practicas.monedas, titulo: "Pesar una moneda", guia: [...de(D.practicas.monedas.guia, ["moneda_10", "grande_10", "chica_10"]), ...de(D.guia, ["leer"])] };
    for (const n of ["regresar", "cuaderno", "ajustes"]) $("c-" + n).innerHTML = ic(n);
  },
  /** el modelo y el kit ya están listos: se arma la mesa detrás de la portada y, ya pintada, la portada se difumina */
  lista() {
    C.hidden = false; PS?.inicia(P); if (PS) { document.body.classList.add("estacion"); const h = $("c-tit"), q = document.createElement("button"); q.type = "button"; q.id = "c-tit"; q.setAttribute("aria-controls", "c-txt"); h.removeAttribute("id"); h.append(q); q.addEventListener("click", () => abreFrase(!C.classList.contains("explica"))); } globalThis.__guion?.inicia({ P, va, hoja, sale, cierraHoja, elige, sobrePlatillo, haciaDonde }); elige("moneda_10"); PS?.llega(); if (globalThis.__manos) { globalThis.__manos.lleva = () => !!P.M()?.sostiene(); globalThis.__manos.base = () => !!P.llevaBase?.(); globalThis.__manos.lee = () => (/^mover_(500|100)$/.test(P.E.agarrado) ? [.117, .134].map((y) => ({ de: [-.03, y, .004], a: [.15, y, .004], radio: .010, lee: true })) : null); }
    if ("cps" in document.documentElement.dataset && globalThis.__medidor) globalThis.__medidor.inicia({ P, va, PS, sale, cierraHoja, quitaCirculos, cada: Y.cada }); else verCps(new URLSearchParams(location.search).has("cps")); Y.alCerrar(() => { const m = yo(); quitaCirculos(); m.U?.soltar(); P.escena.traverse((o) => { o.geometry?.dispose(); for (const k of [o.material].flat()) k?.dispose?.(); }); m.op.renderer.setAnimationLoop?.(null); P.renderer.dispose?.(); P.renderer.forceContextLoss?.(); });
    const fin = () => { document.body.classList.add("lista"); $("empezar").removeAttribute("aria-busy"); Y.lista(); tapada = false; setTimeout(() => { document.body.classList.remove("abriendo", "lista"); }, 420); }; if (globalThis.__lab) globalThis.__lab.otra = otra; void Promise.resolve(globalThis.__lab?.listo).then(() => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(fin, 60))));
  },
  /** cada vez que algo cambia, antes de pintar. s: el estado de la pieza */
  cuadro(s) {
    if (C.hidden || fuera) return; S = s; const antes = paso; C.dataset.vista = vista; paso = s.muestra === "ninguna" ? "pesar" : "mover"; if (paso === "pesar") { regreso = false; if (logrado !== null) logrado = null; }
    if (s.muestra !== "ninguna" && COSAS[s.muestra] && s.muestra !== cosa) { cosa = s.muestra; P.objetos[cosa].visible = true; } if (conoce && !P.E.conocer) { conoce = false; document.body.classList.remove("conociendo"); }
    if (paso === "mover" && antes === "pesar") { if (PS) PS.puso(); else sola = performance.now(); } if (sola && performance.now() - sola > 500 && !P.viaje() && !P.M()?.ocupada()) { sola = 0; if (vista === "completa" && paso === "mover") va("brazos"); } if (sola) P.cambio();      // con la guía cerrada también se acerca a las pesas
    C.classList.toggle("arrastra", !!dedo || !!P.M()?.sostiene() || !!P.gesto()?.movio); const quiere = !(PS?.momento > 1) && (vista === "brazos" || vista === "cero" || guion()?.aguja()) && (!escribiendo || caben()) && !conoce && !guion()?.sinCirculos() && !P.viaje() && !P.carga3d(); if (quiere && !circulos.length) ponCirculos(); if (!quiere && circulos.length) quitaCirculos(); if (circulos.length === 2) siguePesa(); if (PS) { izquierda(); enRaya(); hilos(); C.dataset.momento = PS.momento; } PS?.cuadro(s, { va, vista, dedo, paso, logrado, escribiendo }); dice(); ayuda(); guion()?.cuadro(s);
  },
  /** un aviso de la pieza (Tlamatini): va en su hoja, arriba del botón. true: ya se dijo aquí */
  aviso(t, ms) { if (fuera) return false; if (PS && !escribiendo && !conoce) { if (!REPITE.test(t)) avisa(t, ms); return true; } const n = $("c-nota"); if (REPITE.test(t)) return true; n.textContent = nb(t); n.hidden = false; quitaNota?.(); quitaNota = Y.luego(ms, () => { n.hidden = true; }); return true; },
  leer() { if (fuera) return false; if (S?.muestra !== "ninguna") { regreso = false; va("brazos"); } return true; },
};
let quitaNota = null, volumen = .6;
/** Regresar: primero lo que esté abierto, luego la vista de cerca, y de la mesa a la portada. Detrás de la portada la pieza queda tapada y conserva todo */
function regresar() { if (!$("c-capa").hidden) return cierraHoja(); if (PS && !dentro()) return menu(); if (fuera) return volverALaCara(); if (conoce) return conocer(false); if (vista !== "completa" && P.enMesa()) { regreso = vista === "brazos" && paso === "mover" && logrado === null; return va("completa"); } portada(true); }
function portada(si) { const p = $("portada"); if (si) { $("empezar").textContent = "Seguir pesando"; p.hidden = false; tapada = true; Y.tapar(true); $("empezar").focus({ preventScroll: true }); } else { p.classList.add("sale"); Y.tapar(false); tapada = false; setTimeout(() => { p.hidden = true; p.classList.remove("sale"); }, 360); P.cambio(); } }
$("empezar").addEventListener("click", (e) => { if (P) { e.stopImmediatePropagation(); portada(false); } else { document.body.classList.add("abriendo"); $("empezar").textContent = "Preparando la balanza…"; $("empezar").setAttribute("aria-busy", "true"); } }, true);
/** arriba a la izquierda hay un solo botón: Menú en la mesa; Regresar si estás dentro de algo (docs de interfaz única, regla 6) */
const dentro = () => conoce || fuera, MENU = `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h9.5"/><circle class="pt" cx="18.6" cy="17" r="1.55"/></svg>`; let puesto = "";
function izquierda() { const q = dentro() ? "regresar" : "menu"; if (q === puesto) return; puesto = q; const e = $("c-regresar"); e.innerHTML = q === "menu" ? MENU : ic("regresar"); e.setAttribute("aria-label", q === "menu" ? "Menú" : "Regresar"); }
function menu() {
  const f = (k, n, d) => `<button type="button" class="boton fila" data-m="${k}"><span>${n}<small>${d}</small></span></button>`, h = sale(`<div class="lista">${f("conocer", "Conocer las partes", "Toca una y te dice qué es")}${f("practicas", "Prácticas", "Vas en: pesar una moneda")}${f("que", "Qué pesar", COSAS[cosa][0].replace(/^la /, "La "))}${f("prueba", "Ponte a prueba", "Sin ayuda")}</div>${globalThis.__lab ? (globalThis.__lab.activo ? "" : `<div class="chicos"><button type="button" class="boton" data-m="lab">Volver al laboratorio</button></div>`) : P.enMesa() ? `<div class="chicos"><button type="button" class="boton" data-m="guardar">Dejarla guardada</button></div>` : ""}`, "menu", "Pesar");
  const lista = () => { const q = sale(`<div class="lista">${f("p:solido", "Un sólido", "La piedra de río")}${f("p:monedas", "Dos monedas", "Compara")}${f("p:polvo", "Un polvo", "En el vidrio de reloj")}${f("p:caliente", "Algo caliente", "¿Se puede pesar así?")}</div>`, "menu", "Prácticas"); q.addEventListener("click", va2); };
  const LB = globalThis.__lab, frente = () => { if (LB?.activo) void LB.rapido(); else if (!P.enMesa()) PS.rapido(); }, va2 = (e) => { const k = e.target.closest("[data-m]")?.dataset.m; if (!k) return; if (k === "practicas") return lista(); cierraHoja(); if (k === "lab") return void LB.vuelve(); if (k !== "guardar") frente(); if (k.startsWith("p:")) comoHoy(k.slice(2)); else ({ conocer: () => conocer(true), que: otra, prueba: () => P.PRUEBA()?.abrir(true), guardar: () => P.cargar() })[k](); }; h.addEventListener("click", va2);
}
/** el lugar manda en la interfaz: de noche y en la Luna, letra clara sobre su velo (motor/mundos.js) */
document.addEventListener("motor-cambio", () => { const m = globalThis.__motor, M = m.MUNDOS[m.mundo]; C.dataset.tema = M.tema; C.style.setProperty("--tema-velo", M.velo); C.style.setProperty("--tema-sombra", M.sombraUI); });
$("c-regresar").addEventListener("click", regresar); $("c-ajustes").addEventListener("click", ajustes); $("c-cuaderno").addEventListener("click", cuaderno);
addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("c-capa").hidden) cierraHoja(); });
addEventListener("resize", () => { quitaCirculos(); });
new MutationObserver(() => { if (!$("reto-reloj").hidden && !fuera && P) comoHoy(null); }).observe($("reto-reloj"), { attributes: true, attributeFilter: ["hidden"] });      // los retos usan otras muestras y su reloj: todavía van con la interfaz de hoy
