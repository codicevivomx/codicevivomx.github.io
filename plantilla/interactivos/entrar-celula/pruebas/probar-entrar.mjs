// Prueba de «Entrar a la célula» con toques reales (lección 1), a 360, 390 y 412 px, DPR 3. Espera condiciones, no tiempos
// fijos (lección 2). Hace el viaje completo con el dedo: acercarse al lente, enfocar, tocar una célula, mirar alrededor,
// agua con sal, agua, salir. Luego lo mismo con «reducir movimiento», con los botones y con el teclado.
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-entrar" "node plantilla/interactivos/entrar-celula/pruebas/probar-entrar.mjs <carpeta> [390] [calidad]"
import { fileURLToPath } from "node:url";
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";

const RAIZ = fileURLToPath(new URL("../../../", import.meta.url)), SAL = process.argv[2], ANCHOS = (process.argv[3] || "390").split(",").map(Number), CALIDAD = process.argv[4] || "ligera";
const ALTO = { 360: 640, 390: 844, 412: 915, 433: 936, 1366: 768, 1920: 1080 };
const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8074, gpu: process.env.GPU !== "0" });
let mal = 0;
const revisa = (n, ok, d = "") => { console.log(`${ok ? "bien" : "MAL "} · ${n}${d !== "" ? " · " + d : ""}`); if (!ok) mal++; };
const estado = async () => JSON.parse(await A.evalua("JSON.stringify(__entrar.estado())"));
/** espera a que se cumpla algo del estado; regresa el estado (o el último, si no llegó) */
async function espera(f, ms = 30000) { const t = Date.now(); let s; do { s = await estado(); if (f(s)) return s; await A.w(120); } while (Date.now() - t < ms); return { ...s, tarde: true }; }
const centro = async (sel) => JSON.parse(await A.evalua(`(()=>{const r=document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect();return JSON.stringify([r.x+r.width/2,r.y+r.height/2,r.width,r.height])})()`));
const toca = async (sel) => { const [x, y] = await centro(sel); await A.toque(x, y, 150); };
const pantalla = async (n) => {
  const r = JSON.parse(await A.evalua(`(()=>{const v=(e)=>e.getClientRects().length&&getComputedStyle(e).visibility!=="hidden";const h=document.getElementById("haz");
    return JSON.stringify({ancho:document.documentElement.scrollWidth-innerWidth,acentos:[...document.querySelectorAll(".principal")].filter(v).length,texto:v(h)?h.textContent.length:0,chicos:[...document.querySelectorAll("button,input")].filter(b=>v(b)&&!b.closest("dialog")&&b.getBoundingClientRect().height<43.5).map(b=>b.id),abajo:Math.round(innerHeight-document.querySelector(".abajo").getBoundingClientRect().bottom)})})()`));
  revisa(`${n}: una instrucción, un acento, botones de 44 px`, r.ancho <= 0 && r.acentos <= 1 && r.texto <= 70 && !r.chicos.length && r.abajo >= 0, JSON.stringify(r));
};
const foto = (n) => A.foto(`${n}.png`);
const responde = async (t) => { const c = JSON.parse(await A.evalua(`(()=>{const b=[...document.querySelectorAll("#pregunta button")].find((x)=>x.getClientRects().length&&x.textContent.trim()===${JSON.stringify(t)});if(!b)return "null";const r=b.getBoundingClientRect();return JSON.stringify([r.x+r.width/2,r.y+r.height/2])})()`)); if (!c) { revisa(`no está «${t}»`, false); return; } await A.toque(c[0], c[1], 150); };
const pregunta = async (n) => { const r = JSON.parse(await A.evalua(`(()=>{const c=document.querySelector("#pregunta > :not([hidden])"),k=c.getBoundingClientRect(),b=[...c.querySelectorAll("button")].map((x)=>x.getBoundingClientRect());return JSON.stringify({botones:b.length,bajo:Math.round(Math.min(...b.map((x)=>x.height))),fuera:k.left<0||k.right>innerWidth||k.bottom>innerHeight,alto:+(k.height/innerHeight).toFixed(2)})})()`)); revisa(`${n}: cabe, tres botones de 44 px y no tapa el viaje`, r.botones === 3 && r.bajo >= 44 && !r.fuera && r.alto < 0.42, JSON.stringify(r)); };

