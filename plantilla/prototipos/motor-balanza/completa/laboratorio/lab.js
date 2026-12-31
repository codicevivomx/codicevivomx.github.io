// El laboratorio, del lado de la página: en qué va la visita (cuarto → camino → llegada → traer → trabajar → guardar → salida), las seis mesas, «Rápido» y Soltar para la base.
// Lo que se ve lo dibuja escena.js; la balanza, su física y sus pasos son de la pieza. Reglas que se cumplen aquí:
//   · nunca juntos el cuarto en vivo y el instrumento con detalle: mientras uno dibuja, el otro no. Entre uno y otro se ve la última imagen, desenfocada; atrás se suelta un cuarto y entra el otro. Nunca una pantalla vacía
//   · «Rápido» se salta todo con un toque · un segundo toque salta el camino · con menos movimiento no se viaja
//   · Soltar manda: levantar el dedo no asienta la balanza; se queda en las dos manos hasta que tocas Soltar
const $ = (x) => document.getElementById(x), url = (f) => new URL(f, import.meta.url).href, quieto = matchMedia("(prefers-reduced-motion: reduce)"), espera = (ms) => new Promise((ok) => setTimeout(ok, ms)), limita = (x, a, b) => Math.min(b, Math.max(a, x)), PC = () => innerWidth >= 900 && innerWidth > innerHeight;
/** cada mesa con su nombre. ll: dónde va su letrero, desde su punto, en px de la imagen de Diseño (433 de ancho en celular, 1280 en PC) */
const MESAS = { fuerzas: ["Fuerzas", [-68, -60], [-153, -50]], tenochtitlan: ["Tenochtitlan", [-33, -69], [-108, -82]], agua: ["Agua", [45, -74], [59, -136]], calor: ["Calor", [25, 49], [70, 93]], observar: ["Observar", [-110, 53], [-126, 109]], pesar: ["Pesar", [62, 59], [-122, 93]] };
const URLS = { cuarto: url("laboratorio/cuarto.bin"), luz: url("laboratorio/luz.webp"), laminas: url("laboratorio/laminas.webp"), piso: url("laboratorio/piso.webp"), alumnos: url("laboratorio/alumnos.glb") };
let con = null, esc = null, raf = 0, hecho = null, avisa = null, dijo = null, tareas = 0, masa = "", que = "", deNivel = ""; const P = () => globalThis.__pz, PS = () => globalThis.__pesar;

