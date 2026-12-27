// Graba la portada de Probeta (../umbral-probeta.js). La piedra, el vidrio y el agua son los de E, leídos de su rama: aquí cambian la cámara y la luz, y nada de su pieza. Abre Chrome: con turno.
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs captura-probeta "node plantilla/laboratorio/tomas/graba-probeta-umbral.mjs <salida> <qué> [v,h]"
//   qué, separado por comas:  mide  dónde pone la práctica su cámara al abrir (de ahí salen los LLEGA) · fotos  la portada quieta, <v|h>.webp · piedra  sus 24 vistas y el tubo solo, en piedra.webp, y la orilla exacta de cada una, en orilla.png ·
//                             baja  los ojos bajan hasta la altura del agua, baja-<v|h>.mp4 · llega  la piedra sube a esperar y la cámara queda donde abre la práctica, llega-<v|h>.mp4
// Copia lo que salga a ../clips/ como probeta-umbral-*. El tubo queda fijo en la imagen: en la pantalla lo mueve la página, así sirve para cualquier ancho.
import { execFileSync, spawn, spawnSync } from "node:child_process"; import { fileURLToPath } from "node:url"; import { join } from "node:path";
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
const [salida, que, cuales = "v,h"] = process.argv.slice(2), raiz = fileURLToPath(new URL("../../..", import.meta.url)), DE_E = "f71ead25", FPS = 60;
const lee = (f) => execFileSync("git", ["-C", raiz, "show", `${DE_E}:plantilla/interactivos/${f}`], { encoding: "utf8" });
const cambia = (t, ...L) => { for (const [a, b] of L) { if (t.split(a).length !== 2) throw new Error("E cambió esta línea y ya no entra: " + a); t = t.replace(a, () => b); } return t; };
// en la portada la piedra no se mece: ese mismo número la gira sobre su hilo
const AGUA = cambia(lee("kit/agua-recipiente.js"), ["p.xy = mat2(c, -s, s, c) * p.xy; return p;", "p.xz = mat2(c, -s, s, c) * p.xz; return p;"], ["i <= 32; i++) { b = fin * (.5 - .5 * cos(3.14159 * float(i) / 32.))", "i <= 128; i++) { b = fin * (.5 - .5 * cos(3.14159 * float(i) / 128.))"]);      // 128: la orilla de atrás del agua, sin dientes
const FIGURAS = cambia(lee("probeta-modelo/figuras.js"), ["n = normalS(p, tipo);", "{ n = normalS(p, tipo); float g = uOla[k].w; n.xz = n.xz * mat2(cos(g), -sin(g), sin(g), cos(g)); }"]);      // la luz se queda en su lugar aunque la piedra gire
const PORTADA = cambia(AGUA,
  ["return vec3(.010, .078, .125) *", "return vec3(.012, .150, .240) *"],                                         // el agua, más viva
  ["vec3(.16, .40, .52) * luce", "vec3(.15, .50, .68) * luce"],                                                    // la superficie recoge más luz
  ["(.35 + .65 * smoothstep(.35, 1., length(p.xz) / RI))", "(.10 + 1.25 * smoothstep(.45, 1.02, length(p.xz) / RI))"],      // el centro, hondo, y la orilla, viva (aprobado por Gato, 27 dic)
  ["vec3(1., .66, .38) * .45 * der", "mix(vec3(.34, .66, 1.), vec3(1., .66, .38), smoothstep(-.6, .6, o.x)) * .45 * der"],      // la franja del vidrio a la izquierda, en azul frío
  ["vec3 pared(vec2 p, float lamparas) {", "float ladoVe = 0.;\nvec3 pared(vec2 p, float lamparas) {"], ["vec3 mira(vec3 o, vec3 d) {", "vec3 mira(vec3 o, vec3 d) { ladoVe = d.x;"], ["vec3(1.0, .62, .32) * .80 * franja", "mix(vec3(.34, .66, 1.), vec3(1.0, .62, .32), step(0., ladoVe)) * .80 * franja"],      // y su raya junto a la escala, que sale al bajar los ojos: es la lámpara de la derecha, volteada por el agua
  ["tinte * pinta(o, d, k, tipo)", "tinte * pinta(o, d, k, tipo) * (vec3(.80) + vec3(.10, 1.5, 2.3) * exp(-max(0., o.y - uTubo[k].y) * .85) * (.45 + 1.5 * causticas(vec3(o.x, o.y * .6, o.z))))"]);      // la luz que rebota del agua a la piedra
