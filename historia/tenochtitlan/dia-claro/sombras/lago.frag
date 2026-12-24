// lago.frag — junta el módulo de agua (../agua/agua.glsl) con esta escena: qué se refleja, qué hay debajo y dónde está en calma.
out vec4 sale; uniform sampler2D uEspejo, uEspejoZ, uDebajo, uDebajoZ; uniform vec3 uFrente; uniform mat4 uVPE, uVP; uniform vec4 uAbrigo[8]; uniform vec4 uOrilla; uniform vec3 uCieloE; uniform vec2 uLejos;
float zLin(float z) { return 2. * uLejos.x * uLejos.y / (uLejos.y + uLejos.x - (z * 2. - 1.) * (uLejos.y - uLejos.x)); }
vec3 aguaRefleja(vec3 P, vec3 R) {
  // el espejo es la escena volteada en el agua. Primero se ve qué hay justo atrás de este punto y a qué distancia; luego se tuerce el rayo con la ola a esa distancia
  vec4 q = uVPE * vec4(P, 1.); vec2 u = q.xy / q.w * .5 + .5; vec3 E = vec3(R.xy, -R.z); float zp = dot(P - uOjo, uFrente), ef = max(dot(E, uFrente), .05), t = 60000., z, cer = 0.; vec3 s = cielo(R);
  for (int i = 0; i < 3; i++) { z = textureLod(uEspejoZ, clamp(u, .001, .999), 0.).r; t = z > .9999999 ? 60000. : clamp((zLin(z) - zp) / ef, .02, 60000.); cer = i == 0 ? 1. / t : mix(cer, 1. / t, .5); t = 1. / cer;      /* a medias, para que no brinque entre un árbol y el cielo */ q = uVPE * vec4(P + E * t, 1.); if (q.w <= 0.) return s; u = q.xy / q.w * .5 + .5; }
  vec2 b = smoothstep(vec2(0.), vec2(.02), u) * smoothstep(vec2(1.), vec2(.98), u); float ale = t / (zp + t); ale = max(ale, smoothstep(.08, .25, ale));      // lo lejano se suaviza parejo; lo cercano, como la canoa, queda nítido
  vec2 px = 1.32 / vec2(textureSize(uEspejo, 0)); vec4 m = textureGrad(uEspejo, clamp(u, .001, .999), vec2(px.x, 0.), vec2(0., max(px.y, aguaPaso * ale / (1.12 * uPx * uTam.y)))); return mix(s, leeC(m.rgb / max(m.a, .02)), m.a * b.x * b.y);
}
#ifdef MAR
vec4 mA; float mCer, mZ;      // el punto en el espejo, el inverso de la distancia a lo que hay justo atrás de él (igual para todas las muestras) y qué tan lejos está el agua
float mira1(vec4 q, float ef) { float z = textureLod(uEspejoZ, clamp(q.xy / q.w * .5 + .5, .001, .999), 0.).r; return z > .9999999 ? 1. / 60000. : 1. / clamp((zLin(z) - mZ) / ef, .02, 60000.); }
vec3 aguaCielo(vec3 R) { return cielo(R); }
int aguaCuantas(vec3 P, vec3 R, float abre) {
  mA = uVPE * vec4(P, 1.); mZ = dot(P - uOjo, uFrente); mCer = mira1(mA, 1.); vec2 T = vec2(textureSize(uEspejo, 0)); vec4 q = uVPE * vec4(R.xy, -R.z, 0.); vec2 u = q.xy / max(q.w, 1e-3) * .5 + .5, a = mA.xy / mA.w * .5 + .5;      // de aquí mismo (algo pegado al agua) hasta el infinito
  float alto = abre / (1.12 * uPx * uTam.y) * T.y, l = clamp(log2(max(alto * .5, 1.)) + 1., 2., 7.), hay = max(textureLod(uEspejo, clamp(u, .001, .999), l).a, max(textureLod(uEspejo, clamp(a, .001, .999), l).a, textureLod(uEspejo, clamp((a + u) * .5, .001, .999), l).a)); if (hay < .002) return 0;
  return clamp(int(alto / 5.) + 3, 3, AGUA_MUESTRAS);
}
vec4 aguaEspejo(vec3 R) {
  vec3 E = vec3(R.xy, -R.z); vec4 B = uVPE * vec4(E, 0.), q; float ef = max(dot(E, uFrente), .05), cer = clamp(mCer * ef, 1. / 60000., 50.), t = 1. / cer; if (mCer <= 1. / 59999.) t = 60000.;
  for (int i = 0; i < 2; i++) { q = mA + B * t; if (q.w <= 0.) return vec4(0.); cer = mix(1. / t, mira1(q, ef), .5); t = 1. / cer; }      // cada muestra busca desde el mismo punto: si arranca de la anterior, el agua lejana sale a cuadros
  q = mA + B * t; if (q.w <= 0.) return vec4(0.); vec2 u = q.xy / q.w * .5 + .5, b = smoothstep(vec2(0.), vec2(.02), u) * smoothstep(vec2(1.), vec2(.98), u); float ale = t / (mZ + t); ale = max(ale, smoothstep(.08, .25, ale));
  vec2 px = 1.32 / vec2(textureSize(uEspejo, 0)); vec4 m = textureGrad(uEspejo, clamp(u, .001, .999), vec2(px.x, 0.), vec2(0., max(px.y, aguaPaso * ale / (1.12 * uPx * uTam.y)))); return vec4(leeC(m.rgb / max(m.a, .02)) * m.a, m.a) * b.x * b.y;
}
#endif
vec3 aguaDebajo(vec3 P, vec3 T, out float d) {
  vec2 u = gl_FragCoord.xy / uTam; float z0 = texture(uDebajoZ, u).r; vec3 lodo = uAguaFondo * (SOL * uSol.z * .85 + uCieloE); if (z0 > .9999999) { d = uAguaProf.y / max(-T.z, .2); return lodo; }      // donde no hay nada dibujado debajo está el lecho de lodo
  vec4 q = uVPi * vec4(vec3(u, z0) * 2. - 1., 1.); vec3 Q = q.xyz / q.w; float h = clamp(uZA - Q.z, .02, uAguaProf.y); d = h / max(-T.z, .2);
  vec4 r = uVP * vec4(P + T * d, 1.); vec2 w = r.xy / r.w * .5 + .5; w = clamp(w, .002, .998); vec4 q2 = uVPi * vec4(vec3(w, texture(uDebajoZ, w).r) * 2. - 1., 1.); vec3 Q2 = q2.xyz / q2.w; if (Q2.z > uZA + .02 || distance(Q2, uOjo) < distance(P, uOjo) - .1) w = u; else d = max(clamp(uZA - Q2.z, .02, uAguaProf.y) / max(-T.z, .2), .02);
  return texture(uDebajoZ, w).r > .9999999 ? lodo : leeC(texture(uDebajo, w).rgb);
}
#ifdef MASCARA
uniform sampler2D uMascara;
#endif
void main() {
#ifdef MASCARA
  if (texture(uMascara, gl_FragCoord.xy / uTam).a > .998) discard;
#endif
  vec4 p = uVPi * vec4(gl_FragCoord.xy / uTam * 2. - 1., 1., 1.); vec3 V = normalize(p.xyz / p.w - uOjo); float s = (uZA - uOjo.z) / min(V.z, -1e-5); vec3 P = uOjo + V * s; P.z = uZA; float d = s;
  // el viento no pega parejo: rachas anchas, calma junto a los tules y al abrigo de la isla
  float r1 = texture(uRuido, P.xy / 210. + vec2(uT * .0011, 0.)).r, r2 = texture(uRuido, P.yx / 47. - vec2(uT * .0035, .3)).r, racha = smoothstep(.34, .66, r1 * .62 + r2 * .38); float abr = 0.; for (int i = 0; i < 8; i++) { vec4 a = uAbrigo[i]; if (a.z > 0.) abr = max(abr, a.w * exp(-dot(P.xy - a.xy, P.xy - a.xy) / (a.z * a.z))); }
  float isla = 1. - smoothstep(uOrilla.x, uOrilla.y, dot(P.xy - uOjo0.xy, uOrilla.zw)); float v = mix(.16, 1., racha) * (1. - abr) * mix(.085, 1., isla); vec3 viento = vec3(v * .9 + .02, v, v * v);
  float so = sombraEn(P, vec3(0., 0., 1.), azarPx(gl_FragCoord.xy)); vec3 c = aguaColor(P, V, viento, SOL, uCieloE, so, .5);      // sin sorteo: cada muestra ya cubre su tramo (aguaPaso) y el sorteo se veía como cuadrícula en el agua lejana
  sale = guardaC(aire(c, P), 1.);
}
