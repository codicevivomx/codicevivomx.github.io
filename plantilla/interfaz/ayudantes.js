// Para las piezas: import { ayudante, AYUDANTES } from "…/interfaz/ayudantes.js". Los dibujos están en ayudantes-base.js.
import "./ayudantes-base.js";
/** @type {{ AYUDANTES: Record<string, string>, ayudante: (tipo: string, opciones?: { estado?: string, hacia?: string, nombre?: string, numero?: number | string | null, estilo?: string }) => string }} */
export const { AYUDANTES, ayudante } = /** @type {any} */ (globalThis);
