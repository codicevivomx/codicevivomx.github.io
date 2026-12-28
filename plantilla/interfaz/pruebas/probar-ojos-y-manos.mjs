// La interfaz única (kit/ojos-y-manos.js) en su ejemplo, usada como la usa un alumno: menú, ajustes, la frase, llevar, soltar, mirar, enfocar y regresar.
// En cada pantalla corre revisaLugar, y al final comprueba que revisaLugar sí encuentra algo en la zona de las manos y una frase de tres renglones.
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "ojos-y-manos" "node plantilla/interfaz/pruebas/probar-ojos-y-manos.mjs <carpeta> [360,433,1920]"
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { readFileSync } from "node:fs"; import { tmpdir } from "node:os"; import { join } from "node:path"; import { fileURLToPath } from "node:url";
const A = await arrancar({ raiz: fileURLToPath(new URL("../../..", import.meta.url)), puerto: 8056, salida: process.argv[2] || join(tmpdir(), "ojos-y-manos") });
const cuales = (process.argv[3] || "360,433,1920").split(",");
let mal = 0; const pide = (q, ok, dato = "") => { if (!ok) mal++; console.log(`${ok ? "bien " : "FALLA"} ${q}${dato && !ok ? " · " + dato : ""}`); };
const lugar = ["revisar-lugar.js", "revisar-luz.js"].map((n) => readFileSync(new URL(n, import.meta.url), "utf8")).join("\n"), PAG = "plantilla/interactivos/kit/ejemplos/ojos-y-manos.html";
const PANTALLAS = { 360: [360, 740, true, 1], 433: [433, 872, true, 1], 1366: [1366, 768, false, 1], 1920: [1920, 1080, false, 1.65] };
const clic = async (s, ms = 650) => { const p = await A.evalua(`(()=>{const x=[...document.querySelectorAll(${JSON.stringify(s)})].find((b)=>b.checkVisibility({visibilityProperty:true}));if(!x)return null;const r=x.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()`); if (!p) { pide(`existe ${s}`, false); return; } await A.toque(p[0], p[1], ms); };
const dice = (js) => A.evalua(js), frase = () => dice(`document.querySelector('.om-dicho').textContent`), boton = () => dice(`(()=>{const b=document.querySelector('.om-decide');return b.hasAttribute('data-fuera')?null:b.lastElementChild.textContent+(b.matches('.principal')?' azul':' vidrio')})()`);
const T0 = Date.now();
for (const c of cuales) {
  const [ancho, alto, movil, e] = PANTALLAS[c];
  const pasa = async (q, eReal = e) => { const r = await dice(`revisaLugar({e:${eReal}})`); pide(`${c} ${q}: cada cosa en su lugar`, r.botones > 0 && !r.mal.length, r.mal.map((m) => m.join(": ")).join(" | ")); };
  const abre = async (guardado = "") => { await A.abrir(PAG, { ancho, alto, movil, listo: "document.readyState==='complete'" }); await dice(`localStorage.clear();${guardado}0`); await A.abrir(PAG, { ancho, alto, movil, listo: "!!document.querySelector('.om-dicho')?.textContent&&[...document.images].every((i)=>i.complete)" }); await dice(lugar + ";0"); };
  // la letra y la orilla contra la foto de lo que tienen atrás. revisaLuz busca .boton, que aquí no se usa: se le presta un momento
  const seLee = async (q, salon = 0) => { const pon = (si) => dice(`document.querySelectorAll('.om > button.om-v').forEach((b)=>b.classList.toggle('boton',${si}));document.documentElement.classList.toggle('sin-letras',${si});0`); await pon(true); await A.w(300);
    const f = (await A.cdp("Page.captureScreenshot", { format: "png" })).result.data; await dice("document.documentElement.classList.remove('sin-letras');0"); const r = await dice(`revisaLuz({foto:"data:image/png;base64,${f}",e:${e},salon:${salon}})`); await pon(false);
    pide(`${c} ${q}: se lee y se distingue`, !r.mal.length && r.mide.some((m) => m[0] === "letra") && r.mide.filter((m) => m[0] === "orilla").length > 1, r.mal.map((m) => m.join(": ")).join(" | ") || "solo midió " + r.mide.map((m) => m.slice(0, 2).join(" ")).join(", ")); };
  const foto = (n) => A.foto(`${c}-${n}.png`);
  await abre();
  await pasa("en la mesa"); await seLee("en la mesa"); await foto("1-mesa");
  pide(`${c} esquina: Menú en la mesa, y nada que decidir`, await dice(`document.querySelector('.om-esquina').getAttribute('aria-label')==='Menú'`) && await boton() === null);
  pide(`${c} rayitas: cinco, una prendida, y sin número a la vista`, await dice(`(()=>{const r=[...document.querySelectorAll('.om-rayas i')].map((i)=>i.dataset.es).join();return r==='ahora,falta,falta,falta,falta'&&!/\\d/.test(document.querySelector('.om-dicho').textContent)})()`));
  await clic(".om-frase > button"); pide(`${c} la frase se abre al tocarla`, await dice(`document.querySelector('.om-largo').getBoundingClientRect().height>40`)); await pasa("con la explicación abierta"); await foto("2-frase-abierta");
  await clic(".om-frase > button"); pide(`${c} y se cierra`, await dice(`document.querySelector('.om-largo').getBoundingClientRect().height<1`));
  await clic(".om-esquina"); await foto("3-menu"); await pasa("con el menú");
  pide(`${c} menú: cinco renglones en orden, y abajo los dos chicos`, await dice(`[...document.querySelectorAll('dialog[open] .om-lista button')].map((b)=>b.textContent).join('|')`) === "Conocer las partes|Ver por dentro|Prácticas|Muestras|Ponte a prueba|De qué trata|Salir");
  pide(`${c} el menú sale de la izquierda`, await dice(`document.querySelector('dialog[open]').dataset.lado`) === "izquierda");
  await clic("dialog[open] .om-lista button:nth-child(3)"); pide(`${c} un renglón hace lo suyo y cierra la hoja`, await frase() === "Aquí se abre «Prácticas»" && await dice(`!document.querySelector('dialog[open]')`), `${await frase()} · ${await dice("!!document.querySelector('dialog[open]')")}`);
  await clic(".om-ajustes"); await foto("4-ajustes"); await pasa("con los ajustes"); pide(`${c} los ajustes caben completos`, await dice(`(()=>{const h=document.querySelector('dialog[open]'),r=h.getBoundingClientRect();return h.scrollHeight<=h.clientHeight&&r.bottom<=innerHeight})()`), await dice(`(()=>{const h=document.querySelector('dialog[open]');return h.scrollHeight+' de '+h.clientHeight})()`));
  pide(`${c} ajustes: Calidad, Tus manos, Sonido y Para ver mejor`, await dice(`[...document.querySelectorAll('dialog[open] legend')].map((b)=>b.textContent).join('|')`) === "Calidad|Tus manos|Sonido|Para ver mejor" && await dice(`document.querySelector('dialog[open]').dataset.lado`) === "derecha");
  await clic("dialog[open] label:has([value=deluxe])"); pide(`${c} la calidad cambia sin cerrar la hoja`, await dice(`!!document.querySelector('dialog[open] [value=deluxe]:checked')&&JSON.parse(localStorage.getItem('codice-ajustes')).calidad==='deluxe'`)); await foto("5-ajustes-deluxe");
  await A.cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 }); await A.cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 }); await A.w(500);
  pide(`${c} Escape cierra y el foco regresa al botón`, await dice(`!document.querySelector('dialog[open]')&&document.activeElement===document.querySelector('.om-ajustes')`)); await dice("document.activeElement.blur();0");
  // llevar la laminilla
  const L = await dice(`(()=>{const r=document.querySelector('#laminilla').getBoundingClientRect(),m=document.querySelector('#marco');return {x:r.left+r.width/2,y:r.top+r.height/2,d:m.clientHeight*(innerWidth<900?.1195:.1525),dx:m.clientWidth*(innerWidth<900?.0017:-.0178)}})()`);
  await A.arrastrar(L.x, L.y, 0, -L.d * .45, 6, 16); await pasa("en el camino"); pide(`${c} en el camino, Soltar es de vidrio y sigue ahí al levantar el dedo`, await boton() === "Soltar vidrio" && await frase() === "Llévala debajo del objetivo", `${await boton()}`); await foto("6-soltar-camino");
  await A.arrastrar(L.x, L.y - L.d * .45, L.dx, -L.d * .55, 6, 16); pide(`${c} al llegar, Soltar es azul`, await boton() === "Soltar azul", `${await boton()}`); await foto("7-soltar-llego");
  await clic(".om-decide", 1300); pide(`${c} suelta y sigue «Mirar»`, await boton() === "Mirar azul" && await dice(`document.querySelector('#app').hasAttribute('data-puesta')`), `${await boton()}`); await foto("8-puesta");
  // por el ocular
  await clic(".om-decide", 1200); await pasa("por el ocular"); pide(`${c} adentro, la esquina dice Regresar y no hay botón abajo`, await dice(`document.querySelector('.om-esquina').getAttribute('aria-label')`) === "Regresar" && await boton() === null); await foto("9-dentro");
  const K = await dice(`(()=>{const r=document.querySelector('#perilla').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width]})()`);
  await A.arrastrar(K[0] + K[2] * .36, K[1], 0, -125, 8, 16); pide(`${c} con el grande se acerca y toca el chico`, await frase() === "Afina con el tornillo chico", await frase());
  for (let i = 0; i < 6 && await boton() === null; i++) await A.arrastrar(K[0], K[1], 0, -18, 6, 16);
  pide(`${c} enfocado, se decide guardar`, await boton() === "Guardar lo que veo azul", `${await boton()}`); await pasa("enfocado"); await seLee("enfocado"); await foto("10-enfocado");
  // «Mover con botones»: sin arrastrar
  await clic(".om-ajustes"); await clic("dialog[open] .om-inter:has(input):nth-of-type(3)"); await clic("dialog[open] .om-cierra");
  await pasa("con − y +"); const nit = () => dice(`document.querySelector('#campo img').style.filter`), antes = await nit(); await foto("11-botones");
  await clic(".om-rotulo:nth-last-of-type(1) button:last-child", 300); pide(`${c} + mueve un paso`, await nit() !== antes, await nit());
  await clic(".om-esquina", 1100); pide(`${c} Regresar vuelve a la mesa`, await dice(`document.querySelector('.om-esquina').getAttribute('aria-label')==='Menú'&&!document.querySelector('.om-rotulo')`));
  // luz del salón, y en celular letra grande con − y +
  await abre(`localStorage.setItem('codice-manos',JSON.stringify({botones:true,luzSalon:true}));localStorage.setItem('codice-ajustes',JSON.stringify({letraGrande:true}));`);
  const eG = movil ? 1.18 : e; await pasa("letra grande, luz del salón y botones", eG); pide(`${c} con botones, la laminilla se pone sin arrastrar`, await boton() === "Poner la laminilla azul", `${await boton()}`); await seLee("con la luz del salón", e > 1 ? .25 : 0); await foto("12-letra-grande-luz");
  await clic(".om-frase > button"); await pasa("letra grande, explicación abierta", eG); await clic(".om-frase > button");
  await clic(".om-decide", 1300); await clic(".om-decide", 1200); await pasa("letra grande, por el ocular", eG); await seLee("por el ocular, con la luz del salón", e > 1 ? .25 : 0); await foto("13-letra-grande-dentro"); await clic(".om-ajustes"); await foto("14-letra-grande-ajustes");
  // el difuminado de abajo solo sale si la hoja sigue, y se quita al llegar al final
  pide(`${c} la hoja avisa si sigue más abajo y deja la × a la mano`, await dice(`(async()=>{const h=document.querySelector('dialog[open]'),v=()=>+getComputedStyle(h,'::after').opacity,espera=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const sigue=h.scrollHeight>h.clientHeight+1;await espera();const antes=v();h.scrollTop=h.scrollHeight;await espera();const fin=v(),x=h.querySelector('.om-cierra').getBoundingClientRect();return x.top>=h.getBoundingClientRect().top&&(sigue?antes===1&&fin<.05:antes===0)})()`)); await foto("15-letra-grande-ajustes-final");
  console.log(`     ${c}: ${Math.round((Date.now() - T0) / 1000)} s`);
}
// revisaLugar se prueba a sí misma: cada cosa mal puesta tiene que salir
await A.abrir(PAG, { ancho: 360, alto: 740, movil: true, listo: "!!document.querySelector('.om-dicho')?.textContent" }); await dice("localStorage.clear();0"); await dice(lugar + ";0");
const claves = async (js) => { await dice(js + ";0"); await A.w(120); return (await dice("revisaLugar()")).mal.map((m) => m.join(": ")); };
pide("bien puesta, 360 pasa", !(await claves("0")).length);
let m = await claves(`(()=>{const p=document.createElement('p');p.id='intruso';p.textContent='Un letrero';p.style.cssText='position:absolute;left:40px;top:420px;margin:0';document.querySelector('#app').append(p)})()`); pide("mal puesta: encuentra un texto entre las manos", m.length === 1 && /^manos: .*Un letrero/.test(m[0]), m.join(" | "));
m = await claves(`document.querySelector('#intruso').dataset.manos='cerca'`); pide("el círculo «de cerca» sí puede entrar", !m.length, m.join(" | "));
m = await claves(`document.querySelector('#intruso').remove();document.querySelector('.om-ajustes').style.top='400px'`); pide("mal puesta: encuentra un botón entre las manos", m.some((x) => /^manos: .*Ajustes/.test(x)), m.join(" | "));
m = await claves(`document.querySelector('.om-ajustes').style.top='';document.querySelector('.om-dicho').textContent='Lleva con cuidado la laminilla de cebolla hasta las pinzas de la platina'`); pide("mal puesta: encuentra la frase de tres renglones", m.length === 1 && /^renglones: /.test(m[0]), m.join(" | "));
if (A.consola.length) { mal++; console.log("CONSOLA\n" + [...new Set(A.consola)].slice(0, 8).join("\n")); }
console.log(mal ? `${mal} fallas` : "todo bien", `· ${Math.round((Date.now() - T0) / 1000)} s`); A.cerrar(); process.exit(mal ? 1 : 0);
