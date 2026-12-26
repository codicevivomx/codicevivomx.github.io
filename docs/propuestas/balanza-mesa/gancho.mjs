import { registerHooks } from "node:module";
const V="file:///C:/Users/Gato/Documents/biblioteca-C-bal/plantilla/interactivos/microscopio-demo/vendor/";
registerHooks({resolve(s,c,n){ if(s==="three")return n(V+"three.module.min.js",c); if(s.startsWith("three/addons/"))return n(V+"addons/"+s.slice(13),c); return n(s,c);}});
globalThis.self=globalThis;
