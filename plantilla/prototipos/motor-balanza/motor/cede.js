// La luz que cede: cuando algo se quema, lo más iluminado baja un poco y vuelve a tener forma. Lo oscuro y lo medio se quedan igual. Cede cada color por su lado, igual que el hombro: si se bajan los tres parejo, sale el
// amarillo de la lámpara y lo blanco se ve crema (se probó, y las reglas de Gato no quieren crema).
// Va ANTES del hombro: después de él lo quemado ya vale 255 y no hay forma que recuperar. Con uCede en 0 no hace nada, ni una cifra. No toca piezas, medidas ni materiales.
// Quien decide cuánto es visual/vivo.js, que mide la imagen terminada. Un solo valor para todas las escenas: la luz baja para todo a la vez, como en un ojo.
export const uCede = { value: 0 };
/** desde qué luz empieza a ceder (1 = blanco de papel) */ export const DESDE = .55;
export const CEDE = /* glsl */ `uniform float uCede;
vec3 cedeA(vec3 c, float s) { vec3 d = max(c - .55, vec3(0.0)); return min(c, vec3(.55)) + d / max(1.0 + s * uCede * d, vec3(.08)); }
/* lo casi blanco cede color por color; lo de color vivo cede entero, para que no se le cambie el tono */
vec3 cedeB(vec3 c, float s) { float m = max(c.r, max(c.g, c.b)); if (uCede <= 0.0 || m <= .55) return c; float vivo = smoothstep(.20, .50, 1.0 - min(c.r, min(c.g, c.b)) / m); return mix(cedeA(c, s), c * (cedeA(vec3(m), s).r / m), vivo); }
vec3 cede(vec3 c) { return cedeB(c, 1.0); }
vec3 descede(vec3 c) { return cedeB(c, -1.0); }`;
/** la misma cuenta, para calcularla sin dibujar */
export const cede = (m, k) => (m > DESDE ? DESDE + (m - DESDE) / (1 + k * (m - DESDE)) : m), descede = (m, k) => (m > DESDE ? DESDE + (m - DESDE) / Math.max(1 - k * (m - DESDE), .08) : m);
/** el hombro de cada pintura: [desde, cuánto queda]. mezcla y fuerte usan el de «Antes» */
export const HOMBRO = { antes: [.70, .30], ahora: [.72, .28] };
const lin = (v) => (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), sube = (x, [a, b]) => (x > a ? a + b * (1 - Math.exp(-(x - a) / b)) : x), baja = (y, [a, b]) => (y > a ? a - b * Math.log(Math.max(1 - (y - a) / b, .012)) : y);
/** qué valor sale en pantalla (0 a 255) con esa luz */ export const sale = (m, k, h = HOMBRO.antes) => { const y = sube(cede(m, k), h); return 255 * (y <= .0031308 ? y * 12.92 : 1.055 * y ** (1 / 2.4) - .055); };
/** qué tanta luz había en un punto que salió con ese valor */ export const luzDe = (v, k, h = HOMBRO.antes) => descede(baja(lin(v / 255), h), k);
/** cuánto debe ceder para que esa luz salga en «meta» */
export const cuanto = (m, meta, h = HOMBRO.antes) => { const f = baja(lin(meta / 255), h); return m <= f || m <= DESDE ? 0 : Math.max(0, ((m - DESDE) / Math.max(f - DESDE, .02) - 1) / (m - DESDE)); };
