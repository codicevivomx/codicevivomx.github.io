// une.frag — junta el color de las nubes con su opacidad (vienen en dos imágenes)
in vec2 vQ; out vec4 sale; uniform sampler2D uA, uB; void main() { sale = vec4(texture(uA, vQ).rgb, texture(uB, vQ).r); }
