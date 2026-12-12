// «Ver todo» de verdad para las piezas del carril C (11 dic, Gato en su cel: quedaba muy lejos en unas piezas y cortado
// en otras). Busca la distancia más corta desde la que TODO lo de la mesa cabe en la franja libre del lienzo: sin la
// barra, las vistas, la tarjeta de Guíame ni los botones. No toca el kit: usa la franja que ya calcula la cámara del kit
// (marco: setViewOffset) y, si no hay marco, la zona libre que le da la pieza. Cuando el kit traiga su propio «Ver todo»
// (lo está haciendo A), esto se quita.
//   const ENC = crearEncuadre({ camara, mallas: () => tocables, zonaLibre });
//   const pose = ENC.pose({ dir: [0.2, 0.6, 1] });            // { p, t } o null si todavía no hay nada que medir
//   ENC.pose({ dir, parte: [[x0, y0, z0], [x1, y1, z1]] });   // solo esa caja (su alto crece si algo sobresale)
import * as THREE from "three";

export function crearEncuadre({ camara, mallas, zonaLibre, margen = 10 }) {
  const caja = new THREE.Box3(), esq = [];
  const visible = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  function cabe(pose) {
    const p0 = camara.position.clone(), q0 = camara.quaternion.clone();
    camara.position.copy(pose.p); camara.lookAt(pose.t); camara.updateMatrixWorld();
    const z = zonaLibre(), W = z.r.width, H = z.r.height, v = camara.view?.enabled ? camara.view : null;
    const x0 = margen, x1 = W - margen;
    const y0 = (v ? -v.offsetY : z.arriba) + 8, y1 = (v ? -v.offsetY + v.fullHeight : Math.min(z.abajo, H) - 70) - 22;
    let ok = true;
    for (const e of esq) { const q = e.clone().project(camara), x = (q.x + 1) / 2 * W, y = (1 - q.y) / 2 * H; if (q.z > 1 || x < x0 || x > x1 || y < y0 || y > y1) { ok = false; break; } }
    camara.position.copy(p0); camara.quaternion.copy(q0); camara.updateMatrixWorld();
    return ok;
  }
  function pose({ dir, parte = null, holgura = 1.02, min = 0.2, max = 2.4 }) {
    const lista = mallas();
    if (!lista.length) return null;
    caja.makeEmpty();
    for (const m of lista) if (visible(m)) { m.updateWorldMatrix(true, false); caja.expandByObject(m); }
    if (caja.isEmpty()) return null;
    if (parte) { caja.min.set(...parte[0]); caja.max.set(parte[1][0], Math.max(parte[1][1], caja.max.y), parte[1][2]); }
    esq.length = 0;
    for (const x of [caja.min.x, caja.max.x]) for (const y of [caja.min.y, caja.max.y]) for (const z of [caja.min.z, caja.max.z]) esq.push(new THREE.Vector3(x, y, z));
    const t = caja.getCenter(new THREE.Vector3()), d = new THREE.Vector3(...dir).normalize();
    const en = (m) => ({ p: t.clone().addScaledVector(d, m), t });
    let a = min, b = max;
    if (!cabe(en(b))) return null;
    for (let k = 0; k < 14; k++) { const m = (a + b) / 2; if (cabe(en(m))) b = m; else a = m; }
    return en(b * holgura);
  }
  // ¿hay que volver a ajustar? (cambió la franja libre: se abrió Guíame, giró el cel, salió la pista)
  function cambio(p, objetivo) {
    const d = camara.position.distanceTo(objetivo);
    return !!p && (Math.abs(p.p.distanceTo(p.t) - d) / d > 0.04 || p.t.distanceTo(objetivo) > 0.02);
  }
  return { pose, cabe, cambio, caja: () => [caja.min.toArray(), caja.max.toArray()] };
}
