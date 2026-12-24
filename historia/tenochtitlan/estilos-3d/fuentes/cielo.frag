// cielo.frag — cielo de la tarde para el estilo C, calculado una vez fuera de línea (cielo.py): dispersión de la luz en el aire y nubes en volumen.
#version 330
in vec2 uv; out vec4 sale; uniform vec3 uSol; uniform float uBajo, uMedio, uEsc, uFilo, uCirro, uLargo, uFino;   // cuánta nube baja y media, su tamaño, qué tan recortada, cirros y pasos
const float PI = 3.14159265, RT = 6371e3 + 2240., RA = 6451e3;
float h(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(mix(h(i), h(i + vec3(1, 0, 0)), f.x), mix(h(i + vec3(0, 1, 0)), h(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h(i + vec3(0, 0, 1)), h(i + vec3(1, 0, 1)), f.x), mix(h(i + vec3(0, 1, 1)), h(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float fbm(vec3 p, int o) { float s = 0., a = .5; for (int i = 0; i < o; i++) { s += a * n3(p); p = p * 2.03 + vec3(17.1, 3.7, 9.2); a *= .5; } return s; }
float esf(vec3 o, vec3 d, float r) { float b = dot(o, d), c = dot(o, o) - r * r, q = b * b - c; return q < 0. ? -1. : -b + sqrt(q); }
const vec3 BR = vec3(5.8e-6, 13.6e-6, 33.1e-6) * .80; const float BM = 9e-6; const vec3 OZ = vec3(.65e-6, 1.88e-6, .085e-6) * 1.6;
vec3 aire(vec3 d) {
  vec3 o = vec3(0., 0., RT + 35.); float L = esf(o, d, RA); vec3 r = vec3(0.), m = vec3(0.); vec2 op = vec2(0.); const int N = 48; float mu = dot(d, uSol), a = 0.;
  for (int i = 0; i < N; i++) { float b = pow(float(i + 1) / float(N), 1.8) * L, ds = b - a; vec3 p = o + d * (a + b) * .5; a = b; float z = length(p) - 6371e3; vec2 de = exp(-z / vec2(8000., 1300.)) * ds; op += de; float l = esf(p, uSol, RA); vec2 os = vec2(0.); bool sombra = false;
    for (int j = 0; j < 12; j++) { float zz = length(p + uSol * (float(j) + .5) / 12. * l) - 6371e3; if (zz < 0.) sombra = true; os += exp(-zz / vec2(8000., 1300.)) * l / 12.; }
    if (!sombra) { vec3 t = exp(-(BR + OZ) * (op.x + os.x) - BM * 1.1 * (op.y + os.y)); r += t * de.x; m += t * de.y; } }
  float g = .76; vec3 c = r * BR * 3. / (16. * PI) * (1. + mu * mu) + m * BM * 3. / (8. * PI) * ((1. - g * g) * (1. + mu * mu)) / ((2. + g * g) * pow(1. + g * g - 2. * g * mu, 1.5));
  vec3 mult = BR * exp(-(BR + OZ) * op.x * .6) * op.x * .030 * vec3(.80, .92, 1.0);      // luz que rebotó más de una vez en el aire
  return 22. * (c + mult);
}
float coliflor(vec3 p) { float s = 0., a = .55; for (int i = 0; i < 4; i++) { s += a * abs(2. * n3(p) - 1.); p = p * 2.11 + vec3(5.3, 1.9, 8.7); a *= .5; } return s; }      // bordes en racimo, como los cúmulos de verdad
float dens(vec3 p, float z0, float z1, float esc, float umbral, int o) {
  float a = (p.z - z0) / (z1 - z0); if (a < 0. || a > 1.) return 0.; float base = fbm(vec3(p.xy / esc, p.z / esc * 1.3), 3); float forma = smoothstep(0., .10, a) * (1. - smoothstep(.35, 1., a) * .85);
  float d = base * 1.12 - umbral - (1. - forma) * .32; if (d < 0.) return 0.; d -= (1. - fbm(p / (esc * .16) + 5., o)) * .30 * (1. - .4 * a); if (uFino > 0. && d > 0.) d -= coliflor(p / (esc * .085)) * .17 * uFino * (1. - smoothstep(.10, .34, d)); return clamp(d * uFilo, 0., 1.);
}
vec4 capa(vec3 d, float z0, float z1, float esc, float umbral, float sig, vec3 cS, vec3 cA, int pasos, float lejos) {
  if (d.z < .004) return vec4(0., 0., 0., 1.); float R0 = 6371e3; vec3 o = vec3(0., 0., R0); float a = esf(o, d, R0 + z0), b = esf(o, d, R0 + z1); if (a > lejos) return vec4(0., 0., 0., 1.); float ds = (b - a) / float(pasos), t = a + ds * h(vec3(gl_FragCoord.xy, 3.)); float T = 1.; vec3 c = vec3(0.); float mu = dot(d, uSol);
  float fase = mix(.6, 1.0, .5 - .5 * mu);
  for (int i = 0; i < pasos && T > .01; i++) { vec3 q = o + d * t; vec3 p = vec3(q.xy, length(q) - R0); float de = dens(p, z0, z1, esc, umbral, 5); t += ds; if (de <= 0.) continue;
    float s = 0., l = esc * .035; vec3 pp = p; for (int j = 0; j < 7; j++) { pp += uSol * l; s += dens(pp, z0, z1, esc, umbral, 3) * l; l *= 1.45; }
    float lu = exp(-s * sig) * .75 + exp(-s * sig * .22) * .25; float polvo = 1. - exp(-de * 2.4); float al = (p.z - z0) / (z1 - z0); vec3 lum = cS * lu * fase * mix(.55, 1., polvo) + cA * (.45 + .55 * al); float at = exp(-de * sig * ds); c += T * (1. - at) * lum; T *= at; }
  return vec4(c, T);
}
void main() {
  float az = radians(80. - uv.x * 200.), el = (1. - uv.y) * 1.3963; vec3 d = vec3(cos(el) * cos(az), cos(el) * sin(az), sin(el)); vec3 c = aire(d);
  vec3 hz = aire(normalize(vec3(d.xy / max(length(d.xy), 1e-4), .035))); vec3 cS = vec3(1.0, .66, .38) * 2.05, cA = vec3(.36, .40, .58) * .62;
  { float e = degrees(el), k = exp(-e / 7.5); vec3 cal = vec3(1.02, .72, .55) * dot(c, vec3(.33)); c = mix(c * vec3(.96, .95, 1.02), cal * 1.05, k * .72); c = mix(c, c * vec3(1.16, .92, .98), exp(-pow((e - 11.) / 9., 2.)) * .5); hz = mix(hz, vec3(1.02, .74, .58) * dot(hz, vec3(.33)), .6); }   // polvo de la temporada seca y franja rosada enfrente del sol
  // cirros altos: hilos largos peinados por el viento
  { float t = 9500. / max(d.z, .02); vec2 p = d.xy * t / 9000.; vec2 w = vec2(p.x * .9 + p.y * .35, p.y * 2.6 - p.x * .5); w += (vec2(fbm(vec3(p * .7, 1.), 4), fbm(vec3(p * .7, 7.), 4)) - .5) * 1.4; float f = fbm(vec3(w * vec2(.55, 2.0), 2.), 7), m = smoothstep(.42, .72, fbm(vec3(p * .33, 4.), 4)); float k = smoothstep(.44, .80, f) * m * .50 * uCirro * smoothstep(.03, .16, d.z) * (1. - smoothstep(.55, .85, d.z) * .75); c = mix(c, cS * .80 + cA * .3, k); }
  // cúmulos bajos sobre la sierra y bancos medios dispersos
  vec4 b = capa(d, 1500., 4200. * uLargo, uEsc, uBajo, .0036 * (1. + .5 * uFino), cS * (1. + .22 * uFino), cA, uFino > 0. ? 300 : 120, 95000.); float dist = 1500. / max(d.z, .012); float f = 1. - exp(-dist / 52000.); b.rgb = mix(b.rgb, hz * (1. - b.a), f * .80);
  vec4 m = capa(d, 4300., 4900., 2600., uMedio, .0040, cS, cA, uFino > 0. ? 110 : 56, 90000.); float dm = 4300. / max(d.z, .02); m.rgb = mix(m.rgb, hz * (1. - m.a), (1. - exp(-dm / 60000.)) * .85);
  c = c * m.a + m.rgb; c = c * b.a + b.rgb; sale = vec4(c, 1.);
}
