// El tlacuache y el fuego: cuatro pinturas que se relevan al bajar, cada una con su texto. La pintura es una imagen; lo único que se dibuja es su fuego, en un lienzo chico encima.
// Solo se mueve la escena que se ve, a 30 cuadros por segundo, y solo están abiertas esa y sus vecinas. BOCETO: para cambiar las pinturas, relato/C1–C4 (celular) y P1–P4 (PC), con el lugar de su fuego en ESCENAS.
// fuegos: [u, v de la base, medio ancho, alto, cuánto alumbra] · cam: de → a, [punto de la pintura u, v; dónde queda en la pantalla x, y; acercamiento: menos de 1 es que no llega arriba, y ahí el cielo se pierde en la noche; así el tlacuache cabe entero en un celular alto]
const ESCENAS = [
  { d: 7, P: { f: [[.725, .352, .045, .27]], cam: [[.60, .52, .60, .52, 1], [.70, .44, .69, .47, 1.22]] }, C: { f: [[.5, .503, .10, .20]], cam: [[.5, .55, .5, .55, 1], [.5, .52, .5, .56, 1.16]] } },
  { d: 7, P: { f: [[.804, .295, .042, .21], [.872, .478, .021, .105, 2.1]], cam: [[.76, .50, .80, .50, 1.30], [.70, .55, .70, .55, 1.02]] }, C: { f: [[.71, .498, .075, .135], [.832, .618, .038, .075, 1.8]], cam: [[.55, .6, .5, .6, .9], [.575, .6, .5, .6, 1]] } },
  { d: 7, P: { f: [[.5025, .135, .014, .055], [.601, .530, .013, .062, 2.1]], cam: [[.50, .22, .56, .30, 1.42], [.60, .60, .62, .60, 1.10]] }, C: { f: [[.30, .358, .024, .036], [.403, .660, .027, .052, 1.9]], cam: [[.52, .6, .5, .6, .9], [.6, .62, .5, .62, 1]] } },
  { d: 8, P: { f: [[.528, .612, .030, .145, 1.9]], cam: [[.55, .55, .55, .55, 1], [.60, .47, .655, .49, 1.26]] }, C: { f: [[.292, .719, .046, .070, 1.9]], cam: [[.55, .6, .5, .6, .9], [.58, .62, .5, .62, 1.02]] } },
];
// las luces del valle, que se prenden cuando el fuego llega (escena 4): dónde va su recorte, en % de la pintura [izquierda, arriba, ancho, alto]. Las saca fuentes/apaga-valle.mjs
const LUCES = { P: [0, 46, 45, 42], C: [0, 36, 100, 24.5] };
const FUNDE = 1.1, LEE = 1900, tope = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), suave = (v) => { v = tope(v); return v * v * (3 - 2 * v); };      // LEE: lo menos que dura cada texto, aunque se baje de prisa

