// Mapa curricular: arma la página desde ../curriculo.json (los Contenidos y procesos oficiales, con página, y sus
// relaciones con las piezas) y ../catalogo.json (las piezas y su estado). Nada se escribe aquí a mano:
//   · estado de cada contenido: «cubierto» si una de sus piezas principales está lista (las de apoyo se muestran,
//     pero no cuentan), «en camino» si tiene piezas pero ninguna principal lista, «sin pieza» si no tiene;
//   · resumen: «X de Y contenidos cubiertos o en camino», contado de esos estados;
//   · cada contenido lleva su página, sus piezas (con la frase de cómo) y, plegados, sus procesos de desarrollo de
//     aprendizaje; el proceso que una pieza atiende de forma directa lo dice.
// Al imprimir se despliegan todos los procesos. «#pieza=<id>» en la dirección lleva al contenido principal de esa pieza.
const RAIZ = "../../../";
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const llano = (t) => String(t ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const ESTADO = {
  cubierto: { texto: "Cubierto", uno: "cubierto", varios: "cubiertos", que: "ya se puede probar una pieza principal que lo trabaja." },
  "en camino": { texto: "En camino", uno: "en camino", varios: "en camino", que: "tiene piezas, pero ninguna principal se puede probar todavía." },
  "sin pieza": { texto: "Sin pieza", uno: "sin pieza", varios: "sin pieza", que: "todavía no hay pieza para este contenido." },
};
const PIEZA = { listo: "se puede probar", "en desarrollo": "en desarrollo", "en diseño": "en diseño", planeado: "planeada" };
const clave = (e) => e.replace(" ", "-");

try {
  const [cur, cat] = await Promise.all(["../curriculo.json", "../catalogo.json"].map(async (u) => (await fetch(u)).json()));
  const pieza = (id) => cat.piezas.find((p) => p.id === id);
  const estadoDe = (c) => !c.piezas.length ? "sin pieza" : c.piezas.some((r) => r.tipo === "principal" && pieza(r.id)?.estado === "listo") ? "cubierto" : "en camino";
  const todos = cur.materias.flatMap((m) => m.contenidos);
  const cuenta = (lista) => Object.fromEntries(Object.keys(ESTADO).map((e) => [e, lista.filter((c) => estadoDe(c) === e).length]));
  const total = cuenta(todos), conPieza = total.cubierto + total["en camino"];
  const pda = todos.reduce((s, c) => s + c.procesos.length, 0);
  const pdaAtendidos = todos.reduce((s, c) => s + new Set(c.piezas.flatMap((r) => r.procesos)).size, 0);
  const m = cat.marca || "", f = cur.fuente || {};

  document.title = `Mapa curricular${m ? " · " + m : ""}`;
  document.querySelectorAll("[data-marca]").forEach((e) => { e.textContent = m; });
  $(".marca").setAttribute("aria-label", `${m}, Biblioteca`);
  $("#m-linea").textContent = `${cur.campo} · Secundaria`;
  $("#m-resumen").textContent = `${conPieza} de ${todos.length} contenidos cubiertos o en camino`;
  $("#m-desglose").textContent = Object.entries(total).map(([e, n]) => `${n} ${ESTADO[e][n === 1 ? "uno" : "varios"]}`).join(" · ") +
    `. De los ${pda} procesos de desarrollo de aprendizaje, las piezas atienden de forma directa ${pdaAtendidos}.`;
  $("#m-leyenda").innerHTML = Object.entries(ESTADO).map(([e, d]) => `<li data-estado="${clave(e)}"><span class="punto"></span><span><b>${d.texto}:</b> ${d.que}</span></li>`).join("");
  $("#m-fuente").innerHTML = `Contenidos y procesos copiados sin cambios de: ${esc(f.autor)}, <cite>${esc(f.documento)}</cite>, ${esc(f.edicion.toLowerCase())}, pp. ${esc(f.paginas.replace("-", "–"))}. Cada uno lleva su página.`;
  $("#fuente").innerHTML = `Contenidos tomados de: ${esc(f.autor)}, <cite>${esc(f.documento)}</cite>, ${esc(f.edicion.toLowerCase())}. <a href="${esc(f.url)}" rel="noopener">Documento oficial (PDF)</a>.`;
  $("#m-saltos").innerHTML = cur.materias.map((x) => `<a class="ficha-f" data-m="${llano(x.nombre)}" href="#m-${llano(x.nombre)}">${esc(x.nombre)} · ${x.grado}.°</a>`).join("");

  const piezaHTML = (r) => {
    const p = pieza(r.id), lista = p.estado === "listo" && p.ruta;
    return `<li class="mapac-pieza" data-tipo="${r.tipo}"><span class="mapac-pieza-nombre">${lista ? `<a href="${esc(RAIZ + p.ruta)}">${esc(p.titulo)}</a>` : esc(p.titulo)}</span>
      <span class="mapac-pieza-estado">${PIEZA[p.estado] || esc(p.estado)}${r.tipo === "apoyo" ? " · de apoyo" : ""}</span>
      <span class="mapac-pieza-como">${esc(r.como)}</span></li>`;
  };
  const contenidoHTML = (c) => {
    const e = estadoDe(c), n = c.procesos.length;
    const quien = (i) => c.piezas.filter((r) => r.procesos.includes(i + 1)).map((r) => pieza(r.id).titulo);
    return `<li class="mapac-contenido" id="${c.id}" data-estado="${clave(e)}">
      <p class="mapac-estado"><span class="punto"></span>${ESTADO[e].texto}</p>
      <p class="mapac-pagina">p. ${c.pagina}</p>
      <h3>${esc(c.contenido)}</h3>
      ${c.piezas.length ? `<ul class="mapac-piezas" aria-label="Piezas de la Biblioteca">${c.piezas.map(piezaHTML).join("")}</ul>` : ""}
      <details class="mapac-procesos"><summary>${n} ${n === 1 ? "proceso" : "procesos"} de desarrollo de aprendizaje</summary>
        <ol>${c.procesos.map((p, i) => `<li><span>${esc(p.texto)}${p.pagina !== c.pagina ? ` <span class="sep-pagina">(p. ${p.pagina})</span>` : ""}</span>${quien(i).length ? `<span class="mapac-atiende">Lo atiende: ${esc(quien(i).join(", "))}.</span>` : ""}</li>`).join("")}</ol>
      </details></li>`;
  };
  $("#m-materias").innerHTML = cur.materias.map((x, i) => {
    const t = cuenta(x.contenidos), con = t.cubierto + t["en camino"];
    return `<section class="mapac-materia" id="m-${llano(x.nombre)}" data-m="${llano(x.nombre)}" aria-labelledby="t-${llano(x.nombre)}">
      <div class="mapac-materia-cabeza"><span class="ruta-num" aria-hidden="true">${i + 1}</span><h2 id="t-${llano(x.nombre)}">${esc(x.nombre)}</h2>
        <p class="mapac-materia-dato">${x.grado}.° de secundaria · pp. ${x.paginas.join("–")}</p>
        <p class="mapac-materia-cuenta">${con} de ${x.contenidos.length} cubiertos o en camino</p></div>
      <ol class="mapac-lista">${x.contenidos.map(contenidoHTML).join("")}</ol></section>`;
  }).join("");

  // imprimir: todos los procesos desplegados (y como estaban, al terminar)
  let antes = null;
  const abre = () => { if (antes) return; antes = [...document.querySelectorAll(".mapac-procesos")].map((d) => d.open); document.querySelectorAll(".mapac-procesos").forEach((d) => { d.open = true; }); };
  const cierra = () => { if (!antes) return; document.querySelectorAll(".mapac-procesos").forEach((d, i) => { d.open = antes[i]; }); antes = null; };
  addEventListener("beforeprint", abre); addEventListener("afterprint", cierra);
  matchMedia("print").addEventListener("change", (e) => (e.matches ? abre() : cierra()));
  if (matchMedia("print").matches) abre();
  $("#m-imprimir").addEventListener("click", () => print());
  $("#m-url").textContent = `Mapa curricular, en línea: ${location.origin}${location.pathname}`;

  // «#pieza=<id>»: va al contenido principal de esa pieza y despliega sus procesos
  const ir = () => {
    const id = decodeURIComponent(location.hash.slice(1)), pz = id.startsWith("pieza=") ? id.slice(6) : "";
    // una pieza puede ser principal de dos contenidos: se va al de su «sep»
    const c = pz ? todos.find((x) => x.piezas.some((r) => r.id === pz && r.tipo === "principal") && x.contenido === pieza(pz)?.sep?.contenido) : todos.find((x) => x.id === id);
    if (!c) return;
    const el = document.getElementById(c.id);
    el.querySelector("details").open = true; el.dataset.senalado = "";
    el.scrollIntoView({ block: "start", behavior: "instant" });
  };
  ir(); addEventListener("hashchange", ir);
} catch (err) {
  $("#m-resumen").textContent = "No se pudo cargar el mapa.";
}
