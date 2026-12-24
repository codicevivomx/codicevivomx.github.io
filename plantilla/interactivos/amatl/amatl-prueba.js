// Página de prueba de Amatl (kit/cuaderno.js) y Tlamatini (crearTlamatini en kit/guiame.js). No es una pieza: el
// experimento es pura geometría (altura = volumen ÷ área de la base), así que no lleva datos que citar.
import { crearAjustes } from "../kit/ajustes-pantalla.js";
import { instalarAvisos, proteger } from "../kit/aviso-error.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { leerDatos } from "../kit/datos.js";
import { crearGuiame, crearTlamatini } from "../kit/guiame.js";
import { contexto2d } from "../kit/lienzo-seguro.js";
import DATOS from "./amatl.json" with { type: "json" };

instalarAvisos("amatl");
const $ = (id) => /** @type {any} */ (document.getElementById(id));
const ANCHO = 50, ANGOSTO = 10;                      // área de la base de cada vaso, cm²
const L = leerDatos(DATOS);                          // todo lo declarado vive en amatl.json, como en una pieza

let E = { ...L.inicial };
const estado = (t) => { $("estado").textContent = t; };
const A = crearAjustes({ boton: $("barra") });
const C = crearCuaderno({ datos: DATOS, boton: $("barra"), aviso: estado });
const T = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, cambio, recordar: DATOS.id,
  alGuardar: (r) => C.guardar({ tipo: "medicion", titulo: r.pregunta, imagen: $("vista"), alt: "Los dos vasos al comparar", datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) });
L.guiame = T.conPasos(L.guiame);
const G = crearGuiame({ pasos: L.guiame, sesion: null, listo: "Resolviste el misterio: el vaso alto no tenía más agua.", arranque: L.inicial, aplicar: (a) => { E = { ...a }; } });
G.llenarLista();

function pintar() {
  const c = $("vista"), k = Math.min(2, devicePixelRatio || 1), W = Math.round(c.clientWidth * k), H = Math.round(c.clientHeight * k);
  if (!W || !H) return;
  if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
  const g = contexto2d(c), cm = Math.min(H * 0.82 / 12, W * 0.9 / 13), piso = H * 0.92;                  // 12 cm de alto y 13 de ancho
  g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
  for (const [x, area, mL] of [[0.3, ANCHO, E.ancho_mL], [0.72, ANGOSTO, E.angosto_mL]]) {
    const an = Math.sqrt(area) * cm, x0 = W * x - an / 2, al = (mL / area) * cm;
    g.fillStyle = "#9CC7DB"; g.fillRect(x0, piso - al, an, al);
    g.strokeStyle = "#1c2333"; g.lineWidth = 2 * k; g.beginPath(); g.moveTo(x0, piso - 11 * cm); g.lineTo(x0, piso); g.lineTo(x0 + an, piso); g.lineTo(x0 + an, piso - 11 * cm); g.stroke();
  }
}
function cambio() { pintar(); G.evaluar(E); }
function guiar(v) { $("pasos").hidden = !v; $("b-guia").setAttribute("aria-pressed", String(v)); G.reiniciar(v); cambio(); }
const misterio = () => T.misterio({ alInvestigar: () => guiar(true) });

const BOTONES = {
  "b-llenar": () => { if (E.ancho_mL + E.angosto_mL) return estado("Ya echaste el agua."); E.ancho_mL = 100; estado("100 mL en el vaso ancho: 2 cm de alto."); cambio(); },
  "b-verter": async () => {
    if (!E.ancho_mL) return estado("No hay agua en el vaso ancho.");
    E.angosto_mL = E.ancho_mL; E.ancho_mL = 0; estado("100 mL en el vaso angosto: 10 cm de alto."); cambio();
    await C.hallazgo("misma_agua", { imagen: $("vista"), alt: "El agua en el vaso angosto", datos: [["Volumen", "100 mL"], ["Altura", "10 cm"]] });
  },
  "b-reiniciar": () => { E = { ...L.inicial }; if (G.G.activa) G.reiniciar(true); estado("De nuevo, sin agua."); cambio(); },
  "b-misterio": misterio,
  "b-guia": () => guiar(!G.G.activa),
  "b-foto": () => (E.ancho_mL + E.angosto_mL ? C.guardar({ tipo: "foto", titulo: "Los dos vasos", imagen: $("vista"), alt: "Los dos vasos" })
    : C.hallazgo("vaso_vacio", { imagen: $("vista"), alt: "Los dos vasos vacíos" })),
  "b-medir": () => { const e = L.derivar(E); return C.guardar({ tipo: "medicion", titulo: "Altura del agua", datos: [["Vaso ancho", `${E.ancho_mL / ANCHO} cm`], ["Vaso angosto", `${e.altura_angosto} cm`]] }); },
  "b-dibujar": () => C.dibujar({ titulo: "Mis dos vasos" }),
};
for (const [id, f] of Object.entries(BOTONES)) $(id).addEventListener("click", proteger(f, id));
new ResizeObserver(proteger(pintar, "medir")).observe($("vista"));
pintar(); estado("Echa agua, toma una foto o abre el cuaderno.");
misterio();
/** @type {any} */ (window).__amatl = { C, T, G, A, L, estado: () => E };
