// La flama del mechero con shader (18:25, Gato: «debería verse mucho mejor»). Sustituye a las flamas de polígonos del .glb
// (gotas onduladas) en el mechero, el termómetro y la separación. Cómo se ve una flama real: docs/carriles/C.md.
//
// Un plano que siempre da la cara a la cámara girando solo sobre el eje vertical (la flama es redonda vista desde
// cualquier lado). El shader dibuja, en metros sobre la boca:
//   · el manto: envoltura azul tenue, más visible en la orilla (se ve a través de una capa delgada que arde);
//   · la lengua amarilla (sin aire): luminosa, de centro casi blanco a naranja en la orilla, alta y ondulante; al abrir el
//     aire se retira hacia la punta y desaparece;
//   · el cono interior: azul claro, con filo brillante, cada vez más marcado con el aire;
//   · parpadeo natural: ondas que suben por la flama, fuertes en la amarilla y casi nada en la azul; la orilla se rompe
//     con ruido. Con demasiado aire se despega de la boca (`despegue`) y tiembla.
//
//   const F = crearFlama();  escena.add(F.malla);
//   F.poner({ base: Vector3, alto, ancho, mezcla, cono, conoAlto, despegue, tms, camara })
//     alto, ancho (m): de la flama entera y su radio mayor · mezcla 0 amarilla … 1 azul · cono 0…1 qué tan marcado ·
//     conoAlto (m): la punta del cono interior · despegue (m) sobre la boca · techo (m, y del mundo): la cara de abajo de lo
//     que tenga encima (tela, cápsula); la flama no pasa de ahí: se aplana y se abre a los lados hasta `abre` (m). Sin nada
//     encima, Infinity. El plano se recorta en el techo: ningún punto de la malla queda arriba, sin depender del orden de dibujo.
import * as THREE from "three";

