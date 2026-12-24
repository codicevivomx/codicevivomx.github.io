// pagina.js — carga con avance real, mandos, cambio de estilo en el mismo segundo y las seis vistas fijas.
import { Escena, Descarga, sirve, suave } from "./escena.js";
const $ = i => document.getElementById(i), marco = $("marco"), q = new URLSearchParams(location.search), DURA = 30, FIJAS = [0, 6, 12, 18, 24, 30], NOMBRE = { a: "Pintura", b: "Película animada", c: "Realista" };
const quieto = matchMedia("(prefers-reduced-motion: reduce)"), dato = async n => { const r = await fetch(n); if (!r.ok) throw new Error(n); return r.json(); };
let escena, bajar, t = Math.min(DURA, Math.max(0, +q.get("t") || 0)), corre = false, estilo = "abc".includes(q.get("estilo") || "-") ? q.get("estilo") : "a", pide = null, cortina = null, fija = -1, reloj = 0, antes = 0, vivo = 0, vel = [0, 0], meta = [0, 0], toque = 0, dedo = null, sucio = true, lista = [], listaT = 0;

const LIM = { az: .62, sube: .55, baja: .34 };
function pon(v) { t = Math.min(DURA, Math.max(0, v)); const l = $("linea"); if (document.activeElement !== l || corre) l.value = t; l.style.setProperty("--v", t / DURA); $("reloj").textContent = `0:${String(Math.floor(t)).padStart(2, "0")}`; l.setAttribute("aria-valuetext", `segundo ${Math.floor(t)} de ${DURA}`); sucio = true; }
function anda(s) { corre = s; marco.classList.toggle("pausado", !s); $("pausa").setAttribute("aria-label", s ? "Pausa" : "Seguir"); mueve(); }
function mueve() { toque = performance.now(); marco.classList.remove("quieto"); }
function marca(e) { for (const b of document.querySelectorAll("[data-estilo]")) { const s = b.dataset.estilo === e; b.setAttribute("aria-checked", s); b.tabIndex = s ? 0 : -1; } }
function avisa(x, ms = 4200) { const a = $("aviso"); a.textContent = x; a.hidden = !x; clearTimeout(avisa.r); if (x && ms) avisa.r = setTimeout(() => a.hidden = true, ms); }

async function cambia(e) {
  if (e === estilo && !pide) return; marca(e); mueve(); pide = e; const b = document.querySelector(`[data-estilo="${e}"]`), n = b.querySelector("span"); if (!escena) { estilo = e; pide = null; return verFija(fija); }
  if (e === estilo) { pide = null; return; }
  if (!escena.estilos[e]) { const p = Escena.propios(escena.cfg, e); bajar.pide(p); const b0 = bajar.bajado, tot = Math.max(1, bajar.total - b0); bajar.avisa = () => b.style.setProperty("--v", Math.min(1, (bajar.bajado - b0) / tot)); b.setAttribute("aria-busy", "true"); try { await escena.estilo(e); } catch (x) { console.error(x); if (pide === e) { pide = null; marca(estilo); } avisa("No se pudo cargar ese estilo. Revisa tu conexión e intenta otra vez."); return; } finally { b.removeAttribute("aria-busy"); b.style.setProperty("--v", 0); } }
  if (pide !== e) return; pide = null; if (quieto.matches) { estilo = e; sucio = true; } else cortina = { a: estilo, b: e, ini: performance.now() }; estilo = e; try { history.replaceState(null, "", Object.assign(new URL(location), { search: (q.set("estilo", e), q.delete("t"), q.toString()) })); } catch { /* sin historial */ }
}
function cuadro(ahora) {
  requestAnimationFrame(cuadro); if (document.hidden) { antes = ahora; return; } const dt = Math.min(.1, (ahora - antes) / 1000 || 0); antes = ahora; const calma = quieto.matches;
  if (corre && !pide && !dedo?.linea) { pon(t + dt); if (t >= DURA) { anda(false); if (!cuadro.dicho && !calma) { cuadro.dicho = true; $("mira").hidden = false; setTimeout(() => $("mira").hidden = true, 5000); } } }
  const fin = t >= DURA - .01; if ((marco.dataset.mira === "si") !== fin) marco.dataset.mira = fin ? "si" : "no"; if (!fin) meta = [0, 0]; vivo += ((fin && !calma ? 1 : 0) - vivo) * Math.min(1, dt * .8);
  for (let i = 0; i < 2; i++) { const a = escena.mirada[i] + (meta[i] - escena.mirada[i]) * (1 - Math.exp(-dt * (dedo ? 14 : 5))); if (Math.abs(a - escena.mirada[i]) > 1e-5) sucio = true; escena.mirada[i] = a; }
  if (corre && ahora - toque > 3500) marco.classList.add("quieto");
  if (calma && !sucio && !cortina) return; if (!calma) reloj += dt; sucio = false;
  if (cortina) { const k = suave(0, 1, (ahora - cortina.ini) / 750); if (k >= 1) cortina = null; else { escena.pinta(t, reloj, cortina.a, cortina.b, k, vivo); mide(dt); return; } } escena.pinta(t, reloj, estilo, null, 1, vivo); mide(dt);
}
// si el aparato no alcanza 30 cuadros, baja la resolución poco a poco; nunca toca la cámara
function mide(dt) {
  lista.push(dt); listaT += dt; if (listaT < 1.2) return; const m = listaT / lista.length; if (!quieto.matches && lista.length > 5) { if (m > .036 && escena.escala > .55) { escena.escala *= .86; talla(); } else if (m < .0185 && escena.escala < 1 && !corre) { escena.escala = Math.min(1, escena.escala * 1.1); talla(); } }
  if (q.has("medir")) { const c = escena.cuenta; $("medir").hidden = false; $("medir").textContent = `${(1 / m).toFixed(0)} cuadros/s   ${escena.lienzo.width}×${escena.lienzo.height}\n${Math.round(c.tri / 1000)} mil triángulos   ${c.llam} llamadas\n${(bajar.bajado / 1048576).toFixed(1)} MB bajados`; } lista = []; listaT = 0;
}
function talla() { if (escena) escena.pie = q.has("captura") ? 0 : Math.min(.17, 100 / innerHeight);      // la escena se encuadra arriba de los mandos
  escena?.mide(innerWidth, innerHeight, devicePixelRatio || 1); sucio = true; }
