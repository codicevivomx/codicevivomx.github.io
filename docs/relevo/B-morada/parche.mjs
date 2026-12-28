// el tope por foto en demo.js (es de A): se prueba en memoria y se entrega como parche
export function parchar(t){const una=(a,b)=>{if(t.split(a).length!==2)throw Error("demo.js no trae una sola vez: "+a.slice(0,60));t=t.replace(a,()=>b)};
una("function topeCarro(eje) {\n","function topeCarro(eje) {\n  const F = topeFoto(); if (F) { const l = (eje === \"carroX\" ? F.x : F.y) * 1e-6; return [-l, l]; }\n");
una("function limitarCarro() {\n",`// la foto que se ve ahora dice hasta dónde se mueve (celulas.js): más allá se repetiría en espejo
function topeFoto() { const f = E.laminilla && esFoto() ? fotoCampo() : null; return f?.tope ? { x: f.tope[0], y: f.tope[1], entrada: f.entrada || [0, 0] } : null; }
// al entrar a una foto con tope, el carro va a su entrada; al salir, regresa a donde estaba en el dibujo
const FOTO_EN = { clave: "", antes: [0, 0] };
function acomodarFoto() {
  const F = animandoRev() ? null : topeFoto(), clave = F ? \`\${E.muestra}|\${fotoCampo().clave}\` : "";
  if (animandoRev() || clave === FOTO_EN.clave) return;
  if (F) { if (!FOTO_EN.clave) FOTO_EN.antes = [E.carroX, E.carroY]; E.carroX = F.entrada[0] * 1e-6; E.carroY = F.entrada[1] * 1e-6; }
  else if (FOTO_EN.clave.startsWith(E.muestra + "|")) [E.carroX, E.carroY] = FOTO_EN.antes;
  FOTO_EN.clave = clave;
}
function limitarCarro() {
`);
una("  if (!Number.isFinite(E.carroY)) E.carroY = 0;\n","  if (!Number.isFinite(E.carroY)) E.carroY = 0;\n  const F = topeFoto();\n  if (F) { E.carroX = limitar(E.carroX, -F.x * 1e-6, F.x * 1e-6); E.carroY = limitar(E.carroY, -F.y * 1e-6, F.y * 1e-6); return; }\n");
una("function pintarOculares() {\n","function pintarOculares() {\n  acomodarFoto();\n");
return t}
