// Escenario «laboratorio oscuro»: la mesa de la portada, de noche, con una lámpara colgada que se lleva a donde se toca.
// Lo usa cualquier pieza sin copiar código (uso-minimo.html):
//   const L = await crearEscenario({ R, E, C });               // R renderer, E escena, C cámara de three.js
//   E.add(L.vestir(gltf.scene)); gltf.scene.position.set(0, L.mesa.y, L.mesa.z);
//   L.lampara.color("#ffffff"); L.lampara.ir(x, z);            // la lámpara cuelga de verdad: se mece al moverla
//   L.lampara.encender(false); const f = L.brillo(); f.poner({ x, y, z }, "#ff9a3c", 0.8);   // la luz la da el fenómeno
//   L.encuadrar({ ancho: 0.8, alto: 0.6 }, { x, y, w, h });    // qué debe caber y en qué pedazo de la pantalla
//   L.avanzar(dt);                                             // cada cuadro
// La luz de color multiplica al color de cada cosa, canal por canal. shortcut: tres canales, no el espectro; cambiarlo cuando Ollin tenga óptica.
import * as THREE from "three";
import { contornoTinta, halo } from "../kit/npr.js";
import { crearCuarto, MESA } from "../../pagina/cuarto.js";
import { suave, limitar, ruido, azar } from "../../pagina/ritmo.js";

const Z = 1.34, CUERDA = 0.62, ALTO = 0.6, ABRE = 0.36, G = 9.81, V = (x, y, z) => new THREE.Vector3(x, y, z);
const MAPAS = ["frente", "luz", "sol", "cielo", "arboles", "patio"];
const VS = /* glsl */`varying vec3 vN, vP; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }`;
// vidrio en lo oscuro: casi solo se le ven las orillas y el brillo de la lámpara, del color de la lámpara
const FS_VIDRIO = /* glsl */`uniform vec3 uLampara, uColor; uniform float uAmbiente, uAbre; varying vec3 vN, vP;
void main() { vec3 v = normalize(cameraPosition - vP), l = normalize(uLampara - vP), n = normalize(vN); if (!gl_FrontFacing) n = -n; float orilla = pow(1.0 - abs(dot(n, v)), 2.2), brillo = step(0.965, dot(n, normalize(l + v))), cerca = smoothstep(0.36 * uAbre, 0.12 * uAbre, length((vP - uLampara).xz));
  vec3 c = uColor * cerca * (orilla * 0.55 + brillo * 0.8) + vec3(0.35, 0.5, 0.75) * uAmbiente * orilla; gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
}`;
const FS_HAZ = /* glsl */`uniform vec3 uColor; uniform float uFuerza; varying vec3 vN, vP; varying float vA; void main() { vec3 v = normalize(cameraPosition - vP); float a = pow(abs(dot(normalize(vN), v)), 1.6) * vA * vA * uFuerza; gl_FragColor = vec4(uColor * a, 1.0);
#include <colorspace_fragment>
}`;

