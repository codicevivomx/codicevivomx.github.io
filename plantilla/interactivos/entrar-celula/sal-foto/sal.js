// Prueba chica: la sal despega lo de adentro de cada célula sobre la foto real. Es un MODELO encima de una foto, y lo dice.
// La pared son los pixeles de la foto y no se mueve. Lo de adentro se dibuja con su propio color, juntándose hacia el centro.
import { crearModelo, medidas } from "./modelo.js";
const $ = (id) => document.getElementById(id), P = new URLSearchParams(location.search), CAPTURA = P.has("captura"), CALIDAD = P.get("calidad") || "alta";
const lienzo = $("lienzo"), gl = lienzo.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });

const FS = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D uFoto, uVacia, uDentro, uMapa, uBorde, uCel; uniform vec3 uTono; uniform vec4 uVista; uniform float uFrente; out vec4 sale;
const float M = 512.;
int cual(ivec2 p) { return int(texelFetch(uMapa, clamp(p, ivec2(0), ivec2(511)), 0).b * 255. + .5) / 4; }
float uno(ivec2 p, int k) { vec3 m = texelFetch(uMapa, clamp(p, ivec2(0), ivec2(511)), 0).rgb * 255. + .5; return int(m.b) / 4 == k ? (floor(m.r) * 16. + floor(m.g / 16.)) / 4095. : 0.; }
void main() {
  vec2 p = uVista.xy + vec2(gl_FragCoord.x, uVista.w - gl_FragCoord.y) * uVista.z;            // en pixeles de la foto de 1600
  float r = distance(p, vec2(800., 801.)); if (r > 786.) { sale = vec4(.02, .027, .043, 1.); return; }
  float x = p.x / 1600. - uFrente - .02 * sin(p.y * .006), luz = exp(-x * x * 260.);           // la orilla del agua nueva dobla tantito la luz
  p += vec2(-x * luz * 90., 0.);
  vec2 u = p / 1600.; vec3 foto = texture(uFoto, u).rgb, c = foto;
  vec2 q = u * M - .5; ivec2 i = ivec2(floor(q)); vec2 f = fract(q); int k = cual(ivec2(floor(u * M)));
  if (k > 0) {
    vec4 a = texelFetch(uCel, ivec2(0, k), 0);
    if (a.y > 0.) {
      vec4 b = texelFetch(uCel, ivec2(1, k), 0), e = texelFetch(uCel, ivec2(2, k), 0), o = texelFetch(uCel, ivec2(3, k), 0);
      float phi = mix(mix(uno(i, k), uno(i + ivec2(1, 0), k), f.x), mix(uno(i + ivec2(0, 1), k), uno(i + ivec2(1), k), f.x), f.y);
      vec4 bo = texture(uBorde, u); float d = (phi - a.x) / max(1e-4, bo.r * bo.r * .06);
      vec2 h = p - b.xy, w = vec2(dot(h, b.zw), dot(h, vec2(-b.w, b.z)));
      w = vec2(mix(o.x, o.y, (w.x - e.x) / (e.y - e.x)), mix(o.z, o.w, (w.y - e.z) / (e.w - e.z)));
      vec3 bg = bo.g * uTono, ino = texture(uDentro, (b.xy + w.x * b.zw + w.y * vec2(-b.w, b.z)) / 1600.).rgb;
      ino = bg * pow(clamp(ino / bg, .02, 1.15), vec3(a.z));                                    // menos agua, el mismo pigmento: más oscuro
      float ancho = max(3., uVista.z * 1.6), m = smoothstep(0., 1., d / ancho + .5), raya = exp(-(d - 1.) * (d - 1.) / 4.84) * a.w, brillo = exp(-(d + 4.) * (d + 4.) / 9.) * a.w;
      vec3 v = mix(texture(uVacia, u).rgb, ino, m); v = v * (1. - .27 * raya) + brillo * .1 * (1. - v); c = mix(foto, v, a.y);
    }
  }
  c *= 1. + .16 * luz * sign(x) * smoothstep(0., .03, abs(x));
  sale = vec4(mix(c, vec3(.02, .027, .043), smoothstep(778., 786., r)), 1.);
}`;
const VS = `#version 300 es
void main() { vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0., 1.); }`;

const pieza = (tipo, s) => { const o = gl.createShader(tipo); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
const prog = gl.createProgram(); for (const o of [pieza(gl.VERTEX_SHADER, VS), pieza(gl.FRAGMENT_SHADER, FS)]) gl.attachShader(prog, o);
gl.linkProgram(prog); gl.useProgram(prog); const U = (n) => gl.getUniformLocation(prog, n);
async function textura(n, nombre, archivo, exacta) {
  const im = await createImageBitmap(await (await fetch(archivo)).blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, im);
  const F = exacta ? gl.NEAREST : gl.LINEAR; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, F); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, F);
  for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE); gl.uniform1i(U(nombre), n);
}
const [datos] = await Promise.all([fetch("celulas.json").then((r) => r.json()), textura(0, "uFoto", "foto.webp"), textura(1, "uVacia", "vacia.webp"), textura(2, "uDentro", "contenido.webp"), textura(3, "uMapa", "mapa.webp", true), textura(4, "uBorde", "borde.webp")]);
const modelo = crearModelo(datos.celulas), tabla = new Float32Array(16 * 64);
gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const w of [gl.TEXTURE_MAG_FILTER, gl.TEXTURE_MIN_FILTER]) gl.texParameteri(gl.TEXTURE_2D, w, gl.NEAREST); gl.uniform1i(U("uCel"), 5); gl.uniform3fv(U("uTono"), datos.tono);

function dibuja() {
  const r = lienzo.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, CALIDAD === "ligera" ? 1 : 2), w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
  if (lienzo.width !== w || lienzo.height !== h) { lienzo.width = w; lienzo.height = h; }
  const alto = Math.min(r.height * 0.98, r.width * 1.5), z = 1572 / (alto * dpr);               // en cel vertical el campo se sale por los lados: así las células se ven grandes
  gl.viewport(0, 0, w, h); gl.uniform4f(U("uVista"), 800 - (w / 2) * z, 801 - (h / 2) * z, z, h); gl.uniform1f(U("uFrente"), modelo.frente);
  for (const c of modelo.cels) medidas(c, tabla.subarray(c.k * 16, c.k * 16 + 16));
  gl.activeTexture(gl.TEXTURE5); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 4, 64, 0, gl.RGBA, gl.FLOAT, tabla); gl.drawArrays(gl.TRIANGLES, 0, 3);
}

let anda = false, antes = 0, paso = "foto";
const pon = (id, t) => { $(id).hidden = !t; if (t) $(id).textContent = t; };
function chapa(modelada) { $("chapa").classList.toggle("modelo", modelada); $("chapa").innerHTML = modelada ? "<b>Modelo sobre una foto real</b><span>No es un video · acelerado</span>" : "<b>Foto real</b><span>400 aumentos</span>"; $("cambios").textContent = modelada ? " · modificada" : " · recortada"; }
function avanza(dt) {
  modelo.paso(dt);
  if (paso === "sale" && modelo.quieto()) { paso = "despegada"; pon("haz", "La pared se quedó. Lo de adentro se encogió."); pon("porque", "Afuera hay más sal que adentro, así que el agua sale de la célula. La pared es firme y no la sigue."); $("b-haz").textContent = "Echar agua de la llave"; $("b-haz").hidden = false; }
  if (paso === "entra" && modelo.enFoto() && modelo.t > 5) { paso = "foto"; chapa(false); pon("haz", "El agua volvió a entrar."); pon("porque", "Ahora hay más cosas disueltas adentro que afuera. En la foto, algunas células ya estaban un poco despegadas: así vuelven a quedar."); $("b-haz").textContent = "Echar agua con sal"; $("b-haz").hidden = false; }
}
function cuadro(t) { const dt = Math.min(0.05, (t - antes) / 1000); antes = t; avanza(dt); dibuja(); if (paso === "sale" || paso === "entra") requestAnimationFrame(cuadro); else anda = false; }
function arranca() { if (anda || CAPTURA) return; anda = true; antes = performance.now(); requestAnimationFrame(cuadro); }
$("b-haz").addEventListener("click", () => {
  const sal = paso === "foto"; paso = sal ? "sale" : "entra"; modelo.echa(sal ? "sal" : "llave"); chapa(true); $("b-haz").hidden = true; pon("porque", ""); pon("haz", sal ? "Mira la orilla de cada célula…" : "Ahora entra agua sin sal…"); arranca();
});
new ResizeObserver(() => dibuja()).observe(lienzo); dibuja();
window.__sal = { avanza: (dt) => { avanza(dt); dibuja(); }, dibuja, modelo, estado: () => ({ paso, t: +modelo.t.toFixed(2), v: modelo.cels.map((c) => +c.ve.toFixed(3)) }), gl };
