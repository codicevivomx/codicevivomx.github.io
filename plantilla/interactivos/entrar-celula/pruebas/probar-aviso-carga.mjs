// Cuando algo no carga: si faltó un archivo, lo dice y «Intentar otra vez» de verdad reintenta; si no hay 3D, el aviso de siempre; tras la falla
// nada truena con la calidad, al girar el celular o al volver a la página; y el primer error queda en el aviso técnico.
//   turno.mjs "probar-aviso-carga" "node plantilla/interactivos/entrar-celula/pruebas/probar-aviso-carga.mjs <carpeta> [otra carpeta plantilla/]"      (cerca de 1 min)
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
const [, , SAL, RAIZ] = process.argv; let mal = 0;
const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const A = await arrancar({ raiz: RAIZ ? resolve(RAIZ) : fileURLToPath(new URL("../../../", import.meta.url)), salida: SAL, puerto: 8082, gpu: true });
const j = async (/** @type {string} */ x) => JSON.parse(await A.evalua(`JSON.stringify(${x})`));
const hasta = async (/** @type {string} */ c, ms = 15000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(c).catch(() => false)) return true; await A.w(100); } return false; };
const bloquear = (/** @type {string[]} */ ...urls) => A.cdp("Network.setBlockedURLs", { urls });
const tocar = async (/** @type {string} */ sel) => { const r = await j(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e || !e.getClientRects().length) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`); if (r) await A.toque(r[0], r[1], 200); return !!r; };
const ve = () => j(`({ dice: document.getElementById("haz").textContent, boton: document.getElementById("b-haz").getClientRects().length ? document.getElementById("b-haz").textContent.trim() : "", practica: [...document.querySelectorAll("a")].some((a) => a.textContent === "Ir a la práctica" && a.getClientRects().length), errores: window.__avisosError || [], aviso: document.getElementById("aviso-error")?.textContent || "", etapa: __entrar.estado().etapa, nivel: __entrar.estado().nivel })`);
const abrir = async (/** @type {number} */ ancho, /** @type {number} */ alto) => { await A.abrir("interactivos/entrar-celula/index.html?calidad=alta", { ancho, alto, dpr: 2, listo: "!!window.__entrar" }); await A.evalua("window.__avisosError?.splice(0), true"); };
const fallo = () => hasta(`!/^Entra a una/.test(document.getElementById("haz").textContent) && !document.getElementById("b-haz").hasAttribute("aria-busy")`);
await A.cdp("Network.setCacheDisabled", { cacheDisabled: true });
try {
  for (const [que, url, archivo, ancho, alto] of /** @type {[string, string, string, number, number][]} */ ([["sin el .glb", "*microscopio-ligera.glb*", "microscopio-ligera.glb", 360, 640], ["sin la foto", "*campo-1*.webp*", "campo-1", 433, 961]])) {
    const n = `${ancho} · ${que}`; await bloquear(url); await abrir(ancho, alto);
    await tocar("#b-haz"); ok(await fallo(), `${n}: la falla se avisa`); await A.w(300);
    let s = await ve(); await A.foto(`falla-${ancho}.png`);
    ok(/^No se pudo cargar\. Revisa tu internet/.test(s.dice) && s.boton === "Intentar otra vez" && !s.practica, `${n}: dice «${s.dice}» con el botón «${s.boton}»`);
    ok(s.errores[0]?.includes(archivo), `${n}: el primer error queda anotado (${s.errores[0] || "nada"})`);
    // Ajustes: cambiar la calidad, girar el celular y volver a la página
    const antes = s.nivel, n0 = s.errores.length; await A.evalua(`document.getElementById("d-datos").showModal(), true`); await A.w(200);
    const ofrece = await j(`document.getElementById("calidad").getClientRects().length > 0`);
    await A.evalua(`(() => { for (const x of ["ligera", "deluxe", "alta", "ligera"]) document.querySelector('[data-nivel="' + x + '"]').click(); document.getElementById("d-datos").close(); dispatchEvent(new Event("resize")); document.dispatchEvent(new Event("visibilitychange")); return true; })()`); await A.w(500);
    s = await ve(); ok(!ofrece && s.nivel === antes && s.errores.length === n0, `${n}: tras la falla la calidad no se ofrece ni cambia, y nada truena (${antes} → ${s.nivel}; ${s.errores.slice(n0).join(" | ") || "sin errores"})`);
    // si después falla otra cosa, el aviso técnico enseña también la primera
    await A.evalua(`setTimeout(() => { throw new Error("otra falla"); }, 0), true`); await A.w(300);
    s = await ve(); ok(s.aviso.includes(archivo) && s.aviso.includes("otra falla"), `${n}: el aviso técnico trae el primer error y el que vino después`);
    await A.foto(`tecnico-${ancho}.png`); await A.evalua(`document.querySelector("#aviso-error button")?.click(), true`);
    // reintentar: primero todavía sin red, luego con ella
    if (await tocar("#b-haz")) { await A.w(1500); await fallo(); s = await ve(); ok(s.boton === "Intentar otra vez", `${n}: si sigue sin cargar, lo vuelve a decir`); }
    await bloquear(); const t = await tocar("#b-haz");
    ok(t && await hasta(`__entrar.estado().etapa === "viaje"`, 20000), `${n}: con la red de vuelta, «Intentar otra vez» abre el microscopio`); await A.w(900); await A.foto(`reintento-${ancho}.png`);
    if ((await ve()).etapa === "viaje") { await A.evalua(`document.querySelector('[data-nivel="ligera"]').click(), true`); await A.w(500); s = await ve(); ok(s.nivel === "ligera" && await j(`document.getElementById("calidad").style.display !== "none"`), `${n}: ya abierto, la calidad sí cambia`); }
  }
  for (const [que, hay] of /** @type {[string, boolean][]} */ ([["con la práctica publicada", true], ["sin la práctica", false]])) {
    await bloquear(...(hay ? [] : ["*sub-celula-vegetal/c/*"])); await abrir(433, 961);
    await A.evalua(`(() => { HTMLCanvasElement.prototype.getContext = () => null; return true; })()`); await tocar("#b-haz"); await fallo(); await A.w(300);
    const s = await ve(); await A.foto(`sin-3d-${hay ? "con" : "sin"}-practica.png`);
    ok(/^Este aparato no pudo abrir el 3D\./.test(s.dice) && !s.boton && s.practica === hay && /práctica/.test(s.dice) === hay, `sin 3D, ${que}: «${s.dice}» · «Ir a la práctica» ${s.practica ? "sale" : "no sale"}`);
  }
} catch (err) { ok(false, "la prueba tronó: " + /** @type {Error} */ (err).message); } finally { await A.cerrar(); }
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exitCode = mal ? 1 : 0;
