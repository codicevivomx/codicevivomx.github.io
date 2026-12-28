// Motor mejorado de prueba, segunda vuelta. No toca kit/: recibe las mismas formas y la misma tabla de materiales que «hoy».
//   ligera  una pasada, contorno por casco, sombra de un toque, cuarto reflejado borroso, vidrio mezclado
//   alta    color + normal + parte en una sola pasada, tinta y filo en pantalla, vidrio que dobla lo de atrás, cuarzo con 2 rebotes, resplandor, 8 cuadros en quieto
//   deluxe  además: todos los puntos de la pantalla, rincones, mesa que refleja, foco, cuarzo con 4 rebotes y 16 cuadros en quieto
// Lo que lo hace rápido, en orden de cuánto ahorra:
//   1. CAPAS. Lo quieto se guarda ya afinado; lo que se mueve va en su propio pedazo de pantalla y solo ese pedazo se repinta.
//   2. La sombra, el contacto con la mesa y el reflejo los hace un modelo sencillo de la misma pieza (12 % del detalle), y el mapa de sombra se ajusta al pedazo.
//   3. Vértices de 16 bytes en lugar de 48, y una pieza de 80 partes son pocas llamadas.
//   4. Con la cámara en movimiento la nitidez se ajusta sola; quieta, siempre es la mejor y luego 0 dibujos.
import * as THREE from "three";
import { MATS } from "../formas/materiales.js";
import { MUNDOS } from "./mundos.js";
import { pintarCuarto, hornearFondo, pintarPincel, cuboDeFoto } from "./cuarto.js";
import * as S from "./pintura.js";
import * as SU from "./suave.js";
import * as MZ from "./mezcla.js";
import { crearPases } from "./pantalla.js";
import { uCede } from "./cede.js";

export const DETALLE = { ligera: 0.12, alta: 0.6, deluxe: 1 }, DPR = { ligera: 1.5, alta: 2, deluxe: 3 }, AFINA = { ligera: 0, alta: 8, deluxe: 16 };
const NUM = { ligera: 0, alta: 1, deluxe: 2 }, /* la nitidez mientras gira la vista; al parar regresa la completa */ DPR_MOV = { ligera: 1.5, alta: 1.5, deluxe: 2 }, ESCALAS = [1, .82, .67, .55], /* de aquí no baja aunque vaya lento: con menos, los números de los brazos se deshacen */ PISO = { ligera: 1, alta: 1, deluxe: 1.25 }, C_SOMBRA = 5, C_REFLEJO = 6, NADIE = { x: 9, y: 9, z: 9, w: 9 };
let pincel = null;

