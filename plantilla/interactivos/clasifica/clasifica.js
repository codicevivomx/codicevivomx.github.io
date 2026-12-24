// «Clasifica y discute» (Biología 1.°, bio-5): observar organismos reales, encontrar con qué se nutren, se relacionan y
// se reproducen, agruparlos por nutrición y reproducción, proponer un árbol de parentesco, contrastarlo con uno de
// consulta y acomodar un caso difícil. Actividad 2D con el kit (Guíame, Ponte a prueba, evidencia, sonidos, blindaje):
// no hay modelo nuevo; las fotos son las del microscopio y el estereoscópico (más 4 nuevas) en el visor de mosaicos.
// Datos: clasifica.json (copia de plantilla/datos-instrumentos/clasifica.json). Tarjetas pintadas: tarjetas/<id>.webp.
import { bienvenida } from "../kit/bienvenida.js";
import { alternarSonido, vibrar } from "../kit/sonido.js";
import { crearSonido } from "../kit/caquiztli.js";
const SON = crearSonido({ pieza: "clasifica" });
import { cargarDatos } from "../kit/datos.js";
import { crearGuiame, crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { compilar } from "../kit/condicion.js";
import { crearPrueba, retoDeDatos } from "../kit/prueba.js";
import { crearSesion, filasResumen, llenarResumen, vigilarErrores } from "../kit/evidencia.js";
import { visorMosaico } from "../kit/visor-mosaico.js";
import { instalarAvisos, reportar } from "../kit/aviso-error.js";
import { vigilarNegro, contexto2d } from "../kit/lienzo-seguro.js";
instalarAvisos("clasifica");

const $ = (id) => document.getElementById(id);
const CAPTURA = new URLSearchParams(location.search).get("captura");
const datosPrevios = cargarDatos("clasifica.json");
const FUNCIONES = [["nutricion", "¿Con qué se nutre?"], ["relacion", "¿Con qué se relaciona con el medio?"], ["reproduccion", "¿Con qué se reproduce?"]];
const MAX_CHAROLAS = 6, AVISO_MS = 5200;

let L = null, ORG = [], EUG = null, POR = {}, CRIT = {}, REF = null;
let TLA = null, C = null, HALLAZGOS = [];                       // Tlamatini (misterio y predicción) y Amatl (el cuaderno)
let sesion = null, GUIAME = null, PRUEBA = null, ERRORES = null, VISOR = null;
let GUIAS_LISTAS = 0, tListo = 0, tAviso = 0;
// estado de la actividad (las variables del archivo de datos) y lo que la página lleva aparte
const E = {};
let charolas = [], lugar = {}, resp = {}, observados = new Set(), bosque = [], selArbol = [], selCarta = null, verArbol = "tuyo";
let fichaDe = null, guiaActual = null, pasoAntes = -1, ultimoBlanco = null, posBlanco = { scroll: 0, top: 0 };

// ---------------------------------------------------------------- estado
function nuevaCharola(n) { return { n, nutre: "ninguno", reproduce: "cualquiera" }; }
function empezarDe(a) {
  Object.assign(E, Object.fromEntries(L.datos.variables.map((v) => [v.id, v.inicial])));
  charolas = [1, 2, 3].map(nuevaCharola);
  lugar = Object.fromEntries([...ORG, EUG].map((o) => [o.id, "mesa"]));
  resp = Object.fromEntries([...ORG, EUG].map((o) => [o.id, {}]));
  observados = new Set(); bosque = ORG.map((o) => ({ hoja: o.id })); selArbol = []; selCarta = null; verArbol = "tuyo";
  cerrarFicha();
  ERRORES?.reiniciar();
  recalcular(); irA(a?.vista || E.vista);
}
// ¿la tarjeta cumple el criterio de su charola? → { ok, motivo, aspecto, sin }
function revisarCarta(id) {
  const o = POR[id], c = charolas.find((x) => x.n === lugar[id]);
  if (!c) return { ok: true };
  if (c.nutre === "ninguno") return { ok: false, sin: true, motivo: "El grupo todavía no tiene criterio." };
  const nOk = o.nutricion.tipo === c.nutre, rOk = c.reproduce === "cualquiera" || o.reproduccion.tipo === c.reproduce;
  if (nOk && rOk) return { ok: true };
  const motivo = !nOk ? `No cumple: ${o.nombre.toLowerCase()} ${CRIT.nutreLargo[o.nutricion.tipo]}.` : `No cumple: se reproduce ${CRIT.reproLargo[o.reproduccion.tipo]}.`;
  return { ok: false, motivo, aspecto: !nOk && o.parece === c.nutre };
}
function hojas(n) { return n.hoja ? [n.hoja] : n.hijos.flatMap(hojas); }
function altura(n) { return n.hoja ? 0 : 1 + Math.max(...n.hijos.map(altura)); }
// grupo más chico que contiene a cada hoja (su «pariente más cercano»): id → Set de ids
function padres(raiz) {
  const m = {};
  const ir = (n) => { if (n.hoja) return; const s = hojas(n); for (const h of n.hijos) { if (h.hoja) m[h.hoja] = s; ir(h); } };
  ir(raiz); return m;
}
const mismo = (a, b) => a && b && a.length === b.length && a.every((x) => b.includes(x));
function recalcular() {
  let enGrupo = 0, fuera = 0, aspecto = 0;
  for (const o of ORG) {
    if (typeof lugar[o.id] !== "number") continue;
    const r = revisarCarta(o.id);
    if (r.sin) continue;
    enGrupo++;
    if (!r.ok) { fuera++; if (r.aspecto) aspecto++; }
  }
  Object.assign(E, { n_en_grupo: fuera ? enGrupo - fuera + fuera : enGrupo, n_fuera: fuera, n_aspecto: aspecto });
  E.n_en_grupo = enGrupo;
  E.criterio_1 = charolas[0]?.nutre || "ninguno";
  const re = revisarCarta("euglena");
  E.euglena_lugar = lugar.euglena === "aparte" ? "aparte" : typeof lugar.euglena === "number" ? "grupo" : "mesa";
  E.euglena_forzada = E.euglena_llego && typeof lugar.euglena === "number" && !re.ok && !re.sin;
  E.euglena_ok = E.euglena_llego && (lugar.euglena === "aparte" || (typeof lugar.euglena === "number" && re.ok));
  E.n_uniones = ORG.length - bosque.length;
  E.arbol_completo = bosque.length === 1;
  const todas = bosque.flatMap((r) => { const s = []; const ir = (n) => { if (!n.hoja) { s.push(hojas(n)); n.hijos.forEach(ir); } }; ir(r); return s; });
  E.union_animales = todas.some((s) => mismo(s, ["hormiga", "humano"]));
  E.n_observados = observados.size;
  E.n_marcados = [...ORG, EUG].filter((o) => FUNCIONES.every(([f]) => resp[o.id][f] === true)).length;
  for (const id of ["levadura", "nopal", "hormiga"]) E[`marco_${id}`] = FUNCIONES.every(([f]) => resp[id][f] === true);
  if (E.arbol_completo && E.comparado) E.aciertos = aciertos().n;
  if (E.comparado) E.hongos_con = hongosCon();
}
// con quién quedan los hongos en el árbol de consulta: se lee del árbol, no se escribe aquí
function hongosCon() {
  const camino = []; let n = REF;
  while (n && !n.hoja) { camino.push(n); n = n.hijos.find((h) => ["levadura", "moho"].every((x) => hojas(h).includes(x))); }
  const con = camino.reverse().map(hojas).find((h) => h.length > 2) || [];
  return con.includes("hormiga") ? "animales" : con.includes("nopal") ? "plantas" : null;
}
function aciertos() {
  const tuyo = E.arbol_completo ? padres(bosque[0]) : {}, ref = padres(REF);
  const lista = ORG.map((o) => ({ id: o.id, ok: mismo(tuyo[o.id], ref[o.id]), ref: ref[o.id] }));
  return { n: lista.filter((x) => x.ok).length, lista };
}
const estado = () => ({ ...E });

// ---------------------------------------------------------------- avisos y consecuencias
function aviso(t, ms = AVISO_MS) { $("aviso-texto").textContent = t; $("aviso").hidden = false; clearTimeout(tAviso); tAviso = setTimeout(limpiarAvisos, ms); cambio(); }
function limpiarAvisos() { $("aviso").hidden = true; cambio(); }
function alEntrarError(e) { aviso(e.consecuencia, 7000); SON.suena("error.avisa", { fuerza: 0.4 }); vibrar(30); pintarTodo(); }

// ---------------------------------------------------------------- tarjetas y ficha
const nombreDe = (id) => POR[id].nombre;
function img(id, cls = "") { const i = document.createElement("img"); i.src = `tarjetas/${id}.webp`; i.alt = ""; i.width = 360; i.height = 360; i.decoding = "async"; if (cls) i.className = cls; return i; }
function rasgos(o) {
  if (!FUNCIONES.every(([f]) => resp[o.id][f] === true)) return "";
  return `${CRIT.nutreCorto[o.nutricion.tipo]} · ${CRIT.reproCorto[o.reproduccion.tipo]}`;
}
function pintarRejilla() {
  const r = $("rejilla"); r.replaceChildren();
  for (const o of [...ORG, ...(E.euglena_llego ? [EUG] : [])]) {
    const b = document.createElement("button"); b.type = "button"; b.className = "carta"; b.dataset.id = o.id;
    const marcas = FUNCIONES.map(([f]) => resp[o.id][f] === true ? "✓" : "·").join(" ");
    const hecho = FUNCIONES.every(([f]) => resp[o.id][f] === true);
    b.setAttribute("aria-label", `${o.nombre}${hecho ? ": ya contestada" : ""}`);
    const n = document.createElement("span"); n.className = "carta-nombre"; n.textContent = o.nombre;
    const m = document.createElement("span"); m.className = "carta-marcas"; m.textContent = hecho ? rasgos(o) : `${marcas}${observados.has(o.id) ? " · observada" : ""}`;
    b.append(img(o.id, "carta-img"), n, m);
    if (hecho) b.classList.add("hecha");
    b.addEventListener("click", () => abrirFicha(o.id));
    r.append(b);
  }
}
function orden3(id, k) { let h = 0; for (const c of id + k) h = (h * 31 + c.charCodeAt(0)) % 997; return [[0, 1, 2], [1, 0, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0]][h % 6]; }
function abrirFicha(id) {
  fichaDe = id; const o = POR[id];
  $("fo-nombre").textContent = o.nombre; $("fo-cientifico").textContent = `${o.cientifico} · ${o.instrumento === "estereoscopio" ? "estereoscópico" : "microscopio"}, ${o.foto.aumento}`;
  $("fo-tarjeta").src = `tarjetas/${id}.webp`; $("fo-tarjeta").alt = `Tarjeta pintada de ${o.nombre.toLowerCase()}`;
  $("fo-tarjeta").hidden = false; $("fo-visor").hidden = true; $("fo-zoom").hidden = true; $("fo-observar").hidden = false;
  const c = o.foto.credito;
  $("fo-credito").innerHTML = "";
  $("fo-credito").append(`Foto real: «${c.titulo}», ${c.autor} · `, Object.assign(document.createElement("a"), { href: c.licencia_url, textContent: c.licencia, target: "_blank", rel: "noopener" }), " · ", Object.assign(document.createElement("a"), { href: c.enlace, textContent: "Wikimedia", target: "_blank", rel: "noopener" }));
  pintarPreguntas();
  $("ficha-org").hidden = false; $("v-tarjetas").hidden = true;
  $("mesa").scrollTop = 0;
  SON.suena("ficha.abre"); cambio();
}
function cerrarFicha() {
  fichaDe = null; VISOR?.cerrar?.();
  $("ficha-org").hidden = true; $("v-tarjetas").hidden = E.vista !== "tarjetas";
}
function observar() {
  const o = POR[fichaDe];
  $("fo-tarjeta").hidden = true; $("fo-visor").hidden = false; $("fo-zoom").hidden = false; $("fo-observar").hidden = true;
  VISOR ||= visorMosaico($("fo-lienzo"), { menos: $("fo-menos"), mas: $("fo-mas"), nivel: $("fo-nivel"), alCambiar: () => { vigia(); cambio(); } });
  VISOR.abrir(o.foto.mosaico);
  $("fo-lienzo").setAttribute("aria-label", `Foto real de ${o.nombre.toLowerCase()} con zoom: acerca con dos dedos o con + y −`);
  if (!observados.has(o.id)) { observados.add(o.id); sesion.anotar("observados", { id: o.id }); }
  if (o.id === "levadura") E.observo_levadura = true;
  SON.suena("foto.observa"); recalcular(); pintarRejilla(); cambio();
}
function pintarPreguntas() {
  const o = POR[fichaDe], caja = $("fo-preguntas"); caja.replaceChildren();
  for (const [f, titulo] of FUNCIONES) {
    const sec = document.createElement("section"); sec.className = "fo-pregunta"; sec.dataset.funcion = f;
    const h = document.createElement("h3"); h.textContent = titulo; sec.append(h);
    const r = resp[o.id][f];
    if (r === true) {
      const p = document.createElement("p"); p.className = "fo-bien"; p.textContent = `✓ ${o[f].estructura}`; sec.append(p);
    } else {
      const g = document.createElement("div"); g.className = "fo-opciones"; g.setAttribute("role", "group"); g.setAttribute("aria-label", titulo);
      for (const k of orden3(o.id, f)) {
        const b = document.createElement("button"); b.type = "button"; b.className = "boton opcion"; b.textContent = o[f].opciones[k];
        b.addEventListener("click", () => contestar(f, k));
        g.append(b);
      }
      sec.append(g);
      if (r === false) { const p = document.createElement("p"); p.className = "fo-mal"; p.setAttribute("role", "alert"); p.textContent = "No es esa: fíjate en la foto con zoom y en lo que sabes de este ser vivo."; sec.append(p); }
    }
    caja.append(sec);
  }
}
function contestar(f, k) {
  const o = POR[fichaDe], ok = k === 0;
  resp[o.id][f] = ok;
  sesion.anotar("fichas", { id: o.id, funcion: f, ok });
  if (ok) { SON.suena("respuesta.bien"); vibrar(10); } else { SON.suena("respuesta.mal", { fuerza: 0.25 }); vibrar(20); }
  recalcular(); pintarPreguntas(); pintarRejilla(); pintarGrupos(); cambio();
  if (FUNCIONES.every(([q]) => resp[o.id][q] === true)) aviso(`${o.nombre}: se nutre, se relaciona y se reproduce. ${rasgos(o)}.`, 4000);
}

// ---------------------------------------------------------------- grupos
function chip(id) {
  const o = POR[id], b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.dataset.id = id;
  b.setAttribute("aria-pressed", String(selCarta === id));
  const t = document.createElement("span"); t.className = "chip-txt";
  const n = document.createElement("b"); n.textContent = o.nombre; t.append(n);
  const r = rasgos(o); if (r) { const s = document.createElement("small"); s.textContent = r; t.append(s); }
  b.append(img(id, "chip-img"), t);
  if (typeof lugar[id] === "number") {
    const v = revisarCarta(id);
    if (!v.ok && !v.sin) {
      b.classList.add("no-cumple", ...(v.aspecto ? ["volteada"] : []));
      const m = document.createElement("small"); m.className = "chip-motivo"; m.textContent = v.aspecto ? `No cumple el criterio · ${o.nutricion.estructura}` : `No cumple el criterio · ${v.motivo.replace(/^No cumple: /, "")}`;
      t.append(m);
    }
  }
  b.addEventListener("click", () => { if (arrastre?.movio) return; selCarta = selCarta === id ? null : id; SON.suena("tarjeta.elige", { fuerza: 0.5 }); pintarGrupos(); cambio(); });
  b.addEventListener("pointerdown", (ev) => empezarArrastre(ev, id));
  return b;
}
function opciones(sel, lista, valor) {
  sel.replaceChildren(...lista.map(([v, t]) => Object.assign(document.createElement("option"), { value: v, textContent: t, selected: v === valor })));
}
function pintarGrupos() {
  const su = $("sueltas"); su.replaceChildren();
  const sueltas = [...ORG, ...(E.euglena_llego ? [EUG] : [])].filter((o) => lugar[o.id] === "mesa");
  for (const o of sueltas) su.append(chip(o.id));
  if (!sueltas.length) { const p = document.createElement("p"); p.className = "sueltas-vacia"; p.textContent = selCarta ? "Toca aquí para regresarla a la fila" : "Todas las tarjetas están en un grupo."; su.append(p); }
  su.dataset.charola = "mesa"; su.classList.toggle("destino", !!selCarta && lugar[selCarta] !== "mesa");
  const ch = $("charolas"); ch.replaceChildren();
  const nutres = [["ninguno", "Elige…"], ...L.datos.criterios.nutre.filter(([v]) => v !== "ambas" || E.euglena_llego)];
  for (const c of charolas) {
    const s = document.createElement("section"); s.className = "charola"; s.dataset.n = c.n;
    const h = document.createElement("h3"); h.textContent = `Grupo ${c.n}`;
    const crit = document.createElement("div"); crit.className = "criterio";
    const l1 = document.createElement("label"); l1.textContent = "Se nutre: ";
    const s1 = document.createElement("select"); s1.id = `crit-${c.n}-nutre`; opciones(s1, nutres, c.nutre);
    s1.addEventListener("change", () => { c.nutre = s1.value; SON.suena("criterio.cambia"); recalcular(); pintarGrupos(); cambio(); });
    l1.append(s1);
    const l2 = document.createElement("label"); l2.textContent = "Se reproduce: ";
    const s2 = document.createElement("select"); s2.id = `crit-${c.n}-repro`; opciones(s2, L.datos.criterios.reproduce, c.reproduce);
    s2.addEventListener("change", () => { c.reproduce = s2.value; SON.suena("criterio.cambia"); recalcular(); pintarGrupos(); cambio(); });
    l2.append(s2);
    crit.append(l1, l2);
    const cu = document.createElement("div"); cu.className = "charola-cuerpo"; cu.dataset.charola = c.n;
    for (const o of [...ORG, EUG]) if (lugar[o.id] === c.n) cu.append(chip(o.id));
    if (!cu.children.length) { const p = document.createElement("p"); p.className = "charola-nota"; p.textContent = "Vacío"; cu.append(p); }
    const pon = document.createElement("button"); pon.type = "button"; pon.className = "boton poner"; pon.textContent = "Poner aquí"; pon.dataset.poner = c.n;
    pon.hidden = !selCarta || lugar[selCarta] === c.n;
    pon.addEventListener("click", () => poner(selCarta, c.n));
    s.append(h, crit, cu, pon);
    ch.append(s);
  }
  $("b-otro-grupo").hidden = charolas.length >= MAX_CHAROLAS;
  $("aparte").hidden = !E.euglena_llego;
  const ca = $("aparte").querySelector(".charola-cuerpo"); ca.replaceChildren();
  for (const o of [...ORG, EUG]) if (lugar[o.id] === "aparte") ca.append(chip(o.id));
  $("aparte").querySelector(".poner").hidden = !selCarta || lugar[selCarta] === "aparte";
}
function poner(id, donde) {
  if (!id) return;
  lugar[id] = donde; selCarta = null;
  SON.suena("tarjeta.pone"); vibrar(12);
  recalcular(); pintarGrupos(); pintarRejilla(); cambio();
}
// arrastrar una tarjeta de la fila (en vertical; en horizontal la fila se recorre)
let arrastre = null;
function empezarArrastre(ev, id) {
  if (ev.button > 0) return;
  arrastre = { id, x0: ev.clientX, y0: ev.clientY, movio: false, pid: ev.pointerId, el: ev.currentTarget, fantasma: null };
}
addEventListener("pointermove", (ev) => {
  const a = arrastre; if (!a || ev.pointerId !== a.pid) return;
  const dx = ev.clientX - a.x0, dy = ev.clientY - a.y0;
  if (!a.movio) {
    if (Math.hypot(dx, dy) < 10) return;
    if (a.el.closest(".sueltas") && Math.abs(dx) > Math.abs(dy)) { arrastre = null; return; }   // recorre la fila
    a.movio = true; selCarta = a.id;
    a.fantasma = a.el.cloneNode(true); a.fantasma.classList.add("fantasma"); document.body.append(a.fantasma);
    try { a.el.setPointerCapture(ev.pointerId); } catch { /* sintéticos */ }
  }
  a.fantasma.style.transform = `translate(${ev.clientX - 40}px, ${ev.clientY - 30}px)`;
  ev.preventDefault();
}, { passive: false });
const soltar = (ev) => {
  const a = arrastre; if (!a || ev.pointerId !== a.pid) return;
  arrastre = null;
  if (!a.movio) return;
  a.fantasma?.remove();
  const bajo = document.elementFromPoint(ev.clientX, ev.clientY)?.closest("[data-charola], .charola");
  const d = bajo ? (bajo.dataset.charola ?? bajo.querySelector("[data-charola]")?.dataset.charola) : null;
  setTimeout(() => { if (d) poner(a.id, d === "mesa" || d === "aparte" ? d : +d); else { selCarta = null; pintarGrupos(); cambio(); } }, 0);
};
addEventListener("pointerup", soltar);
addEventListener("pointercancel", (ev) => { if (arrastre?.fantasma) arrastre.fantasma.remove(); arrastre = null; });

// ---------------------------------------------------------------- árbol
const FILA = 34, X_HOJA = 150, PASO_X = 16;
function dibujarArbol(raiz, { marcas = null } = {}) {
  const hs = hojas(raiz), H = hs.length * FILA, W = X_HOJA + PASO_X * Math.max(1, altura(raiz)) + 10;
  const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("aria-hidden", "true");
  const y = {}; hs.forEach((h, i) => { y[h] = i * FILA + FILA / 2; });
  const el = (t, a) => { const e = document.createElementNS(ns, t); for (const k in a) e.setAttribute(k, a[k]); svg.append(e); return e; };
  hs.forEach((h) => {
    el("image", { href: `tarjetas/${h}.webp`, x: 2, y: y[h] - 13, width: 26, height: 26 });
    const t = el("text", { x: 34, y: y[h] + 4.5, class: "arbol-nombre" });
    const mk = marcas?.[h];
    t.textContent = `${mk === undefined ? "" : mk ? "✓ " : "✗ "}${POR[h].nombre.replace(/ \(.*\)$/, "").replace("Levadura de panadería", "Levadura").replace("Moho negro del pan", "Moho del pan").replace("Alga verde del charco", "Alga verde").replace("Bacteria del yogur", "Bacteria yogur")}`;
    if (mk !== undefined) t.classList.add(mk ? "bien" : "mal");
  });
  const ir = (n) => {
    if (n.hoja) return { x: X_HOJA, y: y[n.hoja] };
    const cs = n.hijos.map(ir), x = X_HOJA + PASO_X * altura(n), ys = cs.map((c) => c.y);
    for (const c of cs) el("line", { x1: c.x, y1: c.y, x2: x, y2: c.y, class: "rama" });
    el("line", { x1: x, y1: Math.min(...ys), x2: x, y2: Math.max(...ys), class: "rama" });
    return { x, y: (Math.min(...ys) + Math.max(...ys)) / 2 };
  };
  ir(raiz);
  return svg;
}
function convertirRef(n) { return typeof n === "string" ? { hoja: n } : { hijos: n.hijos.map(convertirRef), nombre: n.nombre }; }
function pintarArbol() {
  const b = $("bosque"); b.replaceChildren();
  const cmp = E.comparado && E.arbol_completo ? aciertos() : null, marcas = cmp ? Object.fromEntries(cmp.lista.map((x) => [x.id, x.ok])) : null;
  if (E.comparado && verArbol === "consulta") {
    const d = document.createElement("div"); d.className = "raiz consulta"; d.append(dibujarArbol(REF)); b.append(d);
    const ul = document.createElement("ul"); ul.className = "ref-grupos";
    const ir = (n) => { if (n.hoja) return; if (n.nombre) { const li = document.createElement("li"); li.innerHTML = ""; const s = document.createElement("b"); s.textContent = n.nombre; li.append(s, `: ${hojas(n).map(nombreDe).join(", ")}`); ul.append(li); } n.hijos.forEach(ir); };
    ir(REF); b.append(ul);
  } else bosque.forEach((r, i) => {
    const d = document.createElement("div"); d.className = "raiz"; d.dataset.i = i; d.tabIndex = 0; d.setAttribute("role", "button");
    const nombres = hojas(r).map(nombreDe);
    d.setAttribute("aria-pressed", String(selArbol.includes(i)));
    d.setAttribute("aria-label", r.hoja ? nombres[0] : `Rama con ${nombres.join(", ")}`);
    d.dataset.hojas = hojas(r).join(" ");
    d.append(dibujarArbol(r, { marcas }));
    const tocar = () => { if (E.comparado) return; const k = selArbol.indexOf(i); if (k >= 0) selArbol.splice(k, 1); else { selArbol.push(i); if (selArbol.length > 2) selArbol.shift(); } SON.suena("rama.elige"); pintarArbol(); cambio(); };
    d.addEventListener("click", tocar);
    d.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tocar(); } });
    b.append(d);
  });
  $("b-unir").disabled = selArbol.length !== 2 || E.comparado;
  $("b-separar").disabled = !(selArbol.length === 1 && !bosque[selArbol[0]]?.hoja) || E.comparado;
  $("arbol-pestanas").hidden = !E.comparado;
  document.querySelectorAll("#arbol-pestanas button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.arbol === verArbol)));
  $("arbol-nota").textContent = E.comparado ? "Compara tu árbol con el de consulta: ✓ = su pariente más cercano coincide." : E.arbol_completo ? "¡Árbol completo! Toca «Comparar» (abajo) para ver el de consulta." : "Toca dos (tarjetas o ramas) y luego «Unir»: júntalos si crees que son parientes cercanos.";
  const c = $("comparacion"); c.hidden = !cmp; c.replaceChildren();
  if (cmp) {
    const h = document.createElement("p"); h.className = "cmp-total"; h.textContent = `${cmp.n} de 12 con su pariente más cercano bien.`; c.append(h);
    if (E.prediccion) { const p = document.createElement("p"); p.textContent = `Predijiste que los hongos son más parientes de ${E.prediccion === "animales" ? "los animales" : "las plantas"}: el árbol de consulta dice que de los animales${E.prediccion === "animales" ? " (¡acertaste!)" : ""}.`; c.append(p); }
    const ul = document.createElement("ul"); ul.className = "cmp-lista";
    for (const x of cmp.lista.filter((q) => !q.ok)) {
      const li = document.createElement("li"); const otros = x.ref.filter((q) => q !== x.id);
      li.textContent = `✗ ${nombreDe(x.id)}: en el de consulta, su pariente más cercano es ${otros.length > 3 ? "todo el grupo de los eucariontes (está aparte)" : otros.map(nombreDe).join(" y ")}. ${x.id === "spirogyra" ? "" : ""}`;
      ul.append(li);
    }
    c.append(ul);
  }
  $("arbol-fuente").hidden = !E.comparado;
  $("arbol-fuente").textContent = `Árbol de consulta simplificado de: ${L.datos.fuentes.arbol.map((t) => t.split(".")[0] + t.match(/\(\d{4}\)/)?.[0]).join("; ")}.`;
}
function unir() {
  if (selArbol.length !== 2) return;
  const [a, b] = [...selArbol].sort((x, y) => x - y), nodo = { hijos: [bosque[a], bosque[b]] };
  bosque.splice(b, 1); bosque.splice(a, 1, nodo); selArbol = [a];
  SON.suena("arbol.une"); vibrar(10);
  recalcular(); pintarArbol(); cambio();
  selArbol = []; pintarArbol();
}
function separar() {
  const i = selArbol[0], n = bosque[i]; if (!n || n.hoja) return;
  bosque.splice(i, 1, ...n.hijos); selArbol = [];
  SON.suena("arbol.separa"); recalcular(); pintarArbol(); cambio();
}
function comparar() {
  if (!E.arbol_completo) return;
  E.comparado = true; recalcular();
  const r = aciertos();
  sesion.anotar("arbol", { aciertos: r.n, prediccion: E.prediccion });
  SON.suena("arbol.compara"); aviso(`${r.n} de 12 con su pariente más cercano bien.`, 4000);
  pintarArbol(); cambio();
}

