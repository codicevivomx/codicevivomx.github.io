// La pintura «Mezcla» de la mesa Pesar (pedido de Gato, 28 dic): es la de «Antes» (pintura.js) y solo cambia lo que él pidió. Se arma cambiando su texto, así que «Antes» no se
// puede alterar desde aquí. Regla: ningún cambio quita detalle ni hace que un material deje de parecer lo que es. El metal, lo oscuro, el vidrio, las monedas y los números no se tocan.
//   · lo blanco (base, poste, rieles y reglas) toma el volumen suave de Diseño: brilla lo que mira al techo y los costados bajan a gris azulado. Ya no recibe la sombra dura de otra pieza,
//     que dejaba manchas con picos en el poste y junto al cero de la aguja
//   · la sombra en la mesa se queda, a la mitad y con orilla suave · la mesa, un tono entre las dos, con pecas más chicas · el contorno, 78 % de lo que medía (pantalla.js y mejorado.js)
import { FS, FS_MESA, FS_MESA_E } from "./pintura.js";
import { LUZ } from "./suave.js";

/** cambia un texto y avisa si ya no está: así un cambio en pintura.js no se come la mezcla sin que nadie lo note */
const cambia = (s, ...L) => { for (const [a, b] of L) { if (!s.includes(a)) throw Error("mezcla: ya no está «" + a.slice(0, 60) + "»"); s = s.replace(a, () => b); } return s; };
/** el contorno mide esto de lo que medía */ export const CONTORNO = .78;

const FIN_COMUN = "\nfloat hoja(vec2 q";
/* sombra de orilla ancha: 8 mm. Primero se prueban las cuatro lecturas de más afuera; si las cuatro dicen lo mismo, ahí no hay orilla y las demás sobran */
const SOMBRA_MESA = /* glsl */ `
float sombraMesa(vec3 w) {
  vec4 p = uMSombra * vec4(w.x, .0011, w.z, 1.0); vec3 q = p.xyz / p.w * .5 + .5; if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0 || q.z > 1.0) return 1.0;
  const int N = NIVEL == 0 ? 9 : 18; float s = 0.0, R = .5 * length(vec3(uMSombra[0][0], uMSombra[1][0], uMSombra[2][0])) * .008, a = uSemilla > 0.0 ? ign(gl_FragCoord.xy) * 6.2831853 : .6; mat2 g = mat2(cos(a), sin(a), -sin(a), cos(a));
  for (int i = 0; i < N; i++) { float r = sqrt(1.0 - float(i) / float(N)), t = float(i) * 2.3999632; s += texture(tSombra, vec3(q.xy + g * vec2(cos(t), sin(t)) * r * R, q.z)); if (i == 3 && (s < .001 || s > 3.999)) return s > 2.0 ? 1.0 : SOMBRA_CLARA; }
  return mix(SOMBRA_CLARA, 1.0, s / float(N));
}`.replaceAll("SOMBRA_CLARA", ".52");

export const FS_X = cambia(FS,
  ["in vec3 vN, vNl, vW, vP, vCol;", LUZ + "\nin vec3 vN, vNl, vW, vP, vCol;"],
  ["  #if NIVEL == 0\n  vec4 b = vec4(.5);", `  /* lo blanco que no es metal ni alumbra */
  if (metal < .25 && luz < .01 && min(col.r, min(col.g, col.b)) > .47) {
    float nv = max(dot(n, v), 0.0); vec3 L = luzPesar(w, n); float y = dot(L, LU);
    /* la luz de arriba es cinco veces la del costado: se comprime, para que no se queme y la base conserve su curva. El costado baja a gris azulado; arriba, blanco parejo */
    vec3 c = (.29 * y + .44 * (1.0 - exp(-4.0 * y))) * mix(vec3(.875, .985, 1.125), vec3(.985, 1.0, 1.015), clamp((y - .6) / 1.8, 0.0, 1.0)) * mix(vec3(dot(col, LU)), col, .3) * 1.13;
    #if NIVEL > 0
    c += manso(cuarto(reflect(-v, n), aspero * 6.5 + 1.5), .62) * barniz * (.02 + .30 * pow(1.0 - nv, 5.0));      /* su barniz: apenas, y más de canto */
    #endif
    sale(c, 0.0, (viewMatrix * vec4(n, 0.0)).xyz, parte, vC.y); return; }
  #if NIVEL == 0
  vec4 b = vec4(.5);`]);

export const FS_MESA_X = cambia(FS_MESA, [FIN_COMUN, SOMBRA_MESA + FIN_COMUN], ["float s = sombra(w, n), ve", "float s = sombraMesa(w), ve"]);
export const FS_MESA_E_X = cambia(FS_MESA_E, [FIN_COMUN, SOMBRA_MESA + FIN_COMUN], ["uSolC * .86 * sombra(w, n)", "uSolC * .86 * sombraMesa(w)"],
  ["float r = .09 + .20 * h.z * h.z,", "float r = .08 + .16 * h.z * h.z,"], ["chispa(w.xz, .0165, pm)", "chispa(w.xz, .0110, pm)"], ["chispa(w.zx + 7.31, .0105, pm)", "chispa(w.zx + 7.31, .0072, pm)"],
  ["ch.a * a * mix(.80, 1.0, uCalma)", "ch.a * a * mix(.62, .36, uCalma)"], ["ch.a * a * mix(.62, .85, uCalma)", "ch.a * a * mix(.48, .30, uCalma)"],
  ["vec3 x = piedra * luz;", "vec3 x = piedra * luz * mix(vec3(1.10, 1.05, 1.00), vec3(1.62, 1.58, 1.46), uCalma);"]);

/** los colores del móvil, un poco más vivos: se alejan de su gris (en la escala de la pantalla, para que el rojo no se vaya a naranja) y tantito más claros */
export function vivo(c, k = 1.12, luz = 1.05) { const s = c.clone().convertLinearToSRGB(), g = .299 * s.r + .587 * s.g + .114 * s.b, f = (x) => Math.min(1, Math.max(0, (g + (x - g) * k) * luz)); return c.setRGB(f(s.r), f(s.g), f(s.b)).convertSRGBToLinear(); }
