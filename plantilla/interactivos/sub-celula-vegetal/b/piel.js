// Versión B del look-dev: la mesa es una escena 3D en la página (three.js) con los MISMOS modelos que la versión C
// (b/sub-celula.glb sale de plantilla/modelos/sub-celula/fuentes/modelos.py; mismos nodos y nombres) y los materiales
// de kit/npr.js tal cual están hoy. La cámara es ortográfica, con el mismo ángulo y los mismos dos encuadres que los
// renders de C (comun/encuadres.json); un dedo en la mesa vacía la gira con límites y al soltar regresa sola.
// Unidades: la práctica habla en mm de Blender (x derecha, y fondo, z arriba); three va con y arriba: (x, z, −y).
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { materialNPR, contorno, uSolVista, uTiempo } from "../../kit/npr.js";
import { alFallarCarga, reportar } from "../../kit/aviso-error.js";

const AQUI = new URL(".", import.meta.url);
const DPR = { ligera: 1, alta: 2, deluxe: 3 };
const MM = 0.001;
const AZ_MAX = (40 * Math.PI) / 180, EL_MIN = (-14 * Math.PI) / 180, EL_MAX = (24 * Math.PI) / 180;   // límites del giro
const v3 = (x, y, z) => new THREE.Vector3(x, z, -y);     // mm de Blender → mm de three

