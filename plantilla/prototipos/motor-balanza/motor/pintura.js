// Los sombreadores del motor mejorado. Un solo material para todo lo opaco (lo que cambia va en el vértice): así una pieza de 80 partes son pocas llamadas.
// NIVEL 0 ligera · 1 alta · 2 deluxe.  MRT: escribe también normal, parte y peso de tinta, para la pasada de pantalla (motor/pantalla.js)
import * as THREE from "three";
import { CEDE } from "./cede.js";

export const COMUN = /* glsl */ `
precision highp float; precision highp sampler2DShadow; precision highp samplerCube;
uniform samplerCube tCuarto; uniform sampler2D tPincel; uniform sampler2DShadow tSombra; uniform mat4 uMSombra; uniform float uEscC, uEnciende, uSemilla, uTexel, uToques, uSoles, uNoche, uGobo, uExpo;
uniform vec3 uSol, uSolC, uCielo, uRebote, uOjo, uTintaC; uniform vec4 uLP[2]; uniform vec3 uLC[2]; uniform vec4 uCorte; uniform vec4 uHoja[4]; uniform float uHojaS, uHojaB;
layout(location = 0) out vec4 oC;
#ifdef MRT
layout(location = 1) out vec4 oD;
#endif
const vec3 LU = vec3(.2126, .7152, .0722);
vec3 cuarto(vec3 d, float lod) { return textureLod(tCuarto, d, lod).rgb * uEscC; }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715))) + uSemilla); }
/* reflejo dibujado: la misma luz, en escalones de orilla limpia */
vec3 porEscalones(vec3 c, float n) { float y = max(dot(c, LU), 1e-4), s = y / (1.0 + y) * n, a = clamp(fwidth(s) * .8, .02, .5), f = fract(s), q = (floor(s) + smoothstep(.5 - a, .5 + a, f)) / n; q = clamp(q, .04, .96); return c * (q / (1.0 - q)) / y; }
/* un reflejo ancho no puede encandilar: la ventana mide mucho más que lo blanco del papel, y vista de lado quemaba la mesa y el platillo completos */
vec3 manso(vec3 e, float m) { float y = dot(e, LU); return y > m ? e * ((m + .35 * (1.0 - exp(-(y - m)))) / y) : e; }
${CEDE}
/* el hombro: lo muy brillante no se corta de golpe */
vec3 tono(vec3 c) { c = cede(max(c, vec3(0.0)) * uExpo); return mix(c, .70 + .30 * (1.0 - exp(-(c - .70) / .30)), step(vec3(.70), c)); }
float sombra(vec3 w, vec3 n) {
  vec4 p = uMSombra * vec4(w + n * .0011, 1.0); vec3 q = p.xyz / p.w * .5 + .5; if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0 || q.z > 1.0) return 1.0;
  #if NIVEL == 0
  return texture(tSombra, vec3(q.xy, q.z));      // un toque: la tarjeta ya promedia cuatro
  #else
  float s = 0.0, a = uSemilla > 0.0 ? ign(gl_FragCoord.xy) * 6.2831853 : .6; mat2 g = mat2(cos(a), sin(a), -sin(a), cos(a));
  int N = int(uToques); for (int i = 0; i < N; i++) { float r = sqrt((float(i) + .5) / float(N)), t = float(i) * 2.3999632; s += texture(tSombra, vec3(q.xy + g * vec2(cos(t), sin(t)) * r * uTexel * (NIVEL == 1 ? 3.7 : 3.9) * (uSemilla > 0.0 ? 1.0 : NIVEL == 1 ? 1.04 : 1.18), q.z));
    if (i == 2 && uSemilla == 0.0 && (s < .001 || s > 2.999)) return s / 3.0; }      /* tres lecturas de acuerdo: es luz o es sombra, no la orilla. Las demás sobran */
  return s / float(N);
  #endif
}
/* el sol entra por la ventana: dos hojas de luz con la sombra del marco. Vale para la mesa y para lo que está encima */
float hoja(vec2 q, vec4 r, float s) { return smoothstep(r.x - s, r.x + s, q.x) * (1.0 - smoothstep(r.y - s, r.y + s, q.x)) * smoothstep(r.z - s, r.z + s, q.y) * (1.0 - smoothstep(r.w - s, r.w + s, q.y)); }
float ventana(vec3 w) { if (uGobo < .5) return 1.0; vec2 p = w.xz - uSol.xz / uSol.y * w.y; vec2 q = vec2(p.x * .86 + p.y * .5, p.y * .92 - p.x * .34); float k = 0.0; for (int i = 0; i < 4; i++) k += uHoja[i].x > 5.0 ? 0.0 : hoja(q, uHoja[i], uHojaS); return uHojaB + (1.0 - uHojaB) * min(1.0, k); }
/* el nivel de la textura se saca una vez por punto y sirve para las dos escalas: con textureGrad la tarjeta hacía la cuenta en cada lectura, y en celular eso es lento */
float grande(vec3 p) { vec3 x = dFdx(p), y = dFdy(p); return .5 * log2(max(max(dot(x, x), dot(y, y)), 1e-14)) + log2(float(textureSize(tPincel, 0).x)); }
vec4 pinc(vec3 p, vec3 n, float e, float g) { vec3 a = abs(n); p *= e; return textureLod(tPincel, a.y > a.x && a.y > a.z ? p.xz : a.x > a.z ? p.zy : p.xy, max(g + log2(e), 0.0)); }
void sale(vec3 c, float brilla, vec3 nv, float parte, float tinta) {
  float b = clamp(max(brilla, (max(c.r, max(c.g, c.b)) * uExpo - 1.9) * .10), 0.0, 1.0); c = tono(c);
  #ifdef CALCA
  oC = vec4(c, 1.0); oD = vec4(0.0);      // el alfa de cada salida es su propia mezcla: 1 = cambia el color, 0 = deja los datos como estaban
  #elif defined(MRT)
  oC = vec4(c, 1.0 - b); oD = vec4(nv.xy * .5 + .5, parte, tinta);
  #else
  oC = linearToOutputTexel(vec4(c, 1.0));
  #endif
}`;
/* Vértice de 16 bytes: posición y número de parte (4 enteros de 16 bits), normal doblada en octaedro (2) y coordenada del torno (1). Lo que es igual en toda la
   parte —color, metal, brillo, tinta— vive en una textura de 4 puntos por parte. Antes eran 48 bytes por vértice */
