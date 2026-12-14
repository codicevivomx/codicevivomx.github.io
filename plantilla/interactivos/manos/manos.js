// La mano holograma (carril C, 15 dic; prototipo en el mechero y la piseta de la separación). Una mano 3D casi
// transparente: solo los bordes brillan en azul (fresnel), con líneas tenues de escáner que bajan. Al aparecer se dibuja
// de la muñeca a las puntas (0.25 s); al soltar se deshace en partículas azules que suben y se apagan. Acompaña al
// gesto del alumno (no lo hace por él): la página la pone en la pieza que se está moviendo y le dice qué tan bien va.
//
// Modelo: plantilla/modelos/manos/fuentes/mano.py → manos/mano.glb (16 KB): una mano derecha con 4 poses (shape keys)
// y, por pose, el punto de agarre (extras cv_<pose>, en el sistema de la mano: muñeca en el origen, dedos hacia +Y,
// palma hacia −Z, pulgar hacia +X).
//
//   import { crearManos } from "../manos/manos.js";
//   const MANO = crearManos({ escena, renderer, cargador, url: "../manos/mano.glb", particulas: 120 });
//   MANO.cargar();                         // después del arranque (no pesa en el arranque); mostrar() también la carga
//   MANO.mostrar("pellizcar")              // aparece (o cambia de pose); peso 0…1 con MANO.pose(nombre, peso)
//   MANO.colocar(punto, quaternion)        // el punto de agarre de la pose queda en `punto` (mundo)
//   MANO.intensidad(0…1) · MANO.destello() (al lograrlo) · MANO.parpadeo() (algo se encontró)
//   MANO.orientar(camara, giro) → quaternion: llega de abajo a la derecha de la pantalla; giro (rad) la rota de frente
//   MANO.dedo(clientX, clientY | null)     // nunca tapa el punto donde está el dedo: ahí se vuelve transparente
//   MANO.soltar()                          // se deshace en partículas
//   MANO.demo({ pose, ms, cuadro(k) })     // la mano hace sola la acción una vez (Guíame); cuadro(k) la coloca, k 0…1
//   MANO.paso(dt) en el ciclo → true si hay que dibujar · MANO.encendida / MANO.encender(v) (interruptor de «Calidad»)
//
// Lo que nunca hace: tapar el dedo, cambiar el estado de la pieza, usar la fuerza del toque.
// shortcut: vive en interactivos/manos/ porque kit/ es del carril A; pedido a A en docs/carriles/C.md para moverla al kit.
import * as THREE from "three";

const CLAVE = "cv-manos";            // localStorage: "0" apagada
const leerEncendida = () => { try { if (/[?&]manos=0\b/.test(location.search)) return false; return localStorage.getItem(CLAVE) !== "0"; } catch { return true; } };

const VERT = /* glsl */`
#include <common>
#include <morphtarget_pars_vertex>
varying vec3 vN; varying vec3 vPV; varying vec3 vLoc;
void main() {
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <begin_vertex>
  #include <morphtarget_vertex>
  vLoc = (uMano * vec4(transformed, 1.0)).xyz;
  vN = normalize(normalMatrix * objectNormal);
  vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
  vPV = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`.replace("#include <common>", "#include <common>\nuniform mat4 uMano;");
const FRAG = /* glsl */`
uniform float uT, uInt, uAparece, uDestello, uVida, uParpadeo, uHueco;
uniform vec2 uDedo; uniform vec3 uAzul, uClaro;
varying vec3 vN; varying vec3 vPV; varying vec3 vLoc;
void main() {
  float f = pow(1.0 - abs(dot(normalize(vN), normalize(-vPV))), 2.0);
  float esc = smoothstep(0.9, 1.0, 0.5 + 0.5 * sin(vLoc.y * 260.0 + uT * 4.0));      // líneas de escáner que bajan
  float frente = uAparece * 0.30 - 0.07;                                              // se dibuja de la muñeca a las puntas
  float dib = smoothstep(frente, frente - 0.015, vLoc.y);
  float borde = smoothstep(0.012, 0.0, abs(vLoc.y - frente)) * (1.0 - step(0.999, uAparece));
  float k = (0.45 + 0.55 * uInt + uDestello) * mix(1.0, 0.25 + 0.75 * step(0.5, fract(uT * 14.0)), uParpadeo);
  float a = (0.03 + 0.9 * f + 0.22 * esc + borde) * k * dib * uVida;
  a *= smoothstep(uHueco * 0.6, uHueco, distance(gl_FragCoord.xy, uDedo));         // nunca tapa el dedo
  vec3 c = mix(uAzul, uClaro, clamp(f * 0.6 + uDestello + borde, 0.0, 1.0)) * (0.7 + 0.8 * uInt);
  gl_FragColor = vec4(c, clamp(a, 0.0, 1.0));                                         // aditiva: el alfa también suma (lienzo transparente)
}`;

