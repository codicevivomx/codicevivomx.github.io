// Maitl · mono con intención, controles (etapa 2, 21 dic; docs/maitl-tacto.md §6): lee el tacto.json de la pieza y prueba
// que cada control declarado se puede llevar a sus dos topes y por todas sus muescas SOLO CON EL DEDO, a 360 × 640.
// Si algo declarado no se alcanza, lo nombra. También revisa: un aviso de tope por llegada, un clic por muesca y que el
// control no siga solo si su fricción es 1. Chrome: va por el semáforo.
// uso: node turno.mjs "probar-maitl-intencion" "node probar-maitl-intencion.mjs"   ·   PIEZA=microscopio-demo | mechero (sin PIEZA, todas)
import { arrancar } from "./probador.mjs";
import { readFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
const AQUI = dirname(fileURLToPath(import.meta.url)), RAIZ = join(AQUI, "../../../interactivos");
const PIEZA = process.env.PIEZA, SALIDA = process.env.SALIDA || join(tmpdir(), "maitl-intencion"); mkdirSync(SALIDA, { recursive: true });
// Lo que la prueba necesita saber de la pieza y no está en tacto.json: desde qué vista se ve cada control y hacia dónde
// lo mueve el dedo (px); `vuelta` lleva los que se giran alrededor de su eje (1 si abren con el reloj). Los que la pieza todavía no pasa a Maitl se nombran con su porqué.
const PIEZAS = {
  "microscopio-demo": {
    api: "__demo",
    url: "microscopio-demo/index.html?captura=1", listo: "!!window.__demo && !!window.__tlahcuilo && !!__tlahcuilo.nivel",
    vista: { macro: "tornillos", micro: "tornillos", revolver: "revolver", carroX: "platina", carroY: "platina", diafragma: "platina", intensidad: "luz" },
    sube: { macro: [0, -1], micro: [0, -1], revolver: [-1, 0], carroX: [1, 0], carroY: [1, 0], diafragma: [1, 0], intensidad: [0, -1] },
    fuera: { pinza: "sigue en la página: entra a Maitl con los agarres (etapa 4)" },
  },
  mechero: {
    api: "__mechero", url: "mechero/index.html", listo: "(document.getElementById('empezar')?.offsetParent && document.getElementById('empezar').click(), !!window.__mechero?.mq?.() && __mechero.listo())",
    antes: "document.getElementById('bienvenida-saltar')?.click(); __demo.empezarDe({ listo_cabello: true, listo_bata: true, listo_lentes: true, listo_mesa: true, manguera_revisada: true }); 0",
    vista: { llave: "llave", collarin: "collarin", alambre: "completa" },
    sube: { alambre: [0, -1] }, vuelta: { llave: 1, collarin: -1 }, fuera: {},
  },
};
if (!PIEZA) process.exit(Object.keys(PIEZAS).map((p) => { console.log(`\n#### ${p}`); return spawnSync(process.execPath, [fileURLToPath(import.meta.url)], { env: { ...process.env, PIEZA: p }, stdio: "inherit" }).status; }).some(Boolean) ? 1 : 0);
const P = PIEZAS[PIEZA]; if (!P) { console.log(`no hay datos de prueba para «${PIEZA}»`); process.exit(1); }
const T = JSON.parse(readFileSync(join(RAIZ, PIEZA, "tacto.json"), "utf8"));
let mal = 0; const ok = (c, t) => { if (!c) { mal++; console.log("  MAL", t); } else console.log("  ok ", t); };
const A = await arrancar({ raiz: RAIZ, puerto: +(process.env.PUERTO || 8049), salida: SALIDA, gpu: process.env.GPU === "1" });
const evalua = (e) => A.evalua(e.replaceAll("__demo.", `${P.api}.`)), j = async (e) => JSON.parse(await evalua(`JSON.stringify(${e})`));
const maitl = () => j("__demo.maitl()");
// suelto y en reposo: se espera a que el control deje de moverse, no un tiempo fijo (en GitHub la página da pocos cuadros por segundo)
const reposo = async (id) => { let a = NaN; for (let i = 0; i < 60; i++) { const e = (await maitl()).estados[id]; if (!e.rapidez && Math.abs(e.cede) < 1e-6 && e.valor === a) break; a = e.valor; await A.w(120); } };
const quieto = async () => { for (let i = 0; i < 80 && (await evalua("__demo.viajando()")); i++) await A.w(50); await A.w(250); };
try {
  await A.abrir(P.url, { ancho: 360, alto: 640, movil: true, listo: P.listo });
  if (P.antes) await evalua(P.antes);
  await A.w(800);
  // la tarjeta del misterio tapa la mesa (27 dic: por eso la llave del mechero «no llegaba a su tope»): se sigue por su cuenta, como un alumno
  await A.evalua("[...document.querySelectorAll('dialog[open] button')].find((b) => b.textContent.trim() === 'Por mi cuenta')?.click(); 0"); await A.w(300);
  if (process.env.FRENO) await A.cdp("Emulation.setCPUThrottlingRate", { rate: +process.env.FRENO });      // como una máquina lenta
  const declarados = (await maitl()).declarados;
  ok(Object.keys(declarados).length === T.controles.length, `la página leyó los ${T.controles.length} controles de tacto.json`);
  let vistaAhora = "";
  // un arrastre del dedo desde el control, `px` pixeles en la dirección que sube (o baja) su valor, o 100° alrededor de su eje
  async function jalar(id, sentido, px = 120, pasos = 10) {
    const p = await j(`__demo.pantallaControl(${JSON.stringify(id)})`); if (!p) return "sin zona de toque";
    // el centro de la zona puede quedar tapado por la perilla de enfrente (macro y micro, y las dos del carro, son
    // coaxiales): se busca alrededor el punto más cercano donde el dedo sí toma este control
    const q = await j(`(() => { for (let r = 0; r <= 48; r += 6) for (let k = 0; k < (r ? 12 : 1); k++) { const x = ${p.x} + r * Math.cos(k * Math.PI / 6), y = ${p.y} + r * Math.sin(k * Math.PI / 6); if (__demo.controlEn(x, y) === ${JSON.stringify(id)} && document.elementFromPoint(x, y)?.tagName === "CANVAS") return { x, y }; } const e = document.elementFromPoint(${p.x}, ${p.y}); return { en: e && e.tagName !== "CANVAS" ? "" + (e.id || e.textContent.trim().slice(0, 30)) : __demo.controlEn(${p.x}, ${p.y}) }; })()`);
    if (q.en !== undefined) return `bajo el dedo está «${q.en}» y a 48 px a la redonda no se alcanza`;
    p.x = q.x; p.y = q.y;
    if (p.x < 8 || p.x > 352 || p.y < 8 || p.y > 632) return `queda fuera de la pantalla (${Math.round(p.x)}, ${Math.round(p.y)})`;
    if (P.vuelta?.[id]) {
      const o = await j(`__demo.ejeControl(${JSON.stringify(id)})`), a0 = Math.atan2(p.y - o.y, p.x - o.x), R = Math.max(40, Math.hypot(p.x - o.x, p.y - o.y));
      await A.puntero("abajo", p.x, p.y);
      for (let k = 1; k <= pasos; k++) { const a = a0 + P.vuelta[id] * sentido * k / pasos * px / 120 * 100 * Math.PI / 180; p.x = Math.min(357, Math.max(3, o.x + R * Math.cos(a))); p.y = Math.min(637, Math.max(3, o.y + R * Math.sin(a))); await A.puntero("mover", p.x, p.y); await A.w(20); }
      await A.puntero("arriba", p.x, p.y); await A.w(600); return "";
    }
    const [ux, uy] = P.sube[id]; await A.arrastrar(p.x, p.y, ux * px * sentido, uy * px * sentido, pasos, 20); await A.w(120); return "";
  }
  for (const c of T.controles) {
    console.log(`== ${c.id} (${c.tipo}, topes ${c.topes ?? "duros"}${c.muescas ? ", con muescas" : ""}, fricción ${c.friccion})`);
    if (P.fuera[c.id]) { console.log(`       fuera de esta prueba: ${P.fuera[c.id]}`); continue; }
    if (!P.vista[c.id] || !(P.sube[c.id] || P.vuelta?.[c.id])) { ok(false, `«${c.id}» está declarado y la prueba no sabe desde dónde alcanzarlo`); continue; }
    if (P.vista[c.id] !== vistaAhora) { vistaAhora = P.vista[c.id]; await evalua(`__demo.irA(${JSON.stringify(vistaAhora)}, true); 0`); await quieto(); }
    await evalua("__demo.borrarAvisosMaitl(); 0");
    const topes = c.topes ?? "duros";
    if (topes !== "sin") {
      for (const [lado, nombre] of [[1, "máximo"], [-1, "mínimo"]]) {
        let falla = "", llego = false, n = 0, quietas = 0, ahi = NaN;
        for (; n < 40 && !llego && !falla; n++) { falla = await jalar(c.id, lado); const e = (await maitl()).estados[c.id]; llego = e.tope === lado; quietas = e.valor === ahi ? quietas + 1 : 0; ahi = e.valor; if (!llego && !falla && quietas >= 3) falla = `el dedo no lo mueve (se queda en ${e.valor})`; }
        ok(llego, `llega a su tope ${nombre} solo con el dedo${llego ? ` (${n} arrastres)` : falla ? ": " + falla : `: no llegó en ${n} arrastres`}`);
        if (!llego) continue;
        const antes = (await maitl()).avisos.filter((a) => a[0] === "tope" && a[1] === c.id && a[2] === lado).length;
        await jalar(c.id, lado, 60);                                   // seguir empujando contra el tope
        const m = await maitl(), despues = m.avisos.filter((a) => a[0] === "tope" && a[1] === c.id && a[2] === lado).length;
        ok(antes >= 1 && despues === antes, `un aviso de tope por llegada; empujar más no lo repite (${antes} → ${despues})`);
        const v0 = m.estados[c.id].valor; await A.w(500); await reposo(c.id); const e = (await maitl()).estados[c.id];
        if (c.friccion >= 1) ok(e.valor === v0 && e.rapidez === 0, "con fricción 1 se queda donde se soltó");
        ok(Math.abs(e.cede) < 1e-6, `suelto, ya no cede contra el tope (${e.cede})`);
      }
      const av = (await maitl()).avisos.filter((a) => a[1] === c.id && (a[0] === "tope" || a[0] === "dejar")).map((a) => a[0]);
      ok(av.every((a, i) => i === 0 || a !== av[i - 1]), `avisos de tope en pareja (${av.join(" ")})`);
    }
    if (c.muescas) {
      // pasa por varias muescas, despacio y de un jalón: un clic por muesca y al soltar queda en una
      await evalua("__demo.borrarAvisosMaitl(); 0");
      const v0 = (await maitl()).estados[c.id].valor;
      let falla = ""; const pasa = []; for (let n = 0; n < 6 && !falla; n++) { falla = await jalar(c.id, 1, 90, 14); pasa.push(+(await maitl()).estados[c.id].valor.toFixed(2)); }
      await A.w(300); await reposo(c.id); console.log("       valor después de cada arrastre:", pasa.join(" · "));
      const m = await maitl(), v1 = m.estados[c.id].valor, paso = c.muescas.cada, clics = m.avisos.filter((a) => a[0] === "muesca" && a[1] === c.id).map((a) => a[2]);
      ok(!falla, `sus muescas se alcanzan con el dedo${falla ? ": " + falla : ""}`);
      if (paso) {
        ok(Math.abs(v1 / paso - Math.round(v1 / paso)) < 1e-6, `suelto, queda en una muesca (${v1})`);
        ok(Math.abs(v1 - v0) >= paso * 2, `pasó por al menos dos muescas (de ${v0} a ${v1})`);
        ok(new Set(clics).size === clics.length || clics.every((p, i) => i === 0 || p !== clics[i - 1]), `ninguna muesca sonó dos veces seguidas (${clics.join(", ")})`);
        ok(clics.length >= Math.round(Math.abs(v1 - v0) / paso) - 1, `un clic por muesca recorrida (${clics.length} clics para ${Math.round(Math.abs(v1 - v0) / paso)} muescas)`);
      }
    }
    ok((await maitl()).revisar.length === 0, "revisar() sin quejas");
  }
  const errores = A.consola.filter((x) => !/favicon/i.test(x));
  ok(errores.length === 0, `consola sin errores${errores.length ? ": " + errores.slice(0, 3).join(" · ") : " (limpia)"}`);
} finally { A.cerrar(); }
console.log(mal ? `${mal} MAL` : "TODO BIEN");
process.exit(mal ? 1 : 0);
