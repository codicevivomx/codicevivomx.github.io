// copia.frag — la escena quieta pasa al cuadro que se mueve
in vec2 vQ; out vec4 sale; uniform sampler2D uDe;
#ifdef UNIDO
// a: cuánto del píxel NO es agua. En la orilla el color trae mezclado lo que hay abajo del agua; se quita con el vecino que más agua tiene
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy), z = textureSize(uDe, 0) - 1; vec4 c = texelFetch(uDe, p, 0); if (c.a > .998) { sale = c; return; } if (c.a < .002) { sale = vec4(0.); return; }
  vec4 b = c; for (int i = 0; i < 4; i++) { vec4 v = texelFetch(uDe, clamp(p + ivec2(i == 0 ? 1 : i == 1 ? -1 : 0, i == 2 ? 1 : i == 3 ? -1 : 0), ivec2(0), z), 0); if (v.a < b.a) b = v; }
  vec3 w = b.a < .5 ? b.rgb / max(1. - b.a, .5) * step(b.a, .002) + b.rgb * (1. - step(b.a, .002)) : vec3(0.); sale = vec4(max(c.rgb - (1. - c.a) * w, 0.), c.a);
}
#else
void main() { sale = texture(uDe, vQ); }
#endif