export const VS = /* glsl */ `
in float aId, aTorno; in vec2 aOct; uniform highp sampler2D tPartes;
#ifdef CASCO
in vec2 aLiso;
#endif
out vec3 vN, vNl, vW, vP, vCol; out float vT; flat out vec4 vA, vB; flat out vec2 vC;
uniform vec2 uPant; uniform float uGrosor;
#ifdef TRAZO
uniform float uTrazo;
#endif
vec3 deOct(vec2 e) { vec3 v = vec3(e, 1.0 - abs(e.x) - abs(e.y)); float t = max(-v.z, 0.0); v.x += v.x >= 0.0 ? -t : t; v.y += v.y >= 0.0 ? -t : t; return normalize(v); }
void main() {
  int k = int(aId + .5); mat4 mm = modelMatrix;
  #ifdef USE_INSTANCING
  mm = modelMatrix * instanceMatrix;
  #endif
  vec4 w = mm * vec4(position, 1.0), q3 = texelFetch(tPartes, ivec2(3, k), 0); vW = w.xyz; vP = position * length(mm[0].xyz); vNl = deOct(aOct); vN = mat3(mm) * vNl; vT = aTorno;
  vCol = pow(texelFetch(tPartes, ivec2(0, k), 0).rgb, vec3(2.2));
  #ifdef SUAVE
  { vec3 s = texelFetch(tPartes, ivec2(0, k), 0).rgb; vCol = mix(s / 12.92, pow((s + .055) / 1.055, vec3(2.4)), step(vec3(.04045), s)); }
  #endif
  vA = texelFetch(tPartes, ivec2(1, k), 0); vB = texelFetch(tPartes, ivec2(2, k), 0); vC = q3.xy; gl_Position = projectionMatrix * viewMatrix * w;
  #ifdef TRAZO
  /* un número o una raya nunca se adelgaza de menos de uTrazo puntos: se dibuja cuatro veces, corrido hacia sus cuatro lados. De cerca, donde ya es grueso, no cambia nada */
  { float pm = uPant.y * .5 * projectionMatrix[1][1] / gl_Position.w, g = clamp(uTrazo - .0003 * pm, 0.0, .00026 * pm) * .5; int e = gl_InstanceID & 3; gl_Position.xy += vec2((e & 1) == 0 ? -g : g, e < 2 ? -g : g) / uPant * 2.0 * gl_Position.w; }
  #endif
  #ifdef CASCO
  /* contorno por casco, para ligera: ancho en puntos de pantalla (nunca menos de uno y medio) y normal lisa, para que no se abra en las esquinas */
  vec4 c2 = projectionMatrix * viewMatrix * vec4(w.xyz + normalize(mat3(mm) * deOct(aLiso)) * .001, 1.0); vec2 d = (c2.xy / c2.w - gl_Position.xy / gl_Position.w) * uPant; float l = length(d); gl_Position.xy += (l > 1e-5 ? d / l : vec2(0.0)) * 
  #ifdef SUAVE
  max(uGrosor * clamp(.62 / gl_Position.w, .42, 1.25), 1.2)      /* con menos de un punto se corta en puntitos */
  #else
  uGrosor
  #endif
  * q3.y / uPant * 2.0 * gl_Position.w; gl_Position.z += .00004 * gl_Position.w;
  #endif
}`;
const RAYADO = /* glsl */ `
/* corte: si lo primero que se ve detrás del plano es una cara de espaldas, la mirada cruzó el plano DENTRO del sólido. Ahí va el rayado, calculado en el
   punto del cruce. No hace falta otra malla ni rehacer la forma. La parte de .90 a 1 le avisa a la pasada de pantalla que esa profundidad no es la del plano */
vec3 rayado(vec3 p, vec3 col, float parte, out float raya) { vec3 u = normalize(cross(abs(uCorte.y) < .9 ? vec3(0, 1, 0) : vec3(1, 0, 0), uCorte.xyz)), w = cross(uCorte.xyz, u); vec2 q = vec2(dot(p, u), dot(p, w)); float s = fract(parte * 40.0) > .5 ? 1.0 : -1.0, t = (q.x + s * q.y) * .7071 / .0021, a = fwidth(t), f = abs(fract(t) - .5); raya = 1.0 - smoothstep(.13 - a, .13 + a, f); float g = dot(col, LU); vec3 claro = mix(vec3(.80, .84, .90), mix(vec3(g), col, 1.25) * .5 + .46, .62); return mix(claro, col * .30 + vec3(.02, .03, .055), raya * .8); }`;
export const FS = COMUN + RAYADO + /* glsl */ `
in vec3 vN, vNl, vW, vP, vCol; in float vT; flat in vec4 vA, vB; flat in vec2 vC;
uniform mat4 uVP;
void main() {
  vec3 w = vW, n = normalize(vN), col = vCol; float parte = vC.x;
  #ifdef CORTE
  if (vB.w > .5) {
    if (dot(w, uCorte.xyz) > uCorte.w) discard;
    if (!gl_FrontFacing) { vec3 d = w - uOjo; float t = (uCorte.w - dot(uOjo, uCorte.xyz)) / dot(d, uCorte.xyz); if (t < 0.0 || t > 1.0) discard; w = uOjo + d * t; n = uCorte.xyz;
      float r; vec3 c = rayado(w, col, parte, r); float s = sombra(w, n); c *= uCielo * .9 + uSolC * .34 * s * ventana(w); for (int i = 0; i < 2; i++) { vec3 L = uLP[i].xyz - w; float q = length(L); c += c * uLC[i] * .55 / (1.0 + q * q / (uLP[i].w * uLP[i].w) * 2.0); } sale(c, 0.0, (viewMatrix * vec4(n, 0.0)).xyz, .90 + .10 * parte, 1.0); return; }
  } else if (!gl_FrontFacing) discard;
  #endif
  vec3 v = normalize(uOjo - w); float metal = vA.x, aspero = vA.y, barniz = vA.z, mancha = vA.w, luz = vB.z * 2.0;
  #if NIVEL == 0
  vec4 b = vec4(.5); float gr = .5;
  #else
  float gd = grande(vP); vec4 b = pinc(vP, vNl, 13.0, gd); float gr = pinc(vP, vNl, 61.0, gd).g;
  #endif
  float jit = (b.r - .5) * .55 * mancha * smoothstep(.28, .60, mancha), sh = sombra(w, n), ven = ventana(w), l = dot(n, uSol), h = l + jit, nv = max(dot(n, v), 0.0);
  float s2 = smoothstep(.12, .88, sh + jit * .35 * (1.0 - abs(sh * 2.0 - 1.0))) * ven;
  /* cuatro tonos con orilla de pincel: sombra, medio, luz y realce. En lo liso (pintura, plástico, metal) la orilla va limpia: con pincel, donde la luz pasa rozando, salía dentada */
  float t1 = smoothstep(-.42, -.16, h), t2 = smoothstep(.06, .24, h) * s2, t3 = smoothstep(.70, .86, h) * s2;
  vec3 amb = mix(uRebote, uCielo, smoothstep(-1.0, 1.0, n.y + jit * .6)), hondo = pow(col, vec3(1.18, 1.12, 1.0));
  vec3 c = mix(hondo * amb * .68, col * amb, t1) + col * uSolC * (.66 * t2 + .30 * t3);
  c *= 1.0 + (b.b - .5) * .26 * mancha + (gr - .5) * mix(.10, .62, smoothstep(.65, .8, aspero)) * mancha; c = mix(c, c * vec3(1.06, 1.0, .93), clamp((b.r - .55) * 2.0, 0.0, 1.0) * mancha * .5);
  /* el cuarto, reflejado */
  vec3 r = reflect(-v, n);
  #if NIVEL > 0
  r = normalize(r + (texture(tPincel, vec2(.37, vT * 7.0)).a - .5) * vB.x * vec3(.10, .34, .10)); r = normalize(r + (b.rgb - .5) * mancha * .10 * smoothstep(.28, .60, mancha));
  #endif
  vec3 e = cuarto(r, aspero * 6.5 + (NIVEL == 0 ? 1.2 : 0.0)); e = mix(e, dot(e, LU) * vec3(.94, 1.0, 1.07), mix(.62, .84, metal * smoothstep(.30, .40, aspero)));      /* en el acero cepillado (el platillo) el jardín de la ventana lo ponía verde */
  e = mix(e, porEscalones(e, NIVEL == 0 ? 5.0 : 7.0), vB.y * mix(1.0 - smoothstep(.20, .33, aspero), 1.0, metal));      /* los escalones son para lo que brilla. En pintura mate, el reflejo borroso se partía en picos */
  e = manso(e, mix(.62, .80, metal)); float tapa = mix(.55, 1.0, max(s2, smoothstep(-.2, .5, r.y)));
  float sp = pow(max(dot(r, uSol), 0.0), mix(900.0, 26.0, sqrt(aspero))); sp = smoothstep(.30, .62, sp) * s2;
  float F = pow(1.0 - nv, 5.0);
  vec3 cm = mix(col, vec3(1.0), F * .7) * e * tapa * 1.02 + c * .20 + mix(col, vec3(1.0), .45) * uSolC * sp * 1.5;
  float f0 = (.035 + .05 * barniz + (1.0 - .05) * F * .85) * barniz; vec3 cb = c * (1.0 - f0) + e * tapa * f0 + uSolC * sp * barniz * (1.0 - aspero) * 1.1;
  c = mix(cb, cm, metal);
  /* luces propias de la pieza: el cuarzo, el núcleo */
  for (int i = 0; i < 2; i++) { vec3 L = uLP[i].xyz - w; float q = length(L); if (uLP[i].w <= 0.0) continue; L /= q; float at = 1.0 / (1.0 + q * q / (uLP[i].w * uLP[i].w) * 2.2), la = smoothstep(-.28, .42, dot(n, L) + jit); la = la * .72 + .28 * smoothstep(.40, .56, dot(n, L) + jit);
    float br = smoothstep(.30, .55, pow(max(dot(r, L), 0.0), mix(70.0, 9.0, aspero))); c += uLC[i] * at * (mix(col, col * .42, metal) * la + mix(vec3(barniz * .30), col * 1.5, metal) * br); }
  c = mix(c, col * luz * uEnciende * (.62 + .55 * nv), min(luz, 1.0));
  sale(c, luz * .5 * uEnciende, (viewMatrix * vec4(n, 0.0)).xyz, parte, vC.y);
}`;
export const FS_CASCO = COMUN + /* glsl */ `in vec3 vN, vNl, vW, vP, vCol; in float vT; flat in vec4 vA, vB; flat in vec2 vC; void main() {
  if (vC.y < .01) discard;
  #ifdef CORTE
  if (vB.w > .5 && dot(vW, uCorte.xyz) > uCorte.w) discard;
  #endif
  oC = linearToOutputTexel(vec4(uTintaC, 1.0)); }`;
