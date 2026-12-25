// Kit · Tlahcuilo: entrar a lo que no se ve (24 dic; sale de «Entrar a la célula», de B, con sus mismas cuentas para que se sienta igual).
// Cuatro ayudas sueltas. No dibujan la pieza ni saben del tema; sin three.js, casi todo corre en node.
//
//   const V = crearViaje();                          // 0 lejos · 1 adentro
//   V.tomar(); V.llevar(dp); V.soltar();             // el dedo lo lleva. Si lo suelta después de `sigue`, llega solo; antes, se queda ahí
//   V.ir(1) · V.ir(0)                                // entra o sale solo
//   V.paso(dt) → true el cuadro en que llega;   camara.position… = parejo(lejos, cerca, V.p)
//
//   const M = crearAvisoModelo({ chapa: $("chapa"), letrero: $("letrero"), foto: "400× · foto real", modelo: "Modelo · acelerado" });
//   M.paso(e, dt);                                   // e: 0 la foto … 1 el modelo. El letrero sale una vez al cruzar y se va solo; la chapa se queda
//
//   calentar(renderer, escena, camara, grupo);       // detrás de la portada: compila lo que aparece a medio camino, para que nada se trabe
//   fundido($("velo"), () => { … });                 // con «reducir movimiento»: a negro, cambia, y regresa. El velo usa la clase «puesto»
const limita = (/** @type {number} */ v) => Math.min(1, Math.max(0, v));
/** Acercarse a paso parejo: cada tanto se recorre la misma fracción de lo que falta, no los mismos metros. @param {number} lejos @param {number} cerca @param {number} k 0…1 */
export const parejo = (lejos, cerca, k) => lejos * Math.pow(cerca / lejos, k);

export function crearViaje({ entra = 0.55, sale = 0.42, dedo = 4, sigue = 0.3, p = 0 } = /** @type {Record<string, any>} */ ({})) {
  for (const [k, v] of Object.entries({ entra, sale, dedo })) if (!(v > 0)) throw new Error(`viaje: ${k} debe ser mayor que cero (llegó ${v})`);
  let meta = p, suelto = true, sola = false;              // sola: va por orden de la página, no del dedo
  const V = { p, get meta() { return meta; }, get suelto() { return suelto; },
    tomar() { suelto = false; sola = false; }, soltar() { suelto = true; },
    llevar(/** @type {number} */ dp) { if (Number.isFinite(dp)) { sola = false; meta = limita(meta + dp); } },
    ir(/** @type {number} */ a) { if (Number.isFinite(a)) { meta = limita(a); suelto = sola = true; } },
    poner(/** @type {number} */ a) { if (Number.isFinite(a)) { V.p = meta = limita(a); suelto = true; sola = false; } },      // de golpe: con `fundido`, o al reiniciar
    paso(/** @type {number} */ dt) {
      if (!(dt > 0)) return false; if (suelto && !sola && meta > sigue) meta = 1;
      const antes = V.p, x = meta - V.p, a = Math.abs(x), v = suelto ? (x < 0 ? sale : entra) : dedo * a + 0.05;
      V.p += Math.sign(x) * Math.min(a, dt * v); if (V.p >= 0.9995 && meta === 1) V.p = 1; if (V.p <= 0.0005 && meta === 0) V.p = 0;
      return V.p !== antes && (V.p === 1 || V.p === 0);
    } };
  return V;
}

/** La chapa y el letrero son elementos de la página. @param {{ chapa?: any, letrero?: any, foto?: string, modelo?: string, en?: number, dura?: number }} o  en: dónde empieza el modelo · dura: segundos del letrero */
export function crearAvisoModelo({ chapa = null, letrero = null, foto = "Foto real", modelo = "Modelo", en = 0.3, dura = 4.4 } = {}) {
  let t = -1; const M = { modelo: false, dicho: false,
    paso(/** @type {number} */ e, /** @type {number} */ dt = 0) {
      M.modelo = e >= en; const texto = M.modelo ? modelo : foto; if (chapa && chapa.textContent !== texto) chapa.textContent = texto;
      if (e > en && !M.dicho) { M.dicho = true; t = 0; if (letrero) letrero.hidden = false; } else if (t >= 0 && (t += dt) > dura) M.calla();
    },
    calla() { t = -1; if (letrero) letrero.hidden = true; },
    reinicia() { M.dicho = false; M.calla(); } };                 // al salir: la próxima vez que cruce, lo vuelve a decir
  if (letrero) letrero.hidden = true; return M;
}

/** Pinta una vez, en una esquina de 8 puntos, todo lo de `grupo`, aunque esté escondido, y lo deja como estaba. @param {any} renderer @param {any} escena @param {any} camara @param {any} grupo */
export function calentar(renderer, escena, camara, grupo) {
  const estaba = /** @type {[any, boolean][]} */ ([]), ver = (/** @type {any} */ o) => { estaba.push([o, o.visible]); o.visible = true; }; ver(grupo); for (const o of grupo.children) ver(o);
  const c = renderer.domElement, d = renderer.getPixelRatio();
  try { renderer.setViewport(0, 0, 8, 8); renderer.render(escena, camara); } finally { for (const [o, v] of estaba) o.visible = v; renderer.setViewport(0, 0, c.width / d, c.height / d); }
}

/** @param {any} velo @param {() => void} cambia @param {{ ms?: number }} [o] */
export function fundido(velo, cambia, { ms = 380 } = {}) {
  velo.classList.add("puesto"); return new Promise((ya) => setTimeout(() => { try { cambia(); } catch (e) { console.warn("viaje:", e); } setTimeout(() => { velo.classList.remove("puesto"); ya(undefined); }, 60); }, ms));
}
