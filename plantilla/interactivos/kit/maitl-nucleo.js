// Kit · Maitl («mano» en náhuatl) · núcleo del agarre: solo números, sin 3D ni DOM (corre igual en node, para las pruebas).
// La capa que ve el alumno (dedos, sombra, aro, perilla de altura, botón «Soltar») es kit/maitl.js.
//
// Reglas (encargo de Gato, 15 dic):
//  1. Agarre pegado: lo que se toma se queda en la mano. Solo sale de ella al ponerlo en una superficie válida
//     (bajarlo hasta tocarla) o con el gesto de soltar (soltar()). Nada más lo suelta: ni levantar el dedo, ni una
//     condición rota, ni un gesto raro.
//  3. El movimiento se calcula en la mesa: el dedo es un rayo y se corta con el plano de trabajo (horizontal, a la
//     altura de la mano). El objeto sigue ese punto con la velocidad de una mano; no hay brincos con la cámara rasante.
//  4. Zonas (sobre la flama, en el azulejo): se sabe si el objeto está alineado (en planta) y si está dentro (además a
//     la altura). En horizontal solo avisa: no jala el objeto.
//  5. La altura es aparte: plano de trabajo por tarea (plano(obj)) y altura(h) para subir y bajar.
//     Altura de tarea (Gato, 16 dic): al llegar sobre una zona (alinearse con ella moviendo la mano), la mano se
//     acomoda CERCA de su altura: a `cerca` m de ella (por omisión, su tolerancia + 8 mm: el aro queda ámbar, no
//     brillante). Lo que falta lo afina el alumno con altura(h). Si ya estaba cerca, no se mueve. Tomar algo que ya
//     está en su zona no lo acomoda: solo cuenta llegar.
//  6. Condición rota: la mano avisa (alAvisar) y espera; el objeto sigue en la mano y se puede corregir.
//
// Revisión de B (docs/revision-maitl.md, 16 dic) · lo que cambió:
//  · Sin brincos de altura (riesgo 1): si en el camino hay algo más alto que la mano (un aro, la boca del mechero), el
//    objeto se detiene en su orilla, sube a velocidad de mano y entonces cruza. Ya no aparece arriba de golpe.
//  · cancelar(donde?) (riesgo 3): vacía la mano sin soltar ni caer (reinicio, cambio de modo). No llama alSoltar,
//    alCaer ni alPoner; el objeto queda quieto en `donde` o, sin él, apoyado en lo que tiene abajo.
//  · Avisos de zona parejos (punto 4): cada alEntrar tiene un solo alSalir y nunca llega alSalir sin alEntrar antes.
//    alSalir(obj, idZona, motivo): "movido" | "puesto" | "soltado" | "cancelado". Al pasar de una zona a otra pegada
//    sale de la primera y luego entra en la segunda.
//  · Una superficie, un objeto (punto 5): no se deja algo donde ya hay otra cosa (alNegar «ocupado»), salvo que la
//    superficie diga `varios: true`.
//  · Centrar sin brinco (punto 6): al ponerlo en una superficie que centra, el objeto se desliza a su centro a
//    velocidad de mano (obj.asienta), no brinca.
//
//   const N = crearAgarre({
//     objetos: [{ id: "tubo", x, y, z, radio }],             // y = la base del objeto (m); radio = su huella
//     mesa: { y: 0, valida: true },                           // valida: se puede dejar sobre la mesa (o acepta(obj))
//     limites: { x: [-0.5, 0.5], z: [-0.3, 0.3], yMax: 0.4 },
//     superficies: () => [{ id, x, y, z, radio, acepta?(obj), centra? }],   // dónde se apoya algo (acepta: se puede dejar)
//     zonas: () => [{ id, x, y, z, radio, tol, cerca?, acepta?(obj) }],     // tol: ± m de altura · cerca: a cuánto se acomoda al llegar (false: no se acomoda)
//     plano: (obj) => 0.12,                                   // altura de trabajo de la tarea de hoy
//     puede: (obj) => true | "motivo",                        // si hoy se puede tomar (caliente sin pinzas → motivo)
//     condicion: (obj, { zona, alineada, altura }) => null | "motivo",
//     alTomar, alPoner(obj, sup), alSoltar(obj, { altura }), alCaer(obj, { altura, sup, valida }),
//     alAvisar(obj, motivo), alCorregir(obj, motivo), alNegar(obj, motivo), alEntrar(obj, zona), alSalir(obj, idZona) });
//   N.tomar(id) · N.apuntar(rayo) · N.mover(rayo) · N.desapuntar() · N.llevar(x, z) · N.altura(h) · N.soltar() · N.paso(dt) · N.acompanar() (la página acaba de mover una superficie: lo que tiene encima va con ella)
//   N.cancelar(donde?) · N.colocar(id, donde) · N.soporte(id) · N.solidos(sinEste?)
//
// Choques (idea de Gato, 16 dic) · cada cosa declara su forma como dato (kit/formas.js: caja, cilindro o cápsula):
//     objetos: [{ id: "tubo", …, forma: { tipo: "capsula", radio: 0.008, alto: 0.15 } }]
//     obstaculos: () => [{ id: "mechero", x, y, z, forma: { tipo: "cilindro", radio: 0.02, alto: 0.14 }, acepta?(obj) }]
//  · Lo que se carga no atraviesa nada: ni obstáculos ni otros objetos con forma. Si lo que estorba se puede librar por
//    arriba, el objeto se detiene en su orilla, sube y cruza (como con las superficies); si no, resbala por su lado.
//  · Al soltarlo (o al bajarlo) se apoya en lo que tiene abajo: la mesa, una superficie o la tapa de un sólido. Sobre
//    un sólido solo se DEJA (ponerlo) si su `acepta(obj)` regresa true; soltado ahí, cae y queda encima.
//  · Un objeto con forma que se queda sin apoyo (le quitaron lo de abajo) cae.
//  · revisar() marca lo que quede encimado (metido en otra cosa) o flotando.
//  Un objeto sin `forma` se comporta como antes (solo superficies). Costo medido: probar-maitl-nucleo.mjs (< 0.1 ms).
// Controles fijos (17 dic; bug de Gato en el mechero) · lo que se agarra sin cargarlo: palanca, collarín, perilla.
//     fijos: () => [{ id: "palanca", x, y, z, radio: 0.02, suelta?: 1 }]      // radio en metros, alrededor de su centro
//  · N.tomarControl(id) lo agarra (con la mano vacía); N.dedoEnControl(rayo) en cada movimiento del dedo: si el dedo
//    pasa a más de `suelta` radios de la ORILLA del control (por omisión 1: a más de 2 radios de su centro), se suelta
//    solo con el motivo «alejado». N.soltarControl(motivo) lo suelta (por omisión «dedo»). N.control = { id, … } o null.
//  · Avisos: alTomarControl(control) · alSoltarControl(control, motivo: "dedo" | "alejado" | "camara" | "cancelado").
//  · estado().postura dice cómo va la mano: "neutra" (vacía), "control" o "carga". Al soltar un control siempre vuelve
//    a "neutra": la página (o el kit de manos) lee eso para regresar la mano a su postura de descanso.
// Tacto real, etapa 1 (19 dic; docs/maitl-tacto.md) · peso, rapidez de contacto e inventario:
//     objetos: [{ id, …, masa_g: 85 }]   o   masa: () => gramos de ahora (cuerpo + contenido, p. ej. de Ollin)
//     inventario: ["capsula", "tubo"]     // lo que está en la mesa desde el inicio (de tacto.json, kit/tacto.js)
//  · Peso: lo cargado sigue a la mano con un retraso que sale de su masa (retraso_s de kit/tacto.js: 0 hasta 10 g,
//    0.18 s con 1 kg). Es un resorte con amortiguamiento crítico resuelto exacto: no rebota, no se pasa y da lo mismo
//    a 30 que a 120 cuadros. Sin masa, el objeto va pegado a la mano, como antes. objeto.ladeo = { x, z } (radianes,
//    hasta 4°) es cuánto se inclina contra el arranque y el frenado: solo para pintarlo.
//  · Agua (24 dic; kit/maitl-agua.js): `aguas: () => [{ id, x, z, radio, y, fondo?, de? }]`. Lo que entra se frena: en la mano va más
//    lento y con más retraso; suelto, cae hasta su rapidez límite. El nivel lo dice la página (Ollin); Maitl no lo mueve.
//  · Contacto (24 dic; kit/maitl-contacto.js): alContacto(c, obj) da en un solo aviso qué tocó qué, dónde y con qué fuerza:
//    "cae", "apoya", "topa", "entra_agua", "hundido" y "sale_agua". Es para que imagen y sonido respondan a lo mismo.
//  · Rapidez: alCaer(obj, { …, rapidez }) y alPoner(obj, sup, { rapidez }) dicen a cuántos m/s tocó. El daño lo decide
//    la pieza u Ollin.
//  · Lo soltado se queda donde cae. Con `inventario`, mover un objeto con colocar() o cancelar(donde) sin decir por
//    qué es un TELETRANSPORTE: se anota en N.teletransportes y revisar() lo reporta. Los únicos motivos que valen:
//    colocar(id, donde, { motivo: "reinicio" | "rescate" }). También se anota el objeto que avance en un paso más de lo
//    que la mano o la caída permiten.
//  · revisar() suma «inventario conservado»: cada objeto declarado existe una sola vez y está en un solo lugar (en la
//    mano, cayendo o quieto sobre algo).
// Encajado (23 dic; primer paso de los encajes, docs/maitl-tacto.md §3e): lo que quedó puesto en algo que la página mueve
// (la laminilla en la platina, el gotero en su frasco) deja de ser de la mano: no cae, no estorba y su lugar lo dice la página.
//     objetos: [{ id, …, desde: () => ({ x, y, z }) }]        // de dónde sale (su base) cuando se toma estando encajado
//  · N.encajar(id) lo entrega (también si estaba en la mano: la vacía sin soltar ni caer). N.tomar(id) lo saca de donde
//    diga desde(). No es un teletransporte: lo que lo llevaba es la pieza en que estaba encajado.
// Huecos y acostados (24 dic, etapa 3; docs/maitl-tacto.md §9):
//     objetos: [{ id, …, forma (con hueco, compuesta: kit/formas.js), reposo: "acostado", rumbo?: grados, casa?: [x, y, z], acepta?(obj) }]
//     mesa: { y, x: [a, b], z: [a, b] }        // el tablero; lo que se suelta fuera de él cae al piso y regresa a su casa
//  · Lo que está dentro de un hueco se apoya en su piso y viaja con su recipiente (estado «dentro»; su peso cuenta).
//    Dejar algo dentro o encima de un objeto o de un obstáculo vale si su acepta(obj) regresa true.
//  · Reposo: «acostado» no se para solo: al dejarlo o al caer se tumba en 0.25 s (estado «tumba») hacia donde quepa,
//    empezando por su rumbo, y queda acostado. Dentro de un hueco, o en una superficie con `sostiene: true`, sigue de
//    pie. «cualquiera» solo se tumba si cayó a 1 m/s o más (5 cm). Lo que no es más alto que ancho ya está acostado.
//    objeto.tumbo = { k: 0…1, rumbo } es para pintarlo. Su (x, z) es siempre la de su base.
//  · Mal apoyado: si el centro queda fuera de lo único que lo sostiene, resbala hacia ese lado (estado «resbala») y cae.
//  · Fuera de la mesa: cae (estado «fuera» al llegar al piso) y a los 0.6 s está en su casa, o junto a ella si está
//    ocupada. alSalirse(obj) avisa; si la página regresa false, ella lo acomoda.
// Agarres, herramientas y aire caliente (24 dic, etapa 4; docs/maitl-tacto.md §9):
//     objetos: [{ id, …, agarres: [{ id, en: [x, y, z], postura, con?: "mano" | herramienta, si?, eje?, desde? }], herramienta?: { punta: [x, y, z], tol_m? }, no_tocar? }]
//     condiciones: { fria: (obj) => true | "motivo" }     // contesta el «si» de los agarres
//     desvios: () => [{ id, x, y, z, radio, alto }]       // columnas que la mano rodea (el aire caliente); lo que lleva sí puede entrar
//  · N.tomar(id, { punto }) toma por el agarre permitido más cercano al dedo. Un objeto sin `agarres` se toma como siempre.
//  · Con una herramienta en la mano, N.tomar(otro) la lleva hasta su agarre y lo prende (N.mano.va mientras llega). Desde
//    ahí N.mano.id es lo que carga y N.mano.con la herramienta (estado «herramienta»): zonas, superficies y condiciones
//    ven el objeto. Al ponerlo o soltarlo, la herramienta sigue en la mano. N.apretar() prende lo que la punta tenga a
//    `tol_m`; N.abrir() lo suelta. objeto.cierre = 0 (abierta) … 1 (apretada), para pintarla.
//  · N.puntoMano() dice dónde va la mano y con qué postura. Ese punto nunca entra en un desvío: va por su orilla y sigue.
//    alRodear(obj, desvio) avisa al empezar; estado().mano.rodea dice cuál.
// Encajes (24 dic, etapa 5; docs/maitl-tacto.md §9):  encajes: () => [leerEncaje({ … })]   (kit/tacto.js; con tacto.json salen de ahí) · ayuda: 1.5
//  · Dentro de su tolerancia (`tol_mm` × ayuda), el objeto se acerca al eje conforme baja, como en un embudo; no jala de lejos.
//    Al llegar al fondo queda puesto (objeto.encaje) con el descuadre con que entró, hasta `holgura_mm`, y no cae ni se tumba.
//  · «colgar» y «pinzar» de lado: el punto del objeto llega por donde dice el eje (± tol_grados) y se deja al bajarlo o soltarlo.
//  · Si no entra, alNegar(obj, "desalineado" | "chueco" | "ocupado"). alEncajar(obj, encaje, { rapidez, descuadre_m }) y
//    alSalirEncaje(obj, encaje) van siempre en pareja.
//  · «enroscar»: al ponerla queda suelta; N.enroscar(id, grados) la gira (positivo aprieta) y baja con su rosca. Con la rosca
//    puesta no se toma («enroscado»). alRosca(obj, { grados, vueltas, tope: "apretado" | "suelto" | null }).
//   rayo: { o: [x, y, z], d: [x, y, z] } (el dedo visto desde la cámara) · N.mano · N.objeto(id) · N.estado() · N.revisar()
import { solido, tocan, cadaParte, juntas, acostada, girarAcostada, cabe, apoyoEn, bajoDe, masCerca } from "./formas.js";
import { retraso_s } from "./tacto.js";
import { crearFreno, sumergido } from "./maitl-agua.js";
import { contacto } from "./maitl-contacto.js";
const fin = (v) => typeof v === "number" && Number.isFinite(v);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const G = 9.81;
const LADEO_MAX = 4 * Math.PI / 180, LADEO_A = 3, LADEO_TAU = 0.08;   // inclinación de carga: 4° a 3 m/s² o más, suavizada 80 ms
const MOTIVOS = ["reinicio", "rescate"];
const CAIDA = 0.5, T_TUMBA = 0.25, V_VUELCA = 1, V_RESBALA = 0.25, T_FUERA = 0.6;   // m al piso · s en acostarse · m/s que tumban · m/s al resbalar · s para regresar
const V_ACOMODA = 0.3, TOL_PUNTA = 0.015, T_ATORADA = 0.4, HOLGURA = 0.002;   // m/s en que la herramienta se acomoda a lo que prendió · m · s sin avanzar · m entre la mano y el aire caliente

