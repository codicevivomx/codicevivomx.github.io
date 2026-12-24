// comun.frag — lo que comparten los tres estilos: leer la luz horneada, el aire, el cielo y los dibujos de cada material.
#ifdef ORILLA
#elif defined(CIELO)
in vec4 vD4;
#else
in vec3 vP, vN, vD; in vec2 vM; flat in int vMat;
#ifdef ATLAS
in vec2 vUl; flat in vec4 vCarta; flat in vec2 vDens;
uniform sampler2D uL1, uL2, uL3;
#else
in vec4 vL1; in vec3 vL2;
#endif
#endif
out vec4 sale;
uniform vec3 uOjo, uSol, uPal[27];
uniform float uT, uAv, uFuego, uExp, uPx;     // segundos vivos, avance del recorrido 0 a 1, fuerza del fuego, exposición, tamaño angular de un píxel
uniform sampler2D uRuido, uGrietas, uLaja, uCielo, uSierra, uSierraA;
const float PI = 3.14159265;
float vAlt(vec3 v, float d) { return uOjo.z + v.z * d + 1.3; }
float h1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float h2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
#ifndef CIELO
#ifdef TALLA
in vec4 vPeso;
#endif
struct Luz { float sol, ao, fuego; vec3 cielo; };
// d = corrimiento en metros sobre la superficie (para tomar la luz en el centro de una pincelada); s = lo mismo en píxeles
float borra = 1.;      // más de 1: toma la luz más promediada (peldaños lejanos)
Luz luzEn(vec2 d, vec2 s) {
  vec4 a; vec3 b;
#ifdef ATLAS
  vec2 u = clamp(vUl + d * vDens, vCarta.xy, vCarta.zw); vec2 gx = dFdx(vUl), gy = dFdy(vUl);
  a.rgb = textureGrad(uL1, u, gx, gy).rgb; b = textureGrad(uL2, u, gx, gy).rgb; a.a = textureGrad(uL3, u, gx, gy).r;
  if (borra > 1.) { float k = min(1., (borra - 1.) / 3.5); a.rgb = mix(a.rgb, textureLod(uL1, u, 3.5).rgb, k); b = mix(b, textureLod(uL2, u, 3.5).rgb, k); }      // caras de un píxel: ahí la derivada no sirve
#else
  a = clamp(vL1 + dFdx(vL1) * s.x + dFdy(vL1) * s.y, 0., 1.); b = clamp(vL2 + dFdx(vL2) * s.x + dFdy(vL2) * s.y, 0., 1.);
#endif
  Luz l; l.sol = mix(a.r, a.g, uAv); l.ao = a.b; l.fuego = a.a * a.a * 40.; l.cielo = b * b * 1.6; { float k = clamp((borra - 1.) / 7., 0., 1.); l.sol = min(1., l.sol * (1. + .85 * k)); l.ao = min(1., l.ao * (1. + .25 * k)); l.cielo *= 1. + .30 * k; }      // el promedio arrastra lo oscuro de alrededor: se repone
  return l;
}
#endif
// ---- cielo y sierra (mapas en azimut y altura; la sierra es dato, cada estilo le da color)
vec2 azel(vec3 d) { return vec2(atan(d.y, d.x), asin(clamp(d.z, -1., 1.))); }        // 0 = oriente del templo, positivo al norte
float azU(float a) { return (80. - degrees(a)) / 200.; }                                  // el mapa del cielo va de 80° al norte a 120° al sur
vec3 cieloDe(vec3 d) { vec2 a = azel(d); return texture(uCielo, vec2(azU(a.x), 1. - clamp(a.y / 1.3963, 0.003, .997))).rgb; }
vec3 horizonteDe(vec3 d) { return textureLod(uCielo, vec2(azU(azel(d).x), .93), 5.).rgb; }      // color del aire a lo lejos, sin nubes sueltas
vec4 sierraDe(vec3 d, out float tapa) { vec2 a = azel(d); float az = 95.6 - degrees(a.x), el = degrees(a.y); vec2 u = vec2((az - 30.) / 170., (3.45 - el) / 3.8); tapa = texture(uSierraA, u).r * smoothstep(.005, .06, u.x) * smoothstep(.995, .94, u.x) * step(0., u.y); return texture(uSierra, clamp(u, .001, .999)); }
#ifndef CIELO
// ---- marco de la superficie y cuánto mide un píxel sobre ella
mat3 marco(vec3 N) {
  vec3 px = dFdx(vP), py = dFdy(vP); vec2 mx = dFdx(vM), my = dFdy(vM); vec3 a = cross(py, N), b = cross(N, px); vec3 T = a * mx.x + b * my.x, B = a * mx.y + b * my.y; float k = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20)); return mat3(T * k, B * k, N);
}
float R(float s, float o) { return texture(uRuido, vM / s + o).r; }
bool es(int m) { return vMat == m; }
bool esc(int m) { return m == 1; }
// ---- dibujos que existen en el edificio, iguales en los tres estilos: franjas azules de Tláloc y escamas de las serpientes
float franjaAzul(vec2 m, float d) { float x = abs(fract(m.x / 1.55) - .5) * 1.55; return smoothstep(.36 + d, .36 - d, x); }
vec3 escama(vec2 m) {           // x: borde, y: número al azar, z: qué tan adentro
  vec2 q = vec2(m.x / .21, m.y / .24); float f = floor(q.y), r = 9.; vec2 id = vec2(0.);
  for (int i = 0; i < 2; i++) { float g = f + float(i); vec2 c = vec2(q.x - .5 * mod(g, 2.), q.y - g); c.x -= floor(c.x + .5); float d = length(vec2(c.x * 1.15, (c.y + .05) * .92)); if (d < .72 && r > 1.) { r = d / .72; id = vec2(floor(q.x - .5 * mod(g, 2.) + .5), g); } }
  return vec3(smoothstep(.80, .93, r), h2(id + 7.), 1. - r);
}
#ifdef TALLA
uniform float uDis;                // relevo entre dos tamaños de detalle: uno entra punteado mientras el otro sale
void funde() { if (uDis == 0.) return; float h = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); if (uDis > 0. ? h >= uDis : h < 1. + uDis) discard; }
// pigmento de la talla: gana el de más peso; el borde queda limpio aunque pase a media cara. x: material, y: qué tan firme es
vec2 pigmento(float ruido) {
  float w[6]; w[0] = 1. - dot(vPeso, vec4(1.)) - vD.x; w[1] = vPeso.x; w[2] = vPeso.y; w[3] = vPeso.z; w[4] = vPeso.w; w[5] = vD.x; float a = -1., b = -1.; int k = 0;
  for (int i = 0; i < 6; i++) { if (w[i] > a) { b = a; a = w[i]; k = i; } else b = max(b, w[i]); }
  return vec2(k == 0 ? 4. : 17. + float(k), smoothstep(0., .16, a - b + (ruido - .5) * .10));
}
#endif
// copa de árbol recortada: q en −1..1 × 0..1; negativo = adentro
float copaD(vec2 q, float s) { float w = .62 * pow(clamp(q.y * 1.15, 0., 1.), .45) * sqrt(max(1. - pow(q.y, 3.2), 0.)); float n = texture(uRuido, vec2(q.x * .30 + s * 7., q.y * .55 + s * 3.)).r * .6 + texture(uRuido, vec2(q.x * .8 + s, q.y * 1.4)).g * .4; w += (n - .5) * .75; w = max(w, q.y < .22 ? .05 : 0.); return abs(q.x) - w; }
#endif
