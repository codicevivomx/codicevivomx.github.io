// Biblioteca: arma las tarjetas desde catalogo.json (única fuente). Filtros por materia, grado y tipo, y búsqueda.
// Las rutas del catálogo van desde la raíz del repo; esta página vive en plantilla/biblioteca/.
const RAIZ = "../../";
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const llano = (t) => String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const svg = (d) => `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

const ICONOS = {
  // materias
  "Biología": '<path d="M4 16C4 9 8 4 16 4c0 8-5 12-12 12z"/><path d="M4 16l7-7"/>',
  "Física": '<ellipse cx="10" cy="10" rx="8" ry="3.2"/><ellipse cx="10" cy="10" rx="8" ry="3.2" transform="rotate(60 10 10)"/><ellipse cx="10" cy="10" rx="8" ry="3.2" transform="rotate(120 10 10)"/>',
  "Química": '<path d="M8 3h4M8.5 3v5L4 16a1 1 0 0 0 .9 1.5h10.2A1 1 0 0 0 16 16l-4.500-8V3"/><path d="M6.300 13h7.400"/>',
  // tipos
  instrumento: '<path d="M11 3l3 1.500-3.500 7-3-1.500z"/><path d="M9 11.500l-1 2M5 17h10M7 17c0-2 1-3.500 3-3.500 2.500 0 4-1.500 4-4"/>',
  herramienta: '<circle cx="10" cy="11.500" r="6"/><path d="M10 11.500V8M8 2.500h4M10 2.500v3"/>',
  "lámina": '<rect x="3" y="4" width="14" height="12" rx="2"/><path d="M3 13l4-4 3 3 2.500-2.500L17 14"/>',
  reto: '<path d="M5 17V3M5 4h9l-2 3 2 3H5"/>',
  // otros
  flecha: '<path d="M5 10h10M11 6l4 4-4 4"/>',
  reloj: '<circle cx="10" cy="10" r="7"/><path d="M10 6v4l2.500 2"/>',
};
const TIPO_NOMBRE = { instrumento: "Instrumento", herramienta: "Herramienta", "lámina": "Lámina", reto: "Reto" };
const GRADO = (g) => `${g}.° de secundaria`;

const estado = { materia: "", grado: "", tipo: "", texto: "" };
let datos = { materias: [], tipos: [], piezas: [] };

function ficha(grupo, valor, texto, icono) {
  return `<button type="button" class="ficha-f" data-grupo="${grupo}" data-valor="${esc(valor)}" aria-pressed="${estado[grupo] === String(valor)}">${icono ? svg(ICONOS[icono]) : ""}${esc(texto)}</button>`;
}
function pintarFiltros() {
  const grados = [...new Set(datos.piezas.map((p) => p.grado))].sort();
  $('[data-filtro="materia"]').innerHTML = ficha("materia", "", "Todas") + datos.materias.map((m) => ficha("materia", m, m, m)).join("");
  $('[data-filtro="grado"]').innerHTML = ficha("grado", "", "Todos") + grados.map((g) => ficha("grado", g, `${g}.°`)).join("");
  $('[data-filtro="tipo"]').innerHTML = ficha("tipo", "", "Todos") + datos.tipos.map((t) => ficha("tipo", t, TIPO_NOMBRE[t] + "s", t)).join("");
}

function tarjeta(p) {
  const pronto = p.estado === "próximamente" || !p.ruta;
  const figura = /.svg$/.test(p.miniatura || "");
  const img = p.miniatura
    ? `<img src="${esc(RAIZ + p.miniatura)}" alt="" loading="lazy" decoding="async"${/\.svg$/.test(p.miniatura) ? "" : ' class="llena"'}>`
    : `<span class="sin-imagen">${svg(ICONOS[p.tipo])}</span>`;
  const sello = pronto ? '<span class="sello">Próximamente</span>' : p.estado === "vitrina" ? '<span class="sello">Vitrina</span>' : "";
  const cuerpo = `
    <div class="tarjeta-imagen${figura ? " figura" : ""}">${img}${sello}</div>
    <div class="tarjeta-cuerpo">
      <span class="tarjeta-tipo">${svg(ICONOS[p.tipo])}${TIPO_NOMBRE[p.tipo]}</span>
      <h3>${esc(p.titulo)}</h3>
      <p class="tarjeta-tema">${esc(p.temaSep)}</p>
      <div class="tarjeta-pie"><span class="tarjeta-grado">${p.grado}.° sec.</span>
        <span class="tarjeta-abrir">${pronto ? svg(ICONOS.reloj) + "Pronto" : "Abrir" + svg(ICONOS.flecha)}</span></div>
    </div>`;
  const nombre = `${TIPO_NOMBRE[p.tipo]}: ${p.titulo}. ${p.materia}, ${GRADO(p.grado)}.`;
  return pronto
    ? `<li><div class="tarjeta pronto" aria-disabled="true" aria-label="${esc(nombre)} Próximamente.">${cuerpo}</div></li>`
    : `<li><a class="tarjeta" href="${esc(RAIZ + p.ruta)}" aria-label="${esc(nombre)} Abrir.">${cuerpo}</a></li>`;
}

function pasa(p) {
  if (estado.materia && p.materia !== estado.materia) return false;
  if (estado.grado && String(p.grado) !== estado.grado) return false;
  if (estado.tipo && p.tipo !== estado.tipo) return false;
  if (estado.texto) {
    const pajar = llano([p.titulo, p.materia, p.temaSep, p.tipo, p.descripcion || "", p.estado].join(" "));
    if (!estado.texto.split(/\s+/).every((t) => pajar.includes(t))) return false;
  }
  return true;
}

function pintar() {
  const ORDEN = { listo: 0, vitrina: 1, "próximamente": 2 };
  const visibles = datos.piezas.filter(pasa);
  $("#catalogo").innerHTML = datos.materias.map((m) => {
    const de = visibles.filter((p) => p.materia === m).sort((a, b) => ORDEN[a.estado] - ORDEN[b.estado]);
    if (!de.length) return "";
    const grado = de[0].grado;
    return `<section class="materia" aria-labelledby="m-${llano(m)}">
      <div class="materia-cabeza"><span class="materia-icono">${svg(ICONOS[m])}</span><h2 id="m-${llano(m)}">${esc(m)}</h2>
        <span class="materia-dato">${grado}.° · ${de.length} ${de.length === 1 ? "pieza" : "piezas"}</span></div>
      <ul class="rejilla">${de.map(tarjeta).join("")}</ul></section>`;
  }).join("");
  $("#vacio").hidden = visibles.length > 0;
  $("#cuenta").textContent = visibles.length === datos.piezas.length ? `${visibles.length} piezas` : `${visibles.length} de ${datos.piezas.length} piezas`;
  document.querySelectorAll(".ficha-f").forEach((b) => b.setAttribute("aria-pressed", String(estado[b.dataset.grupo] === b.dataset.valor)));
}

document.addEventListener("click", (e) => {
  const b = e.target.closest(".ficha-f");
  if (b) { estado[b.dataset.grupo] = b.dataset.valor; pintar(); return; }
  if (e.target.closest("#limpiar")) { Object.assign(estado, { materia: "", grado: "", tipo: "", texto: "" }); $("#buscar").value = ""; pintar(); }
});
$("#buscar").addEventListener("input", (e) => { estado.texto = llano(e.target.value.trim()); pintar(); });

try {
  datos = await (await fetch("catalogo.json")).json();
  pintarFiltros(); pintar();
} catch (err) {
  $("#cuenta").textContent = "No se pudo cargar el catálogo.";
}
