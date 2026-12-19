// Kit · «Conocer»: resaltado de una parte + etiqueta con su nombre al lado (docs/estandar-instrumentos.md §1 y §11).
// La parte tocada conserva su color con el contorno de realce (respeta la profundidad: nada se traspasa); el resto se
// atenúa (uAtenuar, lo pone el instrumento). La etiqueta va al lado de la pieza, nunca encima, unida con una línea fina.
// Nació en el microscopio.
//
// HTML que espera: la etiqueta (`etiqueta`) y su línea (`etiqueta-linea`: <svg> con <line> y <circle>), dentro del
// contenedor de la escena; la ficha en 3 líneas: `ficha`, `ficha-titulo`, `ficha-sirve`, `ficha-uso`, `ficha-error`.
import * as THREE from "three";
import { contorno, materialRealce, uSolVista } from "./npr.js";
import "./paneles.js";                             // un panel a la vez en el cel (se instala solo)
import "./rotulos-auto.js";                        // los rótulos de las piezas no se enciman (se instala solo)

const $ = (id) => document.getElementById(id);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));

// la ficha en 3 líneas: [nombre, para qué sirve, cómo se usa, error común]
export function llenarFicha(f) {
  $("ficha-titulo").textContent = f[0];
  $("ficha-sirve").textContent = f[1];
  $("ficha-uso").textContent = f[2];
  $("ficha-error").textContent = f[3];
  $("ficha").hidden = false;
}

