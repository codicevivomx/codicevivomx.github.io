// Kit · Ollin · módulo térmico 1.0.0 (docs/motor.md §1 y §2). Sin three ni DOM. No usa Math.exp/log/pow: solo las
// funciones del núcleo (ctx.expEn, ctx.lnEn).
//   · La casilla conservada es la ENTALPÍA H (J) de cada cuerpo y de cada contenido, con referencia en 0 °C. La
//     temperatura se deriva: T = T₀ + H / C, con C = Σ m × c. Nadie la escribe (§1.5).
//   · El calor se reparte resolviendo toda la mesa a la vez: Euler implícito, (C/Δt + L) T_nueva = (C/Δt) T + fuentes,
//     con Cholesky (solo + − × ÷ y raíz). Cada flujo G × ΔT_nueva × Δt pasa por el libro: se conserva por construcción.
//   · El contenido que hierve entra fijo en su T_eb; la entalpía que le sobra se va como vapor. La meseta sale sola.
//     T_eb sale de la presión del ambiente y de lo disuelto (fracción molar del agua), no es una constante.
//   · Radiación siempre encendida (linealizada con la T del inicio del paso), evaporación de superficie, disolución y
//     cristalización, secado con su asiento, flama por zonas continuas y «temperatura cerca de la mano» (peligro).
//   · Alambre delgado (1.1.0; docs/referencias/calor.md §2, aprobado por Gato el 16 dic): un objeto con `alambre:
//     "nicrom_0.5mm"` no recibe watts de la flama: se acerca a su temperatura máxima en la flama azul con τ calentar y
//     al ambiente con τ enfriar (los dos de la tabla). Bandera y evento «alambre_rojo» al llegar a rojo_C (800 °C).
//   · Aviso de ebullición violenta (1.1.0; §5 del mismo fichero): un recipiente de boca angosta (`boca_angosta: true`)
//     con líquido quieto, en la flama y cerca de hervir, emite «ebullicion_violenta» para que Tlamatini pida apuntar
//     la boca lejos y mover el tubo. Es el AVISO del riesgo: la proyección misma no se simula.
// Lo que esta versión todavía NO simula (queda dicho en `limites` y en docs/motor.md §18): la proyección del hervor
// violento (§2.7), hollín y daño por temperatura (grietas, quemado). El gasto de gas (1.2.0, 18 dic) sale
// de la llave con un gasto máximo de CALIBRACIÓN («verificar»: medición T8); el gas que no arde se junta cerca de la boca
// (`gas_suelto_g`) y se dispersa solo. Sin `flama.gasto_max_g_s` en la calibración, los campos de gas se leen null.
// Llamarada (1.3.0, 19 dic; 1.5.0, 24 dic): si al prender el gas suelto llega al límite inferior del propano (2.1 % en
// volumen, dentro de `flama.llamarada.volumen_L` junto a la boca), sale el evento «llamarada» y ese gas se quema. Arriba del
// límite superior (9.5 %) también: el centro de la nube no arde, pero su orilla se mezcla con aire y prende (pedido 12 de C).
// Derramar (1.5.0): `M.derramar(id, { masa_g })` saca de la mesa líquido y disuelto con su calor; van al ambiente, asentados.
// Tipo de flama (1.4.0, 19 dic; Ollin decide y la pieza solo dibuja): la flama que «sopla» sigue prendida, despegada de
// la boca, `flama.sopla_apaga_s` segundos y entonces se apaga con el gas saliendo; la «calada» da poca potencia
// (`factor_calada`), no cero. Los cortes son los mismos de la pieza del mechero (calibración, «verificar»).
// Dentro de la flama azul (1.6.0, 24 dic, pedido 24 de C): `cono_m` en la vista de la flama y `M.enFlama(id, [x, y, z])`, que dice en qué
// parte cae un punto (cono, pared, punta, envoltura) y qué temperatura hay. Solo contesta: no cambia a quién calienta la flama.
// Hielo (1.7.0, 24 dic, pedido de E): es el sólido del agua en el libro de masa. Su entalpía es −L_f + c × (T − T₀) (docs/motor.md §1.5), así que
// el calor latente ya va dentro de H y el libro cierra solo. El hielo está a 0 °C y el agua puede estar más tibia: se funde según cuánta
// superficie tiene y qué tan revuelta está el agua. Con hielo picado y agitando, el agua se queda junto a 0 °C hasta que se acaba.
import datos from "./datos/termico.json" with { type: "json" };
import { presionDeAltitud_Pa } from "./ambiente.js";

export const T_REF = 273.15, SIGMA = 5.67e-8, LN10 = 2.302585092994046;
// burbujeo (18 dic, para el sonido y el dibujo): qué tan fuerte hierve, 0–1, del vapor que sale. No es física medida, es
// una escala: 1 = BURBUJEO_G_S gramos de vapor por segundo (≈ 450 W que se van en hervir agua; hervor fuerte de un vaso
// de laboratorio). Sin hervir es 0 aunque haya evaporación de superficie.
export const BURBUJEO_G_S = 0.2;
// lo que queda por redondeo al vaciar algo que recibe y suelta en los mismos cuadros (~1e-15 g) cuenta como vacío: con él la temperatura
// salía absurda y se apartaba la cosa con lo que traía (1.8.1, 27 dic, lo halló G). J/K; un picogramo de sal es 9e-13
const NADA_J_K = 1e-12;
const R_GAS = 8.314462618, M_PROPANO_G_MOL = 44.097;   // J/(mol·K) y g/mol: densidad del gas LP (como propano) por gas ideal
const M_MIN = 1e-6;                       // kg: con menos líquido el contenido se da por seco, con su asiento (§2.6)
const T_MIN = 1, T_MAX = 5000;            // K: rango válido declarado
const KMAX_POR = 4;                       // lugares para contactos: 4 por entidad
const PARTES = ["liquido", "disuelto", "solido"], LIQ = 0, DIS = 1, SOL = 2;
const TIPOS = ["apagada", "amarilla", "azul", "calada", "sopla"], NIVELES = ["ninguno", "aviso", "rojo"];
const SUST = Object.keys(datos.sustancias), NS = SUST.length;
const AGUA = SUST.indexOf("agua");       // su sólido es el hielo
const fin = (/** @type {number} */ v) => v - v === 0;
const num = (/** @type {any} */ v, /** @type {string} */ que) => { if (typeof v !== "number" || !fin(v)) throw new Error(`Ollin: ${que} debe ser un número (llegó ${v})`); return v; };
const noNeg = (/** @type {any} */ v, /** @type {string} */ que) => { if (num(v, que) < 0) throw new Error(`Ollin: ${que} no puede ser negativo (llegó ${v})`); return v; };

