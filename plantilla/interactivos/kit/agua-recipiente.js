// Kit · Tlahcuilo: agua y vidrio de verdad en un recipiente redondo, sin three y sin modelos (nació en la probeta modelo, de E; 24 dic).
// Por cada punto de la pantalla se sigue un rayo que se desvía al entrar al vidrio, al agua y al salir (ley de Snell; índices 1.50 y 1.333).
// Por eso el agua voltea lo que hay atrás y lo que está dentro se ve más ancho. Es la segunda puerta de Tlahcuilo: para piezas que no cargan
// three. Si la pieza ya es 3D, usa kit/agua.js.
//
//   const A = crearAguaRecipiente(lienzo, { recipiente: { radio_cm: 1.29, pared_cm: 0.17, boca_cm: 22.4, pico_cm: 0.8, pico_hacia: [-0.9, 0.44], menisco_cm: [0.10, 0.13] }, figuras, niveles, nivel: "alta", alListo, alFallar });
//   niveles: { ligera: { pasos, puntos }, media: …, alta: … }, de menos a más. Los trae la pieza en su niveles.json; cómo lo lee es cosa suya
//   A.calidad("ligera") cambia de nivel sin recargar; «deluxe» usa el más alto que haya · A.medir(ancho, alto) pone el lienzo a su tamaño
//   A.dibuja({ centro, k, dist, t, ojo, alto, recipientes: [{ x, nivel, tipo, y, ola, giro }], burbujas: [{ x, y, z, r, en }] })
//   const o = crearOla(1.29); o.golpe(lado, fondo, anillo); o.paso(dt); o.o → la superficie que se mece
//
// menisco_cm (opcional): cuánto se trepa el agua por el vidrio y en qué ancho se le quita. Sin decirlo, 0.10 y 0.13, como siempre.
// figuras: una o varias { tipos, forma, color }. Con varias, la primera se prepara al abrir y las demás después, mientras ya se juega: pon primero lo
// que sale en la primera escena. A.listoPara([1, 3]) dice si ya se pueden dibujar esas. Es el GLSL de lo que se mete al agua: forma trae  float solido(vec3 p, int tipo)  en cm desde el centro de la cosa;
// color,  vec3 pinta(vec3 pm, vec3 d, int k, int tipo)  en el punto pm del recipiente k. Pueden usar ruido, fbm, alto, causticas, cuarto, aSolido
// y normalS. tipo 0 es nada. cuarto: GLSL con  vec3 cuarto(vec3 o, vec3 d)  (lo que se refleja y se dobla) y  vec3 lejos(vec3 o, vec3 d, bool fina).
// La cámara puede ver desde arriba (alto): la escala va en el frente y el agua en medio, así que desde arriba parece marcar más. Es la paralaje
// de verdad. Medidas en centímetros, con y = 0 en el piso de adentro. Hasta dos recipientes y 16 burbujas.
const VERT = `#version 300 es
in vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }`;

