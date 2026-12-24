// agua.glsl — la superficie del agua. Se pega antes del sombreador de la escena, que debe dar tres cosas:
//   vec3 aguaRefleja(vec3 P, vec3 R)            lo que hay en esa dirección, por arriba del agua (radiancia lineal)
//   vec3 aguaDebajo(vec3 P, vec3 T, out float d)  lo que se ve por debajo siguiendo el rayo refractado T, y cuántos metros de agua atraviesa
//   uniform vec3 uSol                           hacia el sol
uniform float uAguaN; uniform vec3 uAguaA, uAguaBB, uAguaR, uAguaFondo; uniform vec2 uAguaProf; uniform vec3 uAguaLosa, uAguaGiro;
uniform sampler2D uOlas0, uOlas1, uOlas2;
vec3 aguaRefleja(vec3 P, vec3 R); vec3 aguaDebajo(vec3 P, vec3 T, out float d);
#ifdef MAR      /* el cielo casi no cambia de una muestra a la siguiente: se mira en cinco direcciones y en medio se mezcla. Lo que sí tiene filo (orillas, árboles, canoas) se lee en cada muestra */
vec3 aguaCielo(vec3 R); vec4 aguaEspejo(vec3 R);      // aguaEspejo: color ya multiplicado por lo que tapa
int aguaCuantas(vec3 P, vec3 R, float abre);          // cuántas muestras hacen falta aquí (0: el espejo está vacío); abre: ancho total del reflejo, en radianes
vec3 aguaRebota(vec3 V, vec2 s, out vec3 n) { n = normalize(vec3(-s, 1.)); vec3 R = reflect(V, n); if (R.z < .001) { R.z = .002 - R.z * .35; R = normalize(R); } return R; }
#endif
float aguaPaso = 0.;                         // cuánto gira el reflejo de una muestra a la siguiente (radianes): aguaRefleja puede suavizar ese tramo a lo alto para que no salga grano
#ifndef AGUA_MUESTRAS
#define AGUA_MUESTRAS 7
#endif
// Fresnel exacto para luz sin polarizar
float aguaFresnel(float c) { c = clamp(c, 0., 1.); float n = uAguaN, t = sqrt(1. - (1. - c * c) / (n * n)), a = (c - n * t) / (c + n * t), b = (n * c - t) / (n * c + t); return .5 * (a * a + b * b); }
void aguaLosa(sampler2D s, vec2 p, float L, float g, float amp, inout vec2 m, inout vec3 v) {
  float c = cos(g), q = sin(g); vec2 u = vec2(c * p.x + q * p.y, -q * p.x + c * p.y) / L; vec4 t = texture(s, u);
#ifdef OLA8
  t = vec4((t.xy - .5) / 1.6, t.zw / 9.);
#endif
  vec2 a = vec2(c * t.x - q * t.y, q * t.x + c * t.y) * amp; vec2 w = max(t.zw - t.xy * t.xy, 0.) * amp * amp; m += a; v += vec3(c * c * w.x + q * q * w.y, q * q * w.x + c * c * w.y, c * q * (w.x - w.y));
}
// pendiente media de lo que cubre el píxel (m) y lo rizado que ya no se distingue (v: varianza xx, yy, xy). viento: 0 calma, 1 lo declarado; por losa
void aguaOlas(vec2 p, vec3 viento, out vec2 m, out vec3 v) { m = vec2(0.); v = vec3(0.); aguaLosa(uOlas0, p, uAguaLosa.x, uAguaGiro.x, viento.x, m, v); aguaLosa(uOlas1, p, uAguaLosa.y, uAguaGiro.y, viento.y, m, v); aguaLosa(uOlas2, p, uAguaLosa.z, uAguaGiro.z, viento.z, m, v); }
// V: del ojo al agua. sol, cielo: luz que entra (irradiancia ÷ π). sombra: cuánto sol llega. azar: 0 a 1 por píxel
vec3 aguaColor(vec3 P, vec3 V, vec3 viento, vec3 sol, vec3 cielo, float sombra, float azar) {
  vec2 m; vec3 v; aguaOlas(P.xy, viento, m, v); vec2 h = normalize(V.xy + vec2(1e-5, 0.)); float baja = max(-V.z, 1e-3) / max(length(V.xy), 1e-3);
  float sa = sqrt(max(h.x * h.x * v.x + h.y * h.y * v.y + 2. * h.x * h.y * v.z, 0.) + 1e-8), sl = sqrt(max(h.y * h.y * v.x + h.x * h.x * v.y - 2. * h.x * h.y * v.z, 0.) + 1e-8); vec2 l = vec2(-h.y, h.x);
  vec3 c = vec3(0.); float w = 0., f = 0.; aguaPaso = 2. * sa * 4.6 / float(AGUA_MUESTRAS);
#ifdef MAR
  vec3 S[5], nn; for (int k = 0; k < 5; k++) S[k] = aguaCielo(aguaRebota(V, m + h * (float(k) - 2.) * 1.1 * sa, nn));
  int van = aguaCuantas(P, aguaRebota(V, m, nn), 2. * sa * 4.6), N = max(van, 3); aguaPaso = 2. * sa * 4.6 / float(N);
  for (int i = 0; i < N; i++) {
    float x = (float(i) + azar) / float(N) * 2. - 1., g = 2.3 * x, y = fract(float(i) * .618 + azar * .7) * 2. - 1.; vec2 s = m + h * (g * sa) + l * (y * 1.4 * sl);
    float cara = baja - dot(s, h), p = exp(-.5 * g * g) * max(cara, 0.); if (p <= 0.) continue;
    vec3 n, R = aguaRebota(V, s, n); float F = aguaFresnel(dot(-V, n)), u = clamp(g / 1.1 + 2., 0., 3.999); int j = int(u); vec3 r = mix(S[j], S[j + 1], u - float(j)); if (van > 0) { vec4 e = aguaEspejo(R); r = r * (1. - e.a) + e.rgb; }
    c += p * F * r; f += p * F; w += p;
  }
#else
  // cada muestra es una carita del agua; las que miran hacia el ojo ocupan más lugar en el píxel y las que dan la espalda no se ven
  for (int i = 0; i < AGUA_MUESTRAS; i++) {
    float x = (float(i) + azar) / float(AGUA_MUESTRAS) * 2. - 1., g = 2.3 * x, y = fract(float(i) * .618 + azar * .7) * 2. - 1.; vec2 s = m + h * (g * sa) + l * (y * 1.4 * sl);
    float cara = baja - dot(s, h), p = exp(-.5 * g * g) * max(cara, 0.); if (p <= 0.) continue;
    vec3 n = normalize(vec3(-s, 1.)), R = reflect(V, n); if (R.z < .001) { R.z = .002 - R.z * .35; R = normalize(R); }       // rebota otra vez en la ola de enfrente
    float F = aguaFresnel(dot(-V, n)); c += p * F * aguaRefleja(P, R); f += p * F; w += p;
  }
#endif
  if (w > 0.) { c /= w; f /= w; } else { f = aguaFresnel(.05); c = f * aguaRefleja(P, normalize(vec3(V.xy, .05))); }
  // lo que sale de abajo: el fondo que se alcanza a ver, más la luz que devuelve el sedimento
  vec3 n = normalize(vec3(-m, 1.)), T = refract(V, n, 1. / uAguaN); float d; vec3 abajo = aguaDebajo(P, T, d), k = uAguaA + uAguaBB, q = exp(-k * d); float baj = sqrt(1. - (1. - uSol.z * uSol.z) / (uAguaN * uAguaN));
  vec3 entra = sol * sombra * uSol.z * (1. - aguaFresnel(uSol.z)) + cielo * .93; vec3 propio = uAguaR * entra * (1. - exp(-k * d * (1. + 1. / baj))); c += (1. - f) * (abajo * q + propio) / (uAguaN * uAguaN);
  // brillo del sol: la parte de las caritas que lo mandan justo al ojo
  vec3 H = normalize(uSol - V); if (H.z > .01) { vec2 s = -H.xy / H.z - m; float a = dot(s, h), b = dot(s, l), va = sa * sa + 2e-5, vb = sl * sl + 2e-5, D = exp(-.5 * (a * a / va + b * b / vb)) / (6.2832 * sqrt(va * vb)); c += min(sol * sombra * 3.1416 * aguaFresnel(dot(-V, H)) * D / (4. * max(-V.z, .03) * H.z * H.z * H.z * H.z), vec3(24.)); }
  return c;
}
