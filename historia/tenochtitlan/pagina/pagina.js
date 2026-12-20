// Tenochtitlan, 1519 — arma la página desde contenido.json (textos, puntos y fuentes) y fuentes.json (bibliografía).
// Sin dependencias. Las imágenes van en img/<nombre>-960.webp (cel) e img/<nombre>-1920.webp (PC). Maqueta o pintada se
// elige vista por vista en contenido.json → vistas (la pintada es img/<nombre>-pintada-…): no toca este archivo.
// Parte 1, el viaje: la imagen se queda fija y las tarjetas se deslizan; al cambiar de tarjeta la cámara vuela a ese
// lugar (video corto, sin sonido, que se pide en ese momento) y aparecen las etiquetas, cuyo lugar calcula la maqueta
// (viaje.json). Con «reducir movimiento», ahorro de datos o si el video falla, la vista entra con disolvencia.
// Entre dos paradas pintadas no hay video de maqueta: la cámara se acerca hacia donde queda la parada siguiente, con
// relieve (lo cercano se mueve más: img/<vista>-relieve.png), y cruza suave a su vista. Si la parada trae video pintado
// («vuelo_pintado» en contenido.json) se usa ese. En reposo la vista pintada tiene un paralaje leve.
// Modo clase (botón «Modo clase» o «?clase»): una parada por pantalla, letra grande, para proyectar; se avanza con las
// flechas, Re Pág y Av Pág (control de presentaciones) o los botones.

const aviso = () => { const a = document.getElementById("aviso"); if (a) a.hidden = false; };
addEventListener("error", aviso);
addEventListener("unhandledrejection", aviso);

const CEL = matchMedia("(max-width: 700px)");
const ANCHO = matchMedia("(min-width: 900px)");   // desde aquí el viaje va en dos columnas: tarjetas a la izquierda, imagen fija a la derecha
const QUIETO = matchMedia("(prefers-reduced-motion: reduce)");
const CLASE = () => document.documentElement.classList.contains("clase");

function crea(etiqueta, atributos = {}, ...hijos) {
  const e = document.createElement(etiqueta);
  for (const [k, v] of Object.entries(atributos)) {
    if (v === false || v == null) continue;
    if (k === "class") e.className = v; else if (k === "text") e.textContent = v; else e.setAttribute(k, v === true ? "" : v);
  }
  e.append(...hijos.filter((h) => h != null));
  return e;
}
// maqueta o pintada, vista por vista (contenido.json → vistas)
let VISTAS = {};
const pintada = (nombre) => VISTAS[nombre] === "pintada";
const deVista = (nombre) => nombre + (pintada(nombre) ? "-pintada" : "");
const archivo = (nombre) => `img/${deVista(nombre)}-${CEL.matches ? 960 : 1920}.webp`;
// el texto alterno de una vista pintada no dice «Maqueta»
const altDe = (alt, nombre) => (pintada(nombre) ? alt.replace(/^Maqueta (del?) /, "Recreación $1 ") : alt);

// <picture>: 960 px en cel, 1920 en PC. «perezosa»: true = se pide al acercarse; false = la primera de la página (con
// prioridad); "ya" = se pide al armar la página (para imágenes que empiezan ocultas: una perezosa oculta nunca se pide)
// «deMaqueta»: true = siempre la de maqueta (el corte se abre sobre la maqueta aunque la vista de fuera esté pintada)
function foto(nombre, alt, perezosa = true, deMaqueta = false) {
  const n = deMaqueta ? nombre : deVista(nombre);
  return crea("picture", {},
    crea("source", { media: CEL.media, srcset: `img/${n}-960.webp` }),
    crea("img", { src: `img/${n}-1920.webp`, width: 1920, height: 1080, alt, decoding: "async", loading: perezosa === true ? "lazy" : "eager", fetchpriority: perezosa === false ? "high" : null, draggable: "false" }));
}

let F = {};
function citas(pares) {
  const p = crea("p", { class: "fuente" }, pares.length > 1 ? "Fuentes: " : "Fuente: ");
  pares.forEach(([clave, pagina], i) => {
    p.append(crea("a", { href: "#f-" + clave, text: F[clave].corto + (pagina ? ", " + pagina : "") }));
  });
  return p;
}

function parada(C, e, n, total, cel) {
  const sec = crea("section", { class: "parada", id: e.id, "aria-labelledby": e.id + "-t" },
    crea("div", { class: "cabeza" },
      crea("p", { class: "paso" }, crea("span", { class: "num", "aria-hidden": "true", text: String(n) }), `${C.rotulos.parte} ${n} de ${total} · ${e.guia}`),
      crea("h2", { id: e.id + "-t", text: e.titulo }),
      crea("p", { class: "instruccion", text: e.instruccion })));
  const cuerpo = crea("div", { class: "cuerpo" });
  cuerpo.style.setProperty("--cel", cel);
  sec.append(cuerpo);
  return { sec, cuerpo };
}
// la marca «imagen provisional» va solo donde alguna de las vistas que se ven sigue siendo de maqueta
const marca = (C, ...nombres) => (nombres.some((v) => !pintada(v)) ? crea("span", { class: "marca", text: C.etiqueta.marca }) : null);

