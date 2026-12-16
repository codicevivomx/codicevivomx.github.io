// Kit · Maitl («mano» en náhuatl): el agarre de todas las piezas (encargo de Gato, 15 dic). La lógica está en
// kit/maitl-nucleo.js; aquí van los dedos, la cámara mientras se sostiene, las ayudas de profundidad y los dos controles.
//
// Qué hace el alumno:
//  · Tocar un objeto (o arrastrarlo) lo toma. Se queda en la mano aunque levante el dedo.
//  · Con algo en la mano, UN dedo en cualquier parte del lienzo lo mueve sobre la mesa: el objeto conserva su distancia
//    al dedo (no hace falta taparlo) y se mueve igual desde cualquier ángulo, porque el dedo se mide en el plano de trabajo.
//  · DOS dedos mueven la cámara (girar y acercar) sin soltar. Con mouse: botón derecho gira; la rueda acerca.
//  · La altura va aparte: la perilla «Altura» de la orilla (o las flechas del teclado sobre ella). Bajarlo hasta tocar
//    una superficie válida lo deja ahí.
//  · Soltar: doble toque sobre el objeto o el botón «Soltar». En el aire, se cae (la página decide qué le pasa).
//  · Sombra en la mesa y línea vertical: dónde está y qué tan alto. Aro en cada zona: tenue, ámbar cuando el objeto
//    está encima o debajo, y brillante cuando además está a su altura. El aro no jala el objeto.
//  · Si se rompe una condición, el objeto tiembla, el cel vibra y la mano espera: no lo suelta ni lo regresa.
//
//   const M = crearMano({ camara, lienzo, controles, escena, contenedor, camaraKit: CAM, cambio,
//     objetos: [{ id: "tubo", nodo, base }],     // nodo: Object3D que se mueve; su huella y su base salen de la caja de
//                                                 // `base` (por defecto el nodo): el vidrio del tubo, sin su pinza
//     mesa: { y: 0, valida: true }, limites: { x: [-0.5, 0.5], z: [-0.3, 0.3], yMax: 0.4 },
//     superficies: () => [...], zonas: () => [...], plano: (obj) => 0.19, puede, condicion,   // como en maitl-nucleo.js
//     pasa: (ev) => bool,          // con algo en la mano: bajo el dedo hay un control de la página (la llave del gas): es suyo
//     activo: () => bool,          // la mano responde (no en «Conocer», no durante un viaje de cámara)
//     boton: elemento,             // opcional: el «Soltar» de la página; si no, la mano pone el suyo
//     alTomar, alPoner, alSoltar, alCaer, alAvisar, alCorregir, alNegar, alEntrar, alSalir });
//   M.cuadro(dt) cada cuadro (dt en segundos) → true si algo se movió · M.sostiene() → id o null
//   M.tomar(id) · M.llevar(x, z) · M.altura(h) · M.soltar()      (controles alternativos y gestos propios de la página)
//   M.sincronizar(id) (la página movió el nodo) · M.estado() · M.pantalla(id) · M.nucleo · M.quitar()
import * as THREE from "three";
import { crearAgarre } from "./maitl-nucleo.js";
import { orbitar } from "./camara.js";
import { vibrar } from "./sonido.js";

