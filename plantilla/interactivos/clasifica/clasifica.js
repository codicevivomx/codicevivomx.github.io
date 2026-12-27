/* global ic */
// «Clasifica y discute» (Biología 1.°, bio-5): observar organismos reales, encontrar con qué se nutren, se relacionan y
// se reproducen, agruparlos por nutrición y reproducción, proponer un árbol de parentesco, contrastarlo con uno de
// consulta y acomodar un caso difícil. Actividad 2D con el kit (Guíame, Ponte a prueba, evidencia, sonidos, blindaje):
// no hay modelo nuevo; las fotos son las del microscopio y el estereoscópico (más 4 nuevas) en el visor de mosaicos.
// Datos: clasifica.json (copia de plantilla/datos-instrumentos/clasifica.json). Tarjetas pintadas: tarjetas/<id>.webp.
import { vibrar } from "../kit/sonido.js";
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
import { acento, conectarCarcasa, decir, sinBrinco } from "../sub-celula-vegetal/comun/carcasa.js";
instalarAvisos("clasifica");
conectarCarcasa({ alSonar: () => SON.suena("tarjeta.pone") });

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
function aviso(t, ms = AVISO_MS, tipo = "") { sinBrinco(() => { $("aviso-texto").textContent = t; $("aviso").className = `aviso ${tipo}`; $("aviso").hidden = false; }); clearTimeout(tAviso); tAviso = setTimeout(limpiarAvisos, ms); cambio(); }
function limpiarAvisos() { sinBrinco(() => { $("aviso").hidden = true; }); cambio(); }
// lo que se dice al equivocarse: corto; la tarjeta marcada dice el motivo
const DICE = { por_aspecto: "Parece planta, pero no tiene clorofila.", fuera_criterio: "Esa no cumple el criterio del grupo.", forzar_caso: "La euglena no cabe ahí: también come." };
function alEntrarError(e) { aviso(DICE[e.id] || e.consecuencia, 6000, "otra"); SON.suena("error.avisa", { fuerza: 0.4 }); vibrar(30); pintarTodo(); }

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
    const hecho = FUNCIONES.every(([f]) => resp[o.id][f] === true);
    b.setAttribute("aria-label", `${o.nombre}${hecho ? ": ya contestada" : ""}`);
    const n = document.createElement("span"); n.className = "carta-nombre"; n.textContent = o.nombre;
    const m = document.createElement("span"); m.className = "carta-marcas"; if (hecho) m.textContent = rasgos(o); else m.append(...FUNCIONES.map(([f]) => Object.assign(document.createElement("i"), { className: resp[o.id][f] === true ? "si" : "" })));
    b.append(img(o.id, "carta-img"), n, m);
    if (hecho) b.classList.add("hecha");
    b.addEventListener("click", () => abrirFicha(o.id));
    r.append(b);
  }
}
function orden3(id, k) { let h = 0; for (const c of id + k) h = (h * 31 + c.charCodeAt(0)) % 997; return [[0, 1, 2], [1, 0, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0]][h % 6]; }
function abrirFicha(id) {
  fichaDe = id; const o = POR[id];
  $("fo-nombre").textContent = o.nombre; $("fo-cientifico").textContent = o.cientifico;
  $("fo-tarjeta").src = `tarjetas/${id}.webp`; $("fo-tarjeta").alt = `Tarjeta pintada de ${o.nombre.toLowerCase()}`;
  $("fo-tarjeta").hidden = false; $("fo-visor").hidden = true; $("fo-zoom").hidden = true; $("fo-observar").hidden = false;
  const c = o.foto.credito;
  $("fo-credito").innerHTML = ""; $("fo-credito").hidden = true;
  $("fo-credito").append(`Con el ${o.instrumento === "estereoscopio" ? "estereoscópico" : "microscopio"}, ${o.foto.aumento}. Foto: «${c.titulo}», ${c.autor} · `, Object.assign(document.createElement("a"), { href: c.licencia_url, textContent: c.licencia, target: "_blank", rel: "noopener" }), " · ", Object.assign(document.createElement("a"), { href: c.enlace, textContent: "Wikimedia", target: "_blank", rel: "noopener" }));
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
  $("fo-tarjeta").hidden = true; $("fo-visor").hidden = false; $("fo-zoom").hidden = false; $("fo-observar").hidden = true; $("fo-credito").hidden = false;
  VISOR ||= visorMosaico($("fo-lienzo"), { menos: $("fo-menos"), mas: $("fo-mas"), nivel: $("fo-nivel"), alCambiar: () => { vigia(); cambio(); } });
  VISOR.abrir(o.foto.mosaico);
  $("fo-lienzo").setAttribute("aria-label", `Foto real de ${o.nombre.toLowerCase()} con zoom: acerca con dos dedos o con + y −`);
  if (!observados.has(o.id)) { observados.add(o.id); sesion.anotar("observados", { id: o.id }); }
  if (o.id === "levadura") E.observo_levadura = true;
  SON.suena("foto.observa"); recalcular(); pintarRejilla(); cambio();
}
function pintarPreguntas() {
  const o = POR[fichaDe], caja = $("fo-preguntas"); caja.replaceChildren();
  for (const [f, titulo] of FUNCIONES) {                     // una a la vez: las contestadas quedan arriba, en un renglón
    const sec = document.createElement("section"); sec.className = "fo-pregunta"; sec.dataset.funcion = f;
    const h = document.createElement("h3"); h.textContent = titulo; sec.append(h);
    const r = resp[o.id][f];
    if (r === true) {
      const p = document.createElement("p"); p.className = "fo-bien"; p.innerHTML = ic("bien"); p.append(o[f].estructura); sec.append(p); h.remove();
    } else {
      const g = document.createElement("div"); g.className = "fo-opciones"; g.setAttribute("role", "group"); g.setAttribute("aria-label", titulo);
      for (const k of orden3(o.id, f)) {
        const b = document.createElement("button"); b.type = "button"; b.className = "opcion"; b.append(Object.assign(document.createElement("span"), { textContent: o[f].opciones[k] }));
        b.addEventListener("click", () => contestar(f, k));
        g.append(b);
      }
      sec.append(g);
      if (r === false) { const p = document.createElement("p"); p.className = "fo-mal"; p.setAttribute("role", "alert"); p.textContent = "Todavía no. Fíjate en la foto."; sec.append(p); }
      caja.append(sec); break;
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
  if (FUNCIONES.every(([q]) => resp[o.id][q] === true)) aviso(`${o.nombre}: ${rasgos(o).toLowerCase()}.`, 3000);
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
      const m = document.createElement("small"); m.className = "chip-motivo"; m.textContent = v.aspecto ? `No cumple: ${minus(o.nutricion.estructura)}` : v.motivo;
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
  if (!sueltas.length) { const p = document.createElement("p"); p.className = "sueltas-vacia"; p.textContent = selCarta ? "Toca aquí para regresarla a la fila" : "Todas tienen grupo."; su.append(p); }
  su.dataset.charola = "mesa"; su.classList.toggle("destino", !!selCarta && lugar[selCarta] !== "mesa");
  const ch = $("charolas"); ch.replaceChildren();
  const nutres = [["ninguno", "¿Cómo se nutre?"], ...L.datos.criterios.nutre.filter(([v]) => v !== "ambas" || E.euglena_llego)];
  for (const c of charolas) {
    const s = document.createElement("section"); s.className = "charola"; s.dataset.n = c.n;
    const crit = document.createElement("div"); crit.className = "criterio";
    const l1 = document.createElement("label"); l1.textContent = `Grupo ${c.n}`;
    const s1 = document.createElement("select"); s1.id = `crit-${c.n}-nutre`; s1.setAttribute("aria-label", `Grupo ${c.n}: cómo se nutre`); opciones(s1, nutres, c.nutre);
    s1.addEventListener("change", () => { c.nutre = s1.value; SON.suena("criterio.cambia"); recalcular(); pintarGrupos(); cambio(); });
    l1.append(s1);
    const l2 = document.createElement("label"); l2.textContent = "y se reproduce"; l2.hidden = c.nutre === "ninguno";
    const s2 = document.createElement("select"); s2.id = `crit-${c.n}-repro`; opciones(s2, L.datos.criterios.reproduce, c.reproduce);
    s2.addEventListener("change", () => { c.reproduce = s2.value; SON.suena("criterio.cambia"); recalcular(); pintarGrupos(); cambio(); });
    l2.append(s2);
    crit.append(l1, l2);
    const cu = document.createElement("div"); cu.className = "charola-cuerpo"; cu.dataset.charola = c.n;
    for (const o of [...ORG, EUG]) if (lugar[o.id] === c.n) cu.append(chip(o.id));
    const pon = document.createElement("button"); pon.type = "button"; pon.className = "boton poner"; pon.textContent = "Poner aquí"; pon.dataset.poner = c.n;
    pon.hidden = !selCarta || lugar[selCarta] === c.n;
    pon.addEventListener("click", () => poner(selCarta, c.n));
    s.append(crit, cu, pon);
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
    if (ev.pointerType !== "mouse" && a.el.closest(".sueltas") && Math.abs(dx) > Math.abs(dy)) { arrastre = null; return; }   // con el dedo, de lado recorre la fila; el mouse no la recorre: la tarjeta va con él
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
const FILA = 36, PASO_X = 16;
function dibujarArbol(raiz, { marcas = null } = {}) {
  const X_HOJA = marcas ? 164 : 150;      // con ✓ o ✗ el nombre es más largo
  const hs = hojas(raiz), H = hs.length * FILA, W = X_HOJA + PASO_X * Math.max(1, altura(raiz)) + 10;
  const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.style.setProperty("--alto", String(H)); svg.style.aspectRatio = `${W} / ${H}`; svg.setAttribute("aria-hidden", "true");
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
  $("b-separar").disabled = !ramaElegida() || E.comparado;
  $("arbol-pestanas").hidden = !E.comparado;
  elegida("#arbol-pestanas button", (x) => x.dataset.arbol === verArbol);
  const c = $("comparacion"); c.hidden = !cmp || verArbol !== "tuyo"; c.replaceChildren();
  if (cmp) {
    const h = document.createElement("p"); h.className = "cmp-total"; h.textContent = `${cmp.n} de 12 con su pariente más cercano`; c.append(h);
    if (E.prediccion) { const p = document.createElement("p"); p.textContent = `Los hongos son más parientes de los animales${E.prediccion === "animales" ? ": acertaste" : ", no de las plantas"}.`; c.append(p); }
    const ul = document.createElement("ul"); ul.className = "cmp-lista";
    for (const x of cmp.lista.filter((q) => !q.ok)) {
      const li = document.createElement("li"); const otros = x.ref.filter((q) => q !== x.id);
      li.textContent = `${nombreDe(x.id)}: va con ${otros.length > 3 ? "todos los demás, pero aparte" : otros.map(nombreDe).join(" y ")}.`;
      ul.append(li);
    }
    if (ul.childElementCount) { const d = document.createElement("details"); d.append(Object.assign(document.createElement("summary"), { textContent: "Ver en qué cambia" }), ul); c.append(d); }
  }
  $("arbol-fuente").hidden = !E.comparado;
  $("arbol-fuente").textContent = `Árbol de consulta simplificado de: ${L.datos.fuentes.arbol.map((t) => { const quien = t.split(" (")[0], [primero] = quien.split(","); return `${primero}${quien.includes(",") ? " y otros" : ""} ${t.match(/\(\d{4}\)/)?.[0] ?? ""}`; }).join("; ")}.`;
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
  SON.suena("arbol.compara"); 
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
  g.fillStyle = getComputedStyle(document.body).color; g.font = "600 20px Inter, system-ui, sans-serif"; g.textBaseline = "middle";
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
  $("b-guardar").hidden = E.vista === "tarjetas" || (!gruposHechos().length && !E.comparado);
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
  elegida("#vistas button", (b) => b.dataset.vista === v);
  $("v-tarjetas").hidden = v !== "tarjetas" || !!fichaDe; $("ficha-org").hidden = v !== "tarjetas" || !fichaDe;
  $("v-grupos").hidden = v !== "grupos"; $("v-arbol").hidden = v !== "arbol";
  $("mesa").scrollTop = 0;
  pintarTodo(); cambio();
}
function pintarTodo() { if (!L) return; pintarRejilla(); pintarGrupos(); pintarArbol(); }
const elegida = (sel, cual) => document.querySelectorAll(sel).forEach((b) => { const si = cual(b); b.setAttribute("aria-selected", String(si)); b.tabIndex = si ? 0 : -1; });
function textoEstado() { return E.vista === "tarjetas" ? `${E.n_marcados} de 12` : E.vista === "grupos" ? `${E.n_en_grupo - E.n_fuera} de 12` : E.comparado ? `${E.aciertos} de 12` : `${E.n_uniones} de 11`; }
// UNA instrucción: sale del estado, así nunca se queda atrás. Con la guía abierta la dice ella
const contestada = (id) => FUNCIONES.every(([f]) => resp[id][f] === true);
function queSigue() {
  const cuantas = E.euglena_llego ? 13 : 12;
  if (E.vista === "tarjetas") {
    if (fichaDe) return contestada(fichaDe) ? "Listo. Ciérrala y abre otro." : observados.has(fichaDe) ? "Acércate con dos dedos y contesta." : "Míralo de cerca.";
    return E.n_marcados >= cuantas ? "Ya los conoces a todos. Agrúpalos." : E.n_marcados ? "Abre otro ser vivo." : "Toca un ser vivo para verlo de cerca.";
  }
  if (E.vista === "grupos") {
    if (selCarta) return `¿En qué grupo va ${POR[selCarta].nombre.toLowerCase()}?`;
    if (charolas.every((c) => c.nutre === "ninguno")) return "Elige cómo se nutre cada grupo.";
    if (E.n_fuera) return "Una no cumple: cámbiala de grupo.";
    return E.n_en_grupo === 12 ? "Los doce cumplen. Ahora, su árbol." : "Toca una tarjeta y ponla en su grupo.";
  }
  if (E.comparado) return verArbol === "tuyo" ? "✓ coincide con el árbol de los libros." : "Así los agrupan los científicos.";
  if (E.arbol_completo) return ramaElegida() ? "¿Deshacer la última unión? Sepárala." : "¡Completo! Compáralo.";
  return selArbol.length === 2 ? "¿Son parientes? Únelos." : selArbol.length ? "Ahora toca a su pariente." : "Toca dos parientes cercanos.";
}
const ramaElegida = () => selArbol.length === 1 && !!bosque[selArbol[0]] && !bosque[selArbol[0]].hoja;
function principal() {
  const b = $("b-principal"), arbol = E.vista === "arbol", guia = GUIAME?.G.activa;
  b.textContent = E.vista === "tarjetas" ? "Ir a Grupos" : arbol ? "Comparar" : "Ir al Árbol";
  b.disabled = arbol && !E.arbol_completo;
  // en el celular caben tres botones: «Separar» toma el lugar de «Unir» o de «Comparar» solo si hay una rama elegida
  const deshacer = arbol && !E.comparado && ramaElegida();
  b.hidden = arbol && (!E.arbol_completo || E.comparado || deshacer);
  $("b-unir").hidden = !arbol || E.arbol_completo || deshacer; $("b-separar").hidden = !deshacer;
  $("b-guia").hidden = !!guia;
  // el acento: solo lo que toca hacer ahora
  const listo = E.vista === "tarjetas" ? !fichaDe && E.n_marcados >= 12 : arbol ? E.arbol_completo && !E.comparado : E.n_en_grupo === 12 && !E.n_fuera && !selCarta;
  acento([b, $("b-unir"), $("fo-observar")], guia ? null : fichaDe && E.vista === "tarjetas" ? $("fo-observar") : arbol && selArbol.length === 2 ? $("b-unir") : listo ? b : null);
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
      return libres.find((e) => { const r = e.getBoundingClientRect(); return r.top >= rm.top + 14 && r.bottom <= rm.bottom - 4; }) || libres[0];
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
function colocarSenal() {
  const el = guiaActual ? blanco(guiaActual.control) : null;
  document.querySelectorAll(".guiado").forEach((x) => { if (x !== el) x.classList.remove("guiado"); });
  if (!el || !el.getClientRects().length) { SENAL.hidden = true; ultimoBlanco = null; return; }
  el.classList.add("guiado");
  const mesa = $("mesa"), rm = mesa.getBoundingClientRect();
  // la mesa se desplaza sola hacia lo señalado cuando cambia el blanco o cuando algo lo movió (la foto terminó de cargar);
  // si el alumno fue quien desplazó la mesa, no se le jala
  const r0 = el.getBoundingClientRect(), movio = el === ultimoBlanco && mesa.scrollTop === posBlanco.scroll && Math.abs(r0.top - posBlanco.top) > 2;
  if (mesa.contains(el) && (el !== ultimoBlanco || movio) && (r0.top < rm.top + 14 || r0.bottom > rm.bottom - 8)) mesa.scrollTop += r0.top - rm.top - 24;
  ultimoBlanco = el;
  posBlanco = { scroll: mesa.scrollTop, top: el.getBoundingClientRect().top };
  const r = el.getBoundingClientRect(), re = $("escena").getBoundingClientRect();
  const visible = !mesa.contains(el) || (r.top > rm.top - 4 && r.top < rm.bottom - 12);
  SENAL.hidden = !visible;
  SENAL.style.left = `${r.left + r.width / 2 - re.left}px`; SENAL.style.top = `${r.top - re.top + 2}px`;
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
  sinBrinco(() => {
    GUIAME.evaluar(s); decir(GUIAME.G.activa ? "" : queSigue()); principal();
  });
  hallar(s); pintarCuaderno();
  const a = GUIAME.G.activa ? GUIAME.actual(s) : null;
  guiaActual = a ? { control: typeof a.control === "function" ? a.control(s) : a.control, id: a.paso.id } : null;
  if (a?.paso.id === "caso" && !E.euglena_llego) llegaEuglena();
  if (PRUEBA?.reto.activo) PRUEBA.revisar(s);
  $("estado").textContent = textoEstado();
  colocarSenal();
}
function llegaEuglena() {
  if (E.euglena_llego) return;
  E.euglena_llego = true;
  aviso("Llegó un caso difícil: la euglena.", 3500);
  SON.suena("euglena.llega"); pintarTodo(); cambio();
}
function responder(variable, v) {
  if (variable === "respuesta_limites") {
    const ops = L.guiame.find((p) => p.id === "limites").pide.opciones;
    if (v !== ops[0]) { SON.suena("respuesta.mal", { fuerza: 0.3 }); return "Todavía no. Piensa: ¿algún criterio la describe completa?"; }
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

// un paso, una acción (estándar §3): el texto pide lo mismo que señala el punto, primero la pestaña si no está abierta
const PESTANA = { observar: "tarjetas", marcar_levadura: "tarjetas", marcar_nopal: "tarjetas", marcar_hormiga: "tarjetas", criterio: "grupos", agrupar: "grupos", caso: "grupos", unir: "arbol", completar: "arbol", comparar: "arbol" };
const NOMBRE = { tarjetas: "Seres vivos", grupos: "Grupos", arbol: "Árbol" };
function textoPaso(id, base) {
  const v = PESTANA[id];
  if (v && E.vista !== v) return `Toca «${NOMBRE[v]}», arriba.`;
  const ficha = (quien, nombre) => (fichaDe === quien ? "Contesta: ¿cómo vive?" : fichaDe ? "Cierra esta ficha." : `Toca ${nombre}.`);
  const dos = () => (selArbol.length === 2 ? "Toca «Unir»." : null);
  switch (id) {
    case "observar": return fichaDe === "levadura" ? "Mira la foto real." : fichaDe ? "Cierra esta ficha." : "Toca la levadura.";
    case "marcar_levadura": return ficha(fichaDe || "levadura", "la levadura");
    case "marcar_nopal": return ficha("nopal", "el nopal");
    case "marcar_hormiga": return ficha("hormiga", "la hormiga");
    case "criterio": return "Grupo 1: elige «Hace su alimento con luz».";
    case "agrupar": return selCarta && !charolas.some((x) => x.nutre === POR[selCarta].nutricion.tipo) ? "Ningún grupo le queda: elige cómo se nutre otro." : selCarta ? `¿Dónde va ${POR[selCarta].nombre.toLowerCase()}?` : E.n_fuera ? "Esa no cumple: cámbiala de grupo." : "Toca una tarjeta y ponla en su grupo.";
    case "unir": return dos() || (selArbol.length ? "Ahora, el ser humano." : "Toca la hormiga.");
    case "completar": return dos() || "Une de dos en dos, hasta que quede un solo árbol.";
    case "comparar": return "Compáralo con el de los libros.";
    case "caso": return selCarta === "euglena" ? "¿Cabe en algún grupo?" : "La euglena usa la luz, pero también come. Tócala.";
    default: return base;
  }
}
// la predicción la pregunta y la compara Tlamatini; aquí solo se anota en la evidencia, como siempre
function anotarPrediccion() {
  const p = L.guiame.find((x) => x.id === "predice_hongos"), responde = p.responder;
  p.responder = (variable, v) => {
    E.prediccion = /animales/i.test(v) ? "animales" : "plantas";
    sesion.anotar("prediccion", { dijo: E.prediccion, acerto: E.prediccion === "animales" });
    return responde(variable, v);
  };
}
function prepararKit() {
  C = crearCuaderno({ pieza: "clasifica", nombre: "Clasifica y discute", coleccion: L.datos.coleccion, aviso: avisoCuaderno });
  HALLAZGOS = L.datos.coleccion.map((c) => ({ id: c.id, f: compilar(c.cuando), ya: false }));
  TLA = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, cambio, alGuardar: guardarPagina });
  for (const p of L.guiame) { const base = p.texto; p.texto = () => textoPaso(p.id, typeof base === "function" ? base(estado()) : base); }
  L.guiame = TLA.conPasos(L.guiame);
  anotarPrediccion();
  const contados = L.errores.filter((e) => e.f && e.cuenta).map((e) => e.id);
  sesion = crearSesion("clasifica-sesion-v1", contados);
  ERRORES = vigilarErrores(L.errores, { sesion, alEntrar: alEntrarError });
  GUIAME = crearGuiame({
    pasos: L.guiame, sesion, arranque: L.arranqueGuia, aplicar: () => {},
    responder: (variable, v) => responder(variable, v),
    listo: "Clasificaste, armaste su árbol y viste que toda clasificación tiene límites.",
    alListo: () => { if (!tListo) { GUIAS_LISTAS++; tListo = setTimeout(() => { tListo = 0; if (GUIAME.G.paso >= L.guiame.length) abrirGuia(false); }, AVISO_MS); } },
    alCambiarPaso: (k) => {
      if (k === pasoAntes) return; pasoAntes = k;
      const id = L.guiame[k]?.id;
      if (/^(predice|compara)_/.test(id) || id === "limites") SENAL.hidden = true;
    },
  });
  const retos = L.retos.map((r) => retoDeDatos(r, {
    empezar: () => { if (GUIAME.G.activa) abrirGuia(false); },
    alEmpezar: (x) => { aviso("¡Reto! Agrupa a los doce, arma su árbol y compáralo."); empezarDe(x.datos.arranque); irA("grupos"); },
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
  $("portada").hidden = true; $("escena").hidden = false;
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
    for (const x of ["ficha-org", "v-tarjetas", "v-grupos", "v-arbol"]) ro.observe($(x));
    $("mesa").addEventListener("scroll", () => colocarSenal(), { passive: true });
    document.dispatchEvent(new Event("clasifica-listo"));
    TLA.misterio({ alInvestigar: () => abrirGuia(true) });      // por su cuenta: entra directo; la instrucción de abajo dice qué sigue
  }).catch((e) => { reportar(e, "datos"); });
}

// botones
$("empezar").addEventListener("click", iniciar);
$("vistas").addEventListener("elegida", (e) => { SON.suena("vista.cambia"); irA(e.target.dataset.vista); });
$("fo-cerrar").addEventListener("click", () => { cerrarFicha(); pintarRejilla(); cambio(); });
$("fo-observar").addEventListener("click", observar);
$("b-otro-grupo").addEventListener("click", () => { if (charolas.length < MAX_CHAROLAS) charolas.push(nuevaCharola(charolas.length + 1)); pintarGrupos(); cambio(); });
$("aparte").querySelector(".poner").addEventListener("click", () => poner(selCarta, "aparte"));
$("sueltas").addEventListener("click", (e) => { if (e.target === $("sueltas") || e.target.classList.contains("sueltas-vacia")) { if (selCarta && lugar[selCarta] !== "mesa") poner(selCarta, "mesa"); } });
$("b-unir").addEventListener("click", unir);
$("b-separar").addEventListener("click", separar);
$("arbol-pestanas").addEventListener("elegida", (e) => { verArbol = e.target.dataset.arbol; pintarArbol(); cambio(); });
$("b-principal").addEventListener("click", () => {
  if (E.vista === "tarjetas") irA("grupos");
  else if (E.vista === "grupos") irA("arbol");
  else comparar();
});
$("b-guardar").addEventListener("click", async () => { const b = $("b-guardar"); if (b.getAttribute("aria-busy")) return; b.setAttribute("aria-busy", "true"); $("aviso").hidden = true; try { await guardarPagina(); } finally { b.removeAttribute("aria-busy"); } });
$("b-cuaderno").addEventListener("click", () => C?.abrir());
$("b-guia").addEventListener("click", () => abrirGuia(!GUIAME?.G.activa));
$("pasos-cerrar").addEventListener("click", () => abrirGuia(false));
$("b-prueba").addEventListener("click", () => PRUEBA?.abrir(true));
$("prueba-cerrar").addEventListener("click", () => PRUEBA?.abrir(false));
$("b-resumen").addEventListener("click", () => abrirResumen(true));
$("resumen-ok").addEventListener("click", () => abrirResumen(false));
$("resumen-cerrar").addEventListener("click", () => abrirResumen(false));
$("resumen-nueva").addEventListener("click", () => { sesion.reiniciar(); abrirResumen(true); });
$("aviso-cerrar").addEventListener("click", limpiarAvisos);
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
