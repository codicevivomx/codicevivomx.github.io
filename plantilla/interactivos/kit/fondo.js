// Kit · Tlahcuilo: lo que hay detrás (24 dic). Una sola captura de la escena por cuadro, con su color y su profundidad, para lo que necesita
// saber qué tapa o qué dobla: el agua (kit/agua.js) y los volúmenes (kit/volumen.js). Varias aguas y volúmenes comparten la misma.
//   const F = crearFondo({ renderer, escena, camara, escala: 0.75 });      // escala: puntos de la captura por punto de la pantalla
//   F.capturar();  renderer.render(escena, camara);                       // en cada cuadro, en ese orden
// Lo que se agrega con F.sin(objeto) no sale en la captura (el agua no se ve a sí misma).
import * as THREE from "three";
export function crearFondo({ renderer, escena, camara, escala = 0.75 } = /** @type {Record<string, any>} */ ({})) {
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(4, 4) }), ocultos = /** @type {Set<any>} */ (new Set()), t = new THREE.Vector2(), color = new THREE.Color();
  const U = { uFondo: { value: rt.texture }, uHondo: { value: rt.depthTexture }, uCerca: { value: 0.01 }, uLejos: { value: 10 }, uPunto: { value: new THREE.Vector2(0.25, 0.25) } };      // uPunto: lo que mide un punto de la captura
  const F = { U, camara, escala, veces: 0, sin(o) { ocultos.add(o); return o; }, con(o) { ocultos.delete(o); },
    capturar() {
      if (![...ocultos].some((o) => o.visible)) return false;                      // nadie la va a usar en este cuadro
      renderer.getDrawingBufferSize(t); const w = Math.max(4, Math.round(t.x * F.escala)), h = Math.max(4, Math.round(t.y * F.escala)); if (rt.width !== w || rt.height !== h) rt.setSize(w, h); U.uPunto.value.set(1 / w, 1 / h);
      U.uCerca.value = camara.near; U.uLejos.value = camara.far; const antes = [...ocultos].filter((o) => o.visible), destino = renderer.getRenderTarget(), alfa = renderer.getClearAlpha(), fondo = escena.background; renderer.getClearColor(color);
      for (const o of antes) o.visible = false;
      try { renderer.setRenderTarget(rt); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(escena, camara); } finally { for (const o of antes) o.visible = true; renderer.setRenderTarget(destino); renderer.setClearColor(color, alfa); escena.background = fondo; }
      F.veces++; return true;
    },
    quitar() { rt.depthTexture?.dispose(); rt.dispose(); } };
  return F;
}
/** GLSL compartido. hondo(uv): a qué distancia está lo que se ve ahí (misma medida que gl_Position.w) */
export const GLSL_FONDO = /* glsl */`
uniform sampler2D uFondo; uniform highp sampler2D uHondo; uniform float uCerca, uLejos; uniform vec2 uPunto;
float hondo(vec2 uv) { float z = texture2D(uHondo, uv).x; return uCerca * uLejos / (uLejos - z * (uLejos - uCerca)); }
float azar(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float azar3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ruido(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(azar3(i), azar3(i + vec3(1,0,0)), f.x), mix(azar3(i + vec3(0,1,0)), azar3(i + vec3(1,1,0)), f.x), f.y), mix(mix(azar3(i + vec3(0,0,1)), azar3(i + vec3(1,0,1)), f.x), mix(azar3(i + vec3(0,1,1)), azar3(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;
