// Lo propio de la mesa «encajes» (etapa 5): el gancho y la argolla que se ven, la raya de la tapa y los dos botones de la rosca.
// Qué entra dónde, con cuánta tolerancia y por qué no, lo hace Maitl con encajes.json.
import * as THREE from "three";
import { materialNPR, contorno } from "../../kit/npr.js";

const TEXTO = { desalineado: "No está sobre su lugar: céntralo y bájalo otra vez.", chueco: "La argolla entra de frente al gancho, por su punta.", ocupado: "Ese lugar ya está ocupado.", enroscado: "La tapa está apretada: aflójala girándola con el dedo." };
const DONDE = { hoyo_uno: "su hoyo", hoyo_dos: "su hoyo", gancho: "el gancho", aro: "el aro", rosca: "el frasco" };

export function crear({ escena, NODOS, pista, hecha }) {
  let M = null;
  const mat = (tipo, hex) => materialNPR({ name: `encajes_${hex}`, userData: { cv_tipo: tipo, cv_hex: hex } });
  const pon = (padre, geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); contorno(o, 0.0005); padre.add(o); return o; };
  const metal = mat("metal", "8E98A8"), oscuro = mat("toon", "2B2F38");
  // el gancho: un aro abierto hacia el frente, colgado de la barra; su fondo está donde descansa la argolla
  pon(escena, new THREE.TorusGeometry(0.0065, 0.0016, 10, 32, Math.PI * 1.35).rotateZ(Math.PI * 0.75), metal, 0.075, 0.1698, -0.08);
  // la argolla de la pesa, de canto para que el gancho pase por ella
  pon(NODOS.pesa, new THREE.TorusGeometry(0.0065, 0.0014, 10, 32).rotateY(Math.PI / 2), metal, 0, 0.0555, 0);
  // una raya en la tapa: así se ve que gira
  pon(NODOS.tapa, new THREE.BoxGeometry(0.003, 0.0012, 0.018), oscuro, 0, 0.0142, 0.009);
  return {
    opciones: {},
    conectar(mano) {
      M = mano;
      const caja = document.getElementById("mandos");
      for (const [id, texto, g] of [["b-aflojar", "Aflojar la tapa", -90], ["b-apretar", "Apretar la tapa", 90]]) {
        const b = document.createElement("button"); b.type = "button"; b.className = "boton"; b.id = id; b.textContent = texto; caja.appendChild(b);
        b.addEventListener("click", () => { if (!M.enroscar("tapa", g)) pista(M.nucleo.enEncaje("rosca") ? (g > 0 ? "Ya está apretada." : "Ya está suelta: tómala.") : "La tapa no está en el frasco.", true); });
      }
      return null;
    },
    evento(que, o, mas) {
      if (que === "negar" && TEXTO[mas]) pista(TEXTO[mas], true);
      if (que === "encajar") {
        if (o.id === "tubo" || o.id === "tubo_dos") hecha("tubo"); if (o.id === "pesa") hecha("pesa"); if (o.id === "capsula") hecha("capsula");
        pista(o.id === "tapa" ? "Quedó puesta. Gírala para apretarla." : `Entró en ${DONDE[mas.id]}.`, false, 2000);
      }
      if (que === "rosca" && mas.tope) { if (mas.tope === "suelto") hecha("tapa"); pista(mas.tope === "suelto" ? "Ya está suelta: tómala." : "Quedó apretada.", false, 2000); }
    },
    reiniciar() {}, cuadro() {},
  };
}
