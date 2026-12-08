// RESPALDO (versión oscura, estilo B del núcleo; 6 dic 2026). La página vigente está en ../ 
// Biblioteca: arma la página desde catalogo.json (única fuente).
//   · La pieza «destacado» (lista) va arriba, grande. Las demás listas, en «También listo».
//   · Lo «próximamente» se muestra como mapa de lo que viene, por materia; no abre.
//   · Búsqueda y filtros (materia, grado, tipo) sobre lo de abajo.
// Las rutas del catálogo van desde la raíz del repo; esta página vive en plantilla/biblioteca/.
const RAIZ = "../../../";
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const llano = (t) => String(t ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const svg = (d) => `<svg class="svg-i" viewBox="0 0 20 20" aria-hidden="true" focusable="false">${d}</svg>`;

const ICONOS = {
  // materias
  "Biología": '<path d="M4 16C4 9 8 4 16 4c0 8-5 12-12 12z"/><path d="M4 16l7-7"/>',
  "Física": '<ellipse cx="10" cy="10" rx="8" ry="3.2"/><ellipse cx="10" cy="10" rx="8" ry="3.2" transform="rotate(60 10 10)"/><ellipse cx="10" cy="10" rx="8" ry="3.2" transform="rotate(120 10 10)"/>',
  "Química": '<path d="M8 3h4M8.5 3v5L4 16a1 1 0 0 0 .9 1.5h10.2A1 1 0 0 0 16 16l-4.5-8V3"/><path d="M6.3 13h7.4"/>',
  // tipos
  instrumento: '<path d="M11 3l3 1.5-3.5 7-3-1.5z"/><path d="M9 11.5l-1 2M5 17h10M7 17c0-2 1-3.5 3-3.5 2.5 0 4-1.5 4-4"/>',
  herramienta: '<circle cx="10" cy="11.5" r="6"/><path d="M10 11.5V8M8 2.5h4M10 2.5v3"/>',
  "lámina": '<rect x="3" y="4" width="14" height="12" rx="2"/><path d="M3 13l4-4 3 3 2.5-2.5L17 14"/>',
  reto: '<path d="M5 17V3M5 4h9l-2 3 2 3H5"/>',
  actividad: '<rect x="4" y="3" width="12" height="14" rx="2"/><path d="M7 7.5h6M7 10.5h6M7 13.5h3"/>',
  // piezas (dibujo propio en el mapa)
  microscopio: '<path d="M11 3l3 1.5-3.5 7-3-1.5z"/><path d="M9 11.5l-1 2M5 17h10M7 17c0-2 1-3.5 3-3.5 2.5 0 4-1.5 4-4"/>',
  "microscopio-estereoscopico": '<path d="M6 3h3v5H6zM11 3h3v5h-3z"/><path d="M7.5 8v2.5h5V8M10 10.5V13M5 17h10M8 13h4v4H8z"/>',
  "laminillas-nuevas": '<rect x="2.5" y="7" width="15" height="6" rx="1"/><circle cx="10" cy="10" r="1.8"/><path d="M5 7V5.5M15 7V5.5"/>',
  cronometro: '<circle cx="10" cy="11.5" r="6"/><path d="M10 11.5V8M8 2.5h4M10 2.5v3M15 6l1.3-1.3"/>',
  altimetro: '<circle cx="10" cy="10" r="7"/><path d="M10 10l3.5-3.5M10 4v1.5M16 10h-1.5M4 10h1.5"/>',
  "caida-libre": '<path d="M4 8a6 4.5 0 0 1 12 0z"/><path d="M4 8l6 6 6-6M10 8v6"/><circle cx="10" cy="16" r="1.5"/>',
  balanza: '<path d="M10 3v13M6 17h8M4 6h12"/><path d="M4 6l-2 5h4zM16 6l-2 5h4z"/>',
  probeta: '<path d="M7.5 2.5h5M8.5 2.5v13a1.5 1.5 0 0 0 3 0v-13"/><path d="M8.5 9h3M6 17.5h8"/>',
  mechero: '<path d="M8 17h4M7.5 17l1-8h3l1 8"/><path d="M10 7c-1.5-1.2-1.5-2.8 0-4.5 1.5 1.7 1.5 3.3 0 4.5z"/>',
  // otros
  flecha: '<path d="M5 10h10M11 6l4 4-4 4"/>',
  reloj: '<circle cx="10" cy="10" r="7"/><path d="M10 6v4l2.5 2"/>',
  abajo: '<path d="M6 8l4 4 4-4"/>',
};
const TIPO = { instrumento: ["Instrumento", "Instrumentos"], herramienta: ["Herramienta", "Herramientas"], "lámina": ["Lámina", "Láminas"], reto: ["Reto", "Retos"], actividad: ["Actividad", "Actividades"] };   // «actividad»: tipo que el catálogo sumó después de este respaldo
const gradoTexto = (g) => `${g}.° de secundaria`;

const estado = { materia: "", grado: "", tipo: "", texto: "" };
let datos = { materias: [], tipos: [], piezas: [], fuente: {} };

function bloqueSep(p) {
  const s = p.sep || {};
  if (s.estado !== "verificado" || !s.contenido)
    return `<p class="sep sep--pendiente"><span class="sep-etiqueta">Programa SEP · pendiente</span>Contenido por verificar.</p>`;
  return `<p class="sep"><span class="sep-etiqueta">Programa SEP · ${esc(p.materia)}</span><span>${esc(s.contenido)}${s.pagina ? ` <span class="sep-pagina">(p. ${s.pagina})</span>` : ""}</span></p>`;
}

function pintarDestacado() {
  const p = datos.piezas.find((x) => x.destacado && x.estado === "listo") || datos.piezas.find((x) => x.estado === "listo");
  if (!p) { $("#destacado").hidden = true; return null; }
  $("#destacado").innerHTML = `<article class="destacada" aria-labelledby="d-${esc(p.id)}">
    <div class="destacada-imagen">${p.miniatura ? `<img src="${esc(RAIZ + p.miniatura)}" alt="" width="720" height="1008" decoding="async" fetchpriority="high">` : svg(ICONOS[p.id] || ICONOS[p.tipo])}</div>
    <div class="destacada-texto">
      <span class="estado-listo">Listo · ${esc(TIPO[p.tipo][0])} · ${esc(p.materia)}, ${esc(gradoTexto(p.grado))}</span>
      <h2 id="d-${esc(p.id)}">${esc(p.titulo)}</h2>
      <p class="destacada-desc">${esc(p.descripcion)}</p>
      ${bloqueSep(p)}
      <a class="boton-abrir" href="${esc(RAIZ + p.ruta)}">Abrir ${esc(p.titulo.replace(/^El /, "el "))}${svg(ICONOS.flecha)}</a>
    </div></article>`;
  return p;
}

function ficha(grupo, valor, texto, icono) {
  return `<button type="button" class="ficha-f" data-grupo="${grupo}" data-valor="${esc(valor)}" aria-pressed="${estado[grupo] === String(valor)}">${icono ? svg(icono) : ""}${esc(texto)}</button>`;
}
function pintarFiltros() {
  const grados = [...new Set(datos.materias.map((m) => m.grado))].sort();
  const tipos = datos.tipos.filter((t) => datos.piezas.some((p) => p.tipo === t)); // solo los que hay
  $('[data-filtro="materia"]').innerHTML = ficha("materia", "", "Todas") + datos.materias.map((m) => ficha("materia", m.nombre, m.nombre, ICONOS[m.nombre])).join("");
  $('[data-filtro="grado"]').innerHTML = ficha("grado", "", "Todos") + grados.map((g) => ficha("grado", g, `${g}.°`)).join("");
  $('[data-filtro="tipo"]').innerHTML = ficha("tipo", "", "Todos") + tipos.map((t) => ficha("tipo", t, TIPO[t][1], ICONOS[t])).join("");
}

function pasa(p) {
  if (estado.materia && p.materia !== estado.materia) return false;
  if (estado.grado && String(p.grado) !== estado.grado) return false;
  if (estado.tipo && p.tipo !== estado.tipo) return false;
  if (estado.texto) {
    const pajar = llano([p.titulo, p.materia, p.sep?.contenido, TIPO[p.tipo][0], p.descripcion, gradoTexto(p.grado)].join(" "));
    if (!estado.texto.split(/\s+/).every((t) => pajar.includes(t))) return false;
  }
  return true;
}

// Tarjeta compacta: ícono, nombre, descripción y etiqueta «SEP · p. NN». Al tocarla se despliega el texto oficial.
function piezaMapa(p) {
  const s = p.sep || {}, ok = s.estado === "verificado" && s.contenido;
  const etiqueta = ok ? `SEP · p. ${s.pagina}` : "SEP · pendiente";
  return `<li class="paso"><details class="pieza">
    <summary aria-label="${esc(`${p.titulo}. ${p.descripcion} Próximamente. ${ok ? `Programa SEP, página ${s.pagina}` : "Contenido SEP pendiente"}. Toca para ver el contenido.`)}">
      <span class="pieza-icono">${svg(ICONOS[p.id] || ICONOS[p.tipo])}</span>
      <span class="pieza-fila"><span class="pieza-nombre">${esc(p.titulo)}</span><span class="pieza-sep${ok ? "" : " pieza-sep--pendiente"}">${esc(etiqueta)}${svg(ICONOS.abajo)}</span></span>
      <span class="pieza-desc">${esc(p.descripcion)}</span>
    </summary>
    <div class="pieza-mas">
      <p class="pieza-meta">${svg(ICONOS.reloj)}Próximamente · ${esc(TIPO[p.tipo][0])} · ${esc(gradoTexto(p.grado))}</p>
      ${bloqueSep(p)}
    </div>
  </details></li>`;
}

function pintar(destacada) {
  const visibles = datos.piezas.filter((p) => p !== destacada && pasa(p));
  const listos = visibles.filter((p) => p.estado === "listo");
  const pronto = visibles.filter((p) => p.estado !== "listo");

  $("#listos").hidden = listos.length === 0;
  $("#listos-lista").innerHTML = listos.map((p) => `<li><a class="tarjeta" href="${esc(RAIZ + p.ruta)}">
    <span class="tarjeta-imagen">${p.miniatura ? `<img src="${esc(RAIZ + p.miniatura)}" alt="" loading="lazy" decoding="async">` : svg(ICONOS[p.id] || ICONOS[p.tipo])}</span>
    <span class="tarjeta-cuerpo"><h3>${esc(p.titulo)}</h3><p>${esc(p.descripcion)}</p></span></a></li>`).join("");

  $("#mapa").innerHTML = datos.materias.map((m) => {
    const de = pronto.filter((p) => p.materia === m.nombre);
    if (!de.length) return "";
    return `<section class="ruta-materia" aria-labelledby="r-${llano(m.nombre)}">
      <div class="ruta-cabeza"><span class="materia-icono">${svg(ICONOS[m.nombre])}</span><h3 id="r-${llano(m.nombre)}">${esc(m.nombre)}</h3>
        <span class="ruta-grado">${m.grado}.° · ${de.length} ${de.length === 1 ? "pieza" : "piezas"}</span></div>
      <ol class="ruta-lista">${de.map(piezaMapa).join("")}</ol></section>`;
  }).join("");

  const total = datos.piezas.filter((p) => p !== destacada).length;
  $("#vacio").hidden = visibles.length > 0;
  $("#cuenta").textContent = visibles.length === total ? `${pronto.length} piezas en camino` : `${visibles.length} de ${total} piezas`;
  document.querySelectorAll(".ficha-f").forEach((b) => b.setAttribute("aria-pressed", String(estado[b.dataset.grupo] === b.dataset.valor)));
}

// Marca: un solo lugar (catalogo.json → «marca»)
function pintarMarca() {
  const m = datos.marca || "";
  document.title = m ? `Biblioteca · ${m}` : "Biblioteca";
  document.querySelectorAll("[data-marca]").forEach((e) => { e.textContent = m; });
  document.querySelector(".marca")?.setAttribute("aria-label", `${m}, inicio`);
}
// Filtros que se ven (catalogo.json → «filtrosVisibles»); los demás siguen en el código, ocultos
function mostrarFiltros() {
  const ver = datos.filtrosVisibles || ["materia", "grado", "tipo"];
  document.querySelectorAll("[data-grupo-filtro]").forEach((e) => { e.hidden = !ver.includes(e.dataset.grupoFiltro); });
}

function pintarFuente() {
  const f = datos.fuente;
  if (!f?.documento) return;
  $("#fuente").innerHTML = `Contenidos tomados de: ${esc(f.autor)}, <cite>${esc(f.documento)}</cite>, ${esc(f.edicion.toLowerCase())}. ${esc(f.plan)}. <a href="${esc(f.url)}" rel="noopener">Documento oficial (PDF)</a>.`;
}

try {
  datos = await (await fetch("../catalogo.json")).json();
  pintarMarca(); mostrarFiltros();
  const destacada = pintarDestacado();
  pintarFiltros(); pintar(destacada); pintarFuente();
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".ficha-f");
    if (b) { estado[b.dataset.grupo] = b.dataset.valor; pintar(destacada); return; }
    if (e.target.closest("#limpiar")) { Object.assign(estado, { materia: "", grado: "", tipo: "", texto: "" }); $("#buscar").value = ""; pintar(destacada); }
  });
  $("#buscar").addEventListener("input", (e) => { estado.texto = llano(e.target.value.trim()); pintar(destacada); });
} catch (err) {
  $("#cuenta").textContent = "No se pudo cargar el catálogo.";
}
