// «Cómo funciona» se juega aquí mismo: el alumno pone la liga donde cree que llegará el agua, baja la piedra con el dedo y ve si acertó. La piedra no baja hasta que mueva la liga.
// No abre nada en 3D: son imágenes de la probeta de verdad, una por altura (fuentes/pinta-probeta.mjs → clips/piedra.bin), y la escala y la liga dibujadas encima en 2D.
// Lo que se mueve lo señalan los ayudantes de la interfaz: el asa de la liga y la mano junto a la piedra, uno a la vez.
// Solo dibuja cuando algo cambia. El dedo que empieza en la piedra o en la liga no mueve la página; en cualquier otro lugar, sí.
import { ayudante } from "../interfaz/ayudantes.js";
const FRENO = "Primero pon la liga donde crees que llegará el agua.", LIGA0 = 52, R = 1.46, tope = (v, a, b) => Math.min(b, Math.max(a, v)), suave = (v) => { v = tope(v, 0, 1); return v * v * (3 - 2 * v); };

/** @param caja el recuadro donde vive (trae su canvas y las dos asas) · alCambiar(que, freno) avisa lo que hay que decir; freno: tocó la piedra antes de predecir */
export function crearJuego(caja, { quieto, ancha, dondeVa, alCambiar }) {
  const lienzo = caja.querySelector("canvas"), c = lienzo.getContext("2d"), asaP = caja.querySelector(".asa-piedra"), asaL = caja.querySelector(".asa-liga");
  asaL.insertAdjacentHTML("beforeend", ayudante("asa", { numero: LIGA0, hacia: "arriba", nombre: "Tu liga" })); asaP.insertAdjacentHTML("beforeend", ayudante("mano", { nombre: "Baja la piedra" }));
  const vL = asaL.lastElementChild, vP = asaP.lastElementChild, cifra = vL.querySelector("span"), esta = (v, e) => { if (v.dataset.estado !== e) v.dataset.estado = e; };
  for (const v of [vL, vP]) { v.tabIndex = -1; v.setAttribute("aria-hidden", "true"); }      // con el teclado y el lector se usa el asa que los trae
  let I = null, F = null, bajando = null, cortes = [], fijas = [], pared = null, W = 0, H = 0, V = null, raf = 0, antes = 0, visto = false, etapa = -1;
  let y = 24.75, meta = 24.75, liga = LIGA0, puesta = false, solo = false, mano = null, gotas = [], burbujas = [], ligaVe = 0, mide = 0, dicho = "", freno = false;
  const guarda = new Map();      // los cuadros abiertos: unos cuantos alrededor de la piedra, nunca todos

  // ---- las imágenes
  async function baja() {
    F = await (await fetch(new URL("clips/piedra.bin", import.meta.url))).blob(); const n = new DataView(await F.slice(0, 4).arrayBuffer()).getUint32(0, true); const J = JSON.parse(await F.slice(4, 4 + n).text()); let a = 4 + n;
    cortes = J.largos.map((l) => { const p = [a, a + l]; a += l; return p; }); I = J;
  }
  const imagen = (i) => createImageBitmap(F.slice(...cortes[i], "image/webp"));
  let abriendo = null, lejos = false;
  const abre = () => (abriendo ||= abre1().finally(() => { abriendo = null; if (lejos) suelta(); }));
  async function abre1() {
    if (fijas.length || !I) return; const [p, t, h] = await Promise.all([0, 1, 2].map(imagen)); pared = document.createElement("canvas"); pared.width = p.width; pared.height = p.height; const g = pared.getContext("2d"); g.drawImage(p, 0, 0); p.close(); g.globalCompositeOperation = "destination-in";
    const d = g.createLinearGradient(0, 0, pared.width, 0); for (const [q, o] of [[0, 0], [0.16, 0.2], [0.34, 1], [0.66, 1], [0.84, 0.2], [1, 0]]) d.addColorStop(q, `rgba(0,0,0,${o})`); g.fillStyle = d; g.fillRect(0, 0, pared.width, pared.height);
    fijas = [t, h]; await pide(cerca(y)); mideTodo(); caja.classList.add("lista"); toca();
  }
  const cerca = (v) => { const C = I.cuadros; let a = 0, b = C.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (C[m][0] >= v) a = m; else b = m; } return a; };      // el de arriba; el siguiente es el de abajo
  function pide(i) {
    if (!I.cuadros[i]) return null; let q = guarda.get(i); if (q) return q.p; q = { im: null, p: null }; guarda.set(i, q);
    q.p = imagen(3 + i).then((im) => { if (guarda.get(i) !== q) return im.close(); q.im = im; toca(); }, () => { guarda.delete(i); }); return q.p;
  }
  function limpia(i) { for (const [k, q] of guarda) if (Math.abs(k - i) > 7) { q.im?.close(); guarda.delete(k); } }

  function suelta() { if (!fijas.length) return; for (const q of guarda.values()) q.im?.close(); guarda.clear(); for (const f of fijas) f.close(); fijas = []; pared = null; numeros.clear(); lienzo.width = lienzo.height = 0; caja.classList.remove("lista"); }

  // ---- la cámara: de lejos cabe todo; conforme baja la piedra se acerca a donde se lee, como en la práctica
  const vista = (v) => { const s = suave((I.cuadros[0][0] - v) / 13.45), k = V.k0 + (V.k1 - V.k0) * s, cy = V.y0 + (V.y1 - V.y0) * s; return { k, cy }; };
  const enY = (v, q, z = 0) => V.my - (I.ojo + (v - I.ojo) * 70 / (70 - z) - q.cy) * q.k, enX = (v, q, z = 0) => V.mx + v * 70 / (70 - z) * q.k;
  /** qué altura deja la piedra justo bajo el dedo */
  function altura(py) { let a = I.cuadros.at(-1)[0], b = I.cuadros[0][0]; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (enY(m, vista(m)) > py) a = m; else b = m; } return (a + b) / 2; }
  function mideTodo() {
    if (!I) return; W = caja.clientWidth; H = caja.clientHeight; if (!W) return; const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(W * d), h = Math.round(H * d); if (lienzo.width !== w || lienzo.height !== h) { lienzo.width = w; lienzo.height = h; }
    const { x, arriba, abajo } = dondeVa(), al = abajo - arriba; V = { mx: x, my: (arriba + abajo) / 2, arriba, abajo, k0: al / 20.6, y0: 16.85, k1: Math.min(al / 11.6, (ancha.matches ? W * 0.5 : W) / 6.2), y1: 0, d }; V.y1 = 5.95 + al / 2 / V.k1; toca();
  }

  // ---- lo que dice
  const mL = (v) => { const i = cerca(v), C = I.cuadros, a = C[i], b = C[i + 1] || a, u = a === b ? 0 : (a[0] - v) / (a[0] - b[0]); return a[1] + (b[1] - a[1]) * tope(u, 0, 1); };
  const cubierta = () => mL(y) > I.agua + I.sube - 0.08;
  function avisa() {
    const fin = Math.round(I.agua + I.sube), d = fin - Math.round(liga), que = freno ? FRENO : !cubierta() || solo ? "" : Math.abs(d) < 1 ? `¡Le atinaste! Llegó a ${fin} mL.` : Math.abs(d) === 1 ? `¡Casi exacto! Llegó a ${fin} mL.` : `Subió ${Math.abs(d)} mL ${d > 0 ? "más" : "menos"} de lo que creías: llegó a ${fin}.`;
    if (que !== dicho) { dicho = que; alCambiar(que, freno); }
    asaP.setAttribute("aria-valuenow", Math.round(100 * (I.cuadros[0][0] - y) / (I.cuadros[0][0] - I.cuadros.at(-1)[0]))); asaP.setAttribute("aria-valuetext", !puesta && !solo ? FRENO : cubierta() ? `Dentro del agua, que llega a ${fin} mL` : y > 20.5 ? "Colgada sobre la probeta" : "Bajando"); asaL.setAttribute("aria-valuenow", Math.round(liga));
  }

  // ---- dibujar
  const toca = () => { if (!raf && visto && V && fijas.length) { antes = performance.now(); raf = requestAnimationFrame(cuadro); } };
  let sobra = 0;
  function cuadro(ahora) {
    raf = 0; if (!visto) return; const dt = Math.min(0.05, (ahora - antes) / 1000); antes = ahora; sobra += dt; const w0 = mL(y);
    const f = 1 - Math.exp(-dt / (mano === "piedra" ? 0.035 : quieto ? 0.001 : 0.32)); y += (meta - y) * f; if (Math.abs(meta - y) < 0.012) y = meta;
    const w1 = mL(y); if (!quieto && w0 <= I.agua + 0.02 && w1 > I.agua + 0.02) salpica(Math.min(1, Math.abs(meta - y) + 0.35));
    const m1 = etapa === 3 && cubierta() ? 1 : 0, g = quieto ? 1 : 1 - Math.exp(-dt / 0.14); ligaVe += (1 - ligaVe) * g; mide += (m1 - mide) * g; if (1 - ligaVe < 0.01) ligaVe = 1; if (Math.abs(m1 - mide) < 0.01) mide = m1;
    particulas(dt); pinta(); avisa(); if (y !== meta || ligaVe !== 1 || mide !== m1 || gotas.length || burbujas.length) { raf = requestAnimationFrame(cuadro); }
  }
  function salpica(f) {
    const n = I.agua * I.cm; for (let i = 0; i < Math.round(12 * f); i++) { const l = Math.random() < 0.5 ? -1 : 1; gotas.push({ x: l * (0.75 + 0.35 * Math.random()), y: n, vx: -l * (2 + 5 * Math.random()) * f, vy: (24 + 32 * Math.random()) * f, r: 0.035 + 0.05 * Math.random() }); }
    for (let i = 0; i < Math.round(6 + 7 * f); i++) burbujas.push({ x: (Math.random() * 2 - 1) * 1.05, dy: (Math.random() * 2 - 1) * 1.5, y: 0, r: 0.045 + 0.06 * Math.random() ** 2, a: 6 * Math.random(), espera: 0.25 + 1.5 * Math.random() });
  }
  function particulas(dt) {
    const n = mL(y) * I.cm; for (const g of gotas) { g.vy -= 343 * dt; g.x += g.vx * dt; g.y += g.vy * dt; if (Math.abs(g.x) > 1.2) { g.x = Math.sign(g.x) * 1.2; g.vx = 0; } } gotas = gotas.filter((g) => g.vy > 0 || g.y > n);
    for (const b of burbujas) { b.espera -= dt; if (b.espera > 0) { b.y = Math.min(y + b.dy, n - b.r); continue; } b.a += dt * 14; b.y += dt * (9 + 90 * b.r); b.x += Math.cos(b.a) * 0.006; } burbujas = burbujas.filter((b) => b.espera > 0 ? y < 12 : b.y < n - b.r);
  }
  function pinta() {
    const q = vista(y), i = cerca(y), C = I.cuadros, n = mL(y) * I.cm, pon = (im, [x0, x1, a, b], dy = 0) => c.drawImage(im, enX(x0, q), enY(b + dy, q), (x1 - x0) * q.k, (b - a) * q.k); limpia(i); for (const k of [i, i + 1, i + 2, i - 1]) pide(k);
    c.setTransform(V.d, 0, 0, V.d, 0, 0); c.clearRect(0, 0, W, H); c.imageSmoothingQuality = "high"; 
    // la pared va a la misma altura que la del tubo, que trae la suya: si se corre, se nota una franja. Nunca más ancha que el tubo de enfrente, porque trae pintado el suyo. Más allá de donde llega, sigue su última línea
    { const [x0, x1, a, b] = I.pared, K = V.k0 + (q.k - V.k0) * 0.25, x = V.mx + x0 * K, w = (x1 - x0) * K, s = enY(b, q), z = enY(a, q); c.drawImage(pared, x, s, w, z - s); if (s > 0) c.drawImage(pared, 0, 0, pared.width, 1, x, 0, w, s + 1); if (z < H) c.drawImage(pared, 0, pared.height - 1, pared.width, 1, x, z - 1, w, H - z + 1); }
    // de abajo hacia arriba: el tubo con agua, el hilo y el pedazo donde está la piedra, que trae su propia agua
    const [t, h] = fijas, T = I.tubo, L = I.hilo, w = I.ventana, corte = y + w[3]; pon(t, T);
    { const a = Math.max(L[2], corte - 0.4), s = (L[3] - a) / (L[3] - L[2]); if (a < L[3]) c.drawImage(h, 0, 0, h.width, h.height * s, enX(L[0], q), enY(L[3], q), (L[1] - L[0]) * q.k, (L[3] - a) * q.k); }
    let a = guarda.get(i)?.im, b = guarda.get(i + 1)?.im, u = C[i + 1] ? (C[i][0] - y) / (C[i][0] - C[i + 1][0]) : 0; const aire = C[i + 1] && C[i][0] - C[i + 1][0] > 0.3;
    if (!a && !b) { let m = 99; for (const [k, z] of guarda) if (z.im && Math.abs(k - i) < m) { m = Math.abs(k - i); a = z.im; a.de = k; } if (a) { const Y = C[a.de][0]; pon(a, [w[0], w[1], Y + w[2], Y + w[3]], aire ? y - Y : 0); } }
    else if (aire) { const j = b && (u > 0.5 || !a) ? i + 1 : i, Y = C[j][0]; pon(j === i ? a : b, [w[0], w[1], Y + w[2], Y + w[3]], y - Y); }      // en puro vidrio la piedra se ve igual a cualquier altura: el mismo cuadro la acompaña
    else { if (a) { const Y = C[i][0]; pon(a, [w[0], w[1], Y + w[2], Y + w[3]]); } if (b && (u > 0.02 || !a)) { const Y = C[i + 1][0]; c.globalAlpha = a ? u : 1; pon(b, [w[0], w[1], Y + w[2], Y + w[3]]); c.globalAlpha = 1; } }
    for (const z of burbujas) { if (z.y > n - z.r) continue; const x = enX(z.x, q), v = enY(z.y, q), r = z.r * q.k; c.strokeStyle = "#c9f1ffb0"; c.lineWidth = Math.max(0.8, r * 0.28); c.beginPath(); c.arc(x, v, r, 0, 7); c.stroke(); c.fillStyle = "#ffffffd0"; c.beginPath(); c.arc(x - r * 0.35, v - r * 0.35, r * 0.24, 0, 7); c.fill(); }
    escala(q, n);
    for (const g of gotas) { c.fillStyle = "#c4ecffd9"; c.beginPath(); c.arc(enX(g.x, q), enY(g.y, q), g.r * q.k, 0, 7); c.fill(); }
    // arriba el hilo se pierde en la noche y abajo el tubo se pierde en el fondo: ninguna orilla recta
    c.globalCompositeOperation = "destination-in"; const d = c.createLinearGradient(0, 0, 0, H), p = (v) => tope(v / H, 0, 1); d.addColorStop(0, "#0000"); if (!ancha.matches) { d.addColorStop(p(V.arriba - 34), "#0000"); d.addColorStop(p(V.arriba + 6), "#000"); } else d.addColorStop(0.12, "#000"); d.addColorStop(p(Math.min(H * 0.86, V.abajo)), "#000"); d.addColorStop(p(Math.min(H * 0.985, V.abajo + 110)), "#0000"); c.fillStyle = d; c.fillRect(0, 0, W, H); c.globalCompositeOperation = "source-over";
    asas(q);
  }
  /** una línea pegada al frente del vidrio: por eso se curva */
  function arco(q, alto, a, b, n = 6) { const g0 = Math.asin(a / R), g1 = Math.asin(b / R); for (let i = 0; i <= n; i++) { const g = g0 + (g1 - g0) * i / n, z = R * Math.cos(g), x = enX(R * Math.sin(g), q, z), v = enY(alto, q, z); if (i) c.lineTo(x, v); else c.moveTo(x, v); } }
  const letra = getComputedStyle(caja).fontFamily;      // una vez: preguntarlo en cada cuadro obliga a rehacer los estilos
  function escala(q, n) {
    const { k } = q; c.strokeStyle = "#fff"; c.lineCap = "butt"; c.lineJoin = "round";
    for (const [cada, gordo, hasta, no] of [[1, 0.036, -0.58, 5], [5, 0.044, -0.3, 10], [10, 0.056, 0.02, 0]]) { c.lineWidth = gordo * k; c.beginPath(); for (let m = 30; m <= 100; m += cada) if (!no || m % no) arco(q, m * I.cm, -1.12, hasta); c.stroke(); }
    if (ligaVe > 0) {
      const v = liga * I.cm; c.globalAlpha = ligaVe; c.lineCap = "round"; c.strokeStyle = "#050a1473"; c.lineWidth = 0.2 * k; c.beginPath(); arco(q, v - 0.05, -1.45, 1.45, 14); c.stroke(); c.strokeStyle = "#ff9f1c"; c.lineWidth = 0.13 * k; c.beginPath(); arco(q, v, -1.45, 1.45, 14); c.stroke(); c.globalAlpha = 1;
    }
    if (mide > 0) {      // de dónde a dónde subió
      const x = enX(-R, q) - 14, a = enY(I.agua * I.cm, q), b = enY(n, q), e = V.e || 1; c.globalAlpha = mide; c.strokeStyle = "#7fe3ff"; c.lineWidth = 3; c.lineCap = "round"; c.beginPath(); c.moveTo(x + 7, a); c.lineTo(x, a); c.lineTo(x, a + (b - a) * mide); c.lineTo(x + 7, a + (b - a) * mide); c.stroke(); texto(`${I.sube} mL`, x - 10, (a + b) / 2, 23 * e, "#c9f4ff", "right"); c.globalAlpha = 1;
    }
    for (let m = 30; m <= 100; m += 10) { const im = numero(m), e = k / V.k1 / V.d, w = im.width * e, h = im.height * e; c.drawImage(im, enX(0.14, q, 1.4) - 0.1 * h, enY(m * I.cm, q, 1.4) - h / 2, w, h); }
  }
  /** cada número con su orilla se dibuja una vez, al tamaño más grande, y luego solo se mueve: escribirlo en cada cuadro era lo más caro de jalar la piedra */
  function numero(m) {
    if (numeros.k !== V.k1 * V.d) { numeros.clear(); numeros.k = V.k1 * V.d; } let im = numeros.get(m); if (im) return im;
    const alto = 0.63 * numeros.k; im = document.createElement("canvas"); im.height = Math.ceil(alto * 1.4); im.width = Math.ceil(alto * (0.7 * String(m).length + 0.3)); texto(m, 0.1 * im.height, im.height / 2, alto, "#fff", "left", im.getContext("2d")); numeros.set(m, im); return im;
  }
  const numeros = new Map();
  function texto(t, x, v, alto, color, lado, g = c) { g.font = `700 ${alto.toFixed(1)}px ${letra}`; g.textAlign = lado; g.textBaseline = "middle"; g.lineJoin = "round"; g.strokeStyle = "#0a1220"; g.lineWidth = alto * 0.13; g.strokeText(t, x, v); g.fillStyle = color; g.fillText(t, x, v); }
  /** lo que se toca va siempre encima de lo que se ve */
  function asas(q) {
    const r = Math.max(1.35 * q.k, 34), a = Math.max(2.15 * q.k, 44); asaP.style.width = r * 2 + "px"; asaP.style.height = a * 2 + "px"; asaP.style.transform = `translate(${(enX(0, q) - r).toFixed(1)}px,${(enY(y, q) - a).toFixed(1)}px)`;
    asaL.style.transform = `translate(${enX(R, q).toFixed(1)}px,${enY(liga * I.cm, q, 0).toFixed(1)}px)`; asaL.style.setProperty("--tubo", (enX(R, q) - enX(-R, q)).toFixed(0) + "px"); asaL.classList.toggle("ve", ligaVe > 0.5 && !(cubierta() && !solo)); const t = String(Math.round(liga)); if (cifra.textContent !== t) cifra.textContent = t;
    esta(vL, puesta ? "logrado" : etapa === 3 && !freno ? "quieto" : "mueve"); esta(vP, etapa === 2 && puesta && !asaP.matches(".usada, .tomada") ? "mueve" : "quieto");
  }

  // ---- el dedo. Lo que se agarra sigue al dedo desde donde se tomó, sin brincar
  function agarra(asa, quien, mueve) {
    let id = null, corre = 0;
    asa.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false }); asa.addEventListener("touchmove", (e) => e.preventDefault(), { passive: false });      // además de touch-action: aquí la página nunca se mueve
    asa.addEventListener("pointerdown", (e) => { if (id !== null || e.button || mueve.frena?.()) return; id = e.pointerId; asa.setPointerCapture(id); mano = quien; caja.classList.add("jugando"); asa.classList.add("tomada"); corre = mueve.toma(sube(e)); toca(); });
    asa.addEventListener("pointermove", (e) => { if (e.pointerId !== id) return; mueve.va(sube(e) - corre); if (puesta) asa.classList.add("usada"); toca(); });
    const suelta = (e) => { if (e.pointerId !== id) return; id = null; mano = null; caja.classList.remove("jugando"); asa.classList.remove("tomada"); mueve.fin?.(); toca(); }; asa.addEventListener("pointerup", suelta); asa.addEventListener("pointercancel", suelta);
    asa.addEventListener("wheel", (e) => { if (mano) e.preventDefault(); }, { passive: false }); asa.addEventListener("keydown", (e) => { const s = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (!s) return; e.preventDefault(); if (mueve.frena?.()) return; mueve.tecla(s); asa.classList.add("usada"); toca(); });
  }
  const sube = (e) => e.clientY - caja.getBoundingClientRect().top, piso = () => I.cuadros.at(-1)[0], techo = () => I.cuadros[0][0];
  /** la flecha de la liga se mece otra vez, aunque ya se hubiera quedado quieta */
  function llama() { vL.dataset.estado = "quieto"; void vL.offsetWidth; toca(); }
  /** sin predicción la piedra no baja: lo dice y vuelve a señalar la liga */
  function frena() { if (puesta) { solo = false; return false; } freno = true; llama(); return true; }
  /** un toque que no la mueve no es predicción. Si la piedra había bajado sola, sube otra vez: se predice sin ver la respuesta */
  function predice(v) { if (!puesta && Math.round(v) === Math.round(liga)) return; if (solo) meta = techo(); puesta = true; freno = false; liga = tope(v, 40, 98); }
  agarra(asaP, "piedra", { frena, toma: (py) => { meta = y; return py - enY(y, vista(y)); }, va: (py) => { meta = altura(py); }, fin() { if (meta < piso() + 0.9) meta = piso(); }, tecla: (s) => { meta = tope(meta + s * 1.6, piso(), techo()); if (meta < 11.4 && s < 0) meta = piso(); } });
  agarra(asaL, "liga", { toma: (py) => py - enY(liga * I.cm, vista(y)), va: (py) => { const q = vista(y); predice(((V.my - py) / q.k + q.cy) / I.cm); }, fin() { liga = Math.round(liga); }, tecla: (s) => predice(Math.round(liga) + s) });
  lienzo.addEventListener("contextrestored", toca); document.addEventListener("visibilitychange", () => { if (!document.hidden) toca(); });

  return {
    baja: () => (bajando ||= baja().catch((e) => { bajando = null; console.warn("probeta:", e.message); })), mide: mideTodo,
    prepara() { lejos = false; if (fijas.length || abriendo) return; this.baja().then(() => { if (!lejos) return abre(); }).then(() => { if (visto) this.anda(true); }).catch(() => {}); },
    /** en qué paso va la página. Nada se mueve mientras el alumno lo tiene en la mano; si no quiso jugar, en «Descubre por qué» la piedra baja sola para que se vea */
    paso(i) { if (i === etapa) return; etapa = i; freno = false; caja.dataset.paso = i; if (i === 1 && !puesta) llama(); if (!I) return; if (i === 3 && !mano && !cubierta()) { solo = true; meta = piso(); } else if (i < 3 && solo) { meta = techo(); } toca(); },
    anda(si) { visto = si; if (si) { if (etapa === 3 && I && !mano && !cubierta()) { solo = true; meta = piso(); } toca(); } else { cancelAnimationFrame(raf); raf = 0; } },
    /** lejos de aquí no guarda imágenes abiertas: se quedan solo los archivos */
    suelta() { lejos = true; if (!abriendo) suelta(); },
    ver: () => ({ y: +y.toFixed(3), meta: +meta.toFixed(3), mL: I ? +mL(y).toFixed(2) : 0, liga: Math.round(liga), puesta, dicho, abiertas: guarda.size, dibuja: !!raf }),
  };
}
