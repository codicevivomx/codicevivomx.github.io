// La luz que se ve en la práctica (27 y 28 dic): el foco encendido y el rayo en dos tramos. El de abajo nace en el foco, ancho y blanco (Gato, 31 dic: el LED es blanco), entra al
// condensador y se cierra en la muestra; el de arriba sale angosto de la muestra y se abre hacia el objetivo. Es un dibujo: en aire limpio un rayo no se
// ve de lado. Sigue a la física en lo que enseña: el condensador junta la luz, todo sube y baja con la platina, y su fuerza es la de la perilla y el diafragma.
import * as THREE from "three";

const COLOR = new THREE.Color(1, 1, 1), LARGO = 0.034, SUBE_MS = 220;
const VERT = `varying vec2 vUv; varying float vCara;
void main() { vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vCara = abs(dot(normalize(normalMatrix * normal), normalize(-p.xyz))); gl_Position = projectionMatrix * p; }`;
// disco: parejo al centro y suave en la orilla · rayo: se difumina en las orillas y al llegar arriba, donde lo tapa el objetivo
const DISCO = `float r = length(vUv - 0.5) * 2.0; float a = 1.0 - smoothstep(0.72, 1.0, r);`;
const RAYO = `float a = pow(smoothstep(0.08, 1.0, vCara), 1.5) * mix(0.95, 0.6, vUv.y) * (1.0 - smoothstep(0.6, 1.0, vUv.y));`;
// el de abajo va del foco (0) a la muestra (1); uBoca dice a qué altura entra al condensador. Ahí el cuerpo negro lo tapa solo, por profundidad
const VERT_HAZ = `uniform float uAlto, uBoca, uAncho; varying vec2 vUv; varying float vCara;
void main() { float t = uv.y, b = uBoca / uAlto; float r = t < b ? mix(uAncho, uAncho * 0.8, t / b) : mix(uAncho * 0.8, 0.0019, (t - b) / max(1.0 - b, 0.001)); vUv = uv;
  vec4 p = modelViewMatrix * vec4(position.x * r, t * uAlto, position.z * r, 1.0); vCara = abs(dot(normalize(normalMatrix * normal), normalize(-p.xyz))); gl_Position = projectionMatrix * p; }`;
const HAZ = `float a = smoothstep(0.06, 0.9, vCara) * mix(1.0, 0.74, smoothstep(0.0, 0.5, vUv.y)); vec3 tono = mix(vec3(0.87, 0.92, 1.0), vec3(1.0), smoothstep(0.1, 0.8, vCara));`;
const material = (/** @type {string} */ forma) => new THREE.ShaderMaterial({
  uniforms: { uF: { value: 0 }, uColor: { value: COLOR } }, vertexShader: VERT, transparent: true, depthWrite: false,
  fragmentShader: `uniform float uF; uniform vec3 uColor; varying vec2 vUv; varying float vCara;
void main() { ${forma} a *= uF; if (a < 0.004) discard; gl_FragColor = vec4(uColor, a); }`,
});
const disco = (/** @type {number} */ r) => new THREE.Mesh(new THREE.CircleGeometry(r, 40).rotateX(-Math.PI / 2), material(DISCO));

