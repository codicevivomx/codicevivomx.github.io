// Las pinturas «Mezcla» y «Fuerte» de la mesa Pesar (pedidos de Gato, 28 dic): son la de «Antes» (pintura.js) y solo cambia lo que él pidió. Se arman cambiando su texto, así que «Antes» no se
// puede alterar desde aquí. Regla: ningún cambio quita detalle ni hace que un material deje de parecer lo que es. El metal, lo oscuro, el vidrio, las monedas y los números no se tocan.
//   · lo blanco (base, poste, rieles y reglas) toma el volumen suave de Diseño: brilla lo que mira al techo y los costados bajan a gris azulado. Ya no recibe la sombra dura de otra pieza,
//     que dejaba manchas con picos en el poste y junto al cero de la aguja
//   · la sombra en la mesa se queda, con orilla suave: a la mitad en «Mezcla» y con todo su peso en «Fuerte» · la mesa, un tono entre las dos, con pecas más chicas · el contorno, 78 % de lo que medía (pantalla.js y mejorado.js)
import { FS, FS_MESA, FS_MESA_E } from "./pintura.js";
import { LUZ } from "./suave.js";

/** cambia un texto y avisa si ya no está: así un cambio en pintura.js no se come la mezcla sin que nadie lo note */
const cambia = (s, ...L) => { for (const [a, b] of L) { if (!s.includes(a)) throw Error("mezcla: ya no está «" + a.slice(0, 60) + "»"); s = s.replace(a, () => b); } return s; };
/** el contorno mide esto de lo que medía */ export const CONTORNO = .78;

const FIN_COMUN = "\nfloat hoja(vec2 q";
/* La sombra en la mesa. clara: cuánta luz queda en lo más oscuro · radio: qué tan ancha es la orilla, en metros; puede depender de «toca» (1 = la pieza está pegada a la mesa).
   Primero se prueban las cuatro lecturas de más afuera; si las cuatro dicen lo mismo, ahí no hay orilla y las demás sobran */
const sombraMesa = (clara, radio) => /* glsl */ `
float sombraMesa(vec3 w, float toca) {
  vec4 p = uMSombra * vec4(w.x, .0011, w.z, 1.0); vec3 q = p.xyz / p.w * .5 + .5; if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0 || q.z > 1.0) return 1.0;
  const int N = NIVEL == 0 ? 9 : 18; float s = 0.0, R = .5 * length(vec3(uMSombra[0][0], uMSombra[1][0], uMSombra[2][0])) * RADIO, a = uSemilla > 0.0 ? ign(gl_FragCoord.xy) * 6.2831853 : .6; mat2 g = mat2(cos(a), sin(a), -sin(a), cos(a));
  for (int i = 0; i < N; i++) { float r = sqrt(1.0 - float(i) / float(N)), t = float(i) * 2.3999632; s += texture(tSombra, vec3(q.xy + g * vec2(cos(t), sin(t)) * r * R, q.z)); if (i == 3 && (s < .001 || s > 3.999)) return s > 2.0 ? 1.0 : CLARA; }
  return mix(CLARA, 1.0, s / float(N));
}`.replaceAll("CLARA", clara).replaceAll("RADIO", radio);

/* techo: lo blanco que mira hacia arriba (la tapa de la base, los rieles) recibe la sombra del platillo, ancha y clara. Lo de pie (el poste, la torre del cero) y las reglas, no: ahí manchaba */
const TECHO = /* glsl */ `
float sombraTecho(vec3 w) {
  vec4 p = uMSombra * vec4(w + vec3(0.0, .0014, 0.0), 1.0); vec3 q = p.xyz / p.w * .5 + .5; if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0 || q.z > 1.0) return 1.0;
  const int N = NIVEL == 0 ? 8 : 16; float s = 0.0, R = .5 * length(vec3(uMSombra[0][0], uMSombra[1][0], uMSombra[2][0])) * .0085, a = uSemilla > 0.0 ? ign(gl_FragCoord.xy) * 6.2831853 : .6; mat2 g = mat2(cos(a), sin(a), -sin(a), cos(a));
  for (int i = 0; i < N; i++) { float r = sqrt((float(i) + .5) / float(N)), t = float(i) * 2.3999632; s += texture(tSombra, vec3(q.xy + g * vec2(cos(t), sin(t)) * r * R, q.z)); }
  return s / float(N);
}`;

