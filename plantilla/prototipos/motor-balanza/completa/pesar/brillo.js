// Dónde soltar, en la mesa Pesar: un brillo suave pegado a la orilla del platillo. Sustituye, solo aquí, al aro y al halo de Maitl (kit/maitl.js), que eran un disco amarillo de orilla dura:
// tapaba el acero y pintaba la viga. Los tres avisos de Maitl siguen siendo tres, por fuerza: «allá va» (tenue y respirando), «estás encima» y «ya puedes soltar» (lleno, con el filo claro).
// Entra, cambia y se va difuminado. pruebas/armar-pieza.mjs lo conecta cambiando el texto de la copia; kit/ no se toca
import * as THREE from "three";

const FUERZA = { tenue: .80, alineada: .92, dentro: 1 }, AZUL = new THREE.Color("#1c66ff"), FILO = new THREE.Color("#b9ccff"), SUBE = .0042;      // SUBE: el borde del platillo está 4 mm más arriba que su fondo
const VS = `out vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
/* r = 1 es la orilla. Hacia adentro se desvanece en un tercio del platillo; hacia afuera, en 4 mm: no alcanza la viga */
const FS = `precision highp float; in vec2 vP; uniform float uFuerza, uFilo; uniform vec3 uLuz, uClaro; layout(location = 0) out vec4 o;
void main() { float r = length(vP), d = r - .975, dentro = smoothstep(.58, .975, r), luz = d < 0.0 ? pow(dentro, 2.4) * (.62 + .16 * uFilo) : .70 * exp(-d / .026), filo = exp(-d * d / .00075), a = clamp(luz + filo * .75, 0.0, 1.0) * smoothstep(1.12, 1.04, r);
  o = linearToOutputTexel(vec4(mix(uLuz, uClaro, filo * (.18 + .62 * uFilo)), a * uFuerza)); }`;
let geo = null;
export function brillo() {
  geo ??= new THREE.RingGeometry(.55, 1.12, 96, 1).rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: FS, uniforms: { uFuerza: { value: 0 }, uFilo: { value: 0 }, uLuz: { value: AZUL }, uClaro: { value: FILO } }, transparent: true, depthWrite: false, side: THREE.DoubleSide })), u = m.material.uniforms; m.renderOrder = 6; m.visible = false; m.name = "pesar_brillo";
  let k = 0, filo = 0, t = 0;
  /** est: "tenue" | "alineada" | "dentro" | null (se va). Regresa true mientras siga cambiando */
  m.lleva = (est, x, y, z, radio, dt) => {
    const meta = est ? FUERZA[est] : 0, f = est === "dentro" ? 1 : 0, s = 1 - Math.exp(-Math.min(dt, .1) * (est ? 9 : 7)); t += dt; k += (meta - k) * s; filo += (f - filo) * s; if (!est && k < .012) k = 0;
    m.visible = k > 0; if (est) { m.position.set(x, y + SUBE, z); m.scale.setScalar(radio); }
    u.uFuerza.value = k * (est === "dentro" ? 1 : .90 + .10 * Math.sin(t * 3.6)); u.uFilo.value = filo; return m.visible && (!est || Math.abs(meta - k) > .01);
  };
  return m;
}
