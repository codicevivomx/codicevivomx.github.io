// cielo.vert — un triángulo que cubre la pantalla; la dirección sale de la cámara.
in vec2 pos2; uniform mat4 uVPi; out vec4 vD4;
void main() { vD4 = uVPi * vec4(pos2, 1., 1.); gl_Position = vec4(pos2, 1., 1.); }