/** @type {import("./nucleo.js").Modulo} */
export const termico = {
  id: "termico", version: "1.8.1", interfaz: 1, requiere: [],
  libros: {
    energia: { unidad: "J" },
    masa: { unidad: "kg", porSustancia: SUST, partes: PARTES, noNegativa: true },
  },
  campos: {
    temperatura_K: { unidad: "K", inicial: T_REF + 20, min: T_MIN, max: T_MAX, lectura: "°C" },   // derivada de la entalpía; se guarda para leerla
    potencia_W: { unidad: "W", inicial: 0, min: -1e6, max: 1e6 },                                 // fuente directa (parrilla, prueba)
    flama_W: { unidad: "W", inicial: 0, min: 0, max: 1e6 }, flama_de: { unidad: "índice", inicial: -1, min: -1, max: 1e6 },
    hirviendo: { unidad: "0/1", inicial: 0, min: 0, max: 1 }, racha: { unidad: "pasos", inicial: 0, min: -1e9, max: 1e9 },
    hierve: { unidad: "0/1", inicial: 0, min: 0, max: 1 }, ebullicion_K: { unidad: "K", inicial: 0, min: 0, max: T_MAX },
    vapor_kg_s: { unidad: "kg/s", inicial: 0, min: 0, max: 1e3 },
    pos_x: { unidad: "m", inicial: 0, min: -1e3, max: 1e3 }, pos_y: { unidad: "m", inicial: 0, min: -1e3, max: 1e3 }, pos_z: { unidad: "m", inicial: 0, min: -1e3, max: 1e3 },
    con_pos: { unidad: "0/1", inicial: 0, min: 0, max: 1 }, cercania: { unidad: "0–1", inicial: 0, min: 0, max: 1 },
    caliente: { unidad: "0/1", inicial: 0, min: 0, max: 1 }, casi_seco: { unidad: "0/1/2", inicial: 0, min: 0, max: 2 },
    seco: { unidad: "0/1", inicial: 1, min: 0, max: 1 }, saturado: { unidad: "0/1", inicial: 0, min: 0, max: 1 }, cristales: { unidad: "0/1", inicial: 0, min: 0, max: 1 },
    agitacion: { unidad: "0–1", inicial: 0, min: 0, max: 1 }, mezcla_sin_datos: { unidad: "0/1", inicial: 0, min: 0, max: 1 },
    llave: { unidad: "grados", inicial: 0, min: 0, max: 360 }, collarin: { unidad: "grados", inicial: 0, min: 0, max: 360 },
    encendida: { unidad: "0/1", inicial: 0, min: 0, max: 1 }, tipo_flama: { unidad: "0–4", inicial: 0, min: 0, max: 4 }, util_W: { unidad: "W", inicial: 0, min: 0, max: 1e6 },
    cerca_azul: { unidad: "0–1", inicial: 0, min: 0, max: 1 }, rojo: { unidad: "0/1", inicial: 0, min: 0, max: 1 }, riesgo_violenta: { unidad: "0/1", inicial: 0, min: 0, max: 1 },
    gas_g_s: { unidad: "g/s", inicial: 0, min: 0, max: 1e3 }, gas_suelto_g: { unidad: "g", inicial: 0, min: 0, max: 1e3 }, sopla_s: { unidad: "s", inicial: 0, min: 0, max: 1e6 },
    sostiene: { unidad: "índice", inicial: -1, min: -1, max: 1e6 }, mano_K: { unidad: "K", inicial: T_REF + 20, min: T_MIN, max: T_MAX }, mano_nivel: { unidad: "0/1/2", inicial: 0, min: 0, max: 2 }, mano_causa: { unidad: "índice", inicial: -1, min: -1, max: 1e6 },
  },
  derivadas: { temperatura: { unidad: "K", min: T_MIN, max: T_MAX, lectura: "°C" } },
  subpasos: 1,
  datos,
  eventos: {
    hierve: { umbral: true, atencion: true, entra: "4 pasos seguidos hirviendo (0.2 s)", sale: "20 pasos seguidos sin hervir (1 s)", evento_salida: "deja_de_hervir",
      causa(ctx, e, i) {
        const m = ctx.mio, c = m.cont[i]; if (!(c >= 0)) return null;
        let dis = 0; for (let k = 0; k < NS; k++) dis += e[m.casM[k * 3 + 1] + c];
        return { causa: "llega_a_ebullicion",
          datos: { temperatura_C: e[m.o_temperatura_K + c] - T_REF, ebullicion_C: e[m.o_ebullicion_K + c] - T_REF, ebullicion_agua_del_lugar_C: ebullicionAgua_K(ctx, e[m.xAmb + 1]) - T_REF, presion_kPa: e[m.xAmb + 1] * 1e-3, disuelto_g: dis * 1e3, calor_de_flama_W: e[m.o_flama_W + i] },
          regla: "temperatura_C >= ebullicion_C",
          que_lo_cambiaria: [{ que: "calor_de_flama_W", hacia: "menos", hasta: null }, { que: "presion_kPa", hacia: "mas", hasta: null }] };
      } },
    se_seca: { atencion: true },
    casi_seco: { umbral: true, atencion: true, entra: "menos de casi_seco_mL.entra de líquido", sale: "más de casi_seco_mL.sale" },
    cristaliza: { umbral: true, entra: "aparece el primer cristal", sale: "ya no quedan cristales",
      causa: (ctx, e, i) => causaSaturacion(ctx, e, i, "queda_solido_y_ya_casi_no_cabe", "sin_disolver_g > 0 y disuelto_g >= 0.98 * maximo_g") },
    se_satura: { umbral: true, entra: "lo disuelto llega al máximo", sale: "baja de 98 % del máximo",
      causa: (ctx, e, i) => causaSaturacion(ctx, e, i, "disuelto_llega_al_maximo", "disuelto_g >= maximo_g") },
    caliente: { umbral: true, entra: "sube de caliente_C.entra", sale: "baja de caliente_C.sale", evento_salida: "se_enfria" },
    se_enciende: {},
    // causas del mechero (22 dic, carril D). Límite declarado: apagar a mano una flama que sopla también da «flama_despegada»
    se_apaga: { causa(ctx, e, i, dato) {
      const m = ctx.mio, f = m.fl, gas = Math.min(1, e[m.o_llave + i] / f.llave_max_grados), aire = f.aire_primario_max * Math.min(1, e[m.o_collarin + i] / f.collarin_max_grados);
      const datos = { gas, aire_primario: aire, flama_anterior: dato, aire_max_sin_soplar: f.lambda_2, gas_min_para_soplar: f.gas_poco, sopla_apaga_s: f.sopla_apaga_s };
      if (!(gas > 0)) return { causa: "se_cerro_el_gas", datos, regla: "gas == 0", que_lo_cambiaria: [{ que: "gas", hacia: "mas", hasta: null }] };
      if (dato === 4) return { causa: "flama_despegada", datos, regla: "aire_primario > aire_max_sin_soplar y gas >= gas_min_para_soplar durante sopla_apaga_s",
        que_lo_cambiaria: [{ que: "aire_primario", hacia: "menos", hasta: f.lambda_2 }, { que: "gas", hacia: "menos", hasta: f.gas_poco }] };
      return { causa: "se_apago_a_mano", datos, regla: "encendida == 0", que_lo_cambiaria: [] };
    } },
    llamarada: { atencion: true, causa(ctx, e, i, dato) {
      const g = ctx.mio.gas; if (!g) return null;
      return { causa: "gas_suelto_en_rango", datos: { gas_fraccion: dato, limite_inferior: g.lie, limite_superior: g.lse, volumen_L: g.vol_m3 * 1e3 },
        regla: "gas_fraccion >= limite_inferior al prender (arriba del superior prende por la orilla de la nube)", que_lo_cambiaria: [{ que: "gas_fraccion", hacia: "menos", hasta: g.lie }] };
    } },
    peligro_aviso: { umbral: true, entra: "lo más caliente cerca de la mano llega a peligro.aviso_C (o baja de rojo a aviso)", sale: "baja de aviso_C − histeresis_C", evento_salida: "peligro_pasa" },
    peligro_rojo: { umbral: true, atencion: true, entra: "llega a peligro.rojo_C", sale: "baja de rojo_C − histeresis_C" },
    alambre_rojo: { umbral: true, entra: "el alambre llega a su rojo_C (tabla «alambres»: 800 °C, rojo cereza opaco)", sale: "baja de rojo_C − histeresis_rojo_C", evento_salida: "alambre_deja_el_rojo" },
    ebullicion_violenta: { umbral: true, atencion: true, entra: "recipiente de boca angosta en la flama, líquido quieto y a menos de ebullicion_violenta.margen_C de hervir", sale: "se retira de la flama, se agita, se seca o se enfría margen_C + histeresis_C", evento_salida: "ebullicion_violenta_pasa" },
    se_funde: { atencion: true },          // se acabó el hielo. Va al final: el número de cada evento entra en la huella
  },
  limites: [
    { que: "Un cuerpo, una sola temperatura", deja_de_valer: "cuerpo largo o grueso calentado de un lado", hace: "la pieza lo parte en tramos" },
    { que: "El líquido es una sola temperatura", deja_de_valer: "líquido quieto calentado solo del fondo (hervor violento, §2.7)", hace: "la proyección no se simula (no hay evento «proyecta»); sí se avisa el riesgo con «ebullicion_violenta»" },
    { que: "El alambre delgado sigue una exponencial de calibración", deja_de_valer: "otra flama que la azul de 1300 °C, otro grosor, alambre a medias dentro de la flama", hace: "solo calienta en la flama azul; cada grosor es una fila de la tabla «alambres»; se aleja ≤ 27 °C del modelo completo" },
    { que: "Método de primer orden (Euler implícito)", deja_de_valer: "algo cambia más rápido que el paso de 50 ms", hace: "llega al mismo final y conserva la energía; el camino se suaviza" },
    { que: "La flama es una zona con potencia de calibración", deja_de_valer: "viento, varias flamas sobre un mismo cuerpo", hace: "cada cuerpo recibe de una sola flama; el viento no se simula" },
    { que: "El cono de gas sin quemar es una pregunta (M.enFlama), no una zona fría para los cuerpos", deja_de_valer: "un cuerpo chico puesto justo adentro del cono", hace: "la zona caliente lo calienta como siempre; la pieza que entra a la flama pregunta con M.enFlama. El alto del cono sale de una rapidez del gas supuesta" },
    { que: "Tipo de flama por cortes de calibración", deja_de_valer: "se quiere el mechero real: los cortes del collarín, cuánto calienta la calada y cuánto dura la que sopla no tienen fuente", hace: "luminosa, azul, calada o sopla según collarín y llave; la calada y la que sopla calientan una fracción de la azul (factor_calada, factor_sopla) en la misma zona; la que sopla se apaga a los sopla_apaga_s. La calada no calienta el tubo del mechero (no es un cuerpo de Ollin todavía)" },
    { que: "Gasto de gas de calibración", deja_de_valer: "se quiere el gasto real del mechero de la escuela o su relación con la potencia útil", hace: "gas_g_s = gasto_max_g_s × llave / llave_max (lineal); gasto_max_g_s es de prueba, «verificar» (T8). La potencia útil sigue saliendo de potencia_util_W, no del gasto" },
    { que: "Gas suelto como un solo número cerca de la boca", deja_de_valer: "importa dónde está el gas (corrientes, cuarto cerrado) o la llamarada", hace: "se junta lo que no arde y se dispersa con τ = gas_ventila_s. La llamarada es un evento al prender (fracción de gas en flama.llamarada.volumen_L, un supuesto, desde el límite inferior del propano; arriba del superior prende por la orilla de la nube, que no se dibuja aparte): no tiene tamaño, forma ni calor, y solo la prende la flama del propio quemador" },
    { que: "Convección al aire y películas con coeficiente constante", deja_de_valer: "corriente fuerte; líquido hirviendo o agitado", hace: "calibración; se declara" },
    { que: "Lo disuelto sube el punto de ebullición con la cuenta ideal", deja_de_valer: "salmuera concentrada (al saturar da +5.7 °C y lo medido es +8.3 °C)", hace: "se declara en la ficha" },
    { que: "Mezclas de líquidos con la cuenta ideal", deja_de_valer: "agua con alcohol (sin coeficientes de actividad con fuente)", hace: "marca «no_se_simula»: la ebullición es solo una tendencia" },
    { que: "Presión de vapor del agua con Antoine por tramos", deja_de_valer: "fuera de 0.5 a 1.1 bar de presión del ambiente", hace: "el mundo no se arma con esa presión" },
    { que: "El hielo está a 0 °C y el agua es una sola temperatura", deja_de_valer: "agua quieta en capas (la de abajo a 4 °C); hielo con sal o con alcohol, que funde bajo 0 °C", hace: "con sal o alcohol marca «no_se_simula». Cuánto calor pasa del agua al hielo es calibración, «verificar»" },
    { que: "El agua sin hielo no se congela sola", deja_de_valer: "ambiente bajo 0 °C", hace: "sigue líquida; si ya hay hielo, sí crece" },
    { que: "Sin calor de disolución ni de mezcla", deja_de_valer: "sales que enfrían o calientan mucho al disolverse", hace: "lista cerrada de sustancias" },
    { que: "El vapor desaparece al ambiente", deja_de_valer: "recipiente tapado o cerrado", hace: "no se simula" },
    { que: "Sin hollín ni daño por temperatura", deja_de_valer: "flama amarilla sobre algo frío; vidrio sobrecalentado; azúcar a más de 160 °C", hace: "todavía no se simula (pendiente de datos «verificar»)" },
    { que: "La temperatura «cerca de la mano» es la del cuerpo más caliente a menos de un radio, o la de la flama si la mano entra a su zona", deja_de_valer: "aire caliente sobre una flama fuera de la zona declarada", hace: "no se simula el aire: solo cuerpos y zonas" },
  ],

  // cada recipiente lleva su contenido como un cuerpo aparte; más los depósitos del térmico
  entidades(def) {
    for (const x of def.entidades.slice()) if (!x.deposito && x.clase === "objeto" && x.props.capacidad_mL !== undefined) def.entidad(`${x.id}:contenido`, { clase: "contenido", de: def.indice(x.id), props: {} });
    def.entidad("fuente", { deposito: true, clase: "deposito" });
    if (!def.tiene("mano")) def.entidad("mano", { deposito: true, clase: "mano" });
  },

  armar(ctx) {
    const N = ctx.N, ents = ctx.entidades, KMAX = KMAX_POR * N;
    const f64 = (/** @type {number} */ n) => new Float64Array(n), i32 = (/** @type {number} */ n) => new Int32Array(n).fill(-1);
    const t = ctx.cal("termico");
    /** @type {Record<string, any>} */
    const m = ctx.mio = {
      N, KMAX, iAmb: ctx.indice("ambiente"), iEst: ctx.indice("estante"), iFue: ctx.indice("fuente"), iMano: ctx.indice("mano"),
      tipo: new Uint8Array(N), de: i32(N), cont: i32(N), Cf: f64(N), Ga: f64(N), eA: f64(N), Asup: f64(N), Amoj: f64(N), flamas: /** @type {number[]} */ ([]),
      // alambre delgado (τ de la tabla) y recipientes de boca angosta
      tauCal: f64(N), TmaxK: f64(N), rojoK: f64(N), histRojo: f64(N), brillaK: f64(N), Gw: f64(N), Gf: f64(N), angosta: new Uint8Array(N), viol: /** @type {any} */ (null),
      // sustancias
      cl: f64(NS), cs: f64(NS), cv: f64(NS), Lv: f64(NS), Tn: f64(NS), Mm: f64(NS), iones: f64(NS), rho: f64(NS), volatil: new Uint8Array(NS), soluto: new Uint8Array(NS),
      antE: f64(NS * 3), antV: f64(NS * 3), sol: /** @type {number[][][]} */ ([]),
      // calibración
      hPel: noNeg(t.h_pelicula_W_m2K, "termico.h_pelicula_W_m2K"), hSeco: noNeg(t.h_seco_W_m2K, "termico.h_seco_W_m2K"), ke: noNeg(t.k_e_kg_s_m2_Pa, "termico.k_e_kg_s_m2_Pa"), kd: noNeg(t.k_d_1_s, "termico.k_d_1_s"),
      // disolver (1.8.0, 26 dic, pedido de G): opcional, dos velocidades propias. Sin esto, revolver solo duplica «k_d_1_s», la misma cuenta de siempre bit por bit
      dis: t.disolver ? { quieta: noNeg(t.disolver.quieta_1_s, "termico.disolver.quieta_1_s"), revuelta: noNeg(t.disolver.revuelta_1_s, "termico.disolver.revuelta_1_s") } : null,
      util: noNeg(t.potencia_util_W, "termico.potencia_util_W"), fl: (noNeg(t.flama.factor_calada, "termico.flama.factor_calada"), noNeg(t.flama.factor_sopla, "termico.flama.factor_sopla"), noNeg(t.flama.sopla_apaga_s, "termico.flama.sopla_apaga_s"), t.flama), cal: t.caliente_C, casi: t.casi_seco_mL, contacto: t.contacto_W_m2K, pel: ctx.cal("peligro"),
      zonaAzul_K: T_REF + datos.flama.azul_punta_C.valor_min,
      cono: t.flama.cono ? { radio: noNeg(t.flama.cono.radio_m, "termico.flama.cono.radio_m"), rapidez: noNeg(t.flama.cono.rapidez_max, "termico.flama.cono.rapidez_max"), pared: noNeg(t.flama.cono.pared_m, "termico.flama.cono.pared_m"), punta: noNeg(t.flama.cono.punta_m, "termico.flama.cono.punta_m") } : null,
      gas: t.flama?.gasto_max_g_s === undefined ? null : { max: noNeg(t.flama.gasto_max_g_s, "termico.flama.gasto_max_g_s"), tau: noNeg(t.flama.gas_ventila_s, "termico.flama.gas_ventila_s") || 1,
        vol_m3: t.flama.llamarada ? noNeg(t.flama.llamarada.volumen_L, "termico.flama.llamarada.volumen_L") * 1e-3 : 0, lie: t.flama.llamarada ? noNeg(t.flama.llamarada.limite_inferior, "termico.flama.llamarada.limite_inferior") : 0, lse: t.flama.llamarada ? noNeg(t.flama.llamarada.limite_superior, "termico.flama.llamarada.limite_superior") : 0 },
      // trabajo del paso: todo reservado aquí
      A: f64(N * N), b: f64(N), x: f64(N), T: f64(N), C: f64(N), Gr: f64(N), Gi: f64(N), src: f64(N), act: new Uint8Array(N), fijo: new Uint8Array(N), teb: f64(N), md: f64(N * NS), xs: f64(NS), ord: new Int32Array(N),
      cuAire: i32(N), cuRad: i32(N), cuFuente: i32(N), cuFlama: /** @type {Map<number, number>} */ (new Map()), cuPar: i32(N * N), cuInt: i32(N), cuSeco: i32(N),
      cuVapE: i32(N), cuVapM: i32(N * NS), cuResE: i32(N), cuResM: i32(N * NS), cuDis: i32(N * NS), cuCri: i32(N * NS), cuFun: i32(N), cuCon: i32(N), cuDerH: i32(N), Gh: f64(N), hielo: f64(N), conHielo: new Uint8Array(N), lado: f64(N), cuPonE: i32(N), cuPonM: i32(N * NS * 3), cuDerE: i32(N), cuDerM: i32(N * NS * 2),
      cuVerE: /** @type {Map<number, number>} */ (new Map()), cuVerM: /** @type {Map<number, number>} */ (new Map()),
    };
    for (let s = 0; s < NS; s++) {
      const id = SUST[s], d = (/** @type {string} */ p) => ctx.datoSi("sustancias", id, p), o = (/** @type {string} */ p) => { const v = d(p); return v === null ? NaN : v; };
      m.cl[s] = o("c_liquido"); m.cs[s] = o("c_solido"); m.cv[s] = d("c_vapor") === null ? m.cl[s] : o("c_vapor"); m.Lv[s] = o("calor_vaporizacion"); m.Tn[s] = o("ebullicion_normal_K");
      m.Mm[s] = o("masa_molar_kg_mol"); m.iones[s] = d("iones") === null ? 1 : o("iones"); m.rho[s] = o("densidad_kg_m3");
      m.volatil[s] = fin(m.cl[s]) && fin(m.Lv[s]) ? 1 : 0; m.soluto[s] = d("solubilidad_g_100g") ? 1 : 0;
      const aE = d("antoine_ebullicion") || d("antoine"), aV = d("antoine") || d("antoine_ebullicion");
      for (let k = 0; k < 3; k++) { m.antE[s * 3 + k] = aE ? aE[k] : NaN; m.antV[s * 3 + k] = aV ? aV[k] : NaN; }
      m.sol.push(d("solubilidad_g_100g") || []);
    }
    // hielo: el dato es del agua; la calibración puede faltar (entonces no se puede poner hielo)
    const lf = ctx.datoSi("sustancias", "agua", "calor_fusion"), rh = ctx.datoSi("sustancias", "agua", "densidad_solido_kg_m3");
    m.Lf = lf === null ? 0 : lf; m.rhoH = rh === null ? NaN : rh;
    m.hie = t.hielo && lf !== null && rh !== null ? { quieto: noNeg(t.hielo.quieto_W_m2K, "termico.hielo.quieto_W_m2K"), agitado: noNeg(t.hielo.agitado_W_m2K, "termico.hielo.agitado_W_m2K"), trozo: noNeg(t.hielo.trozo_cm, "termico.hielo.trozo_cm") } : null;
    const hAire = noNeg(t.h_aire_W_m2K, "termico.h_aire_W_m2K"), emis = noNeg(t.emisividad, "termico.emisividad");
    for (let i = 0; i < N; i++) {
      const x = ents[i], p = x.props;
      if (x.clase === "flama") { m.tipo[i] = 3; m.flamas.push(i); continue; }
      if (x.deposito) { m.tipo[i] = 9; continue; }
      if (x.clase === "contenido") {
        const c = ents[x.de].props; m.tipo[i] = 1; m.de[i] = x.de; m.cont[x.de] = i;
        m.Asup[i] = noNeg(c.area_superficie_cm2 ?? 0, `${ents[x.de].id}.area_superficie_cm2`) * 1e-4;
        m.Amoj[i] = noNeg(c.area_mojada_cm2, `${ents[x.de].id}.area_mojada_cm2 (el área de líquido que toca el recipiente)`) * 1e-4;
        m.lado[i] = (c.trozo_hielo_cm === undefined ? (m.hie ? m.hie.trozo : 0) : noNeg(c.trozo_hielo_cm, `${ents[x.de].id}.trozo_hielo_cm`)) * 1e-2;
        m.Ga[i] = hAire * m.Asup[i]; m.eA[i] = emis * m.Asup[i];
      } else {
        if (typeof p.material !== "string") throw new Error(`Ollin: «${x.id}» no dice de qué material es`);
        const c = ctx.dato("materiales", p.material, "calor_especifico"), masa = noNeg(p.masa_g, `${x.id}.masa_g`) * 1e-3, area = noNeg(p.area_aire_cm2, `${x.id}.area_aire_cm2`) * 1e-4;
        if (!(masa > 0)) throw new Error(`Ollin: «${x.id}» necesita masa_g mayor que cero`);
        m.Cf[i] = masa * c; m.Ga[i] = (p.h_aire_W_m2K === undefined ? hAire : noNeg(p.h_aire_W_m2K, `${x.id}.h_aire_W_m2K`)) * area;
        m.eA[i] = (p.emisividad === undefined ? emis : noNeg(p.emisividad, `${x.id}.emisividad`)) * area;
        if (p.alambre !== undefined) {
          const a = (/** @type {string} */ prop) => noNeg(ctx.dato("alambres", p.alambre, prop), `alambres.${p.alambre}.${prop}`);
          const tc = a("tau_calentar_s"), te = a("tau_enfriar_s"); if (!(tc > 0) || !(te > 0)) throw new Error(`Ollin: los tiempos del alambre «${p.alambre}» deben ser mayores que cero`);
          m.tauCal[i] = tc; m.TmaxK[i] = T_REF + a("maximo_en_flama_C"); m.rojoK[i] = T_REF + a("rojo_C"); m.histRojo[i] = a("histeresis_rojo_C"); m.brillaK[i] = T_REF + a("deja_de_brillar_C");
          m.Ga[i] = m.Cf[i] / te; m.eA[i] = 0;                                  // aire y radiación van juntos en τ enfriar
        }
        if (p.boca_angosta) {
          m.angosta[i] = 1;
          if (!m.viol) { const v = ctx.cal("termico.ebullicion_violenta"); m.viol = { margen: noNeg(v.margen_C, "termico.ebullicion_violenta.margen_C"), hist: noNeg(v.histeresis_C, "termico.ebullicion_violenta.histeresis_C"), agita: noNeg(v.agitacion_min, "termico.ebullicion_violenta.agitacion_min") }; }
        }
      }
      m.cuAire[i] = ctx.cuenta("energia", i, 0, m.iAmb, 0, "al aire"); m.cuRad[i] = ctx.cuenta("energia", i, 0, m.iAmb, 0, "radiación");
      m.cuFuente[i] = ctx.cuenta("energia", m.iFue, 0, i, 0, "fuente de calor");
    }
    for (const f of m.flamas) for (let i = 0; i < N; i++) if (m.tipo[i] === 0) m.cuFlama.set(f * N + i, ctx.cuenta("energia", f, 0, i, 0, "flama"));
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (m.tipo[i] <= 1 && m.tipo[j] <= 1) m.cuPar[i * N + j] = ctx.cuenta("energia", i, 0, j, 0, "contacto");
    for (let i = 0; i < N; i++) {
      if (m.tipo[i] !== 1) continue;
      const r = m.de[i];
      m.cuInt[i] = ctx.cuenta("energia", r, 0, i, 0, "pared del recipiente"); m.cuSeco[i] = ctx.cuenta("energia", i, 0, r, 0, "se secó");
      m.cuVapE[i] = ctx.cuenta("energia", i, 0, m.iAmb, 0, "vapor"); m.cuResE[i] = ctx.cuenta("energia", i, 0, m.iAmb, 0, "residuo al secarse");
      m.cuPonE[i] = ctx.cuenta("energia", m.iEst, 0, i, 0, "poner");
      for (let s = 0; s < NS; s++) {
        const L = `masa:${SUST[s]}`;
        m.cuVapM[i * NS + s] = ctx.cuenta(L, i, LIQ, m.iAmb, LIQ, "vapor"); m.cuResM[i * NS + s] = ctx.cuenta(L, i, LIQ, m.iAmb, LIQ, "residuo al secarse");
        m.cuDis[i * NS + s] = ctx.cuenta(L, i, SOL, i, DIS, "disolver"); m.cuCri[i * NS + s] = ctx.cuenta(L, i, DIS, i, SOL, "cristalizar");
        for (let p = 0; p < 3; p++) m.cuPonM[(i * NS + s) * 3 + p] = ctx.cuenta(L, m.iEst, p, i, p, "poner");
      }
      m.cuFun[i] = ctx.cuenta(`masa:${SUST[AGUA]}`, i, SOL, i, LIQ, "fundir"); m.cuCon[i] = ctx.cuenta(`masa:${SUST[AGUA]}`, i, LIQ, i, SOL, "congelar"); m.cuDerH[i] = ctx.cuenta(`masa:${SUST[AGUA]}`, i, SOL, m.iAmb, SOL, "derramar");
      m.cuDerE[i] = ctx.cuenta("energia", i, 0, m.iAmb, 0, "derramar");
      for (let s = 0; s < NS; s++) for (let p = 0; p < 2; p++) m.cuDerM[(i * NS + s) * 2 + p] = ctx.cuenta(`masa:${SUST[s]}`, i, p, m.iAmb, p, "derramar");
      for (let j = 0; j < N; j++) if (j !== i && ents[j].clase === "contenido") {
        m.cuVerE.set(i * N + j, ctx.cuenta("energia", i, 0, j, 0, "verter"));
        for (let s = 0; s < NS; s++) for (let p = 0; p < 2; p++) m.cuVerM.set(((i * N + j) * NS + s) * 2 + p, ctx.cuenta(`masa:${SUST[s]}`, i, p, j, p, "verter"));
      }
    }
    m.xK = ctx.extras(KMAX * 3); m.xAmb = ctx.extras(4);
    for (const k of Object.keys(termico.campos || {})) m["o_" + k] = ctx.campo(k);
    m.evs = {}; for (const k of ["hierve", "deja_de_hervir", "se_seca", "casi_seco", "cristaliza", "se_satura", "caliente", "se_enfria", "se_enciende", "se_apaga", "llamarada", "peligro_aviso", "peligro_rojo", "peligro_pasa", "alambre_rojo", "alambre_deja_el_rojo", "ebullicion_violenta", "ebullicion_violenta_pasa", "se_funde"]) m.evs[k] = ctx.evento(k);
  },

  iniciar(ctx, e) {
    const m = ctx.mio, N = m.N, a = ctx.cal("ambiente");
    for (const k of Object.keys(termico.campos || {})) m["o_" + k] = ctx.oCam + m["o_" + k] * N;
    m.casE = ctx.casilla("energia", 0); m.casM = new Int32Array(NS * 3);
    for (let s = 0; s < NS; s++) for (let p = 0; p < 3; p++) m.casM[s * 3 + p] = ctx.casilla(`masa:${SUST[s]}`, p);
    m.xK += ctx.oExt; m.xAmb += ctx.oExt;
    const Ta = T_REF + num(a.temperatura_C, "ambiente.temperatura_C");
    e[m.xAmb] = Ta; e[m.xAmb + 1] = presionAmbiente(a); e[m.xAmb + 2] = humedad(a.humedad); e[m.xAmb + 3] = a.corriente === undefined ? 0 : noNeg(a.corriente, "ambiente.corriente");
    for (let k = 0; k < m.KMAX; k++) { e[m.xK + k * 3] = -1; e[m.xK + k * 3 + 1] = -1; }
    for (let i = 0; i < N; i++) {
      e[m.o_temperatura_K + i] = Ta;
      if (m.tipo[i] !== 0) continue;
      const p = ctx.entidades[i].props, T0 = p.temperatura_C === undefined ? Ta : T_REF + num(p.temperatura_C, `${ctx.entidades[i].id}.temperatura_C`);
      e[m.casE + i] = m.Cf[i] * (T0 - T_REF); e[m.o_temperatura_K + i] = T0;      // la entalpía inicial del cuerpo: es el punto de partida de su libro
    }
    e[m.o_mano_K + m.iMano] = Ta;
  },

  derivar(ctx, e) { const m = ctx.mio; derivarTodo(ctx, e); repartirFlamas(m, e); },

  paso(ctx, e, dt) {
    const m = ctx.mio, N = m.N, cq = ctx.colaCu, qq = ctx.colaQ, mat = ctx.mat, idt = 1 / dt, oCuar = ctx.oCuar;
    const { A, b, x, T, C, Gr, Gi, src, act, fijo, teb, md, tipo, de, casE, casM, Cf, Ga, eA, Gw, Gf, Gh, hielo, conHielo } = m;
    const Ta = e[m.xAmb], P = e[m.xAmb + 1], hum = e[m.xAmb + 2], corr = 1 + e[m.xAmb + 3];
    let nq = 0;
    // 1. capacidad y temperatura de cada nodo, derivadas de su entalpía y de lo que contiene
    for (let i = 0; i < N; i++) {
      act[i] = 0; Gr[i] = 0; Gi[i] = 0; src[i] = 0; Gw[i] = 0; Gf[i] = 0; Gh[i] = 0; hielo[i] = 0;
      if (tipo[i] > 1 || e[oCuar + i]) continue;
      let c = Cf[i], mliq = 0;
      if (tipo[i] === 1) {
        if (e[oCuar + de[i]]) continue;
        c = 0;
        for (let s = 0; s < NS; s++) { const ml = e[casM[s * 3] + i]; md[i * NS + s] = 0; if (ml > 0) { c += ml * m.cl[s]; mliq += ml; } const ms = e[casM[s * 3 + 1] + i] + e[casM[s * 3 + 2] + i]; if (ms > 0 && s !== AGUA) c += ms * m.cs[s]; }
        const mh = e[casM[AGUA * 3 + SOL] + i];
        if (mh > 0) {                                                           // con hielo: no se cuenta en C mientras haya agua sobre 0 °C (él está a 0 °C)
          hielo[i] = mh; conHielo[i] = hieloCuenta(m, e, i, mliq) ? 1 : 0; e[m.o_hirviendo + i] = 0;
          if (conHielo[i]) c += mh * m.cs[AGUA]; else Gh[i] = pasoAlHielo(m, e, i, mh, mliq);
        }
      }
      C[i] = c;
      if (c !== c) { e[m.o_temperatura_K + i] = c; continue; }                 // dato roto: el invariante lo atrapa
      if (!(c > NADA_J_K)) {                                                           // contenido vacío: no es un nodo
        e[m.o_hirviendo + i] = 0; e[m.o_racha + i] = 0; e[m.o_vapor_kg_s + i] = 0;
        if (tipo[i] === 1 && e[m.o_hierve + i]) { e[m.o_hierve + i] = 0; ctx.emitir(m.evs.deja_de_hervir, de[i], 0); }
        continue;
      }
      const t = T_REF + (hielo[i] > 0 ? e[casE + i] + hielo[i] * m.Lf : e[casE + i]) / c;
      T[i] = t; act[i] = 1;
      Gr[i] = SIGMA * eA[i] * (t * t + Ta * Ta) * (t + Ta);                     // radiación siempre encendida, linealizada
      src[i] = e[m.o_potencia_W + i] + e[m.o_flama_W + i];
      Gw[i] = Ga[i];
      // alambre delgado: en la flama azul va hacia su máximo con τ calentar; fuera, al ambiente con τ enfriar
      if (m.tauCal[i] > 0) { const cf = e[m.o_cerca_azul + i]; Gw[i] = (1 - cf) * Ga[i]; Gf[i] = cf * c / m.tauCal[i]; }
      if (tipo[i] !== 1) continue;
      Gi[i] = (mliq > M_MIN ? m.hPel : m.hSeco) * m.Amoj[i];                    // pared del recipiente ↔ contenido
      if (!(mliq > M_MIN)) { e[m.o_hirviendo + i] = 0; teb[i] = 0; continue; }
      teb[i] = ebullicion(ctx, m, e, i, P);                                     // deja en m.xs la fracción molar de cada líquido
      e[m.o_ebullicion_K + i] = teb[i];
      if (!e[m.o_hirviendo + i] && m.ke > 0 && m.Asup[i] > 0) {                 // evaporación de la superficie, sin hervir (§2.4)
        for (let s = 0; s < NS; s++) {
          if (!(m.xs[s] > 0)) continue;
          mat[0] = LN10 * (m.antV[s * 3] - m.antV[s * 3 + 1] / (t + m.antV[s * 3 + 2])); ctx.expEn(mat, 0); let dp = m.xs[s] * mat[0];
          if (s === 0 && hum > 0) { mat[0] = LN10 * (m.antV[0] - m.antV[1] / (Ta + m.antV[2])); ctx.expEn(mat, 0); dp -= hum * mat[0]; }
          if (dp > 0) { const g = m.ke * m.Asup[i] * dp * 1e5 * corr; md[i * NS + s] = g; src[i] -= g * (m.Lv[s] + (m.cl[s] - m.cv[s]) * (m.Tn[s] - t)); }
        }
      }
    }
    // 2. red completa, Euler implícito. Lo que hierve entra fijo en su T_eb; si otro llega a T_eb, se fija y se repite
    for (let pase = 0; pase < 3; pase++) {
      A.fill(0);
      for (let i = 0; i < N; i++) {
        fijo[i] = !act[i] || e[m.o_hirviendo + i] ? 1 : 0;
        if (fijo[i]) { A[i * N + i] = 1; b[i] = act[i] ? teb[i] : 0; }
        else { const g = Gw[i] + Gr[i]; A[i * N + i] = C[i] * idt + g + Gf[i] + Gh[i]; b[i] = C[i] * idt * T[i] + g * Ta + src[i] + Gf[i] * m.TmaxK[i] + Gh[i] * T_REF; }
      }
      for (let i = 0; i < N; i++) { const g = Gi[i]; if (g > 0 && act[i] && act[de[i]]) enlazar(A, b, fijo, teb, N, de[i], i, g); }
      for (let k = 0; k < m.KMAX; k++) {
        const g = e[m.xK + k * 3 + 2]; if (!(g > 0)) continue;
        const p = e[m.xK + k * 3], q = e[m.xK + k * 3 + 1]; if (p < 0 || !act[p] || !act[q]) continue;
        enlazar(A, b, fijo, teb, N, p, q, g);
      }
      for (let j = 0; j < N; j++) {                              // Cholesky: A = L Lᵀ (triángulo inferior)
        const jn = j * N; let d = A[jn + j];
        for (let k = 0; k < j; k++) { const l = A[jn + k]; d -= l * l; }
        d = Math.sqrt(d); A[jn + j] = d; const inv = 1 / d;
        for (let i = j + 1; i < N; i++) { const im = i * N; let s = A[im + j]; if (s === 0 && j === 0) continue; for (let k = 0; k < j; k++) s -= A[im + k] * A[jn + k]; A[im + j] = s * inv; }
      }
      for (let i = 0; i < N; i++) { const im = i * N; let s = b[i]; for (let k = 0; k < i; k++) s -= A[im + k] * x[k]; x[i] = s / A[im + i]; }
      for (let i = N - 1; i >= 0; i--) { let s = x[i]; for (let k = i + 1; k < N; k++) s -= A[k * N + i] * x[k]; x[i] = s / A[i * N + i]; }
      let cambio = false;
      for (let i = 0; i < N; i++) if (tipo[i] === 1 && act[i] && !fijo[i] && !(hielo[i] > 0) && teb[i] > 0 && x[i] > teb[i]) {
        e[m.o_hirviendo + i] = 1; cambio = true;
        for (let s = 0; s < NS; s++) if (md[i * NS + s] > 0) { src[i] += md[i * NS + s] * (m.Lv[s] + (m.cl[s] - m.cv[s]) * (m.Tn[s] - T[i])); md[i * NS + s] = 0; }
      }
      if (!cambio) break;
    }
    // 3. asientos: cada flujo sale de la temperatura NUEVA y pasa por el libro
    for (let i = 0; i < N; i++) { const g = Gi[i]; if (g > 0 && act[i] && act[de[i]]) { cq[nq] = m.cuInt[i]; qq[nq++] = g * (x[de[i]] - x[i]) * dt; } }
    for (let k = 0; k < m.KMAX; k++) {
      const g = e[m.xK + k * 3 + 2]; if (!(g > 0)) continue;
      const p = e[m.xK + k * 3], q = e[m.xK + k * 3 + 1]; if (p < 0 || !act[p] || !act[q]) continue;
      cq[nq] = m.cuPar[p * N + q]; qq[nq++] = g * (x[p] - x[q]) * dt;
    }
    for (let i = 0; i < N; i++) {
      if (!act[i]) continue;
      const d = x[i] - Ta;
      if (Gw[i] !== 0) { cq[nq] = m.cuAire[i]; qq[nq++] = Gw[i] * d * dt; }
      if (Gf[i] !== 0) { cq[nq] = m.cuFlama.get(e[m.o_flama_de + i] * N + i); qq[nq++] = Gf[i] * (m.TmaxK[i] - x[i]) * dt; }
      if (Gr[i] !== 0) { cq[nq] = m.cuRad[i]; qq[nq++] = Gr[i] * d * dt; }
      const p = e[m.o_potencia_W + i]; if (p !== 0) { cq[nq] = m.cuFuente[i]; qq[nq++] = p * dt; }
      const f = e[m.o_flama_W + i]; if (f !== 0) { cq[nq] = m.cuFlama.get(e[m.o_flama_de + i] * N + i); qq[nq++] = f * dt; }
    }
    ctx.nCola[0] = nq; ctx.asentar(); nq = 0;
    // 4. vapor: lo que sobra de entalpía en el que hierve, o la evaporación de superficie. Las cuentas locales (ml, h)
    // llevan la misma resta que harán las casillas al asentar
    for (let i = 0; i < N; i++) {
      if (tipo[i] !== 1 || !act[i]) continue;
      if (hielo[i] > 0) fundir(ctx, m, e, i, x[i], dt);
      let h = e[casE + i], mliq = 0, vapor = 0;
      for (let s = 0; s < NS; s++) mliq += e[casM[s * 3] + i];
      if (mliq > M_MIN) {
        if (e[m.o_hirviendo + i]) {
          const dT = teb[i] - T_REF, exceso = h - C[i] * dT;
          if (exceso > 0) {
            // se reparte entre los líquidos según su presión parcial (un solo líquido: todo para él)
            let peso = 0, Lmix = 0;
            for (let s = 0; s < NS; s++) { m.xs[s] = 0; const ml = e[casM[s * 3] + i]; if (!(ml > 0)) continue; mat[0] = LN10 * (m.antE[s * 3] - m.antE[s * 3 + 1] / (teb[i] + m.antE[s * 3 + 2])); ctx.expEn(mat, 0); const w = ml * mat[0]; m.xs[s] = w; peso += w; }
            for (let s = 0; s < NS; s++) if (m.xs[s] > 0) { m.xs[s] /= peso; Lmix += m.xs[s] * (m.Lv[s] + (m.cl[s] - m.cv[s]) * (m.Tn[s] - teb[i])); }
            const dmT = exceso / Lmix;
            for (let s = 0; s < NS; s++) {
              if (!(m.xs[s] > 0)) continue;
              let dm = dmT * m.xs[s]; const ml = e[casM[s * 3] + i]; if (dm > ml) dm = ml;
              const qe = dm * (m.cl[s] * dT + m.Lv[s] + (m.cl[s] - m.cv[s]) * (m.Tn[s] - teb[i]));
              cq[nq] = m.cuVapM[i * NS + s]; qq[nq++] = dm; cq[nq] = m.cuVapE[i]; qq[nq++] = qe; h -= qe; mliq -= dm; vapor += dm;
            }
          } else e[m.o_hirviendo + i] = 0;
        } else {
          for (let s = 0; s < NS; s++) {
            let dm = md[i * NS + s] * dt; if (!(dm > 0)) continue;
            const ml = e[casM[s * 3] + i]; if (dm > ml) dm = ml;
            const qe = dm * (m.cl[s] * (T[i] - T_REF) + m.Lv[s] + (m.cl[s] - m.cv[s]) * (m.Tn[s] - T[i]));
            cq[nq] = m.cuVapM[i * NS + s]; qq[nq++] = dm; cq[nq] = m.cuVapE[i]; qq[nq++] = qe; h -= qe; mliq -= dm; vapor += dm;
          }
        }
      }
      e[m.o_vapor_kg_s + i] = vapor * idt;
      ctx.nCola[0] = nq; ctx.asentar(); nq = 0;
      // casi seco: el residuo sale con su asiento, lo disuelto queda como costra y, si no queda nada, la entalpía pasa al recipiente
      let liq = 0; for (let s = 0; s < NS; s++) liq += e[casM[s * 3] + i];
      if (liq < M_MIN && !e[m.o_seco + i] && !(e[casM[AGUA * 3 + SOL] + i] > 0)) {
        if (liq > 0) {
          const c = capacidad(m, e, i);
          const tl = T_REF + e[casE + i] / c;
          for (let s = 0; s < NS; s++) { const ml = e[casM[s * 3] + i]; if (ml > 0) { cq[nq] = m.cuResM[i * NS + s]; qq[nq++] = ml; cq[nq] = m.cuResE[i]; qq[nq++] = ml * m.cl[s] * (tl - T_REF); } }
        }
        let solidos = 0;
        for (let s = 0; s < NS; s++) { const d = e[casM[s * 3 + 1] + i]; if (d > 0) { cq[nq] = m.cuCri[i * NS + s]; qq[nq++] = d; } solidos += d + e[casM[s * 3 + 2] + i]; }
        ctx.nCola[0] = nq; ctx.asentar(); nq = 0;
        if (!(solidos > 0)) ctx.mover(m.cuSeco[i], e[casE + i]);
        e[m.o_hirviendo + i] = 0; e[m.o_seco + i] = 1; e[m.o_saturado + i] = 0; ctx.emitir(m.evs.se_seca, de[i], 0);
      } else if (liq >= M_MIN) {
        e[m.o_seco + i] = 0;
        // 5. disolver y cristalizar (§2.5): el máximo sale de la solubilidad a la temperatura del contenido, por 100 g de agua
        const agua = e[casM[0] + i];
        if (agua > M_MIN) {
          const c = capacidad(m, e, i);
          const tC = sensible(m, e, i) / c; let sat = 0, cris = 0;
          for (let s = 0; s < NS; s++) {
            if (!m.soluto[s]) continue;
            const dis = e[casM[s * 3 + 1] + i], sol = e[casM[s * 3 + 2] + i]; if (!(dis > 0) && !(sol > 0)) continue;
            const max = solubilidad(m.sol[s], tC) * agua / 100;
            if (dis > max) { ctx.mover(m.cuCri[i * NS + s], dis - max); sat = 1; }
            else if (sol > 0 && (m.dis || m.kd > 0)) { let d = (m.dis ? m.dis.quieta + (m.dis.revuelta - m.dis.quieta) * e[m.o_agitacion + i] : m.kd * (1 + e[m.o_agitacion + i])) * (1 - dis / max) * sol * dt; if (d > max - dis) d = max - dis; if (d > 0) ctx.mover(m.cuDis[i * NS + s], d); if (dis + d >= max * 0.999999999) sat = 1; }
            else if (dis >= max * (e[m.o_saturado + i] ? 0.98 : 0.999999999)) sat = 1;
            if (e[casM[s * 3 + 2] + i] > 0 && dis >= max * 0.98) cris = 1;
          }
          if (sat && !e[m.o_saturado + i]) { e[m.o_saturado + i] = 1; ctx.emitir(m.evs.se_satura, de[i], 0); } else if (!sat) e[m.o_saturado + i] = 0;
          if (cris && !e[m.o_cristales + i]) { e[m.o_cristales + i] = 1; ctx.emitir(m.evs.cristaliza, de[i], 0); } else if (!cris) e[m.o_cristales + i] = 0;
        }
      } else {      // ya estaba seco y le pusieron algo «disuelto»: sin líquido no hay en qué, queda sólido (reporte de C)
        for (let s = 0; s < NS; s++) { const d = e[casM[s * 3 + 1] + i]; if (d > 0) ctx.mover(m.cuCri[i * NS + s], d); }
      }
      // eventos de umbral con histéresis: 4 pasos seguidos para «hierve», 20 para «deja de hervir» (§4.3)
      const r = e[m.o_racha + i];
      if (e[m.o_hirviendo + i]) { const q = r > 0 ? r + 1 : 1; e[m.o_racha + i] = q; if (!e[m.o_hierve + i] && q >= 4) { e[m.o_hierve + i] = 1; ctx.emitir(m.evs.hierve, de[i], 0); } }
      else { const q = r < 0 ? r - 1 : -1; e[m.o_racha + i] = q; if (e[m.o_hierve + i] && q <= -20) { e[m.o_hierve + i] = 0; ctx.emitir(m.evs.deja_de_hervir, de[i], 0); } }
      let vol = 0; for (let s = 0; s < NS; s++) { const ml = e[casM[s * 3] + i]; if (ml > 0) vol += ml / m.rho[s]; }
      if (hielo[i] > 0) vol += e[casM[AGUA * 3 + SOL] + i] / m.rho[AGUA];          // el hielo también cuenta: no está «casi seco»
      vol *= 1e6; const cs = e[m.o_casi_seco + i];
      if (vol > m.casi.sale) e[m.o_casi_seco + i] = 1;                          // armado: ya hubo suficiente líquido
      else if (cs === 1 && vol < m.casi.entra && vol > 0) { e[m.o_casi_seco + i] = 2; ctx.emitir(m.evs.casi_seco, de[i], 0); }
      else if (vol === 0 && cs !== 0) e[m.o_casi_seco + i] = 0;
    }
    // 6. la temperatura que se lee es siempre la derivada de la entalpía confirmada; «caliente» y la mano salen de ella
    derivarTodo(ctx, e);
    // la flama que sopla (demasiado aire con mucho gas) está despegada de la boca: dura sopla_apaga_s y se apaga sola,
    // con el gas saliendo (ese gas ya se junta abajo, como gas suelto)
    for (let i = 0; i < N; i++) {
      if (tipo[i] !== 3 || e[oCuar + i]) continue;
      if (e[m.o_tipo_flama + i] !== 4) { e[m.o_sopla_s + i] = 0; continue; }
      e[m.o_sopla_s + i] += dt;
      if (e[m.o_sopla_s + i] >= m.fl.sopla_apaga_s - 1e-9) {
        e[m.o_tipo_flama + i] = 0; e[m.o_encendida + i] = 0; e[m.o_util_W + i] = 0; e[m.o_sopla_s + i] = 0;
        ctx.emitir(m.evs.se_apaga, i, 4); repartirFlamas(m, e);
      }
    }
    // gas por la boca de cada quemador (docs/motor.md §2.1): gasto = gasto_max × llave / llave_max. Lo que no arde (sin
    // flama, o la flama que sopla y se apaga) se junta cerca de la boca y se dispersa con τ; implícito, estable con Δt grande
    if (m.gas) for (let i = 0; i < N; i++) {
      if (tipo[i] !== 3 || e[oCuar + i]) continue;
      const lv = e[m.o_llave + i] / m.fl.llave_max_grados, g = m.gas.max * (lv > 1 ? 1 : lv > 0 ? lv : 0), tf = e[m.o_tipo_flama + i];
      const arde = e[m.o_encendida + i] === 1 && tf >= 1 && tf <= 4;                // la que sopla todavía quema su gas
      e[m.o_gas_g_s + i] = g;
      e[m.o_gas_suelto_g + i] = (e[m.o_gas_suelto_g + i] + (arde ? 0 : g * dt)) / (1 + dt / m.gas.tau);
    }
    for (let i = 0; i < N; i++) {
      if (tipo[i] !== 0 || e[oCuar + i]) continue;
      const tC = e[m.o_temperatura_K + i] - T_REF;
      if (!e[m.o_caliente + i]) { if (tC > m.cal.entra) { e[m.o_caliente + i] = 1; ctx.emitir(m.evs.caliente, i, tC); } }
      else if (tC < m.cal.sale) { e[m.o_caliente + i] = 0; ctx.emitir(m.evs.se_enfria, i, tC); }
      if (m.rojoK[i] > 0) {                                                     // bandera del alambre al rojo, con histéresis
        const t = e[m.o_temperatura_K + i];
        if (!e[m.o_rojo + i]) { if (t >= m.rojoK[i]) { e[m.o_rojo + i] = 1; ctx.emitir(m.evs.alambre_rojo, i, tC); } }
        else if (t < m.rojoK[i] - m.histRojo[i]) { e[m.o_rojo + i] = 0; ctx.emitir(m.evs.alambre_deja_el_rojo, i, tC); }
      }
      const c = m.cont[i];
      if (c >= 0 && m.angosta[i]) {                                             // aviso de ebullición violenta (el riesgo, no la proyección)
        const antes = e[m.o_riesgo_violenta + c], tl = e[m.o_temperatura_K + c], te = e[m.o_ebullicion_K + c];
        const hay = !e[m.o_seco + c] && !e[oCuar + c] && te > 0 && e[m.o_flama_W + i] > 0 && e[m.o_agitacion + c] < m.viol.agita && tl >= te - m.viol.margen - (antes ? m.viol.hist : 0) ? 1 : 0;
        if (hay !== antes) { e[m.o_riesgo_violenta + c] = hay; ctx.emitir(hay ? m.evs.ebullicion_violenta : m.evs.ebullicion_violenta_pasa, i, tl - T_REF); }
      }
    }
    peligro(ctx, e);
  },

  // lo que se ve (§4): unidades de laboratorio, dichas en el nombre
  vista(ctx, e, i, o) {
    const m = ctx.mio, t = m.tipo[i];
    if (t === 0) {
      o.temperatura_C = e[m.o_temperatura_K + i] - T_REF; o.caliente = e[m.o_caliente + i] === 1; o.cercania_flama = e[m.o_cercania + i];
      o.calor_de_flama_W = e[m.o_flama_W + i]; o.hollin_mg = null; o.daño = "ninguno";                   // hollín y daño: todavía no se simulan
      if (m.rojoK[i] > 0) { o.alambre_rojo = e[m.o_rojo + i] === 1; o.brilla = e[m.o_temperatura_K + i] >= m.brillaK[i]; o.en_flama_azul = e[m.o_cerca_azul + i]; }
      const c = m.cont[i];
      if (c >= 0 && m.angosta[i]) o.riesgo_ebullicion_violenta = e[m.o_riesgo_violenta + c] === 1;
      if (c >= 0) {
        let liq = 0, vol = 0, cris = 0;
        o.disuelto_g = o.disuelto_g || {}; o.solido_g = o.solido_g || {}; o.liquidos_g = o.liquidos_g || {};
        for (let s = 0; s < NS; s++) {
          const ml = e[m.casM[s * 3] + c], d = e[m.casM[s * 3 + 1] + c], so = e[m.casM[s * 3 + 2] + c];
          liq += ml; if (ml > 0) vol += ml / m.rho[s];
          if (m.volatil[s]) o.liquidos_g[SUST[s]] = ml * 1e3; else { o.disuelto_g[SUST[s]] = d * 1e3; o.solido_g[SUST[s]] = so * 1e3; if (m.soluto[s]) cris += so; }
        }
        o.liquido_g = liq * 1e3; o.liquido_mL = vol * 1e6; o.agua_g = e[m.casM[0] + c] * 1e3; o.cristales_g = cris * 1e3;
        // hielo: flota y desplaza su propio peso de agua, por eso el nivel no cambia cuando se funde
        const mh = e[m.casM[AGUA * 3 + SOL] + c]; o.hielo_g = mh * 1e3; o.nivel_mL = (vol + (mh > 0 ? mh / m.rho[AGUA] : 0)) * 1e6;
        o.temperatura_liquido_C = e[m.o_temperatura_K + c] - T_REF; o.ebullicion_C = liq > M_MIN ? e[m.o_ebullicion_K + c] - T_REF : null;
        o.hierve = e[m.o_hierve + c] === 1; o.evapora_g_s = e[m.o_vapor_kg_s + c] * 1e3;
        o.burbujeo = o.hierve && e[m.o_hirviendo + c] ? Math.min(1, o.evapora_g_s / BURBUJEO_G_S) : 0; o.seco = !(liq >= M_MIN); o.saturado = e[m.o_saturado + c] === 1;
        o.casi_seco = e[m.o_casi_seco + c] === 2; o.no_se_simula = e[m.o_mezcla_sin_datos + c] === 1 ? "mezcla de líquidos sin coeficientes con fuente: la ebullición es solo una tendencia" : mh > 0 && hieloConAlgo(m, e, c) ? "hielo con algo disuelto o con alcohol: funde bajo 0 °C y aquí se queda en 0 °C" : null;
      }
    } else if (t === 3) {
      const tf = e[m.o_tipo_flama + i];
      o.tipo_de_flama = TIPOS[tf]; o.color = tf === 1 ? "amarilla" : tf === 2 || tf === 4 ? "azul" : null; o.potencia_W = e[m.o_util_W + i];
      // la que sopla: cuánto le queda antes de apagarse sola (null si no sopla)
      o.se_apaga_en_s = tf === 4 ? Math.max(0, m.fl.sopla_apaga_s - e[m.o_sopla_s + i]) : null;
      o.llave_grados = e[m.o_llave + i]; o.collarin_grados = e[m.o_collarin + i]; o.encendida = e[m.o_encendida + i] === 1;
      // gas (18 dic): lo que sale por la boca y lo que se juntó sin arder. gas_sale 0–1 es el mismo gasto sobre el máximo
      // (para el siseo); gasto_max es de calibración, «verificar» (T8)
      o.gas_g_s = m.gas ? e[m.o_gas_g_s + i] : null; o.gas_sale = m.gas ? e[m.o_gas_g_s + i] / (m.gas.max || 1) : null; o.gas_suelto_g = m.gas ? e[m.o_gas_suelto_g + i] : null;
      const fr = m.gas && m.gas.vol_m3 > 0 ? fraccionGas(m, e, i) : null; o.gas_fraccion = fr; o.gas_inflamable = fr === null ? null : fr >= m.gas.lie;
      o.cono_m = altoCono(m, e, i);                                                                       // null: no es azul, o la calibración no trae «cono»
      o.zona_caliente_C = tf === 2 ? m.zonaAzul_K - T_REF : null;                                         // flama amarilla: «verificar»
    } else if (i === m.iMano) {
      o.temperatura_C = e[m.o_mano_K + i] - T_REF; o.nivel = NIVELES[e[m.o_mano_nivel + i]]; o.causa = e[m.o_mano_causa + i] >= 0 ? ctx.entidades[e[m.o_mano_causa + i]].id : null; o.sostiene = e[m.o_sostiene + i] >= 0 ? ctx.entidades[e[m.o_sostiene + i]].id : null;
    } else if (i === m.iAmb) {
      o.temperatura_C = e[m.xAmb] - T_REF; o.presion_kPa = e[m.xAmb + 1] * 1e-3; o.humedad = e[m.xAmb + 2]; o.corriente = e[m.xAmb + 3]; o.ebullicion_agua_C = ebullicionAgua_K(ctx, e[m.xAmb + 1]) - T_REF;
    }
    return o;
  },

  // nombres planos para el Guíame (§4.2): se crean una vez
  planos(ctx, plano) {
    const m = ctx.mio, N = m.N;
    for (let i = 0; i < N; i++) {
      const id = ctx.entidades[i].id, t = m.tipo[i];
      if (t === 0) {
        plano(`${id}_temperatura`, (e) => e[m.o_temperatura_K + i] - T_REF); plano(`${id}_caliente`, (e) => e[m.o_caliente + i] === 1);
        if (m.rojoK[i] > 0) plano(`${id}_alambre_rojo`, (e) => e[m.o_rojo + i] === 1);
        const c = m.cont[i];
        if (c >= 0 && m.angosta[i]) plano(`${id}_riesgo_ebullicion_violenta`, (e) => e[m.o_riesgo_violenta + c] === 1);
        if (c >= 0) {
          plano(`${id}_hierve`, (e) => e[m.o_hierve + c] === 1);
          plano(`${id}_liquido_g`, (e) => { let s = 0; for (let k = 0; k < NS; k++) s += e[m.casM[k * 3] + c]; return s * 1e3; });
          plano(`${id}_agua_mL`, (e) => e[m.casM[0] + c] / m.rho[0] * 1e6);
          plano(`${id}_hielo_g`, (e) => e[m.casM[AGUA * 3 + SOL] + c] * 1e3);
          plano(`${id}_cristales_g`, (e) => { let s = 0; for (let k = 0; k < NS; k++) if (m.soluto[k]) s += e[m.casM[k * 3 + 2] + c]; return s * 1e3; });
          plano(`${id}_seco`, (e) => { let s = 0; for (let k = 0; k < NS; k++) s += e[m.casM[k * 3] + c]; return !(s >= M_MIN); });
          plano(`${id}_temperatura_liquido`, (e) => e[m.o_temperatura_K + c] - T_REF);
        }
      } else if (t === 3) {
        plano(`${id}_tipo_de_flama`, (e) => TIPOS[e[m.o_tipo_flama + i]]); plano(`${id}_llave`, (e) => e[m.o_llave + i]); plano(`${id}_collarin`, (e) => e[m.o_collarin + i]);
      }
    }
    plano("mano_temperatura", (e) => e[m.o_mano_K + m.iMano] - T_REF); plano("mano_peligro", (e) => NIVELES[e[m.o_mano_nivel + m.iMano]]); plano("mano_causa", (e) => (e[m.o_mano_causa + m.iMano] >= 0 ? ctx.entidades[e[m.o_mano_causa + m.iMano]].id : ""));
    plano("ambiente_temperatura", (e) => e[m.xAmb] - T_REF); plano("ambiente_presion_kPa", (e) => e[m.xAmb + 1] * 1e-3);
    plano("ambiente_ebullicion", (e) => ebullicionAgua_K(ctx, e[m.xAmb + 1]) - T_REF);
  },

  // preguntas que no son de un solo objeto
  consultas: {
    /** Lo que marca la balanza: cuerpo + contenido, en gramos. */
    masa_g(ctx, e, id) {
      const m = ctx.mio, i = ctx.indice(id), c = m.cont[i]; let g = Number(ctx.entidades[i].props.masa_g) || 0;
      if (c >= 0) for (let s = 0; s < NS; s++) for (let p = 0; p < 3; p++) g += e[m.casM[s * 3 + p] + c] * 1e3;
      return g;
    },
    /**
     * Peligro para la mano, sin moverla: la temperatura más alta cerca de un punto (o de lo que se toca).
     * `donde`: [x, y, z] en metros, o el id de un objeto que se toca. Regresa { temperatura_C, nivel, causa }.
     */
    peligroEn(ctx, e, donde, radio_m) {
      const m = ctx.mio, r = radio_m === undefined ? m.pel.radio_m : radio_m; let T = e[m.xAmb], causa = "ambiente";
      if (typeof donde === "string") { const i = ctx.indice(donde); T = e[m.o_temperatura_K + i]; causa = donde; }
      else {
        for (let i = 0; i < m.N; i++) {
          if (m.tipo[i] === 0 && e[m.o_con_pos + i] && !e[ctx.oCuar + i]) { const dx = e[m.o_pos_x + i] - donde[0], dy = e[m.o_pos_y + i] - donde[1], dz = e[m.o_pos_z + i] - donde[2]; if (dx * dx + dy * dy + dz * dz <= r * r && e[m.o_temperatura_K + i] > T) { T = e[m.o_temperatura_K + i]; causa = ctx.entidades[i].id; } }
          if (m.tipo[i] === 3 && e[m.o_tipo_flama + i] >= 1 && e[m.o_tipo_flama + i] <= 2 && cercania(m, e, i, donde[0], donde[1], donde[2]) > 0 && m.zonaAzul_K > T) { T = m.zonaAzul_K; causa = ctx.entidades[i].id; }
        }
      }
      const tC = T - T_REF;
      return { temperatura_C: tC, nivel: tC >= m.pel.rojo_C ? "rojo" : tC >= m.pel.aviso_C ? "aviso" : "ninguno", causa };
    },
    /**
     * Qué hay en un punto de la flama azul. `p`: [x, y, z] en metros, en la misma mesa que la boca del mechero.
     * Regresa { zona, temperatura_C: [mín, máx] | null, prende, honda_m }. honda_m: cuánto falta para la pared; positivo, dentro del cono.
     * temperatura_C es null donde no hay fuente (la pared y la envoltura): no se inventa. Fuera, o con otra flama que la azul: zona «fuera».
     */
    enFlama(ctx, e, id, p) {
      const m = ctx.mio, i = ctx.indice(id); if (m.tipo[i] !== 3) throw new Error(`Ollin: «${id}» no es una flama`);
      const [x, y, z] = [num(p?.[0], "x"), num(p?.[1], "y"), num(p?.[2], "z")], alto = altoCono(m, e, i), fuera = { zona: "fuera", temperatura_C: null, prende: false, honda_m: null };
      if (alto === null || !e[m.o_con_pos + i]) return fuera;
      const dx = x - e[m.o_pos_x + i], dz = z - e[m.o_pos_z + i], r = Math.sqrt(dx * dx + dz * dz), dy = y - e[m.o_pos_y + i], R = m.cono.radio;
      // distancia a la pared inclinada (la recta que va de la orilla de la boca a la punta)
      const honda = (R * (alto - dy) - r * alto) / Math.sqrt(R * R + alto * alto), punta = Math.sqrt(r * r + (dy - alto) * (dy - alto)) <= m.cono.punta;
      if (dy < 0) return fuera;                                        // debajo de la boca: es el tubo
      if (punta) return { zona: "punta", temperatura_C: [datos.flama.azul_punta_C.valor_min, datos.flama.azul_punta_C.valor_max], prende: true, honda_m: honda };
      if (Math.abs(honda) <= m.cono.pared / 2) return { zona: "pared", temperatura_C: null, prende: true, honda_m: honda };
      if (honda > 0) return { zona: "cono", temperatura_C: [datos.flama.azul_cono_C.valor_min, datos.flama.azul_cono_C.valor_max], prende: false, honda_m: honda };
      return r <= m.fl.zona.radio_m && dy <= m.fl.zona.alto_max_m ? { zona: "envoltura", temperatura_C: null, prende: true, honda_m: honda } : { ...fuera, honda_m: honda };
    },
    /** Los umbrales de peligro que usa el motor (para que quien avisa no los repita). */
    umbralesPeligro(ctx) { const p = ctx.mio.pel; return { aviso_C: p.aviso_C, rojo_C: p.rojo_C, histeresis_C: p.histeresis_C, radio_m: p.radio_m }; },
  },

  invariantes(ctx, e, malos) {
    const m = ctx.mio; let k = 0;
    for (let i = 0; i < m.N; i++) { if (m.tipo[i] > 1 || e[ctx.oCuar + i]) continue; const t = e[m.o_temperatura_K + i]; if (!(t >= T_MIN && t <= T_MAX)) { if (!malos[i]) malos[i] = 1; k++; } }
    return k;
  },
  // ¿quién causó la falla? primero los datos de entrada rotos; si no, el que más se salió de rango. Un contenido roto
  // se lleva a su recipiente (salen juntos)
  culpables(ctx, e, malos, out) {
    const m = ctx.mio, N = m.N; let k = 0;
    const dueno = (/** @type {number} */ i) => (m.tipo[i] === 1 ? m.de[i] : i);
    const pon = (/** @type {number} */ i) => { const d = dueno(i); for (let q = 0; q < k; q++) if (out[q] === d) return; out[k++] = d; if (m.cont[d] >= 0 && !e[ctx.oCuar + m.cont[d]]) out[k++] = m.cont[d]; };
    for (let i = 0; i < N; i++) { if (m.tipo[i] > 1 || e[ctx.oCuar + i]) continue; if (!fin(m.Cf[i]) || !fin(e[m.o_potencia_W + i]) || !fin(e[m.o_flama_W + i]) || !fin(e[m.casE + i]) || m.Cf[i] < 0) pon(i); }
    if (k) return k;
    for (let i = 0; i < N; i++) { if (m.tipo[i] !== 1 || e[ctx.oCuar + i]) continue; for (let s = 0; s < NS * 3; s++) { const v = e[m.casM[s] + i]; if (!fin(v) || v < 0) { pon(i); break; } } }
    if (k) return k;
    for (let q = 0; q < m.KMAX; q++) { const g = e[m.xK + q * 3 + 2]; if (!fin(g) || g < 0) { const p = e[m.xK + q * 3]; if (p >= 0 && !e[ctx.oCuar + p]) pon(p); } }
    if (k) return k;
    let peor = -1, cuanto = 0;
    for (let i = 0; i < N; i++) { if (m.tipo[i] > 1 || e[ctx.oCuar + i]) continue; const t = e[m.o_temperatura_K + i]; if (fin(t)) { const d = t < T_MIN ? T_MIN - t : t - T_MAX; if (d > cuanto) { cuanto = d; peor = i; } } else if (peor < 0) peor = i; }
    if (peor >= 0) pon(peor);
    return k;
  },

  // ---------------------------------------------------------------- lo que hace la mano (regla M2)
  acciones: {
    /** … y hielo: M.poner("vaso", { agua_g: 150, hielo_g: 100, hielo_C: 0, temperatura_C: 22 }). hielo_C no pasa de 0.
     * M.poner("capsula", { agua_g, etanol_g, disuelto_g: { sal }, solido_g: { arena }, temperatura_C }) — sale del estante */
    poner: {
      preparar(ctx, id, q = {}) {
        const m = ctx.mio, c = m.cont[ctx.indice(id)]; if (!(c >= 0)) throw new Error(`Ollin: «${id}» no es un recipiente (le falta capacidad_mL)`);
        const v = new Array(3 + NS * 3).fill(0); v[0] = c; v[1] = q.temperatura_C === undefined ? NaN : T_REF + num(q.temperatura_C, "temperatura_C");
        const pon = (/** @type {string} */ sust, /** @type {number} */ parte, /** @type {any} */ g) => {
          const s = SUST.indexOf(sust); if (s < 0) throw new Error(`Ollin: «${sust}» no está en la tabla de sustancias: esta mezcla no se simula`);
          const falta = parte === LIQ ? (!fin(m.cl[s]) ? "c_liquido" : !fin(m.Lv[s]) ? "calor_vaporizacion" : !fin(m.antE[s * 3]) ? "antoine" : !fin(m.rho[s]) ? "densidad_kg_m3" : !fin(m.Mm[s]) ? "masa_molar_kg_mol" : "") : (!fin(m.cs[s]) ? "c_solido" : parte === DIS && !fin(m.Mm[s]) ? "masa_molar_kg_mol" : parte === DIS && !m.soluto[s] ? "solubilidad_g_100g" : "");
          if (falta) throw new Error(`Ollin: falta un dato: ${sust}.${falta} (no se puede poner como ${PARTES[parte]})`);
          if (s === AGUA && parte === SOL) throw new Error("Ollin: el hielo se pone con hielo_g, no con solido_g");
          v[2 + s * 3 + parte] += noNeg(g, `${sust} (g)`) * 1e-3;
        };
        if (q.hielo_g !== undefined) {
          if (!m.hie || !fin(m.cs[AGUA])) throw new Error("Ollin: falta en la calibración o en la tabla lo del hielo (termico.hielo; agua.calor_fusion, densidad_solido_kg_m3, c_solido)");
          if (!(m.lado[c] > 0)) throw new Error("Ollin: el trozo de hielo debe medir más de 0 cm (trozo_hielo_cm)");
          v[2 + AGUA * 3 + SOL] = noNeg(q.hielo_g, "hielo_g") * 1e-3; const hC = q.hielo_C === undefined ? 0 : num(q.hielo_C, "hielo_C");
          if (hC > 0 || hC < T_MIN - T_REF) throw new Error(`Ollin: hielo_C no puede pasar de 0 °C (llegó ${hC})`); v[2 + NS * 3] = hC;
        }
        for (const [k, g] of Object.entries(q)) { if (k === "hielo_g" || k === "hielo_C") continue; if (k.endsWith("_g") && typeof g === "number") pon(k.slice(0, -2), LIQ, g); else if (k !== "temperatura_C" && k !== "disuelto_g" && k !== "solido_g") throw new Error(`Ollin: poner no entiende «${k}»`); }
        for (const [k, g] of Object.entries(q.disuelto_g || {})) pon(k, DIS, g);
        for (const [k, g] of Object.entries(q.solido_g || {})) pon(k, SOL, g);
        return v;
      },
      aplicar(ctx, e, v) {
        const m = ctx.mio, c = v[0], dT = (v[1] === v[1] ? v[1] : e[m.xAmb]) - T_REF; let q = 0;
        for (let s = 0; s < NS; s++) for (let p = 0; p < 3; p++) { const kg = v[2 + s * 3 + p]; if (kg > 0) { ctx.mover(m.cuPonM[(c * NS + s) * 3 + p], kg); q += s === AGUA && p === SOL ? kg * (m.cs[s] * v[2 + NS * 3] - m.Lf) : kg * (p === LIQ ? m.cl[s] : m.cs[s]) * dT; } }
        ctx.mover(m.cuPonE[c], q);
      },
    },
    /** M.verter("vaso", "capsula", { masa_g }) — el líquido y lo disuelto, en proporción; la energía viaja con la masa */
    verter: {
      preparar(ctx, deId, aId, q = {}) {
        const m = ctx.mio, a = m.cont[ctx.indice(deId)], b = m.cont[ctx.indice(aId)];
        if (!(a >= 0) || !(b >= 0) || a === b) throw new Error(`Ollin: verter necesita dos recipientes distintos («${deId}» → «${aId}»)`);
        return [a, b, noNeg(q.masa_g, "masa_g") * 1e-3];
      },
      aplicar(ctx, e, v) {
        const m = ctx.mio, ab = v[0] * m.N + v[1];
        sacar(ctx, e, v[0], v[2], (s, p) => m.cuVerM.get((ab * NS + s) * 2 + p), m.cuVerE.get(ab));
      },
    },
    /** … y con hielo_g, también hielo.
     * M.derramar("tubo", { masa_g }) — líquido y disuelto que salen de la mesa (un brinco, un derrame), con su calor */
    derramar: {
      preparar(ctx, id, q = {}) {
        const c = ctx.mio.cont[ctx.indice(id)]; if (!(c >= 0)) throw new Error(`Ollin: «${id}» no es un recipiente (le falta capacidad_mL)`);
        return [c, noNeg(q.masa_g ?? (q.hielo_g === undefined ? q.masa_g : 0), "masa_g") * 1e-3, q.hielo_g === undefined ? 0 : noNeg(q.hielo_g, "hielo_g") * 1e-3];
      },
      aplicar(ctx, e, v) {
        const m = ctx.mio, a = v[0], mh = e[m.casM[AGUA * 3 + SOL] + a];
        if (v[2] > 0 && mh > 0) {                                               // el hielo se va con su entalpía: −L_f, y lo que esté bajo 0 °C
          const dT = sensible(m, e, a) / capacidad(m, e, a); ctx.mover(m.cuDerH[a], v[2] < mh ? v[2] : mh);
          ctx.mover(m.cuDerE[a], ctx.movido[0] * ((dT < 0 ? m.cs[AGUA] * dT : 0) - m.Lf));
        }
        sacar(ctx, e, a, v[1], (s, p) => m.cuDerM[(a * NS + s) * 2 + p], m.cuDerE[a]);
      },
    },
    /** M.contacto("tela", "capsula", { area_cm2, tipo: "apoyado" | "pinza" }) o { conductancia_W_K } */
    contacto: {
      preparar(ctx, aId, bId, q = {}) {
        const m = ctx.mio; let a = ctx.indice(aId), b = ctx.indice(bId);
        if (a === b || m.tipo[a] !== 0 || m.tipo[b] !== 0) throw new Error(`Ollin: un contacto une dos objetos distintos («${aId}», «${bId}»)`);
        if (a > b) { const t = a; a = b; b = t; }
        let g = q.conductancia_W_K;
        if (g === undefined) { const h = m.contacto?.[q.tipo || "apoyado"]; if (h === undefined) throw new Error(`Ollin: falta en la calibración: termico.contacto_W_m2K.${q.tipo || "apoyado"}`); g = h * noNeg(q.area_cm2, "area_cm2") * 1e-4; }
        return [a, b, noNeg(g, "conductancia_W_K")];
      },
      aplicar(ctx, e, v) {
        const m = ctx.mio; let libre = -1;
        for (let k = 0; k < m.KMAX; k++) { const o = m.xK + k * 3; if (e[o] === v[0] && e[o + 1] === v[1]) { libre = k; break; } if (libre < 0 && e[o] < 0) libre = k; }
        if (libre < 0) throw new Error("Ollin: ya no caben más contactos en esta mesa");
        const o = m.xK + libre * 3;
        if (v[2] > 0) { e[o] = v[0]; e[o + 1] = v[1]; e[o + 2] = v[2]; } else { e[o] = -1; e[o + 1] = -1; e[o + 2] = 0; }
      },
    },
    /** M.soltar("tela", "capsula") — se levantó: ya no se tocan */
    soltar: {
      preparar(ctx, aId, bId) { let a = ctx.indice(aId), b = ctx.indice(bId); if (a > b) { const t = a; a = b; b = t; } return [a, b]; },
      aplicar(ctx, e, v) { const m = ctx.mio; for (let k = 0; k < m.KMAX; k++) { const o = m.xK + k * 3; if (e[o] === v[0] && e[o + 1] === v[1]) { e[o] = -1; e[o + 1] = -1; e[o + 2] = 0; } } },
    },
    /** M.mover("capsula", [x, y, z]) — la mano lo llevó ahí (m). null: ya no tiene lugar (guardado, fuera de la mesa) */
    mover: {
      preparar(ctx, id, p) { const i = ctx.indice(id); if (ctx.mio.tipo[i] !== 0) throw new Error(`Ollin: «${id}» no es un objeto que se mueva`); return p ? [i, 1, num(p[0], "x"), num(p[1], "y"), num(p[2], "z")] : [i, 0, 0, 0, 0]; },
      aplicar(ctx, e, v) { const m = ctx.mio, i = v[0]; e[m.o_con_pos + i] = v[1]; e[m.o_pos_x + i] = v[2]; e[m.o_pos_y + i] = v[3]; e[m.o_pos_z + i] = v[4]; repartirFlamas(m, e); },
    },
    /** M.flama("mechero", { gas, llave_grados, collarin_grados, boca_m, encendida }) — lo que no se da, se queda como estaba */
    flama: {
      definir(def, id) { if (!def.tiene(id)) def.entidad(id, { deposito: true, clase: "flama" }); },
      preparar(ctx, id, q = {}) {
        const i = ctx.indice(id); if (ctx.mio.tipo[i] !== 3) throw new Error(`Ollin: «${id}» no es una flama (se declara con M.flama antes del primer paso)`);
        if (q.gas !== undefined && q.gas !== "lp") throw new Error(`Ollin: el gas «${q.gas}» no está en la tabla`);
        const o = (/** @type {any} */ x, /** @type {string} */ que) => (x === undefined ? NaN : noNeg(x, que)), b = q.boca_m;
        return [i, o(q.llave_grados, "llave_grados"), o(q.collarin_grados, "collarin_grados"), q.encendida === undefined ? NaN : q.encendida ? 1 : 0, b ? num(b[0], "x") : NaN, b ? num(b[1], "y") : NaN, b ? num(b[2], "z") : NaN];
      },
      aplicar(ctx, e, v) {
        const m = ctx.mio, i = v[0], antes = e[m.o_tipo_flama + i];
        if (v[1] === v[1]) e[m.o_llave + i] = v[1] > 360 ? 360 : v[1]; if (v[2] === v[2]) e[m.o_collarin + i] = v[2] > 360 ? 360 : v[2]; if (v[3] === v[3]) e[m.o_encendida + i] = v[3];
        if (v[4] === v[4]) { e[m.o_pos_x + i] = v[4]; e[m.o_pos_y + i] = v[5]; e[m.o_pos_z + i] = v[6]; e[m.o_con_pos + i] = 1; }
        // tipo de flama: sale del aire primario λ (collarín) y de cuánto gas hay (llave). Los umbrales son de calibración (§2.1)
        const f = m.fl, gas = Math.min(1, e[m.o_llave + i] / f.llave_max_grados), lam = f.aire_primario_max * Math.min(1, e[m.o_collarin + i] / f.collarin_max_grados);
        let tipo = 0;
        if (e[m.o_encendida + i] && gas > 0) {
          const hist = antes === 2 ? 0.98 : antes === 1 ? 1.02 : 1;
          tipo = lam < f.lambda_1 * hist ? 1 : lam <= f.lambda_2 ? 2 : gas < f.gas_poco ? 3 : 4;
          // 4 = sopla: se despega de la boca y sigue prendida; el paso la apaga a los sopla_apaga_s (no aquí, al momento)
        } else if (!(gas > 0)) e[m.o_encendida + i] = 0;                          // sin gas no hay flama
        e[m.o_tipo_flama + i] = tipo;
        if (tipo !== 4) e[m.o_sopla_s + i] = 0;
        e[m.o_util_W + i] = m.util * gas * (tipo === 2 ? 1 : tipo === 1 ? f.factor_amarilla : tipo === 3 ? f.factor_calada : tipo === 4 ? f.factor_sopla : 0);
        if (tipo && !antes) {
          ctx.emitir(m.evs.se_enciende, i, tipo);
          // llamarada: al llegar la flama, el gas que se juntó sin arder prende de golpe si alcanza el límite inferior; arriba del superior, por la orilla
          const fr = fraccionGas(m, e, i);
          if (m.gas && m.gas.vol_m3 > 0 && fr >= m.gas.lie) { ctx.emitir(m.evs.llamarada, i, fr); e[m.o_gas_suelto_g + i] = 0; }
        } else if (!tipo && antes) ctx.emitir(m.evs.se_apaga, i, antes);
        repartirFlamas(m, e);
      },
    },
    /** M.fuente("vaso", { potencia_W, al_contenido }) — una fuente de calor directa (parrilla; las pruebas a mano de §5) */
    fuente: {
      preparar(ctx, id, q = {}) { const m = ctx.mio; let i = ctx.indice(id); if (q.al_contenido) i = m.cont[i]; if (!(i >= 0) || m.tipo[i] > 1) throw new Error(`Ollin: «${id}» no puede recibir una fuente de calor`); const p = num(q.potencia_W, "potencia_W"); if (p < -1e6 || p > 1e6) throw new Error("Ollin: potencia_W fuera de rango (±1 000 000 W)"); return [i, p]; },
      aplicar(ctx, e, v) { e[ctx.mio.o_potencia_W + v[0]] = v[1]; },
    },
    /** M.ambiente({ altitud_m | presion_kPa, temperatura_C, humedad, corriente }) — dónde está el laboratorio (§1.3) */
    ambiente: {
      preparar(ctx, q = {}) {
        return [q.temperatura_C === undefined ? NaN : T_REF + num(q.temperatura_C, "temperatura_C"), q.presion_kPa === undefined && q.altitud_m === undefined ? NaN : presionAmbiente(q),
          q.humedad === undefined ? NaN : humedad(q.humedad), q.corriente === undefined ? NaN : noNeg(q.corriente, "corriente")];
      },
      aplicar(ctx, e, v) { const m = ctx.mio; for (let k = 0; k < 4; k++) if (v[k] === v[k]) e[m.xAmb + k] = v[k]; },
    },
    /** M.agitar("vaso", 0 a 1) — disuelve más rápido */
    agitar: {
      preparar(ctx, id, nivel = 1) { const c = ctx.mio.cont[ctx.indice(id)]; if (!(c >= 0)) throw new Error(`Ollin: «${id}» no es un recipiente`); return [c, Math.min(1, noNeg(nivel, "nivel"))]; },
      aplicar(ctx, e, v) { e[ctx.mio.o_agitacion + v[0]] = v[1]; },
    },
    /** M.mano([x, y, z] | null, { sostiene: id | null }) — dónde está la mano y qué toca: de ahí sale el peligro */
    mano: {
      preparar(ctx, p, q = {}) { return [p ? 1 : 0, p ? num(p[0], "x") : 0, p ? num(p[1], "y") : 0, p ? num(p[2], "z") : 0, q.sostiene ? ctx.indice(q.sostiene) : -1]; },
      aplicar(ctx, e, v) { const m = ctx.mio, i = m.iMano; e[m.o_con_pos + i] = v[0]; e[m.o_pos_x + i] = v[1]; e[m.o_pos_y + i] = v[2]; e[m.o_pos_z + i] = v[3]; e[m.o_sostiene + i] = v[4]; },
    },
  },
};

