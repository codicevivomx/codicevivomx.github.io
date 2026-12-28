// Kit · el molde por dentro (docs/molde.md). Convierte los DATOS de una pieza en una pieza que abre. No decide cómo se ve:
// busca ganchos en la página y los llena; si un gancho no está, esa parte no se muestra y lo demás sigue.
//
//   crearPieza({ id: "mi-pieza", datos, motores: [conTlahcuilo(niveles), conMaitl(tacto), conOllin({ modulos, calibracion }), conCaquiztli(), conAmatl(), conTlamatini()] });
//
// Cada motor entra por su conector (kit/pieza/<motor>.js) y la pieza importa solo los que usa: una actividad de tarjetas no baja three.
// Un conector es una función (P) => { nombre, y lo que necesite de: estado(), poner(id, v, motivo), control(c), tope(id), accion(id), evaluar(s, nuevo),
// momento(m), pausa(si), reinicio(), abre(), urge(), paso(ms), dibujar(t), listo (promesa), revisar() }. «propio.js» de una pieza es un conector más.
//
// Ganchos de la página: [data-accion="<id>"] botones · [data-lectura="<id>"] textos que cambian · input[data-control="<id>"] deslizadores ·
// #lienzo #cargando #nivel-sel #nivel-estado (Tlahcuilo) · #pasos y lo de adentro (Guíame) · #barra (cuaderno y Ajustes) · #aviso.
//
// La regla: el estado (E) cambia en UN lugar, cambiar(). Lo que mide un aparato no se guarda: se lee de Ollin en estado().
//
// Un solo momento: lo que PASA (tocó el agua, topó con el fondo) se avisa una vez, con su fuerza, y todos responden en el mismo cuadro.
//   P.momento({ que: "entra_al_agua", donde: "tubo1", fuerza: 0.7 })      lo dice quien lo sabe: Ollin y Maitl solos; una pieza, desde propio.js
//   "momentos": { "entra_al_agua": { "suena": "solido.entra", "vibra": 14, "fuerte": 40 } }      «fuerte»: el dato de Ollin que ya es fuerza 1
import { instalarAvisos, proteger, reportar } from "./aviso-error.js";
import { crearAjustes } from "./ajustes-pantalla.js";
import { leerDatos } from "./datos.js";
import { compilar } from "./condicion.js";
import { llenar } from "./pieza/datos.js";
import { conPalabras } from "./pieza/comodidad.js";

const ORDEN = ["Tlahcuilo", "Maitl", "Ollin", "Caquiztli", "Amatl", "Tlamatini", "presenta", "marca", "lectura", "lleva", "balanza", "minijuegos", "interfaz", "propio"];      // «mano» no está: va antes que todos, para que «Soltar» ya ocupe su lugar cuando Tlahcuilo mide
/** ¿se movió algo de verdad? Se mide contra lo último que se avisó: una aguja que ya casi para cruza el cero muchas veces sin que se vea, y cada cruce volvía a dibujar todo (26 dic) */
/** lo que el molde le pide a un conector. Son funciones: ninguno puede usar estos nombres para un dato */
export const FUNCIONES = ["conectar", "estado", "poner", "control", "tope", "muesca", "accion", "evaluar", "momento", "pausa", "reinicio", "abre", "urge", "paso", "dibujar", "revisar"];
/** nombres del molde que un conector tapa con otra cosa; se mira sin leer el dato, que a esa hora puede no estar listo @param {any} c @returns {string[]} */
export const tapados = (c) => FUNCIONES.filter((k) => { const d = Object.getOwnPropertyDescriptor(c, k); return !!d && typeof d.value !== "function" && !(d.value == null && !d.get); });
const NADA = 5e-5;
export const cambioAlgo = (/** @type {Record<string, any>} */ a, /** @type {Record<string, any>} */ b) => {
  const K = Object.keys(b).filter((k) => k !== "__t"); if (K.length !== Object.keys(a).filter((k) => k !== "__t").length) return true;
  return K.some((k) => (typeof a[k] === "number" && typeof b[k] === "number" ? !Object.is(a[k], b[k]) && !(Math.abs(a[k] - b[k]) <= NADA) : String(a[k]) !== String(b[k])));
};
const LATE_MS = 8000;      // lo que late una señal después del último toque o cambio

/** «comodidad»: lo que la pieza declara para usarse a la primera (kit/pieza/comodidad.js); los motores lo leen en P.comodidad y las frases de los pasos salen de ahí
 * @param {{ id: string, datos: any, comodidad?: any, motores?: ((P: any) => any)[] }} o */
