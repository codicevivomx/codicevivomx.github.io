// Cómo se ven los alumnos: figura hecha a mano (la textura A que eligió Gato; las otras dos quedaron en df31c0b1). Piel mate, suéter tejido, mezclilla, bata de tela y cabello en hebras.
// Pide alumnos-textura.glb y alumnos-cabello.glb (generador con ASPECTOS=1), que traen qué pieza de tela es cada parte y cómo corre cada mechón.
// Los tejidos salen de una sola textura (detalles.js) y se colocan en la posición de reposo: no resbalan al moverse. El sombreador se queda corto a propósito: así abre rápido.
import * as THREE from "three";
import { CIERRA, ASIENTO } from "./bata.js";
import { crearDetalles } from "./detalles.js";

const COMUN = /* glsl */ `
varying vec3 vP, vT; varying vec4 vC; varying vec2 vH;
uniform vec3 uPaleta[11], uIris, uSolV, uSolC, uCapa[8]; uniform vec4 uOjos, uCejas, uBoca, uRasgos; uniform vec2 uGesto, uManga, uPecas[11]; uniform highp sampler2DArray uDetalle;
uniform vec3 uFilo[4];
float se(float a, float b, float x) { return smoothstep(a, b, x); }
// ---- la orilla del cabello, pintada en la piel con hebras cortas: la malla sola se veía mordida. Son los mismos óvalos de cabello.mjs
float ovalo(vec3 p, vec3 c, vec3 r) { vec3 q = (p - c) / r; float k = length(q); return k * (k - 1.) / length(q / r); }
float orilla(vec3 p, float w) {
  vec3 q = (p - vec3(0., .79, -.014)) / vec3(.176, .162, .168); float cara = ovalo(p, vec3(0., uFilo[0].y, .165), uFilo[1]), casco = (uFilo[0].x - length(q)) * .165, nuca = ovalo(p, vec3(0., uFilo[2].xy), uFilo[3]);
  float h = textureLod(uDetalle, vec3(atan(p.y - uFilo[0].y, p.x) * 3.2, cara * 5. , 6.), max(0., log2(w / .0004))).b; return se(-.0012 - w, .0012 + w, min(min(cara + .0045, nuca + .004), casco + .0025) - .0055 * h);
}

// ---- por dónde corre la tela: x, la vuelta alrededor del cuerpo, la manga o la pierna (de -.5 a .5) · y, a lo largo · z, cuánto mide la vuelta, en alturas de alumno
vec3 enTela(int parte, int tela, vec3 p) {
  vec3 R = vec3(atan(p.x, p.z) * .15915, p.y, parte == 0 ? .90 : .6786), q = vec3(abs(p.x), p.yz);
  if (tela == 1 || tela == 4 || ((parte == 3 || parte == 0) && q.x > .13 && p.y < .6)) {
    vec3 H = vec3(.094, .562, -.004), A = vec3(.5, -.866, 0.), K = H + A * .132, B = normalize(vec3(.36, -.9, .24)); bool alto = dot(q - K, A + B) < 0.;
    vec3 e = alto ? A : B, o = alto ? H : K, r = q - o; float t = dot(r, e); r -= e * t; vec3 a = normalize(cross(e, vec3(0., 0., 1.))), b = cross(e, a);
    R = vec3(atan(dot(r, a), dot(r, b)) * .15915, alto ? t : t + .132, .2765);
  } else if (parte == 4 || parte == 9 || parte == 5) R = vec3(atan(q.z - .002, q.x - .055) * .15915, p.y, .289);
  return R;
}
float puntada(float largo, float d, float w) { return (1. - se(.0009, .0009 + w * 1.2, abs(d))) * se(.0, .12, abs(fract(largo / .0105) - .5) * -1. + .33) * clamp(.0011 / w, .22, 1.); }

// ---- la cara: los mismos números que ya mueve la actuación, con volumen en vez de línea de tinta. aa y medidas en cm de la cabeza
struct Cara { vec3 c; float ojo, h; };
void unOjo(inout Cara R, float x, float y, float l, float aa, float cierre, float ceja, vec3 pelo) {
  float ex = (x - l * 5.55) * l, ey = y - 1.35, fe = uGesto.x, el = ex * ex / 7.4 + ey * ey / 11.2, abajo = mix(-2.75 + .1 * ex * ex, .9 - .2 * ex * ex, fe);
  float arriba = mix(2.9 - .13 * ex * ex + uCejas.z * ex * .5, mix(-1.5 + .16 * ex * ex, abajo, fe) - .1, cierre); abajo = max(abajo, mix(-9., arriba, se(.75, 1., cierre)));
  float s = min(-(sqrt(el) - 1.) * 2.8, min(arriba - ey, ey - abajo) + max(0., (abajo - arriba) * .5)); if (abs(ex) > 4.6 || abs(ey) > 6.5) return;
  float b = aa + .05, alto = se(-.6, 1., ey - (arriba + abajo) * .5 + max(0., abajo - arriba)), marco = step(abs(ex), 3.7);
  R.c *= mix(vec3(1.), vec3(.74, .60, .60), exp(-pow(max(-s, 0.) / 1.05, 2.)) * .85 * se(4.4, 3., abs(ex)));                                // la cuenca
  R.h += .0034 * exp(-pow((s + .62) / .42, 2.)) * mix(.45, 1., alto);                                                          // el borde del párpado
  float g = mix(.13, .60, max(alto, cierre)); vec3 pestana = pelo * .22 + vec3(.012, .008, .010); R.c = mix(R.c, pestana, se(-b, b, s + g) * marco * mix(.72, 1., alto));
  if (uRasgos.x > .5) for (int k = 0; k < 3; k++) { float f = float(k); vec2 q = vec2(ex - 1.75 - f * .62, ey - min(arriba + .2 - f * .42 * (1. - cierre), 1.9 - f * .55 - cierre * 2.6)), d = normalize(vec2(.55 + f * .24, (.95 - f * .28) * (1. - cierre * 1.5))); float t = clamp(dot(q, d) / 1.15, 0., 1.); R.c = mix(R.c, pestana, se(-b, b, .27 * (1. - t * .85) - length(q - d * t * 1.15))); }
  float v = se(-b, b, s - .06) * marco;
  vec3 blanco = vec3(.80, .83, .87) * (1. - .30 * el) * mix(1., .52, se(1.5, .15, min(arriba, 3.2 - .3 * ex * ex) - ey)); R.c = mix(R.c, blanco, v);
  float ix = ex - uOjos.x * l, iy = ey - uOjos.y, r = sqrt(ix * ix + iy * iy * .84), an = atan(iy, ix), fib = .66 + .66 * textureLod(uDetalle, vec3(an * .31831, r * .11 + l * .3, 6.), max(0., log2(aa / .024))).b; float claro = se(.9, -1.7, iy);
  vec3 iris = uIris * (.55 + 1.55 * claro) * fib; iris = mix(iris, uIris * .16, se(1.62, 2.1, r)); iris = mix(iris, vec3(.010, .008, .012), 1. - se(1.02 - b, 1.22 + b, r)); iris *= mix(1., .45, se(1.6, .3, arriba - ey));
  R.c = mix(R.c, iris, v * (1. - se(2.12 - b, 2.12 + b, r)));
  vec2 q = vec2(x - l * 5.55 - uOjos.x + .74, iy - .92); float luz = 1. - se(-.10 - b, .10 + b, length(max(abs(q) - vec2(.26, .36), 0.)) - .30); luz = max(luz, .55 * (1. - se(.20 - b, .30 + b, length(q - vec2(1.45, -1.75))))); R.c = mix(R.c, vec3(1.3), v * luz);
  R.ojo = max(R.ojo, v); R.h = mix(R.h, .010 * sqrt(max(0., 1. - el * .8)), v);
  R.c *= 1. - .30 * exp(-pow((ey - arriba - 1.35) / .20, 2.)) * se(3.2, 1.8, abs(ex)) * (1. - cierre) * (1. - v);                          // el pliegue de arriba
  float cx = ex + .1, cy = y - 6.1 - ceja - uCejas.z * cx * .9 + .085 * cx * cx, pelos = textureLod(uDetalle, vec3(cx * .115 + cy * .085, cy * .05 + l * .3, 6.), max(0., log2(aa / .030))).b * 1.5; float an2 = .74 * sqrt(max(0., 1. - cx * cx / 8.4)), punta = se(8.6, 6.4, cx * cx); R.c = mix(R.c, pelo * (.55 + .6 * pelos), se(-b - .22, b + .10, an2 - abs(cy) - .30 * pelos) * .95 * punta); R.h += .0016 * se(-.2, .2, an2 - abs(cy)) * pelos * punta;
}
Cara rostro(vec3 p, vec3 piel, vec3 pelo, float aa) {
  Cara R; R.c = piel; R.ojo = 0.; R.h = 0.; float x = p.x * 100., y = (p.y - .735) * 100., f = se(.02, .06, p.z); if (f <= 0.) return R;
  vec3 rubor = piel * vec3(1.05, .68, .66);
  float lado = x < 0. ? -1. : 1., d = length(vec2((x - lado * 8.4) / 3.1, (y + 2.9) / 2.2)); R.c = mix(R.c, rubor, f * .52 * exp(-d * d));
  R.c = mix(R.c, rubor, f * .30 * exp(-dot(vec2(x / 1.7, (y + 1.3) / 1.2), vec2(x / 1.7, (y + 1.3) / 1.2)))); R.c *= 1. - f * .30 * exp(-dot(vec2(x / 1.3, (y + 2.75) / .42), vec2(x / 1.3, (y + 2.75) / .42)));
  if (uRasgos.y > .5) for (int k = 0; k < 11; k++) R.c = mix(R.c, piel * vec3(.62, .42, .34), f * .55 * (1. - se(.12, .30 + aa, length(vec2(x, y) - uPecas[k]))));
  unOjo(R, x, y, lado, aa, lado > 0. ? uOjos.z : uOjos.w, lado > 0. ? uCejas.x : uCejas.y, pelo);
  float u = (x - uCejas.w) / uBoca.x, u2 = min(u * u, 1.), r = sqrt(1. - u2), yy = y + 5.1, red = uBoca.w, ab = uBoca.y, cu = uBoca.z, b = aa + .06;
  float arr = cu * (u2 - .45) + red * ab * .5 * r, aba = cu * (u2 - .45) - ab * r * (1. - .5 * red), ori = (1. - abs(u)) * uBoca.x, s = min(min(arr - yy, yy - aba), ori);
  R.c = mix(R.c, piel * vec3(.95, .56, .52), f * .55 * exp(-pow(max(-s - .1, 0.) / .55, 2.)) * se(1.25, .9, abs(u)));                             // los labios
  R.h += .0014 * exp(-pow((s + .55) / .35, 2.)) * se(1.2, .8, abs(u));
  R.c = mix(R.c, piel * vec3(.26, .11, .11), f * se(-b, b, min(s, ori) + .20 * se(-.3, .6, ori)) * step(abs(u), 1.06)); float v = f * se(-b, b, s) * se(.15, .4, ab);
  R.c = mix(R.c, vec3(.13, .018, .028), v); float ly = (yy - aba - .1) / (ab * .42 + .01), lx = (x - uCejas.w) / (uBoca.x * .72); R.c = mix(R.c, vec3(.62, .13, .13), v * se(-b, b, (1. - length(vec2(lx, ly))) * .8)); R.c = mix(R.c, vec3(1.08, 1.04, .98), v * se(1.2, 1.8, ab) * se(.95, .55, red) * se(-b, b, yy - (cu * (u2 * .75 - .45) - .62)));
  return R;
}

struct Pinta { vec3 c; float rug, pelusa, ojo, brillo; };
/** El relieve: pend, cuánto se inclina a lo ancho y a lo largo · a, b: cómo cambia el lugar en la tela de un punto de la pantalla al de junto */
vec3 inclina(vec3 n, vec2 pend, vec2 a, vec2 b, float cara) { vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition), p1 = cross(q1, n), p0 = cross(n, q0), T = p1 * a.x + p0 * b.x, B = p1 * a.y + p0 * b.y; float d = max(dot(T, T), dot(B, B)); return d == 0. ? n : normalize(n - (T * pend.x + B * pend.y) * (cara / sqrt(d))); }
/** El de la cara es liso: se mide con su propia altura */
vec3 abulta(vec3 n, float h, float cara) { vec3 a = dFdx(-vViewPosition), b = dFdy(-vViewPosition), r1 = cross(b, n), r2 = cross(n, a); float d = dot(a, r1) * cara, lim = abs(d); vec3 g = sign(d) * (dFdx(h) * r1 + dFdy(h) * r2); float l = length(g); if (l > lim * 1.6) g *= lim * 1.6 / l; return normalize(lim * n - g); }
`;
const PINTA = /* glsl */ `
  int parte = int(vC.r * 255. / 16. + .5), tela = int(vC.b * 255. / 16. + .5); vec3 p = vP; float w = max(length(fwidth(vP)), 1e-5) * .75; bool boton = tela == 7;
  if (parte == 2 && tela == 1) { vec3 q = vec3(abs(p.x), p.yz), B = q - vec3(.094, .562, -.004); float t = max(dot(B, vec3(.5, -.866, 0.)), .132 + dot(B - vec3(.066, -.1143, 0.), vec3(.364, -.910, .243)) * step(.128, dot(B, vec3(.5, -.866, 0.)))); if (t > (p.x > 0. ? uManga.x : uManga.y) + .012) discard; }
  bool bajo = vH.y > 5.; vec2 disco = bajo ? vH - vec2(0., 10.) : vH; if (boton && length(disco) > 1.) discard;      // redondos de verdad, de tan cerca como sea
  // un mosaico del material y otro de nubes para que nada quede parejo. n: cuántos caben en la vuelta, siempre enteros: así no hay costura
  int capa = parte == 0 ? 0 : parte == 1 ? 6 : parte == 2 ? 1 : parte == 3 ? 2 : parte == 4 || parte == 9 ? 3 : parte == 10 ? 4 : 5; vec3 K = uCapa[capa], u; float n; vec2 t, mide = K.xy; bool raso = vC.b > .985;
  if (parte == 1) { u = vec3(atan(vH.y, vH.x) * .15915, vC.a * .30, .06); n = raso ? 15. : 1.; t = vec2(u.x * n + vC.b * 61., raso ? p.y * 5. : vC.a * 2.2 + vC.b * 37.); }
  else { u = enTela(parte, tela, p); n = max(1., floor(u.z / K.x + .5)); t = vec2(u.x * n, u.y / K.y); }
  vec2 a = dFdx(t), b = dFdy(t); a.x -= n * floor(a.x / n + .5); b.x -= n * floor(b.x / n + .5);
  float n2 = max(1., floor(u.z / .16 + .5)); vec2 r2 = vec2(n2 / n, mide.y / .16); vec4 d = textureGrad(uDetalle, vec3(t, float(capa)), a, b), g = textureGrad(uDetalle, vec3(u.x * n2, u.y / .16, 7.), a * r2, b * r2);
  vec2 pend = (d.rg * 2. - 1.) * K.z, onda = (g.rg * 2. - 1.) * uCapa[7].z / .16; float k = d.b;
  Pinta S; S.c = uPaleta[parte]; S.rug = .85; S.pelusa = 0.; S.ojo = 0.; S.brillo = 0.; float altoCara = 0., filo = 0.; vec3 base = S.c;
  if (parte == 0) { S.rug = .62; S.pelusa = .22; S.c *= .95 + .10 * g.b; if (p.y < .4) S.c = mix(S.c, S.c * vec3(1.08, .80, .76), .35 * se(.25, .20, p.y)); if (abs(p.x) > .152 && p.y > .6) S.c = mix(S.c, S.c * vec3(1.12, .72, .68), .5); if (p.y > .6) filo = orilla(p, w); }
  else if (parte == 1) { S.c = base * (.48 + .92 * k) * mix(.80, 1.16, vC.a) * (.86 + .28 * fract(vC.b * 53.)) + base.r * vec3(.07, .026, .008) * se(.55, .95, k); S.rug = .74; S.pelusa = .10; S.brillo = k * d.a; pend *= .8; }      // cada mechón con su tono, más claro a la punta
  else if (parte == 2) { S.c *= .90 + .34 * k + .12 * (g.b - .5); S.rug = .95; S.pelusa = .85; pend += onda * .0008; }
  else if (parte == 3) { S.c *= .80 + .40 * k; S.rug = .95; S.pelusa = .8; }
  else if (parte == 5) { S.c *= .84 + .22 * k; S.pelusa = .3; }
  else if (parte == 6) { S.rug = .55; S.c = base * vec3(.80, .84, .90); pend = vec2(0.); }
  else if (parte == 7) { S.c = base * vec3(.80, .84, .90) * (.75 + .3 * k); S.rug = .9; }
  else if (parte == 8) { S.rug = .32; pend = vec2(0.); }
  else if (parte == 10) { S.c *= .755 + .05 * k + .03 * (g.b - .5); S.rug = .88; S.pelusa = .45; pend = pend * .55 + onda * .0021; vec2 l = vec2(u.x * u.z, u.y); float q = tela == 4 ? puntada(l.x, l.y - .238, w) : tela == 6 ? puntada(l.x, p.y - .226, w) : tela == 5 ? puntada(p.x, p.y - .366, w) : 0.; S.c = mix(S.c, vec3(.42, .55, .74), q * .8); }
  else {      // mezclilla: diagonal azul y blanca, gastada en la rodilla, con doble costura a los lados
    float gasta = .45 * g.b + .55 * exp(-pow((p.y - .205) / .05, 2.)) * se(-.01, .05, p.z), x = u.x * u.z, q; S.c = mix(base * (.62 + .30 * k), base * 1.25 + vec3(.10, .12, .15), .16 * k + .16 * d.a + .38 * gasta); S.rug = .92; S.pelusa = .25;
    if (parte == 4) { x = abs(x); S.c *= (1. - .35 * se(.0024, .0, abs(x - .0085))) * mix(1., 1.08, se(.0085, .0065, x)); q = max(puntada(u.y, x - .0052, w), puntada(u.y + .004, x - .0024, w)); } else q = puntada(x, p.y - .096, w); S.c = mix(S.c, vec3(.80, .50, .20), q * .9); }
  vec2 da = a * mide, db = b * mide;
  if (boton) { float r = length(disco), hoyo = length(abs(disco) - vec2(.24)); S.c = vec3(.10, .16, .30) * (bajo ? .35 : 1.) * mix(.25, 1., se(.11, .17, hoyo)); S.rug = .3; S.pelusa = 0.; da = dFdx(disco); db = dFdy(disco); pend = bajo || r < .01 ? vec2(0.) : disco / r * (.55 * se(.62, .70, r) * se(.80, .72, r) - .9 * se(.86, 1., r)); }
#ifndef SUELTA
  if (parte == 0 && p.y > .6) { Cara R = rostro(p, base, uPaleta[1], max(w * 60., .02)); S.c = mix(S.c * R.c / base, R.c, R.ojo); S.ojo = R.ojo; S.rug = mix(S.rug, .12, R.ojo); S.pelusa *= 1. - R.ojo; pend *= 1. - R.ojo; altoCara = R.h * (1. - filo); S.c = mix(S.c, uPaleta[1] * (.62 + .5 * g.b), filo * (1. - R.ojo)); S.rug = mix(S.rug, .74, filo); }
#endif
`;
const PECAS = Array.from({ length: 11 }, (_, i) => { const az = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5; return s - Math.floor(s) - 0.5; }, x = az(i + 1) * 17; return new THREE.Vector2(x + Math.sign(x) * 1.6, -2.2 + az(i + 31) * 3); });