/** @param {Float64Array} A @param {Float64Array} b @param {Uint8Array} fijo @param {Float64Array} teb @param {number} N @param {number} p @param {number} q @param {number} g */
function enlazar(A, b, fijo, teb, N, p, q, g) {
  if (p > q) { const t = p; p = q; q = t; }
  if (!fijo[p]) { A[p * N + p] += g; if (fijo[q]) b[p] += g * teb[q]; }
  if (!fijo[q]) { A[q * N + q] += g; if (fijo[p]) b[q] += g * teb[p]; else A[q * N + p] -= g; }
}
/**
 * Punto de ebullición (K) del contenido i a la presión P (Pa). Deja en m.xs la fracción molar de cada líquido. Lo
 * disuelto no se evapora, pero cuenta: baja la fracción del agua y sube el punto de ebullición.
 * @param {any} ctx @param {any} m @param {Float64Array} e @param {number} i @param {number} P
 */
function ebullicion(ctx, m, e, i, P) {
  const casM = m.casM, mat = ctx.mat; let nTot = 0, nVol = 0, unico = -1;
  for (let s = 0; s < NS; s++) {
    const ml = e[casM[s * 3] + i]; m.xs[s] = 0;
    if (ml > 0) { const n = ml / m.Mm[s]; m.xs[s] = n; nTot += n; nVol++; unico = s; }
    const d = e[casM[s * 3 + 1] + i]; if (d > 0) nTot += m.iones[s] * d / m.Mm[s];
  }
  for (let s = 0; s < NS; s++) m.xs[s] /= nTot;
  e[m.o_mezcla_sin_datos + i] = nVol > 1 ? 1 : 0;
  if (nVol === 1) {                                                           // un solo líquido: Antoine al revés, con P / x
    const s = unico; mat[0] = P * 1e-5 / m.xs[s]; ctx.lnEn(mat, 0);
    return m.antE[s * 3 + 1] / (m.antE[s * 3] - mat[0] / LN10) - m.antE[s * 3 + 2];
  }
  let lo = 250, hi = 450;                                                     // mezcla ideal: Σ x × P_vapor(T) = P, por bisección (solo una tendencia, §2.3)
  for (let k = 0; k < 40; k++) {
    const tm = 0.5 * (lo + hi); let pv = 0;
    for (let s = 0; s < NS; s++) if (m.xs[s] > 0) { mat[0] = LN10 * (m.antE[s * 3] - m.antE[s * 3 + 1] / (tm + m.antE[s * 3 + 2])); ctx.expEn(mat, 0); pv += m.xs[s] * mat[0]; }
    if (pv * 1e5 < P) lo = tm; else hi = tm;
  }
  return 0.5 * (lo + hi);
}
/** ¿El hielo cuenta en la capacidad? Solo si comparte temperatura con lo demás: todo está bajo 0 °C, o casi no hay líquido. Si hay agua
 * sobre 0 °C, el hielo sigue a 0 °C y no guarda calor sensible. @param {any} m @param {Float64Array} e @param {number} i @param {number} mliq */
