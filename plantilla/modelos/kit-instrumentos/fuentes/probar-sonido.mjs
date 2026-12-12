// Sonidos (8 dic, pensado para audífonos a volumen alto): volumen que empieza en 60 % y se recuerda, panelito de
// volumen que se abre con «Sonido» y se cierra al tocar fuera, sin ráfagas, todos los sonidos reales a volumen parecido y nada pasa del
// límite. Usa la balanza (carga rápido) y el microscopio. Abre las páginas con «?fuente» (código sin armar) para que el `import("../kit/sonido.js")` de la prueba sea el mismo módulo que usa la página.
//   SITIO=<carpeta plantilla/interactivos> node probar-sonido.mjs
import { arrancar } from "./probador.mjs";

const A = await arrancar({ raiz: process.env.SITIO, salida: process.env.SALIDA || "capturas-sonido" });
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok }); console.log(ok ? "ok " : "FALLA", prueba, JSON.stringify(extra)); };
try {
  await A.abrir("microscopio-demo/index.html?captura=inicio&fuente", { ancho: 390, alto: 844, listo: "!!window.__demo" });
  await A.evalua("localStorage.removeItem('codice-volumen')");
  await A.abrir("microscopio-demo/index.html?captura=inicio&fuente", { ancho: 390, alto: 844, listo: "!!window.__demo" });
  await A.w(600);
  const vol = () => A.evalua(`JSON.stringify((() => { const r = document.getElementById("volumen"), p = r?.parentElement; return { hay: !!r, visible: !!p && !p.hidden && getComputedStyle(p).display !== "none", valor: r ? +r.value : null }; })())`).then(JSON.parse);
  let v = await vol();
  anota("volumen: existe y no sale con el sonido apagado", v.hay && !v.visible, v);
  await A.evalua("document.getElementById('b-sonido').click()"); await A.w(500);
  v = await vol();
  anota("volumen: con sonido sale, en 60 %", v.visible && v.valor === 60, v);
  await A.foto("cel-volumen.png");
  // el botón de sonido no tapa el título ni otros botones (en cel angosto va solo con su ícono; en el microscopio, una
  // fila más abajo): se mide lo visible (el texto de títulos y avisos, la caja de botones), en 360, 390 y 412 de ancho
  const choca = () => A.evalua(`(() => { const p = document.getElementById("b-sonido").getBoundingClientRect();
    const caja = (e) => { if (e.matches("button, [role=button]")) return e.getBoundingClientRect(); const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); };
    return [...document.querySelectorAll("h1, .estado, button, [role=button]")].filter((e) => e.offsetParent && e.id !== "b-sonido" && !e.closest(".volumen")).filter((e) => { const q = caja(e);
      return q.width && q.right > p.left + 2 && q.left < p.right - 2 && q.bottom > p.top + 2 && q.top < p.bottom - 2; }).map((e) => e.id || e.className || e.tagName); })()`);
  const choques = {};
  for (const [w, h] of [[390, 844], [360, 740], [412, 915]]) {
    if (w !== 390) { await A.abrir("microscopio-demo/index.html?captura=inicio&fuente", { ancho: w, alto: h, listo: "!!window.__demo" }); await A.w(500); }
    const c = await choca(); if (c.length) choques[w] = c;
  }
  await A.abrir("microscopio-demo/index.html?captura=inicio&fuente", { ancho: 390, alto: 844, listo: "!!window.__demo" }); await A.w(500);
  await A.evalua("document.getElementById('b-sonido').click()"); await A.w(300);
  anota("el botón de sonido no se encima con el título ni con otros botones (360, 390, 412)", !Object.keys(choques).length, choques);
  // el panel se cierra al tocar fuera; tocar «Sonido» lo vuelve a abrir sin apagar; «Silenciar» apaga
  await A.evalua("document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))"); await A.w(200);
  v = await vol();
  anota("volumen: se cierra al tocar fuera", !v.visible, v);
  await A.evalua("document.getElementById('b-sonido').click()"); await A.w(200);
  v = await vol();
  const lab = () => A.evalua("document.getElementById('b-sonido').getAttribute('aria-label')");
  anota("volumen: tocar «Sonido» con sonido lo abre y no apaga", v.visible && (await lab()) === "Silenciar", v);
  await A.evalua("document.getElementById('volumen-silenciar').click()"); await A.w(200);
  anota("«Silenciar» apaga y cierra", (await lab()) === "Activar sonido" && !(await vol()).visible);
  await A.evalua("document.getElementById('b-sonido').click()"); await A.w(300);
  await A.evalua("document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))");
  // sin ráfagas: 10 clics del interruptor seguidos suenan 1 vez
  await A.w(1500);                                                                 // que lleguen los sonidos reales
  await A.evalua("window.__sonidos = []; const m = await import('../kit/sonido.js'); for (let i = 0; i < 10; i++) m.sonar.interruptor();".replace("const m = await", "(async () => { const m = await") + "})()");
  await A.w(200);
  const n = await A.evalua("(window.__sonidos || []).filter((x) => x === 'interruptor').length");
  anota("sin ráfagas: 10 interruptores seguidos suenan una vez", n === 1, { n });
  // volumen parecido entre sonidos reales y nada pasa del límite (a 100 %, lo peor para audífonos)
  await A.evalua("(async () => { const m = await import('../kit/sonido.js'); m.ponerVolumen(1); })()");
  const medidas = {};
  for (const [nom, llamada] of [["interruptor", "m.sonar.interruptor()"], ["revolver", "m.sonar.revolver()"], ["trinquete", "m.sonar.trinquete(1)"], ["vidrio", "m.sonar.vidrio()"], ["pesa", "m.sonar.pesa()"], ["servir", "m.sonar.servir()"]]) {
    await A.w(400);
    medidas[nom] = +(await A.evalua(`(async () => { const m = await import('../kit/sonido.js'); const p = m.medirSalida(500); ${llamada}; return await p; })()`)).toFixed(3);
  }
  const vals = Object.values(medidas), alto = Math.max(...vals), bajo = Math.min(...vals);
  anota("igualados: el más fuerte ≤ 2.5 veces el más suave (8 dB)", bajo > 0 && alto / bajo <= 2.5, medidas);
  anota("límite: nada pasa de RMS 0.35 a volumen 100 %", alto <= 0.35, { alto });
  // se recuerda
  await A.evalua("(async () => { const m = await import('../kit/sonido.js'); m.ponerVolumen(0.3); })()"); await A.w(100);
  await A.abrir("microscopio-demo/index.html?captura=inicio&fuente", { ancho: 390, alto: 844, listo: "!!window.__demo" });
  await A.w(400);
  await A.evalua("document.getElementById('b-sonido').click()"); await A.w(300);
  v = await vol();
  anota("volumen: se recuerda al volver (30 %)", v.valor === 30, v);
  // en los oculares no sale
  await A.abrir("microscopio-demo/index.html?captura=ocular&fuente", { ancho: 390, alto: 844, listo: "!!window.__demo" });
  await A.w(400);
  await A.evalua("document.getElementById('b-sonido').click()"); await A.w(300);
  v = await vol();
  const enCampo = await A.evalua(`(() => { const c = document.getElementById("campo").getBoundingClientRect(); return JSON.stringify([c.left + c.width / 2, c.top + c.height / 2]); })()`).then(JSON.parse);
  await A.foto("cel-volumen-ocular.png");
  await A.evalua(`document.getElementById("campo").dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, clientX: ${enCampo[0]}, clientY: ${enCampo[1]} }))`); await A.w(200);
  anota("oculares: el panel sale al prender y se quita al tocar el campo", v.visible && !(await vol()).visible, v);
  await A.evalua("localStorage.removeItem('codice-volumen')");
} finally { A.cerrar(); }
const mal = res.filter((r) => !r.ok);
console.log(mal.length ? `${mal.length} FALLAN de ${res.length}` : `TODO BIEN (${res.length})`);
process.exit(mal.length ? 1 : 0);
