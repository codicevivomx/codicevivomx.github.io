// Cuadro 6, «El objetivo, de cerca»: la punta del objetivo y el vidrio, vistos de frente en un círculo (el marco, el rótulo y la línea son de F: U.cerca).
// Es el modelo de verdad con una segunda cámara y el mismo renderer: se dibuja en una esquina del lienzo, se copia al círculo y enseguida el cuadro normal pinta todo encima.
// La escala se fija al empezar el paso y no cambia (Gato, 28 dic): una raya dice hasta dónde va el vidrio; la flecha y los milímetros, cuánto falta.
// Adentro no sale la mano. Solo se vuelve a dibujar cuando algo cambió (clave) o cada medio segundo.
import * as THREE from "three";

// m: lo menos que se ve alrededor, desde dónde se mira, y hasta dónde detrás de la punta (sin eso, la columna y el brazo tapaban lo que importa)
const RADIO = 0.012, LEJOS = 0.2, FONDO = 0.034, ALZA = 0.024, REPASO_MS = 500;
/** @param {{ renderer: any, TLA: any, objetivo: any, vidrio: any, manos: () => any[], sol: any, uSol: any }} op */
export function crearLupa({ renderer, TLA, objetivo, vidrio, manos, sol, uSol }) {
  const nodo = document.createElement("canvas"), g = /** @type {CanvasRenderingContext2D} */ (nodo.getContext("2d")), cam = new THREE.PerspectiveCamera(8, 1, 0.05, LEJOS + FONDO);
  const punta = new THREE.Vector3(), baja = new THREE.Vector3(), caja = new THREE.Box3(), vista = new THREE.Vector4(), antes = new THREE.Vector3(), alto = new THREE.Vector3(); let era = "", ultimo = 0, fija = /** @type {{ medio: number, radio: number } | null} */ (null);
  nodo.setAttribute("aria-hidden", "true"); nodo.style.cssText = "display:block;width:100%;height:100%";
  // la raya y la flecha, con orilla blanca: se leen sobre el metal y sobre el fondo
  const enY = (/** @type {number} */ y, /** @type {number} */ lado) => (1 - alto.set(punta.x, y, punta.z).project(cam).y) / 2 * lado;
  function mide(/** @type {number} */ falta, /** @type {number} */ lado) {
    const y0 = enY(baja.y, lado), y1 = enY(baja.y + falta, lado), x = lado * 0.7, s = Math.sign(y1 - y0) || -1, punto = lado * 0.055, medio = Math.max(lado * 0.2, Math.min(lado * 0.8, (y0 + y1) / 2)), dice = `${Math.max(0.1, Math.abs(falta) * 1000).toFixed(1)} mm`;
    const trazo = () => { g.beginPath(); g.moveTo(lado * 0.1, y1); g.lineTo(lado * 0.9, y1); if (Math.abs(y1 - y0) > punto) { g.moveTo(x, y0); g.lineTo(x, y1 - s * punto * 0.3); g.moveTo(x - punto, y1 - s * punto * 1.2); g.lineTo(x, y1 - s * punto * 0.2); g.lineTo(x + punto, y1 - s * punto * 1.2); } g.stroke(); };
    g.lineCap = g.lineJoin = "round"; g.strokeStyle = "#fff"; g.lineWidth = lado * 0.042; trazo(); g.strokeStyle = "#10213f"; g.lineWidth = lado * 0.019; trazo();
    g.font = `800 ${Math.round(lado * 0.125)}px ${getComputedStyle(nodo).fontFamily}`; g.textAlign = "right"; g.textBaseline = "middle"; g.strokeStyle = "#fff"; g.lineWidth = lado * 0.05; g.strokeText(dice, x - lado * 0.09, medio); g.fillStyle = "#10213f"; g.fillText(dice, x - lado * 0.09, medio);
  }
  return {
    nodo, dibujos: 0,
    /** la punta del objetivo que se ve, en el mundo */
    punta() { caja.setFromObject(objetivo); return punta.set((caja.min.x + caja.max.x) / 2, caja.min.y, (caja.min.z + caja.max.z) / 2); },
    escala: () => fija?.radio ?? 0, suelta() { fija = null; era = ""; },
    /** @param {number} t @param {string} clave lo que cambia adentro @param {number} falta metros que le faltan al vidrio para llegar a la raya; negativo, se pasó; 0, llegó */
    cuadro(t, clave, falta = 0) {
      if (!nodo.clientWidth) return;
      const lado = Math.min(renderer.domElement.width, renderer.domElement.height, Math.round(nodo.clientWidth * Math.min(2, devicePixelRatio || 1))), k = clave + lado;
      if (k === era && t - ultimo < REPASO_MS) return; era = k; ultimo = t;
      if (nodo.width !== lado) nodo.width = nodo.height = lado;
      // la punta y el vidrio, los dos, desde donde empezó hasta que se juntan
      this.punta(); vidrio.getWorldPosition(baja); if (!fija) { const hueco = Math.max(0, punta.y - baja.y); fija = { medio: punta.y - hueco / 2, radio: Math.max(RADIO, hueco / 2 + 0.007) }; }
      const { medio, radio } = fija;
      cam.fov = 2 * THREE.MathUtils.radToDeg(Math.atan(radio / LEJOS)); cam.updateProjectionMatrix(); cam.position.set(punta.x, medio + ALZA, punta.z + LEJOS); cam.lookAt(punta.x, medio, punta.z); cam.updateMatrixWorld();
      const r = renderer.getPixelRatio(), fuera = manos().filter((m) => m?.visible); renderer.getViewport(vista); antes.copy(uSol.value);
      for (const m of fuera) m.visible = false;
      try {
        renderer.setViewport(0, 0, lado / r, lado / r); renderer.clear(); uSol.value.copy(sol).transformDirection(cam.matrixWorldInverse); TLA.pintarZona(cam, lado);
        g.clearRect(0, 0, lado, lado); g.drawImage(renderer.domElement, 0, renderer.domElement.height - lado, lado, lado, 0, 0, lado, lado); if (falta) mide(falta, lado); this.dibujos++;
      } finally { renderer.setViewport(vista); uSol.value.copy(antes); for (const m of fuera) m.visible = true; }
    },
  };
}
