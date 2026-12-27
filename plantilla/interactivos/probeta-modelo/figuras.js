// Lo que se mete al agua en esta pieza: su forma y su color, en GLSL, para kit/agua-recipiente.js. Medidas en cm desde el centro de cada cosa.
// Las formas están escritas otra vez en modelos/probeta-modelo/fuentes/medir-cosas.mjs, que mide cuánto ocupan: si cambias una, vuelve a medir.
// Los cristales de la pirita salen de esta tabla en los dos lados.
/** cada cristal: centro x, y, z · medio lado · inclinación en x, y, z (grados) */
export const CRISTALES = [
  [0.03, -1.116, -0.03, 0.7, 4, 14, 5], [-0.04, 0.2, 0, 0.69, -5, 76, 4], [0.05, 1.457, -0.03, 0.63, 6, 19, -7], [0.37, -0.4, 0.43, 0.359, 18, 28, 20],
  [-0.37, 0.86, 0.41, 0.366, -16, 14, 22], [0.4, 1.18, 0.4, 0.287, 14, 66, -20], [-0.42, -0.6, 0.46, 0.258, 24, 44, 12], [-0.42, 1.92, 0.36, 0.305, 18, 8, 22],
  [0.46, 2, 0.16, 0.251, -12, 50, 16], [0.14, -1.6, 0.5, 0.269, 24, 20, -18], [0, 0.22, -0.42, 0.466, 8, 4, 8], [-0.08, 2.2, 0.05, 0.359, 16, 40, 12],
];
/** las tres filas que llevan un punto a los ejes de un cristal */
export function filas(/** @type {number[]} */ c) {
  const [a, b, g] = c.slice(4).map((v) => (v * Math.PI) / 180), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(g), sc = Math.sin(g);
  return [[cc * cb - sc * sa * sb, -sc * ca, cc * sb + sc * sa * cb], [sc * cb + cc * sa * sb, cc * ca, sc * sb - cc * sa * cb], [-ca * sb, sa, ca * cb]];
}
const n = CRISTALES.length, f = (/** @type {number} */ v) => v.toFixed(4);
const CRISTALES_GLSL = `const vec4 CP[${n}] = vec4[${n}](${CRISTALES.map((c) => `vec4(${c.slice(0, 4).map(f)})`)});
const mat3 CM[${n}] = mat3[${n}](${CRISTALES.map((c) => `mat3(${filas(c).flat().map(f)})`)});`;

/** medio grueso de la moneda de oro y de la de cobre, en cm: con él ocupan 0.98 y 2.13 mL */
export const GRUESA = [0.151, 0.3];
/** el número con que cada figura llega al dibujo */
export const FIGURA = { nada: 0, piedra: 1, tornillo: 2, pirita: 3, oro: 4, llave: 5, moneda_oro: 6, moneda_cobre: 7 };

