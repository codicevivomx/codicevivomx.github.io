// nubes.frag — cúmulos de buen tiempo y el humo del Popocatépetl, calculados en la tarjeta al cargar (una sola vez). Sale color premultiplicado y opacidad.
in vec2 vQ; out vec4 sale; uniform float uCubre, uSemillaN, uPasos, uDespeja;      // uDespeja: cuántas nubes menos hay fuera del primer cuadro
 uniform vec4 uClaro; uniform vec4 uHumo; uniform vec2 uCapa;    // uClaro: azimut central, ancho, cuánto despeja; uHumo: x, y, z de la boca y alto
float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float r3(vec3 p) { vec3 i = floor(p), f = p - i; f = f * f * f * (f * (f * 6. - 15.) + 10.); vec2 e = vec2(0., 1.); return mix(mix(mix(h3(i), h3(i + e.yxx), f.x), mix(h3(i + e.xyx), h3(i + e.yyx), f.x), f.y), mix(mix(h3(i + e.xxy), h3(i + e.yxy), f.x), mix(h3(i + e.xyy), h3(i + e.yyy), f.x), f.y), f.z); }
float fb(vec3 p, int n) { float s = 0., a = .5; for (int i = 0; i < n; i++) { s += a * r3(p); p = p * 2.03 + vec3(17.1, 3.7, 9.2); a *= .5; } return s; }
float alt(vec3 p) { return p.z - uZA + dot(p.xy, p.xy) / (2. * 6371e3); }
uniform float uCelda;                 // tamaño de cada nube, en km
float dens(vec3 p, int n) {
  float h = (alt(p) - uCapa.x) / (uCapa.y - uCapa.x); if (h < 0. || h > 1.) return 0.;
  vec3 q = p / 1000. + vec3(uSemillaN); float az = atan(p.y - uOjo.y, p.x - uOjo.x), grupo = fb(vec3(q.xy / (uCelda * 4.5), 3.), 2) * 1.33, base = fb(vec3(q.xy / uCelda, uSemillaN), 3) * 1.14;
  float cub = uCubre - uDespeja * smoothstep(.36, .62, abs(az - uClaro.x)) + .34 * (grupo - .5) - uClaro.z * exp(-pow((az - uClaro.x) / uClaro.y, 2.)); float cuerpo = smoothstep(1. - cub, 1.34 - cub, base); if (cuerpo <= 0.) return 0.;
  float techo = .16 + .84 * cuerpo; float per = smoothstep(0., .05, h) * smoothstep(techo, techo * .35, h); float d = cuerpo * per; if (d <= .001) return 0.;
  // coliflor: bultos redondos (ruido doblado) que se comen la orilla, y arriba hebras más finas
  vec3 r = q * vec3(2.6, 2.6, 3.0) / uCelda * 1.6; float bul = 0., am = .5; for (int i = 0; i < n; i++) { bul += am * abs(r3(r) * 2. - 1.); r = r * 2.07 + vec3(9.1, 4.7, 2.3); am *= .52; }
  return clamp((d - bul * (.50 + .42 * h) - .02) * 4.2, 0., 1.);
}
// humo del Popocatépetl: sale del cráter con fuerza, sube casi derecho, el viento lo dobla, se abre y se deshace. s: metros a favor del viento
const vec2 VIENTO = vec2(.799, .601); float eje(float s) { return uHumo.w * s / (s + 380.); }
float humo(vec3 p) {
  vec3 q = p - uHumo.xyz; float s = dot(q.xy, VIENTO), l = q.x * VIENTO.y - q.y * VIENTO.x, z = q.z; if (z < -40. || s < -900. || s > 9500.) return 0.;
  float a = -260., b = 9500.; for (int i = 0; i < 13; i++) { float m = (a + b) * .5, k = m + 380.; if (m - s + (eje(m) - z) * uHumo.w * 380. / (k * k) > 0.) b = m; else a = m; }      // el punto más cercano del eje, por mitades
  float sc = (a + b) * .5, ze = eje(sc), ed = max(sc, 0.) + max(ze, 0.), r = 88. + .27 * max(ze, 0.) + .17 * max(sc, 0.), no = length(vec2(s - sc, z - ze)) * sign(z - ze + .0001), e = length(vec2(no, l)) / r; if (e > 1.7) return 0.;
  float viejo = smoothstep(500., 6200., ed), av = 5.2 * log(1. + ed / 470.); vec3 u = vec3(l / r, no / r, av);      // el dibujo viaja con el humo: bultos que crecen al alejarse de la boca
  float bo = 0., am = .5; vec3 w = u * vec3(1.5, 1.5, 1.9) + 3.7; for (int i = 0; i < 4; i++) { bo += am * abs(r3(w) * 2. - 1.); w = w * 2.1 + vec3(5.1, 9.7, 2.3); am *= .5; } float ji = fb(u * vec3(1.7, 1.7, .85) + 11.3 + bo * .5, 5);
  float c = mix(1.16 - e * e - bo * 2.05, 1.15 - e * e * .75 - (ji - .22) * 3.0, smoothstep(.10, .60, viejo)) - viejo * .30; return clamp(c * mix(3.4, 1.2, viejo), 0., 1.) * mix(1., .05, pow(viejo, .6)) * smoothstep(-40., 10., z) * (1. - smoothstep(5600., 9200., sc)); }