function hieloCuenta(m, e, i, mliq) { return !(mliq > M_MIN) || e[m.casE + i] + e[m.casM[AGUA * 3 + SOL] + i] * m.Lf < 0; }
/** Entalpía sin el calor latente del hielo (J): es la que se reparte en temperatura. @param {any} m @param {Float64Array} e @param {number} i */
export function sensible(m, e, i) { const mh = e[m.casM[AGUA * 3 + SOL] + i]; return mh > 0 ? e[m.casE + i] + mh * m.Lf : e[m.casE + i]; }
/** ¿Hay hielo junto con algo que le baja el punto de fusión? @param {any} m @param {Float64Array} e @param {number} i */
function hieloConAlgo(m, e, i) { for (let s = 0; s < NS; s++) if (e[m.casM[s * 3 + DIS] + i] > 0 || (s !== AGUA && e[m.casM[s * 3 + LIQ] + i] > 0)) return true; return false; }
/** Cuánto calor pasa del agua al hielo por cada °C (W/K): coeficiente × superficie. Los trozos son cubos de lado L y el último se va
 * achicando. Con poca agua la capa entre trozos es delgada y pasa más. @param {any} m @param {Float64Array} e @param {number} i @param {number} mh @param {number} ml */
function pasoAlHielo(m, e, i, mh, ml) {
  const L = m.lado[i], uno = m.rhoH * L * L * L, r = mh / uno; let area = 6 * L * L * r;
  if (r < 1) { let c = r < 0.001 ? 0.1 : 1; for (let k = 0; k < 12; k++) c -= (c * c * c - r) / (3 * c * c); area = 6 * L * L * c * c; }        // r^(2/3) sin Math.pow: raíz cúbica por Newton
  return (m.hie.quieto + (m.hie.agitado - m.hie.quieto) * e[m.o_agitacion + i]) * area * (1 + mh / ml);
}
/** Funde (o congela, si ya hay hielo) después de repartir el calor. No toca la energía: el latente ya va en H. @param {any} ctx @param {any} m
 * @param {Float64Array} e @param {number} i @param {number} x la temperatura nueva del contenido (K) @param {number} dt */
