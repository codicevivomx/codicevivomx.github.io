// estilo-b.frag — película animada: pocas formas, muy claras; el volumen se cuenta con grandes zonas de luz y sombra de color, cantos encendidos y
// adornos dibujados a mano donde importan. Nada de ruido fotográfico.
const vec3 SOL = vec3(1.0, .73, .43) * 2.12;
vec3 tono(vec3 c) { c = max(c, 0.); float l = max(c.r, max(c.g, c.b)); vec3 h = c / (1. + max(l - .55, 0.) * .72); float g = dot(h, vec3(.3, .6, .1)); return clamp(mix(vec3(g), h, 1.10), 0., 1.); }
vec3 cod(vec3 c) { return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }
vec3 lin(vec3 c) { return pow(c, vec3(2.2)); }
vec3 cieloB(vec3 d) { float e = degrees(asin(clamp(d.z, -1., 1.))), g = uT * .0045 * smoothstep(4., 14., e), s = sin(g), c = cos(g); d.xy = mat2(c, s, -s, c) * d.xy; return lin(cieloDe(d)) * 1.10; }
// el aire se acumula en capas que se leen una por una: cada plano lejano es un recorte más claro y más rosado
vec3 aireB(vec3 c, float d, vec3 v) { float z = max(vAlt(v, d), 0.); float t = 1. - exp(-max(d - 60., 0.) * .00042 - max(d - 60., 0.) * .0011 * exp(-z / 16.)); vec3 h = lin(horizonteDe(v)); return mix(c, mix(h, vec3(.84, .62, .60), .22), clamp(t, 0., .90)); }
#ifdef CIELO
void main() { vec3 d = normalize(vD4.xyz / vD4.w - uOjo); vec3 c = cieloB(vec3(d.xy, max(d.z, -.004))); float ta; vec4 s = sierraDe(d, ta);
  if (ta > 0.) { float km = s.g * 80., pl = floor(km / 9.) / 9.; vec3 som = mix(vec3(.17, .16, .34), vec3(.56, .40, .54), clamp(km / 66., 0., 1.)), luz = mix(vec3(.62, .30, .24), vec3(.86, .50, .46), clamp(km / 66., 0., 1.)); vec3 m = mix(som, luz, smoothstep(.42, .60, s.r)); m = mix(m, mix(vec3(.50, .50, .76), vec3(1., .78, .62), smoothstep(.40, .55, s.r)), smoothstep(.74, .80, s.b)); m = mix(m, lin(horizonteDe(d)), .16 + .16 * (1. - smoothstep(0., .9, degrees(d.z)))); c = mix(c, m, smoothstep(.35, .65, ta)); }
  sale = vec4(cod(tono(c)), 1.); sale.rgb = mix(vec3(.66, .52, .58), sale.rgb, smoothstep(-.12, -.05, d.z)); /* bajo el horizonte sólo asoma por rendijas entre piezas: sombra, no cielo */ }
