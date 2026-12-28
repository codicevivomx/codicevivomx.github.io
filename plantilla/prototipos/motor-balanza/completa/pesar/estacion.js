// La estación Pesar para el motor: el cuarto de atrás (imágenes redondas hechas a escala, desde los lugares donde de verdad se mira), el móvil y la lámpara que cuelgan.
// No sabe de botones ni de pasos: le dicen en qué está (globalThis.__pesar) y lo dibuja. Metros; el origen es el centro de la balanza ya al frente, sobre la mesa.
import * as THREE from "three";
import { VS_ARRIBA, FS_ARRIBA } from "../../motor/pintura.js";
import { vivo } from "../../motor/mezcla.js";
import { FS_ARRIBA_S, CANTO } from "../../motor/suave.js";
import { cuboDeFoto } from "../../motor/cuarto.js";

/** el cuarto de 9.45 × 8.00 × 3.20 m visto desde aquí: la mesa Pesar está en su rincón, a 5 cm de la pared derecha */
const EN = (x, y, z) => [x - 8.90, y - .80, z - 6.10], CAJA = [EN(0, 0, 0), EN(9.45, 3.20, 8.00)], RIEL = 2.24;
/** desde dónde hizo Diseño cada imagen: al llegar y trabajando */
const OJOS = { llegada: EN(8.96, 1.42, 7.36), trabajo: EN(8.90, 1.30, 6.86) }, TAPETE = [7.88 - 8.90, 9.42 - 8.90, 5.55 - 6.10, 7.18 - 6.10];
const LAMPARA = [.24, 1.47, -.08, .146];      // x, y de su boca, z, radio de su luz. Se ve en la imagen del cuarto; aquí solo hace falta para lo que refleja el metal
/* el móvil, a su medida (el brazo grande mide 34 cm, que son 56 unidades) y en el lugar de la imagen de Diseño. De cada lado, masa × distancia da lo mismo:
   6 × 24 = 4.5 × 32 · 3 × 15 = 1.5 × 30 · 1 × 20 = 2 × 10. cuelga: lo que mide cada varilla */
