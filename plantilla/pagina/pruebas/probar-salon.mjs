// probar-salon.mjs — comprueba y mide el salón, ya armado, en Chrome. Alrededor de un minuto. Siempre con el semáforo:
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-salon" "node plantilla/pagina/pruebas/probar-salon.mjs <carpeta>"
//   MEDIR=1 mide además la fluidez (sin eso, solo cuenta) · GPU=0 dibuja por software (el peor caso) · CPU=6 frena el procesador · SOLO=fluidez no revisa lo demás
import { fileURLToPath } from "node:url";
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { contraste } from "./contraste.mjs";
const raiz = fileURLToPath(new URL("../../..", import.meta.url)), gpu = process.env.GPU !== "0", medida = process.env.MEDIR === "1", freno = medida ? +(process.env.CPU || 4) : 1, solo = process.env.SOLO;
const A = await arrancar({ raiz, puerto: 8056, salida: process.argv[2] || ".", gpu, comprimir: true });
let mal = 0; const ver = (ok, que) => { console.log(ok ? "  bien" : "  MAL ", que); if (!ok) mal++; };
const espera = async (e, tope = 20000) => { const t = Date.now(); while (Date.now() - t < tope) { if (await A.evalua(e).catch(() => false)) return true; await A.w(150); } return false; };
/** Espera a que se cumpla e en s segundos DE LA PÁGINA: ella avanza 0.05 s por cuadro como mucho, y en una máquina lenta los de reloj no alcanzan. Tope real, 2 minutos. */
const enPagina = async (e, s) => { const t = await A.evalua("__pagina.T"); await espera(`(${e})||__pagina.T>=${t + s}`, 120000); return !!(await A.evalua(e)); };
const listo = "!!window.__pagina?.completa", CEL = { ancho: 390, alto: 844, dpr: 3 }, PAG = "plantilla/pagina/";
const quieto = (si) => A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: si ? "reduce" : "no-preference" }] });
const tecla = async (key, vk) => { for (const type of ["keyDown", "keyUp"]) await A.cdp("Input.dispatchKeyEvent", { type, key, code: key, windowsVirtualKeyCode: vk, ...(type === "keyDown" && key === "Enter" ? { text: "\r" } : {}) }); await A.w(150); };
const caja = "(()=>{const r=document.querySelector('.acciones').getBoundingClientRect(),i=document.getElementById('inicio').getBoundingClientRect();return [r.x,r.y-i.y,r.width,r.height].map(Math.round).join()})()", abajo = "scrollTo(0,1e5)", llego = "__pagina.salon&&__pagina.viaje.p===1";
const medir = (ms) => A.evalua(!medida ? "(()=>{const i=__pagina.R.info;return `${i.render.calls} llamadas, ${i.render.triangles} triángulos, ${i.memory.textures} texturas`})()" : `new Promise(ok=>{const S=__pagina,d=[],js=[],a=S.avanzar;let u=performance.now(),i=u,mt=0,ml=0;S.avanzar=x=>{const t=performance.now();a(x);js.push(performance.now()-t)};(function f(t){d.push(t-u);u=t;mt=Math.max(mt,S.R.info.render.triangles);ml=Math.max(ml,S.R.info.render.calls);if(t-i<${ms})requestAnimationFrame(f);else{S.avanzar=a;d.shift();const o=x=>x.sort((a,b)=>a-b),p=(x,q)=>o(x)[Math.floor(x.length*q)]||0;ok(\`\${Math.round(1000*d.length/(t-i))} cuadros por segundo · cuadro típico \${p(d,.5).toFixed(1)} ms, 95 % en menos de \${p(d,.95).toFixed(1)}, el peor \${p(d,1-1e-9).toFixed(0)} · cuentas \${p(js,.5).toFixed(1)} ms · calidad \${S.Q.nivel} ×\${(S.R.getPixelRatio()).toFixed(2)} · tope \${ml} llamadas, \${mt} triángulos\`)}})(u)})`);

