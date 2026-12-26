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
import { PARAM } from "./osmosis.js";
import { laminilla } from "../../kit/ollin/laminilla.js";
import { crearPortaOllin } from "./porta-ollin.js";
import { CAMPO_40X, crearCelulas, pintarCampo, reduccionPorFoco, parteEn, puntoDe, fueraDe } from "./ocular.js";
import { crearEtiqueta } from "./etiqueta.js";
import { crearSubida } from "./subir.js";
import { barra, pie, lado, conectar } from "./pantalla.js";
import { TLAMATINI, CUADERNO } from "./datos.js";
import * as ajustes from "../../kit/ajustes.js";
import { crearGuiame, crearTlamatini } from "../../kit/guiame.js";
import { crearCuaderno } from "../../kit/cuaderno.js";
import { crearSonido } from "../../kit/caquiztli.js";
import { alternarSonido, sonidoActivo, vibrar } from "../../kit/sonido.js";
import { crearMundo, DT_MS } from "../../kit/ollin/nucleo.js";
import { osmosis } from "../../kit/ollin/osmosis.js";
import { leerTacto } from "../../kit/tacto.js";
import { crearControles, limitarVibracion, VIBRA } from "../../kit/maitl-controles.js";
import { crearMesaMano } from "./mesa-maitl.js";
import TACTO from "../c/tacto.json" with { type: "json" };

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
const OTRA_GOTA_S = 1.6;                                // con el dedo quieto cae una gota; si se queda, otra después de este rato (una basta casi siempre)

const HTML = (regreso) => `${barra("Célula de cebolla", { regreso, cuaderno: !regreso && !EN_UNIDAD })}
<main class="trabajo">
  <section class="ocular-caja ax" data-tema="oscuro">
    <div class="ocular-marco">
      <canvas id="ocular" aria-label="Lo que se ve por el ocular: células de la piel de una cebolla morada"></canvas>
      <i id="etiqueta-linea" class="etiqueta-linea" hidden></i>
      <div id="etiqueta" class="etiqueta" hidden></div>
    </div>
    ${lado("Enfoque", '<span>Llena al</span> <b id="pct"></b>')}
  </section>
  <section id="escena" class="escena" aria-label="La mesa: la platina con la laminilla, el gotero, los dos frascos y el papel filtro"></section>
</main>
${pie([["cargar-sal", "Agua con sal"], ["cargar-llave", "Agua de la llave"], ["gota", "Echar una gota"], ["papel", "Papel: poner o quitar"], ["foco-arriba", "Enfocar arriba"], ["foco-abajo", "Enfocar abajo"]], !EN_UNIDAD)}
<section id="pasos" class="superficie" aria-live="polite" hidden>
  <p id="paso-num" class="guia-num"></p>
  <p id="paso-texto"></p>
  <div id="paso-acciones"></div>
  <span id="pasos-barra-txt" hidden></span><i id="pasos-relleno" hidden></i><span id="pasos-pastilla" hidden></span>
</section>`;

// abierta desde una unidad (?unidad=lo-vivo-de-cerca): no hay cuaderno, y lo que pasa (despegada, recuperada) se deja en el almacén
// para que la unidad lo lea al volver. En una pantalla baja abre en su propia página y lleva su regreso. Lista cerrada de unidades.
const UNIDAD = { "lo-vivo-de-cerca": { url: "../../unidad-lo-vivo-de-cerca/index.html", clave: "cv-unidad-lo-vivo-celula-v1" } }[new URLSearchParams(location.search).get("unidad") || ""] || null;
const EN_UNIDAD = !!UNIDAD;
const $ = (id) => /** @type {any} */ (document.getElementById(id));
const reloj = () => performance.now() / 1000;
const suave = (x) => x * x * (3 - 2 * x);
const entre = (a, x, b) => Math.max(a, Math.min(b, x));
export const porciento = (V) => Math.round(V * 100);      // el MISMO número en la pantalla y en el cuaderno

