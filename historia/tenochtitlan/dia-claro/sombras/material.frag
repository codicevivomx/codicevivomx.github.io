// material.frag — de qué está hecha cada cosa y cuánta luz devuelve. vD: gasto, grado (0 abajo, 1 arriba) y semilla; vM: metros sobre la superficie.
in vec3 vP, vN, vD; in vec2 vM; flat in int vMat;
#ifdef ATLAS
in vec2 vUl; uniform sampler2D uLuz;
#else
in vec4 vL;
#endif
#ifdef TALLA
in vec4 vPeso;
// pigmento de la talla: gana el de más peso, con el borde limpio aunque pase a media cara. x: material, y: qué tan firme
vec2 pigmento(float ruido) {
  float w[6]; w[0] = 1. - dot(vPeso, vec4(1.)) - vD.x; w[1] = vPeso.x; w[2] = vPeso.y; w[3] = vPeso.z; w[4] = vPeso.w; w[5] = vD.x; float a = -1., b = -1.; int k = 0;
  for (int i = 0; i < 6; i++) { if (w[i] > a) { b = a; a = w[i]; k = i; } else b = max(b, w[i]); }
  return vec2(k == 0 ? 4. : 17. + float(k), smoothstep(0., .16, a - b + (ruido - .5) * .10));
}
#endif
out vec4 sale; uniform float uDetalle; uniform vec3 uFranja;     // uDetalle: 1 completo, 0 sin relieve fino (nivel ligero)
uniform sampler2D uGrietas, uLaja, uCal, uPoro, uHojas;
#ifdef PIEL
uniform sampler2D uPiel;
#endif
#ifdef LEJOS      /* una lectura que aquí pesa cero no se hace. La imagen es la misma */
#define SI(k) if ((k) > 0.)
bool tiene(int m, uint a, uint b) { return ((m < 32 ? a >> m : b >> (m - 32)) & 1u) == 1u; }
const uint R2A = (1u << 2) | (1u << 10), R2B = (1u << 5) | (1u << 10) | (1u << 12), R3A = (1u << 1) | (1u << 2) | (1u << 3) | (1u << 4) | (1u << 5) | (1u << 17) | (1u << 18) | (1u << 19) | (1u << 20) | (1u << 21) | (1u << 22) | (1u << 23) | (1u << 24) | (1u << 31), R3B = 1u | (1u << 5) | (1u << 10) | (1u << 12) | (1u << 15);      // qué materiales usan r2 y r3
#else
#define SI(k)
#endif
const vec3 CAL = vec3(.835, .800, .735), VIEJA = vec3(.70, .625, .50), MUGRE = vec3(.47, .40, .31);
float R(float s, float o) { return texture(uRuido, vM / s + o).r; }
float lomas(float s, float o) { return texture(uRuido, vM / (s * 6.1) + o, .5).r * .50 + texture(uRuido, vM / (s * 1.7) + o, 1.5).g * .32 + texture(uRuido, vM / (s * .37) + o, 1.).r * .18; }     // manchas de orilla limpia que no se repiten a la vista
mat3 marco(vec3 N) {
  vec3 px = dFdx(vP), py = dFdy(vP); vec2 mx = dFdx(vM), my = dFdy(vM); vec3 a = cross(py, N), b = cross(N, px), T = a * mx.x + b * my.x, B = a * mx.y + b * my.y; float k = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20)); return mat3(T * k, B * k, N);
}
vec3 mancha(vec3 a, vec3 b, float k) { return mix(a, a * b / vec3(.80), clamp(k, 0., 1.)); }
// cal en capas: manos de distinto año, resanes, escurrimientos que bajan del canto, pie húmedo y desconchado en los cantos
vec3 cal(float px, float cerca, float medio, out vec3 nt, out float roca) {
  float ga = vD.x, gr = vD.y, se = vD.z, hilo = 0., hilo2 = 0.; vec3 g = vec3(0., 0., .5), e1 = vec3(.5, .5, 0.), e2 = e1; SI(medio) g = texture(uGrietas, vM / 7.3 + se).rgb; SI(cerca) e1 = texture(uCal, vM / 2.3).rgb; SI(medio) e2 = texture(uCal, vM.yx / 9.7 + .37).rgb;
#ifdef PIEL      /* las cuatro manchas grandes salen de una sola lectura; muy de cerca, la fina se vuelve a leer para que su orilla siga limpia */
  vec2 qp = vM / 62. + se * vec2(3.7, 5.3); vec4 pl = texture(uPiel, qp); float r1 = pl.r, r2 = pl.g, r13 = pl.b, r31 = pl.a, fi = 1. - smoothstep(.018, .03, px); SI(fi) r2 = mix(r2, texture(uRuido, qp * 12. + .4).r, fi);
#else
  float r1 = R(23., se), r2 = R(5.3, .4 + se), r13 = texture(uRuido, vM / 13. + se * 3.).r, r31 = texture(uRuido, vM / 31. + se * 7. + .2).r;
#endif
  vec3 a = CAL * (.93 + .14 * r1) * (.965 + .07 * se);
  float vieja = smoothstep(.56, .60, r13 * .72 + r2 * .30); a = mix(a, a * VIEJA / CAL, vieja * .42);                       // donde se cayó la última mano asoma la anterior, más amarilla
  float resane = smoothstep(.655, .675, r31 + (r2 - .5) * .10); a = mix(a, CAL * 1.03, resane * .65);                   // remiendo más blanco
  a *= .97 + .06 * (g.b - .5) * medio; a *= 1. - e1.b * .40 * cerca;
  float baja = smoothstep(.10, 1., gr) * smoothstep(.12, .60, r1 + .20), pared = 1. - smoothstep(.55, .9, abs(vN.z)); SI(baja * pared) { hilo = texture(uGrietas, vec2(vM.x / 6.1, vM.y / 34. + se * .7)).g; hilo2 = texture(uGrietas, vec2(vM.x / 21., vM.y / 90. + se)).g; }
  a = mancha(a, MUGRE, (smoothstep(.42, .95, hilo) * .95 + smoothstep(.45, .95, hilo2) * .50) * baja * pared * .50); a = mancha(a, MUGRE, (1. - smoothstep(0., .26, gr + (r2 - .5) * .28)) * pared * .50); a = mancha(a, MUGRE * .7, g.r * medio * .62);
  nt = vec3((e1.xy - .5) * .60 * cerca + (e2.xy - .5) * .55 * medio, 0.);
  roca = 0.; SI(min(medio, ga - .55)) roca = smoothstep(.55, .95, ga) * smoothstep(.49, .55, lomas(4.1, .4) + ga * .04) * .50 * medio; return a;
}
vec3 rojo(vec3 base, float r2, float r3, float medio) { float cae = smoothstep(.565, .595, lomas(3.1, .4)) * .92; return mix(vec3(.40, .070, .040) * (.80 + .40 * R(9., .7)) * (.85 + .3 * r3), base, cae * medio); }
vec3 escama(vec2 m) {           // x: borde, y: número al azar, z: qué tan adentro
  vec2 q = vec2(m.x / .21, m.y / .24); float f = floor(q.y), r = 9.; vec2 id = vec2(0.);
  for (int i = 0; i < 2; i++) { float g = f + float(i); vec2 c = vec2(q.x - .5 * mod(g, 2.), q.y - g); c.x -= floor(c.x + .5); float d = length(vec2(c.x * 1.15, (c.y + .05) * .92)); if (d < .72 && r > 1.) { r = d / .72; id = vec2(floor(q.x - .5 * mod(g, 2.) + .5), g); } }
  return vec3(smoothstep(.80, .93, r), h2(id + 7.), 1. - r);
}
// losas de laja con juntas, cal bruñida que se gastó por donde se pisa y manchas
vec3 losas(vec2 q, float px, float cerca, float medio, out vec3 nt, out float lisa) {
  vec3 l = texture(uLaja, q / 6.).rgb, l2 = texture(uLaja, q.yx / 23. + .3).rgb, e1 = vec3(.5); SI(cerca) e1 = texture(uCal, q / 2.3).rgb; float r3 = texture(uRuido, q / 1.7).g, zo = texture(uRuido, q / 83.).r, z2 = texture(uRuido, q / 29. + .4).r, j = 1. - smoothstep(.10, .40, l.r);
  vec3 a = vec3(.565, .515, .440) * (.78 + .40 * l.g) * mix(vec3(1.02, .99, .94), vec3(.95, .98, 1.04), l.b); a *= .92 + .16 * l2.g; float cal2 = smoothstep(.40, .72, texture(uRuido, q / 13.).r + .30 * (r3 - .5)); a = mix(a, vec3(.70, .655, .575), cal2 * .55 * (1. - j * .55));
  a = mix(a, a * vec3(1.05, .97, .84), smoothstep(.42, .72, zo) * .6); a *= 1. - .16 * smoothstep(.50, .84, z2); a = mancha(a, vec3(.34, .29, .23), j * .80 * clamp(medio * 1.2, 0., 1.)); a *= 1. - .10 * smoothstep(.55, .8, r3) * cerca;
  if (px > .04) { vec2 t = q / vec2(11.3, 7.7); t.x += .37 * floor(t.y); vec2 o = min(fract(t), 1. - fract(t)) * vec2(11.3, 7.7); float ve = smoothstep(.04, .12, px) * (1. - smoothstep(.5, 1.6, px)), ju = 1. - smoothstep(px * .35, px * 1.1, min(o.x, o.y)); a *= mix(1., (.93 + .13 * h2(floor(t) + 5.)) * (1. - .20 * ju), ve); }      // de lejos ya no se ven las losas, pero sí los tendidos en que se coló el piso (supuesto)
  nt = vec3(vec2(l.b - .5, l.g - .5) * .07 * medio + (e1.xy - .5) * .34 * cerca, 0.); lisa = cal2 * (1. - j); return a;
}
void main() {
#ifdef ESPEJO
  if (vP.z < uZA - .02) discard;
#endif
  vec3 V = vP - uOjo; float dist = length(V); V /= dist; float px = dist * uPx; vec3 N = normalize(vN);
#ifdef SOLO      /* un sombreador para un solo material: la tarjeta no carga con los demás */
  const int m = SOLO;
#else
  int m = vMat;
#endif
  bool planta = m == 12 || m == 30 || m == 31 || m == 34 || m == 41 || m == 33; if (planta && dot(N, V) > 0. && m != 34 && m != 12) N = -N;
  float cerca = (1. - smoothstep(.006, .05, px)) * uDetalle, medio = 1. - smoothstep(.05, .45, px), az = azarPx(gl_FragCoord.xy); vec3 nt = vec3(0.), a = vec3(.5); float roca = 0., esp = .02, rug = .9, tras = 0., alfa = 1.; float ga = vD.x, gr = vD.y, se = vD.z;
#ifdef LEJOS
  float r2 = .5, r3 = .5; if (tiene(m, R2A, R2B)) r2 = R(5.3, .4); if (tiene(m, R3A, R3B)) r3 = texture(uRuido, vM / 1.7).g;
#else
  float r2 = R(5.3, .4), r3 = texture(uRuido, vM / 1.7).g;
#endif
  vec4 lu;
#ifdef ATLAS
  lu = texture(uLuz, vUl);
#else
  lu = vL;
#endif
  vec3 indir = lu.rgb * lu.rgb * 2.;
#ifdef SIN_MATERIAL      /* para medir cuánto cuesta: un color por superficie; las hojas conservan su silueta */
  a = planta ? vec3(.10, .13, .04) : vec3(.62, .56, .47); if (m == 34) { float h = texture(uHojas, vM).a; alfa = clamp((h - .36) / max(fwidth(h), .001) + .5, 0., 1.); if (alfa < .04) discard; }
#else
  if (m == 0 || m == 16 || m == 17 || m == 37 || m == 21 || m == 44) { a = cal(px, cerca, medio, nt, roca); if (m == 16) { roca *= .6; nt *= .35; } if (m == 44) { float z = mod(vP.z - uFranja.x, uFranja.y); a = mix(a, rojo(a, r2, r3, medio), step(uFranja.y - uFranja.z, z) * step(z, uFranja.y - .05) * step(abs(N.z), .6)); } if (m == 17 && N.z > .7) { float li; a = losas(vP.xy + 3., px, cerca, medio, nt, li); rug = mix(.9, .55, li); esp = .03; roca *= .5; } if (m == 17 && N.z <= .7) { // canto de la plataforma: sillares largos, juntas de cal y golpes en la arista
      float bl = vM.x / 1.13, jx = abs(fract(bl) - .5) * 1.13, pz = h2(vec2(floor(bl), 3.)), gol = smoothstep(.60, .66, lomas(1.9, .4) + ga * .06) * smoothstep(.5, .9, ga); a = mix(a, vec3(.60, .55, .475) * (.86 + .26 * pz) * (.88 + .24 * r3), .62); a = mix(a, a * .62, (1. - smoothstep(.004, .012 + px, .565 - jx)) * medio); a = mix(a, vec3(.44, .395, .335) * (.85 + .3 * r3), gol * .55); nt *= .55; roca = 0.; } if (m == 37) { a = mix(a, vec3(.46, .36, .255) * (.85 + .3 * r3), roca * .55 + .45 * medio * smoothstep(.66, .70, texture(uRuido, vM / 17. + se * 5.).r + (r2 - .5) * .2)); roca = 0.; } }
  else if (m == 1) { // escalinata: sillares de basalto con lechada de cal; donde se pisa la cal se fue y asoma la piedra
    float lj = smoothstep(.16, .50, fwidth(vM.y) / .557), huella = smoothstep(.45, .75, N.z), i = floor(vM.y / .557), sil = (vM.x + 50. + mod(i, 2.) * .35) / .70, bl = floor(sil), jx = abs(fract(sil) - .5) * .70, q = R(1.9, .2), y = abs(abs(vM.x) - 9.);
    vec3 b = vec3(.5, .5, 0.); SI(cerca) b = texture(uPoro, vM / .62).rgb; vec3 lech = cal(px, cerca, medio, nt, roca) * vec3(.80, .775, .73), pie = vec3(.225, .208, .192) * (.70 + .62 * h2(vec2(bl, i))) * (.80 + .45 * r3) * (1. - .45 * b.b * cerca); roca = 0.;
    float paso = exp(-y * y / 26.), suelto = h2(vec2(bl * 1.7, i + 31.)), gana = smoothstep(.34, .66, paso * .86 + (suelto - .5) * .46 + (lomas(3.3, .4) - .5) * .55), pr = clamp(gana * .92 + .26 + .20 * (q - .5), 0., 1.), pp = clamp(gana * .50 + ga * .50 * gana + (1. - smoothstep(0., .35, gr)) * .30, 0., 1.);     // la cal se cae sillar por sillar, más por las dos sendas de en medio
    a = mix(lech, pie, mix(pp, pr, huella)); a = mix(a, a * .62, (1. - smoothstep(.006, .016 + px, .35 - jx)) * medio * .8); nt.xy = nt.xy * .5 + (b.xy - .5) * .9 * cerca * pr;
    float som = mix(mix(.20, .92, smoothstep(0., .74, gr)), mix(.38, 1.06, smoothstep(0., .55, gr)), huella); som = mix(som, .70, lj); a *= som; indir *= mix(som, 1., .35); a *= .92 + .16 * texture(uRuido, vec2(vM.x / 13.7, vM.y / 47.) + .13).r; rug = .7; esp = .03 * huella; }
  else if (m == 2 || m == 42) { a = rojo(cal(px, cerca, medio, nt, roca), r2, r3, medio); roca *= .6; }
  else if (m == 3) { vec3 b = cal(px, cerca, medio, nt, roca); float x = abs(fract(vM.x / 1.55) - .5) * 1.55, d = max(px * .7, .012); a = mix(b, vec3(.045, .235, .42) * (.82 + .36 * r3), smoothstep(.40 + d, .40 - d, x) * (1. - .30 * smoothstep(.565, .595, lomas(3.1, .4)))); roca *= .6; }
  else if (m == 5) a = vec3(.045, .235, .42) * (.82 + .36 * r3);
  else if (m == 23 || m == 24) { // cuerpo de la serpiente: escamas pintadas sobre estuco, vientre claro
    vec3 e = escama(vM), c0 = m == 23 ? vec3(.040, .235, .40) : vec3(.60, .33, .075), b = cal(px, cerca, medio, nt, roca); float v = smoothstep(1.02, 1.08, abs(vM.x)), lo = lomas(1.2, .4) + (e.x - .5) * .05, claro = smoothstep(.54, .64, lo) * medio, gas = smoothstep(.628, .650, lo) * medio; a = c0 * (.66 + .62 * e.y) * (.84 + .3 * r3); a = mix(a, a * 1.35 + .02, e.z * .35); a = mix(a, a * 1.18 + vec3(.075, .085, .085), claro * .55);
    a = mix(a, m == 23 ? vec3(.012, .045, .075) : vec3(.16, .06, .02), e.x * .85); a = mix(a, b, max(v, gas * .55)); nt.xy = nt.xy * .8 + vec2(0., (e.z - .35) * .30) * cerca * (1. - v); roca = 0.; rug = .62; esp = .035; }
#ifdef TALLA
  else if (m == 4 || (m >= 18 && m <= 22)) { // basalto tallado y pintado: el grano se toma por tres caras para que no se estire; el pigmento se gastó en los salientes
    vec2 pg = pigmento(r3); int k = m == 4 ? int(pg.x + .5) : m; vec3 w = pow(abs(N), vec3(4.)); w /= w.x + w.y + w.z; vec3 q = vP / .55, bx = vec3(.5), by = bx, bz = bx; SI(cerca) { bx = texture(uPoro, q.yz).rgb; by = texture(uPoro, q.xz).rgb; bz = texture(uPoro, q.xy).rgb; } float b = bx.b * w.x + by.b * w.y + bz.b * w.z; vec3 g3 = vec3(0., bx.x - .5, bx.y - .5) * w.x + vec3(by.x - .5, 0., by.y - .5) * w.y + vec3(bz.x - .5, bz.y - .5, 0.) * w.z;
    vec3 pi = vec3(.185, .170, .160) * (.75 + .6 * r3), c0 = k == 18 ? vec3(.42, .060, .035) : k == 19 ? vec3(.62, .33, .055) : k == 20 ? vec3(.040, .235, .40) : k == 21 ? CAL * .95 : vec3(.030, .027, .030); float t2 = texture(uRuido, (vP.xy + vP.zz) / 1.3).r, t3 = texture(uRuido, vP.yz / .7 + vP.x).g, des = smoothstep(.50, .66, t2 * .45 + t3 * .55);
    a = k == 4 ? pi : mix(mix(pi, c0 * (.76 + .48 * t3), pg.y), pi, des * .22); a *= 1. - .45 * b * cerca; N = normalize(N - (g3 - N * dot(g3, N)) * .75 * cerca); nt = vec3(0.); rug = .60; esp = .035; }
#endif
  else if (m == 4 || m == 13 || m == 14) roca = 1.;
  else if (m == 7) { float li; a = losas(vP.xy, px, cerca, medio, nt, li); rug = mix(.9, .55, li); esp = .03; }
  else if (m == 8 || m == 38) { float v = texture(uGrietas, vec2(vM.y / .9, vM.x / 5.) + se).g; a = vec3(.30, .215, .135) * (.55 + .9 * v) * (.8 + .4 * se); }
  else if (m == 9) { float p = texture(uGrietas, vec2(vM.x / 1.6, vM.y / 9.)).g * .6 + texture(uRuido, vM / vec2(.7, 3.)).g * .5; a = mix(vec3(.52, .405, .225), vec3(.395, .350, .285), smoothstep(.25, .85, se * .8 + (texture(uRuido, vP.xy / 5.1).r - .5) * .9)) * (.50 + .95 * p) * (.88 + .24 * se); nt.x = (p - .5) * .7 * medio; a *= .74 + .26 * gr; indir *= 1.15; }
  else if (m == 10) { a = mix(vec3(.46, .34, .22), CAL * .8, step(.5, se)) * (.85 + .3 * r2); }
  else if (m == 11) { // tierra con pasto ralo de noviembre: mancha grande deshecha por matas chicas, verde donde hay humedad y seco en la orilla
    float g0 = texture(uRuido, vP.xy / 29. + .3).r, g1 = texture(uRuido, vP.yx / 5.3 + .1).g, g2 = texture(uRuido, vP.xy / 1.37).r, w = g0 * .55 + g1 * .27 + g2 * .18 * medio + .09 * (1. - medio), v = smoothstep(.45, .72, w); a = vec3(.36, .285, .195) * (.72 + .42 * texture(uRuido, vP.xy / 17.).r + .18 * g1);
    a = mix(a, mix(vec3(.265, .225, .105), vec3(.130, .155, .052), smoothstep(.25, .85, v)) * (.78 + .44 * g2), v * .66); }
  else if (m == 45) { // azotea: terrado con cal bruñida, más gris y manchado que el muro; el agua corre hacia el caño
    float z = texture(uRuido, vP.xy / 6.1 + se * 9.).r, y = texture(uRuido, vP.yx / 1.9 + se).g; a = mix(vec3(.66, .605, .52), vec3(.50, .435, .345), smoothstep(.40, .66, z * .7 + y * .3)) * (.90 + .16 * se); a = mix(a, CAL * .97, smoothstep(.56, .66, texture(uRuido, vP.xy / 9.7 + se * 4.).g) * .5); SI(cerca) nt = vec3((texture(uCal, vP.xy / 2.3).xy - .5) * .5 * cerca, 0.); }
  else if (m == 46) { // patio: tierra apisonada, más clara por donde se camina
    float z = texture(uRuido, vP.xy / 7.3 + se).r, y = texture(uRuido, vP.yx / 1.3).g; a = mix(vec3(.47, .385, .275), vec3(.345, .27, .185), smoothstep(.36, .64, z * .75 + y * .25)) * (.92 + .16 * se); SI(cerca) nt = vec3((texture(uCal, vP.xy / 1.7).xy - .5) * .7 * cerca, 0.); }
  else if (m == 47) { // barda: adobe con una mano de cal que ya se fue por partes
    a = cal(px, cerca, medio, nt, roca); roca = 0.; float z = texture(uRuido, vM / 5.1 + se * 5.).r * .6 + texture(uRuido, vM / 1.3 + se).g * .4, hi = abs(fract(vM.y / .13) - .5) * 2.; vec3 ad = vec3(.56, .455, .335) * (.84 + .30 * r3) * mix(1., .80 + .20 * smoothstep(.05, .30, hi), cerca); float cae = smoothstep(.70 - .16 * se, .80 - .16 * se, z + (1. - smoothstep(0., .4, gr)) * .10); a = mix(a * .98, a * vec3(.86, .82, .76), smoothstep(.42, .62, z) * .6); a = mix(a, ad, cae * .75); }
  else if (m == 12) { a = mix(vec3(.052, .085, .026), vec3(.135, .172, .052), smoothstep(.2, .8, texture(uRuido, vP.xz / 3.1 + vP.y / 5.7).r)) * (.85 + .5 * fract(se * 3.7)); tras = .30; }      /* cuerpo de las copas lejanas */
  else if (m == 15) { a = vec3(.035, .027, .020); indir *= .45; }
  else if (m == 30 || m == 41) { float v = texture(uRuido, vec2(vM.x * 3., vM.y / 1.3) + se).g; vec3 v0 = mix(vec3(.085, .130, .034), vec3(.205, .240, .082), smoothstep(.15, .95, gr)); a = m == 41 ? vec3(.47, .365, .185) : mix(v0, vec3(.36, .30, .12), smoothstep(.70, .95, se) * .7); a = mix(a, vec3(.17, .115, .06), smoothstep(.30, .12, gr) * .75); a *= .72 + .56 * v; a *= .85 + .3 * fract(se * 7.7); tras = .42; esp = .035; rug = .45; }
  else if (m == 31) { a = vec3(.165, .098, .050) * (.7 + .6 * r3); }
  else if (m == 32) { float v = texture(uGrietas, vec2(vM.x / .50, vM.y / 7.) + se).g, w = texture(uGrietas, vec2(vM.x / .17, vM.y / 2.1) + .3).g; a = mix(vec3(.37, .265, .165), vec3(.52, .43, .32), smoothstep(.3, .9, gr)) * (.58 + .55 * v + .40 * w); { vec2 z = vec2(vM.y / .13 + .5 * step(.5, fract(vM.x / .12)), vM.x / .06), f = fract(z) - .5; float q = h2(floor(z)); nt.xy += f * vec2(.55, .35) * cerca * (.5 + q); a *= .965 + .07 * q; } a = mix(a, vec3(.50, .43, .33), ga * .45); a = mix(a, vec3(.075, .058, .036), smoothstep(.47, .30, gr + (r3 - .5) * .10) * .80); nt.x = (w - .4) * .8 * medio; esp = .03; rug = .6; }
  else if (m == 33) { a = vec3(.44, .34, .20) * (.6 + .6 * step(.5, fract(vM.y * 26. + vM.x * 9.))); }
#ifndef SIN_HOJAS
  else if (m == 34) { vec4 h = texture(uHojas, vM); alfa = clamp((h.a - .36) / max(fwidth(h.a), .001) + .5, 0., 1.); if (alfa < .04) discard; SI(.07 - px) { vec2 e = vec2(1. / 700., 0.); vec2 dh = vec2(texture(uHojas, vM + e.xy).b - texture(uHojas, vM - e.xy).b, texture(uHojas, vM + e.yx).b - texture(uHojas, vM - e.yx).b); nt = vec3(-dh * vec2(2.2, 1.6) * (1. - smoothstep(.012, .07, px)), 0.); } h.r *= .70 + .55 * h.b; a = mix(vec3(.040, .070, .020), vec3(.150, .190, .055), h.r) * (.62 + .62 * fract(se * 3.7)) * (.55 + .95 * texture(uRuido, vP.xz / 5.3 + vP.y / 9.1).r); a = mix(a, vec3(.20, .18, .06), smoothstep(.80, .98, fract(se * 5.3)) * .5); indir *= .40 + .60 * gr; tras = .50 * (.35 + .65 * h.g); }
#endif
  else if (m == 35) { a = vec3(.19, .145, .10) * (.6 + .8 * texture(uGrietas, vec2(vM.x / .4, vM.y / 3.)).g); }
  else if (m == 36) { float q = texture(uRuido, vP.xy / 3.7).r, z = texture(uRuido, vP.xy / 1.1 + .4).r; a = vec3(.215, .175, .110) * (.70 + .60 * q); a = mix(a, vec3(.065, .10, .026), smoothstep(.50, .62, z * .6 + q * .45) * step(vP.z, -1.32)); }          // lodo con manchas de planta sumergida
  else if (m == 40) { // zarzo de la orilla: varas acostadas que pasan por delante y por detrás de cada estaca
    float w = 1. - smoothstep(.010, .028, px), fx = vM.x / .34 + .06 * sin(vM.y * 3.), ix = floor(fx), fy = vM.y / .062 + .35 * sin(vM.x / .9), iy = floor(fy), y = fract(fy) - .5, t = abs(fract(fx) - .5) * 2., tr = mod(ix + iy, 2.), v = mix(texture(uGrietas, vec2(vM.y / 1.3, vM.x / 5.)).g, texture(uGrietas, vec2(vM.y / .21 + iy * .37, vM.x / 1.7)).g, w), to = mix(.5, h2(vec2(iy, floor(vM.x / 1.9 + iy * .37))), w), re = sqrt(max(0., 1. - 3.6 * y * y)), es = smoothstep(.74, .80, 1. - t) * mix(.5, tr, w);
    a = mix(vec3(.265, .190, .115), vec3(.215, .175, .130), to) * (.62 + .62 * v) * (.80 + .36 * to); a *= mix(.74, .34 + .66 * re, w) * mix(1., .82 + .24 * abs(tr - smoothstep(0., 1., fract(fx))), w); a = mix(a, vec3(.155, .108, .068) * (.7 + .6 * v), es); nt = vec3(es > .5 ? (fract(fx) - .5) * 2.6 : 0., es > .5 ? 0. : y * 1.7, 0.) * w; a = mix(a, vec3(.08, .066, .04), smoothstep(.45, .1, gr)); indir += vec3(.165, .160, .140) * clamp(1.25 - (vP.z + 1.3), .3, 1.); }      /* más la luz que devuelven el agua y la orilla de enfrente */
  else if (m == 39) { // sierra: bosque, zacatonal, arena volcánica y nieve, según la altura sobre el lago
    float h = gr * 3400., q = texture(uRuido, vP.xy / 5200.).r, w = texture(uRuido, vP.yx / 1700. + .3).r, u = texture(uRuido, vP.xy / 700.).r; h += (q - .5) * 500. + (w - .5) * 260.; nt = vec3((w - .5) * .55, (u - .5) * .45, 0.);
    a = mix(vec3(.17, .155, .075), vec3(.045, .070, .034), smoothstep(150., 520., h)); a = mix(a, vec3(.20, .175, .095), smoothstep(1500., 1800., h)); a = mix(a, vec3(.155, .130, .115), smoothstep(2080., 2320., h)); a = mix(a, vec3(.88, .90, .93), smoothstep(2560., 2720., h + (w - .5) * 260. + 160. * (vN.y - vN.x)));
  }
  if (roca > 0.) {
#ifdef LEJOS
    if (!tiene(m, R2A, R2B)) r2 = R(5.3, .4);
#endif
    vec3 b = vec3(.5, .5, 0.), b2 = b; SI(cerca) b = texture(uPoro, vM / .62).rgb; SI(medio) b2 = texture(uPoro, vM / 2.9 + .3).rgb; vec3 g = vec3(.20, .185, .175) * (.75 + .5 * r2) * (1. - .5 * b.b * cerca); a = mix(a, g, roca); nt.xy = mix(nt.xy, (b.xy - .5) * 1.3 * cerca + (b2.xy - .5) * .8 * medio, roca); rug = mix(rug, .75, roca); }
  if (m == 14 && vP.z < .5) { a *= mix(vec3(.34, .31, .26), vec3(1., .95, .87), smoothstep(-1.3, .6, vP.z)); }      // embarcaderos: la piedra está mojada junto al agua
#endif
  a = mancha(a, vec3(.50, .43, .35), (1. - lu.a) * .55 * float(!planta && m != 39)); nt.xy *= smoothstep(.02, .28, abs(dot(N, V)));
  vec3 n = N; if (m == 39) n = normalize(N + vec3(nt.xy, 0.)); else if (dot(nt.xy, nt.xy) > 0.) n = normalize(marco(N) * vec3(nt.xy, 1.));
  float nl = max(dot(n, uSol), 0.), s = m == 39 ? 1. : planta ? sombraEn(vP + V * -.01, dot(N, uSol) > 0. ? N : -N, az) : sombraEn(vP, N, az); s *= smoothstep(-.02, .08, planta ? 1. : dot(N, uSol));
  float dif = planta ? mix(nl, .5 * (abs(dot(n, uSol)) + .35), .5) : nl; vec3 c = a * (SOL * s * dif + indir * (1. + .35 * (n.z - N.z)));
  if (tras > 0.) { float at = max(dot(V, uSol) * .5 + .5, 0.); c += a * vec3(1.15, 1.25, .55) * SOL * s * tras * max(-dot(N, uSol) * .6 + .35, 0.) * (.5 + at); }          // la hoja deja pasar luz
  if (esp > .025) { vec3 H = normalize(uSol - V); float e = 2. / max(rug * rug * rug * rug, .002) - 2.; c += SOL * s * esp * (e + 2.) / 8. * pow(max(dot(n, H), 0.), e) * nl; }
  c = aire(c, vP);
#ifdef ESPEJO
#ifndef SIN_HOJAS
  if (alfa < .5) discard;
#endif
  sale = guardaC(c, 1.);
#else
  sale = guardaC(c, alfa);
#endif
}