const U = .34 / 56, M = { x: -.147, y: 1.148, z: -.340, r: .0355, B: .155, C: .146, 6: .170, 1.5: .110, 1: .078, 2: .120, colores: { 6: "#F2B632", 1.5: "#F0603F", 1: "#8B63E0", 2: "#2FB594" }, deDiseno: { 6: "#F2B632", 1.5: "#E8573F", 1: "#8B63E0", 2: "#19A394" } };
const CAJON = [[-.375, .53, -.45], [.300, 1.235, -.23]];      // hasta dónde llega al mecerse
/** cada brazo es un resorte con freno: cuánto se inclina, qué tan rápido va, y hacia dónde quiere ir. w: qué tan rápido responde · f: freno */
const G = Math.PI / 180, brazos = [{ a: 0, v: 0, k: -1, w: 7.0, f: .52 }, { a: 0, v: 0, k: .98, w: 8.2, f: .50 }, { a: 0, v: 0, k: -.96, w: 9.6, f: .48 }], /** casi de frente: con más giro, nivelado parecía chueco */ giros = [2 * G, 3 * G, -3 * G], CHUECO = 23.5 * G; let antesT = 0, quieto = false;
/** cuánto debe estar chueco: con algo en el platillo y la aguja fuera de la raya, el lado pesado cuelga de 22 a 24°. Vacía y en cero, la balanza está en equilibrio: el móvil también */
function chueco(P, t) {
  const E = P?.E, PS = globalThis.__pesar; if (!E) return 0; if (E.cargada !== "en_mesa") return 3.2 * G * (PS.vivo ?? 0) * Math.sin(t * .9);
  if (E.raya && (PS.nivela || E.muestra === "ninguna")) return 0; return CHUECO;
}
/** un paso del móvil. Regresa si se movió */
function mece(ahora) {
  const dt = Math.min(quieto ? .05 : .3, (ahora - antesT) / 1000 || 0), q = chueco(globalThis.__pz, ahora / 1000), n = Math.max(1, Math.ceil(dt / .008)); antesT = ahora; let mov = 0;
  for (const b of brazos) { const meta = q * b.k; for (let i = 0; i < n; i++) { b.v += (b.w * b.w * (meta - b.a) - 2 * b.f * b.w * b.v) * dt / n; b.a += b.v * dt / n; } mov = Math.max(mov, Math.abs(b.v), Math.abs(meta - b.a) * 4); }
  if (mov < .006) { const ya = quieto; for (const b of brazos) { b.a = q * b.k; b.v = 0; } quieto = true; return !ya; } quieto = false; return true;
}
// ---- las imágenes del cuarto. En la memoria de la tarjeta hay un solo cuarto a la vez: lo comprimido (KB) se queda, lo abierto (MB) se suelta
const bajado = {}, baja = (u) => (bajado[u] ??= fetch(u).then((r) => { if (!r.ok) throw Error(u); return r.blob(); }).catch((e) => { delete bajado[u]; throw e; })), abre = async (u, o = {}) => createImageBitmap(await baja(u), { colorSpaceConversion: "none", premultiplyAlpha: "none", ...o });
let foto = null, pidiendo = false; const MB = globalThis.__pesar.memoria = { /** lo que hay abierto del cuarto, en MB. espera: imágenes ya abiertas que todavía no pasan a la tarjeta */ trabajo: 0, borroso: 0, llegada: 0, espera: 0, pico: 0 }, ahora = () => MB.trabajo + MB.borroso + MB.llegada + MB.espera + (globalThis.__lab?.pesa?.() ?? 0), suma = () => { MB.pico = Math.max(MB.pico, ahora()); };
/* las seis caras de la llegada. La de enfrente (nz) es lo único que se ve al llegar en un celular; en PC también asoma la izquierda (nx). Las otras cuatro son lisas y van más chicas.
   Mientras el alumno está en el laboratorio solo se bajan (KB). Durante la caminata se abre la de enfrente, si cabe en el límite; así, al llegar solo falta pasarla a la tarjeta */
const LIMITE = { ligera: 19, alta: 55, deluxe: 55 }, ORDEN = ["nz", "nx", "px", "ny", "py", "pz"], lado = (k, n) => (k === "nz" || k === "nx" ? 2048 : 896) / (n === "ligera" ? 2 : 1), cara = (k, n) => globalThis.__pesar.cara(k, lado(k, n)), abiertas = {}, peso = (k, n) => lado(k, n) ** 2 * 4 / 1048576;
let paraCual = ""; export async function bajaCaras(n) { paraCual = n; for (const k of ORDEN) { if (paraCual !== n) return; await baja(cara(k, n)).catch(() => {}); } }
const abreCara = (k, n) => (abiertas[cara(k, n)] ??= (() => { const x = { k, n, mb: peso(k, n) }; MB.espera += x.mb; suma(); x.b = abre(cara(k, n)).catch((e) => { MB.espera -= x.mb; delete abiertas[cara(k, n)]; throw e; }); return x; })()).b, cierraCara = (k, n) => { const u = cara(k, n), x = abiertas[u]; if (!x) return; delete abiertas[u]; MB.espera -= x.mb; void x.b.then((b) => b.close(), () => {}); };
export function preparaCaras(n) { olvidaCaras(n); const l = LIMITE[n] ?? 55; for (const k of deFrente()) if (!abiertas[cara(k, n)] && ahora() + MB_BORROSO(n) - MB.borroso + peso(k, n) <= l) void abreCara(k, n).catch(() => {}); }
/** lo que se ve sin girar la cabeza */ const deFrente = () => (innerWidth > innerHeight * .9 ? ["nz", "nx"] : ["nz"]), MB_BORROSO = (n) => { const k = n === "deluxe" ? 512 : 256; return (k * k * 4 / 3 + 256 * 256) * 6 * 8 / 1048576; };
globalThis.__pesar.bajaCaras = bajaCaras; globalThis.__pesar.preparaCaras = preparaCaras; /** suelta las que estaban abiertas y no pasaron a la tarjeta; menos: las de esa calidad se quedan */ function olvidaCaras(menos) { for (const x of Object.values(abiertas)) if (x.n !== menos) cierraCara(x.k, x.n); }
/** el motor espera la de trabajar (4096) solo para sacar de ella el fondo borroso y lo que refleja el metal; en cuanto los tiene, la suelta. Como va borrosa (cada punto mezcla unos 20 de la imagen), en ligera y en alta se abre a la mitad: 8 MB en vez de 32, y sale igual */
export function lista(alLlegar, chica = "alta") { if (foto) return true; if (!pidiendo) { pidiendo = true; abre(globalThis.__pesar.trabajo(chica === "deluxe" ? 4096 : 2048), { imageOrientation: "flipY" }).then((b) => { const t = new THREE.Texture(b); t.flipY = false; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true; foto = t; pidiendo = false; alLlegar(); }).catch((e) => { pidiendo = false; globalThis.__pesar.falla = "no llegó la imagen del cuarto: " + e.message; }); } return false; }

