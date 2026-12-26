// Fichas para maestros de los instrumentos listos: una clase de 25 min antes de la práctica real.
// Textos: clase.json (mismo formato que borradores.json, más laboratorio, preguntas, evidencia y revisar).
// Contenido del programa y aprendizaje esperado: ../curriculo.json, texto oficial. Se muestran los contenidos que
// tienen a la pieza en «piezas» (primero el principal); como aprendizaje esperado, los procesos de desarrollo de
// aprendizaje que la pieza atiende en su contenido principal (los de apoyo solo se nombran, para que quepa en una hoja).
// Sin ?pieza muestra la lista; con ?pieza=<id>, la ficha. Rutas del catálogo: desde la raíz del repo.
// «alFusionar» (clase.json): fichas de piezas que C aún no entrega; salen solas cuando el catálogo las marca «listo».
// Antes se revisan con ?pieza=<id>&previa: con la marca «lista al fusionar» y sin enlaces a la pieza.
import { objetivos } from "./objetivos.js";
const RAIZ = "../../../";
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const PENDIENTE = '<span class="por-definir">[por definir]</span>';
const o = (t) => (String(t ?? "").trim() ? esc(t) : PENDIENTE);
const lista = (l) => (Array.isArray(l) && l.length ? l.map((t) => `<li>${o(t)}</li>`).join("") : `<li>${PENDIENTE}</li>`);
const enLista = (a) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " y " + a.at(-1));
const sinPunto = (t) => t.replace(/\.$/, "");