const L = globalThis.__lab = {
  /** true: se dibuja el cuarto y no la pieza */ activo: !/[?&]directo\b/.test(location.search), fase: "cuarto", /** la primera pantalla ya se ve */ listo: null, falla: "", pesa: () => esc?.pesa() ?? 0, get esc() { return esc; },
  /** lo llama el interruptor de los motores en cuanto hay lienzo. o: { R, T, hace, bajar, prepara, cuenta } */
  conecta(o) { con = o; if (L.activo) void o.bajar(URLS).catch(() => {}); },
  /** la pieza ya sabe en qué calidad va */ asegura(nivel) { if (L.activo && !esc && !hecho) void abre(nivel); else if (L.activo && L.fase === "cuarto" && esc && deNivel !== nivel && !hecho) { retrata(); if (hayFoto) { va?.cancel(); pone(1); } esc.suelta(); esc = null; void abre(nivel).then(() => { if (L.fase === "cuarto") void destapa(200); }); } },
  /** qué dice arriba y qué botones hay. null: lo de siempre */
  dice(S, { logrado, porQue, corta }) {
    if (L.fase !== "trabaja" && dijo && L.activo && L.fase === "cuarto") return [dijo, "", []];
    switch (L.fase) {
      case "cuarto": return ["Elige una mesa", "", []];
      case "camino": return ["", "", [["sobre", "Saltar", salta]]];
      case "entra": return ["", "", []];
      case "llegada": return ["La balanza está lista", "", [["principal", "Pesar algo", trae]]];
      case "trae": case "guarda": { const va = L.fase === "trae", B = PS().base, cerca = enLugar(); if (P().carga3d()) return [va ? "Se regresó a su lugar" : "Se regresó al frente", va ? "Tráela hasta el frente antes de soltarla." : "Llévala hasta el fondo antes de soltarla.", []];
        if (cerca && (B || P().gesto()?.base)) return [B ? "Toca Soltar" : va ? "Ahí está bien" : "Ese es su lugar", "Al soltarla, se asienta en la mesa.", [], B ? (PS().sola(1850) ? "Sigue en tus manos." : "Ya está en su lugar.") : ""];
        if (B) return [va ? "Tráela un poco más" : "Llévala un poco más atrás", "Vuelve a tomarla de la base y sigue.", [], PS().sola(1850) ? "Sigue en tus manos." : va ? "Hacia ti." : "Hacia el fondo."];
        return [va ? "Trae la balanza hacia ti" : "Regresa la balanza a su lugar", va ? "Tómala de la base, con las dos manos, y arrástrala hacia ti. Se asienta hasta que tocas Soltar." : "Tómala de la base, con las dos manos, y llévala al fondo de la mesa.", [], va ? "Está al fondo de la mesa." : "Al fondo de la mesa."]; }
      case "fin": return [masa ? `${corta} tiene ${masa}` : "Todo quedó en su lugar", "La balanza ya está en su lugar.", [["sobre", "Pesar otra cosa", () => L.otra?.()], ["principal", "Volver al laboratorio", vuelve]]];
      default: if (logrado != null && L.fase === "trabaja") return [`${logrado.toFixed(1)} g: así se pesa`, null, [["sobre", "¿Por qué?", porQue], ["principal", "Guardar la balanza", () => guarda(logrado, corta)]]]; return null;
    }
  },
  /** un toque y la balanza ya está al frente, en cero */
  async rapido() { const n = ++tareas; despide(); await tapa(150); if (n !== tareas) return; cierra(); PS().rapido(); fase("trabaja"); await pintada(); destapa(250); },
  vuelve: () => vuelve(), /** eligió otra cosa para pesar */ eligio() { if (L.fase === "fin") void alaMesa(); },
  /** cada cuadro de la pieza */ cuadro() { const p = P(); if (L.activo || !p) return; if (L.fase === "trae" && p.enMesa()) { fase("trabaja"); } if (L.fase === "guarda" && p.E.cargada === "guardada" && !p.carga3d()) void sale(); boton(); },
  repinta() { if (L.activo && esc) { esc.dibuja(performance.now()); } }, corre: () => corre(), mide,
};
L.listo = new Promise((ok) => { avisa = ok; });
/** los letreros se van en 0.18 s; antes desaparecían de un cuadro a otro (lo encontró visual/regla8.mjs) */ let seVan = 0; const despide = () => { if (caja.hidden || seVan) return; caja.classList.add("van"); seVan = setTimeout(() => { seVan = 0; if (L.fase !== "cuarto") caja.hidden = true; caja.classList.remove("van"); }, 200); };
const fase = (f) => { L.fase = f; dijo = null; const C = $("cara"); if (C) C.dataset.lab = f; document.body.dataset.lab = f; if (f === "cuarto") { clearTimeout(seVan); seVan = 0; caja.classList.remove("van"); caja.hidden = false; letreros(); } else despide(); P()?.cambio(); };
/** espera a que la pieza haya pintado lo nuevo, y a que eso ya esté en pantalla */ const pintada = async () => { const M = globalThis.__motor, v = M.vueltas ?? 0, t = performance.now(), otro = () => new Promise((ok) => requestAnimationFrame(ok)); P().cambio(); do await otro(); while ((M.vueltas ?? 0) === v && performance.now() - t < 1500); await otro(); };

