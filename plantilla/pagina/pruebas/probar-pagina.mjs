// probar-pagina.mjs — comprueba y mide el inicio, ya armado, en Chrome. Tarda alrededor de un minuto. Siempre con el semáforo:
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-pagina" "node plantilla/pagina/pruebas/probar-pagina.mjs <carpeta>"
//   MEDIR=1 mide además la fluidez (sin eso, solo cuenta triángulos y llamadas); GPU=0 dibuja por software (el peor caso); CPU=6 frena el procesador
import { fileURLToPath } from "node:url";
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { contraste } from "./contraste.mjs";
const raiz = fileURLToPath(new URL("../../..", import.meta.url)), gpu = process.env.GPU !== "0", medida = process.env.MEDIR === "1", freno = medida ? +(process.env.CPU || 4) : 1;
const A = await arrancar({ raiz, puerto: 8056, salida: process.argv[2] || ".", gpu, comprimir: true });
let mal = 0; const ver = (ok, que) => { console.log(ok ? "  bien" : "  MAL ", que); if (!ok) mal++; };
const espera = async (e, tope = 20000) => { const t = Date.now(); while (Date.now() - t < tope) { if (await A.evalua(e).catch(() => false)) return true; await A.w(150); } return false; };
/** Espera a que se cumpla e en s segundos DE LA PÁGINA: ella avanza 0.05 s por cuadro como mucho, y en una máquina lenta los de reloj no alcanzan. Tope real, 2 minutos. */
const enPagina = async (e, s) => { const t = await A.evalua("__pagina.T"); await espera(`(${e})||__pagina.T>=${t + s}`, 120000); return !!(await A.evalua(e)); };
const listo = "!!window.__pagina?.completa", CEL = { ancho: 390, alto: 844, dpr: 3 };
const quieto = (si) => A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: si ? "reduce" : "no-preference" }] });
const toca = (id) => A.evalua(`document.querySelector('[data-id="${id}"]').click()`);
const cajas = "JSON.stringify([...document.querySelectorAll('h1,.hojas,.entradas,.entrar')].map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)}))";

await quieto(false);      // la máquina de GitHub (Windows Server) trae las animaciones apagadas; reducir movimiento se prueba aparte, abajo
console.log("== carga, en celular");
await A.abrir("plantilla/pagina/", { ...CEL, listo: "document.querySelector('h1')?.textContent==='Amoxtli'" });
const antes = await A.evalua("document.fonts.ready.then(()=>" + cajas + ")");
ver(await espera(listo), "carga completa");
console.log("  " + await A.evalua("(()=>{const r=performance.getEntriesByType('resource'),n=performance.getEntriesByType('navigation')[0],s=x=>Math.round(x.reduce((a,e)=>a+e.transferSize,0)/1024);return `peso ${s([...r,n])} KB (modelos ${s(r.filter(e=>/glb/.test(e.name)))}, código ${s(r.filter(e=>/\\.js/.test(e.name)))}, fuente ${s(r.filter(e=>/woff/.test(e.name)))}) · primer texto a los ${Math.round(performance.getEntriesByType('paint').at(-1).startTime)} ms`})()"));