function fundir(ctx, m, e, i, x, dt) {
  const oH = m.casM[AGUA * 3 + SOL] + i, oL = m.casM[AGUA * 3 + LIQ] + i, mh = e[oH];
  const kg = m.conHielo[i] ? sensible(m, e, i) / m.Lf : m.Gh[i] * (x - T_REF) * dt / m.Lf;      // a la misma temperatura: hasta quedar en 0 °C
  if (kg > 0) { ctx.mover(m.cuFun[i], kg < mh ? kg : mh); if (!(e[oH] > 0)) ctx.emitir(m.evs.se_funde, m.de[i], 0); }
  else if (kg < 0 && e[oL] > 0) ctx.mover(m.cuCon[i], -kg < e[oL] ? -kg : e[oL]);
}
/** Capacidad calorífica (J/K) de un contenido: Σ m × c de lo que de verdad hay (una sustancia que no está no cuenta, aunque le falte el dato). @param {any} m @param {Float64Array} e @param {number} i */
export function capacidad(m, e, i) {
  let c = 0, mliq = 0;
  for (let s = 0; s < NS; s++) { const ml = e[m.casM[s * 3] + i]; if (ml !== 0) { c += ml * m.cl[s]; mliq += ml; } const ms = e[m.casM[s * 3 + 1] + i] + e[m.casM[s * 3 + 2] + i]; if (ms !== 0 && s !== AGUA) c += ms * m.cs[s]; }
  const mh = e[m.casM[AGUA * 3 + SOL] + i]; if (mh > 0 && hieloCuenta(m, e, i, mliq)) c += mh * m.cs[AGUA];
  return c;
}
/** Solubilidad (g por 100 g de agua) a tC °C: se interpola entre los puntos con fuente; fuera de ellos, el del extremo. @param {number[][]} pts @param {number} tC */
function solubilidad(pts, tC) {
  if (!pts.length) return Infinity;
  if (tC <= pts[0][0]) return pts[0][1];
  for (let k = 1; k < pts.length; k++) if (tC <= pts[k][0]) return pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * (tC - pts[k - 1][0]) / (pts[k][0] - pts[k - 1][0]);
  return pts[pts.length - 1][1];
}
/** La temperatura de cada nodo, derivada de su entalpía. Un contenido vacío marca la de su recipiente. @param {any} ctx @param {Float64Array} e */
function derivarTodo(ctx, e) {
  const m = ctx.mio, N = m.N;
  for (let i = 0; i < N; i++) if (m.tipo[i] === 0 && !e[ctx.oCuar + i]) e[m.o_temperatura_K + i] = T_REF + e[m.casE + i] / m.Cf[i];
  for (let i = 0; i < N; i++) {
    if (m.tipo[i] !== 1 || e[ctx.oCuar + i]) continue;
    const c = capacidad(m, e, i);
    e[m.o_temperatura_K + i] = c > NADA_J_K ? T_REF + sensible(m, e, i) / c : e[m.o_temperatura_K + m.de[i]];
    let liq = 0; for (let s = 0; s < NS; s++) liq += e[m.casM[s * 3] + i];
    if (liq > M_MIN) e[m.o_ebullicion_K + i] = ebullicion(ctx, m, e, i, e[m.xAmb + 1]);
  }
}
/**
 * Alto del cono de gas sin quemar, en metros, o null si la flama no es azul. La llama avanza a paso fijo contra un gas que sube más
 * rápido, y por eso queda inclinada: sen α = paso ÷ rapidez del gas; más gas, cono más alto. @param {any} m @param {Float64Array} e @param {number} f
 */