export function crearPieza({ id, datos, comodidad = null, motores = [] }) {
  instalarAvisos(id); datos = conPalabras(datos, comodidad);
  const L = leerDatos(datos), E = { ...L.inicial }, problemas = /** @type {string[]} */ ([]);
  const limites = Object.fromEntries((datos.variables || []).map((/** @type {any} */ v) => [v.id, v]));
  /** @type {any[]} */ let conectores = [];
  const cada = (/** @type {string} */ que, /** @type {any[]} */ ...a) => { for (const c of conectores) if (typeof c[que] === "function") c[que](...a); };
  const $ = (/** @type {string} */ x) => /** @type {any} */ (document.getElementById(x));
  /** el estado la última vez que cambió algo @type {Record<string, any>} */ let visto = {};
  let conCiclo = false, abierta = false, pausada = false, vuelta = 0, antes = 0, pulso = 0, movio = 0;
  const PAUSAS = new Set();                                             // quién pidió la pausa: sigue cuando ya nadie la pide
  const MOMENTOS = datos.momentos || {}, COLA = /** @type {any[]} */ ([]);

  const P = {
    id, datos, comodidad, L, E, problemas, $, llenar, motores: /** @type {Record<string, any>} */ ({}),
    /** lo que ven Guíame, Tlamatini, la colección y las lecturas: E + lo que dice cada motor + las derivadas */
    estado() { const s = { ...E }; for (const c of conectores) Object.assign(s, c.estado?.()); return L.derivar(s); },
    /** EL ÚNICO lugar donde cambia el estado; quien quiera cambiarlo llama a poner() */
    cambiar(/** @type {string} */ que, /** @type {any} */ v, motivo = "") {
      const antes = E[que]; if (antes === v) return;
      E[que] = v; cada("control", { id: que, v, antes, motivo });
      if (!conCiclo) P.cambio();
    },
    /** pide un valor: si es de un control que se siente (Maitl), pasa por él; si no, se respeta su «min» y «max» */
    poner(/** @type {string} */ que, /** @type {any} */ v, motivo = "") {
      if (!(que in E)) { reportar(new Error(`«${que}» no está en "variables"`), "poner"); return; }
      for (const c of conectores) if (c.poner?.(que, v, motivo)) return;
      const { min = -Infinity, max = Infinity } = limites[que] || {};
      P.cambiar(que, typeof v === "number" ? Math.min(max, Math.max(min, v)) : v, motivo);
    },
    /**
     * Pasó algo: qué, dónde y con qué fuerza (0 a 1). Todos los motores lo reciben en este mismo cuadro y en el mismo orden; si al
     * responder uno avisa otro momento, ese espera a que todos hayan oído el primero.
     */
    momento(/** @type {{ que: string, donde?: any, fuerza?: number }} */ { que, donde = "", fuerza = MOMENTOS[que]?.fuerza ?? 0.5 }) {
      if (pausada) return;
      COLA.push(Object.freeze({ que, donde, fuerza: fuerza > 0 ? Math.min(1, fuerza) : 0, cuando: performance.now(), datos: MOMENTOS[que] || {} }));
      if (COLA.length > 1) return;
      try { for (let k = 0; k < COLA.length && k < 32; k++) cada("momento", COLA[k]); } finally { COLA.length = 0; }      // 32: dos que se contestan sin fin no traban la página
    },
    /** todo se detiene donde está: ni avanza el tiempo, ni dibuja, ni suena. Al seguir, ese rato no existió para nadie */
    pausar(quien = "") { PAUSAS.add(quien); if (pausada) return; pausada = true; cancelAnimationFrame(vuelta); cada("pausa", true); },
    seguir(quien = "") { PAUSAS.delete(quien); if (!pausada || PAUSAS.size) return; pausada = false; antes = 0; cada("pausa", false); if (conCiclo && abierta) vuelta = requestAnimationFrame(ciclo); },
    get enPausa() { return pausada; },
    /** el reloj de las señales que laten: 30 cuadros por segundo, y se queda quieto si nadie toca ni cambia nada (docs/estandar-instrumentos.md, «Límites para celular») */
    get pulso() { return Math.floor(pulso / 33) * 33; },
    decir(/** @type {string} */ t) { if (P.motores.interfaz) { P.motores.interfaz.aviso(t); return; } const a = $("aviso"); if (a) a.textContent = t; },
    /** algo pudo cambiar: se relee el estado y se avisa a quien lo mira, solo si de verdad cambió o si alguien cuenta el tiempo */
    cambio(forzar = false) {
      if (!abierta || pausada) return;
      const s = P.estado(), nuevo = forzar || cambioAlgo(visto, s);
      if (!nuevo && !conectores.some((c) => c.urge?.())) return;
      if (nuevo) { movio = performance.now(); visto = { ...s }; }
      for (const l of LECTURAS) {
        const t = llenar((l.textos.find((/** @type {any} */ x) => x.f?.(s)) || l).texto, s);
        for (const e of document.querySelectorAll(`[data-lectura="${l.id}"]`)) if (e.textContent !== t) e.textContent = t;
      }
      for (const e of /** @type {NodeListOf<HTMLInputElement>} */ (document.querySelectorAll("input[data-control]"))) if (document.activeElement !== e) e.value = String(E[e.dataset.control || ""]);
      cada("evaluar", s, nuevo);
    },
    reiniciar() {
      for (const v of datos.variables || []) P.poner(v.id, v.inicial, "reinicio");
      cada("reinicio"); P.cambio(true);
    },
    /** lo que hace un botón: lo declara "acciones"; «reiniciar» ya existe */
    hacer(/** @type {string} */ cual) {
      const a = ACCIONES.get(cual);
      if (cual === "reiniciar") P.reiniciar();
      else if (a?.suma) P.poner(a.cambia, E[a.cambia] + a.suma);
      else if (a?.pone) for (const [k, v] of Object.entries(a.pone)) P.poner(k, v);
      if (a?.dice) P.decir(llenar(a.dice, P.estado()));
      cada("accion", cual, a); P.cambio();
    },
    /** lo que la pieza trae mal, dicho en palabras. Vacío: todo se entendió y todo botón hace algo */
    revisar() {
      const r = [...problemas, ...L.faltan.filter((/** @type {string} */ x) => x.includes(":")).map((/** @type {string} */ x) => `falta en los datos: ${x}`), ...L.sinEntender.map((/** @type {string} */ x) => `no se entiende: ${x}`)];
      for (const c of conectores) r.push(...(c.revisar?.() || []));
      for (const b of /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll("[data-accion]"))) {
        const x = b.dataset.accion || ""; if (x !== "reiniciar" && !ACCIONES.has(x) && !conectores.some((c) => c.acciones?.includes(x))) r.push(`el botón «${b.textContent?.trim()}» pide «${x}», que nadie hace`);
      }
      return r;
    },
  };

  const ACCIONES = new Map((datos.acciones || []).map((/** @type {any} */ a) => [a.id, a]));
  const LECTURAS = (datos.lecturas || []).map((/** @type {any} */ l) => ({ ...l, textos: (l.textos || []).map((/** @type {any} */ x) => ({ texto: x.texto, f: compilar(x.si) })) }));

  if ($("barra")) crearAjustes({ boton: $("barra") });
  // se guarda el mismo objeto: copiarlo congelaría sus «get» en su primer valor
  for (const m of motores) { const c = m(P); if (c) { c.nombre ??= "propio"; conectores.push(c); for (const k of tapados(c)) problemas.push(`el conector «${c.nombre}» usa «${k}» para un dato, y el molde lo llama como función`); } }
  conectores.sort((a, b) => ORDEN.indexOf(a.nombre) - ORDEN.indexOf(b.nombre));
  P.motores = Object.fromEntries(conectores.map((c) => [c.nombre, c]));
  for (const c of conectores) c.conectar?.();                          // ya están todos: aquí se buscan entre sí (P.motores)
  conCiclo = conectores.some((c) => c.paso || c.dibujar) || L.guiame.some((/** @type {any} */ p) => p.cadaCuadro);

  // en un marco que no se ve (kit/arranque.js, punto 5) se detiene entera; al verse, sigue donde estaba
  window.addEventListener("vista", (/** @type {any} */ e) => { if (e.detail.seVe) P.seguir("vista"); else P.pausar("vista"); });
  document.addEventListener("pointerdown", () => { movio = performance.now(); }, { capture: true, passive: true });
  document.addEventListener("click", proteger((/** @type {any} */ e) => {
    const b = e.target.closest?.("[data-accion]"); if (b && !b.disabled) P.hacer(b.dataset.accion);
  }, "tocar un botón"));
  document.addEventListener("input", proteger((/** @type {any} */ e) => { const q = e.target.dataset?.control; if (q) { P.poner(q, +e.target.value); P.cambio(); } }, "mover un deslizador"));

  // el ciclo: el tiempo solo se le pasa a los motores; una actividad sin 3D ni simulación no gasta batería dibujando
  const cuadro = proteger((/** @type {number} */ t) => {
    const ms = antes ? t - antes : 0; antes = t;
    pulso += ms * Math.min(1, Math.max(0, (LATE_MS - (performance.now() - movio)) / 1000));      // el último segundo va cada vez más lento: no se corta de golpe
    cada("paso", ms); P.cambio(); cada("dibujar", t);
  }, "dibujar");
  const ciclo = (/** @type {number} */ t) => { vuelta = requestAnimationFrame(ciclo); cuadro(t); };

  /** @type {any} */ (P).listo = Promise.all(conectores.map((c) => c.listo)).then(() => {
    abierta = true; if ($("cargando")) $("cargando").hidden = true;
    P.cambio(true); if (conCiclo && !pausada) vuelta = requestAnimationFrame(ciclo);
    cada("abre"); /** @type {any} */ (P).abierta = true;
  }, (err) => { if ($("cargando")) $("cargando").hidden = true; reportar(err, "abrir la pieza"); });
  /** @type {any} */ (window).__pieza = P;                             // para las pruebas y el panel de motores
  return P;
}