// ---------- Relieve 2.5D: dibuja una vista (o el cruce entre dos) desplazando cada punto según su profundidad ----------
// «z» = [x, y, cuánto]: la imagen se acerca hacia el punto (x, y), y lo cercano crece más que lo lejano. «d» = [dx, dy]:
// corrimiento leve (paralaje). Devuelve null si no hay WebGL: entonces la página usa la disolvencia de siempre.
function relieve(lienzo) {
  let gl = null;
  try { gl = lienzo.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }); } catch {}
  if (!gl) return null;
  const arma = (tipo, codigo) => { const o = gl.createShader(tipo); gl.shaderSource(o, codigo); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null; };
  const v = arma(gl.VERTEX_SHADER, "attribute vec2 p; varying vec2 v; void main() { v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }");
  const f = arma(gl.FRAGMENT_SHADER, `precision mediump float; varying vec2 v;
    uniform sampler2D A, RA, B, RB; uniform vec3 za, zb; uniform vec2 da, db; uniform float mezcla;
    vec4 toma(sampler2D t, sampler2D r, vec3 z, vec2 d) {
      vec2 u = v;
      for (int i = 0; i < 3; i++) { float h = texture2D(r, u).r; u = z.xy + (v - z.xy) / (1. + z.z * (.55 + .9 * h)) + d * (h - .3); }
      return texture2D(t, clamp(u, 0., 1.));
    }
    void main() { vec4 a = toma(A, RA, za, da); gl_FragColor = mezcla <= 0. ? a : mix(a, toma(B, RB, zb, db), mezcla); }`);
  if (!v || !f) return null;
  const prog = gl.createProgram(); gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const lugar = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(lugar); gl.vertexAttribPointer(lugar, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(["A", "RA", "B", "RB", "za", "zb", "da", "db", "mezcla"].map((n) => [n, gl.getUniformLocation(prog, n)]));
  ["A", "RA", "B", "RB"].forEach((n, i) => gl.uniform1i(U[n], i));
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  const vistas = new Map();   // nombre → { color, alto: texturas } o una promesa mientras cargan
  let vivo = true;
  lienzo.addEventListener("webglcontextlost", (ev) => { ev.preventDefault(); vivo = false; vistas.clear(); });
  const textura = (img) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    for (const [k, q] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, q);
    return t;
  };
  const baja = (src) => new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = src; });
  return {
    vivo: () => vivo,
    tiene: (nombre) => vivo && vistas.has(nombre) && !(vistas.get(nombre) instanceof Promise),
    // baja la vista y su relieve y las sube a la tarjeta de video; resuelve false si algo falla o tarda más que «tope»
    carga(nombre, tope = 5000) {
      if (!vivo) return Promise.resolve(false);
      if (!vistas.has(nombre)) {
        const p = Promise.all([baja(archivo(nombre)), baja(`img/${nombre}-relieve.png`)]).then(([c, r]) => {
          if (!vivo) return false;
          vistas.set(nombre, { color: textura(c), alto: textura(r) }); return true;
        }).catch(() => { vistas.delete(nombre); return false; });
        vistas.set(nombre, p);
      }
      const q = vistas.get(nombre);
      return q instanceof Promise ? Promise.race([q, new Promise((r) => setTimeout(() => r(false), tope))]) : Promise.resolve(true);
    },
    // se quedan solo las vistas de la lista (la que se ve y sus vecinas): un cel no guarda once imágenes en la tarjeta
    conserva(nombres) { for (const [n, t] of vistas) if (!nombres.includes(n) && !(t instanceof Promise)) { gl.deleteTexture(t.color); gl.deleteTexture(t.alto); vistas.delete(n); } },
    pinta(a, za, da, b, zb = za, db = da, mezcla = 0) {
      const A = vistas.get(a), B = b ? vistas.get(b) : A;
      if (!vivo || !A || A instanceof Promise || !B || B instanceof Promise) return false;
      const W = Math.round(Math.min(lienzo.clientWidth * Math.min(devicePixelRatio || 1, 2), CEL.matches ? 960 : 1920)), H = Math.round(W * 9 / 16);
      if (lienzo.width !== W || lienzo.height !== H) { lienzo.width = W; lienzo.height = H; }
      gl.viewport(0, 0, W, H);
      [A.color, A.alto, B.color, B.alto].forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); });
      gl.uniform3f(U.za, za[0], 1 - za[1], za[2]); gl.uniform3f(U.zb, zb[0], 1 - zb[1], zb[2]);
      gl.uniform2f(U.da, da[0], -da[1]); gl.uniform2f(U.db, db[0], -db[1]); gl.uniform1f(U.mezcla, b ? mezcla : 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return true;
    },
  };
}

