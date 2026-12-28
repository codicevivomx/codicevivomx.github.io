// Mover la vista en 3D, con las mismas reglas que kit/camara.js: un dedo en lo libre gira; dos dedos o la rueda acercan hacia donde apuntas; en PC, clic derecho o
// Shift recorre; doble toque en un objeto lo encuadra y en lo libre regresa a la vista del paso. Lo que se agarra nunca mueve la cámara.
// No es zoom: el ángulo de visión no cambia, la cabeza se acerca. El horizonte va siempre derecho y la cámara no entra en la balanza ni baja de la mesa.
import * as THREE from "three";
const G = Math.PI / 180, MIN = .17, SOLIDOS = [[[-.235, 0, -.09], [.275, .175, .09]], [[-.245, 0, -.215], [-.147, .27, -.115]]].map(([a, b]) => new THREE.Box3(new THREE.Vector3(...a), new THREE.Vector3(...b)).expandByScalar(.022)), MESA = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), CAJA = new THREE.Box3(new THREE.Vector3(-.27, 0, -.2), new THREE.Vector3(.29, .24, .24));

/** pose: { pos, mira } que se cambian aquí mismo · cambio(): repintar · quieto(): menos movimiento */
export function crearVista({ cam, pose, cambio, quieto, lejos }) {
  const e = new THREE.Spherical(), v = new THREE.Vector3(), rayo = new THREE.Raycaster(), P = new THREE.Vector3(), c = new THREE.Vector3(); let va = 0, vp = 0;
  const dentro = (p) => SOLIDOS.some((s) => s.containsPoint(p));
  /** la cámara es una bolita: si un gesto la mete en algo, sale por donde venía */
  function saca() { if (pose.pos.y < .018) pose.pos.y = .018; v.copy(pose.pos).sub(pose.mira).normalize(); for (let i = 0; i < 80 && dentro(pose.pos); i++) pose.pos.addScaledVector(v, .006); }
  function gira(da, dp) { e.setFromVector3(v.copy(pose.pos).sub(pose.mira)); e.theta += da; e.phi = Math.max(9 * G, Math.min(87 * G, e.phi + dp)); pose.pos.copy(pose.mira).add(v.setFromSpherical(e)); saca(); cambio(); }
  const bajo = (x, y) => { rayo.setFromCamera(c.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, 0), cam); let d = 1e9; for (const s of [...SOLIDOS.map((b) => rayo.ray.intersectBox(b, v)?.clone()), rayo.ray.intersectPlane(MESA, v)?.clone()]) if (s) { const k = s.distanceTo(rayo.ray.origin); if (k < d) { d = k; P.copy(s); } } if (d > 4) rayo.ray.at(pose.pos.distanceTo(pose.mira), P); return P; };
  return {
    /** lo que recorrió el dedo, en px */
    arrastra(dx, dy, dt) { const k = Math.PI / Math.min(innerWidth, innerHeight) * .95; gira(-dx * k, -dy * k); const s = Math.min(1, 16 / Math.max(1, dt)); va = va * .4 - dx * k * s * .6; vp = vp * .4 - dy * k * s * .6; },
    alto() { va = vp = 0; }, suelta() { if (quieto()) va = vp = 0; },
    /** k < 1 acerca. Lo que está bajo el dedo se queda bajo el dedo */
    acerca(k, x, y) { const d = pose.pos.distanceTo(pose.mira); k = Math.max(MIN / d, Math.min(lejos() / d, k)); if (Math.abs(k - 1) < 1e-4) return; bajo(x, y); pose.pos.sub(P).multiplyScalar(k).add(P); pose.mira.sub(P).multiplyScalar(k).add(P); const m = CAJA.clampPoint(pose.mira, v).clone(); pose.pos.add(c.copy(m).sub(pose.mira)); pose.mira.copy(m); saca(); cambio(); },
    recorre(dx, dy) { const k = pose.pos.distanceTo(pose.mira) * 2 * Math.tan(cam.fov * G / 2) / innerHeight; v.setFromMatrixColumn(cam.matrixWorld, 0).multiplyScalar(-dx * k).addScaledVector(c.setFromMatrixColumn(cam.matrixWorld, 1), dy * k); P.copy(pose.mira).add(v); CAJA.clampPoint(P, P); pose.pos.add(v.copy(P).sub(pose.mira)); pose.mira.copy(P); saca(); cambio(); },
    /** la vuelta que le queda al soltar. Regresa true mientras siga */
    paso(dt) { if (Math.abs(va) + Math.abs(vp) < 2e-4) { va = vp = 0; return false; } const f = dt / 16; gira(va * f, vp * f); const r = Math.exp(-dt / 130); va *= r; vp *= r; return true; },
    gira, bajo,
  };
}
