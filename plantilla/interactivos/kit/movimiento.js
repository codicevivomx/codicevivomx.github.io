// Kit · movimientos que no se agarran sino que resultan (el fiel de la balanza, el resorte del dinamómetro, la columna
// del termómetro) y objetos sueltos que se arrastran hasta una zona (la muestra al platillo, el matraz bajo el embudo).
//
//   const fiel = crearResorte({ frecuencia: 0.8, amortiguamiento: 0.18, min: -1, max: 1, alTope: (f) => sonar.tope(f) })
//   fiel.objetivo = desequilibrio; fiel.paso(dt); nodo.rotation.z = fiel.x * 0.1; fiel.quieto() → ya se detuvo
//   const A = crearArrastre({ camara, lienzo, objetos: [{ id: "muestra", nodo }], zonas: [{ id: "platillo", punto, radio }],
//     alSoltar: (obj, zona) => …, activo: () => E.modo === "normal" })     · A.arrastrando() para frenar la cámara
import * as THREE from "three";

// oscilador amortiguado hacia `objetivo` (x'' = −ω²(x − objetivo) − 2ζω x'), con topes que frenan y avisan
export function crearResorte({ frecuencia = 1, amortiguamiento = 0.2, x = 0, min = -Infinity, max = Infinity, alTope } = {}) {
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