function altoCono(m, e, f) {
  if (!m.cono || e[m.o_tipo_flama + f] !== 2) return null;
  const u = m.cono.rapidez * Math.min(1, e[m.o_llave + f] / m.fl.llave_max_grados), q = u * u - 1;
  return m.cono.radio * Math.sqrt(q > 0.35 ? q : 0.35);
}
/** Qué tan dentro de la zona caliente de la flama f está un punto: 0 a 1, continua (§2.1). @param {any} m @param {Float64Array} e @param {number} f @param {number} x @param {number} y @param {number} z */
function cercania(m, e, f, x, y, z) {
  if (!e[m.o_con_pos + f]) return 0;
  const zo = m.fl.zona, dx = x - e[m.o_pos_x + f], dz = z - e[m.o_pos_z + f], r = Math.sqrt(dx * dx + dz * dz), dy = y - e[m.o_pos_y + f];
  const cr = r <= zo.radio_m ? 1 : r >= zo.radio_m + zo.franja_m ? 0 : 1 - (r - zo.radio_m) / zo.franja_m;
  const cy = dy < zo.alto_min_m - zo.franja_m || dy > zo.alto_max_m + zo.franja_m ? 0 : dy < zo.alto_min_m ? 1 - (zo.alto_min_m - dy) / zo.franja_m : dy > zo.alto_max_m ? 1 - (dy - zo.alto_max_m) / zo.franja_m : 1;
  return cr * cy;
}
/**
 * Cuántos watts de cada flama llegan a cada cuerpo. De abajo hacia arriba: el de más abajo toma su parte y le hace
 * sombra a los de arriba. Solo cambia cuando la mano mueve algo o toca el mechero.
 * @param {any} m @param {Float64Array} e
 */
