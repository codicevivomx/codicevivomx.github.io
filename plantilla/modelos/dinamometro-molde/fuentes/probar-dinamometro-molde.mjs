// probar-dinamometro-molde.mjs — la copia del dinamómetro hecha con el molde: la práctica completa con el dedo (o el ratón, en PC), mirando que nada tape
// nada: leer la escala (bien y mal), olvidar el cero, colgar de más y acercarse con dos dedos. Con «hoy», el dinamómetro de hoy para comparar. Con turno:
//   CARRIL=D node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-dinamometro-molde" "node plantilla/modelos/dinamometro-molde/fuentes/probar-dinamometro-molde.mjs <carpeta> [360,433,1366,1920] [molde,hoy]"
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), SALIDA = process.argv[2] || join(tmpdir(), "carril-D", "dinamometro-molde");
const ANCHOS = [[360, 640, true], [1366, 768, false], [1920, 1080, false], [433, 961, true]].filter(([a]) => !process.argv[3] || process.argv[3].split(",").includes(String(a))), QUE = (process.argv[4] || "molde").split(",");
let mal = 0; const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8071, gpu: true }), J = async (x) => JSON.parse(await A.evalua(`JSON.stringify(${x})`));
const hasta = async (c, ms, que) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(c).catch(() => false)) return true; await A.w(80); } ok(false, "no llegó: " + que); return false; };
const lleva = async (a, b, n = 14) => { await A.puntero("abajo", a[0], a[1]); for (let k = 1; k <= n; k++) { await A.puntero("mover", a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n); await A.w(16); } await A.puntero("arriba", b[0], b[1]); };

