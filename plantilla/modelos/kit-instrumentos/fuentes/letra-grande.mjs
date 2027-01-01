// letra-grande.mjs — ¿«Letra grande» agranda de verdad? Gato, 31 dic: en la mesa Pesar se prendía y no cambiaba nada, porque la página fijaba la
// escala (--e: 1) y le ganaba a la del kit. Mide la misma pantalla con el ajuste apagado y prendido: frases, letreros y botones tienen que crecer,
// y nada se encima, se corta ni se sale. Lo usan molde-pruebas.mjs, en todas las piezas del molde, y probar-letra-grande.mjs, en las demás.
import { readFileSync } from "node:fs";

/** lo que tiene que crecer cada letra. El ajuste pide 18 %; el título a 360 tiene tope (6.4 % del ancho) y crece menos */
export const CRECE = 1.03;
const LUGAR = readFileSync(new URL("../../../interfaz/pruebas/revisar-lugar.js", import.meta.url), "utf8");

/* corre dentro de la página */
const DENTRO = `window.__letra = (() => {
  const seVe = (e) => { let o = 1; for (let q = e; q instanceof Element; q = q.parentElement) { const s = getComputedStyle(q); if (q.clientWidth === 1 && s.overflowX === "hidden") return false; /* solo para lector de pantalla */ if (s.display === "none" || (q === e && s.visibility !== "visible")) return false; o *= +s.opacity; } return o > 0.5; };
  const capa = () => [...document.querySelectorAll("dialog[open]")].at(-1) || document.body;
  /** la parte que se ve: lo que se recorre dentro de una hoja solo cuenta hasta su orilla */
  const recorta = (e, r) => { let a = { l: r.left, t: r.top, r: r.right, b: r.bottom }; for (let q = e; q && q !== document.documentElement; q = q.parentElement) { const s = getComputedStyle(q); if (/auto|scroll/.test(s.overflowY + s.overflowX) && (q.scrollHeight > q.clientHeight + 1 || q.scrollWidth > q.clientWidth + 1)) { const c = q.getBoundingClientRect(); a = { l: Math.max(a.l, c.left), t: Math.max(a.t, c.top), r: Math.min(a.r, c.right), b: Math.min(a.b, c.bottom) }; } } return a.r - a.l > 1 && a.b - a.t > 1 ? a : null; };
  const tipo = (e) => e.closest("button, label, a[href], [role=button], select") ? (e.closest(".om-frase") ? "frase" : "botón") : e.closest(".om-rotulo, .om-senal, .om-numero, .om-ficha, .om-cerca, .etiqueta, .letrero, [class*=rotulo]") ? "letrero" : "frase";
  const dice = (e) => (e.textContent || "").trim().replace(/\\s+/g, " ").slice(0, 44);
  /** cada texto a la vista: su elemento, su letra y dónde cae cada renglón */
  const textos = () => { const C = capa(), w = document.createTreeWalker(C, NodeFilter.SHOW_TEXT), t = document.createRange(), G = new Map();
    while (w.nextNode()) { const n = w.currentNode, e = n.parentElement; if (!n.data.trim() || e.closest("script, style, .solo-lector, [hidden]") || !seVe(e)) continue; t.selectNodeContents(n);
      const R = [...t.getClientRects()].filter((r) => r.width > 1 && r.height > 1).map((r) => recorta(e, r)).filter(Boolean).filter((r) => r.r > 0 && r.b > 0 && r.l < innerWidth && r.t < innerHeight); if (!R.length) continue;
      const k = G.get(e) || { e, que: dice(e), tipo: tipo(e), px: parseFloat(getComputedStyle(e).fontSize) * (e.getScreenCTM && e.ownerSVGElement ? Math.abs(e.getScreenCTM().d) : 1), R: [] }; k.R.push(...R); G.set(e, k); }
    return [...G.values()]; };
  const botones = () => [...capa().querySelectorAll("button, a[href], [role=button]")].filter((b) => seVe(b) && b.getBoundingClientRect().width > 2);
  const fijo = (e) => { for (let q = e; q; q = q.parentElement) if (getComputedStyle(q).position === "sticky") return q; return null; }, pasaDebajo = (a, b) => fijo(a) !== fijo(b);      // un encabezado fijo: lo que se recorre pasa por debajo de él
  /** un campo redondo no llega a las esquinas de su caja */
  const pisa = (r, c, q) => { if (getComputedStyle(c).borderRadius !== "50%") return cruza(r, q); const x = (q.l + q.r) / 2, y = (q.t + q.b) / 2, dx = x - Math.max(r.l, Math.min(x, r.r)), dy = y - Math.max(r.t, Math.min(y, r.b)); return Math.hypot(dx, dy) < (q.r - q.l) / 2 - 1.5; };
  const cruza = (a, b, m = 1.5) => Math.min(a.r, b.r) - Math.max(a.l, b.l) > m && Math.min(a.b, b.b) - Math.max(a.t, b.t) > m, parientes = (a, b) => a === b || a.contains(b) || b.contains(a);
  /** lo que se encima, se corta o se sale */
  const encimes = () => { const T = textos(), mal = new Set(), flota = ".om-rotulo, .om-ficha, .om-senal, .om-numero, .om-largo, .om-cerca, .om-campo, .sobre, .aviso";
    // la letra sin el aire de su renglón: dos renglones seguidos se tocan y eso no es encimarse
    const tinta = (x, r) => { const alto = Math.min(r.b - r.t, x.px * 0.95), c = (r.t + r.b) / 2; return { l: r.l, r: r.r, t: c - alto / 2, b: c + alto / 2 }; };
    for (let i = 0; i < T.length; i++) { const a = T[i], A = a.R.map((r) => tinta(a, r));
      for (let k = i + 1; k < T.length; k++) if (!parientes(a.e, T[k].e) && !pasaDebajo(a.e, T[k].e) && A.some((r) => T[k].R.some((q) => cruza(r, tinta(T[k], q))))) mal.add("se enciman «" + a.que + "» y «" + T[k].que + "»");
      for (const c of capa().querySelectorAll("button, a[href], [role=button], " + flota)) { if (!seVe(c) || parientes(a.e, c) || pasaDebajo(a.e, c)) continue; const q = recorta(c, c.getBoundingClientRect()); if (q && A.some((r) => pisa(r, c, q))) mal.add("«" + a.que + "» se encima con " + (dice(c) ? "«" + dice(c) + "»" : c.getAttribute("aria-label") || "." + c.className)); }
      if (A.some((r) => r.l < -0.5 || r.r > innerWidth + 0.5)) mal.add("«" + a.que + "» se sale de lado");
      const caja = a.e.closest("button, .om-rotulo, .om-ficha, .om-senal, .om-numero"); if (caja && !caja.closest(".om-frase")) { const c = caja.getBoundingClientRect(); if (A.some((r) => r.l < c.left - 7 || r.r > c.right + 7 /* un nombre puede salir 6 px de su botón sin orilla (Muestras) */ || r.t < c.top - 1 || r.b > c.bottom + 1)) mal.add("«" + a.que + "» se sale de su botón o letrero"); }
      for (let q = a.e; q && q !== document.body; q = q.parentElement) { const s = getComputedStyle(q); if (/hidden|clip/.test(s.overflowX) && q.scrollWidth > q.clientWidth + 1 && s.borderRadius !== "50%" && q.clientWidth > 2) { mal.add("«" + a.que + "» sale cortado"); break; } } }
    if (document.querySelector("[data-om]") && window.revisaLugar) for (const m of revisaLugar({ e: 1, regresar: false }).mal) if (["tapa", "juntos", "manos", "renglones", "orilla"].includes(m[0])) mal.add(m.join(": "));
    return [...mal]; };
  let antes = null;
  return { textos, encimes,
    normal() { antes = { T: textos(), B: botones().map((b) => ({ b, h: b.offsetHeight, w: b.offsetWidth, letra: !!b.textContent.trim() })), mal: encimes() }; return antes.T.length; },
    grande() { const T = textos(), usado = new Set(), otro = (x) => T.find((y) => y.e === x.e) || T.find((y) => !usado.has(y) && y.que === x.que && y.tipo === x.tipo), G = [], faltan = [];
      for (const x of antes.T) { const y = otro(x); if (!y) { faltan.push(x.que); continue; } usado.add(y); G.push({ tipo: x.tipo, que: x.que, de: +x.px.toFixed(1), a: +y.px.toFixed(1) }); }
      return { G, faltan, mal: encimes(), antes: antes.mal, iconos: antes.B.filter((x) => !x.letra && x.b.isConnected && seVe(x.b) && x.b.offsetHeight <= x.h + 0.5).map((x) => x.b.getAttribute("aria-label") || x.b.className) }; } };
})(); 0`;