// ---------- Parte 1: el viaje. La imagen se queda fija, las tarjetas se deslizan y la cámara viaja ----------
// Capas del lienzo, de abajo arriba: la vista de la parada (fija), el video del vuelo, la vista que entra con
// disolvencia y las etiquetas. vuelos/<id>-ida-<ancho>.mp4 va de la parada anterior a la parada <id>; «vuelta» es el
// mismo al revés. Entre paradas vecinas la cámara vuela (video); si se salta a otra, o con «reducir movimiento»,
// ahorro de datos o un video que no llega, la vista entra con disolvencia. Entre paradas pintadas: video pintado si lo
// hay; si no, acercamiento guiado con relieve (capa «relieve», entre la vista fija y el video).
// El lugar de cada etiqueta sale de la maqueta (viaje.json): aquí solo se decide hacia dónde abre su caja.
function paradaViaje(C, e, n, total, V) {
  const { sec, cuerpo } = parada(C, e, n, total, "16 / 9");
  sec.classList.add("viaje"); cuerpo.className = "viaje-cuerpo";
  const P = e.pasos, lugarDe = Object.fromEntries(V.pasos.map((p) => [p.id, p.etiquetas])), rumbo = Object.fromEntries(V.pasos.map((p) => [p.id, p]));
  const capa = (clase, alt) => crea("img", { class: clase, alt, width: 1920, height: 1080, decoding: "async", draggable: "false" });
  const base = capa("vista", ""), entra = capa("capa-vuelo", "");
  base.setAttribute("fetchpriority", "high");
  const video = crea("video", { class: "capa-vuelo", playsinline: true, preload: "none", "aria-hidden": "true", tabindex: "-1", disablepictureinpicture: true });
  video.muted = true; video.defaultMuted = true;
  const carteles = crea("div", { class: "carteles", "aria-hidden": "true" });
  const tela = crea("canvas", { class: "relieve", "aria-hidden": "true" });
  const lienzo = crea("div", { class: "lienzo" }, base, tela, video, entra, carteles);
  const sello = crea("span", { class: "marca", text: C.etiqueta.marca });
  const estado = crea("p", { class: "estado-vuelo", hidden: true, text: e.cargando });
  const escenario = crea("div", { class: "escenario", role: "img" }, lienzo, sello, estado);
  const barras = P.map(() => crea("i"));
  const cuenta = crea("p", { class: "cuenta-v", "aria-live": "polite" });
  const fijo = crea("div", { class: "viaje-fijo" }, escenario, crea("div", { class: "avance", "aria-hidden": "true" }, ...barras), cuenta);
  const tarjetas = P.map((p, i) => crea("li", { class: "paso-v", "data-paso": p.id },
    crea("article", { class: "tarjeta" },
      crea("p", { class: "paso", text: `${C.rotulos.parada} ${i + 1} de ${P.length}` }), crea("h3", { text: p.titulo }),
      crea("p", { class: "dato", text: (pintada(p.imagen) && p.texto_pintada) || p.texto }), citas(p.fuentes),
      p.enlace ? crea("a", { class: "enlace", href: "#" + p.enlace.a, text: p.enlace.texto }) : null)));
  cuerpo.append(fijo, crea("ol", { class: "viaje-pasos" }, ...tarjetas));

  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const lista_ = (img, ms) => Promise.race([img.decode().catch(() => {}), espera(ms)]);   // imagen decodificada, o el tope
  const sinVideo = () => QUIETO.matches || navigator.connection?.saveData === true || !video.canPlayType || !video.canPlayType('video/mp4; codecs="avc1.42E01E"');
  // hay video entre dos paradas vecinas si las dos son de maqueta, o si las dos están pintadas y la de llegada trae video pintado
  const dePintadas = (i, j) => pintada(P[i].imagen) && pintada(P[j].imagen);
  const hayVuelo = (i, j) => Math.abs(i - j) === 1 && (dePintadas(i, j) ? !!P[Math.max(i, j)].vuelo_pintado : !pintada(P[i].imagen) && !pintada(P[j].imagen));
  const delVuelo = (i, j) => `vuelos/${P[Math.max(i, j)].id}-${j > i ? "ida" : "vuelta"}${dePintadas(i, j) ? "-pintada" : ""}-${CEL.matches ? 960 : 1280}.mp4`;

  // ---- relieve: paralaje leve en reposo y acercamiento guiado entre paradas pintadas ----
  let rel; const R = () => (rel === undefined ? (rel = relieve(tela)) : rel);   // se arma hasta que hace falta
  const conRelieve = (i) => pintada(P[i].imagen) && !QUIETO.matches && navigator.connection?.saveData !== true;
  let aLaVista = false, apunta = [0, 0], enReposo = -1, cuadroR = 0, ultimo = 0;
  // el relieve se arma con la imagen casi completa a la vista (al abrir la página en cel solo asoma: ahí no se baja nada)
  new IntersectionObserver((x) => { const q = x[x.length - 1]; aLaVista = q.isIntersecting && q.intersectionRatio >= 0.85; if (aLaVista && enReposo >= 0) descansar(enReposo); }, { threshold: [0, 0.85, 1] }).observe(escenario);
  // mientras la página se desliza, el vaivén se detiene: el dedo manda y el hilo principal queda libre
  let deslizando = 0;
  addEventListener("scroll", () => { clearTimeout(deslizando); deslizando = setTimeout(() => { deslizando = 0; mecer(); }, 400); }, { passive: true });
  escenario.addEventListener("pointermove", (ev) => { if (ev.pointerType !== "mouse") return; const r = escenario.getBoundingClientRect(); apunta = [(ev.clientX - r.left) / r.width - 0.5, (ev.clientY - r.top) / r.height - 0.5]; });
  escenario.addEventListener("pointerleave", () => { apunta = [0, 0]; });
  let mira = [0, 0];
  function mecer() {
    if (cuadroR) return;
    cuadroR = requestAnimationFrame((t) => {
      cuadroR = 0;
      const i = enReposo;
      if (i < 0 || !aLaVista || deslizando || document.hidden || !conRelieve(i) || escenario.dataset.estado !== "quieto" || !R()?.tiene(P[i].imagen)) { if (i >= 0 && !conRelieve(i)) apagar(); return; }
      if (t - ultimo > 30) {   // unos 30 cuadros por segundo bastan para un vaivén lento
        ultimo = t;
        mira = [mira[0] + (apunta[0] - mira[0]) * 0.06, mira[1] + (apunta[1] - mira[1]) * 0.06];
        const d = [Math.sin(t / 4300) * 0.0035 - mira[0] * 0.012, Math.cos(t / 5700) * 0.002 - mira[1] * 0.008];
        if (R().pinta(P[i].imagen, [0.5, 0.5, 0], d)) { tela.classList.add("ver"); escenario.dataset.relieve = P[i].id; }
      }
      mecer();
    });
  }
  function apagar() { tela.classList.remove("ver"); delete escenario.dataset.relieve; }
  // deja la parada i en reposo con relieve (cuando sus texturas estén); mientras tanto se ve la imagen fija
  async function descansar(i) {
    enReposo = i;
    if (!conRelieve(i)) return apagar();
    if (!aLaVista && !tela.classList.contains("ver")) return;   // nada se baja ni se arma hasta que la imagen del viaje está a la vista
    if (!R()) return apagar();
    if (!R().tiene(P[i].imagen)) apagar();
    R().conserva([i - 1, i, i + 1].filter((k) => P[k]).map((k) => P[k].imagen));
    if (await R().carga(P[i].imagen, 8000) && enReposo === i) mecer();
  }
  addEventListener("visibilitychange", mecer);
  QUIETO.addEventListener?.("change", () => { if (QUIETO.matches) apagar(); else mecer(); });
  // acercamiento guiado de la parada «de» a la parada «i» (vecinas, las dos pintadas): hacia adelante la vista se acerca
  // al punto donde queda la parada siguiente y cruza a su vista; hacia atrás, lo mismo al revés
  const suave = (u) => u * u * (3 - 2 * u), tramo = (a, b, u) => suave(Math.min(1, Math.max(0, (u - a) / (b - a))));
  async function acercar(de, i, t) {
    const r = R(); if (!r) return false;
    const [a, b] = await Promise.all([r.carga(P[de].imagen, 4000), r.carga(P[i].imagen, 4000)]);
    if (!a || !b || t !== turno) return false;
    const adelante = i > de, lejos = P[adelante ? de : i], pt = rumbo[lejos.id]?.sig || { x: 0.5, y: 0.5 };   // la vista que se acerca es siempre la de la parada anterior
    const dura = 1700, t0 = performance.now(), jala = [(pt.x - 0.5) * 0.05, (pt.y - 0.5) * 0.05];
    enReposo = -1; tela.classList.add("ver"); escenario.dataset.relieve = "vuelo";
    return new Promise((listo) => {
      const paso = (ahora) => {
        if (t !== turno) return listo(false);
        const u = Math.min(1, (ahora - t0) / dura), e_ = suave(u);
        const ok = adelante
          ? r.pinta(P[de].imagen, [pt.x, pt.y, e_ * 0.9], [0, 0], P[i].imagen, [0.5, 0.5, 0], [jala[0] * (1 - e_), jala[1] * (1 - e_)], tramo(0.4, 1, u))
          : r.pinta(P[de].imagen, [0.5, 0.5, 0], [jala[0] * e_, jala[1] * e_], P[i].imagen, [pt.x, pt.y, (1 - e_) * 0.9], [0, 0], tramo(0, 0.6, u));
        if (!ok) return listo(false);
        if (u < 1) requestAnimationFrame(paso); else listo(true);
      };
      requestAnimationFrame(paso);
    });
  }
  let mostrado = -1, meta = 0, turno = 0, reloj = 0, soltar = null;

  // ---- etiquetas con flecha: el punto viene de la maqueta; la caja abre hacia donde cabe sin tapar otra ----
  function acomodar() {
    const R = escenario.getBoundingClientRect(), L = lienzo.getBoundingClientRect(), largo = CLASE() ? Math.max(CEL.matches ? 22 : 38, R.width * 0.034) : CEL.matches ? 22 : 38;
    const cs = [...carteles.children], fijos = [];
    if (!sello.hidden) { const m = sello.getBoundingClientRect(); fijos.push([m.left - R.left, m.top - R.top, m.right - R.left, m.bottom - R.top]); }
    const pts = cs.map((c) => [L.left - R.left + c.dataset.x * L.width, L.top - R.top + c.dataset.y * L.height]);
    const med = cs.map((c) => [c.lastChild.offsetWidth, c.lastChild.offsetHeight]);
    const opciones = cs.map((c, k) => {
      const [x, y] = pts[k], o = [];
      for (const lg of [largo, largo * 1.8, largo * 2.7, largo * 3.6])
        for (const v of (y < R.height * 0.3 ? ["abajo", "arriba"] : ["arriba", "abajo"]))
          for (const hz of (x > R.width * 0.6 ? ["izq", "centro", "der"] : ["der", "centro", "izq"])) o.push([v, hz, lg]);
      return o;
    });
    const caja = (k, [v, hz, lg]) => { const [x, y] = pts[k], [w, h] = med[k], x0 = hz === "der" ? x - 14 : hz === "izq" ? x + 14 - w : x - w / 2, y0 = v === "arriba" ? y - lg - h : y + lg; return [x0, y0, x0 + w, y0 + h]; };
    const tallo = (k, [v, , lg]) => { const [x, y] = pts[k]; return v === "arriba" ? [x - 2, y - lg, x + 2, y] : [x - 2, y, x + 2, y + lg]; };
    const lejos = (r, q, aire) => r[2] < q[0] - aire || r[0] > q[2] + aire || r[3] < q[1] - aire || r[1] > q[3] + aire;
    // libre: la caja cabe en la imagen, no tapa la marca, otro punto, otra caja ni la flecha de otra; y su flecha no cruza otra caja
    const libre = (k, o, puestos) => {
      const r = caja(k, o), t = tallo(k, o);
      return r[0] >= 4 && r[1] >= 4 && r[2] <= R.width - 4 && r[3] <= R.height - 4 && fijos.every((q) => lejos(r, q, 3)) &&
        pts.every(([px, py], j) => j === k || px < r[0] - 6 || px > r[2] + 6 || py < r[1] - 6 || py > r[3] + 6) &&
        puestos.every(([q, s]) => lejos(r, q, 3) && lejos(r, s, 2) && lejos(t, q, 2));
    };
    // busca un acomodo para todas (pocas etiquetas: se prueban combinaciones con tope); si no hay, cada una toma su primera opción libre
    let vueltas = 0, mejor = null;
    const busca = (k, puestos, elegidas) => {
      if (k === cs.length) { mejor = elegidas; return true; }
      for (const o of opciones[k]) {
        if (++vueltas > 6000) return false;
        if (libre(k, o, puestos) && busca(k + 1, [...puestos, [caja(k, o), tallo(k, o)]], [...elegidas, o])) return true;
      }
      return false;
    };
    const completo = busca(0, [], []), puestos = [];
    cs.forEach((c, k) => {
      const o = completo ? mejor[k] : opciones[k].find((q) => libre(k, q, puestos)) || opciones[k][0];
      c.dataset.libre = String(completo || libre(k, o, puestos));
      puestos.push([caja(k, o), tallo(k, o)]);
      c.className = `cartel ${o[0]} ${o[1]}`; c.style.setProperty("--largo", o[2] + "px");
    });
  }
  function rotular(i) {
    const lugares = lugarDe[P[i].id] || [];
    carteles.replaceChildren(...P[i].etiquetas.map((t) => {
      const l = lugares.find((q) => q.id === t.punto); if (!l) return null;
      const c = crea("div", { class: "cartel", "data-punto": t.punto, "data-x": l.x, "data-y": l.y }, crea("i", { class: "flecha" }), crea("span", { class: "caja", text: t.texto }));
      c.style.left = (l.x * 100) + "%"; c.style.top = (l.y * 100) + "%";
      return c;
    }).filter(Boolean));
    acomodar();
  }

  // ---- qué tarjeta manda: la última cuyo borde de arriba ya cruzó una línea de la pantalla (en PC, al 60 % de la
  // altura; en cel, a la mitad del espacio que queda bajo la imagen fija) ----
  const linea = () => { if (ANCHO.matches) return innerHeight * 0.6; const b = Math.max(0, fijo.getBoundingClientRect().top) + fijo.offsetHeight; return b + (innerHeight - b) * 0.5; };
  function marcar(i) {
    tarjetas.forEach((li, k) => li.classList.toggle("activa", k === i));
    barras.forEach((b, k) => b.classList.toggle("ya", k <= i));
    cuenta.textContent = `${C.rotulos.parada} ${i + 1} de ${P.length} · ${P[i].titulo}`;
    sec.dataset.meta = P[i].id;
  }
  function llegar(i, como) {
    mostrado = i; const p = P[i];
    escenario.setAttribute("aria-label", altDe(p.alt, p.imagen));
    sello.hidden = pintada(p.imagen);
    rotular(i);
    escenario.dataset.estado = "quieto"; escenario.dataset.transicion = como; sec.dataset.paso = p.id;
    descansar(i);
    setTimeout(preparar, 700);
  }
  // Lo que sigue empieza a bajar: la vista de las paradas vecinas y, si la red lo permite, el video del vuelo siguiente.
  // Solo con la imagen del viaje completa a la vista (al abrir la página todavía no se pide nada de esto).
  const preparadas = new Set();
  function preparar() {
    const i = mostrado, r = escenario.getBoundingClientRect();
    if (i < 0 || preparadas.has(i) || escenario.dataset.estado !== "quieto" || r.top < 0 || r.bottom > innerHeight) return;
    preparadas.add(i);
    for (const k of [i + 1, i - 1]) if (P[k]) new Image().src = archivo(P[k].imagen);
    if (P[i + 1] && !sinVideo() && hayVuelo(i, i + 1) && !/2g/.test(navigator.connection?.effectiveType || "")) fetch(delVuelo(i, i + 1)).catch(() => {});
    else if (P[i + 1] && conRelieve(i) && conRelieve(i + 1) && !/2g/.test(navigator.connection?.effectiveType || "")) R()?.carga(P[i + 1].imagen);
  }
  // reproduce un video de principio a fin; resuelve true si llegó al final y false si no se pudo (red, formato, tiempo)
  function reproducir(src, alEmpezar) {
    soltar?.();
    return new Promise((listo) => {
      let fin = false, tope = setTimeout(() => acabar(false), 4000);   // tope para empezar: mejor la disolvencia que esperar más
      function acabar(ok) {
        if (fin) return; fin = true; clearTimeout(tope); soltar = null;
        for (const [t, f] of oyentes) video.removeEventListener(t, f);
        if (!ok) video.pause();
        listo(ok);
      }
      soltar = () => acabar(false);
      const oyentes = [["ended", () => acabar(true)], ["error", () => acabar(false)],
        ["playing", () => { clearTimeout(tope); tope = setTimeout(() => acabar(false), 12000); estado.hidden = true; video.classList.add("ver"); alEmpezar?.(); }]];
      for (const [t, f] of oyentes) video.addEventListener(t, f);
      video.src = src; video.load();
      const p = video.play();
      if (p) p.catch(() => acabar(false));
    });
  }
  // disolvencia a la vista de la parada i, desde lo que se esté viendo (una vista o un video a medias)
  async function fundir(i, t) {
    entra.src = archivo(P[i].imagen);
    await lista_(entra, 6000);
    if (t !== turno) return false;
    entra.classList.add("ver"); await espera(QUIETO.matches ? 20 : 480);
    if (t !== turno) return false;
    base.src = entra.src;
    await lista_(base, 1500);
    if (t !== turno) return false;
    apagar(); video.classList.remove("ver"); entra.classList.add("ya"); entra.classList.remove("ver"); void entra.offsetWidth; entra.classList.remove("ya");
    return true;
  }
  async function viajar(i) {
    const quieta = escenario.dataset.estado === "quieto";
    if (i === mostrado && quieta) return;
    const t = ++turno, de = mostrado;
    soltar?.(); escenario.dataset.estado = "vuelo";
    const destino = archivo(P[i].imagen);
    const vecinas = quieta && de >= 0 && Math.abs(i - de) === 1;
    if (vecinas && !sinVideo() && hayVuelo(de, i)) {
      const lento = setTimeout(() => { if (t === turno) estado.hidden = false; }, 700);
      // el video empieza en la vista que se ve y acaba en la de llegada: debajo de él se cambia la vista fija
      const ok = await reproducir(delVuelo(de, i), () => setTimeout(() => { if (t === turno) base.src = destino; }, 160));
      clearTimeout(lento); estado.hidden = true;
      if (t !== turno) return;
      if (ok) {
        sec.dataset.vuelos = String(+(sec.dataset.vuelos || 0) + 1);
        // el último cuadro de un video pintado no es idéntico a la vista pintada: se cruza con disolvencia
        if (dePintadas(de, i)) { if (await fundir(i, t)) llegar(i, "video"); return; }
        if (!base.src.endsWith(destino)) base.src = destino;
        await lista_(base, 1500);
        if (t !== turno) return;
        apagar(); video.classList.remove("ver");
        return llegar(i, "video");
      }
    } else if (vecinas && conRelieve(i) && conRelieve(de)) {
      if (await acercar(de, i, t)) {
        base.src = destino;
        await lista_(base, 1500);
        if (t !== turno) return;
        sec.dataset.acercamientos = String(+(sec.dataset.acercamientos || 0) + 1);
        return llegar(i, "acercamiento");   // la capa de relieve sigue encima, ya con la vista de llegada: sin salto
      }
      if (t !== turno) return;
    }
    if (await fundir(i, t)) llegar(i, "fundido");
  }
  let cuadro = 0;
  function alMover() {
    if (cuadro) return;
    cuadro = requestAnimationFrame(() => {
      cuadro = 0;
      if (CLASE()) return;   // en modo clase no manda el deslizamiento: mandan las flechas
      const y = linea(); let i = 0;
      tarjetas.forEach((li, k) => { if (li.getBoundingClientRect().top <= y) i = k; });
      if (i === meta) return preparar();
      meta = i; marcar(i);
      clearTimeout(reloj); reloj = setTimeout(() => viajar(meta), 180);   // al pasar de largo varias tarjetas, solo se viaja a la última
    });
  }
  addEventListener("scroll", alMover, { passive: true });
  addEventListener("resize", () => { alMover(); if (escenario.dataset.estado === "quieto") acomodar(); });
  document.fonts?.ready.then(() => { if (escenario.dataset.estado === "quieto") acomodar(); });
  // tocar una tarjeta la lleva a la línea (y la cámara viaja a su lugar)
  tarjetas.forEach((li) => li.addEventListener("click", (ev) => {
    if (ev.target.closest("a")) return;
    scrollTo({ top: scrollY + li.getBoundingClientRect().top - linea() + 28, behavior: QUIETO.matches ? "auto" : "smooth" });
  }));

  base.src = archivo(P[0].imagen);
  marcar(0); escenario.dataset.estado = "vuelo";
  const lista = () => { if (mostrado < 0) llegar(0, "inicio"); };
  base.decode().then(lista, lista);
  // modo clase: cada parada es una pantalla
  sec.pasos = P.length; sec.actual = () => meta;
  sec.poner = (k) => { meta = k; marcar(k); clearTimeout(reloj); viajar(k); };
  sec.titulo = (k) => `${C.rotulos.parada} ${k + 1} de ${P.length}`;
  // al salir del modo clase, la tarjeta de la parada en que se quedó vuelve a la línea
  sec.alSalir = () => { scrollTo({ top: scrollY + tarjetas[meta].getBoundingClientRect().top - linea() + 28, behavior: "auto" }); };
  return sec;
}

