// Prueba corta del estereoscopio con sus motores (Maitl, Ollin, Tlamatini, Amatl y Caquiztli), con toques reales: el misterio, la guía
// completa con el dedo en las piezas 3D, las dos predicciones, los descubrimientos y los topes.
//   desde la raíz del repo:
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "estereo-motores" "node plantilla/interactivos/estereoscopio/pruebas/probar-motores.mjs <carpeta> 433"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "estereo-motores");
const ANCHOS = [[360, 640], [433, 961]].filter(([a]) => !process.argv[3] || process.argv[3].split(",").map(Number).includes(a));
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; return c; };

for (const [ancho, alto] of ANCHOS) {
  console.log(`== estereoscopio, motores · ${ancho} px`);
  const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8062, gpu: true });
  const j = async (x) => JSON.parse(await A.evalua(`JSON.stringify(${x})`));
  const hasta = async (cond, ms, que) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await A.evalua(cond)) return true; } catch { /* la página cambia */ } await A.w(120); } console.log("  (no llegó: " + que + ")"); return false; };
  let n = 0; const foto = (q) => A.foto(`${ancho}-${String(++n).padStart(2, "0")}-${q}.png`);
  const boton = async (sel, texto = "") => {
    const r = await j(`(() => { const b = [...document.querySelectorAll(${JSON.stringify(sel)})].find((x) => x.getClientRects().length && (!${JSON.stringify(texto)} || x.textContent.trim() === ${JSON.stringify(texto)})); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, cabe: r.left >= -0.5 && r.right <= innerWidth + 0.5 && r.top >= -0.5 && r.bottom <= innerHeight + 0.5, libre: b.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)) }; })()`);
    if (!r) return ok(false, `no encontré ${sel} «${texto}»`);
    if (!r.cabe || !r.libre) ok(false, `«${texto || sel}» se sale o está tapado`);
    await A.toque(r.x, r.y); await A.w(350); return true;
  };
  const quieta = () => hasta("!__estereo.viajando()", 3000, "la cámara quieta");
  const punto = async (c) => { await quieta(); return j(`__estereo.pantallaControl(${JSON.stringify(c)})`); };
  const tocar = async (c) => { const p = await punto(c); await A.toque(p.x, p.y); await A.w(700); };
  // arrastra una pieza en pasos chicos hasta que se cumpla la condición; «dir» dice hacia dónde
  const arrastra = async (c, dx, dy, cond, pasos = 40) => {
    const p = await punto(c); let x = p.x, y = p.y; await A.puntero("abajo", x, y);
    for (let k = 0; k < pasos; k++) { x += dx; y += dy; await A.puntero("mover", x, y); await A.w(24); if (cond && await A.evalua(cond)) break; }
    await A.puntero("arriba", x, y); await A.w(300);
  };
  const lleva = async (c, eje, cond, signo) => { for (let i = 0; i < 12 && !(await A.evalua(cond)); i++) { const s = await A.evalua(signo); await arrastra(c, eje === "x" ? 4 * s : 0, eje === "y" ? 4 * s : 0, cond, 25); } return A.evalua(cond); };
  try {
    await A.abrir("interactivos/estereoscopio/index.html", { ancho, alto, dpr: 2, listo: "!!window.__estereo" });
    await boton("#empezar"); await hasta("__estereo.listo()", 20000, "el modelo"); await A.w(500);
    for (let k = 0; k < 4 && !(await A.evalua(`!!document.querySelector("dialog#misterio[open]")`)); k++) { const b = await j(`(() => { const b = [...document.querySelectorAll(".kit-bienvenida button")].filter((x) => x.getClientRects().length).pop(); return b ? b.textContent.trim() : null; })()`); if (b) await boton(".kit-bienvenida button", b); else await A.w(400); }
    ok(await A.evalua(`!!document.querySelector("dialog#misterio[open]")`), "sale su misterio"); await foto("misterio");
    ok((await j(`[...__estereo.tlamatini().sinEntender, ...__estereo.tlamatini().faltan, ...__estereo.cuaderno().faltan]`)).length === 0, "Tlamatini y Amatl entienden todos sus datos");
    await boton("#misterio button", "Investigar");
    const vistos = [], textos = []; let antes = "", iguales = 0;
    for (let v = 0; v < 60; v++) {
      const g = await j(`(() => { const G = document.getElementById("pasos").hidden ? null : __estereo.paso(); return G; })()`);
      if (!g) break;
      if (g.id === antes) { if (++iguales > 6) { ok(false, `se atoró en el paso «${g.id}»`); await foto("atorado"); break; } } else { iguales = 0; antes = g.id; vistos.push(g.id); await A.w(500); await foto(g.id); 
        // que se lea: la letra de cada botón de la tarjeta contra su fondo (si es transparente, el blanco de la tarjeta)
        const flojos = await j(`(() => { const lin = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }, num = (c) => (c.match(/[\\d.]+/g) || []).map(Number), L = (c) => .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]);
          return [...document.querySelectorAll("#pasos button")].filter((b) => b.getClientRects().length && b.textContent.trim()).map((b) => { const e = getComputedStyle(b), t = num(e.color), q = num(e.backgroundColor), k = q[3] ?? 1, f = [0, 1, 2].map((i) => q[i] * k + 255 * (1 - k)), x = L(t), y = L(f); return { n: b.textContent.trim(), c: (Math.max(x, y) + .05) / (Math.min(x, y) + .05) }; }).filter((b) => b.c < 4.5).map((b) => b.n + " " + b.c.toFixed(1)); })()`);
        if (flojos.length) ok(false, "«" + g.id + "»: botones que no se leen: " + flojos.join(", ")); }
      if (g.id.startsWith("compara_") || g.id.startsWith("predice_") || g.tlamatini) {
        const t = await A.evalua(`document.getElementById("paso-texto").textContent`); if (!textos.includes(t)) textos.push(t);
        const m = await j(`(() => { const c = document.getElementById("pasos").getBoundingClientRect(), o = document.getElementById("campo").getBoundingClientRect(), bs = [...document.querySelectorAll("#pasos .paso-acciones button")].filter((b) => b.getClientRects().length).map((b) => b.getBoundingClientRect()); return { bs: bs.length, chico: bs.some((r) => r.height < 43.5), tapa: __estereo.E.modo === "ocular" && c.top < o.bottom - 24 }; })()`);
        ok(m.bs > 0 && !m.chico && !m.tapa, `la tarjeta «${g.id}» se puede contestar y no tapa el campo ${JSON.stringify(m)}`);
        ok(await A.evalua(`document.getElementById("ocular-pista").getClientRects().length === 0`), `el texto de «${g.id}» sale una sola vez`);
        const seguir = await A.evalua(`[...document.querySelectorAll("#pasos .paso-acciones button")].some((b) => b.textContent.trim() === "Seguir")`);
        if (seguir && await A.evalua(`[...document.querySelectorAll("#pasos .paso-acciones button")].some((b) => b.textContent.trim() === "Guardar en mi cuaderno")`)) await boton("#pasos .paso-acciones button", "Guardar en mi cuaderno");
        await boton("#pasos .paso-acciones button", seguir ? "Seguir" : "");
      } else if (g.id === "tubos") { if (await A.evalua(`__estereo.E.modo !== "ocular"`)) { await tocar("tubos"); await A.w(800); } else ok(await lleva("tubos", "x", "__estereo.estado().un_circulo", "Math.sign(__estereo.E.ojo_alumno - __estereo.E.ipd)"), "con el dedo en un tubo se hace un solo círculo"); }
      else if (g.id === "enfoca" || g.id === "afina") { await lleva("enfoque", "y", "__estereo.estado().enfocado_der", "Math.sign(__estereo.estado().foco_mm - 1.2)"); if (g.id === "afina") await lleva("dioptrias", "x", "__estereo.estado().dioptria_bien", "-Math.sign(__estereo.E.dioptria)"); }
      else if (g.id === "dioptria") ok(await lleva("dioptrias", "x", "__estereo.estado().dioptria_bien", "-Math.sign(__estereo.E.dioptria)"), "el anillo de dioptrías se gira con el dedo");
      else if (g.id === "aumento4") { await arrastra("selector", 5, 0, null, 10); ok(await A.evalua(`__estereo.E.aumento === 4`) && await hasta(`__estereo.CT.valor("selector") === 1`, 1500, "la muesca"), "la torreta sigue al dedo y encaja sola en 4×"); }
      else if (g.id === "regresa") await arrastra("selector", -5, 0, null, 10);
      else if (g.id === "limpia") { await boton("#pasos .paso-acciones button", "Papel para lentes"); await boton("#pasos .paso-acciones button", "Ponerle la funda"); }
      else if (g.control === "placa" && await A.evalua(`__estereo.E.modo === "ocular"`)) await boton("#o-placa");
      else if (g.control) await tocar(g.control);
      await A.w(250);
    }
    console.log("  pasos:", vistos.join(" → "));
    ok(vistos.includes("limpia") && await A.evalua("__estereo.E.funda"), "la guía se completa con el dedo, de principio a fin");
    ok(textos.filter((t) => /Predijiste/.test(t)).length === 2, "compara las dos predicciones con lo que pasó"); textos.forEach((t) => console.log("   ·", t.slice(0, 200)));
    ok(await A.evalua(`__estereo.sesion().errores?.silueta ?? 0`) === 0, "prender solo la luz de abajo, cuando la guía lo pide, no cuenta como error");
    await A.w(600);
    const ps = await A.evalua(`__estereo.cuaderno().paginas().then((p) => JSON.stringify(p.map((x) => [x.tipo, x.hallazgo || "", !!x.imagen])))`).then(JSON.parse);
    ok(ps.filter((p) => p[1]).length === 3 && ps.filter((p) => p[1]).every((p) => p[2]), `los tres descubrimientos quedaron con su foto ${JSON.stringify(ps)}`);
    ok(ps.filter((p) => p[0] === "foto").length === 2, "las dos predicciones se guardaron al pedirlo");
    // Maitl: el tope se siente y nada pasa de él
    await A.evalua("__estereo.abrirGuia(false), true"); await arrastra("tubos", 10, 0, null, 30);
    const p = await punto("tubos"); await A.puntero("abajo", p.x, p.y); let cede = 0; for (const s of [1, -1]) for (let k = 1; k <= 30; k++) { await A.puntero("mover", p.x + s * 8 * k, p.y); await A.w(20); cede = Math.max(cede, Math.abs(await A.evalua(`__estereo.CT.estado("tubos").cede`))); } await A.puntero("arriba", p.x, p.y); await A.w(500);
    ok(cede > 0.2 && Math.abs(await A.evalua(`__estereo.CT.estado("tubos").cede`)) < 0.05, `en su tope los tubos ceden y regresan (${cede.toFixed(2)})`);
    ok((await j("__estereo.CT.revisar()")).length === 0 && await A.evalua("__estereo.E.ipd >= 55 && __estereo.E.ipd <= 75"), "los controles quedan dentro de sus topes");
    // pellizco: un dedo cae sobre una pieza y el otro 70 ms después. Acerca la cámara; ni toca la pieza ni cambia de vista
    for (const c of ["enfoque", "selector", "tubos"]) {
      await A.evalua(`(() => { __estereo.irA("completa"); return true; })()`); await A.w(300); const q = await punto(c), lee = () => j(`({ E: __estereo.E, vista: __estereo.vista() })`).then(JSON.stringify);
      const a0 = await lee(), d0 = await A.evalua("__estereo.camaraKit().distancia()"), s = q.x > ancho / 2 ? -1 : 1, pts = (d) => [{ x: q.x, y: q.y, id: 0 }, { x: q.x + s * d, y: q.y + 24, id: 1 }];
      await A.cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pts(0).slice(0, 1) }); await A.w(70);
      await A.cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pts(60) });
      for (let k = 1; k <= 8; k++) { await A.cdp("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: pts(60 + 10 * k) }); await A.w(30); }
      await A.cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await A.w(900);
      const d1 = await A.evalua("__estereo.camaraKit().distancia()"), a1 = await lee();
      ok(a1 === a0 && d1 < d0 * 0.92, `pellizco sobre «${c}»: acerca (${(d1 / d0).toFixed(2)}) y no mueve nada${a1 === a0 ? "" : " · " + a0 + " → " + a1}`); await foto("pellizco-" + c);
    }
    const v = await j(`(() => { const s = __estereo.estado(), o = __estereo.OL.ver("estereo"); return { t: s.aumento_total, c: s.campo_mm, o: [o.aumento_total, o.campo_mm] }; })()`);
    ok(v.t === v.o[0] && v.c === v.o[1], `el aumento y el campo que usa la página los da Ollin (${v.t}×, ${v.c} mm)`);
    const errs = await A.evalua("JSON.stringify(window.__avisosError || [])"); ok(errs === "[]", `sin avisos de error (${errs})`);
    if (A.consola.length) console.log("  consola:", A.consola.slice(0, 6).join(" | "));
  } catch (err) { ok(false, "la prueba tronó: " + err.message); await foto("error").catch(() => {}); }
  finally { await A.cerrar(); }
}
console.log(mal ? `\n${mal} MAL` : "\ntodo bien");
process.exit(mal ? 1 : 0);
