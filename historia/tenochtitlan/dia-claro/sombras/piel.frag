// piel.frag — se dibuja una sola vez al abrir: las cuatro manchas grandes de los muros (62 m que se repiten) en una sola textura, para no leerlas de cuatro lugares en cada punto
in vec2 vQ; out vec4 sale; uniform sampler2D uRuido;
void main() { sale = vec4(textureLod(uRuido, vQ * 3., 1.).r, textureLod(uRuido, vQ * 12. + .4, 0.).r, textureLod(uRuido, vQ * 5. + .13, .5).r, textureLod(uRuido, vQ * 2. + .2, 1.).r); }
