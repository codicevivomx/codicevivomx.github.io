import { registerHooks } from "node:module";
const V = new URL("../../../interactivos/microscopio-demo/vendor/", import.meta.url).href;
registerHooks({ resolve(s, c, n) { if (s === "three") return n(V + "three.module.min.js", c); if (s.startsWith("three/addons/")) return n(V + "addons/" + s.slice(13), c); return n(s, c); } });
globalThis.self = globalThis;