// ---------------------------------------------------------------- Amatl: qué clasificó y con qué característica lo decidió
const minus = (t) => t.charAt(0).toLowerCase() + t.slice(1);
function decidioPor(c) {
  return [c.nutre === "ninguno" ? null : `cómo se nutre: ${minus(CRIT.nutreCorto[c.nutre])}`, c.reproduce === "cualquiera" ? null : `cómo se reproduce: ${minus(CRIT.reproCorto[c.reproduce])}`].filter(Boolean).join("; ") || "todavía sin criterio";
}
const enGrupo = (n) => [...ORG, EUG].filter((o) => lugar[o.id] === n);
const gruposHechos = () => charolas.map((c) => ({ c, van: enGrupo(c.n) })).filter((g) => g.van.length);
function datosPagina(r) {
  const filas = [];
  if (r) filas.push(["Mi predicción", r.predijiste], ["Lo que pasó", r.paso ?? "no se alcanzó a ver"]);
  for (const { c, van } of gruposHechos()) {
    filas.push([`Grupo ${c.n}`, van.map((o) => `${o.nombre}${revisarCarta(o.id).ok ? "" : " (no cumple)"}`).join(", ")], [`Lo decidí por (grupo ${c.n})`, decidioPor(c)]);
  }
  const aparte = enGrupo("aparte"), sueltas = ORG.filter((o) => lugar[o.id] === "mesa").length;
  if (aparte.length) filas.push(["No cabe en ningún grupo", aparte.map((o) => o.nombre).join(", ")]);
  if (sueltas && sueltas < ORG.length) filas.push(["Sin grupo todavía", String(sueltas)]);
  if (E.comparado) filas.push(["Mi árbol", `${E.aciertos} de ${ORG.length} con su pariente más cercano bien`]);
  return filas;
}
// los grupos dibujados con las tarjetas, para la página (null si no hay ninguno)
async function dibujoGrupos() {
  const grupos = gruposHechos(); if (!grupos.length) return null;
  const L_ = 96, G = 8, T = 34, N = 6, filasDe = (g) => Math.ceil(g.van.length / N), c = document.createElement("canvas");
  c.width = N * (L_ + G) + G; c.height = grupos.reduce((s, g) => s + T + filasDe(g) * (L_ + G), G);
  const g = contexto2d(c); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = getComputedStyle(document.body).color; g.font = "600 20px system-ui, sans-serif"; g.textBaseline = "middle";
  let y = G;
  for (const gr of grupos) {
    g.fillText(`Grupo ${gr.c.n}`, G, y + T / 2, c.width - 2 * G);
    for (const [k, o] of gr.van.entries()) { const i = img(o.id); await i.decode(); g.drawImage(i, G + (k % N) * (L_ + G), y + T + Math.floor(k / N) * (L_ + G), L_, L_); }
    y += T + filasDe(gr) * (L_ + G);
  }
  return c;
}
async function guardarPagina(r = null) {
  const datos = datosPagina(r), n = [...ORG, EUG].filter((o) => lugar[o.id] !== "mesa").length;
  const imagen = await dibujoGrupos().catch(() => null);      // sin la imagen, la página se guarda igual
  return C.guardar({ tipo: "dibujo", titulo: n ? `Así clasifiqué a ${n} seres vivos` : "Mi árbol de parentesco", imagen, alt: `Mis grupos: ${gruposHechos().map(({ c, van }) => `grupo ${c.n}, ${van.map((o) => o.nombre).join(", ")}`).join("; ")}`, datos });
}
function pintarCuaderno() {
  $("cuaderno-fila").hidden = E.vista === "tarjetas";
  $("b-guardar").disabled = !gruposHechos().length && !E.comparado;
}
// el cuaderno avisa sin borrar lo que ya se está leyendo (la explicación de un error, el resultado del árbol): se agrega al final
function avisoCuaderno(t) {
  const antes = $("aviso").hidden ? "" : $("aviso-texto").textContent;
  aviso(antes.includes(t) ? antes : `${antes} ${t}`.trim(), antes ? AVISO_MS : 3500);      // si ya lo decía, vuelve a contar el tiempo
}
function hallar(s) { for (const h of HALLAZGOS) if (!h.ya && h.f(s)) { h.ya = true; C.hallazgo(h.id); } }

