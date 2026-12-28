// La parte de «npm run revisar:comodidad» que abre la pieza y la usa como quien no sabe: toca todo lo que se ve, suelta a medio camino, arrastra
// la imagen y espera sin hacer nada. Regresa renglones { regla, estado, dice }:
//   mal   se midió y falla          bien   se midió y pasa          ver   se midió, y una persona tiene que decidir          sin   no se pudo medir, con su razón
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { leerPNG } from "../blindaje.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url)), DENTRO = readFileSync(join(AQUI, "en-pagina.js"), "utf8"), LUGAR = readFileSync(join(AQUI, "../../../../interfaz/pruebas/revisar-lugar.js"), "utf8");
/** límites. SENAL_MS y ESPERA_MS salen de COMODIDAD.md (reglas 1 y 6); BLANCO es provisional: lo sustituye el medidor visual del Motor */
export const LIMITES = { SENAL_MS: 1500, ESPERA_MS: 2000, BLANCO: 0.2, PIXEL_BLANCO: 250, ASOMA_MS: 2500 };
/** dónde: arriba, a la derecha, junto a… Sin contrato, es lo único que se puede buscar en una frase */
const DICE_DONDE = /\b(arriba|abajo|derecha|izquierda|centro|en medio|junto|encima|debajo|al lado|orilla|esquina|atrás|enfrente|al frente)\b/i;
const ALTO = /** @type {Record<number, number>} */ ({ 360: 740, 433: 872, 1366: 768, 1920: 1080 });
const DIRECCION = /** @type {Record<string, string>} */ ({ "microscopio-demo": "captura=1&ojos=1&calidad=alta", "dinamometro-molde": "calidad=alta" });

