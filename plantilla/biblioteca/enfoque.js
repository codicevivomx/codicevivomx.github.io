// enfoque.js — «Lo que verás» que se usa: la foto por el ocular empieza desenfocada y se enfoca girando el tornillo
// micrométrico (una perilla dibujada con los colores del microscopio de la demo). Sin three.js ni código de la demo:
// la foto, un filtro CSS (blur) y un SVG. Se gira con dedo o mouse (arrastre en círculo y rueda) y con teclado
// (flechas, RePág/AvPág, Inicio/Fin). Cada marca de la escala que pasa es un clic: vibración si el cel la tiene, sin sonido.
const VUELTAS = 2;      // recorrido completo del tornillo, de tope a tope
const FOCO = 0.5;       // el punto de foco está a la mitad del recorrido: si te pasas, se vuelve a desenfocar
const INICIO = 0.1;     // siempre arranca igual: desenfocada, del lado de abajo
const NITIDO = 0.03;    // margen alrededor del foco que ya cuenta como «enfocada» (±22° de giro)
const CASI = 0.12;
const RAYAS = 50;       // marcas de la escala (7.2° cada una)
const TEXTO = { enfocada: "Enfocada", casi: "Casi enfocada", desenfocada: "Desenfocada" };

// La perilla: montura crema (el cuerpo del microscopio), disco negro moleteado con su escala blanca y una marca fija
// arriba. La luz (degradado y brillo) no gira; giran el moleteado, la escala y el centro.
export function perillaSVG() {
  let rayas = "";
  for (let i = 0; i < RAYAS; i++) {
    const a = (i / RAYAS) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), r1 = i % 5 ? 26.5 : 22.5, r2 = 32;
    rayas += `M${(50 + r1 * c).toFixed(2)} ${(50 + r1 * s).toFixed(2)}L${(50 + r2 * c).toFixed(2)} ${(50 + r2 * s).toFixed(2)}`;
  }
  return `<svg class="perilla-svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="pe-montura" cx="38%" cy="30%" r="78%"><stop offset="0" stop-color="#fdf2d4"/><stop offset=".72" stop-color="#efe2c1"/><stop offset="1" stop-color="#bba893"/></radialGradient>
      <radialGradient id="pe-cara" cx="40%" cy="34%" r="72%"><stop offset="0" stop-color="#2e3138"/><stop offset=".6" stop-color="#1f2027"/><stop offset="1" stop-color="#16171d"/></radialGradient>
    </defs>
    <circle cx="50" cy="50" r="48.6" fill="url(#pe-montura)" stroke="#111318" stroke-width="1.8"/>
    <path d="M50 8.4L46.6 2.6h6.8z" fill="#111318"/>
    <circle cx="50" cy="50" r="42" fill="#1f2027" stroke="#0b0c0f" stroke-width="1.6"/>
    <circle cx="50" cy="50" r="36.6" fill="url(#pe-cara)"/>
    <g class="perilla-giro"><g class="perilla-invita">
      <circle cx="50" cy="50" r="40" fill="none" stroke="#3b3e46" stroke-width="2.8" stroke-dasharray="1.6 1.5416"/>
      <path d="${rayas}" fill="none" stroke="#f1ece0" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="6.5" fill="#181920" stroke="#3b3e46" stroke-width="1.2"/>
      <circle cx="50" cy="20.5" r="1.6" fill="#f1ece0"/>
    </g></g>
    <ellipse cx="39" cy="31" rx="19" ry="9" fill="#fff" opacity=".08" transform="rotate(-32 39 31)"/>
  </svg>`;
}

// caja: el <figure> que trae .ocular img, .perilla, .perilla-giro y .enfoque-mensaje
export function montarEnfoque(caja) {
  const img = caja.querySelector(".ocular img"), perilla = caja.querySelector(".perilla"), giro = perilla.querySelector(".perilla-giro");
  let v = INICIO, raya = marca(v), ultimo = 0, logrado = false, pendiente = false, arrastre = null;

  function marca(x) { return Math.round(x * VUELTAS * RAYAS); }
  function vibra(p) { const n = performance.now(); if (n - ultimo < 30) return; ultimo = n; try { navigator.vibrate?.(p); } catch {} }
  function pinta() {
    pendiente = false;
    const sigma = (img.clientWidth || 300) * 0.035 * Math.min(1, Math.abs(v - FOCO) / 0.4);
    img.style.filter = sigma < 0.2 ? "none" : `blur(${sigma.toFixed(2)}px)`;
    giro.setAttribute("transform", `rotate(${(v * VUELTAS * 360).toFixed(2)} 50 50)`);
  }
  function estado() {
    const d = Math.abs(v - FOCO), e = d <= NITIDO ? "enfocada" : d <= CASI ? "casi" : "desenfocada";
    caja.dataset.foco = e;
    perilla.setAttribute("aria-valuenow", String(Math.round(v * 100)));
    perilla.setAttribute("aria-valuetext", TEXTO[e]);
    if (e === "enfocada" && !logrado) {
      logrado = true; caja.dataset.logrado = "";
      try { navigator.vibrate?.([14, 60, 14]); } catch {}
    }
  }
  function fija(nuevo) {
    nuevo = Math.min(1, Math.max(0, nuevo));
    if (nuevo === v) { if (nuevo === 0 || nuevo === 1) vibra(20); return; }   // en el tope: un golpe más fuerte
    v = nuevo;
    const r = marca(v); if (r !== raya) { raya = r; vibra(6); }               // pasó una marca de la escala: clic
    estado();
    if (!pendiente) { pendiente = true; requestAnimationFrame(pinta); }
  }

  // arrastre en círculo alrededor del centro de la perilla (cerca del centro no cuenta: el ángulo brinca)
  const angulo = (e) => {
    const r = perilla.getBoundingClientRect(), x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
    return { a: Math.atan2(y, x), lejos: Math.hypot(x, y) > r.width * 0.14 };
  };
  perilla.addEventListener("pointerdown", (e) => {
    if (e.button > 0) return;
    perilla.setPointerCapture?.(e.pointerId);   // el navegador la enfoca solo (sin anillo de teclado)
    arrastre = angulo(e).a; caja.dataset.tocada = ""; perilla.dataset.agarrada = "";
  });
  perilla.addEventListener("pointermove", (e) => {
    if (arrastre === null) return;
    const { a, lejos } = angulo(e), d = Math.atan2(Math.sin(a - arrastre), Math.cos(a - arrastre));
    arrastre = a;
    if (lejos) fija(v + d / (2 * Math.PI * VUELTAS));
  });
  const suelta = () => { arrastre = null; delete perilla.dataset.agarrada; };
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((t) => perilla.addEventListener(t, suelta));
  perilla.addEventListener("wheel", (e) => { e.preventDefault(); caja.dataset.tocada = ""; fija(v - Math.sign(e.deltaY) * 0.01); }, { passive: false });
  perilla.addEventListener("keydown", (e) => {
    const paso = { ArrowRight: 0.01, ArrowUp: 0.01, ArrowLeft: -0.01, ArrowDown: -0.01, PageUp: 0.1, PageDown: -0.1 }[e.key];
    if (paso === undefined && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault(); caja.dataset.tocada = "";
    fija(e.key === "Home" ? 0 : e.key === "End" ? 1 : Math.round((v + paso) * 100) / 100);
  });

  // cuando la sección aparece, la perilla «invita» con un vaivén corto (sin movimiento reducido)
  if ("IntersectionObserver" in window) {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { caja.dataset.visto = ""; ob.disconnect(); } }, { threshold: 0.6 });
    ob.observe(perilla);
  }
  estado(); pinta();
}
