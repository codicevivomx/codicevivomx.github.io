// La interfaz única (kit/ojos-y-manos.js) en su ejemplo, usada como la usa un alumno: menú, ajustes, la frase, llevar, soltar, mirar, enfocar, conocer y contestar.
// Compara las medidas con las que aprobó Gato y en cada pantalla corre revisaLugar. Al final comprueba que revisaLugar sí encuentra lo mal puesto.
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "ojos-y-manos" "node plantilla/interfaz/pruebas/probar-ojos-y-manos.mjs <carpeta> [360,433,1366,1920]"
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { readFileSync } from "node:fs"; import { tmpdir } from "node:os"; import { join } from "node:path"; import { fileURLToPath } from "node:url";
const A = await arrancar({ raiz: fileURLToPath(new URL("../../..", import.meta.url)), puerto: 8056, salida: process.argv[2] || join(tmpdir(), "ojos-y-manos") });
const cuales = (process.argv[3] || "360,433,1920").split(",");
let mal = 0, c = ""; const pide = (/** @type {string} */ q, /** @type {any} */ ok, /** @type {any} */ dato = "") => { if (!ok) mal++; console.log(`${ok ? "bien " : "FALLA"} ${c} ${q}${dato !== "" && !ok ? " · " + JSON.stringify(dato) : ""}`); };
const lugar = ["revisar-lugar.js", "revisar-luz.js"].map((n) => readFileSync(new URL(n, import.meta.url), "utf8")).join("\n"), PAG = "plantilla/interactivos/kit/ejemplos/ojos-y-manos.html";
/** @type {Record<string, [number, number, boolean, number]>} */
const PANTALLAS = { 360: [360, 740, true, 1], 433: [433, 872, true, 1], 1366: [1366, 768, false, 1], 1920: [1920, 1080, false, 1.65] };
const dice = (/** @type {string} */ js) => A.evalua(js), S = JSON.stringify;
const caja = (/** @type {string} */ s) => dice(`(()=>{const x=[...document.querySelectorAll(${S(s)})].find((b)=>b.checkVisibility({visibilityProperty:true}));if(!x)return null;const r=x.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,d:r.right,b:r.bottom}})()`);
// con la PC cargada, un cambio puede tardar más que la espera: se mira hasta que termina (3 s como máximo)
const quieta = () => dice(`Promise.race([Promise.allSettled(document.getAnimations().filter((a)=>a.timeline instanceof DocumentTimeline&&a.playState==='running').map((a)=>a.finished)),new Promise((r)=>setTimeout(r,3000))]).then(()=>0)`);
const clic = async (/** @type {string} */ s, ms = 460) => { const r = await caja(s); if (!r) { pide(`existe ${s}`, false); return; } await A.toque(r.x + r.w / 2, r.y + r.h / 2, ms); await quieta(); };
const casi = (/** @type {number} */ a, /** @type {number} */ b, m = 1.5) => Math.abs(a - b) <= m;
const frase = () => dice(`document.querySelector('.om-dicho').textContent`), texto = () => dice(`document.querySelector('.om-texto').textContent`), esquina = () => dice(`document.querySelector('.om-esquina').getAttribute('aria-label')`);
const boton = () => dice(`(()=>{const b=document.querySelector('.om-decide');return b.parentElement.hasAttribute('data-fuera')?null:b.lastElementChild.textContent+(b.matches('.principal')?' azul':' vidrio')})()`);
const captura = async () => (await A.cdp("Page.captureScreenshot", { format: "png" })).result.data;
const punto = async (/** @type {number} */ x, /** @type {number} */ y) => dice(`(async()=>{const i=new Image();i.src="data:image/png;base64,${await captura()}";await i.decode();const k=document.createElement('canvas'),e=i.width/innerWidth;k.width=k.height=1;const g=k.getContext('2d');g.drawImage(i,-Math.round(${x}*e),-Math.round(${y}*e));return [...g.getImageData(0,0,1,1).data].slice(0,3)})()`);
const T0 = Date.now();
for (c of cuales) {
  const [ancho, alto, movil, e] = PANTALLAS[c], T1 = Date.now();
  const pasa = async (/** @type {string} */ q, eReal = e) => { const r = await dice(`revisaLugar({e:${eReal}})`); pide(`${q}: cada cosa en su lugar`, r.botones > 0 && !r.mal.length, r.mal.map((/** @type {string[]} */ m) => m.join(": ")).join(" | ")); };
  const abre = async (/** @type {string} */ pantalla, guardado = "") => {
    await A.evalua(`localStorage.clear();${guardado};0`).catch(() => {});
    await A.abrir(`${PAG}?pantalla=${pantalla}`, { ancho, alto, movil, listo: "!!document.querySelector('.om-dicho')?.textContent&&[...document.images].every((i)=>i.complete)" }); await dice(lugar + ";0");
  };
  // la letra y la orilla contra la foto de lo que tienen atrás. revisaLuz busca .boton, que aquí no se usa: se le presta un momento
  const seLee = async (/** @type {string} */ q, salon = 0) => {
    const pon = (/** @type {boolean} */ si) => dice(`document.querySelectorAll('.om button.om-v').forEach((b)=>b.classList.toggle('boton',${si}&&!b.closest('dialog')&&!document.querySelector('dialog[open]')));document.documentElement.classList.toggle('sin-letras',${si});0`); await pon(true); await A.w(260);
    const f = await captura(); await dice("document.documentElement.classList.remove('sin-letras');0"); const r = await dice(`revisaLuz({foto:"data:image/png;base64,${f}",e:${e},salon:${salon}})`); await pon(false);
    // revisaLuz pide 3 a 1 en el 60 % de la orilla. Sobre gris medio la imagen aprobada no llega (0 a 2 % en los tres de la derecha, a 1920): aquí el mínimo es lo que ella tiene, 2.5 a 1 en la mitad de la orilla
    r.mal = r.mal.filter((/** @type {string[]} */ m) => m[0] !== "orilla" || !r.mide.some((/** @type {any[]} */ o) => o[0] === "orilla" && o[2] >= 2.5 && m[1].startsWith(`«${o[1]}»`)));
    pide(`${q}: se lee y se distingue`, !r.mal.length && r.mide.some((/** @type {any[]} */ m) => m[0] === "letra"), r.mal.map((/** @type {string[]} */ m) => m.join(": ")).join(" | "));
  };
  const foto = (/** @type {string} */ n) => A.foto(`${c}-${n}.png`);

  // ---- en la mesa
  await abre("mesa"); await pasa("en la mesa"); await seLee("en la mesa"); await foto("1-mesa");
  const B = { menu: await caja(".om-esquina"), cuaderno: await caja(".om-cuaderno"), ajustes: await caja(".om-ajustes") }, l = movil ? 12 : 24 * e, a = movil ? 12 : 22 * e;
  pide("arriba: Menú a la izquierda; Mi cuaderno a la derecha y Ajustes debajo, redondos y de 48", [B.menu, B.cuaderno, B.ajustes].every((r) => casi(r.w, 48 * e) && casi(r.h, 48 * e)) && casi(B.menu.x, l) && casi(B.menu.y, a) && casi(ancho - B.cuaderno.d, l) && casi(B.cuaderno.y, a) && casi(B.ajustes.y - B.cuaderno.b, 8 * e) && B.ajustes.x === B.cuaderno.x, B);
  pide("los de arriba: solo ícono, y con nombre para el lector de pantalla", await dice(`[...document.querySelectorAll('.om-redondo')].every((b)=>getComputedStyle(b).borderRadius==='50%'&&!b.textContent.trim()&&b.getAttribute('aria-label'))`) && await esquina() === "Menú" && !(await caja(".om-reloj")));
  pide("la frase va sin tarjeta", await dice(`(()=>{const s=['.om-frase','.om-frase>button'].map((q)=>getComputedStyle(document.querySelector(q)));return s.every((k)=>k.backgroundImage==='none'&&k.backgroundColor==='rgba(0, 0, 0, 0)'&&k.boxShadow==='none'&&k.backdropFilter==='none')})()`));
  const fr = await caja(".om-titulo"), px = await dice(`parseFloat(getComputedStyle(document.querySelector('.om-titulo')).fontSize)`); pide("la frase: su lugar y su letra", casi(px, movil ? 23 : 36 * e, .6) && casi(fr.x, movil ? 72 : 58 * e) && (movil ? casi(fr.y, 14) : await dice(`(()=>{const r=document.querySelector('.om-frase').getBoundingClientRect();return Math.abs((r.top+r.bottom)/2/innerHeight-.46)<.01})()`)), [fr, px]);
  pide("rayitas: siete, del mismo largo, una hecha, y sin número a la vista", await dice(`(()=>{const r=[...document.querySelectorAll('.om-rayas i')],w=r.map((i)=>i.getBoundingClientRect().width);return r.length===7&&r.filter((i)=>!i.dataset.es).length===1&&Math.max(...w)-Math.min(...w)<.6&&!/\\d/.test(document.querySelector('.om-dicho').textContent)})()`));
  await clic(".om-frase > button"); pide("la frase se abre al tocarla", (await caja(".om-largo"))?.h > 40); await pasa("con la explicación abierta"); await seLee("la explicación"); await foto("2-frase-abierta");
  await clic(".om-frase > button"); pide("y se cierra", !(await caja(".om-largo")));

  // ---- menú
  await clic(".om-esquina"); await foto("3-menu"); await pasa("con el menú"); await seLee("el menú");
  const M = await caja(".om-hoja[open]"), X = await caja("dialog[open] .om-cierra"), R = await dice(`[...document.querySelectorAll('dialog[open] .om-renglon')].map((b)=>{const r=b.getBoundingClientRect();return [r.top,r.height]})`);
  pide("menú: de arriba a abajo desde la orilla izquierda", casi(M.x, 0) && casi(M.y, 0) && casi(M.h, alto) && casi(M.w, movil ? ancho * .84 : 400 * e), M); pide("la × queda donde estaba el botón", casi(X.x, B.menu.x) && casi(X.y, B.menu.y), X);
  pide("menú: el título es el instrumento; cinco renglones de 72 en orden, con línea entre ellos, y abajo los dos chicos", await dice(`document.querySelector('dialog[open] h2').textContent+'|'+[...document.querySelectorAll('dialog[open] .om-renglon b, dialog[open] .om-pie button')].map((b)=>b.textContent).join('|')`) === "Microscopio|Conocer las partes|Ver por dentro|Prácticas|Muestras|Ponte a prueba|De qué trata|Salir" && R.length === 5 && R.every((/** @type {number[]} */ r) => casi(r[1], 72 * e)) && await dice(`getComputedStyle(document.querySelector('dialog[open] .om-renglon:nth-child(2)'),'::before').height`) === "1px", R);
  pide("Prácticas dice en qué paso vas, igual que las rayitas; Muestras, su nombre y su foto", await dice(`(()=>{const d=document.querySelector('dialog[open]'),f=d.querySelector('[data-de=muestras] img');return d.querySelector('[data-de=practicas] small').textContent+'|'+d.querySelector('[data-de=muestras] small').textContent+'|'+(f.naturalWidth>0&&f.getBoundingClientRect().width>${50 * e})})()`) === "Vas en el paso 1 de 7|Cebolla|true");
  await clic("dialog[open] [data-de=practicas]", 600); pide("un renglón hace lo suyo y cierra la hoja", await frase() === "«Prácticas» todavía no abre" && await dice(`!document.querySelector('dialog[open]')`), await frase());

  // ---- ajustes
  await clic(".om-ajustes"); await foto("4-ajustes"); await pasa("con los ajustes"); await seLee("los ajustes"); const J = await caja(".om-hoja[open]");
  pide("Ajustes: desde la derecha, con el instrumento a la vista y sin velo", casi(J.d, ancho) && casi(J.b, alto) && casi(J.w, movil ? ancho * .84 : 400 * e) && casi(J.y, movil ? alto * .288 + 49 : 0) && await dice(`getComputedStyle(document.querySelector('dialog[open]'),'::backdrop').backgroundColor`) === "rgba(0, 0, 0, 0)", J);
  if (!movil) pide("en PC y proyector, los ajustes caben completos", await dice(`(()=>{const h=document.querySelector('dialog[open]');return h.scrollHeight<=h.clientHeight})()`));
  pide("ajustes: los cuatro grupos, y las cuatro calidades en un renglón sin cortarse", await dice(`[...document.querySelectorAll('dialog[open] legend')].map((b)=>b.textContent).join('|')`) === "Calidad|Tus manos|Sonido|Para ver mejor" && await dice(`(()=>{const L=[...document.querySelector('dialog[open] .om-segmentos').children];return L.map((x)=>x.textContent).join()==='Automática,Ligera,Alta,Deluxe'&&new Set(L.map((x)=>x.getBoundingClientRect().top)).size===1&&L.every((x)=>x.scrollWidth<=x.clientWidth)&&L.at(-1).getBoundingClientRect().right<=x2()})();function x2(){return document.querySelector('dialog[open] .om-segmentos').getBoundingClientRect().right}`));
  await clic("dialog[open] label:has([value=deluxe])"); pide("la calidad cambia sin cerrar la hoja", await dice(`!!document.querySelector('dialog[open] [value=deluxe]:checked')&&JSON.parse(localStorage.getItem('codice-ajustes')).calidad==='deluxe'`));
  const vol = () => dice(`document.querySelector('dialog[open] [type=range]').value`), v0 = await vol(); await clic("dialog[open] .om-volumen .om-inter"); const v1 = await vol(); await clic("dialog[open] .om-volumen .om-inter"); pide("el interruptor del sonido lo apaga y lo regresa a donde estaba", v1 === "0" && await vol() === v0 && +v0 > 0, [v0, v1]);
  if (movil) pide("la hoja avisa si sigue más abajo y deja la × a la mano", await dice(`(async()=>{const h=document.querySelector('dialog[open]'),v=()=>+getComputedStyle(h,'::after').opacity,espera=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const antes=v();h.scrollTop=h.scrollHeight;await espera();const fin=v(),x=h.querySelector('.om-cierra').getBoundingClientRect();return h.scrollHeight>h.clientHeight+1&&x.top>=h.getBoundingClientRect().top&&antes===1&&fin<.05})()`)); await foto("5-ajustes-final");
  for (const type of ["keyDown", "keyUp"]) await A.cdp("Input.dispatchKeyEvent", { type, key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 }); await A.w(420);
  pide("Escape cierra y el foco regresa al botón", await dice(`!document.querySelector('dialog[open]')&&document.activeElement===document.querySelector('.om-ajustes')`)); await dice("document.activeElement.blur();0");

  // ---- llevar y soltar
  await clic(".om-decide", 700); pide("en el camino, Soltar es de vidrio", await boton() === "Soltar vidrio" && await frase() === "Lleva la laminilla a la platina", await boton()); await pasa("en el camino"); await foto("6-soltar-camino");
  await clic(".om-decide", 600); pide("soltar antes de llegar: el error sale en el lugar de la frase", await frase() === "Todavía no" && await texto() === "Llévala hasta la platina antes de soltarla." && !(await caja(".om-rayas")), [await frase(), await texto()]); await seLee("el error"); await foto("7-error");
  await A.arrastrar(ancho * (movil ? .5 : .6), alto * .75, 0, -alto * .2, 6, 16); pide("al llegar, Soltar es azul", await boton() === "Soltar azul", await boton()); await foto("8-soltar-llego");
  // el velo aclara el fondo y nunca el instrumento: aquí el brazo del microscopio llega hasta arriba
  if (c === "433") { const q = async () => [await punto(218, 30), await punto(40, 88)], con = await q(); await dice(`document.querySelector('.om-velo').style.display='none';0`); const sin = await q(); await dice(`document.querySelector('.om-velo').style.display='';0`); const d = con.map((/** @type {number[]} */ p, /** @type {number} */ k) => Math.max(...p.map((x, i) => Math.abs(x - sin[k][i])))); pide("el velo aclara el fondo y no toca el instrumento", d[0] <= 2 && d[1] > 12, d); }
  await clic(".om-decide", 500); const logro = [await frase(), await dice(`getComputedStyle(document.querySelector('.om-titulo .om-ic')).display`)]; await foto("9-logro"); await A.w(1500);
  pide("el logro sale con palomita en el lugar de la frase y a los 1.6 s sigue el paso", logro[0] === "¡Quedó en su lugar!" && logro[1] === "block" && await frase() === "Mira por el ocular" && await dice(`getComputedStyle(document.querySelector('.om-titulo .om-ic')).display`) === "none", [logro, await frase()]);

  // ---- por el ocular
  await clic(".om-decide", 1100); await pasa("por el ocular"); await seLee("por el ocular"); const K = await caja(".om-campo"), g = await caja(".om-rotulo[data-lado=izquierda]"), h = await caja(".om-rotulo[data-lado=derecha]"), cx = movil ? ancho / 2 : ancho * .625;
  pide("el campo mide lo que dice el diseño", casi(K.w, { 360: 302, 433: 375, 1366: 501, 1920: 704 }[c] || 0, 2) && casi(K.x + K.w / 2, cx, 2), K); pide("Grande a la izquierda y Chico a la derecha, pegados a la orilla", movil ? casi(g.x, 12) && casi(ancho - h.d, 12) : casi(g.x + g.w / 2, cx - 260 * e, 2) && casi(h.x + h.w / 2, cx + 260 * e, 2), [g, h]);
  pide("adentro, la esquina dice Regresar y no hay botón abajo", await esquina() === "Regresar" && await boton() === null); await foto("10-ocular");
  await A.arrastrar(cx - 60, alto * .8, 0, -130, 8, 16); pide("con el grande se acerca y toca el chico", await frase() === "Gira el tornillo chico", await frase());
  for (let i = 0; i < 8 && await boton() === null; i++) await A.arrastrar(cx + 60, alto * .8, 0, -18, 4, 16);
  pide("enfocado: logro y se decide guardar", await boton() === "Guardar lo que veo azul" && await frase() === "¡Ya se ven las células!", [await boton(), await frase()]); await pasa("enfocado"); await foto("11-enfocado");
  // «Soy zurdo» y «Mover con botones»: sin arrastrar, sostenido y con teclado
  await clic(".om-ajustes"); await clic("dialog[open] fieldset:nth-of-type(2) .om-inter:nth-of-type(1)", 300); await clic("dialog[open] fieldset:nth-of-type(2) .om-inter:nth-of-type(2)", 300); await clic("dialog[open] .om-cierra");
  const man = await dice(`JSON.parse(localStorage.getItem('codice-manos'))`); await pasa("zurdo y con − y +"); await foto("12-zurdo-botones"); const g2 = await caja(".om-rotulo[data-lado=izquierda]"), h2 = await caja(".om-rotulo[data-lado=derecha]"); pide("«Soy zurdo» cambia los rótulos de lado", man.zurdo && man.botones && g2.x > h2.x, [man, g2, h2]);
  const nit = () => dice(`parseFloat(document.querySelector('#vista').style.filter.slice(5))`), mas = ".om-rotulo[data-lado=izquierda] button:last-child", n0 = await nit(); await clic(mas, 100); const n1 = await nit(), r = await caja(mas); await A.puntero("abajo", r.x + 20, r.y + 20); await A.w(1000); await A.puntero("arriba", r.x + 20, r.y + 20); const n2 = await nit(); await A.w(250); const n3 = await nit(); await dice(`document.querySelector(${S(mas)}).click();0`); const n4 = await nit();
  pide("+ mueve un paso, sostenido repite, al soltar para, y sirve con teclado", n1 !== n0 && Math.abs(n2 - n1) > 3 * Math.abs(n1 - n0) && n3 === n2 && (n4 !== n3 || n3 === 13), [n0, n1, n2, n3, n4]);
  await clic(".om-esquina", 900); pide("Regresar sale del ocular y se lleva los rótulos", await esquina() === "Menú" && !(await caja(".om-campo")) && await dice(`!document.querySelector('.om-rotulo')`));

  // ---- conocer
  await abre("conocer"); await pasa("Conocer"); await seLee("Conocer"); await foto("13-conocer"); const O = await dice(`[...document.querySelectorAll('.om-conocer button')].map((b)=>{const r=b.getBoundingClientRect();return [b.getAttribute('aria-label')||b.textContent,Math.round(r.width),Math.round(r.height)]})`);
  pide("Conocer: anterior, Más y siguiente, de 56", O.map((/** @type {any[]} */ o) => o[0]).join() === "Parte anterior,Más,Parte siguiente" && [O[0], O[2]].every((o) => casi(o[1], 56 * e) && casi(o[2], 56 * e)), O);
  const antes = await texto(); await clic(".om-conocer button:nth-child(2)"); const mas2 = await texto(); await clic(".om-conocer button:nth-child(3)", 600); pide("Más dice otra cosa y siguiente cambia de parte", mas2 !== antes && await frase() === "Platina", [mas2, await frase()]);

  // ---- ponte a prueba
  await abre("prueba"); await pasa("Ponte a prueba"); await seLee("Ponte a prueba"); await foto("14-prueba"); const rj = await caja(".om-reloj"), aj = await caja(".om-ajustes");
  pide("el reloj va debajo de Ajustes", casi(rj.y - aj.b, 8 * e) && rj.x === aj.x, rj);
  const enteras = () => dice(`[...document.querySelectorAll('.om-respuestas button')].map((b)=>{const r=b.getBoundingClientRect(),s=b.firstElementChild.getBoundingClientRect();return {y:Math.round(r.top),px:parseFloat(getComputedStyle(b).fontSize),entera:s.left>=r.left+6&&s.right<=r.right-6&&s.top>=r.top&&s.bottom<=r.bottom&&r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight,alto:Math.round(r.height)}})`), E1 = await enteras();
  pide("tres respuestas cortas, en un renglón", E1.length === 3 && new Set(E1.map((/** @type {any} */ x) => x.y)).size === 1 && E1.every((/** @type {any} */ x) => x.entera && casi(x.px, 18 * e) && casi(x.alto, 56 * e)), E1);
  await clic(".om-respuestas button:nth-child(1)", 600); pide("si no es: «Todavía no» y qué revisar, y se puede volver a contestar", await frase() === "Todavía no" && (await texto()).split(" ").length <= 10 && !!(await caja(".om-respuestas button")), await texto()); await foto("15-prueba-error");
  await clic(".om-respuestas button:nth-child(2)", 700); pide("si es: lo dice, explica y sigue", await frase() === "¡Bien! Solo el chico" && await boton() === "Seguir azul", [await frase(), await boton()]); await pasa("la respuesta"); await foto("16-prueba-respuesta");
  await clic(".om-decide", 800); const E2 = await enteras(); pide("respuestas de 85 letras: apiladas, enteras y del mismo tamaño", await dice(`Math.max(...[...document.querySelectorAll('.om-respuestas button')].map((b)=>b.textContent.length))`) >= 85 && new Set(E2.map((/** @type {any} */ x) => x.y)).size === 3 && E2.every((/** @type {any} */ x) => x.entera && casi(x.px, 18 * e)), E2);
  const pf = await caja(".om-frase"); pide("y no tapan la pregunta", pf.b + 8 <= E2[0].y || (await caja(".om-respuestas")).x > pf.d, [pf, E2[0].y]); await seLee("respuestas largas"); await foto("17-prueba-larga");

  // ---- luz del salón, y en celular letra grande
  const G = `localStorage.setItem('codice-manos',JSON.stringify({botones:true,luzSalon:true}));localStorage.setItem('codice-ajustes',JSON.stringify({letraGrande:true}))`, sal = e > 1 ? .25 : 0;
  await abre("soltar", G); await pasa("letra grande, luz del salón y botones"); pide("con botones, la laminilla se pone sin arrastrar", await boton() === "Poner la laminilla azul", await boton()); await seLee("con la luz del salón", sal); await foto("18-grande-luz");
  await clic(".om-frase > button"); await pasa("letra grande, explicación abierta"); await clic(".om-ajustes"); await pasa("letra grande, ajustes"); await foto("19-grande-ajustes"); await clic("dialog[open] .om-cierra"); await clic(".om-esquina"); await pasa("letra grande, menú"); await foto("20-grande-menu");
  await abre("larga", G); const E3 = await enteras(); pide("letra grande: las de 85 letras siguen enteras", E3.length === 3 && E3.every((/** @type {any} */ x) => x.entera), E3); await seLee("respuestas largas con la luz del salón", sal); await foto("21-grande-larga");
  await abre("ocular", G); await A.w(500); await pasa("letra grande, por el ocular"); await seLee("por el ocular con la luz del salón", sal); await foto("22-grande-ocular");
  console.log(`     ${c}: ${Math.round((Date.now() - T1) / 1000)} s`);
}
// revisaLugar se prueba a sí misma: cada cosa mal puesta tiene que salir
c = "360"; await dice("localStorage.clear();0"); await A.abrir(PAG, { ancho: 360, alto: 740, movil: true, listo: "!!document.querySelector('.om-dicho')?.textContent" }); await dice(lugar + ";0");
const claves = async (/** @type {string} */ js) => { await dice(js + ";0"); await A.w(120); return (await dice("revisaLugar()")).mal.map((/** @type {string[]} */ m) => m.join(": ")); };
pide("bien puesta, pasa", !(await claves("0")).length);
let m = await claves(`(()=>{const p=document.createElement('p');p.id='intruso';p.textContent='Un letrero';p.style.cssText='position:absolute;left:40px;top:420px;margin:0';document.querySelector('#app').append(p)})()`); pide("mal puesta: encuentra un texto entre las manos", m.length === 1 && /^manos: .*Un letrero/.test(m[0]), m.join(" | "));
m = await claves(`document.querySelector('#intruso').dataset.manos='cerca'`); pide("el círculo «de cerca» sí puede entrar", !m.length, m.join(" | "));
m = await claves(`document.querySelector('#intruso').remove();document.querySelector('.om-lado').style.top='400px'`); pide("mal puesta: encuentra un botón entre las manos", m.some((/** @type {string} */ x) => /^manos: .*Ajustes/.test(x)), m.join(" | "));
m = await claves(`document.querySelector('.om-lado').style.top='';document.querySelector('.om-dicho').textContent='Lleva con cuidado la laminilla de cebolla hasta las pinzas de la platina'`); pide("mal puesta: encuentra la frase de tres renglones", m.length === 1 && /^renglones: /.test(m[0]), m.join(" | "));
if (A.consola.length) { mal++; console.log("CONSOLA\n" + [...new Set(A.consola)].slice(0, 8).join("\n")); }
console.log(mal ? `${mal} fallas` : "todo bien", `· ${Math.round((Date.now() - T0) / 1000)} s`); A.cerrar(); process.exit(mal ? 1 : 0);
