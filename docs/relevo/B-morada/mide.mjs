import {execFileSync} from "node:child_process";
export const lab=(r,g,b)=>{const [R,G,B]=[r,g,b].map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4),f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;const X=f((.4124*R+.3576*G+.1805*B)/.9505),Y=f(.2126*R+.7152*G+.0722*B),Z=f((.0193*R+.1192*G+.9505*B)/1.089);return[116*Y-16,500*(X-Y),200*(Y-Z)]};
export const abre=(f,w,h)=>{const p=execFileSync("ffmpeg",["-v","error","-i",f,"-vf",`scale=${w}:${h}`,"-f","rawvideo","-pix_fmt","rgb24","-"],{maxBuffer:1<<28});return (x,y)=>{const i=(Math.round(y)*w+Math.round(x))*3;return [p[i],p[i+1],p[i+2]]}};
export const media=(e,x,y,a,b)=>{let s=[0,0,0],n=0,v=0,l=[];for(let j=-b;j<=b;j++)for(let i=-b;i<=b;i++){const q=Math.hypot(i,j);if(q>=a&&q<=b){const c=e(x+i,y+j);c.forEach((k,m)=>s[m]+=k);l.push(lab(...c)[0]);n++}}const m=s.map(k=>k/n),L=l.reduce((p,q)=>p+q,0)/n;return {rgb:m.map(Math.round),lab:lab(...m),sd:Math.sqrt(l.reduce((p,q)=>p+(q-L)**2,0)/n)}};
export const dE=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
export const hue=([r,g,b])=>{const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m||1;let h=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;return (h*60+360)%360};
