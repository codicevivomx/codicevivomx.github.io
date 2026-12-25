// Las «manos» del sub-simulador «Paramecio» (técnica C, interfaz «propuesta»): gestos, práctica, cuaderno, controles
// alternativos, textos y el gancho de las pruebas. El cerebro es paramecio.js, el ocular lo pinta ocular.js y la mesa
// es la piel de renders de la célula (../sub-celula-vegetal/c/piel.js) con las capas de aquí (capas/, escena.json).
// Los motores: Maitl lleva los goteros, el papel y las perillas (mesa-maitl.js, tacto.json); Ollin, el agua que entra y las vacuolas
// (ollin-osmosis.js); Tlamatini, el misterio y las predicciones (datos.js); Amatl, el cuaderno; Caquiztli, el sonido.
//
// Milímetros de la escena de Blender para la mesa (origen: centro del cubreobjetos; +x derecha, −y hacia el alumno) y
// micrómetros de la muestra para el ocular (ocular.js).
//
// Gestos (lección 14):
//   - carro: dos perillas a la izquierda del ocular. La de arriba se arrastra hacia arriba o abajo (aleja o acerca la
//     laminilla); la de abajo, de lado (la lleva a la izquierda o a la derecha). 4 µm por pixel. La imagen va al
//     revés que la laminilla: el paramecio se alcanza arrastrando hacia donde se ve. Si se sale del campo no regresa solo.
//     En la mesa la laminilla se mueve lo mismo (a escala: 1.8 mm a cada lado como mucho) y la vista se acerca a ella
//     mientras se giran las perillas.
//   - metilcelulosa: en agua sola el paramecio nada a su rapidez real y no se le puede seguir; primero hay que
//     frenarlo con gotas de metilcelulosa (mismo gesto de gotero y papel).
//   - gotero y papel filtro: como en la célula (dedo quieto = apretar el bulbo; el papel jala desde la orilla derecha).
//     Cada frasco tiene su gotero (uno solo para todos los contaminaría): se toma el del frasco que se quiere y al
//     soltarlo regresa al suyo.
//   - micrométrico: la rueda a la derecha del ocular.
//   - tocar una parte del paramecio dice su nombre, a un lado y con una línea que la sigue (comun/etiqueta.js). Nada
//     se deshace con un toque.
import { instalarAvisos, proteger } from "../kit/aviso-error.js";
import { contexto2d } from "../kit/lienzo-seguro.js";
import { laminilla } from "../kit/ollin/laminilla.js";
import { crearPortaOllin, ANCHO_MM } from "../sub-celula-vegetal/comun/porta-ollin.js";
import { PARAM, LIQUIDOS, azar, crearParamecio, pasoParamecio } from "./paramecio.js";
import { CAMPO_40X, crearFondo, pintarCampo, reduccionPorFoco, parteEn, puntoDe, alCuerpo, delCuerpo } from "./ocular.js";
import { crearEtiqueta } from "../sub-celula-vegetal/comun/etiqueta.js";
import { barra, pie, lado, conectar } from "../sub-celula-vegetal/comun/pantalla.js";
import { sonidoDeMesa } from "../sub-celula-vegetal/comun/suena.js";
import { crearMesaMano } from "../sub-celula-vegetal/comun/mesa-maitl.js";
import { osmosis } from "../kit/ollin/osmosis.js";
import { crearMundo, DT_MS } from "../kit/ollin/nucleo.js";
import { leerTacto } from "../kit/tacto.js";
import { crearControles, limitarVibracion, VIBRA } from "../kit/maitl-controles.js";
import { vibrar } from "../kit/sonido.js";
import { crearGuiame, crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { TLAMATINI, CUADERNO } from "./datos.js";
import TACTO from "./tacto.json" with { type: "json" };

export const NIVELES = ["ligera", "alta", "deluxe"];
const Z_LLEVAR = 14, Z_PAPEL = 1.3, LARGO_GOTERO = 82, BULBO_Z = 70, LARGO_PAPEL = 40;
const ORILLA_IZQ = -ANCHO_MM / 2, ORILLA_DER = ANCHO_MM / 2;
const OTRA_GOTA_S = 1.6;                                // con el dedo quieto cae una gota; si se queda, otra después de este rato
const UM_POR_PX = 4;                                       // lo que avanza el carro por pixel de perilla
const NOMBRE = { metil: "metilcelulosa", levadura: "levadura teñida", sal: "agua con sal", destilada: "agua destilada" };

const HTML = `${barra("Paramecio")}
<main class="trabajo">
  <section class="ocular-caja con-carro ax" data-tema="oscuro">
    <div class="al-lado carro">
      <div id="carro-y" class="perilla" role="slider" tabindex="0" aria-label="Perilla del carro: aleja o acerca la laminilla" aria-valuemin="-100" aria-valuemax="100"><i></i></div>
      <div id="carro-x" class="perilla perilla-x" role="slider" tabindex="0" aria-label="Perilla del carro: lleva la laminilla a la izquierda o a la derecha" aria-valuemin="-100" aria-valuemax="100"><i></i></div>
      <span class="rotulo">Mover</span>
    </div>
    <div class="ocular-marco">
      <canvas id="ocular" aria-label="Lo que se ve por el ocular: paramecios en agua de charco"></canvas>
      <i id="etiqueta-linea" class="etiqueta-linea" hidden></i>
      <div id="etiqueta" class="etiqueta" hidden></div>
    </div>
    ${lado("Enfoque", '<span>Latidos</span> <b id="pct"></b> <small>por min,<br>simulado</small>')}
  </section>
  <section id="escena" class="escena" aria-label="La mesa: el microscopio con la laminilla de agua de charco, el gotero, los cuatro frascos, el tarro del charco y el papel filtro"></section>
</main>
${pie([["carro-izq", "Mover a la izquierda"], ["carro-der", "Mover a la derecha"], ["carro-lejos", "Alejar"], ["carro-cerca", "Acercar"], ["cargar-metil", "Metilcelulosa"], ["cargar-levadura", "Levadura teñida"],
  ["cargar-destilada", "Agua destilada"], ["cargar-sal", "Agua con sal"], ["gota", "Echar una gota"], ["papel", "Papel: poner o quitar"], ["foco-arriba", "Enfocar arriba"], ["foco-abajo", "Enfocar abajo"]])}
<section id="pasos" class="superficie" aria-live="polite" hidden>
  <p id="paso-num" class="guia-num"></p>
  <p id="paso-texto"></p>
  <div id="paso-acciones"></div>
  <span id="pasos-barra-txt" hidden></span><i id="pasos-relleno" hidden></i><span id="pasos-pastilla" hidden></span>
</section>`;

const $ = (id) => /** @type {any} */ (document.getElementById(id));
const reloj = () => performance.now() / 1000;
const suave = (x) => x * x * (3 - 2 * x);
const entre = (a, x, b) => Math.max(a, Math.min(b, x));
const redondo = (x) => (x == null ? null : Math.round(x));  // el MISMO número en la pantalla y en el cuaderno

export async function iniciar(piel) {
  instalarAvisos("sub-paramecio");
  document.body.insertAdjacentHTML("afterbegin", HTML);
  const q = new URLSearchParams(location.search);
  document.body.dataset.pieza = "paramecio";
  const BLANDO = q.get("blando") !== "0";
  const debil = (navigator.hardwareConcurrency || 8) <= 4 || (/** @type {any} */ (navigator).deviceMemory || 8) <= 4;
  let calidad = q.get("calidad") || (() => { try { return localStorage.getItem("cv-sub-calidad"); } catch { return null; } })() || (debil ? "ligera" : "alta");
  if (!NIVELES.includes(calidad)) calidad = "alta";
  const SO = sonidoDeMesa();
  const PAN = conectar({ nivel: calidad, alSonar: () => SO.suena("tabla.anota"), alNivel: proteger((n) => {
    calidad = n;
    try { localStorage.setItem("cv-sub-calidad", calidad); } catch { /* sin almacenamiento */ }
    medirOcular(); piel.nivel(calidad);
  }, "calidad") });

  // el misterio sale desde que se abre, mientras cargan los renders
  const T = crearTlamatini(TLAMATINI.tlamatini, { cambio: () => evaluarGuia(), alGuardar: (rr) => guardarPagina(rr) });
  let conGuia = false;
  T.misterio({ alInvestigar: () => { conGuia = true; if (listo) empezarGuia(); } });

  // ---------------------------------------------------------------- estado
  // «nada se repite igual»: cada vez nadan distinto (?semilla=N lo fija, para comparar capturas)
  const semilla = Number(q.get("semilla")) || (Date.now() % 1e9);
  const r = azar(semilla);
  const paramecios = [crearParamecio(r, 40, -20)];
  for (let i = 0; i < 4; i++) paramecios.push(crearParamecio(r, (r() * 2 - 1) * PARAM.zonaX * 0.85, (r() * 2 - 1) * PARAM.zonaY * 0.85));
  paramecios[0].ang = 0.5; paramecios[0].v = 0.8;
  const fondo = crearFondo();
  // Ollin: a cada paramecio le entra agua según lo que tenga afuera y la sacan sus dos vacuolas. Aquí solo se dice qué agua lo rodea.
  const MUNDO = crearMundo({ modulos: [laminilla, osmosis], calibracion: {}, semilla: 1 }), DT_S = DT_MS / 1000, VAC = (i, k) => `p${i}_${k ? "atras" : "adelante"}`;
  const porta = crearPortaOllin(MUNDO, { montaje: "charco", agua: "charco", empuja: "destilada" });   // las gotas, el papel y qué agua llegó a cada lugar
  const salEn = (x) => porta.en(x), levaduraEn = (x) => porta.en(x, "levadura"), metilEn = (x) => porta.en(x, "metilcelulosa");
  let falta = 0;
  paramecios.forEach((p, i) => p.vac.forEach((v, k) => MUNDO.vacuola(VAC(i, k), { tipo: "paramecio", lleno: v.lleno, c_fuera: PARAM.cCharco })));
  /** avanza el agua; en p.latio queda si la vacuola de adelante latió en este cuadro */
  function osmosisDe(dt) {
    falta += dt; const n = Math.floor(falta / DT_S + 1e-9); falta -= n * DT_S;
    if (n) { paramecios.forEach((p, i) => { const c = salEn(p.x); for (const k of [0, 1]) MUNDO.vacuola(VAC(i, k), { c_fuera: c }); }); MUNDO.darPasos(n); porta.leer(); flujo = porta.corre; }
    paramecios.forEach((p, i) => { p.latio = false; for (const k of [0, 1]) {
      const v = MUNDO.ver(VAC(i, k)), w = p.vac[k];      // entre un paso y otro sigue al mismo ritmo, para que no se vea a brincos
      w.sistole = v.sistole > 0 ? Math.max(0.001, v.sistole - falta / PARAM.sistole) : 0; w.lleno = v.sistole > 0 ? 1 : Math.min(1, v.lleno + v.flujo_1_s * falta);
      if (!k && v.latidos !== p.latidos) { p.latidos = v.latidos; p.periodo = v.periodo_s; p.latio = true; } } });
  }
  const o = { x: 0, y: 0 };                                // punto de la muestra bajo el objetivo (µm): lo mueve el carro
  let foco = 0.5, entrada = 0, flujo = 0, t = 0, listo = false, peorCaso = false;
  let acerca = 0, quiereCerca = false, carroHasta = 0;   // carroHasta: la mesa sigue de cerca hasta entonces (se giró el carro)
  const tocadas = new Set(), manchas = [], caidas = [];
  let usados = 0, arrastre = null;
  // lo que el alumno ha logrado y medido
  let visto = null, tVisto = 0, tPerdido = 0, ultimoLatido = null, lpm = null;
  const medida = { charco: null, diluida: null, sal: null }, logro = { seguido: false };
  let aguaLatido = null, comidasVistas = 0;

  await piel.montar($("escena"), calidad);
  const N = piel.nodos, TIPOS = piel.datos.frascos;
  const FRASCO = Object.fromEntries(TIPOS.map((k) => [k, N["sub_frasco_" + k]]));
  const reposo = (cual) => ({ x: FRASCO[cual][0], y: FRASCO[cual][1], z: FRASCO[cual][2] + 6 });
  const PILA = { x: N.sub_papel[0], y: N.sub_papel[1], z: N.sub_papel[2] }, USADOS = N.sub_papel_usados;
  const gotero = { ...reposo(TIPOS[0]), tipo: TIPOS[0], gotas: 10, enFrasco: TIPOS[0], apretando: false, ultima: 0 };
  const papel = { ...PILA, enPila: true, puesto: false };
  // Maitl: la mano que lleva los goteros y el papel, y las tres perillas
  const TAC = leerTacto(TACTO), vibra = limitarVibracion(vibrar), idGotero = (k = gotero.tipo) => "gotero_" + k;
  let otraTira = false;
  const MANO = crearMesaMano({ T: TAC, tipos: TIPOS, usados: [USADOS[0] - 6, USADOS[1] + 34, USADOS[2] + 0.3], orilla: () => ({ x: ORILLA_DER - o.x / 1000, y: -1 + o.y / 1000 }), zLlevar: Z_LLEVAR, zPapel: Z_PAPEL, avisos: {
    alAsentar: (id) => { SO.suena("gotero.asienta"); vibra(VIBRA.muesca); if (id === idGotero()) { if (gotero.gotas < 10 && !boton) decir(`Gotero lleno de ${NOMBRE[gotero.tipo]}.`, 2.2); gotero.gotas = 10; } },
    alPoner: (_, lugar) => { if (lugar === "usados") otraTira = true; },
  } });
  // dónde está cada pieza lo dice Maitl
  function ubicar() {
    if (otraTira && !MANO.enMano) { otraTira = false; usados++; porta.otraTira(); MANO.otraTira(); }
    Object.assign(gotero, MANO.ver(idGotero())); gotero.enFrasco = MANO.enFrasco(idGotero()) ? gotero.tipo : null;
    Object.assign(papel, MANO.ver("papel")); papel.enPila = MANO.enPila();
  }

  // ---------------------------------------------------------------- geometría de la mesa (mm), como en la célula
  // El carro mueve la laminilla sobre la platina. «o» es el punto de la muestra bajo el objetivo (µm; x a la derecha,
  // y hacia el alumno): si la laminilla va a la derecha, bajo el objetivo queda un punto más a la izquierda. En mm de
  // la mesa (y hacia el fondo) la laminilla está corrida (−o.x, +o.y) / 1000.
  const lamX = () => -o.x / 1000, lamY = () => o.y / 1000;
  const alturaEn = (x0, y0) => { const x = x0 - lamX(), y = y0 - lamY(); return Math.abs(x) <= 11 && Math.abs(y) <= 11 ? 1.2 : Math.abs(x) <= 37.5 && Math.abs(y) <= 12.5 ? 1 : x0 >= -65 && x0 <= 65 && y0 >= -72 && y0 <= 60 ? -0.2 : N.sub_mesa[2]; };
  const enOrilla = (x0, y0) => { const x = x0 - lamX(), y = y0 - lamY(); return x > ORILLA_IZQ - 7 && x < ORILLA_IZQ + 3 && Math.abs(y) < 12; };
  const papelToca = () => { const x = papel.x - lamX(), y = papel.y - lamY(); return !papel.enPila && x > ORILLA_DER - 4 && x < ORILLA_DER + 8 && Math.abs(y) < 12 && Math.abs(papel.z - Z_PAPEL) < 0.5; };
  const enPlatina = (ob, m) => Math.abs(ob.x) < 58 + m && Math.abs(ob.y) < 50 + m;
  const LLEV = piel.datos.goteroLlevado || [0, 0, BULBO_Z], DERECHO = [0, 0, BULBO_Z], PD = piel.datos.papelDir || [1, 0];
  const eje = (ob) => (ob !== gotero || gotero.enFrasco ? DERECHO : LLEV);
  const bulbo = (ob = gotero) => { const b = eje(ob); return piel.aPantalla(ob.x + b[0], ob.y + b[1], ob.z + b[2]); };
  const sobreFrasco = () => {                             // el frasco más cercano al bulbo, visto en la pantalla
    const b = bulbo(), d = (k) => { const p = bulbo(reposo(k)); return Math.hypot(b.x - p.x, b.y - p.y); };
    const k = TIPOS.reduce((a, c) => (d(c) < d(a) ? c : a));
    return d(k) < 34 ? k : null;
  };
  // el gotero con el que se trabaja: el que se traía termina en su frasco (cada uno se llena al volver al suyo)
  function elegir(cual) {
    if (gotero.tipo === cual) return;
    if (MANO.enMano === idGotero()) MANO.terminar();
    Object.assign(gotero, { tipo: cual, gotas: 10, apretando: false }); ubicar();
  }
  const aguaJunto = (c) => (c > 0.3 ? "sal" : c < 0.1 ? "diluida" : Math.abs(c - PARAM.cCharco) < 0.05 ? "charco" : null);

  // ---------------------------------------------------------------- física (cada cuadro)
  function paso(dt) {
    t += dt;
    if (!document.getElementById("misterio")) entrada = Math.min(1, entrada + dt / 1.6);   // el cambio de objetivo se ve al cerrar el misterio
    const tocaba = papel.puesto;
    papel.puesto = papelToca();
    if (papel.puesto && !tocaba) { SO.suena("tira.sale"); vibra(VIBRA.muesca); }           // el agua lo pega a la orilla: se siente
    porta.ponPapel(papel.puesto);
    osmosisDe(dt);
    if (porta.papel.mojado > 0) MANO.mojar();
    MANO.paso(dt); RUEDA.paso(dt); pintarRuedas(); ubicar(); botones(dt);
    // el que se sigue: el más cercano al centro del campo, mientras quepa casi entero
    let cerca = null, dMin = CAMPO_40X * 0.36;
    for (const p of paramecios) { const d = Math.hypot(p.x - o.x, p.y - o.y); if (d < dMin) { dMin = d; cerca = p; } }
    if (entrada < 1) cerca = null;
    if (cerca !== visto) {
      if (!cerca) tPerdido += dt;
      if (cerca || tPerdido > 1) { visto = cerca; tVisto = 0; tPerdido = 0; ultimoLatido = null; if (!cerca) lpm = null; }
    } else if (visto) { tVisto += dt; tPerdido = 0; if (tVisto >= 8) logro.seguido = true; }
    for (const p of paramecios) {
      const comio = p.comio, latio = p.latio; pasoParamecio(p, salEn(p.x), levaduraEn(p.x), dt, r, metilEn(p.x), true);
      if (p !== visto) continue;                           // solo cuenta lo que el alumno ve
      if (p.comio > comio) comidasVistas++;
      if (latio) {                                         // dos latidos seguidos sin perderlo
        const agua = aguaJunto(salEn(p.x));
        if (ultimoLatido != null) {
          lpm = 60 / (t - ultimoLatido);
          if (agua && agua === aguaLatido && logro.seguido) { medida[agua] = redondo(lpm); vibra(VIBRA.muesca); }   // y los dos en la misma agua (si iba cambiando, no se apunta)
        }
        ultimoLatido = t; aguaLatido = agua;
      }
    }
    const real = reloj();
    if (arrastre?.que === "gotero" && !sobreFrasco()) {
      if (acerca > 0 && acerca < 1) arrastre.movio = real;
      const quieto = real - arrastre.movio > 0.35;
      if (quieto && !gotero.apretando) { gotero.apretando = true; gotero.ultima = real - OTRA_GOTA_S; }
      if (!quieto) gotero.apretando = false;
      if (gotero.apretando && real - gotero.ultima >= OTRA_GOTA_S) { gotero.ultima = real; soltarGota(); }
    } else if (!boton) gotero.apretando = false;
    for (let i = caidas.length - 1; i >= 0; i--) {
      const g = caidas[i]; g.vz += 2400 * dt; g.z -= g.vz * dt;
      if (g.z <= g.hasta) {
        caidas.splice(i, 1); SO.suena("gota.cae");
        if (g.orilla) porta.gota(LIQUIDOS[g.tipo]); else { manchas.push({ x: g.x, y: g.y, z: g.hasta, r: 2.2 + Math.random() * 0.8 }); if (manchas.length > 24) manchas.shift(); }
      }
    }
    const a = arrastre;
    if (a?.que === "gotero") quiereCerca = enPlatina(gotero, quiereCerca ? 14 : 0);
    else if (a?.que === "papel") quiereCerca = porta.papel.mojado < 1 && enPlatina(papel, quiereCerca ? 14 : 0);
    else quiereCerca = real < carroHasta;                  // al girar el carro la mesa se acerca a la laminilla: ahí se ve que se mueve
    acerca += ((quiereCerca ? 1 : 0) - acerca) * (1 - Math.exp(-dt * 7));
    if (Math.abs(acerca - (quiereCerca ? 1 : 0)) < 0.002) acerca = quiereCerca ? 1 : 0;
    if (a && (a.que === "gotero" || a.que === "papel") && a.ultimo) seguir(a);
  }
  function soltarGota() {
    if (gotero.gotas <= 0) { decir("Gotero vacío: suéltalo y se llena solo."); return; }
    gotero.gotas--;
    const orilla = enOrilla(gotero.x, gotero.y);
    caidas.push({ x: orilla ? ORILLA_IZQ - 0.6 + lamX() : gotero.x, y: orilla ? entre(-8, gotero.y - lamY(), 8) + lamY() : gotero.y, z: gotero.z, vz: 0, hasta: alturaEn(gotero.x, gotero.y), orilla, tipo: gotero.tipo });
  }
  const comidas = () => comidasVistas;                    // vacuolas de alimento que el alumno vio formarse

  // ---------------------------------------------------------------- ocular
  const ocular = $("ocular"), octx = contexto2d(ocular, BLANDO);
  let D = 0, dprO = 1, capa = null, ocularHecho = 0;
  function medirOcular() {
    const rc = ocular.getBoundingClientRect();
    D = Math.max(1, Math.round(rc.width));
    dprO = Math.min(window.devicePixelRatio || 1, calidad === "ligera" ? Math.min(1, 240 / D) : calidad === "alta" ? 2 : 3);
    const lado = Math.round(D * dprO);
    if (ocular.width !== lado) { ocular.width = ocular.height = lado; ocularHecho = 0; }
  }
  const campoAhora = () => CAMPO_40X / (entrada < 1 ? Math.pow(4, 1 - suave(entrada)) : 1);
  function pintarOcular() {
    // lo vivo se repinta 30 veces por segundo (15 en ligera): copiar el lienzo a la pantalla es lo que más cuesta (lección 4)
    const ahora = reloj();
    if (ahora - ocularHecho < (calidad === "ligera" ? 1 / 15 : 1 / 30)) return;
    ocularHecho = ahora;
    const red = reduccionPorFoco(foco), L = ocular.width, lado = Math.max(8, Math.round(L / red));
    const directo = red === 1;                             // enfocado: se pinta derecho en el lienzo
    let g = octx;
    if (!directo) { if (!capa) capa = document.createElement("canvas"); if (capa.width !== lado) capa.width = capa.height = lado; g = contexto2d(capa, BLANDO); }
    g.setTransform((directo ? L : lado) / D, 0, 0, (directo ? L : lado) / D, 0, 0); g.clearRect(0, 0, D, D);
    pintarCampo(g, { R: D / 2, campo: campoAhora(), o, paramecios, fondo, levadura: levaduraEn(o.x), flujo: flujo * 1000, nivel: calidad, t });
    if (!directo) { octx.setTransform(1, 0, 0, 1, 0, 0); octx.clearRect(0, 0, L, L); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = calidad === "ligera" ? "low" : "high"; octx.drawImage(capa, 0, 0, L, L); }
  }
  // muestra (µm) ↔ pantalla del ocular (px de la página); la imagen va invertida
  const muestraAPagina = (x, y) => { const rc = ocular.getBoundingClientRect(), s = rc.width / CAMPO_40X; return { x: rc.left + rc.width / 2 - (x - o.x) * s, y: rc.top + rc.height / 2 - (y - o.y) * s }; };
  ocular.addEventListener("pointerup", proteger((e) => {
    if (entrada < 1) return;
    const rc = ocular.getBoundingClientRect(), s = rc.width / CAMPO_40X, dx = e.clientX - rc.left - rc.width / 2, dy = e.clientY - rc.top - rc.height / 2;
    if (dx * dx + dy * dy > (rc.width / 2) ** 2) return;
    const mx = o.x - dx / s, my = o.y - dy / s, p = parteEn(paramecios, mx, my);
    if (!p) return;
    tocadas.add(p.texto);
    // la etiqueta sigue a la parte (el punto tocado, en el marco del cuerpo) y va a un lado del paramecio, fuera de
    // sus cilios, del lado que da al centro del campo; si la parte sale del campo, se quita
    const q = p.paramecio, [bx, by] = alCuerpo(q, mx, my), fuera = q.largo * PARAM.ancho / PARAM.largo / 2 + 26;
    let lado = null;                                       // hacia dónde quedó, respecto al cuerpo (para no brincar de lado a cada rato)
    etiqueta.poner(p.texto, () => {
      const A = delCuerpo(q, bx, by);
      if (Math.hypot(A.x - o.x, A.y - o.y) > CAMPO_40X / 2) return null;
      const B = [fuera, -fuera].map((k) => delCuerpo(q, bx, k)), d = B.map((b) => Math.hypot(b.x - o.x, b.y - o.y));
      let i = d[0] <= d[1] ? 0 : 1;
      if (lado) { const j = Math.hypot(B[0].x - q.x - lado.x, B[0].y - q.y - lado.y) <= Math.hypot(B[1].x - q.x - lado.x, B[1].y - q.y - lado.y) ? 0 : 1; if (d[j] <= d[1 - j] + 30) i = j; }
      lado = { x: B[i].x - q.x, y: B[i].y - q.y };
      return { a: muestraAPagina(A.x, A.y), b: muestraAPagina(B[i].x, B[i].y) };
    });
  }, "tocar el ocular"));
  const etiqueta = crearEtiqueta($("etiqueta"), $("etiqueta-linea"));

  // ruedas: micrométrico y las dos perillas del carro
  function rueda(el, eje_, id, porPx, alTeclear) {
    let giro = null;
    el.addEventListener("pointerdown", proteger((e) => { if (giro) return; giro = { id: e.pointerId, x: e.clientX, y: e.clientY }; RUEDA.tomar(id); try { el.setPointerCapture(e.pointerId); } catch { /* sin captura */ } e.preventDefault(); }, "perilla"));
    el.addEventListener("pointermove", proteger((e) => { if (!giro || e.pointerId !== giro.id) return; const d = eje_ === "x" ? e.clientX - giro.x : e.clientY - giro.y; giro.x = e.clientX; giro.y = e.clientY; RUEDA.empujar(id, d * porPx); if (id !== "enfoque" && d) carroHasta = reloj() + 1.2; }, "perilla"));
    const suelta = (e) => { if (giro && e.pointerId === giro.id) { giro = null; RUEDA.soltar(id); } };
    el.addEventListener("pointerup", suelta); el.addEventListener("pointercancel", suelta);
    el.addEventListener("keydown", proteger((e) => { const k = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[e.key]; if (!k) return; alTeclear(k); e.preventDefault(); }, "perilla"));
  }
  const perilla = $("perilla"), carroX = $("carro-x"), carroY = $("carro-y");
  const LIM_X = PARAM.zonaX + 300, LIM_Y = PARAM.zonaY + 300;   // los mismos topes de tacto.json (µm)
  const RUEDA = crearControles(TAC.controles, { alTope: () => vibra(VIBRA.tope), alCambiar: (id, v) => { if (id === "enfoque") foco = v; else llevarLaminilla(id === "carro_x" ? -v : o.x, id === "carro_y" ? -v : o.y); } });
  // en su tope cada perilla cede un poco contra el dedo y regresa
  let ruedasPintadas = "";
  function pintarRuedas() {
    const ced = (id) => RUEDA.estado(id).cede * 7, g = [foco * 220 + ced("enfoque"), -o.x / UM_POR_PX + ced("carro_x"), -o.y / UM_POR_PX + ced("carro_y")].map((v) => v.toFixed(1)), k = g.join("|");
    if (k === ruedasPintadas) return; ruedasPintadas = k;
    [[perilla, foco], [carroX, -o.x / LIM_X], [carroY, -o.y / LIM_Y]].forEach(([el, v], i) => { el.style.setProperty("--giro", g[i] + "px"); el.setAttribute("aria-valuenow", String(Math.round(v * 100))); });
  }
  const ponerFoco = (f) => { RUEDA.poner("enfoque", entre(0, f, 1)); pintarRuedas(); };
  // la laminilla va con el dedo; lo que queda bajo el objetivo, al revés (por eso la imagen se mueve al contrario)
  function llevarLaminilla(x, y) {
    const x0 = lamX(), y0 = lamY(); o.x = x; o.y = y;
    MANO.lleva(lamX() - x0, lamY() - y0);                  // el papel que toca el cubreobjetos va con la laminilla
  }
  // teclado y botones: las mismas perillas, por pasos
  function moverCarro(dxPx, dyPx) {
    if (dxPx) RUEDA.poner("carro_x", -o.x + dxPx * UM_POR_PX); if (dyPx) RUEDA.poner("carro_y", -o.y + dyPx * UM_POR_PX);
    carroHasta = reloj() + 1.2; pintarRuedas();
  }
  rueda(perilla, "y", "enfoque", 1 / 260, (k) => ponerFoco(foco + k * 0.05));
  rueda(carroX, "x", "carro_x", UM_POR_PX, (k) => moverCarro(k * 10, 0));
  rueda(carroY, "y", "carro_y", UM_POR_PX, (k) => moverCarro(0, k * 10));
  ponerFoco(0.5);

  // ---------------------------------------------------------------- tocar la mesa (como en la célula)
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
  function seguir(a) {
    if (a.que === "gotero") {
      const w = piel.aPlano(a.ultimo.x, a.ultimo.y, Z_LLEVAR + LLEV[2]);
      if (a.pantalla && Math.hypot(a.ultimo.x - a.pantalla.x, a.ultimo.y - a.pantalla.y) > 2.5) { a.movio = reloj(); a.pantalla = { ...a.ultimo }; }
      MANO.llevar(entre(-260, w.x + a.ox - LLEV[0], 260), entre(-420, w.y + a.oy - LLEV[1], 160));
    } else {
      const w = piel.aPlano(a.ultimo.x, a.ultimo.y, Z_PAPEL);
      let nx = entre(-260, w.x + a.ox, 260), ny = entre(-420, w.y + a.oy, 160); const x = nx - lamX(), y = ny - lamY();
      a.orilla = porta.papel.mojado < 1 && x > ORILLA_DER - 4 && x < ORILLA_DER + 8 && Math.abs(y) < 12;
      if (a.orilla) { a.enY = entre(-6, y, 4); nx = ORILLA_DER + 0.2 + lamX(); ny = a.enY + lamY(); }   // la punta se pega a la orilla mojada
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
      const b = bulbo(), c = piel.aPlano(b.x, b.y, Z_LLEVAR + LLEV[2]), d = piel.aPlano(p.x, p.y, Z_LLEVAR + LLEV[2]);
      MANO.tomar(idGotero()); ubicar();
      arrastre.ox = c.x - d.x; arrastre.oy = c.y - d.y; arrastre.ultimo = p; seguir(arrastre);
    } else if (que === "papel") {
      const pp = piel.aPantalla(papel.x, papel.y, papel.z), c = piel.aPlano(pp.x, pp.y, Z_PAPEL), d = piel.aPlano(p.x, p.y, Z_PAPEL);
      arrastre.ox = c.x - d.x; arrastre.oy = c.y - d.y;
      MANO.tomar("papel"); ubicar(); arrastre.ultimo = p; seguir(arrastre);
    }
    try { escena.setPointerCapture(e.pointerId); } catch { /* sin captura */ }
    e.preventDefault();
  }, "tocar la mesa"));
  escena.addEventListener("pointermove", proteger((e) => {
    const a = arrastre; if (!a || e.pointerId !== a.id || a.que === "vacio") return;
    a.ultimo = { x: e.clientX, y: e.clientY }; seguir(a);
  }, "arrastrar"));
  function soltar(e) {
    const a = arrastre; if (!a || e.pointerId !== a.id) return;
    arrastre = null;
    if (a.que === "gotero") { gotero.apretando = false; MANO.regresar(); }   // cada gotero regresa a su frasco
    if (a.que === "papel" && !(papelToca() && MANO.dejar())) { if (a.orilla) alaOrilla(a.enY); else MANO.regresar(); }   // en la orilla se queda; empapado, va con los usados
  }
  const alaOrilla = (y) => MANO.ir(ORILLA_DER + 0.2 + lamX(), y + lamY(), Z_PAPEL, () => { if (!MANO.dejar()) MANO.regresar(); }, 6);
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
    MANO.ir(ORILLA_IZQ - 1 + lamX(), lamY(), Z_LLEVAR, () => { if (boton) boton.ahi = true; });
  }
  function papelConBoton() { const fuera = !papel.enPila; MANO.tomar("papel"); if (fuera) MANO.regresar(); else alaOrilla(-1); }
  const ALT = {
    "carro-izq": () => moverCarro(-15, 0), "carro-der": () => moverCarro(15, 0), "carro-lejos": () => moverCarro(0, -15), "carro-cerca": () => moverCarro(0, 15),
    ...Object.fromEntries(TIPOS.map((k) => ["cargar-" + k, () => { elegir(k); decir(`Tomaste ${NOMBRE[k]}. Echa gotas.`); }])),
    "gota": gotaConBoton,
    "papel": () => { if (!MANO.enMano) papelConBoton(); else if (!cola.includes(papelConBoton)) cola.push(papelConBoton); },   // dos toques seguidos mientras espera no lo ponen y lo quitan
    "foco-arriba": () => ponerFoco(foco - 0.1), "foco-abajo": () => ponerFoco(foco + 0.1),
  };
  for (const b of document.querySelectorAll("[data-hacer]")) b.addEventListener("click", proteger(() => ALT[/** @type {HTMLElement} */ (b).dataset.hacer]?.(), "control alternativo"));

  // ---------------------------------------------------------------- textos
  let dicho = null, dichoHasta = 0;
  function decir(txt, seg = 4) { dicho = txt; dichoHasta = reloj() + seg; }   // lo que se acaba de hacer; luego vuelve la guía
  // qué hacer ahora, en un renglón, y dónde (para la señal en la mesa)
  const bulboDe = (k) => bulbo(k === gotero.tipo ? gotero : reposo(k)), dedoPapel = (x, y, z) => piel.aPantalla(x + 14 * PD[0], y + 14 * PD[1], z);
  // echar algo bajo el cubreobjetos: gotero, gota y papel. La misma maniobra para los cuatro frascos
  function echar(k, orden) {
    const que = arrastre?.que;
    if (papel.puesto && porta.papel.mojado >= 1) return ["El papel ya no jala: quítalo y toma otro.", que ? null : dedoPapel(papel.x, papel.y, papel.z)];
    if (que === "papel") return ["Llévalo a la orilla derecha del vidrio.", papel.puesto ? null : piel.aPantalla(ORILLA_DER + lamX(), -1 + lamY(), Z_PAPEL)];
    if (que === "gotero") return ["Punta en la orilla izquierda. Deja el dedo quieto y cae una gota.", piel.aPantalla(ORILLA_IZQ - 1.5 + lamX(), lamY(), 1)];
    if (flujo > 0) return ["El papel jala el agua. Mira por el ocular.", null];
    if (porta.charco > 0 && !papel.puesto) return ["Jala el agua: arrastra el papel a la orilla derecha.", dedoPapel(papel.x, papel.y, papel.z)];
    return [orden, bulboDe(k)];
  }
  function ahora() {
    if (entrada < 1) return ["Acercando a 40×…", null];
    if (!frenados()) return echar("metil", "Nadan muy rápido. Frénalos: lleva la metilcelulosa a la orilla izquierda.");
    if (!visto) return [asoma() ? "Uno se está saliendo: alcánzalo con las perillas de la izquierda." : "Búscalo con las perillas de la izquierda.", null];
    if (!logro.seguido) return ["Síguelo: arrastra las perillas hacia donde lo ves.", null];
    if (medida.charco == null) return ["No lo pierdas: cuenta cómo late su vacuola de adelante.", null];
    if (comidas() < 3) return echar("levadura", "Dale de comer: levadura teñida en la orilla izquierda.");
    if (medida.diluida == null) return echar("destilada", "¡Ya comió! Ahora agua destilada: ¿late más seguido?");
    if (medida.sal == null) return echar("sal", `Con agua más diluida late ${medida.diluida} veces por minuto. Prueba con sal.`);
    return [`Con sal le entra menos agua y late más despacio: ${medida.sal}. Guárdalo en tu cuaderno.`, null];
  }
  const frenados = () => metilEn(0) >= PARAM.metilFrena * 0.9;   // la metilcelulosa ya llegó al centro del cubreobjetos
  // ¿se ve alguno, aunque sea una punta? El cuerpo, como un tramo de su largo con su medio ancho, contra el círculo del campo.
  // Tiene que entrar un poco (4 % del campo): en la mera orilla el campo está oscuro y una punta ahí no se distingue.
  const asoma = () => paramecios.some((p) => {
    const a = p.largo / 2, c = Math.cos(p.ang), s = Math.sin(p.ang), dx = o.x - p.x, dy = o.y - p.y, u = entre(-a, dx * c + dy * s, a);
    return Math.hypot(dx - u * c, dy - u * s) < CAMPO_40X * 0.46 + p.largo * PARAM.ancho / PARAM.largo / 2;
  });
  let ultimoPct = "";
  function textos() {
    const [que, donde] = ahora();
    PAN.di(dicho && reloj() < dichoHasta ? dicho : que); PAN.senala($("pasos").hidden && !document.getElementById("misterio") ? donde : null); alPasar();
    const b = $("b-guardar"); b.hidden = medida.charco == null; b.classList.toggle("principal", medida.sal != null);
    const pct = lpm == null ? "—" : String(redondo(lpm));
    if (pct !== ultimoPct) { $("pct").textContent = pct; ultimoPct = pct; }
    etiqueta.seguir(reduccionPorFoco(foco) > 2.5);          // se quita sola a los 5 s, al desenfocar o si la parte sale del campo
  }

  // ---------------------------------------------------------------- Amatl: el cuaderno (en este aparato; las páginas de antes las copia él)
  const C = crearCuaderno({ pieza: "sub-paramecio", nombre: "Paramecio", coleccion: CUADERNO.coleccion, aviso: (txt) => decir(txt, 2.5) });
  const veces = (n) => (n == null ? "sin contar todavía" : `${n} por minuto, simulado`);
  const medidas = () => [["Latidos en agua de charco", veces(medida.charco)], ...(medida.diluida != null ? [["En agua destilada", veces(medida.diluida)]] : []), ...(medida.sal != null ? [["En agua con sal", veces(medida.sal)]] : []),
    ["Vacuolas de alimento", String(comidas())], ["Partes que tocaste", [...tocadas].join(", ") || "ninguna"]];
  async function guardarPagina(rr) {
    const pag = await C.guardar({ tipo: "foto", titulo: "Paramecio", imagen: ocular, alt: "Lo que veías por el ocular", datos: [...(rr ? [["Mi predicción", rr.predijiste], ["Lo que pasó", rr.paso || "No se alcanzó a ver"]] : []), ...medidas()] });
    if (pag) SO.suena("tabla.anota");
    return pag;
  }
  $("b-cuaderno").addEventListener("click", proteger(() => C.abrir(), "cuaderno"));
  $("b-guardar").addEventListener("click", proteger(async () => { if (await guardarPagina(null)) decir("Guardada en tu cuaderno.", 2.5); }, "guardar"));

  // ---------------------------------------------------------------- Tlamatini: predice, prueba y compara, con los pasos de Guíame
  const GUIA = crearGuiame({ listo: "", pasos: T.conPasos([
    { id: "conocer", titulo: "Conócelo", texto: "", hecho: (s) => s.charco > 0 && s.comidas >= 3 },
    { id: "destilada", titulo: "Agua destilada", texto: "", hecho: (s) => s.diluida > 0 },
    { id: "sal", titulo: "Agua con sal", texto: "", hecho: (s) => s.sal > 0 }]) });
  // la tarjeta solo sale para predecir y comparar, nunca con una pieza en la mano; mientras se practica, la guía es la pista
  const verTarjeta = () => { const x = GUIA.G.activa ? GUIA.pasos[GUIA.G.paso] : null, oculta = !(x && (x.pide || x.acciones)) || !!arrastre; if ($("pasos").hidden !== oculta) $("pasos").hidden = oculta; };
  function evaluarGuia() { GUIA.evaluar({ charco: medida.charco || 0, diluida: medida.diluida || 0, sal: medida.sal || 0, comidas: comidas() }); $("paso-texto").dataset.largo = $("paso-texto").textContent.length > 90 ? "si" : ""; verTarjeta(); }
  function empezarGuia() { GUIA.reiniciar(true); evaluarGuia(); }
  let cambioAntes = "";
  function alPasar() {                                    // en cada cuadro: solo actúa cuando algo cambió
    if (GUIA.G.activa) verTarjeta();
    const come = comidas() >= 3, k = [medida.charco, medida.diluida, medida.sal, come].join("|");
    if (k === cambioAntes) return;
    cambioAntes = k; evaluarGuia();
    const anota = (id, alt) => C.hallazgo(id, { imagen: ocular, alt, datos: medidas() });
    if (medida.charco != null) anota("late", "El paramecio con su vacuola");
    if (come) anota("come", "El paramecio con sus vacuolas de alimento");
    if (medida.diluida != null && medida.sal != null) anota("regula", "El paramecio en agua con sal");
  }

  // ---------------------------------------------------------------- ciclo
  const estadoEscena = () => ({
    t, acerca, nivel: calidad, peorCaso, llevando: arrastre?.que || null,
    gotero: { x: gotero.x, y: gotero.y, z: gotero.z, apretando: gotero.apretando, lleno: gotero.gotas / 10, enFrasco: gotero.enFrasco, tipo: gotero.tipo },
    papel: { x: papel.x, y: papel.y, z: papel.z, mojado: porta.papel.mojado, enPila: papel.enPila },
    charco: porta.tamano(), caidas, manchas, usados, laminilla: [lamX(), lamY()],
  });
  let antes = performance.now(), listoEn = 0, completoEn = 0;
  const cuadro = proteger((ahora) => {
    const dt = Math.min(0.05, Math.max(0, (ahora - antes) / 1000)); antes = ahora;
    paso(dt); pintarOcular(); piel.pintar(estadoEscena()); textos();
    if (!listoEn && entrada >= 1 && piel.lista()) listoEn = performance.now();           // ya se puede usar
    if (!completoEn && listoEn && piel.completa()) completoEn = performance.now();       // ya llegaron todas las capas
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

  // gancho de las pruebas (pruebas/probar-paramecio.mjs): estado y dónde poner el dedo, en px de la página
  /** @type {any} */ (window).__sub = {
    C, T, GUIA, MANO, MUNDO, RUEDA,
    listo: () => listo && entrada >= 1 && piel.lista(),
    completo: () => listo && entrada >= 1 && piel.completa(),
    peorCaso: (si) => { peorCaso = !!si; },
    estado: () => {
      // cuánto hay que arrastrar cada perilla del carro (px) para centrar al que se sigue (o al más cercano, si se perdió)
      const p = visto || paramecios.reduce((a, b) => (Math.hypot(b.x - o.x, b.y - o.y) < Math.hypot(a.x - o.x, a.y - o.y) ? b : a));
      return { semilla, t, todos: paramecios.map((q) => [q.x, q.y]), visto: !!visto, tVisto, seguido: logro.seguido, lpm: redondo(lpm), medida: { ...medida }, comidas: comidas(), alimento: visto ? visto.alimento.length : 0,
        falta: { x: -(p.x - o.x) / UM_POR_PX, y: -(p.y - o.y) / UM_POR_PX }, carro: { ...o }, gotas: porta.gotas, charco: porta.charco, papel: { ...porta.papel, enPila: papel.enPila },
        frente: porta.frente(), cFuera: salEn(p.x), levadura: levaduraEn(p.x), metil: metilEn(p.x), frenados: frenados(), frenado: p.frenado, asoma: asoma(),
        laminilla: { mm: [lamX(), lamY()], px: piel.aPantalla(lamX(), lamY(), 1) }, ocular: muestraAPagina(0, 0),
        foco, calidad, acerca, cerca: quiereCerca, tocadas: [...tocadas], usados, gotero: { tipo: gotero.tipo, cargadas: gotero.gotas, enFrasco: gotero.enFrasco, apretando: gotero.apretando },
        listoEn, completoEn, piel: piel.estado?.() };
    },
    puntos: () => {
      const rp = perilla.getBoundingClientRect(), rx = carroX.getBoundingClientRect(), ry = carroY.getBoundingClientRect(), e = escena.getBoundingClientRect();
      const dedoPapel = (x, y, z) => piel.aPantalla(x + 14 * PD[0], y + 14 * PD[1], z);
      const parte = (n) => { if (!visto) return null; const m = puntoDe(visto, n); return muestraAPagina(m.x, m.y); };
      return {
        bulbo: bulbo(), ...Object.fromEntries(TIPOS.map((k) => ["frasco_" + k, bulbo(reposo(k))])),
        platina: piel.aPantalla(-20 + LLEV[0], -6 + LLEV[1], Z_LLEVAR + LLEV[2]),
        orilla: piel.aPantalla(ORILLA_IZQ - 1.5 + lamX() + LLEV[0], lamY() + LLEV[1], Z_LLEVAR + LLEV[2]),
        papel: dedoPapel(papel.x, papel.y, papel.z), papelPlatina: dedoPapel(30, -16, Z_PAPEL), papelOrilla: dedoPapel(ORILLA_DER + 0.5 + lamX(), -1 + lamY(), Z_PAPEL), papelFuera: dedoPapel(PILA.x, PILA.y, PILA.z),
        perilla: { x: rp.left + rp.width / 2, y: rp.top + rp.height / 2 }, carroX: { x: rx.left + rx.width / 2, y: rx.top + rx.height / 2 }, carroY: { x: ry.left + ry.width / 2, y: ry.top + ry.height / 2 },
        vacuola: parte("vacuola"), macro: parte("macro"), surco: parte("surco"),
        escena: { x: e.left, y: e.top, w: e.width, h: e.height },
      };
    },
  };
}
