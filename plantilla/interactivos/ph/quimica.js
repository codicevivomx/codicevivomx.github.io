// pH de las sustancias de casa y de sus mezclas (sin three: se prueba en node). Lo usa ph.js.
//
// Por qué no basta `phDeMezcla` del kit: trata cada sustancia como ácido o base fuerte con su `acido_neto_mol_L`, y así
// el vinagre solo (0.83 mol/L) daría pH 0.1 en lugar de 2.9. Aquí cada sustancia es un ácido débil (o la sal de uno)
// y el pH sale del balance de cargas:
//   [H⁺] + [Na⁺] = [OH⁻] + Σ C·Ka/(Ka + [H⁺]) + C_carbono·(α1 + 2·α2)
// - vinagre y limón: ácido débil con C = acido_neto_mol_L y una Ka «efectiva» calibrada para que la sustancia sola dé el
//   pH de la tabla (2.9 y 2.2, LibreTexts). El ácido acético real tiene pKa 4.76: con la acidez de la etiqueta (5 %)
//   daría 2.4. La constante efectiva hace que la curva de neutralización suba un poco antes que la real.
// - agua jabonosa: la sal de sodio de un ácido graso con C = −acido_neto_mol_L y Ka calibrada al pH 10 de la tabla.
// - agua con bicarbonato: Na⁺ y carbono total con las constantes del ácido carbónico (pKa 6.35 y 10.33). Sola da
//   (6.35 + 10.33) / 2 = 8.3. Con un ácido se vuelve H₂CO₃ y sale como CO₂ (las burbujas) mientras el agua tenga más
//   del que puede guardar disuelto (0.033 mol/L, ley de Henry a 1 atm y 25 °C). Lo que queda disuelto mantiene el pH
//   abajo: con bicarbonato el pH no pasa de 8.3, como en la de verdad.
// - agua: nada (pH 7).
//
//   const Q = crearQuimica(S)             · S: sustancias por id (indiceSustancias del kit)
//   const m = Q.mezcla({ vinagre: 1 })    · mL de cada sustancia
//   m.agregar("bicarbonato", 0.05) · m.paso(dt) (sale el CO₂: devuelve mol/s, para las burbujas) · m.ph() · m.volumen
export const KW = 1e-14;
const KA1_CARBONICO = 10 ** -6.35, KA2_CARBONICO = 10 ** -10.33;
export const CO2_DISUELTO_MAX = 0.033;           // mol/L: CO₂ que el agua guarda sin hacer burbujas
const TAU_BURBUJAS = 1.2;                        // s: lo que sobra de CO₂ sale con esta constante de tiempo

// Ka efectiva de una sustancia sola: ácido (sin Na⁺) o sal de ácido débil (Na⁺ = C), para que dé su pH
export function kaEfectiva(ph, C, base) {
  const h = 10 ** -ph, oh = KW / h;
  return base ? (C * h) / (oh - h) - h : (h * (h - oh)) / (C - h + oh);
}
const alfa1 = (Ka, h) => Ka / (Ka + h);
function carbono(h) {                             // fracciones del carbono total: H₂CO₃, HCO₃⁻, CO₃²⁻
  const a = h * h, b = KA1_CARBONICO * h, c = KA1_CARBONICO * KA2_CARBONICO, t = a + b + c;
  return [a / t, b / t, c / t];
}

