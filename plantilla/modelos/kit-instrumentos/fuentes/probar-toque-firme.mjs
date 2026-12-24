// Toques con la lista todavía en movimiento, en las tres páginas que se deslizan bajo botones fijos: Clasifica, Vacunas y la unidad.
//   en el botón fijo: cuenta una sola vez, con un solo toque (kit/toque-firme.js; sin él, Chrome gasta el toque en frenar)
//   fuera del botón, para frenar: la lista se detiene y no se abre ni se oprime nada
//   node turno.mjs "probar-toque-firme" "node probar-toque-firme.mjs [carpeta]" · SOLO=vacunas · RAIZ=<otra copia de interactivos/> · FRENO=6 (cel lento) · SIN=1 (apaga el arreglo: así se ve la falla)
import { arrancar } from "./probador.mjs"; import { tmpdir } from "node:os"; import { join } from "node:path";
const RAIZ = process.env.RAIZ || join(import.meta.dirname, "..", "..", "..", "interactivos"), VECES = 6;
const A = await arrancar({ raiz: RAIZ, salida: process.argv[2] || join(tmpdir(), "carril-D", "toque-firme"), puerto: 8073 });
// lista: lo que se desliza ("" = la página completa) · botones: los fijos, se usa el primero que esté a la vista
const PAGINAS = [
  { id: "clasifica", url: "clasifica/index.html?captura=1", listo: "!!window.__clasifica&&!!document.getElementById('empezar')", lista: "#mesa", botones: ["#b-cuaderno"],
    antes: `(async()=>{document.getElementById("empezar").click();for(let i=0;i<200&&!__clasifica.listo();i++)await new Promise((r)=>setTimeout(r,100));const c=__clasifica,d=Object.keys(c.lugar());c.irA("grupos");d.slice(0,8).forEach((o)=>c.poner(o,1));c.irA("grupos")})()` },
  { id: "vacunas", url: "vacunas/index.html?captura=1", listo: "!!window.__vacunas&&!!document.getElementById('empezar')", lista: "#mesa", botones: ["#b-cuaderno"],
    antes: `(async()=>{document.getElementById("empezar").click();for(let i=0;i<200&&!__vacunas.listo();i++)await new Promise((r)=>setTimeout(r,100));__vacunas.irA("brote")})()` },
  { id: "unidad", url: "unidad-lo-vivo-de-cerca/index.html?captura=1", listo: "!!window.__unidad", lista: "", botones: ["#seguir"], antes: `document.getElementById("paso").style.minHeight="1100px"` },      // un panel largo: «Seguir» pegado abajo
  { id: "unidad-viaja", url: "unidad-lo-vivo-de-cerca/index.html?captura=1", listo: "!!window.__unidad", lista: "", botones: ["#seguir"], viaja: true, antes: `document.querySelector(".mas").open=true;document.getElementById("mando").style.position="static"` },      // «Seguir» se va con la página: tocarlo ahí solo la frena
].filter((p) => !process.env.SOLO || p.id === process.env.SOLO);
let total = 0;
if (process.env.SIN) await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `addEventListener("pointerup",(e)=>e.stopImmediatePropagation(),true)` });
for (const P of PAGINAS) for (const [ancho, alto] of [[360, 640], [390, 844]]) {
  await A.cdp("Emulation.setCPUThrottlingRate", { rate: +(process.env.FRENO || 1) });
  await A.abrir(P.url, { ancho, alto, dpr: 3, listo: P.listo });
  await A.evalua(P.antes); await A.w(900);
  await A.evalua(`document.querySelector(".kit-bienvenida")?.remove();window.__L=${P.lista ? `document.querySelector("${P.lista}")` : "document.scrollingElement"};__L.style.scrollBehavior="auto";window.__n=0;window.__otros=[];window.__bajo=null;
    // en cada cuadro se anota si la lista se movió: así se sabe, en el momento exacto del toque, si iba con impulso y sobre qué cayó el dedo
    let y0=__L.scrollTop,t0=-1e9;const mira=()=>{if(__L.scrollTop!==y0){y0=__L.scrollTop;t0=performance.now()}requestAnimationFrame(mira)};mira();
    addEventListener("pointerdown",(e)=>{__bajo={movia:performance.now()-t0<50&&__L.scrollTop>1&&__L.scrollTop<__L.scrollHeight-__L.clientHeight-1,enBoton:!!window.__B&&__B.contains(e.target)}},true);
    addEventListener("click",(e)=>{const b=e.target.closest("button,summary,a[href],input,label");if(b&&b!==window.__B)__otros.push((b.id||b.className||b.tagName)+(e.isTrusted?"":" (nuestro)"))},true)`);
  const cabe = await A.evalua("__L.scrollHeight-__L.clientHeight"), n = `${P.id} ${ancho} × ${alto}`;
  if (cabe < 60) { console.log(`  --  ${n}: no se desliza (${cabe} px), no aplica`); continue; }
  // el botón fijo a la vista, y un punto de la lista que no caiga en él; el botón solo cuenta: no hace su trabajo, para repetir igual
  const lugar = () => A.evalua(`(()=>{const L=__L.getBoundingClientRect(),v=${JSON.stringify(P.botones)}.map((s)=>[...document.querySelectorAll(s)].find((b)=>{const r=b.getBoundingClientRect(),q=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return r.width&&q&&b.contains(q)})).find(Boolean);
    if(!v)return null;if(window.__B!==v){window.__B=v;v.addEventListener("click",(e)=>{__n++;e.preventDefault();e.stopImmediatePropagation()},true)}
    const r=v.getBoundingClientRect(),arriba=Math.max(${P.lista ? "L.top" : "0"},0),abajo=Math.min(${P.lista ? "L.bottom" : "innerHeight"},innerHeight);return{x:r.left+r.width/2,y:r.top+r.height/2,ly:arriba+(abajo-arriba)*.4,alto:abajo-arriba,id:v.id||v.textContent.trim()}})()`);
  const quien = await lugar(); if (!quien) { total++; console.log(`  MAL ${n}: no hay botón fijo a la vista`); await A.foto(`${P.id}-${ancho}.png`); continue; }
  /** desliza con impulso, alternando arriba y abajo */
  const impulso = async (/** @type {number} */ k) => {
    const s = k % 2 ? 1 : -1; await A.evalua(`__L.scrollTo({top:${s < 0 ? 0 : 1e6},behavior:"instant"})`); await A.w(120);
    const y = quien.ly - s * 60; await A.puntero("abajo", ancho / 2, y); for (let i = 1; i < 6; i++) await A.puntero("mover", ancho / 2, y + s * i * 22); await A.puntero("arriba", ancho / 2, y + s * 110);
  };
  const cuenta = { boton: [0, 0], frenar: [0, 0], fuera: 0 };
  for (let k = 0, tiros = 0; k < VECES * 2 && tiros < VECES * 5; k++, tiros++) {
    const enBoton = k < VECES; await impulso(k);
    const p = enBoton ? await lugar() : null; await A.evalua("__n=0;__otros.length=0");
    const x = p ? p.x : ancho / 2, y = p ? p.y : quien.ly;
    await A.puntero("abajo", x, y); await A.w(60); await A.puntero("arriba", x, y); await A.w(260);
    // el tiro no vale si la lista ya se había detenido, o si el botón se movió antes de que llegara el dedo: se repite
    const bajo = await A.evalua("__bajo"); if (!bajo.movia || enBoton !== bajo.enBoton) { cuenta.fuera++; k--; await A.evalua(`document.querySelectorAll("dialog[open]").forEach((d)=>d.close())`); continue; }
    const r = await A.evalua(`(async()=>{const a=__L.scrollTop;await new Promise((r)=>setTimeout(r,60));return{n:__n,otros:[...__otros],dialogo:!!document.querySelector("dialog[open]"),sigue:__L.scrollTop!==a}})()`);
    const ok = enBoton && !P.viaja ? r.n === 1 && !r.otros.length : r.n === 0 && !r.otros.length && !r.dialogo && !r.sigue;
    cuenta[enBoton ? "boton" : "frenar"][ok ? 0 : 1]++; if (!ok) console.log("     ", enBoton ? "botón" : "frenar", k, JSON.stringify(r));
    if (r.dialogo) await A.evalua(`document.querySelectorAll("dialog[open]").forEach((d)=>d.close())`);
  }
  const mal = cuenta.boton[1] + cuenta.frenar[1]; total += mal; if (cuenta.boton[0] + cuenta.boton[1] < VECES || cuenta.frenar[0] + cuenta.frenar[1] < VECES) { total++; console.log(`  MAL ${n}: no se juntaron los ${VECES * 2} toques con la lista en movimiento (${cuenta.fuera} no valieron)`); }
  console.log(`  ${mal ? "MAL" : "ok "} ${n}: «${quien.id}» ${P.viaja ? "va viajando y tocarlo solo frena" : "respondió con un toque"}: ${cuenta.boton[0]} de ${VECES}; frenar fuera del botón no abrió nada ${cuenta.frenar[0]} de ${VECES} (tiros que no valieron: ${cuenta.fuera})`);
  await A.foto(`${P.id}-${ancho}.png`);
}
A.cerrar(); console.log(total ? `${total} MAL` : "TODO BIEN"); process.exit(total ? 1 : 0);
