// La luz que se ve en la práctica (27 dic): el foco encendido, el orificio de la platina iluminado y el rayo que sube de la
// muestra al objetivo. Es un dibujo: en aire limpio un rayo no se ve de lado. Sigue a la física en lo que enseña: sale angosto
// de la muestra y se abre hacia el objetivo, sube y baja con la platina, y su fuerza es la de la perilla y el diafragma.
import * as THREE from "three";

const COLOR = new THREE.Color(1, 0.996, 0.975), LARGO = 0.034, SUBE_MS = 220;
const VERT = `varying vec2 vUv; varying float vCara;
void main() { vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vCara = abs(dot(normalize(normalMatrix * normal), normalize(-p.xyz))); gl_Position = projectionMatrix * p; }`;
// disco: parejo al centro y suave en la orilla · rayo: se difumina en las orillas y al llegar arriba, donde lo tapa el objetivo
const DISCO = `float r = length(vUv - 0.5) * 2.0; float a = 1.0 - smoothstep(0.72, 1.0, r);`;
const RAYO = `float a = smoothstep(0.12, 0.8, vCara) * mix(0.95, 0.6, vUv.y) * (1.0 - smoothstep(0.6, 1.0, vUv.y));`;
const material = (/** @type {string} */ forma) => new THREE.ShaderMaterial({
  uniforms: { uF: { value: 0 }, uColor: { value: COLOR } }, vertexShader: VERT, transparent: true, depthWrite: false,
  fragmentShader: `uniform float uF; uniform vec3 uColor; varying vec2 vUv; varying float vCara;
void main() { ${forma} a *= uF; if (a < 0.004) discard; gl_FragColor = vec4(uColor, a); }`,
});
const disco = (/** @type {number} */ r) => new THREE.Mesh(new THREE.CircleGeometry(r, 40).rotateX(-Math.PI / 2), material(DISCO));

/** @param {{ led: THREE.Object3D, platina: THREE.Object3D, muestra: THREE.Vector3 }} op  muestra: el centro del orificio, en el mundo */
export function crearRayo({ led, platina, muestra }) {
  const foco = disco(1), hueco = disco(0.0092), rayo = new THREE.Mesh(new THREE.CylinderGeometry(0.0036, 0.0019, LARGO, 28, 1, true).translate(0, LARGO / 2, 0), material(RAYO));
  const p = platina.worldToLocal(muestra.clone());
  hueco.position.copy(p).y += 0.00015; rayo.position.copy(p).y += 0.0014;
  rayo.renderOrder = 3; foco.renderOrder = 3; foco.visible = false;
  for (const [o, n] of /** @type {[THREE.Mesh, string][]} */ ([[foco, "luz_foco"], [hueco, "luz_orificio"], [rayo, "luz_rayo"]])) { o.name = n; o.raycast = () => {}; }
  led.add(foco); platina.add(hueco, rayo);
  let f = 0, antes = 0;
  return {
    /** el foco mide lo que mide la lente del nivel que se ve */
    medir(/** @type {THREE.Object3D[]} */ mallas) {
      const c = new THREE.Box3(); for (const m of mallas) { m.updateWorldMatrix(true, false); c.expandByObject(m); }
      if (c.isEmpty()) return;
      const m = c.getCenter(new THREE.Vector3()), r = (c.max.x - c.min.x) / 2; m.y = c.max.y + 0.0002;
      foco.position.copy(led.worldToLocal(m)); foco.scale.set(r * 0.86, 1, r * 0.86); foco.visible = true;
    },
    /** prende y apaga en 0.2 s; dice si todavía falta */
    poner(/** @type {boolean} */ prendida, /** @type {number} */ intensidad, /** @type {number} */ abertura) {
      const ahora = performance.now(), va = prendida ? 1 : 0, paso = Math.min(50, ahora - antes) / SUBE_MS; antes = ahora;
      f = va > f ? Math.min(va, f + paso) : Math.max(va, f - paso);
      const luz = f * (0.45 + 0.55 * intensidad), pasa = luz * (0.6 + 0.4 * abertura);
      foco.material.uniforms.uF.value = Math.min(1, luz * 1.25); hueco.material.uniforms.uF.value = pasa; rayo.material.uniforms.uF.value = pasa * 0.9;
      hueco.visible = rayo.visible = f > 0;
      return f !== va;
    },
  };
}
