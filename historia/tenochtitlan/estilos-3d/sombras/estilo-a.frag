// estilo-a.frag — pintura en movimiento. Cada pincelada es una mancha pegada a la superficie: toma UN color, el de su centro, así que
// las sombras y los cambios de material avanzan a brochazos. Al acercarse, unas pinceladas se parten en otras más finas, una por una.
uniform sampler2D uPincel, uCerda; uniform float uTrazo;
const vec3 SOL = vec3(1.0, .72, .42) * 1.75;
vec3 tono(vec3 c) { c = max(c, 0.); c = c * (1. + c * .10) / (1. + c * .62); float l = dot(c, vec3(.25, .65, .10)); return clamp(l + (c - l) * 1.22, 0., 1.); }
vec3 lin(vec3 c) { return c * c * (.75 + .25 * c); }
vec3 cod(vec3 c) { return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }
vec3 cieloA(vec3 d) { float e = degrees(asin(clamp(d.z, -1., 1.))); float g = uT * .0035 * smoothstep(5., 16., e); float s = sin(g), c = cos(g); d.xy = mat2(c, s, -s, c) * d.xy; return lin(cieloDe(d)); }
vec3 aireA(vec3 c, float d, vec3 v, float id) { float t = max(d - 25., 0.) * .00042 + d * .00035 * exp(-max(vAlt(v, d), 0.) / 30.); vec3 h = lin(horizonteDe(v)); return mix(c, h * vec3(.92, .94, 1.04), clamp((1. - exp(-t)) * (.92 + .16 * id), 0., .93)); }
#ifdef ORILLA
in vec2 vQ; flat in vec4 vL1; flat in vec3 vL2, vN, vP; flat in int vMat; flat in vec2 vS;
void main() {
  float s = vS.x, c1 = texture(uCerda, vec2(vQ.x * vS.y * .022 + s * 7., vQ.y * .075 + s * 3.)).r, a = min((1. - vQ.y * vQ.y) * 2.0, min((1. + vQ.x) * 2.6, (1. - vQ.x) * 1.1)) + (c1 - .5) * 2.4; a = clamp((a - .45) * 2.4, 0., 1.); if (a < .02) discard;
  vec3 V = vP - uOjo; float dist = length(V); V /= dist; float k = h1(s * 17.), par = .85 + .15 * sin(uT * 7.3 + vP.y); vec3 al = uPal[vMat]; if (vMat == 3) al = mix(uPal[21], uPal[5], step(.6, k)); vec3 b = vL2 * vL2 * 1.6;
  float so = mix(vL1.r, vL1.g, uAv) * max(dot(vN, uSol), 0.); vec3 c = al * (SOL * so * (k < .4 ? vec3(1.30, 1.18, 1.0) : vec3(.96)) + b * vec3(.86, .78, 1.0) + vec3(1., .42, .12) * vL1.a * vL1.a * 40. * uFuego * par); if (k > .72) c *= vec3(.70, .58, .78);
  c *= .84 + .36 * c1; c = tono(c * uExp); a *= .92; sale = vec4(cod(aireA(c, dist, V, k)) * a, a); }
#elif defined(CIELO)
void main() { vec3 d = normalize(vD4.xyz / vD4.w - uOjo); sale = vec4(cod(cieloA(vec3(d.xy, max(d.z, -.004)))), 1.); sale.rgb = mix(vec3(.52, .43, .42), sale.rgb, smoothstep(-.12, -.05, d.z)); /* bajo el horizonte sólo asoma por rendijas entre piezas: sombra, no cielo */ }
#else
struct Bro { vec2 d; float id, cer; };
Bro lee(vec2 p, float T, float o) { vec2 u = p / T + o; u = (floor(u * 1024.) + .5) / 1024.; vec3 a = textureGrad(uPincel, u, vec2(0.), vec2(0.)).rgb; Bro b; b.d = (a.rg - .5) * .3125 * T; b.id = a.b; b.cer = texture(uCerda, u).r; return b; }
Bro brocha(vec2 p, float Tq, float o) {
  float k = log2(max(Tq, .3)), k0 = floor(k), f = k - k0; Bro a = lee(p, exp2(k0), o + k0 * .37), b = lee(p, exp2(k0 + 1.), o + (k0 + 1.) * .37); float w = smoothstep(b.id - .07, b.id + .07, f * 1.14 - .07); b.cer = mix(a.cer, b.cer, w); if (w < .5) { b.d = a.d; b.id = a.id; } return b; }
