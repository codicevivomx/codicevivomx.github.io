// Ficha para maestros: arma la página de una pieza desde ../catalogo.json (única fuente).
// La pieza se elige con data-pieza en <html>. Sus datos docentes viven en el campo «docente» de la pieza:
//   duracion   texto ("" = por definir)
//   usos       [{ modo, texto }]   cómo usarlo en clase: proyector con el maestro; en equipos, si hay computadoras o tabletas; celular personal, opcional
//   actividad  [texto, …]          actividad sugerida, paso a paso
//   logros     [texto, …]          qué deben poder hacer al final
// Lo que esté vacío se muestra como «[por definir]». Las rutas del catálogo van desde la raíz del repo.
import { objetivos } from "./objetivos.js";
const RAIZ = "../../../";
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const PENDIENTE = '<span class="por-definir">[por definir]</span>';
const o = (t) => (String(t ?? "").trim() ? esc(t) : PENDIENTE);
const lista = (l) => (Array.isArray(l) && l.length ? l.map((t) => `<li>${o(t)}</li>`).join("") : `<li>${PENDIENTE}</li>`);

try {
  const cat = await (await fetch("../catalogo.json")).json();
  const p = cat.piezas.find((x) => x.id === document.documentElement.dataset.pieza);
  if (!p) throw new Error("pieza desconocida");
  const d = p.docente || {}, m = cat.marca || "", nombre = p.titulo.replace(/^El /, "el ").replace(/^La /, "la ");

  document.title = `${p.titulo} · Ficha para maestros${m ? " · " + m : ""}`;
  document.querySelectorAll("[data-marca]").forEach((e) => { e.textContent = m; });
  $(".marca").setAttribute("aria-label", `${m}, Biblioteca`);
  $("#f-titulo").textContent = p.titulo;
  $("#f-meta").innerHTML = [["Materia", esc(p.materia)], ["Grado", `${p.grado}.° de secundaria`], ["Duración sugerida", o(d.duracion)]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  if (p.miniatura) $("#f-imagen").src = RAIZ + p.miniatura; else $("#f-imagen").hidden = true;

  const ok = p.sep?.estado === "verificado" && p.sep.contenido;
  $("#f-sep").innerHTML = ok ? `«${esc(p.sep.contenido.replace(/\.$/, ""))}» <span class="sep-pagina">(p. ${p.sep.pagina})</span>` : PENDIENTE;
  $("#f-mapa").href = `../mapa/#pieza=${encodeURIComponent(p.id)}`;   // el mapa lleva al Contenido principal de esta pieza
  const f = cat.fuente || {};
  $("#f-fuente").innerHTML = f.documento ? `Texto oficial, sin cambios: ${esc(f.autor)}, <cite>${esc(f.documento)}</cite>, ${esc(f.edicion.toLowerCase())}.` : "";
  $("#fuente").innerHTML = f.documento ? `Contenidos tomados de: ${esc(f.autor)}, <cite>${esc(f.documento)}</cite>, ${esc(f.edicion.toLowerCase())}. <a href="${esc(f.url)}" rel="noopener">Documento oficial (PDF)</a>.` : "";

  $("#f-usos").innerHTML = (d.usos?.length ? d.usos : [{ modo: "", texto: "" }]).map((u) => `<li><h3>${o(u.modo)}</h3><p>${o(u.texto)}</p></li>`).join("");
  $("#f-actividad").innerHTML = lista(d.actividad);
  $("#f-logros").innerHTML = objetivos(d.logros);

  const abrir = $("#f-abrir");
  if (p.estado === "listo" && p.ruta) {
    abrir.href = RAIZ + p.ruta; abrir.textContent = `Abrir ${nombre}`;
    $("#f-url").textContent = `${p.titulo}, en línea: ${abrir.href}`;   // dirección completa, para la hoja impresa
  } else { abrir.hidden = true; $("#f-url").hidden = true; }
} catch (err) {
  $("#f-titulo").textContent = "No se pudo cargar la ficha.";
}
