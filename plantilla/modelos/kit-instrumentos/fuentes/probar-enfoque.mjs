// El enfoque, con cada lente y con la platina en los dos extremos que acepta la guía (28 dic). Con turno, cerca de un minuto:
//   ANCHO=360|433|1920 · CALIDAD · MODO=mano|zurdo · FUENTE=1 · FOTOS=carpeta · PARTE=lentes|cambio|caminos (una por turno)
// cambio: al poner 10× o 40× llega un poco borrosa y se arregla con un giro corto. lentes: con 4×, 10× y 40× enfoca, se puede pasar y regresar, y no sale «Topó» viéndose nítida. caminos: si el chico no alcanza; el círculo; la laminilla no pasa por debajo.
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), ANCHO = +(process.env.ANCHO || 433), MODO = process.env.MODO || "mano", PARTE = process.env.PARTE || "", ALTO = { 360: 740, 433: 872, 1920: 1080 }[ANCHO] || 872, PC = ANCHO >= 900, FOTOS = resolve(process.env.FOTOS || join(AQUI, "capturas-enfoque")); mkdirSync(FOTOS, { recursive: true });
const A = await arrancar({ raiz: resolve(AQUI, "../../../interactivos"), salida: FOTOS, puerto: 8464, gpu: !process.env.SIN_GPU });
let mal = 0; const ok = (b, t, d = "") => { if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t}${d !== "" ? ` · ${JSON.stringify(d)}` : ""}`); return b; };
const J = (e) => A.evalua(`JSON.stringify(${e})`).then((s) => JSON.parse(s ?? "null")), foto = (n) => A.foto(`enfoque-${MODO}-${ANCHO}-${n}.png`), hasta = async (e, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${e})`)) return true; await A.w(60); } return false; };
let xC = 0, y0 = 0;      // en lo vacío de la izquierda: dentro del círculo, el dedo recorre la laminilla
const vacio = async () => { [xC, y0] = await J("(() => { const l = __demo.tres().renderer.domElement, P = []; for (let y = 90; y < innerHeight - 30; y += 18) for (let x = 10; x < innerWidth * 0.42; x += 12) if ([-70, 0, 70].every((d) => document.elementFromPoint(x, y + d) === l) && !__demo.controlEn(x, y) && !__demo.parteEn(x, y)) P.push([x, y]); return P[P.length >> 1] || [0, 0]; })()"); if (!y0) throw new Error("no queda lugar vacío a la izquierda"); };
const VE = "({ blur: __demo.blur(), mi: __demo.E.micro, pl: __demo.E.platina, co: __demo.corre(), id: __demo.ojos().toca().id, dice: document.querySelector('.om-frase').textContent, rot: [...document.querySelectorAll('.om-rotulo:not([data-fuera])')].map((r) => r.textContent).join('|') })";
const pon = async (rev, pl, mi, paso) => {
  if (await A.evalua("__demo.modo() === 'ocular'")) { await A.evalua("(__demo.cerrarOcular(), 1)"); await hasta("__demo.modo() === 'normal' && !__demo.viajando()"); }
  await A.evalua(`(() => { const D = __demo, E = D.E; E.luz = true; D.objetos().aLaPlatina(); E.laminilla = true; E.lam = 0; E.pinza = 0; E.rev = E.revVis = ${rev}; E.platina = ${pl}; E.micro = ${mi}; E.intensidad = 0.85; E.diafragma = 0.5; E.carroX = E.carroY = 0.0005; const P = D.ojos().P; P.guardada = ${rev > 0}; P.otra = false; D.cambio(); D.ojos().irAPaso(${paso}); D.abrirOcular(); return 1; })()`);
  await hasta("__demo.modo() === 'ocular' && !__demo.viajando()"); await A.w(700); await vacio();
};
const dedo = async (dy, eventos = 6) => { await A.arrastrar(xC, y0, 0, dy, eventos, 16); await A.w(110); return J(VE); };
/** como un pulgar: hacia donde se aclara, y más corto cada vez que se pasa */
const enfoca = async () => { let v = await J(VE), px = 0, largo = 60, s = Math.sign(v.pl + v.mi - v.co) || 1, n = 0; for (; n < 24 && v.blur > 0.25; n++) { const s2 = Math.sign(v.pl + v.mi - v.co); if (s2 !== s) { largo = Math.max(9, largo * 0.55); s = s2; } v = await dedo(s * largo); px += largo; } return { v, px: Math.round(px), n }; };
try {
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=${process.env.CALIDAD || "ligera"}${process.env.FUENTE ? "&fuente" : ""}${MODO === "zurdo" ? "&zurdo=1" : ""}`, { ancho: ANCHO, alto: ALTO, movil: !PC, dpr: PC ? 1 : 2, listo: "!!window.__demo?.ojos?.()?.P.activa" }); await hasta("__demo.ojos().D.lista", 15000); await A.w(400); console.log(`— ${MODO} · ${ANCHO}×${ALTO}`);
  await A.evalua("__demo.ojos().irAPaso(5)"); ok(!(await J("__demo.fino()")).length, "la regla de Maitl se cumple con las cuatro lentes", await J("__demo.fino()"));
  if (!PARTE || PARTE === "caminos") {
    // la laminilla, por tres caminos del dedo y de regreso a su caja: nunca por debajo de la platina
    await A.evalua(`(() => { const D = __demo, p = D.tres().partes, L = window.__lam = []; const v = p.micro_laminilla.position.clone(); const mira = () => { const y = D.E && p.micro_platina.position.y, q = p.micro_laminilla.getWorldPosition(v); if (D.E.lamEn !== 'platina' || D.cambiando()) L.push([q.x, q.y - y, q.z]); requestAnimationFrame(mira); }; mira(); return 1; })()`);
    for (const [k, ruta] of [[[0, 0]], [[-60, 40], [-120, 30]], [[-30, -140], [-130, -60]]].entries()) {
      await A.evalua("(() => { const D = __demo; if (D.objetos().M.sostiene()) D.objetos().soltar(false); D.E.platina = -0.019; D.E.luz = true; D.cambio(); D.ojos().irAPaso(2); return 1; })()"); await hasta("!__demo.viajando() && __demo.objetos().lugar('laminilla') === 'caja'", 5000); await A.w(700);
      const p = await J("__demo.pantallaDe([0.12, 0.022, 0.1692])"), m = await J("__demo.pantallaDe(__demo.metaLaminilla())"); await A.puntero("abajo", p.x, p.y); let c = [p.x, p.y]; for (const q of [...ruta.map((r) => [p.x + r[0], p.y + r[1]]), [m.x, m.y]]) { for (let n = 1; n <= 9; n++) { await A.puntero("mover", c[0] + (q[0] - c[0]) * n / 9, c[1] + (q[1] - c[1]) * n / 9); await A.w(22); } c = q; } await A.puntero("arriba", ...c); await A.w(700); if (k === 1) await foto("laminilla"); await A.evalua("(__demo.objetos().soltar(false), 1)"); await A.w(900);
    }
    const L = await J("window.__lam"), abajo = L.filter(([x, y, z]) => y < -0.002 && Math.abs(x) < 0.065 + 0.0375 && Math.abs(z) < 0.072 + 0.0125); ok(L.length > 60 && !abajo.length, "la laminilla nunca pasa por debajo de la platina", { cuadros: L.length, abajo: abajo.slice(0, 3) });
  }
  if (!PARTE || PARTE === "lentes") for (const [nombre, rev, paso, listo] of [["4×", 0, 5, "enfocar_nitida|busca|recorre"], ["10×", 1, 8, "centra"], ["40×", 2, 10, "nucleo"]]) for (const pl of [-0.00015, 0.00015]) {
    const de = `${nombre}, platina ${pl < 0 ? "abajo" : "arriba"}`; await pon(rev, pl, -0.0003, paso);
    const a = await J(VE); ok(a.blur > 0.4, `${de}: al llegar se ve borrosa`, +a.blur.toFixed(2)); if (pl > 0) await foto(`${rev}-llega`);
    const r = await enfoca(); ok(r.v.blur <= 0.25 && !/topó/i.test(r.v.dice), `${de}: enfoca`, { px: r.px, arrastres: r.n, micro_mm: +(r.v.mi * 1000).toFixed(3) }); ok(await hasta(`/^(${listo})$/.test(__demo.ojos().toca().id)`, 1500), `${de}: y la guía lo sabe`, await A.evalua("__demo.ojos().toca().id")); if (pl > 0) await foto(`${rev}-nitida`);
    const arriba = await dedo(-60), antes = await dedo(60), abajo = await dedo(60), b2 = abajo.pl + abajo.mi - abajo.co, b1 = arriba.pl + arriba.mi - arriba.co; ok(b1 > 0 && b2 < 0 && arriba.blur > 0.4 && abajo.blur > 0.4, `${de}: se pasa de los dos lados`, [b1, antes.pl + antes.mi - antes.co, b2].map((x) => +(x * 1e6).toFixed(1))); const q = await enfoca(); ok(q.v.blur <= 0.25, `${de}: y se regresa`, { px: q.px });
  }
  if (!PARTE || PARTE === "cambio") for (const pl of [-0.00015, 0, 0.00015]) {      // al cambiar de lente, sin tocar nada: un poco borrosa, y se arregla con un giro corto
    await pon(0, pl, -0.0003, 5); await enfoca(); for (const [nombre, rev, paso] of [["10×", 1, 8], ["40×", 2, 10]]) { const mi = (await J(VE)).mi; await pon(rev, pl, mi, paso); const a = await J(VE); if (!pl) await foto(`${rev}-cambia`); const r = await enfoca(); ok(a.blur > 0.5 && a.blur < 5 && r.v.blur <= 0.25 && r.px <= 200, `${nombre}, recién puesta, platina ${pl * 1000}: un poco borrosa y con un giro corto queda`, { llega: +a.blur.toFixed(2), px: r.px, arrastres: r.n }); if (!pl) await foto(`${rev}-arreglada`); }
  }
  if (!PARTE || PARTE === "caminos") {
    for (const [nombre, rev, paso] of [["4×", 0, 5], ["10×", 1, 8]]) {      // el chico no alcanza: «Acerca» en el lugar de «Enfoca», sin salir
      await pon(rev, -0.0012, -0.0003, paso); let v = await J(VE); ok(/Acerca/.test(v.rot) && !/Enfoca/.test(v.rot) && v.id === "enfocar_lejos", `${nombre}: si el chico no alcanza, «Acerca» toma su lugar`, v); await foto(`acerca-${rev}`);
      for (let n = 0; n < 6 && v.id === "enfocar_lejos"; n++) v = await dedo(-40); await A.w(300); v = await J(VE); ok(/Enfoca/.test(v.rot) && await A.evalua("__demo.modo()") === "ocular", `${nombre}: al acercarla regresa «Enfoca», sin salir del ocular`, { pl: v.pl, rot: v.rot }); const r = await enfoca(); ok(r.v.blur <= 0.25, `${nombre}: y enfoca`, r.px);
    }
    await pon(2, -0.0012, -0.0003, 10); { const v = await J(VE), b = v.dice; ok(v.id === "enfocar_lejos_40" && !/Acerca/.test(v.rot) && /4×/.test(b), "40×: no hay «Acerca»; manda al 4×", { id: v.id, rot: v.rot, b }); await foto("regresa-2"); await A.evalua("(document.querySelector('.om-esquina').click(), 1)"); ok(await hasta("__demo.modo() === 'normal' && __demo.ojos().paso() === 'objetivo'", 7000), "y de ahí se pide el 4×", await A.evalua("__demo.ojos().paso()")); }
    // el círculo «de cerca»: misma escala todo el paso
    await A.evalua("(() => { const D = __demo, E = D.E; E.rev = E.revVis = 0; E.platina = -0.019; E.micro = -0.0003; D.ojos().P.guardada = false; D.cambio(); D.ojos().irAPaso(4); return 1; })()"); await hasta("!__demo.viajando()"); await A.w(1100); const tam = () => J("(() => { const c = __demo.ojos().lupa().nodo.getBoundingClientRect(), l = __demo.ojos().lupa(); return [Math.round(c.width), +l.escala().toFixed(5)]; })()"), t0 = await tam(); await foto("circulo-1");
    const x = MODO === "zurdo" ? ANCHO * 0.75 : PC ? ANCHO * 0.39 : ANCHO * 0.25; await A.arrastrar(x, ALTO * 0.8, 0, -70, 10, 20); await A.w(300); const t1 = await tam(); await foto("circulo-2"); await A.arrastrar(x, ALTO * 0.8, 0, -110, 10, 20); await A.w(600); const t2 = await tam(); await foto("circulo-3"); ok(t0.join() === t1.join() && t1.join() === t2.join(), "el círculo no cambia de tamaño ni de escala", [t0, t1, t2]); ok(await A.evalua("__demo.ojos().toca().id") === "platina_cerca", "y ahí queda lista", await A.evalua("__demo.E.platina"));
  }
  ok(!(await J("window.__errores || []")).length, "sin errores en la página", await J("window.__errores || []"));
} catch (err) { mal++; console.log("  MAL se cortó:", err.message); await foto("corte").catch(() => {}); }
console.log(mal ? `${mal} MAL` : "TODO BIEN"); A.cerrar(); process.exit(mal ? 1 : 0);