const VS = "attribute vec2 p; varying vec2 s; void main(){ s=p*.5+.5; s.y=1.-s.y; gl_Position=vec4(p,0.,1.); }";
const FS = `precision highp float; varying vec2 s; uniform sampler2D I, S; uniform vec4 uB, uF[2]; uniform vec2 uE; uniform float uT, uAsp, uSe;
float az(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float rv(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(az(i),az(i+vec2(1,0)),f.x),mix(az(i+vec2(0,1)),az(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return rv(p)*.55+rv(p*2.1+7.)*.28+rv(p*4.3+3.)*.17; }
vec3 im(vec2 u){ return texture2D(I,clamp((u-uB.xy)/uB.zw,.002,.998)).rgb; }
float lum(vec3 c){ float a=max(c.r,.001); return max(smoothstep(.50,.66,1.-c.b/a)*smoothstep(.42,.72,c.r),smoothstep(.77,.86,c.g/a)*smoothstep(.80,.95,c.r)*smoothstep(.12,.25,c.r-c.b)); }
// cuánto de un color es fuego y no cielo. Lo que se desvanece se apaga hacia el rojo, como el fuego de verdad: amarillo sobre azul daba gris verdoso
float arde(vec3 c){ return max(smoothstep(.06,.30,c.r-c.b),smoothstep(.75,.90,c.r)*smoothstep(-.02,.05,c.r-c.b)); }
// la misma pintura sube por dentro de la flama, en dos fases que se relevan
// En el pebetero la flama pintada se tapa con su propio cielo (S) y encima va solo lo que arde: mezclada con el cielo salía gris, y quedaban contornos sueltos. La brasa va aparte: la cola que la abraza también es cálida, y ahí no se toca
vec4 fuego(vec2 u, vec4 f, vec3 c, float k, float es){ if(f.w<=0.) return vec4(0.); vec2 q=vec2((u.x-f.x)/f.z,(f.y-u.y)/f.w); float m=smoothstep(2.1,1.0,abs(q.x))*smoothstep(1.55,1.05,q.y); bool br=es>1.1; m*=br?smoothstep(.02,.34,q.y):smoothstep(.02,.34,q.y+.3*smoothstep(.7,1.,abs(q.x)))*smoothstep(0.,.05,q.y); if(m<=0.) return vec4(0.);
  float t=uT+k*3.7, sube=smoothstep(0.,.55,q.y)*.9+.12; vec3 r=vec3(0.); float w=0., al=0., ws=0.; for(int i=0;i<2;i++){ float ph=fract(t*.95+float(i)*.5), a=1.-abs(ph*2.-1.); a=a*a*(3.-2.*a)+.001; float n=fb(vec2(q.x*1.5+float(i)*9.+floor(t*.95+float(i)*.5)*3.1,q.y*2.2-t*1.7))-.5; float n2=rv(vec2(q.y*2.6-t*2.2,k*5.+float(i)*4.))-.5; vec2 z=u+vec2((n*.80+n2*.75)*f.z*smoothstep(.02,.8,q.y),(ph-.40)*f.w*.24*sube); z.y=min(z.y,max(u.y,f.y-.12*f.w)); vec3 s=im(z); float l=br?1.:arde(s)+.002; r+=s*a*l; ws+=a*l; al+=a*l; w+=a; }
  r/=ws; float ti=.94+.10*sin(t*9.1)*sin(t*5.3+1.)+.10*(rv(vec2(t*4.,q.y*3.))-.5); if(br) return vec4(r*ti,m*clamp(max(lum(r),lum(c))*1.25,0.,1.));
  al=min(1.,al/w*1.1); r*=mix(vec3(1.,.40,.16),vec3(1.),smoothstep(.2,.97,al)); vec3 o=texture2D(S,(u-uB.xy)/uB.zw).rgb; float A=max(al,smoothstep(.015,.06,c.r-c.b-o.r+o.b)); return vec4(mix(o,r*ti,al/max(A,.001)),m*A); }
void main(){
  vec2 u=uB.xy+s*uB.zw; vec3 c=im(u); vec4 a=fuego(u,uF[0],c,0.,uE.x), b=fuego(u,uF[1],c,1.,uE.y); vec3 o=a.rgb*a.a; float al=a.a; o=mix(o,b.rgb,b.a); al=al+b.a*(1.-al);
  // la luz del fuego vive: calienta lo que ya estaba tibio, en lo que se ve (con la pintura sola, la flama tapada se volvía a asomar)
  c=o+c*(1.-al); float ca=clamp((c.r-c.b)*1.7,0.,1.); vec2 bo=min(s,1.-s); float orilla=smoothstep(0.,.12,bo.x)*smoothstep(0.,.12,bo.y);
  for(int i=0;i<2;i++){ vec4 f=uF[i]; if(f.w<=0.) continue; float es=i==0?uE.x:uE.y; vec2 d=(u-vec2(f.x,f.y+(es>1.1?f.w*.35:-f.w*.35)))*vec2(uAsp,1.); f.w*=es; float k=float(i)*3.7, p=(.55*sin(uT*5.3+k)+.45*sin(uT*8.9+1.+k))*.5+(rv(vec2(uT*3.+k,2.))-.5), g=exp(-dot(d,d)/(f.w*f.w*7.)); o+=(c*max(0.,p+.45)*g*.17*(.25+.75*ca)+vec3(1.,.42,.12)*g*g*max(0.,.02+.035*p))*orilla;
    for(int j=0;j<8;j++){ float h=az(vec2(float(j)*1.7+.3,float(i)+2.)), h2=az(vec2(float(j)+9.,h*7.)), v=fract(h+uT*(.10+.13*h2)); vec2 e=(u-vec2(f.x+((h2-.5)*f.z*1.3+sin(uT*(.8+h)+h*30.)*f.z*.8*v+f.z*1.4*v*v*(h-.3)),f.y-f.w*(.30+v*1.65)))*vec2(uAsp,1.); float r=(.0011+.0015*h2)*(.6+.4*uAsp); o+=vec3(1.,.50,.14)*(smoothstep(r*1.8,r*.4,length(e))+exp(-dot(e,e)/(r*r*22.))*.22)*(1.-v)*smoothstep(0.,.12,v)*(.55+.45*sin(uT*8.+h*60.))*orilla; } }
  gl_FragColor=vec4(o,al)*uSe; }`;

