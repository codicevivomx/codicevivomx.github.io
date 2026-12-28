// El motor mejorado, para CUALQUIER pieza: no conoce la balanza ni ninguna otra. Lee la escena de three que la pieza ya armó (la misma que dibuja el motor de hoy),
// y con eso decide solo:
//   · qué es cada cosa    por los datos que ya trae su material (userData.tipo y .hex, kit/npr.js). Metal, pintado, coral, grabado y vidrio los pinta él
//   · qué se mueve        compara dónde estaba cada cuerpo en el cuadro anterior. Lo que se mueve va en su propia capa; lo demás se queda guardado
//   · qué no es suyo      flama, líquidos, aire que tiembla, manos, realces, sal: cada quien trae su sombreador. Los dibuja encima con ESE sombreador, y respetando
//                         lo que está delante y lo que está detrás. Por eso una pieza no pierde nada al cambiar de motor
// Una forma hecha con detalle se entrega tal cual con malla.userData.parte = { geo, mat, tinta, id… } (formas/); lo demás se convierte del modelo que ya existe.
import * as THREE from "three";
import { MATS } from "../formas/materiales.js";
import { motorMejorado } from "./mejorado.js";
import { mueve } from "../formas/utiles.js";

/** el fondo y la mesa que pone la fábrica (kit/pieza/tlahcuilo.js): este motor trae los suyos */
const FONDOS = new Set(["cv_fondo", "cv_mesa"]);
const SUYOS = new Set(["toon", "metal", "coral", "plano", "vidrio"]), QUIETO_MS = 320, PAPEL = "C6D2E0";
/** de un material del kit a uno de los de aquí. Lo que no trae (qué tan pulido, qué tan pintado) se supone por su tipo y su color, igual para todas las piezas */
function material(m) {
  if (m.name?.startsWith("mb_")) return m.name.slice(3);
  if (m.isMeshStandardMaterial || m.isMeshLambertMaterial || m.isMeshPhongMaterial) {      // lo que sale directo de Blender: color, qué tan metal y qué tan áspero ya vienen dichos
    const hex = m.color.getHexString(), metal = m.metalness ?? 0, as = m.roughness ?? .5, k = `std_${hex}_${metal}_${as}_${m.opacity}`; if (MATS[k]) return k;
    MATS[k] = m.transparent && m.opacity < .75 ? { hex, clase: "vidrio", grueso: .3 + m.opacity, tinte: m.opacity > .4 ? m.opacity * .8 : 0, hoy: {} } : { hex, hoy: {}, metal: metal > .5 ? 1 : 0, aspero: Math.max(.08, as), barniz: (1 - as) * .9, pincel: .35, cepillo: .2, bandas: .6 }; return k;
  }
  const d = m.userData, op = d.tipo === "vidrio" ? m.uniforms?.uOpacidad?.value ?? .3 : 1, hex = (d.hex ?? "888888").replace("#", ""), k = `kit_${d.tipo}_${hex}_${op}`; if (MATS[k]) return k;
  const c = parseInt(hex, 16), l = (((c >> 16) & 255) * .3 + ((c >> 8) & 255) * .59 + (c & 255) * .11) / 255, sat = (Math.max((c >> 16) & 255, (c >> 8) & 255, c & 255) - Math.min((c >> 16) & 255, (c >> 8) & 255, c & 255)) / 255;
  MATS[k] = d.tipo === "vidrio" ? { hex, clase: "vidrio", grueso: .2 + op * .5, tinte: sat > .35 ? .85 : op > .4 ? op * .85 : 0, fuerte: sat > .35, hoy: {} }
    : d.tipo === "metal" ? { hex, hoy: {}, metal: 1, aspero: sat > .2 ? .2 : .26, barniz: 0, pincel: .3, cepillo: .3, bandas: .6 }
    : d.tipo === "plano" ? { hex, hoy: {}, metal: 0, aspero: .9, barniz: 0, pincel: 0, cepillo: 0, bandas: .5 }
    : { hex, hoy: {}, metal: 0, aspero: l < .25 ? .36 : .32, barniz: d.tipo === "coral" ? .7 : .45, pincel: l > .85 ? .22 : .4, cepillo: 0, bandas: .6 };
  /* coral es el color de lo que se lee (el disco, la marca de la pesa): sin tanto cielo encima, y más vivo para que la sombra no lo apague */
  if (d.tipo === "coral") { const v = new THREE.Color(`#${hex}`).offsetHSL(.005, .12, .08); Object.assign(MATS[k], { hex: v.getHexString(), aspero: .5, barniz: .3 }); }
  return k;
}
const nm = new THREE.Matrix3(), UNO = new THREE.Matrix4().elements, igual = (m) => m.elements.every((x, i) => Math.abs(x - UNO[i]) < 1e-5);
/** la malla de otra pieza, en el lugar de su cuerpo y con los arreglos que lee el motor (los .glb vienen comprimidos: aquí se abren) */
function forma(malla, dentro, liso) {
  const g = malla.geometry, P = g.attributes.position, Q = g.attributes.normal, n = P.count, p = new Float32Array(n * 3), q = new Float32Array(n * 3), v = new THREE.Vector3(), x = new THREE.BufferGeometry(); nm.getNormalMatrix(dentro);
  for (let i = 0; i < n; i++) { v.fromBufferAttribute(P, i).applyMatrix4(dentro).toArray(p, i * 3); if (Q) v.fromBufferAttribute(Q, i).applyMatrix3(nm).normalize().toArray(q, i * 3); }
  const I = g.index ? Uint32Array.from({ length: g.index.count }, (_, i) => g.index.getX(i)) : Uint32Array.from({ length: n }, (_, i) => i); if (dentro.determinant() < 0) for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; }
  x.setAttribute("position", new THREE.BufferAttribute(p, 3)); x.setIndex(new THREE.BufferAttribute(I, 1)); if (Q) x.setAttribute("normal", new THREE.BufferAttribute(q, 3)); else x.computeVertexNormals();
  if (!liso) x.setAttribute("aLiso", x.attributes.normal);
  else { const M = new Map(), k = (i) => `${Math.round(p[i * 3] * 2e4)},${Math.round(p[i * 3 + 1] * 2e4)},${Math.round(p[i * 3 + 2] * 2e4)}`, N = x.attributes.normal.array; for (let i = 0; i < n; i++) { const c = k(i), a = M.get(c) ?? M.set(c, [0, 0, 0]).get(c); a[0] += N[i * 3]; a[1] += N[i * 3 + 1]; a[2] += N[i * 3 + 2]; } const l = new Float32Array(n * 3); for (let i = 0; i < n; i++) v.fromArray(M.get(k(i))).normalize().toArray(l, i * 3); x.setAttribute("aLiso", new THREE.BufferAttribute(l, 3)); }      // ligera hace el contorno inflando la forma: sin esto se abre en las esquinas
  return x;
}