try {
  const [cur, cat, cla] = await Promise.all(["../curriculo.json", "../catalogo.json", "clase.json"].map(async (u) => (await fetch(u)).json()));
  const m = cat.marca || "";
  document.querySelectorAll("[data-marca]").forEach((e) => { e.textContent = m; });
  $(".marca").setAttribute("aria-label", `${m}, Biblioteca`);
  const f = cur.fuente || cat.fuente || {};
  const cita = f.documento ? `${esc(f.autor)}, <cite>${esc(f.documento)}</cite>, ${esc(f.edicion.toLowerCase())}` : "";
  $("#fuente").innerHTML = cita ? `Contenidos tomados de: ${cita}. <a href="${esc(f.url)}" rel="noopener">Documento oficial (PDF)</a>.` : "";
  const contenidos = (id) => cur.materias.flatMap((mat) => mat.contenidos.filter((c) => c.piezas.some((r) => r.id === id)).map((c) => {
    const r = c.piezas.find((x) => x.id === id);
    return { ...c, materia: mat.nombre, grado: mat.grado, cuales: r.procesos, principal: r.tipo === "principal" };
  })).sort((a, b) => b.principal - a.principal);
  const fichas = { ...cla.fichas, ...(cla.alFusionar || {}) };
  const listos = cat.piezas.filter((p) => p.estado === "listo" && fichas[p.id]);
  const q = new URLSearchParams(location.search), id = q.get("pieza");
  const previa = !listos.some((x) => x.id === id) && q.has("previa") && cla.alFusionar?.[id] ? cat.piezas.find((x) => x.id === id) : null;

  if (!id) {   // índice
    document.title = `Fichas para maestros · clase de 25 min${m ? " · " + m : ""}`;
    $("#f-titulo").textContent = "Una clase de 25 minutos con cada pieza";
    $("#f-meta").hidden = true;
    $("#f-lista").innerHTML = listos.map((p) => `<li><a href="clase.html?pieza=${encodeURIComponent(p.id)}">${esc(p.titulo)} <span>${esc(p.materia)} · ${p.grado}.° de secundaria</span></a></li>`).join("");
    $("#c-lista").hidden = false;
  } else {
    const p = listos.find((x) => x.id === id) || previa;
    if (!p) throw new Error("pieza desconocida");
    if (previa) { document.documentElement.dataset.previa = ""; $("#f-aviso").insertAdjacentHTML("afterbegin", '<b class="clase-fusionar">Lista al fusionar.</b> La pieza todavía no está publicada: esta ficha sale sola cuando lo esté. '); }
    const d = fichas[p.id], cs = contenidos(p.id), prin = cs.filter((c) => c.principal), apoyo = cs.filter((c) => !c.principal);
    document.title = `${p.titulo} · Ficha para maestros, clase de 25 min (borrador)${m ? " · " + m : ""}`;
    $("#f-titulo").textContent = p.titulo;
    $("#f-meta").innerHTML = [["Materia", esc(p.materia)], ["Grado", `${p.grado}.° de secundaria`], ["Duración", o(d.duracion)]]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    if (p.miniatura) { $("#f-imagen").src = RAIZ + p.miniatura; $("#f-imagen").hidden = false; }

    $("#f-sep").innerHTML = prin.map((c) => `<li><span class="borr-contenido">«${esc(sinPunto(c.contenido))}» <span class="sep-pagina">(p. ${c.pagina})</span></span>` +
      // la materia y el grado ya están arriba: solo se repiten si son otros
      (c.materia === p.materia && c.grado === p.grado ? "" : `<span class="borr-donde">${esc(c.materia)}, ${c.grado}.° de secundaria</span>`) + "</li>").join("") +
      (apoyo.length ? `<li><span class="borr-donde">También apoya: ${apoyo.map((c) => `«${esc(sinPunto(c.contenido))}» (${esc(c.materia)}, ${c.grado}.°, p. ${c.pagina})`).join("; ")}.</span></li>` : "");

    const pdas = prin.flatMap((c) => c.cuales.map((n) => c.procesos[n - 1]).filter(Boolean));
    $("#f-pda").innerHTML = pdas.length ? pdas.map((x) => `<li>«${esc(sinPunto(x.texto))}» <span class="sep-pagina">(p. ${x.pagina})</span></li>`).join("")
      : `<li class="clase-sin-pda">Ningún proceso de desarrollo de aprendizaje de este contenido lo nombra de forma directa. <span class="borr-marca">revisar con maestro</span></li>`;
    $("#f-fuente").innerHTML = (cita ? `Texto oficial, sin cambios (procesos de desarrollo de aprendizaje): ${cita}. ` : "") + "Qué contenido y qué procesos atiende es propuesta nuestra; la SEP no lo dice.";

    $("#f-usos").innerHTML = (d.usos?.length ? d.usos : [{ modo: "", texto: "" }]).map((u) => `<li><h3>${o(u.modo)}</h3><p>${o(u.texto)}</p></li>`).join("");
    $("#f-actividad").innerHTML = lista(d.actividad);
    $("#f-lema").textContent = cla.lema || "";
    $("#f-lab").innerHTML = lista(d.laboratorio);
    $("#f-preguntas").innerHTML = lista(d.preguntas);
    $("#f-evidencia").innerHTML = lista(d.evidencia);
    $("#f-logros").innerHTML = objetivos(d.logros);
    $("#f-usb").hidden = p.id !== "microscopio";   // el único que funciona sin internet
    $("#f-revisar").innerHTML = lista(d.revisar);

    const abrir = $("#f-abrir"), nombre = p.titulo.replace(/^El /, "el ").replace(/^La /, "la ");
    if (p.ruta && !previa) {
      abrir.href = RAIZ + p.ruta; abrir.textContent = `Abrir ${nombre}`;
      // un enlace por nivel (clase.json «niveles»): el nivel se elige por enlace, no en la vista
      const niv = Object.entries(d.niveles || {}), NIVEL = { secundaria: "Secundaria", prepa: "Prepa", examen: "Examen" };
      const enlace = (n) => abrir.href + (n === "secundaria" ? "" : "?nivel=" + n);
      $("#f-niveles").innerHTML = niv.length
        ? niv.map(([n, q]) => `<li><a href="${esc(enlace(n))}"><b>${esc(NIVEL[n] || n)}</b> <span>${q} preguntas</span></a></li>`).join("")
        : `<li><a href="${esc(abrir.href)}"><b>Un solo nivel</b> <span>sin parámetro</span></a></li>`;
      // dirección completa, para la hoja impresa
      $("#f-url").textContent = niv.length ? `En línea, por nivel · ${niv.map(([n]) => `${NIVEL[n] || n}: ${enlace(n)}`).join(" · ")}`
        : `${p.titulo}, en línea (un solo nivel): ${abrir.href}`;
    } else { abrir.hidden = true; $("#f-url").hidden = true; $("#c-niveles").hidden = true; }
    $("#c-ficha").hidden = false;
  }
  document.documentElement.dataset.lista = "";   // señal para las pruebas: la página ya está armada
} catch (err) {
  $("#f-titulo").textContent = "No se pudo cargar la ficha.";
  $("#f-aviso").hidden = true;
}