const f = (/** @type {number} */ v) => v.toFixed(4);
const cabeza = (/** @type {any} */ R) => `#version 300 es
precision highp float;
out vec4 salida;
uniform vec2 uCentro;          // punto de la pantalla (px del lienzo, desde abajo) donde queda la cámara
uniform float uEsc, uDist, uT, uAlto; // cm por px, distancia del ojo, segundos, cuánto más arriba está el ojo (cm)
uniform vec2 uOjo;             // a qué x, y mira de frente
uniform int uTubos, uPasos, uCero;   // uCero siempre vale 0: así el compilador de Windows no desenrolla los ciclos
uniform vec4 uTubo[2];         // x, nivel, tipo del sólido (0 nada), y del sólido
uniform vec4 uOla[2];          // vaivén en x, vaivén en z, ola redonda, giro del sólido
uniform vec4 uBurb[16];        // x, y, z, radio (z trae +100 si es del segundo recipiente)
const float RI = ${f(R.radio_cm)}, RO = ${f(R.radio_cm + R.pared_cm)}, BOCA = ${f(R.boca_cm)}, PICO = ${f(R.pico_cm || 0)}, N_V = 1.50, N_A = 1.333;
const vec2 MENISCO = vec2(${(R.menisco_cm || [0.10, 0.13]).map(f)});
const vec2 HACIA = normalize(vec2(${(R.pico_hacia || [-0.9, 0.435]).map(f)}));      // a dónde apunta el pico (x, z). Si no se dice: a la izquierda y un poco hacia quien mira
`;
const RUIDOS = /* glsl */`
float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ruido(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y), mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p) { return .5 * ruido(p) + .25 * ruido(p * 2.03 + 3.) + .125 * ruido(p * 4.1 + 7.) + .0625 * ruido(p * 8.2 + 1.); }

`;
const CUARTO = /* glsl */`
// ---- el cuarto: pared oscura con dos lámparas suaves. Lo que el agua voltea y dobla
float franja(float x, float a, float b, float s) { return smoothstep(a - s, a + s, x) * (1. - smoothstep(b - s, b + s, x)); }
vec3 pared(vec2 p, float lamparas) {
  float v = smoothstep(-6., 30., p.y);
  vec3 c = mix(vec3(.006, .012, .024), vec3(.012, .026, .052), v);
  c += vec3(.012, .040, .070) * exp(-dot(p - vec2(0., 13.), p - vec2(0., 13.)) * vec2(.010, .010).x);
  c += lamparas * vec3(.62, .86, 1.0) * .95 * franja(p.x, -10.2, -7.4, .55) * smoothstep(-3., 4., p.y) * (1. - smoothstep(27., 34., p.y));
  c += lamparas * vec3(1.0, .62, .32) * .80 * franja(p.x, 8.6, 9.9, .40) * smoothstep(2., 8., p.y) * (1. - smoothstep(22., 29., p.y));
  return c;
}
// ---- la mesa y la pared del fondo. Sin sombras ni reflejos con forma: lo único que se debe reconocer es lo que está sobre la mesa
const float FONDO = -90., MESA = -1.2;
vec3 lejos(vec3 o, vec3 d, bool fina) {
  bool mesa = false; vec3 p = o;
  if (d.y < 0.) { float t = (MESA - o.y) / d.y; vec3 q = o + d * t; if (q.z > FONDO) { mesa = true; p = q; d.y = -d.y; } }
  vec3 w = p + d * ((FONDO - p.z) / min(d.z, -.02)); float v = smoothstep(-4., 60., w.y);
  vec3 c = mix(vec3(.0040, .0085, .0165), vec3(.002, .004, .008), v) + vec3(.007, .022, .036) * exp(-dot(w.xy - vec2(4., 16.), w.xy - vec2(4., 16.)) * .0011);
  if (!mesa) return c;
  // la mesa: piedra oscura y pulida, con la luz que sale del pie de cada recipiente
  float cerca = smoothstep(FONDO, 0., p.z), grano = fina ? ruido(p * vec3(2.2, 1., 2.2)) * .5 + ruido(p * vec3(9., 1., 9.)) * .5 : .5; vec3 m = vec3(.013, .020, .031) * (.75 + .5 * grano) + c * mix(.42, .16, cerca) * (.8 + .4 * grano);
  for (int k = 0; k < uTubos; k++) { vec2 q = vec2(p.x - uTubo[k].x, p.z) * vec2(.16, .10); m += vec3(.030, .085, .115) * exp(-dot(q, q)) * (.8 + .4 * grano); }
  return mix(c, m, smoothstep(FONDO, -12., p.z));      // al fondo la mesa se pierde en la pared: ninguna raya recta los separa
}
// lo que se refleja o se dobla: las lámparas y las paredes de cerca. Barato: se puede llamar varias veces. El fondo (lejos) solo se mira al final
vec3 cuarto(vec3 o, vec3 d) {
  vec3 c = pared((o + d * ((-15. - o.z) / min(d.z, -.12))).xy, 1.) * .8;
  float izq = smoothstep(.55, .75, -d.x) * smoothstep(-.5, .1, d.y + .25) * (1. - smoothstep(.35, .7, abs(d.y)));
  float der = smoothstep(.80, .90, d.x) * (1. - smoothstep(.25, .5, abs(d.y)));
  vec3 lado = vec3(.008, .016, .030) + vec3(.62, .86, 1.) * .75 * izq + vec3(1., .66, .38) * .45 * der + vec3(.05, .08, .12) * smoothstep(.3, 1., d.y);
  return mix(c, lado, smoothstep(-.34, -.06, d.z));       // sin corte: en el oro se veía como mancha de orilla dura
}
`;
const AGUA = /* glsl */`
float fresnel(float c, float n1, float n2) { float r = (n1 - n2) / (n1 + n2); r *= r; return r + (1. - r) * pow(clamp(1. - c, 0., 1.), 5.); }

// ---- superficie del agua: sube junto al vidrio (menisco) y se mece
float alto(vec2 q, int k) { float r = length(q); return uTubo[k].y + MENISCO.x * exp(-(RI - min(r, RI)) / MENISCO.y) + dot(uOla[k].xy, q) / RI + uOla[k].z * cos(3.83 * r / RI); }

vec3 aSolido(vec3 p, int k) { p.y -= uTubo[k].w; float a = uOla[k].w, c = cos(a), s = sin(a); p.xy = mat2(c, -s, s, c) * p.xy; return p; }
// red de luz que el agua dibuja sobre lo que hay dentro
float causticas(vec3 p) { vec3 q = vec3(p.xz * 1.7 + p.y * vec2(.35, .2), uT * .35 + p.y * .15); float a = abs(ruido(q * 1.6) - .5), b = abs(ruido(q * 2.7 + 9.) - .5); return pow(1. - min(1., (a + b) * 2.1), 3.); }
vec3 cuerpo(vec3 p, float largo, int k) { float h = max(0., uTubo[k].y - p.y), brillo = causticas(vec3(p.x * .8, p.y * .35, p.z * .8)); return vec3(.010, .078, .125) * (1. - exp(-largo * .55)) * (.42 + 1.15 * exp(-h * .42)) * (.86 + .55 * brillo); }
`;
const NORMAL = /* glsl */`
vec3 normalS(vec3 p, int tipo) { vec3 n = vec3(0.); for (int i = uCero; i < 4; i++) { vec3 e = i == 0 ? vec3(1., -1., -1.) : i == 1 ? vec3(-1., -1., 1.) : i == 2 ? vec3(-1., 1., -1.) : vec3(1.); n += e * solido(p + e * .004, tipo); } return normalize(n); }
`;
const RAYO = /* glsl */`
vec2 cilindro(vec3 o, vec3 d, float r) { float a = dot(d.xz, d.xz), b = dot(o.xz, d.xz), c = dot(o.xz, o.xz) - r * r, h = b * b - a * c; if (h < 0.) return vec2(-1.); h = sqrt(h); return vec2(-b - h, -b + h) / a; }

// ---- la boca: el vidrio se abre hacia el pico (HACIA) y ahí el borde baja un poco. Más abajo es un cilindro y se resuelve sin buscar
float abre(vec3 p) { float w = clamp((p.y - BOCA) / 1.9 + 1., 0., 1.); if (w <= 0. || PICO <= 0.) return 0.; w = w * w * (3. - 2. * w); return PICO * w * w * exp(-11.4 * (1. - dot(p.xz, HACIA) / max(length(p.xz), 1e-4))); }
float borde(vec3 p) { return BOCA - .3 * abre(vec3(p.x, BOCA, p.z)); }
float radio(vec3 p) { return length(p.xz) - abre(p); }
vec3 afuera(vec3 p) { float r = max(length(p.xz), 1e-4), u = clamp((p.y - BOCA) / 1.9 + 1., 0., 1.); vec2 q = p.xz / r; if (u <= 0. || PICO <= 0.) return vec3(q.x, 0., q.y);
  float w = u * u * (3. - 2. * u), c = dot(q, HACIA), a = PICO * w * w * exp(-11.4 * (1. - c)); vec2 g = q - a * 11.4 * (HACIA - c * q) / r; return normalize(vec3(g.x, -a * 12. * u * (1. - u) / (1.9 * max(w, 1e-3)), g.y)); }
// por el rayo, dónde cruza la pared de radio r: s = 1 si viene de afuera, -1 si viene de adentro. -1: no la cruza
float pega(vec3 o, vec3 d, float r, float s, float t, float hasta, float lejano) { for (int i = uCero; i < 64; i++) { float h = (radio(o + d * t) - r) * s; if (h < .0006) return t; if (h > lejano || t > hasta) return -1.; t += max(h * .62, .0006); } return s > 0. ? -1. : t; }
// Un rayo, de principio a fin. Cada cosa cara (los objetos, su color, el fondo) aparece UNA sola vez en el texto: en Windows el programa se copia
// entero en cada llamada, y con diez copias tardaba más de dos minutos en abrir (24 dic). Si agregas algo, junta el dato y llama al final.
vec3 mira(vec3 o, vec3 d) {
  vec3 suma = vec3(0.), paso = vec3(1.), ox = vec3(0.); int k = -1, tipo = 0; float t1 = 0., t2 = 0.; bool arriba = false; float recorrido = 0.; bool directo = true, dado = false, agua = false;
  for (int i = uCero; i < uTubos; i++) if (k < 0) {
    vec3 a = o - vec3(uTubo[i].x, 0., 0.); vec2 c = cilindro(a, d, RO), g = cilindro(a, d, RO + PICO + .02); float y = a.y + d.y * g.x, z = a.y + d.y * g.y; bool b = PICO > 0. && g.x > 0. && max(y, z) > BOCA - 2.2 && min(y, z) < BOCA;      // y: donde el rayo entra, z: donde sale. Mirando desde arriba entra por encima de la boca y baja: sin z faltaba la orilla de atrás y quedaban picos
    float h = c.x; if (b) h = pega(a, d, RO, 1., g.x, g.y, 1e3); if (h > 0.) { k = i; t1 = h; t2 = c.y; arriba = b; } }
  if (k >= 0) {
    ox = vec3(uTubo[k].x, 0., 0.); o -= ox; tipo = int(uTubo[k].z + .5);
    vec3 p = o + d * t1, n; float filo = borde(p); bool fuera = p.y > filo, sigue = true;              // fuera: por encima de la boca, solo lo que cuelga
    o = p;
    if (!fuera) {
      directo = false; float labio = exp(-pow((p.y - filo + .12) / .10, 2.));                        // el labio de la boca: un aro de vidrio más grueso
      n = afuera(p); n = normalize(n + vec3(0., labio * .7 * sign(p.y - filo + .12), 0.));
      float F = fresnel(dot(-d, n), 1., N_V); suma += F * cuarto(p + ox, reflect(d, n)) + labio * vec3(.10, .15, .19); paso *= (1. - F) * vec3(.975, .992, .985);
      d = refract(d, n, 1. / N_V); float ti = cilindro(o, d, RI).x; if (arriba) { float v = max(-dot(d, n), .05); ti = (RO - RI) / v; for (int i = uCero; i < 3; i++) ti += (radio(o + d * ti) - RI) / v; if (radio(o + d * ti) > RI + .01) ti = -1.; } vec3 dv = d;
      if (ti < 0.) { sigue = false; paso *= vec3(.82, .93, .90); }                                  // solo cruza la pared
      else {
        p = o + d * ti; n = afuera(p); agua = p.y < alto(p.xz, k); vec3 dentro = refract(d, n, N_V / (agua ? N_A : 1.));
        if (dentro == vec3(0.)) { sigue = false; o = p; d = reflect(dv, n); }
        else { if (!agua) suma += paso * fresnel(abs(dot(dv, n)), N_V, 1.) * cuarto(p + ox, reflect(dv, n)) * .6 * (arriba ? smoothstep(0., .15, abs(dot(dv, n))) : 1.); d = dentro; o = p + d * .0005; } }
      if (!sigue) { float te = cilindro(o, d, RO).y; if (arriba) te = pega(o, d, RO, -1., .06, 9., 1e3); o += d * te; n = -afuera(o); vec3 f = refract(d, n, N_V); d = f == vec3(0.) ? reflect(d, n) : f; }
    }
    if (sigue) {
      for (int cruce = uCero; cruce < 4; cruce++) {
        float fin = fuera ? max(0., t2 - t1) : cilindro(o, d, RI).y; if (arriba) fin = max(0., pega(o, d, RI, -1., fuera ? .45 : .06, 9., 1e3)); float corte = fin; bool cruza = false; float y0 = o.y - uTubo[k].y, y1 = o.y + d.y * fin - uTubo[k].y;
        // ¿el rayo atraviesa la superficie antes de salir?
        if (!fuera && (min(abs(y0), abs(y1)) < .75 || y0 * y1 < 0.)) {
          float a = 0., b = fin; for (int i = uCero + 1; i <= 32; i++) { b = fin * (.5 - .5 * cos(3.14159 * float(i) / 32.)); vec3 q = o + d * b; if ((q.y < alto(q.xz, k)) != agua && length(q.xz) < RI) { cruza = true; break; } a = b; }
          if (cruza) { for (int j = uCero; j < 7; j++) { float m = .5 * (a + b); vec3 w = o + d * m; if ((w.y < alto(w.xz, k)) != agua) b = m; else a = m; } corte = b; } }
        // burbujas
        if (agua) for (int i = uCero; i < 16; i++) { vec4 B = uBurb[i]; bool otro = B.z > 50.; if (B.w > 0. && (otro ? 1 : 0) == k) { vec3 oc = o - vec3(B.x, B.y, otro ? B.z - 100. : B.z); float b = dot(oc, d), h = b * b - dot(oc, oc) + B.w * B.w; if (h > 0. && -b > 0. && -b < corte) { vec3 m = (oc + d * (-b - sqrt(h))) / B.w; float borde = 1. - abs(dot(m, d)); suma += paso * (vec3(.55, .8, .95) * pow(borde, 3.) + vec3(1.) * pow(max(0., dot(m, normalize(vec3(-.6, .6, .55)))), 24.)); paso *= 1. - .75 * pow(borde, 2.); } } }
        if (tipo > 0) { float s = 0.; for (int i = uCero; i < uPasos; i++) { float h = solido(aSolido(o + d * s, k), tipo); if (h < .006) { dado = true; break; } s += h; if (s > corte) break; } if (dado) { o += d * s; if (agua) recorrido += s; break; } }
        if (agua) recorrido += corte;
        p = o + d * corte;
        if (!cruza) { o = p; break; }
        float luce = (.35 + .65 * smoothstep(.35, 1., length(p.xz) / RI)) * (1. - .8 * abs(d.y)); if (MENISCO.x > .15) luce = mix(1.5 * exp(-p.z * p.z / .16), luce, smoothstep(.05, .22, abs(d.y)));      // al ras, la luz marca el filo de la curva; si no, se veía una franja plana
        suma += paso * vec3(.16, .40, .52) * luce;       // la superficie recoge la luz del cuarto, más en la orilla
        vec2 e = vec2(.01, 0.); vec3 ns = normalize(vec3(alto(p.xz - e.xy, k) - alto(p.xz + e.xy, k), .02, alto(p.xz - e.yx, k) - alto(p.xz + e.yx, k))); if (dot(ns, d) > 0.) ns = -ns;
        float n1 = agua ? N_A : 1., n2 = agua ? 1. : N_A; vec3 r = refract(d, ns, n1 / n2), rr = reflect(d, ns);
        if (r == vec3(0.)) d = rr;                                                                   // por dentro, la superficie es un espejo
        else { float Fs = fresnel(dot(-d, ns), n1, n2); suma += paso * Fs * cuarto(p + ox, rr); paso *= 1. - Fs; d = r; agua = !agua; }
        o = p + d * .004;
      }
      if (arriba && !dado) { float b = borde(o); if (o.y < b) { directo = false; n = -afuera(o); suma += paso * (smoothstep(-1.9, -.7, o.y - BOCA) * fresnel(abs(dot(d, n)), 1., N_V) * cuarto(o + ox, reflect(d, n)) * .8 + exp(-pow((o.y - b + .07) / .06, 2.)) * vec3(.08, .12, .15)); } }      // la pared de atrás, con su borde
      if (!dado && !fuera) { n = -afuera(o); vec3 f = refract(d, n, agua ? N_A : 1.); d = f == vec3(0.) ? reflect(d, n) : f; }
    }
  }
  vec3 tinte = exp(-recorrido * vec3(.090, .022, .010)); if (recorrido > 0.) suma += paso * cuerpo(o, recorrido, k);
  if (dado) suma += paso * tinte * pinta(o, d, k, tipo);
  else { if (!directo) suma += paso * tinte * cuarto(o + ox, d); float v = directo ? 1. : .75 * (1. - smoothstep(-.42, -.06, d.z)); if (v > 0.) suma += paso * tinte * lejos(o + ox, d, directo) * v; }      // sin corte: en la superficie se veían dos muescas
  return suma;
}
void main() {
  vec2 q = (gl_FragCoord.xy - uCentro) * uEsc; vec3 c = mira(vec3(uOjo.x, uOjo.y + uAlto, uDist), normalize(vec3(q.x, q.y - uAlto, -uDist)));
  c = c / (1. + c * .35); c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
  salida = vec4(c + (hash(vec3(gl_FragCoord.xy, 1.)) - .5) / 255., 1.);
}`;