export const FS_SOMBRA = /* glsl */ `precision highp float; in vec3 vN, vNl, vW, vP, vCol; in float vT; flat in vec4 vA, vB; flat in vec2 vC; uniform vec4 uCorte; uniform float uModo; layout(location = 0) out vec4 o; void main() {
  #ifdef CORTE
  if (vB.w > .5 && dot(vW, uCorte.xyz) > uCorte.w) discard;
  #endif
  o = vec4(exp(-max(vW.y, 0.0) / .010), exp(-max(vW.y, 0.0) / .035), 0.0, 1.0); }`;

// ---- mesa
export const VS_MESA = `out vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
/** la mesa vista desde arriba, para guardar su luz */
export const VS_LUZ = `out vec3 vW; uniform vec4 uFirme; void main() { vW = vec3(mix(uFirme.x, uFirme.y, uv.x), 0.0, mix(uFirme.z, uFirme.w, uv.y)); gl_Position = vec4(position.xy, 0.0, 1.0); }`;
export const FS_MESA = COMUN + /* glsl */ `
in vec3 vW; uniform sampler2D tToca, tReflejo; uniform samplerCube tFondoC; uniform float uHayReflejo, uLadoToca, uSube, uAmplia; uniform vec4 uFin, uFirme; uniform float uCanto, uHayLuz; uniform sampler2D tLuz; uniform vec3 uMesa; uniform mat4 uVPR; uniform vec4 uPie, uVid[3];
/* el vidrio casi no quita luz: la junta. Su sombra es clara, oscura en la orilla y con una raya brillante en medio (la cáustica) */
vec3 porVidrio(vec2 w, out float pisa) { vec3 f = vec3(1.0); pisa = 1.0; vec2 s = uSol.xz / uSol.y; float L = max(length(s), 1e-3); vec2 d = s / L;
  for (int i = 0; i < 3; i++) { float R = uVid[i].z; if (R <= 0.0) continue; vec2 p = w - uVid[i].xy; float a = -dot(p, d), b = abs(p.x * d.y - p.y * d.x), la = uVid[i].w * L; if (a > la + R * 1.3 || a < -R * 1.3 || b > R * 1.3) continue;      /* lejos de ese vidrio no hay nada que juntar */
    float bo = .0012 + max(a, 0.0) * .03, x = a < 0.0 ? length(vec2(a, b)) : a > la ? length(vec2(a - la, b)) : b, de = 1.0 - smoothstep(R - bo, R + bo, x);
    pisa *= 1.0 - .55 * smoothstep(R * 1.22, R * .80, length(p)); float ori = smoothstep(.55, 1.0, x / R); vec3 t = mix(vec3(.80, .87, .91), vec3(.40, .47, .55), ori);
    #if NIVEL > 0
    float fo = R * (.10 + .55 * abs(a - R * 1.9) / (R * 3.0)), ca = exp(-b * b / (fo * fo)) * smoothstep(-.2 * R, 1.2 * R, a) * (1.0 - smoothstep(la * .35, la * .95, a)) * min(R * .30 / fo, 1.9); t += vec3(1.05, 1.02, .92) * ca * smoothstep(.02, .06, uVid[i].w);
    #endif
    f = mix(f, f * t, de); }
  return f; }
