// probar-cambio-nivel.mjs — el selector de calidad del microscopio, como lo usa un alumno (toques reales, escena quieta).
//   node turno.mjs "probar-cambio-nivel" "node probar-cambio-nivel.mjs"     (Node ≥ 22, Chrome; puerto 8049; con el semáforo)
//   GPU=1 para correr con la tarjeta · CICLOS=30 · node probar-cambio-nivel.mjs [raiz plantilla/interactivos] [carpeta de capturas]
//
//   1  el selector: el nombre del nivel no sale dos veces (aparte solo en Auto) y no toca el botón de sonido (360 y 390 px)
//   2  un nivel que tarda más de 1 s en llegar avisa «Cargando deluxe…» (red lenta) y el aviso se quita al entrar
//   3  alta → deluxe → alta → deluxe, CICLOS veces, sin tocar nada más: volver a un nivel ya cargado tarda menos de 0.5 s;
//      no se pierde el contexto ni se vuelve a bajar ningún paquete
//   4  con un dedo «pegado» (un pointerdown al que nunca le llega su pointerup) el selector sigue cambiando de nivel
//
// El tiempo se mide dentro de la página, del pointerdown en el botón a que Tlahcuilo tiene el nivel pedido a la vista
// («entra») y a que termina la transición («completo», 300 ms después por diseño).
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { mkdirSync } from "node:fs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = process.argv[2] || join(AQUI, "..", "..", "..", "interactivos"), SALIDA = process.argv[3] || join(tmpdir(), "carril-A", "cambio-nivel");
const PIEZA = "microscopio-demo", PUERTO = +(process.env.PUERTO || 8049), CICLOS = +(process.env.CICLOS || 30);
const TOPE_VOLVER_MS = 500;
mkdirSync(SALIDA, { recursive: true });
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; return !!c; };

const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: PUERTO, gpu: !!process.env.GPU });
const j = async (e) => JSON.parse(await A.evalua(e));
const hasta = async (e, ms = 30000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(e).catch(() => false)) return true; await A.w(50); } return false; };
const EN_PAGINA = `(() => {
  const T = () => window.__tlahcuilo;
  const C = window.__cn = { medidas: [], viva: null };
  // del pointerdown en un botón del selector a que el nivel entra y a que termina la transición
  document.getElementById("nivel-sel").addEventListener("pointerdown", (e) => {
    const b = e.target.closest("button[data-nivel]"); if (!b) return;
    const m = C.viva = { a: b.dataset.nivel, de: T().nivel, t0: performance.now(), entra: null, completo: null, listo: !!T().vestidos[b.dataset.nivel]?.listo };
    C.medidas.push(m);
    const reloj = setInterval(() => {
      const t = performance.now();
      if (m.entra == null && T().nivel === m.a) m.entra = Math.round(t - m.t0);
      if (m.entra != null && !T().cambiando) { m.completo = Math.round(t - m.t0); clearInterval(reloj); }
      if (t - m.t0 > 60000) clearInterval(reloj);
    }, 4);
  }, true);
  C.boton = (n) => { const r = document.querySelector('#nivel-sel [data-nivel="' + n + '"]').getBoundingClientRect(); return JSON.stringify({ x: r.x + r.width / 2, y: r.y + r.height / 2 }); };
  C.cajas = () => {
    const c = (e) => { const r = e.getBoundingClientRect(); return { x0: r.left, y0: r.top, x1: r.right, y1: r.bottom }; };
    const sel = document.getElementById("nivel-sel"), son = document.getElementById("b-ajustes"), est = document.getElementById("nivel-estado");
    return JSON.stringify({ sel: c(sel), son: c(son), est: est.textContent ? c(est) : null, ancho: innerWidth, botones: [...sel.querySelectorAll("button")].map(c), texto: est.textContent });
  };
  return true;
})()`;
async function abrir(ancho = 390, alto = 844, extra = "") {
  await A.abrir(`${PIEZA}/index.html?captura=1${extra}`, { ancho, alto, listo: "!!window.__tlahcuilo && !!__tlahcuilo.nivel && !!window.__demo" });
  await A.evalua(EN_PAGINA); await A.w(600);
}
const tocar = async (n, espera = 0) => { const b = await j(`__cn.boton("${n}")`); await A.toque(b.x, b.y, espera); };
const quieto = (n) => hasta(`__tlahcuilo.nivel === "${n}" && !__tlahcuilo.cambiando`);
const letrero = () => A.evalua(`document.getElementById("nivel-estado").textContent`);
// distancia entre dos cajas (negativa si se enciman)
const separa = (a, b) => Math.max(Math.max(a.x0 - b.x1, b.x0 - a.x1), Math.max(a.y0 - b.y1, b.y0 - a.y1));

