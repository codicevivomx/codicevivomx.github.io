// El motor de HOY, sin cambiarle nada: kit/npr.js (materiales y contorno), kit/tinta.js (tinta de deluxe) y kit/sombra.js (mesa). Aquí solo se le
// entregan las formas, con todos los extras que sabe leer, y el fondo del molde (kit/pieza/tlahcuilo.js: luz al centro y mesa redonda).
import * as THREE from "three";
import { materialNPR, contornoTinta, juntar, rayasFinas, uSolVista, uTiempo, vidrioSobreVacio } from "../../../interactivos/kit/npr.js";
import { PINTURAS } from "../../../interactivos/kit/tlahcuilo.js";
import { crearTinta, TINTAS, TINTA_DELUXE } from "../../../interactivos/kit/tinta.js";
import { crearSombra, CAPA_SOMBRA } from "../../../interactivos/kit/sombra.js";
import { TINTA_FRIA, marcarContorno } from "../../../interactivos/kit/pintura.js";
import { crearLiquido } from "../../../interactivos/kit/liquido.js";
import { crearDetalle } from "../../../interactivos/kit/pieza/detalle.js";
import { MATS } from "../formas/materiales.js";
import { MUNDOS } from "./mundos.js";
import { pintarCuarto } from "./cuarto.js";
import { cortar } from "../formas/cortar.js";

export const DETALLE = { ligera: 0.12, alta: 0.55, deluxe: 1 }, DPR = { ligera: 1.5, alta: 2, deluxe: 3 };
const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();

/** La mesa y la pared de cada mundo, como dos imágenes quietas: es lo más que puede poner el motor de hoy detrás de una pieza. No reaccionan a ella */
export function lugar(renderer, firme = null) {
  const W = 512, H = 256, X = firme?.x ?? [-1, 1], Z = firme?.z ?? [-.43, .85], d = new Uint8Array(W * H * 4), t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = t.magFilter = THREE.LinearFilter;
  const mesa = new THREE.Mesh(new THREE.PlaneGeometry(X[1] - X[0], Z[1] - Z[0]).rotateX(-Math.PI / 2).translate((X[0] + X[1]) / 2, -.0006, (Z[0] + Z[1]) / 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); mesa.renderOrder = -30;      // a lo lejos se funde con la pared: su orilla no se corta con regla
  /* la mesa con su medida real lleva canto. No se toca ni hace sombra */
  const canto = firme ? new THREE.Mesh(new THREE.BoxGeometry(X[1] - X[0], firme.alto, Z[1] - Z[0]).translate((X[0] + X[1]) / 2, -.0007 - firme.alto / 2, (Z[0] + Z[1]) / 2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false })) : null; if (canto) { canto.renderOrder = -31; canto.raycast = () => {}; canto.userData.soloHoy = true; canto.geometry.boundingBox = new THREE.Box3(); mesa.add(canto); }
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { t: { value: null }, uInvP: { value: new THREE.Matrix4() }, uB: { value: 2.6 } }, vertexShader: "out vec3 vD; uniform mat4 uInvP; void main() { vec4 p = uInvP * vec4(position.xy, 1.0, 1.0); vec3 d = p.xyz / p.w; d /= -d.z; d.xy *= 2.7; vD = transpose(mat3(viewMatrix)) * d; gl_Position = vec4(position.xy, 1.0, 1.0); }", fragmentShader: "in vec3 vD; uniform samplerCube t; uniform float uB; layout(location = 0) out vec4 o; void main() { vec3 c = min(textureLod(t, normalize(normalize(vD) + vec3(0.0, .43, 0.0)), uB).rgb, vec3(1.5)); c = mix(c, .70 + .30 * (1.0 - exp(-(c - .70) / .30)), step(vec3(.70), c)); o = linearToOutputTexel(vec4(c, 1.0)); }" }));
  pared.frustumCulled = false; pared.renderOrder = -40; pared.onBeforeRender = (_r, _e, cam) => { pared.material.uniforms.uInvP.value.copy(cam.projectionMatrixInverse); pared.material.uniformsNeedUpdate = true; }; let cubo = null;
  const sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, srgb = (v) => 255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055);
  mesa.geometry.boundingBox = new THREE.Box3(); pared.geometry.boundingBox = new THREE.Box3();      // no cuentan para «Ver todo»: si no, la cámara se aleja para que quepa el fondo
  return { mesa, pared, pon(M) {
    cubo?.soltar(); cubo = pintarCuarto(renderer, 512, M.cuarto); pared.material.uniforms.t.value = cubo.textura; pared.material.uniforms.uB.value = Math.max(.8, 3.3 + M.borroso);
    const c = new THREE.Color(M.mesa), k = [c.r, c.g, c.b], s = M.suave; canto?.material.color.setRGB(...k.map((v, a) => v * (M.cielo[a] * .70 + M.solC[a] * .22)));
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const x = X[0] + (X[1] - X[0]) * (i + .5) / W, z = Z[1] - (Z[1] - Z[0]) * (j + .5) / H, u = x * .86 + z * .5, w = z * .92 - x * .34; let v = M.hojas ? 0 : 1; for (const h of M.hojas ?? []) if (h[0] < 5) v += sm(h[0] - s, h[0] + s, u) * (1 - sm(h[1] - s, h[1] + s, u)) * sm(h[2] - s, h[2] + s, w) * (1 - sm(h[3] - s, h[3] + s, w)); v = M.hojas ? M.fuera + (1 - M.fuera) * Math.min(1, v) : 1; const q = (j * W + i) * 4; for (let a = 0; a < 3; a++) d[q + a] = Math.min(255, srgb(Math.min(1, k[a] * (M.cielo[a] * 1.02 + M.solC[a] * .86 * v)))); d[q + 3] = firme ? 255 : 255 * (1 - Math.max(sm(.68, .99, Math.abs(x)), sm(.50, .84, z), 1 - sm(-.425, -.30, z))); } t.needsUpdate = true;
  }, soltar() { cubo?.soltar(); t.dispose(); canto?.geometry.dispose(); } };
}