/** vivos: los grupos de nodos que se mueven, de abajo hacia arriba: { brazo: ["balanza_brazo", …], moneda: ["moneda_10"] }. Sin ellos, todo es una sola capa */
export function motorMejorado({ renderer, hacer, nivel, noche = false, mundo = noche ? "noche" : "tierra", vivos = {}, firme = null, estacion = null, suave = false }) {
  /** qué pintura lleva: "antes", la de siempre; "mezcla" y "fuerte", la de siempre con unos cambios (mezcla.js); "ahora", la de Diseño (suave.js). Se cambia en vivo */ let su = false, mz = 0; const dobles = [];
  const N = NUM[nivel], mrt = N > 0, NA = AFINA[nivel], M = hacer(DETALLE[nivel]), Mb = N === 0 ? M : hacer(DETALLE.ligera), escena = new THREE.Scene(), raiz = new THREE.Group(), nodos = {}; escena.add(raiz);
  pincel ??= pintarPincel(256);
  let MU = MUNDOS[mundo], cuarto = null, horneado = null, luzV = MU.luz0; const SOL0 = new THREE.Vector3(), sol = new THREE.Vector3(), v3 = (a) => new THREE.Vector3(...a), c3 = (h, k = 1) => { const c = new THREE.Color(h); return new THREE.Vector3(c.r * k, c.g * k, c.b * k); };
  const mapa = (L) => { const r = new THREE.WebGLRenderTarget(L, L, { format: THREE.RedFormat, depthTexture: new THREE.DepthTexture(L, L, THREE.UnsignedIntType) }); r.depthTexture.compareFunction = THREE.LessEqualCompare; r.depthTexture.minFilter = r.depthTexture.magFilter = THREE.LinearFilter; return r; };
  const LS = N === 0 ? 1024 : 2048, mapas = new Map(), delMapa = (L) => { if (!mapas.has(L)) mapas.set(L, mapa(L)); return mapas.get(L); }, camS = new THREE.OrthographicCamera(-1, 1, 1, -1, .01, 4); camS.layers.set(C_SOMBRA);
  const U = { tCuarto: { value: null }, tPincel: { value: pincel }, tSombra: { value: null }, uMSombra: { value: new THREE.Matrix4() }, uEscC: { value: 1 }, uSemilla: { value: 0 }, uTexel: { value: 1 / LS }, uToques: { value: 9 }, uSoles: { value: 1 }, uEnciende: { value: 1 }, uNoche: { value: 0 }, uGobo: { value: 1 }, uHoja: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(9, 9, 9, 9)) }, uHojaS: { value: .015 }, uHojaB: { value: .12 }, uExpo: { value: 1 }, uCede,
    uSol: { value: sol }, uSolC: { value: new THREE.Vector3() }, uCielo: { value: new THREE.Vector3() }, uRebote: { value: new THREE.Vector3() }, tPartes: { value: null },
    uOjo: { value: new THREE.Vector3() }, uTintaC: { value: new THREE.Color() }, uLP: { value: [new THREE.Vector4(), new THREE.Vector4()] }, uLC: { value: [new THREE.Vector3(), new THREE.Vector3()] }, uCorte: { value: new THREE.Vector4(0, 0, 1, 9) }, uPant: { value: new THREE.Vector2(1, 1) }, uVP: { value: new THREE.Matrix4() }, uGrosor: { value: 1 }, uTrazo: { value: 1 }, uPlano: { value: 0 } };
  const def = { NIVEL: N, ...(mrt ? { MRT: 1 } : {}) };
  /* cada una con su «ahora», su «mezcla» y su «fuerte» */ const X = MZ.MEZCLA, F = MZ.FUERTE, igual3 = (a, s) => [a, [s, a, a]], OTRA = new Map([[S.FS, [SU.FS_S, X.FS, F.FS]], [S.FS_MESA_E, [SU.FS_MESA_S, X.FS_MESA_E, F.FS_MESA_E]], [S.FS_MESA, [S.FS_MESA, X.FS_MESA, F.FS_MESA]], igual3(S.FS_CASCO, SU.FS_CASCO_S), igual3(S.FS_CLARO, SU.FS_CLARO_S), igual3(S.FS_FONDO_E, SU.FS_FONDO_S)]);
  const hacerMat = (fs, vs, u = {}, d = {}, mas = {}) => { const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vs, fragmentShader: fs, defines: { ...def, ...d }, uniforms: { ...U, ...u }, blending: THREE.NoBlending, ...mas }); if (estacion && OTRA.has(fs) && !d.CORTE) { m.userData.cuatro = [fs, ...OTRA.get(fs)]; dobles.push(m); if (su || mz) viste(m); } return m; };
  const viste = (m) => { m.fragmentShader = m.userData.cuatro[su ? 1 : mz ? mz + 1 : 0]; if (su) m.defines.SUAVE = 1; else delete m.defines.SUAVE; m.needsUpdate = true; };
  const pares = [], par = (f) => { const a = f({}, THREE.FrontSide), b = f({ CORTE: 1 }, THREE.DoubleSide); pares.push([a, b]); return a; };      // cada material, sin corte y con corte: cerrado no paga nada
  const opaco = par((d, side) => hacerMat(S.FS, S.VS, {}, d, { side })), casco = N === 0 ? par((d) => hacerMat(S.FS_CASCO, S.VS, {}, { CASCO: 1, ...d }, { side: THREE.BackSide })) : null;
  const calca = N > 0 ? par((d, side) => hacerMat(S.FS, S.VS, {}, { CALCA: 1, TRAZO: 1, ...d }, { side, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor })) : par((d, side) => hacerMat(S.FS, S.VS, {}, { TRAZO: 1, ...d }, { side }));
  const tB = { value: null }, mSombra = par((d) => hacerMat(S.FS_SOMBRA, S.VS, { uModo: { value: 0 }, tPartes: tB }, { MRT: false, ...d }, { side: THREE.DoubleSide })), mReflejo = N === 2 ? par((d, side) => hacerMat(S.FS, S.VS, { tPartes: tB }, { NIVEL: 0, MRT: false, ...d }, { side })) : null;

  // ---- nodos y mallas. Lo opaco de cada nodo se junta en una sola malla
  for (const n of M.nodos.values()) { const g = new THREE.Group(); g.name = n.nombre; g.position.set(...n.pos); g.rotation.set(...n.giro.map((x) => x * Math.PI / 180), "YXZ"); nodos[n.nombre] = g; }
  for (const n of M.nodos.values()) (n.padre ? nodos[n.padre] : raiz).add(nodos[n.nombre]);
  const opacos = [], calcas = [], cascos = [], bajos = [], espejos = [], claros = [[], []], parDe = (m) => pares.findIndex((x) => x[0] === m), u8 = (x) => Math.max(0, Math.min(255, Math.round(x * 255)));
  /** la tabla de partes: 4 puntos por parte. 0 color · 1 metal, áspero, barniz, pincel · 2 cepillo, bandas, luz, se corta · 3 número y tinta. Puede crecer: las piezas llegan cuando llegan */
  const FILAS = 2048, dT = new Uint8Array(FILAS * 16), tT = new THREE.DataTexture(dT, 4, FILAS, THREE.RGBAFormat), libres = []; let usadas = 0; tT.needsUpdate = true;
  /** pinta (o repinta, en vivo) el renglón de una parte. mezcla: [color, cuánto], para atenuar */
  function renglon(p, hex = null, mezcla = null) {
    const m = MATS[p.mat]; if (su) hex = p.rojo ? "e8573f" : SU.COLORES[(hex ?? m.hex).toUpperCase()] ?? hex; let c = parseInt(hex ?? m.hex, 16); if (mezcla) { const q = parseInt(mezcla[0], 16), k = mezcla[1], f = (b) => Math.round(((c >> b) & 255) * (1 - k) + ((q >> b) & 255) * k); c = (f(16) << 16) | (f(8) << 8) | f(0); }
    dT.set([c >> 16, (c >> 8) & 255, c & 255, 255, u8(m.metal ?? 0), u8(m.aspero ?? .4), u8(m.barniz ?? .3), u8(m.pincel ?? .4), p.geo.attributes.aTorno ? u8(m.cepillo ?? 0) : 0, u8(m.bandas ?? .5), u8((m.luz ?? 0) / 2), p.corta ? 255 : 0, u8(((p.id * 0.61803) % 1) * .80 + .04), u8(N === 0 && mz === 2 && p.mat === "brazo" ? .66 : p.tinta), 0, 0], p.ren * 16); tT.needsUpdate = true;
  }
  U.tPartes.value = tB.value = tT;
  const oct = (x, y, z) => { const l = Math.abs(x) + Math.abs(y) + Math.abs(z) || 1; let a = x / l, b = y / l; if (z < 0) { const c = (1 - Math.abs(b)) * (a >= 0 ? 1 : -1), e = (1 - Math.abs(a)) * (b >= 0 ? 1 : -1); a = c; b = e; } return [a, b]; };
  /** junta las partes en vértices de 16 bytes; regresa la malla con el centro y la escala que devuelven los metros */
  function funde(op, mat, liso = false, veces = 1) {
    let nv = 0, ni = 0; const cj = new THREE.Box3(), v = new THREE.Vector3(); for (const p of op) { nv += p.geo.attributes.position.count; ni += p.geo.index.count; p.geo.computeBoundingBox(); cj.union(p.geo.boundingBox); }
    const ce = cj.getCenter(new THREE.Vector3()), e = Math.max(...cj.getSize(v).toArray()) / 2 || 1e-6, D = new Int16Array(nv * 8), LI = liso ? new Int8Array(nv * 2) : null, I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let a = 0, b = 0; const q = (x) => Math.max(-32767, Math.min(32767, Math.round(x * 32767)));
    for (const p of op) { const g = p.geo, P = g.attributes.position.array, Q = g.attributes.normal.array, Li = (g.attributes.aLiso ?? g.attributes.normal).array, To = g.attributes.aTorno, k = g.attributes.position.count;
      for (let i = 0; i < k; i++) { const j = (a + i) * 8, o = oct(Q[i * 3], Q[i * 3 + 1], Q[i * 3 + 2]); D[j] = q((P[i * 3] - ce.x) / e); D[j + 1] = q((P[i * 3 + 1] - ce.y) / e); D[j + 2] = q((P[i * 3 + 2] - ce.z) / e); D[j + 3] = p.ren; D[j + 4] = q(o[0]); D[j + 5] = q(o[1]); D[j + 6] = To ? q(To.getX(i)) : 0; if (LI) { const l = oct(Li[i * 3], Li[i * 3 + 1], Li[i * 3 + 2]); LI[(a + i) * 2] = Math.round(l[0] * 127); LI[(a + i) * 2 + 1] = Math.round(l[1] * 127); } }
      for (let i = 0; i < g.index.count; i++) I[b + i] = g.index.array[i] + a; a += k; b += g.index.count; }
    const g = veces > 1 ? new THREE.InstancedBufferGeometry() : new THREE.BufferGeometry(), B = new THREE.InterleavedBuffer(D, 8); if (veces > 1) g.instanceCount = veces; g.setAttribute("position", new THREE.InterleavedBufferAttribute(B, 3, 0, true)); g.setAttribute("aId", new THREE.InterleavedBufferAttribute(B, 1, 3, false)); g.setAttribute("aOct", new THREE.InterleavedBufferAttribute(B, 2, 4, true)); g.setAttribute("aTorno", new THREE.InterleavedBufferAttribute(B, 1, 6, true)); if (LI) g.setAttribute("aLiso", new THREE.BufferAttribute(LI, 2, true)); g.setIndex(new THREE.BufferAttribute(I, 1));
    bytes += D.byteLength + (LI?.byteLength ?? 0) + I.byteLength; const o = new THREE.Mesh(g, mat); o.position.copy(ce); o.scale.setScalar(e); o.userData.par = parDe(mat); return o;
  }
  let bytes = 0; const otra = (o, mat) => { const h = new THREE.Mesh(o.geometry, mat); h.position.copy(o.position); h.scale.copy(o.scale); h.userData.par = parDe(mat); return h; };
  /** reparte las partes en cachitos de 9 cm: así un círculo «de cerca» solo procesa los suyos y no la balanza entera */
  const cachitos = (L) => { const K = new Map(), c = new THREE.Vector3(); for (const p of L) { p.geo.computeBoundingBox(); p.geo.boundingBox.getCenter(c); const k = `${Math.round(c.x / .09)},${Math.round(c.z / .16)}`; if (!K.has(k)) K.set(k, []); K.get(k).push(p); } return [...K.values()]; };
  const cajas = new Map();
  /** cuelga de g las mallas de unas partes. bajas: las mismas con menos detalle, para la sombra, el contacto y el reflejo */
  function monta(g, partes, bajasDe) {
    for (const p of [...partes, ...bajasDe]) if (!MATS[p.mat].clase && p.ren == null) { p.ren = libres.pop() ?? usadas++; renglon(p); }
    const op = partes.filter((p) => !MATS[p.mat].clase && p.tinta > 0), ca = partes.filter((p) => !MATS[p.mat].clase && !(p.tinta > 0));      // los grabados (tinta 0) van aparte, como calca: la tinta de pantalla no los rodea
    for (const op1 of cachitos(op)) { const o = funde(op1, opaco, N === 0); g.add(o); opacos.push(o); if (casco) { const h = otra(o, casco); g.add(h); cascos.push(h); } }
    for (const ca1 of cachitos(ca)) { const o = funde(ca1, calca, false, 4); g.add(o); calcas.push(o); }
    const ba = bajasDe.filter((p) => !MATS[p.mat].clase && p.tinta > 0); if (ba.length) { const o = funde(ba, mSombra); o.layers.set(C_SOMBRA); g.add(o); bajos.push(o); if (mReflejo) { const r = otra(o, mReflejo); r.layers.set(C_REFLEJO); g.add(r); espejos.push(r); } }
    for (const p of partes.filter((x) => MATS[x.mat].clase)) {
      const m = MATS[p.mat], cl = m.clase.toUpperCase(), esf = p.geo.boundingSphere ?? (p.geo.computeBoundingSphere(), p.geo.boundingSphere), u = { tFondo: { value: null }, uColor: { value: new THREE.Color("#" + m.hex) }, uAbs: { value: new THREE.Vector3(...(m.absorbe ?? [0, 0, 0])) }, uGrueso: { value: m.grueso ?? .5 }, uTinte: { value: m.tinte ?? 0 }, uRadio: { value: p.radio ?? esf.radius }, uLuz: { value: 0 }, uParte: { value: ((p.id * 0.61803) % 1) * .80 + .04 }, uTintaP: { value: p.tinta }, uGuarda: { value: 0 }, uCentro: { value: afuera(p.geo, esf.center) } };
      const geo = p.geo; if (p.cristal) { u.uPl = { value: p.cristal.planos.map((q) => new THREE.Vector4(...q)) }; u.uInv = { value: new THREE.Matrix4() }; }
      const mk = (d, side) => hacerMat(S.FS_CLARO, S.VS_CLARO, u, { [cl === "VIDRIO" ? "PARED" : cl]: 1, ...d }, { side, ...(N === 0 ? { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, depthWrite: false, premultipliedAlpha: true } : {}) });
      const mt = p.corta ? par(mk) : mk({}, THREE.FrontSide), o = new THREE.Mesh(geo, mt); if (p.corta) o.userData.par = pares.findIndex((x) => x[0] === mt); o.userData.claro = { m, u, p }; o.renderOrder = p.capa; o.layers.enable(C_REFLEJO); g.add(o); claros[p.capa - 1].push(o);
      if (N === 0 && p.tinta > .3 && !p.corta) {
        // el contorno de un vidrio: primero su frente marca la profundidad, luego el casco. Sin eso, el casco se ve por dentro y lo oscurece
        const antes = new THREE.Mesh(geo, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: S.VS_CLARO.replace("in vec3 aLiso;", ""), fragmentShader: "layout(location = 0) out vec4 o; void main() { o = vec4(0.0); }", uniforms: { uPant: U.uPant, uGrosor: U.uGrosor }, transparent: true, colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 }));
        const h = new THREE.Mesh(geo, hacerMat(S.FS_CASCO.replace("in vec3 vN, vNl, vW, vP, vCol; in float vT; flat in vec4 vA, vB; flat in vec2 vC;", "").replace("if (vC.y < .01) discard;", ""), S.VS_CLARO, {}, { CASCO: 1 }, { side: THREE.BackSide, transparent: true, depthWrite: false }));
        antes.renderOrder = p.capa - .6; h.renderOrder = p.capa - .3; for (const x of [antes, h]) g.add(x);
      }
    }
    for (const o of g.children) if (o.userData.claro?.p.cristal) o.onBeforeRender = () => { o.userData.claro.u.uInv.value.multiplyMatrices(o.userData.claro.p.cristal.m.clone().invert(), new THREE.Matrix4().copy(o.matrixWorld).invert()); };
    const b = new THREE.Box3(), t = new THREE.Box3(); for (const o of g.children) if (o.isMesh && (o.userData.par === parDe(mSombra) || o.userData.claro)) { o.updateMatrix(); o.geometry.boundingBox ?? o.geometry.computeBoundingBox(); b.union(t.copy(o.geometry.boundingBox).applyMatrix4(o.matrix)); } if (b.isEmpty()) cajas.delete(g); else cajas.set(g, b);
  }
  for (const n of M.nodos.values()) monta(nodos[n.nombre], n.partes, Mb.nodos.get(n.nombre)?.partes ?? []);
  escena.updateMatrixWorld(true); const caja = new THREE.Box3(), centro = new THREE.Vector3(), bM = new THREE.Box3(); let radio = 1, ladoT = .3;
  /** cuánto mide lo que hay: de ahí salen el mapa de sombra y el de contacto */
  function mideCaja() { caja.makeEmpty(); for (const [g, b] of cajas) { let v = true; for (let p = g; p; p = p.parent) if (!p.visible) v = false; if (v) caja.union(bM.copy(b).applyMatrix4(g.matrixWorld)); } if (caja.isEmpty()) caja.set(new THREE.Vector3(-.2, 0, -.2), new THREE.Vector3(.2, .2, .2)); caja.getCenter(centro); radio = caja.getSize(new THREE.Vector3()).length() / 2 * 1.02; ladoT = Math.max(caja.max.x, -caja.min.x, caja.max.z, -caja.min.z) + .06; }
  mideCaja();
  // ---- mesa y fondo
  const TOCA = 256, camT = new THREE.OrthographicCamera(-ladoT, ladoT, ladoT, -ladoT, 0, .09); camT.layers.set(C_SOMBRA); camT.position.set(0, -.0005, 0); camT.up.set(0, 0, 1); camT.lookAt(0, 1, 0); camT.updateMatrixWorld(); camT.updateProjectionMatrix();
  const borra = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: "out vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }", fragmentShader: "in vec2 v; uniform sampler2D t; uniform vec2 d; layout(location=0) out vec4 o; void main() { vec2 s = vec2(0.0); float n = 0.0; for (int i = -8; i <= 8; i++) { float p = exp(-float(i*i) * .035); vec2 a = texture(t, v + d * float(i) * .55).rg, b = texture(t, v + d * float(i) * 2.2).rg; s += vec2(a.r, b.g) * p; n += p; } o = vec4(s / n, 0.0, 1.0); }", uniforms: { t: { value: null }, d: { value: new THREE.Vector2() } }, depthTest: false, depthWrite: false });
  const lienzo = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), borra), camP = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); lienzo.frustumCulled = false; const rtTa = new THREE.WebGLRenderTarget(TOCA, TOCA, { depthBuffer: true }), rtTb = new THREE.WebGLRenderTarget(TOCA, TOCA, { depthBuffer: false });
  const uM = { tToca: { value: null }, tReflejo: { value: null }, uHayReflejo: { value: 0 }, uLadoToca: { value: ladoT }, uMesa: { value: new THREE.Vector3() }, uVPR: { value: new THREE.Matrix4() }, uPie: { value: new THREE.Vector4(...(M.pie ?? [0, 0, .062, 1.5])) }, uVid: { value: [0, 1, 2].map((i) => new THREE.Vector4(...(M.vidrios?.[i] ?? [0, 0, 0, 0]))) } };
  const FIN = [.85, 1.9, .60, 1.12], uF_C = { value: null }, uF = { uInvP: { value: new THREE.Matrix4() }, uAmplia: { value: 2.7 }, uSube: { value: .43 }, tFondoC: uF_C }, uE = estacion ? { tCaraA: { value: null }, tCaraB: { value: null }, uHayCaras: { value: 0 }, uSinFondo: { value: 0 }, uTapete: { value: new THREE.Vector4(...estacion.tapete) }, tFondoC: uF_C, tArriba: { value: null }, uCalma: { value: 0 }, uHayArriba: { value: 0 }, uCajaA: { value: new THREE.Vector3(...estacion.caja[0]) }, uCajaB: { value: new THREE.Vector3(...estacion.caja[1]) }, uFoto: { value: new THREE.Vector3(...estacion.ojo) }, uFotoN: { value: new THREE.Vector3(...(estacion.ojoLlegada ?? estacion.ojo)) }, uArr: { value: new THREE.Vector4(0, 0, 1, 1) }, uArrR: { value: new THREE.Vector4(0, 0, 1, 1) }, uCantoC: { value: new THREE.Vector3() }, tPiedra: { value: null }, uPunto: { value: .001 }, uLente: { value: 0 }, uFoco: { value: 1 } } : null,
    fondo = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), hacerMat(estacion ? S.FS_FONDO_E : S.FS_FONDO, S.VS_FONDO, uF, {}, { depthWrite: false, depthFunc: THREE.LessEqualDepth })); fondo.frustumCulled = false; fondo.renderOrder = 50; fondo.layers.enable(C_REFLEJO); escena.add(fondo);
  Object.assign(uM, { uAmplia: uF.uAmplia, tFondoC: uF.tFondoC, uSube: uF.uSube, uFin: { value: new THREE.Vector4(...FIN) }, uFirme: { value: new THREE.Vector4(...(firme ? [firme.x[0], firme.x[1], firme.z[0], firme.z[1]] : [0, 0, 0, 0])) }, uCanto: { value: firme?.alto ?? 0 }, uHayLuz: { value: 0 }, tLuz: { value: null } }); if (uE) { Object.assign(uM, uE); Object.assign(uF, { uFirme: uM.uFirme }, uE); uF.uAmplia.value = 1; uF.uSube.value = 0; for (const k in uF) fondo.material.uniforms[k] = uF[k]; } const mesa = new THREE.Mesh(estacion ? new THREE.PlaneGeometry(7, 6).rotateX(-Math.PI / 2).translate(-.4, 0, .4) : new THREE.PlaneGeometry(4, firme ? 2.6 : 1.6).rotateX(-Math.PI / 2).translate(0, 0, firme ? .05 : .37), hacerMat(estacion ? S.FS_MESA_E : S.FS_MESA, S.VS_MESA, uM)); mesa.renderOrder = 40; escena.add(mesa);      // después de la pieza: lo tapado no se pinta

  // ---- capas
  const pases = crearPases(renderer, { nivel, pincel, mrt }), nueva = (id, muestras, suelta = false) => ({ id, c: pases.capa(muestras, suelta), nodos: [], esconde: [], n: 0, sucia: true, toco: true, zona: null, toca: null, espejo: null, centro: new THREE.Vector3(), radio: 0, viva: true, crece: [0, 0] });
  const base = nueva("base", NA ? 0 : 4), /* con tinta (alta y deluxe) las orillas las suaviza la pasada de pantalla: pedírselo también a la tarjeta costaba 9 veces más */ fino = mrt ? 0 : renderer.getPixelRatio() > 2.3 ? 2 : 4, todo = nueva("todo", mrt ? 0 : 2, true), grupos = [...(estacion ? ["arriba"] : []), ...Object.keys(vivos)].map((id) => nueva(id, fino)), circulos = []; let AF = NA, corteV = 0, dpr = 1, W = 0, H = 0, mov = true, todoVale = false, esc = 0, tAntes = 0, lentos = 0, holgados = 0, camara = null, foto = null, funde0 = 0, fundeMs = 0, destino = null; const tam = new THREE.Vector2();
  function agrupa() { const vivas = grupos.map((g) => g.nodos); base.esconde = vivas.flat(); grupos.forEach((g, i) => { g.esconde = vivas.slice(i + 1).flat(); g.viva = g.nodos.length > 0 || g.id === "arriba"; }); }
  for (const g of grupos) g.nodos = (vivos[g.id] ?? []).map((n) => nodos[n]); agrupa();
  const con = (lista, f) => { const L = lista.filter((n) => n.visible); for (const n of L) n.visible = false; f(); for (const n of L) n.visible = true; };

  /** el centro de un vidrio y qué tan lejos está su pared de afuera: un tubo trae dos paredes, y solo la de afuera lleva línea */
  function afuera(g, c) { const P = g.attributes.position, Q = g.attributes.normal; let d = 1e-6; if (Q) for (let i = 0; i < P.count; i++) if (Math.abs(Q.getY(i)) < .5) d = Math.max(d, Q.getX(i) * (P.getX(i) - c.x) + Q.getZ(i) * (P.getZ(i) - c.z)); return new THREE.Vector4(c.x, c.y, c.z, d); }
  /** este vidrio guarda algo que se lee: no lo tapa ni le borra la tinta (pintura.js, PARED). Lo decide quien conoce la pieza entera (universal.js) */
  function guarda(o, si) { const { u, m } = o.userData.claro; if (m.clase !== "vidrio" || u.uGuarda.value === +si) return false; u.uGuarda.value = +si; if (N) Object.assign(o.material, si ? { depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor } : { depthWrite: true, blending: THREE.NoBlending }); return true; }
  /** para saber qué aporta y cuánto cuesta cada cosa: se apaga una y se vuelve a prender. luz: la del lugar, o la de la Tierra */
  let tHizo = 0, tCuadro = 0, techo = 0, subio = -1e9; const EF = { sombra: true, vidrio: true, reflejos: true, luz: true }; let liso = null;
  function efecto(k, si) { EF[k] = si; if (k === "reflejos") { liso ??= pintarCuarto(renderer, 4, 0); U.tCuarto.value = si ? cuarto.textura : liso.textura; U.uEscC.value = si ? cuarto.escala : 0; } if (k === "luz") ponLuz(si ? MU : MUNDOS.tierra); for (const C of [base, todo, ...grupos, ...circulos]) C.toco = true; todoSucio(true); }
  function ponLuz(m) { SOL0.set(...m.sol).normalize(); sol.copy(SOL0); U.uSolC.value.set(...m.solC); U.uCielo.value.set(...m.cielo); U.uRebote.value.set(...m.rebote); U.uGobo.value = m.hojas ? 1 : 0; (m.hojas ?? []).forEach((h, i) => U.uHoja.value[i].set(...h)); }
  function ponMundo(id) {
    MU = MUNDOS[id]; cuarto?.soltar(); if (estacion) { const f = [firme.x[0], firme.x[1], firme.z[0], firme.z[1]]; cuarto = cuboDeFoto(renderer, estacion.foto, { tam: N === 2 ? 512 : 256, terminada: true, tope: .74 / MU.expo, reflejo: { firme: f, mesa: MU.mesa, lampara: estacion.lampara } }); uE.uCantoC.value.copy(c3(su ? SU.CANTO : MU.canto)); } else cuarto = pintarCuarto(renderer, N === 2 || MU.hipotetico ? 512 : 256, MU.cuarto); U.tCuarto.value = cuarto.textura; const fb = Math.max(0, (N === 0 ? 2.2 : N === 2 ? 2.0 : 1.2) + MU.borroso); horneado?.dispose(); horneado = estacion ? cuboDeFoto(renderer, estacion.foto, { tam: 256, abre: .0165, terminada: true, tope: 1 / MU.expo }).rt : hornearFondo(renderer, cuarto, { lod: fb, abre: .028 * (MU.borroso < 0 ? .4 : 1), tam: MU.hipotetico ? 512 : 256 }); uF.tFondoC.value = horneado.texture; U.uEscC.value = cuarto.escala; SOL0.set(...MU.sol).normalize(); sol.copy(SOL0); U.uSolC.value.set(...MU.solC); U.uCielo.value.set(...MU.cielo); U.uRebote.value.set(...MU.rebote); U.uExpo.value = MU.expo; U.uNoche.value = MU.cuarto === 1 ? 1 : 0; U.uGobo.value = MU.hojas ? 1 : 0; (MU.hojas ?? []).forEach((h, i) => U.uHoja.value[i].set(...h)); U.uHojaS.value = MU.suave; U.uHojaB.value = MU.fuera; U.uTintaC.value.set(su ? SU.TINTA : MU.cuarto === 1 ? "#0b1322" : MU.tinta); uM.uMesa.value.copy(c3(MU.mesa)); pases.tinta = su ? SU.TINTA : MU.tinta; luzV = MU.luz0; todoSucio(true);
  }
  function todoSucio(completo = false) { mapaTodo.vale = false; for (const C of [base, todo, ...grupos, ...circulos]) { C.sucia = true; C.n = 0; if (completo) C.toco = true; } todoVale = false; }
  // con la cámara en movimiento el sol no se mueve: su mapa se hace una vez y se guarda mientras nada cambie de lugar
  const mapaTodo = { rt: null, vale: false, m: new THREE.Matrix4(), t: 0, v: 0, usos: 0 };
  /** la luz de la mesa, guardada: 1 mm por punto. Solo en alta, y solo si ya van dos cuadros en que nada más se mueve la cámara: hacerla cuesta lo que un cuadro */
  const luzM = { rt: null, v: -1, malla: firme && N === 1 ? new THREE.Mesh(lienzo.geometry, hacerMat(S.FS_MESA, S.VS_LUZ, uM, { HORNEA: 1, MRT: false }, { depthTest: false, depthWrite: false })) : null }; if (luzM.malla) luzM.malla.frustumCulled = false;
  function luzMesa(C) {
    if (su || !luzM.malla || C !== todo || mapaTodo.usos < 2) return 0;
    if (luzM.v !== mapaTodo.v) { luzM.v = mapaTodo.v; luzM.rt ??= new THREE.WebGLRenderTarget(Math.round((firme.x[1] - firme.x[0]) * 1000), Math.round((firme.z[1] - firme.z[0]) * 1000), { depthBuffer: false, type: THREE.HalfFloatType }); const l = uM.tLuz.value; uM.tLuz.value = null; renderer.autoClear = true; renderer.setRenderTarget(luzM.rt); renderer.render(luzM.malla, camP); uM.tLuz.value = luzM.rt.texture; void l; }
    return 1;
  }
  /** en qué rectángulo de la pantalla caben las piezas: fuera de él no hay tinta que buscar. null: en casi toda */
  const esq = new THREE.Vector3(), PVr = new THREE.Matrix4();
  function dondeHayPieza(cam, w, h, m) {
    let x0 = 1, x1 = 0, y0 = 1, y1 = 0; PVr.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    for (const [g, b] of cajas) { let v = true; for (let p = g; p; p = p.parent) if (!p.visible) v = false; if (!v || b.isEmpty()) continue; for (let i = 0; i < 8; i++) { esq.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(g.matrixWorld); const e = PVr.elements, q = e[3] * esq.x + e[7] * esq.y + e[11] * esq.z + e[15]; if (q < .02) return null; esq.applyMatrix4(PVr); const x = esq.x * .5 + .5, y = esq.y * .5 + .5; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
    const a = Math.max(0, Math.floor(x0 * w - m)), b = Math.min(w, Math.ceil(x1 * w + m)), c = Math.max(0, Math.floor(y0 * h - m)), d = Math.min(h, Math.ceil(y1 * h + m)); if (b <= a || d <= c) return [0, 0, 0, 0];
    return (b - a) * (d - c) > w * h * .88 ? null : [a, c, b - a, d - c];
  }
  /** el sol dibuja su mapa: de toda la escena o, si la capa es chica, solo de lo que ella ve */
  function sombra(C, n) {
    if (su) { if (C.toco || !C.toca) contacto(C); uM.tToca.value = C.toca.texture; return; }      // Diseño casi no tiene sombra de una pieza sobre otra: no hay mapa que dibujar
    if (C === todo && mapaTodo.vale && !C.toco) { mapaTodo.usos++; U.uMSombra.value.copy(mapaTodo.m); U.uTexel.value = mapaTodo.t; U.tSombra.value = mapaTodo.rt.depthTexture; uM.tToca.value = C.toca.texture; return; }
    // el mapa mide lo que hace falta: la mesa entera, 2048; un círculo, 512. En movimiento, la mitad; al afinar, completo
    const cabe = C.radio > 0 && C.radio < radio * .85, R = cabe ? C.radio : radio, ce = cabe ? C.centro : centro, L = Math.min(LS, Math.max(C.camara ? 512 : 256, 2 ** Math.ceil(Math.log2(LS * R / radio * (n > 1 || !NA || C === todo ? 1 : .5))))), rt = C === todo ? (mapaTodo.rt?.width === L ? mapaTodo.rt : (mapaTodo.rt?.depthTexture.dispose(), mapaTodo.rt?.dispose(), mapaTodo.rt = mapa(L))) : delMapa(L); camS.left = camS.bottom = -R; camS.right = camS.top = R; camS.near = .01; camS.far = radio * 4 + .2; camS.position.copy(ce).addScaledVector(sol, radio * 2); camS.lookAt(ce); camS.updateMatrixWorld(); camS.updateProjectionMatrix(); U.uMSombra.value.multiplyMatrices(camS.projectionMatrix, camS.matrixWorldInverse); U.uTexel.value = radio / R / 2048;
    U.tSombra.value = null; renderer.autoClear = true; renderer.setClearColor(0, 0); renderer.setRenderTarget(rt); if (EF.sombra) renderer.render(escena, camS); else renderer.clear(); U.tSombra.value = rt.depthTexture; if (C === todo) { mapaTodo.vale = true; mapaTodo.v++; mapaTodo.usos = 0; mapaTodo.m.copy(U.uMSombra.value); mapaTodo.t = U.uTexel.value; }
    if (C.toco) contacto(C);
    uM.tToca.value = C.toca.texture;
  }
  /** dónde toca la pieza la mesa, visto desde abajo y borroso */
  function contacto(C) { C.toco = false; C.toca ??= new THREE.WebGLRenderTarget(TOCA, TOCA, { depthBuffer: false }); renderer.autoClear = true; renderer.setClearColor(0, 0); renderer.setRenderTarget(rtTa); if (EF.sombra) renderer.render(escena, camT); else renderer.clear(); for (const [a, b, x, y] of [[rtTa, rtTb, 1, 0], [rtTb, C.toca, 0, 1]]) { borra.uniforms.t.value = a.texture; borra.uniforms.d.value.set(x / TOCA, y / TOCA); renderer.setRenderTarget(b); renderer.render(lienzo, camP); } }
  const copias = [], cz = new THREE.PerspectiveCamera(), camR = new THREE.PerspectiveCamera(), PV = new THREE.Matrix4(), fr = new THREE.Frustum(), pt = new THREE.Vector3(), halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; }; camR.layers.set(C_REFLEJO);
  function uniformes(cam) { cam.getWorldPosition(U.uOjo.value); U.uVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); uF.uInvP.value.copy(cam.projectionMatrixInverse); }
  /** la misma cámara, pero solo un pedazo de su imagen (z en puntos de una pantalla de w × h) */
  function recorta(PM, z, w, h, volteo = 1) { const e = PM.elements, hx = z.w / w, hy = z.h / h, cx = (2 * z.x + z.w) / w - 1, cy = (2 * z.y + z.h) / h - 1; e[0] /= hx; e[8] = (e[8] + cx * volteo) / hx; e[5] /= hy; e[9] = (e[9] + cy) / hy; }
  /** dibuja una capa. n = 1: el cuadro normal; n ≥ 2: un poco distinto cada vez, y se junta con los de antes */
  function pinta(C, cam, w, h, z, d, n, foco) {
    const auto = renderer.autoClear, cc = new THREE.Color(), ca = renderer.getClearAlpha(); renderer.getClearColor(cc); const marco = z ? [z.x / w, z.y / h, z.w / w, z.h / h] : [0, 0, 1, 1], cw = z ? z.w : w, ch = z ? z.h : h; C.c.tamano(cw, ch);
    if (n > 1) { const an = n * 2.39996, r = Math.sqrt((n - .5) / AF) * MU.disco, a = new THREE.Vector3(1, 0, 0).cross(SOL0).normalize(), b = a.clone().cross(SOL0); sol.copy(SOL0).addScaledVector(a, Math.cos(an + 1) * r).addScaledVector(b, Math.sin(an + 1) * r).normalize(); U.uSemilla.value = (n * .6180339) % 1; } else { sol.copy(SOL0); U.uSemilla.value = 0; }
    U.uToques.value = N === 2 ? 9 : 7;      // el cuadro que se mueve lleva la orilla de sombra igual de ancha que la fina: si no, al parar «salta»
    con(C.esconde, () => {
      sombra(C, n); uM.uHayLuz.value = luzMesa(C); U.uPant.value.set(cw, ch); U.uGrosor.value = mz === 2 ? Math.max(1.5, 1.05 * d * MZ.CONTORNO) : Math.max(1.5, 1.05 * d) * (mz ? MZ.CONTORNO : 1);      /* «Fuerte»: nunca menos de punto y medio; con menos, la orilla del vidrio de reloj se cortaba en pedacitos al verlo de lejos */ U.uTrazo.value = d;
      cam.updateMatrixWorld(); cz.copy(cam, false); cz.matrixAutoUpdate = true; const PM = cz.projectionMatrix;
      if (n > 1) { PM.elements[8] += (halton(n, 2) - .5) * 2 / w; PM.elements[9] += (halton(n, 3) - .5) * 2 / h;
        if (N === 2 && E.apertura) { const D = Math.max(.05, cam.position.distanceTo(foco)), an = n * 2.39996, r = Math.sqrt((n - .5) / AF), ap = E.apertura * D, dx = Math.cos(an) * r * ap, dy = Math.sin(an) * r * ap; cz.position.addScaledVector(pt.set(1, 0, 0).transformDirection(cam.matrixWorld), dx).addScaledVector(pt.set(0, 1, 0).transformDirection(cam.matrixWorld), dy); PM.elements[8] -= dx * PM.elements[0] / D; PM.elements[9] -= dy * PM.elements[5] / D; } }
      const entera = PM.clone(); if (z) recorta(PM, z, w, h); cz.projectionMatrixInverse.copy(PM).invert(); cz.updateMatrixWorld();
      uM.uHayReflejo.value = 0; if (uE) { uE.uArr.value.set(z ? z.x / w : 0, z ? z.y / h : 0, 1 / w, 1 / h); uE.uHayArriba.value = C.camara || !uE.tArriba.value ? 0 : 1; uE.uPunto.value = 2 * Math.tan(cam.fov * Math.PI / 360) / h; uE.uFoco.value = Math.max(.12, cam.getWorldPosition(pt).distanceTo(E.foco ?? centro)); }
      if (N === 2 && EF.reflejos) {      // el reflejo: el modelo sencillo, a un cuarto de tamaño. La mesa ya lo ve borroso
        const rw = Math.max(8, cw >> 2), rh = Math.max(8, ch >> 2); if (C.espejo?.width !== rw || C.espejo?.height !== rh) { C.espejo?.dispose(); C.espejo = new THREE.WebGLRenderTarget(rw, rh, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, colorSpace: THREE.SRGBColorSpace }); }
        camR.copy(cz, false); camR.layers.set(C_REFLEJO); camR.position.copy(cz.position); camR.position.y *= -1; const f = new THREE.Vector3(0, 0, -1).transformDirection(cz.matrixWorld), a = new THREE.Vector3(0, 1, 0).transformDirection(cz.matrixWorld); f.y *= -1; a.y *= -1; camR.up.copy(a); camR.lookAt(camR.position.clone().add(f)); camR.projectionMatrix.copy(entera); camR.projectionMatrix.elements[8] *= -1; if (z) recorta(camR.projectionMatrix, z, w, h, -1); camR.projectionMatrixInverse.copy(camR.projectionMatrix).invert(); camR.updateMatrixWorld(true);
        uniformes(camR); uM.uVPR.value.copy(U.uVP.value); U.uPlano.value = 1; U.uPant.value.set(rw, rh); renderer.autoClear = true; renderer.setClearColor(0, 1); renderer.setRenderTarget(C.espejo); renderer.render(escena, camR); U.uPant.value.set(cw, ch); U.uPlano.value = 0; uM.tReflejo.value = C.espejo.texture; uM.uHayReflejo.value = 1;
      }
      uniformes(cz); const P = C.c.P; renderer.setClearColor(0x808000, 1); renderer.autoClear = true; renderer.setRenderTarget(P);
      if (!mrt) renderer.render(escena, cz);
      else {
        const ver = (k) => { for (const o of opacos) o.visible = k === 0; mesa.visible = fondo.visible = k === 0; for (const o of calcas) o.visible = k === 0; claros.forEach((l, i) => { const at = k === i + 1 && l.length ? C.c.atras : null; for (const o of l) { o.visible = k === i + 1; o.userData.claro.u.tFondo.value = at; } }); };
        ver(0); renderer.render(escena, cz); renderer.autoClear = false; fr.setFromProjectionMatrix(PV.multiplyMatrices(cz.projectionMatrix, cz.matrixWorldInverse));
        if (EF.vidrio) claros.forEach((l, i) => { if (!l.some((o) => { for (let p = o.parent; p; p = p.parent) if (!p.visible) return false; return fr.intersectsObject(o); })) return; ver(i + 1); renderer.render(escena, cz); });      // sin vidrio a la vista, esa pasada no existe
        for (const o of [...opacos, ...calcas, ...claros.flat(), mesa, fondo]) o.visible = true;
      }
    });
    C.c.termina(cz, d, n, U.uSemilla.value, marco, !C.camara, N === 1 && !z && !C.camara ? dondeHayPieza(cz, cw, ch, 6 * d + 2) : null); renderer.setRenderTarget(null); renderer.setClearColor(cc, ca); renderer.autoClear = auto; C.n = n; pintadas++; puntos += cw * ch;
  }
  let pintadas = 0, puntos = 0, turno = 0;
  /** qué pedazo de la pantalla ocupa un grupo, con su sombra en la mesa y un margen */
  function zonaDe(C, cam) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const nada = () => [1e9, -1e9, 1e9, -1e9], p = (q, r) => { q.project(cam); if (Math.abs(q.z) > 1) return; const x = (q.x * .5 + .5) * W, y = (q.y * .5 + .5) * H; r[0] = Math.min(r[0], x); r[1] = Math.max(r[1], x); r[2] = Math.min(r[2], y); r[3] = Math.max(r[3], y); }, v = new THREE.Vector3(), s = new THREE.Vector3();
    for (const g of C.nodos) g.traverse((o) => { const b = cajas.get(o); if (!b || !o.visible) return; const de = nada(), so = nada(), re = nada(); for (let i = 0; i < 8; i++) { v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld); if (v.y > 0) p(s.copy(v).addScaledVector(SOL0, -v.y / SOL0.y), so); if (N === 2 && v.y > 0) p(s.set(v.x, -v.y, v.z), re); p(v, de); }
      for (const r of [de, so, re]) if (r[1] > 0 && r[3] > 0 && r[0] < W && r[2] < H) { x0 = Math.min(x0, r[0]); x1 = Math.max(x1, r[1]); y0 = Math.min(y0, r[2]); y1 = Math.max(y1, r[3]); } });
    const m = 16 * dpr; x0 -= m; y0 -= m; x1 += m; y1 += m; if (x1 <= 0 || y1 <= 0 || x0 >= W || y0 >= H || x1 < x0) return null;
    // el tamaño solo crece, de 32 en 32: apartar memoria a cada rato es lo que da tirones
    const w = Math.min(W, C.crece[0] = Math.max(C.crece[0], Math.ceil((Math.min(x1, W) - Math.max(x0, 0)) / 32) * 32)), h = Math.min(H, C.crece[1] = Math.max(C.crece[1], Math.ceil((Math.min(y1, H) - Math.max(y0, 0)) / 32) * 32));
    return { x: Math.round(Math.min(W - w, Math.max(0, (Math.max(x0, 0) + Math.min(x1, W) - w) / 2))), y: Math.round(Math.min(H - h, Math.max(0, (Math.max(y0, 0) + Math.min(y1, H) - h) / 2))), w, h };
  }
  /** hasta dónde llega lo que ve ese pedazo, para ajustar el mapa de sombra */
  function alcance(C, cam, z, w, h) {
    const b = new THREE.Box3(), a = new THREE.Vector3(), d = new THREE.Vector3(), q = new THREE.Vector3(), o = cam.getWorldPosition(new THREE.Vector3()), g = caja.clone().expandByScalar(.02); g.min.y = -.001;
    for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) { a.set(((z ? z.x + z.w * i / 4 : w * i / 4) / w) * 2 - 1, ((z ? z.y + z.h * j / 4 : h * j / 4) / h) * 2 - 1, .5).unproject(cam); d.copy(a).sub(o).normalize(); for (const y of [0, caja.max.y * .5, caja.max.y]) { const t = (y - o.y) / d.y; if (t > 0 && t < 9) b.expandByPoint(g.clampPoint(q.copy(o).addScaledVector(d, t), new THREE.Vector3())); } for (const zz of [caja.min.z, 0, caja.max.z]) { const t = (zz - o.z) / d.z; if (t > 0 && t < 9) b.expandByPoint(g.clampPoint(q.copy(o).addScaledVector(d, t), new THREE.Vector3())); } }
    if (b.isEmpty()) { C.radio = 0; return; } b.getCenter(C.centro); C.radio = b.getSize(q).length() / 2 + .012;
  }
  const nitido = () => Math.max(Math.min(dpr, DPR_MOV[nivel]) * ESCALAS[esc], Math.min(dpr, PISO[nivel]));
  function mide() { renderer.getDrawingBufferSize(tam); dpr = renderer.getPixelRatio(); if (tam.x !== W || tam.y !== H) { W = tam.x; H = tam.y; for (const g of grupos) g.crece = [0, 0]; todoSucio(); mov = true; } }
  function luces(t) {
    M.luces.forEach((L, i) => { const late = M.laten === false ? 1 : 1 + .05 * Math.sin(t * 3.1) + .03 * Math.sin(t * 7.7), k = L.fuerza * luzV * late * MU.luces; U.uLP.value[i].set(L.pos[0], L.pos[1], L.pos[2], L.radio); U.uLC.value[i].copy(c3("#" + L.color, k)); });
    U.uEnciende.value = MU.cuarto === 1 ? .55 + .75 * luzV : .45 + 2.4 * luzV; for (const l of claros) for (const o of l) o.userData.claro.u.uLuz.value = (o.userData.claro.m.luz ?? 0) * luzV * (MU.cuarto === 1 ? .8 : 1);
  }
  const LLENA = () => ({ x: 0, y: 0, w: W, h: H });
  /** junta las capas en la pantalla (o en «a»): poner imágenes ya hechas casi no cuesta */
  function muestra(a = destino, ahora = 0, solo = false) {
    if (todoVale) pases.pon(todo.c.textura, LLENA(), { a, suave: mrt, suelta: mrt });
    else { pases.pon(base.c.textura, LLENA(), { a, suave: mrt && base.n < 3 }); const b = 10 * dpr; for (const g of grupos) if (g.viva && g.zona && g.n) { const z = g.zona; pases.pon(g.c.textura, z, { a, suave: mrt && g.n < 3, borde: [z.x > 0 ? b : 0, z.y > 0 ? b : 0, z.x + z.w < W ? b : 0, z.y + z.h < H ? b : 0] }); } }
    for (const C of circulos) if (C.n && C.alfa > 0) pases.pon(C.c.textura, C.zona, { a, circulo: true, alfa: C.alfa, suave: mrt && C.n < 3 });
    if (fundeMs) { const k = (ahora - funde0) / fundeMs; if (k < 1) pases.pon(foto.texture, LLENA(), { alfa: 1 - k * k * (3 - 2 * k), a }); else fundeMs = 0; }
    if (a) a.viewport.set(0, 0, W, H); renderer.setRenderTarget(solo ? null : a); if (!a) renderer.setViewport(0, 0, W / dpr, H / dpr);
  }
  /** guarda lo que se ve y lo desvanece encima de lo que siga: así nada cambia de golpe entre un cuadro y otro. sigue: aguanta aunque la cámara se mueva */
  let otra2 = null, aguanta = false;
  function congela(ms, sigue = true) {
    if (!ms || !W || !(base.n || todoVale)) return; if (otra2?.width !== W || otra2?.height !== H) { otra2?.dispose(); otra2 = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false, colorSpace: THREE.SRGBColorSpace }); }
    const t = otra2; muestra(t, performance.now(), true); otra2 = foto; foto = t; fundeMs = ms; aguanta = sigue; funde0 = performance.now();      // si ya había un fundido a medias, la foto nueva lo trae incluido
  }
  function cerca(C, n) { const l = Math.max(8, Math.round(C.lado * dpr)); C.zona = { x: Math.round(C.x * dpr), y: Math.round(C.y * dpr), w: l, h: l }; C.centro.copy(C.mira); C.radio = .062; pinta(C, C.camara, l, l, null, dpr, n, C.mira); }
  const alDia = (C) => C.n >= Math.max(1, C.camara ? NA : AF);
  const E = {
    /** apertura: qué tanto se desenfoca lo que no está en foco (0 = nada) · foco: a qué punto */
    apertura: .0028, /** ms que se dedica a afinar una imagen quieta */ prisa: 1200, foco: null, nombre: "mejorado", modelo: M, nodos, escena, afina: NA, U, claros, opacos, circulos, grupos,
    get mundo() { return MU; }, get suave() { return su; }, get cual() { return su ? "ahora" : ["antes", "mezcla", "fuerte"][mz]; }, get bytes() { return bytes; }, /** qué parte de su nitidez usa mientras gira la vista: 1 es la misma que quieta */ get escala() { return dpr ? nitido() / dpr : 1; }, cuenta: () => ({ pintadas, puntos }),
    /** 0 cerrado · 1 abierto. En vivo: solo se mueve un plano */
    corte(v) { const C = M.corte; if ((v > 0) !== (corteV > 0)) for (const o of [...opacos, ...calcas, ...claros.flat(), ...cascos, ...bajos, ...espejos]) if (o.userData.par != null && o.userData.par >= 0) o.material = pares[o.userData.par][v > 0 ? 1 : 0]; corteV = v; U.uCorte.value.set(...C.normal, C.de + (C.a - C.de) * v); todoSucio(true); mov = true; },
    luz(v) { luzV = v; }, movio() { for (const C of [base, todo]) C.toco = true; },
    /** otro lugar, en vivo: no se vuelve a armar ni a bajar nada. ms: el cambio se funde con lo que se veía */
    ponMundo(id, ms = 0) { if (ms) congela(ms); ponMundo(id); },
    congela, /** cambió la luz que cede (cede.js): se repinta todo, como cuando se mueve la cámara; las sombras no cambian */ cedio() { for (const C of [base, todo, ...grupos, ...circulos]) { C.sucia = true; C.n = 0; } mov = true; todoVale = false; },
    /** agrega un cuerpo en vivo. partes: lo que dibuja; bajas: lo mismo más sencillo, para su sombra. Regresa el grupo: su matriz la pone quien llama */
    agrega(nombre, partes, bajas = partes) { const g = new THREE.Group(); g.name = nombre; g.matrixAutoUpdate = false; nodos[nombre] = g; raiz.add(g); monta(g, partes, bajas); g.userData.partes = [...new Set([...partes, ...bajas])]; return g; },
    quita(nombre) { const g = nodos[nombre]; if (!g) return; for (const L of [opacos, calcas, cascos, ...claros, bajos, espejos]) for (let i = L.length - 1; i >= 0; i--) if (L[i].parent === g) L.splice(i, 1); for (const o of g.children) o.geometry.dispose(); for (const p of g.userData.partes ?? []) if (p.ren != null) { libres.push(p.ren); p.ren = null; } cajas.delete(g); g.removeFromParent(); delete nodos[nombre]; for (const x of grupos) x.nodos = x.nodos.filter((o) => o !== g); },
    /** algo de lo quieto cambió: se mide de nuevo y se repinta lo guardado */
    cambio() { escena.updateMatrixWorld(); mideCaja(); camT.left = camT.bottom = -ladoT; camT.right = camT.top = ladoT; camT.updateProjectionMatrix(); uM.uLadoToca.value = ladoT; todoSucio(true); },
    renglon, cajas, get caja() { return caja; }, set destino(v) { destino = v; }, get destino() { return destino; }, get fundiendo() { return fundeMs > 0; }, luces(L) { M.luces = L.slice(0, 2); for (let i = L.length; i < 2; i++) U.uLP.value[i].set(0, 0, 0, 0); }, vidrios(L) { uM.uVid.value.forEach((v, i) => v.set(...(L[i] ?? [0, 0, 0, 0]))); },
    /** se movió casi todo (cargar la balanza entera): se pinta como si se moviera la cámara, en una sola imagen */
    mueveTodo() { mov = true; todo.toco = base.toco = true; mapaTodo.vale = false; },
    /** qué nodos forman ahora ese grupo ([] = ya no se mueve solo) */
    grupo(id, lista) {
      const g = grupos.find((x) => x.id === id), dentro = (o) => { for (; o; o = o.parent) if (grupos.some((x) => x.nodos.includes(o))) return true; return false; }, antes = [...g.nodos], nuevos = lista.map((n) => nodos[n]), entran = nuevos.some((o) => !dentro(o)); g.nodos = nuevos; g.crece = [0, 0]; agrupa();
      if (entran || antes.some((o) => !dentro(o))) { congela(140, false); base.sucia = base.toco = true; }      // algo empezó a moverse o dejó de hacerlo: cambia lo guardado
      for (const x of [...grupos, ...circulos]) { x.sucia = x.toco = true; } mapaTodo.vale = false; todo.toco = true; },
    /** algo de ese grupo se movió */
    toca(id) { const i = grupos.findIndex((g) => g.id === id); if (i < 0) { base.sucia = base.toco = true; } grupos.forEach((g, k) => { if (i < 0 || k === i) g.sucia = g.toco = true; else if (k > i) g.arrastra = grupos[i]; });      // lo que va encima solo se repinta si de verdad se enciman
      for (const C of circulos) if (i < 0 || C.de.includes(id)) C.sucia = true; todoVale = false; mapaTodo.vale = false; todo.toco = true; },
    camara(cam) { camara = cam; }, mueveCamara() { mov = true; },
    /** un círculo «de cerca»: { id, camara, mira, x, y (desde abajo), lado } en px de CSS; de: los grupos que lo cambian */
    efecto, guarda, circulo(o) { const C = Object.assign(nueva(o.id, fino), { alfa: 1, de: [] }, o); circulos.push(C); return C; }, mueveCirculo(C) { C.sucia = true; return C; }, sinCirculos() { for (const C of circulos.splice(0)) { C.c.soltar(); C.toca?.dispose(); C.espejo?.dispose(); } },
    /** un cuadro. Regresa true si todavía hay algo que dibujar o afinar */
    cuadro(ahora) {
      const lento = ahora - tCuadro > 34; tCuadro = ahora; mide(); luces(ahora / 1000); escena.updateMatrixWorld(); const cam = camara, foco = E.foco ?? centro; cam.updateMatrixWorld();
      if (estacion) { const q = estacion.antes(cam, W, H, dpr, uE, mov); if (q === "todo") mov = true; else if (q) { const g = grupos[0]; g.sucia = g.toco = true; for (const x of grupos.slice(1)) x.arrastra = g; } }
      if (mov) {      // la cámara se mueve: una sola imagen, con la nitidez que aguante el aparato
        if (!todoVale && (base.n > 2 || !NA && base.n) && !fundeMs) congela(NA ? 80 : 130);      // empieza a moverse: la imagen fina se va en cinco cuadros, no en uno
        else if (!aguanta) fundeMs = 0; mov = false; const dt = ahora - tAntes; tAntes = ahora; if (dt > 4 && dt < 500) { 
          if (dt > 21) { holgados = 0; if (++lentos > 5 && esc < 3) { if (ahora - subio < 1500) techo = esc + 1; esc++; lentos = 0; if (!mrt && esc === 1) { todo.c.soltar(); todo.c = pases.capa(0, true); } } }      // seis cuadros tarde: baja un escalón. Si acababa de subir, ya no vuelve a intentar ese. En ligera, lo primero que se va es el suavizado de tarjeta: la nitidez no, porque ya es la mínima en que se leen los números
          else { lentos = 0; if (dt < 18.5 && ++holgados > 120 && esc > techo) { esc--; holgados = 0; subio = ahora; } } }
        const d = nitido(), k = d / dpr; todo.radio = 0; pinta(todo, cam, Math.round(W * k), Math.round(H * k), null, d, 1, foco); for (const C of [base, ...grupos]) { C.sucia = true; C.n = 0; } todoVale = true; for (const C of circulos) if (C.alfa > 0 && C.sucia) { C.sucia = false; cerca(C, 1); } muestra(destino, ahora); return true;      // los círculos «de cerca» tienen su propia cámara: girar la vista no los cambia
      }
      if (todoVale) { congela(220, false); todoVale = false; }      // la cámara se detuvo: lo que se veía se funde con la imagen fina, no se cambia de golpe
      AF = cam.position.distanceTo(foco) < .8 ? NA * 2 : NA;      // de cerca, la orilla de la sombra se ve en escalones: se junta el doble
      let hizo = false; const una = (C, n) => {
        if (C.camara) cerca(C, n);
        else { if (C !== base && n === 1) { C.zona = C.id === "arriba" ? estacion.zona(cam, W, H, dpr) : zonaDe(C, cam); if (!C.zona) { C.n = Math.max(1, AF); return; } alcance(C, cam, C.zona, W, H); } pinta(C, cam, W, H, C === base ? null : C.zona, dpr, n, foco); }
      };
      const L = [base, ...grupos.filter((g) => g.viva), ...circulos.filter((c) => c.alfa > 0)], seToca = (a, b) => a && b && a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
      for (const C of L) { if (C.arrastra && !C.sucia) { const z = C.arrastra.zona; if (!C.n || seToca(z, C.zona)) C.sucia = C.toco = true; } C.arrastra = null; if (C.sucia) { C.sucia = false; una(C, 1); hizo = true; } }
      if (!hizo) { for (const C of L) if (!alDia(C)) una(C, C.n + 1); } else if (NA && base.n && base.n < NA && (base.n < 4 || (!lento && (turno ^= 1)))) una(base, base.n + 1);      // mientras algo se mueve, lo quieto se sigue afinando poco a poco: sus orillas no se quedan en escalones. En un aparato lento, no: ese tiempo es para lo que se mueve
      if (hizo) tHizo = ahora; const basta = ahora - tHizo > E.prisa;      // quieta no dibuja: en un aparato lento no se queda afinando varios segundos, basta con la imagen de cuatro cuadros
      muestra(destino, ahora); return hizo || fundeMs > 0 || L.some((C) => !alDia(C) && !(basta && C.n >= Math.min(4, NA)));
    },
    /** prueba de fuerza: n copias de la pieza en filas, en las mismas llamadas de dibujo (la tarjeta repite cada malla). lugares: [x, z] en metros */
    multiplica(lugares) {
      for (const o of copias.splice(0)) { o.removeFromParent(); o.dispose(); for (const L of [opacos, calcas, ...claros, bajos, espejos]) { const i = L.indexOf(o); if (i >= 0) L.splice(i, 1); } } escena.updateMatrixWorld(true); const T = new THREE.Matrix4(), I = new THREE.Matrix4(), b = caja.clone();
      if (lugares.length) for (const L of [opacos, calcas, ...claros, bajos, espejos]) for (const o of [...L]) { const c = new THREE.InstancedMesh(o.geometry, o.material, lugares.length); c.position.copy(o.position); c.quaternion.copy(o.quaternion); c.scale.copy(o.scale); c.layers.mask = o.layers.mask; c.renderOrder = o.renderOrder; c.frustumCulled = false; c.userData = o.userData; I.copy(o.matrixWorld).invert(); lugares.forEach(([x, z], i) => c.setMatrixAt(i, new THREE.Matrix4().multiplyMatrices(I, T.makeTranslation(x, 0, z)).multiply(o.matrixWorld))); o.parent.add(c); L.push(c); copias.push(c); }
      for (const [x, z] of lugares) { b.expandByPoint(pt.set(caja.min.x + x, 0, caja.min.z + z)); b.expandByPoint(pt.set(caja.max.x + x, caja.max.y, caja.max.z + z)); } b.getCenter(centro); radio = b.getSize(pt).length() / 2 * 1.02; mesa.geometry.dispose(); mesa.geometry = lugares.length ? new THREE.PlaneGeometry(40, 30).rotateX(-Math.PI / 2).translate(0, 0, 14.57) : new THREE.PlaneGeometry(4, firme ? 2.6 : 1.6).rotateX(-Math.PI / 2).translate(0, 0, firme ? .05 : .37); uM.uFin.value.set(...FIN.map((x) => (lugares.length ? x * 12 : x))); agrupa(); if (lugares.length) { base.esconde = []; for (const g of grupos) g.viva = false; } todoSucio(true); mov = true; return b;
    },
    /** a mano, sin capas (comparador y fotos). 0: con la cámara en movimiento; 1…AFINA: la imagen fina, que se enseña desde el cuarto */
    pinta(cam, t = 0, n = 0) { mide(); camara = cam; luces(t); escena.updateMatrixWorld(); if (!n) { mov = false; const d = nitido(), k = d / dpr; todo.toco = true; mapaTodo.vale = false; pinta(todo, cam, Math.round(W * k), Math.round(H * k), null, d, 1, E.foco ?? centro); todoVale = true; muestra(null); return; } if (n === 1) base.toco = true; pinta(base, cam, W, H, null, dpr, n, E.foco ?? centro); if (n >= Math.min(4, NA)) { todoVale = false; muestra(null); } },
    /** compila los programas sin trabar la página. Se llama una vez, antes del primer cuadro */
    async prepara(cam) { mide(); base.c.tamano(W, H); if (!renderer.extensions.has("KHR_parallel_shader_compile")) return; renderer.setRenderTarget(base.c.P); try { await renderer.compileAsync(escena, cam); } finally { renderer.setRenderTarget(null); } },
    soltar() { luzM.rt?.dispose(); luzM.malla?.material.dispose(); for (const C of [base, todo, ...grupos, ...circulos]) { C.c.soltar(); C.toca?.dispose(); C.espejo?.dispose(); } pases.soltar(); uE?.tPiedra.value?.dispose(); cuarto.soltar(); horneado?.dispose(); for (const r of mapas.values()) { r.depthTexture.dispose(); r.dispose(); } mapaTodo.rt?.depthTexture.dispose(); mapaTodo.rt?.dispose(); rtTa.dispose(); rtTb.dispose(); foto?.dispose(); otra2?.dispose(); tT.dispose(); escena.traverse((o) => { if (o.geometry) { o.geometry.dispose(); o.material.dispose?.(); } }); for (const p of pares.flat()) p.dispose(); borra.dispose(); lienzo.geometry.dispose(); },
  };
  /** la pintura de Diseño o la de antes, en vivo. La primera vez se compilan sus programas; luego el cambio es inmediato. Quien llama vuelve a pintar los renglones de las partes */
  E.pintura = (cual) => { if (!estacion) return false; const a = cual === "ahora", b = cual === "mezcla" ? 1 : cual === "fuerte" ? 2 : 0; if (a === su && b === mz) return false; su = a; mz = b; for (const m of dobles) viste(m); if (su) uE.tPiedra.value ??= SU.piedra(N === 0 ? 512 : 1024); estacion.pintura?.(cual); luzM.v = -1; pases.contorno = mz ? MZ.CONTORNO : 1; pases.regla = mz === 2 ? 1 : 0; uE.uCantoC.value.copy(c3(su ? SU.CANTO : MU.canto)); U.uTintaC.value.set(su ? SU.TINTA : MU.tinta); pases.suave = su; pases.tinta = su ? SU.TINTA : MU.tinta; todoSucio(true); mov = true; return true; };
  ponMundo(mundo); if (suave) E.pintura(suave); void NADIE; return E;
}
