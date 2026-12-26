// Revisa en Chrome las cuatro pantallas: 44 px, nada encimado ni cortado, sin vidrio sobre vidrio, un solo acento,
// cuánto tapa la interfaz, cuánto desenfoque usa, y el uso con teclado.   Con el semáforo:
//   node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs F "interfaz" -- node plantilla/interfaz/pruebas/probar-interfaz.mjs
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os"; import { join } from "node:path"; import { fileURLToPath } from "node:url";
const A = await arrancar({ raiz: fileURLToPath(new URL("../../..", import.meta.url)), puerto: 8056, salida: process.argv[2] || join(tmpdir(), "interfaz") });
let mal = 0; const pide = (q, ok, dato = "") => { if (!ok) mal++; console.log(`${ok ? "bien " : "FALLA"} ${q}${dato ? " · " + dato : ""}`); };
const revisa = `(()=>{const e=document.querySelector('#escenario'),E=e.getBoundingClientRect(),ve=(x)=>x.checkVisibility({visibilityProperty:true,opacityProperty:true}),n=(x)=>(x.getAttribute('aria-label')||x.textContent).trim().slice(0,24),r=[];
  const tocables=[...e.querySelectorAll('button,input,a,summary')].filter(ve),caja=(x)=>x.getBoundingClientRect(),letras=(x)=>{const g=document.createRange();g.selectNodeContents(x);return g.getBoundingClientRect()};
  for(const b of tocables){const c=caja(b),p=b.closest('.pestanas'),fuera=p&&(c.right>caja(p).right+2||c.left<caja(p).left-2);if(c.width<44||c.height<44)r.push('chico: '+n(b)+' '+Math.round(c.width)+'×'+Math.round(c.height));if(fuera)continue;
    if(c.left<E.left-1||c.right>E.right+1||c.top<E.top-1||c.bottom>E.bottom+1)r.push('fuera: '+n(b));const t=document.elementFromPoint(c.x+c.width/2,c.y+c.height/2);if(t&&!b.contains(t)&&!t.contains(b))r.push('tapado: '+n(b)+' por '+(t.className||t.tagName));}
  for(const x of e.querySelectorAll('h1,h2,p,span,b,button'))if(ve(x)&&!x.closest('.pestanas,.senal,.ayudante')&&x.clientWidth&&x.scrollWidth>x.clientWidth+2)r.push('cortado: '+n(x));
  const bf=(x)=>getComputedStyle(x).backdropFilter!=='none',vid=[...e.querySelectorAll('*')].filter((x)=>ve(x)&&bf(x));const es=e.querySelector('.escena'),im=es.querySelector('img');if(es.clientHeight<E.height*.6||!im.naturalWidth||!im.style.transform)r.push('no se ve la escena');for(const v of vid)for(let q=v.parentElement;q&&q!==e;q=q.parentElement)if(bf(q))r.push('vidrio sobre vidrio: '+n(v));
  // nada se encima: las piezas sueltas entre sí, la etiqueta de la señal con las hojas y el texto con el borde de su botón
  const sueltas=[...e.querySelectorAll('.arriba > :not(.hueco),.lado > .medida,.mandos > *,.lado > .guia,.avisos > *,.portada h1,.portada .filas > *,.senal span')].filter(ve),suya=(x)=>x.tagName==='H1'?letras(x):caja(x),cruza=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2;
  sueltas.forEach((a,i)=>sueltas.slice(i+1).forEach((b)=>{if(cruza(suya(a),suya(b)))r.push('encimado: '+n(a)+' con '+n(b))}));
  for(const b of e.querySelectorAll('.boton:not(.ayudante)'))if(ve(b)){const c=letras(b),k=caja(b),aire=b.matches('.principal,.sobre')?6:-1;if(c.left<k.left+aire||c.right>k.right-aire)r.push('sin aire a los lados de su botón: '+n(b))}
  // 1.0: ningún botón a ras. Sus cuatro esquinas son redondas y ninguno toca la orilla de la pantalla
  for(const b of e.querySelectorAll('.boton')){if(!ve(b))continue;const s=getComputedStyle(b),c=caja(b);if([s.borderTopLeftRadius,s.borderTopRightRadius,s.borderBottomLeftRadius,s.borderBottomRightRadius].some((x)=>parseFloat(x)<10))r.push('sin esquinas: '+n(b));if(c.left<E.left+4||c.right>E.right-4||c.bottom>E.bottom-4)r.push('a ras: '+n(b))}
  const area=(l)=>{const m=new Uint8Array(6400);for(const x of l){const c=caja(x);for(let j=0;j<80;j++)for(let i=0;i<80;i++){const X=E.left+(i+.5)/80*E.width,Y=E.top+(j+.5)/80*E.height;if(X>c.left&&X<c.right&&Y>c.top&&Y<c.bottom)m[j*80+i]=1}}return Math.round(m.reduce((a,b)=>a+b,0)/64)};
  const acentos=[...e.querySelectorAll('.principal,.senal,.desliza.ahora')].filter(ve).length;
  return {r,acentos,tapa:area([...e.querySelectorAll('.sobre:not(.ayudante),.superficie,.aviso,.portada .boton')].filter(ve)),vidrio:area(vid),ancho:document.documentElement.scrollWidth-innerWidth}})()`;
