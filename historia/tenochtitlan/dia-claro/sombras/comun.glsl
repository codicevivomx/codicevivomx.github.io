// comun.glsl — luz del día: sol, cielo, aire y sombras. Unidades: radiancia lineal; SOL = irradiancia del sol ÷ π.
uniform vec3 uOjo, uSol; uniform mat4 uVPi; uniform vec2 uTam; uniform float uPx, uT, uZA;     // uPx: tamaño angular de un píxel
uniform sampler2D uBase, uNubes, uRuido; uniform vec4 uVentana; uniform vec4 uBruma;           // ventana de nubes: azimut inicial y ancho (rad), altura máxima, —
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
vec4 nubesEn(vec3 d) { float u = (uVentana.x - azu(d)) / uVentana.y; if (u < 0. || u > 1.) u = abs(fract(u * .5) * 2. - 1.); return texture(uNubes, vec2(u, sqrt(clamp(asin(clamp(d.z, 0., 1.)) / uVentana.z, 0., .998)))); }   // premultiplicado, con la misma cuenta de raíz
vec3 cielo(vec3 d) { vec3 c = cieloLimpio(d); vec4 n = nubesEn(d); return c * (1. - n.a) + leeC(n.rgb); }
// ---- aire: dispersión limpia más una bruma baja de valle. z desde el agua
vec3 aireT(float d, float z0, float z1) {
  float dz = z1 - z0, m = (z0 + z1) * .5, hb = uBruma.y, e = abs(dz) < hb * .02 ? exp(-m / hb) : (exp(-max(z0, 0.) / hb) - exp(-max(z1, 0.) / hb)) * hb / dz, r = abs(dz) < 80. ? exp(-m / 8000.) : (exp(-z0 / 8000.) - exp(-z1 / 8000.)) * 8000. / dz;
  return exp(-d * (RAY * r + uBruma.x * e * vec3(.92, 1., 1.10)));
}
vec3 aire(vec3 c, vec3 P) { vec3 v = P - uOjo; float d = length(v); vec3 t = aireT(d, uOjo.z - uZA, P.z - uZA); vec3 h = cieloLimpio(normalize(vec3(v.xy / d, .025 + max(v.z / d, 0.)))) * vec3(uBruma.z); return c * t + h * (1. - t); }
// ---- sombra del sol: un mapa por zona, uno al lado del otro en la misma textura; gana la primera zona que contenga el punto
#ifdef CON_SOMBRA
uniform highp sampler2DShadow uSombra; uniform highp sampler2D uSombraZ; uniform mat4 uSM[3]; uniform vec4 uSMi[3]; uniform int uNS;      // uSMi: ancho de la zona en metros, sesgo, alto típico de lo que tapa, fondo de la zona en metros
vec2 enZona(vec2 u, int i) { return vec2((u.x + float(i)) / float(uNS), u.y); }
float sombraEn(vec3 P, vec3 N, float azar) {
  float ndl = max(dot(N, uSol), 0.); if (ndl <= 0.) return 0.;
  for (int i = 0; i < uNS; i++) {
    float tx = uSMi[i].x, tam = 1. / float(textureSize(uSombraZ, 0).y); vec3 q = (uSM[i] * vec4(P + N * tx * tam * (1.2 + 1.6 * (1. - ndl)), 1.)).xyz * .5 + .5; if (any(lessThan(q.xy, vec2(.009))) || any(greaterThan(q.xy, vec2(.991)))) continue;
    float a = azar * 2. * PI, rs = clamp(uSMi[i].z * .0094 / tx, tam * 1.5, tam * 14.), zb = 0., nb = 0.; q.z -= uSMi[i].y;
    // qué tan lejos está lo que tapa: así la orilla de la sombra se abre con la distancia, como con el sol de verdad (0.53°)
    for (int k = 0; k < SOMBRA_B; k++) { float r = sqrt((float(k) + .5) / float(SOMBRA_B)), t = a + float(k) * 2.39996; float z = textureLod(uSombraZ, enZona(q.xy + vec2(cos(t), sin(t)) * r * rs, i), 0.).r; if (z < q.z) { zb += z; nb += 1.; } }
    if (nb < .5) return 1.; zb /= nb; float pen = clamp((q.z - zb) * uSMi[i].w * .0047 / tx, tam * .75, tam * 14.), s = 0.;
    for (int k = 0; k < SOMBRA_N; k++) { float r = sqrt((float(k) + .5) / float(SOMBRA_N)), t = a + float(k) * 2.39996; s += texture(uSombra, vec3(enZona(q.xy + vec2(cos(t), sin(t)) * r * pen, i), q.z)); }
    return s / float(SOMBRA_N);
  }
  return 1.;
}
#endif