// ---------------------------------------------------------------- vistas, pintado general y la flecha
function irA(v) {
  E.vista = v; selCarta = null;
  document.querySelectorAll("#vistas button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.vista === v)));
  $("v-tarjetas").hidden = v !== "tarjetas" || !!fichaDe; $("ficha-org").hidden = v !== "tarjetas" || !fichaDe;
  $("v-grupos").hidden = v !== "grupos"; $("v-arbol").hidden = v !== "arbol";
  $("mesa").scrollTop = 0;
  pintarTodo(); cambio();
}
function pintarTodo() { if (!L) return; pintarRejilla(); pintarGrupos(); pintarArbol(); }
function textoEstado() {
  if (!L) return "";
  if (E.vista === "tarjetas") return `${E.n_observados} de 12 observados · ${E.n_marcados} contestados`;
  if (E.vista === "grupos") return `${E.n_en_grupo} de 12 en grupos${E.n_fuera ? ` · ${E.n_fuera} no cumplen` : ""}`;
  return E.arbol_completo ? (E.comparado ? `Árbol: ${E.aciertos} de 12 bien` : "Árbol completo") : `${bosque.length} piezas sueltas · ${E.n_uniones} ${E.n_uniones === 1 ? "unión" : "uniones"}`;
}
function principal() {
  const b = $("b-principal");
  if (E.vista === "tarjetas") { b.textContent = "Ir a Grupos"; b.disabled = false; }
  else if (E.vista === "grupos") { b.textContent = "Ir al Árbol"; b.disabled = false; }
  else { b.textContent = E.comparado ? (verArbol === "tuyo" ? "Consulta" : "Tu árbol") : "Comparar"; b.disabled = !E.arbol_completo; }
}
// a qué elemento apunta la flecha de Guíame
function blanco(control) {
  const pest = (v) => document.querySelector(`#vistas button[data-vista="${v}"]`);
  const carta = (id) => document.querySelector(`.carta[data-id="${id}"]`);
  const pregunta = () => [...document.querySelectorAll("#fo-preguntas .fo-pregunta")].find((s) => !s.querySelector(".fo-bien"))?.querySelector(".opcion");
  const enTarjeta = (id) => { if (E.vista !== "tarjetas") return pest("tarjetas"); if (fichaDe && fichaDe !== id) return $("fo-cerrar"); if (fichaDe === id) return pregunta(); return carta(id); };
  const raizCon = (id) => document.querySelector(`.raiz[data-hojas~="${id}"]`);
  switch (control) {
    case "observar": return E.vista !== "tarjetas" ? pest("tarjetas") : fichaDe === "levadura" ? $("fo-observar") : enTarjeta("levadura");
    case "preguntas": return enTarjeta(fichaDe || "levadura");
    case "tarjeta_nopal": return enTarjeta("nopal");
    case "tarjeta_hormiga": return enTarjeta("hormiga");
    case "criterio_1": return E.vista !== "grupos" ? pest("grupos") : $("crit-1-nutre");
    case "agrupar": {
      if (E.vista !== "grupos") return pest("grupos");
      const mala = ORG.find((o) => typeof lugar[o.id] === "number" && !revisarCarta(o.id).ok && !revisarCarta(o.id).sin);
      if (mala && !selCarta) return document.querySelector(`.charola .chip[data-id="${mala.id}"]`);
      if (selCarta) {
        const o = POR[selCarta];
        const c = charolas.find((x) => x.nutre === o.nutricion.tipo && (x.reproduce === "cualquiera" || x.reproduce === o.reproduccion.tipo));
        if (c) return document.querySelector(`[data-poner="${c.n}"]`);
        const libre = charolas.find((x) => x.nutre === "ninguno" || ![...ORG].some((q) => lugar[q.id] === x.n));
        return libre ? $(`crit-${libre.n}-nutre`) : $("b-otro-grupo");
      }
      return document.querySelector("#sueltas .chip") || document.querySelector(".charola .chip");
    }
    case "arbol_hormiga": {
      if (E.vista !== "arbol") return pest("arbol");
      const h = raizCon("hormiga"), u = raizCon("humano");
      if (h && h === u) return null;
      const iH = +h?.dataset.i, iU = +u?.dataset.i;
      if (!selArbol.includes(iH)) return h; if (!selArbol.includes(iU)) return u; return $("b-unir");
    }
    case "unir": {
      if (E.vista !== "arbol") return pest("arbol");
      if (selArbol.length === 2) return $("b-unir");
      // una rama sin elegir que ya se vea (la flecha no jala la lista mientras el alumno elige)
      const rm = $("mesa").getBoundingClientRect(), libres = [...document.querySelectorAll('.raiz[aria-pressed="false"]')];
      return libres.find((e) => { const r = e.getBoundingClientRect(); return r.top >= rm.top + 52 && r.bottom <= rm.bottom - 4; }) || libres[0];
    }
    case "comparar": return E.vista !== "arbol" ? pest("arbol") : $("b-principal");
    case "euglena": {
      if (E.vista !== "grupos") return pest("grupos");
      if (selCarta === "euglena") return document.querySelector('[data-poner="aparte"]');
      return document.querySelector('.chip[data-id="euglena"]');
    }
    default: return null;
  }
}
const SENAL = document.createElement("div");
SENAL.className = "kit-senal"; SENAL.hidden = true; SENAL.setAttribute("aria-hidden", "true");
SENAL.innerHTML = '<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>';
function colocarSenal() {
  const el = guiaActual && !$("pasos").classList.contains("minimizada") ? blanco(guiaActual.control) : null;
  document.querySelectorAll(".guiado").forEach((x) => { if (x !== el) x.classList.remove("guiado"); });
  if (!el || !el.getClientRects().length) { SENAL.hidden = true; ultimoBlanco = null; return; }
  el.classList.add("guiado");
  const mesa = $("mesa"), rm = mesa.getBoundingClientRect();
  // la mesa se desplaza sola hacia lo señalado cuando cambia el blanco o cuando algo lo movió (la foto terminó de cargar);
  // si el alumno fue quien desplazó la mesa, no se le jala
  const r0 = el.getBoundingClientRect(), movio = el === ultimoBlanco && mesa.scrollTop === posBlanco.scroll && Math.abs(r0.top - posBlanco.top) > 2;
  if (mesa.contains(el) && (el !== ultimoBlanco || movio) && (r0.top < rm.top + 52 || r0.bottom > rm.bottom - 4)) mesa.scrollTop += r0.top - rm.top - 70;
  ultimoBlanco = el;
  posBlanco = { scroll: mesa.scrollTop, top: el.getBoundingClientRect().top };
  const r = el.getBoundingClientRect(), re = $("escena").getBoundingClientRect();
  const visible = !mesa.contains(el) || (r.bottom > rm.top + 20 && r.top < rm.bottom);
  SENAL.hidden = !visible;
  SENAL.style.left = `${r.left + r.width / 2 - re.left}px`; SENAL.style.top = `${r.top - re.top + 2}px`;
}
function acomodarMesa() {
  const re = $("escena").getBoundingClientRect(), v = $("vistas").getBoundingClientRect(), p = $("pasos"), ac = document.querySelector(".acciones").getBoundingClientRect();
  if (matchMedia("(min-aspect-ratio: 1/1)").matches) {           // PC: la mesa a la izquierda, bajo el título
    const b = document.querySelector(".barra").getBoundingClientRect();
    $("mesa").style.top = `${b.bottom - re.top + 52}px`; $("mesa").style.bottom = "16px"; $("aviso").style.bottom = ""; return;
  }
  // cel: el aviso va abajo, sobre las acciones (arriba tapaba las pestañas que señala la flecha) y la mesa se encoge
  const av = $("aviso"); av.style.bottom = `${re.bottom - ac.top + 8}px`;
  let top = v.bottom - re.top + 8;
  if (!p.hidden && !p.classList.contains("minimizada")) top = Math.max(top, p.getBoundingClientRect().bottom - re.top + 56);   // deja lugar a la flecha
  // al irse un aviso la mesa crece; si estaba hasta abajo, el tope del scroll bajaba y todo se recorría bajo el dedo: se rellena lo que falta
  const m = $("mesa"), antes = m.scrollTop;
  m.style.top = `${top}px`; m.style.bottom = `${(av.hidden ? re.bottom - ac.top : re.bottom - av.getBoundingClientRect().top) + 6}px`;
  m.style.setProperty("--relleno", "0px");
  const falta = antes - (m.scrollHeight - m.clientHeight);
  if (falta > 0) { m.style.setProperty("--relleno", `${falta}px`); m.scrollTo({ top: antes, behavior: "instant" }); }
}

// ---------------------------------------------------------------- Guíame, errores, reto y cada cambio
let pedido = 0;
function cambio() { pedido ||= requestAnimationFrame(evaluar); }
function evaluar() {
  pedido = 0;
  if (!L) return;
  recalcular();
  const s = estado();
  ERRORES.revisar(s);
  GUIAME.evaluar(s);
  hallar(s); pintarCuaderno();
  const a = GUIAME.G.activa ? GUIAME.actual(s) : null;
  guiaActual = a ? { control: typeof a.control === "function" ? a.control(s) : a.control, id: a.paso.id } : null;
  if (a?.paso.id === "caso" && !E.euglena_llego) llegaEuglena();
  if (PRUEBA?.reto.activo) PRUEBA.revisar(s);
  $("estado").textContent = textoEstado();
  principal();
  acomodarMesa();
  colocarSenal();
}
function llegaEuglena() {
  if (E.euglena_llego) return;
  E.euglena_llego = true;
  aviso("Llegó un caso difícil: la euglena. Está en «Grupos», en la fila de tarjetas sin grupo.", 6000);
  SON.suena("euglena.llega"); pintarTodo(); cambio();
}
function responder(variable, v) {
  if (variable === "respuesta_limites") {
    const ops = L.guiame.find((p) => p.id === "limites").pide.opciones;
    if (v !== ops[0]) { SON.suena("respuesta.mal", { fuerza: 0.3 }); return "No exactamente: la euglena no está mal estudiada ni es cosa del color; es que ningún criterio la describe completa."; }
    E.respuesta_limites = 1; SON.suena("respuesta.bien"); cambio(); return true;
  }
  return true;
}
function abrirGuia(v = true) {
  clearTimeout(tListo); tListo = 0;
  limpiarAvisos();
  if (v) empezarDe(L.arranqueGuia);
  GUIAME.reiniciar(v);
  $("pasos").hidden = !v;
  $("b-guia").setAttribute("aria-pressed", String(v));
  if (v) irA("tarjetas");
  cambio();
}
function abrirResumen(v = true) {
  $("resumen").hidden = !v;
  if (!v) return;
  const d = sesion.datos();
  const filas = filasResumen(d, L.resumenErrores.filter(([id]) => L.errores.some((e) => e.id === id && e.f)), L.preguntas.length);
  const fi = d.fichas || [], ar = d.arbol || [], pr = d.prediccion || [];
  filas.push(["Organismos observados con zoom", String(new Set((d.observados || []).map((x) => x.id)).size)]);
  filas.push(["Preguntas de las fichas: bien / intentos", fi.length ? `${fi.filter((x) => x.ok).length} / ${fi.length}` : "—"]);
  filas.push(["Predicción de los hongos", pr.length ? (pr[pr.length - 1].acerto ? "acertó (animales)" : "dijo plantas") : "—"]);
  filas.push(["Árbol: parientes bien (último)", ar.length ? `${ar[ar.length - 1].aciertos} de 12` : "—"]);
  llenarResumen($("resumen-lista"), filas);
  $("resumen-ok").focus();
}
// blindaje: el visor de la foto real no puede quedar en negro
const vigia = vigilarNegro({ nombre: "la foto real de la ficha", lienzo: () => $("fo-lienzo"),
  debeVerse: () => !$("fo-visor").hidden && $("fo-lienzo").dataset.listo === "1" && $("fo-lienzo").getBoundingClientRect().width > 0,
  detalle: () => `${fichaDe} · lado ${$("fo-lienzo").width}×${$("fo-lienzo").height}` });

// la predicción la pregunta y la compara Tlamatini; aquí solo se anota en la evidencia, como siempre
function anotarPrediccion() {
  const p = L.guiame.find((x) => x.id === "predice_hongos"), responde = p.responder;
  p.responder = (variable, v) => {
    E.prediccion = /animales/i.test(v) ? "animales" : "plantas";
    sesion.anotar("prediccion", { dijo: E.prediccion, acerto: E.prediccion === "animales" });
    aviso("Anotado. Lo comprobarás al comparar tu árbol con el de consulta.", 3500);
    return responde(variable, v);
  };
}
function prepararKit() {
  C = crearCuaderno({ pieza: "clasifica", nombre: "Clasifica y discute", coleccion: L.datos.coleccion, aviso: avisoCuaderno });
  HALLAZGOS = L.datos.coleccion.map((c) => ({ id: c.id, f: compilar(c.cuando), ya: false }));
  TLA = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, cambio, alGuardar: guardarPagina });
  L.guiame = TLA.conPasos(L.guiame);
  anotarPrediccion();
  const contados = L.errores.filter((e) => e.f && e.cuenta).map((e) => e.id);
  sesion = crearSesion("clasifica-sesion-v1", contados);
  ERRORES = vigilarErrores(L.errores, { sesion, alEntrar: alEntrarError });
  GUIAME = crearGuiame({
    pasos: L.guiame, sesion, arranque: L.arranqueGuia, aplicar: () => {},
    responder: (variable, v) => responder(variable, v),
    listo: "Observaste, encontraste lo que todos tienen, clasificaste, propusiste parentescos y los contrastaste. Y viste que toda clasificación tiene alcances y límites.",
    alListo: () => { if (!tListo) { GUIAS_LISTAS++; tListo = setTimeout(() => { tListo = 0; if (GUIAME.G.paso >= L.guiame.length) abrirGuia(false); }, AVISO_MS); } },
    alCambiarPaso: (k) => {
      if (k === pasoAntes) return; pasoAntes = k;
      const id = L.guiame[k]?.id;
      if (/^(predice|compara)_/.test(id) || id === "limites") SENAL.hidden = true;
    },
  });
  GUIAME.llenarLista();
  const retos = L.retos.map((r) => retoDeDatos(r, {
    empezar: () => { if (GUIAME.G.activa) abrirGuia(false); },
    alEmpezar: (x) => { aviso(`¡Reto! ${x.datos.texto}`); empezarDe(x.datos.arranque); irA("grupos"); },
    bien: (ms) => `Los 12 clasificados, su árbol y ${E.aciertos} parientes bien en ${Math.round(ms / 60000)} min.`,
    fueraDeTiempo: "Se acabó el tiempo. Revisa los criterios de cada grupo y une primero a los más parecidos por dentro, no por fuera.",
  }));
  PRUEBA = crearPrueba({
    preguntas: L.preguntas, retos, sesion, abrirResumen, vibrar, barajar: true, aplicar: (a) => empezarDe(a),
    perfecto: "¡Perfecto! Ahora demuéstralo en el reto.", repaso: "Repasa las fichas de las tarjetas o sigue con el reto.",
  });
}

