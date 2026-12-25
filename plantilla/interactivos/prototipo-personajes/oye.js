// Lo que se oye al vestirse. Los golpes van en el segundo en que pasan; el roce de la tela sigue la velocidad de las manos.
// Aquí no se nombra ningún archivo: Caquiztli los elige por material y acción (kit/sonidos/eventos.js).
import { B, C } from "./gestos.js";

/** [segundo del movimiento, qué pasa] */
export const GOLPES = {
  bata: () => [[B.sale, "percha"], ...B.botones.map((t) => [t + 0.05, "broche"])],
  lentes: () => [[C.sale, "percha"], [C.atras + 0.08, "correa"]],
  pelo: (id) => (id === "rizos" ? [[C.sale, "percha"], [C.atras + 0.08, "correa"]] : [[id === "chongo" ? 1.38 : 2.32, "correa"]]),
};
const TELA = { bata: 1, pelo: 0.35, lentes: 0 };

/** Devuelve lo que se llama en cada cuadro con quien se viste (o null). */
export function crearOye(S) {
  let nivel = 0, estado = "", t = 0; const suena = { percha: () => S.suena("percha.suelta", { fuerza: 0.35 }), broche: () => S.suena("broche.cierra", { fuerza: 0.4 }), correa: () => S.suena("correa.ajusta", { fuerza: 0.45 }) }; const antes = {}; S.seguir("tela.roza", () => nivel, { curva: [0, 0, 1, 0.4] });
  return (a, dt) => {
    let rapidas = 0; const k = a && (TELA[a.estado] || 0);
    if (a) for (const l of ["mano_i", "mano_d"]) { const p = a.al.donde[l]; if (antes[l] && dt > 0) rapidas = Math.max(rapidas, p.distanceTo(antes[l]) / dt); (antes[l] ||= p.clone()).copy(p); }
    const meta = k && a.t > (a.estado === "bata" ? B.sale : 0.2) ? k * Math.min(1, rapidas / 0.7) : 0; nivel += (meta - nivel) * Math.min(1, dt * 9); if (nivel < 0.01) nivel = 0;
    if (!a) { estado = ""; return; } if (a.estado !== estado || a.t < t) { estado = a.estado; t = 0; }
    for (const [cuando, que] of GOLPES[estado]?.(a.id) || []) if (t < cuando && a.t >= cuando) suena[que]();
    t = a.t;
  };
}
