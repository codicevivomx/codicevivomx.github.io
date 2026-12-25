// Kit · un panel a la vez en el cel (pulido del 12 dic, el cel de Gato: en el dinamómetro quedaron abiertos a la vez la
// tarjeta de Guíame, «Toca una pieza», la ficha de Conocer y una etiqueta, y no se podía hacer nada; en la prensa un
// aviso tapaba la barra de estado). Se instala solo (lo importan guiame.js y resaltado.js) y trabaja sobre la carcasa
// común (`pasos`, `pasos-pastilla`, `conocer-banda`, `b-conocer`, `ficha`, `.aviso`), sin que la pieza haga nada.
// Solo en pantallas de menos de 600 px de ancho (en tableta, compu y pizarra los paneles van a un lado y caben):
//   · se abre o se agranda la tarjeta de Guíame → se sale de «Conocer» (con su banda, su ficha y su etiqueta);
//   · se entra a «Conocer» o se abre una ficha → la tarjeta de Guíame se encoge a su pastilla (el paso no se pierde);
//   · un aviso nunca queda encima de un botón, una lectura o la barra de estado: baja (o sube) al primer hueco libre.
// La escena siempre queda a la vista: nunca hay más de un panel grande abierto.
// `?paneles=no` lo apaga (pruebas). window.__paneles: cuántas veces actuó (pruebas).
const $ = (id) => document.getElementById(id);
const CEL = () => innerWidth < 600;
const visible = (e) => !!e && !e.hidden && e.getClientRects().length > 0;
const cuenta = { guia: 0, conocer: 0, avisos: 0, sinHueco: 0 };

const guiaAbierta = () => { const p = $("pasos"); return visible(p) && !p.classList.contains("minimizada"); };
const enConocer = () => visible($("conocer-banda")) || $("b-conocer")?.getAttribute("aria-pressed") === "true";

function encogerGuia() {
  const p = $("pasos");
  if (!CEL() || !guiaAbierta() || !$("pasos-pastilla")) return;
  p.classList.add("minimizada"); cuenta.guia++;
}
function salirDeConocer() {
  if (!CEL() || !enConocer()) return;
  const b = $("b-conocer");
  if (b?.getAttribute("aria-pressed") === "true") { b.click(); cuenta.conocer++; }
  else if (visible($("ficha"))) { $("ficha").hidden = true; cuenta.conocer++; }
}

// ---- avisos: al primer hueco donde no tapen nada que se toca o se lee
const ESTORBA = "h1, button, summary, input, select, output, [role=status], [role=slider], [role=toolbar], .lectura, .estado, .barra-estado, .paso-texto, .pasos-lista";      // 24 dic: el texto de todo paso, no solo el de Tlamatini (lo vio G a 390 px)
function acomodarAviso(a) {
  if (!visible(a) || a.closest(".portada, dialog, .cajon")) return;      // 25 dic: también en PC (en la prensa tapaba el letrero de estado, que es largo)
  const cont = a.offsetParent; if (!cont) return;
  a.style.top = a.style.bottom = "";                        // desde su lugar de siempre
  const c = cont.getBoundingClientRect(), r0 = a.getBoundingClientRect();
  const cosas = [...cont.querySelectorAll(ESTORBA)].filter((e) => !a.contains(e) && !e.closest(".aviso") && visible(e) && !e.closest("[hidden]"))
    .map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0 && r.height > 0 && r.right > r0.left && r.left < r0.right);
  // 24 dic (lo vio G): la pieza que señala la flecha también estorba, junto con la flecha. Si con ella no queda hueco, se busca sin ella: un botón importa más
  const senal = /** @type {any} */ (document.querySelector(".kit-senal")), pieza = visible(senal) ? [senal.__caja, senal.getBoundingClientRect()].filter((r) => r && r.right > r0.left && r.left < r0.right && r.bottom > r.top) : [];
  const tope = c.bottom - r0.height - 8;
  for (const estorban of pieza.length ? [[...cosas, ...pieza], cosas] : [cosas]) {
    const choca = (y) => estorban.some((r) => r.bottom > y - 4 && r.top < y + r0.height + 4);
    if (!choca(r0.top)) return;
    for (let d = 8; d <= c.height; d += 8) {
      for (const y of [r0.top + d, r0.top - d]) {
        if (y < c.top + 4 || y > tope || choca(y)) continue;
        a.style.top = `${Math.round(y - c.top)}px`; a.style.bottom = "auto"; cuenta.avisos++;      // «auto»: el que se fija desde abajo (la prensa) se estiraba
        return;
      }
    }
    if (estorban !== cosas) cuenta.sinHueco++;
  }
}

