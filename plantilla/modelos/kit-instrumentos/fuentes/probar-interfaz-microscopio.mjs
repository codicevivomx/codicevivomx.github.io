// La interfaz única puesta en el microscopio: menú, Prácticas, Muestras, Ajustes, las 25 partes con su contorno y soltar fuera de lugar (27 dic). Con turno:
//   ANCHO=360|433|1920 · QUE=partes|resto (sin él, todo) · FUENTE=1 (sin armar) · FOTOS=carpeta
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), ANCHO = +(process.env.ANCHO || 360), QUE = process.env.QUE || "", ALTO = { 360: 740, 433: 872, 1366: 768, 1920: 1080 }[ANCHO] || 872, PC = ANCHO >= 900, FOTOS = resolve(process.env.FOTOS || join(AQUI, "capturas-ojos")); mkdirSync(FOTOS, { recursive: true });
const A = await arrancar({ raiz: resolve(AQUI, "../../../interactivos"), salida: FOTOS, puerto: 8462, gpu: !process.env.SIN_GPU });
let mal = 0; const ok = (b, t, d = "") => { if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t}${d !== "" ? ` · ${JSON.stringify(d)}` : ""}`); return b; };
const J = (e) => A.evalua(`JSON.stringify(${e})`).then((s) => JSON.parse(s ?? "null")), foto = async (n) => { await A.w(120); await A.foto(`i-${ANCHO}-${n}.png`); }, hasta = async (e, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${e})`)) return true; await A.w(70); } return false; };
const quieta = () => hasta("!__demo.viajando() && __demo.modo() !== 'viaje'"), toca = async (sel, dice = "") => { const q = await J(`(() => { const e = [...document.querySelectorAll(${JSON.stringify(sel)})].find((x) => x.offsetParent !== undefined && getComputedStyle(x).visibility !== "hidden" && (x.textContent + (x.getAttribute("aria-label") || "")).includes(${JSON.stringify(dice)})); if (!e) return null; e.scrollIntoView({ block: "nearest" }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`); if (!q) { ok(false, `se puede tocar «${dice || sel}»`); return; } await A.toque(...q, 90); await A.w(520); };
const LUGAR = readFileSync(join(AQUI, "../../../interfaz/pruebas/revisar-lugar.js"), "utf8"), sinEstorbos = async (que) => { if (!(await A.evalua("!!window.revisaLugar"))) await A.evalua(LUGAR + ";1"); const r = await J("revisaLugar({ e: 1 })"); ok(!r.mal.length && r.botones > 0, `${que}: cada botón en su lugar`, r.mal.length ? r.mal : r.botones); };
try {
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=alta${process.env.FUENTE ? "&fuente" : ""}`, { ancho: ANCHO, alto: ALTO, movil: !PC, dpr: PC ? 1 : 2, listo: "!!window.__demo?.ojos?.()?.P.activa" });
  await hasta("__demo.ojos().D.lista", 15000); await A.w(600); console.log(`— ${ANCHO}×${ALTO}`);
  if (QUE !== "resto") {      // las partes: que su contorno exista y quede a 10 px o más de cada orilla, sin cruzar los botones de abajo
    await A.evalua("__demo.ojos().H.partes(0)"); const cerca = [], total = await A.evalua("__demo.recorrido().total"); let menos = 999;
    for (let k = 0; k < total; k++) {
      await quieta(); if (!(await hasta("document.querySelector('.om-trazos > g:not([data-fuera]) .om-orilla-ambar')", 3000))) cerca.push([await A.evalua("__demo.ojos().H.parte()"), "sin contorno"]);
      const r = await J("(() => { const g = document.querySelector('.om-trazos > g:not([data-fuera]) .om-orilla-blanca'); if (!g) return null; const b = g.getBBox(), w = parseFloat(getComputedStyle(g).strokeWidth) / 2, f = document.querySelector('.om-frase').getBoundingClientRect(), a = document.querySelector('.om-conocer').getBoundingClientRect(); return { n: __demo.ojos().H.parte(), l: b.x - w, t: b.y - w, r: innerWidth - b.x - b.width - w, b: innerHeight - b.y - b.height - w, abajo: a.top - b.y - b.height - w, letras: b.y - w - f.bottom, px: Math.max(b.width, b.height) }; })()");
      if (r) { menos = Math.min(menos, r.l, r.r, r.t, r.b); if (Math.min(r.l, r.r, r.t, r.b) < 10 || (!PC && (r.abajo < 0 || r.letras < 0)) || r.px < 24) cerca.push(Object.fromEntries(Object.entries(r).map(([q, v]) => [q, typeof v === "number" ? Math.round(v) : v]))); }
      if ([2, 7, 11, 16, 17, 18, 21, 24].includes(k)) { await A.w(450); await foto(`parte-${String(k).padStart(2, "0")}`); } if (k === 2) { await sinEstorbos("Conocer"); await toca(".om-conocer button", "Más"); await foto("parte-mas"); }
      await A.evalua("document.querySelectorAll('.om-conocer button')[2].click()"); await A.w(90);
    }
    ok(!cerca.length, `las ${total} partes, con su contorno entero y 10 px libres`, cerca.length ? cerca : { menos: Math.round(menos) });
    await toca(".om-esquina"); await quieta(); ok(await A.evalua("__demo.ojos().P.modo") === "pasos" && await A.evalua("__demo.ojos().paso()") === "llegas", "Regresar vuelve a la práctica");
  }
  if (QUE !== "partes") {
    await A.evalua("__demo.ojos().irAPaso(2); __demo.luzYa?.()"); await quieta(); await A.w(300);
    // soltar en el camino: regresa a su caja, el botón se va y se vuelve a tomar
    await A.evalua("(() => { const M = __demo.objetos().M; M.tomar('laminilla'); M.llevar(0.05, 0.2); return 1; })()"); await A.w(700); await foto("camino"); ok(await A.evalua("!document.querySelector('.om-decide').classList.contains('principal')"), "en el camino, Soltar es de vidrio");
    await toca(".om-decide", "Soltar"); ok(await hasta("__demo.objetos().lugar('laminilla') === 'caja' && !__demo.objetos().regresa()", 2500), "soltarla fuera de lugar la regresa a su caja"); await A.w(300); ok(await A.evalua("!document.querySelector('.om-abajo > :not([data-fuera])')"), "y el botón se va"); ok(!(await A.evalua("__demo.ojos().U.nodo.querySelector('.om-frase').dataset.que")).includes("error"), "no se toma como error");
    await A.evalua("__demo.objetos().M.tomar('gotero')"); await A.w(400); await toca(".om-decide", "Soltar"); ok(await hasta("__demo.objetos().lugar('gotero') === 'frasco'", 2500), "el gotero regresa a su frasco");
    // menú, Prácticas y Muestras
    await toca(".om-esquina"); await foto("menu"); const ren = await J("[...document.querySelectorAll('.om-menu .om-renglon b')].map((b) => b.textContent)"); ok(ren.join() === "Conocer las partes,Ver por dentro,Prácticas,Muestras,Ponte a prueba", "el menú, con «Ver por dentro» en segundo lugar", ren); await sinEstorbos("menú");
    await toca(".om-renglon", "Prácticas"); await foto("practicas"); ok(await A.evalua("document.querySelectorAll('.om-practica li').length") === 7 && (await A.evalua("document.querySelector('.om-practica p').textContent")).includes("2 de 7"), "Prácticas: siete pasos y va en el 2"); await toca(".om-cierra");
    await toca(".om-renglon", "Muestras"); await A.w(400); await foto("muestras"); ok(await A.evalua("[...document.querySelectorAll('.om-muestra img')].filter((i) => i.naturalWidth > 0).length") === 9, "Muestras: las nueve, con su foto"); await sinEstorbos("Muestras");
    await toca(".om-muestra", "Charco"); ok(await hasta("__demo.E.muestra === 'charco'", 3000), "Charco queda en la caja, lista para tomarse"); await toca(".om-segmentos label", "Realista"); ok(await A.evalua("__demo.estilo()") === 1, "Realista cambia cómo se ve"); await toca(".om-segmentos label", "Dibujo"); ok(await A.evalua("__demo.estilo()") === 0, "y Dibujo lo regresa"); await toca(".om-inter", "Nombres"); ok(await hasta("__demo.senales().on", 2000), "Nombres de las partes se prende");
    await toca(".om-creditos"); await A.w(500); await foto("creditos"); ok(await A.evalua("document.querySelectorAll('.micro-hoja p').length") === 10 && await A.evalua("document.querySelectorAll('.micro-hoja a').length") > 30, "Créditos: las nueve muestras, con sus ligas"); await A.evalua("document.querySelector('.om-hoja[data-cual=texto] .om-cierra').click()"); await A.w(500);
    // con la laminilla puesta, elegir otra la regresa a su caja y vuelve al paso de tomarla
    await A.evalua("(() => { const D = __demo; D.E.luz = true; D.objetos().aLaPlatina(); D.E.laminilla = true; D.E.lam = 0; D.cambio(); D.ojos().irAPaso(4); return 1; })()"); await quieta(); await A.evalua("__demo.ojos().H.muestras().elegir('hoja')"); ok(await hasta("__demo.E.muestra === 'hoja' && __demo.objetos().lugar('laminilla') === 'caja' && __demo.ojos().paso() === 'laminilla'", 3500), "con una puesta: regresa a su caja, sale la nueva y se vuelve a tomar"); ok(!(await A.evalua("__demo.E.laminilla")), "la platina queda vacía");
    // Ajustes
    await quieta(); await toca(".om-ajustes"); await quieta(); await A.w(300); await foto("ajustes"); await sinEstorbos("Ajustes"); const H = ".om-hoja[data-cual=ajustes]";
    await toca(`${H} .om-segmentos label`, "Sin mano"); ok(await A.evalua("JSON.parse(localStorage.getItem('codice-manos')).verManos") === false, "Sin mano se guarda"); await toca(`${H} .om-segmentos label`, "Con mano");
    await toca(`${H} .om-inter`, "Soy zurdo"); ok(await A.evalua("__demo.ojos().enMitad(innerWidth - 20)[0]") === "macro", "Soy zurdo: el tornillo grande pasa a la derecha"); await toca(`${H} .om-inter`, "Soy zurdo"); ok(await A.evalua("__demo.ojos().enMitad(innerWidth - 20)[0]") === "micro", "y regresa");
    await toca(`${H} .om-inter`, "Mover con botones"); ok(await hasta("document.querySelector('.om-decide').textContent === 'Tomar la laminilla'", 1500), "Mover con botones: sale «Tomar la laminilla»"); await toca(`${H} .om-inter`, "Mover con botones");
    await A.evalua(`(() => { const v = document.querySelector("${H} input[type=range]"); v.value = "30"; v.dispatchEvent(new Event("input", { bubbles: true })); return 1; })()`); ok(await A.evalua("__demo.volumen()") === 0.3, "el volumen llega al sonido", await A.evalua("__demo.volumen()"));
    await toca(`${H} .om-segmentos label`, "Ligera"); ok(await hasta("__tlahcuilo.nivel === 'ligera'", 9000), "Calidad: cambia a ligera"); await foto("ajustes-ligera"); await toca(`${H} .om-segmentos label`, "Alta"); ok(await hasta("__tlahcuilo.nivel === 'alta'", 9000), "y a alta");
    await toca(`${H} .om-cierra`); await quieta(); ok(await A.evalua("__demo.ojos().O.actual") === "laminilla", "al cerrar, los ojos vuelven al paso"); await foto("cierra");
    await toca(".om-cuaderno"); await A.w(500); await foto("cuaderno"); ok(await A.evalua("!!document.querySelector('dialog[open], [role=dialog]:not([hidden])')"), "se abre Mi cuaderno");
  }
  ok(!(await J("window.__errores || []")).length, "sin errores en la página", await J("window.__errores || []"));
} catch (err) { mal++; console.log("  MAL se cortó:", err.message); await foto("corte").catch(() => {}); }
const feo = A.consola.filter((x) => /error|exception|Ojos y manos/i.test(String(x))).slice(0, 5); if (feo.length) console.log("consola:", feo.join("\n").slice(0, 1200));
console.log(mal ? `${mal} MAL` : "TODO BIEN"); A.cerrar(); process.exit(mal ? 1 : 0);
