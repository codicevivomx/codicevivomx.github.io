// horno.frag — hornea una losa de sombra. Entra la profundidad vista desde el sol; sale, por punto: a qué altura pega el sol (16 bits), cuánto sol le llega a esa superficie (6), cuánto a lo más hondo que asoma cerca de su orilla (5) y qué tan hondo está eso (5).
// Con las dos cuentas la orilla queda completa: afuera va de todo el sol a la mitad, y adentro de la mitad a nada.
out vec4 sale; uniform highp sampler2D uZ; uniform vec4 uCaja, uFondo; uniform vec2 uDe, uEn;      // uCaja: u y v de la esquina, metros por punto, alto típico de lo que tapa. uFondo: centro y medio fondo a lo largo del sol, y cuánto sube el mundo por metro de v y de sol
const float PISO = -.6, BAJO = -3.2; const int B = 12, N = 12;
float en(vec2 p) { float d = texelFetch(uZ, ivec2(uDe + p), 0).r; return d > .999999 ? (PISO - uFondo.z * (uCaja.y + (p.y + .5) * uCaja.z)) / uFondo.w : uFondo.x + uFondo.y * (1. - 2. * d); }      // metros hacia el sol; donde no hay nada, el suelo
vec2 disco(int k, int n, float r) { float q = sqrt((float(k) + .5) / float(n)) * r, t = float(k) * 2.39996; return floor(vec2(cos(t), sin(t)) * q + .5); }
void main() {
  vec2 p = floor(gl_FragCoord.xy - uEn); float x = uCaja.z, w = en(p), a = en(p + vec2(1., 0.)) - w, b = w - en(p - vec2(1., 0.)), c = en(p + vec2(0., 1.)) - w, d = w - en(p - vec2(0., 1.)); vec2 g = clamp(vec2(abs(a) < abs(b) ? a : b, abs(c) < abs(d) ? c : d), -12. * x, 12. * x);      // inclinación de la superficie, para que no se haga sombra sola
  float r = clamp(uCaja.w * .0094 / x, 1.5, 14.), tapa = 0., nt = 0., nh = 0., hay = max(.10, 2. * x), hz = 0., lejos = 0.;
  for (int k = 0; k < B; k++) { vec2 o = disco(k, B, r); float e0 = en(p + o) - w, e = e0 - dot(g, o), s = x * (.9 + .15 * length(o)), z = uFondo.z * o.y * x + uFondo.w * e0; if (e > s) { tapa += e; nt += 1.; } else if (e < -max(hay, s)) { nh += 1.; if (z < hz) { hz = z; lejos = -e; } } }
  float v1 = 1., v2 = 0.;
  if (nt > .5) { float q = clamp(tapa / nt * .0047 / x, .75, 14.); v1 = 0.; for (int k = 0; k < N; k++) { vec2 o = disco(k, N, q); v1 += step(en(p + o) - w - dot(g, o), x * (.9 + .15 * length(o))); } v1 /= float(N); }
  if (nh > .5) { float q = clamp(lejos * .0047 / x, .75, 14.), banda = .1 + 2.5 * q * x; for (int k = 0; k < N; k++) { vec2 o = disco(k, N, q); v2 += step(uFondo.z * o.y * x + uFondo.w * (en(p + o) - w), hz + banda); } v2 /= float(N); }      // solo cuenta lo que llega hasta el fondo: entre dos ramas no se cuela la luz
  float z = uFondo.z * (uCaja.y + (p.y + .5) * x) + uFondo.w * w, h = texelFetch(uZ, ivec2(uDe + p), 0).r > .999999 ? 0. : floor(clamp((z - BAJO) * 1000., 0., 65535.) + .5), A = floor(v1 * 63. + .5), C = floor(v2 * 31. + .5), H = clamp(floor(log(max(-hz, .1) * 10.) / .19885 + .5), 0., 31.); sale = vec4(floor(h / 256.), mod(h, 256.), A * 4. + floor(C / 8.), mod(C, 8.) * 32. + H) / 255.;
}
