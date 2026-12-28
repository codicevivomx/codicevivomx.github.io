// «Las vacunas» (Biología 1.°, bio-9): bacteria y virus (tamaño, estructura, reproducción) y el intento de verlos con el
// microscopio (la foto real de la laminilla de yogur; el virus no aparece); la hipótesis; un brote en el patio de la
// escuela (modelo simplificado, brote.js) con la vacunación que se cambia y se predice antes de cada corrida; el
// contraste; y la balanza de riesgos y beneficios de la vacuna SRP con datos oficiales y su fuente.
// Actividad 2D con el kit (Guíame, Ponte a prueba, evidencia, sonidos, blindaje), como «Clasifica y discute».
// Datos: vacunas.json (copia de plantilla/datos-instrumentos/vacunas.json).
import { vibrar } from "../kit/sonido.js";
import { crearSonido } from "../kit/caquiztli.js";
const SON = crearSonido({ pieza: "vacunas" });
import { cargarDatos } from "../kit/datos.js";
import { crearGuiame, crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { compilar } from "../kit/condicion.js";
import { crearPrueba, retoDeDatos } from "../kit/prueba.js";
import { crearSesion, filasResumen, llenarResumen, vigilarErrores } from "../kit/evidencia.js";
import { campoRespuesta } from "../kit/respuesta.js";
import { visorMosaico } from "../kit/visor-mosaico.js";
import { instalarAvisos, reportar } from "../kit/aviso-error.js";
import { vigilarNegro, contexto2d } from "../kit/lienzo-seguro.js";
import { crearBrote, avanzar, cuenta, MODELO } from "./brote.js";
import { acento, conectarCarcasa, decir, sinBrinco } from "../sub-celula-vegetal/comun/carcasa.js";
instalarAvisos("vacunas");
conectarCarcasa({ alSonar: () => SON.suena("tarjeta.pone") });

const $ = (id) => document.getElementById(id);
const CAPTURA = new URLSearchParams(location.search).get("captura");
const datosPrevios = cargarDatos("vacunas.json");
const AVISO_MS = 5200, SEMILLA = 1, PASOS_CUADRO = 4, DETENIDO_PCT = 10, PULSO_MS = 1500;
// las tres predicciones: su texto y sus límites están una sola vez, en «tlamatini» de vacunas.json (en este orden)
const CLAVES_PRED = ["pocos", "mitad", "casi_todos"], PRED = {};
let LIMITES = [];
const predDe = (pct) => CLAVES_PRED[LIMITES.findIndex((f) => f({ ultimo_pct: pct }))];
let TLA = null, C = null, HALLAZGOS = [];                       // Tlamatini (misterio y predicción) y Amatl (el cuaderno)
let predTla = false;                                            // la predicción de esta corrida la hizo Tlamatini, y ella la compara: se suelta como lo preguntó, con nadie vacunado
let ultimoPatio = null;                                         // el patio al terminar el último brote, para el cuaderno

let L = null, AG = {}, TARJ = [], sesion = null, GUIAME = null, PRUEBA = null, ERRORES = null, VISOR = null;
let GUIAS_LISTAS = 0, tListo = 0, tAviso = 0, guiaActual = null, ultimoBlanco = null, posBlanco = { scroll: 0, top: 0, fondo: 0 };
const E = {};
let brote = null, corridas = [], puestas = {}, selTarjeta = null, hipotesis = null, agenteAbierto = null, micro = null, rafBrote = 0, tGota = 0;
const pulsos = {};

// ---------------------------------------------------------------- estado
function empezarDe(a) {
  cancelAnimationFrame(rafBrote); rafBrote = 0;
  Object.assign(E, Object.fromEntries(L.datos.variables.map((v) => [v.id, v.inicial])));
  if (a?.vista) E.vista = a.vista;
  predTla = false; ultimoPatio = null;
  corridas = []; puestas = {}; selTarjeta = null; barajarTarjetas(); hipotesis = null; agenteAbierto = null; micro = null;
  $("conclusion").value = ""; ponerBarra(0);
  nuevoBrote();
  ERRORES?.reiniciar();
  pintarAgentes(); pintarMicro(); pintarCorridas(); pintarBalanza();
  irA(E.vista);
}
const estado = () => ({ ...E });
// una variable que vale true un momento (el error entra una vez) y regresa sola
function pulso(v) { E[v] = true; clearTimeout(pulsos[v]); pulsos[v] = setTimeout(() => { E[v] = false; cambio(); }, PULSO_MS); cambio(); }

// ---------------------------------------------------------------- avisos y consecuencias
function aviso(t, ms = AVISO_MS, tipo = "") { sinBrinco(() => { $("aviso-texto").textContent = t; $("aviso").className = `aviso ${tipo}`; $("aviso").hidden = false; }); clearTimeout(tAviso); tAviso = setTimeout(limpiarAvisos, ms); cambio(); }
function limpiarAvisos() { sinBrinco(() => { $("aviso").hidden = true; }); cambio(); }
const DICE = { antibiotico_virus: "No cambia nada: el antibiótico no le hace daño a un virus.", baja_vacunacion: "Con menos vacunados, el brote alcanzó a los bebés.", tarjeta_lado: "Todavía no: léela otra vez." };
function alEntrarError(e) { if (e.id !== "virus_microscopio") aviso(DICE[e.id] || e.consecuencia, 6000, "otra");   // lo del virus ya lo dice la capa del microscopio y la nota al volver (un texto, no tres)
  SON.suena("error.avisa", { fuerza: 0.4 }); vibrar(30); pintarPatio(); }

// ---------------------------------------------------------------- 1 · agentes y microscopio
const minus = (t) => t.charAt(0).toLowerCase() + t.slice(1);
function pintarAgentes() {
  for (const id of ["bacteria", "virus"]) {
    const b = $(`f-${id}`);
    b.setAttribute("aria-expanded", String(agenteAbierto === id));
  }
  const f = $("ficha-agente"), a = AG[agenteAbierto];
  f.hidden = !a; f.replaceChildren();
  if (!a) return;
  const h = document.createElement("h3"); h.textContent = a.nombre; f.append(h);
  const dl = document.createElement("dl"), mas = document.createElement("details");
  mas.append(Object.assign(document.createElement("summary"), { textContent: "Saber más" }), Object.assign(document.createElement("p"), { textContent: `Por ejemplo: ${minus(a.ejemplo)}.` }));
  for (const [k, t] of [["tamano", "Tamaño"], ["estructura", "Cómo es"], ["reproduccion", "Cómo se reproduce"], ["se_trata", "Cómo se combate"]]) {
    const dt = document.createElement("dt"); dt.textContent = t; const dd = document.createElement("dd"); dd.textContent = a.corto[k]; dl.append(dt, dd);
    mas.append(Object.assign(document.createElement("p"), { textContent: a[k] }));
  }
  f.append(dl);
  if (!a.fuentes?.length) return;                                   // sin fuente, «Saber más» no se le muestra al alumno (regla 5)
  const p = document.createElement("p"); p.append("Fuentes: ");
  a.fuentes.forEach((q, i) => p.append(i ? "; " : "", Object.assign(document.createElement("a"), { href: q.url, textContent: q.texto, target: "_blank", rel: "noopener" })));
  p.append("."); mas.append(p); f.append(mas);
}
function abrirAgente(id) {
  agenteAbierto = agenteAbierto === id ? null : id;
  if (agenteAbierto) { E[`vio_${id}_ficha`] = true; sesion.anotar("agentes", { id }); }
  SON.suena("agente.abre"); vibrar(8); pintarAgentes(); cambio();
  if (agenteAbierto && !guiaActual) requestAnimationFrame(() => { const f = $("ficha-agente"), m = $("mesa"); m.scrollTop += f.getBoundingClientRect().top - m.getBoundingClientRect().top - 12; });
}
function pintarMicro() {
  $("micro-visor").hidden = micro !== "bacteria"; $("micro-zoom").hidden = micro !== "bacteria";
  $("electronico").hidden = !E.intento_virus;
  $("b-electronico").setAttribute("aria-expanded", String(!!E.vio_electronico && micro === "virus"));
  $("electronico-fotos").hidden = !(E.vio_electronico && micro === "virus");
  const nota = $("micro-nota");
  nota.hidden = !(E.vio_bacteria || E.intento_virus);
  nota.textContent = micro === "virus" && E.intento_virus ? "Hay células, pero ningún virus: es demasiado chico." : E.vio_bacteria ? "Las del yogur, en una foto real a 1000×." : "";
  $("b-ver-bacteria").setAttribute("aria-pressed", String(micro === "bacteria"));
  $("b-ver-virus").setAttribute("aria-pressed", String(micro === "virus"));
  const p = $("micro-pie"); p.replaceChildren();
  if (micro === "bacteria") {
    const m = L.datos.microscopio.bacteria, c = m.credito;
    p.append(`Bacterias del yogur, ${m.aumento}. Foto real: «${c.titulo}», ${c.autor} · `, Object.assign(document.createElement("a"), { href: c.licencia_url, textContent: c.licencia, target: "_blank", rel: "noopener" }), " · ", Object.assign(document.createElement("a"), { href: c.enlace, textContent: "Wikimedia", target: "_blank", rel: "noopener" }));
  } else if (micro === "virus") p.textContent = L.datos.microscopio.virus.limite;
}
// ---- el microscopio 3D real (el de «Microscopio», carril A) en una capa a pantalla completa. La laminilla se pide en la
// dirección (?m=) y el estado se lee de la página incrustada: primero su interfaz pública (pedida a A en C.md), y mientras
// no exista, la de sus pruebas (__demo.E: luz, revólver, platina y tornillo fino)
const MICRO = { que: null, reloj: 0, bien: 0, logrado: false };
const TOL_FOCO = [0.0009, 0.00018, 0.00004, 0.00002], AUMENTOS = [4, 10, 40, 100], MUESTRA_DE = { bacteria: "yogur", virus: "mejilla" };
function leerMicro() {
  try {
    const w = $("micro-marco").contentWindow, api = w.__microscopio?.estado?.();
    if (api) return api;
    const e = w.__demo?.E;
    if (!e) return null;
    const k = ((Math.round(e.rev) % 4) + 4) % 4;
    return { muestra: e.muestra, laminilla: !!e.laminilla, luz: !!e.luz, ocular: e.modo === "ocular", aumento: AUMENTOS[k], enfocado: Math.abs(e.platina + e.micro) <= TOL_FOCO[k] * 2.5 };
  } catch { return null; }
}
function pistaMicro(s) {
  const que = MICRO.que, quiere = MUESTRA_DE[que];
  if (!s) return "Cargando el microscopio…";
  if (MICRO.logrado) return que === "bacteria" ? "¡Ahí están! Las rayitas y bolitas son bacterias. Toca «Volver»." : "Células de la mejilla, pero ningún virus: no aparece. Toca «Volver».";
  if (!s.laminilla || s.muestra !== quiere) return `Pon la laminilla de ${que === "bacteria" ? "yogur" : "mejilla (la saliva)"}.`;
  if (!s.luz) return "Prende la lámpara.";
  if (s.aumento > 40) return "El de 100× pide aceite: regresa al de 40×.";
  if (!s.ocular) return "Mira por el ocular.";
  if (!s.enfocado) return "Enfoca con el tornillo chico hasta ver nítido.";
  if (s.aumento < 40) return que === "bacteria" ? "Aún no se distinguen: sube al objetivo de 40×." : "¿Ves algún virus? Sube al objetivo de 40×.";
  return que === "bacteria" ? "Busca rayitas y bolitas muy chiquitas…" : "Busca el virus entre las células…";
}
function vigilarMicro() {
  const s = leerMicro(), que = MICRO.que;
  if (s && !MICRO.logrado) {
    // a 400× en total (objetivo de 40×): con el de 10× el microscopio de A todavía no deja distinguir las bacterias
    const bien = s.laminilla && s.muestra === MUESTRA_DE[que] && s.luz && s.ocular && s.enfocado && s.aumento === 40;
    MICRO.bien = bien ? MICRO.bien + 1 : 0;
    if (MICRO.bien >= 4) {                               // 1.6 s mirando enfocado
      MICRO.logrado = true;
      if (que === "bacteria") { E.vio_bacteria = true; sesion.anotar("microscopio", { que: "bacteria" }); }
      else { E.intento_virus = true; sesion.anotar("microscopio", { que: "virus" }); pulso("busco_virus"); }
      SON.suena("micro.encuentra"); vibrar(12); cambio();
    }
  }
  $("micro-pista").textContent = pistaMicro(s);
  $("micro-capa").classList.toggle("logrado", MICRO.logrado);
}
function abrirMicro(que) {
  MICRO.que = que; MICRO.bien = 0; MICRO.logrado = false;
  const m = $("micro-marco"), dir = `../microscopio-demo/index.html?captura=incrustado&m=${MUESTRA_DE[que]}`;
  if (m.dataset.que !== que) { m.dataset.que = que; m.src = dir; }
  $("micro-capa").hidden = false; $("micro-capa").classList.remove("logrado");
  $("micro-pista").textContent = "Cargando el microscopio…";
  clearInterval(MICRO.reloj); MICRO.reloj = setInterval(vigilarMicro, 400);
  SON.suena("micro.abre"); vibrar(10); cambio();
}
function cerrarMicro() {
  clearInterval(MICRO.reloj); MICRO.reloj = 0;
  const que = MICRO.que, logrado = MICRO.logrado;
  $("micro-capa").hidden = true; MICRO.que = null;
  if (que === "bacteria" && logrado) fotoBacteria();
  else if (que === "virus" && logrado) { micro = "virus"; VISOR?.cerrar?.(); pintarMicro(); }
  else if (que) aviso(que === "bacteria" ? "Aún no viste las bacterias: enfoca con el objetivo de 40×." : "Aún no buscaste: enfoca con el objetivo de 40×.", 4200);
  cambio();
}
const verBacteria = () => abrirMicro("bacteria");
const buscarVirus = () => abrirMicro("virus");
// después de verlas vivas a 40×: la foto real a 1000× (inmersión), que el microscopio escolar no alcanza sin aceite
function fotoBacteria() {
  micro = "bacteria"; pintarMicro();
  VISOR ||= visorMosaico($("micro-lienzo"), { menos: $("micro-menos"), mas: $("micro-mas"), nivel: $("micro-nivel"), alCambiar: () => { vigiaFoto(); cambio(); } });
  VISOR.abrir(L.datos.microscopio.bacteria.mosaico);
  $("micro-lienzo").setAttribute("aria-label", "Foto real de bacterias del yogur a unos 1000 aumentos: bastoncitos oscuros; acerca con dos dedos o con + y −");
  cambio();
}
// después de fallar con el óptico: fotos reales de microscopio electrónico (blanco y negro, dominio público, con su crédito)
function verElectronico() {
  const caja = $("electronico-fotos");
  if (!caja.childElementCount) for (const f of L.datos.microscopio.electronico || []) {
    const fig = document.createElement("figure"); fig.className = "em";
    const img = Object.assign(document.createElement("img"), { src: f.archivo, alt: f.alt, loading: "lazy", decoding: "async" });
    const pie = document.createElement("figcaption");
    pie.append(Object.assign(document.createElement("b"), { textContent: f.titulo }), ` ${f.texto} `, Object.assign(document.createElement("a"), { href: f.url, textContent: `Foto: ${f.credito}`, target: "_blank", rel: "noopener" }), `${f.licencia ? ` (${f.licencia})` : ""}.`);
    fig.append(img, pie); caja.append(fig);
  }
  micro = "virus"; VISOR?.cerrar?.();
  if (!E.vio_electronico) { E.vio_electronico = true; sesion.anotar("microscopio", { que: "electronico" }); }
  SON.suena("electronico.ve"); vibrar(10); pintarMicro(); cambio();
}

// ---------------------------------------------------------------- 2 · el brote
function nuevoBrote() { COL = null; brote = crearBrote({ vacunados_pct: E.vacunados_pct, semilla: SEMILLA }); pintarPatio(); }
function ponerBarra(v) { $("vac").value = String(v); $("vac").style.setProperty("--v", String(v / 100)); }
function ponerVacunados(v) {
  if (E.corriendo) return;
  v = Math.max(0, Math.min(100, Math.round(v / 10) * 10));
  if (v === E.vacunados_pct) return;
  E.vacunados_pct = v; ponerBarra(v);
  SON.suena("vacunados.cambia"); nuevoBrote(); cambio();
}
function predecir(p) {
  if (E.corriendo) return;
  E.prediccion = p; SON.suena("prediccion.elige"); vibrar(8); cambio();
}
function soltar() {
  if (E.corriendo) return;
  if (E.prediccion === "ninguna") { aviso("Primero predice.", 2500); return; }
  nuevoBrote(); E.corriendo = true; tGota = 0;
  SON.suena("brote.suelta"); vibrar(12);
  let antes = cuenta(brote).enfermaron;
  const cuadro = () => {
    avanzar(brote, PASOS_CUADRO);
    const c = cuenta(brote);
    if (c.enfermaron > antes && performance.now() - tGota > 140) { SON.suena("contagio.cuenta", { fuerza: 0.75 }); tGota = performance.now(); }
    antes = c.enfermaron;
    pintarPatio();
    if (brote.termino) { rafBrote = 0; terminar(); return; }
    rafBrote = requestAnimationFrame(cuadro);
  };
  rafBrote = requestAnimationFrame(cuadro);
  cambio();
}
function terminar() {
  const c = cuenta(brote), pred = E.prediccion, real = predDe(c.pct), acerto = pred === real;
  corridas.push({ n: corridas.length + 1, vac: E.vacunados_pct, pct: c.pct, bebes: c.bebes_enfermos, pred, acerto });
  Object.assign(E, { corriendo: false, corridas: corridas.length, ultimo_pct: c.pct, ultimo_bebes: c.bebes_enfermos, ultima_vac: E.vacunados_pct,
    max_vac_corrida: Math.max(E.max_vac_corrida, E.vacunados_pct), detuvo: E.detuvo || c.pct <= DETENIDO_PCT,
    aciertos_prediccion: E.aciertos_prediccion + (acerto ? 1 : 0), prediccion: "ninguna" });
  sesion.anotar("corridas", { vac: E.vacunados_pct, pct: c.pct, bebes: c.bebes_enfermos, acerto });
  SON.suena("brote.termina"); vibrar(10);
  pintarCorridas(); pintarPatio(); ultimoPatio = copiaPatio();
  const apagado = c.pct <= DETENIDO_PCT, n = c.bebes_enfermos;
  const que = apagado ? `El brote se apagó${n ? `, pero ${n === 1 ? "se enfermó" : "se enfermaron"} ${n} de ${MODELO.bebes} bebés` : " y ningún bebé se enfermó"}`
    : `Se enfermó ${c.pct} %${n ? `, con ${n} de ${MODELO.bebes} bebés` : ", pero ningún bebé"}`;
  aviso(`${que}.${predTla ? "" : acerto ? " ¡Acertaste!" : ` Dijiste «${PRED[pred].toLowerCase()}».`}`, 4500);
  predTla = false;
  cambio();
}
function darAntibiotico() {
  sesion.anotar("antibiotico", { corriendo: E.corriendo });
  SON.suena("antibiotico.da"); pulso("antibiotico");                  // el brote sigue igual: no se toca el modelo
}
// el patio visto desde arriba: forma y color distintos para cada estado (no depende solo del color)
function tamPatio() {
  const c = $("patio"), r = c.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2.5);
  const w = Math.max(200, Math.round(r.width * dpr)), h = Math.round(w * MODELO.alto / MODELO.ancho);
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
}
let COL = null;
function colores() {
  const s = getComputedStyle(document.body), v = (n) => s.getPropertyValue(`--va-${n}`).trim();
  return { piso: v("piso"), cancha: v("cancha"), tinta: v("persona"), coral: v("enfermo"), halo: v("enfermo-halo"), anil: v("vacunado"), gris: v("curado"), bebe: v("bebe") };
}
function pintarPatio() {
  const c = $("patio"); if (!brote || c.getBoundingClientRect().width === 0) return;
  COL ||= colores();
  tamPatio();
  const g = contexto2d(c), W = c.width, H = c.height, k = W / MODELO.ancho, u = W / 360;
  g.fillStyle = COL.piso; g.fillRect(0, 0, W, H);
  g.strokeStyle = COL.cancha; g.lineWidth = 2.5 * u;           // la cancha del patio
  g.strokeRect(W * 0.08, H * 0.12, W * 0.84, H * 0.76); g.beginPath(); g.moveTo(W / 2, H * 0.12); g.lineTo(W / 2, H * 0.88); g.stroke();
  g.beginPath(); g.arc(W / 2, H / 2, H * 0.14, 0, Math.PI * 2); g.stroke();
  const { tinta, coral, anil, gris } = COL, r0 = 4.2 * u;
  for (const p of brote.gente) {
    const x = p.x * k, y = p.y * k;
    const enf = p.estado === "e", rec = p.estado === "r", prot = p.estado === "v";
    if (p.bebe) {                                                // bebé: cuadrito
      const s = r0 * 1.5;
      g.fillStyle = enf ? coral : rec ? gris : COL.bebe; g.strokeStyle = tinta; g.lineWidth = 1.4 * u;
      g.fillRect(x - s / 2, y - s / 2, s, s); g.strokeRect(x - s / 2, y - s / 2, s, s);
      if ((enf || rec) && !E.corriendo && E.corridas) { g.strokeStyle = coral; g.lineWidth = 2 * u; g.beginPath(); g.arc(x, y, s * 1.4, 0, Math.PI * 2); g.stroke(); }
      continue;
    }
    if (enf) {                                                   // enfermo: círculo lleno con halo
      g.fillStyle = COL.halo; g.beginPath(); g.arc(x, y, r0 * 2.1, 0, Math.PI * 2); g.fill();
      g.fillStyle = coral; g.beginPath(); g.arc(x, y, r0, 0, Math.PI * 2); g.fill();
    } else if (rec) {                                            // ya se curó: punto gris chico
      g.fillStyle = gris; g.beginPath(); g.arc(x, y, r0 * 0.7, 0, Math.PI * 2); g.fill();
    } else if (prot || (p.vacunado && p.estado === "s")) {       // vacunado: escudo (triángulo redondeado) añil
      g.fillStyle = anil; g.beginPath(); g.moveTo(x - r0, y - r0 * 0.8); g.lineTo(x + r0, y - r0 * 0.8); g.lineTo(x, y + r0 * 1.1); g.closePath(); g.fill();
    } else {                                                     // puede contagiarse: círculo hueco
      g.strokeStyle = tinta; g.lineWidth = 1.5 * u; g.beginPath(); g.arc(x, y, r0, 0, Math.PI * 2); g.stroke();
    }
  }
  const q = cuenta(brote);
  $("patio-cuenta").textContent = E.corriendo ? `Enfermos ahora: ${q.enfermos_ahora}`
    : E.corridas ? `Se enfermó ${E.ultimo_pct} % · bebés: ${E.ultimo_bebes} de ${MODELO.bebes}` : `${MODELO.personas} personas · un niño llega enfermo`;
  $("patio").setAttribute("aria-label", `El patio visto desde arriba con ${MODELO.personas} personas: ${q.vacunados} vacunadas, ${q.enfermos_ahora} enfermas ahora, ${q.enfermaron} se han enfermado`);
  vigiaPatio();
}
function pintarCorridas() {
  const tb = $("corridas").querySelector("tbody"); tb.replaceChildren();
  for (const r of corridas) {
    const tr = document.createElement("tr");
    for (const t of [`${r.vac} %`, `${r.pct} %`, `${r.bebes} de ${MODELO.bebes}`, `${PRED[r.pred]} ${r.acerto ? "✓" : "✗"}`]) { const td = document.createElement("td"); td.textContent = t; tr.append(td); }
    tb.append(tr);
  }
  $("corridas").hidden = !corridas.length;
}
// la pregunta del contraste fuera de Guíame (en el reto y al usar libre), cuando ya se detuvo un brote
function pintarPorQue() {
  const caja = $("por-que"), ver = E.detuvo && !E.contraste_ok && !GUIAME?.G.activa;
  caja.hidden = !ver;
  if (ver && !caja.firstChild) {
    const p = L.guiame.find((x) => x.id === "contrastar").pide;
    caja.append(Object.assign(document.createElement("p"), { className: "por-que-txt", textContent: "Los bebés no se enfermaron. ¿Por qué?" }), campoRespuesta(p, (v) => responder("contraste", v)));
  }
  if (!ver) caja.replaceChildren();
}

