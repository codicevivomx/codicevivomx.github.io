// El cuarto: el laboratorio de día (o de noche) pintado por código en un cubo, una sola vez al abrir. Es el fondo borroso y es lo que reflejan el metal,
// el esmalte y el vidrio: por eso todo se siente en el mismo lugar. No baja ningún archivo: 0 KB.
import * as THREE from "three";

const CARA = `vec3 d = uCara == 0 ? vec3(1, -q.y, -q.x) : uCara == 1 ? vec3(-1, -q.y, q.x) : uCara == 2 ? vec3(q.x, 1, q.y) : uCara == 3 ? vec3(q.x, -1, -q.y) : uCara == 4 ? vec3(q.x, -q.y, 1) : vec3(-q.x, -q.y, -1);`;      // qué dirección mira cada punto de cada cara del cubo
const FS = /* glsl */ `
precision highp float;
uniform int uCara, uMundo; uniform float uNoche, uEscala; in vec2 v; layout(location = 0) out vec4 o;
float caja(vec2 p, vec2 a, vec2 b, float s) { vec2 d = smoothstep(a - s, a + s, p) * (1.0 - smoothstep(b - s, b + s, p)); return d.x * d.y; }
float az(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float ru(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(az(i), az(i + vec2(1, 0)), f.x), mix(az(i + vec2(0, 1)), az(i + vec2(1, 1)), f.x), f.y); }
vec3 patio(vec2 q) {      // lo que se ve por la ventana: cielo, nubes, árboles y una jacaranda
  vec3 c = mix(vec3(.45, .74, 1.0), vec3(.12, .42, .92), q.y); float nu = smoothstep(.58, .80, ru(q * vec2(3.2, 5.0) + 2.3) * .7 + ru(q * vec2(7.0, 11.0)) * .3) * smoothstep(.3, .55, q.y);
  c = mix(c, vec3(.98), nu * .8); float co = .50 + .13 * ru(vec2(q.x * 7.0, 1.0)) + .05 * ru(vec2(q.x * 22.0, 4.0)), ar = smoothstep(co + .02, co - .02, q.y);
  vec3 ve = mix(vec3(.10, .34, .10), vec3(.42, .72, .22), smoothstep(.2, .85, ru(q * vec2(16.0, 18.0)))); ve = mix(ve, vec3(.62, .50, .92), smoothstep(.17, .13, length((q - vec2(.80, .42)) * vec2(1.0, 1.35)) + .05 * ru(q * 24.0))); c = mix(c, ve, ar);
  vec3 no = mix(vec3(.05, .09, .20), vec3(.015, .03, .09), q.y) + vec3(.9, .95, 1.1) * smoothstep(.075, .06, length((q - vec2(.72, .66)) * vec2(1.0, 1.5))); no = mix(no, vec3(.01, .025, .045), ar); return mix(c * 1.12, no, uNoche);
}
float rb(vec2 p, vec2 a, vec2 b, float r) { vec2 c = (a + b) * .5, h = (b - a) * .5 - r, q = abs(p - c) - h; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
/* lomas: qué tan alto está cada cerro y para dónde se inclina (así se sabe qué cara recibe el sol, que viene de la izquierda) */
vec2 loma(float x, float s, float f) { float e = .012; float a = ru(vec2(x * f, s)) + .35 * ru(vec2(x * f * 3.7, s + 4.0)), b = ru(vec2((x + e) * f, s)) + .35 * ru(vec2((x + e) * f * 3.7, s + 4.0)); return vec2(a, (b - a) / e / f); }
float cerro(vec2 p) { return ru(p) * .58 + ru(p * 2.3 + 7.0) * .29 + ru(p * 5.1 + 3.0) * .13; }
float relieve(vec2 p) { return (cerro(p) - cerro(p + vec2(-.24, .17))) * 2.6; }      /* la cara que mira al sol, de la izquierda y arriba */
vec3 luna(vec2 q) {
  vec3 c = vec3(.0016, .0022, .006);      // sin estrellas: de día, con el suelo tan brillante, no se ven
  vec2 k = (q - vec2(-.40, .86)) / vec2(.140, .128); k.x += .34 * k.y; float r2 = dot(k, k);                                  // la Tierra: media iluminada, con mar, tierra y nubes
  if (r2 < 1.0) { vec3 n = vec3(k, sqrt(1.0 - r2)); float l = smoothstep(-.12, .50, dot(n, normalize(vec3(-.78, .30, .52)))), ti = ru(k * 2.1 + 4.3) * .62 + ru(k * 5.3 + 9.0) * .38, nu = ru(k * vec2(2.6, 5.4) + 1.7) * .55 + ru(k * vec2(8.0, 14.0)) * .45; vec3 t = mix(vec3(.025, .17, .60), vec3(.20, .33, .11), smoothstep(.53, .60, ti)); t = mix(t, vec3(.95, .97, 1.0), smoothstep(.50, .70, nu)); t += vec3(.08, .28, .75) * pow(1.0 - n.z, 2.2); c = t * l * 2.1 + vec3(.004, .009, .022); }
  else c += vec3(.08, .26, .80) * exp(-(sqrt(r2) - 1.0) * 16.0) * smoothstep(-.4, .9, -k.x) * .8;
  for (int i = 0; i < 3; i++) { float f = float(i); vec2 h = loma(q.x + f * 3.1, 2.0 + f * 5.0, 1.7 + f * .9); float y = .47 - f * .115 + h.x * (.17 - f * .035), sol = clamp(.56 + h.y * .34 + relieve(q * vec2(5.0, 7.5) + f * 9.0), .02, 1.0); c = mix(c, vec3(.80, .79, .77) * (.18 + .82 * sol) * (1.05 - .12 * f), smoothstep(y + .004, y - .004, q.y)); }
  float su = smoothstep(.27, .262, q.y); if (su > 0.0) { float d = .10 / (.34 - q.y); vec2 g = vec2((q.x + .1) * d * 5.0, d * 9.0); float m = ru(g * .9) * .6 + ru(g * 3.1) * .4; vec3 s = vec3(.80, .785, .76) * (.62 + .5 * m); for (int i = 0; i < 7; i++) { float f = float(i); vec2 o = vec2(-1.25 + f * .41 + .12 * az(vec2(f, 1.0)), .215 - .20 * az(vec2(f, 8.0))); float r = .035 + .075 * az(vec2(f, 3.0)); vec2 w = (q - o) / vec2(r, r * .30); float l = length(w); s = mix(s, vec3(.05, .052, .06), smoothstep(1.0, .82, l) * smoothstep(.55, -.55, w.x)); s = mix(s, vec3(1.15, 1.12, 1.06), smoothstep(.16, .0, abs(l - 1.02)) * smoothstep(-.2, .7, w.x)); } c = mix(c, s, su); }
  return c;
}
vec3 marte(vec2 q) {
  vec3 c = mix(vec3(1.05, .74, .50), vec3(.62, .44, .34), smoothstep(.35, 1.1, q.y)); float r = length((q - vec2(-.9, .86)) * vec2(1.0, 1.0)); c += vec3(.55, .72, 1.0) * (exp(-r * 6.0) * .55 + smoothstep(.030, .024, r) * 5.0);
  for (int i = 0; i < 3; i++) { float f = float(i); vec2 h = loma(q.x + f * 2.3 + 1.0, 11.0 + f * 5.0, 1.2 + f * 1.1); float y = .50 - f * .12 + h.x * (.15 - f * .03), sol = clamp(.58 + h.y * .28 + relieve(q * vec2(4.6, 7.0) + f * 5.0) * .8, .08, 1.0); c = mix(c, mix(vec3(.86, .44, .24), vec3(.95, .64, .44), .65 - f * .3) * (.30 + .75 * sol), smoothstep(y + .005, y - .005, q.y)); }
  float su = smoothstep(.27, .262, q.y); if (su > 0.0) { float d = .10 / (.34 - q.y); vec2 g = vec2(q.x * d * 4.0, d * 8.0); vec3 s = vec3(.80, .40, .22) * (.55 + .55 * (.5 + .5 * sin(g.y * 7.0 + 2.5 * ru(g))) * .5 + .4 * ru(g * 2.7)); for (int i = 0; i < 9; i++) { float f = float(i); vec2 o = vec2(-1.3 + f * .32 + .1 * az(vec2(f, 2.0)), .23 - .22 * az(vec2(f, 6.0))); float l = length((q - o) / vec2(.022 + .035 * az(vec2(f, 4.0)), .016 + .02 * az(vec2(f, 5.0)))); s = mix(s, q.x < o.x ? vec3(.92, .52, .32) : vec3(.20, .09, .06), smoothstep(1.0, .8, l)); } c = mix(c, s, su); }
  return c;
}
/* un laboratorio cerrado: paneles, ventana corrida de esquinas redondas, tiras de luz y gabinetes con sus foquitos */
vec3 habitat(vec3 p, vec3 d, vec3 t3, float t) {
  bool rojo = uMundo == 3; vec3 tira = rojo ? vec3(4.4, 4.0, 3.5) : vec3(4.0, 4.4, 5.0), c = mix(rojo ? vec3(.17, .145, .14) : vec3(.13, .15, .19), rojo ? vec3(.46, .40, .37) : vec3(.42, .47, .55), smoothstep(-.7, 1.5, p.y));
  if (t == t3.z && d.z < 0.0) {
    vec2 q = p.xy; float ju = min(min(abs(q.y - 1.31), abs(q.y + .16)), abs(fract(q.x / .62 + .13) - .5) * .62); c *= mix(.42, 1.0, smoothstep(.002, .014, ju));
    float v = min(rb(q, vec2(-1.62, .02), vec2(-.10, 1.12), .15), rb(q, vec2(.04, .02), vec2(1.60, 1.12), .15)); c = mix(c, vec3(.045, .052, .068), smoothstep(.075, .068, v)); c = mix(c, vec3(.62, .68, .76), smoothstep(.014, .0, abs(v - .060)) * .8); c = mix(c, uMundo == 2 ? luna(q) : marte(q), smoothstep(.004, -.004, v));
    c = mix(c, tira, caja(q, vec2(-1.55, 1.225), vec2(1.55, 1.262), .006)); c = mix(c, vec3(.06, .07, .09), smoothstep(-.20, -.24, q.y)); vec2 fo = vec2(fract(q.x / .11), q.y); float f0 = az(vec2(floor(q.x / .11), 5.0)); if (f0 > .55) c = mix(c, (f0 > .85 ? vec3(2.4, 1.1, .25) : vec3(.25, 1.9, 1.6)), caja(fo, vec2(.40, -.115), vec2(.62, -.092), .004));
  } else if (t == t3.x && d.x < 0.0) {      // de aquí entra el sol: abajo el suelo iluminado, arriba el cielo negro (o polvoso)
    vec2 q = p.zy; float v = min(rb(q, vec2(-1.45, .05), vec2(.20, 1.30), .16), rb(q, vec2(.36, .05), vec2(2.1, 1.30), .16)); vec3 o = rojo ? mix(vec3(3.0, 1.7, 1.0), vec3(2.3, 1.7, 1.25), smoothstep(.40, .62, q.y)) : mix(vec3(3.7, 3.6, 3.45), vec3(.01, .012, .02), smoothstep(.46, .50, q.y + .07 * ru(vec2(q.x * 4.0, 1.0)))); c = mix(c * .8, vec3(.05, .055, .07), smoothstep(.07, .062, v)); c = mix(c, o, smoothstep(.004, -.004, v));
  } else if (t == t3.x) { c = mix(c * .5, vec3(.050, .058, .078), caja(p.zy, vec2(-1.4, -.9), vec2(1.3, 1.25), .01)); vec2 g = vec2(fract((p.z + 1.4) / .30), fract((p.y + .9) / .27)), id = vec2(floor((p.z + 1.4) / .30), floor((p.y + .9) / .27)); float en = step(p.z, 1.3) * step(p.y, 1.25); c = mix(c, vec3(.20, .225, .27), caja(g, vec2(.06, .08), vec2(.94, .92), .02) * en); float a = az(id); c = mix(c, a > .7 ? vec3(.3, 1.6, 1.5) : a > .5 ? vec3(1.9, 1.0, .3) : vec3(.5, .6, .8), caja(g, vec2(.14, .72), vec2(.14 + .4 * a, .80), .01) * en * step(.3, a));
  } else if (t == t3.z) { c *= .55; float e = length((p.xy - vec2(.2, .25)) * vec2(1.0, .92)); c = mix(c, vec3(.16, .18, .22), smoothstep(.62, .61, e)); c = mix(c, vec3(.46, .50, .57), smoothstep(.03, .0, abs(e - .55))); c = mix(c, tira * .55, caja(p.xy, vec2(-1.9, 1.20), vec2(1.9, 1.26), .01));
  } else if (d.y > 0.0) { c = rojo ? vec3(.40, .35, .32) : vec3(.36, .41, .48); c *= mix(.5, 1.0, smoothstep(.0, .02, abs(fract(p.x / .8) - .5) * .8)); for (int i = 0; i < 3; i++) { float z = -.95 + float(i) * .95; c = mix(c, tira * 1.15, caja(p.xz, vec2(-1.7, z - .055), vec2(1.7, z + .055), .01)); }
  } else c = vec3(.055, .062, .078);
  if (d.y < 0.0) { vec3 m = d * (-.13 / d.y); c = mix(c, rojo ? vec3(.33, .27, .24) : vec3(.27, .30, .36), step(abs(m.x), .95) * step(-.42, m.z) * step(m.z, 1.0)); }
  return c;
}
void main() {
  vec2 q = v; ${CARA}
  vec3 a = vec3(-2.4, -.95, -1.7), b = vec3(2.4, 1.75, 2.6), t3 = max((a - 1e-4) / d, (b + 1e-4) / d); float t = min(t3.x, min(t3.y, t3.z)); vec3 p = d * t;
  if (uMundo > 1) { o = vec4(habitat(p, d, t3, t) * uEscala, 1.0); return; }
  vec3 pared = mix(vec3(.40, .49, .61), vec3(.74, .82, .92), smoothstep(-.6, 1.5, p.y)); pared *= 1.0 + .35 * exp(-dot(p - vec3(-2.0, 1.0, -1.2), p - vec3(-2.0, 1.0, -1.2)) * .5); vec3 c = pared;
  float zoc = smoothstep(-.32, -.36, p.y); vec3 mueble = vec3(.055, .075, .115);
  if (t == t3.z && d.z < 0.0) {                                                  // pared del frente
    c = mix(c, c * .62, caja(p.xy, vec2(-.83, .06), vec2(-.21, .92), .05)); c = mix(c, vec3(.93, .96, 1.0), caja(p.xy, vec2(-.80, .10), vec2(-.24, .94), .004));
    float vi = caja(p.xy, vec2(-.775, .13), vec2(-.53, .915), .003) + caja(p.xy, vec2(-.51, .13), vec2(-.265, .915), .003); c = mix(c, patio((p.xy - vec2(-.775, .13)) / vec2(.51, .785)), min(vi, 1.0)); c = mix(c, vec3(.93, .96, 1.0), caja(p.xy, vec2(-.775, .60), vec2(-.265, .615), .003));
    c = mix(c, c * .7, caja(p.xy, vec2(.02, .24), vec2(.27, .47), .03)); c = mix(c, vec3(.92, .95, .99), caja(p.xy, vec2(.0, .27), vec2(.24, .49), .004)); vec2 m = abs(p.xy - vec2(.12, .38)); c = mix(c, vec3(.08, .46, .28), step(max(min(m.x, m.y) - .018, max(m.x, m.y) - .055), 0.0));
    c = mix(c, vec3(.95, .97, 1.0), caja(p.xy, vec2(.48, .22), vec2(.92, .80), .004)); c = mix(c, vec3(.33, .35, .85), caja(p.xy, vec2(.51, .64), vec2(.89, .75), .004)); c = mix(c, vec3(.16, .62, .60), caja(p.xy, vec2(.51, .50), vec2(.70, .62), .004)); c = mix(c, vec3(.95, .52, .30), caja(p.xy, vec2(.72, .50), vec2(.89, .62), .004)); c = mix(c, vec3(.72, .78, .86), caja(p.xy, vec2(.51, .27), vec2(.89, .46), .004) * step(.5, fract(p.y * 26.0)));
    c = mix(c, vec3(.62, .69, .78), caja(p.xy, vec2(-1.75, .30), vec2(-.95, .33), .004)); for (int i = 0; i < 5; i++) { float x = -1.66 + float(i) * .15, al = .10 + .07 * az(vec2(float(i), 3.0)); vec3 k = i == 0 ? vec3(.12, .62, .58) : i == 1 ? vec3(.95, .60, .22) : i == 2 ? vec3(.86, .90, .95) : i == 3 ? vec3(.30, .38, .88) : vec3(.92, .36, .28); c = mix(c, k, caja(p.xy, vec2(x, .33), vec2(x + .085, .33 + al), .006)); }
    c = mix(c, mueble * 2.4, zoc * .8);
  } else if (t == t3.x && d.x < 0.0) {                                             // izquierda: el ventanal, de donde viene el sol
    float vi = 0.0; for (int i = 0; i < 3; i++) for (int j = 0; j < 2; j++) vi += caja(p.zy, vec2(-1.25 + float(i) * .78, .10 + float(j) * .68), vec2(-.53 + float(i) * .78, .73 + float(j) * .68), .006); vi = min(vi, 1.0);
    c = mix(c, mix(vec3(5.6, 6.0, 6.6) * (.72 + .28 * smoothstep(.1, 1.4, p.y)), vec3(.10, .17, .34), uNoche), vi); c = mix(c, mueble, zoc);
  } else if (t == t3.x) {                                                          // derecha: anaqueles oscuros con frascos y una puerta
    c = mix(c * .55, mueble, caja(p.zy, vec2(-1.3, -.9), vec2(.9, 1.15), .01)); for (int i = 0; i < 3; i++) { float y = -.1 + float(i) * .42; c = mix(c, vec3(.46, .54, .64), caja(p.zy, vec2(-1.22, y), vec2(.82, y + .035), .004)); float k = floor((p.z + 1.2) / .17), f = fract((p.z + 1.2) / .17); float al = .12 + .16 * az(vec2(k, float(i))); if (az(vec2(k, float(i) + 7.0)) > .25) c = mix(c, mix(vec3(.75, .84, .92), vec3(az(vec2(k, 1.0)), az(vec2(k, 2.0)) * .8, az(vec2(k, 5.0))), .45), caja(vec2(f, p.y), vec2(.18, y + .035), vec2(.80, y + .035 + al), .01) * step(p.z, .82)); }
  } else if (t == t3.z) {                                                          // atrás: ventana alta, pizarrón y muebles oscuros
    c *= .72; c = mix(c, vec3(.05, .16, .13), caja(p.xy, vec2(-.95, -.05), vec2(.95, .72), .01)); c = mix(c, mix(vec3(3.2, 3.5, 3.9), vec3(.05, .08, .16), uNoche), caja(p.xy, vec2(-1.9, .98), vec2(1.9, 1.42), .01) * step(.06, fract(p.x * 1.6))); c = mix(c, mueble * .8, smoothstep(-.12, -.16, p.y));
  } else if (d.y > 0.0) {                                                          // techo con sus dos lámparas
    c = vec3(.80, .87, .95); float la = caja(p.xz, vec2(-1.45, -.95), vec2(-.35, -.55), .01) + caja(p.xz, vec2(-1.45, .75), vec2(-.35, 1.15), .01) + caja(p.xz, vec2(.45, -.95), vec2(1.55, -.55), .01) + caja(p.xz, vec2(.45, .75), vec2(1.55, 1.15), .01); c = mix(c, mix(vec3(4.6, 4.8, 5.0), vec3(.12, .15, .20), uNoche), min(la, 1.0));
  } else c = vec3(.10, .13, .18);
  if (d.y < 0.0) { vec3 m = d * (-.13 / d.y); float me = step(abs(m.x), .95) * step(-.42, m.z) * step(m.z, 1.0); vec2 h = vec2(m.x * .86 + m.z * .5, m.z * .92 - m.x * .34); float so = caja(h, vec2(-.30, -.14), vec2(-.02, .10), .02) + caja(h, vec2(.012, -.14), vec2(.30, .10), .02); c = mix(c, vec3(.30, .38, .47) * (1.0 + so * .7), me); }
  if (uNoche > .5) { float l = dot(c, vec3(.3, .59, .11)); vec3 n = c * vec3(.085, .12, .21); c = (t == t3.x && d.x < 0.0) || l < .2 ? max(n, min(c, vec3(.5))) : (l > 1.0 && c.b > .9 && t == t3.z ? n : n); c = mix(c, patio((p.xy - vec2(-.775, .13)) / vec2(.51, .785)) * 1.2, t == t3.z && d.z < 0.0 ? min(caja(p.xy, vec2(-.775, .13), vec2(-.53, .915), .003) + caja(p.xy, vec2(-.51, .13), vec2(-.265, .915), .003), 1.0) : 0.0); }
  o = vec4(c * uEscala, 1.0);
}`;
/** mundo: 0 día · 1 noche · 2 Luna · 3 Marte */
export function pintarCuarto(renderer, tam = 256, mundo = 0) {
  const gl = renderer.getContext(), medio = !!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float")), escala = medio ? 1 : 0.15;
  const rt = new THREE.WebGLCubeRenderTarget(tam, { type: medio ? THREE.HalfFloatType : THREE.UnsignedByteType, format: THREE.RGBAFormat, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: "out vec2 v; void main() { v = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }", fragmentShader: FS, depthTest: false, depthWrite: false, uniforms: { uCara: { value: 0 }, uMundo: { value: mundo }, uNoche: { value: mundo === 1 ? 1 : 0 }, uEscala: { value: escala } } });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), antes = renderer.getRenderTarget(); q.frustumCulled = false;
  for (let k = 0; k < 6; k++) { m.uniforms.uCara.value = k; rt.texture.generateMipmaps = k === 5; renderer.setRenderTarget(rt, k); renderer.render(q, cam); }
  renderer.setRenderTarget(antes); m.dispose(); q.geometry.dispose();
  return { rt, textura: rt.texture, escala: 1 / escala, soltar: () => rt.dispose() };
}
/** El cuarto como imagen redonda (equirrectangular), para una estación. Se pasa a un cubo una sola vez, con el desenfoque que se pida: abre es el radio, en radianes.
 *  tope: cuánta luz vale lo más blanco de la imagen. terminada: la imagen ya trae sus colores finales (el cuarto de Diseño); se deshace el tono del motor para que en pantalla salgan iguales, y tope solo la sube o la baja. reflejo: además le pone la mesa y la lámpara, que en la imagen no van porque se dibujan en vivo; es lo que reflejan el metal y el vidrio */
