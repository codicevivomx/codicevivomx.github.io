// captura-pagina.mjs — tiras de cuadros y capturas del inicio. Siempre con el semáforo:
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "captura-pagina" "node plantilla/pagina/pruebas/captura-pagina.mjs <carpeta> tira:microscopio:0.4:2.6 foto:movil:9 ..."
//   tira:<instrumento|todos>:<desde>:<hasta>[:<ms>]   hoja con un cuadro cada 40 ms (o los que diga), con el tiempo escrito
//   foto:<movil|pc|proyector>:<segundo>[:<toques>:<segundos después>]   toques: ids separados por +
import { fileURLToPath } from "node:url";
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
const [salida, ...tareas] = process.argv.slice(2), raiz = fileURLToPath(new URL("../../..", import.meta.url));
const A = await arrancar({ raiz, puerto: 8056, salida, gpu: true });
const TAM = { movil: { ancho: 390, alto: 844, movil: true, dpr: 2 }, pc: { ancho: 1366, alto: 768, movil: false, dpr: 1 }, proyector: { ancho: 1920, alto: 1080, movil: false, dpr: 1 } };
const abrir = (q, tam) => A.abrir(`plantilla/pagina/?prueba&calidad=alta${q}${process.env.FUENTE === "0" ? "" : "&fuente"}`, { ...tam, listo: "!!window.__pagina?.completa" });
const ir = (t) => A.evalua(`(()=>{const S=__pagina;while(S.T<${t}-1e-4)S.avanzar(1/60);S.dibujar();return S.T})()`);
const estado = async (que) => { if (!(await A.evalua("!!window.__pagina?.completa"))) console.log(que, "NO CARGÓ"); };
for (const t of tareas) {
  const [tipo, quien, ...r] = t.split(":"), nombre = t.replace(/[^\w.]+/g, "-") + ".png";
  if (tipo === "tira") {
    const [desde, hasta, ms = 40] = r.map(Number), n = Math.round((hasta - desde) / (ms / 1000)) + 1, todos = quien === "todos", w = todos ? 300 : 220, h = todos ? 260 : 240, cols = todos ? 5 : 8;
    await abrir(todos ? "" : `&solo=${quien}`, { ancho: 900, alto: 1000, movil: false, dpr: 1 }); await estado(t);
    await ir(Math.max(0, desde - 1 / 60));
    const alto = Math.ceil(n / cols) * h;
    await A.evalua(`(()=>{const S=__pagina,c=document.createElement("canvas"),L=document.getElementById("lienzo"),M=document.getElementById("escenario");c.width=${cols * w};c.height=${alto};const x=c.getContext("2d");x.fillStyle="#24272c";x.fillRect(0,0,c.width,c.height);x.font="600 13px sans-serif";
      const l=L.getBoundingClientRect(),m=M.getBoundingClientRect(),k=L.width/l.width,lado=Math.min(m.width,m.height*${w}/${h});
      for(let i=0;i<${n};i++){const t=${desde}+i*${ms / 1000};while(S.T<t-1e-4)S.avanzar(Math.min(1/60,t-S.T));S.dibujar();const X=i%${cols}*${w},Y=(i/${cols}|0)*${h};x.drawImage(L,(m.left-l.left+(m.width-lado)/2)*k,(m.top-l.top)*k,lado*k,m.height*k,X,Y,${w},${h});x.fillStyle="#fff";x.fillText(t.toFixed(2),X+6,Y+16)}
      document.body.replaceChildren(c);document.body.style.cssText="margin:0;overflow:hidden";})()`);
    await A.cdp("Emulation.setDeviceMetricsOverride", { width: cols * w, height: alto, deviceScaleFactor: 1, mobile: false }); await A.w(200); await A.foto(nombre);
  } else {
    await abrir("", TAM[quien]); await estado(t); await ir(+r[0]);
    if (r[1]) { await A.evalua(`"${r[1]}".split("+").forEach(i=>i&&document.querySelector('[data-id="'+i+'"]').click())`); await ir(+r[0] + +r[2]); }
    if (quien === "movil") { const H = await A.evalua("document.documentElement.scrollHeight"); await A.cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }); console.log("alto de la página", H); }
    await A.foto(nombre);
    console.log(t, await A.evalua(`(()=>{const S=__pagina,i=S.R.info;S.dibujar();return JSON.stringify({llamadas:i.render.calls,triangulos:i.render.triangles,programas:i.programs.length,ancho:document.documentElement.scrollWidth})})()`));
  }
}
if (A.consola.length) console.log("CONSOLA\n" + [...new Set(A.consola)].slice(0, 12).join("\n"));
A.cerrar(); process.exit(0);
