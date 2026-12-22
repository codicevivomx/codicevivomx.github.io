// Página de prueba de Ollin · fuerzas (carril D): balanza, dinamómetro y prensa en un mismo mundo. No es una pieza:
// es para ver en el cel que el motor oscila, se frena y se detiene solo. Ganchos para pruebas en window.__ollin.
import { crearMundo } from "../kit/ollin/nucleo.js";
import { mecanica } from "../kit/ollin/mecanica.js";
import calibracion from "../kit/ollin/datos/calibracion-mecanica.json" with { type: "json" };

const $ = (/** @type {string} */ id) => /** @type {any} */ (document.getElementById(id));
const n = (/** @type {string} */ id) => Number($(id).value);
const UNIDAD = { "b-p500": "g", "b-p100": "g", "b-p10": "g", "b-cero": "g", "d-jalon": "N", "d-empuje": "N", "d-cero": "mm", "p-chica": "mL", "p-carga": "g" };
/** @type {any} */ let M = null;

function decirFalla(/** @type {unknown} */ err) { const p = $("falla"); p.hidden = false; p.textContent = `Algo falló: ${err instanceof Error ? err.message : err}. Toca «Volver a empezar».`; }
// lo que hace la mano: cada control escribe su valor en el mundo (y nada más)
function mano() {
  try {
    M.balanza("balanza", { carga_g: n("b-carga"), pesas_g: n("b-p500") + n("b-p100") + n("b-p10"), cero_g: n("b-cero") });
    M.dinamometro("dina", { colgado_g: n("d-colgado"), jalon_N: n("d-jalon"), empuje_N: n("d-empuje"), cero_mm: n("d-cero") });
    M.prensa("prensa", { chica_mL: n("p-chica"), carga_g: n("p-carga") });
  } catch (err) { decirFalla(err); }
  for (const [id, u] of Object.entries(UNIDAD)) $(id).nextElementSibling.textContent = `${$(id).value} ${u}`;
}
function mesa() {
  $("falla").hidden = true;
  try {
    const [d, cap] = $("p-salida").value.split(",").map(Number);
    M = crearMundo({ modulos: [mecanica], calibracion, semilla: 1 });
    M.balanza("balanza", {}); M.dinamometro("dina", {});
    M.prensa("prensa", { d_chica_mm: 12.45, d_grande_mm: d, capacidad_chica_mL: 5, capacidad_grande_mL: cap, agua_mL: 5 });
    M.cuando("ollin_falla", (/** @type {any} */ e) => decirFalla(`«${e.id || "un módulo"}» dejó de simularse`));
    mano(); pintar();
  } catch (err) { decirFalla(err); }
}

