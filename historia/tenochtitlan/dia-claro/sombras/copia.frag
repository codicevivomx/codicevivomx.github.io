// copia.frag — la escena quieta pasa al cuadro que se mueve
in vec2 vQ; out vec4 sale; uniform sampler2D uDe; void main() { sale = texture(uDe, vQ); }
