// Página de prueba de Ollin · materia y causas (carril D; docs/ollin-materia.md, parte E). No es una pieza: es para ver
// que el agua, la sal y la arena se mueven con pocos números y que cada evento trae su porqué. Dibujo en 2D, sin three.
// Ganchos para pruebas en window.__ollin. ?calidad=ligera dibuja la superficie con menos puntos; «reducir movimiento»
// (del aparato, o ?movimiento=reducido) la dibuja plana y sin agitador: la física y los eventos son los mismos.
import { crearMundo } from "../kit/ollin/nucleo.js";
import { termico } from "../kit/ollin/termico.js";
import { materia } from "../kit/ollin/materia.js";
import calCalor from "../kit/ollin/datos/calibracion.json" with { type: "json" };
import calMateria from "../kit/ollin/datos/calibracion-materia.json" with { type: "json" };

const $ = (/** @type {string} */ id) => /** @type {any} */ (document.getElementById(id));
const Q = new URLSearchParams(location.search);
const LIGERA = Q.get("calidad") === "ligera", PUNTOS = LIGERA ? 6 : 20;
const quieto = () => Q.get("movimiento") === "reducido" || matchMedia("(prefers-reduced-motion: reduce)").matches;
// el vaso del dibujo: 2 px por milímetro; interior de 64 × 90 mm (valores de prueba, de ningún vaso real)
const PX = 2, R_MM = 32, ALTO_MM = 90, CX = 150, FONDO = 194, VASO_G = 100, MESA_G = 5000;
const EVENTOS = ["oleaje", "se_calma", "derrame", "turbio", "se_aclara", "se_satura", "cristaliza", "se_seca"];
/** @type {any} */ let M = null;
let puesto = 0, dx = 0, vel = 0, agita = -1, fase = 0;
/** @type {any} */ let ultima = null;

function decirFalla(/** @type {unknown} */ err) { const p = $("falla"); p.hidden = false; p.textContent = `Algo falló: ${err instanceof Error ? err.message : err}. Toca «Volver a empezar».`; }
function mesa() {
  $("falla").hidden = true; puesto = 0; dx = 0; vel = 0; agita = -1; ultima = null; $("revolver").value = "0";
  try {
    M = crearMundo({ modulos: [termico, materia], calibracion: { ...calCalor, ...calMateria }, semilla: 1 });
    M.objeto("mesa", { material: "madera", masa_g: MESA_G, area_aire_cm2: 2000, capacidad_mL: 5000, area_superficie_cm2: 100, area_mojada_cm2: 100 });
    M.objeto("vaso", { material: "borosilicato", masa_g: VASO_G, area_aire_cm2: 250, capacidad_mL: 290, area_superficie_cm2: 32, area_mojada_cm2: 130, radio_interior_mm: R_MM, alto_mm: ALTO_MM, derrama_en: "mesa" });
    for (const k of EVENTOS) M.cuando(k, (/** @type {any} */ e) => { ultima = M.porque ? M.porque(e) || e : e; pintarCausa(); });
    M.cuando("ollin_falla", (/** @type {any} */ e) => decirFalla(`«${e.id || "un módulo"}» dejó de simularse`));
    poner({ agua_g: 100 });
    mano(); pintar(); pintarCausa();
  } catch (err) { decirFalla(err); }
}
// lo que sale del estante se anota aparte, para comparar contra lo que el motor dice que hay
function poner(/** @type {any} */ q) {
  try { M.poner("vaso", q); for (const v of [q.agua_g, q.solido_g?.sal, q.solido_g?.arena]) if (v) puesto += v; } catch (err) { decirFalla(err); }
}
function mano() {
  const vueltas = Number($("revolver").value);
  $("revolver").nextElementSibling.textContent = vueltas ? `${vueltas.toFixed(1)} vueltas/s` : "quieto";
  try { M.revolver("vaso", { giro_rad_s: vueltas * 2 * Math.PI }); } catch (err) { decirFalla(err); }
}

