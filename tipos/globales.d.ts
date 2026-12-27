// Ganchos que el kit deja en «window» para las suites y para que arranque.js y el kit se pongan de acuerdo.
// Solo son para la revisión de tipos (npm run tipos): no llegan a ninguna página.
interface Window {
  __avisosError?: any; __avisosInstalados?: boolean; __errores?: string[]; __portada?: () => void; __paneles?: any; __rotulos?: any;
  __sonidos?: string[]; __sonidosReales?: string[]; __tomas?: string[]; __vibraciones?: any[]; __ollin?: any; __maitl?: any;
  webkitAudioContext?: typeof AudioContext;
  __ritmo?: { t: number; pantalla: number; tope: boolean; cuenta: number; readonly seVe: boolean; adorno(f: FrameRequestCallback): number; antes(f: (t: number) => void): void }; __medir?: any; __parte?: () => string; __calidad?: any; __tlahcuilo?: any;
}
