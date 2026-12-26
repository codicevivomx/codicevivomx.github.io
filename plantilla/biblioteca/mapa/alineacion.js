// Hoja de alineación con la SEP, una por grado (idea tomada de Labster: docs/competencia.md). Nada se escribe aquí a
// mano: sale de ../curriculo.json (contenidos y procesos oficiales, con página, y sus piezas) y ../catalogo.json.
// Estado de cada contenido, contado con la regla del mapa («cubierto» = una pieza principal lista):
//   · «Listo»: una pieza principal suya está lista (se abre hoy);
//   · «En camino»: ninguna principal lista, pero una ya está en desarrollo o tiene mes estimado en el catálogo;
//   · «Falta»: su pieza solo está diseñada o planeada, sin fecha (o no tiene pieza).
// Procesos: los que hoy atiende una pieza lista van con su número y el comienzo del texto oficial; los que atenderá
// una pieza que aún no está, solo con su número (así cada grado cabe en una carta a 11 pt). El texto completo está en
// la página indicada y en el mapa. ?grado=N deja solo esa hoja; «Imprimir» imprime solo la suya.
const RAIZ = "../../../";
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const llano = (t) => String(t ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const PALABRAS = 6;   // comienzo del proceso oficial que cabe en la hoja
const comienzo = (t) => { const p = t.split(/\s+/); return p.length <= PALABRAS ? t : p.slice(0, PALABRAS).join(" ").replace(/[,;:.]$/, "") + "…"; };
const y = (l) => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " y " + l.at(-1);
const ESTADO = {
  listo: { texto: "Se puede probar", varios: "se pueden probar", que: "ya abre." },
  "en-camino": { texto: "En camino", varios: "en camino", que: "en pruebas o con mes estimado." },
  falta: { texto: "Falta", varios: "faltan", que: "diseñada o planeada, sin fecha." },
};
const PIEZA = { listo: "se puede probar", "en desarrollo": "en pruebas", "en diseño": "en diseño", planeado: "planeada" };

try {
  const [cur, cat] = await Promise.all(["../curriculo.json", "../catalogo.json"].map(async (u) => (await fetch(u)).json()));
  const pieza = (id) => cat.piezas.find((p) => p.id === id);
  const lista = (r) => pieza(r.id)?.estado === "listo";
  const prin = (c) => c.piezas.filter((r) => r.tipo === "principal");
  const estadoDe = (c) => prin(c).some(lista) ? "listo"
    : prin(c).some((r) => pieza(r.id)?.estado === "en desarrollo" || pieza(r.id)?.mes) ? "en-camino" : "falta";
  // qué piezas se nombran: si está listo, las listas (principales y de apoyo); si no, las principales y las de apoyo ya listas
  const muestra = (c) => estadoDe(c) === "listo" ? c.piezas.filter(lista) : c.piezas.filter((r) => r.tipo === "principal" || lista(r));
  const m = cat.marca || "", f = cur.fuente || {};
  const q = new URLSearchParams(location.search), solo = +q.get("grado");
  const materias = cur.materias.filter((x) => !solo || x.grado === solo);
  const hoy = new Date().toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });

  document.title = `Alineación con el programa de la SEP${m ? " · " + m : ""}`;
  document.querySelectorAll("[data-marca]").forEach((e) => { e.textContent = m; });
  $(".marca").setAttribute("aria-label", `${m}, Biblioteca`);
  $("#a-grados").innerHTML = cur.materias.map((x) => `<a class="ficha-f" data-m="${llano(x.nombre)}" href="?grado=${x.grado}"${x.grado === solo ? ' aria-current="page"' : ""}>${esc(x.nombre)} · ${x.grado}.°</a>`).join("")
    + (solo ? `<a class="ficha-f" href="alineacion.html">Los tres grados</a>` : "");

  const piezaHTML = (r) => {
    const p = pieza(r.id), abre = p.estado === "listo" && p.ruta;
    return `<li data-tipo="${r.tipo}">${abre ? `<a href="${esc(RAIZ + p.ruta)}">${esc(p.titulo)}</a>` : esc(p.titulo)}<span class="alin-pieza-dato">${r.tipo === "apoyo" ? "apoyo" + (p.estado === "listo" ? "" : ", " + PIEZA[p.estado]) : p.estado !== "listo" && p.mes ? esc(p.mes) : PIEZA[p.estado]}</span></li>`;
  };
  const filaHTML = (c, i) => {
    const e = estadoDe(c), rs = muestra(c), N = c.procesos.length, orden = (l) => [...new Set(l)].sort((a, b) => a - b);
    const hoy = orden(rs.filter(lista).flatMap((r) => r.procesos)), luego = orden(rs.filter((r) => !lista(r)).flatMap((r) => r.procesos)).filter((n) => !hoy.includes(n));
    const proc = (hoy.length ? `<span class="alin-proc-t">Atiende hoy ${hoy.length} de ${N}:</span> ${hoy.map((n) => { const p = c.procesos[n - 1]; return `<span class="alin-p" data-n="${n}"><b>${n}.</b> <q>${esc(comienzo(p.texto))}</q>${p.pagina !== c.pagina ? ` (p. ${p.pagina})` : ""}</span>`; }).join(" ")}` : "")
      + (luego.length ? `${hoy.length ? " " : ""}<span class="alin-proc-t">${hoy.length ? "Con su pieza, además" : "Con su pieza"}: ${luego.length === 1 ? "proceso" : "procesos"} ${y(luego)} de ${N}.</span>` : "")
      || `<span class="alin-proc-t">El contenido en general.</span>`;
    return `<tr data-estado="${e}" data-id="${c.id}">
      <td class="alin-num">${i + 1}</td>
      <td><span class="alin-contenido">${esc(c.contenido)}</span> <span class="alin-pag">p. ${c.pagina}</span> <span class="alin-proc">${proc}</span></td>
      <td><p class="alin-estado"><span class="punto"></span>${ESTADO[e].texto}</p><ul class="alin-piezas">${rs.map(piezaHTML).join("")}</ul></td></tr>`;
  };
  $("#a-hojas").innerHTML = materias.map((x) => {
    const n = Object.fromEntries(Object.keys(ESTADO).map((e) => [e, x.contenidos.filter((c) => estadoDe(c) === e).length]));
    return `<section class="alin-hoja" id="g-${x.grado}" data-grado="${x.grado}" data-m="${llano(x.nombre)}" aria-labelledby="t-${x.grado}">
      <header class="alin-hoja-cabeza">
        <p class="alin-linea"><span data-marca>${esc(m)}</span> · ${esc(cur.campo)} · Alineación con el programa de la SEP</p>
        <div class="alin-titulo"><h2 id="t-${x.grado}">${esc(x.nombre)}, ${x.grado}.° de secundaria</h2>
        <p class="alin-resumen"><b>${n.listo} de ${x.contenidos.length} con pieza para probar</b> · ${n["en-camino"]} en camino · ${n.falta} ${n.falta === 1 ? "falta" : ESTADO.falta.varios}</p></div>
        <ul class="alin-leyenda">${Object.entries(ESTADO).map(([e, d]) => `<li data-estado="${e}"><span class="punto"></span><span><b>${d.texto}:</b> ${d.que}</span></li>`).join("")}</ul>
      </header>
      <div class="alin-caja"><table class="alin-tabla">
        <colgroup><col class="c-num"><col class="c-contenido"><col class="c-pieza"></colgroup>
        <thead><tr><th scope="col" class="alin-num">#</th><th scope="col">Contenido del programa y procesos que atiende (comienzo del texto oficial)</th><th scope="col">Estado y pieza</th></tr></thead>
        <tbody>${x.contenidos.map(filaHTML).join("")}</tbody>
      </table></div>
      <footer class="alin-pie">
        <p>Contenidos y procesos copiados sin cambios de <cite>${esc(f.documento)}</cite> (SEP, ${esc((f.edicion.match(/\d{4}/) || [""])[0])}), pp. ${x.paginas.join("–")}; texto completo en cada página. Qué pieza atiende qué proceso es propuesta nuestra.
 <span data-marca>${esc(m)}</span>, estado al ${esc(hoy)}: <span class="alin-url">${esc((cat.sitio || location.origin + "/") + "plantilla/biblioteca/mapa/alineacion.html")}?grado=${x.grado}</span></p>
      </footer>
      <p class="alin-imprimir-fila"><button type="button" class="alin-imprimir" data-grado="${x.grado}">Imprimir la hoja de ${x.grado}.°</button></p>
    </section>`;
  }).join("") || `<p>No hay ese grado.</p>`;

  // imprimir una sola hoja: se esconden las otras mientras dura la impresión
  document.querySelectorAll(".alin-imprimir").forEach((b) => b.addEventListener("click", () => {
    document.documentElement.dataset.imprime = b.dataset.grado;
    print();
  }));
  addEventListener("afterprint", () => { delete document.documentElement.dataset.imprime; });
  document.documentElement.dataset.lista = "";
} catch (err) {
  $("#a-hojas").textContent = "No se pudo cargar la hoja.";
  document.documentElement.dataset.lista = "";
}
