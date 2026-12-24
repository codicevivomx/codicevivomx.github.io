// Lo común de las dos propuestas: la cámara, la llegada desde la portada, los botones, la hoja del tema, la lista y la entrada de maestro.
// Cada propuesta (estante.js, mesa.js) solo dice qué hay, dónde está y desde dónde se mira.
import { cargarTemas, buscar } from "../datos.js";
import { movimientoReducido } from "../../interactivos/kit/ajustes.js";

const $ = (id) => document.getElementById(id), url = new URLSearchParams(location.search), CUAL = url.has("mesa") ? "mesa" : "estante", lab = $("lab"), quieto = movimientoReducido(), prueba = url.has("prueba"), ancha = () => innerWidth >= 1200, alLado = () => innerWidth >= 900, corta = () => { const k = $("vitrina").getBoundingClientRect(); return !ancha() && k.height < k.width * 1.5; };
const el = (tag, clase, texto) => { const e = document.createElement(tag); if (clase) e.className = clase; if (texto != null) e.textContent = texto; return e; };
const paginas = (t) => (/\D/.test(t.pagina) ? `Páginas ${String(t.pagina).replace("-", "–")}` : `Página ${t.pagina}`), GRADO = { 1: "1.º", 2: "2.º", 3: "3.º" }, TIPO = { instrumento: "Instrumento", actividad: "Actividad", recorrido: "Recorrido" };
lab.classList.add(CUAL); lab.dataset.tema = CUAL === "mesa" ? "claro" : "oscuro";
$("regresar").innerHTML = ic("regresar");

const D = await cargarTemas(); let G = null, tema = null, materia = 0;
for (const [n, t] of [[D.cuenta.temas, "temas"], [D.cuenta.instrumentos, "instrumentos"], [D.cuenta.contenidos, "contenidos de la SEP"], [D.cuenta.construccion, "en construcción"]]) { const d = el("div"); d.append(el("dt", "", t), el("dd", "", n)); $("cuenta").append(d); }

// ---------------------------------------------------------------- la hoja del tema
const liga = (clase, a, titulo, abajo, icono = "siguiente") => { const e = el(a ? "a" : "div", "cosa " + clase); if (a) e.href = a; const d = el("div", "", titulo); if (abajo) d.append(el("small", "", abajo)); e.append(d); if (a) e.insertAdjacentHTML("beforeend", ic(icono)); return e; };
function abrir(t, foco = true) {
  tema = t; const h = $("hoja"); cerrarLista(false); h.hidden = true; h.replaceChildren(); void h.offsetWidth;
  const cabo = el("div", "cabo"), d = el("div"), x = el("button", "boton icono"); x.type = "button"; x.setAttribute("aria-label", "Cerrar"); x.innerHTML = ic("cerrar"); x.onclick = cerrar;
  const T = el("h2", "tit", t.pregunta); T.id = "hoja-t"; T.tabIndex = -1; d.append(el("p", "de", `${t.materia} ${GRADO[t.grado]}`), T); cabo.append(d, x);
  const cosas = el("div", "cosas"); t.instrumentos.forEach((p, i) => cosas.append(liga(i ? "" : "uno", p.ruta, p.titulo, [TIPO[p.tipo], p.tiempo].filter(Boolean).join(" · "))));
  cosas.append(liga("quieta", null, "Unidad completa", "En construcción"));
  const sep = el("p", "sep"); sep.append(el("b", "", "Contenido de la SEP. "), `${t.contenido.replace(/\.$/, "")}. ${paginas(t)}.`);
  h.append(cabo, cosas, sep); h.scrollTop = 0; h.hidden = false; lab.classList.add("con-hoja"); if (foco) T.focus({ preventScroll: true }); G?.mirar();
}
function cerrar() { if (!tema) return false; const t = tema; tema = null; $("hoja").hidden = true; lab.classList.remove("con-hoja"); G?.mirar(); G?.boton(t)?.focus({ preventScroll: true }); return true; }

