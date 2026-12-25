// Mis manos, con la misma piel y la misma tela que mi cuerpo por fuera: sin línea oscura, mate, con luz tibia de un lado y fría del otro.
// La mano, sus posturas y cuándo se transparenta siguen siendo de C (manos/personaje.js); aquí solo se cambia cómo se pinta.
import * as THREE from "three";
import { crearDetalles, CAPA } from "./detalles.js";

const mete = (t, a, b) => { if (!t.includes(a)) throw new Error("manos/personaje.js cambió: falta " + a.slice(0, 40)); return t.replace(a, () => b); };
const NUEVO = /* glsl */ `
  // el tejido: la piel se toma del lado que mira; la manga y el puño, dando la vuelta al brazo
  vec3 K = uCapa[uParte < 2 ? ${CAPA.piel} : uParte == 2 ? ${CAPA.canal} : uParte == 3 ? ${CAPA.punto} : ${CAPA.bata}] * vec3(uEscala, uEscala, 1.0); vec2 q; vec3 fN = abs(vO);
  if (uParte < 2) q = (fN.x > fN.y && fN.x > fN.z ? vP.zy : fN.y > fN.z ? vP.xz : vP.xy) / K.xy; else { float n = max(1.0, floor(0.24 / K.x + 0.5)); q = vec2(atan(vP.x, vP.z * 1.22) * 0.15915 * n, vP.y / K.y); }
  vec2 a1 = dFdx(q), b1 = dFdy(q); a1.x -= floor(a1.x + 0.5); b1.x -= floor(b1.x + 0.5); vec4 d = textureGrad(uDetalle, vec3(q, float(uParte < 2 ? ${CAPA.piel} : uParte == 2 ? ${CAPA.canal} : uParte == 3 ? ${CAPA.punto} : ${CAPA.bata})), a1, b1);
  vec2 pend = (d.rg * 2.0 - 1.0) * K.z * (uParte == 4 ? 0.45 : 1.0); vec3 q0 = dFdx(-vVista), q1 = dFdy(-vVista), p1 = cross(q1, n), p0 = cross(n, q0); a1 *= K.xy; b1 *= K.xy; vec3 Tq = p1 * a1.x + p0 * b1.x, Bq = p1 * a1.y + p0 * b1.y; float dd = max(dot(Tq, Tq), dot(Bq, Bq));
  if (uParte != 1 && uParte != 5 && dd > 0.0) n = normalize(n - (Tq * pend.x + Bq * pend.y) * (gl_FrontFacing ? 1.0 : -1.0) / sqrt(dd));
  base *= uParte == 0 ? 0.95 + 0.10 * d.b : uParte == 2 ? 0.80 + 0.40 * d.b : uParte == 3 ? 0.90 + 0.34 * d.b : uParte == 4 ? 0.99 + 0.02 * d.b : 1.0;
  // la luz de afuera: sol tibio, cielo frío del otro lado y el cuarto alrededor
  float ao = mix(1.0, vC.x, 0.85), nl = dot(n, uSol), ndv = max(dot(n, v), 0.0), r = 1.0 - ndv, l = nl * 0.5 + 0.5; vec3 SOLC = vec3(1.0, 0.791, 0.565) * 0.923, FRIO = vec3(0.262, 0.527, 1.0) * 0.764;
  vec3 c = base * ((SOLC * max(nl, 0.0) + FRIO * max(dot(n, normalize(vec3(0.72, 0.38, -0.36))), 0.0)) * mix(0.72, 1.0, ao) + mix(vec3(0.13, 0.17, 0.24), vec3(0.44, 0.50, 0.60), smoothstep(-0.7, 0.9, n.y)) * ao * ao);
  if (uParte < 2) c += base * SOLC * vec3(0.41, 0.113, 0.069) * exp(-pow((nl - 0.04) / 0.26, 2.0)) * ao;      // la luz se mete tantito en la piel
  c += (uParte < 2 ? 0.035 : 0.02) * vec3(0.75, 0.88, 1.0) * pow(r, 4.0) * ao + base * (uParte < 2 ? 0.10 : 0.22) * pow(r, 3.0) * ao;
  float hs = max(dot(n, normalize(uSol + v)), 0.0); c += SOLC * (uParte == 1 ? 0.22 * pow(hs, 60.0) : uParte == 0 ? 0.035 * pow(hs, 9.0) : 0.0) * step(0.0, nl);
  { float x = min(c.r, min(c.g, c.b)), o = x < 0.08 ? x - 6.25 * x * x : 0.04; c -= o; float p = max(c.r, max(c.g, c.b)); if (p > 0.76) { float s = 1.0 - 0.0576 / (p + 0.24 - 0.76); c = mix(c * s / p, vec3(s), 1.0 - 1.0 / (0.15 * (p - s) + 1.0)); } }      // el mismo tono de foto que afuera (NeutralToneMapping)
`;
/** El «vestir» que pide el kit, con otra pintura encima de la de C. */
export function vistePiel(YO) {
  const D = crearDetalles(), u = { uDetalle: D.mapa, uCapa: D.capas, uEscala: { value: 1.1 } };
  return (m, K) => {
    const antes = new Set(m.parent.children), cuerpo = YO.vestir(m, K);
    for (const o of m.parent.children.filter((o) => !antes.has(o) && o.material.defines && "TINTA" in o.material.defines)) o.removeFromParent();      // la línea oscura
    Object.assign(cuerpo.uniforms, u);
    cuerpo.vertexShader = mete(mete(cuerpo.vertexShader, "varying vec2 vC;", "varying vec2 vC; varying vec3 vO, vVista;"), "vP = position;", "vP = position; vO = normal; vVista = -mv.xyz;");
    let f = cuerpo.fragmentShader; const i = f.indexOf("  // la misma pintura de los alumnos"), j = f.indexOf("  float t = visible(), a = 1.0;"); if (i < 0 || j < i) throw new Error("manos/personaje.js cambió: la pintura no está donde estaba");
    f = f.slice(0, i) + NUEVO + f.slice(j); f = mete(f, "varying vec2 vC;", "varying vec2 vC; varying vec3 vO, vVista; uniform highp sampler2DArray uDetalle; uniform vec3 uCapa[8]; uniform float uEscala;");
    cuerpo.fragmentShader = mete(f, "(uOrilla - uCuerpo) * borde", "(min(1.0, uOrilla * 1.6) - uCuerpo) * borde");      // sin línea, transparente la dibuja su propia orilla
    return cuerpo;
  };
}