void main() {
#ifdef TALLA
  funde();
#endif
  if (vMat == 11 && abs(vP.x) < 62. && abs(vP.y) < 60.) { sale = vec4(.47, .40, .43, 1.); return; }      // suelo de la isla visto por una rendija bajo el templo: sombra
  vec3 V = vP - uOjo; float dist = length(V); V /= dist; vec3 N = normalize(vN); if (vMat == 1) { float q = smoothstep(.14, .36, dist * uPx / .30); N = normalize(mix(N, vec3(-.71, 0., .71), q)); borra = 1. + 7. * q; }      // peldaños de dos píxeles: vale la luz del conjunto, sin muaré
  int m = vMat; float ga = vD.x, gr = vD.y, se = vD.z; if (N.z > .95 && (vMat == 0 || vMat == 16)) { ga = 0.; gr = .5; }
#ifdef COPA
  { vec2 q = vM; float n = texture(uCerda, q * vec2(.22, .35) + se * 3.).r; float d = copaD(q, se) + (n - .5) * .5; if (d > 0.) discard; vec3 T = normalize(cross(vec3(0., 0., 1.), N)); vec2 qc = floor(q * vec2(3., 5.) + n * 2.) / vec2(3., 5.); vec3 no = normalize(N * .6 + T * qc.x * 1.4 + vec3(0., 0., (qc.y - .4))); vec3 a = mix(vec3(.05, .10, .055), vec3(.16, .15, .04), h2(qc + se)); Luz L = luzEn(vec2(0.), vec2(0.));
    vec3 c = tono(a * (SOL * 1.2 * L.sol * max(dot(no, uSol), 0.) + L.cielo * 1.3) * uExp); sale = vec4(cod(aireA(c, dist, V, .5)), 1.); return; }
#endif
  // dirección de la mano: de pie en los muros, acostada en peldaños, pisos y agua
  bool muro = abs(N.z) < .55 && m != 1; bool suelo = m == 7 || m == 11 || (m == 17 && N.z > .7); vec2 M = m == 25 ? vP.yx : suelo ? vP.xy : vM; vec2 p = muro ? M.yx : M, gs = vec2(1., 0.);
  if (suelo) { float z = texture(uRuido, vP.xy / 41.).r; gs = z > .56 ? vec2(.42, .908) : z < .43 ? vec2(.72, -.694) : gs; p = vec2(dot(M, gs), dot(M, vec2(-gs.y, gs.x))); }      // en el piso la mano cambia de rumbo por manchas: no son tablas
  float foco = max(max(exp(-dot(vP - vec3(-12., 0., 40.), vP - vec3(-12., 0., 40.)) / 700.), exp(-dot(vP - vec3(-51., 16., 1.8), vP - vec3(-51., 16., 1.8)) / 9.)), exp(-dot(vP - vec3(-56.6, 25., 1.5), vP - vec3(-56.6, 25., 1.5)) / 14.));
  float Tq = dist * uPx * uTrazo * (1.20 - .42 * foco); if (m == 1) Tq = min(Tq, 9.); if (suelo) Tq *= 1.40; else Tq *= mix(1., .50, smoothstep(60., 170., dist));
#ifdef TALLA
  Tq *= .72;
#endif
  vec2 temblor = vec2(textureLod(uRuido, p / 61., 4.5).r - .5, textureLod(uRuido, p / 61. + .37, 4.5).r - .5) * vec2(1.2, suelo ? 4. : 2.6); /* curva amplia de la mano, nunca fina */ Bro b = brocha(p + temblor, Tq, h1(float(m))); vec2 d = muro ? b.d.yx : b.d; if (m == 25) d = d.yx; if (suelo) d = vec2(d.x * gs.x - d.y * gs.y, d.x * gs.y + d.y * gs.x);
  // el mismo corrimiento, en píxeles, para llevar cualquier dato al centro de la pincelada
  vec2 jx = dFdx(vM), jy = dFdy(vM); float de = jx.x * jy.y - jy.x * jx.y; vec2 s = abs(de) < 1e-12 ? vec2(0.) : vec2(jy.y * d.x - jy.x * d.y, -jx.y * d.x + jx.x * d.y) / de; float ls = length(s); s *= min(1., 160. / max(ls, 1.));
  if (m == 1) { d.y = 0.; s = vec2(jy.y * d.x, -jx.y * d.x) / (abs(de) < 1e-12 ? 1e9 : de); s *= min(1., 160. / max(length(s), 1.)); }
  Luz L0 = luzEn(vec2(0.), vec2(0.)), L = luzEn(d, s); { float k = min(smoothstep(.35, .75, L.ao / max(L0.ao, .02)), smoothstep(.30, .65, dot(L.cielo, vec3(1.)) / max(dot(L0.cielo, vec3(1.)), .03))); L.sol = mix(L0.sol, L.sol, k); L.ao = mix(L0.ao, L.ao, k); L.cielo = mix(L0.cielo, L.cielo, k); L.fuego = mix(L0.fuego, L.fuego, k); }      // si el centro cayó bajo otra pieza, vale la luz de aquí
  vec2 mc = vM + d; vec3 Pc = vP + dFdx(vP) * s.x + dFdy(vP) * s.y; vec3 Nc = normalize(N + (dFdx(vN) * s.x + dFdy(vN) * s.y) * .8); float gc = clamp(gr + dFdx(gr) * s.x + dFdy(gr) * s.y, 0., 1.); float cer = b.cer, id = b.id, r1 = texture(uRuido, mc / 23.).r, r2 = h1(id * 91.7);
#ifdef AGUA
  { vec3 r = reflect(V, normalize(vec3((r2 - .5) * .10, (id - .5) * .10, 1.))); vec3 c = mix(vec3(.05, .10, .13), lin(horizonteDe(r)) * vec3(.80, .90, 1.05), .72) * (.82 + .36 * id); c *= .92 + .16 * cer; sale = vec4(cod(aireA(c, dist, V, id)), 1.); return; }
#endif
#ifdef TALLA
  vec2 pg = pigmento(cer); if (m == 4) m = int(pg.x + .5);
#endif
  vec3 a = uPal[m]; float junta = 0.;
  if (m == 3) a = mix(uPal[21], uPal[5] * (.75 + .6 * id), franjaAzul(vM + vec2(d.x * .10 + (cer - .5) * .05, 0.), .02 + fwidth(vM.x) * .7));
  if (m == 0 || m == 1 || m == 16 || m == 17) { a = mix(a, a * vec3(1.05, .93, .78), smoothstep(.45, .7, r1) * .8); a = mix(a, a * vec3(.86, .93, 1.04), step(.82, r2)); a = mix(a, vec3(.42, .36, .30), smoothstep(.5, 1., ga) * smoothstep(.35, .75, id) * .6); if (m != 1) { float hilo = texture(uGrietas, vec2(mc.x / 6.1, mc.y / 34. + se)).g; a *= 1. - .30 * hilo * gc; a *= mix(vec3(.80, .74, .72), vec3(1.), smoothstep(0., .22, gc)); } }
  if (m == 2) a *= .72 + .60 * id;
  if (m == 1) { float cl = h1(floor(se * 128. + .5)), lej = smoothstep(.18, .52, fwidth(vM.y) / .557), hu = smoothstep(.5, .9, N.z), y = abs(abs(vP.y) - 9.); a *= (.78 + .40 * mix(cl, texture(uCerda, vec2(vM.x / 14., se * 7.)).r, .5)) * (1. + .34 * lej); a = mix(a, a * vec3(1.05, 1., .92), lej); a = mix(a, vec3(.46, .38, .33), exp(-y * y / 14.) * .32 * id); junta = (hu > .5 ? 1. - smoothstep(.0, .5, gr) : 1. - smoothstep(0., .20 + .12 * id, gr)) * (1. - lej); a *= 1. + .16 * (1. - hu) * smoothstep(.7, 1., gr) * (1. - lej); }
  if (m == 7 || (m == 17 && N.z > .7)) { vec2 q = m == 7 ? Pc.xy : Pc.xy + 3.; vec3 l = texture(uLaja, q / 6.).rgb; float cq = 1. - smoothstep(30., 130., dist); a *= mix(1., .74 + .46 * l.g, cq); a = mix(a, a * vec3(.90, .94, 1.04), l.b * .6); junta = (1. - smoothstep(.10, .40, texture(uLaja, (m == 7 ? vP.xy : vP.xy + 3.) / 6.).r)) * cq * (.45 + .5 * id); float zo = texture(uRuido, Pc.xy / 83.).r; a = mix(a, a * vec3(1.16, .92, .74), smoothstep(.45, .75, zo) * .8); a = mix(a, a * vec3(.80, .90, 1.16), smoothstep(.45, .2, zo) * .7); a *= mix(vec3(1.), r2 > .66 ? vec3(1.22, 1.0, .84) : r2 > .33 ? vec3(1.0) : vec3(.82, .85, 1.04), .8); }
  if (m == 23 || m == 24) { vec3 e = escama(vM); float vi = smoothstep(1.0, 1.1, abs(vM.x)); a = mix((m == 23 ? uPal[5] : uPal[6]) * (.65 + .8 * e.y), uPal[21], vi); junta = e.x * (1. - vi) * .8; }
  if (m == 9 || m == 8) a *= .6 + .8 * id;
  if (m == 10) { a *= .74 + .5 * se; a = mix(a, vec3(.58, .40, .26), step(.72, fract(se * 7.3)) * .7); a *= .85 + .3 * id; float pu = step(abs(fract(vM.x * .31 + se) - .5), .10) * step(gr, .62) * (1. - step(.5, N.z)); a = mix(a, vec3(.09, .05, .07), pu * .8); }
  if (m == 12) { a = mix(a, a * vec3(2.0, 1.5, .5), id * .8); float su = abs(fract(vP.y / 2.9) - .5); a = mix(a, vec3(.16, .11, .07), smoothstep(.30, .42, su) * step(.95, N.z)); }
  if (m == 11) a = mix(a * (.7 + .5 * id), a * vec3(.7, 1.0, .6), r1);
#ifdef TALLA
  a *= .62 + .72 * id; if (int(pg.x) != 4 && r2 > .80) a = mix(a, uPal[4], .6);
#endif
  float nl = max(dot(Nc, uSol), 0.), so = L.sol * nl * smoothstep(-.02, .1, dot(N, uSol));
  // luz cálida y sombra azul: el pintor separa las temperaturas y rompe el color de mancha a mancha
  float par = .82 + .18 * sin(uT * 7.3 + vP.y) * sin(uT * 4.1 + vP.x * .7); vec3 som = L.cielo * mix(vec3(.72, .66, .98), vec3(1.0, .86, .80), smoothstep(.25, .8, id) * .55) * (.55 + .45 * L.ao) * 1.12;
  float piso = smoothstep(.6, .95, N.z) * (m == 1 ? .3 : 1.); som = mix(som, vec3(dot(som, vec3(.33))) * vec3(1.14, .95, .94), piso * .46); so *= 1. + piso * 1.0;
  vec3 c = a * (SOL * so * mix(vec3(1.), vec3(1.06, .92, .80), r2 * .6) + som + vec3(1., .42, .12) * L.fuego * uFuego * par); c *= mix(vec3(1.), vec3(.42, .30, .40), clamp((1. - L.ao) * .55 + junta * .62, 0., .85));
  c *= .86 + .28 * r2; c = mix(c, c.gbr * vec3(.9, .8, 1.1), (h1(id * 13.3) - .5) * .16);        // color roto
  c *= .80 + .42 * cer; c = mix(c, vec3(.34, .13, .055) * dot(c, vec3(1.0)), smoothstep(.26, .12, cer) * .38);     // la cerda deja ver la imprimatura
  if (m == 15) c = vec3(.035, .018, .02) + vec3(1., .36, .10) * .10 * uFuego * par * (1. - gc * .3);
  c = tono(c * uExp); sale = vec4(cod(aireA(c, dist, V, id)), 1.);
}
#endif
