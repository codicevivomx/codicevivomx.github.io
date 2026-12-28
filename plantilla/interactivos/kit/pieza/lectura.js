// Molde · leer la escala. El alumno mira el instrumento y pone el número en una cinta que gira con el dedo, sin teclado. El molde nunca se lo dice
// antes. Si no coincide, no hay regaño: su marca aparece SOBRE la escala junto a lo que de verdad marca, y lo intenta otra vez. A la segunda, la
// marca se mueve con la cinta: así se ve qué número es cada rayita y nadie se queda atorado.
// Sirve para cualquier escala, vertical u horizontal: dinamómetro, balanza, probeta, termómetro, regla.
//
// En los datos, en un paso de "guia" o de "desvios" que además trae "boton" (lo que dice para revisar) y su "vista" de cerca:
//   "lee": { "control": "leo_N",        un control «desliza» de tacto.json, con muescas: es la cinta (min, max y nombre, de "variables")
//            "valor": "marca_N",        lo que marca el instrumento, con su error si lo tiene (un cero corrido también se lee)
//            "division": 0.1, "unidad": "N",      la rayita más chica. Vale la rayita más cercana; si quedó entre dos, valen las dos
//            "que": "el disco rojo",    lo que señala en la escala
//            "guarda": "peso_aluminio", así se llama su lectura en los textos, las condiciones y el cuaderno. Es SU número, no el del motor
//            "vista_lejos": "escala",   desde dónde se mira si su marca quedó tan lejos que de cerca no se ve
//            "bien": "…" }              una frase al acertar (opcional)
// Quien dibuja dice dónde está la escala, lo mismo que para las marcas: enEscala(control, valor) → { izq, der }, las dos orillas en px, o null.
// Agrega al estado: «<guarda>» y «fallas_<guarda>» (cuántas veces no coincidió; no se le muestra como error).
import { compilar } from "../condicion.js";
import { alTocar, arrastra } from "./marca.js";

const NS = "http://www.w3.org/2000/svg", LEIDO_MS = 1500, SE_MUEVE_A_LA = 2, HOLGURA = 0.6;      // media rayita, y un poco: una aguja justo a la mitad vale por los dos lados
const f1 = (/** @type {number} */ v) => v.toFixed(1), alA = (/** @type {string} */ que) => (que.startsWith("el ") ? `al ${que.slice(3)}` : `a ${que}`), cifras = (/** @type {number} */ d) => (String(d).split(".")[1] || "").length;
/** ¿esa lectura es la rayita más cercana? @param {number} puesto @param {number} real @param {number} division */
export const seLee = (puesto, real, division) => Number.isFinite(real) && Math.abs(puesto - real) <= HOLGURA * division + 1e-9;

