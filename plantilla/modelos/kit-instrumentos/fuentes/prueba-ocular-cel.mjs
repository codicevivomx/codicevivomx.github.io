// prueba-ocular-cel.mjs <micro|estereo> [carpeta de fotos] — el 3D chico bajo el ocular, con toques reales (CDP), en
// celulares de 360, 390 y 412 px de ancho con DPR 3 y calidad ligera (11 dic, el cel de Gato). Revisa:
//   · se dibuja a la resolución real (lienzo = CSS × 3) y no tapa el campo ni la fila de botones;
//   · un dedo en vacío gira la vista sin mover ningún control; un dedo en la perilla la gira y la cámara no se mueve;
//   · dos dedos acercan o alejan, también si uno cae en la perilla (a la vez, tarde y ya movido 12 px, cerrando), y la
//     perilla no cambia («girar la vista nunca gira un tornillo por accidente»);
//   · límites: tras giros y pellizcos enormes las piezas siguen en el cuadro y la distancia tiene topes;
//   · Guíame acerca la cámara a la pieza del paso y «Ver todo» regresa al encuadre de todos los controles.
// Con el semáforo: node turno.mjs "prueba-ocular-cel" "node prueba-ocular-cel.mjs micro && node prueba-ocular-cel.mjs estereo"
import "./armado-al-dia.mjs";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFile, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";
const pieza = process.argv[2] || "micro", SAL = process.argv[3] || tmpdir();
const M = pieza === "micro";
const DIR = M ? "microscopio-demo" : "estereoscopio", H = M ? "__demo" : "__estereo";
const RAIZ = fileURLToPath(new URL("../../../interactivos", import.meta.url)), PUERTO = 8063;
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".glb": "model/gltf-binary", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".wasm": "application/wasm" };
const srv = createServer((q, r) => { const f = join(RAIZ, decodeURIComponent(q.url.split("?")[0])); readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); }); }).listen(PUERTO);
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-"))}`, "--hide-scrollbars", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 60 && !ws; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(), errores = [];
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } if (m.method === "Runtime.exceptionThrown") errores.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") errores.push("consola: " + m.params.args.map((a) => a.value || a.description).join(" ")); });
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => { const r = (await cdp("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result; if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result?.value; };
const toque = (type, puntos) => cdp("Input.dispatchTouchEvent", { type, touchPoints: puntos.map(([x, y, i]) => ({ x, y, id: i, radiusX: 4, radiusY: 4, force: 1 })) });
async function arrastre(x, y, dx, dy, pasos = 10) {
  await toque("touchStart", [[x, y, 1]]); await w(30);
  for (let k = 1; k <= pasos; k++) { await toque("touchMove", [[x + dx * k / pasos, y + dy * k / pasos, 1]]); await w(16); }
  await toque("touchEnd", []); await w(60);
}
// pellizco: el dedo A baja en a; el B baja `tarde` ms después en b (si A ya se movió `antes` px); se separan `abre` px cada uno
async function pellizco(a, b, { tarde = 30, antes = 0, abre = 70, pasos = 10 } = {}) {
  await toque("touchStart", [[a.x, a.y, 1]]);
  let ax = a.x;
  if (antes) for (let k = 1; k <= 3; k++) { ax = a.x + antes * k / 3; await toque("touchMove", [[ax, a.y, 1]]); await w(16); }
  await w(tarde);
  await toque("touchStart", [[ax, a.y, 1], [b.x, b.y, 2]]); await w(20);
  const ux = Math.sign(b.x - a.x) || 1, uy = Math.sign(b.y - a.y) || 0;
  for (let k = 1; k <= pasos; k++) {
    const d = abre * k / pasos;
    await toque("touchMove", [[ax - ux * d, a.y - uy * d, 1], [b.x + ux * d, b.y + uy * d, 2]]); await w(16);
  }
  await toque("touchEnd", [[b.x + ux * abre, b.y + uy * abre, 2]]); await w(20);
  await toque("touchEnd", []); await w(80);
}
const ANCHOS = (process.env.ANCHOS || "360x800,390x844,412x915").split(",").map((s) => s.split("x").map(Number));
const res = []; let fallas = 0;
const ok = (nombre, cond, extra = "") => { res.push(`${cond ? "✓" : "✗"} ${nombre}${extra ? " · " + extra : ""}`); if (!cond) fallas++; };
const CLAVES = M ? ["platina", "micro", "rev", "carroX", "carroY", "diafragma", "intensidad", "pinza", "lam"] : ["altura", "ipd", "dioptria", "aumento"];
const valores = () => ev(`JSON.stringify(Object.fromEntries(${JSON.stringify(CLAVES)}.map(k => [k, ${H}.E[k]])))`);
const cam = () => ev(`JSON.stringify({p: ${H}.cam(), t: ${H}.objetivo().map(v => +v.toFixed(5))})`).then(JSON.parse);
const dist = (c) => Math.hypot(c.p[0] - c.t[0], c.p[1] - c.t[1], c.p[2] - c.t[2]);
const igual = (a, b, tol = 1e-4) => a.p.every((v, i) => Math.abs(v - b.p[i]) < tol) && a.t.every((v, i) => Math.abs(v - b.t[i]) < tol);
const PERILLA = M ? "macro" : "enfoque";
const quieto = () => w(M ? 700 : 900);   // la inercia de la cámara se acaba
try {
  await cdp("Runtime.enable"); await cdp("Page.enable");
  for (const [ancho, alto] of ANCHOS) {
    const et = `${ancho}×${alto}`;
    await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: 3, mobile: true });
    await cdp("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/${DIR}/index.html?captura=inicio&calidad=ligera` });
    for (let i = 0; i < 120; i++) { await w(200); if (await ev(`(() => { const b = document.getElementById("empezar"); if (b && b.offsetParent) b.click(); const c = document.getElementById("cargando"); return !!c && c.hidden && !!window.${H}; })()`).catch(() => false) === true) break; }
    await w(1500);
    await ev("(() => { const b = document.getElementById('bienvenida-saltar'); if (b && b.offsetParent) b.click(); })()"); await w(400);
    await ev(M ? `${H}.abrirOcular(true)` : `${H}.abrirOcular()`); await w(1800);
    // 1. tamaño y resolución
    const med = JSON.parse(await ev(`JSON.stringify((() => { const r = (s) => { const e = document.querySelector(s); const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map(Math.round); };
      const cv = document.querySelector("#lienzo-o canvas"); return { lienzo: r("#lienzo-o"), campo: r(".campo"), fila: r(".o-fila"), px: [cv.width, cv.height], css: [cv.clientWidth, cv.clientHeight], dpr: devicePixelRatio, cal: document.documentElement.dataset.calidad || "" }; })())`));
    res.push(`— ${et}: lienzo ${med.lienzo[2] - med.lienzo[0]}×${med.lienzo[3] - med.lienzo[1]} (y ${med.lienzo[1]}) · campo ${med.campo[2] - med.campo[0]}×${med.campo[3] - med.campo[1]} · lienzo ${med.px.join("×")} px`);
    ok(`${et} resolución real (×3)`, med.px[0] === Math.round(med.css[0] * 3) && med.px[1] === Math.round(med.css[1] * 3), `${med.px} vs css ${med.css}`);
    ok(`${et} no tapa el campo ni la fila`, med.lienzo[1] >= med.fila[3] && med.lienzo[1] >= med.campo[3]);
    await cdp("Page.captureScreenshot", { format: "png" }).then((f) => writeFileSync(join(SAL, `oc5-${pieza}-${ancho}.png`), Buffer.from(f.result.data, "base64")));
    // un punto vacío del 3D (sin pieza bajo el dedo), lejos de «Ver todo»
    const vacio = JSON.parse(await ev(`JSON.stringify((() => { const b = document.querySelector("#lienzo-o").getBoundingClientRect();
      for (const fy of [0.5, 0.35, 0.65, 0.25, 0.8]) for (const fx of [0.12, 0.88, 0.2, 0.8]) { const x = b.left + b.width * fx, y = b.top + b.height * fy;
        if (document.elementFromPoint(x, y)?.tagName !== "CANVAS") continue;
        if (${M ? `${H}.controlEn(x, y) || ${H}.parteEn(x, y)` : `${H}.nodoEn(x, y)`}) continue; return { x: Math.round(x), y: Math.round(y) }; } return null; })())`));
    ok(`${et} hay vacío para girar`, !!vacio, JSON.stringify(vacio));
    if (!vacio) continue;
    // 2. un dedo en vacío gira la vista; no mueve nada
    let v0 = await valores(), c0 = await cam();
    await arrastre(vacio.x, vacio.y, vacio.x > ancho / 2 ? -90 : 90, 0); await quieto();
    let c1 = await cam(), v1 = await valores();
    ok(`${et} un dedo en vacío gira la vista`, !igual(c0, c1), `Δ ${Math.hypot(...c1.p.map((v, i) => v - c0.p[i])).toFixed(4)}`);
    ok(`${et} … sin mover ningún control`, v0 === v1, v0 === v1 ? "" : `${v0} → ${v1}`);
    // 3. un dedo en la perilla la mueve; la cámara no se mueve
    await ev(`document.getElementById("o-vertodo").click()`); await quieto();
    const p = await ev(`${H}.pantallaControl("${PERILLA}")`);
    c0 = await cam(); v0 = await valores();
    await arrastre(p.x, p.y, 0, -40, 8); await quieto();
    c1 = await cam(); v1 = await valores();
    ok(`${et} un dedo en ${PERILLA} lo gira`, v0 !== v1, `${v0} → ${v1}`);
    ok(`${et} … y la cámara no se mueve`, igual(c0, c1));
    // 4. pellizco con un dedo en la perilla: acerca/aleja y la perilla no cambia
    for (const [nombre, o] of [["a la vez", { tarde: 20 }], ["tarde y ya movido 12 px", { tarde: 90, antes: 12 }], ["cerrando", { tarde: 20, abre: -45 }]]) {
      await ev(`document.getElementById("o-vertodo").click()`); await quieto();
      const pp = await ev(`${H}.pantallaControl("${PERILLA}")`);
      const b = { x: pp.x > ancho / 2 ? pp.x - 120 : pp.x + 120, y: pp.y };
      c0 = await cam(); v0 = await valores();
      await pellizco(pp, b, o); await quieto();
      c1 = await cam(); v1 = await valores();
      ok(`${et} pellizco con un dedo en ${PERILLA} (${nombre}) acerca/aleja`, Math.abs(dist(c1) - dist(c0)) > 0.002, `dist ${dist(c0).toFixed(4)} → ${dist(c1).toFixed(4)}`);
      ok(`${et} … sin girar ${PERILLA}`, v0 === v1, v0 === v1 ? "" : `${v0} → ${v1}`);
    }
    // 5. pellizco en vacío
    await ev(`document.getElementById("o-vertodo").click()`); await quieto();
    c0 = await cam(); v0 = await valores();
    const bx = { x: vacio.x > ancho / 2 ? vacio.x - 100 : vacio.x + 100, y: vacio.y };
    await pellizco(vacio, bx, { abre: 50 }); await quieto();
    c1 = await cam(); v1 = await valores();
    ok(`${et} pellizco en vacío acerca`, dist(c1) < dist(c0) - 0.002, `dist ${dist(c0).toFixed(4)} → ${dist(c1).toFixed(4)}`);
    ok(`${et} … sin mover ningún control`, v0 === v1);
    // 6. límites: giros y pellizcos enormes; el microscopio sigue en el cuadro
    await ev(`document.getElementById("o-vertodo").click()`); await quieto();
    const base = await cam();
    for (const [dx, dy] of [[-600, 0], [-600, 0], [0, 500], [0, -900], [900, 0], [900, 0]]) {
      const v = JSON.parse(await ev(`JSON.stringify((() => { const b = document.querySelector("#lienzo-o").getBoundingClientRect(); for (const fy of [0.5, 0.3, 0.7, 0.85, 0.15]) for (const fx of [0.5, 0.15, 0.85, 0.3, 0.7]) { const x = b.left + b.width * fx, y = b.top + b.height * fy; if (document.elementFromPoint(x, y)?.tagName === "CANVAS" && !${M ? `${H}.controlEn(x, y)` : `${H}.nodoEn(x, y)`}) return { x, y }; } return null; })())`));
      if (v) await arrastre(v.x, v.y, dx * 0.4, dy * 0.4, 12);
    }
    await quieto();
    const lim = JSON.parse(await ev(`JSON.stringify((() => { const b = document.querySelector("#lienzo-o").getBoundingClientRect(); const out = {}; for (const c of ${JSON.stringify(M ? ["macro", "revolver", "interruptor"] : ["enfoque", "selector", "interruptor_arriba"])}) { const p = ${H}.pantallaControl(c); out[c] = !!p && p.x >= b.left - 4 && p.x <= b.right + 4 && p.y >= b.top - 4 && p.y <= b.bottom + 4; } return out; })())`));
    ok(`${et} tras girar mucho, las piezas siguen en el cuadro`, Object.values(lim).every(Boolean), JSON.stringify(lim));
    const v2 = JSON.parse(await ev(`JSON.stringify((() => { const b = document.querySelector("#lienzo-o").getBoundingClientRect(); for (const fy of [0.5, 0.3, 0.7]) for (const fx of [0.5, 0.3, 0.7, 0.15, 0.85]) { const x = b.left + b.width * fx, y = b.top + b.height * fy; if (document.elementFromPoint(x, y)?.tagName === "CANVAS" && !${M ? `${H}.controlEn(x, y)` : `${H}.nodoEn(x, y)`}) return { x, y }; } return null; })())`));
    const centro = { x: ancho / 2, y: (med.lienzo[1] + med.lienzo[3]) / 2 };
    for (let k = 0; k < 4; k++) await pellizco({ x: centro.x - 30, y: centro.y }, { x: centro.x + 30, y: centro.y }, { abre: 60 });   // abrir = acercar
    await quieto();
    const cerca = await cam();
    for (let k = 0; k < 5; k++) await pellizco({ x: centro.x - 110, y: centro.y }, { x: centro.x + 110, y: centro.y }, { abre: -80 });   // cerrar = alejar
    await quieto();
    const lejos = await cam();
    ok(`${et} acercar tiene tope`, dist(cerca) > dist(base) * 0.3, `${dist(cerca).toFixed(4)} (base ${dist(base).toFixed(4)})`);
    ok(`${et} alejar tiene tope`, dist(lejos) < dist(base) * 1.3, `${dist(lejos).toFixed(4)}`);
    // 7. «Ver todo» regresa al encuadre de todos los controles
    await ev(`document.getElementById("o-vertodo").click()`); await quieto();
    const vt = await cam();
    ok(`${et} «Ver todo» regresa`, igual(vt, base, 2e-3), `${vt.p} vs ${base.p}`);
    // 8. Guíame: el paso lleva la cámara a su pieza
    if (M) {
      await ev(`${H}.abrirGuia(); 1`); await w(400);
      await ev(`${H}.irPaso(1); 1`); await w(1500);
    } else {
      await ev(`${H}.abrirGuia(); 1`); await w(400);
      await ev(`${H}.irPaso(2); 1`); await w(1500);
    }
    const g = await ev(M ? `${H}.guia()` : `${H}.guia().control`);
    const cg = await cam();
    const enCuadro = await ev(`(() => { const b = document.querySelector("#lienzo-o").getBoundingClientRect(); const p = ${H}.pantallaControl(${JSON.stringify(g)}); return !!p && p.x >= b.left && p.x <= b.right && p.y >= b.top && p.y <= b.bottom; })()`);
    ok(`${et} Guíame (${g}) acerca la cámara a su pieza`, !!g && !igual(cg, base, 2e-3) && dist(cg) < dist(base) && enCuadro, `dist ${dist(cg).toFixed(4)} vs ${dist(base).toFixed(4)}`);
    await cdp("Page.captureScreenshot", { format: "png" }).then((f) => writeFileSync(join(SAL, `oc5-${pieza}-${ancho}-guia.png`), Buffer.from(f.result.data, "base64")));
    await ev(`document.getElementById("o-vertodo").click()`); await quieto();
    ok(`${et} «Ver todo» con Guíame regresa a todo`, igual(await cam(), base, 2e-3));
  }
} catch (e) { res.push("✗ ERROR " + e.message); fallas++; }
finally { ws.close(); ch.kill(); srv.close(); }
ok("sin errores en la página", errores.length === 0, errores[0] || "");
console.log(res.join("\n"));
console.log(`${pieza}: ${res.filter((r) => r.startsWith("✓")).length} bien, ${fallas} mal · errores de página ${errores.length} ${errores.slice(0, 3).join(" | ")}`);
process.exitCode = fallas ? 1 : 0;
