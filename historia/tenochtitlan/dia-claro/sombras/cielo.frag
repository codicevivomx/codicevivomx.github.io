// cielo.frag — lo que queda detrás de todo.
in vec2 vQ; out vec4 sale;
void main() { vec4 p = uVPi * vec4(vQ * 2. - 1., 1., 1.); vec3 d = normalize(p.xyz / p.w - uOjo);
#ifdef UNIDO      /* abajo del agua y sin nada dibujado: negro, para que la orilla del agua no se lleve color de cielo */
  if (d.z < 0. && (uZA - uOjo.z) / d.z < 60000.) { sale = vec4(0., 0., 0., 1.); return; }
#endif
  sale = guardaC(cielo(d), 1.); }
