// Kit v3 · recorrido inicial: 3 tarjetas la primera vez que se abre el instrumento (se puede saltar). Dice lo mínimo
// para no perderse: cómo se gira y se acerca, que las piezas se mueven con el dedo, y que «Guíame» lleva paso a paso.
// Se recuerda en este dispositivo (sin datos personales); con ?captura= no sale (pruebas y capturas), salvo ?bienvenida=1.
//
// bienvenida({ clave, tarjetas?: [{ titulo, texto, dibujo? }], pieza: "la perilla", alCerrar })
const DIBUJOS = {
  girar: '<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><ellipse class="tenue" cx="120" cy="52" rx="62" ry="20"/><rect class="tenue" x="104" y="20" width="32" height="44" rx="6"/><path d="M52 40c-10 8-10 20 2 28M48 62l6 7 8-5"/><path d="M188 40c10 8 10 20-2 28M192 62l-6 7-8-5"/></svg>',
  mover: '<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><circle class="tenue" cx="120" cy="48" r="30"/><path class="tenue" d="M120 18v12M120 66v12M90 48h12M138 48h12"/><path d="M160 20a44 44 0 0 1 0 56M166 68l-7 9-9-6"/><path d="M118 52v-16a5 5 0 0 1 10 0v14l10 3c4 1 6 4 5 8l-3 13h-20l-9-14c-2-4 3-8 7-5z"/></svg>',
  guia: '<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><rect class="tenue" x="40" y="14" width="160" height="44" rx="10"/><path class="tenue" d="M56 30h90M56 42h60"/><path d="M120 62v14M112 70l8 9 8-9"/><circle cx="120" cy="88" r="4"/></svg>',
};
export function bienvenida({ clave, tarjetas, pieza = "una perilla", alCerrar } = /** @type {Record<string, any>} */ ({})) {
  const p = new URLSearchParams(location.search);
  const forzar = p.get("bienvenida") === "1";
  if (!forzar) {
    if (p.has("captura") || p.get("bienvenida") === "0") { alCerrar?.(false); return null; }
    try { if (localStorage.getItem(clave)) { alCerrar?.(false); return null; } } catch { /* sin almacenamiento: sale cada vez */ }
  }
  const T = tarjetas || [
    { dibujo: "girar", titulo: "Gíralo y acércate", texto: "Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»." },
    { dibujo: "mover", titulo: "Se mueve con tu mano", texto: `Pon el dedo sobre ${pieza} y arrástralo: se mueve como en el de verdad.` },
    { dibujo: "guia", titulo: "¿Primera vez? Toca «Guíame»", texto: "Te dice qué pieza tocar, paso a paso, y una flecha te la señala." },
  ];
  const caja = document.createElement("section");
  caja.className = "kit-bienvenida"; caja.id = "bienvenida";
  caja.setAttribute("role", "dialog"); caja.setAttribute("aria-modal", "true"); caja.setAttribute("aria-labelledby", "bienvenida-titulo");
  caja.innerHTML = `<div class="kit-bienvenida-panel"><div id="bienvenida-dibujo"></div><p class="kit-bienvenida-num" id="bienvenida-num"></p>
    <h2 id="bienvenida-titulo"></h2><p class="kit-bienvenida-texto" id="bienvenida-texto"></p>
    <div class="kit-bienvenida-botones"><button type="button" class="boton" id="bienvenida-saltar">Saltar</button>
    <button type="button" class="boton principal" id="bienvenida-sig">Siguiente</button></div></div>`;
  document.body.appendChild(caja);
  const $ = (id) => caja.querySelector("#" + id);
  let i = 0;
  const pinta = () => {
    const t = T[i];
    $("bienvenida-dibujo").innerHTML = DIBUJOS[t.dibujo] || "";
    $("bienvenida-num").textContent = `${i + 1} de ${T.length}`;
    $("bienvenida-titulo").textContent = t.titulo; $("bienvenida-texto").textContent = t.texto;
    $("bienvenida-sig").textContent = i === T.length - 1 ? "Empezar" : "Siguiente";
    /** @type {HTMLElement} */ ($("bienvenida-saltar")).hidden = i === T.length - 1;
  };
  const cerrar = (completa) => {
    caja.remove();
    try { localStorage.setItem(clave, "1"); } catch { /* nada */ }
    alCerrar?.(completa);
  };
  $("bienvenida-sig").addEventListener("click", () => { if (i === T.length - 1) cerrar(true); else { i++; pinta(); } });
  $("bienvenida-saltar").addEventListener("click", () => cerrar(false));
  caja.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrar(false); });
  pinta();
  /** @type {HTMLElement} */ ($("bienvenida-sig")).focus();
  return { cerrar, el: caja };
}