// partes: { nombre: nodo raíz } · parteDe(malla) → nombre · parteEn(evento) → nombre de la parte visible bajo el punto
// camara, lienzo (canvas), escena (el contenedor de la etiqueta) · zonaLibre() → { r, arriba, abajo } en px del lienzo
// titulo(nombre) → texto de la etiqueta · activo() → si se dibuja (p. ej. solo en la vista normal) · cambio(): repintar
export function crearResaltado({ partes, parteDe, parteEn, camara, lienzo, escena, zonaLibre, titulo, activo = () => true, cambio = () => {}, grosor = 0.0015 }) {
  const matSel = materialRealce();
  const matSelVidrio = new THREE.LineBasicMaterial({ color: matSel.uniforms.uColor.value });
  let sel = null;
  const LADO = { nombre: null, t: 0, i: 0, f: 0.4 };

  function seleccionar(nombre) {
    if (sel?.nombre === nombre) return;
    quitar();
    const raiz = partes[nombre];
    if (!raiz) return;
    const base = [];
    raiz.traverse((o) => { if (o.isMesh && o.material.userData?.tipo && parteDe(o) === nombre) base.push(o); });   // sin las piezas hijas
    const extras = [], propios = new Map();
    for (const o of base) {
      if (o.material.userData.tipo === "vidrio") {      // vidrio: el casco se vería como fantasma a través; solo sus aristas
        const l = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 30), matSelVidrio);
        l.renderOrder = 3; o.add(l); extras.push(l);
      } else { const c = contorno(o, grosor, matSel); c.renderOrder = 3; extras.push(c); }
      if (o.material.isShaderMaterial) {               // copia del material sin atenuar (los materiales se comparten entre piezas)
        if (!propios.has(o.material)) {
          const m = o.material.clone();
          m.uniforms.uSol = uSolVista;
          m.uniforms.uAtenuar = { value: 0 };
          propios.set(o.material, m);
        }
        o.userData.materialOriginal = o.material;
        o.material = propios.get(o.material);
      }
    }
    const juntas = [];                                  // npr.js juntar(): la junta de esta parte tampoco se atenúa
    raiz.traverse((o) => { if (o.userData?.cvJunta && o.material.uniforms?.uElegida && parteDe(o) === nombre) { o.material.uniforms.uElegida.value = 1; juntas.push(o); } });
    sel = { nombre, base, extras, juntas };
    $("etiqueta").textContent = titulo(nombre);
    cambio();
  }
  function quitar() {
    if (!sel) return;
    for (const o of sel.extras) { o.parent?.remove(o); if (o.isLineSegments) o.geometry.dispose(); }
    for (const o of sel.juntas) o.material.uniforms.uElegida.value = 0;
    for (const o of sel.base) if (o.userData.materialOriginal) { o.material.dispose(); o.material = o.userData.materialOriginal; delete o.userData.materialOriginal; }
    sel = null;
    $("etiqueta").hidden = true;
    $("etiqueta-linea").toggleAttribute("hidden", true);   // es <svg>: .hidden no existe en SVGElement
  }
  function rectPantalla(caja, r) {          // proyección de las 8 esquinas de la caja (px del lienzo)
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i < 8; i++) {
      const v = new THREE.Vector3(i & 1 ? caja.max.x : caja.min.x, i & 2 ? caja.max.y : caja.min.y, i & 4 ? caja.max.z : caja.min.z).project(camara);
      const x = (v.x + 1) / 2 * r.width, y = (1 - v.y) / 2 * r.height;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    return { x0, y0, x1, y1 };
  }
  function caja() {
    const c = new THREE.Box3();
    for (const o of sel.base) c.expandByObject(o);
    return c;
  }
  function colocar() {
    const et = $("etiqueta"), ln = $("etiqueta-linea");
    if (!sel || !activo()) { et.hidden = true; ln.toggleAttribute("hidden", true); return; }
    const cj = caja(), c = cj.getCenter(new THREE.Vector3()).project(camara);
    const { r, arriba, abajo } = zonaLibre(), e = escena.getBoundingClientRect();
    const px = (c.x + 1) / 2 * r.width, py = (1 - c.y) / 2 * r.height;
    if (c.z > 1 || px < 0 || px > r.width || py < 0 || py > r.height) { et.hidden = true; ln.toggleAttribute("hidden", true); return; }
    et.hidden = false; ln.toggleAttribute("hidden", false);
    const w = et.offsetWidth, h = et.offsetHeight, m = 8, sep = 26;
    const pr = rectPantalla(cj, r);                                         // rectángulo de la pieza en pantalla
    // lugares candidatos fuera de la pieza. Gana el que cabe y no cae encima de otra pieza (rayo desde la cámara):
    // primero derecha o izquierda; si no, arriba o abajo, donde haya más aire. Se decide cada 250 ms (sin brincos).
    // El punto de la línea va dentro de la pieza, corrido hacia la etiqueta (en piezas grandes el centro puede quedar tapado).
    const hacia = (a, b) => a + LADO.f * (b - a);
    const opciones = [
      { lx: pr.x1 + sep + w / 2, ly: py, aire: r.width - m - (pr.x1 + sep + w), dx: hacia(px, pr.x1), dy: py },
      { lx: pr.x0 - sep - w / 2, ly: py, aire: pr.x0 - sep - w - m, dx: hacia(px, pr.x0), dy: py },
      { lx: px, ly: pr.y0 - sep - h / 2, aire: pr.y0 - sep - h - arriba, dx: px, dy: hacia(py, pr.y0) },
      { lx: px, ly: pr.y1 + sep + h / 2, aire: abajo - (pr.y1 + sep + h), dx: px, dy: hacia(py, pr.y1) },
    ];
    const pos = (q) => [limitar(q.lx, w / 2 + m, r.width - w / 2 - m), limitar(q.ly, arriba + h / 2, Math.max(arriba + h / 2, abajo - h / 2))];
    const ahora = performance.now();
    if (LADO.nombre !== sel.nombre || ahora - LADO.t > 250) {
      const libre = (q) => { const [x, y] = pos(q); return [-0.4, 0, 0.4].every((k) => !parteEn({ clientX: r.left + x + k * w, clientY: r.top + y })); };
      const mas = (a, b) => (b.aire > a.aire ? b : a);
      const cabe = opciones.map((q, i) => ({ q, i })).filter((c) => c.q.aire >= 0);
      const buenos = cabe.filter((c) => libre(c.q));
      const elegir = (lista) => lista.find((c) => c.i < 2) || (lista.length ? lista.reduce((a, b) => (mas(a.q, b.q) === b.q ? b : a)) : null);
      const g = elegir(buenos) || elegir(cabe);
      LADO.i = g ? g.i : opciones.indexOf(mas(mas(opciones[0], opciones[1]), mas(opciones[2], opciones[3])));
      // el punto de la línea: el primero (del centro hacia la orilla del lado de la etiqueta) que cae sobre la pieza misma
      const ob = opciones[LADO.i], bx = LADO.i === 0 ? pr.x1 : LADO.i === 1 ? pr.x0 : px, by = LADO.i < 2 ? py : LADO.i === 2 ? pr.y0 : pr.y1;
      LADO.f = [0.4, 0.6, 0.2, 0, 0.8].find((f) => parteEn({ clientX: r.left + px + f * (bx - px), clientY: r.top + py + f * (by - py) }) === sel.nombre) ?? 0.4;
      LADO.nombre = sel.nombre; LADO.t = ahora;
      opciones[LADO.i] = { ...ob, dx: px + LADO.f * (bx - px), dy: py + LADO.f * (by - py) };
    }
    const o = opciones[LADO.i];
    const [lx, ly] = pos(o);
    et.dataset.lado = String(opciones.indexOf(o));
    const ox = r.left - e.left, oy = r.top - e.top;
    et.style.left = `${ox + lx}px`; et.style.top = `${oy + ly}px`;
    const l = ln.querySelector("line"), p = ln.querySelector("circle");
    l.setAttribute("x1", String(lx)); l.setAttribute("y1", String(ly)); l.setAttribute("x2", String(o.dx)); l.setAttribute("y2", String(o.dy));
    p.setAttribute("cx", o.dx); p.setAttribute("cy", o.dy);
  }
  return { seleccionar, quitar, colocar, caja, rectPantalla, material: matSel, actual: () => sel };
}
