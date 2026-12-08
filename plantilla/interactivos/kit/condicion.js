// Kit · condiciones legibles del archivo de datos (`se_cumple`, `cuando`, `formula`), como las escribe el carril C:
//   «lectura == 0 y carga == 0» · «cargada == en_mesa» · «abs(desequilibrio) <= 0.05» · «no luz_arriba o aumento == 40»
//   «agua entre 45 y 50» · «respuesta == nivel (± 0.5 mL)» · «en_cero durante 1 s» · «agua_entre_vasos == false»
// Se compilan una vez a una función del estado. Lo que no se entiende (texto libre: «platillo limpio», «papel en el
// bote») devuelve null: el instrumento pone esa condición en código (`hechos` de leerDatos / su JS).
//
// Gramática: o → y → «… durante N s» → no → comparación (== != < > <= >=, con «(± t)» opcional; o «entre a y b»)
// → suma (+ − -) → producto (* × /) → signo → átomo. Un número puede llevar unidad (g, mg, kg, mL, L, mm, cm, °C, N):
// se ignora (las variables ya están en esa unidad).
// «durante N s» se cumple cuando lo de antes lleva N segundos seguidos cumpliéndose: la página debe evaluar esa
// condición en cada cuadro mientras el paso esté activo (el reloj es performance.now() o `s.__t` si el estado lo trae).
// La función compilada trae `.durante = true` cuando la usa. «no X durante N s» es «(no X) durante N s».
// Átomo: número, (expresión), función(args) — abs, min, max, piso(x, m), limitar(x, a, b) — o un id. Un id que no es
// variable del estado vale como su propio texto (así «cargada == en_mesa» compara con el valor «en_mesa»).
// `null`/`nulo` valen null. Un id puede empezar con número si lo sigue una letra o «_» (`10_pesos`); «10 g» y «10g» son
// números con unidad. Las comparaciones aguantan el redondeo del punto flotante (`35.1 == 35 (± 0.1)` es verdadero).