/** Compila sin detener la página: mientras tanto «listo» es false y dibuja() no hace nada. alListo(ms) avisa cada vez que un juego de figuras queda (y otra vez, si el celular le quitó la
 * tarjeta al cambiar de app y se la devolvió); alFallar(), si no se pudo o si no hay WebGL 2.
 * @param {HTMLCanvasElement} lienzo  @param {Record<string, any>} opciones  @returns null si el equipo no tiene WebGL 2 */
export function crearAguaRecipiente(lienzo, { recipiente, figuras, cuarto = CUARTO, niveles, nivel = "alta", alListo, alFallar }) {
  const gl = lienzo.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" }); if (!gl) { alFallar?.(); return null; }
  const grupos = [figuras].flat().map((g) => ({ tipos: g.tipos, FRAG: cabeza(recipiente) + RUIDOS + cuarto + AGUA + g.forma + NORMAL + g.color + RAYO, prog: /** @type {any} */ (null), U: /** @type {any} */ (null) }));
  const cual = (/** @type {string} */ id, /** @type {string} */ si) => (niveles[id] ? id : id === "deluxe" ? /** @type {string} */ (Object.keys(niveles).at(-1)) : si); nivel = cual(nivel, Object.keys(niveles)[0]);
  const NOMBRES = ["uCentro", "uEsc", "uDist", "uT", "uAlto", "uOjo", "uTubos", "uPasos", "uTubo", "uOla", "uBurb"], burb = new Float32Array(64); let N = niveles[nivel], chico = 1, lentos = 0;
  let ext = /** @type {any} */ (null);
  function arma(/** @type {number} */ i) {
    const g = grupos[i], t0 = performance.now(), prog = g.prog = gl.createProgram(); ext = gl.getExtension("KHR_parallel_shader_compile");
    const partes = [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, g.FRAG]].map(([t, x]) => { const s = /** @type {WebGLShader} */ (gl.createShader(/** @type {number} */ (t))); gl.shaderSource(s, /** @type {string} */ (x)); gl.compileShader(s); gl.attachShader(prog, s); return s; });
    gl.bindAttribLocation(prog, 0, "a"); gl.linkProgram(prog);
    const termina = () => {
    if (gl.isContextLost()) return;                                                                  // se perdió mientras compilaba: arma() vuelve a empezar cuando regrese
    if (ext && !gl.getProgramParameter(prog, ext.COMPLETION_STATUS_KHR)) { setTimeout(termina, 30); return; }
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error(partes.map((s) => gl.getShaderInfoLog(s)).join("\n"), gl.getProgramInfoLog(prog)); alFallar?.(); return; }
    if (!i) gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    g.U = Object.fromEntries(NOMBRES.map((n) => [n, gl.getUniformLocation(prog, n)])); alListo?.(performance.now() - t0); if (grupos[i + 1]) arma(i + 1);
    };
    setTimeout(termina, i && !ext ? 8000 : 0);                                                       // sin compilación en paralelo, preguntar detiene la página: se le da tiempo
  }
  lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); for (const g of grupos) g.U = null; }); lienzo.addEventListener("webglcontextrestored", () => arma(0)); arma(0);
  const para = (/** @type {number[]} */ tipos) => grupos.find((g) => g.U && tipos.every((x) => !x || !g.tipos || g.tipos.includes(x)));
  return {
    get listo() { return !!grupos[0].U; }, listoPara: (/** @type {number[]} */ tipos) => !!para(tipos), get nivel() { return nivel; },
    /** otro nivel, sin recargar ni perder nada: cambian los puntos y los pasos del rayo. Después toca medir() y dibujar */
    calidad(/** @type {string} */ id) { id = cual(id, nivel); if (id === nivel) return; nivel = id; N = niveles[id]; chico = 1; lentos = 0; },
    /** el lienzo a su tamaño. Regresa si cambió: tocarlo lo vacía, así que entonces hay que dibujar en el mismo cuadro */
    medir(/** @type {number} */ ancho, /** @type {number} */ alto) {
      const d = Math.max(N.puntos_min || 0, Math.min(devicePixelRatio || 1, N.puntos)) * (N.escala || 1) * chico, w = Math.round(ancho * d), h = Math.round(alto * d), cambia = lienzo.width !== w || lienzo.height !== h;
      if (cambia) { lienzo.width = w; lienzo.height = h; } return cambia;
    },
    /** equipo sin tarjeta: si en un nivel con «baja_puntos» sigue lento, el agua se dibuja con menos puntos. Regresa si toca volver a medir */
    lento(/** @type {number} */ ms) { if (!N.baja_puntos || chico <= 0.45) return false; lentos = ms > 45 ? lentos + 1 : Math.max(0, lentos - 1); if (lentos < 6) return false; lentos = 0; chico = Math.max(0.45, chico * 0.7); return true; },
    dibuja(/** @type {any} */ { centro, k, dist, t, ojo, alto, recipientes, burbujas }) {                // centro en px de CSS desde arriba; k: px de CSS por cm
      const g = para(recipientes.map((/** @type {any} */ q) => q.tipo)); if (!g) return; const U = g.U; gl.useProgram(g.prog);
      const s = lienzo.width / lienzo.clientWidth; gl.viewport(0, 0, lienzo.width, lienzo.height);
      gl.uniform2f(U.uCentro, centro[0] * s, lienzo.height - centro[1] * s); gl.uniform1f(U.uEsc, 1 / (k * s)); gl.uniform1f(U.uDist, dist); gl.uniform1f(U.uT, t); gl.uniform1f(U.uAlto, alto || 0); gl.uniform2f(U.uOjo, ojo[0], ojo[1]);
      gl.uniform1i(U.uTubos, recipientes.length); gl.uniform1i(U.uPasos, N.pasos);
      gl.uniform4fv(U.uTubo, recipientes.flatMap((/** @type {any} */ q) => [q.x, q.nivel, q.tipo, q.y])); gl.uniform4fv(U.uOla, recipientes.flatMap((/** @type {any} */ q) => [q.ola[0], q.ola[1], q.ola[2], q.giro]));
      burb.fill(0); burbujas.slice(0, 16).forEach((/** @type {any} */ b, /** @type {number} */ i) => burb.set([b.x, b.y, b.z + (b.en ? 100 : 0), b.r], i * 4)); gl.uniform4fv(U.uBurb, burb);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    /** al quitar la pieza de la página */
    soltar() { for (const g of grupos) g.U = null; gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}

/** La superficie que se mece: dos vaivenes y una ola redonda, con la rapidez que da la gravedad a ese radio (ω² = g·κ, con κ = 1.84/r y 3.83/r) */
export function crearOla(/** @type {number} */ radio_cm) {
  const om = [1.84, 1.84, 3.83].map((q) => Math.sqrt((981 * q) / radio_cm)), am = [3.4, 3.4, 4.6], o = [0, 0, 0], v = [0, 0, 0];
  return { o, golpe(lado = 0, fondo = 0, anillo = 0) { v[0] += lado; v[1] += fondo; v[2] += anillo; }, get quieta() { return Math.max(...o.map(Math.abs)) < 0.0015; },
    paso(/** @type {number} */ dt) { const n = 6, h = dt / n; for (let j = 0; j < n; j++) for (let i = 0; i < 3; i++) { v[i] += (-om[i] * om[i] * o[i] - 2 * am[i] * v[i]) * h; o[i] = Math.min(0.16, Math.max(-0.16, o[i] + v[i] * h)); } } };
}