// ---------------------------------------------------------------- la lista con buscador y la entrada de maestro: la misma hoja, dos maneras de leer los mismos temas
let modo = null, abrio = null;
function verLista(m) {
  modo = m; abrio = document.activeElement; const L = $("lista"), maestro = m === "maestro", arriba = el("div", "arriba"), fila = el("div", "fila"), T = el("h2", "tit", maestro ? "Para maestros" : "Todos los temas"), busca = el("input"), grupos = el("div", "grupos"); T.id = "lista-t";
  busca.type = "search"; busca.placeholder = "Busca: célula, fuerza, ácido…"; busca.setAttribute("aria-label", "Buscar un tema"); busca.autocomplete = "off"; fila.append(T);
  if (G) { const x = el("button", "boton icono"); x.type = "button"; x.innerHTML = ic("cerrar"); x.setAttribute("aria-label", "Cerrar"); x.onclick = () => cerrarLista(); fila.append(x); } else { const x = el("button", "boton", maestro ? "Ver temas" : "Soy maestro"); x.type = "button"; x.onclick = () => verLista(maestro ? "lista" : "maestro"); fila.append(x); }
  arriba.append(fila, busca); L.replaceChildren(arriba);
  if (maestro) { const l = el("div", "ligas"), B = new URL("../../biblioteca/", import.meta.url).href; l.style.marginBottom = "24px"; for (const [t, a] of [["Clase de 50 min con el microscopio", B + "maestros/microscopio.html"], ["Mapa del programa", B + "mapa/"]]) { const b = el("a", "boton", t); b.href = a; l.append(b); } L.append(l); }
  L.append(grupos); const pinta = () => {
    const R = new Set(buscar(D, busca.value)); grupos.replaceChildren();
    for (const M of D.materias) {
      const suyos = M.temas.filter((t) => R.has(t) && (!maestro || t.listo)); if (!suyos.length) continue; const s = el("section"), h = el("h3", "", M.nombre + " "), u = el("ul"); h.append(el("small", "", `${GRADO[M.grado]} de secundaria`)); s.append(h, u); grupos.append(s);
      const faltan = suyos.filter((t) => !t.listo), obra = el("ul"); if (faltan.length) { const d = el("details"); d.open = !!busca.value.trim(); d.append(el("summary", "", `${faltan.length} en construcción`), obra); s.append(d); }
      for (const t of suyos) {
        const li = el("li"); (t.listo ? u : obra).append(li); if (maestro) { li.append(ficha(t)); continue; }
        const b = el(t.listo ? "button" : "div", "cosa" + (t.listo ? "" : " quieta")), d = el("div", "", t.listo ? t.pregunta : t.contenido); d.append(el("small", "", t.listo ? t.instrumentos.map((p) => p.titulo).join(", ") : `En construcción. ${paginas(t)}`)); b.append(d);
        if (t.listo) { b.type = "button"; const m = t.instrumentos.map((p) => p.tiempo).find(Boolean); if (m) b.append(el("em", "", m)); b.onclick = () => { if (G) G.ir(t); else location.href = t.instrumentos[0].ruta; }; } li.append(b);
      }
    }
    if (!grupos.children.length) grupos.append(el("p", "nada", `No hay un tema con «${busca.value}». Prueba con otra palabra.`));
  }; busca.oninput = pinta; pinta(); L.hidden = false; L.scrollTop = 0; $("dentro").inert = $("temas").inert = true; if (G && ancha()) busca.focus(); else if (G) { T.tabIndex = -1; T.focus(); }
}
function ficha(t) {
  const f = el("div", "ficha"); f.append(el("b", "", t.pregunta), el("p", "", `${t.contenido.replace(/\.$/, "")}. ${paginas(t)}.`)); const l = el("div", "ligas"); f.append(l);
  for (const p of t.instrumentos) { const a = el("a", "boton", p.titulo); a.href = p.ruta; l.append(a); if (p.ficha) { const b = el("a", "boton", `Ficha de clase${p.tiempo ? ", " + p.tiempo : ""} (borrador)`); b.href = p.ficha; b.setAttribute("aria-label", `Ficha de clase de ${p.titulo}${p.tiempo ? ", " + p.tiempo : ""} (borrador)`); l.append(b); } } return f;
}
function cerrarLista(foco = true) { if (!modo || !G) return false; modo = null; $("lista").hidden = true; $("dentro").inert = $("temas").inert = false; if (foco) abrio?.focus(); return true; }
$("abre-lista").onclick = () => verLista("lista"); $("abre-maestro").onclick = () => verLista("maestro");