await quieto(false);      // la máquina de GitHub (Windows Server) trae las animaciones apagadas; reducir movimiento se prueba aparte, abajo
console.log(medida ? `== fluidez (procesador ×${freno} más lento, ${gpu ? "tarjeta de video" : "dibujo por software"})` : "== cuentas (fluidez sin medir)");
await A.abrir(PAG, { ...CEL, listo }); await espera("__pagina.T>11", 120000);
const antes = await A.evalua(caja);
ver(await A.evalua("!performance.getEntriesByType('resource').some(r=>/alumnos|parte-/.test(r.name)&&/glb/.test(r.name))"), "el salón no se baja mientras no se pide");
await A.cdp("Emulation.setCPUThrottlingRate", { rate: freno });
await A.evalua("document.getElementById('paso').click()"); console.log("  viaje: ", await medir(6000));
ver(await enPagina(llego, 30), "la cámara llega al salón"); console.log("  salón: ", await medir(5000));
if (medida && !gpu) { await A.w(6000); console.log("  ya ajustado:", await medir(5000)); }
await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 }); await A.foto("salon-celular.png");
console.log("  " + await A.evalua("(()=>{const s=x=>Math.round(x.reduce((a,e)=>a+e.transferSize,0)/1024),r=performance.getEntriesByType('resource');return `peso del salón: ${s(r.filter(e=>/pagina\\/modelos/.test(e.name)))} KB de modelos, ${s(r.filter(e=>/horneado/.test(e.name)))} KB de luz y ventana (tope 600) y ${s(r.filter(e=>/parte-/.test(e.name)))} KB de código`})()"));
if (solo !== "fluidez") {
  console.log("== uso");
  ver(await A.evalua(caja) === antes, "los botones no se movieron");
  ver(await A.evalua("document.getElementById('hoja-inicio').inert&&!document.getElementById('hoja-salon').inert&&document.querySelectorAll('#indicaciones li').length===TEXTOS.indicaciones.length&&document.getElementById('paso').getAttribute('aria-label')===TEXTOS.volver"), "cambia el texto y se ven las indicaciones");
  const C = await contraste(A, ["h1", "#hoja-salon h2", "#hoja-salon p", "#hoja-salon li", ".entrar", ".paso .vuelta"]); console.log("  " + JSON.stringify(C)); ver(Object.keys(C).length === 6 && Object.values(C).every((x) => x >= 4.5), "contraste de 4.5 o más contra lo que de verdad hay detrás");
  console.log("== las mantas del salón"); ver(await A.evalua("document.querySelectorAll('.secreto').length") === 3, "tres mantas con su botón");
  await A.evalua("document.querySelector('[data-id=telescopio]').click()"); ver(await A.evalua("document.getElementById('nombre').textContent===TEXTOS.enConstruccion&&__pagina.salon.secretos[0].manta.alzada"), "se levanta un poco y dice que está en construcción"); ver(await enPagina("!__pagina.salon.secretos[0].manta.alzada&&__pagina.salon.secretos[0].manta.puesta", 9), "y vuelve a caer");
  await A.evalua("document.querySelector('[data-id=tenochtitlan]').click()"); await enPagina("false", 3.5); const hist = await contraste(A, ["#historia"]); ver(hist["#historia"] >= 4.5, "la maqueta se destapa y ofrece ir a Historia, contraste " + hist["#historia"]); ver(await A.evalua("fetch(document.getElementById('historia').href).then(r=>r.ok)"), "la página de Historia existe"); await A.foto("salon-atardecer.png"); ver(await A.evalua("__pagina.salon.tarde") > 0.9, "al destapar la maqueta, atardece"); ver(await enPagina("__pagina.salon.tarde===0", 20), "y luego vuelve la mañana");
  await A.evalua("document.getElementById('pausa').click()"); await A.w(200); const p = await A.evalua("__pagina.T"); await A.w(400); ver(await A.evalua("__pagina.T") === p, "la pausa también detiene el salón"); await A.evalua("document.getElementById('pausa').click()");
  await A.evalua("document.getElementById('paso').focus()"); await tecla("Enter", 13); ver(await enPagina("scrollY<2&&__pagina.viaje.p===0", 9), "«Volver», con teclado, regresa al inicio");
  ver(await A.evalua("!__pagina.salon.grupo.visible&&!document.getElementById('hoja-inicio').inert&&document.querySelector('[data-id=balanza]').offsetHeight>44"), "de regreso, el salón ya no se dibuja y las herramientas se tocan");
  const vuelta = await A.evalua("(()=>{const i=__pagina.R.info.render;return [i.calls,i.triangles]})()"); ver(vuelta[0] <= 200 && vuelta[1] <= 120000, "inicio: " + vuelta.join(" llamadas, ") + " triángulos");
  console.log("== todo destapado, viaje completo");
  for (const id of ["estereoscopio", "balanza"]) await A.evalua(`document.querySelector('[data-id=${id}]').click()`); await enPagina("false", 2.5);
  const tope = await A.evalua("(()=>{const S=__pagina,r=[0,0];for(let p=0;p<=1.001;p+=.01){S.saltar(Math.min(1,p));S.avanzar(1/60);S.dibujar();const i=S.R.info.render;if(i.triangles>r[1])r[2]=p.toFixed(2);r[0]=Math.max(r[0],i.calls);r[1]=Math.max(r[1],i.triangles)}S.saltar(0);return r})()");
  ver(tope[0] <= 200 && tope[1] <= 120000, `tope del viaje: ${tope[0]} llamadas y ${tope[1]} triángulos (en ${tope[2]})`);
  const lugar = 3000 - await A.evalua("__pagina.actores.find(a=>a.maqueta).maqueta.triangulos"); ver(tope[1] + lugar <= 120000, `con la maqueta de G al tope serían ${tope[1] + lugar} triángulos`);
  console.log("== reducir movimiento"); await quieto(true); await A.abrir(PAG, { ...CEL, listo }); await A.evalua(abajo);
  ver(await espera(llego), "llega de un salto, sin animar"); const q = await A.evalua("__pagina.T"); await A.w(500); ver(await A.evalua("__pagina.T") === q, "y se queda quieto"); await A.foto("salon-reducido.png"); await quieto(false);
  console.log("== 30 minutos en el salón, un dibujo cada 2 s"); await A.abrir(PAG + "?prueba", { ...CEL, listo }); await A.evalua(abajo); await espera("!!__pagina.salon"); 
  console.log("  " + await A.evalua("(()=>{const S=__pagina;S.saltar(1);const g=S.R.info.memory,hasta=t=>{while(S.T<t){S.avanzar(1/30);if(Math.round(S.T*30)%60===0)S.dibujar()}};hasta(120);const a=[g.geometries,g.textures,S.E.children.length].join();let roto=0;hasta(1800);S.E.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite))roto++});window.__30=!roto&&a===[g.geometries,g.textures,S.E.children.length].join();return JSON.stringify({objetos:a,rotos:roto})})()")); ver(await A.evalua("__30"), "todo sigue en su lugar y no se acumula nada");
  console.log("== tamaños");
  for (const [ancho, alto, movil] of [[360, 740, true], [820, 1180, true], [1024, 768, false], [1366, 768, false], [1920, 1080, false]]) {
    await A.abrir(PAG + "?prueba", { ancho, alto, movil, dpr: 1, listo }); await A.evalua(abajo); await espera("!!__pagina.salon"); await A.evalua("(()=>{const S=__pagina;S.saltar(1);for(let i=0;i<120;i++)S.avanzar(1/60);S.dibujar();document.getElementById('inicio').style.setProperty('--l',1)})()");
    const m = await A.evalua(`(()=>{const S=__pagina,i=document.getElementById('hoja-salon').getBoundingClientRect(),L=document.getElementById('lienzo').getBoundingClientRect(),v=Object.keys(S.salon.actores).map(id=>{const c=S.salon.cabeza(id).project(S.C);return [L.left+(c.x+1)/2*L.width,L.top+(1-c.y)/2*L.height]});return {ancho:document.documentElement.scrollWidth<=innerWidth,cabezas:v.every(([x,y])=>x>8&&x<innerWidth-8&&y>0&&!(x>i.left&&x<i.right&&y>i.top&&y<i.bottom)),dentro:i.left>=0&&i.right<=innerWidth,alto:Math.round(i.bottom)}})()`);
    ver(m.ancho && m.cabezas && m.dentro && (movil || m.alto <= alto), `${ancho}×${alto} ${JSON.stringify(m)}`); await A.foto(`salon-${ancho}.png`);
  }
}
A.consola.splice(0, A.consola.length, ...A.consola.filter((t) => !/KHR_parallel_shader_compile/.test(t)));      // aviso de three al dibujar por software
if (A.consola.length) { mal++; console.log("CONSOLA\n" + [...new Set(A.consola)].slice(0, 12).join("\n")); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); A.cerrar(); process.exit(mal ? 1 : 0);
