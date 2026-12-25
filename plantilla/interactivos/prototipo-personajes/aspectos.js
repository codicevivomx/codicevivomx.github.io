// Tres aspectos para los alumnos: «mano» (figura hecha a mano), «pincel» (pintado) y «plasti» (plastilina). Gato elige uno; los otros se borran.
// Mismo modelo, misma pose y misma luz: solo cambia cómo se pinta. Pide alumnos-textura.glb (generador con ASPECTOS=1), que trae hacia
// dónde corre el cabello y qué pieza de tela es cada parte. Todo se calcula en la posición de reposo: la textura no resbala al moverse.
import * as THREE from "three";
import { CIERRA, ASIENTO } from "./bata.js";

export const ASPECTOS = { mano: { n: 0, nombre: "Hecha a mano" }, pincel: { n: 1, nombre: "A pincel" }, plasti: { n: 2, nombre: "Plastilina" } };

const COMUN = /* glsl */ `
varying vec3 vP, vNr; varying vec4 vC; varying vec2 vH;
uniform vec3 uPaleta[11], uIris, uSolV, uSolC, uFondo; uniform vec4 uOjos, uCejas, uBoca, uRasgos; uniform vec2 uGesto, uManga;
float hs(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float rd(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hs(i), hs(i + vec3(1,0,0)), f.x), mix(hs(i + vec3(0,1,0)), hs(i + vec3(1,1,0)), f.x), f.y), mix(mix(hs(i + vec3(0,0,1)), hs(i + vec3(1,0,1)), f.x), mix(hs(i + vec3(0,1,1)), hs(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fb(vec3 p) { return .55 * rd(p) + .28 * rd(p * 2.1 + 3.) + .17 * rd(p * 4.3 + 7.); }
float se(float a, float b, float x) { return smoothstep(a, b, x); }

// ---- por dónde corre la tela: alrededor del cuerpo, de la manga o de la pierna (x) y a lo largo (y), en alturas de alumno
vec2 enTela(int parte, int tela, vec3 p) {
  vec3 q = vec3(abs(p.x), p.yz); vec2 u = vec2(atan(p.x, p.z) * .108, p.y);
  if (tela == 1 || tela == 4 || (parte == 3 && q.x > .13)) {
    vec3 H = vec3(.094, .562, -.004), A = vec3(.5, -.866, 0.), K = H + A * .132, B = normalize(vec3(.36, -.9, .24)); bool alto = dot(q - K, A + B) < 0.;
    vec3 e = alto ? A : B, o = alto ? H : K, r = q - o; float t = dot(r, e); r -= e * t; vec3 a = normalize(cross(e, vec3(0., 0., 1.))), b = cross(e, a);
    u = vec2(atan(dot(r, a), dot(r, b)) * .044, alto ? t : t + .132);
  } else if (parte == 4 || parte == 9 || parte == 5) u = vec2(atan(q.z - .002, q.x - .055) * .046, p.y);
  return u;
}
// punto de media: cada columna son dos hebras en V, una encima de otra
float punto(vec2 u, float w) { vec2 c = vec2(.0092, .0080), q = u / c; float x = fract(q.x) - .5, y = fract(q.y + abs(x) * 1.15); float h = (1. - pow(abs(abs(x) - .25) / .27, 2.)) * (.25 + .75 * pow(sin(3.14159 * y), .7)); return mix(h, .5, se(.30, .75, w / c.y)); }
float canal(float x, float ancho, float w) { return mix(pow(abs(sin(x * 3.14159 / ancho)), .8), .62, se(.35, .8, w / ancho)); }
float puntada(float largo, float d, float w) { return (1. - se(.0009, .0009 + w * 1.2, abs(d))) * se(.0, .12, abs(fract(largo / .0105) - .5) * -1. + .33) * clamp(.0011 / w, .22, 1.); }

// ---- brochazos: pinceladas largas encimadas. xy: azar de la que quedó arriba · z: cerdas · w: qué tan cerca de su orilla
vec4 brocha(vec2 u, vec2 t) {
  vec4 r = vec4(.5); float alto = -1.;
  for (int k = 0; k < 2; k++) { vec2 v = u / t + float(k) * vec2(.37, 5.5), i = floor(v); for (int j = -1; j <= 1; j++) for (int m = -1; m <= 1; m++) {
    vec2 c = i + vec2(m, j); float a = hs(vec3(c, 3. + float(k))), b = hs(vec3(c, 9. + float(k))), g = (a - .5) * .9; vec2 d = v - c - vec2(a, b); d.x *= t.x / t.y; d = mat2(cos(g), -sin(g), sin(g), cos(g)) * d; d.x *= t.y / t.x;
    float cerda = rd(vec3(d.y * 9. + a * 40., d.x * 1.2, b * 30.)), s = 1. - max(abs(d.x) * 1.05, abs(d.y) * 1.15) - .32 * cerda, z = hs(vec3(c, 5. + float(k)));
    if (s > .12 && z > alto) { alto = z; r = vec4(a, b, cerda, se(.12, .46, s)); } } }
  return r;
}

// ---- la cara: los mismos números que ya mueve la actuación, con volumen en vez de línea de tinta. aa y medidas en cm de la cabeza
struct Cara { vec3 c; float ojo, h; };
void unOjo(inout Cara R, float x, float y, float l, float aa, float cierre, float ceja, vec3 pelo, float az) {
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
  float ix = ex - uOjos.x * l, iy = ey - uOjos.y, r = sqrt(ix * ix + iy * iy * .84), an = atan(iy, ix), fib = .72 + .5 * rd(vec3(an * 7., r * 1.1, az * 9.)) ; float claro = se(.9, -1.7, iy);
  vec3 iris = uIris * (.55 + 1.55 * claro) * fib; iris = mix(iris, uIris * .16, se(1.62, 2.1, r)); iris = mix(iris, vec3(.010, .008, .012), 1. - se(1.02 - b, 1.22 + b, r)); iris *= mix(1., .45, se(1.6, .3, arriba - ey));
  R.c = mix(R.c, iris, v * (1. - se(2.12 - b, 2.12 + b, r)));
  vec2 q = vec2(x - l * 5.55 - uOjos.x + .74, iy - .92); float luz = 1. - se(-.10 - b, .10 + b, length(max(abs(q) - vec2(.26, .36), 0.)) - .30); luz = max(luz, .55 * (1. - se(.20 - b, .30 + b, length(q - vec2(1.45, -1.75))))); R.c = mix(R.c, vec3(1.3), v * luz);
  R.ojo = max(R.ojo, v); R.h = mix(R.h, .010 * sqrt(max(0., 1. - el * .8)), v);
  R.c *= 1. - .30 * exp(-pow((ey - arriba - 1.35) / .20, 2.)) * se(3.2, 1.8, abs(ex)) * (1. - cierre) * (1. - v);                          // el pliegue de arriba
  float cx = ex + .1, cy = y - 6.1 - ceja - uCejas.z * cx * .9 + .085 * cx * cx, pelos = rd(vec3(cx * 5.5 + cy * 4., cy * 2., 4. + l)); float an2 = .74 * sqrt(max(0., 1. - cx * cx / 8.4)); R.c = mix(R.c, pelo * (.55 + .6 * pelos), se(-b - .22, b + .10, an2 - abs(cy) - .30 * pelos) * .95); R.h += .0016 * se(-.2, .2, an2 - abs(cy)) * pelos;
}
Cara rostro(vec3 p, vec3 piel, vec3 pelo, float aa) {
  Cara R; R.c = piel; R.ojo = 0.; R.h = 0.; float x = p.x * 100., y = (p.y - .735) * 100., f = se(.02, .06, p.z); if (f <= 0.) return R;
  vec3 rubor = piel * vec3(1.05, .68, .66);
  for (float l = -1.; l < 2.; l += 2.) { float d = length(vec2((x - l * 8.4) / 3.1, (y + 2.9) / 2.2)); R.c = mix(R.c, rubor, f * .52 * exp(-d * d)); }
  R.c = mix(R.c, rubor, f * .30 * exp(-dot(vec2(x / 1.7, (y + 1.3) / 1.2), vec2(x / 1.7, (y + 1.3) / 1.2)))); R.c *= 1. - f * .30 * exp(-dot(vec2(x / 1.3, (y + 2.75) / .42), vec2(x / 1.3, (y + 2.75) / .42)));
  if (uRasgos.y > .5) for (int k = 0; k < 11; k++) { float i = float(k); vec2 c = vec2((hs(vec3(i, 1., 2.)) - .5) * 17., -2.2 + (hs(vec3(i, 5., 1.)) - .5) * 3.0); c.x += sign(c.x) * 1.6; R.c = mix(R.c, piel * vec3(.62, .42, .34), f * .55 * (1. - se(.12, .30 + aa, length(vec2(x, y) - c)))); }
  unOjo(R, x, y, 1., aa, uOjos.z, uCejas.x, pelo, 1.); unOjo(R, x, y, -1., aa, uOjos.w, uCejas.y, pelo, 2.);
  float u = (x - uCejas.w) / uBoca.x, u2 = min(u * u, 1.), r = sqrt(1. - u2), yy = y + 5.1, red = uBoca.w, ab = uBoca.y, cu = uBoca.z, b = aa + .06;
  float arr = cu * (u2 - .45) + red * ab * .5 * r, aba = cu * (u2 - .45) - ab * r * (1. - .5 * red), ori = (1. - abs(u)) * uBoca.x, s = min(min(arr - yy, yy - aba), ori);
  R.c = mix(R.c, piel * vec3(.95, .56, .52), f * .55 * exp(-pow(max(-s - .1, 0.) / .55, 2.)) * se(1.25, .9, abs(u)));                             // los labios
  R.h += .0014 * exp(-pow((s + .55) / .35, 2.)) * se(1.2, .8, abs(u));
  R.c = mix(R.c, piel * vec3(.26, .11, .11), f * se(-b, b, min(s, ori) + .20 * se(-.3, .6, ori)) * step(abs(u), 1.06)); float v = f * se(-b, b, s) * se(.15, .4, ab);
  R.c = mix(R.c, vec3(.13, .018, .028), v); float ly = (yy - aba - .1) / (ab * .42 + .01), lx = (x - uCejas.w) / (uBoca.x * .72); R.c = mix(R.c, vec3(.62, .13, .13), v * se(-b, b, (1. - length(vec2(lx, ly))) * .8)); R.c = mix(R.c, vec3(.86, .86, .84), v * se(1.2, 1.8, ab) * (1. - red) * se(-b, b, yy - (cu * (u2 * .75 - .45) - .62)));
  return R;
}

struct Pinta { vec3 c; float h, rug, pelusa, ojo; };
Pinta pinta(vec3 p, vec2 vh) {
  int parte = int(vC.r * 255. / 16. + .5), tela = int(vC.b * 255. / 16. + .5); float w = max(length(fwidth(vP)), 1e-5) * .75; vec3 base = uPaleta[parte], pelo = uPaleta[1]; vec2 u = enTela(parte, tela, p);
  Pinta S; S.c = base; S.h = 0.; S.rug = .8; S.pelusa = 0.; S.ojo = 0.; float cerca = se(.004, .0015, w);
  bool cara = parte == 0 && p.y > .6;
#if ASPECTO == 0
  if (parte == 0) { S.rug = .62; S.pelusa = .22; S.c *= .97 + .06 * fb(p * 55.); S.h = .00022 * rd(p * 620.) * cerca; if (!cara && p.y < .4) S.c = mix(S.c, S.c * vec3(1.08, .80, .76), .35 * se(.25, .20, p.y)); if (abs(p.x) > .152 && cara) S.c = mix(S.c, S.c * vec3(1.12, .72, .68), .5); }
  else if (parte == 2) { float k = punto(u, w); S.c *= .92 + .34 * k + .10 * (fb(p * 90.) - .5); S.h = .0026 * k; S.rug = .95; S.pelusa = .85; if (tela == 2) { S.h += .0008; } }
  else if (parte == 3) { float k = canal(u.x, .0098, w); S.c *= .82 + .40 * k; S.h = .0030 * k; S.rug = .95; S.pelusa = .8; }
  else if (parte == 4 || parte == 9) {      // mezclilla: diagonal azul y blanca, gastada en la rodilla, con doble costura a los lados
    float dg = mix(.5 + .5 * sin((u.x + u.y) * 6.2832 / .0050), .5, se(.35, .9, w / .0050)), hilo = rd(vec3(u.x * 900., u.y * 60., 1.)), gasta = .45 * fb(p * 26.) + .55 * exp(-pow((p.y - .205) / .05, 2.)) * se(-.01, .05, p.z);
    S.c = mix(base * (.62 + .30 * dg), base * 1.25 + vec3(.10, .12, .15), .16 * dg + .16 * hilo * cerca + .38 * gasta); S.h = .0005 * dg; S.rug = .92; S.pelusa = .25; vec3 hiloC = vec3(.80, .50, .20);
    if (parte == 4) { float d = abs(u.x); S.h += .0016 * se(.0085, .0065, d); S.c *= 1. - .35 * se(.0024, .0, abs(d - .0085)); float q = max(puntada(u.y, d - .0052, w), puntada(u.y + .004, d - .0024, w)); S.c = mix(S.c, hiloC, q * .9); S.h += .0008 * q; }
    else { float q = puntada(u.x, p.y - .096, w); S.c = mix(S.c, hiloC, q * .9); S.h += .0008 * q; } }
  else if (parte == 10) { vec2 v = u / .0030; float tr = mix(.5 + .25 * (sin(v.x * 6.2832) + sin(v.y * 6.2832)), .5, se(.22, .55, w / .0030)); S.c *= .75 + .06 * tr; S.h = .00018 * tr + .0026 * fb(vec3(u.x * 26., u.y * 11., 3.)); S.rug = .88; S.pelusa = .45; float q = tela == 4 ? puntada(u.x, u.y - .238, w) : tela == 6 ? puntada(u.x, p.y - .226, w) : tela == 5 ? puntada(p.x, p.y - .366, w) : 0.; S.c = mix(S.c, vec3(.42, .55, .74), q * .8); S.h -= .0006 * q; }
  else if (parte == 5) { float tr = mix(.5 + .25 * (sin(u.x * 1500.) + sin(p.y * 1500.)), .5, se(.0015, .004, w)); S.c *= .84 + .22 * tr; S.h = .0006 * tr; S.rug = .85; S.pelusa = .3; }
  else if (parte == 6 || parte == 7) { S.rug = .55; S.c = base * vec3(.80, .84, .90); if (parte == 7) { float t = mix(.5 + .5 * sin((p.y * 1.4 + p.x) * 900.), .5, se(.002, .005, w)); S.c *= .75 + .3 * t; S.h = .0012 * t; S.rug = .9; } }
  else if (parte == 8) { S.rug = .32; }
  if (parte == 1) {      // el cabello: hebras finas dentro de mechones, y cada mechón con su tono
    vec3 z = vec3(p * 9.); float lar = length(vh), junta = se(.30, .92, lar); vh /= max(lar, .2); float a = mix(.45, rd(vec3(vh * 3.2, 1.) + z * .35), junta), b = rd(vec3(vh * 7.5, 5.) + z * .5), c = rd(vec3(vh * 20., 9.) + z * .7), f1 = se(.0034, .0012, w) * junta, f2 = se(.0011, .0004, w) * junta;
    S.c = base * (.66 + .50 * a + .55 * (b - .5) * f1 + .45 * (c - .5) * f2) + base.r * vec3(.10, .035, .01) * se(.5, .9, a); S.h = .0034 * a + .0010 * b * f1 + .0003 * c * f2; S.rug = .50; S.pelusa = .12; }
#elif ASPECTO == 1
  { vec3 n = abs(vNr); vec2 v = n.y > n.x && n.y > n.z ? p.xz : n.x > n.z ? p.zy : p.xy; vec2 e = mat2(.83, -.56, .56, .83) * (v + .012 * vec2(rd(p * 14.), rd(p * 14. + 5.))), t = parte == 0 ? vec2(.058, .020) : vec2(.092, .030); if (parte == 1) { e = vec2(vC.a * .30 + p.y * .4, atan(vh.y, vh.x) * .034 + p.x * .2); t = vec2(.075, .011); }
    vec4 b = brocha(e + float(tela) * .31, t), b2 = brocha(e * 1.9 + 7., t); float fza = cara ? .42 : 1.; vec3 tono = parte == 10 || parte == 6 || parte == 7 ? mix(vec3(1.02, 1., .98), vec3(.84, .94, 1.10), b.x) : mix(vec3(1.12, 1.0, .88), vec3(.88, .98, 1.16), b.x); float fino = se(.0032, .0012, w);
    S.c *= mix(vec3(1.), tono * (.78 + .44 * b.y), .85 * fza * mix(.35, 1., b.w)); S.c = mix(S.c, S.c * (.86 + .30 * b.z), .8 * fza * mix(.3, 1., fino)); S.c *= mix(1., .88 + .24 * b2.x, .6 * fza); S.h = (.00055 * b.w * (.4 + .6 * b.x) + .00030 * b.z * fino + .00016 * b2.z * fino) * fza; S.rug = .62; S.pelusa = .1;
    if (parte == 4 || parte == 9) S.c = mix(S.c, S.c * 1.5 + .03, .4 * b.y); if (parte == 10) S.c *= .80; if (parte == 2) S.c *= .92 + .14 * canal(u.x, .030, w); if (parte == 3) S.c *= .74 + .34 * canal(u.x, .016, w); }
#else
  { float bola = fb(p * 24.), chico = rd(p * 95.); S.c *= .93 + .12 * bola; S.h = (.0052 * bola + .0010 * chico) * (cara ? .5 : 1.); S.rug = .50;
    vec3 i = floor(p / .046 + 20.), huella = vec3(0.); float m = 0.;      // una que otra huella, muy leve
    for (int k = 0; k < 8; k++) { vec3 o = i + vec3(k & 1, (k >> 1) & 1, k >> 2); if (hs(o) > .24) continue; vec3 c = (o - 20. + .5 * vec3(hs(o + 3.), hs(o + 5.), hs(o + 8.))) * .046, d = p - c; float l = length(d * vec3(1., .72, 1.)); vec3 e = d + .017 * normalize(vec3(hs(o + 1.) - .5, hs(o + 2.) - .5, hs(o + 4.) - .5)); m += se(.019, .006, l) * sin(length(e * vec3(1., .7, 1.)) * 2150. + 7. * rd(p * 45.)); }
    S.h += .00020 * m * se(.0024, .0009, w) * (cara ? .5 : 1.);
    if (parte == 1) { float a = rd(vec3(vh * 2.7, 1.) + p * 3.), b = rd(vec3(vh * 7., 4.) + p * 4.); float junta = se(.30, .92, length(vh)); S.h += (.0056 * a + .0016 * b * se(.0040, .0014, w)) * junta; S.c *= .84 + .3 * mix(.45, a, junta); }
    if (parte == 3) { float k = canal(u.x, .0175, w); S.h += .0046 * k; S.c *= .80 + .24 * k; }
    if (parte == 2) { float k = canal(u.x + .3 * u.y, .024, w); S.h += .0014 * k; }
    if (parte == 4) S.h -= .0030 * se(.0032, .0, abs(u.x)); if (parte == 10) S.c *= .80; if (parte == 6 || parte == 7 || parte == 8) S.rug = .42; }
#endif
  if (tela == 7) { S.c = vec3(.10, .16, .30); S.h = 0.; S.rug = .3; S.pelusa = 0.; }      // los botones de la bata
  return S;
}
// el relieve se mide un punto a la derecha y otro arriba: con dFdx(h) saldría en cuadritos de 2 × 2. El de la cara es liso y sí va con dFdx: calcularla tres veces hacía eterna la primera abierta
vec3 abulta(vec3 n, float h, float cara, float ojo, float hc) { float hx = (pinta(vP + dFdx(vP), vH + dFdx(vH)).h - h) * (1. - ojo) + dFdx(hc), hy = (pinta(vP + dFdy(vP), vH + dFdy(vH)).h - h) * (1. - ojo) + dFdy(hc); vec3 a = dFdx(-vViewPosition), b = dFdy(-vViewPosition), r1 = cross(b, n), r2 = cross(n, a); float d = dot(a, r1) * cara, lim = abs(d); vec3 g = sign(d) * (hx * r1 + hy * r2); float l = length(g); if (l > lim * 1.6) g *= lim * 1.6 / l; return normalize(lim * n - g); }
`;

