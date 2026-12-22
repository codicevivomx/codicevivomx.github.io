// Página de prueba de Ollin · óptica (carril D): microscopio y estereoscopio de prueba. No es una pieza: es para ver en
// el cel cómo cambian resolución, profundidad, foco y luz con cada control. Ganchos para pruebas en window.__ollin.
import { crearMundo } from "../kit/ollin/nucleo.js";
import { optica } from "../kit/ollin/optica.js";

const $ = (/** @type {string} */ id) => /** @type {any} */ (document.getElementById(id));
// Instrumentos de prueba. Aperturas del microscopio: plan acromáticos de la tabla 1 de MicroscopyU. Lo demás (distancias
// de trabajo, foco, gota, aperturas del estereoscopio): de prueba, «verificar» con la ficha de cada modelo.
/** @type {Record<string, any>} */
const FICHAS = {
  microscopio: { ocular: { aumento: 10, campo_mm: 18 }, condensador: { apertura: 1.25 }, foco_um: 20000, detector_um: 0, gota_um: 1000,
    objetivos: [{ aumento: 4, apertura: 0.10, distancia_trabajo_mm: 4 }, { aumento: 10, apertura: 0.25, distancia_trabajo_mm: 3 }, { aumento: 40, apertura: 0.65, distancia_trabajo_mm: 0.6 }, { aumento: 100, apertura: 1.25, distancia_trabajo_mm: 0.2, inmersion: true }] },
  estereoscopio: { ocular: { aumento: 10, campo_mm: 20 }, foco_um: 20000, detector_um: 0, objetivos: [{ aumento: 2, apertura: 0.03, distancia_trabajo_mm: 55 }, { aumento: 4, apertura: 0.06, distancia_trabajo_mm: 55 }] },
};
/** @type {any} */ let M = null;
let aviso = "";

function decirFalla(/** @type {unknown} */ err) { const p = $("falla"); p.hidden = false; p.textContent = `Algo falló: ${err instanceof Error ? err.message : err}. Toca «Volver a empezar».`; }
const esMicro = () => $("instrumento").value === "microscopio";
// lo que hace la mano: cada control escribe su valor en el mundo (y nada más)
function mano(/** @type {any} */ extra = {}) {
  try {
    M.optico("inst", { objetivo: Number($("objetivo").value), platina_um: Number($("macro").value) + Number($("micro").value), lampara: Number($("lampara").value),
      ...(esMicro() ? { iris: Number($("iris").value), aceite: $("aceite").checked, aceite_condensador: $("aceite-cond").checked } : {}), ...extra });
    M.darPasos(1);
  } catch (err) { decirFalla(err); }
  pintar();
}
function mesa() {
  $("falla").hidden = true; aviso = "";
  const ficha = FICHAS[$("instrumento").value];
  $("objetivo").innerHTML = ficha.objetivos.map((/** @type {any} */ o, /** @type {number} */ k) => `<option value="${k}">${o.aumento}× · apertura ${o.apertura}${o.inmersion ? " · de inmersión" : ""}</option>`).join("");
  for (const el of /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll(".solo-micro"))) el.hidden = !esMicro();
  try {
    M = crearMundo({ modulos: [optica], calibracion: {}, semilla: 1 });
    M.optico("inst", ficha);
    M.cuando("toca_laminilla", (/** @type {any} */ e) => { aviso = `¡Cuidado! El objetivo de ${e.dato}× tocó la laminilla: la platina ya no sube. Bájala.`; });
    M.cuando("no_entra", (/** @type {any} */ e) => { aviso = `El objetivo de ${e.dato}× no entra: la platina está muy arriba y pegaría de lado. Bájala y vuelve a girar el revólver.`; });
    M.cuando("se_mancha", (/** @type {any} */ e) => { aviso = `El objetivo de ${e.dato}× es «seco» y entró a la gota de aceite: quedó manchado. Límpialo.`; });
    M.cuando("ollin_falla", () => decirFalla("el instrumento dejó de simularse"));
    mano();
  } catch (err) { decirFalla(err); }
}

