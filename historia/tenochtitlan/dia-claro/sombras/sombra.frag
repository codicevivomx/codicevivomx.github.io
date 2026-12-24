// sombra.frag — solo profundidad vista desde el sol; las hojas recortan su silueta.
in vec3 vP, vN, vD; in vec2 vM; flat in int vMat;
#ifdef ATLAS
in vec2 vUl;
#else
in vec4 vL;
#endif
#ifdef TALLA
in vec4 vPeso;
#endif
uniform sampler2D uHojas; out vec4 sale;
#ifdef SIN_HOJAS      /* sin recorte, la tarjeta descarta lo tapado antes de calcularlo */
void main() { sale = vec4(1.); }
#else
void main() { if (vMat == 34 && texture(uHojas, vM).a < .36) discard; sale = vec4(1.); }
#endif