/** Viste a un alumno de crearAlumno() con un aspecto. Devuelve una función que se lo pone (así se compara el mismo cuerpo en la misma pose).
 *  viste: { uBata, uManga, uCierra } cuando la bata se pone y se quita · piezas: { malla: { uAncla, uK, uMueve } } para lo que aparece aparte · suelta: la bata fuera del esqueleto (bata.js) */
export function crearAspecto(al, aspecto, luz, viste = null, piezas = {}) {
  const hechos = Object.fromEntries(Object.entries(piezas).map(([n, E]) => [n, material(al, aspecto, luz, viste, E)])), m = material(al, aspecto, luz, viste), abotona = viste && material(al, aspecto, luz, viste, { uAbotona: { value: 1 } });
  for (const n in al.mallas) for (const [i, malla] of al.mallas[n].entries()) { malla.castShadow = malla.receiveShadow = i > 0; if (!i) malla.visible = false; }      // la primera es la línea negra: se apaga
  const pon = () => { for (const n in al.mallas) al.mallas[n][1].material = hechos[n] || (n === "bata" && abotona) || m; }; pon.suelta = () => material(al, aspecto, luz, viste, null, true); return pon;
}
function material(al, aspecto, luz, viste, pieza = null, suelta = false) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.8, metalness: 0, sheen: 1, clearcoat: 1, clearcoatRoughness: 0.06, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide, envMapIntensity: luz.ambiente ?? 1 });
  const U = al.uniformes, u = { uPaleta: U.uPaleta, uIris: U.uIris, uOjos: U.uOjos, uCejas: U.uCejas, uBoca: U.uBoca, uGesto: U.uGesto, uRasgos: U.uRasgos, uSolV: luz.uSolV, uSolC: luz.uSolC, uFondo: luz.uFondo, uBata: { value: al.mallas.bata ? 1 : 0 }, uManga: { value: new THREE.Vector2().setScalar(al.mallas.bata ? -9 : 9) }, uCierra: { value: 0 }, uAsiento: { value: 0 }, uAbotona: { value: 0 }, uAncla: { value: new THREE.Vector3() }, uMueve: { value: new THREE.Vector3() }, uK: { value: 1 }, ...viste, ...pieza };
  m.defines.ASPECTO = ASPECTOS[aspecto].n; if (suelta) m.defines.SUELTA = 1; m.customProgramCacheKey = () => "aspecto" + aspecto + suelta;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = "attribute vec4 color; varying vec3 vP, vNr; varying vec4 vC; varying vec2 vH; uniform float uBata, uCierra, uAsiento, uAbotona, uK; uniform vec3 uAncla, uMueve;\n#ifdef SUELTA\nattribute vec3 reposo;\n#endif\n" + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
  vP = position; vNr = normal; vC = color; vH = uv; { float q = color.r * 255. / 16.; if (q > 1.5 && q < 2.5 && position.y > .30 && position.y < .68) transformed -= normal * .010 * uBata; }
