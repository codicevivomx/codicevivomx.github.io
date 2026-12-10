// Biblioteca: arma la página desde catalogo.json (única fuente).
//   · La pieza «destacado» (lista) es el escenario: título, frase y botones (el principal es el camino del alumno;
//     «Soy maestro» lleva a su ficha docente, maestros/<id>.html, si la pieza tiene «docente»); debajo, «Lo que verás» (su «vista» por el
//     ocular, sus «datos» y la nota de la SEP). Si la vista trae «enfoque», la foto empieza desenfocada y se enfoca
//     girando el micrométrico (enfoque.js); al enfocar aparece su «logro» con el botón para abrir la pieza.
//   · Las demás listas, en «También listo». Lo que no está listo es el plan («Lo que viene»): índice numerado por materia,
//     cada renglón con su estado (en desarrollo, que se lee «En pruebas»; en diseño o planeado) y su «mes» estimado si lo tiene; no abre.
//     Dentro de cada materia, en orden de estado: en desarrollo, en diseño, planeado; en cada estado, primero lo que tiene mes.
//     Si una materia tiene más de «CORTE» piezas, se ven las primeras (las más avanzadas) y un botón «Ver las N más»;
//     al buscar o al elegir esa materia en el filtro se ven todas.
//   · Búsqueda y filtros (materia; estado, grado y tipo ocultos con «filtrosVisibles») sobre el índice.
// Las rutas del catálogo van desde la raíz del repo; esta página vive en plantilla/biblioteca/.
import { montarEnfoque, perillaSVG } from "./enfoque.js";
const RAIZ = "../../";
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
  "aceite-inmersion": '<path d="M10 2.5C7.5 6.5 5 9.2 5 12.3a5 5 0 0 0 10 0C15 9.2 12.5 6.5 10 2.5Z"/><path d="M7.8 13a2.3 2.3 0 0 0 2.2 2.2"/>',
  cronometro: '<circle cx="10" cy="11.5" r="6"/><path d="M10 11.5V8M8 2.5h4M10 2.5v3M15 6l1.3-1.3"/>',
  altimetro: '<circle cx="10" cy="10" r="7"/><path d="M10 10l3.5-3.5M10 4v1.5M16 10h-1.5M4 10h1.5"/>',
  "caida-libre": '<path d="M4 8a6 4.5 0 0 1 12 0z"/><path d="M4 8l6 6 6-6M10 8v6"/><circle cx="10" cy="16" r="1.5"/>',
  balanza: '<path d="M10 3v13M6 17h8M4 6h12"/><path d="M4 6l-2 5h4zM16 6l-2 5h4z"/>',
  probeta: '<path d="M7.5 2.5h5M8.5 2.5v13a1.5 1.5 0 0 0 3 0v-13"/><path d="M8.5 9h3M6 17.5h8"/>',
  mechero: '<path d="M8 17h4M7.5 17l1-8h3l1 8"/><path d="M10 7c-1.5-1.2-1.5-2.8 0-4.5 1.5 1.7 1.5 3.3 0 4.5z"/>',
  abajo: '<path d="M6 8l4 4 4-4"/>',
  derecha: '<path d="M4 10h12M11 5l5 5-5 5"/>',
  flecha: '<path d="M10 4v12M5 11l5 5 5-5"/>',
};
const TIPO = { instrumento: ["Instrumento", "Instrumentos"], herramienta: ["Herramienta", "Herramientas"], "lámina": ["Lámina", "Láminas"], reto: ["Reto", "Retos"], actividad: ["Actividad", "Actividades"] };
const CORTE = 4;   // piezas por materia que se ven antes de «Ver las N más»
const abiertas = new Set();   // materias desplegadas con «Ver las N más»
// Estados del plan: clave (para el punto), texto del renglón y del filtro, y cómo se cuenta (uno, varios)
const PLAN = {
  "en desarrollo": { clave: "desarrollo", texto: "En pruebas", cuenta: ["en pruebas", "en pruebas"] },   // modelo y datos hechos: se arma y se prueba con el kit
  "en diseño": { clave: "diseno", texto: "En diseño", cuenta: ["en diseño", "en diseño"] },
  planeado: { clave: "planeado", texto: "Planeado", cuenta: ["planeada", "planeadas"] },
};
const plan = (p) => PLAN[p.estado] || PLAN.planeado;
// dentro de cada estado, primero lo que tiene mes estimado (el más cercano antes) y luego lo demás, en el orden del catálogo
const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const cuando = (p) => { const [m, a] = (p.mes || "").split(" "); return MESES.includes(m) && +a ? +a * 12 + MESES.indexOf(m) : Infinity; };
const orden = (a, b) => Object.values(PLAN).indexOf(plan(a)) - Object.values(PLAN).indexOf(plan(b)) || (cuando(a) === cuando(b) ? 0 : cuando(a) < cuando(b) ? -1 : 1);
const gradoTexto = (g) => `${g}.° de secundaria`;
const sepOk = (p) => p.sep?.estado === "verificado" && p.sep.contenido;

