// Direcciones de diseño de la Biblioteca: lógica común. Mismo contenido (../catalogo.json) para las tres;
// cada dirección aporta su index.html, su estilos.css y la figura del microscopio destacado.
//   montar({ figura(p, RAIZ) → html, listoEnMapa: bool, despues(datos) })
const RAIZ = "../../../../";          // raíz del repo desde plantilla/biblioteca/respaldo-direcciones/<x>/
const $ = (s) => document.querySelector(s);
export const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const llano = (t) => String(t ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
export const svg = (d) => `<svg class="svg-i" viewBox="0 0 20 20" aria-hidden="true" focusable="false">${d}</svg>`;

export const ICONOS = {
  "Biología": '<path d="M4 16C4 9 8 4 16 4c0 8-5 12-12 12z"/><path d="M4 16l7-7"/>',
  "Física": '<ellipse cx="10" cy="10" rx="8" ry="3.2"/><ellipse cx="10" cy="10" rx="8" ry="3.2" transform="rotate(60 10 10)"/><ellipse cx="10" cy="10" rx="8" ry="3.2" transform="rotate(120 10 10)"/>',
  "Química": '<path d="M8 3h4M8.5 3v5L4 16a1 1 0 0 0 .9 1.5h10.2A1 1 0 0 0 16 16l-4.5-8V3"/><path d="M6.3 13h7.4"/>',
  microscopio: '<path d="M11 3l3 1.5-3.5 7-3-1.5z"/><path d="M9 11.5l-1 2M5 17h10M7 17c0-2 1-3.5 3-3.5 2.5 0 4-1.5 4-4"/>',
  "microscopio-estereoscopico": '<path d="M6 3h3v5H6zM11 3h3v5h-3z"/><path d="M7.5 8v2.5h5V8M10 10.5V13M5 17h10M8 13h4v4H8z"/>',
  "aceite-inmersion": '<path d="M10 2.5C7.5 6.5 5 9.2 5 12.3a5 5 0 0 0 10 0C15 9.2 12.5 6.5 10 2.5Z"/><path d="M7.8 13a2.3 2.3 0 0 0 2.2 2.2"/>',
  cronometro: '<circle cx="10" cy="11.5" r="6"/><path d="M10 11.5V8M8 2.5h4M10 2.5v3M15 6l1.3-1.3"/>',
  altimetro: '<circle cx="10" cy="10" r="7"/><path d="M10 10l3.5-3.5M10 4v1.5M16 10h-1.5M4 10h1.5"/>',
  "caida-libre": '<path d="M4 8a6 4.5 0 0 1 12 0z"/><path d="M4 8l6 6 6-6M10 8v6"/><circle cx="10" cy="16" r="1.5"/>',
  balanza: '<path d="M10 3v13M6 17h8M4 6h12"/><path d="M4 6l-2 5h4zM16 6l-2 5h4z"/>',
  probeta: '<path d="M7.5 2.5h5M8.5 2.5v13a1.5 1.5 0 0 0 3 0v-13"/><path d="M8.5 9h3M6 17.5h8"/>',
  mechero: '<path d="M8 17h4M7.5 17l1-8h3l1 8"/><path d="M10 7c-1.5-1.2-1.5-2.8 0-4.5 1.5 1.700 1.5 3.300 0 4.500z"/>',
  flecha: '<path d="M5 10h10M11 6l4 4-4 4"/>',
  reloj: '<circle cx="10" cy="10" r="7"/><path d="M10 6v4l2.5 2"/>',
  abajo: '<path d="M6 8l4 4 4-4"/>',
};
const TIPO = { instrumento: "Instrumento", herramienta: "Herramienta", "lámina": "Lámina", reto: "Reto", actividad: "Actividad" };
const grado = (g) => `${g}.° de secundaria`;

function bloqueSep(p) {
  const s = p.sep || {};
  if (s.estado !== "verificado" || !s.contenido) return `<p class="sep"><span class="sep-etiqueta">Programa SEP · pendiente</span><span>Contenido por verificar.</span></p>`;
  return `<p class="sep"><span class="sep-etiqueta">Programa SEP · ${esc(p.materia)}</span><span>${esc(s.contenido)} <span class="sep-pagina">(p. ${s.pagina})</span></span></p>`;
}

export async function montar(op = {}) {
  const datos = await (await fetch("../../catalogo.json")).json();
  const estado = { materia: "", texto: "" };
  const marca = datos.marca || "";
  document.title = `Biblioteca · ${marca}`;
  document.querySelectorAll("[data-marca]").forEach((e) => { e.textContent = marca; });

  // pieza destacada
  const d = datos.piezas.find((x) => x.destacado && x.estado === "listo") || datos.piezas.find((x) => x.estado === "listo");
  $("#destacado").innerHTML = `<article class="heroe" aria-labelledby="heroe-t">
    <div class="heroe-figura">${op.figura ? op.figura(d, RAIZ) : ""}</div>
    <div class="heroe-texto">
      <p class="heroe-estado">Listo · ${esc(TIPO[d.tipo])} · ${esc(d.materia)}, ${esc(grado(d.grado))}</p>
      <h2 id="heroe-t">${esc(d.titulo)}</h2>
      <p class="heroe-desc">${esc(d.descripcion)}</p>
      ${bloqueSep(d)}
      <a class="boton-abrir" href="${esc(RAIZ + d.ruta)}">Abrir ${esc(d.titulo.replace(/^El /, "el "))}${svg(ICONOS.flecha)}</a>
    </div></article>`;

  // filtro de materia
  const ficha = (valor, texto, icono) => `<button type="button" class="ficha-f" data-valor="${esc(valor)}" data-m="${llano(valor)}" aria-pressed="${estado.materia === valor}">${icono ? svg(icono) : ""}${esc(texto)}</button>`;
  $("#filtro-materia").innerHTML = ficha("", "Todas") + datos.materias.map((m) => ficha(m.nombre, m.nombre, ICONOS[m.nombre])).join("");

  const pasa = (p) => {
    if (estado.materia && p.materia !== estado.materia) return false;
    if (!estado.texto) return true;
    const pajar = llano([p.titulo, p.materia, p.sep?.contenido, TIPO[p.tipo], p.descripcion, grado(p.grado)].join(" "));
    return estado.texto.split(/\s+/).every((t) => pajar.includes(t));
  };
  const pieza = (p) => {
    if (p.estado === "listo") return `<li class="pieza-li"><a class="pieza pieza--lista" href="${esc(RAIZ + p.ruta)}">
      <span class="pieza-icono">${svg(ICONOS[p.id] || ICONOS.microscopio)}</span>
      <span class="pieza-fila"><span class="pieza-nombre">${esc(p.titulo)}</span><span class="pieza-sep">Listo${svg(ICONOS.flecha)}</span></span>
      <span class="pieza-desc">Ya puedes abrirlo.</span></a></li>`;
    const s = p.sep || {}, ok = s.estado === "verificado" && s.contenido;
    return `<li class="pieza-li"><details class="pieza">
      <summary aria-label="${esc(`${p.titulo}. ${p.descripcion} Próximamente. ${ok ? `Programa SEP, página ${s.pagina}` : "Contenido SEP pendiente"}. Toca para ver el contenido.`)}">
        <span class="pieza-icono">${svg(ICONOS[p.id] || ICONOS.microscopio)}</span>
        <span class="pieza-fila"><span class="pieza-nombre">${esc(p.titulo)}</span><span class="pieza-sep">${ok ? `SEP · p. ${s.pagina}` : "SEP · pendiente"}${svg(ICONOS.abajo)}</span></span>
        <span class="pieza-desc">${esc(p.descripcion)}</span>
      </summary>
      <div class="pieza-mas"><p class="pieza-meta">${svg(ICONOS.reloj)}Próximamente · ${esc(TIPO[p.tipo])} · ${esc(grado(p.grado))}</p>${bloqueSep(p)}</div>
    </details></li>`;
  };
  const pintar = () => {
    const base = datos.piezas.filter((p) => op.listoEnMapa || p.estado !== "listo");
    const visibles = base.filter(pasa);
    $("#mapa").innerHTML = datos.materias.map((m, i) => {
      const de = visibles.filter((p) => p.materia === m.nombre);
      if (!de.length) return "";
      const pronto = de.filter((p) => p.estado !== "listo").length;
      return `<section class="materia" data-m="${llano(m.nombre)}" aria-labelledby="m-${i}">
        <header class="materia-cabeza"><span class="materia-icono">${svg(ICONOS[m.nombre])}</span>
          <span class="materia-num">${i + 1}</span><h3 id="m-${i}">${esc(m.nombre)}</h3>
          <span class="materia-grado">${esc(grado(m.grado))}</span><span class="materia-cuenta">${pronto} en camino</span></header>
        <ul class="piezas">${de.map(pieza).join("")}</ul></section>`;
    }).join("");
    const enCamino = visibles.filter((p) => p.estado !== "listo").length, total = base.filter((p) => p.estado !== "listo").length;
    $("#vacio").hidden = visibles.length > 0;
    $("#cuenta").textContent = enCamino === total ? `${total} piezas en camino` : `${enCamino} de ${total} piezas`;
    document.querySelectorAll(".ficha-f").forEach((b) => b.setAttribute("aria-pressed", String(estado.materia === b.dataset.valor)));
  };
  pintar();
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".ficha-f");
    if (b) { estado.materia = b.dataset.valor; pintar(); return; }
    if (e.target.closest("#limpiar")) { estado.materia = ""; estado.texto = ""; $("#buscar").value = ""; pintar(); }
  });
  $("#buscar").addEventListener("input", (e) => { estado.texto = llano(e.target.value.trim()); pintar(); });

  const f = datos.fuente;
  $("#fuente").innerHTML = `Contenidos tomados de: ${esc(f.autor)}, <cite>${esc(f.documento)}</cite>, ${esc(f.edicion.toLowerCase())}. ${esc(f.plan)}. <a href="${esc(f.url)}" rel="noopener">Documento oficial (PDF)</a>.`;
  op.despues?.(datos);
  document.documentElement.dataset.listo = "1";
}
