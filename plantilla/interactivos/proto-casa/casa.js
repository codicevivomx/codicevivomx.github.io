import { crearAfuera } from "./afuera.js";
// Adentro de una casa: al amanecer todas las casas echan humo menos una. Baja del aire, entra a lo oscuro, sopla las brasas, ve que la casa es un solo cuarto y al salir su humo se une a los demás.
// La escena son tres fotos del mismo cuarto hechas en Blender (luz de la puerta, brasas y fuego) que se suman aquí: por eso el fuego puede crecer y parpadear sin costo.
const $ = (i) => document.getElementById(i), marco = $("marco"), cv = $("lienzo"), panel = $("panel"), marcas = $("marcas"), video = $("baja"), aire = $("aire"), Q = new URLSearchParams(location.search);
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches || Q.has("quieto"), lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), suave = (x) => { x = lim(x); return x * x * (3 - 2 * x); };
if (Q.has("proyector")) document.body.dataset.tamano = "proyector";
$("saber").innerHTML = ic("porque"); $("cierra").innerHTML = ic("cerrar"); $("saber").onclick = () => $("fuentes").showModal(); $("cierra").onclick = () => $("fuentes").close();
const E = { fase: "aire", dijo: 0, dia: 1, brasa: .25, fuego: 0, soplo: 0, junta: 0, sopla: false, px: .5, py: .5, vx: 0, quiere: null, desde: 0, chispa: 0, listo: false, t: 0, mez: 0, sol: .5, tuyo: 0, zoom: 1 }; window.__casa = E;
const L = await fetch("img/lugares.json").then((r) => r.json());
const fase = (f) => { E.fase = f; E.desde = E.t; marco.dataset.fase = f; };
// ---------- encuadre: una foto cuadrada que siempre cubre la pantalla; lo que sobra se recorre con el dedo
const cuadro = () => { const w = marco.clientWidth, h = marco.clientHeight, s = Math.max(w, h) * (w > h && h < 520 ? 1.25 : 1) * E.zoom; return { w, h, s, mx: w / s / 2, my: h / s / 2 }; };
const centra = () => { const c = cuadro(); E.px = lim(E.px, c.mx, 1 - c.mx); E.py = lim(E.py, c.my, 1 - c.my); }, lugar = ([x, y]) => { const c = cuadro(); return [(x - E.px) * c.s + c.w / 2, (y - E.py) * c.s + c.h / 2]; };
const encuadra = (el) => { const c = cuadro(); el.style.width = c.s + "px"; el.style.height = c.s * (el === video ? 1.25 : 1) + "px";      // el video trae abajo su hondura
   el.style.transform = `translate(${c.w / 2 - E.px * c.s}px, ${c.h / 2 - E.py * c.s}px)`; };
