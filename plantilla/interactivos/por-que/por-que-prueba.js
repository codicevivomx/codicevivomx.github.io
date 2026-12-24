// Página de prueba de kit/por-que.js: los textos de las cinco piezas, con eventos simulados. ?pieza=mechero elige la pieza.
// El recuadro punteado es el lugar del instrumento: se acomoda en la franja libre como la cámara del kit (medirMarco).
import { instalarAvisos } from "../kit/aviso-error.js";
import { crearPorQue } from "../kit/por-que.js";

instalarAvisos("por-que");
const $ = (id) => /** @type {any} */ (document.getElementById(id));
const PIEZAS = ["microscopio", "estereoscopio", "balanza", "mechero", "separacion"];
const pedida = new URLSearchParams(location.search).get("pieza"), pieza = PIEZAS.includes(pedida) ? pedida : PIEZAS[0];
const PQ = crearPorQue({ pieza });
await PQ.listo;
const elegido = () => PQ.momentos()[$("s-momento").selectedIndex];

$("s-pieza").replaceChildren(...PIEZAS.map((p) => new Option(p, p, p === pieza, p === pieza)));
$("s-pieza").addEventListener("change", () => { location.search = `?pieza=${$("s-pieza").value}`; });
$("s-momento").replaceChildren(...PQ.momentos().map((m, k) => new Option(`${k + 1}. ${m.titulo}`, m.id)));

function sinPaso(m) { return Object.entries(m.sale).find(([k]) => k !== "paso"); }
function elegir() {
  const s = elegido().sale, otro = sinPaso(elegido());
  $("b-paso").disabled = !s.paso; $("b-error").disabled = !otro;
  $("b-error").textContent = `Simular ${otro?.[0] || "error"}`;
  $("estado").textContent = `Sale con ${Object.entries(s).map(([k, v]) => `${k} «${v}»`).join(" o ")}.${s.paso || s.error ? "" : " La pieza todavía no avisa este momento."}`;
}
$("s-momento").addEventListener("change", elegir);
$("b-paso").addEventListener("click", () => { const ps = [{ id: elegido().sale.paso }]; PQ.guia(ps, 0); PQ.guia(ps, 1); });
$("b-error").addEventListener("click", () => PQ.ocurrio(...sinPaso(elegido())));
let veces = 0;
$("b-practica").addEventListener("click", () => { $("b-practica").textContent = `Práctica: ${++veces}`; });

function acomodar() {
  const r = document.querySelector(".escena").getBoundingClientRect(), ancho = innerWidth > innerHeight;
  const cajas = (l) => l.map((s) => document.querySelector(s).getBoundingClientRect()).filter((q) => q.height);
  const a = Math.max(...cajas([".barra", "#pasos"]).map((q) => q.bottom)) + 6, b = ancho ? r.bottom - 12 : Math.min(...cajas([".acciones", ".zona-conocer"]).map((q) => q.top)) - 6;
  Object.assign($("instrumento").style, { left: "12px", right: ancho ? "372px" : "12px", top: `${a}px`, height: `${Math.max(0, b - a)}px` });
}
const ro = new ResizeObserver(acomodar);
for (const s of [".escena", ".barra", "#pasos", ".zona-conocer"]) ro.observe(document.querySelector(s));
elegir(); acomodar();
/** @type {any} */ (window).__porque = { PQ, elegir };
