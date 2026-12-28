// El ojo del motor: corre visual.js mientras la pieza se usa. Lee la imagen TERMINADA, ya chica, sin frenar a la tarjeta, y vigila la cámara en cada cuadro. Si algo se quema y tiene permiso, baja la luz (motor/cede.js).
// Apagado no hace nada: ni memoria, ni lecturas. No sabe de ninguna pieza; quien lo usa le presta su cámara, dónde están los botones y qué causa hay.
import { quemado, Vigia, LIMITES } from "./visual.js";
import { uCede, cuanto, luzDe, sale, HOMBRO } from "../motor/cede.js";

const TRES = 3, CADA = 450, META = 245, TOPE = 6;
/** renderer: el de la pieza · hombro(): cuál usa la pintura de ahora · interfaz(): cajas de botones y hojas en px · pinta(): hay que volver a dibujar · ancho(): px de la pantalla */
export function crearOjo({ renderer, hombro = () => HOMBRO.antes, interfaz = () => [], pinta = () => {}, ancho = () => innerWidth }) {
  const gl = renderer.getContext(); let on = false, luz = false, C = null, vuelve = null, vigia = null, ult = 0, pide = false, meta = 0, raf = 0, hace = 0, n = 0;
  const dice = { mancha: 0, total: 0, donde: null, cede: 0, pide: 0, camara: null, lecturas: 0, ms: 0 };
  const lienzo = (w, h) => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.getContextAttributes().alpha ? gl.RGBA8 : gl.RGB8, w, h); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h }; };
  function arma(W, H) { suelta(); const L = [lienzo(W, H)]; for (let i = 1; i <= TRES; i++) L.push(lienzo(Math.max(1, W >> i), Math.max(1, H >> i))); const b = gl.createBuffer(), u = L.at(-1); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, b); gl.bufferData(gl.PIXEL_PACK_BUFFER, u.w * u.h * 4, gl.STREAM_READ); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); C = { W, H, L, b, d: new Uint8Array(u.w * u.h * 4) }; }
  function suelta() { if (!C) return; for (const x of C.L) { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); } gl.deleteBuffer(C.b); if (vuelve) gl.deleteSync(vuelve.s); C = vuelve = null; }
  /** pide la imagen de este cuadro: se achica en la tarjeta, a la mitad cada vez (cada punto es el promedio de 64), y llega uno o dos cuadros después */
  function toma() {
    const W = gl.drawingBufferWidth, H = gl.drawingBufferHeight; if (!W || !H) return; if (C?.W !== W || C?.H !== H) arma(W, H);
    gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, C.L[0].f); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST);      /* el lienzo trae varias muestras por punto: primero se juntan, del mismo tamaño */
    for (let i = 1; i < C.L.length; i++) { const a = C.L[i - 1], b = C.L[i]; gl.bindFramebuffer(gl.READ_FRAMEBUFFER, a.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, b.f); gl.blitFramebuffer(0, 0, a.w, a.h, 0, 0, b.w, b.h, gl.COLOR_BUFFER_BIT, gl.LINEAR); }
    const u = C.L.at(-1); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, u.f); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, C.b); gl.readPixels(0, 0, u.w, u.h, gl.RGBA, gl.UNSIGNED_BYTE, 0); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    vuelve = { s: gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0), k: uCede.value }; gl.flush(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); renderer.resetState();
  }
  function llega() {
    if (!vuelve) return; const s = gl.clientWaitSync(vuelve.s, 0, 0); if (s === gl.TIMEOUT_EXPIRED) return; const k = vuelve.k; gl.deleteSync(vuelve.s); vuelve = null; const u = C.L.at(-1), t0 = performance.now();
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, C.b); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, C.d); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    const d = new Uint8Array(C.d.length), f = u.w * 4; for (let y = 0; y < u.h; y++) d.set(C.d.subarray((u.h - 1 - y) * f, (u.h - y) * f), y * f);      // la tarjeta empieza por abajo
    const I = { d, w: u.w, h: u.h, n: 4 }, q = quemado(I, { W: ancho(), interfaz: interfaz() }); Object.assign(dice, { mancha: q.mancha, total: q.total, donde: q.donde, pasa: q.pasa, lecturas: dice.lecturas + 1, pide: pideLuz(I, q, k) }); if (luz && Math.abs(dice.pide - meta) > (dice.pide > meta ? .02 : .15)) { meta = dice.pide; hace = performance.now(); mueve(); } dice.ms = performance.now() - t0;
  }
  /** cuánto tendría que ceder la luz para que lo quemado quede debajo del límite. Se deshace lo que ya cedió y se vuelve a calcular: así no sube y baja buscando */
  function pideLuz(I, q, k) {
    const h = hombro(), V = new Uint32Array(256), N = I.w * I.h, { M, w } = q.mapa; let casi = 0;
    /* cuenta lo plano y muy claro: lo que hoy se quema y lo que se quemaría si la luz no hubiera cedido */
    for (let i = 0, p = 0; i < N; i++, p += 4) { const v = Math.min(I.d[p], I.d[p + 1], I.d[p + 2]); if (M.length === N && M[i] || k > 0 && v > 200 && plano(I, i, w)) V[v]++; }
    const tope = LIMITES.quemado.mancha / 100 * N; for (let v = 255; v > 200; v--) { casi += V[v]; if (casi > tope) { const m = luzDe(v, k, h); return sale(m, 0, h) < LIMITES.quemado.desde ? 0 : Math.min(TOPE, cuanto(m, META, h)); } } return 0;
  }
  const plano = (I, i, w) => { const x = i % w; if (x < 2 || x > w - 3 || i < 2 * w || i >= I.d.length / 4 - 2 * w) return false; const p = i * 4 + 1, v = I.d[p]; return Math.abs(I.d[p - 8] - v) < 3 && Math.abs(I.d[p + 8] - v) < 3 && Math.abs(I.d[p - 8 * w] - v) < 3 && Math.abs(I.d[p + 8 * w] - v) < 3; };
  /** la luz no brinca: llega a su lugar en poco más de un segundo */
  function mueve() { if (raf) return; let a = performance.now(); raf = requestAnimationFrame(function f(t) { const dt = Math.min(60, t - a); a = t; const d = meta - uCede.value, p = d * (1 - Math.exp(-dt / 320)); uCede.value = Math.abs(d) < .01 ? meta : uCede.value + p; dice.cede = uCede.value; pinta(); raf = uCede.value === meta ? 0 : requestAnimationFrame(f); }); }
  return {
    dice, get on() { return on; }, get luz() { return luz; }, get vigia() { return vigia; },
    prende(si) { on = !!si; vigia = on ? new Vigia() : null; dice.lecturas = 0; ult = 0; if (!on) { suelta(); this.solo(false); } else pinta(); },
    /** que la luz se ajuste sola */ solo(si) { luz = !!si; if (luz && !on) this.prende(true); if (!luz && (uCede.value || meta)) { meta = 0; mueve(); } ult = 0; if (luz) pinta(); },
    /** ya se dibujó un cuadro. Hay que llamarlo en el mismo turno: después, el lienzo ya no guarda la imagen. cam: la cámara · causa: por qué se movería */
    tras(cam, causa = null, ahora = performance.now()) {
      if (!on) return; llega(); if (cam) { const p = cam.position, q = cam.quaternion; vigia.mira({ t: ahora, camara: { p: [p.x, p.y, p.z], q: [q.x, q.y, q.z, q.w], fov: cam.fov }, causa }); if (vigia.C.length > 900) vigia.C.splice(0, 300); }
      if (!vuelve && ahora - ult > (raf ? 220 : CADA)) { ult = ahora; toma(); n++; pide = false; } else pide = true;
    },
    /** cada tanto, aunque nada se mueva: recoge lo que falte. true: falta mirar cómo quedó la imagen quieta, y hay que volver a ponerla */ revisa() { if (!on) return false; llega(); if (pide && !vuelve && performance.now() - ult > CADA) { pide = false; ult = 0; return true; } return false; },
    suelta,
  };
}