const VERT = /* glsl */`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const FRAG = /* glsl */`
uniform float uT, uAlto, uAncho, uMezcla, uCono, uConoAlto, uBase, uSopla, uVida, uTecho, uAbre, uLineal;
uniform vec2 uPlano;
varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ruido(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
void main() {
  float m = uMezcla;
  // x, y en metros desde el centro de la boca (uPlano: lo que mide el plano)
  float x = (vUv.x - 0.5) * uPlano.x, y = vUv.y * uPlano.y;
  // parpadeo: la altura respira y la punta se mece (amarilla: lengua que lame; azul: firme; sopla: tiembla)
  float temb = mix(1.0, 0.18, m) + uSopla * 0.8;
  float H = uAlto * (1.0 + 0.07 * temb * sin(uT * 9.1) * sin(uT * 5.3 + 1.1));
  float s = y / H;
  float meneo = uAncho * 0.55 * temb * pow(max(s, 0.0), 1.5) * (sin(s * 7.0 - uT * 8.3) + 0.55 * sin(s * 13.0 - uT * 13.7 + 1.7));
  float bajo = uTecho - y;                                            // m que faltan para topar
  if (uAbre > 0.0) meneo *= smoothstep(0.0, 0.3 * uTecho, bajo);
  float xx = x - meneo;
  // perfil: de la boca se abre hasta el ancho mayor y se cierra en punta redondeada
  float sMax = mix(0.38, 0.26, m);
  float r = s < sMax ? mix(uBase, uAncho, smoothstep(0.0, sMax, s)) : uAncho * pow(max(0.0, 1.0 - (s - sMax) / (1.0 - sMax)), 0.72);
  // lo que no cabe hacia arriba sale por los lados, en una capa pegada al techo; ahí la punta de la flama es la orilla de afuera
  float capa = 0.008 + 0.12 * uAbre, lado = 0.0;
  if (uAbre > 0.0) { float p = 1.0 - clamp(bajo / capa, 0.0, 1.0); lado = clamp((abs(xx) - r) / uAbre, 0.0, 1.0); r += uAbre * p * p; s = mix(s, 1.0, lado); }
  float orilla = 1.0 + (ruido(vec2(x / uAncho * 2.0, s * 6.0 - uT * 3.5)) - 0.5) * mix(0.5, 0.12, m) * smoothstep(0.1, 0.6, s);
  float d = abs(xx) / max(r * orilla, 1e-5);                          // 0 al centro, 1 en la orilla
  float blando = mix(0.42, 0.22, m);
  float cuerpo = (1.0 - smoothstep(1.0 - blando, 1.0 + blando * 0.25, d)) * smoothstep(1.02, 0.9, s) * smoothstep(-0.02, 0.03, s);
  // manto azul: tenue, más en la orilla
  vec3 col = vec3(0.30, 0.42, 1.0);
  float a = cuerpo * (0.16 + 0.24 * smoothstep(0.35, 0.95, d)) * (0.55 + 0.45 * m);
  // lengua amarilla: arriba de yb (con el aire se retira a la punta y se va)
  float yb = mix(0.06, 1.15, smoothstep(0.0, 0.85, m));
  float amar = cuerpo * smoothstep(yb - 0.1, yb + 0.12, s) * (1.0 - smoothstep(0.92, 1.0, s) * 0.6);
  vec3 cAm = mix(vec3(1.0, 0.95, 0.72), vec3(1.0, 0.55, 0.12), smoothstep(0.0, 0.85, d) * 0.8 + smoothstep(0.55, 1.0, s) * 0.45);
  cAm = mix(cAm, vec3(0.85, 0.28, 0.05), smoothstep(0.82, 1.0, s) * 0.6);
  float aAm = amar * mix(0.92, 0.55, smoothstep(0.6, 1.0, d));
  col = mix(col, cAm, aAm); a = a + aAm * (1.0 - a);
  // cono interior: azul claro, con filo brillante
  float sc = uConoAlto / H;
  if (uCono > 0.001 && s < sc) {
    float rc = uBase * 0.92 * pow(max(0.0, 1.0 - s / sc), 0.85);
    float dc = abs(x) / max(rc, 1e-5);
    float relleno = (1.0 - smoothstep(0.75, 1.0, dc)) * 0.45;
    float filo = exp(-pow((dc - 0.9) / 0.1, 2.0)) * 0.9;
    float aC = uCono * clamp(relleno + filo, 0.0, 1.0);
    vec3 cC = mix(vec3(0.38, 0.74, 1.0), vec3(0.78, 0.96, 1.0), filo);
    col = mix(col, cC, aC); a = a + aC * (1.0 - a);
  }
  a = clamp(a * uVida, 0.0, 1.0);
  // en deluxe la escena se mezcla en luz lineal (kit/tinta.js) y lo traslúcido salía casi blanco: este color, ya mezclado, da el mismo azul
  if (uLineal > 0.5) { vec3 p = col * a; col = mix(p / 12.92, pow((p + 0.055) / 1.055, vec3(2.4)), step(0.04045, p)) / max(a, 1e-3); }
  gl_FragColor = vec4(col, a);
}`;

const TOQUE = 0.0005;   // m: la flama topa medio milímetro antes, para no pelear con la cara de lo que la detiene
export function crearFlama({ base = 0.0056 } = {}) {
  const U = { uT: { value: 0 }, uAlto: { value: 0.06 }, uAncho: { value: 0.008 }, uMezcla: { value: 1 }, uCono: { value: 1 }, uConoAlto: { value: 0.027 },
    uBase: { value: base }, uSopla: { value: 0 }, uVida: { value: 1 }, uTecho: { value: 1 }, uAbre: { value: 0 }, uLineal: { value: 0 }, uPlano: { value: new THREE.Vector2() } };
  const geo = new THREE.PlaneGeometry(1, 1); geo.translate(0, 0.5, 0);
  const malla = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
  malla.name = "flama_shader"; malla.raycast = () => {}; malla.renderOrder = 5; malla.frustumCulled = false; malla.visible = false;
  malla.material.userData.tipo = "flama";
  malla.onBeforeRender = (renderer) => { const rt = renderer.getRenderTarget(); U.uLineal.value = rt && !rt.isXRRenderTarget && rt.texture.colorSpace === THREE.SRGBColorSpace ? 1 : 0; };
  const v = new THREE.Vector3();
  function poner({ base: b, alto, ancho, mezcla = 1, cono = 0, conoAlto = 0, despegue = 0, sopla = 0, tms = performance.now(), camara, vida = 1, techo = Infinity, abre = 0.045 }) {
    U.uT.value = tms / 1000; U.uAlto.value = alto; U.uAncho.value = ancho; U.uMezcla.value = mezcla; U.uCono.value = cono; U.uConoAlto.value = conoAlto;
    U.uSopla.value = sopla; U.uVida.value = vida; U.uBase.value = Math.min(base, ancho * 0.9);
    malla.position.copy(b); malla.position.y += despegue;
    const libre = Math.max(0.001, techo - TOQUE - malla.position.y);      // m entre la boca y lo que tiene encima
    U.uTecho.value = Math.min(libre, 1); U.uAbre.value = Math.min(abre, Math.max(0, alto - libre) * 0.55);
    U.uPlano.value.set(2.6 * ancho + 2.2 * U.uAbre.value, Math.min(1.2 * alto, libre));
    malla.scale.set(U.uPlano.value.x, U.uPlano.value.y, 1);
    if (camara) { camara.getWorldPosition(v); malla.rotation.set(0, Math.atan2(v.x - malla.position.x, v.z - malla.position.z), 0); }
  }
  return { malla, poner, U };
}