/** el cielo de la pintura sin su flama, en 64 puntos de ancho: lo que arde se borra y se rellena desde sus orillas, con todo y su resplandor. r: el pedazo de pintura; [fx, fy, fa, fh]: la flama; x0, y0, w, h: dónde está el pedazo */
function cieloDe(r, [fx, fy, fa, fh], x0, y0, w, h) {
  const W = 64, H = Math.max(8, Math.round(64 * r.height / r.width)), c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d", { willReadFrequently: true }); g.imageSmoothingQuality = "high"; g.drawImage(r, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H), p = Float32Array.from(d.data), ultima = Math.min(H - 1, Math.floor((fy + fh * 0.15 - y0) / h * H)), en = (i, j) => (tope(j, 0, ultima) * W + tope(i, 0, W - 1)) * 4, borra = []; let m = [0, 0, 0], n = 0;      // ultima: abajo del fuego no hace falta cielo
  // el resplandor pintado baja parejo al alejarse de la flama: se quita antes de rellenar y se devuelve después. Sin eso, lo rellenado quedaba plano y se le veía la orilla
  const alto = (fh * r.height / h) / (fa * r.width / w), luz = [70, 26, 5], brillo = new Float32Array(W * H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const qx = (x0 + (i + 0.5) / W * w - fx) / fa, qy = (fy - y0 - (j + 0.5) / H * h) / fh; brillo[j * W + i] = Math.exp(-Math.hypot(0.5, qx, Math.max(0, qy - 0.4, 0.1 - qy) * alto) / 0.95); }
  for (let j = 0; j <= ultima; j++) for (let i = 0; i < W; i++) {
    const qx = (x0 + (i + 0.5) / W * w - fx) / fa, qy = (fy - y0 - (j + 0.5) / H * h) / fh, k = en(i, j); if (Math.abs(qx) > 2.6 || qy > 1.8) continue; let arde = qy < 0.06 && Math.abs(qx) < 2.3;
    if (!arde && Math.abs(qx) < 2 && qy < 1.6) for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) { const e = en(i + x, j + y); arde ||= p[e] - p[e + 2] > 41; }
    if (arde) borra.push([k, en(i - 1, j), en(i + 1, j), en(i, j - 1), en(i, j + 1)]); else { n++; for (let e = 0; e < 3; e++) m[e] += p[k + e]; }
  }
  for (let k = 0; k < p.length; k += 4) for (let e = 0; e < 3; e++) p[k + e] -= luz[e] * brillo[k / 4];
  for (const [k] of borra) for (let e = 0; e < 3; e++) p[k + e] = m[e] / n - luz[e] * 0.1;
  for (let v = 0; v < 160; v++) for (const [k, a, b, s, t] of borra) for (let e = 0; e < 3; e++) p[k + e] = (p[a + e] + p[b + e] + p[s + e] + p[t + e]) / 4;
  for (let k = 0; k < p.length; k += 4) for (let e = 0; e < 3; e++) p[k + e] += luz[e] * brillo[k / 4];
  d.data.set(p); return d;
}

