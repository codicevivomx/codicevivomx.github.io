// Guíame, paso «tubos», en la vista normal del celular: los dos tubos quedan fuera de la tarjeta, dentro del lienzo y responden al dedo,
// y la flecha cae sobre ellos y no sobre un texto. Se llega haciendo los pasos de antes, y al final se toca de verdad.
//   node plantilla/interactivos/estereoscopio/pruebas/captura-tubos.mjs <carpeta> [360x640,433x961] [fuente]      (con turno: abre Chrome; cerca de 1 min)
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const TAM = (process.argv[3] || "360x640,360x740,360x800,390x844,433x961").split(",").map((t) => t.split("x").map(Number)), FUENTE = process.argv[4] === "fuente" ? "&fuente" : "";
const A = await arrancar({ raiz: join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), salida: process.argv[2], puerto: 8063, gpu: true }); let mal = 0;
const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const hasta = async (c, ms = 15000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await A.evalua(c)) return true; } catch { /* cambia la página */ } await A.w(100); } ok(false, "no llegó: " + c); return false; };
const quieta = async () => { await hasta("!__estereo.viajando()"); let a = ""; for (let i = 0; i < 40; i++) { const b = await A.evalua("JSON.stringify([__estereo.cam(), __estereo.camaraKit().marco()])"); if (a === b) return; a = b; await A.w(200); } ok(false, "la cámara no se quedó quieta"); };
const MIDE = `(() => { const r = (s) => { const e = document.querySelector(s); if (!e || !e.getClientRects().length) return null; const q = e.getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom].map(Math.round); };
  const caja = __estereo.tubosEnPantalla(), V = __estereo.aLaVista(), L = r("#lienzo canvas"), libres = [0, 0], en = [0, 0];
  for (let y = L[1] + 2; y < L[3]; y += 4) for (let x = L[0] + 2; x < L[2]; x += 4) { if (__estereo.controlDeNodo(x, y) !== "tubos") continue; const k = x < (caja.x[0] + caja.x[1]) / 2 ? 0 : 1; en[k]++; if (document.elementFromPoint(x, y)?.tagName === "CANVAS") libres[k]++; }
  const f = document.querySelector(".kit-senal").getBoundingClientRect(), tapa = [...document.querySelectorAll("#pasos, .barra, #vistas, .acciones, #pista")].filter((e) => { const q = e.getBoundingClientRect(); return q.width && e.checkVisibility() && f.left < q.right && f.right > q.left && f.top < q.bottom && f.bottom > q.top; }).map((e) => e.id || e.className);
  return JSON.stringify({ L, tarjeta: r("#pasos"), vistas: r("#vistas"), acciones: r(".acciones"), pista: r("#pista"), x: caja.x.map(Math.round), y: caja.y?.map(Math.round), V, flecha: [f.left, f.top, f.right, f.bottom].map(Math.round), tapa, puntos: en, libres, marco: __estereo.camaraKit().marco(), d: caja.distancia }); })()`;
try {
  for (const [ancho, alto] of TAM) {
    const n = `${ancho} × ${alto}`;
    await A.abrir(`interactivos/estereoscopio/index.html?captura=1${FUENTE}`, { ancho, alto, dpr: 2, listo: "!!window.__estereo" });
    await A.evalua(`document.getElementById("empezar").click()`);
    if (!await hasta("__estereo.listo()", 20000)) continue;
    await A.evalua(`document.querySelectorAll(".kit-bienvenida").forEach((x) => x.remove()); document.querySelectorAll("dialog[open]").forEach((d) => d.close()); Object.assign(__estereo.E, { placa: "blanca", ipd: 72 }); __estereo.abrirGuia(true); __estereo.luz("arriba", true); __estereo.cambio()`);
    if (!await hasta(`__estereo.paso()?.id === "tubos"`)) continue;
    await A.w(900); await quieta(); await A.foto(`tubos-${ancho}x${alto}.png`);
    const m = JSON.parse(await A.evalua(MIDE)); if (process.env.DATOS) console.log(n, JSON.stringify(m));
    ok(m.x[0] >= m.L[0] && m.x[1] <= m.L[2], `${n} · los dos tubos enteros a lo ancho (${m.x} de ${m.L[0]}–${m.L[2]})`);
    ok(Math.min(...m.puntos) > 20 && m.libres.every((k, i) => k >= m.puntos[i] * 0.9), `${n} · nada tapa los tubos (libres ${m.libres} de ${m.puntos} puntos)`);
    ok(m.V?.dentro && m.V.tocable && m.V.libre && m.V.flecha === true, `${n} · el tubo señalado se puede tocar y la flecha está sobre él`);
    ok(!m.tapa.length, `${n} · la flecha no cae sobre ningún texto ${m.tapa}`);
    await A.toque(m.V.x, m.V.y);
    ok(await A.evalua(`__estereo.E.modo === "ocular"`), `${n} · al tocar el tubo se mira por los oculares`);
  }
} finally { const e = A.consola.filter((x) => !/favicon/.test(x)); if (e.length) { mal++; console.log("consola:", JSON.stringify(e).slice(0, 900)); } await A.cerrar(); }
console.log(mal ? `MAL: ${mal}` : "TODO BIEN");
process.exitCode = mal ? 1 : 0;
