// estilo-c.frag — lo más realista: cal irregular, escurrimientos, cantos gastados, basalto con poros, laja pulida, aire y exposición de cámara.
uniform sampler2D uEstuco, uBasalto;
const vec3 SOL = vec3(1.0, .60, .285) * 2.85;
vec3 agx(vec3 c) {               // curva AgX (T. Sobotka; ajuste polinómico de B. Wrensch, MIT)
  c = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104) * c;
  c = clamp((log2(max(c, 1e-6)) + 12.47393) / 16.5, 0., 1.); vec3 x2 = c * c, x4 = x2 * x2;
  c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + .4298 * x2 + .1191 * c - .00232;
  float l = dot(c, vec3(.2126, .7152, .0722)); c = pow(max(c, 0.), vec3(1.52)); l = dot(c, vec3(.2126, .7152, .0722)); c = l + (c - l) * 1.40;
  return clamp(mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116) * c, 0., 1.);
}
vec3 cieloC(vec3 d) { vec3 c = cieloDe(d); return c * c * 2.2; }
vec3 aire(vec3 c, float d, vec3 v) {
  float z0 = uOjo.z + 1.3, dz = v.z * d, k = abs(dz) < .01 ? 1. : (1. - exp(-dz / 55.)) / (dz / 55.);      // neblina que se asienta
  float t = d * .00013 + d * .00030 * exp(-max(z0, 0.) / 55.) * clamp(k, 0., 12.); vec3 f = 1. - exp(-t * vec3(.82, 1., 1.22));
  vec3 h = horizonteDe(v); h = h * h * 2.2; return mix(c, h * vec3(.80, .82, .92), f);
}
vec3 oscurece(vec3 c, float k) { return c * mix(vec3(1.), vec3(.50, .43, .36), k); }
#ifdef CIELO
void main() {
  vec3 d = normalize(vD4.xyz / vD4.w - uOjo); vec3 c = cieloC(vec3(d.xy, max(d.z, .002))); float t; vec4 s = sierraDe(d, t);
  if (t > 0.) { vec3 h = horizonteDe(d); h = h * h * 2.2; float niev = smoothstep(.76, .86, s.b); vec3 a = mix(vec3(.12, .15, .11), vec3(.20, .17, .14), smoothstep(.25, .8, s.b)); a = mix(a, vec3(.85), niev); vec3 r = a * (SOL * s.r * .95 + vec3(.26, .34, .52)); float f = 1. - exp(-s.g * 80. * .020); r = mix(r, h * vec3(.80, .84, 1.0), f); c = mix(c, r, t); }
  sale = vec4(agx(c * uExp), 1.); sale.rgb = mix(vec3(.33, .27, .25), sale.rgb, smoothstep(-.12, -.05, d.z)); /* bajo el horizonte sólo asoma por rendijas entre piezas: sombra, no cielo */
}
#else
void main() {
#ifdef TALLA
  funde();
#endif
  if (vMat == 11 && abs(vP.x) < 62. && abs(vP.y) < 60.) { sale = vec4(.20, .19, .21, 1.); return; }      // suelo de la isla visto por una rendija bajo el templo: sombra
  vec3 V = vP - uOjo; float dist = length(V); V /= dist; vec3 N = normalize(vN); if (vMat == 1) { float q = smoothstep(.14, .36, dist * uPx / .30); N = normalize(mix(N, vec3(-.71, 0., .71), q)); borra = 1. + 7. * q; }      // peldaños de dos píxeles: vale la luz del conjunto, sin muaré
  float px = dist * uPx, cerca = 1. - smoothstep(12., 60., dist), medio = 1. - smoothstep(60., 260., dist);
  float ga = vD.x, gr = vD.y, se = vD.z; int m = vMat; if (N.z > .95 && (vMat == 0 || vMat == 16)) { ga = 0.; gr = .5; } mat3 F = marco(N); Luz L = luzEn(vec2(0.), vec2(0.));
#ifdef AGUA
  { vec2 q = vP.xy; float k = exp(-dist / 900.); vec3 n = vec3((texture(uRuido, q / 23. + uT * .012).rg - .5) * .05 * k + (texture(uRuido, q / 7.1 - uT * .02).gr - .5) * .06 * k, 1.); n = normalize(n); vec3 r = reflect(V, n); r.z = abs(r.z) + .012 + .16 * smoothstep(200., 1500., dist); float t; vec4 s = sierraDe(normalize(r), t); float fr = .03 + .97 * pow(1. - max(dot(-V, n), 0.), 5.);
    vec3 c = mix(vec3(.022, .050, .062), cieloC(normalize(r)) * mix(1., .55, t), clamp(fr * 1.05, 0., .72)); c = aire(c, dist, V); sale = vec4(agx(c * uExp), 1.); return; }
#endif
#ifdef COPA
  { float s = se, d = copaD(vM, s); if (d > 0.) discard; vec3 T = normalize(cross(vec3(0., 0., 1.), N)); float k = texture(uRuido, vM * vec2(.35, .8) + s * 5.).g; vec3 n = normalize(N * .6 + T * vM.x * 1.3 + vec3(0., 0., (vM.y - .4) * .8) + (k - .5) * 1.1); vec3 a = mix(uPal[12], uPal[12] * vec3(1.7, 1.25, .7), s * .7) * (.55 + .9 * k); if (vM.y < .12) a = uPal[8] * .6;
    vec3 c = a * (SOL * L.sol * max(dot(n, uSol), 0.) + L.cielo * (.45 + .55 * vM.y)); sale = vec4(agx(aire(c, dist, V) * uExp), 1.); return; }
#endif
  float r3 = texture(uRuido, vM / 1.7).g;
#ifdef TALLA
  vec2 pg = pigmento(r3); if (m == 4) m = int(pg.x + .5);
#endif
  vec3 a = uPal[m]; float rug = .9, esp = .02; vec3 nt = vec3(0.); vec3 e1 = texture(uEstuco, vM / 2.3).rgb, e2 = texture(uEstuco, vM.yx / 9.7 + .37).rgb; vec3 gt = texture(uGrietas, vM / 7.3).rgb; float r1 = R(19., .1), r2 = R(5.3, .4);
  bool cal = m == 0 || m == 2 || m == 3 || m == 10 || m == 16 || m == 17 || m == 1; float roca = 0., piso = m == 11 ? 1. : 0.;
  if (m == 3) { float f = franjaAzul(vM, max(px * .7, .012) + .02 * r3); a = mix(uPal[21], uPal[5], f); }
  if (cal) {
    // mano de cal: cada resane tiene su tono; la cal se aclara y se mancha por zonas
    float parche = smoothstep(.60, .64, texture(uRuido, vM / 41. + se).r + (r2 - .5) * .22); a *= .90 + .22 * (r1 - .3) + .10 * (gt.b - .5) * medio; a = mix(a, a * vec3(1.07, 1.05, 1.02) + .02, parche * .55);
    nt.xy = ((e1.xy - .5) * .55 * cerca + (e2.xy - .5) * .60 * medio) * (m == 1 ? .6 : 1.); a *= 1. - e1.b * .45 * cerca;
    float grieta = gt.r * medio * (m == 1 ? .35 : 1.); a = oscurece(a, grieta * .85);
    // escurrimiento: baja del canto, por hilos, y se pierde
    if (m != 1) { float hilo = texture(uGrietas, vec2(vM.x / 6.1, vM.y / 34. + se * .7)).g; float baja = smoothstep(.15, 1., gr) * smoothstep(.10, .55, r1 + .25); a = oscurece(a, clamp(hilo * 1.5 * baja * (.35 + .65 * abs(N.z - 1.)), 0., .55)); float pie = 1. - smoothstep(0., .30, gr + (r2 - .5) * .25); a = mix(a, a * vec3(.80, .74, .64), pie * .55); }
    a = oscurece(a, (1. - L.ao) * .55);
    // canto gastado: asoma la piedra
    float canto = smoothstep(.55, .95, ga) * smoothstep(.40, .66, r2 * .6 + r3 * .55 + ga * .12); roca = canto * (m == 10 ? .3 : m == 1 ? .30 : .85) * medio * mix(.15, 1., smoothstep(.05, .30, abs(dot(N, V))));
  }
  if (m == 1) { // peldaño: huella pulida al centro, ángulo sucio y cada hilada con su tono
    float cl = h1(floor(se * 128. + .5)), lejos = smoothstep(.18, .52, fwidth(vM.y) / .557), hu = smoothstep(.5, .9, N.z), y = abs(abs(vP.y) - 9.), uso = exp(-y * y / 14.); a *= .90 + .16 * cl; a = mix(a, vec3(.42, .38, .33), uso * .38 * (.5 + .8 * r2)); rug = mix(.9, .45, uso * hu);
    float rin = (hu > .5 ? 1. - smoothstep(.05, .5, gr) : 1. - smoothstep(0., .16, gr)); a = oscurece(a, mix(rin * .75, .22, lejos)); float jun = 1. - smoothstep(.0, .010 + px * .6, abs(fract((vM.x + cl * 3.) / .72 + (r2 - .5) * .02) - .5) * .72); a = oscurece(a, jun * .5 * cerca); a *= 1. + .10 * smoothstep(.75, 1., gr) * (1. - hu) * (1. - lejos);
  }
  if (m == 7 || m == 17) { // piso de laja con lechada de cal bruñida
    vec2 q = m == 7 ? vP.xy : vP.xy * 1.0 + 3.; vec3 l = texture(uLaja, q / 6.).rgb; vec3 l2 = texture(uLaja, q.yx / 23.).rgb; float j = 1. - smoothstep(.12, .42, l.r), lj = clamp(medio * 1.2, 0., 1.);
    if (N.z > .7) { a = mix(a, uPal[7] * (.80 + .38 * l.g) * mix(vec3(1.), vec3(.94, .97, 1.05), l.b), lj); a = oscurece(a, j * .60 * lj); float cal2 = smoothstep(.35, .75, texture(uRuido, q / 13.).r + .25 * (r3 - .5)); a = mix(a, vec3(.70, .63, .53), cal2 * .45 * (1. - j * .5)); float zo = texture(uRuido, q / 83.).r, z2 = texture(uRuido, q / 29. + .4).r; a = mix(a, a * vec3(1.16, .98, .80), smoothstep(.42, .72, zo) * .8); a *= 1. - .14 * smoothstep(.50, .84, z2); a = mix(a, vec3(.46, .38, .30), smoothstep(.56, .86, z2 * .6 + zo * .4 + r3 * .12) * .40); nt.xy = vec2(l.b - .5, l.g - .5) * .05 * medio + (e1.xy - .5) * .35 * cerca; rug = mix(.92, .58 + .25 * cal2, cerca); esp = mix(.004, .03, cerca); piso = 1.; }
  }
  if (m == 4 || m == 13 || m == 14) { roca = 1.; }
  if (roca > 0.) { vec3 b = texture(uBasalto, vM / .62).rgb, b2 = texture(uBasalto, vM / 2.9 + .3).rgb; vec3 g = (m == 14 ? uPal[14] : uPal[4]) * (.75 + .5 * r2) * (1. - .5 * b.b * cerca); a = mix(a, g, roca); nt.xy = mix(nt.xy, (b.xy - .5) * 1.3 * cerca + (b2.xy - .5) * .8 * medio, roca); esp = mix(esp, .03, roca); rug = mix(rug, .72, roca); if (m == 14) a = mix(a, uPal[0] * .9, smoothstep(.45, .6, r1 + .2) * .7); }
#ifdef TALLA
  { // piedra tallada: el grano se toma por tres caras para que no se estire; la pintura mineral se gastó en los salientes
    vec3 w = pow(abs(N), vec3(4.)); w /= w.x + w.y + w.z; vec3 q = vP / .55, bx = texture(uBasalto, q.yz).rgb, by = texture(uBasalto, q.xz).rgb, bz = texture(uBasalto, q.xy).rgb; float b = bx.b * w.x + by.b * w.y + bz.b * w.z; vec3 g3 = vec3(0., bx.x - .5, bx.y - .5) * w.x + vec3(by.x - .5, 0., by.y - .5) * w.y + vec3(bz.x - .5, bz.y - .5, 0.) * w.z;
    vec3 pi = uPal[4] * (1.0 + .9 * r3); float t2 = texture(uRuido, (vP.xy + vP.zz) / 1.3).r, t3 = texture(uRuido, vP.yz / .7 + vP.x).g; float des = smoothstep(.50, .66, t2 * .45 + t3 * .55); if (m >= 18 && m <= 22) a = mix(mix(pi, a * (.66 + .6 * t3), pg.y), pi, des * .55); else if (m == 4) a = pi; else a *= .8 + .4 * t3;
    a *= 1. - .45 * b * cerca; a = oscurece(a, (1. - L.ao) * .95); N = normalize(N - (g3 - N * dot(g3, N)) * .85 * cerca); F = mat3(F[0], F[1], N); nt.xy = vec2(0.); rug = .72; esp = .035; }
#endif
  if (m == 23 || m == 24) { vec3 e = escama(vM); float vientre = smoothstep(1.02, 1.08, abs(vM.x)); vec3 c0 = m == 23 ? uPal[5] : uPal[6]; a = mix(c0 * (.72 + .5 * e.y), uPal[21] * .9, max(vientre, 0.) ); a = mix(a, m == 23 ? vec3(.02, .05, .09) : vec3(.16, .06, .02), e.x * (1. - vientre) * .8); a *= .85 + .3 * r3; nt.xy = (e1.xy - .5) * .5 * cerca; rug = .6; esp = .035; a = oscurece(a, (1. - L.ao) * .6); }
  if (m == 8) { float v = texture(uGrietas, vM.yx / vec2(5., .9) + se).g, w = texture(uGrietas, vM / vec2(.9, 5.) + se).g; a *= .55 + 1.1 * mix(v, w, step(abs(N.z), .9)); a = oscurece(a, .3 * r3); }
  if (m == 9) { float p = texture(uGrietas, vec2(vM.x / 1.6, vM.y / 9.)).g * .6 + texture(uRuido, vM / vec2(.7, 3.)).g * .5; a *= .50 + .95 * p; a *= .85 + .3 * r1; nt.x = (p - .5) * .6 * medio; a = oscurece(a, (1. - gr) * .35); }
  if (m == 10) { a *= .80 + .42 * se; a = mix(a, vec3(.60, .47, .34), step(.72, fract(se * 7.3)) * .65); if (gr > .85 && N.z > .7) a *= .82; float pu = step(abs(fract(vM.x * .31 + se) - .5), .10) * step(gr, .62) * (1. - step(.5, N.z)); a = mix(a, vec3(.05, .035, .03), pu * .9); }
  if (m == 12) { float h = texture(uRuido, vP.xy / 3.1 + vP.z * .21).g; a *= .45 + 1.1 * h; a = mix(a, a * vec3(1.5, 1.25, .6), se * .5); if (N.z > .95) { float s = abs(fract(vP.y / 2.9) - .5); a = mix(a * 1.15, vec3(.13, .10, .06), smoothstep(.30, .42, s)); } }
  if (m == 11) { a *= .70 + .6 * texture(uRuido, vP.xy / 37.).r; a = mix(a, a * vec3(.8, .95, .7), texture(uRuido, vP.xy / 90. + .3).r * .5); }
  if (m == 15) { a = vec3(.05, .035, .025); }
  // hollín arriba de los braseros y alrededor del vano de las capillas
  if (vP.z > 34. && (cal)) { float q = L.fuego; a = mix(a, a * vec3(.42, .36, .32), clamp(q * .35 - .06, 0., .45) * smoothstep(.3, .7, r2 + .2)); }
  nt.xy *= smoothstep(.02, .28, abs(dot(N, V)));      // visto casi de canto, el relieve fino sólo sería ruido
  vec3 n = normalize(F * vec3(nt.xy, 1.)); float nl = max(dot(n, uSol), 0.), ng = max(dot(N, uSol), 0.); float s = L.sol * nl * smoothstep(-.02, .10, dot(N, uSol)); if (N.z > .7) s *= 1. + 1.05 * smoothstep(20., 90., dist) * (1. - smoothstep(.25, .6, ng));      // un piso áspero con sol rasante devuelve más luz que una superficie lisa
  float cu = .72 + .28 * L.ao; vec3 cie = L.cielo * vec3(.66, .80, 1.08) * mix(vec3(1.), vec3(1.30, 1.0, .80), piso * .9) * cu * (1. + .45 * (dot(n, vec3(0., 0., 1.)) - N.z));
  float par = .82 + .18 * sin(uT * 7.3 + vP.y) * sin(uT * 4.1 + vP.x * .7); vec3 fue = vec3(1., .42, .13) * L.fuego * uFuego * par;
  vec3 c = a * (SOL * s + cie + fue);
  if (m == 15) c += a * fue * 3. + vec3(1., .40, .12) * .05 * uFuego * par;
  float fr = esp + (1. - esp) * pow(1. - max(dot(n, -V), 0.), 5.) * (1. - rug); vec3 rf = reflect(V, n); if (rf.z > 0.) c += cieloC(normalize(rf)) * fr * .8 * cu; vec3 H = normalize(uSol - V); float e = 2. / max(rug * rug * rug * rug, .002) - 2.; c += SOL * s * esp * (e + 2.) / 8. * pow(max(dot(n, H), 0.), e) * .5;
  c = aire(c, dist, V); sale = vec4(agx(c * uExp), 1.);
}
#endif
