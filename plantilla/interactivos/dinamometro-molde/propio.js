// Peso y masa con el molde · lo que no cabe en datos: llevar un cilindro al gancho o al platillo, mover las pesitas, y lo que se lee encima
// del dibujo (la escala en grande, la lectura y la aguja de cerca). Lo que pasa lo calcula Ollin; aquí solo se dibuja y se toca.
import * as THREE from "three";
import { contorno, materialNPR } from "../kit/npr.js";
import { arrastra } from "../kit/pieza/marca.js";

// 8 cm más alto que el original: así la pesa de 1 kg estira el resorte hasta su tope sin tocar la base
const D = { x: -0.1, tubo: 0.3736, radio: 0.0125, porN: 0.02, gancho: 0.162, pinza: 0.48 }, ALTO = 0.0556, SE_ESTIRA_MM = 5, TUERCA_PX_MM = 38, CERCA_PX = 95, VUELO_MS = 380, PLATILLO_M = 0.1, SUELO_M = 0.012;
const BRAZOS = { jinete_100: { nodo: "balanza_jinete_100g", max: 100, paso: 10 }, jinete_500: { nodo: "balanza_jinete_500g", max: 500, paso: 100 }, jinete_10: { nodo: "balanza_jinete_10g", max: 10, paso: 0.1 } };
const f1 = (/** @type {number} */ v) => v.toFixed(1), suave = (/** @type {number} */ k) => k * k * (3 - 2 * k), limita = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ b) => Math.min(b, Math.max(a, v));

/** el latón es el mismo cilindro con otro color, como en el original @param {any} V */
export function dorado(V) {
  V.percha("cilindro_laton").traverse((/** @type {any} */ o) => { if (!o.isMesh || o.material.userData.cv_hex !== "C9CBD0") return; o.material = o.material.clone(); o.material.name = "cil_laton"; Object.assign(o.material.userData, { cv_hex: "D9A93A", cv_gris: 0.35, cv_tipo: "toon" }); });
}

