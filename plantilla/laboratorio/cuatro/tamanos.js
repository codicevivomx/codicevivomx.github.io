// Los dos encuadres del templo: cuántos metros caben a lo ancho a la distancia del templo (en la imagen, su costado y su frente juntos ocupan unos 100 m) y dónde queda, de 0 a 1.
const TEMPLO = { h: { ancho: 505, x: 0.46, y: 0.47 }, v: { ancho: 245, x: 0.41, y: 0.47 } };
// 2 · Viaje de tamaños: un solo acercamiento continuo, de un virus a un templo. Cada cosa está a escala: «ancho» es cuántos metros reales mide su imagen y «vista» cuántos metros caben cuando te detienes en ella.
//   De dónde sale cada medida: virus, interactivos/vacunas/vacunas.json (100 a 200 nm) · célula, microscopio-demo/fotos/creditos.json (0.375 µm por punto, estimada ±20 %)
//   mechero y separación, sus modelos en metros reales (plato/, tarea «recorte») · templo, historia/tenochtitlan/arquitectura.md (LL2019, p. 206).
const PARADAS = [
  { id: "bio-9", corto: "Virus", foto: "virus", campo: true, ancho: 1.96e-7, vista: 2.1e-7, que: "Un virus del sarampión: de 100 a 200 nanómetros." },
  { id: "bio-8", corto: "Célula", foto: "cebolla", campo: true, ancho: 3.38e-4, vista: 3.5e-4, que: "Células de cebolla: unos 0.25 milímetros de largo (estimado)." },
  { id: "qui-10", corto: "Mechero", recorte: "mechero", ancho: 0.305, vista: 0.32, que: "" },
  { id: "qui-3", corto: "Mezclas", recorte: "separacion", ancho: 0.685, vista: 0.7, que: "" },
  { id: "historia", corto: "Templo", lleno: true, que: "El Templo Mayor: 83.6 metros de base y unos 45 de alto." },
];
const NOMBRES = [[1e-9, "nanómetros"], [1e-6, "micrómetros"], [1e-3, "milímetros"], [1e-2, "centímetros"], [1, "metros"]], UNO = { "nanómetros": "nanómetro", "micrómetros": "micrómetro", "milímetros": "milímetro", "centímetros": "centímetro", metros: "metro" };
/** El largo redondo (1, 2 o 5) más grande que cabe en «m» metros: [metros, su nombre]. */
export function redondo(m) { const p = 10 ** Math.floor(Math.log10(m) + 1e-9), n = [5, 2, 1].find((k) => k * p <= m * (1 + 1e-9)), v = n * p, [u, t] = NOMBRES.filter(([k]) => k <= v * (1 + 1e-9)).at(-1), c = Math.round(v / u); return [v, `${c} ${c === 1 ? UNO[t] : t}`]; }
export function crear({ $, el, boton, de, FOTO, poner, fotos, clip, letrero, quieto, vertical, tema }) {
  let s = 0, capa = null, imgs = [], regla = null, rango = null, corre = 0, parada = -1; const N = PARADAS.length - 1, L = PARADAS.map((p) => Math.log(p.vista || 1));
  const vista = (x) => { const i = Math.min(N - 1, Math.floor(x)); return Math.exp(L[i] + (L[i + 1] - L[i]) * (x - i)); };
  function pinta() {
    const E = $("escena"), lado = Math.min(E.clientWidth * 0.9, E.clientHeight * (innerWidth > innerHeight ? 0.54 : 0.23)), ancha = E.clientWidth, Q = TEMPLO[vertical.matches ? "v" : "h"], cx = vertical.matches ? 0.5 : 0.7, cy = vertical.matches ? 0.335 : 0.47; L[N] = Math.log(Q.ancho * lado / ancha); const W = vista(s); capa.style.setProperty("--lado", lado + "px");
    PARADAS.forEach((p, i) => { const r = p.lleno ? Q.ancho * lado / ancha / W : p.ancho / W, o = Math.min(1, Math.max(0, (Math.log(p.lleno ? 6 : 9) - Math.log(r)) / 1.1)) * Math.min(1, Math.max(0, (r - 0.012) / 0.03)); imgs[i].style.opacity = o.toFixed(3); imgs[i].style.visibility = o ? "visible" : "hidden"; if (p.lleno) imgs[i].style.transformOrigin = `${Q.x * 100}% ${Q.y * 100}%`; const k = p.lleno ? Math.max(0, 1 - 1 / r) : 0; imgs[i].style.transform = `translate(${((cx - Q.x) * k * 100).toFixed(2)}%, ${((cy - Q.y) * k * 100).toFixed(2)}%) scale(${r.toFixed(4)})`; });
    const [m, texto] = redondo(W * 0.45); regla.firstChild.style.width = (m / W * lado).toFixed(1) + "px"; regla.lastChild.textContent = texto; rango.value = s; rango.setAttribute("aria-valuetext", texto);
    const cerca = Math.round(s); if (cerca !== parada) { parada = cerca; const p = PARADAS[cerca], t = de(p.id); tema(t); letrero(t, { que: p.que, credito: t.fotos && t.credito }); marca(p.id); }
  }
  const marca = (id) => { for (const b of $("mando").querySelectorAll(".paradas .boton")) b.setAttribute("aria-pressed", b.dataset.id === id); };
  function viaja(a) { cancelAnimationFrame(corre); if (quieto) { s = a; pinta(); return; } const d = s, t0 = performance.now(), dura = 900 + 900 * Math.abs(a - d); const paso = (t) => { const q = Math.min(1, (t - t0) / dura), k = q * q * q * (q * (q * 6 - 15) + 10); s = d + (a - d) * k; pinta(); if (q < 1) corre = requestAnimationFrame(paso); }; corre = requestAnimationFrame(paso); }
  const mueve = (x) => { cancelAnimationFrame(corre); s = Math.min(N, Math.max(0, x)); pinta(); };
  function montar() {
    capa = el("div", "capa viaje"); imgs = PARADAS.map((p) => { const i = el("img", p.campo ? "campo" : p.lleno ? "lleno" : ""); i.alt = ""; i.src = p.foto ? FOTO[p.foto] : clip(p.recorte || "templo").replace(p.recorte ? /-[hv]$/ : /$^/, "") + ".webp"; return i; }); regla = el("p", "regla"); regla.append(el("i"), el("span")); capa.append(...imgs.toReversed(), regla); parada = -1; poner(capa); pinta();
    let y = null; capa.onpointerdown = (e) => { y = [e.clientY, s]; capa.setPointerCapture(e.pointerId); }; capa.onpointermove = (e) => { if (y) mueve(y[1] + (y[0] - e.clientY) / 260); }; capa.onpointerup = capa.onpointercancel = () => { y = null; }; capa.onwheel = (e) => { e.preventDefault(); mueve(s + e.deltaY / 900); };
  }
  // lo que no tiene un tamaño claro va aparte: no se inventa uno
  function aparte() { const t = de("bio-5"); cancelAnimationFrame(corre); tema(t); poner(fotos(t)); capa = null; letrero(t, { que: "Sin un solo tamaño: compara seres vivos de tamaños muy distintos. Por eso va aparte.", credito: t.credito }); marca("bio-5"); }
  const yo = {
    nombre: "Tamaños", arrastra: true,
    entra(t) {
      rango = el("input"); rango.type = "range"; rango.min = 0; rango.max = N; rango.step = 0.001; rango.setAttribute("aria-label", "De lo más chico a lo más grande"); rango.oninput = () => { if (!capa) montar(); mueve(+rango.value); }; const v = el("div", "viajero"); v.append(rango);
      const f = el("div", "paradas"); for (const p of PARADAS) { const b = boton("boton", p.corto, () => yo.ir(de(p.id))); b.dataset.id = p.id; f.append(b); } const a = el("div", "fila"), b = boton("boton sobre", "Sin tamaño: los parientes", aparte); b.dataset.id = "bio-5"; a.append(b); $("mando").replaceChildren(v, f, a);
      const i = PARADAS.findIndex((p) => p.id === t.id); s = Math.max(0, i); montar(); if (t.id === "bio-5") aparte();
    },
    ir(t) { if (t.id === "bio-5") return aparte(); if (!capa) montar(); viaja(PARADAS.findIndex((p) => p.id === t.id)); },
    pasa(n) { yo.ir(de(PARADAS[Math.min(N, Math.max(0, Math.round(s) + n))].id)); },
  };
  addEventListener("resize", () => { if (capa?.isConnected) pinta(); });
  return yo;
}