export async function iniciar(piel, { version }) {
  instalarAvisos("sub-celula-vegetal-" + version);
  document.body.insertAdjacentHTML("afterbegin", HTML(UNIDAD && window.parent === window ? UNIDAD.url : ""));   // en el marco de la unidad, el regreso ya está en su barra
  document.body.dataset.version = version;
  const q = new URLSearchParams(location.search);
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
  const PAN = conectar({ nivel: calidad, alSonar: () => SO.suena("tabla.anota"), alNivel: proteger((n) => {
    calidad = n;
    try { localStorage.setItem("cv-sub-calidad", calidad); } catch { /* sin almacenamiento */ }
    medirOcular(); piel.nivel(calidad);
  }, "calidad") });

  // el misterio sale desde que se abre, mientras cargan los renders
  const T = crearTlamatini(TLAMATINI.tlamatini, { cambio: () => evaluarGuia(), alGuardar: (r) => guardarPagina(r) });
  let conGuia = false;
  if (!UNIDAD) T.misterio({ alInvestigar: () => { conGuia = true; if (listo) empezarGuia(); } });

  // ---------------------------------------------------------------- estado
  const { celulas, central } = crearCelulas(20261222, PARAM.n);
  let foco = 0.5, entrada = 0, flujo = 0, t = 0, listo = false, peorCaso = false;
  let acerca = 0, quiereCerca = false;                    // 0 = la mesa completa · 1 = la laminilla de cerca
  const tocadas = new Set(), manchas = [], caidas = [];
  let usados = 0, arrastre = null;
  // Ollin: la laminilla lleva el agua (gotas y papel) y cada célula que se puede ver es una membrana, con el agua que llegó hasta ella.
  const vivas = celulas.filter((c) => Math.abs(c.cx) <= 700 && Math.abs(c.cy) <= 500), MUNDO = crearMundo({ modulos: [laminilla, osmosis], calibracion: {}, semilla: 1 });
  const porta = crearPortaOllin(MUNDO, { montaje: "cebolla", agua: "llave", empuja: "sal" });
  const DT_S = DT_MS / 1000; let falta = 0;
  vivas.forEach((c, i) => { c.mem = "cel_" + i; MUNDO.membrana(c.mem, { tipo: "cebolla", solutos: c.fis.n, c_fuera: PARAM.cLlave }); });
  function osmosisDe(dt) {
    falta += dt; if (falta < DT_S) return;
    for (const c of vivas) MUNDO.membrana(c.mem, { c_fuera: porta.en(c.cx) });
    const n = Math.floor(falta / DT_S + 1e-9); falta -= n * DT_S; MUNDO.darPasos(n); porta.leer(); flujo = porta.corre;
    for (const c of vivas) { const v = MUNDO.ver(c.mem), f = c.fis; f.V = v.volumen; f.minV = v.volumen_min; f.despegada = v.despegada; f.recuperada = f.recuperada || v.recuperada; }
  }

  await piel.montar($("escena"), calidad);
  const N = piel.nodos;
  const FRASCO = { sal: N.sub_frasco_sal, llave: N.sub_frasco_llave }, TIPOS = Object.keys(FRASCO);
  const reposo = (cual) => ({ x: FRASCO[cual][0], y: FRASCO[cual][1], z: FRASCO[cual][2] + 6 });   // la punta, dentro del frasco
  const PILA = { x: N.sub_papel[0], y: N.sub_papel[1], z: N.sub_papel[2] }, USADOS = N.sub_papel_usados;
  const gotero = { ...reposo("sal"), tipo: "sal", gotas: 10, enFrasco: "sal", apretando: false, ultima: 0 };
  const papel = { ...PILA, enPila: true, puesto: false };
  // Maitl: la mano que lleva los goteros y el papel (mesa-maitl.js) y la rueda del micrométrico
  const TAC = leerTacto(TACTO), vibra = limitarVibracion(vibrar), idGotero = (k = gotero.tipo) => "gotero_" + k;
  let otraTira = false;
  const MANO = crearMesaMano({ T: TAC, tipos: TIPOS, usados: [USADOS[0] - 6, USADOS[1] + 34, USADOS[2] + 0.3], orilla: () => ({ x: ORILLA_DER, y: -1 }), zLlevar: Z_LLEVAR, zPapel: Z_PAPEL, avisos: {
    alAsentar: (id) => { SO.suena("gotero.asienta"); vibra(VIBRA.muesca); if (id === idGotero()) { if (gotero.gotas < 10 && !boton) decir(gotero.tipo === "sal" ? "Gotero lleno de agua con sal." : "Gotero lleno de agua de la llave.", 2.2); gotero.gotas = 10; } },
    alPoner: (_, lugar) => { if (lugar === "usados") otraTira = true; },
  } });
  // dónde está cada pieza lo dice Maitl
  function ubicar() {
    if (otraTira && !MANO.enMano) { otraTira = false; usados++; porta.otraTira(); MANO.otraTira(); }
    Object.assign(gotero, MANO.ver(idGotero())); gotero.enFrasco = MANO.enFrasco(idGotero()) ? gotero.tipo : null;
    Object.assign(papel, MANO.ver("papel")); papel.enPila = MANO.enPila();
  }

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
  // el gotero con el que se trabaja: el que se traía termina en su frasco (cada uno se llena al volver al suyo)
  function elegir(cual) {
    if (gotero.tipo === cual) return;
    if (MANO.enMano === idGotero()) MANO.terminar();
    Object.assign(gotero, { tipo: cual, gotas: 10, apretando: false }); ubicar();
  }

  // ---------------------------------------------------------------- física (cada cuadro)
  function paso(dt) {
    t += dt;
    if (!document.getElementById("misterio")) entrada = Math.min(1, entrada + dt / 1.6);   // el cambio de objetivo se ve al cerrar el misterio
    const tocaba = papel.puesto;
    papel.puesto = papelToca();
    if (papel.puesto && !tocaba) { SO.suena("tira.sale"); vibra(VIBRA.muesca); }   // el agua lo pega a la orilla: se siente
    porta.ponPapel(papel.puesto);
    osmosisDe(dt);
    if (porta.papel.mojado > 0) MANO.mojar();
    MANO.paso(dt); RUEDA.paso(dt); pintarRueda(); ubicar(); botones(dt);
    const real = reloj();
    // apretar: el dedo quieto sobre el bulbo, fuera de los frascos (tiempo real del dedo, no el simulado)
    if (arrastre?.que === "gotero" && !sobreFrasco()) {
      if (acerca > 0 && acerca < 1) arrastre.movio = real;   // mientras la vista se acerca el gotero se corre bajo el dedo: eso no cuenta como dedo quieto
      const quieto = real - arrastre.movio > 0.35;
      if (quieto && !gotero.apretando) { gotero.apretando = true; gotero.ultima = real - OTRA_GOTA_S; }
      if (!quieto) gotero.apretando = false;
      if (gotero.apretando && real - gotero.ultima >= OTRA_GOTA_S) { gotero.ultima = real; soltarGota(); }
    } else if (!boton) gotero.apretando = false;
    for (let i = caidas.length - 1; i >= 0; i--) {
      const g = caidas[i]; g.vz += 2400 * dt; g.z -= g.vz * dt;               // mm/s²: cae 13 mm en ~0.1 s
      if (g.z <= g.hasta) {
        caidas.splice(i, 1); SO.suena("gota.cae");
        if (g.orilla) porta.gota(g.tipo); else { manchas.push({ x: g.x, y: g.y, z: g.hasta, r: 2.2 + Math.random() * 0.8 }); if (manchas.length > 24) manchas.shift(); }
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
    if (gotero.gotas <= 0) { decir("Gotero vacío: suéltalo y se llena solo."); return; }
    gotero.gotas--;
    const orilla = enOrilla(gotero.x, gotero.y);
    caidas.push({ x: orilla ? ORILLA_IZQ - 0.6 : gotero.x, y: orilla ? entre(-8, gotero.y, 8) : gotero.y, z: gotero.z, vz: 0, hasta: alturaEn(gotero.x, gotero.y),
      orilla, tipo: gotero.tipo });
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
      const v = flujo * 1000;                             // µm/s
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
  const perilla = $("perilla"), RUEDA = crearControles(TAC.controles, { alCambiar: (_, v) => { foco = v; }, alTope: () => vibra(VIBRA.tope) });
  let giro = null, giroPintado = "";
  // en su tope la rueda cede un poco contra el dedo y regresa
  const pintarRueda = () => { const g = (foco * 220 + RUEDA.estado("enfoque").cede * 7).toFixed(1); if (g === giroPintado) return; giroPintado = g; perilla.style.setProperty("--giro", g + "px"); perilla.setAttribute("aria-valuenow", String(Math.round(foco * 100))); };
  const ponerFoco = (f) => { RUEDA.poner("enfoque", entre(0, f, 1)); pintarRueda(); };
  perilla.addEventListener("pointerdown", proteger((e) => { if (giro) return; giro = { id: e.pointerId, y: e.clientY }; RUEDA.tomar("enfoque"); try { perilla.setPointerCapture(e.pointerId); } catch { /* sin captura */ } e.preventDefault(); }, "micrométrico"));
  perilla.addEventListener("pointermove", proteger((e) => { if (giro && e.pointerId === giro.id) { RUEDA.empujar("enfoque", (e.clientY - giro.y) / 260); giro.y = e.clientY; } }, "micrométrico"));
  const sueltaGiro = (e) => { if (giro && e.pointerId === giro.id) { giro = null; RUEDA.soltar("enfoque"); } };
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
      MANO.llevar(nx, ny);
    } else {
      const w = piel.aPlano(a.ultimo.x, a.ultimo.y, Z_PAPEL);
      let nx = entre(-260, w.x + a.ox, 260), ny = entre(-420, w.y + a.oy, 160);
      a.orilla = porta.papel.mojado < 1 && nx > ORILLA_DER - 4 && nx < ORILLA_DER + 8 && Math.abs(ny) < 12;
      if (a.orilla) { nx = ORILLA_DER + 0.2; ny = entre(-6, ny, 4); a.enY = ny; }   // la punta se pega a la orilla mojada
      MANO.llevar(nx, ny);
    }
  }
  escena.addEventListener("pointerdown", proteger((e) => {
    if (arrastre) return;
    const p = { x: e.clientX, y: e.clientY };
    const cual = goteroEn(p), que = cual ? "gotero" : enPapel(p) ? "papel" : "vacio";
    if (que !== "vacio") soltarBotones();
    if (cual) elegir(cual);
    arrastre = { que, id: e.pointerId, ox: 0, oy: 0, movio: reloj(), ultimo: null, pantalla: { ...p } };
    if (que === "gotero") {
      // el gotero pasa a la altura de llevar (y se inclina) sin que el bulbo se mueva en la pantalla; el desfase del dedo queda en mm
      const b = bulbo(), c = piel.aPlano(b.x, b.y, Z_LLEVAR + LLEV[2]), d = piel.aPlano(p.x, p.y, Z_LLEVAR + LLEV[2]);
      MANO.tomar(idGotero()); ubicar();
      arrastre.ox = c.x - d.x; arrastre.oy = c.y - d.y; arrastre.ultimo = p; seguir(arrastre);
    } else if (que === "papel") {
      const o = piel.aPantalla(papel.x, papel.y, papel.z), c = piel.aPlano(o.x, o.y, Z_PAPEL), d = piel.aPlano(p.x, p.y, Z_PAPEL);
      arrastre.ox = c.x - d.x; arrastre.oy = c.y - d.y;
      MANO.tomar("papel"); ubicar(); arrastre.ultimo = p; seguir(arrastre);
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
    if (a.que === "gotero") { gotero.apretando = false; MANO.regresar(); }   // cada gotero regresa a su frasco
    if (a.que === "papel" && !(papelToca() && MANO.dejar())) { if (a.orilla) alaOrilla(a.enY); else MANO.regresar(); }   // en la orilla se queda; empapado, va con los usados
  }
  const alaOrilla = (y) => MANO.ir(ORILLA_DER + 0.2, y, Z_PAPEL, () => { if (!MANO.dejar()) MANO.regresar(); }, 6);
  escena.addEventListener("pointerup", proteger(soltar, "soltar"));
  escena.addEventListener("pointercancel", proteger(soltar, "soltar"));

  // ---------------------------------------------------------------- controles alternativos (los mismos efectos)
  // Los botones usan la misma mano: toma la pieza, la lleva, la deja y regresa. Lo que se pide mientras tanto espera su turno.
  const cola = /** @type {(() => void)[]} */ ([]);
  let boton = /** @type {any} */ (null);                  // el gotero llevado por botón: { gotas por echar, ahi, t }
  function soltarBotones() { cola.length = 0; boton = null; }
  function botones(dt) {
    if (arrastre) return;
    if (!MANO.enMano) { boton = null; cola.shift()?.(); return; }
    if (!boton?.ahi) return;
    boton.t += dt; gotero.apretando = boton.t < 0.18 && boton.echo > 0;
    if (boton.t < 0.32) return;
    if (boton.gotas > 0 && gotero.gotas > 0) { boton.gotas--; boton.echo++; boton.t = 0; soltarGota(); return; }
    for (let i = 0; i < boton.gotas; i++) cola.push(gotaConBoton);   // se vació: regresa, se llena y sigue
    boton.ahi = false; gotero.apretando = false; MANO.regresar();
  }
  function gotaConBoton() {
    if (boton && !MANO.enFrasco(idGotero()) && (boton.ahi || !boton.echo)) { boton.gotas++; return; }
    if (MANO.enMano) { cola.push(gotaConBoton); return; }
    boton = { gotas: 1, echo: 0, ahi: false, t: 1 }; MANO.tomar(idGotero());
    MANO.ir(ORILLA_IZQ - 1, 0, Z_LLEVAR, () => { if (boton) boton.ahi = true; });
  }
  function papelConBoton() { const fuera = !papel.enPila; MANO.tomar("papel"); if (fuera) MANO.regresar(); else alaOrilla(-1); }
  const ALT = {
    "cargar-sal": () => { elegir("sal"); decir("Tomaste el agua con sal. Echa gotas."); },
    "cargar-llave": () => { elegir("llave"); decir("Tomaste el agua de la llave. Echa gotas."); },
    "gota": gotaConBoton,
    "papel": () => { if (!MANO.enMano) papelConBoton(); else if (!cola.includes(papelConBoton)) cola.push(papelConBoton); },   // dos toques seguidos mientras espera no lo ponen y lo quitan
    "foco-arriba": () => ponerFoco(foco - 0.1),
    "foco-abajo": () => ponerFoco(foco + 0.1),
  };
  for (const b of document.querySelectorAll("[data-hacer]")) b.addEventListener("click", proteger(() => ALT[/** @type {HTMLElement} */ (b).dataset.hacer]?.(), "control alternativo"));

  // ---------------------------------------------------------------- textos
  let dicho = null, dichoHasta = 0;
  function decir(txt, seg = 4) { dicho = txt; dichoHasta = reloj() + seg; }   // lo que se acaba de hacer; luego vuelve la guía
  // qué hacer ahora, en un renglón, y dónde (para la señal). Los dos salen del estado: nunca se quedan atrás
  const bulboDe = (k) => bulbo(k === gotero.tipo ? gotero : reposo(k)), dedoPapel = (x, y, z) => piel.aPantalla(x + 14 * PD[0], y + 14 * PD[1], z);
  function ahora() {
    const cel = central.fis, cFuera = porta.en(0), que = arrastre?.que;
    if (entrada < 1) return ["Acercando a 40×…", null];
    if (cel.recuperada) return [UNIDAD ? "¡Se volvió a llenar! Ya puedes regresar." : "¡Se volvió a llenar! Guárdala en tu cuaderno.", null];
    if (papel.puesto && porta.papel.mojado >= 1) return ["El papel ya no jala: quítalo y toma otro.", que ? null : dedoPapel(papel.x, papel.y, papel.z)];
    if (que === "papel") return ["Llévalo a la orilla derecha del vidrio.", papel.puesto ? null : piel.aPantalla(ORILLA_DER, -1, Z_PAPEL)];
    if (que === "gotero") return ["Punta en la orilla izquierda. Deja el dedo quieto y cae una gota.", piel.aPantalla(ORILLA_IZQ - 1.5, 0, 1)];
    if (cel.despegada && cFuera > 0.6 && gotero.tipo !== "llave" && flujo > 0) return ["¡Se despegó de la pared! Espera a que el papel se acabe esta agua.", null];
    if (cel.despegada && cFuera > 0.6 && gotero.tipo !== "llave") return ["¡Se despegó de la pared! Ahora ponle agua de la llave.", bulboDe("llave")];
    if (flujo > 0) return ["El papel jala el agua. Mira por el ocular.", null];
    if (porta.charco > 0 && !papel.puesto) return ["Jala el agua: arrastra el papel a la orilla derecha.", dedoPapel(papel.x, papel.y, papel.z)];
    const k = cel.despegada ? "llave" : "sal";
    return [`Lleva el gotero ${k === "sal" ? "del agua con sal" : "del agua de la llave"} a la orilla izquierda del vidrio.`, bulboDe(k)];
  }
  let ultimoPct = "";
  function textos() {
    const [que, donde] = ahora(), conDicho = dicho && reloj() < dichoHasta, f = central.fis;
    PAN.di(conDicho ? dicho : que); PAN.senala($("pasos").hidden && !document.getElementById("misterio") ? donde : null);
    if (!UNIDAD) { const b = $("b-guardar"); b.hidden = !f.despegada; b.classList.toggle("principal", f.recuperada); }
    avisarUnidad(f); alPasar(f);
    const pct = `${porciento(f.V)} %`;
    if (pct !== ultimoPct) { $("pct").textContent = pct; ultimoPct = pct; }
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
  if (!UNIDAD) {
    $("b-cuaderno").addEventListener("click", proteger(() => C.abrir(), "cuaderno"));
    $("b-guardar").addEventListener("click", proteger(async () => { if (await guardarPagina(null)) decir("Guardada en tu cuaderno.", 2.5); }, "guardar"));
  }

  // ---------------------------------------------------------------- Tlamatini: predice, prueba y compara, con los pasos de Guíame
  const GUIA = crearGuiame({ listo: "", pasos: T.conPasos([
    { id: "sal", titulo: "Agua con sal", texto: "", hecho: (s) => s.despegada },
    { id: "llave", titulo: "Agua de la llave", texto: "", hecho: (s) => s.recuperada }]) });
  const SUBE = crearSubida({ ocular, tarjeta: $("pasos"), sinAnimar: () => ajustes.movimientoReducido() }), comparadas = new Set(), BARRA = /** @type {HTMLElement} */ (document.querySelector(".barra"));
  new ResizeObserver(() => document.body.style.setProperty("--alto-barra", BARRA.offsetHeight + "px")).observe(BARRA);      // cambia al girar el cel o cambiar de letra
  // la tarjeta solo sale para predecir y comparar, nunca con una pieza en la mano; mientras se practica, la guía es la pista
  const verTarjeta = () => {
    const x = GUIA.G.activa ? GUIA.pasos[GUIA.G.paso] : null, oculta = !(x && (x.pide || x.acciones)) || !!arrastre;
    if ($("pasos").hidden !== oculta) $("pasos").hidden = oculta;
    const compara = !oculta && !!x.acciones; if (compara !== document.body.classList.contains("compara")) { document.body.classList.toggle("compara", compara); }
    if (!oculta && x.acciones && !comparadas.has(GUIA.G.paso)) { comparadas.add(GUIA.G.paso); SUBE.pide(); }   // compara: que se vea de qué habla
  };
  function evaluarGuia() { const f = central.fis; GUIA.evaluar({ V: f.V, minimo: f.minV, despegada: f.despegada, recuperada: f.recuperada }); $("paso-texto").dataset.largo = $("paso-texto").textContent.length > 90 ? "si" : ""; verTarjeta(); }
  function empezarGuia() { comparadas.clear(); GUIA.reiniciar(true); evaluarGuia(); }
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
    charco: porta.tamano(), caidas, manchas, usados,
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
  const vigia = new ResizeObserver(proteger(() => {
    if (!alternativos.open) document.body.style.setProperty("--alto-trabajo", trabajo.offsetHeight + "px");
    medirOcular(); piel.medir();
    if (listoEn) { pintarOcular(); piel.pintar(estadoEscena()); }   // este aviso llega después de pintar: sin esto, el cuadro saldría vacío
  }, "medir"));
  vigia.observe(document.body); vigia.observe($("escena"));   // en PC, «Con botones» achica la mesa sin cambiar el tamaño de la página
  medirOcular(); piel.medir();
  requestAnimationFrame(cuadro);
  listo = true;
  if (conGuia) empezarGuia();

  // gancho de las pruebas (pruebas/probar-look-dev.mjs): estado y dónde poner el dedo, en px de la página
  /** @type {any} */ (window).__sub = {
    C, T, GUIA, MANO, MUNDO, RUEDA, SUBE,
    listo: () => listo && entrada >= 1 && piel.lista(),
    completo: () => listo && entrada >= 1 && (piel.completa ? piel.completa() : piel.lista()),
    peorCaso: (si) => { peorCaso = !!si; },
    estado: () => ({ V: central.fis.V, pct: porciento(central.fis.V), pctMin: porciento(central.fis.minV), despegada: central.fis.despegada, recuperada: central.fis.recuperada,
      minV: central.fis.minV, gotas: porta.gotas, charco: porta.charco, papel: { ...porta.papel, enPila: papel.enPila }, frente: porta.frente(), cFuera: porta.en(0),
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