/* lo que hay detrás de la mesa: la misma mirada que FS_FONDO, para que no se note dónde cambia uno por otro */
vec3 detras(vec3 w) { vec3 d = (viewMatrix * vec4(w, 1.0)).xyz; d /= max(-d.z, 1e-3); d.xy *= uAmplia; d = normalize(normalize(transpose(mat3(viewMatrix)) * d) + vec3(0.0, uSube, 0.0)); return textureLod(tFondoC, d, 0.0).rgb * uEscC * .94; }
/* la mesa con su medida real: uFirme = x0, x1, z0, z1 en metros; uCanto, su grueso. El plano es más grande y aquí se recorta, con la orilla suavizada. El mismo rayo, si pasa por fuera, busca el canto */
float orillaMesa(vec2 w) { vec2 h = (uFirme.yw - uFirme.xz) * .5 - .006, a = abs(w - (uFirme.xz + uFirme.yw) * .5) - h; return length(max(a, 0.0)) + min(max(a.x, a.y), 0.0) - .006; }
vec3 bordeMesa(vec3 w, vec3 v, float gr) {
  vec3 D = -v; vec2 lado = vec2(w.x < uFirme.x ? uFirme.x : uFirme.y, w.z < uFirme.z ? uFirme.z : uFirme.w), va = vec2(w.x < uFirme.x || w.x > uFirme.y ? 1.0 : 0.0, w.z < uFirme.z || w.z > uFirme.w ? 1.0 : 0.0);
  vec2 t = va * (lado - w.xz) / (vec2(abs(D.x) < 1e-5 ? 1e-5 : D.x, abs(D.z) < 1e-5 ? 1e-5 : D.z)); float k = max(t.x, t.y); vec3 p = w + D * k; vec3 at = detras(w);
  float baja = -p.y, px = clamp(fwidth(baja), 1e-5, .004), da = min(t.x + (1.0 - va.x), t.y + (1.0 - va.y)) >= 0.0 && k > 0.0 && p.x > uFirme.x - .001 && p.x < uFirme.y + .001 && p.z > uFirme.z - .001 && p.z < uFirme.w + .001 ? clamp(.5 + (uCanto - baja) / px, 0.0, 1.0) : 0.0;
  if (da <= 0.0) return at;
  vec3 n = t.x > t.y ? vec3(w.x < uFirme.x ? -1.0 : 1.0, 0.0, 0.0) : vec3(0.0, 0.0, w.z < uFirme.z ? -1.0 : 1.0); float y = baja / uCanto;
  vec3 c = uMesa * gr * (uCielo * .74 + uSolC * .52 * max(dot(n, uSol), 0.0)) * mix(1.0, .80, y * y); c = mix(c, uTintaC, .55 * smoothstep(1.8, .6, (uCanto - baja) / px)); return mix(at, c, da);
}
void main() {
  vec3 w = vW, n = vec3(0, 1, 0), v = normalize(uOjo - w); vec2 to = vec2(0.0);
  
  #if NIVEL == 0
  float g1 = .5, g2 = .5;
  #else
  float g1 = texture(tPincel, w.xz * 3.1).r, g2 = texture(tPincel, w.xz * 27.0).g;
  #endif
  float gr = 1.0 + (g1 - .5) * .10 + (g2 - .5) * .07, sale1 = 0.0, linea = 0.0; vec3 borde = vec3(0.0);
  #ifndef HORNEA
  if (uCanto > 0.0) { float o = orillaMesa(w.xz), px = max(length(vec2(dFdx(o), dFdy(o))), 1e-6); sale1 = clamp(.5 + o / px, 0.0, 1.0); linea = .55 * smoothstep(1.7, .5, abs(o) / px); if (o > -4.0 * px) borde = bordeMesa(w, v, gr); if (sale1 >= 1.0) { sale(mix(borde, uTintaC, linea), 0.0, (viewMatrix * vec4(n, 0.0)).xyz, .004, 1.0); return; } }
  #endif
  /* la luz que le llega a la mesa (sombra, ventana, vidrio y contacto) no depende de dónde se mira. Mientras solo gira la cámara se calcula una vez, en una imagen de la mesa (tLuz), y se lee de ahí */
  vec3 luz; float ao, pisa;
  #ifndef HORNEA
  if (uHayLuz > .5) { vec4 l = texture(tLuz, (w.xz - uFirme.xz) / (uFirme.yw - uFirme.xz)); luz = l.rgb; to.r = l.a; ao = 1.0 - .62 * to.r; } else
  #endif
  { vec2 q = w.xz / uLadoToca * .5 + .5; if (q.x > 0.0 && q.y > 0.0 && q.x < 1.0 && q.y < 1.0) to = textureLod(tToca, q, 0.0).rg; float s = sombra(w, n), ve = ventana(w); ao = (1.0 - .62 * to.r) * (1.0 - .40 * to.g); vec3 vid = porVidrio(w.xz, pisa); ao *= pisa; luz = uCielo * 1.02 * ao + uSolC * .86 * s * ve * mix(1.0, ao, .35) * vid; }
  #ifdef HORNEA
  oC = vec4(luz, to.r); return;
  #endif
  vec3 c = uMesa * gr * luz;
  for (int i = 0; i < 2; i++) { if (uLP[i].w <= 0.0) continue; vec3 L = uLP[i].xyz - w; float k = length(L), at = 1.0 / (1.0 + k * k / (uLP[i].w * uLP[i].w) * mix(1.4, .26, uNoche)); float d = length(w.xz - uPie.xy), pie = smoothstep(uPie.z * 1.02, uPie.z * uPie.w, d + (g1 - .5) * .02); c += uMesa * gr * uLC[i] * at * (L.y / k) * mix(pie, .22 + .78 * pie, uNoche) * ao * mix(1.5, 3.6, uNoche); }
  float F = (NIVEL == 2 ? .10 : .05) + .75 * pow(1.0 - max(dot(n, v), 0.0), 5.0); vec3 r = reflect(-v, normalize(n + vec3(g1 - .5, 0.0, g2 - .5) * .012)), e = cuarto(r, 2.6);
  if (uHayReflejo > .5) { vec4 p = uVPR * vec4(w, 1.0); vec2 u = p.xy / p.w * .5 + .5; float lo = .75 + g2 * .5 + smoothstep(.0, .5, length(w.xz)) * .6; e = textureLod(tReflejo, clamp(u + (vec2(g1, g2) - .5) * .004, vec2(.003), vec2(.997)), lo).rgb; }
  c = mix(c, manso(e, .80), F * (1.0 - .35 * to.r));
  /* sin medida (farol, Soplaluz), la mesa no se corta con regla: a lo lejos se funde con el cuarto que tiene detrás (la misma mirada que FS_FONDO) */
  float ras = mix(.40, 1.0, smoothstep(.03, .20, v.y));      // a ras de mesa lo lejano se junta en una raya: ahí empieza antes
  if (uCanto > 0.0) c = mix(mix(c, borde, sale1), uTintaC, linea);
  float fin = uCanto > 0.0 ? 0.0 : max(smoothstep(uFin.x * ras, uFin.y * ras, abs(w.x)), max(smoothstep(uFin.z * ras, uFin.w * ras, w.z), 1.0 - smoothstep(-.425, mix(-.12, -.30, smoothstep(.03, .20, v.y)), w.z)));
  if (fin > .002) c = mix(c, detras(w), fin);
  sale(c, 0.0, (viewMatrix * vec4(n, 0.0)).xyz, .004, 1.0);
}`;
export const FS_FONDO = COMUN + /* glsl */ `in vec3 vD; uniform samplerCube tFondoC; uniform float uSube; void main() { vec3 d = normalize(vD); d = normalize(d + vec3(0.0, uSube, 0.0)); vec3 c = textureLod(tFondoC, d, 0.0).rgb * uEscC;      /* ya viene desenfocado: es la misma imagen moviéndose que quieta */
  c += (ign(gl_FragCoord.xy) - .5) / 255.0;
  #ifdef MRT
  oC = vec4(tono(c * .94), 1.0); oD = vec4(.5, .5, 0.0, 1.0);
  #else
  oC = linearToOutputTexel(vec4(tono(c * .94), 1.0));
  #endif
}`;
// ---- la estación: una mesa del laboratorio a su tamaño, vista desde los ojos de quien trabaja. El cuarto de atrás es una imagen redonda, pero no una foto pegada: se calcula en qué punto
// de la pared cae cada mirada, así que al mover la cabeza cada pared avanza lo que le toca. uCalma 0: el cuarto se ve; 1: se trabaja, y lo de atrás se desenfoca y pierde la mitad del color
const LUGAR = /* glsl */ `
uniform samplerCube tFondoC; uniform sampler2D tArriba, tCaraA, tCaraB; uniform float uCalma, uHayArriba, uHayCaras, uSinFondo; uniform vec4 uTapete; uniform vec3 uCajaA, uCajaB, uFoto, uFotoN; uniform vec4 uArr, uArrR, uFirme;
/* el cuarto nítido viene en seis caras, vistas desde adentro. Las dos con cosas van grandes (izquierda y fondo, una junto a la otra); las cuatro lisas, chicas: así pesa la mitad que un cubo parejo */
vec3 nitido(vec3 d) { vec3 a = abs(d), s; if (d.z < 0.0 && a.z >= a.x && a.z >= a.y) s = textureLod(tCaraA, vec2(d.x / a.z * .25 + .75, .5 - d.y / a.z * .5), 0.0).rgb; else if (d.x < 0.0 && a.x >= a.y && a.x >= a.z) s = textureLod(tCaraA, vec2(.25 - d.z / a.x * .25, .5 - d.y / a.x * .5), 0.0).rgb;
  else { vec2 u, e; if (a.y >= a.x && a.y >= a.z) { u = vec2(d.x, -d.z * sign(d.y)) / a.y; e = d.y > 0.0 ? vec2(0.0) : vec2(0.0, 1.0); } else if (a.x >= a.z) { u = vec2(d.z, -d.y) / a.x; e = vec2(1.0, 0.0); } else { u = vec2(-d.x, -d.y) / a.z; e = vec2(1.0); } vec2 b = .5 / vec2(textureSize(tCaraB, 0)); s = textureLod(tCaraB, clamp((u * .5 + .5 + e) * .5, e * .5 + b, e * .5 + .5 - b), 0.0).rgb; }
  vec3 y = mix(s / 12.92, pow((s + .055) / 1.055, vec3(2.4)), step(vec3(.04045), s)); return mix(y, .70 - .30 * log(max(1.0 - (y - .70) / .30, vec3(.004))), step(vec3(.70), y)); }      /* ya trae sus colores finales: se deshace el tono, para que en pantalla salgan iguales */
