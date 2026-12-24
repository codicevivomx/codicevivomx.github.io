// efectos.vert — el fuego y el humo de los braseros: un cuadro por pieza, todo en una llamada. a: lugar y tipo (0 fuego, 1 humo); b: ancho, alto, semilla, escala
in vec2 q; in vec4 a, b; uniform mat4 uVP; uniform vec3 uOjo; uniform float uT;
out vec2 vQ; flat out vec4 vB; out float vA; flat out float vF; flat out int vTipo; out vec3 vP;
float r1(float n) { return fract(sin(n * 78.233) * 43758.5453); }
void main() {
  vTipo = int(a.w + .5); vB = b; vQ = q; vA = 1.; vF = 0.; float s = b.z; vec3 p = a.xyz, h = uOjo - p, de = normalize(vec3(-h.y, h.x, 0.));
  if (vTipo == 0) p += de * q.x * b.x * .5 + vec3(0., 0., (q.y * .5 + .5) * b.y);
  else {      /* cada bocanada nace, sube, se abre y se va con el viento del poniente; cada vuelta toma otro camino */
    float per = 7. + 3. * r1(s), f0 = uT / per + s, n = floor(f0), f = f0 - n; vF = f; float g = r1(s * 3.1 + n * .37), k = r1(s * 5.7 + n * .71);
    p += vec3(4.6 * f * f + (g - .5) * .7 * f, (k - .5) * .9 * f + sin(uT * .31 + s * 9.) * .25 * f - 1.1 * f * f, 5.2 * b.w * pow(f, .80));
    vec3 v = normalize(uOjo - p); de = normalize(cross(vec3(0., 0., 1.), v)); vec3 ar = cross(v, de); float R = b.w * (.16 + 1.25 * pow(f, .85)) * (.8 + .5 * g), gi = (g - .5) * 5. + f * (k - .5) * 2.; vec2 c = mat2(cos(gi), sin(gi), -sin(gi), cos(gi)) * q; p += (de * c.x + ar * c.y) * R;
    vA = smoothstep(0., .08, f) * pow(1. - f, 1.4) * (.75 + .5 * k); }
  vP = p; gl_Position = uVP * vec4(p, 1.);
}
