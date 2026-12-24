// efectos.frag — de día la llama es casi transparente y brilla menos que la cal al sol; el humo de copal se ve azul contra lo oscuro y blanco contra el sol
in vec2 vQ; flat in vec4 vB; in float vA; flat in float vF; flat in int vTipo; in vec3 vP; out vec4 sale;
float n2(vec2 p) { return clamp((textureLod(uRuido, p, 2.5).r - .5) * 1.7 + .5 + (textureLod(uRuido, p * 2.1 + .3, 2.8).r - .5) * .6, 0., 1.); }
float n1(vec2 p, float l) { return textureLod(uRuido, p, l).r; }
#ifdef CON_FONDO
uniform sampler2D uDebajoZ;
#endif
void main() {
#ifdef CON_FONDO
  if (gl_FragCoord.z > texture(uDebajoZ, gl_FragCoord.xy / uTam).r) discard;
#endif
  float s = vB.z; vec2 q = vQ;
  if (vTipo == 0) {      /* lenguas que nacen anchas en el brasero, se estiran, se rompen y se apagan arriba */
    float y = q.y * .5 + .5, t = uT * .80 + s * 7.; float g = (n1(vec2(q.x * .07 + s * 3., y * .10 - t * .26), 2.5) - .5) * 2.4, f = (n1(vec2(q.x * .17 + s, y * .17 - t * .46), 1.5) - .5) * 1.5, h = n1(vec2(q.x * .30 + s * 5., y * .20 - t * .62), .8);
    float x = q.x + (g * .62 + f * .30) * y * 1.1, perfil = .60 * sqrt(clamp(y * 14., 0., 1.)) * pow(max(1. - y, 0.), .85) * (1. + .45 * f), d = 1. - abs(x) / max(perfil, .001); d -= smoothstep(.25, 1., y) * (.25 + 1.5 * (1. - h)) * .80;
    float k = smoothstep(0., .55, d); if (k < .004) discard; vec3 c = mix(vec3(1.9, .34, .022), vec3(2.5, 1.15, .16), smoothstep(.20, .80, k * (1.15 - .55 * y))); c = mix(c, vec3(2.9, 2.25, 1.05), smoothstep(.80, 1., k) * (1. - smoothstep(.15, .55, y)) * .8); float al = smoothstep(0., .40, k) * (.90 - .35 * y); sale = vec4(guardaC(c, 1.).rgb * al, al);
  } else {
    float r = length(q); if (r > 1.) discard; float n = n2(q * .24 + s * 3. + vF * .22), m = n2(q * .60 + s * 5. - vF * .3), bo = smoothstep(.40, 1., r); bo *= bo;
    float d = smoothstep(1., .1, r + (n - .5) * 1.1 + (m - .5) * .8 + bo), al = d * d * vA * .30, mu = max(dot(normalize(vP - uOjo), uSol), 0.); vec3 c = cieloLimpio(vec3(0., 0., 1.)) * 1.5 + SOL * (.24 + .35 * pow(mu, 4.)) * (.75 + .5 * n); sale = vec4(guardaC(c, 1.).rgb * al, al);
  }
}