/** @param {{ A: any, id: string, ancho: number, C: any, controles?: string[], foto?: boolean, partes?: string[] }} o @returns {Promise<{ regla: number, estado: string, dice: string }[]>} */
export async function medir({ A, id, ancho, C, controles = [], foto = true, partes = ["carga", "uso", "ayuda"] }) {
  const R = /** @type {{ regla: number, estado: string, dice: string }[]} */ ([]), di = (/** @type {number} */ regla, /** @type {string} */ estado, /** @type {string} */ dice) => { R.push({ regla, estado, dice }); };
  const J = async (/** @type {string} */ x) => JSON.parse((await A.evalua(`JSON.stringify(${x})`)) ?? "null"), L = (/** @type {string} */ x) => J(`__comodo.L.${x}`), movil = ancho < 900, pagina = `interactivos/${id}/index.html`, alto = ALTO[ancho] || 872;
  const hasta = async (/** @type {string} */ x, /** @type {number} */ ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${x})`).catch(() => false)) return Date.now() - t; await A.w(60); } return -1; };
  const abre = async (/** @type {string} */ q, /** @type {string} */ listo) => A.abrir(pagina + (q ? `?${q}` : ""), { ancho, alto, movil, dpr: movil ? 2 : 1, listo });
  const guion = await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `window.__controles = ${JSON.stringify(controles)};${DENTRO}` });
  const captura = async () => leerPNG(Buffer.from((await A.cdp("Page.captureScreenshot", { format: "png" })).result.data, "base64"));
  const blanco = (/** @type {any} */ p) => { let n = 0; for (let i = 0; i < p.w * p.h; i++) if (Math.min(p.d[i * p.n], p.d[i * p.n + 1], p.d[i * p.n + 2]) >= LIMITES.PIXEL_BLANCO) n++; return n / (p.w * p.h); };
  const pc = (/** @type {number} */ x) => `${Math.round(x * 100)} %`;
  /** lo que tapa o se encima: solo eso de la revisión de lugar; botones chicos u orillas son de la interfaz y tienen su prueba */
  const tapa = async (/** @type {any[]} */ protegidas) => { if (!(await A.evalua("!!window.revisaLugar"))) await A.evalua(LUGAR + ";1"); const r = await J(`revisaLugar({ e: 1, regresar: false, protegidas: ${JSON.stringify(protegidas)} }).mal`); return r.filter((/** @type {string[]} */ m) => m[0] === "tapa").map((/** @type {string[]} */ m) => m[1]); };
  const cuelga = async (/** @type {string} */ que, /** @type {number[]} */ reglas, /** @type {() => Promise<void>} */ f) => { try { await f(); } catch (e) { for (const r of reglas) di(r, "sin", `${que}: la prueba se cortó (${String(e instanceof Error ? e.message : e).slice(0, 120)})`); } };

  // ---- 7 y 8 · cómo abre, tal como la abre un alumno: sin nada en el enlace y con el equipo a la cuarta parte de su fuerza, como un celular
  if (partes.includes("carga")) await cuelga("al abrir", [7, 8], async () => {
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 4 }); await abre("", "document.readyState !== 'loading'");
    const portada = await J("(() => { const b = document.querySelector('#empezar'); if (!b) return null; const r = b.getBoundingClientRect(); return r.width ? [r.x + r.width / 2, r.y + r.height / 2] : null; })()");
    if (portada) { await A.evalua("(__mira.empieza(), 1)"); await A.toque(portada[0], portada[1], 0); } else { await abre("nada=1", "window.__mira && (__mira.desde || (__mira.empieza(), 1))"); }
    await A.w(8000); const a = (await J("__mira.asomados()")).filter((/** @type {any} */ x) => x.ms <= LIMITES.ASOMA_MS), n = await J("__mira.cuadros");
    if (n < 20) di(7, "sin", `al abrir solo se alcanzaron a ver ${n} cuadros`); else if (a.length) di(7, a.length >= 3 ? "mal" : "ver", `al abrir se asoman ${a.length} botones que luego se van solos: ${a.slice(0, 5).map((/** @type {any} */ x) => `«${x.que}» (${(x.ms / 1000).toFixed(1)} s)`).join(", ")}`); else di(7, "bien", "al abrir nada se asoma y se va");
    const b = blanco(await captura()); di(8, b > LIMITES.BLANCO ? "ver" : "bien", `al abrir, ${pc(b)} de la pantalla en blanco puro (límite provisional: ${pc(LIMITES.BLANCO)})`);
    if (foto) await A.foto(`${id}-${ancho}-abre.png`); await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
  });
  await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });

  // ---- el resto, paso por paso
  await cuelga("al usarla", [1, 2, 3, 4, 5, 6, 9], async () => {
    if (!partes.includes("uso") && !partes.includes("ayuda")) return;
    if (partes.includes("uso") || DIRECCION[id]) { await abre(DIRECCION[id] || "", id === "microscopio-demo" ? "!!window.__demo?.ojos?.()?.P.activa" : id.endsWith("-molde") || C ? "window.__pieza?.abierta === true" : "document.readyState === 'complete'"); }
    if (!DIRECCION[id]) { const p = await J("(() => { const b = document.querySelector('#empezar'); if (!b) return null; const r = b.getBoundingClientRect(); return r.width ? [r.x + r.width / 2, r.y + r.height / 2] : null; })()"); if (p) { await A.toque(p[0], p[1], 0); await hasta("!document.querySelector('#cargando:not([hidden])')", 9000); await A.w(1800); } }
    if (!(await A.evalua("!!__comodo.L"))) { const t = await tapa([]); di(7, t.length ? "mal" : "bien", t.length ? `se enciman: ${t.slice(0, 3).join(" · ")}` : "ningún texto ni botón encima de otro"); for (const r of [1, 2, 3, 4, 5, 6, 9]) di(r, "sin", "la pieza no presta su lector (window.__comodidad): no se pudo jugar"); return; }
    await A.evalua("(async () => { const q = __comodo.L; if (q.quieta) for (let k = 0; k < 60 && !q.quieta(); k++) await new Promise((r) => setTimeout(r, 50)); })()"); await A.w(500);
    const nombres = await L("nombre"), valores = await L("valores"), acciones = await L("acciones()"), nom = (/** @type {string} */ c) => C?.controles?.[c]?.nombre?.toLowerCase() || nombres[c] || c, dec = (/** @type {string} */ p) => (C?.pasos || []).find((/** @type {any} */ x) => x.id === p);
    const quieta = async () => { await hasta("__comodo.L.quieta()", 5000); await A.w(350); }, ir = async (/** @type {string} */ p) => { await A.evalua(`__comodo.L.irA(${JSON.stringify(p)})`); await quieta(); };
    /** qué valores cambiaron de verdad */
    const cambio = (/** @type {any} */ a, /** @type {any} */ b) => Object.keys(b).filter((k) => (typeof b[k] === "number" ? Math.abs(b[k] - (a[k] ?? 0)) > 1e-7 : a[k] !== b[k]));
    const deQuien = (/** @type {string} */ k) => Object.keys(valores).find((c) => valores[c].includes(k));
    if (partes.includes("uso")) {
    const sinMover = /** @type {Record<string, Set<string>>} */ ({}), otraCosa = /** @type {Record<string, Set<string>>} */ ({}), malDonde = /** @type {string[]} */ ([]), tapan = /** @type {string[]} */ ([]), hace = /** @type {string[]} */ ([]); let probados = 0, movidos = 0, vistos = 0;
    for (const p of acciones) {
      await ir(p); const generica = p === "libre";
      if (!generica) { const frase = await L("frase()"), d = dec(p); if (d ? !d.donde || !(await J("__comodo.leido()")).join(" ").includes(d.donde) : !DICE_DONDE.test(frase)) malDonde.push(`«${frase}»`);
        const b = await J("(() => { const b = __comodo.L.principal(); return b ? { dice: b.textContent.trim(), apagado: b.disabled } : null; })()"); if (b && !b.apagado) { const a = await L("estado()"); await A.evalua("(__comodo.L.principal().click(), 1)"); await A.w(700); const c = cambio(a, await L("estado()")).filter((k) => deQuien(k)); if (c.length) hace.push(`«${b.dice}» en «${frase}»`); await ir(p); } }
      const K = await L("controles()"), usa = await L("usa()"), cajas = usa.filter((/** @type {string} */ c) => K[c]?.ve).map((/** @type {string} */ c) => ({ left: K[c].x - 20, right: K[c].x + 20, top: K[c].y - 20, bottom: K[c].y + 20, que: nom(c) })); for (const t of await tapa(cajas)) tapan.push(t);
      for (const c of Object.keys(K)) {
        if (!K[c].ve) continue; vistos++; await ir(p); const q = (await L("controles()"))[c]; if (!q.ve) continue; const espera = (C?.dedo?.todavia_no || []).find((/** @type {any} */ x) => x.control === c && x.pasos.includes(p)), antes = await L("estado()"), leido = new Set(await J("__comodo.leido()"));
        const toca = (await L("toca")).includes(c); await A.puntero("abajo", q.x, q.y); await A.w(60);
        if (!toca) for (let k = 1; k <= 8; k++) { await A.puntero("mover", q.x + (q.x > ancho * 0.7 ? -5 : 5) * k, q.y - 6 * k); await A.w(18); }
        const durante = await L("estado()"), lleva = await L("lleva()"); await A.puntero("arriba", q.x + (toca ? 0 : 40), q.y - (toca ? 0 : 48)); await A.w(toca ? 350 : 160); const despues = await L("estado()"), ks = [...new Set([...cambio(antes, durante), ...cambio(antes, despues)])]; probados++;
        if (generica) { if (ks.length) movidos++; else (sinMover[c] ||= new Set()).add(p); continue; }
        const suyo = lleva === c || ks.some((k) => valores[c]?.includes(k)), ajeno = [...new Set(ks.map(deQuien).filter((x) => x && x !== c))];
        if (suyo) movidos++; else { const nuevo = (await J("__comodo.leido()")).filter((/** @type {string} */ t) => !leido.has(t)); if (!(espera && nuevo.some((/** @type {string} */ t) => t.includes(espera.dice)))) (sinMover[c] ||= new Set()).add(p); }
        for (const x of ajeno) (otraCosa[`${nom(c)} → ${nom(/** @type {string} */ (x))}`] ||= new Set()).add(p);
      }
    }
    const junta = (/** @type {Record<string, Set<string>>} */ o, /** @type {(k: string) => string} */ n) => Object.entries(o).map(([k, v]) => `${n(k)}${[...v][0] === "libre" ? "" : ` (${[...v].join(", ")})`}`).join(" · "), generica = acciones[0] === "libre";
    if (!generica) { di(1, malDonde.length ? "mal" : "bien", malDonde.length ? `la frase no dice dónde: ${malDonde.join(", ")}` : "cada frase dice dónde"); di(2, hace.length ? "mal" : "bien", hace.length ? `el botón principal hace el paso: ${hace.join(", ")}` : "el botón principal no hace ningún paso"); }
    if (!probados) for (const r of [3, 4]) di(r, "sin", "no encontré en pantalla ningún control de los que declara");
    else if (generica) { di(3, Object.keys(sinMover).length ? "ver" : "bien", `${movidos} de ${probados} controles a la vista responden al dedo${Object.keys(sinMover).length ? `; no: ${junta(sinMover, nom)}. Puede que pidan otro gesto` : ""}`); di(4, "sin", "la pieza no dice qué valor mueve cada control"); }
    else { const s = Object.keys(sinMover).length, o = Object.keys(otraCosa).length; di(3, s ? "mal" : "bien", s ? `se ve y no se mueve, sin decir por qué: ${junta(sinMover, nom)}` : `todo lo que se ve se mueve (${probados} toques)`); di(4, o ? "mal" : "bien", o ? `tocas uno y se mueve otro: ${junta(otraCosa, (k) => k)}` : `en ${probados} toques, ninguno movió otra parte`); }
    { const t = [...new Set(tapan)]; di(7, t.length ? "mal" : "bien", t.length ? `tapado: ${t.slice(0, 4).join(" · ")}` : "nada tapa el control del paso ni se encima"); }

    // 9, 4 y 5 · lo que se mira de cerca: se arrastra la imagen, y los rótulos dicen para qué
    const conImagen = (await L("pasos()")).at(-1); if (!generica) { await ir(conImagen); await A.w(900); const im = await L("imagen()"), rot = await L("rotulos()");
      if (im) { const a = await L("estado()"); await A.arrastrar(im.x, im.y, 46, 12, 8, 24); await A.w(150); const k = cambio(a, await L("estado()")), suyas = await L("mueveImagen"), otra = [...new Set(k.map(deQuien).filter((x) => x && !suyas.includes(x)))];
        di(9, k.some((x) => suyas.includes(x)) ? "bien" : "mal", k.some((x) => suyas.includes(x)) ? "arrastrar la imagen la recorre" : `en «${await L("frase()")}», arrastrar la imagen no la mueve`); if (otra.length) di(4, "mal", `arrastras la imagen y se mueve ${otra.map((x) => nom(/** @type {string} */ (x))).join(" y ")}`);
        const b = blanco(await captura()); di(8, b > LIMITES.BLANCO ? "mal" : "bien", `en la vista de cerca, ${pc(b)} de la pantalla en blanco puro (límite provisional: ${pc(LIMITES.BLANCO)})`); if (foto) await A.foto(`${id}-${ancho}-cerca.png`); }
      if (rot.length) { const leido = (await J("__comodo.leido()")).join(" "), ks = Object.entries(C?.controles || {}), mudos = rot.filter((/** @type {string} */ t) => !ks.some(([, c]) => /** @type {any} */ (c).nombre?.includes(t) && /** @type {any} */ (c).oficio?.hace && leido.includes(/** @type {any} */ (c).oficio.hace))); di(5, mudos.length ? "mal" : "bien", mudos.length ? `el letrero solo dice ${mudos.map((/** @type {string} */ t) => `«${t}»`).join(" y ")}: no dice qué hace cada uno` : "cada letrero dice qué hace"); }
      else di(5, "sin", "no hay letreros de las manos que revisar en pantalla"); }
    else { di(5, "sin", "la pieza no declara el oficio de cada mano"); di(9, "sin", "la pieza no dice qué se explora"); }
    }

    // ---- lo que pasa sin tocar, y cuando algo se queda en la mano
    if (partes.includes("ayuda") && acciones[0] !== "libre") {
      const p = acciones[0]; await ir(p); await A.evalua("(async () => { const L = __comodo.L; window.__s = { t0: performance.now(), senal: -1, cam: L.camara(), movio: false }; const f = () => { if (!window.__s) return; if (__s.senal < 0 && L.senal()) __s.senal = performance.now() - __s.t0; if (L.camara() !== __s.cam) __s.movio = true; requestAnimationFrame(f); }; f(); })()");
      await hasta("__s.senal >= 0", 10500); await A.w(800); const s = await J("({ ...__s })"); di(1, s.senal >= 0 && s.senal <= LIMITES.SENAL_MS ? "bien" : "mal", s.senal < 0 ? `en «${await L("frase()")}», en 10 s nada señala la parte` : `en «${await L("frase()")}», la parte se señala a los ${(s.senal / 1000).toFixed(1)} s (límite: ${LIMITES.SENAL_MS / 1000})`);
      di(8, s.movio ? "mal" : "bien", s.movio ? "la cámara se mueve sin que nadie la toque" : "sin tocar, la cámara se queda quieta");
      // la tecla Tab prende «Mover con botones» sin decirlo; muchos teclados la mandan
      await ir(p); const leido = new Set(await J("__comodo.leido()")), a = await L("estado()"); for (const type of ["keyDown", "keyUp"]) await A.cdp("Input.dispatchKeyEvent", { type, key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 }); await A.w(700);
      const b = await J("(() => { const b = __comodo.L.principal(); return b ? b.textContent.trim() : ''; })()"); if (b) { const dijo = (await J("__comodo.leido()")).filter((/** @type {string} */ t) => !leido.has(t) && t !== b); await A.evalua("(__comodo.L.principal().click(), 1)"); await A.w(700); const c = cambio(a, await L("estado()")).filter((k) => deQuien(k)); if (c.length) di(2, "mal", `con una sola tecla Tab, el botón azul «${b}» hace el paso${dijo.some((/** @type {string} */ t) => /botones/i.test(t)) ? "" : ", y nada dice que ese modo se prendió"}`); else di(2, "bien", "con la tecla Tab, el botón azul no hace el paso"); }
      const t = await L("tomar()"); if (!t) di(6, "sin", "no hay en estos pasos algo que se quede en la mano, o la pieza no lo dice");
      else { await ir(t.paso); const q = await L("tomar()"), ya = new Set(); await A.puntero("abajo", q.x, q.y); await A.w(80); for (let k = 1; k <= 12; k++) { await A.puntero("mover", q.x - 3 * k, q.y - 6 * k); await A.w(24); } const tenia = await L("lleva()"); for (const x of await J("__comodo.leido()")) ya.add(x); await A.puntero("arriba", q.x - 36, q.y - 72);
        if (!tenia) di(6, "sin", `no se pudo tomar ${nom(q.que)} para probarlo`); else { const nuevos = new Set(), t0 = Date.now(); while (Date.now() - t0 < LIMITES.ESPERA_MS + 300) { for (const x of await J("__comodo.leido()")) if (!ya.has(x) && !/^soltar$/i.test(x)) nuevos.add(x); await A.w(120); } const sigue = await L("lleva()"), n = [...nuevos], avisa = n.some((x) => (C?.dedo?.en_la_mano?.[q.que] ? x.includes(C.dedo.en_la_mano[q.que]) : /mano|suelta|llév/i.test(x)));
          if (!sigue) di(6, "mal", `al levantar el dedo, ${nom(q.que)} se suelta sola`); else di(6, avisa ? "bien" : "mal", avisa ? `se queda en la mano y lo dice: «${n[0]}»` : `levantas el dedo y ${nom(q.que)} se queda en la mano; en ${LIMITES.ESPERA_MS / 1000} s nada lo dice${n.length ? ` (solo sale ${n.map((x) => `«${x}»`).join(", ")})` : ""}`); if (foto) await A.foto(`${id}-${ancho}-en-la-mano.png`); } }
    }
  });
  await A.cdp("Page.removeScriptToEvaluateOnNewDocument", { identifier: guion.result.identifier });
  return R;
}
