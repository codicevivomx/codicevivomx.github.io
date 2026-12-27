// Prueba completa del paramecio con toques reales (lección 1), a 360, 390 y 412 px, DPR 3, con captura de cada paso.
// Espera condiciones, no tiempos fijos (lección 2). Los puntos donde va el dedo los da la página (__sub.puntos) en px.
// El paramecio nada: la prueba lo sigue como el alumno, arrastrando las dos perillas del carro lo que diga
// __sub.estado().falta, y entre maniobra y maniobra de la mesa lo vuelve a alcanzar.
// Orden: en agua sola nadan a su rapidez real y no se les puede seguir → metilcelulosa (gotero y papel) → seguirlo con
// el carro (la laminilla se mueve en la mesa y la imagen al revés) → partes → latidos → levadura → destilada → sal.
// Se hace con el misterio de Tlamatini abierto en «Investigar»: contesta las dos predicciones y lee las dos comparaciones.
//   desde la raíz del repo:
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-paramecio" "node plantilla/interactivos/sub-paramecio/pruebas/probar-paramecio.mjs <carpeta> 360,390,412"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");   // plantilla/: las piezas usan ../../interfaz/
const SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "sub-paramecio");
const TODOS = [[360, 640], [390, 844], [412, 915], [433, 961]];
const ANCHOS = process.argv[3] ? TODOS.filter(([a]) => process.argv[3].split(",").map(Number).includes(a)) : TODOS;
let mal = 0;
const resumen = [];
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; return c; };
// Prueba de encimado (se evalúa en la página, con los controles alternativos abiertos o cerrados): ninguna caja pisa a
// otra ni se sale, el ocular no se achica y, si no cabe todo, la página se desplaza hasta el último botón
const ENCIMADO = `(async (abrir) => {
  const d = document.getElementById("alternativos"), ancho0 = document.getElementById("ocular").getBoundingClientRect().width;
  d.open = abrir; await new Promise((r) => setTimeout(r, 900));
  scrollTo(0, 0); await new Promise((r) => setTimeout(r, 150));
  const caja = (x) => { const r = x.getBoundingClientRect(); return { n: x.id || x.textContent.trim().slice(0, 22) || x.className, l: r.left + scrollX, t: r.top + scrollY, r: r.right + scrollX, b: r.bottom + scrollY }; };
  const cosas = [...document.querySelectorAll(".barra, .ocular-marco, .perilla, #porciento, #escena, #pista, .alternativos summary" + (abrir ? ", .mandos button" : ""))].filter((x) => x.offsetParent).map(caja);
  const pisan = [];
  for (let i = 0; i < cosas.length; i++) for (let j = i + 1; j < cosas.length; j++) { const a = cosas[i], b = cosas[j]; if (Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1) pisan.push(a.n + " con " + b.n); }
  const W = document.documentElement.clientWidth, H = document.documentElement.scrollHeight;
  const fuera = cosas.filter((c) => c.l < -1 || c.r > W + 1 || c.t < -1 || c.b > H + 1).map((c) => c.n);
  scrollTo(0, H); await new Promise((r) => setTimeout(r, 150));
  const bajo = scrollY, ultimo = Math.max(...cosas.map((c) => c.b)) - scrollY;
  return JSON.stringify({ pisan, fuera, ancho0, ocular: document.getElementById("ocular").getBoundingClientRect().width, alto: H, ventana: innerHeight, bajo, ultimo });
})`;
// los letreros de los frascos: todos a la vista, dentro de la pantalla (usan lo libre a la izquierda de la mesa), de 10 px o más y sin encimarse
const LETREROS = `(() => { const e = document.getElementById("escena").getBoundingClientRect(), c = [...document.querySelectorAll(".rotulo-frasco")].filter((x) => !x.hidden).map((x) => { const r = x.getBoundingClientRect(); return { n: x.textContent, l: r.left, t: r.top, r: r.right, b: r.bottom, px: parseFloat(getComputedStyle(x).fontSize) }; });
  const mal = [];
  for (let i = 0; i < c.length; i++) { const a = c[i]; if (a.l < -0.5 || a.r > e.right + 0.5 || a.t < e.top - 0.5 || a.b > e.bottom + 0.5) mal.push(a.n + " se sale de la mesa"); if (a.px < 10) mal.push(a.n + " mide " + a.px + " px");
    for (let j = i + 1; j < c.length; j++) { const b = c[j]; if (Math.min(a.r, b.r) - Math.max(a.l, b.l) > 0.5 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 0.5) mal.push(a.n + " encima de " + b.n); } }
  return JSON.stringify({ n: c.length, mal }); })()`;
