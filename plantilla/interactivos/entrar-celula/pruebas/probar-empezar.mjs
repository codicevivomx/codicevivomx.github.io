// «Empezar»: se ve la ruedita, y tocar dos veces seguidas no abre dos veces ni se brinca el primer paso.
//   turno.mjs "probar-empezar" "node plantilla/interactivos/entrar-celula/pruebas/probar-empezar.mjs <carpeta> [360,1366]"
import { fileURLToPath } from "node:url";
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
const [, , SAL, ANCHOS = "360,1366"] = process.argv; let mal = 0;
const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
for (const ancho of ANCHOS.split(",").map(Number)) for (const [caso, pausas] of /** @type {[string, number[]][]} */ ([["dos toques seguidos", [60]], ["toques mientras carga", [350, 500, 500]]])) {
  const movil = ancho < 900, A = await arrancar({ raiz: fileURLToPath(new URL("../../../", import.meta.url)), salida: SAL, puerto: 8081, gpu: true });
  await A.abrir("interactivos/entrar-celula/index.html?calidad=alta", { ancho, alto: movil ? 640 : 768, dpr: movil ? 3 : 1, movil, listo: "!!window.__entrar" }); await A.w(500);
  // cuántas veces se crea el 3D y qué se vio en el botón mientras cargaba
  await A.evalua(`(() => { window.__n = { gl: 0, ruedita: 0, cuadros: 0, gris: 0 }; const c = document.getElementById("lienzo"), f = c.getContext.bind(c); let g = null; c.getContext = (...a) => { const r = f(...a); if (r && r !== g) { g = r; __n.gl++; } return r; };
    const b = document.getElementById("b-haz"), mira = () => { if (b.getAttribute("aria-busy") === "true") { __n.cuadros++; const s = getComputedStyle(b, "::before"); if (s.display !== "none" && parseFloat(s.width) > 10) __n.ruedita++; if (b.disabled) __n.gris++; } requestAnimationFrame(mira); }; mira(); return true; })()`);
  const [x, y] = JSON.parse(await A.evalua(`(() => { const r = document.getElementById("b-haz").getBoundingClientRect(); return JSON.stringify([r.x + r.width / 2, r.y + r.height / 2]); })()`));
  await A.toque(x, y, 0); if (caso[0] === "d") await A.foto(`empezar-${ancho}.png`).catch(() => {});
  for (const p of pausas) { await A.w(p); if ((await A.evalua("__entrar.estado().etapa")) === "portada") await A.toque(x, y, 0); }
  let e = "portada"; for (let k = 0; k < 120 && e === "portada"; k++) { await A.w(150); e = await A.evalua("__entrar.estado().etapa"); }
  await A.w(1500); const s = JSON.parse(await A.evalua("JSON.stringify([__entrar.estado(), __n, document.getElementById('b-haz').textContent, document.getElementById('b-haz').hasAttribute('aria-busy')])"));
  ok(s[1].cuadros > 0 && s[1].ruedita === s[1].cuadros && !s[1].gris, `${ancho} · ${caso}: la ruedita se ve todo el tiempo que carga (${s[1].ruedita} de ${s[1].cuadros} cuadros)`);
  ok(s[1].gl === 1 && s[0].etapa === "viaje" && !(s[0].p > 0.02) && !s[3], `${ancho} · ${caso}: se abre una sola vez y espera en el primer paso (${s[1].gl} vez, ${s[0].etapa}, p ${s[0].p}, «${s[2]}»)`);
  ok(!A.consola.length, "consola limpia " + A.consola.slice(0, 3).join(" | ")); await A.cerrar();
}
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exitCode = mal ? 1 : 0;