// ---------- Parte 2: el templo crece (línea de tiempo con los 8 cuadros de la maqueta) ----------
function paradaCrecio(C, e, n, total) {
  const { sec, cuerpo } = parada(C, e, n, total, "4 / 3");
  const nombres = Array.from({ length: 8 }, (_, i) => e.imagenes + (i + 1));
  const etapas = [...C.escenas.find((x) => x.id === e.de).etapas].reverse();   // de la I a la VII
  const lienzo = crea("div", { class: "lienzo" });
  // un cuadro por etapa, uno sobre otro: se ven los de la etapa elegida hacia atrás; se piden al acercarse a la parada
  const cuadros = etapas.map((q, i) => crea("img", { class: "cuadro", alt: i ? "" : e.alt, width: 1920, height: 1080, decoding: "async", draggable: "false" }));
  lienzo.append(...cuadros);
  const escenario = crea("div", { class: "escenario crece", role: "group", "aria-label": e.alt }, lienzo, marca(C, ...nombres));
  const tarjeta = crea("div", { class: "tarjeta lado", "aria-live": "polite" });
  const menos = crea("button", { class: "ir", type: "button", "aria-label": "Etapa anterior", text: "‹" });
  const mas = crea("button", { class: "ir", type: "button", "aria-label": "Etapa siguiente", text: "›" });
  const boton = crea("button", { class: "accion", type: "button", text: e.boton });
  const marcas = etapas.map((q, i) => {
    const b = crea("button", { class: "hito", type: "button", "aria-pressed": "false", "aria-label": `Etapa ${q.id}, ${q.fecha}`, "data-etapa": q.id },
      crea("b", { text: q.id }), crea("span", { text: q.fecha.split("-")[0] }));
    b.addEventListener("click", () => { parar(); poner(i); });
    return b;
  });
  const linea = crea("ol", { class: "linea", "aria-label": e.control }, ...marcas.map((b) => crea("li", {}, b)));
  let s = 0, reloj = 0;
  function poner(i) {
    s = Math.min(etapas.length - 1, Math.max(0, i));
    const q = etapas[s];
    cuadros.forEach((c, j) => c.classList.toggle("ver", j <= s));
    marcas.forEach((b, j) => { b.setAttribute("aria-pressed", String(j === s)); b.classList.toggle("pasada", j < s); });
    if (linea.scrollWidth > linea.clientWidth) linea.scrollTo({ left: marcas[s].parentElement.offsetLeft - linea.clientWidth / 2 + marcas[s].offsetWidth / 2, behavior: QUIETO.matches ? "auto" : "smooth" });
    escenario.dataset.etapa = q.id;
    menos.disabled = s === 0; mas.disabled = s === etapas.length - 1;
    tarjeta.replaceChildren(
      crea("h3", { text: `Etapa ${q.id} · ${q.fecha}` }),
      crea("span", { class: "rasgo" + (q.medidas === "sin medidas" ? "" : " si"), text: q.medidas }),
      crea("p", { class: "dato", text: q.medidas === "sin medidas" ? e.esquema : q.texto }), citas(q.fuentes));
  }
  function parar() { clearInterval(reloj); reloj = 0; boton.textContent = e.boton; escenario.dataset.crece = ""; }
  function crecer() {
    if (reloj) return parar();
    if (s === etapas.length - 1) poner(0);
    boton.textContent = e.pausa; escenario.dataset.crece = "1";
    reloj = setInterval(() => { poner(s + 1); if (s === etapas.length - 1) parar(); }, QUIETO.matches ? 1600 : 1100);
  }
  alTocar(boton, crecer);
  alTocar(menos, () => { parar(); poner(s - 1); });
  alTocar(mas, () => { parar(); poner(s + 1); });
  new IntersectionObserver((entradas, ojo) => {
    if (!entradas.some((x) => x.isIntersecting)) return;
    ojo.disconnect();
    let faltan = cuadros.length;
    cuadros.forEach((c, i) => { c.addEventListener("load", () => { if (!--faltan) escenario.dataset.cuadros = "listos"; }, { once: true }); c.src = archivo(nombres[i]); });
  }, { rootMargin: "900px 0px" }).observe(escenario);
  cuerpo.append(escenario, crea("p", { class: "pie-imagen", text: e.pie }), linea, crea("div", { class: "mando centro" }, menos, boton, mas), tarjeta);
  poner(0);
  sec.pasos = etapas.length; sec.actual = () => s; sec.poner = (k) => { parar(); poner(k); };
  sec.titulo = (k) => `Etapa ${etapas[k].id}`;
  return sec;
}

