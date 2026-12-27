// Cuándo cambia el vidrio. Solo para la pieza cuya luz baja sin cambiar de lugar; en las demás el tema se escribe a mano y manda el color del texto.
// luz: de 0 a 1, la de la escena. Dos umbrales: entre 0.52 y 0.66 se queda como estaba, por eso no parpadea
export const temaDe = (luz, antes, dedoAbajo = false) => dedoAbajo ? antes : luz < 0.52 ? "oscuro" : luz > 0.66 ? "claro" : antes;
