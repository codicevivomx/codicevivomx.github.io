// Medir de verdad: cuánto tarda un cuadro, no cuántos alcanza a enseñar la pantalla (una de 120 nunca dice más de 120). Se dibujan varios seguidos y se le pide a la
// tarjeta un punto de la imagen: no contesta hasta que acabó todos.
const pinta = () => new Promise((ok) => requestAnimationFrame(ok)), r1 = (x) => Math.round(x * 10) / 10;
export function medidor({ S, monta, motor, armo, gira, juega, aBrazos }) {
  const px = new Uint8Array(4);
  async function ms(f) { const { E, R } = motor(), gl = R.getContext(), fin = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); let i = 0; const una = () => { f(i++); E.cuadro(performance.now()); }; await pinta(); for (let k = 0; k < 6; k++) una(); fin(); await pinta(); const L = []; const t1 = performance.now(); while (L.length < 5 || (performance.now() - t1 < 700 && L.length < 40)) { const t0 = performance.now(); for (let k = 0; k < 4; k++) una(); fin(); L.push((performance.now() - t0) / 4); await pinta(); if (performance.now() - t1 > 6000) break; } L.sort((a, b) => a - b); return r1(L[L.length >> 1]); }
  return {
    async uno() { await monta(); const { E, R } = motor(); const a = await ms((i) => gira(Math.sin(i * .05) * .3)); aBrazos(); const b = await ms((i) => juega(Math.sin(i * .4) * .02)); return { motor: S.motor, nivel: S.nivel, gira: a, juega: b, tri: E.modelo.triangulos(), armar: armo(), dpr: R.getPixelRatio(), escala: E.escala }; },
    /** cuántas balanzas a la vez caben en un cuadro de 60 por segundo. acomoda: pone la cámara para que se vean todas */
    async fuerza(acomoda, avisa) {
      await monta(); const { E } = motor(); let bien = 0, ultimo = 0; for (const lado of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) { const L = []; for (let j = 0; j < lado; j++) for (let i = 0; i < lado; i++) if (i || j) L.push([(i % 2 ? 1 : -1) * Math.ceil(i / 2) * .52, j * .44]); const b = E.multiplica(L); acomoda(b); E.cuadro(performance.now()); const t = await ms((i) => acomoda(b, Math.sin(i * .05) * .04)); avisa(lado * lado, t); if (t > 16.7) { ultimo = t; break; } bien = lado * lado; ultimo = t; } return { n: bien, ms: ultimo, tri: E.modelo.triangulos() };
    },
    texto: (L) => [`Balanza, ${innerWidth}×${innerHeight} @${devicePixelRatio}`, ...L.map((r) => `${r.motor} ${r.nivel}: cámara ${r.gira} ms (caben ${Math.floor(16.7 / r.gira)} a 60), pesa ${r.juega} ms (caben ${Math.floor(16.7 / r.juega)}), ${r.tri} tri, armar ${r.armar} ms, dpr ${r.dpr}${r.escala < 1 ? `, bajó a ${r.escala}` : ""}`), navigator.userAgent].join("\n"),
  };
}
