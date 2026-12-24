// brillo.frag — reduce a la mitad con filtro suave (13 muestras no hacen falta: 4 dobles bastan). Primera vez: solo lo más claro.
in vec2 vQ; out vec4 sale; uniform sampler2D uDe; uniform float uPrimera;
void main() { vec2 p = 1. / vec2(textureSize(uDe, 0)); vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1) * 2. - 1.; vec3 x = texture(uDe, vQ + o * p).rgb; if (uPrimera > 0.) { x = x * x * 8.; float l = max(x.r, max(x.g, x.b)); x *= smoothstep(.9, 3.2, l); x = min(x, vec3(5.)); } c += x * .25; } sale = vec4(uPrimera > 0. ? sqrt(c / 8.) : c, 1.); }