export function cuboDeFoto(renderer, foto, { tam = 256, abre = 0, tope = 4, reflejo = null, terminada = false } = {}) {
  const gl = renderer.getContext(), medio = !!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float")), escala = medio ? 1 : .25;
  const rt = new THREE.WebGLCubeRenderTarget(tam, { type: medio ? THREE.HalfFloatType : THREE.UnsignedByteType, format: THREE.RGBAFormat, generateMipmaps: !!reflejo, minFilter: reflejo ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: "out vec2 v; void main() { v = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }", depthTest: false, depthWrite: false, uniforms: { uCara: { value: 0 }, t: { value: foto }, uAbre: { value: abre }, uTope: { value: tope }, uEscala: { value: escala }, uFirme: { value: new THREE.Vector4(...(reflejo?.firme ?? [0, 0, 0, 0])) }, uMesa: { value: new THREE.Color(reflejo?.mesa ?? 0) }, uLampara: { value: new THREE.Vector4(...(reflejo?.lampara ?? [0, 0, 0, 0])) } },
    fragmentShader: `precision highp float; in vec2 v; uniform int uCara; uniform sampler2D t; uniform float uAbre, uTope, uEscala; uniform vec4 uFirme, uLampara; uniform vec3 uMesa; layout(location = 0) out vec4 o;
vec3 lee(vec3 d) { vec2 u = vec2(atan(d.x, -d.z) / 6.2831853 + .5, asin(clamp(d.y, -1.0, 1.0)) / 3.1415927 + .5); vec3 s = textureLod(t, u, 0.0).rgb; ${terminada ? "vec3 y = mix(s / 12.92, pow((s + .055) / 1.055, vec3(2.4)), step(vec3(.04045), s)); return mix(y, .70 - .30 * log(max(1.0 - (y - .70) / .30, vec3(.004))), step(vec3(.70), y)) * uTope;" : "return pow(s, vec3(2.2)) * uTope;"} }
void main() { vec2 q = v; ${CARA} d = normalize(d); vec3 c;
  if (uAbre > 0.0) { vec3 a = normalize(cross(abs(d.y) < .9 ? vec3(0, 1, 0) : vec3(1, 0, 0), d)), b = cross(d, a); c = vec3(0.0); for (int i = 0; i < 48; i++) { float r = sqrt((float(i) + .5) / 48.0) * uAbre, k = float(i) * 2.3999632; c += min(lee(normalize(d + (a * cos(k) + b * sin(k)) * r)), vec3(2.2)); } c /= 48.0; } else c = lee(d);
  if (uLampara.w > 0.0) {      /* visto desde la balanza: la mesa abajo, y arriba el foco redondo de la lámpara */
    if (d.y < 0.0) { vec2 p = d.xz * (-.10 / d.y), s = smoothstep(uFirme.xz - .02, uFirme.xz + .02, p) * (1.0 - smoothstep(uFirme.yw - .02, uFirme.yw + .02, p)); c = mix(c, uMesa * .95, s.x * s.y); }
    if (d.y > 0.0) { vec2 p = d.xz * ((uLampara.y - .08) / d.y) - uLampara.xz; float l = length(p); c = mix(c, vec3(1.05, .72, .12), 1.0 - smoothstep(uLampara.w * 1.18, uLampara.w * 1.24, l)); c = mix(c, vec3(6.0, 5.9, 5.7), 1.0 - smoothstep(uLampara.w * .90, uLampara.w, l)); } }
  o = vec4(c * uEscala, 1.0); }` });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), antes = renderer.getRenderTarget(); q.frustumCulled = false;
  for (let k = 0; k < 6; k++) { m.uniforms.uCara.value = k; rt.texture.generateMipmaps = !!reflejo && k === 5; renderer.setRenderTarget(rt, k); renderer.render(q, cam); }
  renderer.setRenderTarget(antes); m.dispose(); q.geometry.dispose(); return { rt, textura: rt.texture, escala: 1 / escala, soltar: () => rt.dispose() };
}
/** El fondo ya desenfocado, hecho una sola vez. Antes cada cuadro lo desenfocaba con pocas muestras y al quedarse quieto con muchas: por eso «respiraba».
 *  Ahora la cámara en movimiento y la imagen fina leen la misma imagen, y además cuesta una sola lectura */
