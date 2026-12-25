// Cómo toman las pinzas para crisol la cápsula (25 dic; la usan el mechero y la separación). Como de verdad y como en
// modelos/pinzas/fuentes/pinzas.py: una punta por dentro y la otra por fuera, 4 mm abajo del borde, con los aros hacia arriba y
// hacia `dir`. Acostadas, las dos puntas quedaban por fuera y no apretaban nada.
import * as THREE from "three";

// medido en pinzas.glb (25 dic): la punta está a 85 mm del remache y los aros a 140 mm
export const PINZAS_PUNTA = 0.085, PINZAS_AROS = -0.1405;
// dir: horizontal y unitario, de la cápsula hacia los aros. Regresa el giro, lo que abren y dónde queda el remache desde el pie de la cápsula
export function tomaDe(dir) {
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const s = Math.sin(0.7), c = Math.cos(0.7), t = 0.00125, h = 0.002, d = dir;    // 40° de ladeo; medios: pared de 2.5 mm y agarre de 4 mm
  const x = V3(-s * d.x, -c, -s * d.z), z = V3(c * d.x, -s, c * d.z), y = z.clone().cross(x);
  const punta = c * h + s * t, dentro = c * t + s * h, fuera = (t + s * punta) / c;       // lo que ocupa la pared a cada lado del eje de las pinzas
  return { q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)), abre: (dentro + fuera - 0.0002) / PINZAS_PUNTA,   // cerradas ya dejan 0.6 mm; 0.4 de holgura
    remache: V3(0, 0, 0).addScaledVector(d, 0.04 - t).add(V3(0, 0.03 - h, 0)).addScaledVector(z, (fuera - dentro) / 2).addScaledVector(x, punta - PINZAS_PUNTA).addScaledVector(y, -0.0014) };
}