function pintar() {
  if (!M) return;
  const v = M.ver("inst"), um = (/** @type {number} */ x) => (Math.abs(x) >= 100 ? `${(x / 1000).toFixed(2)} mm` : `${x.toFixed(2)} µm`).replace("-", "−");
  $("macro").nextElementSibling.textContent = `${(Number($("macro").value) / 1000).toFixed(2)} mm`; $("micro").nextElementSibling.textContent = `${Number($("micro").value).toFixed(1)} µm`;
  $("lampara").nextElementSibling.textContent = `${Math.round(v.lampara * 100)} %`; $("iris").nextElementSibling.textContent = `${Math.round(v.iris * 100)} %`;
  $("l-aumento").textContent = `${v.aumento_total}×${v.aumento_vacio ? " (vacío)" : ""}`; $("l-campo").textContent = `${v.campo_mm.toFixed(2)} mm`;
  $("l-apertura").textContent = `${v.apertura.toFixed(2)} (${v.medio})`; $("l-condensador").textContent = v.apertura_condensador === null ? "no tiene" : v.apertura_condensador.toFixed(2);
  $("l-resolucion").textContent = um(v.resolucion_um); $("l-profundidad").textContent = um(v.profundidad_campo_um);
  $("l-desenfoque").textContent = um(v.desenfoque_um); $("l-libre").textContent = um(v.distancia_libre_um);
  $("l-luz").textContent = v.luz.toFixed(2); $("l-iris").textContent = v.iris_sobre_objetivo === null ? "—" : `${Math.round(v.iris_sobre_objetivo * 100)} %`;
  // el dibujo (no es física, es para verla): la retícula crece con el aumento, se emborrona con el desenfoque medido en
  // medias profundidades de campo y se oscurece con la luz
  const zoom = v.aumento_objetivo / FICHAS[$("instrumento").value].objetivos[0].aumento, fuera = Math.max(0, v.desenfoque_en_profundidades - 1);
  $("c-reticula").setAttribute("transform", `scale(${zoom})`); $("c-reticula").setAttribute("stroke-width", String(0.6 / zoom));
  $("c-imagen").style.filter = `blur(${Math.min(14, Math.sqrt(fuera) * 0.9).toFixed(2)}px)`;
  $("c-imagen").style.opacity = String(Math.min(1, v.luz / 1.5));
  if ($("objetivo").value !== String(v.objetivo)) $("objetivo").value = String(v.objetivo);      // el revólver se queda donde sí entró
  else if (/no entra/.test(aviso)) aviso = "";
  if (v.en_foco && !v.choca && /tocó/.test(aviso)) aviso = "";
  if (!v.manchado && /manchado/.test(aviso)) aviso = "";
  const m = aviso || v.no_se_simula?.replace(/^./, (/** @type {string} */ c) => c.toUpperCase()) || (v.luz === 0 ? "Está oscuro: sube la lámpara o abre el iris."
    : v.en_foco ? `En foco. Distingues detalles de ${um(v.resolucion_um)} y todo lo que esté a ±${um(v.profundidad_campo_um / 2)} del plano se ve nítido.`
      : `Fuera de foco: la platina está ${um(Math.abs(v.desenfoque_um))} ${v.desenfoque_um > 0 ? "arriba" : "abajo"} del plano. ${v.desenfoque_um > 0 ? "Bájala" : "Súbela"}${Math.abs(v.desenfoque_um) < 60 ? " con el tornillo chico" : ""}.`);
  if ($("mensaje").textContent !== m) $("mensaje").textContent = m;
}

// retícula de prueba: cuadrícula con círculos, fina hacia el centro para que cada aumento tenga algo que resolver
{ let s = ""; for (let k = -48; k <= 48; k += 4) s += `<path d="M${k} -50V50M-50 ${k}H50"/>`; for (const r of [1, 2, 4, 8, 16, 32]) s += `<circle r="${r}"/>`; $("c-reticula").innerHTML = s + `<path d="M-1 0H1M0 -1V1" stroke-width="0.05"/>`; }
for (const el of document.querySelectorAll(".controles input, #objetivo, #aceite, #aceite-cond")) el.addEventListener("input", () => mano());
$("instrumento").addEventListener("input", mesa);
$("limpiar").addEventListener("click", () => mano({ limpiar: true }));
$("enfocar").addEventListener("click", () => { $("macro").value = "20000"; $("micro").value = "0"; mano(); });
$("reiniciar").addEventListener("click", () => { for (const el of /** @type {NodeListOf<any>} */ (document.querySelectorAll(".controles input"))) el.value = el.defaultValue; $("aceite").checked = $("aceite-cond").checked = false; $("instrumento").value = "microscopio"; mesa(); });
mesa();

/** @type {any} */ (window).__ollin = { mundo: () => M };
