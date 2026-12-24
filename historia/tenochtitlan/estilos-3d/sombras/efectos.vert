// efectos.vert — lo que se mueve en vivo: 0 fuego, 1 humo de copal, 2 polvo dorado, 3 neblina baja, 4 chispas. Un cuadro por pieza, todo en una llamada.
in vec2 q; in vec4 a; in vec4 b;                       // a: lugar y tipo;  b: ancho, alto, semilla, escala
uniform mat4 uVP; uniform vec3 uOjo, uSol; uniform float uT, uAv, uFuego, uPx;
out vec2 vQ; flat out vec4 vB; out float vA, vDist; flat out int vTipo; flat out float vF; flat out vec3 vC;
float r1(float n) { return fract(sin(n * 78.233) * 43758.5453); }
void main() {
  int t = int(a.w + .5); vTipo = t; vB = b; vQ = q; vA = 1.; vF = 0.; float s = b.z; vec3 p = a.xyz, arr = vec3(0., 0., 1.);
  vec3 h = uOjo - p; vec3 der = normalize(vec3(-h.y, h.x, 0.));
  if (t == 0) p += der * q.x * b.x * .5 + arr * (q.y * .5 + .5) * b.y * (.80 + .35 * uFuego);
  else if (t == 1) {        // cada bocanada nace, sube, se abre y se va con el viento del poniente; cada vuelta toma otro camino
    float per = 9. + 4. * r1(s), f0 = uT / per + s, n = floor(f0), f = f0 - n; vF = f; float g = r1(s * 3.1 + n * .37), k = r1(s * 5.7 + n * .71); float sube = 11. * b.w * pow(f, .82);
    p += vec3(1.9 * f * f * 4.2 + (g - .5) * 1.8 * f, (k - .5) * 2.4 * f + sin(uT * .31 + s * 9.) * .7 * f, sube); vec3 v = normalize(uOjo - p); der = normalize(cross(vec3(0., 0., 1.), v)); vec3 ar = cross(v, der); float R = b.w * (.34 + 2.9 * pow(f, .8)) * (.8 + .5 * g), gi = (g - .5) * 5. + f * (k - .5) * 2.; vec2 c = mat2(cos(gi), sin(gi), -sin(gi), cos(gi)) * q; p += (der * c.x + ar * c.y) * R;
    vA = smoothstep(0., .10, f) * pow(1. - f, 1.5) * (.75 + .5 * k); }
  else if (t == 2) {
    float L = 26.; vec3 d = a.xyz * L + vec3(.34, .07, .02) * uT * (1. + s) + vec3(sin(uT * .5 + s * 40.), cos(uT * .4 + s * 70.), sin(uT * .3 + s * 20.)) * .22; p = mod(d - uOjo + L * .5, L) + uOjo - L * .5; vec3 v = uOjo - p; float ds = length(v); v /= ds; der = normalize(cross(vec3(0., 0., 1.), v)); float R = max(b.x, ds * uPx * .9); p += (der * q.x + cross(v, der) * q.y) * R;
    vA = smoothstep(L * .5, L * .28, ds) * smoothstep(.5, 1.6, ds) * (.35 + .65 * pow(.5 + .5 * sin(uT * (.7 + s) + s * 60.), 3.)) * min(1., b.x / (ds * uPx * .9)) * smoothstep(34., 12., uOjo.z) * smoothstep(.40, .14, -v.z); }      // contra el cielo limpio parecería un píxel muerto
  else if (t == 3) { der = normalize(vec3(-h.y, h.x, 0.)); p += der * q.x * b.x * .5 + arr * (q.y * .5 + .5) * b.y; p.x += sin(uT * .02 + s * 6.) * 9.; vA = smoothstep(24., 90., length(h)) * smoothstep(5., 14., uOjo.z); }
  else { float per = 1.6 + 1.5 * r1(s), f0 = uT / per + s * 5., n = floor(f0), f = f0 - n; vF = f; float g = r1(s + n * .13), k = r1(s * 2.3 + n * .57); p += vec3((g - .3) * 1.5 * f + .7 * f * f, (k - .5) * 1.5 * f, .3 + 3.4 * b.w * f + .2 * sin(uT * 6. + s * 50.) * f); vec3 v = normalize(uOjo - p); der = normalize(cross(vec3(0., 0., 1.), v)); float ds = length(uOjo - p); p += (der * q.x + cross(v, der) * q.y) * max(.016, ds * uPx * .7); vA = (1. - f) * step(.35, r1(s * 9. + n)) * min(1., .016 / (ds * uPx * .7)) * uFuego; }
  vC = a.xyz; vDist = length(uOjo - p); gl_Position = uVP * vec4(p, 1.);
}
