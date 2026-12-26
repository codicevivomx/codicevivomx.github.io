// Fichas para maestros en borrador: las de borradores.json (piezas de ../catalogo.json cuya ficha todavía no ha
// revisado un docente). Ese archivo solo se carga aquí, para no cargar la portada.
// Misma estructura que la ficha definitiva (ficha.js): { duracion, usos, actividad, logros }.
// Sin ?pieza muestra la lista; con ?pieza=<id>, la ficha de esa. Los contenidos de la SEP salen de ../curriculo.json
// (texto oficial): los que tienen a la pieza en sus «piezas», primero el principal.
import { objetivos } from "./objetivos.js";
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const PENDIENTE = '<span class="por-definir">[por definir]</span>';
const o = (t) => (String(t ?? "").trim() ? esc(t) : PENDIENTE);
const lista = (l) => (Array.isArray(l) && l.length ? l.map((t) => `<li>${o(t)}</li>`).join("") : `<li>${PENDIENTE}</li>`);
const enLista = (a) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " y " + a.at(-1));
const TIPO = { instrumento: "Instrumento", herramienta: "Herramienta", actividad: "Actividad" };

try {
  const [cur, cat, borr] = await Promise.all(["../curriculo.json", "../catalogo.json", "borradores.json"].map(async (u) => (await fetch(u)).json()));
  const m = cat.marca || "";
  document.querySelectorAll("[data-marca]").forEach((e) => { e.textContent = m; });
  $(".marca").setAttribute("aria-label", `${m}, Biblioteca`);
  const f = cur.fuente || cat.fuente || {};
  $("#fuente").innerHTML = f.documento ? `Contenidos tomados de: ${esc(f.autor)}, <cite>${esc(f.documento)}</cite>, ${esc(f.edicion.toLowerCase())}. <a href="${esc(f.url)}" rel="noopener">Documento oficial (PDF)</a>.` : "";
  // contenidos que atiende una pieza, con los procesos que atiende de cada uno; primero el principal
  const contenidos = (id) => cur.materias.flatMap((mat) => mat.contenidos.filter((c) => c.piezas.some((r) => r.id === id)).map((c) => { const r = c.piezas.find((x) => x.id === id); return { ...c, materia: mat.nombre, grado: mat.grado, cuales: r.procesos, principal: r.tipo === "principal" }; }))
    .sort((a, b) => b.principal - a.principal);
  const conFicha = cat.piezas.filter((p) => borr.fichas[p.id]);
  const id = new URLSearchParams(location.search).get("pieza");

  if (!id) {   // índice
    document.title = `Fichas para maestros en borrador${m ? " · " + m : ""}`;
    $("#f-titulo").textContent = "Fichas en borrador";
    $("#f-aviso").innerHTML = `<b>Borradores.</b> Son las fichas de ${conFicha.length} piezas del plan. Los textos no han sido revisados por un docente.`;
    $("#f-meta").hidden = true;
    $("#f-lista").innerHTML = conFicha.map((p) => `<li><a href="borrador.html?pieza=${encodeURIComponent(p.id)}">${esc(p.titulo)} <span>${TIPO[p.tipo] || ""} · ${esc(p.materia)} · ${esc(p.estado)}</span></a></li>`).join("");
    $("#b-lista").hidden = false;
  } else {
    const p = conFicha.find((x) => x.id === id);
    if (!p) throw new Error("pieza desconocida");
    const d = borr.fichas[p.id], cs = contenidos(p.id);
    if (p.estado === "listo") $("#f-aviso").innerHTML = "<b>Borrador.</b> Los textos de esta ficha no han sido revisados por un docente.";
    document.title = `${p.titulo} · Ficha para maestros (borrador)${m ? " · " + m : ""}`;
    $("#f-titulo").textContent = p.titulo;
    $("#f-meta").innerHTML = [["Materia", esc(enLista([...new Set(cs.map((c) => c.materia))]))], ["Grado", esc(enLista([...new Set(cs.map((c) => `${c.grado}.°`))])) + " de secundaria"], ["Duración sugerida", o(d.duracion)]]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    $("#f-sep").innerHTML = cs.map((c) => `<li><span class="borr-contenido">«${esc(c.contenido.replace(/\.$/, ""))}» <span class="sep-pagina">(p. ${c.pagina})</span></span>` +
      `<span class="borr-donde">${esc(c.materia)}, ${c.grado}.° · ${c.cuales.length ? `${c.cuales.length === 1 ? "proceso" : "procesos"} ${esc(enLista(c.cuales.map(String)))} de ${c.procesos.length}` : "ningún proceso lo nombra de forma directa"}</span></li>`).join("");
    $("#f-fuente").innerHTML = (f.documento ? `Texto oficial, sin cambios: ${esc(f.autor)}, <cite>${esc(f.documento)}</cite>, ${esc(f.edicion.toLowerCase())}. ` : "") + "Qué contenidos y procesos atiende es propuesta nuestra; la SEP no lo dice.";
    $("#f-usos").innerHTML = (d.usos?.length ? d.usos : [{ modo: "", texto: "" }]).map((u) => `<li><h3>${o(u.modo)}</h3><p>${o(u.texto)}</p></li>`).join("");
    $("#f-actividad").innerHTML = lista(d.actividad);
    $("#f-logros").innerHTML = objetivos(d.logros);
    $("#b-ficha").hidden = false;
  }
  document.documentElement.dataset.lista = "";   // señal para las pruebas: la página ya está armada
} catch (err) {
  $("#f-titulo").textContent = "No se pudo cargar la ficha.";
  $("#f-aviso").hidden = true;
}