// ---------------------------------------------------------------- arranque
let iniciado = false;
function iniciar() {
  if (iniciado) return;
  iniciado = true;
  $("b-sonido").hidden = false; $("portada").hidden = true; $("escena").hidden = false;
  $("escena").append(SENAL);
  datosPrevios.then((datos) => {
    L = datos; window.__clasifica.L = L;
    ORG = L.datos.organismos; EUG = L.datos.casos_dificiles[0];
    POR = Object.fromEntries([...ORG, EUG].map((o) => [o.id, o]));
    const n = Object.fromEntries(L.datos.criterios.nutre), r = Object.fromEntries(L.datos.criterios.reproduce);
    CRIT = { nutreCorto: n, reproCorto: r,
      nutreLargo: { luz: "hace su alimento con luz", come: "come a otros seres", absorbe: "absorbe su alimento", ambas: "hace su alimento y también come" },
      reproLargo: { semillas: "con semillas", esporas: "con esporas", divide: "dividiéndose o partiéndose", yemas: "con yemas", huevos: "con huevos o crías" } };
    REF = convertirRef(L.datos.arbol_consulta);
    prepararKit();
    empezarDe(null);
    irA("tarjetas");
    new ResizeObserver(() => cambio()).observe($("escena"));
    const ro = new ResizeObserver(() => cambio());
    for (const x of ["pasos", "aviso", "ficha-org", "v-tarjetas", "v-grupos", "v-arbol"]) ro.observe($(x));
    $("mesa").addEventListener("scroll", () => colocarSenal(), { passive: true });
    document.dispatchEvent(new Event("clasifica-listo"));
    // primero el misterio; el recorrido de la primera visita, solo si entra por su cuenta (nunca los dos a la vez)
    TLA.misterio({ alInvestigar: () => abrirGuia(true), alExplorar: () => bienvenida({ clave: "clasifica-bienvenida-v1", tarjetas: [
      { dibujo: "mover", titulo: "Observa de cerca", texto: "Toca una tarjeta y «Observar con zoom»: es una foto real por el microscopio o el estereoscópico. Acércate con dos dedos." },
      { dibujo: "girar", titulo: "Agrupa y une", texto: "En «Grupos» pon a cada ser vivo en un grupo con su criterio; en «Árbol» une a los que creas parientes." },
      { dibujo: "guia", titulo: "¿Primera vez? Toca «Guíame»", texto: "Te dice qué tocar, paso a paso, y una flecha te lo señala." },
    ] }) });
  }).catch((e) => { reportar(e, "datos"); });
}