// ---------------------------------------------------------------- Amatl: las corridas con su predicción (la hipótesis y la conclusión no se guardan)
function copiaPatio() {
  const p = $("patio"); if (!p.getBoundingClientRect().width) return null;      // terminó con otra pestaña abierta
  const c = document.createElement("canvas"); c.width = p.width; c.height = p.height; contexto2d(c).drawImage(p, 0, 0);
  return c;
}
function guardarPagina(r = null) {
  const datos = [];
  if (r) datos.push(["Mi predicción", r.predijiste], ["Lo que pasó", r.paso ?? "no se alcanzó a ver"]);
  for (const x of corridas) datos.push([`Corrida ${x.n}: ${x.vac} % vacunados`, `se enfermó ${x.pct} % (${x.bebes} de ${MODELO.bebes} bebés); predije: ${PRED[x.pred].toLowerCase()}`]);
  datos.push(["Ojo", "modelo simplificado: no es una predicción real"]);
  return C.guardar({ tipo: "medicion", titulo: "Mis brotes en el patio", imagen: ultimoPatio, alt: `El patio al terminar el último brote: se enfermó ${E.ultimo_pct} %`, datos });
}
// el cuaderno avisa sin borrar lo que ya se está leyendo (el resultado del brote, una explicación): se agrega al final
function avisoCuaderno(t) {
  const antes = $("aviso").hidden ? "" : $("aviso-texto").textContent;
  aviso(antes.includes(t) ? antes : `${antes} ${t}`.trim(), antes ? AVISO_MS : 3500);      // si ya lo decía, vuelve a contar el tiempo
}
function hallar(s) { for (const h of HALLAZGOS) if (!h.ya && h.f(s)) { h.ya = true; C.hallazgo(h.id); } }

