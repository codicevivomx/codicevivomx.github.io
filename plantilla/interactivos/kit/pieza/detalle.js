// Molde · una parte del modelo, de cerca y en un círculo (Gato, 25 dic: el modelo de verdad, no un dibujo). Sirve para lo que se mueve tan poco que de
// lejos no se ve: la aguja de una balanza, la curva del agua, el hilo de un termómetro. Es una segunda cámara con el mismo renderer, el mismo lienzo y la
// misma escena; no abre otro contexto 3D. La pieza solo dice a qué punto mira y con cuánto acercamiento:
//   "cuerpo": { "detalles": { "aguja": { "mira": [x, y, z], "desde": [x, y, z], "radio": 0.0105, "solo": "balanza", "fondo": "#9db6d4" } } }
//     radio: cuánto se ve alrededor de ese punto, en metros · solo: la parte del modelo que se dibuja (lo demás no cuesta) ·
//     niveles: ["alta", "deluxe"] si en ligera no conviene; sin él, los tres
//   propio.js: const a = TL().detalle("aguja", () => ({ x, y, r }));      en px del lienzo, o null si no se ve. Se pregunta antes de cada dibujo
//     a.real: ya está en pantalla. Mientras sea falso, la pieza dibuja la suya: nunca queda un círculo vacío · a.px(x, y, z): un punto del mundo, en px
// Se dibuja junto con el modelo, y el modelo solo se dibuja si algo cambió: con todo quieto son 0 dibujos.
import * as THREE from "three";
import { reportar } from "../aviso-error.js";
import { uSolVista } from "../npr.js";

/** @param {{ id: string, d: any, renderer: any, escena: any, TLA: any, sol: any }} o */
export function crearDetalle({ id, d, renderer, escena, TLA, sol }) {
  const cam = new THREE.PerspectiveCamera(30, 1, 0.005, 5), desde = new THREE.Vector3(...d.desde), mira = new THREE.Vector3(...d.mira), fondo = new THREE.Color(d.fondo || "#9db6d4");
  cam.fov = 2 * Math.atan(d.radio / desde.distanceTo(mira)) * 180 / Math.PI; cam.position.copy(desde); cam.lookAt(mira); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  // el recorte: afuera del círculo la profundidad queda pegada a la cámara y ahí ya no se pinta nada; adentro, el fondo y hasta el infinito
  const mascara = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthFunc: THREE.AlwaysDepth, uniforms: { uC: { value: fondo } },
    vertexShader: "varying vec2 v; void main() { v = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: "varying vec2 v; uniform vec3 uC; void main() { float dentro = step(length(v), 1.0); gl_FragColor = vec4(uC, dentro); gl_FragDepth = dentro;\n#include <colorspace_fragment>\n }" }));
  mascara.frustumCulled = false; const plana = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const vista = new THREE.Vector4(), corte = new THREE.Vector4(), color = new THREE.Color(), p = new THREE.Vector3(), solAntes = new THREE.Vector3();
  /** @type {(() => { x: number, y: number, r: number } | null) | null} */ let donde = null;
  let firma = "", revisado = "", falla = !TLA.nodos[d.solo];
  /** @type {{ x: number, y: number, r: number } | null} */ let z = null;

  /** ¿se ve algo, o el círculo salió de un solo color? Se mira una vez por nivel, en la columna del centro */
  function hayAlgo() {
    const gl = renderer.getContext(), k = renderer.getPixelRatio(), n = Math.max(8, Math.round(z.r * 1.6 * k)), b = new Uint8Array(4 * n);
    gl.readPixels(Math.round(z.x * k), Math.round((renderer.domElement.clientHeight - z.y) * k - n / 2), 1, n, gl.RGBA, gl.UNSIGNED_BYTE, b);
    let min = 765, max = 0; for (let i = 0; i < n; i++) { const s = b[4 * i] + b[4 * i + 1] + b[4 * i + 2]; min = Math.min(min, s); max = Math.max(max, s); }
    return max - min > 60;
  }
  /** todo se esconde menos esa parte; regresa cómo dejarlo como estaba */
  function aisla() {
    const L = /** @type {any[]} */ ([]);
    for (let o = TLA.nodos[d.solo]; o && o !== escena; o = o.parent) for (const s of o.parent?.children || []) if (s !== o && s.visible && !s.isLight) { s.visible = false; L.push(s); }
    return () => { for (const s of L) s.visible = true; };
  }

  return {
    id, d, get real() { return !!z && !falla && firma !== "" && revisado === TLA.nivel; }, get falla() { return falla; }, set falla(v) { falla = v; revisado = ""; },
    /** @param {() => { x: number, y: number, r: number } | null} f */ en(f) { donde = f; },
    /** cambió de lugar o se escondió: hay que volver a dibujar */
    cambio() { z = donde && !falla && (!d.niveles || d.niveles.includes(TLA.nivel)) ? donde() : null; const f = z ? `${z.x.toFixed(1)},${z.y.toFixed(1)},${z.r.toFixed(1)}` : ""; if (f === firma) return false; firma = f; return true; },
    /** un punto del mundo, en px del lienzo @param {number} x @param {number} y @param {number} w */
    px(x, y, w) { p.set(x, y, w).project(cam); return z ? [z.x + p.x * z.r, z.y - p.y * z.r] : null; },
    /** encima de lo que se acaba de pintar, sin borrar nada */
    pinta() {
      if (!z || falla) return;
      if (renderer.getContext().isContextLost()) { revisado = ""; return; }
      const H = renderer.domElement.clientHeight, auto = renderer.autoClear, alfa = renderer.getClearAlpha(), habia = renderer.getScissorTest(), destino = renderer.getRenderTarget(), k = renderer.getPixelRatio(); let regresa = () => {};
      // el recorte, en puntos enteros de la pantalla: three redondea al ponerlo y corta hacia abajo al regresar de la tinta de deluxe; con fracciones quedaba una raya clara debajo del círculo
      const entero = (/** @type {number} */ v) => (Math.round(v * k) + 0.01) / k, x0 = entero(z.x - z.r), y0 = entero(H - z.y - z.r), lado = entero(2 * z.r);
      renderer.getViewport(vista); renderer.getScissor(corte); renderer.getClearColor(color); solAntes.copy(uSolVista.value);
      try {
        renderer.setViewport(x0, y0, lado, lado); renderer.setScissor(x0, y0, lado, lado); renderer.setScissorTest(true);
        renderer.autoClear = false; renderer.setClearColor(fondo, 1); renderer.render(mascara, plana);
        regresa = aisla(); uSolVista.value.copy(sol).transformDirection(cam.matrixWorldInverse);
        TLA.pintarZona(cam, Math.max(1, Math.round(lado * k)));
        if (revisado !== TLA.nivel) { if (hayAlgo()) revisado = TLA.nivel; else throw new Error(`el detalle «${id}» salió vacío`); }
      } catch (err) { falla = true; reportar(err, "dibujar de cerca"); } finally {
        regresa(); renderer.setRenderTarget(destino); renderer.autoClear = auto; renderer.setClearColor(color, alfa); renderer.setViewport(vista); renderer.setScissor(corte); renderer.setScissorTest(habia); uSolVista.value.copy(solAntes);
      }
    },
  };
}