vec3 lejos(vec3 d) {
  if (uSinFondo > .5) return vec3(.42, .47, .53);      /* solo para medir cuánto cuesta el cuarto de atrás */
  d += vec3(lessThan(abs(d), vec3(1e-5))) * 1e-5; vec3 k = max((uCajaA - uOjo) / d, (uCajaB - uOjo) / d), q = uOjo + d * min(k.x, min(k.y, k.z)), c;
  /* uHayCaras: cuántas caras nítidas ya entraron. 1: la de enfrente; 2: también la izquierda; 3: todas */
  float ni = 0.0; if (uHayCaras > .5 && uCalma < .999) { vec3 e = q - uFotoN, a = abs(e); bool fr = e.z < 0.0 && a.z >= a.x && a.z >= a.y, iz = !fr && e.x < 0.0 && a.x >= a.y && a.x >= a.z; ni = uHayCaras > 2.5 || fr || iz && uHayCaras > 1.5 ? 1.0 - uCalma : 0.0; } if (ni < .01) c = textureLod(tFondoC, q - uFoto, 0.0).rgb; else if (ni > .99) c = nitido(q - uFotoN); else c = mix(textureLod(tFondoC, q - uFoto, 0.0).rgb, nitido(q - uFotoN), ni);
  if (uCalma < .999) { vec2 h = (uTapete.yw - uTapete.xz) * .5 - .09, t = abs(q.xz - (uTapete.xz + uTapete.yw) * .5) - h; float l = length(max(t, 0.0)) + min(max(t.x, t.y), 0.0) - .09, w = mix(.006, .075, 1.0 - ni); c = mix(c, mix(vec3(1.35, .66, .012), vec3(1.75, .72, .015), smoothstep(uTapete.z, uTapete.w, q.z)), smoothstep(w, -w, l) * step(q.y, uCajaA.y + .01) * (1.0 - uCalma));      /* el tapete de la mesa. Trabajando no se ve: se pierde de a poco y se deja de calcular, igual que la sombra de la mesa en el piso */
  vec2 m = abs(q.xz - (uFirme.xz + uFirme.yw) * .5) - (uFirme.yw - uFirme.xz) * .5; c *= 1.0 - .22 * (1.0 - uCalma) * smoothstep(.35, -.25, max(m.x, m.y)) * smoothstep(uCajaA.y + .02, uCajaA.y, q.y); }
  return mix(c, dot(c, LU) * vec3(.95, 1.0, 1.06), .5 * uCalma); }
/* lo que cuelga sobre la mesa (el móvil y la lámpara) ya viene dibujado en su propia imagen: siempre está más lejos que la balanza y más cerca que la mesa que tapa */
vec3 conArriba(vec3 c) { if (uHayArriba < .5) return c; vec2 u = (gl_FragCoord.xy * uArr.zw + uArr.xy - uArrR.xy) * uArrR.zw; if (u.x < 0.0 || u.y < 0.0 || u.x > 1.0 || u.y > 1.0) return c; vec4 a = textureLod(tArriba, u, 0.0); return c * (1.0 - a.a) + a.rgb; }`;
export const FS_FONDO_E = COMUN + LUGAR + /* glsl */ `in vec3 vD; void main() { vec3 c = conArriba(lejos(normalize(vD))); c += (ign(gl_FragCoord.xy) - .5) / 255.0;
  #ifdef MRT
  oC = vec4(tono(c), 1.0); oD = vec4(.5, .5, 0.0, 1.0);
  #else
  oC = linearToOutputTexel(vec4(tono(c), 1.0));
  #endif
}`;
/* la mesa Pesar: piedra gris con chispas claras y amarillas, canto amarillo y sus dos cajoneras. Al trabajar la piedra se calma y la mesa se pierde hacia abajo en un tono claro: nada amarillo cruza detrás de los círculos, ni se ven las cajoneras. Su orilla se pierde de foco según qué tan lejos queda de lo que se mira (uLente, uFoco) */
export const FS_MESA_E = COMUN + LUGAR + /* glsl */ `
in vec3 vW; uniform sampler2D tToca, tReflejo; uniform float uHayReflejo, uLadoToca, uCanto, uHayLuz, uPunto, uLente, uFoco; uniform sampler2D tLuz; uniform vec3 uMesa, uCantoC; uniform mat4 uVPR; uniform vec4 uVid[3];
float orillaDe(vec2 p, vec4 r, float e) { vec2 h = (r.yw - r.xz) * .5 - e, a = abs(p - (r.xz + r.yw) * .5) - h; return length(max(a, 0.0)) + min(max(a.x, a.y), 0.0) - e; }
/* terrazo: en cada cuadrito cae una chispa, con su tamaño, su giro y su color. Tres de cada diez son amarillas (al trabajar se vuelven claras) y una es oscura. De lejos se deshacen solas en el tono de la piedra */
vec4 chispa(vec2 p, float lado, float pm) {
  vec2 i = floor(p / lado), f = p / lado - i; vec3 h = fract(sin(vec3(dot(i, vec2(127.1, 311.7)), dot(i, vec2(269.5, 183.3)), dot(i, vec2(419.2, 371.9)))) * vec3(4375.85, 2214.57, 3571.13)); float r = .09 + .20 * h.z * h.z, u = pm / lado, k = fract(h.x * 17.31 + h.y * 5.7), an = h.y * 31.4;
  vec2 q = f - mix(vec2(r * 1.5 + .02), vec2(.98 - r * 1.5), h.xy); q = mat2(cos(an), sin(an), -sin(an), cos(an)) * q; q.y *= 1.0 + .7 * h.x; float d = max(abs(q.x) * .86 + abs(q.y) * .5, abs(q.y));
  return vec4(k < .30 ? mix(uCantoC, vec3(.62, .68, .76), uCalma) : k < .42 ? uMesa * .40 : vec3(.80, .85, .91), smoothstep(r + u * .7, r - u * .7, d) * smoothstep(.55, .18, u) * step(.42, fract(h.z * 7.7 + h.y * 3.1))); }
