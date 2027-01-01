// probar-minijuego.mjs — kit/minijuego.js en Chrome (docs/minijuegos.md, «Cómo se comprueba»): una pieza del molde con un minijuego de muestra, en
// una carpeta temporal. Pide turno:  CARRIL=<carril> node turno.mjs "probar-minijuego" "node probar-minijuego.mjs [carpeta de capturas]"
import { cpSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { LECTURA, PANTALLAS } from "./molde-pruebas.mjs";
import { comodidadDeEjemplo, generar } from "./pieza-nueva.mjs";
import { arrancar } from "./probador.mjs";

const INTER = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), salida = process.argv[2] || join(tmpdir(), "probar-minijuego");
const base = mkdtempSync(join(tmpdir(), "mini-")), raiz = join(base, "plantilla", "interactivos"), id = "mini-prueba";
cpSync(join(INTER, "kit"), join(raiz, "kit"), { recursive: true }); mkdirSync(salida, { recursive: true });
for (const d of ["vendor", "fuentes"]) cpSync(join(INTER, "microscopio-demo", d), join(raiz, "microscopio-demo", d), { recursive: true });
for (const d of ["interfaz", "pagina/fuentes"]) cpSync(join(INTER, "..", d), join(base, "plantilla", d), { recursive: true });
cpSync(join(INTER, "sala-sonidos", "candidatos"), join(raiz, "sala-sonidos", "candidatos"), { recursive: true });
writeFileSync(join(base, "package.json"), '{ "type": "module" }\n'); generar({ id, raiz, comodidad: comodidadDeEjemplo(id), nombre: "Resorte", tipo: "simulador" });
const cambia = (/** @type {string} */ f, /** @type {(t: string) => string} */ h) => { const r = join(raiz, id, f), t = readFileSync(r, "utf8"), n = h(t); if (n === t) throw new Error(`no cambió ${f}`); writeFileSync(r, n); };
cambia(`${id}.js`, (t) => t.replace('import { mecanica }', 'import { conMinijuegos } from "../kit/minijuego.js";\nimport { mecanica }').replace(/\)\] \}\);/, '), conMinijuegos({ "por-dentro": () => import("./mini/por-dentro.js") })] });'));
cambia(`${id}.json`, (t) => { const d = JSON.parse(t); d.minijuegos = [{ id: "por-dentro", invita: "¿Qué pasa por dentro?", idea: "Quieto, las dos fuerzas son iguales.", pasos: ["tensar"] }]; d.momentos = { golpe: { suena: "perilla.tope", vibra: 12 } }; return JSON.stringify(d); });
mkdirSync(join(raiz, id, "mini"));
writeFileSync(join(raiz, id, "mini", "por-dentro.js"), `export function montar(caja, { terminar, quieto, calidad, momento }) {
  window.__mini = { vivos: (window.__mini?.vivos || 0) + 1, veces: (window.__mini?.veces || 0) + 1, quieto, calidad, cuadros: 0 };
  caja.innerHTML = '<canvas style="position:absolute;inset:0;width:100%;height:100%"></canvas><p id="frase" style="position:absolute;left:var(--volver);right:24px;top:20px;margin:0">El resorte jala igual que tú.</p><button type="button" id="ya" style="position:absolute;left:24px;bottom:32px;min-height:56px;font:600 1em Inter,sans-serif;padding:0 24px;background:#fff;color:#0d1015;border:0;border-radius:28px">Ya lo vi</button>';
  let r = requestAnimationFrame(function c() { window.__mini.cuadros++; r = requestAnimationFrame(c); });
  caja.querySelector("#ya").addEventListener("click", () => { momento({ que: "golpe", fuerza: 0.8 }); terminar(); });
  return { cerrar() { cancelAnimationFrame(r); window.__mini.vivos--; } };
}
`);