// ---------------------------------------------------------------- 3 · balanza de riesgos y beneficios
// una tarjeta a la vez, revueltas (en el archivo van juntas por lado); si se equivoca de lado, se queda para leerla otra vez
let fila = [];
function barajarTarjetas() { const n = TARJ.length; fila = TARJ.map((x, i) => TARJ[(i * 3) % n] || x).map((x) => x.id); if (new Set(fila).size !== n) fila = TARJ.map((x) => x.id); }
function pintarBalanza() {
  const t = $("tarjetas"), x = TARJ.find((q) => q.id === fila.find((id) => !puestas[id]));
  selTarjeta = x?.id || null;
  if (t.firstElementChild?.dataset.id !== (x?.id || "fin")) {
    const b = document.createElement("article"); b.className = "tarjeta"; b.dataset.id = x?.id || "fin";
    b.append(Object.assign(document.createElement("p"), { className: "tarjeta-txt", textContent: x ? x.texto : "Así quedó tu balanza." }));
    if (x) b.append(Object.assign(document.createElement("small"), { textContent: `Fuente: ${x.fuente}${x.verificar ? " (verificar)" : ""}` }));
    t.replaceChildren(b);
  }
  const n = { beneficio: 0, riesgo: 0 }; for (const l of Object.values(puestas)) n[l]++;
  for (const lado of ["beneficio", "riesgo"]) {
    const p = $(`p-${lado}`); p.querySelector(".platillo-n").textContent = String(n[lado]);
    p.classList.toggle("destino", !!selTarjeta); p.setAttribute("aria-label", `Platillo de ${lado === "beneficio" ? "beneficios" : "riesgos"}: ${n[lado]} tarjetas${selTarjeta ? ". Toca para poner aquí la tarjeta" : ""}`);
  }
  // se inclina hacia el lado con más tarjetas (como una balanza de verdad: baja el más cargado)
  const ang = Math.max(-12, Math.min(12, (n.riesgo - n.beneficio) * 2.5));
  $("bz-brazo").setAttribute("transform", `rotate(${ang} 160 28)`);
  const pu = $("puestas"); pu.replaceChildren();
  for (const lado of ["beneficio", "riesgo"]) {
    const ids = TARJ.filter((x) => puestas[x.id] === lado); if (!ids.length) continue;
    const col = document.createElement("div"); col.className = `puestas-col ${lado}`;
    col.append(Object.assign(document.createElement("h4"), { textContent: lado === "beneficio" ? "Beneficios" : "Riesgos" }));
    const ul = document.createElement("ul"); for (const x of ids) ul.append(Object.assign(document.createElement("li"), { textContent: x.texto })); col.append(ul);
    pu.append(col);
  }
  const todas = !x;
  $("conclusion-caja").hidden = $("b-concluir").hidden = !todas;
  $("b-concluir").disabled = $("conclusion").value.trim().length < 20 || E.concluyo;
}
function ponerEn(lado) {
  if (!selTarjeta) return;
  const x = TARJ.find((q) => q.id === selTarjeta);
  sesion.anotar("balanza", { id: x.id, ok: x.lado === lado });
  if (x.lado === lado) { puestas[x.id] = lado; E.tarjetas_bien = Object.keys(puestas).length; SON.suena("tarjeta.pone"); vibrar(10); }
  else { pulso("tarjeta_mal"); const b = document.querySelector(".tarjeta"); b.classList.remove("sacude"); requestAnimationFrame(() => b.classList.add("sacude")); }
  pintarBalanza(); cambio();
}
function concluir() {
  const n = $("conclusion").value.trim().length; if (n < 20) return;
  E.concluyo = true; sesion.anotar("conclusion", { caracteres: n });      // el texto no se guarda
  SON.suena("conclusion.anota"); aviso("Anotada. Compártela en clase.", 4000); pintarBalanza(); cambio();
}

