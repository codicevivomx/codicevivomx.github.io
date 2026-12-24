// Agua y vidrio de verdad: por cada punto de la pantalla se sigue un rayo que se desvía al entrar al vidrio, al agua y al salir
// (ley de Snell; índices 1.50 y 1.333). Por eso el agua voltea lo que hay atrás y la piedra se ve más ancha, como en una probeta real.
// La cámara puede ver desde arriba (uAlto): la escala va en el frente y el agua en medio, así que desde arriba parece marcar más. Es la
// paralaje de verdad, no un truco. Las cuatro figuras están también en modelos/probeta-modelo/fuentes/medir-cosas.mjs, que mide cuánto ocupan.
// Sin three y sin modelos: un solo rectángulo. Medidas en centímetros, con y = 0 en la marca de 0 mL.
export const CM_POR_ML = 1 / (Math.PI * 1.29 * 1.29), R_DENTRO = 1.29, R_FUERA = 1.46, BOCA = 22.4;

const VERT = `#version 300 es
in vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float;
out vec4 salida;
uniform vec2 uCentro;          // punto de la pantalla (px del lienzo, desde abajo) donde queda la cámara
uniform float uEsc, uDist, uT, uAlto; // cm por px, distancia del ojo, segundos, cuánto más arriba está el ojo (cm)
uniform vec2 uOjo;             // a qué x, y mira de frente
uniform int uTubos, uPasos;
uniform vec4 uTubo[2];         // x, nivel, sólido (0 nada, 1 piedra, 2 tornillo, 3 pirita, 4 oro), y del sólido
uniform vec4 uOla[2];          // vaivén en x, vaivén en z, ola redonda, giro del sólido
uniform vec4 uBurb[16];        // x, y, z, radio (z trae +100 si es del segundo tubo)
const float RI = 1.29, RO = 1.46, BOCA = 22.4, N_V = 1.50, N_A = 1.333;

float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ruido(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y), mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p) { return .5 * ruido(p) + .25 * ruido(p * 2.03 + 3.) + .125 * ruido(p * 4.1 + 7.) + .0625 * ruido(p * 8.2 + 1.); }

// ---- el cuarto: pared oscura con dos lámparas suaves. Lo que el agua voltea y dobla
float franja(float x, float a, float b, float s) { return smoothstep(a - s, a + s, x) * (1. - smoothstep(b - s, b + s, x)); }
vec3 pared(vec2 p, float lamparas) {
  float v = smoothstep(-6., 30., p.y);
  vec3 c = mix(vec3(.006, .012, .024), vec3(.012, .026, .052), v);
  c += vec3(.012, .040, .070) * exp(-dot(p - vec2(0., 13.), p - vec2(0., 13.)) * vec2(.010, .010).x);
  c += lamparas * vec3(.62, .86, 1.0) * .95 * franja(p.x, -10.2, -7.4, .55) * smoothstep(-3., 4., p.y) * (1. - smoothstep(27., 34., p.y));
  c += lamparas * vec3(1.0, .62, .32) * .80 * franja(p.x, 8.6, 9.9, .40) * smoothstep(2., 8., p.y) * (1. - smoothstep(22., 29., p.y));
  return c;
}
// ---- la mesa oscura y la luz que cruza el agua. Una lámpara chica, adelante y a la izquierda, proyecta cada probeta en la pared del fondo,
// 2.5 veces más grande: el agua junta la luz y su orilla de arriba sube, baja y se mece con el agua de verdad
const vec3 LAMP = vec3(-6.5, 13., 60.); const float FONDO = -90., MESA = -1.2;
// la red de luz que deja el agua: senos que se doblan unos a otros. Se mueve sola, despacio, y se sacude con las olas
float red(vec2 p, float t) { vec2 i = p; float c = 1.; for (int n = 0; n < 4; n++) { float w = t * (1. - 3.5 / float(n + 1)); i = p + vec2(cos(w - i.x) + sin(w + i.y), sin(w - i.y) + cos(w + i.x)); c += 1. / length(p / (vec2(sin(i.x + w), cos(i.y + w)) * 200. + .0001)); } c = 1.17 - pow(c / 4., 1.4); return min(1.4, pow(abs(c), 8.)); }
vec3 proyecta(vec2 p, bool fina) {
  vec3 c = vec3(0.); float M = (LAMP.z - FONDO) / LAMP.z;
  for (int k = 0; k < uTubos; k++) {
    float x = (p.x - (LAMP.x + (uTubo[k].x - LAMP.x) * M)) / (RI * M), y = LAMP.y + (p.y - LAMP.y) / M;      // a qué punto de la probeta corresponde
    if (abs(x) > 2.4) continue;
    float nivel = uTubo[k].y + dot(uOla[k].xy, vec2(clamp(x, -1., 1.), .6)) * 1.6 + uOla[k].z * cos(3.83 * min(abs(x), 1.)) * 1.6, bajo = nivel - y;
    float agua = smoothstep(-.05, .10, bajo), abanico = exp(-x * x * 1.1), orilla = exp(-pow(bajo / .11, 2.));
    float m = min(1.4, dot(abs(uOla[k].xyz), vec3(7.))), hilos = .5; if (fina) hilos = .16 + 1.15 * red(vec2(x * 1.9, y * .55) + uOla[k].xz * 5. - 250., 5. + uT * .32) * (1. + m);
    vec2 s = vec2(x * RI, y - uTubo[k].w); float tipo = uTubo[k].z, sombra = tipo < .5 ? 0. : 1. - smoothstep(.75, 1.25, length(s / (tipo < 1.5 ? vec2(1.2, 2.1) : tipo < 2.5 ? vec2(.72, 2.6) : tipo < 3.5 ? vec2(1.1, 1.6) : vec2(.8, 1.1))));
    vec3 luz = vec3(.20, .52, .66) * agua * abanico * hilos * exp(-max(bajo, 0.) * .10) + vec3(.55, .90, 1.) * orilla * exp(-x * x * 1.8) * .38;
    c += luz * (1. - .72 * sombra); }
  return c;
}
vec3 lejos(vec3 o, vec3 d, bool fina) {
  bool mesa = false; vec3 p = o; float mate = 1.;
  if (d.y < 0.) { float t = (MESA - o.y) / d.y; vec3 q = o + d * t; if (q.z > FONDO) { mesa = true; p = q; d.y = -d.y; } }
  vec3 w = p + d * ((FONDO - p.z) / min(d.z, -.02)); float v = smoothstep(-4., 60., w.y);
  vec3 c = mix(vec3(.0035, .007, .013), vec3(.002, .004, .008), v) + vec3(.004, .012, .021) * exp(-dot(w.xy - vec2(4., 14.), w.xy - vec2(4., 14.)) * .0016) + proyecta(w.xy, fina);
  if (!mesa) return c;
  // la mesa: piedra oscura y pulida. Refleja la pared y recoge una mancha de luz que sale del pie de cada probeta
  float cerca = smoothstep(FONDO, 0., p.z), grano = fina ? ruido(p * vec3(2.2, 1., 2.2)) * .5 + ruido(p * vec3(9., 1., 9.)) * .5 : .5; vec3 m = vec3(.013, .020, .031) * (.75 + .5 * grano) + c * mix(.42, .16, cerca) * (.8 + .4 * grano);
  for (int k = 0; k < uTubos; k++) { float z = -p.z, x = p.x - uTubo[k].x - z * .092; float an = .9 + z * .055, h = exp(-x * x / (an * an)) * smoothstep(-.5, 2.5, z) * exp(-z * .030); m += vec3(.16, .42, .54) * h * (fina ? .18 + 1.5 * red(vec2(x * 1.5 / an, z * .16) + uOla[k].xz * 5. - 250., 9. + uT * .32) * (1. + min(1.4, dot(abs(uOla[k].xyz), vec3(7.)))) : .5); }
  return m;
}
vec3 cuarto(vec3 o, vec3 d) {
  if (d.z < -.12) return pared((o + d * ((-15. - o.z) / d.z)).xy, 1.) * .8 + lejos(o, d, false) * .75;
  float izq = smoothstep(.55, .75, -d.x) * smoothstep(-.5, .1, d.y + .25) * (1. - smoothstep(.35, .7, abs(d.y)));
  float der = smoothstep(.80, .90, d.x) * (1. - smoothstep(.25, .5, abs(d.y)));
  return vec3(.008, .016, .030) + vec3(.62, .86, 1.) * .75 * izq + vec3(1., .66, .38) * .45 * der + vec3(.05, .08, .12) * smoothstep(.3, 1., d.y);
}
float fresnel(float c, float n1, float n2) { float r = (n1 - n2) / (n1 + n2); r *= r; return r + (1. - r) * pow(clamp(1. - c, 0., 1.), 5.); }

// ---- superficie del agua: sube junto al vidrio (menisco) y se mece
float alto(vec2 q, int k) { float r = length(q); return uTubo[k].y + .10 * exp(-(RI - min(r, RI)) / .13) + dot(uOla[k].xy, q) / RI + uOla[k].z * cos(3.83 * r / RI); }

// ---- sólidos
vec3 aSolido(vec3 p, int k) { p.y -= uTubo[k].w; float a = uOla[k].w, c = cos(a), s = sin(a); p.xy = mat2(c, -s, s, c) * p.xy; return p; }
float hilo(vec3 p, float desde) { return max(length(p.xz) - .022, desde - p.y); }
float piedra(vec3 p) { vec3 r = vec3(1.11, 2.02, 1.0); float k0 = length(p / r), k1 = length(p / (r * r)); float d = k0 * (k0 - 1.) / k1; d -= .34 * (fbm(p * .85 + 4.) - .47) + .05 * (fbm(p * 3.1 + 2.) - .47) + .012 * (ruido(p * 17.) - .5); float cara = dot(p, normalize(vec3(.62, .30, .72))) - .955; float h = clamp(.5 + .5 * (d - cara) / .45, 0., 1.); return (mix(cara, d, h) + .45 * h * (1. - h)) * .72; }
float hexagono(vec3 p, float r, float h) { vec2 q = abs(p.xz); float d = max(q.x * .866025 + q.y * .5, q.y) - r; return max(d, abs(p.y) - h); }
float tornillo(vec3 p) { float cab = max(hexagono(p - vec3(0., 2.30, 0.), .80, .28), length(p - vec3(0., 1.65, 0.)) - 1.12);
  float rosca = p.y < 1.1 ? .035 * abs(fract(p.y / .15 + atan(p.z, p.x) / 6.28318) * 2. - 1.) : 0.;
  float cuerpo = max(length(p.xz) - .46 + rosca, abs(p.y + .28) - 2.30); cuerpo = max(cuerpo, (length(p.xz) - p.y - 2.86) * .7); return min(cab, cuerpo) * .8; }
vec2 gira(vec2 p, float t) { float c = cos(t), s = sin(t); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
float cubo(vec3 p, float h) { vec3 q = abs(p) - h + .03; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - .03; }
vec3 enCubo(vec3 p, int cual) { vec2 q = cual == 0 ? gira(p.xz, .35) : cual == 1 ? gira(p.xz, 1.05) : gira(p.xz - vec2(.42, .50), .7); return vec3(q.x, p.y + (cual == 0 ? .74 : cual == 1 ? -.75 : .02), q.y); }
float pirita(vec3 p) { return min(min(cubo(enCubo(p, 0), .825), cubo(enCubo(p, 1), .772)), cubo(enCubo(p, 2), .44)); }
float junta(float a, float b, float k) { float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
float oro(vec3 p) { return junta(junta(length(p - vec3(-.095, -.50, 0.)) - .645, length(p - vec3(.26, .21, .12)) - .562, .355), length(p - vec3(-.237, .65, -.12)) - .396, .31); }
float soga(int tipo) { return tipo == 1 ? 1.9 : tipo == 2 ? 2.5 : tipo == 3 ? 1.45 : .95; }         // desde qué altura del objeto sale el hilo
float solido(vec3 p, int tipo) { return min(tipo == 1 ? piedra(p) : tipo == 2 ? tornillo(p) : tipo == 3 ? pirita(p) : oro(p), hilo(p, soga(tipo))); }
vec3 normalS(vec3 p, int tipo) { vec2 e = vec2(.004, -.004); return normalize(e.xyy * solido(p + e.xyy, tipo) + e.yyx * solido(p + e.yyx, tipo) + e.yxy * solido(p + e.yxy, tipo) + e.xxx * solido(p + e.xxx, tipo)); }
// red de luz que el agua dibuja sobre lo que hay dentro
float causticas(vec3 p) { vec3 q = vec3(p.xz * 1.7 + p.y * vec2(.35, .2), uT * .35 + p.y * .15); float a = abs(ruido(q * 1.6) - .5), b = abs(ruido(q * 2.7 + 9.) - .5); return pow(1. - min(1., (a + b) * 2.1), 3.); }
vec3 cuerpo(vec3 p, float largo, int k) { float h = max(0., uTubo[k].y - p.y), brillo = causticas(vec3(p.x * .8, p.y * .35, p.z * .8)); return vec3(.010, .078, .125) * (1. - exp(-largo * .55)) * (.42 + 1.15 * exp(-h * .42)) * (.86 + .55 * brillo); }
vec3 pinta(vec3 pm, vec3 d, int k, int tipo) {
  vec3 p = aSolido(pm, k), n = normalS(p, tipo); float hundido = smoothstep(.02, -.05, pm.y - alto(pm.xz, k)), mojado = max(hundido, smoothstep(-.1, .5, uTubo[k].y - pm.y + .9) * step(uTubo[k].w, uTubo[k].y));
  bool cuerda = p.y > soga(tipo) && length(p.xz) < .05;
  vec3 L1 = normalize(vec3(-.75, .45, .55)), L2 = normalize(vec3(.9, .15, .25)); float d1 = max(0., dot(n, L1)), d2 = max(0., dot(n, L2)), arriba = .5 + .5 * n.y;
  vec3 luz = vec3(.72, .92, 1.05) * d1 * 1.25 + vec3(1., .62, .34) * d2 * .55 + vec3(.10, .15, .22) * arriba + vec3(.035);
  luz += vec3(.55, .85, 1.) * causticas(pm) * hundido * (.25 + .75 * arriba) * .9;
  if (cuerda) return vec3(.62, .55, .42) * luz * (.7 + .3 * sin((p.y * 40.) + atan(p.z, p.x) * 2.));
  if (tipo == 1) { vec3 g3 = mat3(.36, .48, -.80, -.80, .60, 0., .48, .64, .60) * p + .06 * vec3(ruido(p * 9.), ruido(p * 9. + 4.), ruido(p * 9. + 8.)); float g = fbm(p * 1.4 + 2.), m = ruido(g3 * 26.) * .55 + ruido(g3.zxy * 47. + 5.) * .45, o = smoothstep(.70, .84, ruido(g3.yzx * 31. + 20.)), veta = smoothstep(.030, .004, abs(p.y * .86 + p.x * .42 - .35 + .5 * (fbm(p * 1.3 + 11.) - .47)));
    vec3 a = mix(vec3(.13, .15, .18), vec3(.40, .36, .31), smoothstep(.25, .70, g)); a *= .62 + .76 * m; a = mix(a, vec3(.05, .055, .06), o * .55); a = mix(a, vec3(.74, .72, .68) * (.8 + .3 * m), veta * .85); a *= mix(1., .66, mojado);
    float e = pow(max(0., dot(reflect(d, n), L1)), mix(12., 55., mojado)); return a * luz + vec3(.75, .92, 1.) * e * mix(.05, .42, mojado) * (1. - .7 * hundido); }
  if (tipo >= 3) {                                                                              // los dos dorados: el oro, liso y abollado; la pirita, cubos con rayitas
    vec3 tinte; float aspero;
    if (tipo == 4) { vec3 e = vec3(ruido(p * 5.5), ruido(p * 5.5 + 7.), ruido(p * 5.5 + 13.)) - .5; n = normalize(n + .55 * e + .16 * (vec3(ruido(p * 19.), ruido(p * 19. + 5.), ruido(p * 19. + 9.)) - .5)); tinte = vec3(1., .62, .17); aspero = .35; }
    else { float c0 = cubo(enCubo(p, 0), .825), c1 = cubo(enCubo(p, 1), .772), c2 = cubo(enCubo(p, 2), .44); int cual = c0 < min(c1, c2) ? 0 : c1 < c2 ? 1 : 2; vec3 q = enCubo(p, cual), a = abs(q) / (cual == 0 ? .825 : cual == 1 ? .772 : .44); float raya = a.y > max(a.x, a.z) ? q.x : a.x > a.z ? q.z : q.y; n = normalize(n + .10 * (vec3(ruido(q * 5.), ruido(q * 5. + 4.), ruido(q * 5. + 8.)) - .5)); float canto = smoothstep(.90, .985, a.x + a.y + a.z - max(a.x, max(a.y, a.z)) - min(a.x, min(a.y, a.z)));
      tinte = vec3(.86, .72, .42) * (.70 + .55 * ruido(vec3(raya * 34., 3., 7.))) * (.45 + .95 * smoothstep(-1.5, 1.5, dot(q / (cual == 0 ? .825 : cual == 1 ? .772 : .44), vec3(-.4, .9, .5)))) * (1. - .55 * smoothstep(.74, .86, ruido(q * 15.))) + vec3(.55, .50, .36) * canto; aspero = .25; }
    vec3 rr = reflect(d, n), cc = cuarto(p, rr) * .5 + cuarto(p, normalize(rr + n * aspero)) * .5 + cuarto(p, normalize(rr + n * 2. * aspero)) * .5; cc = mix(cc, vec3(dot(cc, vec3(.4, .4, .2))), .8); float b1 = max(0., dot(n, L1)), b2 = max(0., dot(n, L2));
    return tinte * (cc * 1.25 + vec3(1., .95, .86) * b1 * .62 + vec3(1., .82, .62) * b2 * .30 + vec3(.11, .12, .14) * (.5 + .5 * n.y) + vec3(.55, .85, 1.) * causticas(pm) * hundido * .30) + tinte * vec3(1., .98, .92) * pow(max(0., dot(rr, L1)), tipo == 4 ? 26. : 44.) * .9; }
  float surco = p.y < 1.1 && p.y > -2.5 ? mix(.42, 1., smoothstep(.424, .456, length(p.xz))) : 1.; vec3 r = reflect(d, n), c = cuarto(p, r) * vec3(.93, .94, .95); return (c * 1.35 + vec3(.62, .65, .70) * luz * .46) * surco + vec3(.9, .97, 1.) * pow(max(0., dot(r, L1)), 40.) * .8;
}

vec2 cilindro(vec3 o, vec3 d, float r) { float a = dot(d.xz, d.xz), b = dot(o.xz, d.xz), c = dot(o.xz, o.xz) - r * r, h = b * b - a * c; if (h < 0.) return vec2(-1.); h = sqrt(h); return vec2(-b - h, -b + h) / a; }

vec3 traza(vec3 o, vec3 d, int k) {
  vec3 ox = vec3(uTubo[k].x, 0., 0.); o -= ox; vec3 suma = vec3(0.), paso = vec3(1.);
  vec2 t = cilindro(o, d, RO); vec3 p = o + d * t.x;
  // el labio de la boca: un aro de vidrio más grueso
  float labio = exp(-pow((p.y - BOCA + .12) / .10, 2.));
  if (p.y > BOCA) {                                                                              // por encima de la boca: solo lo que cuelga
    int tipo = int(uTubo[k].z + .5); if (tipo == 0) return lejos(o + ox, d, true); float s = t.x; for (int i = 0; i < uPasos; i++) { vec3 q = o + d * s; float h = solido(aSolido(q, k), tipo); if (h < .004) return pinta(q, d, k, tipo); s += h; if (s > t.y) break; } return lejos(o + ox, d, true); }
  vec3 n = normalize(vec3(p.x, 0., p.z)); n = normalize(n + vec3(0., labio * .7 * sign(p.y - BOCA + .12), 0.));
  float F = fresnel(dot(-d, n), 1., N_V); suma += F * cuarto(p + ox, reflect(d, n)) + labio * vec3(.10, .15, .19); paso *= (1. - F) * vec3(.975, .992, .985);
  d = refract(d, n, 1. / N_V); o = p;
  vec2 ti = cilindro(o, d, RI);
  if (ti.x < 0.) { vec2 te = cilindro(o, d, RO); p = o + d * te.y; n = -normalize(vec3(p.x, 0., p.z)); vec3 f = refract(d, n, N_V); return suma + paso * cuarto(p + ox, f == vec3(0.) ? reflect(d, n) : f) * vec3(.82, .93, .90); }
  p = o + d * ti.x; n = normalize(vec3(p.x, 0., p.z)); bool agua = p.y < alto(p.xz, k); vec3 dv = d; d = refract(d, n, N_V / (agua ? N_A : 1.));
  if (d == vec3(0.)) { d = reflect(dv, n); vec2 te = cilindro(p, d, RO); p += d * te.y; n = -normalize(vec3(p.x, 0., p.z)); vec3 f = refract(d, n, N_V); return suma + paso * cuarto(p + ox, f == vec3(0.) ? d : f); }
  if (!agua) { float f2 = fresnel(abs(dot(dv, n)), N_V, 1.); suma += paso * f2 * cuarto(p + ox, reflect(dv, n)) * .6; }
  o = p + d * .0005; int tipo = int(uTubo[k].z + .5); float recorrido = 0.;
  for (int cruce = 0; cruce < 4; cruce++) {
    float fin = cilindro(o, d, RI).y, corte = fin; bool cruza = false;
    // ¿el rayo atraviesa la superficie antes de salir?
    float cerca = min(abs(o.y - uTubo[k].y), abs(o.y + d.y * fin - uTubo[k].y));
    if (cerca < .75 || (o.y - uTubo[k].y) * (o.y + d.y * fin - uTubo[k].y) < 0.) { float a = 0.; for (int i = 1; i <= 32; i++) { float b = fin * (.5 - .5 * cos(3.14159 * float(i) / 32.)); vec3 q = o + d * b; if ((q.y < alto(q.xz, k)) != agua && length(q.xz) < RI) { for (int j = 0; j < 7; j++) { float m = .5 * (a + b); vec3 w = o + d * m; if ((w.y < alto(w.xz, k)) != agua) b = m; else a = m; } corte = b; cruza = true; break; } a = b; } }
    // burbujas
    if (agua) for (int i = 0; i < 16; i++) { vec4 B = uBurb[i]; if (B.w <= 0. || int(B.z > 50.) != k) continue; vec3 c = vec3(B.x, B.y, B.z > 50. ? B.z - 100. : B.z), oc = o - c; float b = dot(oc, d), h = b * b - dot(oc, oc) + B.w * B.w; if (h > 0. && -b > 0. && -b < corte) { float s = -b - sqrt(h); vec3 m = (oc + d * s) / B.w; float borde = 1. - abs(dot(m, d)); suma += paso * (vec3(.55, .8, .95) * pow(borde, 3.) + vec3(1.) * pow(max(0., dot(m, normalize(vec3(-.6, .6, .55)))), 24.)); paso *= 1. - .75 * pow(borde, 2.); } }
    if (tipo > 0) { float s = 0.; for (int i = 0; i < uPasos; i++) { vec3 q = o + d * s; float h = solido(aSolido(q, k), tipo); if (h < .006) { if (agua) recorrido += s; return suma + paso * (pinta(q, d, k, tipo) * exp(-recorrido * vec3(.090, .022, .010)) + (recorrido > 0. ? cuerpo(q, recorrido, k) : vec3(0.))); } s += h; if (s > corte) break; } }
    if (agua) recorrido += corte;
    p = o + d * corte;
    if (!cruza) { o = p; break; }
    suma += paso * vec3(.16, .40, .52) * (.35 + .65 * smoothstep(.35, 1., length(p.xz) / RI)) * (1. - .8 * abs(d.y));       // la superficie recoge la luz del cuarto, más en la orilla
    vec2 e = vec2(.01, 0.); vec3 ns = normalize(vec3(alto(p.xz - e.xy, k) - alto(p.xz + e.xy, k), .02, alto(p.xz - e.yx, k) - alto(p.xz + e.yx, k))); if (dot(ns, d) > 0.) ns = -ns;
    float n1 = agua ? N_A : 1., n2 = agua ? 1. : N_A; vec3 r = refract(d, ns, n1 / n2), rr = reflect(d, ns);
    if (r == vec3(0.)) { d = rr; o = p + d * .004; continue; }                                   // por dentro, la superficie es un espejo
    float Fs = fresnel(dot(-d, ns), n1, n2); suma += paso * Fs * cuarto(p + ox, rr); paso *= 1. - Fs; d = r; agua = !agua; o = p + d * .004;
  }
  n = -normalize(vec3(o.x, 0., o.z)); vec3 f = refract(d, n, agua ? N_A : 1.); if (f == vec3(0.)) f = reflect(d, n);
  return suma + paso * cuarto(o + ox, f) * exp(-recorrido * vec3(.090, .022, .010)) + (recorrido > 0. ? paso * cuerpo(o, recorrido, k) : vec3(0.));
}
void main() {
  vec2 q = (gl_FragCoord.xy - uCentro) * uEsc; vec3 o = vec3(uOjo.x, uOjo.y + uAlto, uDist), d = normalize(vec3(q.x, q.y - uAlto, -uDist)), c = vec3(0.); bool dio = false;
  for (int k = 0; k < uTubos; k++) { vec3 oo = o - vec3(uTubo[k].x, 0., 0.); if (cilindro(oo, d, RO).x > 0.) { c = traza(o, d, k); dio = true; break; } }
  if (!dio) c = lejos(o, d, true);
  c = c / (1. + c * .35); c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
  salida = vec4(c + (hash(vec3(gl_FragCoord.xy, 1.)) - .5) / 255., 1.);
}`;