// la etiqueta de una parte: ¿se ve, con su línea?, ¿tapa el punto de la parte?
const ETIQUETA = `((parte) => { const el = document.getElementById("etiqueta"), li = document.getElementById("etiqueta-linea"), r = el.getBoundingClientRect(), p = __sub.puntos()[parte];
  return JSON.stringify({ visible: !el.hidden && !li.hidden, texto: el.textContent, tapa: !!p && p.x > r.left && p.x < r.right && p.y > r.top && p.y < r.bottom }); })`;

for (const [ancho, alto] of ANCHOS) {
  console.log(`== paramecio · ${ancho} px`);
  const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8062 });
  const est = async () => JSON.parse(await A.evalua("JSON.stringify(__sub.estado())"));
  const pts = async () => JSON.parse(await A.evalua("JSON.stringify(__sub.puntos())"));
  // los plazos van en el reloj de la página: avanza 0.05 s por cuadro como mucho, y en una máquina lenta (GitHub) el de pared corre mucho más. Tope real: 4 veces el plazo
  const plazo = async (ms) => { const t0 = (await est()).t, r0 = Date.now(); return async () => ((await est()).t - t0) * 1000 < ms && Date.now() - r0 < ms * 4; };
  const hasta = async (cond, ms, que) => { const queda = await plazo(ms); while (await queda()) { if (await A.evalua(cond)) return true; await A.w(200); } console.log("  (no llegó: " + que + ")"); return false; };
  const foto = (n) => A.foto(`${ancho}-${n}.png`);
  const mover = async (a, b, pasos = 12) => { for (let k = 1; k <= pasos; k++) { await A.puntero("mover", a.x + (b.x - a.x) * k / pasos, a.y + (b.y - a.y) * k / pasos); await A.w(16); } };
  // un dedo gira una perilla: baja en ella, arrastra (dx, dy) y sube
  const girar = async (cual, dx, dy, p) => {
    const a = (p || await pts())[cual], b = { x: a.x + dx, y: a.y + dy };
    await A.puntero("abajo", a.x, a.y); await mover(a, b, 8); await A.puntero("arriba", b.x, b.y);
  };
  const tope = (v) => Math.max(-70, Math.min(70, v));
  // alcanza al paramecio: cada perilla del carro, lo que falte (a lo más 70 px por arrastre)
  const alcanzar = async () => {
    const e = await est(), p = await pts();
    if (Math.abs(e.falta.x) > 6) await girar("carroX", tope(e.falta.x), 0, p);
    if (Math.abs(e.falta.y) > 6) await girar("carroY", 0, tope(e.falta.y), p);
  };
  // la tarjeta de Tlamatini: contesta la primera opción o lee la comparación y sigue, como el alumno
  const comparo = [];
  const atiende = async () => {
    const r = JSON.parse(await A.evalua(`(() => { const s = document.getElementById("pasos"); if (s.hidden) return "null"; const b = [...s.querySelectorAll("button")].filter((x) => x.getClientRects().length), q = b.find((x) => x.textContent.trim() === "Seguir") || b[0]; if (!q) return "null";
      const o = document.getElementById("ocular").getBoundingClientRect(), z = s.getBoundingClientRect(), r = q.getBoundingClientRect();
      return JSON.stringify({ x: r.left + r.width / 2, y: r.top + r.height / 2, texto: document.getElementById("paso-texto").textContent, tapa: o.bottom > z.top + 24, fuera: b.some((x) => { const k = x.getBoundingClientRect(); return k.bottom > innerHeight + 0.5 || k.right > innerWidth + 0.5 || k.height < 43.5; }) }); })()`));
    if (!r) return false;
    if (!comparo.some((x) => x.texto === r.texto)) { comparo.push(r); await foto(`t${comparo.length}-tarjeta`); }
    await A.toque(r.x, r.y); await A.w(300); return true;
  };
  const seguirHasta = async (cond, ms, que) => {
    const queda = await plazo(ms);
    while (await queda()) {
      if (await A.evalua(cond)) return true;
      if (await atiende()) continue;
      const e = await est();
      if (Math.hypot(e.falta.x, e.falta.y) > 14) await alcanzar(); else await A.w(250);
    }
    console.log("  (no llegó: " + que + ")"); return false;
  };
  // rapidez con que nadan (µm/s): la mediana de lo que avanza cada uno en medio segundo del reloj de la página
  const rapidez = async () => {
    const a = await est(); await A.w(500); const b = await est(), dt = b.t - a.t;
    const v = a.todos.map((q, i) => Math.hypot(b.todos[i][0] - q[0], b.todos[i][1] - q[1]) / dt).sort((x, y) => x - y);
    return v[Math.floor(v.length / 2)];
  };
  const llevar = async ({ de, medio, destino, quieto = 150, antes }) => {
    await hasta("__sub.estado().acerca < 0.02", 5000, "la mesa completa (tras girar el carro se queda de cerca un momento)");
    let p = await pts();
    const a = p[de];
    await A.puntero("abajo", a.x, a.y);
    let desde = a;
    if (medio) { await mover(a, p[medio]); await hasta("__sub.estado().acerca === 1", 8000, "la vista de cerca"); desde = p[medio]; p = await pts(); }
    const d = p[destino];
    await mover(desde, d);
    await A.puntero("mover", d.x, d.y);
    await A.w(quieto);
    if (antes) await antes();
    await A.puntero("arriba", d.x, d.y);
    await hasta("__sub.estado().acerca < 0.02", 4000, "la vista regresa");
  };
  // cada frasco tiene su gotero: se toma el del frasco que toca (sin «tipo», el que ya se traía)
  const gotas = (ms, antes, tipo) => llevar({ de: tipo ? "frasco_" + tipo : "bulbo", medio: "platina", destino: "orilla", quieto: ms, antes });
  const ponerPapel = (antes) => llevar({ de: "papel", medio: "papelPlatina", destino: "papelOrilla", antes });
  // la tira empapada va por un camino hasta las usadas: antes de tomar otra se espera a que llegue
  const quitarPapel = async () => { await llevar({ de: "papel", destino: "papelFuera" }); await hasta("__sub.estado().papel.mojado < 1", 5000, "la tira empapada con las usadas"); };

  // hasta que se cumpla «cond»: gotas del frasco que toca, papel nuevo si se empapa, y entre tanto no perder al paramecio
  // «ya»: el agua junto al paramecio ya es la que se quería; entonces no se toca la mesa: solo se le sigue y se cuentan los latidos
  const practicar = async (tipo, cond, ms, fotos = {}, ya = null, seguir = true) => {
    const queda = await plazo(ms);
    while (await queda()) {
      if (await A.evalua(cond)) return true;
      if (await atiende()) continue;
      if (ya && await A.evalua(ya)) { await seguirHasta(cond, 70000, "dos latidos seguidos"); continue; }
      let e = await est();
      if (e.papel.mojado >= 1) await quitarPapel();
      if (e.charco < 1) { await gotas(900, fotos.gotas, tipo); fotos.gotas = null; }
      e = await est();
      if (!e.papel.puesto) { await ponerPapel(fotos.papel); fotos.papel = null; }
      await (seguir ? seguirHasta : hasta)(`${cond} || __sub.estado().charco < 1 || __sub.estado().papel.mojado >= 1`, 30000, "charco o papel");
    }
    return A.evalua(cond);
  };
  try {
    const t0 = Date.now();
    await A.abrir("interactivos/sub-paramecio/index.html?calidad=alta", { ancho, alto, dpr: 3, listo: "!!window.__sub" });
    ok(await A.evalua(`!!document.querySelector("dialog#misterio[open]")`), "sale su propio misterio"); await foto("00-misterio");
    { const r = JSON.parse(await A.evalua(`JSON.stringify([...document.querySelectorAll("#misterio button")].find((b) => b.textContent.trim() === "Investigar").getBoundingClientRect())`)); await A.toque(r.x + r.width / 2, r.y + r.height / 2); }
    await hasta("__sub.completo()", 60000, "todas las capas");
    const carga = Date.now() - t0;
    await foto("01-inicio");
    let p = await pts(), e = await est();
    console.log(`  semilla ${e.semilla}`);
    const cabe = await A.evalua(`(() => { const W = innerWidth, H = innerHeight; return [...document.querySelectorAll("#ocular, #escena, #perilla, #carro-x, #carro-y, #pista, #b-cuaderno, #b-ajustes")].every((x) => { const r = x.getBoundingClientRect(); return r.left >= -1 && r.right <= W + 1 && r.top >= -1 && r.bottom <= H + 1 && r.width > 20; }); })()`);
    ok(cabe, "ocular, mesa, micrométrico, perillas del carro y pista caben en la pantalla");
    const encima = await A.evalua(`(() => { const r = (q) => document.querySelector(q).getBoundingClientRect(); const b = r(".barra"), c = r(".ocular-caja"), h = document.querySelector(".barra h1"), o = r("#ocular");
      const choca = (q) => { const x = r(q); return x.right > o.left - 1 && x.left < o.right + 1; };
      return [r("#porciento").top < b.bottom - 0.5 ? "la lectura se monta en la barra" : "", r("#carro-y").top < b.bottom - 0.5 ? "la perilla del carro se monta en la barra" : "", r("#carro-x").bottom > c.bottom + 0.5 ? "la perilla del carro se sale" : "",
        choca("#carro-x") || choca("#carro-y") || choca("#perilla") ? "una perilla se encima en el ocular" : "", h.scrollWidth > h.clientWidth + 1 ? "el título se corta" : "", o.width < 150 ? "el ocular quedó chico (" + Math.round(o.width) + " px)" : ""].filter(Boolean).join("; "); })()`);
    ok(!encima, `nada se encima ni se corta junto al ocular${encima ? " (" + encima + ")" : ""}`);
    const cerrado = JSON.parse(await A.evalua(ENCIMADO + "(false)"));
    ok(!cerrado.pisan.length && !cerrado.fuera.length, `nada encimado con los controles alternativos cerrados${cerrado.pisan.length ? " (" + cerrado.pisan.join("; ") + ")" : ""}${cerrado.fuera.length ? " (fuera: " + cerrado.fuera.join(", ") + ")" : ""}`);
    if (ancho === 390) ok(cerrado.ocular >= 230, `a 390 px el ocular aprovecha el espacio negro (${Math.round(cerrado.ocular)} px; antes 204)`);
    const letreros = JSON.parse(await A.evalua(LETREROS));
    ok(letreros.n === 5 && !letreros.mal.length, `los cuatro frascos y el tarro llevan su letrero legible, sin encimarse${letreros.mal.length ? " (" + letreros.mal.join("; ") + ")" : ""}`);
    const chicos = await A.evalua(`[...document.querySelectorAll("button, select, summary, .perilla")].filter((b) => b.offsetParent && (b.getBoundingClientRect().height < 43.5 || b.getBoundingClientRect().width < 43.5)).map((b) => b.id || b.textContent.trim().slice(0, 20)).join(", ")`);
    ok(!chicos, `todos los botones y perillas miden 44 px o más${chicos ? " (chicos: " + chicos + ")" : ""}`);
    const contraste = JSON.parse(await A.evalua(`(() => {
      const num = (c) => (c.match(/[\\d.]+/g) || []).map(Number);
      const L = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const razon = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      const fondo = (el) => { for (; el; el = el.parentElement) { const m = num(getComputedStyle(el).backgroundColor); if (m.length && (m.length < 4 || m[3] > 0.99)) return m.slice(0, 3); } return [255, 255, 255]; };
      const out = ["#pista", ".carro .rotulo", ".al-lado:not(.carro) .rotulo", "#porciento span", "#pct", ".barra h1", ".barra h1 small", ".alternativos summary"].map((q) => { const el = document.querySelector(q); return [q, +razon(num(getComputedStyle(el).color).slice(0, 3), fondo(el)).toFixed(1)]; });
      for (const id of ["perilla", "carro-x", "carro-y"]) { const pe = document.getElementById(id), g = getComputedStyle(pe).backgroundImage.match(/rgba?\\([^)]*\\)/); out.push(["#" + id + " (rueda)", +razon(num(g[0]).slice(0, 3), fondo(pe.parentElement)).toFixed(1)]); }
      return JSON.stringify(out);
    })()`));
    const bajos = contraste.filter(([, c]) => c < 4.5);
    ok(!bajos.length, `contraste de 4.5:1 o más en los textos y en las tres ruedas (el menor: ${Math.min(...contraste.map(([, c]) => c))}:1${bajos.length ? "; bajos: " + bajos.map((b) => b.join(" ")).join(", ") : ""})`);
    // en agua sola nadan a su rapidez real (unos 949 µm/s): no se les puede seguir y la pista manda a frenarlos
    // (la mejor de tres medidas de medio segundo: si a varios les toca chocar y dar reversa en ese rato, el avance neto baja)
    const libre = Math.max(await rapidez(), await rapidez(), await rapidez());
    ok(libre > 500 && !e.frenados && /Frénalos/.test(await A.evalua(`document.getElementById("pista").textContent`)), `en agua sola nadan a su rapidez real (${Math.round(libre)} µm/s) y la pista pide frenarlos con metilcelulosa`);
    ok(e.piel.capas === e.piel.de && e.gotero.tipo === "metil", `llegaron todas las capas (${e.piel.capas} de ${e.piel.de}) y el gotero empieza en la metilcelulosa`);
    const frenado = await practicar("metil", "__sub.estado().frenados", 200000, {
      gotas: async () => { const s = await est(); ok(s.acerca === 1 && s.gotero.apretando, "con el gotero sobre la platina la vista se acerca sola y el dedo quieto aprieta el bulbo"); await foto("02-metil-gotas-de-cerca"); },
      papel: async () => { await foto("03-metil-papel-de-cerca"); },
    }, null, false);
    // «frenados» avisa cuando la metilcelulosa llega al centro; a los de la orilla les llega un poco después: se espera
    // la condición (hasta 20 s), no un tiempo fijo. El tope (la quinta parte de la rapidez libre) no cambia.
    let lenta = await rapidez();
    for (let k = 0; k < 40 && lenta >= libre / 5; k++) lenta = await rapidez();
    ok(frenado && lenta < libre / 5, `con metilcelulosa nadan claramente más despacio (${Math.round(lenta)} contra ${Math.round(libre)} µm/s)`);
    ok(await seguirHasta("__sub.estado().visto && __sub.estado().tVisto > 1", 60000, "encontrar uno ya frenado"), "ya frenado, con el carro se encuentra un paramecio");
    // el carro: la laminilla se mueve en la mesa y la imagen del ocular va al revés, en los dos ejes.
    // La imagen se mide con un punto fijo de la muestra (estado().ocular), no con el paramecio: él además nada.
    await alcanzar(); p = await pts(); e = await est();
    let m0 = e.ocular, l0 = e.laminilla.mm;
    await girar("carroX", 30, 0, p);
    p = await pts(); e = await est();
    ok(e.ocular.x < m0.x - 15 && e.laminilla.mm[0] > l0[0] + 0.05, `perilla a la derecha: la laminilla va a la derecha en la mesa (${(e.laminilla.mm[0] - l0[0]).toFixed(2)} mm) y la imagen a la izquierda (${Math.round(e.ocular.x - m0.x)} px)`);
    ok(await hasta("__sub.estado().acerca > 0.9", 4000, "la mesa de cerca"), "al girar el carro la mesa se acerca a la laminilla");
    await foto("04-carro-de-cerca");
    await alcanzar(); p = await pts(); e = await est(); m0 = e.ocular; l0 = e.laminilla.mm;
    await girar("carroY", 0, -30, p);
    p = await pts(); e = await est();
    ok(e.ocular.y > m0.y + 15 && e.laminilla.mm[1] > l0[1] + 0.05, `perilla hacia arriba: la laminilla se aleja en la mesa (${(e.laminilla.mm[1] - l0[1]).toFixed(2)} mm) y la imagen baja (${Math.round(e.ocular.y - m0.y)} px)`);
    await A.evalua(`(() => { const m = document.getElementById("escena"), y0 = m.getBoundingClientRect().top; window.__salto = 0; window.__vigia = setInterval(() => { window.__salto = Math.max(window.__salto, Math.abs(m.getBoundingClientRect().top - y0)); }, 40); return true; })()`);
    ok(await seguirHasta("__sub.estado().seguido", 40000, "seguirlo 8 s"), "con las dos perillas del carro se le sigue 8 segundos sin perderlo");
    await foto("05-seguido");
    // tocar sus partes (se mueve: el punto se pide y se toca enseguida)
    // Como se mueve, un toque puede caer junto a la parte: igual que el alumno, se vuelve a tocar (hasta 8 veces).
    for (const [parte, nombre] of [["vacuola", "Vacuola contráctil"], ["macro", "Macronúcleo"], ["surco", "Surco oral"]]) {
      for (let i = 0; i < 8; i++) {
        await alcanzar(); p = await pts(); if (p[parte]) { await A.toque(p[parte].x, p[parte].y); await A.w(120); }
        if ((await est()).tocadas.includes(nombre)) break;
      }
    }
    e = await est();
    ok(e.tocadas.includes("Vacuola contráctil") && e.tocadas.includes("Macronúcleo"), `tocar la vacuola contráctil y el macronúcleo dice su nombre (${e.tocadas.join(", ")})`);
    await foto("06-partes");
    // la etiqueta: a un lado de la parte, con su línea, sin taparla; la sigue y se quita al desenfocar
    // el paramecio nada mientras baja el dedo: si el toque cae en la parte de junto, se vuelve a tocar (hasta 3 veces)
    let et = { visible: false, texto: "", tapa: false };
    for (let i = 0; i < 3 && !(et.texto === "Macronúcleo" && et.visible && !et.tapa); i++) {
      await alcanzar(); p = await pts();
      if (p.macro) { await A.toque(p.macro.x, p.macro.y); await A.w(150); }
      // el paramecio nada y la etiqueta se acomoda en cada cuadro: en una máquina lenta se espera a que lo alcance (tope 3 s)
      for (let k = 0; k < 15; k++) { et = JSON.parse(await A.evalua(ETIQUETA + `("macro")`)); if (et.visible && !et.tapa) break; await A.w(200); }
    }
    ok(et.visible && et.texto === "Macronúcleo" && !et.tapa, `la etiqueta del macronúcleo sale a un lado, con su línea, sin taparlo (${et.texto})`);
    await foto("06b-etiqueta");
    // la etiqueta dura 5 s de reloj y se quita si la parte sale del campo: se toca otra vez y se le sigue 0.7 s de nado desde dentro de la
    // página, sin foto ni idas y vueltas que en una máquina lenta se comen esos 5 s. Si el paramecio se salió, se le alcanza y se repite
    for (let i = 0; i < 4; i++) {
      await alcanzar(); p = await pts(); if (!p.macro) continue;
      await A.toque(p.macro.x, p.macro.y, 0);
      et = JSON.parse(await A.evalua(`new Promise((r) => { const t0 = __sub.estado().t, f = () => {
        const x = ${ETIQUETA}("macro"); if (!JSON.parse(x).visible || __sub.estado().t > t0 + 0.7) return r(x); requestAnimationFrame(f); }; f(); })`));
      if (et.visible) break;
    }
    ok(et.visible && !et.tapa, "y lo sigue mientras nada, sin taparlo");
    p = await pts();
    await A.puntero("abajo", p.perilla.x, p.perilla.y); await mover(p.perilla, { x: p.perilla.x, y: p.perilla.y - 90 }); await A.puntero("arriba", p.perilla.x, p.perilla.y - 90);
    e = await est(); ok(e.foco < 0.25, `el micrométrico sube al plano de arriba y la imagen se desenfoca (foco ${e.foco.toFixed(2)})`);
    ok(!JSON.parse(await A.evalua(ETIQUETA + `("macro")`)).visible, "al desenfocar, la etiqueta se quita");
    await A.w(150); await foto("07-fuera-de-foco");
    await A.puntero("abajo", p.perilla.x, p.perilla.y); await mover(p.perilla, { x: p.perilla.x, y: p.perilla.y + 90 }); await A.puntero("arriba", p.perilla.x, p.perilla.y + 90);
    e = await est(); ok(Math.abs(e.foco - 0.5) < 0.08, `y regresa al foco (foco ${e.foco.toFixed(2)})`);
    ok(await seguirHasta("__sub.estado().medida.charco != null", 60000, "dos latidos en agua de charco"), "sin perderlo dos latidos, se cuentan los de la vacuola contráctil en agua de charco");
    e = await est(); const charco = e.medida.charco;
    // el número y lo que dice la pantalla se leen en el mismo instante (si se pierde entre una lectura y otra, la pantalla ya dice «—»)
    const [lpm, enPantalla] = JSON.parse(await A.evalua(`JSON.stringify([__sub.estado().lpm, document.getElementById("pct").textContent])`));
    ok((lpm == null ? "—" : String(lpm)) === enPantalla && charco != null, `la lectura dice los latidos por minuto (${enPantalla})`);
    // perderlo: no regresa solo (y la etiqueta de una parte que sale del campo se quita)
    await alcanzar(); p = await pts();
    if (p.macro) { await A.toque(p.macro.x, p.macro.y); await A.w(100); }
    await girar("carroX", 70, 0); await girar("carroX", 70, 0);
    ok(!JSON.parse(await A.evalua(ETIQUETA + `("macro")`)).visible, "si la parte sale del campo, su etiqueta se quita");
    await girar("carroY", 0, 70);
    await hasta("!__sub.estado().visto", 4000, "perderlo");
    // el estado y la pista se leen en el mismo cuadro, dentro de la página: entre dos lecturas desde fuera puede entrar otro al campo
    const dice = JSON.parse(await A.evalua(`new Promise((r) => { const t0 = performance.now(); const f = () => {
      const e = __sub.estado(), txt = document.getElementById("pista").textContent;
      if (!e.visto && e.lpm == null && (e.asoma ? /se está saliendo/ : /Búscalo/).test(txt)) return r(JSON.stringify([true, txt]));
      if (performance.now() - t0 > 6000) return r(JSON.stringify([false, txt]));
      requestAnimationFrame(f); }; f(); })`));
    ok(dice[0], `si se sale del campo no regresa solo: la lectura se borra y hay que buscarlo («${dice[1].slice(0, 40)}…»)`);
    await foto("08-perdido");
    // con uno asomando en la orilla del campo, la pista no dice que no hay ninguno: dice que se está saliendo
    let orilla = false;
    for (let k = 0; k < 5 && !orilla; k++) {
      e = await est(); const d = Math.hypot(e.falta.x, e.falta.y) || 1, f = 1 - 52 / d;      // dejarlo a 52 px de perilla (208 µm) del centro: se ve, pero ya no se le sigue
      for (let x = e.falta.x * f; Math.abs(x) > 3;) { const paso = tope(x); await girar("carroX", paso, 0); x -= paso; }
      for (let y = e.falta.y * f; Math.abs(y) > 3;) { const paso = tope(y); await girar("carroY", 0, paso); y -= paso; }
      orilla = await hasta(`(() => { const s = __sub.estado(); return s.asoma && !s.visto && /se está saliendo/.test(document.getElementById("pista").textContent); })()`, 2500, "uno en la orilla del campo");
    }
    ok(orilla, "con uno asomando en la orilla, la pista dice «se está saliendo», no que no hay ninguno");
    await foto("08b-en-la-orilla");
    ok(await seguirHasta("__sub.estado().visto && __sub.estado().tVisto > 2", 40000, "encontrarlo"), "con el carro se le vuelve a encontrar");
    // alimento: levadura teñida por la orilla y papel del otro lado
    const comio = await practicar("levadura", "__sub.estado().comidas >= 3", 200000, { gotas: async () => { await foto("09-levadura-gotas-de-cerca"); } });
    ok(comio, "con levadura teñida forma vacuolas de alimento");
    await alcanzar(); await A.w(200); await foto("10-comiendo");
    const rapido = await practicar("destilada", "__sub.estado().medida.diluida != null", 300000, {}, "__sub.estado().cFuera < 0.08");
    e = await est();
    ok(rapido && e.medida.diluida > charco, `en agua más diluida la vacuola late más seguido (${e.medida.diluida} contra ${charco} por minuto)`);
    await alcanzar(); await A.w(200); await foto("11-destilada");
    const lento = await practicar("sal", "__sub.estado().medida.sal != null", 400000, {}, "__sub.estado().cFuera > 0.32");
    e = await est();
    ok(lento && e.medida.sal < charco, `en agua con sal late más despacio (${e.medida.sal} contra ${charco} por minuto)`);
    ok(e.usados >= 1, `los papeles empapados quedaron con los usados (${e.usados})`);
    await alcanzar(); await A.w(200); e = await est(); ok(e.frenados, "la metilcelulosa sigue frenándolo después de correr las otras aguas");
    await foto("12-sal");
    const salto = Number(await A.evalua("clearInterval(window.__vigia), window.__salto"));
    ok(salto < 1, `la mesa no se movió bajo el dedo en toda la práctica (${salto.toFixed(1)} px)`);
    const boton = async (sel) => { const r = JSON.parse(await A.evalua(`JSON.stringify(document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect())`)); await A.toque(r.x + r.width / 2, r.y + r.height / 2); await A.w(200); };
    for (let k = 0; k < 3; k++) if (!(await atiende())) break;
    ok(comparo.length >= 4 && comparo.filter((x) => /Predijiste:/.test(x.texto)).length === 2, `Tlamatini pidió las dos predicciones y las comparó con lo contado (${comparo.length} tarjetas)`);
    ok(!comparo.some((x) => x.tapa || x.fuera), `las tarjetas caben, con botones de 44 px, y no tapan el ocular${comparo.some((x) => x.tapa) ? " (tapa)" : ""}${comparo.some((x) => x.fuera) ? " (fuera o chico)" : ""}`);
    const mot = JSON.parse(await A.evalua(`JSON.stringify({ mano: __sub.MANO.revisar(), rueda: __sub.RUEDA.revisar(), t: __sub.MUNDO.t_s, gotas: window.__caquiztli ? __caquiztli.registro().filter((r) => r.evento === "ph/gota.cae" && r.sono).length : 0 })`));
    ok(!mot.mano.length && !mot.rueda.length, `Maitl: ninguna pieza brincó de lugar y las perillas están bien declaradas ${JSON.stringify([mot.mano, mot.rueda])}`);
    ok(mot.t > 20, `Ollin llevó el agua y las vacuolas toda la práctica (${mot.t.toFixed(0)} s)`);
    ok(mot.gotas > 0, `Caquiztli: suenan las gotas (${mot.gotas})`);
    await boton("#b-guardar"); await A.w(500);
    const pag = JSON.parse(await A.evalua(`__sub.C.paginas().then((ps) => JSON.stringify(ps.filter((x) => x.tipo === "foto").map((x) => ({ d: Object.fromEntries(x.datos), foto: !!x.imagen }))[0] || null))`));
    ok(pag && pag.foto && +pag.d["Vacuolas de alimento"] >= 3 && pag.d["Partes que tocaste"].includes("Macronúcleo"), "la página del cuaderno guarda la foto, las partes y lo que comió");
    ok(pag && pag.d["Latidos en agua de charco"].startsWith(`${e.medida.charco} `) && pag.d["En agua con sal"].startsWith(`${e.medida.sal} `), "los mismos latidos en la pantalla y en el cuaderno");
    ok((await A.evalua(`__sub.C.paginas().then((ps) => ps.filter((x) => x.hallazgo).length)`)) === 3, "los tres descubrimientos quedaron anotados");
    await boton("#b-cuaderno"); await A.w(300);
    await foto("13-cuaderno");
    await boton("dialog.cv-amatl [data-a=cerrar]");
    for (const nivel of ["ligera", "deluxe"]) {
      await A.evalua(`document.querySelector('[data-calidad="${nivel}"]').click()`);
      await hasta("__sub.completo()", 8000, "el nivel " + nivel);
      await seguirHasta("__sub.estado().visto && Math.hypot(__sub.estado().falta.x, __sub.estado().falta.y) < 14", 20000, "alcanzarlo en " + nivel);
      await A.w(300);
      p = await pts(); const antes = (await est()).tocadas.length; if (p.surco) await A.toque(p.surco.x, p.surco.y);
      e = await est(); ok(e.calidad === nivel && e.medida.sal != null && e.tocadas.length >= antes, `en ${nivel} sigue el mismo estado y se toca igual`);
      await hasta("__sub.estado().acerca < 0.02", 5000, "la mesa completa"); await A.w(250);   // en ligera la mesa se repinta cada 32 ms: que alcance a poner los letreros
      const lt = JSON.parse(await A.evalua(LETREROS));
      ok(lt.n === 5 && !lt.mal.length, `en ${nivel} también se leen los letreros de los frascos${lt.mal.length ? " (" + lt.mal.join("; ") + ")" : ""}`);
      await foto(`14-${nivel}`);
    }
    await A.evalua(`document.querySelector('[data-calidad="ligera"]').click()`);
    await hasta("__sub.completo()", 8000, "ligera");
    // SIN_MEDIR=1: durante la construcción relámpago no se miden cuadros por segundo ni procesador frenado (queda en docs/medidas-pendientes.md)
    let fps = NaN;
    if (process.env.SIN_MEDIR === "1") console.log("  --  rendimiento sin medir (SIN_MEDIR=1)");
    else {
      await A.evalua("__sub.peorCaso(true)");
      await A.cdp("Emulation.setCPUThrottlingRate", { rate: 6 });
      fps = await A.evalua(`new Promise(r => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(f); else r(n / ((performance.now() - t0) / 1000)); }; requestAnimationFrame(f); })`);
      await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
      await A.evalua("__sub.peorCaso(false)");
      ok(fps >= 30, `ligera con CPU ×6, repintando todo: ${fps.toFixed(0)} cuadros por segundo`);
    }
    const abierto = JSON.parse(await A.evalua(ENCIMADO + "(true)"));
    ok(!abierto.pisan.length && !abierto.fuera.length, `nada encimado con los controles alternativos abiertos${abierto.pisan.length ? " (" + abierto.pisan.join("; ") + ")" : ""}${abierto.fuera.length ? " (fuera: " + abierto.fuera.join(", ") + ")" : ""}`);
    ok(abierto.ocular >= abierto.ancho0 - 1, `con los controles abiertos el ocular no se achica (${Math.round(abierto.ocular)} px; cerrado ${Math.round(abierto.ancho0)})`);
    ok(abierto.alto <= abierto.ventana + 1 || (abierto.bajo > 0 && abierto.ultimo <= abierto.ventana + 1), `lo que no cabe se alcanza desplazando la página (alto ${abierto.alto} px en una pantalla de ${abierto.ventana})`);
    await foto("15-alternativos-abajo");
    await A.evalua("scrollTo(0, 0)"); await A.w(200);
    await foto("15-alternativos");
    const errs = await A.evalua("JSON.stringify(window.__avisosError || [])");
    ok(errs === "[]", `sin avisos de error (${errs})`);
    if (A.consola.length) console.log("  consola:", A.consola.slice(0, 5).join(" | "));
    e = await est();
    resumen.push({ ancho, fps: Math.round(fps), carga_ms: carga, rapidez: { libre: Math.round(libre), frenado: Math.round(lenta) }, medida: e.medida, semilla: e.semilla, piel: e.piel });
  } catch (err) { ok(false, "la prueba tronó: " + err.message); await foto("error").catch(() => {}); }
  finally { A.cerrar(); await A.w(600); }
}
console.log("\nresumen: " + JSON.stringify(resumen));
console.log(mal ? `\n${mal} MAL` : "\ntodo bien");
process.exit(mal ? 1 : 0);
