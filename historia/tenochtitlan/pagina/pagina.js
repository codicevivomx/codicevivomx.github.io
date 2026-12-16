// Tenochtitlan, 1519 — arma la página desde contenido.json (textos, puntos y fuentes) y fuentes.json (bibliografía).
// Sin dependencias. Las imágenes van en img/<nombre>-960.webp (cel) e img/<nombre>-1920.webp (PC). Maqueta o pintada se
// elige vista por vista en contenido.json → vistas (la pintada es img/<nombre>-pintada-…): no toca este archivo.
// Parte 1, el viaje: la imagen se queda fija y las tarjetas se deslizan; al cambiar de tarjeta la cámara vuela a ese
// lugar (video corto, sin sonido, que se pide en ese momento) y aparecen las etiquetas, cuyo lugar calcula la maqueta
// (viaje.json). Con «reducir movimiento», ahorro de datos o si el video falla, la vista entra con disolvencia.

const aviso = () => { const a = document.getElementById("aviso"); if (a) a.hidden = false; };
addEventListener("error", aviso);
addEventListener("unhandledrejection", aviso);

const CEL = matchMedia("(max-width: 700px)");
const ANCHO = matchMedia("(min-width: 900px)");   // desde aquí el viaje va en dos columnas: tarjetas a la izquierda, imagen fija a la derecha
const QUIETO = matchMedia("(prefers-reduced-motion: reduce)");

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

