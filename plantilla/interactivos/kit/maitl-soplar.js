// Kit · Maitl: mantener para soplar (24 dic, lista de la fábrica). Mientras el dedo se queda, sale aire; al soltar, se acaba. Solo números
// (corre en node), más `conSoplo` para la página. No usa el micrófono. Sirve para una flama, un rehilete, polvo, vapor o un líquido.
//
// Qué siente el alumno:
//  · El aire no sale de golpe: crece en un cuarto de segundo y se apaga suave. Un toque corto da un soplidito, no nada.
//  · Los pulmones se acaban: tras `aire_s` segundos seguidos ya no sale, y hay que soltar para tomar aire.
//  · De lejos llega menos y de lado casi nada: es un chorro, no un botón.
//
//   const S = crearSoplo({ de: { x: 0, y: 0.1, z: 0.3 }, hacia: { x: 0, y: 0.1, z: 0 }, alSoplar: (c) => {} });   // metros
//   conSoplo(lienzo, S, { toca: (e) => true, mueve: (e) => S.apuntar({ hacia }), boton: $("soplar"), cambio: despierta });
//   en cada cuadro:  S.paso(dt) → true mientras algo cambie;   const a = S.en({ x, y, z });   a.fuerza 0–1 · a.rapidez m/s · a.dir { x, y, z }
//   S.fuerza (0–1, lo que sale de la boca) · S.aire (0–1, lo que queda) · S.empezar() · S.soltar()
//
// alSoplar(c) trae { que, quien, fuerza (0–1), aire, dura (s), t }. que: "empieza" · "sin_aire" · "termina".
// Si algo se apaga o se mueve lo decide Ollin con a.rapidez; aquí no se decide nada del tema.
//
// El chorro: hasta unas 6 veces el ancho de la boca llega entero y luego baja como 1/distancia, abriéndose cerca de 0.1 de lo que avanza
// (chorro redondo turbulento; Pope, Turbulent Flows, cap. 5: verificar las cifras). La rapidez en los labios es de prueba (verificar).
const NUCLEO = 6, ABRE = 0.1, limitar = (v, a, b) => Math.min(b, Math.max(a, v)), num = (v) => typeof v === "number" && Number.isFinite(v);
const P = (p, q) => ({ x: num(p?.x) ? p.x : q.x, y: num(p?.y) ? p.y : q.y, z: num(p?.z) ? p.z : q.z });
export function crearSoplo({ id = "soplo", de = { x: 0, y: 0, z: 0.3 }, hacia = { x: 0, y: 0, z: 0 }, boca_m = 0.012, rapidez_ms = 8, sube_s = 0.25, baja_s = 0.18, toque_s = 0.13, aire_s = 5, llena_s = 1.2, alSoplar } = /** @type {Record<string, any>} */ ({})) {
  for (const [k, v] of Object.entries({ boca_m, rapidez_ms, sube_s, baja_s, aire_s, llena_s })) if (!num(v) || !(v > 0)) throw new Error(`Maitl: el soplo pide ${k} mayor que cero (llegó ${v})`);
  const O = { x: 0, y: 0, z: 0 }; let a = P(de, O), b = P(hacia, O), t = 0, dura = 0, pico = 0, activo = false, agotado = false;
  const S = { id, fuerza: 0, aire: 1, sostenido: false, get soplando() { return activo; }, get de() { return a; }, get hacia() { return b; } };
  const avisa = (que, fuerza) => { try { alSoplar?.({ que, quien: id, fuerza, aire: S.aire, dura, t }); } catch (e) { console.warn("maitl:", e); } };
  return Object.assign(S, {
    apuntar(p = /** @type {any} */ ({})) { if (p.de) a = P(p.de, a); if (p.hacia) b = P(p.hacia, b); },
    empezar() { if (S.sostenido) return; S.sostenido = true; if (!activo && S.aire > 0.02) { activo = true; agotado = false; dura = 0; pico = 0; avisa("empieza", 0); } },
    soltar() { S.sostenido = false; },
    paso(dt) {
      if (!(dt > 0)) return false; dt = Math.min(dt, 0.25); const antes = S.fuerza, n = Math.ceil(dt * 240), h = dt / n;
      for (let i = 0; i < n; i++) {
        t += h; const sale = activo && !agotado && (S.sostenido || dura < toque_s); if (activo) dura += h;
        S.fuerza = limitar(S.fuerza + (sale ? h / sube_s : -h / baja_s), 0, 1); pico = Math.max(pico, S.fuerza);
        if (S.fuerza > 0) S.aire = Math.max(0, S.aire - S.fuerza * h / aire_s); if (!S.sostenido && !activo) S.aire = Math.min(1, S.aire + h / llena_s);
        if (activo && !agotado && S.aire <= 0) { agotado = true; avisa("sin_aire", S.fuerza); }
        if (activo && S.fuerza <= 0 && !sale) { activo = false; avisa("termina", pico); }
      }
      return S.sostenido || activo || S.fuerza !== antes || S.aire < 1;
    },
    /** cuánto aire llega a un punto @param {{ x: number, y: number, z: number }} p */
    en(p) {
      const q = P(p, O), dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, l = Math.hypot(dx, dy, dz) || 1, d = { x: dx / l, y: dy / l, z: dz / l }, vx = q.x - a.x, vy = q.y - a.y, vz = q.z - a.z, x = vx * d.x + vy * d.y + vz * d.z;
      if (x <= 0) return { fuerza: 0, rapidez: 0, dir: d }; const r = Math.hypot(vx - d.x * x, vy - d.y * x, vz - d.z * x), ancho = Math.max(boca_m / 2, ABRE * x), k = Math.min(1, NUCLEO * boca_m / x) * Math.exp(-Math.LN2 * (r / ancho) ** 2);
      return { fuerza: S.fuerza * k, rapidez: S.fuerza * k * rapidez_ms, dir: d };
    } });
}
/** El dedo, el mouse o la barra espaciadora: mientras se queda, sopla. Regresa { quitar } @param {any} el @param {any} S */
export function conSoplo(el, S, { toca = () => true, mueve = null, boton = null, cambio = null } = /** @type {Record<string, any>} */ ({})) {
  const oir = /** @type {any[]} */ ([]), pon = (o, tipo, f, op) => { o.addEventListener(tipo, f, op); oir.push(() => o.removeEventListener(tipo, f, op)); }; let dedo = null, tecla = false;
  const fin = () => { dedo = null; tecla = false; S.soltar(); cambio?.(); };
  for (const o of new Set([el, boton].filter(Boolean))) {
    pon(o, "pointerdown", (e) => { if (dedo !== null || e.button > 0 || (o === el && !toca(e))) return; dedo = e.pointerId; try { o.setPointerCapture(e.pointerId); } catch {} if (o === el) mueve?.(e); S.empezar(); cambio?.(); e.stopImmediatePropagation(); }, true);
    if (o === el) pon(o, "pointermove", (e) => { if (e.pointerId === dedo) mueve?.(e); });
    for (const x of ["pointerup", "pointercancel", "lostpointercapture"]) pon(o, x, (e) => { if (e.pointerId === dedo) fin(); });
    pon(o, "keydown", (e) => { if (e.key !== " " && e.key !== "Enter") return; e.preventDefault(); if (e.repeat || tecla) return; tecla = true; S.empezar(); cambio?.(); }); pon(o, "keyup", (e) => { if (tecla && (e.key === " " || e.key === "Enter")) fin(); });
    pon(o, "touchstart", (e) => { if (o !== el || toca(e.changedTouches?.[0] ?? e)) e.preventDefault(); }, { passive: false });      // en una parte de un SVG, touch-action no hace nada
    pon(o, "blur", () => { if (tecla) fin(); }); pon(o, "contextmenu", (e) => e.preventDefault());          // en el celular, dejar el dedo abre un menú
    if (o.style) { o.style.touchAction = "none"; o.style.userSelect = "none"; o.style.webkitUserSelect = "none"; o.style.webkitTouchCallout = "none"; }
  }
  if (typeof document !== "undefined") pon(document, "visibilitychange", () => { if (document.hidden) fin(); });
  return { quitar() { for (const f of oir) f(); oir.length = 0; S.soltar(); } };
}
