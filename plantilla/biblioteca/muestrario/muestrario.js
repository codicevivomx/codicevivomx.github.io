// Muestrario de tipografías: pinta la portada de la Biblioteca (encabezado, bloque del microscopio y los tres primeros
// renglones de «Lo que viene») con el mismo contenido de ../catalogo.json. La tipografía la pone cada vN/index.html.
const RAIZ = "../../../../";
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const llano = (t) => String(t ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const svg = (d) => `<svg class="svg-i" viewBox="0 0 20 20" aria-hidden="true" focusable="false">${d}</svg>`;
const ICONOS = {
  "microscopio-estereoscopico": '<path d="M6 3h3v5H6zM11 3h3v5h-3z"/><path d="M7.5 8v2.5h5V8M10 10.5V13M5 17h10M8 13h4v4H8z"/>',
  "laminillas-nuevas": '<rect x="2.5" y="7" width="15" height="6" rx="1"/><circle cx="10" cy="10" r="1.8"/><path d="M5 7V5.5M15 7V5.5"/>',
  cronometro: '<circle cx="10" cy="11.5" r="6"/><path d="M10 11.5V8M8 2.5h4M10 2.5v3M15 6l1.3-1.3"/>',
};
const grado = (g) => `${g}.° de secundaria`;

const datos = await (await fetch("../../catalogo.json")).json();
document.title = `${document.documentElement.dataset.muestra} · Muestrario · ${datos.marca}`;
document.querySelectorAll("[data-marca]").forEach((e) => { e.textContent = datos.marca; });

const p = datos.piezas.find((x) => x.destacado), v = p.vista;
$("#destacado").innerHTML = `<article class="destacada">
  <div class="destacada-figuras">
    <figure class="fig fig-modelo"><img src="${esc(RAIZ + p.miniatura)}" alt="${esc(p.titulo)}" width="720" height="1008" decoding="async">
      <figcaption><span class="fig-num">Fig. 1</span>${esc(p.titulo)}.</figcaption></figure>
    <figure class="fig fig-vista"><span class="ocular"><img src="${esc(RAIZ + v.imagen)}" alt="" width="1600" height="902" decoding="async"></span>
      <figcaption><span class="fig-num">Fig. 2</span>${esc(v.pie)}<span class="credito"><a href="${esc(v.enlace)}" rel="noopener">${esc(v.credito)}</a></span></figcaption></figure>
  </div>
  <div class="destacada-texto">
    <h2>${esc(p.titulo)}</h2>
    <p class="destacada-desc">${esc(p.descripcion)}</p>
    <p class="destacada-sep">${esc(p.materia)}, ${esc(grado(p.grado))}. En el programa de la SEP: «${esc(p.sep.contenido.replace(/\.$/, ""))}» <span class="sep-pagina">(p. ${p.sep.pagina})</span>.</p>
    <a class="boton-abrir" href="${esc(RAIZ + p.ruta)}">Abrir ${esc(p.titulo.replace(/^El /, "el "))}</a>
  </div></article>`;

// los tres primeros renglones del índice
const tres = datos.piezas.filter((x) => x.estado !== "listo").slice(0, 3);
$("#mapa").innerHTML = datos.materias.map((m, i) => {
  const de = tres.filter((x) => x.materia === m.nombre);
  if (!de.length) return "";
  return `<section class="ruta-materia" data-m="${llano(m.nombre)}">
    <div class="ruta-cabeza"><span class="ruta-num" aria-hidden="true">${i + 1}</span><h3>${esc(m.nombre)}</h3><span class="ruta-grado">${esc(grado(m.grado))}</span></div>
    <ol>${de.map((x) => `<li class="pieza-li"><div class="pieza"><span class="pieza-icono">${svg(ICONOS[x.id])}</span>
      <span class="pieza-fila"><span class="pieza-nombre">${esc(x.titulo)}</span><span class="pieza-sep">SEP · p. ${x.sep.pagina}</span></span>
      <span class="pieza-desc">${esc(x.descripcion)}</span></div></li>`).join("")}</ol></section>`;
}).join("");
document.documentElement.dataset.listo = "1";
