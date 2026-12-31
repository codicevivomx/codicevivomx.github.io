import fs from "fs";
let s=fs.readFileSync("/home/claude/amox/plantilla/interactivos/kit/calidad.js","utf8").replace(/^import .*$/gm,"").replace("export function crearCalidad","function crearCalidad");
fs.writeFileSync("/home/claude/obra/cal.mjs","const ajustarMosaico=()=>{},leerAjuste=()=>'auto';\n"+s);
const {detectar}=await import("/home/claude/obra/cal.mjs");
const A=[
["PC aula Intel HD 4000 (2012)","ANGLE (Intel, Intel(R) HD Graphics 4000 Direct3D11 vs_5_0 ps_5_0, D3D11)",8,4],
["PC Intel HD 620 (2017)","ANGLE (Intel, Intel(R) HD Graphics 620 (0x00005916) Direct3D11 vs_5_0 ps_5_0, D3D11)",8,4],
["Laptop Intel UHD 620 (2018-20)","ANGLE (Intel, Intel(R) UHD Graphics 620 (0x00003EA0) Direct3D11 vs_5_0 ps_5_0, D3D11)",8,8],
["PC Intel UHD 630 (2018-20)","ANGLE (Intel, Intel(R) UHD Graphics 630 (0x00003E92) Direct3D11 vs_5_0 ps_5_0, D3D11)",16,12],
["PC Intel UHD 770 (2022)","ANGLE (Intel, Intel(R) UHD Graphics 770 (0x00004680) Direct3D11 vs_5_0 ps_5_0, D3D11)",16,20],
["Laptop Iris Xe","ANGLE (Intel, Intel(R) Iris(R) Xe Graphics (0x00009A49) Direct3D11 vs_5_0 ps_5_0, D3D11)",16,8],
["PC AMD Vega 8","ANGLE (AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11)",8,8],
["Gato: Moto Edge 50 Ultra","Adreno (TM) 735",8,8],
["Gama baja Adreno 610 (4 GB)","Adreno (TM) 610",4,8],
["Gama baja Adreno 610 (6 GB)","Adreno (TM) 610",8,8],
["Gama baja Mali-G52 (4 GB)","Mali-G52",4,8],
["Gama baja Mali-G57 (6-8 GB)","Mali-G57 MC2",8,8],
["Gama baja PowerVR GE8320 (3 GB)","PowerVR Rogue GE8320",2,8],
["iPhone (Safari, 6 nucleos)","Apple GPU",undefined,6],
["iPhone (Safari, si dice 4)","Apple GPU",undefined,4],
["RTX 3060 Ti","ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 Ti Direct3D11 vs_5_0 ps_5_0, D3D11)",8,12]];
for(const [n,g,m,c] of A){const gl={getExtension:()=>({UNMASKED_RENDERER_WEBGL:1}),getParameter:()=>g};const r=detectar({gl,nav:{deviceMemory:m,hardwareConcurrency:c}});console.log(r.nivel.padEnd(7),n.padEnd(36),r.razon.slice(0,60));}
