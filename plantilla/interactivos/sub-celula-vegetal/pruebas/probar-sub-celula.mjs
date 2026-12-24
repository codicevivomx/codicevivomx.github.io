// Prueba del sub-simulador «Célula vegetal» con toques reales (lección 1), a 360, 390 y 412 px, DPR 3. Espera
// condiciones, no tiempos fijos (lección 2). Hace la práctica completa: tocar partes, micrométrico, cargar el gotero,
// gotas en la orilla, papel filtro, plasmólisis, agua de la llave, recuperación y cuaderno; luego los tres niveles y el
// panel de «Controles alternativos».
//   desde la raíz del repo:
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-sub-celula" "node plantilla/interactivos/sub-celula-vegetal/pruebas/probar-sub-celula.mjs"
//   node probar-sub-celula.mjs [carpeta de capturas] [anchos, p. ej. 360,412]
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "sub-celula");
const TODOS = [[360, 640], [390, 844], [412, 915]];
const ANCHOS = process.argv[3] ? TODOS.filter(([a]) => process.argv[3].split(",").map(Number).includes(a)) : TODOS;
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; return c; };

for (const [ancho, alto] of ANCHOS) {
  console.log(`== ${ancho} px`);
  const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8062 });
  const est = async () => JSON.parse(await A.evalua("JSON.stringify(__sub.estado())"));
  const pts = async () => JSON.parse(await A.evalua("JSON.stringify(__sub.puntos())"));
  const hasta = async (cond, ms, que) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(cond)) return true; await A.w(250); } console.log("  (no llegó: " + que + ")"); return false; };
  // arrastre con el dedo: abajo, movimientos de 16 ms, quieto «quieto» ms sin soltar, arriba
  const llevar = async (x, y, x1, y1, quieto = 120) => {
    await A.puntero("abajo", x, y);
    for (let k = 1; k <= 14; k++) { await A.puntero("mover", x + (x1 - x) * k / 14, y + (y1 - y) * k / 14); await A.w(16); }
    await A.w(quieto); await A.puntero("arriba", x1, y1); await A.w(300);
  };
  const cargar = async (frasco) => { const p = await pts(); const f = p[frasco]; await llevar(p.bulbo.x, p.bulbo.y, f.x + p.alBulbo.dx, f.y + 10 + p.alBulbo.dy); };
  const gotas = async (ms) => { const p = await pts(); await llevar(p.bulbo.x, p.bulbo.y, p.orillaIzq.x + p.alBulbo.dx, p.orillaIzq.y - 8 + p.alBulbo.dy, ms); };
  const ponerPapel = async () => { const p = await pts(); await llevar(p.papel.x, p.papel.y, p.orillaDer.x + p.alPapel.dx, p.orillaDer.y + p.alPapel.dy); };
  const quitarPapel = async () => { const p = await pts(); await llevar(p.papel.x, p.papel.y, p.papel.x - 20, p.papel.y + 60); };
  // hasta que la célula del centro cumpla «cond»: gotas, papel nuevo si se empapa, recargar si se vacía
  const practicar = async (frasco, cond, ms) => {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      const e = await est();
      if (await A.evalua(cond)) return true;
      if (e.gotero.cargadas < 2 || e.gotero.tipo !== (frasco === "frascoSal" ? "sal" : "llave")) await cargar(frasco);
      if (e.papel.mojado >= 1) { await quitarPapel(); await A.w(200); }
      if (e.charco < 4) await gotas(3600);
      if (!(await est()).papel.puesto) await ponerPapel();
      await hasta(`${cond} || __sub.estado().charco < 1 || __sub.estado().papel.mojado >= 1`, 25000, "charco o papel");
    }
    return A.evalua(cond);
  };
  try {
    await A.abrir("sub-celula-vegetal/archivo/index.html?calidad=alta", { ancho, alto, dpr: 3, listo: "!!window.__sub && __sub.listo()" });
    let p = await pts();
    await A.toque(p.nucleo.x, p.nucleo.y);
    await A.toque(p.vacuola.x, p.vacuola.y);
    let e = await est();
    ok(e.tocadas.includes("Núcleo") && e.tocadas.includes("Vacuola"), `tocar núcleo y vacuola dice su nombre (${e.tocadas.join(", ")})`);
    await A.foto(`${ancho}-1-inicio.png`);
    await llevar(p.perilla.x, p.perilla.y, p.perilla.x, p.perilla.y - 90);
    e = await est(); ok(e.foco < 0.25, `el micrométrico sube al plano de arriba (foco ${e.foco.toFixed(2)})`);
    await A.foto(`${ancho}-2-plano-arriba.png`);
    await llevar(p.perilla.x, p.perilla.y, p.perilla.x, p.perilla.y + 78);
    e = await est(); ok(Math.abs(e.foco - 0.5) < 0.08, `y regresa al núcleo (foco ${e.foco.toFixed(2)})`);
    // gotas sin papel: no corre
    await cargar("frascoSal");
    e = await est(); ok(e.gotero.tipo === "sal" && e.gotero.cargadas === 10, "el gotero se carga al soltarlo en el frasco");
    await gotas(2600);
    e = await est(); ok(e.gotas >= 3 && e.charco > 0, `quieto en la orilla, caen gotas (${e.gotas})`);
    await A.w(1500);
    const pista = await A.evalua(`document.getElementById("pista").textContent`);
    e = await est(); ok(/no pasa/.test(pista) && e.cFuera < 0.2, "sin papel el agua no pasa y lo dice");
    await ponerPapel();
    await hasta("__sub.estado().papel.mojado > 0.02", 5000, "papel mojándose");
    e = await est(); ok(e.papel.puesto && e.papel.mojado > 0, "el papel en la orilla derecha jala el agua");
    const plas = await practicar("frascoSal", "__sub.estado().despegada", 150000);
    ok(plas, "plasmólisis en la célula del centro");
    e = await est(); ok(e.V < 0.9, `el protoplasto se encogió (${Math.round(e.V * 100)} %)`);
    await A.foto(`${ancho}-3-plasmolisis.png`);
    const rec = await practicar("frascoLlave", "__sub.estado().recuperada", 180000);
    ok(rec, "con agua de la llave la vacuola vuelve a la pared");
    await A.foto(`${ancho}-4-recuperada.png`);
    // cuaderno, con toques en los botones
    const boton = async (sel) => { const r = JSON.parse(await A.evalua(`JSON.stringify(document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect())`)); await A.toque(r.x + r.width / 2, r.y + r.height / 2); };
    await boton("#b-cuaderno"); await boton("#b-guardar");
    const pag = JSON.parse(await A.evalua(`localStorage.getItem("cv-cuaderno")`) || "[]").pop();
    ok(pag && pag.plasmolisis && pag.recuperada && pag.partes.includes("Núcleo") && /^data:image\/jpeg/.test(pag.dibujo), "la página del cuaderno guarda el dibujo, las partes y la plasmólisis");
    await A.foto(`${ancho}-5-cuaderno.png`);
    await boton("#b-cerrar");
    // tres niveles: misma práctica, otro dibujo
    for (const nivel of ["ligera", "deluxe"]) {
      await A.evalua(`(() => { const s = document.getElementById("calidad"); s.value = "${nivel}"; s.dispatchEvent(new Event("change")); })()`);
      await A.w(400);
      p = await pts(); await A.toque(p.nucleo.x, p.nucleo.y);
      e = await est(); ok(e.calidad === nivel && e.recuperada, `en ${nivel} sigue el mismo estado y se toca igual`);
      await A.foto(`${ancho}-6-${nivel}.png`);
    }
    // peor caso (lección 4): ligera con CPU ×6, ≥ 30 cuadros por segundo, repintando todo en cada cuadro y la capa de
    // células 12 veces por segundo (lo que pasa mientras las células se encogen)
    await A.evalua(`(() => { const s = document.getElementById("calidad"); s.value = "ligera"; s.dispatchEvent(new Event("change")); })()`);
    // SIN_MEDIR=1: durante la construcción relámpago no se miden cuadros por segundo ni procesador frenado (queda en docs/medidas-pendientes.md)
    let fps = NaN;
    if (process.env.SIN_MEDIR === "1") console.log("  --  rendimiento sin medir (SIN_MEDIR=1)");
    else {
      await A.evalua("__sub.peorCaso(true)");
      await A.cdp("Emulation.setCPUThrottlingRate", { rate: 6 });
      fps = await A.evalua(`new Promise(r => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(f); else r(n / ((performance.now() - t0) / 1000)); }; requestAnimationFrame(f); })`);
      await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
      await A.evalua("__sub.peorCaso(false)");
      ok(fps >= 30, `ligera con CPU ×6: ${fps.toFixed(0)} cuadros por segundo`);
    }
    // controles alternativos: caben en la pantalla
    const fuera = await A.evalua(`(async () => { const d = document.getElementById("alternativos"); d.open = true; await new Promise(r => setTimeout(r, 300));
      const W = document.documentElement.clientWidth; const f = [...d.querySelectorAll("button")].filter(b => { const r = b.getBoundingClientRect(); return r.left < -1 || r.right > W + 1; }).length; d.open = false; return f; })()`);
    ok(fuera === 0, "el panel de controles alternativos cabe a lo ancho");
    const errs = await A.evalua("JSON.stringify(window.__errores || [])");
    ok(errs === "[]", `sin errores (${errs})`);
    if (A.consola.length) console.log("  consola:", A.consola.slice(0, 5).join(" | "));
  } catch (err) { ok(false, "la prueba tronó: " + err.message); }
  finally { A.cerrar(); await A.w(600); }
}
console.log(mal ? `\n${mal} MAL` : "\ntodo bien");
process.exit(mal ? 1 : 0);
