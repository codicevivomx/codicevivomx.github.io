// Qué tapa la interfaz: la mano, el control que se usa y lo que se está mirando. Regla 7 de comodidad (28 dic): nada tapa lo que se está mirando.
// Corre dentro de la página, en una pieza con kit/ojos-y-manos.js. Lo que hay que cuidar lo declara la pieza: `senala` y `mira` en el paso, y `enPantalla(id)`; la mano es "mano". El campo del ocular cuenta siempre.
//   revisaTapado()                 con la vista quieta. Regresa { mide: { "control interruptor": { tapado: 0, por: [] }, … }, mal }: pasa si «mal» está vacío
//   vigilaTapado()                 mide en cada cuadro, para un movimiento o un cambio. termina() regresa lo peor de cada cosa, en qué cuadro y en cuántos la midió
// Las posiciones de un control («4×», «10×»…) cuentan solas si su número está puesto: ninguno las tapa, y la que se ve sin número sale como «sin número».
// Si la pieza no declara nada, falla: no sale bien callada. Límites, en % de su superficie: lo que se mira, el control y una posición, 2 (la orilla de una letra); la mano, 15.
// La mano son los dedos de la que trabaja, en puntos o cajas: nada si no hay ninguna puesta o si ya se va. El antebrazo no cuenta: entra por la orilla y siempre pasa por debajo de lo de abajo.
// Al revés, si la frase se lee sobre lo que tiene detrás, lo mide revisar-luz.js.
// No ve lo que no es de la interfaz única, ni lo que tapa la propia mano: eso lo cuida `ve` en las manos.
{
  const LIMITE = { mira: 2, control: 2, posicion: 2, mano: 15 }, k = document.createElement("canvas").getContext("2d");
  const om = () => /** @type {any} */ (document.querySelector("[data-om]"));
  const declara = () => om().mide?.() || { mira: [], enPantalla: () => null };      // un kit de antes del 28 dic no dice nada: falla por falta de datos
  const caja = (r) => ({ left: r.left, top: r.top, right: r.right, bottom: r.bottom });
  // cuánto se ve un elemento, con lo que se difuminan sus padres
  const seVe = (x) => { let o = 1; for (let q = x; q instanceof Element; q = q.parentElement) { const s = getComputedStyle(q); if (s.visibility === "hidden" && q === x || s.display === "none") return 0; o *= +s.opacity; } return o; };
  /** un lugar, en puntos: una lista tal cual; una silueta o una caja, cada pocos píxeles */
  function puntos(lugar) {
    if (!lugar) return []; const redondo = lugar instanceof Element && getComputedStyle(lugar).borderRadius === "50%"; if (lugar instanceof Element) lugar = lugar.getBoundingClientRect(); if (Array.isArray(lugar)) return lugar.filter((p) => p.x >= 0 && p.y >= 0 && p.x < innerWidth && p.y < innerHeight);
    const d = typeof lugar === "string" ? new Path2D(lugar) : null; let r = lugar;
    if (d) { const g = document.createElementNS("http://www.w3.org/2000/svg", "svg"), p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", lugar); g.style.cssText = "position:fixed;left:0;top:0;visibility:hidden"; g.append(p); document.body.append(g); const b = p.getBBox(); g.remove(); r = { left: b.x, top: b.y, right: b.x + b.width, bottom: b.y + b.height }; }
    const paso = Math.max(1, Math.sqrt((r.right - r.left) * (r.bottom - r.top) / 900)), L = [];
    for (let y = r.top + paso / 2; y < r.bottom; y += paso) for (let x = r.left + paso / 2; x < r.right; x += paso) if (d ? k.isPointInPath(d, x, y, "evenodd") : !redondo || Math.hypot(x - (r.left + r.right) / 2, y - (r.top + r.bottom) / 2) < (r.right - r.left) / 2) L.push({ x, y });
    return L;
  }
  /** todo lo que la interfaz tiene encima del instrumento. El velo de la frase va detrás de él y no cuenta */
  function encima() {
    const U = om(), L = []; const pon = (x, que, r = x.getBoundingClientRect(), redondo = false) => { if (r.width > 1 && r.height > 1 && seVe(x) > .1) L.push({ que, redondo, nodo: x, ...caja(r) }); };
    const dice = (x) => (x.getAttribute("aria-label") || x.textContent).trim().replace(/\s+/g, " ").slice(0, 30);
    for (const x of U.querySelectorAll(".om-v, .om-senal, .om-numero, .om-ficha, .om-largo, .om-hoja[open]")) if (!x.closest("dialog") || x.matches("dialog")) pon(x, `«${dice(x)}»`, undefined, x.matches(".om-redondo"));
    for (const x of U.querySelectorAll(".om-cerca > div")) pon(x, "el círculo «de cerca»", undefined, true);
    for (const x of U.querySelectorAll(".om-campo")) pon(x, "el campo del ocular", undefined, true);
    const t = document.createRange(); for (const x of U.querySelectorAll(".om-dicho, .om-frase .om-texto")) { t.selectNodeContents(x); for (const r of t.getClientRects()) pon(x, `la frase «${dice(x)}»`, r); }
    for (const x of U.querySelectorAll(".om-rayas")) pon(x, "las rayitas");
    // el velo del botón de abajo, en celular: desde donde ya tapa más de la mitad
    if (innerWidth < 900) for (const x of U.querySelectorAll(".om-abajo > div")) { const r = x.getBoundingClientRect(); if (r.height > 1) pon(x, "el velo de abajo", new DOMRect(0, r.top - 22 + .31 * (r.height + 40), innerWidth, innerHeight)); }
    return L;
  }
  const cubre = (e, p) => p.x >= e.left && p.x <= e.right && p.y >= e.top && p.y <= e.bottom && (!e.redondo || Math.hypot(p.x - (e.left + e.right) / 2, p.y - (e.top + e.bottom) / 2) <= (e.right - e.left) / 2);
  /** la orilla que señala va por fuera de su control, pero puede pisar otra cosa */
  const trazos = () => [...om().querySelectorAll(".om-trazos > g:not([data-fuera])")].map((g) => ({ de: g.dataset.senal, d: g.querySelector(".om-orilla-blanca")?.getAttribute("d"), a: parseFloat(getComputedStyle(g.querySelector(".om-orilla-blanca") || g).strokeWidth) })).filter((x) => x.d);
  function mide() {
    const D = declara(), mira = D.mira, E = encima(), T = trazos(), R = {};
    const cosas = [...mira.map((q) => ["mira", q]), ...(D.senala ? [["control", D.senala]] : []), ...(D.posiciones || []).map((q) => ["posicion", q.es, q.lugar]), ["mano", "mano"]];
    for (const [tipo, id, lugar] of cosas) {
      const sitio = lugar || D.enPantalla(id), P = puntos(sitio); if (!P.length) { R[tipo === "mano" ? "mano" : `${tipo} ${id}`] = null; continue; }
      const por = {}; let n = 0;
      for (const p of P) { let si = false; for (const e of E) if (e.nodo !== sitio && cubre(e, p)) { por[e.que] = (por[e.que] || 0) + 1; si = true; } if (tipo !== "posicion") for (const x of T) if (x.de !== id) { const d = new Path2D(x.d); k.lineWidth = x.a; if (k.isPointInStroke(d, p.x, p.y) && !k.isPointInPath(d, p.x, p.y, "evenodd")) { por["la señal"] = (por["la señal"] || 0) + 1; si = true; } } if (si) n++; }
      R[tipo === "mano" ? "mano" : `${tipo} ${id}`] = { tapado: Math.round(n / P.length * 1000) / 10, por: Object.entries(por).sort((a, b) => b[1] - a[1]).map(([q, c]) => `${q} ${Math.round(c / P.length * 100)} %`) };
    }
    return R;
  }
  const seTapa = (R, limite) => Object.entries(R).filter(([q, r]) => r && r.tapado > limite[q.split(" ")[0]]).map(([q, r]) => ["se tapa", `${q}: ${r.tapado} % · ${r.por.join(", ")}`]);
  /** lo que se revisa con la vista quieta */
  function pendientes(R) {
    const U = om(), D = declara(), mal = [], masMenos = U.dataset.botones === "si" && U.querySelector(`.om-rotulo[data-control="${D.senala}"]`), abierta = !!U.dataset.hoja, azul = [...U.querySelectorAll(".om-abajo .om-decide.principal")].find((x) => seVe(x) > .5);
    if (!D.declara) mal.push(["sin datos", "la pieza no trae enPantalla: no se puede saber qué se tapa"]);
    for (const [q, r] of Object.entries(R)) if (!r && q !== "mano") mal.push(["sin datos", `${q} no dice dónde está en la pantalla`]);
    if (D.senala && !abierta && !masMenos && !U.querySelector(`.om-trazos > g[data-senal="${D.senala}"]:not([data-fuera])`)) mal.push(["sin señal", `«${D.frase}» pide ${D.senala} y no está señalado`]);
    if (!abierta) for (const q of D.posiciones || []) if (!q.numero) mal.push(["sin número", `«${q.es}» se ve y no dice cuál es`]);
    if (D.senala && azul) mal.push(["lo hace el azul", `«${azul.textContent.trim()}» es azul mientras el paso pide ${D.senala}`]);
    for (const x of U.querySelectorAll(".om-rotulo:not([data-fuera])")) { const h = x.getAttribute("aria-label")?.split(": ")[1] || ""; if (!h) mal.push(["sin oficio", `«${x.querySelector("b").textContent}» no dice qué hace`]); else if (h.split(/\s+/).length > 4) mal.push(["oficio largo", h]); }
    return mal;
  }
  const pidio = () => (om().dataset.hoja || "luz") !== "luz";      // una hoja que abrió el alumno sí tapa: la pidió. La de Luz no: se abre para ver cómo cambia la muestra
  window.revisaTapado = (limite = {}) => { const R = mide(); return { mide: R, mal: [...pendientes(R), ...(pidio() ? [] : seTapa(R, { ...LIMITE, ...limite }))] }; };
  window.vigilaTapado = (limite = {}) => {
    const peor = {}, veces = {}; let n = 0, sigue = true; const T0 = performance.now();
    const cuadro = () => { if (!sigue) return; n++; if (!pidio()) for (const [q, r] of Object.entries(mide())) if (r) { veces[q] = (veces[q] || 0) + 1; if (!peor[q] || r.tapado > peor[q].tapado) peor[q] = { ...r, cuadro: n, ms: Math.round(performance.now() - T0) }; } requestAnimationFrame(cuadro); }; cuadro();
    return { termina: () => { sigue = false; return { cuadros: n, veces, peor, mal: seTapa(peor, { ...LIMITE, ...limite }) }; } };
  };
}
