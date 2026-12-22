// Prueba completa del paramecio con toques reales (lección 1), a 360, 390 y 412 px, DPR 3, con captura de cada paso.
// Espera condiciones, no tiempos fijos (lección 2). Los puntos donde va el dedo los da la página (__sub.puntos) en px.
// El paramecio nada: la prueba lo sigue como el alumno, arrastrando las dos perillas del carro lo que diga
// __sub.estado().falta, y entre maniobra y maniobra de la mesa lo vuelve a alcanzar.
// Orden: en agua sola nadan a su rapidez real y no se les puede seguir → metilcelulosa (gotero y papel) → seguirlo con
// el carro (la laminilla se mueve en la mesa y la imagen al revés) → partes → latidos → levadura → destilada → sal.
//   desde la raíz del repo:
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-paramecio" "node plantilla/interactivos/sub-paramecio/pruebas/probar-paramecio.mjs <carpeta> 360,390,412"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "sub-paramecio");
const TODOS = [[360, 640], [390, 844], [412, 915]];
const ANCHOS = process.argv[3] ? TODOS.filter(([a]) => process.argv[3].split(",").map(Number).includes(a)) : TODOS;
let mal = 0;
const resumen = [];
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; return c; };

for (const [ancho, alto] of ANCHOS) {
  console.log(`== paramecio · ${ancho} px`);
  const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8062 });
  const est = async () => JSON.parse(await A.evalua("JSON.stringify(__sub.estado())"));
  const pts = async () => JSON.parse(await A.evalua("JSON.stringify(__sub.puntos())"));
  const hasta = async (cond, ms, que) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(cond)) return true; await A.w(200); } console.log("  (no llegó: " + que + ")"); return false; };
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
  const seguirHasta = async (cond, ms, que) => {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      if (await A.evalua(cond)) return true;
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
  const gotas = (ms, antes) => llevar({ de: "bulbo", medio: "platina", destino: "orilla", quieto: ms, antes });
  const ponerPapel = (antes) => llevar({ de: "papel", medio: "papelPlatina", destino: "papelOrilla", antes });
  const quitarPapel = () => llevar({ de: "papel", destino: "papelFuera" });
  const alFrasco = (tipo) => llevar({ de: "bulbo", destino: "frasco_" + tipo });
  // hasta que se cumpla «cond»: gotas del frasco que toca, papel nuevo si se empapa, y entre tanto no perder al paramecio
  // «ya»: el agua junto al paramecio ya es la que se quería; entonces no se toca la mesa: solo se le sigue y se cuentan los latidos
  const practicar = async (tipo, cond, ms, fotos = {}, ya = null, seguir = true) => {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      if (await A.evalua(cond)) return true;
      if (ya && await A.evalua(ya)) { await seguirHasta(cond, 70000, "dos latidos seguidos"); continue; }
      let e = await est();
      if (e.gotero.tipo !== tipo) await alFrasco(tipo);
      if (e.papel.mojado >= 1) await quitarPapel();
      if (e.charco < 4) { await gotas(3400, fotos.gotas); fotos.gotas = null; }
      e = await est();
      if (!e.papel.puesto) { await ponerPapel(fotos.papel); fotos.papel = null; }
      await (seguir ? seguirHasta : hasta)(`${cond} || __sub.estado().charco < 1 || __sub.estado().papel.mojado >= 1`, 30000, "charco o papel");
    }
    return A.evalua(cond);
  };
  try {
    const t0 = Date.now();
    await A.abrir("sub-paramecio/index.html?calidad=alta", { ancho, alto, dpr: 3, listo: "!!window.__sub && __sub.completo()" });
    const carga = Date.now() - t0;
    await foto("01-inicio");
    let p = await pts(), e = await est();
    console.log(`  semilla ${e.semilla}`);
    const cabe = await A.evalua(`(() => { const W = innerWidth, H = innerHeight; return [...document.querySelectorAll("#ocular, #escena, #perilla, #carro-x, #carro-y, #pista, #b-cuaderno, #calidad")].every((x) => { const r = x.getBoundingClientRect(); return r.left >= -1 && r.right <= W + 1 && r.top >= -1 && r.bottom <= H + 1 && r.width > 20; }); })()`);
    ok(cabe, "ocular, mesa, micrométrico, perillas del carro y pista caben en la pantalla");
    const encima = await A.evalua(`(() => { const r = (q) => document.querySelector(q).getBoundingClientRect(); const b = r(".barra"), c = r(".ocular-caja"), h = document.querySelector(".barra h1"), o = r("#ocular");
      const choca = (q) => { const x = r(q); return x.right > o.left - 1 && x.left < o.right + 1; };
      return [r("#porciento").top < b.bottom - 0.5 ? "la lectura se monta en la barra" : "", r("#carro-y").top < b.bottom - 0.5 ? "la perilla del carro se monta en la barra" : "", r("#carro-x").bottom > c.bottom + 0.5 ? "la perilla del carro se sale" : "",
        choca("#carro-x") || choca("#carro-y") || choca("#perilla") ? "una perilla se encima en el ocular" : "", h.scrollWidth > h.clientWidth + 1 ? "el título se corta" : "", o.width < 150 ? "el ocular quedó chico (" + Math.round(o.width) + " px)" : ""].filter(Boolean).join("; "); })()`);
    ok(!encima, `nada se encima ni se corta junto al ocular${encima ? " (" + encima + ")" : ""}`);
    const chicos = await A.evalua(`[...document.querySelectorAll("button, select, summary, .perilla")].filter((b) => b.offsetParent && (b.getBoundingClientRect().height < 43.5 || b.getBoundingClientRect().width < 43.5)).map((b) => b.id || b.textContent.trim().slice(0, 20)).join(", ")`);
    ok(!chicos, `todos los botones y perillas miden 44 px o más${chicos ? " (chicos: " + chicos + ")" : ""}`);
    const contraste = JSON.parse(await A.evalua(`(() => {
      const num = (c) => (c.match(/[\\d.]+/g) || []).map(Number);
      const L = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const razon = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      const fondo = (el) => { for (; el; el = el.parentElement) { const m = num(getComputedStyle(el).backgroundColor); if (m.length && (m.length < 4 || m[3] > 0.99)) return m.slice(0, 3); } return [255, 255, 255]; };
      const out = ["#pista", "#lectura", ".carro .rotulo", ".al-lado:not(.carro) .rotulo", "#porciento span", "#pct", ".barra h1", ".barra h1 small", "#b-cuaderno", "#calidad", ".alternativos summary"].map((q) => { const el = document.querySelector(q); return [q, +razon(num(getComputedStyle(el).color).slice(0, 3), fondo(el)).toFixed(1)]; });
      for (const id of ["perilla", "carro-x", "carro-y"]) { const pe = document.getElementById(id), g = getComputedStyle(pe).backgroundImage.match(/rgba?\\([^)]*\\)/); out.push(["#" + id + " (rueda)", +razon(num(g[0]).slice(0, 3), fondo(pe.parentElement)).toFixed(1)]); }
      return JSON.stringify(out);
    })()`));
    const bajos = contraste.filter(([, c]) => c < 4.5);
    ok(!bajos.length, `contraste de 4.5:1 o más en los textos y en las tres ruedas (el menor: ${Math.min(...contraste.map(([, c]) => c))}:1${bajos.length ? "; bajos: " + bajos.map((b) => b.join(" ")).join(", ") : ""})`);
    // en agua sola nadan a su rapidez real (unos 949 µm/s): no se les puede seguir y la pista manda a frenarlos
    const libre = await rapidez();
    ok(libre > 500 && !e.frenados && /Frénalos/.test(await A.evalua(`document.getElementById("pista").textContent`)), `en agua sola nadan a su rapidez real (${Math.round(libre)} µm/s) y la pista pide frenarlos con metilcelulosa`);
    ok(e.piel.capas === e.piel.de && e.gotero.tipo === "metil", `llegaron todas las capas (${e.piel.capas} de ${e.piel.de}) y el gotero empieza en la metilcelulosa`);
    const frenado = await practicar("metil", "__sub.estado().frenados", 200000, {
      gotas: async () => { const s = await est(); ok(s.acerca === 1 && s.gotero.apretando, "con el gotero sobre la platina la vista se acerca sola y el dedo quieto aprieta el bulbo"); await foto("02-metil-gotas-de-cerca"); },
      papel: async () => { await foto("03-metil-papel-de-cerca"); },
    }, null, false);
    const lenta = await rapidez();
    ok(frenado && lenta < libre / 5, `con metilcelulosa nadan claramente más despacio (${Math.round(lenta)} contra ${Math.round(libre)} µm/s)`);
    ok(await seguirHasta("__sub.estado().visto && __sub.estado().tVisto > 1", 60000, "encontrar uno ya frenado"), "ya frenado, con el carro se encuentra un paramecio");
    // el carro: la laminilla se mueve en la mesa y la imagen del ocular va al revés, en los dos ejes
    await alcanzar(); p = await pts(); e = await est();
    let m0 = p.macro, l0 = e.laminilla.mm;
    await girar("carroX", 30, 0, p);
    p = await pts(); e = await est();
    ok(p.macro && p.macro.x < m0.x - 15 && e.laminilla.mm[0] > l0[0] + 0.05, `perilla a la derecha: la laminilla va a la derecha en la mesa (${(e.laminilla.mm[0] - l0[0]).toFixed(2)} mm) y la imagen a la izquierda (${p.macro ? Math.round(p.macro.x - m0.x) : "?"} px)`);
    ok(await hasta("__sub.estado().acerca > 0.9", 4000, "la mesa de cerca"), "al girar el carro la mesa se acerca a la laminilla");
    await foto("04-carro-de-cerca");
    await alcanzar(); p = await pts(); e = await est(); m0 = p.macro; l0 = e.laminilla.mm;
    await girar("carroY", 0, -30, p);
    p = await pts(); e = await est();
    ok(p.macro && p.macro.y > m0.y + 15 && e.laminilla.mm[1] > l0[1] + 0.05, `perilla hacia arriba: la laminilla se aleja en la mesa (${(e.laminilla.mm[1] - l0[1]).toFixed(2)} mm) y la imagen baja (${p.macro ? Math.round(p.macro.y - m0.y) : "?"} px)`);
    await A.evalua(`(() => { const m = document.getElementById("escena"), y0 = m.getBoundingClientRect().top; window.__salto = 0; window.__vigia = setInterval(() => { window.__salto = Math.max(window.__salto, Math.abs(m.getBoundingClientRect().top - y0)); }, 40); return true; })()`);
    ok(await seguirHasta("__sub.estado().seguido", 40000, "seguirlo 8 s"), "con las dos perillas del carro se le sigue 8 segundos sin perderlo");
    await foto("05-seguido");
    // tocar sus partes (se mueve: el punto se pide y se toca enseguida)
    for (const parte of ["vacuola", "macro", "surco"]) { await alcanzar(); p = await pts(); if (p[parte]) { await A.toque(p[parte].x, p[parte].y); await A.w(120); } }
    e = await est();
    ok(e.tocadas.includes("Vacuola contráctil") && e.tocadas.includes("Macronúcleo"), `tocar la vacuola contráctil y el macronúcleo dice su nombre (${e.tocadas.join(", ")})`);
    await foto("06-partes");
    p = await pts();
    await A.puntero("abajo", p.perilla.x, p.perilla.y); await mover(p.perilla, { x: p.perilla.x, y: p.perilla.y - 90 }); await A.puntero("arriba", p.perilla.x, p.perilla.y - 90);
    e = await est(); ok(e.foco < 0.25, `el micrométrico sube al plano de arriba y la imagen se desenfoca (foco ${e.foco.toFixed(2)})`);
    await A.w(150); await foto("07-fuera-de-foco");
    await A.puntero("abajo", p.perilla.x, p.perilla.y); await mover(p.perilla, { x: p.perilla.x, y: p.perilla.y + 90 }); await A.puntero("arriba", p.perilla.x, p.perilla.y + 90);
    e = await est(); ok(Math.abs(e.foco - 0.5) < 0.08, `y regresa al foco (foco ${e.foco.toFixed(2)})`);
    ok(await seguirHasta("__sub.estado().medida.charco != null", 60000, "dos latidos en agua de charco"), "sin perderlo dos latidos, se cuentan los de la vacuola contráctil en agua de charco");
    e = await est(); const charco = e.medida.charco;
    const enPantalla = await A.evalua(`document.getElementById("pct").textContent`);
    ok(String(e.lpm) === enPantalla, `la lectura dice los latidos por minuto (${enPantalla})`);
    // perderlo: no regresa solo
    await girar("carroX", 70, 0); await girar("carroX", 70, 0); await girar("carroY", 0, 70);
    await hasta("!__sub.estado().visto", 4000, "perderlo");
    e = await est();
    ok(!e.visto && e.lpm == null && /No hay ningún paramecio/.test(await A.evalua(`document.getElementById("pista").textContent`)), "si se sale del campo no regresa solo: la lectura se borra y hay que buscarlo");
    await foto("08-perdido");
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
    await boton("#b-cuaderno"); await boton("#b-guardar");
    const pag = JSON.parse(await A.evalua(`localStorage.getItem("cv-cuaderno")`) || "[]").pop();
    const enCuaderno = await A.evalua(`document.querySelector("#paginas .pagina p").textContent`);
    ok(pag && pag.pieza === "sub-paramecio" && pag.comidas >= 3 && pag.partes.includes("Macronúcleo") && /^data:image\/jpeg/.test(pag.dibujo), "la página del cuaderno guarda el dibujo, las partes y lo que comió");
    ok(pag && enCuaderno.includes(`en agua de charco ${e.medida.charco}`) && enCuaderno.includes(`en agua con sal ${e.medida.sal}`), "los mismos latidos en la pantalla y en el cuaderno");
    await foto("13-cuaderno");
    await boton("#b-cerrar");
    for (const nivel of ["ligera", "deluxe"]) {
      await A.evalua(`(() => { const s = document.getElementById("calidad"); s.value = "${nivel}"; s.dispatchEvent(new Event("change")); })()`);
      await hasta("__sub.completo()", 8000, "el nivel " + nivel);
      await seguirHasta("__sub.estado().visto && Math.hypot(__sub.estado().falta.x, __sub.estado().falta.y) < 14", 20000, "alcanzarlo en " + nivel);
      await A.w(300);
      p = await pts(); const antes = (await est()).tocadas.length; if (p.surco) await A.toque(p.surco.x, p.surco.y);
      e = await est(); ok(e.calidad === nivel && e.medida.sal != null && e.tocadas.length >= antes, `en ${nivel} sigue el mismo estado y se toca igual`);
      await foto(`14-${nivel}`);
    }
    await A.evalua(`(() => { const s = document.getElementById("calidad"); s.value = "ligera"; s.dispatchEvent(new Event("change")); })()`);
    await hasta("__sub.completo()", 8000, "ligera");
    await A.evalua("__sub.peorCaso(true)");
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 6 });
    const fps = await A.evalua(`new Promise(r => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(f); else r(n / ((performance.now() - t0) / 1000)); }; requestAnimationFrame(f); })`);
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
    await A.evalua("__sub.peorCaso(false)");
    ok(fps >= 30, `ligera con CPU ×6, repintando todo: ${fps.toFixed(0)} cuadros por segundo`);
    const fuera = await A.evalua(`(async () => { const d = document.getElementById("alternativos"); d.open = true; await new Promise(r => setTimeout(r, 300));
      const W = document.documentElement.clientWidth; const f = [...d.querySelectorAll("button")].filter(b => { const r = b.getBoundingClientRect(); return r.left < -1 || r.right > W + 1; }).length; return f; })()`);
    ok(fuera === 0, "el panel de controles alternativos cabe a lo ancho");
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
