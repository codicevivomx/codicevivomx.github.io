// Unidad «Lo vivo de cerca», etapa 1: un recorrido que conecta lo que ya existe (docs/unidad-lo-vivo-de-cerca.md).
//   misterio → microscopio → muestra → respuesta y etiqueta → predicción → célula → cuaderno → ponte a prueba
// - Una sola página. El microscopio (carriles A y C) y la célula (B) se abren en un marco al tocar su botón.
// - El avance se guarda en este aparato (localStorage «cv-unidad-lo-vivo-v1»): al salir y volver se cae en el mismo
//   paso. Sin nombre ni texto libre: la etiqueta se arma con fichas.
// - A cada aparato le toca al azar una de tres laminillas (dos de planta, una de animal): la respuesta no se copia.
// - Sin puntos, vidas ni reloj. El error regresa a mirar y se puede repetir.
// - Los huecos (lo que todavía no existe) se muestran como huecos, con su letrero.
// - Flechas, Re Pág y Av Pág cambian de paso (para el maestro con el proyector).
import { MUESTRAS, OBSERVAR, RAZONES, PREDICCION, PREGUNTAS, PORQUE, QUE_ES } from "./datos.js";
import { crearSesion } from "../kit/evidencia.js";
import { instalarAvisos } from "../kit/aviso-error.js";
import * as ajustes from "../kit/ajustes.js";
import { crearAjustes } from "../kit/ajustes-pantalla.js";

instalarAvisos("unidad-lo-vivo-de-cerca");
ajustes.reflejarEnPagina();
crearAjustes({ boton: document.getElementById("ajustes") });

const CLAVE = "cv-unidad-lo-vivo-v1";
const PASOS = ["misterio", "microscopio", "muestra", "respuesta", "prediccion", "celula", "cuaderno", "prueba"];
const NOMBRES = { misterio: "Misterio", microscopio: "Microscopio", muestra: "Muestra", respuesta: "Respuesta", prediccion: "Predicción",
  celula: "Célula", cuaderno: "Cuaderno", prueba: "Ponte a prueba" };
const TITULOS = { misterio: "La laminilla sin etiqueta", microscopio: "Aprende a enfocar", muestra: "Mira la laminilla", respuesta: "¿Planta o animal?",
  prediccion: "¿Qué crees que pase?", celula: "Pruébalo en la célula", cuaderno: "Tu cuaderno", prueba: "Ponte a prueba" };
const $ = (id) => /** @type {HTMLElement} */ (document.getElementById(id));
const q = new URLSearchParams(location.search);
const sesion = crearSesion("unidad-lo-vivo-sesion-v1");

// ---------------------------------------------------------------- avance
const claves = Object.keys(MUESTRAS);
function nuevo() {
  const forzada = q.get("muestra"), semilla = Math.floor(Math.random() * 1e9);
  const muestra = claves.includes(forzada || "") ? forzada : claves[semilla % claves.length];
  return { v: 1, paso: 0, llego: 0, semilla, muestra, foco: 8 + (semilla % 23), focoBueno: 38 + (semilla % 31), zoom: 1, obs: {}, reino: null, razon: null,
    resuelta: false, etiqueta: {}, prediccion: null, micro: false, celula: { despegada: false, recuperada: false }, reto: null, prueba: {}, guardado: false };
}
function leer() {
  try { const d = JSON.parse(localStorage.getItem(CLAVE) || "null"); if (d && d.v === 1 && claves.includes(d.muestra)) return d; } catch { /* sin almacén */ }
  return null;
}
let S = (q.has("nuevo") ? null : leer()) || nuevo();
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch { /* lleno o bloqueado: sigue en memoria */ } };
const M = () => MUESTRAS[S.muestra];
const otra = () => claves[(claves.indexOf(S.muestra) + 1 + (S.semilla % (claves.length - 1))) % claves.length];   // la del reto: nunca la misma
const barajar = (lista, sal) => lista.map((x, i) => [x, (Math.sin((S.semilla % 9973) * (i + 1) * (sal + 1)) + 1) % 1]).sort((a, b) => a[1] - b[1]).map((p) => p[0]);

