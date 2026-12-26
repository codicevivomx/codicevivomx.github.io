import {ver} from "./ver.mjs"; import * as THREE from "three"; import {execFileSync} from "node:child_process";
const {FORMAS}=await import("file:///C:/Users/Gato/Documents/biblioteca-C-bal/plantilla/interactivos/balanza/muestras.js");
const viejo=(e)=>{const c=[[0,0],[.022,0],[.02,.0012],[.014,.005],[.006,.0095],[0,.011]];const g=new THREE.LatheGeometry(c.map(([r,y])=>new THREE.Vector2(r*e[0],y*e[1])),28);g.computeVertexNormals();g.setAttribute("tono",new THREE.BufferAttribute(Float32Array.from({length:g.attributes.position.count*2},(_,i)=>i%2?0:1),2));return g};
const nueva=(reg)=>{const g=FORMAS.sal.hacer("ligera",10);if(reg)for(let i=0;i<40;i++)g.userData.sal.paso(16,true,false);const[gr,b]=g.children[0].children;return{datos:gr.geometry.attributes.grano.array,cuantos:gr.geometry.instanceCount,malla:b.visible?b.geometry:null}};
const v=(e)=>({datos:new Float32Array(0),cuantos:0,malla:viejo(e),liso:true});
const T=[v([1,1]),nueva(false),v([1.9,.35]),nueva(true)];
T.forEach((q,i)=>{ver("r"+i,{...q,mmpx:1.1,w:216,h:90,SS:6});ver("g"+i,{...q,mmpx:.3,w:432,h:220,SS:4})});
const t=(s)=>`drawtext=fontfile='C\\:/Windows/Fonts/segoeuib.ttf':text='${s}':fontcolor=0x101820:fontsize=26:x=16:y=12`;
execFileSync("ffmpeg",["-v","error","-y",...[0,1,2,3].flatMap(i=>["-i",`r${i}.png`]),...[0,1,2,3].flatMap(i=>["-i",`g${i}.png`]),"-filter_complex",
`[0]${t("Antes, tamaño en el cel")}[a];[1]${t("Ahora")}[b];[2]${t("Regada, antes")}[c];[3]${t("Regada, ahora")}[d];[4]${t("Antes, de cerca")}[e];[5]${t("Ahora, de cerca")}[f];[6]${t("Regada, antes")}[g];[7]${t("Regada, ahora")}[h];[a][b][c][d]hstack=4[r1];[e][f]hstack[r2];[g][h]hstack[r3];[r1][r2][r3]vstack=3`,"antes-despues.png"]);
