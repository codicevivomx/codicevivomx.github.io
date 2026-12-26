// La mano en esta pieza: pone las zonas que se agarran donde está cada cosa y le pasa el dedo a Maitl (tacto.json), que decide topes, muescas
// y cuánto cede. Las flechas del teclado mueven lo mismo. Y lo demás que se ve también responde: el vidrio suena, el agua se mece, la liga
// ya puesta brinca y dice por qué no se mueve.
import { CM_POR_ML, R_FUERA } from "./dibujo.js";

export const conMano = () => (/** @type {any} */ P) => {
  const CT = () => P.motores.Maitl.CT, HI = () => P.motores.hilos, V = () => P.motores.Tlahcuilo, v = () => P.motores.Tlamatini.v, hilos = [P.$("cuelga0"), P.$("cuelga1")], liga = P.$("liga"), ojo = P.$("ojo"), app = P.$("app");
  const nombre = { t1: "la piedra", t2: "el tornillo", t3: "la primera", t4: "la segunda" };
  let toco = false, dijo = false, enOjo = false, aviso = 0, ya = 0;
  const nota = P.$("aviso"), decir = (t) => { nota.textContent = t; };       // lo escribe esta pieza o el cuaderno: se ve un rato y se va
  new MutationObserver(() => { if (!nota.textContent) return; const libro = nota.textContent.startsWith("Guardado") && document.querySelector("#barra .cv-amatl-boton"); if (libro) { libro.dataset.guardo = "si"; window.setTimeout(() => { delete libro.dataset.guardo; nota.textContent = ""; }, 1800); return; } nota.dataset.ver = "si"; clearTimeout(aviso); aviso = window.setTimeout(() => { delete nota.dataset.ver; window.setTimeout(() => { if (!nota.dataset.ver) nota.textContent = ""; }, 300); }, 2600); }).observe(nota, { childList: true });
  const coloca = (el, x, y, w, h) => { el.style.transform = `translate(${(x - w / 2).toFixed(1)}px, ${(y - h / 2).toFixed(1)}px)`; el.style.width = w.toFixed(1) + "px"; el.style.height = h.toFixed(1) + "px"; };

  /** un dedo sobre una zona. mueve(dx, dy) en píxeles desde el último aviso; un toque que casi no se mueve también se avisa */
  function arrastra(el, { toma, mueve, suelta, toca }) {
    let d = null;
    el.addEventListener("pointerdown", (e) => { if (d) return; d = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, lejos: 0, t: e.timeStamp }; try { el.setPointerCapture(e.pointerId); } catch { /* sin captura: igual sirve */ } toma?.(e); V().despierta(); });
    el.addEventListener("pointermove", (e) => { if (!d || d.id !== e.pointerId) return; d.lejos = Math.max(d.lejos, Math.hypot(e.clientX - d.x0, e.clientY - d.y0)); mueve?.(e.clientX - d.x, e.clientY - d.y); d.x = e.clientX; d.y = e.clientY; V().despierta(); });
    const fin = (e) => { if (!d || (e.pointerId !== undefined && d.id !== e.pointerId)) return; const q = d; d = null; const corto = q.lejos < (e.timeStamp - q.t < 800 ? 7 : 3);      // un toque es no haberse movido, dure lo que dure
      if (corto && e.type === "pointerup") toca?.(q.x, q.y); suelta?.(corto); };
    for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) el.addEventListener(t, fin); addEventListener("blur", fin);
  }
  /** un toque sobre la probeta: qué hay ahí */
  function tocar(x, y) {
    const t = V().tubos().map((q) => ({ q, d: Math.abs(V().px(q.x, 10)[0] - x) })).sort((a, b) => a.d - b.d)[0]; if (!t || t.d > (R_FUERA + 0.35) * V().k) return;
    const id = t.q.id; if (v().elige) { P.motores.Caquiztli.S.suena("vidrio.toca", { fuerza: 0.6 }); P.poner("eleccion", id); return; }
    const mL = V().mLen(y), l = P.E["liga_" + id];
    if (l !== undefined && v().marca !== "liga_" + id && Math.abs(mL - l) * CM_POR_ML * V().k < 16) { V().tiembla("liga_" + id); P.motores.Caquiztli.S.suena("liga.brinca", { fuerza: 0.5 }); decir("Tu liga se queda ahí: es lo que creíste."); return; }
    P.momento({ que: Math.abs(mL - t.q.c.mL) < 2.5 ? "toca_agua" : "toca_vidrio", donde: id, fuerza: 0.35 });
  }

  hilos.forEach((el, i) => {
    const id = () => V().tubos()[i]?.id, c = () => "hilo_" + id();
    arrastra(el, { toma() { HI().tomar(c()); }, toca(x, y) { HI().ladear(c(), 1); tocar(x, y); },
      mueve(dx, dy) {
        HI().empujar(c(), -dy / V().k * 1.25); HI().ladear(c(), dx / V().k);
        if (dy > 1 && v().marca && v().marca === "liga_" + id() && performance.now() - ya > 1500) { ya = performance.now(); V().tiembla(v().marca); P.$("texto").textContent = "Primero la liga: toca el tubo a la altura donde creas que llegará el agua."; V().medir(); }
        if (dy < -4 && P.estado()["cubierto_" + id()] && HI().topeDe(c()) > 0 && performance.now() - ya > 4000) { ya = performance.now(); decir("Déjala dentro: si la sacas, el agua vuelve a bajar."); }
      },
      suelta() { HI().soltar(c()); } });
    el.addEventListener("keydown", (e) => { const s = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 4, PageDown: -4 }[e.key]; if (s) { e.preventDefault(); P.poner(c(), P.E[c()] + s * 0.8); } else if ((e.key === "Enter" || e.key === " ") && v().elige) { e.preventDefault(); P.poner("eleccion", id()); } });
  });
  const ligaA = (py) => { const m = V().mLen(py); if (Math.abs(m - P.E[v().marca]) * CM_POR_ML * V().k > 26) CT().poner(v().marca, m); };
  // un toque sobre el tubo la pone justo ahí; un toque en el número, sin moverla, no cuenta como predicción
  arrastra(liga, { toca(x, y) { const t = V().tubos().find((q) => v().marca === "liga_" + q.id); dijo = !!t && Math.abs(V().px(t.x, 10)[0] - x) < R_FUERA * V().k + 6; if (dijo) CT().poner(v().marca, V().mLen(y)); }, toma(e) { toco = true; CT().tomar(v().marca); ligaA(e.clientY); }, mueve(_x, dy) { if (v().marca) CT().empujar(v().marca, -dy / V().k / CM_POR_ML); },
    suelta(corto) { const m = v().marca; if (!m) return; CT().soltar(m); if (corto && !dijo) { toco = false; V().tiembla(m); P.$("texto").textContent = "Arrastra la liga, o toca el tubo a la altura donde creas que llegará el agua."; V().medir(); return; } CT().poner(m, Math.min(80, Math.max(45, Math.round(P.E[m])))); toco = false; P.motores.Tlamatini.marcar(P.E[m]); } });
  liga.addEventListener("keydown", (e) => { const s = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 }[e.key], m = v().marca; if (s && m) { e.preventDefault(); toco = true; CT().poner(m, Math.round(P.E[m]) + s); } else if (m && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toco = false; P.motores.Tlamatini.marcar(P.E[m]); hilos[V().tubos().length - 1].focus(); } });
  arrastra(ojo, { toma() { enOjo = true; CT().tomar("ojos"); }, mueve(_x, dy) { CT().empujar("ojos", -dy / V().pxOjo()); }, suelta() { enOjo = false; CT().soltar("ojos"); if (Math.abs(P.E.ojos) < 3) P.poner("ojos", 0); } });      // cerca basta: encaja
  ojo.addEventListener("keydown", (e) => { const s = { ArrowUp: 1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key]; if (s) { e.preventDefault(); CT().poner("ojos", Math.abs(P.E.ojos + 2 * s) < 1.5 ? 0 : P.E.ojos + 2 * s); } });
  // el vaso se inclina jalándolo hacia abajo o hacia la probeta; el gotero suelta gotas con el dedo encima y saca agua si se baja
  const vaso = P.$("vaso"), gotero = P.$("gotero"), VI = () => P.motores.vierte;
  arrastra(vaso, { mueve(dx, dy) { VI().inclina(dy - dx); }, suelta() { VI().derecho(); } });
  arrastra(gotero, { toma() { VI().apreta(); }, mueve(_x, dy) { VI().mueve(dy / V().k); }, suelta() { VI().suelta(); } });
  for (const el of [vaso, gotero]) el.addEventListener("keydown", (e) => { const s = { ArrowUp: 0.5, ArrowRight: 0.5, PageUp: 5, ArrowDown: -0.5, ArrowLeft: -0.5, PageDown: -5 }[e.key]; if (s) { e.preventDefault(); VI().da(s); } });
  arrastra(P.$("agua"), { toca: tocar });

  return {
    nombre: "mano", get toco() { return toco; }, get enOjo() { return enOjo; },
    dibujar() {
      const D = V(); if (!D.cam) return; const T = D.tubos(), p = v(), e = parseFloat(getComputedStyle(app).getPropertyValue("--e")) || 1;
      hilos.forEach((el, i) => {
        const t = T[i], ver = !!t && !!p.jala?.includes(t.id) || !!t && p.marca === "liga_" + t.id; if (el.hidden === ver) el.hidden = !ver; if (!ver) return;
        const [x, y] = D.px(t.x, t.c.y); coloca(el, x, y, Math.max(p.marca ? 90 : 110, Math.min(3.4, T.length > 1 ? 3.7 : 9) * D.k), (t.c.arriba_cm - t.c.abajo_cm) * D.k + 50); el.setAttribute("aria-valuenow", String(Math.round((t.c.y - 6.6) / 18.15 * 100))); const n = `Altura de ${nombre[t.id]}`; if (el.getAttribute("aria-label") !== n) el.setAttribute("aria-label", n);
      });
      for (const el of [vaso, gotero]) { const ver = p.sirve === el.id; if (el.hidden === ver) el.hidden = !ver; if (ver) { const q = VI().agarre(D.px, D.k); coloca(el, q.x, q.y, q.w, q.h); el.setAttribute("aria-valuenow", String(Math.round(P.E.agua))); } }
      const m = p.marca, tl = T.find((t) => m === "liga_" + t.id); if (liga.hidden === !!tl) liga.hidden = !tl;
      if (tl) { const a = D.px(tl.x, 80 * CM_POR_ML)[1], b = D.px(tl.x, 45 * CM_POR_ML)[1], [x] = D.px(tl.x, 60 * CM_POR_ML); coloca(liga, x + 36 * e, (a + b) / 2, 2 * R_FUERA * D.k + 90 * e, b - a + 58 * e); liga.setAttribute("aria-valuenow", String(Math.round(P.E[m]))); }      // todo el tubo sirve: basta tocar a la altura que se cree
      if (ojo.hidden === !!p.ojo) ojo.hidden = !p.ojo;
      if (p.ojo) { const o = D.ojoEn(T[0]), h = D.hueco; coloca(ojo, (o.x + D.px(T[0].x, 10)[0]) / 2 + 12 * e, (h.arriba + h.abajo) / 2, o.x - D.px(T[0].x - R_FUERA, 10)[0] + 60 * e, h.abajo - h.arriba); ojo.setAttribute("aria-valuenow", String(Math.round(P.E.ojos))); ojo.setAttribute("aria-valuetext", Math.abs(P.E.ojos) < 0.6 ? "A la altura del agua" : P.E.ojos > 0 ? "Más arriba que el agua" : "Más abajo que el agua"); }
    },
  };
};
