// Capturas de las propuestas. Siempre con el semáforo:
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "captura-laboratorio" "node plantilla/laboratorio/pruebas/captura-laboratorio.mjs <carpeta> estante:movil:todo mesa:pc:tema=bio-8 ..."
//   <propuesta>:<movil|chico|tableta|pc|proyector>:<todo|materia=N|tema=id|toca=id|lista|busca=texto|maestro|llegada=ms|sin3d|quieto>
import { fileURLToPath } from "node:url";
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
const [salida, ...tareas] = process.argv.slice(2), raiz = fileURLToPath(new URL("../../..", import.meta.url)), A = await arrancar({ raiz, puerto: 8056, salida, gpu: true });
const TAM = { movil: { ancho: 390, alto: 844, movil: true, dpr: 2 }, pc: { ancho: 1366, alto: 768, movil: false, dpr: 1 }, tableta: { ancho: 1024, alto: 768, movil: true, dpr: 1 }, chico: { ancho: 360, alto: 640, movil: true, dpr: 2 }, proyector: { ancho: 1920, alto: 1080, movil: false, dpr: 1 } }; let antes = "";
for (const t of tareas) {
  const [cual, tam, que] = t.split(":"), [accion, dato] = que.split("="), llega = accion === "llegada"; A.consola.length = 0;
  await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: accion === "quieto" ? "reduce" : "no-preference" }] });
  await A.abrir(`plantilla/laboratorio/propuestas/?${cual}&prueba${llega ? "" : "&dentro"}${accion === "sin3d" ? "&sin3d" : ""}`, { ...TAM[tam], listo: "!!window.__lab" });
  if (!(await A.evalua("!!window.__lab"))) console.log(t, "NO CARGÓ");
  const v = (js) => A.evalua(`(()=>{const L=window.__lab;${js}})()`);
  if (llega) await v(`L.entrar();L.avanzar(${+dato / 1000})`); else if (accion !== "sin3d" && accion !== "quieto") await v("L.avanzar(1.2)");
  if (accion === "materia") await v(`L.irMateria(${dato});L.avanzar(2)`); if (accion === "tema") await v(`L.abrir("${dato}");L.avanzar(1.6)`); if (accion === "toca") await v(`L.tocar("${dato}");L.avanzar(1.2)`);
  if (accion === "lista" || accion === "busca") await v(`document.getElementById("abre-lista").click();${dato ? `const i=document.querySelector("#lista input");i.value="${dato}";i.oninput()` : ""}`); if (accion === "maestro") await v('document.getElementById("abre-maestro").click()');
  await A.w(700); await A.foto(t.replace(/[^\w.]+/g, "-") + ".png");
  const m = await v(`const chico=[...document.querySelectorAll("button,a,input")].filter(e=>e.checkVisibility({visibilityProperty:true})&&!e.closest("[inert]")).map(e=>[e,e.getBoundingClientRect()]).filter(([e,r])=>r.width&&(r.width<43.9||r.height<43.9)).map(([e,r])=>(e.textContent||e.ariaLabel).slice(0,20)+" "+Math.round(r.width)+"x"+Math.round(r.height));
    const corta=[...document.querySelectorAll(".tema:not(.fuera) span")].filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).map(e=>e.textContent);return JSON.stringify({...(L.estado?.()||{}),chico,corta,desborda:document.documentElement.scrollWidth>innerWidth})`);
  console.log(t, m, A.consola.length ? "CONSOLA " + [...new Set(A.consola)].slice(0, 6).join(" | ") : "");
}
A.cerrar(); process.exit(0);