// ---------------------------------------------------------------- vistas, pintado general y la flecha de Guíame
function irA(v) {
  E.vista = v;
  document.querySelectorAll("#vistas button").forEach((b) => { const si = b.dataset.vista === v; b.setAttribute("aria-selected", String(si)); b.tabIndex = si ? 0 : -1; });
  for (const x of ["agentes", "brote", "balanza"]) $(`v-${x}`).hidden = x !== v;
  $("mesa").scrollTop = 0;
  if (v === "brote") requestAnimationFrame(pintarPatio);
  pintarBalanza(); cambio();
}
function textoEstado() { return E.vista === "brote" ? (E.corridas ? `${E.corridas} ${E.corridas === 1 ? "brote" : "brotes"}` : "") : E.vista === "balanza" ? `${E.tarjetas_bien} de ${TARJ.length}` : ""; }
// UNA instrucción: sale del estado, así nunca se queda atrás. Con la guía abierta la dice ella
function queSigue() {
  if (E.vista === "agentes") {
    if (!E.vio_bacteria_ficha) return "Toca la bacteria.";
    if (!E.vio_virus_ficha) return "Ahora toca el virus. ¿En qué cambia?";
    if (!E.vio_bacteria) return "Busca bacterias en el yogur.";
    if (!E.intento_virus) return "Ahora busca un virus en la saliva.";
    return E.vio_electronico ? "Ya los conoces. Suelta un brote." : "Prueba con el electrónico.";
  }
  if (E.vista === "brote") {
    if (E.corriendo) return "Mira cómo se contagian.";
    if (E.prediccion !== "ninguna") return "Suéltalo y mira qué pasa.";
    if (!E.corridas) return "¿Cuántos se enfermarán?";
    if (E.detuvo) return E.contraste_ok ? "Lo detuviste. Ahora pesa los riesgos." : "Lo detuviste. ¿Por qué se salvaron los bebés?";
    return E.vacunados_pct > E.ultima_vac ? "¿Y ahora cuántos se enfermarán?" : "Sube los vacunados y suéltalo otra vez.";
  }
  if (selTarjeta) return "¿Es un beneficio o un riesgo?";
  return E.concluyo ? "Compártela en clase." : "Con todo esto, ¿qué concluyes?";
}
function principal() {
  const b = $("b-principal"), guia = !!GUIAME?.G.activa, v = E.vista;
  b.textContent = v === "agentes" ? "Ir al Brote" : v === "brote" ? "Ir a la Balanza" : "Ver mi resumen";
  $("b-guia").hidden = guia;
  $("b-antibiotico").hidden = !E.corridas && !E.corriendo;
  // el acento: solo lo que toca hacer ahora
  acento([b, $("b-soltar"), $("b-concluir")], v === "brote" && E.prediccion !== "ninguna" && !E.corriendo ? $("b-soltar") : guia ? null
    : v === "agentes" ? (E.vio_electronico ? b : null) : v === "brote" ? (E.detuvo && E.contraste_ok && !E.corriendo ? b : null) : E.concluyo ? b : selTarjeta ? null : $("b-concluir"));
}
function blanco(control) {
  const pest = (v) => document.querySelector(`#vistas button[data-vista="${v}"]`);
  const enBrote = () => (E.vista !== "brote" ? pest("brote") : null);
  const prediceOSuelta = () => (E.corriendo ? null : E.prediccion === "ninguna" ? document.querySelector("#predecir .boton") : $("b-soltar"));
  switch (control) {
    case "ficha_bacteria": return E.vista !== "agentes" ? pest("agentes") : $("f-bacteria");
    case "ficha_virus": return E.vista !== "agentes" ? pest("agentes") : $("f-virus");
    case "ver_bacteria": return E.vista !== "agentes" ? pest("agentes") : $("b-ver-bacteria");
    case "ver_virus": return E.vista !== "agentes" ? pest("agentes") : $("b-ver-virus");
    case "electronico": return E.vista !== "agentes" ? pest("agentes") : $("b-electronico");
    case "soltar": return enBrote() || prediceOSuelta();
    case "vacunar": {
      if (enBrote()) return enBrote();
      const meta = guiaActual?.id === "vacunar" ? 50 : E.max_vac_corrida + 10;
      return E.vacunados_pct < meta ? $("vac") : prediceOSuelta();
    }
    case "balanza": {
      if (E.vista !== "balanza") return pest("balanza");
      return document.querySelector(".platillos");           // los dos: la guía no da la respuesta
    }
    case "concluir": return E.vista !== "balanza" ? pest("balanza") : $("conclusion").value.trim().length < 20 ? $("conclusion") : $("b-concluir");
    default: return null;
  }
}
const SENAL = document.createElement("div");
SENAL.className = "kit-senal"; SENAL.hidden = true; SENAL.setAttribute("aria-hidden", "true");
// nunca mover la mesa bajo el dedo: un toque a destiempo caía en la barra de «Vacunados» (justo arriba de las predicciones)
let dedoAbajo = false, soltoEn = 0;
document.addEventListener("pointerdown", () => { dedoAbajo = true; }, true);
for (const t of ["pointerup", "pointercancel"]) document.addEventListener(t, () => { dedoAbajo = false; soltoEn = performance.now(); }, true);
/** en vertical el patio se queda fijo arriba y lo demás pasa por debajo: cuánto tapa de la mesa sobre ese control */
function tapaPatio(/** @type {Element} */ el) {
  const m = document.querySelector(".patio-marco"), c = document.querySelector(".brote-controles"); if (!m || !c?.contains(el) || !m.getClientRects().length) return 0;
  const a = m.getBoundingClientRect(), b = c.firstElementChild.getBoundingClientRect(); return a.right > b.left && a.left < b.right ? a.height + 4 : 0;
}
function colocarSenal() {
  const el = guiaActual && $("micro-capa").hidden ? blanco(guiaActual.control) : null;
  document.querySelectorAll(".guiado").forEach((x) => { if (x !== el) x.classList.remove("guiado"); });
  if (!el || !el.getClientRects().length) { SENAL.hidden = true; ultimoBlanco = null; return; }
  el.classList.add("guiado");
  const mesa = $("mesa"), rm = mesa.getBoundingClientRect(), techo = rm.top + tapaPatio(el);
  const r0 = el.getBoundingClientRect(), movio = el === ultimoBlanco && mesa.scrollTop === posBlanco.scroll && (Math.abs(r0.top - posBlanco.top) > 2 || Math.abs(rm.bottom - posBlanco.fondo) > 2);      // o creció el panel y lo tapó
  const dedo = dedoAbajo || performance.now() - soltoEn < 400;
  if (dedo && mesa.contains(el) && (el !== ultimoBlanco || movio)) { clearTimeout(colocarSenal.t); colocarSenal.t = setTimeout(colocarSenal, 150); return; }
  if (!dedo && mesa.contains(el) && (el !== ultimoBlanco || movio) && (r0.top < techo + 14 || r0.bottom > rm.bottom - 8)) mesa.scrollTop += Math.min(r0.top - techo - 24, Math.max(r0.bottom - rm.bottom + 24, r0.top - techo - 24 < 0 ? -1e4 : 0));
  ultimoBlanco = el;
  posBlanco = { scroll: mesa.scrollTop, top: el.getBoundingClientRect().top, fondo: rm.bottom };
  const r = el.getBoundingClientRect(), re = $("escena").getBoundingClientRect();
  SENAL.hidden = mesa.contains(el) && !(r.top > techo - 4 && r.top < rm.bottom - 12);
  SENAL.style.left = `${r.left + r.width / 2 - re.left}px`; SENAL.style.top = `${r.top - re.top + 2}px`;
}

