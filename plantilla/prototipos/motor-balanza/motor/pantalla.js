// Pasada de pantalla del motor mejorado (alta y deluxe). Recibe color, normal, parte y profundidad, y pone lo que un ilustrador haría a mano:
//   tinta gruesa y oscura en la silueta · línea fina y del color de la pieza en las uniones · filo de luz en las orillas que salen · sombra en los rincones · resplandor
// Trabaja por CAPAS: cada una es un pedazo de la pantalla con su propia memoria. Lo que no se mueve se queda guardado, ya afinado, y solo se repinta el pedazo que
// cambió. Con la capa quieta junta hasta 16 cuadros movidos menos de un punto (y el sol, dentro de su disco): sombras suaves de verdad y orillas limpias.
import * as THREE from "three";
import { FS_TINTA_S, FS_LISO_S } from "./suave.js";

const VS = `out vec2 vU; void main() { vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const CAB = /* glsl */ `precision highp float; precision highp sampler2D; in vec2 vU; layout(location = 0) out vec4 o; uniform float uCerca, uLejos; float z(sampler2D t, vec2 u) { float d = texture(t, u).x; return uCerca * uLejos / (uLejos - d * (uLejos - uCerca)); }`;
const FS_AO = CAB + /* glsl */ `
uniform sampler2D tProf, tDatos; uniform mat4 uInvP; uniform vec2 uPx; uniform float uSemilla, uRadio, uEsc, uN;
vec3 pos(vec2 u) { float d = z(tProf, u); vec4 p = uInvP * vec4(u * 2.0 - 1.0, 0.0, 1.0); return p.xyz / p.z * -d; }
void main() {
  vec3 p = pos(vU); vec4 da = texture(tDatos, vU); if (-p.z > uLejos * .5) { o = vec4(1.0); return; } vec3 n; n.xy = da.xy * 2.0 - 1.0; n.z = sqrt(max(1.0 - dot(n.xy, n.xy), 0.0));
  float a = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))) + uSemilla) * 6.2831853, s = 0.0, R = uEsc * uRadio / -p.z; int N = int(uN);
  for (int i = 0; i < N; i++) { float k = (float(i) + .5) / float(N), t = a + float(i) * 2.3999632; vec2 u = vU + vec2(cos(t), sin(t)) * R * k * vec2(uPx.x / uPx.y, 1.0); vec3 q = pos(u) - p; float l = length(q); s += max(dot(q, n) / (l + 1e-5) - .10, 0.0) * smoothstep(uRadio * 1.6, uRadio * .35, l); }
  o = vec4(vec3(pow(clamp(1.0 - s / float(N) * 2.3, 0.0, 1.0), 1.15)), 1.0);
}`;
const FS_BRILLO = CAB + /* glsl */ `uniform sampler2D tColor; uniform vec2 uPx; void main() { vec3 s = vec3(0.0); for (int i = 0; i < 2; i++) for (int j = 0; j < 2; j++) { vec4 c = texture(tColor, vU + (vec2(float(i), float(j)) - .5) * uPx * 4.0); s += c.rgb * (1.0 - c.a); } o = vec4(s / 4.0 * 3.0, 1.0); }`;      /* cuatro lecturas: cada una ya junta cuatro puntos */
const FS_BORRA = CAB + /* glsl */ `uniform sampler2D tColor; uniform vec2 uPx; void main() { /* la campana de 7 × 7 puntos con 16 lecturas: cada una cae entre dos puntos y la tarjeta los promedia con su peso */
  const vec4 D = vec4(-2.3102, -.6302, .6302, 2.3102), P = vec4(.7641, 1.3521, 1.3521, .7641); vec3 s = vec3(0.0); for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) s += texture(tColor, vU + vec2(D[i], D[j]) * uPx).rgb * P[i] * P[j]; o = vec4(s / 17.916, 1.0); }`;
/* los tres tamaños del resplandor, ya sumados: así la pasada grande lee uno y no tres */
const FS_SUMA = CAB + `uniform sampler2D tColor, t2, t3; void main() { o = vec4(texture(tColor, vU).rgb * .30 + texture(t2, vU).rgb * .42 + texture(t3, vU).rgb * .55, 1.0); }`;
const FS = CAB + /* glsl */ `
uniform sampler2D tColor, tDatos, tProf, tAO, tB1, tPincel; uniform vec2 uPx, uPxAO; uniform vec3 uTinta; uniform vec4 uMarco; uniform float uGrueso, uMundo, uHayAO, uHayBrillo, uFilo, uPeso, uGrano, uAzar, uSuelta, uRegla;
const vec3 LU = vec3(.2126, .7152, .0722);
vec3 nor(vec4 d) { vec3 n; n.xy = d.xy * 2.0 - 1.0; n.z = sqrt(max(1.0 - dot(n.xy, n.xy), 0.0)); return n; }
float cara(vec4 d) { return step(.895, d.z); }
/* las reglas de la balanza, en «Fuerte»: su tinta vale .62 y así se reconocen. Debajo de sus números la línea se dibuja solo por fuera: antes también entraba a lo blanco y los pisaba */
float regla(vec4 d) { return uRegla * smoothstep(.54, .59, d.a) * (1.0 - smoothstep(.65, .74, d.a)); }
float peso(vec4 d) { return mix(d.a, 1.0, regla(d)); }
void main() {
  vec2 pag = uMarco.xy + vU * uMarco.zw;      /* en qué lugar de la pantalla entera está: para que un pedazo no se note */
  vec4 c4 = texture(tColor, vU); vec3 c = c4.rgb; vec4 d0 = texture(tDatos, vU);
  /* pared y mesa: aquí no hay pieza ni orilla que buscar. Son casi dos tercios de la pantalla y se van con siete lecturas en vez de veinticinco. Se busca al ancho mayor que puede tener la línea */
  vec2 M = uPx * (uGrueso * 1.32 + .5); float hay = step(.01, max(d0.z, max(max(texture(tDatos, vU + vec2(M.x, 0.0)).z, texture(tDatos, vU - vec2(M.x, 0.0)).z), max(texture(tDatos, vU + vec2(0.0, M.y)).z, texture(tDatos, vU - vec2(0.0, M.y)).z)))), g = dot(c, LU);
  if (uHayAO > .5) { float ao = 0.0; for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) ao += texture(tAO, vU + (vec2(float(i), float(j)) - 1.5) * uPxAO).r; ao = mix(ao / 16.0, 1.0, cara(d0)); vec3 so = mix(vec3(.30, .34, .52), vec3(1.0), ao); c *= mix(vec3(1.0), so, .85); }
  if (hay > .5) {
  vec3 n0 = nor(d0); float z0 = z(tProf, vU);
  /* la mano: el ancho de la línea cambia un poco a lo largo */
  float mano = .82 + .5 * texture(tPincel, pag * vec2(1.7, 2.9)).r, r = max(clamp(uMundo / z0, .92, uGrueso) * mano + uAzar, .5);      /* se lee por puntos enteros: sin este corrimiento por cuadro, la línea brincaba de 1 a 2 puntos y se veía cosida */
  vec2 X = vec2(uPx.x, 0.0) * r, Y = vec2(0.0, uPx.y) * r;
  bool canto = regla(d0) > .5;
  vec4 vx = texture(tDatos, vU + X), wx = texture(tDatos, vU - X), vy = texture(tDatos, vU + Y), wy = texture(tDatos, vU - Y);
  vec2 q[4]; q[0] = X; q[1] = Y; q[2] = (X + Y) * .7071; q[3] = (X - Y) * .7071; float sil = 0.0, uni = 0.0, zn = z0, dz = 0.0;
  for (int i = 0; i < 4; i++) {
    if (i == 2 && sil + uni < .001 && dz < .0018) break;      /* en lo liso no hay orilla que buscar en diagonal */
    vec4 a = i == 0 ? vx : i == 1 ? vy : texture(tDatos, vU + q[i]), b = i == 0 ? wx : i == 1 ? wy : texture(tDatos, vU - q[i]); float za = z(tProf, vU + q[i]), zb = z(tProf, vU - q[i]); if (canto && i > 0) { if (i == 3) { a = d0; za = z0; } else { b = d0; zb = z0; } } float pe = min(peso(d0), min(peso(a), peso(b))) * step(.01, max(d0.z, max(a.z, b.z))); zn = min(zn, min(za, zb));
    float k = abs(za + zb - 2.0 * z0) / min(z0, min(za, zb)); sil = max(sil, smoothstep(.010, .022, k) * pe * (1.0 - cara(d0) * cara(a) * cara(b)));
    float f = max(abs(a.z - d0.z), abs(b.z - d0.z)); dz = max(dz, f); uni = max(uni, smoothstep(.0035, .011, f) * pe); vec3 na = nor(a), nb = nor(b); uni = max(uni, smoothstep(.30, .85, 1.0 - dot(na, nb)) * smoothstep(.22, .42, min(na.z, nb.z)) * .72 * pe * (1.0 - smoothstep(.004, .012, f)));
  }
  /* filo: donde la superficie se dobla hacia afuera, un trazo de luz (más fino que la tinta) */
  vec2 fx = vec2(uPx.x, 0.0) * uFilo, fy = vec2(0.0, uPx.y) * uFilo; vec4 e1 = texture(tDatos, vU + fx), e2 = texture(tDatos, vU - fx), e3 = texture(tDatos, vU + fy), e4 = texture(tDatos, vU - fy);
  float mis = step(abs(e1.z - e2.z), .003) * step(abs(e3.z - e4.z), .003) * step(.05, d0.a) * step(.01, d0.z); vec3 a1 = nor(e1), a2 = nor(e2), a3 = nor(e3), a4 = nor(e4); float sale = (a1.x - a2.x) + (a3.y - a4.y);
  float filo = smoothstep(.16, .62, sale) * mis;
  c += filo * (c * .55 + vec3(.10, .115, .14)) * smoothstep(.02, .20, g) * (1.0 - uni * .7);
  vec3 propia = c * vec3(.085, .080, .115) + uTinta * .75; c = mix(c, propia, uni * .80); c = mix(c, uTinta, sil * .93);
  }
  if (uHayBrillo > .5) c += texture(tB1, vU).rgb;
  vec2 k = pag - .5; c *= 1.0 - dot(k, k) * .16; if (uGrano > 0.0) c *= 1.0 + (texture(tPincel, pag / uPx / uMarco.zw / 256.0).g - .5) * uGrano;
  o = vec4(c, uSuelta > .5 ? hay : uPeso);      /* suelta: en vez del peso lleva dónde hay pieza, y el suavizado solo trabaja ahí */
}`;
/* donde no hay pieza (pared, piso y casi toda la mesa) no hay tinta: el color, el resplandor y la viñeta, y ya */
const FS_LISO = CAB + /* glsl */ `uniform sampler2D tColor, tB1; uniform vec4 uMarco; uniform float uHayBrillo, uPeso, uSuelta; void main() { vec3 c = texture(tColor, vU).rgb; if (uHayBrillo > .5) c += texture(tB1, vU).rgb; vec2 k = uMarco.xy + vU * uMarco.zw - .5; c *= 1.0 - dot(k, k) * .16; o = vec4(c, uSuelta > .5 ? 0.0 : uPeso); }`;
/* poner una capa en la pantalla: entera, con la orilla difuminada (para que el pedazo no se note) o en círculo */
const FS_PASA = CAB + `uniform sampler2D tColor; uniform float uCirculo, uAlfa, uSale, uSuave, uSuelta; uniform vec4 uBorde; uniform vec2 uTam;
/* orillas suaves para un cuadro suelto (el que se mueve): busca hacia dónde corre el borde y promedia a lo largo de él. Cinco a nueve lecturas, y solo en los bordes */
float lu(vec3 c) { c = min(c, vec3(1.0)); return sqrt(dot(c, vec3(.299, .587, .114))); }
vec3 suave(vec2 u) { vec2 p = 1.0 / vec2(textureSize(tColor, 0)); vec3 m = texture(tColor, u).rgb; float M = lu(m), a = lu(texture(tColor, u + p * vec2(-1, 1)).rgb), b = lu(texture(tColor, u + p).rgb), c = lu(texture(tColor, u - p).rgb), d = lu(texture(tColor, u + p * vec2(1, -1)).rgb), mi = min(M, min(min(a, b), min(c, d))), ma = max(M, max(max(a, b), max(c, d)));
  if (ma - mi < max(.045, ma * .10)) return m; vec2 q = vec2(-((a + b) - (c + d)), (a + c) - (b + d)); q /= min(abs(q.x), abs(q.y)) + max((a + b + c + d) * .03125, .0078); q = clamp(q, -7.0, 7.0) * p;
  vec3 A = .5 * (texture(tColor, u - q * .1667).rgb + texture(tColor, u + q * .1667).rgb), B = A * .5 + .25 * (texture(tColor, u - q * .5).rgb + texture(tColor, u + q * .5).rgb); float l = lu(B); return l < mi || l > ma ? A : B; }
