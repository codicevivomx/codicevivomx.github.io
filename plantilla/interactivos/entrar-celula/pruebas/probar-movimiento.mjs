// ¿Alguien se puede quedar atorado dentro de la célula? Gestos al azar (siempre los mismos: semilla fija) con toques reales
// de Chrome, con la célula llena, con el agua corriendo y encogida. Después de cada uno se mide si la cámara se movió, hacia
// dónde, y si algún gesto la puede mover. El tiempo se mueve a mano (?captura) para que 300 gestos quepan en un turno.
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-movimiento" "node plantilla/interactivos/entrar-celula/pruebas/probar-movimiento.mjs <carpeta> [360,433,1366,1920] [300] [solo-medir]"
import { fileURLToPath } from "node:url";
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";

const RAIZ = fileURLToPath(new URL("../../../", import.meta.url)), SAL = process.argv[2], ANCHOS = (process.argv[3] || "360,433").split(",").map(Number), N = Number(process.argv[4] || 300), MEDIR = process.argv[5] === "solo-medir";
const T = { 360: [360, 640, 3, true], 390: [390, 844, 3, true], 433: [433, 936, 2.5, true], 1366: [1366, 768, 1, false], 1920: [1920, 1080, 1, false] };
const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8075, gpu: process.env.GPU !== "0" });
let mal = 0, r = 20261224; const az = () => (r = (r * 16807) % 2147483647) / 2147483647;
const revisa = (n, ok, d = "") => { console.log(`${ok ? "bien" : "MAL "} · ${n}${d !== "" ? " · " + d : ""}`); if (!ok) mal++; };
const pasa = async (s, dt = 1 / 30) => JSON.parse(await A.evalua(`(()=>{for(let i=0;i<${Math.round(s / dt)};i++)__entrar.paso(${dt},true);return JSON.stringify(__entrar.estado())})()`));
const lejos = (a, b) => Math.hypot(...a.ojo.map((x, i) => x - b.ojo[i])), coseno = (a, b) => { const l = lejos(a, b); return l < 0.3 ? null : b.ojo.reduce((s, x, i) => s + (x - a.ojo[i]) * a.hacia[i], 0) / l; };

for (const n of ANCHOS) {
  const [ancho, alto, dpr, movil] = T[n], cx = ancho / 2, cy = alto * 0.42;
  const dedos = (tipo, p) => A.cdp("Input.dispatchTouchEvent", { type: tipo, touchPoints: p.map(([x, y], id) => ({ x, y, id })) });
  let signo = 1; const G = {
    arrastre: async () => { const x = ancho * (0.3 + az() * 0.4), y = alto * (0.2 + az() * 0.4), dx = (az() - 0.5) * ancho * 0.6, dy = (az() - 0.5) * alto * 0.3; await A.puntero("abajo", x, y); for (let k = 1; k <= 4; k++) await A.puntero("mover", x + (dx * k) / 4, y + (dy * k) / 4); await A.puntero("arriba", x + dx, y + dy); },
    pellizco: async (abre = az() < 0.6) => {
      signo = abre ? 1 : -1;
      if (!movil) { await A.cdp("Input.dispatchMouseEvent", { type: "mouseWheel", x: cx, y: cy, deltaX: 0, deltaY: abre ? -300 : 300 }); return; }
      const a = abre ? 40 : 130, b = abre ? 130 : 40, q = (d) => [[cx - d, cy], [cx + d, cy]]; await dedos("touchStart", q(a)); for (let k = 1; k <= 4; k++) await dedos("touchMove", q(a + ((b - a) * k) / 4)); await dedos("touchEnd", []); },
    toque: async (x = ancho * (0.15 + az() * 0.7), y = alto * (0.16 + az() * 0.5)) => { await A.puntero("abajo", x, y); await A.puntero("arriba", x, y); },
  };
  await A.abrir(`interactivos/entrar-celula/index.html?${process.env.FUENTE ? "fuente&" : ""}captura=1&calidad=ligera`, { ancho, alto, dpr, movil, listo: "!!window.__entrar" });
  await A.evalua("__entrar.empezar().then(() => true)");
  const pon = (o) => A.evalua(`(()=>{__entrar.poner(${JSON.stringify({ etapa: "dentro", p: 1, e: 1, foco: 0, V: 1, modo: "", flujo: 0, ...o })});return true})()`);
  const cuenta = { pellizco: [0, 0, 0, 0], toque: [0, 0, 0, 0], arrastre: [0, 0, 0, 0] }; let atorados = 0, cruces = 0, fuera = 0, quietas = [], s = null, peor = "";
  await pon({ mira: { yaw: 0, pitch: 0, avance: 0.17, avanceMeta: 0.17 } });
  for (let i = 0; i < N; i++) {
    if (i % 50 === 0) { const f = (i / 50) % 3; if (f === 0) await pon({}); if (f === 1) { await A.evalua('(()=>{document.getElementById("b-haz").click();return true})()'); } if (f === 2) await pon({ V: 0.43, modo: "seca" }); }
    s = await pasa(0.1); const t = az(), g = t < 0.35 ? "arrastre" : t < 0.7 ? "pellizco" : "toque", vieja = s; await G[g](); s = await pasa(1.2);
    const l = lejos(vieja, s), c = g === "arrastre" ? null : coseno(vieja, s), q = cuenta[g]; if (g !== "arrastre" && l <= 1) quietas.push(`${g} ${vieja.modo || "llena"}${vieja.fuera ? " (hueco)" : ""} V ${vieja.V.toFixed(2)} viaja:${s.viaja} pared ${s.pared.toFixed?.(1)}`); q[0]++; if (l > 1) q[1]++; if (c !== null) { q[2]++; q[3] += c * (g === "pellizco" ? signo : 1); }
    if (s.cruces > (vieja.cruces || 0)) cruces++; if (s.pared !== undefined && s.pared < 0) fuera++;
    if (l <= 1) {                                                   // no se movió: ¿la saca algún otro gesto?
      let sale = false; for (const h of [() => G.pellizco(true), () => G.pellizco(false), () => G.toque(cx, cy)]) { const a = s; await h(); s = await pasa(1.2); if (lejos(a, s) > 1) { sale = true; break; } }
      if (!sale) { atorados++; peor ||= JSON.stringify(s); }
    }
  }
  for (const [k, [m, si, d, suma]] of Object.entries(cuenta)) console.log(`${n} · ${k}: ${m} gestos, ${si} movieron la cámara más de 1 µm; hacia donde se mira: ${d ? (suma / d).toFixed(2) : "–"} (1 = derecho)`);
  if (quietas.length) console.log(`${n} · no movieron:`, quietas.slice(0, 8).join(" | "));
  if (!MEDIR) {
    revisa(`${n} · ${N} gestos al azar: siempre hay uno que mueve la cámara`, !atorados, `${atorados} atorados ${peor}`);
    revisa(`${n} · nunca atraviesa la pared ni la membrana`, !cruces && !fuera, `${cruces} cruces, ${fuera} fuera`);
    revisa(`${n} · casi todo pellizco y todo toque mueve`, cuenta.pellizco[1] / cuenta.pellizco[0] > 0.95 && cuenta.toque[1] / cuenta.toque[0] > 0.9);
  } else console.log(`${n} · atorados: ${atorados} de ${N} ${peor}`);
}
if (A.consola.filter((x) => !/favicon/.test(x)).length) { console.log("consola:", A.consola.slice(0, 5).join(" | ")); mal++; }
await A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