const f = (/** @type {number} */ x, d = 1) => x.toFixed(d).replace("-", "−");
function pintar() {
  if (!M) return;
  const v = M.ver("vaso"), sinMov = quieto(), y0 = FONDO - v.nivel_mm * PX, R = R_MM * PX;
  // la superficie: plano inclinado + hundimiento del remolino (paraboloide que conserva el volumen)
  let d = `M${CX - R} ${FONDO}H${CX + R}`;
  const tg = sinMov ? 0 : Math.tan(v.superficie_grados_x * Math.PI / 180), hd = sinMov ? 0 : v.hundimiento_mm * PX;
  for (let k = PUNTOS; k >= 0; k--) { const u = k / PUNTOS * 2 - 1, y = y0 - tg * u * R - hd * (u * u - 0.5); d += `L${(CX + u * R).toFixed(1)} ${Math.min(FONDO, Math.max(14, y)).toFixed(1)}`; }
  d += "Z";
  $("liquido").setAttribute("d", v.liquido_mL > 0.05 ? d : ""); $("turbio").setAttribute("d", v.liquido_mL > 0.05 ? d : "");
  $("turbio").setAttribute("opacity", Math.min(0.75, v.turbidez_g_L / 80).toFixed(2));
  const p = v.pila, pr = p.radio_mm * PX, pa = p.alto_mm * PX, copete = Math.min(pa, R * 0.67);
  $("pila").setAttribute("d", p.g > 0.01 ? (pr < R ? `M${CX - pr} ${FONDO}L${CX} ${FONDO - pa}L${CX + pr} ${FONDO}Z` : `M${CX - R} ${FONDO}V${FONDO - pa + copete}L${CX} ${FONDO - pa}L${CX + R} ${FONDO - pa + copete}V${FONDO}Z`) : "");
  const gira = Number($("revolver").value) > 0;
  $("agitador").hidden = !gira || sinMov;
  if (gira && !sinMov) { const x = CX + Math.sin(fase) * R * 0.6; $("agitador").setAttribute("d", `M${x.toFixed(1)} ${FONDO - 6}L${(x + 14).toFixed(1)} 2`); }
  $("vaso").setAttribute("transform", `translate(${dx.toFixed(1)} 0)`);
  const enMesa = M.masa_g("mesa") - MESA_G;
  $("charco").setAttribute("rx", Math.min(140, Math.sqrt(Math.max(0, enMesa)) * 14).toFixed(1));
  $("l-agua").textContent = `${f(v.liquido_mL)} mL`; $("l-disuelta").textContent = `${f(v.disuelto_g.sal || 0, 2)} g`; $("l-sal").textContent = `${f(v.solido_g.sal || 0, 2)} g`;
  $("l-arena").textContent = `${f(v.arena_suspendida_g, 2)} g`; $("l-ola").textContent = `${f(v.ola_mm)} mm`; $("l-mesa").textContent = `${f(enMesa, 2)} g`;
  const m = v.derramando ? "Se está derramando: la orilla del agua pasó el borde."
    : v.liquido_mL < 0.05 ? "El vaso está vacío."
      : !v.en_calma ? "El agua se mueve; se calma sola."
        : v.turbio ? "El agua está turbia: hay arena en suspensión. Deja de revolver y espera."
          : v.saturado ? "El agua ya no admite más sal: lo que eches se queda en el fondo."
            : (v.solido_g.sal || 0) > 0.01 ? "Hay sal en el fondo: se disuelve poco a poco. Revuelve para que sea más rápido." : "En calma.";
  if ($("mensaje").textContent !== m) $("mensaje").textContent = m;
  // la cuenta: lo que salió del estante contra lo que hay en el vaso, en la mesa y lo que se fue como vapor
  let vapor = 0; for (const id of ["vaso:contenido", "mesa:contenido"]) for (const r of M.balance(id)) if (r.libro.startsWith("masa") && r.a === "ambiente") vapor += r.cantidad * 1e3;
  const enVaso = M.masa_g("vaso") - VASO_G, suma = enVaso + enMesa + vapor;
  $("m-puesto").textContent = `${f(puesto, 3)} g`; $("m-suma").textContent = `${f(suma, 3)} g`;
  $("m-detalle").textContent = `Vaso ${f(enVaso, 3)} g · mesa ${f(enMesa, 3)} g · vapor ${f(vapor, 3)} g · diferencia ${f(suma - puesto, 6)} g`;
}
// la causa tal como la entrega el motor: clave, números, regla y qué la cambiaría. Sin redactar
function pintarCausa() {
  const c = ultima, dl = $("c-datos"), ul = $("c-cambia");
  dl.textContent = ""; ul.textContent = ""; $("c-regla").textContent = "";
  if (!c) { $("c-evento").textContent = "Todavía no pasa nada."; return; }
  $("c-evento").textContent = c.causa ? `Evento «${c.evento}» en «${c.id}» · causa: ${c.causa}` : `Evento «${c.evento}» en «${c.id}» (este evento todavía no declara su causa).`;
  for (const [k, x] of Object.entries(c.datos || {})) { const div = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd"); dt.textContent = k; dd.textContent = typeof x === "number" ? f(x, 2) : String(x); div.append(dt, dd); dl.append(div); }
  if (c.regla) $("c-regla").textContent = `regla: ${c.regla}`;
  for (const q of c.que_lo_cambiaria || []) { const li = document.createElement("li"); li.textContent = `${q.que}: ${q.hacia === "mas" ? "más" : "menos"}${q.hasta === null || q.hasta === undefined ? "" : ` (hasta ${f(q.hasta, 2)})`}`; ul.append(li); }
}

$("echar-sal").addEventListener("click", () => poner({ solido_g: { sal: 5 } }));
$("echar-arena").addEventListener("click", () => poner({ solido_g: { arena: 5 } }));
$("verter").addEventListener("click", () => poner({ agua_g: 25 }));
$("sacudir").addEventListener("click", () => { try { M.sacudir("vaso", { golpe_x_m_s: 0.25 }); } catch (err) { decirFalla(err); } });
$("revolver").addEventListener("input", mano);
$("reiniciar").addEventListener("click", mesa);
// arrastrar el vaso de lado: cada cambio de velocidad de la mano es un golpe para el líquido
{
  const svg = $("dibujo"); let toma = 0, x0 = 0, dx0 = 0, tAntes = 0, activo = false;
  const aMm = (/** @type {number} */ clientX) => clientX * 300 / svg.getBoundingClientRect().width / PX;      // px de pantalla → mm de la mesa
  $("vaso").addEventListener("pointerdown", (/** @type {PointerEvent} */ e) => { activo = true; toma = e.pointerId; x0 = aMm(e.clientX); dx0 = dx; tAntes = e.timeStamp; vel = 0; $("vaso").setPointerCapture(toma); });
  $("vaso").addEventListener("pointermove", (/** @type {PointerEvent} */ e) => {
    if (!activo || e.pointerId !== toma) return;
    const nuevo = Math.max(-70, Math.min(70, dx0 + (aMm(e.clientX) - x0) * PX)), dt = (e.timeStamp - tAntes) / 1000; if (!(dt > 0.004)) return;
    const v = (nuevo - dx) / PX / 1000 / dt;                                    // m/s
    try { M.sacudir("vaso", { golpe_x_m_s: Math.max(-0.5, Math.min(0.5, v - vel)) }); } catch (err) { decirFalla(err); }
    vel = v; dx = nuevo; tAntes = e.timeStamp;
  });
  const suelta = (/** @type {PointerEvent} */ e) => { if (!activo || e.pointerId !== toma) return; activo = false; try { M.sacudir("vaso", { golpe_x_m_s: Math.max(-0.5, Math.min(0.5, -vel)) }); } catch (err) { decirFalla(err); } vel = 0; };
  $("vaso").addEventListener("pointerup", suelta); $("vaso").addEventListener("pointercancel", suelta);
}
mesa();

let antes = performance.now(), cuadros = 0, tCps = antes, cps = 0;
function cuadro(/** @type {number} */ ahora) {
  const ms = ahora - antes; antes = ahora;
  if (M && !document.hidden) {
    try {
      M.cuadro(ms);
      // el remolino agita: la disolución del térmico lo toma de aquí (solo cuando cambia, para no llenar la bitácora)
      const a = Math.round(M.ver("vaso").agita * 20) / 20; if (a !== agita) { agita = a; M.agitar("vaso", a); }
    } catch (err) { decirFalla(err); }
    fase += ms / 1000 * Number($("revolver").value) * 2 * Math.PI;
    pintar();
  }
  cuadros++; if (ahora - tCps >= 1000) { cps = cuadros * 1000 / (ahora - tCps); cuadros = 0; tCps = ahora; }
  requestAnimationFrame(cuadro);
}
requestAnimationFrame(cuadro);

/** @type {any} */ (window).__ollin = { mundo: () => M, cps: () => cps, puesto: () => puesto, causa: () => ultima };