// ---------------------------------------------------------------- Guíame, errores, reto y cada cambio
let pedido = 0;
function cambio() { pedido ||= requestAnimationFrame(evaluar); }
function evaluar() {
  pedido = 0;
  if (!L) return;
  const s = estado();
  ERRORES.revisar(s);
  sinBrinco(() => { GUIAME.evaluar(s); decir(GUIAME.G.activa ? "" : queSigue()); });
  hallar(s); $("b-guardar").hidden = !corridas.length || E.corriendo;
  const a = GUIAME.G.activa ? GUIAME.actual(s) : null;
  guiaActual = a ? { control: typeof a.control === "function" ? a.control(s) : a.control, id: a.paso.id } : null;
  if (PRUEBA?.reto.activo) PRUEBA.revisar(s);
  $("estado").textContent = textoEstado();
  $("vac").disabled = E.corriendo || predTla; $("vac-txt").textContent = `${E.vacunados_pct} %`;
  $("vac").setAttribute("aria-valuetext", `${E.vacunados_pct} por ciento vacunados`);
  document.querySelectorAll("#predecir .boton").forEach((b) => { b.setAttribute("aria-pressed", String(E.prediccion === b.dataset.pred)); b.disabled = E.corriendo || predTla; });
  $("b-soltar").disabled = E.corriendo || E.prediccion === "ninguna";
  pintarPorQue();
  principal();
  colocarSenal();
}
function responder(variable, v) {
  if (variable === "hipotesis") {
    hipotesis = String(v); E.hipotesis_lista = true;
    sesion.anotar("hipotesis", { eligio: L.datos.hipotesis.indexOf(hipotesis) });      // cuál, sin texto libre
    cambio(); return true;
  }
  if (variable === "contraste") {
    const ops = L.guiame.find((p) => p.id === "contrastar").pide.opciones;
    sesion.anotar("contraste", { ok: v === ops[0] });
    if (v !== ops[0]) { SON.suena("respuesta.mal", { fuerza: 0.3 }); return "Todavía no: son los más frágiles. ¿Quién los rodeaba?"; }
    E.contraste_ok = true; SON.suena("respuesta.bien");
    aviso("Con unos 95 de cada 100 vacunados (OMS), el sarampión no encuentra a quién pasar.", 6000);
    cambio(); return true;
  }
  return true;
}
function abrirGuia(v = true) {
  clearTimeout(tListo); tListo = 0;
  limpiarAvisos();
  if (v) empezarDe(L.arranqueGuia); else predTla = false;
  GUIAME.reiniciar(v);
  $("pasos").hidden = !v;
  if (v) irA("agentes");
  cambio();
}
function abrirResumen(v = true) {
  $("resumen").hidden = !v;
  if (!v) return;
  const d = sesion.datos();
  const filas = filasResumen(d, L.resumenErrores.filter(([id]) => L.errores.some((e) => e.id === id && e.f)), L.preguntas.length);
  const co = d.corridas || [], ba = d.balanza || [];
  filas.push(["Brotes soltados", String(co.length)]);
  filas.push(["Predicciones acertadas", co.length ? `${co.filter((x) => x.acerto).length} de ${co.length}` : "—"]);
  const det = co.findIndex((x) => x.pct <= DETENIDO_PCT);
  filas.push(["Corridas hasta detener el brote", det >= 0 ? `${det + 1} (con ${co[det].vac} % vacunados)` : "—"]);
  filas.push(["Tarjetas de la balanza: bien / intentos", ba.length ? `${ba.filter((x) => x.ok).length} / ${ba.length}` : "—"]);
  llenarResumen($("resumen-lista"), filas);
  $("resumen-ok").focus();
}
// blindaje: la foto del microscopio y el patio no pueden quedar en negro
const vigiaFoto = vigilarNegro({ nombre: "la foto del microscopio", lienzo: () => $("micro-lienzo"),
  debeVerse: () => !$("v-agentes").hidden && micro === "bacteria" && $("micro-lienzo").dataset.listo === "1" && $("micro-lienzo").getBoundingClientRect().width > 0,
  detalle: () => `lado ${$("micro-lienzo").width}×${$("micro-lienzo").height}` });