console.log(medida ? `== fluidez (procesador ×${freno} más lento, ${gpu ? "tarjeta de video" : "dibujo por software"})` : "== cuentas (fluidez sin medir)");
await A.cdp("Emulation.setCPUThrottlingRate", { rate: freno });
const medir = (ms) => A.evalua(!medida ? "(()=>{const i=__pagina.R.info;return `${i.render.calls} llamadas, ${i.render.triangles} triángulos, ${i.memory.textures} texturas`})()" : `new Promise(ok=>{const S=__pagina,d=[],js=[],a=S.avanzar;let u=performance.now(),i=u;S.avanzar=x=>{const t=performance.now();a(x);js.push(performance.now()-t)};(function f(t){d.push(t-u);u=t;if(t-i<${ms})requestAnimationFrame(f);else{S.avanzar=a;d.shift();const o=x=>x.sort((a,b)=>a-b),p=(x,q)=>o(x)[Math.floor(x.length*q)]||0;ok(\`\${Math.round(1000*d.length/(t-i))} cuadros por segundo · cuadro típico \${p(d,.5).toFixed(1)} ms, 95 % en menos de \${p(d,.95).toFixed(1)} · cuentas \${p(js,.5).toFixed(1)} ms · calidad \${S.Q.nivel} · \${S.R.info.render.calls} llamadas, \${S.R.info.render.triangles} triángulos\`)}})(u)})`);
console.log("  entrada:", await medir(4000));
await espera("__pagina.T>11", 120000); console.log("  reposo: ", await medir(4000));
await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
ver(await A.evalua(cajas) === antes, "el título, la información y el botón no se movieron");

ver(await A.evalua("(()=>{let hay=0,solo=0;__pagina.E.traverse(o=>{const m=o.material;if(m?.userData?.tipo==='vidrio'){hay++;if(m.defines?.VIDRIO)solo++}});return hay>0&&!solo})()"), "el vidrio se pinta en su sola capa (con la del kit a medias, la probeta desaparece)");
console.log("== uso");
ver(await A.evalua("document.querySelectorAll('.toque').length") === 6, "cinco herramientas y la maqueta, con su botón");
await toca("estereoscopio"); ver(await enPagina("!__pagina.actores[3].manta.puesta", 9) && await A.evalua("document.querySelector('[data-id=estereoscopio]').getAttribute('aria-label')===TEXTOS.estereoscopio && document.getElementById('nombre').textContent===TEXTOS.estereoscopio"), "tocar la manta la quita y dice qué hay");
const placa = "document.getElementById('nombre')"; ver(await A.evalua(`(()=>{const n=${placa}.getBoundingClientRect();return ['mechero','microscopio'].every(i=>{const r=document.querySelector('[data-id='+i+']').getBoundingClientRect();return n.top>=r.bottom||n.left>=r.right||n.right<=r.left})})()`), "en el celular, el nombre no tapa ni el mechero ni el microscopio");
await A.w(3000); ver(await enPagina("!__pagina.actores[3].manta.grupo.visible", 3), "la manta que cayó deja de dibujarse"); ver(await A.evalua("!" + placa + ".classList.contains('puesta')"), "el nombre se va solo");
const t0 = await A.evalua("__pagina.T"); await toca("microscopio"); ver(await A.evalua(`__pagina.actores[0].toque>=${t0}`), "el microscopio responde al toque");
await A.evalua("document.getElementById('pausa').click()"); await A.w(200); const p = await A.evalua("__pagina.T"); await A.w(400); ver(await A.evalua("__pagina.T") === p, "la pausa detiene todo");
await A.evalua("document.getElementById('pausa').click()"); ver(await espera("__pagina.T>" + p, 9000), "y sigue donde se quedó");
await A.evalua("(()=>{const e=document.createElement('div');e.style.height='3000px';document.body.append(e);scrollTo(0,1e5)})()"); await A.w(300); const f = await A.evalua("__pagina.T"); await A.w(400); ver(await A.evalua("__pagina.T") === f, "fuera de pantalla no trabaja");
ver(await A.evalua("document.querySelector('.entrar').getAttribute('href')") === "../biblioteca/", "el botón lleva a la biblioteca");
ver(await A.evalua("(()=>{const a=[...document.querySelectorAll('.entradas a')],t=a.map(e=>e.offsetTop+'/'+e.offsetHeight+getComputedStyle(e).backgroundColor);return a.length===3&&t.every(x=>x===t[0])?Promise.all(a.map(e=>fetch(e.href).then(r=>r.ok))).then(x=>x.every(Boolean)):false})()"), "las tres entradas pesan lo mismo y sus páginas existen");
ver(await A.evalua("document.getElementById('sonido').getAttribute('aria-pressed')") === "false", "el sonido empieza apagado");