export function crearPiel() {
  let caja = null, renderer = null, nivel = "alta", W = 1, H = 1, firma = "", acerca = 0, listo = false, enc = null;
  let az = 0, el = 0, giro = null, girando = false, cuadros = 0, antes = 0;
  const escena = new THREE.Scene(), camara = new THREE.OrthographicCamera(-1, 1, 1, -1, 10, 6000);
  const SOL = v3(-0.6, -1.0, Math.tan((38 * Math.PI) / 180) * Math.hypot(0.6, 1)).normalize();
  const nodo = {}, manchas = [], usados = [];
  const rayo = new THREE.Vector3(), tmp = new THREE.Vector3(), DIR0 = new THREE.Vector3(), centro = new THREE.Vector3();
  let raiz = null, gotaMat = null;

  function crearRenderer() {
    const viejo = renderer;
    renderer = new THREE.WebGLRenderer({ antialias: nivel !== "ligera", alpha: false, powerPreference: "high-performance" });
    renderer.setClearColor("#EFEBE4", 1);
    renderer.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); }, false);
    if (viejo) { viejo.domElement.replaceWith(renderer.domElement); viejo.dispose(); } else caja.append(renderer.domElement);
    firma = "";
  }
  // la vista: mismo cálculo que la versión C (ancho del cuadro en mm y su centro, de «mesa» a «acción»)
  function ponerCamara() {
    const e = acerca * acerca * (3 - 2 * acerca), Wm = enc.ancho_mm, Wa = enc.accion.ancho_mm;
    const w = Wm * Math.pow(Wa / Wm, e), k = (Wm - w) / (Wm - Wa || 1);
    const cm = v3(...enc.centro_mm), ca = v3(...enc.accion.centro_mm);
    centro.copy(cm).lerp(ca, k);
    // el pivote del giro: donde el eje de la vista toca la platina (así lo que está al centro no se va al girar)
    const piv = tmp.copy(centro).addScaledVector(DIR0, -centro.y / DIR0.y).clone();
    const d = DIR0.clone();
    if (az || el) {
      const r = Math.hypot(d.x, d.z), a0 = Math.atan2(d.x, d.z), e0 = Math.atan2(d.y, r), ee = Math.max(0.2, Math.min(1.45, e0 + el));
      d.set(Math.sin(a0 + az) * Math.cos(ee), Math.sin(ee), Math.cos(a0 + az) * Math.cos(ee));
    }
    camara.position.copy(piv).addScaledVector(d, 2000);
    camara.up.set(0, 1, 0); camara.lookAt(piv);
    // el centro del cuadro es «centro» (no el pivote): se corre la ventana de la cámara
    camara.updateMatrixWorld();
    camara.matrixWorldInverse.copy(camara.matrixWorld).invert();          // three la pone al pintar: aquí se necesita ya
    const c = centro.clone().applyMatrix4(camara.matrixWorldInverse), dx = c.x, dy = c.y;
    const h = (w * H) / W;
    camara.left = dx - w / 2; camara.right = dx + w / 2; camara.top = dy + h / 2; camara.bottom = dy - h / 2;
    camara.updateProjectionMatrix();
    uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
  }
  const ponerNodo = (n, x, y, z) => n.position.set(x * MM, z * MM, -y * MM);

  const piel = {
    nodos: null,
    async montar(c, n) {
      caja = c; nivel = n;
      enc = await (await fetch(new URL("../comun/encuadres.json", AQUI))).json();
      piel.nodos = enc.nodos;
      DIR0.copy(v3(...enc.dir)).normalize();
      crearRenderer();
      const gltf = await new Promise((ok, mal) => new GLTFLoader().load(new URL("sub-celula.glb", AQUI).href, ok, undefined, (e) => { alFallarCarga("el modelo 3D (sub-celula.glb)")(); mal(e); }));
      raiz = gltf.scene; raiz.scale.setScalar(1000);                         // el .glb viene en metros: la escena va en mm
      escena.add(raiz);
      const mallas = [];
      raiz.traverse((o) => { if (o.name) nodo[o.name] = o; if (o.isMesh) mallas.push(o); });
      for (const o of mallas) {                                              // (contorno() cuelga otra malla: no se hace dentro de traverse)
        const x = o.material.userData || {};
        o.material = materialNPR(o.material);
        const tipo = o.material.userData.tipo;
        // kit/npr.js pone el vidrio a 0.32 parejo: aquí se respeta la opacidad de cada material (cv_opacidad)
        if ((tipo === "vidrio") && x.cv_opacidad != null && o.material.uniforms?.uOpacidad) o.material.uniforms.uOpacidad.value = Math.max(0.1, x.cv_opacidad);
        if (o.material.userData.renderOrder) o.renderOrder = o.material.userData.renderOrder;
        if (tipo === "vidrio") o.renderOrder = 1;
        if ((tipo === "toon" || tipo === "metal" || tipo === "coral") && o.name !== "mesa" && !/etiqueta|papel_mojado/.test(o.name)) contorno(o, /platina$/.test(o.name) ? 0.0006 : 0.00035);
      }
      gotaMat = new THREE.MeshBasicMaterial({ color: "#9CC6DC", transparent: true, opacity: 0.55, depthWrite: false });
      const disco = new THREE.CircleGeometry(1, 20); disco.rotateX(-Math.PI / 2);
      for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(disco, gotaMat); m.visible = false; m.raycast = () => {}; escena.add(m); manchas.push(m); }
      for (let i = 0; i < 4; i++) {                                          // los papeles empapados que ya se quitaron
        const u = nodo.sub_papel.clone(true); u.name = "sub_papel_usado_" + i; u.visible = false;
        u.traverse((o) => { if (/^sub_papel_mojado/.test(o.name)) { o.visible = true; o.scale.x = 1; } });
        nodo.sub_papel.parent.add(u); usados.push(u);
      }
      nodo.sub_gotero_bulbo_apretado.visible = false; nodo.sub_gota.visible = false;
      listo = true;
    },
    lista: () => listo && cuadros > 0,
    estado: () => ({ az, el, girando, cuadros, llamadas: renderer.info.render.calls, triangulos: renderer.info.render.triangles, lienzo: [renderer.domElement.width, renderer.domElement.height] }),
    nivel(n) { const aa = nivel !== "ligera"; nivel = n; if (aa !== (n !== "ligera")) crearRenderer(); piel.medir(); },
    medir() {
      const r = caja.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR[nivel]));
      renderer.setSize(W, H, false);
      firma = "";
      if (enc) ponerCamara();
    },
    aPantalla(x, y, z) {
      const r = caja.getBoundingClientRect(), p = v3(x, y, z).project(camara);
      return { x: r.left + (p.x * 0.5 + 0.5) * r.width, y: r.top + (0.5 - p.y * 0.5) * r.height };
    },
    aPlano(cx, cy, z) {                                   // el rayo del dedo (cámara ortográfica) contra el plano de altura z
      const r = caja.getBoundingClientRect();
      const o = new THREE.Vector3(((cx - r.left) / r.width) * 2 - 1, 1 - ((cy - r.top) / r.height) * 2, -1).unproject(camara);
      camara.getWorldDirection(rayo);
      const s = (z - o.y) / (rayo.y || -1e-6);
      return { x: o.x + rayo.x * s, y: -(o.z + rayo.z * s) };
    },
    // un dedo en la mesa vacía gira la cámara: a los lados ±40°, arriba y abajo −14° a +24°; al soltar regresa sola
    vacio(tipo, e) {
      if (tipo === "abajo") giro = { x: e.clientX, y: e.clientY, az, el };
      else if (tipo === "mover" && giro) {
        az = Math.max(-AZ_MAX, Math.min(AZ_MAX, giro.az - ((e.clientX - giro.x) / W) * 2.2));
        el = Math.max(EL_MIN, Math.min(EL_MAX, giro.el + ((e.clientY - giro.y) / H) * 1.4));
        girando = true;
      } else if (tipo === "arriba") giro = null;
      return true;
    },
    pintar(S) {
      if (!listo) return;
      acerca = S.acerca;
      uTiempo.value = S.t;
      if (!giro && (az || el)) {                           // regresa sola al encuadre (más rápido si ya tomaste algo)
        const ahora = performance.now(), dt = Math.min(0.25, (ahora - (antes || ahora)) / 1000);   // por tiempo, no por cuadros
        const k = Math.exp(-(S.llevando && S.llevando !== "vacio" ? 14 : 4.5) * dt);
        az *= k; el *= k;
        if (Math.abs(az) < 0.002 && Math.abs(el) < 0.002) { az = 0; el = 0; girando = false; }
      }
      antes = performance.now();
      const g = S.gotero, p = S.papel;
      const k = [W, H, nivel, acerca.toFixed(4), az.toFixed(4), el.toFixed(4), g.x.toFixed(2), g.y.toFixed(2), g.z.toFixed(2), g.apretando, g.lleno, p.x.toFixed(2), p.y.toFixed(2), p.z.toFixed(1),
        p.mojado.toFixed(3), S.charco.toFixed(3), S.caidas.length ? S.t : 0, S.manchas.length, S.usados].join("|");
      if (k === firma && !S.peorCaso) return;
      firma = k;
      ponerCamara();
      ponerNodo(nodo.sub_gotero, g.x, g.y, g.z);
      nodo.sub_gotero_bulbo.visible = !g.apretando; nodo.sub_gotero_bulbo_apretado.visible = !!g.apretando;
      nodo.sub_gotero_liquido.visible = g.lleno > 0; nodo.sub_gotero_liquido.scale.y = Math.max(0.001, g.lleno);
      ponerNodo(nodo.sub_papel, p.x, p.y, p.z);
      nodo.sub_papel_mojado.visible = p.mojado > 0.01; nodo.sub_papel_mojado.scale.x = Math.max(0.001, Math.min(1, p.mojado));
      nodo.sub_charco.visible = S.charco > 0.02; nodo.sub_charco.scale.setScalar(0.45 + 0.75 * S.charco);
      const c = S.caidas[0];
      nodo.sub_gota.visible = !!c; if (c) ponerNodo(nodo.sub_gota, c.x, c.y, c.z);
      for (let i = 0; i < manchas.length; i++) {
        const m = S.manchas[i], o = manchas[i]; o.visible = !!m;
        if (m) { o.position.copy(v3(m.x, m.y, m.z + 0.08)); o.scale.set(m.r, 1, m.r); }
      }
      const u = piel.nodos.sub_papel_usados;
      for (let i = 0; i < usados.length; i++) { usados[i].visible = i < S.usados; if (i < S.usados) ponerNodo(usados[i], u[0] + i * 2, u[1] - i * 5, u[2] + 0.3 + i * 0.3); }
      try { renderer.render(escena, camara); cuadros++; } catch (err) { reportar(err, "pintar la mesa 3D"); }
    },
  };
  return piel;
}
