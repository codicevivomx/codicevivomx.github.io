// efectos.frag — mismo fuego, humo, polvo y neblina; cada estilo los pinta a su manera (ESTILO_A, ESTILO_B, ESTILO_C). Color ya multiplicado por su transparencia.
in vec2 vQ; flat in vec4 vB; in float vA, vDist; flat in int vTipo; flat in float vF; flat in vec3 vC; out vec4 sale;
uniform float uT, uFuego, uPx; uniform sampler2D uRuido;
#ifdef ESTILO_A
uniform sampler2D uCerda;
#endif
float n2(vec2 p) { vec4 t = texture(uRuido, p); return t.r * .65 + t.g * .35; }
float n2s(vec2 p) { vec4 t = textureLod(uRuido, p, 2.5); return clamp((t.r - .5) * 1.9 + .5 + (textureLod(uRuido, p * 2.1 + .3, 2.8).r - .5) * .5, 0., 1.); }      // sin grano, para pintura y animación
#ifdef ESTILO_C
#define RU n2
#else
#define RU n2s
#endif
void main() {
  float s = vB.z; vec2 q = vQ;
  if (vTipo == 0) {
    float y = q.y * .5 + .5, t = uT * .62 + s * 7.; float a = RU(vec2(q.x * .20 + s, y * .26 - t * .55)), b = RU(vec2(q.x * .11 + s * 3., y * .13 - t * .31)); float x = q.x + (b - .5) * 2.0 * y + (a - .5) * .9 * y; float w = .62 * pow(max(1. - y * (1.18 - .5 * b), 0.), .75) * (.45 + .55 * smoothstep(0., .16, y)) * (.70 + .9 * a); float d = 1. - abs(x) / max(w, 1e-3); d *= smoothstep(0., .05, y); float hu = smoothstep(.30, .72, a + y * .55) * y;
#ifdef ESTILO_A
    float c = texture(uCerda, vec2(y * .10 - t * .12 + s, q.x * .10 + floor(uT * 6. + s * 9.) * .17)).r; d += (c - .5) * .55; if (d < .05) discard; float k = clamp(d * 1.25 + (c - .5) * .35 - hu * .5, 0., 1.); vec3 col = mix(mix(vec3(.88, .24, .06), vec3(1., .60, .16), smoothstep(.22, .36, k)), vec3(1., .92, .62), smoothstep(.56, .70, k)); float al = .95 * smoothstep(.05, .14, d); sale = vec4(col * al, al * .9);
#elif defined(ESTILO_B)
    d -= hu * .25; float e = max(fwidth(d), .01); float k0 = smoothstep(.05 - e, .05 + e, d), k1 = smoothstep(.34 - e, .34 + e, d), k2 = smoothstep(.66 - e, .66 + e, d); vec3 col = mix(mix(vec3(1., .36, .10), vec3(1., .70, .16), k1), vec3(1., .96, .66), k2); float ha = exp(-dot(vec2(q.x, y * 1.5 - .55), vec2(q.x, y * 1.5 - .55)) * 5.) * .20 * uFuego * smoothstep(1., .75, abs(q.x)) * smoothstep(1., .8, y); sale = vec4(col * k0 + vec3(1., .5, .2) * ha * (1. - k0), k0);
#else
    float k = smoothstep(0., .75, d) * (1. - hu * .8); vec3 col = vec3(1., .30, .055) * pow(k, .85) * 1.0 + vec3(1., .62, .20) * pow(k, 2.0) * .85 + vec3(.9, .85, .6) * pow(k, 5.) * .5; col *= .55 + .6 * uFuego; float ha = exp(-dot(vec2(q.x, y * 1.5 - .5), vec2(q.x, y * 1.5 - .5)) * 4.5) * .10 * uFuego * smoothstep(1., .7, abs(q.x)) * smoothstep(1., .75, y) * smoothstep(0., .1, y); sale = vec4(col + vec3(1., .42, .14) * ha, k * .55);
#endif
  } else if (vTipo == 1) {
    float r = length(q); if (r > 1.) discard; float n = RU(q * .26 + s * 3. + vF * .22), m = RU(q * .60 + s * 5. - vF * .3), bor = smoothstep(.45, 1., r); bor *= bor;      // bor: la bocanada se deshace antes de llegar a la orilla del cuadro
    float luz = clamp(.55 + dot(q, vec2(-.30, .42)) + (n - .5) * 1.3, 0., 1.);
#ifdef ESTILO_A
    vec2 gi = vec2(cos(s * 40.), sin(s * 40.)); float c = texture(uCerda, vec2(dot(q, gi), dot(q, vec2(-gi.y, gi.x))) * .085 + s).r; float d = smoothstep(.95, .35, r + (n - .5) * 1.5 + (m - .5) * .6 + (c - .5) * .55 + bor); float al = d * vA * .40; vec3 col = mix(vec3(.50, .50, .68), vec3(1., .86, .70), smoothstep(.40, .60, luz + (c - .5) * .3)); sale = vec4(col * al, al);
#elif defined(ESTILO_B)
    float d = r + (n - .5) * 1.25 + (m - .5) * .55 + bor, e = .10 + fwidth(d); float al = smoothstep(.70 + e, .70 - e, d) * vA * .52; vec3 col = mix(vec3(.60, .52, .74), vec3(1., .86, .74), smoothstep(.40, .62, luz + (m - .5) * .4)); sale = vec4(col * al, al);
#else
    float d = smoothstep(1., .1, r + (n - .5) * 1.0 + (m - .5) * .8); float al = d * d * vA * .30; vec3 col = mix(vec3(.38, .42, .52), vec3(.96, .82, .68), luz); sale = vec4(col * al, al);
#endif
  } else if (vTipo == 2) { float al = smoothstep(1., .2, length(q)) * vA;
#ifdef ESTILO_B
    al *= .85;
#else
    al *= .55;
#endif
    sale = vec4(vec3(1., .80, .50) * al, al * .25);
  } else if (vTipo == 3) {
    float y = q.y * .5 + .5; float n = n2(vec2(q.x * vB.x / 420. + s + uT * .0016, y * .10 + s * 2.)), k = n2(vec2(q.x * vB.x / 150. - uT * .0022, y * .2 + s)); float al = smoothstep(.36, .74, n * .7 + k * .3 + .12) * smoothstep(1., .5, abs(q.x)) * smoothstep(0., .16, y) * smoothstep(1., .25, y) * vA;
#ifdef ESTILO_A
    al *= .55 * (.6 + .6 * texture(uCerda, vec2(q.x * vB.x / 90., y * .5)).r); vec3 col = vec3(.92, .78, .76);
#elif defined(ESTILO_B)
    al = smoothstep(.10, .34, al) * .46; vec3 col = vec3(1., .80, .70);
#else
    al *= .42; vec3 col = vec3(.86, .77, .73);
#endif
    sale = vec4(col * al, al);
  } else { float al = smoothstep(1., .3, length(q)) * vA; sale = vec4(vec3(1., .55, .16) * al, al * .4); }
}
