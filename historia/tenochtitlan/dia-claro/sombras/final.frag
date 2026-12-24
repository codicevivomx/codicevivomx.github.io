// final.frag — de luz a pantalla: resplandor leve, exposición, curva de película que guarda la textura del blanco, y grano contra las bandas.
in vec2 vQ; out vec4 sale; uniform sampler2D uImagen, uB1, uB2, uB3; uniform float uExp, uBrillo; uniform vec3 uTono;
vec3 lee8(vec3 c) { return c * c * 8.; }
float curva(float x) { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
void main() {
  vec3 c = lee8(texture(uImagen, vQ).rgb), b = (lee8(texture(uB1, vQ).rgb) * .5 + lee8(texture(uB2, vQ).rgb) * .3 + lee8(texture(uB3, vQ).rgb) * .2); c = (c + b * uBrillo) * uExp * uTono;
  float l = dot(c, vec3(.2126, .7152, .0722)); vec3 a = vec3(curva(c.r), curva(c.g), curva(c.b)); float k = curva(l); vec3 e = c * (k / max(l, 1e-4)); float m = max(e.r, max(e.g, e.b)); if (m > 1.) e = mix(vec3(k), e, (1. - k) / max(m - k, 1e-4)); c = mix(a, e, .62);
  float g = dot(c, vec3(.2126, .7152, .0722)); c = max(g + (c - g) * 1.13, 0.); vec3 s = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c));
  float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5; sale = vec4(s + n / 255., 1.);
}
