// malla.vert — vértices de la escena. SOMBRA: solo profundidad desde el sol. ESPEJO: la escena volteada en el agua.
in vec4 pos; in vec4 nor; in vec2 uvm; in vec4 dato;
#ifdef ATLAS
in vec2 uvl; out vec2 vUl;
#else
in vec4 luz; out vec4 vL;
#endif
#ifdef TALLA
in vec4 peso; out vec4 vPeso;
#endif
uniform mat4 uVP; uniform vec3 uP0, uP1; uniform vec2 uM0, uM1; uniform float uZA;
out vec3 vP, vN, vD; out vec2 vM; flat out int vMat;
#ifdef FIJO      /* la misma cuenta exacta en los dos dibujos de la hoja */
invariant gl_Position;
#endif
void main() {
  vP = uP0 + pos.xyz * uP1; vM = uM0 + uvm * uM1; vMat = int(dato.x + .5); vD = dato.yzw / 255.;
  vec2 o = nor.xy; vec3 n = vec3(o, 1. - abs(o.x) - abs(o.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); vN = normalize(n);
#ifdef ATLAS
  vUl = uvl;
#else
  vL = luz;
#endif
#ifdef TALLA
  vPeso = peso;
#endif
#ifdef ESPEJO
  gl_Position = uVP * vec4(vP.xy, 2. * uZA - vP.z, 1.);
#else
  gl_Position = uVP * vec4(vP, 1.);
#endif
}
