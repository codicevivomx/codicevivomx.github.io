// base.frag — el cielo limpio, una vez al cargar: dispersión sencilla de Rayleigh y de polvo fino, con la altura de la ciudad (2 240 m). Todo el horizonte × raíz de la altura.
in vec2 vQ; out vec4 sale; uniform vec3 uSol; uniform float uPolvo, uRebotes;
const float PI = 3.14159265, RT = 6371e3, HR = 8000., HM = 1500.; const vec3 BR = vec3(5.8, 13.5, 33.1) * 1e-6, OZ = vec3(.65, 1.88, .085) * 1e-6;
float sale_de(vec3 o, vec3 d, float r) { float b = dot(o, d), c = dot(o, o) - r * r, h = b * b - c; return h < 0. ? -1. : -b + sqrt(h); }
void main() {
  float a = (vQ.x - .5) * 2. * PI, e = vQ.y * vQ.y * PI * .5; vec3 d = vec3(cos(e) * cos(a), cos(e) * sin(a), sin(e)), o = vec3(0., 0., RT + 2242.); float L = sale_de(o, d, RT + 60e3), t = 0.; vec3 pR = vec3(0.), pM = vec3(0.); float oR = 0., oM = 0., bM = uPolvo * 1e-6;
  for (int i = 0; i < 40; i++) {
    float t1 = L * pow(float(i + 1) / 40., 2.4), dt = t1 - t; vec3 p = o + d * (t + dt * .5); t = t1; float h = length(p) - RT, r = exp(-h / HR) * dt, m = exp(-h / HM) * dt; oR += r; oM += m;
    float Ls = sale_de(p, uSol, RT + 60e3), sR = 0., sM = 0.; for (int j = 0; j < 8; j++) { float h2_ = length(p + uSol * Ls * (float(j) + .5) / 8.) - RT; sR += exp(-h2_ / HR); sM += exp(-h2_ / HM); } sR *= Ls / 8.; sM *= Ls / 8.;
    vec3 T = exp(-(BR + OZ) * (oR + sR) - vec3(bM) * 1.1 * (oM + sM)); pR += T * r; pM += T * m;
  }
  float mu = dot(d, uSol), g = .76, fR = 3. / (16. * PI) * (1. + mu * mu), fM = 3. / (8. * PI) * (1. - g * g) * (1. + mu * mu) / ((2. + g * g) * pow(1. + g * g - 2. * g * mu, 1.5));
  vec3 c = (pR * BR * fR + pM * bM * min(fM, 1.2)) * 3.35 * PI; vec3 tR = BR * oR; c += pR * BR * vec3(.92, 1., 1.12) * uRebotes * 3.35;                  // luz que rebota más de una vez en el aire
  sale = vec4(c, 1.);
}
