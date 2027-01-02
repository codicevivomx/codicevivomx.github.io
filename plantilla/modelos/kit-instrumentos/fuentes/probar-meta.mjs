// probar-meta.mjs — la meta de «Recorre» (Gato, 1 y 2 ene): «Centra un círculo de borde negro». Con el dedo, ya enfocada la muestra a 4×:
//   imagen     arrastrando la imagen · perillas: con la mitad de la derecha · botones: con las cuatro flechas (y la seña en la flecha)
//   sin        guardar sin encontrarla: el botón se puede tocar siempre, en blanco
//   pista      20 s sin encontrarla: la mano dice hacia dónde, y siguiéndola se llega
//   ninguna    una muestra sin burbuja: la frase de siempre, y el botón se pone azul al recorrer cerca de un campo
//   node probar-meta.mjs   env: COMO=imagen,perillas,… · MUESTRA=cebolla · ANCHO=433 · ZURDO=1 · GRANDE=1 (letra grande) · FUENTE=1 · FOTOS=carpeta
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const V = process.env, ANCHO = +(V.ANCHO || 433), PC = ANCHO >= 900, ALTO = PC ? 1080 : ANCHO < 400 ? 740 : 872, CASOS = (V.COMO || "imagen,perillas,botones,sin,pista,ninguna").split(",");
const A = await arrancar({ raiz: join(dirname(fileURLToPath(import.meta.url)), "../../../interactivos"), salida: V.FOTOS || tmpdir(), puerto: 8476 });
const ev = (e) => A.evalua(e), J = (e) => ev(`JSON.stringify(${e})`).then((s) => JSON.parse(s ?? "null"));
const hasta = async (e, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(`!!(${e})`)) return true; await A.w(50); } return false; };
let mal = 0, van = 0; const ok = (si, que, dato) => { van++; if (!si) mal++; console.log(`  ${si ? "ok " : "MAL"} ${que}${si ? "" : " → " + JSON.stringify(dato)}`); };
const VE = "(e) => e && !e.hidden && !e.closest('[data-fuera]') && e.getClientRects().length";
const botones = () => J(`[...document.querySelectorAll('.om-abajo button')].filter(${VE}).map((b) => b.textContent.trim() + (b.classList.contains('principal') ? ' (azul)' : ' (blanco)')).filter((t) => t.length > 9)`);
const frase = () => J("document.querySelector('.om-frase')?.innerText.replace(/\\s+/g, ' ').trim() || ''"), id = () => J("__demo.ojos().toca().id");
/** todo lo que se lee en la pantalla y lo que dice el lector */ const todo = () => J(`[...document.querySelectorAll('.om-frase .om-titulo, .om-frase .om-texto, .om-largo, .om-abajo button, .om-rotulo, [aria-live]')].filter((e) => e.matches('[aria-live]') || (${VE})(e)).map((e) => e.textContent.trim()).join(' | ')`);
const pulsa = async (/** @type {string} */ t) => { const r = await J(`(() => { const b = [...document.querySelectorAll('.om-abajo button, .om-rotulo button')].filter(${VE}).find((b) => (b.getAttribute('aria-label') || b.textContent).trim().startsWith(${JSON.stringify(t)}) || b.dataset.va === ${JSON.stringify(t)}); if (!b) return null; const q = b.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2, q.width, q.height]; })()`); if (!r) throw new Error(`no está «${t}»: ${JSON.stringify(await botones())}`); await A.toque(r[0], r[1], 120); return r; };
/** nada de lo que se lee ni de los botones tapa la imagen, se sale de la pantalla o se corta; lo que se ve del campo es su círculo */
const cabe = async () => { for (let k = 0; ; k++) { const m = await cabeYa(); if (!m.length || k > 23) return m; await A.w(250); } };      // ya quieto: a media transición las cosas van en camino
const cabeYa = () => J(`(() => { const mal = [], c = document.getElementById('campo').getBoundingClientRect(), cx = c.left + c.width / 2, cy = c.top + c.height / 2, R = c.width / 2; const L = [...document.querySelectorAll('.om-frase .om-titulo, .om-frase .om-texto, .om-frase .om-donde, .om-largo, .om-abajo button, .om-rotulo')].filter(${VE}).filter((e) => e.textContent.trim());
  for (const e of L) { const q = e.getBoundingClientRect(), n = e.textContent.trim().slice(0, 30); if (q.left < 0 || q.right > innerWidth || q.top < 0 || q.bottom > innerHeight) mal.push('se sale: ' + n); if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') mal.push('se corta: ' + n); const dx = Math.max(q.left - cx, 0, cx - q.right), dy = Math.max(q.top - cy, 0, cy - q.bottom), d = Math.hypot(dx, dy); if (d < R - 3 && !e.matches('.om-rotulo')) mal.push('tapa la imagen ' + Math.round(R - d) + ' px: ' + n); }
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { if (L[i].contains(L[j]) || L[j].contains(L[i])) continue; const a = L[i].getBoundingClientRect(), b = L[j].getBoundingClientRect(), w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (w > 2 && h > 2) mal.push('encimados: ' + L[i].textContent.trim().slice(0, 20) + ' / ' + L[j].textContent.trim().slice(0, 20)); } return mal; })()`);
async function abre(/** @type {string} */ como, muestra = V.MUESTRA || "cebolla") {
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=alta${V.ZURDO ? "&zurdo=1" : ""}${como === "botones" ? "&botones=1" : ""}${V.FUENTE ? "&fuente" : ""}`, { ancho: ANCHO, alto: ALTO, movil: !PC, dpr: PC ? 1 : 2, listo: "!!window.__demo?.ojos?.()?.P.activa" }); await hasta("__demo.ojos().D.lista", 15000);
  if (V.GRANDE) await ev("(() => { const k = 'codice-ajustes', x = JSON.parse(localStorage.getItem(k) || '{}'); x.letraGrande = true; localStorage.setItem(k, JSON.stringify(x)); dispatchEvent(new StorageEvent('storage', { key: k })); return 1; })()");
  await ev(`(() => { const D = __demo, E = D.E; E.luz = true; D.ponerMuestra("${muestra}"); D.ponerLaminilla(); E.rev = E.revVis = 0; E.platina = -0.0001; E.micro = 0.0001; D.ojos().irAPaso(5); D.cambio(); return 1; })()`); await hasta("!__demo.cambiando() && !__demo.viajando()"); await A.w(500);
  await ev("(__demo.abrirOcular(), 1)"); if (!(await hasta("__demo.modo() === 'ocular' && !__demo.viajando()", 25000))) throw new Error("no entró al ocular");
  await hasta("__demo.ojos().toca().id === 'enfocar_nitida'", 3000); await hasta("/^(busca|recorre)$/.test(__demo.ojos().toca().id)", 8000); await A.w(900);
}
const CAMPO = () => J("(() => { const q = document.getElementById('campo').getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2, q.width]; })()");
/** px que hay que mover la imagen para centrar la burbuja más cercana */
const falta = () => J(`(() => { const E = __demo.E, c = document.getElementById('campo').getBoundingClientRect().width / 4500, L = __metas, x = E.carroX * 1e6, y = E.carroY * 1e6, q = L.reduce((a, b) => (Math.hypot(b[0] - x, b[1] - y) < Math.hypot(a[0] - x, a[1] - y) ? b : a)); return [(x - q[0]) * c, (y - q[1]) * c]; })()`);
const metas = (muestra = V.MUESTRA || "cebolla") => ev(`fetch('comodidad.json').then((r) => r.json()).then((d) => { window.__metas = d.encontrar['${muestra}'].puntos.filter((q) => q.es === 'burbuja' && q.aumento === 4).map((q) => q.en); return 1; })`);
const foto = async (/** @type {string} */ n) => { if (V.FOTOS) await A.foto(`meta-${ANCHO}${V.ZURDO ? "-zurdo" : ""}${V.GRANDE ? "-grande" : ""}-${V.MUESTRA || "cebolla"}-${n}.png`); };
async function encontrada(/** @type {string} */ como) {
  ok(await hasta("__demo.ojos().toca().id === 'encontrada'", 2500), `${como}: al quedar cerca del centro la da por encontrada`, [await id(), await falta()]); await A.w(700); const f = await frase(), b = await botones();
  ok(f.startsWith("¡Lo encontraste!") && !/aire|burbuja/i.test(await todo()), `${como}: lo dice, sin decir todavía qué es`, [f, await todo()]); ok(b.includes("Guardar lo que veo (azul)"), `${como}: «Guardar» en azul`, b);
  const c = await cabe(); ok(!c.length, `${como}: cabe y nada tapa la imagen`, c); await foto(`${como}-encontrada`);
  ok(await hasta("!!__demo.ojos().busca.pregunta()", 7000), `${como}: después sale su pregunta`); await A.w(900); const p = await frase(), g = await botones(), d = await cabe(); const q = (V.MUESTRA || "cebolla") === "cebolla"; ok((q ? p.startsWith("Fíjate en su borde: ¿esto es una célula?") && !/aire|burbuja/i.test(await todo()) : p.includes("?")) && g.includes("Guardar lo que veo (azul)") && g.includes("Ver la respuesta (blanco)"), `${como}: la pregunta a la vista, con «Ver la respuesta»`, [p, g]); ok(!d.length, `${como}: la pregunta cabe y no tapa la imagen`, d); await foto(`${como}-pregunta`);
}
try {
  for (const como of CASOS) {
    if (como === "ninguna") {
      await abre(como, "charco"); ok((await id()) === "recorre" && (await frase()).startsWith("Recorre la muestra"), "sin burbuja: la frase de siempre", await frase()); ok((await botones()).includes("Guardar lo que veo (blanco)"), "sin burbuja: «Guardar» empieza en blanco", await botones());
      const [x, y, w] = await CAMPO(); for (const d of [-1, 1]) await A.arrastrar(x - d * w * 0.3, y, d * w * 0.6, 0, 16, 20); await A.w(500); ok((await botones()).includes("Guardar lo que veo (azul)"), "sin burbuja: recorrido cerca de un campo, en azul", await botones()); await foto("ninguna"); continue;
    }
    await abre(como); await metas(); const t0 = Date.now(), [x, y, w] = await CAMPO(), f0 = await falta();
    ok((await id()) === "busca" && (await frase()).startsWith("Centra un círculo de borde negro"), `${como}: pide buscarlo`, await frase()); ok((await botones()).includes("Guardar lo que veo (blanco)"), `${como}: «Guardar» se puede tocar, en blanco`, await botones()); ok(Math.hypot(...f0) > w / 6, `${como}: al entrar no está en el centro (a ${Math.round(Math.hypot(...f0))} px de ${Math.round(w / 2)})`, f0);
    const c = await cabe(); ok(!c.length, `${como}: cabe y nada tapa la imagen`, c); await foto(`${como}-busca`);
    if (como === "sin") { await pulsa("Guardar lo que veo"); ok(await hasta("__demo.ojos().P.guardada", 6000) && (await id()) === "guardado", "sin encontrarla también se guarda y sigue", await id()); await A.w(600); await pulsa("Dejar de mirar"); ok(await hasta("__demo.modo() === 'normal' && __demo.ojos().P.cierre", 8000), "y termina la práctica", await frase()); continue; }
    if (como === "imagen") { const q = f0; await A.arrastrar(x - q[0] / 2, y - q[1] / 2, q[0], q[1], 6, 10); }
    if (como === "perillas") { const r = await J("(() => { const q = [...document.querySelectorAll('.om-rotulo')].find((e) => e.textContent.includes('Recorre')).getBoundingClientRect(); return [q.left + q.width / 2, q.top - 40]; })()"), q = f0, o = PC ? [r[0], r[1] - 60] : [ANCHO * 0.76, r[1]]; await A.arrastrar(o[0] - q[0] / 2, o[1] - q[1] / 2, q[0], q[1], 6, 10); }
    if (como === "pista" || como === "botones") {
      const va = await hasta("__demo.ojos().busca.hacia()", 23000), ms = Date.now() - t0; ok(va && ms > 15000, `${como}: a los 20 s dice hacia dónde (${(ms / 1000).toFixed(0)} s contados desde la foto)`, ms); await A.w(900); const h = await J("__demo.ojos().busca.hacia()");
      if (como === "pista") {
        const s = await J(`(() => { const a = document.querySelector('.om-ayuda'), q = a.getBoundingClientRect(); return [!a.hasAttribute('data-fuera'), a.dataset.hacia, q.left, q.top, q.right, q.bottom]; })()`); ok(s[0] && s[1] === h, `pista: la mano señala «${h}»`, s); await foto("pista-mano");
        for (let k = 0; k < 14 && (await id()) === "busca"; k++) { const d = await J("__demo.ojos().busca.hacia()"); if (!d) { await A.w(600); continue; } const [i, j] = { derecha: [1, 0], izquierda: [-1, 0], arriba: [0, -1], abajo: [0, 1] }[d]; await A.arrastrar(x - i * w * 0.08, y - j * w * 0.08, i * w * 0.16, j * w * 0.16, 8, 20); }
      } else {
        ok(await J("!!document.querySelector('.om-brillo:not([data-fuera])')"), "botones: la flecha que toca se ilumina", h); await foto("botones-flecha"); const b = { derecha: "antes", izquierda: "despues", arriba: "abajo", abajo: "arriba" };
        for (let k = 0; k < 60 && (await id()) === "busca"; k++) { const d = await J("__demo.ojos().busca.hacia()"); if (d) await pulsa(b[d]); else await A.w(600); }
      }
    }
    await encontrada(como);
    if (como === "imagen") {
      await pulsa("Ver la respuesta"); await hasta(`(${VE})(document.querySelector('.om-largo')) && document.querySelector('.om-largo').innerText.trim() && [...document.querySelectorAll('.om-abajo button')].filter(${VE}).filter((b) => b.textContent.trim().length > 3).length === 1`, 3000); await A.w(300); const f = await frase(), b = await botones(), t = await cabe(); const l = await J(`((e) => (${VE})(e) ? e.innerText.trim() : '')(document.querySelector('.om-largo'))`); ok(f.includes("?") && l.length > 20 && ((V.MUESTRA || "cebolla") !== "cebolla" || l === "No. Es aire atrapado: un círculo de borde negro y grueso.") && b.length === 1 && b[0].endsWith("(azul)"), "la respuesta sale al pedirla, debajo de la imagen, y queda «Guardar»", [f, l, b]); ok(!t.length, "la respuesta cabe y no tapa la imagen", t); await foto("respuesta");
      await pulsa("Guardar lo que veo"); ok(await hasta("__demo.ojos().P.guardada", 6000), "se guarda", await id());
    }
  }
  ok((await J("window.__errores || []")).length === 0, "sin errores en la página", await J("window.__errores || []"));
} catch (e) { mal++; console.log("  MAL se cortó:", e.message); await foto("corte").catch(() => {}); } finally { A.cerrar(); }
console.log(`${van} revisiones · ${mal} MAL`); process.exit(mal ? 1 : 0);
