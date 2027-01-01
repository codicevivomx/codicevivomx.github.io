// La mano que el kit elige sola, puesta en cada control que declara una pieza: node medir-oficios.mjs [controles.json …]      (sin Chrome)
// Sin argumentos: el microscopio una pieza recién hecha con el molde y lo que se desliza (controles-deslizan.json). Cuánto se mete en el control, en lo demás y en la mesa; sale con 1 si pasa de TOPE
// o si las yemas quedan a más de LEJOS. Con las dos manos (derechos y zurdos), la malla alta y la ligera, y la mano girada 20° con el control.
// En los dos sentidos (31 dic): la piel dentro del objeto y el objeto dentro de la mano. Solo con lo primero, algo delgado que cruza un dedo no salía: la laminilla daba 0.6 mm y entraba 9.4.
// OTRA=1: también la mano que no lo toma; se dice y no cuenta como falla. LADO=izq|der: solo esa. DETALLE=1: cada lugar.
// El archivo: { "modelo": "interactivos/…/x-{nivel}.glb" | "molde", "escondidos": [nodos], "cuelga": true si no hay mesa abajo, "levanta": { control: a qué altura se mide lo que se lleva }, "hoja": dónde está el papel, que no viene en el modelo, "mueve": [{ "nodo", "con": [nodos que van pegados], "va": [x, y, z], "gira_y": rad o "gira": [eje y rad], "y": { otro nodo que se mueve a la vez }, "dice", "solo": control }], "controles": { … } }
import { readFileSync } from "node:fs";
import { cargar, dentro, distancia, gira, mano, triangulos, THREE, DEDOS } from "./mano-en-node.mjs";
import { ESCALA, HOJA, ponerHoja } from "./controles.mjs";
import { Cuerpo, seMete, superficie } from "./viaje-mano.mjs";
import { hacerGlb } from "../../kit-instrumentos/fuentes/pieza-nueva.mjs";
const { giroEn, MANO_PERSONAJE } = await import("../../../interactivos/manos/personaje.js"), { crearOficios } = await import("../../../interactivos/kit/oficio-mano.js"), { default: DATOS } = await import("../../../interactivos/manos/posturas.json", { with: { type: "json" } });
const TOPE = 0.8, LEJOS = 2.5, GIRAN = new Set(["tornillo_grande", "tornillo_chico", "perilla"]);
const MOLDE = { modelo: "molde", controles: { perilla_N: { nombre: "Perilla", tipo: "perilla", nodo: "m_perilla", sale: [0, 1, 0], oficio: { hace: "Jala", mueve: "el resorte", para: "ver cuánto jala", cuando: "al empezar" } } } };
const casos = process.argv.slice(2).filter((a) => a.endsWith(".json")).flatMap((f) => JSON.parse(readFileSync(f, "utf8"))), SOLO = process.env.SOLO?.split(",");
if (!casos.length) { const lee = (/** @type {string} */ f) => JSON.parse(readFileSync(new URL("../../../" + f, import.meta.url), "utf8")), D = lee("interactivos/manos/controles-microscopio.json"); casos.push({ ...D, controles: lee(D.controles_de).controles }, MOLDE, ...lee("modelos/manos/fuentes/controles-deslizan.json")); }
const manos = Object.fromEntries(await Promise.all(["alta", "ligera"].map(async (n) => [n, await mano(n, { densa: true })]))); let mal = 0; const falla = (/** @type {string} */ t) => { console.log(`FALLA ${t}`); mal++; };
/** Un papel es tan delgado que nunca se está «dentro». Cada dedo debe quedar de un solo lado: lo que asoma por el otro es lo que lo atraviesa. En mm, por dedo */
function aLados(/** @type {number[][]} */ W, /** @type {any} */ H, /** @type {any} */ hoja) {
  const v = new THREE.Vector3(), g = /** @type {Record<string, number[]>} */ ({}), n = W.length - H.medios.length; W.forEach((w, k) => { hoja.worldToLocal(v.fromArray(w)); if (Math.abs(v.x) > HOJA.ancho / 2 || Math.abs(v.z) > HOJA.fondo / 2) return; const d = (v.y - HOJA.alto(v.x, v.z)) * 1000, a = (g[H.dominante(k < n ? k : H.medios[k - n][0]).replace(/\d+$/, "")] ||= [0, 0]); a[0] = Math.max(a[0], d); a[1] = Math.max(a[1], -d); });
  return Object.fromEntries(Object.entries(g).map(([k, a]) => [k, Math.min(...a)]));
}
/** el dedo (o la palma) más cerca de un punto */
function dedoDe(/** @type {number[][]} */ W, /** @type {any} */ H, /** @type {number} */ n, /** @type {number[]} */ p) { let m = 9, i = 0; for (let k = 0; k < n; k++) { const d = Math.hypot(W[k][0] - p[0], W[k][1] - p[1], W[k][2] - p[2]); if (d < m) { m = d; i = k; } } return H.dominante(i); }
/** La mano que no lo toma, en espejo: lo que se lleva, por su otra orilla (al gotero entra por su mismo lado); lo demás, en el mismo punto */
function conLaOtra(/** @type {any} */ d, /** @type {any} */ C, /** @type {any} */ n, /** @type {string} */ lado) {
  const gq = n.getWorldQuaternion(new THREE.Quaternion()), espejo = (/** @type {number[]} */ v) => { const a = new THREE.Vector3(...v).applyQuaternion(gq.clone().invert()); a.x = -a.x; return a.applyQuaternion(gq).toArray(); }, orilla = C.tipo === "se_lleva" && C.sale[0];
  return { ...d, lado, eje: orilla ? espejo(d.eje) : d.eje, llega: d.llega && (orilla ? espejo(d.llega) : C.tipo === "se_lleva" ? d.llega : [-d.llega[0], d.llega[1], d.llega[2]]), punto: orilla ? n.localToWorld(new THREE.Vector3(-C.punto[0], C.punto[1], C.punto[2])) : d.punto };
}
for (const D of casos) for (const nivel of process.env.NIVEL ? [process.env.NIVEL] : ["alta", "ligera"]) {
  const m = await cargar(D.modelo === "molde" ? hacerGlb("m", nivel === "alta" ? 48 : 8) : D.modelo.replace("{nivel}", nivel)), N = (/** @type {string} */ n) => m.getObjectByName(n), H = manos[nivel], visto = new Set();
  if (D.hoja) ponerHoja(m, D.hoja);
  /** mueve nodos en el mundo, juntos, alrededor del primero; regresa cómo deshacerlo */
  const mover = (/** @type {any} */ M) => {
    if (!M) return () => {}; const L = [M.nodo, ...(M.con || [])].map(N), c = L[0].getWorldPosition(new THREE.Vector3()), g = M.gira || [0, 1, 0, M.gira_y || 0], R = new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(g[0], g[1], g[2]).normalize(), g[3]), A = new THREE.Matrix4().makeTranslation(...c.clone().add(new THREE.Vector3(...(M.va || [0, 0, 0]))).toArray()).multiply(R).multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z));
    const antes = L.map((n) => { const p = n.position.clone(), q = n.quaternion.clone(); n.parent.matrixWorld.clone().invert().multiply(A).multiply(n.matrixWorld).decompose(n.position, n.quaternion, new THREE.Vector3()); return () => { n.position.copy(p); n.quaternion.copy(q); }; }); m.updateMatrixWorld(true); const otro = mover(M.y); return () => { otro(); for (const f of antes) f(); m.updateMatrixWorld(true); };
  };
  const mallas = /** @type {any[]} */ ([]); m.traverse((/** @type {any} */ o) => { if (o.isMesh) mallas.push(o); }); const de = (/** @type {any} */ o, /** @type {Set<string>} */ s) => { for (; o; o = o.parent) if (s.has(o.name)) return true; return false; }, parte = (/** @type {any} */ o) => { for (; o; o = o.parent) if (/^(micro|m)_/.test(o.name) || o.userData.cv_nodo) return o.name; return "otra parte"; };
  for (const [zurdo, otraMano] of process.env.OTRA ? [[false, false], [true, false], [false, true]] : [[false, false], [true, false]]) {
    const OF = crearOficios({ controles: D.controles, nodo: N, zurdo: () => zurdo });
    for (const [id, C] of Object.entries(/** @type {Record<string, any>} */ (D.controles))) {
      if (SOLO && !SOLO.includes(id)) continue; const L = OF.lista(id); if (!L) { falla(`${id}: el modelo no tiene «${C.nodo}»`); continue; } if (L.M.aviso) falla(`${id} ${L.M.lado} ${nivel}: ${L.M.aviso}`);
      const lado = otraMano ? (L.M.lado === "izq" ? "der" : "izq") : L.M.lado, llave = `${id} ${lado}`; if (process.env.LADO && process.env.LADO !== lado) continue; if (otraMano && visto.has(llave)) continue; if (visto.has(llave)) { if (nivel === "alta") console.log(`      ${id}: también para zurdos con la ${lado}`); continue; } visto.add(llave);
      const S = H.posar(DATOS.posturas[L.M.postura.id].giros), sg = lado === "izq" ? 1 : -1, p0 = MANO_PERSONAJE.puntos[L.M.postura.id], piel = /** @type {number[][]} */ ([]); for (let k = 0; k < S.length; k += 3) piel.push([S[k], S[k + 1], S[k + 2]]); const nPiel = piel.length; for (const l of H.medios) { const q = [0, 0, 0]; for (const k of l) for (let e = 0; e < 3; e++) q[e] += S[k * 3 + e] / l.length; piel.push(q); }
      const palma = H.palma ||= (() => { const R = H.posar({}).slice(); return Array.from({ length: R.length / 3 }, (_, k) => R[k * 3 + 1] > -0.022); })(), S2 = piel, r = { control: 0, piel: 0, objeto: 0, en: "", otro: 0, que: "", mesa: 0, toca: /** @type {Record<string, number>} */ ({}) };
      // cada parte que se mueve sola (la platina) se prueba también en su otro extremo
      const lleva = D.levanta?.[id], fuera = new Set((D.escondidos || []).filter((/** @type {string} */ n) => !de(N(C.nodo), new Set([n])))), suyos = (D.mueve || []).filter((/** @type {any} */ x) => !x.solo || x.solo === id), lista = lleva && suyos.length ? suyos : [null, ...suyos], suNodo = N(C.nodo), y0 = suNodo.position.y;      // lo que se lleva se mide en el aire: apoyado ya no lo toma nadie
      for (const M of lista) {
        if (lleva) suNodo.position.y = y0 + lleva; m.updateMatrixWorld(true); const regresa = mover(M);
        const juntas = /** @type {Map<string, any>} */ (new Map()); for (const o of mallas) if (!de(o, fuera)) { const que = parte(o), suyo = de(o, new Set([C.nodo])), k = `${suyo} ${que === "otra parte" ? o.uuid : que}`; if (!juntas.has(k)) juntas.set(k, { suyo, que, l: [] }); juntas.get(k).l.push(o); }      // la parte entera: por materiales queda abierta y mide de más (39 mm en la platina)
        const cosas = [...juntas.values()].map(({ suyo, que, l }) => ({ suyo, que, T: Float64Array.from(l.flatMap((/** @type {any} */ o) => [...triangulos([o])])) })).map((c) => ({ ...c, caja: [0, 1, 2].map((e) => { let a = 9, b = -9; for (let t = e; t < c.T.length; t += 3) { a = Math.min(a, c.T[t]); b = Math.max(b, c.T[t]); } return [a, b]; }) }));
        const suyo = Float64Array.from(cosas.filter((c) => c.suyo).flatMap((c) => [...c.T]));
        for (const g of GIRAN.has(C.tipo) && !M ? [-20, 0, 20] : [0]) {
          const d = otraMano ? conLaOtra(OF.de(id, { gira: g / 57.3 }), C, suNodo, lado) : OF.de(id, { gira: g / 57.3 }), q = giroEn(d.postura, { eje: d.eje, lado: d.lado, vuelta: d.gira, ...(d.llega ? { desde: d.llega } : {}) }).toArray(), c0 = d.punto.toArray(), W = S2.map((p) => { const w = gira(q, [(p[0] - p0[0]) * sg * ESCALA, (p[1] - p0[1]) * ESCALA, (p[2] - p0[2]) * ESCALA]); return [w[0] + c0[0], w[1] + c0[1], w[2] + c0[2]]; });
          for (let k = 0; k < nPiel; k++) if (palma[k] && !D.cuelga) r.mesa = Math.max(r.mesa, -W[k][1] * 1000);
          if (C.forma === "hoja") for (const x of Object.values(aLados(W, H, suNodo))) r.control = Math.max(r.control, x);
          const P = Float64Array.from(W.flat()), lugar = M ? M.dice : g ? `girada ${g}°` : "", CM = new Cuerpo(Float64Array.from(H.indices.flatMap((/** @type {number} */ k) => W[k]))), lleno = { piel: 0, objeto: 0 };
          for (const c of cosas) {
            c.C ||= new Cuerpo(c.T); c.S ||= superficie(c.T, 0.0015); if ([0, 1, 2].some((e) => c.C.a[e] > CM.b[e] || c.C.b[e] < CM.a[e])) continue; const x = seMete(P, c.C), y = seMete(c.S, CM), h = Math.max(x.mm, y.mm);
            if (c.suyo) { lleno.piel = Math.max(lleno.piel, x.mm); lleno.objeto = Math.max(lleno.objeto, y.mm); if (h > r.control) { r.control = h; r.en = `${y.mm > x.mm ? "el objeto en " : ""}${dedoDe(W, H, nPiel, y.mm > x.mm ? y.en : x.en)}${lugar && `, ${lugar}`}`; } } else if (h > r.otro) { r.otro = h; r.que = `${c.que}, con ${dedoDe(W, H, nPiel, y.mm > x.mm ? y.en : x.en)}${lugar && `, ${lugar}`}`; }
          }
          r.piel = Math.max(r.piel, lleno.piel); r.objeto = Math.max(r.objeto, lleno.objeto); if (process.env.DETALLE) console.log(`        ${id} ${lado} ${lugar || "en su lugar"}: piel en el objeto ${lleno.piel.toFixed(2)}, objeto en la mano ${lleno.objeto.toFixed(2)}`);
          if (!g && M === lista[0]) for (const f of DEDOS) { let x = 0.012; for (const k of H.deDedo(f)) x = dentro(suyo, W[k]) ? 0 : Math.min(x, distancia(suyo, W[k], x)); if (x < 0.006) r.toca[f] = +(x * 1000).toFixed(1); }
        }
        regresa(); suNodo.position.y = y0; m.updateMatrixWorld(true);
      }
      const falta = (["senalar"].includes(L.M.postura.id) ? ["indice"] : ["indice", "pulgar"]).filter((f) => !(r.toca[f] <= LEJOS)), bien = r.control <= TOPE && r.otro <= TOPE && r.mesa <= TOPE && !falta.length; if (!bien && !otraMano) mal++;
      console.log(`${bien ? "ok   " : otraMano ? "no se usa" : "FALLA"} ${id.padEnd(11)} ${lado} ${nivel.padEnd(6)} ${L.M.postura.id.padEnd(16)} control ${r.control.toFixed(2)}${r.control > 0.3 ? ` (${r.en})` : ""} [piel en él ${r.piel.toFixed(2)}, él en la mano ${r.objeto.toFixed(2)}] · lo demás ${r.otro.toFixed(2)}${r.que ? ` (${r.que})` : ""} · mesa ${r.mesa.toFixed(2)} mm · tocan ${Object.entries(r.toca).map(([k, v]) => `${k} ${v}`).join(", ") || "ninguno"}${falta.length ? ` · NO llega: ${falta.join(", ")}` : ""}`);
    }
    if (nivel === "alta" && !zurdo && !SOLO) for (const x of OF.problemas) falla(x);
  }
}
process.exitCode = mal ? 1 : 0;