export function crearQuimica(S) {
  // especie de cada sustancia: { tipo: "acido" | "sal" | "bicarbonato" | "nada", C (mol/L), Ka }
  const ESP = {};
  for (const [id, s] of Object.entries(S)) {
    const n = s.acido_neto_mol_L;
    if (id === "bicarbonato") ESP[id] = { tipo: "bicarbonato", C: -n };
    else if (n > 0) ESP[id] = { tipo: "acido", C: n, Ka: kaEfectiva(s.ph, n, false) };
    else if (n < 0) ESP[id] = { tipo: "sal", C: -n, Ka: kaEfectiva(s.ph, -n, true) };
    else ESP[id] = { tipo: "nada", C: 0 };
  }

  // [H⁺] de una composición: mol de cada ácido débil (con su Ka), mol de Na⁺, mol de carbono, en V litros
  function resolver(debiles, na, carb, V) {
    if (!(V > 0)) return null;
    const f = (lh) => {
      const h = 10 ** lh, [, a1, a2] = carbono(h);
      let neg = KW / h + (carb / V) * (a1 + 2 * a2);
      for (const [mol, Ka] of debiles) neg += (mol / V) * alfa1(Ka, h);
      return h + na / V - neg;                      // crece con h
    };
    let lo = -14.5, hi = 0.5;
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; }
    return 10 ** ((lo + hi) / 2);
  }

  function mezcla(inicial = {}) {
    const m = {
      mL: {},                                        // lo que se agregó de cada sustancia
      co2: 0,                                        // mol de CO₂ que ya salió
      burbujas: 0,                                   // mol/s de CO₂ saliendo ahora (para dibujar las burbujas)
      get volumen() { let v = 0; for (const k in this.mL) v += this.mL[k]; return v; },
      agregar(id, mL) { if (mL > 0 && ESP[id]) this.mL[id] = (this.mL[id] || 0) + mL; return this; },
      // otra mezcla (o una fracción de ella) entra a esta: se lleva su parte de cada sustancia y del CO₂ perdido
      sumar(otra, mL) {
        const v = otra.volumen; if (!(v > 0) || !(mL > 0)) return this;
        const f = Math.min(1, mL / v);
        for (const k in otra.mL) this.mL[k] = (this.mL[k] || 0) + otra.mL[k] * f;
        this.co2 += otra.co2 * f;
        return this;
      },
      vaciar() { this.mL = {}; this.co2 = 0; this.burbujas = 0; return this; },
      // saca mL (una gota, lo que se lleva un gotero): devuelve otra mezcla con esa parte y la quita de esta
      sacar(mL) {
        const v = this.volumen, p = mezcla();
        if (!(v > 0) || !(mL > 0)) return p;
        const f = Math.min(1, mL / v);
        for (const k in this.mL) { const q = this.mL[k] * f; p.mL[k] = q; this.mL[k] -= q; if (this.mL[k] < 1e-9) delete this.mL[k]; }
        const c = this.co2 * f; p.co2 = c; this.co2 -= c;
        return p;
      },
      composicion() {
        const debiles = []; let na = 0, carb = -this.co2;
        for (const [id, mL] of Object.entries(this.mL)) {
          const e = ESP[id], mol = (e.C * mL) / 1000;
          if (e.tipo === "acido") debiles.push([mol, e.Ka]);
          else if (e.tipo === "sal") { debiles.push([mol, e.Ka]); na += mol; }
          else if (e.tipo === "bicarbonato") { na += mol; carb += mol; }
        }
        return { debiles, na, carb: Math.max(0, carb), V: this.volumen / 1000 };
      },
      h() { const c = this.composicion(); return resolver(c.debiles, c.na, c.carb, c.V); },
      ph() { const h = this.h(); return h ? -Math.log10(h) : null; },
      // CO₂ disuelto (mol/L) y lo que sale en dt segundos
      paso(dt) {
        const c = this.composicion();
        if (!(c.V > 0) || !(c.carb > 0)) { this.burbujas = 0; return 0; }
        const h = resolver(c.debiles, c.na, c.carb, c.V), co2 = (c.carb / c.V) * carbono(h)[0];
        const sobra = Math.max(0, co2 - CO2_DISUELTO_MAX) * c.V;
        const sale = sobra * (1 - Math.exp(-dt / TAU_BURBUJAS));
        this.co2 += sale;
        this.burbujas = dt > 0 ? sale / dt : 0;
        return this.burbujas;
      },
      // ¿todavía hace burbujas? (más CO₂ disuelto del que el agua guarda)
      efervescente() {
        const c = this.composicion();
        if (!(c.V > 0) || !(c.carb > 0)) return false;
        const h = resolver(c.debiles, c.na, c.carb, c.V);
        return (c.carb / c.V) * carbono(h)[0] > CO2_DISUELTO_MAX * 1.02;
      },
      // la sustancia principal (la de más mL) y si hay más de una
      principal() { let k = null; for (const x in this.mL) if (!k || this.mL[x] > this.mL[k]) k = x; return k; },
      mezclada() { return Object.values(this.mL).filter((v) => v > 1e-9).length > 1; },
      clonar() { const x = mezcla(); x.mL = { ...this.mL }; x.co2 = this.co2; return x; },
    };
    for (const [id, mL] of Object.entries(inicial)) m.agregar(id, mL);
    return m;
  }
  return { mezcla, especies: ESP };
}

// lo que la tira lee: el entero más cercano (el papel no distingue décimas), entre 1 y 14
export const phDeTira = (ph) => (ph == null ? null : Math.min(14, Math.max(1, Math.round(ph))));
export const clasificar = (ph) => (ph < 7 ? "acido" : ph > 7 ? "basico" : "neutro");