export function hornearFondo(renderer, cuarto, { lod = 1, abre = .028, tam = 256 } = {}) {
  const rt = new THREE.WebGLCubeRenderTarget(tam, { type: cuarto.rt.texture.type, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: "out vec2 v; void main() { v = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }", depthTest: false, depthWrite: false, uniforms: { uCara: { value: 0 }, t: { value: cuarto.textura }, uLod: { value: lod }, uAbre: { value: abre }, uTope: { value: 1.5 / cuarto.escala } },
    fragmentShader: `precision highp float; precision highp samplerCube; in vec2 v; uniform int uCara; uniform samplerCube t; uniform float uLod, uAbre, uTope; layout(location = 0) out vec4 o; 
void main() { vec2 q = v; ${CARA} d = normalize(d); vec3 a = normalize(cross(abs(d.y) < .9 ? vec3(0, 1, 0) : vec3(1, 0, 0), d)), b = cross(d, a), c = vec3(0.0); for (int i = 0; i < 64; i++) { float r = sqrt((float(i) + .5) / 64.0) * uAbre, k = float(i) * 2.3999632; c += min(textureLod(t, normalize(d + (a * cos(k) + b * sin(k)) * r), uLod).rgb, vec3(uTope)); } o = vec4(c / 64.0, 1.0); }` });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), antes = renderer.getRenderTarget(); q.frustumCulled = false;
  for (let k = 0; k < 6; k++) { m.uniforms.uCara.value = k; renderer.setRenderTarget(rt, k); renderer.render(q, cam); }
  renderer.setRenderTarget(antes); m.dispose(); q.geometry.dispose(); return rt;
}
/** Pinceladas: una textura que se repite. r mancha alargada · g grano · b velo grande · a rayitas. Hecha aquí mismo: 0 KB */
export function pintarPincel(tam = 256) {
  let s = 12345; const az = () => ((s = (s * 16807) % 2147483647) / 2147483647), red = (nx, ny) => { const t = Float32Array.from({ length: nx * ny }, az); return (x, y) => { const X = x * nx, Y = y * ny, i = Math.floor(X), j = Math.floor(Y), f = X - i, g = Y - j, u = f * f * (3 - 2 * f), w = g * g * (3 - 2 * g), a = (p, q) => t[((q % ny) + ny) % ny * nx + ((p % nx) + nx) % nx]; return (a(i, j) * (1 - u) + a(i + 1, j) * u) * (1 - w) + (a(i, j + 1) * (1 - u) + a(i + 1, j + 1) * u) * w; }; };
  const A = [red(4, 9), red(9, 21), red(21, 52)], G = red(tam / 2, tam / 2), G2 = red(64, 64), V = [red(2, 2), red(5, 4)], L = [red(1, 64), red(2, 160)], d = new Uint8Array(tam * tam * 4);
  for (let y = 0; y < tam; y++) for (let x = 0; x < tam; x++) { const u = x / tam, v = y / tam, k = (y * tam + x) * 4, t = u + 0.06 * (V[0](u, v) - 0.5); d[k] = 255 * Math.min(1, Math.max(0, (A[0](t, v) * 0.5 + A[1](t, v) * 0.32 + A[2](t, v) * 0.18 - 0.5) * 1.9 + 0.5)); d[k + 1] = 255 * (G(u, v) * 0.6 + G2(u, v) * 0.4); d[k + 2] = 255 * (V[0](u, v) * 0.6 + V[1](u, v) * 0.4); d[k + 3] = 255 * (L[0](u, v) * 0.55 + L[1](u, v) * 0.45); }
  const t = new THREE.DataTexture(d, tam, tam, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t;
}
