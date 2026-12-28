// ¿Y si…? (beta): la misma moneda en la Tierra y en la Luna, en la balanza REAL. El alumno la pesa, predice, cambia SOLO la gravedad, compara y explica.
// La gravedad entra a los motores que la usan: Ollin (el brazo) y Maitl (lo que cae). Nadie le dice a la balanza qué marcar: sale de sus cuentas.
// Siempre se dice que es un modo hipotético. Luna: 1.62 m/s², NASA, Moon Fact Sheet (NSSDC), nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html
const $ = (x) => document.getElementById(x), G = { tierra: 9.80665, luna: 1.62 }, FUENTE = "Gravedad de la Luna: 1.62 m/s². NASA, Moon Fact Sheet.";
let A = null, P = null, acto = "pesar", prediccion = null, medida = null, lugar = "tierra", desde = 0, listaLuna = false, empujo = false, viaje = 0; const EF = { sombra: true, vidrio: true, reflejos: true, luz: true };
const OPCIONES = [["menos", "Menos: 1.7 g", "la sexta parte"], ["igual", "Lo mismo: 10.3 g", "la gravedad no la cambia"], ["mas", "Más: 62.4 g", "seis veces más"]];
const newton = (g) => (P.MUESTRAS().moneda_10.masa_g / 1000 * g).toFixed(3).replace(/0$/, "");
/** lo único que cambia: la gravedad (y, para que se vea dónde estamos, el cuarto y su luz) */
function lleva(a) { lugar = a; globalThis.__gravedad?.(G[a]); globalThis.__gravedadMaitl?.(G[a] === G.tierra ? 9.81 : G[a]); globalThis.__motor.pon({ mundo: a }); if (!EF.luz) globalThis.__motor.U?.E.efecto?.("luz", false); empujo = false; pinta(); P.cambio();
  // ya que se ve el lugar, la aguja se sacude: el mismo empujón en los dos, para comparar cómo regresa. Medido: vuelve a pasar por su lugar en 0.4 s en la Tierra y en 1.3 s en la Luna
  const mio = ++viaje; (globalThis.__relojes?.luego ?? setTimeout)(() => { if (mio !== viaje) return; P.E.golpe += 8; empujo = true; desde = performance.now(); P.cambio(); }, 900);
}
function predice() {
  acto = "predice"; const h = A.hoja(`<h2 class="tit">En la Luna, la gravedad es la sexta parte. ¿Qué marcaría la balanza con la misma moneda?</h2><div class="lista">${OPCIONES.map(([k, n]) => `<button type="button" class="boton fila" data-k="${k}"><span>${n}</span></button>`).join("")}</div>`, "elige");
  h.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; prediccion = b.dataset.k; acto = "cambia"; A.cierraHoja(); A.va("completa"); }); P.cambio();
}
const RAZONES = [["parejo", "La Luna jala menos a la moneda y también a las pesas, por igual.", ""], ["nada", "En la Luna no hay gravedad.", "Sí hay, pero es la sexta parte. Si no hubiera, nada se quedaría en el platillo."], ["masa", "La moneda perdió masa en el viaje.", "Es la misma moneda: tiene el mismo metal aquí y allá. Eso es su masa."]];
function explica() {
  acto = "explica"; const h = A.hoja(`<h2 class="tit">¿Por qué marca lo mismo?</h2><div class="lista">${RAZONES.map(([k, n]) => `<button type="button" class="boton fila" data-k="${k}"><span>${n}</span></button>`).join("")}</div><p class="chica" id="y-dice" role="status" hidden></p>`, "elige");
  h.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; if (b.dataset.k === "parejo") { acto = "fin"; A.cierraHoja(); return; } b.disabled = true; const p = $("y-dice"); p.hidden = false; p.textContent = RAZONES.find((r) => r[0] === b.dataset.k)[2]; }); P.cambio();
}
function reinicia() { acto = "pesar"; prediccion = medida = null; listaLuna = false; lleva("tierra"); for (const c of Object.keys(P.PESAS)) P.moverPesa(c, 0, true); A.elige("moneda_10"); }
const manoTxt = () => (globalThis.__manos?.cual === "personaje" ? "Mano: la mía" : "Mano: holograma"), cambiaMano = () => { const M = globalThis.__manos; M.pon(M.cual === "personaje" ? "holograma" : "personaje"); P.cambio(); };
const enLuna = () => ["mira", "compara", "explica", "fin"].includes(acto);