export default (/** @type {any} */ P) => {
  const OBJ = P.datos.objetos, TL = () => P.motores.Tlahcuilo, TM = () => P.motores.Tlamatini, N = () => TL().TLA.nodos, app = P.$("app"), svg = P.$("dibujo"), mano = P.$("mano"), mano2 = P.$("mano2"), tuerca = P.$("tuerca"), pesita = P.$("pesita"), ficha = P.$("ficha0");
  const quieto = () => document.documentElement.dataset.movimientoReducido === "si" || matchMedia("(prefers-reduced-motion: reduce)").matches, e = () => parseFloat(getComputedStyle(app).getPropertyValue("--e")) || 1;
  const O = Object.fromEntries(Object.keys(OBJ).map((id) => [id, { lugar: "mesa", de: /** @type {any} */ (null), t0: 0 }])), v3 = new THREE.Vector3();
  /** @type {any} */ let lleva = null; let S = /** @type {any} */ ({}), topo = false, escrito = "", ultima = "";
  const HECHOS = /** @type {Record<string, any>} */ ({}), nodoDe = (/** @type {string} */ id) => HECHOS[id] || N()[OBJ[id].nodo], altoDe = (/** @type {string} */ id) => OBJ[id].alto || ALTO, A = /** @type {Record<string, string>} */ ({ gancho: "al gancho", platillo: "al platillo", mesa: "a la mesa" });
  const lugarDe = (/** @type {string} */ id) => (P.E.colgado === id ? "gancho" : P.E.en_platillo === id ? "platillo" : "mesa");
  const base = (/** @type {string} */ id, lugar = lugarDe(id)) => {
    if (lugar === "gancho") return new THREE.Vector3(D.x, D.tubo - D.gancho - D.porN * (S.disco_N || 0) - altoDe(id), 0);
    if (lugar === "platillo") { const p = N().balanza_platillo.getWorldPosition(new THREE.Vector3()); return p.setY(p.y + 0.0032); }
    return new THREE.Vector3(...OBJ[id].casa);
  };
  const px = (/** @type {any} */ p) => TL().px(p.x, p.y, p.z);

  /** lo que se lleva va justo bajo el dedo y, al tomarlo, se acerca un poco a los ojos: así pasa por delante de todo y nunca se mete en la mesa
   * @param {{ que: string, a: string, de0: any, f: number[] }} l */
  function enMano({ que, a, de0, f }) {
    const c = TL().camara, hondo = (/** @type {any} */ p) => -p.clone().applyMatrix4(c.matrixWorldInverse).z, der = new THREE.Vector3().setFromMatrixColumn(c.matrixWorld, 0), arr = new THREE.Vector3().setFromMatrixColumn(c.matrixWorld, 1);
    const punto = (/** @type {number} */ d) => { const q = new THREE.Vector3(0, 0, -d).applyMatrix4(c.matrixWorld), o = px(q), b = px(q.clone().addScaledVector(der, 0.02)), k = 0.02 / Math.max(0.01, Math.abs(b[0] - o[0])); return q.addScaledVector(der, (f[0] - o[0]) * k).addScaledVector(arr, (o[1] - f[1]) * k); };
    const d0 = hondo(de0), cerca = Math.min(d0, hondo(base(que, a))) - (a === "platillo" ? PLATILLO_M : 0.04), p0 = px(de0), va = suave(limita(Math.hypot(f[0] - p0[0], f[1] - p0[1]) / (70 * e()), 0, 1)), d = d0 + (cerca - d0) * va;
    const p = punto(d); if (p.y >= SUELO_M) return p;
    const r = punto(d * 0.8), k = (SUELO_M * va - p.y) / Math.max(1e-6, r.y - p.y); return k > 0 ? p.addScaledVector(r.sub(p), k) : p;      // al ras de la mesa: resbala hacia quien mira
  }

  /** algo deja el gancho: el resorte se encoge en ese momento, no cuando llega a la mesa */
  function descuelga() {
    if (topo) { topo = false; P.poner("cero_mm", P.E.cero_mm + SE_ESTIRA_MM, "reinicio"); }      // el resorte pasó de su límite: ya no regresa al 0
    P.poner("colgado", "nada"); P.poner("masa_colgado_g", 0);
  }
  /** se soltó sin llegar: regresa a donde estaba */
  function regresa() { const { que, en, del } = lleva; lleva = null; P.poner("en_mano", 0); O[que].de = en; O[que].t0 = performance.now(); if (del) pon(que, "gancho"); TL().pedir(); }

  /** el único que cuelga, pone en el platillo o regresa a la mesa: el dedo y el teclado pasan por aquí */
  function pon(/** @type {string} */ id, /** @type {string} */ lugar) {
    const { masa_g } = OBJ[id];
    if (P.E.colgado !== "nada" && (P.E.colgado === id) === (lugar !== "gancho")) descuelga();
    if (P.E.en_platillo === id && lugar !== "platillo") { P.poner("en_platillo", "nada"); P.poner("masa_platillo_g", 0); }
    if (lugar === "gancho") { P.poner("colgado", id); P.poner("masa_colgado_g", masa_g); P.momento({ que: "cuelga", donde: id, fuerza: masa_g / 400 }); }
    else if (lugar === "platillo") { P.poner("en_platillo", id); P.poner("masa_platillo_g", masa_g); P.momento({ que: "al_plato", donde: id, fuerza: masa_g / 250 }); }
    else P.momento({ que: "a_la_mesa", donde: id, fuerza: masa_g / 500 });
  }

  /** lo que pide el paso, y la otra carga que se puede colgar aunque nadie la pida («tambien») */
  const pide = (/** @type {number} */ k) => { if (lleva) return lleva.k === k ? lleva : null; const v = TM().v, q = k ? v.tambien && { que: v.tambien, a: "gancho" } : v.lleva; return q && lugarDe(q.que) !== q.a && !(topo && P.E.colgado !== q.que) ? q : null; };      // si topó, primero se quita lo que cuelga
  [mano, mano2].forEach((el, k) => arrastra(el, {
    toma() { const q = pide(k); if (!q || lleva) return; lleva = { ...q, k, en: nodoDe(q.que).position.clone(), de0: nodoDe(q.que).position.clone(), f: px(nodoDe(q.que).position).slice(0, 2) }; P.poner("en_mano", 1); TL().pedir(); },
    mueve(/** @type {number} */ dx, /** @type {number} */ dy) {
      if (lleva?.k !== k) return;
      lleva.va = (lleva.va || 0) + Math.hypot(dx, dy); lleva.f = [lleva.f[0] + dx, lleva.f[1] + dy]; lleva.en = enMano(lleva); TL().pedir();
      if (lleva.va > 12 * e() && P.E.colgado === lleva.que) { lleva.del = true; descuelga(); }
    },
    suelta(/** @type {boolean} */ corto) {
      if (lleva?.k !== k) return; const { que, a, en } = lleva, p = px(en), m = px(base(que, a));
      if (!corto && Math.hypot(p[0] - m[0], p[1] - m[1]) < CERCA_PX * e()) { lleva = null; P.poner("en_mano", 0); O[que].de = en; O[que].t0 = performance.now(); pon(que, a); return; }
      regresa(); TM().pista(corto ? `Arrástralo ${A[a]}.` : `Suéltalo más cerca ${A[a].replace(/^al /, "del ").replace(/^a la /, "de la ")}.`);
    },
    cancela() { if (lleva?.k !== k) return; regresa(); },
  }));
  [mano, mano2].forEach((el, k) => el.addEventListener("keydown", (/** @type {KeyboardEvent} */ ev) => { const q = pide(k); if (q && (ev.key === "Enter" || ev.key === " " || ev.key === "ArrowUp")) { ev.preventDefault(); O[q.que].de = nodoDe(q.que).position.clone(); O[q.que].t0 = performance.now(); pon(q.que, q.a); } }));

  // la tuerca del cero: su orilla va con el dedo. A la izquierda sube el disco, a la derecha lo baja
  arrastra(tuerca, { toma() { CT().tomar("cero_mm"); }, mueve(/** @type {number} */ dx) { CT().empujar("cero_mm", dx / (TUERCA_PX_MM * e())); }, suelta(/** @type {boolean} */ corto) { CT().soltar("cero_mm"); if (corto) TM().pista("Gírala: arrastra el dedo hacia un lado."); }, cancela() { CT().soltar("cero_mm"); } });
  tuerca.addEventListener("keydown", (/** @type {KeyboardEvent} */ ev) => { const n = /** @type {Record<string, number>} */ ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 })[ev.key]; if (n) { ev.preventDefault(); P.poner("cero_mm", P.E.cero_mm + n * 0.5); } });

  // las pesitas: se toma la que esté más cerca del dedo; si varias quedan juntas, la que toca mover
  const CT = () => P.motores.Maitl.CT;
  function queFalta() {
    const m = P.E.masa_platillo_g, { jinete_500: a, jinete_100: b } = P.E; if (!m) return "jinete_500";
    if (a > m || m - a >= 100) return "jinete_500"; if (b > m - a + 1e-6 || m - a - b >= 10) return "jinete_100"; return "jinete_10";
  }
  const enPesita = (/** @type {string} */ id) => { N()[BRAZOS[id].nodo].getWorldPosition(v3); return TL().px(v3.x, v3.y + 0.004, v3.z); };
  const largoPx = () => { const a = TL().px(0.1, 0.11, 0), b = TL().px(0.1, 0.11, -0.18); return b[0] - a[0]; };      // los 18 cm de regla de un brazo
  /** @type {string | null} */ let activa = null;
  arrastra(pesita, {
    toma(/** @type {PointerEvent} */ ev) {
      const L = Object.keys(BRAZOS).map((id) => { const p = enPesita(id); return { id, d: Math.hypot(p[0] - ev.clientX, p[1] - ev.clientY) - (id === queFalta() ? 26 * e() : 0) }; }).sort((a, b) => a.d - b.d);
      activa = L[0].d < 70 * e() ? L[0].id : queFalta(); CT().tomar(activa);
    },
    mueve(/** @type {number} */ dx) { if (activa) CT().empujar(activa, dx / largoPx() * BRAZOS[activa].max); },
    suelta(/** @type {boolean} */ corto) { if (!activa) return; CT().soltar(activa); activa = null; if (corto && !TM().v.presenta) TM().pista("Deslízala a lo largo de su brazo."); },
    cancela() { if (activa) CT().soltar(activa); activa = null; },
  });
  pesita.addEventListener("keydown", (/** @type {KeyboardEvent} */ ev) => {
    const n = /** @type {Record<string, number>} */ ({ ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 })[ev.key]; if (!n) return;
    ev.preventDefault(); const id = queFalta(); P.poner(id, +(P.E[id] + n * BRAZOS[id].paso).toFixed(1));
  });

  function caja(/** @type {HTMLElement} */ el, /** @type {number} */ x0, /** @type {number} */ y0, /** @type {number} */ x1, /** @type {number} */ y1) { const w = Math.max(56 * e(), x1 - x0), h = Math.max(56 * e(), y1 - y0); Object.assign(el.style, { transform: `translate(${f1((x0 + x1 - w) / 2)}px, ${f1((y0 + y1 - h) / 2)}px)`, width: f1(w) + "px", height: f1(h) + "px" }); }
  const decir = (/** @type {HTMLElement} */ el, /** @type {string} */ t) => { if (el.getAttribute("aria-label") !== t) el.setAttribute("aria-label", t); };

  /** un punto del brazo de la pesita fina, a tantos gramos; «alto»: arriba o abajo del centro de la regla */
  const enFina = (/** @type {number} */ g, /** @type {number} */ alto) => { const n = N().balanza_jinete_10g, q = n.parent.localToWorld(new THREE.Vector3(0.035 + 0.018 * g, n.position.y + alto, n.position.z)); return px(q); };

  /** @type {any} */ let CERCA = null;
  /** dónde va el círculo de la aguja, o null si no toca verlo */
  function lente() {
    if (!["balanza", "conoce_balanza"].includes(TM().vista) || !TM().v.pesitas || TL().viajando) return null;
    const E = e(), z = TL().hueco(), r = 54 * E, alto = Math.min(...Object.keys(BRAZOS).map((id) => enPesita(id)[1]));
    return { x: z.x + z.w - r - 6 * E, y: Math.max(z.y + r + 8 * E, alto - 96 * E), r };
  }

  function dibujar() {
    const v = TM().v, E = e(), late = (/** @type {number} */ a) => (quieto() ? 0 : Math.sin(P.pulso / 260) * a), vista = TM().vista, enTubo = ["escala", "colgar", "cerca", "cero", "conoce_dinamometro"].includes(vista), z0 = TL().hueco(); let h = "";
    if (enTubo) {                                                        // la escala, en grande: los números del modelo no se alcanzan a leer
      const y = (/** @type {number} */ n) => D.tubo - D.porN * n, uno = TL().px(D.x, y(0), D.radio)[1] - TL().px(D.x, y(1), D.radio)[1], paso = Math.abs(uno), letra = Math.min(22 * E, Math.max(16 * E, paso * 0.5)), de = paso < letra * 1.15 ? 5 : 1; let r = "";
      for (let n = 0; n <= 5; n += de) { const p = TL().px(D.x - D.radio, y(n), 0); if (p[1] < z0.y + 6 * E || p[1] > z0.y + z0.h - 6 * E) continue; if (p[0] < 60 * E) { h += `<rect class="numero" x="${f1(6 * E)}" y="${f1(p[1] - letra * 0.85)}" width="${f1((n ? 34 : 50) * E)}" height="${f1(letra * 1.7)}" rx="${f1(9 * E)}"/><text x="${f1((n ? 23 : 31) * E)}" y="${f1(p[1] + letra * 0.36)}" text-anchor="middle" font-size="${f1(letra)}">${n}${n === 0 ? " N" : ""}</text>`; continue; }      // muy de cerca ya no cabe afuera del tubo: se queda en la orilla
        r += `M${f1(p[0] - 3 * E)} ${f1(p[1])}h${f1(-9 * E)}`; h += `<text x="${f1(p[0] - 17 * E)}" y="${f1(p[1] + letra * 0.36)}" text-anchor="end" font-size="${f1(letra)}" stroke-width="${f1(4 * E)}">${n}${n === 0 ? " N" : ""}</text>`; }
      h = `<path class="raya orilla" stroke-width="${f1(5 * E)}" d="${r}"/><path class="raya" stroke-width="${f1(2.4 * E)}" d="${r}"/>` + h;
    }
    const q = pide(0), q2 = pide(1); mano.hidden = !q || TL().viajando; mano2.hidden = !q2 || TL().viajando;
    tuerca.hidden = !v.tuerca || TL().viajando;
    if (!tuerca.hidden) {
      const a = TL().px(D.x, D.tubo + 0.0745, 0), r = Math.abs(TL().px(D.x + 0.0115, D.tubo + 0.0745, 0)[0] - a[0]), g = r + 24 * E + late(5); caja(tuerca, a[0] - r - 60 * E, a[1] - 34 * E, a[0] + r + 60 * E, a[1] + 34 * E); decir(tuerca, "Tuerca del cero. Flechas para girarla");
      let d = ""; for (const n of [-1, 1]) d += `M${f1(a[0] + n * g)} ${f1(a[1])}h${f1(n * 22 * E)}m${f1(-n * 9 * E)} ${f1(-9 * E)}l${f1(n * 9 * E)} ${f1(9 * E)}l${f1(-n * 9 * E)} ${f1(9 * E)}`;
      h += `<path class="meta-sombra" stroke-width="${f1(9 * E)}" d="${d}"/><path class="toma" stroke-width="${f1(5 * E)}" d="${d}"/>`;
    }
    if (q2) { const n = nodoDe(q2.que).position, a = TL().px(n.x, n.y + altoDe(q2.que), n.z), b = TL().px(n.x, n.y, n.z), r = Math.abs(TL().px(n.x + 0.032, n.y, n.z)[0] - b[0]); caja(mano2, b[0] - r, a[1] - 8 * E, b[0] + r, b[1] + 8 * E); decir(mano2, `${OBJ[q2.que].nombre}: Enter para colgarla`); }
    if (q) {
      const n = nodoDe(q.que).position, a = TL().px(n.x, n.y + 0.025, n.z), b = px(base(q.que, q.a).setY(base(q.que, q.a).y + (q.a === "gancho" ? altoDe(q.que) : 0))), r = 20 * E + late(3), alto = Math.abs(TL().px(n.x, n.y, n.z)[1] - TL().px(n.x, n.y + 0.06, n.z)[1]);
      caja(mano, a[0] - 26 * E, a[1] - alto * 0.7, a[0] + 26 * E, a[1] + alto * 0.6); decir(mano, `${OBJ[q.que].nombre}: Enter para llevarlo ${A[q.a]}`);
      if (!TL().viajando) {
        const cx = Math.max(24 * E, Math.min(a[0], b[0]) - 46 * E), d = `M${f1(a[0])} ${f1(a[1] - alto * 0.62)}Q${f1(q.a === "gancho" ? cx : (a[0] + b[0]) / 2)} ${f1(q.a === "gancho" ? (a[1] + b[1]) / 2 : Math.min(a[1], b[1]) - 60 * E)} ${f1(b[0])} ${f1(b[1])}`;
        if (!lleva) h += `<path class="meta-sombra" stroke-width="${f1(7 * E)}" stroke-dasharray="0.1 ${f1(13 * E)}" d="${d}"/><path class="camino" stroke-width="${f1(5 * E)}" stroke-dasharray="0.1 ${f1(13 * E)}" stroke-dashoffset="${f1(quieto() ? 0 : -P.pulso / 22 % (13 * E))}" d="${d}"/>`;
        h += `<circle class="meta-sombra" cx="${f1(b[0])}" cy="${f1(b[1])}" r="${f1(r)}" stroke-width="${f1(8 * E)}"/><circle class="meta" cx="${f1(b[0])}" cy="${f1(b[1])}" r="${f1(r)}" stroke-width="${f1(4 * E)}"/>`;
      }
      if (q.a === "gancho" || !lleva) for (const id of Object.keys(OBJ)) if (lugarDe(id) === "mesa" && lleva?.que !== id) { const [cx, , cz] = OBJ[id].casa, p = TL().px(cx, 0, cz + (OBJ[id].radio || 0.0125)); h += `<text x="${f1(p[0])}" y="${f1(p[1] + 20 * E)}" text-anchor="middle" font-size="${f1(16 * E)}" stroke-width="${f1(5 * E)}">${OBJ[id].corto || OBJ[id].nombre}</text>`; }
    }
    const pes = vista === "balanza", conoce = vista === "conoce_balanza"; pesita.hidden = !v.pesitas || TL().viajando;
    if ((pes || conoce) && !TL().viajando) {
      const P3 = Object.keys(BRAZOS).map((id) => ({ id, p: enPesita(id) })), z = TL().hueco(), id = activa || queFalta(), p = P3.find((x) => x.id === id)?.p || [0, 0], ys = P3.map((x) => x.p[1]);
      caja(pesita, z.x, Math.min(...ys) - 34 * E, z.x + z.w, Math.max(...ys) + 34 * E); decir(pesita, `${P.L.datos?.variables?.find((/** @type {any} */ x) => x.id === id)?.nombre || "Pesita"}: ${P.E[id]} gramos. Flechas para moverla`);
      if (v.pesitas && Math.abs(S.desequilibrio_g) >= 0.25) h += `<circle class="meta-sombra" cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(23 * E + late(2))}" stroke-width="${f1(8 * E)}"/><circle class="toma" cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(23 * E + late(2))}" stroke-width="${f1(4 * E)}"/>`;
      // los números del brazo que toca, en grande y abajo de la regla: los del modelo no se leen en un celular
      if (v.pesitas && pes) {
        const { max } = BRAZOS[id], de = max / 5, brazo = N()[BRAZOS[id].nodo].parent, f = N()[BRAZOS.jinete_10.nodo].position, en = (/** @type {number} */ g) => { const q = brazo.localToWorld(v3.set(0.035 + 0.18 * g / max, f.y, f.z)); return TL().px(q.x, q.y, q.z); };
        for (let g = 0; g <= max; g += de) { const q = en(g); h += `<text x="${f1(q[0])}" y="${f1(q[1] + 50 * E)}" text-anchor="middle" font-size="${f1(16 * E)}" stroke-width="${f1(5 * E)}">${g}</text>`; }
        const a = en(P.E[id]); h += `<path class="meta-sombra" stroke-width="${f1(8 * E)}" d="M${f1(a[0])} ${f1(a[1] + 25 * E)}v${f1(8 * E)}"/><path class="aqui" stroke-width="${f1(4 * E)}" d="M${f1(a[0])} ${f1(a[1] + 25 * E)}v${f1(8 * E)}"/>`;
      }
      // la aguja, de cerca: en el modelo se mueve menos de un centímetro. Se ve el modelo de verdad (kit/pieza/detalle.js); si no se puede, esta la dibuja
      const { x, y, r: R } = lente() || { x: 0, y: 0, r: 0 }, real = !!CERCA?.real, dy = -limita(S.aguja_grados / 1.3, -1, 1) * R * 0.62, bien = Math.abs(S.desequilibrio_g) < 0.25;
      if (R && real) h += `<circle class="lente real" cx="${f1(x)}" cy="${f1(y)}" r="${f1(R)}" stroke-width="${f1(8 * E)}"/><circle class="lente real aro${bien ? " bien" : ""}" cx="${f1(x)}" cy="${f1(y)}" r="${f1(R)}" stroke-width="${f1(4.5 * E)}"/>`;
      else if (R) h += `<circle class="lente${bien ? " bien" : ""}" cx="${f1(x)}" cy="${f1(y)}" r="${f1(R)}" stroke-width="${f1(5 * E)}"/><path class="lente-centro" stroke-width="${f1(3 * E)}" d="M${f1(x + R * 0.2)} ${f1(y)}h${f1(R * 0.55)}M${f1(x + R * 0.42)} ${f1(y - R * 0.55)}h${f1(R * 0.24)}M${f1(x + R * 0.42)} ${f1(y + R * 0.55)}h${f1(R * 0.24)}"/><path class="lente-aguja" stroke-width="${f1(5 * E)}" d="M${f1(x - R * 0.78)} ${f1(y)}L${f1(x + R * 0.12)} ${f1(y + dy)}"/>`;
      if (R) h += `<text x="${f1(x - R - 10 * E)}" y="${f1(y + 6 * E)}" text-anchor="end" font-size="${f1(16 * E)}" stroke-width="${f1(5 * E)}">La aguja, de cerca</text>`;
    }
    if (h !== escrito) { escrito = h; svg.innerHTML = h; }
    // la lectura: aparece cuando ya se puede leer, junto al disco; o la suma de las tres pesitas
    let x = "", en = [0, 0];
    const leido = OBJ[P.E.colgado]?.leido && S[OBJ[P.E.colgado].leido];      // SU lectura; antes de que la haga no se le dice ningún número
    if (vista === "escala" && !v.lee && Number.isFinite(leido) && S.disco_quieto && !TL().viajando) { x = `<b>${leido.toFixed(1)} N</b>${OBJ[P.E.colgado].nombre}`; const q2 = TL().px(D.x - D.radio, D.tubo - D.porN * S.disco_N, 0); en = [q2[0] - 110 * E, q2[1] - 26 * E]; }
    else if (pes && Number.isFinite(S.fina_leida) && !TL().viajando) { x = `<b>${S.masa_leida.toFixed(1)} g</b>${P.E.jinete_500} + ${P.E.jinete_100} + ${S.fina_leida.toFixed(1)}`; const z = TL().hueco(), y = Math.max(...Object.keys(BRAZOS).map((id) => enPesita(id)[1])); en = [z.x + z.w / 2, Math.min(z.y + z.h - 66 * E, y + 84 * E)]; }
    if (ficha.hidden === !!x) ficha.hidden = !x; if (x && x !== ultima) { ultima = x; ficha.innerHTML = x; } if (x) Object.assign(ficha.style, { left: f1(Math.max(56 * E, en[0])) + "px", top: f1(en[1]) + "px" });
  }

  return {
    nombre: "propio",
    /** si el resorte ya topó, sigue topado; y cada cosa aparece en su lugar, sin volar hasta ahí */
    guarda: () => ({ topo }), recuerda(/** @type {any} */ x) { topo = !!x.topo; for (const id of Object.keys(OBJ)) Object.assign(O[id], { lugar: lugarDe(id), de: null }); },
    reinicio() { topo = false; lleva = null; },
    pon, base, px, OBJ, BRAZOS, enPesita, largoPx,
    /** qué hay por delante de lo que se lleva (para la prueba): nada debe taparlo */
    tapan() { if (!lleva) return null; const c = TL().camara, n = nodoDe(lleva.que), alto = altoDe(lleva.que), suyo = (/** @type {any} */ o) => { for (; o; o = o.parent) if (o === n) return true; return false; }, S = new Set(), ojo = c.getWorldPosition(new THREE.Vector3());
      for (const y of [0.1, 0.5, 0.8]) { const p = n.getWorldPosition(new THREE.Vector3()); p.y += alto * y; const R = new THREE.Raycaster(ojo, p.clone().sub(ojo).normalize(), 0.01, p.distanceTo(ojo)); for (const h of R.intersectObject(TL().escena, true)) if (h.object.visible && !suyo(h.object)) S.add(h.object.name || h.object.type); }
      const q = px(n.position); return { tapan: [...S], lejos: Math.hypot(q[0] - lleva.f[0], q[1] - lleva.f[1]) }; },
    /** dónde está la escala, para la marca (kit/pieza/marca.js) @param {string} _que @param {number} valor */
    enEscala(que, valor) { const vista = TM().vista; if (que === "leo_g") return vista === "fina" ? { izq: enFina(valor, -0.009), der: enFina(valor, 0.007) } : null; if (!["escala", "colgar", "cerca"].includes(vista)) return null; const y = D.tubo - D.porN * valor; return { izq: TL().px(D.x - D.radio, y, 0), der: TL().px(D.x + D.radio, y, 0) }; },
    conectar() {
      CERCA = TL().detalle("aguja", lente);
      // el gancho de alambre, de la pinza a la argolla: el modelo no lo trae
      const g = new THREE.Group(), m = materialNPR({ name: "gancho_alambre", userData: { cv_tipo: "metal", cv_hex: "C3C4C8", cv_gris: 0.55 } });
      const varilla = new THREE.Mesh(new THREE.CylinderGeometry(0.0011, 0.0011, 0.0112, 10), m), curva = new THREE.Mesh(new THREE.TorusGeometry(0.0035, 0.0011, 8, 20, Math.PI * 1.3), m);
      varilla.position.y = -0.0056; curva.position.y = -0.014; curva.rotation.set(0, Math.PI / 2, Math.PI * 0.85); g.add(varilla, curva); g.position.set(D.x, D.pinza, 0); TL().escena.add(g); for (const o of [varilla, curva]) contorno(o, 0.0006);
      // la pesa de 1 kg: fierro, Ø 60 × 49 mm (7.2 g/cm³), con su argolla. El modelo de C no la trae
      const p = new THREE.Group(), fe = materialNPR({ name: "pesa_fierro", userData: { cv_tipo: "toon", cv_hex: "4A5160", cv_gris: 0.3 } }), pieza = (/** @type {any} */ geo, /** @type {number} */ y, mat = fe) => { const o = new THREE.Mesh(geo, mat); o.position.y = y; p.add(o); return o; };
      const partes = [pieza(new THREE.CylinderGeometry(0.03, 0.03, 0.043, 40), 0.0215), pieza(new THREE.CylinderGeometry(0.026, 0.03, 0.005, 40), 0.0455), pieza(new THREE.CylinderGeometry(0.0035, 0.0045, 0.008, 16), 0.052, m), pieza(new THREE.TorusGeometry(0.0062, 0.0014, 10, 28), 0.0612, m)];
      p.position.set(.../** @type {[number, number, number]} */ (OBJ.pesa_1kg.casa)); TL().escena.add(p); for (const o of partes) contorno(o, 0.0008); HECHOS.pesa_1kg = p;
    },
    evaluar(/** @type {any} */ s) {
      S = s; const t = performance.now();
      if (s.disco_topa > 0 && P.E.colgado !== "nada" && !P.E.jalon_N && !topo) { topo = true; P.momento({ que: "topa", donde: P.E.colgado, fuerza: 0.9 }); }
      for (const id of Object.keys(OBJ)) {
        const o = O[id], n = nodoDe(id), lugar = lugarDe(id);
        if (lleva?.que === id) { n.position.copy(lleva.en); continue; }
        if (o.lugar !== lugar) { if (t - o.t0 > 60) { o.de = n.position.clone(); o.t0 = t; } o.lugar = lugar; }
        const meta = base(id); if (!o.de) { n.position.copy(meta); continue; }
        const k = quieto() ? 1 : Math.min(1, (t - o.t0) / VUELO_MS); n.position.lerpVectors(o.de, meta, suave(k)); n.position.y += Math.sin(k * Math.PI) * 0.015; if (k >= 1) o.de = null; TL().pedir();
      }
    },
    dibujar,
  };
};