/** La orilla de cada peinado: [qué tanto cubre el casco, a qué altura va el óvalo de la cara], radios de ese óvalo, [altura y fondo de la nuca], sus radios. Los mismos números que cabello.mjs. */
const FILOS = Object.fromEntries(Object.entries({ trenza: [0.955, 0.682, 0, 0.146, 0.136, 0.16, 0.62, -0.02, 0, 0.13, 0.085, 0.11], chongo: [0.965, 0.70, 0, 0.15, 0.142, 0.165, 0.62, -0.05, 0, 0.12, 0.085, 0.13], corto: [0.945, 0.70, 0, 0.15, 0.158, 0.165, 0.60, -0.05, 0, 0.16, 0.12, 0.16], rizos: [0.975, 0.695, 0, 0.148, 0.128, 0.16, 0.62, -0.05, 0, 0.13, 0.09, 0.14] }).map(([n, v]) => [n, [0, 3, 6, 9].map((i) => new THREE.Vector3(...v.slice(i, i + 3)))]));
/** El cuerpo y el cabello vienen en dos archivos; crearAlumno los espera juntos. */
export async function cargaAlumnos(cargador) { const [g, c] = await Promise.all(["alumnos-textura", "alumnos-cabello"].map((n) => cargador.loadAsync(new URL(n + ".glb", import.meta.url).href))); g.scene.add(...c.scene.children); return g; }
/** Viste a un alumno de crearAlumno(). Devuelve una función que le pone sus materiales.
 *  viste: { uBata, uManga, uCierra } cuando la bata se pone y se quita · piezas: { malla: { uAncla, uK, uMueve } } para lo que aparece aparte · suelta: la bata fuera del esqueleto (bata.js) */