export const TOL = 1e-9;
const FUNCIONES = {
  abs: Math.abs, min: Math.min, max: Math.max,
  piso: (x, m = 1) => Math.floor(x / m + TOL) * m,
  limitar: (x, a, b) => Math.min(b, Math.max(a, x)),
};
const PALABRAS = new Set(["y", "o", "no"]);
const L = "A-Za-z_áéíóúñÁÉÍÓÚÑ", W = `\\w${L.slice(7)}`;
// número (con unidad pegada o separada, o solo) · id (puede empezar con número) · operador
const RE = new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${W}])|(?![${W}.]))|([${L}\\d][${W}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`, "y");

function fichas(t) {
  const r = [], re = RE;
  let m, i = 0;
  t = t.trim();
  while (i < t.length) {
    re.lastIndex = i;
    m = re.exec(t);
    if (!m || m[0].length === 0) return null;
    if (m[1] !== undefined) r.push({ n: +m[1] });
    else if (m[2] !== undefined) r.push(PALABRAS.has(m[2]) ? { p: m[2] } : { id: m[2] });
    else r.push({ op: m[3] === "−" ? "-" : m[3] === "×" ? "*" : m[3] });
    i = re.lastIndex;
    while (i < t.length && /\s/.test(t[i])) i++;
  }
  return r;
}

// texto → función (estado) → valor, o null si no se entiende
export function compilar(texto) {
  if (typeof texto !== "string") return null;
  const f = fichas(texto);
  if (!f || !f.length) return null;
  let k = 0, hayDurante = false;
  const ver = () => f[k], es = (campo, v) => f[k] && f[k][campo] === v;
  function o() { let a = y(); while (es("p", "o")) { k++; const b = y(), x = a; a = (s) => x(s) || b(s); } return a; }
  function y() { let a = durante(); while (es("p", "y")) { k++; const b = durante(), x = a; a = (s) => x(s) && b(s); } return a; }
  function durante() {
    const a = no();
    if (!es("id", "durante")) return a;
    k++;
    let n = f[k++];
    const pegado = n?.id && /^(\d+(?:\.\d+)?)s$/.exec(n.id);         // «durante 1s»
    if (pegado) n = { n: +pegado[1] };
    else { if (!n || n.n === undefined || !es("id", "s")) throw 0; k++; }
    hayDurante = true;
    let desde = null;
    return (s) => {
      const t = s.__t ?? globalThis.performance.now();
      if (!a(s)) { desde = null; return false; }
      desde ??= t;
      return t - desde >= n.n * 1000;
    };
  }
  function no() { if (es("p", "no")) { k++; const a = no(); return (s) => !a(s); } return cmp(); }
  function cmp() {
    const a = suma(), t = ver();
    if (es("id", "entre")) {                       // «x entre a y b» (ambos incluidos)
      k++; const lo = suma();
      if (!es("p", "y")) throw 0;
      k++; const hi = suma();
      return (s) => { const v = a(s); return v >= lo(s) - TOL && v <= hi(s) + TOL; };
    }
    if (t && ["==", "!=", "<", ">", "<=", ">="].includes(t.op)) {
      k++; const b = suma(), op = t.op;
      const tol = tolerancia();
      if (tol && (op === "==" || op === "!=")) return op === "==" ? (s) => Math.abs(a(s) - b(s)) <= tol(s) + TOL : (s) => Math.abs(a(s) - b(s)) > tol(s) + TOL;
      if (tol) throw 0;
      const eq = (u, v) => (typeof u === "number" && typeof v === "number" ? Math.abs(u - v) < TOL : u === v);
      return { "==": (s) => eq(a(s), b(s)), "!=": (s) => !eq(a(s), b(s)), "<": (s) => a(s) < b(s) - TOL, ">": (s) => a(s) > b(s) + TOL,
        "<=": (s) => a(s) <= b(s) + TOL, ">=": (s) => a(s) >= b(s) - TOL }[op];
    }
    return a;
  }
  function tolerancia() {                          // «(± t)» o «± t» tras una igualdad
    if (es("op", "±")) { k++; return suma(); }
    if (es("op", "(") && f[k + 1]?.op === "±") { k += 2; const t = suma(); if (!es("op", ")")) throw 0; k++; return t; }
    return null;
  }
  function suma() {
    let a = prod();
    while (es("op", "+") || es("op", "-")) { const op = f[k++].op, b = prod(), x = a; a = op === "+" ? (s) => x(s) + b(s) : (s) => x(s) - b(s); }
    return a;
  }
  function prod() {
    let a = signo();
    while (es("op", "*") || es("op", "/")) { const op = f[k++].op, b = signo(), x = a; a = op === "*" ? (s) => x(s) * b(s) : (s) => x(s) / b(s); }
    return a;
  }
  function signo() { if (es("op", "-")) { k++; const a = signo(); return (s) => -a(s); } return atomo(); }
  function atomo() {
    const t = f[k++];
    if (!t) throw 0;
    if (t.n !== undefined) return () => t.n;
    if (t.op === "(") { const a = o(); if (!es("op", ")")) throw 0; k++; return a; }
    if (t.id !== undefined) {
      if (es("op", "(") && FUNCIONES[t.id]) {
        const fn = FUNCIONES[t.id];
        k++;
        const args = [];
        if (!es("op", ")")) { args.push(o()); while (es("op", ",")) { k++; args.push(o()); } }
        if (!es("op", ")")) throw 0;
        k++;
        return (s) => fn(...args.map((g) => g(s)));
      }
      const id = t.id;
      if (id === "verdadero" || id === "true") return () => true;
      if (id === "falso" || id === "false") return () => false;
      if (id === "null" || id === "nulo") return () => null;
      return (s) => (id in s ? s[id] : id);
    }
    throw 0;
  }
  try {
    const r = o();
    if (k !== f.length) return null;
    r.durante = hayDurante;
    return r;
  } catch { return null; }
}