const cada = async (que, f) => { if (QUE.includes(que)) for (const a of ANCHOS) try { await f(a); } catch (e) { ok(false, `${que} · ${a[0]}: se cortó: ${String(e.message || e).slice(0, 200)}`); } };      // un tamaño que falla no se lleva a los demás
await cada("molde", async ([ancho, alto, movil]) => {
  console.log(`== con molde · ${ancho} × ${alto}`); const t0 = Date.now(); A.consola.length = 0;
  // lo que se lleva va bajo el dedo y nada lo tapa, en todo el camino
  const camino = async (a, b, cual, n = 12) => { await A.puntero("abajo", a[0], a[1]); const mal = []; let lejos = 0; for (let k = 1; k <= n; k++) { await A.puntero("mover", a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n); await A.w(90); const t = await J("__pieza.motores.propio.tapan()"); if (!t) { mal.push(k + ": no se lleva nada"); continue; } if (t.tapan.length) mal.push(k + ": " + t.tapan.join(", ")); lejos = Math.max(lejos, t.lejos); if (k === 9) await foto(cual + "-en-camino"); } ok(!mal.length, "nada tapa lo que se lleva" + (mal.length ? " — " + mal.join(" · ") : "")); ok(lejos < 4, "va bajo el dedo (a " + lejos.toFixed(1) + " px)"); await A.puntero("arriba", b[0], b[1]); };
  await A.abrir("interactivos/dinamometro-molde/index.html?calidad=alta", { ancho, alto, movil, dpr: movil ? 2 : 1, listo: "window.__pieza?.abierta === true" });
  // si un toque se pierde, aquí se ve qué le llegó a la página
  await A.evalua(`(window.__toques = [], ["pointerdown", "pointerup", "pointercancel", "click", "touchstart", "touchend", "touchcancel", "contextmenu"].forEach((t) => addEventListener(t, (e) => { __toques.push([Math.round(performance.now()), t, e.target.id || e.target.className || e.target.tagName].join(" ")); if (__toques.length > 24) __toques.shift(); }, true)), 1)`);
  const foto = (n) => A.foto(`molde-${ancho}-${n}.png`), paso = () => A.evalua("__pieza.motores.Tlamatini.id"), quieta = () => hasta("!__pieza.motores.Tlahcuilo.moviendo", 6000, "la cámara quieta");
  const centro = async (id) => { const r = await J(`(() => { const r = document.getElementById("${id}").getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`); return r; };
  /** lo que se ve: ningún texto fuera de la pantalla, cortado ni encima de otro */
  const revisa = async (donde) => { const r = await J(`(() => { const E = ["titulo","texto","ficha0","opciones","lector","sigue","sigue2","barra"].map((i) => document.getElementById(i)).filter((e) => e && !e.hidden && !e.closest("[hidden]") && e.textContent.trim() && getComputedStyle(e.closest("#dice") || e).opacity > 0.5).map((e) => { const r = e.getBoundingClientRect(); return { i: e.id, x: r.left, y: r.top, d: r.right, b: r.bottom }; }), m = [];
      for (const a of E) { if (a.x < -1 || a.y < -1 || a.d > innerWidth + 1 || a.b > innerHeight + 1) m.push(a.i + " se sale"); for (const b of E) if (a.i < b.i && a.x < b.d - 1 && b.x < a.d - 1 && a.y < b.b - 1 && b.y < a.b - 1) m.push(a.i + " encima de " + b.i); }
      const F = document.getElementById("ficha0"), q = F.hidden ? null : F.getBoundingClientRect(); for (const t of document.querySelectorAll("#dibujo text, .pz-marcas text")) { const r = t.getBoundingClientRect(); if (q && r.left < q.right - 1 && q.left < r.right - 1 && r.top < q.bottom - 3 && q.top < r.bottom - 3) m.push("la lectura tapa «" + t.textContent + "»"); }
      for (const t of document.querySelectorAll("#dibujo text")) { const r = t.getBoundingClientRect(); if (r.left < 0 || r.right > innerWidth || r.bottom > innerHeight) m.push("«" + t.textContent + "» se sale"); if (parseFloat(t.getAttribute("font-size")) < 15) m.push("«" + t.textContent + "» muy chico"); }
      return m; })()`); ok(!r.length, `${donde}: nada tapa nada${r.length ? " — " + r.join("; ") : ""}`); };
  const meta = (id, a) => J(`(() => { const p = __pieza.motores.propio; return p.px(p.base("${id}", "${a}")); })()`), E = (k) => J("__pieza.estado()." + k), boton = async (id, ms = 300) => { const c = await centro(id); await A.toque(c[0], c[1], ms); };
  const llega = (id, ms = 15000) => hasta(`__pieza.motores.Tlamatini.id === "${id}"`, ms, "el paso " + id), olvida = ancho === 433 || ancho === 1366, pasarse = ancho === 433 || ancho === 1920;
  const mira = async (n, donde) => { await quieta(); await A.w(350); await foto(n); await revisa(donde); };
  /** la tuerca, a jalones cortos como con el pulgar */
  const alCero = async () => { const mm = () => A.evalua("+__pieza.E.cero_mm.toFixed(2) + 0"); for (let k = 0; k < 8 && Math.abs(await mm()) > 0.4; k++) { const c = await centro("tuerca"), v = await mm(), u = await A.evalua("parseFloat(getComputedStyle(app).getPropertyValue('--e')) || 1"), d = Math.max(-110, Math.min(110, -v * 38 * u)); await lleva([c[0] - d / 2, c[1]], [c[0] + d / 2, c[1]], 10); await A.w(120); } ok(Math.abs(await mm()) <= 1, "la tuerca deja el disco en 0 (" + await mm() + " mm)"); };
  /** pone un número en la cinta: la gira con el dedo y afina con los botones */
  const pone = async (v) => {
    const L = "__pieza.motores.lectura.lee", id = await A.evalua(L + ".control"), div = await A.evalua(L + ".division"), u = await A.evalua("Math.min(16, Math.max(9, 900 / ((__pieza.datos.variables.find((x) => x.id === " + L + ".control).max) / " + L + ".division))) * (parseFloat(getComputedStyle(app).getPropertyValue('--e')) || 1)");
    const r = await J('(() => { const r = document.querySelector(".pz-lee-cinta").getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, r.width]; })()');
    for (let k = 0; k < 9; k++) { const d = (v - await A.evalua("__pieza.E." + id)) / div * u; if (Math.abs(d) < u * 1.5) break; const m = Math.max(-r[2] * 0.7, Math.min(r[2] * 0.7, d)); await lleva([r[0] + m / 2, r[1]], [r[0] - m / 2, r[1]], 10); await A.w(80); }
    for (let k = 0; k < 6; k++) { const q = Math.round((v - await A.evalua("__pieza.E." + id)) / div); if (!q) break; const b = await J('(() => { const r = document.querySelectorAll(".pz-lee-boton")[' + (q > 0 ? 1 : 0) + '].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()'); await A.toque(b[0], b[1], 80); }
    ok(Math.abs(await A.evalua("__pieza.E." + id) - v) < div / 10, "la cinta queda en " + v);
  };
  const lee = async (n, que, valor, unidad) => {
    await quieta(); await A.w(300); await foto(n + "-lee"); await revisa("al leer " + que); const real = await E(valor), bien = Math.round(real * 10) / 10, escrito = await A.evalua('[titulo, texto, document.getElementById("dibujo"), document.querySelector(".pz-lectura")].map((x) => x.textContent).join(" ")');
    ok(!escrito.includes(bien.toFixed(1)) && await A.evalua("document.getElementById('ficha0').hidden"), "no dice el número antes (" + real.toFixed(2) + " " + unidad + ")"); return bien;
  };
  ok(!(await J("__pieza.revisar()")).length, "todo se entiende " + JSON.stringify(await J("__pieza.revisar()"))); await mira("01-abre", "al abrir"); await boton("sigue");
  await llega("cero"); await mira("02-cero", "en el cero"); if (!olvida) { await alCero(); await A.w(200); await foto("02b-cero-listo"); } await boton("sigue");
  await llega("cuelga_aluminio"); await mira("03-colgar", "al colgar");
  if (pasarse) {
    await lleva(await centro("mano2"), await meta("pesa_1kg", "gancho")); ok(await A.evalua("__pieza.E.colgado") === "pesa_1kg", "la pesa de 1 kg cuelga"); await A.w(700); await foto("03b-pesa"); await llega("quita_pesa"); await mira("03c-se-paso", "al pasarse"); ok(await E("disco_topa") > 0, "el disco topó");
    { const c = await centro("mano"); await A.puntero("abajo", c[0], c[1]); for (let k = 1; k <= 8; k++) { await A.puntero("mover", c[0] + k * 6, c[1] - k * 2); await A.w(16); } await A.w(900); ok(await E("marca_N") < 1 && (await paso()) === "quita_pesa", "con la pesa en la mano, el resorte ya se encogió (" + (await E("marca_N")).toFixed(2) + " N)"); await foto("03c2-en-la-mano"); const m = await meta("pesa_1kg", "mesa"); for (let k = 1; k <= 12; k++) { await A.puntero("mover", c[0] + 48 + (m[0] - c[0] - 48) * k / 12, c[1] - 16 + (m[1] - c[1] + 16) * k / 12); await A.w(16); } await A.puntero("arriba", m[0], m[1]); } await llega("arregla_cero"); await mira("03d-ya-no-regresa", "sin regresar al 0"); ok(await A.evalua("__pieza.E.cero_mm") > 3, "el resorte quedó estirado"); await alCero(); await llega("cuelga_aluminio"); await quieta(); await A.w(300); if (olvida) await A.evalua('__pieza.poner("cero_mm", 6)');      // para ver también el cero olvidado
  }
  let c = await centro("mano"); await A.toque(c[0], c[1], 300); ok((await paso()) === "cuelga_aluminio" && /Arr[aá]stralo/.test(await A.evalua("texto.textContent")), "tocarlo sin moverlo dice qué hacer");
  await camino(c, await meta("aluminio", "gancho"), "03e"); ok(await A.evalua("__pieza.E.colgado") === "aluminio", "el aluminio cuelga"); await A.w(450); await foto("04-rebota"); await llega("lee_aluminio");
  let v = await lee("05", "el aluminio", "marca_N", "N"); const raya = await J('(() => { const f = __pieza.motores.propio.enEscala; return f("leo_N", 1.1).der[1] - f("leo_N", 1).der[1]; })()'); ok(raya >= (ancho === 360 ? 12 : 18), "cada rayita mide " + raya.toFixed(1) + " px");
  if (olvida) {
    if (ancho === 433) {
      const z = await J("(() => { const h = __pieza.motores.Tlahcuilo.hueco(); return [h.x + h.w / 2, h.y + h.h / 2]; })()"); await A.pellizco(z[0], z[1], 90, 220); await A.w(300); ok(await A.evalua("__pieza.motores.Tlahcuilo.LUPA.L.k") > 1.8, "con dos dedos se acerca (×" + (await A.evalua("__pieza.motores.Tlahcuilo.LUPA.L.k")).toFixed(1) + ")"); await foto("05b-dos-dedos"); ok(await A.evalua("__pieza.E.colgado") === "aluminio", "acercarse no mueve nada");
    }
    await pone(+(v + 0.4).toFixed(1)); await boton("sigue", 700); ok(/más abajo/.test(await A.evalua("titulo.textContent")), "si no coincide, dice dónde quedó: " + await A.evalua('titulo.textContent + " · " + texto.textContent')); await foto("06-no-coincide"); await revisa("al no coincidir");
    await pone(+(v + 2).toFixed(1)); await boton("sigue", 1600); await mira("06b-lejos", "al quedar lejos"); ok(await A.evalua('!!document.querySelector(".pz-lectura .real") && !!document.querySelector(".pz-lectura .banda")'), "se ven las dos marcas"); await pone(+(v + 0.2).toFixed(1)); await mira("06c-con-la-cinta", "con la marca viva");
  }
  await pone(v); await boton("sigue", 600); ok(await A.evalua("__pieza.motores.lectura.estado_") === "bien", "la acepta: " + await A.evalua('titulo.textContent + " · " + texto.textContent')); await foto("07-bien");
  if (olvida) {
    await llega("quita_aluminio", 6000); await mira("08-quita", "al regresarlo"); await lleva(await centro("mano"), await meta("aluminio", "mesa")); await llega("descubre_cero"); await mira("08b-descubre", "al descubrir el cero"); ok(await E("marca_N") > 0.2, "sin nada, marca " + (await E("marca_N")).toFixed(2) + " N"); await alCero(); await A.w(300); await foto("08c-en-cero");
    await llega("cuelga_aluminio"); await quieta(); await A.w(200); await lleva(await centro("mano"), await meta("aluminio", "gancho")); await llega("lee_aluminio"); const antes = v; v = await lee("09", "el aluminio otra vez", "marca_N", "N"); ok(v < antes, "ahora marca menos: " + v + " y no " + antes); await pone(v); await boton("sigue", 400);
  }
  await llega("predice_peso", 6000); await mira("10-predice", "al predecir");
  const y = (q) => J("__pieza.motores.propio.enEscala('marca_peso', " + q + ").der"); await lleva(await y(1), await y(1.4)); ok(Math.abs(await A.evalua("__pieza.E.marca_peso") - 1.4) < 0.11, "la marca queda en " + await A.evalua("__pieza.E.marca_peso") + " N");
  await llega("cuelga_laton", 3000); await mira("11-cambia", "al cambiar"); await lleva(await centro("mano"), await meta("laton", "gancho")); ok(await A.evalua("__pieza.E.colgado") === "laton", "el latón cuelga y el aluminio regresa solo"); await A.w(700); await foto("11b-cae"); await llega("lee_laton"); v = await lee("12", "el latón", "marca_N", "N"); await pone(v); await boton("sigue", 400);
  await llega("compara_peso", 6000); await quieta(); await A.w(800); await foto("13-compara"); await revisa("al comparar"); ok(await A.evalua('!!document.querySelector(".pz-marcas .falta")'), "la flecha va de la marca a lo que pasó"); console.log("     ", await A.evalua('titulo.textContent + " · " + texto.textContent'));
  await hasta("!document.querySelector('#app[data-calma]')", 5000, "que regrese la interfaz"); await A.w(500); await boton("sigue"); await mira("14-masa", "al elegir");
  c = await J('(() => { const r = document.querySelector("#opciones button").getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()'); await A.toque(c[0], c[1], 300); await mira("15-al-platillo", "al pasarlo"); await camino(await centro("mano"), await meta("laton", "platillo"), "15b"); await llega("equilibra", 8000); await mira("16-balanza", "en la balanza");
  const desliza = async (id, a) => { const p = await J("__pieza.motores.propio.enPesita('" + id + "')"), l = await A.evalua("__pieza.motores.propio.largoPx()"), m = await A.evalua("__pieza.motores.propio.BRAZOS." + id + ".max"), de = await A.evalua("__pieza.E." + id); await lleva(p, [p[0] + (a - de) / m * l, p[1]]); await A.w(300); return A.evalua("__pieza.E." + id); };
  ok(await desliza("jinete_500", 200) === 200, "la pesita de en medio encaja en 200"); await A.w(500); await foto("17-casi"); const fina = await desliza("jinete_10", 7.1); ok(Math.abs(fina - 7.1) < 0.25, "la fina queda en " + fina + " g con el dedo"); ok(await A.evalua("document.getElementById('ficha0').hidden"), "la suma no se dice sola");
  if (await llega("lee_masa", 40000)) {
    v = await lee("18", "la pesita fina", "jinete_10", "g"); if (olvida) { await pone(+(v - 0.5).toFixed(1)); await boton("sigue", 700); ok(/izquierda|derecha/.test(await A.evalua("titulo.textContent")), "también en una escala de lado: " + await A.evalua("titulo.textContent")); await foto("18b-no-coincide"); await revisa("al no coincidir de lado"); } await pone(v); await boton("sigue", 500); await foto("18c-bien");
    await llega("compara_masa", 6000); await mira("19-masa-compara", "al comparar la masa"); console.log("     ", await A.evalua('titulo.textContent + " · " + texto.textContent')); await boton("sigue"); await mira("20-fin", "al final"); await boton("sigue", 900); ok(await A.evalua("sigue.textContent") === "Guardado", "se guarda en el cuaderno"); await foto("21-guardado");
  }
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