export function crearAspecto(al, luz, viste = null, piezas = {}) {
  const hechos = Object.fromEntries(Object.entries(piezas).map(([n, E]) => [n, material(al, luz, viste, E)])), m = material(al, luz, viste), abotona = viste && material(al, luz, viste, { uAbotona: { value: 1 } });
  for (const n in al.mallas) { al.mallas[n][0].removeFromParent(); al.mallas[n][1].castShadow = al.mallas[n][1].receiveShadow = true; }      // la primera es la línea negra: aquí no va, y dejarla escondida la hacía compilar
  const pon = () => { for (const n in al.mallas) al.mallas[n][1].material = hechos[n] || (n === "bata" && abotona) || m; }; pon.suelta = () => material(al, luz, viste, null, true); return pon;
}
function material(al, luz, viste, pieza = null, suelta = false) {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide }), D = crearDetalles();
  const U = al.uniformes, u = { uDetalle: D.mapa, uCapa: D.capas, uPecas: { value: PECAS }, uPaleta: U.uPaleta, uIris: U.uIris, uOjos: U.uOjos, uCejas: U.uCejas, uBoca: U.uBoca, uGesto: U.uGesto, uRasgos: U.uRasgos, uFilo: { value: FILOS[Object.keys(FILOS).find((n) => al.mallas["pelo_" + n])] }, uSolV: luz.uSolV, uSolC: luz.uSolC, uBata: { value: al.mallas.bata ? 1 : 0 }, uManga: { value: new THREE.Vector2().setScalar(al.mallas.bata ? -9 : 9) }, uCierra: { value: 0 }, uAsiento: { value: 0 }, uAbotona: { value: 0 }, uAncla: { value: new THREE.Vector3() }, uMueve: { value: new THREE.Vector3() }, uK: { value: 1 }, ...viste, ...pieza };
  if (suelta) m.defines = { ...m.defines, SUELTA: 1 }; m.customProgramCacheKey = () => "alumno" + suelta;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = "attribute vec4 color; varying vec3 vP, vT; varying vec4 vC; varying vec2 vH; uniform float uBata, uCierra, uAsiento, uAbotona, uK; uniform vec3 uAncla, uMueve;\n#ifdef SUELTA\nattribute vec3 reposo;\n#endif\n" + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
  vP = position; vC = color; vH = uv; { float q = color.r * 255. / 16.; if (q > 1.5 && q < 2.5 && position.y > .30 && position.y < .68) transformed -= normal * .010 * uBata; }
  vT = position - vec3(0., .97, -.03); vT -= normal * dot(vT, normal);      // hacia dónde cae el cabello: lejos de la coronilla
