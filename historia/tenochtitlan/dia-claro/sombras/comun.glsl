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
  float az = azu(d), el = asin(clamp(d.z, 0., 1.)), u = (uVentana.x - az) / uVentana.y; if (u < 0. || u > 1.) u = abs(fract(u * .5) * 2. - 1.); vec4 a = texture(uNubes, vec2(u, sqrt(clamp(el / uVentana.z, 0., .998))));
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
#ifdef CON_SOMBRA
uniform highp sampler2DShadow uSombra; uniform highp sampler2D uSombraZ; uniform mat4 uSM[4]; uniform vec4 uSMi[4]; uniform vec2 uSR[4], uSE; uniform int uNS;      // uSMi: ancho de la zona en metros, sesgo, alto típico de lo que tapa, fondo de la zona en metros. uSR y uSE: dónde empieza cada zona en la textura y qué parte ocupa
vec2 enZona(vec2 u, int i) { return uSR[i] + u * uSE; }
float sombraEn(vec3 P, vec3 N, float azar) {
#ifdef SIN_SOMBRA
  return step(0., dot(N, uSol));      /* para medir cuánto cuesta */
#else
  float ndl = max(dot(N, uSol), 0.); if (ndl <= 0.) return 0.;
  for (int i = 0; i < uNS; i++) {
    float tx = uSMi[i].x, tam = 1. / (float(textureSize(uSombraZ, 0).y) * uSE.y); vec3 q = (uSM[i] * vec4(P + N * tx * tam * (1.2 + 1.6 * (1. - ndl)), 1.)).xyz * .5 + .5; float or = i < uNS - 1 ? .010 + .05 * azar : .010; if (any(lessThan(q.xy, vec2(or))) || any(greaterThan(q.xy, vec2(1. - or)))) continue;      // la orilla de la zona se deshace en puntos: no se ve el cambio de una a otra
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
