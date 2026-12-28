// Reloj de mentira para revisar cuadro por cuadro: mientras no se para, todo corre normal. Al pararlo, el tiempo solo avanza cuando la prueba lo pide.
(() => {
  const P = performance, ahora = P.now.bind(P), fecha = Date.now, raf = requestAnimationFrame.bind(window), caf = cancelAnimationFrame.bind(window), sT = setTimeout.bind(window), cT = clearTimeout.bind(window), sI = setInterval.bind(window), cI = clearInterval.bind(window);
  let corre = true, corrido = 0, t = 0, base = 0, id = 1e6, cola = new Map(), relojes = new Map();
  const now = () => corre ? ahora() + corrido : t; P.now = now; Date.now = () => Math.round(fecha() - ahora() + now()); const D = Date; globalThis.Date = new Proxy(D, { construct: (o, a) => a.length ? new o(...a) : new o(D.now()) });
  globalThis.requestAnimationFrame = (f) => { const k = ++id; cola.set(k, f); if (corre) raf(() => { if (!corre || !cola.has(k)) return; cola.delete(k); f(now()); }); return k; };
  globalThis.cancelAnimationFrame = (k) => cola.delete(k);
  const pone = (f, ms, cada, a) => { const k = ++id, q = { f: typeof f === "function" ? () => f(...a) : () => {}, en: now() + Math.max(0, +ms || 0), cada, real: 0 }; relojes.set(k, q); if (corre) arma(k, q); return k; };
  const arma = (k, q) => { q.real = sT(() => { if (!corre || !relojes.has(k)) return; if (q.cada) { q.en = now() + q.cada; arma(k, q); } else relojes.delete(k); q.f(); }, Math.max(0, q.en - now())); };
  globalThis.setTimeout = (f, ms, ...a) => pone(f, ms, 0, a); globalThis.setInterval = (f, ms, ...a) => pone(f, ms, Math.max(4, +ms || 0), a); globalThis.clearTimeout = globalThis.clearInterval = (k) => { const q = relojes.get(k); if (q) { cT(q.real); relojes.delete(k); } };
  /* lo que se anima con CSS también se detiene y avanza con este reloj */
  const css = () => { for (const a of document.getAnimations()) { if (a.__t == null) { a.__t = t - (a.currentTime ?? 0); a.pause(); } a.currentTime = t - a.__t; try { const f = a.effect.getComputedTiming(); if (f.progress === null || t - a.__t >= f.endTime) a.finish(); } catch {} } };
  globalThis.__reloj = {
    para() { if (!corre) return; t = now(); corre = false; for (const q of relojes.values()) cT(q.real); }, get t() { return t; },
    sigue() { if (corre) return; corrido = t - ahora(); corre = true; for (const [k, q] of relojes) arma(k, q); for (const [k, f] of [...cola]) raf(() => { if (!cola.has(k)) return; cola.delete(k); f(now()); }); for (const a of document.getAnimations()) if (a.__t != null) { delete a.__t; a.play(); } },
    /** un cuadro de «ms»: primero los relojes que ya se cumplieron, luego los cuadros pedidos */
    async cuadro(ms = 1000 / 60, alFinal = null) {
      t += ms; for (let v = 0; v < 50; v++) { const L = [...relojes].filter(([, q]) => q.en <= t).sort((a, b) => a[1].en - b[1].en); if (!L.length) break; for (const [k, q] of L) { if (!relojes.has(k)) continue; if (q.cada) q.en = Math.max(q.en + q.cada, t + .01); else relojes.delete(k); try { q.f(); } catch (e) { console.error(e); } } }
      const F = [...cola]; cola = new Map(); for (const [, f] of F) try { f(t); } catch (e) { console.error(e); }
      css(); if (alFinal) alFinal(t); await new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); });      /* deja pasar las promesas */
    },
  };
})();