// Botones junto a un deslizador: responden al soltar el dedo y no solo al «click». En Chrome, el primer toque después de
// arrastrar un deslizador puede llegar sin «click» (visto en la prueba con toques); el teclado y el mouse siguen por «click».
function alTocar(boton, hacer) {
  let reciente = -1e9;
  boton.addEventListener("pointerup", (ev) => { if (ev.pointerType !== "touch" || boton.disabled) return; reciente = performance.now(); hacer(); });
  boton.addEventListener("click", () => { if (performance.now() - reciente > 700) hacer(); });
}

// llena el riel del deslizador hasta la perilla
const lleno = (r) => r.style.setProperty("--lleno", ((r.value - r.min) / (r.max - r.min) * 100) + "%");

// ---------- Parte 3: el corte y las etapas ----------
function paradaCorte(C, e, n, total) {
  const { sec, cuerpo } = parada(C, e, n, total, "4 / 3");
  const A = 960, B = 540;
  const velo = crea("canvas", { width: A, height: B, "aria-hidden": "true" });
  const capa = crea("div", { class: "capa-corte" }, foto(e.imagen_corte, "", "ya"), velo);
  // el corte es de maqueta: mientras lo sea, la vista de fuera también, para que al abrirlo no cambie el dibujo
  const deMaqueta = !pintada(e.imagen_corte);
  const lienzo = crea("div", { class: "lienzo" }, foto(e.imagen, e.alt, true, deMaqueta), capa);
  const escenario = crea("div", { class: "escenario" }, lienzo, deMaqueta ? crea("span", { class: "marca", text: C.etiqueta.marca }) : marca(C, e.imagen, e.imagen_corte));
  const tarjeta = crea("div", { class: "tarjeta lado", "aria-live": "polite" });
  const posiciones = [e.cerrado, ...e.etapas];
  const control = crea("input", { type: "range", min: 0, max: e.etapas.length, step: 1, value: 0, "aria-label": e.control });
  const menos = crea("button", { class: "ir", type: "button", "aria-label": "Etapa más reciente", text: "‹" });
  const mas = crea("button", { class: "ir", type: "button", "aria-label": "Etapa más antigua", text: "›" });

  // corte-etapas.png: un tono por etapa (tono / 28: 1 = VII … 8 = I; 0 = fuera del templo)
  let etapaDe = null;
  const mapa = new Image();
  mapa.onload = () => {
    const c = crea("canvas", { width: A, height: B }), x = c.getContext("2d", { willReadFrequently: true });
    x.drawImage(mapa, 0, 0, A, B);
    const d = x.getImageData(0, 0, A, B).data;
    etapaDe = new Uint8Array(A * B);
    for (let i = 0; i < A * B; i++) etapaDe[i] = Math.round(d[i * 4] / 28);
    escenario.dataset.mapa = "listo";
    pintar(+control.value);
  };
  mapa.src = "img/corte-etapas.png";

  // las etapas de afuera (ya pasadas) se aclaran; la elegida lleva contorno; las de adentro se ven tal cual
  function pintar(s) {
    if (!etapaDe) return;
    const x = velo.getContext("2d", { willReadFrequently: true }), im = x.createImageData(A, B), d = im.data;
    for (let i = 0; i < A * B; i++) {
      const v = etapaDe[i]; if (!v || !s) continue;
      const j = i * 4;
      if (v < s) { d[j] = 222; d[j + 1] = 228; d[j + 2] = 232; d[j + 3] = 205; }
      else if (v === s) {
        const cx = i % A, borde = cx < 3 || cx >= A - 3 || i < 3 * A || i >= A * (B - 3) ||
          etapaDe[i - 3] !== s || etapaDe[i + 3] !== s || etapaDe[i - 3 * A] !== s || etapaDe[i + 3 * A] !== s;
        if (borde) { d[j] = 226; d[j + 1] = 169; d[j + 2] = 75; d[j + 3] = 255; }
      }
    }
    x.putImageData(im, 0, 0);
  }
  function poner(s) {
    control.value = s; lleno(control);
    escenario.classList.toggle("abierto", s > 0);
    escenario.dataset.etapa = s ? e.etapas[s - 1].id : "";
    menos.disabled = s === 0; mas.disabled = s === e.etapas.length;
    const q = posiciones[s];
    tarjeta.replaceChildren(...[
      crea("h3", { text: s ? `Etapa ${q.id} · ${q.fecha}` : `${q.nombre} · ${q.fecha}` }),
      q.medidas ? crea("span", { class: "rasgo" + (q.medidas === "sin medidas" ? "" : " si"), text: q.medidas }) : null,
      crea("p", { class: "dato", text: q.texto }), citas(q.fuentes)].filter(Boolean));
    pintar(s);
  }
  control.addEventListener("input", () => poner(+control.value));
  alTocar(menos, () => poner(Math.max(0, +control.value - 1)));
  alTocar(mas, () => poner(Math.min(e.etapas.length, +control.value + 1)));
  cuerpo.append(escenario, crea("p", { class: "pie-imagen", text: e.pie }), crea("div", { class: "mando" }, menos, control, mas), tarjeta);
  poner(0);
  sec.pasos = posiciones.length; sec.actual = () => +control.value; sec.poner = (k) => poner(k);
  sec.titulo = (k) => (k ? `Etapa ${e.etapas[k - 1].id}` : e.cerrado.nombre);
  return sec;
}

