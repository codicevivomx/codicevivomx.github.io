// probar-dinamometro-molde.mjs — la copia del dinamómetro hecha con el molde: la práctica completa con el dedo (o el ratón, en PC), mirando que nada tape
// nada; y el dinamómetro de hoy en los mismos momentos y tamaños, para compararlos lado a lado. Con turno:
//   CARRIL=D node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-dinamometro-molde" "node plantilla/modelos/dinamometro-molde/fuentes/probar-dinamometro-molde.mjs <carpeta> [360,433,1366,1920] [molde,hoy]"
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), SALIDA = process.argv[2] || join(tmpdir(), "carril-D", "dinamometro-molde");
const ANCHOS = [[433, 961, true], [1366, 768, false], [360, 640, true], [1920, 1080, false]].filter(([a]) => !process.argv[3] || process.argv[3].split(",").includes(String(a))), QUE = (process.argv[4] || "molde,hoy").split(",");
let mal = 0; const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8071, gpu: true }), J = async (x) => JSON.parse(await A.evalua(`JSON.stringify(${x})`));
const hasta = async (c, ms, que) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(c).catch(() => false)) return true; await A.w(80); } ok(false, "no llegó: " + que); return false; };
const lleva = async (a, b, n = 14) => { await A.puntero("abajo", a[0], a[1]); for (let k = 1; k <= n; k++) { await A.puntero("mover", a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n); await A.w(16); } await A.puntero("arriba", b[0], b[1]); };