vec3 canto() { return mix(uCantoC, uMesa * .92, uCalma); }
/* un mueble en caja, visto por un rayo. Regresa a qué distancia, y por dónde le pegó */
float tocaCaja(vec3 o, vec3 d, vec3 a, vec3 b, out vec3 n) { vec3 i = 1.0 / d, p = (a - o) * i, q = (b - o) * i, x = min(p, q), y = max(p, q); float t0 = max(x.x, max(x.y, x.z)), t1 = min(y.x, min(y.y, y.z)); n = -sign(d) * step(x.yzx, x.xyz) * step(x.zxy, x.xyz); return t0 < t1 && t0 > 0.0 ? t0 : 1e6; }
vec4 mueble(vec3 d) {      /* canto, cajoneras y zoclo. a = 0: por ahí no hay mueble */
  vec3 n, m; float t = tocaCaja(uOjo, d, vec3(uFirme.x, -uCanto, uFirme.z), vec3(uFirme.y, 0.0, uFirme.w), n), pi = uCajaA.y; vec3 c = canto(); if (n.y > .5 && t < 1e5) return vec4(0.0, 0.0, 0.0, -1.0);
  float x0 = uFirme.x + .06, x1 = uFirme.y - .06, z0 = uFirme.z + .06, z1 = uFirme.w - .06; vec3 q;
  for (int i = 0; i < 2; i++) { float a = i == 0 ? x0 : x1 - .40, k = tocaCaja(uOjo, d, vec3(a, pi + .07, z0), vec3(a + .40, -uCanto, z1), m); if (k < t) { t = k; n = m; q = uOjo + d * k; c = vec3(.735, .82, .89); if (n.z > .5) { float h = (-uCanto - pi - .07) / 3.0, y = mod(q.y - pi - .07, h); c *= mix(.52, 1.0, smoothstep(.002, .006, min(min(y, h - y), min(q.x - a, a + .40 - q.x)))); vec2 g = abs(vec2(q.x - a - .20, y - h * .70)) - vec2(.060, .005); c = mix(c, vec3(.42, .50, .60), 1.0 - smoothstep(0.0, .003, max(g.x, g.y))); } }
    k = tocaCaja(uOjo, d, vec3(a + .02, pi, z0 + .02), vec3(a + .38, pi + .07, z1 - .04), m); if (k < t) { t = k; n = m; c = vec3(.10, .14, .20); } }
  if (t > 1e5) return vec4(0.0); q = uOjo + d * t; float baja = clamp(-q.y / -pi, 0.0, 1.0), l = n.z > .5 ? .80 : abs(n.x) > .5 ? .50 : .3; bool canto = q.y > -uCanto - .0005; c *= (uCielo * 1.15 + uSolC * .26 * l) * mix(l, 1.0, canto ? .75 : .15) * mix(1.0, .62, baja) * (canto ? 1.32 : 1.12); if (!canto) c *= mix(.58, 1.0, smoothstep(0.0, .16, -uCanto - q.y)); return vec4(c, 1.0); }