/** qué pedazo de la pintura tiene fuego: de x0,y0 a x1,y1 (0 a 1), w y h en puntos de la pintura, an y al ya reducido */
function pedazo(img, F) {
  let [x0, y0, x1, y1] = [1, 1, 0, 0]; for (const [x, y, a, h, e = 1] of F) { x0 = Math.min(x0, x - Math.max(a * 3.4, h * e * 0.9)); x1 = Math.max(x1, x + Math.max(a * 3.4, h * e * 0.9)); y0 = Math.min(y0, y - h * e * 2.05); y1 = Math.max(y1, y + h * e * 0.8); }
  x0 = tope(x0); y0 = tope(y0); x1 = tope(x1); y1 = tope(y1); const w = (x1 - x0) * img.naturalWidth, h = (y1 - y0) * img.naturalHeight, k = Math.min(1, 640 / Math.max(w, h)); return { x0, y0, x1, y1, w, h, an: Math.round(w * k), al: Math.round(h * k) };
}
/** recorta ese pedazo sin detener la página (el dibujo directo volvía a abrir la pintura entera). null si el equipo no sabe */
async function recorta(img, F) {
  try { const { x0, y0, w, h, an, al } = pedazo(img, F), b = await (await fetch(img.src)).blob(); return await createImageBitmap(b, Math.round(x0 * img.naturalWidth), Math.round(y0 * img.naturalHeight), Math.round(w), Math.round(h), { resizeWidth: an, resizeHeight: al, resizeQuality: "medium" }); } catch { return null; }
}

/** el fuego: un lienzo chico que se pone encima de la pintura, en su mismo lugar. null si el equipo no puede: la pintura se queda sola */
function crearFuego() {
  const l = document.createElement("canvas"), gl = l.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true }); if (!gl) return null; l.className = "fuego";
  const sh = (t, x) => { const o = gl.createShader(t); gl.shaderSource(o, x); gl.compileShader(o); return o; }, pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(pr, 0, "p"); gl.linkProgram(pr); const aparte = gl.getExtension("KHR_parallel_shader_compile"); let sirve = null;
  const N = {}, u = (n) => (N[n] ??= gl.getUniformLocation(pr, n));
  function prepara() {
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.uniform1i(u("S"), 1); for (const unidad of [gl.TEXTURE1, gl.TEXTURE0]) { gl.activeTexture(unidad); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }
  }
  return {
    l, get viva() { return !gl.isContextLost(); },
    /** true: ya se puede usar · false: este equipo no puede · null: todavía se arma (preguntar antes de tiempo detiene la página) */
    listo() { if (sirve === null && !(aparte && !gl.getProgramParameter(pr, aparte.COMPLETION_STATUS_KHR))) { sirve = gl.getProgramParameter(pr, gl.LINK_STATUS); if (sirve) prepara(); else console.warn("fuego:", gl.getProgramInfoLog(pr)); } return sirve; },
    /** se cambia de pintura: solo sube a la tarjeta el pedazo donde está el fuego. trozo: ese pedazo ya recortado, si se pudo */
    pon(img, F, nitidez, trozo) {
      const { x0, y0, x1, y1, w, h, an, al } = pedazo(img, F), W = img.naturalWidth, H = img.naturalHeight, r = document.createElement("canvas"); r.width = an; r.height = al; if (trozo) r.getContext("2d").drawImage(trozo, 0, 0, an, al); else r.getContext("2d").drawImage(img, x0 * W, y0 * H, w, h, 0, 0, an, al);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, r); if (!F[0][4]) { gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cieloDe(r, F[0], x0, y0, x1 - x0, y1 - y0)); gl.activeTexture(gl.TEXTURE0); } r.width = 0; Object.assign(l.style, { left: x0 * 100 + "%", top: y0 * 100 + "%", width: (x1 - x0) * 100 + "%", height: (y1 - y0) * 100 + "%" }); this.mide(nitidez);
      gl.uniform4f(u("uB"), x0, y0, x1 - x0, y1 - y0); gl.uniform4fv(u("uF[0]"), [...F[0].slice(0, 4), ...(F[1] || [0, 0, 0, 0]).slice(0, 4)]); gl.uniform2f(u("uE"), F[0][4] || 1, F[1]?.[4] || 1); gl.uniform1f(u("uAsp"), W / H);
    },
    mide(d) { const w = Math.round(l.offsetWidth * d), h = Math.round(l.offsetHeight * d); if (w && (l.width !== w || l.height !== h)) { l.width = w; l.height = h; gl.viewport(0, 0, w, h); } },
    dibuja(t, se) { gl.uniform1f(u("uT"), t); gl.uniform1f(u("uSe"), se); gl.drawArrays(gl.TRIANGLES, 0, 3); },
    suelta() { l.remove(); gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}

/** kit/arranque.js recarga la página si una tarjeta perdida no regresa en 3 s. El fuego regresa en un lienzo nuevo: hay que decírselo, salvo que también falte la de la portada */
const avisaQueVolvio = () => { if (!document.getElementById("lienzo")?.getContext("webgl2")?.isContextLost()) dispatchEvent(new Event("webglcontextrestored")); };