const vigiaPatio = vigilarNegro({ nombre: "el patio del brote", lienzo: () => $("patio"),
  debeVerse: () => !$("v-brote").hidden && $("patio").getBoundingClientRect().width > 0,
  detalle: () => `lado ${$("patio").width}×${$("patio").height}`, alFallar: () => pintarPatio() });

// Guíame (estándar §3, 10 dic): un paso, una acción. El texto pide solo lo que sigue, lo mismo que señala la flecha
// (blanco): primero la pestaña si no está abierta; luego predecir, soltar, la tarjeta o el platillo, según vaya el alumno
const PESTANA = { bacteria: "agentes", virus: "agentes", ver_bacteria: "agentes", ver_virus: "agentes", electronico: "agentes", soltar: "brote", vacunar: "brote", detener: "brote", balanza: "balanza", concluir: "balanza" };
const NOMBRE_PESTANA = { agentes: "¿Quién?", brote: "Brote", balanza: "Balanza" };
function textoPaso(id, base) {
  const v = PESTANA[id];
  if (v && E.vista !== v) return `Toca la pestaña «${NOMBRE_PESTANA[v]}».`;
  const predOSoltar = () => (E.corriendo ? "Mira cómo se contagian." : E.prediccion === "ninguna" ? "¿Cuántos se enfermarán? Toca tu predicción." : "Toca «Soltar el brote».");
  if (id === "soltar") return predOSoltar();
  if (id === "vacunar") return E.vacunados_pct < 50 ? "Sube «Vacunados» a 50 % o más." : predOSoltar();
  if (id === "detener") return E.vacunados_pct < E.max_vac_corrida + 10 ? "Todavía hay brote. Sube «Vacunados» otro poco." : predOSoltar();
  if (id === "balanza") return "¿Es un beneficio o un riesgo?";
  if (id === "concluir") return $("conclusion").value.trim().length < 20 ? "Escribe tu conclusión." : "Toca «Anotar mi conclusión».";
  return base;
}
// la primera predicción la pregunta y la compara Tlamatini; la página la usa para soltar el brote y para su tabla
function usarPrediccion() {
  const p = L.guiame.find((x) => x.id === "predice_nadie"), responde = p.responder;
  p.responder = (variable, v) => {
    ponerVacunados(0); predecir(CLAVES_PRED.find((k) => PRED[k] === v)); predTla = true;
    return responde(variable, v);
  };
}
function prepararKit() {
  const ops = L.datos.tlamatini.predicciones[0].opciones;
  LIMITES = ops.map((o) => compilar(o.si)); ops.forEach((o, i) => { PRED[CLAVES_PRED[i]] = o.texto; });
  C = crearCuaderno({ pieza: "vacunas", nombre: "Las vacunas", coleccion: L.datos.coleccion, aviso: avisoCuaderno });
  HALLAZGOS = L.datos.coleccion.map((c) => ({ id: c.id, f: compilar(c.cuando), ya: false }));
  TLA = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, cambio, alGuardar: guardarPagina });
  const contados = L.errores.filter((e) => e.f && e.cuenta).map((e) => e.id);
  sesion = crearSesion("vacunas-sesion-v1", contados);
  ERRORES = vigilarErrores(L.errores, { sesion, alEntrar: alEntrarError });
  for (const p of L.guiame) { const base = p.texto; p.texto = () => textoPaso(p.id, typeof base === "function" ? base(estado()) : base); }
  L.guiame = TLA.conPasos(L.guiame);
  usarPrediccion();
  GUIAME = crearGuiame({
    pasos: L.guiame, sesion, arranque: L.arranqueGuia, aplicar: () => {},
    responder: (variable, v) => responder(variable, v),
    listo: "Detuviste un brote y pesaste riesgos y beneficios con datos oficiales.",
    alListo: () => { if (!tListo) { GUIAS_LISTAS++; tListo = setTimeout(() => { tListo = 0; if (GUIAME.G.paso >= L.guiame.length) abrirGuia(false); }, AVISO_MS); } },
    alCambiarPaso: (k) => { const id = L.guiame[k]?.id; if (/^(predice|compara)_/.test(id) || id === "hipotesis" || id === "contrastar") SENAL.hidden = true; },
  });
  const retos = L.retos.map((r) => retoDeDatos(r, {
    empezar: () => { if (GUIAME.G.activa) abrirGuia(false); },
    alEmpezar: (x) => { aviso("¡Reto! Detén el brote en 4 intentos o menos."); empezarDe(x.datos.arranque); irA("brote"); },
    bien: (ms) => `Lo encontraste en ${E.corridas} corridas (${Math.round(ms / 1000)} s): con ${E.ultima_vac} % vacunados el brote se apagó.`,
    fueraDeTiempo: "Se acabó el tiempo. Sube la vacunación de a mucho y luego afina: así necesitas menos corridas.",
  }));
  PRUEBA = crearPrueba({
    preguntas: L.preguntas, retos, sesion, abrirResumen, vibrar, barajar: true, aplicar: (a) => empezarDe(a),
    perfecto: "¡Perfecto! Ahora demuéstralo en el reto.", repaso: "Repasa la bacteria y el virus o vuelve a soltar el brote.",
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
    L = datos; window.__vacunas.L = L;
    AG = Object.fromEntries(L.datos.agentes.map((a) => [a.id, a])); TARJ = L.datos.tarjetas_balanza;
    $("fuentes").textContent = `Fuentes: ${L.datos.fuentes.agentes.join(" · ")}.`;
    prepararKit();
    empezarDe(null);
    new ResizeObserver(() => { pintarPatio(); cambio(); }).observe($("escena"));
    const ro = new ResizeObserver(() => cambio());
    for (const x of ["v-agentes", "v-brote", "v-balanza"]) ro.observe($(x));
    $("mesa").addEventListener("scroll", () => colocarSenal(), { passive: true });
    new ResizeObserver(() => colocarSenal()).observe($("mesa"));
    document.dispatchEvent(new Event("vacunas-listo"));
    TLA.misterio({ alInvestigar: () => abrirGuia(true) });      // por su cuenta: entra directo; la instrucción de abajo dice qué sigue
  }).catch((e) => { reportar(e, "datos"); });
}

