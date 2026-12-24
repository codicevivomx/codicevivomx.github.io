// Las escenas en miniatura de cada tema. Todas de formas sencillas (nada que bajar, salvo el templo) y todas responden al tocarlas.
// Caben en una caja de 1 × 1 (las anchas, 2 × 1), paradas en y = 0 y vistas desde +z. vive(t, s): t, segundos de vida · s, segundos desde que se tocó.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { uSolVista } from "../interactivos/kit/npr.js";
import { caja, palo, torno, bola, pinta, V, VS as VS_1, FS } from "../pagina/formas.js";
import { orilla } from "../pagina/cuarto.js";
import { suave, limitar, mezcla, ruido, azar, resorte } from "../pagina/ritmo.js";

const NEGRO = "#2f3947", METAL = "#b9c6d3", CLARO = "#e6eef6", TAU = Math.PI * 2;
// el mismo sombreador de la portada, y además sirve para muchas copias en una sola llamada
const COPIA = `
#ifdef USE_INSTANCING
  p = instanceMatrix * p;
#endif
`, VS = VS_1.replace("vec4 mv = modelViewMatrix * vec4(position, 1.0);", `vec4 p = vec4(position, 1.0);${COPIA} vec4 mv = modelViewMatrix * p;`).replace("vC = color;", `vC = color;
#ifdef USE_INSTANCING_COLOR
  vC *= instanceColor;
#endif
`);
const VS_LISO = /* glsl */ `varying vec3 vN, vV; void main() { vec4 p = vec4(position, 1.0);${COPIA} vec4 mv = modelViewMatrix * p; vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const FS_VIDRIO = /* glsl */ `varying vec3 vN, vV; uniform vec3 uColor, uLuz; uniform float uCuerpo; void main() { float r = 1.0 - abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(mix(uColor, vec3(1.0), 0.55 * smoothstep(0.55, 0.95, r)) * uLuz, uCuerpo + (0.75 - 0.5 * uCuerpo) * smoothstep(0.5, 1.0, r));
  #include <colorspace_fragment>
}`;
const FS_FLAMA = /* glsl */ `varying vec3 vN, vV; uniform vec3 uColor, uCentro; void main() { float r = abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(mix(uColor, uCentro, smoothstep(0.45, 0.95, r)), smoothstep(0.0, 0.4, r) * 0.95);
  #include <colorspace_fragment>
}`;

/** Un taller por luz: todo lo que arma toma esa luz (así se prende cada hueco por separado). grosor: el del contorno, en metros de la escena. */
export function crearTaller({ tinta, grosor = 0.0011 }) {
  const luz = { value: new THREE.Color(1, 1, 1) }, tono = (l) => ({ uSol: uSolVista, uLuz: l, uTinta: tinta });
  const mat = (g, l = luz) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, side: g ? THREE.BackSide : THREE.FrontSide, uniforms: { ...tono(l), uGrosor: { value: g } } }), cuerpo = mat(0), filo = mat(grosor);
  const limpia = (F) => mergeGeometries(F.map((g) => { const q = g.index ? g.toNonIndexed() : g.clone(); for (const n of Object.keys(q.attributes)) if (!["position", "normal", "color"].includes(n)) q.deleteAttribute(n); return q; }));
  const O = new THREE.Object3D(), copias = (padre, L, n) => { for (const m of L) { m.frustumCulled = false; padre.add(m); } return { poner(i, x, y, z, e = 1, giro = 0) { O.position.set(x, y, z); O.scale.setScalar(Math.max(e, 1e-4)); O.rotation.z = giro; O.updateMatrix(); for (const m of L) { m.setMatrixAt(i, O.matrix); m.instanceMatrix.needsUpdate = true; } }, tenir(i, c) { const m = L.at(-1); m.setColorAt(i, c); m.instanceColor.needsUpdate = true; }, n }; };
  return {
    luz, mat,
    /** n copias de una pieza, cada una en su lugar: poner(i, x, y, z, tamaño, giro) y tenir(i, color). */
    varias(padre, F, n) { const g = limpia(F); return copias(padre, [new THREE.InstancedMesh(orilla(g), filo, n), new THREE.InstancedMesh(g, cuerpo, n)], n); },
    burbujas(padre, n, color, cuerpoV) { const g = new THREE.SphereGeometry(1, 9, 7), m = this.vidrio(new THREE.Group(), g, color, cuerpoV).material, o = new THREE.InstancedMesh(g, m, n); o.renderOrder = 5; return copias(padre, [o], n); },
    /** Formas pintadas → una malla con su contorno. suya: con una luz propia, para teñirla. */
    pieza(padre, F, { tintada = true, suya } = {}) { const g = limpia(F), o = new THREE.Group(); if (tintada) o.add(new THREE.Mesh(orilla(g), filo)); o.add(new THREE.Mesh(g, suya ? mat(0, suya) : cuerpo)); padre.add(o); return o; },
    vidrio(padre, g, color = "#bfe4f2", cuerpoV = 0.16) { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VS_LISO, fragmentShader: FS_VIDRIO, transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uColor: { value: new THREE.Color(color) }, uLuz: luz, uCuerpo: { value: cuerpoV } } })); m.renderOrder = 5; padre.add(m); return m; },
    flama(padre) { const g = new THREE.LatheGeometry([[0, 0], [0.5, 0.06], [0.72, 0.2], [0.66, 0.4], [0.4, 0.66], [0.16, 0.88], [0, 1]].map((p) => new THREE.Vector2(...p)), 14), hace = (k, c, d) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VS_LISO, fragmentShader: FS_FLAMA, transparent: true, depthWrite: false, uniforms: { uColor: { value: new THREE.Color(c) }, uCentro: { value: new THREE.Color(d) } } })); m.renderOrder = 6 + k; padre.add(m); return m; };
      const a = hace(0, "#ff7a1c", "#ffd23e"), b = hace(1, "#ffd23e", "#fffbe8"), colores = [["#ff7a1c", "#ffd23e", "#ffd23e", "#fffbe8"], ["#2a62ff", "#5aa0ff", "#59c4ff", "#dff6ff"]].map((L) => L.map((c) => new THREE.Color(c)));
      return { poner(x, y, z, alto, azul, t) { const k = 1 + 0.06 * ruido(t * 8, 3) + 0.05 * ruido(t * 15, 5); a.position.set(x, y, z); b.position.set(x, y, z + 0.004); a.scale.set(alto * mezcla(0.24, 0.17, azul) / k, alto * k * mezcla(1, 0.8, azul), alto * mezcla(0.24, 0.17, azul) / k); b.scale.copy(a.scale).multiplyScalar(0.55); a.rotation.z = b.rotation.z = 0.06 * ruido(t * 2.1, 8);
        [a.material.uniforms.uColor, a.material.uniforms.uCentro, b.material.uniforms.uColor, b.material.uniforms.uCentro].forEach((u, i) => u.value.lerpColors(colores[0][i], colores[1][i], azul)); a.visible = b.visible = alto > 0.01; } }; },
  };
}
const elipse = (x, y, z, a, b, c, col, g = 0, n = 10) => pinta(new THREE.SphereGeometry(1, n, Math.round(n * 0.7)).scale(a, b, c).rotateZ(g).translate(x, y, z), col);
const aro = (x, y, z, R, r, c, eje = "y", n = 28, k = 6) => { const g = new THREE.TorusGeometry(R, r, k, n); if (eje === "y") g.rotateX(Math.PI / 2); if (eje === "x") g.rotateY(Math.PI / 2); return pinta(g.translate(x, y, z), c); };
const disco = (x, y, z, r, h, c, n = 32) => pinta(new THREE.CylinderGeometry(r, r, h, n).translate(x, y, z), c);
const tubo = (P, r, c, n = 24, k = 7) => pinta(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map((p) => V(...p))), n, r, k), c);
const vaso = (r, h, n = 24) => new THREE.LatheGeometry([[0, 0.004], [r * 0.94, 0.004], [r, 0.03], [r, h * 0.94], [r * 1.07, h]].map((p) => new THREE.Vector2(...p)), n);
/** Una placa con orilla: el contorno cerrado de una célula. f(a) → radio en x y en y */
function celda(f, fondo, borde, alto, ancho, n = 44) {
  const s = new THREE.Shape(), h = new THREE.Path(), P = Array.from({ length: n }, (_, i) => f(i / n * TAU)); P.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath();
  P.forEach(([x, y], i) => { const l = Math.hypot(x, y), k = (l - ancho) / l; i ? h.lineTo(x * k, y * k) : h.moveTo(x * k, y * k); }); h.closePath(); const dentro = new THREE.Shape(h.getPoints()); s.holes.push(h);
  return [pinta(new THREE.ExtrudeGeometry(s, { depth: alto, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 1 }), borde), pinta(new THREE.ExtrudeGeometry(dentro, { depth: alto * 0.3, bevelEnabled: false }), fondo)];
}
const brinca = (s, k = 0.1) => (s >= 0 && s < 1.1 ? k * Math.sin(limitar(s / 0.42) * Math.PI) * (s < 0.42 ? 1 : 0) - 0.4 * k * Math.exp(-(s - 0.42) * 7) * Math.sin(limitar((s - 0.42) / 0.3) * Math.PI) * (s > 0.42 ? 1 : 0) : 0);

const ESCENAS = {
  // la de planta: pared gruesa y con esquinas, acomodada · la animal: orilla delgada y sin forma fija
  celulas(T, g) {
    const planta = new THREE.Group(), animal = new THREE.Group(); planta.position.set(-0.47, 0.47, 0); animal.position.set(0.49, 0.44, 0.04); planta.rotation.set(-0.3, 0.2, 0.03); animal.rotation.set(-0.3, -0.16, 0); g.add(planta, animal);
    const caj = (a) => { const c = Math.cos(a), s = Math.sin(a), k = 1 / (Math.abs(c) ** 5 + Math.abs(s) ** 5) ** 0.2; return [0.43 * c * k, 0.38 * s * k]; }, bulto = (a) => { const r = 0.37 + 0.03 * Math.sin(a * 3 + 0.6) + 0.022 * Math.sin(a * 5 + 2); return [r * 1.02 * Math.cos(a), r * Math.sin(a)]; };
    T.pieza(planta, celda(caj, "#a8e2a2", "#239a5c", 0.17, 0.052)); T.pieza(animal, celda(bulto, "#ffb7cd", "#ef5f8f", 0.12, 0.02));
    const vac = T.pieza(planta, [elipse(0.07, -0.03, 0.09, 0.2, 0.185, 0.075, "#62bdf5", 0.2, 18)]), nuP = T.pieza(planta, [elipse(-0.24, 0.17, 0.1, 0.095, 0.09, 0.075, "#8f63e6", 0, 14), elipse(-0.225, 0.185, 0.155, 0.036, 0.036, 0.03, "#5b2fc0")]), nuA = T.pieza(animal, [elipse(0.03, 0.03, 0.09, 0.13, 0.12, 0.085, "#8f63e6", 0, 16), elipse(0.055, 0.055, 0.155, 0.046, 0.046, 0.034, "#5b2fc0")]);
    const verdes = [[-0.26, -0.03, 0.5], [-0.24, -0.23, -0.5], [-0.03, -0.28, 0.1], [0.23, -0.27, 0.4], [0.33, -0.05, 1.4], [0.31, 0.19, -0.7], [0.08, 0.25, 0.2]], cloro = T.varias(planta, [elipse(0, 0, 0, 0.062, 0.038, 0.034, "#1f9d4d", 0, 8), elipse(0, 0, 0.022, 0.035, 0.013, 0.018, "#7fdc6a", 0, 7)], verdes.length);
    const mito = [[-0.2, 0.12, 0.6], [-0.18, -0.15, -0.4], [0.06, -0.23, 0.1], [0.23, -0.09, 1.1], [0.17, 0.21, -0.5]], mitos = T.varias(animal, [elipse(0, 0, 0, 0.052, 0.026, 0.026, "#ff8a3c", 0, 8), elipse(0, 0, 0.013, 0.034, 0.008, 0.016, "#ffd39a", 0, 7)], mito.length);
    return (t, s) => { const k = s < 6 ? suave(s / 0.5) * (1 - suave((s - 3.5) / 2.5)) : 0, giro = k * 1.2; verdes.forEach(([x, y, a], i) => cloro.poner(i, x + (i % 2 ? 1 : -1) * 0.012 * Math.sin(t * 0.8 + i), y + 0.01 * Math.sin(t * 0.6 + i * 2), 0.09 + 0.05 * k * Math.abs(Math.sin(s * 3 + i)), 1, a));
      mito.forEach(([x, y, g0], i) => { const a = giro * Math.sin(s * 0.9), c = Math.cos(a), n = Math.sin(a); mitos.poner(i, x * c - y * n + 0.008 * Math.sin(t + i), x * n + y * c, 0.075, 1, g0 + a); });
      const b = 1 + 0.02 * Math.sin(t * 1.3), e = brinca(s, 0.14); vac.scale.set(b, 2 - b, 1); nuP.position.z = 0.03 * k; nuA.position.z = 0.03 * k; animal.scale.set(1 + 0.02 * Math.sin(t * 1.1) + e * 0.7, 1 + 0.02 * Math.sin(t * 1.1 + 1.7) - e * 0.5, 1); planta.position.y = 0.47 + e * 0.5; };
  },
  parentesco(T, g) {
    const R = "#7fa8c9", nodo = V(0, 0.24, 0), n2 = V(-0.16, 0.36, 0), F = [[-0.34, 0.5], [-0.02, 0.54], [0.34, 0.47]];
    T.pieza(g, [disco(0, 0.02, 0, 0.17, 0.04, NEGRO), palo(V(0, 0, 0), nodo, 0.026, R, 8), palo(nodo, n2, 0.022, R, 8), palo(nodo, V(0.34, 0.46, 0), 0.02, R, 8), palo(n2, V(-0.34, 0.49, 0), 0.018, R, 8), palo(n2, V(-0.02, 0.53, 0), 0.018, R, 8), bola(0, 0.24, 0, 0.042, "#ffcf3f"), bola(-0.16, 0.36, 0, 0.036, "#ffcf3f"), ...F.map(([x, y]) => disco(x, y, 0, 0.15, 0.028, CLARO))]);
    const nopal = T.pieza(g, [elipse(0, 0.13, 0, 0.088, 0.13, 0.034, "#2f9e6f"), elipse(-0.075, 0.27, 0.004, 0.062, 0.085, 0.027, "#48b97f", 0.45), elipse(0.07, 0.29, 0, 0.066, 0.094, 0.028, "#3bab74", -0.35), bola(0.1, 0.385, 0, 0.026, "#ef3f7c"), bola(-0.115, 0.348, 0, 0.024, "#ef3f7c"), bola(0.045, 0.39, 0.004, 0.022, "#ef3f7c")]);
    const hongo = T.pieza(g, [torno([[0, 0], [0.05, 0], [0.036, 0.05], [0.034, 0.17], [0, 0.17]], "#f4f8fc", 0, 0, 0, 14), torno([[0, 0.15], [0.125, 0.15], [0.135, 0.17], [0.11, 0.235], [0.055, 0.275], [0, 0.285]], "#e4433f", 0, 0, 0, 20), ...[[0.05, 0.255, 0.05], [-0.06, 0.24, 0.06], [0.005, 0.215, 0.112], [0.1, 0.2, 0.045], [-0.105, 0.195, 0.045]].map(([x, y, z]) => bola(x, y, z, 0.018, "#fff", 7))]);
    const pata = (x, l) => [palo(V(x, 0.075, 0.018 * l), V(x * 1.35, 0.1, 0.075 * l), 0.007, "#7a2338", 5), palo(V(x * 1.35, 0.1, 0.075 * l), V(x * 1.7, 0, 0.1 * l), 0.006, "#7a2338", 5)];
    const hormiga = T.pieza(g, [elipse(0.095, 0.085, 0, 0.075, 0.056, 0.055, "#c23a55"), elipse(0, 0.078, 0, 0.04, 0.032, 0.032, "#a92c48"), elipse(-0.085, 0.1, 0, 0.05, 0.045, 0.047, "#c23a55"), ...[1, -1].flatMap((l) => [...pata(-0.045, l), ...pata(0.012, l), ...pata(0.05, l), palo(V(-0.11, 0.135, 0.02 * l), V(-0.155, 0.19, 0.045 * l), 0.005, "#7a2338", 5), bola(-0.115, 0.115, 0.036 * l, 0.012, "#fff", 6)])]);
    hormiga.scale.setScalar(1.12); const L = [nopal, hongo, hormiga]; L.forEach((o, i) => o.position.set(F[i][0], F[i][1] + 0.014, 0));
    return (t, s) => L.forEach((o, i) => { const b = brinca(s - i * 0.16, 0.13); o.position.y = F[i][1] + 0.014 + Math.max(0, b); o.scale.set(1 - b * 0.6, 1 + b, 1 - b * 0.6).multiplyScalar(i === 2 ? 1.12 : 1); o.rotation.y = 0.12 * Math.sin(t * 0.5 + i * 2) + (i === 2 ? -0.35 : 0); });
  },
  // un contagio en el centro; quienes tienen escudo no lo pasan
  brote(T, g) {
    T.pieza(g, [pinta(new THREE.CylinderGeometry(0.47, 0.47, 0.035, 40).scale(1, 1, 0.72).translate(0, 0.018, 0), "#d9e6f2")]); const sano = new THREE.Color("#f4f9ff"), malo = new THREE.Color("#ff5a4e"), firme = new THREE.Color("#35b7a4"), P = [];
    [[0, 0], [-0.17, 0.02], [0.17, -0.02], [-0.085, 0.14], [0.09, 0.14], [-0.09, -0.13], [0.09, -0.14], [-0.33, 0.03], [0.33, -0.03], [-0.25, 0.17], [0.26, 0.15], [-0.25, -0.13], [0.24, -0.16]].forEach(([x, z], i) => P.push({ x, z, d: Math.hypot(x, z), v: [1, 4, 6, 7, 10].includes(i) })); const gente = T.varias(g, [torno([[0, 0], [0.056, 0], [0.056, 0.012], [0.03, 0.06], [0.026, 0.115], [0, 0.115]], "#fff", 0, 0, 0, 12), bola(0, 0.15, 0, 0.05, "#fff", 10)], P.length), tono = new THREE.Color();
    const con = P.filter((p) => p.v), escudos = T.burbujas(g, con.length, "#4fd6c2", 0.14);
    const virus = T.pieza(g, [bola(0, 0, 0, 0.095, "#ff5a4e", 16), ...Array.from({ length: 16 }, (_, i) => { const y = 1 - 2 * (i + 0.5) / 16, a = i * 2.4, r = Math.sqrt(1 - y * y), d = V(r * Math.cos(a), y, r * Math.sin(a)); return [palo(d.clone().multiplyScalar(0.09), d.clone().multiplyScalar(0.135), 0.009, "#c92f3c", 5), bola(...d.multiplyScalar(0.142).toArray(), 0.02, "#ffb84a", 6)]; }).flat()]);
    return (t, s) => { const u = s < 8 ? s : t % 9 + 0.2; virus.position.set(0.05 * Math.sin(t * 0.6), 0.6 + 0.03 * Math.sin(t * 1.1) - 0.2 * Math.sin(limitar(u / 0.7) * Math.PI), 0); virus.rotation.set(t * 0.3, t * 0.5, 0); P.forEach((p, i) => { const k = p.v ? 0 : suave((u - 0.35 - p.d * 5) / 0.5) * (1 - suave((u - 6) / 1.2)); gente.tenir(i, tono.copy(p.v ? firme : sano).lerp(malo, k)); gente.poner(i, p.x, 0.036 + Math.max(0, brinca(u - 0.35 - p.d * 5, 0.09)), p.z); }); con.forEach((p, i) => escudos.poner(i, p.x, 0.13, p.z, 0.105 * (1 + 0.03 * Math.sin(t * 2 + i)))); };
  },
  // el agua hierve y el termómetro ya no sube
  hervir(T, g) {
    const r = 0.23, h = 0.42, y0 = 0.33; T.pieza(g, [aro(0, y0 - 0.012, 0, 0.21, 0.013, NEGRO), ...[0.5, 2.6, 4.7].map((a) => palo(V(0.2 * Math.cos(a), y0 - 0.012, 0.2 * Math.sin(a)), V(0.29 * Math.cos(a), 0, 0.29 * Math.sin(a)), 0.012, NEGRO, 6)), disco(0, 0.022, 0, 0.115, 0.044, METAL), palo(V(0, 0.03, 0), V(0, 0.13, 0), 0.03, CLARO, 12), palo(V(0.42, 0, -0.1), V(0.42, 1.0, -0.1), 0.012, METAL, 8), caja(0.4, 0.015, -0.1, 0.2, 0.03, 0.18, NEGRO), palo(V(0.42, 0.93, -0.1), V(0.06, 0.93, 0), 0.01, METAL, 6)]);
    const agua = T.vidrio(g, new THREE.CylinderGeometry(r * 0.95, r * 0.93, 0.27, 28).translate(0, y0 + 0.145, 0), "#39a9f0", 0.62); agua.renderOrder = 3; T.vidrio(g, vaso(r, h).translate(0, y0, 0), "#d6f0fa", 0.1);
    T.pieza(g, [palo(V(0.06, 0.46, 0.06), V(0.06, 0.97, 0.06), 0.02, "#f4f9ff", 10), bola(0.06, 0.45, 0.06, 0.032, "#e8323f", 10), palo(V(0.06, 0.46, 0.079), V(0.06, 0.86, 0.079), 0.0075, "#e8323f", 5), ...Array.from({ length: 9 }, (_, i) => caja(0.072, 0.56 + i * 0.042, 0.081, i % 4 ? 0.012 : 0.02, 0.004, 0.002, NEGRO))]);
    const F = T.flama(g), B = T.burbujas(g, 16, "#eaf8ff", 0.55), N = T.burbujas(g, 7, "#dcebf7", 0.2);
    return (t, s) => { const k = s < 4 ? 1 - suave((s - 2.6) / 1.4) : 0; F.poner(0, 0.13, 0, 0.19 + 0.05 * k, 0.85, t); for (let i = 0; i < 16; i++) { const u = (t * (0.55 + 0.35 * azar(i)) + azar(i + 9)) % 1, a = i * 2.4; B.poner(i, 0.17 * Math.cos(a) * (0.3 + 0.7 * azar(i + 3)), y0 + 0.03 + u * 0.25, 0.17 * Math.sin(a) * (0.3 + 0.7 * azar(i + 3)), (0.012 + 0.02 * u) * (0.8 + 0.7 * k)); }
      for (let i = 0; i < 7; i++) { const u = (t * 0.22 + i / 7) % 1; N.poner(i, -0.07 + 0.09 * Math.sin(i * 2.1 + t * 0.6) * (0.5 + u), y0 + h - 0.03 + u * (0.24 + 0.1 * k), -0.03, (0.03 + 0.06 * u) * Math.sin(u * Math.PI) * (0.8 + 0.6 * k)); } };
  },
  // la misma pesa colgada en la Tierra y en la Luna
  luna(T, g) {
    const cielo = (x, r, col, mas) => T.pieza(g, [pinta(new THREE.SphereGeometry(r, 26, 10, 0, TAU, 0, 1.2).scale(1, 0.62, 0.8).translate(x, -0.03, 0), col), ...mas]);
    const poste = (x) => [palo(V(x - 0.19, 0.1, -0.06), V(x - 0.19, 0.95, -0.06), 0.013, METAL, 8), palo(V(x - 0.2, 0.94, -0.06), V(x, 0.94, 0.02), 0.012, METAL, 8)];
    const enBola = (x, r, la, lo, a, b, c) => { const q = V(Math.sin(lo) * Math.cos(la), Math.sin(la), Math.cos(lo) * Math.cos(la)); return pinta(new THREE.SphereGeometry(1, 9, 6).scale(a, 0.016, b).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), q)).translate(x + q.x * r, -0.03 + q.y * r * 0.62, q.z * r * 0.8), c); };
    cielo(-0.24, 0.25, "#2f86e0", [enBola(-0.24, 0.25, 0.75, 0.3, 0.09, 0.065, "#43b877"), enBola(-0.24, 0.25, 0.5, -0.8, 0.07, 0.05, "#43b877"), enBola(-0.24, 0.25, 0.42, 1.1, 0.06, 0.05, "#43b877"), enBola(-0.24, 0.25, 1.3, 1, 0.06, 0.05, "#f2f8ff"), ...poste(-0.24)]);
    cielo(0.26, 0.225, "#c3cedb", [[0.8, 0.3, 0.05], [0.5, -0.7, 0.038], [0.45, 1, 0.045], [1.15, -1.2, 0.034], [0.3, 0.2, 0.032]].map(([la, lo, r]) => enBola(0.26, 0.225, la, lo, r, r, "#93a2b4")).concat(poste(0.26)));
    const pesa = (x) => T.pieza(g, [torno([[0, 0], [0.066, 0], [0.07, 0.01], [0.07, 0.085], [0.05, 0.1], [0.018, 0.106], [0.018, 0.13], [0, 0.13]], "#ffb52e", x, 0, 0.02, 18), aro(x, 0.146, 0.02, 0.02, 0.006, "#d98400", "z", 14)]), A = [pesa(-0.24), pesa(0.26)];
    const rizo = Array.from({ length: 60 }, (_, i) => [0.03 * Math.cos(i * TAU * 7 / 59), i / 59, 0.03 * Math.sin(i * TAU * 7 / 59)]), M = [-0.24, 0.26].map((x) => { const o = T.pieza(g, [tubo(rizo, 0.0075, "#ef4b6c", 84, 5)], { tintada: false }); o.position.set(x, 0, 0.02); return o; });
    return (t, s) => [0.46, 0.13].forEach((l, i) => { const w = [4.2, 4.2][i], u = s < 6 ? s : 99, x = l * (1 + (u < 6 ? 0.42 * Math.exp(-u * 0.75) * Math.cos(u * w * 1.6) : 0)) + 0.008 * Math.sin(t * 1.7 + i), y = 0.93 - 0.06 - x; M[i].position.y = y + 0.01; M[i].scale.y = 0.93 - y - 0.01; A[i].position.y = y - 0.16; });
  },
  // se empuja mucho la jeringa delgada y la gruesa sube poco, pero con todo y pesa
  prensa(T, g) {
    const X = [-0.27, 0.2], R = [0.065, 0.14], y0 = 0.2, h = 0.4; T.pieza(g, [caja(0, 0.025, 0, 0.86, 0.05, 0.36, NEGRO), ...X.flatMap((x, i) => [caja(x - R[i] - 0.05, 0.36, -0.05, 0.026, 0.66, 0.026, METAL), caja(x - R[i] * 0.5 - 0.02, 0.5, -0.02, R[i] + 0.06, 0.03, 0.05, METAL), palo(V(x, 0.12, 0), V(x, y0, 0), 0.02, CLARO, 10)]), tubo([[X[0], 0.13, 0], [X[0], 0.085, 0.03], [X[0] + 0.1, 0.075, 0.09], [X[1] - 0.1, 0.075, 0.09], [X[1], 0.085, 0.03], [X[1], 0.13, 0]], 0.017, "#ef4b9a", 30)]);
    const L = X.map((x, i) => { const m = T.vidrio(g, new THREE.CylinderGeometry(R[i] * 0.93, R[i] * 0.93, 1, 22).translate(0, 0.5, 0), "#ff4fa0", 0.7); m.position.set(x, y0, 0); m.renderOrder = 3; T.vidrio(g, new THREE.CylinderGeometry(R[i], R[i], h, 24, 1, true).translate(x, y0 + h / 2, 0), "#d6f0fa", 0.12); return m; });
    const E = X.map((x, i) => { const o = T.pieza(g, [disco(0, 0.015, 0, R[i] * 0.9, 0.03, NEGRO, 22), palo(V(0, 0.02, 0), V(0, 0.3, 0), R[i] * 0.34, CLARO, 12), disco(0, 0.305, 0, R[i] * 1.05, 0.022, CLARO, 22), ...(i ? [torno([[0, 0.316], [0.125, 0.316], [0.13, 0.33], [0.13, 0.43], [0.1, 0.45], [0.03, 0.455], [0.03, 0.485], [0, 0.485]], "#ffb52e", 0, 0, 0, 22)] : [])]); o.position.x = x; return o; });
    return (t, s) => { const k = s < 5 ? suave(s / 0.9) * (1 - suave((s - 2.8) / 1.4)) : 0.06 + 0.06 * Math.sin(t * 0.7), a = 0.31 - 0.25 * k, b = 0.07 + 0.25 * k * (R[0] / R[1]) ** 2 * 1.0; [a, b].forEach((n, i) => { L[i].scale.y = n; E[i].position.y = y0 + n; }); };
  },
  // arena y sal: lo revuelto, el papel que detiene la arena y la sal que queda al evaporar
  separar(T, g) {
    const plato = (x, y, r, c = CLARO) => torno([[0, 0], [r * 0.55, 0], [r, r * 0.32], [r * 1.04, r * 0.36], [r * 0.95, r * 0.34], [r * 0.5, r * 0.07], [0, r * 0.06]], c, x, y, 0, 26), monte = [], granos = (n, x, y, r, h, col, m) => Array.from({ length: n }, (_, i) => { const a = i * 2.4, q = Math.sqrt((i + 0.5) / n), z = (0.7 + 0.6 * azar(i + 4)) * m; return pinta(new THREE.BoxGeometry(z, z, z).rotateY(a).rotateX(a * 0.7).translate(x + r * q * Math.cos(a), y + h * (1 - q) + z * 0.2, r * q * Math.sin(a)), col[i % col.length]); });
    monte.push(plato(-0.7, 0.0, 0.25), torno([[0, 0.17], [0.05, 0.155], [0.13, 0.09], [0.2, 0.05], [0, 0.04]], "#8fa3bd", -0.7, 0.015, 0, 22), ...granos(46, -0.7, 0.055, 0.17, 0.125, ["#ffffff", "#ff9a3c", "#ffb866", "#ffffff"], 0.027)); T.pieza(g, monte);
    // soporte, aro, embudo con papel y vaso
    T.pieza(g, [caja(0, 0.015, -0.1, 0.4, 0.03, 0.34, NEGRO), palo(V(-0.17, 0.02, -0.17), V(-0.17, 0.98, -0.17), 0.013, METAL, 8), palo(V(-0.17, 0.66, -0.17), V(-0.1, 0.66, -0.1), 0.011, METAL, 6), aro(0, 0.66, 0, 0.13, 0.011, METAL), torno([[0.02, 0.5], [0.075, 0.61], [0.185, 0.8], [0.178, 0.8], [0.07, 0.62], [0, 0.5]], "#f7fbff", 0, 0, 0, 8), torno([[0, 0.545], [0.05, 0.6], [0.115, 0.72], [0.06, 0.745], [0, 0.755]], "#ff9a3c", 0, 0, 0, 18), ...granos(18, 0, 0.715, 0.09, 0.045, ["#ffb866", "#ff8a2a"], 0.024)]);
    T.vidrio(g, new THREE.LatheGeometry([[0.016, 0.36], [0.016, 0.5], [0.21, 0.82], [0.215, 0.83]].map((p) => new THREE.Vector2(...p)), 26), "#c9ecfa", 0.2); T.vidrio(g, vaso(0.15, 0.29).translate(0, 0.03, 0), "#d6f0fa", 0.1); const agua = T.vidrio(g, new THREE.CylinderGeometry(0.14, 0.138, 1, 24).translate(0, 0.5, 0), "#4db7f2", 0.6); agua.position.y = 0.036; agua.renderOrder = 3;
    const gota = T.vidrio(g, new THREE.SphereGeometry(0.019, 10, 8), "#4db7f2", 0.85);
    // la cápsula al fuego
    const y1 = 0.42; T.pieza(g, [plato(0.7, y1, 0.215), aro(0.7, y1 + 0.028, 0, 0.165, 0.011, NEGRO), ...[0.5, 2.6, 4.7].map((a) => palo(V(0.7 + 0.165 * Math.cos(a), y1 + 0.028, 0.165 * Math.sin(a)), V(0.7 + 0.23 * Math.cos(a), 0, 0.23 * Math.sin(a)), 0.011, NEGRO, 6)), disco(0.7, 0.02, 0, 0.1, 0.04, METAL), palo(V(0.7, 0.03, 0), V(0.7, 0.16, 0), 0.027, CLARO, 12)]);
    const sal = T.pieza(g, granos(34, 0, 0, 0.13, 0.055, ["#ffffff", "#e4f1ff"], 0.034)), F = T.flama(g), N = T.burbujas(g, 6, "#dcebf7", 0.2); sal.position.set(0.7, y1 + 0.03, 0);
    return (t, s) => { const k = s < 5 ? 1 - suave((s - 3.6) / 1.4) : 0, u = (t * (k ? 2.2 : 0.9)) % 1; gota.position.set(0, 0.36 - 0.2 * u * u, 0); gota.scale.set(1, 1.25, 1); agua.scale.y = 0.12 + 0.05 * k * suave(s / 3) + 0.003 * Math.sin(t * 5.6); F.poner(0.7, 0.16, 0, 0.2 + 0.05 * k, 0.8, t); const c = s < 5 ? 0.35 + 0.65 * suave((s - 0.4) / 2.4) : 1; sal.scale.set(c, c, c);
      for (let i = 0; i < 6; i++) { const v = (t * 0.25 + i / 6) % 1; N.poner(i, 0.7 + 0.06 * Math.sin(i * 2 + t * 0.7) * (0.5 + v), y1 + 0.1 + v * 0.36, 0, (0.03 + 0.055 * v) * Math.sin(v * Math.PI) * (0.6 + 0.9 * k)); } };
  },
  // la piedra entra y el agua sube justo lo que ella ocupa
  piedra(T, g) {
    const r = 0.155, y0 = 0.05, h = 0.86; T.pieza(g, [pinta(new THREE.CylinderGeometry(0.24, 0.26, 0.05, 6).translate(0, 0.025, 0), "#3f6fd0"), aro(0, y0 + 0.72, 0, r + 0.01, 0.018, "#ff6a4a"), ...Array.from({ length: 13 }, (_, i) => caja(-0.02 - (i % 5 ? 0 : 0.012), y0 + 0.1 + i * 0.045, r + 0.004, i % 5 ? 0.05 : 0.08, 0.007, 0.004, "#f4f9ff"))], {});
    const agua = T.vidrio(g, new THREE.CylinderGeometry(r * 0.94, r * 0.94, 1, 26).translate(0, 0.5, 0), "#36b3f4", 0.6); agua.position.y = y0 + 0.004; agua.renderOrder = 3; T.vidrio(g, new THREE.LatheGeometry([[0, 0.004], [r, 0.004], [r, h - 0.03], [r * 1.1, h]].map((p) => new THREE.Vector2(...p)), 26).translate(0, y0, 0), "#d6f0fa", 0.12);
    const p = T.pieza(g, [pinta(new THREE.IcosahedronGeometry(0.098, 1).scale(1, 0.82, 0.9), "#8a78c8")]);
    return (t, s) => { const u = s < 7 ? s : 99, cae = limitar((u - 0.15) / 0.55), sube = u < 7 ? suave((u - 4.6) / 1.4) : 0, y = u < 7 ? (u < 4.6 ? mezcla(1.0, y0 + 0.085, cae * cae) : mezcla(y0 + 0.085, 1.0, sube)) : 1.0 + 0.012 * Math.sin(t * 1.4), n = 0.38, dentro = limitar((y0 + n + 0.09 - y) / 0.18); p.position.set(0, y, 0); p.rotation.set(0.3, t * 0.4 * (u < 4.6 ? 0 : 1) + 0.4, 0.2); agua.scale.y = n + 0.09 * dentro + (u > 0.6 && u < 2.4 ? 0.014 * Math.exp(-(u - 0.6) * 2.5) * Math.sin(u * 22) : 0); };
  },
  // con el aire cerrado, amarilla; al abrirlo, azul
  flama(T, g) {
    T.pieza(g, [torno([[0, 0], [0.21, 0], [0.215, 0.022], [0.17, 0.05], [0.06, 0.09], [0.045, 0.12], [0, 0.12]], METAL, 0, 0, 0, 28), palo(V(0, 0.1, 0), V(0, 0.45, 0), 0.036, CLARO, 16), torno([[0, 0.44], [0.042, 0.44], [0.044, 0.462], [0, 0.462]], METAL, 0, 0, 0, 16), palo(V(0.03, 0.1, 0), V(0.16, 0.105, 0.03), 0.018, METAL, 8), tubo([[0.15, 0.105, 0.03], [0.26, 0.1, 0.05], [0.34, 0.04, 0.08], [0.42, 0.02, 0.0], [0.4, 0.02, -0.16]], 0.022, "#ff5f3c", 26)]);
    const aire = T.pieza(g, [torno([[0.034, 0], [0.056, 0], [0.056, 0.075], [0.034, 0.075]], "#3d7de0", 0, 0.155, 0, 18), caja(0, 0.19, 0.056, 0.032, 0.036, 0.008, NEGRO)]), F = T.flama(g); let a = 0;
    return (t, s) => { const quiere = s < 5.5 ? 1 : +(t % 11 > 6.5); a += (quiere - a) * 0.09; aire.rotation.y = a * 1.9 - 0.5; F.poner(0, 0.462, 0, 0.5 - 0.06 * a, a, t); };
  },
  // el mismo morado (col) se vuelve otro color según lo que le cae
  acido(T, g) {
    const C = ["#f0304f", "#ff6fae", "#9b5de5", "#3f7de8", "#22b58c"], X = [-0.36, -0.18, 0, 0.18, 0.36], vio = new THREE.Color("#8f5fe0"); T.pieza(g, [caja(0, 0.03, 0.02, 0.96, 0.06, 0.3, CLARO), caja(0, 0.25, 0.02, 0.96, 0.028, 0.26, CLARO), ...[-0.465, 0.465].map((x) => caja(x, 0.15, 0.02, 0.028, 0.26, 0.26, CLARO)), pinta(new THREE.SphereGeometry(0.115, 18, 10, 0, TAU, 0, Math.PI / 2).rotateX(1.15).translate(-0.31, 0.11, 0.25), "#ffd92e"), pinta(new THREE.CircleGeometry(0.1, 18).rotateX(-0.42).translate(-0.31, 0.118, 0.262), "#fff7c2")]);
    const A = X.map((x, i) => { T.vidrio(g, new THREE.LatheGeometry([[0, 0], [0.045, 0.012], [0.066, 0.05], [0.066, 0.5], [0.076, 0.515]].map((p) => new THREE.Vector2(...p)), 18).translate(x, 0.07, 0.02), "#d6f0fa", 0.12); const m = T.vidrio(g, new THREE.LatheGeometry([[0, 0.006], [0.042, 0.016], [0.06, 0.05], [0.06, 0.32], [0, 0.32]].map((p) => new THREE.Vector2(...p)), 18).translate(x, 0.07, 0.02), C[i], 0.82); m.renderOrder = 3; return m; });
    const got = T.pieza(g, [torno([[0, 0], [0.007, 0], [0.012, 0.05], [0.024, 0.07], [0.024, 0.17], [0, 0.17]], "#dff1f6", 0, 0, 0, 12), torno([[0, 0.16], [0.03, 0.16], [0.036, 0.2], [0.034, 0.24], [0.015, 0.275], [0, 0.28]], "#ff5f3c", 0, 0, 0, 14)]), D = C.map((c) => new THREE.Color(c));
    return (t, s) => { const u = s < 5 ? s : 99; got.position.set(u < 5 ? mezcla(-0.36, 0.36, limitar((Math.floor(u / 0.6) + suave((u % 0.6) / 0.25)) / 4 - 0.25)) : 0.02 * Math.sin(t * 0.6), 0.66 + 0.015 * Math.sin(t * 1.3), 0.02); A.forEach((m, i) => { const k = u < 5 ? suave((u - 0.35 - i * 0.6) / 0.6) : 1; m.material.uniforms.uColor.value.lerpColors(vio, D[i], k); }); };
  },
  // la isla en su lago. El templo llega aparte (poner) y se construye cada vez que se toca
  templo(T, g) {
    const W = "#1fa3c4", casas = [], arboles = []; for (let i = 0; i < 46; i++) { const a = i * 2.4 + 0.5, q = 0.56 + 0.24 * azar(i + 2), x = 0.98 * q * Math.cos(a), z = 0.5 * q * Math.sin(a); if (Math.abs(x) < 0.41 && z < 0.4 && z > -0.42) continue; if (z > 0.2 && Math.abs(x) < 0.13) continue; const h = 0.035 + 0.03 * azar(i + 8), w = 0.055 + 0.03 * azar(i + 5); i % 4 === 3 ? arboles.push(elipse(x, 0.1, z, 0.022, 0.06, 0.022, "#2f9e6f", 0, 7)) : casas.push(caja(x, 0.05 + h / 2, z, w, h, w * 0.85, i % 3 ? "#f2f7fc" : "#dbe6f1"), caja(x, 0.05 + h * 0.36, z + w * 0.43, w * 0.28, h * 0.6, 0.003, NEGRO)); }
    T.pieza(g, [pinta(new THREE.CylinderGeometry(1, 1, 0.03, 60).scale(1, 1, 0.56).translate(0, 0.012, 0), W)]); T.pieza(g, [pinta(new THREE.CylinderGeometry(0.86, 0.88, 0.035, 48).scale(1, 1, 0.53).translate(0, 0.035, 0), "#9fd08a"), caja(0, 0.045, 0.45, 0.1, 0.02, 0.24, "#dbe6f1"), caja(-0.88, 0.04, 0.02, 0.24, 0.02, 0.055, "#dbe6f1"), caja(0.02, 0.054, 0.05, 0.8, 0.008, 0.68, "#e9f0f7"), ...casas, ...arboles, ...[[0.72, 0.3], [0.8, 0.22], [0.66, 0.37]].map(([x, z]) => caja(x, 0.048, z, 0.085, 0.022, 0.045, "#43b877"))]);
    const canoa = (c) => T.pieza(g, [pinta(new THREE.SphereGeometry(1, 12, 5, 0, TAU, Math.PI / 2, Math.PI / 2).scale(0.062, 0.022, 0.017), c), caja(0, 0.004, 0, 0.04, 0.012, 0.018, "#ffb52e")]), K = [canoa("#c93a55"), canoa("#2f6fd0"), canoa("#7a5be0")], casa = new THREE.Group(); casa.position.y = 0.058; g.add(casa); let M = null;
    const vive = (t, s) => { K.forEach((o, i) => { const a = t * 0.07 + i * 2.2; o.position.set(0.93 * Math.cos(a), 0.044 + 0.002 * Math.sin(t * 2 + i), 0.52 * Math.sin(a)); o.rotation.y = -Math.atan2(0.52 * Math.cos(a), -0.93 * Math.sin(a)); }); if (M) M.obra.forEach((_, i) => { const u = s < 30 ? s - i * 0.17 : 99; M.obra[i] = u < 0 ? 0 : u > 2 ? 1 : 1 - resorte(u, 13, 0.42).x; }); };
    vive.poner = (m) => { M = m; m.luz.value = T.luz.value; casa.add(m.grupo); }; return vive;
  },
};
/** nombre: de temas.json. Devuelve { grupo, vive, ancho }. */
export function crearEscena(nombre, taller) { const grupo = new THREE.Group(), vive = ESCENAS[nombre](taller, grupo); return { nombre, grupo, vive, ancho: ["celulas", "separar", "templo"].includes(nombre) ? 2 : 1, tocada: -99 }; }

/** Una manta quieta sobre un bulto de yeso: lo que está en construcción. alto y ancho en las mismas unidades. */
export function crearTapado(T, { color, ancho = 0.5, alto = 0.5, semilla = 0, asoma = [] }) {
  const g = new THREE.Group(), n = 14, w = ancho * 0.62, d = ancho * 0.5, P = [], C = [], I = [], c = new THREE.Color(color), lado = w / 2 + alto * 0.98; if (asoma.length) T.pieza(g, asoma);
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {      // la tela: plana arriba; al pasar la orilla, cae y hace pliegues
    const u = (i / n * 2 - 1) * lado, v = (j / n * 2 - 1) * lado, ex = Math.max(0, Math.abs(u) - w / 2), ez = Math.max(0, Math.abs(v) - d / 2), e = Math.hypot(ex, ez), k = Math.min(1, e / alto), a = Math.atan2(v, u), pliegue = k * (0.035 * Math.sin(a * 7 + semilla * 2) + 0.022 * Math.sin(a * 13 + semilla)) * ancho * 1.6, fuera = 0.1 * e + pliegue + 0.012, q = e || 1, sx = Math.sign(u) * Math.min(Math.abs(u), w / 2), sz = Math.sign(v) * Math.min(Math.abs(v), d / 2);
    P.push(sx + Math.sign(u) * ex / q * fuera, Math.max(0.012 + 0.012 * Math.sin(a * 5 + semilla) ** 2, alto * (1 + 0.03 * Math.sin(u * 14 / ancho + semilla) * (1 - k)) - e * 0.97), sz + Math.sign(v) * ez / q * fuera); C.push(c.r, c.g, c.b); if (i < n && j < n) { const b = j * (n + 1) + i; I.push(b, b + n + 1, b + 1, b + 1, b + n + 1, b + n + 2); }
  }
  const tela = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(P, 3)).setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); tela.setIndex(I); tela.computeVertexNormals();
  const m = new THREE.Group(), cuerpo = T.mat(0); cuerpo.side = THREE.DoubleSide; m.add(new THREE.Mesh(tela, T.mat(0.0011)), new THREE.Mesh(tela, cuerpo)); g.add(m);
  /** Al tocarla se levanta del frente y vuelve a caer. */
  return { grupo: g, tocada: -99, vive(t, s) { const k = s < 2.6 ? suave(s / 0.45) * (1 - suave((s - 1.7) / 0.7)) : 0; m.rotation.x = -0.42 * k; m.position.set(0, alto * 0.42 * k, -alto * 0.12 * k); } };
}
