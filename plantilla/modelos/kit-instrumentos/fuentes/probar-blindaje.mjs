// Blindaje en celular (estándar, «Blindaje en celular»; 8 dic): que lo que falle solo en un cel se vea y no deje la
// pantalla en negro. En 390 × 844 con devicePixelRatio 3:
//   · cada instrumento arranca sin avisos, con su vista 3D y su campo a la vista (captura de pantalla, no negro ni vacío);
//   · aviso en pantalla (kit/aviso-error.js): error sin atrapar, promesa sin catch, archivo que no carga; una vez por error;
//   · arranque (kit/arranque.js): si el módulo principal no carga, sale el aviso aunque el kit no haya iniciado; y los
//     rellenos (roundRect, Array.at) dejan pintar la lectura de la balanza y del termómetro en un navegador viejo;
//   · vigía (kit/lienzo-seguro.js): un campo en negro que debía verse avisa una vez, prende el modo seguro y el campo
//     vuelve; con ?seguro=1 todo se pinta en lienzos blandos y se ve igual.
//   SITIO=<carpeta plantilla/interactivos> node probar-blindaje.mjs
import { arrancar } from "./probador.mjs";
import { crearRevisor } from "./blindaje.mjs";

const A = await arrancar({ raiz: process.env.SITIO, salida: process.env.SALIDA || "capturas-blindaje" });
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok }); console.log(ok ? "ok " : "FALLA", prueba, JSON.stringify(extra)); };
const CEL = { ancho: 390, alto: 844, dpr: 3 };
const INST = [
  { id: "microscopio", url: "microscopio-demo/index.html?captura=ocular", g: "__demo", listo: "!!window.__demo && document.getElementById('cargando').hidden", campos: ["#mini-campo", "#campo"] },
  { id: "estereoscopio", url: "estereoscopio/index.html?captura=1", g: "__estereo", listo: "!!window.__estereo && __estereo.listo()", campos: ["#campo"], ocular: "__estereo.luz('arriba', true); __estereo.abrirOcular()" },
  { id: "balanza", url: "balanza/index.html?captura=1", g: "__balanza", listo: "!!window.__balanza && __balanza.listo()", campos: ["#campo"], ocular: "__balanza.abrirOcular()" },
  { id: "termometro", url: "termometro/index.html?captura=1", g: "__termometro", listo: "!!window.__termometro && __termometro.listo()", campos: ["#campo"], ocular: "__termometro.abrirOcular()" },
];
const avisos = () => A.evalua("JSON.stringify(window.__avisosError || [])").then(JSON.parse);
const caja = () => A.evalua(`JSON.stringify((() => { const c = document.getElementById("aviso-error"); return { hay: !!c && !c.hidden, texto: c ? c.textContent : "", arriba: c ? Math.round(c.getBoundingClientRect().top) : null, ancho: c ? Math.round(c.getBoundingClientRect().width) : 0 }; })())`).then(JSON.parse);
try {
  // ---- 1. los cuatro arrancan limpios en un cel de 390 × 844 @3
  for (const I of INST) {
    await A.abrir(I.url, { ...CEL, listo: I.listo });
    await A.evalua("try { localStorage.removeItem('codice-lienzo-seguro') } catch {}");
    await A.w(900);
    const R = crearRevisor({ cdp: A.cdp, evalua: A.evalua, gancho: I.g, campos: I.campos });
    await R.revisar("arranque (vista 3D)");
    if (I.ocular) { await A.evalua(I.ocular); await A.w(1500); await R.revisar("de cerca (campo)"); }   // en balanza y termómetro la lectura de cerca tapa el 3D
    const r = R.resumen();
    anota(`${I.id}: arranca en 390 × 844 @3 sin avisos, con la vista 3D y el campo a la vista`, r.fallas.length === 0 && r.vistas >= 1 && r.campos >= 1, r);
    await A.foto(`cel390-${I.id}.png`);
  }

  // ---- 2. avisos en pantalla (en el estereoscópico)
  const E = INST[1];
  await A.abrir(E.url, { ...CEL, listo: E.listo });
  anota("avisos: al arrancar no hay ninguno", (await avisos()).length === 0 && !(await caja()).hay);
  await A.evalua("setTimeout(() => { throw new Error('falla de prueba A'); }, 0)"); await A.w(300);
  let c = await caja(), l = await avisos();
  anota("avisos: un error sin atrapar sale en pantalla, con «Toma captura»", c.hay && /Toma captura/.test(c.texto) && /falla de prueba A/.test(c.texto) && l.length === 1 && c.arriba >= 0 && c.ancho <= 390, { c, l });
  await A.foto("cel390-aviso-error.png");
  for (let k = 0; k < 3; k++) await A.evalua("setTimeout(() => { throw new Error('falla de prueba A'); }, 0)");
  await A.w(300);
  anota("avisos: el mismo error se avisa una sola vez", (await avisos()).length === 1, { l: await avisos() });
  await A.evalua("setTimeout(() => { Promise.reject(new Error('promesa de prueba B')); }, 0)"); await A.w(300);
  c = await caja();
  anota("avisos: una promesa sin catch también", /promesa de prueba B/.test(c.texto) && (await avisos()).length === 2, c);
  await A.evalua("(() => { const i = document.createElement('img'); i.src = 'fotos/no-existe-c.webp'; i.style.display = 'none'; document.body.append(i); })()"); await A.w(600);
  c = await caja();
  anota("avisos: una imagen de la página que no carga", /no cargó no-existe-c\.webp/.test(c.texto), c);
  await A.evalua("import('../kit/mosaico.js').then((m) => m.mosaico('fotos/mosaicos/no-existe-d', () => {}))"); await A.w(800);
  c = await caja();
  anota("avisos: una foto en mosaico que no carga", /no cargó la foto \(no-existe-d\)/.test(c.texto), c);
  await A.evalua("import('../kit/aviso-error.js').then((m) => { window.__p = m.proteger(() => { throw new Error('pintar de prueba E'); }, 'pintar'); window.__p(); window.__p(); })"); await A.w(300);
  c = await caja(); l = await avisos();
  anota("avisos: proteger() atrapa, avisa una vez y no truena", /pintar: pintar de prueba E/.test(c.texto) && l.filter((t) => /prueba E/.test(t)).length === 1, { l });
  await A.evalua("document.querySelector('#aviso-error button').click()"); await A.w(200);
  anota("avisos: se cierra con su botón", !(await caja()).hay);
  A.consola.length = 0;

  // ---- 3. arranque: el módulo principal no carga → aviso aunque el kit no haya iniciado
  await A.cdp("Network.setBlockedURLs", { urls: ["*estereo.js"] });
  await A.abrir("estereoscopio/index.html", { ...CEL, listo: "document.readyState === 'complete'" });
  await A.w(600);
  c = await caja();
  anota("arranque: si estereo.js no carga, sale el aviso con el archivo", c.hay && /no cargó estereo\.js/.test(c.texto) && /Toma captura/.test(c.texto), c);
  await A.foto("cel390-aviso-arranque.png");
  await A.cdp("Network.setBlockedURLs", { urls: [] });
  A.consola.length = 0;
  // navegador viejo: sin roundRect ni Array.at → los rellenos dejan pintar la lectura de cerca
  const viejo = await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: "delete CanvasRenderingContext2D.prototype.roundRect; delete Array.prototype.at; window.__viejo = true;" });
  for (const I of [INST[2], INST[3]]) {
    await A.abrir(I.url, { ...CEL, listo: I.listo });
    await A.evalua(I.ocular); await A.w(1200);
    const R = crearRevisor({ cdp: A.cdp, evalua: A.evalua, gancho: I.g, campos: I.campos });
    await R.revisar("navegador viejo");
    const r = R.resumen(), relleno = await A.evalua("window.__viejo === true && typeof CanvasRenderingContext2D.prototype.roundRect === 'function' && !/native code/.test(String(CanvasRenderingContext2D.prototype.roundRect)) && [1, 2].at(-1) === 2");
    anota(`${I.id}: sin roundRect ni Array.at (cel viejo) la lectura de cerca se pinta, sin avisos`, relleno && r.fallas.length === 0 && r.campos === 1, { relleno, ...r });
    if (I.id === "balanza") await A.foto("cel390-balanza-relleno.png");
  }
  await A.cdp("Page.removeScriptToEvaluateOnNewDocument", { identifier: viejo.result.identifier });

  // ---- 4. vigía: campo negro simulado en el microscopio (como si la tarjeta de video fallara al mezclar)
  // se simula en el lienzo visible del ocular mientras se pinte con la tarjeta de video (no es «blando»): cualquier
  // pintura con una mezcla que no sea «source-over» lo deja en negro
  const rota = await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `(() => { const P = CanvasRenderingContext2D.prototype, negro = P.fillRect;
    for (const f of ["drawImage", "fillRect"]) { const o = P[f]; P[f] = function (...a) {
      if (!window.__romper || this.canvas.id !== "campo" || this.globalCompositeOperation === "source-over" || this.getContextAttributes().willReadFrequently) return o.apply(this, a);
      const g = this.globalCompositeOperation, c = this.fillStyle, al = this.globalAlpha;
      this.globalCompositeOperation = "source-over"; this.globalAlpha = 1; this.fillStyle = "#000"; negro.call(this, 0, 0, this.canvas.width, this.canvas.height);
      this.globalCompositeOperation = g; this.fillStyle = c; this.globalAlpha = al; window.__rotas = (window.__rotas || 0) + 1;
    }; } })();` });
  const M = INST[0];
  await A.abrir(M.url, { ...CEL, listo: M.listo });
  await A.evalua("try { localStorage.removeItem('codice-lienzo-seguro') } catch {}");
  await A.w(1200);
  const RM = crearRevisor({ cdp: A.cdp, evalua: A.evalua, gancho: M.g, campos: ["#campo"] });
  // (el brillo se mide en el lienzo mismo: el aviso, al salir, tapa parte de la captura)
  const mide = () => A.evalua(`import("../kit/lienzo-seguro.js").then((m) => JSON.stringify(m.medir(document.getElementById("campo"))))`).then(JSON.parse);
  const antes = await mide();
  await A.evalua("window.__romper = true; __demo.E.carroX += 0.00002; __demo.cambio(); new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))");
  const roto = await mide();
  await A.w(1500);
  const despues = await mide();
  c = await caja(); l = await avisos();
  const guardado = await A.evalua("localStorage.getItem('codice-lienzo-seguro')");
  anota("vigía: la falla simulada deja el campo del microscopio en negro", antes.max > 60 && roto.max <= 14 && (await A.evalua("window.__rotas > 0")), { antes, roto });
  anota("vigía: avisa una vez en pantalla y dice qué campo y en qué estado", c.hay && l.length === 1 && /el campo del microscopio quedó en negro/.test(l[0]) && /Toma captura/.test(c.texto), { l });
  anota("vigía: prende el modo seguro (queda guardado) y el campo vuelve a verse", guardado === "1" && despues.max > 60 && Math.abs(despues.media - antes.media) < 25, { guardado, antes, despues });
  await A.foto("cel390-vigia-modo-seguro.png");
  // al recargar arranca ya en modo seguro (lienzos blandos) y se ve igual, sin avisos, aunque la falla siga
  await A.abrir(M.url, { ...CEL, listo: M.listo });
  await A.evalua("window.__romper = true; __demo.E.carroX += 0.00002; __demo.cambio()"); await A.w(1600);
  const recarga = await mide();
  anota("modo seguro: al recargar sigue activo y el campo se ve, sin avisos", (await A.evalua("localStorage.getItem('codice-lienzo-seguro')")) === "1" && recarga.max > 60 && (await avisos()).length === 0, { recarga, avisos: await avisos() });
  await A.cdp("Page.removeScriptToEvaluateOnNewDocument", { identifier: rota.result.identifier });
  await A.abrir("microscopio-demo/index.html?captura=ocular&seguro=0", { ...CEL, listo: M.listo });
  anota("modo seguro: ?seguro=0 lo apaga", (await A.evalua("localStorage.getItem('codice-lienzo-seguro')")) === null);
  await A.w(900);
  await RM.revisar("sin modo seguro");
  anota("microscopio: de vuelta en modo normal el campo se ve en la captura", RM.resumen().fallas.length === 0 && RM.resumen().campos === 1, RM.resumen());
  // vigía en frío (kit): negro avisa y llama alFallar; a la segunda dice «también en modo seguro»; a la tercera ya no insiste
  const v = JSON.parse(await A.evalua(`import("../kit/lienzo-seguro.js").then((m) => { const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d"); g.fillStyle = "#000"; g.fillRect(0, 0, 64, 64);
    let n = 0; const vg = m.vigilarNegro({ nombre: "campo de prueba", lienzo: () => c, debeVerse: () => true, alFallar: () => n++ });
    const antes = window.__avisosError.length; vg.ahora(); vg.ahora(); vg.ahora();
    g.fillStyle = "#eee"; g.fillRect(0, 0, 64, 64); const claro = m.esNegro(m.medir(c));
    return JSON.stringify({ n, nuevos: window.__avisosError.slice(antes), claro, filtro: m.conFiltro() }); })`));
  A.consola.length = 0;                          // (los avisos provocados también van a la consola)
  anota("vigía (kit): negro → avisa y llama alFallar dos veces (la 2.ª «también en modo seguro») y ya no insiste", v.n === 2 && v.nuevos.length === 2 && /también en modo seguro/.test(v.nuevos[1]) && v.claro === false, v);

  // ---- 5. estereoscópico: todo su campo va en lienzos blandos y con ?seguro=1 se ve igual
  await A.abrir(E.url, { ...CEL, listo: E.listo });
  await A.evalua("__estereo.ponerMuestra('hormiga'); __estereo.luz('arriba', true); __estereo.abrirOcular()");
  for (let i = 0; i < 20 && !(await A.evalua("__estereo.fotoLista()")); i++) await A.w(300);
  await A.w(900);
  const RE = crearRevisor({ cdp: A.cdp, evalua: A.evalua, gancho: "__estereo", campos: ["#campo"] });
  const ojos = {};
  for (const ojo of ["ninguno", "izq", "der"]) { await A.evalua(`__estereo.E.ojo = "${ojo}"; __estereo.cambio()`); await A.w(700); ojos[ojo] = await RE.capturaDe("#campo"); await RE.revisar(`ojo ${ojo}`); }
  anota("estereoscópico @3: con cada ojo tapado la captura del campo se ve igual que con los dos", RE.resumen().fallas.length === 0 && Math.abs(ojos.izq.media - ojos.ninguno.media) < 8 && Math.abs(ojos.der.media - ojos.ninguno.media) < 8 && ojos.ninguno.media > 60, ojos);
  await A.evalua(`__estereo.ponerMuestra("chia"); __estereo.E.ojo = "ninguno"; __estereo.cambio()`);
  for (let i = 0; i < 20 && !(await A.evalua("__estereo.fotoLista()")); i++) await A.w(300);
  await A.w(900);
  const chia = await RE.capturaDe("#campo");
  anota("estereoscópico @3: la foto que se repite (chía, sin createPattern) llena el campo", chia.max > 60 && chia.max - chia.min > 30, chia);
  await A.foto("cel390-estereo-chia.png");

  anota("sin errores en la consola (fuera de los provocados)", A.consola.length === 0, { consola: A.consola.slice(0, 6) });
} finally { A.cerrar(); }
const mal = res.filter((r) => !r.ok);
console.log(mal.length ? `${mal.length} FALLAN de ${res.length}` : `TODO BIEN (${res.length})`);
process.exit(mal.length ? 1 : 0);