void main() {
  float az = uVentana.x - vQ.x * uVentana.y, el = uVentana.w > 0. ? uVentana.w + vQ.y * uVentana.z : vQ.y * vQ.y * uVentana.z; vec3 d = vec3(cos(el) * cos(az), cos(el) * sin(az), sin(el)); vec3 c = vec3(0.); float T = 1., dm = 0., wm = 0.;
  float mu = dot(d, uSol), f = mix(.70 * (1. - .2) * .25 + .10, .55, pow(max(mu, 0.), 6.)); vec3 arriba = cieloLimpio(vec3(0., 0., 1.)) * 1.35 + vec3(.05), abajo = vec3(.10, .115, .12) * 2.5; float j = azarPx(gl_FragCoord.xy);
  // entrada y salida de la capa, con la curvatura de la Tierra
  float s0 = max(sin(el), 1e-4), R = 6371e3, z0 = uOjo.z - uZA; float a0 = -R * s0 + sqrt(R * R * s0 * s0 + 2. * R * (uCapa.x - z0)), a1 = -R * s0 + sqrt(R * R * s0 * s0 + 2. * R * (uCapa.y - z0)); a1 = min(a1, 54000.);
  if (a0 < a1 && uPasos > 0.) { float n = uPasos, dt = (a1 - a0) / n, t = a0 + dt * j; dt = min(dt, 900.); for (float i = 0.; i < 220.; i++) { if (t > a1 || T < .02) break; vec3 p = uOjo + d * t; float q = dens(p, 5); if (q > .003) {
        float l = 0.; for (int k = 0; k < 8; k++) { float w = 45. * pow(1.5, float(k)); l += dens(p + uSol * w * (1.6 + .5 * j), 3) * w * .8; } float h = clamp((alt(p) - uCapa.x) / (uCapa.y - uCapa.x), 0., 1.), be = max(exp(-l * .016), .42 * exp(-l * .0022)), polvo = 1. - .55 * exp(-q * 7.);
        vec3 lz = SOL * f * 3.05 * be * polvo + mix(abajo, arriba, .25 + .75 * h) * (.55 + .45 * h); float e = q * .013 * min(dt, 260.), a = 1. - exp(-e); c += T * a * lz; dm += T * a * t; wm += T * a; T *= 1. - a; }
      t += q > .003 ? min(dt, 260.) * .7 : dt; } }
  if (wm > 0.) { float D = dm / wm; vec3 t = aireT(D, z0, z0 + D * s0), h = cieloLimpio(normalize(vec3(d.xy, .025 + d.z))) * uBruma.z; c = c * t + h * (1. - t) * (1. - T); }
  if (uHumo.w > 0.) { vec2 h = uHumo.xy - uOjo.xy, dh = normalize(d.xy); float cr = d.x * VIENTO.y - d.y * VIENTO.x, D = dot(h, dh), sv = (h.x * d.y - h.y * d.x) / cr; vec2 al = h + VIENTO * clamp(sv, -300., 9000.); float C = dot(al, dh);      // sv: hasta dónde a favor del viento cruza esta mirada el plano del humo
    if (D > 0. && sv > -1500. && sv < 9500.) { float an = 420. + .55 * max(sv, 0.), k0 = 1. / length(d.xy), Th = 1.; vec3 ch = vec3(0.); for (int i = 0; i < 48; i++) { float w = 2. * an / 48.; vec3 p = uOjo + d * k0 * (C - an + w * (float(i) + j)); p.z -= dot(p.xy, p.xy) / (2. * 6371e3) * -.87; float q = humo(p); if (q > .002) { float l = 0.; for (int k = 1; k <= 5; k++) l += humo(p + uSol * 70. * float(k * k) * .6); float a = 1. - exp(-q * w * .012); ch += Th * a * (SOL * .60 * max(exp(-l * .55), .24) + arriba * .40); Th *= 1. - a; } }
      vec3 t = aireT(C, z0, uHumo.z - uZA + 600.), g = cieloLimpio(normalize(vec3(d.xy, .025 + d.z))) * uBruma.z; ch = ch * t + g * (1. - t) * (1. - Th); c = c * Th + ch; T *= Th; } }
  sale = guardaC(c, 1. - T);
}
