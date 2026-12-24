// Los primeros 20 segundos del mechero (24 dic, etapa 1 de la pieza modelo). La flama ya está encendida y es amarilla: así la dejó
// el maestro. Lo único que responde es el collarín; al abrir el aire la flama se vuelve azul y entonces sale el misterio.
// Aquí no se anima nada: la flama la mueve Ollin y el collarín, Maitl, igual que en el resto de la práctica. Esto solo dice qué
// hacer (una línea y un arco delante del collarín), y qué pasa si se abre de más. Las reglas del gas son las de siempre.
//
//   const ENTRADA = crearEntrada({ E, aviso, poner, cerrarGas, lugar, alLograr });
//     poner()      deja la mesa como la dejó el maestro (COMO_LA_DEJO)      cerrarGas()   la llave a 0
//     lugar()      { x, y, k }: el centro del collarín en px y cuánto crece la señal con la pantalla
//   ENTRADA.empezar() · paso(dt, conDedo) → ¿hay que dibujar? · niega(control) · salir()      ENTRADA.activa
const $ = (id) => document.getElementById(id);
export const COMO_LA_DEJO = { encendido: true, llave: 90, collarin: 0 };
const AZUL_S = 1.1;                                    // con la flama azul y el dedo levantado, esto se disfruta antes del misterio
const APAGADA_S = 2.6;                                 // lo que se queda a oscuras si la apagó con demasiado aire

/** @param {Record<string, any>} o */
export function crearEntrada({ E, aviso, poner, cerrarGas, lugar, alLograr }) {
  const N = { activa: false, empezar, paso, niega, salir };
  let azul = 0, apagada = 0, dicho = "", tNo = 0;
  function mostrar(v) { document.documentElement.classList.toggle("en-entrada", v); $("senal-collarin").hidden = !v; $("entrada-linea").hidden = !v; $("b-guia").hidden = v; }
  function empezar() { N.activa = true; azul = apagada = 0; dicho = ""; poner(); mostrar(true); }
  function salir() { if (!N.activa) return; N.activa = false; mostrar(false); }
  function decir(t, senal) {                           // la línea junto al collarín y, si hace falta, el arco
    const s = $("senal-collarin"); s.classList.toggle("sin-arco", !senal); s.classList.toggle("vacia", !t);
    if (t !== dicho) { dicho = t; if (t) $("senal-texto").textContent = t; }
  }
  function niega(control) {
    const ahora = performance.now(); if (ahora - tNo < 1500) return; tNo = ahora;
    aviso(control === "gas" ? "La llave la cuida tu maestro. Tú gira el collarín." : "Primero gira el collarín: es el anillo de abajo del tubo.", 3500);
  }
  function paso(dt, conDedo) {
    if (!N.activa) return false;
    const p = lugar(), s = $("senal-collarin").style;
    s.left = `${p.x}px`; s.top = `${p.y}px`; s.setProperty("--k", String(p.k));
    if (apagada > 0) { apagada -= dt; if (apagada <= 0) poner(); return true; }
    if (!E.encendido) {
      apagada = APAGADA_S; azul = 0; cerrarGas(); decir("", false);
      aviso("Entró demasiado aire y la flama se apagó. Tu maestro cierra el gas, espera a que se vaya y la vuelve a encender.", 6000); return true;
    }
    const t = E.tipo_de_flama;
    azul = t === "azul" ? azul + dt : 0;
    if (azul > AZUL_S && !conDedo) { salir(); alLograr(); return true; }
    if (t === "sopla") decir("Es mucho aire: ciérralo un poco", false);
    else if (t === "azul") decir(conDedo && azul > 0.5 ? "¡Azul! Ya puedes soltar" : "", false);
    else decir(E.collarin > 3 ? "Sigue girando" : "Gira el collarín", !conDedo);
    return azul > 0;                                   // mientras cuenta, que el reloj siga aunque nada se mueva
  }
  return N;
}
