// Kit · movimientos que no se agarran sino que resultan (el fiel de la balanza, el resorte del dinamómetro, la columna
// del termómetro) y objetos sueltos que se arrastran hasta una zona (la muestra al platillo, el matraz bajo el embudo).
//
//   const fiel = crearResorte({ frecuencia: 0.8, amortiguamiento: 0.18, min: -1, max: 1, alTope: (f) => sonar.tope(f) })
//   fiel.objetivo = desequilibrio; fiel.paso(dt); nodo.rotation.z = fiel.x * 0.1; fiel.quieto() → ya se detuvo
//   const A = crearArrastre({ camara, lienzo, objetos: [{ id: "muestra", nodo }], zonas: [{ id: "platillo", punto, radio }],
//     alSoltar: (obj, zona) => …, activo: () => E.modo === "normal" })     · A.arrastrando() para frenar la cámara
//   crearArrastreA (abajo): arrastrar hasta un destino, con «soltar sobre» medido en pantalla
import * as THREE from "three";

// oscilador amortiguado hacia `objetivo` (x'' = −ω²(x − objetivo) − 2ζω x'), con topes que frenan y avisan
export function crearResorte({ frecuencia = 1, amortiguamiento = 0.2, x = 0, min = -Infinity, max = Infinity, alTope } = /** @type {Record<string, any>} */ ({})) {
  let pegado = false;                             // recargado contra un tope: no vuelve a avisar hasta que se despegue
  const R = {
    x, v: 0, objetivo: x,
    paso(dt) {
      const w = 2 * Math.PI * frecuencia, n = Math.max(1, Math.ceil(dt / 0.008)), h = dt / n;   // pasos chicos: estable
      for (let i = 0; i < n; i++) {
        R.v += (-w * w * (R.x - R.objetivo) - 2 * amortiguamiento * w * R.v) * h;
        R.x += R.v * h;
        if (R.x < min || R.x > max) {
          const golpe = Math.abs(R.v) / (w * (max - min || 1));
          R.x = Math.min(max, Math.max(min, R.x)); R.v = -R.v * 0.15;              // rebote corto contra el tope
          if (!pegado && golpe > 0.02) alTope?.(Math.min(1, golpe));
          pegado = true;
        } else if (R.x > min + 1e-4 * (max - min) && R.x < max - 1e-4 * (max - min)) pegado = false;
      }
      return R.x;
    },
    // quieto: ya casi no se mueve y está donde debe (tol en unidades de x)
    quieto: (tol = 0.01) => Math.abs(R.v) < tol * 2 * Math.PI * frecuencia && Math.abs(R.x - Math.min(max, Math.max(min, R.objetivo))) < tol,
    poner(v) { R.x = v; R.v = 0; R.objetivo = v; },
  };
  return R;
}

// arrastre sobre un plano horizontal (la mesa, a la altura del objeto al tomarlo). Al soltar cerca de una zona, el objeto
// se asienta en ella; si no, se queda donde cayó (o regresa, con `volver: true`). Las zonas pueden cambiar (función).
export function crearArrastre({ camara, lienzo, objetos, zonas, alTomar, alMover, alSoltar, activo = () => true, levantar = 0.01, volver = false }) {
  const ray = new THREE.Raycaster(), p = new THREE.Vector2(), plano = new THREE.Plane(), punto = new THREE.Vector3();
  let tomado = null, inicio = null, desfase = new THREE.Vector3();
  const lista = () => (typeof zonas === "function" ? zonas() : zonas);
  const rayo = (e) => {
    const r = lienzo.getBoundingClientRect();
    p.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(p, camara);
  };
  function cercana(pos) {
    let mejor = null, d0 = Infinity;
    for (const z of lista()) { const d = Math.hypot(pos.x - z.punto.x, pos.z - z.punto.z); if (d < z.radio && d < d0) { d0 = d; mejor = z; } }
    return mejor;
  }
  function abajo(e) {
    if (!activo()) return;
    rayo(e);
    const hits = ray.intersectObjects(objetos.map((o) => o.nodo), true);
    if (!hits.length) return;
    const o = objetos.find((x) => { let n = hits[0].object; while (n) { if (n === x.nodo) return true; n = n.parent; } return false; });
    if (!o) return;
    tomado = o; inicio = o.nodo.position.clone();
    const w = o.nodo.getWorldPosition(new THREE.Vector3());
    plano.set(new THREE.Vector3(0, 1, 0), -(w.y + levantar));
    ray.ray.intersectPlane(plano, punto);
    desfase.copy(w).sub(punto).setY(0);
    o.nodo.position.y += levantar;
    lienzo.setPointerCapture?.(e.pointerId);
    e.stopPropagation(); e.preventDefault?.();
    alTomar?.(o);
  }
  function mover(e) {
    if (!tomado) return;
    rayo(e);
    if (!ray.ray.intersectPlane(plano, punto)) return;
    const w = punto.clone().add(desfase), padre = tomado.nodo.parent;
    const local = padre ? padre.worldToLocal(w.clone()) : w;
    tomado.nodo.position.x = local.x; tomado.nodo.position.z = local.z;
    alMover?.(tomado, cercana(w));
    e.stopPropagation();
  }
  function arriba(e) {
    if (!tomado) return;
    const o = tomado; tomado = null;
    const w = o.nodo.getWorldPosition(new THREE.Vector3()), z = cercana(w);
    if (z) {
      const local = o.nodo.parent ? o.nodo.parent.worldToLocal(z.punto.clone()) : z.punto.clone();
      o.nodo.position.copy(local);
    } else if (volver) o.nodo.position.copy(inicio);
    else o.nodo.position.y -= levantar;
    alSoltar?.(o, z || null);
    e?.stopPropagation?.();
  }
  lienzo.addEventListener("pointerdown", abajo, { capture: true });
  lienzo.addEventListener("pointermove", mover, { capture: true });
  lienzo.addEventListener("pointerup", arriba, { capture: true });
  lienzo.addEventListener("pointercancel", arriba, { capture: true });
  return {
    arrastrando: () => !!tomado,
    // para controles alternativos (teclado, botones): poner un objeto en una zona sin arrastrar
    poner(idObjeto, idZona) {
      const o = objetos.find((x) => x.id === idObjeto), z = lista().find((x) => x.id === idZona);
      if (!o || !z) return false;
      o.nodo.position.copy(o.nodo.parent ? o.nodo.parent.worldToLocal(z.punto.clone()) : z.punto.clone());
      alSoltar?.(o, z);
      return true;
    },
    quitar() { for (const [t, f] of [["pointerdown", abajo], ["pointermove", mover], ["pointerup", arriba], ["pointercancel", arriba]]) lienzo.removeEventListener(t, f, { capture: true }); },
  };
}