#else
float mancha(vec2 p, float f, float w) { float r = texture(uRuido, p).r * .7 + texture(uRuido, p * 2.7).g * .3; return smoothstep(f - w, f + w, r); }        // mancha de borde limpio, como pintada con plantilla
void main() {
#ifdef TALLA
  funde();
#endif
  if (vMat == 11 && abs(vP.x) < 62. && abs(vP.y) < 60.) { sale = vec4(.53, .41, .56, 1.); return; }      // suelo de la isla visto por una rendija bajo el templo: sombra
  vec3 V = vP - uOjo; float dist = length(V); V /= dist; vec3 N = normalize(vN); if (vMat == 1) { float q = smoothstep(.14, .36, dist * uPx / .30); N = normalize(mix(N, vec3(-.71, 0., .71), q)); borra = 1. + 7. * q; }      // peldaños de dos píxeles: vale la luz del conjunto, sin muaré
  int m = vMat; float ga = vD.x, gr = vD.y, se = vD.z, px = dist * uPx, cerca = smoothstep(.05, .012, px), medio = smoothstep(.22, .05, px); Luz L = luzEn(vec2(0.), vec2(0.)); if (N.z > .95 && (vMat == 0 || vMat == 16)) { ga = 0.; gr = .5; }
#ifdef COPA
  { float d = copaD(vM, se); if (d > 0.) discard; vec3 T = normalize(cross(vec3(0., 0., 1.), N)); vec3 n = normalize(N * .5 + T * vM.x * 1.5 + vec3(0., 0., (vM.y - .4) * .6)); float l = smoothstep(.32, .46, dot(n, uSol) + (texture(uRuido, vM * .3 + se).r - .5) * .5) * L.sol; vec3 a = mix(vec3(.045, .115, .095), vec3(.36, .33, .055), l); a = mix(a, a.gbr, se * .10); if (vM.y < .10) a = vec3(.10, .055, .05); sale = vec4(cod(tono(aireB(a * uExp, dist, V))), 1.); return; }
#endif
#ifdef AGUA
  { float o = sin(vP.x * .050 + sin(vP.y * .021) * 2.2 + uT * .35) + sin(vP.y * .034 - vP.x * .012 - uT * .22); vec3 r = reflect(V, normalize(vec3(o * .010, o * .006, 1.))); vec3 c = mix(vec3(.05, .16, .22), lin(horizonteDe(r)), .66); float fr = smoothstep(.62, .70, texture(uRuido, vP.xy * vec2(.0045, .0014) + vec2(0., uT * .0006)).r); c = mix(c, vec3(1., .74, .50), fr * .42); sale = vec4(cod(tono(aireB(c * uExp, dist, V))), 1.); return; }
#endif
#ifdef TALLA
  vec2 pg = pigmento(.5); if (m == 4) m = int(pg.x + .5);
#endif
  vec3 a = uPal[m]; float lin1 = 0., mate = 1., bri = 0.;            // lin1: línea dibujada, sólo dentro del adorno, nunca contorno
  bool cal = m == 0 || m == 1 || m == 16 || m == 17 || m == 10;
  if (m == 3) { a = mix(uPal[21], uPal[5], franjaAzul(vM, .008 + fwidth(vM.x) * .6)); }
  if (cal && m != 1) { float lej = smoothstep(.02, .10, 1. / max(dist, 1.)) ; vec3 b = a * vec3(.88, .80, .80); a = mix(a, b, mancha(vM / vec2(19., 27.) + se, .56, .02 + px * .02) * .55); a = mix(a, a * vec3(1.05, 1.0, .92), mancha(vM / 37. + .3, .60, .03) * .7); a = mix(vec3(.60, .43, .37) * .85, a, smoothstep(0., .20, gr + (texture(uRuido, vM / vec2(9., 60.)).r - .5) * .16) * .62 + .38);
    float t = smoothstep(.62, .66, texture(uRuido, vec2(vM.x / 9., vM.y / 70. + se)).g) * smoothstep(.45, 1., gr); a = mix(a, a * vec3(.80, .72, .72), t * .55 * medio); if (m != 10) { float g = texture(uGrietas, vM / 13.).r; a = mix(a, a * vec3(.66, .50, .48), smoothstep(.55, .75, g) * cerca * .5); } }
  if (m == 1) { float cl = h1(floor(se * 128. + .5)), lej = smoothstep(.12, .34, fwidth(vM.y) / .557), le2 = smoothstep(.24, .46, fwidth(vM.y) / .557), hu = smoothstep(.5, .9, N.z); a *= mix(vec3(.86, .80, .82), vec3(1.05, 1.02, .98), mix(cl, .5, le2)); { float ve = texture(uRuido, vec2(vM.x / 60., vM.y / 9.) + .13).g * .6 + texture(uRuido, vec2(vM.x / 34., vM.y / 3.1)).r * .4; a = mix(a, a * vec3(.80, .70, .74), smoothstep(.50, .62, ve) * .60 * smoothstep(.06, .20, fwidth(vM.y) / .557)); } /* vetas a lo ancho: de lejos siguen diciendo «peldaños» */  L.ao = mix(L.ao, .86, lej * .8); L.cielo = mix(L.cielo, vec3(dot(L.cielo, vec3(.333))), lej * .5); float y = abs(abs(vP.y) - 9.); a = mix(a, a * vec3(.78, .66, .64), smoothstep(5.4, 2.2, y + (texture(uRuido, vec2(vM.x / 9., vM.y / 40.)).r - .5) * 5.) * .55); lin1 = (hu > .5 ? 1. - smoothstep(.04, .40, gr) : 1. - smoothstep(.02, .17 + .10 * lej, gr)) * (1. - le2) * .95; a *= mix(vec3(1.), vec3(.93, .88, .88), 1. - hu); bri = (1. - hu) * smoothstep(.80, .93, gr) * (1. - lej); }
  if (m == 2) { a = mix(a, a * vec3(1.18, 1.35, 1.2), mancha(vM / 17. + se, .55, .03) * .5); a = mix(a * vec3(.66, .5, .7), a, smoothstep(0., .25, gr)); }
  if (m == 7 || (m == 17 && N.z > .7)) { vec2 q = m == 7 ? vP.xy : vP.xy + 3.; vec3 l = texture(uLaja, q / 6.).rgb; float cq = 1. - smoothstep(25., 95., dist); a = mix(a, mix(vec3(.57, .43, .42), vec3(.74, .59, .50), smoothstep(.2, .8, l.g)), cq * .75); a = mix(a, a * vec3(.92, .94, 1.08), smoothstep(.45, .55, l.b) * cq * .5); lin1 = (1. - smoothstep(.12, .30, l.r)) * cq * cq * .50; a *= mix(vec3(1.), vec3(1.08, .93, .84), mancha(vP.xy / 71., .52, .03) * .8); }
  if (m == 23 || m == 24) { vec3 e = escama(vM); float vi = smoothstep(1.03, 1.07, abs(vM.x)); vec3 b = m == 23 ? uPal[5] : uPal[6]; a = mix(mix(b * .62, b * 1.35, smoothstep(.15, .55, e.z + e.y * .25)), uPal[21], vi); lin1 = e.x * (1. - vi); }
  if (m == 10) { a *= mix(vec3(.80, .76, .82), vec3(1.10, 1.04, .98), fract(se * 5.7)); a = mix(a, vec3(.66, .33, .20), step(.74, fract(se * 7.3)) * .75); float pu = step(abs(fract(vM.x * .31 + se) - .5), .11) * step(gr, .62) * (1. - step(.5, N.z)); a = mix(a, vec3(.12, .06, .10), pu * medio); }
  if (m == 9) { float h = texture(uRuido, vec2(vM.x / 1.3, vM.y / 22.)).r; a *= mix(.70, 1.25, smoothstep(.42, .58, h)); }
  if (m == 8) a *= mix(.8, 1.2, smoothstep(.45, .55, texture(uRuido, vec2(vM.x / .9, vM.y / 7.)).r));
  if (m == 12) { float su = abs(fract(vP.y / 2.9) - .5); a = mix(a, vec3(.20, .34, .06), mancha(vP.xy / 23., .5, .03)); a = mix(a, vec3(.17, .10, .09), smoothstep(.34, .38, su) * step(.95, N.z)); }
  if (m == 11) a = mix(a, a * vec3(.70, 1.05, .62), mancha(vP.xy / 53., .5, .04));
#ifdef TALLA
  { a = mix(a, mix(uPal[4], a, .5), (1. - pg.y) * .8); a = mix(a, a * vec3(1.22, 1.16, 1.05), mancha(vP.yz / 2.1 + vP.x * .2, .54, .03) * .6); lin1 = smoothstep(.62, .30, L.ao) * .55; bri = smoothstep(.80, .98, L.ao) * .25; }
#endif
  // luz: zona de sol y zona de sombra con un borde corto y saturado entre las dos
  float nl = dot(N, uSol), en = smoothstep(.02, .20, nl) * smoothstep(.10, .72, L.sol), borde = 4. * en * (1. - en); vec3 cs = SOL * (.52 + .48 * clamp(nl * 1.6, 0., 1.));
#ifdef TALLA
  cs = SOL * mix(vec3(.40, .30, .36), vec3(1.06), smoothstep(.26, .40, nl) * .55 + smoothstep(.62, .74, nl) * .45) * mix(.55, 1., smoothstep(.35, .80, L.ao));      // la talla se lee en tres planos: sombra, medio y luz
#endif
  vec3 fr = mix(vec3(.30, .25, .56), vec3(.25, .42, .68), smoothstep(-.2, .9, N.z)) * .92, reb = vec3(.86, .42, .26) * max(-N.z * .5 + .42, 0.) * .42; float hondo = smoothstep(.10, .85, L.ao); vec3 cie = mix(fr * vec3(.62, .50, .74), fr, hondo) + reb * hondo + (L.cielo - .4) * .25;
  vec3 c = a * (cs * en * mix(.72, 1., hondo) + max(cie, .04)); c += a * vec3(1., .22, .10) * borde * .42;
  float par = .86 + .14 * sin(uT * 6.1 + vP.y) * sin(uT * 3.7 + vP.x); c += a * vec3(1., .44, .13) * uFuego * par * (smoothstep(.02, .25, L.fuego) * .35 + min(L.fuego, 3.) * .9);
  c = mix(c, c * vec3(.34, .18, .34), clamp(lin1, 0., 1.) * .85);
  // canto encendido: las aristas que miran al sol y el filo contra el cielo
  float filo = pow(1. - max(dot(N, -V), 0.), 4.); c += SOL * a * bri * en * .55 + vec3(1., .60, .42) * filo * .10 * (.3 + L.sol) * hondo;
  if (m == 15) c = vec3(.055, .022, .05) + vec3(1., .40, .12) * .16 * uFuego * par * (1. - gr * .4);
  sale = vec4(cod(tono(aireB(c * uExp, dist, V))), 1.);
}
#endif
