// probar-franjas.mjs — la imagen de la muestra hecha por franjas (porPartes, microscopio-demo/campo.js) se ve igual que de un jalón (baldosa):
//   1) no se pierde ninguna célula: pintar solo las cercanas a cada franja da lo mismo, dato por dato, que pintarlas todas (1 de 255 es redondeo);
//   2) no se nota la unión: recortar cambia un poco el suavizado de las orillas, pero junto a una unión no cambia más que en el resto.
//   3) dos trabajos a la vez: con las vecinas de la muestra anterior pendientes, la imagen de la laminilla recién puesta se acaba (1 ene: en un aparato lento cada uno le tiraba lo hecho al otro).
// Todas las laminillas, con 4×, 10×, 40× y 100×, en Dibujo y Realista. También mide cuánto baja el rato más largo sin soltar la página.
// Se pinta en el procesador («modo seguro»); con TARJETA=1, en la tarjeta de video, como en un aparato normal (ahí la primera cuenta también varía un poco).
//   node probar-franjas.mjs   env: LADO=375 · GRUPO=1|2 (la mitad de las laminillas) · GRUPO=9 (solo la 3) · RAIZ (otra copia)
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const A = await arrancar({ raiz: resolve(process.env.RAIZ || join(dirname(fileURLToPath(import.meta.url)), "../../../interactivos")), salida: tmpdir(), puerto: 8474, gpu: !process.env.SIN_GPU });
let mal = 0, van = 0;
try {
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=media&fuente${process.env.TARJETA ? "" : "&seguro=1"}`, { ancho: 433, alto: 872, movil: true, dpr: 2, listo: "!!window.__demo?.ojos?.()?.P.activa" }); await A.w(1500);
  const ids = JSON.parse(await A.evalua("JSON.stringify(Object.keys(__demo.muestras()).filter((k) => !__demo.muestras()[k].soloFoto))")), g = +(process.env.GRUPO || 0), mitad = Math.ceil(ids.length / 2), lista = g ? ids.slice((g - 1) * mitad, g * mitad) : ids;
  {
    await A.evalua("Promise.all(['mejilla', 'hoja'].map((id) => __demo.cargarLaminilla(id, false))).then(() => 1)");
    const r = JSON.parse(await A.evalua(`(async () => {
      const { CampoRapido } = await import("./campo.js"), { muestra } = await import("./celulas.js"), c = new CampoRapido(document.createElement("canvas")), fov = __demo.obj()[0].fov, ocupada = CampoRapido.ocupada, libre = window.requestIdleCallback; c.tamano(240); CampoRapido.ocupada = () => false; window.requestIdleCallback = (f) => setTimeout(f, 0);      // los dos trabajos se turnan en cada rato, como en un aparato lento
      c.componer(muestra("mejilla"), fov, fov / 2, fov / 2); c.tMov = 0; c.msParte = 1; let n = 0; const t = performance.now();      // las vecinas de la mejilla quedan pendientes y avanzan en cada rato libre
      while (c.adelantar({ m: muestra("hoja"), fov, dx: fov / 2, dy: fov / 2 }) && ++n < 300) await new Promise((ok) => setTimeout(ok, 15));
      const hechas = c.dibujadas; c.tamano(8); CampoRapido.ocupada = ocupada; window.requestIdleCallback = libre; return JSON.stringify({ n, hechas, ms: Math.round(performance.now() - t) }); })()`)), ok = r.n < 300; van++; if (!ok) mal++;
    console.log(`  ${ok ? "ok " : "MAL"} la laminilla recién puesta acaba sus imágenes aunque queden vecinas de la anterior: ${r.n} partes, ${r.ms} ms`);
  }
  for (const id of lista) {
    await A.evalua(`__demo.cargarLaminilla(${JSON.stringify(id)}, false).then(() => 1)`);
    const r = JSON.parse(await A.evalua(`(async () => {
      const { CampoRapido } = await import("./campo.js"), { muestra } = await import("./celulas.js"), m = muestra(${JSON.stringify(id)}), L = [], lado = ${+(process.env.LADO || 375)};
      for (const o of __demo.obj()) for (const e of ["dibujo", "realista"]) for (const [i, j] of [[0, 0], [-1, 0]]) {
        const uno = new CampoRapido(document.createElement("canvas")), dos = new CampoRapido(document.createElement("canvas")), tres = new CampoRapido(document.createElement("canvas")); uno.tamano(lado); dos.tamano(lado); tres.tamano(lado);
        let t = performance.now(); const a = uno.baldosa(m, o.fov, i, j, e), pa = a.getContext("2d").getImageData(0, 0, lado, lado).data, junto = performance.now() - t; let largo = 0, n = 0;
        for (let ya = false; !ya && n < 40; n++) { t = performance.now(); ya = dos.porPartes(m, o.fov, i, j, e); largo = Math.max(largo, performance.now() - t); }
        const pb = dos.baldosa(m, o.fov, i, j, e).getContext("2d").getImageData(0, 0, lado, lado).data; for (let n = 0; n < 40 && !tres.porPartes(m, o.fov, i, j, e, true); n++); const pc = tres.baldosa(m, o.fov, i, j, e).getContext("2d").getImageData(0, 0, lado, lado).data; let pierde = 0, junta = 0, nj = 0, resto = 0, nr = 0, fuertes = 0; const q = e === "realista" ? Math.ceil(lado * 0.05) : 0, W = lado + 2 * q; for (let y = 0; y < lado; y++) { let f = 0; for (let k = y * lado * 4; k < (y + 1) * lado * 4; k++) { const d = Math.abs(pa[k] - pb[k]); f += d; if (d > 40) fuertes++; pierde = Math.max(pierde, Math.abs(pb[k] - pc[k])); } const z = (y + q) % (W / 6); if (Math.min(z, W / 6 - z) <= 2) { junta += f; nj += lado * 4; } else { resto += f; nr += lado * 4; } }
        L.push({ de: o.aum + "× " + e + " " + i + "," + j, pierde, junta: junta / nj, resto: resto / nr, fuertes: 100 * fuertes / pa.length, junto, largo, n }); uno.tamano(8); dos.tamano(8); tres.tamano(8);
      } return JSON.stringify(L); })()`));
    const bien = (x) => x.pierde <= (process.env.TARJETA ? 40 : 1) && x.junta < 0.5 && x.fuertes < 0.05, max = (k) => r.reduce((a, b) => (b[k] > a[k] ? b : a)), P = max("pierde"), J = max("junta"), lento = r.reduce((a, b) => (b.junto > a.junto ? b : a)), ok = r.every(bien); van += r.length; if (!ok) mal += r.filter((x) => !bien(x)).length;
    console.log(`  ${ok ? "ok " : "MAL"} ${id}: ${r.length} imágenes, células perdidas: ${P.pierde} de 255 · junto a una unión cambia ${J.junta.toFixed(3)} de 255 en promedio (${J.de}; el resto ${J.resto.toFixed(3)}) · la más lenta ${Math.round(lento.junto)} ms de un jalón, ${Math.round(lento.largo)} ms su parte más larga (${lento.de})`); if (!ok) console.log("      " + r.filter((x) => !bien(x)).map((x) => `${x.de}: pierde ${x.pierde}, unión ${x.junta.toFixed(2)}, fuertes ${x.fuertes.toFixed(3)} %`).join(" · "));
  }
} catch (e) { mal++; console.log("  MAL se cortó:", e.message); } finally { A.cerrar(); }
console.log(`${van} imágenes · ${mal} MAL`); process.exit(mal ? 1 : 0);