// arrastre de un objeto hasta un DESTINO (el cilindro al gancho, la tira al frasco, el sólido a la boca de la probeta).
// A diferencia de crearArrastre, el objeto se mueve en un plano de frente al alumno (sube y baja) y «soltar sobre» se
// decide EN PANTALLA: cuenta si el dedo, o el punto de agarre del objeto, queda a menos de `radioPx` del destino (o de su
// radio en metros visto desde la cámara, lo que sea mayor). Un toque sin arrastrar llama a alTocar.
//   objetos: [{ id, nodo, agarre?: () => Vector3 (mundo; por defecto el centro de arriba de su caja) }] (o función)
//   destinos: () => [{ id, punto: Vector3 (mundo), radio?: m, acepta?: (obj) => bool, asentar?: false }]
//   alSoltar(obj, destino | null, { de }) → false o un texto = no se pudo: el objeto regresa a donde estaba
//   const A = crearArrastreA({ camara, lienzo, objetos, destinos, alSoltar, alTocar, alTomar, alMover, activo })
//   A.arrastrando() · A.poner("aluminio", "gancho") (controles alternativos) · A.destinoEn(x, y) · A.quitar()
export function crearArrastreA({ camara, lienzo, objetos, destinos, alTomar, alMover, alSoltar, alTocar, activo = () => true,
  radioPx = 46, umbral = 8, piso = 0, plano: tipoPlano = "frente", volver = false }) {
  const ray = new THREE.Raycaster(), p = new THREE.Vector2(), plano = new THREE.Plane(), punto = new THREE.Vector3(), v = new THREE.Vector3(), caja = new THREE.Box3();
  const objs = () => (typeof objetos === "function" ? objetos() : objetos), dests = () => (typeof destinos === "function" ? destinos() : destinos) || [];
  let g = null;                                       // el gesto: { o, pid, x0, y0, movio, inicio, desfase, sobre }
  const rayo = (x, y) => { const r = lienzo.getBoundingClientRect(); p.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1); ray.setFromCamera(p, camara); };
  // un punto del mundo en pixeles de la ventana (null si queda detrás de la cámara)
  function pantalla(w) {
    const r = lienzo.getBoundingClientRect(); v.copy(w).project(camara);
    return v.z > 1 ? null : { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height };
  }
  function pxPorMetro(w) {
    const a = pantalla(w), der = new THREE.Vector3(1, 0, 0).applyQuaternion(camara.quaternion), b = pantalla(der.multiplyScalar(0.01).add(w));
    return a && b ? Math.hypot(b.x - a.x, b.y - a.y) * 100 : 0;
  }
  function agarre(o) {
    if (o.agarre) return o.agarre();
    caja.setFromObject(o.nodo);
    return caja.getCenter(new THREE.Vector3()).setY(caja.max.y);
  }
  // el destino que queda bajo el dedo (x, y de la ventana) o bajo el agarre del objeto; el más cercano que lo acepte
  function destinoEn(x, y, o = null) {
    const ag = o ? pantalla(agarre(o)) : null;
    let mejor = null, d0 = Infinity;
    for (const d of dests()) {
      if (o && d.acepta && !d.acepta(o)) continue;
      const q = pantalla(d.punto); if (!q) continue;
      const r = Math.max(radioPx, pxPorMetro(d.punto) * (d.radio ?? 0.03));
      const dist = Math.min(Math.hypot(x - q.x, y - q.y), ag ? Math.hypot(ag.x - q.x, ag.y - q.y) : Infinity);
      if (dist < r && dist < d0) { d0 = dist; mejor = d; }
    }
    return mejor;
  }
  const aLocal = (o, w) => (o.nodo.parent ? o.nodo.parent.worldToLocal(w.clone()) : w.clone());
  function asentar(o, d) {
    o.nodo.updateMatrixWorld(true);
    const w = o.nodo.getWorldPosition(new THREE.Vector3()).add(d.punto).sub(agarre(o));
    o.nodo.position.copy(aLocal(o, w)); o.nodo.updateMatrixWorld(true);
  }
  function terminar(o, d, inicio) {
    const r = alSoltar?.(o, d || null, { de: inicio });
    if (r === false || typeof r === "string") { o.nodo.position.copy(inicio); o.nodo.updateMatrixWorld(true); return r; }
    if (d && d.asentar !== false) asentar(o, d);
    else if (!d && volver) { o.nodo.position.copy(inicio); o.nodo.updateMatrixWorld(true); }
    return r;
  }
  function abajo(e) {
    if (g || !activo()) return;
    rayo(e.clientX, e.clientY);
    const lista = objs(), hits = ray.intersectObjects(lista.map((o) => o.nodo), true);
    const hit = hits.find((h) => { for (let n = h.object; n; n = n.parent) if (!n.visible) return false; return true; });
    if (!hit) return;
    const o = lista.find((x) => { for (let n = hit.object; n; n = n.parent) if (n === x.nodo) return true; return false; });
    if (!o) return;
    g = { o, pid: e.pointerId, x0: e.clientX, y0: e.clientY, movio: false, inicio: o.nodo.position.clone(), desfase: new THREE.Vector3(), sobre: null };
    try { lienzo.setPointerCapture(e.pointerId); } catch { /* punteros sintéticos */ }
    e.stopPropagation();
  }
  function mover(e) {
    if (!g || e.pointerId !== g.pid) return;
    e.stopPropagation();
    if (!g.movio) {
      if (Math.hypot(e.clientX - g.x0, e.clientY - g.y0) < umbral) return;
      g.movio = true;
      const w = g.o.nodo.getWorldPosition(new THREE.Vector3());
      if (tipoPlano === "mesa") plano.set(new THREE.Vector3(0, 1, 0), -w.y);
      else { camara.getWorldDirection(v).setY(0); if (v.lengthSq() < 1e-6) v.set(0, 0, -1); plano.setFromNormalAndCoplanarPoint(v.normalize().clone(), w); }
      rayo(g.x0, g.y0);
      if (ray.ray.intersectPlane(plano, punto)) g.desfase.copy(w).sub(punto);
      alTomar?.(g.o);
    }
    rayo(e.clientX, e.clientY);
    if (!ray.ray.intersectPlane(plano, punto)) return;
    const w = punto.clone().add(g.desfase); w.y = Math.max(piso, w.y);
    g.o.nodo.position.copy(aLocal(g.o, w)); g.o.nodo.updateMatrixWorld(true);
    g.sobre = destinoEn(e.clientX, e.clientY, g.o);
    alMover?.(g.o, g.sobre);
  }
  function arriba(e) {
    if (!g || e.pointerId !== g.pid) return;
    const x = g; g = null;
    e.stopPropagation();
    if (!x.movio) { alTocar?.(x.o, e); return; }
    terminar(x.o, e.type === "pointercancel" ? null : destinoEn(e.clientX, e.clientY, x.o), x.inicio);
  }
  const EVS = [["pointerdown", abajo], ["pointermove", mover], ["pointerup", arriba], ["pointercancel", arriba]];
  for (const [t, f] of EVS) lienzo.addEventListener(t, f, { capture: true });
  return {
    arrastrando: () => !!g?.movio, tomado: () => g?.o.id || null, sobre: () => g?.sobre?.id || null,
    destinoEn: (x, y, idObjeto = null) => destinoEn(x, y, idObjeto ? objs().find((o) => o.id === idObjeto) : null), pantalla,
    // para controles alternativos (teclado, botones) y para las pruebas: llevar un objeto a un destino sin arrastrar
    poner(idObjeto, idDestino) {
      const o = objs().find((x) => x.id === idObjeto), d = idDestino == null ? null : dests().find((x) => x.id === idDestino);
      if (!o || (idDestino != null && !d) || (d?.acepta && !d.acepta(o))) return false;
      return terminar(o, d, o.nodo.position.clone());
    },
    quitar() { for (const [t, f] of EVS) lienzo.removeEventListener(t, f, { capture: true }); },
  };
}
