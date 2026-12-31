// resuelve los paquetes de npm desde otra carpeta que ya los tiene (no instala ni enlaza nada)
import { register } from "node:module";
register("data:text/javascript," + encodeURIComponent(`
export async function resolve(e, c, n) {
  if (/^[@a-z]/i.test(e) && !/^(node:|file:|data:|[a-z]:)/i.test(e)) {
    try { return await n(e, c); } catch (x) { return n(e, { ...c, parentURL: "file:///C:/Users/Gato/Documents/biblioteca-infografias/x.mjs" }); }
  }
  return n(e, c);
}`));
