// orillas.vert — una pincelada de cara a la cámara, tendida a lo largo de un canto; mide casi lo mismo en pantalla de lejos y de cerca.
in vec2 q; in vec4 pos, dir, nor, luz1, luz2; uniform mat4 uVP; uniform vec3 uP0, uP1, uOjo; uniform float uPx, uTrazo; out vec2 vQ; flat out vec4 vL1; flat out vec3 vL2, vN, vP; flat out int vMat; flat out vec2 vS;
float r1(float n) { return fract(sin(n * 91.17) * 43758.5453); }
void main() {
  vec3 P = uP0 + pos.xyz * uP1, V = P - uOjo; float d = length(V), s = pos.w, lej = smoothstep(60., 170., d), t = d * uPx * uTrazo * .20 * mix(1., .50, lej);      // de lejos, pincel más chico y menos golpes: el edificio está entero, no es ruina
  V /= d; vP = P; vL1 = luz1; vL2 = luz2.rgb; vMat = int(nor.z * 127. + .5); vec2 o = nor.xy; vec3 n = vec3(o, 1. - abs(o.x) - abs(o.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); vN = normalize(n);
  vec3 D = normalize(dir.xyz), S = cross(D, V); float ls = length(S); S /= max(ls, 1e-3); D = normalize(D + S * (r1(s + .3) - .5) * .13);
  float L = min(t * (.6 + .9 * r1(s)), dir.w * 5.), w = min(L * .26, t * .115) * (.45 + .9 * r1(s + .7)); float filo = 1. - smoothstep(.12, .42, abs(dot(vN, V))); float hay = step(r1(s + .9), (.10 + .62 * filo) * mix(1., .22, lej)) * smoothstep(.06, .3, ls);      // casi todas en la silueta; adentro, sueltas L *= hay; w *= hay * smoothstep(.8, 3., d);
  vQ = q; vS = vec2(s, L / max(w, 1e-4)); P += D * q.x * L * .5 + S * (q.y * w * .5 + (r1(s + .5) - .5) * w * .9) - V * (.10 + .004 * d); gl_Position = uVP * vec4(P, 1.);
}
