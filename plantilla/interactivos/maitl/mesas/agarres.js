// Lo propio de la mesa «agarres» (etapa 4): la flama y su columna de aire caliente, si la cápsula quema y la mano que se ve.
// Todo lo demás (por dónde se toma, con qué, rodear) lo hace Maitl con agarres.json. Aquí la cápsula se enfría a los 4 s de estar en
// el azulejo, solo para el ejemplo: en una pieza de verdad la temperatura la dice Ollin.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearManos, seguirMaitl } from "../../kit/manos.js";

const AIRE = { id: "aire", x: 0, y: 0.115, z: -0.04, radio: 0.035, alto: 0.2 };          // la columna que sube de la flama (radio y alto: los del mechero)
const TEXTO = { caliente: "Quema: tómala con las pinzas.", no_con_esto: "Con esa herramienta no se toma eso.", no_alcanza: "Algo estorba: acomoda la herramienta y vuelve a intentar.", mano_ocupada: "Primero suelta lo que traes." };

export function crear({ escena, renderer, camara, NODOS, pista, hecha }) {
  const E = { caliente: true, prendida: true, t: 0 }; let M = null, MANO = null, seguir = null;
  const flama = new THREE.Group(), cono = (r, h, c, o) => new THREE.Mesh(new THREE.ConeGeometry(r, h, 24, 1, true).translate(0, h / 2, 0), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide }));
  flama.add(cono(0.009, 0.06, 0x2f6bff, 0.45), cono(0.005, 0.028, 0x9fd0ff, 0.8)); flama.position.set(AIRE.x, 0.112, AIRE.z);
  const aire = new THREE.Mesh(new THREE.CylinderGeometry(AIRE.radio, AIRE.radio, AIRE.alto, 40, 1, true).translate(0, AIRE.alto / 2, 0), new THREE.MeshBasicMaterial({ color: 0xff5a4a, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide }));
  aire.position.set(AIRE.x, AIRE.y, AIRE.z); for (const m of [aire, ...flama.children]) m.raycast = () => {};
  escena.add(flama, aire);
  const brillo = new THREE.Mesh(new THREE.TorusGeometry(0.0335, 0.0022, 10, 48).rotateX(Math.PI / 2).translate(0, 0.028, 0), new THREE.MeshBasicMaterial({ color: 0xff5a4a, transparent: true })); brillo.raycast = () => {}; NODOS.capsula.add(brillo);
  const boton = document.createElement("button"); boton.type = "button"; boton.className = "boton"; boton.id = "b-flama";
  const rotular = () => { boton.textContent = E.prendida ? "Apagar la flama" : "Prender la flama"; flama.visible = aire.visible = E.prendida; };
  boton.addEventListener("click", () => { E.prendida = !E.prendida; rotular(); }); document.getElementById("vistas").appendChild(boton); rotular();
  return {
    E,
    opciones: {
      condiciones: { fria: () => !E.caliente || "caliente" }, desvios: () => (E.prendida ? [AIRE] : []),
      zonas: () => (E.prendida ? [{ id: "flama", x: AIRE.x, y: 0.15, z: AIRE.z, radio: 0.02, tol: 0.012, acepta: (o) => o.id === "capsula" || o.id === "tubo" }] : []),
    },
    conectar(mano) {
      M = mano; MANO = crearManos({ escena, renderer, cargador: new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), particulas: 80 });
      seguir = seguirMaitl(MANO, M, camara, { desvios: () => (E.prendida ? [AIRE] : []) }); MANO.cargar(); return MANO;
    },
    evento(que, o, mas) {
      if (que === "tomar" && mas) { pista(`La herramienta tiene ${o.id === "capsula" ? "la cápsula" : "el tubo"}. «Soltar» la abre.`); if (o.id === "capsula") hecha("pinzas"); }
      if (que === "negar" && TEXTO[mas]) pista(TEXTO[mas], true);
      if (que === "rodear") { hecha("rodear"); MANO?.peligro(700); pista("Arriba de la flama sube aire caliente: la mano pasa por un lado.", true); }
      if (que === "mal") pista("Por ahí no: el fondo es lo que se calienta. Se toma de la boca.", true);
      if (que === "entrar" && o.id === "capsula") hecha("flama");
      if (que === "quedo" && o.id === "capsula" && mas === "azulejo") { E.t = 0; hecha("azulejo"); }
    },
    reiniciar() { E.caliente = true; E.t = 0; E.prendida = true; rotular(); },
    cuadro(dt) {
      const c = M.nucleo.objeto("capsula"); if (E.caliente && c.estado === "quieto" && c.sobre === "azulejo" && (E.t += dt) > 4) { E.caliente = false; pista("Ya se enfrió: ahora sí, con la mano.", false, 3000); }
      brillo.visible = E.caliente;
      // las dos ramas se cierran sobre lo que llevan
      for (const id of ["pinzas", "pinza_tubo"]) { const k = M.nucleo.objeto(id).cierre, [a, b] = NODOS[id].children, z = id === "pinzas" ? 0.007 : 0.0045; a.position.z = z + 0.004 * (1 - k); b.position.z = -a.position.z; }
      seguir(); MANO.paso(dt);
    },
  };
}