/** @param {HTMLCanvasElement} lienzo  @returns {{ dibuja: (e: any) => void, pasos: (n: number) => void } | null} null: el equipo no tiene WebGL 2 */
export function crearAgua(lienzo) {
  const gl = lienzo.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" }); if (!gl) return null;
  const prog = gl.createProgram();
  for (const [t, f] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const s = gl.createShader(/** @type {number} */ (t)); gl.shaderSource(s, /** @type {string} */ (f)); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; } gl.attachShader(prog, s); }
  gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(prog)); return null; } gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, "a"); gl.vertexAttribPointer(gl.getAttribLocation(prog, "a"), 2, gl.FLOAT, false, 0, 0);
  const u = (n) => gl.getUniformLocation(prog, n), U = Object.fromEntries(["uCentro", "uEsc", "uDist", "uT", "uAlto", "uOjo", "uTubos", "uPasos", "uTubo", "uOla", "uBurb"].map((n) => [n, u(n)])); let pasos = 48;
  const burb = new Float32Array(64);
  return { pasos: (n) => { pasos = n; },
    dibuja({ centro, k, dist, t, ojo, alto, tubos, burbujas }) {                                     // centro en px de CSS desde arriba; k: px de CSS por cm
      const s = lienzo.width / lienzo.clientWidth; gl.viewport(0, 0, lienzo.width, lienzo.height);
      gl.uniform2f(U.uCentro, centro[0] * s, lienzo.height - centro[1] * s); gl.uniform1f(U.uEsc, 1 / (k * s)); gl.uniform1f(U.uDist, dist); gl.uniform1f(U.uT, t); gl.uniform1f(U.uAlto, alto || 0); gl.uniform2f(U.uOjo, ojo[0], ojo[1]);
      gl.uniform1i(U.uTubos, tubos.length); gl.uniform1i(U.uPasos, pasos);
      gl.uniform4fv(U.uTubo, tubos.flatMap((q) => [q.x, q.nivel, q.tipo, q.y])); gl.uniform4fv(U.uOla, tubos.flatMap((q) => [q.ola[0], q.ola[1], q.ola[2], q.giro]));
      burb.fill(0); burbujas.slice(0, 16).forEach((b, i) => burb.set([b.x, b.y, b.z + (b.tubo ? 100 : 0), b.r], i * 4)); gl.uniform4fv(U.uBurb, burb);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } };
}
