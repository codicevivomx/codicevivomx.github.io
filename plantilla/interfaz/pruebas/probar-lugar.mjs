// La prueba del lugar se prueba a sí misma: una pantalla bien puesta (escena clara y oscura, en 360, 433, PC y proyector) pasa, y una mal puesta falla por cada cosa.
// De paso revisa que el ayudante sea oscuro en la escena clara y deja las capturas para mirarlas.   Con el semáforo:
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "lugar" -- node plantilla/interfaz/pruebas/probar-lugar.mjs <carpeta>
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { readFileSync } from "node:fs"; import { tmpdir } from "node:os"; import { join } from "node:path"; import { fileURLToPath } from "node:url";
const A = await arrancar({ raiz: fileURLToPath(new URL("../../..", import.meta.url)), puerto: 8056, salida: process.argv[2] || join(tmpdir(), "interfaz-lugar") });
let mal = 0; const pide = (q, ok, dato = "") => { if (!ok) mal++; console.log(`${ok ? "bien " : "FALLA"} ${q}${dato ? " · " + dato : ""}`); };
const lugar = readFileSync(new URL("revisar-lugar.js", import.meta.url), "utf8");
/** la pantalla de ejemplo: lo que hay que mirar es la escala, a la derecha del centro */
const monta = (tema, e, cel) => `(()=>{document.body.className='';document.documentElement.style.background='#fafafa';document.body.innerHTML=\`<main class="ax" data-tema="${tema}" ${e > 1 ? 'data-tamano="proyector"' : ""} style="position:fixed;inset:0;background:${tema === "claro" ? `#fafafa url(fondos/mesa-${cel ? "cel" : "pc"}.webp) center/cover` : "#0f1c26"}">
  \${P.boton("Balanza",{icono:"regresar",clase:"sobre regresar",style:"position:absolute;left:var(--s3);top:var(--s3)","aria-label":"Regresar"})}
  <div style="position:absolute;right:var(--s3);top:var(--s3);display:grid;gap:var(--s2)">\${P.icono("Cuaderno","cuaderno",{clase:"sobre redondo"})}\${P.icono("Ajustes","ajustes",{clase:"sobre redondo"})}</div>
  \${ayudante("ojo",{nombre:"Sube los ojos",hacia:"arriba",estado:"mueve",estilo:"position:absolute;left:16%;top:56%"})}\${ayudante("mano",{nombre:"Lleva el vaso",hacia:"abajo",estado:"mueve",estilo:"position:absolute;left:${cel ? 34 : 40}%;top:32%"})}\${ayudante("asa",{numero:54,nombre:"Tu predicción",hacia:"arriba",estado:"mueve",estilo:"position:absolute;left:66%;top:44%"})}\${ayudante("lupa",{nombre:"Mira de cerca",estado:"logrado",estilo:"position:absolute;left:${cel ? 78 : 88}%;top:56%"})}
  <div style="position:absolute;bottom:var(--s3);display:grid;gap:var(--s2);${cel ? "inset-inline:var(--s3)" : "left:var(--s5);width:calc(380px*var(--e))"}"><div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--s2)">\${P.boton("Leer los brazos",{clase:"sobre"})}\${P.boton("Muestra",{clase:"sobre"})}</div>\${P.boton("Pesar",{clase:"principal"})}</div></main>\`})()`;
const zona = `(()=>{const W=innerWidth,H=innerHeight;return [{left:W*.5,right:W*.62,top:H*.2,bottom:H*.7,que:'la escala'}]})()`;
for (const [t, ancho, alto, movil, e] of [["360", 360, 740, true, 1], ["433", 433, 872, true, 1], ["pc", 1366, 768, false, 1], ["proyector", 1920, 1080, false, 1.65]]) {
  await A.abrir("plantilla/interfaz/index.html", { ancho, alto, movil, listo: "!!document.querySelector('.sala .guia')&&typeof ayudante==='function'" }); await A.evalua(lugar + ';addEventListener("resize",(e)=>e.stopImmediatePropagation(),true);0');      // el muestrario ya no está: que no reaccione a un cambio de tamaño que llegue tarde
  for (const tema of ["claro", "oscuro"]) {
    await A.evalua(monta(tema, e, movil) + ";0"); await A.w(350);
    const r = await A.evalua(`revisaLugar({protegidas:${zona},e:${e}})`); pide(`${t} ${tema}: bien puesta, pasa`, r.botones === 10 && !r.mal.length, `${r.botones} botones${r.mal.length ? " · " + r.mal.map((m) => m.join(": ")).join(" | ") : ""}`);
    const c = await A.evalua(`(()=>{const v=(s,p)=>getComputedStyle(document.querySelector(s)).getPropertyValue(p).trim(),t=(s)=>getComputedStyle(document.querySelector(s)).color;return {ay:v('.ayudante','--v-cuerpo'),ayT:t('.ayudante'),orilla:t('.regresar'),flecha:getComputedStyle(document.querySelector('.va')).stroke,luz:getComputedStyle(document.querySelector('.principal'),'::before').borderTopWidth,verde:t('.ayudante[data-estado=logrado]')}})()`);
    pide(`${t} ${tema}: ayudante oscuro, orilla ${tema}, azul con borde`, c.ayT === "rgb(255, 255, 255)" && /15 19 27/.test(c.ay) && c.orilla === (tema === "claro" ? "rgb(13, 16, 21)" : "rgb(255, 255, 255)") && c.flecha === (tema === "claro" ? "rgb(18, 22, 29)" : "rgb(255, 255, 255)") && parseFloat(c.luz) >= 1 && c.verde === "rgb(134, 243, 198)", JSON.stringify(c));
    await A.foto(`lugar-${t}-${tema}.png`);
  }
}
// mal puesta: cada falla se encuentra
await A.evalua(`(()=>{const q=(s)=>document.querySelector(s);q('.regresar').remove();q('.ayudante').style.left='52%';q('.ayudante.asa').style.cssText+=';left:auto;right:2px';document.querySelectorAll('.icono.redondo:not(.ayudante)')[0].style.cssText='width:30px;height:30px;min-width:0;min-height:0';
  const b=[...document.querySelectorAll('.boton')].find((x)=>x.textContent==='Muestra');b.classList.replace('sobre','principal');b.style.marginLeft='-6px';const h=document.createElement('p');h.className='ficha';h.textContent='tapa';h.style.cssText='position:absolute;left:52%;top:40%';q('main').append(h);const l=document.createElement('button');l.className='boton';l.textContent='Liso';l.style.cssText='position:absolute;left:30%;top:6%';q('main').append(l)})();0`);
const m = await A.evalua(`revisaLugar({protegidas:${zona},e:1.65}).mal`), clases = new Set(m.map((x) => x[0]));
for (const k of ["chico", "orilla", "sin vidrio", "tapa", "juntos", "dos azules", "sin regresar"]) pide(`mal puesta: encuentra «${k}»`, clases.has(k), m.filter((x) => x[0] === k).map((x) => x[1]).slice(0, 2).join(" | "));
if (A.consola.length) { mal++; console.log("CONSOLA\n" + [...new Set(A.consola)].slice(0, 8).join("\n")); }
console.log(mal ? `${mal} fallas` : "todo bien"); A.cerrar(); process.exit(mal ? 1 : 0);
