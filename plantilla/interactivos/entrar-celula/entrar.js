// «Entrar a la célula» (prototipo, carril B, 23 dic 2026). Un solo viaje, sin cortes:
//   microscopio → lente → campo real (foto a 400×) → una célula → adentro → y de regreso.
// Dos escenas y una sola cámara. El cambio de una a otra ocurre con el ojo pegado al lente, cuando las dos pintan
// exactamente lo mismo (campo.js). Lo que pasa adentro lo decide Ollin (agua-ollin.js): aquí no hay ninguna animación grabada del agua.
import * as THREE from "three";
import { crearSonido, callar } from "../kit/caquiztli.js";
import { SALIDA } from "./salida.js";
import { crearCalidad } from "../kit/calidad.js";
import { crearAjustes } from "../kit/ajustes-pantalla.js";
import { leer, movimientoReducido } from "../kit/ajustes.js";
import { alternarSonido, sonidoActivo, vibrar } from "../kit/sonido.js";
import { crearControles, limitarVibracion, VIBRA } from "../kit/maitl-controles.js";
import { leerTacto } from "../kit/tacto.js";
import datosTacto from "./tacto.json" with { type: "json" };
import { crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { crearAgua } from "./agua-ollin.js";
import { crearManoGota } from "./mano-gota.js";
import { TLAMATINI, CUADERNO, VIDA_REAL } from "./aprende.js";
import { FOTO, FUENTES, celulas, dentroDe } from "./datos.js";
import { crearCampo, crearPlano } from "./campo.js";
import { crearAparato, LENTE, EJE, PUPILA } from "./aparato.js";
import { crearCelula3D } from "./celula3d.js";
import { crearMezcla } from "./mezcla-agua.js";
import { crearMovimiento } from "./moverse.js";

const $ = (id) => /** @type {any} */ (document.getElementById(id)), Q_URL = new URLSearchParams(location.search);
const limita = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mezcla = (a, b, k) => a + (b - a) * k;
const suave = (a, b, x) => { const t = limita((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const FOV = 46, FOV_DENTRO = 74;
const SO = crearSonido({ pieza: "ph" }), SO_MICRO = crearSonido({ pieza: "microscopio" }), SO_AGUA = crearSonido({ pieza: "termometro" });      // el mando de enfoque y entrar al agua ya tienen su sonido en otras piezas
$("fuentes").replaceChildren(...FUENTES.map(([t, d, u]) => { const li = document.createElement("li"), b = document.createElement("b"), a = document.createElement("a"); b.textContent = t; a.textContent = d; a.href = u; a.target = "_blank"; a.rel = "noopener"; li.append(b, a); return li; }));
$("credito").textContent = FOTO.credito;

// ---------------------------------------------------------------- estado
let completo = false, bajo = false;                              // completo: ya vio salir y regresar el agua · bajo: el ojo ya cruzó la pared
let etapa = "portada";                                          // portada · viaje · campo · entra · dentro · sale
let nivel = "alta", W = 1, H = 1, tan = 0.2, base = 0.2, D0 = 1000, sube = 0;      // sube: px que se sube la imagen para que el texto de abajo no la tape
let listo = false;                                             // el 3D ya cargó completo: antes de eso, o si falló, nadie lo toca
let R, S1, S2, plano, U, celula = null, elegida = "A", mueve = /** @type {any} */ (null), volviendo = 0;
let p = 0, pMeta = 0, e = 0, eMeta = 0, foco = 9, focoMeta = 9, nitido = false, soltado = true;
const vista = { x: 0, y: 0, z: 1 }, CAE = 1.25, GOTA = 10;             // lo que tarda en caer la gota (s) y su tamaño (µm: dibujada mucho más chica de lo que es)
/** @type {ReturnType<typeof crearMezcla> | null} */ let mezclaAgua = null;
const agua = { o: crearAgua(), modo: "", quieto: 0, flujo: 0, t: 9, cayo: true, sale: false, vDe: 1, lleno: 1, vista: 9 };
const cam1 = new THREE.PerspectiveCamera(FOV, 1, 0.002, 6), cam2 = new THREE.PerspectiveCamera(FOV, 1, 0.4, 6000);
const reducido = () => movimientoReducido();

function poner(et) {
  etapa = et; document.body.dataset.etapa = et;
  const oscuro = et === "campo" || et === "entra" || et === "dentro" || (et === "sale" && p > 0.5);
  document.body.dataset.tema = oscuro ? "oscuro" : "claro";
  $("b-regresar").hidden = !(et === "campo" || et === "dentro"); $("b-regresar").setAttribute("aria-label", et === "dentro" ? "Salir de la célula" : "Regresar al microscopio");
  $("chapa").hidden = !(et === "campo" || et === "entra" || et === "dentro"); chapa();
  $("b-cuaderno").hidden = et !== "viaje"; $("credito").hidden = et !== "campo"; $("enfoque").hidden = !(et === "campo" && !nitido); guiar();
}
/** qué se está viendo: la foto manda hasta que se abre la célula */
function chapa() { const t = etapa === "campo" || e < 0.3 ? "400× · foto real" : "Modelo · acelerado"; if ($("chapa").textContent !== t) $("chapa").textContent = t; }
/** una sola instrucción y, si hace falta, un solo botón */
function guiar() {
  const [t, b, principal = true] = pregunta ? ["", ""] : {
    portada: ["Entra a una célula de cebolla.", "Empezar"],
    viaje: completo ? [VIDA_REAL, "Entrar otra vez", false] : ["Desliza hacia arriba para acercarte al lente.", "Acercar", false],
    campo: nitido ? ["Toca una célula morada.", ""] : ["Enfoca hasta ver las orillas.", ""],
    entra: ["", ""], sale: ["", ""],
    dentro: { "": ["Estás dentro de la vacuola. Toca algo para acercarte.", "Echar agua con sal afuera"], sal: [agua.sale ? "Afuera hay más sal. El agua de la célula se sale." : "", ""], seca: ["La célula se encogió. Su pared, que es dura, se quedó en su lugar.", "Echar agua sola afuera"], agua: [agua.sale ? "El agua regresa a la vacuola." : "", ""], llena: ["Llena otra vez: la membrana toca la pared.", "Salir de la célula"] }[agua.modo],
  }[etapa];
  if ($("haz").textContent !== t) $("haz").textContent = t; $("haz").hidden = !t;
  $("b-haz").hidden = !b; $("b-haz").textContent = b; $("b-haz").classList.toggle("principal", principal); $("b-haz").classList.toggle("sobre", !principal); $("b-haz").classList.toggle("con-gota", hayGota());
  const c = etapa === "dentro" && !pregunta ? comparo : ""; if ($("comparo").textContent !== c) $("comparo").textContent = c; $("comparo").hidden = !c; situarGota(); cerrarConPepino();
}
/** el cierre: lo que dice la frase, dibujado. Se pide hasta que hace falta, empieza al llegar y cada vuelta lo ve desde el principio */
let vueltas = 0;
function cerrarConPepino() {
  const f = $("pepino"), i = /** @type {HTMLImageElement} */ (f.querySelector("img")), toca = etapa === "viaje" && completo; if (!toca) { f.hidden = true; delete f.dataset.va; return; }
  if (f.dataset.va) return; f.dataset.va = "si"; i.onload = () => { f.hidden = !f.dataset.va; }; i.src = new URL(`pepino.svg?v=${++vueltas}${reducido() ? "#quieto" : ""}`, document.baseURI).href;
}
// la sombra de abajo guarda el alto de lo último que se leyó, para no encogerse mientras se desvanece
new ResizeObserver(() => { const a = document.querySelector(".abajo"); if (a.querySelector(":scope > :not([hidden])")) a.style.setProperty("--alto", `${a.offsetHeight}px`); }).observe(document.querySelector(".abajo"));

// ---------------------------------------------------------------- arranque: el 3D se pide al tocar «Empezar»
const Q = crearCalidad({ alCambiar: () => { if (listo) { if (Q.nivel === "ligera") nivel = "ligera"; ajustar(); } } });
nivel = ["ligera", "alta", "deluxe"].includes(Q_URL.get("calidad") || "") ? /** @type {string} */ (Q_URL.get("calidad")) : Q.nivel === "ligera" ? "ligera" : "alta";
const dpr = () => Math.min(devicePixelRatio || 1, { ligera: 1, alta: Q.nivel === "media" ? 1.5 : 2, deluxe: 2.5 }[nivel]);

/** un archivo que no llegó, con su nombre: la portada lo distingue de un aparato sin 3D @template T @param {string} archivo @param {Promise<T>} promesa @returns {Promise<T>} */
const trae = (archivo, promesa) => promesa.catch((err) => {
  // three rechaza la foto con un Event; el modelo, con la respuesta del servidor (404) o con el error de red de cada navegador
  if (!(err instanceof Event) && !err?.response && !(err instanceof TypeError && /fetch|load|network|stream/i.test(err.message))) throw err;
  throw Object.assign(new Error(`no cargó ${archivo}${err.message ? ` (${err.message})` : ""}`), { falta: archivo });
});
export async function empezar() {
  if (!sonidoActivo() && leer("volumen") > 0) alternarSonido();      // el navegador solo deja sonar después de un toque: este
  R ||= new THREE.WebGLRenderer({ canvas: $("lienzo"), antialias: nivel !== "ligera", alpha: true, powerPreference: "high-performance" });
  R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1; R.autoClear = true;
  const foto = await trae(FOTO.archivos[nivel].split("/").pop(), new THREE.TextureLoader().loadAsync(new URL(FOTO.archivos[nivel], import.meta.url).href));
  U = crearCampo(foto); S1 = await trae("microscopio-ligera.glb", crearAparato(R, U, { nivel }));
  S2 = new THREE.Scene(); plano = crearPlano(U); S2.add(plano.malla);
  await respiro(); levantar("A", true); ajustar(); await respiro();
  // los sombreadores se compilan aparte y se espera a que estén: si se pinta antes, el navegador se queda trabado hasta que acaban
  await Promise.all([R.compileAsync(S1.escena, cam1), R.compileAsync(S2, cam2), mezclaAgua.compila()]);
  probarMezcla(); await respiro(); calentar(); await respiro();
  listo = true; verCalidad(); poner("viaje"); requestAnimationFrame(ciclo);
  $("lienzo").classList.add("listo"); $("fija").classList.add("se-va"); setTimeout(() => { $("fija").hidden = true; }, 600);
}
/** deja que la página pinte y atienda el dedo entre un trabajo y otro */
const respiro = () => new Promise((r) => setTimeout(r, 0));
/** una pasada del agua, de una vez: que la primera gota no se trabe */
function probarMezcla() { mezclaAgua.paso(0.03, 1, 1); celula.U.tMezcla.value = mezclaAgua.textura(); mezclaAgua.reinicia(); }
function levantar(id, sinProbar = false) {
  if (celula && elegida === id && celula.nivel === nivel) return;
  const vieja = celula; elegida = id; mezclaAgua?.soltar(); mezclaAgua = null; agua.lleno = 1;
  const vecinas = Object.values(celulas).filter((c) => c.id !== id).map((c) => ({ color: c.color, dentro: (x, y) => dentroDe(c.contorno, x, y) }));
  celula = Object.assign(crearCelula3D(celulas[id], { nivel, vecinas }), { nivel }); celula.grupo.visible = false; S2.add(celula.grupo); plano.recortar(id);
  mezclaAgua = crearMezcla(R, nivel, celula.U.tRuido.value); if (!sinProbar) probarMezcla();
  const antes = mueve; mueve = crearMovimiento(celula); if (antes && vieja.id === id) { celula.poner(agua.o.V); mueve.en(antes.ojo); Object.assign(mueve.mira, antes.mira); } celula.id = id;
  if (vieja) { S2.remove(vieja.grupo); vieja.soltar(); }                    // hasta el final: así los sombreadores ya compilados se reusan
}
/** pinta una vez, en una esquina y detrás de la portada, todo lo que después aparece a medio camino: si se compila en ese momento, la vista se traba */
function calentar() {
  const g = celula.grupo, v = g.children.map((m) => m.visible); g.visible = true; for (const m of g.children) m.visible = true;
  R.setViewport(0, 0, 8, 8); cam2.position.copy(mueve.ojo); cam2.lookAt(celula.centro); R.render(S2, cam2); g.children.forEach((m, i) => { m.visible = v[i]; }); g.visible = false; R.setViewport(0, 0, W, H);
}
function ajustar() {
  W = innerWidth; H = innerHeight; R.setPixelRatio(dpr()); R.setSize(W, H, false);
  for (const c of [cam1, cam2]) c.aspect = W / H;
  const tv = Math.tan((FOV * Math.PI) / 360), ancha = W > H; base = Math.min(tv, (tv * W) / H); tan = base * (ancha ? 0.8 : 0.94); sube = Math.round(H * (ancha ? 0.085 : 0.03));
  for (const c of [cam1, cam2]) c.setViewOffset(W, H, 0, sube, W, H);
  D0 = FOTO.radioUm / tan; if (S1) S1.uL.uTan.value = tan;
}
addEventListener("resize", () => { if (R) { ajustar(); situarGota(); } });

// ---------------------------------------------------------------- la cámara
const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3(), ARRIBA = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
const q0 = new THREE.Quaternion(), qA = new THREE.Quaternion(), q1 = new THREE.Quaternion(), M = new THREE.Matrix4(), giro = new THREE.Quaternion(), O = new THREE.Vector3();
const hacia = (q, dir, arriba) => q.setFromRotationMatrix(M.lookAt(O, dir, arriba));

function camaraMicro(t) {
  const k = suave(0, 1, p), chico = Math.min(1, W / H), d0 = 0.0375 / (2 * base * mezcla(0.5, 0.66, 1 - chico)), ac = Math.sin(t * 0.35) * 0.05 * (1 - k);
  v1.set(0.62 + ac, 0.62, 0.86).normalize();                      // de dónde se mira al empezar: de lado y desde arriba
  const a = suave(0, 0.86, p); v1.lerp(EJE, a).normalize();
  const d = d0 * Math.pow(PUPILA / d0, k);                        // acercarse a paso parejo: cada tanto, la mitad de lo que falta
  cam1.position.copy(LENTE).addScaledVector(v1, d);
  v2.copy(LENTE).addScaledVector(v3.set(-0.006, -0.036, -0.012), (1 - a) * (d0 / 0.19)); cam1.up.copy(ARRIBA); cam1.lookAt(v2);
  cam1.near = Math.max(0.0015, d * 0.08); cam1.fov = FOV; cam1.updateProjectionMatrix(); S1.uL.uCerca.value = suave(0.45, 0.95, p); S1.apagar(suave(0.84, 0.97, p));
}
function camaraCelula(t) {
  const c = celula, k1 = suave(0, 0.46, e), k2 = suave(0.3, 1, e), h = (Math.exp(-6 * e) - Math.exp(-6)) / (1 - Math.exp(-6)), D = D0 / vista.z;
  hacia(q0, v1.set(0, 0, -1), ARRIBA); if (e <= 0) { cam2.quaternion.copy(q0); cam2.position.set(vista.x, vista.y, D); cam2.fov = FOV; cam2.near = 1; cam2.updateProjectionMatrix(); return; }
  hacia(qA, v1.set(0, 0, -1), c.eje); hacia(q1, c.eje, Z);
  c.ojo(mueve.fuera, e < 0.75); const flota = reducido() ? 0 : limita((mueve.pared() - 1.2) / 4);            // flota un poco, menos junto a la pared
  v2.copy(mueve.ojo); v2.x += Math.sin(t * 0.31) * 0.5 * flota; v2.z += Math.sin(t * 0.43) * 0.6 * flota;
  cam2.position.set(mezcla(vista.x, v2.x, suave(0, 0.55, e)), mezcla(vista.y, v2.y, suave(0, 0.55, e)), v2.z + (D - v2.z) * h);
  cam2.quaternion.copy(q0).slerp(qA, k1).slerp(q1, k2);
  const k = suave(0.8, 1, e); giro.setFromAxisAngle(Z, mueve.mira.yaw * k); cam2.quaternion.premultiply(giro); cam2.quaternion.multiply(giro.setFromAxisAngle(v1.set(1, 0, 0), mueve.mira.pitch * k));
  cam2.fov = mezcla(FOV, FOV_DENTRO, suave(0.25, 1, e)); cam2.near = mezcla(1, 0.4, suave(0.2, 0.5, e)); cam2.updateProjectionMatrix();
}

// ---------------------------------------------------------------- la gota en la mano (Maitl), la pregunta (Tlamatini) y el cuaderno (Amatl)
// La gota descansa en el botón. Con el dedo se lleva hacia arriba; con un toque sube sola por el mismo camino. Arriba espera la predicción y cae.
let pregunta = "", comparo = "", caeCuando = false, retrato = "", solto = 9, arrastra = /** @type {any} */ (null), arrastro = false; const lugarGota = [0, 0];
const MANO = crearManoGota({ casa: () => lugarGota, arriba: () => [W / 2, H * (W > H ? 0.24 : 0.2)], alLlegar: () => { if (caeCuando) soltarla(); } });
const T = crearTlamatini(TLAMATINI.tlamatini, { cambio: () => { if (pregunta && PREDICE[pregunta].prediccion() !== null) contesto(); } });
const PREDICE = /** @type {Record<string, any>} */ ({ sal: T.repetir("sal", { en: $("pregunta") }), agua: T.repetir("agua", { en: $("pregunta") }) });
let avisoT = 0; const C = crearCuaderno({ pieza: "entrar-celula", nombre: CUADERNO.nombre, coleccion: CUADERNO.coleccion, aviso: (/** @type {string} */ t) => { $("aviso").textContent = t; $("aviso").hidden = false; clearTimeout(avisoT); avisoT = setTimeout(() => { $("aviso").hidden = true; }, 2600); } });
const cual = () => (agua.modo === "" ? "sal" : agua.modo === "seca" ? "agua" : ""), hayGota = () => etapa === "dentro" && !pregunta && !!cual();
/** dónde descansa: al inicio del botón que la nombra */
function situarGota() { if (!hayGota()) return; const r = $("b-haz").getBoundingClientRect(); lugarGota[0] = r.left + r.height * 0.56; lugarGota[1] = r.top + r.height / 2; if (!MANO.enMano && MANO.donde !== "camino") MANO.poner("casa"); }
function preguntar() { pregunta = cual(); caeCuando = false; [...$("pregunta").children].forEach((c, i) => { c.hidden = i !== (pregunta === "sal" ? 0 : 1); }); $("pregunta").hidden = false; guiar(); }
function contesto() { caeCuando = true; $("pregunta").hidden = true; if (MANO.donde === "arriba") soltarla(); }
function soltarla() { const q = pregunta; caeCuando = false; pregunta = ""; comparo = ""; solto = 0; ponerGota(q === "sal"); }
/** se arrepintió: la pregunta se quita y la gota queda otra vez en su lugar */
function dejarla() { pregunta = ""; caeCuando = false; $("pregunta").hidden = true; MANO.poner("casa"); guiar(); }
/** al terminar: lo que dijo y el porqué; y el descubrimiento, con la foto de lo que está viendo */
function comparar(/** @type {string} */ id) { const r = PREDICE[id].mirar({ V: agua.o.V, minimo: agua.o.minimo }), p = TLAMATINI.tlamatini.predicciones.find((x) => x.id === id); comparo = `${r ? `Predijiste: ${r.predijiste}. ` : ""}${p?.porque ?? ""}`; retrato = id === "sal" ? "despegada" : "llena"; }
function pintarGota() { const s = $("gota"), cae = solto < 0.32, ve = hayGota() || !!pregunta || cae; if (s.hidden === ve) s.hidden = !ve; if (!ve) return; const p = MANO.ver(), a = MANO.donde === "casa" ? 0 : 1; s.classList.toggle("va", !!a); s.classList.toggle("espera", MANO.donde === "arriba"); s.style.transform = `translate(${p.x.toFixed(1)}px, ${(p.y + (cae ? 1400 * solto * solto : 0)).toFixed(1)}px)`; s.style.opacity = cae ? String(1 - solto / 0.32) : ""; }                     // al soltarla cae y se pierde de vista: sigue la de la escena
/** la foto, cuadrada y centrada en lo que se mira: así llena su cuadro en el cuaderno */
function cuadrada() { const l = $("lienzo"), w = l.width, h = l.height, s = Math.min(w, h), c = document.createElement("canvas"); c.width = c.height = Math.min(800, s); /** @type {CanvasRenderingContext2D} */ (c.getContext("2d")).drawImage(l, (w - s) / 2, limita((h - s) / 2 - (sube * h) / H, 0, h - s), s, s, 0, 0, c.width, c.height); return c; }
let conSal = 1;                                                 // lo encogida que estaba en la foto de la sal: las dos páginas dicen lo mismo
function apuntar() {
  const id = retrato, pc = (/** @type {number} */ v) => `${Math.round(v * 100)} %`; retrato = ""; if (hold) return; if (id === "despegada") conSal = agua.o.V;
  const datos = { vacuola: [["Llena", "100 %"]], despegada: [["Llena", "100 %"], ["Con sal", pc(conSal)]], llena: [["Con sal", pc(conSal)], ["Llena otra vez", pc(agua.o.V)]] }[id];
  guardando = C.hallazgo(id, { imagen: cuadrada(), alt: "Lo que veías adentro de la célula", datos: [...datos, ["Qué se mide", "el tamaño de lo de adentro, en un modelo acelerado"]] });
}

// ---------------------------------------------------------------- el agua: la decide Ollin
function ponerGota(sal) {
  agua.modo = sal ? "sal" : "agua"; agua.quieto = 0; agua.t = agua.vista = agua.lleno = 0; agua.cayo = false; agua.sale = false; mezclaAgua?.reinicia(); agua.vDe = agua.o.V; volviendo = 0; movio = false;
  const c = celula, a = Math.min(c.xMax - 14, (mueve.ojo.x - c.centro.x) * c.eje.x + (mueve.ojo.y - c.centro.y) * c.eje.y + 19), g = c.enEje(a); c.U.uGolpe.value.set(g.x, g.y); c.U.uCae.value.set(a, 0); c.U.uBano.value.set(0, sal ? 0 : 1, sal ? 1 : 0);
  if (!reducido()) mueve.inclina(0, 0.82, 3.4);                            // se voltea hacia arriba, por donde se entró: de ahí cae la gota
  guiar();
}
/** la gota ya tocó la célula, por fuera: de aquí en adelante manda Ollin */
function mojar() {
  const sal = agua.modo === "sal"; agua.cayo = true; agua.o.gota(sal); SO.suena("gota.cae");
}
const salado = () => agua.o.salado;
/** cómo se ve el agua de afuera: la gota y hasta dónde rodeó a la célula (eso lo da la concentración que calcula Ollin) */
function banar() {
  const u = celula.U, k = limita(agua.t / CAE), z = celula.techo, tras = agua.t - CAE, D = 1.5, cayendo = agua.modo && tras < D && (!reducido() || agua.cayo) && !(reducido() && tras > 0);
  // cae cada vez más rápido, toca, se aplasta y se deshace: lo que pierde es lo que la mezcla recibe
  u.uDeshace.value = suave(0, D, Math.max(0, tras)); u.uGota.value.set(u.uGolpe.value.x, u.uGolpe.value.y, z + (tras < 0 ? mezcla(GOTA * 7, GOTA * 0.9, k * k) : GOTA * (0.9 - 0.75 * suave(0, D, tras))), cayendo ? GOTA : 0);
  const s = agua.modo === "sal" ? salado() : 1 - salado(), L = celula.LARGO + 75, listo = agua.modo === "seca" || agua.modo === "llena"; u.uBano.value.x = !agua.cayo ? -30 : listo || agua.lleno >= 1 ? 500 : Math.max(s, suave(-0.2, 1.7, tras) * 0.2) * L;
  // cuando ya hay la misma sal en todos lados, los hilos se borran poco a poco
  const dt = Math.max(0, Math.min(1.2, agua.t - agua.vista)); agua.vista = agua.t; if (reducido()) agua.lleno = agua.cayo ? 1 : 0; else if (agua.cayo && s > 0.95) agua.lleno = Math.min(1, agua.lleno + dt / 2.6); u.uLleno.value = agua.cayo ? suave(0, 1, agua.lleno) : 0;
  if (agua.modo && agua.cayo && agua.lleno < 1 && dt > 0 && mezclaAgua) { mezclaAgua.paso(dt, u.uBano.value.x, tras < D * 0.8 ? GOTA * mezcla(0.35, 1.15, suave(0, 0.7, tras)) : 0); u.tMezcla.value = mezclaAgua.textura(); }
  if (!agua.modo) u.uBano.value.set(0, 0, 0);
}
/** la escena lleva al ojo: con sal, a la punta, donde la membrana lo rebasa y lo deja en el hueco; con agua, de regreso */
function pasear() { mueve.inclina(0, 0, 1.6); const p = mueve.centro(agua.modo === "sal"); if (reducido()) fundido(() => mueve.en(p)); else mueve.ve(p, { v: agua.modo === "sal" ? 5 : 9, que: "paseo", espera: true }); }
const seco = () => agua.modo === "seca" || (agua.modo === "sal" && mueve.fuera);
const enCentro = () => mueve.viaja === "paseo" || mueve.viaja === "centro" || mueve.ojo.distanceTo(mueve.centro(seco())) < 6;
/** de donde esté, al centro. Si en medio quedó la membrana, no la cruza: funde y aparece del otro lado */
function alCentro() {
  if (agua.modo === "sal" && !mueve.fuera && agua.o.V > 0.62 || agua.modo === "agua") { pasear(); return; }
  const p = mueve.centro(seco()); if (reducido() || seco() !== mueve.fuera) { fundido(() => { mueve.en(p); mueve.inclina(0, 0, 60); }); return; }
  mueve.ve(p, { v: 60, que: "centro" }); mueve.inclina(0, 0, 3.4); volviendo = reloj;
}
function correrAgua(dt) {
  if (!agua.modo) return; agua.t += dt; const deja = reducido() ? 0 : 3.5; if (!agua.cayo) { if (agua.t < (reducido() ? 0.4 : CAE)) return; mojar(); } if (agua.t >= deja && agua.t - dt < deja) { if (!mueve.viaja && !movio) pasear(); else mueve.inclina(mueve.mira.yaw, 0, 1.6); }
  const V0 = agua.o.V; agua.o.paso(dt);
  const dV = (agua.o.V - V0) / Math.max(dt, 1e-3); agua.flujo += (-dV * 14 - agua.flujo) * limita(dt * 3);
  if (!agua.sale && Math.abs(agua.o.V - agua.vDe) > 0.004) { agua.sale = true; guiar(); }
  agua.quieto = Math.abs(dV) < 0.006 ? agua.quieto + dt : 0;
  if (agua.modo === "sal" && agua.o.V < 0.6 && (agua.quieto > 0.6 || agua.o.V < 0.44)) { agua.modo = "seca"; comparar("sal"); guiar(); }
  if (agua.modo === "agua" && agua.o.V > 0.995 && agua.quieto > 0.8) { agua.modo = "llena"; completo = true; comparar("agua"); guiar(); }
}

// ---------------------------------------------------------------- el nombre de lo que se mira
const situar = (s, texto) => { if (s.textContent !== texto) s.textContent = texto; s.style.transform = `translate(calc(${((v1.x * 0.5 + 0.5) * W).toFixed(1)}px - 50%), calc(${((0.5 - v1.y * 0.5) * H).toFixed(1)}px - 100% - 20px))`; };
const spans = /** @type {HTMLElement[]} */ ([...$("nombres").children]);
let cerca = null, cercaT = 0;
function nombrar() {
  const listo = etapa === "dentro" && e > 0.995; if (!listo) { for (const s of spans) s.hidden = true; return; }
  const c = celula, suelta = agua.o.V < 0.72, lista = []; if (agua.modo && agua.t < CAE + 1) { const g = c.U.uGota.value; spans[1].hidden = true; v1.set(g.x, g.y, Math.max(c.techo, g.z)); const l = v1.distanceTo(cam2.position); v1.project(cam2); v1.y += (g.w * 1.05) / (l * Math.tan((cam2.fov * Math.PI) / 360)); const s = spans[0]; s.hidden = v1.z > 1 || Math.abs(v1.x) > 0.8 || v1.y > 0.72 || v1.y < -0.4; if (!s.hidden) situar(s, agua.modo === "sal" ? "Agua con sal" : "Agua sola"); return; }
  lista.push(["Núcleo", c.nucleo, 0.55, c.radioNucleo]); if (!suelta) lista.push(["Citoplasma", c.medios[1], 0.95, 1.5]);
  for (const [u, v] of [[0.25, 0.5], [0.75, 0.5], [0.02, 0.6], [0.5, 0.4], [0.35, 0.55], [0.85, 0.45]]) lista.push(["Pared celular", c.sitio(u, v, 0), 1.25, 0, u, v]); if (c.U.uFuera.value) lista.push(["Vacuola", v3.copy(c.centro).addScaledVector(c.eje, c.punta() + 10).clone(), 0.8, 12]);
  let mejor = null, menor = 0.62;
  for (const x of lista) { v1.copy(x[1]).project(cam2); if (v1.z > 1 || Math.abs(v1.x) > 0.7 || v1.y < -0.25 || v1.y > 0.62) continue; const d = Math.hypot(v1.x * Math.min(1, W / H), v1.y) * x[2]; if (d < menor) { menor = d; mejor = x; } }
  // pegado a una orilla no hay ninguno de esos a la vista: el nombre de lo que se tiene enfrente
  if (!mejor && !suelta) { if (reloj > cercaT) { cercaT = reloj + 0.3; const x = mueve.toca(mueve.hacia(v1).clone()); cerca = x.d < 26 && x.que !== "nucleo" ? [mueve.fuera ? (x.que === "pared" ? "Pared celular" : "Membrana") : "Citoplasma", x.p, 1, 0] : null; } mejor = cerca; } else cercaT = 0;
  const salen = []; if (mejor) { salen.push([mejor[0], mejor[1], mejor[3]]); if (mejor.length > 4) salen.push([suelta ? "Membrana" : "Citoplasma", c.sitio(mejor[4], mejor[5] - 0.16), 0]); }
  spans.forEach((s, i) => {
    const x = salen[i]; if (!x) { s.hidden = true; return; }
    v1.copy(x[1]); v1.z += x[2]; v1.project(cam2); if (v1.z > 1 || Math.abs(v1.x) > 0.86) { s.hidden = true; return; }
    s.hidden = false; situar(s, x[0]);
  });
}
function senalar() {
  const s = $("senal"); s.classList.toggle("sube", etapa === "viaje");
  if (etapa === "viaje" && p < 0.04) { v1.copy(LENTE).project(cam1); } else if (etapa === "campo" && nitido && e === 0) { const c = celulas.A.contorno, m = c.reduce((a, q) => [a[0] + q[0] / c.length, a[1] + q[1] / c.length], [0, 0]); v1.set(m[0], m[1], 0).project(cam2); } else { s.hidden = true; return; }
  s.hidden = false; s.style.left = `${(v1.x * 0.5 + 0.5) * W}px`; s.style.top = `${(0.5 - v1.y * 0.5) * H}px`;
}

// ---------------------------------------------------------------- el ciclo
let tAntes = 0, reloj = 0, tEntra = 0;
const hold = Q_URL.has("captura");                               // las pruebas mueven el tiempo a mano (__entrar.paso)
// al cerrarse dentro de otra página: calla y se detiene al instante, y espera la foto que se esté guardando
let cerrada = false, guardando = /** @type {Promise<any>} */ (Promise.resolve(true));
SALIDA.conecta({ callar: () => { callar(true); cerrada = true; }, alCerrar: async () => (await guardando) !== null });
function ciclo(ms) { if (cerrada) return; const dt = Math.min(0.05, (ms - tAntes) / 1000 || 0.016); tAntes = ms; if (!hold) paso(dt); Q.cuadro(ms); if (!document.hidden || hold) requestAnimationFrame(ciclo); }
document.addEventListener("visibilitychange", () => { if (!document.hidden && listo && !cerrada) { tAntes = performance.now(); requestAnimationFrame(ciclo); } });

/** @param {number} dt @param {boolean} [mudo] sin dibujar (pruebas) */
function paso(dt, mudo = false) {
  reloj += dt;
  if (etapa === "viaje" || etapa === "sale") {
    if (soltado && etapa === "viaje") pMeta = pMeta > 0.3 ? 1 : pMeta;      // un jalón corto se queda donde lo dejó el dedo
    const v = etapa === "sale" ? 0.42 : 0.55, x = pMeta - p; p += Math.sign(x) * Math.min(Math.abs(x), dt * (soltado || etapa === "sale" ? v : 4 * Math.abs(x) + 0.05));
    if (etapa === "viaje" && p >= 0.9995) { p = 1; completo = false; poner("campo"); }
  }
  if (etapa === "entra" || (etapa === "sale" && e > 0)) {
    const dur = etapa === "sale" ? 3 : 4.6; e = limita(e + (eMeta > e ? dt : -dt) / dur);
    if (etapa === "entra" && e > 0.3 && $("letrero").hidden && !tEntra) { $("letrero").hidden = false; tEntra = reloj; }
    if (etapa === "entra" && e >= 1) { poner("dentro"); retrato = "vacuola"; }
    if (etapa === "sale" && e <= 0) { celula.grupo.visible = false; reponer(); setTimeout(() => { pMeta = 0; }, 350); }
  }
  if (tEntra && reloj - tEntra > 4.4) { $("letrero").hidden = true; }
  if (etapa === "sale" && e === 0 && p <= 0.0005 && pMeta === 0) { p = 0; poner("viaje"); }
  if (etapa === "sale" || etapa === "viaje") { const o = p > 0.52 ? "oscuro" : "claro"; if (document.body.dataset.tema !== o) document.body.dataset.tema = o; }
  foco += (focoMeta - foco) * limita(dt * 10); U.uBorroso.value = foco < 0.3 ? 0 : foco;
  correrAgua(dt); if (etapa === "dentro") { MANO.paso(dt); solto += dt; } if (e > 0) { celula.poner(agua.o.V); mueve.membrana(); }
  if (etapa === "dentro" || e > 0.6) {
    mueve.paso(dt, soltado);
    if (volviendo && (mueve.viaja !== "centro" || reloj - volviendo > 3.2)) { volviendo = 0; const c = mueve.centro(seco()); if (mueve.ojo.distanceTo(c) > 4 && (!mueve.viaja || mueve.viaja === "centro")) fundido(() => mueve.en(c)); }
    if (etapa === "dentro") { const l = enCentro() ? "Salir de la célula" : "Volver al centro"; if ($("b-regresar").getAttribute("aria-label") !== l) $("b-regresar").setAttribute("aria-label", l); }
  }
  if (!mudo) { pintar(); if (retrato) apuntar(); }                           // la foto, en el mismo cuadro en que se pintó
}
function pintar() {
  if (p < 1) { camaraMicro(reloj); R.setClearColor(0x000000, 0); R.render(S1.escena, cam1); }
  else {
    const c = celula; if (e > 0) {
      c.grupo.visible = e > 0.01; plano.uAbre.value = suave(0.1, 0.42, e); plano.uLejos.value = suave(0.2, 0.6, e); banar();
      c.U.uReloj.value = reloj; c.U.uFlujo.value = agua.flujo; c.U.uSal.value = salado() * 0.958;
    } else { plano.uAbre.value = 0; plano.uLejos.value = 0; }
    camaraCelula(reloj); { const b = e > 0 && cam2.position.z < c.techo; if (b !== bajo) { bajo = b; if (b && etapa === "entra") SO_AGUA.suena("termometro.sumerge", { fuerza: 0.5 }); } }      // el ojo cruza la pared y queda en el agua
    c.U.uPx.value = (2 * Math.tan((cam2.fov * Math.PI) / 360)) / (H * dpr());
    R.setClearColor(e > 0.75 ? 0xc9bccf : 0x05070b, 1); R.render(S2, cam2);
  }
  { const o = etapa === "viaje" ? String(1 - suave(0.3, 0.45, p)) : ""; document.querySelector(".abajo").style.setProperty("--tira", o || "1"); for (const x of [$("haz"), $("b-haz"), $("pepino")]) { x.style.opacity = o; x.style.visibility = o === "0" ? "hidden" : ""; } }
  senalar(); nombrar(); pintarGota(); if (e > 0) chapa();
}

// ---------------------------------------------------------------- lo que hace el dedo
/** con «reducir movimiento» no se viaja: se funde a negro y se aparece del otro lado @param {() => void} f */
function fundido(f) { $("velo").classList.add("puesto"); setTimeout(() => { f(); setTimeout(() => $("velo").classList.remove("puesto"), 60); }, 380); }
function acercar() { if (etapa !== "viaje") return; if (reducido()) fundido(() => { p = pMeta = 1; completo = false; poner("campo"); }); else { soltado = true; pMeta = 1; } }
function entrarA(id) {
  if (etapa !== "campo" || !nitido) return;
  levantar(id); agua.o = crearAgua(); agua.modo = ""; comparo = ""; for (const x of Object.values(PREDICE)) x.otra(); agua.flujo = 0; celula.poner(1); mueve.en(mueve.centro(false)); Object.assign(mueve.mira, { yaw: 0, pitch: 0 }); volviendo = 0; tEntra = 0; eMeta = 1; SO.suena("tabla.anota");
  if (reducido()) fundido(() => { e = 1; poner("dentro"); retrato = "vacuola"; $("letrero").hidden = false; tEntra = reloj; }); else poner("entra");
}
function salir() {
  if (pregunta) dejarla(); $("letrero").hidden = true;
  if (etapa === "campo") { if (reducido()) fundido(() => { p = pMeta = 0; reponer(); poner("viaje"); }); else { poner("sale"); pMeta = 0; reponer(); } return; }
  if (etapa !== "dentro") return;
  if (reducido()) fundido(() => { e = eMeta = 0; p = pMeta = 0; celula.grupo.visible = false; reponer(); poner("viaje"); }); else { eMeta = 0; const m = mueve.mira; m.vy = m.vp = 0; m.yaw = Math.atan2(Math.sin(m.yaw), Math.cos(m.yaw)); mueve.ve(mueve.ojo); poner("sale"); }
}
function reponer() { vista.x = vista.y = 0; vista.z = 1; agua.modo = ""; agua.o = crearAgua(); agua.flujo = 0; agua.t = agua.vista = 9; agua.lleno = 1; agua.cayo = true; }

let movio = false, ultimo = { t: -9, x: 0, y: 0 };                 // movio: el alumno ya tomó el mando desde que cayó la gota
const dedos = new Map(); let pellizco = 0, toque = null;
const L = $("lienzo");
L.addEventListener("pointerdown", (ev) => { L.setPointerCapture(ev.pointerId); dedos.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); soltado = false; if (mueve) mueve.mira.vy = mueve.mira.vp = 0; toque = dedos.size === 1 ? { x: ev.clientX, y: ev.clientY, t: performance.now() } : null; pellizco = 0; });
L.addEventListener("pointermove", (ev) => {
  const d = dedos.get(ev.pointerId); if (!d) return; const dx = ev.clientX - d.x, dy = ev.clientY - d.y; d.x = ev.clientX; d.y = ev.clientY;
  if (toque && Math.hypot(d.x - toque.x, d.y - toque.y) > 9) toque = null;
  if (dedos.size > 1) { const [a, b] = [...dedos.values()], l = Math.hypot(a.x - b.x, a.y - b.y); if (pellizco) escalar(l / pellizco); pellizco = l; return; }
  if (etapa === "viaje") { if (!reducido()) pMeta = limita(pMeta - dy / (H * 0.62)); else if (dy < -4) { soltado = true; acercar(); } }
  else if (etapa === "campo") { const k = (2 * D0 * Math.tan((FOV * Math.PI) / 360)) / H / vista.z; vista.x -= dx * k; vista.y += dy * k; acotar(); }
  else if (etapa === "dentro") { if (toque) return; const k = (FOV_DENTRO * Math.PI) / 180 / H, mira = mueve.mira; mueve.voltea(); mira.yaw += dx * k; mira.pitch = limita(mira.pitch + dy * k, -1.35, 1.35); mira.vy = mezcla(mira.vy, dx * k * 60, 0.4); mira.vp = mezcla(mira.vp, dy * k * 60, 0.4); }
});
const alSoltar = (ev) => {
  if (!dedos.delete(ev.pointerId)) return; soltado = !dedos.size; pellizco = 0;
  if (toque && ev.type === "pointerup" && performance.now() - toque.t < 700) tocar(ev.clientX, ev.clientY); toque = null;
};
L.addEventListener("pointerup", alSoltar); L.addEventListener("pointercancel", alSoltar);
L.addEventListener("wheel", (ev) => { ev.preventDefault(); escalar(Math.exp(-ev.deltaY * 0.0016)); }, { passive: false });
function escalar(k) {
  if (etapa === "viaje") { if (reducido()) { if (k > 1) acercar(); } else { pMeta = limita(pMeta + Math.log(k) * 0.55); } }
  else if (etapa === "campo") { vista.z = limita(vista.z * k, 1, 4); acotar(); }
  else if (etapa === "dentro") { movio = true; volviendo = 0; mueve.pellizca(k); }
}
function acotar() { const m = FOTO.radioUm * (1 - 0.72 / vista.z), l = Math.hypot(vista.x, vista.y); if (l > m) { vista.x *= m / l; vista.y *= m / l; } }
function tocar(x, y) {
  if (etapa === "viaje") { acercar(); return; }
  if (etapa === "dentro") {
    const doble = reloj - ultimo.t < 0.36 && Math.hypot(x - ultimo.x, y - ultimo.y) < 44; ultimo = { t: doble ? -9 : reloj, x, y }; if (doble) { alCentro(); return; }
    movio = true; volviendo = 0; mueve.toque(v1.set((x / W) * 2 - 1, 1 - (y / H) * 2, 0.5).unproject(cam2).sub(cam2.position).normalize().clone()); return;
  }
  if (etapa !== "campo" || !nitido) return;
  const k = (2 * (D0 / vista.z) * Math.tan((FOV * Math.PI) / 360)) / H, ux = vista.x + (x - W / 2) * k, uy = vista.y - (y + sube - H / 2) * k;
  const c = Object.values(celulas).find((q) => q.color > 0.5 && dentroDe(q.contorno, ux, uy)); if (c) entrarA(c.id); else $("haz").textContent = "Prueba con la del punto azul.";
}
L.addEventListener("keydown", (ev) => {
  const paso2 = 0.12, k = ev.key;
  if ((k === "Enter" || k === " ") && etapa === "viaje") acercar(); else if ((k === "Enter" || k === " ") && etapa === "campo") entrarA("A"); else if (k === "Escape") regresar(); else if (etapa === "dentro" && (k === "+" || k === "-")) escalar(k === "+" ? 1.6 : 1 / 1.6);
  else if (etapa === "dentro" && k.startsWith("Arrow")) { const mira = mueve.mira; mueve.voltea(); if (k === "ArrowLeft") mira.yaw += paso2; if (k === "ArrowRight") mira.yaw -= paso2; if (k === "ArrowUp") mira.pitch = limita(mira.pitch + paso2, -1.35, 1.35); if (k === "ArrowDown") mira.pitch = limita(mira.pitch - paso2, -1.35, 1.35); } else return;
  ev.preventDefault();
});
// el mando de enfoque es un control de Maitl: él lleva el valor y sus topes, y al llegar a uno el celular vibra una vez. Se ve igual que antes
const vibra = limitarVibracion(vibrar), CT = crearControles(leerTacto(datosTacto).controles, { alTope: () => vibra(VIBRA.tope) });
let vAntes = 18; CT.poner("enfoque", vAntes, { motivo: "reinicio" });
$("r-enfoque").addEventListener("input", (ev) => {
  CT.poner("enfoque", Number(ev.target.value)); const v = CT.valor("enfoque"), d = Math.abs(v - 62); ev.target.style.setProperty("--v", String(v / 100)); SO_MICRO.mueve("micro.gira", (v - vAntes) / 100, 1.5); vAntes = v; focoMeta = d < 3 ? 0 : (d / 62) * 13;
});
$("r-enfoque").addEventListener("change", () => { if (focoMeta < 1.6) { focoMeta = 0; nitido = true; poner("campo"); L.focus({ preventScroll: true }); } });
$("r-enfoque").style.setProperty("--v", "0.18"); focoMeta = foco = 9.2;
$("b-haz").addEventListener("click", (ev) => {
  if (arrastro) { arrastro = false; return; }
  if (etapa === "viaje") acercar(); else if (etapa !== "dentro") return;
  else if (hayGota()) { if (reducido()) MANO.poner("arriba"); else MANO.sola(); preguntar(); if (!ev.detail) $("pregunta").querySelector(":scope > :not([hidden]) button")?.focus(); } else if (agua.modo === "llena") salir();
});
// tomar la gota del botón y llevarla con el dedo; un toque sin moverse sigue siendo un toque
$("b-haz").addEventListener("pointerdown", (ev) => { arrastro = false; if (hayGota() && !arrastra) arrastra = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, va: false }; });
$("b-haz").addEventListener("pointermove", (ev) => {
  const a = arrastra; if (!a || a.id !== ev.pointerId) return;
  if (!a.va) { if (Math.hypot(ev.clientX - a.x, ev.clientY - a.y) < 9 || !hayGota() || !MANO.tomar()) return; a.va = true; $("b-haz").setPointerCapture(ev.pointerId); }
  MANO.dedo(ev.clientX, ev.clientY - 34);                       // un poco arriba del dedo: se ve qué se lleva
});
const sueltaGota = (/** @type {PointerEvent} */ ev) => { const a = arrastra; if (!a || a.id !== ev.pointerId) return; arrastra = null; if (!a.va) return; arrastro = ev.type === "pointerup"; setTimeout(() => { arrastro = false; }, 80); if (MANO.dejar() === "arriba" && hayGota()) preguntar(); };
for (const x of ["pointerup", "pointercancel"]) $("b-haz").addEventListener(x, sueltaGota);
$("b-cuaderno").addEventListener("click", () => C.abrir());
/** adentro, primero vuelve al centro; ya en el centro, sale */
function regresar() { if (pregunta) dejarla(); else if (etapa === "dentro" && !enCentro()) alCentro(); else salir(); }
$("b-regresar").addEventListener("click", regresar);
const A = crearAjustes({}); $("b-ajustes").addEventListener("click", () => A.abrir());
const dlg = $("d-datos"); $("b-datos").addEventListener("click", () => dlg.showModal()); $("b-cerrar").addEventListener("click", () => dlg.close()); dlg.addEventListener("click", (ev) => { if (ev.target === dlg) dlg.close(); });
function marcarNivel() { for (const b of $("calidad").children) b.setAttribute("aria-checked", String(b.dataset.nivel === nivel)); } marcarNivel();
/** la calidad se elige cuando hay dibujo: mientras carga, o si no cargó, no se ofrece */
function verCalidad() { for (const id of ["t-calidad", "calidad"]) $(id).style.display = listo ? "" : "none"; } verCalidad();
$("calidad").addEventListener("click", (ev) => {
  if (!listo) return;
  const n = ev.target.closest("[data-nivel]")?.dataset.nivel; if (!n || n === nivel) return; nivel = n; marcarNivel();
  levantar(elegida); ajustar();
});
$("b-datos").hidden = $("b-ajustes").hidden = false;

// para las pruebas: leer el estado y, con ?captura, mover el tiempo a mano
/** @type {any} */ (globalThis).__entrar = {
  estado: () => ({ ojo: mueve?.ojo.toArray(), hacia: mueve?.hacia(v3).toArray(), etapa, p, e, V: agua.o.V, gota: { ...MANO.ver(), donde: MANO.donde }, pregunta, comparo, T: celula?.U.uT.value ?? 0, modo: agua.modo, nitido, nivel, elegida, yaw: mueve?.mira.yaw ?? 0, pitch: mueve?.mira.pitch ?? 0, z: vista.z, cruces: mueve?.cruces ?? 0, pared: mueve?.pared() ?? 9, fuera: !!mueve?.fuera, bano: (celula?.U.uBano.value.x ?? 0) / 170, viaja: mueve?.viaja ?? "", tri: { microscopio: S1?.triangulos, celula: celula?.triangulos() }, dibuja: R ? { llamadas: R.info.render.calls, triangulos: R.info.render.triangles } : null }),
  poner: (o) => { if ("p" in o) p = pMeta = o.p; if ("e" in o) e = eMeta = o.e; if ("foco" in o) { focoMeta = foco = o.foco; nitido = o.foco < 1; } if ("V" in o || "modo" in o) agua.o = crearAgua({ V: o.V ?? agua.o.V, sal: o.modo === "sal" || o.modo === "seca" }); if ("modo" in o) { comparo = ""; agua.modo = o.modo; agua.cayo = true; agua.t = agua.vista = 9; agua.lleno = 1; agua.vDe = agua.o.V; agua.sale = true; celula?.U.uBano.value.set(500, o.modo === "agua" ? 1 : 0, o.modo === "sal" || o.modo === "seca" ? 1 : 0); }
    if ("flujo" in o) agua.flujo = o.flujo; if (o.celula) levantar(o.celula); if (celula) celula.poner(agua.o.V);
    if (mueve && o.mira) { const m = o.mira; if ("avance" in m) mueve.en(m.avance === 0.17 || m.avance === 0.035 ? mueve.centro(m.avance === 0.035) : celula.enEje(celula.xMin + celula.LARGO * m.avance, -1)); if ("yaw" in m) mueve.mira.yaw = m.yaw; if ("pitch" in m) mueve.mira.pitch = m.pitch; mueve.membrana(); } if (o.etapa) poner(o.etapa); },
  /** para medir: esconde solo esa capa; con -1 las regresa; sin nada, dice cuántas son @param {number} [i] */
  capas: (i) => { const g = celula.grupo.children; if (i !== undefined) g.forEach((m, k) => { m.material.visible = k !== i; }); return g.length; },
  /** dónde se ve el núcleo, en px */
  donde: () => { v1.copy(celula.nucleo).project(cam2); return [(v1.x * 0.5 + 0.5) * W, (0.5 - v1.y * 0.5) * H]; },
  paso, empezar, C, T, CT, revisar: () => [...MANO.revisar(), ...CT.revisar(), ...T.faltan, ...T.sinEntender, ...C.faltan, ...agua.o.M.revisar?.() ?? []],
};
