// final.frag — de luz a pantalla: resplandor leve, exposición, curva de película que guarda la textura del blanco, y grano contra las bandas.
in vec2 vQ; out vec4 sale; uniform sampler2D uImagen, uB1, uB2, uB3; uniform float uExp, uBrillo; uniform vec3 uTono;
vec3 lee8(vec3 c) { return c * c * 8.; }
#ifdef NITIDO
// agranda con filtro bicúbico en cinco lecturas: conserva el filo que la mezcla simple deja borroso
vec3 toma(vec2 v) { vec2 T = vec2(textureSize(uImagen, 0)), p = v * T - .5, f = fract(p), c = p - f + .5; const float C = .62; vec2 a = f * (-C + f * (2. * C - C * f)), b = 1. + f * f * (C - 3. + f * (2. - C)), d = f * (C + f * (3. - 2. * C + f * (C - 2.))), e = f * f * (-C + C * f), m = b + d, x = (c + d / m) / T, y = (c - 1.) / T, z = (c + 2.) / T;
  vec4 s = vec4(texture(uImagen, x).rgb, 1.) * m.x * m.y + vec4(texture(uImagen, vec2(x.x, y.y)).rgb, 1.) * m.x * a.y + vec4(texture(uImagen, vec2(y.x, x.y)).rgb, 1.) * a.x * m.y + vec4(texture(uImagen, vec2(z.x, x.y)).rgb, 1.) * e.x * m.y + vec4(texture(uImagen, vec2(x.x, z.y)).rgb, 1.) * m.x * e.y; return clamp(s.rgb / s.a, 0., 1.); }
#else
vec3 toma(vec2 v) { return texture(uImagen, v).rgb; }
#endif
float curva(float x) { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
void main() {
  vec3 c = lee8(toma(vQ)), b = (lee8(texture(uB1, vQ).rgb) * .5 + lee8(texture(uB2, vQ).rgb) * .3 + lee8(texture(uB3, vQ).rgb) * .2); c = (c + b * uBrillo) * uExp * uTono;
  float l = dot(c, vec3(.2126, .7152, .0722)); vec3 a = vec3(curva(c.r), curva(c.g), curva(c.b)); float k = curva(l); vec3 e = c * (k / max(l, 1e-4)); float m = max(e.r, max(e.g, e.b)); if (m > 1.) e = mix(vec3(k), e, (1. - k) / max(m - k, 1e-4)); c = mix(a, e, .62);
  float g = dot(c, vec3(.2126, .7152, .0722)); c = max(g + (c - g) * 1.13, 0.); vec3 s = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c));
  float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5; sale = vec4(s + n / 255., 1.);
}
