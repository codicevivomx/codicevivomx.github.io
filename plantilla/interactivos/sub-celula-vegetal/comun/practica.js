// Las «manos» del sub-simulador «Célula vegetal», compartidas por las versiones C y B del look-dev (docs/look-dev-sub.md):
// gestos, práctica, cuaderno, controles alternativos, textos y el gancho de las pruebas. El cerebro es osmosis.js y el
// ocular lo pinta ocular.js; la «piel» (c/piel.js con renders de Blender, b/piel.js con three.js) solo enseña la mesa.
//
// Todo en milímetros de la escena de Blender (plantilla/modelos/sub-celula/fuentes/modelos.py): origen en el centro del
// cubreobjetos sobre la platina, +x a la derecha, −y hacia el alumno, +z arriba. La piel da:
//   montar(caja, nivel) → promesa         pone su lienzo en la caja de la escena
//   aPantalla(x, y, z) → { x, y }         mm → px de la página (clientX, clientY)
//   aPlano(cx, cy, z) → { x, y }          px de la página → mm, sobre el plano horizontal de altura z
//   pintar(E)                             E: dónde está cada cosa en este cuadro (ver estadoEscena)
//   nivel(n), medir()                     cambió la calidad o el tamaño
//   vacio(tipo, e) → bool                 un dedo en la mesa vacía (hoy no hace nada: la versión B, que giraba la cámara, se quitó el 21 dic)
//
// Gestos (lección 14: mano, dedos, dirección, rapidez y fuerza):
//   - gotero: un dedo lo toma del bulbo de hule y lo lleva (queda 13 mm arriba del vidrio). Dejar el dedo QUIETO sin
//     soltar es apretar el bulbo: cae una gota cada 0.6 s. Soltarlo lo regresa a su frasco (ahí se vuelve a llenar).
//     Cada frasco tiene su gotero (uno solo para los dos los contaminaría): se toma el del frasco que se quiere.
//   - papel filtro: un dedo arrastra la tira hasta que su punta toca la orilla derecha del cubreobjetos; ahí se queda
//     y jala. Empapado ya no jala: se arrastra fuera (va con los usados) y se toma otro.
//   - micrométrico: un dedo gira la rueda a la derecha del ocular, hacia arriba = plano de arriba.
//   - tocar una parte de una célula en el ocular dice su nombre, a un lado y con una línea (comun/etiqueta.js). Nada
//     se deshace con un toque.
// Tres motores del kit (docs/receta-conectar-pieza.md), con sus datos en comun/datos.js: Tlamatini (misterio, predicción y
// comparación, con los pasos de Guíame), Amatl (el cuaderno) y Caquiztli (los sonidos). Abierta desde una unidad
// (?unidad=…) no salen el misterio, la predicción ni el cuaderno: eso lo lleva la unidad.
// La vista se acerca sola a la laminilla cuando llevas el gotero o el papel a la platina y regresa al soltar.
import { instalarAvisos, proteger } from "../../kit/aviso-error.js";
import { contexto2d } from "../../kit/lienzo-seguro.js";
import { PARAM, pasoCelula, crearPorta, echarGota, pasoPorta, concentracionEn, frente } from "./osmosis.js";
import { CAMPO_40X, crearCelulas, pintarCampo, reduccionPorFoco, parteEn, puntoDe, fueraDe } from "./ocular.js";
import { crearEtiqueta } from "./etiqueta.js";
import { TLAMATINI, CUADERNO } from "./datos.js";
import * as ajustes from "../../kit/ajustes.js";
import { crearGuiame, crearTlamatini } from "../../kit/guiame.js";
import { crearCuaderno } from "../../kit/cuaderno.js";
import { crearSonido } from "../../kit/caquiztli.js";
import { alternarSonido, sonidoActivo } from "../../kit/sonido.js";

// Caquiztli: la célula todavía no tiene eventos propios en kit/sonidos/eventos.js (pedido a A); usa los de las tiras de pH,
// que son los mismos objetos: la gota que cae, el gotero que se asienta y una tira de papel.
const SO = crearSonido({ pieza: "ph" });
// No hay botón de sonido: manda el volumen de Ajustes (0 = en silencio). El navegador solo deja sonar después de un toque.
let tocada = false;
const sonidoComoAjustes = () => { if (tocada && sonidoActivo() !== ajustes.leer("volumen") > 0) alternarSonido(); };
for (const ev of ["pointerup", "keydown"]) addEventListener(ev, () => { tocada = true; sonidoComoAjustes(); }, { once: true, capture: true });
ajustes.alCambiar(sonidoComoAjustes, "volumen");

export const NIVELES = ["ligera", "alta", "deluxe"];
export const Z_LLEVAR = 14;                  // altura de la punta del gotero mientras se lleva (el vidrio está en z = 1.2)
export const Z_PAPEL = 1.3;                  // el papel se lleva al ras de la laminilla
export const LARGO_GOTERO = 85, BULBO_Z = 70; // el bulbo de hule está 70 mm arriba de la punta
export const LARGO_PAPEL = 40;
const ORILLA_IZQ = -PARAM.anchoMm / 2, ORILLA_DER = PARAM.anchoMm / 2;