const CSS = `
.maitl-altura { position: absolute; right: calc(8px + env(safe-area-inset-right, 0px)); top: 50%; transform: translateY(-50%); z-index: 5;
  width: 56px; display: flex; flex-direction: column; align-items: center; gap: 4px; user-select: none; -webkit-user-select: none; touch-action: none; }
.maitl-altura[hidden], .maitl-soltar[hidden] { display: none; }
.maitl-altura span { font: 600 12px/1.2 system-ui, sans-serif; color: var(--tinta-2, #3a4256); background: var(--papel, rgba(251, 248, 241, .9)); padding: 2px 6px; border-radius: 8px; }
.maitl-riel { position: relative; width: 48px; height: min(220px, 34vh); border-radius: 24px; background: var(--papel, rgba(251, 248, 241, .92));
  border: 1.5px solid rgba(36, 54, 94, .28); box-shadow: 0 2px 10px rgba(20, 26, 40, .16); cursor: ns-resize; outline-offset: 3px; }
.maitl-riel::before { content: ""; position: absolute; left: 50%; top: 26px; bottom: 26px; width: 4px; margin-left: -2px; border-radius: 2px; background: rgba(36, 54, 94, .22); }
.maitl-marca { position: absolute; left: 6px; right: 6px; height: 3px; margin-top: -1.5px; border-radius: 2px; background: rgba(36, 54, 94, .3); pointer-events: none; }
.maitl-marca.alineada { background: #e0a23a; } .maitl-marca.dentro { background: #f2c230; box-shadow: 0 0 8px #f2c230; }
.maitl-dedo { position: absolute; left: 2px; width: 44px; height: 44px; margin-top: -22px; border-radius: 50%; background: var(--anil, #24365e);
  box-shadow: 0 2px 6px rgba(20, 26, 40, .35); pointer-events: none; }
.maitl-dedo::before, .maitl-dedo::after { content: ""; position: absolute; left: 50%; margin-left: -6px; border: 6px solid transparent; }
.maitl-dedo::before { top: 5px; border-bottom-color: #fff; border-top-width: 0; } .maitl-dedo::after { bottom: 5px; border-top-color: #fff; border-bottom-width: 0; }
.maitl-soltar { position: absolute; left: 50%; transform: translateX(-50%); bottom: calc(var(--abajo, 0px) + 18px); z-index: 5; min-width: 132px; }
.maitl-soltar:active { transform: translateX(-50%) scale(.98); }
`;
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));