// ---------------------------------------------------------------- ayudas para pintar
/** @param {string} tag @param {Record<string, any>} [at] @param {...any} hijos */
function h(tag, at = {}, ...hijos) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(at)) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v; else if (k === "html") el.innerHTML = v; else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : String(v));
  }
  for (const c of hijos.flat()) if (c != null && c !== false) el.append(c);
  return el;
}
const p = (t, cl = "") => h("p", { class: cl }, t);
const boton = (t, f, cl = "") => h("button", { type: "button", class: "boton " + cl, onclick: f }, t);
const hueco = (t) => h("aside", { class: "hueco" }, h("strong", {}, "Hueco: todavía no existe. "), t);
function opciones(nombre, lista, elegida, alElegir) {
  return h("div", { class: "opciones", role: "group", "aria-label": nombre }, lista.map(([id, texto]) =>
    h("button", { type: "button", class: "opcion", "data-op": `${nombre}:${id}`, "aria-pressed": String(elegida === id), onclick: () => alElegir(id) }, texto)));
}
function porque(clave) {
  const [que, por, regla] = PORQUE[clave];
  return h("div", { class: "porque" }, h("p", {}, h("strong", {}, "Qué pasó. "), que),
    h("details", {}, h("summary", {}, "¿Por qué?"), h("p", {}, por), h("details", {}, h("summary", {}, "¿De dónde viene la regla?"), h("p", {}, regla))));
}

// ---------------------------------------------------------------- el visor de la laminilla (foto real, enfoque y carro)
function visor(clave, { enfocada = false } = {}) {
  const m = MUESTRAS[clave], V = { x: 0, y: 0 };
  const img = h("img", { src: m.foto, alt: "Laminilla vista por el microscopio", draggable: "false" });
  const lente = h("div", { class: "lente" }, img);
  const ocular = h("div", { class: "ocular", "data-visor": clave }, lente);
  const dif = () => (enfocada ? 0 : Math.abs(S.foco - S.focoBueno));
  const nitida = () => dif() <= 4;
  const estado = p("", "visor-estado");
  function pintar() {
    const z = S.zoom === 2 ? 3.4 : 1.7, lim = (z - 1) / 2 * 100;
    V.x = Math.max(-lim, Math.min(lim, V.x)); V.y = Math.max(-lim, Math.min(lim, V.y));
    lente.style.transform = `translate(${V.x / z}%, ${V.y / z}%) scale(${z})`;
    lente.style.transformOrigin = "50% 50%";
    img.style.filter = `blur(${Math.min(16, dif() * 0.45).toFixed(1)}px)`;
    ocular.dataset.nitida = String(nitida());
    estado.textContent = nitida() ? "Enfocada. Arrastra la imagen para recorrerla." : "Está borrosa: gira el enfoque hasta que las orillas se vean nítidas.";
    rueda.value = String(S.foco); acerca.textContent = S.zoom === 2 ? "Alejar" : "Acercar";
  }
  // recorrer: arrastrar la imagen (como mover la laminilla con el carro)
  let dedo = null;
  ocular.addEventListener("pointerdown", (e) => { dedo = { id: e.pointerId, x: e.clientX, y: e.clientY }; ocular.setPointerCapture(e.pointerId); });
  ocular.addEventListener("pointermove", (e) => {
    if (!dedo || e.pointerId !== dedo.id) return;
    const r = ocular.getBoundingClientRect();
    V.x += (e.clientX - dedo.x) / r.width * 100 * (S.zoom === 2 ? 3.4 : 1.7); V.y += (e.clientY - dedo.y) / r.height * 100 * (S.zoom === 2 ? 3.4 : 1.7);
    dedo.x = e.clientX; dedo.y = e.clientY; pintar();
  });
  const suelta = () => { dedo = null; };
  ocular.addEventListener("pointerup", suelta); ocular.addEventListener("pointercancel", suelta);
  const enfoca = (d) => { S.foco = Math.max(0, Math.min(100, S.foco + d)); guardar(); pintar(); alCambiar(); };
  const rueda = /** @type {HTMLInputElement} */ (h("input", { type: "range", min: "0", max: "100", step: "1", id: "enfoque", "aria-label": "Enfoque",
    oninput: () => { S.foco = Number(rueda.value); guardar(); pintar(); alCambiar(); } }));
  const acerca = boton("Acercar", () => { S.zoom = S.zoom === 2 ? 1 : 2; guardar(); pintar(); }, "chico");
  let alCambiar = () => {};
  const controles = enfocada ? h("div", { class: "visor-controles" }, acerca) : h("div", { class: "visor-controles" },
    h("label", { for: "enfoque" }, "Enfoque"), boton("−", () => enfoca(-2), "chico redondo"), rueda, boton("+", () => enfoca(2), "chico redondo"), acerca);
  controles.querySelectorAll(".redondo").forEach((b, i) => b.setAttribute("aria-label", i ? "Enfocar un poco hacia arriba" : "Enfocar un poco hacia abajo"));
  pintar();
  return { el: h("div", { class: "visor" }, ocular, enfocada ? null : estado, controles), nitida, pintar,
    irA([fx, fy]) { S.zoom = 2; V.x = (0.5 - fx) * 2 * 120; V.y = (0.5 - fy) * 2 * 120; guardar(); pintar(); },
    alCambiar(f) { alCambiar = f; } };
}

