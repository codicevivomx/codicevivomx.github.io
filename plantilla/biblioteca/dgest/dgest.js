// Presentación para la DGEST: llena la página con números calculados de ../curriculo.json (Contenidos y procesos
// oficiales y sus relaciones con las piezas) y ../catalogo.json (las piezas, su estado y, si la tienen, su ficha de
// diseño en «diseno»). Ningún número se escribe a mano: si cambia el catálogo, cambia la página.
//   · estado de cada contenido, igual que en el mapa: «cubierto» si una de sus piezas principales está lista (las de
//     apoyo no cuentan), «en camino» si tiene piezas pero ninguna principal lista, «sin pieza» si no tiene;
//   · etapas: hoy → con las piezas en desarrollo ya listas → con las que están en diseño → con las planeadas;
//   · plan: las piezas en camino sin ficha de diseño van en corto; las que tienen ficha, con si el instrumento existe
//     en el laboratorio escolar (o qué clase de actividad es), qué piezas aprovecha y qué contenidos atiende.
//   · piloto: qué se medirá sale de ../piloto/piloto.json (una prueba por instrumento listo; docs/piloto.md).
// Lo que no se sabe (datos del problema, escuela y fechas del piloto) está escrito en el HTML como «[dato por confirmar]» o «[por definir]».
const RAIZ = "../../../";
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const llano = (t) => String(t ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const pl = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const lista = (a) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " y " + a.at(-1);
const PIEZA = { listo: "se puede probar", "en desarrollo": "en desarrollo", "en diseño": "en diseño", planeado: "planeada" };
const REAL = { "sí": "Instrumento real de laboratorio escolar", "no": "No es un instrumento", "poco común": "Instrumento real, pero poco común en secundarias" };

try {
  const [cur, cat, pil] = await Promise.all(["../curriculo.json", "../catalogo.json", "../piloto/piloto.json"].map(async (u) => (await fetch(u)).json()));
  const pieza = (id) => cat.piezas.find((p) => p.id === id);
  const estadoDe = (c) => !c.piezas.length ? "sin pieza" : c.piezas.some((r) => r.tipo === "principal" && pieza(r.id)?.estado === "listo") ? "cubierto" : "en camino";
  const todos = cur.materias.flatMap((m) => m.contenidos.map((c) => ({ ...c, materia: m.nombre, grado: m.grado })));
  const cont = (id) => todos.find((c) => c.id === id);
  const N = todos.length;
  const hoy = { cubierto: 0, "en camino": 0, "sin pieza": 0 }; todos.forEach((c) => hoy[estadoDe(c)]++);
  const conPieza = hoy.cubierto + hoy["en camino"];
  const pda = todos.reduce((s, c) => s + c.procesos.length, 0);
  const pdaExp = todos.reduce((s, c) => s + c.procesos.filter((p) => /experiment/i.test(p.texto)).length, 0);

  // etapas por estado de las piezas: cuántos contenidos tendrían una pieza lista si todas las de ese estado (y los anteriores) lo estuvieran
  const ESTADOS = (cat.estados || Object.keys(PIEZA)).filter((e) => e !== "listo");
  const cubiertosCon = (estados) => todos.filter((c) => c.piezas.some((r) => r.tipo === "principal" && estados.includes(pieza(r.id)?.estado))).length;
  const conDiseno = cat.piezas.filter((p) => p.estado !== "listo" && p.diseno), sinDiseno = cat.piezas.filter((p) => p.estado !== "listo" && !p.diseno);
  const deLab = conDiseno.filter((p) => p.tipo !== "actividad"), actividades = conDiseno.filter((p) => p.tipo === "actividad");
  const enCamino = cat.piezas.filter((p) => p.estado !== "listo");
  const listas = cat.piezas.filter((p) => p.estado === "listo" && p.ruta);
  const m = cat.marca || "", f = cur.fuente || {};

  document.title = `Presentación para la DGEST${m ? " · " + m : ""}`;
  document.querySelectorAll("[data-marca]").forEach((e) => { e.textContent = m; });
  $(".marca").setAttribute("aria-label", `${m}, Biblioteca`);
  const materias = lista(cur.materias.map((x) => x.nombre));
  $("#d-resumen").textContent = `${m} es una biblioteca de instrumentos de laboratorio de secundaria para el proyector, la computadora y la tableta, que se manejan como los reales, sin registro. ` +
    `Hoy tiene ${pl(listas.length, "pieza que se puede probar", "piezas que se pueden probar")} y ${enCamino.length} en camino (${lista(ESTADOS.map((e) => [enCamino.filter((p) => p.estado === e).length, e]).filter(([n]) => n).map(([n, e]) => `${n} ${n === 1 ? PIEZA[e] : PIEZA[e].replace(/a$/, "as")}`))}); juntas atienden ${conPieza} de los ${N} contenidos de ${materias} del programa de la SEP.`;

  // 1. el problema: lo único con número es lo que pide el programa, contado en el texto oficial
  $("#d-experimentar").textContent = `El programa de la SEP pide trabajo práctico: de los ${pda} procesos de desarrollo de aprendizaje de ${materias} en secundaria, ${pdaExp} piden de forma expresa experimentar o hacer actividades experimentales.`;

  // 2. la solución: lo que ya está listo, con sus datos del catálogo
  $("#d-listos").innerHTML = `<h3>${listas.length === 1 ? "Se puede probar" : "Se pueden probar"}</h3><ul class="dg-listos">` + listas.map((p) =>
    `<li data-m="${llano(p.materia)}"><p class="dg-pieza"><span class="punto"></span><a href="${esc(RAIZ + p.ruta)}">Abrir ${esc(p.titulo.replace(/^El /, "el ").replace(/^La /, "la "))}</a> <span class="dg-menor">${esc(p.materia)} · ${p.grado}.° de secundaria</span></p>
      <p class="dg-menor dg-datos-pieza">${esc((p.datos || []).map((d) => `${d.valor} ${d.unidad}`).join(" · "))}</p>
      <p class="dg-menor dg-sep">Contenido de la SEP: «${esc(p.sep.contenido.replace(/\.$/, ""))}» <span class="sep-pagina">(p. ${p.sep.pagina})</span></p>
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

  // 4. plan: etapas por estado, piezas en camino sin ficha de diseño (en corto) y con ficha (con su detalle)
  // con todo el plan listo solo se cubren los contenidos que tienen pieza principal; los que solo tienen de apoyo se dicen aparte
  const alFinal = cubiertosCon(["listo", ...ESTADOS]), soloApoyo = conPieza - alFinal;
  $("#d-plan-resumen").textContent = `De ${hoy.cubierto} a ${alFinal} de ${N} contenidos cubiertos, conforme las piezas se puedan probar.`
    + (soloApoyo ? ` ${soloApoyo === 1 ? "Otro solo tiene piezas de apoyo: le falta" : `Otros ${soloApoyo} solo tienen piezas de apoyo: les falta`} una pieza principal.` : "");
  $("#d-etapas tbody").innerHTML = [["Hoy", hoy.cubierto, hoy["en camino"], hoy["sin pieza"]],
    ...ESTADOS.map((e, i) => [enCamino.filter((p) => p.estado === e).length, e, cubiertosCon(["listo", ...ESTADOS.slice(0, i + 1)])]).filter(([n]) => n)
      .map(([n, e, cub], i) => [`${i ? "Y cuando" : "Cuando"} se ${n === 1 ? "pueda" : "puedan"} probar ${n === 1 ? "la pieza" : `las ${n} piezas`} ${n === 1 ? PIEZA[e] : PIEZA[e].replace(/a$/, "as")}`, cub, conPieza - cub, N - conPieza]),
  ].map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("");

  $("#d-camino-titulo").textContent = `En camino: ${pl(enCamino.length, "pieza", "piezas")} del catálogo${sinDiseno.length && conDiseno.length ? `. Sin ficha de diseño todavía: ${sinDiseno.length}` : ""}`;
  $("#d-camino").innerHTML = sinDiseno.map((p) => {
    const c = todos.find((x) => x.contenido === p.sep.contenido);
    return `<li data-m="${llano(p.materia)}" data-plan="${llano(p.estado).replace(" ", "-")}"><span class="dg-pieza"><span class="punto"></span>${esc(p.titulo)}</span>
      <span class="dg-menor">${esc(p.materia)} · ${p.grado}.° · ${PIEZA[p.estado] || esc(p.estado)}${p.mes ? " · " + esc(p.mes) : ""}${c ? ` · contenido de la p. ${c.pagina}` : ""}</span></li>`;
  }).join("");

  $("#d-propuestas-titulo").textContent = `Con ficha de diseño: ${pl(deLab.length, "pieza de laboratorio", "piezas de laboratorio")} y ${pl(actividades.length, "actividad", "actividades")}`;
  $("#d-propuestas-titulo").hidden = $("#d-propuestas").hidden = $("#d-propuestas-nota").hidden = !conDiseno.length;
  $("#d-propuestas").innerHTML = conDiseno.map((p) => { const d = p.diseno, cs = todos.filter((c) => c.piezas.some((r) => r.id === p.id)).map((c) => ({ ...c, principal: c.piezas.find((r) => r.id === p.id).tipo === "principal" })).sort((a, b) => b.principal - a.principal);
    return `<li data-tipo="${esc(p.tipo)}" data-plan="${llano(p.estado).replace(" ", "-")}">
      <p class="dg-pieza">${esc(p.titulo)}</p>
      <p class="dg-menor dg-clase">${p.tipo === "actividad" ? `Actividad, no instrumento: ${esc(d.formato.toLowerCase())}.` : `${esc(REAL[d.real] || d.real)}.${d.realNota ? " " + esc(d.realNota) : ""}`}</p>
      ${d.reutiliza?.length ? `<p class="dg-menor dg-reusa">Aprovecha ${d.reutiliza.length === 1 ? "una pieza" : "piezas"} del catálogo: ${esc(lista(d.reutiliza.map((r) => pieza(r.id)?.titulo || r.id)))}.</p>` : ""}
      <p class="dg-suma">${esc((PIEZA[p.estado] || p.estado).replace(/^./, (x) => x.toUpperCase()))}${p.mes ? " · " + esc(p.mes) : ""}</p>
      <ul class="dg-contenidos">${cs.map((c) => `<li${c.principal ? ' data-nuevo=""' : ""}>${esc(c.contenido)} <span class="sep-pagina">(${esc(c.materia)}, p. ${c.pagina})</span></li>`).join("")}</ul></li>`; }).join("");
  $("#d-propuestas-nota").textContent = `Van en el orden del catálogo: por materia y, dentro de cada una, primero lo más avanzado. En negritas, el contenido principal de cada pieza (una pieza puede ser principal de dos). Qué contenidos atiende cada pieza es una estimación propia a partir del texto del programa; la SEP no lo establece.` +
    (hoy["sin pieza"] ? ` Siguen sin pieza ${pl(hoy["sin pieza"], "contenido", "contenidos")}.` : ` Con ellas, los ${N} contenidos tienen al menos una pieza diseñada.`);

  // 5. para maestros: la ficha de cada pieza lista que la tiene
  const conFicha = listas.filter((p) => p.docente);
  $("#d-fichas").innerHTML = `<ul class="dg-listos">` + conFicha.map((p) =>
    `<li data-m="${llano(p.materia)}"><p class="dg-pieza"><span class="punto"></span><a href="../maestros/${esc(p.id)}.html">Ficha docente: ${esc(p.titulo)}</a></p><span class="dg-url" data-url="../maestros/${esc(p.id)}.html"></span></li>`).join("") + "</ul>";

  // 7. piloto: una prueba por instrumento listo, alineada a su contenido de la SEP (piloto.json)
  const nPreg = pil.pruebas.map((t) => t.preguntas.length), conPrueba = pil.pruebas.map((t) => pieza(t.pieza)).filter(Boolean);
  $("#d-piloto-cuantos").textContent = pl(conPrueba.length, "instrumento que se puede probar", "instrumentos que se pueden probar");
  $("#d-piloto-mide").textContent = `Prueba corta de ${Math.min(...nPreg) === Math.max(...nPreg) ? nPreg[0] : Math.min(...nPreg) + " a " + Math.max(...nPreg)} preguntas sobre su contenido de la SEP, antes y después. En la práctica real: tiempo, errores y equipo dañado. Y la opinión del maestro.`;

  // en la hoja no se puede tocar un enlace: cada uno lleva su dirección completa
  document.querySelectorAll(".dg-url").forEach((e) => { e.textContent = new URL(e.dataset.url, location.href).href; });
  $("#d-qr-url").textContent = listas[0] ? (cat.sitio || "") + listas[0].ruta : "";
  $("#d-direccion").textContent = `Esta presentación, en línea: ${location.origin}${location.pathname}`;
  $("#d-imprimir").addEventListener("click", () => print());
  document.documentElement.dataset.lista = "";
} catch (err) {
  $("#d-resumen").textContent = "No se pudo cargar la presentación.";
}