function pintar() {
  const b = M.ver("balanza"), f = (/** @type {number} */ x, /** @type {number} */ d) => x.toFixed(d).replace("-", "−");
  $("b-brazo").setAttribute("transform", `rotate(${-b.angulo_grados * 10} 110 60)`);
  $("b-muestra").style.display = b.carga_g > 0 ? "" : "none";
  $("b-angulo").textContent = `${f(b.angulo_grados, 3)}°`; $("b-deseq").textContent = `${f(b.desequilibrio_g, 2)} g`;
  $("b-torque").textContent = `${f(b.torque_mN_m, 3)} mN·m`; $("b-pesas").textContent = `${b.pesas_g.toFixed(2)} g`;
  const mb = b.en_cero ? `El fiel está quieto en la raya: la masa es ${b.pesas_g.toFixed(1)} g${b.cero_g ? " (ojo: la perilla de cero está corrida)" : ""}.`
    : b.tope ? `El brazo descansa en el tope de ${b.tope > 0 ? "arriba: faltan pesas" : "abajo: sobran pesas"}.`
      : b.quieto ? `Quieto, pero fuera de la raya: ${b.desequilibrio_g > 0 ? "faltan" : "sobran"} ${Math.abs(b.desequilibrio_g).toFixed(2)} g.` : "El fiel oscila: espera a que se detenga.";
  if ($("b-mensaje").textContent !== mb) $("b-mensaje").textContent = mb;

  const d = M.ver("dina"), y = 30 + d.alargamiento_mm * 1.3;
  $("d-indicador").setAttribute("transform", `translate(0 ${y})`);
  $("d-pesa").style.display = d.colgado_g > 0 ? "" : "none";
  let pts = "150,14"; for (let k = 1; k <= 12; k++) pts += ` ${k % 2 ? 142 : 158},${14 + (y - 14) * k / 13}`;
  $("d-resorte").setAttribute("points", `${pts} 150,${y}`);
  $("d-lectura").textContent = `${f(d.lectura_N, 2)} N`; $("d-gramos").textContent = `${f(d.lectura_g, 0)} g`;
  $("d-largo").textContent = `${f(d.alargamiento_mm, 1)} mm`; $("d-fuerza").textContent = `${d.fuerza_N.toFixed(2)} N`;
  const md = d.tope > 0 ? "Sobrecarga: el indicador llegó al tope. Pasa de 5 N." : d.quieto ? `Quieto: marca ${d.lectura_N.toFixed(2)} N.` : "El indicador oscila: espera a que se detenga.";
  if ($("d-mensaje").textContent !== md) $("d-mensaje").textContent = md;

  const p = M.ver("prensa"), y1 = 170 - p.embolo_chico_mm * 3, y2 = 170 - p.embolo_grande_mm * 3;
  $("p-emb1").setAttribute("transform", `translate(0 ${y1})`); $("p-emb2").setAttribute("transform", `translate(0 ${y2})`);
  $("p-agua1").setAttribute("y", y1); $("p-agua1").setAttribute("height", 170 - y1); $("p-agua2").setAttribute("y", y2); $("p-agua2").setAttribute("height", 170 - y2);
  $("p-pesa").style.display = p.carga_g > 0 ? "" : "none";
  $("p-presion").textContent = `${p.presion_kPa.toFixed(2)} kPa`; $("p-dedo").textContent = `${p.fuerza_dedo_N.toFixed(2)} N`; $("p-peso").textContent = `${p.fuerza_carga_N.toFixed(2)} N`;
  $("p-ventaja").textContent = `× ${p.ventaja.toFixed(2)}`; $("p-chico").textContent = `${p.embolo_chico_mm.toFixed(1)} mm`; $("p-grande").textContent = `${p.embolo_grande_mm.toFixed(1)} mm`;
  const mp = p.asentada ? "El émbolo grande está en el fondo: la carga descansa en la jeringa, no en el agua. Baja el émbolo chico."
    : `El agua sostiene la carga: con ${p.fuerza_dedo_N.toFixed(2)} N en el émbolo chico aguantas ${p.fuerza_carga_N.toFixed(2)} N. A cambio, el grande recorre ${p.ventaja.toFixed(2)} veces menos.`;
  if ($("p-mensaje").textContent !== mp) $("p-mensaje").textContent = mp;
}

// rayas de la escala del dinamómetro: una cada 0.5 N (20 mm por newton en la calibración de prueba)
{ let s = ""; for (let k = 0; k <= 10; k++) { const y = 30 + k * 13; s += `<path d="M170 ${y}h${k % 2 ? 6 : 10}"/>${k % 2 ? "" : `<text x="184" y="${y + 4}">${k / 2}</text>`}`; } $("d-escala").innerHTML = s; }
for (const el of document.querySelectorAll(".controles input, .controles select")) el.addEventListener("input", el.id === "p-salida" ? mesa : mano);
$("reiniciar").addEventListener("click", () => { for (const el of /** @type {NodeListOf<any>} */ (document.querySelectorAll(".controles input, .controles select"))) el.value = el.tagName === "SELECT" ? [...el.options].find((o) => o.defaultSelected)?.value ?? el.options[0].value : el.defaultValue; mesa(); });
mesa();

let antes = performance.now();
function cuadro(/** @type {number} */ ahora) { const ms = ahora - antes; antes = ahora; if (M && !document.hidden) { M.cuadro(ms); pintar(); } requestAnimationFrame(cuadro); }
requestAnimationFrame(cuadro);

/** @type {any} */ (window).__ollin = { mundo: () => M };
