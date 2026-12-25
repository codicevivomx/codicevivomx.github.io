// Prueba completa de la célula vegetal (c/, renders) con toques reales (lección 1), a 360, 390 y 412 px,
// DPR 3, con captura de cada paso. Espera condiciones, no tiempos fijos (lección 2). Los puntos donde va el dedo los da la página (__sub.puntos) en px, y cambian cuando la vista se acerca.
//   desde la raíz del repo:
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-look-dev" "node plantilla/interactivos/sub-celula-vegetal/pruebas/probar-look-dev.mjs <carpeta> c 360,390,412"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");   // plantilla/: las piezas usan ../../interfaz/
const SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "look-dev-sub");
const VERSIONES = (process.argv[3] || "c").split(",");
const TODOS = [[360, 640], [390, 844], [412, 915], [433, 961]];
const ANCHOS = process.argv[4] ? TODOS.filter(([a]) => process.argv[4].split(",").map(Number).includes(a)) : TODOS;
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
  const cosas = [...document.querySelectorAll(".barra, .ocular-marco, .perilla, #porciento, #escena, #pista, #b-guardar, .alternativos summary" + (abrir ? ", .mandos button" : ""))].filter((x) => x.offsetParent).map(caja);
  const pisan = [];
  for (let i = 0; i < cosas.length; i++) for (let j = i + 1; j < cosas.length; j++) { const a = cosas[i], b = cosas[j]; if (Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1) pisan.push(a.n + " con " + b.n); }
  const W = document.documentElement.clientWidth, H = document.documentElement.scrollHeight;
  const fuera = cosas.filter((c) => c.l < -1 || c.r > W + 1 || c.t < -1 || c.b > H + 1).map((c) => c.n);
  scrollTo(0, H); await new Promise((r) => setTimeout(r, 150));
  const bajo = scrollY, ultimo = Math.max(...cosas.map((c) => c.b)) - scrollY;
  return JSON.stringify({ pisan, fuera, ancho0, ocular: document.getElementById("ocular").getBoundingClientRect().width, alto: H, ventana: innerHeight, bajo, ultimo });
})`;
// los letreros de los frascos: todos a la vista, dentro de la mesa, de 10 px o más y sin encimarse
const LETREROS = `(() => { const e = document.getElementById("escena").getBoundingClientRect(), c = [...document.querySelectorAll(".rotulo-frasco")].filter((x) => !x.hidden).map((x) => { const r = x.getBoundingClientRect(); return { n: x.textContent, l: r.left, t: r.top, r: r.right, b: r.bottom, px: parseFloat(getComputedStyle(x).fontSize) }; });
  const mal = [];
  for (let i = 0; i < c.length; i++) { const a = c[i]; if (a.l < e.left - 0.5 || a.r > e.right + 0.5 || a.t < e.top - 0.5 || a.b > e.bottom + 0.5) mal.push(a.n + " se sale de la mesa"); if (a.px < 10) mal.push(a.n + " mide " + a.px + " px");
    for (let j = i + 1; j < c.length; j++) { const b = c[j]; if (Math.min(a.r, b.r) - Math.max(a.l, b.l) > 0.5 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 0.5) mal.push(a.n + " encima de " + b.n); } }
  return JSON.stringify({ n: c.length, mal }); })()`;
// la etiqueta de una parte: ¿se ve, con su línea?, ¿tapa el punto de la parte?
const ETIQUETA = `((parte) => { const el = document.getElementById("etiqueta"), li = document.getElementById("etiqueta-linea"), r = el.getBoundingClientRect(), p = __sub.puntos()[parte];
  return JSON.stringify({ visible: !el.hidden && !li.hidden, texto: el.textContent, tapa: !!p && p.x > r.left && p.x < r.right && p.y > r.top && p.y < r.bottom }); })`;

for (const v of VERSIONES) for (const [ancho, alto] of ANCHOS) {
  console.log(`== versión ${v.toUpperCase()} · ${ancho} px`);
  const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8062 });
  const est = async () => JSON.parse(await A.evalua("JSON.stringify(__sub.estado())"));
  const pts = async () => JSON.parse(await A.evalua("JSON.stringify(__sub.puntos())"));
  const hasta = async (cond, ms, que) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(cond)) return true; await A.w(200); } console.log("  (no llegó: " + que + ")"); return false; };
  const foto = (n) => A.foto(`${v}-${ancho}-${n}.png`);
  const mover = async (a, b, pasos = 12) => { for (let k = 1; k <= pasos; k++) { await A.puntero("mover", a.x + (b.x - a.x) * k / pasos, a.y + (b.y - a.y) * k / pasos); await A.w(16); } };
  // un dedo lleva una pieza: baja en «de», va a «medio» (la vista se acerca sola), sigue a «destino» (que se vuelve a
  // pedir con la vista ya quieta), se queda quieto «quieto» ms y sube
  const llevar = async ({ de, medio, destino, quieto = 150, antes }) => {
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
  const gotas = (ms, antes, tipo) => llevar({ de: tipo ? (tipo === "sal" ? "frascoSal" : "frascoLlave") : "bulbo", medio: "platina", destino: "orilla", quieto: ms, antes });
  const ponerPapel = (antes) => llevar({ de: "papel", medio: "papelPlatina", destino: "papelOrilla", antes });
  const quitarPapel = async () => { await llevar({ de: "papel", destino: "papelFuera" }); await hasta("__sub.estado().papel.mojado < 1", 5000, "la tira empapada con las usadas"); };

  // hasta que la célula del centro cumpla «cond»: gotas, papel nuevo si se empapa, y el gotero del frasco que toca
  const practicar = async (tipo, cond, ms) => {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      if (await A.evalua(cond)) return true;
      let e = await est();
      if (e.papel.mojado >= 1) await quitarPapel();
      if (e.charco < 1) await gotas(900, null, tipo);
      e = await est();
      if (!e.papel.puesto) await ponerPapel();
      await hasta(`${cond} || __sub.estado().charco < 1 || __sub.estado().papel.mojado >= 1`, 30000, "charco o papel");
    }
    return A.evalua(cond);
  };
  try {
    const t0 = Date.now();
    await A.abrir(`interactivos/sub-celula-vegetal/${v}/index.html?calidad=alta`, { ancho, alto, dpr: 3, listo: "!!window.__sub" });
    // sale el misterio de Tlamatini; esta suite hace la práctica «por mi cuenta» (la predicción la revisa probar-motores.mjs)
    { const r = JSON.parse(await A.evalua(`JSON.stringify(document.querySelector("#misterio button[value=explorar]").getBoundingClientRect())`)); await A.toque(r.x + r.width / 2, r.y + r.height / 2); }
    await hasta("__sub.completo()", 60000, "todas las capas");
    const carga = Date.now() - t0;
    await foto("01-inicio");
    let p = await pts(), e;
    const cabe = await A.evalua(`(() => { const W = innerWidth, H = innerHeight; return [...document.querySelectorAll("#ocular, #escena, #perilla, #pista, #b-cuaderno, #b-ajustes")].every((x) => { const r = x.getBoundingClientRect(); return r.left >= -1 && r.right <= W + 1 && r.top >= -1 && r.bottom <= H + 1 && r.width > 20; }); })()`);
    ok(cabe, "ocular, mesa, micrométrico y pista caben en la pantalla");
    const encima = await A.evalua(`(() => { const r = (q) => document.querySelector(q).getBoundingClientRect(); const b = r(".barra"), c = r(".ocular-caja"), h = document.querySelector(".barra h1"); return [r("#porciento").top < b.bottom - 0.5 ? "la lectura se monta en la barra" : "", r(".rotulo").bottom > c.bottom + 0.5 ? "el rótulo del micrométrico se sale" : "", h.scrollWidth > h.clientWidth + 1 ? "el título se corta" : ""].filter(Boolean).join("; "); })()`);
    ok(!encima, `nada se encima ni se corta junto al ocular${encima ? " (" + encima + ")" : ""}`);
    const cerrado = JSON.parse(await A.evalua(ENCIMADO + "(false)"));
    ok(!cerrado.pisan.length && !cerrado.fuera.length, `nada encimado con los controles alternativos cerrados${cerrado.pisan.length ? " (" + cerrado.pisan.join("; ") + ")" : ""}${cerrado.fuera.length ? " (fuera: " + cerrado.fuera.join(", ") + ")" : ""}`);
    const letreros = JSON.parse(await A.evalua(LETREROS));
    ok(letreros.n === 2 && !letreros.mal.length, `los dos frascos llevan su letrero legible, sin encimarse${letreros.mal.length ? " (" + letreros.mal.join("; ") + ")" : ""}`);
    const chicos = await A.evalua(`[...document.querySelectorAll("button, select, summary, #perilla")].filter((b) => b.offsetParent && (b.getBoundingClientRect().height < 43.5 || b.getBoundingClientRect().width < 43.5)).map((b) => b.id || b.textContent.trim().slice(0, 20)).join(", ")`);
    ok(!chicos, `todos los botones miden 44 px o más${chicos ? " (chicos: " + chicos + ")" : ""}`);
    // contraste de cada texto con su fondo (WCAG), también en lo oscuro, y la rueda del micrométrico contra el suyo
    const contraste = JSON.parse(await A.evalua(`(() => {
      const num = (c) => (c.match(/[\\d.]+/g) || []).map(Number);
      const L = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const razon = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      const fondo = (el) => { for (; el; el = el.parentElement) { const m = num(getComputedStyle(el).backgroundColor); if (m.length && (m.length < 4 || m[3] > 0.99)) return m.slice(0, 3); } return [255, 255, 255]; };
      const out = ["#pista", ".rotulo", "#porciento span", "#pct", ".barra h1", ".barra h1 small", ".alternativos summary"].map((q) => { const el = document.querySelector(q); return [q, +razon(num(getComputedStyle(el).color).slice(0, 3), fondo(el)).toFixed(1)]; });
      const pe = document.getElementById("perilla"), g = getComputedStyle(pe).backgroundImage.match(/rgba?\\([^)]*\\)/);
      out.push(["#perilla (rueda)", +razon(num(g[0]).slice(0, 3), fondo(pe.parentElement)).toFixed(1)]);
      return JSON.stringify(out);
    })()`));
    const bajos = contraste.filter(([, c]) => c < 4.5);
    ok(!bajos.length, `contraste de 4.5:1 o más en los textos y en el micrométrico (el menor: ${Math.min(...contraste.map(([, c]) => c))}:1${bajos.length ? "; bajos: " + bajos.map((b) => b.join(" ")).join(", ") : ""})`);
    const altoMedida = await A.evalua(`document.getElementById("porciento").getBoundingClientRect().height`);
    ok(altoMedida < 62, `la lectura del protoplasto va en dos renglones (${Math.round(altoMedida)} px de alto)`);
    await A.toque(p.nucleo.x, p.nucleo.y); await A.w(120);
    // la etiqueta: a un lado de la parte, con su línea, sin taparla; se quita sola a los pocos segundos
    let et = JSON.parse(await A.evalua(ETIQUETA + `("nucleo")`));
    ok(et.visible && et.texto === "Núcleo" && !et.tapa, `la etiqueta del núcleo sale a un lado, con su línea, sin taparlo (${et.texto})`);
    await foto("02b-etiqueta");
    await A.w(5300); et = JSON.parse(await A.evalua(ETIQUETA + `("nucleo")`));
    ok(!et.visible, "a los 5 segundos la etiqueta se quita sola");
    await A.toque(p.vacuola.x, p.vacuola.y); await A.w(120);
    e = await est();
    ok(e.tocadas.includes("Núcleo") && e.tocadas.includes("Vacuola"), `tocar núcleo y vacuola dice su nombre (${e.tocadas.join(", ")})`);
    await foto("02-partes");
    await A.puntero("abajo", p.perilla.x, p.perilla.y); await mover(p.perilla, { x: p.perilla.x, y: p.perilla.y - 90 }); await A.puntero("arriba", p.perilla.x, p.perilla.y - 90);
    ok(!JSON.parse(await A.evalua(ETIQUETA + `("vacuola")`)).visible, "al desenfocar, la etiqueta se quita");
    e = await est(); ok(e.foco < 0.25, `el micrométrico sube al plano de arriba y la imagen se desenfoca (foco ${e.foco.toFixed(2)})`);
    await A.w(150); await foto("03-fuera-de-foco");
    await A.puntero("abajo", p.perilla.x, p.perilla.y); await mover(p.perilla, { x: p.perilla.x, y: p.perilla.y + 90 }); await A.puntero("arriba", p.perilla.x, p.perilla.y + 90);
    e = await est(); ok(Math.abs(e.foco - 0.5) < 0.08, `y regresa al foco (foco ${e.foco.toFixed(2)})`);
    // gotas sin papel: no corre
    await gotas(2500, async () => {
      e = await est(); ok(e.acerca === 1 && e.gotero.apretando, "con el gotero sobre la platina la vista se acerca sola y el dedo quieto aprieta el bulbo");
      await foto("04-gotas-de-cerca");
    });
    e = await est(); ok(e.gotas >= 1 && e.gotas <= 2 && e.charco > 0, `quieto en la orilla, caen gotas (${e.gotas}) y se juntan`);
    ok(e.gotero.enFrasco === "sal" && e.gotero.cargadas === 10 && e.acerca < 0.02, "al soltarlo, el gotero regresa a su frasco, se llena y la vista vuelve a la mesa");
    await hasta(`/Jala el agua/.test(document.getElementById("pista").textContent)`, 6000, "la pista de jalar el agua");
    e = await est(); ok(e.cFuera < 0.2, "sin papel el agua con sal no llega a la célula, y lo dice");
    await foto("05-sin-papel");
    await A.evalua(`(() => { const m = document.getElementById("escena"), y0 = m.getBoundingClientRect().top; window.__salto = 0; window.__vigia = setInterval(() => { window.__salto = Math.max(window.__salto, Math.abs(m.getBoundingClientRect().top - y0)); }, 40); return true; })()`);
    await ponerPapel(async () => { await foto("06-papel-de-cerca"); });
    await hasta("__sub.estado().papel.mojado > 0.02", 5000, "papel mojándose");
    e = await est(); ok(e.papel.puesto && e.papel.mojado > 0, "el papel en la orilla derecha se queda y jala el agua");
    const plas = await practicar("sal", "__sub.estado().despegada", 150000);
    ok(plas, "plasmólisis en la célula del centro");
    e = await est(); ok(e.V < 0.9, `el protoplasto se encogió (${e.pct} %)`);
    await foto("07-plasmolisis");
    const rec = await practicar("llave", "__sub.estado().recuperada", 200000);
    ok(rec, "con agua de la llave la vacuola vuelve a la pared");
    e = await est(); ok(e.usados >= 1, `los papeles empapados quedaron con los usados (${e.usados})`);
    ok(e.gotero.tipo === "llave" && e.gotero.enFrasco === "llave", "cada frasco tiene su gotero: el del agua de la llave se tomó de su frasco y regresó a él (no pasó por el de la sal)");
    await foto("08-recuperada");
    const salto = Number(await A.evalua("clearInterval(window.__vigia), window.__salto"));
    ok(salto < 1, `la mesa no se movió bajo el dedo en toda la práctica (${salto.toFixed(1)} px)`);
    // cuaderno, con toques en los botones: el mismo % que en la pantalla
    const boton = async (sel) => { const r = JSON.parse(await A.evalua(`JSON.stringify(document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect())`)); await A.toque(r.x + r.width / 2, r.y + r.height / 2); await A.w(200); };
    const enPantalla = await A.evalua(`document.getElementById("pct").textContent`);
    await boton("#b-guardar"); await A.w(500);
    const pag = JSON.parse(await A.evalua(`__sub.C.paginas().then((ps) => JSON.stringify(ps.filter((x) => x.tipo === "foto").map((x) => ({ d: Object.fromEntries(x.datos), foto: !!x.imagen }))[0] || null))`));
    ok(pag && pag.foto && pag.d["Plasmólisis"] === "sí" && pag.d["Le regresaste el agua"] === "sí" && /Núcleo/.test(pag.d["Partes que tocaste"]), "la página del cuaderno guarda la foto, las partes y la plasmólisis");
    ok(pag && pag.d.Protoplasto === enPantalla, `el mismo % en la pantalla y en el cuaderno («${enPantalla}»)`);
    await boton("#b-cuaderno"); await A.w(300);
    await foto("09-cuaderno");
    await boton("dialog.cv-amatl [data-a=cerrar]");
    // tres niveles: misma práctica, otro dibujo
    for (const nivel of ["ligera", "deluxe"]) {
      await A.evalua(`document.querySelector('[data-calidad="${nivel}"]').click()`);
      await hasta("(__sub.completo ? __sub.completo() : __sub.listo())", 8000, "el nivel " + nivel);
      await A.w(300);
      p = await pts(); await A.toque(p.nucleo.x, p.nucleo.y);
      e = await est(); ok(e.calidad === nivel && e.recuperada, `en ${nivel} sigue el mismo estado y se toca igual`);
      const lt = JSON.parse(await A.evalua(LETREROS));
      ok(lt.n === 2 && !lt.mal.length, `en ${nivel} también se leen los letreros de los frascos${lt.mal.length ? " (" + lt.mal.join("; ") + ")" : ""}`);
      await foto(`10-${nivel}`);
    }
    // peor caso (lección 4): ligera con CPU ×6, repintando todo en cada cuadro, ≥ 30 cuadros por segundo
    await A.evalua(`document.querySelector('[data-calidad="ligera"]').click()`);
    await hasta("(__sub.completo ? __sub.completo() : __sub.listo())", 8000, "ligera");
    // SIN_MEDIR=1: durante la construcción relámpago no se miden cuadros por segundo (queda en docs/medidas-pendientes.md)
    const medir = process.env.SIN_MEDIR !== "1";
    if (!medir) console.log("  --  rendimiento sin medir (SIN_MEDIR=1)");
    if (medir) { await A.evalua("__sub.peorCaso(true)");
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 6 }); }
    const fps = !medir ? NaN : await A.evalua(`new Promise(r => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(f); else r(n / ((performance.now() - t0) / 1000)); }; requestAnimationFrame(f); })`);
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
    await A.evalua("__sub.peorCaso(false)");
    if (medir) ok(fps >= 30, `ligera con CPU ×6, repintando todo: ${fps.toFixed(0)} cuadros por segundo`);
    const abierto = JSON.parse(await A.evalua(ENCIMADO + "(true)"));
    ok(!abierto.pisan.length && !abierto.fuera.length, `nada encimado con los controles alternativos abiertos${abierto.pisan.length ? " (" + abierto.pisan.join("; ") + ")" : ""}${abierto.fuera.length ? " (fuera: " + abierto.fuera.join(", ") + ")" : ""}`);
    ok(abierto.ocular >= abierto.ancho0 - 1, `con los controles abiertos el ocular no se achica (${Math.round(abierto.ocular)} px; cerrado ${Math.round(abierto.ancho0)})`);
    ok(abierto.alto <= abierto.ventana + 1 || (abierto.bajo > 0 && abierto.ultimo <= abierto.ventana + 1), `lo que no cabe se alcanza desplazando la página (alto ${abierto.alto} px en una pantalla de ${abierto.ventana})`);
    await foto("12-alternativos-abajo");
    await A.evalua("scrollTo(0, 0)"); await A.w(200);
    await foto("12-alternativos");
    const errs = await A.evalua("JSON.stringify(window.__avisosError || [])");
    ok(errs === "[]", `sin avisos de error (${errs})`);
    if (A.consola.length) console.log("  consola:", A.consola.slice(0, 5).join(" | "));
    e = await est();
    resumen.push({ version: v, ancho, fps: Math.round(fps), carga_ms: carga, piel: e.piel });
  } catch (err) { ok(false, "la prueba tronó: " + err.message); await foto("error").catch(() => {}); }
  finally { A.cerrar(); await A.w(600); }
}
console.log("\nresumen: " + JSON.stringify(resumen));
console.log(mal ? `\n${mal} MAL` : "\ntodo bien");
process.exit(mal ? 1 : 0);
