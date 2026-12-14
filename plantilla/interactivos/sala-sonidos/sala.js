// Sala de sonidos (13 dic, taller): por cada objeto de las piezas, Gato oye sus candidatos CC0 y elige uno.
// Los candidatos (candidatos.json + candidatos/*.mp3) se oyen con el mismo motor de las piezas (kit/sonido.js): las
// tomas, la variación de tono y volumen y el roce según la velocidad del dedo son los de verdad. La elección se
// guarda en este aparato (localStorage «codice-sonidos-elegidos», que kit/sonido.js lee: las piezas la usan al
// momento) y se descarga como elecciones.json para dejarla en kit/sonidos/ (ahí la usan todos).
import { alternarSonido, sonidoActivo, probarSonido, roce } from "../kit/sonido.js";

const CLAVE = "codice-sonidos-elegidos", $ = (id) => document.getElementById(id);
const leer = () => { try { return JSON.parse(localStorage.getItem(CLAVE) || "{}") || {}; } catch { return {}; } };
let elegidos = leer(), DATOS = null, publicadas = {};
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(elegidos)); } catch { /* sin almacenamiento: queda en memoria */ } pintarAvance(); };
const el = (t, clase, texto) => { const e = document.createElement(t); if (clase) e.className = clase; if (texto !== undefined) e.textContent = texto; return e; };
const idDe = (clave) => "o-" + clave.replace(/[^a-z0-9]+/gi, "-");
// lo que vale hoy para un objeto: lo elegido aquí, o lo ya publicado en kit/sonidos/elecciones.json, o el actual
const vigente = (clave) => elegidos[clave] ?? publicadas[clave] ?? DATOS.objetos[clave].actual ?? null;

function prender() {
  if (!sonidoActivo()) alternarSonido();
  const b = $("b-sonido"); b.setAttribute("aria-pressed", String(sonidoActivo())); b.textContent = sonidoActivo() ? "Sonido prendido" : "Prender sonido";
  return sonidoActivo();
}
$("b-sonido").addEventListener("click", () => { alternarSonido(); const b = $("b-sonido"); b.setAttribute("aria-pressed", String(sonidoActivo())); b.textContent = sonidoActivo() ? "Sonido prendido" : "Prender sonido"; });

function pintarAvance() {
  if (!DATOS) return;
  const claves = Object.keys(DATOS.objetos), n = claves.filter((k) => elegidos[k]).length;
  $("avance").textContent = `${n} de ${claves.length} objetos elegidos por ti`;
  for (const k of claves) {
    const caja = document.getElementById(idDe(k)); if (!caja) continue;
    caja.classList.toggle("elegido", !!elegidos[k]);
    caja.querySelectorAll(".elegir").forEach((b) => { const si = b.dataset.archivo === vigente(k); b.setAttribute("aria-pressed", String(si)); b.textContent = si ? (elegidos[k] ? "Elegido" : "Actual") : "Elegir"; });
  }
  document.querySelectorAll("#piezas a").forEach((a) => {
    const ks = claves.filter((k) => DATOS.objetos[k].pieza === a.dataset.pieza);
    a.querySelector(".n").textContent = `${ks.filter((k) => elegidos[k]).length}/${ks.length}`;
  });
}