/** @param {{ led: THREE.Object3D, platina: THREE.Object3D, muestra: THREE.Vector3, condensador: () => THREE.Object3D[] }} op  muestra: el centro del orificio, en el mundo · condensador: sus mallas */
export function crearRayo({ led, platina, muestra, condensador }) {
  const haz = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 40, 40, true).translate(0, 0.5, 0), new THREE.ShaderMaterial({ uniforms: { uF: { value: 0 }, uAlto: { value: 0.07 }, uBoca: { value: 0.04 }, uAncho: { value: 0.01 } }, vertexShader: VERT_HAZ, transparent: true, depthWrite: false,
    fragmentShader: `uniform float uF; varying vec2 vUv; varying float vCara; void main() { ${HAZ} a *= uF; if (a < 0.004) discard; gl_FragColor = vec4(tono, a); }` })), w = new THREE.Vector3(), nace = new THREE.Vector3(); let boca = 0, listo = false;
  haz.name = "luz_haz"; haz.renderOrder = 3; haz.frustumCulled = false; haz.raycast = () => {}; haz.visible = false; led.add(haz);
  const foco = disco(1), hueco = disco(0.0092), rayo = new THREE.Mesh(new THREE.CylinderGeometry(0.0036, 0.0019, LARGO, 28, 1, true).translate(0, LARGO / 2, 0), material(RAYO));
  const p = platina.worldToLocal(muestra.clone());
  hueco.position.copy(p).y += 0.00015; rayo.position.copy(p).y += 0.0014;
  rayo.renderOrder = 3; foco.renderOrder = 3; foco.visible = false;
  for (const [o, n] of /** @type {[THREE.Mesh, string][]} */ ([[foco, "luz_foco"], [hueco, "luz_orificio"], [rayo, "luz_rayo"]])) { o.name = n; o.raycast = () => {}; }
  led.add(foco); platina.add(hueco, rayo);
  const luces = [foco, hueco, haz, rayo]; let f = 0, fa = 1, antes = 0, oculto = false;      // fa: el de arriba, que espera mientras gira el revólver
  return {
    /** para la tinta de deluxe: se dibujan después de ella (kit/tinta.js) */ luces,
    /** el foco mide lo que mide la lente del nivel que se ve */
    medir(/** @type {THREE.Object3D[]} */ mallas) {
      const c = new THREE.Box3(); for (const m of mallas) { m.updateWorldMatrix(true, false); c.expandByObject(m); }
      if (c.isEmpty()) return;
      const m = c.getCenter(new THREE.Vector3()), r = (c.max.x - c.min.x) / 2; m.y = c.max.y + 0.0002;
      foco.position.copy(led.worldToLocal(m)); foco.scale.set(r * 0.86, 1, r * 0.86); foco.visible = true;
      haz.position.copy(foco.position); haz.material.uniforms.uAncho.value = r * 0.8; const k = new THREE.Box3(); for (const q of condensador()) { q.updateWorldMatrix(true, false); k.expandByObject(q); }
      led.localToWorld(nace.copy(foco.position)); boca = k.isEmpty() ? 0 : k.min.y - platina.getWorldPosition(w).y; listo = !k.isEmpty();
    },
    /** el de abajo se alarga y se acorta con la platina: del foco a la muestra */
    sigue() { if (!listo || !haz.visible) return; const y = platina.getWorldPosition(w).y; haz.material.uniforms.uBoca.value = Math.max(0.002, y + boca - nace.y); haz.material.uniforms.uAlto.value = Math.max(0.01, platina.localToWorld(w.copy(p)).y - nace.y); },
    /** «Ver por dentro» trae su propio haz: aquí queda solo el foco */
    solo(/** @type {boolean} */ si) { oculto = si; hueco.visible = f > 0 && !si; rayo.visible = f > 0 && fa > 0 && !si; haz.visible = listo && f > 0 && !si; },
    /** prende y apaga en 0.2 s; dice si todavía falta */
    poner(/** @type {boolean} */ prendida, /** @type {number} */ intensidad, /** @type {number} */ abertura, arriba = true) {
      const ahora = performance.now(), va = prendida ? 1 : 0, paso = Math.min(50, ahora - antes) / SUBE_MS; antes = ahora;
      f = va > f ? Math.min(va, f + paso) : Math.max(va, f - paso); const vaA = arriba ? 1 : 0; fa = vaA > fa ? Math.min(vaA, fa + paso) : Math.max(vaA, fa - paso);
      const luz = f * (0.45 + 0.55 * intensidad), pasa = luz * (0.6 + 0.4 * abertura);
      foco.material.uniforms.uF.value = Math.min(1, luz * 1.25); hueco.material.uniforms.uF.value = pasa; rayo.material.uniforms.uF.value = pasa * 0.9 * fa;
      haz.material.uniforms.uF.value = Math.min(1, luz * 1.1); hueco.visible = f > 0 && !oculto; rayo.visible = f > 0 && fa > 0 && !oculto; haz.visible = listo && f > 0 && !oculto; this.sigue();
      return f !== va || fa !== vaA;
    },
  };
}
