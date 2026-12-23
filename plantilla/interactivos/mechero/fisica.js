// Física visible (17 dic, regla de Gato: «todo lo que en la vida real se ve, se oye o se siente, se nota en la pieza»).
// Cómo se ve cada fenómeno real, con sus fuentes: docs/carriles/C.md, «Encargo (17 dic)». Aquí solo se DIBUJA: cada objeto
// guarda su temperatura (o lo que haga falta) como estado en su módulo, y esto lee ese número cada cuadro.
//
//   brilloCalor(T, color) → k (0 apagado … 1 pleno) y deja en `color` el color de incandescencia (escala Chapman/Stirling)
//   crearTemblor(renderer, dibujar) → { fuente(id), firme(objeto), pintar(escena, camara), activo, hay() }
//       el aire que tiembla sobre lo caliente: pintar() reemplaza a renderer.render. Sin nada caliente pinta directo; con algo
//       caliente pinta la escena en una textura, la pasa a la pantalla y vuelve a pintar SOLO dentro de unas columnas
//       verticales (una por fuente) con un corrimiento ondulado. fuente(id).poner({ base, alto, ancho, fuerza })
//       (antes copiaba la pantalla con copyFramebufferToTexture: en Chrome el lienzo a veces se presentaba vacío, 17 dic)
//   crearHumo({ escena, n, color, opacidad, crece }) → { emitir(p, opts), paso(dt), vivas, max }
//       partículas suaves que suben (humo del cerillo, humo oscuro de la flama amarilla, vapor del tubo)
//   texturaGotas() → la textura de gotitas del vidrio empañado (sin lienzo 2D: un DataTexture)
import * as THREE from "three";

// ---------------------------------------------------------------- metal al rojo (Wikipedia «Red heat», «Draper point»)
// nada abajo de 525 °C; rojo apagado ≈ 600–700, rojo oscuro 700–815, cereza 815–980, naranja 980–1090, amarillo
// 1090–1260, blanco arriba de 1300
const ESCALA = [[525, 0x2a0300], [620, 0x6a0a00], [720, 0x9c1200], [830, 0xc8200a], [950, 0xf04a10], [1050, 0xff7a1c], [1150, 0xffa83a], [1280, 0xffdc80], [1400, 0xfff4d8]];
const cA = new THREE.Color(), cB = new THREE.Color();
export function brilloCalor(T, color) {
  if (!(T > ESCALA[0][0])) { color?.setHex(ESCALA[0][1]); return 0; }
  let i = 1; while (i < ESCALA.length - 1 && T > ESCALA[i][0]) i++;
  const [t0, h0] = ESCALA[i - 1], [t1, h1] = ESCALA[i], u = Math.min(1, Math.max(0, (T - t0) / (t1 - t0)));
  color?.copy(cA.setHex(h0)).lerp(cB.setHex(h1), u);
  // apenas visible en el punto de Draper, pleno hacia el cereza
  const k = Math.min(1, (T - 525) / 400);
  return k * k * (3 - 2 * k);
}

