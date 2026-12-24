// El revólver se gira con el dedo mirando por el ocular, en celular, con la guía abierta (falla que encontró B el 23 dic:
// docs/carriles/B.md, pedido (d)). Toque real (eventos táctiles de Chrome), en 360, 390 y 412 px, con la guía corta de la
// unidad y con la completa. Falla si lo que hay bajo el dedo no es el lienzo, o si E.rev no cambia al arrastrar.
//   node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-revolver-ocular" "node plantilla/modelos/microscopio/fuentes/probar-revolver-ocular.mjs"
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { mkdirSync } from "node:fs";

const AQUI = dirname(fileURLToPath(import.meta.url)), RAIZ = join(AQUI, "..", "..", "..", "interactivos");
const SALIDA = process.argv[2] || join(tmpdir(), "carril-A", "revolver-ocular"); mkdirSync(SALIDA, { recursive: true });
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8062 });
let mal = 0;
const ok = (c, t) => { console.log(`  ${c ? "ok " : "MAL"} ${t}`); if (!c) mal++; };
const j = async (e) => JSON.parse(await A.evalua(e));
const LISTO = "!!window.__tlahcuilo && !!__tlahcuilo.nivel && !!window.__demo";
// dónde queda el revólver en pantalla, qué hay bajo ese punto y dónde está la tarjeta del paso
const DONDE = `(() => { const p = __demo.pantallaControl("revolver"), lz = document.querySelector("#lienzo-o canvas"), e = p && document.elementFromPoint(p.x, p.y);
  const r = lz.getBoundingClientRect(), t = document.getElementById("ocular-pista").getBoundingClientRect();
  return JSON.stringify({ p: p && { x: Math.round(p.x), y: Math.round(p.y) }, bajo: !e ? null : e === lz ? "lienzo" : (e.id || e.className || e.tagName),
    lienzo: [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)], tarjeta: [Math.round(t.left), Math.round(t.top), Math.round(t.right), Math.round(t.bottom)] }); })()`;