// ---------------------------------------------------------------- el marco: el microscopio o la célula dentro de la unidad
const marco = $("marco"), pieza = /** @type {HTMLIFrameElement} */ ($("marco-pieza"));
let vigia = 0, alCerrar = () => {};
function abrirMarco(url, titulo, vigilar, alVolver) {
  pieza.title = titulo; pieza.src = url; marco.hidden = false; document.body.classList.add("con-marco");
  alCerrar = alVolver; $("marco-estado").textContent = "";
  clearInterval(vigia);
  vigia = setInterval(() => { try { vigilar(pieza.contentWindow, pieza.contentDocument); } catch { /* todavía carga, o es de otro origen */ } }, 500);
  $("marco-volver").focus();
}
function cerrarMarco() {
  if (marco.hidden) return;
  clearInterval(vigia); marco.hidden = true; document.body.classList.remove("con-marco"); pieza.src = "about:blank";
  alCerrar(); pintar();
}
$("marco-volver").addEventListener("click", cerrarMarco);

// ---------------------------------------------------------------- los pasos: cada uno pinta y dice qué falta para seguir
const PINTA = {
  misterio: () => [
    h("div", { class: "caja-laminillas", role: "img", "aria-label": "Una caja con tres laminillas: una dice cebolla, otra dice mejilla y la tercera no tiene etiqueta" },
      h("span", { class: "laminilla" }, h("i", {}, "cebolla")), h("span", { class: "laminilla" }, h("i", {}, "mejilla")), h("span", { class: "laminilla sin" }, h("i", {}, "?"))),
    p("Alguien guardó una laminilla sin etiqueta. En la caja solo había dos tipos: epidermis de cebolla, que es de planta, y células de la mejilla, que son de animal."),
    p("¿De cuál es? No se vale adivinar: vas a enfocarla, buscar evidencia y escribirle su etiqueta.", "fuerte"),
  ],
  microscopio: () => [
    p("Primero practica con el microscopio y una laminilla de agua de charco: prende la luz, empieza con el objetivo más chico (4×) y enfoca. Luego pasa a 10×."),
    boton(S.micro ? "Abrir otra vez el microscopio" : "Abrir el microscopio", () => abrirMarco("../microscopio-demo/index.html?m=charco", "Microscopio",
      (w, d) => {
        if (!d || d.__unidad) return;
        d.__unidad = true;
        d.addEventListener("celula-encontrada", (e) => { if (/** @type {CustomEvent} */ (e).detail) { S.micro = true; guardar(); $("marco-estado").textContent = "¡Enfocaste algo vivo! Ya puedes volver a la unidad."; } });
      }, () => {}), "principal grande"),
    S.micro ? p("Ya enfocaste: puedes seguir.", "bien") : boton("Ya enfoqué con el microscopio", () => { S.micro = true; guardar(); pintar(); }, "chico"),
    hueco("el microscopio todavía escribe el nombre de cada muestra, así que la laminilla sin etiqueta no se puede ver ahí. Falta un modo «sin nombre», un aviso de que terminaste de enfocar y una guía corta. Por eso la laminilla del misterio va en el paso que sigue."),
  ],
  muestra: () => {
    const v = visor(S.muestra), caja = h("div", { class: "observa" });
    function preguntas() {
      caja.replaceChildren();
      if (!v.nitida()) { caja.append(p("Cuando esté enfocada vas a marcar lo que ves.", "tenue")); return; }
      caja.append(p("Marca lo que ves en esta laminilla. Mira antes de contestar.", "fuerte"));
      for (const o of OBSERVAR) {
        caja.append(h("h3", {}, o.pregunta), opciones(o.id, barajar(o.opciones, o.id.length), S.obs[o.id], (id) => {
          if (id === M().obs[o.id]) { S.obs[o.id] = id; aviso.textContent = ""; }
          else { delete S.obs[o.id]; sesion.error("obs-" + o.id); aviso.textContent = o.mira; v.irA(M().zona); }
          guardar(); preguntas(); actualizar();
        }));
      }
    }
    const aviso = p("", "aviso"); aviso.setAttribute("role", "status");
    v.alCambiar(() => { preguntas(); actualizar(); });
    preguntas();
    return [p("Esta es la laminilla sin etiqueta. Está fuera de foco."), v.el, aviso, caja];
  },
  respuesta: () => {
    const cont = h("div", {}), r = M().reino;
    function pintaR() {
      const aviso = p("", "aviso"); aviso.setAttribute("role", "status");
      cont.replaceChildren(
        h("ul", { class: "lo-visto" }, OBSERVAR.map((o) => h("li", {}, o.opciones.find(([id]) => id === S.obs[o.id])?.[1] || "—"))),
        h("h3", {}, "La laminilla es de…"), opciones("reino", [["planta", "Planta"], ["animal", "Animal"]], S.reino, (id) => { S.reino = id; S.resuelta = false; guardar(); pintaR(); actualizar(); }),
        h("h3", {}, "Lo sé porque…"), opciones("razon", barajar(RAZONES.map((x) => [x.id, x.texto]), 3), S.razon, (id) => { S.razon = id; S.resuelta = false; guardar(); pintaR(); actualizar(); }),
        aviso);
      if (!S.reino || !S.razon) return;
      const raz = RAZONES.find((x) => x.id === S.razon);
      if (S.reino === r && raz.de === r) {
        S.resuelta = true; guardar();
        cont.append(p(`Sí: es de ${r}, y tu razón lo demuestra.`, "bien"), porque(r), etiqueta());
      } else {
        sesion.error(S.reino !== r ? "reino" : "razon-" + raz.id);
        aviso.textContent = raz.de === "ninguno" ? raz.si
          : S.reino === r ? "Acertaste el reino, pero esa razón es del otro reino y no es lo que marcaste aquí. ¿Qué viste que solo tenga este?"
          : raz.de === r ? "Tu razón sí es lo que viste, pero apunta al otro reino. Revisa cuál de los dos tiene eso."
          : "Eso no es lo que marcaste en esta laminilla. Mira otra vez tus tres observaciones.";
      }
    }
    function etiqueta() {
      const e = S.etiqueta, bien = () => e.que === M().que && e.evidencia === r;
      const caja = h("div", { class: "etiqueta-caja" });
      const pinta = () => {
        caja.replaceChildren(h("h3", {}, "Escribe su etiqueta"),
          h("div", { class: "etiqueta", "aria-label": "La etiqueta de la laminilla" }, h("b", {}, e.que ? QUE_ES[e.que] : "¿Qué es?"), h("span", {}, r === "planta" ? "Planta" : "Animal"),
            h("small", {}, e.evidencia ? (e.evidencia === "planta" ? "Tiene pared celular" : "Solo tiene membrana") : "¿Cómo lo supe?")),
          opciones("que", Object.entries(QUE_ES), e.que, (id) => { e.que = id; guardar(); pinta(); actualizar(); }),
          opciones("evidencia", [["planta", "Tiene pared celular"], ["animal", "Solo tiene membrana"]], e.evidencia, (id) => { e.evidencia = id; guardar(); pinta(); actualizar(); }),
          e.que && e.evidencia ? p(bien() ? "Etiqueta lista." : "La etiqueta no cuadra con lo que encontraste: en la caja solo había cebolla (planta) y mejilla (animal).", bien() ? "bien" : "aviso") : null);
      };
      pinta(); return caja;
    }
    pintaR();
    return [p("Esto fue lo que viste:"), cont];
  },
  prediccion: () => [
    p(M().reino === "planta" ? "Ya sabes que tu laminilla es de cebolla. Ahora vas a ponerle una gota de agua con sal a una célula de cebolla."
      : "En la caja también estaba la laminilla de cebolla, la de planta. Ahora vas a ponerle una gota de agua con sal a una de sus células."),
    h("h3", {}, PREDICCION.pregunta),
    opciones("prediccion", PREDICCION.opciones, S.prediccion, (id) => { S.prediccion = id; guardar(); pintar(); }),
    S.prediccion ? p("Anotado. Aquí no hay respuesta mala: en el paso que sigue lo compruebas.", "bien") : null,
  ],
  celula: () => {
    const c = S.celula, dicho = PREDICCION.opciones.find(([id]) => id === S.prediccion)?.[1] || "";
    return [
      p("En la mesa hay frascos con agua con sal y agua de la llave. Pon gotas de agua con sal junto al cubreobjetos y jala del otro lado con el papel. Luego haz lo mismo con agua."),
      boton(c.despegada ? "Abrir otra vez la célula" : "Abrir la célula", () => abrirMarco("../sub-celula-vegetal/c/index.html", "Célula de cebolla",
        (w) => {
          const e = w && w.__sub && w.__sub.listo() ? w.__sub.estado() : null;
          if (!e) { $("marco-estado").textContent = "Cargando la célula…"; return; }
          if (e.despegada && !c.despegada) { c.despegada = true; guardar(); }
          if (e.recuperada && !c.recuperada) { c.recuperada = true; guardar(); }
          $("marco-estado").textContent = !c.despegada ? "Falta: agua con sal y jalar con el papel, hasta que lo de adentro se despegue."
            : !c.recuperada ? "Se despegó. Ahora pon agua de la llave para ver si regresa, o vuelve a la unidad." : "Listo: regresó a su lugar. Vuelve a la unidad.";
        }, () => {}), "principal grande"),
      h("ul", { class: "lista-hecho" }, h("li", { "data-hecho": String(c.despegada) }, "Lo de adentro se despegó de la orilla"), h("li", { "data-hecho": String(c.recuperada) }, "Con agua, regresó a su lugar")),
      c.despegada ? h("div", {}, p(`Dijiste: «${dicho}». Pasó esto: lo de adentro se encogió y se despegó de la orilla.`, "fuerte"), porque("plasmolisis")) : null,
    ];
  },
  cuaderno: () => {
    const e = S.etiqueta, dicho = PREDICCION.opciones.find(([id]) => id === S.prediccion)?.[1] || "—";
    return [
      p("Esto es lo que irá a tu cuaderno:"),
      h("dl", { class: "resumen" },
        h("dt", {}, "Etiqueta"), h("dd", {}, `${QUE_ES[e.que] || "—"} · ${M().reino} · ${e.evidencia === "planta" ? "tiene pared celular" : "solo tiene membrana"}`),
        h("dt", {}, "Mi predicción"), h("dd", {}, dicho),
        h("dt", {}, "Lo que pasó"), h("dd", {}, S.celula.despegada ? `Con agua con sal lo de adentro se despegó de la orilla${S.celula.recuperada ? "; con agua regresó" : ""}.` : "—")),
      hueco("el cuaderno. Lo está haciendo otro equipo y todavía no llega a esta página, así que por ahora esto solo se queda en este aparato y no se puede imprimir."),
    ];
  },
  prueba: () => {
    const clave = otra(), m = MUESTRAS[clave], R = S.reto || (S.reto = {}), cont = h("div", {});
    const v = visor(clave, { enfocada: true });
    function pintaP() {
      const hechoReto = R.reino && R.razon;
      const raz = RAZONES.find((x) => x.id === R.razon);
      cont.replaceChildren(
        h("h3", {}, "Reto: otra laminilla sin etiqueta"), v.el,
        opciones("reto-reino", [["planta", "Planta"], ["animal", "Animal"]], R.reino, (id) => { if (!hechoReto) { R.reino = id; guardar(); pintaP(); } }),
        opciones("reto-razon", barajar(RAZONES.map((x) => [x.id, x.texto]), 5), R.razon, (id) => { if (!hechoReto) { R.razon = id; guardar(); pintaP(); } }),
        hechoReto ? p(R.reino === m.reino && raz.de === m.reino ? `Bien: es de ${m.reino}.` : `Es de ${m.reino}. ${PORQUE[m.reino][0]}`, R.reino === m.reino && raz.de === m.reino ? "bien" : "aviso") : null,
        hechoReto ? boton("Intentar el reto otra vez", () => { S.reto = {}; guardar(); pintar(); }, "chico") : null,
        ...PREGUNTAS.flatMap((pr, i) => {
          const dada = S.prueba[i];
          return [h("h3", {}, `${i + 1}. ${pr.pregunta}`),
            opciones("p" + i, pr.opciones.map((t, k) => [String(k), t]), dada, (k) => { if (dada == null) { S.prueba[i] = k; sesion.pregunta(Number(k) === pr.correcta); guardar(); pintaP(); actualizar(); } }),
            dada != null ? p((Number(dada) === pr.correcta ? "Sí. " : "No. ") + pr.porque, Number(dada) === pr.correcta ? "bien" : "aviso") : null];
        }));
      const n = Object.keys(S.prueba).length;
      if (n === PREGUNTAS.length) {
        const bien = PREGUNTAS.filter((pr, i) => Number(S.prueba[i]) === pr.correcta).length;
        cont.append(p(`Terminaste: ${bien} de ${PREGUNTAS.length} preguntas bien.`, "fuerte"), boton("Contestar otra vez", () => { S.prueba = {}; guardar(); pintar(); }, "chico"));
      }
    }
    pintaP();
    return [p("Sin ayuda y sin prisa. Puedes repetirlo las veces que quieras."), cont];
  },
};
// qué falta para poder seguir (texto), o "" si ya se puede
const FALTA = {
  misterio: () => "",
  microscopio: () => (S.micro ? "" : "Abre el microscopio y enfoca, o toca «Ya enfoqué con el microscopio»."),
  muestra: () => (Math.abs(S.foco - S.focoBueno) > 4 ? "Enfoca la laminilla." : OBSERVAR.every((o) => S.obs[o.id]) ? "" : "Marca las tres cosas que ves."),
  respuesta: () => (!S.resuelta ? "Elige el reino y una razón que lo demuestre." : S.etiqueta.que === M().que && S.etiqueta.evidencia === M().reino ? "" : "Escribe la etiqueta."),
  prediccion: () => (S.prediccion ? "" : "Elige qué crees que va a pasar."),
  celula: () => (S.celula.despegada ? "" : "Abre la célula y despega lo de adentro con agua con sal."),
  cuaderno: () => "",
  prueba: () => "Este es el último paso.",
};