export function motorHoy({ renderer, hacer, nivel, noche = false, mundo = null }) {
  const escena = new THREE.Scene(), raiz = new THREE.Group(), M = hacer(DETALLE[nivel]), nodos = {}, sol = SOL.clone(), L = mundo ? lugar(renderer) : null; escena.add(raiz); raiz.name = "pieza";
  const perfil = { id: `hoy-${nivel}`, instrumento: true, ...PINTURAS[nivel], tinta: { value: new THREE.Color(TINTA_FRIA) }, vela: { value: new THREE.Vector2(1, 1) } };
  for (const n of M.nodos.values()) { const g = new THREE.Group(); g.name = n.nombre; g.position.set(...n.pos); g.rotation.set(...n.giro.map((x) => x * Math.PI / 180), "YXZ"); nodos[n.nombre] = g; }
  for (const n of M.nodos.values()) (n.padre ? nodos[n.padre] : raiz).add(nodos[n.nombre]);
  raiz.updateMatrixWorld(true);
  let abierto = false; const grueso = (t) => (L ? marcarContorno("balanza_", 0.0005 * t, nivel) : 0.0005 * t);      // la balanza va más marcada, como en la real
  const fondo = noche ? { orilla: "#060c18", centro: "#2b4266", mesa: "#22324c" } : { orilla: "#b9c9dc", centro: "#f2f6fb", mesa: "#c9d6e4" };
  const luz = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { uO: { value: new THREE.Color(fondo.orilla) }, uC: { value: new THREE.Color(fondo.centro) } },
    vertexShader: "varying vec2 v; void main() { v = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }", fragmentShader: "varying vec2 v; uniform vec3 uO, uC; void main() { gl_FragColor = vec4(mix(uC, uO, smoothstep(0.0, 1.0, length((v - vec2(0.0, 0.1)) / vec2(1.15, 0.95)))), 1.0);\n#include <colorspace_fragment>\n }" }));
  luz.frustumCulled = false; luz.renderOrder = -40; if (L) escena.add(L.pared, L.mesa); else escena.add(luz);
  { const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"), G = g.createRadialGradient(128, 128, 0, 128, 128, 128); G.addColorStop(0, "#fff"); G.addColorStop(0.55, "#fffc"); G.addColorStop(1, "#fff0"); g.fillStyle = G; g.fillRect(0, 0, 256, 256);
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.34, 64), new THREE.MeshBasicMaterial({ color: fondo.mesa, map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = -0.0012; m.renderOrder = -30; if (!L) escena.add(m); }
  const mat = (nombre) => { const x = MATS[nombre]; return materialNPR({ name: `prueba_${nombre}`, userData: { cv_hex: x.hex, ...x.hoy } }, perfil); };
  const hijas = [], liquidos = [];
  function vestir() {
    for (const o of hijas.splice(0)) o.removeFromParent();
    for (const n of M.nodos.values()) {
      const g = nodos[n.nombre], inv = new THREE.Matrix4().copy(g.matrixWorld).invert(), C = M.corte, nl = new THREE.Vector3(...C.normal).transformDirection(inv), p0 = new THREE.Vector3(...C.normal).multiplyScalar(C.a).applyMatrix4(inv), c = p0.dot(nl);
      for (const p of n.partes) {
        const x = MATS[p.mat]; let geo = p.geo, tapa = null, rayas = null;
        if (abierto && p.corta) { const r = cortar(geo, nl, c); geo = r.geo; tapa = r.tapa; rayas = r.rayas; if (!geo.attributes.position.count) continue; }
        if (p.mat === "agua") {      // el agua de verdad del motor de hoy (kit/liquido.js): se recorta al nivel y enseña su superficie y su menisco
          const o = new THREE.Mesh(geo); g.add(o); o.updateWorldMatrix(true, false); const l = crearLiquido(o, {}); l.volumen = l.total * .985; l.pintar({ color: "B4DCF2", opacidad: .26 }); l.actualizar(true); hijas.push(o); liquidos.push(l); continue;
        }
        const o = new THREE.Mesh(geo, mat(p.mat)), tipo = o.material.userData.tipo; o.userData.parte = p.mat;
        if (tipo === "vidrio") {
          const lugar = (_r, _e, _c, _g, m2) => { vidrioSobreVacio(m2, _r); m2.uniforms.uCentro.value.setFromMatrixPosition(g.matrixWorld); m2.uniformsNeedUpdate = true; };
          o.renderOrder = p.capa; o.onBeforeRender = lugar; const b = new THREE.Mesh(geo, o.material.userData.brillo); b.renderOrder = p.capa; b.onBeforeRender = lugar; o.add(b);
          if (p.tinta) { const f = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true, side: THREE.DoubleSide })); f.material.userData.tipo = "vidrio"; f.renderOrder = 10; f.userData.cvVidrio = true; o.add(f); if (!perfil.tintaPantalla) { const h = contornoTinta(o, grueso(p.tinta), perfil); h.material.transparent = true; h.renderOrder = 11; } }
        } else { if (p.tinta && tipo !== "plano" && !perfil.tintaPantalla) contornoTinta(o, grueso(p.tinta), perfil); if (tipo !== "plano") o.layers.enable(CAPA_SOMBRA); }
        g.add(o); hijas.push(o);
        if (tapa) { const t = new THREE.Mesh(tapa, tipo === "vidrio" ? mat("marfil") : mat("cuerpo_gris")); g.add(t); hijas.push(t); if (rayas) { const r = new THREE.Mesh(rayas, mat("bastidor")); g.add(r); hijas.push(r); } }
      }
    }
    // la luz del centro: lo más que da el motor de hoy es un halo aditivo (cv_tipo «luz»)
    if (noche) for (const L of M.luces) for (const [r, a] of [[0.55, 0.5], [1, 0.28], [1.7, 0.13]]) { const h = new THREE.Mesh(new THREE.SphereGeometry(L.radio * r, 32, 20), materialNPR({ name: `halo_${L.color}_${a}`, userData: { cv_tipo: "luz", cv_hex: L.color, cv_opacidad: a * L.fuerza } }, perfil)); h.position.set(...L.pos); h.renderOrder = 5; raiz.add(h); hijas.push(h); }
    const antes = new Set(); raiz.traverse((o) => antes.add(o));
    juntar(raiz, { cuerpoDe: (o) => { for (; o; o = o.parent) if (nodos[o.name] === o) return o; return null; }, sinJuntar: () => false });
    if (nivel === "ligera") { const J = []; raiz.traverse((o) => { if (o.isMesh && (o.userData.cvJunta || o.material.userData?.tipo === "plano") && o.material.isMeshBasicMaterial) J.push(o); }); for (const o of J) rayasFinas(o); }      // las rayas de las escalas no se pierden entre puntos
    raiz.traverse((o) => { if (!antes.has(o)) hijas.push(o); if (o.userData.cvJunta && !o.userData.cvContornoJunto) o.layers.enable(CAPA_SOMBRA); });
  }
  vestir();
  const caja = new THREE.Box3().setFromObject(raiz), sombra = crearSombra({ sol, caja, piso: 0.0002, tam: nivel === "deluxe" ? 1024 : 512 }); escena.add(sombra.malla); sombra.material.uniforms.uFuerza.value = nivel === "deluxe" ? 0.17 : 0.085; sombra.actualizar(renderer, escena);
  const tinta = perfil.tintaPantalla ? crearTinta(renderer, { tinta: perfil.tinta, ...TINTAS[TINTA_DELUXE] }) : null, tintaZ = perfil.tintaPantalla ? crearTinta(renderer, { tinta: perfil.tinta, ...TINTAS[TINTA_DELUXE], pulso: false }) : null;
  let MU = mundo ? MUNDOS[mundo] : null, camara = null, sucio = true, sombraSucia = true; const copias = [], circulos = [], TLA = { nodos: { pieza: raiz }, nivel, pintarZona(cam, lado) { if (tintaZ) tintaZ.dibujar(escena, cam, lado); else renderer.render(escena, cam); } };
  function luzDe(cam) { uSolVista.value.copy(sol).transformDirection(cam.matrixWorldInverse); }
  const E = {
    nombre: "hoy", modelo: M, nodos, escena, luces: false, afina: false, circulos, apertura: 0, foco: null, get mundo() { return MU; }, escala: 1, bytes: 0, liquidos,
    corte(v) { const s = v > 0.5; if (s === abierto) return; abierto = s; vestir(); sombra.actualizar(renderer, escena); },
    movio() { sombra.actualizar(renderer, escena); },
    pinta(camara, t = 0) { uTiempo.value = t; luzDe(camara); if (tinta) tinta.dibujar(escena, camara); else renderer.render(escena, camara); return false; },
    // lo mismo que entiende el motor mejorado, para que la página no sepa con cuál juega. Aquí cada cambio repinta la pantalla entera
    grupo() { sucio = sombraSucia = true; }, toca() { sucio = sombraSucia = true; }, camara(c) { camara = c; }, mueveCamara() { sucio = true; }, congela() {}, async prepara() {}, luz() {},
    ponMundo(id) { MU = MUNDOS[id]; L.pon(MU); sol.set(...MU.sol).normalize(); perfil.tinta.value.set(MU.tinta); sombra.material.uniforms.uFuerza.value = (nivel === "deluxe" ? 0.17 : 0.085) * (MU.hipotetico ? 2.4 : 1.5); sucio = sombraSucia = true; },
    /** «de cerca» con kit/pieza/detalle.js: el modelo de verdad en un círculo, con su recorte */
    circulo(o) { const desde = o.camara.position.toArray(), mira = o.mira.toArray(), radio = Math.tan(o.camara.fov * Math.PI / 360) * o.camara.position.distanceTo(o.mira), D = crearDetalle({ id: o.id, d: { mira, desde, radio, solo: "pieza", fondo: "#a9bdd6" }, renderer, escena, TLA, sol }), C = Object.assign({ alfa: 1, D }, o); D.en(() => (C.alfa > 0 ? { x: C.x + C.lado / 2, y: renderer.domElement.clientHeight - C.y - C.lado / 2, r: C.lado / 2 } : null)); circulos.push(C); return C; },
    mueveCirculo(C) { const { D: _viejo, ...o } = C, n = this.circulo(o); void _viejo; circulos.splice(circulos.indexOf(C), 1, circulos.pop()); return n; }, sinCirculos() { circulos.length = 0; },
    multiplica(lugares) { for (const o of copias.splice(0)) o.removeFromParent(); raiz.updateMatrixWorld(true); const b = caja.clone(), p = new THREE.Vector3(); for (const [x, z] of lugares) { const c = raiz.clone(true); c.position.set(x, 0, z); escena.add(c); copias.push(c); b.expandByPoint(p.set(caja.min.x + x, 0, caja.min.z + z)); b.expandByPoint(p.set(caja.max.x + x, caja.max.y, caja.max.z + z)); } sucio = true; return b; },
    cuadro(ahora) { if (!sucio) return false; sucio = false; if (sombraSucia) { sombraSucia = false; sombra.actualizar(renderer, escena); } camara.updateMatrixWorld(); this.pinta(camara, ahora / 1000); for (const C of circulos) { C.D.cambio(); C.D.pinta(); } return true; },
    soltar() { sombra.soltar(); tinta?.soltar(); tintaZ?.soltar(); L?.soltar(); escena.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); },
  };
  if (L) E.ponMundo(mundo); return E;
}