globalThis.__guion = {
  inicia(a) {
    A = a; P = a.P; document.body.classList.add("y-si"); $("cara").insertAdjacentHTML("beforeend", `<p class="y-hip" id="y-hip">¿Y si…? · Es hipotético</p><div class="y-tabla superficie" id="y-tabla" hidden></div><svg class="y-flechas" id="y-flechas" aria-hidden="true" hidden></svg>`);
  },
  /** qué dice en cada acto. null: lo de siempre (llevar la aguja al 0) */
  dice(s) {
    const g = s.lectura.toFixed(1);
    if (acto === "pesar") { if (s.muestra === "ninguna") return ["Primero, en la Tierra", !P.M()?.sostiene() ? "Lleva la moneda al platillo con tu mano." : A.haciaDonde(), [["sobre", manoTxt(), cambiaMano]]]; if (!s.en_cero || !s.carga) return null; return [`En la Tierra marca ${g} g`, "La aguja está en 0. Anótalo para compararlo.", [["principal", `Anotar ${g} g`, () => { medida = s.lectura; predice(); }]]]; }
    if (acto === "predice") return ["¿Y si estuviera en la Luna?", "Son la misma balanza y la misma moneda.", []];
    if (acto === "cambia") return ["Cambia solo la gravedad", "De 9.81 a 1.62 m/s². Las pesas se quedan donde están.", [["principal", "Llevarla a la Luna", () => { A.va("completa"); acto = "mira"; lleva("luna"); }]]];
    if (acto === "mira") { if (empujo && s.en_cero && performance.now() - desde > 3400) { acto = "compara"; listaLuna = true; pinta(); } else return ["La aguja se mueve…", "En la Luna regresa más despacio. ¿A qué número?", []]; }
    if (acto === "compara") return [`Marca lo mismo: ${g} g`, prediccion === "igual" ? "Es lo que dijiste. Mira los jalones: cambiaron los dos." : `Dijiste ${prediccion === "menos" ? "que menos" : "que más"}. Mira los jalones: cambiaron los dos.`, [["sobre", lugar === "luna" ? "Ver la Tierra" : "Ver la Luna", () => lleva(lugar === "luna" ? "tierra" : "luna")], ["principal", "Explícalo", explica]]];
    if (acto === "explica") return ["Explícalo", "", []];
    return ["La balanza compara", "La Luna jala la sexta parte a la moneda y a las pesas, por igual. Cambió su peso, no su masa.", [["sobre", "Otra vez", reinicia], ["principal", lugar === "luna" ? "Ver la Tierra" : "Ver la Luna", () => lleva(lugar === "luna" ? "tierra" : "luna")]]];
  },
  sinCirculos: () => ["predice", "cambia", "explica"].includes(acto), /** mientras se compara, la aguja se ve de cerca aunque se mire la balanza entera */ aguja: () => ["mira", "compara", "fin"].includes(acto), sinAyuda: () => acto !== "pesar", /** dónde mira la cámara mientras se compara: la balanza entera, abajo de la tabla */ sinIrse: () => enLuna(),
  cuadro() { flechas(); },
  ajustes: () => `<h3>Efectos del motor <small>apágalos para ver qué aportan</small></h3><div class="grupo-s">${[["sombra", "Sombra", "Dice sobre qué parte del platillo va la moneda"], ["vidrio", "Vidrio", "El vidrio de reloj deja ver la mesa y la dobla"], ["reflejos", "Reflejos", "El metal refleja el lugar donde estás"], ["luz", "Luz de la Luna", "Afuera no hay aire que reparta la luz: la sombra sale más dura"]].map(([k, n, d]) => `<label class="interruptor"><span>${n}<small>${d}</small></span><input type="checkbox" data-que="ef:${k}"${EF[k] ? " checked" : ""}><i></i></label>`).join("")}</div><button type="button" class="boton" data-que="ef-mide">Medir cada efecto</button>`,
  ajuste(k, si) { EF[k] = si; globalThis.__motor.U?.E.efecto(k, si); P.cambio(); }, mide,
  get estado() { return { acto, prediccion, medida, lugar, EF }; }, G, lleva,
};
/** la tabla: lo que cambió y lo que no */
function pinta() {
  const t = $("y-tabla"), si = listaLuna && ["compara", "fin"].includes(acto) || acto === "compara"; t.hidden = !si; $("y-flechas").toggleAttribute("hidden", !si); if (!si) return; const c = (k) => (k === lugar ? ' class="aqui"' : ""), m = `${medida.toFixed(1)} g`;
  t.innerHTML = `<table><tr><th></th><th${c("tierra")}>Tierra</th><th${c("luna")}>Luna</th></tr><tr><th>Gravedad</th><td${c("tierra")}>9.81 m/s²</td><td${c("luna")}>1.62 m/s²</td></tr><tr><th>Jalón a la moneda</th><td${c("tierra")}>${newton(G.tierra)} N</td><td${c("luna")}>${newton(G.luna)} N</td></tr><tr class="igual"><th>La balanza marca</th><td${c("tierra")}>${m}</td><td${c("luna")}>${m}</td></tr></table><p>${FUENTE}</p>`;
}
/** los jalones: una flecha en la moneda y otra en cada pesa que cuenta. Las dos se encogen lo mismo, y por eso sigue pareja */
function flechas() {
  const v = $("y-flechas"); if (v.hasAttribute("hidden")) { pinta(); return; } pinta(); const V = P.THREE.Vector3, k = G[lugar] / G.tierra, o = P.objetos.moneda_10.position, L = [[P.aPantalla(new V(o.x, o.y + .001, o.z)), 1]]; for (const c of ["mover_100", "mover_10"]) { const q = P.pantallaControl(c); if (q) L.push([q, c === "mover_100" ? 1 : .55]); }
  const s = L.map(([q, f], i) => { const l = Math.max(7, 74 * f * k), w = 5; return `<g class="y-f" transform="translate(${q.x.toFixed(1)} ${(q.y + (i ? 10 : 3)).toFixed(1)})"><path d="M0 0V${l.toFixed(1)}" stroke-width="${w + 4}" class="b"/><path d="M0 0V${l.toFixed(1)}" stroke-width="${w}"/><path d="M-9 ${(l - 1).toFixed(1)}L0 ${(l + 12).toFixed(1)}L9 ${(l - 1).toFixed(1)}Z" class="p"/></g>`; }).join(""); if (v.dataset.s !== s) { v.dataset.s = s; v.innerHTML = s; }
}
/** cuánto cuesta cada efecto en ESTE aparato: se dibuja con él y sin él, moviendo la vista */
async function mide() {
  const pz = [...globalThis.__motor.piezas].at(-1), { T, op } = pz, E = globalThis.__motor.U.E, R = Object.hasOwn(op.renderer, "isWebGLRenderer") ? op.renderer : Object.getPrototypeOf(op.renderer), gl = R.getContext(), px = new Uint8Array(4), cam = op.camara, p0 = cam.position.clone(), S = [];
  const ms = async () => { const L = []; for (let v = 0; v < 7; v++) { const t = performance.now(); for (let k = 0; k < 6; k++) { cam.position.x = p0.x + Math.sin((v * 6 + k) * .3) * .02; cam.updateMatrixWorld(); T.dibujar(op.escena, cam); } gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); if (v > 1) L.push((performance.now() - t) / 6); await new Promise((ok) => requestAnimationFrame(ok)); } cam.position.copy(p0); cam.updateMatrixWorld(); L.sort((a, b) => a - b); return L[L.length >> 1]; };
  // con, sin y con: así, si el aparato se calienta o se distrae a media medición, no cuenta como si fuera del efecto
  const compara = async (pone, quita) => { const a = await ms(); quita(); const b = await ms(); pone(); return [(a + await ms()) / 2 - b, b]; }, dec = (x) => (Math.abs(x) < .05 ? 0 : x).toFixed(1);
  const todo = await ms(); S.push(`todo ${todo.toFixed(1)} ms`); for (const k of ["sombra", "vidrio", "reflejos"]) { if (!EF[k]) continue; const [m] = await compara(() => E.efecto(k, true), () => E.efecto(k, false)); S.push(`${k} ${dec(m)}`); } { const t = performance.now(); E.efecto("luz", false); E.efecto("luz", EF.luz); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); S.push(`luz de la Luna ${(performance.now() - t).toFixed(1)} una sola vez`); } P.cambio();
  const H = globalThis.__manos; let mano = ""; if (H) { const dibuja = async (c) => { H.pon(c); const m = [...H.todas].find((x) => x.lado === "der"), q = c === "personaje" ? m.suya : m.holo, pone = () => { q.mostrar("pellizcar"); for (let i = 0; i < 20; i++) { q.raiz.position.set(0, .16, .05); q.paso(.05); m.YO.paso(.05, m.suya); } q.raiz.visible = true; q.raiz.position.set(0, .16, .05); }; pone(); const [r] = await compara(pone, () => { q.raiz.visible = false; }); q.soltar(); q.raiz.visible = false; return r; }, antes = H.cual, a = await dibuja("personaje"), b = await dibuja("holograma"); H.pon(antes); mano = `mano del alumno ${dec(a)} · holograma ${dec(b)}`; } S.push(mano); P.cambio(); return `${S.join(" · ")} · ${T.nivel}, ${innerWidth}×${innerHeight}, nitidez ${Math.round(R.getPixelRatio() * 100) / 100}`;
}
