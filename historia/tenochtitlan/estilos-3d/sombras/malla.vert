// malla.vert — un solo sombreador de vértices para toda la escena. ATLAS: la luz viene en imagen; si no, por vértice.
in vec4 pos; in vec4 nor; in vec2 uvm; in vec4 dato;
#ifdef ATLAS
in vec2 uvl; in vec4 carta; in vec4 dens;
out vec2 vUl; flat out vec4 vCarta; flat out vec2 vDens;
#else
in vec4 luz1; in vec4 luz2;
out vec4 vL1; out vec3 vL2;
#endif
#ifdef TALLA
in vec4 peso; out vec4 vPeso;
#endif
uniform mat4 uVP; uniform vec3 uP0, uP1; uniform vec2 uM0, uM1;
out vec3 vP, vN, vD; out vec2 vM; flat out int vMat;
void main() {
  vP = uP0 + pos.xyz * uP1; vM = uM0 + uvm * uM1; vMat = int(dato.x + .5); vD = dato.yzw / 255.;
  vec2 o = nor.xy; vec3 n = vec3(o, 1. - abs(o.x) - abs(o.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); vN = normalize(n);
#ifdef ATLAS
  vUl = uvl; vCarta = carta; vDens = dens.xy * 25.5 / 2048.;
#else
  vL1 = luz1; vL2 = luz2.rgb;
#endif
#ifdef TALLA
  vPeso = peso;
#endif
  gl_Position = uVP * vec4(vP, 1.);
}