#ifdef SUELTA
  vP = reposo;
#endif
  transformed = mix(uAncla, transformed, uK) + uMueve; if (uAbotona > .5) ${CIERRA}`).replace("#include <skinning_vertex>", `#include <skinning_vertex>
  if (uAbotona > .5 && int(color.b * 255. / 16. + .5) != 4) { ${ASIENTO} }`);
    const mete = (t, a, b) => { if (!t.includes(a)) throw new Error("three cambió: falta " + a); return t.replace(a, b); }; let f = s.fragmentShader;
    f = mete(f, "void main() {", COMUN + "\nvoid main() {\n  if (int(vC.b * 255. / 16. + .5) == 1) { vec3 q = vec3(abs(vP.x), vP.yz), B = q - vec3(.094, .562, -.004); float t = max(dot(B, vec3(.5, -.866, 0.)), .132 + dot(B - vec3(.066, -.1143, 0.), vec3(.364, -.910, .243)) * step(.128, dot(B, vec3(.5, -.866, 0.)))); if (t > (vP.x > 0. ? uManga.x : uManga.y) + .012) discard; }\n  Pinta S = pinta(vP, vH); float altoCara = 0.;\n#ifndef SUELTA\n  if (int(vC.r * 255. / 16. + .5) == 0 && vP.y > .6) { vec3 base = uPaleta[0]; Cara K = rostro(vP, base, uPaleta[1], max(length(fwidth(vP)) * 45., .02)); S.c = mix(S.c * K.c / base, K.c, K.ojo); S.ojo = K.ojo; S.rug = mix(S.rug, .12, K.ojo); S.pelusa *= 1. - K.ojo; altoCara = K.h; }\n#endif");
    f = mete(f, "#include <color_fragment>", "diffuseColor.rgb = max(S.c, vec3(0.));");
    f = mete(f, "#include <roughnessmap_fragment>", "float roughnessFactor = S.rug;");
    f = mete(f, "#include <normal_fragment_maps>", "normal = abulta(normal, S.h, faceDirection, S.ojo, altoCara);");
    f = mete(f, "#include <clearcoat_normal_fragment_begin>", "vec3 clearcoatNormal = normal;");
    f = mete(f, "#include <lights_physical_fragment>", `#include <lights_physical_fragment>
  material.sheenColor = mix(diffuseColor.rgb, vec3(1.), .25) * S.pelusa * .55; material.sheenRoughness = .45; material.clearcoat = S.ojo * .9;
