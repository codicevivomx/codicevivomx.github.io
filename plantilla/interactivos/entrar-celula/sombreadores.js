// Los sombreadores de la célula (celula3d.js). Los colores se escriben tal como salen en pantalla.
// Ilustrativo: la fuerza de los haces, el blanco de la pared y los tonos del núcleo y del citoplasma (sin teñir casi no tienen
// color). Medido en la foto: el morado de la vacuola (datos.js, ABSORBE).

/** la forma del protoplasto entre «pegada» y «encogida», leída de dos texturas */
export const glslForma = (NU, NV) => /* glsl */ `
uniform highp sampler2D tPared, tChica; uniform float uT;
ivec2 celda(ivec2 i) { return ivec2(((i.x % ${NU}) + ${NU}) % ${NU}, clamp(i.y, 0, ${NV - 1})); }
vec3 punto(ivec2 i) { i = celda(i); vec4 a = texelFetch(tPared, i, 0), b = texelFetch(tChica, i, 0); return mix(a.xyz, b.xyz, smoothstep(0., 1., clamp(uT * 1.6 - (1. - a.w) * .6, 0., 1.))); }
vec3 quieto(ivec2 i) { return texelFetch(tPared, celda(i), 0).xyz; }
vec3 forma(vec2 uv) { vec2 g = uv * vec2(${NU}., ${NV - 1}.); ivec2 i = ivec2(floor(g)); vec2 f = g - vec2(i); return mix(mix(punto(i), punto(i + ivec2(1, 0)), f.x), mix(punto(i + ivec2(0, 1)), punto(i + ivec2(1, 1)), f.x), f.y); }
vec3 pared(vec2 uv) { vec2 g = uv * vec2(${NU}., ${NV - 1}.); ivec2 i = ivec2(floor(g)); vec2 f = g - vec2(i); return mix(mix(quieto(i), quieto(i + ivec2(1, 0)), f.x), mix(quieto(i + ivec2(0, 1)), quieto(i + ivec2(1, 1)), f.x), f.y); }
// cerca de los polos los renglones se juntan en una línea y el producto cruz ya no dice nada: ahí mira derecho hacia arriba o hacia abajo
vec3 polo(vec3 d, float v) { return normalize(mix(d / max(1e-6, length(d)), vec3(0., 0., sign(v - .5)), smoothstep(.12, .03, min(v, 1. - v)))); }
vec3 afuera(vec2 uv) { vec2 w = vec2(uv.x, clamp(uv.y, .062, .938)); return polo(cross(forma(w + vec2(.0156, 0.)) - forma(w - vec2(.0156, 0.)), forma(w + vec2(0., .03)) - forma(w - vec2(0., .03))), uv.y); }
vec3 afueraPared(vec2 uv) { vec2 w = vec2(uv.x, clamp(uv.y, .062, .938)); return polo(cross(pared(w + vec2(.0208, 0.)) - pared(w - vec2(.0208, 0.)), pared(w + vec2(0., .03)) - pared(w - vec2(0., .03))), uv.y); }
const vec2 REJA = vec2(${NU}., ${NV - 1}.);
`;

