// comun.glsl — luz del día: sol, cielo, aire y sombras. Unidades: radiancia lineal; SOL = irradiancia del sol ÷ π.
uniform vec3 uOjo, uSol; uniform mat4 uVPi; uniform vec2 uTam; uniform float uPx, uT, uZA;     // uPx: tamaño angular de un píxel
uniform sampler2D uBase, uNubes, uNubesB, uHumoT, uRuido; uniform vec4 uVentana, uVentanaB, uVentanaH; uniform vec4 uBruma; uniform vec3 uOjo0;           // ventanas del cielo: azimut inicial y ancho (rad), altura máxima y altura inicial. A: todo el rumbo del vuelo; B: el horizonte del primer cuadro, con más detalle; H: el humo del volcán. uOjo0: desde dónde se calcularon
const float PI = 3.14159265; const vec3 SOL = vec3(1., .935, .835) * 3.0;
const vec3 RAY = vec3(4.4, 10.2, 25.0) * 1e-6;       // dispersión de Rayleigh a 2 240 m sobre el mar (1/m)
float h1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float h2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float azarPx(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
vec4 guardaC(vec3 c, float a) { return vec4(sqrt(clamp(c, 0., 8.) / 8.), a); }
vec3 leeC(vec3 c) { return c * c * 8.; }
// ---- cielo
float azu(vec3 d) { return atan(d.y, d.x); }
vec3 cieloLimpio(vec3 d) { float z = clamp(d.z, .0005, 1.); return texture(uBase, vec2(azu(d) / (2. * PI) + .5, sqrt(asin(z) / 1.5708))).rgb; }
vec4 nubesEn(vec3 d) {        // premultiplicado, con la misma cuenta de raíz
  float az = azu(d), el = asin(clamp(d.z, 0., 1.)), u = (uVentana.x - az) / uVentana.y; if (u < 0. || u > 1.) u = 1. - abs(fract(u * .5) * 2. - 1.); vec4 a = texture(uNubes, vec2(u, sqrt(clamp(el / uVentana.z, 0., .998))));
  vec2 b = vec2((uVentanaB.x - az) / uVentanaB.y, sqrt(el / uVentanaB.z)), o = smoothstep(vec2(0., -1.), vec2(.05, -.5), b) * smoothstep(vec2(1.), vec2(.95), b); return o.x * o.y > 0. ? mix(a, texture(uNubesB, b), o.x * o.y) : a;
}
vec4 humoEn(vec3 d) { vec3 e = normalize(uOjo + d * 69900. - uOjo0); vec2 u = vec2((uVentanaH.x - azu(e)) / uVentanaH.y, (asin(clamp(e.z, 0., 1.)) - uVentanaH.w) / uVentanaH.z); return any(lessThan(u, vec2(0.))) || any(greaterThan(u, vec2(1.))) ? vec4(0.) : texture(uHumoT, u); }      // va pegado al volcán aunque la cámara avance
vec3 cielo(vec3 d) { vec3 c = cieloLimpio(d); vec4 h = humoEn(d), n = nubesEn(d); c = c * (1. - h.a) + leeC(h.rgb); return c * (1. - n.a) + leeC(n.rgb); }
// ---- aire: dispersión limpia más una bruma baja de valle. z desde el agua
vec3 aireT(float d, float z0, float z1) {
  float dz = z1 - z0, m = (z0 + z1) * .5, hb = uBruma.y, e = abs(dz) < hb * .02 ? exp(-m / hb) : (exp(-max(z0, 0.) / hb) - exp(-max(z1, 0.) / hb)) * hb / dz, r = abs(dz) < 80. ? exp(-m / 8000.) : (exp(-z0 / 8000.) - exp(-z1 / 8000.)) * 8000. / dz;
  return exp(-d * (RAY * r + uBruma.x * e * vec3(.92, 1., 1.10)));
}
vec3 aire(vec3 c, vec3 P) { vec3 v = P - uOjo; float d = length(v); vec3 t = aireT(d, uOjo.z - uZA, P.z - uZA); vec3 h = cieloLimpio(normalize(vec3(v.xy / d, .025 + max(v.z / d, 0.)))) * vec3(uBruma.z); return c * t + h * (1. - t); }
// ---- sombra del sol: un mapa por zona, todos en la misma textura; gana la primera zona que contenga el punto
#if defined(CON_SOMBRA) && defined(HORNO)
// la sombra ya está calculada por pedazos de suelo (horno.js): se leen los cuatro puntos vecinos y se mezclan
uniform highp sampler2DArray uHorno; uniform vec4 uHZ[7]; uniform vec2 uHF[7]; uniform vec3 uHU, uHV; uniform int uHn; uniform float uHW;      // uHZ: centro, medio ancho y metros por punto de cada zona. uHF: capa y cuánto ha entrado
float leeH(vec2 uv, vec3 m, float x, float capa) {      // m: altura del punto y cuánto sube su superficie por metro de u y de v
  vec2 b = uv / x - .5, i = floor(b), f = b - i; float s = 0., tol = x * (.6 + .5 * (abs(m.y) + abs(m.z))) + .012;
  for (int k = 0; k < 4; k++) {
    vec2 c = vec2(k & 1, k >> 1); vec4 t = floor(texelFetch(uHorno, ivec3(ivec2(mod(i + c, uHW)), int(capa)), 0) * 255. + .5); float h = t.r * .256 + t.g * .001; bool suelo = h < .0005;
    float y = m.x + dot(m.yz, (c - f) * x), e = (suelo ? -.6 : h - 3.2) - y, l = suelo ? 1.5 : tol, v = e < -l ? 1. : e < l ? floor(t.b / 4.) / 63. : (h - 3.2 - max(y, -.6)) > .1 * exp(.19885 * mod(t.a, 32.)) * 1.12 + .15 ? 0. : (mod(t.b, 4.) * 8. + floor(t.a / 32.)) / 31.;
    s += v * (c.x > .5 ? f.x : 1. - f.x) * (c.y > .5 ? f.y : 1. - f.y);      // encima de lo guardado: al sol. Lo guardado mismo: su propia cuenta. Tapado: lo que asoma atrás de la orilla, si no hay otra cosa en medio
  } return s;
}
float sombraEn(vec3 P, vec3 N, float azar) {
#ifdef SIN_SOMBRA
  return step(0., dot(N, uSol));
#else
  float ndl = dot(N, uSol); if (ndl <= 0.) return 0.; vec2 uv = vec2(dot(P, uHU), dot(P, uHV)), g = -clamp(vec2(dot(N, uHU), dot(N, uHV)) / max(ndl, .05), -8., 8.); vec3 m = vec3(P.z, uSol.z * g.x, uHV.z + uSol.z * g.y);
  float s = 0., w = 1.;      // cada zona tapa a la que sigue y se desvanece en su orilla. Si está cambiando de detalle trae dos capas, la nueva y la de antes; donde la de antes ya no alcanza, vale la nueva
  for (int i = 0; i < uHn && w > .004; i++) {
    vec4 z = uHZ[i]; vec2 d = abs(uv - z.xy); float f = uHF[i].y, a = 1. - smoothstep(.86, .98, max(d.x, d.y) / z.z), v = a > 0. && f > 0. ? leeH(uv, m, z.w, uHF[i].x) : 0.;
    if (f < 1.) { i++; z = uHZ[i]; d = abs(uv - z.xy); if (a > 0.) { if (max(d.x, d.y) < z.z) v = mix(leeH(uv, m, z.w, uHF[i].x), v, f); else if (f <= 0.) v = leeH(uv, m, uHZ[i - 1].w, uHF[i - 1].x); } }
    s += w * a * v; w *= 1. - a;
  } return s + w;
#endif
}
#elif defined(CON_SOMBRA)
uniform highp sampler2DShadow uSombra; uniform highp sampler2D uSombraZ; uniform mat4 uSM[4]; uniform vec4 uSMi[4]; uniform vec2 uSR[4], uSE; uniform int uNS;      // uSMi: ancho de la zona en metros, sesgo, alto típico de lo que tapa, fondo de la zona en metros. uSR y uSE: dónde empieza cada zona en la textura y qué parte ocupa
#ifdef ZONA_FIJA
uniform vec3 uSQ[4];      /* centro y medio ancho de la zona dentro de su mapa: los lleva la cámara, sin saltos */
#endif
vec2 enZona(vec2 u, int i) { return uSR[i] + u * uSE; }
float sombraEn(vec3 P, vec3 N, float azar) {
#ifdef SIN_SOMBRA
  return step(0., dot(N, uSol));      /* para medir cuánto cuesta */
#else
  float ndl = max(dot(N, uSol), 0.); if (ndl <= 0.) return 0.;
  for (int i = 0; i < uNS; i++) {
    float tx = uSMi[i].x, tam = 1. / (float(textureSize(uSombraZ, 0).y) * uSE.y); vec3 q = (uSM[i] * vec4(P + N * tx * tam * (1.2 + 1.6 * (1. - ndl)), 1.)).xyz * .5 + .5; float or = i < uNS - 1 ? .010 + .05 * azar : .010;
#ifdef ZONA_FIJA
    vec2 fu = abs(q.xy - uSQ[i].xy); if (max(fu.x, fu.y) > uSQ[i].z * (1. - or * 2.) || any(lessThan(q.xy, vec2(.012))) || any(greaterThan(q.xy, vec2(.988)))) continue;
#else
    if (any(lessThan(q.xy, vec2(or))) || any(greaterThan(q.xy, vec2(1. - or)))) continue;
#endif
         // la orilla de la zona se deshace en puntos: no se ve el cambio de una a otra
    float a = azar * 2. * PI, rs = clamp(uSMi[i].z * .0094 / tx, tam * 1.5, tam * 14.), zb = 0., nb = 0.; q.z -= uSMi[i].y;
    // qué tan lejos está lo que tapa: así la orilla de la sombra se abre con la distancia, como con el sol de verdad (0.53°)
    for (int k = 0; k < SOMBRA_B; k++) { float r = sqrt((float(k) + .5) / float(SOMBRA_B)), t = a + float(k) * 2.39996; float z = textureLod(uSombraZ, enZona(q.xy + vec2(cos(t), sin(t)) * r * rs, i), 0.).r; if (z < q.z) { zb += z; nb += 1.; } }
    if (nb < .5) return 1.; zb /= nb; float pen = clamp((q.z - zb) * uSMi[i].w * .0047 / tx, tam * .75, tam * 14.), s = 0.;
    for (int k = 0; k < SOMBRA_N; k++) { float r = sqrt((float(k) + .5) / float(SOMBRA_N)), t = a + float(k) * 2.39996; s += texture(uSombra, vec3(enZona(q.xy + vec2(cos(t), sin(t)) * r * pen, i), q.z)); }
    return s / float(SOMBRA_N);
  }
  return 1.;
#endif
}
#endif
