// Las piezas en HTML, tal como las debe escribir quien las use, y lo poco que necesitan para moverse.
// Guion clásico (sin módulos): el muestrario se abre también con doble clic. Pide iconos.js antes.
const at = (o = {}) => Object.entries(o).map(([k, v]) => (v === false || v == null ? "" : v === true ? ` ${k}` : ` ${k}="${v}"`)).join("");
let serie = 0;

const P = {
  // clase: principal, icono, regresar, sobre (encima de la escena). Un botón de ícono siempre lleva su nombre en aria-label
  boton: (txt, { icono, clase = "", ...o } = {}) => `<button type="button" class="boton ${clase}"${at(o)}>${icono ? ic(icono) : ""}${txt}</button>`,
  icono: (nombre, icono, { clase = "", ...o } = {}) => `<button type="button" class="boton icono ${clase}" aria-label="${nombre}"${at(o)}>${ic(icono)}</button>`,
  senal: (txt, x, y, clase = "") => `<button type="button" class="senal ${clase}" data-x="${x}" data-y="${y}"><span>${txt}</span></button>`,

  guia: ({ n, de, titulo, texto, nota, porque = true, estado = "" }) => `<section class="guia superficie" aria-label="Guíame" data-estado="${estado}" data-n="${n}" data-de="${de}">
    <div class="avance" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="${de}" aria-valuenow="${n}" style="--v:${n / de}"><i></i></div>
    <div class="cabeza"><div class="que"><span class="num">Paso <b>${n}</b> de ${de}<span class="hecho" role="status">${ic("bien")}¡Hecho!</span></span><h2>${titulo}</h2></div><button type="button" class="boton icono baja" aria-label="Guardar o abrir la guía" aria-expanded="${estado !== "mini"}">${ic("bajar")}</button></div>
    <p class="texto">${texto}</p>${nota ? `<p class="nota">${ic("otra")}${nota}</p>` : ""}
    <div class="pie">${porque ? P.boton("¿Por\u00a0qué?", { icono: "porque", clase: "porque-abre" }) : `<span class="porque-abre"></span>`}${P.icono("Paso anterior", "regresar", { clase: "antes" })}${P.icono("Paso siguiente", "siguiente", { clase: "sigue" })}</div></section>`,

  aviso: (tipo, titulo, texto, boton) => `<div class="aviso ${tipo}" role="${tipo === "logro" ? "status" : "alert"}">${ic(tipo === "logro" ? "bien" : tipo)}<p><strong>${titulo}</strong>${texto}</p>${boton ?? P.icono("Cerrar aviso", "cerrar", { clase: "cierra" })}</div>`,

  porque: ({ titulo, pasos }, abiertos = 1) => `<section class="porque superficie densa" aria-label="${titulo}"><div class="panel-cabeza"><h2 class="tit">${titulo}</h2>${P.icono("Cerrar", "cerrar", { clase: "cierra" })}</div>
    <ol class="escalones" aria-live="polite">${["Qué pasó", "Por qué", "Para siempre"].map((h, k) => `<li class="escalon"${k >= abiertos ? " data-cerrado" : ""}><b>${k + 1}</b><h3>${h}</h3><p style="grid-column:2">${pasos[k]}</p></li>`).join("")}</ol>
    ${P.boton(abiertos < 3 ? "Siguiente escalón" : "Entendido", { icono: abiertos < 3 ? "bajar" : "bien", clase: "escalon-sigue" })}</section>`,

  opcion: (txt, { clase = "", marca = "", ...o } = {}) => `<button type="button" role="radio" class="opcion ${clase}" aria-checked="${o.elegida ? "true" : "false"}"${at({ ...o, elegida: null })}>${clase === "si" ? ic("bien") : clase === "casi" ? ic("otra") : ""}<span>${txt}</span>${marca ? `<em>${marca}</em>` : ""}</button>`,
  pregunta: ({ pregunta, opciones, correcta, porque, pista }, elegida) => `<section class="pregunta superficie densa" data-correcta="${correcta}" data-porque="${porque}" data-pista="${pista}"><h2 class="tit">${pregunta}</h2>
    <div class="opciones" role="radiogroup" aria-label="${pregunta}">${opciones.map((t, k) => (elegida == null ? P.opcion(t) : k === elegida && k === correcta ? P.opcion(t, { clase: "si", marca: "Correcto" }) : k === elegida ? P.opcion(t, { clase: "casi", marca: "Todavía no" }) : P.opcion(t))).join("")}</div>
    <p class="respuesta" role="status">${elegida == null ? "" : elegida === correcta ? `<strong>Eso es.</strong> ${porque}` : `<strong>Todavía no.</strong> ${pista}`}</p></section>`,

  desliza: (txt, { v = 50, min = 0, max = 100, paso = 1, uni = "", clase = "", foco = "", ...o } = {}) => { const id = `d${++serie}`;
    return `<div class="desliza ${clase}"><label for="${id}">${txt}</label><output for="${id}">${v}${uni}</output><input id="${id}" class="${foco}" type="range" min="${min}" max="${max}" step="${paso}" value="${v}" data-uni="${uni}" style="--v:${(v - min) / (max - min)}"${at(o)}></div>`; },
  interruptor: (txt, { nota = "", clase = "", foco = "", ...o } = {}) => `<label class="interruptor ${clase}"><span>${txt}${nota ? `<small>${nota}</small>` : ""}</span><input type="checkbox" role="switch"${at(o)}><i class="${foco}" aria-hidden="true"></i></label>`,
  pestanas: (nombre, lista, elegida = 0, clase = "", extra = {}) => `<div class="pestanas ${clase}" role="tablist" aria-label="${nombre}">${lista.map((t, k) => `<button type="button" role="tab" class="pestana ${extra[k]?.clase || ""}" aria-selected="${k === elegida}" tabindex="${k === elegida ? 0 : -1}"${at({ ...extra[k], clase: null })}>${t}</button>`).join("")}</div>`,
  calidad: (elegida = 0) => `<div class="pestanas calidad" role="radiogroup" aria-label="Calidad">${["Automática", "Ligera", "Media", "Alta"].map((t, k) => `<button type="button" role="radio" class="pestana" aria-checked="${k === elegida}" tabindex="${k === elegida ? 0 : -1}"><span class="rayas" aria-hidden="true">${k ? [1, 2, 3].map((r) => `<i class="${r <= k ? "on" : ""}"></i>`).join("") : ic("otra").replace('class="ic"', 'class="ic" style="width:16px;height:16px"')}</span>${t}</button>`).join("")}</div>`,

  lectura: (rot, valor, uni, est = "") => `<div class="lectura" role="group" aria-label="${rot}"><span class="rot">${rot}</span><b>${valor}</b><span class="uni">${uni}</span>${est ? `<span class="est">${est}</span>` : ""}</div>`,
  tabla: (titulo, cab, filas) => `<table class="tabla"><caption>${titulo}</caption><thead><tr>${cab.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((c, k) => (k ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join("")}</tr>`).join("")}</tbody></table>`,
  // una serie, un eje: sin leyenda, con el último valor escrito. Se lee pasando el dedo o con las flechas
  grafica: ({ titulo, x, y, puntos, maxX, maxY, marcasY, nomY = y }) => { const X = (v) => 40 + (v / maxX) * 280, Y = (v) => 178 - (v / maxY) * 160, d = puntos.map(([a, b], k) => `${k ? "L" : "M"}${X(a).toFixed(1)} ${Y(b).toFixed(1)}`).join(""), f = puntos.at(-1);
    return `<figure class="grafica" tabindex="0" role="group" aria-label="${titulo}. Con las flechas se leen los puntos." data-puntos='${JSON.stringify(puntos.map(([a, b]) => [a, b, X(a), Y(b)]))}' data-x="${x}" data-y="${y}"><figcaption>${titulo}</figcaption><svg viewBox="0 0 340 212" aria-hidden="true">
      ${marcasY.map((m) => `<path class="g" d="M40 ${Y(m)}H324"/><text x="33" y="${Y(m) + 4.5}" text-anchor="end">${m}</text>`).join("")}<text x="0" y="8">${nomY}</text>${puntos.map(([a]) => `<text x="${X(a)}" y="197" text-anchor="middle">${a}</text>`).join("")}<text x="182" y="212" text-anchor="middle">Tiempo (${x})</text>
      <path class="cruz" d="M0 12V178"/><path class="l" d="${d}"/>${puntos.map(([a, b]) => `<circle class="m" cx="${X(a)}" cy="${Y(b)}" r="4.5"/>`).join("")}<text class="fin" x="${X(f[0]) - 9}" y="${Y(f[1]) - 9}" text-anchor="end">${f[1]} ${y}</text></svg><span class="globo" role="status" hidden></span></figure>`; },
  estado: (tipo, titulo, texto, extra = "") => `<div class="estado superficie densa" role="${tipo === "carga" ? "status" : "alert"}">${tipo === "carga" ? "" : ic("error")}<h2 class="tit">${titulo}</h2><p>${texto}</p>${extra}</div>`,
};

// ---------------------------------------------------------------- cómo responden (una vez para todas)
const cerca = (e, s) => (e.target instanceof Element ? e.target.closest(s) : null);
addEventListener("pointerdown", (e) => { const b = cerca(e, ".boton"); if (!b) return; const r = b.getBoundingClientRect(); b.style.setProperty("--x", `${e.clientX - r.left}px`); b.style.setProperty("--y", `${e.clientY - r.top}px`); });
addEventListener("input", (e) => { const d = cerca(e, ".desliza input"); if (!d) return; d.style.setProperty("--v", (d.value - d.min) / (d.max - d.min)); d.parentElement.querySelector("output").textContent = d.value + d.dataset.uni; });
function elegir(t) { const attr = t.getAttribute("role") === "tab" ? "aria-selected" : "aria-checked"; for (const o of t.parentElement.children) { o.setAttribute(attr, String(o === t)); o.tabIndex = o === t ? 0 : -1; }
  t.scrollIntoView({ block: "nearest", inline: "center" }); t.dispatchEvent(new CustomEvent("elegida", { bubbles: true, detail: [...t.parentElement.children].indexOf(t) })); }
addEventListener("keydown", (e) => {
  const t = cerca(e, ".pestana"), paso = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (t && paso) { e.preventDefault(); const h = [...t.parentElement.children].filter((o) => !o.disabled), s = h[(h.indexOf(t) + paso + h.length) % h.length]; elegir(s); s.focus(); }
  const g = cerca(e, ".grafica"); if (g && paso) { e.preventDefault(); const n = JSON.parse(g.dataset.puntos).length; leer(g, Math.max(0, Math.min(n - 1, (g.k ?? -1) + paso))); }
});
function leer(g, k) { const f = JSON.parse(g.dataset.puntos)[k], svg = g.querySelector("svg"), z = svg.clientWidth / 340, globo = g.querySelector(".globo"); g.k = k; g.classList.add("viva"); g.querySelector(".cruz").setAttribute("transform", `translate(${f[2]} 0)`);
  globo.hidden = false; globo.textContent = `${f[0]} ${g.dataset.x} · ${f[1]} ${g.dataset.y}`; const a = globo.offsetWidth / 2; globo.style.left = `${Math.max(a, Math.min(svg.clientWidth - a, f[2] * z))}px`; globo.style.top = `${svg.offsetTop + f[3] * z - 12}px`; }
addEventListener("pointermove", (e) => { const g = cerca(e, ".grafica"); if (!g) return; const r = g.querySelector("svg").getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * 340, q = JSON.parse(g.dataset.puntos); leer(g, q.reduce((m, f, k) => (Math.abs(f[2] - x) < Math.abs(q[m][2] - x) ? k : m), 0)); });
for (const t of ["pointerout", "focusout"]) addEventListener(t, (e) => { const g = cerca(e, ".grafica"); if (g && !g.contains(e.relatedTarget)) { g.classList.remove("viva"); g.querySelector(".globo").hidden = true; g.k = undefined; } });
addEventListener("click", (e) => {
  const t = cerca(e, ".pestana"); if (t && !t.disabled) return elegir(t);
  const baja = cerca(e, ".guia .baja"); if (baja) { const g = baja.closest(".guia"), mini = g.dataset.estado !== "mini"; g.dataset.estado = mini ? "mini" : ""; baja.setAttribute("aria-expanded", String(!mini)); return; }
  const s = cerca(e, ".escalon-sigue"); if (s) { const c = s.closest(".porque"), sig = c.querySelector("[data-cerrado]"); if (!sig) return void c.querySelector(".cierra").click(); sig.removeAttribute("data-cerrado"); sig.classList.add("nuevo"); if (!c.querySelector("[data-cerrado]")) s.innerHTML = ic("bien") + "Entendido"; return; }
  const o = cerca(e, ".pregunta .opcion"); if (o && !o.closest("[data-quieta]")) { const q = o.closest(".pregunta"), h = [...o.parentElement.children], k = h.indexOf(o), bien = k === +q.dataset.correcta;
    o.outerHTML = P.opcion(o.querySelector("span").textContent, bien ? { clase: "si", marca: "Correcto", elegida: true } : { clase: "casi", marca: "Todavía no" }); if (bien) for (const x of q.querySelectorAll(".opcion:not(.si)")) x.disabled = true;
    q.querySelector(".respuesta").innerHTML = bien ? `<strong>Eso es.</strong> ${q.dataset.porque}` : `<strong>Todavía no.</strong> ${q.dataset.pista}`; q.querySelectorAll(".opcion")[k].focus({ preventScroll: true }); }
});
