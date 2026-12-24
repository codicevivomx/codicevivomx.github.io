// Kit · el botón «Ajustes» de las piezas (23 dic, Gato: el sonido obedece solo al volumen de Ajustes, sin otro botón).
// Toma el lugar que tenía el botón de sonido. Lo pone kit/sonido.js en toda página que lo cargue:
//   · pieza nueva: su index.html trae <button id="b-ajustes" class="sonido-btn" type="button" hidden></button> y ella lo
//     muestra al salir de la portada, como antes hacía con el de sonido;
//   · pieza que todavía trae #b-sonido: ese queda oculto (demo.css) y el de Ajustes se pone junto, sin tocar la pieza;
//   · página que ya tiene su botón de Ajustes (crearAjustes) o ningún lugar: no se pone nada.
// La pantalla (kit/ajustes-pantalla.js y su hoja) se baja hasta que se toca el botón: no pesa al abrir la pieza.
// Abre en «Mano y sonido» con el volumen a la vista: callar la pieza es un toque y deslizar.
const ICONO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h7M15 17h5" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="12" r="2" /><circle cx="13" cy="17" r="2" /></svg>';

/** @type {Promise<any> | null} */
let pantalla = null;
const hoja = () => new Promise((ok) => {
  const url = new URL("./ajustes-pantalla.css", import.meta.url).href;
  if ([...document.styleSheets].some((s) => s.href === url)) return ok(true);
  const l = document.createElement("link");
  l.rel = "stylesheet"; l.href = url; l.onload = () => ok(true); l.onerror = () => ok(false);
  document.head.append(l);
});

/** @param {() => void} alSonar el sonido de prueba al soltar el volumen @param {string} [grupo] */
export function abrirAjustes(alSonar, grupo = "mano") {
  pantalla ||= Promise.all([import("./ajustes-pantalla.js"), hoja()]).then(([m]) => m.crearAjustes({ alSonar }));
  return pantalla.then((A) => { A.abrir(grupo); return A; }, (e) => { pantalla = null; console.warn("Ajustes no se pudo abrir", e); return null; });
}

/** @param {() => void} alSonar */
export function ponerBotonAjustes(alSonar) {
  const viejo = document.getElementById("b-sonido");
  let b = document.getElementById("b-ajustes");
  if (!b) {
    if (!viejo?.classList.contains("sonido-btn") || document.querySelector(".cv-aj-boton")) return null;
    b = document.createElement("button");
    b.id = "b-ajustes"; b.className = "sonido-btn"; /** @type {HTMLButtonElement} */ (b).type = "button";
    viejo.after(b);
  }
  if (b.childElementCount) return b;                    // ya está puesto
  b.innerHTML = `${ICONO}<span>Ajustes</span>`;
  b.setAttribute("aria-label", "Ajustes: sonido, letra y contraste"); b.setAttribute("aria-haspopup", "dialog");
  b.addEventListener("click", () => abrirAjustes(alSonar));
  return b;
}