export function crearAgarre({ objetos = [], mesa = { y: 0, valida: true }, limites = { x: [-0.5, 0.5], z: [-0.3, 0.3], yMax: 0.4 },
  superficies = () => [], zonas = () => [], obstaculos = () => [], desvios = () => [], encajes = () => [], aguas = () => [], ayuda = 1, fijos = () => [], condiciones = {}, plano = () => 0.12, puede = () => true, condicion = () => null,
  velocidad = 1.2, velocidadY = 0.5, cerca = 0.012, rasante = 0.02, inventario = null,
  alTomar, alPoner, alSoltar, alCaer, alSalirse, alAvisar, alCorregir, alNegar, alEntrar, alSalir, alRodear, alTocarMal, alApretar, alEncajar, alSalirEncaje, alRosca, alContacto, alTomarControl, alSoltarControl } = /** @type {Record<string, any>} */ ({})) {
  const O = new Map(), TABLERO = Array.isArray(mesa.x) && Array.isArray(mesa.z) ? mesa : null;
  for (const o of objetos) {
    if (O.has(o.id)) throw new Error(`Maitl: el objeto «${o.id}» está dos veces`);
    const pie = o.forma ? solido({ id: o.id, forma: o.forma }) : null, rumbo = (fin(o.rumbo) ? o.rumbo : 0) * Math.PI / 180;
    if (pie) pie.de = o;                                // su tapa y su hueco reciben lo que diga o.acepta
    O.set(o.id, { id: o.id, pie, reposo: o.reposo || "de_pie", rumbo, tumbo: { k: 0, rumbo }, casa: Array.isArray(o.casa) ? o.casa : [o.x || 0, o.y ?? mesa.y, o.z || 0], acomoda: true, dentro: null, agarres: Array.isArray(o.agarres) ? o.agarres : [], herramienta: o.herramienta || null, noTocar: Array.isArray(o.no_tocar) ? o.no_tocar : [], cierre: 0, encaje: /** @type {any} */ (null), guia: /** @type {any} */ (null), entra: /** @type {any} */ (null), chueco: /** @type {any} */ (null), agua: /** @type {any} */ (undefined), hondo: false, freno: /** @type {any} */ (null), rozando: 0, rosca: 0, dir: [0, 0, 0], desde_: typeof o.desde === "function" ? o.desde : null, x: o.x || 0, y: o.y ?? mesa.y, z: o.z || 0, radio: o.radio ?? 0.02, estado: "quieto", vy: 0, sobre: o.sobre ?? null, desde: 0,
      f: pie, material: o.material ?? null,
      masa: typeof o.masa === "function" ? o.masa : fin(o.masa_g) ? o.masa_g : null, vx: 0, vz: 0, ladeo: { x: 0, z: 0 }, px: o.x || 0, py: o.y ?? mesa.y, pz: o.z || 0 });
  }
  for (const o of O.values()) for (const a of o.agarres) {
    if (a.si && typeof condiciones[a.si] !== "function") throw new Error(`Maitl: el agarre «${a.id}» de «${o.id}» pide «${a.si}» y la página no dio condiciones.${a.si}`);
    if (a.con && a.con !== "mano" && !O.get(a.con)?.herramienta) throw new Error(`Maitl: el agarre «${a.id}» de «${o.id}» pide «${a.con}», que no está en la mesa como herramienta`);
  }
  // inventario (tacto.json): lo que está en la mesa desde el inicio; de esos objetos se vigilan los teletransportes
  const INV = Array.isArray(inventario) ? new Set(inventario) : null;
  if (INV) for (const id of INV) if (!O.has(id)) throw new Error(`Maitl: «${id}» está en el inventario y no en los objetos`);
  const NADA = /** @type {any[]} */ ([]);
  const N = { mano: null, control: null, alejados: 0, teletransportes: /** @type {any[]} */ ([]), reinicios: 0, rescates: 0, masaDe, tomarControl, dedoEnControl, soltarControl, distanciaAlRayo, t: 0, sueltas: 0, puestas: 0, encajados: 0, fuera: 0, acompanar: () => acompanar(), encajar, enroscar, libres: (id) => ENC.filter((e) => e.recibe.includes(id) && !ocupadoE(e, O.get(id))), enEncaje: (id) => { for (const o of O.values()) if (o.encaje?.id === id) return o.id; return null; }, tomar, apretar, abrir, puntoMano: () => (N.mano ? puntoMano(N.mano) : null), apuntar, mover, desapuntar, llevar, altura, soltar, cancelar, paso, apoyo, colocar, estado, revisar,
    soporte: (id) => { const o = O.get(id); if (!o) return null; const a = soporte(o, o.x, o.z, o.y, lista(superficies), solidos(o)); return { y: a.y, sup: a.sup }; }, solidos: (sin) => solidos(sin ? O.get(sin) : null).slice(),
    objeto: (id) => O.get(id) || null, objetos: () => [...O.values()], zonaDe, valida };
  // lo que da la página puede fallar: nunca debe tumbar a la mano
  const llamar = (f, ...a) => { try { return f?.(...a); } catch (err) { console.warn("maitl:", err); return undefined; } };
  const lista = (f) => { const l = llamar(f); return Array.isArray(l) ? l : []; };
  const acepta = (s, o) => (typeof s.acepta === "function" ? llamar(s.acepta, o) !== false : true);

  // gramos de ahora (un número, o lo que diga la pieza: cuerpo + contenido). Sin masa declarada: null (va pegado a la mano)
  // Lo que lleva dentro también pesa
  function masaDe(o) {
    let g = typeof o.masa === "function" ? llamar(o.masa, o) : o.masa; if (!fin(g) || !(g > 0)) return null;
    for (const q of O.values()) if (q.dentro && q.dentro.id === o.id) g += masaDe(q) || 0;
    return g;
  }
  // ---- el agua (24 dic): `aguas: () => [{ id, x, z, radio, y, fondo?, de? }]`; `y` es el nivel de ahora y `de`, el recipiente que la lleva
  /** qué parte del objeto está bajo el agua, y en cuál. Deja su freno en o.freno. @param {any} o */
  function bajoAgua(o, l) {
    for (const a of l) {
      if (!a || !(a.radio > 0) || !fin(a.y) || a.de === o.id || Math.hypot(o.x + cx(o) - a.x, o.z + cz(o) - a.z) > a.radio) continue;
      const alto = o.f ? o.f.alto : 0.04; if (o.y + alto <= (fin(a.fondo) ? a.fondo : -Infinity)) continue;
      const u = sumergido(o.y, alto, a.y); if (!(u > 0)) continue;
      const g = masaDe(o) ?? 50; if (!o.freno || o.freno.g !== g || o.freno.tubo !== a.radio) o.freno = { g, tubo: a.radio, F: crearFreno({ masa_g: g, radio_m: Math.min(o.radio, a.radio * 0.95), volumen_ml: g / 2.5, tubo_m: a.radio }) };   // sin volumen declarado, el de algo de 2.5 g/mL
      return { u, a };
    }
    return null;
  }
  const avisaContacto = (que, o, con, rapidez, y = o.y) => { if (alContacto) llamar(alContacto, contacto({ que, quien: o.id, con, x: o.x + cx(o), y, z: o.z + cz(o), rapidez, masa_g: masaDe(o), t: N.t }), o); };
  /** entró, se hundió completo o salió: un aviso de cada cosa. @param {any} o @param {number} v rapidez, m/s */
  function mojar(o, l, v) {
    const q = l.length ? bajoAgua(o, l) : null;
    if (q && !o.agua) { o.agua = q.a.id ?? "agua"; avisaContacto("entra_agua", o, o.agua, v, q.a.y); }
    if (q && q.u >= 1 && !o.hondo) { o.hondo = true; avisaContacto("hundido", o, o.agua, v, q.a.y); } else if (o.hondo && (!q || q.u < 0.9)) o.hondo = false;
    if (!q && o.agua) { const con = o.agua; o.agua = null; avisaContacto("sale_agua", o, con, v); }
  }
  // la página movió algo del inventario: solo vale al reiniciar la mesa o al rescatar lo que se salió
  function anotarSalto(o, motivo, de) {
    o.px = o.x; o.py = o.y; o.pz = o.z; o.vx = 0; o.vz = 0; o.ladeo.x = 0; o.ladeo.z = 0;
    if (!INV || !INV.has(o.id)) return;
    if (MOTIVOS.includes(motivo)) o.salto = true;                                          // lo que lleva dentro salta con él
    if (motivo === "reinicio") { N.reinicios++; return; }
    if (motivo === "rescate") { N.rescates++; return; }
    if (Math.hypot(o.x - de[0], o.y - de[1], o.z - de[2]) < 1e-6) return;                // lo dejó donde estaba: no es un salto
    if (N.teletransportes.length < 50) N.teletransportes.push({ id: o.id, t: N.t, motivo: motivo || "colocar", de, a: [o.x, o.y, o.z] });
  }
  const enTablero = (x, z) => !TABLERO || (x >= mesa.x[0] && x <= mesa.x[1] && z >= mesa.z[0] && z <= mesa.z[1]);
  // el centro de la figura visto desde arriba: el de su base, o el de su cuerpo si está acostado
  const tirado = (o) => !!o.f && o.f === o.tirado;
  const cx = (o) => (tirado(o) ? o.f.partes[0].dx : 0), cz = (o) => (tirado(o) ? o.f.partes[0].dz : 0);
  // lo más alto que hay debajo de (x, z): una superficie o la mesa
  function apoyo(x, z, sups = lista(superficies)) {
    let y = enTablero(x, z) ? mesa.y : mesa.y - CAIDA, sup = null;
    for (const s of sups) {
      if (!fin(s.x) || !fin(s.y) || !fin(s.z) || !fin(s.radio)) continue;
      if (Math.hypot(x - s.x, z - s.z) <= s.radio && s.y >= y) { y = s.y; sup = s; }
    }
    return { y, sup };
  }
  // una superficie, un objeto: ya hay otra cosa puesta ahí (salvo `varios: true`)
  function ocupada(o, sup) {
    if (!sup || sup.varios === true) return false;
    for (const q of O.values()) if (q !== o && q.estado === "quieto" && q.sobre === sup.id) return true;
    return false;
  }
  function valida(o, sup) {
    if (sup && sup.solido) return typeof sup.acepta === "function" && llamar(sup.acepta, o) === true;   // la tapa de un sólido: solo si lo dice
    return sup ? !ocupada(o, sup) && acepta(sup, o) : (typeof mesa.acepta === "function" ? llamar(mesa.acepta, o) !== false : mesa.valida !== false);
  }
  // ---- choques: los sólidos de la mesa (obstáculos de la página y objetos quietos con forma), sin `sin`
  const POZO = [], SOLS = [], FIJAS = /** @type {any[]} */ ([]);
  let OBS = /** @type {any[] | null} */ (null);       // durante un paso, los obstáculos se leen una sola vez
  function solidos(sin) {
    SOLS.length = 0;
    if (OBS) for (const s of OBS) meter(s); else leerFijos();
    for (const q of O.values()) if (q !== sin && q.f && (q.estado === "quieto" || q.estado === "tumba" || q.estado === "resbala")) cadaParte(q.f, q.x, q.y, q.z, meter);
    const de = sin && (sin.encaje || sin.guia)?.de;    // junto a su encaje, lo que lo sostiene no le estorba
    if (de) { let n = 0; for (let i = 0; i < SOLS.length; i++) if (SOLS[i].id !== de) SOLS[n++] = SOLS[i]; SOLS.length = n; }
    return SOLS;
  }
  // los que `o` puede tocar sin alejarse más de `margen` m de donde está: con la mesa llena, casi todos quedan fuera
  function cercanos(o, margen = 0) {
    solidos(o); let n = 0;
    const va = N.mano && N.mano.va && N.mano.id === o.id ? N.mano.va.id : null;      // la herramienta entra a donde va a prender
    if (va) { for (let i = 0; i < SOLS.length; i++) if (SOLS[i].id !== va && O.get(SOLS[i].id)?.sobre !== va) SOLS[n++] = SOLS[i]; SOLS.length = n; n = 0; }
    if (o.f) for (let i = 0; i < SOLS.length; i++) { const s = SOLS[i], dx = s.x - o.x, dz = s.z - o.z, R = s.r + o.f.r + margen; if (dx * dx + dz * dz <= R * R) SOLS[n++] = s; }
    SOLS.length = n; return SOLS;
  }
  function meter(s) { s.pasa = false; SOLS.push(s); }
  function leerFijos() { let n = 0; for (const d of lista(obstaculos)) { const s = solido(d, POZO[n] || (POZO[n] = {})); if (s) { n++; cadaParte(s, s.x, s.y, s.z, meter); } } }
  // lo que estorba a `o` puesto en (x, y, z): la altura de su tapa (para librarlo por arriba), o −∞ si cabe.
  // Una superficie más alta que la base también estorba (hay que subir antes de cruzar su orilla)
  function estorbo(o, x, y, z, sups, S) {
    let tope = -Infinity;
    const ya = apoyo(x, z, sups).y; if (ya > y + 1e-9) tope = ya;
    if (o.f) for (let i = 0; i < S.length; i++) { const s = S[i]; if (!s.pasa && tocan(o.f, x, y, z, s) && s.y + s.alto > tope) tope = s.y + s.alto; }
    return tope;
  }
  // lo más alto que `o` tiene abajo estando en (x, z) con la base a la altura y: la mesa, una superficie o la tapa de
  // un sólido que pisa su huella. Lo que está más arriba que su base no es apoyo
  const SOP = { y: 0, sup: /** @type {any} */ (null) };
  function soporte(o, x, z, y, sups, S) {
    const ap = apoyo(x + cx(o), z + cz(o), sups); SOP.y = ap.y; SOP.sup = ap.sup;
    if (o.f) for (let i = 0; i < S.length; i++) {
      const s = S[i], tapa = apoyoEn(o.f, x, y, z, s);
      if (tapa > SOP.y) { SOP.y = tapa; SOP.sup = tapaDe(s, tapa); }
    }
    const e = ENC.length ? asiento(o, x, y, z) : null;
    if (e) { const b = e.y - e.fondo_m - puntoE(e, o)[1]; if (b >= SOP.y - 2e-3) { SOP.y = Math.max(b, SOP.y); SOP.sup = e.sup || (e.sup = { id: e.id, x: 0, y: 0, z: 0, radio: e.tol_m, centra: false, sostiene: true, encaje: e }); Object.assign(SOP.sup, { x, y: SOP.y, z }); } }
    return SOP;
  }
  // ---- encajes: qué tan cerca está el punto de `o` de cada uno
  const ENC = /** @type {any[]} */ ([]), CERO = [0, 0, 0], REL = { a: 0, p: 0, x: 0, y: 0, z: 0 };
  function leerEncajes() { ENC.length = 0; for (const e of lista(encajes)) if (e && Array.isArray(e.recibe) && fin(e.tol_m) && fin(e.ex)) ENC.push(e); }
  const puntoE = (e, o) => e.puntos[o.id] || CERO, tolE = (e) => Math.min(e.tol_m * ayuda, Math.max(e.tol_m, e.tol_max_m)), bocaE = (e) => Math.max(0.02, 3 * tolE(e));
  // a: cuánto le falta para entrar, por el eje · p: cuánto está fuera del eje (x, y, z)
  function rel(e, o, x, y, z) {
    const q = puntoE(e, o), dx = x + q[0] - e.x, dy = y + q[1] - e.y, dz = z + q[2] - e.z, a = dx * e.ex + dy * e.ey + dz * e.ez;
    REL.a = a; REL.x = dx - a * e.ex; REL.y = dy - a * e.ey; REL.z = dz - a * e.ez; REL.p = Math.hypot(REL.x, REL.y, REL.z);
    return REL;
  }
  const ocupadoE = (e, o) => { for (const q of O.values()) if (q !== o && q.encaje?.id === e.id) return true; return false; };
  // el encaje donde `o` descansaría si bajara derecho desde ahí
  function asiento(o, x, y, z) {
    for (const e of ENC) {
      if (!e.recibe.includes(o.id) || ocupadoE(e, o)) continue;
      const r = rel(e, o, x, y, z);
      if (e.vertical ? r.p <= tolE(e) && r.a >= -e.fondo_m - 1e-6 : o.entra === e.id && y + puntoE(e, o)[1] >= e.y - 1e-6 && Math.hypot(x + puntoE(e, o)[0] - e.x, z + puntoE(e, o)[2] - e.z) <= tolE(e)) return e;
    }
    return null;
  }
  // junto a cuál va pasando (guia) y, si entra de lado, si llegó por donde debe (entra) o chueco
  function mirarEncajes(o) {
    o.guia = null; if (!ENC.length) return;
    for (const e of ENC) {
      if (!e.recibe.includes(o.id)) continue;
      const r = rel(e, o, o.x, o.y, o.z), t = tolE(e), b = bocaE(e);
      if (e.vertical) { if (r.p <= t && r.a >= -e.fondo_m - 5e-3 && !ocupadoE(e, o)) { o.guia = e; return; } continue; }     // desde cualquier altura: lo que lo sostiene (el cuello del frasco) no le estorba al bajar
      if (Math.hypot(r.a, r.p) > b) { if (o.entra === e.id) o.entra = null; if (o.chueco === e.id) o.chueco = null; continue; }
      o.guia = e;
      if (Math.abs(r.a) > t || r.p > t) { o.entra = null; o.chueco = null; return; }
      if (o.entra === e.id || o.chueco === e.id || ocupadoE(e, o)) return;
      const d = o.dir, l = Math.hypot(d[0], d[1], d[2]), c = l > 1e-6 ? -(d[0] * e.ex + d[1] * e.ey + d[2] * e.ez) / l : 1;
      if (c >= e.cos_tol) o.entra = e.id; else o.chueco = e.id;
      return;
    }
  }
  // cuánto puede ir fuera del eje a esa distancia de la boca: un embudo
  const embudo = (e, a) => { const t = tolE(e), h = Math.min(e.holgura_m, t); return h + (t - h) * limitar((a + Math.min(0, e.fondo_m)) / bocaE(e), 0, 1); };
  // el lugar (x, z) del objeto, sin salirse `l` m del eje
  function alEje(e, o, p, l) { const q = puntoE(e, o), dx = p[0] + q[0] - e.x, dz = p[1] + q[2] - e.z, d = Math.hypot(dx, dz); if (d > l) { p[0] = e.x + dx / d * l - q[0]; p[1] = e.z + dz / d * l - q[2]; } }
  // quedó puesto en su encaje, con el descuadre que traía (hasta la holgura)
  function entrar(o, e, rapidez) {
    const p = [o.x, o.z]; alEje(e, o, p, Math.min(e.holgura_m, tolE(e))); if (p[0] !== o.x || p[1] !== o.z) o.asienta = { x: p[0], z: p[1] };
    o.encaje = e; o.guia = null; o.entra = null; o.chueco = null; o.rosca = 0;
    llamar(alEncajar, o, e, { rapidez, descuadre_m: rel(e, o, p[0], o.y, p[1]).p });
  }
  function desencajar(o) { const e = o.encaje; if (!e) return; o.encaje = null; o.rosca = 0; o.guia = e; if (!e.vertical) o.entra = e.id; o.dir[0] = o.dir[1] = o.dir[2] = 0; llamar(alSalirEncaje, o, e); }
  const sinEncaje = (o) => { const e = o.encaje; o.encaje = o.guia = o.entra = o.chueco = null; o.rosca = 0; if (e) llamar(alSalirEncaje, o, e); };
  // al abrir o reiniciar: lo que ya está en su encaje, ahí está
  function reconocer(o) {
    if (o.encaje || !ENC.length) return;
    for (const e of ENC) if (e.recibe.includes(o.id) && !ocupadoE(e, o)) {
      const r = rel(e, o, o.x, o.y, o.z); if (r.p > tolE(e) || r.a > 3e-3 - Math.min(0, e.fondo_m) || r.a < -Math.max(0, e.fondo_m) - 3e-3 || (e.fondo_m > 0 && r.a > -e.fondo_m + 3e-3)) continue;
      o.encaje = e; o.sobre = e.id; o.rosca = e.avance_m ? limitar(1 - r.a / e.avance_m, 0, 1) * e.vueltas * 360 : 0;
      llamar(alEncajar, o, e, { rapidez: 0, descuadre_m: r.p, inicio: true }); return;
    }
  }
  function enroscar(id, grados) {
    const o = O.get(id), e = o?.encaje; if (!e || !e.avance_m || o.estado !== "quieto" || !fin(grados)) return false;
    const lleno = e.vueltas * 360, antes = o.rosca, r = limitar(antes + grados, 0, lleno); if (r === antes) return false;
    o.rosca = r; o.y = o.py = e.y + (1 - r / lleno) * e.avance_m - puntoE(e, o)[1];
    llamar(alRosca, o, { grados: r, vueltas: r / 360, tope: r === lleno ? "apretado" : r === 0 ? "suelto" : null });
    return true;
  }
  // por qué no entró en el encaje que tiene más cerca
  function porque(o) {
    let m = null, d0 = Infinity;
    for (const e of ENC) if (e.recibe.includes(o.id)) {
      const r = rel(e, o, o.x, o.y, o.z), t = tolE(e), lleno = ocupadoE(e, o); if (r.p > 3 * t || (!(lleno && r.a > 0) && Math.abs(r.a) > bocaE(e) + Math.max(0, e.fondo_m)) || r.p >= d0) continue;     // lleno: queda encima de lo que ya está ahí, a su altura
      d0 = r.p; m = lleno ? "ocupado" : o.chueco === e.id ? "chueco" : r.p > t ? "desalineado" : null;
    }
    return m;
  }
  // un sólido visto como lugar de apoyo, a la altura y
  function tapaDe(s, y) {
    const t = s.tapa || (s.tapa = { solido: true, centra: false });
    t.id = s.id; t.x = s.x; t.y = y; t.z = s.z; t.radio = s.r; t.acepta = s.de && s.de.acepta;
    return t;
  }
  const primero = (o, y, S) => { for (let i = 0; i < S.length; i++) if (tocan(o.f, o.x, y, o.z, S[i])) return S[i]; return null; };
  // dónde queda `o` si se deja caer derecho desde la altura y: sobre lo que tiene abajo; y si al bajar su parte ancha
  // topa con algo que su punta había librado (una cápsula junto a una orilla), ahí se queda, recargado en eso
  const REP = { y: 0, sup: /** @type {any} */ (null) };
  function reposo(o, y, sups, S) {
    const y0 = porEncima(o, y, S), ap = soporte(o, o.x, o.z, y0, sups, S);
    REP.y = ap.y; REP.sup = ap.sup;
    if (o.f && y0 > ap.y && primero(o, ap.y, S)) {
      let a = y0, b = ap.y;
      for (let k = 0; k < 18; k++) { const q = (a + b) / 2; if (primero(o, q, S)) b = q; else a = q; }
      REP.y = a; REP.sup = tapaDe(primero(o, b, S), a);
    }
    return REP;
  }
  // lo que descansaba sobre un objeto que ya no está quieto (lo tomaron, cayó) cae también, y lo que tenía encima
  function sinApoyo() {
    contener();
    for (let hubo = true; hubo;) {
      hubo = false;
      for (const q of O.values()) {
        if (q.estado !== "quieto" || !q.f || !q.sobre) continue;
        const b = O.get(q.sobre); if (b && b.estado !== "quieto") { q.estado = "cae"; q.vy = 0; q.desde = 0; q.sobre = null; hubo = true; }
      }
    }
  }
  // lo que está puesto en una superficie que la página mueve (el platillo de una balanza) va con ella, y lo que tiene encima
  // también (27 dic). Sin esto, si bajaba más de 0.1 mm entre dos cuadros parecía quedarse sin apoyo: caía, dejaba de pesar, el
  // platillo subía y volvía a empezar; con cuadros lentos no terminaba nunca. Regresa true si algo se movió
  function acompanar(sups = lista(superficies)) {
    const va = new Map(); let movio = false;
    const lleva = (o, dx, dy, dz) => {
      va.set(o.id, [dx, dy, dz]); if (!dx && !dy && !dz) return;
      for (const [e, p, d] of [["x", "px", dx], ["y", "py", dy], ["z", "pz", dz]]) { o[e] += d; o[p] += d; }
      if (o.asienta) { o.asienta.x += dx; o.asienta.z += dz; }
      o.llevado = true; if (Math.abs(dx) + Math.abs(dy) + Math.abs(dz) > 1e-6) movio = true;
    };
    for (const o of O.values()) {
      const s = o.estado === "quieto" && o.f && !o.encaje && !o.dentro && O.get(o.sobre) === undefined ? sups.find((q) => q.id === o.sobre && fin(q.x) && fin(q.y) && fin(q.z)) : null, m = o.monta;
      if (!s) { o.monta = null; continue; }
      // solo si nadie más lo movió: lo que la página acomoda es suyo
      if (m && m.id === s.id && !o.acomoda && m.ox === o.x && m.oy === o.y && m.oz === o.z) lleva(o, s.x - m.x, s.y - m.y, s.z - m.z);
      o.monta = { id: s.id, x: s.x, y: s.y, z: s.z, ox: o.x, oy: o.y, oz: o.z };
    }
    if (va.size) for (let hubo = true; hubo;) { hubo = false; for (const o of O.values()) if (o.estado === "quieto" && o.f && !va.has(o.id) && va.has(o.sobre)) { lleva(o, ...va.get(o.sobre)); hubo = true; } }
    return movio;
  }
  // lo que está dentro de un recipiente que ya no está quieto se va con él; lo que solo tenía encima, no
  function contener() {
    for (const o of O.values()) {
      if (!o.pie || (o.estado !== "mano" && o.estado !== "cae" && o.estado !== "resbala" && o.estado !== "encajado")) continue;
      if (tirado(o)) continue;
      cadaParte(o.pie, o.x, o.y, o.z, (h) => {
        if (!h.hueco) return;
        for (let hubo = true; hubo;) {
          hubo = false;
          for (const q of O.values()) {
            if (q === o || q.estado !== "quieto" || !q.f || !(q.sobre === o.id || O.get(q.sobre)?.dentro?.id === o.id)) continue;
            if (q.y >= h.y + h.alto - 1e-6 || !cabe(q.f, q.x, q.z, h)) continue;
            q.estado = "dentro"; q.asienta = null; q.dentro = { id: o.id, dx: q.x - o.x, dy: q.y - o.y, dz: q.z - o.z }; hubo = true;
          }
        }
      });
    }
  }
  // cada cosa de adentro, donde va su recipiente; cuando él se queda quieto, ella también
  function seguir() {
    for (let v = 0; v < 4; v++) {
      let mas = false;
      for (const q of O.values()) {
        const d = q.dentro; if (!d) continue;
        const o = O.get(d.id);
        if (o.dentro) mas = true;                                            // un recipiente dentro de otro: otra vuelta
        let b = o; if (o.estado === "encajado" && o.desde_) { const p = llamar(o.desde_, o); if (p && fin(p.x) && fin(p.y) && fin(p.z)) b = p; }
        q.x = b.x + d.dx; q.y = b.y + d.dy; q.z = b.z + d.dz; q.vcae = Math.max(q.vcae || 0, o.vcae || 0);
        if (o.salto) { q.salto = true; q.px = q.x; q.py = q.y; q.pz = q.z; }
        if (o.estado === "tumba") { q.dentro = null; q.estado = "cae"; q.vy = 0; q.desde = 0; q.sobre = null; }        // se volcó: se sale
        else if (o.estado === "quieto" && !o.asienta) { q.dentro = null; q.estado = "quieto"; }
      }
      if (!mas) break;
    }
    for (const o of O.values()) o.salto = false;
  }
  // ---- reposo: lo que no se para solo se acuesta
  const espigado = (o) => { if (!o.pie) return false; const p = o.pie, g = p.partes ? p.r : p.tipo === 0 ? Math.min(p.hx, p.hz) : p.r; return p.alto > 2.4 * g; };
  function seTumba(o, sup, rapidez) {
    if (tirado(o) || o.reposo === "de_pie" || !espigado(o) || (sup && sup.sostiene === true) || enHueco(o)) return false;
    return o.reposo === "acostado" || rapidez >= V_VUELCA;
  }
  // un hueco lo rodea y no lo deja caer de lado (el vaso, la gradilla)
  function enHueco(o) {
    for (const s of solidos(o)) if (s.hueco && s.y < o.y + o.pie.alto && s.y + s.alto > o.y + 1e-3 && cabe(o.pie, o.x, o.z, s)) return true;
    return false;
  }
  // hacia dónde cabe tirado: su rumbo y, si no, el más parecido. false: no cabe (se queda recargado, de pie)
  function hacia(o) {
    const S = solidos(o), a = o.tirado || (o.tirado = acostada(o.pie, 0));
    for (let i = 0; i < 24; i++) {
      const r = o.rumbo + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * Math.PI / 12; girarAcostada(a, r);
      const p = a.partes[0], x = o.x + 2 * p.dx, z = o.z + 2 * p.dz;
      if (x < limites.x[0] || x > limites.x[1] || z < limites.z[0] || z > limites.z[1] || !enTablero(x, z) && enTablero(o.x, o.z)) continue;
      if (!primeroDe(a, o, S)) { o.tumbo.rumbo = r; return true; }
    }
    return false;
  }
  function primeroDe(f, o, S) { for (let i = 0; i < S.length; i++) if (tocan(f, o.x, o.y, o.z, S[i])) return S[i]; return null; }
  function asentar(o, sup, rapidez) {
    if (seTumba(o, sup, rapidez) && hacia(o)) { o.f = o.tirado; o.tumbo.k = 0; o.estado = "tumba"; return; }
    if (o.f && sup && sup.solido) mirarApoyo(o);
  }
  function depie(o) { o.f = o.pie; o.tumbo.k = 0; }
  // ¿el centro está sobre algo de lo que lo sostiene, o entre dos apoyos? Si no, para qué lado resbala
  const PTO = [0, 0];
  function mirarApoyo(o) {
    const x = o.x + cx(o), z = o.z + cz(o), S = solidos(o); let ux = 0, uz = 0, n = 0;
    if (enTablero(x, z) && o.y - apoyo(x, z).y < 1e-3) return;               // la mesa o una superficie bajo su centro
    for (let i = 0; i < S.length; i++) {
      const s = S[i]; if (Math.abs(apoyoEn(o.f, o.x, o.y + 1e-3, o.z, s) - o.y) > 1e-3) continue;
      const d = masCerca(s, x, z, PTO); if (d < 1e-4) return;
      const vx = (x - PTO[0]) / d, vz = (z - PTO[1]) / d;
      if (n && vx * ux + vz * uz < 0) return;                                // un apoyo a cada lado: está en puente
      ux += vx; uz += vz; n++;
    }
    const l = Math.hypot(ux, uz); if (!n || l < 1e-6) return;
    o.estado = "resbala"; o.haciaX = ux / l; o.haciaZ = uz / l;
  }
  // ---- fuera de la mesa: regresa a su casa, o al lugar libre más cercano
  function regresar(o) {
    if (llamar(alSalirse, o) === false) { o.estado = "quieto"; o.sobre = null; return; }
    const de = [o.x, o.y, o.z], S = solidos(o), sups = lista(superficies); depie(o); o.tumbo.rumbo = o.rumbo;
    let x = o.casa[0], z = o.casa[2];
    for (let i = 0; i < 49 && o.f; i++) {
      const v = Math.ceil(i / 8), a = i * Math.PI / 4 + v * 0.4, px = o.casa[0] + 0.025 * v * Math.cos(a), pz = o.casa[2] + 0.025 * v * Math.sin(a);
      if (px !== enX(px) || pz !== enZ(pz) || !enTablero(px, pz)) continue;
      if (estorbo(o, px, o.casa[1], pz, sups, S) === -Infinity) { x = px; z = pz; break; }
    }
    o.x = x; o.y = o.casa[1]; o.z = z; o.estado = "quieto"; o.vy = 0; o.asienta = null;
    const ap = reposo(o, o.y, sups, S); o.y = ap.y; o.sobre = ap.sup ? ap.sup.id : "mesa"; o.acomoda = true;
    anotarSalto(o, "rescate", de);
  }
  // si `o` (con la base en y) tiene metido algún sólido, la altura de la tapa más alta de ellos; si no, y. Así lo que
  // quedó dentro de otra cosa (cayeron juntos, la página lo puso ahí) termina encima de ella, nunca dentro
  function porEncima(o, y, S) {
    let r = y;
    // se repite: encima de lo que lo tenía metido puede haber otra cosa (una pila)
    if (o.f) for (let v = 0; v < 6; v++) {
      const y0 = r;
      for (let i = 0; i < S.length; i++) if (tocan(o.f, o.x, y0, o.z, S[i]) && S[i].y + S[i].alto > r) r = S[i].y + S[i].alto;
      if (r === y0) break;
    }
    return r;
  }
  // lo más bajo que `o` tiene arriba: hasta ahí puede subir su base (menos su alto)
  function techo(o, x, z, y, S) {
    let t = Infinity;
    if (o.f) for (let i = 0; i < S.length; i++) { const b = bajoDe(o.f, x, y, z, S[i]) + o.f.alto; if (b < t) t = b; }
    return t;
  }
  // avanzar de (x0, z0) hacia (x1, z1) a la altura y, revisando cada 4 mm: regresa cuánto del tramo queda libre (0 a 1)
  // y deja en TOPE la altura de lo que estorbó
  let TOPE = -Infinity;
  function avance(o, x0, z0, x1, z1, y, sups, S) {
    const largo = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.ceil(largo / 0.004));
    TOPE = -Infinity;
    for (let i = 1; i <= n; i++) {
      const t = estorbo(o, x0 + (x1 - x0) * i / n, y, z0 + (z1 - z0) * i / n, sups, S);
      if (t > -Infinity) {
        TOPE = t;
        let a = (i - 1) / n, b = i / n;
        for (let k = 0; k < 8; k++) { const q = (a + b) / 2; if (estorbo(o, x0 + (x1 - x0) * q, y, z0 + (z1 - z0) * q, sups, S) > -Infinity) b = q; else a = q; }
        return a;
      }
    }
    return 1;
  }
  // la zona más cercana que acepta al objeto: alineada (en planta) y dentro (además, a la altura)
  function zonaDe(o) {
    let mejor = null, d0 = Infinity;
    for (const z of lista(zonas)) {
      if (!fin(z.x) || !fin(z.y) || !fin(z.z) || !fin(z.radio) || !acepta(z, o)) continue;
      const d = Math.hypot(o.x - z.x, o.z - z.z);
      if (d <= z.radio && d < d0) { d0 = d; mejor = z; }
    }
    if (!mejor) return { alineada: null, zona: null };
    return { alineada: mejor.id, zona: Math.abs(o.y - mejor.y) <= (mejor.tol ?? 0.015) ? mejor.id : null, z: mejor };
  }
  // el rayo del dedo contra el plano horizontal de altura y. Casi paralelo a la mesa, hacia arriba o lejísimos: no cuenta
  function corte(r, y) {
    if (!r || !Array.isArray(r.o) || !Array.isArray(r.d)) return null;
    const [ox, oy, oz] = r.o, [dx, dy, dz] = r.d;
    if (![ox, oy, oz, dx, dy, dz].every(fin)) return null;
    const l = Math.hypot(dx, dy, dz); if (!(l > 1e-9)) return null;
    if (Math.abs(dy / l) < rasante) return null;
    const t = (y - oy) / dy; if (!(t > 0) || t * l > 50) return null;
    return { x: ox + dx * t, z: oz + dz * t };
  }
  const enX = (v) => limitar(v, limites.x[0], limites.x[1]), enZ = (v) => limitar(v, limites.z[0], limites.z[1]);

  // lo mismo para lo que ya está más allá (una herramienta que llegó hasta ahí con lo que llevaba): no sale más, y regresa sin brinco
  const desdeX = (v, v0) => limitar(v, Math.min(limites.x[0], v0), Math.max(limites.x[1], v0)), desdeZ = (v, v0) => limitar(v, Math.min(limites.z[0], v0), Math.max(limites.z[1], v0));

  // ---- controles fijos: se agarran sin cargarlos y se sueltan solos si el dedo se aleja
  // la distancia (m) del centro de un control al rayo del dedo; Infinity si el rayo no sirve
  function distanciaAlRayo(c, r) {
    if (!c || !r || !r.o || !r.d) return Infinity;
    const dx = r.d[0], dy = r.d[1], dz = r.d[2], n2 = dx * dx + dy * dy + dz * dz;
    const px = c.x - r.o[0], py = c.y - r.o[1], pz = c.z - r.o[2];
    if (!(n2 > 1e-12) || !fin(px + py + pz)) return Infinity;
    const t = Math.max(0, (px * dx + py * dy + pz * dz) / n2);              // detrás de la cámara no cuenta: se mide al ojo
    return Math.hypot(px - dx * t, py - dy * t, pz - dz * t);
  }
  const controlDe = (id) => { for (const c of lista(fijos)) if (c && c.id === id && fin(c.x) && fin(c.y) && fin(c.z) && c.radio > 0) return c; return null; };
  function tomarControl(id) {
    if (N.mano) return false;                                               // con algo cargado no se agarra un control
    const c = controlDe(id); if (!c) return false;
    if (N.control) { if (N.control.id === id) return true; soltarControl("dedo"); }
    N.control = { id, desde: N.t, lejos: 0 };
    llamar(alTomarControl, c);
    return true;
  }
  // el dedo se movió: ¿sigue en el control? Regresa true si lo sigue agarrando
  function dedoEnControl(r) {
    const k = N.control; if (!k) return false;
    const c = controlDe(k.id);
    if (!c) { soltarControl("cancelado"); return false; }                    // la página lo quitó
    const d = distanciaAlRayo(c, r); k.lejos = d / c.radio;
    if (d > c.radio * (1 + (fin(c.suelta) && c.suelta >= 0 ? c.suelta : 1))) { N.alejados++; soltarControl("alejado"); return false; }
    return true;
  }
  function soltarControl(motivo = "dedo") {
    const k = N.control; if (!k) return false;
    N.control = null;
    llamar(alSoltarControl, controlDe(k.id) || { id: k.id }, motivo);
    return true;
  }

  // ---- agarres: por dónde se toma y con qué. Sin declarar: por en medio, con la mano y en pellizco
  const POR_OMISION = { id: "medio", postura: "pellizco", en: null };
  // un punto del objeto (medido desde su base, de pie) en el mundo; acostado, a lo largo de su cuerpo
  function enMundo(o, en) {
    if (!tirado(o)) return { x: o.x + en[0], y: o.y + en[1], z: o.z + en[2] };
    const u = o.tumbo.rumbo; return { x: o.x + Math.cos(u) * en[1], y: o.y + o.f.alto / 2, z: o.z - Math.sin(u) * en[1] };
  }
  const medio = (o) => [0, o.pie ? o.pie.alto / 2 : 0, 0];
  // el agarre permitido más cercano a `p`; si no hay, `motivo` dice por qué
  function elegir(o, con, p) {
    if (!o.agarres.length) return con === "mano" ? { a: { ...POR_OMISION, en: medio(o) } } : { motivo: "no_con_esto" };
    let a = null, d0 = Infinity, motivo = con === "mano" ? "con_herramienta" : "no_con_esto", dm = Infinity;
    for (const g of o.agarres) {
      if ((g.con || "mano") !== con) continue;
      const q = enMundo(o, g.en), d = p ? Math.hypot(q.x - p[0], q.y - p[1], q.z - p[2]) : 0;
      const c = g.si ? llamar(condiciones[g.si], o) : true;
      if (c !== true) { if (d < dm) { dm = d; motivo = typeof c === "string" ? c : `no_${g.si}`; } continue; }
      if (d < d0) { d0 = d; a = g; }
    }
    return a ? { a } : { motivo };
  }
  function permiso(o, con) {
    if (o.encaje && o.rosca > 0) return "enroscado"; const p = llamar(puede, o, { con: con === "mano" ? null : con }); return p === true || p === undefined ? null : typeof p === "string" ? p : "no_se_puede"; }
  // dónde va la mano: en su agarre de lo que carga o, si lo lleva con una herramienta, en el de la herramienta
  function puntoMano(m) {
    const o = O.get(m.con || m.id), a = m.agarre, q = enMundo(o, a.en);
    return { x: q.x, y: q.y, z: q.z, agarre: a.id, postura: a.postura, eje: a.eje || null, desde: a.desde || null, objeto: m.id, con: m.con, cierre: o.cierre };
  }
  function tocarMal(o, p) { if (p) for (const n of o.noTocar) { const q = enMundo(o, n.en); if (Math.hypot(q.x - p[0], q.y - p[1], q.z - p[2]) <= n.radio) { llamar(alTocarMal, o, n.id); return; } } }
  // con una herramienta en la mano: va hasta el agarre de `o` y lo prende
  function irPor(m, o, p) {
    const h = O.get(m.id);
    if (!h.herramienta || m.con || h === o) { llamar(alNegar, o, "mano_ocupada"); return false; }
    const e = elegir(o, h.id, p), no = e.motivo || permiso(o, h.id); if (no) { llamar(alNegar, o, no); return false; }
    m.va = { id: o.id, a: e.a, quieta: 0, t: 0 }; m.ancla = null; m.rayo = null; m.pone = false;
    return true;
  }
  // la punta ya está en su agarre: desde aquí la mano lleva la herramienta y la herramienta lleva el objeto
  function prender(m, o, a) {
    const h = O.get(m.id), t = h.herramienta.punta, r = { x: a.en[0] - t[0], y: a.en[1] - t[1], z: a.en[2] - t[2] };
    if (m.zona) llamar(alSalir, h, m.zona, "movido");
    if (m.aviso) { const v = m.aviso; m.aviso = null; llamar(alCorregir, h, v, "cambio"); }
    if (o.estado === "encajado") sacar(o); desencajar(o);
    const tumbado = tirado(o); if (tumbado) o.f = o.pie;
    o.estado = "mano"; o.sobre = null; o.vy = 0; o.vx = 0; o.vz = 0; o.asienta = null; o.acomoda = false;
    h.estado = "herramienta"; h.vx = h.vz = 0; h.ladeo.x = h.ladeo.z = 0;
    if (o.pie) { if (h.pie) o.f = juntas(o.pie, h.pie, r.x, r.y, r.z); sinApoyo(); }
    m.id = o.id; m.con = h.id; m.va = null; m.rel = r; m.sobra = { x: h.x - o.x - r.x, y: h.y - o.y - r.y, z: h.z - o.z - r.z };
    m.tx = enX(h.x - r.x); m.tz = enZ(h.z - r.z); m.zona = null; m.negado = null; m.ancla = null; m.rayo = null; m.pone = false; m.alineada = zonaDe(o).alineada;
    const y = llamar(plano, o); m.meta = limitar(fin(y) ? y : o.y, o.y, Math.max(limites.yMax, o.y));
    llamar(alTomar, o, { con: h.id, agarre: a.id });
  }
  // la herramienta va con lo que lleva; lo que faltaba para casar se cierra poco a poco
  function llevarHerramienta(m, o, dt, sups, S) {
    const h = O.get(m.con), s = m.sobra, l = Math.hypot(s.x, s.y, s.z), k = l > V_ACOMODA * dt ? 1 - V_ACOMODA * dt / l : 0;
    const ax = s.x, az = s.z, ay = s.y; s.x *= k; s.y *= k; s.z *= k;
    if (DES.n && k < 1) {                              // si al casar la mano entraría al aire caliente, se acerca el objeto y no la mano
      DES.hx += s.x - ax; DES.hy += s.y - ay; DES.hz += s.z - az;
      if (adentro(o.x, o.z)) {
        const x = o.x + ax - s.x, z = o.z + az - s.z;
        if (estorbo(o, x, o.y, z, sups, S) === -Infinity && !adentro(x, z)) { o.x = x; o.z = z; } else { s.x = ax; s.y = ay; s.z = az; }
      }
    }
    h.x = o.x + m.rel.x + s.x; h.y = Math.max(mesa.y, o.y + m.rel.y + s.y); h.z = o.z + m.rel.z + s.z;
    h.vcae = Math.max(h.vcae || 0, V_ACOMODA);
  }
  // soltó lo que llevaba: la herramienta sigue en la mano, donde está
  function quedaHerramienta(m) {
    if (!m.con) return;
    const h = O.get(m.con); h.estado = "mano"; h.vx = h.vz = 0;
    N.mano = nuevaMano(h, h.x, h.z, h.y, m.agarre);
  }
  const nuevaMano = (o, x, z, meta, agarre) => ({ id: o.id, tx: enX(x), tz: enZ(z), meta, ancla: null, rayo: null, pone: false, aviso: null, negado: null, zona: null, alineada: zonaDe(o).alineada, acomodos: 0, desde: N.t, baja: 0,
    agarre, con: /** @type {any} */ (null), va: /** @type {any} */ (null), rodea: /** @type {any} */ (null), lado: 0, parada: 0, sube: 0, subeHasta: -1 });
  // cerrar la herramienta donde está: prende lo que tenga en la punta (un gesto de dos dedos en kit/maitl.js)
  function apretar() {
    const m = N.mano, h = m && O.get(m.id); if (!h || !h.herramienta || m.con) return false;
    const t = enMundo(h, h.herramienta.punta), p = [t.x, t.y, t.z], tol = fin(h.herramienta.tol_m) ? h.herramienta.tol_m : TOL_PUNTA;
    let q = null, a = null, d0 = tol, no = null;
    for (const o of O.values()) if (o !== h && (o.estado === "quieto" || o.estado === "encajado")) for (const g of o.agarres) if (g.con === h.id) {
      const w = enMundo(o, g.en), d = Math.hypot(w.x - p[0], w.y - p[1], w.z - p[2]); if (d > d0) continue;
      const c = g.si ? llamar(condiciones[g.si], o) : true, mo = c !== true ? (typeof c === "string" ? c : `no_${g.si}`) : permiso(o, h.id);
      d0 = d; if (mo) { no = [o, mo]; q = null; } else { q = o; a = g; no = null; }
    }
    m.va = null; h.cierre = Math.max(h.cierre, 0.6); llamar(alApretar, h, q);
    if (no) { llamar(alNegar, no[0], no[1]); return false; }
    if (!q) return false;
    prender(m, q, a); return true;
  }
  function abrir() { return N.mano && N.mano.con ? soltar() : false; }
  // sale de donde la página lo tenga ahora
  function sacar(o) {
    const q = o.desde_ && llamar(o.desde_, o);
    if (q && fin(q.x) && fin(q.y) && fin(q.z)) { o.x = enX(q.x); o.y = Math.max(q.y, mesa.y); o.z = enZ(q.z); }
    o.px = o.x; o.py = o.y; o.pz = o.z;
  }

  function tomar(id, { punto = null } = /** @type {Record<string, any>} */ ({})) {
    const o = O.get(id);
    if (!o || (o.estado !== "quieto" && o.estado !== "encajado")) return false;
    if (N.control) soltarControl("dedo");             // una mano: tomar algo suelta el control
    if (N.mano) return irPor(N.mano, o, punto);
    const p = permiso(o, "mano"), e = p ? null : elegir(o, "mano", punto), no = p || e.motivo;
    if (no) { llamar(alNegar, o, no); return false; }
    tocarMal(o, punto);
    if (o.estado === "encajado") {
      sacar(o);
    }
    desencajar(o);
    o.estado = "mano"; o.sobre = null; o.vy = 0; o.asienta = null; o.vx = 0; o.vz = 0; o.acomoda = false;
    // estaba acostado: se levanta en la mano, y la mano lo toma por en medio
    const medX = cx(o), medZ = cz(o); o.f = o.pie;
    if (o.f) sinApoyo();                              // lo que estaba apoyado en él cae desde ya (no espera al siguiente cuadro)
    const ap = apoyo(o.x, o.z), h = llamar(plano, o);
    N.mano = nuevaMano(o, o.x + medX, o.z + medZ, limitar(fin(h) ? h : o.y, Math.max(ap.y, o.y), Math.max(limites.yMax, o.y)), e.a);
    llamar(alTomar, o);
    return true;
  }
  // quedó puesto en algo que la página mueve: desde aquí es de la página, hasta que se vuelva a tomar
  function encajar(id) {
    const o = O.get(id); if (!o || o.estado === "encajado") return !!o;
    const m = N.mano;
    if (o.estado === "herramienta") return false;     // primero se suelta lo que lleva
    sinEncaje(o);
    if (m && m.id === id) { N.mano = null; o.f = o.pie; if (m.zona) llamar(alSalir, o, m.zona, "cancelado"); quedaHerramienta(m); }
    o.estado = "encajado"; o.sobre = null; o.vy = 0; o.vx = 0; o.vz = 0; o.asienta = null; o.silencio = false; o.ladeo.x = 0; o.ladeo.z = 0;
    N.encajados++;
    return true;
  }
  // el dedo baja: se ancla al punto del plano de trabajo que toca (el objeto no brinca al dedo: conserva su distancia)
  function apuntar(r) {
    const m = N.mano; if (!m) return false;
    const c = corte(r, m.meta); if (!c) return false;
    m.va = null;                                      // el dedo manda: ya no va por aquello
    m.ancla = { dx: m.tx - c.x, dz: m.tz - c.z }; m.rayo = r;
    return true;
  }
  function mover(r) {
    const m = N.mano; if (!m || !m.ancla) return false;
    const c = corte(r, m.meta); if (!c) return false;
    m.tx = enX(c.x + m.ancla.dx); m.tz = enZ(c.z + m.ancla.dz); m.rayo = r; m.pone = false;
    return true;
  }
  function desapuntar() { if (N.mano) { N.mano.ancla = null; N.mano.rayo = null; } }
  // sin dedo (controles alternativos, teclado): llevar la mano a un punto de la mesa
  function llevar(x, z) {
    const m = N.mano; if (!m || !fin(x) || !fin(z)) return false;
    m.va = null; m.tx = enX(x); m.tz = enZ(z); m.pone = false;
    return true;
  }
  // subir o bajar la mano. Bajar hasta tocar lo que hay debajo es «ponerlo»: se deja si la superficie es válida
  function altura(h) {
    const m = N.mano; if (!m || !fin(h)) return false;
    m.va = null;
    // se mide contra lo que hay bajo el punto al que va la mano (puede ir en camino); paso() no la deja bajar de lo que tenga debajo
    const o = O.get(m.id);
    m.pone = h <= soporte(o, m.tx, m.tz, o.y, lista(superficies), solidos(o)).y + 1e-6;
    fijarMeta(m, h);
    return true;
  }
  function fijarMeta(m, h) {
    m.meta = limitar(h, mesa.y, limites.yMax);
    if (m.ancla && m.rayo) { const c = corte(m.rayo, m.meta); if (c) m.ancla = { dx: m.tx - c.x, dz: m.tz - c.z }; }   // el dedo sigue donde está: sin brinco
  }
  // altura de tarea: al llegar sobre una zona, la mano queda cerca de su altura (nunca dentro de lo que hay debajo)
  function acomodar(m, o, z) {
    if (z.cerca === false) return;
    const c = fin(z.cerca) && z.cerca >= 0 ? z.cerca : (z.tol ?? 0.015) + 0.008, piso = apoyo(z.x, z.z).y;
    const h = limitar(m.meta, Math.max(z.y - c, piso), Math.max(z.y + c, piso));
    if (Math.abs(h - m.meta) < 1e-9) return;
    m.pone = false; m.acomodos++; fijarMeta(m, h);
  }
  function poner(o, sup) {
    // al centro de la superficie se va deslizando (paso), no de un brinco
    o.asienta = sup && sup.centra !== false && (o.x !== sup.x || o.z !== sup.z) ? { x: sup.x, z: sup.z } : null;
    o.y = sup ? sup.y : mesa.y; o.estado = "quieto"; o.vy = 0; o.sobre = sup ? sup.id : "mesa"; o.vx = 0; o.vz = 0; o.ladeo.x = 0; o.ladeo.z = 0;
    const m = N.mano, rapidez = m ? m.baja : 0, s_ = sup ? { sostiene: sup.sostiene, solido: sup.solido } : null;
    o.px = o.x; o.py = o.y; o.pz = o.z;                 // lo puso la mano: el último tramo (hasta 12 mm) no es un salto
    N.mano = null; N.puestas++; o.tumbo.k = 0; o.f = o.pie; if (m) quedaHerramienta(m);
    asentar(o, s_, rapidez);
    if (sup && sup.encaje) entrar(o, sup.encaje, rapidez); else o.guia = o.entra = o.chueco = null;
    llamar(alPoner, o, sup || null, { rapidez }); avisaContacto("apoya", o, sup ? sup.id : "mesa", rapidez);
  }
  // el gesto de soltar: pegado a una superficie válida, se deja ahí; si no, cae (y la página decide qué le pasa)
  function soltar() {
    const m = N.mano; if (!m) return false;
    const o = O.get(m.id); o.f = o.pie;                // lo que cae es el objeto: su herramienta se queda en la mano
    const ap = reposo(o, o.y, lista(superficies), solidos(o)), h = o.y - ap.y;
    if (m.aviso) { const a = m.aviso; m.aviso = null; llamar(alCorregir, o, a, "soltado"); }
    if (m.zona) llamar(alSalir, o, m.zona, "soltado");
    if (h >= -1e-9 && h <= cerca && valida(o, ap.sup)) { poner(o, ap.sup); return true; }   // metido en algo (h < 0) no se «pone»: primero sale
    o.estado = "cae"; o.vy = 0; o.vx = 0; o.vz = 0; o.ladeo.x = 0; o.ladeo.z = 0; o.desde = Math.max(0, h); N.mano = null; N.sueltas++; quedaHerramienta(m);
    llamar(alSoltar, o, { altura: h });
    return true;
  }
  // vaciar la mano sin efectos (reinicio, cambio de modo): ni soltar ni caer ni poner. El objeto queda quieto en
  // `donde` ({ x, y, z, sobre }) o, sin él, apoyado en lo que tiene abajo. Regresa el id de lo que tenía, o null
  function cancelar(donde, { motivo = "" } = /** @type {Record<string, any>} */ ({})) {
    soltarControl("cancelado");
    const m = N.mano; if (!m) return null;
    const o = O.get(m.id), de = [o.x, o.y, o.z]; N.mano = null; o.f = o.pie;
    if (m.zona) llamar(alSalir, o, m.zona, "cancelado");
    o.guia = o.entra = o.chueco = null;
    o.estado = "quieto"; o.vy = 0; o.asienta = null; o.tumbo.k = 0; o.acomoda = true;
    if (donde && typeof donde === "object") {
      if (fin(donde.x)) o.x = enX(donde.x); if (fin(donde.z)) o.z = enZ(donde.z);
      if (fin(donde.y)) o.y = limitar(donde.y, mesa.y, Math.max(limites.yMax, mesa.y));
      o.sobre = donde.sobre ?? null;
      anotarSalto(o, MOTIVOS.includes(motivo) ? motivo : "cancelar", de);
    } else {
      // sin lugar: se queda donde está; si estaba en el aire, cae hasta lo que tiene abajo (como soltarlo, sin avisos),
      // y si estaba metido en algo, sale por arriba (paso): nunca aparece en otro lado de golpe
      const ap = reposo(o, o.y, lista(superficies), solidos(o));
      if (INV && INV.has(o.id) && Math.abs(o.y - ap.y) > 1e-4) { o.estado = "cae"; o.desde = Math.max(0, o.y - ap.y); o.sobre = null; o.silencio = true; }
      else { o.y = ap.y; o.sobre = ap.sup ? ap.sup.id : "mesa"; }
      o.vx = 0; o.vz = 0; o.ladeo.x = 0; o.ladeo.z = 0;
    }
    if (m.con) { quedaHerramienta(m); cancelar(); }    // la mano queda vacía de las dos cosas
    return o.id;
  }
  function negar(m, o, motivo) {
    if (m.negado?.motivo === motivo && N.t - m.negado.t < 1.2) return;
    m.negado = { motivo, t: N.t };
    llamar(alNegar, o, motivo);
  }
  function paso(dt) {
    if (!fin(dt) || dt <= 0) return false;
    dt = Math.min(dt, 0.1);
    let r; SOLS.length = 0; leerFijos(); FIJAS.length = 0; for (const s of SOLS) FIJAS.push(s); leerEncajes();
    const sups = lista(superficies), llevo = acompanar(sups);
    OBS = FIJAS; try { r = avanzar(dt) || llevo; seguir(); acompanar(sups); } finally { OBS = null; }
    // cero teletransportes: nada del inventario avanza en un paso más de lo que la mano o la caída permiten
    for (const o of O.values()) {
      if (INV && INV.has(o.id)) {
        const d = Math.hypot(o.x - o.px, o.y - o.py, o.z - o.pz), tope = (velocidad + velocidadY + (o.vcae || 0) + G * dt) * dt + 1e-6;
        if (d > tope && N.teletransportes.length < 50) N.teletransportes.push({ id: o.id, t: N.t, motivo: "salto", de: [o.px, o.py, o.pz], a: [o.x, o.y, o.z] });
      }
      o.px = o.x; o.py = o.y; o.pz = o.z; o.vcae = 0;
    }
    return r;
  }
  let AGUAS = NADA;
  function avanzar(dt) {
    AGUAS = lista(aguas);
    for (const o of O.values()) if (o.agua === undefined || (AGUAS.length || o.agua) && o.estado !== "cae" && !(N.mano && N.mano.id === o.id)) { const q = AGUAS.length ? bajoAgua(o, AGUAS) : null; o.agua = q ? q.a.id ?? "agua" : null; o.hondo = !!q && q.u >= 1; }       // lo que ya estaba ahí no avisa
    N.t += dt;
    let movio = false;
    const sups = lista(superficies);
    for (const o of O.values()) {
      if (o.acomoda) {
        // al abrir, al reiniciar y al regresar a su casa: lo que no se para solo empieza ya acostado
        o.acomoda = false; if (o.estado === "quieto") reconocer(o); if (o.encaje) continue;
        if (o.f && o.estado === "quieto" && o.sobre === "mesa" && o.y > mesa.y) { const q = soporte(o, o.x, o.z, o.y + 1e-3, sups, solidos(o)); if (q.sup && Math.abs(q.y - o.y) < 2e-3) o.sobre = q.sup.id; }
        if (o.estado === "quieto" && o.reposo === "acostado" && o.f === o.pie && espigado(o) && !o.asienta) {
          const ap = soporte(o, o.x, o.z, o.y + 1e-3, sups, solidos(o)), s = ap.sup;
          if (Math.abs(ap.y - o.y) < 2e-3 && seTumba(o, s, 0) && hacia(o)) { o.f = o.tirado; o.tumbo.k = 1; movio = true; }
        }
      }
      if (o.estado === "tumba") {
        movio = true; o.tumbo.k += dt / T_TUMBA;
        if (o.tumbo.k >= 1) { o.tumbo.k = 1; o.estado = "quieto"; const ap = reposo(o, o.y, sups, solidos(o)); if (o.y - ap.y < 1e-4) { o.sobre = ap.sup ? ap.sup.id : "mesa"; if (ap.sup && ap.sup.solido) mirarApoyo(o); } else { o.estado = "cae"; o.vy = 0; o.desde = o.y - ap.y; o.sobre = null; } }
        continue;
      }
      if (o.estado === "resbala") {
        movio = true; const S = solidos(o), l = V_RESBALA * dt, nx = enX(o.x + o.haciaX * l), nz = enZ(o.z + o.haciaZ * l), libre = avance(o, o.x, o.z, nx, nz, o.y, sups, S);
        o.x += (nx - o.x) * libre; o.z += (nz - o.z) * libre;
        const ap = soporte(o, o.x, o.z, o.y, sups, S);
        if (o.y - ap.y > 1e-4) { o.estado = "cae"; o.vy = 0; o.desde = o.y - ap.y; o.sobre = null; sinApoyo(); }
        else if (libre < 1 || nx === o.x && nz === o.z && l > 0 && Math.hypot(o.x - o.px, o.z - o.pz) < 1e-9) { o.estado = "quieto"; o.sobre = ap.sup ? ap.sup.id : "mesa"; }   // algo lo detuvo: queda recargado
        continue;
      }
      if (o.estado === "fuera") { movio = true; o.tFuera += dt; if (o.tFuera >= T_FUERA) regresar(o); continue; }
      if (o.estado === "quieto" && o.asienta) {       // recién puesto: se desliza al centro de su superficie
        const ax = o.asienta.x - o.x, az = o.asienta.z - o.z, ad = Math.hypot(ax, az), aa = velocidad * dt;
        movio = true;
        const llega = !(ad > aa), nx = llega ? o.asienta.x : o.x + ax / ad * aa, nz = llega ? o.asienta.z : o.z + az / ad * aa;
        // al centrarse tampoco atraviesa: si un vecino estorba, se queda en su orilla (19 dic)
        const libre = o.f ? avance(o, o.x, o.z, nx, nz, o.y, sups, solidos(o)) : 1;
        o.x += (nx - o.x) * libre; o.z += (nz - o.z) * libre;
        if (llega || libre < 1) o.asienta = null;
        continue;
      }
      if (o.estado === "quieto" && o.encaje) continue;     // en su encaje no le falta apoyo
      if (o.estado === "quieto" && o.f && o.sobre !== null && o.sobre !== undefined) {
        // se quedó sin apoyo (le quitaron lo de abajo): cae
        const ap = reposo(o, o.y, sups, cercanos(o));
        if (o.y - ap.y > 1e-4) { o.estado = "cae"; o.vy = 0; o.desde = o.y - ap.y; o.sobre = null; movio = true; sinApoyo(); }
        continue;
      }
      if (o.estado !== "cae") continue;
      movio = true; mirarEncajes(o);
      // quedó metido en otra cosa (lo soltaron ahí, o algo cayó donde él estaba): sale por arriba a velocidad de mano,
      // no de un brinco; ya libre, cae sobre eso (19 dic: cero teletransportes)
      if (o.f) { const libre = porEncima(o, o.y, solidos(o)); if (libre > o.y + 1e-9) { o.vy = 0; o.y = Math.min(libre, o.y + velocidadY * dt); continue; } }
      // el mismo embudo que con la mano: si viene dentro de la tolerancia de su encaje, se acerca al eje al paso que baja y
      // llega centrado a la boca (24 dic: a 2.5 mm del centro pegaba en la orilla y terminaba en la mesa)
      if (o.guia && o.guia.vertical) {
        const e = o.guia, falta = rel(e, o, o.x, o.y, o.z).a + Math.min(0, e.fondo_m), k = falta > 0 ? limitar((G * dt - o.vy) * dt / falta, 0, 1) : 1;
        PTO[0] = o.x; PTO[1] = o.z; alEje(e, o, PTO, Math.min(e.holgura_m, tolE(e)));
        const nx = o.x + (PTO[0] - o.x) * k, nz = o.z + (PTO[1] - o.z) * k, libre = o.f && (nx !== o.x || nz !== o.z) ? avance(o, o.x, o.z, nx, nz, o.y, sups, solidos(o)) : 1;
        o.x += (nx - o.x) * libre; o.z += (nz - o.z) * libre;
      }
      const yAntes = o.y;
      if (TABLERO && !enTablero(o.x + cx(o), o.z + cz(o))) {      // cae por la orilla: se aparta de ella mientras baja
        const x = o.x + cx(o), z = o.z + cz(o), ux = x - limitar(x, mesa.x[0], mesa.x[1]), uz = z - limitar(z, mesa.z[0], mesa.z[1]), l = Math.hypot(ux, uz);
        if (l > 0) { o.x = desdeX(o.x + ux / l * V_RESBALA * dt, o.x); o.z = desdeZ(o.z + uz / l * V_RESBALA * dt, o.z); }
      }
      const mojado = AGUAS.length ? bajoAgua(o, AGUAS) : null;
      if (mojado) { o.vy = o.freno.F.frena(o.vy - G * Math.max(0.15, o.freno.F.peso(mojado.u)) * dt, mojado.u, dt); o.y += o.vy * dt; } else { o.vy -= G * dt; o.y += o.vy * dt; }
      if (AGUAS.length || o.agua) mojar(o, AGUAS, -o.vy);
      o.vcae = -o.vy;      // con qué rapidez cae en este paso (para vigilar saltos)
      let ap;
      if (o.f) {
        // cae sobre lo que tenía abajo al empezar el cuadro. Si otro objeto que caía junto con él ya se asentó y lo
        // tiene metido, queda encima de ese (no dentro)
        ap = reposo(o, yAntes, sups, solidos(o));
      } else ap = apoyo(o.x, o.z, sups);
      if (o.y <= ap.y && !ap.sup && !enTablero(o.x + cx(o), o.z + cz(o))) {   // llegó al piso: se salió de la mesa
        o.y = ap.y; o.vy = 0; o.estado = "fuera"; o.tFuera = 0; o.silencio = false; N.fuera++;
        continue;
      }
      if (o.y <= ap.y) {
        const libre_ = Math.sqrt(2 * G * Math.max(0, o.desde)), rapidez = o.agua ? Math.min(libre_, o.vcae) : libre_;            // la de una caída libre desde esa altura (no la del cuadro); en el agua, la que llevaba
        o.y = ap.y; o.vy = 0; o.estado = "quieto"; o.sobre = ap.sup ? ap.sup.id : "mesa";
        const donde = ap.sup ? { ...ap.sup } : null; asentar(o, donde, o.silencio ? 0 : rapidez); ap = { y: o.y, sup: donde };
        if (donde && donde.encaje) entrar(o, donde.encaje, rapidez); else o.guia = o.entra = o.chueco = null;
        if (o.silencio) o.silencio = false;                                // cayó por un cancelar(): sin avisos
        else { llamar(alCaer, o, { altura: o.desde, sup: ap.sup || null, valida: valida(o, ap.sup), rapidez }); avisaContacto("cae", o, ap.sup ? ap.sup.id : "mesa", rapidez); }
      }
    }
    const m = N.mano;
    // la herramienta se ve apretada mientras lleva algo y se abre sola al soltarlo
    for (const h of O.values()) if (h.herramienta) { const k = m && m.con === h.id ? 1 : 0; if (h.cierre !== k) { h.cierre = limitar(h.cierre + Math.sign(k - h.cierre) * dt / 0.12, 0, 1); movio = true; } }
    if (!m) return movio;
    const o = O.get(m.id);
    if (o.tumbo.k > 0) { o.tumbo.k = Math.max(0, o.tumbo.k - dt / 0.15); movio = true; }     // se endereza en la mano
    if (m.va && !llegando(m, o, dt)) return true;
    // en planta: hacia donde apunta el dedo, a la velocidad de una mano; si en medio hay aire caliente, por su orilla
    desviar(m, o); mirarEncajes(o);
    let alza = -Infinity;
    if (o.guia && !m.va) {
      const e = o.guia, a = rel(e, o, o.x, o.y, o.z).a, baja = m.pone || m.meta < o.y - 1e-6; PTO[0] = DES.x; PTO[1] = DES.z;
      const lejos = Math.hypot(DES.x + puntoE(e, o)[0] - e.x, DES.z + puntoE(e, o)[2] - e.z);
      if (e.vertical ? a < -1e-4 || (baja && a + Math.min(0, e.fondo_m) <= bocaE(e) && lejos <= 1.5 * tolE(e)) : o.entra === e.id && lejos <= 1.5 * tolE(e)) { alEje(e, o, PTO, e.vertical ? embudo(e, a) : e.holgura_m); DES.x = PTO[0]; DES.z = PTO[1]; }
      if (o.entra === e.id && !baja) alza = e.y - puntoE(e, o)[1];           // un poco abajo de su gancho: sube hasta él
      if (o.chueco === e.id) negar(m, o, "chueco");
    }
    const tx = DES.x, tz = DES.z, dx = tx - o.x, dz = tz - o.z, d = Math.hypot(dx, dz), enAgua = AGUAS.length ? bajoAgua(o, AGUAS) : null, lento = enAgua ? 1 - 0.4 * Math.min(1, enAgua.u * 4) : 1, av = velocidad * lento * dt, xAntes = o.x, yAntes = o.y, zAntes = o.z;
    // peso: con masa, el objeto no va pegado a la mano; la alcanza con un retraso (resorte de amortiguamiento crítico,
    // resuelto exacto para este dt: w = 3.89 / retraso da 90 % del camino en ese tiempo, sin pasarse)
    const gO = masaDe(o), g_ = gO !== null && m.con ? gO + (masaDe(O.get(m.con)) || 0) : gO, ret = (g_ === null ? 0 : retraso_s(g_)) / lento, vx0 = o.vx, vz0 = o.vz;
    const S = o.f ? cercanos(o, av + 0.01) : NADA, alto = o.f ? o.f.alto : 0;
    // si algo quedó metido en el objeto (la página lo movió ahí, o cayó donde iba la mano), eso no lo atora: se le deja
    // salir, y la mano lo saca por arriba a su velocidad (no puede dejarlo ahí dentro)
    let yRef = o.y;
    if (o.f) for (let i = 0; i < S.length; i++) if (tocan(o.f, o.x, o.y, o.z, S[i])) { S[i].pasa = true; if (S[i].y + S[i].alto > yRef) yRef = S[i].y + S[i].alto; }
    let sube = -Infinity;                             // lo que hay que librar antes de seguir
    if (d > 1e-7) {
      movio = true;
      const x0 = o.x, z0 = o.z;
      let x1, z1;
      if (ret > 0 && !(d < 1e-4 && Math.hypot(o.vx, o.vz) < 1e-3)) {
        const w = 3.89 / ret, k = Math.exp(-w * dt), ax = o.vx - w * dx, az = o.vz - w * dz;   // e = −d (lo que falta, con signo)
        let sx = dx + (-dx + ax * dt) * k, sz = dz + (-dz + az * dt) * k;                    // cuánto avanza en este paso
        o.vx = (o.vx - w * ax * dt) * k; o.vz = (o.vz - w * az * dt) * k;
        const sl = Math.hypot(sx, sz);
        if (sl > av) { sx *= av / sl; sz *= av / sl; o.vx = sx / dt; o.vz = sz / dt; }       // nunca más rápido que la mano
        x1 = x0 + sx; z1 = z0 + sz;
        // lo pesado que venía con vuelo se pasa un poco de la mano al frenar de golpe; de la mesa no se sale
        if (x1 !== desdeX(x1, x0)) { x1 = desdeX(x1, x0); o.vx = 0; } if (z1 !== desdeZ(z1, z0)) { z1 = desdeZ(z1, z0); o.vz = 0; }
      } else {
        const f = d <= av ? 1 : av / d; x1 = d <= av ? tx : x0 + dx * f; z1 = d <= av ? tz : z0 + dz * f; o.vx = 0; o.vz = 0;
      }
      if (o.guia && o.guia.vertical && rel(o.guia, o, o.x, o.y, o.z).a < -1e-4) { PTO[0] = x1; PTO[1] = z1; alEje(o.guia, o, PTO, Math.max(o.guia.holgura_m, Math.min(REL.p, tolE(o.guia)))); x1 = PTO[0]; z1 = PTO[1]; }   // adentro no se sale de lado
      if (DES.n) { PTO[0] = x1; PTO[1] = z1; orillar(PTO); x1 = PTO[0]; z1 = PTO[1]; }
      // sin brincos ni atravesar: el tramo se revisa cada 4 mm; si algo estorba (una superficie más alta que la mano,
      // un sólido), el objeto llega hasta su orilla
      const libre = avance(o, x0, z0, x1, z1, o.y, sups, S);
      o.x = x0 + (x1 - x0) * libre; o.z = z0 + (z1 - z0) * libre;
      if (libre < 1) {
        if (alContacto && !o.rozando && o.f) {         // topó de lado: un aviso por golpe, con la rapidez que llevaba
          const v = Math.hypot(x1 - x0, z1 - z0) / dt, k = Math.min(1, libre + 0.002 / Math.max(1e-6, Math.hypot(x1 - x0, z1 - z0))), qx = x0 + (x1 - x0) * k, qz = z0 + (z1 - z0) * k, con = S.find((q) => !q.pasa && tocan(o.f, qx, o.y, qz, q));
          if (con && v > 0.02) avisaContacto("topa", o, con.id ?? "algo", v, o.y + alto / 2);
        }
        o.rozando = 0.15;
        o.vx = 0; o.vz = 0;                            // topó: pierde el vuelo
        // si se puede librar por arriba (cabe bajo el tope de altura y no hay nada encima), sube a velocidad de mano y
        // cruza; si no, resbala por su lado con lo que quedaba del paso (primero en x, luego en z)
        if (!o.f || (TOPE <= Math.max(limites.yMax, o.y) + 1e-9 && TOPE + alto <= techo(o, o.x, o.z, o.y, S) + 1e-9)) sube = TOPE;
        else {
          const rx = x1 - o.x, rz = z1 - o.z;
          if (Math.abs(rx) > 1e-7) o.x += rx * avance(o, o.x, o.z, o.x + rx, o.z, o.y, sups, S);
          if (Math.abs(rz) > 1e-7) o.z += rz * avance(o, o.x, o.z, o.x, o.z + rz, o.y, sups, S);
        }
      }
    }
    else { o.vx = 0; o.vz = 0; }
    if (DES.n) {
      if (adentro(o.x, o.z) && !adentro(xAntes, zAntes)) { o.x = xAntes; o.z = zAntes; o.vx = 0; o.vz = 0; }      // un choque lo metía al aire caliente: no pasa
      // algo le estorba por ese lado del aire caliente: prueba por el otro
      if (m.rodea && m.lado && Math.hypot(o.x - xAntes, o.z - zAntes) < 1e-5) { m.parada += dt; if (m.parada > T_ATORADA) { m.lado = -m.lado; m.parada = 0; } } else m.parada = 0;
    }
    // inclinación de carga (solo para pintar): contra la aceleración, hasta 4°, suavizada. Sin masa no hay
    {
      const kL = 1 - Math.exp(-dt / LADEO_TAU), ax = ret > 0 ? (o.vx - vx0) / dt : 0, az = ret > 0 ? (o.vz - vz0) / dt : 0;
      const lz = limitar(ax / LADEO_A, -1, 1) * LADEO_MAX, lx = limitar(-az / LADEO_A, -1, 1) * LADEO_MAX;
      o.ladeo.x += (lx - o.ladeo.x) * kL; o.ladeo.z += (lz - o.ladeo.z) * kL;
      if (Math.abs(o.ladeo.x) + Math.abs(o.ladeo.z) > 1e-4) movio = true; else { o.ladeo.x = 0; o.ladeo.z = 0; }
    }
    // en altura: hacia el plano de trabajo, nunca por debajo de lo que tiene abajo ni metiéndose en lo que tiene arriba
    const ap = soporte(o, o.x, o.z, yRef > o.y ? porEncima(o, o.y, S) : o.y, sups, S), hasta = techo(o, o.x, o.z, o.y, S) - alto;
    if (alza > o.y && alza - o.y < 0.02) sube = Math.max(sube, alza);
    let meta = limitar(Math.max(m.meta, ap.y, sube), ap.y, Math.max(limites.yMax, ap.y, sube)), topo = false;
    if (meta > hasta) meta = hasta < o.y ? o.y : hasta;
    if (DES.n && meta > m.meta + 1e-6 && meta > o.y) { m.sube = meta; m.subeHasta = N.t + 1; }
    if (o.y < ap.y && !(ap.sup && (ap.sup.solido || ap.sup.encaje))) { o.y = ap.y; movio = true; }     // solo si la página movió una superficie hasta quedar bajo el objeto
    const dy = meta - o.y, avY = velocidadY * lento * dt;
    if (Math.abs(dy) > 1e-7) {
      let ny = Math.abs(dy) <= avY ? meta : o.y + Math.sign(dy) * avY;
      // la parte ancha de una cápsula puede topar con algo que su punta libró: ahí ya no baja (ni sube) más
      if (o.f && !(ny > o.y && yRef > o.y)) for (let i = 0; i < S.length; i++) if (!S[i].pasa && tocan(o.f, o.x, ny, o.z, S[i])) { ny = o.y; topo = true; break; }
      if (DES.n) ny = frenar(o, ny);                  // ni baja ni sube a meter la mano en él
      m.baja = ny < o.y ? (o.y - ny) / dt : 0;         // a cuánto baja (m/s): la rapidez con que toca al ponerlo
      if (ny !== o.y) { movio = true; o.y = ny; }
    }
    if (ENC.length) { const k = Math.exp(-Math.hypot(o.x - xAntes, o.y - yAntes, o.z - zAntes) / 0.012), d = o.dir; d[0] = d[0] * k + o.x - xAntes; d[1] = d[1] * k + o.y - yAntes; d[2] = d[2] * k + o.z - zAntes; }   // por dónde viene llegando
    if (o.rozando) o.rozando = Math.max(0, o.rozando - dt);
    if (AGUAS.length || o.agua) mojar(o, AGUAS, Math.hypot(o.x - xAntes, o.y - yAntes, o.z - zAntes) / dt);
    if (m.con) llevarHerramienta(m, o, dt, sups, S);
    // lo bajó hasta tocar: se deja si aquí se puede; si no, la mano avisa y lo sigue teniendo
    if (m.pone && d <= 1e-7 && (o.y - ap.y <= 1e-7 || topo)) {
      m.pone = false;
      if (o.y < ap.y - 1e-7) negar(m, o, "aqui_no");   // está metido en algo: primero sale
      else if (!topo && valida(o, ap.sup)) { if (m.aviso) llamar(alCorregir, o, m.aviso, "puesto"); if (m.zona) llamar(alSalir, o, m.zona, "puesto"); poner(o, ap.sup); return true; }
      else negar(m, o, porque(o) || (!topo && ocupada(o, ap.sup) ? "ocupado" : "aqui_no"));
    }
    if (m.va) return true;
    if (m.negado && N.t - m.negado.t > 1.2) m.negado = null;
    const z = zonaDe(o);
    if (z.alineada !== m.alineada || z.zona !== m.zona) {
      const antes = m.zona, antesA = m.alineada;
      m.alineada = z.alineada; m.zona = z.zona;
      if (antes && antes !== z.zona) llamar(alSalir, o, antes, "movido");
      if (z.alineada && z.alineada !== antesA) acomodar(m, o, z.z);
      if (z.zona && z.zona !== antes) llamar(alEntrar, o, z.z);
    }
    const c = llamar(condicion, o, { zona: m.zona, alineada: m.alineada, altura: o.y - ap.y, apoyo: ap.sup ? ap.sup.id : "mesa", con: m.con });
    const motivo = typeof c === "string" && c ? c : null;
    if (motivo !== m.aviso) {
      const antes = m.aviso; m.aviso = motivo;
      if (motivo) llamar(alAvisar, o, motivo); else llamar(alCorregir, o, antes, "corregido");
    }
    return movio || !!m.aviso || !!m.negado;
  }
  // la herramienta va por algo: primero en planta y luego baja; al llegar lo prende. Si algo no la deja, lo dice.
  // Regresa false si ya no hay más que mover en este paso
  function llegando(m, h, dt) {
    const v = m.va, o = O.get(v.id), t = h.herramienta.punta;
    if (!o || (o.estado !== "quieto" && o.estado !== "encajado")) { m.va = null; return true; }
    const w = enMundo(o, v.a.en), x = enX(w.x - t[0]), z = enZ(w.z - t[2]), y = Math.max(mesa.y, w.y - t[1]);
    const falta = Math.hypot(h.x + t[0] - w.x, h.y + t[1] - w.y, h.z + t[2] - w.z), cerca_ = Math.hypot(h.x - x, h.z - z) < 1e-3;
    m.tx = x; m.tz = z; m.meta = cerca_ ? y : Math.max(m.meta, Math.min(y, limites.yMax));
    const quieta = v.falta !== undefined && Math.abs(v.falta - falta) < 1e-6; v.falta = falta; v.quieta = quieta ? v.quieta + dt : 0; v.t += dt;
    if (falta < 1e-3 || (v.quieta > 0.1 && falta <= (fin(h.herramienta.tol_m) ? h.herramienta.tol_m : TOL_PUNTA))) { prender(m, o, v.a); return false; }
    if (v.quieta > T_ATORADA || v.t > 4) { m.va = null; m.tx = h.x; m.tz = h.z; negar(m, o, "no_alcanza"); }
    return true;
  }
  // ---- el aire caliente: la mano (no lo que lleva) va por la orilla de la columna y sigue hacia donde iba
  const DES = { x: 0, z: 0, n: 0, hx: 0, hy: 0, hz: 0, y0: 0, y1: 0 }, COL = /** @type {any[]} */ ([]);
  function desviar(m, o) {
    DES.x = m.tx; DES.z = m.tz; DES.n = 0; COL.length = 0;
    const l = lista(desvios); let toca = null;
    if (l.length) {
      const h = puntoMano(m); DES.hx = h.x - o.x; DES.hy = h.y - o.y; DES.hz = h.z - o.z;
      const quiere = m.meta + DES.hy, bajo = Math.min(h.y, quiere), alto = Math.max(h.y, quiere, N.t < m.subeHasta ? m.sube + DES.hy : -Infinity);     // también lo que tuvo que subir para librar algo
      for (const c of l) {
        if (!c || ![c.x, c.y, c.z].every(fin) || !(c.radio > 0) || !(c.alto > 0)) continue;
        COL.push(c); DES.n++;
        if (alto <= c.y + 1e-6 || bajo >= c.y + c.alto - 1e-6) continue;                    // pasa por arriba o por abajo de ella
        const R = c.radio + HOLGURA, px = h.x - c.x, pz = h.z - c.z, dp = Math.hypot(px, pz);
        let qx = DES.x + DES.hx - c.x, qz = DES.z + DES.hz - c.z, dq = Math.hypot(qx, qz), dentro = false;
        if (dp < c.radio - 1e-9) {                                            // se prendió con la mano ahí: sale por lo más corto
          const k = dp > 1e-4; qx = (k ? px / dp : 0.55) * R; qz = (k ? pz / dp : 0.835) * R; toca = c; m.lado = 0;
          DES.x = c.x + qx - DES.hx; DES.z = c.z + qz - DES.hz; break;
        }
        if (dq < R) { const k = dq > 1e-4; qx = (k ? qx / dq : px / dp) * R; qz = (k ? qz / dq : pz / dp) * R; dq = R; dentro = true; }   // quiere meterla: se queda en la orilla
        const ex = qx - px, ez = qz - pz, e2 = ex * ex + ez * ez, k = e2 > 1e-12 ? limitar(-(px * ex + pz * ez) / e2, 0, 1) : 0;
        if (Math.hypot(px + ex * k, pz + ez * k) >= c.radio - 1e-9) {         // el camino derecho está libre
          if (dentro) { toca = c; DES.x = c.x + qx - DES.hx; DES.z = c.z + qz - DES.hz; } else if (m.rodea === c.id) m.lado = 0;
          continue;
        }
        const cruz = px * qz - pz * qx;
        if (!m.lado || m.rodea !== c.id) m.lado = Math.abs(cruz) > 0.05 * dp * dq ? Math.sign(cruz) : px >= 0 ? 1 : -1;   // el lado corto; si da igual, el del alumno
        const a = Math.atan2(pz, px) + m.lado * ((dp > R ? Math.acos(R / dp) : 0) + 0.6);
        toca = c; DES.x = c.x + Math.cos(a) * R - DES.hx; DES.z = c.z + Math.sin(a) * R - DES.hz;
        break;
      }
    }
    if (toca && m.rodea !== toca.id) { m.rodea = toca.id; llamar(alRodear, o, toca); }
    if (!toca) { m.rodea = null; m.lado = 0; }
  }
  const enAltura = (c, y) => y > c.y + 1e-6 && y < c.y + c.alto - 1e-6;
  function adentro(x, z) { const o = O.get(N.mano.id); for (const c of COL) if (enAltura(c, o.y + DES.hy) && Math.hypot(x + DES.hx - c.x, z + DES.hz - c.z) < c.radio - 1e-9) return true; return false; }
  // el paso de la mano, por fuera de cada columna (p = [x, z] del objeto)
  function orillar(p) {
    const o = O.get(N.mano.id);
    for (const c of COL) {
      if (!enAltura(c, o.y + DES.hy) || Math.hypot(o.x + DES.hx - c.x, o.z + DES.hz - c.z) < c.radio - 1e-9) continue;       // saliendo de ella: no se le ayuda
      const x = p[0] + DES.hx - c.x, z = p[1] + DES.hz - c.z, d = Math.hypot(x, z), r = c.radio + 1e-4;
      if (d < r && d > 1e-9) { p[0] = c.x + x / d * r - DES.hx; p[1] = c.z + z / d * r - DES.hz; }
    }
  }
  // en altura: si la mano está arriba (o abajo) de la columna, no entra; desviar() la está sacando hacia un lado
  function frenar(o, ny) {
    for (const c of COL) {
      if (Math.hypot(o.x + DES.hx - c.x, o.z + DES.hz - c.z) >= c.radio - 1e-9) continue;
      const y = o.y + DES.hy, n = ny + DES.hy;
      if (y >= c.y + c.alto - 1e-6 && n < c.y + c.alto) ny = c.y + c.alto - DES.hy; else if (y <= c.y + 1e-6 && n > c.y) ny = c.y - DES.hy;
    }
    return ny;
  }
  // la página acomoda un objeto que no está en la mano (reinicio, animaciones propias)
  // Con inventario, hay que decir por qué: { motivo: "reinicio" | "rescate" }. Sin motivo queda anotado como teletransporte
  function colocar(id, { x, y, z, sobre = null } = /** @type {Record<string, any>} */ ({}), { motivo = "" } = /** @type {Record<string, any>} */ ({})) {
    const o = O.get(id); if (!o || o.estado === "mano" || o.estado === "herramienta" || o.estado === "encajado") return false;
    const de = [o.x, o.y, o.z]; sinEncaje(o); o.dentro = null; depie(o); o.tumbo.rumbo = o.rumbo; o.acomoda = true;
    if (fin(x)) o.x = x; if (fin(y)) o.y = y; if (fin(z)) o.z = z;
    o.estado = "quieto"; o.vy = 0; o.sobre = sobre; o.asienta = null; o.silencio = false;
    anotarSalto(o, MOTIVOS.includes(motivo) ? motivo : "colocar", de);
    return true;
  }
  function estado() {
    const m = N.mano;
    return { mano: m ? { id: m.id, tx: m.tx, tz: m.tz, meta: m.meta, apuntando: !!m.ancla, aviso: m.aviso, negado: m.negado?.motivo ?? null, zona: m.zona, alineada: m.alineada, acomodos: m.acomodos, con: m.con, va: m.va ? m.va.id : null, agarre: m.agarre.id, postura: m.agarre.postura, rodea: m.rodea } : null,
      objetos: [...O.values()].map((o) => ({ id: o.id, x: o.x, y: o.y, z: o.z, estado: o.estado, sobre: o.sobre, acostado: tirado(o), dentro: o.dentro ? o.dentro.id : null, encaje: o.encaje ? o.encaje.id : null })), sueltas: N.sueltas, puestas: N.puestas,
      control: N.control ? N.control.id : null, postura: m ? "carga" : N.control ? "control" : "neutra" };
  }
  // lo que nunca debe pasar (la prueba del «mono» lo revisa después de cada gesto): regresa la lista de lo que está mal
  function revisar() {
    const mal = [];
    let enMano = 0;
    for (const o of O.values()) {
      if (![o.x, o.y, o.z].every(fin)) mal.push(`${o.id}: posición que no es número`);
      const va = !!o.dentro || O.has(o.sobre);          // va en su recipiente, o encima de otro objeto: cuenta el de abajo
      if (!va && !(o.herramienta && o.estado !== "quieto") && (o.x < limites.x[0] - 1e-9 || o.x > limites.x[1] + 1e-9 || o.z < limites.z[0] - 1e-9 || o.z > limites.z[1] + 1e-9)) mal.push(`${o.id}: fuera de la mesa`);
      if (o.y < mesa.y - 1e-9 && !o.dentro && !(TABLERO && (o.estado === "cae" || o.estado === "fuera"))) mal.push(`${o.id}: debajo de la mesa`);
      if (o.estado === "mano") { enMano++; if (!N.mano || N.mano.id !== o.id) mal.push(`${o.id}: dice «mano» y la mano no lo tiene`); }
      if (o.estado === "herramienta" && N.mano?.con !== o.id) mal.push(`${o.id}: dice «herramienta» y la mano no la usa`);
      if (!["quieto", "mano", "herramienta", "cae", "encajado", "dentro", "tumba", "resbala", "fuera"].includes(o.estado)) mal.push(`${o.id}: estado «${o.estado}»`);
    }
    // choques: nada con forma queda metido en otra cosa ni flotando (lo que la página acomoda con sobre: null es suyo)
    const sups = lista(superficies);
    for (const o of O.values()) {
      if (!o.f || o.estado !== "quieto" || o.asienta || o.sobre === null || o.sobre === undefined || ![o.x, o.y, o.z].every(fin)) continue;
      const S = solidos(o);
      for (let i = 0; i < S.length; i++) if (tocan(o.f, o.x, o.y, o.z, S[i])) mal.push(`${o.id}: encimado con ${S[i].id}`);
      if (o.dentro) mal.push(`${o.id}: quieto y a la vez dentro de ${o.dentro.id}`);
      if (!o.encaje && o.y - reposo(o, o.y, sups, S).y > 1e-3) mal.push(`${o.id}: flota`);
    }
    if (enMano > 1) mal.push("dos objetos en la mano");
    const usados = new Set(); for (const o of O.values()) if (o.encaje) { if (usados.has(o.encaje.id)) mal.push(`${o.encaje.id}: dos objetos en el mismo encaje`); usados.add(o.encaje.id); if (o.estado !== "quieto") mal.push(`${o.id}: en su encaje y «${o.estado}»`); }
    // inventario conservado: cada objeto declarado está, y en un solo lugar (en la mano, cayendo o quieto sobre algo)
    if (INV) {
      for (const id of INV) {
        const o = O.get(id);
        if (!o) { mal.push(`inventario: falta «${id}»`); continue; }
        if (o.estado === "quieto" && (o.sobre === null || o.sobre === undefined)) mal.push(`inventario: «${id}» está quieto sin estar sobre nada`);
      }
      for (const s of N.teletransportes) mal.push(`teletransporte: «${s.id}» (${s.motivo}) de [${s.de.map((v) => v.toFixed(3))}] a [${s.a.map((v) => v.toFixed(3))}]`);
    }
    if (N.control && N.mano) mal.push(`agarra el control «${N.control.id}» y carga «${N.mano.id}» a la vez`);
    if (N.mano?.con && O.get(N.mano.con)?.estado !== "herramienta") mal.push("la mano usa una herramienta que no trae");
    if (N.mano && O.get(N.mano.id)?.estado !== "mano") mal.push("la mano tiene algo que no está «en mano»");
    if (N.mano && ![N.mano.tx, N.mano.tz, N.mano.meta].every(fin)) mal.push("la mano apunta a algo que no es número");
    return mal;
  }
  return N;
}