const barra = () => document.querySelector(".arriba").getBoundingClientRect().bottom, libre = ([x, y]) => { const c = cuadro(), r = panel.getBoundingClientRect(), hay = panel.textContent !== "", al = hay && r.left > c.w * .4, cx = al ? r.left / 2 : c.w / 2, cy = (barra() + (hay && !al ? r.top : c.h)) / 2; return [lim(x - (cx - c.w / 2) / c.s, c.mx, 1 - c.mx), lim(y - (cy - c.h / 2) / c.s, c.my, 1 - c.my)]; };      // pone un punto a la mitad de lo que el panel deja ver
const destino = (p, dy = 0) => { const c = cuadro(); return [lim(p[0], c.mx, 1 - c.mx), lim(p[1] + dy, c.my, 1 - c.my)]; };
// ---------- dibujo
const gl = cv.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" }); let dibuja = () => {};
const VS = `#version 300 es
in vec2 p; out vec2 q; void main() { q = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`, FS = `#version 300 es
precision highp float; in vec2 q; out vec4 o;
uniform sampler2D dia, brasa, fuego, hondo; uniform vec4 v; uniform vec2 par, fog, lla; uniform vec4 k; uniform float t, hf;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p) { return n(p) * .55 + n(p * 2.1 + 7.) * .3 + n(p * 4.3 + 3.) * .15; }
vec3 lin(vec3 c) { return c * c * (c * .305 + .695); }
void main() {
  vec2 u = v.xy + (vec2(q.x, 1. - q.y) - .5) * v.zw; float z = texture(hondo, u).r; vec2 w = u; for (int i = 0; i < 3; i++) { z = texture(hondo, w).r; w = u + par * (z - hf); }
  float a = fb(vec2(t * 7., 1.)), b = fb(vec2(t * 5.3, 9.));
  vec3 c = lin(texture(dia, w).rgb) * k.x;
  // brasas: el color sale de qué tan calientes están
  float g = lin(texture(brasa, w).rgb).r, viva = .62 + .76 * fb(w * 42. - vec2(0., t * .55)); c += g * k.y * viva * .8 * mix(vec3(1., .13, .012), vec3(1., .5, .1), clamp(g * g * k.y * .42 * viva, 0., 1.));
  c += lin(texture(fuego, w).rgb) * k.z * (.74 + .42 * a + (w.x - fog.x) * (b - .5) * .5);
  // la flama: seis lenguas que nacen en las brasas, pasan por detrás de las piedras y lamen la olla
  vec2 f = (w - lla) / (fog.y - lla.y); f.y = 1. - f.y; float al = clamp(k.w, 0., 1.15);
  if (al > .01 && abs(f.x) < 1.2 && f.y > -.15 && f.y < 1.9) {
    float s = 0.; for (int i = 0; i < 6; i++) { float n1 = float(i), d = n1 - 2.5, q = (.94 + .30 * abs(d) / 2.5) * (.68 + .70 * fb(vec2(t * 1.9 + n1 * 9., n1 * 3. + .5))), y = (f.y + .1) / (al * q), yc = clamp(y, 0., 1.2);
      float x = f.x - d * .235 * (1. + .32 * yc - .25 * yc * yc) + (fb(vec2(f.x * 1.6 + n1 * 5., f.y * 1.5 - t * (2.4 + n1 * .21))) - .5) * (.06 + .5 * yc) + (fb(vec2(f.x * 4.2 + n1 * 3., f.y * 3.6 - t * 4.1)) - .5) * .16 * yc;
      float an = pow(max(.235 * (1. - y), .001), .8) * (.42 + .75 * smoothstep(0., .3, y)); s += (1. - smoothstep(an * .05, an, abs(x))) * smoothstep(0., .14, y) * (1. - smoothstep(.7, 1.02, y)); }
    vec2 o1 = (w - vec2(.543, .571)) / vec2(.0479, .0387), o2 = (w - vec2(.5443, .528)) / vec2(.0366, .0145); float olla = 1. - smoothstep(.9, 1.06, min(dot(o1, o1), dot(o2, o2)));
    s *= 1. - smoothstep(hf + .009, hf + .019, texture(hondo, w).r) * (1. - olla); s *= 1. - olla * smoothstep(.34, .78, f.y + .5 * (fb(vec2(f.x * 3., f.y * 2. - t * 2.2)) - .5));
    c += mix(vec3(1., .17, .012), vec3(1.35, .66, .15), smoothstep(.1, 1., s)) * pow(min(s, 1.5), .8) * min(1., al * 1.4);
  }
  float hu = fb(vec2(u.x * 5. + sin(t * .2), u.y * 3.5 + t * .22)); c += vec3(.55, .42, .3) * k.z * .035 * hu * (1. - smoothstep(.1, .75, u.y));                 // humo tenue hacia el techo
  float M = max(max(c.r, max(c.g, c.b)), .0001), M2 = M > .5 ? .5 + .5 * (1. - exp(-(M - .5) * 1.5)) : M; c = mix(c * M2 / M, M2 * vec3(1., .86, .52), clamp((M - .85) * .38, 0., .55));      // lo muy brillante se apaga sin cambiar de color
  c = pow(max(c, 0.), vec3(1. / 2.2)); c *= 1. - .22 * dot(q - .5, q - .5) * 2.; o = vec4(c + (h(gl_FragCoord.xy + t) - .5) / 255., 1.);
}`, VC = `#version 300 es
in vec4 p; out float a; uniform vec2 r; void main() { gl_Position = vec4(p.xy, 0., 1.); gl_PointSize = p.z * r.x; a = p.w; }`, FC = `#version 300 es
precision mediump float; in float a; out vec4 o; void main() { float d = length(gl_PointCoord - .5) * 2.; o = vec4(vec3(1., .55, .16) * a * smoothstep(1., .1, d), 1.); }`;
const CH = Array.from({ length: 48 }, () => ({ v: 0 })), foto = (u) => new Promise((si, no) => { const i = new Image(); i.onload = () => i.decode?.().then(() => si(i), () => si(i)) ?? si(i); i.onerror = () => no(new Error("no llegó " + u)); i.src = u; });
async function prepara() {
  if (!gl) throw new Error("sin WebGL2");
  const pr = (a, b) => { const p = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); } gl.bindAttribLocation(p, 0, "p"); gl.linkProgram(p); return p; };
  const A = pr(VS, FS), C = pr(VC, FC), U = {}; for (const n of ["dia", "brasa", "fuego", "hondo", "v", "par", "fog", "lla", "k", "t", "hf"]) U[n] = gl.getUniformLocation(A, n); const Ur = gl.getUniformLocation(C, "r");
  const I = await Promise.all(["dia", "brasa", "fuego", "hondo"].map((n) => foto(`img/${n}.${n === "hondo" ? "png" : "webp"}`))); gl.useProgram(A);
  I.forEach((im, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.uniform1i(U[["dia", "brasa", "fuego", "hondo"][i]], i); });
  const cu = gl.createVertexArray(), bc = gl.createBuffer(); gl.bindVertexArray(cu); gl.bindBuffer(gl.ARRAY_BUFFER, bc); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const vc = gl.createVertexArray(), bp = gl.createBuffer(), dp = new Float32Array(CH.length * 4); gl.bindVertexArray(vc); gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bufferData(gl.ARRAY_BUFFER, dp.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.blendFunc(gl.ONE, gl.ONE);
  dibuja = (t) => {
    const c = cuadro(), d = Math.min(devicePixelRatio || 1, 2, 2200 / Math.max(c.w, c.h)), W = Math.round(c.w * d), H = Math.round(c.h * d); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } gl.viewport(0, 0, W, H);
    gl.disable(gl.BLEND); gl.useProgram(A); gl.bindVertexArray(cu); gl.uniform4f(U.v, E.px, E.py, c.mx * 2, c.my * 2); gl.uniform2f(U.par, E.par?.[0] ?? 0, E.par?.[1] ?? 0); gl.uniform2f(U.fog, ...L.fogon); gl.uniform2f(U.lla, ...L.llama); gl.uniform4f(U.k, E.dia, E.brasa, E.fuego, E.flama ?? 0); gl.uniform1f(U.t, t); gl.uniform1f(U.hf, L.hf); gl.drawArrays(gl.TRIANGLES, 0, 3);
    let k = 0; for (const s of CH) if (s.v > 0) { const [x, y] = lugar([s.x, s.y]); dp.set([x / c.w * 2 - 1, 1 - y / c.h * 2, s.r * d, Math.min(1, s.v * 2) * (.5 + .5 * Math.sin(t * 30 + s.f))], k++ * 4); }
    if (k) { gl.enable(gl.BLEND); gl.useProgram(C); gl.bindVertexArray(vc); gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bufferSubData(gl.ARRAY_BUFFER, 0, dp); gl.uniform2f(Ur, 1, 1); gl.drawArrays(gl.POINTS, 0, k); }
  }; E.listo = true;
}
let AF = null; crearAfuera($("afuera"), L, video, foto).then((a) => { AF = a; marco.dataset.vivo = ""; }).catch((e) => console.warn("casa: afuera se queda la foto,", e.message));
const lista = prepara().catch((e) => { E.error = String(e); console.warn("casa: sin dibujo vivo,", e); });
// ---------- sonido hecho aquí: soplido y viento (aire filtrado) y leña que truena. Pedido a Caquiztli: grabaciones reales de los tres
let au = null, mudo = false; try { mudo = localStorage.getItem("proto-casa-mudo") === "1"; } catch {}
const boton = () => { $("sonido").innerHTML = ic(mudo ? "mudo" : "sonido"); $("sonido").setAttribute("aria-label", mudo ? "Prender el sonido" : "Quitar el sonido"); $("sonido").setAttribute("aria-pressed", String(!mudo)); }; boton();
$("sonido").onclick = () => { mudo = !mudo; try { localStorage.setItem("proto-casa-mudo", mudo ? "1" : "0"); } catch {} boton(); au?.sale.gain.setTargetAtTime(mudo ? 0 : .8, au.c.currentTime, .05); };
function suena() {
  if (au) return void au.c.resume?.(); try {
    const c = new AudioContext(), b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const sale = c.createGain(); sale.gain.value = mudo ? 0 : .8; sale.connect(c.destination); const tira = (tipo, f, q) => { const s = c.createBufferSource(), fi = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; fi.type = tipo; fi.frequency.value = f; fi.Q.value = q; g.gain.value = 0; s.connect(fi).connect(g).connect(sale); s.start(); return { fi, g }; };
    au = { c, b, sale, soplo: tira("bandpass", 900, .7), arde: tira("lowpass", 240, .4), aire: tira("lowpass", 380, .3) };
  } catch {}
}
function truena(f = 1) { if (!au || mudo) return; const { c, b, sale } = au, s = c.createBufferSource(), p = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; s.buffer = b; p.type = "bandpass"; p.frequency.value = 1200 + Math.random() * 3200; p.Q.value = 2.5; g.gain.setValueAtTime(.5 * f * (.3 + Math.random()), t); g.gain.exponentialRampToValueAtTime(.001, t + .012 + Math.random() * .05); s.connect(p).connect(g).connect(sale); s.start(t, Math.random() * 1.8, .09); }
const chispas = (n) => { for (const s of CH) if (n > 0 && s.v <= 0) { n--; Object.assign(s, { v: .5 + Math.random() * .9, x: L.fogon[0] + (Math.random() - .5) * .05, y: L.fogon[1] - .01, vx: (Math.random() - .5) * .05, vy: -.07 - Math.random() * .16, r: 2.2 + Math.random() * 2.6, f: Math.random() * 9 }); } };
// ---------- lo que se lee
const pinta = (h) => { panel.innerHTML = h; }, B = (t, id, c = "") => `<button type="button" class="boton ${c}" id="${id}">${t}</button>`, senal = (t, p, c, id) => { marcas.insertAdjacentHTML("beforeend", `<button type="button" class="senal ${c}" id="${id}"><span>${t}</span></button>`); const e = marcas.lastElementChild; e.p = p; return e; }, rotulo = (t, p) => { marcas.insertAdjacentHTML("beforeend", `<div class="rotulo">${t}</div>`); marcas.lastElementChild.p = p; };
const FUEGO = [.5435, .585], cuartos = (n) => (n === 1 ? "uno" : n === 3 ? "tres" : "cinco");
function empieza() {
  fase("aire"); AF?.foto(); delete marco.dataset.alba; delete marco.dataset.dentro; delete marco.dataset.suave; marcas.innerHTML = ""; Object.assign(E, { dia: 1, brasa: .25, fuego: 0, flama: 0, soplo: 0, junta: 0, sopla: false, mez: 0, sol: .5, tuyo: 0, zoom: 1 }); if (!aire.src.endsWith("aire.webp")) aire.src = "img/aire.webp"; delete video.dataset.va; try { video.pause(); video.currentTime = 0; } catch {}
  rotulo("Esta casa", L.casa1); pinta(`<h2>¿Cuántos cuartos tiene por dentro?</h2><div class="cuantos">${[1, 3, 5].map((n) => `<button type="button" class="boton" data-n="${n}" aria-label="${n === 1 ? "1 cuarto" : n + " cuartos"}">${n}</button>`).join("")}</div>`);
  [E.px, E.py] = libre([L.casa1[0], L.casa1[1] + .05]); encuadra(aire); panel.querySelectorAll("[data-n]").forEach((b) => (b.onclick = () => { E.dijo = +b.dataset.n; suena(); entra(); }));
}
async function entra() {
  if (E.fase !== "aire") return; marcas.innerHTML = ""; fase("baja"); AF?.empiezaCine(); const a = [E.px, E.py]; let va = false;
  if (!quieto) try { await Promise.race([video.play(), new Promise((_, no) => setTimeout(no, 2500))]); va = true; } catch {}
  if (va) { if (!AF) video.dataset.va = ""; const b = destino(L.fogon, .1); await new Promise((si) => { const tope = performance.now() + 12000, r = () => { const f = suave((video.currentTime / (video.duration || 6) - .35) / .6); E.px = a[0] + (b[0] - a[0]) * f; E.py = a[1] + (b[1] - a[1]) * f; encuadra(video); if (video.ended || performance.now() > tope) si(); else requestAnimationFrame(r); }; r(); }); }
  await Promise.race([lista, new Promise((si) => setTimeout(si, 9000))]); [E.px, E.py] = destino(L.fogon, .1); if (!E.listo) return sinDibujo(); if (!va) marco.dataset.suave = ""; dibuja(E.t); marco.dataset.dentro = ""; oscuro();
}
function oscuro() { fase("oscuro"); const s = senal("Sopla aquí", L.fogon, "soplar", "soplar"); s.onkeydown = (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); sopla(true); } }; s.onkeyup = s.onblur = () => sopla(false); pinta(`<h2>Adentro casi no se ve</h2><p>Las demás casas ya echan humo. Aquí quedan unas brasas: deja el dedo sobre ellas para soplarles.</p>`); if (matchMedia("(hover: hover)").matches) panel.querySelector("p").textContent = "Las demás casas ya echan humo. Aquí quedan unas brasas: mantén presionado sobre ellas para soplarles."; E.quiere = libre(L.fogon); }
function sopla(si) { if (E.fase !== "oscuro") si = false; if (si && !E.sopla) { E.junta += .16; suena(); navigator.vibrate?.(8); } E.sopla = si; marco.toggleAttribute("data-sopla", si); }
function prende() { sopla(false); fase("prende"); marcas.innerHTML = ""; pinta(""); chispas(30); for (let i = 0; i < 6; i++) setTimeout(truena, i * 90, 1.4); navigator.vibrate?.([20, 40, 30]); setTimeout(casa, quieto ? 700 : 2300); }
function casa() {
  if (E.fase !== "prende") return; fase("casa"); pinta(`<p class="grande">Es un solo cuarto</p><p>${E.dijo === 1 ? "Le atinaste." : `Dijiste ${cuartos(E.dijo)}.`} Toda la casa mide unos 16&nbsp;m²: la tercera parte de un salón de 6 por 8&nbsp;metros.</p><div class="fila">${B("¿Por qué tan chica?", "por", "principal")}</div>`);
  $("por").onclick = porque; if (!E.listo) return; E.quiere = libre(FUEGO); for (const [t, p, d] of [["Fogón", FUEGO, "En náhuatl, <i>tlecuilli</i>. Por un fogón así se reconoció la cocina de una casa excavada."], ["Muro", [.60, .30], "De adobe: bloques de lodo secados al sol, sobre un cimiento de piedra."], ["Techo", [.70, .143], "De paja, amarrada sobre palos."]]) { const s = senal(t, p, "vista", ""); s.onclick = () => { panel.querySelector("p:not(.grande)").innerHTML = `<strong>${t}.</strong> ${d}`; E.quiere = libre(p); }; }
}
// el final: sale por la luz de la puerta y ve la ciudad; de su techo empieza a salir humo, igual que de los demás
const enTecho = () => libre([L.casa1[0], L.casa1[1] - .05]);
function porque() {
  marcas.innerHTML = ""; pinta(""); fase("sale"); E.quiere = null; E.salio = 0; marco.dataset.alba = ""; const sigue = (ms, f) => setTimeout(() => { if (E.fase === "sale") f(); }, quieto ? Math.min(ms, 60) : ms);
  sigue(800, () => { AF?.foto(); delete marco.dataset.dentro; if (!aire.src.endsWith("aire.webp")) aire.src = "img/aire.webp"; Object.assign(E, { mez: 0, sol: quieto ? 1 : .15, tuyo: quieto ? 1 : 0, zoom: quieto ? 1 : 1.3, salio: E.t }); [E.px, E.py] = enTecho(); encuadra(aire); delete marco.dataset.alba; });
  sigue(4200, () => pinta(`<p class="grande">${AF ? "Ese humo es tu fuego" : "Afuera hay más casas"}</p>`));
  sigue(8200, () => { pinta(`<h2>Y tu casa no está sola</h2><p>${AF ? "Cada humo sale de un cuarto con su fogón. " : ""}Varios cuartos compartían un patio, casi todos con la puerta hacia él. También había casas más grandes.</p><div class="fila">${B("Empezar otra vez", "otra")}${B("¿Cómo lo sabemos?", "como")}</div>`); $("otra").onclick = empieza; $("como").onclick = () => $("fuentes").showModal(); });
}
function sinDibujo() { aire.src = "img/fuego-fija.webp"; delete video.dataset.va; fase("prende"); casa(); [E.px, E.py] = libre(FUEGO); encuadra(aire); }
// ---------- dedo y ratón: sobre las brasas sopla; en lo demás, mira alrededor
let dedo = null; const cerca = (x, y) => { const [a, b] = lugar(L.fogon); return Math.hypot(x - a, y - b) < Math.max(84, cuadro().s * .1); };
marco.addEventListener("pointerdown", (e) => { if (!("dentro" in marco.dataset) || e.target.closest(".arriba, #panel, dialog, .vista")) return; const s = E.fase === "oscuro" && cerca(e.clientX, e.clientY); dedo = { id: e.pointerId, x: e.clientX, y: e.clientY, s }; try { marco.setPointerCapture(e.pointerId); } catch {} if (s) sopla(true); else marco.dataset.gira = ""; E.quiere = null; });
marco.addEventListener("pointermove", (e) => { const c = cuadro(); if (e.pointerType === "mouse" || dedo) E.mira = [(e.clientX / c.w - .5), (e.clientY / c.h - .5)]; if (!dedo || dedo.id !== e.pointerId || dedo.s) return; const dx = (e.clientX - dedo.x) / c.s; E.px -= dx; E.py -= (e.clientY - dedo.y) / c.s; E.vx = -dx * 60; dedo.x = e.clientX; dedo.y = e.clientY; centra(); });
for (const k of ["pointerup", "pointercancel", "lostpointercapture"]) marco.addEventListener(k, (e) => { if (dedo?.id !== e.pointerId) return; if (dedo.s) sopla(false); dedo = null; delete marco.dataset.gira; }); marco.addEventListener("contextmenu", (e) => { if (e.target.closest("#marcas, canvas")) e.preventDefault(); });
addEventListener("keydown", (e) => { if (!("dentro" in marco.dataset) || $("fuentes").open) return; const d = { ArrowLeft: [-.06, 0], ArrowRight: [.06, 0], ArrowUp: [0, -.06], ArrowDown: [0, .06] }[e.key]; if (d) { E.quiere = [E.px + d[0], E.py + d[1]]; e.preventDefault(); } });
addEventListener("resize", () => { centra(); if (E.fase === "aire") [E.px, E.py] = libre([L.casa1[0], L.casa1[1] + .05]); else if (E.fase === "sale" && !("dentro" in marco.dataset)) [E.px, E.py] = enTecho(); for (const x of [aire, video]) encuadra(x); }); addEventListener("blur", () => sopla(false));
// ---------- el tiempo
let antes = performance.now(); E.par = [0, 0]; E.sig = 0;
function paso(dt) {
  E.t += dt; const en = E.t - E.desde, va = (k, a, v) => (E[k] += (a - E[k]) * (1 - Math.exp(-dt * v)));
  if (E.fase === "oscuro") {
    va("soplo", E.sopla ? 1 : 0, 9); E.junta = Math.max(0, E.junta + dt * (E.sopla ? .52 : -.05)); va("dia", .30 + .1 * suave(en / 6), 1.6); va("brasa", .55 + 1.7 * lim(E.junta) + 1.6 * E.soplo, 5); if (E.sopla && Math.random() < dt * 16) chispas(1); if (E.sopla && Math.random() < dt * 5) truena(.6);
    if (E.junta >= 1) prende(); else if (en > 14 && !panel.querySelector("#ya")) { panel.querySelector("p").textContent = "No levantes el dedo hasta que salga la flama."; panel.insertAdjacentHTML("beforeend", `<div class="fila">${B("Prender el fuego", "ya")}</div>`); $("ya").onclick = prende; }
  } else if (E.fase === "prende" || E.fase === "casa") { va("soplo", 0, 6); va("dia", .35, 1.2); va("brasa", 1.4, 2); E.fuego += (1 - E.fuego) * (1 - Math.exp(-dt * (en > .25 || E.fase === "casa" ? 1.9 : .4))); va("flama", 1, 2.4); if (Math.random() < dt * 5) truena(.55); if (Math.random() < dt * 2.2) chispas(1); }
  if (E.fase === "baja") { if (AF?.hayCine) E.mez = Math.min(1, E.mez + dt * 3.2); va("sol", .75, .5); }
  if (E.fase === "sale" && E.salio && !quieto) { const k = E.t - E.salio; E.tuyo = suave((k - .8) / 9) * .98; E.sol = .15 + .85 * suave(k / 7); E.zoom = 1.3 - .3 * suave(k / 9.5); const d = enTecho(), a = 1 - Math.exp(-dt * 2.5); E.px += (d[0] - E.px) * a; E.py += (d[1] - E.py) * a; centra(); encuadra(aire); }
  for (const s of CH) if (s.v > 0) { s.v -= dt; s.vx += (Math.random() - .5) * dt * .5; s.x += s.vx * dt; s.y += s.vy * dt; s.vy *= 1 - dt * .5; }
  if (E.quiere) { const c = cuadro(); E.quiere = [lim(E.quiere[0], c.mx, 1 - c.mx), lim(E.quiere[1], c.my, 1 - c.my)]; va("px", E.quiere[0], 4); va("py", E.quiere[1], 4); if (Math.hypot(E.px - E.quiere[0], E.py - E.quiere[1]) < .001) E.quiere = null; } else if (!dedo && Math.abs(E.vx) > .002) { E.px += E.vx * dt; E.vx *= Math.exp(-dt * 5); centra(); }
  const m = E.mira || [0, 0], r = quieto ? 0 : 1, a = 1 - Math.exp(-dt * 3); E.par[0] += (r * (-m[0] * .03 + .004 * Math.sin(E.t * .5)) - E.par[0]) * a; E.par[1] += (r * (-m[1] * .02 + .003 * Math.sin(E.t * .37)) - E.par[1]) * a;
  if (au) { const t = au.c.currentTime, f = ("dentro" in marco.dataset) ? E.fuego : 0; au.soplo.g.gain.setTargetAtTime(E.soplo * .32, t, .05); au.soplo.fi.frequency.setTargetAtTime(700 + 500 * E.soplo, t, .1); au.arde.g.gain.setTargetAtTime(f * .16, t, .2); au.aire.g.gain.setTargetAtTime("dentro" in marco.dataset ? .008 : .05 * (.75 + .25 * Math.sin(E.t * .5)), t, .5); }      // afuera, viento suave; adentro casi no se oye
}
function acomoda() { if (!marcas.children.length) return; const c = cuadro(), b = barra(), r = panel.getBoundingClientRect(); for (const e of marcas.children) { const [x, y] = lugar(e.p), alto = e.firstElementChild?.offsetHeight || 30; e.style.left = x + "px"; e.style.top = y + "px"; const w2 = (e.w2 ??= (e.firstElementChild || e).offsetWidth / 2), der = r.left > c.w * .4 && panel.textContent && y > r.top - 40 ? r.left - 8 : c.w - 8, dx = Math.min(Math.max(x, 8 + w2), der - w2) - x; e.style.setProperty("--dx", (Math.abs(dx) < w2 - 14 ? dx : 0) + "px"); if (e.classList.contains("vista")) e.classList.toggle("abajo", y < b + alto + 34); e.style.visibility = e.id !== "soplar" && (x < 8 || x > c.w - 8 || y < b + 10 || y > c.h - 10 || (x > r.left - 14 && x < r.right + 14 && y > r.top - 14)) ? "hidden" : ""; } }
function cuadroNuevo(ya) { const dt = Math.min(.05, (ya - antes) / 1000); antes = ya; if (!document.hidden) { paso(dt); if ("dentro" in marco.dataset && E.listo) dibuja(E.t); else AF?.dibuja(quieto ? 9 : E.t, cuadro(), E); acomoda(); } requestAnimationFrame(cuadroNuevo); }
empieza(); requestAnimationFrame(cuadroNuevo);