export function crearMano({ camara, lienzo, controles, escena, contenedor, camaraKit = null, cambio = () => {}, objetos = [], mesa = { y: 0, valida: true },
  limites = { x: [-0.5, 0.5], z: [-0.3, 0.3], yMax: 0.4 }, superficies = () => [], zonas = () => [], plano, puede, condicion,
  pasa = () => false, activo = () => true, boton = null, umbral = 8, fino = 4, margenPx = 16,
  alTomar, alPoner, alSoltar, alCaer, alAvisar, alCorregir, alNegar, alEntrar, alSalir } = {}) {
  const rc = new THREE.Raycaster(), v2 = new THREE.Vector2(), v = new THREE.Vector3(), w = new THREE.Vector3(), caja = new THREE.Box3();
  // ---- los objetos: su base (el punto que lleva la mano) y su huella salen de la caja del nodo
  const OBJ = new Map();
  function medir(o) {
    o.nodo.updateWorldMatrix(true, true); caja.setFromObject(o.base || o.nodo);
    const p = o.nodo.getWorldPosition(new THREE.Vector3()), c = caja.getCenter(new THREE.Vector3());
    return { x: c.x, y: caja.min.y, z: c.z, radio: o.radio ?? Math.max(caja.max.x - caja.min.x, caja.max.z - caja.min.z) / 2, alto: caja.max.y - caja.min.y,
      desfase: p.sub(new THREE.Vector3(c.x, caja.min.y, c.z)) };
  }
  for (const o of objetos) { const m = medir(o); OBJ.set(o.id, { ...o, ...m, giro0: o.nodo.rotation.z }); }
  const temblor = { t: -9, fuerza: 0 };
  const sacudir = (fuerza = 1, patron = [25, 45, 25]) => { temblor.t = N.t; temblor.fuerza = fuerza; vibrar(patron); cambio(); };
  const N = crearAgarre({
    objetos: [...OBJ.values()].map((o) => ({ id: o.id, x: o.x, y: o.y, z: o.z, radio: o.radio })), mesa, limites, superficies, zonas,
    plano: plano || (() => mesa.y + 0.12), puede, condicion,
    alTomar: (o) => { vibrar(12); ultimo = null; alTomar?.(o); },
    alPoner: (o, s) => { vibrar(15); alPoner?.(o, s); },
    alSoltar, alCaer: (o, d) => { vibrar(d.altura > 0.03 ? [30, 30, 60] : 10); alCaer?.(o, d); },
    alAvisar: (o, m) => { sacudir(1); alAvisar?.(o, m); }, alCorregir,
    alNegar: (o, m) => { sacudir(0.7, [10, 30, 30]); alNegar?.(o, m); },
    alEntrar: (o, z) => { vibrar(8); alEntrar?.(o, z); }, alSalir });

  // ---- del dedo al mundo
  function rayo(x, y) {
    const r = lienzo.getBoundingClientRect();
    rc.setFromCamera(v2.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1), camara);
    return { o: rc.ray.origin.toArray(), d: rc.ray.direction.toArray() };
  }
  function pantallaDe(p) {
    const r = lienzo.getBoundingClientRect(); v.set(p[0], p[1], p[2]).project(camara);
    return v.z > 1 ? null : { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height };
  }
  const centro = (id) => { const o = OBJ.get(id), n = N.objeto(id); return [n.x, n.y + o.alto / 2, n.z]; };
  // el objeto bajo el dedo: lo que toca el rayo; si no, el de silueta más cercana a `margenPx` (los objetos son chicos en el cel)
  function objetoEn(x, y, solo = null) {
    rayo(x, y);
    const lista = [...OBJ.values()].filter((o) => (solo ? o.id === solo : N.objeto(o.id).estado !== "cae") && visible(o.nodo));
    const h = rc.intersectObjects(lista.map((o) => o.nodo), true).find((q) => visible(q.object));
    if (h) { const o = lista.find((q) => { for (let n = h.object; n; n = n.parent) if (n === q.nodo) return true; return false; }); if (o) return o.id; }
    let mejor = null, d0 = Infinity;
    for (const o of lista) {
      caja.setFromObject(o.nodo); if (caja.isEmpty()) continue;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, atras = false;
      for (let i = 0; i < 8; i++) {
        const q = pantallaDe([i & 1 ? caja.max.x : caja.min.x, i & 2 ? caja.max.y : caja.min.y, i & 4 ? caja.max.z : caja.min.z]);
        if (!q) { atras = true; break; }
        x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y);
      }
      if (atras) continue;
      const dx = Math.max(x0 - x, 0, x - x1), dy = Math.max(y0 - y, 0, y - y1), d = Math.hypot(dx, dy);
      if (d <= margenPx && d < d0) { d0 = d; mejor = o.id; }
    }
    return mejor;
  }
  const visible = (n) => { for (; n; n = n.parent) if (!n.visible) return false; return true; };

  // ---- ayudas de profundidad: sombra en lo que hay debajo, línea vertical y un aro por zona
  const ayudas = new THREE.Group(); ayudas.name = "maitl_ayudas"; escena?.add(ayudas);
  const sinRayo = (m) => { m.raycast = () => {}; return m; };
  const matSombra = new THREE.MeshBasicMaterial({ color: 0x1c2333, transparent: true, opacity: 0.3, depthWrite: false });
  const sombra = sinRayo(new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), matSombra));
  const matLinea = new THREE.MeshBasicMaterial({ color: 0x24365e, transparent: true, opacity: 0.7, depthWrite: false });
  const linea = sinRayo(new THREE.Mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 1, 6).translate(0, 0.5, 0), matLinea));
  const punto = sinRayo(new THREE.Mesh(new THREE.CircleGeometry(0.0028, 16).rotateX(-Math.PI / 2), matLinea));
  sombra.renderOrder = 2; linea.renderOrder = 3; punto.renderOrder = 3;
  ayudas.add(sombra, linea, punto);
  const geoAro = new THREE.RingGeometry(0.86, 1, 56).rotateX(-Math.PI / 2), geoHalo = new THREE.RingGeometry(0.7, 1.3, 56).rotateX(-Math.PI / 2);
  const AROS = new Map();                             // id de zona → { aro, halo, estado }
  const COLOR = { tenue: [0x8fa0c4, 0.5], alineada: [0xe0a23a, 0.9], dentro: [0xffd23a, 1] };
  function aroDe(z) {
    let a = AROS.get(z.id);
    if (!a) {
      const aro = sinRayo(new THREE.Mesh(geoAro, new THREE.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide })));
      const halo = sinRayo(new THREE.Mesh(geoHalo, new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0.3, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })));
      aro.renderOrder = 6; halo.renderOrder = 5; ayudas.add(aro, halo);
      a = { aro, halo, estado: null }; AROS.set(z.id, a);
    }
    return a;
  }
  let tAyudas = 0;
  function pintarAyudas(dt) {
    tAyudas += dt;
    const m = N.mano, n = m ? N.objeto(m.id) : N.objetos().find((q) => q.estado === "cae");
    const ver = !!n;
    sombra.visible = linea.visible = punto.visible = ver;
    const vivos = new Set();
    if (ver) {
      const o = OBJ.get(n.id), ap = N.apoyo(n.x, n.z), h = Math.max(0, n.y - ap.y);
      sombra.position.set(n.x, ap.y + 0.0009, n.z); sombra.scale.setScalar(o.radio * (1 + h * 1.2));
      matSombra.opacity = 0.34 - 0.18 * Math.min(1, h / 0.3);
      punto.position.set(n.x, ap.y + 0.0012, n.z);
      linea.position.set(n.x, ap.y, n.z); linea.scale.set(1, Math.max(1e-4, h), 1);
    }
    if (m) {
      const lista = (() => { try { return zonas() || []; } catch { return []; } })();
      for (const z of lista) {
        if (typeof z.acepta === "function" && z.acepta(n) === false) continue;
        const a = aroDe(z), est = m.zona === z.id ? "dentro" : m.alineada === z.id ? "alineada" : "tenue";
        vivos.add(z.id); a.estado = est;
        const late = est === "dentro" ? 1 + 0.07 * Math.sin(tAyudas * 9) : 1;
        a.aro.visible = true; a.aro.position.set(z.x, z.y, z.z); a.aro.scale.setScalar(z.radio * late);
        a.aro.material.color.setHex(COLOR[est][0]); a.aro.material.opacity = COLOR[est][1];
        a.halo.visible = est === "dentro"; a.halo.position.copy(a.aro.position); a.halo.scale.setScalar(z.radio * late);
      }
    }
    for (const [id, a] of AROS) if (!vivos.has(id)) { a.aro.visible = a.halo.visible = false; a.estado = null; }
  }

  // ---- los dos controles: la perilla de altura y «Soltar»
  if (typeof document !== "undefined" && !document.getElementById("maitl-css")) { const s = document.createElement("style"); s.id = "maitl-css"; s.textContent = CSS; document.head.appendChild(s); }
  const perilla = document.createElement("div"); perilla.className = "maitl-altura"; perilla.hidden = true;
  perilla.innerHTML = `<span>Altura</span><div class="maitl-riel" role="slider" tabindex="0" aria-orientation="vertical" aria-label="Altura de la mano"><div class="maitl-dedo"></div></div><span class="maitl-cm" aria-hidden="true"></span>`;
  const riel = perilla.querySelector(".maitl-riel"), dedo = perilla.querySelector(".maitl-dedo"), cm = perilla.querySelector(".maitl-cm");
  contenedor?.appendChild(perilla);
  const propio = !boton;
  if (propio) { boton = document.createElement("button"); boton.type = "button"; boton.className = "boton maitl-soltar"; boton.textContent = "Soltar"; contenedor?.appendChild(boton); }
  boton.hidden = true;
  const alSoltarBoton = () => { if (N.mano) { N.soltar(); cambio(); } };
  boton.addEventListener("click", alSoltarBoton);
  const ORILLA = 22;                                  // px: medio dedo de la perilla
  const hDe = (y) => { const r = riel.getBoundingClientRect(); return mesa.y + (1 - limitar((y - r.top - ORILLA) / Math.max(1, r.height - 2 * ORILLA), 0, 1)) * (limites.yMax - mesa.y); };
  const yDe = (h) => { const al = riel.clientHeight; return ORILLA + (1 - limitar((h - mesa.y) / (limites.yMax - mesa.y), 0, 1)) * Math.max(1, al - 2 * ORILLA); };
  let pidAltura = null;
  const altAbajo = (ev) => { if (!N.mano) return; pidAltura = ev.pointerId; try { riel.setPointerCapture(ev.pointerId); } catch { /* punteros sintéticos */ } ev.preventDefault(); N.altura(hDe(ev.clientY)); cambio(); };
  const altMover = (ev) => { if (ev.pointerId !== pidAltura || !N.mano) return; N.altura(hDe(ev.clientY)); cambio(); };
  const altArriba = (ev) => { if (ev.pointerId === pidAltura) pidAltura = null; };
  const altTecla = (ev) => {
    if (!N.mano) return;
    const d = { ArrowUp: 0.005, ArrowDown: -0.005, PageUp: 0.03, PageDown: -0.03 }[ev.key];
    if (d) N.altura(N.mano.meta + d); else if (ev.key === "Home") N.altura(mesa.y); else if (ev.key === "End") N.altura(limites.yMax); else return;
    ev.preventDefault(); cambio();
  };
  riel.addEventListener("pointerdown", altAbajo); riel.addEventListener("pointermove", altMover);
  riel.addEventListener("pointerup", altArriba); riel.addEventListener("pointercancel", altArriba); riel.addEventListener("keydown", altTecla);
  const marcas = new Map();
  function pintarControles() {
    const m = N.mano;
    if (perilla.hidden === !!m) { perilla.hidden = !m; boton.hidden = !m; }
    if (!m) return;
    const n = N.objeto(m.id);
    dedo.style.top = `${yDe(n.y).toFixed(1)}px`;
    const texto = `${((n.y - mesa.y) * 100).toFixed(0)} cm`;
    if (cm.textContent !== texto) { cm.textContent = texto; riel.setAttribute("aria-valuetext", `${texto} sobre la mesa`); riel.setAttribute("aria-valuenow", ((n.y - mesa.y) * 100).toFixed(0)); }
    riel.setAttribute("aria-valuemin", "0"); riel.setAttribute("aria-valuemax", ((limites.yMax - mesa.y) * 100).toFixed(0));
    // una raya por zona, a su altura: se prende cuando el objeto está encima o debajo de ella
    const vivas = new Set();
    for (const [id, a] of AROS) {
      if (!a.estado) continue;
      const z = (() => { try { return (zonas() || []).find((q) => q.id === id); } catch { return null; } })(); if (!z) continue;
      let el = marcas.get(id); if (!el) { el = document.createElement("div"); riel.insertBefore(el, dedo); marcas.set(id, el); }
      el.className = `maitl-marca${a.estado === "tenue" ? "" : ` ${a.estado}`}`; el.style.top = `${yDe(z.y).toFixed(1)}px`; vivas.add(id);
    }
    for (const [id, el] of marcas) if (!vivas.has(id)) { el.remove(); marcas.delete(id); }
  }

  // ---- los dedos. En la ventana y en fase de captura: antes que la página y que OrbitControls. Lo que la mano atiende
  // no le llega a nadie más; lo que no, pasa intacto.
  const P = new Map();                                // mis dedos: id → { x, y }
  let g = null, ultimo = null;                        // g: el gesto abierto · ultimo: el toque anterior sobre el objeto (doble toque)
  const corta = (ev) => { ev.stopImmediatePropagation(); if (ev.cancelable) ev.preventDefault(); };
  const medio = () => { const [a, b] = [...P.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) }; };
  function aCamara() {
    if (g?.tipo === "lleva") N.desapuntar();
    g = { tipo: "camara", m: P.size >= 2 ? medio() : null };
    controles?.dispatchEvent({ type: "start" });
  }
  function girar(dx, dy, escala) {
    const al = lienzo.clientHeight || 1;
    orbitar(camara, controles, -2 * Math.PI * dx / al, -2 * Math.PI * dy / al, escala);
    cambio();
  }
  function abajo(ev) {
    if (ev.target !== lienzo) return;
    if (g) {
      // otro dedo con un gesto mío abierto: los dos son de la cámara (y lo tomado sigue en la mano)
      if (P.size && !P.has(ev.pointerId) && ev.pointerType !== "mouse") {
        corta(ev); P.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
        if (g.tipo !== "camara" && g.tipo !== "nada") aCamara(); else if (g.tipo === "camara") g.m = P.size >= 2 ? medio() : null;
      }
      return;
    }
    if (!activo()) return;
    const x = ev.clientX, y = ev.clientY, t = ev.timeStamp || performance.now();
    if (N.mano) {
      if (ev.pointerType === "mouse" && ev.button === 2) { corta(ev); P.set(ev.pointerId, { x, y }); g = { tipo: "camara", m: null, mouse: true }; controles?.dispatchEvent({ type: "start" }); return; }
      if (ev.pointerType === "mouse" && ev.button !== 0) return;
      let suyo = false; try { suyo = !!pasa(ev); } catch { /* la página falló: el dedo es de la mano */ }
      if (suyo) return;
      corta(ev); P.set(ev.pointerId, { x, y });
      g = { tipo: "lleva", pid: ev.pointerId, x0: x, y0: y, t0: t, movio: false, sobre: objetoEn(x, y, N.mano.id) === N.mano.id };
      N.apuntar(rayo(x, y));
      return;
    }
    if (ev.pointerType === "mouse" && ev.button !== 0) return;
    const id = objetoEn(x, y); if (!id) return;
    corta(ev); P.set(ev.pointerId, { x, y });
    g = { tipo: "pend", pid: ev.pointerId, obj: id, x0: x, y0: y, t0: t, movio: false };
  }
  function mover(ev) {
    if (!g || !P.has(ev.pointerId)) return;
    corta(ev);
    const antes = P.get(ev.pointerId), x = ev.clientX, y = ev.clientY;
    if (g.tipo === "camara") {
      if (g.mouse) { P.set(ev.pointerId, { x, y }); girar(x - antes.x, y - antes.y, 1); return; }
      P.set(ev.pointerId, { x, y });
      if (P.size < 2) return;
      const m = medio();
      if (g.m) girar(m.x - g.m.x, m.y - g.m.y, g.m.d > 8 && m.d > 8 ? g.m.d / m.d : 1);
      g.m = m;
      return;
    }
    P.set(ev.pointerId, { x, y });
    if (ev.pointerId !== g.pid) return;
    const lejos = Math.hypot(x - g.x0, y - g.y0);
    if (g.tipo === "pend" && lejos >= umbral) {
      g.movio = g.anda = true;
      if (N.tomar(g.obj)) { g.tipo = "lleva"; g.sobre = true; N.apuntar(rayo(g.x0, g.y0)); } else g.tipo = "nada";
    }
    // con algo en la mano el dedo manda desde los `fino` px (para corregir de a poquito); se ancla ahí: sin brinco.
    // Un toque (para el doble toque) aguanta hasta `umbral` px de temblor.
    if (g.tipo === "lleva" && !g.anda && lejos >= fino) { g.anda = true; N.apuntar(rayo(x, y)); }
    if (g.tipo === "lleva" && lejos >= umbral) g.movio = true;
    if (g.tipo === "lleva" && g.anda) { N.mover(rayo(x, y)); cambio(); }
  }
  function arriba(ev) {
    if (!g || !P.has(ev.pointerId)) return;
    corta(ev); P.delete(ev.pointerId);
    const x = ev.clientX, y = ev.clientY, t = ev.timeStamp || performance.now();
    if (g.tipo === "camara" || g.tipo === "nada") {
      // al levantar un dedo de los dos, el que queda no mueve nada (así el objeto no brinca): el gesto acaba con el último
      if (g.tipo === "camara" && P.size < 2 && !g.mouse) g.m = null;
      if (!P.size) { if (g.tipo === "camara") controles?.dispatchEvent({ type: "end" }); g = null; }
      return;
    }
    if (ev.pointerId !== g.pid) return;
    const x0 = g; g = null; P.clear();
    const toque = !x0.movio && ev.type === "pointerup" && t - x0.t0 < 350;
    if (x0.tipo === "pend") { if (ev.type === "pointerup") { N.tomar(x0.obj); cambio(); } return; }
    N.desapuntar();
    if (!toque || !x0.sobre) { ultimo = null; return; }
    // doble toque sobre lo que se tiene en la mano: soltar
    if (ultimo && t - ultimo.t < 420 && Math.hypot(x - ultimo.x, y - ultimo.y) < 40) { ultimo = null; N.soltar(); cambio(); }
    else ultimo = { t, x, y };
  }
  const menu = (ev) => { if (N.mano && ev.target === lienzo) ev.preventDefault(); };
  const EVS = [["pointerdown", abajo], ["pointermove", mover], ["pointerup", arriba], ["pointercancel", arriba]];
  for (const [t, f] of EVS) addEventListener(t, f, true);
  lienzo.addEventListener("contextmenu", menu);

  // ---- cada cuadro: el núcleo avanza y los nodos lo siguen
  function colocarNodo(o) {
    const n = N.objeto(o.id);
    w.set(n.x, n.y, n.z).add(o.desfase);
    if (o.nodo.parent) { o.nodo.parent.updateWorldMatrix(true, false); o.nodo.parent.worldToLocal(w); }
    o.nodo.position.copy(w);
    const enMano = N.mano?.id === o.id, dt = N.t - temblor.t;
    const tiembla = enMano && (N.mano.aviso || N.mano.negado || dt < 0.5);
    // tiembla en ráfagas mientras siga rota la condición: medio segundo sí, uno no
    const fase = tiembla ? (N.mano.aviso ? dt % 1.5 : dt) : 9;
    o.nodo.rotation.z = o.giro0 + (fase < 0.5 ? Math.sin(fase * 70) * 0.07 * temblor.fuerza * (1 - fase / 0.5) : 0);
  }
  function cuadro(dt) {
    const movio = N.paso(dt);
    for (const o of OBJ.values()) if (N.objeto(o.id).estado !== "quieto" || o.sucio) { colocarNodo(o); o.sucio = N.objeto(o.id).estado !== "quieto"; }
    pintarAyudas(dt); pintarControles();
    return movio || !!N.mano;
  }
  const M = {
    nucleo: N, cuadro, objetoEn, pantallaDe, rayo,
    // el punto del plano de trabajo (a la altura de la mano) que queda bajo ese punto de la ventana: [x, z] o null
    enPlano(x, y) { const q = rayo(x, y), h = N.mano ? N.mano.meta : mesa.y, t = (h - q.o[1]) / q.d[1]; return q.d[1] < -0.02 && t > 0 ? [q.o[0] + q.d[0] * t, q.o[2] + q.d[2] * t] : null; },
    sostiene: () => N.mano?.id ?? null,
    // para kit/camara.js: este dedo es de la mano (hay algo en ella o cayó sobre uno de sus objetos)
    atiende: (ev) => !!g || (activo() && (!!N.mano || !!objetoEn(ev.clientX, ev.clientY))),
    ocupada: () => !!N.mano || !!g,
    gesto: () => g?.tipo ?? null,
    tomar: (id) => { const r = N.tomar(id); cambio(); return r; },
    llevar: (x, z) => { const r = N.llevar(x, z); cambio(); return r; },
    altura: (h) => { const r = N.altura(h); cambio(); return r; },
    soltar: () => { const r = N.soltar(); cambio(); return r; },
    // la página movió el nodo por su cuenta (una animación, un reinicio): la mano lo vuelve a medir donde quedó
    sincronizar(id) {
      const o = OBJ.get(id); if (!o || N.mano?.id === id) return false;
      o.nodo.rotation.z = o.giro0; Object.assign(o, medir(o));
      const ap = N.apoyo(o.x, o.z);
      N.colocar(id, { x: limitar(o.x, limites.x[0], limites.x[1]), y: Math.max(o.y, mesa.y), z: limitar(o.z, limites.z[0], limites.z[1]), sobre: Math.abs(o.y - ap.y) < 0.003 ? (ap.sup ? ap.sup.id : "mesa") : null });
      cambio(); return true;
    },
    pantalla: (id) => (OBJ.has(id) ? pantallaDe(centro(id)) : null),
    estado: () => ({ ...N.estado(), gesto: g?.tipo ?? null, perilla: !perilla.hidden, boton: !boton.hidden,
      aros: Object.fromEntries([...AROS].filter(([, a]) => a.estado).map(([id, a]) => [id, a.estado])), sombra: sombra.visible ? sombra.position.toArray() : null }),
    elementos: { perilla, riel, boton },
    quitar() {
      for (const [t, f] of EVS) removeEventListener(t, f, true);
      lienzo.removeEventListener("contextmenu", menu); boton.removeEventListener("click", alSoltarBoton);
      perilla.remove(); if (propio) boton.remove(); ayudas.removeFromParent();
    },
  };
  camaraKit?.conMano?.(M);
  return M;
}