// botones
$("empezar").addEventListener("click", iniciar);
document.querySelectorAll("#vistas button").forEach((b) => b.addEventListener("click", () => { SON.suena("vista.cambia"); irA(b.dataset.vista); }));
$("fo-cerrar").addEventListener("click", () => { cerrarFicha(); pintarRejilla(); cambio(); });
$("fo-observar").addEventListener("click", observar);
$("b-otro-grupo").addEventListener("click", () => { if (charolas.length < MAX_CHAROLAS) charolas.push(nuevaCharola(charolas.length + 1)); pintarGrupos(); cambio(); });
$("aparte").querySelector(".poner").addEventListener("click", () => poner(selCarta, "aparte"));
$("sueltas").addEventListener("click", (e) => { if (e.target === $("sueltas") || e.target.classList.contains("sueltas-vacia")) { if (selCarta && lugar[selCarta] !== "mesa") poner(selCarta, "mesa"); } });
$("b-unir").addEventListener("click", unir);
$("b-separar").addEventListener("click", separar);
document.querySelectorAll("#arbol-pestanas button").forEach((b) => b.addEventListener("click", () => { verArbol = b.dataset.arbol; pintarArbol(); cambio(); }));
$("b-principal").addEventListener("click", () => {
  if (E.vista === "tarjetas") irA("grupos");
  else if (E.vista === "grupos") irA("arbol");
  else if (!E.comparado) comparar();
  else { verArbol = verArbol === "tuyo" ? "consulta" : "tuyo"; pintarArbol(); cambio(); }
});
$("b-guardar").addEventListener("click", async () => { const b = $("b-guardar"); if (b.getAttribute("aria-busy")) return; b.setAttribute("aria-busy", "true"); $("aviso").hidden = true; try { await guardarPagina(); } finally { b.removeAttribute("aria-busy"); } });
$("b-cuaderno").addEventListener("click", () => C?.abrir());
$("b-guia").addEventListener("click", () => abrirGuia(!GUIAME?.G.activa));
$("pasos-cerrar").addEventListener("click", () => abrirGuia(false));
$("pasos-barra").addEventListener("click", () => { const v = !$("pasos").classList.contains("desplegada"); $("pasos").classList.toggle("desplegada", v); $("pasos-barra").setAttribute("aria-expanded", String(v)); cambio(); });
$("pasos-min").addEventListener("click", () => { $("pasos").classList.add("minimizada"); cambio(); });
$("pasos-pastilla").addEventListener("click", () => { $("pasos").classList.remove("minimizada"); cambio(); });
$("b-prueba").addEventListener("click", () => PRUEBA?.abrir(true));
$("prueba-cerrar").addEventListener("click", () => PRUEBA?.abrir(false));
$("b-resumen").addEventListener("click", () => abrirResumen(true));
$("resumen-ok").addEventListener("click", () => abrirResumen(false));
$("resumen-cerrar").addEventListener("click", () => abrirResumen(false));
$("resumen-nueva").addEventListener("click", () => { sesion.reiniciar(); abrirResumen(true); });
$("aviso-cerrar").addEventListener("click", limpiarAvisos);
$("b-sonido").addEventListener("click", () => { const on = alternarSonido(); $("b-sonido").dataset.activo = String(on); $("b-sonido").setAttribute("aria-label", on ? "Silenciar" : "Activar sonido"); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && fichaDe) { cerrarFicha(); pintarRejilla(); cambio(); } });
if (CAPTURA) document.documentElement.classList.add("captura");