const HTML = /* html */ `
<header class="barra">
  <h1>Célula de cebolla <small>objetivo 40×</small></h1>
  <label class="nivel"><span class="solo-lector">Calidad del dibujo</span>
    <select id="calidad"><option value="ligera">Ligera</option><option value="alta">Alta</option><option value="deluxe">Deluxe</option></select>
  </label>
  <button id="b-cuaderno" type="button">Cuaderno</button>
</header>
<main class="trabajo">
  <section class="ocular-caja">
    <div class="ocular-marco">
      <canvas id="ocular" aria-label="Lo que se ve por el ocular: células de la piel de una cebolla morada"></canvas>
      <i id="etiqueta-linea" class="etiqueta-linea" hidden></i>
      <div id="etiqueta" class="etiqueta" hidden></div>
    </div>
    <div class="al-lado">
      <output id="porciento" class="medida" aria-live="off"><span>Protoplasto</span> <b id="pct"></b></output>
      <div id="perilla" class="perilla" role="slider" tabindex="0" aria-label="Micrométrico: enfoque fino" aria-valuemin="0" aria-valuemax="100"><i></i></div>
      <span class="rotulo">Micrométrico</span>
    </div>
  </section>
  <section id="escena" class="escena" aria-label="La mesa: la platina con la laminilla, el gotero, los dos frascos y el papel filtro"></section>
</main>
<footer class="abajo">
  <p id="pista" aria-live="polite">Cargando…</p>
  <p id="lectura" class="lectura"></p>
  <button id="b-guardar" type="button">Guardar página</button>
  <details class="alternativos" id="alternativos">
    <summary>Controles alternativos</summary>
    <div class="mandos">
      <button type="button" data-hacer="cargar-sal">Gotero del agua con sal</button>
      <button type="button" data-hacer="cargar-llave">Gotero del agua de la llave</button>
      <button type="button" data-hacer="gota">Echar una gota en la orilla</button>
      <button type="button" data-hacer="papel">Poner o quitar el papel filtro</button>
      <button type="button" data-hacer="foco-arriba">Enfocar más arriba</button>
      <button type="button" data-hacer="foco-abajo">Enfocar más abajo</button>
    </div>
  </details>
</footer>
<section id="pasos" class="guia" aria-live="polite" hidden>
  <p id="paso-num" class="guia-num"></p>
  <p id="paso-texto"></p>
  <div id="paso-acciones"></div>
  <span id="pasos-barra-txt" hidden></span><i id="pasos-relleno" hidden></i><span id="pasos-pastilla" hidden></span>
</section>`;

const $ = (id) => /** @type {any} */ (document.getElementById(id));
const reloj = () => performance.now() / 1000;
const suave = (x) => x * x * (3 - 2 * x);
const entre = (a, x, b) => Math.max(a, Math.min(b, x));
export const porciento = (V) => Math.round(V * 100);      // el MISMO número en la pantalla y en el cuaderno