// 25 dic (E, pH a 360 px): la mesa se acomoda un instante después de que el aviso escogió su lugar (la tarjeta cambia de alto, la cámara llega) y la
// pieza señalada quedaba debajo. Mientras hay un aviso se mira 4 veces por segundo; se mueve solo si la pieza está debajo y ya se quedó quieta.
// Si no hubo hueco, no se vuelve a intentar hasta que la pieza cambie de lugar (lo pidió D)
function cuidarAviso(a) {
  if (a.__cuida || !visible(a)) return;
  let antes = "", intentado = ""; a.__cuida = setInterval(() => {
    if (!visible(a)) { clearInterval(a.__cuida); a.__cuida = 0; return; }
    const s = /** @type {any} */ (document.querySelector(".kit-senal")), r = a.getBoundingClientRect(), q = visible(s) && s.__caja;
    const debajo = q && q.right > r.left && q.left < r.right && q.bottom > r.top && q.top < r.bottom ? [q.left, q.top, q.right, q.bottom].map(Math.round).join() : "";
    if (!debajo) intentado = ""; else if (debajo === antes && debajo !== intentado) { intentado = debajo; acomodarAviso(a); }
    antes = debajo;
  }, 250);
}

let puesto = false;
export function instalarPaneles() {
  if (puesto || typeof document === "undefined" || /[?&]paneles=no\b/.test(location.search)) return;
  puesto = true;
  window.__paneles = cuenta;
  // 12 dic: el botón de cerrar de un cajón (lista de muestras, foto, prueba, resumen) no se va con el scroll: en 360 × 640
  // la lista es más alta que la pantalla y, al bajar, ya no había con qué cerrar
  document.addEventListener("scroll", (e) => {
    const p = /** @type {HTMLElement} */ (e.target); if (!p || !p.classList || !p.classList.contains("cajon-panel")) return;
    const x = /** @type {HTMLElement | null} */ (p.querySelector(":scope > .cerrar")); if (x) x.style.top = `${p.scrollTop + 12}px`;
    p.classList.toggle("bajado", p.scrollTop > 0);        // demo.css pone una franja detrás del botón, para que no caiga sobre lo que se lee
  }, true);
  const armar = () => {
    const pasos = $("pasos"), banda = $("conocer-banda"), ficha = $("ficha");
    let antes = { guia: guiaAbierta(), conocer: enConocer(), ficha: visible(ficha) };
    const revisar = () => {
      const ahora = { guia: guiaAbierta(), conocer: enConocer(), ficha: visible(ficha) };
      if (ahora.guia && !antes.guia) salirDeConocer();                       // se abrió Guíame: manda
      else if ((ahora.conocer && !antes.conocer) || (ahora.ficha && !antes.ficha)) encogerGuia();
      else if (ahora.guia && (ahora.conocer || ahora.ficha)) encogerGuia();   // ya estaban los dos (arranque, giro del cel)
      antes = { guia: guiaAbierta(), conocer: enConocer(), ficha: visible(ficha) };
    };
    const mo = new MutationObserver(revisar);
    for (const e of [pasos, banda, ficha, $("b-conocer")]) if (e) mo.observe(e, { attributes: true, attributeFilter: ["hidden", "class", "aria-pressed"] });
    // avisos: los que ya existen y los que la pieza agregue después
    const vigilar = (a) => { if (a.__paneles) return; a.__paneles = true; new MutationObserver(() => { acomodarAviso(a); cuidarAviso(a); }).observe(a, { attributes: true, attributeFilter: ["hidden"], childList: true, characterData: true, subtree: true }); acomodarAviso(a); cuidarAviso(a); };
    document.querySelectorAll(".aviso").forEach(vigilar);
    // la tarjeta crece al predecir o comparar, y el aviso que ya estaba quedaba encima de sus botones (en los demás pasos se toca el 3D: ahí no se mueve)
    if ($("paso-acciones")) new MutationObserver(() => pasos?.dataset.tlamatini && document.querySelectorAll(".aviso").forEach(acomodarAviso)).observe($("paso-acciones"), { childList: true });
    new MutationObserver((ms) => { for (const m of ms) for (const n of /** @type {Iterable<any>} */ (m.addedNodes)) if (n.nodeType === 1) { if (n.matches?.(".aviso")) vigilar(n); n.querySelectorAll?.(".aviso").forEach(vigilar); } })
      .observe(document.body, { childList: true, subtree: true });
    document.addEventListener("kit-senal", () => document.querySelectorAll(".aviso").forEach(acomodarAviso));   // el paso cambió con el aviso a la vista
    addEventListener("resize", () => { revisar(); document.querySelectorAll(".aviso").forEach(acomodarAviso); });
    revisar();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", armar, { once: true }); else armar();
}
instalarPaneles();