/** una pintura de esta familia. blanco: qué tanto brilla el costado de lo blanco · mesa: cuánta luz le toca a la piedra al trabajar (rojo, verde, azul) · papel: lo mismo que «blanco», para lo que lleva números: la tarjeta del cero (sin barniz) y las reglas (casi sin barniz) */
const pinta = ({ clara, radio, blanco, mesa, techo = null, papel = null }) => ({
  FS: cambia(FS,
    ["in vec3 vN, vNl, vW, vP, vCol;", LUZ + (techo ? TECHO : "") + "\nin vec3 vN, vNl, vW, vP, vCol;"],
    ["  #if NIVEL == 0\n  vec4 b = vec4(.5);", `  /* lo blanco que no es metal ni alumbra */
  if (metal < .25 && luz < .01 && min(col.r, min(col.g, col.b)) > .47) {
    float nv = max(dot(n, v), 0.0); vec3 L = luzPesar(w, n); float y = dot(L, LU);
    /* la luz de arriba es cinco veces la del costado: se comprime, para que no se queme y la base conserve su curva. El costado baja a gris azulado; arriba, blanco parejo */
    vec3 c = (.29 * y + ${papel ? `(barniz < .01 ? ${papel[0]} : barniz < .30 ? ${papel[1]} : ${blanco})` : blanco} * (1.0 - exp(-4.0 * y))) * mix(vec3(.875, .985, 1.125), vec3(.985, 1.0, 1.015), clamp((y - .6) / 1.8, 0.0, 1.0)) * mix(vec3(dot(col, LU)), col, .3) * 1.13;
    #if NIVEL > 0
    c += manso(cuarto(reflect(-v, n), aspero * 6.5 + 1.5), .62) * barniz * (.02 + .30 * pow(1.0 - nv, 5.0));      /* su barniz: apenas, y más de canto */
    #endif
    ${techo ? `float te = smoothstep(.80, .95, n.y); if (te > 0.0) c *= mix(vec3(1.0), mix(${techo}, vec3(1.0), sombraTecho(w)), te);` : ""}
    sale(c, 0.0, (viewMatrix * vec4(n, 0.0)).xyz, parte, ${papel ? "barniz > .01 && barniz < .30 && vC.y > .9 ? .62 : " : ""}vC.y); return; }      /* .62: aquí van los números; la pasada de pantalla (pantalla.js, uRegla) no les mete la línea */
  #if NIVEL == 0
  vec4 b = vec4(.5);`]),
  FS_MESA: cambia(FS_MESA, [FIN_COMUN, sombraMesa(clara, radio) + FIN_COMUN], ["float s = sombra(w, n), ve", "float s = sombraMesa(w, to.g), ve"]),
  FS_MESA_E: cambia(FS_MESA_E, [FIN_COMUN, sombraMesa(clara, radio) + FIN_COMUN], ["uSolC * .86 * sombra(w, n)", "uSolC * .86 * sombraMesa(w, to.g)"],
    ["float r = .09 + .20 * h.z * h.z,", "float r = .08 + .16 * h.z * h.z,"], ["chispa(w.xz, .0165, pm)", "chispa(w.xz, .0110, pm)"], ["chispa(w.zx + 7.31, .0105, pm)", "chispa(w.zx + 7.31, .0072, pm)"],
    ["ch.a * a * mix(.80, 1.0, uCalma)", "ch.a * a * mix(.62, .36, uCalma)"], ["ch.a * a * mix(.62, .85, uCalma)", "ch.a * a * mix(.48, .30, uCalma)"],
    ["vec3 x = piedra * luz;", `vec3 x = piedra * luz * mix(vec3(1.10, 1.05, 1.00), vec3(${mesa}), uCalma);`]) });

export const MEZCLA = pinta({ clara: ".52", radio: ".008", blanco: ".44", mesa: "1.62, 1.58, 1.46" });
/** «Fuerte» (28 dic): «Mezcla» con el peso de la sombra de «Antes». Los valores salen de la prueba de Coordinación. Encima, tres cosas: la orilla es firme donde la pieza toca la mesa y se
 *  ablanda al alejarse, como en una sombra de verdad; el platillo le da una sombra suave a la tapa de la base; y la
 *  tarjeta del cero y las reglas quedan tan claras como en «Antes», para leerse igual */
export const FUERTE = pinta({ clara: ".12", radio: "mix(.0060, .0028, smoothstep(.02, .45, toca))", blanco: ".46", mesa: "1.16, 1.13, 1.07", techo: "vec3(.52, .562, .63)", papel: [".80", ".62"] });

/** los colores del móvil, un poco más vivos: se alejan de su gris (en la escala de la pantalla, para que el rojo no se vaya a naranja) y tantito más claros */
export function vivo(c, k = 1.12, luz = 1.05) { const s = c.clone().convertLinearToSRGB(), g = .299 * s.r + .587 * s.g + .114 * s.b, f = (x) => Math.min(1, Math.max(0, (g + (x - g) * k) * luz)); return c.setRGB(f(s.r), f(s.g), f(s.b)).convertSRGBToLinear(); }