export const conLectura = () => (/** @type {any} */ P) => {
  const app = P.$("app"), V = Object.fromEntries((P.datos.variables || []).map((/** @type {any} */ v) => [v.id, v])), PASOS = [...(P.datos.guia || []), ...(P.datos.desvios || [])].filter((/** @type {any} */ g) => g.lee);
  const problemas = /** @type {string[]} */ ([]), F = new Map(PASOS.map((/** @type {any} */ g) => { const f = compilar(g.lee.valor); if (!f) problemas.push(`leer ${g.id}: no se entiende «${g.lee.valor}»`); return [g.lee, f]; }));
  const caja = document.createElement("div"), num = document.createElement("p"), menos = document.createElement("button"), mas = document.createElement("button"), cinta = document.createElement("div"), svg = document.createElementNS(NS, "svg");
  caja.id = "lector"; caja.hidden = true; num.className = "pz-lee-num"; menos.type = mas.type = "button"; menos.textContent = "−"; mas.textContent = "+"; menos.className = mas.className = "pz-lee-boton"; cinta.className = "pz-lee-cinta"; cinta.tabIndex = 0; cinta.setAttribute("role", "slider");
  svg.setAttribute("class", "pz-marcas pz-lectura"); svg.setAttribute("aria-hidden", "true"); caja.append(menos, num, mas, cinta); app.insertBefore(svg, P.$("dice")); app.insertBefore(caja, P.$("dice"));
  const guardado = /** @type {Record<string, number>} */ ({}), fallas = /** @type {Record<string, number>} */ ({});
  /** @type {any} */ let lee = null, escala = null, estado = "lee", puesto = 0, real = 0, veces = 0, desde = 0, lejos = false, primera = true, alcance = 0, escrito = "", pintado = "", rep = 0;
  const T = () => P.motores.Tlamatini, CT = () => P.motores.Maitl.CT, S = () => P.motores.Caquiztli?.S, quieto = () => document.documentElement.dataset.movimientoReducido === "si" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const e = () => parseFloat(getComputedStyle(app).getPropertyValue("--e")) || 1;
  const rayita = (/** @type {number} */ x) => { const { min, max } = V[lee.control]; return Math.min(max, Math.max(min, +(Math.round(x / lee.division) * lee.division).toFixed(cifras(lee.division)))); };
  const dicho = (/** @type {number} */ x) => `${x.toFixed(cifras(lee.division))} ${lee.unidad || ""}`.trim(), cuanto = () => +(F.get(lee)?.(P.estado()) ?? NaN);
  const pxRaya = () => { const { min, max } = V[lee.control]; return Math.min(16, Math.max(9, 900 / ((max - min) / lee.division))) * e(); };
  const sigueLaCinta = () => estado === "falla" && veces >= SE_MUEVE_A_LA;
  /** hacia dónde quedó su marca, visto en la pantalla: sirve para una escala que sube, que baja o que va de lado */
  function lado() {
    if (seLee(puesto, real, lee.division)) return "";
    const a = escala?.enEscala(lee.control, puesto), b = escala?.enEscala(lee.control, real); if (!a || !b) return puesto > real ? "de más" : "de menos";
    const dx = a.der[0] - b.der[0], dy = a.der[1] - b.der[1]; return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "a la derecha" : "a la izquierda") : dy > 0 ? "más abajo" : "más arriba";
  }

  /** de cerca, cuánto se alcanza a ver para cada lado de la aguja. Se mide con la cámara quieta y sin la lupa, y sirve mientras dure el paso */
  function mide() {
    const TL = P.motores.Tlahcuilo; if (alcance || !TL?.hueco || TL.moviendo || TL.LUPA?.cerca || T().vista !== T().v.vista) return;
    const { min, max } = V[lee.control], a = escala?.enEscala(lee.control, min), b = escala?.enEscala(lee.control, max), z = TL.hueco(); if (!a || !b) return;
    const dx = Math.abs(a.der[0] - b.der[0]), dy = Math.abs(a.der[1] - b.der[1]); alcance = ((dy > dx ? z.h : z.w) / 2 - 26 * e()) / (Math.max(dx, dy) / (max - min));
  }
  const quedaLejos = () => !!lee.vista_lejos && alcance > 0 && Math.abs(puesto - real) > alcance;
  function movio() { if (sigueLaCinta()) { puesto = rayita(P.E[lee.control]); lejos = quedaLejos(); } else lejos = false; T().evaluar(P.estado()); }
  function paso(/** @type {number} */ n) { if (!lee || estado === "bien") return; P.poner(lee.control, rayita(rayita(P.E[lee.control]) + n * lee.division)); movio(); }
  for (const [b, n] of /** @type {[HTMLButtonElement, number][]} */ ([[menos, -1], [mas, 1]])) {      // un toque, una rayita; si se deja puesto, sigue
    let siguio = false; const para = () => { clearTimeout(rep); rep = 0; };
    b.addEventListener("pointerdown", () => { para(); siguio = false; const otra = (/** @type {number} */ ms) => { rep = window.setTimeout(() => { siguio = true; paso(n); otra(70); }, ms); }; otra(420); });
    for (const t of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(t, para);
    alTocar(b, () => { if (!siguio) paso(n); siguio = false; }); addEventListener("pz-cancela", para);
  }
  arrastra(cinta, {
    toma() { if (lee && estado !== "bien") CT().tomar(lee.control); },
    mueve(/** @type {number} */ dx) { if (!lee || estado === "bien") return; CT().empujar(lee.control, -dx / pxRaya() * lee.division); movio(); },      // la cinta va con el dedo
    suelta() { if (!lee) return; CT().soltar(lee.control); if (estado !== "bien") P.poner(lee.control, rayita(P.E[lee.control])); },
  });
  cinta.addEventListener("keydown", (/** @type {KeyboardEvent} */ ev) => {
    const n = /** @type {Record<string, number>} */ ({ ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 })[ev.key];
    if (n) { ev.preventDefault(); paso(n); } else if (ev.key === "Enter") { ev.preventDefault(); revisa(); }
  });

  function revisa() {
    if (!lee || estado === "bien") return;
    real = cuanto(); puesto = rayita(P.E[lee.control]); P.poner(lee.control, puesto); desde = performance.now();
    if (seLee(puesto, real, lee.division)) { estado = "bien"; primera = false; guardado[lee.guarda] = puesto; lejos = false; suena("bien"); }
    else {
      estado = "falla"; veces++; fallas[`fallas_${lee.guarda}`] = (fallas[`fallas_${lee.guarda}`] || 0) + 1; suena("mira");
      lejos = quedaLejos(); P.motores.Tlahcuilo?.LUPA?.regresa();      // que se vean las dos marcas
    }
    P.cambio(true);
  }
  const suena = (/** @type {string} */ k) => { const x = P.datos.sonidos?.lectura?.[k]; if (x) S()?.suena(x); };

  function pintaCinta() {
    const E = e(), x = P.E[lee.control], w = cinta.clientWidth, u = pxRaya(), { min, max, nombre } = V[lee.control], t = rayita(x).toFixed(cifras(lee.division)), firma = [f1(x / lee.division * 10), w, u, estado].join(); if (firma === pintado || !w) return; pintado = firma;
    num.innerHTML = `<b>${t}</b> ${lee.unidad || ""}`; let h = "";
    const n0 = Math.max(Math.round(min / lee.division), Math.floor(x / lee.division - w / 2 / u)), n1 = Math.min(Math.round(max / lee.division), Math.ceil(x / lee.division + w / 2 / u)), alto = 40 * E;
    for (let n = n0; n <= n1; n++) { const cx = w / 2 + (n - x / lee.division) * u, a = n % 10 === 0 ? 26 : n % 5 === 0 ? 19 : 12; h += `M${f1(cx)} ${f1(alto - a * E)}V${f1(alto)}`; }
    cinta.innerHTML = `<svg width="${w}" height="${f1(alto + 4)}" aria-hidden="true"><path d="${h}"/><path class="aqui" d="M${f1(w / 2)} ${f1(6 * E)}V${f1(alto + 2)}"/></svg>`;
    for (const [k, y] of Object.entries({ "aria-label": `${nombre}. Enter para revisar`, "aria-valuemin": min, "aria-valuemax": max, "aria-valuenow": t, "aria-valuetext": dicho(+t) })) cinta.setAttribute(k, String(y));
  }
  /** su marca y lo que de verdad señala, atravesadas en la escala, vaya como vaya */
  function pintaEscala(/** @type {number} */ ahora) {
    let h = "";
    if (lee && escala && estado !== "lee") {
      const E = e(), u = quieto() ? 1 : Math.min(1, (ahora - desde) / 450), k = u * u * (3 - 2 * u), r = escala.enEscala(lee.control, real), m = escala.enEscala(lee.control, puesto), bien = estado === "bien", z = P.motores.Tlahcuilo?.hueco?.(), seVe = (/** @type {any} */ q) => q && (!z || (q.der[1] > z.y && q.der[1] < z.y + z.h && q.izq[0] > z.x - 20 && q.der[0] < z.x + z.w + 20));      // lo que quedó detrás de un botón no se dibuja
      const linea = (/** @type {any} */ q, /** @type {string} */ c, /** @type {number} */ g) => { const dx = q.der[0] - q.izq[0], dy = q.der[1] - q.izq[1], l = Math.hypot(dx, dy) || 1, s = 6 * E, a = [q.izq[0] - dx / l * s, q.izq[1] - dy / l * s], b = [q.der[0] + dx / l * s, q.der[1] + dy / l * s], d = `M${f1(a[0])} ${f1(a[1])}L${f1(a[0] + (b[0] - a[0]) * k)} ${f1(a[1] + (b[1] - a[1]) * k)}`; h += `<path class="sombra" stroke-width="${f1((g + 4) * E)}" d="${d}"/><path class="${c}" stroke-width="${f1(g * E)}" d="${d}"/>`; return { b, n: [dx / l, dy / l] }; };
      if (seVe(r) && !bien) linea(r, "real", 5);
      if (seVe(m)) {
        const { b, n } = linea(m, bien ? "bien" : "banda", 6), t = puesto.toFixed(cifras(lee.division)), a = Math.max(56, 24 + t.length * 13) * E, al = 40 * E, cx = Math.min(innerWidth - a / 2 - 8, b[0] + n[0] * (a / 2 + 4 * E)), cy = b[1] + n[1] * (al / 2 + 4 * E);
        h += `<rect class="${bien ? "asa bien" : "asa"}" x="${f1(cx - a / 2)}" y="${f1(cy - al / 2)}" width="${f1(a)}" height="${f1(al)}" rx="${f1(al / 2)}"/><text class="cifra" x="${f1(cx)}" y="${f1(cy + 7.6 * E)}" font-size="${f1(21 * E)}">${t}</text>`;
      }
    }
    if (h !== escrito) { escrito = h; svg.innerHTML = h; }
  }

  return {
    nombre: "lectura", revisa, get estado_() { return estado; }, get lee() { return lee; },
    conectar() { escala = Object.values(P.motores).find((/** @type {any} */ c) => c.enEscala); },
    estado: () => ({ ...guardado, ...fallas }),
    reinicio() { for (const o of [guardado, fallas]) for (const k of Object.keys(o)) delete o[k]; primera = true; },
    guarda: () => ({ guardado: { ...guardado }, fallas: { ...fallas } }), recuerda(/** @type {any} */ x) { Object.assign(guardado, x.guardado); Object.assign(fallas, x.fallas); primera = !Object.keys(guardado).length; },
    /** ya: regresa a una lectura a medias; la cinta se queda donde la dejó */
    alEntrar(/** @type {any} */ v, /** @type {string} */ _id, /** @type {boolean} */ ya) { lee = v.lee || null; estado = "lee"; veces = 0; alcance = 0; lejos = false; pintado = ""; clearTimeout(rep); if (lee && !ya) P.poner(lee.control, lee.empieza ?? V[lee.control].min, "reinicio"); caja.hidden = !lee; },
    /** lo que dice el paso mientras se lee; null: lo que trae escrito */
    dice(/** @type {any} */ v) {
      if (!v.lee) return null;
      if (estado === "lee") return primera ? { texto: `${v.texto} ${matchMedia("(pointer: coarse)").matches ? "Con dos dedos" : "Con la rueda del ratón"} te acercas más.` } : null;
      if (estado === "bien") return { titulo: `Sí: ${dicho(puesto)}`, texto: lee.bien || `Es la rayita más cercana ${alA(lee.que)}.`, boton: "" };
      const d = lado(), vista = lejos ? lee.vista_lejos : undefined;
      if (sigueLaCinta()) return { titulo: d ? `Tu marca está ${d}` : "¡Ahí es!", texto: d ? `Ahora se mueve contigo: gira la cinta y llévala hasta ${lee.que}.` : "Mira qué número es y tócalo.", vista };
      return { titulo: `Tu marca quedó ${d}`, texto: `La línea azul es ${lee.que}. Cada rayita vale ${dicho(lee.division)}. Inténtalo otra vez.`, vista };
    },
    boton(/** @type {any} */ v) { if (!v.lee) return false; revisa(); return true; },
    evaluar() { if (lee && estado === "bien" && performance.now() - desde > LEIDO_MS) T().sigue(); },
    dibujar(/** @type {number} */ t) { if (lee) { mide(); pintaCinta(); } pintaEscala(t); },
    revisar: () => [...problemas, ...(escala || !PASOS.length ? [] : ["leer: nadie dice dónde está la escala (enEscala)"]), ...PASOS.filter((/** @type {any} */ g) => !P.motores.Maitl?.CT.ids.includes(g.lee.control)).map((/** @type {any} */ g) => `leer ${g.id}: «${g.lee.control}» no está en tacto.json`)],
  };
};