function repartirFlamas(m, e) {
  const N = m.N, ord = m.ord; let n = 0;
  for (let i = 0; i < N; i++) { if (m.tipo[i] !== 0) continue; e[m.o_flama_W + i] = 0; e[m.o_flama_de + i] = -1; e[m.o_cercania + i] = 0; e[m.o_cerca_azul + i] = 0; if (e[m.o_con_pos + i]) ord[n++] = i; }
  for (let a = 1; a < n; a++) { const v = ord[a]; let b = a - 1; while (b >= 0 && e[m.o_pos_y + ord[b]] > e[m.o_pos_y + v]) { ord[b + 1] = ord[b]; b--; } ord[b + 1] = v; }
  for (const f of m.flamas) {
    const util = e[m.o_util_W + f]; let queda = 1;
    for (let a = 0; a < n; a++) {
      const i = ord[a], c = cercania(m, e, f, e[m.o_pos_x + i], e[m.o_pos_y + i], e[m.o_pos_z + i]);
      if (c > e[m.o_cercania + i]) e[m.o_cercania + i] = c;
      // un alambre delgado no toma watts ni hace sombra: solo cuenta qué tan dentro está de una flama azul
      if (m.tauCal[i] > 0) { if (e[m.o_tipo_flama + f] === 2 && c > e[m.o_cerca_azul + i]) { e[m.o_cerca_azul + i] = c; e[m.o_flama_de + i] = f; } continue; }
      if (!(c > 0) || !(util > 0) || !(queda > 0)) continue;
      const w = util * c * queda;
      if (w > e[m.o_flama_W + i]) { e[m.o_flama_W + i] = w; e[m.o_flama_de + i] = f; }
      queda -= c * queda;
    }
  }
}
/**
 * La temperatura más alta cerca de la mano: lo que sostiene, los cuerpos a menos de `radio_m` y la zona de una flama
 * prendida. Con histéresis: «aviso» y «rojo» entran al llegar a su umbral y salen al bajar de él menos `histeresis_C`.
 * Cada cambio de nivel avisa una vez: peligro_aviso, peligro_rojo o peligro_pasa (ya no hay peligro).
 * @param {any} ctx @param {Float64Array} e
 */
