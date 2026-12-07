// Microscopio girando lento sobre la imagen fija (dirección A). Usa, sin editar, el modelo, three y el render
// ilustrado (npr.js) de la demo del microscopio. La imagen fija se queda de respaldo: el 3D solo se carga en un rato
// libre, si el navegador no pide menos movimiento ni ahorro de datos, y se detiene cuando no está a la vista.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { materialNPR, contorno, uSolVista } from "../../interactivos/microscopio-demo/npr.js";

const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();   // la misma luz de la demo

export async function girar(marco, modelo) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) return false;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const lienzo = renderer.domElement;
  lienzo.className = "giro-lienzo"; lienzo.setAttribute("aria-hidden", "true");
  const escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(30, 1, 0.005, 10);

  const g = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(modelo);
  const mallas = [];
  g.scene.traverse((o) => { if (o.isMesh) mallas.push(o); });
  for (const o of mallas) {
    o.material = materialNPR(o.material);
    if (["toon", "metal", "coral"].includes(o.material.userData.tipo)) contorno(o, 0.0008);
  }
  const caja = new THREE.Box3().setFromObject(g.scene), centro = caja.getCenter(new THREE.Vector3()), tam = caja.getSize(new THREE.Vector3());
  const eje = new THREE.Group();                       // gira sobre su eje vertical, centrado
  g.scene.position.set(-centro.x, -centro.y, -centro.z);
  eje.add(g.scene); escena.add(eje);
  const radio = Math.hypot(tam.x, tam.z) / 2, alto = tam.y;
  const dist = Math.max(alto * 0.62, radio * 1.15) / Math.tan((camara.fov * Math.PI) / 360);
  camara.position.set(0, alto * 0.42, dist); camara.lookAt(0, 0, 0);

  const medir = () => { const w = marco.clientWidth, h = marco.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camara.aspect = w / h; camara.updateProjectionMatrix(); };
  marco.appendChild(lienzo); medir();
  new ResizeObserver(medir).observe(marco);

  let visible = true, t0 = performance.now();
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(marco);
  eje.rotation.y = -0.6;
  renderer.setAnimationLoop((t) => {
    const dt = Math.min(50, t - t0); t0 = t;
    if (!visible || document.hidden) return;
    eje.rotation.y += dt * 0.00028;                    // una vuelta cada ~22 s
    uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
    renderer.render(escena, camara);
    if (!marco.dataset.giro) { marco.dataset.giro = "1"; window.__giroListo = true; }   // primer cuadro: se cambia la imagen fija por el 3D
  });
  return true;
}