const estado = { materia: "", estado: "", grado: "", tipo: "", texto: "" };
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
  const ver = datos.filtrosVisibles || ["materia", "estado", "grado", "tipo"];
  document.querySelectorAll("[data-grupo-filtro]").forEach((e) => { e.hidden = !ver.includes(e.dataset.grupoFiltro); });
}

function pintarDestacado() {
  const p = datos.piezas.find((x) => x.destacado && x.estado === "listo") || datos.piezas.find((x) => x.estado === "listo");
  if (!p) { $("#destacado").hidden = true; return null; }
  const v = p.vista, abrir = `Abrir ${p.titulo.replace(/^El /, "el ")}`;
  $("#hero-cuerpo").innerHTML = `<h2 id="hero-t">${esc(p.titulo)}</h2>
    <p class="hero-frase">${esc(p.frase || p.descripcion)}</p>
    <div class="hero-botones">
      <a class="boton-abrir" href="${esc(RAIZ + p.ruta)}">${esc(abrir)}</a>
      <a class="boton-texto" href="#veras">Cómo funciona${svg(ICONOS.flecha)}</a>
    </div>
    ${p.docente ? `<a class="hero-maestro" href="maestros/${esc(p.id)}.html">Soy maestro${svg(ICONOS.derecha)}</a>` : ""}
    <div class="hero-escena"><img src="${esc(RAIZ + p.miniatura)}" alt="${esc(p.titulo)}" width="720" height="1008" decoding="async" fetchpriority="high"></div>`;
  // «Lo que verás»: la vista por el ocular, la descripción, los datos y la nota de la SEP
  $("#veras").hidden = false;
  const ocular = v ? `<span class="ocular"><img src="${esc(RAIZ + v.imagen)}" alt="" width="1600" height="902" loading="lazy" decoding="async"></span>` : "", enf = v?.enfoque;
  $("#veras-figura").innerHTML = v ? `${enf ? `<div class="enfoque">${ocular}<div class="perilla" role="slider" tabindex="0" aria-label="Tornillo micrométrico: gíralo para enfocar" aria-valuemin="0" aria-valuemax="100">${perillaSVG()}</div></div>
    <div class="enfoque-mensaje" aria-live="polite"><p class="enfoque-aviso">${esc(enf.pista)}</p><p class="enfoque-logro"><span>${esc(enf.logro)}</span><a class="boton-enfoque" href="${esc(RAIZ + p.ruta)}">${esc(abrir)}</a></p></div>` : ocular}
    <figcaption>${esc(v.pie)}<span class="credito">${v.enlace ? `<a href="${esc(v.enlace)}" rel="noopener">${esc(v.credito)}</a>` : esc(v.credito)}</span></figcaption>` : "";
  $("#veras-figura").hidden = !v;
  if (enf) montarEnfoque($("#veras-figura"));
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
  $('[data-filtro="estado"]').innerHTML = ficha("estado", "", "Todas") + Object.entries(PLAN).map(([v, e]) => ficha("estado", v, e.texto)).join("");
  $('[data-filtro="grado"]').innerHTML = ficha("grado", "", "Todos") + grados.map((g) => ficha("grado", g, `${g}.°`)).join("");
  $('[data-filtro="tipo"]').innerHTML = ficha("tipo", "", "Todos") + tipos.map((t) => ficha("tipo", t, TIPO[t][1])).join("");
}