/** cambia un ajuste como si llegara de otra pestaña: así también lo oye una página armada, que trae su propia copia de kit/ajustes.js adentro @param {any} A @param {string} clave @param {any} v */
export const ponAjuste = (A, clave, v) => A.evalua(`(() => { const k = "codice-ajustes", x = JSON.parse(localStorage.getItem(k) || "{}"); x[${JSON.stringify(clave)}] = ${JSON.stringify(v)}; localStorage.setItem(k, JSON.stringify(x)); dispatchEvent(new StorageEvent("storage", { key: k })); return 0; })()`);
/** @param {any} A @param {boolean} si */
export async function ponLetra(A, si) { await ponAjuste(A, "letraGrande", si); await A.w(800); const d = await A.evalua("document.documentElement.dataset.letraGrande"); if (d !== (si ? "si" : "no")) throw new Error(`el ajuste «Letra grande» no llegó a la página (${d})`); }

/** mide la pantalla que esté puesta, apagada y prendida; la deja apagada.
 * @param {any} A @param {{ foto?: string }} [o] @param {number} [vez] @returns {Promise<{ n: number, mal: string[], yaEstaba: string[], iconos: string[], G: any[], faltan: string[] }>} */
export async function medirLetra(A, { foto = "" } = {}, vez = 0) {
  if (!(await A.evalua("!!window.__letra"))) { await A.evalua(LUGAR + "; 0"); await A.evalua(DENTRO); }
  if (await A.evalua("document.documentElement.dataset.letraGrande") !== "no") await ponLetra(A, false); for (let t = 0; t < 6 && !(await A.evalua("__letra.normal()")); t++) await A.w(500);      // todavía no salía la letra
  await ponLetra(A, true);
  const r = JSON.parse(await A.evalua("JSON.stringify(__letra.grande())"));
  for (let t = 0; t < 3 && r.mal.length; t++) { await A.w(600); const sigue = JSON.parse(await A.evalua("JSON.stringify(__letra.encimes())")); r.mal = r.mal.filter((/** @type {string} */ m) => sigue.includes(m)); }      // el círculo y los letreros se acomodan al crecer la letra: cuenta lo que se queda encimado
  if (foto) await A.foto(foto); await ponLetra(A, false);
  if (!r.G.length && vez < 3) { await A.w(1000); return medirLetra(A, { foto }, vez + 1); }      // la frase iba cambiando: se mide otra vez; si nunca hay texto, n = 0 y es falla
  return { n: r.G.length, G: r.G, faltan: r.faltan, iconos: r.iconos, mal: [...r.G.filter((/** @type {any} */ x) => x.a < x.de * CRECE).map((/** @type {any} */ x) => `${x.tipo} «${x.que}» no crece (${x.de} → ${x.a} px)`), ...r.mal.filter((/** @type {string} */ m) => !r.antes.includes(m))], yaEstaba: r.mal.filter((/** @type {string} */ m) => r.antes.includes(m)) };
}
