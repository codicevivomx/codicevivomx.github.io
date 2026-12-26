// La «piel» de renders (técnica C) de los sub-simuladores de microscopio: la mesa es un render isométrico de Blender de un solo ángulo (plantilla/modelos/sub-celula/
// fuentes/render.py), en capas. Mover una pieza es mover su capa: la proyección ortográfica es lineal (escena.json).
// Dos encuadres del mismo ángulo: «mesa» (base) y «acción» (base-accion, la laminilla de cerca); la vista pasa de uno a
// otro acercándose. Los tres niveles son los mismos renders a distinta resolución (capas/ligera, alta, deluxe).
import { contexto2d } from "../../kit/lienzo-seguro.js";
import { alFallarCarga } from "../../kit/aviso-error.js";

const AQUI = new URL(".", import.meta.url);
let CAPAS = [];                                           // las que diga escena.json (cada pieza trae las suyas)
const DPR = { ligera: 1, alta: 2, deluxe: 3 };

// base: carpeta con escena.json y capas/ (por omisión, la de la célula; el paramecio pasa la suya)
// rotulos: lo que dice cada frasco (y el tarro), escrito con letra de la página a la izquierda de su frasco: la letra
// del render no se lee en un cel (regla: en ligera también se lee todo texto de uso). Los frascos van en diagonal y
// cada letrero queda al pie del suyo, del lado libre de la mesa: no se enciman ni tapan al frasco vecino.
export function crearPiel({ base = AQUI, rotulos = { sal: "Agua con sal", llave: "Agua de la llave" } } = {}) {
  const BLANDO = new URLSearchParams(location.search).get("blando") !== "0";
  let E = null, caja = null, lienzo = null, ctx = null, nivel = "alta", W = 1, H = 1, dpr = 1, firma = "", acerca = 0;
  const img = {}, cargadas = { n: 0, nivel: "", primeras: 0 };
  let PRIMERAS = [];                                      // lo que se ve al abrir; lo demás (piezas en la mano, de cerca) llega enseguida
  let fondo = null, firmaFondo = "", pintado = 0, firmaRotulos = "", mascara = "", senal = null, firmaPunto = "", radioPunto = 14;
  const chips = []; let letra = 0; document.fonts?.addEventListener("loadingdone", () => { letra++; });   // llegó la letra: los letreros se vuelven a medir
  const conLetra = () => letra + (document.documentElement.dataset.letraGrande || "") + (document.documentElement.dataset.modoClase || "");

  // Carga en dos tiempos (red lenta): primero lo que se ve al abrir (la mesa, la laminilla, el papel, el gotero en su
  // frasco); cuando ya está, lo demás (el gotero en la mano, el acercamiento, los otros líquidos). Si alguien toma el
  // gotero antes de que llegue su capa inclinada, se pinta la derecha mientras tanto.
  function cargar(n) {
    cargadas.n = 0; cargadas.primeras = 0; cargadas.nivel = n;
    const una = (k) => new Promise((ok) => {
      const i = new Image();
      i.decoding = "async";
      i.onload = () => { if (cargadas.nivel === n) { img[k] = i; cargadas.n++; if (PRIMERAS.includes(k)) cargadas.primeras++; firma = ""; firmaFondo = ""; } ok(null); };
      i.onerror = () => { alFallarCarga(`la capa ${k} (${n})`)(); ok(null); };
      i.src = new URL(`capas/${n}/${k}.webp`, base).href;
    });
    const primero = Promise.all(PRIMERAS.map(una));
    primero.then(() => { if (cargadas.nivel === n) CAPAS.filter((k) => !PRIMERAS.includes(k)).forEach(una); });
    return primero;
  }
  // la vista: qué rectángulo del cuadro «mesa» (px del render) se ve; se interpola hacia el de «acción»
  function vista(a = acerca) {
    const A = E.capas["base-accion"], e = a * a * (3 - 2 * a);
    const w = E.ancho * Math.pow(A.w / E.ancho, e), k = (E.ancho - w) / (E.ancho - A.w || 1);
    // la mesa siempre llena su lugar. Muy ancha (PC con los botones abiertos): se conserva 80 % de la altura del render y sobra mesa a los lados; de cerca, el 100 %: arriba va el bulbo del gotero;
    // más alta que el render: manda la altura y se recorta a la derecha
    const h = w * E.alto / E.ancho, s = Math.max(H / h, W / H > 1.71 ? Math.min(W / w, H / ((0.8 + 0.2 * e) * h)) : W / w), lado = W / s - w;
    const sobra = Math.max(0, h - H / s);                             // mesa menos alta que el render: se recorta arriba (el tubo), no la orilla donde están los frascos y el papel
    return { x: A.x * k - (lado > 0 ? lado / 2 : lado * 0.5 * e), y: A.y * k + sobra * (1 - 0.35 * e), s };           // px de pantalla = (px del render − x, y) · s
  }
  /** donde el render se acaba dentro de la mesa, se deshace en ella: la sombra y el cable no se cortan en seco */
  function orillas(v) {
    const i = -v.x * v.s, d = (E.ancho - v.x) * v.s, a = E.ancho * v.s, m = i > 1 || d < W - 1 ? `linear-gradient(90deg, transparent ${i.toFixed(0)}px, #000 ${(i + a * 0.1).toFixed(0)}px, #000 ${(d - a * 0.15).toFixed(0)}px, transparent ${d.toFixed(0)}px)` : "";
    if (m !== mascara) { mascara = m; lienzo.style.maskImage = m; lienzo.style.setProperty("-webkit-mask-image", m); }
  }
  const aRender = (x, y, z) => [E.origen[0] + x * E.ex[0] + y * E.ey[0] + z * E.ez[0], E.origen[1] + x * E.ex[1] + y * E.ey[1] + z * E.ez[1]];

  const piel = {
    nodos: null, datos: null,
    async montar(c, n) {
      caja = c; nivel = n;
      E = await (await fetch(new URL("escena.json", base))).json();
      CAPAS = Object.keys(E.capas);
      const f0 = (E.frascos || [])[0];
      PRIMERAS = ["base", "laminilla", "papel", "gotero", "frasco-frente", ...(E.frascos || []).map((t) => `gotero-liquido-${t}`)].filter((k) => CAPAS.includes(k));
      if (!f0) PRIMERAS = CAPAS.slice();
      piel.nodos = E.nodos;
      piel.datos = { goteroLlevado: E.gotero_llevado, papelDir: E.papel_dir, frascos: E.frascos };
      lienzo = document.createElement("canvas"); caja.append(lienzo);
      for (const [k, texto] of Object.entries(rotulos)) {   // un letrero por frasco, sobre su etiqueta
        const f = E.nodos["sub_frasco_" + k], n = f || E.nodos["sub_" + k]; if (!n) continue;
        const el = document.createElement("span"); el.className = "rotulo-frasco" + (f ? " de-frasco" : ""); el.textContent = texto; el.setAttribute("aria-hidden", "true");
        // el letrero de un frasco (cuadrado, de 30 mm) cuelga de la esquina de su base que da al frente: ahí queda libre un
        // renglón entre la orilla de la mesa y el frasco que sigue; el del tarro (redondo), a su izquierda, a media altura
        caja.append(el); chips.push({ el, frasco: !!f, en: f ? [n[0] + 15, n[1] - 15, n[2] - 5] : [n[0] - 24, n[1] - 24, n[2] + 45] });
      }
      ctx = contexto2d(lienzo, BLANDO);
      await cargar(n);
    },
    lista: () => PRIMERAS.length > 0 && cargadas.primeras === PRIMERAS.length,     // ya se puede usar
    completa: () => CAPAS.length > 0 && cargadas.n === CAPAS.length,               // ya llegaron todas las capas
    estado: () => ({ capas: cargadas.n, de: CAPAS.length, primeras: cargadas.primeras, nivel: cargadas.nivel, lienzo: [lienzo.width, lienzo.height] }),
    nivel(n) { nivel = n; piel.medir(); cargar(n); },
    medir() {
      const r = caja.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, DPR[nivel]);
      const w = Math.round(W * dpr), h = Math.round(H * dpr);
      if (lienzo.width !== w || lienzo.height !== h) { lienzo.width = w; lienzo.height = h; firma = ""; }
    },
    aPantalla(x, y, z) {
      const r = caja.getBoundingClientRect(), v = vista(), p = aRender(x, y, z);
      return { x: r.left + (p[0] - v.x) * v.s, y: r.top + (p[1] - v.y) * v.s };
    },
    aPlano(cx, cy, z) {                                   // invierte la proyección sobre el plano de altura z
      const r = caja.getBoundingClientRect(), v = vista();
      const px = (cx - r.left) / v.s + v.x - E.origen[0] - z * E.ez[0], py = (cy - r.top) / v.s + v.y - E.origen[1] - z * E.ez[1];
      const det = E.ex[0] * E.ey[1] - E.ey[0] * E.ex[1];
      return { x: (px * E.ey[1] - py * E.ey[0]) / det, y: (py * E.ex[0] - px * E.ex[1]) / det };
    },
    vacio: () => false,
    pintar(S) {
      acerca = S.acerca;
      const g = S.gotero, p = S.papel, lam = S.laminilla || [0, 0];   // laminilla: lo que la movió el carro (mm)
      const k = [W, H, dpr, cargadas.n, acerca.toFixed(4), g.x.toFixed(2), g.y.toFixed(2), g.z.toFixed(2), g.apretando, g.lleno, g.enFrasco, g.tipo, p.x.toFixed(2), p.y.toFixed(2), p.z.toFixed(1),
        p.mojado.toFixed(3), S.charco.toFixed(3), lam[0].toFixed(3), lam[1].toFixed(3), S.caidas.length ? S.t : 0, S.manchas.length, S.usados, conLetra()].join("|");
      // el letrero que quede bajo el punto azul se aparta mientras el punto está ahí; los demás se quedan
      senal ||= caja.querySelector("#senal"); const kp = senal && !senal.hidden ? senal.style.left + senal.style.top : "";
      if (kp !== firmaPunto) {
        firmaPunto = kp; const px = kp ? parseFloat(senal.style.left) : -1e4, py = kp ? parseFloat(senal.style.top) : -1e4;
        for (const c of chips) { const q = c.lugar; c.el.classList.toggle("cede", !!q && Math.hypot(Math.max(q.der - q.w - px, 0, px - q.der), Math.max(q.top - py, 0, py - q.top - q.h)) < radioPunto); }
      }
      if (k === firma && !S.peorCaso) return;
      // ligera: la mesa se repinta a lo más 30 veces por segundo (lo caro es pasar el lienzo a la pantalla, no dibujarlo);
      // los gestos y la física siguen a la velocidad de la pantalla
      const ahora = performance.now();
      if (nivel === "ligera" && ahora - pintado < 32) return;
      pintado = ahora;
      firma = k;
      if (!img.base) return;
      const v = vista(); orillas(v);
      // el fondo (lo que no se mueve) se escala una sola vez por vista y se guarda: mientras la vista está quieta, cada
      // cuadro solo lo copia tal cual (lección 4: escalar el render grande en cada cuadro no cabe en el peor celular)
      const kf = [lienzo.width, lienzo.height, cargadas.n, acerca.toFixed(4), g.tipo, S.reposoZ ?? 6].join("|"), quieta = acerca === 0 || acerca === 1;
      const N = E.nodos;
      let lz = ctx;                                       // el lienzo donde pinta «poner»
      const poner = (nombre, x, y, z, { ancho = 1, alto = 1, escala = 1 } = {}) => {
        const c = E.capas[nombre], i = img[nombre]; if (!i) return;
        const q = aRender(x, y, z), x0 = q[0] - c.ancla[0] * escala, y0 = q[1] - c.ancla[1] * escala;
        if (ancho >= 1 && alto >= 1) lz.drawImage(i, x0, y0, c.w * escala, c.h * escala);
        else if (ancho < 1) lz.drawImage(i, 0, 0, i.naturalWidth * ancho, i.naturalHeight, x0, y0, c.w * ancho, c.h);                 // lo mojado avanza desde la punta
        else lz.drawImage(i, 0, i.naturalHeight * (1 - alto), i.naturalWidth, i.naturalHeight * alto, x0, y0 + c.h * (1 - alto), c.w, c.h * alto);   // el nivel baja
      };
      // un gotero por frasco (no se contaminan): el que descansa va derecho, con el vidrio de su frasco encima
      const frente = (t) => { const f = N["sub_frasco_" + t]; poner(E.capas["frasco-frente"] ? "frasco-frente" : `frasco-${t}-frente`, f[0], f[1], f[2]); };
      const enReposo = (t, lleno) => {
        const f = N["sub_frasco_" + t], z = f[2] + (S.reposoZ ?? 6);
        if (lleno > 0) poner(`gotero-liquido-${t}`, f[0], f[1], z, { alto: lleno });
        poner("gotero", f[0], f[1], z); frente(t);
      };
      const pintarFondo = (c) => {
        c.setTransform(dpr * v.s, 0, 0, dpr * v.s, -v.x * v.s * dpr, -v.y * v.s * dpr);   // se pinta en px del render
        c.imageSmoothingEnabled = true; c.imageSmoothingQuality = nivel === "ligera" || !quieta ? "low" : "high";
        c.drawImage(img.base, 0, 0, E.ancho, E.alto);
        const A = E.capas["base-accion"];
        if (acerca > 0.3 && img["base-accion"]) {         // de cerca, el render de la laminilla a su resolución
          c.globalAlpha = Math.min(1, (acerca - 0.3) / 0.3); c.drawImage(img["base-accion"], A.x, A.y, A.w, A.h); c.globalAlpha = 1;
        }
        // los frascos que nadie tocó (su gotero lleno, en su lugar) no cambian: van con el fondo y no cuestan en cada cuadro
        lz = c; for (const t of E.frascos || []) if (t !== g.tipo) enReposo(t, 1); lz = ctx;
      };
      if (quieta) {
        if (kf !== firmaFondo) {
          if (!fondo) fondo = document.createElement("canvas");
          fondo.width = lienzo.width; fondo.height = lienzo.height;
          pintarFondo(contexto2d(fondo, BLANDO)); firmaFondo = kf;
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(fondo, 0, 0);
      } else pintarFondo(ctx);
      ctx.setTransform(dpr * v.s, 0, 0, dpr * v.s, -v.x * v.s * dpr, -v.y * v.s * dpr);
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = nivel === "ligera" ? "low" : "high";   // en ligera, suavizado sencillo (sin suavizar, el papel salía dentado)
      for (const m of S.manchas) {                        // gotas que cayeron fuera de la orilla
        const q = aRender(m.x, m.y, m.z);
        ctx.beginPath(); ctx.ellipse(q[0], q[1], m.r * E.px_por_mm, m.r * E.px_por_mm * 0.62, 0.33, 0, 7);
        ctx.fillStyle = "rgba(150,196,220,.5)"; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = "rgba(20,28,40,.55)"; ctx.stroke();
      }
      if (E.capas.laminilla) poner("laminilla", N.sub_laminilla[0] + lam[0], N.sub_laminilla[1] + lam[1], N.sub_laminilla[2]);   // va con el carro
      if (S.charco > 0.02) poner("charco", N.sub_charco[0] + lam[0], N.sub_charco[1] + lam[1], N.sub_charco[2], { escala: 0.45 + 0.75 * S.charco });
      for (let i = 0; i < Math.min(4, S.usados); i++) {   // los papeles empapados que ya se quitaron
        // 23 dic: 6 mm a la izquierda y 34 mm hacia atrás del nodo del render: ahí la tira (y las que se le enciman)
        // cabe entera en la mesa; en el nodo, la orilla de abajo la cortaba
        const u = N.sub_papel_usados, ux = u[0] - 6, uy = u[1] + 34;
        poner("papel", ux + i * 2, uy - i * 5, u[2] + 0.3 + i * 0.3); poner("papel-mojado", ux + i * 2, uy - i * 5, u[2] + 0.45 + i * 0.3);
      }
      poner("papel", p.x, p.y, p.z);
      if (p.mojado > 0.01) poner("papel-mojado", p.x, p.y, p.z + 0.16, { ancho: Math.min(1, p.mojado) });
      for (const c of S.caidas) poner("gota", c.x, c.y, c.z);
      // el gotero que se tomó: en su frasco (con lo que le queda), o donde lo lleva la mano (inclinado) y su frasco abierto
      if ((E.frascos || []).includes(g.tipo)) { if (g.enFrasco) enReposo(g.tipo, g.lleno); else frente(g.tipo); }
      if (!g.enFrasco) {
        const ll = img["gotero-llevado"] && S.llevando === "gotero" ? "gotero-llevado" : "gotero";
        if (g.lleno > 0) poner(`${ll}-liquido-${g.tipo}`, g.x, g.y, g.z, { alto: g.lleno });
        poner(ll + (g.apretando && img[ll + "-apretado"] ? "-apretado" : ""), g.x, g.y, g.z);
      }
      // los letreros de los frascos (texto de la página): solo con la mesa completa a la vista
      // se vuelven a medir al llegar la letra de la página (red lenta) y al pedir letra grande: con otra letra ya no caben igual
      const kr = [W, H, acerca < 0.02, conLetra()].join("|");
      if (kr !== firmaRotulos) {
        firmaRotulos = kr;
        const v0 = vista(0), puestos = [], r = caja.getBoundingClientRect(), o = document.querySelector(".ocular-caja")?.getBoundingClientRect();
        const libre = r.left - (o && o.right <= r.left + 1 ? o.right : 0);           // lo que hay libre a la izquierda de la mesa: hasta el ocular (PC) o la orilla (cel)
        // el punto azul va en el bulbo del gotero, a 76 mm de la base de su frasco: ningún letrero queda debajo
        const punto = 14 * (parseFloat(getComputedStyle(caja).getPropertyValue("--e")) || 1);
        const bulbos = (E.frascos || []).map((t) => { const f = N["sub_frasco_" + t], b = aRender(f[0], f[1], f[2] + 76); return [(b[0] - v0.x) * v0.s, (b[1] - v0.y) * v0.s]; });
        const tapa = (q, [bx, by]) => Math.hypot(Math.max(q.der - q.w - bx, 0, bx - q.der), Math.max(q.top - by, 0, by - q.top - q.h)) < punto, tapado = (q) => bulbos.some((b) => tapa(q, b));
        for (const c of [...chips].sort((a, b) => aRender(...b.en)[1] - aRender(...a.en)[1])) {   // de abajo hacia arriba
          c.el.style.display = ""; c.el.hidden = acerca >= 0.02; if (c.el.hidden) continue;
          const p = aRender(c.en[0], c.en[1], c.en[2]), x = (p[0] - v0.x) * v0.s + (c.frasco ? 1 : 0), y = (p[1] - v0.y) * v0.s;
          c.el.style.whiteSpace = "nowrap"; c.el.style.maxWidth = "none";
          const renglon = c.el.offsetHeight;                                          // lo que mide con un solo renglón
          c.el.style.whiteSpace = ""; c.el.style.maxWidth = Math.max(44, x + libre - 4).toFixed(0) + "px";   // si no cabe en un renglón, se parte en dos
          c.el.style.left = Math.max(x, c.el.offsetWidth + 2 - libre).toFixed(1) + "px";
          // el del frasco baja un renglón desde la esquina (si se partió en dos, crece hacia arriba para no pisar al de abajo)
          let w = c.el.offsetWidth, h = c.el.offsetHeight, der = parseFloat(c.el.style.left), top = c.frasco ? y + 1 + renglon - h : y - h;
          for (const q of puestos) if (q.der > der - w && der > q.der - q.w && top + h > q.top - 1 && top < q.top + q.h) top = q.top - 1 - h;   // si pisa al de abajo, sube
          c.el.style.setProperty("--cola", "0px");
          if (c.frasco && h > renglon && tapado({ der, w, h, top })) {                // partido en dos sube hasta el punto: mejor en un renglón, corrido a la derecha; su raya sigue en la esquina de su frasco
            c.el.style.whiteSpace = "nowrap"; c.el.style.maxWidth = "none"; const w1 = c.el.offsetWidth, corre = Math.max(0, w1 + 2 - libre - x);
            if (corre <= 34) { w = w1; h = renglon; der = x + corre; top = y + 1; c.el.style.setProperty("--cola", corre.toFixed(1) + "px"); } else { c.el.style.whiteSpace = ""; c.el.style.maxWidth = Math.max(44, x + libre - 4).toFixed(0) + "px"; }
          } else if (!c.frasco) for (const b of bulbos) if (tapa({ der, w, h, top }, b)) der = Math.max(w + 2 - libre, Math.min(der, b[0] - punto - 1));   // el del tarro se hace a un lado
          c.el.style.left = der.toFixed(1) + "px"; c.el.style.top = top.toFixed(1) + "px"; puestos.push(c.lugar = { der, w, h, top });
        }
        // ni el pie ni el punto azul tapan un letrero
        const pie = document.querySelector(".abajo")?.getBoundingClientRect(), piso = pie && pie.left < r.right && pie.top > r.top ? Math.min(H, pie.top - r.top) : H;
        const caben = puestos.every((q) => q.top >= 0 && q.top + q.h <= piso + 1);   // mesa muy chica con letra grande: mejor ninguno que a medias (los botones ya traen los nombres)
        for (const c of chips) c.el.style.display = caben ? "" : "none";
        radioPunto = punto; firmaPunto = "-";
      }
    },
  };
  return piel;
}
