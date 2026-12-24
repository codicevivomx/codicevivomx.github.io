// nubes.frag — cúmulos de buen tiempo y el humo del Popocatépetl, calculados en la tarjeta al cargar (una sola vez). Sale color premultiplicado y opacidad.
in vec2 vQ; out vec4 sale; uniform float uCubre, uSemillaN, uPasos; uniform vec4 uClaro; uniform vec4 uHumo; uniform vec2 uCapa;    // uClaro: azimut central, ancho, cuánto despeja; uHumo: x, y, z de la boca y alto
float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float r3(vec3 p) { vec3 i = floor(p), f = p - i; f = f * f * f * (f * (f * 6. - 15.) + 10.); vec2 e = vec2(0., 1.); return mix(mix(mix(h3(i), h3(i + e.yxx), f.x), mix(h3(i + e.xyx), h3(i + e.yyx), f.x), f.y), mix(mix(h3(i + e.xxy), h3(i + e.yxy), f.x), mix(h3(i + e.xyy), h3(i + e.yyy), f.x), f.y), f.z); }
float fb(vec3 p, int n) { float s = 0., a = .5; for (int i = 0; i < n; i++) { s += a * r3(p); p = p * 2.03 + vec3(17.1, 3.7, 9.2); a *= .5; } return s; }
float alt(vec3 p) { return p.z - uZA + dot(p.xy, p.xy) / (2. * 6371e3); }
uniform float uCelda;                 // tamaño de cada nube, en km
float dens(vec3 p, int n) {
  float h = (alt(p) - uCapa.x) / (uCapa.y - uCapa.x); if (h < 0. || h > 1.) return 0.;
  vec3 q = p / 1000. + vec3(uSemillaN); float az = atan(p.y - uOjo.y, p.x - uOjo.x), grupo = fb(vec3(q.xy / (uCelda * 4.5), 3.), 2) * 1.33, base = fb(vec3(q.xy / uCelda, uSemillaN), 3) * 1.14;
  float cub = uCubre + .34 * (grupo - .5) - uClaro.z * exp(-pow((az - uClaro.x) / uClaro.y, 2.)); float cuerpo = smoothstep(1. - cub, 1.34 - cub, base); if (cuerpo <= 0.) return 0.;
  float techo = .16 + .84 * cuerpo; float per = smoothstep(0., .05, h) * smoothstep(techo, techo * .35, h); float d = cuerpo * per; if (d <= .001) return 0.;
  // coliflor: bultos redondos (ruido doblado) que se comen la orilla, y arriba hebras más finas
  vec3 r = q * vec3(2.6, 2.6, 3.0) / uCelda * 1.6; float bul = 0., am = .5; for (int i = 0; i < n; i++) { bul += am * abs(r3(r) * 2. - 1.); r = r * 2.07 + vec3(9.1, 4.7, 2.3); am *= .52; }
  return clamp((d - bul * (.50 + .42 * h) - .02) * 4.2, 0., 1.);
}
float humo(vec3 p) { float z = (p.z - uHumo.z) / uHumo.w; if (z < -.01 || z > 1.) return 0.; vec2 c = uHumo.xy + vec2(.30, .56) * uHumo.w * z * z; float w = mix(150., 820., pow(z, .75)); vec3 q = p / vec3(420., 420., 560.); float b = fb(q + vec3(0., 0., -3.), 5), r = length(p.xy - c) / w; return clamp((1. - r * r - b * 1.45 + .16) * 1.7, 0., 1.) * smoothstep(1., .55, z) * smoothstep(-.01, .03, z); }
void main() {
  float az = uVentana.x - vQ.x * uVentana.y, el = vQ.y * vQ.y * uVentana.z; vec3 d = vec3(cos(el) * cos(az), cos(el) * sin(az), sin(el)); vec3 c = vec3(0.); float T = 1., dm = 0., wm = 0.;
  float mu = dot(d, uSol), f = mix(.70 * (1. - .2) * .25 + .10, .55, pow(max(mu, 0.), 6.)); vec3 arriba = cieloLimpio(vec3(0., 0., 1.)) * 1.35 + vec3(.05), abajo = vec3(.10, .115, .12) * 2.5; float j = azarPx(gl_FragCoord.xy);
  // entrada y salida de la capa, con la curvatura de la Tierra
  float s0 = max(sin(el), 1e-4), R = 6371e3, z0 = uOjo.z - uZA; float a0 = -R * s0 + sqrt(R * R * s0 * s0 + 2. * R * (uCapa.x - z0)), a1 = -R * s0 + sqrt(R * R * s0 * s0 + 2. * R * (uCapa.y - z0)); a1 = min(a1, 54000.);
  if (a0 < a1) { float n = uPasos, dt = (a1 - a0) / n, t = a0 + dt * j; dt = min(dt, 900.); for (float i = 0.; i < 220.; i++) { if (t > a1 || T < .02) break; vec3 p = uOjo + d * t; float q = dens(p, 5); if (q > .003) {
        float l = 0.; for (int k = 0; k < 8; k++) { float w = 45. * pow(1.5, float(k)); l += dens(p + uSol * w * (1.6 + .5 * j), 3) * w * .8; } float h = clamp((alt(p) - uCapa.x) / (uCapa.y - uCapa.x), 0., 1.), be = max(exp(-l * .016), .42 * exp(-l * .0022)), polvo = 1. - .55 * exp(-q * 7.);
        vec3 lz = SOL * f * 3.05 * be * polvo + mix(abajo, arriba, .25 + .75 * h) * (.55 + .45 * h); float e = q * .013 * min(dt, 260.), a = 1. - exp(-e); c += T * a * lz; dm += T * a * t; wm += T * a; T *= 1. - a; }
      t += q > .003 ? min(dt, 260.) * .7 : dt; } }
  if (wm > 0.) { float D = dm / wm; vec3 t = aireT(D, z0, z0 + D * s0), h = cieloLimpio(normalize(vec3(d.xy, .025 + d.z))) * uBruma.z; c = c * t + h * (1. - t) * (1. - T); }
  if (uHumo.w > 0.) { vec2 h = uHumo.xy - uOjo.xy; float D = dot(h, normalize(d.xy)), lado = abs(d.x * h.y - d.y * h.x) / length(d.xy); if (lado < 2800. && D > 0.) { float Th = 1.; vec3 ch = vec3(0.); float k0 = 1. / length(d.xy); for (int i = 0; i < 40; i++) { vec3 p = uOjo + d * k0 * (D - 1900. + 3800. * (float(i) + j) / 40.); float q = humo(p); if (q > .002) { float l = 0.; for (int k = 1; k <= 4; k++) l += humo(p + uSol * 110. * float(k)); float a = 1. - exp(-q * 1.25); ch += Th * a * (SOL * .42 * max(exp(-l * .70), .30) + arriba * .30); Th *= 1. - a; } }
    vec3 t = aireT(D, z0, uHumo.z - uZA + 600.), g = cieloLimpio(normalize(vec3(d.xy, .025 + d.z))) * uBruma.z; ch = ch * t + g * (1. - t) * (1. - Th); c = c + T * ch; T *= Th; } }
  sale = guardaC(c, 1. - T);
}
