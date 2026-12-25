// Escena del inicio: columnas, instrumentos que se inflan, mantas y vida en reposo. El texto no pasa por aquí.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { uSolVista, uTiempo, materiales, halo } from "../interactivos/kit/npr.js";
import { crearFlama } from "../interactivos/mechero/flama.js";
import { crearCalidad } from "../interactivos/kit/calidad.js";
import { ELENCO, RAFAGA, REPOSO } from "./elenco.js";
import { prepararModelo, posar, crearEstallidos, crearGlobos } from "./globo.js";
import { crearManta } from "./manta.js";
import { graduar } from "./graduacion.js";
import { crearTemplo, ETAPAS } from "./templo.js";
import { asienta, caracter, golpe, brinco, solista, encaje, resorte, ruido, suave, limitar, mezcla, azar } from "./ritmo.js";

const SOL = new THREE.Vector3(-0.72, 0.66, 0.2).normalize(), Y = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0);
const TINTA = "#1d1712", SUBE = 0.62, piso = (y) => [y - 0.36, y - 0.07];      // piso: entre qué alturas se pierde cada columna en lo oscuro

const COLUMNA_VS = /* glsl */ `varying vec3 vN, vP; varying float vAlto;
void main() { vN = normalize(normalMatrix * normal); vP = position; vAlto = (modelMatrix * vec4(position, 1.0)).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const COLUMNA_FS = /* glsl */ `varying vec3 vN, vP; varying float vAlto;
uniform vec3 uSol, uColor, uFuego; uniform vec2 uPiso; uniform vec4 uSombra; uniform float uRadio, uFuerza;
void main() {
  float l = dot(normalize(vN), uSol) * 0.5 + 0.5;
  vec3 c = mix(uColor * vec3(0.52, 0.55, 0.68), uColor, smoothstep(0.32, 0.46, l)); c = mix(c, uColor * 1.42, smoothstep(0.74, 0.84, l));
  if (vP.y > -0.004) {
    vec2 q = (vP.xz - uSombra.xy) / uRadio; float s = length(q);
    c *= 1.0 - 0.62 * uSombra.w * (1.0 - smoothstep(uSombra.z * 0.35, uSombra.z, s));
    c += uFuego * uFuerza * exp(-s * s * 2.2);
  }
  c += vec3(0.030, 0.045, 0.075) * smoothstep(0.1, 1.0, vN.x);                 // filo frío del lado de la sombra: la despega del fondo
  gl_FragColor = vec4(c, smoothstep(uPiso.x, uPiso.y, vAlto));
  #include <colorspace_fragment>
}`;

export async function crearEscena({ lienzo, marco, marcoSalon = () => marco.getBoundingClientRect(), solo = null, alCargar, alTronar }) {
  const elenco = ELENCO.filter((a) => !solo || a.id === solo);
  let R = null;
  const Q = crearCalidad({ alCambiar: () => medir() });
  R = new THREE.WebGLRenderer({ canvas: lienzo, alpha: true, antialias: Q.p.antialias, powerPreference: "low-power" });
  const E = new THREE.Scene(), C = new THREE.PerspectiveCamera(20, 1, 0.2, 22);
  const perfil = { id: "pagina", bandas: true, facetado: false, grano: Q.nivel === "alta", tinta: { value: new THREE.Color(TINTA) }, vela: { value: new THREE.Vector2(1, 1) } };
  const cargador = new GLTFLoader(); cargador.setMeshoptDecoder(MeshoptDecoder);
  const estallidos = crearEstallidos(E), globos = crearGlobos(E, TINTA), chispas = crearPolvo(E), brillo = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), color: "#ff9a3c", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  const flama = crearFlama({ base: 0.0095 });
  const ocaso = brillo.clone(); ocaso.material = brillo.material.clone(); ocaso.material.color.set("#ff6a4a");      // la luz de tarde de la maqueta: su lugar en la portada pesa lo mismo que la flama
  E.add(brillo, ocaso, flama.malla);

  // ---- columnas (existen desde el principio; suben cuando le toca a su instrumento)
  /** Las otras columnas, vistas desde la tela de esta: no se mete en ellas. */
  const vecinos = ({ id, giro, columna: k }) => elenco.filter((d) => d.id !== id).map(({ columna: c }) => { const x = c.x - k.x, z = c.z - k.z; return { x: x * Math.cos(giro) - z * Math.sin(giro), z: x * Math.sin(giro) + z * Math.cos(giro), r: c.r, y: c.y - k.y }; });
  const actores = elenco.map((def, i) => {
    const k = def.columna, col = new THREE.Group(); col.position.set(k.x, k.y - 1, k.z);
    const f = [[0, 0], [k.r - 0.012, 0], [k.r - 0.004, -0.0025], [k.r, -0.011], [k.r, -0.022], [k.r - 0.006, -0.026], [k.r - 0.006, -1]].map(([x, y]) => new THREE.Vector2(x, y));
    let forma = new THREE.LatheGeometry(f.reverse(), k.lados || 44); if (k.lados) { forma = forma.rotateY(Math.PI / k.lados).scale(1, 1, k.fondo).rotateY(def.giro).toNonIndexed(); forma.computeVertexNormals(); }
    const m = new THREE.Mesh(forma, new THREE.ShaderMaterial({ vertexShader: COLUMNA_VS, fragmentShader: COLUMNA_FS, transparent: true, uniforms: {
      uSol: uSolVista, uColor: { value: new THREE.Color("#3d4452") }, uFuego: { value: new THREE.Color("#ff8a2a") }, uFuerza: { value: 0 }, uPiso: { value: new THREE.Vector2(...piso(k.y)) }, uSombra: { value: new THREE.Vector4(0.02, -0.01, 0.95, 0) }, uRadio: { value: k.r } } }));
    m.renderOrder = -10 + k.z; col.add(m); E.add(col);
    const raiz = new THREE.Group(); raiz.rotation.y = def.giro; raiz.visible = false; col.add(raiz);
    const manta = def.manta && crearManta({ ...def.manta, n: Q.nivel === "ligera" ? 18 : 26, radio: def.manta.radio || k.r, piso: piso(k.y), tinta: TINTA, vecinos: vecinos(def), cuerpos: def.manta.cuerpos.map((c) => ({ pieza: c.pieza, escala: 0, ...Object.fromEntries(["x", "z", "ax", "az", "alto"].map((p) => [p, c[p] * def.escala])) })) });
    if (manta) { manta.grupo.rotation.y = def.giro; col.add(manta.grupo); for (let j = 0; j < 150; j++) manta.cuadro(1 / 120, { fuerza: 0, semilla: 0 }); }
    return { def, i, col, piedra: m, raiz, manta, corte: { value: new THREE.Vector4(0, 0, 0, 1) }, piezas: null, nodos: {}, toque: -9, tronadas: 0, gesto: 0, viva: {} };
  });

  // ---- modelos, uno por uno y en el orden en que salen
  async function cargar() {
    for (const A of actores) {
      if (A.def.maqueta) {
        const { ancho, archivo } = A.def.maqueta, pieza = { ancho, tinta: perfil.tinta }; let M;
        try { M = crearTemplo({ ...pieza, modelo: archivo ? (await cargador.loadAsync(new URL(archivo, import.meta.url).href)).scene : null }); } catch (e) { console.error(e); M = crearTemplo(pieza); }      // si el modelo falla, la maqueta sencilla
        A.maqueta = M; A.caja = M.grupo; A.raiz.add(M.grupo); A.alto = M.alto; A.ancho = M.ancho * 1.15; A.caja.updateMatrixWorld(true);
        A.piezas = A.def.piezas.map((P) => (A.nodos[P.n] = { ...P, i: ETAPAS.indexOf(P.n), escala: 0 })); alCargar?.(A.def.id); continue;
      }
      const g = (await cargador.loadAsync(new URL(A.def.archivo, import.meta.url).href)).scene;
      for (const n of A.def.quitar || []) g.getObjectByName(n)?.removeFromParent();
      if (A.def.id === "microscopio") quitarCable(g);
      const alcance = new THREE.Box3().setFromObject(g), base = alcance.min.y;
      if (A.def.id === "mechero") g.add(manguera());
      g.position.y = -base; const caja = new THREE.Group(); caja.add(g); caja.scale.setScalar(A.def.escala); caja.updateMatrixWorld(true);
      A.piezas = prepararModelo(g, A.def.piezas, perfil, { grosor: 0.0011, sueltos: A.def.sueltos, asoman: A.def.manta?.asoman, corte: A.corte });
      A.piezas.forEach((P) => { A.nodos[P.n] = P; P.o.visible = false; });
      g.traverse((o) => { if (o.name && !A.nodos[o.name]) A.nodos[o.name] = { o, pos: o.position.clone() }; });
      if (A.def.id === "microscopio") A.led = materiales.led;
      if (A.def.id === "mechero") for (const n of A.def.sueltos) A.nodos[n].o.visible = false;
      if (A.def.id === "probeta") { prepararProbeta(A); A.escala = graduar(g); }
      A.caja = caja; A.raiz.add(caja); A.alto = (alcance.max.y - base) * A.def.escala; A.ancho = (alcance.max.x - alcance.min.x) * A.def.escala;
      alCargar?.(A.def.id);
      await new Promise((r) => setTimeout(r));                     // que el hilo respire entre un modelo y otro
    }
  }
  // el cable de la luz mide medio metro y saldría flotando de la columna
  function quitarCable(g) {
    const fuera = []; g.updateMatrixWorld(true);
    g.getObjectByName("micro_base").traverse((m) => { if (m.isMesh && new THREE.Box3().setFromObject(m).min.z < -0.2) fuera.push(m); });
    fuera.forEach((m) => m.removeFromParent());
  }
  // la manguera del gas: sale del mechero, cuelga y rodea la columna por detrás, donde se esconde su punta
  function manguera() {
    const curva = new THREE.CatmullRomCurve3([[0.03, 0.028, 0], [0.05, 0.027, 0.004], [0.072, 0.01, 0.002], [0.083, -0.028, -0.012], [0.08, -0.064, -0.036], [0.066, -0.074, -0.056]].map((p) => new THREE.Vector3(...p)));
    const m = new THREE.Mesh(new THREE.TubeGeometry(curva, 40, 0.0052, 10), new THREE.MeshBasicMaterial({ name: "manguera_coral" }));
    m.material.userData = { cv_tipo: "coral", cv_hex: "E8613C" };
    const g = new THREE.Group(); g.name = "manguera"; g.add(m); return g;
  }
  function prepararProbeta(A) {
    const liq = A.nodos.probeta_liquido.o, men = A.nodos.probeta_menisco.o;
    for (const o of [liq, men]) o.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.uniforms = { ...m.material.uniforms, uSol: uSolVista, uColor: { value: new THREE.Color(o === liq ? "#e8308f" : "#ff86c2") }, uOpacidad: { value: 0.82 } }; } });
    liq.visible = men.visible = false;
    const b = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: "#ffd3ea", transparent: true, opacity: 0.85 }), 9);
    b.frustumCulled = false; b.renderOrder = 14; liq.parent.add(b); A.burbujas = b;
  }

  // ---- tiempo
  let T = 0, vida = 0, ancho = 0, alto = 0; const puntero = { x: 0, y: 0, sx: 0, sy: 0 }, O = new THREE.Object3D(), v = new THREE.Vector3(), q = new THREE.Quaternion();
  const encuadre = solo ? { x: actores[0].col.position.x, y: elenco[0].columna.y + 0.24, ancho: 0.68, alto: 0.72 } : { x: 0.02, y: 0.105, ancho: 1.12, alto: 0.96 };

  // ---- el viaje al salón. p: 0 inicio, 1 salón. La cámara va con un resorte detrás de lo que pide el desplazamiento
  const viaje = { p: 0, v: 0, meta: 0, luz: 0, lejos: false }; let salon = null, bajando = null;
  /** Baja el código y los modelos del salón (una sola vez). */
  const cargarSalon = () => (bajando ||= import("./salon.js").then(async (m) => {
    const s = await m.crearSalon({ E, perfil, cargador, R, C, actores, manguera }); salon = Object.assign(s, { REPISA: m.REPISA, ENCUADRE: m.ENCUADRE }); return s;
  }).catch((e) => { bajando = null; throw e; }));
  function viajar(dt) {
    const meta = salon ? viaje.meta : Math.min(viaje.meta, 0.07), pasos = Math.ceil(dt * 120), h = dt / pasos;                  // mientras baja, la cámara apenas se asoma
    for (let i = 0; i < pasos; i++) { viaje.v += (14 * (meta - viaje.p) - 7.5 * viaje.v) * h; viaje.p = limitar(viaje.p + viaje.v * h); }
    if (Math.abs(meta - viaje.p) < 2e-4 && Math.abs(viaje.v) < 2e-3) { viaje.p = meta; viaje.v = 0; }
    acomodar();
  }
  let puesto = -1;
  function acomodar(ya) {
    const p = viaje.p; if (p === puesto && !ya) return; puesto = p; enfocar(); if (!salon) return;
    const e = suave(p / 0.12); salon.prender(p, ya); viaje.luz = salon.luz; viaje.lejos = p > 0.26;      // al prenderse la segunda lámpara entran los alumnos y el estante pasa a sus modelos ligeros
    for (const A of actores) {
      const y = A.def.columna.y, [a, b] = piso(y), P = A.piedra.material.uniforms.uPiso.value; P.set(mezcla(a, salon.REPISA - 0.03, e), mezcla(b, salon.REPISA - 0.028, e));      // las columnas terminan en la repisa
      if (A.manta) { A.manta.tope = e > 0 ? mezcla(-0.6, salon.REPISA - y + 0.014, e) : -Infinity; A.manta.lejos = viaje.lejos; for (const m of A.manta.grupo.children) m.material.uniforms.uPiso.value.set(a - e, b - e); }
    }
  }

  /** avanza dt segundos. El guion se detiene si el siguiente instrumento no ha bajado; lo demás sigue vivo. */
  function avanzar(dt) { const t = performance.now(); mover(dt); cuentas += (performance.now() - t - cuentas) * 0.05; }
  let cuentas = 0;      // ms por cuadro, promedio
  function mover(dt) {
    vida += dt; uTiempo.value = vida; viajar(dt); if (salon && (viaje.p > 0.06 || salon.grupo.visible)) { salon.avanzar(dt); viaje.luz = salon.luz; }
    const espera = actores.find((A) => !A.piezas && T + dt >= A.def.entra);
    if (!espera) T += dt;
    globos.empezar();
    const turno = solista(T - REPOSO, actores.length), rafaga = Math.exp(-(((T - RAFAGA - 0.5) / 0.35) ** 2));
    for (const A of actores) {
      const s = T - A.def.entra, k = A.def.columna;
      const sube = limitar((s + SUBE + 0.05) / SUBE), r = resorte(sube * SUBE, 11, 0.55);
      A.col.position.y = k.y - (sube > 0 ? r.x * 0.75 : 0.75) * (1 - suave((sube - 0.9) / 0.1));
      A.col.visible = sube > 0;
      if (!A.piezas) continue;
      A.raiz.visible = s > 0;
      if (A.ligero) { const tapado = !!A.manta && !A.manta.asoma, lejos = viaje.lejos || (viaje.p > 0.1 && !!A.manta && !A.manta.puesta); A.ligero.visible = lejos && s > 3 && (!tapado || !!A.def.manta.asoman); A.caja.visible = !lejos || s <= 3; if (A.def.id === "estereoscopio") for (const o of A.ligero.tinta) o.visible = viaje.p < 0.34; if (A.def.manta?.asoman) A.ligero.partes.balanza_soporte_platillo.visible = !tapado; }      // de lejos, el modelo ligero; lo que alguien destapó, desde la primera lámpara: con todo a la vista el estante pasaba del tope. Por lo mismo el estereoscopio llega al salón sin tinta: ahí no alcanza un píxel
      const st = T - A.toque, salto = brinco(st); let hunde = 0;
      if (A.maqueta) A.maqueta.filo.visible = !viaje.lejos;      // de lejos su tinta no llega a medio píxel
      const tapada = A.manta && !A.manta.asoma;      // como los demás: lo que tapa la manta no se dibuja. La plataforma sube antes de que la tela se levante y la atravesaba un cuadro
      if (A.maqueta) for (const P of A.piezas) {
        const t = s - P.t; P.escala = t > 0 ? asienta(t, P.masa) : 0; A.maqueta.obra[P.i] = tapada ? 0 : P.escala; hunde += golpe(t - mezcla(0.2, 0.3, P.masa), P.masa) * 0.5;
        if (t > 0.18 && !P.trono) { P.trono = true; alTronar?.(P.masa, A.i, !!A.manta?.puesta, true); }
      } else
      for (const P of A.piezas) {
        const t = s - P.t, c = caracter(P.masa);
        const st2 = st - 0.4 - P.t * 0.09, aire = st2 > 0 && st2 < 1.2 ? 0.1 * (1 - 0.6 * P.masa) * Math.exp(-st2 * 6) * Math.sin(st2 * 26) : 0;
        P.extra.giro.identity(); P.extra.pos.set(0, 0, 0);
        P.t0 = t; P.aire = aire; hunde += golpe(t - c.anticipa - 0.09 - 0.07 * P.masa, P.masa);
      }
      if (A.def.manta?.vuela && A.manta.puesta && T > RAFAGA + A.def.manta.vuela && T < REPOSO) A.manta.jalar(A.def.manta.jala, A.def.manta.tira);
      const g = turno.quien === A.i && !(A.manta?.puesta) ? turno.s : -1;
      vivir(A, s, g, turno.turno, dt);
      if (!A.maqueta && (A.caja.visible || !A.piezas.at(-1).trono)) for (const P of A.piezas) {
        posar(P, P.t0, P.aire);
        if (P.p.globo && P.p.visible && !A.manta?.puesta) { v.copy(P.centro).applyQuaternion(P.giro).add(P.pos).addScaledVector(P.de, P.p.lejos); P.o.parent.updateWorldMatrix(true, false); v.applyMatrix4(P.o.parent.matrixWorld); globos.poner(v, globo(P, A), P.p, P.color); }
        if (A.manta && !A.manta.asoma && !(A.def.manta.asoman ? A.def.manta.asoman.includes(P.n) && P.trono : P === A.piezas[0] && s >= 1)) P.o.traverse((o) => { o.layers.set(1); }); else if (P.o.layers.mask !== 1) P.o.traverse((o) => { o.layers.set(0); });     // lo que tapa la manta no se dibuja
        if (P.t0 >= caracter(P.masa).anticipa && !P.trono) {
          P.trono = true; P.o.updateWorldMatrix(true, false);
          v.copy(P.centro).applyMatrix4(P.o.matrixWorld);
          if (P.callada) continue;
          if (!A.manta?.puesta) estallidos.tronar(v, globo(P, A) * 0.8, P.color, T);
          alTronar?.(P.masa, A.i, !!A.manta?.puesta);
        }
      }
      const e = salto.estira - hunde; A.raiz.scale.set(1 - e * 0.5, 1 + e, 1 - e * 0.5); A.raiz.position.y = salto.y;
      A.col.position.y -= hunde * 0.12;
      const llega = A.piezas[0].escala || 0; A.piedra.material.uniforms.uSombra.value.w = Math.min(1, llega) * (1 - salto.y * 9);
      if (A.def.manta?.asoman) {      // mientras se arma, de la balanza solo se dibuja lo que la tela no alcanza; ya con la tela asentada, el resto aparece debajo
        const c = Math.cos(A.def.giro), z = -Math.sin(A.def.giro), quita = suave((s - 1.15) / 0.35), borde = A.manta.borde + 0.006 - 0.5 * quita;
        if (A.manta.puesta && quita < 1) A.corte.value.set(c, 0, z, -(c * A.col.position.x + z * A.col.position.z) - borde); else A.corte.value.set(0, 0, 0, 1);
      }
      if (A.manta) {
        for (const B of A.manta.cuerpos) { const P = A.nodos[B.pieza]; B.escala = (P.escala || 0) * (1 + salto.estira * 0.4); }
        if (!A.manta.lista) A.manta.cuadro(dt, { fuerza: 0.9 * ruido(vida * 0.45, A.i) + 1.1 + rafaga * 13 * (0.6 + 0.4 * ruido(vida * 6, A.i)), semilla: A.i }, T > REPOSO && A.manta.puesta && !salto.estira);
        else A.manta.grupo.visible = false;
      }
    }
    globos.listo(); estallidos.cuadro(T, C); chispas(vida, rafaga, 1 - viaje.luz);
  }
  const globo = (P, A) => mezcla(0.022, P.radio * A.def.escala, 0.62);      // ni los tornillos son invisibles ni la base es un globo aerostático

  // ---- la vida de cada instrumento. s: segundos desde que entró · g: segundos del gesto si le toca (si no, menor que 0)
  function vivir(A, s, g, turno, dt) {
    const N = A.nodos, nuevo = g >= 0 && A.gesto !== turno; if (nuevo) A.gesto = turno;
    if (A.def.id === "microscopio") {
      if (A.led) A.led.color.set("#fff3c4").lerp(new THREE.Color("#55524a"), 1 - suave((s - 2.75) / 0.12) * (1 - 0.6 * suave((0.06 - Math.abs(s - 2.95)) / 0.03)));
      if (nuevo) { A.viva.tipo = azar(turno + 5) > 0.45 ? "revolver" : "enfoque"; if (A.viva.tipo === "revolver") { A.viva.de = A.viva.a || 0; A.viva.a = A.viva.de + 1; A.viva.t = T + 0.05; } else A.viva.f = T; }
      const rev = mezcla(A.viva.de || 0, A.viva.a || 0, encaje(T - (A.viva.t ?? 1e9)));
      N.micro_revolver.extra.giro.setFromAxisAngle(Y, -rev * Math.PI / 2);
      const sf = T - (A.viva.f ?? 1e9), f = sf > 0 && sf < 3 ? suave(sf / 0.8) - suave((sf - 1.5) / 0.9) + 0.12 * Math.sin(limitar((sf - 0.8) / 0.7) * Math.PI * 3) : 0;
      N.micro_platina.extra.pos.y = f * 0.012; N.micro_tornillo_macro.extra.giro.setFromAxisAngle(X, -f * 2.6);
      N.micro_tornillo_micro.extra.giro.setFromAxisAngle(X, -f * 5);
    }
    if (A.def.id === "mechero") {
      const prende = s - 1.35;
      if (nuevo) A.viva.t = T;                                       // en reposo, amarilla (la que se ve); un rato azul cuando le toca o al tocarla
      const lejos = suave((viaje.p - 0.5) / 0.4), meta = lejos > 0.5 ? 1 : +(T - (A.viva.t ?? -9) < 2.8) ^ +!!A.viva.azul;      // en el salón queda baja y azul
      A.viva.mezcla = mezcla(A.viva.mezcla || 0, meta, 1 - Math.exp(-dt * 7));
      const b = (prende > 0 ? 1 - resorte(prende, 14, 0.3).x : 0) * (1 - 0.45 * lejos), m = A.viva.mezcla, tiembla = 1 + 0.07 * ruido(vida * 9, 3) + 0.05 * ruido(vida * 17, 4);
      const viento = Math.exp(-(((T - RAFAGA - 0.4) / 0.3) ** 2));
      N.mechero_flama_amarilla.o.getWorldPosition(brillo.position);
      flama.malla.visible = b > 0.02;
      flama.poner({ base: brillo.position, alto: b * mezcla(0.17, 0.115, m) * (1 - 0.25 * viento), ancho: b * mezcla(0.024, 0.021, m), mezcla: m, cono: m, conoAlto: 0.05 * b * tiembla, tms: vida * 1000, camara: C });
      flama.malla.rotation.z = -0.55 * viento - 0.04 * ruido(vida * 1.3, 6);
      N.mechero_collarin.extra.giro.setFromAxisAngle(Y, m * 1.5);
      brillo.position.y += 0.05;
      brillo.scale.setScalar(0.5 * (0.95 + 0.05 * tiembla)); brillo.material.color.set("#ff9a3c").lerp(new THREE.Color("#4f8dff"), m); brillo.material.opacity = b * tiembla * mezcla(0.34, 0.32, m);
      A.piedra.material.uniforms.uFuerza.value = b * tiembla * mezcla(0.3, 0.1, m); A.piedra.material.uniforms.uFuego.value.copy(brillo.material.color);
    }
    if (A.def.id === "probeta") {
      const lleno = s - 1.0, n = lleno > 0 ? 1 - resorte(lleno, 6.5, 0.38).x : 0, ola = 0.006 * ruido(vida * 1.1, 2), liq = N.probeta_liquido, men = N.probeta_menisco;
      A.escala.hasta(100 * suave((s - 0.9) / 0.9)); liq.o.visible = men.o.visible = n > 0.02; const e = Math.max(0.02, n * 0.72 + ola); liq.o.scale.y = e;
      men.o.position.y = 0.012 + (men.pos.y - 0.012) * e;
      if (nuevo) A.viva.sube = T;
      const u = T - Math.max(A.viva.sube ?? -9, A.def.entra + 1.1), alto = 0.18 * e;
      for (let i = 0; i < 9; i++) {
        const t = (u - i * 0.13 - azar(i) * 0.1) / (0.9 + 0.4 * azar(i + 7)), r = (0.0016 + 0.0024 * azar(i + 3)) * (t > 0 && t < 1 ? Math.sin(Math.min(1, t * 6) * Math.PI / 2) * (1 - limitar((t - 0.96) / 0.04)) : 0);
        O.position.set((azar(i + 20) - 0.5) * 0.014 + 0.002 * Math.sin(t * 14 + i), 0.018 + (alto - 0.01) * limitar(t) ** 1.3, (azar(i + 30) - 0.5) * 0.012); O.scale.setScalar(Math.max(r, 1e-6)); O.quaternion.identity(); O.updateMatrix(); A.burbujas.setMatrixAt(i, O.matrix);
      }
      A.burbujas.instanceMatrix.needsUpdate = true; A.burbujas.visible = n > 0.3;
    }
    if (A.maqueta) {
      const sale = A.manta?.puesta ? 0 : 1; A.viva.luz = mezcla(A.viva.luz || 0, sale, 1 - Math.exp(-dt * 1.6)); const u = T - Math.max(A.viva.t ?? -9, A.toque + 0.3); if (nuevo) A.viva.t = T;
      ocaso.position.set(A.def.columna.x, A.col.position.y + A.alto * 0.7, A.def.columna.z - 0.24); ocaso.scale.set(0.62, 0.44, 1); ocaso.material.opacity = A.viva.luz * (0.3 + 0.03 * ruido(vida * 0.8, 9) + (u > 0 ? 0.14 * Math.sin(Math.min(1, u / 2.4) * Math.PI) : 0)) * (1 - suave(viaje.p / 0.2));
      A.piedra.material.uniforms.uFuego.value.set("#ff6a4a"); A.piedra.material.uniforms.uFuerza.value = A.viva.luz * 0.16;
    }
    if (A.def.id === "balanza") {
      if (nuevo) A.viva.t = T; const u = T - Math.max(A.viva.t ?? -9, A.toque + 0.5), z = u > 0 ? 0.045 * Math.exp(-u * 0.9) * Math.sin(u * 5.2) : 0;
      N.balanza_brazo.extra.giro.setFromAxisAngle(new THREE.Vector3(0, 0, 1), z); N.balanza_soporte_platillo.extra.pos.y = -z * 0.075;
    }
    if (A.def.id === "estereoscopio") {
      if (nuevo) A.viva.t = T; const u = T - (A.viva.t ?? 1e9), f = u > 0 && u < 3 ? suave(u / 0.9) - suave((u - 1.5) / 0.9) : 0;
      N.estereo_soporte.extra.pos.y = f * 0.022;
    }
  }

  // ---- cámara y tamaño. fino: menos de 1 si el equipo no alcanza. Con menos de 45 cuadros por segundo durante 2 segundos baja la nitidez y luego la calidad, sin avisar, y nunca vuelve a subir sola (si lo lento son las cuentas, menos nitidez no ayuda)
  let marcos = null, fino = 1; const vista = { x: 0, y: 0, ancho: 1, alto: 1, el: 0.24 };
  function afinar() { if (Q.forzada || !Q.cps || Q.cps >= 45) { afinado = vida; return; } if (vida - afinado < 2) return; afinado = vida; if (fino > 0.65 && cuentas * Q.cps <= 400) { fino -= 0.15; medir(); } else Q.bajar(`${Q.cps} cuadros por segundo`); }
  let afinado = 0;
  function medir() {
    if (!R) return;
    const L = lienzo.getBoundingClientRect(), K = marco.getBoundingClientRect(); ancho = L.width; alto = L.height; if (!ancho || !alto) return;
    R.setPixelRatio(Q.dpr() * fino); R.setSize(ancho, alto, false);
    const N = marcoSalon(), r = (k) => ({ x: L.left - k.left, y: L.top - k.top, w: k.width, h: k.height }); marcos = [r(K), r(N)]; enfocar();
  }
  // de un encuadre al otro: el tamaño cambia a ritmo parejo y el centro lo acompaña, así la cámara solo retrocede
  function enfocar() {
    if (!marcos) return; const u = suave(viaje.p), S = { ...(salon?.ENCUADRE || encuadre) };
    if (salon) { const a = limitar(marcos[1].h / marcos[1].w * S.ancho, marcos[1].h > 480 ? S.alto : 2.5, S.alto); S.y -= (S.alto - a) / 2 - 0.1 * (S.alto - a); S.alto = a; }      // si hay poco alto, se corta el estante y no a los alumnos
    const m = (k) => encuadre[k] * (S[k] / encuadre[k]) ** u, [a, b] = marcos, w = mezcla(a.w, b.w, u), h = mezcla(a.h, b.h, u);
    vista.ancho = m("ancho"); vista.alto = m("alto"); const t = !salon ? 0 : (vista.alto - encuadre.alto) / (S.alto - encuadre.alto); vista.x = mezcla(encuadre.x, S.x, t); vista.y = mezcla(encuadre.y, S.y, t); vista.el = mezcla(0.24, S.el ?? 0.24, u); vista.t = t;
    const f = Math.tan(THREE.MathUtils.degToRad(C.fov / 2)), lejos = C.userData.lejos = Math.max(vista.alto / 2 / f, vista.ancho / 2 / (f * w / h));
    C.near = lejos * 0.3; C.far = lejos + 6;      // lo justo: hay celulares con 16 bits de profundidad, y con más lo encimado parpadea
    C.aspect = w / h; const vx = mezcla(a.x, b.x, u), vy = mezcla(a.y, b.y, u); C.setViewOffset(w, h, vx, vy, ancho, alto);
  }
  // ---- cruzar: la cámara entra al ocular, a la flama o a la puerta de la capilla. k: 0 en la portada, 1 adentro
  const cruce = { k: 0, t: 0, dura: 0, a: new THREE.Vector3(), desde: new THREE.Vector3(), listo: null }, giroDe = new THREE.Quaternion(), giroA = new THREE.Quaternion(), M4 = new THREE.Matrix4();
  function puerta(id) {
    const A = actores.find((a) => a.def.id === id), a = cruce.a, d = cruce.desde; A.raiz.updateWorldMatrix(true, true);
    if (id === "microscopio") { const o = A.nodos.micro_ocular, c = A.nodos.micro_tubo; a.copy(o.centro).applyMatrix4(o.o.matrixWorld); d.copy(a).sub(v.copy(c.centro).applyMatrix4(c.o.matrixWorld)).normalize().multiplyScalar(0.14).add(a); }
    else if (id === "mechero") { a.copy(brillo.position); a.y += 0.02; d.set(0, 0.01, 0.15).add(a); }
    else { A.raiz.localToWorld(a.copy(A.maqueta.puerta[0])); A.raiz.localToWorld(d.copy(A.maqueta.puerta[1])); }
  }
  /** Devuelve una promesa: se cumple cuando la cámara ya está en la puerta. */
  const cruzar = (id, dura = 1.15) => { puerta(id); Object.assign(cruce, { t: 0, dura }); return new Promise((ok) => { cruce.listo = ok; }); };
  const volver = () => { Object.assign(cruce, { k: 0, t: 0, dura: 0, listo: null }); enfocar(); };
  function camara(dt) {
    puntero.sx += (puntero.x - puntero.sx) * (1 - Math.exp(-dt * 3)); puntero.sy += (puntero.y - puntero.sy) * (1 - Math.exp(-dt * 3));
    const az = 0.02 * ruido(vida * 0.09, 11) + puntero.sx * 0.07 + 0.15 * Math.sin(Math.PI * suave(viaje.p)), el = vista.el + 0.012 * ruido(vida * 0.07, 12) + puntero.sy * 0.03, d = C.userData.lejos;
    C.position.set(vista.x + Math.sin(az) * Math.cos(el) * d, vista.y + Math.sin(el) * d, Math.cos(az) * Math.cos(el) * d); C.lookAt(vista.x, vista.y, 0);
    if (cruce.dura) {
      cruce.t += dt; const u = limitar(cruce.t / cruce.dura), k = cruce.k = u * u * u * (u * (u * 6 - 15) + 10), lejos = C.position.distanceTo(cruce.a), cerca = cruce.desde.distanceTo(cruce.a);
      // la distancia se acorta a ritmo parejo para el ojo (en proporción, no en metros) y la mirada llega antes que el cuerpo
      giroDe.copy(C.quaternion); v.copy(C.position).sub(cruce.a).normalize(); const w = new THREE.Vector3().copy(cruce.desde).sub(cruce.a).normalize(); v.lerp(w, k).normalize(); C.position.copy(cruce.a).addScaledVector(v, lejos * (cerca / lejos) ** k);
      M4.lookAt(C.position, cruce.a, Y); giroA.setFromRotationMatrix(M4); C.quaternion.copy(giroDe).slerp(giroA, suave(u * 1.7)); C.near = Math.max(0.01, C.position.distanceTo(cruce.a) * 0.3); C.updateProjectionMatrix();
      if (u >= 1 && cruce.listo) { cruce.listo(); cruce.listo = null; }
    }
    C.updateMatrixWorld();
    uSolVista.value.copy(SOL).transformDirection(C.matrixWorldInverse);
  }
  const dibujar = (dt = 0) => { camara(dt); salon?.estrenar(); R.render(E, C); };

  /** Dónde queda cada instrumento en la pantalla, para poner su botón: { id: { x, y, w, h } } en px del marco. */
  function lugares() {
    const K = marco.getBoundingClientRect(), L = lienzo.getBoundingClientRect(), r = {}; camara(0);
    for (const A of actores) if (A.piezas) {
      const k = A.def.columna, w = Math.max(A.def.manta ? k.r * 1.9 : 0, Math.min(A.ancho, k.r * 2.1)) / 2, h = A.def.manta ? A.alto + 0.02 : A.alto;
      const p = [[-w, 0], [w, 0], [0, h]].map(([x, y]) => { v.set(k.x + x, k.y + y, k.z).project(C); return [(v.x + 1) / 2 * L.width + L.left - K.left, (1 - v.y) / 2 * L.height + L.top - K.top]; });
      r[A.def.id] = { x: p[0][0], y: p[2][1], w: p[1][0] - p[0][0], h: p[0][1] - p[2][1] };
    }
    return r;
  }
  /** Lo mismo para las mantas del salón. */
  function lugaresSalon() {
    if (!salon) return {}; const K = marco.getBoundingClientRect(), L = lienzo.getBoundingClientRect(), r = {}; camara(0);
    for (const { id, caja: c } of salon.secretos) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = 0; i < 8; i++) { v.set(i & 1 ? c.max.x : c.min.x, i & 2 ? c.max.y : c.min.y, i & 4 ? c.max.z : c.min.z).project(C); const x = (v.x + 1) / 2 * L.width + L.left - K.left, y = (1 - v.y) / 2 * L.height + L.top - K.top; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } r[id] = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; }
    return r;
  }

  /** El toque: destapa si hay manta; si no, brinca y hace su gracia. */
  function tocar(id) {
    const A = actores.find((a) => a.def.id === id); if (!A?.piezas || T < A.def.entra + A.piezas.at(-1).t + 0.5) return null;
    if (A.manta?.puesta) { A.manta.jalar(A.def.manta.jala, A.def.manta.tira); A.toque = T + 0.3; return "destapa"; }
    if (T - A.toque < 0.7) return null;
    A.toque = T;
    if (id === "microscopio") { A.viva.de = A.viva.a || 0; A.viva.a = A.viva.de + 1; A.viva.t = T + 0.25; }
    if (id === "mechero") A.viva.azul = !A.viva.azul;
    if (id === "probeta") A.viva.sube = T + 0.2;
    if (id === "estereoscopio") A.viva.t = T + 0.3;
    return "brinca";
  }
  medir();
  return {
    cruzar, volver, cruce, cargar, avanzar, dibujar, medir, lugares, lugaresSalon, tocar, afinar, puntero, Q, R, E, C, actores, flama: flama.malla, viaje, cargarSalon,
    /** Va directo, sin animar: para «reducir movimiento» y para las pruebas. */
    saltar(p) { viaje.meta = p; viaje.p = salon ? p : 0; viaje.v = 0; acomodar(true); },
    get salon() { return salon; },
    get T() { return T; },
    /** La portada ya armada, para quien regresa: salta la entrada y solo deja caer las mantas (y que la ráfaga se lleve la de la maqueta). */
    armar() { T = Math.max(T, REPOSO - 2.6); while (T < REPOSO) avanzar(1 / 30); },
    terminar() { while (T < REPOSO) avanzar(1 / 30); },             // con «reducir movimiento»: directo al final
  };
}

// polvo de luz: motas lentas que suben; dan profundidad y aire
function crearPolvo(E) {
  const N = 26, p = new Float32Array(N * 3), g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ map: halo(), color: "#cfe0ff", size: 0.02, transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending }));
  m.frustumCulled = false; E.add(m); let empuje = 0;
  return (t, rafaga, cuanto) => {
    m.visible = cuanto > 0.01; m.material.opacity = 0.32 * cuanto; if (!m.visible) return;
    empuje += rafaga * 0.004;
    for (let i = 0; i < N; i++) {
      const v = 0.008 + 0.012 * azar(i), y = (azar(i + 40) + t * v) % 1;
      p[i * 3] = ((azar(i + 80) + empuje + 0.03 * ruido(t * 0.12, i)) % 1) * 1.7 - 0.85; p[i * 3 + 1] = -0.35 + y * 1.1; p[i * 3 + 2] = -0.5 + azar(i + 120) * 1.0;
    }
    g.attributes.position.needsUpdate = true;
  };
}