function verFija(i) { fija = Math.min(5, Math.max(0, i)); pon(FIJAS[fija]); $("cual").textContent = `Vista ${fija + 1} de 6`; $("antes").disabled = fija === 0; $("despues").disabled = fija === 5; if (!escena) { const im = $("fija"); im.hidden = false; im.src = `img/fija-${estilo}-${FIJAS[fija]}-${innerWidth < innerHeight ? "v" : "h"}.webp`; im.alt = `${NOMBRE[estilo]}: el Templo Mayor, segundo ${FIJAS[fija]} del recorrido`; } }
function modoFijas(s) { $("tiempo").hidden = s; $("vistas").hidden = !s; if (s) { anda(false); marco.classList.remove("quieto"); verFija(FIJAS.reduce((m, x, i) => Math.abs(x - t) < Math.abs(FIJAS[m] - t) ? i : m, 0)); } }

function mandos() {
  $("mandos").hidden = false; marca(estilo); document.querySelectorAll("[data-estilo]").forEach((b, i, l) => { b.onclick = () => cambia(b.dataset.estilo); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); const o = l[(i + d + 3) % 3]; o.focus(); cambia(o.dataset.estilo); } }; });
  $("pausa").onclick = () => { if (!corre && t >= DURA) pon(0); anda(!corre); }; $("repetir").onclick = () => { pon(0); meta = [0, 0]; anda(true); };
  const l = $("linea"); l.oninput = () => { pon(+l.value); mueve(); }; let seguia = false; l.onpointerdown = () => { seguia = corre; dedo = { linea: true }; }; for (const k of ["pointerup", "pointercancel"]) l.addEventListener(k, () => { dedo = null; if (seguia && t < DURA) anda(true); }); l.onkeydown = () => anda(false);
  $("antes").onclick = () => verFija(fija - 1); $("despues").onclick = () => verFija(fija + 1);
  const c = $("lienzo"); c.onpointerdown = e => { mueve(); if (marco.dataset.mira === "si") { dedo = { x: e.clientX, y: e.clientY, m: [...meta] }; c.setPointerCapture(e.pointerId); $("mira").hidden = true; } };
  c.onpointermove = e => { if (!dedo || dedo.linea) return; const k = 1.15 / Math.min(innerWidth, innerHeight * 1.4), goma = (x, a, b) => x > b ? b + (x - b) * .18 : x < a ? a + (x - a) * .18 : x; meta = [goma(dedo.m[0] + (e.clientX - dedo.x) * k, -LIM.az, LIM.az), goma(dedo.m[1] + (e.clientY - dedo.y) * k, -LIM.baja, LIM.sube)]; };
  const suelta = () => { if (dedo?.linea) return; dedo = null; meta = [Math.min(LIM.az, Math.max(-LIM.az, meta[0])), Math.min(LIM.sube, Math.max(-LIM.baja, meta[1]))]; }; c.onpointerup = c.onpointercancel = suelta;
  addEventListener("keydown", e => { if (e.target.closest?.("dialog, input")) return; if (e.key === " " && !e.target.closest("button")) { e.preventDefault(); $("pausa").click(); } const d = { ArrowLeft: [.12, 0], ArrowRight: [-.12, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[e.key]; if (d && t >= DURA) { e.preventDefault(); meta = [Math.min(LIM.az, Math.max(-LIM.az, meta[0] + d[0])), Math.min(LIM.sube, Math.max(-LIM.baja, meta[1] + d[1]))]; } if (/^[abc]$/i.test(e.key)) cambia(e.key.toLowerCase()); });
  addEventListener("pointermove", mueve, { passive: true }); addEventListener("resize", () => { talla(); if (!escena) verFija(fija); }); quieto.addEventListener?.("change", () => modoFijas(quieto.matches));
  let armado = false, sigue = false; const dg = $("fuentes"); $("saber").onclick = async () => { if (!armado) { try { arma(await dato("saberes.json")); armado = true; } catch { return avisa("No se pudo abrir. Revisa tu conexión."); } } sigue = corre; anda(false); dg.showModal(); dg.scrollTop = 0; }; dg.onclose = () => { if (sigue) anda(true); }; dg.onclick = e => { if (e.target === dg) dg.close(); };
}
function arma(s) { const el = (n, x, h) => { const e = document.createElement(n); if (x) e.textContent = x; h?.append(e); return e; }, c = $("fuentes-cuerpo"); el("p", s.entrada, c); for (const b of s.bloques) { el("h3", b.titulo, c); const u = el("ul", "", c); for (const [x, f] of b.puntos) { const l = el("li", x, u); if (f) el("small", f, l); } } el("h3", "Para leer más", c); const u = el("ul", "", c); for (const [x, h] of s.fuentes) { const a = el("a", x, el("li", "", u)); a.href = h; a.target = "_blank"; a.rel = "noopener"; } }
function sin3D(x) { escena = null; $("lienzo").hidden = true; marco.dataset.fase = "lista"; mandos(); modoFijas(true); avisa(x, 0); }

async function inicia() {
  const barra = p => { const n = Math.round(p * 100); $("barra").style.setProperty("--v", p); $("barra").setAttribute("aria-valuenow", n); $("carga-texto").textContent = n < 100 ? `Cargando el templo… ${n} %` : "Encendiendo los braseros…"; };
  if (!sirve() || q.has("sin3d")) return sin3D("Este aparato no puede mostrar el recorrido en 3D. Aquí van seis vistas fijas.");
  try {
    const [cfg, rec, pesos] = await Promise.all([dato("estilos.json"), dato("recorrido.json"), dato("datos/pesos.json")]); bajar = new Descarga(pesos, barra); bajar.pide([...Escena.comunes(cfg), ...Escena.propios(cfg, estilo)]); escena = new Escena($("lienzo"), cfg, rec, bajar); talla();
    $("lienzo").addEventListener("webglcontextlost", e => { e.preventDefault(); avisa("La tarjeta de video se reinició. Vuelve a cargar la página.", 0); }); for (const n of [...Escena.comunes(cfg), ...Escena.propios(cfg, estilo)]) bajar.trae(n).catch(() => { }); await escena.base(); await escena.estilo(estilo);
  } catch (e) { console.error(e); if (/WebGL2|sombreador/.test(e.message)) return sin3D("Este aparato no puede mostrar el recorrido en 3D. Aquí van seis vistas fijas."); $("carga-texto").textContent = "No se pudo cargar. Revisa tu conexión y vuelve a abrir la página."; return; }
  pon(t); escena.pinta(t, reloj, estilo); mandos(); if (quieto.matches) modoFijas(true); marco.dataset.fase = "lista"; window.__templo = { escena, pinta: (s, e = estilo, r = s + 40) => { corre = false; escena.pinta(s, r, e); }, estilo: e => escena.estilo(e), cambia, estado: () => ({ t, estilo, corre, mirada: escena.mirada, cuenta: escena.cuenta, bajado: bajar.bajado }) };
  if (q.has("captura")) return; antes = performance.now(); requestAnimationFrame(cuadro); if (!quieto.matches && !q.has("pausa")) setTimeout(() => anda(true), 700); else anda(false);
}
inicia();