const SILUETA = cambia(PORTADA, ["tinte * pinta(o, d, k, tipo) * (vec3(.80)", "vec3(30.) * (vec3(.80)"]);      // la piedra, en blanco: de ahí sale su orilla
// medidas sobre una pantalla de 872 de alto: y del centro, px por cm, a qué altura mira, cuánto más arriba está el ojo, altura de la piedra
const QUIETA = { oy: 352, k: 72, ojo: 11, alto: 23, piedra: 12.4 }, MEDIO = { oy: 400, k: 100, ojo: 10.4, alto: 10, piedra: 12.6 }, NIVEL = { oy: 436, k: 122, ojo: 9.6, alto: 0, piedra: 13.4 };
// con «mide». k va un poco abajo de la menor que salió: la página agranda el video hasta empatar, nunca lo encoge, y así no se le ve el borde
const LLEGA = { v: { oy: 569.4, k: 28, ojo: 17.1, alto: 0, piedra: 24.75 }, h: { oy: 436, k: 42, ojo: 17.1, alto: 0, piedra: 24.75 } };
// foto y video: ancho, alto y en qué x va el tubo. El video no pasa de 1088 × 1920 ni de 1920 × 1080: es lo que un celular sencillo mueve con su tarjeta
const TAM = { v: { foto: [1536, 1920, 920], video: [1088, 1920, 612] }, h: { foto: [2400, 1080, 1560], video: [1920, 1080, 1120] } }, CELDA = { an: 384, al: 704, x: 0.1, y: 100 / 960, n: 24, fila: 5, filas: 352 }, BAJA_S = 1.5, LLEGA_S = 1;
const mezcla = (a, b, s, f = (x, y) => x + (y - x) * s) => Object.fromEntries(Object.keys(a).map((q) => [q, f(a[q], b[q])])), suave = (v) => v * v * v * (v * (v * 6 - 15) + 10);
/** por los tres puntos, sin escalón en el de en medio */
const curva = (s) => Object.fromEntries(Object.keys(QUIETA).map((q) => { const a = QUIETA[q], m = MEDIO[q], b = NIVEL[q]; return [q, a + (4 * m - 3 * a - b) * s + (2 * a + 2 * b - 4 * m) * s * s]; }));

/** corre en la página: prepara la escena y deja window.__pinta(cámara) */
async function prepara(portada, deE, figuras) {
  document.head.innerHTML = '<style>@font-face{font-family:Inter;src:url(/plantilla/pagina/fuentes/inter-latin.woff2);font-weight:100 900}html,body{margin:0;background:#0f1c26;overflow:hidden}canvas,svg{position:fixed;inset:0;width:100vw;height:100vh}path{fill:none;stroke:#fff}text{font:700 10px Inter;fill:#fff;font-variant-numeric:tabular-nums;paint-order:stroke;stroke:#0a1220;stroke-linejoin:round}</style>';
  document.body.innerHTML = '<canvas></canvas><canvas></canvas><svg></svg>'; await document.fonts.load("700 40px Inter", "0123456789");
  const trae = (t) => import(URL.createObjectURL(new Blob([t], { type: "text/javascript" }))), F = await trae(figuras), R = { radio_cm: 1.29, pared_cm: 0.17, boca_cm: 22.4, pico_cm: 0.8, menisco_cm: [0.28, 0.26] }, FUERA = R.radio_cm + R.pared_cm, CM = 1 / (Math.PI * R.radio_cm ** 2), OJO = 70, C = document.querySelectorAll("canvas"), svg = document.querySelector("svg");
  const A = []; for (const [i, t] of [portada, deE].entries()) { const { crearAguaRecipiente } = await trae(t); A.push(await new Promise((si, no) => { const x = crearAguaRecipiente(C[i], { recipiente: R, figuras: F.figuras[0], niveles: { foto: { pasos: 160, puntos: 4, puntos_min: 4 } }, nivel: "foto", alListo: () => si(x), alFallar: () => no(new Error("no compiló el agua")) }); })); }
  /** c: la cámara · ox: x del tubo en px · giro, en radianes · deE: 0 la luz de la portada, 1 la de la práctica · sobre: cuánto se ve la escala arriba del 50 · sin: el tubo sin la piedra */
  window.__pinta = async (c, ox, { giro = 0, deE = 0, sobre = 0, sin = false } = {}) => {
    const f = innerHeight / 872, k = c.k * f, oy = c.oy * f, px = (x, y, z) => { const s = OJO / (OJO - z), Y = c.ojo + c.alto + (y - c.ojo - c.alto) * s; return [ox + x * s * k, oy - (Y - c.ojo) * k]; };
    C.forEach((l, i) => { l.style.opacity = i ? deE : 1; if (i && !deE) return; A[i].medir(innerWidth, innerHeight); A[i].dibuja({ centro: [ox, oy], k, dist: OJO, t: 40, ojo: [0, c.ojo], alto: c.alto, recipientes: [{ x: 0, nivel: 50 * CM, tipo: sin ? 0 : F.FIGURA.piedra, y: c.piedra, ola: [0, 0, 0], giro }], burbujas: [] }); });
    // la escala de E, en el frente del vidrio. Desde arriba las cifras van un poco más chicas y más abajo: el 50 no toca la orilla del agua. A la altura del agua quedan como en la práctica
    const q = c.alto / 23, a = Math.max(k * (0.63 - 0.08 * q), 17 * f), arco = (y, a, b) => { let d = ""; const g0 = Math.asin(a / FUERA), g1 = Math.asin(b / FUERA); for (let i = 0; i <= 6; i++) { const x = FUERA * Math.sin(g0 + ((g1 - g0) * i) / 6); d += (i ? "L" : "M") + px(x, y, Math.sqrt(FUERA * FUERA - x * x)).map((v) => v.toFixed(2)).join(" "); } return d; };
    const escala = (de, hasta) => { const d = { 1: "", 5: "", 10: "" }; let n = ""; for (let m = de; m <= hasta; m++) { d[m % 10 ? (m % 5 ? 1 : 5) : 10] += arco(m * CM, -1.12, m % 10 ? (m % 5 ? -0.58 : -0.3) : 0.02); if (m % 10 === 0) { const [x, y] = px(0.14, m * CM, 1.4); n += `<text x="${x}" y="${y + a * 0.365 + 0.13 * k * q}" style="font-size:${a}px" stroke-width="${k * 0.07}"${m === 100 ? ` textLength="${a * 1.555}" lengthAdjust="spacingAndGlyphs"` : ""}>${m}</text>`; } } return `<path stroke-width="${k * 0.036}" d="${d[1]}"/><path stroke-width="${k * 0.044}" d="${d[5]}"/><path stroke-width="${k * 0.056}" d="${d[10]}"/>${n}`; };
    svg.setAttribute("viewBox", `0 0 ${innerWidth} ${innerHeight}`); svg.innerHTML = escala(2, 50) + (sobre ? `<g opacity="${sobre}">${escala(51, 100)}</g>` : "");
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); return true;
  };
}

