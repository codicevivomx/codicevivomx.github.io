// La graduación de la probeta, dibujada por el sombreador en vez de con 1,241 tiritas: medían medio píxel y a 0.1 mm del vidrio,
// así que en un celular aparecían y desaparecían. Aquí cada raya se reparte entre los píxeles que toca y nunca parpadea.
import * as THREE from "three";

const R = 0.0149, ABAJO = 0.026, ARRIBA = 0.206, FONDO = 0.0122, ML = 0.001911;      // metros del modelo: dónde está el 0 y cuánto sube cada mL
const VS = /* glsl */ `varying vec3 vP, vN, vV; void main() { vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const FS = /* glsl */ `varying vec3 vP, vN, vV; uniform float uHasta;
float raya(float d, float ancho, float px) { return clamp((ancho + px) * 0.5 - abs(d), 0.0, min(ancho, px)) / px; }      // qué parte del píxel cubre
void main() {
  float ml = (vP.y - ${FONDO}) / ${ML}, px = max(fwidth(ml), 1e-4), a = abs(atan(vP.x, vP.z)), n = floor(ml + 0.5), d = ml - n;
  float diez = 1.0 - step(0.5, abs(mod(n + 5.0, 10.0) - 5.0)), cinco = 1.0 - step(0.5, abs(mod(n + 2.5, 5.0) - 2.5));
  float da = max(fwidth(a), 1e-4), largo = mix(mix(0.30, 0.48, cinco), 0.74, diez), t = raya(d, mix(0.2, 0.27, diez), px) * (1.0 - smoothstep(largo - da, largo + da, a));
  t *= mix(mix(1.0 - smoothstep(0.3, 0.55, px), 1.0 - smoothstep(1.4, 2.4, px), cinco), 1.0, diez);                    // de lejos se van las chicas, poco a poco
  t *= smoothstep(0.1, 0.45, dot(normalize(vN), normalize(vV))) * step(n, uHasta) * step(9.5, n) * step(n, 100.5);
  if (t < 0.004) discard; gl_FragColor = vec4(0.94, 0.96, 0.98, t * 0.95);
  #include <colorspace_fragment>
}`;
/** Le pone su escala a un modelo de probeta ya pintado (la del modelo se quita antes) y fija el orden en que se pintan sus transparencias. Devuelve { hasta(mL) }. */
export function graduar(g) {
  const cuerpo = g.getObjectByName("probeta_cuerpo"); 
  const orden = (n, k) => g.getObjectByName(n)?.traverse((o) => { if (o.isMesh) o.renderOrder = k; });
  orden("probeta_base", 10); orden("probeta_cuerpo", 11); orden("probeta_liquido", 12); orden("probeta_menisco", 13);
  // el vidrio se dibuja solo por fuera: si también pinta sus caras de adentro, los filos de la base se cruzan a menos de un pixel y parpadean
  for (const n of ["probeta_base", "probeta_cuerpo"]) g.getObjectByName(n)?.traverse((o) => { if (!o.isMesh || !o.material.transparent) return; const u = o.material.uniforms; o.material = o.material.clone(); if (u) o.material.uniforms = u; o.material.side = THREE.FrontSide; if (n === "probeta_base") o.material.depthWrite = true; });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(R, R, ARRIBA - ABAJO, 32, 1, true).translate(0, (ARRIBA + ABAJO) / 2, 0), new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, uniforms: { uHasta: { value: 101 } } }));
  m.position.y = -cuerpo.position.y; m.renderOrder = 15; m.frustumCulled = false; cuerpo.add(m);
  return { malla: m, hasta(ml) { m.visible = ml > 9; m.material.uniforms.uHasta.value = ml; } };
}