try {
  // ---------------------------------------------------------------- 1 · el selector
  console.log("== 1 · el selector no repite el nombre ni toca el botón de sonido");
  for (const ancho of [360, 390]) {
    await abrir(ancho, ancho === 360 ? 640 : 844);
    await tocar("auto", 200);                      // ?captura=1 arranca con «Alta» elegida
    await hasta(`__tlahcuilo.eleccion === "auto" && !__tlahcuilo.cambiando && __tlahcuilo.nivel === __tlahcuilo.meta()`, 40000); await A.w(200);
    let c = await j(`__cn.cajas()`);
    ok(/^(Ligera|Alta|Deluxe)$/.test(c.texto), `${ancho} px · en Auto el letrero dice el nivel en uso («${c.texto}»)`);
    ok(separa(c.sel, c.son) >= 4, `${ancho} px · Auto: el selector no toca el botón de sonido (${Math.round(separa(c.sel, c.son))} px de separación)`);
    ok(!c.est || separa(c.est, c.son) >= 4, `${ancho} px · Auto: el letrero no toca el botón de sonido`);
    ok(c.sel.x0 >= 0 && c.sel.x1 <= c.ancho && c.botones.every((b) => b.x1 - b.x0 >= 44 && b.y1 - b.y0 >= 40), `${ancho} px · los cuatro botones caben y miden 44 × 40 o más`);
    await A.foto(`selector-${ancho}-auto.png`);
    await tocar("alta", 200); await quieto("alta"); await A.w(200);
    c = await j(`__cn.cajas()`);
    ok(c.texto === "", `${ancho} px · con «Alta» elegida el nombre no se repite (letrero: «${c.texto}»)`);
    ok(separa(c.sel, c.son) >= 4, `${ancho} px · Alta: el selector no toca el botón de sonido (${Math.round(separa(c.sel, c.son))} px)`);
    await A.foto(`selector-${ancho}-alta.png`);
  }

  // ---------------------------------------------------------------- 2 · «Cargando deluxe…»
  console.log("== 2 · un nivel que tarda avisa «Cargando deluxe…»");
  await abrir(390, 844);
  await tocar("alta", 200); await quieto("alta");
  await A.cdp("Network.emulateNetworkConditions", { offline: false, latency: 200, downloadThroughput: 40 * 1024, uploadThroughput: 40 * 1024 });
  await tocar("deluxe", 0);
  await A.w(700);
  ok((await letrero()) === "", "antes de 1 s no hay aviso");
  await A.w(1100);
  ok((await letrero()) === "Cargando deluxe…", `pasado 1 s dice «Cargando deluxe…» (dice «${await letrero()}»)`);
  await A.foto("selector-cargando.png");
  await A.cdp("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  ok(await hasta(`__tlahcuilo.nivel === "deluxe" && !__tlahcuilo.cambiando`, 90000), "deluxe entra");
  await A.w(300);
  ok((await letrero()) === "", "al entrar se quita el aviso");
  const primera = (await j(`JSON.stringify(__cn.medidas.at(-1))`));
  console.log(`  la primera vez (bajar y preparar, con red lenta): ${primera.entra} ms`);

  // ---------------------------------------------------------------- 3 · el ciclo
  console.log(`== 3 · alta → deluxe, ${CICLOS} ciclos, escena quieta y sin tocar nada más`);
  await A.evalua(`__cn.medidas.length = 0; true`);
  const h0 = await j(`JSON.stringify(__tlahcuilo.historia.length)`);
  for (let k = 0; k < CICLOS; k++) {
    for (const n of ["alta", "deluxe"]) {
      await tocar(n, 0);
      if (!(await hasta(`__cn.viva && __cn.viva.completo != null`, 20000))) { ok(false, `ciclo ${k + 1}: «${n}» no entró en 20 s`); break; }
      await A.w(k % 3 === 0 ? 900 : 150);          // unas veces con pausa, otras casi seguido
    }
  }
  const med = await j(`JSON.stringify(__cn.medidas)`), hist = (await j(`JSON.stringify(__tlahcuilo.historia)`)).slice(h0);
  const fila = (n) => { const v = med.filter((m) => m.a === n && m.entra != null).map((m) => m.entra).sort((a, b) => a - b); return { n: v.length, min: v[0], mediana: v[v.length >> 1], max: v.at(-1) }; };
  const comp = med.filter((m) => m.completo != null).map((m) => m.completo).sort((a, b) => a - b);
  for (const n of ["alta", "deluxe"]) { const f = fila(n); console.log(`  a ${n}: ${f.n} cambios · entra en ${f.min}–${f.max} ms (mediana ${f.mediana})`); }
  console.log(`  cambio completo (con la transición de 300 ms): ${comp[0]}–${comp.at(-1)} ms (mediana ${comp[comp.length >> 1]})`);
  console.log("  tiempos de entrada (ms): " + med.map((m) => m.entra).join(" "));
  ok(med.length === CICLOS * 2 && med.every((m) => m.entra != null), `los ${CICLOS * 2} cambios entraron`);
  ok(med.every((m) => m.listo), "los dos niveles ya estaban cargados en cada cambio");
  const lentos = med.filter((m) => !(m.entra < TOPE_VOLVER_MS));
  ok(!lentos.length, `volver a un nivel ya cargado tarda menos de ${TOPE_VOLVER_MS} ms` + (lentos.length ? ` — ${lentos.length} pasaron: ${lentos.map((m) => m.a + " " + m.entra).join(", ")}` : ""));
  ok(!hist.some((h) => /contexto|bajó|soltó/.test(h.que)), "en el ciclo no se perdió el contexto ni se volvió a bajar o soltar un paquete" + (hist.some((h) => /contexto|bajó|soltó/.test(h.que)) ? " — " + JSON.stringify(hist.filter((h) => /contexto|bajó|soltó/.test(h.que)).slice(0, 4)) : ""));

  // ---------------------------------------------------------------- 4 · un dedo pegado
  console.log("== 4 · con un dedo «pegado» el selector sigue cambiando");
  await tocar("alta", 0); await quieto("alta");
  await A.evalua(`document.documentElement.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 99, pointerType: "touch", bubbles: true, clientX: 10, clientY: 700 })); true`);
  await tocar("deluxe", 0);
  ok(await hasta(`__cn.viva && __cn.viva.completo != null`, 5000), "deluxe entra aunque la página crea que hay un dedo abajo");
  const pegado = await j(`JSON.stringify(__cn.viva)`);
  ok(pegado.entra < TOPE_VOLVER_MS, `y entra en menos de ${TOPE_VOLVER_MS} ms (${pegado.entra} ms)`);
  await A.evalua(`document.documentElement.dispatchEvent(new PointerEvent("pointerup", { pointerId: 99, pointerType: "touch", bubbles: true })); true`);

  const errores = await j(`JSON.stringify(window.__errores || [])`);
  ok(!errores.length, "sin errores en la página" + (errores.length ? ": " + errores.slice(0, 3).join(" | ") : ""));

  // ---------------------------------------------------------------- 5 · deluxe se recuerda (kit/ajustes.js, 23 dic)
  console.log("== 5 · la elección se recuerda al volver a abrir");
  await abrir(390, 844);
  ok(await hasta(`__tlahcuilo.eleccion === "deluxe" && __tlahcuilo.nivel === "deluxe"`, 20000), "al abrir de nuevo sigue en deluxe" + ` (elección ${await j(`JSON.stringify(__tlahcuilo.eleccion)`)}, nivel ${await j(`JSON.stringify(__tlahcuilo.nivel)`)})`);
  ok(await j(`document.querySelector('button[data-nivel="deluxe"]')?.getAttribute("aria-pressed") === "true"`), "y el selector marca Deluxe");
  await tocar("auto", 0);
  await abrir(390, 844);
  ok(await hasta(`__tlahcuilo.eleccion === "auto"`, 20000), "con Auto guardado, al abrir vuelve a Auto");
  const errores5 = await j(`JSON.stringify(window.__errores || [])`);
  ok(!errores5.length, "sin errores al reabrir" + (errores5.length ? ": " + errores5.slice(0, 3).join(" | ") : ""));
} finally { A.cerrar(); }
console.log(mal ? `\nFALLARON ${mal}` : "\nTODO BIEN");
process.exit(mal ? 1 : 0);
