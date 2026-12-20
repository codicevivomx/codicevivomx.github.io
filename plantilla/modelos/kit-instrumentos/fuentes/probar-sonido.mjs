// Sonidos (8 dic, pensado para audífonos a volumen alto): volumen que empieza en 60 % y se recuerda, panelito de
// volumen que se abre con «Sonido» y se cierra al tocar fuera, sin ráfagas, todos los sonidos reales a volumen parecido y nada pasa del
// límite. Usa la balanza (carga rápido) y el microscopio. Abre las páginas con «?fuente» (código sin armar) para que el `import("../kit/sonido.js")` de la prueba sea el mismo módulo que usa la página.
//   SITIO=<carpeta plantilla/interactivos> node probar-sonido.mjs
import { arrancar } from "./probador.mjs";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const A = await arrancar({ raiz: process.env.SITIO, salida: process.env.SALIDA || "capturas-sonido" });
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok }); console.log(ok ? "ok " : "FALLA", prueba, JSON.stringify(extra)); };
try {
  await A.abrir("microscopio-demo/index.html?captura=inicio&fuente", { ancho: 390, alto: 844, listo: "!!window.__demo" });
  await A.evalua("localStorage.removeItem('codice-volumen'); localStorage.removeItem('codice-ajustes')");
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
  await A.evalua("localStorage.removeItem('codice-volumen'); localStorage.removeItem('codice-ajustes')");
  // ---- ronda 2 (13 dic): tomas, roce de corrido, elecciones y sala de sonidos
  const sala = JSON.parse(readFileSync(join(process.env.SITIO, "sala-sonidos", "candidatos.json"), "utf8"));
  const todos = Object.entries(sala.objetos).flatMap(([k, o]) => o.candidatos.filter((c) => !c.actual).map((c) => ({ k, gesto: o.gesto, ...c })));
  const c4 = todos.find((c) => c.gesto === "golpe" && c.tomas === 4);
  await A.abrir("microscopio-demo/index.html?captura=inicio&fuente", { ancho: 390, alto: 844, listo: "!!window.__demo" }); await A.w(400);
  await A.evalua("document.getElementById('b-sonido').click()"); await A.w(1200);
  await A.evalua(`(async () => { const m = await import('../kit/sonido.js'); window.__tomas = []; for (let i = 0; i < 8; i++) { await m.probarSonido(${JSON.stringify(c4.archivo)}); await new Promise((r) => setTimeout(r, 90)); } })()`);
  await A.w(300);
  const tomas = JSON.parse(await A.evalua("JSON.stringify(window.__tomas || [])"));
  anota("tomas: un golpe con 4 tomas nunca repite la misma dos veces seguidas", tomas.length === 8 && tomas.every((t, i) => !i || t !== tomas[i - 1]) && new Set(tomas).size >= 3, { archivo: c4.archivo, tomas: tomas.map((t) => t.split("#")[1]).join("") });
  // roce: muchas llamadas mientras el dedo se mueve = un solo sonido de corrido; al dejar de llamar se apaga solo
  const r1 = JSON.parse(await A.evalua(`(async () => { const m = await import('../kit/sonido.js'); window.__sonidos = []; for (let i = 0; i < 20; i++) { m.roce("microscopio/macro.gira", 0.3 + 0.03 * i); await new Promise((r) => setTimeout(r, 25)); }
    const durante = m.rozando("microscopio/macro.gira"), p = m.medirSalida(200), nivel = await p; await new Promise((r) => setTimeout(r, 500));
    return JSON.stringify({ durante, nivel, despues: m.rozando("microscopio/macro.gira"), veces: window.__sonidos.filter((x) => x === "roce:microscopio/macro.gira").length, clics: window.__sonidos.filter((x) => x === "microscopio/macro.gira").length }); })()`));
  anota("roce: girar el macro suena de corrido (un solo sonido, sin clics) y se apaga al soltar", r1.durante > 0.5 && r1.despues === 0 && r1.veces === 1 && r1.clics === 0, r1);
  // ---- Caquiztli (17 dic): el motor elige; un veto del aparato (kit/ajustes.js) cambia la elección al momento
  const reg = () => A.evalua("JSON.stringify(window.__caquiztli.registro())").then(JSON.parse);
  const eleccion = () => A.evalua("JSON.stringify(window.__caquiztli.eleccion())").then(JSON.parse);
  const e0 = await eleccion();
  anota("Caquiztli: todos los eventos del microscopio tienen sonido", Object.entries(e0).filter(([k]) => k.startsWith("microscopio/")).every(([, v]) => v && v.archivo), e0);
  await A.evalua("window.__caquiztli.vaciar(); document.getElementById('b-luz').click()"); await A.w(300);
  let r = await reg();
  anota("Caquiztli: la luz suena por su evento y queda en el registro", r.some((x) => x.evento === "microscopio/interruptor.cambia" && x.sono), r.slice(-4));
  const pinza = e0["microscopio/pinza.cierra"].archivo;
  await A.evalua(`(async () => { const a = await import('../kit/ajustes.js'); a.poner("sonidosVetados", [${JSON.stringify(pinza)}]); })()`); await A.w(200);
  const e1 = await eleccion(), nueva = e1["microscopio/pinza.cierra"].archivo;
  anota("veto en el aparato: la pinza cambia de sonido al momento, a otro golpe", nueva !== pinza && e1["microscopio/pinza.cierra"].accion === "golpe", { antes: pinza, despues: nueva });
  for (let i = 0; i < 30 && !(await A.evalua(`(window.__sonidosReales || []).includes(${JSON.stringify(nueva)})`)); i++) await A.w(200);
  anota("veto: la pieza baja el sonido nuevo", await A.evalua(`(window.__sonidosReales || []).includes(${JSON.stringify(nueva)})`), { nueva });
  await A.abrir("microscopio-demo/index.html?captura=inicio&fuente", { ancho: 390, alto: 844, listo: "!!window.__demo" }); await A.w(400);
  anota("veto: se recuerda al volver a abrir", (await eleccion())["microscopio/pinza.cierra"].archivo === nueva);
  // con el sonido apagado no suena, pero el registro dice qué habría sonado
  await A.evalua("window.__caquiztli.vaciar(); document.getElementById('b-luz').click()"); await A.w(300);
  r = await reg();
  anota("apagado: nada suena y el registro lo anota como «apagado»", r.length >= 1 && r.every((x) => !x.sono && x.motivo === "apagado"), r);
  // ajustes: el volumen puesto desde fuera (pantalla de ajustes, otra pestaña) llega al control; la vista se refleja en <html>
  await A.evalua("document.getElementById('b-sonido').click()"); await A.w(300);
  await A.evalua("(async () => { const a = await import('../kit/ajustes.js'); a.poner('volumen', 0.45); a.poner('letraGrande', true); })()"); await A.w(200);
  const aj = JSON.parse(await A.evalua("JSON.stringify({ vol: document.getElementById('volumen')?.value, letra: document.documentElement.dataset.letraGrande, mov: document.documentElement.dataset.movimientoReducido })"));
  anota("ajustes: el volumen puesto desde fuera mueve el control; letra grande queda en <html>", aj.vol === "45" && aj.letra === "si" && aj.mov === "no", aj);
  await A.evalua("localStorage.removeItem('codice-ajustes'); localStorage.removeItem('codice-volumen')");
  // la sala a 360 px: todos los objetos, se oye, se elige, se guarda, nada se sale de la pantalla
  await A.abrir("sala-sonidos/index.html", { ancho: 360, alto: 640, dpr: 3, listo: "!!window.__sala" }); await A.w(500);
  const nObj = Object.keys(sala.objetos).length;
  const s0 = JSON.parse(await A.evalua(`JSON.stringify({ objetos: document.querySelectorAll(".objeto").length, piezas: document.querySelectorAll("#piezas a").length, ancho: document.scrollingElement.scrollWidth,
    chicos: [...document.querySelectorAll("button, .pista")].filter((b) => b.offsetParent && (b.getBoundingClientRect().height < 40 || b.getBoundingClientRect().width < 40)).length, avance: document.getElementById("avance").textContent })`));
  const nPiezas = new Set(Object.values(sala.objetos).map((o) => o.pieza)).size; // de candidatos.json: C agrega piezas (el mechero fue la 13)
  anota(`sala: ${nObj} objetos de ${nPiezas} piezas, sin desbordar a 360 px y con botones de 40 px o más`, s0.objetos === nObj && s0.piezas === nPiezas && s0.ancho <= 360 && s0.chicos === 0, s0);
  await A.foto("cel-sala-sonidos.png");
  const centro = (sel) => A.evalua(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(); return JSON.stringify([r.left + r.width / 2, r.top + r.height / 2]); })()`).then(JSON.parse);
  const idGolpe = "o-" + c4.k.replace(/[^a-z0-9]+/gi, "-"), nCand = sala.objetos[c4.k].candidatos.findIndex((c) => c.archivo === c4.archivo) + 1;
  await A.evalua("window.__tomas = []");
  let p = await centro(`#${idGolpe} .cand:nth-of-type(${nCand}) .oir`); await A.toque(p[0], p[1], 900); await A.toque(p[0], p[1], 600);
  const oido = JSON.parse(await A.evalua("JSON.stringify(window.__tomas || [])"));
  anota("sala: tocar la letra de un candidato lo hace sonar (prende el sonido sola)", oido.length === 2 && oido[0] !== oido[1] && oido[0].startsWith(c4.archivo), { oido });
  p = await centro(`#${idGolpe} .cand:nth-of-type(${nCand}) .elegir`); await A.toque(p[0], p[1], 400);
  const g = JSON.parse(await A.evalua(`JSON.stringify({ guardado: JSON.parse(localStorage.getItem("codice-sonidos-elegidos") || "{}"), avance: document.getElementById("avance").textContent, marca: document.querySelector("#${idGolpe} .elegir[aria-pressed=true]")?.textContent })`));
  anota("sala: «Elegir» guarda la elección en el aparato y la marca", g.guardado[c4.k] === c4.archivo && g.avance.startsWith("1 de ") && g.marca === "Elegido", g);
  // un continuo: arrastrar por su barra hace sonar el roce mientras el dedo se mueve
  const cc = todos.find((c) => c.gesto === "continuo"), idC = "o-" + cc.k.replace(/[^a-z0-9]+/gi, "-");
  p = await centro(`#${idC} .pista`);
  await A.evalua("window.__sonidos = []");
  await A.puntero("abajo", p[0] - 100, p[1]); for (let i = 0; i <= 20; i++) { await A.puntero("mover", p[0] - 100 + i * 10, p[1]); await A.w(20); }
  const suena = await A.evalua("(async () => { const m = await import('../kit/sonido.js'); return Object.keys(window.__sala.DATOS.objetos).length && (window.__sonidos || []).filter((x) => x.startsWith('roce:sala/')).length; })()");
  await A.puntero("arriba", p[0] + 100, p[1]); await A.w(300);
  anota("sala: arrastrar por la barra de un continuo suena de corrido", suena === 1, { objeto: cc.k, roces: suena });
  await A.foto("cel-sala-sonidos-continuo.png");
  await A.evalua("localStorage.removeItem('codice-sonidos-elegidos')");
} finally { A.cerrar(); }
const mal = res.filter((r) => !r.ok);
console.log(mal.length ? `${mal.length} FALLAN de ${res.length}` : `TODO BIEN (${res.length})`);
process.exit(mal.length ? 1 : 0);