// botones
$("empezar").addEventListener("click", iniciar);
$("vistas").addEventListener("elegida", (e) => { SON.suena("vista.cambia"); irA(e.target.dataset.vista); });
$("f-bacteria").addEventListener("click", () => abrirAgente("bacteria"));
$("f-virus").addEventListener("click", () => abrirAgente("virus"));
$("b-ver-bacteria").addEventListener("click", verBacteria);
$("b-ver-virus").addEventListener("click", buscarVirus);
$("micro-volver").addEventListener("click", cerrarMicro);
$("b-electronico").addEventListener("click", verElectronico);
$("vac").addEventListener("input", () => ponerVacunados(+$("vac").value));
document.querySelectorAll("#predecir .boton").forEach((b) => b.addEventListener("click", () => predecir(b.dataset.pred)));
$("b-soltar").addEventListener("click", soltar);
$("b-antibiotico").addEventListener("click", darAntibiotico);
$("p-beneficio").addEventListener("click", () => ponerEn("beneficio"));
$("p-riesgo").addEventListener("click", () => ponerEn("riesgo"));
$("conclusion").addEventListener("input", () => { $("b-concluir").disabled = $("conclusion").value.trim().length < 20 || E.concluyo; cambio(); });
$("b-concluir").addEventListener("click", concluir);
$("b-principal").addEventListener("click", () => { if (E.vista === "agentes") irA("brote"); else if (E.vista === "brote") irA("balanza"); else abrirResumen(true); });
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
if (CAPTURA) document.documentElement.classList.add("captura");

