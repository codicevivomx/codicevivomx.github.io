// Tlahcuilo en esta pieza: el agua y el vidrio son de kit/agua-recipiente.js; la piedra, el tornillo, la pirita y el oro, de figuras.js; y encima
// van la escala, la liga y las medidas en SVG. Las tres calidades están en niveles.json: cambian los puntos y los pasos del rayo, nunca lo que
// se puede hacer.
// No decide nada: lee el estado, el paso vigente (qué enseñar) y los momentos (qué tan fuerte fue), y dibuja. En reposo deja de dibujar.
import { crearCalidad } from "../kit/calidad.js";
import { crearAguaRecipiente, crearOla } from "../kit/agua-recipiente.js";
import { FIGURA, figuras } from "./figuras.js";
import NIVELES from "./niveles.json" with { type: "json" };

const RECIPIENTE = { radio_cm: 1.29, pared_cm: 0.17, boca_cm: 22.4, pico_cm: 0.8, menisco_cm: [0.28, 0.26] };      // el menisco del agua en vidrio limpio: unos 3 mm, y se pierde en 2.7 mm (el largo capilar)
export const CM_POR_ML = 1 / (Math.PI * RECIPIENTE.radio_cm ** 2), R_FUERA = RECIPIENTE.radio_cm + RECIPIENTE.pared_cm;
const SEPARA = 3.95, OJO_CM = 70, ALTO0 = 24.75;
const limitar = (v, a, b) => Math.min(b, Math.max(a, v)), f1 = (/** @type {number} */ v) => v.toFixed(1);

