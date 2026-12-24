// cielo.frag — lo que queda detrás de todo.
in vec2 vQ; out vec4 sale;
void main() { vec4 p = uVPi * vec4(vQ * 2. - 1., 1., 1.); vec3 d = normalize(p.xyz / p.w - uOjo); sale = guardaC(cielo(d), 1.); }
