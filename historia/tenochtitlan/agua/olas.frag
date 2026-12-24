// olas.frag — suma las olas de una losa. Sale: pendiente en x y en y, y sus cuadrados (al promediarse dicen qué tan rizada está el agua que ya no se distingue).
in vec2 vQ; out vec4 sale; uniform vec4 uOla[24]; uniform float uL;
void main() {
  vec2 p = vQ * uL, s = vec2(0.);
  for (int i = 0; i < 24; i++) { vec4 o = uOla[i]; s += o.xy * (o.z / max(length(o.xy), 1e-4)) * cos(dot(o.xy, p) + o.w); }
#ifdef OLA8
  sale = vec4(s * 1.6 + .5, s * s * 9.);
#else
  sale = vec4(s, s * s);
#endif
}
