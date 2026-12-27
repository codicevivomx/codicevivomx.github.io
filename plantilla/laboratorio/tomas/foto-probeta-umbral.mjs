// PROPUESTA: la portada de Probeta con su umbral, en UNA imagen quieta. La piedra, el vidrio y el agua son los de E, leídos de su rama; aquí cambian la cámara y tres luces (guia-diseno-codigo.md, «Portada de Probeta»), y dos cosas mías en la superficie del agua.
// La monta sobre la cartelera de verdad nada más para la foto: no cambia ningún archivo de la muestra ni de la pieza.
// PROBETA: pregunta, cuánto espacio ocupa esta piedra · protagonista, la piedra colgada a un dedo del agua · umbral, la superficie del agua vista desde arriba · la pregunta va a la izquierda, abajo del agua, junto a la escala ·
//          el dedo gira la piedra (falta) · se recuerda: una piedra a punto de tocar el agua.
// Abre Chrome: con turno.  CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs captura-probeta "node plantilla/laboratorio/tomas/foto-probeta-umbral.mjs <salida>"
import { execFileSync, spawnSync } from "node:child_process"; import { readFileSync } from "node:fs"; import { join } from "node:path"; import { fileURLToPath } from "node:url";
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
const salida = process.argv[2], raiz = fileURLToPath(new URL("../../..", import.meta.url)), DE_E = "f71ead25", W = 433, H = 872, DPR = 2;
const lee = (f) => execFileSync("git", ["-C", raiz, "show", `${DE_E}:plantilla/interactivos/${f}`], { encoding: "utf8" });
const cambia = (t, a, b) => { if (t.split(a).length !== 2) throw new Error("E cambió esta línea y la luz ya no entra: " + a); return t.replace(a, () => b); };
let agua = lee("kit/agua-recipiente.js");
agua = cambia(agua, "return vec3(.010, .078, .125) *", "return vec3(.012, .150, .240) *");                       // el agua, más viva
agua = cambia(agua, "vec3(.16, .40, .52) * luce", "vec3(.15, .50, .68) * luce");                                  // la superficie recoge más luz
agua = cambia(agua, "tinte * pinta(o, d, k, tipo)", "tinte * pinta(o, d, k, tipo) * (vec3(.80) + vec3(.10, 1.5, 2.3) * exp(-max(0., o.y - uTubo[k].y) * .85) * (.45 + 1.5 * causticas(vec3(o.x, o.y * .6, o.z))))");      // la luz que rebota del agua a la piedra
agua = cambia(agua, "i <= 32; i++) { b = fin * (.5 - .5 * cos(3.14159 * float(i) / 32.))", "i <= 128; i++) { b = fin * (.5 - .5 * cos(3.14159 * float(i) / 128.))");      // la orilla de atrás del agua, sin dientes
agua = cambia(agua, "(.35 + .65 * smoothstep(.35, 1., length(p.xz) / RI))", "(.10 + 1.25 * smoothstep(.45, 1.02, length(p.xz) / RI))");      // no viene en la guía: el centro, más hondo, y la orilla, más viva. Pareja se veía como tapa
const TOMA = { centro: [310, 352], k: 72, ojo: 11, alto: 23, piedra: 12.4, agua_mL: 50 };