const cada = async (que, f) => { if (QUE.includes(que)) for (const a of ANCHOS) try { await f(a); } catch (e) { ok(false, `${que} · ${a[0]}: se cortó: ${String(e.message || e).slice(0, 200)}`); } };      // un tamaño que falla no se lleva a los demás
await cada("molde", async ([ancho, alto, movil]) => {
  console.log(`== con molde · ${ancho} × ${alto}`); const t0 = Date.now(); A.consola.length = 0;
  await A.abrir("interactivos/dinamometro-molde/index.html?calidad=alta", { ancho, alto, movil, dpr: movil ? 2 : 1, listo: "window.__pieza?.abierta === true" });
  const foto = (n) => A.foto(`molde-${ancho}-${n}.png`), paso = () => A.evalua("__pieza.motores.Tlamatini.id"), quieta = () => hasta("!__pieza.motores.Tlahcuilo.moviendo", 6000, "la cámara quieta");
  const centro = async (id) => { const r = await J(`(() => { const r = document.getElementById("${id}").getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`); return r; };
  /** lo que se ve: ningún texto fuera de la pantalla, cortado ni encima de otro */
  const revisa = async (donde) => { const r = await J(`(() => { const E = ["titulo","texto","ficha0","opciones","sigue","sigue2","barra"].map((i) => document.getElementById(i)).filter((e) => e && !e.hidden && !e.closest("[hidden]") && e.textContent.trim() && getComputedStyle(e.closest("#dice") || e).opacity > 0.5).map((e) => { const r = e.getBoundingClientRect(); return { i: e.id, x: r.left, y: r.top, d: r.right, b: r.bottom }; }), m = [];
      for (const a of E) { if (a.x < -1 || a.y < -1 || a.d > innerWidth + 1 || a.b > innerHeight + 1) m.push(a.i + " se sale"); for (const b of E) if (a.i < b.i && a.x < b.d - 1 && b.x < a.d - 1 && a.y < b.b - 1 && b.y < a.b - 1) m.push(a.i + " encima de " + b.i); }
      const F = document.getElementById("ficha0"), q = F.hidden ? null : F.getBoundingClientRect(); for (const t of document.querySelectorAll("#dibujo text, .pz-marcas text")) { const r = t.getBoundingClientRect(); if (q && r.left < q.right - 1 && q.left < r.right - 1 && r.top < q.bottom - 3 && q.top < r.bottom - 3) m.push("la lectura tapa «" + t.textContent + "»"); }
      for (const t of document.querySelectorAll("#dibujo text")) { const r = t.getBoundingClientRect(); if (r.left < 0 || r.right > innerWidth || r.bottom > innerHeight) m.push("«" + t.textContent + "» se sale"); if (parseFloat(t.getAttribute("font-size")) < 15) m.push("«" + t.textContent + "» muy chico"); }
      return m; })()`); ok(!r.length, `${donde}: nada tapa nada${r.length ? " — " + r.join("; ") : ""}`); };
  ok(!(await J("__pieza.revisar()")).length, "todo se entiende " + JSON.stringify(await J("__pieza.revisar()"))); await quieta(); await A.w(300); await foto("01-abre"); await revisa("al abrir");
  const meta = (id, a) => J(`(() => { const p = __pieza.motores.propio, q = p.px(p.base("${id}", "${a}")); return q; })()`);
  let c = await centro("mano"); await A.toque(c[0], c[1], 300); ok((await paso()) === "cuelga_aluminio" && /Arr[aá]stralo/.test(await A.evalua("texto.textContent")), "tocarlo sin moverlo dice qué hacer");
  await lleva(c, await meta("aluminio", "gancho")); ok(await A.evalua("__pieza.E.colgado") === "aluminio", "el aluminio cuelga"); await A.w(450); await foto("02-rebota");
  await hasta('__pieza.motores.Tlamatini.id === "predice_peso"', 15000, "la predicción"); await quieta(); await A.w(300); await foto("03-predice"); await revisa("al predecir");
  const y = (v) => J(`__pieza.motores.propio.enEscala("marca_peso", ${v}).der`); await lleva(await y(1), await y(1.4)); ok(Math.abs(await A.evalua("__pieza.E.marca_peso") - 1.4) < 0.11, `la marca queda en ${await A.evalua("__pieza.E.marca_peso")} N`);
  await hasta('__pieza.motores.Tlamatini.id === "cuelga_laton"', 3000, "colgar el latón"); await quieta(); await A.w(300); await foto("04-cambia"); await revisa("al cambiar"); await lleva(await centro("mano"), await meta("laton", "gancho")); ok(await A.evalua("__pieza.E.colgado") === "laton", "el latón cuelga y el aluminio regresa solo");
  await A.w(700); await foto("05-cae"); await hasta('__pieza.motores.Tlamatini.id === "compara_peso"', 15000, "la comparación"); await quieta(); await A.w(800); await foto("06-compara"); await revisa("al comparar"); ok(await A.evalua('!!document.querySelector(".pz-marcas .falta")'), "la flecha va de la marca a lo que pasó"); console.log("     ", await A.evalua('titulo.textContent + " · " + texto.textContent'));
  await hasta("!document.querySelector('#app[data-calma]')", 5000, "que regrese la interfaz"); await A.w(700); c = await centro("sigue"); await A.toque(c[0], c[1], 300); await quieta(); await A.w(300); await foto("07-masa"); await revisa("al elegir");
  c = await J('(() => { const r = document.querySelector("#opciones button").getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()'); await A.toque(c[0], c[1], 300); await quieta(); await A.w(300); await foto("08-al-platillo"); await revisa("al pasarlo"); await lleva(await centro("mano"), await meta("laton", "platillo"));
  await hasta('__pieza.motores.Tlamatini.id === "equilibra"', 8000, "la balanza"); await quieta(); await A.w(500); await foto("09-balanza"); await revisa("en la balanza");
  const desliza = async (id, a) => { const p = await J(`__pieza.motores.propio.enPesita("${id}")`), l = await A.evalua("__pieza.motores.propio.largoPx()"), m = await A.evalua(`__pieza.motores.propio.BRAZOS.${id}.max`), de = await A.evalua(`__pieza.E.${id}`); await lleva(p, [p[0] + (a - de) / m * l, p[1]]); await A.w(300); return A.evalua(`__pieza.E.${id}`); };
  ok(await desliza("jinete_500", 200) === 200, "la pesita de en medio encaja en 200"); await A.w(500); await foto("10-casi"); const fina = await desliza("jinete_10", 7.1); ok(Math.abs(fina - 7.1) < 0.25, `la fina queda en ${fina} g con el dedo`);
  if (await hasta('__pieza.motores.Tlamatini.id === "compara_masa"', 40000, "el equilibrio")) { await quieta(); await A.w(400); await foto("11-masa-compara"); await revisa("al comparar la masa"); c = await centro("sigue"); await A.toque(c[0], c[1], 300); await quieta(); await A.w(300); await foto("12-fin"); await revisa("al final");
    c = await centro("sigue"); await A.toque(c[0], c[1], 900); ok(await A.evalua("sigue.textContent") === "Guardado", "se guarda en el cuaderno"); await foto("13-guardado"); }
  ok(!A.consola.filter((x) => /ERROR|error|HTTP/.test(x)).length, "sin errores en la consola " + A.consola.slice(0, 3).join(" | ")); console.log(`     ${Math.round((Date.now() - t0) / 1000)} s`);
});
await cada("hoy", async ([ancho, alto, movil]) => {
  console.log(`== el de hoy · ${ancho} × ${alto}`); const foto = (n) => A.foto(`hoy-${ancho}-${n}.png`), D = "window.__dinamometro";
  await A.abrir("interactivos/dinamometro/index.html?calidad=alta&bienvenida=0", { ancho, alto, movil, dpr: movil ? 2 : 1, listo: `!!${D}` }); await A.w(600); await foto("01-abre"); await A.evalua('document.getElementById("empezar").click()'); await hasta(`${D}.listo()`, 40000, "el de hoy listo"); await A.w(2500); await foto("01b-empieza");
  await A.evalua('document.querySelector("#misterio button[value=investigar]")?.click()'); if (!(await A.evalua(`${D}.guia().activa`))) await A.evalua(`${D}.abrirGuia(true)`); await hasta(`${D}.quieto()`, 8000, "quieta"); await foto("02-guiame");
  await A.evalua(`(${D}.abrirGuia(false), ${D}.ponerEn("laton", "gancho"), ${D}.irA("dinamometro"), 1)`); await hasta(`${D}.quieto()`, 12000, "el disco quieto"); await A.w(300); await foto("03-lee-peso");
  await A.evalua(`(${D}.ponerEn("laton", "platillo"), ${D}.moverPesa("jinete_500", 200), ${D}.moverPesa("jinete_10", 7.1), ${D}.irA("balanza"), 1)`); await hasta(`${D}.quieto()`, 12000, "la aguja quieta"); await A.w(300); await foto("04-lee-masa");
});
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); A.cerrar(); process.exit(mal ? 1 : 0);
