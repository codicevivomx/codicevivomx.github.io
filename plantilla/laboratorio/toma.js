// La escena de una cartelera: un clip que se repite sin que se note el salto, con dos copias que se relevan. La usan el laboratorio y la muestra.
const el = (tag, clase = "") => { const e = document.createElement(tag); e.className = clase; return e; };
/** ruta: la del clip, sin extensión (.mp4 y .webp) · quieto: solo la imagen. Devuelve la capa, con anda() y para() */
export function crearToma(ruta, { quieto = false, clase = "capa" } = {}) {
  const c = el("div", clase); if (quieto) { const i = el("img"); i.src = ruta + ".webp"; i.alt = ""; c.append(i); return Object.assign(c, { anda() {}, para() {} }); }
  const uno = () => { const v = el("video"); v.muted = v.playsInline = true; v.preload = "auto"; v.src = ruta + ".mp4"; v.setAttribute("aria-hidden", "true"); c.append(v); return v; };
  let v = uno(), w = null, reloj = 0; v.poster = ruta + ".webp"; v.className = "va"; v.play().catch(() => {}); c.anda = () => { v.play().catch(() => {}); if (!reloj) vigila(); }; c.para = () => { cancelAnimationFrame(reloj); reloj = 0; for (const x of c.children) x.pause(); };
  const vigila = () => { reloj = 0; if (!c.isConnected) return; const fin = v.duration || 1e9; if (v.currentTime > fin - 1.6 && !w) w = uno(); if (w && v.currentTime > fin - 0.6 && !w.className) { w.className = "va"; v.className = "no"; w.play().catch(() => {}); const viejo = v; v = w; setTimeout(() => { viejo.removeAttribute("src"); viejo.load(); viejo.remove(); w = null; }, 560); } reloj = requestAnimationFrame(vigila); };
  reloj = requestAnimationFrame(vigila); return c;
}