/** corre en la página: pone la escena y los textos de la portada en la cartelera de Probeta */
async function monta(agua, figuras, T) {
  const trae = (t) => import(URL.createObjectURL(new Blob([t], { type: "text/javascript" }))), [{ crearAguaRecipiente }, F] = await Promise.all([trae(agua), trae(figuras)]);
  const R = { radio_cm: 1.29, pared_cm: 0.17, boca_cm: 22.4, pico_cm: 0.8, menisco_cm: [0.28, 0.26] }, FUERA = R.radio_cm + R.pared_cm, CM = 1 / (Math.PI * R.radio_cm ** 2), OJO = 70, nivel = T.agua_mL * CM;
  const px = (x, y, z) => { const s = OJO / (OJO - z), Y = T.ojo + T.alto + (y - T.ojo - T.alto) * s; return [T.centro[0] + x * s * T.k, T.centro[1] - (Y - T.ojo) * T.k]; };
  const s = document.createElement("style"); s.textContent = `#laboratorio { --luz: #a9e3f5; } #laboratorio .orilla { opacity: 0 !important; } #laboratorio .toma.umbral { background: #0f1c26; } .umbral svg path { fill: none; stroke: #fff; } .umbral svg text { font: 700 1px Inter, system-ui, sans-serif; fill: #fff; font-variant-numeric: tabular-nums; paint-order: stroke; stroke: #0a1220; stroke-linejoin: round; }
    #laboratorio .toma.umbral::after { inset: 64% 0 0; background: linear-gradient(#0f1c2600, #0f1c2659 24%, #0f1c26 48%); } #laboratorio .escenas::after { height: 96px; background: linear-gradient(#0f1c26b3, #0f1c2600); }
    #laboratorio .abajo li[data-umbral] { justify-items: start; text-align: left; } #laboratorio .abajo li[data-umbral] h3 { font-size: min(33px, 7.62vw); max-width: 5.6em; text-wrap: wrap; }`; document.head.append(s);
  const li = document.querySelector("#laboratorio li.puesto"), caja = document.querySelector("#laboratorio .escenas"), u = document.createElement("div"), c = document.createElement("canvas"); li.dataset.umbral = "";
  li.querySelector("h3").textContent = "¿Cuánto espacio ocupa esta piedra?"; li.querySelector(".fila p").remove(); const b = li.querySelector("button"); b.textContent = "Medir con agua"; b.removeAttribute("aria-label");
  u.className = "toma umbral puesta"; c.className = "va"; u.append(c); caja.replaceChildren(u);
  const A = await new Promise((si, no) => { const x = crearAguaRecipiente(c, { recipiente: R, figuras: F.figuras[0], niveles: { foto: { pasos: 160, puntos: 4, puntos_min: 4 } }, nivel: "foto", alListo: () => si(x), alFallar: () => no(new Error("no compiló el agua")) }); });
  A.medir(innerWidth, innerHeight); A.dibuja({ centro: T.centro, k: T.k, dist: OJO, t: 40, ojo: [0, T.ojo], alto: T.alto, recipientes: [{ x: 0, nivel, tipo: F.FIGURA.piedra, y: T.piedra, ola: [0, 0, 0], giro: 0 }], burbujas: [] });
  const foto = c.toDataURL("image/webp", 0.9);                                                    // en la misma vuelta: después el lienzo ya está vacío
  // la escala de E, en el frente del vidrio. Arriba del 50 no se dibuja: rayaría la piedra
  const arco = (y, a, b) => { let d = ""; const g0 = Math.asin(a / FUERA), g1 = Math.asin(b / FUERA); for (let i = 0; i <= 6; i++) { const x = FUERA * Math.sin(g0 + ((g1 - g0) * i) / 6); d += (i ? "L" : "M") + px(x, y, Math.sqrt(FUERA * FUERA - x * x)).map((v) => v.toFixed(1)).join(" "); } return d; };
  const d = { 1: "", 5: "", 10: "" }; let cifras = "";
  for (let m = 2; m <= T.agua_mL; m++) d[m % 10 ? (m % 5 ? 1 : 5) : 10] += arco(m * CM, -1.12, m % 10 ? (m % 5 ? -0.58 : -0.3) : 0.02);
  for (let m = 10; m <= T.agua_mL; m += 10) { const [x, y] = px(0.14, m * CM, 1.4), a = T.k * 0.63; cifras += `<text x="${x}" y="${y + a * 0.365}" style="font-size:${a}px" stroke-width="${T.k * 0.07}">${m}</text>`; }
  u.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 ${innerWidth} ${innerHeight}"><path stroke-width="${T.k * 0.036}" d="${d[1]}"/><path stroke-width="${T.k * 0.044}" d="${d[5]}"/><path stroke-width="${T.k * 0.056}" d="${d[10]}"/>${cifras}</svg>`);
  const tira = document.querySelector('#laboratorio .tira [aria-current="true"]'); tira.style.setProperty("--foto", `url(${foto})`); tira.style.setProperty("--centro", "82% 30%"); tira.style.setProperty("--s", "#0f1c26");
  const e = (x, y, z) => px(x, y, z), r = (que, x, y0, y1, z) => ({ que, left: e(-x, 0, 0)[0], right: e(x, 0, 0)[0], top: e(0, y1, -z)[1], bottom: e(0, y0, z)[1] });
  return [r("la piedra", 1.11, T.piedra - 2, T.piedra + 2.04, 0), r("la superficie del agua", FUERA, nivel, nivel, FUERA)];
}

