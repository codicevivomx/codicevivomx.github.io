in vec4 vD4;
void main() {
  vec3 d = normalize(vD4.xyz / vD4.w - uOjo); vec3 c = cieloC(vec3(d.xy, max(d.z, .002))); float t; vec4 s = sierraDe(d, t);
  if (t > 0.) { vec3 h = cieloC(normalize(vec3(d.xy, .03))); float niev = smoothstep(.76, .86, s.b); vec3 a = mix(vec3(.12, .15, .11), vec3(.20, .17, .14), smoothstep(.25, .8, s.b)); a = mix(a, vec3(.85), niev); vec3 r = a * (SOL * s.r * .95 + vec3(.26, .34, .52)); float f = 1. - exp(-s.g * 80. * .020); r = mix(r, h * vec3(.80, .84, 1.0), f); c = mix(c, r, t); }
  sale = vec4(agx(c * uExp), 1.);
}
