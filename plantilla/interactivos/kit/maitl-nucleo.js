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
//   N.tomar(id) · N.apuntar(rayo) · N.mover(rayo) · N.desapuntar() · N.llevar(x, z) · N.altura(h) · N.soltar() · N.paso(dt)
//   N.cancelar(donde?) · N.colocar(id, donde)
//   rayo: { o: [x, y, z], d: [x, y, z] } (el dedo visto desde la cámara) · N.mano · N.objeto(id) · N.estado() · N.revisar()
const fin = (v) => typeof v === "number" && Number.isFinite(v);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const G = 9.81;

export function crearAgarre({ objetos = [], mesa = { y: 0, valida: true }, limites = { x: [-0.5, 0.5], z: [-0.3, 0.3], yMax: 0.4 },
  superficies = () => [], zonas = () => [], plano = () => 0.12, puede = () => true, condicion = () => null,
  velocidad = 1.2, velocidadY = 0.5, cerca = 0.012, rasante = 0.02,
  alTomar, alPoner, alSoltar, alCaer, alAvisar, alCorregir, alNegar, alEntrar, alSalir } = /** @type {Record<string, any>} */ ({})) {
  const O = new Map();
  for (const o of objetos) O.set(o.id, { id: o.id, x: o.x || 0, y: o.y ?? mesa.y, z: o.z || 0, radio: o.radio ?? 0.02, estado: "quieto", vy: 0, sobre: o.sobre ?? null, desde: 0 });
  const N = { mano: null, t: 0, sueltas: 0, puestas: 0, tomar, apuntar, mover, desapuntar, llevar, altura, soltar, cancelar, paso, apoyo, colocar, estado, revisar,
    objeto: (id) => O.get(id) || null, objetos: () => [...O.values()], zonaDe, valida };
  // lo que da la página puede fallar: nunca debe tumbar a la mano
  const llamar = (f, ...a) => { try { return f?.(...a); } catch (err) { console.warn("maitl:", err); return undefined; } };
  const lista = (f) => { const l = llamar(f); return Array.isArray(l) ? l : []; };
  const acepta = (s, o) => (typeof s.acepta === "function" ? llamar(s.acepta, o) !== false : true);

  // lo más alto que hay debajo de (x, z): una superficie o la mesa
  function apoyo(x, z, sups = lista(superficies)) {
    let y = mesa.y, sup = null;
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
  function valida(o, sup) { return sup ? !ocupada(o, sup) && acepta(sup, o) : (typeof mesa.acepta === "function" ? llamar(mesa.acepta, o) !== false : mesa.valida !== false); }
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

  function tomar(id) {
    const o = O.get(id);
    if (!o || o.estado !== "quieto") return false;
    if (N.mano) { llamar(alNegar, o, "mano_ocupada"); return false; }
    const p = llamar(puede, o);
    if (p !== true && p !== undefined) { llamar(alNegar, o, typeof p === "string" ? p : "no_se_puede"); return false; }
    o.estado = "mano"; o.sobre = null; o.vy = 0; o.asienta = null;
    const ap = apoyo(o.x, o.z), h = llamar(plano, o);
    N.mano = { id, tx: o.x, tz: o.z, meta: limitar(fin(h) ? h : o.y, Math.max(ap.y, o.y), Math.max(limites.yMax, o.y)), ancla: null, rayo: null,
      pone: false, aviso: null, negado: null, zona: null, alineada: zonaDe(o).alineada, acomodos: 0, desde: N.t };
    llamar(alTomar, o);
    return true;
  }
  // el dedo baja: se ancla al punto del plano de trabajo que toca (el objeto no brinca al dedo: conserva su distancia)
  function apuntar(r) {
    const m = N.mano; if (!m) return false;
    const c = corte(r, m.meta); if (!c) return false;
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
    m.tx = enX(x); m.tz = enZ(z); m.pone = false;
    return true;
  }
  // subir o bajar la mano. Bajar hasta tocar lo que hay debajo es «ponerlo»: se deja si la superficie es válida
  function altura(h) {
    const m = N.mano; if (!m || !fin(h)) return false;
    // se mide contra lo que hay bajo el punto al que va la mano (puede ir en camino); paso() no la deja bajar de lo que tenga debajo
    m.pone = h <= apoyo(m.tx, m.tz).y + 1e-6;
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
    o.y = sup ? sup.y : mesa.y; o.estado = "quieto"; o.vy = 0; o.sobre = sup ? sup.id : "mesa";
    N.mano = null; N.puestas++;
    llamar(alPoner, o, sup || null);
  }
  // el gesto de soltar: pegado a una superficie válida, se deja ahí; si no, cae (y la página decide qué le pasa)
  function soltar() {
    const m = N.mano; if (!m) return false;
    const o = O.get(m.id), ap = apoyo(o.x, o.z), h = o.y - ap.y;
    if (m.aviso) { const a = m.aviso; m.aviso = null; llamar(alCorregir, o, a, "soltado"); }
    if (m.zona) llamar(alSalir, o, m.zona, "soltado");
    if (h <= cerca && valida(o, ap.sup)) { poner(o, ap.sup); return true; }
    o.estado = "cae"; o.vy = 0; o.desde = h; N.mano = null; N.sueltas++;
    llamar(alSoltar, o, { altura: h });
    return true;
  }
  // vaciar la mano sin efectos (reinicio, cambio de modo): ni soltar ni caer ni poner. El objeto queda quieto en
  // `donde` ({ x, y, z, sobre }) o, sin él, apoyado en lo que tiene abajo. Regresa el id de lo que tenía, o null
  function cancelar(donde) {
    const m = N.mano; if (!m) return null;
    const o = O.get(m.id); N.mano = null;
    if (m.zona) llamar(alSalir, o, m.zona, "cancelado");
    o.estado = "quieto"; o.vy = 0; o.asienta = null;
    if (donde && typeof donde === "object") {
      if (fin(donde.x)) o.x = enX(donde.x); if (fin(donde.z)) o.z = enZ(donde.z);
      if (fin(donde.y)) o.y = limitar(donde.y, mesa.y, Math.max(limites.yMax, mesa.y));
      o.sobre = donde.sobre ?? null;
    } else { const ap = apoyo(o.x, o.z); o.y = ap.y; o.sobre = ap.sup ? ap.sup.id : "mesa"; }
    return o.id;
  }
  function negar(m, o, motivo) {
    if (m.negado?.motivo === motivo && N.t - m.negado.t < 1.2) return;
    m.negado = { motivo, t: N.t };
    llamar(alNegar, o, motivo);
  }
  function paso(dt) {
    if (!fin(dt) || dt <= 0) return false;
    dt = Math.min(dt, 0.1); N.t += dt;
    let movio = false;
    const sups = lista(superficies);
    for (const o of O.values()) {
      if (o.estado === "quieto" && o.asienta) {       // recién puesto: se desliza al centro de su superficie
        const ax = o.asienta.x - o.x, az = o.asienta.z - o.z, ad = Math.hypot(ax, az), aa = velocidad * dt;
        movio = true;
        if (!(ad > aa)) { o.x = o.asienta.x; o.z = o.asienta.z; o.asienta = null; } else { o.x += ax / ad * aa; o.z += az / ad * aa; }
        continue;
      }
      if (o.estado !== "cae") continue;
      movio = true;
      o.vy -= G * dt; o.y += o.vy * dt;
      const ap = apoyo(o.x, o.z);
      if (o.y <= ap.y) {
        o.y = ap.y; o.vy = 0; o.estado = "quieto"; o.sobre = ap.sup ? ap.sup.id : "mesa";
        llamar(alCaer, o, { altura: o.desde, sup: ap.sup || null, valida: valida(o, ap.sup) });
      }
    }
    const m = N.mano; if (!m) return movio;
    const o = O.get(m.id);
    // en planta: hacia donde apunta el dedo, a la velocidad de una mano
    const dx = m.tx - o.x, dz = m.tz - o.z, d = Math.hypot(dx, dz), av = velocidad * dt;
    let sube = -Infinity;                             // lo que hay que librar antes de seguir
    if (d > 1e-7) {
      movio = true;
      const f = d <= av ? 1 : av / d, x0 = o.x, z0 = o.z, x1 = d <= av ? m.tx : x0 + dx * f, z1 = d <= av ? m.tz : z0 + dz * f;
      // sin brincos de altura: el tramo se revisa cada 4 mm; si algo en él es más alto que la mano, el objeto llega
      // hasta su orilla y ahí sube (a velocidad de mano) antes de cruzar
      const largo = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.ceil(largo / 0.004));
      let libre = 1;
      for (let i = 1; i <= n; i++) {
        const y = apoyo(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n, sups).y;
        if (y > o.y + 1e-9) {
          sube = y;
          let a = (i - 1) / n, b = i / n;
          for (let k = 0; k < 8; k++) { const t = (a + b) / 2; if (apoyo(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t, sups).y > o.y + 1e-9) b = t; else a = t; }
          libre = a; break;
        }
      }
      o.x = x0 + (x1 - x0) * libre; o.z = z0 + (z1 - z0) * libre;
    }
    // en altura: hacia el plano de trabajo, nunca por debajo de lo que hay debajo
    const ap = apoyo(o.x, o.z, sups), meta = limitar(Math.max(m.meta, ap.y, sube), ap.y, Math.max(limites.yMax, ap.y, sube));
    if (o.y < ap.y) { o.y = ap.y; movio = true; }     // solo si la página movió una superficie hasta quedar bajo el objeto
    const dy = meta - o.y, avY = velocidadY * dt;
    if (Math.abs(dy) > 1e-7) { movio = true; o.y = Math.abs(dy) <= avY ? meta : o.y + Math.sign(dy) * avY; }
    // lo bajó hasta tocar: se deja si aquí se puede; si no, la mano avisa y lo sigue teniendo
    if (m.pone && d <= 1e-7 && o.y - ap.y <= 1e-7) {
      m.pone = false;
      if (valida(o, ap.sup)) { if (m.aviso) llamar(alCorregir, o, m.aviso, "puesto"); if (m.zona) llamar(alSalir, o, m.zona, "puesto"); poner(o, ap.sup); return true; }
      negar(m, o, ocupada(o, ap.sup) ? "ocupado" : "aqui_no");
    }
    if (m.negado && N.t - m.negado.t > 1.2) m.negado = null;
    const z = zonaDe(o);
    if (z.alineada !== m.alineada || z.zona !== m.zona) {
      const antes = m.zona, antesA = m.alineada;
      m.alineada = z.alineada; m.zona = z.zona;
      if (antes && antes !== z.zona) llamar(alSalir, o, antes, "movido");
      if (z.alineada && z.alineada !== antesA) acomodar(m, o, z.z);
      if (z.zona && z.zona !== antes) llamar(alEntrar, o, z.z);
    }
    const c = llamar(condicion, o, { zona: m.zona, alineada: m.alineada, altura: o.y - ap.y, apoyo: ap.sup ? ap.sup.id : "mesa" });
    const motivo = typeof c === "string" && c ? c : null;
    if (motivo !== m.aviso) {
      const antes = m.aviso; m.aviso = motivo;
      if (motivo) llamar(alAvisar, o, motivo); else llamar(alCorregir, o, antes, "corregido");
    }
    return movio || !!m.aviso || !!m.negado;
  }
  // la página acomoda un objeto que no está en la mano (reinicio, animaciones propias)
  function colocar(id, { x, y, z, sobre = null } = /** @type {Record<string, any>} */ ({})) {
    const o = O.get(id); if (!o || o.estado === "mano") return false;
    if (fin(x)) o.x = x; if (fin(y)) o.y = y; if (fin(z)) o.z = z;
    o.estado = "quieto"; o.vy = 0; o.sobre = sobre; o.asienta = null;
    return true;
  }
  function estado() {
    const m = N.mano;
    return { mano: m ? { id: m.id, tx: m.tx, tz: m.tz, meta: m.meta, apuntando: !!m.ancla, aviso: m.aviso, negado: m.negado?.motivo ?? null, zona: m.zona, alineada: m.alineada, acomodos: m.acomodos } : null,
      objetos: [...O.values()].map((o) => ({ id: o.id, x: o.x, y: o.y, z: o.z, estado: o.estado, sobre: o.sobre })), sueltas: N.sueltas, puestas: N.puestas };
  }
  // lo que nunca debe pasar (la prueba del «mono» lo revisa después de cada gesto): regresa la lista de lo que está mal
  function revisar() {
    const mal = [];
    let enMano = 0;
    for (const o of O.values()) {
      if (![o.x, o.y, o.z].every(fin)) mal.push(`${o.id}: posición que no es número`);
      if (o.x < limites.x[0] - 1e-9 || o.x > limites.x[1] + 1e-9 || o.z < limites.z[0] - 1e-9 || o.z > limites.z[1] + 1e-9) mal.push(`${o.id}: fuera de la mesa`);
      if (o.y < mesa.y - 1e-9) mal.push(`${o.id}: debajo de la mesa`);
      if (o.estado === "mano") { enMano++; if (!N.mano || N.mano.id !== o.id) mal.push(`${o.id}: dice «mano» y la mano no lo tiene`); }
      if (!["quieto", "mano", "cae"].includes(o.estado)) mal.push(`${o.id}: estado «${o.estado}»`);
    }
    if (enMano > 1) mal.push("dos objetos en la mano");
    if (N.mano && O.get(N.mano.id)?.estado !== "mano") mal.push("la mano tiene algo que no está «en mano»");
    if (N.mano && ![N.mano.tx, N.mano.tz, N.mano.meta].every(fin)) mal.push("la mano apunta a algo que no es número");
    return mal;
  }
  return N;
}
