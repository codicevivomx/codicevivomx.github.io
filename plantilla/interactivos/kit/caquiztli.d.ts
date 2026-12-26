// Tipos de kit/caquiztli.js para los archivos que se revisan en modo estricto (tsconfig.estricto.json: Ollin y su
// página de prueba). Con esta declaración el modo estricto no baja a kit/sonido.js, que se revisa en el modo normal.
// Si cambia la interfaz de caquiztli.js, se cambia aquí también.
export interface Renglon { t: number; evento: string; clase: string; sonido: string | null; sono: boolean; motivo: string | null; paso?: string | null; recientes?: string[]; nivel?: number }
export interface Sonido {
  suena(hecho: string, o?: { fuerza?: number; objeto?: string; contra?: string; tamano_cm?: number }): boolean;
  mueve(hecho: string, delta: number, rapido: number): boolean;
  seguir(hecho: string, fuente: () => number, o?: { curva?: number[]; aire?: () => number }): () => void;
  eventos(): string[];
  eleccion(): Record<string, string | null>;
  registro(): Renglon[];
  vaciarRegistro(): void;
  quitar(): void;
}
export function crearSonido(o: { pieza: string; paso?: () => string | null }): Sonido;
export function deOllin(M: { ver: (id: string) => any }, id: string, campo: string): () => number;
export function callar(on: boolean): void;
export function vetarEnAparato(lista: string[]): void;
export function eleccionActual(): Record<string, { archivo: string; material: string; accion: string; clase: string; puntos: number; comparte: boolean } | null>;