const forma = /* glsl */`
float grueso() { return max(.022, uEsc * .65); }      // con pocos puntos el hilo quedaba más delgado que uno y se cortaba
float hilo(vec3 p, float desde) { return max(length(p.xz) - grueso(), desde - p.y); }
#if DORADAS == 0
float piedra(vec3 p) { vec3 r = vec3(1.11, 2.02, 1.0); float k0 = length(p / r), k1 = length(p / (r * r)); float d = k0 * (k0 - 1.) / k1; d -= .34 * (fbm(p * .85 + 4.) - .47) + .05 * (fbm(p * 3.1 + 2.) - .47) + .012 * (ruido(p * 17.) - .5); float cara = dot(p, normalize(vec3(.62, .30, .72))) - .955; float h = clamp(.5 + .5 * (d - cara) / .45, 0., 1.); return (mix(cara, d, h) + .45 * h * (1. - h)) * .72; }
float hexagono(vec3 p, float r, float h) { vec2 q = abs(p.xz); float d = max(q.x * .866025 + q.y * .5, q.y) - r; return max(d, abs(p.y) - h); }
float tornillo(vec3 p) { float cab = max(hexagono(p - vec3(0., 2.30, 0.), .80, .28), length(p - vec3(0., 1.65, 0.)) - 1.12);
  float rosca = p.y < 1.1 ? .035 * abs(fract(p.y / .15 + atan(p.z, p.x) / 6.28318) * 2. - 1.) : 0.;
  float cuerpo = max(length(p.xz) - .46 + rosca, abs(p.y + .28) - 2.30); cuerpo = max(cuerpo, (length(p.xz) - p.y - 2.86) * .7); return min(cab, cuerpo) * .8; }
#elif DORADAS == 2
float caja(vec3 p, vec3 b) { vec3 q = abs(p) - b; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.); }
float llave(vec3 p) { float aro = length(vec2(length(p.xy - vec2(0., 1.75)) - .72, p.z)) - .27, r = length(p.xz), tubo = max(r - .399, abs(p.y + .75) - 1.8), collar = max(r - .52, abs(p.y - .82) - .1), paleta = max(caja(p - vec3(.62, -2.05, 0.), vec3(.42, .42, .15)), -caja(p - vec3(.76, -2.05, 0.), vec3(.34, .09, .3)));
  return min(min(aro, tubo), min(collar, paleta)) * .9; }
// las dos monedas miden lo mismo de ancho y traen el mismo dibujo; la de cobre es más gruesa. Van un poco de lado, para que se note
float moneda(vec3 p, float g) { p.xz = mat2(.891, .454, -.454, .891) * p.xz; float r = length(p.xy); vec2 q = vec2(r - 1.10, abs(p.z) - g); float d = min(max(q.x, q.y), 0.) + length(max(q, 0.)); return max(d, -max(abs(r - .66) - .27, g - .035 - abs(p.z))) * .9; }
#else
${CRISTALES_GLSL}
vec3 enCristal(vec3 p, int i) { return CM[i] * (p - CP[i].xyz); }
float cristal(vec3 p, int i) { vec3 q = abs(enCristal(p, i)) - CP[i].w; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.); }
float pirita(vec3 p) { float lejos = max(length(p.xz) - 1.12, abs(p.y - .34) - 2.38); if (lejos > .12) return lejos; float d = 9.;      // lejos del racimo no se revisa cristal por cristal
  for (int i = uCero; i < ${n}; i++) d = min(d, cristal(p, i)); return d; }
float junta(float a, float b, float k) { float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
float oro(vec3 p) { return junta(junta(length(p - vec3(-.095, -.50, 0.)) - .645, length(p - vec3(.26, .21, .12)) - .562, .355), length(p - vec3(-.237, .65, -.12)) - .396, .31); }
#endif
float soga(int tipo) { return tipo == 1 ? 1.9 : tipo == 2 ? 2.5 : tipo == 3 ? 2.4 : tipo == 5 ? 2.6 : tipo > 5 ? 1.02 : .95; }         // desde qué altura del objeto sale el hilo
#if DORADAS == 0
float solido(vec3 p, int tipo) { return min(tipo == 1 ? piedra(p) : tornillo(p), hilo(p, soga(tipo))); }
#elif DORADAS == 2
float solido(vec3 p, int tipo) { return min(tipo == 5 ? llave(p) : moneda(p, tipo == 6 ? GRUESA.x : GRUESA.y), hilo(p, soga(tipo))); }
#else
float solido(vec3 p, int tipo) { return min(tipo == 3 ? pirita(p) : oro(p), hilo(p, soga(tipo))); }
#endif
`;
const color = /* glsl */`
vec3 pinta(vec3 pm, vec3 d, int k, int tipo) {
  vec3 p = aSolido(pm, k), n = vec3(0., 1., 0.), c; float hundido = smoothstep(.02, -.05, pm.y - alto(pm.xz, k)), mojado = max(hundido, smoothstep(-.1, .5, uTubo[k].y - pm.y + .9) * step(uTubo[k].w, uTubo[k].y));
  bool cuerda = p.y > soga(tipo) && length(p.xz) < grueso() + .028; if (tipo != 3 || cuerda) n = normalS(p, tipo);      // la pirita saca la suya de la cara del cristal
  vec3 L1 = normalize(vec3(-.75, .45, .55)), L2 = normalize(vec3(.9, .15, .25)); float d1 = max(0., dot(n, L1)), d2 = max(0., dot(n, L2)), arriba = .5 + .5 * n.y, red = causticas(pm) * hundido;
  vec3 luz = vec3(.72, .92, 1.05) * d1 * 1.25 + vec3(1., .62, .34) * d2 * .55 + vec3(.10, .15, .22) * arriba + vec3(.035) + vec3(.55, .85, 1.) * red * (.25 + .75 * arriba) * .9;
  if (cuerda) c = vec3(.62, .55, .42) * luz * (.7 + .3 * sin((p.y * 40.) + atan(p.z, p.x) * 2.));
#if DORADAS == 0
  else if (tipo == 1) { vec3 g3 = mat3(.36, .48, -.80, -.80, .60, 0., .48, .64, .60) * p + .06 * vec3(ruido(p * 9.), ruido(p * 9. + 4.), ruido(p * 9. + 8.)); float g = fbm(p * 1.4 + 2.), m = ruido(g3 * 26.) * .55 + ruido(g3.zxy * 47. + 5.) * .45, o = smoothstep(.70, .84, ruido(g3.yzx * 31. + 20.)), veta = smoothstep(.030, .004, abs(p.y * .86 + p.x * .42 - .35 + .5 * (fbm(p * 1.3 + 11.) - .47)));
    vec3 a = mix(vec3(.13, .15, .18), vec3(.40, .36, .31), smoothstep(.25, .70, g)); a *= .62 + .76 * m; a = mix(a, vec3(.05, .055, .06), o * .55); a = mix(a, vec3(.74, .72, .68) * (.8 + .3 * m), veta * .85); a *= mix(1., .66, mojado);
    float e = pow(max(0., dot(reflect(d, n), L1)), mix(12., 55., mojado)); c = a * luz + vec3(.75, .92, 1.) * e * mix(.05, .42, mojado) * (1. - .7 * hundido); }
#endif
  else {                                                                                             // los tres metales: casi todo lo que se ve en ellos es reflejo
    vec3 tinte = vec3(.93, .94, .95), base = luz * .30; float surco = 1., ancho = 40.;
#if DORADAS == 0
    surco = p.y < 1.1 && p.y > -2.5 ? mix(.42, 1., smoothstep(.424, .456, length(p.xz))) : 1.;
#elif DORADAS == 2
    tinte = tipo == 5 ? vec3(.86, .74, .52) : vec3(1., .67, .20); ancho = 24.;                          // la llave, de latón; las monedas, doradas las dos
#else
    if (tipo == 4) {                                                                            // oro nativo: amarillo encendido, abollado y pulido por el río
      vec3 e = vec3(ruido(p * 3.6), ruido(p * 3.6 + 7.), ruido(p * 3.6 + 13.)) - .5, f = vec3(ruido(p * 15.), ruido(p * 15. + 5.), ruido(p * 15. + 9.)) - .5; n = normalize(n + .45 * e + .10 * f); tinte = vec3(1., .60, .13); ancho = 5.; surco = .72 + .28 * smoothstep(-.35, .15, e.x + e.y); }
    else {                                                                                           // pirita: cristales cúbicos encajados. Cada cara trae sus escalones de crecimiento, cruzados con los de la cara vecina
      int cual = 0; float c1 = 9., c2 = 9.; for (int i = uCero; i < ${n}; i++) { float h = cristal(p, i); if (h < c1) { c2 = c1; c1 = h; cual = i; } else c2 = min(c2, h); }
      vec3 q = enCristal(p, cual), a = abs(q) / CP[cual].w, cara, eje; if (a.y > max(a.x, a.z)) { cara = vec3(0., sign(q.y), 0.); eje = vec3(1., 0., 0.); } else if (a.x > a.z) { cara = vec3(sign(q.x), 0., 0.); eje = vec3(0., 0., 1.); } else { cara = vec3(0., 0., sign(q.z)); eje = vec3(0., 1., 0.); }
      float id = float(cual) * 7.3 + dot(cara, vec3(1., 2.3, 3.7)) + 9., otra = dot(q, vec3(1.) - eje - abs(cara)), raya = dot(q, eje) + 2.;
      float e = raya * 24. + 5. * ruido(vec3(raya * 4., id, 2.5)) + .5 * floor(3. * ruido(vec3(otra * 2.2, floor(raya * 9.), id))), g = fract(e), salto = hash(vec3(floor(e) * .137 + .2, fract(id * .11) + .3, .7)) - .5;      // escalones planos de ancho disparejo; algunos se cortan a media cara
      float s = salto * smoothstep(0., .12, g) * smoothstep(1., .88, g);
      n = normalize((cara + eje * s * .62 + .13 * (vec3(ruido(q * 2.2 + id), ruido(q * 2.2 + 9.), ruido(q * 2.2 + 17.)) - .5) + .05 * (vec3(ruido(q * 11. + id), ruido(q * 11. + 9.), ruido(q * 11. + 17.)) - .5)) * CM[cual]);
      vec3 r2 = reflect(d, n); float caja1 = smoothstep(.62, .80, dot(r2, normalize(vec3(-.50, .30, .80)))), caja2 = smoothstep(.70, .92, dot(r2, normalize(vec3(.62, .55, .55)))), cielo = smoothstep(-.3, 1., r2.y);      // dos ventanas de luz: es metal, solo se ve lo que refleja
      base = vec3(.075, .075, .070) + vec3(.17, .18, .18) * cielo + vec3(.80, .84, .86) * caja1 + vec3(.52, .52, .48) * caja2; tinte = vec3(1., .77, .31); ancho = 30.;
      float orilla = a.x + a.y + a.z - max(a.x, max(a.y, a.z)) - min(a.x, min(a.y, a.z));
      surco = mix(1., 1.6, smoothstep(.955, .995, orilla)) * mix(.30, 1., smoothstep(0., .20, c2)); }
#endif
    vec3 r = reflect(d, n), amb = vec3(.030, .036, .046) + vec3(.16, .19, .23) * smoothstep(-.35, .9, r.y); vec3 reflejo = cuarto(p, r); if (tipo > 2) { reflejo = mix(reflejo, vec3(dot(reflejo, vec3(.4, .4, .2))), .7); if (tipo > 3) base = amb * 2.1; }
    c = tinte * (reflejo * 1.35 + base + vec3(1., .97, .90) * pow(max(0., dot(r, L1)), ancho) * (tipo == 2 ? .8 : 1.05) + vec3(1., .80, .58) * pow(max(0., dot(r, L2)), ancho) * (tipo == 2 ? 0. : .55) + vec3(.55, .85, 1.) * red * .22) * surco; }
  return c;
}

`;
// dos juegos, cada uno con lo suyo: la primera escena solo espera a la piedra y al tornillo; la pirita y el oro se preparan mientras el alumno juega
export const figuras = [{ tipos: [FIGURA.piedra, FIGURA.tornillo], forma: "#define DORADAS 0\n" + forma, color }, { tipos: [FIGURA.pirita, FIGURA.oro], forma: "#define DORADAS 1\n" + forma, color },
  { tipos: [FIGURA.llave, FIGURA.moneda_oro, FIGURA.moneda_cobre], forma: `#define DORADAS 2\nconst vec2 GRUESA = vec2(${GRUESA.map(f)});\n` + forma, color }];
