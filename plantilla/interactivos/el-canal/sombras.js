// Los sombreadores de El canal. Los colores se escriben tal como salen en pantalla. Unidades: centímetros; x cruza el canal,
// y corre a lo largo, z sube; z = 0 es la superficie del agua.
// Una sola cuenta (conAgua) decide cuánta agua hay entre el ojo y cada cosa: por eso se puede cruzar la superficie sin corte.
import * as THREE from "three";

/** números al azar en una textura: la tarjeta los mezcla sola */
export function texturaRuido() {
  const d = new Uint8Array(65536); let r = 41; for (let i = 0; i < 65536; i++) { r = (r * 16807) % 2147483647; d[i] = (r >> 8) & 255; }
  const t = new THREE.DataTexture(d, 256, 256, THREE.RedFormat, THREE.UnsignedByteType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
export const SOL = new THREE.Vector3(-0.02, 1, 0.125).normalize();              // sol recién salido, al fondo del canal: al este-sureste, como en invierno

export const AROS = 16;      // cuántos tallos y patas hacen ondas a su alrededor
export const COMUN = /* glsl */ `
uniform sampler2D tRuido; uniform float uT, uEspejo, uFaro, uEstilo; uniform vec3 uSol, uMira;
float ruido(vec2 p) { vec2 i = floor(p), f = p - i; return texture2D(tRuido, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }
float nube(vec2 p) { return ruido(p) * .55 + ruido(p * 2.13 + 7.3) * .3 + ruido(p * 4.7 + 3.1) * .15; }
vec3 deLado(vec3 p) { p.z *= uEspejo; if (uEspejo < 0. && p.z < -.5) discard; return p; }          // el reflejo se pinta con el mundo de cabeza
// los volcanes, donde se ven desde Xochimilco al mirar al este-sureste: a la izquierda el Iztaccíhuatl, a la derecha el Popocatépetl.
// Su lugar y su altura en el cielo salen de sus coordenadas y sus alturas (3.5° y 3.2°): no están agrandados
float monte(float a) {
  float r = (ruido(vec2(a * 90., 3.)) - .5) * .004 + (ruido(vec2(a * 260., 8.)) - .5) * .0016, x = abs(a - .14), popo = .058 * pow(max(0., 1. - x / .21), 1.55); popo = min(popo, .0535);
  float b = a + .175, izta = max(max(.049 * exp(-pow((b + .052) / .020, 2.)), .061 * exp(-pow(b / .026, 2.))), max(.052 * exp(-pow((b - .036) / .024, 2.)), .043 * exp(-pow((b - .074) / .030, 2.)))); izta = max(izta, .040 * smoothstep(.17, .05, abs(b)));
  return max(max(popo, izta) + r, .010 + r * 2.); }
// el cielo del amanecer, por dirección; abajo del horizonte se refleja a sí mismo
vec3 cielo(vec3 d) {
  float h = abs(d.z), s = max(0., dot(normalize(vec3(d.xy, h)), uSol)), lado = max(0., dot(normalize(d.xy + 1e-5), normalize(uSol.xy))), alS = pow(lado, 5.);
  vec3 bajo = mix(vec3(.86, .52, .56), vec3(1., .66, .34), alS), medio = mix(vec3(.60, .47, .66), vec3(.96, .60, .47), alS), alto = mix(vec3(.24, .30, .56), vec3(.42, .46, .70), alS);
  vec3 c = mix(bajo, medio, smoothstep(.02, .20, h)); c = mix(c, alto, smoothstep(.15, .52, h)); c = mix(c, vec3(.15, .22, .46), smoothstep(.45, 1., h));
  vec2 q = d.xy / (h + .10); float n = nube(q * vec2(.55, 1.5) + uT * .005), n2 = nube(q * vec2(1.3, 3.4) + 9. - uT * .004), nb = smoothstep(.50, .74, n * .7 + n2 * .3) * smoothstep(.035, .14, h) * (1. - .55 * smoothstep(.5, 1., h));
  float filo = smoothstep(.50, .60, n * .7 + n2 * .3) * (1. - smoothstep(.60, .74, n * .7 + n2 * .3)); c = mix(c, mix(vec3(.56, .40, .56), vec3(1., .66, .46), clamp(alS + filo * .7, 0., 1.)), nb * .72); c += vec3(1., .58, .30) * filo * nb * (.12 + .38 * alS);
  float al = atan(d.x, d.y), m = monte(al); if (d.y > 0. && h < .09) { float k = smoothstep(m + .0012, m - .0012, h); vec3 g = mix(vec3(.62, .50, .56), vec3(.40, .40, .56), smoothstep(0., .055, h)); g = mix(g, vec3(.86, .74, .76), smoothstep(.043, .050, h + ruido(vec2(al * 200., h * 300.)) * .006) * .7); c = mix(c, g + vec3(.30, .16, .06) * pow(s, 40.), k * smoothstep(-.004, .02, h) * .92); }
  return c + vec3(.95, .46, .14) * pow(s, 14.) * .20 + vec3(1., .62, .26) * pow(s, 120.) * .22 + vec3(1., .86, .58) * pow(s, 900.) * .55 + vec3(1.) * smoothstep(.99945, .99968, s); }
const vec3 QUITA = vec3(.0086, .0040, .0060);                 // cuánta luz quita cada centímetro: agua turbia y verde (la del canal lo es más; por medir)
// por dónde entra el sol: el punto de la superficie que alumbra a P. El rayo se dobla al entrar (Snell) y baja a 42° de la vertical… hacia la orilla
vec2 entrada(vec3 P) { return P.xy + vec2(-.02, 1.) * (-P.z) * 1.10; }
const vec2 CLARO = vec2(14., 330.);                              // el hueco grande entre las plantas: su luz cae cerca de los palos
float sombraDeHojas(vec2 s) { float n = ruido(s * .021 + 11.) * .62 + ruido(s * .052 + vec2(uT * .035, -uT * .02)) * .38, g = exp(-dot((s - CLARO) * vec2(.0205, .0125), (s - CLARO) * vec2(.0205, .0125))); return clamp(smoothstep(.47, .66, n) * .72 + g * 1.05, 0., 1.2); }
float haz(vec3 P) { vec2 s = entrada(P); return sombraDeHojas(s) * (.62 + .76 * ruido(s * .16 + vec2(uT * .30, uT * .12)) * ruido(s * .07 - uT * .10)); }
// las redes de luz que dibujan las olitas en el fondo
float red(vec2 s) { vec2 q = s * .052; q += (vec2(ruido(q * 1.2 + uT * .21), ruido(q * 1.2 + 19. - uT * .17)) - .5) * 1.7; float a = abs(ruido(q * 1.5 + uT * .13) - .5), b = abs(ruido(q * 2.3 + 40. - uT * .16) - .5); return pow(max(0., 1. - min(a, b * 1.15) * 4.0), 2.6); }
// lo que brilla el agua turbia al mirar hacia un lado, a cierta profundidad: más hacia el sol y hacia arriba, y en haces
vec3 turbio(vec3 dir, float z) {
  float s = max(0., dot(dir, normalize(vec3(uSol.xy * .55, .72)))), a = atan(dir.x + .16, dir.z + .35), r = ruido(vec2(a * 9. + uT * .10, uT * .07)) * .6 + ruido(vec2(a * 23. - uT * .16, 4.)) * .4;
  float alSol = max(0., dot(normalize(vec3(dir.xy, .001)), vec2(uSol.xy).xyy * vec3(1., 1., 0.))); vec3 c = mix(vec3(.018, .135, .205), vec3(.56, .82, .60), pow(s, 2.1)); c = mix(c, vec3(.14, .46, .56), .55 * pow(alSol, 3.) * smoothstep(-.45, .12, dir.z));
  return c * exp(z * .0028) * (1. + .55 * smoothstep(.45, .85, r) * smoothstep(-.15, .7, dir.z)) + vec3(.20, .26, .12) * smoothstep(.2, 1., dir.z) * exp(z * .010); }
// los rayos: se camina por el agua y se suma la luz que hay en cada tramo. Son los mismos que caen al fondo, y también se ven contra la superficie
vec3 rayos(vec3 O, vec3 dir, float L) { float luz = 0., tramo = min(L, 340.) / 14., g = fract(52.98 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711, .00584)))); for (int i = 0; i < 14; i++) { float t = (float(i) + g) * tramo; vec3 q = O + dir * t; if (q.z < 0.) luz += haz(q) * exp(-t * .0046 + q.z * .0034) * smoothstep(8., 60., t); }
  luz = pow(luz * tramo / 60., 1.45) * 60. / tramo; return vec3(1., .90, .62) * luz * tramo * .0056 * (.55 + 1.1 * pow(max(0., dot(dir, normalize(vec3(uSol.xy, .75)))), 2.)); }
vec3 conAgua(vec3 col, vec3 P) {
  vec3 O = cameraPosition, d = P - O; float D = length(d), L = 0.; vec3 dir = d / max(D, 1e-4);
  if (O.z < 0.) L = P.z < 0. ? D : D * O.z / (O.z - P.z); else if (P.z < 0.) L = D * P.z / (P.z - O.z);
  float aire = D - L; if (aire > 1.) { float bajo = exp(-max(0., min(P.z, O.z)) / 130.); col = mix(col, mix(vec3(.60, .46, .60), vec3(1., .68, .38), pow(max(0., dot(normalize(vec3(dir.xy, 0.) + 1e-5), normalize(vec3(uSol.xy, 0.)))), 7.)), (1. - exp(-aire * .00052 * (.35 + bajo * (.7 + .7 * nube(P.xy * .004 + uT * .02))))) * .86); }
  if (L > 0.) { vec3 T = exp(-QUITA * L); col = col * T + turbio(dir, min(0., min(O.z, 0.) + dir.z * min(L, 110.) * .5)) * (1. - T); if (O.z < 0.) col += rayos(O, dir, L); }
  return col; }
// la luz que le llega a una superficie: arriba, amanecer; abajo, la que deja pasar el agua, con sus redes de luz, y el faro del alumno
vec3 alumbra(vec3 col, vec3 P, vec3 N, float humedo) {
  vec3 V = normalize(P - cameraPosition); float D = distance(P, cameraPosition);
  if (P.z > 0.) { float s = max(0., dot(N, uSol)); return col * (mix(vec3(.20, .24, .42), vec3(.50, .50, .72), N.z * .5 + .5) + vec3(1.55, .88, .40) * s + vec3(.95, .50, .20) * pow(1. - abs(dot(N, V)), 3.) * max(0., dot(V, uSol)) * .9); }
  float h = haz(P), c = red(entrada(P) + N.xy * 5.), cara = max(0., dot(N, normalize(vec3(-.01, .74, .67))));
  vec3 l = vec3(.42, .74, .92) * exp(P.z * .0024) * (.46 + .60 * max(0., N.z * .5 + .5)) + vec3(3.35, 2.35, 1.35) * h * (.42 + 1.45 * c) * cara * exp(P.z * .0016); if (uEstilo > 1.5) { float b = dot(l, vec3(.33)); l *= mix(1., (floor(b * 3.2) + smoothstep(.35, .65, fract(b * 3.2))) / 3.2 / max(b, .05), P.z < 0. ? .30 : .75); }
  float f = smoothstep(.74, .975, dot(V, uMira)) * uFaro / (1. + D * D * .00012), k = max(0., -dot(N, V)); l += vec3(1.75, 1.56, 1.22) * f * (.25 + .85 * k);
  return col * l + vec3(1., .96, .85) * f * pow(max(0., dot(reflect(V, N), -V)), 26.) * humedo; }
// el lodo del fondo, con hojas deshechas: el mismo color para el suelo, los troncos y quien se esconde en él
vec3 lodo(vec3 P) { float a = nube(P.xy * .045), b = nube(P.xy * .32 + 9.), h = smoothstep(.60, .72, ruido(P.xy * vec2(.5, .21) + 30.)); vec3 c = mix(vec3(.27, .22, .14), vec3(.46, .39, .25), a * .7 + b * .5); c = mix(c, vec3(.30, .36, .16), smoothstep(.5, .75, nube(P.xy * .02 + 4.)) * .3); return mix(c, vec3(.34, .22, .10), h * .5) * (.72 + .5 * b) * (.74 + .34 * ruido(P.xy * 2.3) + .22 * ruido(P.xy * 6.1)); }
`;
const VE = "varying vec3 vP, vN; varying vec2 vU;";
const FIN = "gl_FragColor = vec4(conAgua(col, P), 1.);";
export const FS = {
  VE,
  simpleV: `${VE} void main() { vU = uv; vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }`,
  variosV: `${VE} void main() { vU = uv; vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.); vP = p.xyz; mat3 g = mat3(instanceMatrix); vN = normalize(mat3(modelMatrix) * g * (normal / vec3(dot(g[0], g[0]), dot(g[1], g[1]), dot(g[2], g[2])))); gl_Position = projectionMatrix * viewMatrix * p; }`,
  domo: `${VE} void main() { vec3 d = normalize(vP - cameraPosition); gl_FragColor = vec4(cameraPosition.z < 0. ? turbio(d, min(0., cameraPosition.z + d.z * 55.)) + rayos(cameraPosition, d, 340.) : cielo(d), 1.); }`,
  suelo: `${VE} uniform vec4 uAcostado; void main() { vec3 P = deLado(vP), N = normalize(vN); float g = nube(P.xy * .22), e = .6; N = normalize(N + vec3(ruido(P.xy * .5) - ruido(P.xy * .5 + vec2(e, 0.)), ruido(P.xy * .5) - ruido(P.xy * .5 + vec2(0., e)), 0.) * .8 + vec3(ruido(P.xy * 1.9) - .5, ruido(P.xy * 1.9 + 7.) - .5, 0.) * .30);
    float cerca = P.z < 0. ? smoothstep(120., 30., distance(P, cameraPosition)) : 0.; if (cerca > 0.) { vec2 q = P.xy * 3.1, r = P.xy * 7.3; float h0 = ruido(q) * .7 + ruido(r) * .3, d = .16; N = normalize(N + vec3(h0 - ruido(q + vec2(d, 0.)) * .7 - ruido(r + vec2(d * 2.4, 0.)) * .3, h0 - ruido(q + vec2(0., d)) * .7 - ruido(r + vec2(0., d * 2.4)) * .3, 0.) * 1.5 * cerca); }
    float largo = distance(P, cameraPosition), a1 = smoothstep(900., 200., largo), hebras = mix(.5, ruido(P.xy * vec2(2.7, .9) + nube(P.xy * .3) * 5.) * .6 + ruido(P.xy * vec2(1.1, 3.1)) * .4, a1), claro = nube(P.xy * .043 + 6.), mojada = P.z > 0. ? smoothstep(16., 3., P.z + (g - .5) * 9.) : 0.;
    vec3 pasto = mix(vec3(.075, .165, .065), vec3(.34, .47, .13), hebras * .75 + claro * .35), tierra = mix(vec3(.150, .105, .080), vec3(.34, .255, .185), g * .7 + hebras * .3) * mix(1., .50, mojada); pasto = mix(pasto, vec3(.44, .38, .17), smoothstep(.55, .75, nube(P.xy * .09 + 20.)) * .55 * hebras);
    float tapa = smoothstep(.34, .58, claro * .6 + nube(P.xy * .16) * .5 + smoothstep(10., 34., P.z) * .16 - mojada * .5); vec3 col = P.z > 0. ? mix(tierra, pasto, tapa) : lodo(P) * vec3(1.06, .98, .92) * mix(1., .62 + .62 * ruido(P.xy * 13.) * .5 + .36 * ruido(P.xy * 27.), cerca * .8); col *= mix(.55, 1., smoothstep(0., 5., abs(P.z)));
    if (P.z < 0.) { vec2 s = P.xy - uAcostado.xy; s = vec2(dot(s, uAcostado.zw), dot(s, vec2(-uAcostado.w, uAcostado.z))); if (dot(s, s) < 900.) { float w = mix(1.75, .35, smoothstep(-6., -18., s.x)), d = length(vec2(s.x - clamp(s.x, -17.5, 3.4), s.y)) - w; vec2 a = abs(s.y) * vec2(0., 1.) + s * vec2(1., 0.);
      float manos = max(exp(-dot(a - vec2(-.75, 3.5), a - vec2(-.75, 3.5)) * .75), exp(-dot(a - vec2(-7.2, 4.), a - vec2(-7.2, 4.)) * .7)), brazos = max(exp(-pow(distance(a, vec2(-1.9, 2.3)), 2.) * .55), exp(-pow(distance(a, vec2(-6.9, 2.6)), 2.) * .55)); col *= (1. - .66 * exp(-max(0., d) * 1.5)) * (1. - .34 * exp(-max(0., d) * .36)) * (1. - .50 * manos) * (1. - .36 * brazos); } }      // la sombra de quien está echado ahí: negra donde toca, blanda alrededor
    col = alumbra(col, P, N, .12); if (mojada > 0.) { vec3 R = reflect(normalize(P - cameraPosition), normalize(N + vec3(0., 0., .8))); col += (cielo(vec3(R.xy, abs(R.z))) * .16 + vec3(1., .7, .4) * pow(max(0., dot(R, uSol)), 18.) * .5) * mojada * (1. - tapa) * (.4 + .9 * hebras); } ${FIN} }`,
  tronco: `${VE} void main() { vec3 P = deLado(vP), N = normalize(vN); float v = ruido(vec2(vU.x * 26., vU.y * 9.)) * .6 + ruido(vec2(vU.x * 60., vU.y * 22.)) * .4; vec3 col = mix(vec3(.16, .12, .09), vec3(.42, .34, .26), v); if (P.z < 0.) col = mix(col, lodo(P) * 1.08, .38 + .42 * smoothstep(-.1, .6, N.z)); col = alumbra(col, P, N, .1); ${FIN} }`,
  // hojas: cada racimo es una tarjeta con hojas de sauce; a contraluz se encienden
  hojas: `${VE} uniform sampler2D tHojas; void main() { vec4 t = texture2D(tHojas, vU); if (t.a < .45) discard; vec3 P = deLado(vP), V = normalize(P - cameraPosition); float s = pow(max(0., dot(V, uSol)), 5.);
    float mata = ruido(floor(P.xy * .012) + floor(P.z * .02)); vec3 col = mix(mix(vec3(.03, .10, .13), vec3(.06, .15, .12), mata), mix(vec3(.17, .36, .15), vec3(.30, .45, .13), mata), t.r) * (.82 + .5 * t.g) * (.80 + .34 * ruido(vU * 7. + P.z * .03)) * (.78 + .5 * smoothstep(100., 800., P.z)) + vec3(.74, .62, .14) * s * (t.r * .72 + .06); ${FIN} }`,
  // hojas largas: tule que sale del agua y plantas sumergidas que se mecen
  tiraV: `${VE} varying float vH, vFino; attribute vec4 aLugar, aForma; uniform float uT, uAlto; void main() { float k = position.y, a = aLugar.w, alto = aForma.x; vec2 d = vec2(cos(a), sin(a)), l = vec2(-d.y, d.x); float suave_ = aForma.w;
    float m = sin(uT * .9 + aLugar.x * .05 + aLugar.y * .03 + k * 2.4) * .16 * suave_ + sin(uT * .33 + aLugar.y * .02) * .22 * suave_; float h = fract(sin(dot(aLugar.xy, vec2(12.9898, 78.233))) * 43758.5453), tule = step(suave_, .19) * step(40., alto), dobla = tule * step(.68, h), kd = .48 + .34 * fract(h * 13.), k1 = min(k, mix(1., kd, dobla)), c = (aForma.y + m) * k1 * k1; vec3 p = vec3(aLugar.xy + d * c * alto, aLugar.z + alto * k1 * (1. - .28 * c * c));
    p += dobla * max(0., k - kd) * alto * vec3(d * .62, -.70 - .5 * (k - kd)); vH = h;
    float w = aForma.z * (1. - pow(k, 3.)) * (.55 + .45 * smoothstep(0., .2, k)) * mix(1., .55 + .95 * fract(h * 7.), tule), fino = .62 * distance(vec3(p.xy, abs(p.z)), cameraPosition) / uAlto; vFino = clamp(w / fino, 0., 1.); w = max(w, fino); p.xy += l * w * position.x; p.z += w * .25 * abs(position.x); vU = vec2(position.x, k); vN = normalize(vec3(d * -1. + l * position.x * .5, .6 + c)); vec4 q = modelMatrix * vec4(p, 1.); vP = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }`,
  tira: `${VE} varying float vH, vFino; void main() { vec3 P = deLado(vP), N = normalize(vN), V = normalize(P - cameraPosition); if (dot(N, V) > 0.) N = -N; vec3 col = mix(vec3(.10, .27, .09), vec3(.44, .64, .17), vU.y) * (.8 + .3 * abs(vU.x)) * (.78 + .44 * fract(vH * 5.)); col *= .90 + .16 * cos(vU.x * 9.) * vFino; float seco = smoothstep(.62, 1.05, vU.y + (fract(vH * 23.) - .55) * .9) * step(.35, fract(vH * 11.)); col = mix(col, vec3(.52, .40, .17) * (.8 + .4 * ruido(vec2(vH * 90., vU.y * 20.))), seco * .75); float tras = pow(max(0., dot(V, uSol)), 4.); col = alumbra(col, P, N, .25) + vec3(.55, .60, .16) * col * (P.z > 0. ? tras * 2. * vFino * vFino : 1.2 * exp(P.z * .008)); ${FIN} }`,
  liso: `${VE} uniform vec3 uColor; void main() { vec3 P = deLado(vP), N = normalize(vN), V = normalize(P - cameraPosition); vec3 col = alumbra(uColor * (.86 + .2 * ruido(vU * vec2(60., 14.))), P, N, .2) + uColor * (P.z > 0. ? vec3(.30, .27, .25) + vec3(1., .85, .66) * pow(1. - abs(dot(N, V)), 2.) * .55 : vec3(.1)); ${FIN} }`,
  // la superficie. Desde arriba refleja la escena volteada (tEspejo) y deja ver el fondo; desde abajo, la ventana de Snell: solo por un círculo se ve el cielo
  aguaV: `${VE} void main() { vU = uv; vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; vN = vec3(0., 0., 1.); gl_Position = projectionMatrix * viewMatrix * p; }`,
  agua: `${VE} uniform sampler2D tEspejo; uniform vec2 uPx; uniform vec3 uOnda, uAros[${AROS}];
  vec2 onda(vec2 p, float lejos) { vec2 q = p * .021 + vec2(0., uT * .16), r = p * .07 - vec2(uT * .1, uT * .22); float e = .35; vec2 g = vec2(ruido(q) - ruido(q + vec2(e, 0.)), ruido(q) - ruido(q + vec2(0., e))) * .5 + vec2(ruido(r) - ruido(r + vec2(e, 0.)), ruido(r) - ruido(r + vec2(0., e))) * .22;
    float d = distance(p, uOnda.xy), a = exp(-abs(d - uOnda.z * 95.) * .035) * exp(-uOnda.z * .8) * smoothstep(0., 26., d); g += normalize(p - uOnda.xy + 1e-3) * sin(d * .22 - uOnda.z * 21.) * a * .24;
    for (int i = 0; i < ${AROS}; i++) { vec2 s = p - uAros[i].xy; float l = dot(s, s); if (l < 700.) { l = sqrt(l); g += s / max(l, .3) * (sin(l * 1.25 - uT * 2.3 + float(i) * 1.7) * .13 * exp(-l * .17) + .30 * exp(-l * 1.1)); } } return g * lejos; }
  // desde abajo: la orilla del agua que sube por el tallo y, si arriba hay una flor, su mancha amarilla rota por las ondas
  vec3 cruces(vec3 c, vec2 p, vec2 g, float pasa) { for (int i = 0; i < ${AROS}; i++) { vec2 s = p - uAros[i].xy; float l = dot(s, s); if (l < 160.) { if (uAros[i].z > .5) { vec2 q = s + g * 9.; float r = length(q), a = atan(q.y, q.x), f = smoothstep(6.6, 4.6, r + 1.1 * cos(a * 8.) + (ruido(q * .9 + uT * .4) - .5) * 1.6); c = mix(c, mix(vec3(.95, .55, .10), vec3(1., .88, .34), smoothstep(1., 5., r)) * (.62 + .4 * pasa), f * .82); }
      l = sqrt(l); c = mix(c, vec3(.03, .10, .08), smoothstep(1.5, .5, l) * .7); c += vec3(.75, .95, .70) * exp(-pow((l - 1.75) * 2.6, 2.)) * .42; } } return c; }
  void main() { vec3 V = normalize(vP - cameraPosition); float D = distance(vP, cameraPosition);
    if (cameraPosition.z > 0.) { vec2 g = onda(vP.xy, 1.); vec3 N = normalize(vec3(g * .28, 1.)); float F = .02 + .98 * pow(1. - max(0., -dot(V, N)), 5.); F = clamp(F * 1.35 + .06, 0., 1.); vec2 u = gl_FragCoord.xy * uPx + g * vec2(.05, .11) * smoothstep(0., 160., D); vec3 c = texture2D(tEspejo, clamp(u, .002, .998)).rgb;
      vec3 R = reflect(V, normalize(vec3(g * .5, 1.))); c = mix(c * vec3(.90, .93, .95), c, F) + vec3(1., .72, .36) * (pow(max(0., dot(R, uSol)), 420.) * 1.5 + pow(max(0., dot(R, uSol)), 40.) * .10); gl_FragColor = vec4(conAgua(c, vec3(vP.xy, .01)), F); return; }
    vec2 g = onda(vP.xy, 1.); vec3 N = normalize(vec3(g * .9, -1.)); float co = max(0., -dot(V, N)), k = 1. - 1.769 * (1. - co * co), pasa = smoothstep(0., .16, k); vec3 T = normalize(1.33 * V + (1.33 * co - sqrt(max(0., k))) * N), c = turbio(reflect(V, vec3(0., 0., -1.)), vP.z) * 1.05 + vec3(.05, .07, .04) * smoothstep(-1., -16., cameraPosition.z);
    if (pasa > 0.) { float F = pow(1. - co, 3.), a = atan(T.x, T.y), copa = smoothstep(.02, -.02, T.z - mix(.05, .34, smoothstep(.10, .42, abs(T.x))) - .17 * nube(vec2(a * 21., 2.))); vec3 luz = mix(cielo(T), vec3(1., .86, .62), .18) * 1.12; float hoja = nube(vec2(a * 34., T.z * 24.)); vec3 arbol = mix(vec3(.09, .15, .07), vec3(.52, .60, .22), smoothstep(.38, .72, hoja) * (.35 + .65 * pow(max(0., dot(T, uSol)), 2.))); arbol = mix(arbol, luz, smoothstep(.62, .74, hoja) * .5); c = mix(c, mix(mix(luz, arbol, copa * .92), c, F), pasa); } c = cruces(c, vP.xy, g, pasa);
    vec3 quita = exp(-QUITA * D); gl_FragColor = vec4(c * quita + turbio(V, min(0., cameraPosition.z + V.z * min(D, 110.) * .5)) * (1. - mix(quita, vec3(quita.g), .8)) + rayos(cameraPosition, V, D), 1.); }`,
  // la raya del agua cuando la cámara va a la mitad: abajo de ella se ve el fondo y arriba la orilla
  rayaV: "varying vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, -1., 1.); }",
  raya: `varying vec2 vU; uniform float uLinea, uLado; void main() { float x = vU.x, d = vU.y - uLinea - sin(x * 6.5 + uT * 4.3) * .011 - sin(x * 15. - uT * 6.7) * .005 - (x - .5) * (x - .5) * .05;
    if (uLado != 0.) { if (d * uLado < 0.) discard; gl_FragColor = vec4(1.); return; }
    float claro = exp(-pow((d - .004) * 330., 2.)), sombra = exp(-max(0., -d) * 26.) * step(d, .004), orla = exp(-max(0., d) * 60.) * step(.004, d); gl_FragColor = vec4(mix(vec3(.05, .13, .09), vec3(1., .93, .80), claro), max(claro * .75, max(sombra * .62, orla * .30))); }`,
  // lo que flota: polvo del agua y bichitos; se encienden en la luz
  motaV: "attribute vec4 aM; uniform float uT, uAlto; varying float vA; varying vec3 vP; void main() { vec3 p = position + vec3(sin(uT * .23 * aM.y + aM.x) * 9., cos(uT * .19 * aM.y + aM.x * 1.7) * 9., sin(uT * .31 * aM.y + aM.x * 2.3) * 5.); if (aM.w > .5) p.z += abs(fract(uT * .7 * aM.y + aM.x) - .5) * 5.; vP = p; vec4 q = viewMatrix * vec4(p, 1.); float s = aM.z * uAlto / -q.z; vA = min(1., s) * smoothstep(3., 14., -q.z); gl_PointSize = clamp(s, 1.5, 26.); gl_Position = projectionMatrix * q; }",
  mota: "varying float vA; varying vec3 vP; void main() { float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard; vec3 V = normalize(vP - cameraPosition); float D = distance(vP, cameraPosition), f = smoothstep(.80, .965, dot(V, uMira)) * uFaro / (1. + D * D * .00016); gl_FragColor = vec4(vec3(.80, .92, .62) * exp(vP.z * .006) * .9 + vec3(1., .95, .8) * f, vA * smoothstep(1., .2, r) * exp(-D * .011) * (.45 + f * .5)); }",
  burbuja: "varying float vA; varying vec3 vP; void main() { vec2 q = gl_PointCoord * 2. - 1.; float r = length(q); if (r > 1.) discard; float o = smoothstep(.62, .95, r) * smoothstep(1., .93, r) + smoothstep(.3, .1, length(q - vec2(-.35, -.4))); gl_FragColor = vec4(.88, .97, .93, vA * (o * .85 + .07)); }",
  burbujaV: "attribute vec4 aM; uniform float uT, uAlto, uSalta; uniform vec3 uDonde; varying float vA; varying vec3 vP; void main() { float t = uSalta * (.6 + aM.y * .9); vec3 p = uDonde + position * (1. + t * 1.4) + vec3(sin(t * 5. + aM.x) * 2., 0., t * (16. + 26. * aM.w)); p.z = min(p.z, -.3); vP = p; vec4 q = viewMatrix * vec4(p, 1.); vA = step(.001, uSalta) * smoothstep(1.9, .7, t) * smoothstep(1., 5., -q.z); gl_PointSize = clamp(aM.z * uAlto / max(1., -q.z), 1., 90.); gl_Position = projectionMatrix * q; }",
  // el lodo que se levanta
  polvoV: "attribute vec4 aM; uniform float uAlto, uSalta; uniform vec3 uDonde; varying float vA; varying vec3 vP; void main() { float t = uSalta * (.5 + aM.y * .7), k = 1. - exp(-t * 1.3); vec3 p = uDonde + position * (.6 + 1.7 * k) + vec3(aM.x - 3.14, aM.w - .5, 0.) * k * vec3(1.2, 9., 0.) + vec3(0., 0., 7. * aM.y * k - t * .5); vP = p; vec4 q = viewMatrix * vec4(p, 1.); vA = smoothstep(0., .2, uSalta) * smoothstep(5.5, 1.2, t) * smoothstep(4., 14., -q.z); gl_PointSize = clamp((3. + 9. * k) * uAlto / max(1., -q.z), 1., 260.); gl_Position = projectionMatrix * q; }",
  polvo: "varying float vA; varying vec3 vP; void main() { vec2 q = gl_PointCoord * 2. - 1.; float r = length(q) + (nube(gl_PointCoord * 5. + vP.xy) - .5) * .9; if (r > 1.) discard; gl_FragColor = vec4(conAgua(alumbra(vec3(.44, .37, .24), vP, vec3(0., 0., 1.), 0.), vP), vA * smoothstep(1., .1, r) * .21); }",
};
