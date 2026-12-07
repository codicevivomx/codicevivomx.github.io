// Biblioteca: arma la página desde catalogo.json (única fuente).
//   · La pieza «destacado» (lista) es el escenario: título, frase y botón; debajo, «Lo que verás» (su «vista» por el
//     ocular, sus «datos» y la nota de la SEP).
//   · Las demás listas, en «También listo». Lo «próximamente» son tarjetas en cuadrícula; no abren.
//   · Búsqueda y filtros (materia; grado y tipo ocultos con «filtrosVisibles») sobre las tarjetas.
// Las rutas del catálogo van desde la raíz del repo; esta página vive en plantilla/biblioteca/.
const RAIZ = "../../../";
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const llano = (t) => String(t ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const svg = (d) => `<svg class="svg-i" viewBox="0 0 20 20" aria-hidden="true" focusable="false">${d}</svg>`;

const ICONOS = {
  // tipos (respaldo si la pieza no tiene dibujo propio)
  instrumento: '<path d="M11 3l3 1.5-3.5 7-3-1.5z"/><path d="M9 11.5l-1 2M5 17h10M7 17c0-2 1-3.5 3-3.5 2.5 0 4-1.5 4-4"/>',
  herramienta: '<circle cx="10" cy="11.5" r="6"/><path d="M10 11.5V8M8 2.5h4M10 2.5v3"/>',
  "lámina": '<rect x="3" y="4" width="14" height="12" rx="2"/><path d="M3 13l4-4 3 3 2.5-2.5L17 14"/>',
  reto: '<path d="M5 17V3M5 4h9l-2 3 2 3H5"/>',
  actividad: '<rect x="4" y="3" width="12" height="14" rx="2"/><path d="M7 7.5h6M7 10.5h6M7 13.5h3"/>',
  // piezas
  "microscopio-estereoscopico": '<path d="M6 3h3v5H6zM11 3h3v5h-3z"/><path d="M7.5 8v2.5h5V8M10 10.5V13M5 17h10M8 13h4v4H8z"/>',
  "laminillas-nuevas": '<rect x="2.5" y="7" width="15" height="6" rx="1"/><circle cx="10" cy="10" r="1.8"/><path d="M5 7V5.5M15 7V5.5"/>',
  cronometro: '<circle cx="10" cy="11.5" r="6"/><path d="M10 11.5V8M8 2.5h4M10 2.5v3M15 6l1.3-1.3"/>',
  altimetro: '<circle cx="10" cy="10" r="7"/><path d="M10 10l3.5-3.5M10 4v1.5M16 10h-1.5M4 10h1.5"/>',
  "caida-libre": '<path d="M4 8a6 4.5 0 0 1 12 0z"/><path d="M4 8l6 6 6-6M10 8v6"/><circle cx="10" cy="16" r="1.5"/>',
  balanza: '<path d="M10 3v13M6 17h8M4 6h12"/><path d="M4 6l-2 5h4zM16 6l-2 5h4z"/>',
  probeta: '<path d="M7.5 2.5h5M8.5 2.5v13a1.5 1.5 0 0 0 3 0v-13"/><path d="M8.5 9h3M6 17.5h8"/>',
  mechero: '<path d="M8 17h4M7.5 17l1-8h3l1 8"/><path d="M10 7c-1.5-1.2-1.5-2.8 0-4.5 1.5 1.7 1.5 3.3 0 4.5z"/>',
  abajo: '<path d="M6 8l4 4 4-4"/>',
  flecha: '<path d="M10 4v12M5 11l5 5 5-5"/>',
};
const TIPO = { instrumento: ["Instrumento", "Instrumentos"], herramienta: ["Herramienta", "Herramientas"], "lámina": ["Lámina", "Láminas"], reto: ["Reto", "Retos"], actividad: ["Actividad", "Actividades"] };   // «actividad»: tipo que el catálogo sumó después de este respaldo
const gradoTexto = (g) => `${g}.° de secundaria`;
const sepOk = (p) => p.sep?.estado === "verificado" && p.sep.contenido;

const estado = { materia: "", grado: "", tipo: "", texto: "" };
let datos = { materias: [], tipos: [], piezas: [], fuente: {} };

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

function pintarDestacado() {
  const p = datos.piezas.find((x) => x.destacado && x.estado === "listo") || datos.piezas.find((x) => x.estado === "listo");
  if (!p) { $("#destacado").hidden = true; return null; }
  const v = p.vista;
  $("#hero-cuerpo").innerHTML = `<h2 id="hero-t">${esc(p.titulo)}</h2>
    <p class="hero-frase">${esc(p.frase || p.descripcion)}</p>
    <div class="hero-botones">
      <a class="boton-abrir" href="${esc(RAIZ + p.ruta)}">Abrir ${esc(p.titulo.replace(/^El /, "el "))}</a>
      <a class="boton-texto" href="#veras">Cómo funciona${svg(ICONOS.flecha)}</a>
    </div>
    <div class="hero-escena"><img src="${esc(RAIZ + p.miniatura)}" alt="${esc(p.titulo)}" width="720" height="1008" decoding="async" fetchpriority="high"></div>`;
  // «Lo que verás»: la vista por el ocular, la descripción, los datos y la nota de la SEP
  $("#veras").hidden = false;
  $("#veras-figura").innerHTML = v ? `<span class="ocular"><img src="${esc(RAIZ + v.imagen)}" alt="" width="1600" height="902" loading="lazy" decoding="async"></span>
    <figcaption>${esc(v.pie)}<span class="credito">${v.enlace ? `<a href="${esc(v.enlace)}" rel="noopener">${esc(v.credito)}</a>` : esc(v.credito)}</span></figcaption>` : "";
  $("#veras-figura").hidden = !v;
  $("#veras-desc").textContent = p.descripcion;
  $("#veras-datos").innerHTML = (p.datos || []).map((d) => `<li class="dato"><span class="dato-valor">${esc(d.valor)}</span><span class="dato-unidad">${esc(d.unidad)}</span><span class="dato-texto">${esc(d.texto)}</span></li>`).join("");
  $("#veras-sep").innerHTML = `<span>${esc(p.materia)}, ${esc(gradoTexto(p.grado))}.${sepOk(p) ? ` En el programa de la SEP: «${esc(p.sep.contenido.replace(/.$/, ""))}» <span class="sep-pagina">(p. ${p.sep.pagina})</span>.` : ""}</span>`;
  return p;
}

function ficha(grupo, valor, texto, m) {
  return `<button type="button" class="ficha-f" data-grupo="${grupo}" data-valor="${esc(valor)}"${m ? ` data-m="${llano(m)}"` : ""} aria-pressed="${estado[grupo] === String(valor)}">${esc(texto)}</button>`;
}
function pintarFiltros() {
  const grados = [...new Set(datos.materias.map((m) => m.grado))].sort();
  const tipos = datos.tipos.filter((t) => datos.piezas.some((p) => p.tipo === t)); // solo los que hay
  $('[data-filtro="materia"]').innerHTML = ficha("materia", "", "Todas") + datos.materias.map((m) => ficha("materia", m.nombre, m.nombre, m.nombre)).join("");
  $('[data-filtro="grado"]').innerHTML = ficha("grado", "", "Todos") + grados.map((g) => ficha("grado", g, `${g}.°`)).join("");
  $('[data-filtro="tipo"]').innerHTML = ficha("tipo", "", "Todos") + tipos.map((t) => ficha("tipo", t, TIPO[t][1])).join("");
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

// Tarjeta: ícono grande con el color de la materia, «Próximamente», nombre, descripción y «SEP · p. NN».
// Al tocarla se despliega el texto oficial. «ancho» son las columnas que ocupa (de 6) en PC.
function piezaMapa(p, ancho) {
  const ok = sepOk(p), s = p.sep || {};
  return `<li class="pieza-li" data-m="${llano(p.materia)}" style="--ancho:${ancho}"><details class="pieza">
    <summary aria-label="${esc(`${p.titulo}. ${p.descripcion} Próximamente. ${p.materia}, ${gradoTexto(p.grado)}. ${ok ? `Programa SEP, página ${s.pagina}` : "Contenido SEP pendiente"}. Toca para ver el contenido.`)}">
      <span class="pieza-cima"><span class="pieza-icono">${svg(ICONOS[p.id] || ICONOS[p.tipo])}</span><span class="pieza-estado">Próximamente</span></span>
      <span class="pieza-nombre">${esc(p.titulo)}</span>
      <span class="pieza-desc">${esc(p.descripcion)}</span>
      <span class="pieza-base"><span class="pieza-materia">${esc(p.materia)} · ${p.grado}.°</span><span class="pieza-sep">${ok ? `SEP · p. ${s.pagina}` : "SEP · pendiente"}${svg(ICONOS.abajo)}</span></span>
    </summary>
    <div class="pieza-mas">
      <p class="sep">${ok ? `En el programa de la SEP: «${esc(s.contenido.replace(/.$/, ""))}» <span class="sep-pagina">(p. ${s.pagina})</span>.` : "Contenido del programa de la SEP por verificar."}</p>
      <p class="pieza-meta">${esc(TIPO[p.tipo][0])} de ${esc(gradoTexto(p.grado))}.</p>
    </div>
  </details></li>`;
}

function pintar(destacada) {
  const visibles = datos.piezas.filter((p) => p !== destacada && pasa(p));
  const listos = visibles.filter((p) => p.estado === "listo");
  const pronto = visibles.filter((p) => p.estado !== "listo");

  $("#listos").hidden = listos.length === 0;
  $("#listos-lista").innerHTML = listos.map((p) => `<li><a class="tarjeta" href="${esc(RAIZ + p.ruta)}">
    ${p.miniatura ? `<img src="${esc(RAIZ + p.miniatura)}" alt="" loading="lazy" decoding="async">` : ""}
    <h3>${esc(p.titulo)}</h3><p>${esc(p.descripcion)}</p></a></li>`).join("");

  // cada materia llena renglones completos de 6 columnas: 1 pieza = 6, 2 o 4 = 3 cada una, lo demás = 2
  $("#mapa").innerHTML = datos.materias.map((m) => {
    const de = pronto.filter((p) => p.materia === m.nombre), ancho = de.length === 1 ? 6 : de.length === 2 || de.length === 4 ? 3 : 2;
    return de.map((p) => piezaMapa(p, ancho)).join("");
  }).join("");

  const total = datos.piezas.filter((p) => p !== destacada).length;
  $("#vacio").hidden = visibles.length > 0;
  $("#cuenta").textContent = visibles.length === total ? `${pronto.length} piezas en camino` : `${visibles.length} de ${total} piezas`;
  document.querySelectorAll(".ficha-f").forEach((b) => b.setAttribute("aria-pressed", String(estado[b.dataset.grupo] === b.dataset.valor)));
}

function pintarFuente() {
  const f = datos.fuente;
  if (!f?.documento) return;
  $("#fuente").innerHTML = `Contenidos tomados de: ${esc(f.autor)}, <cite>${esc(f.documento)}</cite>, ${esc(f.edicion.toLowerCase())}. <a href="${esc(f.url)}" rel="noopener">Documento oficial (PDF)</a>.`;
}

// La barra es oscura mientras pasa sobre el escenario y clara sobre la página.
// Cada bloque [data-aparece] aparece suave la primera vez que entra a la pantalla (y ya no se vuelve a ocultar).
function observar() {
  if (!("IntersectionObserver" in window)) return;
  const barra = $(".barra");
  new IntersectionObserver(([e]) => { barra.dataset.tono = e.isIntersecting ? "oscuro" : "claro"; }, { rootMargin: `-${barra.offsetHeight}px 0px 0px 0px` }).observe($(".hero"));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ojo = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); ojo.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  document.documentElement.classList.add("anima");
  document.querySelectorAll("[data-aparece]").forEach((e) => ojo.observe(e));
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
  observar();
} catch (err) {
  $("#cuenta").textContent = "No se pudo cargar el catálogo.";
}