// ---- lo que se ve entre un cuarto y otro: la última imagen, desenfocada. Nunca una pantalla vacía
const capa = document.createElement("canvas"); capa.id = "lab-foto"; capa.setAttribute("aria-hidden", "true"); let hayFoto = false, va = null; const pone = (x) => { capa.style.opacity = x; capa.hidden = x <= .001; };
const cambia = (a, ms) => { const de = capa.hidden ? 0 : +getComputedStyle(capa).opacity; va?.cancel(); if (quieto.matches) ms = Math.min(ms, 250); capa.hidden = false; capa.style.opacity = a; const q = va = capa.animate([{ opacity: de }, { opacity: a }], { duration: ms, easing: "ease-in-out" }); return q.finished.then(() => { if (va === q) { va = null; pone(a); } }, () => {}); }, tapa = (ms) => { retrata(); return cambia(1, ms); }, destapa = (ms) => cambia(0, ms);
/** se saca de lo que está en pantalla: se vuelve a dibujar y, en el mismo turno, se copia en chico y se desenfoca. Así agrandarla no cuesta nada mientras se difumina */
const lienzo = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }; let media = null;
function retrata() {
  if (!con || !capa.hidden && hayFoto) return; const cv = con.R.domElement, w = 96, h = Math.max(8, Math.round(w * innerHeight / innerWidth));
  try {
    if (L.activo) { if (!esc) return; esc.dibuja(performance.now()); } else { const c = P().camara, x = c.position.x; c.position.x += 2e-5; c.updateMatrixWorld(); con.T.dibujar(); c.position.x = x; c.updateMatrixWorld(); P().cambio(); }
    media ??= lienzo(1, 1); media.width = w * 4; media.height = h * 4; const m = media.getContext("2d"); m.imageSmoothingQuality = "high"; m.drawImage(cv, 0, 0, w * 4, h * 4);
    const g = lienzo(w, h).getContext("2d", { willReadFrequently: true }); g.imageSmoothingQuality = "high"; g.drawImage(media, 0, 0, w, h); const I = g.getImageData(0, 0, w, h); if (I.data[3] === 0 && I.data[I.data.length - 1] === 0) return; borra(I.data, w, h); capa.width = w; capa.height = h; capa.getContext("2d").putImageData(I, 0, 0); hayFoto = true;
  } catch (e) { console.warn("sin foto:", e); }
}
/** desenfoque parejo: tres pasadas de promedio en cada sentido */
function borra(d, w, h, r = 2) {
  const n = 2 * r + 1, t = new Float32Array(Math.max(w, h) * 3), pasa = (o, k, l) => { for (let i = 0; i < l; i++) for (let c = 0; c < 3; c++) t[i * 3 + c] = d[o + i * k + c]; for (let c = 0; c < 3; c++) { let s = 0; for (let i = -r; i <= r; i++) s += t[limita(i, 0, l - 1) * 3 + c]; for (let i = 0; i < l; i++) { d[o + i * k + c] = s / n; s += t[limita(i + r + 1, 0, l - 1) * 3 + c] - t[limita(i - r, 0, l - 1) * 3 + c]; } } };
  for (let v = 0; v < 3; v++) { for (let y = 0; y < h; y++) pasa(y * w * 4, 4, w); for (let x = 0; x < w; x++) pasa(x * 4, w * 4, h); } for (let i = 3; i < d.length; i += 4) d[i] = 255;
}

// ---- abrir y soltar el cuarto en vivo
async function abre(nivel = con.T.nivel) {
  if (hecho) return hecho; deNivel = nivel; return hecho = con.hace({ renderer: con.R, nivel, urls: URLS }).then((e) => { esc = e; e.tam(innerWidth, innerHeight); if (L.fase === "cuarto") e.vive(20000); corre(); letreros(); avisa(true); if (L.fase === "cuarto") setTimeout(() => { if (L.activo) void PS()?.bajaCaras?.(nivel); }, 600); }).catch((e) => { L.falla = String(e?.stack ?? e); console.error("laboratorio:", e); if (!esc) { L.activo = false; fase("llegada"); void PS()?.traeCaras?.().then(() => P()?.cambio()); avisa(false); } }).finally(() => { hecho = null; });
}
function cierra() { L.activo = false; cancelAnimationFrame(raf); raf = 0; esc?.suelta(); esc = null; }
function corre() { if (!raf && L.activo) raf = requestAnimationFrame(cuadro); }
function cuadro(t) {
  raf = 0; if (!L.activo || !esc) return; if (esc.quiereTam || W !== innerWidth || H !== innerHeight) { W = innerWidth; H = innerHeight; esc.tam(W, H); letreros(); }
  const s = esc.paso(t); if (s) { esc.dibuja(t); con.cuenta(); } if (s === 2) corre();
}
let W = innerWidth, H = innerHeight; addEventListener("resize", () => { corre(); });

