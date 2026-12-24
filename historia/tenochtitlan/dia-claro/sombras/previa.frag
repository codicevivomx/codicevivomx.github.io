// previa.frag — antes de pintar las hojas cercanas se marca, casi gratis, cuál queda al frente. Así las que quedan tapadas ya no calculan luz ni sombra. La orilla suave de cada hoja no se marca: esa se pinta como siempre
in vec2 vM; out vec4 sale; uniform sampler2D uHojas;
void main() { float h = texture(uHojas, vM).a; if ((h - .36) / max(fwidth(h), .001) + .5 < .999) discard; sale = vec4(1.); }