// ---------- Parte 4: antes y ahora ----------
function paradaHoy(C, e, n, total) {
  const { sec, cuerpo } = parada(C, e, n, total, "4 / 3");
  const escenario = crea("div", { class: "escenario compara" },
    crea("div", { class: "lienzo" }, foto(e.ahora, e.alt_ahora, true)),
    crea("div", { class: "capa-antes" }, crea("div", { class: "lienzo" }, foto(e.antes, altDe(e.alt_antes, e.antes), true)), marca(C, e.antes)),
    crea("span", { class: "raya", "aria-hidden": "true" }),
    crea("span", { class: "rotulo a", text: e.rotulo_antes }), crea("span", { class: "rotulo b", text: e.rotulo_ahora }));
  const control = crea("input", { type: "range", min: 0, max: 100, step: 1, value: 50, "aria-label": e.control });
  function poner(v, desdeControl) {
    v = Math.min(100, Math.max(0, v));
    escenario.style.setProperty("--pos", v + "%"); escenario.dataset.pos = String(Math.round(v));
    if (!desdeControl) control.value = Math.round(v);
    lleno(control);
  }
  control.addEventListener("input", () => poner(+control.value, true));
  // también se arrastra sobre la imagen (dedo o mouse); el dedo en vertical sigue moviendo la página
  let agarrado = false;
  const mover = (ev) => { const r = escenario.getBoundingClientRect(); poner((ev.clientX - r.left) / r.width * 100); };
  escenario.addEventListener("pointerdown", (ev) => { if (ev.button) return; agarrado = true; try { escenario.setPointerCapture(ev.pointerId); } catch {} mover(ev); });
  escenario.addEventListener("pointermove", (ev) => { if (agarrado) mover(ev); });
  for (const fin of ["pointerup", "pointercancel"]) escenario.addEventListener(fin, () => { agarrado = false; });
  const hechos = crea("ul", { class: "hechos lado" }, ...e.datos.map((d) => crea("li", {}, crea("p", { text: d.texto }), citas(d.fuentes))));
  cuerpo.append(escenario, crea("div", { class: "mando" }, control), crea("p", { class: "pie-imagen", text: (pintada(e.antes) && e.pie_pintada) || e.pie }), hechos);
  poner(50);
  // modo clase: mitad y mitad, todo 1519, todo hoy
  const vistasClase = [[50, C.clase.mitad], [100, C.clase.antes], [0, C.clase.ahora]];
  let enClase = 0;
  sec.pasos = vistasClase.length; sec.actual = () => enClase; sec.poner = (k) => { enClase = k; poner(vistasClase[k][0]); };
  sec.titulo = (k) => vistasClase[k][1];
  return sec;
}

