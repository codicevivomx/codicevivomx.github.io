// Tenochtitlan, 1519 — arma la página desde contenido.json (textos, puntos y fuentes) y fuentes.json (bibliografía).
// Sin dependencias. Las imágenes van en img/<nombre>-960.webp (cel) e img/<nombre>-1920.webp (PC): cambiarlas por las
// pintadas no toca este archivo. El efecto 3D de la parada 2 vive en relieve.js y se carga al acercarse a ella.
// Parada 1: al tocar un lugar la cámara vuela hasta él (video corto, sin sonido, que se pide en ese momento); con
// «reducir movimiento», ahorro de datos o si el video falla, la vista cercana entra con disolvencia (imagen fija).

const aviso = () => { const a = document.getElementById("aviso"); if (a) a.hidden = false; };
addEventListener("error", aviso);
addEventListener("unhandledrejection", aviso);

const CEL = matchMedia("(max-width: 700px)");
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
const archivo = (nombre) => `img/${nombre}-${CEL.matches ? 960 : 1920}.webp`;

// <picture>: 960 px en cel, 1920 en PC. «perezosa»: true = se pide al acercarse; false = la primera de la página (con
// prioridad); "ya" = se pide al armar la página (para imágenes que empiezan ocultas: una perezosa oculta nunca se pide)
function foto(nombre, alt, perezosa = true) {
  return crea("picture", {},
    crea("source", { media: CEL.media, srcset: `img/${nombre}-960.webp` }),
    crea("img", { src: `img/${nombre}-1920.webp`, width: 1920, height: 1080, alt, decoding: "async", loading: perezosa === true ? "lazy" : "eager", fetchpriority: perezosa === false ? "high" : null, draggable: "false" }));
}

let F = {};
function citas(pares) {
  const p = crea("p", { class: "fuente" }, pares.length > 1 ? "Fuentes: " : "Fuente: ");
  pares.forEach(([clave, pagina], i) => {
    p.append(crea("a", { href: "#f-" + clave, text: F[clave].corto + (pagina ? ", " + pagina : "") }));
  });
  return p;
}

function parada(e, n, total, cel) {
  const sec = crea("section", { class: "parada", id: e.id, "aria-labelledby": e.id + "-t" },
    crea("div", { class: "cabeza" },
      crea("p", { class: "paso" }, crea("span", { class: "num", "aria-hidden": "true", text: String(n) }), `Parada ${n} de ${total} · ${e.guia}`),
      crea("h2", { id: e.id + "-t", text: e.titulo }),
      crea("p", { class: "instruccion", text: e.instruccion })));
  const cuerpo = crea("div", { class: "cuerpo" });
  cuerpo.style.setProperty("--cel", cel);
  sec.append(cuerpo);
  return { sec, cuerpo };
}
const marca = (C) => (C.etiqueta.provisional ? crea("span", { class: "marca", text: C.etiqueta.marca }) : null);

// ---------- Paradas 1 y 3: puntos que se tocan (en la 1, además, la cámara vuela al lugar) ----------
function paradaPuntos(C, e, n, total) {
  const { sec, cuerpo } = parada(e, n, total, e.id === "llegada" ? "5 / 4" : "4 / 3");
  const lienzo = crea("div", { class: "lienzo" }, foto(e.imagen, e.alt, n > 1));
  const tarjeta = crea("div", { class: "tarjeta lado", "aria-live": "polite" });
  const cuenta = crea("p", { class: "cuenta" });
  const vistos = new Set();
  const vuelo = e.vuelo ? vuelos(e, lienzo) : null;
  const botones = e.puntos.map((p, i) => {
    const b = crea("button", { class: "punto", type: "button", "aria-pressed": "false", "aria-label": `Punto ${i + 1}: ${p.nombre}`, "data-punto": p.id, text: String(i + 1) });
    b.style.left = (p.x / 19.2) + "%"; b.style.top = (p.y / 10.8) + "%";
    b.addEventListener("click", () => elegir(i));
    lienzo.append(b);
    return b;
  });
  // la lista de lugares: los mismos números que los puntos
  const enLista = vuelo ? e.puntos.map((p, i) => {
    const b = crea("button", { class: "lugar", type: "button", "aria-pressed": "false", "data-lugar": p.id }, crea("span", { class: "num", "aria-hidden": "true", text: String(i + 1) }), p.nombre);
    b.addEventListener("click", () => elegir(i));
    return b;
  }) : [];
  function elegir(i) {
    const p = e.puntos[i];
    botones.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
    enLista.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
    vistos.add(i); botones[i].classList.add("visto"); enLista[i]?.classList.add("visto");
    vuelo?.ir(p);
    tarjeta.replaceChildren(
      crea("h3", {}, crea("span", { class: "num", "aria-hidden": "true", text: String(i + 1) }), p.nombre),
      crea("p", { class: "dato", text: p.texto }), citas(p.fuentes));
    pintaCuenta();
  }
  function pintaCuenta() { cuenta.textContent = `Puntos vistos: ${vistos.size} de ${e.puntos.length}`; }
  tarjeta.append(crea("p", { class: "vacio", text: `${e.instruccion} Hay ${e.puntos.length}.` }),
    C.etiqueta.provisional ? crea("p", { class: "vacio dato", text: C.etiqueta.gris }) : null);
  pintaCuenta();
  const escenario = crea("div", { class: "escenario" }, lienzo, marca(C));
  const pie = crea("p", { class: "pie-imagen", text: e.pie });
  cuerpo.append(escenario, pie);
  if (vuelo) {
    vuelo.montar(escenario, pie);
    cuerpo.append(crea("ul", { class: "lugares", "aria-label": e.vuelo.lista }, ...enLista.map((b) => crea("li", {}, b))));
  }
  cuerpo.append(tarjeta, cuenta);
  return sec;
}