// ---------------------------------------------------------------- pintar la página
const paso = () => PASOS[S.paso];
function actualizar() {
  const f = FALTA[paso()]();
  $("falta").textContent = f;
  const seguir = /** @type {HTMLButtonElement} */ ($("seguir"));
  seguir.disabled = !!f; seguir.hidden = S.paso === PASOS.length - 1;
  seguir.textContent = S.paso === 0 ? "Investigar" : "Seguir";
  /** @type {HTMLButtonElement} */ ($("atras")).disabled = S.paso === 0;
}
function pintar() {
  S.llego = Math.max(S.llego, S.paso);
  $("titulo").textContent = TITULOS[paso()];
  document.title = `${TITULOS[paso()]} · Lo vivo de cerca · Códice Vivo`;
  $("camino").replaceChildren(...PASOS.map((id, i) => h("li", { "aria-current": i === S.paso ? "step" : null, "data-visto": String(i <= S.llego) },
    h("button", { type: "button", disabled: i > S.llego, onclick: () => ir(i), "aria-label": `Paso ${i + 1} de ${PASOS.length}: ${NOMBRES[id]}` }, h("span", {}, String(i + 1)), h("em", {}, NOMBRES[id])))));
  $("paso").replaceChildren(...PINTA[paso()]().filter(Boolean));
  $("paso").dataset.paso = paso();
  actualizar(); guardar();
}
function ir(i, enfocar = true) {
  if (i < 0 || i >= PASOS.length || i > S.llego + 1) return;
  if (i > S.paso && FALTA[paso()]() && i > S.llego) return;
  S.paso = i; pintar(); window.scrollTo(0, 0);
  if (enfocar) $("titulo").focus({ preventScroll: true });
  sesion.pasos(1);
}
$("seguir").addEventListener("click", () => { if (!FALTA[paso()]()) ir(S.paso + 1); });
$("atras").addEventListener("click", () => ir(S.paso - 1));
addEventListener("keydown", (e) => {
  const t = /** @type {HTMLElement} */ (e.target);
  if (!marco.hidden) { if (e.key === "Escape") cerrarMarco(); return; }
  if (t.closest("input, select, textarea, dialog, [role=dialog]")) return;
  if (e.key === "PageDown" || e.key === "ArrowRight") { if (!FALTA[paso()]()) ir(S.paso + 1); e.preventDefault(); }
  if (e.key === "PageUp" || e.key === "ArrowLeft") { ir(S.paso - 1); e.preventDefault(); }
});
// empezar de nuevo: pide confirmar aquí mismo
$("de-nuevo").addEventListener("click", () => { $("de-nuevo-seguro").hidden = false; $("de-nuevo-si").focus(); });
$("de-nuevo-no").addEventListener("click", () => { $("de-nuevo-seguro").hidden = true; });
$("de-nuevo-si").addEventListener("click", () => { $("de-nuevo-seguro").hidden = true; S = nuevo(); sesion.reiniciar(); pintar(); window.scrollTo(0, 0); });

$("creditos-lista").replaceChildren(...Object.values(MUESTRAS).map((m) => h("li", {}, `«${m.credito.titulo}», ${m.credito.autor}, ${m.credito.licencia}. `, h("a", { href: m.credito.enlace, rel: "noopener" }, "Wikimedia Commons"), ". Recortada.")));
pintar();
/** @type {any} */ (window).__unidad = { listo: true, estado: () => JSON.parse(JSON.stringify({ ...S, pasoId: paso(), falta: FALTA[paso()](), retoMuestra: otra(), marco: !marco.hidden })) };
document.documentElement.dataset.listo = "1";