let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t, /** @type {any} */ d = "") => { console.log(`${c ? "  ok " : "  MAL"} ${t}${d !== "" ? ` · ${d}` : ""}`); if (!c) mal++; };
const tope = setTimeout(() => { console.log("tiempo agotado (4 min)"); process.exit(1); }, 240000);
const A = await arrancar({ raiz, salida, puerto: 8073 }), js = A.evalua, LISTA = "window.__pieza?.abierta === true";
const hasta = async (/** @type {string} */ e, ms = 15000) => { for (let t = 0; t < ms; t += 100) { if (await js(e).catch(() => false)) return true; await A.w(100); } throw new Error(`no llegó: ${e}`); };
const toca = async (/** @type {string} */ sel) => { await hasta(`!!document.querySelector(${JSON.stringify(sel)})`); const p = await js(`(() => { const b = document.querySelector(${JSON.stringify(sel)}); b.scrollIntoView({ block: "nearest" }); const r = b.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2; return { x, y, libre: b.contains(document.elementFromPoint(x, y)) }; })()`); if (!p.libre) throw new Error(`tapado: ${sel}`); await A.toque(p.x, p.y, 150); };
const INVITA = "[data-minijuego] [data-mini]", ESTADO = "JSON.stringify(__pieza.estado())", abierto = () => js("__pieza.mini.abierto");
const tecla = async (/** @type {string} */ k, /** @type {number} */ c) => { for (const type of ["keyDown", "keyUp"]) await A.cdp("Input.dispatchKeyEvent", { type, key: k, code: k, windowsVirtualKeyCode: c }); };
const abrir = async (/** @type {any} */ p) => { await A.abrir(`${id}/index.html?captura=1`, { ...p, dpr: 1, listo: LISTA }); await hasta(LISTA, 40000); await js("document.querySelectorAll('dialog[open]').forEach((d) => d.close()); __pieza.hacer('guia'); 0"); };
try {
  await abrir(PANTALLAS[0]); ok(!(await js("__pieza.revisar()")).length, "la pieza se entiende", (await js("__pieza.revisar()")).join(" | "));
  ok(!(await js(`!!document.querySelector(${JSON.stringify(INVITA)})`)), "al empezar no invita");
  await js("__pieza.mini.fallo(); 0"); ok(!(await js(`!!document.querySelector(${JSON.stringify(INVITA)})`)), "con un error, todavía no");
  await js("__pieza.mini.fallo(); 0"); ok((await js(`document.querySelector(${JSON.stringify(INVITA)})?.textContent`)) === "¿Qué pasa por dentro?" && !(await abierto()), "con dos en el mismo paso invita, y no se abre solo"); await A.foto("invitacion-360.png");
  ok(!(await js("performance.getEntriesByType('resource').some((r) => r.name.includes('/mini/'))")), "el juego no se ha bajado");

  console.log("== a media acción");
  await js("__pieza.poner('perilla_N', 2); 0"); await A.w(150);
  await js(`(() => { const P = __pieza, p = P.pausar; P.pausar = () => { window.__antes = ${ESTADO}; p(); }; const s = P.seguir; P.seguir = () => { window.__despues = ${ESTADO}; s(); }; return 0; })()`);
  await toca(INVITA); await hasta("window.__mini?.vivos === 1"); await A.w(700);
  ok(JSON.parse(await js("__antes")).quieto === false, "se abrió con el resorte moviéndose"); ok((await js(ESTADO)) === (await js("__antes")), "abierto, el estado es idéntico, número por número");
  ok(await js("(() => { const r = document.querySelector('dialog.cv-mini').getBoundingClientRect(); return r.x === 0 && r.y === 0 && r.width === innerWidth && r.height === innerHeight; })()"), "cubre toda la pantalla");
  const c0 = await js("[__mini.cuadros, __pieza.motores.Tlahcuilo.TLA.renderer?.info.render.frame ?? 0]"); await A.w(400); const c1 = await js("[__mini.cuadros, __pieza.motores.Tlahcuilo.TLA.renderer?.info.render.frame ?? 0]");
  ok(c1[0] > c0[0] && c1[1] === c0[1], "dibuja el juego y la pieza no", `juego ${c1[0] - c0[0]}, pieza ${c1[1] - c0[1]}`); await A.foto("abierto-360.png");
  const VOLVER = "(() => { const b = document.querySelector('.cv-mini-volver'), q = b.getBoundingClientRect(), s = b.querySelector('span').getBoundingClientRect(); return { x: q.x, y: q.y, ancho: q.width, alto: q.height, texto: s.width > 20, nombre: b.textContent }; })()";
  const v0 = await js(VOLVER); ok(v0.x <= 16 && v0.y <= 16 && Math.abs(v0.ancho - v0.alto) < 1 && v0.alto >= 48 && !v0.texto && v0.nombre === "Volver", "regresar: redondo, arriba a la izquierda", JSON.stringify(v0));
  await toca("#ya"); await toca("#ya"); await A.w(200); const v1 = await js(VOLVER); ok(v1.x === v0.x && v1.texto && v1.ancho > 88, "al terminar crece ahí mismo y dice «Volver»", JSON.stringify(v1)); await A.foto("terminado-360.png");
  ok(await js(`document.getElementById("frase").getBoundingClientRect().left >= document.querySelector(".cv-mini-volver").getBoundingClientRect().right`), "«Volver» ya crecido no tapa la frase de arriba (--volver)");
  await toca(".cv-mini-volver"); await hasta("!__pieza.mini.abierto");
  ok((await js("__despues")) === (await js("__antes")), "al volver sigue desde el mismo instante"); ok(await js("__mini.vivos === 0 && !document.querySelector('dialog.cv-mini')"), "el juego soltó lo suyo");
  ok((await js("document.activeElement?.dataset.mini")) === "por-dentro" && (await js("document.activeElement.textContent")) === "Verlo otra vez", "el foco regresa a la invitación, que ahora dice «Verlo otra vez»");
  await hasta("__pieza.estado().quieto"); ok(true, "y el resorte termina de moverse");
  await hasta("__pieza.motores.Amatl.C.paginas().then((p) => p.length === 1)"); ok((await js("__pieza.motores.Amatl.C.paginas().then((p) => p.map((x) => x.tipo + ': ' + x.titulo).join())")) === "hallazgo: Quieto, las dos fuerzas son iguales.", "terminó: queda un descubrimiento, uno solo");
  ok((await js("localStorage.getItem('cv-tlamatini:mini:mini-prueba')")) === '["por-dentro"]', "guarda solo que ya lo vio, donde «Terminar clase» lo borra");

  console.log("== salidas");
  // con el resorte quieto la práctica ya avanzó a su pregunta y la invitación queda detrás de ella: se empieza de nuevo ese paso, sin mover la perilla, para que no avance entre una salida y otra
  await js("localStorage.removeItem('cv-tlamatini:mini:mini-prueba'); 0"); await abrir(PANTALLAS[0]); await js("__pieza.mini.fallo(); __pieza.mini.fallo(); 0"); await js("window.__mini = { vivos: 0 }; 0");
  for (const [n, f] of /** @type {[string, () => Promise<any>][]} */ ([["Volver", () => toca(".cv-mini-volver")], ["atrás", () => js("history.back(); 0")], ["Escape", () => tecla("Escape", 27)]])) {
    await toca(INVITA); await hasta("window.__mini.vivos === 1"); await A.w(500); await f(); await hasta("!__pieza.mini.abierto && window.__mini.vivos === 0", 5000).catch(() => {}); await A.w(150);
    ok(!(await abierto()) && !(await js("__pieza.enPausa")) && (await js("location.pathname")).includes(id), `con «${n}» se sale, y la página sigue ahí`);
  }
  const h0 = await js("history.length"), n0 = await js("[document.querySelectorAll('canvas').length, document.querySelectorAll('*').length].join()");
  for (let k = 0; k < 10; k++) { await js("window.__p = __pieza.mini.abrir('por-dentro'); 0"); await hasta("window.__mini.vivos === 1"); await js("__pieza.mini.cerrar(); 0"); await hasta("window.__mini.vivos === 0 && !history.state?.cvMini"); }
  ok((await js("history.length")) <= h0 + 1 && (await js("[document.querySelectorAll('canvas').length, document.querySelectorAll('*').length].join()")) === n0, "diez veces: no se acumulan lienzos, elementos ni pasos de «atrás»");
  ok((await js("__pieza.mini.abrir('por-dentro').then((r) => r.termino); __pieza.mini.cerrar(); 0")) === 0 && (await js("window.__mini.vivos")) === 0 && !(await js("__pieza.enPausa")), "cerrarlo antes de que baje no deja nada abierto");
  await hasta("!history.state?.cvMini"); await A.w(200);

  console.log("== se lee, y quieto no crece");
  for (const p of PANTALLAS) {
    await abrir(p); await js("window.__p = __pieza.mini.abrir('por-dentro'); 0"); await hasta("window.__mini?.vivos === 1"); await A.w(700);
    const m = await js(LECTURA(p.letra)); ok(!m.length, `${p.n}: todo se lee y se toca`, m.join(" | ")); await A.foto(`mini-${p.n}.png`);
  }
  await js("__pieza.mini.cerrar(); 0"); await hasta("!history.state?.cvMini"); await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await js("window.__p = __pieza.mini.abrir('por-dentro'); 0"); await hasta("window.__mini.vivos === 1"); ok(await js("__mini.quieto === true && document.querySelector('dialog.cv-mini').getAnimations().length === 0"), "con «reducir movimiento» aparece sin crecer, y el juego lo sabe");
  const e = A.consola.filter((c) => /^(ERROR|HTTP|RED|error)/.test(c)); ok(!e.length, "consola limpia", e.slice(0, 3).join(" | "));
} catch (e) { ok(false, `se cortó: ${/** @type {Error} */ (e).message}`); await A.foto("cortado.png").catch(() => {}); }
clearTimeout(tope); A.cerrar(); console.log(mal ? `FALLARON ${mal}` : "TODO BIEN"); process.exit(mal ? 1 : 0);
