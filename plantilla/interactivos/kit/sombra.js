// La sombra suave del instrumento sobre la mesa (Tlahcuilo, los tres niveles). No es un mapa de sombras: es la silueta
// del instrumento vista desde el sol, dibujada en blanco en una textura chica, desenfocada una vez, y pegada en un
// plano a la altura de la mesa que oscurece el papel. Cuesta un plano con una lectura de textura por cuadro; la silueta
// solo se vuelve a dibujar cuando algo del instrumento se movió (lo decide quien la usa: kit/tlahcuilo.js).
// La mesa no existe como objeto (el lienzo es transparente sobre el papel de la página): el plano pinta negro con alfa,
// que sobre el papel da papel × (1 − fuerza), igual que el piso de la hoja de Blender (sombra 0.8).
import * as THREE from "three";

export const CAPA_SOMBRA = 7;       // lo que proyecta sombra lleva esta capa además de la suya
const VS = /* glsl */ `
uniform mat4 uSol; varying vec4 vS;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vS = uSol * w; gl_Position = projectionMatrix * viewMatrix * w; }`;
const FS = /* glsl */ `
uniform sampler2D tSombra; uniform float uFuerza; varying vec4 vS;
void main() {
  vec2 uv = vS.xy * 0.5 + 0.5;
  float orilla = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
  float s = texture2D(tSombra, uv).r * smoothstep(0.0, 0.04, orilla);
  gl_FragColor = vec4(0.0, 0.0, 0.0, s * uFuerza);
}`;
const VS_PLANO = /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const FS_BORROSO = /* glsl */ `
uniform sampler2D tSilueta; uniform vec2 uPx; varying vec2 vUv;
void main() {                       // 5 × 5 a paso de 1.5 texeles (con filtro lineal): unos 8 texeles de orilla suave
  float s = 0.0, n = 0.0;
  for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) {
    float p = (3.0 - abs(float(i))) * (3.0 - abs(float(j)));
    s += texture2D(tSilueta, vUv + vec2(float(i), float(j)) * 1.5 * uPx).r * p; n += p;
  }
  gl_FragColor = vec4(vec3(s / n), 1.0);
}`;

/** @param {{ sol: any, caja: any, piso?: number, fuerza?: number, tam?: number }} op sol: hacia el sol, en el mundo · caja: lo que proyecta (Box3 del mundo) · piso: altura de la mesa; sin él, lo más bajo de la caja */
export function crearSombra(op) {
  const tam = op.tam ?? 256, sol = op.sol.clone().normalize(), caja = op.caja;
  const centro = caja.getCenter(new THREE.Vector3()), radio = caja.getSize(new THREE.Vector3()).length() / 2;
  const camSol = new THREE.OrthographicCamera(-radio, radio, radio, -radio, 0, radio * 4);
  camSol.position.copy(centro).addScaledVector(sol, radio * 2); camSol.lookAt(centro); camSol.updateMatrixWorld();
  camSol.layers.set(CAPA_SOMBRA);
  const uSol = new THREE.Matrix4().multiplyMatrices(camSol.projectionMatrix, camSol.matrixWorldInverse);
  // el plano: la huella de la caja más lo que la sombra se alarga (alto × lo tendido del sol) y un margen para la orilla suave
  const largo = (caja.max.y - caja.min.y) * Math.hypot(sol.x, sol.z) / Math.max(sol.y, 0.2) + radio * 0.1;
  const x0 = caja.min.x - largo, x1 = caja.max.x + largo, z0 = caja.min.z - largo, z1 = caja.max.z + largo, y = op.piso ?? caja.min.y;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute([x0, y, z0, x0, y, z1, x1, y, z1, x1, y, z0], 3));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  const material = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false,
    uniforms: { tSombra: { value: null }, uSol: { value: uSol }, uFuerza: { value: op.fuerza ?? 0.2 } } });
  const malla = new THREE.Mesh(geo, material);
  malla.name = "cv_sombra_mesa"; malla.renderOrder = -10; malla.frustumCulled = false; malla.raycast = () => {}; malla.visible = false;
  const blanco = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const matBorroso = new THREE.ShaderMaterial({ vertexShader: VS_PLANO, fragmentShader: FS_BORROSO, depthTest: false, depthWrite: false,
    uniforms: { tSilueta: { value: null }, uPx: { value: new THREE.Vector2(1 / tam, 1 / tam) } } });
  const lienzo = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), matBorroso), camPlana = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  lienzo.frustumCulled = false;
  /** cada renderer tiene sus texturas (la hoja comparativa dibuja con los suyos) @type {Map<any, { a: any, b: any }>} */
  const texturas = new Map();
  const color = new THREE.Color();
  return {
    malla, material,
    /** Vuelve a dibujar la silueta con este renderer y deja su textura puesta en el plano. */
    actualizar(renderer, escena) {
      let t = texturas.get(renderer);
      if (!t) {
        const hacer = () => new THREE.WebGLRenderTarget(tam, tam, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
        texturas.set(renderer, t = { a: hacer(), b: hacer() });
      }
      const rt = renderer.getRenderTarget(), alfa = renderer.getClearAlpha(), auto = renderer.autoClear, sobre = escena.overrideMaterial, fondo = escena.background, visible = malla.visible;
      renderer.getClearColor(color);
      renderer.autoClear = true; renderer.setClearColor(0x000000, 1);
      escena.overrideMaterial = blanco; escena.background = null; malla.visible = false;
      renderer.setRenderTarget(t.a); renderer.render(escena, camSol);
      escena.overrideMaterial = sobre; escena.background = fondo; malla.visible = visible;
      matBorroso.uniforms.tSilueta.value = t.a.texture;
      renderer.setRenderTarget(t.b); renderer.render(lienzo, camPlana);
      renderer.setRenderTarget(rt); renderer.setClearColor(color, alfa); renderer.autoClear = auto;
      material.uniforms.tSombra.value = t.b.texture; malla.visible = true;
    },
    /** Pone en el plano la textura que ya tiene este renderer (false si todavía no tiene). */
    usar(renderer) { const t = texturas.get(renderer); if (t) material.uniforms.tSombra.value = t.b.texture; return !!t; },
    soltar() { for (const t of texturas.values()) { t.a.dispose(); t.b.dispose(); } texturas.clear(); geo.dispose(); material.dispose(); blanco.dispose(); matBorroso.dispose(); lienzo.geometry.dispose(); malla.removeFromParent(); },
  };
}
