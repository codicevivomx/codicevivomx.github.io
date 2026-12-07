// Presentación para la DGEST: llena la página con números calculados de ../curriculo.json (Contenidos y procesos
// oficiales y sus relaciones con las piezas), ../catalogo.json (las piezas y su estado) y ../propuestas.json (las piezas
// propuestas que aún no están en el catálogo). Ningún número se escribe a mano: si cambia el catálogo, cambia la página.
//   · estado de cada contenido, igual que en el mapa: «cubierto» si alguna de sus piezas está lista, «en camino» si
//     tiene piezas pero ninguna lista, «sin pieza» si no tiene;
//   · etapas: hoy → con las piezas en camino ya listas → con las piezas propuestas;
//   · «nuevos» de una propuesta: contenidos que hoy no tienen pieza y que ninguna propuesta anterior sumó.
// Lo que no se sabe (datos del problema, piloto) está escrito en el HTML como «[dato por confirmar]» o «[por definir]».
const RAIZ = "../../../";
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const llano = (t) => String(t ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const pl = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const lista = (a) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " y " + a.at(-1);
const PIEZA = { listo: "lista", "en desarrollo": "en desarrollo", "en diseño": "en diseño", planeado: "planeada" };
const REAL = { "sí": "Instrumento real de laboratorio escolar", "no": "No es un instrumento", "poco común": "Instrumento real, pero poco común en secundarias" };

try {
  const [cur, cat, pro] = await Promise.all(["../curriculo.json", "../catalogo.json", "../propuestas.json"].map(async (u) => (await fetch(u)).json()));
  const pieza = (id) => cat.piezas.find((p) => p.id === id);
  const estadoDe = (c) => !c.piezas.length ? "sin pieza" : c.piezas.some((r) => pieza(r.id)?.estado === "listo") ? "cubierto" : "en camino";
  const todos = cur.materias.flatMap((m) => m.contenidos.map((c) => ({ ...c, materia: m.nombre, grado: m.grado })));
  const cont = (id) => todos.find((c) => c.id === id);
  const N = todos.length;
  const hoy = { cubierto: 0, "en camino": 0, "sin pieza": 0 }; todos.forEach((c) => hoy[estadoDe(c)]++);
  const conPieza = hoy.cubierto + hoy["en camino"];
  const pda = todos.reduce((s, c) => s + c.procesos.length, 0);
  const pdaExp = todos.reduce((s, c) => s + c.procesos.filter((p) => /experiment/i.test(p.texto)).length, 0);

  // propuestas, en orden: cuáles contenidos suman que antes no tenían pieza
  const ya = new Set(todos.filter((c) => c.piezas.length).map((c) => c.id));
  let conLab = conPieza;   // cuántos contenidos tendrían pieza al terminar las piezas de laboratorio (antes de las actividades)
  const propuestas = pro.piezas.map((p) => {
    const nuevos = p.contenidos.map((x) => x.id).filter((id) => !ya.has(id));
    nuevos.forEach((id) => ya.add(id));
    if (p.tipo !== "actividad") conLab = ya.size;
    return { ...p, nuevos };
  });
  const conPropuestas = ya.size;
  const deLab = propuestas.filter((p) => p.tipo !== "actividad"), actividades = propuestas.filter((p) => p.tipo === "actividad");
  const enCamino = cat.piezas.filter((p) => p.estado !== "listo");
  const listas = cat.piezas.filter((p) => p.estado === "listo" && p.ruta);
  const m = cat.marca || "", f = cur.fuente || {};

  document.title = `Presentación para la DGEST${m ? " · " + m : ""}`;
  document.querySelectorAll("[data-marca]").forEach((e) => { e.textContent = m; });
  $(".marca").setAttribute("aria-label", `${m}, Biblioteca`);
  const materias = lista(cur.materias.map((x) => x.nombre));
  $("#d-resumen").textContent = `${m} es una biblioteca de instrumentos de laboratorio de secundaria que se manejan en el celular como los reales, sin registro. ` +
    `Hoy tiene piezas listas o en camino para ${conPieza} de los ${N} contenidos de ${materias} del programa de la SEP; con las ${propuestas.length} propuestas (${pl(deLab.length, "pieza de laboratorio", "piezas de laboratorio")} y ${pl(actividades.length, "actividad", "actividades")}) serían ${conPropuestas} de ${N}.`;

  // 1. el problema: lo único con número es lo que pide el programa, contado en el texto oficial
  $("#d-experimentar").textContent = `El programa de la SEP pide trabajo práctico: de los ${pda} procesos de desarrollo de aprendizaje de ${materias} en secundaria, ${pdaExp} piden de forma expresa experimentar o hacer actividades experimentales.`;

  // 2. la solución: lo que ya está listo, con sus datos del catálogo
  $("#d-listos").innerHTML = `<h3>${listas.length === 1 ? "Ya está listo" : "Ya están listos"}</h3><ul class="dg-listos">` + listas.map((p) =>
    `<li data-m="${llano(p.materia)}"><p class="dg-pieza"><span class="punto"></span><a href="${esc(RAIZ + p.ruta)}">Abrir ${esc(p.titulo.replace(/^El /, "el ").replace(/^La /, "la "))}</a> <span class="dg-menor">${esc(p.materia)} · ${p.grado}.° de secundaria</span></p>
      <p class="dg-menor">${esc((p.datos || []).map((d) => `${d.valor} ${d.unidad}`).join(" · "))}</p>
      <p class="dg-menor">Contenido de la SEP: «${esc(p.sep.contenido.replace(/\.$/, ""))}» <span class="sep-pagina">(p. ${p.sep.pagina})</span></p>
      <span class="dg-url" data-url="${esc(RAIZ + p.ruta)}"></span></li>`).join("") + "</ul>";

  // 3. alineación con la SEP: el resumen del mapa
  $("#d-mapa-resumen").textContent = `${conPieza} de ${N} contenidos cubiertos o en camino`;
  $("#d-mapa-desglose").textContent = `${pl(hoy.cubierto, "cubierto", "cubiertos")}, ${hoy["en camino"]} en camino y ${hoy["sin pieza"]} sin pieza, de los ${N} contenidos de ${cur.campo} para secundaria (${lista(cur.materias.map((x) => `${x.nombre} de ${x.grado}.°`))}).`;
  $("#d-materias tbody").innerHTML = cur.materias.map((x) => {
    const con = x.contenidos.filter((c) => c.piezas.length).length;
    return `<tr data-m="${llano(x.nombre)}"><th scope="row"><span class="punto"></span>${esc(x.nombre)} · ${x.grado}.°</th><td>${x.contenidos.length}</td><td>${con}</td><td>${x.contenidos.length - con}</td></tr>`;
  }).join("") + `<tr class="dg-total"><th scope="row">Total</th><td>${N}</td><td>${conPieza}</td><td>${hoy["sin pieza"]}</td></tr>`;
  $("#d-fuente").innerHTML = `Contenidos y procesos tomados sin cambios de: ${esc(f.autor)}, <cite>${esc(f.documento)}</cite>, ${esc(f.edicion.toLowerCase())}, pp. ${esc(f.paginas.replace("-", "–"))}.`;
  $("#fuente").innerHTML = `Contenidos tomados de: ${esc(f.autor)}, <cite>${esc(f.documento)}</cite>, ${esc(f.edicion.toLowerCase())}. <a href="${esc(f.url)}" rel="noopener">Documento oficial (PDF)</a>.`;

  // 4. plan: etapas, piezas en camino y propuestas
  $("#d-plan-resumen").textContent = `De ${conPieza} a ${conPropuestas} de ${N} contenidos.`;
  $("#d-etapas tbody").innerHTML = [
    ["Hoy", hoy.cubierto, hoy["en camino"], hoy["sin pieza"]],
    [`Con las ${pl(enCamino.length, "pieza en camino ya lista", "piezas en camino ya listas")}`, conPieza, 0, N - conPieza],
    [`Además, con las ${pl(deLab.length, "pieza de laboratorio propuesta", "piezas de laboratorio propuestas")}`, conPieza, conLab - conPieza, N - conLab],
    [`Y con las ${pl(actividades.length, "actividad propuesta", "actividades propuestas")}`, conPieza, conPropuestas - conPieza, N - conPropuestas],
  ].map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("");

  $("#d-camino-titulo").textContent = `En camino: ${pl(enCamino.length, "pieza", "piezas")} del catálogo`;
  $("#d-camino").innerHTML = enCamino.map((p) => {
    const c = todos.find((x) => x.contenido === p.sep.contenido);
    return `<li data-m="${llano(p.materia)}" data-plan="${llano(p.estado).replace(" ", "-")}"><span class="dg-pieza"><span class="punto"></span>${esc(p.titulo)}</span>
      <span class="dg-menor">${esc(p.materia)} · ${p.grado}.° · ${PIEZA[p.estado] || esc(p.estado)}${p.mes ? " · " + esc(p.mes) : ""}${c ? ` · contenido de la p. ${c.pagina}` : ""}</span></li>`;
  }).join("");

  $("#d-propuestas-titulo").textContent = `Propuestas: ${pl(deLab.length, "pieza de laboratorio", "piezas de laboratorio")} y ${pl(actividades.length, "actividad", "actividades")}, en orden`;
  $("#d-propuestas").innerHTML = propuestas.map((p) => `<li data-tipo="${esc(p.tipo)}">
      <p class="dg-pieza">${esc(p.titulo)}</p>
      <p class="dg-menor dg-clase">${p.tipo === "actividad" ? `Actividad, no instrumento: ${esc(p.formato.toLowerCase())}.` : `${esc(REAL[p.real] || p.real)}.${p.realNota ? " " + esc(p.realNota) : ""}`}</p>
      ${p.reutiliza?.length ? `<p class="dg-menor dg-reusa">Aprovecha ${p.reutiliza.length === 1 ? "una pieza" : "piezas"} del catálogo: ${esc(lista(p.reutiliza.map((r) => pieza(r.id)?.titulo || r.id)))}.</p>` : ""}
      <p class="dg-suma">${p.nuevos.length ? "Suma " + pl(p.nuevos.length, "contenido", "contenidos") : "No suma contenidos; atiende más procesos"}</p>
      <ul class="dg-contenidos">${p.contenidos.map((x) => { const c = cont(x.id); return `<li${p.nuevos.includes(x.id) ? ' data-nuevo=""' : ""}>${esc(c.contenido)} <span class="sep-pagina">(${esc(c.materia)}, p. ${c.pagina})</span></li>`; }).join("")}</ul></li>`).join("");
  const sin = todos.filter((c) => !ya.has(c.id));
  $("#d-propuestas-nota").textContent = `Primero van las piezas de laboratorio: la que más contenidos sin pieza suma y, si empatan, la que aprovecha más piezas del catálogo. Después, las actividades, para los contenidos que piden indagar y argumentar más que medir. Los contenidos en negritas son los que hoy no tienen pieza y esa propuesta sumaría. Qué contenidos atendería cada propuesta es una estimación propia a partir del texto del programa; la SEP no lo establece. ` +
    `Seguirían sin pieza ${pl(sin.length, "contenido", "contenidos")} (${cur.materias.map((x) => `${sin.filter((c) => c.materia === x.nombre).length} de ${x.nombre}`).join(", ")}).`;

  // 5. para maestros: la ficha de cada pieza lista que la tiene
  const conFicha = listas.filter((p) => p.docente);
  $("#d-fichas").innerHTML = `<ul class="dg-listos">` + conFicha.map((p) =>
    `<li data-m="${llano(p.materia)}"><p class="dg-pieza"><span class="punto"></span><a href="../maestros/${esc(p.id)}.html">Ficha docente: ${esc(p.titulo)}</a></p><span class="dg-url" data-url="../maestros/${esc(p.id)}.html"></span></li>`).join("") + "</ul>";

  { const n = propuestas.filter((p) => p.docente).length; $("#d-borradores").textContent = `En borrador: fichas docentes de las ${n} propuestas`; $(".dg-borradores").hidden = !n; }

  // en la hoja no se puede tocar un enlace: cada uno lleva su dirección completa
  document.querySelectorAll(".dg-url").forEach((e) => { e.textContent = new URL(e.dataset.url, location.href).href; });
  $("#d-qr-url").textContent = listas[0] ? (cat.sitio || "") + listas[0].ruta : "";
  $("#d-direccion").textContent = `Esta presentación, en línea: ${location.origin}${location.pathname}`;
  $("#d-imprimir").addEventListener("click", () => print());
  document.documentElement.dataset.lista = "";
} catch (err) {
  $("#d-resumen").textContent = "No se pudo cargar la presentación.";
}