void main() { vec4 c = texture(tColor, vU); if (uSuave > .5 && (uSuelta < .5 || c.a > .02)) c.rgb = suave(vU); float a = uAlfa; if (uCirculo > .5) { float r = length(vU - .5) * uTam.x; a *= 1.0 - smoothstep(uTam.x * .5 - 1.0, uTam.x * .5, r); } else { vec2 p = vU * uTam, q = uTam - p; vec4 b = vec4(p.x, p.y, q.x, q.y) / max(uBorde, vec4(.001)); a *= smoothstep(0.0, 1.0, min(min(b.x, b.y), min(b.z, b.w))); } o = uSale > .5 ? vec4(c.rgb, a) : linearToOutputTexel(vec4(c.rgb, a)); }`;

/** Las pasadas de pantalla: los programas son uno solo para todas las capas. mrt: alta y deluxe; ligera solo usa «pon» */
export function crearPases(renderer, { nivel, pincel, mrt }) {
  const deluxe = nivel === "deluxe", plano = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), malla = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); malla.frustumCulled = false;
  const mat = (fs, u, mas = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: fs, uniforms: { uCerca: { value: .1 }, uLejos: { value: 10 }, uPx: { value: new THREE.Vector2() }, ...u }, depthTest: false, depthWrite: false, blending: THREE.NoBlending, ...mas });
  const V = (v) => ({ value: v }), mezcla = { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation };
  const mPon = mat(FS_PASA, { tColor: V(null), uCirculo: V(0), uAlfa: V(1), uSale: V(0), uSuave: V(0), uSuelta: V(0), uBorde: V(new THREE.Vector4()), uTam: V(new THREE.Vector2(1, 1)) }, { ...mezcla, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor });      // el lienzo se queda opaco: si no, la página se asoma por la orilla de cada pedazo
  const mAO = mrt && mat(FS_AO, { tProf: V(null), tDatos: V(null), uInvP: V(new THREE.Matrix4()), uSemilla: V(0), uRadio: V(.011), uEsc: V(1), uN: V(14) }), mBri = mrt && mat(FS_BRILLO, { tColor: V(null) }), mBor = mrt && mat(FS_BORRA, { tColor: V(null) }), mSuma = mrt && mat(FS_SUMA, { tColor: V(null), t2: V(null), t3: V(null) });
  const mJ = mrt && mat(FS, { tColor: V(null), tDatos: V(null), tProf: V(null), tAO: V(null), tB1: V(null), tPincel: V(pincel), uPxAO: V(new THREE.Vector2()), uTinta: V(new THREE.Color("#1B2433")), uMarco: V(new THREE.Vector4(0, 0, 1, 1)), uGrueso: V(1), uMundo: V(1), uHayAO: V(deluxe ? 1 : 0), uHayBrillo: V(1), uFilo: V(1), uPeso: V(1), uSuelta: V(0), uAzar: V(0), uRegla: V(0), uGrano: V(deluxe ? .035 : 0) }, mezcla), mLiso = mrt && !deluxe && new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: FS_LISO, uniforms: mJ.uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending, ...mezcla });
  /** la pintura de Diseño: solo silueta, sin uniones, filo, rincones, resplandor ni viñeta */
  let su = false, fino = 1; const mJs = mrt && mat(FS_TINTA_S, mJ.uniforms, mezcla), mLs = mrt && mat(FS_LISO_S, mJ.uniforms, mezcla); if (mrt) for (const m of [mJs, mLs]) m.uniforms = mJ.uniforms;
  const pasa = (m, t) => { malla.material = m; renderer.setRenderTarget(t); renderer.render(malla, plano); };
  return {
    set suave(si) { su = !!si; }, /** qué parte de su grueso lleva el contorno */ set contorno(k) { fino = k; }, /** 1: la línea de abajo de las reglas va solo por fuera */ set regla(k) { if (mJ) mJ.uniforms.uRegla.value = k; }, set tinta(c) { if (mJ) mJ.uniforms.uTinta.value.set(c); },
    /** una capa nueva. muestras: orillas suaves en un solo cuadro (0 si de todos modos se va a afinar) */
    capa(muestras = 4, suelta = false) {      // suelta: nunca se afina, así que no necesita la precisión de quien junta 16 cuadros
      let P = null, ao = null, b = [], acum = null, copia = null, W = 0, H = 0;
      const lienzo = (w, h, o = {}) => new THREE.WebGLRenderTarget(Math.max(1, w), Math.max(1, h), { depthBuffer: false, ...o });
      const soltar = () => { P?.depthTexture?.dispose(); for (const t of [P, ao, acum, copia, ...b]) t?.dispose(); P = ao = acum = copia = null; b = []; W = H = 0; };
      const C = {
        get P() { return P; }, get W() { return W; }, get H() { return H; }, soltar,
        /** lo pintado hasta ahora, para que el vidrio lo doble. Sin muestras no se puede leer donde se pinta: se saca copia */
        get atras() { if (muestras) return P.textures[0]; if (!copia) { copia = lienzo(W, H, { colorSpace: THREE.SRGBColorSpace }); renderer.initRenderTarget(copia); } const rt = renderer.getRenderTarget(); renderer.copyTextureToTexture(P.textures[0], copia.texture); renderer.setRenderTarget(rt); return copia.texture; },
        get textura() { return mrt ? acum.texture : P.texture; },
        /** true si hubo que apartar memoria: lo guardado ya no vale */
        tamano(w, h) {
          if (w === W && h === H) return false; soltar(); W = w; H = h;
          P = new THREE.WebGLRenderTarget(w, h, { count: mrt ? 2 : 1, samples: muestras, ...(mrt ? { depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) } : {}) }); P.textures[0].colorSpace = THREE.SRGBColorSpace;
          if (mrt) { P.textures[1].minFilter = P.textures[1].magFilter = THREE.LinearFilter; if (deluxe) ao = lienzo(w >> 1, h >> 1); b = [4, 8, 16, 4].map((k) => lienzo(Math.ceil(w / k), Math.ceil(h / k), { colorSpace: THREE.SRGBColorSpace })); acum = lienzo(w, h, suelta ? { colorSpace: THREE.SRGBColorSpace } : { type: THREE.HalfFloatType }); }
          return true;
        },
        /** tinta, filo, rincones y resplandor; el resultado se junta con lo que ya había: n = 1 lo reemplaza, n = 2 pesa la mitad… marco: qué pedazo de la pantalla es */
        termina(camara, dpr, n, semilla, marco, brilla = true, donde = null) {
          if (!mrt) return; const auto = renderer.autoClear; renderer.autoClear = false; if (su) brilla = false;
          for (const m of [mAO, mJ]) { m.uniforms.uCerca.value = camara.near; m.uniforms.uLejos.value = camara.far; }
          if (ao && !su) { const u = mAO.uniforms; u.uN.value = 14; u.tProf.value = P.depthTexture; u.tDatos.value = P.textures[1]; u.uInvP.value.copy(camara.projectionMatrixInverse); u.uSemilla.value = semilla; u.uPx.value.set(1 / ao.width, 1 / ao.height); u.uEsc.value = camara.projectionMatrix.elements[5] * .5; pasa(mAO, ao); }
          mJ.uniforms.uHayBrillo.value = brilla ? 1 : 0; if (brilla) { mBri.uniforms.tColor.value = P.texture; mBri.uniforms.uPx.value.set(1 / W, 1 / H); pasa(mBri, b[0]); } for (let i = 1; brilla && i < 3; i++) { mBor.uniforms.tColor.value = b[i - 1].texture; mBor.uniforms.uPx.value.set(1 / b[i - 1].width, 1 / b[i - 1].height); pasa(mBor, b[i]); }
          if (brilla) { mSuma.uniforms.tColor.value = b[0].texture; mSuma.uniforms.t2.value = b[1].texture; mSuma.uniforms.t3.value = b[2].texture; pasa(mSuma, b[3]); }
          const u = mJ.uniforms; u.tColor.value = P.textures[0]; u.tDatos.value = P.textures[1]; u.tProf.value = P.depthTexture; u.tAO.value = ao?.texture ?? null; if (ao) u.uPxAO.value.set(1 / ao.width, 1 / ao.height); u.tB1.value = b[3].texture; u.uPx.value.set(1 / W, 1 / H); u.uGrueso.value = Math.max(.85, .62 * dpr) * fino; u.uFilo.value = Math.max(.8, .5 * dpr);
          u.uMundo.value = .00042 * fino * H * .5 * camara.projectionMatrix.elements[5]; u.uMarco.value.set(...marco); u.uPeso.value = 1 / n; u.uAzar.value = (n * .61803399 - .11803399) % 1 - .5; u.uSuelta.value = suelta ? 1 : 0; mJ.blending = suelta ? THREE.NoBlending : THREE.CustomBlending; const J = su ? mJs : mJ, liso = su ? mLs : mLiso; if (su) { J.blending = mJ.blending; u.uGrueso.value = 2 * dpr; u.uMundo.value = .00175 * H * .5 * camara.projectionMatrix.elements[5]; }
          if (donde && liso) {      // la tinta, solo en el rectángulo donde hay pieza; alrededor, lo sencillo
            liso.blending = mJ.blending; const [x, y, w, h] = donde; acum.scissorTest = true;
            for (const [m, a, b, c, d] of [[J, x, y, w, h], [liso, 0, 0, W, y], [liso, 0, y + h, W, H - y - h], [liso, 0, y, x, h], [liso, x + w, y, W - x - w, h]]) if (c > 0 && d > 0) { acum.scissor.set(a, b, c, d); pasa(m, acum); }
            acum.scissorTest = false; acum.scissor.set(0, 0, W, H);
          } else pasa(J, acum);      // la línea mide 0.8 mm en el mundo, entre 1.4 puntos y su tope: de lejos no tapa la pieza
          renderer.autoClear = auto;
        },
      };
      return C;
    },
    /** pone una textura en la pantalla (o en «a»). zona: {x, y, w, h} en puntos reales desde abajo · borde: [izq, abajo, der, arriba] que se difumina */
    pon(textura, zona, { circulo = false, borde = null, alfa = 1, a = null, suave = false, suelta = false } = {}) {
      const u = mPon.uniforms, auto = renderer.autoClear, k = a ? 1 : renderer.getPixelRatio(); renderer.autoClear = false; u.tColor.value = textura; u.uCirculo.value = circulo ? 1 : 0; u.uAlfa.value = alfa; u.uSale.value = 0; u.uSuave.value = suave ? 1 : 0; u.uSuelta.value = suelta ? 1 : 0; u.uTam.value.set(zona.w, zona.h); u.uBorde.value.set(...(borde ?? [0, 0, 0, 0]));
      renderer.setRenderTarget(a); if (a) { a.viewport.set(zona.x, zona.y, zona.w, zona.h); renderer.setRenderTarget(a); } else renderer.setViewport(zona.x / k, zona.y / k, zona.w / k, zona.h / k);
      mPon.blending = alfa === 1 && !circulo && !borde ? THREE.NoBlending : THREE.CustomBlending; malla.material = mPon; renderer.render(malla, plano);      /* entera y opaca: no hay con qué mezclar */ renderer.autoClear = auto;
    },
    soltar() { for (const m of [mPon, mAO, mBri, mBor, mSuma, mJ, mLiso, mJs, mLs]) m && m.dispose?.(); malla.geometry.dispose(); },
  };
}
