# uso: lab.sh salida W H "consulta"
mkdir -p /tmp/w/labp; cd /home/claude/mb; cat > /tmp/w/arma-lab.mjs <<'F'
import { build } from "/home/claude/mb/node_modules/esbuild/lib/main.js"; const T = process.argv[2];
await build({ entryPoints: ["/tmp/w/lab-prueba.js"], bundle: true, format: "esm", outfile: "/tmp/w/labp/lab.js", logLevel: "warning", plugins: [{ name: "t", setup(b) { b.onResolve({ filter: /^three(\/addons\/.*)?$/ }, (a) => ({ path: a.path === "three" ? T + "/three.module.min.js" : T + "/addons" + a.path.slice(12) })); } }] });
F
cp /tmp/w/cu/{luz,laminas,piso}.webp /tmp/w/cu/cuarto.bin /tmp/w/labp/; echo '<!doctype html><style>body{margin:0;overflow:hidden}</style><script type=module src=lab.js></script>' > /tmp/w/labp/index.html