// ---------------------------------------------------------------- el aire que tiembla (Wikipedia «Heat haze»)
const VERT_T = /* glsl */`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
// la columna: el corrimiento crece al subir (la pluma sube lisa y luego se rompe) y se apaga en las orillas y arriba
const FRAG_T = /* glsl */`
uniform sampler2D uTex, uFirme; uniform vec2 uRes; uniform float uT, uFuerza;
varying vec2 vUv;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float lado = sin(3.14159 * vUv.x);
  float alto = smoothstep(0.0, 0.18, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
  float a = uFuerza * lado * lado * alto;
  float y = vUv.y * 9.0 - uT * 5.5;
  vec2 d = vec2(sin(y * 2.3 + vUv.x * 7.0) + 0.6 * sin(y * 5.1 - vUv.x * 3.0), 0.5 * cos(y * 3.7 + vUv.x * 5.0));
  // 18 dic (Gato: «demasiado fuerte, el tubo se ve doblado»): ≈ 1.1 px en un cel de 900 px de alto (antes 2.5), y lo que se
  // sostiene no se deforma: ni sus pixeles se corren ni se traen pixeles suyos a los de junto (uFirme: su silueta)
  vec2 o = d * a * 1.1 * (uRes.y / 900.0) / uRes;
  float firme = max(texture2D(uFirme, uv).r, texture2D(uFirme, uv + o).r);
  gl_FragColor = texture2D(uTex, uv + o * (1.0 - smoothstep(0.0, 0.5, firme)));
}`;
// pasar la textura a la pantalla tal cual (ya guarda sRGB, como la pantalla)
const FRAG_COPIA = /* glsl */`
uniform sampler2D uTex; varying vec2 vUv;
void main() { gl_FragColor = texture2D(uTex, vUv); }`;
// dibujar(escena, camara): quién pinta la escena (en el mechero, Tlahcuilo); si no se da, renderer.render
export function crearTemblor(renderer, dibujar = (e, c) => renderer.render(e, c)) {
  const escenaT = new THREE.Scene(), fuentes = new Map(), tam = new THREE.Vector2(), vT = new THREE.Vector3();
  let rt = null, rtF = null, t0 = performance.now();
  // la silueta de lo que se sostiene (capa 1), a media resolución; sin nada firme, una textura negra
  const CAPA_FIRME = 1, matFirme = new THREE.MeshBasicMaterial({ color: 0xffffff }), nada = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); nada.needsUpdate = true;
  let hayFirmes = false;
  const geo = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
  const copia = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: FRAG_COPIA, depthTest: false, depthWrite: false, blending: THREE.NoBlending, uniforms: { uTex: { value: null } } }));
  copia.frustumCulled = false; const escenaC = new THREE.Scene(); escenaC.add(copia);
  const T = {
    activo: true,
    fuente(id) {
      if (fuentes.has(id)) return fuentes.get(id);
      const mat = new THREE.ShaderMaterial({ vertexShader: VERT_T, fragmentShader: FRAG_T, depthTest: false, depthWrite: false, blending: THREE.NoBlending,
        uniforms: { uTex: { value: null }, uFirme: { value: nada }, uRes: { value: new THREE.Vector2(1, 1) }, uT: { value: 0 }, uFuerza: { value: 0 } } });
      const m = new THREE.Mesh(geo, mat); m.visible = false; m.frustumCulled = false; m.name = "temblor_" + id; escenaT.add(m);
      const f = {
        malla: m,
        // base: Vector3 (abajo de la columna), alto y ancho en m, fuerza 0…1 (sale de la temperatura de lo que calienta)
        poner({ base, alto, ancho, fuerza }) {
          m.visible = fuerza > 0.01; if (!m.visible) return;
          m.position.copy(base); m.scale.set(ancho, alto, 1); mat.uniforms.uFuerza.value = Math.min(1, fuerza);
        },
        apagar() { m.visible = false; },
        get fuerza() { return m.visible ? mat.uniforms.uFuerza.value : 0; },
      };
      fuentes.set(id, f); return f;
    },
    // lo que la mano sostiene (tubo, pinzas, cápsula, cerillo, alambre): el aire caliente no lo deforma. Se llama cuando
    // el objeto ya tiene sus contornos; las zonas de toque invisibles no cuentan
    firme(raiz) { raiz?.traverse((o) => { if (o.isMesh && o.material?.visible !== false) { o.layers.enable(CAPA_FIRME); hayFirmes = true; } }); },
    hay() { if (!T.activo) return false; for (const f of fuentes.values()) if (f.malla.visible) return true; return false; },
    // en lugar de renderer.render(escena, camara); devuelve true si pintó el temblor (hay que seguir pintando cuadros)
    pintar(escena, camara, forzar = false) {
      if (!T.hay() && !forzar) { dibujar(escena, camara); return false; }
      renderer.getDrawingBufferSize(tam);
      if (!rt || rt.width !== tam.x || rt.height !== tam.y) {
        rt?.dispose();
        rt = new THREE.WebGLRenderTarget(tam.x, tam.y, { samples: renderer.getContext().getContextAttributes().antialias ? 4 : 0 });
        // que la escena salga igual que en la pantalla: los sombreadores escriben sRGB y lo traslúcido (flama, humo) se mezcla en
        // sRGB. three solo lo hace con destinos XR (isXRRenderTarget: aquí solo cambia el espacio de salida; sin tone mapping);
        // RGBA8 crudo para que la GPU no vuelva a codificar. Comparado píxel a píxel con renderer.render: docs/carriles/C.md
        rt.isXRRenderTarget = true; rt.texture.colorSpace = THREE.SRGBColorSpace; rt.texture.internalFormat = "RGBA8";
      }
      renderer.setRenderTarget(rt); dibujar(escena, camara); renderer.setRenderTarget(null);
      const tex = rt.texture; copia.material.uniforms.uTex.value = tex;
      renderer.render(escenaC, camara);   // limpia y pasa la escena a la pantalla
      if (!T.hay()) return false;
      let firme = nada;
      if (hayFirmes) {
        const ax = Math.ceil(tam.x / 2), ay = Math.ceil(tam.y / 2);
        if (!rtF || rtF.width !== ax || rtF.height !== ay) { rtF?.dispose(); rtF = new THREE.WebGLRenderTarget(ax, ay); }
        const fondo = escena.background, om = escena.overrideMaterial, capas = camara.layers.mask;
        escena.background = null; escena.overrideMaterial = matFirme; camara.layers.set(CAPA_FIRME);
        renderer.setRenderTarget(rtF); renderer.clear(); renderer.render(escena, camara); renderer.setRenderTarget(null);
        escena.background = fondo; escena.overrideMaterial = om; camara.layers.mask = capas;
        firme = rtF.texture;
      }
      const t = (performance.now() - t0) / 1000;
      camara.getWorldPosition(vT);
      for (const f of fuentes.values()) {
        if (!f.malla.visible) continue;
        const u = f.malla.material.uniforms; u.uTex.value = tex; u.uFirme.value = firme; u.uRes.value.copy(tam); u.uT.value = t;
        f.malla.rotation.set(0, Math.atan2(vT.x - f.malla.position.x, vT.z - f.malla.position.z), 0);   // da la cara a quien mira
      }
      const auto = renderer.autoClear; renderer.autoClear = false;
      renderer.render(escenaT, camara);
      renderer.autoClear = auto;
      return true;
    },
  };
  return T;
}

// ---------------------------------------------------------------- humo y vapor
const VERT_H = /* glsl */`
attribute float aEdad; attribute float aTam;
uniform float uEscala;
varying float vEdad;
void main() {
  vEdad = aEdad;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aTam * uEscala / -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
const FRAG_H = /* glsl */`
uniform vec3 uColor; uniform float uOpacidad;
varying float vEdad;
void main() {
  if (vEdad <= 0.0 || vEdad >= 1.0) discard;
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = (1.0 - smoothstep(0.2, 1.0, r)) * uOpacidad * smoothstep(0.0, 0.12, vEdad) * (1.0 - vEdad);
  gl_FragColor = vec4(uColor, a);
}`;
// n: cuántas partículas a la vez; crece: cuánto se agranda cada una en su vida (el humo se abre al subir)
export function crearHumo({ escena, n = 60, color = "#8a8580", opacidad = 0.5, crece = 3, renderer }) {
  const pos = new Float32Array(n * 3), edad = new Float32Array(n), tamA = new Float32Array(n), vel = new Float32Array(n * 3), vida = new Float32Array(n), tam0 = new Float32Array(n);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("aEdad", new THREE.BufferAttribute(edad, 1)); geo.setAttribute("aTam", new THREE.BufferAttribute(tamA, 1));
  const mat = new THREE.ShaderMaterial({ vertexShader: VERT_H, fragmentShader: FRAG_H, transparent: true, depthWrite: false,
    uniforms: { uColor: { value: new THREE.Color(color) }, uOpacidad: { value: opacidad }, uEscala: { value: 1 } } });
  const P = new THREE.Points(geo, mat); P.frustumCulled = false; P.raycast = () => {}; P.visible = false; P.renderOrder = 3; P.name = "humo";
  escena.add(P);
  let sig = 0, debe = 0;
  const H = {
    puntos: P, vivas: 0, max: n,
    // p: de dónde sale; v: velocidad (m/s); tam: diámetro al nacer (m); vida: s; dispersa: cuánto se abre a los lados
    emitir(p, { v = [0, 0.05, 0], tam = 0.006, vidaS = 1.6, dispersa = 0.01 } = {}) {
      const i = sig; sig = (sig + 1) % Math.max(1, H.max);
      pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
      vel[i * 3] = v[0] + (Math.random() - 0.5) * dispersa; vel[i * 3 + 1] = v[1] * (0.8 + Math.random() * 0.4); vel[i * 3 + 2] = v[2] + (Math.random() - 0.5) * dispersa;
      edad[i] = 0.0001; vida[i] = vidaS * (0.8 + Math.random() * 0.4); tam0[i] = tam * (0.8 + Math.random() * 0.4);
      P.visible = true;
    },
    // tantas por segundo (acumula la fracción entre cuadros)
    soltar(p, porS, dt, opts) { debe += porS * dt; while (debe >= 1) { debe--; H.emitir(p, opts); } },
    paso(dt) {
      if (!P.visible) return false;
      let vivas = 0;
      for (let i = 0; i < n; i++) {
        if (!(edad[i] > 0)) continue;
        edad[i] += dt / vida[i]; if (edad[i] >= 1) { edad[i] = 0; continue; }
        vivas++;
        // sube y se frena; un poco de vaivén (la pluma se rompe)
        vel[i * 3] += Math.sin(edad[i] * 9 + i) * 0.006 * dt; vel[i * 3 + 2] += Math.cos(edad[i] * 7 + i * 1.3) * 0.006 * dt;
        for (let k = 0; k < 3; k++) { vel[i * 3 + k] *= 1 - 0.6 * dt; pos[i * 3 + k] += vel[i * 3 + k] * dt; }
        tamA[i] = tam0[i] * (1 + crece * edad[i]);
      }
      geo.attributes.position.needsUpdate = true; geo.attributes.aEdad.needsUpdate = true; geo.attributes.aTam.needsUpdate = true;
      if (renderer) { const h = renderer.domElement.height || 1; mat.uniforms.uEscala.value = h / (2 * Math.tan(THREE.MathUtils.degToRad(15))); }
      H.vivas = vivas; if (!vivas) P.visible = false;
      return true;
    },
  };
  return H;
}

// ---------------------------------------------------------------- gotitas del vidrio empañado (64 × 64, blanco con alfa)
let gotas = null;
export function texturaGotas() {
  if (gotas) return gotas;
  const N = 64, d = new Uint8Array(N * N * 4);
  let s = 7; const azar = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < N * N; i++) { d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = 255; d[i * 4 + 3] = 30; }    // la neblina fina
  for (let g = 0; g < 70; g++) {                                                                            // y las gotitas
    const cx = azar() * N, cy = azar() * N, r = 0.8 + azar() * 1.8;
    for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) {
      const dd = Math.hypot(x - cx, y - cy); if (dd > r) continue;
      const k = (((y % N) + N) % N) * N + (((x % N) + N) % N);
      d[k * 4 + 3] = Math.max(d[k * 4 + 3], Math.round(255 * (0.55 + 0.45 * (1 - dd / r))));
    }
  }
  gotas = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); gotas.wrapS = gotas.wrapT = THREE.RepeatWrapping; gotas.needsUpdate = true;
  return gotas;
}