/** calidad: "ligera" quita el polvo y usa sombras más chicas · quieto: movimiento reducido, nada se mece · noche: cuánto se adivina el cuarto, de 0 a 1 */
export async function crearEscenario({ R, E, C, calidad = "alta", quieto = false, noche = 0.035 }) {
  const ligera = calidad === "ligera", carga = new THREE.TextureLoader(), tinta = { value: new THREE.Color("#04060a") }, perfil = { id: "oscuro", tinta, vela: { value: new THREE.Vector2(1, 1) } };
  const mapas = Object.fromEntries(await Promise.all(MAPAS.map(async (n) => { const t = await carga.loadAsync(new URL(`../../pagina/horneado/${n}.webp`, import.meta.url).href); t.flipY = false; if (n !== "sol") t.colorSpace = THREE.SRGBColorSpace; return [n, t]; })));
  const cuarto = crearCuarto({ tinta: { value: new THREE.Color("#04060a") }, mapas }); for (const o of cuarto.enseres) o.visible = false; cuarto.prender([noche, noche, noche, noche], 0); E.add(cuarto.grupo); E.background = new THREE.Color("#04070d");
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;

  const pasos = new THREE.DataTexture(new Uint8Array([0, 0, 0, 26, 120, 185, 235, 255]), 8, 1, THREE.RedFormat); pasos.needsUpdate = true;      // la luz cae en escalones, como en la portada
  const tapa = new THREE.Mesh(new THREE.BoxGeometry(1.786, 0.006, 0.946).translate(0, MESA + 0.003, Z), new THREE.MeshStandardMaterial({ color: "#5d6c86", roughness: 0.62, metalness: 0 })); tapa.receiveShadow = true; E.add(tapa);
  const y = MESA + 0.006;

  // ---- la lámpara: pantalla de metal, foco y cordón
  const uA = { value: 1 }, uL = { value: V(0, y + ALTO, Z) }, uC = { value: new THREE.Color() }, lampara = new THREE.Group(), cuerpo = new THREE.Group(), ancla = V(0, y + ALTO + CUERDA, Z), va = V(0, 0, 0), meta = V(0, 0, Z), giro = { x: 0, z: 0, vx: 0, vz: 0 }; lampara.add(cuerpo); lampara.position.copy(ancla); E.add(lampara);
  const metal = new THREE.MeshToonMaterial({ color: "#33506e", gradientMap: pasos, side: THREE.DoubleSide }), foco = new THREE.MeshBasicMaterial({ color: "#fff" });
  const pantalla = new THREE.Mesh(new THREE.LatheGeometry([[0.012, 0.075], [0.026, 0.072], [0.034, 0.05], [0.086, 0.006], [0.09, 0]].map((p) => new THREE.Vector2(...p)), 28), metal), bola = new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 10).translate(0, 0.012, 0), foco), cordon = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, CUERDA - 0.07, 6).translate(0, 0.075 + (CUERDA - 0.07) / 2, 0), new THREE.MeshToonMaterial({ color: "#26303f", gradientMap: pasos }));
  contornoTinta(pantalla, 0.0014, perfil); for (const m of [pantalla, bola, cordon]) { m.position.y = -CUERDA; cuerpo.add(m); }
  const luz = new THREE.SpotLight("#fff", 0, 0, ABRE, 0.55, 0); luz.castShadow = true; luz.shadow.mapSize.setScalar(ligera ? 512 : 1024); luz.shadow.camera.near = 0.1; luz.shadow.camera.far = 1.2; luz.shadow.bias = -0.0008; luz.shadow.normalBias = 0.004; luz.shadow.radius = 3; E.add(luz, luz.target);
  const rebote = new THREE.PointLight("#fff", 0, 0.42, 1.4); E.add(rebote);      // la mesa regresa un poco de esa luz hacia arriba
  const alto = ALTO + 0.02, haz = new THREE.Mesh(new THREE.CylinderGeometry(0.07, Math.tan(ABRE) * alto, alto, 40, 1, true).translate(0, -alto / 2, 0), new THREE.ShaderMaterial({ vertexShader: VS.replace("void main() {", "varying float vA; uniform float uAbre; void main() { vA = uv.y;").replace("vec4(position, 1.0)", "vec4(position * vec3(mix(uAbre, 1.0, uv.y), 1.0, mix(uAbre, 1.0, uv.y)), 1.0)"), fragmentShader: FS_HAZ, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uColor: uC, uFuerza: { value: 0 }, uAbre: uA } })); haz.position.y = -CUERDA; haz.raycast = () => {}; cuerpo.add(haz);
  const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); aura.scale.setScalar(0.34); aura.position.y = -CUERDA + 0.01; cuerpo.add(aura);
  let prendida = 1, meta1 = 1, abre = ABRE, abreMeta = ABRE, tono = new THREE.Color("#fff"), tonoMeta = tono.clone(), vida = 0; const tintes = [], brillos = [];

  // ---- polvo: solo se ve dentro del haz
  const N = ligera ? 0 : 70, polvo = N && new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3)).setAttribute("color", new THREE.BufferAttribute(new Float32Array(N * 3), 3)), new THREE.PointsMaterial({ size: 0.0045, vertexColors: true, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending })); if (polvo) { polvo.frustumCulled = false; E.add(polvo); }
  const mira = V(0, -1, 0), q = V(0, 0, 0), c = new THREE.Color();
  /** Cuánta luz de la lámpara llega a un punto, de 0 a 1. */
  function llega(p) { q.copy(p).sub(luz.position); const d = q.length() || 1; return suave((q.dot(mira) / d - Math.cos(abre)) / (Math.cos(abre * 0.55) - Math.cos(abre))) * prendida; }

  const L = {
    mesa: { y, z: Z, x: [-0.8, 0.8], fondo: [0.95, 1.72] }, cuarto,
    /** Le pone a un modelo la luz de este lugar. liquido: color de lo que se llame «agua…» en el modelo; ese líquido brilla y tiñe la mesa cuando le da la luz. */
    vestir(raiz, { liquido = null, tinta: grosor = 0.0011 } = {}) {
      const mallas = []; raiz.traverse((o) => { if (o.isMesh) mallas.push(o); }); const suyos = [];
      for (const m of mallas) {
        const viejo = m.material, agua = /^agua|liquido/.test(viejo.name);
        if (viejo.transparent && !agua) { m.material = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS_VIDRIO, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uLampara: uL, uColor: uC, uAmbiente: { value: 0.035 }, uAbre: uA } }); m.renderOrder = 4; continue; }
        m.material = new THREE.MeshToonMaterial({ color: agua && liquido ? liquido : viejo.color, gradientMap: pasos }); m.castShadow = m.receiveShadow = true; if (agua && liquido) { m.receiveShadow = false; suyos.push(m); } m.geometry.computeBoundingSphere(); if (!agua && m.geometry.boundingSphere.radius > 0.006) contornoTinta(m, grosor, perfil);
      }
      if (suyos.length) { const mancha = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: halo(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); mancha.renderOrder = 2; E.add(mancha); tintes.push({ raiz, suyos, color: new THREE.Color(liquido), mancha }); }
      return raiz;
    },
    lampara: {
      /** Qué tan ancho es el cono, en radianes desde su eje (0.36 alumbra un solo objeto; 0.78, tres). */
      abrir(a = ABRE, ya = false) { abreMeta = a; if (ya || quieto) abre = a; },
      get x() { return ancla.x; }, get z() { return ancla.z; }, get prendida() { return meta1 > 0; }, llega,
      ir(x, z, ya = false) { meta.set(limitar(x, -0.72, 0.72), 0, limitar(z, 1.02, 1.62)); if (ya || quieto) { ancla.x = meta.x; ancla.z = meta.z; va.set(0, 0, 0); } },
      color(x, ya = false) { tonoMeta.set(x); if (ya || quieto) tono.copy(tonoMeta); }, encender(si, ya = false) { meta1 = si ? 1 : 0; if (ya || quieto) prendida = meta1; },
      empujar(x, z = 0) { if (!quieto) { giro.vz += x; giro.vx += z; } }, objeto: lampara,
    },
    /** Otra luz, la del fenómeno: una flama, un foco. Alumbra a los modelos y a la mesa, sin sombra. */
    brillo() { const p = new THREE.PointLight("#fff", 0, 1.6, 1.2), s = new THREE.Sprite(aura.material.clone()); E.add(p, s); brillos.push(p); return { poner(d, color, fuerza) { p.position.set(d.x, d.y, d.z + 0.03); s.position.copy(d); p.color.set(color); s.material.color.set(color).multiplyScalar(0.5); p.intensity = fuerza * 1.1; s.scale.setScalar(0.42 * fuerza); s.visible = fuerza > 0.01; } }; },
    /** Un punto de la pantalla (0 a 1) → dónde cae en la mesa, o a «alto» metros sobre ella (para tocar un objeto y no lo que tiene atrás). */
    enMesa(u, v, sobre = 0) { const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(u * 2 - 1, 1 - v * 2), C); const p = r.ray.intersectPlane(new THREE.Plane(V(0, 1, 0), -y - sobre), V(0, 0, 0)); return p || r.ray.at(3, V(0, 0, 0)); },
    /** Pone la cámara para que quepa ancho × alto (metros, sobre la mesa) en el pedazo libre de la pantalla. */
    encuadrar({ ancho = 0.8, alto: h = 0.62, x = 0, sube = 0.26, desde = 0.3, lado = 0 }, libre = { x: 0, y: 0, w: innerWidth, h: innerHeight }) {
      const f = Math.tan(THREE.MathUtils.degToRad(12)), d = Math.max(h / 2 / f, ancho / 2 / (f * libre.w / libre.h)); C.fov = 24; C.aspect = libre.w / libre.h; C.near = Math.max(0.05, d * 0.12); C.far = d + 9;
      C.position.set(x + Math.sin(lado) * Math.cos(desde) * d, y + sube + Math.sin(desde) * d, Z + Math.cos(lado) * Math.cos(desde) * d); C.lookAt(x, y + sube, Z); C.setViewOffset(libre.w, libre.h, -libre.x, -libre.y, innerWidth, innerHeight); C.updateMatrixWorld();
    },
    avanzar(dt) {
      vida += dt; prendida += (meta1 - prendida) * (1 - Math.exp(-dt * 16)); tono.lerp(tonoMeta, 1 - Math.exp(-dt * 11)); abre += (abreMeta - abre) * (1 - Math.exp(-dt * 5)); luz.angle = abre; uA.value = Math.tan(abre) / Math.tan(ABRE);
      // el cordón: un péndulo de verdad (largo CUERDA), jalado por lo que se mueve su ancla
      const n = Math.max(1, Math.ceil(dt / 0.008)), h = dt / n; if (!quieto) for (let i = 0; i < n; i++) { const ax = (meta.x - ancla.x) * 34 - va.x * 11.7, az = (meta.z - ancla.z) * 34 - va.z * 11.7; va.x += ax * h; va.z += az * h; ancla.x += va.x * h; ancla.z += va.z * h; giro.vz += (-G / CUERDA * Math.sin(giro.z) - ax / CUERDA * 0.55 - giro.vz * 0.9) * h; giro.vx += (-G / CUERDA * Math.sin(giro.x) + az / CUERDA * 0.55 - giro.vx * 0.9) * h; giro.z += giro.vz * h; giro.x += giro.vx * h; }
      const s = quieto ? 0 : 0.006 * ruido(vida * 0.5, 3); lampara.position.copy(ancla); cuerpo.rotation.set(-giro.x, 0, -(giro.z + s)); lampara.updateMatrixWorld(true); mira.set(0, -1, 0).applyQuaternion(cuerpo.quaternion); uL.value.set(0, -CUERDA + 0.02, 0).applyMatrix4(cuerpo.matrixWorld);
      luz.position.copy(uL.value); luz.target.position.copy(uL.value).add(mira); luz.color.copy(tono); luz.intensity = 3.8 * prendida; uC.value.copy(tono).multiplyScalar(prendida); haz.material.uniforms.uFuerza.value = 0.13; haz.visible = prendida > 0.01; foco.color.copy(tono).lerp(c.set("#fff"), 0.55).multiplyScalar(0.1 + 0.9 * prendida); aura.material.color.copy(tono).multiplyScalar(0.55 * prendida);
      const t = ALTO / -mira.y; rebote.position.copy(uL.value).addScaledVector(mira, t * 0.86); rebote.color.copy(tono); rebote.intensity = 0.07 * prendida;
      for (const T of tintes) { q.setFromMatrixPosition(T.raiz.matrixWorld); const p = q.clone().setY(y + 0.06), k = llega(p); c.copy(T.color).multiply(tono); for (const m of T.suyos) { m.material.emissive.copy(c); m.material.emissiveIntensity = 0.5 * k; } const dx = p.x - uL.value.x, dz = p.z - uL.value.z, r = 0.24; T.mancha.position.set(p.x + dx * 0.34, y + 0.0014, p.z + dz * 0.34); T.mancha.scale.set(r + Math.abs(dx) * 0.7, 1, r + Math.abs(dz) * 0.7); T.mancha.material.color.copy(c); T.mancha.material.opacity = 0.62 * k; T.mancha.visible = k > 0.01; }
      if (polvo) { const P = polvo.geometry.attributes.position, K = polvo.geometry.attributes.color, p = V(0, 0, 0); for (let i = 0; i < N; i++) { p.set((azar(i) - 0.5) * 1.5 + 0.05 * ruido(vida * 0.12, i), y + ((azar(i + 99) + vida * 0.006 * (0.5 + azar(i + 7))) % 1) * ALTO, 1 + azar(i + 44) * 0.7 + 0.05 * ruido(vida * 0.1, i + 60)); const k = llega(p) * (0.35 + 0.65 * azar(i + 13)); P.setXYZ(i, p.x, p.y, p.z); K.setXYZ(i, tono.r * k, tono.g * k, tono.b * k); } P.needsUpdate = K.needsUpdate = true; }
      cuarto.avanzar(quieto ? 0 : dt, vida);
    },
  };
  L.avanzar(0); return L;
}
