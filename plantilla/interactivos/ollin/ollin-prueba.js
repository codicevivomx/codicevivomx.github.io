// Página de prueba de Ollin (carril A): el selector «¿Dónde estás?» conectado a un mundo de verdad. No es una pieza:
// es para probar en el cel que la ebullición cambia con el lugar. Ganchos para la suite en window.__ollin.
import { crearMundo } from "../kit/ollin/nucleo.js";
import { termico } from "../kit/ollin/termico.js";
import { crearDonde } from "../kit/ollin/donde.js";
import calibracion from "../kit/ollin/datos/calibracion.json" with { type: "json" };
import { huellaDePractica } from "./practica.js";
import { crearSonido, deOllin } from "../kit/caquiztli.js";

const $ = (/** @type {string} */ id) => /** @type {HTMLElement} */ (document.getElementById(id));
const POTENCIA_W = 250;                                   // de prueba (calibración sin medir)
/** @type {any} */ let M = null;
let encendida = false, hirvio = false;
/** @type {any} */ let lugar = null;
// 18 dic · Caquiztli: el hervor sale de Ollin cuadro a cuadro: su volumen es el «burbujeo» del vaso (0–1, del vapor que sale)
const S = crearSonido({ pieza: "ollin" });
S.seguir("vaso.hierve", deOllin({ ver: (id) => M?.ver(id) }, "vaso", "burbujeo"));

function mesa() {
  M = crearMundo({ modulos: [termico], calibracion, semilla: 1 });
  M.objeto("vaso", { material: "borosilicato", masa_g: 98, area_aire_cm2: 150, capacidad_mL: 250, area_mojada_cm2: 80, area_superficie_cm2: 30 });
  if (lugar) M.ambiente({ altitud_m: lugar.altitud_m, temperatura_C: lugar.temperatura_C });
  M.poner("vaso", { agua_g: 99.8, temperatura_C: lugar ? lugar.temperatura_C : 22 });
  M.cuando("hierve", "vaso", () => { hirvio = true; decir(`¡Hierve! El agua llegó a ${M.ver("vaso").ebullicion_C.toFixed(1)} °C y de ahí no pasa mientras quede agua.`); });
  M.cuando("deja_de_hervir", "vaso", () => { if (!M.ver("vaso").seco) decir("Dejó de hervir."); });
  M.cuando("se_seca", "vaso", () => decir("Se acabó el agua: el vaso quedó seco y ahora se calienta solo. Apaga la parrilla."));
  M.cuando("ollin_falla", () => decir("Algo dejó de simularse. Toca «Volver a empezar»."));
  encendida = false; hirvio = false; boton(); decir("La parrilla está apagada."); pintar();
}
const decir = (/** @type {string} */ t) => { $("mensaje").textContent = t; };
function boton() { const b = $("parrilla"); b.setAttribute("aria-pressed", String(encendida)); b.textContent = encendida ? "Apagar la parrilla" : "Encender la parrilla"; }
function pintar() {
  const v = M.ver("vaso"), t = M.t_s;
  $("l-agua").textContent = v.seco ? "—" : `${v.temperatura_liquido_C.toFixed(1)} °C`;
  $("l-vaso").textContent = `${v.temperatura_C.toFixed(1)} °C`;
  $("l-queda").textContent = `${v.liquido_mL.toFixed(1)} mL`;
  $("l-tiempo").textContent = `${Math.floor(t / 60)} min ${String(Math.floor(t % 60)).padStart(2, "0")} s`;
}

const D = crearDonde($("donde"), {
  alCambiar(/** @type {any} */ a) {
    lugar = a;
    if (M) { M.ambiente({ altitud_m: a.altitud_m, temperatura_C: a.temperatura_C }); if (!hirvio) decir(encendida ? `Calentando. Aquí va a hervir a ${a.ebullicion_C.toFixed(1)} °C.` : "La parrilla está apagada."); }
  },
});
mesa();
$("parrilla").addEventListener("click", () => {
  encendida = !encendida; M.fuente("vaso", { potencia_W: encendida ? POTENCIA_W : 0 }); boton();
  decir(encendida ? `Calentando. Aquí va a hervir a ${lugar.ebullicion_C.toFixed(1)} °C.` : "Parrilla apagada: el agua se enfría poco a poco.");
});
$("adelantar").addEventListener("click", () => M.adelantar(60));
$("reiniciar").addEventListener("click", mesa);

let antes = performance.now();
function cuadro(/** @type {number} */ ahora) { const ms = ahora - antes; antes = ahora; if (!document.hidden) { M.cuadro(ms); pintar(); } requestAnimationFrame(cuadro); }
requestAnimationFrame(cuadro);

/** @type {any} */ (window).__ollin = { mundo: () => M, donde: D, lugar: () => lugar, huellaDePractica: () => huellaDePractica({ crearMundo, termico, calibracion }) };