#ifdef USE_SKINNING
  vT = (skinMatrix * vec4(vT, 0.)).xyz;
#endif
  vT = normalMatrix * vT;
#ifdef SUELTA
  vP = reposo;
#endif
  transformed = mix(uAncla, transformed, uK) + uMueve; if (uAbotona > .5) ${CIERRA}`).replace("#include <skinning_vertex>", `#include <skinning_vertex>
  if (uAbotona > .5 && int(color.b * 255. / 16. + .5) != 4) { ${ASIENTO} }`);
    const mete = (t, a, b) => { if (!t.includes(a)) throw new Error("three cambió: falta " + a); return t.replace(a, () => b); }; let f = s.fragmentShader;
    f = mete(f, "void main() {", COMUN + "\nvoid main() {" + PINTA);
    f = mete(f, "#include <color_fragment>", "diffuseColor.rgb = max(S.c, vec3(0.));");
    f = mete(f, "#include <roughnessmap_fragment>", "float roughnessFactor = S.rug;");
    f = mete(f, "#include <normal_fragment_maps>", "normal = inclina(normal, pend, da, db, faceDirection);\n#ifndef SUELTA\nif (parte == 0) normal = abulta(normal, altoCara, faceDirection);\n#endif");
    f = mete(f, "#include <aomap_fragment>", `{ float ao = mix(1., vC.g, .85); reflectedLight.indirectDiffuse *= ao * ao; reflectedLight.indirectSpecular *= ao; reflectedLight.directDiffuse *= mix(.72, 1., ao);
  float nl = dot(normal, uSolV); vec3 V = normalize(vViewPosition); reflectedLight.indirectDiffuse += diffuseColor.rgb * S.pelusa * .5 * pow(1. - max(dot(normal, V), 0.), 3.) * ao;      // la pelusa de la tela agarra luz en la orilla
  if (parte == 0) reflectedLight.directDiffuse += diffuseColor.rgb * uSolC * vec3(.13, .036, .022) * exp(-pow((nl - .04) / .26, 2.)) * ao * (1. - S.ojo);      // la luz se mete tantito en la piel
  if (parte == 1) { vec3 T = normalize(vT - normal * dot(vT, normal) + 1e-6), H = normalize(uSolV + V); float c = dot(normalize(T + normal * (.05 + .40 * k)), H); reflectedLight.directSpecular += (diffuseColor.rgb * 1.4 + .015) * uSolC * .16 * pow(max(0., 1. - c * c), 50.) * S.brillo * smoothstep(-.1, .5, nl) * ao; }      // brillan unas hebras, no el mechón
}`);
    s.fragmentShader = f;
  };
  return m;
}