// ---------- Modo clase: para proyectar. Una parada por pantalla; avanzan las flechas, Re Pág y Av Pág, la barra y los botones ----------
// Cada parte dice cuántas pantallas tiene («pasos»), en cuál va («actual») y cómo ponerla («poner»). Un control de
// presentaciones manda Av Pág y Re Pág (algunos, flechas); «b» o «.» oscurecen la pantalla, como en un pase de diapositivas.
function modoClase(C, partes, alCambiar) {
  const T = C.clase, raiz = document.documentElement;
  const boton = (clase, rotulo, signo) => crea("button", { class: clase, type: "button", "aria-label": rotulo }, signo ? crea("b", { "aria-hidden": "true", text: signo }) : null, crea("span", { text: rotulo }));
  const entrar = crea("button", { class: "boton-clase", type: "button", text: T.boton });
  document.querySelector(".portada").append(crea("div", { class: "clase-entrada" }, entrar, crea("p", { text: T.ayuda })));
  const atras = boton("ant", T.anterior, "‹"), sigue = boton("sig", T.siguiente, "›"), completa = boton("completa", T.completa, "⛶"), salir = boton("salir", T.salir, "✕");
  const cuenta = crea("p", { class: "cuenta-clase", "aria-live": "polite" });
  const barra = crea("div", { class: "clase-barra", role: "toolbar", "aria-label": T.boton }, atras, cuenta, sigue, completa, salir);
  const negro = crea("div", { class: "clase-negro", hidden: true });
  document.body.append(barra, negro);
  if (!document.fullscreenEnabled) completa.hidden = true;
  let s = 0;
  const total = partes.reduce((a, p) => a + p.pasos, 0), antes = (j) => partes.slice(0, j).reduce((a, p) => a + p.pasos, 0);
  function mostrar(j, k) {
    s = j;
    partes.forEach((p, i) => p.classList.toggle("en-clase", i === j));
    alCambiar(); dispatchEvent(new Event("resize"));   // cambió el acomodo: las etiquetas se vuelven a acomodar
    partes[j].poner(k);
    cuenta.textContent = innerWidth < 600 ? partes[j].titulo(k) : `${C.rotulos.parte} ${j + 1} de ${partes.length} · ${partes[j].titulo(k)}`;
    atras.disabled = j === 0 && k === 0; sigue.disabled = j === partes.length - 1 && k === partes[j].pasos - 1;
    raiz.dataset.clase = `${antes(j) + k + 1}/${total}`;
    partes[j].scrollTop = 0;
  }
  function mover(d) {
    let j = s, k = partes[s].actual() + d;
    if (k < 0) { if (!j) return; j--; k = partes[j].pasos - 1; }
    else if (k >= partes[j].pasos) { if (j === partes.length - 1) return; j++; k = 0; }
    mostrar(j, k);
  }
  function abrir() {
    // empieza en la parte que se está viendo
    let j = 0; partes.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * 0.5) j = i; });
    raiz.classList.add("clase");
    mostrar(j, partes[j].actual());
    sigue.focus({ preventScroll: true });
  }
  function cerrar() {
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    raiz.classList.remove("clase"); delete raiz.dataset.clase; negro.hidden = true;
    partes.forEach((p) => p.classList.remove("en-clase"));
    alCambiar(); dispatchEvent(new Event("resize"));
    partes[s].scrollIntoView(); partes[s].alSalir?.();
    entrar.focus({ preventScroll: true });
  }
  const pantalla = () => { if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); else raiz.requestFullscreen?.().catch(() => {}); };
  addEventListener("fullscreenchange", () => { const si = !!document.fullscreenElement, r = si ? T.salir_completa : T.completa; completa.setAttribute("aria-label", r); completa.lastChild.textContent = r; alCambiar(); dispatchEvent(new Event("resize")); });
  entrar.addEventListener("click", () => { abrir(); raiz.requestFullscreen?.().catch(() => {}); });
  atras.addEventListener("click", () => mover(-1)); sigue.addEventListener("click", () => mover(1));
  completa.addEventListener("click", pantalla); salir.addEventListener("click", cerrar);
  negro.addEventListener("click", () => { negro.hidden = true; });
  addEventListener("keydown", (ev) => {
    if (!CLASE() || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    if (!negro.hidden) { negro.hidden = true; ev.preventDefault(); return; }
    const t = ev.target, enBoton = t.closest?.("button, a, input, select, textarea"), enControl = t.matches?.('input[type="range"]');
    const hace = (f) => { ev.preventDefault(); f(); };
    switch (ev.key) {
      case "ArrowRight": case "ArrowDown": if (enControl) return; return hace(() => mover(1));
      case "PageDown": return hace(() => mover(1));
      case " ": case "Enter": if (enBoton) return; return hace(() => mover(1));
      case "ArrowLeft": case "ArrowUp": if (enControl) return; return hace(() => mover(-1));
      case "PageUp": case "Backspace": return hace(() => mover(-1));
      case "Home": if (enControl) return; return hace(() => mostrar(0, 0));
      case "End": if (enControl) return; return hace(() => mostrar(partes.length - 1, partes[partes.length - 1].pasos - 1));
      case "f": case "F": return hace(pantalla);
      case "b": case "B": case ".": return hace(() => { negro.hidden = false; });
      case "Escape": if (!document.fullscreenElement) return hace(cerrar);
    }
  });
  if (new URLSearchParams(location.search).has("clase")) abrir();
}