/** @param f el recuadro del acto: trae .pinturas y la lista de textos */
export function crearRelato(f, { quieto, ancha }) {
  const caja = f.querySelector(".pinturas"), lis = [...f.querySelectorAll("ol > li")], niebla = [...caja.querySelectorAll(".niebla")], P = ESCENAS.map(() => { const d = document.createElement("div"), i = new Image(); d.className = "pintura"; i.alt = ""; i.decoding = "async"; d.append(i); niebla[0].before(d); return { d, i, lista: false }; });
  let k = -1, meta = 0, T = 0, t = 0, desde = -1e9, W = 0, H = 0, vivo = false, raf = 0, antes = 0, fuego = null, deQuien = -1, sin = 0, funde = 0, espera = 0, nitidez = 1.5;
  const de = (j) => ESCENAS[j][ancha.matches ? "P" : "C"], luces = [1, 2, 3].map(() => { const i = new Image(); i.alt = ""; i.decoding = "async"; i.className = "luz"; P[3].d.append(i); return i; }), prende = (si) => P[3].d.classList.toggle("prende", si);
  function abre(j) { const p = P[j]; if (!p || p.pide) return p?.pide; const u = new URL(`relato/${ancha.matches ? "P" : "C"}${j + 1}.webp`, import.meta.url).href; p.i.src = u; if (j === 3) luces.forEach((l, n) => { const [x, y, w, h] = LUCES[ancha.matches ? "P" : "C"]; Object.assign(l.style, { left: x + "%", top: y + "%", width: w + "%", height: h + "%" }); l.src = u.replace(".webp", `-luz${n + 1}.webp`); }); return (p.pide = p.i.decode().then(() => { if (p.i.src !== u) return; p.lista = true; mira(); if (!quieto) recorta(p.i, de(j).f).then((z) => { if (p.i.src === u && p.lista) p.z = z; else z?.close(); }); }, () => { p.pide = null; })); }
  function cierra(j) { const p = P[j]; if (!p.pide) return; p.pide = null; p.lista = false; p.z?.close(); p.z = undefined; p.i.removeAttribute("src"); p.d.classList.remove("puesta"); if (j === 3) { prende(false); luces.forEach((l) => l.removeAttribute("src")); } }
  /** dónde va la pintura: cubre la pantalla de lado a lado y la cámara se acerca despacio. Mide de una vez lo que medirá de cerca, para no perder nitidez */
  function encuadra(j, e) {
    const [a, b] = de(j).cam, A = a.map((v, i) => v + (b[i] - v) * e), ia = ancha.matches ? 16 / 9 : 9 / 16, pa = W / H, w = pa > ia ? W : H * ia, h = w / ia, llena = ancha.matches ? 0 : W / w, M = Math.max(a[4], b[4], llena * 1.06), z = Math.max(A[4], llena * (1 + 0.06 * e)), lim = (q, s, r0) => { const r = r0 > 1 ? r0 : Math.min(1, r0 * 1.01); return tope(q, s * r, 1 - (1 - s) * r); }, x = lim(A[0], A[2], W / w / z), y = lim(A[1], A[3], H / h / z), s = P[j].d.style;
    if (s.width !== w * M + "px") { s.width = w * M + "px"; s.height = h * M + "px"; } s.transform = `translate(${(A[2] * W - x * w * z).toFixed(2)}px,${(A[3] * H - y * h * z).toFixed(2)}px) scale(${(z / M).toFixed(5)})`;
  }
  /** pasa a la escena que toca: una por una, con su texto, y no antes de que se alcance a leer la de antes */
  function mira() {
    clearTimeout(espera); if (!vivo) return; const ahora = performance.now(), j = k < 0 ? meta : k + Math.sign(meta - k); if (j === k) return void abre(k + 1);
    if (!P[j].lista) return void abre(j); const falta = k < 0 ? 0 : LEE - (ahora - desde); if (falta > 0) { espera = setTimeout(mira, falta + 10); return; }
    const era = k; k = j; T = 0; desde = ahora; prende(quieto && k === 3); funde = era < 0 ? 0 : FUNDE; encuadra(k, quieto ? 1 : 0); P.forEach((p, i) => { p.d.style.zIndex = i === k ? 2 : i === era ? 1 : 0; }); if (era < 0) P[k].d.style.transition = "none"; void P[k].d.offsetWidth; P[k].d.classList.add("puesta"); if (era < 0) requestAnimationFrame(() => { P[k].d.style.transition = ""; }); lis.forEach((l, i) => l.classList.toggle("puesto", i === k)); f.dataset.escena = k + 1;
    clearTimeout(mira.t); mira.t = setTimeout(() => { P.forEach((p, i) => { if (i !== k) p.d.classList.remove("puesta"); if (Math.abs(i - k) > 1) cierra(i); }); abre(k + 1); mira(); }, era < 0 ? 0 : (quieto ? 250 : FUNDE * 1000) + 60); anda();
  }
  function cuadro(ahora) {
    raf = 0; if (!vivo || document.hidden) return; if (ahora - antes < 29) { raf = requestAnimationFrame(cuadro); return; } const dt = Math.min(0.08, (ahora - antes) / 1000); antes = ahora; t += dt; T += dt; funde -= dt;
    const e = tope(T / ESCENAS[k].d); encuadra(k, e * 0.35 + suave(e) * 0.65); niebla.forEach((n, i) => { n.style.transform = `translate3d(${(Math.sin(t * 0.07 + i * 2.4) * 16).toFixed(2)}%,${(Math.sin(t * 0.11 + i) * 2.5).toFixed(2)}%,0)`; });
    if (k === 3 && T > 1.5) prende(true);      // el fuego ya llegó
    if (deQuien !== k && ahora > sin) { if (!fuego?.viva) { fuego?.l.remove(); fuego = crearFuego(); sin = fuego ? 0 : 1e15; if (faltaba && fuego) { faltaba = false; avisaQueVolvio(); } } else if (funde <= 0 && P[k].z !== undefined) { const ya = fuego.listo(); if (ya === false) { fuego.suelta(); fuego = null; sin = 1e15; } else if (ya) { P[k].d.append(fuego.l); fuego.pon(P[k].i, de(k).f, Math.min(devicePixelRatio || 1, nitidez), P[k].z); deQuien = k; T0 = t; } } }
    if (deQuien >= 0 && fuego) { if (fuego.viva) fuego.dibuja(t, suave((t - T0) / 0.5)); else { fuego.l.remove(); fuego = null; deQuien = -1; sin = ahora + 1500; faltaba = true; } }      // si el celular le quita la tarjeta, la pintura se queda y el fuego vuelve solo
    raf = requestAnimationFrame(cuadro);
  }
  let T0 = 0, faltaba = false;
  const anda = () => { if (vivo && !quieto && k >= 0 && !raf) { antes = performance.now(); raf = requestAnimationFrame(cuadro); } }, para = () => { cancelAnimationFrame(raf); raf = 0; clearTimeout(espera); };
  const mide = () => { W = f.clientWidth; H = f.clientHeight; if (k >= 0) encuadra(k, quieto ? 1 : tope(T / ESCENAS[k].d)); if (deQuien >= 0) fuego?.mide(Math.min(devicePixelRatio || 1, nitidez)); };
  const suelta = () => { para(); clearTimeout(mira.t); fuego?.suelta(); fuego = null; deQuien = -1; P.forEach((_, i) => cierra(i)); k = -1; };
  addEventListener("resize", () => { if (P.some((p) => p.pide)) mide(); }); ancha.addEventListener("change", () => { if (!P.some((p) => p.pide)) return; suelta(); mide(); if (vivo) mira(); }); document.addEventListener("visibilitychange", anda);
  return {
    alista() { for (let j = 1; j < 5; j++) fetch(new URL(`relato/${ancha.matches ? "P" : "C"}${j}.webp`, import.meta.url), { priority: "low" }).then((r) => r.blob()).catch(() => {}); },
    acerca() { if (!W) mide(); abre(Math.max(0, k, meta)); }, suelta, va(p) { if (p !== meta || !vivo) { meta = p; if (!vivo) { vivo = true; if (!W) mide(); anda(); } mira(); } }, para() { if (vivo) { vivo = false; para(); } },
    ver: () => ({ escena: k + 1, texto: lis[k]?.textContent, abiertas: P.filter((p) => p.pide).length, fuego: !!fuego, mueve: !!raf }),
  };
}
