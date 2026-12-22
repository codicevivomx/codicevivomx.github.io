// Prueba completa de la célula vegetal (c/, renders) con toques reales (lección 1), a 360, 390 y 412 px,
// DPR 3, con captura de cada paso. Espera condiciones, no tiempos fijos (lección 2). Los puntos donde va el dedo los da la página (__sub.puntos) en px, y cambian cuando la vista se acerca.
//   desde la raíz del repo:
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-look-dev" "node plantilla/interactivos/sub-celula-vegetal/pruebas/probar-look-dev.mjs <carpeta> c 360,390,412"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "look-dev-sub");
const VERSIONES = (process.argv[3] || "c").split(",");
const TODOS = [[360, 640], [390, 844], [412, 915]];
const ANCHOS = process.argv[4] ? TODOS.filter(([a]) => process.argv[4].split(",").map(Number).includes(a)) : TODOS;
let mal = 0;
const resumen = [];
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; return c; };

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
  const gotas = (ms, antes) => llevar({ de: "bulbo", medio: "platina", destino: "orilla", quieto: ms, antes });
  const ponerPapel = (antes) => llevar({ de: "papel", medio: "papelPlatina", destino: "papelOrilla", antes });
  const quitarPapel = () => llevar({ de: "papel", destino: "papelFuera" });
  const alFrasco = (cual) => llevar({ de: "bulbo", destino: cual });
  // hasta que la célula del centro cumpla «cond»: gotas, papel nuevo si se empapa, y el gotero del frasco que toca
  const practicar = async (tipo, cond, ms) => {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      if (await A.evalua(cond)) return true;
      let e = await est();
      if (e.gotero.tipo !== tipo) await alFrasco(tipo === "sal" ? "frascoSal" : "frascoLlave");
      if (e.papel.mojado >= 1) await quitarPapel();
      if (e.charco < 4) await gotas(3400);
      e = await est();
      if (!e.papel.puesto) await ponerPapel();
      await hasta(`${cond} || __sub.estado().charco < 1 || __sub.estado().papel.mojado >= 1`, 25000, "charco o papel");
    }
    return A.evalua(cond);
  };
  try {
    const t0 = Date.now();
    await A.abrir(`sub-celula-vegetal/${v}/index.html?calidad=alta`, { ancho, alto, dpr: 3, listo: "!!window.__sub && (__sub.completo ? __sub.completo() : __sub.listo())" });
    const carga = Date.now() - t0;
    await foto("01-inicio");
    let p = await pts(), e;
    const cabe = await A.evalua(`(() => { const W = innerWidth, H = innerHeight; return [...document.querySelectorAll("#ocular, #escena, #perilla, #pista, #b-cuaderno, #calidad")].every((x) => { const r = x.getBoundingClientRect(); return r.left >= -1 && r.right <= W + 1 && r.top >= -1 && r.bottom <= H + 1 && r.width > 20; }); })()`);
    ok(cabe, "ocular, mesa, micrométrico y pista caben en la pantalla");
    const encima = await A.evalua(`(() => { const r = (q) => document.querySelector(q).getBoundingClientRect(); const b = r(".barra"), c = r(".ocular-caja"), h = document.querySelector(".barra h1"); return [r("#porciento").top < b.bottom - 0.5 ? "la lectura se monta en la barra" : "", r(".rotulo").bottom > c.bottom + 0.5 ? "el rótulo del micrométrico se sale" : "", h.scrollWidth > h.clientWidth + 1 ? "el título se corta" : ""].filter(Boolean).join("; "); })()`);
    ok(!encima, `nada se encima ni se corta junto al ocular${encima ? " (" + encima + ")" : ""}`);
    const chicos = await A.evalua(`[...document.querySelectorAll("button, select, summary, #perilla")].filter((b) => b.offsetParent && (b.getBoundingClientRect().height < 43.5 || b.getBoundingClientRect().width < 43.5)).map((b) => b.id || b.textContent.trim().slice(0, 20)).join(", ")`);
    ok(!chicos, `todos los botones miden 44 px o más${chicos ? " (chicos: " + chicos + ")" : ""}`);
    // contraste de cada texto con su fondo (WCAG), también en lo oscuro, y la rueda del micrométrico contra el suyo
    const contraste = JSON.parse(await A.evalua(`(() => {
      const num = (c) => (c.match(/[\\d.]+/g) || []).map(Number);
      const L = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const razon = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      const fondo = (el) => { for (; el; el = el.parentElement) { const m = num(getComputedStyle(el).backgroundColor); if (m.length && (m.length < 4 || m[3] > 0.99)) return m.slice(0, 3); } return [255, 255, 255]; };
      const out = ["#pista", "#lectura", ".rotulo", "#porciento span", "#pct", ".barra h1", ".barra h1 small", "#b-cuaderno", "#calidad", ".alternativos summary"].map((q) => { const el = document.querySelector(q); return [q, +razon(num(getComputedStyle(el).color).slice(0, 3), fondo(el)).toFixed(1)]; });
      const pe = document.getElementById("perilla"), g = getComputedStyle(pe).backgroundImage.match(/rgba?\\([^)]*\\)/);
      out.push(["#perilla (rueda)", +razon(num(g[0]).slice(0, 3), fondo(pe.parentElement)).toFixed(1)]);
      return JSON.stringify(out);
    })()`));
    const bajos = contraste.filter(([, c]) => c < 4.5);
    ok(!bajos.length, `contraste de 4.5:1 o más en los textos y en el micrométrico (el menor: ${Math.min(...contraste.map(([, c]) => c))}:1${bajos.length ? "; bajos: " + bajos.map((b) => b.join(" ")).join(", ") : ""})`);
    const altoMedida = await A.evalua(`document.getElementById("porciento").getBoundingClientRect().height`);
    ok(altoMedida < 62, `la lectura del protoplasto va en dos renglones (${Math.round(altoMedida)} px de alto)`);
    await A.toque(p.nucleo.x, p.nucleo.y); await A.w(120);
    await A.toque(p.vacuola.x, p.vacuola.y); await A.w(120);
    e = await est();
    ok(e.tocadas.includes("Núcleo") && e.tocadas.includes("Vacuola"), `tocar núcleo y vacuola dice su nombre (${e.tocadas.join(", ")})`);
    await foto("02-partes");
    await A.puntero("abajo", p.perilla.x, p.perilla.y); await mover(p.perilla, { x: p.perilla.x, y: p.perilla.y - 90 }); await A.puntero("arriba", p.perilla.x, p.perilla.y - 90);
    e = await est(); ok(e.foco < 0.25, `el micrométrico sube al plano de arriba y la imagen se desenfoca (foco ${e.foco.toFixed(2)})`);
    await A.w(150); await foto("03-fuera-de-foco");
    await A.puntero("abajo", p.perilla.x, p.perilla.y); await mover(p.perilla, { x: p.perilla.x, y: p.perilla.y + 90 }); await A.puntero("arriba", p.perilla.x, p.perilla.y + 90);
    e = await est(); ok(Math.abs(e.foco - 0.5) < 0.08, `y regresa al foco (foco ${e.foco.toFixed(2)})`);
    // gotas sin papel: no corre
    await gotas(2500, async () => {
      e = await est(); ok(e.acerca === 1 && e.gotero.apretando, "con el gotero sobre la platina la vista se acerca sola y el dedo quieto aprieta el bulbo");
      await foto("04-gotas-de-cerca");
    });
    e = await est(); ok(e.gotas >= 3 && e.charco > 0, `quieto en la orilla, caen gotas (${e.gotas}) y se juntan`);
    ok(e.gotero.enFrasco === "sal" && e.gotero.cargadas === 10 && e.acerca < 0.02, "al soltarlo, el gotero regresa a su frasco, se llena y la vista vuelve a la mesa");
    await hasta(`/no pasa/.test(document.getElementById("pista").textContent)`, 6000, "la pista de «no pasa»");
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
    await foto("08-recuperada");
    const salto = Number(await A.evalua("clearInterval(window.__vigia), window.__salto"));
    ok(salto < 1, `la mesa no se movió bajo el dedo en toda la práctica (${salto.toFixed(1)} px)`);
    // cuaderno, con toques en los botones: el mismo % que en la pantalla
    const boton = async (sel) => { const r = JSON.parse(await A.evalua(`JSON.stringify(document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect())`)); await A.toque(r.x + r.width / 2, r.y + r.height / 2); await A.w(200); };
    const enPantalla = await A.evalua(`document.getElementById("porciento").textContent`);
    await boton("#b-cuaderno"); await boton("#b-guardar");
    const pag = JSON.parse(await A.evalua(`localStorage.getItem("cv-cuaderno")`) || "[]").pop();
    const enCuaderno = await A.evalua(`document.querySelector("#paginas .pagina p").textContent`);
    ok(pag && pag.plasmolisis && pag.recuperada && pag.partes.includes("Núcleo") && /^data:image\/jpeg/.test(pag.dibujo), "la página del cuaderno guarda el dibujo, las partes y la plasmólisis");
    ok(pag && enCuaderno.includes(enPantalla), `el mismo % en la pantalla y en el cuaderno («${enPantalla}»)`);
    await foto("09-cuaderno");
    await boton("#b-cerrar");
    // tres niveles: misma práctica, otro dibujo
    for (const nivel of ["ligera", "deluxe"]) {
      await A.evalua(`(() => { const s = document.getElementById("calidad"); s.value = "${nivel}"; s.dispatchEvent(new Event("change")); })()`);
      await hasta("(__sub.completo ? __sub.completo() : __sub.listo())", 8000, "el nivel " + nivel);
      await A.w(300);
      p = await pts(); await A.toque(p.nucleo.x, p.nucleo.y);
      e = await est(); ok(e.calidad === nivel && e.recuperada, `en ${nivel} sigue el mismo estado y se toca igual`);
      await foto(`10-${nivel}`);
    }
    // peor caso (lección 4): ligera con CPU ×6, repintando todo en cada cuadro, ≥ 30 cuadros por segundo
    await A.evalua(`(() => { const s = document.getElementById("calidad"); s.value = "ligera"; s.dispatchEvent(new Event("change")); })()`);
    await hasta("(__sub.completo ? __sub.completo() : __sub.listo())", 8000, "ligera");
    await A.evalua("__sub.peorCaso(true)");
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 6 });
    const fps = await A.evalua(`new Promise(r => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(f); else r(n / ((performance.now() - t0) / 1000)); }; requestAnimationFrame(f); })`);
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
    await A.evalua("__sub.peorCaso(false)");
    ok(fps >= 30, `ligera con CPU ×6, repintando todo: ${fps.toFixed(0)} cuadros por segundo`);
    const fuera = await A.evalua(`(async () => { const d = document.getElementById("alternativos"); d.open = true; await new Promise(r => setTimeout(r, 300));
      const W = document.documentElement.clientWidth; const f = [...d.querySelectorAll("button")].filter(b => { const r = b.getBoundingClientRect(); return r.left < -1 || r.right > W + 1; }).length; return f; })()`);
    ok(fuera === 0, "el panel de controles alternativos cabe a lo ancho");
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
