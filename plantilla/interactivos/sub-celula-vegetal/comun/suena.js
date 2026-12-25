// El sonido de la mesa de la laminilla (Célula vegetal y Paramecio), con Caquiztli. Todavía no hay eventos propios en
// kit/sonidos/eventos.js (pedido a A); usa los de las tiras de pH, que son los mismos objetos: la gota, el gotero y una tira de papel.
// No hay botón de sonido: manda el volumen de Ajustes (0 = en silencio). El navegador solo deja sonar después de un toque.
import * as ajustes from "../../kit/ajustes.js";
import { crearSonido } from "../../kit/caquiztli.js";
import { alternarSonido, sonidoActivo } from "../../kit/sonido.js";

export function sonidoDeMesa() {
  const SO = crearSonido({ pieza: "ph" }); let tocada = false;
  const comoAjustes = () => { if (tocada && sonidoActivo() !== ajustes.leer("volumen") > 0) alternarSonido(); };
  for (const ev of ["pointerup", "keydown"]) addEventListener(ev, () => { tocada = true; comoAjustes(); }, { once: true, capture: true });
  ajustes.alCambiar(comoAjustes, "volumen"); return SO;
}