/** ajustes: { ocultar: Set de objetos que el motor de hoy pone y aquí sobran (su sombra, su fondo), nivel, mundo, firme (la mesa con su medida: { x, z, alto } en metros), cuerpoDe(malla) → el nodo que se mueve como una sola cosa (el mismo que la pieza le da a Tlahcuilo) } */
/** una pared sin grosor (un bote, una hoja) se ve también por dentro: el motor solo pinta la cara de enfrente, así que se le agrega la otra. Lo cerrado regresa null */
function reves(g) {
  const P = g.attributes.position.array, I = g.index.array, V = new Map(), n = P.length / 3, id = new Uint32Array(n), E = new Map(), en = (i) => `${Math.round(P[i * 3] * 2e4)},${Math.round(P[i * 3 + 1] * 2e4)},${Math.round(P[i * 3 + 2] * 2e4)}`;
  if (I.length > 24000) return null; for (let i = 0; i < n; i++) { const k = en(i); id[i] = V.get(k) ?? (V.set(k, i), i); }
  for (let t = 0; t < I.length; t += 3) for (let e = 0; e < 3; e++) { const a = id[I[t + e]], b = id[I[t + (e + 1) % 3]]; if (a === b) continue; const k = a < b ? a * n + b : b * n + a; E.set(k, (E.get(k) ?? 0) + 1); }
  let largo = 0; for (const [k, c] of E) if (c === 1) { const a = Math.floor(k / n) * 3, b = (k % n) * 3; largo += Math.hypot(P[a] - P[b], P[a + 1] - P[b + 1], P[a + 2] - P[b + 2]); }
  g.computeBoundingBox(); if (largo < g.boundingBox.min.distanceTo(g.boundingBox.max) * .8) return null;      // aberturas chicas (la orilla de un tornillo hundido): no se ven
  const x = new THREE.BufferGeometry(), J = I.slice(), N = g.attributes.normal.array.map((v) => -v); for (let t = 0; t < J.length; t += 3) { const q = J[t]; J[t] = J[t + 1]; J[t + 1] = q; }
  x.setAttribute("position", new THREE.BufferAttribute(P.slice(), 3)); x.setAttribute("normal", new THREE.BufferAttribute(N, 3)); x.setAttribute("aLiso", x.attributes.normal); x.setIndex(new THREE.BufferAttribute(J, 1)); return x;
}
export function motorUniversal({ renderer, nivel, mundo = "tierra", ocultar = new Set(), cuerpoDe = null, firme = null, estacion = null, suave = false }) {
  const vacio = () => ({ nodos: new Map(), laten: false, luces: [], vidrios: [], corte: { normal: [0, 0, 1], de: 9, a: 9 }, pie: [0, 0, .01, 1] });
  const E = motorMejorado({ renderer, hacer: vacio, nivel, mundo, vivos: { vivo: [] }, firme, estacion, suave }); E.apertura = 0;
  const VIVO = () => E.grupos.find((g) => g.id === "vivo"); const cuerpos = new Map(), inv = new THREE.Matrix4(), rel = new THREE.Matrix4(), VP = new THREE.Matrix4(), antesVP = new THREE.Matrix4().set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  const hondo = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide }), nada = new THREE.MeshBasicMaterial({ visible: false });      // para la pasada de encima: lo ya pintado solo deja su profundidad
  let vista = 0, flamas = [], firmaFuego = "", mios = [], tapan = [], ajenos = 0, tMov = -1e9, atenuado = 0, primera = true, hubo = false; const cuenta = { cuerpos: 0, partes: 0, ajenos: 0, armados: 0 };

  const tieneJunta = (o) => { for (const c of o.children) { if (c.userData.cvJunta) return true; if (c.userData.cvNivel && c.visible) for (const h of c.children) if (h.userData.cvJunta) return true; } return false; };
  /** recorre lo visible y reparte cada malla: suya, tapadera (solo profundidad), de más, o ajena */
  function recorre(o, cuerpo, enNivel = false) {
    if (!o.visible) return; if (ocultar.has(o) || o.userData.soloHoy || FONDOS.has(o.name)) { esconde(o); return; }
    if (o.userData.cvCuerpo || tieneJunta(o)) cuerpo = o;
    const d = o.userData, m = o.material; if (d.cvNivel) enNivel = true;
    if (m && !Array.isArray(m)) {
      const tipo = m.userData?.tipo;
      if (d.cvContorno || d.cvContornoJunto || d.cvVidrio || d.cvRayas) mios.push(o);      // los contornos y brillos de hoy: aquí los pone la tinta
      else if (d.cvJunta) { tapan.push(o); }
      else if (d.parte || d.partes || o.isMesh && m.isMeshStandardMaterial && !m.map && !o.isInstancedMesh && !o.isSkinnedMesh && !o.morphTargetInfluences?.length && (!m.transparent || m.opacity < .75) || (SUYOS.has(tipo) && o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !o.morphTargetInfluences?.length && !m.userData.velo && (tipo === "vidrio" || !m.transparent || d.cvCalca) && !m.map)) {
        const c = (enNivel && cuerpoDe?.(o)) || cuerpo || o; let C = cuerpos.get(c); if (!C) cuerpos.set(c, C = { de: c, g: null, m: new THREE.Matrix4(), firma: 0, vista: 0, mallas: [], sera: 0 });
        if (C.vista !== vista) { C.vista = vista; C.mallas.length = 0; C.sera = 0; } C.mallas.push(o); C.sera = (C.sera * 31 + o.id) | 0; if (m.visible !== false) { if (tipo === "vidrio" && MATS[material(d.materialOriginal ?? m)].fuerte) ajenos++; else (tipo === "vidrio" || !tipo && m.transparent || d.parte && MATS[d.parte.mat].clase ? mios : tapan).push(o); }      // un vidrio de color fuerte (el ámbar) además se pinta encima del líquido que guarda: si no, el líquido sale sin teñir
      } else if (m.visible !== false && (o.isMesh || o.isLine || o.isPoints || o.isSprite)) { ajenos++;
        if (tipo === "flama" && m.uniforms?.uMezcla) { const u = m.uniforms, k = Math.round(u.uMezcla.value * 6) / 6, v = Math.round((u.uVida?.value ?? 1) * 3) / 3; if (v > 0) flamas.push({ o, k, v, alto: u.uAlto.value }); } }      // la flama se dibuja con lo suyo, pero aquí además alumbra
    }
    for (const h of o.children) recorre(h, cuerpo, enNivel);
  }
  function esconde(o) { if (o.material) mios.push(o); for (const h of o.children) esconde(h); }
  const vivoHex = (o) => { const m = o.userData.materialOriginal ?? o.material, c = m.uniforms?.uColor?.value ?? (m.visible === false ? null : m.color); return c?.isColor ? c.getHex() : null; };
  function arma(C) {
    if (C.g) E.quita(C.nombre); C.nombre = `c${C.de.id}`; inv.copy(C.de.matrixWorld).invert(); const partes = [], convertidas = [], solo = []; let bajas = null; C.partes = [];
    for (const o of C.mallas) {
      const dadas = o.userData.partes ?? (o.userData.parte ? [o.userData.parte] : null);
      if (dadas) { rel.multiplyMatrices(inv, o.matrixWorld); const uno = igual(rel); for (const q of dadas) { const p = { ...q, ren: null, geo: uno ? q.geo : mueve(q.geo, rel) }; partes.push(p); C.partes.push([o, p, vivoHex(o)]); if (q.bajas) (bajas ??= []).push(...q.bajas.map((x) => ({ ...x, ren: null }))); } continue; }      // cada cuerpo con su propio renglón: una malla puede cambiar de cuerpo
      const mat = material(o.userData.materialOriginal ?? o.material), t = o.material.userData.tipo ?? (o.material.transparent ? "vidrio" : "toon"); if (!o.geometry.attributes.position?.count) continue;
      const p = { geo: forma(o, rel.multiplyMatrices(inv, o.matrixWorld), nivel === "ligera"), mat, corta: false, capa: 2, tinta: t === "plano" || o.userData.cvCalca ? 0 : t === "vidrio" ? .8 : /* las reglas de la balanza, en la pintura de Diseño, no llevan contorno */ E.suave && /aluminio_mate/.test((o.userData.materialOriginal ?? o.material).name) ? .012 : 1, id: o.id % 997 + 1, /* la pesa que se arrastra es la roja: en el modelo, su placa es la única «blanca» de ese cuerpo */ rojo: C.de.name === "balanza_jinete_10g" && /blanco/.test((o.userData.materialOriginal ?? o.material).name) }; partes.push(p); convertidas.push(p); C.partes.push([o, p, vivoHex(o)]);
      const otra = t === "vidrio" || MATS[mat].clase || o.userData.cvCalca ? null : reves(p.geo); if (otra) { const q = { ...p, ren: null, geo: otra, tinta: nivel === "ligera" ? 0 : p.tinta }; partes.push(q); solo.push(q); C.partes.push([o, q, vivoHex(o)]); cuenta.reves = (cuenta.reves ?? 0) + otra.index.count / 3; }
    }
    if (bajas) bajas.push(...convertidas);
    C.g = E.agrega(C.nombre, partes, bajas ?? (solo.length ? partes.filter((p) => !solo.includes(p)) : partes)); C.g.matrix.copy(C.de.matrixWorld); C.g.matrixWorldNeedsUpdate = true; C.firma = C.sera; C.m.copy(C.de.matrixWorld); cuenta.armados++;
  }
  /** pone el espejo al día. Regresa los cuerpos que se movieron y si cambió algo más (color, qué se ve) */
  function sincroniza(escena, t) {
    vista++; flamas = []; mios = []; tapan = []; ajenos = 0; escena.updateMatrixWorld(); for (const h of escena.children) recorre(h, null);
    const movidos = []; let otra = false, partes = 0;
    for (const [k, C] of cuerpos) {
      const ve = C.vista === vista; if (!ve) { if (C.g?.visible) { C.g.visible = false; otra = true; } if (!enEscena(k, escena)) { if (C.g) E.quita(C.nombre); cuerpos.delete(k); otra = true; } continue; }
      if (C.firma !== C.sera) { arma(C); otra = true; continue; }
      if (!C.g.visible) { C.g.visible = true; movidos.push(C); }
      const a = C.m.elements, b = C.de.matrixWorld.elements; let d = 0; for (let i = 0; i < 16; i++) d = Math.max(d, Math.abs(a[i] - b[i])); if (d > 2e-6) { C.m.copy(C.de.matrixWorld); C.g.matrix.copy(C.m); C.g.matrixWorldNeedsUpdate = true; movidos.push(C); }
      for (const q of C.partes) { const h = vivoHex(q[0]); if (h !== null && h !== q[2]) { q[2] = h; q[3] = h; /* cambió en vivo: ese es el color que manda; si no, el de su material */ otra = true; if (q[1].ren != null) E.renglon(q[1], new THREE.Color(h).getHexString()); } } partes += C.partes.length;
    }
    const ff = flamas.map((f) => `${f.k},${f.v},${Math.round(f.alto * 60)},${f.o.matrixWorld.elements.slice(12, 15).map((x) => Math.round(x * 200))}`).join("|"); if (ff !== firmaFuego) { firmaFuego = ff; otra = true; } cuenta.cuerpos = cuerpos.size; cuenta.partes = partes; cuenta.ajenos = ajenos; return { movidos, otra, t };
  }
  /** qué vidrios guardan algo adentro: el tubo con su resorte y su disco, sí; un vidrio de reloj en la mesa, no. Se revisa solo cuando se arma algo */
  let armadosAntes = -1; const cajaV = new THREE.Box3(), cajaO = new THREE.Box3(), tamV = new THREE.Vector3(), tamO = new THREE.Vector3();
  const deMundo = (o, b) => { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); return b.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); };
  function revisaVidrios() {
    if (armadosAntes === cuenta.armados) return; armadosAntes = cuenta.armados; E.escena.updateMatrixWorld(); const llenos = []; for (const C of cuerpos.values()) if (C.g?.visible) for (const [o, p] of C.partes) if (!MATS[p.mat].clase && o.isMesh) llenos.push(o);
    for (const C of cuerpos.values()) C.g?.traverse((v) => { if (!v.userData.claro) return; deMundo(v, cajaV).getSize(tamV); E.guarda(v, llenos.some((o) => { deMundo(o, cajaO).getSize(tamO); return cajaV.containsBox(cajaO) && tamO.x < tamV.x * .92 && tamO.z < tamV.z * .92 && tamO.x > tamV.x * .4; })); });      /* cabe entero y con holgura: la etiqueta de una botella la rodea, no va dentro, y el aro de su tapa es muy chico */
  }
  const enEscena = (o, e) => { for (; o; o = o.parent) if (o === e) return true; return false; };
  /** «Conocer»: lo que no se eligió se va hacia el color del papel. elegida(malla) dice cuáles son */
  function atenua(v, elegida) {
    const k = v > 0 ? .62 : 0; if (k === atenuado && !(v > 0 && elegida.cambio)) return false; atenuado = k;
    for (const C of cuerpos.values()) for (const [o, p, , h] of C.partes ?? []) if (p.ren != null) E.renglon(p, h == null ? null : new THREE.Color(h).getHexString(), k && !elegida(o) ? [PAPEL, k] : null);
    return true;
  }
  /** la sombra de un vidrio y la luz de algo encendido no salen del mapa de sombra: se le dicen al motor con su lugar de ahora */
  function vidriosYLuces() {
    const V = [], L = []; for (const C of cuerpos.values()) if (C.g?.visible) for (const [, p] of C.partes) { const m = C.m.elements; if (p.vid && m[13] < .006) V.push([m[12], m[14], ...p.vid]); if (p.foco) L.push({ pos: [m[12], m[13] + p.foco.y, m[14]], color: p.foco.color, radio: p.foco.radio, fuerza: p.foco.fuerza }); }
    for (const f of flamas) { const m = f.o.matrixWorld.elements, c = new THREE.Color("#ffa23c").lerp(new THREE.Color("#4f86ff"), f.k); L.push({ pos: [m[12], m[13] + f.alto * .55, m[14]], color: c.getHexString(), radio: .075, fuerza: (7 - 4.6 * f.k) * f.v }); }
    E.vidrios(V); E.luces(L);
  }
  const grandes = (L) => { let a = 0, b = 0; for (const C of cuerpos.values()) if (C.g?.visible) b += C.partes.length; for (const C of L) a += C.partes.length; return a > b * .6; };
  let enVivo = new Set();
  return {
    E, cuerpos, cuenta, get ajenos() { return ajenos; }, set apertura(v) { E.apertura = v; },
    ponMundo(id, ms = 400) { E.ponMundo(id, ms); }, atenua,
    /** "antes", "mezcla" o "ahora", en vivo y con difuminado */
    pintura(cual) { E.congela(260); if (!E.pintura(cual)) return; for (const C of cuerpos.values()) for (const [, p, , h] of C.partes ?? []) if (p.ren != null) E.renglon(p, h == null ? null : new THREE.Color(h).getHexString()); primera = true; }, /** solo para medir */ sinEncima: false,
    /** un cuadro de la pieza. Regresa true si falta afinar: hay que volver a llamarlo */
    dibuja(escena, camara, { foco = null, elegida = null, atenuar = 0 } = {}) {
      const t = performance.now(), destino = renderer.getRenderTarget(), S = sincroniza(escena, t); E.destino = destino; if (foco) E.foco = foco;
      if (S.otra || S.movidos.length || primera) { vidriosYLuces(); revisaVidrios(); }
      const cambioTono = atenua(atenuar, elegida ?? (() => true));
      VP.multiplyMatrices(camara.projectionMatrix, camara.matrixWorldInverse); let camino = false; for (let i = 0; i < 16; i++) if (Math.abs(VP.elements[i] - antesVP.elements[i]) > 1e-6) camino = true; antesVP.copy(VP); E.camara(camara);
      if (S.otra || cambioTono || primera) { if (!primera) E.congela(160); E.cambio(); primera = false; }
      if (S.movidos.length) {
        tMov = t; const nuevos = S.movidos.some((C) => !enVivo.has(C)); for (const C of S.movidos) enVivo.add(C); for (const C of enVivo) if (!cuerpos.has(C.de)) enVivo.delete(C);
        if (grandes([...enVivo])) { if (VIVO().nodos.length) E.grupo("vivo", []); E.cambio(); E.mueveTodo(); }
        else if (nuevos || !VIVO().nodos.length) E.grupo("vivo", [...enVivo].map((C) => C.nombre)); else E.toca("vivo");
      } else if (enVivo.size && t - tMov > QUIETO_MS) { enVivo.clear(); if (VIVO().nodos.length) { E.congela(200, false); E.grupo("vivo", []); } E.cambio(); }      // ya nada se mueve: todo regresa a una sola imagen, la mejor
      if (camino) E.mueveCamara();
      const sigue = E.cuadro(t); if (ajenos && !this.sinEncima) encima(escena, camara, destino); hubo = ajenos > 0;
      renderer.setRenderTarget(destino); return sigue || enVivo.size > 0;
    },
    get hubo() { return hubo; },
    soltar() { E.soltar(); hondo.dispose(); nada.dispose(); cuerpos.clear(); },
  };
  /** lo que trae su propio sombreador, con la profundidad de lo demás */
  function encima(escena, camara, destino) {
    const antes = []; for (const o of tapan) { antes.push(o, o.material); o.material = hondo; } for (const o of mios) { antes.push(o, o.material); o.material = nada; }
    const auto = renderer.autoClear; renderer.autoClear = false; renderer.setRenderTarget(destino); renderer.clearDepth(); renderer.render(escena, camara); renderer.autoClear = auto;
    for (let i = 0; i < antes.length; i += 2) antes[i].material = antes[i + 1];
  }
}
