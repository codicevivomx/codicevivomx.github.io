// probar-oir.mjs [carpeta] — los sonidos por objeto en Chrome, menos de un minuto. Con turno.mjs. PIEZA=<plantilla/interactivos de una copia con
// la probeta> revisa además que sus eventos usen las tomas de su objeto. No dice si suenan bien: eso lo decide Gato.
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const SAL = process.argv[2] || join(tmpdir(), "carril-A", "oir"), RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
let mal = 0; const ve = (/** @type {any} */ si, /** @type {string} */ t) => { if (!si) mal++; console.log(si ? "ok  " : "MAL ", t); };
const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8081 });
try {
  for (const [ancho, alto, movil] of /** @type {Array<[number, number, boolean]>} */ ([[360, 740, true], [433, 905, true], [1366, 768, false]])) {
    await A.abrir("oir-probeta/index.html", { ancho, alto, movil, listo: "!!window.__oir" }); await A.foto(`oir-${ancho}.png`);
    if (ancho < 1000) { await A.evalua("scrollTo(0, 900)"); await A.w(200); await A.foto(`oir-${ancho}-b.png`); }
    ve(await A.evalua("document.documentElement.scrollWidth <= innerWidth"), `${ancho}: nada se sale de lado`);
  }
  await A.toque(600, 60); ve(await A.evalua("__oir.listo()"), "bajan las tomas");
  const r = await A.evalua(`(async () => {
    const O = await import("../kit/caquiztli-objetos.js"), lee = async (n) => new OfflineAudioContext(1, 44100, 44100).decodeAudioData(await (await fetch("../kit/sonidos/objetos/" + n + ".mp3")).arrayBuffer());
    const brillo = (d) => { let s = 0, q = 0; for (let i = 1; i < d.length; i++) { s += d[i] * d[i]; q += (d[i] - d[i - 1]) ** 2; } return Math.sqrt(q / s); };
    const golpe = async (f) => { const b = await lee("piedra-vidrio-1"), c = new OfflineAudioContext(1, 13230, 44100), s = O.segunFuerza(f); O.tocarGolpe(c, c.destination, b, { ...s, gan: s.gan * O.repone(b.getChannelData(0), 44100, s.corte_Hz), desde: O.desdeDonde(b.getChannelData(0), 44100) }); const d = (await c.startRendering()).getChannelData(0); return { nivel: Math.sqrt(d.reduce((a, x) => a + x * x, 0) / d.length), brillo: brillo(d), ms: O.golpeEn(d, 44100) * 1000 }; };
    const chorro = async (aire) => { const b = await lee("chorro-agua-1"), c = new OfflineAudioContext(1, 88200, 44100), h = O.crearChorro(c, c.destination, b, { gan: 0.5, radio_cm: 1.29 }); h.sigue(0.6, aire, 0); const d = (await c.startRendering()).getChannelData(0).slice(44100, 44100 + 32768);
      let mejor = 0, donde = 0; for (let hz = 200; hz < 2600; hz *= 1.03) { let e = 0; for (let k = 0; k < 4; k++) { let re = 0, im = 0; for (let i = 0; i < 8192; i++) { const x = d[k * 8192 + i] * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / 8192)), a = 2 * Math.PI * hz * i / 44100; re += x * Math.cos(a); im += x * Math.sin(a); } e += re * re + im * im; } if (e > mejor) { mejor = e; donde = hz; } } return { pide: O.notaDelAire(aire, 1.29), sale: donde, nivel: Math.sqrt(d.reduce((a, x) => a + x * x, 0) / d.length) }; };
    return { suave: await golpe(0.12), fuerte: await golpe(1), vacia: await chorro(20), media: await chorro(12), llena: await chorro(5) }; })()`);
  console.log("    ", JSON.stringify(r));
  ve(r.fuerte.brillo > r.suave.brillo * 1.5, "fuerte suena más brillante que suave"); ve(r.suave.nivel > r.fuerte.nivel * 0.08 && r.suave.nivel < r.fuerte.nivel, "suave se oye más quedo, pero se oye"); ve(r.fuerte.ms <= 30 && r.suave.ms <= 30, `el golpe llega a los ${r.fuerte.ms.toFixed(0)} y ${r.suave.ms.toFixed(0)} ms`);
  ve(r.vacia.sale < r.media.sale && r.media.sale < r.llena.sale, `el chorro sube: ${[r.vacia, r.media, r.llena].map((x) => x.sale.toFixed(0)).join(" → ")} Hz`);
  const t = await A.evalua(`(async () => { window.__sonidos = []; for (const s of __oir.LISTA) for (let g = -1; g < s.grupos.length; g++) await __oir.oir(s, g, s.chorro ? 1 : 2); return window.__sonidos; })()`);
  ve(t.filter((/** @type {string} */ x) => x.includes("objetos/")).length >= 14, `la página toca lo nuevo (${t.filter((/** @type {string} */ x) => x.includes("objetos/")).length}) y lo de antes (${t.filter((/** @type {string} */ x) => !x.includes("objetos/")).length})`);
  const er = A.consola.filter((/** @type {string} */ x) => /^ERROR|^HTTP/.test(x)); ve(!er.length, "sin errores en la consola " + er.slice(0, 2).join(" · ").slice(0, 300));
} catch (e) { ve(false, String(e).slice(0, 400)); } finally { A.cerrar(); }
if (process.env.SUELTO) {      // la página en un solo archivo: su carpeta
  const C = await arrancar({ raiz: process.env.SUELTO, salida: SAL, puerto: 8083 });
  try {
    await C.abrir("oir-sonidos-probeta.html", { ancho: 433, alto: 905, listo: "!!window.__oir" }); await C.foto("suelto-433.png"); ve(await C.evalua("__oir.listo()"), "un solo archivo: abre y suena");
    const n = await C.evalua(`(async () => { window.__sonidos = []; for (const s of __oir.LISTA) await __oir.oir(s, 0, 1); await __oir.oir(__oir.LISTA[0], -1, 1); return window.__sonidos; })()`);
    ve(n.filter((/** @type {string} */ x) => x.includes("objetos/")).length >= 5 && n.some((/** @type {string} */ x) => x.includes("oir/entra")) && n.some((/** @type {string} */ x) => x.startsWith("chorro")), "un solo archivo: toca lo de antes y lo nuevo " + n.length);
  } catch (e) { ve(false, String(e).slice(0, 400)); } finally { C.cerrar(); }
}
if (process.env.PIEZA) {
  const B = await arrancar({ raiz: process.env.PIEZA, salida: SAL, puerto: 8082 });
  try {
    await B.abrir("probeta-modelo/index.html?fuente", { ancho: 433, alto: 905, listo: "!!window.__caquiztli" });
    const r = await B.evalua(`(async () => { const S = await import("../kit/sonido.js"), C = await import("../kit/caquiztli.js"); S.alternarSonido(); const M = C.crearSonido({ pieza: "probeta-modelo" }); await new Promise((r) => setTimeout(r, 1500)); C.crearSonido({ pieza: "probeta-modelo" }); __caquiztli.vaciar();
      for (const e of ["solido.entra", "solido.resbala", "vidrio.toca", "liga.brinca", "gota.cae", "ojos.encajan"]) for (let i = 0; i < 3; i++) { M.suena(e, { fuerza: 0.6 }); await new Promise((r) => setTimeout(r, 320)); }
      let q = 0.6; const fin = M.seguir("agua.vierte", () => q, { aire: () => 12 }); await new Promise((r) => setTimeout(r, 300)); q = 0; await new Promise((r) => setTimeout(r, 900)); fin(); return __caquiztli.registro().map((x) => [x.evento.split("/")[1], x.sonido?.split("/").pop(), x.sono]); })()`);
    const de = (/** @type {string} */ e) => r.filter((/** @type {any[]} */ x) => x[0] === e && x[2]).map((/** @type {any[]} */ x) => x[1]);
    for (const [e, p] of [["solido.entra", "piedra-agua"], ["solido.resbala", "piedra-vidrio"], ["vidrio.toca", "dedo-vidrio"], ["liga.brinca", "liga-calculada"], ["gota.cae", "gota-agua"]]) { const l = de(e); ve(l.length === 3 && l.every((/** @type {string} */ x) => x.startsWith(p)) && l[0] !== l[1] && l[1] !== l[2], `${e}: ${l.join(", ")}`); }
    ve(de("ojos.encajan").every((/** @type {string} */ x) => x === "boton-1") && de("ojos.encajan").length === 3, "ojos.encajan: la familia de la interfaz"); ve(de("agua.vierte")[0] === "chorro-agua-1", "agua.vierte: el chorro");
    const er = B.consola.filter((/** @type {string} */ x) => /^ERROR/.test(x)); ve(!er.length, "probeta sin errores " + er.slice(0, 2).join(" · ").slice(0, 300));
  } catch (e) { ve(false, String(e).slice(0, 400)); } finally { B.cerrar(); }
}
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