export const GLSL_COMUN = /* glsl */ `
uniform sampler2D tRuido; uniform float uReloj, uConc, uColor, uTecho, uPiso, uPasos, uVuelta, uFuera; uniform vec3 uAbsorbe, uEjeX, uEjeY, uMedio, uEjes;
float azar(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
// el mismo ruido de siempre, ya calculado en una textura (celula3d.js): una lectura en lugar de cuatro cuentas; se pide decenas de veces por punto
float ruido(vec2 p) { vec2 i = floor(p), f = p - i; return texture2D(tRuido, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }
float nube(vec2 p) { return ruido(p) * .6 + ruido(p * 2.1 + 7.3) * .4; }
// la luz del condensador entra por abajo, por una pared de fibras: llega en haces
float haces(vec2 p) { float a = nube(p * .085 + vec2(uReloj * .014, -uReloj * .01)), b = ruido(p * .27 - vec2(uReloj * .03, uReloj * .02)); float h = smoothstep(.4, .72, a * .6 + b * .4); return h * h; }
vec3 pasa(float d) { return exp(-uAbsorbe * (d * uConc * uColor)); }
vec3 enEjes(vec3 v) { return vec3(dot(v, uEjeX), dot(v, uEjeY), v.z) / uEjes; }
// cuánta vacuola hay entre el ojo y un punto de la orilla de atrás, visto desde afuera (como si fuera un elipsoide)
float cuerda(vec3 p, vec3 dir) { vec3 e = enEjes(p - uMedio), d = enEjes(dir); return max(0., 2. * dot(e, d) / dot(d, d)); }
float entrada(vec3 dir) {
  if (uFuera > .5) { vec3 o = enEjes(cameraPosition - uMedio), d = enEjes(dir); float a = dot(d, d), b = dot(o, d), k = b * b - a * (dot(o, o) - 1.); return max(0., (-b - sqrt(max(0., k))) / a); }
  return cameraPosition.z > uTecho && dir.z < 0. ? (cameraPosition.z - uTecho) / -dir.z : 0.; }
float altura(vec3 p) { return clamp((p.z - uPiso) / (uTecho - uPiso), 0., 1.); }
// lo que brilla el agua de la vacuola entre d0 y d1: los haces vistos de lado
vec3 brillo(vec3 dir, float d0, float d1) {
  float paso = (d1 - d0) / uPasos, j = .42 + .16 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); vec3 t = vec3(0.);
  for (float i = 0.; i < uPasos; i++) { float d = d0 + (i + j) * paso; vec3 p = cameraPosition + dir * d; t += pasa(d - d0) * haces(p.xy + p.z * vec2(.35, .2)) * mix(1.3, .2, altura(p)); }
  return t * paso * .0052 * mix(vec3(.9, .96, 1.), vec3(1., .88, .93), clamp(uColor, 0., 1.));
}
`;
export const GLSL_FLUJO = /* glsl */ `
float corre(vec2 uv) { float carril = floor(uv.y * 26.), v = (azar(vec2(carril, 3.)) - .35) * 1.5, s = uv.x * uVuelta; return ruido(vec2(s * .16 - uReloj * v * 1.1, uv.y * 70.)) * .6 + ruido(vec2(s * .55 - uReloj * v * 3.2, uv.y * 150.)) * .4; }
// hilos de una red: donde dos puntos quedan a la misma distancia. Regresa la distancia al hilo más cercano (en mallas)
float red(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), r = g - f + .5 + .42 * sin(uReloj * .35 + 6.283 * vec2(azar(i + g), azar(i + g + 31.7))); float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(b) - sqrt(a); }
`;

