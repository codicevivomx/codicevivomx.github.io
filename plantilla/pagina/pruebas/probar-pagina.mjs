// probar-pagina.mjs — comprueba y mide el inicio, ya armado, en Chrome. Tarda alrededor de un minuto. Siempre con el semáforo:
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-pagina" "node plantilla/pagina/pruebas/probar-pagina.mjs <carpeta>"
//   GPU=0 dibuja por software (el peor caso); CPU=6 frena el procesador
import { fileURLToPath } from "node:url";
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
const raiz = fileURLToPath(new URL("../../..", import.meta.url)), gpu = process.env.GPU !== "0", freno = +(process.env.CPU || 4);
const A = await arrancar({ raiz, puerto: 8056, salida: process.argv[2] || ".", gpu, comprimir: true });
let mal = 0; const ver = (ok, que) => { console.log(ok ? "  bien" : "  MAL ", que); if (!ok) mal++; };
const espera = async (e, tope = 20000) => { const t = Date.now(); while (Date.now() - t < tope) { if (await A.evalua(e).catch(() => false)) return true; await A.w(150); } return false; };
const listo = "!!window.__pagina?.completa", CEL = { ancho: 390, alto: 844, dpr: 3 };
const quieto = (si) => A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: si ? "reduce" : "no-preference" }] });
const toca = (id) => A.evalua(`document.querySelector('[data-id="${id}"]').click()`);
const cajas = "JSON.stringify([...document.querySelectorAll('h1,.informacion,.entrar')].map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)}))";

console.log("== carga, en celular");
await A.abrir("plantilla/pagina/", { ...CEL, listo: "document.querySelector('h1')?.textContent==='Amoxtli'" });
const antes = await A.evalua("document.fonts.ready.then(()=>" + cajas + ")");
ver(await espera(listo), "carga completa");
console.log("  " + await A.evalua("(()=>{const r=performance.getEntriesByType('resource'),n=performance.getEntriesByType('navigation')[0],s=x=>Math.round(x.reduce((a,e)=>a+e.transferSize,0)/1024);return `peso ${s([...r,n])} KB (modelos ${s(r.filter(e=>/glb/.test(e.name)))}, código ${s(r.filter(e=>/\\.js/.test(e.name)))}, fuente ${s(r.filter(e=>/woff/.test(e.name)))}) · primer texto a los ${Math.round(performance.getEntriesByType('paint').at(-1).startTime)} ms`})()"));

console.log(`== fluidez (procesador ×${freno} más lento, ${gpu ? "tarjeta de video" : "dibujo por software"})`);
await A.cdp("Emulation.setCPUThrottlingRate", { rate: freno });
const medir = (ms) => A.evalua(`new Promise(ok=>{const S=__pagina,d=[],js=[],a=S.avanzar;let u=performance.now(),i=u;S.avanzar=x=>{const t=performance.now();a(x);js.push(performance.now()-t)};(function f(t){d.push(t-u);u=t;if(t-i<${ms})requestAnimationFrame(f);else{S.avanzar=a;d.shift();const o=x=>x.sort((a,b)=>a-b),p=(x,q)=>o(x)[Math.floor(x.length*q)]||0;ok(\`\${Math.round(1000*d.length/(t-i))} cuadros por segundo · cuadro típico \${p(d,.5).toFixed(1)} ms, 95 % en menos de \${p(d,.95).toFixed(1)} · cuentas \${p(js,.5).toFixed(1)} ms · calidad \${S.Q.nivel} · \${S.R.info.render.calls} llamadas, \${S.R.info.render.triangles} triángulos\`)}})(u)})`);
console.log("  entrada:", await medir(4000));
await espera("__pagina.T>8.9", 40000); console.log("  reposo: ", await medir(4000));
await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
ver(await A.evalua(cajas) === antes, "el título, la información y el botón no se movieron");

console.log("== uso");
ver(await A.evalua("document.querySelectorAll('.toque').length") === 5, "cinco herramientas con su botón");
await toca("estereoscopio"); ver(await espera("!__pagina.actores[3].manta.puesta") && await A.evalua("document.querySelector('[data-id=estereoscopio] span').textContent==='Estereoscopio'"), "tocar la manta la quita y dice qué hay");
await A.w(3000); ver(await A.evalua("!__pagina.actores[3].manta.grupo.visible"), "la manta que cayó deja de dibujarse");
const t0 = await A.evalua("__pagina.T"); await toca("microscopio"); ver(await A.evalua(`__pagina.actores[0].toque>=${t0}`), "el microscopio responde al toque");
await A.evalua("document.getElementById('pausa').click()"); await A.w(200); const p = await A.evalua("__pagina.T"); await A.w(400); ver(await A.evalua("__pagina.T") === p, "la pausa detiene todo");
await A.evalua("document.getElementById('pausa').click()"); await A.w(300); ver(await A.evalua("__pagina.T") > p, "y sigue donde se quedó");
await A.evalua("(()=>{const e=document.createElement('div');e.style.height='2000px';document.body.append(e);scrollTo(0,1500)})()"); await A.w(300); const f = await A.evalua("__pagina.T"); await A.w(400); ver(await A.evalua("__pagina.T") === f, "fuera de pantalla no trabaja");
ver(await A.evalua("document.querySelector('.entrar').getAttribute('href')") === "../biblioteca/", "el botón lleva a la biblioteca");
ver(await A.evalua("document.getElementById('sonido').getAttribute('aria-pressed')") === "false", "el sonido empieza apagado");

console.log("== tamaños");
for (const [ancho, alto, movil] of [[360, 740, true], [390, 844, true], [412, 915, true], [820, 1180, true], [1024, 768, false], [1366, 768, false], [1920, 1080, false]]) {
  await A.abrir("plantilla/pagina/?prueba", { ancho, alto, movil, dpr: 1, listo });
  const m = await A.evalua(`(()=>{const b=q=>document.querySelector(q).getBoundingClientRect(),f=q=>parseFloat(getComputedStyle(document.querySelector(q)).fontSize),i=b('.informacion'),h=b('h1'),e=b('.escenario');
    return {ancho:document.documentElement.scrollWidth<=innerWidth,letra:Math.min(f('.informacion p'),f('.detalle'),f('.entrar')),dentro:i.right<=innerWidth&&i.left>=0,pc:innerWidth>=900?i.bottom<=innerHeight&&h.top>=0&&h.bottom<=i.top&&e.right<=i.left+40:h.bottom<=e.top+1&&e.bottom<=i.top+1}})()`);
  ver(m.ancho && m.letra >= 18 && m.dentro && m.pc, `${ancho}×${alto} ${JSON.stringify(m)}`);
}
console.log("== reducir movimiento");
await quieto(true); await A.abrir("plantilla/pagina/", { ...CEL, listo });
const q = await A.evalua("__pagina.T"); await A.w(600);
ver(q > 8 && await A.evalua("__pagina.T") === q, "abre con todo armado y quieto"); await A.foto("reducido.png");
await toca("balanza"); ver(await A.evalua("!__pagina.actores[4].manta.puesta && !__pagina.actores[4].manta.grupo.visible"), "aun quieto, tocar destapa");
if (A.consola.length) { mal++; console.log("CONSOLA\n" + [...new Set(A.consola)].slice(0, 12).join("\n")); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); A.cerrar(); process.exit(mal ? 1 : 0);