// ---- el camino
const vive = () => { if (L.activo && esc && L.fase === "cuarto") { esc.vive(20000); corre(); } };
async function pesar() {
  if (L.fase !== "cuarto") return; if (!esc) { await abre(); if (L.fase !== "cuarto" || !esc) return; }      // el cuarto se está cambiando de calidad: el toque no se pierde
  const n = ++tareas; if (quieto.matches) { fase("camino"); return alLlegar(n, 250); }
  PS().preparaCaras?.(deNivel); fase("camino"); esc.alumno("llega"); esc.camina(1300); corre(); await esc.va([["mesa", 1200], ["ojos", 800]]); if (n === tareas) await alLlegar(n, 220);
}
function salta() { if (L.fase === "camino") void alLlegar(++tareas, 160); }
/** la última imagen del cuarto se desenfoca; atrás se suelta el cuarto en vivo y entra la mesa. Cuando la mesa ya está pintada se difumina, y hasta entonces sale «Pesar algo». Si no hay red, se abre con el fondo borroso */
async function alLlegar(n, ms) {
  fase("entra"); await tapa(ms); if (n !== tareas) return; cierra(); PS().llega(); P().cambio(); for (const t = performance.now(); !PS().memoria?.llegada && !PS().falla && performance.now() - t < 12000;) { await espera(16); if (n !== tareas) return; }      /* las pide la estación, en su primer cuadro */
  await PS().traeCaras?.(); if (n !== tareas) return; await pintada(); if (n !== tareas) return; await destapa(420); if (n === tareas) fase("llegada");
}
/** «Pesar algo»: tus ojos frente a la mesa, y la balanza todavía al fondo */
function trae() { tareas++; P().E.lugar = 1; P().E.cargada = "guardada"; P().abrirGuia(false); fase("trae"); PS().ve("completa"); if (!capa.hidden) void destapa(300); }
/** otra pesada después de guardarla */
async function alaMesa() { const n = ++tareas; L.fase = "entra"; await tapa(200); if (n !== tareas) return; cierra(); PS().llega(); PS().yaVista("completa"); fase("trae"); P().abrirGuia(false); await pintada(); void destapa(300); }
/** al terminar: el platillo vacío, las pesas en cero, y se lleva con las dos manos */
function guarda(g, corta) { masa = `${g.toFixed(1)} g`; que = corta; const p = P(); p.abrirGuia(false); p.quitarMuestra(); for (const c of Object.keys(p.PESAS)) p.moverPesa(c, 0, true); fase("guarda"); PS().ve("completa"); }
async function sale() {
  const n = ++tareas; fase("entra"); await tapa(200); if (n !== tareas) return; PS().sueltaCaras?.(); L.activo = true; L.fase = "sale"; await abre(); if (!esc || n !== tareas) return; esc.alumno("sonrie"); esc.pon("ojos"); esc.vive(20000); corre(); void destapa(300); await esc.va([["sale", quieto.matches ? 1 : 1200]]); if (n === tareas) { fase("fin"); esc?.vive(12000); }
}
async function vuelve() {
  const n = ++tareas; if (!L.activo) { L.fase = "entra"; await tapa(200); if (n !== tareas) return; const p = P(); if (p.E.muestra !== "ninguna") p.quitarMuestra(); for (const c of Object.keys(p.PESAS)) p.moverPesa(c, 0, true); PS().base = null; PS().sueltaCaras?.(); p.E.lugar = 1; p.E.cargada = "guardada"; L.activo = true; await abre(); if (!esc) return; esc.pon("esquina"); esc.alumno("llega"); fase("cuarto"); corre(); await espera(60); void destapa(300); vive(); return; }
  fase("camino"); L.fase = "regresa"; if (quieto.matches) { await tapa(200); esc.pon("esquina"); } else await esc.va([["esquina", 1500]]); if (n !== tareas) return; esc.alumno("llega"); fase("cuarto"); if (quieto.matches) void destapa(250); vive();
}