const BOLITA = "float r = length(vQ); if (r > 1.) discard;";
export const FS = {
  paredV: /* glsl */ `varying vec3 vP, vN; varying vec2 vUV;
void main() { vec2 uv = position.xy / REJA; vUV = uv; vN = -afueraPared(uv); vP = pared(uv) - vN * .5; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,
  paredF: /* glsl */ `uniform sampler2D tDetras; uniform float uSal; uniform vec4 uGota; uniform vec3 uBano; uniform vec2 uGolpe; uniform float uT, uLleno, uDeshace, uHueso; uniform sampler2D tMezcla; uniform vec2 uCae, uTam; varying vec3 vP, vN; varying vec2 vUV;
// el agua de AFUERA, vista a través de la pared: la gota que cae y el baño que rodea la célula desde donde cayó. uBano: hasta dónde va (µm), cuánta sal había y cuánta trae
// la pared desenrollada: el techo queda en medio y las paredes se abren hacia afuera, para que el agua escurra sin cortes por la orilla
vec2 abre(vec3 p) { vec3 k = p - uMedio; vec2 e = vec2(dot(k, uEjeX), dot(k, uEjeY)), a = vec2(clamp(e.x, -uHueso, uHueso), 0.), o = e - a; float l = length(o), baja = uTecho - p.z; l = mix(l, 42. - l, smoothstep(6., 2., p.z - uPiso) * step(l, 21.)); return a + o / max(.01, length(o)) * (l + baja * smoothstep(0., 15., l)) - uCae; }
vec2 mezclada(vec2 w) {
  float r = length(w); vec2 m = w / uTam + .5; float lejos = smoothstep(9., -9., r - uBano.x + (nube(w * .09) - .5) * 30.);
  vec2 b = abs(m - .5) * 2.; float d = smoothstep(1., .84, max(b.x, b.y)); return d > 0. ? mix(vec2(lejos, .5), texture2D(tMezcla, m).rg, d) : vec2(lejos, .5); }
float cuerpo(vec2 x) { return x.r * (1. + (x.g - .5) * 1.1); }
vec3 deAfuera(vec3 col, vec3 V, vec2 q, float d) {
  float vivo = 1. - uLleno; vec2 x = vec2(1., .5), w = vec2(0.); if (vivo > 0. && uBano.x > 0.) { w = abre(vP); x = mezclada(w); } else if (uBano.x <= 0.) x = vec2(0., .5);
  float diluye = mix(.30, 1., smoothstep(uBano.x * 1.2 + 6., uBano.x * .35, length(w))), c = mix(x.r * mix(x.r, 1., .55) * diluye * mix(.45, 1.2, x.g), 1., uLleno), veta = (x.g - .5) * vivo * 2., sal = mix(uBano.y, uBano.z, c);
  if (sal > .01) { col = mix(col, col * vec3(.30, .70, 1.12) + vec3(0., .03, .08), sal * mix(.72, mix(.46, .68, smoothstep(.05, .5, uT)), smoothstep(40., 170., uBano.x)) * (1. + .25 * veta));      // al rodearla se nota mucho; ya adentro deja ver el morado
    vec2 g = mat2(.8, -.6, .6, .8) * q * .3 + vec2(uReloj * .12, sin(uReloj * .3) * .3); g += (vec2(ruido(g * .7), ruido(g * .7 + 40.)) - .5) * 1.6; vec2 i = floor(g), e = fract(g) - .5 - (vec2(azar(i), azar(i + 5.3)) - .5) * .7; float t = mix(.05, .15, azar(i + 2.7)); col += vec3(.75, .9, 1.) * sal * smoothstep(t, t * .3, length(e)) * step(.42, azar(i + 9.1)) * smoothstep(90., 20., d); }
  // donde cambia la sal, el agua desvía la luz: un hilo se ve claro de un lado y oscuro del otro, como al deshacer azúcar en un vaso
  if (vivo > 0. && uBano.x > 0.) { const vec2 L = vec2(.6, .8); float s = cuerpo(mezclada(w + L * .45)) - cuerpo(mezclada(w - L * .45)); s = clamp(s * 1.3, -.5, .6) * vivo * diluye; col = col * (1. + s * .36) + vec3(.55, .75, .85) * max(0., s) * .15; }
  if (uGota.w > 0.) { vec3 o = uGota.xyz - cameraPosition; float k = dot(o, V); vec3 h = V * k - o; h /= uGota.w * vec3(1. + uDeshace * .75, 1. + uDeshace * .75, 1. - uDeshace * .72); float b = length(h); if (k > 0. && b < 1.12) {
    // una gota: clara en medio, oscura junto a la orilla, un filo de luz, el brillo de la lámpara y, abajo, la luz que junta como lente
    vec3 lado = normalize(cross(V, vec3(0., 0., 1.)) + vec3(1e-5)), alto = cross(lado, V); vec2 p = vec2(dot(h, lado), dot(h, alto)); float z = sqrt(max(0., 1. - b * b));
    vec3 g = mix(vec3(.62, .82, .94), vec3(.10, .40, .92), uBano.z) * mix(.62, 1.25, z) + vec3(.35, .5, .55) * smoothstep(.75, 0., length(p - vec2(.18, -.45))) * mix(1., .75, uBano.z);
    if (uBano.z > .5) { vec2 m = p / (.55 + .45 * z) * 5.5 + vec2(uReloj * .3, 0.), i = floor(m), e = fract(m) - .5 - (vec2(azar(i), azar(i + 3.1)) - .5) * .6; g += vec3(.8, .92, 1.) * smoothstep(.17, .07, length(e)) * step(.4, azar(i + 7.7)) * z; }
    float filo = 1. - smoothstep(.05, .4, uDeshace);
    g = mix(g, vec3(1.), smoothstep(.9, .97, b) * .7 * filo + smoothstep(.26, .16, length((p - vec2(-.36, .46)) * vec2(1., 1.7))) * .95 * filo + smoothstep(.07, .04, length(p - vec2(-.1, .68))) * .8 * filo);
    // al tocar el agua pierde su orilla y se deshace en hebras, de afuera hacia adentro
    float vira = uDeshace * 2.6 * (1.1 - b * .7); vec2 pg = mat2(cos(vira), -sin(vira), sin(vira), cos(vira)) * p; float queda = smoothstep(uDeshace * 1.62 - .62, uDeshace * 1.62, (1. - b) * .72 + (nube(pg * 2.2 + 3.) * .6 + nube(pg * 5.5) * .4) * .62); queda *= queda;
    col = mix(col, g, smoothstep(1., mix(.55, .97, filo), b) * .95 * mix(1., queda, step(.001, uDeshace))); col *= 1. - .3 * smoothstep(1.12, 1., b) * step(1., b) * filo; } }
  return col; }
float fibra(vec2 q, float a, float e) { float c = cos(a), s = sin(a); q = mat2(c, -s, s, c) * q; return smoothstep(.25, .85, ruido(vec2(q.x * .09, q.y * 3.6) * e) * .55 + ruido(vec2(q.x * .22 + 9., q.y * 9.) * e) * .45); }
void main() {
  vec3 V = normalize(vP - cameraPosition), N = normalize(vN); float d = distance(vP, cameraPosition), tapa = smoothstep(.6, .8, abs(N.z)), alto = altura(vP);
  vec3 tx = normalize(cross(vec3(0., 0., 1.), N) + vec3(1e-5)); vec2 corre = vec2(dot(V, tx), V.z) / max(.25, -dot(V, N)), correT = V.xy / max(.25, abs(V.z));
  vec2 q = vec2(vUV.x * uVuelta, vP.z), qt = vP.xy;                                            // lo que está más adentro de la pared se corre al moverse
  float lados = tapa > .99 ? 0. : fibra(q, .5, 1.) * .5 + fibra(q + corre * 1.5, -.8, .8) * .34 + fibra(q + corre * 3.2, 1.45, .6) * .24;
  float tapas = tapa < .01 ? 0. : fibra(qt, .5, 1.) * .5 + fibra(qt + correT * 1.5, -.8, .8) * .34 + fibra(qt + correT * 3.2, 1.45, .6) * .24;
  float junto = smoothstep(45., 8., d); if (junto > 0.) { vec2 qf = mix(q, qt, step(.5, tapa)); float fina = fibra(qf, .5, 3.1) * .5 + fibra(qf, -.8, 2.7) * .5; lados = mix(lados, lados * .6 + fina * .45, junto); tapas = mix(tapas, tapas * .6 + fina * .45, junto); }      // de cerca salen las fibras más finas
  float trama = mix(lados, tapas, tapa), h = haces(vP.xy + vP.z * vec2(.35, .2));
  float luz = mix(.93, .6, pow(alto, .8)) + .05 * max(0., N.z); luz *= .88 + .16 * h;
  float gu = vUV.x * uVuelta / 3.9, corrida = clamp(corre.x, -1.6, 1.6) * 3.; vec2 uvD = vec2(fract((vUV.x * uVuelta + corrida) / uVuelta), .5), v0 = texture2D(tDetras, uvD).xy, v1 = texture2D(tDetras, uvD + vec2(.0104, 0.)).xy, vm = texture2D(tDetras, uvD - vec2(.0104, 0.)).xy;
  float ff = fract(uvD.x * 96.), ve = mix(v0.x, v1.x, ff), junta = max(v0.y * (1. - abs(ff - .5) * 2.), max(v1.y * ff, vm.y * (1. - ff)) * .4);
  vec3 vecina = mix(vec3(.94, .96, .96), vec3(.90, .72, .86), smoothstep(.15, .9, ve)); vecina = mix(vecina, vec3(.99, 1., 1.), junta * .5);
  vec3 col = mix(vecina, vec3(.95, .985, 1.), tapa * .9) * luz * (.93 + (trama - .4) * .42 * smoothstep(120., 10., d));
  col = mix(col, vec3(.95, .985, 1.) * (luz * .8 + .2), pow(1. - abs(dot(V, N)), 2.4) * .4);    // de canto se atraviesa más pared: más blanca
  if (uBano.y + uBano.z + uGota.w > 0.) col = deAfuera(col, V, mix(q + corre * 5., qt + correT * 5., step(.5, tapa)), d);
  gl_FragColor = vec4(col * mix(1., .93, uSal), 1.); }`,

  hiloV: /* glsl */ `attribute vec4 aS; varying float vA, vX, vK; uniform float uPx;
void main() { vec2 uv = aS.xy; vec3 a = pared(uv + (aS.zw - .5) * vec2(.018, .05)), b = forma(uv); float l = distance(pared(uv), b), k = position.y; vec3 p = mix(b, a, k); p.z -= sin(k * 3.14159) * l * .06 * (aS.z - .3);
  vec4 q = viewMatrix * vec4(p, 1.), qa = viewMatrix * vec4(a, 1.), qb = viewMatrix * vec4(b, 1.); vec2 d = qa.xy / max(1., -qa.z) - qb.xy / max(1., -qb.z); d /= max(1e-5, length(d));
  float ancho = mix(.045, .13, pow(abs(k * 2. - 1.), 3.)) * (.6 + aS.w), menor = -q.z * uPx * .7; q.xy += vec2(-d.y, d.x) * max(ancho, menor) * position.x;
  vX = position.x; vK = k; vA = smoothstep(.8, 3., l) * (.35 + .65 * aS.w) * min(1., ancho / max(1e-4, menor) + .35) * step(q.z, -3.); gl_Position = projectionMatrix * q; }`,
  hiloF: "varying float vA, vX, vK; void main() { gl_FragColor = vec4(mix(vec3(1.), vec3(.88, .95, .98), vK), vA * (1. - vX * vX) * .9 * smoothstep(1., .82, vK)); }",
  corteF: /* glsl */ `varying float vL; varying vec3 vP; void main() { float lam = .5 + .5 * sin(vL * 44. + ruido(vP.xy * .3) * 3.); vec3 c = vL < 1. ? mix(vec3(.72, .80, .86), vec3(.97, 1., 1.), lam * .5 + .5 * sin(clamp(vL, 0., 1.) * 3.14159)) : vec3(.86, .92, .95) * mix(1., .62, vL - 1.); gl_FragColor = vec4(c * (.8 + .2 * haces(vP.xy)), 1.); }`,

  capaV: (dentro) => /* glsl */ `invariant gl_Position; varying vec3 vP, vN; varying vec2 vUV; void main() { vec2 uv = position.xy / REJA; vUV = uv; vN = -afuera(uv); vP = forma(uv) + vN * ${dentro}; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,
  membranaF: /* glsl */ `varying vec3 vP, vN; varying vec2 vUV; uniform float uT;
void main() { vec3 V = normalize(vP - cameraPosition), N = normalize(vN); float f = pow(1. - abs(dot(V, N)), 2.), c = corre(vUV), suelta = smoothstep(.04, .3, uT), lejosTapa = smoothstep(.95, .7, abs(N.z)), d = distance(vP, cameraPosition);
  vec2 q = vec2(vUV.x * uVuelta * .42, vUV.y * 82.) / 4.;                                    // estirada a lo largo, como corren los granitos: que no parezca un muro de células
  q += .4 * vec2(ruido(q * 1.3 + uReloj * .05), ruido(q * 1.3 + 9.)); float h = red(q), an = .05 + .07 * ruido(q * .8 + 4.), gordo = smoothstep(an, an * .15, h), orilla = smoothstep(an * 1.9, an, h) * (1. - gordo), cerca = smoothstep(120., 30., d) * smoothstep(3., 26., d) * lejosTapa;
  vec3 col = vec3(.94, .985, .98) * mix(1.05, .7, altura(vP)); col = mix(col, vec3(.45, .52, .60), orilla * .75) + gordo * gordo * .12;                                    // el hilo es un cilindro claro: brilla en medio y oscurece en la orilla
  gl_FragColor = vec4(col, clamp(.04 + .12 * smoothstep(.45, .85, c) * lejosTapa + (gordo * .42 + orilla * .14) * cerca + f * mix(.16, .5, suelta) + suelta * .1, 0., 1.)); }`,
  granoV: /* glsl */ `attribute vec4 aS; varying vec2 vQ; varying float vA; uniform float uReloj, uVuelta;
void main() { vec2 uv = vec2(fract(aS.x + uReloj * aS.z / uVuelta), aS.y + .006 * sin(uReloj * .5 + aS.x * 40.)); vec3 p = forma(uv) - afuera(uv) * (.4 + aS.w); vec4 q = viewMatrix * vec4(p, 1.); vA = smoothstep(3., 9., -q.z); q.xy += position.xy * aS.w * .5; vQ = position.xy; gl_Position = projectionMatrix * q; }`,
  granoF: /* glsl */ `varying vec2 vQ; varying float vA; void main() { ${BOLITA} float b = smoothstep(-.7, 1., -vQ.y); vec3 c = mix(vec3(.74, .82, .88), vec3(1.), b * .7 + .3 * smoothstep(.8, .1, r)); gl_FragColor = vec4(c, vA * smoothstep(1., .45, r) * .8); }`,

  quitaF: "varying vec3 vP, vN; varying vec2 vUV; void main() { vec3 V = normalize(vP - cameraPosition); gl_FragColor = vec4(pasa(uFuera > .5 ? cuerda(vP, V) : max(0., distance(vP, cameraPosition) - entrada(V))), 1.); }",
  daF: /* glsl */ `varying vec3 vP, vN; varying vec2 vUV;
void main() { vec3 V = normalize(vP - cameraPosition), N = normalize(vN); float d = distance(vP, cameraPosition), d0 = uFuera > .5 ? d - min(d, cuerda(vP, V)) : min(d, entrada(V)); N = normalize(N + (corre(vUV) - .5) * .35 * vec3(uEjeX.xy, .4));
  vec3 H = normalize(normalize(vec3(.25, .1, -1.)) - V); float s = pow(max(0., dot(N, H)), 50.) * .2 + pow(1. - abs(dot(V, N)), 4.) * .1;
  gl_FragColor = vec4(brillo(V, d0, d) + pasa(d - d0) * vec3(.8, .95, 1.) * s, 1.); }`,

  cordon: (n) => /* glsl */ `uniform float uReloj; uniform vec3 uA[${n}], uB[${n}], uM[${n}];
vec3 cordon(int i, float k) { return mix(mix(uA[i], uM[i], k), mix(uM[i], uB[i], k), k) + vec3(0., 0., sin(k * 6.283 + float(i) * 2. + uReloj * .25) * .5); }`,
  cordonV: /* glsl */ `attribute float aI; varying vec3 vP, vN; varying vec2 vK;
void main() { int i = int(aI + .5); float k = position.x, e = 6.28318 * position.y; vec3 t = normalize(cordon(i, min(1., k + .02)) - cordon(i, max(0., k - .02))), a = normalize(cross(t, vec3(.1, .2, 1.))), b = cross(t, a);
  float r = mix(.42, 2.4, pow(abs(k * 2. - 1.), 7.)) + .3 * smoothstep(.3, 1., sin(k * 26. - uReloj * 1.2 + float(i) * 3.)); vK = vec2(k, position.y + float(i)); vN = a * cos(e) + b * sin(e); vP = cordon(i, k) + vN * r; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,
  cordonF: /* glsl */ `varying vec3 vP, vN; varying vec2 vK; void main() { vec3 V = normalize(vP - cameraPosition), N = normalize(vN); if (dot(N, V) > 0.) N = -N; float d = distance(vP, cameraPosition), d0 = min(d, entrada(V)), f = 1. - abs(dot(N, V)), l = .5 - .5 * N.z;
  gl_FragColor = vec4(mix(vec3(.80, .87, .92), vec3(1.), l * .6 + f * .4) * pasa(d - d0) + brillo(V, d0, d), (.16 + .62 * f + .3 * smoothstep(.45, .8, ruido(vec2(vK.x * 34. - uReloj * 1.1, vK.y * 9.)))) * smoothstep(20., 60., d) * smoothstep(0., .07, vK.x) * smoothstep(1., .93, vK.x)); }`,
  viajeroV: /* glsl */ `attribute vec4 aS; varying vec2 vQ; varying vec3 vP; varying float vA;
void main() { int i = int(aS.x + .5); float k = fract(aS.y + uReloj * aS.z / distance(uA[i], uB[i])); vP = cordon(i, k) + vec3(sin(aS.y * 90.), cos(aS.y * 70.), sin(aS.y * 50.)) * .7; vec4 q = viewMatrix * vec4(vP, 1.); vA = smoothstep(8., 22., -q.z); q.xy += position.xy * aS.w * .5; vQ = position.xy; gl_Position = projectionMatrix * q; }`,
  viajeroF: /* glsl */ `varying vec2 vQ; varying vec3 vP; varying float vA; void main() { ${BOLITA} vec3 V = normalize(vP - cameraPosition); float d = distance(vP, cameraPosition), d0 = min(d, entrada(V)); gl_FragColor = vec4(mix(vec3(.78, .86, .92), vec3(1.), smoothstep(-.7, 1., -vQ.y)) * pasa(d - d0) + brillo(V, d0, d) * .6, vA * smoothstep(1., .75, r) * .95); }`,

  bolaV: "varying vec3 vP, vN, vL; void main() { vL = position; vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; vN = normalize(mat3(modelMatrix) * (normal / vec3(1., 1., .6))); gl_Position = projectionMatrix * viewMatrix * p; }",
  nucleoF: /* glsl */ `varying vec3 vP, vN, vL; uniform vec3 uC;
float r3(vec3 p) { float z = floor(p.z), f = fract(p.z); f = f * f * (3. - 2. * f); return mix(ruido(p.xy + z * 17.3), ruido(p.xy + (z + 1.) * 17.3), f); }
float bola(vec3 dir, vec3 c, float r) { vec3 o = vP - uC; return smoothstep(r, r * .55, length(o + dir * dot(c - o, dir) - c)); }
void main() { vec3 V = normalize(vP - cameraPosition), N = normalize(vN), q = refract(V, N, .92); float d = distance(vP, cameraPosition), d0 = min(d, entrada(V)), f = 1. - abs(dot(N, V));
  float cro = smoothstep(.45, .75, r3(vL * 7. + 20.)) * .5 + smoothstep(.45, .75, r3((vL + q * .25) * 9. + 40.)) * .3 + smoothstep(.4, .8, r3((vL + q * .5) * 17. + 60.)) * .35;                  // cromatina: grumos a dos profundidades
  float luz = .62 + .42 * smoothstep(-.9, .9, -N.z - q.z * .3); vec3 col = mix(vec3(.97, .98, 1.), vec3(.62, .68, .82), cro * .8) * luz;
  float nu = max(bola(q, vec3(1.8, -1.2, .6), 2.3), bola(q, vec3(-2.6, 1.8, -1.), 1.6)); col = mix(col, vec3(.50, .54, .74) * (luz + .1), nu * .55);      // el nucléolo se nota, sin llamar más que el núcleo (Gato, 31 dic)
  col = mix(col, vec3(1.), pow(f, 3.) * .8) + pow(max(0., dot(N, normalize(normalize(vec3(.3, .2, 1.)) - V))), 40.) * .35;
  gl_FragColor = vec4(col * pasa(d - d0) + brillo(V, d0, d) * .7, 1.); }`,
  fundaF: "varying vec3 vP, vN, vL; void main() { vec3 V = normalize(vP - cameraPosition); float d = distance(vP, cameraPosition), f = pow(1. - abs(dot(normalize(vN), V)), 1.6); gl_FragColor = vec4(vec3(.95, 1., 1.) * pasa(d - min(d, entrada(V))), f * .5 + .05); }",

  afueraF: /* glsl */ `varying vec3 vP, vN; varying vec2 vUV;
void main() { vec3 V = normalize(vP - cameraPosition), N = -normalize(vN); float d = distance(vP, cameraPosition), f = pow(1. - abs(dot(V, N)), 3.6), c = corre(vUV); vec3 M = normalize(N + (c - .5) * .3 * vec3(uEjeX.xy, .4));
  float s = pow(max(0., dot(M, normalize(normalize(vec3(-.3, .2, 1.)) - V))), 38.) * .55 + pow(max(0., dot(M, normalize(normalize(vec3(.3, .1, -1.)) - V))), 26.) * .4;
  gl_FragColor = vec4(mix(vec3(.93, .97, 1.), vec3(1.), s), clamp(.04 + .08 * smoothstep(.5, .85, c) + f * .85 + s, 0., 1.) * smoothstep(.5, 5., d)); }`,

  aguaV: /* glsl */ `attribute vec4 aS; varying vec2 vQ; varying float vA; uniform float uReloj, uFlujo;
void main() { vec2 uv = vec2(aS.x, .15 + aS.y * .7); float k = fract(aS.z + uReloj * (.35 + aS.w * .3) * sign(uFlujo)); vec3 n = -afuera(uv), p = forma(uv) + n * mix(12., -4., k); vec4 q = viewMatrix * vec4(p, 1.), q2 = viewMatrix * vec4(p + n, 1.); vec2 d = q2.xy - q.xy; d /= max(.001, length(d));
  vA = min(1., abs(uFlujo)) * sin(k * 3.14159) * smoothstep(4., 10., -q.z); vec2 e = position.xy * vec2(.26, .95); q.xy += vec2(d.y, -d.x) * e.x + d * e.y; vQ = position.xy; gl_Position = projectionMatrix * q; }`,
  aguaF: "varying vec2 vQ; varying float vA; void main() { gl_FragColor = vec4(.84, .97, 1., vA * smoothstep(1., .35, length(vQ))); }",
};
