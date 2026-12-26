// Modo proyector de «Entrar a la célula»: con «Preparar para proyector» encendido, toda la letra crece con --e desde la portada;
// apagado, el celular y la PC se quedan igual. Mide la letra, que nada se encime y que nada se salga.
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-proyector" "node plantilla/interactivos/entrar-celula/pruebas/probar-proyector.mjs <carpeta> [433:no,1366:no,1024:si,1366:si,1920:si]"
import { fileURLToPath } from "node:url";
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";

const RAIZ = process.env.RAIZ || fileURLToPath(new URL("../../../", import.meta.url)), SAL = process.argv[2], CASOS = (process.argv[3] || "433:no,1366:no,1024:si,1366:si,1920:si").split(",").map((x) => x.split(":"));
const T = { 433: [936, 2.5, true], 1024: [768, 1, false], 1366: [768, 1, false], 1920: [1080, 1, false] };
const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8075, gpu: true });
let mal = 0; const revisa = (n, ok, d = "") => { console.log(`${ok ? "bien" : "MAL "} · ${n}${d ? " · " + d : ""}`); if (!ok) mal++; };
const hasta = async (f, n) => { for (let i = 0; i < 200; i++) { if (await A.evalua(f).catch(() => false)) return true; await A.w(100); } revisa(`${n}: llegó a tiempo`, false); return false; };
const mide = async () => JSON.parse(await A.evalua(`(()=>{
  const ve=(e)=>e&&e.getClientRects().length&&getComputedStyle(e).visibility!=="hidden", px=(e)=>Math.round(parseFloat(getComputedStyle(e).fontSize)*10)/10;
  const q=(s)=>[...document.querySelectorAll(s)].filter(ve), caja=(e)=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]};
  const cajas=[...q(".arriba > *"),...q(".letrero,.aviso-chico,.haz,.comparo,#enfoque,.pepino,#b-haz,.credito"),...q("#pregunta > *")].map((e)=>[e.id||e.className||e.tagName,caja(e)]);
  const choca=[],fuera=[];
  cajas.forEach(([n,a],i)=>{if(a[0]<-1||a[1]<-1||a[2]>innerWidth+1||a[3]>innerHeight+1)fuera.push(n);cajas.slice(i+1).forEach(([m,b])=>{if(Math.min(a[2],b[2])-Math.max(a[0],b[0])>1&&Math.min(a[3],b[3])-Math.max(a[1],b[1])>1)choca.push(n+"/"+m)})});
  const letra={};for(const s of [".haz",".chapa",".comparo",".letrero",".letrero b","#b-haz",".credito","#enfoque span","#pregunta button"]){const e=q(s)[0];if(e)letra[s]=px(e)}
  return JSON.stringify({e:getComputedStyle(document.body).getPropertyValue("--e").trim(),letra,choca,fuera})})()`));
const N = {};
for (const [ancho, modo] of CASOS) {
  const [alto, dpr, movil] = T[ancho], id = `${ancho}-${modo}`, quiere = modo === "si" || +ancho >= 1600 ? "1.65" : "1";
  await A.abrir("interactivos/entrar-celula/pepino.svg", { ancho: +ancho, alto, dpr, movil });      // misma dirección, sin la página: aquí se guarda el ajuste
  await A.evalua(`localStorage.setItem("codice-ajustes",JSON.stringify({modoClase:${modo === "si"}}))`);
  const ve = async (n) => { await A.w(450); const r = await mide(); N[`${id} ${n}`] = r; revisa(`${id} · ${n}: --e ${quiere}`, r.e === quiere, JSON.stringify(r.letra)); revisa(`${id} · ${n}: nada encimado ni fuera`, !r.choca.length && !r.fuera.length, [...r.choca, ...r.fuera.map((x) => "fuera " + x)].join(", ")); await A.foto(`${id}-${n}.png`); };
  await A.abrir("interactivos/entrar-celula/index.html?fuente&captura=1&calidad=ligera", { ancho: +ancho, alto, dpr, movil, listo: "!!window.__entrar" });
  await ve("0-portada");
  await A.evalua("__entrar.empezar().then(() => true)"); await hasta(`getComputedStyle(document.getElementById("lienzo")).opacity==="1"&&document.getElementById("fija").hidden`, id);
  const pon = (o) => A.evalua(`(()=>{__entrar.poner(${JSON.stringify({ V: 1, modo: "", flujo: 0, e: 0, p: 1, foco: 0, ...o })});__entrar.paso(0);return true})()`);
  await pon({ etapa: "viaje", p: 0 }); await ve("1-lejos");
  await pon({ etapa: "campo", foco: 9.2 }); await ve("2-enfoque");
  await pon({ etapa: "entra", e: 0.6 }); await A.evalua('document.getElementById("letrero").hidden=false'); await ve("3-letrero");
  await pon({ etapa: "dentro", e: 1 }); await A.evalua('document.getElementById("letrero").hidden=true'); await ve("4-dentro");
  await A.evalua('document.getElementById("b-haz").click()'); await hasta('!document.getElementById("pregunta").hidden', id); await ve("5-pregunta");
  await A.evalua('document.getElementById("b-datos").click()'); await A.w(300);
  revisa(`${id} · fuentes: el cuadro cabe`, await A.evalua('(()=>{const d=document.getElementById("d-datos"),r=d.getBoundingClientRect();return d.open&&r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight&&d.scrollWidth<=d.clientWidth})()')); await A.foto(`${id}-6-fuentes.png`);
}
await A.evalua('localStorage.removeItem("codice-ajustes")');
const ruido = A.consola.filter((x) => !/favicon\.ico/.test(x)); revisa("consola limpia", !ruido.length, ruido.slice(0, 4).join(" | "));
await A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
