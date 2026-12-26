import {ver} from "./ver.mjs"; import * as THREE from "three"; import {execFileSync} from "node:child_process";
const {FORMAS}=await import("file:///C:/Users/Gato/Documents/biblioteca-C-bal/plantilla/interactivos/balanza/muestras.js");
const K=await import("file:///C:/Users/Gato/Documents/biblioteca-C-bal/plantilla/interactivos/kit/sal.js");
const f=(nombre,niv,pasos,reg,vid,o)=>{const g=FORMAS.sal.hacer(niv,25);for(let i=0;i<pasos;i++)g.userData.sal.paso(16,reg,vid);const[gr,b]=g.children[0].children,n=gr.geometry.instanceCount,d=gr.geometry.attributes.grano.array;
 // el bulto se vuelve a leer de su malla
 ver(nombre,{datos:d,cuantos:n,malla:b.visible?b.geometry:null,...o})};
const o={mmpx:.2,w:433,h:240,SS:4};
f("a0","ligera",0,false,false,o);for(const[i,p]of[[1,3],[2,7],[3,12],[4,40]])f("a"+i,"ligera",p,true,false,o);f("a5","ligera",30,false,true,o);
execFileSync("ffmpeg",["-v","error","-y",...[0,1,2,3,4,5].flatMap(i=>["-i",`a${i}.png`]),"-filter_complex","[0][1]hstack[a];[2][3]hstack[b];[4][5]hstack[c];[a][b][c]vstack=3","tira.png"]);