await A.evalua("scrollTo(0,0)"); await enPagina("scrollY<2&&__pagina.viaje.p===0", 9);
console.log("== contraste, 44 px y teclado");
const C = await contraste(A, ["h1", "h2", "#hoja-inicio p", ".entradas a", ".entrar", ".paso .ida"]); console.log("  " + JSON.stringify(C)); ver(Object.keys(C).length === 6 && Object.values(C).every((c) => c >= 4.5), "contraste de 4.5 o más en todos los textos, contra lo que de verdad hay detrás");
await A.evalua("window.__p=['.entrar','#paso','#pausa','#sonido'].every(q=>{const r=document.querySelector(q).getBoundingClientRect();return Math.min(r.width,r.height)>=44})&&[...document.querySelectorAll('.toque')].every(e=>e.offsetWidth>=44&&e.offsetHeight>=44)&&[...document.querySelectorAll('.entradas a')].every(e=>e.offsetWidth>=44&&e.offsetHeight>=44)"); ver(await A.evalua("__p"), "todo lo que se toca mide 44 px o más");
await A.evalua("localStorage.clear()"); await A.abrir("plantilla/pagina/", { ...CEL, listo }); await espera("__pagina.T>11", 120000);
const tecla = async (key, vk) => { for (const type of ["keyDown", "keyUp"]) await A.cdp("Input.dispatchKeyEvent", { type, key, code: key, windowsVirtualKeyCode: vk, ...(type === "keyDown" && key === "Enter" ? { text: "\r" } : {}) }); await A.w(120); };
const orden = []; for (let i = 0; i < 13; i++) { await tecla("Tab", 9); orden.push(await A.evalua("(()=>{const e=document.activeElement,s=getComputedStyle(e);return (e.dataset.id||e.dataset.mundo||e.id||(e.matches('.entrar')?'entrar':e.className))+(s.outlineStyle==='solid'&&parseFloat(s.outlineWidth)>=3?'':' SIN FOCO')})()")); }
ver(orden.join() === "pausa,sonido,microscopio,mechero,probeta,estereoscopio,balanza,templo,microscopio,mechero,templo,entrar,paso", "con Tab se llega a todo y se ve dónde estás: " + orden.join(" → "));
await A.evalua("document.querySelector('[data-id=balanza]').focus()"); await tecla("Enter", 13); ver(await espera("!__pagina.actores[4].manta.puesta", 3000), "Enter destapa la balanza");