// ---------- El vuelo de la parada 1 ----------
// Capas dentro del lienzo, de abajo arriba: la vista general, el video del vuelo, la vista cercana (fija) y los puntos.
// vuelos/<id>-ida-<ancho>.mp4 empieza en la vista general y acaba en la cercana; <id>-vuelta-… es el mismo al revés.
function vuelos(e, lienzo) {
  const video = crea("video", { class: "capa-vuelo", playsinline: true, preload: "none", "aria-hidden": "true", tabindex: "-1", disablepictureinpicture: true });
  video.muted = true; video.defaultMuted = true;
  const cerca = crea("img", { class: "capa-vuelo", alt: "", width: 1920, height: 1080, decoding: "async", draggable: "false" });
  const volver = crea("button", { class: "volver", type: "button", hidden: true }, crea("span", { "aria-hidden": "true", text: "↩ " }), e.vuelo.volver);
  const estado = crea("p", { class: "estado-vuelo", "aria-live": "polite", hidden: true });
  lienzo.append(video, cerca);
  let escenario = null, pie = null, actual = null, turno = 0;
  const sinVideo = () => QUIETO.matches || navigator.connection?.saveData === true || !video.canPlayType || !video.canPlayType('video/mp4; codecs="avc1.42E01E"');
  // el pie de la imagen dice qué se está viendo: la vista general o la cercana del lugar
  const pon = (vista, id, nombre) => { escenario.dataset.vista = vista; escenario.dataset.lugar = id || ""; if (pie && vista !== "vuelo") pie.textContent = nombre ? e.vuelo.llegada + nombre + "." : e.pie; };
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));

  // reproduce un video de principio a fin; resuelve true si llegó al final y false si no se pudo (red, formato, tiempo)
  let soltar = null;   // corta el video anterior si se pide otro antes de que acabe
  function reproducir(src, alEmpezar) {
    soltar?.();
    return new Promise((listo) => {
      let fin = false;
      let tope = setTimeout(() => acabar(false), 10000);   // tope para empezar: con red lenta, mejor la imagen fija que esperar más
      function acabar(ok) {
        if (fin) return; fin = true; clearTimeout(tope); soltar = null;
        for (const [t, f] of oyentes) video.removeEventListener(t, f);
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
  async function llegar(p, t) {
    cerca.alt = e.vuelo.llegada + p.nombre;
    cerca.src = `img/lugar-${p.id}-${CEL.matches ? 960 : 1920}.webp`;
    try { await cerca.decode(); } catch { /* si la imagen no llega, se queda el último cuadro del video */ }
    if (t !== turno) return;
    cerca.classList.add("ver"); estado.hidden = true;
    volver.hidden = false; pon("lugar", p.id, p.nombre);
  }
  async function ir(p) {
    if (!escenario || (actual && actual.id === p.id)) return;
    const t = ++turno, venia = actual;
    actual = p; volver.hidden = true; pon("vuelo", p.id);
    // en cel la lista queda debajo de la imagen: que el vuelo se vea
    const r = escenario.getBoundingClientRect();
    if (r.top < 48 || r.bottom > innerHeight) escenario.scrollIntoView({ block: "center", behavior: QUIETO.matches ? "auto" : "smooth" });
    if (sinVideo()) { if (venia) { cerca.classList.remove("ver"); await espera(260); if (t !== turno) return; } return llegar(p, t); }
    estado.textContent = e.vuelo.cargando; estado.hidden = false;
    if (!venia) video.classList.remove("ver");
    await reproducir(`vuelos/${p.id}-ida-${CEL.matches ? 960 : 1280}.mp4`, () => cerca.classList.remove("ver"));
    if (t !== turno) return;
    await llegar(p, t);
  }
  async function regresar() {
    if (!actual) return;
    const t = ++turno, p = actual;
    actual = null; volver.hidden = true; pon("vuelo", "");
    if (!sinVideo()) {
      await reproducir(`vuelos/${p.id}-vuelta-${CEL.matches ? 960 : 1280}.mp4`, () => cerca.classList.remove("ver"));
      if (t !== turno) return;
    }
    cerca.classList.remove("ver"); video.classList.remove("ver"); estado.hidden = true;
    pon("general", "");
  }
  volver.addEventListener("click", regresar);
  addEventListener("keydown", (ev) => { if (ev.key === "Escape" && actual) regresar(); });
  return { ir, montar(esc, pieImagen) { escenario = esc; pie = pieImagen; esc.classList.add("vuela"); esc.append(volver, estado); pon("general", ""); } };
}

// ---------- Parada 4: el templo crece (línea de tiempo con los 8 cuadros de la maqueta) ----------
function paradaCrecio(C, e, n, total) {
  const { sec, cuerpo } = parada(e, n, total, "4 / 3");
  const etapas = [...C.escenas.find((x) => x.id === e.de).etapas].reverse();   // de la I a la VII
  const lienzo = crea("div", { class: "lienzo" });
  // un cuadro por etapa, uno sobre otro: se ven los de la etapa elegida hacia atrás; se piden al acercarse a la parada
  const cuadros = etapas.map((q, i) => crea("img", { class: "cuadro", alt: i ? "" : e.alt, width: 1920, height: 1080, decoding: "async", draggable: "false" }));
  lienzo.append(...cuadros);
  const escenario = crea("div", { class: "escenario crece", role: "group", "aria-label": e.alt }, lienzo, marca(C));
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
    cuadros.forEach((c, i) => { c.addEventListener("load", () => { if (!--faltan) escenario.dataset.cuadros = "listos"; }, { once: true }); c.src = archivo("etapa-" + (i + 1)); });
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

// ---------- Parada 2: recorrido con efecto 3D ----------
function paradaRecorrido(C, e, n, total) {
  const { sec, cuerpo } = parada(e, n, total, "4 / 3");
  const escenario = crea("div", { class: "escenario relieve", role: "img", "aria-label": e.alt });
  const estado = crea("p", { class: "estado", "aria-live": "polite" });
  const control = crea("input", { type: "range", min: 0, max: 100, step: 1, value: 0, "aria-label": e.control });
  const boton = crea("button", { class: "accion", type: "button", text: e.boton });
  let p = 0, animacion = 0, vista = null;
  const paso = () => e.pasos[p < 0.12 ? 0 : p < 0.88 ? 1 : 2];
  function poner(valor, desdeControl) {
    p = Math.min(1, Math.max(0, valor));
    if (!desdeControl) control.value = Math.round(p * 100);
    lleno(control);
    if (estado.textContent !== paso()) estado.textContent = paso();
    boton.textContent = p > 0.5 ? e.regresar : e.boton;
    escenario.dataset.progreso = p.toFixed(2);
    vista?.progreso(p);
  }
  function animar() {
    cancelAnimationFrame(animacion);
    const de = p, a = p > 0.5 ? 0 : 1, dura = QUIETO.matches ? 1 : 4200 * Math.abs(a - de), t0 = performance.now();
    const cuadro = (t) => {
      const k = Math.min(1, (t - t0) / dura), suave = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      poner(de + (a - de) * suave);
      if (k < 1) animacion = requestAnimationFrame(cuadro);
    };
    animacion = requestAnimationFrame(cuadro);
  }
  control.addEventListener("input", () => { cancelAnimationFrame(animacion); poner(control.value / 100, true); });

  if (e.video && e.video.archivo) {
    // el video del recorrido, cuando llegue: sin sonido, se reproduce con el botón
    const video = crea("video", { src: e.video.archivo, poster: e.video.poster || archivo(e.desde), muted: true, playsinline: true, preload: "metadata", "aria-label": e.alt });
    video.muted = true;
    escenario.append(video, marca(C));
    alTocar(boton, () => { if (video.paused) video.play(); else video.pause(); });
    video.addEventListener("play", () => { boton.textContent = "Pausa"; });
    video.addEventListener("pause", () => { boton.textContent = e.boton; });
    cuerpo.append(escenario, crea("div", { class: "mando" }, boton), estado);
    estado.textContent = e.pasos[0];
    return sec;
  }

  alTocar(boton, animar);
  // respaldo (y lo que se ve mientras carga el efecto): las dos imágenes, una sobre otra
  const lienzo = crea("div", { class: "lienzo" }, foto(e.desde, "", true), foto(e.hasta, "", true));
  const [imgA, imgB] = lienzo.querySelectorAll("img");
  imgB.style.opacity = "0";
  const respaldo = { progreso(q) { imgA.style.transform = `scale(${1 + 2.2 * q * q})`; imgB.style.opacity = String(Math.min(1, Math.max(0, (q - 0.45) / 0.35))); } };
  vista = respaldo;
  escenario.append(lienzo, marca(C));
  escenario.dataset.efecto = "respaldo";
  new IntersectionObserver((entradas, ojo) => {
    if (!entradas.some((x) => x.isIntersecting)) return;
    ojo.disconnect();
    import("./relieve.js").then(({ crearRelieve }) => crearRelieve(escenario, {
      a: archivo(e.desde), b: archivo(e.hasta), profA: `img/${e.desde}-profundidad.webp`, profB: `img/${e.hasta}-profundidad.webp`,
      foco: [985 / 1920, 470 / 1080], quieto: QUIETO.matches,
    })).then((relieve) => {
      if (!relieve) return;                      // sin WebGL: se queda el respaldo
      vista = relieve; lienzo.hidden = true; escenario.dataset.efecto = "3d"; relieve.progreso(p);
    }).catch(() => { escenario.dataset.efecto = "respaldo"; });
  }, { rootMargin: "600px 0px" }).observe(escenario);

  cuerpo.append(escenario, crea("p", { class: "pie-imagen", text: e.pie }),
    crea("div", { class: "mando" }, control, boton), estado);
  poner(0);
  return sec;
}

// ---------- Parada 4: el corte y las etapas ----------
function paradaCorte(C, e, n, total) {
  const { sec, cuerpo } = parada(e, n, total, "4 / 3");
  const A = 960, B = 540;
  const velo = crea("canvas", { width: A, height: B, "aria-hidden": "true" });
  const capa = crea("div", { class: "capa-corte" }, foto(e.imagen_corte, "", "ya"), velo);
  const lienzo = crea("div", { class: "lienzo" }, foto(e.imagen, e.alt, true), capa);
  const escenario = crea("div", { class: "escenario" }, lienzo, marca(C));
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

// ---------- Parada 5: antes y ahora ----------
function paradaHoy(C, e, n, total) {
  const { sec, cuerpo } = parada(e, n, total, "4 / 3");
  const escenario = crea("div", { class: "escenario compara" },
    crea("div", { class: "lienzo" }, foto(e.ahora, e.alt_ahora, true)),
    crea("div", { class: "capa-antes" }, crea("div", { class: "lienzo" }, foto(e.antes, e.alt_antes, true)), marca(C)),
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
  const [C, bib] = await Promise.all([lee("contenido.json"), lee("fuentes.json")]);
  F = bib.fuentes;
  const pon = (id, texto) => { document.getElementById(id).textContent = texto; };
  pon("etiqueta-texto", C.etiqueta.provisional ? C.etiqueta.texto : C.etiqueta.texto_final);
  document.getElementById("etiqueta").hidden = false;
  pon("pregunta", C.pregunta); pon("entrada", C.entrada);

  const hacer = { llegada: paradaPuntos, frente: paradaPuntos, recorrido: paradaRecorrido, crecio: paradaCrecio, corte: paradaCorte, hoy: paradaHoy };
  const paradas = document.getElementById("paradas"), indice = document.getElementById("indice"), total = C.escenas.length;
  C.escenas.forEach((e, i) => {
    paradas.append(hacer[e.id](C, e, i + 1, total));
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