#if ASPECTO == 2
  material.clearcoat = max(material.clearcoat, .16); material.clearcoatRoughness = mix(.42, .06, S.ojo);
#endif`);
    f = mete(f, "#include <aomap_fragment>", `{ float ao = mix(1., vC.g, .85); reflectedLight.indirectDiffuse *= ao * ao; reflectedLight.indirectSpecular *= ao; reflectedLight.directDiffuse *= mix(.72, 1., ao);
  int parte = int(vC.r * 255. / 16. + .5); float nl = dot(normal, uSolV); vec3 V = normalize(vViewPosition);
  if (parte == 0) reflectedLight.directDiffuse += diffuseColor.rgb * uSolC * vec3(.13, .036, .022) * exp(-pow((nl - .04) / .26, 2.)) * ao * (1. - S.ojo);      // la luz se mete tantito en la piel
#if ASPECTO != 2
  if (parte == 1) { vec3 A = dFdx(vP), B = dFdy(vP), F = vP - vec3(0., .96, -.03); float a2 = dot(A, A), ab = dot(A, B), b2 = dot(B, B), fa = dot(A, F), fb = dot(B, F); vec3 T = (dFdx(-vViewPosition) * (fa * b2 - fb * ab) + dFdy(-vViewPosition) * (fb * a2 - fa * ab)) / max(a2 * b2 - ab * ab, 1e-24); T -= normal * dot(T, normal); float l = length(T);      // hacia dónde cae: lejos de la coronilla. Medido con vH cambiaba de golpe en cada triángulo
    if (l > 1e-9) { T /= l; vec3 H = normalize(uSolV + V); float c = dot(normalize(T + normal * .22), H), q = pow(max(0., 1. - c * c), 34.); reflectedLight.directSpecular += (diffuseColor.rgb * 1.5 + vec3(.05, .045, .05)) * uSolC * .30 * q * smoothstep(-.1, .5, nl) * ao; } }
#endif
#if ASPECTO == 1
  float orilla = 1. - max(dot(normalize(vNormal) * faceDirection, V), 0.); reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, uFondo * .9, .55 * smoothstep(.62, 1., orilla + .25 * (rd(vP * 120.) - .5)));
#endif
}`);
    s.fragmentShader = f;
  };
  return m;
}