// ---------------------------------------------------------------- con 3D
async function con3D() {
  const THREE = await import("three"), { crear } = await import(`./${CUAL}.js`), { uSolVista, uTiempo } = await import("../../interactivos/kit/npr.js"), { suave, limitar, mezcla, azar } = await import("../../pagina/ritmo.js"), SOL = new THREE.Vector3(-0.72, 0.66, 0.2).normalize();
  const lienzo = $("lienzo"), dentro = url.has("dentro"); let S = null, E, C, R, dpr = () => Math.min(devicePixelRatio, 2);
  if (dentro) { R = new THREE.WebGLRenderer({ canvas: lienzo, alpha: true, antialias: true, powerPreference: "low-power" }); E = new THREE.Scene(); C = new THREE.PerspectiveCamera(20, 1, 0.2, 22); }
  else {      // la portada de verdad, ya armada: de aquí sale la toma
    $("portada").hidden = false; const { crearEscena } = await import("../../pagina/escena.js"); S = await crearEscena({ lienzo, marco: $("marco") }); ({ E, C, R } = S); dpr = () => S.Q.dpr(); await S.cargar(); S.armar();
  }
  const viejo = [...E.children], P = await crear({ E, D, S }), capa = $("temas"), v = new THREE.Vector3(), F = Math.tan(THREE.MathUtils.degToRad(10)); const CAMBIO = 0.25; let vida = 0, u = dentro ? 1 : 0, meta = u, arrastra = 0;      // u: 0 portada, 1 adentro

  // ---- desde dónde se mira: centro, lo que debe caber y el pedazo de pantalla donde debe caber
  const hueco = () => { const r = $("vitrina").getBoundingClientRect(), h = $("hoja"); if (!tema || h.hidden) return { x: r.x, y: r.y, w: r.width, h: r.height }; const k = h.getBoundingClientRect(), y = document.querySelector(".cabeza").getBoundingClientRect().bottom; return alLado() ? { x: r.x, y, w: k.left - r.x - 20, h: innerHeight - y - 24 } : { x: 0, y, w: innerWidth, h: innerHeight - k.height - 14 - y }; };
  function toma() { const V = P.vista({ tema, materia, ancha: ancha(), corta: corta() }), r = hueco(), d = Math.max(V.h / 2 / F, V.w / 2 / (F * r.w / r.h)); return { x: V.x, y: V.y, z: V.z, d: Math.log(d), az: V.az || 0, el: V.el || 0, rx: r.x, ry: r.y, rw: r.w, rh: r.h }; }
  function tomaPortada() { S.dibujar(0); const k = $("marco").getBoundingClientRect(), c = [0.02, 0.105, 0], q = C.position.clone().sub(v.set(...c)); return { x: c[0], y: c[1], z: c[2], d: Math.log(q.length()), az: Math.atan2(q.x, q.z), el: Math.asin(q.y / q.length()), rx: k.x, ry: k.y, rw: k.width, rh: k.height }; }
  let cam = null, de = null, a = null, k = 1, dura = 1; const puntero = { x: 0, sx: 0, y: 0, sy: 0 };
  function mirar(t = 0.85) { if (!u && !meta) return; a = toma(); if (!cam || quieto || !t) { cam = { ...a }; k = 1; } else { de = { ...cam }; k = 0; dura = t; } $("regresar").setAttribute("aria-label", tema || P.arriba(materia, ancha()) ? "Regresar" : "Volver a la portada"); marcar(); if (quieto) cuadro(0); }
  function camara(dt) {
    if (k < 1) { k = Math.min(1, k + dt / dura); const q = k * k * k * (k * (k * 6 - 15) + 10); for (const n in a) cam[n] = mezcla(de[n], a[n], q); }
    puntero.sx += (puntero.x - puntero.sx) * (1 - Math.exp(-dt * 3)); puntero.sy += (puntero.y - puntero.sy) * (1 - Math.exp(-dt * 3));
    const d = Math.exp(cam.d), az = cam.az + puntero.sx * 0.06, ele = cam.el + puntero.sy * 0.03, x = cam.x + arrastra; C.position.set(x + Math.sin(az) * Math.cos(ele) * d, cam.y + Math.sin(ele) * d, cam.z + Math.cos(az) * Math.cos(ele) * d); C.lookAt(x, cam.y, cam.z);
    C.near = Math.max(0.05, d * 0.12); C.far = d + 8; C.aspect = cam.rw / cam.rh; C.setViewOffset(cam.rw, cam.rh, -cam.rx, -cam.ry, innerWidth, innerHeight); C.updateMatrixWorld(); uSolVista.value.copy(SOL).transformDirection(C.matrixWorldInverse);
  }
  function medir() { if (u || meta) { R.setPixelRatio(dpr()); R.setSize(innerWidth, innerHeight, false); mirar(0); } else S?.medir(); }

  // ---- botones: uno por tema, del tamaño de su hueco o de su mundo
  const B = new Map(), rotulos = [];
  for (const L of P.lugares) {
    const b = el("button", L.tema.listo ? "tema" + (L.grande ? " grande" : "") : "tapado"); b.type = "button"; if (L.tema.listo) b.append(el("span", "", L.tema.pregunta)); else b.setAttribute("aria-label", `En construcción: ${L.tema.corto === L.tema.contenido || !L.tema.corto ? L.tema.contenido : L.tema.corto}`);
    b.onclick = () => { if (movio) return; L.cosa.tocada = vida; if (L.tema.listo) { if (P.elegir) materia = L.materia; abrir(L.tema); } else { decir("En construcción", L.tema.escenaTapada || L.tema.corto || L.tema.contenido); if (quieto) cuadro(0); } }; b.onpointerenter = () => { if (L.tema.listo && vida - L.cosa.tocada > 6 && matchMedia("(hover: hover)").matches) L.cosa.tocada = vida; }; b.onfocus = () => { if (L.materia !== materia && b.matches(":focus-visible")) irMateria(L.materia); };
    if (L.abajo) b.classList.add("abajo"); if (L.maximo) b.style.setProperty("--maximo", L.maximo + "px"); capa.append(b); B.set(L, b);
  }
  D.materias.forEach((M, i) => { const r = el(P.elegir ? "button" : "p", "rotulo", M.nombre + " "); r.append(el("small", "", GRADO[M.grado])); if (P.elegir) { r.type = "button"; r.onclick = () => irMateria(i); } capa.append(r); rotulos.push(r);
    const p = el("button", "pestana", M.nombre); p.type = "button"; p.setAttribute("role", "tab"); p.append(el("small", "", GRADO[M.grado])); p.onclick = () => irMateria(i); $("materias").append(p); });
  const notas = (P.notas || []).map(([q, x, i]) => { const p = el("p", "nota", x); capa.append(p); return [q, p, i]; });
  function irMateria(i) { materia = i; if (tema) { tema = null; $("hoja").hidden = true; lab.classList.remove("con-hoja"); } mirar(0.7); }
  function marcar() { [...$("materias").children].forEach((p, i) => p.setAttribute("aria-selected", i === materia)); $("pie").hidden = !P.pestanas(ancha()); }
  let reloj = 0; function decir(t, x) { const p = $("placa"); p.replaceChildren(el("b", "", t), x); p.classList.add("puesta"); clearTimeout(reloj); reloj = setTimeout(() => p.classList.remove("puesta"), 3200); }
  /** Pone cada botón sobre su lugar en la pantalla. */
  const caja = (c) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const q of c) { v.set(...q).project(C); const x = (v.x + 1) / 2 * innerWidth, y = (1 - v.y) / 2 * innerHeight; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return [x0, y0, x1 - x0, y1 - y0]; };
  function colocar() {
    for (const [L, b] of B) { const [x, y, w, h] = caja(L.caja), ve = !tema && P.seVe(L, materia, ancha()) && x + w > 0 && x < innerWidth; b.classList.toggle("fuera", !ve); if (!ve) continue; const W = Math.max(w, 44), H = Math.max(h, 44); b.style.transform = `translate(${(x - (W - w) / 2).toFixed(1)}px, ${(y - (H - h) / 2).toFixed(1)}px)`; b.style.width = W.toFixed(1) + "px"; b.style.height = H.toFixed(1) + "px"; if (L.labio) { b.style.setProperty("--labio", (L.labio * h).toFixed(1) + "px"); b.style.setProperty("--letra", Math.max(15, Math.min(20, w / L.anchoReal * P.letra)).toFixed(1) + "px"); } }
    P.titulos.forEach((q, i) => { const [x, y] = caja([q]), r = rotulos[i], ve = !tema && P.conRotulo(i, materia, ancha()); r.classList.toggle("fuera", !ve); if (ve) r.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`; });
    for (const [q, p, i] of notas) { const [x, y] = caja([q]), ve = !tema && (ancha() || i === materia); p.classList.toggle("fuera", !ve); if (ve) p.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`; }
    capa.classList.toggle("llega", u < 1);
  }

  // ---- deslizar de una materia a otra
  let toca = null, movio = false; capa.addEventListener("pointerdown", (e) => { movio = false; if (!P.pestanas(ancha()) || tema || P.arriba(materia, ancha()) === null) return; toca = { x: e.clientX, id: e.pointerId }; });
  addEventListener("pointermove", (e) => { if (matchMedia("(hover: hover)").matches && !quieto) { puntero.x = e.clientX / innerWidth * 2 - 1; puntero.y = e.clientY / innerHeight * 2 - 1; } if (!toca || e.pointerId !== toca.id) return; const dx = e.clientX - toca.x; if (Math.abs(dx) > 9) movio = true; if (movio) { const V = P.vista({ tema, materia, ancha: ancha(), corta: corta() }); arrastra = -dx / innerWidth * V.w; if (quieto) cuadro(0); } });
  const suelta = (e) => { if (!toca || e.pointerId !== toca.id) return; const dx = e.clientX - toca.x; toca = null; if (!movio) return; cam.x += arrastra; arrastra = 0; const n = limitar(materia - (Math.abs(dx) > 45 ? Math.sign(dx) : 0), 0, D.materias.length - 1); irMateria(n); setTimeout(() => { movio = false; }, 60); }; addEventListener("pointerup", suelta); addEventListener("pointercancel", suelta);

  // ---- tiempo. Cada tanto, un solo tema hace su gracia por su cuenta
  let turno = 0; const listos = P.lugares.filter((L) => L.tema.listo);
  function avanzar(dt) {
    vida += dt; if (u !== meta) u = quieto ? meta : limitar(u + Math.sign(meta - u) * dt / 2.1); if (S && u < CAMBIO) { S.avanzar(quieto ? 0 : dt); hundir(); } else if (viejo.length) viejo.splice(0).forEach((o) => { o.visible = false; }); uTiempo.value = vida;
    if (!quieto && u === 1 && vida > turno) { const V = listos.filter((L) => P.seVe(L, materia, ancha()) && vida - L.cosa.tocada > 9); if (V.length && !tema) V[Math.floor(azar(vida) * V.length)].cosa.tocada = vida; turno = vida + 2.6 + 2 * azar(vida + 3); }
    P.avanzar({ dt, vida, u: suave(limitar((u - CAMBIO) / (1 - CAMBIO))), lineal: u, materia, tema, ancha: ancha() }); for (const L of P.lugares) { const s = vida - L.cosa.tocada; L.cosa.grupo.visible = L.visible !== false && P.dibuja(L, materia, ancha(), tema, k); if (L.cosa.grupo.visible) L.cosa.vive(quieto ? 3 : vida, quieto ? 99 : s); }
  }
  /** La portada le deja el lugar al laboratorio: las columnas se hunden cuando la cámara ya viene. */
  function hundir() { const q = suave(u / CAMBIO); for (const A of S.actores) { A.col.position.y -= q * 1.5; if (q >= 1) A.col.visible = false; } for (const o of E.children) if (o.isSprite) o.material.opacity *= 1 - suave(u / 0.2); else if (o === S.flama) o.position.y -= q * 1.5; }
  function cuadro(dt) { avanzar(dt); if (!u && !meta) S.dibujar(dt); else { camara(dt); R.render(E, C); colocar(); } }
  let antes = 0; const vivo = (t) => { const dt = Math.min(0.05, (t - antes) / 1000); antes = t; if (dt > 0 && !document.hidden) cuadro(dt); requestAnimationFrame(vivo); };
  function entrar() { if (meta) return; cam = tomaPortada(); meta = 1; lab.dataset.en = "dentro"; $("dentro").inert = capa.inert = false; R.setPixelRatio(dpr()); R.setSize(innerWidth, innerHeight, false); de = { ...cam }; a = toma(); k = quieto ? 1 : 0; dura = 2.1; if (quieto) cam = { ...a }; marcar(); $("titulo").tabIndex = -1; $("titulo").focus({ preventScroll: true }); if (quieto) { cuadro(0); cuadro(0); } }
  const salir = () => { if (dentro) { location.search = CUAL === "mesa" ? "?mesa" : "?estante"; return; } location.reload(); };
  G = { mirar, ir(t) { const L = P.lugares.find((x) => x.tema === t); materia = L.materia; L.cosa.tocada = vida; abrir(t); }, boton: (t) => B.get(P.lugares.find((L) => L.tema === t)) };
  const atras = () => { if (cerrarLista() || cerrar()) return; const i = P.arriba(materia, ancha()); if (i != null && i !== false) irMateria(i); else salir(); }; $("regresar").onclick = atras; addEventListener("keydown", (e) => { if (e.key === "Escape" && (modo || tema)) atras(); });
  $("entrar").onclick = entrar; addEventListener("resize", medir); materia = P.inicio(ancha());
  if (dentro) { lab.dataset.en = "dentro"; $("dentro").inert = capa.inert = false; } $("pie").hidden = !P.pestanas(ancha()); medir(); await document.fonts.ready; if (dentro) mirar(0); cuadro(0);
  window.__lab = { R, E, C, S, P, D, entrar, irMateria, avanzar(s) { for (let i = 0; i < Math.round(s * 60); i++) cuadro(1 / 60); }, tocar(id) { P.lugares.find((L) => L.tema.id === id).cosa.tocada = vida; }, abrir: (id) => G.ir(D.todos.find((t) => t.id === id)), estado: () => ({ llamadas: R.info.render.calls, triangulos: R.info.render.triangles }) };
  if (!prueba && !quieto) requestAnimationFrame(vivo);
}
/** Sin 3D no falta nada: la lista ocupa la pantalla y cada tema abre directo. */
function sin3D() { lab.classList.add("sin3d"); $("lienzo").hidden = $("portada").hidden = $("dentro").hidden = $("temas").hidden = true; G = null; $("lista").hidden = false; verLista("lista"); }
if (url.has("sin3d")) { sin3D(); window.__lab = { sin3d: true }; } else con3D().catch((e) => { console.error("laboratorio:", e); sin3D(); });