function pasa(p) {
  if (estado.materia && p.materia !== estado.materia) return false;
  if (estado.estado && p.estado !== estado.estado) return false;
  if (estado.grado && String(p.grado) !== estado.grado) return false;
  if (estado.tipo && p.tipo !== estado.tipo) return false;
  if (estado.texto) {
    const pajar = llano([p.titulo, p.materia, p.sep?.contenido, TIPO[p.tipo][0], p.descripcion, gradoTexto(p.grado), plan(p).texto, p.mes].join(" "));
    if (!estado.texto.split(/\s+/).every((t) => pajar.includes(t))) return false;
  }
  return true;
}

// Renglón del índice: ícono, nombre, descripción, «SEP · p. NN» y su estado (punto + texto, y el mes a la derecha si lo tiene). Al tocarlo se despliega el texto oficial.
function piezaMapa(p) {
  const ok = sepOk(p), s = p.sep || {}, e = plan(p);
  return `<li class="pieza-li"><details class="pieza">
    <summary aria-label="${esc(`${p.titulo}. ${p.descripcion} ${e.texto}${p.mes ? `, ${p.mes}` : ""}. ${ok ? `Programa SEP, página ${s.pagina}` : "Contenido SEP pendiente"}. Toca para ver el contenido.`)}">
      <span class="pieza-icono">${svg(ICONOS[p.id] || ICONOS[p.tipo])}</span>
      <span class="pieza-fila"><span class="pieza-nombre">${esc(p.titulo)}</span><span class="pieza-sep">${ok ? `SEP · p. ${s.pagina}` : "SEP · pendiente"}${svg(ICONOS.abajo)}</span></span>
      <span class="pieza-desc">${esc(p.descripcion)}</span>
      <span class="pieza-plan" data-plan="${e.clave}"><span class="pieza-plan-estado"><span class="punto"></span>${e.texto}</span>${p.mes ? `<span class="pieza-mes">${esc(p.mes)}</span>` : ""}</span>
    </summary>
    <div class="pieza-mas">
      <p class="sep">${ok ? `En el programa de la SEP: «${esc(s.contenido.replace(/\.$/, ""))}» <span class="sep-pagina">(p. ${s.pagina})</span>.` : "Contenido del programa de la SEP por verificar."}</p>
      <p class="pieza-meta">${e.texto}. ${esc(TIPO[p.tipo][0])} de ${esc(gradoTexto(p.grado))}.</p>
    </div>
  </details></li>`;
}

// Bajo el título: cuántas hay en cada estado, contadas del catálogo (sin filtros)
function pintarPlan() {
  const enCamino = datos.piezas.filter((p) => p.estado !== "listo");
  $("#plan-cuenta").textContent = Object.values(PLAN).map((e) => [enCamino.filter((p) => plan(p) === e).length, e])
    .filter(([n]) => n > 0).map(([n, e]) => `${n} ${e.cuenta[n === 1 ? 0 : 1]}`).join(" · ");
}

