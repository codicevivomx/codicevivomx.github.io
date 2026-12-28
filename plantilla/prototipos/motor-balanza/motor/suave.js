// La pintura de Diseño («pintura suave», claude/pintura-suave.md) para la mesa Pesar. Se prende y se apaga en vivo: E.pintura(true | false) en mejorado.js.
// Un punto brilla por hacia dónde mira, no por tonos: su luz sale de la «Fórmula corta» de Diseño (luzPesar), que ya trae cielo, ambiente, reflejo y los dos focos del techo.
// Por eso aquí NO hay sol, sombra de una pieza sobre otra, bandas de metal, grano, luz de borde, resplandor ni viñeta. Lo que queda: el color, el contacto con la mesa y un contorno delgado.
// Coordenadas: la fórmula está en metros del cuarto; aquí el origen es el centro de la balanza ya al frente, sobre la mesa. EN pasa de uno a otro.
import * as THREE from "three";
import { COMUN, FS_CLARO, FS_CASCO } from "./pintura.js";

/** el color de cada material de hoy en la tabla 2B de Diseño. Lo que no está se queda con el suyo */
export const COLORES = { F1F4F9: "e9eff5", FBFCFE: "e9eff5", F1F0EA: "e9eff5", E9E7E0: "e9eff5", C6C8C9: "e9eff5", E0E1E1: "e9eff5", "3F4249": "a6a7ac", DBDBD8: "dadce0", "8D919B": "24262c",
  /* las monedas no vienen en la receta: con esa luz su oro se iba a amarillo limón. Más oscuras de base, arriba quedan en su color de verdad */ E8B84E: "826a2b", D5D9E0: "7c818a" };
export const TINTA = "#070c18", CANTO = "#d9a92e";

/* los ajustes finales (sección 7 de la receta, exposición 1): el hombro arriba de .72 y la saturación. Sale en lineal: la conversión a sRGB la hace la tarjeta */
const FINAL = /* glsl */ `
vec3 final(vec3 c) { c = max(c, vec3(0.0)); c = mix(c, 1.0 - .28 * exp(-(c - .72) / .28), step(vec3(.72), c)); float g = dot(c, vec3(.25, .62, .13)); return max(mix(vec3(g), c, 1.12), 0.0); }
vec3 aSRGB(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - .055, step(vec3(.0031308), c)); }
vec3 aLineal(vec3 s) { return mix(s / 12.92, pow((s + .055) / 1.055, vec3(2.4)), step(vec3(.04045), s)); }`;
/* la «Fórmula corta, sin sombras», tal cual: cuánta luz recibe un punto que mira hacia n y está en P */
export const LUZ = /* glsl */ `
const vec3 EN = vec3(8.90, .80, 6.10);
vec3 parejoPesar(vec3 n) { return vec3(.5460, .5997, .6735) + vec3(.4422, .4485, .4628) * n.y + vec3(.0703, .0710, .0729) * n.z - vec3(.0765, .0741, .0717) * n.x - vec3(.0585, .0575, .0571) * n.x * n.y + vec3(.0717, .0726, .0751) * n.y * n.z
  - vec3(.0759, .0745, .0745) * n.z * n.z - vec3(.0125, .0116, .0108) * n.x * n.z - vec3(.0580, .0591, .0633) * (n.x * n.x - n.y * n.y); }
float cae(float r, float alcance, float d) { float q = r / alcance; q = clamp(1.0 - q * q * q * q, 0.0, 1.0); return pow(r, -d) * q * q; }
vec3 foco(vec3 P, vec3 n, vec3 de, vec3 eje, vec3 c, float alcance, float d, float fuera, float dentro) { vec3 l = de - P; float r = length(l); l /= r; return c * (cae(r, alcance, d) * smoothstep(fuera, dentro, dot(-l, eje)) * max(dot(n, l), 0.0) / 3.14159265); }
vec3 luzPesar(vec3 w, vec3 n) { vec3 P = w + EN, L = parejoPesar(n); if (n.y > -.75) { L += foco(P, n, vec3(8.75, 3.1, 6.25), vec3(0.0, -.994145, -.108059), vec3(7.5, 7.04025, 6.291), 5.0, 1.2, .8678, .9986);
  L += foco(P, n, vec3(9.14, 2.29, 6.02), vec3(0.0, -.998561, .053614), vec3(4.42035, 3.7386, 2.7171), 4.2, 1.1, .8776, .9972); } return L; }`;