const A = await arrancar({ raiz, puerto: 8056, salida, gpu: true }), t0 = Date.now(); let mal = 0;
const tope = setTimeout(async () => { console.log("FALLA pasó de 225 s: se suelta el turno"); await A.cerrar?.(); process.exit(1); }, 225000), js = async (x) => JSON.parse((await A.evalua(`(async()=>JSON.stringify((await (${x}))??null))()`)) ?? "null");
const toma = async () => Buffer.from((await A.cdp("Page.captureScreenshot", { format: "png" })).result.data, "base64"), pinta = (c, ox, o = {}) => js(`__pinta(${JSON.stringify(c)},${ox},${JSON.stringify(o)})`);
const abre = async ([w, h], otra = AGUA) => { await A.abrir("plantilla/laboratorio/temas.json", { ancho: w / 2, alto: h / 2, movil: false, dpr: 2 }); await js(`(${prepara})(${[PORTADA, otra, FIGURAS].map((t) => JSON.stringify(t)).join()})`); };
const webp = (entra, a, calidad) => { const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", "-", "-c:v", "libwebp", "-quality", calidad, "-compression_level", "6", join(salida, a)], { input: entra }); if (r.status) throw new Error(a + ": " + r.stderr); console.log(a); };
/** cuadros → mp4, en rango normal de video, como los demás clips */
async function graba(nombre, [w, h, tubo], seg, camara) {
  const f = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "png", "-i", "-", "-an", "-vf", "scale=out_range=tv:out_color_matrix=bt709,format=yuv420p", "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:v", "libx264", "-profile:v", "high", "-preset", "slow", "-crf", "20", "-x264-params", "aq-mode=3:aq-strength=1.2", "-pix_fmt", "yuv420p", "-movflags", "+faststart", join(salida, nombre + ".mp4")], { stdio: ["pipe", "inherit", "inherit"] }), listo = new Promise((r) => f.on("close", r)), N = Math.round(seg * FPS);
  await abre([w, h]); for (let i = 0; i <= N; i++) { const [c, o] = camara(i / N); await pinta(c, tubo / 2, o); if (!f.stdin.write(await toma())) await new Promise((r) => f.stdin.once("drain", r)); }
  f.stdin.end(); await listo; console.log(nombre, N + 1, "cuadros ·", ((Date.now() - t0) / 1000).toFixed(0), "s");
}
try {
  for (const q of que.split(",")) {
    if (q === "mide") for (const [w, h] of [[360, 740], [433, 872], [1366, 768], [1920, 1080]]) {      // en celular la práctica va 60 px más abajo, junto al botón de regresar
      const b = w < 640 ? 60 : 0; await A.abrir("plantilla/interactivos/probeta-modelo/index.html", { ancho: w, alto: h - b, movil: w < 640, dpr: 1, listo: "window.__pieza?.abierta&&document.getElementById('app').dataset.agua==='lista'" }); const m = await js("(()=>{const T=__pieza.motores.Tlahcuilo;return{k:T.k,cam:T.cam,x:T.hueco.ox,y:T.hueco.oy,agua:T.px(0,50*.19128),titulo:document.getElementById('titulo').textContent}})()");
      console.log(`${w}x${h}`, JSON.stringify(m), "→ sobre 872:", JSON.stringify({ oy: +(((m.y + b) * 872) / h).toFixed(1), k: +((m.k * 872) / h).toFixed(2), ojo: +m.cam.y.toFixed(2), x: +(m.x / w).toFixed(3) }));
    }
    if (q === "fotos") for (const o of cuales.split(",")) { await abre(TAM[o].foto); await pinta(QUIETA, TAM[o].foto[2] / 2); webp(await toma(), o + ".webp", "88"); }
    if (q === "piedra") {
      const [w, h, tubo] = TAM.v.video, vistas = [], orilla = Buffer.alloc(CELDA.n * CELDA.filas * 3), corte = `crop=${CELDA.an}:${CELDA.al}:${tubo - CELDA.an / 2}:${CELDA.y * h}`, M = CELDA.an / 2; await abre([w, h], SILUETA);
      for (let i = 0; i < CELDA.n; i++) {
        const giro = (i * 2 * Math.PI) / CELDA.n; await pinta(QUIETA, tubo / 2, { giro }); vistas.push(await toma()); await pinta(QUIETA, tubo / 2, { giro, deE: 1 });
        const g = spawnSync("ffmpeg", ["-v", "error", "-i", "-", "-vf", `${corte},scale=${CELDA.an}:${CELDA.filas}:flags=area`, "-f", "rawvideo", "-pix_fmt", "gray", "-"], { input: await toma() }).stdout; let ya = false;
        for (let y = 0; y < CELDA.filas; y++) { const v = (x) => g[y * CELDA.an + x], hacia = (s) => { let x = M; while (x > 0 && x < CELDA.an - 1 && v(x) > 128) x += s; return x - (s * (128 - v(x))) / Math.max(1, v(x - s) - v(x)) + 0.5; }; if (v(M) <= 128) { if (ya) break; continue; } ya = true; const q = (y * CELDA.n + i) * 3; orilla[q] = Math.round(((M - hacia(-1)) / M) * 255); orilla[q + 1] = Math.round(((hacia(1) - M) / M) * 255); }      // cuánto sale de cada lado del centro; sin piedra, 0
      }
      await pinta(QUIETA, tubo / 2, { sin: true }); vistas.push(await toma()); const o = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${CELDA.n}x${CELDA.filas}`, "-i", "-", join(salida, "orilla.png")], { input: orilla }); if (o.status) throw new Error("orilla: " + o.stderr);
      const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-c:v", "png", "-i", "-", "-vf", `${corte},tile=${CELDA.fila}x${(CELDA.n + 1) / CELDA.fila}`, "-frames:v", "1", "-c:v", "libwebp", "-quality", "82", "-compression_level", "6", join(salida, "piedra.webp")], { input: Buffer.concat(vistas), maxBuffer: 1 << 28 }); if (r.status) throw new Error("piedra: " + r.stderr); console.log("piedra.webp");
    }
    if (q === "baja") for (const o of cuales.split(",")) await graba("baja-" + o, TAM[o].video, BAJA_S, (t) => [curva(suave(t)), {}]);
    if (q === "llega") for (const o of cuales.split(",")) await graba("llega-" + o, TAM[o].video, LLEGA_S, (t) => { const s = suave(t); return [{ ...mezcla(NIVEL, LLEGA[o], s), k: NIVEL.k * (LLEGA[o].k / NIVEL.k) ** s }, { deE: suave(Math.min(1, t * 1.4)), sobre: suave(Math.max(0, t * 2 - 1)) }]; });
  }
} catch (e) { mal++; console.log("FALLA", String(e.stack || e).slice(0, 1500)); }
if (A.consola.length) { mal++; console.log("CONSOLA", [...new Set(A.consola)].slice(0, 6).join(" | ").slice(0, 1500)); }
console.log(mal ? mal + " fallas" : "TODO BIEN", ((Date.now() - t0) / 1000).toFixed(0), "s"); clearTimeout(tope); await A.cerrar?.(); process.exit(mal ? 1 : 0);