export async function iniciar(piel, { version }) {
  instalarAvisos("sub-celula-vegetal-" + version);
  document.body.insertAdjacentHTML("afterbegin", HTML);
  document.body.dataset.version = version;
  const q = new URLSearchParams(location.search);
  // interfaz «propuesta» (decisión de Gato del 21 dic, a prueba): ocular sobre negro, mesa clara. Las otras dos
  // direcciones del look-dev siguen a la mano para comparar: ?tema=clara · ?tema=oscuro (ver interfaz.css)
  const tema = q.get("tema") || "propuesta";
  if (["oscuro", "propuesta"].includes(tema)) document.body.dataset.tema = tema;
  // abierta desde una unidad en una pantalla baja (?unidad=lo-vivo-de-cerca): en lugar del cuaderno hay un regreso, y lo
  // que pasa (despegada, recuperada) se deja en el almacén para que la unidad lo lea al volver. Lista cerrada de unidades.
  const UNIDAD = { "lo-vivo-de-cerca": { url: "../../unidad-lo-vivo-de-cerca/index.html", clave: "cv-unidad-lo-vivo-celula-v1" } }[q.get("unidad") || ""] || null;
  if (UNIDAD) { $("b-cuaderno").hidden = true; $("b-guardar").hidden = true; }
  if (UNIDAD && window.parent === window) {               // en el marco de la unidad el regreso ya está en su barra
    const a = document.createElement("a"); a.id = "volver-unidad"; a.className = "volver-unidad"; a.href = UNIDAD.url; a.textContent = "Volver a la unidad";
    $("b-cuaderno").after(a);
  }
  let avisado = "";
  function avisarUnidad(f) {
    const k = `${+!!f.despegada}${+!!f.recuperada}`;
    if (!UNIDAD || k === avisado) return;
    avisado = k;
    try { localStorage.setItem(UNIDAD.clave, JSON.stringify({ despegada: !!f.despegada, recuperada: !!f.recuperada })); } catch { /* sin almacén: la unidad ofrece seguir de todos modos */ }
  }
  const BLANDO = q.get("blando") !== "0";                 // lienzos pintados en el procesador (kit/lienzo-seguro.js)
  // sin elegir: alta, o ligera en un equipo débil (4 núcleos o menos, o 4 GB o menos): baja lo que se ve, no lo que se hace
  const debil = (navigator.hardwareConcurrency || 8) <= 4 || (/** @type {any} */ (navigator).deviceMemory || 8) <= 4;
  let calidad = q.get("calidad") || (() => { try { return localStorage.getItem("cv-sub-calidad"); } catch { return null; } })() || (debil ? "ligera" : "alta");
  if (!NIVELES.includes(calidad)) calidad = "alta";
  $("calidad").value = calidad;

  // el misterio sale desde que se abre, mientras cargan los renders
  const T = crearTlamatini(TLAMATINI.tlamatini, { cambio: () => evaluarGuia(), alGuardar: (r) => guardarPagina(r) });
  let conGuia = false;
  if (!UNIDAD) T.misterio({ alInvestigar: () => { conGuia = true; if (listo) empezarGuia(); } });

  // ---------------------------------------------------------------- estado
  const { celulas, central } = crearCelulas(20261222, PARAM.n);
  const porta = crearPorta();
  const MIRA_MM = PARAM.anchoMm / 2;
  let foco = 0.5, entrada = 0, flujo = 0, t = 0, listo = false, peorCaso = false;
  let acerca = 0, quiereCerca = false;                    // 0 = la mesa completa · 1 = la laminilla de cerca
  const tocadas = new Set(), manchas = [], caidas = [];
  let usados = 0, arrastre = null;

  await piel.montar($("escena"), calidad);
  const N = piel.nodos;
  const FRASCO = { sal: N.sub_frasco_sal, llave: N.sub_frasco_llave }, TIPOS = Object.keys(FRASCO);
  const reposo = (cual) => ({ x: FRASCO[cual][0], y: FRASCO[cual][1], z: FRASCO[cual][2] + 6 });   // la punta, dentro del frasco
  const PILA = { x: N.sub_papel[0], y: N.sub_papel[1], z: N.sub_papel[2] };
  const gotero = { ...reposo("sal"), tipo: "sal", gotas: 10, enFrasco: "sal", apretando: false, ultima: 0, vuelve: null };
  const papel = { ...PILA, enPila: true, puesto: false };

  // ---------------------------------------------------------------- geometría de la práctica (mm)
  const alturaEn = (x, y) => (Math.abs(x) <= 11 && Math.abs(y) <= 11 ? 1.2 : Math.abs(x) <= 37.5 && Math.abs(y) <= 12.5 ? 1 : x >= -65 && x <= 65 && y >= -72 && y <= 60 ? -0.2 : N.sub_mesa[2]);
  // la gota cuenta si cae pegada a la orilla izquierda del cubreobjetos: ahí el agua se mete sola por capilaridad
  const enOrilla = (x, y) => x > ORILLA_IZQ - 7 && x < ORILLA_IZQ + 3 && Math.abs(y) < 12;
  const papelToca = () => !papel.enPila && papel.x > ORILLA_DER - 4 && papel.x < ORILLA_DER + 8 && Math.abs(papel.y) < 12 && Math.abs(papel.z - Z_PAPEL) < 0.5;
  const enPlatina = (o, m) => Math.abs(o.x) < 58 + m && Math.abs(o.y) < 50 + m;
  // el gotero descansa derecho en su frasco y se lleva inclinado (así entra bajo el revólver): dónde queda el bulbo
  const LLEV = piel.datos?.goteroLlevado || [0, 0, BULBO_Z], DERECHO = [0, 0, BULBO_Z];
  const PD = piel.datos?.papelDir || [1, 0];              // hacia dónde sale la tira desde su punta
  const eje = (o) => (o !== gotero || gotero.enFrasco ? DERECHO : LLEV);
  const bulbo = (o = gotero) => { const b = eje(o); return piel.aPantalla(o.x + b[0], o.y + b[1], o.z + b[2]); };
  const sobreFrasco = () => {                            // el bulbo, visto en la pantalla, donde queda cuando está en un frasco
    const b = bulbo();                                   // el más cercano de los dos (en un cel chico quedan a menos de 40 px)
    const d = (k) => { const r = bulbo(reposo(k)); return Math.hypot(b.x - r.x, b.y - r.y); };
    const k = d("sal") <= d("llave") ? "sal" : "llave";
    return d(k) < 34 ? k : null;
  };
  function alFrasco(cual, animado = true, avisar = true) {
    const a = reposo(cual);
    gotero.vuelve = animado ? { de: { x: gotero.x, y: gotero.y, z: gotero.z }, a, t0: reloj(), cual } : null;
    if (!animado) Object.assign(gotero, a, { enFrasco: cual });
    if (avisar && (gotero.tipo !== cual || gotero.gotas < 10)) decir(cual === "sal" ? "Gotero lleno de agua con sal." : "Gotero lleno de agua de la llave.", 2.2);
    gotero.tipo = cual; gotero.gotas = 10; gotero.apretando = false;
  }
  // tomar el gotero de un frasco: el que se traía se queda en el suyo (cada uno se llena al volver a su frasco)
  function tomar(cual) {
    if (gotero.tipo !== cual) Object.assign(gotero, reposo(cual), { tipo: cual, gotas: 10, enFrasco: cual, vuelve: null, apretando: false });
  }
  function papelALaPila() {
    if (porta.papel.mojado > 0) { usados++; porta.papel.mojado = 0; }
    Object.assign(papel, PILA, { enPila: true, puesto: false });
  }

  // ---------------------------------------------------------------- física (cada cuadro)
  function paso(dt) {
    t += dt;
    if (!document.getElementById("misterio")) entrada = Math.min(1, entrada + dt / 1.6);   // el cambio de objetivo se ve al cerrar el misterio
    const tocaba = papel.puesto;
    papel.puesto = papelToca();
    if (papel.puesto && !tocaba) SO.suena("tira.sale");
    porta.papel.puesto = papel.puesto;
    flujo = pasoPorta(porta, dt);
    for (const c of celulas) {
      if (Math.abs(c.cx) > 700 || Math.abs(c.cy) > 500) continue;            // solo las que se pueden ver
      pasoCelula(c.fis, concentracionEn(porta, MIRA_MM + c.cx / 1000), dt);
    }
    const real = reloj();
    if (gotero.vuelve) {                                  // regresa a su frasco: sube, cruza y baja
      const v = gotero.vuelve, u = Math.min(1, (real - v.t0) / 0.45), e = suave(u);
      gotero.x = v.de.x + (v.a.x - v.de.x) * e; gotero.y = v.de.y + (v.a.y - v.de.y) * e;
      gotero.z = v.de.z + (v.a.z - v.de.z) * e + Math.sin(u * Math.PI) * 18;
      if (u >= 1) { gotero.enFrasco = v.cual; gotero.vuelve = null; SO.suena("gotero.asienta"); }
    }
    // apretar: el dedo quieto sobre el bulbo, fuera de los frascos (tiempo real del dedo, no el simulado)
    if (arrastre?.que === "gotero" && !sobreFrasco()) {
      if (acerca > 0 && acerca < 1) arrastre.movio = real;   // mientras la vista se acerca el gotero se corre bajo el dedo: eso no cuenta como dedo quieto
      const quieto = real - arrastre.movio > 0.35;
      if (quieto && !gotero.apretando) { gotero.apretando = true; gotero.ultima = real - 1; }
      if (!quieto) gotero.apretando = false;
      if (gotero.apretando && real - gotero.ultima >= 0.6) { gotero.ultima = real; soltarGota(); }
    } else gotero.apretando = false;
    for (let i = caidas.length - 1; i >= 0; i--) {
      const g = caidas[i]; g.vz += 2400 * dt; g.z -= g.vz * dt;               // mm/s²: cae 13 mm en ~0.1 s
      if (g.z <= g.hasta) {
        caidas.splice(i, 1); SO.suena("gota.cae");
        if (g.orilla) echarGota(porta, g.c); else { manchas.push({ x: g.x, y: g.y, z: g.hasta, r: 2.2 + Math.random() * 0.8 }); if (manchas.length > 24) manchas.shift(); }
      }
    }
    // la vista: de cerca mientras el gotero o un papel seco andan sobre la platina
    const a = arrastre;
    if (a?.que === "gotero") quiereCerca = enPlatina(gotero, quiereCerca ? 14 : 0);
    else if (a?.que === "papel") quiereCerca = porta.papel.mojado < 1 && enPlatina(papel, quiereCerca ? 14 : 0);
    else quiereCerca = false;
    acerca += ((quiereCerca ? 1 : 0) - acerca) * (1 - Math.exp(-dt * 7));
    if (Math.abs(acerca - (quiereCerca ? 1 : 0)) < 0.002) acerca = quiereCerca ? 1 : 0;
    if (a && (a.que === "gotero" || a.que === "papel") && a.ultimo) seguir(a);   // la vista se movió: la pieza sigue bajo el dedo
  }
  function soltarGota() {
    if (gotero.gotas <= 0) { decir("El gotero está vacío: suéltalo para que regrese a su frasco y se llene."); return; }
    gotero.gotas--;
    const orilla = enOrilla(gotero.x, gotero.y);
    caidas.push({ x: orilla ? ORILLA_IZQ - 0.6 : gotero.x, y: orilla ? entre(-8, gotero.y, 8) : gotero.y, z: gotero.z, vz: 0, hasta: alturaEn(gotero.x, gotero.y),
      orilla, c: gotero.tipo === "sal" ? PARAM.cSal : PARAM.cLlave });
  }

  // ---------------------------------------------------------------- ocular (lienzo propio, compartido por C y B)
  const ocular = $("ocular"), octx = contexto2d(ocular, BLANDO);
  let ocularHecho = 0, D = 0, dprO = 1, capa = null, firmaCapa = "", firmaLenta = "", capaHecha = 0, firmaOcular = "";
  function medirOcular() {
    const r = ocular.getBoundingClientRect();
    D = Math.max(1, Math.round(r.width));
    // ligera: a lo más 240 px de lado (la hoja de estilos lo estira): copiar el lienzo a la pantalla es lo que más cuesta
    dprO = Math.min(window.devicePixelRatio || 1, calidad === "ligera" ? Math.min(1, 240 / D) : calidad === "alta" ? 2 : 3);
    const lado = Math.round(D * dprO);
    if (ocular.width !== lado) { ocular.width = ocular.height = lado; firmaCapa = ""; firmaOcular = ""; }
  }
  const campoAhora = () => CAMPO_40X / (entrada < 1 ? Math.pow(4, 1 - suave(entrada)) : 1);   // de 1800 µm (10×) a 450 µm (40×)
  function lenta() {
    let sv = 0;
    for (const c of celulas) if (Math.abs(c.cx) < 420 && Math.abs(c.cy) < 320) sv += c.fis.V;
    return `${sv.toFixed(3)}|${calidad === "ligera" ? 0 : Math.floor(t * 5)}`;
  }
  function pintarCapa(campo) {
    const red = reduccionPorFoco(foco), lado = Math.max(8, Math.round((D * dprO) / red));
    if (!capa) capa = document.createElement("canvas");
    if (capa.width !== lado) capa.width = capa.height = lado;
    const g = contexto2d(capa, BLANDO);
    g.setTransform(lado / D, 0, 0, lado / D, 0, 0); g.clearRect(0, 0, D, D);
    pintarCampo(g, { R: D / 2, campo, celulas, foco, nivel: calidad, t });
  }
  function pintarOcular() {
    const campo = campoAhora();
    const fija = `${campo.toFixed(1)}|${foco.toFixed(3)}|${calidad}|${D}|${dprO}`, l = lenta();
    let nueva = false;
    // lo que cambia de golpe repinta ya; lo que cambia poco a poco, a lo más 12 veces por segundo (lección 4)
    if (!capa || fija !== firmaCapa || ((l !== firmaLenta || peorCaso) && reloj() - capaHecha > 1 / 12)) {
      pintarCapa(campo); firmaCapa = fija; firmaLenta = l; capaHecha = reloj(); nueva = true;
    }
    // las motas del agua se mueven en cada cuadro; en ligera, a 24 por segundo (copiar el lienzo a la pantalla cuesta)
    const k = `${flujo > 0 ? t : 0}`, ahora = reloj();
    if (!nueva && k === firmaOcular && !peorCaso) return;
    if (!nueva && calidad === "ligera" && ahora - ocularHecho < 1 / 24) return;
    firmaOcular = k; ocularHecho = ahora;
    const L = ocular.width, R = L / 2, s = L / campo;
    octx.setTransform(1, 0, 0, 1, 0, 0); octx.clearRect(0, 0, L, L);
    octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = calidad === "ligera" ? "low" : "high";
    octx.save();                                         // sin recorte: el círculo lo recorta la hoja de estilos
    octx.drawImage(capa, 0, 0, L, L);
    if (flujo > 0) {                                      // motas que arrastra el agua mientras el papel jala (imagen invertida)
      octx.translate(R, R); octx.scale(-s, -s);
      octx.fillStyle = "rgba(60,48,78,.34)";
      const v = flujo * PARAM.tiraMm * 1000;              // µm/s
      for (let i = 0; i < 14; i++) {
        const base = ((i * 97.3) % 900) - 450, y = ((i * 61.7) % 440) - 220;
        const x = ((base + t * (v + 6 * Math.sin(i)) + 450) % 900 + 900) % 900 - 450;
        octx.beginPath(); octx.arc(x, y + 3 * Math.sin(x / 40 + i), 1.3 + (i % 3) * 0.5, 0, 7); octx.fill();
      }
    }
    octx.restore();
  }
  // imagen (µm) ↔ pantalla del ocular (px de la página)
  const ocularAPagina = (x, y) => { const r = ocular.getBoundingClientRect(), s = r.width / CAMPO_40X; return { x: r.left + r.width / 2 - x * s, y: r.top + r.height / 2 - y * s }; };
  ocular.addEventListener("pointerup", proteger((e) => {
    if (entrada < 1) return;
    const r = ocular.getBoundingClientRect(), s = r.width / CAMPO_40X, dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
    if (dx * dx + dy * dy > (r.width / 2) ** 2) return;
    const p = parteEn(celulas, -dx / s, -dy / s);
    if (!p) return;
    tocadas.add(p.texto);
    const F = fueraDe(p.celula, p.x, p.y, 12 / s);         // la etiqueta, del otro lado de la pared: no tapa lo que nombra
    etiqueta.poner(p.texto, () => ({ a: ocularAPagina(p.x, p.y), b: ocularAPagina(F.x, F.y) }));
  }, "tocar el ocular"));
  const etiqueta = crearEtiqueta($("etiqueta"), $("etiqueta-linea"));

  // micrométrico: la rueda a la derecha del ocular
  const perilla = $("perilla");
  let giro = null;
  const ponerFoco = (f) => { foco = entre(0, f, 1); perilla.style.setProperty("--giro", `${(foco * 220).toFixed(1)}px`); perilla.setAttribute("aria-valuenow", String(Math.round(foco * 100))); };
  perilla.addEventListener("pointerdown", proteger((e) => { giro = { id: e.pointerId, y0: e.clientY, f0: foco }; try { perilla.setPointerCapture(e.pointerId); } catch { /* sin captura */ } e.preventDefault(); }, "micrométrico"));
  perilla.addEventListener("pointermove", proteger((e) => { if (giro && e.pointerId === giro.id) ponerFoco(giro.f0 + (e.clientY - giro.y0) / 260); }, "micrométrico"));
  const sueltaGiro = (e) => { if (giro && e.pointerId === giro.id) giro = null; };
  perilla.addEventListener("pointerup", sueltaGiro); perilla.addEventListener("pointercancel", sueltaGiro);
  perilla.addEventListener("keydown", proteger((e) => { if (e.key === "ArrowUp") ponerFoco(foco - 0.05); else if (e.key === "ArrowDown") ponerFoco(foco + 0.05); else return; e.preventDefault(); }, "micrométrico"));
  ponerFoco(0.5);

  // ---------------------------------------------------------------- tocar la mesa
  const escena = $("escena");
  const distTramo = (p, a, b) => { const vx = b.x - a.x, vy = b.y - a.y, u = entre(0, ((p.x - a.x) * vx + (p.y - a.y) * vy) / (vx * vx + vy * vy || 1), 1); return Math.hypot(p.x - a.x - u * vx, p.y - a.y - u * vy); };
  // un gotero por frasco: cuál se tocó (el que anda fuera de su frasco, donde esté; los demás, en el suyo)
  const goteroEn = (p) => {
    let cual = null, dMin = 26;
    for (const k of TIPOS) {
      const g = k === gotero.tipo ? gotero : reposo(k), b = eje(g), u = 30 / BULBO_Z, w = LARGO_GOTERO / BULBO_Z;
      const d = distTramo(p, piel.aPantalla(g.x + b[0] * u, g.y + b[1] * u, g.z + b[2] * u), piel.aPantalla(g.x + b[0] * w, g.y + b[1] * w, g.z + b[2] * w));
      if (d < dMin) { dMin = d; cual = k; }
    }
    return cual;
  };
  const enPapel = (p) => distTramo(p, piel.aPantalla(papel.x, papel.y, papel.z), piel.aPantalla(papel.x + LARGO_PAPEL * PD[0], papel.y + LARGO_PAPEL * PD[1], papel.z)) < 24;
  function seguir(a) {                                   // la pieza queda bajo el dedo, en su plano
    if (a.que === "gotero") {
      const w = piel.aPlano(a.ultimo.x, a.ultimo.y, Z_LLEVAR + LLEV[2]);    // el dedo lleva el bulbo; la punta va por delante
      const nx = entre(-260, w.x + a.ox - LLEV[0], 260), ny = entre(-420, w.y + a.oy - LLEV[1], 160);
      if (a.pantalla && Math.hypot(a.ultimo.x - a.pantalla.x, a.ultimo.y - a.pantalla.y) > 2.5) { a.movio = reloj(); a.pantalla = { ...a.ultimo }; }   // un temblor del dedo no cuenta
      gotero.x = nx; gotero.y = ny; gotero.z = Z_LLEVAR;
    } else {
      const w = piel.aPlano(a.ultimo.x, a.ultimo.y, Z_PAPEL);
      papel.x = entre(-260, w.x + a.ox, 260); papel.y = entre(-420, w.y + a.oy, 160); papel.z = Z_PAPEL;
      if (papelToca() && porta.papel.mojado < 1) { papel.x = ORILLA_DER + 0.2; papel.y = entre(-6, papel.y, 4); }   // la punta se pega a la orilla mojada
    }
  }
  escena.addEventListener("pointerdown", proteger((e) => {
    if (arrastre) return;
    const p = { x: e.clientX, y: e.clientY };
    const cual = goteroEn(p), que = cual ? "gotero" : enPapel(p) ? "papel" : "vacio";
    if (cual) tomar(cual);
    arrastre = { que, id: e.pointerId, ox: 0, oy: 0, movio: reloj(), ultimo: null, pantalla: { ...p } };
    if (que === "gotero") {
      // el gotero pasa a la altura de llevar (y se inclina) sin que el bulbo se mueva en la pantalla; el desfase del dedo queda en mm
      const b = bulbo(), c = piel.aPlano(b.x, b.y, Z_LLEVAR + LLEV[2]), d = piel.aPlano(p.x, p.y, Z_LLEVAR + LLEV[2]);
      gotero.vuelve = null; gotero.enFrasco = null;
      arrastre.ox = c.x - d.x; arrastre.oy = c.y - d.y; arrastre.ultimo = p; seguir(arrastre);
    } else if (que === "papel") {
      const o = piel.aPantalla(papel.x, papel.y, papel.z), c = piel.aPlano(o.x, o.y, Z_PAPEL), d = piel.aPlano(p.x, p.y, Z_PAPEL);
      arrastre.ox = c.x - d.x; arrastre.oy = c.y - d.y;
      papel.enPila = false; arrastre.ultimo = p; seguir(arrastre);
    } else piel.vacio?.("abajo", e);
    try { escena.setPointerCapture(e.pointerId); } catch { /* sin captura */ }
    e.preventDefault();
  }, "tocar la mesa"));
  escena.addEventListener("pointermove", proteger((e) => {
    const a = arrastre; if (!a || e.pointerId !== a.id) return;
    if (a.que === "vacio") { piel.vacio?.("mover", e); return; }
    a.ultimo = { x: e.clientX, y: e.clientY }; seguir(a);
  }, "arrastrar"));
  function soltar(e) {
    const a = arrastre; if (!a || e.pointerId !== a.id) return;
    arrastre = null;
    if (a.que === "vacio") { piel.vacio?.("arriba", e); return; }
    if (a.que === "gotero") alFrasco(gotero.tipo);          // cada gotero regresa a su frasco
    if (a.que === "papel" && !papelToca()) papelALaPila();
  }
  escena.addEventListener("pointerup", proteger(soltar, "soltar"));
  escena.addEventListener("pointercancel", proteger(soltar, "soltar"));

  // ---------------------------------------------------------------- controles alternativos (los mismos efectos)
  const ALT = {
    "cargar-sal": () => { tomar("sal"); decir("Vas a usar el gotero del agua con sal."); },
    "cargar-llave": () => { tomar("llave"); decir("Vas a usar el gotero del agua de la llave."); },
    "gota": () => {
      // con los botones no hay cómo «soltar» el gotero: vacío, regresa solo a su frasco y se llena
      if (gotero.gotas <= 0) { gotero.gotas = 10; decir("El gotero regresó a su frasco y se llenó. Toca otra vez para echar la gota."); return; }
      gotero.vuelve = null; gotero.enFrasco = null; gotero.x = ORILLA_IZQ - 1; gotero.y = 0; gotero.z = Z_LLEVAR; soltarGota();
      const cual = gotero.tipo; setTimeout(proteger(() => { if (!arrastre && !gotero.enFrasco && !gotero.vuelve) { const g = gotero.gotas; alFrasco(cual, true, false); gotero.gotas = g; /* regresa sin llenarse y sin decir «lleno» */ } }, "regresar el gotero"), 700);
    },
    "papel": () => { if (!papel.enPila) papelALaPila(); else Object.assign(papel, { x: ORILLA_DER + 0.2, y: -1, z: Z_PAPEL, enPila: false }); },
    "foco-arriba": () => ponerFoco(foco - 0.1),
    "foco-abajo": () => ponerFoco(foco + 0.1),
  };
  for (const b of document.querySelectorAll("[data-hacer]")) b.addEventListener("click", proteger(() => ALT[/** @type {HTMLElement} */ (b).dataset.hacer]?.(), "control alternativo"));

  $("calidad").addEventListener("change", proteger(() => {
    calidad = $("calidad").value;
    try { localStorage.setItem("cv-sub-calidad", calidad); } catch { /* sin almacenamiento */ }
    medirOcular(); piel.nivel(calidad);
  }, "calidad"));

  // ---------------------------------------------------------------- textos
  let dicho = null, dichoHasta = 0;
  function decir(txt, seg = 4) { dicho = txt; dichoHasta = reloj() + seg; }   // lo que se acaba de hacer; luego vuelve la guía
  function pista() {
    if (dicho && reloj() < dichoHasta) return dicho;
    const cel = central.fis, cFuera = concentracionEn(porta, MIRA_MM);
    if (entrada < 1) return "Cambiando del objetivo 10× al objetivo 40×…";
    if (cel.recuperada) return "La vacuola volvió a llenar la célula y la empuja contra la pared. " + (UNIDAD ? "Ya puedes volver a la unidad." : "Guarda la página en tu cuaderno.");
    if (cel.despegada && cFuera > 0.6) return "Plasmólisis: la membrana se despegó de la pared, que no se encogió. Ahora pon agua de la llave por la misma orilla.";
    if (papel.puesto && porta.papel.mojado >= 1) return "El papel ya está empapado y no jala: arrástralo fuera y toma otro.";
    if (flujo > 0) return "El papel jala: el agua corre bajo el cubreobjetos. Mira el ocular.";
    if (porta.charco > 0 && !papel.puesto) return "El agua no pasa si no jalas del otro lado: arrastra la tira de papel filtro a la orilla derecha del cubreobjetos.";
    if (cel.despegada && porta.charco <= 0) return "Para regresarle el agua: lleva el gotero del agua de la llave a la misma orilla y repite gota y papel.";
    if (gotero.tipo === "sal") return "Toma por el bulbo el gotero del agua con sal, llévalo a la orilla izquierda del cubreobjetos y deja el dedo quieto: así cae una gota.";
    return "Lleva el gotero a la orilla izquierda del cubreobjetos y deja el dedo quieto para que caiga una gota.";
  }
  let ultimaPista = "", ultimaLectura = "", ultimoPct = "";
  function textos() {
    const p = pista();
    if (p !== ultimaPista) { $("pista").textContent = p; ultimaPista = p; }
    const cFuera = concentracionEn(porta, MIRA_MM), f = central.fis;
    avisarUnidad(f); alPasar(f);
    const pct = `${porciento(f.V)} %`;
    if (pct !== ultimoPct) { $("pct").textContent = pct; ultimoPct = pct; }
    const l = `Junto a la célula: ${cFuera > 0.6 ? "agua con sal" : cFuera > 0.2 ? "agua con un poco de sal" : "agua de la llave"} · gotero: ${gotero.gotas} gotas de ${gotero.tipo === "sal" ? "agua con sal" : "agua de la llave"}` + (f.minV < 0.995 ? ` · mínimo ${porciento(f.minV)} %` : "");
    if (l !== ultimaLectura) { $("lectura").textContent = l; ultimaLectura = l; }
    etiqueta.seguir(reduccionPorFoco(foco) > 2.5);          // se quita sola a los 5 s o al desenfocar
  }

  // ---------------------------------------------------------------- Amatl: el cuaderno (en este aparato; las páginas de antes las copia él)
  const C = crearCuaderno({ pieza: "sub-celula-vegetal", nombre: "Célula de cebolla", coleccion: CUADERNO.coleccion, aviso: (txt) => decir(txt, 2.5) });
  const medidas = () => {
    const f = central.fis;
    return [["Protoplasto", `${porciento(f.V)} %`], ["Mínimo", `${porciento(f.minV)} %`], ["Partes que tocaste", [...tocadas].join(", ") || "ninguna"],
      ["Plasmólisis", f.despegada ? "sí" : "todavía no"], ...(f.recuperada ? [["Le regresaste el agua", "sí"]] : [])];
  };
  // r: lo que comparó Tlamatini, si se guarda desde ahí
  async function guardarPagina(r) {
    const pag = await C.guardar({ tipo: "foto", titulo: "Célula de cebolla", imagen: ocular, alt: "Lo que veías por el ocular",
      datos: [...(r ? [["Mi predicción", r.predijiste], ["Lo que pasó", r.paso || "No se alcanzó a ver"]] : []), ...medidas()] });
    if (pag) SO.suena("tabla.anota");
    return pag;
  }
  $("b-cuaderno").addEventListener("click", proteger(() => C.abrir(), "cuaderno"));
  $("b-guardar").addEventListener("click", proteger(() => guardarPagina(null), "guardar"));

  // ---------------------------------------------------------------- Tlamatini: predice, prueba y compara, con los pasos de Guíame
  const GUIA = crearGuiame({ listo: "", pasos: T.conPasos([
    { id: "sal", titulo: "Agua con sal", texto: "", hecho: (s) => s.despegada },
    { id: "llave", titulo: "Agua de la llave", texto: "", hecho: (s) => s.recuperada }]) });
  // la tarjeta solo sale para predecir y comparar, nunca con una pieza en la mano; mientras se practica, la guía es la pista
  const verTarjeta = () => {
    const x = GUIA.G.activa ? GUIA.pasos[GUIA.G.paso] : null, oculta = !(x && (x.pide || x.acciones)) || !!arrastre;
    if ($("pasos").hidden !== oculta) $("pasos").hidden = oculta;
  };
  function evaluarGuia() { const f = central.fis; GUIA.evaluar({ V: f.V, minimo: f.minV, despegada: f.despegada, recuperada: f.recuperada }); verTarjeta(); }
  function empezarGuia() { GUIA.reiniciar(true); evaluarGuia(); }
  let cambioAntes = "";
  function alPasar(f) {                                   // en cada cuadro: solo actúa cuando algo cambió
    if (GUIA.G.activa) verTarjeta();
    const k = `${+f.despegada}${+f.recuperada}`;
    if (k === cambioAntes) return;
    cambioAntes = k; evaluarGuia();
    if (UNIDAD) return;
    if (f.recuperada) C.hallazgo("recuperada", { imagen: ocular, alt: "La célula llena otra vez", datos: medidas() });
    else if (f.despegada) C.hallazgo("despegada", { imagen: ocular, alt: "La célula con lo de adentro despegado de su pared", datos: medidas() });
  }

  // ---------------------------------------------------------------- ciclo
  const estadoEscena = () => ({
    t, acerca, nivel: calidad, peorCaso, llevando: arrastre?.que || null,
    gotero: { x: gotero.x, y: gotero.y, z: gotero.z, apretando: gotero.apretando, lleno: gotero.gotas / 10, enFrasco: gotero.enFrasco, tipo: gotero.tipo },
    papel: { x: papel.x, y: papel.y, z: papel.z, mojado: porta.papel.mojado, enPila: papel.enPila },
    charco: Math.min(1, Math.sqrt(porta.charco / 28)), cCharco: porta.cCharco,
    caidas, manchas, usados, frente: frente(porta),
  });
  let antes = performance.now(), listoEn = 0, completoEn = 0;
  const cuadro = proteger((ahora) => {
    const dt = Math.min(0.05, Math.max(0, (ahora - antes) / 1000)); antes = ahora;
    paso(dt); pintarOcular(); piel.pintar(estadoEscena()); textos();
    if (!listoEn && entrada >= 1 && piel.lista()) listoEn = performance.now();
    if (!completoEn && listoEn && (piel.completa ? piel.completa() : true)) completoEn = performance.now();   // ya llegaron todas las capas
    requestAnimationFrame(cuadro);
  }, "cuadro");
  // con los controles alternativos abiertos la página crece y se desplaza; el ocular y la mesa conservan su alto (interfaz.css)
  const alternativos = $("alternativos"), trabajo = /** @type {HTMLElement} */ (document.querySelector(".trabajo"));
  alternativos.addEventListener("toggle", proteger(() => {
    document.body.classList.toggle("con-alternativos", alternativos.open);
    if (alternativos.open) alternativos.scrollIntoView({ block: "end", behavior: "smooth" });
  }, "controles alternativos"));
  new ResizeObserver(proteger(() => {
    if (!alternativos.open) document.body.style.setProperty("--alto-trabajo", trabajo.offsetHeight + "px");
    medirOcular(); piel.medir();
  }, "medir")).observe(document.body);
  medirOcular(); piel.medir();
  requestAnimationFrame(cuadro);
  listo = true;
  if (conGuia) empezarGuia();

  // gancho de las pruebas (pruebas/probar-look-dev.mjs): estado y dónde poner el dedo, en px de la página
  /** @type {any} */ (window).__sub = {
    C, T, GUIA,
    listo: () => listo && entrada >= 1 && piel.lista(),
    completo: () => listo && entrada >= 1 && (piel.completa ? piel.completa() : piel.lista()),
    peorCaso: (si) => { peorCaso = !!si; },
    estado: () => ({ V: central.fis.V, pct: porciento(central.fis.V), pctMin: porciento(central.fis.minV), despegada: central.fis.despegada, recuperada: central.fis.recuperada,
      minV: central.fis.minV, gotas: porta.gotas, charco: porta.charco, papel: { ...porta.papel, enPila: papel.enPila }, frente: frente(porta), cFuera: concentracionEn(porta, MIRA_MM),
      foco, calidad, acerca, cerca: quiereCerca, tocadas: [...tocadas], usados, gotero: { tipo: gotero.tipo, cargadas: gotero.gotas, enFrasco: gotero.enFrasco, apretando: gotero.apretando },
      mm: { gotero: [gotero.x, gotero.y, gotero.z], papel: [papel.x, papel.y, papel.z] }, listoEn, completoEn, piel: piel.estado?.() }),
    puntos: () => {
      const r = perilla.getBoundingClientRect(), e = escena.getBoundingClientRect();
      const nuc = puntoDe(central, "nucleo"), vac = puntoDe(central, "vacuola");
      const dedoPapel = (x, y, z) => piel.aPantalla(x + 14 * PD[0], y + 14 * PD[1], z);   // el papel se toma a 14 mm de la punta
      return {
        bulbo: bulbo(), frascoSal: bulbo(reposo("sal")), frascoLlave: bulbo(reposo("llave")),
        platina: piel.aPantalla(-20 + LLEV[0], -6 + LLEV[1], Z_LLEVAR + LLEV[2]),            // a medio camino: aquí la vista se acerca
        orilla: piel.aPantalla(ORILLA_IZQ - 1.5 + LLEV[0], LLEV[1], Z_LLEVAR + LLEV[2]),     // el bulbo, con la punta sobre la orilla izquierda
        papel: dedoPapel(papel.x, papel.y, papel.z), papelPlatina: dedoPapel(30, -16, Z_PAPEL), papelOrilla: dedoPapel(ORILLA_DER + 0.5, -1, Z_PAPEL),
        papelFuera: dedoPapel(PILA.x, PILA.y, PILA.z),
        perilla: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
        nucleo: ocularAPagina(nuc.x, nuc.y), vacuola: ocularAPagina(vac.x, vac.y),
        vacio: { x: e.left + e.width * 0.5, y: e.top + e.height * 0.12 }, escena: { x: e.left, y: e.top, w: e.width, h: e.height },
      };
    },
  };
}