export function crearManos({ escena, renderer, cargador, url, particulas = 120, escala = 1 } = {}) {
  const U = {
    uT: { value: 0 }, uInt: { value: 0.5 }, uAparece: { value: 0 }, uDestello: { value: 0 }, uVida: { value: 1 }, uParpadeo: { value: 0 },
    uHueco: { value: 0 }, uDedo: { value: new THREE.Vector2(-1e4, -1e4) }, uMano: { value: new THREE.Matrix4() },
    uAzul: { value: new THREE.Color("#3fb6ff") }, uClaro: { value: new THREE.Color("#d6f3ff") },
  };
  const mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, side: THREE.FrontSide });
  const raiz = new THREE.Group(); raiz.name = "mano_holograma"; raiz.visible = false; raiz.scale.setScalar(escala);
  const M = { lista: false, visible: false, encendida: leerEncendida(), poseActual: null, cargar, mostrar, pose, colocar, intensidad,
    destello, parpadeo, dedo, soltar, demo, cortarDemo, paso, encender, agarre, orientar, raiz, enDemo: () => !!dem,
    // para pruebas: lo que se ve de la mano
    estado: () => ({ lista: M.lista, visible: M.visible, encendida: M.encendida, pose: M.poseActual, peso: +(metas[M.poseActual] || 0).toFixed(2), fase, demo: !!dem, int: +U.uInt.value.toFixed(2),
      meta: metaInt, destello: +U.uDestello.value.toFixed(2), destellos, parpadeo: U.uParpadeo.value, chispas: chispas.visible, dedo: U.uDedo.value.toArray(), hueco: U.uHueco.value,
      pos: raiz.position.toArray() }) };
  let malla = null, nodo = null, cargando = null, quiere = null, fase = "oculta", tFase = 0, metaInt = 0.5, tParpadeo = 0, dem = null;
  const agarres = {}, pesos = {}, metas = {};

  function cargar() {
    if (cargando) return cargando;
    cargando = new Promise((ok) => cargador.load(url, (g) => {
      g.scene.traverse((o) => { if (o.isMesh) malla = o; if (o.name === "mano") nodo = o; });
      if (!malla) { ok(false); return; }
      for (const [k, v] of Object.entries(nodo?.userData || {})) if (k.startsWith("cv_")) agarres[k.slice(3)] = new THREE.Vector3(...v);
      malla.material = mat; malla.frustumCulled = false; malla.renderOrder = 20;
      for (const n of Object.keys(malla.morphTargetDictionary || {})) { pesos[n] = 0; metas[n] = 0; }
      raiz.add(g.scene); escena.add(raiz); escena.add(chispas);
      M.lista = true;
      if (quiere) { const q = quiere; quiere = null; mostrar(q.pose, q.peso); }
      ok(true);
    }, undefined, () => ok(false)));
    return cargando;
  }
  function pose(nombre, peso = 1) {
    M.poseActual = nombre;
    for (const n of Object.keys(metas)) metas[n] = n === nombre ? peso : 0;
  }
  function mostrar(nombre, peso = 1) {
    if (!M.encendida) return;
    if (!M.lista) { quiere = { pose: nombre, peso }; cargar(); return; }
    pose(nombre, peso);
    if (fase === "oculta" || fase === "deshace") {
      for (const n of Object.keys(metas)) pesos[n] = metas[n];           // aparece ya en su pose
      fase = "aparece"; tFase = 0; U.uAparece.value = 0; U.uVida.value = 1; U.uDestello.value = 0;
    }
    raiz.visible = true; M.visible = true;
  }
  // el punto de agarre de la pose queda en `punto`; la mano gira con `q`
  const vA = new THREE.Vector3();
  function agarre(nombre = M.poseActual) { return agarres[nombre] || vA.set(0, 0.1, -0.05); }
  function colocar(punto, q) {
    if (!M.lista) return;
    if (q) raiz.quaternion.copy(q);
    raiz.position.copy(punto).sub(agarre().clone().multiplyScalar(escala).applyQuaternion(raiz.quaternion));
  }
  // la mano llega desde abajo a la derecha de la pantalla, con el dorso hacia quien mira; `giro` (rad) la rota de frente
  const qO = new THREE.Quaternion(), mO = new THREE.Matrix4(), eX = new THREE.Vector3(), eY = new THREE.Vector3(), eZ = new THREE.Vector3();
  function orientar(camara, giro = 0) {
    camara.updateMatrixWorld(); mO.extractRotation(camara.matrixWorld); mO.extractBasis(eX, eY, eZ);   // derecha, arriba, hacia quien mira
    const a = 0.6 + giro, y = eY.clone().multiplyScalar(Math.cos(a)).addScaledVector(eX, -Math.sin(a));
    const x = y.clone().cross(eZ);
    return qO.setFromRotationMatrix(mO.makeBasis(x, y, eZ));
  }
  function intensidad(v) { metaInt = Math.min(1, Math.max(0, v)); }
  let destellos = 0;
  function destello() { U.uDestello.value = 1; destellos++; }
  function parpadeo(ms = 450) { tParpadeo = ms / 1000; }
  function dedo(x, y) {
    if (x == null) { U.uDedo.value.set(-1e4, -1e4); return; }
    const r = renderer.domElement.getBoundingClientRect(), k = renderer.domElement.width / (r.width || 1);
    U.uDedo.value.set((x - r.left) * k, (r.bottom - y) * k); U.uHueco.value = 36 * k;
  }
  // ---- deshacerse en partículas azules que suben y se apagan
  const N = particulas, posP = new Float32Array(N * 3), velP = new Float32Array(N * 3);
  const geoP = new THREE.BufferGeometry(); geoP.setAttribute("position", new THREE.BufferAttribute(posP, 3));
  const matP = new THREE.PointsMaterial({ color: "#7fd4ff", size: 3, sizeAttenuation: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const chispas = new THREE.Points(geoP, matP); chispas.visible = false; chispas.frustumCulled = false; chispas.renderOrder = 21;
  let vidaP = 0;
  function soltar() {
    if (dem) dem = null;
    if (!M.visible || fase === "deshace") return;
    fase = "deshace"; tFase = 0;
    malla.updateMatrixWorld(true);
    const p = malla.geometry.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < N; i++) {
      malla.getVertexPosition(Math.floor(Math.random() * p.count), v).applyMatrix4(malla.matrixWorld);
      posP.set([v.x, v.y, v.z], i * 3);
      velP.set([(Math.random() - 0.5) * 0.03, 0.04 + Math.random() * 0.06, (Math.random() - 0.5) * 0.03], i * 3);
    }
    geoP.attributes.position.needsUpdate = true; vidaP = 0.9; chispas.visible = true; matP.opacity = 1;
  }
  // ---- la mano hace sola la acción una vez (Guíame)
  function demo({ pose: p, ms = 1800, cuadro }) {
    if (!M.encendida) return;
    dem = { t: 0, ms, cuadro }; mostrar(p);
  }
  function cortarDemo() { if (dem) { dem = null; soltar(); } }
  function encender(v) {
    M.encendida = !!v; try { localStorage.setItem(CLAVE, v ? "1" : "0"); } catch { /* sin almacenamiento */ }
    if (!v) { dem = null; fase = "oculta"; raiz.visible = false; M.visible = false; chispas.visible = false; vidaP = 0; }
  }
  function paso(dt) {
    let sucio = false;
    if (vidaP > 0) {
      vidaP -= dt;
      for (let i = 0; i < N * 3; i += 3) { posP[i] += velP[i] * dt; posP[i + 1] += velP[i + 1] * dt; posP[i + 2] += velP[i + 2] * dt; velP[i + 1] += 0.02 * dt; }
      geoP.attributes.position.needsUpdate = true; matP.opacity = Math.max(0, vidaP / 0.9);
      if (vidaP <= 0) chispas.visible = false;
      sucio = true;
    }
    if (!M.visible) return sucio;
    tFase += dt; U.uT.value += dt;
    if (dem) {
      dem.t += dt * 1000;
      const k = Math.min(1, dem.t / dem.ms);
      try { dem.cuadro(k); } catch (e) { console.warn("manos:", e); }
      if (k >= 1) { dem = null; soltar(); }
    }
    if (fase === "aparece") { U.uAparece.value = Math.min(1, tFase / 0.25); if (tFase >= 0.25) fase = "activa"; }
    if (fase === "deshace") { U.uVida.value = Math.max(0, 1 - tFase / 0.25); if (tFase >= 0.25) { fase = "oculta"; raiz.visible = false; M.visible = false; } }
    U.uInt.value += (metaInt - U.uInt.value) * Math.min(1, dt * 8);
    U.uDestello.value = Math.max(0, U.uDestello.value - dt * 2.5);
    tParpadeo = Math.max(0, tParpadeo - dt); U.uParpadeo.value = tParpadeo > 0 ? 1 : 0;
    if (malla) {
      const inf = malla.morphTargetInfluences, dic = malla.morphTargetDictionary;
      for (const n of Object.keys(metas)) { pesos[n] += (metas[n] - pesos[n]) * Math.min(1, dt * 12); inf[dic[n]] = pesos[n]; }
      // el escáner y el frente que dibuja van en el sistema de la mano (no en el de la malla cuantizada)
      raiz.updateMatrixWorld(true);
      U.uMano.value.copy(raiz.matrixWorld).invert().multiply(malla.matrixWorld);
    }
    return true;
  }
  return M;
}
