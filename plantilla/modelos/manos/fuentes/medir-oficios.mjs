// La mano que el kit elige sola, puesta en cada control que declara una pieza: node medir-oficios.mjs [controles.json …]      (sin Chrome)
// Sin argumentos: el microscopio una pieza recién hecha con el molde y lo que se desliza (controles-deslizan.json). Cuánto se mete en el control, en lo demás y en la mesa; sale con 1 si pasa de TOPE
// o si las yemas quedan a más de LEJOS. Con las dos manos (derechos y zurdos), la malla alta y la ligera, y la mano girada 20° con el control.
// El archivo: { "modelo": "interactivos/…/x-{nivel}.glb" | "molde", "escondidos": [nodos], "cuelga": true si no hay mesa abajo, "levanta_m": lo que se lleva, a qué altura se mide, "mueve": [{ "nodo", "va": [x, y, z] o "gira_y": rad, "dice", "solo": control }], "controles": { … } }
import { readFileSync } from "node:fs";
import { cargar, dentro, distancia, gira, mano, triangulos, THREE, DEDOS } from "./mano-en-node.mjs";
import { ESCALA } from "./controles.mjs";
import { hacerGlb } from "../../kit-instrumentos/fuentes/pieza-nueva.mjs";
const { giroEn, MANO_PERSONAJE } = await import("../../../interactivos/manos/personaje.js"), { crearOficios } = await import("../../../interactivos/kit/oficio-mano.js"), { default: DATOS } = await import("../../../interactivos/manos/posturas.json", { with: { type: "json" } });
const TOPE = 0.8, LEJOS = 2.5, GIRAN = new Set(["tornillo_grande", "tornillo_chico", "perilla"]);
const MOLDE = { modelo: "molde", controles: { perilla_N: { nombre: "Perilla", tipo: "perilla", nodo: "m_perilla", sale: [0, 1, 0], oficio: { hace: "Jala", mueve: "el resorte", para: "ver cuánto jala", cuando: "al empezar" } } } };
const casos = process.argv.slice(2).filter((a) => a.endsWith(".json")).flatMap((f) => JSON.parse(readFileSync(f, "utf8"))), SOLO = process.env.SOLO?.split(",");
if (!casos.length) { const lee = (/** @type {string} */ f) => JSON.parse(readFileSync(new URL("../../../" + f, import.meta.url), "utf8")), D = lee("interactivos/manos/controles-microscopio.json"); casos.push({ ...D, controles: lee(D.controles_de).controles }, MOLDE, ...lee("modelos/manos/fuentes/controles-deslizan.json")); }
const manos = Object.fromEntries(await Promise.all(["alta", "ligera"].map(async (n) => [n, await mano(n, { densa: true })]))); let mal = 0; const falla = (/** @type {string} */ t) => { console.log(`FALLA ${t}`); mal++; };
for (const D of casos) for (const nivel of ["alta", "ligera"]) {
  const m = await cargar(D.modelo === "molde" ? hacerGlb("m", nivel === "alta" ? 48 : 8) : D.modelo.replace("{nivel}", nivel)), N = (/** @type {string} */ n) => m.getObjectByName(n), H = manos[nivel], fuera = new Set(D.escondidos || []), visto = new Set();
  const mallas = /** @type {any[]} */ ([]); m.traverse((/** @type {any} */ o) => { if (o.isMesh) mallas.push(o); }); const de = (/** @type {any} */ o, /** @type {Set<string>} */ s) => { for (; o; o = o.parent) if (s.has(o.name)) return true; return false; }, parte = (/** @type {any} */ o) => { for (; o; o = o.parent) if (/^(micro|m)_/.test(o.name) || o.userData.cv_nodo) return o.name; return "otra parte"; };
  for (const zurdo of [false, true]) {
    const OF = crearOficios({ controles: D.controles, nodo: N, zurdo: () => zurdo });
    for (const [id, C] of Object.entries(/** @type {Record<string, any>} */ (D.controles))) {
      if (SOLO && !SOLO.includes(id)) continue; const L = OF.lista(id); if (!L) { falla(`${id}: el modelo no tiene «${C.nodo}»`); continue; } if (L.M.aviso) falla(`${id} ${L.M.lado} ${nivel}: ${L.M.aviso}`);
      const llave = `${id} ${L.M.lado}`; if (visto.has(llave)) { if (nivel === "alta") console.log(`      ${id}: también para zurdos con la ${L.M.lado}`); continue; } visto.add(llave);
      const S = H.posar(DATOS.posturas[L.M.postura.id].giros), sg = L.M.lado === "izq" ? 1 : -1, p0 = MANO_PERSONAJE.puntos[L.M.postura.id], piel = /** @type {number[][]} */ ([]); for (let k = 0; k < S.length; k += 3) piel.push([S[k], S[k + 1], S[k + 2]]); const nPiel = piel.length; for (const l of H.medios) { const q = [0, 0, 0]; for (const k of l) for (let e = 0; e < 3; e++) q[e] += S[k * 3 + e] / l.length; piel.push(q); }
      const palma = H.palma ||= (() => { const R = H.posar({}).slice(); return Array.from({ length: R.length / 3 }, (_, k) => R[k * 3 + 1] > -0.022); })(), S2 = piel, r = { control: 0, otro: 0, que: "", mesa: 0, toca: /** @type {Record<string, number>} */ ({}) };
      // cada parte que se mueve sola (la platina) se prueba también en su otro extremo
      const lleva = C.tipo === "se_lleva" && D.levanta_m, suyos = (D.mueve || []).filter((/** @type {any} */ x) => !x.solo || x.solo === id), lista = lleva && suyos.length ? suyos : [null, ...suyos], suNodo = N(C.nodo), y0 = suNodo.position.y;      // lo que se lleva se mide en el aire: apoyado ya no lo toma nadie
      for (const M of lista) {
        if (lleva) suNodo.position.y = y0 + lleva; const nm = M && N(M.nodo), p1 = nm?.position.clone(), r1 = nm?.rotation.y; if (nm) { nm.position.add(new THREE.Vector3(...(M.va || [0, 0, 0]))); nm.rotation.y += M.gira_y || 0; } m.updateMatrixWorld(true);
        const cosas = mallas.filter((o) => !de(o, fuera)).map((o) => ({ suyo: de(o, new Set([C.nodo])), que: parte(o), T: triangulos([o]) })).map((c) => ({ ...c, caja: [0, 1, 2].map((e) => { let a = 9, b = -9; for (let t = e; t < c.T.length; t += 3) { a = Math.min(a, c.T[t]); b = Math.max(b, c.T[t]); } return [a, b]; }) }));
        const suyo = Float64Array.from(cosas.filter((c) => c.suyo).flatMap((c) => [...c.T]));
        for (const g of GIRAN.has(C.tipo) && !M ? [-20, 0, 20] : [0]) {
          const d = OF.de(id, { gira: g / 57.3 }), q = giroEn(d.postura, { eje: d.eje, lado: d.lado, vuelta: d.gira, ...(d.llega ? { desde: d.llega } : {}) }).toArray(), c0 = d.punto.toArray(), W = S2.map((p) => { const w = gira(q, [(p[0] - p0[0]) * sg * ESCALA, (p[1] - p0[1]) * ESCALA, (p[2] - p0[2]) * ESCALA]); return [w[0] + c0[0], w[1] + c0[1], w[2] + c0[2]]; });
          for (let k = 0; k < nPiel; k++) if (palma[k] && !D.cuelga) r.mesa = Math.max(r.mesa, -W[k][1] * 1000);
          for (const c of cosas) for (const w of W) { if (c.caja.some(([a, b], e) => w[e] < a || w[e] > b) || !dentro(c.T, w)) continue; const h = distancia(c.T, w) * 1000; if (c.suyo) r.control = Math.max(r.control, h); else if (h > r.otro) { r.otro = h; r.que = c.que + (M ? `, ${M.dice}` : g ? `, girada ${g}°` : ""); } }
          if (!g && M === lista[0]) for (const f of DEDOS) { let x = 0.012; for (const k of H.deDedo(f)) x = dentro(suyo, W[k]) ? 0 : Math.min(x, distancia(suyo, W[k], x)); if (x < 0.006) r.toca[f] = +(x * 1000).toFixed(1); }
        }
        suNodo.position.y = y0; if (nm) { nm.position.copy(p1); nm.rotation.y = r1; } m.updateMatrixWorld(true);
      }
      const falta = (["senalar"].includes(L.M.postura.id) ? ["indice"] : ["indice", "pulgar"]).filter((f) => !(r.toca[f] <= LEJOS)), bien = r.control <= TOPE && r.otro <= TOPE && r.mesa <= TOPE && !falta.length; if (!bien) mal++;
      console.log(`${bien ? "ok   " : "FALLA"} ${id.padEnd(11)} ${L.M.lado} ${nivel.padEnd(6)} ${L.M.postura.id.padEnd(16)} control ${r.control.toFixed(2)} · lo demás ${r.otro.toFixed(2)}${r.que ? ` (${r.que})` : ""} · mesa ${r.mesa.toFixed(2)} mm · tocan ${Object.entries(r.toca).map(([k, v]) => `${k} ${v}`).join(", ") || "ninguno"}${falta.length ? ` · NO llega: ${falta.join(", ")}` : ""}`);
    }
    if (nivel === "alta" && !zurdo && !SOLO) for (const x of OF.problemas) falla(x);
  }
}
process.exitCode = mal ? 1 : 0;