const A = await arrancar({ raiz, puerto: 8056, salida, gpu: true }); let mal = 0; const ver = (ok, q) => { if (!ok) mal++; console.log((ok ? "bien  " : "FALLA ") + q); };
const tope = setTimeout(async () => { console.log("FALLA pasó de 200 s: se suelta el turno"); await A.cerrar?.(); process.exit(1); }, 200000), js = async (x) => JSON.parse((await A.evalua(`(async()=>JSON.stringify((${x})??null))()`)) ?? "null");
try {
  await A.abrir("plantilla/muestra/index.html", { ancho: W, alto: H, movil: true, dpr: DPR, listo: "!!window.__muestra" }); await A.w(900); await js('(__muestra.baja("laboratorio",0),1)'); await A.w(1900);
  const zonas = await js(`await (${monta})(${JSON.stringify(agua)},${JSON.stringify(lee("probeta-modelo/figuras.js"))},${JSON.stringify(TOMA)})`); await A.w(900); await A.foto("probeta-433.png");
  await A.evalua(readFileSync(join(raiz, "plantilla/interfaz/pruebas/revisar-lugar.js"), "utf8") + ";0");
  const r = await js(`revisaLugar({protegidas:${JSON.stringify(zonas)},e:1,textos:"#laboratorio li.puesto h3, #laboratorio li.puesto .de, #t-laboratorio"})`), otros = r.mal.filter((m) => !(m[0] === "sin vidrio" && /Probeta|Célula|Canal|Flama/.test(m[1])));
  ver(!otros.length, `${r.botones} botones en su lugar, y nada tapa la piedra ni el agua${otros.length ? " · " + otros.map((m) => m.join(": ")).join(" | ") : ""}`);
  const cajas = await js(`[".de","h3"].map((s)=>{const e=document.querySelector("#laboratorio li.puesto "+s),q=document.createRange();q.selectNodeContents(e);const b=q.getBoundingClientRect();return[s,b.left,b.top,b.width,b.height,getComputedStyle(e).color.match(/\\d+/g).slice(0,3).map(Number)]})`);
  await js('(document.querySelector("#laboratorio .abajo").style.visibility="hidden",1)'); await A.w(200); await A.foto("fondo.png");
  const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  for (const [s, x, y, a, b, col] of cajas) {
    const p = spawnSync("ffmpeg", ["-v", "error", "-i", join(salida, "fondo.png"), "-vf", `crop=${Math.round(a * DPR)}:${Math.round(b * DPR)}:${Math.round(x * DPR)}:${Math.round(y * DPR)}`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], { maxBuffer: 1 << 28 }).stdout, L = []; for (let i = 0; i + 2 < p.length; i += 3) L.push(lum(p[i], p[i + 1], p[i + 2])); L.sort((m, n) => m - n);
    const c = (lum(...col) + 0.05) / (L[Math.floor(L.length * 0.98)] + 0.05); ver(L.length > 0 && c >= 4.5, `${s === "h3" ? "la pregunta" : "la materia"} se lee a ${c.toFixed(1)} a 1 contra lo más claro que tiene atrás (de x ${x.toFixed(0)} a ${(x + a).toFixed(0)}, y ${y.toFixed(0)} a ${(y + b).toFixed(0)})`);
  }
} catch (e) { mal++; console.log("FALLA", String(e.stack || e).slice(0, 1500)); }
if (A.consola.length) { mal++; console.log("CONSOLA", [...new Set(A.consola)].slice(0, 6).join(" | ").slice(0, 1500)); }
console.log(mal ? mal + " fallas" : "TODO BIEN"); clearTimeout(tope); await A.cerrar?.(); process.exit(mal ? 1 : 0);