// solo para capturas y pruebas automáticas
window.__vacunas = {
  E, estado, empezarDe, irA, abrirGuia, abrirResumen, responder, aviso, ponerVacunados, predecir, soltar,
  corridas: () => corridas.map((x) => ({ ...x })), puestas: () => ({ ...puestas }), corriendo: () => E.corriendo,
  guia: () => ({ activa: GUIAME?.G.activa, paso: GUIAME?.G.paso, de: L?.guiame.length, id: L?.guiame[GUIAME?.G.paso]?.id || null, control: guiaActual?.control || null }),
  blanco: () => { const el = guiaActual ? blanco(guiaActual.control) : null; if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, id: el.id || el.dataset.id || el.dataset.pred || el.className, tipo: el.dataset.vista ? "pestana" : el.classList.contains("platillos") ? "platillos" : "" }; },
  ladoDe: (id) => TARJ.find((x) => x.id === id)?.lado,
  prueba: () => PRUEBA, reto: () => PRUEBA?.actual()?.id, sesion: () => JSON.parse(JSON.stringify(sesion.datos())), guiasListas: () => GUIAS_LISTAS,
  visor: () => VISOR?.estado?.() || null, listo: () => !!L,
  micro: () => ({ que: MICRO.que, logrado: MICRO.logrado, abierto: !$("micro-capa").hidden, estado: leerMicro(), pista: $("micro-pista").textContent }),
  campoDebe: (i) => (i === 1 ? vigiaPatio.debe() : vigiaFoto.debe()),
  tlamatini: () => ({ sinEntender: TLA.sinEntender, faltan: TLA.faltan }), paginas: () => C.paginas(),
  sonda3d: () => null,
};