function peligro(ctx, e) {
  const m = ctx.mio, i = m.iMano, p = m.pel; let T = e[m.xAmb], causa = -1;
  const s = e[m.o_sostiene + i]; if (s >= 0 && !e[ctx.oCuar + s] && e[m.o_temperatura_K + s] > T) { T = e[m.o_temperatura_K + s]; causa = s; }
  if (e[m.o_con_pos + i]) {
    const x = e[m.o_pos_x + i], y = e[m.o_pos_y + i], z = e[m.o_pos_z + i], r2 = p.radio_m * p.radio_m;
    for (let j = 0; j < m.N; j++) {
      if (m.tipo[j] === 0 && e[m.o_con_pos + j] && !e[ctx.oCuar + j]) { const dx = e[m.o_pos_x + j] - x, dy = e[m.o_pos_y + j] - y, dz = e[m.o_pos_z + j] - z; if (dx * dx + dy * dy + dz * dz <= r2 && e[m.o_temperatura_K + j] > T) { T = e[m.o_temperatura_K + j]; causa = j; } }
      else if (m.tipo[j] === 3) { const t = e[m.o_tipo_flama + j]; if ((t === 1 || t === 2) && m.zonaAzul_K > T && cercania(m, e, j, x, y, z) > 0) { T = m.zonaAzul_K; causa = j; } }
    }
  }
  e[m.o_mano_K + i] = T; e[m.o_mano_causa + i] = causa;
  const tC = T - T_REF, antes = e[m.o_mano_nivel + i];
  const nivel = tC >= p.rojo_C || (antes === 2 && tC >= p.rojo_C - p.histeresis_C) ? 2 : tC >= p.aviso_C || (antes >= 1 && tC >= p.aviso_C - p.histeresis_C) ? 1 : 0;
  if (nivel !== antes) {
    e[m.o_mano_nivel + i] = nivel;
    ctx.emitir(nivel === 2 ? m.evs.peligro_rojo : nivel === 1 ? m.evs.peligro_aviso : m.evs.peligro_pasa, i, tC);      // el evento dice el nivel nuevo; el dato, la temperatura
  }
}
/** Saca kg de líquido y disuelto de un contenido, en proporción, y su calor con ellos (verter y derramar). cuM(s, p) y cuE dicen a qué cuenta van.
 * @param {any} ctx @param {Float64Array} e @param {number} a @param {number} kgs @param {(s: number, p: number) => number} cuM @param {number} cuE */
function sacar(ctx, e, a, kgs, cuM, cuE) {
  const m = ctx.mio, c = capacidad(m, e, a); let total = 0, q = 0;
  for (let s = 0; s < NS; s++) total += e[m.casM[s * 3] + a] + e[m.casM[s * 3 + 1] + a];
  if (!(total > 0)) return;
  const f = kgs >= total ? 1 : kgs / total, dT = sensible(m, e, a) / c;
  for (let s = 0; s < NS; s++) for (let p = 0; p < 2; p++) { const kg = e[m.casM[s * 3 + p] + a] * f; if (kg > 0) { ctx.mover(cuM(s, p), kg); q += ctx.movido[0] * (p === LIQ ? m.cl[s] : m.cs[s]) * dT; } }
  ctx.mover(cuE, q);
}
/** Fracción en volumen del gas suelto en el aire junto a la boca (0–1): gramos ÷ densidad del propano como gas ideal a la
 * presión y temperatura del ambiente ÷ volumen de calibración. @param {any} m @param {Float64Array} e @param {number} i */
function fraccionGas(m, e, i) {
  if (!m.gas || !(m.gas.vol_m3 > 0)) return 0;
  const f = (e[m.o_gas_suelto_g + i] * R_GAS * e[m.xAmb]) / (M_PROPANO_G_MOL * e[m.xAmb + 1] * m.gas.vol_m3);
  return f > 1 ? 1 : f > 0 ? f : 0;
}

/** Presión del ambiente en Pa: la medida (presion_kPa) manda; si no, sale de la altitud. Sin ninguna, el mundo no se arma. @param {any} a */
function presionAmbiente(a) {
  const P = a.presion_kPa !== undefined && a.presion_kPa !== null ? num(a.presion_kPa, "ambiente.presion_kPa") * 1e3 : a.altitud_m !== undefined && a.altitud_m !== null ? presionDeAltitud_Pa(num(a.altitud_m, "ambiente.altitud_m")) : NaN;
  if (P !== P) throw new Error("Ollin: falta la presión del ambiente (presion_kPa o altitud_m): no hay valor por omisión");
  if (P < 50000 || P > 110000) throw new Error(`Ollin: presión del ambiente fuera de lo que se simula (50 a 110 kPa; llegó ${(P / 1e3).toFixed(1)} kPa)`);
  return P;
}
/** @param {any} h */
function humedad(h) { if (h === undefined || h === null) throw new Error("Ollin: falta la humedad del ambiente (0 a 1): no hay valor por omisión"); if (noNeg(h, "ambiente.humedad") > 1) throw new Error("Ollin: la humedad va de 0 a 1"); return h; }
/** Punto de ebullición del agua sola a la presión P (Pa), con el tramo de Antoine de 344 a 373 K. @param {any} ctx @param {number} P */
function ebullicionAgua_K(ctx, P) { const m = ctx.mio, mat = ctx.mat; mat[0] = P * 1e-5; ctx.lnEn(mat, 0); return m.antE[1] / (m.antE[0] - mat[0] / LN10) - m.antE[2]; }

/**
 * Causa de «se_satura» y «cristaliza» (22 dic 2026, carril D; docs/ollin-materia.md, parte D): solo datos, con los números
 * del paso. Habla del soluto más cerca de su máximo. maximo_g = solubilidad a esa temperatura × agua ÷ 100.
 * @param {any} ctx @param {Float64Array} e @param {number} i @param {string} causa @param {string} regla
 */
function causaSaturacion(ctx, e, i, causa, regla) {
  const m = ctx.mio, c = m.cont[i]; if (!(c >= 0)) return null;
  const agua = e[m.casM[0] + c], tC = sensible(m, e, c) / capacidad(m, e, c); let s = -1, lleno = -1;
  for (let k = 0; k < NS; k++) { if (!m.soluto[k]) continue; const max = solubilidad(m.sol[k], tC) * agua / 100, r = max > 0 ? e[m.casM[k * 3 + 1] + c] / max : 0; if (r > lleno) { lleno = r; s = k; } }
  if (s < 0) return null;
  const sol100 = solubilidad(m.sol[s], tC), dis = e[m.casM[s * 3 + 1] + c], sol = e[m.casM[s * 3 + 2] + c];
  return { causa, sustancia: SUST[s],
    datos: { disuelto_g: dis * 1e3, maximo_g: sol100 * agua * 10, sin_disolver_g: sol * 1e3, agua_g: agua * 1e3, temperatura_C: tC, solubilidad_g_100g: sol100 },
    regla,
    // con cuánta agua cabría todo; cuánto ayudaría calentar no se calcula aquí: null
    que_lo_cambiaria: [{ que: "agua_g", hacia: "mas", hasta: sol100 > 0 ? (dis + sol) * 1e5 / sol100 : null }, { que: "temperatura_C", hacia: "mas", hasta: null }] };
}
