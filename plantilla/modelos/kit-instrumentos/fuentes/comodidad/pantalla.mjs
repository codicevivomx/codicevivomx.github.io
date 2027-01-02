// La parte de «npm run revisar:comodidad» que abre la pieza y la usa como quien no sabe: toca todo lo que se ve, suelta a medio camino, arrastra
// la imagen y espera sin hacer nada. Regresa renglones { regla, estado, dice }:
//   mal   se midió y falla          bien   se midió y pasa          ver   se midió, y una persona tiene que decidir          sin   no se pudo medir, con su razón
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { CON_TOPE } from "../../../../interactivos/kit/contrato.js";
import { leePaso } from "../../../../interactivos/kit/frases.js";
import { leerPNG } from "../blindaje.mjs";
import { esTierra } from "../revisar-reglas.mjs";
import { vigila } from "./choque.js";

const AQUI = dirname(fileURLToPath(import.meta.url)), DENTRO = `window.__choque = ${vigila}; window.__esTierra = ${esTierra};` + readFileSync(join(AQUI, "en-pagina.js"), "utf8"), LUGAR = readFileSync(join(AQUI, "../../../../interfaz/pruebas/revisar-lugar.js"), "utf8");
/** límites. SENAL_MS y ESPERA_MS salen de COMODIDAD.md (reglas 1 y 6); BLANCO es provisional: lo sustituye el medidor visual del Motor */
export const LIMITES = { SENAL_MS: 1500, ESPERA_MS: 2000, BLANCO: 0.2, PIXEL_BLANCO: 250, ASOMA_MS: 2500, VISTA_MS: 300, OTRA_VISTA: 0.25, TOPE_MS: 2300, AVISO_MS: 7000 /* lo que se espera a que se borre un aviso anterior */, CREMA: 0.05 /* 28 dic: las portadas limpias traen menos de 2 %; las crema, más de 7 % */ };
/** una imagen en cuadritos de gris, para saber cuánto se parecen dos momentos @param {{ w: number, h: number, n: number, d: any }} p */
const grises = (p) => { const X = 24, Y = Math.max(12, Math.round((24 * p.h) / p.w)), r = new Float64Array(X * Y), c = new Float64Array(X * Y); for (let y = 0; y < p.h; y += 2) for (let x = 0; x < p.w; x += 2) { const i = (y * p.w + x) * p.n, k = Math.floor((y * Y) / p.h) * X + Math.floor((x * X) / p.w); r[k] += (p.d[i] + p.d[i + 1] + p.d[i + 2]) / 3; c[k]++; } return r.map((v, k) => v / (c[k] || 1)); };
const distinto = (/** @type {Float64Array} */ a, /** @type {Float64Array} */ b) => { if (a.length !== b.length) return 1; let n = 0; for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 14) n++; return n / a.length; };
/** vistas quietas que no son ni la portada ni la práctica: lo que se asoma mientras carga. Sin portada no hay nada que perdonar al principio: la primera vista también cuenta @param {{ t: number, png: Buffer, g: Float64Array }[]} V @param {boolean} [conPortada] */
export function vistasDePaso(V, conPortada = true) { const r = /** @type {{ a: number, b: number, png: Buffer }[]} */ ([]), fin = V.at(-1); if (!fin) return r; for (let i = 0; i < V.length; ) { let j = i + 1; while (j < V.length && distinto(V[i].g, V[j].g) < 0.08) j++; if (j < V.length && V[j].t - V[i].t >= LIMITES.VISTA_MS && (!conPortada || distinto(V[i].g, V[0].g) > LIMITES.OTRA_VISTA) && distinto(V[i].g, fin.g) > LIMITES.OTRA_VISTA) r.push({ a: V[i].t, b: V[j].t, png: V[i].png }); i = j; } return r; }
/** Sin portada se parte de una pestaña vacía, y ese vacío no es de la pieza: con la PC ocupada se queda en pantalla hasta medio segundo mientras la pieza abre, y se contaba como una escena que
 *  se asoma (1 ene 2027: 4 de 6 veces con la PC cargada, 0 de 5 libre). El tiempo cuenta desde que la pieza pinta por primera vez @template {{ t: number }} T @param {T[]} V @param {number} pinta @returns {T[]} */
export const desdeQuePinta = (V, pinta) => V.map((v) => ({ ...v, t: Math.max(v.t, pinta) }));
/** dónde: arriba, a la derecha, junto a… Sin contrato, es lo único que se puede buscar en una frase */
const DICE_DONDE = /\b(arriba|abajo|derecha|izquierda|centro|en medio|junto|encima|debajo|al lado|orilla|esquina|atrás|enfrente|al frente)\b/i;
const ALTO = /** @type {Record<number, number>} */ ({ 360: 740, 433: 872, 1366: 768, 1920: 1080 });
const DIRECCION = /** @type {Record<string, string>} */ ({ "microscopio-demo": "captura=1&ojos=1&calidad=alta", "dinamometro-molde": "calidad=alta" });

/** ¿se dijo? La pantalla puede partir un aviso en renglones, uno por oración: tienen que estar todas @param {Iterable<string>} textos @param {string} frase */
export function seDijo(textos, frase) { const T = [...textos]; return frase.split(/(?<=[.!?])\s+/).every((o) => T.some((t) => t.includes(o))); }