// <picture>: 960 px en cel, 1920 en PC. «perezosa»: true = se pide al acercarse; false = la primera de la página (con
// prioridad); "ya" = se pide al armar la página (para imágenes que empiezan ocultas: una perezosa oculta nunca se pide)
function foto(nombre, alt, perezosa = true) {
  return crea("picture", {},
    crea("source", { media: CEL.media, srcset: `img/${deVista(nombre)}-960.webp` }),
    crea("img", { src: `img/${deVista(nombre)}-1920.webp`, width: 1920, height: 1080, alt, decoding: "async", loading: perezosa === true ? "lazy" : "eager", fetchpriority: perezosa === false ? "high" : null, draggable: "false" }));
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

// ---------- Parte 1: el viaje. La imagen se queda fija, las tarjetas se deslizan y la cámara viaja ----------
// Capas del lienzo, de abajo arriba: la vista de la parada (fija), el video del vuelo, la vista que entra con
// disolvencia y las etiquetas. vuelos/<id>-ida-<ancho>.mp4 va de la parada anterior a la parada <id>; «vuelta» es el
// mismo al revés. Entre paradas vecinas la cámara vuela (video); si se salta a otra, o con «reducir movimiento»,
// ahorro de datos, una vista pintada o un video que no llega, la vista entra con disolvencia.
// El lugar de cada etiqueta sale de la maqueta (viaje.json): aquí solo se decide hacia dónde abre su caja.
function paradaViaje(C, e, n, total, V) {
  const { sec, cuerpo } = parada(C, e, n, total, "16 / 9");
  sec.classList.add("viaje"); cuerpo.className = "viaje-cuerpo";
  const P = e.pasos, lugarDe = Object.fromEntries(V.pasos.map((p) => [p.id, p.etiquetas]));
  const capa = (clase, alt) => crea("img", { class: clase, alt, width: 1920, height: 1080, decoding: "async", draggable: "false" });
  const base = capa("vista", ""), entra = capa("capa-vuelo", "");
  base.setAttribute("fetchpriority", "high");
  const video = crea("video", { class: "capa-vuelo", playsinline: true, preload: "none", "aria-hidden": "true", tabindex: "-1", disablepictureinpicture: true });
  video.muted = true; video.defaultMuted = true;
  const carteles = crea("div", { class: "carteles", "aria-hidden": "true" });
  const lienzo = crea("div", { class: "lienzo" }, base, video, entra, carteles);
  const sello = crea("span", { class: "marca", text: C.etiqueta.marca });
  const estado = crea("p", { class: "estado-vuelo", hidden: true, text: e.cargando });
  const escenario = crea("div", { class: "escenario", role: "img" }, lienzo, sello, estado);
  const barras = P.map(() => crea("i"));
  const cuenta = crea("p", { class: "cuenta-v", "aria-live": "polite" });
  const fijo = crea("div", { class: "viaje-fijo" }, escenario, crea("div", { class: "avance", "aria-hidden": "true" }, ...barras), cuenta);
  const tarjetas = P.map((p, i) => crea("li", { class: "paso-v", "data-paso": p.id },
    crea("article", { class: "tarjeta" },
      crea("p", { class: "paso", text: `${C.rotulos.parada} ${i + 1} de ${P.length}` }), crea("h3", { text: p.titulo }),
      crea("p", { class: "dato", text: p.texto }), citas(p.fuentes),
      p.enlace ? crea("a", { class: "enlace", href: "#" + p.enlace.a, text: p.enlace.texto }) : null)));
  cuerpo.append(fijo, crea("ol", { class: "viaje-pasos" }, ...tarjetas));

  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const lista_ = (img, ms) => Promise.race([img.decode().catch(() => {}), espera(ms)]);   // imagen decodificada, o el tope
  const sinVideo = () => QUIETO.matches || navigator.connection?.saveData === true || !video.canPlayType || !video.canPlayType('video/mp4; codecs="avc1.42E01E"');
  const delVuelo = (i, j) => `vuelos/${P[Math.max(i, j)].id}-${j > i ? "ida" : "vuelta"}-${CEL.matches ? 960 : 1280}.mp4`;
  let mostrado = -1, meta = 0, turno = 0, reloj = 0, soltar = null;

  // ---- etiquetas con flecha: el punto viene de la maqueta; la caja abre hacia donde cabe sin tapar otra ----
  function acomodar() {
    const R = escenario.getBoundingClientRect(), L = lienzo.getBoundingClientRect(), largo = CEL.matches ? 22 : 38;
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
    escenario.setAttribute("aria-label", p.alt);
    sello.hidden = pintada(p.imagen);
    rotular(i);
    escenario.dataset.estado = "quieto"; escenario.dataset.transicion = como; sec.dataset.paso = p.id;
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
    if (P[i + 1] && !sinVideo() && !pintada(P[i + 1].imagen) && !pintada(P[i].imagen) && !/2g/.test(navigator.connection?.effectiveType || "")) fetch(delVuelo(i, i + 1)).catch(() => {});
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
        ["playing", () => { clearTimeout(tope); tope = setTimeout(() => acabar(false), 9000); estado.hidden = true; video.classList.add("ver"); alEmpezar?.(); }]];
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
    video.classList.remove("ver"); entra.classList.add("ya"); entra.classList.remove("ver"); void entra.offsetWidth; entra.classList.remove("ya");
    return true;
  }
  async function viajar(i) {
    const enReposo = escenario.dataset.estado === "quieto";
    if (i === mostrado && enReposo) return;
    const t = ++turno, de = mostrado;
    soltar?.(); escenario.dataset.estado = "vuelo";
    const destino = archivo(P[i].imagen);
    if (enReposo && Math.abs(i - de) === 1 && !sinVideo() && !pintada(P[i].imagen) && !pintada(P[de].imagen)) {
      const lento = setTimeout(() => { if (t === turno) estado.hidden = false; }, 700);
      // el video empieza en la vista que se ve y acaba en la de llegada: debajo de él se cambia la vista fija
      const ok = await reproducir(delVuelo(de, i), () => setTimeout(() => { if (t === turno) base.src = destino; }, 160));
      clearTimeout(lento); estado.hidden = true;
      if (t !== turno) return;
      if (ok) {
        if (!base.src.endsWith(destino)) base.src = destino;
        await lista_(base, 1500);
        if (t !== turno) return;
        video.classList.remove("ver"); sec.dataset.vuelos = String(+(sec.dataset.vuelos || 0) + 1);
        return llegar(i, "video");
      }
    }
    if (await fundir(i, t)) llegar(i, "fundido");
  }
  let cuadro = 0;
  function alMover() {
    if (cuadro) return;
    cuadro = requestAnimationFrame(() => {
      cuadro = 0;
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
  const lienzo = crea("div", { class: "lienzo" }, foto(e.imagen, e.alt, true), capa);
  const escenario = crea("div", { class: "escenario" }, lienzo, marca(C, e.imagen, e.imagen_corte));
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
  return sec;
}

// ---------- Parte 4: antes y ahora ----------
function paradaHoy(C, e, n, total) {
  const { sec, cuerpo } = parada(C, e, n, total, "4 / 3");
  const escenario = crea("div", { class: "escenario compara" },
    crea("div", { class: "lienzo" }, foto(e.ahora, e.alt_ahora, true)),
    crea("div", { class: "capa-antes" }, crea("div", { class: "lienzo" }, foto(e.antes, e.alt_antes, true)), marca(C, e.antes)),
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
  cuerpo.append(escenario, crea("div", { class: "mando" }, control), crea("p", { class: "pie-imagen", text: e.pie }), hechos);
  poner(50);
  return sec;
}

// ---------- Arranque ----------
async function inicio() {
  const lee = async (f) => { const r = await fetch(f); if (!r.ok) throw new Error(f + " " + r.status); return r.json(); };
  const [C, bib, V] = await Promise.all([lee("contenido.json"), lee("fuentes.json"), lee("viaje.json")]);
  F = bib.fuentes; VISTAS = C.vistas;
  const provisional = Object.entries(C.vistas).some(([k, v]) => k !== "nota" && v !== "pintada");
  // alto de la barra fija de arriba: la imagen del viaje se queda pegada justo debajo
  const barra = document.getElementById("etiqueta"), mideBarra = () => document.documentElement.style.setProperty("--barra", barra.offsetHeight + "px");
  const pon = (id, texto) => { document.getElementById(id).textContent = texto; };
  pon("etiqueta-texto", provisional ? C.etiqueta.texto : C.etiqueta.texto_final);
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

  document.getElementById("pagina").removeAttribute("aria-busy");
  document.documentElement.dataset.listo = "1";
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
inicio().catch((error) => { console.error(error); aviso(); });
