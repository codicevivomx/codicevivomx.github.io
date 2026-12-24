// Las «manos» del sub-simulador «Paramecio» (técnica C, interfaz «propuesta»): gestos, práctica, cuaderno, controles
// alternativos, textos y el gancho de las pruebas. El cerebro es paramecio.js, el ocular lo pinta ocular.js y la mesa
// es la piel de renders de la célula (../sub-celula-vegetal/c/piel.js) con las capas de aquí (capas/, escena.json).
// Los gestos del gotero y del papel son los mismos de la célula (../sub-celula-vegetal/comun/practica.js): hoy están
// repetidos aquí (anotado para Maitl en docs/carriles/B.md, «Pedidos»; no se unifican todavía).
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
import { instalarAvisos, proteger, reportar } from "../kit/aviso-error.js";
import { contexto2d } from "../kit/lienzo-seguro.js";
import { PARAM as AGUA, frente } from "../sub-celula-vegetal/comun/osmosis.js";
import { PARAM, azar, crearPorta, echarGota, pasoAgua, salEn, levaduraEn, metilEn, crearParamecio, pasoParamecio } from "./paramecio.js";
import { CAMPO_40X, crearFondo, pintarCampo, reduccionPorFoco, parteEn, puntoDe, alCuerpo, delCuerpo } from "./ocular.js";
import { crearEtiqueta } from "../sub-celula-vegetal/comun/etiqueta.js";

export const NIVELES = ["ligera", "alta", "deluxe"];
const Z_LLEVAR = 14, Z_PAPEL = 1.3, LARGO_GOTERO = 82, BULBO_Z = 70, LARGO_PAPEL = 40;
const ORILLA_IZQ = -AGUA.anchoMm / 2, ORILLA_DER = AGUA.anchoMm / 2;
const UM_POR_PX = 4;                                       // lo que avanza el carro por pixel de perilla
const NOMBRE = { metil: "metilcelulosa", levadura: "levadura teñida", sal: "agua con sal", destilada: "agua destilada" };

const HTML = /* html */ `
<header class="barra">
  <h1>Paramecio <small>objetivo 40×</small></h1>
  <label class="nivel"><span class="solo-lector">Calidad del dibujo</span>
    <select id="calidad"><option value="ligera">Ligera</option><option value="alta">Alta</option><option value="deluxe">Deluxe</option></select>
  </label>
  <button id="b-cuaderno" type="button">Cuaderno</button>
</header>
<main class="trabajo">
  <section class="ocular-caja con-carro">
    <div class="al-lado carro">
      <div id="carro-y" class="perilla" role="slider" tabindex="0" aria-label="Perilla del carro: aleja o acerca la laminilla" aria-valuemin="-100" aria-valuemax="100"><i></i></div>
      <div id="carro-x" class="perilla perilla-x" role="slider" tabindex="0" aria-label="Perilla del carro: lleva la laminilla a la izquierda o a la derecha" aria-valuemin="-100" aria-valuemax="100"><i></i></div>
      <span class="rotulo">Carro</span>
    </div>
    <div class="ocular-marco">
      <canvas id="ocular" aria-label="Lo que se ve por el ocular: paramecios en agua de charco"></canvas>
      <i id="etiqueta-linea" class="etiqueta-linea" hidden></i>
      <div id="etiqueta" class="etiqueta" hidden></div>
    </div>
    <div class="al-lado">
      <output id="porciento" class="medida" aria-live="off"><span>Latidos<br>por min</span> <b id="pct"></b> <small>simulado</small></output>
      <div id="perilla" class="perilla" role="slider" tabindex="0" aria-label="Micrométrico: enfoque fino" aria-valuemin="0" aria-valuemax="100"><i></i></div>
      <span class="rotulo">Micrométrico</span>
    </div>
  </section>
  <section id="escena" class="escena" aria-label="La mesa: el microscopio con la laminilla de agua de charco, el gotero, los cuatro frascos, el tarro del charco y el papel filtro"></section>
</main>
<footer class="abajo">
  <p id="pista" aria-live="polite">Cargando…</p>
  <p id="lectura" class="lectura"></p>
  <details class="alternativos" id="alternativos">
    <summary>Controles alternativos</summary>
    <div class="mandos">
      <button type="button" data-hacer="carro-izq">Laminilla a la izquierda</button>
      <button type="button" data-hacer="carro-der">Laminilla a la derecha</button>
      <button type="button" data-hacer="carro-lejos">Alejar la laminilla</button>
      <button type="button" data-hacer="carro-cerca">Acercar la laminilla</button>
      <button type="button" data-hacer="cargar-metil">Gotero de metilcelulosa</button>
      <button type="button" data-hacer="cargar-levadura">Gotero de levadura teñida</button>
      <button type="button" data-hacer="cargar-destilada">Gotero del agua destilada</button>
      <button type="button" data-hacer="cargar-sal">Gotero del agua con sal</button>
      <button type="button" data-hacer="gota">Echar una gota en la orilla</button>
      <button type="button" data-hacer="papel">Poner o quitar el papel filtro</button>
      <button type="button" data-hacer="foco-arriba">Enfocar más arriba</button>
      <button type="button" data-hacer="foco-abajo">Enfocar más abajo</button>
    </div>
  </details>
</footer>
<dialog id="cuaderno">
  <h2>Mi cuaderno</h2>
  <p class="suave">Lo que guardas aquí se queda en este aparato.</p>
  <div id="paginas"></div>
  <div class="botones">
    <button id="b-guardar" type="button" class="principal">Guardar esta página</button>
    <button id="b-cerrar" type="button">Cerrar</button>
  </div>
</dialog>`;

