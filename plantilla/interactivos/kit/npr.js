// Render ilustrado (NPR) del taller, hecho en three.js para la demo: 3 tonos con sombra de color, metal pintado en
// bandas con brillo dibujado, luz de borde, contorno de color (casco invertido) y grabados planos. Los materiales del
// .glb traen extras {cv_tipo, cv_hex, cv_gris} (exportar-microscopio.py).
import * as THREE from "three";
import { TINTA_FRIA, pintura } from "./pintura.js";
import { GLSL_FINAL, TINTA_SUAVE, suave } from "./pintura-suave.js";

// Grano pintado (prueba, 9 dic): con usarGrano() los materiales se compilan con GRANO y pintan, como las portadas de
// Blender (kit/npr.py, rampa_pintada): orilla de pincel en los cambios de tono, manchas suaves y grano de papel en lo
// mate (uPapel: crema 0.35, negro 0.6, hule 0.5; metal, coral y grabados 0). Sin usarGrano() el material es el de siempre.
// El ruido va en el espacio de la pieza (en metros): no «nada» cuando la pieza se mueve ni cuando gira la cámara.
// Color por vértice (10 dic): con JUNTO el color, la sombra y los ajustes de cada pieza no vienen del material sino de
// atributos del vértice, y así muchas piezas de materiales distintos se dibujan en una sola llamada (juntar(), abajo).
// Tlahcuilo (21 dic, docs/tlahcuilo.md): con un perfil (materialNPR(m, perfil), contornoTinta) los materiales se compilan
// con TLA y leen los extras nuevos del modelo: cv_bandas_pos / cv_bandas_gris (cromo en bandas duras según la altura del
// reflejo, sin punto de sol), cv_moleteado (facetado), cv_parejo (anillo de color parejo), cv_grano y cv_temblor (papel
// limpio) y cv_opacidad (vidrios). Sin perfil, todo se pinta como siempre: las piezas que no migran no cambian.
const VS = /* glsl */ `
varying vec3 vN; varying vec3 vV;
#ifdef SUAVE
#include <suave_vertice>
#endif
#ifdef GRANO
varying vec3 vP;
#endif
#ifdef JUNTO
attribute vec3 aColor; attribute vec4 aSombra; attribute vec4 aPar;
varying vec3 vColor; varying vec3 vSombra; varying vec4 vPar;
#endif
#ifdef TLA
varying vec3 vMV;
#ifdef VIDRIO
uniform vec3 uCentro; varying vec3 vObj;
#endif
#ifdef JUNTO
attribute vec4 aMas; varying vec4 vMas;
#endif
#include <morphtarget_pars_vertex>
#endif
void main() {
  #ifdef JUNTO
  vColor = aColor; vSombra = aSombra.xyz; vPar = vec4(aPar.x * 2.0, aSombra.w, aPar.y, aPar.z);   // luz, metal, gris, papel
  #ifdef TLA
  vMas = aMas;
  #endif
  #endif
  #ifdef GRANO
  vP = position * vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
  #endif
  vec3 transformed = vec3(position), objectNormal = vec3(normal);
  #ifdef TLA
  #include <morphtarget_vertex>
  #include <morphnormal_vertex>
  #endif
  vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
  vN = normalize(normalMatrix * objectNormal);
  vV = normalize(-mv.xyz);
  #ifdef TLA
  #ifdef VIDRIO
  vObj = (modelMatrix * vec4(transformed, 1.0)).xyz - uCentro;
  #endif
  vMV = mv.xyz;                     // Tlahcuilo: las formas que cambian (el iris que se cierra) usan los morph del modelo
  #endif
  #ifdef SUAVE
  ponerLuz((modelMatrix * vec4(transformed, 1.0)).xyz, normalize((vec4(vN, 0.0) * viewMatrix).xyz));
  #endif
  gl_Position = projectionMatrix * mv;
}`;
const FS = /* glsl */ `
#ifdef SUAVE
#include <suave_pixel>${GLSL_FINAL}
#endif
#ifdef JUNTO
uniform vec3 uSol; uniform float uOpacidad, uAtenuar, uElegida;
varying vec3 vColor; varying vec3 vSombra; varying vec4 vPar;
#define uColor vColor
#define uSombra vSombra
#define uLuz vPar.x
#define uMetal vPar.y
#define uGris vPar.z
#define PAPEL (vPar.w * uPapel)
#define ATENUAR (uAtenuar * (1.0 - uElegida))
#else
uniform vec3 uColor, uSol, uSombra; uniform float uLuz, uMetal, uGris, uOpacidad, uAtenuar;
#define PAPEL uPapel
#define ATENUAR uAtenuar
#endif
varying vec3 vN; varying vec3 vV;
#ifdef TLA
// Tlahcuilo: bandas (juego + 1) / 8, moleteado, parejo y temblor / 0.25 de cada pieza; la tabla de bandas es de todos
varying vec3 vMV;
uniform float uBPos[32]; uniform float uBGris[32]; uniform float uBN[4]; uniform vec2 uVela;
#ifdef VIDRIO
uniform vec3 uVidrio; uniform float uVeloLienzo; varying vec3 vObj;      // capa de su tono (opacidad² × 0.6), fuerza del reflejo del sol, pasada (0 tiñe, 1 brilla)
#endif
#ifdef JUNTO
varying vec4 vMas;
#define MAS vMas
#else
uniform vec4 uMas;
#define MAS uMas
#endif
#endif
#ifdef GRANO
uniform float uPapel; varying vec3 vP;
float azar(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ruido(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(azar(i), azar(i + vec3(1, 0, 0)), f.x), mix(azar(i + vec3(0, 1, 0)), azar(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(azar(i + vec3(0, 0, 1)), azar(i + vec3(1, 0, 1)), f.x), mix(azar(i + vec3(0, 1, 1)), azar(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
#endif
void main() {
  #ifdef TLA
  // cambio de nivel sin parpadeo: durante 300 ms el nivel que sale y el que entra se reparten los pixeles con una trama
  float trama = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  if (uVela.y > 0.0 ? trama >= uVela.x : trama < uVela.x) discard;
  #endif
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(vV);
  #ifdef SUAVE
  // La luz es la de Diseño; de la pintura de siempre se queda lo que se veía mejor (Gato, 28 dic: la pintura no quita calidad)
  vec3 nM = normalize(vNM);
  #ifdef FACETADO
  if (MAS.y > 0.5) {                // moleteado: cada cara con su normal
    n = normalize(cross(dFdx(vMV), dFdy(vMV))); if (dot(n, v) < 0.0) n = -n;
    nM = normalize((vec4(n, 0.0) * viewMatrix).xyz); if (!gl_FrontFacing) nM = -nM;
  }
  #endif
  vec3 luzS = luzSuave(nM); if (uOpacidad < 1.0) luzS = mix(luzS, vec3(1.0), 0.5);      // lo translúcido, con media sombra: entera, la probeta se veía de vidrio oscuro
  vec3 c;
  if (uMetal > 0.5) {               // metal: refleja el cuarto
    vec3 rf = reflect(-(isOrthographic ? vec3(0.0, 0.0, 1.0) : v), n);
    float tb = dot(rf, normalize(viewMatrix[1].xyz)) * 0.5 + 0.5, ancho = max(fwidth(tb) * 0.7, 0.05), g;      // las bandas del modelo, con la orilla difuminada: pulido, sin anillos dibujados
    int juego = -1;
    #ifdef BANDAS
    juego = int(MAS.x * 8.0 + 0.5) - 1;
    if (juego >= 0) {
      g = uBGris[juego * 8];
      for (int i = 1; i < 8; i++) if (float(i) < uBN[juego]) g = mix(g, uBGris[juego * 8 + i], smoothstep(-ancho, ancho, tb - uBPos[juego * 8 + i]));
    }
    #endif
    if (juego < 0) g = mix(mix(mix(0.66, 0.54, smoothstep(0.2, 0.42, tb)), 1.0, smoothstep(0.46, 0.55, tb)), 0.7, smoothstep(0.58, 0.8, tb)) * (uGris > 0.0 ? clamp(uGris * 1.8, 0.6, 1.0) : 1.0);
    // un tubo parado refleja siempre la misma altura: a lo ancho lleva una franja clara y las orillas oscuras
    float lado = rf.x + 0.3; g *= 1.0 - 0.4 * smoothstep(0.45, 1.0, abs(rf.x)) + 0.45 / (1.0 + 40.0 * lado * lado);
    c = finalSuave(uColor / max(uColor.r, max(uColor.g, uColor.b)) * g * mix(vec3(1.0), min(luzS * EXPOSICION, 1.15), 0.45), 1.0);      // la luz le da volumen, pero no lo blanquea
  } else {
    float parejo = step(1.95, uLuz);      // SE_LEE
    #ifdef TLA
    parejo = max(parejo, step(0.5, MAS.z));
    #endif
    luzS = mix(luzS, vec3(1.0 / EXPOSICION), 0.8 * parejo);      // casi el mismo tono en luz y en sombra
    c = finalSuave(luzS * (uColor + (dot(uColor, vec3(0.3333)) < 0.06 ? 0.024 : 0.012) * (1.0 - uColor)), EXPOSICION);
    #ifndef TLA
    if (uOpacidad < 1.0) {          // vidrio sin las dos pasadas de Tlahcuilo (la probeta): una ventana reflejada a lo largo y la orilla clara; el cuerpo, apenas más oscuro para que se lean sus rayas blancas
      float lado = reflect(-v, n).x;
      c = mix(c * 0.86, vec3(1.0), max(0.55 * (smoothstep(0.42, 0.5, lado) - smoothstep(0.66, 0.74, lado)), 0.6 * smoothstep(0.7, 0.95, 1.0 - abs(dot(n, v)))));
    }
    #endif
    #if defined(GRANO) && defined(TLA)
    if (PAPEL > 0.0) c *= 1.0 + (ruido(vP * 1400.0) - 0.5) * 0.2 * clamp(1.6 - length(fwidth(vP)) * 1400.0, 0.0, 1.0) * PAPEL;      // el grano fino de siempre
    #endif
  }
  #else
  #ifdef TLA
  #ifdef FACETADO
  if (MAS.y > 0.5) {                // moleteado: cada cara con su normal (el modelo comparte vértices para no pesar)
    n = normalize(cross(dFdx(vMV), dFdy(vMV))); if (dot(n, v) < 0.0) n = -n;
  }
  #endif
  #endif
  float l = dot(n, uSol) * 0.5 + 0.5;
  #ifdef GRANO
  if (uMetal < 0.5) {               // orilla de pincel: la luz tiembla antes del escalón (dos tamaños de mancha)
    float tiembla = ruido(vP * 55.0) * 0.65 + ruido(vP * 140.0) * 0.35 - 0.5;
    #ifdef TLA
    l += tiembla * MAS.w * 0.25;    // cv_temblor del modelo (papel limpio: orilla casi quieta)
    #else
    l += tiembla * (0.06 + 0.16 * PAPEL);
    #endif
  }
  #endif
  vec3 c;
  float neutra = step(1.7, uLuz);           // uLuz 1.9: el cuerpo blanco frío (kit/pintura.js) recibe la luz sin amarillo
  #ifdef BANDAS
  int juego = int(MAS.x * 8.0 + 0.5) - 1;
  #else
  const int juego = -1;
  #endif
  if (uMetal > 0.5 && juego >= 0) {
    #ifdef BANDAS
    // cromo ilustrado: escalones duros según la altura del reflejo en el mundo (t = 0 mira al piso, 1 al cielo), en el
    // gris de cada parada y teñidos con el color de la pieza. Las bandas siguen solas el torneado. Sin punto de sol.
    // «arriba» del mundo visto desde la cámara: la COLUMNA de la matriz de vista. Antes se tomaba la fila, que solo
    // coincide con la cámara horizontal: con la cámara inclinada las bandas se volvían anillos tipo diana que tapaban
    // los grabados («4×», «0.10»). Con cámara ortográfica (la hoja) la vista es el eje de la cámara, como en Blender.
    vec3 arriba = normalize(viewMatrix[1].xyz);
    vec3 vb = isOrthographic ? vec3(0.0, 0.0, 1.0) : v;
    float tb = dot(reflect(-vb, n), arriba) * 0.5 + 0.5, ancho = max(fwidth(tb) * 0.7, 1e-4);
    float g = uBGris[juego * 8];
    for (int i = 1; i < 8; i++) {
      if (float(i) < uBN[juego]) g = mix(g, uBGris[juego * 8 + i], smoothstep(-ancho, ancho, tb - uBPos[juego * 8 + i]));
    }
    c = g * uColor / max(max(uColor.r, uColor.g), max(uColor.b, 1e-3));
    #endif
  } else if (uMetal > 0.5) {        // metal pintado: casi sin medio tono, brillo blanco dibujado y banda oscura
    float g = uGris;
    vec3 s = vec3(g * 0.30, g * 0.32, g * 0.44), m = vec3(g, g, g * 1.04), h = min(vec3(1.0), vec3(g * 1.6, g * 1.6, g * 1.58));
    c = mix(mix(s, m, smoothstep(0.36, 0.40, l)), h, smoothstep(0.74, 0.78, l));
    #ifndef TLA
    // brillo dibujado: punto blanco con anillo oscuro. Con Tlahcuilo no va: sobre el cromo grande del deluxe se leía como
    // óvalos de tinta que no eran contorno ni grabado (revisión del 21 dic); ahí el cromo lo pintan las bandas del modelo.
    float e = max(dot(reflect(-uSol, n), v), 0.0);
    float alto = smoothstep(0.955, 0.965, e), cerca = smoothstep(0.86, 0.875, e);
    c = mix(c, vec3(0.008, 0.008, 0.014), cerca * (1.0 - alto));
    c = mix(c, vec3(1.0), alto);
    #endif
  } else {                          // toon: sombra de color (más azul), luz cálida
    vec3 s = uColor * uSombra;
    vec3 h = min(uColor * (uLuz - 0.9 * neutra) * mix(vec3(1.03, 1.0, 0.93), vec3(1.0), neutra), vec3(1.0));
    #ifdef TLA
    if (MAS.z > 0.5) { s = uColor * 0.62; h = min(uColor * 1.05, vec3(1.0)); }   // cv_parejo: el mismo tono en luz y sombra
    #endif
    #ifdef GRANO
    c = mix(mix(s, uColor, smoothstep(0.24, 0.33, l)), h, smoothstep(0.61, 0.70, l));     // escalón más suave: pincel, no regla
    #else
    c = mix(mix(s, uColor, smoothstep(0.26, 0.31, l)), h, smoothstep(0.63, 0.68, l));
    #endif
  }
  #ifdef GRANO
  if (PAPEL > 0.0) {               // papel: manchas grandes y suaves + grano fino (se apaga de lejos para que no chispee)
    float fino = clamp(1.6 - length(fwidth(vP)) * 1400.0, 0.0, 1.0);
    #ifdef TLA
    c *= 1.0 + (ruido(vP * 1400.0) - 0.5) * 0.2 * fino * PAPEL;      // papel limpio: solo grano fino, sin manchas grandes
    #else
    float manchas = ruido(vP * 18.0) * 0.6 + ruido(vP * 45.0) * 0.4 - 0.5;
    c *= 1.0 + ((manchas - 0.08) * 0.5 + (ruido(vP * 1400.0) - 0.5) * 0.2 * fino) * PAPEL;   // un poco hacia abajo: en lo claro la luz ya topa en blanco
    #endif
  }
  #endif
  float rasante = 1.0 - max(dot(n, v), 0.0);                       // luz de borde del lado del sol
  float borde = smoothstep(0.62, 0.7, rasante) * smoothstep(0.55, 0.65, l) * 0.55;
  #ifdef TLA
  if (MAS.z > 0.5 || juego >= 0) borde = 0.0;                      // ni el anillo parejo ni el cromo en bandas llevan luz de borde
  #endif
  #ifdef TLA
  // sobre lo oscuro la luz de borde cálida es casi toda la luz que hay: el negro de la platina salía café verdoso
  c = mix(c, min(c * 1.25 + mix(vec3(0.08, 0.05, 0.0), vec3(0.05, 0.055, 0.07), neutra) * clamp(dot(uColor, vec3(0.299, 0.587, 0.114)) * 5.0, 0.0, 1.0), vec3(1.0)), borde);
  #else
  c = mix(c, min(c * 1.25 + mix(vec3(0.08, 0.05, 0.0), vec3(0.05, 0.055, 0.07), neutra), vec3(1.0)), borde);
  #endif
  #endif
  // atenuado (modo «Conocer»: todo menos la parte elegida): menos saturación y contraste, sin transparencia
  float gris = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(c, mix(mix(c, vec3(gris), 0.7), vec3(0.42), 0.4), ATENUAR);
  #ifdef VIDRIO
  // vidrio como en la hoja de Blender (hoja-deluxe.py, vidrio_hoja): lo de atrás pasa teñido con el color del vidrio, una
  // capa leve de su tono y encima solo sus brillos (reflejo del sol, orilla rasante y dos franjas de ventana en las caras
  // de arriba). Son dos pasadas de la misma malla: la primera multiplica lo de atrás, la segunda suma.
  float ev = max(dot(reflect(-uSol, n), v), 0.0);
  float br = max(smoothstep(0.975, 0.99, ev) * uVidrio.y, smoothstep(0.77, 0.83, 1.0 - pow(abs(dot(n, v)), 0.6)) * 0.55);
  float tv = vObj.x * 0.7 - vObj.z;
  float franjas = smoothstep(-0.0043, -0.0037, tv) * (1.0 - smoothstep(0.0012, 0.0018, tv)) + smoothstep(0.0037, 0.0043, tv) * (1.0 - smoothstep(0.0052, 0.0058, tv));
  br = max(br, franjas * smoothstep(0.55, 0.65, dot(n, normalize(viewMatrix[1].xyz))) * 0.45);
  float fv = max(uVidrio.x, br);
  vec3 tinte = mix(uColor, vec3(dot(uColor, vec3(0.299, 0.587, 0.114))), ATENUAR * 0.7);
  vec3 suma = fv * mix(c, vec3(1.0), br);
  // La capa del tono (0.05–0.2) se sumaba como luz: 0.18 de luz sobre algo oscuro se ve como 0.46, y con dos vidrios
  // encima lo que tiene color detrás salía lavado (el aceite del gotero pálido, lo negro bajo la funda gris; 23 dic).
  // Con uVeloLienzo la capa se pesa sobre el color codificado, como una veladura; los brillos quedan como estaban.
  if (uVeloLienzo > 0.5) suma = max(pow(uVidrio.x * pow(max(c, vec3(0.0)), vec3(1.0 / 2.2)), vec3(2.2)), br * mix(c, vec3(1.0), br));
  gl_FragColor = vec4(uVidrio.z < 0.5 ? (1.0 - fv) * tinte : suma, 1.0);
  #else
  gl_FragColor = vec4(c, uOpacidad);
  #ifdef FACETADO
  if (MAS.y > 0.5 && uOpacidad >= 1.0) gl_FragColor.a = 0.98;      // marca para la tinta de pantalla (kit/tinta.js): el moleteado va sin tinta propia
  #endif
  #endif
  #include <colorspace_fragment>
}`;
// Tlahcuilo: la tinta tiene su grosor en metros, pero de cerca no pasa de una fracción del alto de la vista (la línea de la
// hoja aprobada mide 2.6 px de 864): si no, al acercarse la línea engorda hasta tapar la pieza.
export const TOPE_TINTA = 0.0034;
const TOPE = /* glsl */ `
  #ifdef TLA
  grosor = min(grosor, ${TOPE_TINTA.toFixed(4)} * 2.0 * (projectionMatrix[2][3] < -0.5 ? -mv.z : 1.0) / projectionMatrix[1][1]);
  #endif`;