// ---- las mesas y «Rápido»
const caja = document.createElement("div"); caja.id = "lab-mesas"; caja.hidden = true;
caja.innerHTML = `<svg id="lab-hilos" aria-hidden="true"></svg>${Object.entries(MESAS).map(([k, [n]]) => `<button type="button" class="boton sobre mesa-l" data-mesa="${k}"${k === "pesar" ? "" : ' data-pronto'}>${n}</button>`).join("")}<div class="rapido"><h2>Rápido</h2><button type="button" class="boton sobre tarjeta" id="lab-rapido"><img src="${url("laboratorio/balanza.webp")}" alt="" width="216" height="128"><span>Balanza</span></button></div>`;
/** el punto en su mesa, y el letrero donde lo puso Diseño; en otras pantallas se acomoda sin salirse ni encimarse */
function letreros() {
  if (!esc || L.fase !== "cuarto" || caja.hidden) return; const pc = PC(), k = pc ? innerWidth / 1280 : innerWidth / 433, svg = $("lab-hilos"), S = [], ya = []; for (const [id, [, cel, com]] of Object.entries(MESAS)) { const [x, y] = esc.enPantalla(con.PUNTOS[id]), b = caja.querySelector(`[data-mesa=${id}]`), w = b.offsetWidth / 2, h = b.offsetHeight / 2, X0 = x * innerWidth, Y0 = y * innerHeight, [dx, dy] = pc ? com : cel; let X = limita(X0 + dx * k, w + 10, innerWidth - w - 10), Y = limita(Y0 + dy * k, h + (pc ? 12 : 70), innerHeight - h - 12); for (const q of ya) if (Math.abs(q[0] - X) < q[2] + w + 6 && Math.abs(q[1] - Y) < q[3] + h + 6) Y = q[1] + Math.sign(Y - q[1] || 1) * (q[3] + h + 8); ya.push([X, Y, w, h]); b.style.left = `${Math.round(X - w)}px`; b.style.top = `${Math.round(Y - h)}px`; S.push(`<path d="M${X0.toFixed(1)} ${Y0.toFixed(1)}L${X.toFixed(1)} ${Y.toFixed(1)}"/><circle cx="${X0.toFixed(1)}" cy="${Y0.toFixed(1)}" r="5.5"/>`); b._p = [X0, Y0]; } svg.innerHTML = S.join("");
}
let quita = 0; function pronto(id) { dijo = `${MESAS[id][0]} todavía no abre`; P()?.cambio(); clearTimeout(quita); quita = setTimeout(() => { dijo = null; P()?.cambio(); }, 2600); }
const toca = (id) => { vive(); id === "pesar" ? void pesar() : pronto(id); };
caja.addEventListener("click", (e) => { const b = e.target.closest("[data-mesa]"); if (b) toca(b.dataset.mesa); else if (e.target.closest("#lab-rapido")) void L.rapido(); });
/** tocar la mesa es lo mismo que tocar su letrero; durante el camino, un toque lo salta */
addEventListener("pointerdown", (e) => { if (!L.activo) return; const enLienzo = e.target?.tagName === "CANVAS" || e.target === caja || e.target?.id === "lab-toca"; if (L.fase === "camino" && enLienzo) { e.preventDefault(); e.stopPropagation(); salta(); return; } if (L.fase !== "cuarto") { if (enLienzo) e.stopPropagation(); return; } vive(); if (!enLienzo) return; e.stopPropagation(); let m = 64, id = null; for (const b of caja.querySelectorAll("[data-mesa]")) { const d = Math.hypot(b._p?.[0] - e.clientX, b._p?.[1] - e.clientY); if (d < m) { m = d; id = b.dataset.mesa; } } if (id) toca(id); }, true);

// ---- Soltar, para la base: de vidrio mientras la llevas, azul cuando ya está en su lugar
const suelta = document.createElement("button"); suelta.type = "button"; suelta.id = "lab-soltar"; suelta.className = "boton maitl-soltar"; suelta.textContent = "Soltar"; suelta.hidden = true; suelta.addEventListener("click", () => PS().sueltaBase());
const enLugar = () => { const E = P().E; return L.fase === "trae" ? E.lugar <= .12 : E.lugar >= .88; };
function boton() { const si = !!PS().base && (L.fase === "trae" || L.fase === "guarda"); if (suelta.hidden === si) suelta.hidden = !si; if (si) document.body.dataset.soltar = enLugar() ? "listo" : "lejos"; }

/** «Medir»: la cámara da vueltas en el cuarto y se cuentan los cuadros. Solo para la prueba */
async function mide(trabajo, seg = 4) {
  PS().sueltaCaras?.(); const r = []; for (const n of ["ligera", "alta"]) { await con.nivel(n); L.activo = true; if (deNivel !== n || !esc) { esc?.suelta(); esc = null; await abre(n); } esc.pon("esquina"); const T = [], c = esc.camara, p0 = c.position.clone(); cancelAnimationFrame(raf); raf = 0; let t0 = 0; esc.vive(60000); const pon = (k, t) => { esc.paso(t); const a = .10 * Math.sin(k * 1.9); c.position.set(p0.x + p0.z * a, p0.y, p0.z - p0.x * a); c.updateMatrixWorld(); esc.dibuja(t); };
    for (;;) { const t = await new Promise((ok) => requestAnimationFrame(ok)); t0 ||= t; const k = (t - t0) / 1000; if (k > seg + .8) break; pon(k, t); if (k > .8) T.push(t); } raf = 0;
    const D = T.slice(1).map((x, i) => x - T[i]).sort((a, b) => a - b); r.push({ c: "laboratorio", n, cps: Math.round(D.length * 1000 / (T.at(-1) - T[0])), lento: Math.round(D[Math.floor(D.length * .95)]), nitidez: 1, mb: esc.pesa(), ms: await trabajo((k) => pon(k, performance.now())) }); c.position.copy(p0); esc.pon("esquina"); }
  return r;
}
document.addEventListener("DOMContentLoaded", () => { const C = $("cara"); C.prepend(caja); C.append(suelta); (C.parentNode ?? document.body).insertBefore(capa, C); pone(0); document.body.dataset.lab = L.activo ? "cuarto" : "llegada"; if (L.activo) { caja.hidden = false; C.dataset.lab = "cuarto"; } else { L.fase = "llegada"; avisa(false); } document.fonts?.ready.then(letreros); void que; });