await A.evalua("localStorage.clear()"); await A.abrir("plantilla/pagina/", { ...CEL, listo }); await espera("__pagina.T>11", 120000);
await A.evalua("document.querySelector('.entradas a:last-child').click()"); await A.w(700); ver(await A.evalua("document.getElementById('inicio').classList.contains('cruzando')&&getComputedStyle(document.querySelector('.entrar').closest('.capa > *')).opacity<.05"), "al cruzar, los textos se apartan");
await tecla("Escape", 27); await A.w(500); ver(await A.evalua("!document.getElementById('inicio').classList.contains('cruzando')&&/plantilla.pagina/.test(location.pathname)"), "Escape cancela el cruce");
await A.evalua("document.querySelector('.entradas a:last-child').click()"); ver(await espera("/tenochtitlan/.test(location.pathname)", 9000), "la cámara cruza y abre Tenochtitlan");
console.log("== tamaños");
for (const [ancho, alto, movil] of [[360, 740, true], [360, 600, true], [390, 664, true], [390, 844, true], [412, 915, true], [820, 1180, true], [1024, 768, false], [1366, 768, false], [1920, 1080, false]]) {
  await A.abrir("plantilla/pagina/?prueba", { ancho, alto, movil, dpr: 1, listo });
  const m = await A.evalua(`(()=>{const b=q=>document.querySelector(q).getBoundingClientRect(),f=q=>parseFloat(getComputedStyle(document.querySelector(q)).fontSize),i=b('.hojas'),h=b('h1'),e=b('.escenario'),n=b('.entrar'),s=b('.paso');
    return {ancho:document.documentElement.scrollWidth<=innerWidth,sinBajar:n.bottom<=innerHeight&&s.bottom<=innerHeight,letra:Math.min(f('.hojas p'),f('.entrar'),f('.paso')),dentro:i.right<=innerWidth&&i.left>=0,pc:innerWidth>=900?i.bottom<=innerHeight&&h.top>=0&&h.bottom<=i.top+4&&e.right<=i.left+40:h.bottom<=e.top+12&&e.bottom<=i.top+1}})()`);
  ver(m.ancho && m.sinBajar && m.letra >= 18 && m.dentro && m.pc, `${ancho}×${alto} ${JSON.stringify(m)}`);
}
console.log("== reducir movimiento");
await quieto(true); await A.abrir("plantilla/pagina/", { ...CEL, listo });
const q = await A.evalua("__pagina.T"); await A.w(600);
ver(q > 8 && await A.evalua("__pagina.T") === q, "abre con todo armado y quieto"); await A.foto("reducido.png");
await toca("balanza"); ver(await A.evalua("!__pagina.actores[4].manta.puesta && !__pagina.actores[4].manta.grupo.visible"), "aun quieto, tocar destapa");
await quieto(false);
console.log("== 30 minutos en reposo, sin dibujar");
await A.abrir("plantilla/pagina/?prueba", { ...CEL, listo });
console.log("  " + await A.evalua("(()=>{const S=__pagina;while(S.T<11)S.avanzar(1/60);S.dibujar();const g=S.R.info.memory,a=[g.geometries,g.textures,S.E.children.length].join(),m=performance.memory?.usedJSHeapSize;let roto=0;const v=[];while(S.T<1811)S.avanzar(1/30);S.dibujar();S.E.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite))roto++});const C=S.actores.filter(a=>a.manta?.puesta).map(a=>{const p=a.manta.grupo.children[0].geometry.attributes.position.array;let y=1e9,x=-1e9,z=0;for(let i=0;i<p.length;i+=3){y=Math.min(y,p[i+1]);x=Math.max(x,p[i+1]);z=Math.max(z,Math.hypot(p[i],p[i+2]))}return [y,x,z].map(q=>+q.toFixed(3))});window.__30=!roto&&a===[g.geometries,g.textures,S.E.children.length].join()&&C.every(c=>c[2]<.6&&c[0]>-.6);return JSON.stringify({objetos:a,rotos:roto,mantas:C,memoria:Math.round((performance.memory?.usedJSHeapSize-m)/1024)+' KB más'})})()"));
ver(await A.evalua("__30"), "después de 30 minutos todo sigue en su lugar y no se acumula nada");
console.log("== sin 3D");
const sin = await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: "HTMLCanvasElement.prototype.getContext=()=>null" }), antes3 = A.consola.length;
await A.abrir("plantilla/pagina/", { ...CEL, listo: "document.getElementById('lienzo').hidden" });
ver(await A.evalua("!!document.querySelector('h2').textContent && document.querySelector('.entrar').offsetHeight>44 && ![...document.querySelectorAll('.mandos,.toque,.paso')].some(e=>e.offsetHeight)"), "el título, la información y el botón siguen; pausa y sonido no estorban"); await A.foto("sin-3d.png");
await A.cdp("Page.removeScriptToEvaluateOnNewDocument", { identifier: sin.result.identifier }); A.consola.length = antes3;
if (A.consola.length) { mal++; console.log("CONSOLA\n" + [...new Set(A.consola)].slice(0, 12).join("\n")); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); A.cerrar(); process.exit(mal ? 1 : 0);