for (const [t, ancho, alto, movil] of [["360×640", 360, 640, true], ["390×664", 390, 664, true], ["PC", 1366, 768, false], ["1920", 1920, 1080, false], ["proyector", 1280, 780, false]]) {
  await A.abrir("plantilla/interfaz/index.html", { ancho, alto, movil, listo: "!!document.querySelector('.sala .guia')" });
  if (t === "proyector") await A.evalua("document.querySelector('#o-proy').click()");
  for (const p of [0, 1, 2, 3]) {
    const x = await A.evalua(`(async()=>{document.querySelector('#pantalla').children[${p}].click();await new Promise(r=>setTimeout(r,350));return ${revisa}})()`);
    if (x.r.length) await A.foto(`falla-${ancho}-${p + 1}.png`);
    pide(`${t} pantalla ${p + 1}`, !x.r.length && x.acentos <= 1 && x.ancho <= 0 && x.tapa <= (ancho < 380 ? 48 : 45), `tapa ${x.tapa} %, desenfoca ${x.vidrio} %, acentos ${x.acentos}${x.ancho > 0 ? ", se desborda " + x.ancho : ""}${x.r.length ? "\n        " + x.r.join("\n        ") : ""}`);
  }
}
// el control de presentaciones manda Av Pág
await A.evalua("document.querySelector('#pantalla').children[1].click()"); const antes = await A.evalua("document.querySelector('#escenario .guia h2').textContent");
for (const type of ["keyDown", "keyUp"]) await A.cdp("Input.dispatchKeyEvent", { type, key: "PageDown", code: "PageDown", windowsVirtualKeyCode: 34 }); await A.w(500);
pide("en el proyector, Av Pág cambia de paso", antes !== await A.evalua("document.querySelector('#escenario .guia h2').textContent"), antes);
await A.evalua("document.querySelector('#o-proy').click()");
// teclado: Tab llega a todo y se nota; Escape cierra y regresa al botón que abrió
const tecla = async (key, code) => { for (const type of ["keyDown", "keyUp"]) await A.cdp("Input.dispatchKeyEvent", { type, key, code: key, windowsVirtualKeyCode: code }); await A.w(60); };
await A.evalua("document.querySelector('#pantalla').children[1].click();document.querySelector('#ver summary').focus()"); const vistos = [];
for (let k = 0; k < 12; k++) { await tecla("Tab", 9); vistos.push(await A.evalua("(()=>{const a=document.activeElement;return [a.className.split(' ').slice(0,2).join('.')||a.tagName, getComputedStyle(a).outlineStyle!=='none']})()")); }
pide("con Tab se llega a los controles y el foco se ve", vistos.filter((v) => v[1]).length >= 9, vistos.map((v) => v[0] + (v[1] ? "" : "(sin foco)")).join(" › "));
await A.evalua("document.querySelector('#escenario .porque-abre').focus()"); await tecla("Enter", 13); await A.evalua("document.querySelector('#escenario .porque-abre').click()"); const abierto = await A.evalua("!!document.querySelector('#escenario .panel')"); await tecla("Escape", 27);
pide("Escape cierra el panel y el foco regresa", abierto && await A.evalua("!document.querySelector('#escenario .panel')&&document.activeElement.classList.contains('porque-abre')"));
await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-transparency", value: "reduce" }, { name: "prefers-reduced-motion", value: "reduce" }] });
pide("con transparencia reducida el vidrio es un cuerpo lleno", await A.evalua("getComputedStyle(document.querySelector('#escenario .sobre')).getPropertyValue('--v-cuerpo').trim().startsWith('#')"));
pide("con movimiento reducido nada se mueve solo", await A.evalua("document.getAnimations().filter(a=>a.playState==='running').length===0"));
if (A.consola.length) { mal++; console.log("CONSOLA\n" + [...new Set(A.consola)].slice(0, 8).join("\n")); }
console.log(mal ? `${mal} fallas` : "todo bien"); A.cerrar(); process.exit(mal ? 1 : 0);