/* lo común, con otros ajustes finales y sin sombra ni resplandor. Los nombres son los mismos: el vidrio se compila igual que siempre */
const COMUN_S = COMUN.replace(/vec3 tono\(vec3 c\) \{[^\n]*\}/, () => `${FINAL}\nvec3 tono(vec3 c) { return final(cede(max(c, vec3(0.0)))); }`).replace(/float sombra\(vec3 w, vec3 n\) \{[\s\S]*?\n\}\n/, "float sombra(vec3 w, vec3 n) { return 1.0; }\n").replace(/float ventana\(vec3 w\) \{[^\n]*\}/, "float ventana(vec3 w) { return 1.0; }")
  .replace(/float b = clamp\(max\(brilla[^;]*;/, "float b = 0.0;") + LUZ;
export const FS_S = COMUN_S + /* glsl */ `
in vec3 vN, vNl, vW, vP, vCol; in float vT; flat in vec4 vA, vB; flat in vec2 vC;
void main() { vec3 n = normalize(vN), c = luzPesar(vW, n) * (vCol + .012 * (1.0 - vCol)); sale(c, 0.0, (viewMatrix * vec4(n, 0.0)).xyz, vC.x, vC.y); }`;
export const FS_CASCO_S = FS_CASCO.replace(COMUN, COMUN_S);
/* el vidrio no usa la fórmula: sigue como antes. Solo lee y escribe con los ajustes finales nuevos */
export const FS_CLARO_S = FS_CLARO.replace(COMUN, COMUN_S).replace(/vec3 destono\(vec3 c\) \{[^\n]*\}/, "vec3 destono(vec3 c) { float g = dot(c, vec3(.25, .62, .13)); vec3 x = clamp(g + (c - g) / 1.12, 0.0, .985); return descede(mix(x, .72 - .28 * log(max(1.0 - (x - .72) / .28, .02)), step(vec3(.72), x))); }").replace(/porEscalones\((cuarto\([^()]*\)|e|ex), [\d.]+\)/g, "$1");

/* ---- el cuarto de atrás. Sus imágenes ya traen los colores finales: salen tal cual. Al trabajar, el montaje de «Ajusta el cero»: desenfocado, a 52 % de color y con un velo claro de 38 % */
const LUGAR_S = /* glsl */ `
uniform samplerCube tFondoC; uniform sampler2D tArriba, tCaraA, tCaraB; uniform float uCalma, uHayArriba, uHayCaras, uSinFondo; uniform vec3 uCajaA, uCajaB, uFoto, uFotoN; uniform vec4 uArr, uArrR, uFirme, uTapete;
vec3 nitido(vec3 d) { vec3 a = abs(d), s; if (d.z < 0.0 && a.z >= a.x && a.z >= a.y) s = textureLod(tCaraA, vec2(d.x / a.z * .25 + .75, .5 - d.y / a.z * .5), 0.0).rgb; else if (d.x < 0.0 && a.x >= a.y && a.x >= a.z) s = textureLod(tCaraA, vec2(.25 - d.z / a.x * .25, .5 - d.y / a.x * .5), 0.0).rgb;
  else { vec2 u, e; if (a.y >= a.x && a.y >= a.z) { u = vec2(d.x, -d.z * sign(d.y)) / a.y; e = d.y > 0.0 ? vec2(0.0) : vec2(0.0, 1.0); } else if (a.x >= a.z) { u = vec2(d.z, -d.y) / a.x; e = vec2(1.0, 0.0); } else { u = vec2(-d.x, -d.y) / a.z; e = vec2(1.0); } vec2 b = .5 / vec2(textureSize(tCaraB, 0)); s = textureLod(tCaraB, clamp((u * .5 + .5 + e) * .5, e * .5 + b, e * .5 + .5 - b), 0.0).rgb; }
  return aLineal(s); }
vec3 lejos(vec3 d) {
  if (uSinFondo > .5) return vec3(.42, .47, .53);
  d += vec3(lessThan(abs(d), vec3(1e-5))) * 1e-5; vec3 k = max((uCajaA - uOjo) / d, (uCajaB - uOjo) / d), q = uOjo + d * min(k.x, min(k.y, k.z)), c;
  float ni = 0.0; if (uHayCaras > .5 && uCalma < .999) { vec3 e = q - uFotoN, a = abs(e); bool fr = e.z < 0.0 && a.z >= a.x && a.z >= a.y, iz = !fr && e.x < 0.0 && a.x >= a.y && a.x >= a.z; ni = uHayCaras > 2.5 || fr || iz && uHayCaras > 1.5 ? 1.0 - uCalma : 0.0; }
  if (ni > .99) c = nitido(q - uFotoN); else { c = textureLod(tFondoC, q - uFoto, 0.0).rgb; c = mix(c, .70 + .30 * (1.0 - exp(-(c - .70) / .30)), step(vec3(.70), c)); if (ni > .01) c = mix(c, nitido(q - uFotoN), ni); }
  if (uCalma > .0) { vec3 g = aSRGB(c); g = g * .52 + dot(g, vec3(.2126, .7152, .0722)) * .48; g = (g * .62 + vec3(.886, .929, .965) * .38) * .98; c = mix(c, aLineal(g), uCalma); } return c; }
vec3 conArriba(vec3 c) { if (uHayArriba < .5) return c; vec2 u = (gl_FragCoord.xy * uArr.zw + uArr.xy - uArrR.xy) * uArrR.zw; if (u.x < 0.0 || u.y < 0.0 || u.x > 1.0 || u.y > 1.0) return c; vec4 a = textureLod(tArriba, u, 0.0); return c * (1.0 - a.a) + a.rgb; }
/* ya es el color final: no pasa por los ajustes otra vez */
void saleYa(vec3 c, vec2 nv, float parte, float tinta) { c += (ign(gl_FragCoord.xy) - .5) / 255.0;
  #ifdef MRT
  oC = vec4(c, 1.0); oD = vec4(nv * .5 + .5, parte, tinta);
  #else
  oC = linearToOutputTexel(vec4(c, 1.0));
  #endif
}`;
export const FS_FONDO_S = COMUN_S + LUGAR_S + /* glsl */ `in vec3 vD; void main() { saleYa(conArriba(lejos(normalize(vD))), vec2(0.0), 0.0, 1.0); }`;

/* ---- la mesa: la piedra de Diseño (#5b6c84 con pecas), cubierta a 74 % al trabajar; su canto amarillo y sus cajoneras, al llegar; y hacia ti se pierde en un tono claro */
export const FS_MESA_S = COMUN_S + LUGAR_S + /* glsl */ `
/* en la imagen de Diseño la orilla queda 3.8 cm más hacia ti y el canto mide 3 cm */
#define FIRME (uFirme + vec4(0.0, 0.0, 0.0, .038))
#define GRUESO .030
in vec3 vW; uniform sampler2D tToca, tPiedra; uniform float uLadoToca, uPunto, uLente, uFoco; uniform vec3 uCantoC;
float orillaDe(vec2 p, vec4 r, float e) { vec2 h = (r.yw - r.xz) * .5 - e, a = abs(p - (r.xz + r.yw) * .5) - h; return length(max(a, 0.0)) + min(max(a.x, a.y), 0.0) - e; }
float tocaCaja(vec3 o, vec3 d, vec3 a, vec3 b, out vec3 n) { vec3 i = 1.0 / d, p = (a - o) * i, q = (b - o) * i, x = min(p, q), y = max(p, q); float t0 = max(x.x, max(x.y, x.z)), t1 = min(y.x, min(y.y, y.z)); n = -sign(d) * step(x.yzx, x.xyz) * step(x.zxy, x.xyz); return t0 < t1 && t0 > 0.0 ? t0 : 1e6; }
vec4 mueble(vec3 d) {      /* canto, cajoneras y zoclo. a = 0: por ahí no hay mueble; a = -1: es la cubierta */
  vec3 n, m; float t = tocaCaja(uOjo, d, vec3(FIRME.x, -GRUESO, FIRME.z), vec3(FIRME.y, 0.0, FIRME.w), n), pi = uCajaA.y; vec3 c = uCantoC; if (n.y > .5 && t < 1e5) return vec4(0.0, 0.0, 0.0, -1.0);
  float x0 = FIRME.x + .06, x1 = FIRME.y - .06, z0 = FIRME.z + .06, z1 = FIRME.w - .09; vec3 q;
  for (int i = 0; i < 2; i++) { float a = i == 0 ? x0 : x1 - .40, k = tocaCaja(uOjo, d, vec3(a, pi + .07, z0), vec3(a + .40, -GRUESO, z1), m); if (k < t) { t = k; n = m; q = uOjo + d * k; c = vec3(.74, .80, .86); if (n.z > .5) { float h = (-GRUESO - pi - .07) / 3.0, y = mod(q.y - pi - .07, h); c *= mix(.52, 1.0, smoothstep(.002, .006, min(min(y, h - y), min(q.x - a, a + .40 - q.x)))); vec2 g = abs(vec2(q.x - a - .20, y - h * .70)) - vec2(.060, .005); c = mix(c, vec3(.42, .50, .60), 1.0 - smoothstep(0.0, .003, max(g.x, g.y))); } }
    k = tocaCaja(uOjo, d, vec3(a + .02, pi, z0 + .02), vec3(a + .38, pi + .07, z1 - .04), m); if (k < t) { t = k; n = m; c = vec3(.10, .14, .20); } }
  if (t > 1e5) return vec4(0.0); q = uOjo + d * t; c = tono(c * luzPesar(q, n) * (q.y > -GRUESO - .0005 ? 1.0 : mix(.62, .80, smoothstep(0.0, .16, -GRUESO - q.y)))); return vec4(c, 1.0); }
void main() {
  vec3 w = vW, v = normalize(uOjo - w); float o = orillaDe(w.xz, FIRME, .006), o1 = uCalma > 0.0 ? orillaDe(w.xz, FIRME + vec4(0.0, 0.0, 0.0, 2.0), .006) : o, di = length(uOjo - w), pu = max(length(vec2(dFdx(o), dFdy(o))), 1e-6), co = uLente * abs(1.0 - di / uFoco) / (di * uPunto), an = pu * max(.75, .5 * co), fuera = mix(smoothstep(-an, an, o), smoothstep(-an, an, o1), uCalma); vec3 c = vec3(0.0);
  if (fuera > 0.0) { vec3 at = lejos(-v); if (uCalma > .999) c = at; else {
    const int R = NIVEL == 0 ? 3 : 5; vec3 e1 = normalize(cross(v, vec3(0, 1, 0))), e2 = cross(e1, v), s = vec3(0.0); float p = 0.0, r = di * uPunto * max(.6, .5 * co);
    for (int i = 0; i < R; i++) { float k = float(i) * 2.3999632, z = sqrt((float(i) + .5) / float(R)) * r; vec4 m = mueble(normalize(w + (e1 * cos(k) + e2 * sin(k)) * z - uOjo)); if (m.a < 0.0) continue; s += mix(at, m.rgb, m.a); p += 1.0; } c = p > 0.0 ? s / p : tono(uCantoC * luzPesar(w, vec3(0.0, 0.0, 1.0))); } }
  if (fuera < 1.0) {
    vec3 col = texture(tPiedra, w.xz * PIEDRA).rgb * mix(vec3(1.07, 1.015, .97), vec3(1.06, 1.05, 1.07), uCalma); if (uCalma > 0.0) col = mix(col, aLineal(mix(aSRGB(col), vec3(.3765, .4392, .5216), .73 + .27 * smoothstep(.13, .26, w.z))), uCalma);      /* las pecas se pierden antes que el color */
    float labio = (1.0 - uCalma) * smoothstep(FIRME.w - .0165, FIRME.w - .0155, w.z), filo = (1.0 - uCalma) * smoothstep(.0045, .0035, abs(w.z - FIRME.w + .0195));      /* al llegar, el canto se dobla un poco hacia arriba: por eso brilla */
    vec2 to = vec2(0.0), q = w.xz / uLadoToca * .5 + .5; if (q.x > 0.0 && q.y > 0.0 && q.x < 1.0 && q.y < 1.0) to = textureLod(tToca, q, 0.0).rg;
    vec3 x = luzPesar(w, vec3(0.0, 1.0, 0.0)) * mix(col, uCantoC, labio) * (1.0 - .34 * to.r - .12 * to.g); float F = .04 + .60 * pow(1.0 - v.y, 5.0); x += vec3(.55, .62, .70) * (F * mix(1.0, .5, uCalma)) * (1.0 - .6 * to.r); x *= 1.0 - .55 * filo; c = mix(tono(x), c, fuera); }
  { float k = uCalma * max(PIERDE(w.z), smoothstep(.30, .165, uOjo.z - w.z) * smoothstep(.26, .13, uOjo.y)); vec3 r = mix(sqrt(c), vec3(.898, .933, .964), k); c = r * r; }      /* se mezcla como en su montaje: en la escala de la pantalla */
  saleYa(conArriba(c), (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xy, .004, 1.0);
}`.replace("PIEDRA", "1.6129").replace("PIERDE(w.z)", "clamp((w.z - .150) / .245, 0.0, 1.0)");

/* ---- lo que cuelga: liso, sin tonos, rugosidad .26 y metal .12. Su brillo sale del reflejo del entorno (los cuatro paneles de Diseño) y del foco del techo. Sale ya con su color final */
export const FS_ARRIBA_S = /* glsl */ `precision highp float; in vec3 vN, vW; uniform vec3 uColor, uOjo; uniform float uLuz, uOrilla, uGris, uSuma; layout(location = 0) out vec4 o; ${FINAL} ${LUZ}
float panel(vec3 r, vec3 c, vec3 u, vec3 v, vec2 h) { float D = dot(c, c), t = D / max(dot(r, c), 1e-3); if (dot(r, c) <= 0.0) return 0.0; vec3 p = r * t - c; vec2 q = abs(vec2(dot(p, u), dot(p, v))) - h; vec2 s = 1.0 - smoothstep(vec2(-1.7), vec2(1.7), q); return s.x * s.y; }
vec3 entorno(vec3 r) { vec3 c = vec3(.274, .381, .509); c = mix(c, vec3(.114, .181, .279), smoothstep(-.35, -.75, r.y)); c = mix(c, vec3(.708, .799, .913) * 1.3, panel(r, vec3(6.0, 2.0, 4.0), normalize(vec3(4.0, 0.0, -6.0)), normalize(vec3(-1.9, 6.8, -1.27)), vec2(2.0))); c = mix(c, vec3(.823, .896, 1.0) * 1.6, panel(r, vec3(0.0, 6.0, 2.0), vec3(1.0, 0.0, 0.0), normalize(vec3(0.0, -2.0, 6.0)), vec2(4.0, 3.0))); return mix(c, vec3(3.2), panel(r, vec3(-6.0, 2.0, 1.0), normalize(vec3(1.0, 0.0, 6.0)), normalize(vec3(1.95, 6.0, -.33)), vec2(2.5, 2.0))); }
void main() { vec3 n = normalize(vN), v = normalize(uOjo - vW); if (dot(n, v) < 0.0) n = -n; float nv = max(dot(n, v), 0.0); vec3 r = reflect(-v, n), f0 = mix(vec3(.04), uColor, .12), F = f0 + (1.0 - f0) * pow(1.0 - nv, 5.0) * .55;
  vec3 c = uColor * .88 * luzPesar(vW, n) + F * entorno(r) * .38; vec3 P = vW + EN, l = normalize(vec3(8.75, 3.1, 6.25) - P), l2 = normalize(vec3(9.14, 2.29, 6.02) - P);
  c += f0 * vec3(7.5, 7.04, 6.29) * (BRILLO_A * pow(max(dot(r, l), 0.0), 120.0)) + f0 * vec3(4.4, 3.7, 2.7) * (BRILLO_A * pow(max(dot(r, l2), 0.0), 120.0)) + f0 * 3.1 * BRILLO_B * smoothstep(.15, .85, r.y) + uSuma;
  c = mix(final(c), vec3(.0048, .0080, .0194), .72 * uOrilla * smoothstep(.27, .17, nv)); float g = dot(c, vec3(.2126, .7152, .0722)); o = vec4(mix(c, vec3(g), uGris), 1.0); }`.replaceAll("BRILLO_A", "2.6").replaceAll("BRILLO_B", ".55");

/** la piedra de la mesa: #5b6c84 con pecas de tres colores y de orilla quebrada. Se dibuja aquí una vez (0 KB) y se repite cada 62 cm. Con una sola lectura sale más barata que las chispas de antes */
export function piedra(tam = 1024) {
  const c = document.createElement("canvas"); c.width = c.height = tam; const g = c.getContext("2d"), k = tam / 1024; let s = 20261227; const az = () => ((s = (s * 48271) % 2147483647) / 2147483647); g.fillStyle = "#5b6c84"; g.fillRect(0, 0, tam, tam);
  const peca = (x, y, r, col) => { const n = 5 + Math.floor(az() * 3), a0 = az() * 6.283, la = .2 + az() * .45, L = Array.from({ length: n }, (_, i) => { const a = i / n * 6.283 + (az() - .5) * .9, q = r * (.55 + az() * .6); return [Math.cos(a) * q * (1 + la * .5), Math.sin(a) * q * (1.1 - la * .4)]; }), ca = Math.cos(a0), sa = Math.sin(a0); g.fillStyle = col;
    for (const dx of [-tam, 0, tam]) for (const dy of [-tam, 0, tam]) { if (x + dx < -r * 2 || x + dx > tam + r * 2 || y + dy < -r * 2 || y + dy > tam + r * 2) continue; g.beginPath(); L.forEach(([p, q], i) => { const X = x + dx + p * ca - q * sa, Y = y + dy + p * sa + q * ca; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); g.fill(); } };
  for (const [n, r0, r1, L] of PECAS) for (let i = 0; i < n; i++) { const t = az(); peca(az() * tam, az() * tam, (r0 + (r1 - r0) * t * t) * k, L[Math.floor(az() * L.length)]); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; return t;
}
/* [cuántas, radio menor, radio mayor en puntos de 1024 (0.6 mm cada uno), colores] */
const PECAS = [[3000, 1.6, 6.5, ["#475570", "#50607a", "#677993", "#62748f", "#6e809a"]], [1500, 2, 8, ["#7488a3", "#8092aa", "#6d809b", "#404e66", "#475670", "#8a9bb2"]], [900, 2, 8, ["#857a58", "#8a7c50", "#97864f", "#8f8154", "#9aa9bd"]]];

/* ---- la tinta: solo la silueta, delgada y pareja. Se busca dónde brinca la profundidad; ni las uniones ni las rayas de las reglas llevan línea */
export const FS_TINTA_S = /* glsl */ `precision highp float; precision highp sampler2D; in vec2 vU; layout(location = 0) out vec4 o; uniform float uCerca, uLejos, uGrueso, uMundo, uPeso, uAzar, uSuelta; uniform sampler2D tColor, tDatos, tProf; uniform vec2 uPx; uniform vec3 uTinta;
float z(vec2 u) { float d = texture(tProf, u).x; return uCerca * uLejos / (uLejos - d * (uLejos - uCerca)); }
void main() {
  vec3 c = texture(tColor, vU).rgb; vec4 d0 = texture(tDatos, vU); vec2 M = uPx * (uGrueso + .5); vec4 a0 = texture(tDatos, vU + vec2(M.x, 0.0)), a1 = texture(tDatos, vU - vec2(M.x, 0.0)), a2 = texture(tDatos, vU + vec2(0.0, M.y)), a3 = texture(tDatos, vU - vec2(0.0, M.y));
  float hay = step(.01, max(d0.z, max(max(a0.z, a1.z), max(a2.z, a3.z))));
  if (hay > .5) {
    float z0 = z(vU), r = clamp(uMundo / z0, .55, uGrueso) + uAzar * .6, sil = 0.0, tope = .013; if (d0.z > .01) { r *= .72; tope = .022; }      /* pieza sobre pieza: la línea es más fina, como en su copia inflada, que ahí queda medio enterrada */
    vec2 X = vec2(uPx.x, 0.0) * r, Y = vec2(0.0, uPx.y) * r, q[4]; q[0] = X; q[1] = Y; q[2] = (X + Y) * .7071; q[3] = (X - Y) * .7071;
    /* igual que una copia inflada de la pieza: la línea cae solo del lado de atrás y es de quien está adelante. Así no adelgaza lo delgado. Un punto de la propia pieza junto a su orilla no cuenta: del otro lado tiene un brinco mayor */
    for (int i = 0; i < 4; i++) { float za = z(vU + q[i]), zb = z(vU - q[i]), m = min(za, zb), k; if (max(za, zb) - z0 > .5 * (z0 - m)) continue; k = (z0 - m) / m; if (k < .003) continue; vec4 a = texture(tDatos, za < zb ? vU + q[i] : vU - q[i]); sil = max(sil, smoothstep(.0025, tope, k) * a.a * step(.01, a.z)); }
    c = mix(c, uTinta, sil * .97); }
  o = vec4(c, uSuelta > .5 ? hay : uPeso); }`;
export const FS_LISO_S = /* glsl */ `precision highp float; in vec2 vU; layout(location = 0) out vec4 o; uniform sampler2D tColor; uniform float uPeso, uSuelta; void main() { o = vec4(texture(tColor, vU).rgb, uSuelta > .5 ? 0.0 : uPeso); }`;