export function crearEstacion({ renderer, nivel, mundo }) {
  const escena = new THREE.Scene(), v3 = (a) => new THREE.Vector3(...a), col = (h) => new THREE.Color(h), comunes = { uSol: { value: v3([-.42, .78, .46]).normalize() }, uSolC: { value: v3(mundo.solC) }, uCielo: { value: v3(mundo.cielo) }, uRebote: { value: v3(mundo.rebote) }, uOjo: { value: new THREE.Vector3() }, uTintaC: { value: col(mundo.tinta) }, uGris: { value: 0 } };
  const dobles = [], mat = (h, orilla = 0, luz = 0, side = THREE.FrontSide, nuevo = h) => { const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS_ARRIBA, fragmentShader: FS_ARRIBA, side, uniforms: { ...comunes, uColor: { value: col(h) }, uLuz: { value: luz }, uOrilla: { value: orilla }, uSuma: { value: 0 } } }); dobles.push([m, h, nuevo, orilla]); return m; };
  const palo = new THREE.CylinderGeometry(1, 1, 1, 10, 1), bola = new THREE.SphereGeometry(1, nivel === "ligera" ? 28 : 40, nivel === "ligera" ? 18 : 26), oro = mat(mundo.canto, .55, 0, THREE.FrontSide, CANTO), acero = mat("#5a6a82", .3, 0, THREE.FrontSide, "#50617a"), pon = (g, m) => { const o = new THREE.Mesh(g, m); escena.add(o); return o; };
  const Y = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(); /** una varilla de p a q */ const une = (o, p, q, r) => { d.subVectors(q, p); const l = d.length(); o.position.addVectors(p, q).multiplyScalar(.5); o.scale.set(r, l, r); o.quaternion.setFromUnitVectors(Y, d.multiplyScalar(1 / l)); };
  /** un brazo en arco: su punto de apoyo queda arriba y las puntas bajan un poco. x: de −izq a der */
  const arco = (izq, der) => { const y = (x) => -.020 * (x / (x < 0 ? izq : der)) ** 2, c = new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => { const x = -izq + (izq + der) * i / 12; return new THREE.Vector3(x, y(x), 0); })); return new THREE.TubeGeometry(c, 28, .0046, 8); };
  const D = [[24, 32], [15, 30], [20, 10]].map((x) => x.map((k) => k * U)), barras = D.map((x) => pon(arco(...x), oro)), nudos = D.map(() => { const o = pon(bola, oro); o.scale.setScalar(.0125); return o; });
  const varillas = Array.from({ length: 7 }, () => pon(palo, acero)), masas = {}, tapas = {}; for (const m of [6, 1.5, 1, 2]) { masas[m] = pon(bola, mat(M.colores[m], 1, 0, THREE.FrontSide, M.deDiseno[m])); masas[m].scale.setScalar(M.r * Math.cbrt(m)); masas[m].material.uniforms.uSuma.value = { 1.5: .038, 2: .030 }[m] ?? 0;      /* en la imagen de Diseño la roja y la verde traen un velo claro */ tapas[m] = pon(palo, oro); tapas[m].scale.set(.0085, .016, .0085); }
  const techo = v3([M.x, RIEL, M.z]), A = v3([M.x, M.y, M.z]), p = Array.from({ length: 8 }, () => new THREE.Vector3());
  const punta = (i, x, v) => v.set(x, -.020, 0).applyMatrix4(barras[i].matrixWorld), brazo = (i, c, a, b) => { const o = barras[i]; o.position.copy(c); o.rotation.set(0, giros[i], -brazos[i].a, "YXZ"); o.updateMatrixWorld(true); punta(i, -D[i][0], a); punta(i, D[i][1], b); nudos[i].position.copy(c); };
  const baja = (h, de, a, l) => { a.copy(de); a.y -= l; une(varillas[h], de, a, .0034); }, cuelga = (h, de, m) => { const r = M.r * Math.cbrt(m); baja(h, de, p[7], M[m] - r); tapas[m].position.copy(p[7]); masas[m].position.copy(de); masas[m].position.y -= M[m]; };
  function acomoda() { une(varillas[0], techo, A, .0040); brazo(0, A, p[0], p[1]); cuelga(1, p[0], 6); baja(2, p[1], p[2], M.B); brazo(1, p[2], p[3], p[4]); cuelga(3, p[4], 1.5); baja(4, p[3], p[5], M.C); brazo(2, p[5], p[0], p[6]); cuelga(5, p[0], 1); cuelga(6, p[6], 2); }
  const cam = new THREE.PerspectiveCamera(), PV = new THREE.Matrix4(), antes = new THREE.Matrix4(), e = new THREE.Vector3(); let rt = null, suave = false, uCalma = -1, deN = "", seVe = null;
  /** en qué pedazo de la pantalla cae lo que cuelga. null: no se ve, y entonces no se dibuja */
  function donde(camara, W, H, dpr) {
    if (globalThis.__cara?.fuera) return null;      // con la interfaz de hoy se mira desde más lejos: sus esferas pasaban por detrás del título
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = 0; i < 8; i++) { e.set(CAJON[i & 1][0], CAJON[i >> 1 & 1][1], CAJON[i >> 2][2]); e.project(camara); if (Math.abs(e.z) > 1) continue; const x = (e.x * .5 + .5) * W, y = (e.y * .5 + .5) * H; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const m = 3 * dpr; x0 = Math.floor(Math.max(0, x0 - m)); y0 = Math.floor(Math.max(0, y0 - m)); x1 = Math.ceil(Math.min(W, x1 + m)); y1 = Math.ceil(Math.min(H, y1 + m)); return x1 - x0 < 8 || y1 - y0 < 8 ? null : { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  function dibuja(camara, W, H, dpr, uE) {
    const z = donde(camara, W, H, dpr); if (!z) { uE.uArrR.value.set(9, 9, 1, 1); return; } const r = { ...z, h: H - z.y };      // hasta arriba: su varilla sale del riel
    const w = Math.max(8, Math.ceil(r.w / 16) * 16), h = Math.max(8, Math.ceil(r.h / 16) * 16); uE.uArrR.value.set(r.x / W, r.y / H, W / r.w, H / r.h);
    if (rt?.width !== w || rt?.height !== h) { rt?.dispose(); rt = new THREE.WebGLRenderTarget(w, h, { samples: 4, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, type: THREE.HalfFloatType, depthBuffer: true }); }
    cam.copy(camara, false); cam.matrixAutoUpdate = true; { const q = cam.projectionMatrix.elements, hx = r.w / W, hy = r.h / H; q[0] /= hx; q[8] = (q[8] + (2 * r.x + r.w) / W - 1) / hx; q[5] /= hy; q[9] = (q[9] + (2 * r.y + r.h) / H - 1) / hy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); } comunes.uOjo.value.copy(cam.position);
    const auto = renderer.autoClear, cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha(); renderer.setClearColor(0, 0); renderer.autoClear = true; renderer.setRenderTarget(rt); renderer.render(escena, cam); renderer.setRenderTarget(null); renderer.setClearColor(cc, ca); renderer.autoClear = auto; uE.tArriba.value = rt.texture;
  }
  acomoda(); globalThis.__pesar.movil = () => ({ inclina: brazos.map((b) => +b.a.toFixed(4)), quieto, seVe: !!seVe });
  // ---- las seis caras de la llegada, en la tarjeta: las dos con cosas (fondo e izquierda) en una imagen de 4096×2048 y las cuatro lisas en otra de 1792×1792: 44 MB en vez de 101. En ligera, todo a la mitad.
  //      Entran por partes: con la de enfrente ya se abre la vista (uHayCaras 1), en PC con dos (2); las demás llegan después, para cuando gires a ver el cuarto (3). Mientras, por ahí se ve el borroso
  const gl = renderer.getContext(), GRANDE = lado("nz", nivel), LISA = lado("py", nivel), SITIO = { nx: [0, 0, 0], nz: [0, 1, 0], py: [1, 0, 0], px: [1, 1, 0], ny: [1, 0, 1], pz: [1, 1, 1] }; let caras = null, vez = 0, pidiendoCaras = null, uEs = null, cambio = false;
  const lienzo = (w, h) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); MB.llegada += w * h * 4 / 1048576; suma(); return { gl: t, t: new THREE.ExternalTexture(t) }; };
  async function mete(k, v) {
    const b = await abreCara(k, nivel); if (v !== vez) return false; const [t, i, j] = SITIO[k], l = t ? LISA : GRANDE; caras ??= { ya: {}, cuantas: 0 }; const L = t ? (caras.B ??= lienzo(LISA * 2, LISA * 2)) : (caras.A ??= lienzo(GRANDE * 2, GRANDE));
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.bindTexture(gl.TEXTURE_2D, L.gl); gl.texSubImage2D(gl.TEXTURE_2D, 0, i * l, j * l, gl.RGBA, gl.UNSIGNED_BYTE, b); renderer.resetState(); cierraCara(k, nivel); caras.ya[k] = true; return true;
  }
  const cuenta = () => { const y = caras.ya, n = ORDEN.every((k) => y[k]) ? 3 : y.nz && y.nx ? 2 : y.nz ? 1 : 0; if (n !== caras.cuantas) { caras.cuantas = n; cambio = true; globalThis.__pz?.cambio(); } };
  /** regresa en cuanto se puede ver la llegada. todas: espera las seis (para medir) */
  function traeCaras(todas = false) {
    const v = vez; pidiendoCaras ??= (() => { olvidaCaras(nivel); const frente = (async () => { for (const k of deFrente()) if (!caras?.ya[k] && !(await mete(k, v))) return false; if (v !== vez) return false; cuenta(); return true; })();
      const resto = frente.then(async (si) => { if (!si) return false; const duerme = (ms) => new Promise((ok) => setTimeout(ok, ms)); while (v === vez && (globalThis.__lab?.fase ?? "llegada") === "entra") await duerme(120); if (!todas) await duerme(700); for (const k of ORDEN) { if (v !== vez) return false; if (!caras.ya[k]) { if (!(await mete(k, v))) return false; await duerme(60); } } cuenta(); return true; }); void resto.catch(() => {}); return { frente, resto }; })();
    return pidiendoCaras[todas ? "resto" : "frente"].catch((e) => { globalThis.__pesar.falla = "no llegó el cuarto nítido: " + e.message; return false; });      // se queda el borroso: la práctica sigue
  }
  function sueltaCaras() { vez++; pidiendoCaras = null; olvidaCaras(); if (!caras) return; if (uEs) { uEs.uHayCaras.value = 0; uEs.tCaraA.value = uEs.tCaraB.value = null; } for (const x of [caras.A, caras.B]) if (x) { gl.deleteTexture(x.gl); x.t.dispose(); } caras = null; MB.llegada = 0; cambio = true; renderer.resetState(); }
  /** mientras se está llegando, las pide sola: también si se cambia la calidad ahí, o si alguien tocó la mesa antes de que la pieza estuviera lista */
  function fondo(uE) { uEs = uE; if (!pidiendoCaras && globalThis.__pesar.vista === "llegada" && !globalThis.__lab?.activo) void traeCaras().then(() => globalThis.__pz?.cambio()); if (!cambio) return false; cambio = false; uE.uHayCaras.value = caras?.cuantas ?? 0; uE.tCaraA.value = caras?.A?.t ?? null; uE.tCaraB.value = caras?.B?.t ?? null; return true; }
  globalThis.__pesar.traeCaras = traeCaras; globalThis.__pesar.sueltaCaras = sueltaCaras;
  MB.trabajo = foto.image.width * foto.image.height * 4 / 1048576; suma();
  return { foto, caja: CAJA, ojo: OJOS.trabajo, ojoLlegada: OJOS.llegada, lampara: LAMPARA, tapete: TAPETE,
    /** ya se sacó de ella lo que hacía falta */ sueltaFoto() { if (!foto) return; foto.dispose(); foto.image.close?.(); foto = null; MB.trabajo = 0; MB.borroso = MB_BORROSO(nivel); }, zona: (camara, W, H, dpr) => donde(camara, W, H, dpr),
    /** antes de cada cuadro. Regresa «todo» si cambió lo de atrás, true si solo se movió el móvil, false si nada */
    antes(camara, W, H, dpr, uE, mov) {
      uE.uSinFondo.value = globalThis.__pesar.sinFondo ? 1 : 0; const calma = globalThis.__pesar.calma ?? 0, seMovio = mece(performance.now()), cambioC = calma !== uCalma, otro = fondo(uE); PV.multiplyMatrices(camara.projectionMatrix, camara.matrixWorldInverse); const camino = !PV.equals(antes); antes.copy(PV);
      if (cambioC) { uCalma = calma; uE.uCalma.value = calma; uE.uLente.value = .010 + (suave ? .004 : .052) * calma; } if (camino || !rt) seVe = donde(camara, W, H, dpr);
      if (seMovio) acomoda(); if (camino || !rt || seMovio && seVe) dibuja(camara, W, H, dpr, uE);
      return cambioC || otro ? "todo" : seMovio && !!seVe && !mov;
    },
    /** el móvil: "antes"; "mezcla" y "fuerte", el de antes con colores más vivos; o "ahora", con la pintura de Diseño */ pintura(cual) { const si = cual === "ahora"; suave = si; uCalma = -1; for (const [m, antes, nuevo, o] of dobles) { m.fragmentShader = si ? FS_ARRIBA_S : FS_ARRIBA; m.uniforms.uColor.value.set(si ? nuevo : antes); if (cual === "mezcla" || cual === "fuerte") vivo(m.uniforms.uColor.value); m.uniforms.uOrilla.value = si ? Math.max(o, .8) : o; m.needsUpdate = true; } rt?.dispose(); rt = null; },
    get quieto() { return quieto; }, soltar() { rt?.dispose(); sueltaCaras(); escena.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); } };
}

/** el cuarto en vivo va en el mismo paquete que la estación */
export { crearEscena as laboratorio, bajar as bajarLaboratorio, PUNTOS as PUNTOS_LAB } from "../laboratorio/escena.js";