void main() {
  vec3 w = vW, n = vec3(0, 1, 0), v = normalize(uOjo - w); float o = orillaDe(w.xz, uFirme, .006), o1 = uCalma > 0.0 ? orillaDe(w.xz, uFirme + vec4(0.0, 0.0, 0.0, 2.0), .006) : o, di = length(uOjo - w), pu = max(length(vec2(dFdx(o), dFdy(o))), 1e-6), co = uLente * abs(1.0 - di / uFoco) / (di * uPunto), an = pu * max(.75, .5 * co), fuera = mix(smoothstep(-an, an, o), smoothstep(-an, an, o1), uCalma); vec3 c = vec3(0.0);      /* al trabajar la mesa no acaba enfrente: sigue hacia ti y se pierde en un tono claro */
  if (fuera > 0.0) {      /* lo de afuera: canto, muebles y cuarto. Varias miradas repartidas en lo que mide el desenfoque: así el canto se ablanda igual que la orilla */
    vec3 at = lejos(-v);
    if (uCalma > .999) c = at; else {      /* trabajando no se alcanzan a ver el canto ni las cajoneras: sin eso, un cuadro cuesta menos */
    const int R = NIVEL == 0 ? 4 : 8; vec3 e1 = normalize(cross(v, vec3(0, 1, 0))), e2 = cross(e1, v), s = vec3(0.0); float p = 0.0, r = di * uPunto * max(.6, .5 * co);
    for (int i = 0; i < R; i++) { float k = float(i) * 2.3999632, z = sqrt((float(i) + .5) / float(R)) * r; vec4 m = mueble(normalize(w + (e1 * cos(k) + e2 * sin(k)) * z - uOjo)); if (m.a < 0.0) continue; s += mix(at, m.rgb, m.a); p += 1.0; } c = p > 0.0 ? s / p : canto() * uCielo; } }
  if (fuera < 1.0) {
    vec4 g = texture(tPincel, w.xz * 7.4); float a = 1.0 - .74 * uCalma, pm = length(vec2(length(dFdx(w.xz)), length(dFdy(w.xz)))) * .7; vec3 piedra = uMesa * mix(2.1, 1.0, uCalma) * (1.0 + ((g.b - .5) * .20 + (g.g - .5) * .30) * a);
    vec4 ch = chispa(w.xz, .0165, pm); piedra = mix(piedra, ch.rgb, ch.a * a * mix(.80, 1.0, uCalma));
    #if NIVEL > 0
    ch = chispa(w.zx + 7.31, .0105, pm); piedra = mix(piedra, ch.rgb, ch.a * a * mix(.62, .85, uCalma));
    #endif
    vec3 luz; vec2 to = vec2(0.0); float ao;
    if (uHayLuz > .5) { vec4 l = texture(tLuz, (w.xz - uFirme.xz) / (uFirme.yw - uFirme.xz)); luz = l.rgb; to.r = l.a; ao = 1.0 - .62 * to.r; }
    else { vec2 q = w.xz / uLadoToca * .5 + .5; if (q.x > 0.0 && q.y > 0.0 && q.x < 1.0 && q.y < 1.0) to = textureLod(tToca, q, 0.0).rg; ao = (1.0 - .62 * to.r) * (1.0 - .40 * to.g); luz = uCielo * 1.02 * ao + uSolC * .86 * sombra(w, n) * ventana(w) * mix(1.0, ao, .35); }
    vec3 x = piedra * luz; float F = (NIVEL == 2 ? .10 : .055) + .70 * pow(1.0 - max(dot(n, v), 0.0), 5.0); vec3 e = cuarto(reflect(-v, normalize(n + vec3(g.r - .5, 0.0, g.g - .5) * .014)), 2.4);
    if (uHayReflejo > .5) { vec4 p = uVPR * vec4(w, 1.0); e = textureLod(tReflejo, clamp(p.xy / p.w * .5 + .5 + (g.rg - .5) * .004, vec2(.003), vec2(.997)), .9 + g.g * .5 + smoothstep(.0, .5, length(w.xz)) * .6).rgb; }
    x = mix(x, manso(e, .80), F * (1.0 - .35 * to.r)); x = mix(x, uTintaC, .5 * smoothstep(1.7, .5, abs(mix(o, o1, uCalma)) / pu) * (1.0 - smoothstep(1.0, 3.0, co))); c = mix(x, c, fuera); }
  c = mix(c, vec3(.90, 1.02, 1.16), uCalma * max(smoothstep(.20, .47, w.z), smoothstep(.30, .165, uOjo.z - w.z) * smoothstep(.26, .13, uOjo.y)));      /* y también cuando los ojos bajan a la altura de la aguja, que quedan a un palmo de la mesa */
  sale(conArriba(c), 0.0, (viewMatrix * vec4(n, 0.0)).xyz, .004, 1.0);
}`;
/* lo que cuelga: tres tonos, brillo y una orilla de tinta donde la forma da la vuelta. Se guarda con su alfa ya multiplicada */
export const VS_ARRIBA = `out vec3 vN, vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`;
export const FS_ARRIBA = /* glsl */ `precision highp float; in vec3 vN, vW; uniform vec3 uColor, uSol, uSolC, uCielo, uRebote, uOjo, uTintaC; uniform float uLuz, uOrilla, uGris; layout(location = 0) out vec4 o; void main() { vec3 n = normalize(vN), v = normalize(uOjo - vW); if (dot(n, v) < 0.0) n = -n; float h = dot(n, uSol), nv = dot(n, v);
  vec3 c = uColor * mix(vec3(.46, .50, .58), vec3(1.10, 1.08, 1.06), smoothstep(-.55, .85, h)) * mix(.86, 1.06, n.y * .5 + .5); vec3 r = reflect(-v, n); c += vec3(.62) * uOrilla * (smoothstep(.90, .995, dot(r, uSol)) + .35 * smoothstep(.55, .95, dot(r, uSol)) * .5); c = mix(c, vec3(.72, .84, .98), .22 * uOrilla * pow(1.0 - max(nv, 0.0), 3.0)); c = mix(c, uTintaC, uOrilla * .80 * smoothstep(.26, .16, nv)); c = mix(c, uColor * uLuz, step(.01, uLuz)); float g = dot(c, vec3(.2126, .7152, .0722)); o = vec4(mix(c, vec3(g), uGris), 1.0); }`;
/* la pared está lejos y la mesa cerca: se mira con un ángulo más abierto y un poco hacia arriba, como en la imagen aprobada de la balanza */
export const VS_FONDO = `out vec3 vD; uniform mat4 uInvP; uniform float uAmplia; void main() { vec4 p = uInvP * vec4(position.xy, 1.0, 1.0); vec3 d = p.xyz / p.w; d /= -d.z; d.xy *= uAmplia; vD = transpose(mat3(viewMatrix)) * d; gl_Position = vec4(position.xy, 1.0, 1.0); }`;

// ---- lo transparente. En alta y deluxe lee la escena ya pintada (tFondo) y sale opaco: se dobla la luz de verdad. En ligera, se mezcla
export const VS_CLARO = /* glsl */ `out vec3 vN, vW, vP; out float vFuera; uniform vec4 uCentro; in vec3 aLiso; uniform vec2 uPant; uniform float uGrosor; void main() { mat4 mm = modelMatrix;
  #ifdef USE_INSTANCING
  mm = modelMatrix * instanceMatrix;
  #endif
  mat3 nm = mat3(transpose(inverse(mm))); vec4 w = mm * vec4(position, 1.0); vW = w.xyz; vP = position; vFuera = dot(normal.xz, position.xz - uCentro.xz) / uCentro.w; vN = nm * normal; gl_Position = projectionMatrix * viewMatrix * w;
  #ifdef CASCO
  vec4 c2 = projectionMatrix * viewMatrix * vec4(w.xyz + normalize(nm * aLiso) * .001, 1.0); vec2 d = (c2.xy / c2.w - gl_Position.xy / gl_Position.w) * uPant; float l = length(d); gl_Position.xy += (l > 1e-5 ? d / l : vec2(0.0)) * uGrosor / uPant * 2.0 * gl_Position.w; gl_Position.z += .00004 * gl_Position.w;
  #endif
}`;
const CLARO = COMUN + RAYADO + /* glsl */ `
in vec3 vN, vW, vP; in float vFuera; uniform sampler2D tFondo; uniform vec2 uPant; uniform vec3 uColor, uAbs; uniform float uGrosor, uGrueso, uTinte, uRadio, uLuz, uParte, uTintaP, uPlano, uGuarda; uniform mat4 uVP;
#ifdef CRISTAL
uniform vec4 uPl[14]; uniform mat4 uInv;
#endif
vec3 atras(vec2 uv, vec3 d) { if (uPlano > .5) return cuarto(d, 2.0); return texture(tFondo, clamp(uv, vec2(.002), vec2(.998))).rgb; }
vec3 destono(vec3 c) { vec3 x = min(c, vec3(.985)); return descede(mix(x, .70 - .30 * log(max(1.0 - (x - .70) / .30, .02)), step(vec3(.70), x))) / uExpo; }
void main() {
  vec3 w = vW, n = normalize(vN), v = normalize(uOjo - w); vec3 nv = (viewMatrix * vec4(n, 0.0)).xyz; float pa = uParte;
  #ifdef CORTE
  if (dot(w, uCorte.xyz) > uCorte.w) discard;
  if (!gl_FrontFacing) { vec3 d = w - uOjo; float t = (uCorte.w - dot(uOjo, uCorte.xyz)) / dot(d, uCorte.xyz); if (t < 0.0 || t > 1.0) discard; w = uOjo + d * t; sale(mix(uColor, vec3(.55, .82, .86), .6) * (uCielo + uSolC * .3), 0.0, (viewMatrix * vec4(uCorte.xyz, 0.0)).xyz, .90 + .10 * pa, 1.0); return; }
  #endif
  float c0 = max(dot(n, v), 0.0), F = .04 + .96 * pow(1.0 - c0, 5.0), sh = sombra(w, n) * ventana(w); vec3 r = reflect(-v, n), e = cuarto(r, 1.0); e = mix(e, porEscalones(e, 5.0), .65); float sp = smoothstep(.3, .6, pow(max(dot(r, uSol), 0.0), 700.0)) * sh; vec2 uv = gl_FragCoord.xy / uPant; vec3 c; float brilla = 0.0, a = 1.0;
#ifdef CRISTAL
  /* cuarzo: la mirada entra, se dobla, rebota en las caras de adentro y sale. Son 14 planos, sin texturas */
  vec3 tin = uColor, sale_ = vec3(0.0), paso = vec3(1.0); float filo = 0.0, largo = 0.0;
  #if NIVEL == 0
  float ca = dot(n, normalize(vec3(-.4, .5, .75))) * .5 + .5; c = tin * mix(vec3(.30, .16, .07), vec3(1.25, 1.12, .95), smoothstep(.25, .85, ca)) * (.6 + .5 * uLuz) + tin * uLuz * .35;
  #else
  vec3 rr = refract(-v, n, 1.0 / 1.54); vec3 o = (uInv * vec4(w, 1.0)).xyz, d = (uInv * vec4(rr, 0.0)).xyz; const int RE = NIVEL == 1 ? 2 : 4;
  for (int k = 0; k < RE; k++) {
    float t = 1e9, t2 = 1e9; int q = 0; for (int i = 0; i < 14; i++) { float dn = dot(uPl[i].xyz, d); if (dn > 1e-5) { float x = (uPl[i].w - dot(uPl[i].xyz, o)) / dn; if (x < t) { t2 = t; t = x; q = i; } else if (x < t2) t2 = x; } }
    t = clamp(t, 0.0, .2); largo += t; paso *= exp(-uAbs * t * 9.0); float pl = dot(paso, vec3(.4, .4, .2));
    vec3 nl = normalize(transpose(mat3(uInv)) * uPl[q].xyz); filo += (1.0 - smoothstep(.0002, .0009, t2 - t)) * pl * (k == 0 ? 1.0 : .45);
    /* cada cara de adentro con su tono, para que se lea tallado */
    float tn = dot(nl, uSol) * .5 + .5; sale_ += paso * (.04 + .30 * smoothstep(.35, .75, tn)) * (k == 0 ? 1.0 : .35) * (uCielo + uSolC * .4);
    vec3 s = refract(rr, -nl, 1.54); if (dot(s, s) > .01) { float fr = .05 + .95 * pow(1.0 - max(dot(rr, nl), 0.0), 5.0); vec3 ex = cuarto(s, 1.8); sale_ += paso * (1.0 - fr) * min(mix(ex, porEscalones(ex, 4.0), .7), vec3(1.6)) * .55; paso *= max(fr, .12); }
    o += d * t; rr = reflect(rr, nl); d = (uInv * vec4(rr, 0.0)).xyz;
  }
  sale_ += paso * cuarto(rr, 3.0) * .35; vec3 pl0 = (uInv * vec4(w, 1.0)).xyz; float velo = smoothstep(.52, .80, texture(tPincel, pl0.xy * .55 + pl0.zx * .4 + uParte).r) * (1.0 - .6 * pl0.y);
  c = sale_ * mix(vec3(1.0), tin, .82) + tin * velo * .12 * (uCielo + uSolC * .4 * sh); float den = 1.0 - exp(-largo * 34.0), cen = pow(max(1.0 - length(vec3(pl0.x * .5, pl0.y - .28, pl0.z * .5)) * .72, 0.0), 1.4);
  vec3 fuego = mix(uColor * vec3(1.0, .82, .55), vec3(1.0, .80, .36), cen); c += fuego * uLuz * (den * .30 + cen * cen * 1.05) + (fuego * .65 + .35) * min(filo, 1.0) * (.26 + .75 * uLuz);
  #endif
  brilla = uLuz * .42; c = c * (1.0 - F) + e * F * 1.3 + uSolC * sp * 2.0;
#elif defined(BURBUJA)
  float g = pow(1.0 - c0, 1.6), f = (1.0 - c0) * 2.6 + vP.y * 60.0 * .35 + texture(tPincel, vP.xy * 9.0).b * 1.2; vec3 ir = .5 + .5 * cos(6.2831853 * (f + vec3(0.0, .33, .67))); vec3 r2 = reflect(-v, normalize(-n + 2.0 * dot(n, v) * v)); vec3 re = mix(e, cuarto(r, 3.2), smoothstep(.004, .0015, uRadio)) * (F + .05) + cuarto(r2, 3.0) * .06;
  #if NIVEL == 0
  c = ir * (.5 + uLuz) + re; a = clamp(g * .75 + dot(re, LU) * .5 + sp, .04, 1.0);
  #else
  c = destono(atras(uv + nv.xy * .006, -v)) * (1.0 - g * .25) + ir * g * (.42 + uLuz * .9) + re + uSolC * sp * 1.6;
  #endif
  c += uColor * uLuz * (.10 + .35 * g); brilla = uLuz * g * .5;
#elif defined(AGUA)
  /* sólido de agua o de vidrio: lo de atrás se ve de cabeza y al revés */
  vec3 rr = refract(-v, n, 1.0 / 1.33); vec4 k = uVP * vec4(w - rr * 0.0, 1.0); float ra = uRadio / k.w * uVP[1][1]; vec2 u2 = uv - nv.xy * ra * vec2(uPant.y / uPant.x, 1.0) * mix(.55, 1.25, smoothstep(.0, .9, length(nv.xy)));
  #if NIVEL == 0
  float g = 1.0 - c0; c = uColor * (.70 + .35 * smoothstep(-.2, .5, n.y)) * (uCielo + uSolC * .3) + e * F; a = .52 + .4 * g;
  #else
  c = destono(atras(u2, rr)) * mix(vec3(1.0), uColor, .42 + .5 * (1.0 - c0)); c *= mix(1.0, .62, smoothstep(.55, .95, 1.0 - c0)); c += uColor * (.10 + .10 * smoothstep(.2, .8, -n.y)) * (uCielo + uSolC * .5 * sh); float cau = smoothstep(.50, .75, dot(n, normalize(vec3(-uSol.x, -.35, -uSol.z)))) * sh; c += uSolC * uColor * cau * .55;
  #endif
  c += uColor * uLuz * .9 * (.45 + .55 * c0); c = c * (1.0 - F) + e * F * 1.2 + uSolC * sp * 1.8; brilla = uLuz * .3;
#else
  /* pared de vidrio: casi no se ve de frente; la dibujan su orilla, el doblez y el reflejo de la ventana (por las dos paredes) */
  float g = 1.0 - c0, or = smoothstep(.45, 1.0, g); vec3 r2 = reflect(-v, normalize(-n + 2.0 * dot(n, v) * v)), e2 = porEscalones(cuarto(r2, 1.4), 5.0); vec3 re = e * (F * 1.1 + .035) + e2 * .035;
  /* si guarda algo que se lee (el tubo del dinamómetro), de frente casi no refleja: el brillo se va a las orillas, donde no hay nada que leer */
  float libre = mix(1.0, smoothstep(.30, .85, g), uGuarda); re *= mix(.05, 1.0, libre); sp *= libre;
  #if NIVEL == 0
  c = uColor * .8 * or + re / max(or * .5 + .15, .1) * .4; a = clamp(or * .42 * (.4 + uGrueso) + dot(re, LU) * .7 + sp, .03, 1.0);
  #else
  vec2 dob = nv.xy * (.004 + .05 * uGrueso * or * or) * (1.0 - uGuarda);      // lo que trae impreso el tubo ya está en la imagen de atrás: si se doblara, el «100» saldría dos veces
  c = destono(atras(uv - dob, -v)); vec3 tn = mix(vec3(1.0), uColor * .92, clamp(uTinte + uGrueso * (.18 + 1.1 * or), 0.0, 1.0) * mix(1.0, libre, uGuarda)); c *= tn; c = mix(c, uColor * (uCielo * .62), or * or * .38 * (.5 + uGrueso)); c += re + mix(uColor, vec3(1.0), .6) * smoothstep(.80, .97, g) * .20 * (uCielo + uSolC * .3);
  #endif
  for (int i = 0; i < 2; i++) { if (uLP[i].w <= 0.0) continue; vec3 L = normalize(uLP[i].xyz - w); c += uLC[i] * (.05 * or + .10 * smoothstep(.7, .95, g)); } c += uSolC * sp * 1.7;
#endif
  #if NIVEL == 0
  oC = linearToOutputTexel(vec4(tono(c), 1.0)); oC = vec4(oC.rgb * a, a);
  #else
  #ifdef PARED
  /* deja como estaban la normal, la parte y la profundidad de lo que hay atrás, para que la tinta lo dibuje igual que afuera. La línea de su propia orilla la pone aquí */
  if (uGuarda > .5) { float d = c0 / max(fwidth(c0) * 2.0, 1e-5); c = mix(c, uTintaC, step(.95, vFuera) * .88 * (1.0 - smoothstep(uGrosor * .7, uGrosor * 1.5, d)));      /* d: a cuántos puntos está su orilla. La pared de adentro no lleva línea: cruzaba los números */
    oC = vec4(tono(c), 1.0); oD = vec4(0.0); return; }
  #endif
  sale(c, brilla, nv, pa, uTintaP);
  #endif
}`;
export const FS_CLARO = CLARO;