// solo para capturas y pruebas automáticas
window.__clasifica = {
  E, estado, empezarDe, irA, abrirFicha, cerrarFicha, observar, contestar, poner, unir, separar, comparar, llegaEuglena, responder, abrirGuia, abrirResumen, aviso,
  charolas: () => charolas, lugar: () => ({ ...lugar }), bosque: () => bosque.map(hojas), aciertos: () => aciertos(),
  elegir(n, nutre, repro) { const c = charolas.find((x) => x.n === n); if (nutre) c.nutre = nutre; if (repro) c.reproduce = repro; pintarGrupos(); cambio(); },
  seleccionar(ids) { selArbol = ids.map((id) => bosque.findIndex((r) => hojas(r).includes(id))); pintarArbol(); cambio(); },
  guia: () => ({ activa: GUIAME?.G.activa, paso: GUIAME?.G.paso, de: L?.guiame.length, id: L?.guiame[GUIAME?.G.paso]?.id || null, control: guiaActual?.control || null }),
  blanco: () => { const el = guiaActual ? blanco(guiaActual.control) : null; if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, id: el.id || el.dataset.id || el.dataset.poner || el.className }; },
  prueba: () => PRUEBA, reto: () => PRUEBA?.actual()?.id, sesion: () => JSON.parse(JSON.stringify(sesion.datos())), guiasListas: () => GUIAS_LISTAS,
  visor: () => VISOR?.estado?.() || null, listo: () => !!L,
  campoDebe: () => vigia.debe(),
  tlamatini: () => ({ sinEntender: TLA.sinEntender, faltan: TLA.faltan }), paginas: () => C.paginas(),
  sonda3d: () => null,
};