const VS_CONTORNO = /* glsl */ `
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float grosor = uGrosor;${TOPE}
  mv.xyz += normalize(normalMatrix * normal) * grosor;
  gl_Position = projectionMatrix * mv;
}`;
const VELA = /* glsl */ `
  #ifdef TLA
  float trama = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  if (uVela.y > 0.0 ? trama >= uVela.x : trama < uVela.x) discard;
  #endif`;
const FS_CONTORNO = /* glsl */ `
uniform vec3 uColor;
#ifdef TLA
uniform vec2 uVela;
#endif
void main() {${VELA}
  gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;
// contorno de varias piezas en una llamada: color y grosor por vértice; las piezas más chicas que uMinRadio no se dibujan
// (calidad ligera, kit/calidad.js contornosChicos): sus vértices se mandan fuera de la pantalla
const VS_CONTORNO_J = /* glsl */ `
attribute vec3 aColor; attribute float aGrosor; attribute float aRadio;
uniform float uMinRadio;
varying vec3 vColor;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float grosor = aGrosor;${TOPE}
  mv.xyz += normalize(normalMatrix * normal) * grosor;
  gl_Position = aRadio < uMinRadio ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`;
const FS_CONTORNO_J = /* glsl */ `
varying vec3 vColor;
#ifdef TLA
uniform vec2 uVela; uniform vec3 uTinta;
#endif
void main() {${VELA}
  #ifdef TLA
  gl_FragColor = vec4(uTinta, 1.0);      // Tlahcuilo: una sola tinta para todos los contornos (se cambia en vivo)
  #else
  gl_FragColor = vec4(vColor, 1.0);
  #endif
  #include <colorspace_fragment>
}`;

// llama y luz (kit v2): emisivas, aditivas, sin sombra; la llama ondula con uTiempo (la página lo avanza cada cuadro)
const VS_LUZ = /* glsl */ `
uniform float uTiempo, uOndula;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  vec3 p = position;
  float a = max(p.y, 0.0) * uOndula;                               // más arriba, más se mueve
  p.x += sin(uTiempo * 9.0 + p.y * 160.0) * a * 0.06;
  p.z += cos(uTiempo * 7.0 + p.y * 130.0) * a * 0.05;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vY = p.y;
  gl_Position = projectionMatrix * mv;
}`;
const FS_LUZ = /* glsl */ `
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`;
export const uTiempo = { value: 0 };
export const uSolVista = { value: new THREE.Vector3() };     // dirección del sol en espacio de vista (cada cuadro)
// la capa del tono del vidrio pesada sobre el color codificado (23 dic): 1 corregida, 0 como hasta el 22 dic (para comparar:
// VELO=0 en hoja-tlahcuilo.mjs). Medido en el gotero: el aceite pasó de (191, 194, 150) a (142, 136, 64); Blender, (166, 151, 63).
export const uVeloLienzo = { value: 1 };
/** El vidrio tiñe lo dibujado atrás, pero el lienzo vacío no tiene nada que teñir: la orilla de la mesa pintaba un nivel de agua falso en una probeta
 *  vacía (25 dic, lo halló C en separación). Con la página clara también tiñe el fondo. Con la página oscura se queda como antes: saldría blanco.
 *  Se llama antes de pintar cada vidrio (kit/tlahcuilo.js) porque una pieza puede pasar de clara a oscura
 *  Solo en la imagen final: las capturas del fondo (el agua que dobla la luz, de A) necesitan saber dónde está vacío y leen el alfa
 *  @param {any} mat @param {any} renderer */
export function vidrioSobreVacio(mat, renderer) {
  if (mat.blendDst !== THREE.SrcColorFactor) return;                  // la segunda pasada (brillos) y los vidrios que la pieza pinta encima no cambian
  const rt = renderer.getRenderTarget(), final = !rt || rt.texture.name === "pantalla";      // «pantalla»: la de la tinta de deluxe (kit/tinta.js)
  const oscuro = !final || document.body.dataset.tema === "oscuro" || document.documentElement.dataset.tema === "b";
  mat.blendSrc = oscuro ? THREE.ZeroFactor : THREE.OneMinusDstAlphaFactor;
  mat.blendSrcAlpha = oscuro ? THREE.ZeroFactor : THREE.OneFactor; mat.blendDstAlpha = oscuro ? THREE.OneFactor : THREE.ZeroFactor;
}
export const uAtenuar = { value: 0 };                         // 0: normal · 1: atenuado (compartido por todos los materiales)
const cache = new Map();
export const LED_ON = new THREE.Color("#fff3c4"), LED_OFF = new THREE.Color("#c9c2ae");
export const materiales = { led: null };

const oscuro = () => new THREE.Color(suave() ? TINTA_SUAVE : TINTA_FRIA);      // un solo contorno para todos los instrumentos (antes, el color de cada pieza oscurecido)

let GRANO = false;
export function usarGrano(si = true) { GRANO = !!si; }       // antes de crear los materiales (hoy solo el estereoscópico, con ?grano=1)

// Tabla de bandas de cromo (Tlahcuilo): hasta 4 juegos de 8 paradas, compartida por todos los materiales con perfil.
// El juego de cada pieza viaja en uMas.x (o en el vértice, juntas): así las piezas de cromos distintos caben en una llamada.
const BANDAS = { uBPos: { value: new Float32Array(32) }, uBGris: { value: new Float32Array(32) }, uBN: { value: new Float32Array(4) } };
const juegosBandas = [];
function juegoDeBandas(pos, gris) {
  if (!Array.isArray(pos) || !Array.isArray(gris) || !pos.length || pos.length !== gris.length) return -1;
  const clave = JSON.stringify([pos, gris]);
  let i = juegosBandas.indexOf(clave);
  if (i < 0) {
    if (juegosBandas.length >= 4 || pos.length > 8) { console.warn("npr: caben 4 juegos de bandas de hasta 8 paradas; este se pinta como metal de siempre"); return -1; }
    i = juegosBandas.push(clave) - 1;
    pos.forEach((p, k) => { BANDAS.uBPos.value[i * 8 + k] = p; BANDAS.uBGris.value[i * 8 + k] = gris[k]; });
    BANDAS.uBN.value[i] = pos.length;
  }
  return i;
}
/** Un perfil de Tlahcuilo: cómo pinta un nivel. tinta y vela son uniforms compartidos (los cambia Tlahcuilo en vivo).
 * @typedef {{ id: string, bandas?: boolean, facetado?: boolean, grano?: boolean, tintaPantalla?: boolean, cono?: boolean, tinta: { value: any }, vela: { value: any } }} Perfil */
const conSuave = () => (suave() ? { SUAVE: 1 } : {});
const definesDe = (/** @type {Perfil} */ p) => ({ TLA: 1, ...(p.bandas ? { BANDAS: 1 } : {}), ...(p.facetado ? { FACETADO: 1 } : {}), ...(p.grano ? { GRANO: 1 } : {}) });
const PAPEL = { FFF4D6: 0.35, FFFAEE: 0.25, "2B2D33": 0.6, "4A4D55": 0.5, "1F2024": 0.5 };   // lo mate; lo demás, 0.2 (como material_toon sin ajuste sería 1: aquí va discreto)

const ES_METAL = /(^|_)(aluminio_tubo|collarin_(niquelado|moleteado)|laton|varilla_cromada|pata_acero|cuchara_acero|soporte_alambre|muestra_(oro|plata))$/;      // metales que el modelo trae como color liso: con la pintura suave también reflejan
const SE_LEE = /etiqueta|papel|carton|envase_(blanco|franja)|regla_|piseta_plastico|tira_usada|(^|_)sal(_m|_grano)?$/;      // papel, etiquetas, sal y las tiras del pH: su color se compara o se lee, y en sombra salían grises

/** @param {any} m el material del .glb (con sus extras cv_*) · @param {Perfil | null} [perfil] de Tlahcuilo; sin él, como siempre */
export function materialNPR(m, perfil = null) {
  const x = m.userData || {};
  const tipo = x.cv_tipo || "toon", P = pintura(m.name, perfil), hex = P?.hex || x.cv_hex || "888888";
  const clave = perfil ? perfil.id + "|" + m.name : m.name;
  if (cache.has(clave)) return cache.get(clave);
  let nuevo;
  if (tipo === "flama" || tipo === "luz") {
    nuevo = new THREE.ShaderMaterial({
      vertexShader: VS_LUZ, fragmentShader: FS_LUZ, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uColor: { value: new THREE.Color("#" + hex) }, uOpacidad: { value: x.cv_opacidad ?? (tipo === "flama" ? 0.8 : 0.9) },
        uTiempo, uOndula: { value: tipo === "flama" ? 1 : 0 } },
    });
  } else if (tipo === "plano" || tipo === "led") {
    // el LED de Tlahcuilo se ve por las dos caras (el disco de arriba del condensador mira hacia abajo en el modelo) y
    // prende en el color del modelo (cv_hex, blanco frío); sin perfil, como siempre
    // los grabados de Tlahcuilo también: dos escalas del microscopio (la principal del eje Y y la graduación del
    // micrométrico) vienen con la cara hacia adentro; Blender pinta las dos caras y aquí se perdían
    nuevo = new THREE.MeshBasicMaterial({ color: "#" + hex, ...(perfil ? { side: THREE.DoubleSide } : {}) });
    if (tipo === "led") { materiales.led = nuevo; if (perfil) nuevo.userData.ledOn = new THREE.Color("#" + hex); nuevo.color.copy(LED_OFF); }
  } else {
    const negro = hex === "2B2D33", crema = hex === "FFF4D6";
    const grano = perfil ? !!perfil.grano : GRANO;
    // Tlahcuilo: el vidrio y lo translúcido leen cv_opacidad del modelo (antes, 0.32 fijo: la laminilla salía azulada)
    const opacidad = tipo === "liquido" ? x.cv_opacidad ?? 0.55 : perfil && x.cv_opacidad != null ? x.cv_opacidad : tipo === "vidrio" ? 0.32 : 1;
    const transl = tipo === "vidrio" || tipo === "liquido" || opacidad < 1;
    // Tlahcuilo: lo pintado casi opaco (la funda doblada, cv_opacidad 0.85) es un «velo»: se mezcla con lo de atrás pero
    // escribe profundidad, para llevar contorno (casco o tinta de pantalla). Lo muy translúcido (frotis) sigue sin tinta.
    const velo = !!perfil && (tipo === "toon" || tipo === "coral") && opacidad < 1 && opacidad >= 0.6;
    const vidrio = !!perfil && tipo === "vidrio";       // Tlahcuilo: vidrio como en la hoja (dos pasadas, solo caras de frente)
    nuevo = new THREE.ShaderMaterial({
      vertexShader: VS, fragmentShader: FS,
      uniforms: {
        uColor: { value: new THREE.Color("#" + hex) }, uSol: uSolVista,
        uSombra: { value: new THREE.Vector3(...(P?.sombra ? P.sombra : tipo === "coral" ? [0.78, 0.78, 0.78] : crema ? [0.7, 0.66, 0.74] : negro ? [0.62, 0.64, 0.82] : [0.5, 0.53, 0.72])) },
        uLuz: { value: suave() && SE_LEE.test(m.name) ? 2 : P ? 1.9 : negro ? 1.45 : crema ? 1.0 : 1.12 }, uMetal: { value: tipo === "metal" || (suave() && ES_METAL.test(m.name)) ? 1 : 0 }, uGris: { value: x.cv_gris || 0 },
        // liquido: translúcido mientras la página no lo pase a crearLiquido (liquido.js, que lo recorta al nivel)
        uOpacidad: { value: opacidad }, uAtenuar,
        ...(grano ? { uPapel: { value: perfil ? (tipo === "toon" || tipo === "coral" ? x.cv_grano ?? 0 : 0) : tipo === "toon" && !P ? PAPEL[hex] ?? 0.2 : 0 } } : {}),
        ...(perfil ? { ...BANDAS, uVela: perfil.vela, uMas: { value: new THREE.Vector4(
          (perfil.bandas && tipo === "metal" ? juegoDeBandas(x.cv_bandas_pos, x.cv_bandas_gris) + 1 : 0) / 8, x.cv_moleteado ? 1 : 0, x.cv_parejo ? 1 : 0, Math.min(1, (x.cv_temblor ?? 0.09) / 0.25)) } } : {}),
      },
      ...(perfil ? { defines: { ...definesDe(perfil), ...conSuave(), ...(vidrio ? { VIDRIO: 1 } : {}) } } : GRANO || suave() ? { defines: { ...(GRANO ? { GRANO: 1 } : {}), ...conSuave() } } : {}),
      transparent: transl, depthWrite: !transl || velo, side: vidrio ? THREE.FrontSide : THREE.DoubleSide,
    });
    if (vidrio) {
      const u = nuevo.uniforms, capa = opacidad * opacidad * 0.6;
      u.uCentro = { value: new THREE.Vector3() };
      u.uVidrio = { value: new THREE.Vector3(capa, x.cv_brillo ?? 1, 0) };
      u.uVeloLienzo = uVeloLienzo;
      const mezcla = { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };
      Object.assign(nuevo, mezcla, { blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor });
      const brillo = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, defines: nuevo.defines, transparent: true, depthWrite: false, side: THREE.FrontSide,
        uniforms: { ...u, uVidrio: { value: new THREE.Vector3(capa, x.cv_brillo ?? 1, 1) } }, ...mezcla, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcColorFactor });
      // la segunda pasada no suma a secas: aclara sin pasarse de blanco («pantalla»). En ligera y alta la mezcla se hace
      // con los colores ya codificados del lienzo y la suma directa dejaba la funda y el frasco lavados en blanco.
      brillo.userData.perfil = perfil; brillo.userData.tipo = tipo; brillo.userData.hex = hex; brillo.name = m.name;
      nuevo.userData.brillo = brillo;
    }
    if (perfil) nuevo.userData.perfil = perfil;
    if (velo) nuevo.userData.velo = true;
  }
  if (tipo === "liquido") nuevo.userData.renderOrder = -1;
  nuevo.userData.tipo = tipo;
  nuevo.userData.hex = hex;
  if (perfil) nuevo.name = m.name;                    // Tlahcuilo: la pieza reconoce por nombre lo que prende y apaga (muestras)
  if (x.cv_moleteado) nuevo.userData.moleteado = true;
  cache.set(clave, nuevo);
  return nuevo;
}
/** Suelta los materiales de un perfil (Tlahcuilo, al soltar un nivel con poca memoria). @param {string} id */
export function soltarPerfil(id) {
  for (const [k, m] of cache) if (k.startsWith(id + "|")) { m.userData.brillo?.dispose(); m.dispose(); cache.delete(k); if (materiales.led === m) materiales.led = null; }
}

// casco invertido con el color oscuro de la pieza (solo lo tocable); no participa en el raycast
// material: opcional (p. ej. el realce coral de la guía, que comparte uniforms para pulsar)
export function contorno(malla, grosor, material = null) {
  const hull = new THREE.Mesh(malla.geometry, material || new THREE.ShaderMaterial({
    vertexShader: VS_CONTORNO, fragmentShader: FS_CONTORNO, side: THREE.BackSide,
    uniforms: { uGrosor: { value: grosor }, uColor: { value: oscuro() } },
  }));
  hull.raycast = () => {};
  if (!material) hull.userData.cvContorno = true;      // kit/calidad.js: en calidad ligera las piezas chicas van sin contorno (los realces no)
  malla.add(hull);
  return hull;
}
// Tlahcuilo: el contorno de todas las piezas va en la misma tinta (perfil.tinta, compartida: cambiarla es un valor)
/** @param {any} malla · @param {number} grosor en metros · @param {Perfil} perfil */
export function contornoTinta(malla, grosor, perfil) {
  const hull = contorno(malla, grosor, new THREE.ShaderMaterial({
    vertexShader: VS_CONTORNO, fragmentShader: FS_CONTORNO, side: THREE.BackSide, defines: { TLA: 1 },
    uniforms: { uGrosor: { value: grosor }, uColor: perfil.tinta, uVela: perfil.vela },
  }));
  hull.material.userData.perfil = perfil;
  hull.userData.cvContorno = true;
  return hull;
}

/** El contorno de una placa delgada pegada a otra pieza: una placa de tinta que asoma por los cuatro lados, apenas más delgada, así queda detrás de su cara.
 * No se junta con las demás (sinJuntar): juntar() rehace los contornos con la forma de la pieza. @param {any} malla · @param {number} ancho en metros · @param {Perfil} perfil */
export function marcoTinta(malla, ancho, perfil) {
  const hull = contornoTinta(malla, 0, perfil), g = malla.geometry; if (!g.boundingBox) g.computeBoundingBox();
  malla.updateWorldMatrix(true, false); const esc = malla.getWorldScale(new THREE.Vector3()), lado = g.boundingBox.getSize(new THREE.Vector3()), c = g.boundingBox.getCenter(new THREE.Vector3());
  const m = [lado.x * esc.x, lado.y * esc.y, lado.z * esc.z], fino = m.indexOf(Math.min(...m)), [x, y, z] = m.map((v, i) => (i === fino ? v * 0.8 : v + 2 * ancho));
  hull.geometry = new THREE.BoxGeometry(x / esc.x, y / esc.y, z / esc.z).translate(c.x, c.y, c.z); hull.material.side = THREE.FrontSide;
  return hull;
}

// ---------------------------------------------------------------- juntar mallas (10 dic, pedido de C)
// Cada malla es una llamada de dibujo, y otra su contorno: un instrumento de 60 mallas pasa de 100 llamadas. juntar() funde
// en UNA malla las piezas opacas (toon, metal, coral) de cada cuerpo rígido, con el color de cada una en sus vértices, y
// en otra sus contornos; los grabados planos, en una tercera. Las mallas originales se quedan en su lugar con un material
// que no se dibuja: siguen sirviendo para tocar (raycast), para medir cajas y para colgarles el realce de la guía y de
// «Conocer» (kit/resaltado.js prende uElegida en la junta de la parte elegida para que no se atenúe).
//   juntar(raiz, { cuerpoDe, sinJuntar }) → { antes, despues, ms } (llamadas que ahorra: antes − despues; ms: lo que tardó)
//     cuerpoDe(malla) → el nodo que se mueve como una sola cosa y contiene a la malla (p. ej. la perilla, el revólver);
//                       si regresa null va con lo que no se mueve (raiz). Nada entre la malla y su cuerpo puede moverse.
//     sinJuntar(malla) → true para dejarla como está: piezas cuyo material cambia en vivo (color, opacidad) o que se
//                       ocultan solas. Vidrio, líquido, llama, luz y LED nunca se juntan; tampoco lo marcado «_detalle».
// Se llama UNA vez, con el modelo ya armado (materialNPR y contorno() puestos) y antes de contornosChicos().
const CLASE_TOON = new Set(["toon", "metal", "coral"]);
const ocultos = new Map();
function materialOculto(m) {                            // no se dibuja; conserva cara y userData (tipo, hex) para raycast y realces
  let o = ocultos.get(m);
  if (!o) { o = new THREE.MeshBasicMaterial({ visible: false, side: m.side }); o.name = m.name; o.userData = m.userData; ocultos.set(m, o); }
  return o;
}
export function juntar(raiz, { cuerpoDe = () => null, sinJuntar = () => false } = /** @type {Record<string, any>} */ ({})) {
  raiz.updateMatrixWorld(true);
  const grupos = new Map();
  raiz.traverse((o) => {
    if (!o.isMesh || o.isSkinnedMesh || o.userData.cvContorno || o.userData.cvJunta || o.morphTargetInfluences?.length) return;
    const g = o.geometry, m = o.material, tipo = m?.userData?.tipo;
    if (!g?.attributes?.position || !g.attributes.normal || Array.isArray(m)) return;
    const clase = CLASE_TOON.has(tipo) && m.isShaderMaterial && m.uniforms.uOpacidad?.value === 1 && !m.transparent ? "toon"
      : tipo === "plano" && m.isMeshBasicMaterial && !m.map && !m.transparent ? "plano" : null;
    if (!clase || sinJuntar(o)) return;
    const cuerpo = cuerpoDe(o) || raiz;
    for (let p = o; p && p !== cuerpo; p = p.parent) if (!p.visible || p.userData?.cv_detalle || /_detalle/.test(p.name)) return;
    let G = grupos.get(cuerpo); if (!G) grupos.set(cuerpo, G = { toon: [], plano: [] });
    G[clase].push(o);
  });
  const inv = new THREE.Matrix4(), mat = new THREE.Matrix4(), nm = new THREE.Matrix3(), v = new THREE.Vector3(), esc = new THREE.Vector3();
  // geometría fundida en el espacio del cuerpo; tramos: [{ o, a (primer vértice), n }]
  const fundir = (cuerpo, mallas) => {
    let nv = 0, ni = 0;
    for (const o of mallas) { const g = o.geometry; nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
    const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni), tramos = [];
    inv.copy(cuerpo.matrixWorld).invert();
    let a = 0, b = 0;
    for (const o of mallas) {
      const g = o.geometry, P = g.attributes.position, Nn = g.attributes.normal, n = P.count, I = g.index, k = I ? I.count : n;
      mat.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(mat);
      const volteada = mat.determinant() < 0;
      for (let i = 0; i < n; i++) {
        v.fromBufferAttribute(P, i).applyMatrix4(mat); pos[(a + i) * 3] = v.x; pos[(a + i) * 3 + 1] = v.y; pos[(a + i) * 3 + 2] = v.z;
        v.fromBufferAttribute(Nn, i).applyMatrix3(nm).normalize(); nor[(a + i) * 3] = v.x; nor[(a + i) * 3 + 1] = v.y; nor[(a + i) * 3 + 2] = v.z;
      }
      for (let i = 0; i + 2 < k; i += 3) {
        const x = I ? I.getX(i) : i, y = I ? I.getX(i + 1) : i + 1, z = I ? I.getX(i + 2) : i + 2;
        idx[b + i] = a + x; idx[b + i + 1] = a + (volteada ? z : y); idx[b + i + 2] = a + (volteada ? y : z);
      }
      tramos.push({ o, a, n }); a += n; b += k;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    geo.computeBoundingSphere(); geo.computeBoundingBox();
    return { geo, tramos, nv };
  };
  const nueva = (cuerpo, geo, material, nombre) => {
    const j = new THREE.Mesh(geo, material); j.name = nombre; j.userData.cvJunta = true; j.raycast = () => {}; cuerpo.add(j); return j;
  };
  let antes = 0, despues = 0;
  const t0 = performance.now();
  for (const [cuerpo, G] of grupos) {
    // --- contornos (antes de cambiar materiales: su color sale del material de la pieza)
    const cascos = G.toon.map((o) => [o, o.children.find((h) => h.userData.cvContorno)]).filter(([, h]) => h);
    // lo normal es que todas las piezas del cuerpo lleven contorno: entonces la geometría se funde una sola vez y las
    // dos juntas (piezas y contornos) comparten posiciones, normales e índices
    const comun = G.toon.length > 1 && cascos.length === G.toon.length ? fundir(cuerpo, G.toon) : null;
    if (cascos.length > 1) {
      const F = comun || fundir(cuerpo, cascos.map(([o]) => o)), { tramos, nv } = F;
      let geo = F.geo;
      if (comun) {
        geo = new THREE.BufferGeometry();
        geo.setAttribute("position", comun.geo.attributes.position); geo.setAttribute("normal", comun.geo.attributes.normal); geo.setIndex(comun.geo.index);
        geo.boundingSphere = comun.geo.boundingSphere.clone(); geo.boundingBox = comun.geo.boundingBox.clone();
      }
      const col = new Float32Array(nv * 3), gro = new Float32Array(nv), rad = new Float32Array(nv);
      tramos.forEach(({ o, a, n }, t) => {
        const h = cascos[t][1], c = h.material.uniforms.uColor.value, gr = h.material.uniforms.uGrosor.value;
        if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
        o.getWorldScale(esc);
        const r = o.geometry.boundingSphere.radius * Math.max(esc.x, esc.y, esc.z);      // misma cuenta que contornosChicos
        for (let i = a; i < a + n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; gro[i] = gr; rad[i] = r; }
        o.remove(h); h.material.dispose();
      });
      geo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
      geo.setAttribute("aGrosor", new THREE.BufferAttribute(gro, 1));
      geo.setAttribute("aRadio", new THREE.BufferAttribute(rad, 1));
      const pc = cascos[0][1].material.userData.perfil;      // Tlahcuilo: la tinta y la vela del nivel
      const j = nueva(cuerpo, geo, new THREE.ShaderMaterial({ vertexShader: VS_CONTORNO_J, fragmentShader: FS_CONTORNO_J, side: THREE.BackSide,
        ...(pc ? { defines: { TLA: 1 } } : {}), uniforms: { uMinRadio: { value: 0 }, ...(pc ? { uTinta: pc.tinta, uVela: pc.vela } : {}) } }), "cv_junta_contorno");
      j.userData.cvContornoJunto = true;
      antes += cascos.length; despues += 1;
    }
    // --- piezas opacas
    if (G.toon.length > 1) {
      const { geo, tramos, nv } = comun || fundir(cuerpo, G.toon);
      const col = new Float32Array(nv * 3), som = new Uint8Array(nv * 4), par = new Uint8Array(nv * 4), b8 = (x) => Math.max(0, Math.min(255, Math.round(x * 255)));
      const pf = G.toon[0].material.userData.perfil, mas = pf ? new Uint8Array(nv * 4) : null, grano = pf ? !!pf.grano : GRANO;
      for (const { o, a, n } of tramos) {
        const u = o.material.uniforms, c = u.uColor.value, s = u.uSombra.value;
        const S = [b8(s.x), b8(s.y), b8(s.z), u.uMetal.value > 0.5 ? 255 : 0], Q = [b8(u.uLuz.value / 2), b8(u.uGris.value), b8(u.uPapel?.value ?? 0), 0];
        const M = mas && u.uMas ? [b8(u.uMas.value.x), b8(u.uMas.value.y), b8(u.uMas.value.z), b8(u.uMas.value.w)] : null;
        for (let i = a; i < a + n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; som.set(S, i * 4); par.set(Q, i * 4); if (M) mas.set(M, i * 4); }
      }
      geo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
      geo.setAttribute("aSombra", new THREE.BufferAttribute(som, 4, true));
      geo.setAttribute("aPar", new THREE.BufferAttribute(par, 4, true));
      if (mas) geo.setAttribute("aMas", new THREE.BufferAttribute(mas, 4, true));
      nueva(cuerpo, geo, new THREE.ShaderMaterial({
        vertexShader: VS, fragmentShader: FS, side: THREE.DoubleSide, defines: { JUNTO: 1, ...conSuave(), ...(pf ? definesDe(pf) : GRANO ? { GRANO: 1 } : {}) },
        uniforms: { uSol: uSolVista, uOpacidad: { value: 1 }, uAtenuar, uElegida: { value: 0 }, ...(grano ? { uPapel: { value: 1 } } : {}), ...(pf ? { ...BANDAS, uVela: pf.vela } : {}) },
      }), "cv_junta");
      for (const o of G.toon) o.material = materialOculto(o.material);
      antes += G.toon.length; despues += 1;
    }
    // --- grabados planos
    if (G.plano.length > 1) {
      const { geo, tramos, nv } = fundir(cuerpo, G.plano);
      const col = new Float32Array(nv * 3);
      for (const { o, a, n } of tramos) { const c = o.material.color; for (let i = a; i < a + n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; } }
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      nueva(cuerpo, geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: G.plano[0].material.side }), "cv_junta_plano");
      for (const o of G.plano) o.material = materialOculto(o.material);
      antes += G.plano.length; despues += 1;
    }
  }
  for (let p = raiz; p; p = p.parent) if (p.userData) delete p.userData.cvDetalles;      // kit/calidad.js detalleLejano: que rehaga su lista
  return { antes, despues, ms: Math.round(performance.now() - t0) };
}

// Rayas que no se pierden (pedido de G, 24 dic): en ligera (un punto por pixel, sin suavizado) una raya de escala más delgada que un pixel solo
// se pinta si cae en el centro de uno, y en la regla faltaban justo las rayas que había que leer. Cada triángulo muy alargado de un grabado
// lleva además una línea por su lado más largo: una línea mide al menos un pixel a cualquier distancia, y va por dentro de la raya (de cerca no se nota).
/** @param {any} malla un grabado plano o su junta · @returns {any} las líneas, ya colgadas de la malla, o null si no tiene rayas delgadas */
const GRUPO_RAYAS = 8, RAYA_MAX = 0.015;      // cuántas rayas de largo parecido (entre 0.75 y 1.33 veces) hacen una escala · lo más que mide una marca (m)
export function rayasFinas(malla, proporcion = 6) {
  const g = malla.geometry, p = g?.attributes?.position; if (!p || malla.children.some((/** @type {any} */ c) => c.userData.cvRayas)) return null;
  const ix = g.index, col = g.attributes.color, n = ix ? ix.count : p.count, pos = [], cs = [], vistas = new Set(), v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], ab = new THREE.Vector3(), ac = new THREE.Vector3();
  malla.updateWorldMatrix(true, false); const mw = malla.matrixWorld.elements, escala = Math.hypot(mw[0], mw[1], mw[2]);      // el brillo a lo largo de un tubo también es un triángulo alargado, pero mide centímetros
  for (let t = 0; t + 2 < n; t += 3) {
    const i = [0, 1, 2].map((k) => (ix ? ix.getX(t + k) : t + k)); for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(p, i[k]);
    let L = 0, k0 = 0; for (let k = 0; k < 3; k++) { const d = v[k].distanceTo(v[(k + 1) % 3]); if (d > L) { L = d; k0 = k; } }
    const area2 = ab.subVectors(v[1], v[0]).cross(ac.subVectors(v[2], v[0])).length(); if (!(L > 0) || !(area2 > 0) || L * L < proporcion * area2 || L * escala > RAYA_MAX) continue;      // alto = area2 / L
    // la línea va por el eje de la raya, no por la diagonal del cuadro (1.4.3: la diagonal cruzaba de un renglón de pixeles
    // al otro y engordaba la punta). El lado corto es el opuesto al vértice donde se juntan los dos largos; el eje sale de
    // su punto medio y es paralelo al lado mediano. Los dos triángulos de un cuadro dan la misma línea: se pone una.
    const ka = (k0 + 2) % 3, kb = k0, kc = (k0 + 1) % 3;                 // lado largo: kb→kc. El tercero es ka
    const corto = v[ka].distanceTo(v[kb]) <= v[ka].distanceTo(v[kc]) ? [ka, kb, kc] : [ka, kc, kb];      // [a, b] lado corto, c la punta lejana
    const m = ab.addVectors(v[corto[0]], v[corto[1]]).multiplyScalar(0.5), f = ac.subVectors(v[corto[2]], v[corto[0]]).add(m);
    const llave = [m, f].map((q) => [q.x, q.y, q.z].map((x) => Math.round(x * 1e5)).join(",")).sort().join("|"); if (vistas.has(llave)) continue; vistas.add(llave);
    pos.push(m.x, m.y, m.z, f.x, f.y, f.z); if (col) for (const k of [corto[0], corto[2]]) cs.push(col.getX(i[k]), col.getY(i[k]), col.getZ(i[k]));
  }
  // solo las marcas de una escala: vienen en grupo, muchas del mismo largo. Un brillo del vidrio o un trazo suelto también son triángulos
  // alargados, pero van solos o de a pocos; con línea parecían marcas junto a los grados (aviso de D, 25 dic)
  { const n0 = pos.length / 6, largo = new Float32Array(n0), orden = []; for (let a = 0; a < n0; a++) { largo[a] = Math.hypot(pos[a * 6 + 3] - pos[a * 6], pos[a * 6 + 4] - pos[a * 6 + 1], pos[a * 6 + 5] - pos[a * 6 + 2]); orden.push(a); }
    orden.sort((a, b) => largo[a] - largo[b]); const p2 = [], c2 = []; let j0 = 0, j1 = 0;
    for (let k = 0; k < n0; k++) { const a = orden[k], L = largo[a]; while (largo[orden[j0]] < L * 0.75) j0++; while (j1 < n0 && largo[orden[j1]] <= L * 1.33) j1++; if (j1 - j0 < GRUPO_RAYAS) continue;
      for (let q = 0; q < 6; q++) { p2.push(pos[a * 6 + q]); if (col) c2.push(cs[a * 6 + q]); } }
    pos.length = 0; pos.push(...p2); cs.length = 0; cs.push(...c2); }
  if (!pos.length) return null;
  // qué tan juntas están las rayas (la mediana de la distancia de cada una a su vecina): cuando en pantalla quedan a menos
  // de unos 2.5 px, las líneas llenarían el espacio como una franja, así que se desvanecen (aviso de G, 24 dic)
  const nL = pos.length / 6, salto = Math.max(1, Math.ceil(nL / 600)), cerca = [];
  for (let a = 0; a < nL; a += salto) { let d2 = Infinity; for (let b = 0; b < nL; b++) { if (b === a) continue; const dx = pos[a * 6] + pos[a * 6 + 3] - pos[b * 6] - pos[b * 6 + 3], dy = pos[a * 6 + 1] + pos[a * 6 + 4] - pos[b * 6 + 1] - pos[b * 6 + 4], dz = pos[a * 6 + 2] + pos[a * 6 + 5] - pos[b * 6 + 2] - pos[b * 6 + 5], q = dx * dx + dy * dy + dz * dz; if (q > 1e-12 && q < d2) d2 = q; } if (d2 < Infinity) cerca.push(Math.sqrt(d2) / 2); }
  cerca.sort((a, b) => a - b); const separa = cerca.length ? cerca[cerca.length >> 1] : 0, vM = new THREE.Vector3(), vT = new THREE.Vector2();
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); if (col) geo.setAttribute("color", new THREE.Float32BufferAttribute(cs, 3));
  const mat = new THREE.LineBasicMaterial({ color: col ? 0xffffff : malla.material.color, vertexColors: !!col, depthWrite: false, transparent: true }), l = new THREE.LineSegments(geo, mat);
  l.name = "cv_rayas"; l.userData.cvRayas = true; l.renderOrder = malla.renderOrder; l.onBeforeRender = (/** @type {any} */ r, _e, /** @type {any} */ cam) => {
    let px = 99; if (separa) { const e = l.matrixWorld.elements, esc = Math.hypot(e[0], e[1], e[2]), alto = r.getDrawingBufferSize(vT).y / 2 * cam.projectionMatrix.elements[5];
      px = separa * esc * alto / (cam.isPerspectiveCamera ? Math.max(1e-6, -vM.setFromMatrixPosition(l.matrixWorld).applyMatrix4(cam.matrixWorldInverse).z) : 1); }
    mat.opacity = Math.min(1, Math.max(0, (px - 2) / 0.6)); l.userData.cvPx = px;
    mat.colorWrite = mat.opacity > 0 && malla.material?.visible !== false;      // si la pieza esconde el grabado por su material, las líneas también
  };
  malla.add(l); return l;
}

export function materialRealce(color = "#a8323e") {   // contorno grueso de color para resaltar un control
  return new THREE.ShaderMaterial({
    vertexShader: VS_CONTORNO, fragmentShader: FS_CONTORNO, side: THREE.BackSide, depthWrite: false,
    uniforms: { uGrosor: { value: 0.0018 }, uColor: { value: new THREE.Color(color) } },
  });
}

export function halo() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, "rgba(255,255,255,1)");
  r.addColorStop(0.35, "rgba(255,240,190,.55)");
  r.addColorStop(1, "rgba(255,240,190,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
