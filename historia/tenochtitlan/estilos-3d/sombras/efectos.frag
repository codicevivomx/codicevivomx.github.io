// efectos.frag — mismo fuego, humo, polvo y neblina; cada estilo los pinta a su manera (ESTILO_A, ESTILO_B, ESTILO_C). Color ya multiplicado por su transparencia.
in vec2 vQ; flat in vec4 vB; in float vA, vDist; flat in int vTipo; flat in float vF; flat in vec3 vC; out vec4 sale;
uniform float uT, uFuego, uPx; uniform sampler2D uRuido;
#ifdef ESTILO_A
uniform sampler2D uCerda;
#endif
float n2(vec2 p) { vec4 t = texture(uRuido, p); return t.r * .65 + t.g * .35; }
void main() {
  float s = vB.z; vec2 q = vQ;
  if (vTipo == 0) {
    float y = q.y * .5 + .5, t = uT * .62 + s * 7.; float a = n2(vec2(q.x * .20 + s, y * .26 - t * .55)), b = n2(vec2(q.x * .11 + s * 3., y * .13 - t * .31)); float x = q.x + (b - .5) * 2.0 * y + (a - .5) * .9 * y; float w = .62 * pow(max(1. - y * (1.18 - .5 * b), 0.), .75) * (.45 + .55 * smoothstep(0., .16, y)) * (.70 + .9 * a); float d = 1. - abs(x) / max(w, 1e-3); d *= smoothstep(0., .05, y); float hu = smoothstep(.30, .72, a + y * .55) * y;
#ifdef ESTILO_A
    float c = texture(uCerda, vec2(q.x * .35 + floor(uT * 8.) * .13, y * .16 - t * .2 + s)).r; d += (c - .5) * .75; if (d < .06) discard; float k = clamp(d * 1.2 + (c - .5) * .5 - hu * .4, 0., 1.); vec3 col = k > .62 ? vec3(1., .90, .56) : k > .34 ? vec3(1., .64, .18) : vec3(.90, .27, .07); float al = .94 * smoothstep(.06, .16, d) * (.55 + .45 * uFuego); sale = vec4(col * al, al * .85);
#elif defined(ESTILO_B)
    d -= hu * .25; float e = max(fwidth(d), .01); float k0 = smoothstep(.05 - e, .05 + e, d), k1 = smoothstep(.34 - e, .34 + e, d), k2 = smoothstep(.66 - e, .66 + e, d); vec3 col = mix(mix(vec3(1., .36, .10), vec3(1., .70, .16), k1), vec3(1., .96, .66), k2); float ha = exp(-dot(vec2(q.x, y * 1.5 - .55), vec2(q.x, y * 1.5 - .55)) * 5.) * .20 * uFuego * smoothstep(1., .75, abs(q.x)) * smoothstep(1., .8, y); sale = vec4(col * k0 + vec3(1., .5, .2) * ha * (1. - k0), k0);
#else
    float k = smoothstep(0., .75, d) * (1. - hu * .8); vec3 col = vec3(1., .30, .055) * pow(k, .85) * 1.0 + vec3(1., .62, .20) * pow(k, 2.0) * .85 + vec3(.9, .85, .6) * pow(k, 5.) * .5; col *= .55 + .6 * uFuego; float ha = exp(-dot(vec2(q.x, y * 1.5 - .5), vec2(q.x, y * 1.5 - .5)) * 4.5) * .10 * uFuego * smoothstep(1., .7, abs(q.x)) * smoothstep(1., .75, y) * smoothstep(0., .1, y); sale = vec4(col + vec3(1., .42, .14) * ha, k * .55);
#endif
  } else if (vTipo == 1) {
    float r = length(q); if (r > 1.) discard; float n = n2(q * .17 + s * 3. + vF * .22), m = n2(q * .42 + s * 5. - vF * .3); float luz = clamp(.55 + dot(q, vec2(-.30, .42)) + (n - .5) * 1.3, 0., 1.);
#ifdef ESTILO_A
    float c = texture(uCerda, q * .30 + s + floor(uT * 3. + s * 9.) * .0).r; float d = smoothstep(1., .35, r + (n - .5) * 1.5 + (c - .5) * .7); float al = d * vA * .42; vec3 col = mix(vec3(.42, .46, .66), vec3(1., .84, .66), step(.48, luz + (c - .5) * .4)); sale = vec4(col * al, al);
#elif defined(ESTILO_B)
    float d = r + (n - .5) * .75, e = .05 + fwidth(d); float al = smoothstep(.72 + e, .72 - e, d) * vA * .50; vec3 col = mix(vec3(.60, .52, .74), vec3(1., .86, .74), smoothstep(.44, .56, luz)); sale = vec4(col * al, al);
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