function tarjeta(clave, o) {
  const caja = el("section", "objeto"); caja.id = idDe(clave);
  const h = el("h3", "", o.nombre); h.append(el("span", "gesto", o.gesto === "continuo" ? "girar o deslizar" : "golpe"));
  caja.append(h, el("p", "que", o.descripcion || ""));
  o.candidatos.forEach((c, i) => {
    const fila = el("div", "cand"), letra = String.fromCharCode(65 + i);
    const oir = el("button", "oir", letra); oir.type = "button"; oir.setAttribute("aria-label", `Oír el candidato ${letra} de ${o.nombre}`);
    const datos = el("div", "datos"); datos.append(el("b", "", (c.actual ? "Actual · " : "") + (c.nota || c.titulo)));
    const a = el("a", "", `«${c.titulo}», ${c.autor}`); a.href = c.fuente; a.target = "_blank"; a.rel = "noopener"; datos.append(a, ` · CC0${c.tomas > 1 ? ` · ${c.tomas} tomas` : ""}`);
    const elegir = el("button", "elegir", "Elegir"); elegir.type = "button"; elegir.dataset.archivo = c.archivo; elegir.setAttribute("aria-label", `Elegir el candidato ${letra} para ${o.nombre}`);
    elegir.addEventListener("click", () => { if (elegidos[clave] === c.archivo) delete elegidos[clave]; else elegidos[clave] = c.archivo; guardar(); });
    fila.append(oir, datos, elegir);
    if (o.gesto === "continuo") {
      // barra de prueba: el roce sigue la velocidad del dedo (px por segundo; 900 px/s ya es «rápido»)
      const pista = el("div", "pista", "Arrastra aquí el dedo de lado a lado"); pista.setAttribute("role", "slider"); pista.setAttribute("aria-label", `Probar el candidato ${letra} arrastrando`);
      let ant = null;
      const mover = (ev) => {
        if (!ant) return;
        const dt = Math.max(8, ev.timeStamp - ant.t) / 1000, v = Math.abs(ev.clientX - ant.x) / dt / 900;
        ant = { x: ev.clientX, t: ev.timeStamp };
        if (v > 0.01) probarSonido(c.archivo, { continuo: true, velocidad: v, gan: o.gan || 0.6 });
      };
      pista.addEventListener("pointerdown", (ev) => { if (!prender()) return; ant = { x: ev.clientX, t: ev.timeStamp }; pista.classList.add("suena"); try { pista.setPointerCapture(ev.pointerId); } catch { /* prueba */ } probarSonido(c.archivo, { continuo: true, velocidad: 0.05, gan: o.gan || 0.6 }); });
      pista.addEventListener("pointermove", mover);
      for (const t of ["pointerup", "pointercancel"]) pista.addEventListener(t, () => { ant = null; pista.classList.remove("suena"); });
      // el botón de la letra: una pasada sola (lento → rápido → lento), para oírlo sin arrastrar
      oir.addEventListener("click", () => {
        if (!prender()) return;
        oir.classList.add("suena");
        const t0 = performance.now(), paso = () => { const k = (performance.now() - t0) / 1400; if (k >= 1) { oir.classList.remove("suena"); return; } probarSonido(c.archivo, { continuo: true, velocidad: 0.15 + 0.85 * Math.sin(k * Math.PI), gan: o.gan || 0.6 }); setTimeout(paso, 40); };
        paso();
      });
      fila.append(pista);
    } else oir.addEventListener("click", () => { if (prender()) probarSonido(c.archivo, { gan: o.gan || 0.7, varia: o.varia ?? 0.06 }).then((ok) => { if (!ok) $("aviso").textContent = `No se pudo cargar ${c.archivo}.mp3`; }); });
    caja.append(fila);
  });
  return caja;
}

function armar() {
  const porPieza = {};
  for (const [k, o] of Object.entries(DATOS.objetos)) (porPieza[o.pieza] ||= []).push([k, o]);
  const lista = $("lista"), nav = $("piezas");
  for (const [pieza, objs] of Object.entries(porPieza)) {
    const id = "p-" + pieza.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const a = el("a", "", pieza); a.href = "#" + id; a.dataset.pieza = pieza; a.append(el("span", "n", "")); nav.append(a);
    const h = el("h2", "", pieza); h.id = id; lista.append(h);
    const nota = DATOS.piezas?.[pieza]?.nota; if (nota) lista.append(el("p", "nota-pieza", nota));
    for (const [k, o] of objs) lista.append(tarjeta(k, o));
  }
  pintarAvance();
}

const salida = () => JSON.stringify({ nota: "Elecciones de la sala de sonidos (sala-sonidos/): por objeto, el archivo elegido (ruta desde plantilla/interactivos/, sin .mp3). Lo lee kit/sonido.js.", fecha: new Date().toISOString().slice(0, 10), elecciones: { ...publicadas, ...elegidos } }, null, 2) + "\n";
$("b-descargar").addEventListener("click", () => {
  const a = el("a"); a.href = URL.createObjectURL(new Blob([salida()], { type: "application/json" })); a.download = "elecciones.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  $("aviso").textContent = "Descargado: elecciones.json";
});
$("b-copiar").addEventListener("click", async () => { try { await navigator.clipboard.writeText(salida()); $("aviso").textContent = "Copiado."; } catch { $("aviso").textContent = "No se pudo copiar: usa «Descargar»."; } });
$("b-borrar").addEventListener("click", () => { if (!Object.keys(elegidos).length || confirm("¿Borrar todas tus elecciones de este aparato?")) { elegidos = {}; guardar(); $("aviso").textContent = "Elecciones borradas."; } });

Promise.all([
  fetch("candidatos.json").then((r) => { if (!r.ok) throw new Error(`candidatos.json: HTTP ${r.status}`); return r.json(); }),
  fetch("../kit/sonidos/elecciones.json").then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
]).then(([d, e]) => { DATOS = d; publicadas = e.elecciones || {}; armar(); window.__sala = { DATOS, elegidos: () => elegidos, vigente }; })
  .catch((err) => { $("avance").textContent = `No se pudieron cargar los candidatos (${err.message}).`; });
