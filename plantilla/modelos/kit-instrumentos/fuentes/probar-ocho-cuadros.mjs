// Los ocho cuadros del microscopio, jugados con el dedo de principio a fin (27 dic). Con turno:
//   CARRIL=A node turno.mjs "<regex>" "ANCHO=433 node plantilla/modelos/kit-instrumentos/fuentes/probar-ocho-cuadros.mjs"
//   ANCHO=360|433|1366|1920 · MODO=mano|sin|botones|zurdo|quieto · PARTE=1 (hasta la laminilla) o 2 (del objetivo al cuaderno) · FUENTE=1 (sin armar) · FOTOS=carpeta
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), ANCHO = +(process.env.ANCHO || 433), MODO = process.env.MODO || "mano", PARTE = +(process.env.PARTE || 0);
const ALTO = { 360: 740, 433: 872, 1366: 768, 1920: 1080 }[ANCHO] || 872, PC = ANCHO >= 900, FOTOS = resolve(process.env.FOTOS || join(AQUI, "capturas-ojos")); mkdirSync(FOTOS, { recursive: true });
const A = await arrancar({ raiz: resolve(AQUI, "../../../interactivos"), salida: FOTOS, puerto: 8460, gpu: !process.env.SIN_GPU });
let mal = 0; const ok = (b, t, d = "") => { if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t}${d !== "" ? ` · ${typeof d === "string" ? d : JSON.stringify(d)}` : ""}`); return b; };
const avanza = (b, t, d) => { if (!ok(b, t, d)) throw new Error("de aquí no pasa"); };      // lo que sigue depende de esto: no se espera en vano
// Antes de la foto, dos cuadros: si un movimiento del dedo seguía en camino, Chrome lo entregaba a media captura con las coordenadas
// entre 2 (el dpr emulado) y la platina se iba al tope. Es de la prueba, no de un celular (27 dic; se ve en «ligera» y sin tarjeta gráfica)
const quieta = () => A.evalua("new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(1))))");
const foto = async (n) => { await quieta(); await A.foto(`${MODO}-${ANCHO}-${n}.png`); }, J = (e) => A.evalua(`JSON.stringify(${e})`).then((s) => JSON.parse(s ?? "null"));
const hasta = async (e, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${e})`)) return true; await A.w(80); } return false; };
const llega = () => hasta("!__demo.viajando() && __demo.modo() !== 'viaje'"), BOT = "[...document.querySelectorAll('.om-abajo > :not([data-fuera]) button')].filter((b) => b.getClientRects().length && b.textContent.trim())", boton = () => A.evalua(`${BOT}.map((b) => b.textContent).join('|')`);
const pulsa = async (t) => { const r = await J(`(() => { const b = [...${BOT}, ...document.querySelectorAll('.om-rotulo:not([data-fuera]) button, .om-esquina, .om-lado button:not([data-fuera])')].find((x) => (x.textContent.trim() || x.getAttribute("aria-label")) === ${JSON.stringify(t)}); if (!b) return null; const q = b.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; })()`); if (!r) { ok(false, `está el botón «${t}»`, await boton()); return; } await A.toque(...r, 150); };
// si la postura no tapa nada de lo que hay que ver, tampoco hay zona que aclarar
const azul = async (c) => { if (MODO === "sin") return; const t = Date.now(); await hasta("__demo.ojos().D.H.der.P.Z.lugares.some((l) => l.w > 0.5)", 2000); const d = await J("(() => { const h = __demo.ojos().D.H.der; return { toda: +h.P.toda.toFixed(2), zonas: h.P.Z.lugares.filter((l) => l.w > 0.5).length, tapa: +Math.max(0, ...h.P.ultimas.map((q) => q.tapa)).toFixed(2), ve: h.P.ultimas.length }; })()"); ok(d.toda < 0.05 && d.ve > 0 && (d.zonas > 0 || d.tapa < 0.1), `${c}: la mano conserva su azul; solo se aclara lo que tapa`, { ...d, ms: Date.now() - t }); };
const frase = () => A.evalua("__demo.ojos().U.nodo.querySelector(':scope > [role=status]').textContent"), rayitas = () => J("[document.querySelectorAll('.om-rayas i:not([data-es])').length, document.querySelectorAll('.om-rayas i').length]"), manos = () => J("__demo.ojos().D.visibles()"), paso = () => A.evalua("__demo.ojos().paso()");
const LUGAR = readFileSync(join(AQUI, "../../../interfaz/pruebas/revisar-lugar.js"), "utf8"), sinEstorbos = async (que) => { await A.w(700); if (!(await A.evalua("!!window.revisaLugar"))) await A.evalua(LUGAR + ";1"); const r = await J("revisaLugar({ e: PC })".replace("PC", PC ? "+getComputedStyle(document.getElementById('app')).getPropertyValue('--e') || 1" : "1")); ok(!r.mal.length && r.botones > 0, `${que}: cada botón en su lugar`, r.mal.length ? r.mal : r.botones); };
const pagina = `microscopio-demo/index.html?captura=1&ojos=1&calidad=${process.env.CALIDAD || "alta"}${process.env.FUENTE ? "&fuente" : ""}${MODO === "sin" ? "&manos=0" : MODO === "botones" ? "&botones=1" : MODO === "zurdo" ? "&zurdo=1" : ""}`;
try {
  if (MODO === "quieto") await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await A.abrir(pagina, { ancho: ANCHO, alto: ALTO, movil: !PC, dpr: PC ? 1 : 2, listo: "!!window.__demo?.ojos?.()?.P.activa" });
  await hasta("__demo.ojos().D.lista", 15000); await A.w(700);
  console.log(`— ${MODO} · ${ANCHO}×${ALTO}`);
  const E0 = await J("({ rev: __demo.E.rev, luz: __demo.E.luz, lam: __demo.E.lamEn, puesta: __demo.E.laminilla, fov: __demo.tres().camara.fov })");
  ok(E0.rev === 1 && !E0.luz && E0.lam === "caja" && !E0.puesta && E0.fov === 46, "llega con 10×, la luz apagada y la laminilla en su caja, a 46°", E0);
  if (MODO === "mano") {      // Ponte a prueba: tres respuestas, la correcta cambia de lugar, y contestando bien salen 5 de 5
    await A.evalua("__demo.ojos().H.prueba()"); await llega(); await A.w(700); const lugares = [], buenas = await J("__demo.preguntas().map((q) => q[1][q[2]])");
    for (let k = 0; k < 5; k++) {
      const q = await J("[...document.querySelectorAll('.om-respuestas button')].map((b) => { const r = b.getBoundingClientRect(); return [b.textContent, b.scrollWidth <= b.clientWidth, r.height, r.left >= 0 && r.right <= innerWidth]; })"), lugar = q.findIndex((x) => x[0] === buenas[k]);
      lugares.push(lugar); if (q.length !== 3 || q.some((x) => !x[1] || x[2] < 48 || !x[3])) ok(false, "pregunta con tres respuestas completas", q);
      if (k === 1) { await foto("0-pregunta"); await sinEstorbos("la pregunta"); } const cual = k === 1 ? (lugar + 1) % 3 : lugar;
      await A.evalua(`document.querySelectorAll('.om-respuestas button')[${cual}].click()`); await llega(); if (k === 1) { ok((await frase()).startsWith("Todavía no. "), "si no era, dice «Todavía no» y por qué", await frase()); }
      if (await hasta("document.querySelector('.om-luz-azul') || (__demo.ojos().H.luz()?.puesta() && !__demo.ojos().H.luz().fuera())", 2500)) { if (k === 1) { await A.w(500); await foto("0-respuesta"); } } else ok(false, "al contestar se señala la parte", k); await pulsa("Seguir"); await llega(); await A.w(600);
    }
    ok((await frase()).startsWith("4 de 5 bien"), "Ponte a prueba: fallando una a propósito, 4 de 5", { dice: await frase(), lugarDeLaCorrecta: lugares }); await A.evalua("__demo.ojos().regresar()"); await llega(); await A.w(500);
    const m = await J("(() => { const l = []; __demo.tres().partes.micro_cremallera.traverse((o) => { if (o.isMesh && o.visible && /cromo/.test(o.material.name)) l.push(o.material.name); }); return l; })()"); ok(!m.length, "la cremallera ya no brilla detrás del rayo", m);
  }
  { const l = await J("__demo.ojos().PASOS.map((p) => p.es ? '' : p.id)"); ok(l.length === 11, "seis pasos y cinco de la segunda parte (las frases las revisa revisar:comodidad)", l.length); }
  const rayo = () => A.evalua("__demo.tres().escena.getObjectByName('luz_rayo').visible"); ok(!(await rayo()), "sin luz no hay rayo");
  ok((await frase()).startsWith("¿De qué está hecha una cebolla?") && await boton() === "Empezar" && (await rayitas())[1] === 0, "cuadro 1: su frase y «Empezar», sin rayitas", [await frase(), await boton()]); await sinEstorbos("cuadro 1"); await foto("1-llegas");
  if (PARTE === 2) await A.evalua("(() => { const D = __demo, O = D.objetos(); D.E.luz = true; O.aLaPlatina(); D.E.laminilla = true; D.E.lam = 0; D.cambio(); D.ojos().irAPaso(3); return 1; })()");
  if (PARTE !== 2) {
  await pulsa("Empezar"); await llega(); await A.w(500);

  // 2 · la luz
  ok(await paso() === "luz", "cuadro 2: prende la luz", await frase()); await A.w(500); ok((await rayitas()).join() === "1,7", "siete rayitas, una llena", await rayitas());
  if (MODO === "botones") await pulsa("Prender la luz"); else { const p = await J("__demo.pantallaControl('interruptor')"); await A.puntero("abajo", p.x, p.y); await A.w(420); await foto("2-luz"); ok((await manos()).join() === (MODO === "sin" ? "" : "der"), "la derecha en el interruptor, también para zurdos", await manos()); await azul("cuadro 2"); await A.puntero("arriba", p.x, p.y); }
  avanza(await hasta("__demo.E.luz", 1500), "la luz prende"); await A.w(300); await foto("2-prendida");
  avanza(await hasta("__demo.ojos().paso() === 'laminilla'"), "sigue la laminilla"); await llega(); await A.w(300);

  // 3 y 4 · la laminilla, de la caja a la platina
  const lam = () => J("(() => { const o = __demo.objetos().llevado(); return o && __demo.pantallaDe([o.x, o.y, o.z]); })()"), meta = () => J("(() => { const D = __demo, p = D.tres().partes, w = p.micro_platina.position.y; return D.pantallaDe(D.metaLaminilla()); })()"), aLaLuz = () => J("(() => { const o = __demo.objetos().llevado(), m = __demo.metaLaminilla(); return o && +(Math.hypot(o.x - m[0], o.z - m[2]) * 1000).toFixed(1); })()");
  if (MODO === "botones") { await foto("3-laminilla"); await pulsa("Tomar la laminilla"); }
  else {
    const p = await J("__demo.pantallaDe([0.12, 0.022, 0.1692])"), c = [p.x, p.y]; ok(await A.evalua(`__demo.objetoEn(${c})`) === "laminilla", "la laminilla se toma donde se ve"); const cam0 = await A.evalua("__demo.cam().join()");
    await A.puntero("abajo", ...c); await A.w(60); let fotoYa = false;
    for (let k = 0; k < 60; k++) { const a = await lam(), b = await meta(); if (a) { const dx = b.x - a.x, dy = b.y - a.y; if (k > 20 && Math.hypot(dx, dy) < 4) break; c[0] += Math.max(-9, Math.min(9, dx * 0.4)); c[1] += Math.max(-9, Math.min(9, dy * 0.4)); } else { c[0] -= 5; c[1] -= 5; } await A.puntero("mover", ...c); await A.w(45); if (k === 14 && !fotoYa) { fotoYa = true; await foto("3-laminilla"); ok((await manos()).join() === (MODO === "sin" ? "" : "der"), "la derecha lleva la laminilla, también para zurdos", await manos()); await azul("cuadro 3"); ok(await boton() === "Soltar", "con ella en la mano sale «Soltar»", await boton()); const q = await lam(); ok(!q || PC || Math.hypot(q.x - c[0], q.y - c[1]) > 40, "no queda debajo del dedo", q && Math.round(c[1] - q.y)); } }
    ok(await A.evalua("__demo.cam().join()") === cam0, "la cámara no se movió con el dedo abajo"); await A.w(250); ok(await A.evalua("__demo.cam().join()") === cam0 && await A.evalua("__demo.objetos().M.sostiene()") === "laminilla", "ni al quedarse quieto"); await A.puntero("arriba", ...c);
  }
  avanza(await hasta("__demo.ojos().O.enCerca() === 'platina'", 4000), "al levantar el dedo los ojos se acercan"); await A.w(350);
  ok(await A.evalua("__demo.objetos().M.sostiene()") === "laminilla", "y no se soltó"); await llega(); await hasta("__demo.ojos().U.nodo.querySelector(':scope > [role=status]').textContent", 1500); await A.w(300); ok(await aLaLuz() < 6, "la muestra está dentro del rayo antes de soltar (mm al centro)", await aLaLuz()); ok((await frase()).startsWith("Ya está sobre la luz"), "cuadro 4: «Ya está sobre la luz»", await frase());
  ok(await A.evalua("document.querySelector('.om-decide').classList.contains('principal')"), "«Soltar» se pone azul"); await foto("4-pones"); if (MODO !== "botones") await azul("cuadro 4"); ok(await rayo(), "cuadro 4: se ve el rayo");
  await pulsa("Soltar"); await A.w(520); await foto("4-entra"); ok(await hasta("__demo.E.laminilla && !__demo.cambiando()", 3000), "la pinza se abre, entra al centro y cierra"); await A.w(300); await foto("4-puesta");
  avanza(await hasta("__demo.ojos().paso() === 'objetivo'"), "sigue el objetivo"); await llega(); await A.w(300);

  }
  if (PARTE !== 1) {
  // 5 · el objetivo
  await llega(); await A.w(400);
  ok((await frase()).startsWith("Gira hasta el 4×"), "cuadro 5", await frase());
  if (MODO === "botones") { await foto("5-objetivo"); for (let k = 0; k < 4 && await paso() === "objetivo"; k++) { await pulsa("Girar"); await A.w(1500); } }
  else { const p = await J("__demo.pantallaControl('revolver')"), c = [p.x, p.y]; await A.puntero("abajo", ...c); for (let k = 0; k < 11; k++) { c[0] += 10; await A.puntero("mover", ...c); await A.w(40); if (k === 5) await foto("5-objetivo"); } ok(await A.evalua("__demo.ojos().paso()") === "objetivo", "no avanza con el dedo abajo"); await A.puntero("arriba", ...c); }
  avanza(await hasta("__demo.ojos().paso() === 'platina'", 6000), "queda en 4×", await A.evalua("__demo.E.rev")); await llega(); await A.w(300);

  // 6 · la platina, con la mitad del tornillo grande
  const x6 = PC ? ANCHO * (MODO === "zurdo" ? 0.78 : 0.39) : ANCHO * (MODO === "zurdo" ? 0.75 : 0.25), xC = PC ? ANCHO * 0.39 : ANCHO * 0.1;      // en el ocular, el chico va a la izquierda para todos (opción B)
  ok((await frase()).startsWith("Sube la platina"), "cuadro 6", await frase()); const y6 = ALTO * 0.8;
  const lupa = () => J("(() => { const l = __demo.ojos().lupa(), c = l && l.nodo; if (!c || !c.width) return null; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0, tonos = new Set(); for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { n++; tonos.add(d[i] >> 4); } return { lleno: +(n / (d.length / 4)).toFixed(2), tonos: tonos.size, dibujos: l.dibujos }; })()");
  const lupaA = await lupa(); ok(lupaA?.lleno > 0.2 && lupaA.tonos > 4, "cuadro 6: el círculo «El objetivo, de cerca» no está vacío", lupaA);
  if (MODO === "botones") { await foto("6-platina"); for (let k = 0; k < 30 && !(await boton()).includes("Mirar"); k++) await pulsa("Tornillo grande, más"); }
  else {
    await A.puntero("abajo", x6, y6); let y = y6; for (let k = 0; k < 14; k++) { y -= 8; await A.puntero("mover", x6, y); await A.w(40); } await foto("6-platina"); ok((await manos()).join() === (MODO === "sin" ? "" : MODO === "zurdo" ? "der" : "izq"), "la mano del tornillo grande", await manos());
    await A.puntero("arriba", x6, y); const v1 = await A.evalua("__demo.E.platina"); await A.w(300); ok(await A.evalua("__demo.E.platina") === v1, "al levantar no regresa", +(v1 * 1000).toFixed(2));
    // un arrastre larguísimo no se va al tope: el tornillo hace alto donde sigue el chico (27 dic, falla que vio Coordinación)
    const foco6 = () => J("+((__demo.E.platina + __demo.E.micro) * 1000).toFixed(2)"), hay = () => hasta("document.querySelector('.om-decide:not([data-fuera] *)')?.textContent.includes('Mirar')", 1500);
    const lista6 = await J("({ d: __demo.ojos().O.viajando() })"); if (lista6.d) await llega();
    await A.arrastrar(x6, y6, 0, -Math.round(ALTO * 0.55), 5, 30); ok(await foco6() === -0.3, "un arrastre de media pantalla para cerca del foco, no en el tope", await foco6()); ok(await hay(), "y sale «Mirar por el ocular»");
    await A.arrastrar(x6, y6, 0, -80, 6, 30); await A.w(150); ok(await foco6() > -0.15 && (await frase()).startsWith("Baja un poco la platina"), "si se pasa, le dice que baje", { foco: await foco6(), frase: await frase() });
    for (let n = 0; n < 12 && !(await hay()); n++) await A.arrastrar(x6, await foco6() > -0.3 ? y6 - 60 : y6, 0, await foco6() > -0.3 ? 40 : -40, 6, 30);      // sabe subir y bajar
    ok(await foco6() === -0.3, "y al bajar hace alto en el mismo lugar", await foco6());
  }
  ok((await lupa())?.lleno > 0.2, "el círculo se queda: se ve a qué distancia quedó"); avanza((await boton()).includes("Mirar por el ocular"), "al quedar cerca sale «Mirar por el ocular»", { boton: await boton(), foco: await A.evalua("(__demo.E.platina + __demo.E.micro) * 1000") }); ok((await frase()).startsWith("Ya está cerca"), "y la frase ya no pide subirla", await frase()); await A.w(500); await foto("6-lista");
  { const q = await J("(() => { const a = __demo.pantallaDe([-0.115, 0.03, -0.165]), b = document.querySelector('.om-decide').getBoundingClientRect(); return { x: Math.round(a.x), y: Math.round(a.y), sobre: a.x > b.left - 40 && a.x < b.right + 40 && a.y > b.top - 60 }; })()"); ok(!q.sobre, "el frasco no estorba al botón", q); }

  // 7 · asomarse
  await pulsa("Mirar por el ocular"); for (const n of ["7-a", "7-b", "7-c", "7-crece", "7-e"]) { await A.w(110); await A.foto(`${MODO}-${ANCHO}-${n}.png`); } avanza(await hasta("__demo.modo() === 'ocular'", 3000), "entra al ocular"); await A.w(900);
  // 8 · enfocar
  ok((await frase()).startsWith("Gira el tornillo chico"), "cuadro 8", await frase()); ok((await manos()).length === (MODO === "sin" ? 0 : 2), "las dos manos en los tornillos", await manos()); await foto("8-borroso");
  {      // el botón de sol: luz y contraste; las manos se van mientras está abierto y «se ve oscuro» manda ahí
    const s = await J("(() => { const r = document.querySelector('.om-sol').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width]; })()"), mueve = async (cual, a) => { const r = await J(`(() => { const r = document.querySelector('.om-luz input[data-de=${cual}]').getBoundingClientRect(); return [r.left, r.top + r.height / 2, r.width]; })()`), de = await J(`+document.querySelector('.om-luz input[data-de=${cual}]').value / 100`), x = (v) => r[0] + 12 + v * (r[2] - 24); await A.arrastrar(x(de), r[1], x(a) - x(de), 0, 8, 25); await A.w(300); return J("({ i: __demo.E.intensidad, d: __demo.E.diafragma })"); };
    ok(s[2] >= 40, "el botón de sol se ve en el ocular", s); await A.toque(s[0], s[1], 400); await A.w(500); ok(await J("__demo.ojos().U.nodo.dataset.hoja") === "luz" && (await manos()).length === 0, "al abrirlo, las manos se van", await manos()); await foto("8-sol");
    if (!PC && MODO === "mano") { const r = await J("(() => { const r = document.querySelector('.om-rotulo[data-control=carroX]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()"), x0 = await A.evalua("__demo.E.carroX"); ok(await A.evalua("document.querySelector('.om-rotulo[data-control=carroX]').checkVisibility({ visibilityProperty: true })"), "con Luz y contraste, el letrero del carro se ve"); await A.arrastrar(r[0], r[1], -30, 0, 6, 30); await A.w(200); ok(await A.evalua("__demo.E.carroX") !== x0, "y arrastrar sobre él mueve la laminilla"); await A.evalua(`(__demo.E.carroX = ${x0}, __demo.cambio(), 1)`); await A.toque(s[0], s[1], 400); await A.w(500); }
    const poca = await mueve("luz", 0.02); ok(poca.i < 0.1, "el riel de luz baja la luz", poca); ok((await frase()).startsWith("Se ve oscuro"), "sin luz dice que se ve oscuro y con qué se sube", await frase()); await foto("8-sol-oscuro"); const mucha = await mueve("luz", 0.85); ok(mucha.i > 0.75, "y la sube", mucha); const con = await mueve("contraste", 0.8); ok(con.d < 0.3, "más contraste cierra el diafragma", con); await foto("8-sol-contraste"); const nor = await mueve("contraste", 0.5);
    await A.toque(s[0], s[1], 300); await A.w(700); ok((await J("__demo.ojos().U.nodo.dataset.hoja || ''")) === "" && (await manos()).length === (MODO === "sin" ? 0 : 2), "al cerrarlo regresan las manos", [await manos(), nor]); await A.evalua("(__demo.E.intensidad = 0.85, __demo.E.diafragma = 0.5, __demo.cambio(), 1)"); await A.w(300);
  }
  if (MODO === "mano") {      // LED blanco: fondo claro sin teñir, y la luz y el diafragma se notan
    const campo = () => J("(() => { const c = document.querySelector('#ocular .campo canvas, canvas#campo'), t = document.createElement('canvas'); t.width = t.height = 40; const g = t.getContext('2d'); g.drawImage(c, c.width * 0.2, c.height * 0.2, c.width * 0.6, c.height * 0.6, 0, 0, 40, 40); const d = g.getImageData(0, 0, 40, 40).data, s = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) s[k] += d[i + k] / 1600; return s.map(Math.round); })()");
    const pon = async (i, d) => { await A.evalua(`(() => { __demo.E.intensidad = ${i}; __demo.E.diafragma = ${d}; __demo.cambio(); return 1; })()`); await A.w(350); return campo(); }, luz = (c) => 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
    const a = await campo(), poca = await pon(0.3, 0.5); await foto("8-poca-luz"); const cerrado = await pon(0.85, 0.12); await foto("8-cerrado"); const abierto = await pon(0.85, 1); await foto("8-abierto"); await pon(0.85, 0.5);
    ok(luz(a) > 215, "el campo es claro", a); ok(luz(a) - luz(poca) > 50 && luz(a) - luz(cerrado) > 40 && luz(abierto) - luz(a) > 5, "se nota al mover la luz y el diafragma", { normal: a, poca, cerrado, abierto });
  }
  ok(await boton() === "" && (MODO !== "botones" || await J("[...document.querySelectorAll('.om-rotulo:not([data-fuera]) button')].length") === 6), "todavía no se puede guardar", await boton()); await sinEstorbos("cuadro 8");
  if (MODO === "botones") { for (let k = 0; k < 24 && !(await J("__demo.ojos().toca().id")).includes("nitida"); k++) { await pulsa("Tornillo chico, más"); await A.w(120); } }
  else { let largo = 60, s = 0; for (let n = 0; n < 24 && await J("__demo.ojos().toca().id") !== "enfocar_nitida"; n++) { const s2 = Math.sign(await J("__demo.E.platina + __demo.E.micro")) || 1; if (s && s2 !== s) largo = Math.max(9, largo * 0.55); s = s2; await A.arrastrar(xC, y6, 0, s * largo, 8, 30); await A.w(150); } }      // si se pasa, regresa más corto
  ok((await frase()).startsWith("¡Ya se ven las células!"), "al verse nítida contesta la pregunta", await frase()); await foto("8-nitida"); await hasta("__demo.ojos().toca().id === 'recorre'", 7000); await A.w(500);
  avanza(await boton() === "Guardar lo que veo", "al verse nítido sale «Guardar lo que veo»", await boton()); await A.w(500); await foto("8-enfocas");
  await sinEstorbos("cuadro 8, ya nítido"); ok(await J("document.querySelectorAll('.om-rayas i:not([data-es])').length") === 7, "la última rayita se llena al verse nítida", await rayitas());
  await pulsa("Guardar lo que veo"); ok(await hasta("__demo.ojos().U.nodo.querySelector(':scope > [role=status]').textContent.startsWith('Guardado')", 5000), "se guarda en el cuaderno", await frase()); await A.w(900); ok(await hasta("[...__demo.ojos().U.nodo.querySelectorAll('.om-titulo, .om-decide')].every((e) => { let o = 1; for (const x of [e, ...e.querySelectorAll('*')]) if (x.textContent.trim()) o = Math.min(o, +getComputedStyle(x).opacity); return o > .98 && e.textContent.trim(); })", 1500), "y la frase y el botón se leen, sin quedar vacíos"); await foto("8-guardado");
  // la segunda parte, opcional: a 10× y a 40×
  if (MODO === "zurdo") await A.evalua("(document.querySelector('.om-esquina').click(), 1)");      // quien no entra ya terminó: sale por la esquina
  else {
    await pulsa("Dejar de mirar"); avanza(await hasta("__demo.ojos().P.modo === 'libre' && __demo.modo() === 'normal'", 6000), "sale del ocular"); await A.w(1500); ok((await frase()).startsWith("Tu foto quedó guardada") && await boton() === "Acercarme más|Ver otra muestra", "cierra la primera parte e invita a la segunda", [await frase(), await boton()]); await foto("9-cierre");
    await pulsa("Acercarme más"); await llega(); await A.w(500); ok((await frase()).startsWith("¿Qué hay dentro de una célula?"), "la segunda parte empieza con su pregunta", await frase()); await foto("10-pregunta"); await pulsa("Averiguarlo"); avanza(await hasta("__demo.ojos().paso() === 'objetivo_10' && __demo.modo() === 'normal'", 5000), "segunda parte: al 10×", await frase()); await llega(); await A.w(600); await foto("10-diez");
    const gira = async (listo) => { for (let k = 0; k < 4 && !(await A.evalua(listo)); k++) { if (MODO === "botones") await pulsa("Girar"); else { const p = await J("__demo.pantallaControl('revolver')"); await A.toque(p.x, p.y, 200); } await hasta(listo, 2500); } };
    const enfoca = async (id) => { let largo = 40, va = 0; for (let n = 0; n < 24 && await J("__demo.ojos().toca().id") !== id; n++) { const s = await J("Math.sign(__demo.corre() - (__demo.E.platina + __demo.E.micro)) || 1"); if (va && s !== va) largo = Math.max(9, largo * 0.55); va = s; if (MODO === "botones") await pulsa(s > 0 ? "Tornillo chico, más" : "Tornillo chico, menos"); else await A.arrastrar(xC, y6, 0, -s * largo, 6, 30); await A.w(200); } };
    await gira("__demo.ojos().toca().id === 'objetivo_10_listo'"); ok((await frase()).startsWith("Ya está el 10×"), "el 10× quedó", await frase()); await foto("10-listo"); await pulsa("Mirar por el ocular"); avanza(await hasta("__demo.ojos().paso() === 'enfocar_10' && __demo.modo() === 'ocular'", 6000), "se mira a 10×", await frase()); await A.w(1100); await foto("10-ves"); await enfoca("centra"); await A.w(500); ok((await frase()).startsWith("Pon una célula al centro"), "y se centra una célula", await frase()); await foto("10-centra");
    await pulsa("Ya está al centro"); avanza(await hasta("__demo.ojos().paso() === 'objetivo_40' && __demo.modo() === 'normal'", 5000), "al 40×", await frase()); await llega(); await A.w(400); await foto("11-cuarenta");
    await gira("__demo.ojos().toca().id === 'objetivo_40_listo'"); await hasta("document.querySelector('.om-decide')?.textContent.includes('Mirar')", 2500); await A.w(300); await pulsa("Mirar por el ocular"); avanza(await hasta("__demo.ojos().paso() === 'enfocar_40' && __demo.modo() === 'ocular'", 6000), "se afina a 40×", await frase()); await A.w(1100); await foto("11-afina");
    await enfoca("nucleo"); await A.w(400);
    avanza((await boton()).includes("Guardar"), "a 40× se ve clara y se puede guardar", { frase: await frase(), foco_um: await J("(__demo.E.platina + __demo.E.micro) * 1e6") }); await A.w(500); await foto("11-ves"); await pulsa("Guardar lo que veo"); ok(await hasta("document.querySelector('.om-decide')?.textContent.includes('Dejar de mirar')", 5000), "y se guarda"); await A.w(600); await pulsa("Dejar de mirar");
  }
  ok(await hasta("__demo.ojos().P.modo === 'libre' && __demo.modo() === 'normal'", 6000), "sale del ocular y sigue por su cuenta"); await A.w(1500); ok((await frase()).startsWith(MODO === "zurdo" ? "Tu foto quedó guardada" : "Dentro hay un núcleo"), "cierra contestando la pregunta del principio", await frase()); await foto("9-sale");
  }
  ok((await J("window.__errores || []")).length === 0, "sin errores en la página", await J("window.__errores || []"));
} catch (err) { mal++; console.log("  MAL se cortó:", err.message); await foto("corte").catch(() => {}); }
const feo = A.consola.filter((x) => /error|exception/i.test(String(x))).slice(0, 5); if (feo.length) console.log("consola:", feo.join("\n").slice(0, 1200));
console.log(mal ? `${mal} MAL` : "TODO BIEN"); A.cerrar(); process.exit(mal ? 1 : 0);
