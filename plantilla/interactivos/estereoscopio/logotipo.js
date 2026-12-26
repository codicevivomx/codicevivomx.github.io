// El logotipo grabado al frente de la base, entre los dos interruptores. El .glb trae uno viejo («amoxtli», casi del color del cuerpo): se quita y va este.
import * as THREE from "three";
import LETRAS from "./logotipo.json" with { type: "json" };
const COLOR = "2A3242", LUGAR = [0, 0.0205, 0.1003];      // m: centrado, a la altura de los interruptores y apenas encima de la cara del frente
/** @param {any} raiz la escena recién leída del .glb */
export function ponerLogotipo(raiz) {
  const base = raiz.getObjectByName("estereo_base"), viejas = /** @type {any[]} */ ([]);
  raiz.traverse((/** @type {any} */ o) => { if (o.material?.name === "grabado_crema") viejas.push(o); });
  for (const o of viejas) { o.removeFromParent(); o.geometry.dispose(); }
  const formas = LETRAS.letras.flatMap((contornos) => {
    const trazo = new THREE.ShapePath();
    for (const c of contornos) { for (let i = 0; i < c.length; i += 2) if (i) trazo.lineTo(c[i] / 1000, c[i + 1] / 1000); else trazo.moveTo(c[0] / 1000, c[1] / 1000); }
    return trazo.toShapes(false);
  });
  const material = new THREE.MeshBasicMaterial(); material.name = "grabado_marca"; material.userData = { cv_tipo: "plano", cv_hex: COLOR };
  const m = new THREE.Mesh(new THREE.ShapeGeometry(formas, 1), material); m.position.fromArray(LUGAR); base.add(m);
}