for (const ancho of ANCHOS) {
  const alto = ALTO[ancho], url = `interactivos/entrar-celula/index.html?calidad=${CALIDAD}`, op = { ancho, alto, dpr: ancho > 900 ? 1 : 3, movil: ancho <= 900, listo: "!!window.__entrar" }, N = (t) => `${ancho} · ${t}`;
  await A.abrir(url, op); await pantalla(N("portada"));
  revisa(N("el 3D no se pide hasta tocar"), !(await A.evalua('performance.getEntriesByType("resource").some(r=>/\\.glb|campo-/.test(r.name))')));
  // el sonido: se cuenta lo que de verdad se manda a tocar (Chrome va callado en las pruebas, pero el audio corre igual)
  await A.evalua('(()=>{window.__au={ctx:[],suenan:0};const C=window.AudioContext;window.AudioContext=class extends C{constructor(...a){super(...a);__au.ctx.push(this)}};const f=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...a){__au.suenan++;return f.apply(this,a)};return true})()');
  // la franja de abajo nunca se queda vacía: se mide, cuadro por cuadro, cuánto dura con sombra y sin nada que leer
  await A.evalua('(()=>{window.__fr={peor:0,va:0,donde:""};const a=document.querySelector(".abajo");let t0=performance.now();const f=(t)=>{const s=+getComputedStyle(a,"::before").opacity,v=Math.max(0,...[...a.children].map((c)=>{const k=getComputedStyle(c);return c.getClientRects().length&&k.visibility!=="hidden"?+k.opacity:0}));__fr.va=s>.35&&v<.1?__fr.va+t-t0:0;t0=t;if(__fr.va>__fr.peor){__fr.peor=__fr.va;__fr.donde=document.body.dataset.etapa}requestAnimationFrame(f)};requestAnimationFrame(f);return true})()');
  await toca("#b-haz"); let s = await espera((x) => x.etapa === "viaje", 60000); revisa(N("abre el microscopio"), s.etapa === "viaje"); { const au = JSON.parse(await A.evalua('JSON.stringify(__au.ctx.map((c)=>c.state))')); revisa(N("el primer toque enciende el sonido"), au.includes("running"), au.join(",") || "sin audio"); } await pantalla(N("microscopio"));
  await A.arrastrar(ancho / 2, alto * 0.55, 0, -alto * 0.1, 8, 25); await A.w(500); s = await estado(); revisa(N("un arrastre corto acerca un poco y ahí se queda"), s.etapa === "viaje" && s.p > 0.05 && s.p < 0.3, s.p.toFixed(2));
  await A.arrastrar(ancho / 2, alto * 0.6, 0, -alto * 0.45, 16, 25); s = await espera((x) => x.etapa === "campo"); revisa(N("el dedo lleva al lente"), s.etapa === "campo" && s.p === 1);
  revisa(N("llega borroso"), !s.nitido); await pantalla(N("campo borroso"));
  await A.toque(ancho / 2, alto * 0.5, 300); revisa(N("borroso no deja entrar"), (await estado()).etapa === "campo");
  { const [x, y, w] = await centro("#r-enfoque"), x0 = x - w / 2 + 17 + (w - 34) * 0.18, x1 = x - w / 2 + 17 + (w - 34) * 0.62; await A.arrastrar(x0, y, x1 - x0, 0, 14, 25); }
  s = await espera((x) => x.nitido, 4000); revisa(N("enfoca con el dedo"), s.nitido); await A.w(400); await foto(`${ancho}-a-campo`); await pantalla(N("campo nítido"));
  await A.toque(ancho / 2 + 2, alto / 2 - (ancho * 0.94) / 2 - 24, 200); revisa(N("tocar fuera del campo no entra"), (await estado()).etapa === "campo");
  await toca("#senal"); s = await espera((x) => x.etapa !== "campo", 3000); revisa(N("tocar la célula entra"), s.etapa === "entra" && s.elegida === "A", s.elegida);
  await espera((x) => x.e > 0.4); revisa(N("sale el letrero «es un modelo»"), !(await A.evalua('document.getElementById("letrero").hidden')) && (await A.evalua('document.getElementById("letrero").textContent')).includes("modelo"));
  s = await espera((x) => x.etapa === "dentro"); revisa(N("llega adentro"), s.etapa === "dentro" && s.V === 1); await pantalla(N("dentro"));
  await A.arrastrar(ancho * 0.7, alto * 0.45, -ancho * 0.4, 0, 12, 25); const s2 = await estado(); revisa(N("el dedo gira la vista"), Math.abs(s2.yaw - s.yaw) > 0.2, s2.yaw.toFixed(2));
  await A.arrastrar(ancho * 0.3, alto * 0.45, ancho * 0.4, 0, 12, 25); await foto(`${ancho}-b-dentro`);
  // moverse: tocar el núcleo, volver con la flecha; pellizcar, volver con dos toques
  const lejos = (a, b) => Math.hypot(...a.ojo.map((x, i) => x - b.ojo[i])), casa = await estado(); await toca("#b-regresar"); s = await espera((x) => x.etapa !== "dentro", 500); if (s.etapa !== "dentro") { revisa(N("(salió: ya estaba en el centro)"), true); await espera((x) => x.etapa === "viaje" && x.p === 0); await toca("#b-haz"); await espera((x) => x.etapa === "campo"); await toca("#senal"); await espera((x) => x.etapa === "dentro"); }
  { const [x, y] = await A.evalua("__entrar.donde()"); await A.toque(x, y, 100); s = await espera((x) => !x.viaja, 6000); revisa(N("tocar el núcleo lleva a él"), lejos(s, casa) > 12, lejos(s, casa).toFixed(0) + " µm"); await foto(`${ancho}-b2-nucleo`); }
  await toca("#b-regresar"); s = await espera((x) => lejos(x, casa) < 5, 6000); revisa(N("«Regresar» devuelve al centro, sin salir"), lejos(s, casa) < 5 && s.etapa === "dentro", lejos(s, casa).toFixed(1));
  await A.pellizco(ancho / 2, alto * 0.42, 60, 220); s = await estado(); revisa(N("pellizcar avanza hacia donde se mira"), lejos(s, casa) > 8, lejos(s, casa).toFixed(0) + " µm");
  await A.toque(ancho / 2, alto * 0.3, 60); await A.toque(ancho / 2, alto * 0.3, 100); s = await espera((x) => lejos(x, casa) < 5, 6000); revisa(N("dos toques devuelven al centro"), lejos(s, casa) < 5, lejos(s, casa).toFixed(1));
  // con la pregunta abierta, cuadro por cuadro: donde la gota y la tarjeta se cruzan, la gota va por detrás
  await A.evalua('(()=>{window.__tapa={cruza:0,encima:0};const g=document.querySelector("#gota"),q=document.getElementById("pregunta");const f=()=>{if(!q.hidden&&!g.hidden){const a=g.firstElementChild.getBoundingClientRect(),b=q.getBoundingClientRect();if(a.right>b.left&&a.left<b.right&&a.bottom>b.top&&a.top<b.bottom){__tapa.cruza++;if(getComputedStyle(g).zIndex!=="auto")__tapa.encima++}}requestAnimationFrame(f)};f();return true})()');
  // la gota, con el dedo: si apenas se mueve regresa; llevada arriba, pregunta; al contestar, cae
  { const aire = await A.evalua('(() => { const r = document.createRange(); r.selectNodeContents(document.getElementById("b-haz")); return Math.min(...[...r.getClientRects()].map((x) => x.left)) - document.querySelector("#gota > i").getBoundingClientRect().right; })()'); revisa(N("la gota no toca las letras del botón"), aire >= 5, aire); }
  { const [x, y] = await centro("#b-haz"); // el regreso se cuenta en cuadros: en una PC sin tarjeta gráfica (la nube) va a 2 cuadros por segundo y tarda segundos, pero son los mismos
    await A.evalua('(()=>{window.__reg=null;addEventListener("pointerup",()=>{let n=0;const t=performance.now(),f=()=>{n++;const d=__entrar.estado().gota.donde;if(d==="casa"||n>600)__reg={n,ms:Math.round(performance.now()-t),d};else requestAnimationFrame(f)};requestAnimationFrame(f)},{once:true,capture:true});return true})()');
    await A.arrastrar(x, y, 0, -40, 6, 25); s = await espera((q) => q.gota.donde === "casa", 20000); await A.w(150); const reg = JSON.parse(await A.evalua("JSON.stringify(__reg)"));
    revisa(N("la gota apenas movida regresa a su lugar"), s.gota.donde === "casa" && !s.pregunta && !s.modo && !!reg && reg.d === "casa" && (reg.ms < 800 || reg.n <= 20), JSON.stringify(reg));
    await A.arrastrar(x, y, 0, -alto * 0.55, 16, 25); s = await espera((q) => q.pregunta === "sal" && q.gota.donde === "arriba", 4000); revisa(N("llevada arriba con el dedo, pregunta antes de caer"), s.pregunta === "sal" && s.gota.donde === "arriba" && !s.modo); await foto(`${ancho}-c00-pregunta`); await pregunta(N("pregunta de la sal")); }
  await responde("Se hincha"); s = await espera((x) => x.bano > 0.35, 8000); revisa(N("la gota cae afuera y rodea antes de que el agua salga"), s.bano > 0.35 && s.V > 0.97, `rodea ${s.bano?.toFixed(2)} · V ${s.V.toFixed(2)}`); await foto(`${ancho}-c0-rodea`);
  { const n = await A.evalua("__au.suenan"); revisa(N("la gota suena al caer"), n > 0, `${n} sonidos desde el principio`); }
  s = await espera((x) => x.V < 0.9, 20000); revisa(N("con sal, el agua sale"), s.V < 0.9 && s.modo === "sal", s.V.toFixed(2)); await foto(`${ancho}-c-sale`);
  s = await espera((x) => x.modo === "seca", 30000); revisa(N("la membrana se despega"), s.modo === "seca" && s.V < 0.6 && s.T > 0.4, `V ${s.V.toFixed(2)}`); await pantalla(N("despegada")); await foto(`${ancho}-d-seca`);
  { const q = JSON.parse(await A.evalua("JSON.stringify(__tapa)")); revisa(N("la gota nunca queda sobre las opciones"), q.encima === 0, JSON.stringify(q)); }
  revisa(N("compara lo que dijo y da el porqué"), /^Predijiste: Se hincha\. Afuera había más sal/.test(s.comparo), s.comparo);
  await A.evalua('(()=>{let t=0;document.getElementById("b-haz").addEventListener("click",()=>{t=performance.now();const f=()=>{const p=document.getElementById("pregunta"),b=p.querySelectorAll(":scope > :not([hidden]) button");if(!p.hidden&&b.length===3&&+getComputedStyle(p).opacity>.98)window.__tarda=performance.now()-t;else requestAnimationFrame(f)};requestAnimationFrame(f)},{once:true});return true})()');
  await toca("#b-haz"); s = await espera((x) => x.pregunta === "agua" && x.gota.donde === "arriba", 4000); revisa(N("con el botón la gota sube sola y pregunta"), s.pregunta === "agua"); await pregunta(N("pregunta del agua")); { const t = await A.evalua("window.__tarda||9999"); revisa(N("la pregunta sale completa en menos de 0.6 s"), t < 600, Math.round(t) + " ms"); }
  await responde("Se vuelve a llenar"); s = await espera((x) => x.modo === "llena", 40000); revisa(N("con agua, regresa"), s.modo === "llena" && s.V > 0.99, s.V.toFixed(2)); await A.w(400); await pantalla(N("llena")); await foto(`${ancho}-d2-llena`);
  { const pg = JSON.parse(await A.evalua("__entrar.C.paginas().then((p) => JSON.stringify(p.map((x) => ({ h: x.hallazgo, foto: !!x.imagen, datos: x.datos }))))")); revisa(N("los tres descubrimientos quedan en el cuaderno, con foto"), pg.length === 3 && pg.every((x) => x.h && x.foto), JSON.stringify(pg)); const sal = pg.flatMap((x) => x.datos.filter((d) => d[0] === "Con sal").map((d) => d[1])); revisa(N("las dos páginas dicen lo mismo de la sal"), sal.length === 2 && sal[0] === sal[1], sal.join(" y ")); }
  revisa(N("Maitl, Tlamatini y Amatl sin nada raro"), (await A.evalua("__entrar.revisar().join(' · ')")) === "", await A.evalua("__entrar.revisar().join(' · ')"));
  await toca("#b-haz"); s = await espera((x) => x.etapa === "sale", 3000); s = await espera((x) => x.etapa === "viaje" && x.p === 0, 30000); revisa(N("sale por el lente al microscopio"), s.etapa === "viaje" && s.p === 0 && s.e === 0); await foto(`${ancho}-e-regreso`);
  revisa(N("al regresar, cierra con la vida real"), (await A.evalua('document.getElementById("haz").textContent')).includes("pepino")); await pantalla(N("regreso"));
  { const r = await A.evalua("__fr.peor"); revisa(N("la franja de abajo nunca se queda vacía"), r < 350, Math.round(r) + " ms · " + (await A.evalua("__fr.donde"))); }
  await A.w(900); await foto(`${ancho}-e1-pepino`); await A.w(1500); await foto(`${ancho}-e2-pepino`); await A.w(3600); await foto(`${ancho}-e3-pepino`);
  { const r = JSON.parse(await A.evalua('(()=>{const f=document.getElementById("pepino"),i=f.querySelector("img").getBoundingClientRect(),h=document.getElementById("haz").getBoundingClientRect();return JSON.stringify({ve:!f.hidden&&f.querySelector("img").naturalWidth>0,ancho:Math.round(i.width),aire:Math.round(h.top-i.bottom),arriba:Math.round(i.top)})})()')); revisa(N("el pepino sale junto a la frase, sin encimarse"), r.ve && r.ancho > 120 && r.aire >= 0 && r.arriba > 60, JSON.stringify(r)); }
  { const r = JSON.parse(await A.evalua("JSON.stringify(__caquiztli.registro())")), son = (q) => r.some((x) => JSON.stringify(x).includes(q)); revisa(N("suenan los tres momentos: enfocar, entrar al agua y la gota"), son("micro.gira") && son("termometro.sumerge") && son("ph/gota.cae"), `${r.length} en el registro`); }
  await toca("#b-cuaderno"); await A.w(500); revisa(N("«Cuaderno» abre con lo encontrado"), await A.evalua('document.querySelectorAll("dialog.cv-amatl[open] article").length') >= 3); { const q = await A.evalua('Promise.all([...document.querySelectorAll("dialog.cv-amatl .cv-amatl-pagina img")].map((i)=>i.decode().then(()=>i.naturalWidth===i.naturalHeight))).then((x)=>x.length===3&&x.every(Boolean))'); revisa(N("las fotos del cuaderno llenan su cuadro"), q); } await foto(`${ancho}-g-cuaderno`); await toca("dialog.cv-amatl [data-a=cerrar]"); await A.w(300);
  // otra vez, con botones y teclado
  await toca("#b-haz"); s = await espera((x) => x.etapa === "campo"); revisa(N("«Acercar» también llega"), s.etapa === "campo" && s.nitido); await A.evalua('document.getElementById("lienzo").focus()');
  for (const t of ["keyDown", "keyUp"]) await A.cdp("Input.dispatchKeyEvent", { type: t, key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
  s = await espera((x) => x.etapa === "dentro"); revisa(N("con Enter también se entra"), s.etapa === "dentro"); await toca("#b-regresar"); s = await espera((x) => x.etapa === "viaje" && x.p === 0); revisa(N("la flecha saca de la célula"), s.etapa === "viaje");
  await toca("#b-datos"); revisa(N("«De dónde sale» abre y trae fuentes"), (await A.evalua('document.getElementById("d-datos").open && document.querySelectorAll("#fuentes a").length')) >= 5); await foto(`${ancho}-f-fuentes`); await A.evalua('document.getElementById("d-datos").close()');
  // reducir movimiento: fundidos, sin viaje
  await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] }); await A.abrir(url, op); await toca("#b-haz"); await espera((x) => x.etapa === "viaje", 60000);
  await toca("#b-haz"); const vistos = new Set(); for (let i = 0; i < 25; i++) { const x = await estado(); vistos.add(x.p); if (x.etapa === "campo") break; await A.w(60); }
  revisa(N("reducir movimiento: salta con un fundido"), [...vistos].every((x) => x === 0 || x === 1) && vistos.has(1), [...vistos].join(",")); await A.cdp("Emulation.setEmulatedMedia", { features: [] });
}
const ruido = A.consola.filter((x) => !/favicon\.ico/.test(x));      // el servidor de prueba no tiene ícono
revisa("consola limpia", !ruido.length, ruido.slice(0, 4).join(" | "));
await A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