export const conDibujo = () => (/** @type {any} */ P) => {
  const lienzo = P.$("agua"), marcas = P.$("marcas"), app = P.$("app"), Q = crearCalidad({ alCambiar: () => { agua?.calidad(Q.nivel); ajustar(); } });
  const agua = crearAguaRecipiente(lienzo, { recipiente: RECIPIENTE, figuras, niveles: NIVELES.niveles, nivel: Q.nivel, alListo() { yo.despierta(); }, alFallar() { app.dataset.agua = "lista"; P.$("sin3d").hidden = false; } });
  const quieto = () => document.documentElement.dataset.movimientoReducido === "si" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, k = 40, cam = /** @type {{ x: number, y: number } | null} */ (null), alto = 0, antes = 0, ocupado = 0, desdePaso = 0, reloj = 40, ritmo = 1, listoEn = 0, sucio = true, abierto = false, tarjeta = 0;
  let hueco = { ox: 0, oy: 0, arriba: 0, abajo: 0 }, burbujas = /** @type {any[]} */ ([]), gotas = /** @type {any[]} */ ([]);
  const olas = /** @type {Record<string, ReturnType<typeof crearOla>>} */ ({}), ola = (id) => (olas[id] ||= crearOla(RECIPIENTE.radio_cm)), tiembla = /** @type {Record<string, number>} */ ({});

  const e = () => parseFloat(getComputedStyle(app).getPropertyValue("--e")) || 1, O = () => P.motores.hilos, paso = () => P.motores.Tlamatini.v;
  const tubos = () => O().visibles().map((c, i) => ({ c, id: c.id, x: i * SEPARA }));
  const ligaDe = (id) => (`liga_${id}` in P.E ? P.E["liga_" + id] : null);
  const despierta = () => { ocupado = performance.now(); sucio = true; };

  // ---- dónde queda cada cosa: el hueco libre entre los textos, y de ahí la cámara
  function medir() {
    W = innerWidth; H = innerHeight; const ancha = W >= 900, d = P.$("dice").getBoundingClientRect(), b = [...P.$("botones").children].filter((x) => !x.hidden).map((x) => x.getBoundingClientRect().top), f = P.$("ficha0").hidden ? 0 : P.$("ficha0").offsetHeight + 10;
    tarjeta = ancha ? d.right + 30 * e() : 0;                                // hasta dónde llega la tarjeta de la izquierda (su orilla crece 30: ::before)
    hueco = ancha ? { ox: W * 0.595, oy: 0, arriba: 12, abajo: H - 12 - f } : { ox: W / 2, oy: 0, arriba: d.bottom - 10, abajo: Math.min(H - 14, ...b.map((x) => x - 10)) - f }; hueco.oy = (hueco.arriba + hueco.abajo) / 2; P.$("espera").style.bottom = H - hueco.abajo + 8 + "px"; despierta();      // «Preparando el agua» va arriba de los botones y las fichas
  }
  function ajustar() {
    const gira = innerWidth !== W, cambia = agua?.medir(innerWidth, innerHeight); medir(); for (const s of [marcas, P.$("traste")]) s.setAttribute("viewBox", `0 0 ${W} ${H}`);
    if (gira) cam = null;                                                   // la barra del navegador que se esconde no hace brincar la cámara
    if (cambia && abierto) yo.dibujar(antes);                               // cambiar el tamaño vacía el lienzo: se vuelve a dibujar aquí mismo
  }
  function meta(T, v) {
    const al = hueco.abajo - hueco.arriba, ancho = W >= 900 ? W * 0.55 : W, dos = T.length > 1, junto = dos && v.cerca, marca = dos && !junto && ligaDe(T[1].id) !== null, cabe = marca ? (W - hueco.ox - 72 * e()) / 3.45 : 1e3;
    if (v.mira) { const [a, b] = v.mira; return { x: dos ? SEPARA / 2 - 0.02 : v.sirve === "vaso" ? 1.7 : 0.3, k: Math.min(al / (b - a), dos ? (W >= 900 ? (2 * (hueco.ox - tarjeta)) / 7.3 : W / 7.9) : ancho / (v.sirve === "vaso" ? 11.4 : 5.4)), y: (a + b) / 2 }; }      // el paso dice de qué altura a qué altura se ve
    // de lejos cabe todo: desde lo más bajo que ya está metido hasta la punta de lo que cuelga
    const cuelgan = T.filter((t) => !t.c.dentro), techo = dos ? ALTO0 + Math.max(...(cuelgan.length ? cuelgan : T).map((t) => t.c.arriba_cm)) + 0.7 : 27, piso = dos ? Math.min(7.2, Math.min(...T.map((t) => t.c.con.agua_mL)) * CM_POR_ML - 2.2, ...T.filter((t) => t.c.dentro).map((t) => t.c.y + t.c.abajo_cm - 0.5)) : 7.2;
    const lejos = { k: Math.min(al / (techo - piso), ancho / (dos ? 8.4 : 5.4), cabe), y: (techo + piso) / 2 }, cerca = junto ? { k: Math.min(al / 11.6, ancho / 7.9), y: 10.05 } : { k: Math.min(al / 9.4, ancho / (dos ? 7.9 : 6.2), cabe), y: 11.1 };
    const mueven = T.filter((t) => v.jala?.includes(t.id) || v.marca === "liga_" + t.id).slice(P.E.escena === "dos" ? -1 : 0), u = v.cerca ? 1 : mueven.length ? Math.min(...mueven.map((t) => limitar((ALTO0 - t.c.y) / (ALTO0 - t.c.mL * CM_POR_ML), 0, 1))) : 0, s = u * u * (3 - 2 * u);
    const kk = (lejos.k + (cerca.k - lejos.k) * s) * (app.dataset.calma && !quieto() ? 1.07 : 1), abajo = Math.min(...T.map((t) => t.c.con.agua_mL)) * CM_POR_ML;
    const cosa = v.cerca && dos ? Math.min(...T.map((t) => t.c.y + t.c.abajo_cm)) - 0.5 + al / 2 / kk : 1e3;
    return { x: dos ? SEPARA / 2 - 0.02 : 0, k: kk, y: Math.min(lejos.y + (cerca.y - lejos.y) * s, abajo - 2.2 + al / 2 / kk, cosa) };      // ni el agua ni lo que está metido se salen por abajo
  }
  /** de centímetros a pantalla, con el mismo ojo que el agua: por eso la escala del frente se corre al mirar desde arriba */
  const px = (x, y, z = 0) => { const s = OJO_CM / (OJO_CM - z), c = /** @type {any} */ (cam), Y = c.y + alto + (y - c.y - alto) * s; return [hueco.ox + (x - c.x) * s * k, hueco.oy - (Y - c.y) * k]; };
  const mLen = (py) => (/** @type {any} */ (cam).y + (hueco.oy - py) / k) / CM_POR_ML;

  // ---- los momentos: la misma fuerza mueve el agua, suelta burbujas y salpica
  function momento(m) {
    const w = ola(m.donde), f = m.fuerza, c = O().COSAS[m.donde]; despierta();
    if (m.que === "entra_al_agua") {
      w.golpe(3.2 * f * (c.giro >= 0 ? 1 : -1), 1.8 * f, -6.2 * f); const n = Math.round(7 + 7 * f), r0 = { piedra: 1.08, tornillo: 0.6, pirita: 0.85, oro: 0.7, llave: 0.5, moneda_oro: 0.9, moneda_cobre: 0.9 }[c.figura];
      // entran pegadas al objeto, casi todas del lado que se ve; se van soltando de a poco y unas cuantas se quedan un buen rato
      for (let i = 0; i < n; i++) { const a = Math.random() * (i % 4 ? 3.14 : 6.28), u = 0.85 * Math.random() * (i % 3 ? 1 : -1), r = r0 * (c.figura === "tornillo" ? 1 : Math.sqrt(1 - u * u)); burbujas.push({ id: m.donde, a, x: Math.cos(a) * r, z: Math.sin(a) * r, dy: c.abajo_cm * u, y: c.y + c.abajo_cm * u, r: 0.04 + 0.055 * Math.random() ** 2, espera: i % 4 === 1 ? 6 + 8 * Math.random() : 0.5 + 2.4 * Math.random() }); }
      if (f > 0.35 && !quieto()) for (let i = 0; i < Math.round(16 * f); i++) { const l = Math.random() < 0.5 ? -1 : 1, a = 0.75 + 0.35 * Math.random(); gotas.push({ id: m.donde, x: l * a, y: c.mL * CM_POR_ML, vx: -l * (2 + 5 * Math.random()) * f, vy: (26 + 34 * Math.random()) * f, r: 0.035 + 0.05 * Math.random() }); }
    } else if (m.que === "toca_agua") w.golpe(1.2 * f, 0, -1.6 * f - 0.6);
    else if (m.que === "toca_vidrio" || m.que === "topa") { w.golpe((c.giro < 0 ? -1 : 1) * (1.5 * f + 0.3)); tiembla[m.donde] = performance.now(); }
    else if (m.que === "sale_del_agua" || m.que === "gota_cae") w.golpe(0, 0, -1.2 * f);
  }
  function mueve(dt, T) {
    for (const t of T) { const w = ola(t.id); if (t.c.dentro) w.golpe(t.c.H.vx * 60 * dt, 0, limitar(t.c.tiron * 0.05, -0.6, 0.6)); w.paso(dt); }
    const nivel = (id) => O().COSAS[id].mL * CM_POR_ML;
    for (const b of burbujas) { b.espera -= dt; if (b.espera > 0) { b.y = O().COSAS[b.id].y + b.dy; continue; } b.a += dt * 14; b.y += dt * (9 + 90 * b.r); b.x += Math.cos(b.a) * 0.006; }      // más despacio que en el agua real, para que se alcancen a ver
    burbujas = burbujas.filter((b) => (b.espera > 0 || b.y < nivel(b.id) - b.r) && T.some((t) => t.id === b.id));
    for (const g of gotas) { g.vy -= 981 * 0.35 * dt; g.x += g.vx * dt; g.y += g.vy * dt; if (Math.abs(g.x) > 1.22) { g.x = Math.sign(g.x) * 1.22; g.vx = 0; g.vy = Math.min(g.vy, 0) * 0.5; } if (g.vy < 0 && g.y < nivel(g.id)) { g.fin = true; if (g.mL) P.poner("agua", P.E.agua + g.mL); if (g.r > 0.07) P.momento({ que: "gota_cae", donde: g.id, fuerza: 0.12 }); } }
    gotas = gotas.filter((g) => !g.fin && T.some((t) => t.id === g.id));
  }

  /** mientras la tarjeta prepara el agua (unos segundos la primera vez): la probeta en líneas, para que ya se pueda poner la liga */
  function boceto(t) {
    const p = (x, y) => px(t.x + x, y).map(f1).join(" "), R = R_FUERA, b = RECIPIENTE.boca_cm, y = t.c.y, alto = (t.c.arriba_cm - t.c.abajo_cm) / 2, medio = y + (t.c.arriba_cm + t.c.abajo_cm) / 2, c = px(t.x, medio);
    return `<path class="boceto-agua" d="M${p(-R, t.c.mL * CM_POR_ML)}L${p(R, t.c.mL * CM_POR_ML)}L${p(R, -3)}L${p(-R, -3)}Z"/><path class="boceto" stroke-width="${f1(k * 0.05)}" d="M${p(-R, -3)}L${p(-R, b - 1.9)}Q${p(-R, b - 0.9)} ${p(-R - 0.62, b - 0.2)}Q${p(-R * 0.4, b)} ${p(R, b)}L${p(R, -3)}"/><path class="boceto" stroke-width="${f1(k * 0.05)}" d="M${p(0, medio + alto)}V-20"/><ellipse class="boceto-cosa" cx="${f1(c[0])}" cy="${f1(c[1])}" rx="${f1(k * Math.min(1.1, alto))}" ry="${f1(k * alto)}"/>`;
  }

  // ---- lo que va encima: la escala, la liga, las medidas y el ojo
  function pinta(T, v, ahora) {
    const E = e(), frente = (x) => Math.sqrt(Math.max(0, R_FUERA * R_FUERA - x * x)), entrando = quieto() ? 1 : limitar((ahora - desdePaso) / 500, 0, 1);
    const arco = (t, y, a, b, n = 6) => { let d = ""; const g0 = Math.asin(a / R_FUERA), g1 = Math.asin(b / R_FUERA); for (let i = 0; i <= n; i++) { const x = R_FUERA * Math.sin(g0 + ((g1 - g0) * i) / n), p = px(t.x + x, y, frente(x)); d += (i ? "L" : "M") + f1(p[0]) + " " + f1(p[1]); } return d; };
    const dentro = (y) => { const p = px(0, y, 1.4)[1]; return p > hueco.arriba + k * 0.3 && p < hueco.abajo - k * 0.3; };
    let h = "", cifras = "", d1 = "", d5 = "", d10 = "";
    for (const t of T) {
      const liga = ligaDe(t.id);
      for (let m = 2; m <= 100; m++) { const y = m * CM_POR_ML; if (!dentro(y) || (m % 10 === 0 && !(dentro(y - 0.3) && dentro(y + 0.3)))) continue; if (m % 10 === 0) d10 += arco(t, y, -1.12, 0.02); else if (m % 5 === 0) d5 += arco(t, y, -1.12, -0.3); else d1 += arco(t, y, -1.12, -0.58); }
      for (let m = 10; m <= 100; m += 10) { const y = m * CM_POR_ML; if (!dentro(y - 0.3) || !dentro(y + 0.3)) continue; const p = px(t.x + (v.sirve === "gotero" ? 0.4 : 0.14), y, 1.4), alta = Math.max(k * 0.63, 17 * E); cifras += `<text x="${f1(p[0])}" y="${f1(p[1] + alta * 0.365)}" font-size="${f1(alta)}" stroke-width="${f1(k * (liga !== null && Math.abs(liga - m) < 2 ? 0.15 : 0.07))}"${m === 100 ? ` textLength="${f1(alta * 1.555)}" lengthAdjust="spacingAndGlyphs"` : ""}>${m}</text>`; }
    }
    const queda = !agua ? 0 : app.dataset.agua !== "lista" ? 1 : quieto() ? 0 : 1 - (ahora - listoEn) / 600;      // el boceto se va mientras el agua entra
    h = (queda > 0 ? `<g opacity="${queda.toFixed(2)}">${T.map(boceto).join("")}</g>` : "") + `<path class="raya" stroke-width="${f1(k * 0.036)}" d="${d1}"/><path class="raya" stroke-width="${f1(k * 0.044)}" d="${d5}"/><path class="raya" stroke-width="${f1(k * 0.056)}" d="${d10}"/>`;
    T.forEach((t, i) => {
      const lado = T.length > 1 && i ? 1 : -1, nivel = t.c.mL * CM_POR_ML, liga = ligaDe(t.id);
      if (v.antes) { const y = t.c.con.agua_mL * CM_POR_ML; if (dentro(y)) h += `<path class="antes" stroke-width="${f1(3 * E)}" stroke-dasharray="${f1(7 * E)} ${f1(6 * E)}" d="${arco(t, y, -1.45, 1.45, 14)}"/>`; }
      if (liga !== null) {
        const y = liga * CM_POR_ML, activa = v.marca === "liga_" + t.id, compara = v.distancia === t.id; if (!dentro(y)) return;
        const brinca = quieto() ? 0 : Math.max(0, 1 - (ahora - (tiembla["liga_" + t.id] || -1e9)) / 380), yy = y + Math.sin(brinca * 19) * 0.09 * brinca;
        h += `<path class="sombra" stroke-width="${f1(k * 0.2)}" d="${arco(t, yy - 0.05, -1.45, 1.45, 14)}"/><path class="banda" stroke-width="${f1(k * 0.13)}" d="${arco(t, yy, -1.45, 1.45, 14)}"/>`;
        if (activa || compara) {
          const crece = 1 + 0.35 * brinca, p = px(t.x + R_FUERA, yy), a = 56 * E * crece, b = 44 * E * crece, x = p[0] + 6;
          if (compara && Math.abs(t.c.mL - liga) > 1.5) { const q = px(t.x + R_FUERA, nivel), xx = x + a / 2, d = q[1] - p[1], y1 = p[1] + Math.sign(d) * (b / 2 + 2), y2 = y1 + (q[1] - y1) * entrando; if (Math.abs(d) > b / 2 + 4) h += `<path class="falta" stroke-width="${f1(3.5 * E)}" stroke-dasharray="${f1(1)} ${f1(8 * E)}" d="M${f1(xx)} ${f1(y1)}V${f1(y2)}"/>`; h += `<path class="falta" stroke-width="${f1(3.5 * E)}" d="M${f1(p[0] + 6)} ${f1(q[1])}H${f1(xx + 10 * E)}"/>`; }
          h += `<rect class="asa" x="${f1(x)}" y="${f1(p[1] - b / 2)}" width="${f1(a)}" height="${f1(b)}" rx="${f1(b / 2)}"/><text class="cifra" x="${f1(x + a / 2)}" y="${f1(p[1] + 7.6 * E)}" font-size="${f1(21 * E)}">${Math.round(liga)}</text>`;
          if (activa && !P.motores.mano?.toco) { const z = p[1] - b / 2 - 12 * E, c = x + a / 2; h += `<path class="flecha" stroke-width="${f1(4 * E)}" d="M${f1(c - 9 * E)} ${f1(z)}l${f1(9 * E)} ${f1(-9 * E)}l${f1(9 * E)} ${f1(9 * E)}"/>`; }
        }
      }
      if (v.medida?.includes(t.id)) {                                     // de dónde a dónde subió
        const a = px(t.x + lado * R_FUERA, t.c.con.agua_mL * CM_POR_ML), b = px(t.x + lado * R_FUERA, nivel), x = a[0] + lado * 9 * E, y = a[1] + (b[1] - a[1]) * entrando;
        h += `<path class="medida" stroke-width="${f1(3 * E)}" d="M${f1(x - lado * 6 * E)} ${f1(a[1])}H${f1(x)}V${f1(y)}H${f1(x - lado * 6 * E)}"/>`;
        if (T.length === 1) h += `<text class="cuanto" text-anchor="end" x="${f1(x - 9 * E)}" y="${f1((a[1] + b[1]) / 2 + 8 * E)}" font-size="${f1(24 * E)}" stroke-width="3">${Math.round(t.c.mL - t.c.con.agua_mL)} mL</text>`;
      }
      if (v.flecha && (v.flecha === t.id || (P.E.escena === "oro" && t.id === "t4" && O().COSAS.t3.sumergido > 0.99)) && t.c.sumergido === 0) { const p = px(t.x - R_FUERA, t.c.y + t.c.abajo_cm), x = Math.max(24 * E, p[0] - 26 * E), y = p[1] - 20 * E; h += `<path class="flecha" stroke-width="${f1(5 * E)}" d="M${f1(x)} ${f1(y - 34 * E)}v${f1(34 * E)}m${f1(-11 * E)} ${f1(-11 * E)}l${f1(11 * E)} ${f1(11 * E)}l${f1(11 * E)} ${f1(-11 * E)}"/>`; }
      if (v.elige) { const p = px(t.x, nivel + 0.62), y = p[1] - 26 * E; h += `<path class="flecha" stroke-width="${f1(4.5 * E)}" d="M${f1(p[0] - 10 * E)} ${f1(y)}l${f1(10 * E)} ${f1(10 * E)}l${f1(10 * E)} ${f1(-10 * E)}"/>`; }
    });
    P.motores.vierte?.pinta(px, k);
    h += cifras;                                                          // las cifras van encima de la liga: nunca se borran
    if (v.ojo) {                                                          // el ojo del alumno: baja con el dedo y la línea de su mirada se va poniendo al ras
      const t = T[0], c = px(t.x, t.c.mL * CM_POR_ML), o = ojoEn(t), ras = Math.abs(P.E.ojos) < 0.6, r = 25 * E;
      h += `<path class="mira${ras ? " ras" : ""}" stroke-width="${f1(3 * E)}" ${ras ? "" : `stroke-dasharray="${f1(2)} ${f1(8 * E)}"`} d="M${f1(o.x - r)} ${f1(o.y)}L${f1(c[0])} ${f1(c[1])}"/><circle class="ojo${ras ? " ras" : ""}" cx="${f1(o.x)}" cy="${f1(o.y)}" r="${f1(r)}"/><g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${f1(1.25 * E)})"><path class="parpado" d="M-11 0C-6-7 6-7 11 0C6 7-6 7-11 0Z"/><circle class="pupila" cx="-3" r="3.6"/></g>`;
      if (!ras && v.ojo !== "callado") { const s = Math.sign(P.E.ojos), y = o.y + s * (r + 10 * E); h += `<path class="flecha azul" stroke-width="${f1(4 * E)}" d="M${f1(o.x - 9 * E)} ${f1(y)}l${f1(9 * E)} ${f1(s * 9 * E)}l${f1(9 * E)} ${f1(-s * 9 * E)}"/>`; }
    }
    for (const g of gotas) { const t = T.find((q) => q.id === g.id), p = px(t.x + g.x, g.y, 0.6); h += `<circle class="gota" fill="url(#gota-luz)" cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(g.r * k)}"/>`; }
    marcas.innerHTML = h;
    const F = T.map((t, i) => ({ p: P.$("ficha" + i), x: px(t.x, 0)[0], q: v.fichas?.[t.id] })), falta = F.length > 1 ? Math.max(0, (F[0].p.offsetWidth + F[1].p.offsetWidth) / 2 + 8 - (F[1].x - F[0].x)) / 2 : 0;      // si no caben, se separan lo justo
    F.forEach(({ p, x, q }, i) => { if (!q) return; p.style.left = x + (i ? falta : -falta) + "px"; p.style.top = hueco.abajo + 6 + "px"; });
  }
  /** dónde se dibuja el ojo: a la derecha, tan arriba del agua como esté mirando */
  const PX_OJO = 4.2, ojoEn = (t) => { const p = px(t.x + R_FUERA, t.c.mL * CM_POR_ML); return { x: Math.min(W - 34 * e(), p[0] + 52 * e()), y: p[1] - alto * PX_OJO * e() }; };
  function fichas(T, v) { for (const i of [0, 1]) { const p = P.$("ficha" + i), q = T[i] && v.fichas?.[T[i].id]; if (p.hidden === !!q) p.hidden = !q; if (q) { const x = `<b>${q[0]}</b>${q[1]}`; if (p.dataset.x !== x) { p.dataset.x = x; p.innerHTML = x; } } } }

  addEventListener("resize", ajustar); document.fonts?.ready.then(() => medir());
  const yo = {
    nombre: "Tlahcuilo", Q, medir() { fichas(tubos(), paso()); medir(); }, momento, despierta, tubos, px, mLen, ojoEn, pxOjo: () => PX_OJO * e(), get k() { return k; }, get cam() { return cam; }, get hueco() { return hueco; }, get dibujando() { return sucio; }, get aguaLista() { return !!agua?.listo; },
    /** una gota que cae de verdad: al llegar, el agua sube lo que ella trae */
    gotea(id, x, y, mL) { gotas.push({ id, x, y, vx: 0, vy: 0, r: 0.13, mL }); despierta(); },
    /** el agua que está cayendo mece la superficie y mete burbujas. f: qué tan fuerte cae */
    agita(id, f, dt) { ola(id).golpe((Math.random() - 0.5) * 9 * f * dt * 14, (Math.random() - 0.5) * 6 * f * dt * 14, -2.2 * f * dt * 14); if (Math.random() < f * dt * 26 && burbujas.length < 16) { const n = P.E.agua * CM_POR_ML, a = Math.random() * 6.28, r = 0.75 * Math.random(); burbujas.push({ id, a, x: Math.cos(a) * r, z: Math.sin(a) * r, dy: 0, y: n - Math.min(n * 0.8, 0.5 + 1.9 * f * Math.random()), r: 0.035 + 0.05 * Math.random() ** 2, espera: 0 }); } },
    entra() { desdePaso = performance.now(); despierta(); }, tiembla(id) { tiembla[id] = performance.now(); despierta(); }, reinicio() { burbujas = []; gotas = []; for (const id of Object.keys(olas)) delete olas[id]; cam = null; },
    abre() { ajustar(); abierto = true; },
    dibujar(ahora) {
      const tardo = ahora - antes, dt = Math.min(0.05, tardo / 1000 || 0.016); antes = ahora; if (!W) return;
      const T = tubos(), v = paso(), m = meta(T, v), nuevo = !cam || quieto();
      const vivo = !cam || Math.abs(m.k - k) > 0.05 || Math.abs(m.y - /** @type {any} */ (cam).y) > 0.003 || Math.abs(m.x - /** @type {any} */ (cam).x) > 0.003 || Math.abs(P.E.ojos - alto) > 0.03 || burbujas.some((b) => b.espera <= 0) || gotas.length
        || T.some((t) => Math.abs(t.c.vy) > 0.01 || Math.abs(t.c.giro) > 0.002 || !ola(t.id).quieta);      // la flecha se mece sola (css): por ella no se dibuja el agua
      if (vivo) ocupado = ahora;
      sucio = ahora - ocupado < 1000; if (!sucio) return;
      ritmo += ((vivo ? 1 : 0) - ritmo) * (1 - Math.exp(-dt * 5)); reloj += dt * ritmo;      // la luz del agua se va quedando quieta; al volver sigue donde iba, sin brincar
      if (nuevo) { cam = { x: m.x, y: m.y }; k = m.k; alto = P.E.ojos; } else { const c = /** @type {any} */ (cam), a = 1 - Math.exp(-dt * (app.dataset.calma ? 2.2 : 5)), b = 1 - Math.exp(-dt * (P.motores.mano?.enOjo ? 22 : 4)); c.x += (m.x - c.x) * a; c.y += (m.y - c.y) * a; k += (m.k - k) * a; alto += (P.E.ojos - alto) * b; }
      mueve(dt, T);
      const lista = !agua || agua.listoPara(T.map((t) => FIGURA[t.c.figura])); if (lista !== (app.dataset.agua === "lista")) { if (lista) { app.dataset.agua = "lista"; listoEn = ahora; } else delete app.dataset.agua; }
      agua?.dibuja({ centro: [hueco.ox, hueco.oy], k, dist: OJO_CM, t: quieto() ? 40 : reloj, ojo: [/** @type {any} */ (cam).x, /** @type {any} */ (cam).y], alto, recipientes: T.map((t) => ({ x: t.x, nivel: t.c.mL * CM_POR_ML, tipo: FIGURA[t.c.figura], y: t.c.y, ola: ola(t.id).o, giro: t.c.giro })),
        burbujas: burbujas.filter((b) => b.y < O().COSAS[b.id].mL * CM_POR_ML - b.r).map((b) => ({ ...b, en: T.findIndex((t) => t.id === b.id) })) });
      pinta(T, v, ahora); Q.cuadro?.(ahora);
      if (agua?.lento(tardo)) ajustar();                                    // sin tarjeta: menos puntos. Los números van aparte y no pierden nitidez
    },
    revisar: () => (agua ? [] : ["este equipo no tiene WebGL 2"]),
  };
  return yo;
};