function pintar(destacada) {
  const visibles = datos.piezas.filter((p) => p !== destacada && pasa(p));
  const listos = visibles.filter((p) => p.estado === "listo");
  const pronto = visibles.filter((p) => p.estado !== "listo");

  $("#listos").hidden = listos.length === 0;
  $("#listos-lista").innerHTML = listos.map((p) => `<li><a class="tarjeta" href="${esc(RAIZ + p.ruta)}">
    ${p.miniatura ? `<img src="${esc(RAIZ + p.miniatura)}" alt="" loading="lazy" decoding="async">` : ""}
    <h3>${esc(p.titulo)}</h3><p>${esc(p.descripcion)}</p></a></li>`).join("");

  const todas = (materia) => estado.texto || estado.materia === materia || abiertas.has(materia);   // al buscar, al filtrar por esa materia o al pedirlo, se ven todas
  $("#mapa").innerHTML = datos.materias.map((m, i) => {
    const de = pronto.filter((p) => p.materia === m.nombre).sort(orden);
    if (!de.length) return "";
    return `<section class="ruta-materia" data-m="${llano(m.nombre)}" aria-labelledby="r-${llano(m.nombre)}">
      <div class="ruta-cabeza"><span class="ruta-num" aria-hidden="true">${i + 1}</span><h3 id="r-${llano(m.nombre)}">${esc(m.nombre)}</h3>
        <span class="ruta-grado">${esc(gradoTexto(m.grado))}</span></div>
      <ol class="ruta-lista">${(todas(m.nombre) ? de : de.slice(0, CORTE)).map(piezaMapa).join("")}</ol>
      ${de.length > CORTE && !(estado.texto || estado.materia === m.nombre) ? `<button type="button" class="ruta-mas" data-materia="${esc(m.nombre)}" aria-expanded="${abiertas.has(m.nombre)}">${abiertas.has(m.nombre) ? "Ver menos" : `Ver las ${de.length - CORTE} más de ${esc(m.nombre)}`}${svg(ICONOS.abajo)}</button>` : ""}</section>`;
  }).join("");

  const total = datos.piezas.filter((p) => p !== destacada).length;
  $("#vacio").hidden = visibles.length > 0;
  // «#cuenta» ya no se ve (el conteo está bajo el título); solo avisa al lector de pantalla al filtrar
  $("#cuenta").textContent = visibles.length === total ? `${pronto.length} piezas en camino` : `${visibles.length} de ${total} piezas`;
  document.querySelectorAll(".ficha-f").forEach((b) => b.setAttribute("aria-pressed", String(estado[b.dataset.grupo] === b.dataset.valor)));
}

function pintarFuente() {
  const f = datos.fuente;
  if (!f?.documento) return;
  $("#fuente").innerHTML = `Contenidos tomados de: ${esc(f.autor)}, <cite>${esc(f.documento)}</cite>, ${esc(f.edicion.toLowerCase())}. <a href="${esc(f.url)}" rel="noopener">Documento oficial (PDF)</a>.`;
}

// La barra es oscura mientras pasa sobre el escenario y clara sobre la página.
function observar() {
  if (!("IntersectionObserver" in window)) return;
  const barra = $(".barra");
  new IntersectionObserver(([e]) => { barra.dataset.tono = e.isIntersecting ? "oscuro" : "claro"; }, { rootMargin: `-${barra.offsetHeight}px 0px 0px 0px` }).observe($(".hero"));
}

try {
  datos = await (await fetch("catalogo.json")).json();
  pintarMarca(); mostrarFiltros();
  const destacada = pintarDestacado();
  pintarFiltros(); pintarPlan(); pintar(destacada); pintarFuente();
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".ficha-f");
    if (b) { estado[b.dataset.grupo] = b.dataset.valor; pintar(destacada); return; }
    const mas = e.target.closest(".ruta-mas");
    if (mas) { const m = mas.dataset.materia, abrir = !abiertas.has(m); abiertas[abrir ? "add" : "delete"](m); pintar(destacada);
      const nuevo = [...document.querySelectorAll(".ruta-mas")].find((x) => x.dataset.materia === m); nuevo?.focus({ preventScroll: abrir });
      if (!abrir) nuevo?.closest(".ruta-materia").scrollIntoView({ block: "nearest" }); return; }
    if (e.target.closest("#limpiar")) { Object.assign(estado, { materia: "", estado: "", grado: "", tipo: "", texto: "" }); $("#buscar").value = ""; pintar(destacada); }
  });
  $("#buscar").addEventListener("input", (e) => { estado.texto = llano(e.target.value.trim()); pintar(destacada); });
  observar();
} catch (err) {
  $("#plan-cuenta").textContent = "No se pudo cargar el catálogo.";
}
