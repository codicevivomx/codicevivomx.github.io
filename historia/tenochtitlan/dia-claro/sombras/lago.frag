// lago.frag — junta el módulo de agua (../agua/agua.glsl) con esta escena: qué se refleja, qué hay debajo y dónde está en calma.
out vec4 sale; uniform sampler2D uEspejo, uDebajo, uDebajoZ; uniform mat4 uVPE, uVP; uniform vec4 uAbrigo[8]; uniform vec4 uOrilla; uniform vec3 uCieloE; uniform vec2 uLejos;
vec3 aguaRefleja(vec3 P, vec3 R) {
  // el espejo guarda color y, en alfa, la distancia; con ella se busca dónde pega de verdad el rayo torcido por la ola
  vec3 s = cielo(R); float t = 900.; vec3 E = vec3(R.xy, -R.z); vec4 m = vec4(0.);
  for (int i = 0; i < 3; i++) { vec4 q = uVPE * vec4(P + E * t, 1.); vec2 u = q.xy / q.w * .5 + .5; if (q.w <= 0. || any(lessThan(u, vec2(.001))) || any(greaterThan(u, vec2(.999)))) return s; m = textureLod(uEspejo, u, i == 2 ? .6 : 0.); if (m.a < .002) { t = 60000.; } else t = max(50. * (1. / max(m.a, 1e-4) - 1.) - length(P - uOjo), .02); }
  float a = smoothstep(.0, .004, m.a); return mix(s, leeC(m.rgb), a);
}
float zLin(float z) { return 2. * uLejos.x * uLejos.y / (uLejos.y + uLejos.x - (z * 2. - 1.) * (uLejos.y - uLejos.x)); }
vec3 aguaDebajo(vec3 P, vec3 T, out float d) {
  vec2 u = gl_FragCoord.xy / uTam; vec4 q = uVPi * vec4(vec3(u, texture(uDebajoZ, u).r) * 2. - 1., 1.); vec3 Q = q.xyz / q.w; float h = clamp(uZA - Q.z, .02, uAguaProf.y); d = h / max(-T.z, .2);
  vec4 r = uVP * vec4(P + T * d, 1.); vec2 w = r.xy / r.w * .5 + .5; w = clamp(w, .002, .998); vec4 q2 = uVPi * vec4(vec3(w, texture(uDebajoZ, w).r) * 2. - 1., 1.); vec3 Q2 = q2.xyz / q2.w; if (Q2.z > uZA + .02 || distance(Q2, uOjo) < distance(P, uOjo) - .1) w = u; else d = max(clamp(uZA - Q2.z, .02, uAguaProf.y) / max(-T.z, .2), .02);
  return leeC(texture(uDebajo, w).rgb);
}
void main() {
  vec4 p = uVPi * vec4(gl_FragCoord.xy / uTam * 2. - 1., 1., 1.); vec3 V = normalize(p.xyz / p.w - uOjo); float s = (uZA - uOjo.z) / min(V.z, -1e-5); vec3 P = uOjo + V * s; P.z = uZA; float d = s;
  // el viento no pega parejo: rachas anchas, calma junto a los tules y al abrigo de la isla
  float r1 = texture(uRuido, P.xy / 210. + vec2(uT * .0011, 0.)).r, r2 = texture(uRuido, P.yx / 47. - vec2(uT * .0035, .3)).r, racha = smoothstep(.34, .66, r1 * .62 + r2 * .38); float abr = 0.; for (int i = 0; i < 8; i++) { vec4 a = uAbrigo[i]; if (a.z > 0.) abr = max(abr, a.w * exp(-dot(P.xy - a.xy, P.xy - a.xy) / (a.z * a.z))); }
  float isla = 1. - smoothstep(uOrilla.x, uOrilla.y, dot(P.xy - uOjo.xy, uOrilla.zw)); float v = mix(.10, 1., racha) * (1. - abr) * mix(.045, 1., isla); vec3 viento = vec3(v * .9 + .02, v, v * v);
  float so = sombraEn(P, vec3(0., 0., 1.), azarPx(gl_FragCoord.xy), false); vec3 c = aguaColor(P, V, viento, SOL, uCieloE, so, azarPx(gl_FragCoord.xy)); sale = guardaC(aire(c, P), 1.);
}
