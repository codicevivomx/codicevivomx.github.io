// Cuadro 6, «El objetivo, de cerca»: la punta del objetivo y el vidrio, vistos de frente en un círculo (el marco, el rótulo y la línea son de F: U.cerca).
// Es el modelo de verdad con una segunda cámara y el mismo renderer: se dibuja en una esquina del lienzo, se copia al círculo y enseguida el cuadro normal pinta todo encima.
// Adentro no sale la mano. Solo se vuelve a dibujar cuando algo cambió (clave) o cada medio segundo.
import * as THREE from "three";

// m: lo menos que se ve alrededor, desde dónde se mira, y hasta dónde detrás de la punta (sin eso, la columna y el brazo tapaban lo que importa)
const RADIO = 0.012, LEJOS = 0.2, FONDO = 0.034, ALZA = 0.024, REPASO_MS = 500;
/** @param {{ renderer: any, TLA: any, objetivo: any, vidrio: any, manos: () => any[], sol: any, uSol: any }} op */
export function crearLupa({ renderer, TLA, objetivo, vidrio, manos, sol, uSol }) {
  const nodo = document.createElement("canvas"), g = /** @type {CanvasRenderingContext2D} */ (nodo.getContext("2d")), cam = new THREE.PerspectiveCamera(8, 1, 0.05, LEJOS + FONDO);
  const punta = new THREE.Vector3(), baja = new THREE.Vector3(), caja = new THREE.Box3(), vista = new THREE.Vector4(), antes = new THREE.Vector3(); let era = "", ultimo = 0;
  nodo.setAttribute("aria-hidden", "true"); nodo.style.cssText = "display:block;width:100%;height:100%";
  return {
    nodo, dibujos: 0,
    /** la punta del objetivo que se ve, en el mundo */
    punta() { caja.setFromObject(objetivo); return punta.set((caja.min.x + caja.max.x) / 2, caja.min.y, (caja.min.z + caja.max.z) / 2); },
    /** @param {number} t @param {string} clave lo que cambia adentro */
    cuadro(t, clave) {
      if (!nodo.clientWidth) return;
      const lado = Math.min(renderer.domElement.width, renderer.domElement.height, Math.round(nodo.clientWidth * Math.min(2, devicePixelRatio || 1))), k = clave + lado;
      if (k === era && t - ultimo < REPASO_MS) return; era = k; ultimo = t;
      if (nodo.width !== lado) nodo.width = nodo.height = lado;
      // la punta y el vidrio, siempre los dos: al juntarse, se ve más de cerca
      this.punta(); vidrio.getWorldPosition(baja); const hueco = Math.max(0, punta.y - baja.y), medio = punta.y - hueco / 2;
      cam.fov = 2 * THREE.MathUtils.radToDeg(Math.atan(Math.max(RADIO, hueco / 2 + 0.007) / LEJOS)); cam.updateProjectionMatrix(); cam.position.set(punta.x, medio + ALZA, punta.z + LEJOS); cam.lookAt(punta.x, medio, punta.z); cam.updateMatrixWorld();
      const r = renderer.getPixelRatio(), fuera = manos().filter((m) => m?.visible); renderer.getViewport(vista); antes.copy(uSol.value);
      for (const m of fuera) m.visible = false;
      try {
        renderer.setViewport(0, 0, lado / r, lado / r); renderer.clear(); uSol.value.copy(sol).transformDirection(cam.matrixWorldInverse); TLA.pintarZona(cam, lado);
        g.clearRect(0, 0, lado, lado); g.drawImage(renderer.domElement, 0, renderer.domElement.height - lado, lado, lado, 0, 0, lado, lado); this.dibujos++;
      } finally { renderer.setViewport(vista); uSol.value.copy(antes); for (const m of fuera) m.visible = true; }
    },
  };
}