const $ = (id) => /** @type {any} */ (document.getElementById(id));
const reloj = () => performance.now() / 1000;
const suave = (x) => x * x * (3 - 2 * x);
const entre = (a, x, b) => Math.max(a, Math.min(b, x));
const redondo = (x) => (x == null ? null : Math.round(x));  // el MISMO número en la pantalla y en el cuaderno

export async function iniciar(piel) {
  instalarAvisos("sub-paramecio");
  document.body.insertAdjacentHTML("afterbegin", HTML);
  const q = new URLSearchParams(location.search);
  const tema = q.get("tema") || "propuesta";               // interfaz «propuesta» (decisión de Gato del 21 dic, a prueba)
  if (["oscuro", "propuesta"].includes(tema)) document.body.dataset.tema = tema;
  document.body.dataset.pieza = "paramecio";
  const BLANDO = q.get("blando") !== "0";
  const debil = (navigator.hardwareConcurrency || 8) <= 4 || (/** @type {any} */ (navigator).deviceMemory || 8) <= 4;
  let calidad = q.get("calidad") || (() => { try { return localStorage.getItem("cv-sub-calidad"); } catch { return null; } })() || (debil ? "ligera" : "alta");
  if (!NIVELES.includes(calidad)) calidad = "alta";
  $("calidad").value = calidad;

  // ---------------------------------------------------------------- estado
  // «nada se repite igual»: cada vez nadan distinto (?semilla=N lo fija, para comparar capturas)
  const semilla = Number(q.get("semilla")) || (Date.now() % 1e9);
  const r = azar(semilla);
  const paramecios = [crearParamecio(r, 40, -20)];
  for (let i = 0; i < 4; i++) paramecios.push(crearParamecio(r, (r() * 2 - 1) * PARAM.zonaX * 0.85, (r() * 2 - 1) * PARAM.zonaY * 0.85));
  paramecios[0].ang = 0.5; paramecios[0].v = 0.8;
  const fondo = crearFondo();
  const porta = crearPorta();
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
  const PILA = { x: N.sub_papel[0], y: N.sub_papel[1], z: N.sub_papel[2] };
  const gotero = { ...reposo(TIPOS[0]), tipo: TIPOS[0], gotas: 10, enFrasco: TIPOS[0], apretando: false, ultima: 0, vuelve: null };
  const papel = { ...PILA, enPila: true, puesto: false };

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
  function alFrasco(cual, animado = true, avisar = true) {
    const a = reposo(cual);
    gotero.vuelve = animado ? { de: { x: gotero.x, y: gotero.y, z: gotero.z }, a, t0: reloj(), cual } : null;
    if (!animado) Object.assign(gotero, a, { enFrasco: cual });
    if (avisar && (gotero.tipo !== cual || gotero.gotas < 10)) decir(`Gotero lleno de ${NOMBRE[cual]}.`, 2.2);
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
  const aguaJunto = (c) => (c > 0.3 ? "sal" : c < 0.1 ? "diluida" : Math.abs(c - PARAM.cCharco) < 0.05 ? "charco" : null);

  // ---------------------------------------------------------------- física (cada cuadro)
  function paso(dt) {
    t += dt;
    entrada = Math.min(1, entrada + dt / 1.6);
    papel.puesto = papelToca();
    porta.papel.puesto = papel.puesto;
    flujo = pasoAgua(porta, dt);
    // el que se sigue: el más cercano al centro del campo, mientras quepa casi entero
    let cerca = null, dMin = CAMPO_40X * 0.36;
    for (const p of paramecios) { const d = Math.hypot(p.x - o.x, p.y - o.y); if (d < dMin) { dMin = d; cerca = p; } }
    if (entrada < 1) cerca = null;
    if (cerca !== visto) {
      if (!cerca) tPerdido += dt;
      if (cerca || tPerdido > 1) { visto = cerca; tVisto = 0; tPerdido = 0; ultimoLatido = null; if (!cerca) lpm = null; }
    } else if (visto) { tVisto += dt; tPerdido = 0; if (tVisto >= 8) logro.seguido = true; }
    for (const p of paramecios) {
      const comio = p.comio, latio = pasoParamecio(p, salEn(porta, p.x), levaduraEn(porta, p.x), dt, r, metilEn(porta, p.x));
      if (p !== visto) continue;                           // solo cuenta lo que el alumno ve
      if (p.comio > comio) comidasVistas++;
      if (latio) {                                         // dos latidos seguidos sin perderlo
        const agua = aguaJunto(salEn(porta, p.x));
        if (ultimoLatido != null) {
          lpm = 60 / (t - ultimoLatido);
          if (agua && agua === aguaLatido && logro.seguido) medida[agua] = redondo(lpm);   // y los dos en la misma agua (si iba cambiando, no se apunta)
        }
        ultimoLatido = t; aguaLatido = agua;
      }
    }
    const real = reloj();
    if (gotero.vuelve) {
      const v = gotero.vuelve, u = Math.min(1, (real - v.t0) / 0.45), e = suave(u);
      gotero.x = v.de.x + (v.a.x - v.de.x) * e; gotero.y = v.de.y + (v.a.y - v.de.y) * e;
      gotero.z = v.de.z + (v.a.z - v.de.z) * e + Math.sin(u * Math.PI) * 18;
      if (u >= 1) { gotero.enFrasco = v.cual; gotero.vuelve = null; }
    }
    if (arrastre?.que === "gotero" && !sobreFrasco()) {
      if (acerca > 0 && acerca < 1) arrastre.movio = real;
      const quieto = real - arrastre.movio > 0.35;
      if (quieto && !gotero.apretando) { gotero.apretando = true; gotero.ultima = real - 1; }
      if (!quieto) gotero.apretando = false;
      if (gotero.apretando && real - gotero.ultima >= 0.6) { gotero.ultima = real; soltarGota(); }
    } else gotero.apretando = false;
    for (let i = caidas.length - 1; i >= 0; i--) {
      const g = caidas[i]; g.vz += 2400 * dt; g.z -= g.vz * dt;
      if (g.z <= g.hasta) {
        caidas.splice(i, 1);
        if (g.orilla) echarGota(porta, g.tipo); else { manchas.push({ x: g.x, y: g.y, z: g.hasta, r: 2.2 + Math.random() * 0.8 }); if (manchas.length > 24) manchas.shift(); }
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
    if (gotero.gotas <= 0) { decir("El gotero está vacío: suéltalo para que regrese a su frasco y se llene."); return; }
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
    pintarCampo(g, { R: D / 2, campo: campoAhora(), o, paramecios, fondo, levadura: levaduraEn(porta, o.x), flujo: flujo * AGUA.tiraMm * 1000, nivel: calidad, t });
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
  function rueda(el, eje_, alMover, alTeclear) {
    let giro = null;
    el.addEventListener("pointerdown", proteger((e) => { giro = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { el.setPointerCapture(e.pointerId); } catch { /* sin captura */ } e.preventDefault(); }, "perilla"));
    el.addEventListener("pointermove", proteger((e) => { if (!giro || e.pointerId !== giro.id) return; const d = eje_ === "x" ? e.clientX - giro.x : e.clientY - giro.y; giro.x = e.clientX; giro.y = e.clientY; alMover(d); }, "perilla"));
    const suelta = (e) => { if (giro && e.pointerId === giro.id) giro = null; };
    el.addEventListener("pointerup", suelta); el.addEventListener("pointercancel", suelta);
    el.addEventListener("keydown", proteger((e) => { const k = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[e.key]; if (!k) return; alTeclear(k); e.preventDefault(); }, "perilla"));
  }
  const perilla = $("perilla"), carroX = $("carro-x"), carroY = $("carro-y");
  const ponerFoco = (f) => { foco = entre(0, f, 1); perilla.style.setProperty("--giro", `${(foco * 220).toFixed(1)}px`); perilla.setAttribute("aria-valuenow", String(Math.round(foco * 100))); };
  // la laminilla va con el dedo; lo que queda bajo el objetivo, al revés (por eso la imagen se mueve al contrario)
  const LIM_X = PARAM.zonaX + 300, LIM_Y = PARAM.zonaY + 300;
  function moverCarro(dxPx, dyPx) {
    const pegado = !arrastre && papelToca(), x0 = lamX(), y0 = lamY();
    o.x = entre(-LIM_X, o.x - dxPx * UM_POR_PX, LIM_X); o.y = entre(-LIM_Y, o.y - dyPx * UM_POR_PX, LIM_Y);
    if (pegado) { papel.x += lamX() - x0; papel.y += lamY() - y0; }   // el papel que toca el cubreobjetos va con la laminilla
    if (dxPx || dyPx) carroHasta = reloj() + 1.2;
    carroX.style.setProperty("--giro", `${(-o.x / UM_POR_PX).toFixed(1)}px`); carroY.style.setProperty("--giro", `${(-o.y / UM_POR_PX).toFixed(1)}px`);
    carroX.setAttribute("aria-valuenow", String(Math.round(-o.x / LIM_X * 100))); carroY.setAttribute("aria-valuenow", String(Math.round(-o.y / LIM_Y * 100)));
  }
  rueda(perilla, "y", (d) => ponerFoco(foco + d / 260), (k) => ponerFoco(foco + k * 0.05));
  rueda(carroX, "x", (d) => moverCarro(d, 0), (k) => moverCarro(k * 10, 0));
  rueda(carroY, "y", (d) => moverCarro(0, d), (k) => moverCarro(0, k * 10));
  ponerFoco(0.5); moverCarro(0, 0);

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
      gotero.x = entre(-260, w.x + a.ox - LLEV[0], 260); gotero.y = entre(-420, w.y + a.oy - LLEV[1], 160); gotero.z = Z_LLEVAR;
    } else {
      const w = piel.aPlano(a.ultimo.x, a.ultimo.y, Z_PAPEL);
      papel.x = entre(-260, w.x + a.ox, 260); papel.y = entre(-420, w.y + a.oy, 160); papel.z = Z_PAPEL;
      if (papelToca() && porta.papel.mojado < 1) { papel.x = ORILLA_DER + 0.2 + lamX(); papel.y = entre(-6, papel.y - lamY(), 4) + lamY(); }
    }
  }
  escena.addEventListener("pointerdown", proteger((e) => {
    if (arrastre) return;
    const p = { x: e.clientX, y: e.clientY };
    const cual = goteroEn(p), que = cual ? "gotero" : enPapel(p) ? "papel" : "vacio";
    if (cual) tomar(cual);
    arrastre = { que, id: e.pointerId, ox: 0, oy: 0, movio: reloj(), ultimo: null, pantalla: { ...p } };
    if (que === "gotero") {
      const b = bulbo(), c = piel.aPlano(b.x, b.y, Z_LLEVAR + LLEV[2]), d = piel.aPlano(p.x, p.y, Z_LLEVAR + LLEV[2]);
      gotero.vuelve = null; gotero.enFrasco = null;
      arrastre.ox = c.x - d.x; arrastre.oy = c.y - d.y; arrastre.ultimo = p; seguir(arrastre);
    } else if (que === "papel") {
      const pp = piel.aPantalla(papel.x, papel.y, papel.z), c = piel.aPlano(pp.x, pp.y, Z_PAPEL), d = piel.aPlano(p.x, p.y, Z_PAPEL);
      arrastre.ox = c.x - d.x; arrastre.oy = c.y - d.y;
      papel.enPila = false; arrastre.ultimo = p; seguir(arrastre);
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
    if (a.que === "gotero") alFrasco(gotero.tipo);          // cada gotero regresa a su frasco
    if (a.que === "papel" && !papelToca()) papelALaPila();
  }
  escena.addEventListener("pointerup", proteger(soltar, "soltar"));
  escena.addEventListener("pointercancel", proteger(soltar, "soltar"));

  // ---------------------------------------------------------------- controles alternativos (los mismos efectos)
  const ALT = {
    "carro-izq": () => moverCarro(-15, 0), "carro-der": () => moverCarro(15, 0), "carro-lejos": () => moverCarro(0, -15), "carro-cerca": () => moverCarro(0, 15),
    ...Object.fromEntries(TIPOS.map((k) => ["cargar-" + k, () => { tomar(k); decir(`Vas a usar el gotero de ${NOMBRE[k]}.`); }])),
    "gota": () => {
      // con los botones no hay cómo «soltar» el gotero: vacío, regresa solo a su frasco y se llena
      if (gotero.gotas <= 0) { gotero.gotas = 10; decir("El gotero regresó a su frasco y se llenó. Toca otra vez para echar la gota."); return; }
      gotero.vuelve = null; gotero.enFrasco = null; gotero.x = ORILLA_IZQ - 1 + lamX(); gotero.y = lamY(); gotero.z = Z_LLEVAR; soltarGota();
      const cual = gotero.tipo; setTimeout(proteger(() => { if (!arrastre && !gotero.enFrasco && !gotero.vuelve) { const g = gotero.gotas; alFrasco(cual, true, false); gotero.gotas = g; /* regresa sin llenarse y sin decir «lleno» */ } }, "regresar el gotero"), 700);
    },
    "papel": () => { if (!papel.enPila) papelALaPila(); else Object.assign(papel, { x: ORILLA_DER + 0.2 + lamX(), y: -1 + lamY(), z: Z_PAPEL, enPila: false }); },
    "foco-arriba": () => ponerFoco(foco - 0.1), "foco-abajo": () => ponerFoco(foco + 0.1),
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
    if (entrada < 1) return "Cambiando del objetivo 10× al objetivo 40×…";
    if (!frenados()) {                                     // primero hay que frenarlos
      if (papel.puesto && porta.papel.mojado >= 1) return "El papel ya está empapado y no jala: arrástralo fuera y toma otro.";
      if (flujo > 0) return "El papel jala: la metilcelulosa va entrando bajo el cubreobjetos. Espera a que llegue al centro.";
      if (porta.charco > 0 && !papel.puesto) return "El agua no pasa si no jalas del otro lado: arrastra la tira de papel filtro a la orilla derecha del cubreobjetos.";
      return "Frénalos: lleva el gotero de metilcelulosa a la orilla izquierda del cubreobjetos y deja el dedo quieto.";
    }
    if (!visto) return asoma() ? "Hay uno en la orilla del campo y se está saliendo: alcánzalo con las perillas del carro, arrastrando hacia donde lo ves."
      : "No hay ningún paramecio en el campo: búscalo con las perillas del carro. No regresa solo.";
    if (!logro.seguido) return "Síguelo con las dos perillas del carro. La imagen va al revés que la laminilla: arrastra hacia donde lo ves.";
    if (medida.charco == null) return "No lo pierdas y mira su vacuola contráctil de adelante: se llena y se vacía. Con dos latidos seguidos se cuenta.";
    if (papel.puesto && porta.papel.mojado >= 1) return "El papel ya está empapado y no jala: arrástralo fuera y toma otro.";
    if (flujo > 0) return "El papel jala: el agua corre bajo el cubreobjetos. Sigue al paramecio.";
    if (porta.charco > 0 && !papel.puesto) return "El agua no pasa si no jalas del otro lado: arrastra la tira de papel filtro a la orilla derecha del cubreobjetos.";
    if (comidas() < 3) return "Dale de comer: lleva el gotero de levadura teñida a la orilla izquierda del cubreobjetos y deja el dedo quieto para que caigan gotas.";
    if (medida.diluida == null) return "Ya comió: mira las vacuolas de alimento dar la vuelta. Ahora toma el gotero del agua destilada y repite gota y papel: ¿late más seguido?";
    if (medida.sal == null) return `En agua más diluida le entra más agua y la vacuola late más seguido (en este simulador, ${medida.diluida} por minuto). Ahora prueba con el agua con sal.`;
    return `Con más sal afuera le entra menos agua: la vacuola late más despacio (en este simulador, ${medida.sal} por minuto). Guarda la página en tu cuaderno.`;
  }
  const frenados = () => metilEn(porta, 0) >= PARAM.metilFrena * 0.9;   // la metilcelulosa ya llegó al centro del cubreobjetos
  // ¿se ve alguno, aunque sea una punta? El cuerpo, como un tramo de su largo con su medio ancho, contra el círculo del campo.
  // Tiene que entrar un poco (4 % del campo): en la mera orilla el campo está oscuro y una punta ahí no se distingue.
  const asoma = () => paramecios.some((p) => {
    const a = p.largo / 2, c = Math.cos(p.ang), s = Math.sin(p.ang), dx = o.x - p.x, dy = o.y - p.y, u = entre(-a, dx * c + dy * s, a);
    return Math.hypot(dx - u * c, dy - u * s) < CAMPO_40X * 0.46 + p.largo * PARAM.ancho / PARAM.largo / 2;
  });
  let ultimaPista = "", ultimaLectura = "", ultimoPct = "";
  function textos() {
    const p = pista();
    if (p !== ultimaPista) { $("pista").textContent = p; ultimaPista = p; }
    const pct = lpm == null ? "—" : String(redondo(lpm));
    if (pct !== ultimoPct) { $("pct").textContent = pct; ultimoPct = pct; }
    const c = salEn(porta, visto ? visto.x : o.x), a = aguaJunto(c);
    const l = `Junto al paramecio: ${a === "sal" ? "agua con sal" : a === "diluida" ? "agua más diluida" : a === "charco" ? "agua de charco" : "agua mezclándose"} · gotero: ${gotero.gotas} gotas de ${NOMBRE[gotero.tipo]}` + (comidas() ? ` · vacuolas de alimento: ${comidas()}` : "") + (frenados() ? " · frenado" : comidas() ? "" : " · nada libre, a casi 1 mm por segundo");   // la lectura no pasa de dos renglones: si creciera, la mesa se movería bajo el dedo
    if (l !== ultimaLectura) { $("lectura").textContent = l; ultimaLectura = l; }
    etiqueta.seguir(reduccionPorFoco(foco) > 2.5);          // se quita sola a los 5 s, al desenfocar o si la parte sale del campo
  }
  const frase = (g) => [g.charco != null ? `en agua de charco ${g.charco}` : "", g.diluida != null ? `en agua más diluida ${g.diluida}` : "", g.sal != null ? `en agua con sal ${g.sal}` : ""].filter(Boolean).join(", ");

  // ---------------------------------------------------------------- cuaderno (localStorage «cv-cuaderno», mientras A hace kit/cuaderno.js)
  function leerCuaderno() { try { return JSON.parse(localStorage.getItem("cv-cuaderno") || "[]"); } catch { return []; } }
  function mostrarCuaderno() {
    const cont = $("paginas"); cont.textContent = "";
    const pags = leerCuaderno();
    if (!pags.length) { const p = document.createElement("p"); p.className = "suave"; p.textContent = "Todavía no guardas ninguna página."; cont.append(p); }
    for (const g of pags.slice().reverse()) {
      const d = document.createElement("div"); d.className = "pagina";
      const img = document.createElement("img"); img.src = g.dibujo; img.alt = "Lo que veías por el ocular";
      const p = document.createElement("p");
      const cuerpo = g.pieza === "sub-paramecio"
        ? ` Latidos por minuto de la vacuola contráctil (simulados): ${frase(g.latidos) || "sin contar todavía"}. Vacuolas de alimento que formó: ${g.comidas}.`
        : g.ahora == null ? "" : ` Protoplasto ${g.ahora} %.`;
      const cuando = new Date(g.fecha).toLocaleString("es-MX");                 // termina en «p.m.»: no lleva otro punto
      p.textContent = `${g.titulo} · ${cuando}${cuando.endsWith(".") ? "" : "."}${cuerpo} Partes que tocaste: ${g.partes.length ? g.partes.join(", ") : "ninguna"}.`;
      d.append(img, p); cont.append(d);
    }
    if (!$("cuaderno").open) $("cuaderno").showModal();
  }
  function guardarPagina() {
    const c = document.createElement("canvas"); c.width = c.height = 192;
    const g = c.getContext("2d");
    g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, 192, 192);
    g.drawImage(ocular, 0, 0, 192, 192);
    const pags = leerCuaderno();
    pags.push({ pieza: "sub-paramecio", titulo: "Paramecio", fecha: Date.now(), dibujo: c.toDataURL("image/jpeg", 0.72), partes: [...tocadas], latidos: { ...medida }, comidas: comidas(), seguido: logro.seguido, gotas: porta.gotas });
    try { localStorage.setItem("cv-cuaderno", JSON.stringify(pags.slice(-12))); } catch (err) { reportar(err, "guardar en el cuaderno"); }
    mostrarCuaderno();
  }
  $("b-cuaderno").addEventListener("click", proteger(mostrarCuaderno, "cuaderno"));
  $("b-guardar").addEventListener("click", proteger(guardarPagina, "guardar"));
  $("b-cerrar").addEventListener("click", () => $("cuaderno").close());

  // ---------------------------------------------------------------- ciclo
  const estadoEscena = () => ({
    t, acerca, nivel: calidad, peorCaso, llevando: arrastre?.que || null,
    gotero: { x: gotero.x, y: gotero.y, z: gotero.z, apretando: gotero.apretando, lleno: gotero.gotas / 10, enFrasco: gotero.enFrasco, tipo: gotero.tipo },
    papel: { x: papel.x, y: papel.y, z: papel.z, mojado: porta.papel.mojado, enPila: papel.enPila },
    charco: Math.min(1, Math.sqrt(porta.charco / 28)), cCharco: porta.cCharco, caidas, manchas, usados, frente: frente(porta), laminilla: [lamX(), lamY()],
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
  new ResizeObserver(proteger(() => {
    if (!alternativos.open) document.body.style.setProperty("--alto-trabajo", trabajo.offsetHeight + "px");
    medirOcular(); piel.medir();
  }, "medir")).observe(document.body);
  medirOcular(); piel.medir();
  requestAnimationFrame(cuadro);
  listo = true;

  // gancho de las pruebas (pruebas/probar-paramecio.mjs): estado y dónde poner el dedo, en px de la página
  /** @type {any} */ (window).__sub = {
    listo: () => listo && entrada >= 1 && piel.lista(),
    completo: () => listo && entrada >= 1 && piel.completa(),
    peorCaso: (si) => { peorCaso = !!si; },
    estado: () => {
      // cuánto hay que arrastrar cada perilla del carro (px) para centrar al que se sigue (o al más cercano, si se perdió)
      const p = visto || paramecios.reduce((a, b) => (Math.hypot(b.x - o.x, b.y - o.y) < Math.hypot(a.x - o.x, a.y - o.y) ? b : a));
      return { semilla, t, todos: paramecios.map((q) => [q.x, q.y]), visto: !!visto, tVisto, seguido: logro.seguido, lpm: redondo(lpm), medida: { ...medida }, comidas: comidas(), alimento: visto ? visto.alimento.length : 0,
        falta: { x: -(p.x - o.x) / UM_POR_PX, y: -(p.y - o.y) / UM_POR_PX }, carro: { ...o }, gotas: porta.gotas, charco: porta.charco, papel: { ...porta.papel, enPila: papel.enPila },
        frente: frente(porta), cFuera: salEn(porta, p.x), levadura: levaduraEn(porta, p.x), metil: metilEn(porta, p.x), frenados: frenados(), frenado: p.frenado, asoma: asoma(),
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