/** @param {{ A: any, id: string, ancho: number, C: any, controles?: string[], foto?: boolean, salida?: string, partes?: string[] }} o @returns {Promise<{ regla: number, estado: string, dice: string }[]>} */
export async function medir({ A, id, ancho, C, controles = [], foto = true, salida = "", partes = ["carga", "uso", "ayuda", "errores"] }) {
  const R = /** @type {{ regla: number, estado: string, dice: string }[]} */ ([]), di = (/** @type {number} */ regla, /** @type {string} */ estado, /** @type {string} */ dice) => { R.push({ regla, estado, dice }); };
  const J = async (/** @type {string} */ x) => JSON.parse((await A.evalua(`JSON.stringify(${x})`)) ?? "null"), JA = async (/** @type {string} */ x) => JSON.parse((await A.evalua(`(async () => JSON.stringify(await ${x}))()`)) ?? "null"), L = (/** @type {string} */ x) => J(`__comodo.L.${x}`), movil = ancho < 900, pagina = `interactivos/${id}/index.html`, alto = ALTO[ancho] || 872;
  const hasta = async (/** @type {string} */ x, /** @type {number} */ ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${x})`).catch(() => false)) return Date.now() - t; await A.w(60); } return -1; };
  const abre = async (/** @type {string} */ q, /** @type {string} */ listo) => A.abrir(pagina + (q ? `?${q}` : ""), { ancho, alto, movil, dpr: movil ? 2 : 1, listo });
  const guion = await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `window.__controles = ${JSON.stringify(controles)};${DENTRO}` });
  const captura = async () => leerPNG(Buffer.from((await A.cdp("Page.captureScreenshot", { format: "png" })).result.data, "base64"));
  const blanco = (/** @type {any} */ p) => { let n = 0; for (let i = 0; i < p.w * p.h; i++) if (Math.min(p.d[i * p.n], p.d[i * p.n + 1], p.d[i * p.n + 2]) >= LIMITES.PIXEL_BLANCO) n++; return n / (p.w * p.h); };
  const pc = (/** @type {number} */ x) => `${Math.round(x * 100)} %`;
  /** lo que tapa o se encima: solo eso de la revisión de lugar; botones chicos u orillas son de la interfaz y tienen su prueba */
  const tapa = async (/** @type {any[]} */ protegidas) => { if (!(await A.evalua("!!window.revisaLugar"))) await A.evalua(LUGAR + ";1"); const r = await J(`revisaLugar({ e: 1, regresar: false, protegidas: ${JSON.stringify(protegidas)} }).mal`); return r.filter((/** @type {string[]} */ m) => m[0] === "tapa").map((/** @type {string[]} */ m) => m[1]); };
  const cuelga = async (/** @type {string} */ que, /** @type {number[]} */ reglas, /** @type {() => Promise<void>} */ f) => { try { await f(); } catch (e) { for (const r of reglas) di(r, "sin", `${que}: la prueba se cortó (${String(e instanceof Error ? e.message : e).split("\n")[0].slice(0, 120)})`); } };

  // ---- 7 y 8 · cómo abre, tal como la abre un alumno: sin nada en el enlace y con el equipo a la cuarta parte de su fuerza, como un celular
  if (partes.includes("carga")) await cuelga("al abrir", [7, 8], async () => {
    const V = /** @type {{ t: number, png: Buffer }[]} */ ([]), graba = async () => { A.escuchar((/** @type {any} */ m) => { if (m.method !== "Page.screencastFrame") return; V.push({ t: (m.params.metadata.timestamp || Date.now() / 1000) * 1000, png: Buffer.from(m.params.data, "base64") }); void A.cdp("Page.screencastFrameAck", { sessionId: m.params.sessionId }); }); await A.cdp("Page.startScreencast", { format: "png", maxWidth: 240, maxHeight: 420, everyNthFrame: 1 /* de dos en dos se perdía un cambio que dura un solo cuadro */ }); };
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 4 }); await abre("", "document.readyState !== 'loading'");
    const portada = await J("(() => { const b = document.querySelector('#empezar'); if (!b) return null; const r = b.getBoundingClientRect(); return r.width ? [r.x + r.width / 2, r.y + r.height / 2] : null; })()");
    { const otra = await J("!!document.querySelector('#foto-entrada')");      // la pieza abre con otra foto (entrada.js): se mide esa, no «portada.webp», que aquí nadie pide
      const I = await JA(`__comodo.crema(${JSON.stringify(!otra && existsSync(join(AQUI, "../../../../interactivos", id, "portada.webp")) ? ["portada.webp"] : [])})`).catch(() => null), real = existsSync(join(AQUI, "../../../../interactivos", id, "portada.json")) && JSON.parse(readFileSync(join(AQUI, "../../../../interactivos", id, "portada.json"), "utf8")).objeto_real, m = (I || []).filter((/** @type {any} */ x) => x.crema > LIMITES.CREMA && !real);
      if (I?.length) di(8, m.length ? "mal" : "bien", m.length ? `imagen con color crema: ${m.map((/** @type {any} */ x) => `${x.que} (${pc(x.crema)})`).join(", ")}` : "la imagen de portada no trae crema"); }
    if (!portada) { await A.cdp("Page.navigate", { url: "about:blank" }); await A.w(400); }      // sin portada, se parte de la página en blanco
    await graba(); if (portada) { await A.evalua("(__mira.empieza(), 1)"); await A.toque(portada[0], portada[1], 0); } else { await abre("nada=1", "window.__mira && (__mira.desde || (__mira.empieza(), 1))"); }
    await A.w(8000); await A.cdp("Page.stopScreencast"); A.escuchar(null);
    { const E = await J("__mira.escenas"), sale = await J("__mira.interfaz()"), pinta = portada ? 0 : await J("performance.timeOrigin + (performance.getEntriesByType('paint').find((x) => x.name === 'first-paint')?.startTime || 0)"), antes = vistasDePaso(desdeQuePinta(V, pinta).map((v) => ({ ...v, g: grises(leerPNG(v.png)) })), !!portada).filter((v) => { const S = E.filter((/** @type {any} */ e) => e[0] >= v.a && e[0] <= v.b); return (sale === null || v.a < sale) && S.some((/** @type {any} */ e) => e[1]); }), ms = antes.reduce((s, v) => s + v.b - v.a, 0);
      if (!V.length) di(7, "sin", `al abrir solo se grabaron ${V.length} cuadros`); else di(7, antes.length ? "mal" : "bien", antes.length ? `al abrir se asoma ${(ms / 1000).toFixed(1)} s una escena que no es la portada ni la práctica, antes de que salga la interfaz` : "al abrir no se asoma una escena a medio armar"); if (foto && salida && antes.length) writeFileSync(join(salida, `${id}-${ancho}-se-asoma.png`), antes[0].png); }
    const a = (await J("__mira.asomados()")).filter((/** @type {any} */ x) => x.ms <= LIMITES.ASOMA_MS), n = await J("__mira.cuadros");
    if (n < 20) di(7, "sin", `al abrir solo se alcanzaron a ver ${n} cuadros`); else if (a.length) di(7, a.length >= 3 ? "mal" : "ver", `al abrir se asoman ${a.length} botones que luego se van solos: ${a.slice(0, 5).map((/** @type {any} */ x) => `«${x.que}» (${(x.ms / 1000).toFixed(1)} s)`).join(", ")}`); else di(7, "bien", "al abrir ningún botón sale y se va");
    const b = blanco(await captura()); di(8, b > LIMITES.BLANCO ? "ver" : "bien", `al abrir, ${pc(b)} de la pantalla en blanco puro (límite provisional: ${pc(LIMITES.BLANCO)})`);
    if (foto) await A.foto(`${id}-${ancho}-abre.png`); await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
  });
  await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });

  // ---- el resto, paso por paso
  await cuelga("al usarla", [1, 2, 3, 4, 5, 6, 9], async () => {
    if (!["uso", "ayuda", "errores"].some((x) => partes.includes(x))) return;
    { await abre(DIRECCION[id] || "", id === "microscopio-demo" ? "!!window.__demo?.ojos?.()?.P.activa" : id.endsWith("-molde") || C ? "window.__pieza?.abierta === true" : "document.readyState === 'complete'"); }
    if (!DIRECCION[id]) { const p = await J("(() => { const b = document.querySelector('#empezar'); if (!b) return null; const r = b.getBoundingClientRect(); return r.width ? [r.x + r.width / 2, r.y + r.height / 2] : null; })()"); if (p) { await A.toque(p[0], p[1], 0); await hasta("!document.querySelector('#cargando:not([hidden])')", 9000); await A.w(1800); } }
    if (!(await A.evalua("!!__comodo.L"))) { const t = await tapa([]); di(7, t.length ? "mal" : "bien", t.length ? `se enciman: ${t.slice(0, 3).join(" · ")}` : "ningún texto ni botón encima de otro"); for (const r of [1, 2, 3, 4, 5, 6, 9]) di(r, "sin", "la pieza no presta su lector (window.__comodidad): no se pudo jugar"); return; }
    await A.evalua("(async () => { const q = __comodo.L; if (q.quieta) for (let k = 0; k < 60 && !q.quieta(); k++) await new Promise((r) => setTimeout(r, 50)); })()"); await A.w(500);
    const nombres = await L("nombre"), valores = await L("valores"), acciones = await L("acciones()"), nom = (/** @type {string} */ c) => C?.controles?.[c]?.nombre?.toLowerCase() || nombres[c] || c, dec = (/** @type {string} */ p) => (C?.pasos || []).find((/** @type {any} */ x) => x.id === p);
    const quieta = async () => { await hasta("__comodo.L.quieta()", 5000); await A.w(350); }, ir = async (/** @type {string} */ p) => { await A.evalua(`__comodo.L.irA(${JSON.stringify(p)})`); await quieta(); };
    /** ¿se lee dónde? Con su lado ya puesto («{lado}» → «izquierda»), como lo lee el alumno; vale el texto del paso o el de una variante suya («de») */
    const dondes = async (/** @type {string} */ p, /** @type {any} */ d) => { const t = (await J("__comodo.leido()")).join(" "); return [d, ...(C?.pasos || []).filter((/** @type {any} */ x) => x.de === p)].some((x) => { const q = leePaso(x).donde; return q && t.includes(q); }); };
    /** ¿se lee alguna de estas frases? Todo junto, como lo lee el alumno: en pantalla ancha un aviso se parte en dos renglones @param {string[]} L */
    const seLee = async (L) => { const v = await J("__comodo.leido()"), t = v.join(" "); return L.some((q) => t.includes(q) || seDijo(v, q)); };
    /** un aviso entra con un fundido: se le da hasta un segundo @param {string[]} L */
    const loDice = async (L) => { for (let k = 0; L.length && k < 10; k++) { if (await seLee(L)) return true; await A.w(100); } return false; };
    /** espera a que se vaya un aviso de la prueba anterior: si sigue ahí, no se sabe si se dijo ahora @param {string[]} L */
    const seVaya = async (L) => { const t = Date.now(); while (L.length && Date.now() - t < LIMITES.AVISO_MS) { if (!(await seLee(L))) return; await A.w(120); } };
    /** qué valores cambiaron de verdad */
    const cambio = (/** @type {any} */ a, /** @type {any} */ b) => Object.keys(b).filter((k) => (typeof b[k] === "number" ? Math.abs(b[k] - (a[k] ?? 0)) > 1e-7 : a[k] !== b[k]));
    const generica0 = () => acciones[0] === "libre" || !C;
    const deQuien = (/** @type {string} */ k) => Object.keys(valores).find((c) => valores[c].includes(k));
    if (partes.includes("uso")) {
    const sinMover = /** @type {Record<string, Set<string>>} */ ({}), otraCosa = /** @type {Record<string, Set<string>>} */ ({}), malDonde = /** @type {string[]} */ ([]), tapan = /** @type {string[]} */ ([]), hace = /** @type {string[]} */ ([]); const atras = /** @type {Record<string, number>} */ ({}); let probados = 0, movidos = 0, vistos = 0, sigue = 0;
    for (const p of acciones) {
      await ir(p); const generica = p === "libre";
      if (!generica) { const frase = await L("frase()"), d = dec(p); if (d ? !(await dondes(p, d)) : !DICE_DONDE.test(frase)) malDonde.push(`«${frase}»`);
        const b = await J("(() => { const b = __comodo.L.principal(); return b ? { dice: b.textContent.trim(), apagado: b.disabled } : null; })()"); if (b && !b.apagado) { const a = await L("estado()"); await A.evalua("(__comodo.L.principal().click(), 1)"); await A.w(700); const c = cambio(a, await L("estado()")).filter((k) => deQuien(k)); if (c.length) hace.push(`«${b.dice}» en «${frase}»`); await ir(p); } }
      const K = await L("controles()"), usa = await L("usa()"), cajas = usa.filter((/** @type {string} */ c) => K[c]?.ve).map((/** @type {string} */ c) => ({ left: K[c].x - 20, right: K[c].x + 20, top: K[c].y - 20, bottom: K[c].y + 20, que: nom(c) })); for (const t of await tapa(cajas)) tapan.push(t);
      for (const c of Object.keys(K)) {
        if (!K[c].ve) continue; vistos++; await ir(p); const q = (await L("controles()"))[c]; if (!q.ve) continue; const espera = (C?.dedo?.todavia_no || []).find((/** @type {any} */ x) => x.control === c && x.pasos.includes(p)), antes = await L("estado()"), porQue = [espera?.dice, ...Object.values(C?.avisos || {}).filter((/** @type {any} */ x) => x.explica === c).map((/** @type {any} */ x) => x.dice.split("{")[0].trim())].filter(Boolean);      // «explica»: el aviso que dice por qué ese control no se movió
        if (porQue.length) await seVaya(porQue); const yaEstaba = !!porQue.length && await seLee(porQue);
        const toca = (await L("toca")).includes(c); await A.puntero("abajo", q.x, q.y); await A.w(60);
        if (!toca) for (let k = 1; k <= 8; k++) { await A.puntero("mover", q.x + (q.va ? q.va[0] * 6 : q.x > ancho * 0.7 ? -5 : 5) * k, q.y + (q.va ? q.va[1] * 6 : -6) * k); await A.w(18); }
        const durante = await L("estado()"), lleva = await L("lleva()"); if (C?.controles?.[c]?.tipo === "desliza" && q.va && cambio(antes, durante).some((k) => valores[c]?.includes(k))) { const z = (await L("controles()"))[c], va = ((z.x - q.x) * q.va[0] + (z.y - q.y) * q.va[1]) / 48; sigue++; if (va < 0.6 || va > 1.5) atras[nom(c)] = va; }
        await A.puntero("arriba", q.x, q.y); await A.w(toca ? 350 : 160); const despues = await L("estado()"), ks = [...new Set([...cambio(antes, durante), ...cambio(antes, despues)])]; probados++;
        if (generica) { if (ks.length) movidos++; else (sinMover[c] ||= new Set()).add(p); continue; }
        const suyo = lleva === c || ks.some((k) => valores[c]?.includes(k)), ajeno = [...new Set(ks.map(deQuien).filter((x) => x && x !== c))];
        if (suyo) movidos++; else if (yaEstaba || !(await loDice(porQue))) (sinMover[c] ||= new Set()).add(p);
        for (const x of ajeno) (otraCosa[`${nom(c)} → ${nom(/** @type {string} */ (x))}`] ||= new Set()).add(p);
      }
    }
    const junta = (/** @type {Record<string, Set<string>>} */ o, /** @type {(k: string) => string} */ n) => Object.entries(o).map(([k, v]) => `${n(k)}${[...v][0] === "libre" ? "" : ` (${[...v].join(", ")})`}`).join(" · "), generica = acciones[0] === "libre";
    if (!generica) { di(1, malDonde.length ? "mal" : "bien", malDonde.length ? `la frase no dice dónde: ${malDonde.join(", ")}` : "cada frase dice dónde"); di(2, hace.length ? "mal" : "bien", hace.length ? `el botón principal hace el paso: ${hace.join(", ")}` : "el botón principal no hace ningún paso"); }
    if (!probados) for (const r of [3, 4]) di(r, "sin", "no encontré en pantalla ningún control de los que declara");
    else if (generica) { di(3, Object.keys(sinMover).length ? "ver" : "bien", `${movidos} de ${probados} controles a la vista responden al dedo${Object.keys(sinMover).length ? `; no: ${junta(sinMover, nom)}. Puede que pidan otro gesto` : ""}`); di(4, "sin", "la pieza no dice qué valor mueve cada control"); }
    else { const s = Object.keys(sinMover).length, o = Object.keys(otraCosa).length; di(3, s ? "mal" : "bien", s ? `se ve y no se mueve, sin decir por qué: ${junta(sinMover, nom)}` : `todo lo que se ve se mueve (${probados} toques)`); di(4, o ? "mal" : "bien", o ? `tocas uno y se mueve otro: ${junta(otraCosa, (k) => k)}` : `en ${probados} toques, ninguno movió otra parte`); }
    if (sigue) { const n = Object.entries(atras); di(4, n.length ? "mal" : "bien", n.length ? `no va con el dedo: ${n.map(([k, v]) => (v < 0 ? `${k} se va al revés` : `${k} se mueve ${pc(v)} de lo que se mueve el dedo`)).join(", ")}` : "lo que se desliza va con el dedo"); }
    { const t = [...new Set(tapan)]; di(7, t.length ? "mal" : "bien", t.length ? `tapado: ${t.slice(0, 4).join(" · ")}` : "nada tapa el control del paso ni se encima"); }

    // 9, 4 y 5 · lo que se mira de cerca: se arrastra la imagen, y los rótulos dicen para qué
    const suyos = await L("pasos()"), conImagen = suyos.at(-1); if (!generica) {
      const fijos = /** @type {string[]} */ ([]); let explora = 0; for (const p of (C?.dedo?.imagen?.pasos || []).filter((/** @type {string} */ x) => suyos.includes(x) && x !== conImagen)) { await ir(p); await A.w(700); const im = await L("imagen()"); if (!im) continue; explora++; const a = await L("estado()"); await A.arrastrar(im.x, im.y, 46, 12, 8, 24); await A.w(150); const suyas = await L("mueveImagen"); if (!cambio(a, await L("estado()")).some((x) => suyas.includes(x))) fijos.push(p); }
      if (explora) di(9, fijos.length ? "mal" : "bien", fijos.length ? `durante la práctica, arrastrar la imagen no la mueve (${fijos.join(", ")})` : `la imagen se recorre también durante la práctica (${explora} pasos)`);
      await ir(conImagen); await A.w(900); const im = await L("imagen()"); let rot = await L("rotulos()"), oido = /** @type {string[]} */ ([]);
      if (im) { const a = await L("estado()"); await A.arrastrar(im.x, im.y, 46, 12, 8, 24); await A.w(150); const k = cambio(a, await L("estado()")), suyas = await L("mueveImagen"), otra = [...new Set(k.filter((x) => !suyas.includes(x)).map(deQuien).filter(Boolean))];
        di(9, k.some((x) => suyas.includes(x)) ? "bien" : "mal", k.some((x) => suyas.includes(x)) ? "arrastrar la imagen la recorre" : `en «${await L("frase()")}», arrastrar la imagen no la mueve`); if (otra.length) di(4, "mal", `arrastras la imagen y se mueve ${otra.map((x) => nom(/** @type {string} */ (x))).join(" y ")}`);
        const b = blanco(await captura()); di(8, b > LIMITES.BLANCO ? "mal" : "bien", `en la vista de cerca, ${pc(b)} de la pantalla en blanco puro (límite provisional: ${pc(LIMITES.BLANCO)})`); if (foto) await A.foto(`${id}-${ancho}-cerca.png`); }
      // hay letreros que solo salen con el dedo puesto: se toma lo que pide cada paso y se leen antes de soltar
      if (!rot.length) for (const p of suyos) { if (rot.length) break; await ir(p); await A.w(500); const K = await L("controles()"), c = (C?.pasos.find((/** @type {any} */ x) => x.id === p)?.usa || []).find((/** @type {string} */ x) => K[x]?.ve); if (!c) continue; await A.puntero("abajo", K[c].x, K[c].y); await A.w(120); await A.puntero("mover", K[c].x + 6, K[c].y + 12); await A.w(700); rot = await L("rotulos()"); oido = await J("__comodo.leido()"); await A.puntero("arriba", K[c].x + 6, K[c].y + 12); }
      if (rot.length) { const leido = (oido.length ? oido : await J("__comodo.leido()")).join(" "), ks = Object.entries(C?.controles || {}), mudos = rot.filter((/** @type {string} */ t) => !ks.some(([, c]) => /** @type {any} */ (c).nombre?.includes(t) && /** @type {any} */ (c).oficio?.hace && leido.includes(/** @type {any} */ (c).oficio.hace))); di(5, mudos.length ? "mal" : "bien", mudos.length ? `el letrero solo dice ${mudos.map((/** @type {string} */ t) => `«${t}»`).join(" y ")}: no dice qué hace cada uno` : "cada letrero dice qué hace"); }
      else di(5, "sin", "no hay letreros de las manos que revisar en pantalla"); }
    else { di(5, "sin", "la pieza no declara el oficio de cada mano"); di(9, "sin", "la pieza no dice qué se explora"); }
    }

    // por su cuenta, sin pasos: todo lo que se ve se toca una vez; aquí se busca que la página no falle
    if (partes.includes("uso") && (await A.evalua("typeof __comodo.L.libre === 'function'"))) { await A.evalua("__comodo.L.libre()"); await quieta(); const K = await L("controles()"), quietos = []; for (const c of Object.keys(K)) { const q = (await L("controles()"))[c]; if (!q?.ve) continue; const a = await L("estado()"); if ((await L("toca")).includes(c)) await A.toque(q.x, q.y, 350); else { const dx = q.x > ancho * 0.7 ? -40 : 40; await A.arrastrar(q.x, q.y, dx, -48, 8, 18); if (!cambio(a, await L("estado()")).some((k) => valores[c]?.includes(k))) { await quieta(); const o = (await L("controles()"))[c]; if (o?.ve) await A.arrastrar(o.x, o.y, dx, 48, 8, 18); } /* puede empezar en su tope: se prueba hacia los dos lados */ } if (!cambio(a, await L("estado()")).some((k) => valores[c]?.includes(k))) quietos.push(nom(c)); await quieta(); }
      if (quietos.length) di(3, "ver", `por su cuenta, sin pasos, no respondió: ${quietos.join(", ")}. Puede que pida otro gesto`); }

    // ---- equivocarse a propósito (28 dic): tocar otra cosa, detenerse a la mitad y pasarse del tope. En cada paso, con el control que pide
    if (partes.includes("errores")) {
      if (generica0()) { for (const r of [3, 6]) di(r, "sin", "sin contrato no se sabe qué control pide cada paso: no se pudo equivocar a propósito"); }
      else {
        const otraMata = /** @type {string[]} */ ([]), pasoSolo = /** @type {string[]} */ ([]), regresa = /** @type {string[]} */ ([]), noSigue = /** @type {string[]} */ ([]), topeMudo = /** @type {string[]} */ ([]), atora = /** @type {string[]} */ ([]), lejos = /** @type {string[]} */ ([]); let otras = 0, mitades = 0, topes = 0;
        const valor = async (/** @type {string} */ c) => { const e = await L("estado()"); return Object.fromEntries((valores[c] || []).map((/** @type {string} */ k) => [k, e[k]])); }, igual = (/** @type {any} */ a, /** @type {any} */ b) => !cambio(a, b).length;
        /** lo mismo, y dice cuánto llevaba antes de levantar el dedo: algo que se regresa en medio segundo ya no se ve después @returns {Promise<any>} */
        const aMedias = async (/** @type {string} */ c, px = 34) => { const q = (await L("controles()"))[c]; if (!q?.ve) return valor(c); const [dx, dy] = q.va || [q.x > ancho * 0.7 ? -0.7 : 0.7, -0.7]; await A.puntero("abajo", q.x, q.y); for (let k = 1; k <= 8; k++) { await A.puntero("mover", q.x + dx * px * k / 8, q.y + dy * px * k / 8); await A.w(14); } await A.w(60); const v = await valor(c); await A.puntero("arriba", q.x + dx * px, q.y + dy * px); return v; };
        /** un jalón del control, hacia donde crece (s = 1) o de regreso; false: ya no se ve */
        const jala = async (/** @type {string} */ c, s = 1, px = 90) => { const q = (await L("controles()"))[c]; if (!q?.ve) return false; const [dx, dy] = q.va || [q.x > ancho * 0.7 ? -0.7 : 0.7, -0.7]; await A.arrastrar(q.x, q.y, dx * px * s, dy * px * s, 8, 14); await A.w(90); return true; };
        for (const p of acciones) {
          await ir(p); const K = await L("controles()"), toca = await L("toca"), c = (await L("usa()")).find((/** @type {string} */ x) => K[x]?.ve && !toca.includes(x)); if (!c) continue; const tipo = C?.controles?.[c]?.tipo, frase = `«${await L("frase()")}»`;
          // 1 · mueve otra cosa y toca lo vacío: el paso sigue ahí y su control responde
          const o = Object.keys(K).find((x) => x !== c && K[x].ve && !toca.includes(x) && tipo !== "se_lleva" && C?.controles?.[x]?.tipo !== "se_lleva");
          if (o) { otras++; await jala(o); await A.toque(ancho / 2, 6, 60); await quieta(); const ahora = await L("paso()"), pide = await L("usa()"); if (ahora !== p && !pide.includes(o)) pasoSolo.push(`${frase}: mueves ${nom(o)} y la práctica se va a otro paso`); else if (ahora === p) { const a = await valor(c); await jala(c); const b = await valor(c); await jala(c, -1, 40); if (igual(a, b) && igual(a, await valor(c))) otraMata.push(`${nom(c)}, después de mover ${nom(o)}`); } }
          if (tipo === "se_lleva" || (tipo && !CON_TOPE.includes(tipo) && tipo !== "desliza")) continue;      // lo que se lleva y se queda en la mano ya lo mide la regla 6; una corona no tiene «mitad»
          // 2 · empieza, se detiene a la mitad y suelta: no se regresa ni se sigue moviendo solo, y se puede continuar
          await ir(p); { const a = await valor(c); const b = await aMedias(c); if (!igual(a, b)) { mitades++; await A.w(1300); const d = await valor(c), k = cambio(a, b)[0], hizo = b[k] - a[k], solo = d[k] - b[k]; if ((await L("paso()")) === p) { if (Math.abs(solo) > Math.abs(hizo) * 0.6) regresa.push(`${nom(c)} (${p})`); let e = await aMedias(c, 50); if (igual(d, e)) { await jala(c, -1, 50); e = await valor(c); } /* pudo quedar en su tope: hacia el otro lado tiene que responder */ if (igual(d, e) && (await L("paso()")) === p) noSigue.push(`${nom(c)} (${p})`); } } }
          // 3 · se pasa: jala hasta que ya no da más, y otra vez. Se lo dicen, y de regreso responde
          if (!CON_TOPE.includes(tipo) && tipo !== "desliza") continue; const x = C?.controles?.[c], dices = [x?.tope, ...Object.values(x?.no_alcanza || {})].filter((/** @type {any} */ t) => typeof t === "string"); for (const lado of [1, -1]) { await ir(p); await seVaya(dices); const nuevos = new Set(), oye = async () => { for (const t of await J("__comodo.leido()")) nuevos.add(t); }; let quieto = 0, n = 0; for (; n < 18 && quieto < 2 && (await L("paso()")) === p; n++) { const a = await valor(c); if (!(await jala(c, lado, 130))) break; quieto = igual(a, await valor(c)) ? quieto + 1 : 0; await oye(); }
          if ((await L("paso()")) !== p) continue; if (quieto < 2) { lejos.push(`${nom(c)} (${p})`); continue; }      // cumplió el paso antes de llegar, o no llegó en 18 jalones
          topes++; const t0 = Date.now(); while (Date.now() - t0 < LIMITES.TOPE_MS) { await oye(); await A.w(150); }
          const dice = x?.tope; if (!CON_TOPE.includes(tipo) && !dice) { /* deslizar no está obligado a decir su tope */ } else if (typeof dice === "string" ? !dices.some((/** @type {string} */ t) => seDijo(nuevos, t)) : !dice?.no_aplica) topeMudo.push(`${nom(c)} (${p})`);
          const a = await valor(c); await jala(c, -lado, 130); await jala(c, -lado, 130); if (igual(a, await valor(c))) atora.push(`${nom(c)} (${p})`); }
        }
        const u = (/** @type {string[]} */ l) => [...new Set(l)].join(", ");
        if (otras) { di(3, otraMata.length ? "mal" : "bien", otraMata.length ? `te equivocas de parte y el paso ya no se puede hacer: ${u(otraMata)}` : `equivocarse de parte no impide seguir (${otras} pasos)`); if (pasoSolo.length) di(1, "mal", u(pasoSolo)); } else di(3, "sin", "no hubo otra parte que mover por error");
        if (mitades) { di(6, regresa.length ? "mal" : "bien", regresa.length ? `te detienes a la mitad y se mueve solo, sin decir por qué: ${u(regresa)}` : `detenerse a la mitad no pierde lo hecho (${mitades} pasos)`); if (noSigue.length) di(3, "mal", `te detienes a la mitad y ya no se puede continuar: ${u(noSigue)}`); } else di(6, "sin", "ningún paso se pudo dejar a la mitad");
        if (topes) { di(6, topeMudo.length ? "mal" : "bien", topeMudo.length ? `te pasas del tope y nada lo dice: ${u(topeMudo)}` : `al pasarse del tope lo dice (${topes} pasos)`); if (atora.length) di(3, "mal", `en el tope se atora: de regreso no responde ${u(atora)}`); }
        if (lejos.length) di(6, "ver", `en 18 jalones no se llegó al tope: ${u(lejos)}`);
      }
    }

    // ---- 7 · lo que se lleva no pasa por debajo de su lugar ni atraviesa nada, aunque el dedo vaya rápido y en línea recta (choque.js)
    if (partes.includes("errores") && !generica0()) for (const [c, x] of Object.entries(C.controles || {})) { if (/** @type {any} */ (x).tipo !== "se_lleva") continue; const suyos = C.pasos.filter((/** @type {any} */ p) => (p.usa || []).includes(c)), aDonde = suyos.at(-1)?.mira?.[0], q = suyos.length > 1 && aDonde ? await L("tomar()") : null; if (!q || q.que !== c) continue;
      await ir(q.paso); const t = await L("tomar()"), a = await JA(`__comodo.vigila(${JSON.stringify(/** @type {any} */ (x).nodo)}, ${JSON.stringify(aDonde)})`); if (!a) { di(7, "sin", `no se pudo seguir ${nom(c)} hasta ${aDonde}`); continue; }
      await A.puntero("abajo", t.x, t.y); await A.w(80); for (let k = 1; k <= 14; k++) { await A.puntero("mover", t.x + (a.x - t.x) * k / 14, t.y + (a.y - t.y) * k / 14); await A.w(30); } await A.w(900); const tenia = await L("lleva()"); if (foto) await A.foto(`${id}-${ancho}-lleva-${c}.png`); const v = await J("__comodo.vigilado()"); await A.puntero("arriba", a.x, a.y);
      const mm = (/** @type {number} */ m) => `${Math.round(m * 1000)} mm`, cruza = Object.entries(v?.cruza || {}); if (!tenia || !v || v.cuadros < 8) di(7, "sin", `no se pudo llevar ${nom(c)} (${v?.cuadros || 0} cuadros)`); else di(7, v.bajo || cruza.length ? "mal" : "bien", v.bajo || cruza.length ? `al llevar ${nom(c)}${v.bajo ? `, pasa ${mm(v.bajo)} por debajo de ${aDonde}` : ""}${cruza.length ? `, atraviesa ${cruza.map(([n, m]) => `${n} (${mm(/** @type {number} */ (m))}${v.donde?.[n] ? `; cuadro ${v.donde[n][0]}, de ${v.donde[n][1]} a ${v.donde[n][2]}` : ""})`).join(" y ")}` : ""}` : `${nom(c)} llega a su lugar sin atravesar nada`); }

    // ---- lo que pasa sin tocar, y cuando algo se queda en la mano
    if (partes.includes("ayuda") && acciones[0] !== "libre") {
      const p = acciones[0]; await ir(p); await A.evalua("(async () => { const L = __comodo.L; window.__s = { t0: performance.now(), senal: -1, cam: L.camara(), movio: false }; const f = () => { if (!window.__s) return; if (__s.senal < 0 && L.senal()) __s.senal = performance.now() - __s.t0; if (L.camara() !== __s.cam) __s.movio = true; requestAnimationFrame(f); }; f(); })()");
      await hasta("__s.senal >= 0", 10500); await A.w(800); const s = await J("({ ...__s })"); di(1, s.senal >= 0 && s.senal <= LIMITES.SENAL_MS ? "bien" : "mal", s.senal < 0 ? `en «${await L("frase()")}», en 10 s nada señala la parte` : `en «${await L("frase()")}», la parte se señala a los ${(s.senal / 1000).toFixed(1)} s (límite: ${LIMITES.SENAL_MS / 1000})`);
      di(8, s.movio ? "mal" : "bien", s.movio ? "la cámara se mueve sin que nadie la toque" : "sin tocar, la cámara se queda quieta");
      // la tecla Tab prende «Mover con botones» sin decirlo; muchos teclados la mandan
      await ir(p); const leido = new Set(await J("__comodo.leido()")), a = await L("estado()"); for (const type of ["keyDown", "keyUp"]) await A.cdp("Input.dispatchKeyEvent", { type, key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 }); await A.w(700);
      const b = await J("(() => { const b = __comodo.L.principal(); return b ? b.textContent.trim() : ''; })()"); if (b) { const dijo = (await J("__comodo.leido()")).filter((/** @type {string} */ t) => !leido.has(t) && t !== b); await A.evalua("(__comodo.L.principal().click(), 1)"); await A.w(700); const c = cambio(a, await L("estado()")).filter((k) => deQuien(k)); if (c.length) di(2, "mal", `con una sola tecla Tab, el botón azul «${b}» hace el paso${dijo.some((/** @type {string} */ t) => /botones/i.test(t)) ? "" : ", y nada dice que ese modo se prendió"}`); else di(2, "bien", "con la tecla Tab, el botón azul no hace el paso"); }
      const t = await L("tomar()"); if (!t) di(6, C && !Object.values(C.controles || {}).some((/** @type {any} */ x) => x.tipo === "se_lleva") ? "na" : "sin", C && !Object.values(C.controles || {}).some((/** @type {any} */ x) => x.tipo === "se_lleva") ? "en esta práctica nada se queda en la mano" : "no hay en estos pasos algo que se quede en la mano, o la pieza no lo dice");
      else { await ir(t.paso); const q = await L("tomar()"), ya = new Set(); await A.puntero("abajo", q.x, q.y); await A.w(80); for (let k = 1; k <= 12; k++) { await A.puntero("mover", q.x - 3 * k, q.y - 6 * k); await A.w(24); } const tenia = await L("lleva()"); for (const x of await J("__comodo.leido()")) ya.add(x); await A.puntero("arriba", q.x - 36, q.y - 72);
        if (!tenia) di(6, "sin", `no se pudo tomar ${nom(q.que)} para probarlo`); else { const nuevos = new Set(), t0 = Date.now(); while (Date.now() - t0 < LIMITES.ESPERA_MS + 300) { for (const x of await J("__comodo.leido()")) if (!ya.has(x) && !/^soltar$/i.test(x)) nuevos.add(x); await A.w(120); } const sigue = await L("lleva()"), n = [...nuevos], corto = C?.dedo?.en_la_mano_corto, debe = (corto && ancho <= corto.hasta_px && corto[q.que]) || C?.dedo?.en_la_mano?.[q.que], avisa = debe ? seDijo(n, debe) : n.some((x) => /mano|suelta|llév/i.test(x));
          if (!sigue) di(6, "mal", `al levantar el dedo, ${nom(q.que)} se suelta sola`); else di(6, avisa ? "bien" : "mal", avisa ? `se queda en la mano y lo dice: «${n[0]}»` : `levantas el dedo y ${nom(q.que)} se queda en la mano; en ${LIMITES.ESPERA_MS / 1000} s nada lo dice${n.length ? ` (solo sale ${n.map((x) => `«${x}»`).join(", ")})` : ""}`); if (foto) await A.foto(`${id}-${ancho}-en-la-mano.png`); } }
    }
  });
  // 2 · con «Mover con botones» prendido en Ajustes, el botón principal sigue sin hacer el paso (va al final: vuelve a abrir la pieza)
  if (partes.includes("ayuda")) await cuelga("con «Mover con botones»", [2], async () => {
    if (!(await A.evalua("!!window.__comodo?.L && __comodo.L.acciones()[0] !== 'libre'"))) return; const antes = await J("['codice-ajustes', 'codice-manos'].map((k) => localStorage.getItem(k))");
    await A.evalua("(() => { const pon = (k, m) => { let v = {}; try { v = JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch { v = {}; } localStorage.setItem(k, JSON.stringify({ ...v, ...m })); }; pon('codice-ajustes', { v: 1, botones: true }); pon('codice-manos', { botones: true }); return 1; })()");
    await abre(`${DIRECCION[id] ? DIRECCION[id] + "&" : ""}botones=1`, id === "microscopio-demo" ? "!!window.__demo?.ojos?.()?.P.activa" : "window.__pieza?.abierta === true"); await A.w(600); const V = await L("valores"), hace = /** @type {string[]} */ ([]); let vio = 0;
    for (const p of await L("acciones()")) { await A.evalua(`__comodo.L.irA(${JSON.stringify(p)})`); await hasta("__comodo.L.quieta()", 5000); await A.w(500); const b = await J("(() => { const b = __comodo.L.principal(); return b ? { dice: b.textContent.trim(), apagado: b.disabled } : null; })()"); vio++; if (!b || b.apagado) continue; const a = await L("estado()"); await A.evalua("(__comodo.L.principal().click(), 1)"); await A.w(700); const d = await L("estado()"); if (Object.keys(d).some((k) => a[k] !== d[k] && !(typeof d[k] === "number" && Math.abs(d[k] - (a[k] ?? 0)) < 1e-7) && Object.values(V).flat().includes(k))) hace.push(`«${b.dice}» (${p})`); }
    di(2, hace.length ? "mal" : "bien", hace.length ? `con «Mover con botones», el botón principal hace el paso: ${hace.join(", ")}` : `con «Mover con botones», el botón principal no hace ningún paso (${vio})`);
    await A.evalua(`(${JSON.stringify(antes)}.forEach((v, i) => { const k = ['codice-ajustes', 'codice-manos'][i]; if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); }), 1)`);
  });
  { const vistos = JSON.parse((await A.evalua("JSON.stringify((window.__avisosError || []).map((x) => typeof x === 'string' ? x : x?.message || JSON.stringify(x)))").catch(() => null)) || "[]");      // los que la página atrapa y enseña en su aviso
    const e = [...new Set(vistos.map((/** @type {string} */ x) => x.split("\n")[0].slice(0, 130)).concat(A.consola.filter((/** @type {string} */ x) => x.startsWith("ERROR")).map((/** @type {string} */ x) => x.split("\n")[0].slice(6, 130))))]; if (e.length) di(3, "mal", `al usarla, la página da un error: ${e.slice(0, 3).join(" · ")}`); A.consola.length = 0; }
  await A.cdp("Page.removeScriptToEvaluateOnNewDocument", { identifier: guion.result.identifier });
  return R;
}