const CASOS = [["guía corta de la unidad", "&incognita=1&muestra=charco&guia=enfocar"], ["guía completa", ""]];
// la página decide el encuadre al DIBUJAR: si un cuadro se traba más que la espera, «no viaja» solo quiere decir que aún no
// empieza (23 dic: así falló una de 24, a 412 × 760, con la cámara todavía en los tornillos). Primero, tres cuadros dibujados.
let peorCuadro = 0;
const cuadros = async () => { const ms = await A.evalua("new Promise((r) => { const t0 = performance.now(); let n = 0; const f = () => (++n >= 3 ? r(performance.now() - t0) : requestAnimationFrame(f)); requestAnimationFrame(f); })"); peorCuadro = Math.max(peorCuadro, ms); };
const quieto = async () => { await cuadros(); for (let i = 0; i < 100 && (await A.evalua("__demo.viajando()")); i++) await A.w(50); await A.w(400); await cuadros(); };
try {
  // los tres anchos, a pantalla completa y con menos alto (dentro del marco de una unidad la página mide menos)
  // SOLO=412x760 deja un tamaño; VECES=6 lo repite (para buscar una falla que sale a veces)
  const TAM = [[360, 740], [360, 620], [390, 844], [390, 700], [412, 915], [412, 760]].filter(([a, b]) => !process.env.SOLO || process.env.SOLO === `${a}x${b}`);
  for (const [ancho, alto] of process.env.PARTE === "marco" ? [] : Array.from({ length: +(process.env.VECES || 1) }, () => TAM).flat()) {
    for (const [nombre, extra] of CASOS) {
      console.log(`== ${ancho} × ${alto} · ${nombre}`);
      await A.abrir(`microscopio-demo/index.html?captura=1${extra}`, { ancho, alto, dpr: 3, listo: LISTO }); await A.w(900);
      // como llega el alumno: enfocó a 4× con el tornillo chico mirando por el ocular (la cámara está en los tornillos)
      // y la guía pasa a «Objetivo 10×»: la cámara viaja al revólver
      await A.evalua(`(() => { const E = __demo.E; E.luz = true; E.intensidad = 0.5; E.diafragma = 0.5; E.rev = E.revVis = 0; E.platina = E.macroCrudo = 0.0002; E.micro = 0;
        __demo.abrirGuia(true); __demo.irPaso(__demo.pasos().indexOf("enfocar")); __demo.abrirOcular(true); return true; })()`);
      await A.w(1500); await quieto();
      ok(await A.evalua("__demo.guia()") === "micro", `mirando por el ocular la guía pide el tornillo chico (${await A.evalua("__demo.guia()")})`);
      for (const lado of [1, -1]) {
        await A.evalua(`(() => { const E = __demo.E; E.rev = E.revVis = 0; E.revVel = 0; E.platina = E.macroCrudo = 0; __demo.irPaso(__demo.pasos().indexOf("obj10")); __demo.cambio(); return true; })()`);
        await A.w(1200); await quieto();
        const d = await j(DONDE), r0 = await j("__demo.E.rev"), n0 = await j("__registro.length");
        const m = 24, dentro = !!d.p && d.p.x >= d.lienzo[0] + m && d.p.x <= d.lienzo[2] - m && d.p.y >= d.lienzo[1] + m && d.p.y <= d.lienzo[3] - m;
        const toma = d.p ? await A.evalua(`__demo.controlEn(${d.p.x}, ${d.p.y})`) : null;
        ok(await A.evalua("__demo.guia()") === "revolver" && dentro && d.bajo === "lienzo" && toma === "revolver",
          `la guía pide el revólver, queda a más de ${m} px de las orillas del lienzo y bajo el dedo está él: punto ${JSON.stringify(d.p)}, «${d.bajo}», control «${toma}», lienzo ${d.lienzo}, tarjeta ${d.tarjeta}`);
        if (d.p) await A.arrastrar(d.p.x, d.p.y, 100 * lado, 0, 25, 30);       // el mismo gesto de la suite de la unidad: 100 px
        await A.w(900);
        const r1 = await j("__demo.E.rev"), n1 = await j("__registro.length");
        ok(r1 !== r0 && n1 > n0, `arrastrar 100 px hacia la ${lado > 0 ? "derecha" : "izquierda"} gira el revólver (${r0} → ${r1}; gestos anotados: ${n1 - n0})`);
        await A.evalua(`(() => { __demo.irPaso(__demo.pasos().indexOf("enfocar")); __demo.cambio(); return true; })()`); await A.w(1000); await quieto();
      }
      await A.foto(`revolver-${ancho}x${alto}-${extra ? "corta" : "completa"}.png`);
    }
  }
  // ------------------------------------------------------------ como en la unidad: dentro de un marco, con la portada y
  // siguiendo la guía corta SOLO con el dedo (el gancho __demo solo se lee). Es el recorrido de probar-unidad.mjs (B).
  for (const [ancho, alto] of process.env.SOLO ? [] : [[360, 640], [390, 844], [412, 915]]) {
    console.log(`== ${ancho} × ${alto} · dentro de un marco, siguiendo la guía corta con el dedo`);
    await A.abrir("microscopio-demo/index.html", { ancho, alto, dpr: 3, listo: `!!document.getElementById("empezar")` });
    await A.evalua(`(() => { document.documentElement.style.cssText = "height:100%"; document.body.style.cssText = "margin:0;height:100%;overflow:hidden;display:flex;flex-direction:column";
      document.body.innerHTML = '<div style="flex:none;height:62px;background:#eee">barra de la unidad</div><iframe id="marco-pieza" style="flex:1;width:100%;border:0" src="index.html?incognita=1&muestra=charco&guia=enfocar&captura=frio"></iframe>'; return true; })()`);
    const F = `document.getElementById("marco-pieza")`, W = F + ".contentWindow";
    const jw = async (x) => JSON.parse(await A.evalua(`JSON.stringify((() => { const w = ${W}, D = w.__demo; return ${x}; })())`));
    const esperar = async (e, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(e).catch(() => false)) return true; await A.w(100); } return false; };
    const origen = async () => JSON.parse(await A.evalua(`JSON.stringify((() => { const r = ${F}.getBoundingClientRect(); return [r.left, r.top]; })())`));
    const tocarEn = async (sel, espera = 400) => { const o = await origen(), r = await jw(`(() => { const b = w.document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; })()`); await A.toque(o[0] + r[0], o[1] + r[1], espera); };
    ok(await esperar(`!!${F}.contentDocument.getElementById("empezar")?.getClientRects().length`, 40000), "el microscopio carga dentro del marco");
    const portada = await A.evalua(`${F}.contentDocument.getElementById("portada").innerText`);
    ok(!/cebolla/i.test(portada) && /observa la muestra/.test(portada), `con ?incognita=1 la portada no dice qué muestra es («…${portada.replace(/\s+/g, " ").slice(-60)}»)`);
    await A.w(400); await tocarEn("#empezar", 300);
    ok(await esperar(`!!(${W}.__demo && ${W}.__tlahcuilo && ${W}.__tlahcuilo.nivel && ${W}.__demo.guia())`, 60000), "al tocar «Empezar» arranca la guía corta");
    await A.w(1200);
    const quietoW = async () => { for (let i = 0; i < 100 && (await A.evalua(`${W}.__demo.viajando()`)); i++) await A.w(50); await A.w(300); };
    const punto = (c) => jw(`(() => { const p = D.pantallaControl(${JSON.stringify(c)}); if (!p) return null; for (let r = 0; r <= 48; r += 6) for (let k = 0; k < (r ? 12 : 1); k++) { const x = p.x + r * Math.cos(k * Math.PI / 6), y = p.y + r * Math.sin(k * Math.PI / 6); if (D.controlEn(x, y) === ${JSON.stringify(c)}) return { x: Math.round(x), y: Math.round(y) }; } return null; })()`);
    let giro = null, alEnfocar = null, conGrande = 0;
    for (let n = 0; n < 70 && !giro; n++) {
      await quietoW(); await A.w(450); await quietoW();     // la cámara llega y, si hizo falta, se recorre para dejar la pieza dentro del lienzo
      const s = await jw(`({ paso: D.paso(), c: D.guia(), modo: D.modo(), mm: D.estadoFoco().focoT * D.estadoFoco().tol * 1000, rev: D.E.rev, micro: D.E.micro * 1000 })`);
      let c = s.c; if (!c) { await A.w(400); continue; }
      if (c === "micro" && alEnfocar === null) alEnfocar = s.mm;            // la guía ya pide el tornillo chico: ¿a cuánto quedó del foco?
      if (c === "micro" && s.modo === "ocular" && (Math.abs(s.mm) > 0.2 || Math.abs(s.micro) >= 0.29)) conGrande++;
      if (c === "micro" && s.modo !== "ocular") { await tocarEn("#b-ocular"); continue; }
      if (c === "micro" && (Math.abs(s.mm) > 0.2 || Math.abs(s.micro) >= 0.29)) c = "macro";
      const o = await origen(), p = await punto(c);
      if (c === "revolver" && s.modo === "ocular") {       // el paso de la falla: por el ocular, la guía pide girar el revólver
        const d = await jw(`(() => { const p0 = D.pantallaControl("revolver"), lz = w.document.querySelector("#lienzo-o canvas").getBoundingClientRect(), t = w.document.getElementById("ocular-pista").getBoundingClientRect();
          const e = p0 && w.document.elementFromPoint(p0.x, p0.y); return { p0: p0 && [Math.round(p0.x), Math.round(p0.y)], bajo: e ? (e.tagName === "CANVAS" ? "lienzo" : e.id || e.className || e.tagName) : null, toma: p0 && D.controlEn(p0.x, p0.y),
            lienzo: [lz.left, lz.top, lz.right, lz.bottom].map(Math.round), tarjeta: [t.left, t.top, t.right, t.bottom].map(Math.round), registro: w.__registro.length }; })()`);
        ok(d.bajo === "lienzo" && d.toma === "revolver" && !!p, `el revólver está a la vista y el dedo lo toma: centro ${JSON.stringify(d.p0)}, bajo el dedo «${d.bajo}», control «${d.toma}», punto que responde ${JSON.stringify(p)}, lienzo ${d.lienzo}, tarjeta ${d.tarjeta}`);
        await A.foto(`marco-${ancho}-antes-de-girar.png`);
        if (p) await A.arrastrar(o[0] + p.x, o[1] + p.y, Math.min(100, ancho - 8 - (o[0] + p.x)), 0, 25, 30);
        await A.w(900);
        const r = await jw(`({ rev: D.E.rev, registro: w.__registro.length })`);
        giro = { antes: s.rev, despues: r.rev, gestos: r.registro - d.registro };
        continue;
      }
      if (!p) { await A.w(600); continue; }
      if (c === "interruptor") { await A.toque(o[0] + p.x, o[1] + p.y, 500); continue; }
      if (c === "revolver") { await A.arrastrar(o[0] + p.x, o[1] + p.y, Math.min(100, ancho - 8 - (o[0] + p.x)), 0, 25, 30); await A.w(400); continue; }
      const sube = s.mm < 0 ? 1 : -1, px = c === "macro" ? Math.max(4, Math.min(100, Math.abs(s.mm) / 0.03)) : Math.max(24, Math.min(70, Math.abs(s.mm) / 0.0016));
      await A.arrastrar(o[0] + p.x, o[1] + p.y, 0, -px * sube, 10, 20); await A.w(250);
    }
    ok(alEnfocar !== null && Math.abs(alEnfocar) <= 0.3 && conGrande === 0, `«Sube la platina» se cumple cuando el tornillo chico ya alcanza: al pedirlo faltaban ${alEnfocar?.toFixed(3)} mm (recorre 0.3) y no hizo falta volver al grande (${conGrande} veces)`);
    ok(!!giro, "siguiendo la guía con el dedo se llega al paso del revólver mirando por el ocular");
    ok(!!giro && giro.despues !== giro.antes && giro.gestos > 0, `y el revólver gira con el dedo (${JSON.stringify(giro)})`);
    await A.foto(`marco-${ancho}-despues.png`);
  }
  const errores = A.consola.filter((x) => /^(ERROR|HTTP)/.test(x) && !/favicon/.test(x));
  console.log(`  (los tres cuadros más lentos tardaron ${Math.round(peorCuadro)} ms)`);
  ok(!errores.length, "sin errores en la página" + (errores.length ? ": " + errores.slice(0, 3).join(" | ") : ""));
} finally {
  for (const l of A.consola.filter((x) => !/favicon/.test(x)).slice(0, 8)) console.log("consola:", l);
  A.cerrar();
}
console.log(mal ? `\nFALLARON ${mal}` : "\nTODO BIEN");
process.exit(mal ? 1 : 0);
