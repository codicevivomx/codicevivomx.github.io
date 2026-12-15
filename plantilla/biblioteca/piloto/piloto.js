// Piloto: arma las tres páginas desde piloto.json, ../catalogo.json y ../curriculo.json (ningún texto del programa ni de
// la pieza se escribe aquí). La página se elige con data-pagina en <html>: «indice», «prueba», «registro», «semana»,
// «director», «escuela» o «usb» (las tres últimas traen su texto en el HTML y aquí solo se completan datos); el
// instrumento, con ?i=<id> (id de piloto.json). Nada de esto pide ni guarda datos personales.
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const LETRA = ["a", "b", "c", "d"];
const caja = (t) => `<span class="pl-caja" aria-hidden="true"></span>${esc(t)}`;
const pagina = document.documentElement.dataset.pagina;

try {
  const [pl, cat, cur] = await Promise.all(["piloto.json", "../catalogo.json", "../curriculo.json"].map(async (u) => (await fetch(u)).json()));
  const marca = cat.marca || "";
  document.querySelectorAll("[data-marca]").forEach((e) => { e.textContent = marca; });
  $(".marca")?.setAttribute("aria-label", `${marca}, Biblioteca`);
  const f = cur.fuente;
  $("#fuente").innerHTML = `Contenidos y procesos tomados de: ${esc(f.autor)}, <cite>${esc(f.documento)}</cite>, ${esc(f.edicion.toLowerCase())}. <a href="${esc(f.url)}" rel="noopener">Documento oficial (PDF)</a>.`;
  const contenidos = Object.fromEntries(cur.materias.flatMap((m) => m.contenidos.map((c) => [c.id, { ...c, materia: m.nombre, grado: m.grado }])));
  const pieza = (t) => cat.piezas.find((p) => p.id === t.pieza);
  const seps = (t) => [...new Set(t.preguntas.map((q) => q.sep))].map((id) => contenidos[id]);
  const sepTexto = (c) => `${esc(c.materia)} ${c.grado}.°: «${esc(c.contenido.replace(/\.$/, ""))}» <span class="pl-pagina">(p. ${c.pagina})</span>`;
  const donde = (q) => { const c = contenidos[q.sep]; return `${esc(c.materia)} ${c.grado}.°, p. ${q.proceso ? c.procesos[q.proceso - 1].pagina : c.pagina}${q.proceso ? `, proceso ${q.proceso}` : ""}`; };

  if (pagina === "indice") {
    $("#p-lista").innerHTML = pl.pruebas.map((t) => { const p = pieza(t);
      return `<li class="pl-item" data-m="${esc(p.materia.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase())}">
        <h3>${esc(p.titulo)}</h3>
        <p class="pl-sep">${seps(t).map(sepTexto).join("<br>")}</p>
        <p class="pl-cuenta">${t.preguntas.length} preguntas · ${t.minutos} min · ${t.practica.errores.length} errores a observar en la práctica</p>
        <p class="pl-enlaces"><a href="prueba.html?i=${encodeURIComponent(t.id)}">Prueba antes y después</a><a href="registro.html?i=${encodeURIComponent(t.id)}">Hoja de registro del maestro</a><a href="../maestros/clase.html?pieza=${encodeURIComponent(t.pieza)}">Ficha de clase</a></p>
      </li>`; }).join("");
    $("#p-total").textContent = String(pl.pruebas.length);
    document.title = `Piloto${marca ? " · " + marca : ""}`;
  } else if (pagina === "semana" || pagina === "director") {
    // la primera semana es con el microscopio: su contenido, el tiempo de la prueba, la tarea de la práctica y su dirección
    const t = pl.pruebas.find((x) => x.id === "microscopio"), p = pieza(t);
    $("#p-sep").innerHTML = seps(t).map(sepTexto).join("<br>");
    document.querySelectorAll("[data-dato=minutos]").forEach((e) => { e.textContent = String(t.minutos); });
    document.querySelectorAll("[data-dato=tarea]").forEach((e) => { e.textContent = t.practica.tarea; });
    const url = $("#p-url"); if (url) url.innerHTML = `<a href="../../../${esc(p.ruta)}">${esc(cat.sitio + p.ruta)}</a>`;
    document.title = `${pagina === "semana" ? "Primera semana con el microscopio" : "El piloto, para la dirección"}${marca ? " · " + marca : ""}`;
  } else if (pagina === "escuela" || pagina === "usb") {
    document.title = `${pagina === "usb" ? "El microscopio en una USB" : "Pendientes en la escuela"}${marca ? " · " + marca : ""}`;
  } else {
    const id = new URLSearchParams(location.search).get("i") || pl.pruebas[0].id;
    const t = pl.pruebas.find((x) => x.id === id);
    if (!t) throw new Error("instrumento desconocido");
    const p = pieza(t);
    document.title = `${pagina === "prueba" ? "Prueba" : "Registro"} · ${p.titulo}${marca ? " · " + marca : ""}`;
    document.querySelectorAll("[data-titulo]").forEach((e) => { e.textContent = p.titulo; });
    $("#p-sep").innerHTML = seps(t).map(sepTexto).join("<br>");

    if (pagina === "prueba") {
      $("#p-tiempo").textContent = `${t.minutos} minutos`;
      $("#p-preguntas").innerHTML = t.preguntas.map((q, n) => `<li class="pl-pregunta"><p>${esc(q.pregunta)}</p>
        <ol class="pl-opciones">${q.opciones.map((o, k) => `<li><span class="pl-letra">${LETRA[k]})</span> ${esc(o)}</li>`).join("")}</ol></li>`).join("");
      $("#p-clave").innerHTML = t.preguntas.map((q, n) => `<tr><td>${n + 1}</td><td><b>${LETRA[q.correcta]})</b> ${esc(q.opciones[q.correcta])}</td>
        <td>${esc(q.porque)}</td><td>${donde(q)}</td><td class="pl-origen">${esc(q.origen)}</td></tr>`).join("");
    } else {
      const P = t.practica, equipos = 8;
      $("#p-conteo").innerHTML = t.preguntas.map((q, n) => `<tr><td>${n + 1}</td><td>${esc(q.pregunta)}</td><td></td><td></td></tr>`).join("")
        + `<tr class="pl-total"><td></td><td>Hojas recibidas</td><td></td><td></td></tr>`;
      $("#p-tarea").textContent = P.tarea;
      $("#p-termina").textContent = `Se toma el tiempo desde que el equipo recibe el instrumento hasta ${P.termina}.`;
      $("#p-errores").innerHTML = P.errores.map((e, k) => `<li><b>E${k + 1}</b> ${esc(e.texto)}</li>`).join("");
      $("#p-practica-cabeza").innerHTML = `<th>Equipo</th><th>Minutos</th>${P.errores.map((_, k) => `<th>E${k + 1}</th>`).join("")}<th>Equipo dañado (qué)</th>`;
      $("#p-practica").innerHTML = Array.from({ length: equipos }, (_, k) => `<tr><td>${k + 1}</td><td></td>${P.errores.map(() => "<td></td>").join("")}<td></td></tr>`).join("");
      $("#p-danos").innerHTML = P.equipo.map((d) => `<li>${caja(d)}: ____</li>`).join("");
      $("#p-evidencia").innerHTML = Array.from({ length: equipos }, (_, k) => `<tr><td>${k + 1}</td><td></td><td></td><td></td><td></td></tr>`).join("");
      $("#p-opinion").innerHTML = pl.opinion.map((o) => `<tr><td>${esc(o)}</td>${[1, 2, 3, 4, 5].map((n) => `<td aria-label="${n}">${caja("")}</td>`).join("")}</tr>`).join("");
      $("#p-abiertas").innerHTML = pl.abiertas.map((o) => `<li><p>${esc(o)}</p><div class="pl-renglones"></div></li>`).join("");
    }
  }
  $("#p-imprimir")?.addEventListener("click", () => print());
} catch (e) {
  $("main").insertAdjacentHTML("afterbegin", `<p class="pl-error">No se pudieron cargar los datos del piloto (${esc(e.message)}).</p>`);
}