// ---------- Arranque ----------
async function inicio() {
  const lee = async (f) => { const r = await fetch(f); if (!r.ok) throw new Error(f + " " + r.status); return r.json(); };
  const [C, bib, V] = await Promise.all([lee("contenido.json"), lee("fuentes.json"), lee("viaje.json")]);
  F = bib.fuentes; VISTAS = C.vistas;
  const lasVistas = Object.entries(C.vistas).filter(([k]) => k !== "nota"), pintadas = lasVistas.filter(([, v]) => v === "pintada").length;
  // alto de la barra fija de arriba: la imagen del viaje se queda pegada justo debajo
  const barra = document.getElementById("etiqueta"), mideBarra = () => document.documentElement.style.setProperty("--barra", barra.offsetHeight + "px");
  const pon = (id, texto) => { document.getElementById(id).textContent = texto; };
  pon("etiqueta-texto", pintadas === 0 ? C.etiqueta.texto : pintadas === lasVistas.length ? C.etiqueta.texto_final : C.etiqueta.texto_mixto);
  barra.hidden = false; mideBarra(); addEventListener("resize", mideBarra);
  pon("pregunta", C.pregunta); pon("entrada", C.entrada);

  const hacer = { viaje: paradaViaje, crecio: paradaCrecio, corte: paradaCorte, hoy: paradaHoy };
  const paradas = document.getElementById("paradas"), indice = document.getElementById("indice"), total = C.escenas.length;
  C.escenas.forEach((e, i) => {
    paradas.append(hacer[e.id](C, e, i + 1, total, V));
    indice.append(crea("li", {}, crea("a", { href: "#" + e.id }, crea("b", { "aria-hidden": "true", text: String(i + 1) }), e.titulo)));
  });

  pon("fuentes-t", C.cierre.titulo); pon("cierre-texto", C.cierre.texto);
  const lista = document.getElementById("lista-fuentes");
  for (const [clave, f] of Object.entries(F)) {
    const anio = typeof f.anio === "number" ? ` (${f.anio})` : "";
    const paginas = /^\d/.test(String(f.paginas)) ? `, pp. ${f.paginas}` : "";
    lista.append(crea("li", { id: "f-" + clave }, `${f.autor}${anio}. ${f.obra}${paginas}. `,
      crea("a", { href: f.url, target: "_blank", rel: "noopener", text: "Abrir la fuente" })));
  }
  const hoy = C.escenas.find((e) => e.credito);
  if (hoy) document.getElementById("credito-foto").append(hoy.credito.texto + " ",
    crea("a", { href: hoy.credito.url, target: "_blank", rel: "noopener", text: "Ver la foto original" }), " · ",
    crea("a", { href: hoy.credito.licencia, target: "_blank", rel: "noopener", text: "Ver la licencia" }));
  document.getElementById("sep").append(
    crea("h3", { text: "Para la clase" }),
    crea("p", {}, crea("b", { text: C.sep.campo + ". " }), `Contenido: «${C.sep.contenido}».`),
    crea("p", { text: `Proceso de desarrollo de aprendizaje: «${C.sep.proceso}»` }),
    crea("p", { text: C.sep.apoyo }),
    crea("p", {}, `${C.sep.documento}, pp. ${C.sep.paginas}. `, crea("a", { href: C.sep.url, target: "_blank", rel: "noopener", text: "Abrir el programa" })));

  modoClase(C, [...paradas.children], mideBarra);
  document.getElementById("pagina").removeAttribute("aria-busy");
  document.documentElement.dataset.listo = "1";
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
inicio().catch((error) => { console.error(error); aviso(); });
