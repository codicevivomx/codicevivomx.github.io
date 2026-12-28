// El botón que guarda la hoja, en el molde: «Guardando…» y solo «Guardado» cuando la hoja ya está en el cuaderno; si falla, lo dice y deja intentar otra vez.
// En Chrome, con el último paso del dinamómetro del molde y el cuaderno de verdad. Fallas de verdad: el aparato lleno y un cuaderno que tarda.
//   uso, con turno: node probar-guardar-molde.mjs [carpeta de capturas] [433,360,1366]
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), A = await arrancar({ raiz: RAIZ, salida: process.argv[2] || join(tmpdir(), "carril-D", "guardar-molde"), puerto: 8057, gpu: true });
const TAM = /** @type {[number, number, boolean][]} */ ([[433, 880, true], [360, 640, true], [1366, 768, false]]).filter(([a]) => !process.argv[3] || process.argv[3].split(",").includes(String(a)));
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const M = "__pieza.motores", J = async (/** @type {string} */ x) => JSON.parse(await A.evalua(`JSON.stringify(${x})`)), hojas = () => A.evalua(`${M}.Amatl.C.paginas().then((p) => p.filter((x) => x.tipo === "medicion").length)`);
const ve = () => J(`(() => { const b = document.getElementById("sigue"), r = b.getBoundingClientRect(), c = getComputedStyle(b); return { dice: b.textContent, fondo: c.backgroundColor, apagado: b.disabled, x: r.x + r.width / 2, y: r.y + r.height / 2, dentro: r.right <= innerWidth && r.bottom <= innerHeight, cabe: b.scrollWidth <= b.clientWidth, titulo: titulo.textContent, texto: texto.textContent }; })()`);
const hasta = async (/** @type {string} */ t, ms = 6000) => { const t0 = Date.now(); let v = await ve(); while (v.dice !== t && Date.now() - t0 < ms) { await A.w(40); v = await ve(); } return v; };
const toca = async () => { const v = await ve(); await A.toque(v.x, v.y); };
/** apunta, cada 10 ms, lo que dice el botón y si la hoja ya está en el cuaderno: «Guardado» nunca puede ir antes */
const vigila = () => A.evalua(`(() => { const n0 = window.__n0; window.__antes = 0; window.__dijo = []; clearInterval(window.__v); window.__v = setInterval(async () => { const t = document.getElementById("sigue").textContent; if (__dijo.at(-1) !== t) __dijo.push(t); if (t === "Guardado" && !window.__llego) __antes++; }, 10); return n0 ?? 0; })()`);
const fin = async () => { await A.evalua(`(${M}.Tlamatini.irA("fin"), 1)`); await A.w(900); };
try {
  for (const [ancho, alto, movil] of TAM) try {
    console.log(`== ${ancho}`); A.consola.length = 0; const foto = (/** @type {string} */ n) => A.foto(`${ancho}-${n}.png`);
    await A.abrir("interactivos/dinamometro-molde/index.html?calidad=ligera&seguir=0", { ancho, alto, movil, listo: "window.__pieza?.abierta === true" }); await fin();
    // el cuaderno de verdad, con el disco detrás de una puerta que la prueba abre
    await A.evalua(`(() => { const P = IDBObjectStore.prototype, put = P.put, C = ${M}.Amatl.C, g = C.guardar; window.__modo = ""; window.__llego = false;
      P.put = function (...a) { if (window.__modo === "lleno") throw new DOMException("lleno", "QuotaExceededError"); return put.apply(this, a); };
      C.guardar = async (h) => { if (window.__modo === "tarda") await new Promise((r) => { window.__abre = r; }); const p = await g(h); if (p) window.__llego = true; return p; }; return 1; })()`);
    const n0 = await hojas(), antes = await ve(); ok(antes.dice === "Guardar en mi cuaderno", `antes de tocar: «${antes.dice}»`);

    await A.evalua('(window.__modo = "tarda", 1)'); await vigila(); await toca(); await A.w(700); let v = await ve(); await foto("1-guardando");
    ok(v.dice === "Guardando…" && await hojas() === n0, `mientras no llega dice «${v.dice}»`); ok(v.fondo !== "rgb(47, 75, 255)" && v.fondo !== "rgb(12, 58, 42)" && v.dentro && v.cabe, `ni azul ni verde, y cabe (${v.fondo})`);
    await toca(); await toca(); await A.evalua('(window.__modo = "", window.__abre?.(), 1)'); v = await hasta("Guardado"); await foto("2-guardado");
    ok(v.dice === "Guardado" && v.apagado && await hojas() === n0 + 1, `ya en el cuaderno dice «${v.dice}», y es una sola hoja aunque se toque tres veces (${await hojas() - n0})`); ok(await A.evalua("__antes") === 0, `nunca dijo «Guardado» antes de llegar (${(await J("__dijo")).join(" → ")})`);

    await A.evalua(`(${M}.Tlamatini.otraVez(), window.__llego = false, window.__modo = "lleno", 1)`); await A.w(300); await fin(); v = await ve(); ok(v.dice === "Guardar en mi cuaderno", "«Otra vez» deja guardar otra hoja");
    await vigila(); await toca(); v = await hasta("Volver a guardar"); await A.w(3600); v = await ve(); await foto("3-fallo");
    ok(v.dice === "Volver a guardar" && !v.apagado && v.titulo === "Tu hoja no se guardó" && /No cupo/.test(v.texto) && v.dentro && v.cabe, `con el aparato lleno lo dice, y se queda dicho: «${v.titulo}. ${v.texto}»`); ok(await A.evalua('!document.querySelector("#barra [data-guardo]")'), "y el botón del cuaderno no se queda en verde"); ok(await hojas() === n0 + 1 && await A.evalua("__antes") === 0, "sin hoja nueva y sin haber dicho «Guardado»");
    await A.evalua('(window.__modo = "", 1)'); await toca(); v = await hasta("Guardado"); ok(v.dice === "Guardado" && await hojas() === n0 + 2 && v.titulo === antes.titulo, "al intentar otra vez sí se guarda, y regresa el texto del paso");

    await A.evalua(`(${M}.Tlamatini.otraVez(), 1)`); await A.w(300); await fin();
    if (ancho === 433) {      // tarda más de 10 s: se dice; si al final llega, se nota solo, y no quedan dos
      await A.evalua('(window.__modo = "tarda", 1)'); await toca(); v = await hasta("Volver a guardar", 13000); ok(v.dice === "Volver a guardar" && /tardando/.test(v.texto), `si tarda más de 10 s lo dice: «${v.texto}»`);
      await toca(); await A.w(300); await A.evalua('(window.__modo = "", window.__abre?.(), 1)'); v = await hasta("Guardado"); await A.w(500); ok(v.dice === "Guardado" && await hojas() === n0 + 3, `al llegar dice «Guardado» y hay una sola (${await hojas() - n0 - 2})`);
    }
    const ruido = A.consola.filter((l) => /error|HTTP|RED/i.test(String(l)) && !/QuotaExceeded|lleno/.test(String(l))); ok(!ruido.length, `consola limpia ${ruido.slice(0, 3).join(" | ").slice(0, 300)}`);
  } catch (err) { ok(false, `${ancho} se cortó: ${err}`); await A.foto(`${ancho}-falla.png`); }
} finally { A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
