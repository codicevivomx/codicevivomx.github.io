// La meta de «Recorre la muestra» (Gato, 1 ene): «Centra un círculo de borde negro». Es una burbuja de aire, y eso solo lo dice la respuesta.
// Sin página ni 3D: entran datos, salen datos. Qué hay que encontrar y su pregunta vienen de `encontrar` en comodidad.json (los puntos de B).
//   const B = crearBusca({ encontrar, muestra: () => id, campo: () => ({ aumento, fov, limite, foto, burbujas }), carro: () => [x, y] });      // µm
//   B.cuadro(t, buscando)      en cada cuadro. buscando: se ve nítida y ya se le pidió
//   B.hay()      hay una burbuja que encontrar aquí; si no, se da por hecho al recorrer cerca de un campo
//   B.halla()    la que encontró, con su pregunta; null si todavía no · B.hecha(): ya se puede guardar en azul
//   B.pregunta() la misma, cuando ya se leyó que la encontró · B.contesta(): pidió la respuesta
//   B.hacia()    si pasaron 20 s sin encontrarla, hacia dónde se arrastra la imagen: derecha, izquierda, arriba o abajo

/** ms: lo que se queda en el centro para contar, cuándo se dice hacia dónde mover y lo que tarda en leerse que la encontró */
export const QUIETA_MS = 500, PISTA_MS = 20000, LEE_MS = 4500;
/** µm de radio: las demás burbujas que se ven a 4× como un círculo de borde negro también cuentan; quien encuentra otra, la encontró */
const SE_VE = 60;

/** @typedef {{ id: string, es: string, vista: string, aumento: number, en: number[], pregunta: string, respuesta: string }} Punto */
/** @param {{ encontrar: any, muestra: () => string, campo: () => { aumento: number, fov: number, limite: number, foto: boolean, burbujas: any[] }, carro: () => number[] }} o */
export function crearBusca({ encontrar, muestra, campo, carro }) {
  let clave = "", puntos = /** @type {Punto[]} */ ([]), metas = /** @type {Punto[]} */ ([]), halla = /** @type {Punto | null} */ (null), contestada = false;
  let hallada = 0, ahora = 0, dentro = 0, buscando = 0, andado = 0, antes = /** @type {number[] | null} */ (null), desdeAntes = new Set(), empezo = false, eje = "", anda = Infinity, tercio = 0;
  function olvida() { clave = ""; halla = null; contestada = empezo = false; dentro = buscando = andado = 0; antes = null; eje = ""; desdeAntes = new Set(); }
  function lee() {
    const c = campo(), k = `${muestra()} ${c.aumento} ${c.foto}`; if (k === clave) return; clave = k; dentro = 0; empezo = false;
    const L = c.foto ? [] : (encontrar[muestra()]?.puntos || []).filter((/** @type {Punto} */ q) => q.vista === "dibujo" && q.aumento === c.aumento), aire = L.filter((/** @type {Punto} */ q) => q.es === "burbuja");      // Dibujo y Realista son la misma muestra
    puntos = aire.length ? aire : L.filter((/** @type {Punto} */ q) => q.es === "orilla");
    // la que encuentre primero, pequeña o grande, lleva la primera pregunta de B: la otra («¿Cómo llegó aire hasta aquí?») ya diría qué es
    metas = [...puntos.map((q) => (aire.length ? { ...q, pregunta: aire[0].pregunta, respuesta: aire[0].respuesta } : q)), ...(aire.length ? c.burbujas.filter((b) => b.R >= SE_VE && !aire.some((/** @type {Punto} */ q) => Math.hypot(q.en[0] + b.wx, q.en[1] + b.wy) < 5)).map((b, i) => ({ ...aire[0], id: `otra-${i}`, en: [-b.wx, -b.wy] })) : [])];
    tercio = c.fov / 6; anda = Math.min(c.fov, c.limite);      // la raíz y las diatomeas son más chicas que el campo
  }
  const lejos = (/** @type {Punto} */ q, /** @type {number[]} */ c) => Math.hypot(q.en[0] - c[0], q.en[1] - c[1]);
  return {
    olvida, hay: () => { lee(); return !!puntos.length; }, halla: () => halla, contesta: () => { contestada = true; },
    /** ya se leyó qué encontró: toca su pregunta */ pregunta: () => (halla && ahora - hallada > LEE_MS ? halla : null), contestada: () => contestada, hecha: () => !!halla || (!puntos.length && andado >= anda),
    /** @param {number} t ms @param {boolean} si */
    cuadro(t, si) {
      const paso = Math.min(1000, t - ahora); ahora = t; if (!si) { dentro = 0; antes = null; return; } lee(); const c = [...carro()]; if (antes) andado += Math.hypot(c[0] - antes[0], c[1] - antes[1]); antes = c; if (halla) return;
      if (!empezo) { empezo = true; desdeAntes = new Set(metas.filter((q) => lejos(q, c) < tercio).map((q) => q.id)); }      // la que ya estaba en el centro no se encontró: cuenta si sale y regresa
      buscando += paso;      // el reloj de verdad: en un aparato lento, 20 s son 20 s. Con la página escondida no corre
      let cerca = /** @type {Punto | null} */ (null);
      for (const q of metas) { const d = lejos(q, c); if (d >= tercio) desdeAntes.delete(q.id); else if (!desdeAntes.has(q.id) && (!cerca || d < lejos(cerca, c))) cerca = q; }
      if (!cerca) dentro = 0; else { dentro ||= t; if (t - dentro >= QUIETA_MS) { halla = cerca; hallada = t; } }
    },
    hacia() {
      if (halla || dentro || buscando < PISTA_MS || !puntos.length) return ""; const c = carro(), q = puntos.reduce((a, b) => (lejos(b, c) < lejos(a, c) ? b : a)), x = c[0] - q.en[0], y = c[1] - q.en[1];      // la imagen va al revés que el carro. Un lado a la vez: se acaba uno y luego el otro
      const falta = eje ? Math.abs(eje === "x" ? x : y) : 0; if (falta < tercio / 2) eje = Math.abs(x) > Math.abs(y) ? "x" : "y"; return eje === "x" ? (x > 0 ? "derecha" : "izquierda") : y > 0 ? "abajo" : "arriba";
    },
  };
}
