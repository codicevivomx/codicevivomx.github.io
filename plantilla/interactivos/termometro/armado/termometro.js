var Cr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gm=0,Ch=1,Hm=2;var Do=1,Vm=2,ls=3,Lr=0,un=1,Yt=2,ea=0,No=1,Ni=2,Ph=3,Lh=4,jm=5;var cs=100,Wm=101,qm=102,Xm=103,Km=104,Ym=200,Jm=201,$m=202,Zm=203,Qm=204,eg=205,tg=206,ng=207,ig=208,rg=209,ag=210,sg=211,og=212,lg=213,cg=214,Ih=0,Dh=1,Nh=2,kc=3,Oh=4,Fh=5,Uh=6,Bh=7,ug=0,hg=1,dg=2,Oi=0,kh=1,zh=2,Gh=3,Hh=4,Vh=5,jh=6,Wh=7;var Oo=301,us=302,zc=303,Gc=304,hs=1e3,ds=1001,Hc=1002,pi=1003,Vc=1004;var ta=1005;var _n=1006,ps=1007;var fi=1008;var mi=1009,pg=1010,fg=1011,Fo=1012,qh=1013,Ir=1014,hr=1015,Fi=1016,Xh=1017,Kh=1018,na=1020,mg=35902,gg=35899,_g=1021,bg=1022,dr=1023,fs=1026,Dr=1027,vg=1028,Yh=1029,ia=1030,Jh=1031;var $h=1033,jc=33776,Wc=33777,qc=33778,Xc=33779,Zh=35840,Qh=35841,ed=35842,td=35843,nd=36196,id=37492,rd=37496,ad=37488,sd=37489,Kc=37490,od=37491,ld=37808,cd=37809,ud=37810,hd=37811,dd=37812,pd=37813,fd=37814,md=37815,gd=37816,_d=37817,bd=37818,vd=37819,xd=37820,yd=37821,Md=36492,Sd=36494,Ed=36495,Td=36283,wd=36284,Yc=36285,Ad=36286;var Rd=2300,Jc=2301;var Cd=0,Uo=1,ms=2;var Pd=0,xg=1,ra="",On="srgb",Fn="srgb-linear",Ld="linear",Et="srgb";var yg=512,Mg=513,Sg=514,Id=515,Eg=516,Tg=517,Dd=518,Nd=519;var Od="300 es",Fd=2e3;function _b(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wg(){let i=Ga("canvas");return i.style.display="block",i}var jf={},Ha=null;function to(...i){let e="THREE."+i.shift();Ha?Ha("log",e,...i):console.log(e,...i)}function Ag(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){let e="THREE."+(i=Ag(i)).shift();if(Ha)Ha("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function qe(...i){let e="THREE."+(i=Ag(i)).shift();if(Ha)Ha("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qr(...i){let e=i.join(" ");e in jf||(jf[e]=!0,Be(...i))}function Rg(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var Cg={[Ih]:0,[Nh]:6,[Oh]:4,[kc]:5,[Dh]:1,[Uh]:2,[Bh]:7,[Fh]:3},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wf=1234567,ka=Math.PI/180,Xr=180/Math.PI;function gi(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(mn[255&i]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[255&e]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[63&t|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[255&n]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Ud(i,e){return(i%e+e)%e}function vb(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function xb(i,e,t){return i!==e?(t-i)/(e-i):0}function Zs(i,e,t){return(1-t)*i+t*e}function yb(i,e,t,n){return Zs(i,e,1-Math.exp(-t*n))}function Mb(i,e=1){return e-Math.abs(Ud(i,2*e)-e)}function Sb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function Eb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function Tb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wb(i,e){return i+Math.random()*(e-i)}function Ab(i){return i*(.5-Math.random())}function Rb(i){i!==void 0&&(Wf=i);let e=Wf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function Cb(i){return i*ka}function Pb(i){return i*Xr}function Lb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ib(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Db(i,e,t,n,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),u=s((e+n)/2),h=a((e-n)/2),p=s((e-n)/2),f=a((n-e)/2),d=s((n-e)/2);switch(r){case"XYX":i.set(o*u,l*h,l*p,o*c);break;case"YZY":i.set(l*p,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*p,o*u,o*c);break;case"XZX":i.set(o*u,l*d,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*d,o*c);break;case"ZYZ":i.set(l*d,l*f,o*u,o*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function $c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kd(i,e){if(e.constructor===Float32Array)return i;let t=$c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function zd(i,e){if(e.constructor===Float32Array)return i;let t=$c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Jt={DEG2RAD:ka,RAD2DEG:Xr,generateUUID:gi,clamp:tt,euclideanModulo:Ud,mapLinear:vb,inverseLerp:xb,lerp:Zs,damp:yb,pingpong:Mb,smoothstep:Sb,smootherstep:Eb,randInt:Tb,randFloat:wb,randFloatSpread:Ab,seededRandom:Rb,degToRad:Cb,radToDeg:Pb,isPowerOfTwo:Lb,ceilPowerOfTwo:Ib,floorPowerOfTwo:Bd,setQuaternionFromProperEuler:Db,normalize:zd,denormalize:kd},Wd=class Wd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wd.prototype.isVector2=!0;var ae=Wd,It=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],p=a[s+0],f=a[s+1],d=a[s+2],_=a[s+3];if(h!==_||l!==p||c!==f||u!==d){let g=l*p+c*f+u*d+h*_;g<0&&(p=-p,f=-f,d=-d,_=-_,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),v=Math.sin(b);m=Math.sin(m*b)/v,l=l*m+p*(o=Math.sin(o*b)/v),c=c*m+f*o,u=u*m+d*o,h=h*m+_*o}else{l=l*m+p*o,c=c*m+f*o,u=u*m+d*o,h=h*m+_*o;let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=a[s],p=a[s+1],f=a[s+2],d=a[s+3];return e[t]=o*d+u*h+l*f-c*p,e[t+1]=l*d+u*p+c*h-o*f,e[t+2]=c*d+u*f+o*p-l*h,e[t+3]=u*d-o*h-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(a/2),p=l(n/2),f=l(r/2),d=l(a/2);switch(s){case"XYZ":this._x=p*u*h+c*f*d,this._y=c*f*h-p*u*d,this._z=c*u*d+p*f*h,this._w=c*u*h-p*f*d;break;case"YXZ":this._x=p*u*h+c*f*d,this._y=c*f*h-p*u*d,this._z=c*u*d-p*f*h,this._w=c*u*h+p*f*d;break;case"ZXY":this._x=p*u*h-c*f*d,this._y=c*f*h+p*u*d,this._z=c*u*d+p*f*h,this._w=c*u*h-p*f*d;break;case"ZYX":this._x=p*u*h-c*f*d,this._y=c*f*h+p*u*d,this._z=c*u*d-p*f*h,this._w=c*u*h+p*f*d;break;case"YZX":this._x=p*u*h+c*f*d,this._y=c*f*h+p*u*d,this._z=c*u*d-p*f*h,this._w=c*u*h-p*f*d;break;case"XZY":this._x=p*u*h-c*f*d,this._y=c*f*h-p*u*d,this._z=c*u*d+p*f*h,this._w=c*u*h+p*f*d;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=n+o+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-l)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-n*c,this._z=a*u+s*c+n*l-r*o,this._w=s*u-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qd=class qd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),u=2*(o*t-a*r),h=2*(a*n-s*t);return this.x=t+l*c+s*h-o*u,this.y=n+l*u+o*c-a*h,this.z=r+l*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hu.copy(this).projectOnVector(e),this.sub(Hu)}reflect(e){return this.sub(Hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qd.prototype.isVector3=!0;var w=qd,Hu=new w,qf=new It,Xd=class Xd{constructor(e,t,n,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],p=n[2],f=n[5],d=n[8],_=r[0],g=r[3],m=r[6],b=r[1],v=r[4],x=r[7],y=r[2],M=r[5],S=r[8];return a[0]=s*_+o*b+l*y,a[3]=s*g+o*v+l*M,a[6]=s*m+o*x+l*S,a[1]=c*_+u*b+h*y,a[4]=c*g+u*v+h*M,a[7]=c*m+u*x+h*S,a[2]=p*_+f*b+d*y,a[5]=p*g+f*v+d*M,a[8]=p*m+f*x+d*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-n*a*u+n*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*s-o*c,p=o*l-u*a,f=c*a-s*l,d=t*h+n*p+r*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return e[0]=h*_,e[1]=(r*c-u*n)*_,e[2]=(o*n-r*s)*_,e[3]=p*_,e[4]=(u*t-r*l)*_,e[5]=(r*a-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(s*t-n*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return qr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vu.makeScale(e,t)),this}rotate(e){return qr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vu.makeRotation(-e)),this}translate(e,t){return qr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xd.prototype.isMatrix3=!0;var Ye=Xd,Vu=new Ye,Xf=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nb(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=za(r.r),r.g=za(r.g),r.b=za(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fn]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:Xf,fromXYZ:Kf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[On]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:Xf,fromXYZ:Kf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var st=Nb();function nr(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function za(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Sa,rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sa===void 0&&(Sa=Ga("canvas")),Sa.width=e.width,Sa.height=e.height;let r=Sa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Sa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ga("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*nr(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*nr(t[n]/255)):t[n]=nr(t[n]);return{data:t,width:e.width,height:e.height}}return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ob=0,Va=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ob++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(ju(r[s].image)):a.push(ju(r[s]))}else a=ju(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function ju(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Fb=0,Wu=new w,Kt=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fb++}),this.uuid=gi(),this.name="",this.source=new Va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:Be(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null,Kt.DEFAULT_MAPPING=300,Kt.DEFAULT_ANISOTROPY=1;var Kd=class Kd{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],f=l[5],d=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+_)<.1&&Math.abs(d+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(f+1)/2,y=(m+1)/2,M=(u+p)/4,S=(h+_)/4,P=(d+g)/4;return v>x&&v>y?v<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(v),r=M/n,a=S/n):x>y?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=M/r,a=P/r):y<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(y),n=S/a,r=P/a),this.set(n,r,a,t),this}let b=Math.sqrt((g-d)*(g-d)+(h-_)*(h-_)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(g-d)/b,this.y=(h-_)/b,this.z=(p-u)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kd.prototype.isVector4=!0;var vt=Kd,ac=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Kt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Va(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends ac{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},no=class extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bc=class Bc{constructor(e,t,n,r,a,s,o,l,c,u,h,p,f,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,u,h,p,f,d,_,g)}set(e,t,n,r,a,s,o,l,c,u,h,p,f,d,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=a,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=p,m[3]=f,m[7]=d,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ea.setFromMatrixColumn(e,0).length(),a=1/Ea.setFromMatrixColumn(e,1).length(),s=1/Ea.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let p=s*u,f=s*h,d=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+d*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=d+f*c,t[10]=s*l}else if(e.order==="YXZ"){let p=l*u,f=l*h,d=c*u,_=c*h;t[0]=p+_*o,t[4]=d*o-f,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=f*o-d,t[6]=_+p*o,t[10]=s*l}else if(e.order==="ZXY"){let p=l*u,f=l*h,d=c*u,_=c*h;t[0]=p-_*o,t[4]=-s*h,t[8]=d+f*o,t[1]=f+d*o,t[5]=s*u,t[9]=_-p*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let p=s*u,f=s*h,d=o*u,_=o*h;t[0]=l*u,t[4]=d*c-f,t[8]=p*c+_,t[1]=l*h,t[5]=_*c+p,t[9]=f*c-d,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let p=s*l,f=s*c,d=o*l,_=o*c;t[0]=l*u,t[4]=_-p*h,t[8]=d*h+f,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+d,t[10]=p-_*h}else if(e.order==="XZY"){let p=s*l,f=s*c,d=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+_,t[5]=s*u,t[9]=f*h-d,t[2]=d*h-f,t[6]=o*u,t[10]=_*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ub,e,Bb)}lookAt(e,t,n){let r=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),br.crossVectors(n,zn),br.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),br.crossVectors(n,zn)),br.normalize(),Tl.crossVectors(zn,br),r[0]=br.x,r[4]=Tl.x,r[8]=zn.x,r[1]=br.y,r[5]=Tl.y,r[9]=zn.y,r[2]=br.z,r[6]=Tl.z,r[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],p=n[9],f=n[13],d=n[2],_=n[6],g=n[10],m=n[14],b=n[3],v=n[7],x=n[11],y=n[15],M=r[0],S=r[4],P=r[8],F=r[12],R=r[1],k=r[5],N=r[9],L=r[13],H=r[2],q=r[6],X=r[10],U=r[14],W=r[3],ue=r[7],he=r[11],Me=r[15];return a[0]=s*M+o*R+l*H+c*W,a[4]=s*S+o*k+l*q+c*ue,a[8]=s*P+o*N+l*X+c*he,a[12]=s*F+o*L+l*U+c*Me,a[1]=u*M+h*R+p*H+f*W,a[5]=u*S+h*k+p*q+f*ue,a[9]=u*P+h*N+p*X+f*he,a[13]=u*F+h*L+p*U+f*Me,a[2]=d*M+_*R+g*H+m*W,a[6]=d*S+_*k+g*q+m*ue,a[10]=d*P+_*N+g*X+m*he,a[14]=d*F+_*L+g*U+m*Me,a[3]=b*M+v*R+x*H+y*W,a[7]=b*S+v*k+x*q+y*ue,a[11]=b*P+v*N+x*X+y*he,a[15]=b*F+v*L+x*U+y*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],f=e[14],d=e[3],_=e[7],g=e[11],m=e[15],b=l*f-c*p,v=o*f-c*h,x=o*p-l*h,y=s*f-c*u,M=s*p-l*u,S=s*h-o*u;return t*(_*b-g*v+m*x)-n*(d*b-g*y+m*M)+r*(d*v-_*y+m*S)-a*(d*x-_*M+g*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-o*c)-n*(a*u-o*l)+r*(a*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],f=e[11],d=e[12],_=e[13],g=e[14],m=e[15],b=t*o-n*s,v=t*l-r*s,x=t*c-a*s,y=n*l-r*o,M=n*c-a*o,S=r*c-a*l,P=u*_-h*d,F=u*g-p*d,R=u*m-f*d,k=h*g-p*_,N=h*m-f*_,L=p*m-f*g,H=b*L-v*N+x*k+y*R-M*F+S*P;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/H;return e[0]=(o*L-l*N+c*k)*q,e[1]=(r*N-n*L-a*k)*q,e[2]=(_*S-g*M+m*y)*q,e[3]=(p*M-h*S-f*y)*q,e[4]=(l*R-s*L-c*F)*q,e[5]=(t*L-r*R+a*F)*q,e[6]=(g*x-d*S-m*v)*q,e[7]=(u*S-p*x+f*v)*q,e[8]=(s*N-o*R+c*P)*q,e[9]=(n*R-t*N-a*P)*q,e[10]=(d*M-_*x+m*b)*q,e[11]=(h*x-u*M-f*b)*q,e[12]=(o*F-s*k-l*P)*q,e[13]=(t*k-n*F+r*P)*q,e[14]=(_*v-d*y-g*b)*q,e[15]=(u*y-h*v+p*b)*q,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,h=o+o,p=a*c,f=a*u,d=a*h,_=s*u,g=s*h,m=o*h,b=l*c,v=l*u,x=l*h,y=n.x,M=n.y,S=n.z;return r[0]=(1-(_+m))*y,r[1]=(f+x)*y,r[2]=(d-v)*y,r[3]=0,r[4]=(f-x)*M,r[5]=(1-(p+m))*M,r[6]=(g+b)*M,r[7]=0,r[8]=(d+v)*S,r[9]=(g-b)*S,r[10]=(1-(p+_))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=Ea.set(r[0],r[1],r[2]).length(),o=Ea.set(r[4],r[5],r[6]).length(),l=Ea.set(r[8],r[9],r[10]).length();a<0&&(s=-s),oi.copy(this);let c=1/s,u=1/o,h=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,t.setFromRotationMatrix(oi),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,u=2*a/(t-e),h=2*a/(n-r),p=(t+e)/(t-e),f=(n+r)/(n-r),d,_;if(l)d=a/(s-a),_=s*a/(s-a);else if(o===2e3)d=-(s+a)/(s-a),_=-2*s*a/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-s/(s-a),_=-s*a/(s-a)}return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),p=-(t+e)/(t-e),f=-(n+r)/(n-r),d,_;if(l)d=1/(s-a),_=s/(s-a);else if(o===2e3)d=-2/(s-a),_=-(s+a)/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);d=-1/(s-a),_=-a/(s-a)}return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Bc.prototype.isMatrix4=!0;var Ve=Bc,Ea=new w,oi=new Ve,Ub=new w(0,0,0),Bb=new w(1,1,1),br=new w,Tl=new w,zn=new w,Yf=new Ve,Jf=new It,ln=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(tt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jf.setFromEuler(this),this.setFromQuaternion(Jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var ja=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},kb=0,$f=new w,Ta=new It,Ki=new Ve,wl=new w,ks=new w,zb=new w,Gb=new It,Zf=new w(1,0,0),Qf=new w(0,1,0),em=new w(0,0,1),tm={type:"added"},Hb={type:"removed"},wa={type:"childadded",child:null},qu={type:"childremoved",child:null},Lt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kb++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new ln,n=new It,r=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Ye}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.multiply(Ta),this}rotateOnWorldAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.premultiply(Ta),this}rotateX(e){return this.rotateOnAxis(Zf,e)}rotateY(e){return this.rotateOnAxis(Qf,e)}rotateZ(e){return this.rotateOnAxis(em,e)}translateOnAxis(e,t){return $f.copy(e).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zf,e)}translateY(e){return this.translateOnAxis(Qf,e)}translateZ(e){return this.translateOnAxis(em,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wl.copy(e):wl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(ks,wl,this.up):Ki.lookAt(wl,ks,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Ta.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tm),wa.child=e,this.dispatchEvent(wa),wa.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hb),qu.child=e,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tm),wa.child=e,this.dispatchEvent(wa),wa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,zb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,Gb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),p=s(e.skeletons),f=s(e.animations),d=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=r,n;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Lt.DEFAULT_UP=new w(0,1,0),Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vb={type:"move"},Wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,d=.005;c.inputState.pinching&&p>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},Al={h:0,s:0,l:0};function Xu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=st.workingColorSpace){if(e=Ud(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Xu(s,a,e+1/3),this.g=Xu(s,a,e),this.b=Xu(s,a,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function n(a){a!==void 0&&parseFloat(a)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Pg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=za(e.r),this.g=za(e.g),this.b=za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return st.workingToColorSpace(gn.copy(this),e),65536*Math.round(tt(255*gn.r,0,255))+256*Math.round(tt(255*gn.g,0,255))+Math.round(tt(255*gn.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(gn.copy(this),t);let n=gn.r,r=gn.g,a=gn.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let h=s-o;switch(c=u<=.5?h/(s+o):h/(2-s-o),s){case n:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-n)/h+2;break;case a:l=(n-r)/h+4}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e="srgb"){st.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,r=gn.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(Al);let n=Zs(vr.h,Al.h,t),r=Zs(vr.s,Al.s,t),a=Zs(vr.l,Al.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Ue;Ue.NAMES=Pg;var io=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new w,Yi=new w,Ku=new w,Ji=new w,Aa=new w,Ra=new w,nm=new w,Yu=new w,Ju=new w,$u=new w,Zu=new vt,Qu=new vt,eh=new vt,Ti=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),li.subVectors(e,t),r.cross(li);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){li.subVectors(r,t),Yi.subVectors(n,t),Ku.subVectors(e,t);let s=li.dot(li),o=li.dot(Yi),l=li.dot(Ku),c=Yi.dot(Yi),u=Yi.dot(Ku),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;let p=1/h,f=(c*l-o*u)*p,d=(s*u-o*l)*p;return a.set(1-f-d,d,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ji)!==null&&Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ji.x),l.addScaledVector(s,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return Zu.setScalar(0),Qu.setScalar(0),eh.setScalar(0),Zu.fromBufferAttribute(e,t),Qu.fromBufferAttribute(e,n),eh.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Zu,a.x),s.addScaledVector(Qu,a.y),s.addScaledVector(eh,a.z),s}static isFrontFacing(e,t,n,r){return li.subVectors(n,t),Yi.subVectors(e,t),li.cross(Yi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),.5*li.cross(Yi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;Aa.subVectors(r,n),Ra.subVectors(a,n),Yu.subVectors(e,n);let l=Aa.dot(Yu),c=Ra.dot(Yu);if(l<=0&&c<=0)return t.copy(n);Ju.subVectors(e,r);let u=Aa.dot(Ju),h=Ra.dot(Ju);if(u>=0&&h<=u)return t.copy(r);let p=l*h-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),t.copy(n).addScaledVector(Aa,s);$u.subVectors(e,a);let f=Aa.dot($u),d=Ra.dot($u);if(d>=0&&f<=d)return t.copy(a);let _=f*c-l*d;if(_<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(Ra,o);let g=u*d-f*h;if(g<=0&&h-u>=0&&f-d>=0)return nm.subVectors(a,r),o=(h-u)/(h-u+(f-d)),t.copy(r).addScaledVector(nm,o);let m=1/(g+_+p);return s=_*m,o=p*m,t.copy(n).addScaledVector(Aa,s).addScaledVector(Ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ci):ci.fromBufferAttribute(a,s),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rl.copy(n.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),Cl.subVectors(this.max,zs),Ca.subVectors(e.a,zs),Pa.subVectors(e.b,zs),La.subVectors(e.c,zs),xr.subVectors(Pa,Ca),yr.subVectors(La,Pa),Hr.subVectors(Ca,La);let t=[0,-xr.z,xr.y,0,-yr.z,yr.y,0,-Hr.z,Hr.y,xr.z,0,-xr.x,yr.z,0,-yr.x,Hr.z,0,-Hr.x,-xr.y,xr.x,0,-yr.y,yr.x,0,-Hr.y,Hr.x,0];return!!th(t,Ca,Pa,La,Cl)&&(t=[1,0,0,0,1,0,0,0,1],!!th(t,Ca,Pa,La,Cl)&&(Pl.crossVectors(xr,yr),t=[Pl.x,Pl.y,Pl.z],th(t,Ca,Pa,La,Cl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ci).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new w,new w,new w,new w,new w,new w,new w,new w],ci=new w,Rl=new xt,Ca=new w,Pa=new w,La=new w,xr=new w,yr=new w,Hr=new w,zs=new w,Cl=new w,Pl=new w,Vr=new w;function th(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){Vr.fromArray(i,a);let o=r.x*Math.abs(Vr.x)+r.y*Math.abs(Vr.y)+r.z*Math.abs(Vr.z),l=e.dot(Vr),c=t.dot(Vr),u=n.dot(Vr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var pw=jb();function jb(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,a[l]=c|u}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var qt=new w,Ll=new ae,Wb=0,an=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?$c(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ll.fromBufferAttribute(this,t),Ll.applyMatrix3(e),this.setXY(t,Ll.x,Ll.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zd(e,this.array)}};var ro=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ao=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},qb=new xt,Gs=new w,nh=new w,En=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qb.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Gs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(nh)),this.expandByPoint(Gs.copy(e.center).sub(nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xb=0,$n=new Ve,ih=new Lt,Ia=new w,Gn=new xt,Hs=new xt,rn=new w,mt=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xb++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_b(e)?ao:ro)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Ye().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return ih.lookAt(e),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ia).negate(),this.translate(Ia.x,Ia.y,Ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Gn.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Gn.min,Hs.min),Gn.expandByPoint(rn),rn.addVectors(Gn.max,Hs.max),Gn.expandByPoint(rn)):(Gn.expandByPoint(Hs.min),Gn.expandByPoint(Hs.max))}Gn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)rn.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(rn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)rn.fromBufferAttribute(o,c),l&&(Ia.fromBufferAttribute(e,c),rn.add(Ia)),r=Math.max(r,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===n.count||(s=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new w,l[F]=new w;let u=new w,h=new w,p=new w,f=new ae,d=new ae,_=new ae,g=new w,m=new w;function b(F,R,k){c[F]=c[R]=c[k]=1,u.fromBufferAttribute(n,F),h.fromBufferAttribute(n,R),p.fromBufferAttribute(n,k),f.fromBufferAttribute(a,F),d.fromBufferAttribute(a,R),_.fromBufferAttribute(a,k),h.sub(u),p.sub(u),d.sub(f),_.sub(f);let N=1/(d.x*_.y-_.x*d.y);isFinite(N)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(p,-d.y).multiplyScalar(N),m.copy(p).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(N),o[F].add(g),o[R].add(g),o[k].add(g),l[F].add(m),l[R].add(m),l[k].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let F=0,R=v.length;F<R;++F){let k=v[F],N=k.start;for(let L=N,H=N+k.count;L<H;L+=3)b(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let x=new w,y=new w,M=new w,S=new w;function P(F){M.fromBufferAttribute(r,F),S.copy(M);let R=o[F];x.copy(R),x.sub(M.multiplyScalar(M.dot(R))).normalize(),y.crossVectors(S,R);let k=y.dot(l[F])<0?-1:1;s.setXYZW(F,x.x,x.y,x.z,k)}for(let F=0,R=n.count;F<R;++F)c[F]&&P(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new an(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new w,a=new w,s=new w,o=new w,l=new w,c=new w,u=new w,h=new w;if(e)for(let p=0,f=e.count;p<f;p+=3){let d=e.getX(p+0),_=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,p=new c.constructor(l.length*u),f=0,d=0;for(let _=0,g=l.length;_<g;_++){f=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*u;for(let m=0;m<u;m++)p[d++]=c[f++]}return new an(p,u,h)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){let p=e(c[u],n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],h=a[c];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=im(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=im(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function im(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new w,Er=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?$c(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){to("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){to("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zd(e,this.data.array)}},rh=new w,Kb=new w,Yb=new Ye,Sn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rh.subVectors(n,t).cross(Kb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yb.getNormalMatrix(e),r=this.coplanarPoint(rh).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Da,Jb=0,Tn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jb++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:Be(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Sn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ir=class extends Tn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vs=new w,Na=new w,Oa=new w,Fa=new ae,js=new ae,Lg=new Ve,Il=new w,Ws=new w,Dl=new w,rm=new ae,ah=new ae,am=new ae,Tr=class extends Lt{constructor(e=new ir){if(super(),this.isSprite=!0,this.type="Sprite",Da===void 0){Da=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kr(t,5);Da.setIndex([0,1,2,0,2,3]),Da.setAttribute("position",new Er(n,3,0,!1)),Da.setAttribute("uv",new Er(n,2,3,!1))}this.geometry=Da,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Na.setFromMatrixScale(this.matrixWorld),Lg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Oa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Na.multiplyScalar(-Oa.z);let n=this.material.rotation,r,a;n!==0&&(a=Math.cos(n),r=Math.sin(n));let s=this.center;Nl(Il.set(-.5,-.5,0),Oa,s,Na,r,a),Nl(Ws.set(.5,-.5,0),Oa,s,Na,r,a),Nl(Dl.set(.5,.5,0),Oa,s,Na,r,a),rm.set(0,0),ah.set(1,0),am.set(1,1);let o=e.ray.intersectTriangle(Il,Ws,Dl,!1,Vs);if(o===null&&(Nl(Ws.set(-.5,.5,0),Oa,s,Na,r,a),ah.set(0,1),o=e.ray.intersectTriangle(Il,Dl,Ws,!1,Vs),o===null))return;let l=e.ray.origin.distanceTo(Vs);l<e.near||l>e.far||t.push({distance:l,point:Vs.clone(),uv:Ti.getInterpolation(Vs,Il,Ws,Dl,rm,ah,am,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Nl(i,e,t,n,r,a){Fa.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(js.x=a*Fa.x-r*Fa.y,js.y=r*Fa.x+a*Fa.y):js.copy(Fa),i.copy(e),i.x+=js.x,i.y+=js.y,i.applyMatrix4(Lg)}var fw=new w,mw=new w;var Zi=new w,sh=new w,Ol=new w,Fl=new w,Ri=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){sh.copy(e).add(t).multiplyScalar(.5),Ol.copy(t).sub(e).normalize(),Fl.copy(this.origin).sub(sh);let a=.5*e.distanceTo(t),s=-this.direction.dot(Ol),o=Fl.dot(this.direction),l=-Fl.dot(Ol),c=Fl.lengthSq(),u=Math.abs(1-s*s),h,p,f,d;if(u>0)if(h=s*l-o,p=s*o-l,d=a*u,h>=0)if(p>=-d)if(p<=d){let _=1/u;h*=_,p*=_,f=h*(h+s*p+2*o)+p*(s*h+p+2*l)+c}else p=a,h=Math.max(0,-(s*p+o)),f=-h*h+p*(p+2*l)+c;else p=-a,h=Math.max(0,-(s*p+o)),f=-h*h+p*(p+2*l)+c;else p<=-d?(h=Math.max(0,-(-s*a+o)),p=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+p*(p+2*l)+c):p<=d?(h=0,p=Math.min(Math.max(-a,-l),a),f=p*(p+2*l)+c):(h=Math.max(0,-(s*a+o)),p=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+p*(p+2*l)+c);else p=s>0?-a:a,h=Math.max(0,-(s*p+o)),f=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(sh).addScaledVector(Ol,p),f}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),r=Zi.dot(Zi)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(a=(e.min.y-p.y)*u,s=(e.max.y-p.y)*u):(a=(e.max.y-p.y)*u,s=(e.min.y-p.y)*u),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-s.x,p=e.y-s.y,f=e.z-s.z,d=t.x-s.x,_=t.y-s.y,g=t.z-s.z,m=n.x-s.x,b=n.y-s.y,v=n.z-s.z,x=Math.abs(l),y=Math.abs(c),M=Math.abs(u),S,P,F,R,k,N,L,H,q,X,U,W;if(x>=y&&x>=M?(F=l,N=h,q=d,W=m,l>=0?(S=c,P=u,R=p,k=f,L=_,H=g,X=b,U=v):(S=u,P=c,R=f,k=p,L=g,H=_,X=v,U=b)):y>=M?(F=c,N=p,q=_,W=b,c>=0?(S=u,P=l,R=f,k=h,L=g,H=d,X=v,U=m):(S=l,P=u,R=h,k=f,L=d,H=g,X=m,U=v)):(F=u,N=f,q=g,W=v,u>=0?(S=l,P=c,R=h,k=p,L=d,H=_,X=m,U=b):(S=c,P=l,R=p,k=h,L=_,H=d,X=b,U=m)),F===0)return null;let ue=S/F,he=P/F,Me=R-ue*N,J=k-he*N,de=L-ue*q,ge=H-he*q,pe=X-ue*W,Te=U-he*W,_e=pe*ge-Te*de,Se=Me*Te-J*pe,fe=de*J-ge*Me;if(r){if(_e<0||Se<0||fe<0)return null}else if((_e<0||Se<0||fe<0)&&(_e>0||Se>0||fe>0))return null;let Ce=_e+Se+fe;if(Ce===0)return null;let re=1/F*(_e*N+Se*q+fe*W);return(Ce>0?re<0:re>0)?null:this.at(re/Ce,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sm=new Ve,jr=new Ri,Ul=new En,om=new w,Bl=new w,kl=new w,zl=new w,oh=new w,Gl=new w,lm=new w,Hl=new w,lt=class extends Lt{constructor(e=new mt,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Gl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],h=a[l];u!==0&&(oh.fromBufferAttribute(h,e),s?Gl.addScaledVector(oh,u):Gl.addScaledVector(oh.sub(t),u))}t.add(Gl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(a),jr.copy(e.ray).recast(e.near),Ul.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Ul,om)===null||jr.origin.distanceToSquared(om)>(e.far-e.near)**2))return;sm.copy(a).invert(),jr.copy(e.ray).applyMatrix4(sm),n.boundingBox!==null&&jr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,jr)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,p=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let d=0,_=p.length;d<_;d++){let g=p[d],m=s[g.materialIndex];for(let b=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));b<v;b+=3)r=Vl(this,m,e,n,c,u,h,o.getX(b),o.getX(b+1),o.getX(b+2)),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);d<_;d+=3)r=Vl(this,s,e,n,c,u,h,o.getX(d),o.getX(d+1),o.getX(d+2)),r&&(r.faceIndex=Math.floor(d/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let d=0,_=p.length;d<_;d++){let g=p[d],m=s[g.materialIndex];for(let b=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));b<v;b+=3)r=Vl(this,m,e,n,c,u,h,b,b+1,b+2),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);d<_;d+=3)r=Vl(this,s,e,n,c,u,h,d,d+1,d+2),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}};function $b(i,e,t,n,r,a,s,o){let l;if(l=e.side===1?n.intersectTriangle(s,a,r,!0,o):n.intersectTriangle(r,a,s,e.side===0,o),l===null)return null;Hl.copy(o),Hl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Hl);return c<t.near||c>t.far?null:{distance:c,point:Hl.clone(),object:i}}function Vl(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,Bl),i.getVertexPosition(l,kl),i.getVertexPosition(c,zl);let u=$b(i,e,t,n,Bl,kl,zl,lm);if(u){let h=new w;Ti.getBarycoord(lm,Bl,kl,zl,h),r&&(u.uv=Ti.getInterpolatedAttribute(r,o,l,c,h,new ae)),a&&(u.uv1=Ti.getInterpolatedAttribute(a,o,l,c,h,new ae)),s&&(u.normal=Ti.getInterpolatedAttribute(s,o,l,c,h,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new w,materialIndex:0};Ti.getNormal(Bl,kl,zl,p.normal),u.face=p,u.barycoord=h}return u}var qs=new vt,cm=new vt,um=new vt,Zb=new vt,hm=new Ve,jl=new w,lh=new En,dm=new Ve,ch=new Ri,so=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jl),this.boundingBox.expandByPoint(jl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jl),this.boundingSphere.expandByPoint(jl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lh.copy(this.boundingSphere),lh.applyMatrix4(r),e.ray.intersectsSphere(lh)!==!1&&(dm.copy(r).invert(),ch.copy(e.ray).applyMatrix4(dm),this.boundingBox!==null&&ch.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,ch)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;cm.fromBufferAttribute(r.attributes.skinIndex,e),um.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(qs.copy(t),t.set(0,0,0,0)):(qs.set(t.x,t.y,t.z,1),t.set(0,0,0)),qs.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=um.getComponent(a);if(s!==0){let o=cm.getComponent(a);hm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Zb.copy(qs).applyMatrix4(hm),s)}}return t.isVector4&&(t.w=qs.w),t.applyMatrix4(this.bindMatrixInverse)}},qa=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xa=class extends Kt{constructor(e=null,t=1,n=1,r,a,s,o,l,c=1003,u=1003,h,p){super(null,s,o,l,c,u,r,a,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pm=new Ve,Qb=new Ve,oo=class i{constructor(e=[],t=[]){this.uuid=gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:Qb;pm.multiplyMatrices(o,t[a]),pm.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xa(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(Be("Skeleton: No bone found with UUID:",a),s=new qa),this.bones.push(s),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},rr=class extends an{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ua=new Ve,fm=new Ve,Wl=[],mm=new xt,ev=new Ve,Xs=new lt,Ks=new En,lo=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ev)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ua),mm.copy(e.boundingBox).applyMatrix4(Ua),this.boundingBox.union(mm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ua),Ks.copy(e.boundingSphere).applyMatrix4(Ua),this.boundingSphere.union(Ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),e.ray.intersectsSphere(Ks)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ua),fm.multiplyMatrices(n,Ua),Xs.matrixWorld=fm,Xs.raycast(e,Wl);for(let s=0,o=Wl.length;s<o;s++){let l=Wl[s];l.instanceId=a,l.object=this,t.push(l)}Wl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xa(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wr=new En,tv=new ae(.5,.5),ql=new w,ar=class{constructor(e=new Sn,t=new Sn,n=new Sn,r=new Sn,a=new Sn,s=new Sn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],h=a[5],p=a[6],f=a[7],d=a[8],_=a[9],g=a[10],m=a[11],b=a[12],v=a[13],x=a[14],y=a[15];if(r[0].setComponents(c-s,f-u,m-d,y-b).normalize(),r[1].setComponents(c+s,f+u,m+d,y+b).normalize(),r[2].setComponents(c+o,f+h,m+_,y+v).normalize(),r[3].setComponents(c-o,f-h,m-_,y-v).normalize(),n)r[4].setComponents(l,p,g,x).normalize(),r[5].setComponents(c-l,f-p,m-g,y-x).normalize();else if(r[4].setComponents(c-l,f-p,m-g,y-x).normalize(),t===2e3)r[5].setComponents(c+l,f+p,m+g,y+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,p,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){Wr.center.set(0,0,0);let t=tv.distanceTo(e.center);return Wr.radius=.7071067811865476+t,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ql.x=r.normal.x>0?e.max.x:e.min.x,ql.y=r.normal.y>0?e.max.y:e.min.y,ql.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gm=new Ve,co=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];gm.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new ar),n[r].setFromProjectionMatrix(gm,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ar),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _h=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},gw=new Ve,_w=new Ue(1,1,1),bw=new ar,vw=new co,xw=new xt,yw=new En,Mw=new w,Sw=new w,Ew=new w,Tw=new w,ww=new _h,Aw=new lt;var Ci=class extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},oc=new w,lc=new w,_m=new Ve,Ys=new Ri,Xl=new En,uh=new w,bm=new w,Yr=class extends Lt{constructor(e=new mt,t=new Ci){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)oc.fromBufferAttribute(t,r-1),lc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=oc.distanceTo(lc);e.setAttribute("lineDistance",new We(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(r),Xl.radius+=a,e.ray.intersectsSphere(Xl)===!1)return;_m.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(_m);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);for(let d=p,_=f-1;d<_;d+=c){let g=u.getX(d),m=u.getX(d+1),b=Kl(this,e,Ys,l,g,m,d);b&&t.push(b)}if(this.isLineLoop){let d=u.getX(f-1),_=u.getX(p),g=Kl(this,e,Ys,l,d,_,f-1);g&&t.push(g)}}else{let p=Math.max(0,s.start),f=Math.min(h.count,s.start+s.count);for(let d=p,_=f-1;d<_;d+=c){let g=Kl(this,e,Ys,l,d,d+1,d);g&&t.push(g)}if(this.isLineLoop){let d=Kl(this,e,Ys,l,f-1,p,f-1);d&&t.push(d)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Kl(i,e,t,n,r,a,s){let o=i.geometry.attributes.position;if(oc.fromBufferAttribute(o,r),lc.fromBufferAttribute(o,a),t.distanceSqToSegment(oc,lc,uh,bm)>n)return;uh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(uh);return l<e.near||l>e.far?void 0:{distance:l,point:bm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var vm=new w,xm=new w,sr=class extends Yr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)vm.fromBufferAttribute(t,r),xm.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+vm.distanceTo(xm);e.setAttribute("lineDistance",new We(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},uo=class extends Yr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ka=class extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ym=new Ve,bh=new Ri,Yl=new En,Jl=new w,ho=class extends Lt{constructor(e=new mt,t=new Ka){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(r),Yl.radius+=a,e.ray.intersectsSphere(Yl)===!1)return;ym.copy(r).invert(),bh.copy(e.ray).applyMatrix4(ym);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null)for(let h=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);h<p;h++){let f=c.getX(h);Jl.fromBufferAttribute(u,f),Mm(Jl,f,l,r,e,t,this)}else for(let h=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);h<p;h++)Jl.fromBufferAttribute(u,h),Mm(Jl,h,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Mm(i,e,t,n,r,a,s){let o=bh.distanceSqToPoint(i);if(o<t){let l=new w;bh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var po=class extends Kt{constructor(e=[],t=301,n,r,a,s,o,l,c,u){super(e,t,n,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ya=class extends Kt{constructor(e,t,n,r,a,s,o,l,c){super(e,t,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var or=class extends Kt{constructor(e,t,n=1014,r,a,s,o=1003,l=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,a,s,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Va(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fo=class extends or{constructor(e,t=1014,n=301,r,a,s=1003,o=1003,l,c=1026){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,a,s,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mo=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hi=class i extends mt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],u=[],h=[],p=0,f=0;function d(_,g,m,b,v,x,y,M,S,P,F){let R=x/S,k=y/P,N=x/2,L=y/2,H=M/2,q=S+1,X=P+1,U=0,W=0,ue=new w;for(let he=0;he<X;he++){let Me=he*k-L;for(let J=0;J<q;J++){let de=J*R-N;ue[_]=de*b,ue[g]=Me*v,ue[m]=H,c.push(ue.x,ue.y,ue.z),ue[_]=0,ue[g]=0,ue[m]=M>0?1:-1,u.push(ue.x,ue.y,ue.z),h.push(J/S),h.push(1-he/P),U+=1}}for(let he=0;he<P;he++)for(let Me=0;Me<S;Me++){let J=p+Me+q*he,de=p+Me+q*(he+1),ge=p+(Me+1)+q*(he+1),pe=p+(Me+1)+q*he;l.push(J,de,pe),l.push(de,ge,pe),W+=6}o.addGroup(f,W,F),f+=W,p+=U}d("z","y","x",-1,-1,n,t,e,s,a,0),d("z","y","x",1,-1,n,t,-e,s,a,1),d("x","z","y",1,1,e,n,t,r,s,2),d("x","z","y",1,-1,e,n,-t,r,s,3),d("x","y","z",1,-1,e,t,n,r,a,4),d("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Jr=class i extends mt{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,p=t,f=2*h+p,d=2*n+a,_=r+1,g=new w,m=new w;for(let b=0;b<=d;b++){let v=0,x=0,y=0,M=0;if(b<=n){let F=b/n,R=F*Math.PI/2;x=-u-e*Math.cos(R),y=e*Math.sin(R),M=-e*Math.cos(R),v=F*h}else if(b<=n+a){let F=(b-n)/a;x=F*t-u,y=e,M=0,v=h+F*p}else{let F=(b-n-a)/n,R=F*Math.PI/2;x=u+e*Math.sin(R),y=e*Math.cos(R),M=e*Math.sin(R),v=h+p+F*h}let S=Math.max(0,Math.min(1,v/f)),P=0;b===0?P=.5/r:b===d&&(P=-.5/r);for(let F=0;F<=r;F++){let R=F/r,k=R*Math.PI*2,N=Math.sin(k),L=Math.cos(k);m.x=-y*L,m.y=x,m.z=y*N,o.push(m.x,m.y,m.z),g.set(-y*L,M,y*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+P,S)}if(b>0){let F=(b-1)*_;for(let R=0;R<r;R++){let k=F+R,N=F+R+1,L=b*_+R,H=b*_+R+1;s.push(k,N,L),s.push(N,H,L)}}}this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ja=class i extends mt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new w,u=new ae;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let f=n+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(s[p]/e+1)/2,u.y=(s[p+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(o,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},di=class i extends mt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],p=[],f=[],d=0,_=[],g=n/2,m=0;function b(v){let x=d,y=new ae,M=new w,S=0,P=v===!0?e:t,F=v===!0?1:-1;for(let k=1;k<=r;k++)h.push(0,g*F,0),p.push(0,F,0),f.push(.5,.5),d++;let R=d;for(let k=0;k<=r;k++){let N=k/r*l+o,L=Math.cos(N),H=Math.sin(N);M.x=P*H,M.y=g*F,M.z=P*L,h.push(M.x,M.y,M.z),p.push(0,F,0),y.x=.5*L+.5,y.y=.5*H*F+.5,f.push(y.x,y.y),d++}for(let k=0;k<r;k++){let N=x+k,L=R+k;v===!0?u.push(L,L+1,N):u.push(L+1,L,N),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}(function(){let v=new w,x=new w,y=0,M=(t-e)/n;for(let S=0;S<=a;S++){let P=[],F=S/a,R=F*(t-e)+e;for(let k=0;k<=r;k++){let N=k/r,L=N*l+o,H=Math.sin(L),q=Math.cos(L);x.x=R*H,x.y=-F*n+g,x.z=R*q,h.push(x.x,x.y,x.z),v.set(H,M,q).normalize(),p.push(v.x,v.y,v.z),f.push(N,1-F),P.push(d++)}_.push(P)}for(let S=0;S<r;S++)for(let P=0;P<a;P++){let F=_[P][S],R=_[P+1][S],k=_[P+1][S+1],N=_[P][S+1];(e>0||P!==0)&&(u.push(F,R,N),y+=3),(t>0||P!==a-1)&&(u.push(R,k,N),y+=3)}c.addGroup(m,y,0),m+=y})(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cc=class i extends di{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wr=class i extends mt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function o(f,d,_,g){let m=g+1,b=[];for(let v=0;v<=m;v++){b[v]=[];let x=f.clone().lerp(_,v/m),y=d.clone().lerp(_,v/m),M=m-v;for(let S=0;S<=M;S++)b[v][S]=S===0&&v===m?x:x.clone().lerp(y,S/M)}for(let v=0;v<m;v++)for(let x=0;x<2*(m-v)-1;x++){let y=Math.floor(x/2);x%2==0?(l(b[v][y+1]),l(b[v+1][y]),l(b[v][y])):(l(b[v][y+1]),l(b[v+1][y+1]),l(b[v+1][y]))}}function l(f){a.push(f.x,f.y,f.z)}function c(f,d){let _=3*f;d.x=e[_+0],d.y=e[_+1],d.z=e[_+2]}function u(f,d,_,g){g<0&&f.x===1&&(s[d]=f.x-1),_.x===0&&_.z===0&&(s[d]=g/2/Math.PI+.5)}function h(f){return Math.atan2(f.z,-f.x)}function p(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}(function(f){let d=new w,_=new w,g=new w;for(let m=0;m<t.length;m+=3)c(t[m+0],d),c(t[m+1],_),c(t[m+2],g),o(d,_,g,f)})(r),(function(f){let d=new w;for(let _=0;_<a.length;_+=3)d.x=a[_+0],d.y=a[_+1],d.z=a[_+2],d.normalize().multiplyScalar(f),a[_+0]=d.x,a[_+1]=d.y,a[_+2]=d.z})(n),(function(){let f=new w;for(let d=0;d<a.length;d+=3){f.x=a[d+0],f.y=a[d+1],f.z=a[d+2];let _=h(f)/2/Math.PI+.5,g=p(f)/Math.PI+.5;s.push(_,1-g)}(function(){let d=new w,_=new w,g=new w,m=new w,b=new ae,v=new ae,x=new ae;for(let y=0,M=0;y<a.length;y+=9,M+=6){d.set(a[y+0],a[y+1],a[y+2]),_.set(a[y+3],a[y+4],a[y+5]),g.set(a[y+6],a[y+7],a[y+8]),b.set(s[M+0],s[M+1]),v.set(s[M+2],s[M+3]),x.set(s[M+4],s[M+5]),m.copy(d).add(_).add(g).divideScalar(3);let S=h(m);u(b,M+0,d,S),u(v,M+2,_,S),u(x,M+4,g,S)}})(),(function(){for(let d=0;d<s.length;d+=6){let _=s[d+0],g=s[d+2],m=s[d+4],b=Math.max(_,g,m),v=Math.min(_,g,m);b>.9&&v<.1&&(_<.2&&(s[d+0]+=1),g<.2&&(s[d+2]+=1),m<.2&&(s[d+4]+=1))}})()})(),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(a.slice(),3)),this.setAttribute("uv",new We(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},uc=class i extends wr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},$l=new w,Zl=new w,hh=new w,Ql=new Ti,$a=class extends mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(ka*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),p=new Map,f=[];for(let d=0;d<l;d+=3){s?(c[0]=s.getX(d),c[1]=s.getX(d+1),c[2]=s.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:_,b:g,c:m}=Ql;if(_.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Ql.getNormal(hh),h[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let b=0;b<3;b++){let v=(b+1)%3,x=h[b],y=h[v],M=Ql[u[b]],S=Ql[u[v]],P=`${x}_${y}`,F=`${y}_${x}`,R=p.get(F);R?(hh.dot(R.normal)<=a&&(f.push(M.x,M.y,M.z),f.push(S.x,S.y,S.z)),p.set(F,null)):p.has(P)||p.set(P,{index0:c[b],index1:c[v],normal:hh.clone()})}}for(let d of p.values())if(d){let{index0:_,index1:g}=d;$l.fromBufferAttribute(o,_),Zl.fromBufferAttribute(o,g),f.push($l.x,$l.y,$l.z),f.push(Zl.x,Zl.y,Zl.z)}this.setAttribute("position",new We(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let u=n[r];return(r+(s-u)/(n[r+1]-u))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ae:new w);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,r=[],a=[],s=[],o=new w,l=new Ve;for(let f=0;f<=e;f++){let d=f/e;r[f]=this.getTangentAt(d,new w)}a[0]=new w,s[0]=new w;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(tt(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,d))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(tt(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let d=1;d<=e;d++)a[d].applyMatrix4(l.makeRotationAxis(r[d],f*d)),s[d].crossVectors(r[d],a[d])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Za=class extends Vn{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*u-f*h+this.aX,c=p*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hc=class extends Za{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Gd(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,u,h){let p=(s-a)/c-(o-a)/(c+u)+(o-s)/u,f=(o-s)/u-(l-s)/(u+h)+(l-o)/h;p*=u,f*=u,r(s,o,p,f)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var Sm=new w,Em=new w,dh=new Gd,ph=new Gd,fh=new Gd,dc=class extends Vn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new w){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),u=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1),this.closed||c>0?o=r[(c-1)%a]:(Em.subVectors(r[0],r[1]).add(r[0]),o=Em);let h=r[c%a],p=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(Sm.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=Sm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(o.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(l),f);_<1e-4&&(_=1),d<1e-4&&(d=_),g<1e-4&&(g=_),dh.initNonuniformCatmullRom(o.x,h.x,p.x,l.x,d,_,g),ph.initNonuniformCatmullRom(o.y,h.y,p.y,l.y,d,_,g),fh.initNonuniformCatmullRom(o.z,h.z,p.z,l.z,d,_,g)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(o.x,h.x,p.x,l.x,this.tension),ph.initCatmullRom(o.y,h.y,p.y,l.y,this.tension),fh.initCatmullRom(o.z,h.z,p.z,l.z,this.tension));return n.set(dh.calc(u),ph.calc(u),fh.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tm(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),o=i*i;return(2*t-2*n+a+s)*(i*o)+(-3*t+3*n-2*a-s)*o+a*i+t}function nv(i,e){let t=1-i;return t*t*e}function iv(i,e){return 2*(1-i)*i*e}function rv(i,e){return i*i*e}function Qs(i,e,t,n){return nv(i,e)+iv(i,t)+rv(i,n)}function av(i,e){let t=1-i;return t*t*t*e}function sv(i,e){let t=1-i;return 3*t*t*i*e}function ov(i,e){return 3*(1-i)*i*i*e}function lv(i,e){return i*i*i*e}function eo(i,e,t,n,r){return av(i,e)+sv(i,t)+ov(i,n)+lv(i,r)}var go=class extends Vn{constructor(e=new ae,t=new ae,n=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ae){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(eo(e,r.x,a.x,s.x,o.x),eo(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pc=class extends Vn{constructor(e=new w,t=new w,n=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(eo(e,r.x,a.x,s.x,o.x),eo(e,r.y,a.y,s.y,o.y),eo(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends Vn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fc=class extends Vn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Vn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Qs(e,r.x,a.x,s.x),Qs(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Vn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Qs(e,r.x,a.x,s.x),Qs(e,r.y,a.y,s.y),Qs(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],h=r[s>r.length-3?r.length-1:s+2];return n.set(Tm(o,l.x,c.x,u.x,h.x),Tm(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ae().fromArray(r))}return this}},mc=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:dc,CubicBezierCurve:go,CubicBezierCurve3:pc,EllipseCurve:Za,LineCurve:_o,LineCurve3:fc,QuadraticBezierCurve:bo,QuadraticBezierCurve3:vo,SplineCurve:xo}),gc=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new mc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},yo=class extends gc{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _o(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new bo(this.currentPoint.clone(),new ae(e,t),new ae(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new go(this.currentPoint.clone(),new ae(e,t),new ae(n,r),new ae(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){let c=new Za(e,t,n,r,a,s,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mo=class extends yo{constructor(e){super(e),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new yo().fromJSON(r))}return this}};function cv(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=Ig(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=fv(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let p=t;p<r;p+=t){let f=i[p],d=i[p+1];f<o&&(o=f),d<l&&(l=d),f>u&&(u=f),d>h&&(h=d)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return So(a,s,t,o,l,c,0),s}function Ig(i,e,t,n,r){let a;if(r===Tv(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=wm(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=wm(s/n|0,i[s],i[s+1],a);return a&&Qa(a,a.next)&&(To(a),a=a.next),a}function $r(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Qa(n,n.next)&&Ft(n.prev,n,n.next)!==0)n=n.next;else{if(To(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function So(i,e,t,n,r,a,s){if(!i)return;!s&&a&&vv(i,n,r,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(a?hv(i,n,r,a):uv(i))e.push(l.i,i.i,c.i),To(i),i=c.next,o=c.next;else if((i=c)===o){s?s===1?So(i=dv($r(i),e),e,t,n,r,a,2):s===2&&pv(i,e,t,n,r,a):So($r(i),e,t,n,r,a,1);break}}}function uv(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,a,s),h=Math.min(o,l,c),p=Math.max(r,a,s),f=Math.max(o,l,c),d=n.next;for(;d!==e;){if(d.x>=u&&d.x<=p&&d.y>=h&&d.y<=f&&Js(r,o,a,l,s,c,d.x,d.y)&&Ft(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function hv(i,e,t,n){let r=i.prev,a=i,s=i.next;if(Ft(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,u=r.y,h=a.y,p=s.y,f=Math.min(o,l,c),d=Math.min(u,h,p),_=Math.max(o,l,c),g=Math.max(u,h,p),m=vh(f,d,e,t,n),b=vh(_,g,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=m&&x&&x.z<=b;){if(v.x>=f&&v.x<=_&&v.y>=d&&v.y<=g&&v!==r&&v!==s&&Js(o,u,l,h,c,p,v.x,v.y)&&Ft(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&Js(o,u,l,h,c,p,x.x,x.y)&&Ft(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=d&&v.y<=g&&v!==r&&v!==s&&Js(o,u,l,h,c,p,v.x,v.y)&&Ft(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=b;){if(x.x>=f&&x.x<=_&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&Js(o,u,l,h,c,p,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function dv(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Qa(n,r)&&Ng(n,t,t.next,r)&&Eo(n,r)&&Eo(r,n)&&(e.push(n.i,t.i,r.i),To(t),To(t.next),t=i=r),t=t.next}while(t!==i);return $r(t)}function pv(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Mv(s,o)){let l=Og(s,o);return s=$r(s,s.next),l=$r(l,l.next),So(s,e,t,n,r,a,0),void So(l,e,t,n,r,a,0)}o=o.next}s=s.next}while(s!==i)}function fv(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let o=Ig(i,e[a]*n,a<s-1?e[a+1]*n:i.length,n,!1);o===o.next&&(o.steiner=!0),r.push(yv(o))}r.sort(mv);for(let a=0;a<r.length;a++)t=gv(r[a],t);return t}function mv(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function gv(i,e){let t=_v(i,e);if(!t)return e;let n=Og(t,i);return $r(n,n.next),$r(t,t.next)}function _v(i,e){let t=e,n=i.x,r=i.y,a,s=-1/0;if(Qa(i,t))return t;do{if(Qa(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Dg(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);Eo(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&bv(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function bv(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function vv(i,e,t,n){let r=i;do r.z===0&&(r.z=vh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,xv(r)}function xv(i){let e,t=1;do{let n,r=i;i=null;let a=null;for(e=0;r;){e++;let s=r,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,o--):(n=s,s=s.nextZ,l--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;r=s}a.nextZ=null,t*=2}while(e>1);return i}function vh(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function yv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Dg(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function Js(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&Dg(i,e,t,n,r,a,s,o)}function Mv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sv(i,e)&&(Eo(i,e)&&Eo(e,i)&&Ev(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||Qa(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Qa(i,e){return i.x===e.x&&i.y===e.y}function Ng(i,e,t,n){let r=tc(Ft(i,e,t)),a=tc(Ft(i,e,n)),s=tc(Ft(t,n,i)),o=tc(Ft(t,n,e));return r!==a&&s!==o||!(r!==0||!ec(i,t,e))||!(a!==0||!ec(i,n,e))||!(s!==0||!ec(t,i,n))||!(o!==0||!ec(t,e,n))}function ec(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function tc(i){return i>0?1:i<0?-1:0}function Sv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ng(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Eo(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function Ev(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Og(i,e){let t=xh(i.i,i.x,i.y),n=xh(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function wm(i,e,t,n){let r=xh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function To(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tv(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var yh=class{static triangulate(e,t,n=2){return cv(e,t,n)}},wi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];Am(e),Rm(n,e);let s=e.length;t.forEach(Am);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Rm(n,t[l]);let o=yh.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Am(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var _c=class i extends mt{constructor(e=new Mo([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:wv,v,x,y,M,S,P=!1;if(m){v=m.getSpacedPoints(u),P=!0,p=!1;let re=!!m.isCatmullRomCurve3&&m.closed;x=m.computeFrenetFrames(u,re),y=new w,M=new w,S=new w}p||(g=0,f=0,d=0,_=0);let F=o.extractPoints(c),R=F.shape,k=F.holes;if(!wi.isClockWise(R)){R=R.reverse();for(let re=0,me=k.length;re<me;re++){let I=k[re];wi.isClockWise(I)&&(k[re]=I.reverse())}}function N(re){let me=10000000000000001e-36,I=re[0];for(let Z=1;Z<=re.length;Z++){let T=Z%re.length,E=re[T],D=E.x-I.x,j=E.y-I.y,B=D*D+j*j,K=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(I.x),Math.abs(I.y));B<=me*K*K?(re.splice(T,1),Z--):I=E}}N(R),k.forEach(N);let L=k.length,H=R;for(let re=0;re<L;re++){let me=k[re];R=R.concat(me)}function q(re,me,I){return me||qe("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(me,I)}let X=R.length;function U(re,me,I){let Z,T,E,D=re.x-me.x,j=re.y-me.y,B=I.x-re.x,K=I.y-re.y,te=D*D+j*j,O=D*K-j*B;if(Math.abs(O)>Number.EPSILON){let ie=Math.sqrt(te),xe=Math.sqrt(B*B+K*K),Ae=me.x-j/ie,le=me.y+D/ie,He=((I.x-K/xe-Ae)*K-(I.y+B/xe-le)*B)/(D*K-j*B);Z=Ae+D*He-re.x,T=le+j*He-re.y;let ve=Z*Z+T*T;if(ve<=2)return new ae(Z,T);E=Math.sqrt(ve/2)}else{let ie=!1;D>Number.EPSILON?B>Number.EPSILON&&(ie=!0):D<-Number.EPSILON?B<-Number.EPSILON&&(ie=!0):Math.sign(j)===Math.sign(K)&&(ie=!0),ie?(Z=-j,T=D,E=Math.sqrt(te)):(Z=D,T=j,E=Math.sqrt(te/2))}return new ae(Z/E,T/E)}let W=[];for(let re=0,me=H.length,I=me-1,Z=re+1;re<me;re++,I++,Z++)I===me&&(I=0),Z===me&&(Z=0),W[re]=U(H[re],H[I],H[Z]);let ue=[],he,Me,J=W.concat();for(let re=0,me=L;re<me;re++){let I=k[re];he=[];for(let Z=0,T=I.length,E=T-1,D=Z+1;Z<T;Z++,E++,D++)E===T&&(E=0),D===T&&(D=0),he[Z]=U(I[Z],I[E],I[D]);ue.push(he),J=J.concat(he)}if(g===0)Me=wi.triangulateShape(H,k);else{let re=[],me=[];for(let I=0;I<g;I++){let Z=I/g,T=f*Math.cos(Z*Math.PI/2),E=d*Math.sin(Z*Math.PI/2)+_;for(let D=0,j=H.length;D<j;D++){let B=q(H[D],W[D],E);Te(B.x,B.y,-T),Z===0&&re.push(B)}for(let D=0,j=L;D<j;D++){let B=k[D];he=ue[D];let K=[];for(let te=0,O=B.length;te<O;te++){let ie=q(B[te],he[te],E);Te(ie.x,ie.y,-T),Z===0&&K.push(ie)}Z===0&&me.push(K)}}Me=wi.triangulateShape(re,me)}let de=Me.length,ge=d+_;for(let re=0;re<X;re++){let me=p?q(R[re],J[re],ge):R[re];P?(M.copy(x.normals[0]).multiplyScalar(me.x),y.copy(x.binormals[0]).multiplyScalar(me.y),S.copy(v[0]).add(M).add(y),Te(S.x,S.y,S.z)):Te(me.x,me.y,0)}for(let re=1;re<=u;re++)for(let me=0;me<X;me++){let I=p?q(R[me],J[me],ge):R[me];P?(M.copy(x.normals[re]).multiplyScalar(I.x),y.copy(x.binormals[re]).multiplyScalar(I.y),S.copy(v[re]).add(M).add(y),Te(S.x,S.y,S.z)):Te(I.x,I.y,h/u*re)}for(let re=g-1;re>=0;re--){let me=re/g,I=f*Math.cos(me*Math.PI/2),Z=d*Math.sin(me*Math.PI/2)+_;for(let T=0,E=H.length;T<E;T++){let D=q(H[T],W[T],Z);Te(D.x,D.y,h+I)}for(let T=0,E=k.length;T<E;T++){let D=k[T];he=ue[T];for(let j=0,B=D.length;j<B;j++){let K=q(D[j],he[j],Z);P?Te(K.x,K.y+v[u-1].y,v[u-1].x+I):Te(K.x,K.y,h+I)}}}function pe(re,me){let I=re.length;for(;--I>=0;){let Z=I,T=I-1;T<0&&(T=re.length-1);for(let E=0,D=u+2*g;E<D;E++){let j=X*E,B=X*(E+1);Se(me+Z+j,me+T+j,me+T+B,me+Z+B)}}}function Te(re,me,I){l.push(re),l.push(me),l.push(I)}function _e(re,me,I){fe(re),fe(me),fe(I);let Z=r.length/3,T=b.generateTopUV(n,r,Z-3,Z-2,Z-1);Ce(T[0]),Ce(T[1]),Ce(T[2])}function Se(re,me,I,Z){fe(re),fe(me),fe(Z),fe(me),fe(I),fe(Z);let T=r.length/3,E=b.generateSideWallUV(n,r,T-6,T-3,T-2,T-1);Ce(E[0]),Ce(E[1]),Ce(E[3]),Ce(E[1]),Ce(E[2]),Ce(E[3])}function fe(re){r.push(l[3*re+0]),r.push(l[3*re+1]),r.push(l[3*re+2])}function Ce(re){a.push(re.x),a.push(re.y)}(function(){let re=r.length/3;if(p){let me=0,I=X*me;for(let Z=0;Z<de;Z++){let T=Me[Z];_e(T[2]+I,T[1]+I,T[0]+I)}me=u+2*g,I=X*me;for(let Z=0;Z<de;Z++){let T=Me[Z];_e(T[0]+I,T[1]+I,T[2]+I)}}else{for(let me=0;me<de;me++){let I=Me[me];_e(I[2],I[1],I[0])}for(let me=0;me<de;me++){let I=Me[me];_e(I[0]+X*u,I[1]+X*u,I[2]+X*u)}}n.addGroup(re,r.length/3-re,0)})(),(function(){let re=r.length/3,me=0;pe(H,me),me+=H.length;for(let I=0,Z=k.length;I<Z;I++){let T=k[I];pe(T,me),me+=T.length}n.addGroup(re,r.length/3-re,1)})()}this.setAttribute("position",new We(r,3)),this.setAttribute("uv",new We(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Av(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new mc[r.type]().fromJSON(r)),new i(n,e.options)}},wv={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],u=e[3*r+1];return[new ae(a,s),new ae(o,l),new ae(c,u)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],u=e[3*n+1],h=e[3*n+2],p=e[3*r],f=e[3*r+1],d=e[3*r+2],_=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(o-u)<Math.abs(s-c)?[new ae(s,1-l),new ae(c,1-h),new ae(p,1-d),new ae(_,1-m)]:[new ae(o,1-l),new ae(u,1-h),new ae(f,1-d),new ae(g,1-m)]}};function Av(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bc=class i extends wr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},es=class i extends mt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=tt(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],u=1/t,h=new w,p=new ae,f=new w,d=new w,_=new w,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=1*m,f.y=-g,f.z=0*m,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=1*m,f.y=-g,f.z=0*m,d.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(d)}for(let b=0;b<=t;b++){let v=n+b*u*r,x=Math.sin(v),y=Math.cos(v);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*x,h.y=e[M].y,h.z=e[M].x*y,s.push(h.x,h.y,h.z),p.x=b/t,p.y=M/(e.length-1),o.push(p.x,p.y);let S=l[3*M+0]*x,P=l[3*M+1],F=l[3*M+0]*y;c.push(S,P,F)}}for(let b=0;b<t;b++)for(let v=0;v<e.length-1;v++){let x=v+b*e.length,y=x,M=x+e.length,S=x+e.length+1,P=x+1;a.push(y,M,P),a.push(S,P,M)}this.setIndex(a),this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(o,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},vc=class i extends wr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ar=class i extends mt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,p=t/l,f=[],d=[],_=[],g=[];for(let m=0;m<u;m++){let b=m*p-s;for(let v=0;v<c;v++){let x=v*h-a;d.push(x,-b,0),_.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let v=b+c*m,x=b+c*(m+1),y=b+1+c*(m+1),M=b+1+c*m;f.push(v,x,M),f.push(x,y,M)}this.setIndex(f),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xc=class i extends mt{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],u=[],h=e,p=(t-e)/(r=Math.max(1,r)),f=new w,d=new ae;for(let _=0;_<=r;_++){for(let g=0;g<=n;g++){let m=a+g/n*s;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),d.x=(f.x/t+1)/2,d.y=(f.y/t+1)/2,u.push(d.x,d.y)}h+=p}for(let _=0;_<r;_++){let g=_*(n+1);for(let m=0;m<n;m++){let b=m+g,v=b,x=b+n+1,y=b+n+2,M=b+1;o.push(v,x,M),o.push(x,y,M)}}this.setIndex(o),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},yc=class i extends mt{constructor(e=new Mo([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;function c(u){let h=r.length/3,p=u.extractPoints(t),f=p.shape,d=p.holes;wi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=d.length;g<m;g++){let b=d[g];wi.isClockWise(b)===!0&&(d[g]=b.reverse())}let _=wi.triangulateShape(f,d);for(let g=0,m=d.length;g<m;g++){let b=d[g];f=f.concat(b)}for(let g=0,m=f.length;g<m;g++){let b=f[g];r.push(b.x,b.y,0),a.push(0,0,1),s.push(b.x,b.y)}for(let g=0,m=_.length;g<m;g++){let b=_[g],v=b[0]+h,x=b[1]+h,y=b[2]+h;n.push(v,x,y),l+=3}}this.setIndex(n),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Rv(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function Rv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Rr=class i extends mt{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,u=[],h=new w,p=new w,f=[],d=[],_=[],g=[];for(let m=0;m<=n;m++){let b=[],v=m/n,x=s+v*o,y=e*Math.cos(x),M=Math.sqrt(e*e-y*y),S=0;m===0&&s===0?S=.5/t:m===n&&l===Math.PI&&(S=-.5/t);for(let P=0;P<=t;P++){let F=P/t,R=r+F*a;h.x=-M*Math.cos(R),h.y=y,h.z=M*Math.sin(R),d.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),g.push(F+S,1-v),b.push(c++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let v=u[m][b+1],x=u[m][b],y=u[m+1][b],M=u[m+1][b+1];(m!==0||s>0)&&f.push(v,x,M),(m!==n-1||l<Math.PI)&&f.push(x,y,M)}this.setIndex(f),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Mc=class i extends wr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Sc=class i extends mt{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI,s=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],u=[],h=[],p=new w,f=new w,d=new w;for(let _=0;_<=n;_++){let g=s+_/n*o;for(let m=0;m<=r;m++){let b=m/r*a;f.x=(e+t*Math.cos(g))*Math.cos(b),f.y=(e+t*Math.cos(g))*Math.sin(b),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),p.x=e*Math.cos(b),p.y=e*Math.sin(b),d.subVectors(f,p).normalize(),u.push(d.x,d.y,d.z),h.push(m/r),h.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=r;g++){let m=(r+1)*_+g-1,b=(r+1)*(_-1)+g-1,v=(r+1)*(_-1)+g,x=(r+1)*_+g;l.push(m,b,x),l.push(b,v,x)}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Ec=class i extends mt{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=new w,p=new w,f=new w,d=new w,_=new w,g=new w,m=new w;for(let v=0;v<=n;++v){let x=v/n*a*Math.PI*2;b(x,a,s,e,f),b(x+.01,a,s,e,d),g.subVectors(d,f),m.addVectors(d,f),_.crossVectors(g,m),m.crossVectors(_,g),_.normalize(),m.normalize();for(let y=0;y<=r;++y){let M=y/r*Math.PI*2,S=-t*Math.cos(M),P=t*Math.sin(M);h.x=f.x+(S*m.x+P*_.x),h.y=f.y+(S*m.y+P*_.y),h.z=f.z+(S*m.z+P*_.z),l.push(h.x,h.y,h.z),p.subVectors(h,f).normalize(),c.push(p.x,p.y,p.z),u.push(v/n),u.push(y/r)}}for(let v=1;v<=n;v++)for(let x=1;x<=r;x++){let y=(r+1)*(v-1)+(x-1),M=(r+1)*v+(x-1),S=(r+1)*v+x,P=(r+1)*(v-1)+x;o.push(y,M,P),o.push(M,S,P)}function b(v,x,y,M,S){let P=Math.cos(v),F=Math.sin(v),R=y/x*v,k=Math.cos(R);S.x=M*(2+k)*.5*P,S.y=M*(2+k)*F*.5,S.z=M*Math.sin(R)*.5}this.setIndex(o),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Tc=class i extends mt{constructor(e=new vo(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new w,l=new w,c=new ae,u=new w,h=[],p=[],f=[],d=[];function _(g){u=e.getPointAt(g/t,u);let m=s.normals[g],b=s.binormals[g];for(let v=0;v<=r;v++){let x=v/r*Math.PI*2,y=Math.sin(x),M=-Math.cos(x);l.x=M*m.x+y*b.x,l.y=M*m.y+y*b.y,l.z=M*m.z+y*b.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)_(g);_(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,f.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let b=(r+1)*(g-1)+(m-1),v=(r+1)*g+(m-1),x=(r+1)*g+m,y=(r+1)*(g-1)+m;d.push(b,v,y),d.push(v,x,y)}})()})(),this.setIndex(d),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new mc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},wc=class extends mt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new w,a=new w;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],p=h.start;for(let f=p,d=p+h.count;f<d;f+=3)for(let _=0;_<3;_++){let g=o.getX(f+_),m=o.getX(f+(_+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),Cm(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,h=3*o+(c+1)%3;r.fromBufferAttribute(s,u),a.fromBufferAttribute(s,h),Cm(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new We(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Cm(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var Rw=Object.freeze({__proto__:null,BoxGeometry:hi,CapsuleGeometry:Jr,CircleGeometry:Ja,ConeGeometry:cc,CylinderGeometry:di,DodecahedronGeometry:uc,EdgesGeometry:$a,ExtrudeGeometry:_c,IcosahedronGeometry:bc,LatheGeometry:es,OctahedronGeometry:vc,PlaneGeometry:Ar,PolyhedronGeometry:wr,RingGeometry:xc,ShapeGeometry:yc,SphereGeometry:Rr,TetrahedronGeometry:Mc,TorusGeometry:Sc,TorusKnotGeometry:Ec,TubeGeometry:Tc,WireframeGeometry:wc});function aa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Pm(r))r.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Pm(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=aa(i[t]);for(let r in n)e[r]=n[r]}return e}function Pm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Fg={clone:aa,merge:bn},Pv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pv,this.fragmentShader=Lv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=aa(e.uniforms),this.uniformsGroups=Cv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(r.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(r.value);break;case"v3":this.uniforms[n].value=new w().fromArray(r.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ac=class extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zr=class extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends Zr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Rc=class extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cc=class extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sr(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function $s(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Iv(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function Lm(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let o=t[a]*e;for(let l=0;l!==e;++l)r[s++]=i[o+l]}return r}function Dv(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push(...s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var Pi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pc=class extends Pi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,o=2*t-n;break;case 2402:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,l=2*n-t;break;case 2402:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(n-t),u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-t)/(r-t),_=d*d,g=_*d,m=-p*g+2*p*_-p*d,b=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*d+1,v=(-1-f)*g+(1.5+f)*_+.5*d,x=f*g-f*_;for(let y=0;y!==o;++y)a[y]=m*s[u+y]+b*s[c+y]+v*s[l+y]+x*s[h+y];return a}},Lc=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let p=0;p!==o;++p)a[p]=s[c+p]*h+s[l+p]*u;return a}},Ic=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Dc=class extends Pi{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(n-t)/(r-t),_=1-d;for(let g=0;g!==o;++g)a[g]=s[c+g]*_+s[l+g]*d;return a}let p=2*o,f=e-1;for(let d=0;d!==o;++d){let _=s[c+d],g=s[l+d],m=f*p+2*d,b=h[m],v=h[m+1],x=e*p+2*d,y=u[x],M=u[x+1],S=Ov(n,t,b,y,r);a[d]=Ug(S,_,v,M,g)}return a}};function Ug(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function Nv(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function Ov(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let o=Ug(a,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=Nv(a,e,t,n,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Nn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sr(t,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sr(e.times,Array),values:Sr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),$s(e.settings)&&(n.settings={inTangents:Sr(e.settings.inTangents,Array),outTangents:Sr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;$s(this.settings)&&(Im(this.settings.inTangents,e),Im(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;$s(this.settings)&&(Dm(this.settings.inTangents,e),Dm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){qe("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&bb(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,h=u-n,p=u+n;for(let f=0;f!==n;++f){let d=t[u+f];if(d!==t[h+f]||d!==t[p+f]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let u=o*n,h=s*n;for(let p=0;p!==n;++p)t[h+p]=t[u+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,$s(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Im(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Dm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Nn.prototype.ValueTypeName="",Nn.prototype.TimeBufferType=Float32Array,Nn.prototype.ValueBufferType=Float32Array,Nn.prototype.DefaultInterpolation=2301;var er=class extends Nn{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="bool",er.prototype.ValueBufferType=Array,er.prototype.DefaultInterpolation=2300,er.prototype.InterpolantFactoryMethodLinear=void 0,er.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends Nn{constructor(e,t,n,r){super(e,t,n,r)}};wo.prototype.ValueTypeName="color";var lr=class extends Nn{constructor(e,t,n,r){super(e,t,n,r)}};lr.prototype.ValueTypeName="number";var Nc=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)It.slerpFlat(a,0,s,c-o,s,c,l);return a}},Li=class extends Nn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Nc(this.times,this.values,this.getValueSize(),e)}};Li.prototype.ValueTypeName="quaternion",Li.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends Nn{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="string",tr.prototype.ValueBufferType=Array,tr.prototype.DefaultInterpolation=2300,tr.prototype.InterpolantFactoryMethodLinear=void 0,tr.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Nn{constructor(e,t,n,r){super(e,t,n,r)}};cr.prototype.ValueTypeName="vector";var ts=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(Uv(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=n.length;a!==s;++a)t.push(Nn.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let u=Iv(l);l=Lm(l,1,u),c=Lm(c,1,u),r||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new lr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(a);if(u&&u.length>1){let h=u[1],p=r[h];p||(r[h]=p=[]),p.push(c)}}let s=[];for(let o in r)s.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return s}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Fv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return lr;case"vector":case"vector2":case"vector3":case"vector4":return cr;case"color":return wo;case"quaternion":return Li;case"bool":case"boolean":return er;case"string":return tr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Uv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Fv(i.type);if(i.times===void 0){let n=[],r=[];Dv(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return t=e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation),$s(i.settings)&&(t.settings={inTangents:Sr(i.settings.inTangents,Float32Array),outTangents:Sr(i.settings.outTangents,Float32Array)}),t}var Ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Nm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Nm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Nm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Oc=class{constructor(e,t,n){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){let f=c[h],d=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bg=new Oc,Ii=class{constructor(e){this.manager=e!==void 0?e:Bg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi={},Mh=class extends Error{constructor(e,t){super(e),this.response=t}},ns=class extends Ii{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Ai.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(Qi[e]!==void 0)return void Qi[e].push({onLoad:t,onProgress:n,onError:r});Qi[e]=[],Qi[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Qi[e],h=c.body.getReader(),p=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=p?parseInt(p):0,d=f!==0,_=0,g=new ReadableStream({start(m){(function b(){h.read().then(({done:v,value:x})=>{if(v)m.close();else{_+=x.byteLength;let y=new ProgressEvent("progress",{lengthComputable:d,loaded:_,total:f});for(let M=0,S=u.length;M<S;M++){let P=u[M];P.onProgress&&P.onProgress(y)}m.enqueue(x),b()}},v=>{m.error(v)})})()}});return new Response(g)}throw new Mh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(f=>p.decode(f))}}}).then(c=>{Ai.add(`file:${e}`,c);let u=Qi[e];delete Qi[e];for(let h=0,p=u.length;h<p;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Qi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Qi[e];for(let h=0,p=u.length;h<p;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ba=new WeakMap,Fc=class extends Ii{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Ai.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let h=Ba.get(s);h===void 0&&(h=[],Ba.set(s,h)),h.push({onLoad:t,onError:r})}return s}let o=Ga("img");function l(){u(),t&&t(this);let h=Ba.get(this)||[];for(let p=0;p<h.length;p++){let f=h[p];f.onLoad&&f.onLoad(this)}Ba.delete(this),a.manager.itemEnd(e)}function c(h){u(),r&&r(h),Ai.remove(`image:${e}`);let p=Ba.get(this)||[];for(let f=0;f<p.length;f++){let d=p[f];d.onError&&d.onError(h)}Ba.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ao=class extends Ii{constructor(e){super(e)}load(e,t,n,r){let a=new Kt,s=new Fc(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},is=class extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var mh=new Ve,Om=new w,Fm=new w,rs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Om.setFromMatrixPosition(e.matrixWorld),t.position.copy(Om),Fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nc=new w,ic=new It,Ei=new w,as=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nc,ic,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(nc,ic,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mr=new w,Um=new ae,Bm=new ae,zt=class extends as{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Xr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ka*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Xr*Math.atan(Math.tan(.5*ka*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,Um,Bm),t.subVectors(Bm,Um)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ka*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sh=class extends rs{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Xr*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ro=class extends is{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Eh=class extends rs{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0}},Co=class extends is{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Eh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Qr=class extends as{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Th=class extends rs{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Po=class extends is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Th}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ur=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var gh=new WeakMap,Lo=class extends Ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Ai.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{gh.has(s)===!0?(r&&r(gh.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ai.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),gh.set(l,c),Ai.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cw=new Ve,Pw=new Ve,Lw=new Ve;var ss=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zt(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new zt(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new zt(-90,1,e,t);s.layers=this.layers,this.add(s);let o=new zt(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new zt(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new zt(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,p,f),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Uc=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Iw=new w,Dw=new It,Nw=new w,Ow=new w,Fw=new w;var Uw=new w,Bw=new It,kw=new w,zw=new w;var Bv=new RegExp("[\\[\\]\\.:\\/]","g"),Vd="[^\\[\\]\\.:\\/]",kv="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",zv=/((?:WC+[\/:])*)/.source.replace("WC",Vd),Gv=/(WCOD+)?/.source.replace("WCOD",kv),Hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vd),Vv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vd),jv=new RegExp("^"+zv+Gv+Hv+Vv+"$"),Wv=["material","materials","bones","map"],wh=class{constructor(e,t,n){let r=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bv,"")}static parseTrackName(e){let t=jv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Wv.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Be("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void qe("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void qe("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void qe("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void qe("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=wh,St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray],St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gw=new Float32Array(1);var km=new Ve,Di=class{constructor(e,t,n=0,r=1/0){this.ray=new Ri(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return km.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(km),this}intersectObject(e,t=!0,n=[]){return Ah(e,this,n,t),n.sort(zm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)Ah(e[r],this,n,t);return n.sort(zm),n}};function zm(i,e){return i.distance-e.distance}function Ah(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,o=a.length;s<o;s++)Ah(a[s],e,t,!0)}}var os=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Yd=class Yd{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};Yd.prototype.isMatrix2=!0;var Rh=Yd,Hw=new ae;var Vw=new w,jw=new w,Ww=new w,qw=new w,Xw=new w,Kw=new w,Yw=new w;var Jw=new w;var $w=new w,Zw=new Ve,Qw=new Ve;var eA=new w,tA=new Ue,nA=new Ue;var iA=new w,rA=new w,aA=new w;var sA=new w,oA=new as;var lA=new xt;var cA=new w;var Io=class extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function jd(i,e,t,n){let r=qv(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qv(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function a0(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Jv(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,u=i.createBuffer(),h;if(i.bindBuffer(s,u),i.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)h=i.HALF_FLOAT;else if(o instanceof Uint16Array)h=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)h=i.SHORT;else if(o instanceof Uint32Array)h=i.UNSIGNED_INT;else if(o instanceof Int32Array)h=i.INT;else if(o instanceof Int8Array)h=i.BYTE;else if(o instanceof Uint8Array)h=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);h=i.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(i.bindBuffer(o,a),c.length===0)i.bufferSubData(o,0,l);else{c.sort((h,p)=>h.start-p.start);let u=0;for(let h=1;h<c.length;h++){let p=c[u],f=c[h];f.start<=p.start+p.count+1?p.count=Math.max(p.count,f.start+f.count-p.start):(++u,c[u]=f)}c.length=u+1;for(let h=0,p=c.length;h<p;h++){let f=c[h];i.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var $v=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ix=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ax=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ux=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,xx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,yx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ux=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Hx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Kx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Yx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$x=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uy=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,my=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,My=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ty=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,wy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Oy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,By=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ky=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$y=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,i1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,r1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,a1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,c1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,u1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,h1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,p1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,m1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,b1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,y1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,S1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,T1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,w1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,R1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,C1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:$v,alphahash_pars_fragment:Zv,alphamap_fragment:Qv,alphamap_pars_fragment:ex,alphatest_fragment:tx,alphatest_pars_fragment:nx,aomap_fragment:ix,aomap_pars_fragment:rx,batching_pars_vertex:ax,batching_vertex:sx,begin_vertex:ox,beginnormal_vertex:lx,bsdfs:cx,iridescence_fragment:ux,bumpmap_pars_fragment:hx,clipping_planes_fragment:dx,clipping_planes_pars_fragment:px,clipping_planes_pars_vertex:fx,clipping_planes_vertex:mx,color_fragment:gx,color_pars_fragment:_x,color_pars_vertex:bx,color_vertex:vx,common:xx,defaultnormal_vertex:yx,displacementmap_pars_vertex:Mx,displacementmap_vertex:Sx,emissivemap_fragment:Ex,emissivemap_pars_fragment:Tx,colorspace_fragment:wx,colorspace_pars_fragment:Ax,envmap_fragment:Rx,envmap_common_pars_fragment:Cx,envmap_pars_fragment:Px,envmap_pars_vertex:Lx,envmap_physical_pars_fragment:Hx,envmap_vertex:Ix,fog_vertex:Dx,fog_pars_vertex:Nx,fog_fragment:Ox,fog_pars_fragment:Fx,gradientmap_pars_fragment:Ux,lightmap_pars_fragment:Bx,lights_lambert_fragment:kx,lights_lambert_pars_fragment:zx,lights_pars_begin:Gx,lights_toon_fragment:Vx,lights_toon_pars_fragment:jx,lights_phong_fragment:Wx,lights_phong_pars_fragment:qx,lights_physical_fragment:Xx,lights_physical_pars_fragment:Kx,lights_fragment_begin:Yx,lights_fragment_maps:Jx,lights_fragment_end:$x,lightprobes_pars_fragment:Zx,logdepthbuf_fragment:Qx,logdepthbuf_pars_fragment:ey,logdepthbuf_pars_vertex:ty,logdepthbuf_vertex:ny,map_fragment:iy,map_pars_fragment:ry,map_particle_fragment:ay,map_particle_pars_fragment:sy,metalnessmap_fragment:oy,metalnessmap_pars_fragment:ly,morphinstance_vertex:cy,morphcolor_vertex:uy,morphnormal_vertex:hy,morphtarget_pars_vertex:dy,morphtarget_vertex:py,normal_fragment_begin:fy,normal_fragment_maps:my,normal_pars_fragment:gy,normal_pars_vertex:_y,normal_vertex:by,normalmap_pars_fragment:vy,clearcoat_normal_fragment_begin:xy,clearcoat_normal_fragment_maps:yy,clearcoat_pars_fragment:My,iridescence_pars_fragment:Sy,opaque_fragment:Ey,packing:Ty,premultiplied_alpha_fragment:wy,project_vertex:Ay,dithering_fragment:Ry,dithering_pars_fragment:Cy,roughnessmap_fragment:Py,roughnessmap_pars_fragment:Ly,shadowmap_pars_fragment:Iy,shadowmap_pars_vertex:Dy,shadowmap_vertex:Ny,shadowmask_pars_fragment:Oy,skinbase_vertex:Fy,skinning_pars_vertex:Uy,skinning_vertex:By,skinnormal_vertex:ky,specularmap_fragment:zy,specularmap_pars_fragment:Gy,tonemapping_fragment:Hy,tonemapping_pars_fragment:Vy,transmission_fragment:jy,transmission_pars_fragment:Wy,uv_pars_fragment:qy,uv_pars_vertex:Xy,uv_vertex:Ky,worldpos_vertex:Yy,background_vert:Jy,background_frag:$y,backgroundCube_vert:Zy,backgroundCube_frag:Qy,cube_vert:e1,cube_frag:t1,depth_vert:n1,depth_frag:i1,distance_vert:r1,distance_frag:a1,equirect_vert:s1,equirect_frag:o1,linedashed_vert:l1,linedashed_frag:c1,meshbasic_vert:u1,meshbasic_frag:h1,meshlambert_vert:d1,meshlambert_frag:p1,meshmatcap_vert:f1,meshmatcap_frag:m1,meshnormal_vert:g1,meshnormal_frag:_1,meshphong_vert:b1,meshphong_frag:v1,meshphysical_vert:x1,meshphysical_frag:y1,meshtoon_vert:M1,meshtoon_frag:S1,points_vert:E1,points_frag:T1,shadow_vert:w1,shadow_frag:A1,sprite_vert:R1,sprite_frag:C1},Le={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Bi={basic:{uniforms:bn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:bn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:bn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:bn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:bn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ue(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:bn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:bn([Le.points,Le.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:bn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:bn([Le.common,Le.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:bn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:bn([Le.sprite,Le.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:bn([Le.common,Le.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:bn([Le.lights,Le.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Bi.physical={uniforms:bn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Zc={r:0,b:0,g:0},P1=new Ve,s0=new Ye;function L1(i,e,t,n,r,a){let s=new Ue(0),o,l,c=r===!0?0:1,u=null,h=0,p=null;function f(_){let g=_.isScene===!0?_.background:null;if(g&&g.isTexture){let m=_.backgroundBlurriness>0;g=e.get(g,m)}return g}function d(_,g){_.getRGB(Zc,Hd(i)),t.buffers.color.setClear(Zc.r,Zc.g,Zc.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(_,g=1){s.set(_),c=g,d(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(s,c)},render:function(_){let g=!1,m=f(_);m===null?d(s,c):m&&m.isColor&&(d(m,1),g=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(_,g){let m=f(g);m&&m.isCubeTexture?(l===void 0&&(l=new lt(new hi(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:aa(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,v,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(P1.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(s0),l.material.toneMapped=st.getTransfer(m.colorSpace)!==Et,u===m&&h===m.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=m,h=m.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new lt(new Ar(2,2),new cn({name:"BackgroundMaterial",uniforms:aa(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=st.getTransfer(m.colorSpace)!==Et,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),u===m&&h===m.version&&p===i.toneMapping||(o.material.needsUpdate=!0,u=m,h=m.version,p=i.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function I1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function o(m){return i.bindVertexArray(m)}function l(m){return i.deleteVertexArray(m)}function c(m){let b=[],v=[],x=[];for(let y=0;y<t;y++)b[y]=0,v[y]=0,x[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:v,attributeDivisors:x,object:m,attributes:{},index:null}}function u(){let m=a.newAttributes;for(let b=0,v=m.length;b<v;b++)m[b]=0}function h(m){p(m,0)}function p(m,b){let v=a.newAttributes,x=a.enabledAttributes,y=a.attributeDivisors;v[m]=1,x[m]===0&&(i.enableVertexAttribArray(m),x[m]=1),y[m]!==b&&(i.vertexAttribDivisor(m,b),y[m]=b)}function f(){let m=a.newAttributes,b=a.enabledAttributes;for(let v=0,x=b.length;v<x;v++)b[v]!==m[v]&&(i.disableVertexAttribArray(v),b[v]=0)}function d(m,b,v,x,y,M,S){S===!0?i.vertexAttribIPointer(m,b,v,y,M):i.vertexAttribPointer(m,b,v,x,y,M)}function _(){g(),s=!0,a!==r&&(a=r,o(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,b,v,x,y){let M=!1,S=(function(P,F,R,k){let N=k.wireframe===!0,L=n[F.id];L===void 0&&(L={},n[F.id]=L);let H=P.isInstancedMesh===!0?P.id:0,q=L[H];q===void 0&&(q={},L[H]=q);let X=q[R.id];X===void 0&&(X={},q[R.id]=X);let U=X[N];return U===void 0&&(U=c(i.createVertexArray()),X[N]=U),U})(m,x,v,b);a!==S&&(a=S,o(a.object)),M=(function(P,F,R,k){let N=a.attributes,L=F.attributes,H=0,q=R.getAttributes();for(let X in q)if(q[X].location>=0){let U=N[X],W=L[X];if(W===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),U===void 0||U.attribute!==W||W&&U.data!==W.data)return!0;H++}return a.attributesNum!==H||a.index!==k})(m,x,v,y),M&&(function(P,F,R,k){let N={},L=F.attributes,H=0,q=R.getAttributes();for(let X in q)if(q[X].location>=0){let U=L[X];U===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(U=P.instanceColor));let W={};W.attribute=U,U&&U.data&&(W.data=U.data),N[X]=W,H++}a.attributes=N,a.attributesNum=H,a.index=k})(m,x,v,y),y!==null&&e.update(y,i.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(P,F,R,k){u();let N=k.attributes,L=R.getAttributes(),H=F.defaultAttributeValues;for(let q in L){let X=L[q];if(X.location>=0){let U=N[q];if(U===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(U=P.instanceColor)),U!==void 0){let W=U.normalized,ue=U.itemSize,he=e.get(U);if(he===void 0)continue;let Me=he.buffer,J=he.type,de=he.bytesPerElement,ge=J===i.INT||J===i.UNSIGNED_INT||U.gpuType===qh;if(U.isInterleavedBufferAttribute){let pe=U.data,Te=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,_e=U.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Se=0;Se<X.locationSize;Se++)p(X.location+Se,pe.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Se=0;Se<X.locationSize;Se++)h(X.location+Se);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let Se=0;Se<X.locationSize;Se++)d(X.location+Se,ue/X.locationSize,J,W,Te*de,(_e+ue/X.locationSize*Se)*de,ge)}else{if(U.isInstancedBufferAttribute){for(let pe=0;pe<X.locationSize;pe++)p(X.location+pe,U.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let pe=0;pe<X.locationSize;pe++)h(X.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let pe=0;pe<X.locationSize;pe++)d(X.location+pe,ue/X.locationSize,J,W,ue*de,ue/X.locationSize*pe*de,ge)}}else if(H!==void 0){let W=H[q];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(X.location,W);break;case 3:i.vertexAttrib3fv(X.location,W);break;case 4:i.vertexAttrib4fv(X.location,W);break;default:i.vertexAttrib1fv(X.location,W)}}}}f()})(m,b,v,x),y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(y).buffer))},reset:_,resetDefaultState:g,dispose:function(){_();for(let m in n){let b=n[m];for(let v in b){let x=b[v];for(let y in x){let M=x[y];for(let S in M)l(M[S].object),delete M[S];delete x[y]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let b=n[m.id];for(let v in b){let x=b[v];for(let y in x){let M=x[y];for(let S in M)l(M[S].object),delete M[S];delete x[y]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let b in n){let v=n[b],x=m.isInstancedMesh===!0?m.id:0,y=v[x];if(y!==void 0){for(let M in y){let S=y[M];for(let P in S)l(S[P].object),delete S[P];delete y[M]}delete v[x],Object.keys(v).length===0&&delete n[b]}}},releaseStatesOfProgram:function(m){for(let b in n){let v=n[b];for(let x in v){let y=v[x];if(y[m.id]===void 0)continue;let M=y[m.id];for(let S in M)l(M[S].object),delete M[S];delete y[m.id]}}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:f}}function D1(i,e,t){let n;this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=function(r,a,s){s!==0&&(i.drawArraysInstanced(n,r,a,s),t.update(a,n,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,s);let o=0;for(let l=0;l<s;l++)o+=a[l];t.update(o,n,1)}}function N1(i,e,t,n){let r;function a(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(Be("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===dr||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let h=u===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==mi&&u!==hr&&!h&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function O1(i){let e=this,t=null,n=0,r=!1,a=!1,s=new Sn,o=new Ye,l={value:null,needsUpdate:!1};function c(u,h,p,f){let d=u!==null?u.length:0,_=null;if(d!==0){if(_=l.value,f!==!0||_===null){let g=p+4*d,m=h.matrixWorldInverse;o.getNormalMatrix(m),(_===null||_.length<g)&&(_=new Float32Array(g));for(let b=0,v=p;b!==d;++b,v+=4)s.copy(u[b]).applyMatrix4(m,o),s.normal.toArray(_,v),_[v+3]=s.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||n!==0||r;return r=h,n=u.length,p},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,p){let f=u.clippingPlanes,d=u.clipIntersection,_=u.clipShadows,g=i.get(u);if(!r||f===null||f.length===0||a&&!_)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=a?0:n,b=4*m,v=g.clippingState||null;l.value=v,v=c(f,h,b,p);for(let x=0;x!==b;++x)v[x]=t[x];g.clippingState=v,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=m}}}s0.set(-1,0,0,0,1,0,0,0,1);var zo=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new po(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new hi(5,5,5),a=new cn({name:"CubemapFromEquirect",uniforms:aa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:ea});a.uniforms.tEquirect.value=t;let s=new lt(r,a),o=t.minFilter;return t.minFilter===fi&&(t.minFilter=_n),new ss(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}};var F1=new w,U1=new Ue,eu=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ss(1,10,null),this._boxMesh=new lt(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:o=F1}=a,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(U1));let g=new ss(n,r,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=d,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,Bd(e))}_fromTexture(e,t){e.mapping===Oo||e.mapping===us?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=kg(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Oo||e.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=B1(),this._integrationMaterial=k1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=n;s++){let o=i.lodToRoughness(s,n);if(s>n-3)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=z1());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function kg(i,e,t){return new zo(i,{minFilter:fi,generateMipmaps:e,type:Fi,colorSpace:Fn,depthBuffer:t})}function Go(i,e,t){return new cn({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:un,blending:ea,depthTest:!1,depthWrite:!1})}function B1(){return Go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES 256u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function k1(){return Go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function z1(){return Go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES 20
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function zg(){return Go("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gg(){return Go("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function G1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(o,l){return l===zc?o.mapping=Oo:l===Gc&&(o.mapping=us),o}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,h=u===zc||u===Gc,p=u===Oo||u===us;if(h||p){let f=t.get(c),d=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new eu(i)),f=h?n.fromEquirectangular(c,f):n.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),f.texture;if(f!==void 0)return f.texture;{let _=c.image;return h&&_&&_.height>0||p&&_&&(function(g){let m=0,b=6;for(let v=0;v<b;v++)g[v]!==void 0&&m++;return m===b})(_)?(n===null&&(n=new eu(i)),f=h?n.fromEquirectangular(c):n.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),c.addEventListener("dispose",s),f.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let u=c.mapping;if(u===zc||u===Gc){if(e.has(c))return r(e.get(c).texture,c.mapping);{let h=c.image;if(h&&h.height>0){let p=new zo(h.height);return p.fromEquirectangularTexture(i,c),e.set(c,p),c.addEventListener("dispose",a),r(p.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function H1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&qr("WebGLRenderer: "+n+" extension not supported."),r}}}function V1(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(u=>delete r[u]);function o(u){l(u.target)}function l(u){u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete r[u.id],s.unregister(u);let h=a.get(u);h&&(e.remove(h),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function c(u){let h=u.index,p=u.attributes.position,f=0;if(p===void 0)return;let d=h!==null?h.array.length:p.array.length/3-1,_=new(p.count>=65535?ao:ro)(6*Math.ceil(d/3),1),g=_.array;if(h!==null){let b=h.array;f=h.version;for(let v=0,x=0;v<d;v+=3){let y=b[v+0],M=b[v+1],S=b[v+2];g[x++]=y,g[x++]=M,g[x++]=M,g[x++]=S,g[x++]=S,g[x++]=y}}else{f=p.version;for(let b=0,v=0;b<d;b+=3){let x=b+0,y=b+1,M=b+2;g[v++]=x,g[v++]=y,g[v++]=y,g[v++]=M,g[v++]=M,g[v++]=x}}_.version=f;let m=a.get(u);m&&e.remove(m),a.set(u,_)}return{get:function(u,h){return r[h.id]!==void 0||(h.addEventListener("dispose",o),r[h.id]=new WeakRef(h),s.register(h,h.id,h),t.memory.geometries++),h},update:function(u){let h=u.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)},getWireframeAttribute:function(u){let h=a.get(u);if(h){let p=u.index;p!==null&&h.version<p.version&&c(u)}else c(u);return a.get(u)},dispose:function(){for(let u in r){let h=r[u].deref();h!==void 0&&l(h)}}}}function j1(i,e,t){let n,r,a;this.setMode=function(s){n=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,o){i.drawElements(n,o,r,s*a),t.update(o,n,1)},this.renderInstances=function(s,o,l){l!==0&&(i.drawElementsInstanced(n,o,r,s*a,l),t.update(o,n,l))},this.renderMultiDraw=function(s,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,s,0,l);let c=0;for(let u=0;u<l;u++)c+=o[u];t.update(c,n,1)}}function W1(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:qe("WebGLInfo: Unknown draw mode:",n)}}}}function q1(i,e,t){let n=new WeakMap,r=new vt;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(s);if(h===void 0||h.count!==u){h!==void 0&&h.texture.dispose();let p=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,d=s.morphAttributes.color!==void 0,_=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],b=0;p===!0&&(b=1),f===!0&&(b=2),d===!0&&(b=3);let v=s.attributes.position.count*b,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*x*4*u),M=new no(y,v,x,u);M.type=hr,M.needsUpdate=!0;let S=4*b;for(let P=0;P<u;P++){let F=_[P],R=g[P],k=m[P],N=v*x*4*P;for(let L=0;L<F.count;L++){let H=L*S;p===!0&&(r.fromBufferAttribute(F,L),y[N+H+0]=r.x,y[N+H+1]=r.y,y[N+H+2]=r.z,y[N+H+3]=0),f===!0&&(r.fromBufferAttribute(R,L),y[N+H+4]=r.x,y[N+H+5]=r.y,y[N+H+6]=r.z,y[N+H+7]=0),d===!0&&(r.fromBufferAttribute(k,L),y[N+H+8]=r.x,y[N+H+9]=r.y,y[N+H+10]=r.z,y[N+H+11]=k.itemSize===4?r.w:1)}}h={count:u,texture:M,size:new ae(v,x)},n.set(s,h),s.addEventListener("dispose",function P(){M.dispose(),n.delete(s),s.removeEventListener("dispose",P)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let d=0;d<l.length;d++)p+=l[d];let f=s.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",f),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}}}function X1(i,e,t,n,r){let a=new WeakMap;function s(o){let l=o.target;l.removeEventListener("dispose",s),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,u=e.get(o,c);if(a.get(u)!==l&&(e.update(u),a.set(u,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),a.get(o)!==l&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),a.set(o,l))),o.isSkinnedMesh){let h=o.skeleton;a.get(h)!==l&&(h.update(),a.set(h,l))}return u},dispose:function(){a=new WeakMap}}}var K1={[kh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[Gh]:"CINEON_TONE_MAPPING",[Hh]:"ACES_FILMIC_TONE_MAPPING",[jh]:"AGX_TONE_MAPPING",[Wh]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function Y1(i,e,t,n,r,a){let s=new Hn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new mt;u.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new We([0,2,0,0,2,0],2));let h=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new lt(u,h),f=new Qr(-1,1,1,-1,0,1),d,_=null,g=null,m=!1,b=null,v=[],x=!1;this.setSize=function(y,M){s.setSize(y,M),o!==null&&o.setSize(y,M),l!==null&&l.setSize(y,M);for(let S=0;S<v.length;S++){let P=v[S];P.setSize&&P.setSize(y,M)}},this.setEffects=function(y){v=y,x=v.length>0&&v[0].isRenderPass===!0;let M=s.width,S=s.height;v.length>0&&o===null&&(o=new Hn(M,S,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(M,S,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));let P=r===!0&&v.some(F=>F.needsDepthTexture===!0);P!==(s.depthTexture!==null)&&(P===!0&&c===null&&(c=new or(M,S),a===!0&&(c.format=Dr,c.type=na)),s.dispose(),s.depthTexture=P?c:null,s.resolveDepthBuffer=P,s.storeMultisampledDepthBuffer=P);for(let F=0;F<v.length;F++){let R=v[F];R.setSize&&R.setSize(M,S),P&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(y,M){if(m||y.toneMapping===Oi&&v.length===0)return!1;if(b=M,M!==null){let S=M.width,P=M.height;s.width===S&&s.height===P||this.setSize(S,P)}return x===!1&&y.setRenderTarget(s),d=y.toneMapping,y.toneMapping=Oi,!0},this.hasRenderPass=function(){return x},this.end=function(y,M){y.toneMapping=d,m=!0;let S=s,P=o;for(let F=0;F<v.length;F++){let R=v[F];R.enabled!==!1&&(R.render(y,P,S,M),R.needsSwap!==!1&&(S=P,P=P===o?l:o))}if(_!==y.outputColorSpace||g!==y.toneMapping){_=y.outputColorSpace,g=y.toneMapping,h.defines={},st.getTransfer(_)===Et&&(h.defines.SRGB_TRANSFER="");let F=K1[g];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(b),y.render(p,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var o0=new Kt,l0=new or(1,1),c0=new fo(1),u0=new no,h0=new sc,d0=new po,Hg=[],Vg=[],jg=new Float32Array(16),Wg=new Float32Array(9),qg=new Float32Array(4);function _s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Hg[r];if(a===void 0&&(a=new Float32Array(r),Hg[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nu(i,e){let t=Vg[e];t===void 0&&(t=new Int32Array(e),Vg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function J1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function Z1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function Q1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function eM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;qg.set(n),i.uniformMatrix2fv(this.addr,!1,qg),Zt(t,n)}}function tM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Wg.set(n),i.uniformMatrix3fv(this.addr,!1,Wg),Zt(t,n)}}function nM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;jg.set(n),i.uniformMatrix4fv(this.addr,!1,jg),Zt(t,n)}}function iM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function aM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function sM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function oM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function cM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function uM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function iu(i){return i.version===0&&(i.compareFunction=Nd,i.needsUpdate=!0),i}function hM(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_2D_SHADOW?iu(l0):o0,t.setTexture2D(e||a,r)}function dM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||h0,r)}function pM(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_CUBE_SHADOW?iu(c0):d0,t.setTextureCube(e||a,r)}function fM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||u0,r)}function mM(i){switch(i){case 5126:return J1;case 35664:return $1;case 35665:return Z1;case 35666:return Q1;case 35674:return eM;case 35675:return tM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return rM;case 35668:case 35672:return aM;case 35669:case 35673:return sM;case 5125:return oM;case 36294:return lM;case 36295:return cM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return dM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return fM}}function gM(i,e){i.uniform1fv(this.addr,e)}function _M(i,e){let t=_s(e,this.size,2);i.uniform2fv(this.addr,t)}function bM(i,e){let t=_s(e,this.size,3);i.uniform3fv(this.addr,t)}function vM(i,e){let t=_s(e,this.size,4);i.uniform4fv(this.addr,t)}function xM(i,e){let t=_s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yM(i,e){let t=_s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function MM(i,e){let t=_s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function SM(i,e){i.uniform1iv(this.addr,e)}function EM(i,e){i.uniform2iv(this.addr,e)}function TM(i,e){i.uniform3iv(this.addr,e)}function wM(i,e){i.uniform4iv(this.addr,e)}function AM(i,e){i.uniform1uiv(this.addr,e)}function RM(i,e){i.uniform2uiv(this.addr,e)}function CM(i,e){i.uniform3uiv(this.addr,e)}function PM(i,e){i.uniform4uiv(this.addr,e)}function LM(i,e,t){let n=this.cache,r=e.length,a=nu(t,r),s;$t(n,a)||(i.uniform1iv(this.addr,a),Zt(n,a)),s=this.type===i.SAMPLER_2D_SHADOW?iu(l0):o0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function IM(i,e,t){let n=this.cache,r=e.length,a=nu(t,r);$t(n,a)||(i.uniform1iv(this.addr,a),Zt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||h0,a[s])}function DM(i,e,t){let n=this.cache,r=e.length,a=nu(t,r),s;$t(n,a)||(i.uniform1iv(this.addr,a),Zt(n,a)),s=this.type===i.SAMPLER_CUBE_SHADOW?iu(c0):d0;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function NM(i,e,t){let n=this.cache,r=e.length,a=nu(t,r);$t(n,a)||(i.uniform1iv(this.addr,a),Zt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||u0,a[s])}function OM(i){switch(i){case 5126:return gM;case 35664:return _M;case 35665:return bM;case 35666:return vM;case 35674:return xM;case 35675:return yM;case 35676:return MM;case 5124:case 35670:return SM;case 35667:case 35671:return EM;case 35668:case 35672:return TM;case 35669:case 35673:return wM;case 5125:return AM;case 36294:return RM;case 36295:return CM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return LM;case 35679:case 36299:case 36307:return IM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return NM}}var Zd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mM(t.type)}},Qd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OM(t.type)}},ep=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},Jd=/(\w+)(\])?(\[|\.)?/g;function Xg(i,e){i.seq.push(e),i.map[e.id]=e}function FM(i,e,t){let n=i.name,r=n.length;for(Jd.lastIndex=0;;){let a=Jd.exec(n),s=Jd.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){Xg(t,c===void 0?new Zd(o,i,e):new Qd(o,i,e));break}{let u=t.map[o];u===void 0&&(u=new ep(o),Xg(t,u)),t=u}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s);FM(o,e.getUniformLocation(t,o.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Kg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var UM=0;function BM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var Yg=new Ye;function kM(i){st._getMatrix(Yg,st.workingColorSpace,i);let e=`mat3( ${Yg.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Ld:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+BM(i.getShaderSource(e),s)}return r}function zM(i,e){let t=kM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var GM={[kh]:"Linear",[zh]:"Reinhard",[Gh]:"Cineon",[Hh]:"ACESFilmic",[jh]:"AgX",[Wh]:"Neutral",[Vh]:"Custom"};function HM(i,e){let t=GM[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qc=new w;function VM(){return st.getLuminanceCoefficients(Qc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Qc.x.toFixed(4)}, ${Qc.y.toFixed(4)}, ${Qc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function WM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function ko(i){return i!==""}function $g(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var XM=/^[ \t]*#include +<([\w\d./]+)>/gm;function tp(i){return i.replace(XM,KM)}function KM(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tp(t)}var YM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qg(i){return i.replace(YM,JM)}function JM(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function e0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var $M={[Do]:"SHADOWMAP_TYPE_PCF",[ls]:"SHADOWMAP_TYPE_VSM"};function ZM(i){return $M[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var QM={[us]:"ENVMAP_MODE_REFRACTION"};function eS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":QM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tS={[ug]:"ENVMAP_BLENDING_MULTIPLY",[hg]:"ENVMAP_BLENDING_MIX",[dg]:"ENVMAP_BLENDING_ADD"};function nS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tS[i.combine]||"ENVMAP_BLENDING_NONE"}function iS(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=ZM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=eS(t),h=nS(t),p=jM(t),f=WM(a),d=r.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ko).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ko).join(`
`),g.length>0&&(g+=`
`)):(_=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),g=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?at.tonemapping_pars_fragment:"",t.toneMapping!==Oi?HM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,zM("linearToOutputTexel",t.outputColorSpace),VM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),s=tp(s),s=$g(s,t),s=Zg(s,t),o=tp(o),o=$g(o,t),o=Zg(o,t),s=Qg(s),o=Qg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+_+s,v=m+g+o,x=Kg(r,r.VERTEX_SHADER,b),y=Kg(r,r.FRAGMENT_SHADER,v);function M(R){if(i.debug.checkShaderErrors){let k=r.getProgramInfoLog(d)||"",N=r.getShaderInfoLog(x)||"",L=r.getShaderInfoLog(y)||"",H=k.trim(),q=N.trim(),X=L.trim(),U=!0,W=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,x,y);else{let ue=Jg(r,x,"vertex"),he=Jg(r,y,"fragment");qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+ue+`
`+he)}else H!==""?Be("WebGLProgram: Program Info Log:",H):q!==""&&X!==""||(W=!1);W&&(R.diagnostics={runnable:U,programLog:H,vertexShader:{log:q,prefix:_},fragmentShader:{log:X,prefix:g}})}r.deleteShader(x),r.deleteShader(y),S=new gs(r,d),P=qM(r,d)}let S,P;r.attachShader(d,x),r.attachShader(d,y),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return S===void 0&&M(this),S},this.getAttributes=function(){return P===void 0&&M(this),P};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(d,37297)),F},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=UM++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=y,this}var rS=0,np=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ip(e),t.set(e,n)),n}},ip=class{constructor(e){this.id=rS++,this.code=e,this.usedTimes=0}};function aS(i){return i===ia||i===Kc||i===Yc}function sS(i,e,t,n,r,a){let s=new ja,o=new np,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,_,g,m,b,v){let x=m.fog,y=b.geometry,M=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?m.environment:null,S=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,P=e.get(d.envMap||M,S),F=p[d.type],R=n.precision;d.precision!==null&&(R=n.getMaxPrecision(d.precision),R!==d.precision&&Be("WebGLProgram.getParameters:",d.precision,"not supported, using",R,"instead."));let k=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,N=k!==void 0?k.length:0,L,H,q,X,U=0;if(y.morphAttributes.position!==void 0&&(U=1),y.morphAttributes.normal!==void 0&&(U=2),y.morphAttributes.color!==void 0&&(U=3),F){let Qe=Bi[F];L=Qe.vertexShader,H=Qe.fragmentShader}else{L=d.vertexShader,H=d.fragmentShader;let Qe=o.getVertexShaderStage(d),pt=o.getFragmentShaderStage(d);o.update(d,Qe,pt),q=Qe.id,X=pt.id}let W=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),he=b.isInstancedMesh===!0,Me=b.isBatchedMesh===!0,J=!!d.map,de=!!d.matcap,ge=!!P,pe=ge&&P.isPMREMTexture===!0,Te=!!d.aoMap,_e=!!d.lightMap,Se=!!d.bumpMap&&d.wireframe===!1,fe=!!d.normalMap,Ce=!!d.displacementMap,re=!!d.emissiveMap,me=!!d.metalnessMap,I=!!d.roughnessMap,Z=d.anisotropy>0,T=d.clearcoat>0,E=d.diffuseRoughness>0,D=d.dispersion>0,j=d.retroreflectivity>0,B=d.iridescence>0,K=d.sheen>0,te=d.transmission>0,O=Z&&!!d.anisotropyMap,ie=T&&!!d.clearcoatMap,xe=T&&!!d.clearcoatNormalMap,Ae=T&&!!d.clearcoatRoughnessMap,le=E&&!!d.diffuseRoughnessMap,He=B&&!!d.iridescenceMap,ve=B&&!!d.iridescenceThicknessMap,Ee=K&&!!d.sheenColorMap,rt=K&&!!d.sheenRoughnessMap,nt=!!d.specularMap,we=!!d.specularColorMap,ke=!!d.specularIntensityMap,Xe=te&&!!d.transmissionMap,z=te&&!!d.thicknessMap,Y=!!d.gradientMap,ee=!!d.alphaMap,be=d.alphaTest>0,oe=!!d.alphaHash,ye=!!d.extensions,ze=Oi;d.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(ze=i.toneMapping));let $e=pe?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ze={shaderID:F,shaderType:d.type,shaderName:d.name,vertexShader:L,fragmentShader:H,defines:d.defines,customVertexShaderID:q,customFragmentShaderID:X,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:R,batching:Me,batchingColor:Me&&b._colorsTexture!==null,instancing:he,instancingColor:he&&b.instanceColor!==null,instancingMorph:he&&b.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:J,matcap:de,envMap:ge,envMapMode:ge&&P.mapping,envMapPMREM:pe,envMapMaxLod:pe?$e.length-1:null,envMapSize:pe?$e[0].width:null,aoMap:Te,lightMap:_e,bumpMap:Se,normalMap:fe,displacementMap:Ce,emissiveMap:re,normalMapObjectSpace:fe&&d.normalMapType===xg,normalMapTangentSpace:fe&&d.normalMapType===Pd,packedNormalMap:fe&&d.normalMapType===Pd&&aS(d.normalMap.format),metalnessMap:me,roughnessMap:I,anisotropy:Z,anisotropyMap:O,clearcoat:T,clearcoatMap:ie,clearcoatNormalMap:xe,clearcoatRoughnessMap:Ae,diffuseRoughness:E,diffuseRoughnessMap:le,dispersion:D,retroreflection:j,iridescence:B,iridescenceMap:He,iridescenceThicknessMap:ve,sheen:K,sheenColorMap:Ee,sheenRoughnessMap:rt,specularMap:nt,specularColorMap:we,specularIntensityMap:ke,transmission:te,transmissionMap:Xe,thicknessMap:z,gradientMap:Y,opaque:d.transparent===!1&&d.blending===No&&d.alphaToCoverage===!1,alphaMap:ee,alphaTest:be,alphaHash:oe,combine:d.combine,mapUv:J&&f(d.map.channel),aoMapUv:Te&&f(d.aoMap.channel),lightMapUv:_e&&f(d.lightMap.channel),bumpMapUv:Se&&f(d.bumpMap.channel),normalMapUv:fe&&f(d.normalMap.channel),displacementMapUv:Ce&&f(d.displacementMap.channel),emissiveMapUv:re&&f(d.emissiveMap.channel),metalnessMapUv:me&&f(d.metalnessMap.channel),roughnessMapUv:I&&f(d.roughnessMap.channel),anisotropyMapUv:O&&f(d.anisotropyMap.channel),clearcoatMapUv:ie&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:xe&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:He&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(d.sheenRoughnessMap.channel),specularMapUv:nt&&f(d.specularMap.channel),specularColorMapUv:we&&f(d.specularColorMap.channel),specularIntensityMapUv:ke&&f(d.specularIntensityMap.channel),transmissionMapUv:Xe&&f(d.transmissionMap.channel),thicknessMapUv:z&&f(d.thicknessMap.channel),alphaMapUv:ee&&f(d.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(fe||Z),vertexNormals:!!y.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!y.attributes.uv&&(J||ee),fog:!!x,useFog:d.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||y.attributes.normal===void 0&&fe===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:U,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:v.filter(Qe=>Qe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:J&&d.map.isVideoTexture===!0&&st.getTransfer(d.map.colorSpace)===Et,decodeVideoTextureEmissive:re&&d.emissiveMap.isVideoTexture===!0&&st.getTransfer(d.emissiveMap.colorSpace)===Et,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Yt,flipSided:d.side===un,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ye&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&d.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze},getProgramCacheKey:function(d){let _=[];if(d.shaderID?_.push(d.shaderID):(_.push(d.customVertexShaderID),_.push(d.customFragmentShaderID)),d.defines!==void 0)for(let g in d.defines)_.push(g),_.push(d.defines[g]);return d.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(_,d),(function(g,m){s.disableAll(),m.instancing&&s.enable(0),m.instancingColor&&s.enable(1),m.instancingMorph&&s.enable(2),m.matcap&&s.enable(3),m.envMap&&s.enable(4),m.normalMapObjectSpace&&s.enable(5),m.normalMapTangentSpace&&s.enable(6),m.clearcoat&&s.enable(7),m.iridescence&&s.enable(8),m.alphaTest&&s.enable(9),m.vertexColors&&s.enable(10),m.vertexAlphas&&s.enable(11),m.vertexUv1s&&s.enable(12),m.vertexUv2s&&s.enable(13),m.vertexUv3s&&s.enable(14),m.vertexTangents&&s.enable(15),m.anisotropy&&s.enable(16),m.alphaHash&&s.enable(17),m.batching&&s.enable(18),m.dispersion&&s.enable(19),m.retroreflection&&s.enable(24),m.diffuseRoughness&&s.enable(25),m.batchingColor&&s.enable(20),m.gradientMap&&s.enable(21),m.packedNormalMap&&s.enable(22),m.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),m.numLightProbeGrids>0&&s.enable(22),m.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(_,d),_.push(i.outputColorSpace)),_.push(d.customProgramCacheKey),_.join()},getUniforms:function(d){let _=p[d.type],g;if(_){let m=Bi[_];g=Fg.clone(m.uniforms)}else g=d.uniforms;return g},acquireProgram:function(d,_){let g=u.get(_);return g!==void 0?++g.usedTimes:(g=new iS(i,_,d,r),c.push(g),u.set(_,g)),g},releaseProgram:function(d){if(--d.usedTimes===0){let _=c.indexOf(d);c[_]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:c,dispose:function(){o.dispose()}}}function oS(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function lS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function t0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function n0(){let i=[],e=0,t=[],n=[],r=[];function a(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function s(o,l,c,u,h,p){let f=i[e];return f===void 0?(f={id:o.id,object:o,geometry:l,material:c,materialVariant:a(o),groupOrder:u,renderOrder:o.renderOrder,z:h,group:p},i[e]=f):(f.id=o.id,f.object=o,f.geometry=l,f.material=c,f.materialVariant=a(o),f.groupOrder=u,f.renderOrder=o.renderOrder,f.z=h,f.group=p),e++,f}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(o,l,c,u,h,p,f){f.reversedDepth===!0&&(h=-h);let d=s(o,l,c,u,h,p);c.transmission>0?n.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(o,l,c,u,h,p){let f=s(o,l,c,u,h,p);c.transmission>0?n.unshift(f):c.transparent===!0?r.unshift(f):t.unshift(f)},finish:function(){for(let o=e,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||lS),n.length>1&&n.sort(l||t0),r.length>1&&r.sort(l||t0)}}}function cS(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new n0,i.set(e,[r])):t>=n.length?(r=new n0,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function uS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Ue};break;case"SpotLight":t={position:new w,direction:new w,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new w,halfWidth:new w,halfHeight:new w}}return i[e.id]=t,t}}}function hS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var dS=0;function pS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fS(i){let e=new uS,t=hS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new w);let r=new w,a=new Ve,s=new Ve;return{setup:function(o){let l=0,c=0,u=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let h=0,p=0,f=0,d=0,_=0,g=0,m=0,b=0,v=0,x=0,y=0,M=0,S=0,P=0;o.sort(pS);for(let R=0,k=o.length;R<k;R++){let N=o[R],L=N.color,H=N.intensity,q=N.distance,X=null;if(N.shadow&&N.shadow.map&&(X=N.shadow.map.texture.format===ia?N.shadow.map.texture:N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)l+=L.r*H,c+=L.g*H,u+=L.b*H;else if(N.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(N.sh.coefficients[U],H);P++}else if(N.isSunLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,ue=t.get(N);ue.shadowIntensity=W.intensity,ue.shadowBias=W.bias,ue.shadowNormalBias=W.normalBias,ue.shadowRadius=W.radius,ue.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=ue,n.sunShadowMap[p]=X;let he=W.getViewportCount();for(let Me=0;Me<he;Me++)n.sunShadowMatrix[f+Me]=W.getMatrix(Me),n.sunShadowCascade[f+Me]=W._cascadeData[Me];f+=he,p++}n.sun[h]=U,h++}else if(N.isDirectionalLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,ue=t.get(N);ue.shadowIntensity=W.intensity,ue.shadowBias=W.bias,ue.shadowNormalBias=W.normalBias,ue.shadowRadius=W.radius,ue.shadowMapSize=W.mapSize,n.directionalShadow[d]=ue,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=N.shadow.matrix,v++}n.directional[d]=U,d++}else if(N.isSpotLight){let U=e.get(N);U.position.setFromMatrixPosition(N.matrixWorld),U.color.copy(L).multiplyScalar(H),U.distance=q,U.coneCos=Math.cos(N.angle),U.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),U.decay=N.decay,n.spot[g]=U;let W=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,W.updateMatrices(N),N.castShadow&&S++),n.spotLightMatrix[g]=W.matrix,N.castShadow){let ue=t.get(N);ue.shadowIntensity=W.intensity,ue.shadowBias=W.bias,ue.shadowNormalBias=W.normalBias,ue.shadowRadius=W.radius,ue.shadowMapSize=W.mapSize,n.spotShadow[g]=ue,n.spotShadowMap[g]=X,y++}g++}else if(N.isRectAreaLight){let U=e.get(N);U.color.copy(L).multiplyScalar(H),U.halfWidth.set(.5*N.width,0,0),U.halfHeight.set(0,.5*N.height,0),n.rectArea[m]=U,m++}else if(N.isPointLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),U.distance=N.distance,U.decay=N.decay,N.castShadow){let W=N.shadow,ue=t.get(N);ue.shadowIntensity=W.intensity,ue.shadowBias=W.bias,ue.shadowNormalBias=W.normalBias,ue.shadowRadius=W.radius,ue.shadowMapSize=W.mapSize,ue.shadowCameraNear=W.camera.near,ue.shadowCameraFar=W.camera.far,n.pointShadow[_]=ue,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=N.shadow.matrix,x++}n.point[_]=U,_++}else if(N.isHemisphereLight){let U=e.get(N);U.skyColor.copy(N.color).multiplyScalar(H),U.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[b]=U,b++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=u;let F=n.hash;F.sunLength===h&&F.directionalLength===d&&F.pointLength===_&&F.spotLength===g&&F.rectAreaLength===m&&F.hemiLength===b&&F.numSunShadows===p&&F.numDirectionalShadows===v&&F.numPointShadows===x&&F.numSpotShadows===y&&F.numSpotMaps===M&&F.numLightProbes===P||(n.sun.length=h,n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=f,n.sunShadowCascade.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=P,F.sunLength=h,F.directionalLength=d,F.pointLength=_,F.spotLength=g,F.rectAreaLength=m,F.hemiLength=b,F.numSunShadows=p,F.numDirectionalShadows=v,F.numPointShadows=x,F.numSpotShadows=y,F.numSpotMaps=M,F.numLightProbes=P,n.version=dS++)},setupView:function(o,l){let c=0,u=0,h=0,p=0,f=0,d=0,_=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let b=o[g];if(b.isSunLight){let v=n.sun[c];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(_),c++}else if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(_),u++}else if(b.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(_),p++}else if(b.isRectAreaLight){let v=n.rectArea[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),s.identity(),a.copy(b.matrixWorld),a.premultiply(_),s.extractRotation(a),v.halfWidth.set(.5*b.width,0,0),v.halfHeight.set(0,.5*b.height,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),f++}else if(b.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),h++}else if(b.isHemisphereLight){let v=n.hemi[d];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(_),d++}}},state:n}}function i0(i){let e=new fS(i),t=[],n=[],r=[],a={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,n.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){n.push(s)}}}function mS(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new i0(i),e.set(t,[a])):n>=r.length?(a=new i0(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var gS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_S=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,bS=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],vS=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],r0=new Ve,Bo=new w,$d=new w;function xS(i,e,t){let n=new ar,r=new ae,a=new ae,s=new vt,o=new Rc,l=new Cc,c={},u=t.maxTextureSize,h={[Lr]:un,[un]:Lr,[Yt]:Yt},p=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:gS,fragmentShader:_S}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new mt;d.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new lt(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Do;let m=this.type;function b(M,S){let P=e.update(_);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Hn(r.x,r.y,{format:ia,type:Fi}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,P,p,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,P,f,_,null)}function v(M,S,P,F){let R=null,k=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)R=k;else if(R=P.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let N=R.uuid,L=S.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let q=H[L];q===void 0&&(q=R.clone(),H[L]=q,S.addEventListener("dispose",y)),R=q}return R.visible=S.visible,R.wireframe=S.wireframe,R.side=F===ls?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:h[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,P.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(i.properties.get(R).light=P),R}function x(M,S,P,F,R,k){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&k===ls)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let L=e.update(M),H=M.material;if(Array.isArray(H)){let q=L.groups;for(let X=0,U=q.length;X<U;X++){let W=q[X],ue=H[W.materialIndex];if(ue&&ue.visible){let he=v(M,ue,F,k);M.onBeforeShadow(i,M,S,P,L,he,W),i.renderBufferDirect(P,null,L,he,M,W),M.onAfterShadow(i,M,S,P,L,he,W)}}}else if(H.visible){let q=v(M,H,F,k);M.onBeforeShadow(i,M,S,P,L,q,null),i.renderBufferDirect(P,null,L,q,M,null),M.onAfterShadow(i,M,S,P,L,q,null)}}let N=M.children;for(let L=0,H=N.length;L<H;L++)x(N[L],S,P,F,R,k)}function y(M){M.target.removeEventListener("dispose",y);for(let S in c){let P=c[S],F=M.target.uuid;F in P&&(P[F].dispose(),delete P[F])}}this.render=function(M,S,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Vm&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Do);let F=i.getRenderTarget(),R=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ea),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=m!==this.type;L&&S.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(q=>q.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,q=M.length;H<q;H++){let X=M[H],U=X.shadow;if(U===void 0){Be("WebGLShadowMap:",X,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let W=U.getFrameExtents();r.multiply(W),a.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/W.x),r.x=a.x*W.x,U.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/W.y),r.y=a.y*W.y,U.mapSize.y=a.y));let ue=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=ue,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ls){if(X.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Hn(r.x,r.y,{format:ia,type:Fi,minFilter:_n,magFilter:_n,generateMipmaps:!1}),U.map.texture.name=X.name+".shadowMap",U.map.depthTexture=new or(r.x,r.y,hr),U.map.depthTexture.name=X.name+".shadowMapDepth",U.map.depthTexture.format=fs,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=pi,U.map.depthTexture.magFilter=pi}else X.isPointLight?(U.map=new zo(r.x),U.map.depthTexture=new fo(r.x,Ir)):(U.map=new Hn(r.x,r.y),U.map.depthTexture=new or(r.x,r.y,Ir)),U.map.depthTexture.name=X.name+".shadowMap",U.map.depthTexture.format=fs,this.type===Do?(U.map.depthTexture.compareFunction=ue?Dd:Id,U.map.depthTexture.minFilter=_n,U.map.depthTexture.magFilter=_n):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=pi,U.map.depthTexture.magFilter=pi);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget===!0||U.map.width===r.x&&U.map.height===r.y||U.map.setSize(r.x,r.y);let he=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();X.isPointLight!==!0&&U.updateMatrices(X,P);let Me=4294967294&U.camera.layers.mask?U.camera.layers:P.layers;for(let J=0;J<he;J++){let de=U.getCamera(J);if(X.isPointLight){let ge=U.camera,pe=U.matrix,Te=X.distance||ge.far;Te!==ge.far&&(ge.far=Te,ge.updateProjectionMatrix()),Bo.setFromMatrixPosition(X.matrixWorld),ge.position.copy(Bo),$d.copy(ge.position),$d.add(bS[J]),ge.up.copy(vS[J]),ge.lookAt($d),ge.updateMatrixWorld(),pe.makeTranslation(-Bo.x,-Bo.y,-Bo.z),r0.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),U._frustum.setFromProjectionMatrix(r0,ge.coordinateSystem,ge.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,J),i.clear();else{J===0&&(i.setRenderTarget(U.map),i.clear());let ge=U.getViewport(J);s.set(a.x*ge.x,a.y*ge.y,a.x*ge.z,a.y*ge.w),N.viewport(s)}n=U.getFrustum(J),x(S,P,de,X,Me,this.type)}U.isPointLightShadow!==!0&&this.type===ls&&b(U,P),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(F,R,k)}}function yS(i,e){let t=new function(){let I=!1,Z=new vt,T=null,E=new vt(0,0,0,0);return{setMask:function(D){T===D||I||(i.colorMask(D,D,D,D),T=D)},setLocked:function(D){I=D},setClear:function(D,j,B,K,te){te===!0&&(D*=K,j*=K,B*=K),Z.set(D,j,B,K),E.equals(Z)===!1&&(i.clearColor(D,j,B,K),E.copy(Z))},reset:function(){I=!1,T=null,E.set(-1,0,0,0)}}},n=new function(){let I=!1,Z=!1,T=null,E=null,D=null;return{setReversed:function(j){if(Z!==j){let B=e.get("EXT_clip_control");j?B.clipControlEXT(B.LOWER_LEFT_EXT,B.ZERO_TO_ONE_EXT):B.clipControlEXT(B.LOWER_LEFT_EXT,B.NEGATIVE_ONE_TO_ONE_EXT),Z=j;let K=D;D=null,this.setClear(K)}},getReversed:function(){return Z},setTest:function(j){j?pe(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(j){T===j||I||(i.depthMask(j),T=j)},setFunc:function(j){if(Z&&(j=Cg[j]),E!==j){switch(j){case Ih:i.depthFunc(i.NEVER);break;case Dh:i.depthFunc(i.ALWAYS);break;case Nh:i.depthFunc(i.LESS);break;case kc:i.depthFunc(i.LEQUAL);break;case Oh:i.depthFunc(i.EQUAL);break;case Fh:i.depthFunc(i.GEQUAL);break;case Uh:i.depthFunc(i.GREATER);break;case Bh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}E=j}},setLocked:function(j){I=j},setClear:function(j){D!==j&&(D=j,Z&&(j=1-j),i.clearDepth(j))},reset:function(){I=!1,T=null,E=null,D=null,Z=!1}}},r=new function(){let I=!1,Z=null,T=null,E=null,D=null,j=null,B=null,K=null,te=null;return{setTest:function(O){I||(O?pe(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(O){Z===O||I||(i.stencilMask(O),Z=O)},setFunc:function(O,ie,xe){T===O&&E===ie&&D===xe||(i.stencilFunc(O,ie,xe),T=O,E=ie,D=xe)},setOp:function(O,ie,xe){j===O&&B===ie&&K===xe||(i.stencilOp(O,ie,xe),j=O,B=ie,K=xe)},setLocked:function(O){I=O},setClear:function(O){te!==O&&(i.clearStencil(O),te=O)},reset:function(){I=!1,Z=null,T=null,E=null,D=null,j=null,B=null,K=null,te=null}}},a={},s=new WeakMap,o={},l={},c={},u=new WeakMap,h=[],p=null,f=!1,d=null,_=null,g=null,m=null,b=null,v=null,x=null,y=new Ue(0,0,0),M=0,S=!1,P=null,F=null,R=null,k=null,N=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=q>=1):X.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=q>=2);let U=null,W={},ue=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),Me=new vt().fromArray(ue),J=new vt().fromArray(he);function de(I,Z,T,E){let D=new Uint8Array(4),j=i.createTexture();i.bindTexture(I,j),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let B=0;B<T;B++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,E,0,i.RGBA,i.UNSIGNED_BYTE,D):i.texImage2D(Z+B,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,D);return j}let ge={};function pe(I){o[I]!==!0&&(i.enable(I),o[I]=!0)}function Te(I){o[I]!==!1&&(i.disable(I),o[I]=!1)}ge[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),pe(i.DEPTH_TEST),n.setFunc(kc),Ce(!1),re(Ch),pe(i.CULL_FACE),fe(ea);let _e={[cs]:i.FUNC_ADD,[Wm]:i.FUNC_SUBTRACT,[qm]:i.FUNC_REVERSE_SUBTRACT};_e[Xm]=i.MIN,_e[Km]=i.MAX;let Se={[Ym]:i.ZERO,[Jm]:i.ONE,[$m]:i.SRC_COLOR,[Qm]:i.SRC_ALPHA,[ag]:i.SRC_ALPHA_SATURATE,[ig]:i.DST_COLOR,[tg]:i.DST_ALPHA,[Zm]:i.ONE_MINUS_SRC_COLOR,[eg]:i.ONE_MINUS_SRC_ALPHA,[rg]:i.ONE_MINUS_DST_COLOR,[ng]:i.ONE_MINUS_DST_ALPHA,[sg]:i.CONSTANT_COLOR,[og]:i.ONE_MINUS_CONSTANT_COLOR,[lg]:i.CONSTANT_ALPHA,[cg]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(I,Z,T,E,D,j,B,K,te,O){if(I!==ea){if(f===!1&&(pe(i.BLEND),f=!0),I===jm)D=D||Z,j=j||T,B=B||E,Z===_&&D===b||(i.blendEquationSeparate(_e[Z],_e[D]),_=Z,b=D),T===g&&E===m&&j===v&&B===x||(i.blendFuncSeparate(Se[T],Se[E],Se[j],Se[B]),g=T,m=E,v=j,x=B),K.equals(y)!==!1&&te===M||(i.blendColor(K.r,K.g,K.b,te),y.copy(K),M=te),d=I,S=!1;else if(I!==d||O!==S){if(_===cs&&b===cs||(i.blendEquation(i.FUNC_ADD),_=cs,b=cs),O)switch(I){case No:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.ONE,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",I)}else switch(I){case No:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ph:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",I)}g=null,m=null,v=null,x=null,y.set(0,0,0),M=0,d=I,S=O}}else f===!0&&(Te(i.BLEND),f=!1)}function Ce(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function re(I){I!==Gm?(pe(i.CULL_FACE),I!==F&&(I===Ch?i.cullFace(i.BACK):I===Hm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),F=I}function me(I,Z,T){I?(pe(i.POLYGON_OFFSET_FILL),k===Z&&N===T||(k=Z,N=T,n.getReversed()&&(Z=-Z,T=-T),i.polygonOffset(Z,T))):Te(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:pe,disable:Te,bindFramebuffer:function(I,Z){return c[I]!==Z&&(i.bindFramebuffer(I,Z),c[I]=Z,I===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Z),I===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Z),!0)},drawBuffers:function(I,Z){let T=h,E=!1;if(I){T=u.get(Z),T===void 0&&(T=[],u.set(Z,T));let D=I.textures;if(T.length!==D.length||T[0]!==i.COLOR_ATTACHMENT0){for(let j=0,B=D.length;j<B;j++)T[j]=i.COLOR_ATTACHMENT0+j;T.length=D.length,E=!0}}else T[0]!==i.BACK&&(T[0]=i.BACK,E=!0);E&&i.drawBuffers(T)},useProgram:function(I){return p!==I&&(i.useProgram(I),p=I,!0)},setBlending:fe,setMaterial:function(I,Z){I.side===Yt?Te(i.CULL_FACE):pe(i.CULL_FACE);let T=I.side===un;Z&&(T=!T),Ce(T),I.blending===No&&I.transparent===!1?fe(ea):fe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),n.setFunc(I.depthFunc),n.setTest(I.depthTest),n.setMask(I.depthWrite),t.setMask(I.colorWrite);let E=I.stencilWrite;r.setTest(E),E&&(r.setMask(I.stencilWriteMask),r.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),r.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),me(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Ce,setCullFace:re,setLineWidth:function(I){I!==R&&(H&&i.lineWidth(I),R=I)},setPolygonOffset:me,setScissorTest:function(I){I?pe(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)},activeTexture:function(I){I===void 0&&(I=i.TEXTURE0+L-1),U!==I&&(i.activeTexture(I),U=I)},bindTexture:function(I,Z,T){T===void 0&&(T=U===null?i.TEXTURE0+L-1:U);let E=W[T];E===void 0&&(E={type:void 0,texture:void 0},W[T]=E),E.type===I&&E.texture===Z||(U!==T&&(i.activeTexture(T),U=T),i.bindTexture(I,Z||ge[I]),E.type=I,E.texture=Z)},unbindTexture:function(){let I=W[U];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(I){qe("WebGLState:",I)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(I){qe("WebGLState:",I)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(I){qe("WebGLState:",I)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(I){qe("WebGLState:",I)}},pixelStorei:function(I,Z){l[I]!==Z&&(i.pixelStorei(I,Z),l[I]=Z)},getParameter:function(I){return l[I]!==void 0?l[I]:i.getParameter(I)},updateUBOMapping:function(I,Z){let T=s.get(Z);T===void 0&&(T=new WeakMap,s.set(Z,T));let E=T.get(I);E===void 0&&(E=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,E,E),T.set(I,E))},uniformBlockBinding:function(I,Z,T){let E=s.get(Z).get(I);a[E]!==T&&(i.bindBufferBase(i.UNIFORM_BUFFER,E,T),a[E]=T)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(I){qe("WebGLState:",I)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(I){qe("WebGLState:",I)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(I){qe("WebGLState:",I)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(I){qe("WebGLState:",I)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(I){qe("WebGLState:",I)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(I){qe("WebGLState:",I)}},scissor:function(I){Me.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Me.copy(I))},viewport:function(I){J.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),J.copy(I))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),o={},l={},U=null,W={},c={},a={},u=new WeakMap,h=[],p=null,f=!1,d=null,_=null,g=null,m=null,b=null,v=null,x=null,y=new Ue(0,0,0),M=0,S=!1,P=null,F=null,R=null,k=null,N=null,Me.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function MS(i,e,t,n,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,h=new Set,p,f=new WeakMap,d=new Set,_=new FinalizationRegistry(T=>d.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,E){return g?new OffscreenCanvas(T,E):Ga("canvas")}function b(T,E,D){let j=1,B=Z(T);if((B.width>D||B.height>D)&&(j=D/Math.max(B.width,B.height)),j<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let K=Math.floor(j*B.width),te=Math.floor(j*B.height);p===void 0&&(p=m(K,te));let O=E?m(K,te):p;return O.width=K,O.height=te,O.getContext("2d").drawImage(T,0,0,K,te),Be("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+K+"x"+te+")."),O}return"data"in T&&Be("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),T}return T}function v(T){return T.generateMipmaps}function x(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,E,D,j,B,K=!1){if(T!==null){if(i[T]!==void 0)return i[T];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let te;j&&(te=e.get("EXT_texture_norm16"),te||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=E;if(E===i.RED&&(D===i.FLOAT&&(O=i.R32F),D===i.HALF_FLOAT&&(O=i.R16F),D===i.UNSIGNED_BYTE&&(O=i.R8),D===i.UNSIGNED_SHORT&&te&&(O=te.R16_EXT),D===i.SHORT&&te&&(O=te.R16_SNORM_EXT)),E===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(O=i.R8UI),D===i.UNSIGNED_SHORT&&(O=i.R16UI),D===i.UNSIGNED_INT&&(O=i.R32UI),D===i.BYTE&&(O=i.R8I),D===i.SHORT&&(O=i.R16I),D===i.INT&&(O=i.R32I)),E===i.RG&&(D===i.FLOAT&&(O=i.RG32F),D===i.HALF_FLOAT&&(O=i.RG16F),D===i.UNSIGNED_BYTE&&(O=i.RG8),D===i.UNSIGNED_SHORT&&te&&(O=te.RG16_EXT),D===i.SHORT&&te&&(O=te.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(O=i.RG8UI),D===i.UNSIGNED_SHORT&&(O=i.RG16UI),D===i.UNSIGNED_INT&&(O=i.RG32UI),D===i.BYTE&&(O=i.RG8I),D===i.SHORT&&(O=i.RG16I),D===i.INT&&(O=i.RG32I)),E===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(O=i.RGB8UI),D===i.UNSIGNED_SHORT&&(O=i.RGB16UI),D===i.UNSIGNED_INT&&(O=i.RGB32UI),D===i.BYTE&&(O=i.RGB8I),D===i.SHORT&&(O=i.RGB16I),D===i.INT&&(O=i.RGB32I)),E===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),D===i.UNSIGNED_INT&&(O=i.RGBA32UI),D===i.BYTE&&(O=i.RGBA8I),D===i.SHORT&&(O=i.RGBA16I),D===i.INT&&(O=i.RGBA32I)),E===i.RGB&&(D===i.UNSIGNED_SHORT&&te&&(O=te.RGB16_EXT),D===i.SHORT&&te&&(O=te.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(O=i.R11F_G11F_B10F)),E===i.RGBA){let ie=K?Ld:st.getTransfer(B);D===i.FLOAT&&(O=i.RGBA32F),D===i.HALF_FLOAT&&(O=i.RGBA16F),D===i.UNSIGNED_BYTE&&(O=ie===Et?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&te&&(O=te.RGBA16_EXT),D===i.SHORT&&te&&(O=te.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return O!==i.R16F&&O!==i.R32F&&O!==i.RG16F&&O!==i.RG32F&&O!==i.RGBA16F&&O!==i.RGBA32F||e.get("EXT_color_buffer_float"),O}function S(T,E){let D;return T?E===null||E===Ir||E===na?D=i.DEPTH24_STENCIL8:E===hr?D=i.DEPTH32F_STENCIL8:E===Fo&&(D=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ir||E===na?D=i.DEPTH_COMPONENT24:E===hr?D=i.DEPTH_COMPONENT32F:E===Fo&&(D=i.DEPTH_COMPONENT16),D}function P(T,E){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==pi&&T.minFilter!==_n?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function F(T){let E=new WeakRef(T);n.get(T).__ref=E,d.add(E),_.register(T,E,E)}function R(T){let E=n.get(T).__ref;E!==void 0&&(d.delete(E),_.unregister(E))}function k(T){L(T.target)}function N(T){H(T.target)}function L(T){T.removeEventListener("dispose",k),R(T),(function(E){let D=n.get(E);if(D.__webglInit===void 0)return;let j=E.source,B=f.get(j);if(B){let K=B[D.__cacheKey];K.usedTimes--,K.usedTimes===0&&q(E),Object.keys(B).length===0&&f.delete(j)}n.remove(E)})(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function H(T){T.removeEventListener("dispose",N),R(T),(function(E){let D=n.get(E);D.__depthDisposeCallback&&D.__depthDisposeCallback();let j=E.depthTexture;if(j&&j.renderTarget===E&&L(j),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(D.__webglFramebuffer[K]))for(let te=0;te<D.__webglFramebuffer[K].length;te++)i.deleteFramebuffer(D.__webglFramebuffer[K][te]);else i.deleteFramebuffer(D.__webglFramebuffer[K]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[K])}else{if(Array.isArray(D.__webglFramebuffer))for(let K=0;K<D.__webglFramebuffer.length;K++)i.deleteFramebuffer(D.__webglFramebuffer[K]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let K=0;K<D.__webglColorRenderbuffer.length;K++)D.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[K]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let B=E.textures;for(let K=0,te=B.length;K<te;K++){let O=n.get(B[K]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),s.memory.textures--),n.remove(B[K])}n.remove(E)})(T)}function q(T){let E=n.get(T);i.deleteTexture(E.__webglTexture);let D=T.source;delete f.get(D)[E.__cacheKey],s.memory.textures--}let X=0;function U(T,E){let D=n.get(T);if(T.isVideoTexture&&(function(j){let B=s.render.frame;u.get(j)!==B&&(u.set(j,B),j.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&D.__version!==T.version){let j=T.image;if(j===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else{if(j.complete!==!1)return void pe(D,T,E);Be("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(D.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+E)}function W(T,E){let D=n.get(T);T.version>0&&D.__version!==T.version?(function(j,B,K){if(B.image.length!==6)return;let te=de(j,B),O=B.source;t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+K);let ie=n.get(O);if(O.version!==ie.__version||te===!0){t.activeTexture(i.TEXTURE0+K);let xe=st.getPrimaries(st.workingColorSpace),Ae=B.colorSpace===ra?null:st.getPrimaries(B.colorSpace),le=B.colorSpace===ra||xe===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let He=B.isCompressedTexture||B.image[0].isCompressedTexture,ve=B.image[0]&&B.image[0].isDataTexture,Ee=[];for(let oe=0;oe<6;oe++)Ee[oe]=He||ve?ve?B.image[oe].image:B.image[oe]:b(B.image[oe],!0,r.maxCubemapSize),Ee[oe]=I(B,Ee[oe]);let rt=Ee[0],nt=a.convert(B.format,B.colorSpace),we=a.convert(B.type),ke=M(B.internalFormat,nt,we,B.normalized,B.colorSpace),Xe=B.isVideoTexture!==!0,z=ie.__version===void 0||te===!0,Y=O.dataReady,ee,be=P(B,rt);if(J(i.TEXTURE_CUBE_MAP,B),B.isDepthTexture){if(ke=S(B.format===Dr,B.type),z)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ke,rt.width,rt.height);else for(let oe=0;oe<6;oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ke,rt.width,rt.height,0,nt,we,null)}else if(He){Xe&&z&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,ke,rt.width,rt.height);for(let oe=0;oe<6;oe++){ee=Ee[oe].mipmaps;for(let ye=0;ye<ee.length;ye++){let ze=ee[ye];B.format!==dr?nt!==null?Xe?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye,0,0,ze.width,ze.height,nt,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye,ke,ze.width,ze.height,0,ze.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye,0,0,ze.width,ze.height,nt,we,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye,ke,ze.width,ze.height,0,nt,we,ze.data)}}}else{if(ee=B.mipmaps,Xe&&z){ee.length>0&&be++;let oe=Z(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,ke,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ve){Xe?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ee[oe].width,Ee[oe].height,nt,we,Ee[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ke,Ee[oe].width,Ee[oe].height,0,nt,we,Ee[oe].data);for(let ye=0;ye<ee.length;ye++){let ze=ee[ye].image[oe].image;Xe?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye+1,0,0,ze.width,ze.height,nt,we,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye+1,ke,ze.width,ze.height,0,nt,we,ze.data)}}else{Xe?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,nt,we,Ee[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ke,nt,we,Ee[oe]);for(let ye=0;ye<ee.length;ye++){let ze=ee[ye];Xe?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye+1,0,0,nt,we,ze.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye+1,ke,nt,we,ze.image[oe])}}}v(B)&&B.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ie.__version=O.version,B.onUpdate&&B.onUpdate(B)}j.__version=B.version})(D,T,E):t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+E)}let ue={[hs]:i.REPEAT,[ds]:i.CLAMP_TO_EDGE,[Hc]:i.MIRRORED_REPEAT},he={[pi]:i.NEAREST,[Vc]:i.NEAREST_MIPMAP_NEAREST,[ta]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[ps]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Me={[yg]:i.NEVER,[Nd]:i.ALWAYS,[Mg]:i.LESS,[Id]:i.LEQUAL,[Sg]:i.EQUAL,[Dd]:i.GEQUAL,[Eg]:i.GREATER,[Tg]:i.NOTEQUAL};function J(T,E){if(E.type!==hr||e.has("OES_texture_float_linear")!==!1||E.magFilter!==_n&&E.magFilter!==ps&&E.magFilter!==ta&&E.magFilter!==fi&&E.minFilter!==_n&&E.minFilter!==ps&&E.minFilter!==ta&&E.minFilter!==fi||Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ue[E.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ue[E.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,ue[E.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,he[E.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,he[E.minFilter]),E.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Me[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===pi||E.minFilter!==ta&&E.minFilter!==fi||E.type===hr&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function de(T,E){let D=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",k),F(E));let j=E.source,B=f.get(j);B===void 0&&(B={},f.set(j,B));let K=(function(te){let O=[];return O.push(te.wrapS),O.push(te.wrapT),O.push(te.wrapR||0),O.push(te.magFilter),O.push(te.minFilter),O.push(te.anisotropy),O.push(te.internalFormat),O.push(te.format),O.push(te.type),O.push(te.generateMipmaps),O.push(te.mipmapsAutoUpdate),O.push(te.premultiplyAlpha),O.push(te.flipY),O.push(te.unpackAlignment),O.push(te.colorSpace),O.join()})(E);if(K!==T.__cacheKey){B[K]===void 0&&(B[K]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,D=!0),B[K].usedTimes++;let te=B[T.__cacheKey];te!==void 0&&(B[T.__cacheKey].usedTimes--,te.usedTimes===0&&q(E)),T.__cacheKey=K,T.__webglTexture=B[K].texture}return D}function ge(T,E,D){return Math.floor(Math.floor(T/D)/E)}function pe(T,E,D){let j=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=i.TEXTURE_3D);let B=de(T,E),K=E.source;t.bindTexture(j,T.__webglTexture,i.TEXTURE0+D);let te=n.get(K);if(K.version!==te.__version||B===!0){if(t.activeTexture(i.TEXTURE0+D),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let we=st.getPrimaries(st.workingColorSpace),ke=E.colorSpace===ra?null:st.getPrimaries(E.colorSpace),Xe=E.colorSpace===ra||we===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let O=b(E.image,!1,r.maxTextureSize);O=I(E,O);let ie=a.convert(E.format,E.colorSpace),xe=a.convert(E.type),Ae,le=M(E.internalFormat,ie,xe,E.normalized,E.colorSpace,E.isVideoTexture);J(j,E);let He=E.mipmaps,ve=E.isVideoTexture!==!0,Ee=te.__version===void 0||B===!0,rt=K.dataReady,nt=P(E,O);if(E.isDepthTexture)le=S(E.format===Dr,E.type),Ee&&(ve?t.texStorage2D(i.TEXTURE_2D,1,le,O.width,O.height):t.texImage2D(i.TEXTURE_2D,0,le,O.width,O.height,0,ie,xe,null));else if(E.isDataTexture)if(He.length>0){ve&&Ee&&t.texStorage2D(i.TEXTURE_2D,nt,le,He[0].width,He[0].height);for(let we=0,ke=He.length;we<ke;we++)Ae=He[we],ve?rt&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Ae.width,Ae.height,ie,xe,Ae.data):t.texImage2D(i.TEXTURE_2D,we,le,Ae.width,Ae.height,0,ie,xe,Ae.data);E.generateMipmaps=!1}else ve?(Ee&&t.texStorage2D(i.TEXTURE_2D,nt,le,O.width,O.height),rt&&(function(we,ke,Xe,z){let Y=we.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke.width,ke.height,Xe,z,ke.data);else{Y.sort((ze,$e)=>ze.start-$e.start);let ee=0;for(let ze=1;ze<Y.length;ze++){let $e=Y[ee],Ze=Y[ze],Qe=$e.start+$e.count,pt=ge(Ze.start,ke.width,4),Rt=ge($e.start,ke.width,4);Ze.start<=Qe+1&&pt===Rt&&ge(Ze.start+Ze.count-1,ke.width,4)===pt?$e.count=Math.max($e.count,Ze.start+Ze.count-$e.start):(++ee,Y[ee]=Ze)}Y.length=ee+1;let be=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,ke.width);for(let ze=0,$e=Y.length;ze<$e;ze++){let Ze=Y[ze],Qe=Math.floor(Ze.start/4),pt=Math.ceil(Ze.count/4),Rt=Qe%ke.width,G=Math.floor(Qe/ke.width),ce=pt;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),t.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,Rt,G,ce,1,Xe,z,ke.data)}we.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,be),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}})(E,O,ie,xe)):t.texImage2D(i.TEXTURE_2D,0,le,O.width,O.height,0,ie,xe,O.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ve&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,le,He[0].width,He[0].height,O.depth);for(let we=0,ke=He.length;we<ke;we++)if(Ae=He[we],E.format!==dr)if(ie!==null)if(ve){if(rt)if(E.layerUpdates.size>0){let Xe=jd(Ae.width,Ae.height,E.format,E.type);for(let z of E.layerUpdates){let Y=Ae.data.subarray(z*Xe/Ae.data.BYTES_PER_ELEMENT,(z+1)*Xe/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,z,Ae.width,Ae.height,1,ie,Y)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,Ae.width,Ae.height,O.depth,ie,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,le,Ae.width,Ae.height,O.depth,0,Ae.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?rt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,Ae.width,Ae.height,O.depth,ie,xe,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,le,Ae.width,Ae.height,O.depth,0,ie,xe,Ae.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ve&&Ee&&t.texStorage2D(i.TEXTURE_2D,nt,le,He[0].width,He[0].height);for(let we=0,ke=He.length;we<ke;we++)Ae=He[we],E.format!==dr?ie!==null?ve?rt&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,Ae.width,Ae.height,ie,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,we,le,Ae.width,Ae.height,0,Ae.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?rt&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Ae.width,Ae.height,ie,xe,Ae.data):t.texImage2D(i.TEXTURE_2D,we,le,Ae.width,Ae.height,0,ie,xe,Ae.data)}else if(E.isDataArrayTexture)if(ve){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,le,O.width,O.height,O.depth),rt)if(E.layerUpdates.size>0){let we=jd(O.width,O.height,E.format,E.type);for(let ke of E.layerUpdates){let Xe=O.data.subarray(ke*we/O.data.BYTES_PER_ELEMENT,(ke+1)*we/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,O.width,O.height,1,ie,xe,Xe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ie,xe,O.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,O.width,O.height,O.depth,0,ie,xe,O.data);else if(E.isData3DTexture)ve?(Ee&&t.texStorage3D(i.TEXTURE_3D,nt,le,O.width,O.height,O.depth),rt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ie,xe,O.data)):t.texImage3D(i.TEXTURE_3D,0,le,O.width,O.height,O.depth,0,ie,xe,O.data);else if(E.isFramebufferTexture){if(Ee)if(ve)t.texStorage2D(i.TEXTURE_2D,nt,le,O.width,O.height);else{let we=O.width,ke=O.height;for(let Xe=0;Xe<nt;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,le,we,ke,0,ie,xe,null),we>>=1,ke>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let we=i.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),O.parentNode!==we)return we.appendChild(O),h.add(E),we.onpaint=ke=>{let Xe=ke.changedElements;for(let z of h)Xe.includes(z.image)&&(z.needsUpdate=!0)},void we.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,O);else{let Xe=i.RGBA,z=i.RGBA,Y=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,z,Y,O)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(He.length>0){if(ve&&Ee){let we=Z(He[0]);t.texStorage2D(i.TEXTURE_2D,nt,le,we.width,we.height)}for(let we=0,ke=He.length;we<ke;we++)Ae=He[we],ve?rt&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,ie,xe,Ae):t.texImage2D(i.TEXTURE_2D,we,le,ie,xe,Ae);E.generateMipmaps=!1}else if(ve){if(Ee){let we=Z(O);t.texStorage2D(i.TEXTURE_2D,nt,le,we.width,we.height)}rt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,xe,O)}else t.texImage2D(i.TEXTURE_2D,0,le,ie,xe,O);v(E)&&E.mipmapsAutoUpdate===!0&&x(j),te.__version=K.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Te(T,E,D,j,B,K){let te=a.convert(D.format,D.colorSpace),O=a.convert(D.type),ie=M(D.internalFormat,te,O,D.normalized,D.colorSpace),xe=n.get(E),Ae=n.get(D);if(Ae.__renderTarget=E,!xe.__hasExternalTextures){let le=Math.max(1,E.width>>K),He=Math.max(1,E.height>>K);B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?t.texImage3D(B,K,ie,le,He,E.depth,0,te,O,null):t.texImage2D(B,K,ie,le,He,0,te,O,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),me(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,B,Ae.__webglTexture,0,re(E)):(B===i.TEXTURE_2D||B>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,B,Ae.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(T,E,D){if(i.bindRenderbuffer(i.RENDERBUFFER,T),E.depthBuffer){let j=E.depthTexture,B=j&&j.isDepthTexture?j.type:null,K=S(E.stencilBuffer,B),te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(E),K,E.width,E.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,T)}else{let j=E.textures;for(let B=0;B<j.length;B++){let K=j[B],te=a.convert(K.format,K.colorSpace),O=a.convert(K.type),ie=M(K.internalFormat,te,O,K.normalized,K.colorSpace);me(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(E),ie,E.width,E.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(E),ie,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ie,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(T,E,D){let j=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=n.get(E.depthTexture);B.__renderTarget=E;let K=j?E.depthTexture.image[0]:E.depthTexture.image;B.__webglTexture&&K.width===E.width&&K.height===E.height||(K.width=E.width,K.height=E.height,E.depthTexture.needsUpdate=!0),j?W(E.depthTexture,0):U(E.depthTexture,0);let te=B.__webglTexture,O=re(E),ie=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,xe=E.depthTexture.format===Dr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===fs)me(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ie,te,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ie,te,0);else{if(E.depthTexture.format!==Dr)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");me(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ie,te,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ie,te,0)}}function fe(T){let E=n.get(T),D=T.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==T.depthTexture){let j=T.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){let B=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",B)};j.addEventListener("dispose",B),E.__depthDisposeCallback=B}E.__boundDepthTexture=j}if(T.depthTexture&&!E.__autoAllocateDepthBuffer)if(D)for(let j=0;j<6;j++)Se(E.__webglFramebuffer[j],T,j);else T.texture.mipmaps.length>0?Se(E.__webglFramebuffer[0],T,0):Se(E.__webglFramebuffer,T,0);else if(D){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=i.createRenderbuffer(),_e(E.__webglDepthbuffer[j],T,!1);else{let B=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,K)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),_e(E.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,B)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let Ce=[];function re(T){return Math.min(r.maxSamples,T.samples)}function me(T){let E=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function I(T,E){let D=T.colorSpace,j=T.format,B=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||D!==Fn&&D!==ra&&(st.getTransfer(D)===Et?j===dr&&B===mi||Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",D)),E}function Z(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=X;return T>=r.maxTextures&&Be("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,T},this.resetTextureUnits=function(){X=0},this.getTextureUnits=function(){return X},this.setTextureUnits=function(T){X=T},this.setTexture2D=U,this.setTexture2DArray=function(T,E){let D=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version?pe(D,T,E):(T.isExternalTexture&&(D.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+E))},this.setTexture3D=function(T,E){let D=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version?pe(D,T,E):t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=W,this.rebindTextures=function(T,E,D){let j=n.get(T);E!==void 0&&Te(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&fe(T)},this.setupRenderTarget=function(T){let E=T.texture,D=n.get(T),j=n.get(E);T.addEventListener("dispose",N),F(T);let B=T.textures,K=T.isWebGLCubeRenderTarget===!0,te=B.length>1;if(te||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=E.version,s.memory.textures++),K){D.__webglFramebuffer=[];for(let O=0;O<6;O++)if(E.mipmaps.length>0){D.__webglFramebuffer[O]=[];for(let ie=0;ie<E.mipmaps.length;ie++)D.__webglFramebuffer[O][ie]=i.createFramebuffer()}else D.__webglFramebuffer[O]=i.createFramebuffer()}else{if(E.mipmaps.length>0){D.__webglFramebuffer=[];for(let O=0;O<E.mipmaps.length;O++)D.__webglFramebuffer[O]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(te)for(let O=0,ie=B.length;O<ie;O++){let xe=n.get(B[O]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),s.memory.textures++)}if(T.samples>0&&me(T)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let O=0;O<B.length;O++){let ie=B[O];D.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[O]);let xe=a.convert(ie.format,ie.colorSpace),Ae=a.convert(ie.type),le=M(ie.internalFormat,xe,Ae,ie.normalized,ie.colorSpace,T.isXRRenderTarget===!0),He=re(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,le,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,D.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(D.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),J(i.TEXTURE_CUBE_MAP,E);for(let O=0;O<6;O++)if(E.mipmaps.length>0)for(let ie=0;ie<E.mipmaps.length;ie++)Te(D.__webglFramebuffer[O][ie],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ie);else Te(D.__webglFramebuffer[O],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);v(E)?x(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(te){for(let O=0,ie=B.length;O<ie;O++){let xe=B[O],Ae=n.get(xe),le=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(le=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Ae.__webglTexture),J(le,xe),Te(D.__webglFramebuffer,T,xe,i.COLOR_ATTACHMENT0+O,le,0),v(xe)&&x(le)}t.unbindTexture()}else{let O=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(O=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,j.__webglTexture),J(O,E),E.mipmaps.length>0)for(let ie=0;ie<E.mipmaps.length;ie++)Te(D.__webglFramebuffer[ie],T,E,i.COLOR_ATTACHMENT0,O,ie);else Te(D.__webglFramebuffer,T,E,i.COLOR_ATTACHMENT0,O,0);v(E)?x(O):E.mipmaps.length>0&&i.texParameteri(O,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&fe(T)},this.updateRenderTargetMipmap=function(T){let E=T.textures;for(let D=0,j=E.length;D<j;D++){let B=E[D];if(v(B)&&B.mipmapsAutoUpdate===!0){let K=y(T),te=n.get(B).__webglTexture;t.bindTexture(K,te),x(K),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(me(T)===!1){let E=T.textures,D=T.width,j=T.height,B=i.COLOR_BUFFER_BIT,K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(T),O=E.length>1;if(O)for(let ie=0;ie<E.length;ie++)t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let ie=0;ie<E.length;ie++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(B|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(B|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[ie]);let xe=n.get(E[ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,D,j,0,0,D,j,B,i.NEAREST),l===!0&&(Ce.length=0,Ce.push(i.COLOR_ATTACHMENT0+ie),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ce.push(K),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let ie=0;ie<E.length;ie++){t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,te.__webglColorRenderbuffer[ie]);let xe=n.get(E[ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let E=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=me,this.dispose=function(){for(let T of d){let E=T.deref();E!==void 0&&(E.isRenderTarget===!0?H(E):L(E))}d.clear(),h.clear()}}function SS(i,e){return{convert:function(t,n=ra){let r,a=st.getTransfer(n);if(t===mi)return i.UNSIGNED_BYTE;if(t===Xh)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Kh)return i.UNSIGNED_SHORT_5_5_5_1;if(t===mg)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===gg)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===pg)return i.BYTE;if(t===fg)return i.SHORT;if(t===Fo)return i.UNSIGNED_SHORT;if(t===qh)return i.INT;if(t===Ir)return i.UNSIGNED_INT;if(t===hr)return i.FLOAT;if(t===Fi)return i.HALF_FLOAT;if(t===_g)return i.ALPHA;if(t===bg)return i.RGB;if(t===dr)return i.RGBA;if(t===fs)return i.DEPTH_COMPONENT;if(t===Dr)return i.DEPTH_STENCIL;if(t===vg)return i.RED;if(t===Yh)return i.RED_INTEGER;if(t===ia)return i.RG;if(t===Jh)return i.RG_INTEGER;if(t===$h)return i.RGBA_INTEGER;if(t===jc||t===Wc||t===qc||t===Xc)if(a===Et){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===jc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===jc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Wc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===qc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Xc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Zh||t===Qh||t===ed||t===td){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Zh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Qh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===ed)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===td)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===nd||t===id||t===rd||t===ad||t===sd||t===Kc||t===od){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===nd||t===id)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===rd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===ad)return r.COMPRESSED_R11_EAC;if(t===sd)return r.COMPRESSED_SIGNED_R11_EAC;if(t===Kc)return r.COMPRESSED_RG11_EAC;if(t===od)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===ld||t===cd||t===ud||t===hd||t===dd||t===pd||t===fd||t===md||t===gd||t===_d||t===bd||t===vd||t===xd||t===yd){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===ld)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===cd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===ud)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===hd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===dd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===pd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===fd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===md)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===gd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===_d)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===bd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===vd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===xd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===yd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Md||t===Sd||t===Ed){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Md)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Sd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ed)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Td||t===wd||t===Yc||t===Ad){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Td)return r.COMPRESSED_RED_RGTC1_EXT;if(t===wd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ad)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===na?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var ES=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mo(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:ES,fragmentShader:TS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ap=class extends ui{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,h=null,p=null,f=null,d=null,_=typeof XRWebGLBinding<"u",g=new rp,m={},b=t.getContextAttributes(),v=null,x=null,y=[],M=[],S=new ae,P=null,F=null,R=new zt;R.viewport=new vt;let k=new zt;k.viewport=new vt;let N=[R,k],L=new Uc,H=null,q=null;function X(J){let de=M.indexOf(J.inputSource);if(de===-1)return;let ge=y[de];ge!==void 0&&(ge.update(J.inputSource,J.frame,c||s),ge.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",W);for(let J=0;J<y.length;J++){let de=M[J];de!==null&&(M[J]=null,y[J].disconnect(de))}H=null,q=null,g.reset();for(let J in m)delete m[J];if(e.setRenderTarget(v),f=null,p=null,h=null,r=null,x=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(S.width,S.height,!1),F!==null){let J=F.camera;J.fov=F.fov,J.zoom=F.zoom,J.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}function W(J){for(let de=0;de<J.removed.length;de++){let ge=J.removed[de],pe=M.indexOf(ge);pe>=0&&(M[pe]=null,y[pe].disconnect(ge))}for(let de=0;de<J.added.length;de++){let ge=J.added[de],pe=M.indexOf(ge);if(pe===-1){for(let _e=0;_e<y.length;_e++){if(_e>=M.length){M.push(ge),pe=_e;break}if(M[_e]===null){M[_e]=ge,pe=_e;break}}if(pe===-1)break}let Te=y[pe];Te&&Te.connect(ge)}}function ue(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=y[J];return de===void 0&&(de=new Wa,y[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=y[J];return de===void 0&&(de=new Wa,y[J]=de),de.getGripSpace()},this.getHand=function(J){let de=y[J];return de===void 0&&(de=new Wa,y[J]=de),de.getHandSpace()},this.setFramebufferScaleFactor=function(J){a=J,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",U),r.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ge=null,pe=null;b.depth&&(pe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=b.stencil?Dr:fs,ge=b.stencil?na:Ir);let Te={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:a};h=this.getBinding(),p=h.createProjectionLayer(Te),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new Hn(p.textureWidth,p.textureHeight,{format:dr,type:mi,depthTexture:new or(p.textureWidth,p.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let de={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Hn(f.framebufferWidth,f.framebufferHeight,{format:dr,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),Me.setContext(r),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(J){if(r===null)return;let de=J.near,ge=J.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(ge=g.depthFar)),L.near=k.near=R.near=de,L.far=k.far=R.far=ge,H===L.near&&q===L.far||(r.updateRenderState({depthNear:L.near,depthFar:L.far}),H=L.near,q=L.far),L.layers.mask=6|J.layers.mask,R.layers.mask=-5&L.layers.mask,k.layers.mask=-3&L.layers.mask;let pe=J.parent,Te=L.cameras;ue(L,pe);for(let _e=0;_e<Te.length;_e++)ue(Te[_e],pe);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),F===null&&J.isPerspectiveCamera&&(F={camera:J,fov:J.fov,zoom:J.zoom}),(function(_e,Se,fe){fe===null?_e.matrix.copy(Se.matrixWorld):(_e.matrix.copy(fe.matrixWorld),_e.matrix.invert(),_e.matrix.multiply(Se.matrixWorld)),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.updateMatrixWorld(!0),_e.projectionMatrix.copy(Se.projectionMatrix),_e.projectionMatrixInverse.copy(Se.projectionMatrixInverse),_e.isPerspectiveCamera&&(_e.fov=2*Xr*Math.atan(1/_e.projectionMatrix.elements[5]),_e.zoom=1)})(J,L,pe)},this.getCamera=function(){return L},this.getFoveation=function(){if(p!==null||f!==null)return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return m[J]};let he=null,Me=new a0;Me.setAnimationLoop(function(J,de){if(u=de.getViewerPose(c||s),d=de,u!==null){let ge=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let pe=!1;ge.length!==L.cameras.length&&(L.cameras.length=0,pe=!0);for(let _e=0;_e<ge.length;_e++){let Se=ge[_e],fe=null;if(f!==null)fe=f.getViewport(Se);else{let re=h.getViewSubImage(p,Se);fe=re.viewport,_e===0&&(e.setRenderTargetTextures(x,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(x))}let Ce=N[_e];Ce===void 0&&(Ce=new zt,Ce.layers.enable(_e),Ce.viewport=new vt,N[_e]=Ce),Ce.matrix.fromArray(Se.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Se.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(fe.x,fe.y,fe.width,fe.height),_e===0&&(L.matrix.copy(Ce.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),pe===!0&&L.cameras.push(Ce)}let Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let _e=h.getDepthInformation(ge[0]);_e&&_e.isValid&&_e.texture&&g.init(_e,r.renderState)}if(Te&&Te.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let _e=0;_e<ge.length;_e++){let Se=ge[_e].camera;if(Se){let fe=m[Se];fe||(fe=new mo,m[Se]=fe);let Ce=h.getCameraImage(Se);fe.sourceTexture=Ce}}}}for(let ge=0;ge<y.length;ge++){let pe=M[ge],Te=y[ge];pe!==null&&Te!==void 0&&Te.update(pe,de,c||s)}he&&he(J,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),d=null}),this.setAnimationLoop=function(J){he=J},this.dispose=function(){}}},wS=new Ve,p0=new Ye;function AS(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===un&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===un&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,r.envMapRotation.value.setFromMatrix4(wS.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(p0),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Hd(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?n(r,a):a.isMeshLambertMaterial?(n(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(n(r,a),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(n(r,a),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,u,h){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===un&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(n(r,a),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,u){let h=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,a)):a.isPointsMaterial?(function(c,u,h,p){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*h,c.scale.value=.5*p,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function RS(i,e,t,n){let r={},a={};function s(h,p,f,d){if((function(_,g,m,b){let v=_.value,x=g+"_"+m;if(Array.isArray(v)){b[x]===void 0&&(b[x]=[]);let y=b[x],M=!1;for(let S=0;S<v.length;S++)l(v[S],y,S)===!0&&(M=!0);return M}return l(v,b,x)})(h,p,f,d)===!0){let _=h.__offset,g=h.value;if(Array.isArray(g)){let m=0;for(let b=0;b<g.length;b++){let v=g[b],x=c(v,!0);o(v,h.__data,m),m+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else o(g,h.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,h.__data)}}function o(h,p,f){typeof h=="number"||typeof h=="boolean"?p[f]=h:h.isMatrix3?(p[f]=h.elements[0],p[f+1]=h.elements[1],p[f+2]=h.elements[2],p[f+3]=0,p[f+4]=h.elements[3],p[f+5]=h.elements[4],p[f+6]=h.elements[5],p[f+7]=0,p[f+8]=h.elements[6],p[f+9]=h.elements[7],p[f+10]=h.elements[8],p[f+11]=0):ArrayBuffer.isView(h)?p.set(h.subarray(0,p.length-f),f):h.toArray(p,f)}function l(h,p,f){if(p[f]===void 0)return typeof h=="number"||typeof h=="boolean"?p[f]=h:ArrayBuffer.isView(h)?p[f]=h.slice():p[f]=h.clone(),!0;{let d=p[f];if(typeof h=="number"||typeof h=="boolean"){if(d!==h)return p[f]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(d.equals(h)===!1)return d.copy(h),!0}}return!1}function c(h,p){let f={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(f.boundary=4,f.storage=4):h.isVector2?(f.boundary=8,f.storage=8):h.isVector3||h.isColor?(f.boundary=16,f.storage=12):h.isVector4?(f.boundary=16,f.storage=16):h.isMatrix3?(f.boundary=16,f.storage=48):h.isMatrix4?(f.boundary=16,f.storage=64):h.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(f.boundary=16,f.storage=h.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",h),p===!0&&(f.boundary=16,f.storage=16*Math.ceil(f.storage/16)),f}function u(h){let p=h.target;p.removeEventListener("dispose",u),i.deleteBuffer(r[p.id]),delete r[p.id],delete a[p.id]}return{bind:function(h,p){let f=p.program;n.uniformBlockBinding(h,f,r[h.id])},update:function(h,p){let f=r[h.id];f===void 0&&((function(g){let m=g.uniforms,b=0,v=16;for(let y=0,M=m.length;y<M;y++){let S=Array.isArray(m[y])?m[y]:[m[y]];for(let P=0,F=S.length;P<F;P++){let R=S[P],k=Array.isArray(R.value)?R.value:[R.value],N=Array.isArray(m[y])||Array.isArray(R.value),L=b;for(let q=0,X=k.length;q<X;q++){let U=c(k[q],N),W=b%v,ue=W%U.boundary,he=W+ue;b+=ue,he!==0&&v-he<U.storage&&(b+=v-he),q===0&&(L=b),b+=U.storage}let H=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new H((b-L)/Float32Array.BYTES_PER_ELEMENT),R.__offset=L}}let x=b%v;x>0&&(b+=v-x),g.__size=b,g.__cache={}})(h),f=(function(g){let m=i.createBuffer(),b=g.__size,v=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,b,v),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(h),r[h.id]=f,h.addEventListener("dispose",u));let d=p.program;n.updateUBOMapping(h,d);let _=e.render.frame;a[h.id]!==_&&((function(g){let m=r[g.id],b=g.uniforms,v=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let x=0,y=b.length;x<y;x++){let M=b[x];if(Array.isArray(M))for(let S=0,P=M.length;S<P;S++)s(M[S],x,S,v);else s(M,x,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(h),a[h.id]=_)},dispose:function(){for(let h in r)i.deleteBuffer(r[h]);r={},a={}}}}p0.set(-1,0,0,0,1,0,0,0,1);var CS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function PS(){return Ui===null&&(Ui=new Xa(CS,16,16,ia,Fi),Ui.name="DFG_LUT",Ui.minFilter=_n,Ui.magFilter=_n,Ui.wrapS=ds,Ui.wrapT=ds,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var tu=class{constructor(e={}){let{canvas:t=wg(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:f=mi}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=s;let _=f,g=new Set([$h,Jh,Yh]),m=new Set([mi,Ir,Fo,na,Xh,Kh]),b=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},y=null,M=null,S=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,N=null,L=null,H=null,q=null;this._outputColorSpace=On;let X=0,U=0,W=null,ue=-1,he=null,Me=new vt,J=new vt,de=null,ge=new Ue(0),pe=0,Te=t.width,_e=t.height,Se=1,fe=null,Ce=null,re=new vt(0,0,Te,_e),me=new vt(0,0,Te,_e),I=!1,Z=new ar,T=new co,E=!1,D=!1,j=new Ve,B=new w,K=new vt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function ie(){return W===null?Se:1}let xe,Ae,le,He,ve,Ee,rt,nt,we,ke,Xe,z,Y,ee,be,oe,ye,ze,$e,Ze,Qe,pt,Rt,G=n;function ce(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xn,!1),t.addEventListener("webglcontextrestored",Xt,!1),t.addEventListener("webglcontextcreationerror",Wt,!1),G===null){let V="webgl2";if(G=ce(V,A),G===null)throw ce(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(A){throw t.removeEventListener("webglcontextlost",Xn,!1),t.removeEventListener("webglcontextrestored",Xt,!1),t.removeEventListener("webglcontextcreationerror",Wt,!1),qe("WebGLRenderer: "+A.message),A}function Pe(){xe=new H1(G),xe.init(),Qe=new SS(G,xe),Ae=new N1(G,xe,e,Qe),le=new yS(G,xe),Ae.reversedDepthBuffer&&p&&le.buffers.depth.setReversed(!0),L=G.createFramebuffer(),H=G.createFramebuffer(),q=G.createFramebuffer(),He=new W1(G),ve=new oS,Ee=new MS(G,xe,le,ve,Ae,Qe,He),rt=new G1(R),nt=new Jv(G),pt=new I1(G,nt),we=new V1(G,nt,He,pt),ke=new X1(G,we,nt,pt,He),ze=new q1(G,Ae,Ee),be=new O1(ve),Xe=new sS(R,rt,xe,Ae,pt,be),z=new AS(R,ve),Y=new cS,ee=new mS(xe),ye=new L1(R,rt,le,ke,d,l),oe=new xS(R,ke,Ae),Rt=new RS(G,He,Ae,le),$e=new D1(G,xe,He),Ze=new j1(G,xe,He),He.programs=Xe.programs,R.capabilities=Ae,R.extensions=xe,R.properties=ve,R.renderLists=Y,R.shadowMap=oe,R.state=le,R.info=He}_!==mi&&(F=new Y1(_,t.width,t.height,o,r,a));let Ge=new ap(R,G);function Xn(A){A.preventDefault(),to("WebGLRenderer: Context Lost."),k=!0}function Xt(){to("WebGLRenderer: Context Restored."),k=!1;let A=He.autoReset,V=oe.enabled,Q=oe.autoUpdate,se=oe.needsUpdate,ne=oe.type;Pe(),He.autoReset=A,oe.enabled=V,oe.autoUpdate=Q,oe.needsUpdate=se,oe.type=ne}function Wt(A){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function fn(A){let V=A.target;V.removeEventListener("dispose",fn),(function(Q){(function(se){let ne=ve.get(se).programs;ne!==void 0&&(ne.forEach(function(Re){Xe.releaseProgram(Re)}),se.isShaderMaterial&&Xe.releaseShaderCache(se))})(Q),ve.remove(Q)})(V)}function Mt(A,V,Q,se){N!==null&&A.isNodeMaterial&&N.setObject(se,A),E===!0&&be.setState(A,Q,!1),A.transparent===!0&&A.side===Yt&&A.forceSinglePass===!1?(A.side=un,A.needsUpdate=!0,Ds(A,V,se),A.side=Lr,A.needsUpdate=!0,Ds(A,V,se),A.side=Yt):Ds(A,V,se)}this.xr=Ge,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=xe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(A){A!==void 0&&(Se=A,this.setSize(Te,_e,!1))},this.getSize=function(A){return A.set(Te,_e)},this.setSize=function(A,V,Q=!0){Ge.isPresenting?Be("WebGLRenderer: Can't change size while VR device is presenting."):(Te=A,_e=V,t.width=Math.floor(A*Se),t.height=Math.floor(V*Se),Q===!0&&(t.style.width=A+"px",t.style.height=V+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,A,V))},this.getDrawingBufferSize=function(A){return A.set(Te*Se,_e*Se).floor()},this.setDrawingBufferSize=function(A,V,Q){Te=A,_e=V,Se=Q,t.width=Math.floor(A*Q),t.height=Math.floor(V*Q),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(_!==mi){if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])}else qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(Me)},this.getViewport=function(A){return A.copy(re)},this.setViewport=function(A,V,Q,se){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,V,Q,se),le.viewport(Me.copy(re).multiplyScalar(ie()).round())},this.getScissor=function(A){return A.copy(me)},this.setScissor=function(A,V,Q,se){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,V,Q,se),le.scissor(J.copy(me).multiplyScalar(ie()).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(A){le.setScissorTest(I=A)},this.setOpaqueSort=function(A){fe=A},this.setTransparentSort=function(A){Ce=A},this.getClearColor=function(A){return A.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,Q=!0){let se=0;if(A){let ne=!1;if(W!==null){let Re=W.texture.format;ne=g.has(Re)}if(ne){let Re=W.texture.type,Ie=m.has(Re),De=ye.getClearColor(),Oe=ye.getClearAlpha(),je=De.r,ht=De.g,gt=De.b;Ie?(b[0]=je,b[1]=ht,b[2]=gt,b[3]=Oe,G.clearBufferuiv(G.COLOR,0,b)):(v[0]=je,v[1]=ht,v[2]=gt,v[3]=Oe,G.clearBufferiv(G.COLOR,0,v))}else se|=G.COLOR_BUFFER_BIT}V&&(se|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(se|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&G.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Xn,!1),t.removeEventListener("webglcontextrestored",Xt,!1),t.removeEventListener("webglcontextcreationerror",Wt,!1),ye.dispose(),Y.dispose(),ee.dispose(),Ee.dispose(),ve.dispose(),rt.dispose(),ke.dispose(),we.dispose(),pt.dispose(),Rt.dispose(),Xe.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",Je),Ge.removeEventListener("sessionend",At),tn.stop()},this.renderBufferDirect=function(A,V,Q,se,ne,Re){V===null&&(V=te);let Ie=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,De=(function(ut,Ct,on,Ke,et){Ct.isScene!==!0&&(Ct=te),Ee.resetTextureUnits();let ri=Ct.fog,Fu=Ke.isMeshStandardMaterial||Ke.isMeshLambertMaterial||Ke.isMeshPhongMaterial?Ct.environment:null,Ns=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:st.workingColorSpace,Os=Ke.isMeshStandardMaterial||Ke.isMeshLambertMaterial&&!Ke.envMap||Ke.isMeshPhongMaterial&&!Ke.envMap,Si=rt.get(Ke.envMap||Fu,Os),ya=Ke.vertexColors===!0&&!!on.attributes.color&&on.attributes.color.itemSize===4,qi=!!on.attributes.tangent&&(!!Ke.normalMap||Ke.anisotropy>0),Uu=!!on.morphAttributes.position,Ma=!!on.morphAttributes.normal,mb=!!on.morphAttributes.color,Bu=Oi;Ke.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(Bu=R.toneMapping));let zf=on.morphAttributes.position||on.morphAttributes.normal||on.morphAttributes.color,gb=zf!==void 0?zf.length:0,it=ve.get(Ke),Xi=M.state.lights;if(E===!0&&(D===!0||ut!==he)){let Tt=ut===he&&Ke.id===ue;be.setState(Ke,ut,Tt)}let ai=!1,ku=!1;Ke.version===it.__version?it.needsLights&&it.lightsStateVersion!==Xi.state.version||et.isBatchedMesh&&it.batching===!1?ai=!0:et.isBatchedMesh||it.batching!==!0?et.isBatchedMesh&&it.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&it.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&it.instancing===!1?ai=!0:et.isInstancedMesh||it.instancing!==!0?et.isSkinnedMesh&&it.skinning===!1?ai=!0:et.isSkinnedMesh||it.skinning!==!0?et.isInstancedMesh&&it.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&it.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&it.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&it.instancingMorph===!1&&et.morphTexture!==null||it.envMap!==Si||Ke.fog===!0&&it.fog!==ri?ai=!0:it.numClippingPlanes===void 0||it.numClippingPlanes===be.numPlanes&&it.numIntersection===be.numIntersection?it.vertexAlphas!==ya||it.vertexTangents!==qi||it.morphTargets!==Uu||it.morphNormals!==Ma||it.morphColors!==mb||it.morphTargetsCount!==gb||it.numLightProbeGrids!==Ff(M.state.lightProbeGridArray)?ai=!0:it.outputColorSpace===Ns&&it.toneMapping===Bu||(ku=!0):ai=!0:ai=!0:ai=!0:ai=!0:(ai=!0,it.__version=Ke.version);let _r=it.currentProgram;ai!==!0&&ku!==!0||(_r=ku===!0?(function(Tt,Jn,si,Us,Hf){let Gr=ve.get(Tt),Vf=Gr.currentProgram.id+","+Us+","+Hf,Bs=Gr.programVariants.get(Vf);return Bs===void 0?(Bs=Ds(Tt,Jn,si),Gr.programVariants.set(Vf,Bs)):(Gr.currentProgram=Bs,Gr.uniformsList=null,Gr.outputColorSpace=Us,Gr.toneMapping=Hf),Bs})(Ke,Ct,et,Ns,Bu):Ds(Ke,Ct,et),N&&Ke.isNodeMaterial&&N.onUpdateProgram(Ke,_r,it));let Gf=!1,Fs=!1,zu=!1,Pt=_r.getUniforms(),Kn=it.uniforms;if(le.useProgram(_r.program)&&(Gf=!0,Fs=!0,zu=!0),Ke.id!==ue&&(ue=Ke.id,Fs=!0),Gf||he!==ut){le.buffers.depth.getReversed()&&ut.reversedDepth!==!0&&(ut._reversedDepth=!0,ut.updateProjectionMatrix()),Pt.setValue(G,"projectionMatrix",ut.projectionMatrix),Pt.setValue(G,"viewMatrix",ut.matrixWorldInverse);let Tt=Pt.map.cameraPosition;Tt!==void 0&&Tt.setValue(G,B.setFromMatrixPosition(ut.matrixWorld)),Ae.logarithmicDepthBuffer&&Pt.setValue(G,"logDepthBufFC",2/(Math.log(ut.far+1)/Math.LN2)),(Ke.isMeshPhongMaterial||Ke.isMeshToonMaterial||Ke.isMeshLambertMaterial||Ke.isMeshBasicMaterial||Ke.isMeshStandardMaterial||Ke.isShaderMaterial)&&Pt.setValue(G,"isOrthographic",ut.isOrthographicCamera===!0),he!==ut&&(he=ut,Fs=!0,zu=!0)}if(it.needsLights&&(Xi.state.sunShadowMap.length>0&&Pt.setValue(G,"sunShadowMap",Xi.state.sunShadowMap,Ee),Xi.state.directionalShadowMap.length>0&&Pt.setValue(G,"directionalShadowMap",Xi.state.directionalShadowMap,Ee),Xi.state.spotShadowMap.length>0&&Pt.setValue(G,"spotShadowMap",Xi.state.spotShadowMap,Ee),Xi.state.pointShadowMap.length>0&&Pt.setValue(G,"pointShadowMap",Xi.state.pointShadowMap,Ee)),et.isSkinnedMesh){Pt.setOptional(G,et,"bindMatrix"),Pt.setOptional(G,et,"bindMatrixInverse");let Tt=et.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),Pt.setValue(G,"boneTexture",Tt.boneTexture,Ee))}et.isBatchedMesh&&(Pt.setOptional(G,et,"batchingTexture"),Pt.setValue(G,"batchingTexture",et._matricesTexture,Ee),Pt.setOptional(G,et,"batchingIdTexture"),Pt.setValue(G,"batchingIdTexture",et._indirectTexture,Ee),Pt.setOptional(G,et,"batchingColorTexture"),et._colorsTexture!==null&&Pt.setValue(G,"batchingColorTexture",et._colorsTexture,Ee));let Gu=on.morphAttributes;if(Gu.position===void 0&&Gu.normal===void 0&&Gu.color===void 0||ze.update(et,on,_r),(Fs||it.receiveShadow!==et.receiveShadow)&&(it.receiveShadow=et.receiveShadow,Pt.setValue(G,"receiveShadow",et.receiveShadow)),(Ke.isMeshStandardMaterial||Ke.isMeshLambertMaterial||Ke.isMeshPhongMaterial)&&Ke.envMap===null&&Ct.environment!==null&&(Kn.envMapIntensity.value=Ct.environmentIntensity),Kn.dfgLUT!==void 0&&(Kn.dfgLUT.value=PS()),Fs){if(Pt.setValue(G,"toneMappingExposure",R.toneMappingExposure),it.needsLights&&(kn=zu,(Yn=Kn).ambientLightColor.needsUpdate=kn,Yn.lightProbe.needsUpdate=kn,Yn.sunLights.needsUpdate=kn,Yn.sunLightShadows.needsUpdate=kn,Yn.directionalLights.needsUpdate=kn,Yn.directionalLightShadows.needsUpdate=kn,Yn.pointLights.needsUpdate=kn,Yn.pointLightShadows.needsUpdate=kn,Yn.spotLights.needsUpdate=kn,Yn.spotLightShadows.needsUpdate=kn,Yn.rectAreaLights.needsUpdate=kn,Yn.hemisphereLights.needsUpdate=kn),ri&&Ke.fog===!0&&z.refreshFogUniforms(Kn,ri),z.refreshMaterialUniforms(Kn,Ke,Se,_e,M.state.transmissionRenderTarget[ut.id]),it.needsLights&&it.numLightProbeGrids>0){let Tt=x,Jn=0;for(let si of M.state.lightProbeGridArray)si.texture!==null&&(Tt.textures[Jn]=si.texture,Tt.min[Jn]=si.boundingBox.min,Tt.max[Jn]=si.boundingBox.max,Tt.resolution[Jn]=si.resolution,Jn++);for(let si in Tt)Tt[si].length=Jn;Kn.probesSH.value=Tt.textures,Kn.probesMin.value=Tt.min,Kn.probesMax.value=Tt.max,Kn.probesResolution.value=Tt.resolution}gs.upload(G,Uf(it),Kn,Ee)}var Yn,kn;if(Ke.isShaderMaterial&&Ke.uniformsNeedUpdate===!0&&(gs.upload(G,Uf(it),Kn,Ee),Ke.uniformsNeedUpdate=!1),Ke.isSpriteMaterial&&Pt.setValue(G,"center",et.center),Pt.setValue(G,"modelViewMatrix",et.modelViewMatrix),Pt.setValue(G,"normalMatrix",et.normalMatrix),Pt.setValue(G,"modelMatrix",et.matrixWorld),Ke.uniformsGroups!==void 0){let Tt=Ke.uniformsGroups;for(let Jn=0,si=Tt.length;Jn<si;Jn++){let Us=Tt[Jn];Rt.update(Us,_r),Rt.bind(Us,_r)}}return _r})(A,V,Q,se,ne);le.setMaterial(se,Ie);let Oe=Q.index,je=1;if(se.wireframe===!0){if(Oe=we.getWireframeAttribute(Q),Oe===void 0)return;je=2}let ht=Q.drawRange,gt=Q.attributes.position,Fe=ht.start*je,ct=(ht.start+ht.count)*je;Re!==null&&(Fe=Math.max(Fe,Re.start*je),ct=Math.min(ct,(Re.start+Re.count)*je)),Oe!==null?(Fe=Math.max(Fe,0),ct=Math.min(ct,Oe.count)):gt!=null&&(Fe=Math.max(Fe,0),ct=Math.min(ct,gt.count));let nn=ct-Fe;if(nn<0||nn===1/0)return;let Nt;pt.setup(ne,se,De,Q,Oe);let Ot=$e;if(Oe!==null&&(Nt=nt.get(Oe),Ot=Ze,Ot.setIndex(Nt)),ne.isMesh)se.wireframe===!0?(le.setLineWidth(se.wireframeLinewidth*ie()),Ot.setMode(G.LINES)):Ot.setMode(G.TRIANGLES);else if(ne.isLine){let ut=se.linewidth;ut===void 0&&(ut=1),le.setLineWidth(ut*ie()),ne.isLineSegments?Ot.setMode(G.LINES):ne.isLineLoop?Ot.setMode(G.LINE_LOOP):Ot.setMode(G.LINE_STRIP)}else ne.isPoints?Ot.setMode(G.POINTS):ne.isSprite&&Ot.setMode(G.TRIANGLES);if(ne.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Ot.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let ut=ne._multiDrawStarts,Ct=ne._multiDrawCounts,on=ne._multiDrawCount,Ke=Oe?nt.get(Oe).bytesPerElement:1,et=ve.get(se).currentProgram.getUniforms();for(let ri=0;ri<on;ri++)et.setValue(G,"_gl_DrawID",ri),Ot.render(ut[ri]/Ke,Ct[ri])}else if(ne.isInstancedMesh)Ot.renderInstances(Fe,nn,ne.count);else if(Q.isInstancedBufferGeometry){let ut=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ct=Math.min(Q.instanceCount,ut);Ot.renderInstances(Fe,nn,Ct)}else Ot.render(Fe,nn)},this.compile=function(A,V,Q=null){Q===null&&(Q=A),N!==null&&N.renderStart(A,V,Q),M=ee.get(Q),M.init(V),P.push(M),Q.traverseVisible(function(ne){ne.isLight&&ne.layers.test(V.layers)&&(M.pushLight(ne),ne.castShadow&&M.pushShadow(ne))}),A!==Q&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test(V.layers)&&(M.pushLight(ne),ne.castShadow&&M.pushShadow(ne))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),D=this.localClippingEnabled,E=be.init(this.clippingPlanes,D),E===!0&&be.setGlobalState(this.clippingPlanes,V),N!==null&&oe.render(M.state.shadowsArray,Q,V);let se=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Re=ne.material;if(Re)if(Array.isArray(Re))for(let Ie=0;Ie<Re.length;Ie++){let De=Re[Ie];Mt(De,Q,V,ne),se.add(De)}else Mt(Re,Q,V,ne),se.add(Re)}),M=P.pop(),N!==null&&N.renderEnd(),se},this.compileAsync=function(A,V,Q=null){let se=this.compile(A,V,Q);return new Promise(ne=>{function Re(){se.forEach(function(Ie){let De=ve.get(Ie).currentProgram;(De===void 0||De.isReady())&&se.delete(Ie)}),se.size!==0?setTimeout(Re,10):ne(A)}xe.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Dt=null;function Je(){tn.stop()}function At(){tn.start()}let tn=new a0;function ii(A,V,Q,se){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Re=V.isArrayCamera?T:Z;if(!A.frustumCulled||A.intersectsFrustum(Re)){se&&K.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);let Ie=ke.update(A),De=A.material;De.visible&&y.push(A,Ie,De,Q,K.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let Re=V.isArrayCamera?T:Z;if(!A.frustumCulled||A.intersectsFrustum(Re)){let Ie=ke.update(A),De=A.material;if(se&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),K.copy(A.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),K.copy(Ie.boundingSphere.center)),K.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(De)){let Oe=Ie.groups;for(let je=0,ht=Oe.length;je<ht;je++){let gt=Oe[je],Fe=De[gt.materialIndex];Fe&&Fe.visible&&y.push(A,Ie,Fe,Q,K.z,gt,V)}}else De.visible&&y.push(A,Ie,De,Q,K.z,null,V)}}}let ne=A.children;for(let Re=0,Ie=ne.length;Re<Ie;Re++)ii(ne[Re],V,Q,se)}function xa(A,V,Q,se){let{opaque:ne,transmissive:Re,transparent:Ie}=A;M.setupLightsView(Q),E===!0&&be.setGlobalState(R.clippingPlanes,Q),se&&le.viewport(Me.copy(se)),ne.length>0&&El(ne,V,Q),Re.length>0&&El(Re,V,Q),Ie.length>0&&El(Ie,V,Q),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Sl(A,V,Q,se){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[se.id]===void 0){let gt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[se.id]=new Hn(1,1,{generateMipmaps:!0,type:gt?Fi:mi,minFilter:fi,samples:Math.max(4,Ae.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ne=M.state.transmissionRenderTarget[se.id],Re=se.viewport||Me;ne.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let Ie=R.getRenderTarget(),De=R.getActiveCubeFace(),Oe=R.getActiveMipmapLevel();R.setRenderTarget(ne),R.getClearColor(ge),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),O&&ye.render(Q);let je=R.toneMapping;R.toneMapping=Oi;let ht=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),M.setupLightsView(se),E===!0&&be.setGlobalState(R.clippingPlanes,se),El(A,Q,se),Ee.updateMultisampleRenderTarget(ne),Ee.updateRenderTargetMipmap(ne),xe.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let Fe=0,ct=V.length;Fe<ct;Fe++){let nn=V[Fe],{object:Nt,geometry:Ot,material:ut,group:Ct}=nn;if(ut.side===Yt&&Nt.layers.test(se.layers)){let on=ut.side;ut.side=un,ut.needsUpdate=!0,Of(Nt,Q,se,Ot,ut,Ct),ut.side=on,ut.needsUpdate=!0,gt=!0}}gt===!0&&(Ee.updateMultisampleRenderTarget(ne),Ee.updateRenderTargetMipmap(ne))}R.setRenderTarget(Ie,De,Oe),R.setClearColor(ge,pe),ht!==void 0&&(se.viewport=ht),R.toneMapping=je}function El(A,V,Q){let se=V.isScene===!0?V.overrideMaterial:null;for(let ne=0,Re=A.length;ne<Re;ne++){let Ie=A[ne],{object:De,geometry:Oe,group:je}=Ie,ht=Ie.material;ht.allowOverride===!0&&se!==null&&(ht=se),De.layers.test(Q.layers)&&Of(De,V,Q,Oe,ht,je)}}function Of(A,V,Q,se,ne,Re){N!==null&&ne.isNodeMaterial&&N.setObject(A,ne),A.onBeforeRender(R,V,Q,se,ne,Re),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(R,V,Q,se,A,Re),ne.transparent===!0&&ne.side===Yt&&ne.forceSinglePass===!1?(ne.side=un,ne.needsUpdate=!0,R.renderBufferDirect(Q,V,se,ne,A,Re),ne.side=Lr,ne.needsUpdate=!0,R.renderBufferDirect(Q,V,se,ne,A,Re),ne.side=Yt):R.renderBufferDirect(Q,V,se,ne,A,Re),A.onAfterRender(R,V,Q,se,ne,Re)}function Ff(A){let V=0;for(let Q of A)Q.texture!==null&&V++;return V}function Ds(A,V,Q){V.isScene!==!0&&(V=te);let se=ve.get(A),ne=M.state.lights,Re=M.state.shadowsArray,Ie=ne.state.version,De=Xe.getParameters(A,ne.state,Re,V,Q,M.state.lightProbeGridArray),Oe=Xe.getProgramCacheKey(De),je=se.programs;se.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,se.fog=V.fog;let ht=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;se.envMap=rt.get(A.envMap||se.environment,ht),se.envMapRotation=se.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,je===void 0&&(A.addEventListener("dispose",fn),je=new Map,se.programs=je,se.programVariants=new Map);let gt=je.get(Oe);if(gt!==void 0){if(se.currentProgram===gt&&se.lightsStateVersion===Ie)return Bf(A,De),gt}else De.uniforms=Xe.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,Q,De),A.onBeforeCompile(De,R),gt=Xe.acquireProgram(De,Oe),je.set(Oe,gt),se.uniforms=De.uniforms;let Fe=se.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Fe.clippingPlanes=be.uniform),Bf(A,De),se.needsLights=(function(ct){return ct.isMeshLambertMaterial||ct.isMeshToonMaterial||ct.isMeshPhongMaterial||ct.isMeshStandardMaterial||ct.isShadowMaterial||ct.isShaderMaterial&&ct.lights===!0})(A),se.lightsStateVersion=Ie,se.needsLights&&(Fe.ambientLightColor.value=ne.state.ambient,Fe.lightProbe.value=ne.state.probe,Fe.sunLights.value=ne.state.sun,Fe.sunLightShadows.value=ne.state.sunShadow,Fe.directionalLights.value=ne.state.directional,Fe.directionalLightShadows.value=ne.state.directionalShadow,Fe.spotLights.value=ne.state.spot,Fe.spotLightShadows.value=ne.state.spotShadow,Fe.rectAreaLights.value=ne.state.rectArea,Fe.ltc_1.value=ne.state.rectAreaLTC1,Fe.ltc_2.value=ne.state.rectAreaLTC2,Fe.pointLights.value=ne.state.point,Fe.pointLightShadows.value=ne.state.pointShadow,Fe.hemisphereLights.value=ne.state.hemi,Fe.sunShadowMatrix.value=ne.state.sunShadowMatrix,Fe.sunShadowCascade.value=ne.state.sunShadowCascade,Fe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Fe.spotLightMatrix.value=ne.state.spotLightMatrix,Fe.spotLightMap.value=ne.state.spotLightMap,Fe.pointShadowMatrix.value=ne.state.pointShadowMatrix),se.numLightProbeGrids=Ff(M.state.lightProbeGridArray),se.currentProgram=gt,se.uniformsList=null,gt}function Uf(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=gs.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Bf(A,V){let Q=ve.get(A);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function kf(A){let V=ve.get(A);return V.__readFormat===A.format&&V.__readType===A.type||(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=Ae.textureFormatReadable(A.format),V.__typeReadable=Ae.textureTypeReadable(A.type)),V}tn.setAnimationLoop(function(A){Dt&&Dt(A)}),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(A){Dt=A,Ge.setAnimationLoop(A),A===null?tn.stop():tn.start()},Ge.addEventListener("sessionstart",Je),Ge.addEventListener("sessionend",At),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0)return void qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(k===!0)return;N!==null&&N.renderStart(A,V);let Q=Ge.enabled===!0&&Ge.isPresenting===!0,se=F!==null&&(W===null||Q)&&F.begin(R,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ge.enabled!==!0||Ge.isPresenting!==!0||F!==null&&F.isCompositing()!==!1||(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(V),V=Ge.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,V,W),M=ee.get(A,P.length),M.init(V),M.state.textureUnits=Ee.getTextureUnits(),P.push(M),j.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?T.setFromArrayCamera(V):Z.setFromProjectionMatrix(j,Fd,V.reversedDepth),D=this.localClippingEnabled,E=be.init(this.clippingPlanes,D),y=Y.get(A,S.length),y.init(),S.push(y),this.info.render.frame++,Ge.enabled===!0&&Ge.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();Re!==null&&ii(Re,V,-1/0,R.sortObjects)}ii(A,V,0,R.sortObjects),y.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&y.sort(fe,Ce),O=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,O&&ye.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),E===!0&&be.beginShadows();let ne=M.state.shadowsArray;if(oe.render(ne,A,V),E===!0&&be.endShadows(),(se&&F.hasRenderPass())===!1){let Re=y.opaque,Ie=y.transmissive;if(M.setupLights(),V.isArrayCamera){let De=V.cameras;if(Ie.length>0)for(let Oe=0,je=De.length;Oe<je;Oe++)Sl(Re,Ie,A,De[Oe]);O&&ye.render(A);for(let Oe=0,je=De.length;Oe<je;Oe++){let ht=De[Oe];xa(y,A,ht,ht.viewport)}}else Ie.length>0&&Sl(Re,Ie,A,V),O&&ye.render(A),xa(y,A,V)}W!==null&&U===0&&(Ee.updateMultisampleRenderTarget(W),Ee.updateRenderTargetMipmap(W)),se&&F.end(R),A.isScene===!0&&A.onAfterRender(R,A,V),pt.resetDefaultState(),ue=-1,he=null,P.pop(),P.length>0?(M=P[P.length-1],Ee.setTextureUnits(M.state.textureUnits),E===!0&&be.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,S.pop(),y=S.length>0?S[S.length-1]:null,N!==null&&N.renderEnd()},this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,V,Q){let se=ve.get(A);se.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),ve.get(A.texture).__webglTexture=V,ve.get(A.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:Q,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let Q=ve.get(A);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,Q=0){W=A,X=V,U=Q;let se=null,ne=!1,Re=!1;if(A){let Ie=ve.get(A);if(Ie.__useDefaultFramebuffer!==void 0)return le.bindFramebuffer(G.FRAMEBUFFER,Ie.__webglFramebuffer),Me.copy(A.viewport),J.copy(A.scissor),de=A.scissorTest,le.viewport(Me),le.scissor(J),le.setScissorTest(de),void(ue=-1);if(Ie.__webglFramebuffer===void 0)Ee.setupRenderTarget(A);else if(Ie.__hasExternalTextures)Ee.rebindTextures(A,ve.get(A.texture).__webglTexture,ve.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let je=A.depthTexture;if(Ie.__boundDepthTexture!==je){if(je!==null&&ve.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(A)}}let De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Re=!0);let Oe=ve.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(se=Array.isArray(Oe[V])?Oe[V][Q]:Oe[V],ne=!0):se=A.samples>0&&Ee.useMultisampledRTT(A)===!1?ve.get(A).__webglMultisampledFramebuffer:Array.isArray(Oe)?Oe[Q]:Oe,Me.copy(A.viewport),J.copy(A.scissor),de=A.scissorTest}else Me.copy(re).multiplyScalar(Se).floor(),J.copy(me).multiplyScalar(Se).floor(),de=I;if(Q!==0&&(se=L),le.bindFramebuffer(G.FRAMEBUFFER,se)&&le.drawBuffers(A,se),le.viewport(Me),le.scissor(J),le.setScissorTest(de),ne){let Ie=ve.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ie.__webglTexture,Q)}else if(Re){let Ie=V;for(let De=0;De<A.textures.length;De++){let Oe=ve.get(A.textures[De]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+De,Oe.__webglTexture,Q,Ie)}}else if(A!==null&&Q!==0){let Ie=ve.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ie.__webglTexture,Q)}ue=-1},this.readRenderTargetPixels=function(A,V,Q,se,ne,Re,Ie,De=0){if(!A||!A.isWebGLRenderTarget)return void qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){le.bindFramebuffer(G.FRAMEBUFFER,Oe);try{let je=A.textures[De],ht=je.format,gt=je.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+De);let Fe=kf(je);if(Fe.__formatReadable===!1)return void qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)return void qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");V>=0&&V<=A.width-se&&Q>=0&&Q<=A.height-ne&&G.readPixels(V,Q,se,ne,Qe.convert(ht),Qe.convert(gt),Re)}finally{let je=W!==null?ve.get(W).__webglFramebuffer:null;le.bindFramebuffer(G.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(A,V,Q,se,ne,Re,Ie,De=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){if(V>=0&&V<=A.width-se&&Q>=0&&Q<=A.height-ne){le.bindFramebuffer(G.FRAMEBUFFER,Oe);let je=A.textures[De],ht=je.format,gt=je.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+De);let Fe=kf(je);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ct),G.bufferData(G.PIXEL_PACK_BUFFER,Re.byteLength,G.STREAM_READ),G.readPixels(V,Q,se,ne,Qe.convert(ht),Qe.convert(gt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let nn=W!==null?ve.get(W).__webglFramebuffer:null;le.bindFramebuffer(G.FRAMEBUFFER,nn);let Nt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Rg(G,Nt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ct),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Re),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ct),G.deleteSync(Nt),Re}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,V=null,Q=0){let se=Math.pow(2,-Q),ne=Math.floor(A.image.width*se),Re=Math.floor(A.image.height*se),Ie=V!==null?V.x:0,De=V!==null?V.y:0;Ee.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,Ie,De,ne,Re),le.unbindTexture()},this.copyTextureToTexture=function(A,V,Q=null,se=null,ne=0,Re=0){let Ie,De,Oe,je,ht,gt,Fe,ct,nn,Nt=A.isCompressedTexture?A.mipmaps[Re]:A.image;if(Q!==null)Ie=Q.max.x-Q.min.x,De=Q.max.y-Q.min.y,Oe=Q.isBox3?Q.max.z-Q.min.z:1,je=Q.min.x,ht=Q.min.y,gt=Q.isBox3?Q.min.z:0;else{let Si=Math.pow(2,-ne);Ie=Math.floor(Nt.width*Si),De=Math.floor(Nt.height*Si),Oe=A.isDataArrayTexture?Nt.depth:A.isData3DTexture?Math.floor(Nt.depth*Si):1,je=0,ht=0,gt=0}se!==null?(Fe=se.x,ct=se.y,nn=se.z):(Fe=0,ct=0,nn=0);let Ot=Qe.convert(V.format),ut=Qe.convert(V.type),Ct;V.isData3DTexture?(Ee.setTexture3D(V,0),Ct=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ee.setTexture2DArray(V,0),Ct=G.TEXTURE_2D_ARRAY):(Ee.setTexture2D(V,0),Ct=G.TEXTURE_2D),le.activeTexture(G.TEXTURE0),le.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),le.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),le.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let on=le.getParameter(G.UNPACK_ROW_LENGTH),Ke=le.getParameter(G.UNPACK_IMAGE_HEIGHT),et=le.getParameter(G.UNPACK_SKIP_PIXELS),ri=le.getParameter(G.UNPACK_SKIP_ROWS),Fu=le.getParameter(G.UNPACK_SKIP_IMAGES);le.pixelStorei(G.UNPACK_ROW_LENGTH,Nt.width),le.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Nt.height),le.pixelStorei(G.UNPACK_SKIP_PIXELS,je),le.pixelStorei(G.UNPACK_SKIP_ROWS,ht),le.pixelStorei(G.UNPACK_SKIP_IMAGES,gt);let Ns=A.isDataArrayTexture||A.isData3DTexture,Os=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Si=ve.get(A),ya=ve.get(V),qi=ve.get(Si.__renderTarget),Uu=ve.get(ya.__renderTarget);le.bindFramebuffer(G.READ_FRAMEBUFFER,qi.__webglFramebuffer),le.bindFramebuffer(G.DRAW_FRAMEBUFFER,Uu.__webglFramebuffer);for(let Ma=0;Ma<Oe;Ma++)Ns&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ve.get(A).__webglTexture,ne,gt+Ma),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ve.get(V).__webglTexture,Re,nn+Ma)),G.blitFramebuffer(je,ht,je+Ie,ht+De,Fe,ct,Fe+Ie,ct+De,G.DEPTH_BUFFER_BIT,G.NEAREST);le.bindFramebuffer(G.READ_FRAMEBUFFER,null),le.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||ve.has(A)){let Si=ve.get(A),ya=ve.get(V);le.bindFramebuffer(G.READ_FRAMEBUFFER,H),le.bindFramebuffer(G.DRAW_FRAMEBUFFER,q);for(let qi=0;qi<Oe;qi++)Ns?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Si.__webglTexture,ne,gt+qi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Si.__webglTexture,ne),Os?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ya.__webglTexture,Re,nn+qi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ya.__webglTexture,Re),ne!==0?G.blitFramebuffer(je,ht,je+Ie,ht+De,Fe,ct,Fe+Ie,ct+De,G.COLOR_BUFFER_BIT,G.NEAREST):Os?G.copyTexSubImage3D(Ct,Re,Fe,ct,nn+qi,je,ht,Ie,De):G.copyTexSubImage2D(Ct,Re,Fe,ct,je,ht,Ie,De);le.bindFramebuffer(G.READ_FRAMEBUFFER,null),le.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Os?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Ct,Re,Fe,ct,nn,Ie,De,Oe,Ot,ut,Nt.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(Ct,Re,Fe,ct,nn,Ie,De,Oe,Ot,Nt.data):G.texSubImage3D(Ct,Re,Fe,ct,nn,Ie,De,Oe,Ot,ut,Nt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Re,Fe,ct,Ie,De,Ot,ut,Nt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Re,Fe,ct,Nt.width,Nt.height,Ot,Nt.data):G.texSubImage2D(G.TEXTURE_2D,Re,Fe,ct,Ie,De,Ot,ut,Nt);le.pixelStorei(G.UNPACK_ROW_LENGTH,on),le.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ke),le.pixelStorei(G.UNPACK_SKIP_PIXELS,et),le.pixelStorei(G.UNPACK_SKIP_ROWS,ri),le.pixelStorei(G.UNPACK_SKIP_IMAGES,Fu),Re===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(Ct),le.unbindTexture()},this.initRenderTarget=function(A){ve.get(A).__webglFramebuffer===void 0&&Ee.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ee.setTextureCube(A,0):A.isData3DTexture?Ee.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ee.setTexture2DArray(A,0):Ee.setTexture2D(A,0),le.unbindTexture()},this.resetState=function(){X=0,U=0,W=null,le.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function sp(i,e){if(e===Cd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ms||e===Uo){let t=i.getIndex();if(t===null){let a=[],s=i.getAttribute("position");if(s!==void 0){for(let o=0;o<s.count;o++)a.push(o);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===ms)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function f0(i){let e=new Map,t=new Map,n=i.clone();return m0(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),o=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function m0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)m0(i.children[n],e.children[n],t)}var ru=class extends Ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new au(t,ot.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new au(t,ot.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ap(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=ur.extractUrlBase(e);s=ur.resolveURL(c,this.path)}else s=ur.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new ns(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(u){t(u),a.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===x0){try{s[ot.KHR_BINARY_GLTF]=new Rp(e)}catch(h){r&&r(h);return}a=JSON.parse(s[ot.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Op(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,s[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let h=a.extensionsUsed[u],p=a.extensionsRequired||[];switch(h){case ot.KHR_MATERIALS_UNLIT:s[h]=new hp;break;case ot.KHR_DRACO_MESH_COMPRESSION:s[h]=new Cp(a,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:s[h]=new Pp;break;case ot.KHR_MESH_QUANTIZATION:s[h]=new Lp;break;default:p.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function LS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ut(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},up=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,u=new Ue(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Fn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Po(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Co(u),c.distance=h;break;case"spot":c=new Ro(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},hp=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Vt}extendParams(e,t,n){let r=[];e.color=new Ue(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Fn),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,On))}return Promise.all(r)}},dp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},pp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(a,a)}return Promise.all(r)}},fp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},mp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},gp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},_p=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Fn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,On)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},bp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},vp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],Fn),Promise.all(r)}},xp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},yp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],Fn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,On)),Promise.all(r)}},Mp=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Sp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Ep=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},Tp=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},wp=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},au=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,p=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,h,p,r.mode,r.filter).then(function(f){return f.buffer}):s.ready.then(function(){let f=new ArrayBuffer(u*h);return s.decodeGltfBuffer(new Uint8Array(f),u,h,p,r.mode,r.filter),f})})}else return null}},Ap=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Zn.TRIANGLES&&c.mode!==Zn.TRIANGLE_STRIP&&c.mode!==Zn.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],p=c[0].count,f=[];for(let d of h){let _=new Ve,g=new w,m=new It,b=new w(1,1,1),v=new lo(d.geometry,d.material,p);for(let y=0;y<p;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&b.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,_.compose(g,m,b));let x=null;for(let y in l)if(y==="_COLOR_0"){let M=l[y];v.instanceColor=new rr(M.array,M.itemSize,M.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(x===null){let S=v.geometry;x=new mt,x.name=S.name;for(let P in S.attributes)x.setAttribute(P,S.attributes[P]);for(let P in S.morphAttributes)x.morphAttributes[P]=S.morphAttributes[P];S.index!==null&&x.setIndex(S.index),x.morphTargetsRelative=S.morphTargetsRelative;for(let P of S.groups)x.addGroup(P.start,P.count,P.materialIndex);S.boundingBox!==null&&(x.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(x.boundingSphere=S.boundingSphere.clone()),x.drawRange.start=S.drawRange.start,x.drawRange.count=S.drawRange.count,x.userData=Object.assign({},S.userData),v.geometry=x}let M=l[y];x.setAttribute(y,new rr(M.array,M.itemSize,M.normalized))}Lt.prototype.copy.call(v,d),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},x0="glTF",Ho=12,g0={JSON:1313821514,BIN:5130562},Rp=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ho),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==x0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ho,a=new DataView(e,Ho),s=0;for(;s<r;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===g0.JSON){let c=new Uint8Array(e,Ho+s,o);this.content=n.decode(c)}else if(l===g0.BIN){let c=Ho+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Cp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let u in s){let h=Dp[u]||u.toLowerCase();o[h]=s[u]}for(let u in e.attributes){let h=Dp[u]||u.toLowerCase();if(s[u]!==void 0){let p=n.accessors[e.attributes[u]],f=bs[p.componentType];c[h]=f.name,l[h]=p.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,p){r.decodeDracoFile(u,function(f){for(let d in f.attributes){let _=f.attributes[d],g=l[d];g!==void 0&&(_.normalized=g)}h(f)},o,c,Fn,p)})})}},Pp=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Lp=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},su=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(n-t)/u,p=h*h,f=p*h,d=e*c,_=d-c,g=-2*f+3*p,m=f-p,b=1-g,v=m-p+h;for(let x=0;x!==o;x++){let y=s[_+x+o],M=s[_+x+l]*u,S=s[d+x+o],P=s[d+x]*u;a[x]=b*y+v*M+g*S+m*P}return a}},IS=new It,Ip=class extends su{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return IS.fromArray(a).normalize().toArray(a),a}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},bs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_0={9728:pi,9729:_n,9984:Vc,9985:ps,9986:ta,9987:fi},b0={33071:ds,33648:Hc,10497:hs},op={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Nr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},DS={CUBICSPLINE:void 0,LINEAR:Jc,STEP:Rd},lp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function NS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Zr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Lr})),i.DefaultMaterial}function oa(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function OS(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let p=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;s.push(p)}if(r){let p=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(p)}if(a){let p=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(p)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],p=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=p),i.morphTargetsRelative=!0,i})}function FS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function US(i){let e,t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cp(t.attributes):e=i.indices+":"+cp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+cp(i.targets[n]);return e}function cp(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Np(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function BS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var kS=new Ve,Op=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new LS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&s<98?(this.textureLoader=new Ao(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Lo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ns(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let o={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return oa(a,o,r),ki(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,u]of s.children.entries())a(u,o.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(ur.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=op[r.type],o=bs[r.componentType],l=r.normalized===!0,c=new o(r.count*s);return Promise.resolve(new an(c,s,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=op[r.type],c=bs[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,p=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,d=r.normalized===!0,_,g;if(f&&f!==h){let m=Math.floor(p/f),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,v=t.cache.get(b);v||(_=new c(o,m*f,r.count*f/u),v=new Kr(_,f/u),t.cache.add(b,v)),g=new Er(v,l,p%f/u,d)}else o===null?_=new c(r.count*l):_=new c(o,p,r.count*l),g=new an(_,l,d);if(r.sparse!==void 0){let m=op.SCALAR,b=bs[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,y=new b(s[1],v,r.sparse.count*m),M=new c(s[2],x,r.sparse.count*l);o!==null&&(g=new an(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,P=y.length;S<P;S++){let F=y[S];if(g.setX(F,M[S*l]),l>=2&&g.setY(F,M[S*l+1]),l>=3&&g.setZ(F,M[S*l+2]),l>=4&&g.setW(F,M[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=n.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=s.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let p=(a.samplers||{})[s.sampler]||{};return u.magFilter=_0[p.magFilter]||_n,u.minFilter=_0[p.minFilter]||fi,u.wrapS=b0[p.wrapS]||hs,u.wrapT=b0[p.wrapT]||hs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==pi&&u.minFilter!==_n,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(p=>p.clone());let s=r.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)u=n.getDependency("bufferView",s.bufferView).then(function(p){return new Promise(function(f,d){t.parse(p,f,d)})});else{if(s.bufferView!==void 0)l=n.getDependency("bufferView",s.bufferView).then(function(p){c=!0;let f=new Blob([p],{type:s.mimeType});return l=o.createObjectURL(f),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(p){return new Promise(function(f,d){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let m=new Kt(g);m.needsUpdate=!0,f(m)}),t.load(ur.resolveURL(p,a.path),_,void 0,d)})})}let h=u.then(function(p){return c===!0&&o.revokeObjectURL(l),ki(p,s),p.userData.mimeType=s.mimeType||BS(s.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),p});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[ot.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ka,Tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ci,Tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||a||s){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Zr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,o={},l=a.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){let h=r[ot.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),c.push(h.extendParams(o,a,t))}else{let h=a.pbrMetallicRoughness||{};if(o.color=new Ue(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let p=h.baseColorFactor;o.color.setRGB(p[0],p[1],p[2],Fn),o.opacity=p[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,On)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Yt);let u=a.alphaMode||lp.OPAQUE;if(u===lp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===lp.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==Vt&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new ae(1,1),a.normalTexture.scale!==void 0)){let h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&s!==Vt&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==Vt){let h=a.emissiveFactor;o.emissive=new Ue().setRGB(h[0],h[1],h[2],Fn)}return a.emissiveTexture!==void 0&&s!==Vt&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,On)),Promise.all(c).then(function(){let h=new s(o);return a.name&&(h.name=a.name),ki(h,a),t.associations.set(h,{materials:e}),a.extensions&&oa(r,h,a),h})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(o){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return v0(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=US(c),h=r[u];if(h)s.push(h.promise);else{let p;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?p=a(c):p=v0(new mt,c,t),c.mode===Zn.TRIANGLE_STRIP?p=p.then(f=>sp(f,Uo)):c.mode===Zn.TRIANGLE_FAN&&(p=p.then(f=>sp(f,ms))),r[u]={primitive:c,promise:p},s.push(p)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let u=s[l].material===void 0?NS(this.cache):this.getDependency("material",s[l].material);o.push(u)}return o.push(t.loadGeometries(s)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,d=u.length;f<d;f++){let _=u[f],g=s[f],m,b=c[f];if(g.mode===Zn.TRIANGLES||g.mode===Zn.TRIANGLE_STRIP||g.mode===Zn.TRIANGLE_FAN||g.mode===void 0){let v=a.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");v&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=v&&x?new so(_,b):new lt(_,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Zn.LINES)m=new sr(_,b);else if(g.mode===Zn.LINE_STRIP)m=new Yr(_,b);else if(g.mode===Zn.LINE_LOOP)m=new uo(_,b);else if(g.mode===Zn.POINTS)m=new ho(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&FS(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),ki(m,a),g.extensions&&oa(r,m,g),t.assignFinalMaterial(m),h.push(m)}for(let f=0,d=h.length;f<d;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return a.extensions&&oa(r,h[0],a),h[0];let p=new Dn;a.extensions&&oa(r,p,a),t.associations.set(p,{meshes:e});for(let f=0,d=h.length;f<d;f++)p.add(h[f]);return p})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(Jt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Qr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,o=[],l=[];for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h){o.push(h);let p=new Ve;a!==null&&p.fromArray(a.array,c*16),l.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new oo(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],o=[],l=[],c=[],u=[];for(let h=0,p=r.channels.length;h<p;h++){let f=r.channels[h],d=r.samplers[f.sampler],_=f.target,g=_.node,m=r.parameters!==void 0?r.parameters[d.input]:d.input,b=r.parameters!==void 0?r.parameters[d.output]:d.output;_.node!==void 0&&(s.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(d),u.push(_))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let p=h[0],f=h[1],d=h[2],_=h[3],g=h[4],m=[];for(let v=0,x=p.length;v<x;v++){let y=p[v],M=f[v],S=d[v],P=_[v],F=g[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let R=n._createAnimationTracks(y,M,S,P,F);if(R)for(let k=0;k<R.length;k++)m.push(R[k])}let b=new ts(a,void 0,m);return ki(b,r),b})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)s.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let u=c[0],h=c[1],p=c[2];p!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(p,kS)});for(let f=0,d=h.length;f<d;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,d=h[0];u.pivot=new w().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],d.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(a.isBone===!0?u=new qa:c.length>1?u=new Dn:c.length===1?u=c[0]:u=new Lt,u!==c[0])for(let h=0,p=c.length;h<p;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=s),ki(u,a),a.extensions&&oa(n,u,a),a.matrix!==void 0){let h=new Ve;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new Dn;n.name&&(a.name=r.createUniqueName(n.name)),ki(a,n),n.extensions&&oa(t,a,n);let s=n.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(r.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let p=l[u];p.parent!==null?a.add(f0(p)):a.add(p)}let c=u=>{let h=new Map;for(let[p,f]of r.associations)(p instanceof Tn||p instanceof Kt)&&h.set(p,f);return u.traverse(p=>{let f=r.associations.get(p);f!=null&&h.set(p,f)}),h};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Nr[a.path]===Nr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Nr[a.path]){case Nr.weights:u=lr;break;case Nr.rotation:u=Li;break;case Nr.translation:case Nr.scale:u=cr;break;default:n.itemSize===1?u=lr:u=cr;break}let h=r.interpolation!==void 0?DS[r.interpolation]:Jc,p=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let _=new u(l[f]+"."+Nr[a.path],t.array,p,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),s.push(_)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Np(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Li?Ip:su;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function zS(i,e,t){let n=e.attributes,r=new xt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),o.normalized){let u=Np(bs[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new w,l=new w;for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h.POSITION!==void 0){let p=t.json.accessors[h.POSITION],f=p.min,d=p.max;if(f!==void 0&&d!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(d[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(d[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(d[2]))),p.normalized){let _=Np(bs[p.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let s=new En;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function v0(i,e,t){let n=e.attributes,r=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){i.setAttribute(o,l)})}for(let s in n){let o=Dp[s]||s.toLowerCase();o in i.attributes||r.push(a(n[s],o))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(s)}return st.workingColorSpace!==Fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),ki(i,e),zS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?OS(i,e.targets,t):i})}var y0={type:"change"},Up={type:"start"},S0={type:"end"},ou=new Ri,M0=new Sn,GS=Math.cos(70*Jt.DEG2RAD),Qt=new w,Un=2*Math.PI,_t={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fp=1e-6,lu=class extends Io{constructor(e,t=null){super(e,t),this.state=_t.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cr.ROTATE,MIDDLE:Cr.DOLLY,RIGHT:Cr.PAN},this.touches={ONE:Pr.ROTATE,TWO:Pr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new It,this._lastTargetPosition=new w,this._quat=new It().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new os,this._sphericalDelta=new os,this._scale=1,this._panOffset=new w,this._rotateStart=new ae,this._rotateEnd=new ae,this._rotateDelta=new ae,this._panStart=new ae,this._panEnd=new ae,this._panDelta=new ae,this._dollyStart=new ae,this._dollyEnd=new ae,this._dollyDelta=new ae,this._dollyDirection=new w,this._mouse=new ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=VS.bind(this),this._onPointerDown=HS.bind(this),this._onPointerUp=jS.bind(this),this._onContextMenu=$S.bind(this),this._onMouseWheel=XS.bind(this),this._onKeyDown=KS.bind(this),this._onTouchStart=YS.bind(this),this._onTouchMove=JS.bind(this),this._onMouseDown=WS.bind(this),this._onMouseMove=qS.bind(this),this._interceptControlDown=ZS.bind(this),this._interceptControlUp=QS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=_t.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(y0),this.update(),this.state=_t.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Qt.copy(t).sub(this.target),Qt.applyQuaternion(this._quat),this._spherical.setFromVector3(Qt),this.autoRotate&&this.state===_t.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),r<-Math.PI?r+=Un:r>Math.PI&&(r-=Un),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(Qt.setFromSpherical(this._spherical),Qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=Qt.length();s=this._clampDistance(o*this._scale);let l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new w(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),s=Qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(ou.origin.copy(this.object.position),ou.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ou.direction))<GS?this.object.lookAt(this.target):(M0.setFromNormalAndCoplanarPoint(this.object.up,this.target),ou.intersectPlane(M0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Fp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fp||this._lastTargetPosition.distanceToSquared(this.target)>Fp?(this.dispatchEvent(y0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Un/60*this.autoRotateSpeed*e:Un/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Qt.setFromMatrixColumn(t,0),Qt.multiplyScalar(-e),this._panOffset.add(Qt)}_panUp(e,t){this.screenSpacePanning===!0?Qt.setFromMatrixColumn(t,1):(Qt.setFromMatrixColumn(t,0),Qt.crossVectors(this.object.up,Qt)),Qt.multiplyScalar(e),this._panOffset.add(Qt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Qt.copy(r).sub(this.target);let a=Qt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top,s=n.width,o=n.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function HS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function VS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function jS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(S0),this.state=_t.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function WS(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Cr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=_t.DOLLY;break;case Cr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}break;case Cr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(Up)}function qS(i){switch(this.state){case _t.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case _t.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case _t.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function XS(i){this.enabled===!1||this.enableZoom===!1||this.state!==_t.NONE||(i.preventDefault(),this.dispatchEvent(Up),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(S0))}function KS(i){this.enabled!==!1&&this._handleKeyDown(i)}function YS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Pr.ROTATE:if(this.enableRotate===!1){this.state=_t.NONE;break}this._handleTouchStartRotate(i),this.state=_t.TOUCH_ROTATE;break;case Pr.PAN:if(this.enablePan===!1){this.state=_t.NONE;break}this._handleTouchStartPan(i),this.state=_t.TOUCH_PAN;break;default:this.state=_t.NONE}break;case 2:switch(this.touches.TWO){case Pr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=_t.TOUCH_DOLLY_PAN;break;case Pr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=_t.TOUCH_DOLLY_ROTATE;break;default:this.state=_t.NONE}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(Up)}function JS(i){switch(this._trackPointer(i),this.state){case _t.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case _t.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case _t.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case _t.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=_t.NONE}}function $S(i){this.enabled!==!1&&i.preventDefault()}function ZS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function QS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var eE=`
varying vec3 vN; varying vec3 vV;
#ifdef GRANO
varying vec3 vP;
#endif
#ifdef JUNTO
attribute vec3 aColor; attribute vec4 aSombra; attribute vec4 aPar;
varying vec3 vColor; varying vec3 vSombra; varying vec4 vPar;
#endif
void main() {
  #ifdef JUNTO
  vColor = aColor; vSombra = aSombra.xyz; vPar = vec4(aPar.x * 2.0, aSombra.w, aPar.y, aPar.z);   // luz, metal, gris, papel
  #endif
  #ifdef GRANO
  vP = position * vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
  #endif
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,tE=`
#ifdef JUNTO
uniform vec3 uSol; uniform float uOpacidad, uAtenuar, uElegida;
varying vec3 vColor; varying vec3 vSombra; varying vec4 vPar;
#define uColor vColor
#define uSombra vSombra
#define uLuz vPar.x
#define uMetal vPar.y
#define uGris vPar.z
#define PAPEL (vPar.w * uPapel)
#define ATENUAR (uAtenuar * (1.0 - uElegida))
#else
uniform vec3 uColor, uSol, uSombra; uniform float uLuz, uMetal, uGris, uOpacidad, uAtenuar;
#define PAPEL uPapel
#define ATENUAR uAtenuar
#endif
varying vec3 vN; varying vec3 vV;
#ifdef GRANO
uniform float uPapel; varying vec3 vP;
float azar(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ruido(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(azar(i), azar(i + vec3(1, 0, 0)), f.x), mix(azar(i + vec3(0, 1, 0)), azar(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(azar(i + vec3(0, 0, 1)), azar(i + vec3(1, 0, 1)), f.x), mix(azar(i + vec3(0, 1, 1)), azar(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
#endif
void main() {
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(vV);
  float l = dot(n, uSol) * 0.5 + 0.5;
  #ifdef GRANO
  if (uMetal < 0.5) {               // orilla de pincel: la luz tiembla antes del escalón (dos tamaños de mancha)
    float tiembla = ruido(vP * 55.0) * 0.65 + ruido(vP * 140.0) * 0.35 - 0.5;
    l += tiembla * (0.06 + 0.16 * PAPEL);
  }
  #endif
  vec3 c;
  if (uMetal > 0.5) {               // metal pintado: casi sin medio tono, brillo blanco dibujado y banda oscura
    float g = uGris;
    vec3 s = vec3(g * 0.30, g * 0.32, g * 0.44), m = vec3(g, g, g * 1.04), h = min(vec3(1.0), vec3(g * 1.6, g * 1.6, g * 1.58));
    c = mix(mix(s, m, smoothstep(0.36, 0.40, l)), h, smoothstep(0.74, 0.78, l));
    float e = max(dot(reflect(-uSol, n), v), 0.0);
    float alto = smoothstep(0.955, 0.965, e), cerca = smoothstep(0.86, 0.875, e);
    c = mix(c, vec3(0.008, 0.008, 0.014), cerca * (1.0 - alto));
    c = mix(c, vec3(1.0), alto);
  } else {                          // toon: sombra de color (más azul), luz cálida
    vec3 s = uColor * uSombra;
    vec3 h = min(uColor * uLuz * vec3(1.03, 1.0, 0.93), vec3(1.0));
    #ifdef GRANO
    c = mix(mix(s, uColor, smoothstep(0.24, 0.33, l)), h, smoothstep(0.61, 0.70, l));     // escalón más suave: pincel, no regla
    #else
    c = mix(mix(s, uColor, smoothstep(0.26, 0.31, l)), h, smoothstep(0.63, 0.68, l));
    #endif
  }
  #ifdef GRANO
  if (PAPEL > 0.0) {               // papel: manchas grandes y suaves + grano fino (se apaga de lejos para que no chispee)
    float fino = clamp(1.6 - length(fwidth(vP)) * 1400.0, 0.0, 1.0);
    float manchas = ruido(vP * 18.0) * 0.6 + ruido(vP * 45.0) * 0.4 - 0.5;
    c *= 1.0 + ((manchas - 0.08) * 0.5 + (ruido(vP * 1400.0) - 0.5) * 0.2 * fino) * PAPEL;   // un poco hacia abajo: en lo claro la luz ya topa en blanco
  }
  #endif
  float rasante = 1.0 - max(dot(n, v), 0.0);                       // luz de borde del lado del sol
  c = mix(c, min(c * 1.25 + vec3(0.08, 0.05, 0.0), vec3(1.0)), smoothstep(0.62, 0.7, rasante) * smoothstep(0.55, 0.65, l) * 0.55);
  // atenuado (modo «Conocer»: todo menos la parte elegida): menos saturación y contraste, sin transparencia
  float gris = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(c, mix(mix(c, vec3(gris), 0.7), vec3(0.42), 0.4), ATENUAR);
  gl_FragColor = vec4(c, uOpacidad);
  #include <colorspace_fragment>
}`,T0=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,w0=`
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;var nE=`
uniform float uTiempo, uOndula;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  vec3 p = position;
  float a = max(p.y, 0.0) * uOndula;                               // más arriba, más se mueve
  p.x += sin(uTiempo * 9.0 + p.y * 160.0) * a * 0.06;
  p.z += cos(uTiempo * 7.0 + p.y * 130.0) * a * 0.05;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vY = p.y;
  gl_Position = projectionMatrix * mv;
}`,iE=`
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`,rE={value:0},Vo={value:new w},kp={value:0},Bp=new Map,QC=new Ue("#fff3c4"),aE=new Ue("#c9c2ae"),sE={led:null};function oE(i){let e=new Ue("#"+i),t={};return e.getHSL(t,On),new Ue().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,On)}var E0=!1;var lE={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function la(i){let e=i.userData||{},t=e.cv_tipo||"toon",n=e.cv_hex||"888888";if(Bp.has(i.name))return Bp.get(i.name);let r;if(t==="flama"||t==="luz")r=new cn({vertexShader:nE,fragmentShader:iE,transparent:!0,depthWrite:!1,blending:Ni,side:Yt,uniforms:{uColor:{value:new Ue("#"+n)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:rE,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new Vt({color:"#"+n}),t==="led"&&(sE.led=r,r.color.copy(aE));else{let a=n==="2B2D33",s=n==="FFF4D6";r=new cn({vertexShader:eE,fragmentShader:tE,uniforms:{uColor:{value:new Ue("#"+n)},uSol:Vo,uSombra:{value:new w(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:kp,...E0?{uPapel:{value:t==="toon"?lE[n]??.2:0}}:{}},...E0?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:Yt})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=n,Bp.set(i.name,r),r}function zi(i,e,t=null){let n=new lt(i.geometry,t||new cn({vertexShader:T0,fragmentShader:w0,side:un,uniforms:{uGrosor:{value:e},uColor:{value:oE(i.material.userData.hex)}}}));return n.raycast=()=>{},t||(n.userData.cvContorno=!0),i.add(n),n}function vs(i="#a8323e"){return new cn({vertexShader:T0,fragmentShader:w0,side:un,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Ue(i)}}})}var cE=[new w(0,1,0),new w(1,.35,0).normalize(),new w(-.3,.4,1).normalize()],uE=["#vistas",".barra","#pasos","#b-sonido"],hE=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],A0=["#pasos"];function R0({camara:i,controles:e,lienzo:t,mallas:n,lejos:r,volver:a,activo:s=()=>!0,libre:o=()=>!0,margen:l=1.25,pegado:c=.028,marco:u=!1,cambio:h=()=>{}}){let p={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function f(){let z=t.getBoundingClientRect();if(!z.width||!z.height)return null;let Y=ze=>{let $e=document.querySelector(ze);if(!$e||$e.hidden||$e.closest("[hidden]"))return null;let Ze=$e.getBoundingClientRect(),Qe=z.left+z.width*.3,pt=z.right-z.width*.3;return Ze.width&&Ze.height&&Ze.right>Qe&&Ze.left<pt&&Ze.bottom>z.top&&Ze.top<z.bottom?Ze:null},ee=z.top+z.height*.5,be=ze=>(ze.top+ze.bottom)/2,oe=ze=>{let $e=0,Ze=z.height;for(let Qe of uE){let pt=A0.includes(Qe);if(pt&&!ze)continue;let Rt=Y(Qe);Rt&&(pt?be(Rt)<ee:Rt.top-z.top<z.height*.5)&&($e=Math.max($e,Rt.bottom-z.top+6))}for(let Qe of hE){let pt=A0.includes(Qe);if(pt&&!ze)continue;let Rt=Y(Qe);Rt&&(pt?be(Rt)>=ee:Rt.bottom-z.top>z.height*.5)&&(Ze=Math.min(Ze,Rt.top-z.top-6))}return{a:$e,b:Ze}},ye=oe(!0);return ye.b-ye.a<z.height*.3&&(ye=oe(!1)),ye.b-ye.a<z.height*.3?{a:0,b:z.height}:ye}function d(){let z=t.clientWidth,Y=t.clientHeight;if(!(!z||!Y)){if(p.a<=.5&&Math.abs(p.b-Y)<=.5)i.clearViewOffset(),i.aspect=z/Y,p.puesto=!1;else{let ee=Math.max(1,p.b-p.a);i.aspect=z/ee,i.setViewOffset(z,ee,0,-p.a,z,Y),p.puesto=!0}p.aspecto=i.aspect,i.updateProjectionMatrix(),h()}}function _(z){if(z-p.t>160){p.t=z;let oe=f();oe&&(p.b||(p.a=oe.a,p.b=oe.b),p.ta=oe.a,p.tb=oe.b)}let Y=(oe,ye)=>Math.abs(oe-ye)<.5,ee=Y(p.a,p.ta)?p.ta:p.a+(p.ta-p.a)*.22,be=Y(p.b,p.tb)?p.tb:p.b+(p.tb-p.b)*.22;(ee!==p.a||be!==p.b||Math.abs(i.aspect-p.aspecto)>1e-6)&&(p.a=ee,p.b=be,d())}function g(){p.a=0,p.b=0,p.t=-1e9,p.puesto&&(i.clearViewOffset(),p.puesto=!1)}let m=new Di,b=new w,v=new w,x=new xt,y={rescates:0,dobles:0,encuadres:0,agarres:0,selecciones:0},M=!1,S=0,P=0,F=-1e9,R=null;e.zoomToCursor=!0,t.addEventListener("pointerdown",z=>{e.enablePan=z.pointerType==="mouse"},{capture:!0});let k=new w(1e9,0,0);function N(){e.maxDistance=Math.max(e.minDistance*2,r()*l)}function L(z,Y,ee){v.subVectors(Y,z);let be=v.length();return m.set(z,v.divideScalar(be)),m.near=0,m.far=be,m.intersectObjects(ee,!1).length}function H(z=n(),Y=i.position){if(!z.length)return!1;for(let ee of cE)if(b.copy(Y).addScaledVector(ee,4),L(b,Y,z)<=L(Y,b,z))return!1;return!0}function q(z=n()){return z.length?(i.getWorldDirection(v),m.set(i.position,v),m.near=0,m.far=c,m.intersectObjects(z,!1).length>0):!1}function X(){let z=n(),Y=new xt,ee=new w,be=new Di,oe={dentro:null,pegada:null};for(let ye of z){if(Y.setFromObject(ye),Y.isEmpty())continue;let ze=Y.max.x-Y.min.x>.03&&Y.max.z-Y.min.z>.03;Y.getCenter(ee),be.set(ee.clone().setY(Y.max.y+.05),new w(0,-1,0));let $e=be.intersectObject(ye,!1)[0];be.set(ee.clone().setY(Y.min.y-.05),new w(0,1,0));let Ze=be.intersectObject(ye,!1)[0];if($e){if(!oe.pegada&&ze&&(oe.pegada={p:[$e.point.x+5e-4,$e.point.y+.012,$e.point.z],t:[$e.point.x,$e.point.y-.2,$e.point.z]}),!oe.dentro&&Ze&&$e.point.y-Ze.point.y>.004){let Qe=$e.point.clone().lerp(Ze.point,.5);H(z,Qe)&&(oe.dentro={p:Qe.toArray(),t:[Qe.x+.1,Qe.y-.08,Qe.z+.08]})}if(oe.dentro&&oe.pegada)break}}return oe}let U=(z,Y)=>!!o({clientX:z,clientY:Y}),W=()=>i.position.distanceTo(e.target);function ue(z){if(u&&_(z),R){xe(z);return}if(z-F>2e3){F=z,x.makeEmpty();for(let ee of n())x.expandByObject(ee);x.isEmpty()||x.expandByScalar(x.getSize(b).length()*.1)}if(x.isEmpty()||e.target.clamp(x.min,x.max),M||!s()||z-S<220||(S=z,k.distanceToSquared(i.position)<1e-10&&!P))return;k.copy(i.position);let Y=n();H(Y)||q(Y)?++P>=2&&(P=0,y.rescates++,a()):P=0}e.addEventListener("start",()=>{M=!0,R=null}),e.addEventListener("end",()=>{M=!1,k.set(1e9,0,0)});let he=new Set,Me=null,J=null;t.addEventListener("pointerdown",z=>{he.add(z.pointerId),Me=he.size===1?{x:z.clientX,y:z.clientY,t:performance.now(),id:z.pointerId}:null,he.size>1&&(J=null)});let de=z=>{he.delete(z.pointerId),Me?.id===z.pointerId&&(Me=null)};t.addEventListener("pointercancel",de),t.addEventListener("pointerup",z=>{let Y=Me;de(z);let ee=performance.now();if(!Y||Y.id!==z.pointerId||ee-Y.t>300||Math.hypot(z.clientX-Y.x,z.clientY-Y.y)>10){J=null;return}let be=z.pointerType==="mouse";if(J&&ee-J.t<380&&Math.hypot(z.clientX-J.x,z.clientY-J.y)<36){if(J=null,!be&&Ce){E();return}if(!be&&Se(z.clientX,z.clientY)){D(z.clientX,z.clientY);return}let oe=be?ie(z.clientX,z.clientY):null;(oe||o(z))&&setTimeout(()=>{s()!==!1&&(oe?Ae(oe):(y.dobles++,a()))},0);return}J={x:z.clientX,y:z.clientY,t:ee}});let ge=20,pe=vs("#2f7fd0"),Te=()=>document.getElementById("b-conocer")?.getAttribute("aria-pressed")==="true",_e=(z,Y)=>document.elementFromPoint(z,Y)===t,Se=(z,Y)=>!Te()&&!U(z,Y),fe=null,Ce=null,re=new Set;function me(z,Y){for(let ee=5;ee<=ge;ee+=5)for(let be=0;be<12;be++){let oe=z+ee*Math.cos(be*Math.PI/6),ye=Y+ee*Math.sin(be*Math.PI/6);if(_e(oe,ye)&&Se(oe,ye))return[oe,ye]}return null}function I(z,Y,ee,be,oe=Y.timeStamp){let ye=new PointerEvent(z,{pointerId:Y.pointerId,pointerType:Y.pointerType,isPrimary:Y.isPrimary,clientX:ee,clientY:be,button:Y.button,buttons:z==="pointerup"||z==="pointercancel"?0:1,pressure:Y.pressure,width:Y.width,height:Y.height,bubbles:!0,cancelable:!0,composed:!0});Object.defineProperty(ye,"timeStamp",{value:oe}),t.dispatchEvent(ye)}let Z=z=>{z.stopImmediatePropagation(),z.cancelable&&z.preventDefault()},T=z=>z.isTrusted&&z.pointerType!=="mouse";function E(){if(Ce){for(let z of Ce.hulls)z.removeFromParent();Ce=null,h()}}function D(z,Y){let ee=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new ae((z-ee.left)/ee.width*2-1,-(Y-ee.top)/ee.height*2+1),i);let be=m.intersectObjects(n(),!1)[0];if(!be)return;E();let oe=O(be.object);Ce={o:oe,malla:be.object,local:be.object.worldToLocal(be.point.clone()),hulls:[]},oe.traverse(ye=>{ye.isMesh&&ye.visible&&ye.material?.visible!==!1&&ye.raycast===lt.prototype.raycast&&Ce.hulls.push(zi(ye,.0018,pe))});for(let ye of Ce.hulls)ye.renderOrder=3;y.selecciones++,h()}function j(){let z=Ce.malla.localToWorld(Ce.local.clone()).project(i),Y=t.getBoundingClientRect();return z.z>1?null:[Y.left+(z.x+1)/2*Y.width,Y.top+(1-z.y)/2*Y.height]}addEventListener("pointerdown",z=>{if(!T(z)||(re.add(z.pointerId),z.target!==t))return;if(re.size>1){if(fe&&!fe.espera&&!fe.movio&&I("pointercancel",fe.ev0,fe.ev0.clientX+fe.dx,fe.ev0.clientY+fe.dy),fe&&(fe.espera||!fe.movio)){let oe=fe;fe=null,I("pointerdown",oe.ev0,oe.ev0.clientX,oe.ev0.clientY)}return}let Y=z.clientX,ee=z.clientY;if(Se(Y,ee))return;let be=me(Y,ee);if(be){Z(z),y.agarres++,fe={ev0:z,dx:be[0]-Y,dy:be[1]-ee,espera:!1},I("pointerdown",z,be[0],be[1]);return}Ce&&(Z(z),fe={ev0:z,dx:0,dy:0,espera:!0})},!0),addEventListener("pointermove",z=>{if(!(!fe||!T(z)||z.pointerId!==fe.ev0.pointerId)){if(Z(z),!fe.movio&&Math.hypot(z.clientX-fe.ev0.clientX,z.clientY-fe.ev0.clientY)>6&&(fe.movio=!0),fe.espera){if(Math.hypot(z.clientX-fe.ev0.clientX,z.clientY-fe.ev0.clientY)<=6)return;let Y=Ce&&j();if(!Y){fe=null;return}fe.espera=!1,fe.dx=Y[0]-fe.ev0.clientX,fe.dy=Y[1]-fe.ev0.clientY,y.agarres++,I("pointerdown",fe.ev0,Y[0],Y[1],z.timeStamp)}I("pointermove",z,z.clientX+fe.dx,z.clientY+fe.dy)}},!0);let B=z=>{if(!T(z)||(re.delete(z.pointerId),!fe||z.pointerId!==fe.ev0.pointerId))return;Z(z);let Y=fe;if(fe=null,Y.espera){z.type==="pointerup"&&E();return}I(z.type,z,z.clientX+Y.dx,z.clientY+Y.dy)};addEventListener("pointerup",B,!0),addEventListener("pointercancel",B,!0);let K=new xt,te=z=>K.setFromObject(z).isEmpty()?0:K.getSize(b).length();function O(z){K.makeEmpty();for(let be of n())K.expandByObject(be);let Y=K.isEmpty()?0:K.getSize(b).length(),ee=z;for(;ee.parent&&!ee.parent.isScene;)ee=ee.parent;if(Y&&te(ee)>Y*.6)for(ee=z;ee.parent&&!ee.parent.isScene&&te(ee.parent)<Y*.3;)ee=ee.parent;return ee}function ie(z,Y){let ee=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new ae((z-ee.left)/ee.width*2-1,-(Y-ee.top)/ee.height*2+1),i);let be=m.intersectObjects(n(),!1)[0];return be?O(be.object):null}function xe(z){let Y=R;Y.inicio==null&&(Y.inicio=z);let ee=Y.dur?Math.min(1,(z-Y.inicio)/Y.dur):1,be=1-Math.pow(1-ee,3);i.position.lerpVectors(Y.p0,Y.p,be),e.target.lerpVectors(Y.t0,Y.t,be),i.lookAt(e.target),ee>=1&&(R=null,zp(e)),h()}function Ae(z){let Y=ke({objetos:[z],margen:.8});if(!Y)return;let ee=Math.max(Y.d,e.minDistance*1.02),be=i.position.clone().sub(e.target).normalize();y.encuadres++,le({p:Y.t.clone().addScaledVector(be,ee),t:Y.t})}function le(z,Y=450){e.dispatchEvent({type:"start"}),e.dispatchEvent({type:"end"}),R={p0:i.position.clone(),t0:e.target.clone(),p:z.p.clone(),t:z.t.clone(),inicio:null,dur:Y},h()}function He(z){let Y=t.getBoundingClientRect(),ee=1/0,be=1/0,oe=-1/0,ye=-1/0;i.updateMatrixWorld();for(let ze of we([z])){Ee.copy(ze).project(i);let $e=Y.left+(Ee.x+1)/2*Y.width,Ze=Y.top+(1-Ee.y)/2*Y.height;ee=Math.min(ee,$e),oe=Math.max(oe,$e),be=Math.min(be,Ze),ye=Math.max(ye,Ze)}return[ee,be,oe,ye]}let ve=new zt,Ee=new w,rt=new xt;function nt(z=[]){let Y=t.getBoundingClientRect(),ee=f()||{a:0,b:Y.height};for(let be of z)for(let oe of document.querySelectorAll(be)){if(oe.hidden||oe.closest("[hidden]"))continue;let ye=oe.getBoundingClientRect();!ye.width||!ye.height||ye.bottom<=Y.top||ye.top>=Y.bottom||((ye.top+ye.bottom)/2<Y.top+Y.height/2?ee.a=Math.max(ee.a,ye.bottom-Y.top+6):ee.b=Math.min(ee.b,ye.top-Y.top-6))}return ee.b-ee.a<Y.height*.3?{a:0,b:Y.height}:ee}let we=z=>{let Y=[];for(let ee of z)if(ee&&(rt.setFromObject(ee),!rt.isEmpty()))for(let be=0;be<8;be++)Y.push(new w(be&1?rt.max.x:rt.min.x,be&2?rt.max.y:rt.min.y,be&4?rt.max.z:rt.min.z));return Y};function ke({objetos:z=n(),dir:Y=null,margen:ee=.92,evitar:be=[]}={}){let oe=we(z);if(!oe.length)return null;let ye=new xt().setFromPoints(oe),ze=ye.getCenter(new w),$e=Y?new w(...Y).normalize():i.position.clone().sub(e.target).normalize(),Ze=t.clientWidth,Qe=t.clientHeight,pt=nt(be),Rt=Math.max(1,pt.b-pt.a);ve.fov=i.fov,ve.aspect=Ze/Rt,ve.near=.005,ve.far=50,ve.updateProjectionMatrix();let G=Xt=>{let Wt=Dt=>(ve.position.copy(Xt).addScaledVector($e,Dt),ve.lookAt(Xt),ve.updateMatrixWorld(),oe.every(Je=>(Ee.copy(Je).project(ve),Ee.z<1&&Math.abs(Ee.x)<=ee&&Math.abs(Ee.y)<=ee))),fn=.02,Mt=20;for(let Dt=0;Dt<36;Dt++){let Je=(fn+Mt)/2;Wt(Je)?Mt=Je:fn=Je}return Wt(Mt),Mt},ce=ze.clone(),Pe=G(ce);for(let Xt=0;Xt<4;Xt++){let Wt=1/0,fn=-1/0,Mt=1/0,Dt=-1/0;for(let Sl of oe)Ee.copy(Sl).project(ve),Wt=Math.min(Wt,Ee.x),fn=Math.max(fn,Ee.x),Mt=Math.min(Mt,Ee.y),Dt=Math.max(Dt,Ee.y);let Je=(Wt+fn)/2,At=(Mt+Dt)/2;if(Math.abs(Je)<.01&&Math.abs(At)<.01)break;let tn=2*Math.tan(Jt.degToRad(ve.fov)/2)*Pe,ii=new w().setFromMatrixColumn(ve.matrixWorld,0),xa=new w().setFromMatrixColumn(ve.matrixWorld,1);ce.addScaledVector(ii,Je*tn*ve.aspect/2).addScaledVector(xa,At*tn/2),Pe=G(ce)}let Ge=u?f()||{a:0,b:Qe}:{a:0,b:Qe},Xn=Math.max(1,Ge.b-Ge.a);if(Math.abs(pt.a-Ge.a)>.5||Math.abs(pt.b-Ge.b)>.5){Pe=Pe*Xn/Rt;let Xt=new w().setFromMatrixColumn(ve.matrixWorld,1),Wt=2*Math.tan(Jt.degToRad(i.fov)/2)*Pe;ce.addScaledVector(Xt,((pt.a+pt.b)/2-(Ge.a+Ge.b)/2)/Xn*Wt)}return Pe*1.02>e.maxDistance&&(e.maxDistance=Pe*1.05),{p:ce.clone().addScaledVector($e,Pe),t:ce,d:Pe}}function Xe({objetos:z=n(),evitar:Y=[],holgura:ee=2}={}){let be=t.getBoundingClientRect(),oe=nt(Y),ye=[];i.updateMatrixWorld();for(let ze of z)if(ze)for(let $e of we([ze])){Ee.copy($e).project(i);let Ze=(Ee.x+1)/2*be.width,Qe=(1-Ee.y)/2*be.height;if(Ee.z>1||Ze<-ee||Ze>be.width+ee||Qe<oe.a-ee||Qe>oe.b+ee){ye.push(ze.name||"(sin nombre)");break}}return ye}return N(),Object.assign(y,{limites:N,revisar:ue,sinMarco:g,dentro:H,pegada:q,posesDePrueba:X,libreEn:U,distancia:W,marco:()=>({a:p.a,b:p.b}),medirMarco:f,verTodo:ke,cortadas:Xe,mallas:n,objetoDe:O,objetoEn:ie,pantallaDe:He,ir:le,viajando:()=>!!R,seleccion:()=>Ce?.o.name??null,soltarSeleccion:E})}function zp(i){let e=i.object,t=e.position.clone(),n=i.target.clone(),r=i.enableDamping;i.enableDamping=!1,i.update(),e.position.copy(t),i.target.copy(n),i.update(),e.lookAt(n),i.enableDamping=r}var n2=new zt;function C0({contenedor:i,camara:e,lienzo:t}){let n=document.createElement("div");n.className="kit-senal",n.hidden=!0,n.setAttribute("aria-hidden","true"),n.innerHTML='<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>',i.appendChild(n);let r=new w,a=[],s=[],o=null,l=null,c=0;function u(_){l=null,cancelAnimationFrame(c),delete n.dataset.viaja,o=_&&_.length?_:null,o||(n.hidden=!0)}function h(_){let g=typeof _=="function"?_():_;if(!g)return null;if(g.getBoundingClientRect){if(g.hidden||g.closest?.("[hidden]"))return null;let m=g.getBoundingClientRect();return m.width||m.height?{x:m.left+m.width/2,y:m.top}:null}return Number.isFinite(g.x)&&Number.isFinite(g.y)?g:null}function p(_,{hacia:g=null,ciclo:m=1700}={}){if(o=null,cancelAnimationFrame(c),l=_?{que:_,hacia:g,ciclo:m,t0:performance.now()}:null,!l){n.hidden=!0,delete n.dataset.viaja;return}n.dataset.viaja=g?"1":"0";let b=()=>{l&&(f(),c=requestAnimationFrame(b))};b()}function f(_=performance.now()){let g=h(l.que),m=l.hacia?h(l.hacia):null;if(!g){n.hidden=!0;return}let b=g.x,v=g.y-6;if(m){let M=(_-l.t0)%l.ciclo/l.ciclo,S=Math.min(1,Math.max(0,(M-.15)/.6)),P=S*S*(3-2*S);b=g.x+(m.x-g.x)*P,v=g.y-6+(m.y-g.y)*P}let x=(n.parentElement||i).getBoundingClientRect(),y=22;b=Math.min(x.right-y,Math.max(x.left+y,b)),v=Math.min(x.bottom-4,Math.max(x.top+50,v)),n.hidden=!1,n.style.left=`${b-x.left}px`,n.style.top=`${v-x.top}px`,n.style.setProperty("--giro","0deg")}function d(){if(l){f();return}if(!o||!e||!t){n.hidden=!0;return}a.length=0;for(let R of o)R.traverse(k=>{var H;let N=k.geometry;if(!N?.attributes?.position)return;N.boundingBox||N.computeBoundingBox();let L=N.boundingBox;if(!L.isEmpty()){k.updateWorldMatrix(!0,!1);for(let q=0;q<8;q++){let X=s[H=a.length]||(s[H]=new w);a.push(X.set(q&1?L.max.x:L.min.x,q&2?L.max.y:L.min.y,q&4?L.max.z:L.min.z).applyMatrix4(k.matrixWorld))}}});if(!a.length){n.hidden=!0;return}let _=t.getBoundingClientRect(),g=(n.parentElement||i).getBoundingClientRect();if(!_.width||!_.height){n.hidden=!0;return}let m=1/0,b=-1/0,v=1/0,x=-1/0,y=0;for(let R of a){if(r.copy(R).project(e),r.z>1){y++;continue}let k=(r.x+1)/2*_.width,N=(1-r.y)/2*_.height;m=Math.min(m,k),b=Math.max(b,k),v=Math.min(v,N),x=Math.max(x,N)}if(y===a.length){n.hidden=!0;return}let M=(m+b)/2,S=Math.max(v-10,(v+x)/2-24),P=0,F=30;if(M<F||M>_.width-F||S<F+26||S>_.height-F){let R=_.width/2,k=_.height/2,N=Math.min(_.width-F,Math.max(F,M)),L=Math.min(_.height-F,Math.max(F+26,S));(N!==M||L!==S+0)&&(P=Math.atan2(S-k,M-R)*180/Math.PI-90),M=N,S=L}n.hidden=!1,n.style.left=`${_.left-g.left+M}px`,n.style.top=`${_.top-g.top+S}px`,n.style.setProperty("--giro",`${P}deg`)}return{apuntar:u,apuntar2D:p,colocar:d,el:n,en2D:()=>!!l}}var dE={girar:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><ellipse class="tenue" cx="120" cy="52" rx="62" ry="20"/><rect class="tenue" x="104" y="20" width="32" height="44" rx="6"/><path d="M52 40c-10 8-10 20 2 28M48 62l6 7 8-5"/><path d="M188 40c10 8 10 20-2 28M192 62l-6 7-8-5"/></svg>',mover:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><circle class="tenue" cx="120" cy="48" r="30"/><path class="tenue" d="M120 18v12M120 66v12M90 48h12M138 48h12"/><path d="M160 20a44 44 0 0 1 0 56M166 68l-7 9-9-6"/><path d="M118 52v-16a5 5 0 0 1 10 0v14l10 3c4 1 6 4 5 8l-3 13h-20l-9-14c-2-4 3-8 7-5z"/></svg>',guia:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><rect class="tenue" x="40" y="14" width="160" height="44" rx="10"/><path class="tenue" d="M56 30h90M56 42h60"/><path d="M120 62v14M112 70l8 9 8-9"/><circle cx="120" cy="88" r="4"/></svg>'};function P0({clave:i,tarjetas:e,pieza:t="una perilla",alCerrar:n}={}){let r=new URLSearchParams(location.search);if(!(r.get("bienvenida")==="1")){if(r.has("captura")||r.get("bienvenida")==="0")return n?.(!1),null;try{if(localStorage.getItem(i))return n?.(!1),null}catch{}}let s=e||[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se mueve con tu mano",texto:`Pon el dedo sobre ${t} y arrástralo: se mueve como en el de verdad.`},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}],o=document.createElement("section");o.className="kit-bienvenida",o.id="bienvenida",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-labelledby","bienvenida-titulo"),o.innerHTML=`<div class="kit-bienvenida-panel"><div id="bienvenida-dibujo"></div><p class="kit-bienvenida-num" id="bienvenida-num"></p>
    <h2 id="bienvenida-titulo"></h2><p class="kit-bienvenida-texto" id="bienvenida-texto"></p>
    <div class="kit-bienvenida-botones"><button type="button" class="boton" id="bienvenida-saltar">Saltar</button>
    <button type="button" class="boton principal" id="bienvenida-sig">Siguiente</button></div></div>`,document.body.appendChild(o);let l=p=>o.querySelector("#"+p),c=0,u=()=>{let p=s[c];l("bienvenida-dibujo").innerHTML=dE[p.dibujo]||"",l("bienvenida-num").textContent=`${c+1} de ${s.length}`,l("bienvenida-titulo").textContent=p.titulo,l("bienvenida-texto").textContent=p.texto,l("bienvenida-sig").textContent=c===s.length-1?"Empezar":"Siguiente",l("bienvenida-saltar").hidden=c===s.length-1},h=p=>{o.remove();try{localStorage.setItem(i,"1")}catch{}n?.(p)};return l("bienvenida-sig").addEventListener("click",()=>{c===s.length-1?h(!0):(c++,u())}),l("bienvenida-saltar").addEventListener("click",()=>h(!1)),o.addEventListener("keydown",p=>{p.key==="Escape"&&h(!1)}),u(),l("bienvenida-sig").focus(),{cerrar:h,el:o}}var L0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),a,s=WebAssembly.instantiate(r,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),v=0;v<m.length;++v){var x=m.charCodeAt(v);b[v]=x>96?x-97:x>64?x-39:x+4}for(var y=0,v=0;v<m.length;++v)b[y++]=b[v]<60?n[b[v]]:(b[v]-60)*64+b[++v];return b.buffer.slice(0,y)}function l(m,b,v,x,y,M,S){var P=m.exports.sbrk,F=x+3&-4,R=P(F*y),k=P(M.length),N=new Uint8Array(m.exports.memory.buffer);N.set(M,k);var L=b(R,x,y,k,M.length);if(L==0&&S&&S(R,F,y),v.set(N.subarray(R,R+x*y)),P(R-P(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],p=0;function f(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(v){var x=v.data;b.pending-=x.count,b.requests[x.id][x.action](x.value),delete b.requests[x.id]},b}function d(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),v=new Blob([b],{type:"text/javascript"}),x=URL.createObjectURL(v),y=h.length;y<m;++y)h[y]=f(x);for(var y=m;y<h.length;++y)h[y].object.postMessage({});h.length=m,URL.revokeObjectURL(x)}function _(m,b,v,x,y){for(var M=h[0],S=1;S<h.length;++S)h[S].pending<M.pending&&(M=h[S]);return new Promise(function(P,F){var R=new Uint8Array(v),k=++p;M.pending+=m,M.requests[k]={resolve:P,reject:F},M.object.postMessage({id:k,count:m,size:b,source:R,mode:x,filter:y},[R.buffer])})}function g(m){var b=m.data;self.ready.then(function(v){if(!b.id)return self.close();try{var x=new Uint8Array(b.count*b.size);l(v,v.exports[b.mode],x,b.count,b.size,b.source,v.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(y){self.postMessage({id:b.id,count:b.count,action:"reject",value:y})}})}return{ready:s,supported:!0,useWorkers:function(m){d(m)},decodeVertexBuffer:function(m,b,v,x,y){l(a,a.exports.meshopt_decodeVertexBuffer,m,b,v,x,a.exports[c[y]])},decodeIndexBuffer:function(m,b,v,x){l(a,a.exports.meshopt_decodeIndexBuffer,m,b,v,x)},decodeIndexSequence:function(m,b,v,x){l(a,a.exports.meshopt_decodeIndexSequence,m,b,v,x)},decodeGltfBuffer:function(m,b,v,x,y,M){l(a,a.exports[u[y]],m,b,v,x,a.exports[c[M]])},decodeGltfBufferAsync:function(m,b,v,x,y){return h.length>0?_(m,b,v,u[x],c[y]):s.then(function(){var M=new Uint8Array(m*b);return l(a,a.exports[u[x]],M,m,b,v,a.exports[c[y]]),M})}}})();var Ne=null,Qn=null,qo=null,Xp=null,jo=null,Rn=!1,pE=!1,F0="codice-volumen",Or=(()=>{try{let i=parseFloat(localStorage.getItem(F0));return i>=0&&i<=1?i:.6}catch{return .6}})(),U0=()=>Or,B0=i=>i*i*1.1;function fE(i){Or=Math.min(1,Math.max(0,i));try{localStorage.setItem(F0,String(Or))}catch{}qo&&qo.gain.setTargetAtTime(B0(Or),Ne.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(Or*100)&&(e.value=Math.round(Or*100))}var uu=()=>Rn;function k0(){if(!Ne){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Ne=new i,Qn=Ne.createGain(),Qn.gain.value=0;let e=Ne.createBiquadFilter(),t=Ne.createBiquadFilter(),n=Ne.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,qo=Ne.createGain(),qo.gain.value=B0(Or),Qn.connect(e).connect(t).connect(n).connect(qo).connect(Ne.destination);let r=Ne.sampleRate,a=Ne.createBuffer(1,r,r),s=a.getChannelData(0);for(let o=0;o<r;o++)s[o]=Math.random()*2-1;Xp=a}Rn=!Rn,Rn&&(Ne.resume?.(),EE()),Qn.gain.setTargetAtTime(Rn?1:0,Ne.currentTime,.015),RE();for(let i of Object.keys(ys))Yp(i);return Rn}var z0=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),mE=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],Ms={},ys={},Ko={},gE=.2;function _E(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,gE/n):1}var G0={},Wo={};function bE(i){let e=i.getChannelData(0),t=i.sampleRate,n=Math.max(1,Math.round(t*.005)),r=Math.floor(e.length/n),a=new Float32Array(r),s=0;for(let p=0;p<r;p++){let f=0;for(let d=p*n;d<(p+1)*n;d++)f+=e[d]*e[d];a[p]=Math.sqrt(f/n),s=Math.max(s,a[p])}let o=s*.02,l=18,c=[],u=-1,h=0;for(let p=0;p<=r;p++)if(p<r&&a[p]>o)u<0&&(u=p),h=0;else if(u>=0&&(++h>=l||p===r)){let d=p-h+1;(d-u)*.005>=.012&&c.push([Math.max(0,u-1)*.005,(d-u+3)*.005]),u=-1,h=0}return c.length>1?c:null}function vE(i){let e=G0[i];if(!e)return null;let t=Math.floor(Math.random()*(e.length-1));return t>=(Wo[i]??-1)&&Wo[i]!==void 0&&t++,Wo[i]=t%e.length,e[Wo[i]]}var xE=new URL("../",new URL("../../kit/sonido.js",import.meta.url).href),yE="codice-sonidos-elegidos",H0={},ME=i=>i.includes("/")?new URL(i+".mp3",xE):new URL(i+".mp3",z0),hu=i=>H0[i]||Yo[i]?.archivo;function SE(){let i={};try{i=JSON.parse(localStorage.getItem(yE)||"{}")||{}}catch{}return fetch(new URL("elecciones.json",z0)).then(e=>e.ok?e.json():{}).catch(()=>({})).then(e=>{H0={...e.elecciones||{},...i}})}var Vp=!1,V0=null;function jp(i){return!i||Ms[i]||Gp[i]?Gp[i]:Gp[i]=fetch(ME(i)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Ne.decodeAudioData(e,t,n))).then(e=>{Ms[i]=e,Ko[i]=_E(e);let t=bE(e);t&&(G0[i]=t),(window.__sonidosReales||(window.__sonidosReales=[])).push(i);for(let n of Object.keys(ys))Yp(n)}).catch(()=>{})}var Gp={};function EE(){if(!(Vp||!Ne)){Vp=!0;for(let i of mE)jp(i);(V0=SE()).then(()=>{for(let i of Object.keys(Yo))jp(hu(i))})}}var Yo={};function j0(i,e){for(let[t,n]of Object.entries(e))Yo[`${i}/${t}`]={gan:.7,cada:70,varia:.06,...n},Vp&&Ne&&(V0||Promise.resolve()).then(()=>jp(hu(`${i}/${t}`)))}var I0=1;function ha(i,e=1){let t=Yo[i];if(!t)return;if(t.continuo){da(i,e);return}if(!An(i,t.cada))return;hn(i);let n=Math.min(1,Math.max(0,e)),r=1-t.varia/2+Math.random()*t.varia;t.varia&&Math.abs(r-I0)<t.varia*.15&&(r+=(r<1?1:-1)*t.varia*.3),I0=r,!Gi(hu(i),{gan:t.gan*(.45+.55*n)*(t.varia?.88+Math.random()*.24:1),tono:r,toma:!0})&&t.respaldo&&jn[t.respaldo]&&(Wp[t.respaldo]=-1e9,jn[t.respaldo](n))}var Xo={},Hp={},cu=0;function TE(i){if(Hp[i])return Hp[i];let e=Ms[i];if(!e||e.duration<.6)return null;let t=e.sampleRate,n=e.getChannelData(0),r=Math.round(t*.06),a=n.length-2*r,s=Math.min(Math.round(t*.25),a>>2),o=a-s,l=Ne.createBuffer(1,o,t),c=l.getChannelData(0);for(let u=0;u<o;u++)c[u]=n[r+u];for(let u=0;u<s;u++){let h=u/s;c[u]=n[r+u]*Math.sin(h*Math.PI/2)+n[r+o+u]*Math.cos(h*Math.PI/2)}return Hp[i]=l}function da(i,e=.5){let t=Yo[i];if(!t||!Rn||!Ne||Ne.state==="closed")return;let n=Math.min(1,Math.max(0,e)),r=Ne.currentTime,a=Xo[i];if(!a){let s=hu(i),o=TE(s),l=Ne.createBufferSource(),c=Ne.createGain();if(l.loop=!0,o)l.buffer=o,l.connect(c),a={f:l,g:c,real:!0,k:Ko[s]||1};else{let u=Ne.createBiquadFilter();l.buffer=Xp,u.type="bandpass",u.frequency.value=t.tono||900,u.Q.value=1.1,l.connect(u).connect(c),a={f:l,g:c,real:!1,k:.35}}c.gain.setValueAtTime(1e-4,r),c.connect(Qn),l.start(r,Math.random()*(a.real?l.buffer.duration*.9:.5)),Xo[i]=a,hn("roce:"+i)}a.t=performance.now(),a.v=n,a.g.gain.setTargetAtTime(t.gan*a.k*(.12+.88*Math.pow(n,.7)),r,.04),a.f.playbackRate.setTargetAtTime(.78+.5*n,r,.06),cu||(cu=setInterval(wE,50))}function wE(){let i=performance.now();for(let[e,t]of Object.entries(Xo)){let n=i-t.t;if(n>110&&!t.baja?(t.baja=!0,t.g.gain.setTargetAtTime(1e-4,Ne.currentTime,.05)):n<=110&&(t.baja=!1),n>600||!Rn){try{t.f.stop()}catch{}t.g.disconnect(),delete Xo[e]}}Object.keys(Xo).length||(clearInterval(cu),cu=0)}var D0={};function Kp(i,e,t){let n=performance.now(),r=Math.min(.12,Math.max(.008,(n-(D0[i]??n-16))/1e3));D0[i]=n,e&&da(i,Math.abs(e)/r/t)}function Gi(i,{gan:e=1,tono:t=1,desde:n=0,dur:r=0,cuando:a=0,toma:s=!1}={}){let o=Ms[i];if(!o)return!1;if(Fr>=q0)return!0;e*=Ko[i]||1;let l=Ne.currentTime+a,c=Ne.createBufferSource(),u=Ne.createGain();c.buffer=o,c.playbackRate.value=t,Fr++,c.onended=()=>{Fr--};let h=s?vE(i):null;if(h){let p=h[1]/t;return u.gain.setValueAtTime(e,l),u.gain.setValueAtTime(e,l+Math.max(0,p-.012)),u.gain.linearRampToValueAtTime(1e-4,l+p),c.connect(u).connect(Qn),c.start(l,h[0],h[1]+.01),(window.__tomas||(window.__tomas=[])).push(`${i}#${Wo[i]}`),!0}return r?(u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(e,l+.04),u.gain.setValueAtTime(e,l+r-.08),u.gain.linearRampToValueAtTime(1e-4,l+r)):u.gain.value=e,c.connect(u).connect(Qn),r?c.start(l,n,r+.02):c.start(l,n),!0}function W0(i,e,t=1){let n=ys[i]||(ys[i]={on:!1,vol:1,nodo:null});n.on===!!e&&n.vol===t||(n.on=!!e,n.vol=t,Yp(i))}function Yp(i){let e=ys[i];if(!e||!Ne)return;let t=Rn&&e.on&&Ms[i];if(t&&!e.nodo){let n=Ne.createBufferSource(),r=Ne.createGain(),a=Ms[i];n.buffer=a,n.loop=!0,n.loopStart=.15,n.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,Ne.currentTime),r.gain.setTargetAtTime(e.vol*.6*(Ko[i]||1),Ne.currentTime,.12),n.connect(r).connect(Qn),n.start(0,.15),e.nodo={f:n,g:r},hn("bucle:"+i)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(Ko[i]||1),Ne.currentTime,.12);else if(!t&&e.nodo){let{f:n,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,Ne.currentTime,.08),n.stop(Ne.currentTime+.5)}}function hn(i){(window.__sonidos||(window.__sonidos=[])).push(i)}var q0=8,Wp={},Fr=0;function AE(i,e){let t=performance.now();return t-(Wp[i]??-1e9)<e?!1:(Wp[i]=t,!0)}function vn(i,{f:e=2e3,q:t=3,dur:n=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=Ne.createBufferSource(),o=Ne.createBiquadFilter(),l=Ne.createGain();s.buffer=Xp,o.type=a,o.frequency.value=e,o.Q.value=t,l.gain.setValueAtTime(r,i),l.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(o).connect(l).connect(Qn),Fr++,s.onended=()=>{Fr--},s.start(i,Math.random()*.5,n+.02)}function ca(i,{f:e=800,dur:t=.06,gan:n=.2,forma:r="sine"}={}){let a=Ne.createOscillator(),s=Ne.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(n,i),s.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(s).connect(Qn),Fr++,a.onended=()=>{Fr--},a.start(i),a.stop(i+t+.02)}var An=(i,e=90)=>Rn&&Ne&&Ne.state!=="closed"&&Fr<q0&&AE(i,e),jn={revolver(){if(!An("revolver",150)||(hn("revolver"),Gi("clic",{gan:.8,tono:.8})))return;let i=Ne.currentTime;vn(i,{f:2600,q:5,dur:.025,gan:.55}),ca(i,{f:950,dur:.045,gan:.18,forma:"triangle"}),vn(i+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(i=.5){if(!An("trinquete",45)||(hn("trinquete"),Gi("perilla",{gan:.2+.25*Math.min(1,i),tono:.92+Math.random()*.16})))return;let e=Ne.currentTime;vn(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,i)})},interruptor(){if(!An("interruptor",90)||(hn("interruptor"),Gi("interruptor",{gan:.8})))return;let i=Ne.currentTime;vn(i,{f:1800,q:2,dur:.02,gan:.5}),ca(i,{f:180,dur:.05,gan:.25}),vn(i+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!An("pinza",120)||(hn("pinza"),Gi("clic",{gan:.6,tono:1.15})))return;let i=Ne.currentTime;vn(i,{f:3e3,q:4,dur:.02,gan:.5}),ca(i,{f:1250,dur:.07,gan:.12,forma:"triangle"}),vn(i+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!An("vidrio",200)||(hn("vidrio"),Gi("vidrio",{gan:.6})))return;let i=Ne.currentTime;vn(i,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,n]of[[2390,.06,.35],[3710,.035,.25]])ca(i+.003,{f:e,dur:n,gan:t});vn(i+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!An("crujido",500))return;hn("crujido");let i=Ne.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;vn(i+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}ca(i,{f:2400,dur:.18,gan:.03})},pesa(){if(!An("pesa",90)||(hn("pesa"),Gi("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let i=Ne.currentTime;vn(i,{f:1500,q:4,dur:.018,gan:.45}),ca(i,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(i=.6){if(!An("tope",120))return;hn("tope");let e=Ne.currentTime;vn(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,i),tipo:"lowpass"}),ca(e,{f:140,dur:.07,gan:.2*Math.min(1,i)})},gota(i=.5){if(!An("gota",70))return;hn("gota");let e=Ne.currentTime,t=Ne.createOscillator(),n=Ne.createGain(),r=900+900*i;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.18,e+.005),n.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(n).connect(Qn),t.start(e),t.stop(e+.09)},verter(i=.5){if(!An("verter",100)||(hn("verter"),Gi("agua",{gan:.25+.35*Math.min(1,i),desde:.3+Math.random()*1.6,dur:.32})))return;let e=Ne.currentTime,t=Math.min(1,i);vn(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!An("hervor",250))return;hn("hervor");let i=Ne.currentTime;for(let e=0;e<3;e++)vn(i+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(An("servir",1200)&&(hn("servir"),!Gi("agua",{gan:.6,desde:.25,dur:1.4})))for(let i=0;i<6;i++)vn(Ne.currentTime+i*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!An("vertido",400))return;hn("vertido");let i=Ne.currentTime;vn(i,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function RE(){if(!Ne)return;let i=Rn&&pE;if(i&&!jo){let e=Ne.createOscillator(),t=Ne.createOscillator(),n=Ne.createBiquadFilter(),r=Ne.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,n.type="lowpass",n.frequency.value=420,r.gain.setValueAtTime(0,Ne.currentTime),r.gain.linearRampToValueAtTime(.012,Ne.currentTime+.3),e.connect(n),t.connect(n),n.connect(r).connect(Qn),e.start(),t.start(),jo={o:e,o2:t,g:r},hn("zumbido")}else if(!i&&jo){let e=jo,t=Ne.currentTime;jo=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function dn(i=10){(window.__vibraciones||(window.__vibraciones=[])).push(i);try{navigator.vibrate?.(i)}catch{}}var xs=!1,N0=0;function ua(i){xs=i,clearTimeout(N0),i&&(N0=setTimeout(()=>ua(!1),6e3)),qp()}function qp(){let i=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!i||!e)return;let t=Rn&&xs&&!i.hidden;if(e.hidden=!t,!t)return;let n=i.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,n.right-r)))}px`}function O0(){let i=document.getElementById("b-sonido");if(!i||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),n=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",n.type="range",n.id="volumen",n.min="0",n.max="100",n.step="5",n.value=String(Math.round(Or*100)),n.setAttribute("aria-label","Volumen del sonido"),n.addEventListener("input",()=>{fE(+n.value/100),ua(!0)}),n.addEventListener("change",()=>{An("prueba-volumen",250)&&Gi("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>i.click()),e.append(t,n,r),i.after(e),i.addEventListener("click",a=>{if(Rn&&!xs){a.stopImmediatePropagation(),a.preventDefault(),ua(!0);return}if(Rn&&xs){ua(!1);return}setTimeout(()=>ua(Rn),0)},!0),addEventListener("pointerdown",a=>{xs&&!e.contains(a.target)&&!i.contains(a.target)&&ua(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&xs&&ua(!1)}),new MutationObserver(qp).observe(i,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",qp)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",O0):O0());var CE=new URL("./",new URL("../../sonidos-piezas/sonidos.js",import.meta.url).href),PE=.2,Wn=null,Jo=null,X0=new Set,$p=new Set,Jp={},Y0={},K0={},LE=i=>i*i*1.1;function IE(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,PE/n):1}function DE(){for(let i of $p)X0.has(i)||(X0.add(i),fetch(new URL(i+".mp3",CE)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Wn.decodeAudioData(e,t,n))).then(e=>{Jp[i]=e,Y0[i]=IE(e),(window.__sonidosPiezas||(window.__sonidosPiezas=[])).push(i)}).catch(()=>{}))}function J0(){if(!uu())return!1;if(!Wn){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Wn=new i;let e=Wn.createBiquadFilter(),t=Wn.createBiquadFilter(),n=Wn.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,Jo=Wn.createGain(),e.connect(t).connect(n).connect(Jo).connect(Wn.destination),Jo.entrada=e}return Wn.state==="suspended"&&Wn.resume?.(),Jo.gain.setTargetAtTime(LE(U0()),Wn.currentTime,.03),DE(),!0}function $0(i){for(let t of i)$p.add(t);let e=()=>{J0()&&removeEventListener("pointerdown",e,!0)};addEventListener("pointerdown",e,!0)}function Zp(i,{gan:e=1,tono:t=1,ms:n=120}={}){let r=performance.now();if(r-(K0[i]??-1e9)<n||(K0[i]=r,(window.__sonidos||(window.__sonidos=[])).push("pieza:"+i),$p.add(i),!J0()||!Jp[i]))return;let a=Wn.createBufferSource(),s=Wn.createGain();a.buffer=Jp[i],a.playbackRate.value=t,s.gain.value=e*(Y0[i]||1),a.connect(s).connect(Jo.entrada),a.start()}var Z0={abs:Math.abs,min:Math.min,max:Math.max,piso:(i,e=1)=>Math.floor(i/e+1e-9)*e,limitar:(i,e,t)=>Math.min(t,Math.max(e,i))},NE=new Set(["y","o","no"]),Q0="A-Za-z_áéíóúñÁÉÍÓÚÑ",Qp=`\\w${Q0.slice(7)}`,OE=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${Qp}])|(?![${Qp}.]))|([${Q0}\\d][${Qp}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`,"y");function FE(i){let e=[],t=OE,n,r=0;for(i=i.trim();r<i.length;){if(t.lastIndex=r,n=t.exec(i),!n||n[0].length===0)return null;for(n[1]!==void 0?e.push({n:+n[1]}):n[2]!==void 0?e.push(NE.has(n[2])?{p:n[2]}:{id:n[2]}):e.push({op:n[3]==="−"?"-":n[3]==="×"?"*":n[3]}),r=t.lastIndex;r<i.length&&/\s/.test(i[r]);)r++}return e}function Ss(i){if(typeof i!="string")return null;let e=FE(i);if(!e||!e.length)return null;let t=0,n=!1,r=()=>e[t],a=(g,m)=>e[t]&&e[t][g]===m;function s(){let g=o();for(;a("p","o");){t++;let m=o(),b=g;g=v=>b(v)||m(v)}return g}function o(){let g=l();for(;a("p","y");){t++;let m=l(),b=g;g=v=>b(v)&&m(v)}return g}function l(){let g=c();if(!a("id","durante"))return g;t++;let m=e[t++],b=m?.id&&/^(\d+(?:\.\d+)?)s$/.exec(m.id);if(b)m={n:+b[1]};else{if(!m||m.n===void 0||!a("id","s"))throw 0;t++}n=!0;let v=null;return x=>{let y=x.__t??globalThis.performance.now();return g(x)?(v??(v=y),y-v>=m.n*1e3):(v=null,!1)}}function c(){if(a("p","no")){t++;let g=c();return m=>!g(m)}return u()}function u(){let g=p(),m=r();if(a("id","entre")){t++;let b=p();if(!a("p","y"))throw 0;t++;let v=p();return x=>{let y=g(x);return y>=b(x)-1e-9&&y<=v(x)+1e-9}}if(m&&["==","!=","<",">","<=",">="].includes(m.op)){t++;let b=p(),v=m.op,x=h();if(x&&(v==="=="||v==="!="))return v==="=="?M=>Math.abs(g(M)-b(M))<=x(M)+1e-9:M=>Math.abs(g(M)-b(M))>x(M)+1e-9;if(x)throw 0;let y=(M,S)=>typeof M=="number"&&typeof S=="number"?Math.abs(M-S)<1e-9:M===S;return{"==":M=>y(g(M),b(M)),"!=":M=>!y(g(M),b(M)),"<":M=>g(M)<b(M)-1e-9,">":M=>g(M)>b(M)+1e-9,"<=":M=>g(M)<=b(M)+1e-9,">=":M=>g(M)>=b(M)-1e-9}[v]}return g}function h(){if(a("op","±"))return t++,p();if(a("op","(")&&e[t+1]?.op==="±"){t+=2;let g=p();if(!a("op",")"))throw 0;return t++,g}return null}function p(){let g=f();for(;a("op","+")||a("op","-");){let m=e[t++].op,b=f(),v=g;g=m==="+"?x=>v(x)+b(x):x=>v(x)-b(x)}return g}function f(){let g=d();for(;a("op","*")||a("op","/");){let m=e[t++].op,b=d(),v=g;g=m==="*"?x=>v(x)*b(x):x=>v(x)/b(x)}return g}function d(){if(a("op","-")){t++;let g=d();return m=>-g(m)}return _()}function _(){let g=e[t++];if(!g)throw 0;if(g.n!==void 0)return()=>g.n;if(g.op==="("){let m=s();if(!a("op",")"))throw 0;return t++,m}if(g.id!==void 0){if(a("op","(")&&Z0[g.id]){let b=Z0[g.id];t++;let v=[];if(!a("op",")"))for(v.push(s());a("op",",");)t++,v.push(s());if(!a("op",")"))throw 0;return t++,x=>b(...v.map(y=>y(x)))}let m=g.id;return m==="verdadero"||m==="true"?()=>!0:m==="falso"||m==="false"?()=>!1:m==="null"||m==="nulo"?()=>null:b=>m in b?b[m]:m}throw 0}try{let g=s();return t!==e.length?null:(g.durante=n,g)}catch{return null}}var ef=["secundaria","prepa","examen"],UE=["id","nombre","modelo","variables","partes","controles","guia","cuidado","errores","resultado","prueba"];async function t_(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`No se pudo leer ${i} (${t.status})`);return zE(await t.json(),e)}function e_(i){let e=i.split(/[.:;]/)[0].trim().split(/\s+/);return e.length>5?`${e.slice(0,5).join(" ")}…`:e.join(" ")}var BE=(i="")=>/±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(i)?.[1]||"";function kE(){let i=typeof location<"u"?new URLSearchParams(location.search).get("nivel"):null;return ef.includes(i)?i:"secundaria"}function zE(i,{hechos:e={},formulas:t={},cuando:n={},nivel:r=kE()}={}){let a=UE.filter(S=>!(S in i)),s=[],o=ef.indexOf(r),l=S=>ef.indexOf(S.nivel||"secundaria")<=o,c=Object.fromEntries((i.variables||[]).map(S=>[S.id,S.inicial])),u=(i.derivadas||[]).map(S=>{let P=t[S.id]||Ss(S.formula);return!P&&S.la_calcula!=="pagina"&&s.push(`derivada ${S.id}: ${S.formula}`),[S.id,P]});function h(S){let P={...S};for(let[F,R]of u)R&&(P[F]=R(P));return P}let p=(S,P,F,R)=>{if(F)return F;let k=Ss(P);if(!k)return s.push(`${R} ${S}: ${P}`),null;let N=L=>!!k(h(L));return N.durante=k.durante,N},f=Object.fromEntries((i.controles||[]).map(S=>[S.nodo,S.id])),d=(S,P,F)=>{let R=S.id||`${F}${P+1}`,k=p(R,S.se_cumple,e[R],"paso"),N=(S.textos||[]).map((X,U)=>({f:p(`${R}.textos${U+1}`,X.si,null,"texto"),texto:X.texto})).filter(X=>X.f),L=S.pide_respuesta,H=typeof L=="object"&&L?L:{},q=L?{variable:H.variable||"respuesta",unidad:H.unidad??BE(S.se_cumple),etiqueta:H.etiqueta||S.titulo||e_(S.texto),opciones:H.opciones||S.opciones||null,boton:H.boton||null}:null;return{id:R,titulo:S.titulo||e_(S.texto),corto:S.corto,apunta:S.apunta||null,texto:N.length?X=>N.find(U=>U.f(X))?.texto??S.texto:S.texto,control:S.control||(S.apunta?f[S.apunta]||S.apunta:null),hecho:k||(()=>!1),manual:!k,cadaCuadro:!!k?.durante,pide:q}},_=(i.errores||[]).map(S=>({...S,cuenta:S.cuenta_como_error!==!1,f:S.en_esta_pagina===!1?null:p(S.id,S.cuando,n[S.id],"error")})),g=(i.prueba?.retos||[]).filter(l).map(S=>({...S,arranque:S.arranque||{},condiciones:(S.condiciones||[]).map((P,F)=>{let R=typeof P=="string",k=R?P:P.texto,N=!R&&P.se_cumple?p(`${S.id}.${F+1}`,P.se_cumple,null,"reto"):null;return{...R?{}:P,texto:k,f:N,manual:!N}})})),m=(i.guia||[]).map((S,P)=>d(S,P,"paso")),b={antes:(i.cuidado?.antes||[]).map((S,P)=>d(S,P,"antes")),despues:(i.cuidado?.despues||[]).map((S,P)=>d(S,P,"despues")),seguridad:i.cuidado?.seguridad||[]},v=Object.fromEntries([...b.antes,...m,...b.despues].map(S=>[S.id,S])),x=i.orden_guiame||null;for(let S of x||[])v[S]||a.push(`orden_guiame: ${S}`);let{nota:y,...M}=i.arranque_guia||{};return{datos:i,faltan:a,sinEntender:s,id:i.id,nombre:i.nombre,corto:i.nombre_corto||i.nombre,inicial:c,derivar:h,fichas:Object.fromEntries((i.partes||[]).map(S=>[S.nodo,[S.nombre,S.para_que,S.como,S.error]])),orden:(i.partes||[]).map(S=>S.nodo),alias:Object.fromEntries((i.partes||[]).flatMap(S=>(S.otros_nodos||[]).map(P=>[P,S.nodo]))),controles:i.controles||[],controlDe:f,pasos:m,cuidado:b,guiame:x?x.filter(S=>v[S]).map(S=>v[S]):m,arranqueGuia:M,errores:_,resumenErrores:_.filter(S=>S.cuenta).map(S=>[S.id,S.etiqueta||S.id]),preguntas:(i.prueba?.preguntas||[]).filter(l).map(S=>[S.pregunta,S.opciones,S.correcta,S.porque]),retos:g,resultado:i.resultado||{},niveles:i.niveles||{}}}var ei=i=>document.getElementById(i),nf=()=>innerWidth<600,Ur=i=>!!i&&!i.hidden&&i.getClientRects().length>0,$o={guia:0,conocer:0,avisos:0},du=()=>{let i=ei("pasos");return Ur(i)&&!i.classList.contains("minimizada")},pu=()=>Ur(ei("conocer-banda"))||ei("b-conocer")?.getAttribute("aria-pressed")==="true";function n_(){let i=ei("pasos");!nf()||!du()||!ei("pasos-pastilla")||(i.classList.add("minimizada"),$o.guia++)}function GE(){if(!nf()||!pu())return;let i=ei("b-conocer");i?.getAttribute("aria-pressed")==="true"?(i.click(),$o.conocer++):Ur(ei("ficha"))&&(ei("ficha").hidden=!0,$o.conocer++)}var HE="button, summary, input, select, output, [role=status], [role=slider], [role=toolbar], .lectura, .estado, .barra-estado";function tf(i){if(!nf()||!Ur(i)||i.closest(".portada, dialog, .cajon"))return;let e=i.offsetParent;if(!e)return;i.style.top="";let t=e.getBoundingClientRect(),n=i.getBoundingClientRect(),r=[...e.querySelectorAll(HE)].filter(o=>!i.contains(o)&&!o.closest(".aviso")&&Ur(o)&&!o.closest("[hidden]")).map(o=>o.getBoundingClientRect()).filter(o=>o.width>0&&o.height>0&&o.right>n.left&&o.left<n.right),a=o=>r.some(l=>l.bottom>o-4&&l.top<o+n.height+4);if(!a(n.top))return;let s=t.bottom-n.height-8;for(let o=8;o<=t.height;o+=8)for(let l of[n.top+o,n.top-o])if(!(l<t.top+4||l>s||a(l))){i.style.top=`${Math.round(l-t.top)}px`,$o.avisos++;return}}var i_=!1;function VE(){if(i_||typeof document>"u"||/[?&]paneles=no\b/.test(location.search))return;i_=!0,window.__paneles=$o,document.addEventListener("scroll",e=>{let t=e.target;if(!t||!t.classList||!t.classList.contains("cajon-panel"))return;let n=t.querySelector(":scope > .cerrar");n&&(n.style.top=`${t.scrollTop+12}px`)},!0);let i=()=>{let e=ei("pasos"),t=ei("conocer-banda"),n=ei("ficha"),r={guia:du(),conocer:pu(),ficha:Ur(n)},a=()=>{let l={guia:du(),conocer:pu(),ficha:Ur(n)};l.guia&&!r.guia?GE():(l.conocer&&!r.conocer||l.ficha&&!r.ficha||l.guia&&(l.conocer||l.ficha))&&n_(),r={guia:du(),conocer:pu(),ficha:Ur(n)}},s=new MutationObserver(a);for(let l of[e,t,n,ei("b-conocer")])l&&s.observe(l,{attributes:!0,attributeFilter:["hidden","class","aria-pressed"]});let o=l=>{l.__paneles||(l.__paneles=!0,new MutationObserver(()=>tf(l)).observe(l,{attributes:!0,attributeFilter:["hidden"],childList:!0,characterData:!0,subtree:!0}),tf(l))};document.querySelectorAll(".aviso").forEach(o),new MutationObserver(l=>{for(let c of l)for(let u of c.addedNodes)u.nodeType===1&&(u.matches?.(".aviso")&&o(u),u.querySelectorAll?.(".aviso").forEach(o))}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("resize",()=>{a(),document.querySelectorAll(".aviso").forEach(tf)}),a()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}VE();var jE=(i,e,t)=>i.x0<e.x1+t&&i.x1>e.x0-t&&i.y0<e.y1+t&&i.y1>e.y0-t;function r_(i,{zona:e,primero:t=[],sep:n=4,margen:r=3,lugares:a=null}={}){let s=e||{x0:-1/0,y0:-1/0,x1:1/0,y1:1/0},o=d=>t.includes(d.id),l=[...i].sort((d,_)=>o(_)-o(d)||d.x-_.x||d.y-_.y),c=d=>[d.y+n,d.y-n-d.h,d.y+n+d.h+2,d.y-n-2*d.h-2].map(_=>({x:d.x-d.w/2,y:_})),u=d=>(a||c)(d).map((_,g)=>{let m=Math.min(Math.max(_.x,s.x0),Math.max(s.x0,s.x1-d.w));return{x:m,y:_.y,lugar:g,x0:m,y0:_.y,x1:m+d.w,y1:_.y+d.h}}),h=[],p={},f=!1;for(let d of l){let _=u(d),g=_.filter(b=>b.y0>=s.y0&&b.y1<=s.y1),m=(g.length?g:_).find(b=>h.every(v=>!jE(b,v,r)));if(m)h.push(m),p[d.id]={x:m.x,y:m.y,lugar:m.lugar};else if(o(d)){let b=g[0]||_[0];h.push(b),p[d.id]={x:b.x,y:b.y,lugar:b.lugar},f=!0}else p[d.id]=null,f=!0}if(f)for(let d of i)o(d)||(p[d.id]=null);return p}var a_=!1;function WE({cada:i=120}={}){if(a_||typeof document>"u"||/[?&]rotulos=no\b/.test(location.search))return;a_=!0;let e=document.createElement("style");e.textContent=".rotulo.kit-encimado { visibility: hidden !important; }",document.head.append(e);let t=null,n=0;addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,t:performance.now()}},!0);let r=window.__rotulos={vistos:0,corridos:0,escondidos:0};function a(s){if(requestAnimationFrame(a),s-n<i)return;n=s;let o=document.getElementById("rotulos");if(!o||o.hidden||!o.getClientRects().length)return;let l=o.getBoundingClientRect(),c=[],u=new Map,h=0;for(let d of o.querySelectorAll(".rotulo")){if(d.hidden||d.style.display==="none"){d.classList.remove("kit-encimado");continue}let _=d.getBoundingClientRect();if(!_.width||!_.height)continue;let g=d.__kx||0,m=d.__ky||0,b="r"+h++;c.push({id:b,x:_.left-g+_.width/2,y:_.top-m,w:_.width,h:_.height}),u.set(b,d)}if(r.vistos=c.length,r.corridos=0,r.escondidos=0,!c.length)return;let p=[];for(let d of c)u.get(d.id).matches(".elegida, .del-paso, [data-elegida]")&&p.push(d.id);if(t&&s-t.t<4e3){let d=null,_=90;for(let g of c){let m=Math.hypot(g.x-t.x,g.y-20-t.y);m<_&&(_=m,d=g.id)}d&&!p.includes(d)&&p.push(d)}let f=r_(c,{zona:{x0:l.left+2,y0:l.top,x1:l.right-2,y1:l.bottom},primero:p,margen:2,lugares:d=>[0,1,2,3].map(_=>({x:d.x-d.w/2,y:d.y+_*(d.h+3)}))});for(let d of c){let _=u.get(d.id),g=f[d.id];if(_.classList.toggle("kit-encimado",!g),!g){r.escondidos++;continue}let m=Math.round(g.x-(d.x-d.w/2)),b=Math.round(g.y-d.y);(m||b)&&r.corridos++,(m!==(_.__kx||0)||b!==(_.__ky||0))&&(_.__kx=m,_.__ky=b,_.style.translate=m||b?`${m}px ${b}px`:"")}}requestAnimationFrame(a)}WE();var Hi=i=>document.getElementById(i),s_=(i,e,t)=>Math.min(t,Math.max(e,i));function o_(i){Hi("ficha-titulo").textContent=i[0],Hi("ficha-sirve").textContent=i[1],Hi("ficha-uso").textContent=i[2],Hi("ficha-error").textContent=i[3],Hi("ficha").hidden=!1}function l_({partes:i,parteDe:e,parteEn:t,camara:n,lienzo:r,escena:a,zonaLibre:s,titulo:o,activo:l=()=>!0,cambio:c=()=>{},grosor:u=.0015}){let h=vs(),p=new Ci({color:h.uniforms.uColor.value}),f=null,d={nombre:null,t:0,i:0,f:.4};function _(x){if(f?.nombre===x)return;g();let y=i[x];if(!y)return;let M=[];y.traverse(R=>{R.isMesh&&R.material.userData?.tipo&&e(R)===x&&M.push(R)});let S=[],P=new Map;for(let R of M){if(R.material.userData.tipo==="vidrio"){let k=new sr(new $a(R.geometry,30),p);k.renderOrder=3,R.add(k),S.push(k)}else{let k=zi(R,u,h);k.renderOrder=3,S.push(k)}if(R.material.isShaderMaterial){if(!P.has(R.material)){let k=R.material.clone();k.uniforms.uSol=Vo,k.uniforms.uAtenuar={value:0},P.set(R.material,k)}R.userData.materialOriginal=R.material,R.material=P.get(R.material)}}let F=[];y.traverse(R=>{R.userData?.cvJunta&&R.material.uniforms?.uElegida&&e(R)===x&&(R.material.uniforms.uElegida.value=1,F.push(R))}),f={nombre:x,base:M,extras:S,juntas:F},Hi("etiqueta").textContent=o(x),c()}function g(){if(f){for(let x of f.extras)x.parent?.remove(x),x.isLineSegments&&x.geometry.dispose();for(let x of f.juntas)x.material.uniforms.uElegida.value=0;for(let x of f.base)x.userData.materialOriginal&&(x.material.dispose(),x.material=x.userData.materialOriginal,delete x.userData.materialOriginal);f=null,Hi("etiqueta").hidden=!0,Hi("etiqueta-linea").toggleAttribute("hidden",!0)}}function m(x,y){let M=1/0,S=1/0,P=-1/0,F=-1/0;for(let R=0;R<8;R++){let k=new w(R&1?x.max.x:x.min.x,R&2?x.max.y:x.min.y,R&4?x.max.z:x.min.z).project(n),N=(k.x+1)/2*y.width,L=(1-k.y)/2*y.height;M=Math.min(M,N),P=Math.max(P,N),S=Math.min(S,L),F=Math.max(F,L)}return{x0:M,y0:S,x1:P,y1:F}}function b(){let x=new xt;for(let y of f.base)x.expandByObject(y);return x}function v(){let x=Hi("etiqueta"),y=Hi("etiqueta-linea");if(!f||!l()){x.hidden=!0,y.toggleAttribute("hidden",!0);return}let M=b(),S=M.getCenter(new w).project(n),{r:P,arriba:F,abajo:R}=s(),k=a.getBoundingClientRect(),N=(S.x+1)/2*P.width,L=(1-S.y)/2*P.height;if(S.z>1||N<0||N>P.width||L<0||L>P.height){x.hidden=!0,y.toggleAttribute("hidden",!0);return}x.hidden=!1,y.toggleAttribute("hidden",!1);let H=x.offsetWidth,q=x.offsetHeight,X=8,U=26,W=m(M,P),ue=(Ce,re)=>Ce+d.f*(re-Ce),he=[{lx:W.x1+U+H/2,ly:L,aire:P.width-X-(W.x1+U+H),dx:ue(N,W.x1),dy:L},{lx:W.x0-U-H/2,ly:L,aire:W.x0-U-H-X,dx:ue(N,W.x0),dy:L},{lx:N,ly:W.y0-U-q/2,aire:W.y0-U-q-F,dx:N,dy:ue(L,W.y0)},{lx:N,ly:W.y1+U+q/2,aire:R-(W.y1+U+q),dx:N,dy:ue(L,W.y1)}],Me=Ce=>[s_(Ce.lx,H/2+X,P.width-H/2-X),s_(Ce.ly,F+q/2,Math.max(F+q/2,R-q/2))],J=performance.now();if(d.nombre!==f.nombre||J-d.t>250){let Ce=B=>{let[K,te]=Me(B);return[-.4,0,.4].every(O=>!t({clientX:P.left+K+O*H,clientY:P.top+te}))},re=(B,K)=>K.aire>B.aire?K:B,me=he.map((B,K)=>({q:B,i:K})).filter(B=>B.q.aire>=0),I=me.filter(B=>Ce(B.q)),Z=B=>B.find(K=>K.i<2)||(B.length?B.reduce((K,te)=>re(K.q,te.q)===te.q?te:K):null),T=Z(I)||Z(me);d.i=T?T.i:he.indexOf(re(re(he[0],he[1]),re(he[2],he[3])));let E=he[d.i],D=d.i===0?W.x1:d.i===1?W.x0:N,j=d.i<2?L:d.i===2?W.y0:W.y1;d.f=[.4,.6,.2,0,.8].find(B=>t({clientX:P.left+N+B*(D-N),clientY:P.top+L+B*(j-L)})===f.nombre)??.4,d.nombre=f.nombre,d.t=J,he[d.i]={...E,dx:N+d.f*(D-N),dy:L+d.f*(j-L)}}let de=he[d.i],[ge,pe]=Me(de);x.dataset.lado=String(he.indexOf(de));let Te=P.left-k.left,_e=P.top-k.top;x.style.left=`${Te+ge}px`,x.style.top=`${_e+pe}px`;let Se=y.querySelector("line"),fe=y.querySelector("circle");Se.setAttribute("x1",ge),Se.setAttribute("y1",pe),Se.setAttribute("x2",de.dx),Se.setAttribute("y2",de.dy),fe.setAttribute("cx",de.dx),fe.setAttribute("cy",de.dy)}return{seleccionar:_,quitar:g,colocar:v,caja:b,rectPantalla:m,material:h,actual:()=>f}}function qE(i){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(i).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function fu(i,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let n=document.createElement("p");n.className="kit-respuesta-nota",n.setAttribute("role","alert"),n.hidden=!0;let r=h=>{n.textContent=h||"",n.hidden=!h},a=h=>{let p=e(h);return typeof p=="string"?r(p):p!==!1&&(r(""),t.reset()),p};if(i.opciones?.length){let h=document.createElement("div");h.className="kit-respuesta-ops",h.setAttribute("role","group"),h.setAttribute("aria-label",i.etiqueta);for(let p of i.opciones){let f=document.createElement("button");f.type="button",f.className="boton",f.textContent=String(p),f.dataset.valor=String(p),f.addEventListener("click",()=>a(p)),h.append(f)}return t.append(h,n),t.addEventListener("submit",p=>p.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let o=document.createElement("span");o.className="kit-respuesta-etiqueta",o.textContent=i.etiqueta;let l=document.createElement("input");l.type="text",l.inputMode="decimal",l.autocomplete="off",l.placeholder="0.0",l.setAttribute("aria-label",i.unidad?`${i.etiqueta} en ${i.unidad}`:i.etiqueta),l.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=i.unidad||"",s.append(o,l,c);let u=document.createElement("button");return u.type="submit",u.className="boton principal",u.textContent=i.boton||"Responder",t.append(s,u,n),t.addEventListener("submit",h=>{h.preventDefault();let p=qE(l.value);if(!Number.isFinite(p)){r(`Escribe el número${i.unidad?` en ${i.unidad}`:""}, por ejemplo 12.4`),l.focus();return}a(p)}),t}var Br=i=>document.getElementById(i),c_=(i,e)=>typeof i?.texto=="function"?i.texto(e):i?.texto??"";function u_({pasos:i,sesion:e,listo:t,alListo:n,alCambiarPaso:r,responder:a,arranque:s,aplicar:o}){let l={activa:!1,paso:0,marcados:0,usado:{}};function c(f){l.activa=f,l.paso=0,l.marcados=0,l.usado={};let d=Br("paso-acciones");d&&(d.dataset.paso=""),f&&o&&o({...s||{}})}function u(f){if(!l.activa)return;for(;l.paso<i.length&&i[l.paso].hecho(f);)l.paso++;let d=Math.min(l.paso+1,i.length),_=l.paso>=i.length;Br("paso-num").textContent=_?"¡Listo!":`Paso ${d} de ${i.length}`,_&&n?.(),Br("paso-texto").textContent=_?t:c_(i[l.paso],f);let g=_?null:i[l.paso],m=g?.acciones,b=Br("paso-acciones");if(b.dataset.paso!==String(_?-1:l.paso)){b.dataset.paso=String(_?-1:l.paso);let v=(m||[]).map(([x,y])=>{let M=document.createElement("button");return M.type="button",M.className="boton",M.textContent=x,M.addEventListener("click",y),M});g?.pide&&a&&v.push(fu(g.pide,x=>a(g.pide.variable,x,g))),b.replaceChildren(...v),b.hidden=!v.length}l.paso>l.marcados&&(e?.pasos(l.paso-l.marcados),l.marcados=l.paso),Br("pasos-barra-txt").textContent=`${d}/${i.length}`,Br("pasos-relleno").style.width=`${Math.min(l.paso,i.length)/i.length*100}%`,Br("pasos-pastilla").textContent=_?"¡Listo!":`Paso ${d} · ${i[l.paso].titulo}`,r?.(l.paso),document.querySelectorAll("#pasos-lista li").forEach((v,x)=>{v.dataset.estado=x<l.paso?"hecho":x===l.paso?"actual":"",v.setAttribute("aria-label",`${x+1}. ${i[x].titulo}${x<l.paso?" (hecho)":""}`)})}function h(f){let d=i[l.paso];return d?{paso:d,n:l.paso+1,de:i.length,texto:c_(d,f),control:typeof d.control=="function"?d.control(f):d.control,sentido:d.sentido?.(f)??0,cadaCuadro:!!d.cadaCuadro}:null}function p(f=Br("pasos-lista")){f.replaceChildren(...i.map((d,_)=>{let g=document.createElement("li");return g.textContent=d.titulo,g.dataset.corto=d.corto||d.titulo,g.dataset.k=String(_),g}))}return{G:l,reiniciar:c,evaluar:u,actual:h,llenarLista:p,pasos:i}}var mu=i=>{let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function h_(i,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),n=null;try{n=JSON.parse(localStorage.getItem(i))}catch{}(!n||typeof n!="object"||!n.errores)&&(n=t());let r=()=>{try{localStorage.setItem(i,JSON.stringify(n))}catch{}};return{datos:()=>n,pasos(a){n.pasos+=a,r()},error(a){n.errores[a]=(n.errores[a]||0)+1,r()},pregunta(a){n.preguntas.total++,a&&n.preguntas.bien++,r()},examen(a,s){n.examenes.push({bien:a,de:s}),r()},reto(a){n.retos.push(a),r()},anotar(a,s){(n[a]||(n[a]=[])).push(s),r()},guardar:r,reiniciar(){n=t(),r()}}}function d_(i,e,t){let n=Math.max(0,Math.round((Date.now()-i.inicio)/6e4)),r=i.retos.filter(o=>o.ok),a=r.length?Math.min(...r.map(o=>o.ms)):null,s=i.examenes[i.examenes.length-1];return[["Tiempo de la sesión",n<1?"menos de 1 min":`${n} min`],["Pasos de Guíame completados",String(i.pasos)],...e.map(([o,l])=>[l,String(i.errores[o]||0)]),["Preguntas contestadas bien",`${i.preguntas.bien} de ${i.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${i.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":mu(a)]]}function p_(i,e){i.replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=n,r.append(a,s),r}))}var _i=i=>document.getElementById(i);function ti(i,e,t=!1){let n=document.createElement("button");return n.type="button",n.className="boton"+(t?" principal":""),n.textContent=i,n.addEventListener("click",e),n}function f_({preguntas:i,reto:e,retos:t,sesion:n,abrirResumen:r,perfecto:a,repaso:s,vibrar:o=()=>{},aplicar:l,barajar:c=!1,campo:u=null}){let h={i:0,aciertos:0},p={activo:!1,t0:0,reloj:0,i:0},f=t?.length?t:e?[e]:[],d=()=>f[p.i],_=new Proxy({},{get:(L,H)=>d()?.[H]});function g(L=!0,H="preguntas"){_i("prueba").hidden=!L,L&&(H==="preguntas"&&(h.i=0,h.aciertos=0,m()),_i("prueba-cerrar").focus())}function m(){let[L,H,q,X]=i[h.i],U=_i("prueba-cuerpo"),W=document.createElement("p");W.className="prueba-num",W.textContent=`Pregunta ${h.i+1} de ${i.length}`;let ue=document.createElement("p");ue.className="prueba-pregunta",ue.textContent=L,ue.id="prueba-q";let he=document.createElement("div");he.className="prueba-ops",he.setAttribute("role","group"),he.setAttribute("aria-labelledby","prueba-q");let Me=document.createElement("p");Me.className="prueba-explica",Me.hidden=!0;let J=document.createElement("div");J.className="prueba-botones";let de=H.map((ge,pe)=>pe);if(c)for(let ge=de.length-1;ge>0;ge--){let pe=Math.floor(Math.random()*(ge+1));[de[ge],de[pe]]=[de[pe],de[ge]]}de.forEach(ge=>{let pe=H[ge],Te=document.createElement("button");Te.type="button",Te.className="prueba-op",Te.textContent=pe,Te.dataset.k=String(ge),Te.addEventListener("click",()=>{let _e=ge===q;_e&&h.aciertos++,n?.pregunta(_e),he.querySelectorAll("button").forEach(fe=>{fe.disabled=!0,+fe.dataset.k===q&&(fe.dataset.estado="bien")}),_e||(Te.dataset.estado="mal"),Me.textContent=(_e?"¡Correcto! ":`No: es «${H[q]}». `)+X,Me.hidden=!1;let Se=h.i===i.length-1;J.replaceChildren(ti(Se?"Ver resultado":"Siguiente",()=>{Se?b():(h.i++,m())},!0)),J.querySelector("button").focus()}),he.appendChild(Te)}),J.append(ti("Saltar al reto",v)),h.i===0&&r&&J.append(ti("Resumen de la sesión",()=>{g(!1),r(!0)})),U.replaceChildren(W,ue,he,Me,J)}function b(){n?.examen(h.aciertos,i.length);let L=document.createElement("p");L.className="prueba-resultado",L.textContent=`${h.aciertos} de ${i.length} bien`;let H=document.createElement("p");H.className="prueba-explica",H.textContent=h.aciertos===i.length?a:s;let q=document.createElement("div");q.className="prueba-botones",q.append(ti("Reto práctico",v,!0),ti("Repetir preguntas",()=>g(!0))),_i("prueba-cuerpo").replaceChildren(L,H,q)}function v(){let L=document.createElement("p");L.className="prueba-pregunta",L.textContent=_.titulo;let H=document.createElement("p");H.className="prueba-explica",H.textContent=_.texto;let q=document.createElement("div");q.className="prueba-botones",q.append(ti(_.boton,R,!0));let X=[L,H,q];if(f.length>1){let U=document.createElement("p");U.className="prueba-num",U.textContent=`Reto ${p.i+1} de ${f.length}`,X.unshift(U),q.append(ti("Otro reto",()=>{F(p.i+1),v()}))}_i("prueba-cuerpo").replaceChildren(...X)}let x=null,y=null,M=document.documentElement;function S(){y?.disconnect(),y=null,x?.remove(),x=null,M.style.removeProperty("--reto-alto")}function P(){S();let L=d(),H=L?.pide;if(!u||!H)return;x=document.createElement("section"),x.id="kit-reto-campo",x.className="kit-reto-campo",x.setAttribute("aria-label","Respuesta del reto");let q=document.createElement("p");q.className="paso-texto",q.textContent=L.datos?.texto||L.texto;let X=document.createElement("div");X.className="kit-reto-respuesta",X.append(fu({etiqueta:H.etiqueta,unidad:H.unidad,opciones:H.opciones,boton:H.boton||"Listo"},W=>u.alResponder(H.variable,W,L))),x.append(q,X),(u.contenedor||document.querySelector(".acciones")||document.body).prepend(x);let U=()=>{x&&M.style.setProperty("--reto-alto",`${x.offsetHeight+10}px`)};U(),typeof ResizeObserver=="function"&&(y=new ResizeObserver(U),y.observe(x))}function F(L){return!p.activo&&f.length&&(p.i=(L%f.length+f.length)%f.length),d()}function R(){g(!1),l&&d().arranque&&l({...d().arranque}),d().empezar?.(d()),Object.assign(p,{activo:!0,t0:performance.now()}),_i("reto-reloj").hidden=!1,clearInterval(p.reloj),p.reloj=setInterval(()=>{let L=_.limite-(performance.now()-p.t0);_i("reto-reloj").textContent=`Reto · ${mu(Math.max(0,L))}`,_i("reto-reloj").classList.toggle("poco",L<2e4),L<=0&&N(!1,_.fueraDeTiempo,"tiempo")},250),P(),d().alEmpezar?.(d())}function k(L,{final:H=!1}={}){if(!p.activo)return null;let q=(d().condiciones||[]).find(X=>X.f&&!X.f(L));return q?H?(N(!1,`Faltó: ${q.texto.charAt(0).toLowerCase()}${q.texto.slice(1)}.`,"condicion"),!1):null:(N(!0),!0)}function N(L,H="",q=L?"logrado":"tiempo"){if(!p.activo)return;let X=performance.now()-p.t0;p.activo=!1,clearInterval(p.reloj),_i("reto-reloj").hidden=!0,S();let U=d();n?.reto({ok:L,ms:Math.round(X),motivo:q,...U.id?{reto:U.id}:{}});let W=document.createElement("p");W.className="prueba-resultado",W.textContent=L?`¡Lo lograste en ${mu(X)}!`:"Esta vez no";let ue=document.createElement("p");ue.className="prueba-explica",ue.textContent=L?typeof U.bien=="function"?U.bien(X):U.bien:H;let he=document.createElement("div");he.className="prueba-botones",L&&f.length>1?he.append(ti("Siguiente reto",()=>{F(p.i+1),v()},!0),ti("Repetir reto",R)):he.append(ti("Repetir reto",R,!0)),he.append(ti("Cerrar",()=>g(!1))),n&&r&&he.append(ti("Resumen de la sesión",()=>{g(!1),r(!0)})),_i("prueba-cuerpo").replaceChildren(W,ue,he),_i("prueba").hidden=!1,he.querySelector("button").focus(),L&&o(30)}return{abrir:g,mostrarReto:v,empezarReto:R,terminarReto:N,revisar:k,irReto:F,actual:d,retos:f,reto:p,estado:h,campo:()=>x}}var Es="#1c2333",rf="#525a6b",XE="#d4202a",m_="#d9694f",KE="#f4f1e8",YE="#3e6fb0",af=(i,e,t)=>Math.min(t,Math.max(e,i)),JE=i=>i/120*1;function sf(i,e,t,n,{tabla:r=!0}={}){i.setTransform(1,0,0,1,0,0),i.fillStyle=KE,i.fillRect(0,0,e,t);let a=e/640,s=r?e*.52:e,o=af(n.lectura,-4,104),l=t*.86/12,c=t*.5,u=L=>c-(L-o)*l,h=s*(r?.56:.5),p=Math.min(s*.42,150*a*(r?1:1.3));i.save(),i.beginPath(),i.roundRect(h-p/2,-10,p,t+20,10*a),i.fillStyle="#e6f1f8",i.fill(),i.strokeStyle="#9db6c8",i.lineWidth=1.5*a,i.stroke(),i.fillStyle="#fbfaf6",i.fillRect(h-p*.36,-10,p*.72,t+20),i.clip(),i.strokeStyle=Es,i.fillStyle=Es,i.textAlign="right",i.textBaseline="middle",i.font=`700 ${Math.round(17*a)}px system-ui, sans-serif`;let f=h-p*.04;for(let L=Math.floor(o-8);L<=Math.ceil(o+8);L++){if(L<-10||L>110)continue;let H=u(L),q=L%10===0?.26:L%5===0?.18:.11;i.lineWidth=(L%10===0?2.2:1.3)*a,i.beginPath(),i.moveTo(f,H),i.lineTo(f-p*q,H),i.stroke(),L%10===0&&i.fillText(String(L),f-p*.3,H)}let d=n.lectura+JE(n.ojos||0),_=Math.max(4*a,p*.07),g=h+p*.09;if(i.fillStyle=XE,n.cortada?(i.fillRect(g-_/2,u(d-5),_,t),i.fillRect(g-_/2,u(d),_,u(d-3.8)-u(d))):i.fillRect(g-_/2,u(d),_,t),i.beginPath(),i.ellipse(g,u(d),_/2,_*.35,0,Math.PI,0),i.fill(),n.estrellado){i.strokeStyle="#5b6470",i.lineWidth=1.6*a,i.beginPath();let L=h-p*.45,H=t*.72;i.moveTo(L,H);for(let q=0;q<7;q++)L+=p*.13,H+=(q%2?-1:1)*9*a-3*a,i.lineTo(L,H);i.stroke()}i.fillStyle="rgba(255,255,255,.55)",i.fillRect(h+p*.28,-10,p*.05,t+20),i.restore();let m=n.ojos||0,b=af(u(n.lectura)-m/120*t*.4,18*a,t-18*a),v=Math.max(22*a,h-p/2-70*a);i.strokeStyle=Math.abs(m)<=5?"#2e8b57":m_,i.lineWidth=2*a,i.setLineDash([7*a,6*a]),i.beginPath(),i.moveTo(v+16*a,b),i.lineTo(g+p*.2,u(n.lectura)+(u(n.lectura)-b)*(p*.2/Math.max(1,g-v))),i.stroke(),i.setLineDash([]),i.fillStyle="#fff",i.strokeStyle=Es,i.lineWidth=1.6*a,i.beginPath(),i.ellipse(v,b,15*a,9*a,0,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle=Es,i.beginPath(),i.arc(v+4*a,b,4.5*a,0,Math.PI*2),i.fill(),i.font=`600 ${Math.round(12*a)}px system-ui, sans-serif`,i.textAlign="left",i.fillStyle=rf,i.fillText(Math.abs(m)<=5?"a nivel":m>0?"arriba":"abajo",v-15*a,b+21*a);let x={x0:0,x1:s,ppc:l,ojosPx:t*.4/120};if(!r)return x;let y=s+30*a,M=e-14*a,S=t*.2,P=t*.86,F=n.anotaciones||[],R=Math.max(10,Math.ceil((n.minuto||0)+1),...F.map(L=>L.m+1)),k=L=>y+(M-y)*(L/R),N=L=>P-(P-S)*(af(L,0,100)/100);i.fillStyle=Es,i.textAlign="left",i.font=`700 ${Math.round(14*a)}px system-ui, sans-serif`,i.fillText("Tu tabla",y-22*a,t*.07),i.font=`600 ${Math.round(11.5*a)}px system-ui, sans-serif`,i.fillStyle=rf,i.fillText(`Minuto ${Math.floor(n.minuto||0)}${n.calentando?" · mechero encendido":""}`,y-22*a,t*.13),i.strokeStyle="#c8c4b8",i.lineWidth=1*a,i.textAlign="right";for(let L=0;L<=100;L+=20)i.beginPath(),i.moveTo(y,N(L)),i.lineTo(M,N(L)),i.stroke(),i.fillText(String(L),y-5*a,N(L));i.textAlign="center";for(let L=0;L<=R;L+=R>12?4:2)i.fillText(String(L),k(L),P+13*a);if(i.fillText("min",(y+M)/2,P+27*a),i.save(),i.translate(y-28*a,(S+P)/2),i.rotate(-Math.PI/2),i.fillText("°C",0,0),i.restore(),F.length){i.strokeStyle=YE,i.lineWidth=2*a,i.beginPath(),F.forEach((L,H)=>H?i.lineTo(k(L.m),N(L.t)):i.moveTo(k(L.m),N(L.t))),i.stroke(),i.fillStyle=m_,i.strokeStyle=Es,i.lineWidth=1*a;for(let L of F)i.beginPath(),i.arc(k(L.m),N(L.t),4.5*a,0,Math.PI*2),i.fill(),i.stroke()}else i.fillStyle=rf,i.fillText("Sin lecturas: toca «Anotar»",(y+M)/2,(S+P)/2);return x}var g_=new Set,__=window.__avisosError||(window.__avisosError=[]),of="",pr=null,Ts=null,$E=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/,ZE=i=>i==null?"error desconocido":typeof i=="string"?i:`${i.name&&i.name!=="Error"?`${i.name}: `:""}${i.message||String(i)}`;function ni(i,e=""){let t=ZE(i),n=`${e?`${e}: `:""}${t}`.slice(0,160);return(window.__errores||(window.__errores=[])).push(t),g_.has(n)||(g_.add(n),console.error(`[${of||"kit"}] ${e}`,i),$E.test(t))?!1:(__.push(n),v_(),!0)}function b_(i=""){if(of=i,window.__avisosInstalados)return;window.__avisosInstalados=!0,addEventListener("error",t=>{let n=t.target;if(n&&n!==window&&n.nodeType===1){let r=n.currentSrc||n.src||n.href||"";r&&ni(`no cargó ${String(r).split("/").pop().split("?")[0]}`,"carga");return}ni(t.error||t.message||"error","página")},!0),addEventListener("unhandledrejection",t=>ni(t.reason,"promesa"));let e=0;addEventListener("webglcontextlost",()=>{clearTimeout(e),e=setTimeout(()=>ni("la vista 3D se apagó y no volvió (contexto WebGL perdido)","3D"),4e3)},!0),addEventListener("webglcontextrestored",()=>clearTimeout(e),!0)}function v_(){if(!document.body){addEventListener("DOMContentLoaded",v_,{once:!0});return}if(!pr){document.getElementById("aviso-error")?.remove(),pr=document.createElement("div"),pr.id="aviso-error",pr.setAttribute("role","alert"),pr.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";let e=document.createElement("strong");e.textContent="Algo falló en este dispositivo. Toma captura de pantalla y mándala.",e.style.cssText="display:block;margin:0 34px 6px 0;",Ts=document.createElement("div"),Ts.style.cssText="font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";let t=document.createElement("button");t.type="button",t.textContent="✕",t.setAttribute("aria-label","Cerrar el aviso"),t.style.cssText="position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;",t.addEventListener("click",()=>{pr.hidden=!0}),pr.append(e,Ts,t),document.body.append(pr)}Ts.textContent="";for(let e of __.slice(-4)){let t=document.createElement("div");t.textContent=`• ${e}`,Ts.append(t)}let i=document.createElement("div");i.style.opacity=".75",i.textContent=`${of||"instrumento"} · ${QE()}`,Ts.append(i),pr.hidden=!1}function QE(){let i=navigator.userAgent||"",e=/(?:iPhone OS|CPU OS) ([\d_]+)/.exec(i),t=/Android [\d.]+/.exec(i)?.[0]||(e?`iOS ${e[1].replace(/_/g,".")}`:/Windows|Mac OS X|Linux|CrOS/.exec(i)?.[0]||"?"),n=/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(i)?.[0]||/Version\/[\d.]+.*Safari/.exec(i)?.[0]?.replace(/Version\/([\d.]+).*/,"Safari/$1")||"?";return`${t} · ${n} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio||1).toFixed(2)}`}var y_="codice-lienzo-seguro",eT=4096,tT=()=>{try{return localStorage.getItem(y_)==="1"}catch{return!1}},cf=new URLSearchParams(location.search).get("seguro");if(cf==="0")try{localStorage.removeItem(y_)}catch{}var nT={activo:cf==="1"||cf!=="0"&&tT(),porVigia:!1};function M_(i,e=nT.activo){return i.getContext("2d",e?{willReadFrequently:!0}:void 0)}var x_=i=>Math.max(1,Math.min(eT,Math.round(i)));function iT(i,e=i){let t=document.createElement("canvas");return t.width=x_(i),t.height=x_(e),M_(t,!0),t}var lf=null;function rT(i,e=.6){try{if(!i||!i.width||!i.height)return null;lf||(lf=iT(16,16));let t=M_(lf,!0),n=Math.min(i.width,i.height)*e;t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.imageSmoothingEnabled=!0,t.fillStyle="#000",t.fillRect(0,0,16,16),t.drawImage(i,(i.width-n)/2,(i.height-n)/2,n,n,0,0,16,16);let r=t.getImageData(0,0,16,16).data,a=0,s=0,o=255;for(let l=0;l<r.length;l+=4){let c=(r[l]+r[l+1]+r[l+2])/3;a+=c,c>s&&(s=c),c<o&&(o=c)}return{media:a/256,max:s,min:o}}catch{return null}}var aT=(i,e=14)=>!!i&&i.max<=e;function S_({nombre:i,lienzo:e,debeVerse:t,detalle:n,alFallar:r,espera:a=450}){let s=0,o=0,l=!0,c={fallas:0,ultima:null},u=()=>{s=0;let p=!1;try{p=!!t()}catch{return}if(!p||!l)return;let f=e(),d=rT(f);if(c.ultima=d,!aT(d)||(c.fallas=++o,o>2))return;let _="";try{_=n?.()||""}catch{}ni(`${i} quedó en negro${o>1?" también en modo seguro":""}${_?` (${_})`:""}`,o>1?"campo, 2.ª vez":"campo");try{r?.(o)}catch(g){ni(g,"modo seguro")}},h=()=>{clearTimeout(s);try{l=!!t()}catch{l=!1}s=setTimeout(u,a)};return h.ahora=()=>{l=!0,u()},h.estado=c,h.debe=()=>{try{return!!t()}catch{return!1}},h}function E_({nombre:i,lienzo:e,debeVerse:t=()=>!0,detalle:n}){let r=0,a=0,s=0,o=!1,l={revisiones:0,planas:0,ultima:null},c=(u=performance.now(),h=!1)=>{if(r||(r=u),o||!h&&(a>=3||u-r<[2e3,4e3,14e3][a]))return l;r=u;try{if(!t())return l;let p=e();if(!p||!p.width||p.getBoundingClientRect().width<2)return l;let f=p.getContext("webgl2")||p.getContext("webgl");if(!f||f.isContextLost())return l;let d=[255,255,255,255],_=[0,0,0,0],g=f.drawingBufferWidth,m=f.drawingBufferHeight,b=new Uint8Array(Math.max(g,m)*4),v=y=>{for(let M=0;M<y*4;M++){let S=M&3;b[M]<d[S]&&(d[S]=b[M]),b[M]>_[S]&&(_[S]=b[M])}};for(let y=0;y<12;y++)f.readPixels(0,Math.floor(m*(y+.5)/12),g,1,f.RGBA,f.UNSIGNED_BYTE,b),v(g),f.readPixels(Math.floor(g*(y+.5)/12),0,1,m,f.RGBA,f.UNSIGNED_BYTE,b),v(m);let x=_.every((y,M)=>y-d[M]<=4);if(a++,l.revisiones=a,l.ultima={plano:x,alfa:_[3]},!x)return s=0,l;if(l.planas++,++s>=2){o=!0;let y="";try{y=n?.()||""}catch{}ni(`${i} quedó vacía${y?` (${y})`:""}`,"3D")}}catch{}return l};return c.estado=l,c}var sT=1.25,oT=160;function T_({holgura:i=1.25,cuadros:e=160}={}){sT=Math.max(1,i),oT=Math.max(8,e|0)}var gu=["ligera","media","alta"],_u={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},lT=1e3/24,cT=1e3/12,uT=45,hT=250,dT=3e3;function pT(i){try{let e=i?.getExtension("WEBGL_debug_renderer_info");return String(e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?.getParameter(i.RENDERER)||"")}catch{return""}}var fT=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,mT=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function gT(){try{let i=document.createElement("canvas");i.width=i.height=1;let e=i.getContext("webgl2")||i.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function _T({gl:i,nav:e=globalThis.navigator||{}}={}){let t=pT(i),n=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",o="equipo con memoria y tarjeta suficientes";return fT.test(t)?(s="ligera",o=`dibujo por software (${t})`):n&&n<=2?(s="ligera",o=`memoria de ${n} GB`):mT.test(t)?(s="ligera",o=`tarjeta de gama baja (${t})`):(n&&n<=4||r<=4||a)&&(s="media",o=a?"ahorro de datos":n&&n<=4?`memoria de ${n} GB`:`${r} núcleos`),{nivel:s,razon:o,gpu:t,mem:n??null,nucleos:r}}function w_({renderer:i,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let n=new URLSearchParams(t).get("calidad"),r=gu.includes(n)?n:null,a=_T({gl:i?.getContext?.()||gT()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?"?calidad= en el enlace":a.razon,t:0}],get p(){return _u[s.nivel]},dpr(d=globalThis.devicePixelRatio||1){return Math.min(d,_u[s.nivel].dpr)},dprCampo(d=globalThis.devicePixelRatio||1){return Math.min(d,_u[s.nivel].dprCampo)},poner:h,bajar:p,cuadro:f,cps:0},o=0,l=[],c=0;function u(d=!1){let _=_u[s.nivel];if(T_({holgura:_.holgura,cuadros:_.cuadros}),!d)try{e?.(_,s)}catch(g){console.warn("calidad:",g)}}function h(d,_=""){return!gu.includes(d)||d===s.nivel?!1:(s.nivel=d,s.historia.push({nivel:d,razon:_,t:Math.round(performance.now())}),u(),!0)}function p(d="cuadros lentos"){let _=gu.indexOf(s.nivel);return _>0?h(gu[_-1],d):!1}function f(d=performance.now()){let _=d-o;if(o=d,!(_>0)||_>hT||(l.push(_),l.length<uT))return;let g=[...l].sort((b,v)=>b-v),m=g[g.length>>1];s.cps=Math.round(1e3/m),l=[],!(s.forzada||d-c<dT)&&(m>cT&&s.nivel!=="ligera"?(c=d,h("ligera",`${s.cps} cuadros por segundo`)):m>lT&&(c=d,p(`${s.cps} cuadros por segundo`)))}return u(!0),globalThis.__calidad=s,s}function A_(i,e){let t=0;return i?.traverse?.(n=>{for(let r of[].concat(n.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],o=s?.image,l=o?.width||0,c=o?.height||0;if(!l||Math.max(l,c)<=e||s.userData?.cvLimitada)continue;let u=e/Math.max(l,c),h=document.createElement("canvas");h.width=Math.max(1,Math.round(l*u)),h.height=Math.max(1,Math.round(c*u)),h.getContext("2d").drawImage(o,0,0,h.width,h.height),s.image=h,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function uf(i,e){let t=0;return i?.traverse?.(n=>{if(n.userData?.cvContornoJunto){n.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!n.userData?.cvContorno)return;let r=n.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=n.scale.clone();n.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),o=!(e>0&&s<e);n.visible!==o&&(n.visible=o),o||t++}),t}var bT=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,vT=`
uniform float uT, uAlto, uAncho, uMezcla, uCono, uConoAlto, uBase, uSopla, uVida;
varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ruido(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
void main() {
  float m = uMezcla;
  // el plano mide 2.6 anchos × 1.2 altos: x, y en metros desde el centro de la boca
  float x = (vUv.x - 0.5) * 2.6 * uAncho, y = vUv.y * 1.2 * uAlto;
  // parpadeo: la altura respira y la punta se mece (amarilla: lengua que lame; azul: firme; sopla: tiembla)
  float temb = mix(1.0, 0.18, m) + uSopla * 0.8;
  float H = uAlto * (1.0 + 0.07 * temb * sin(uT * 9.1) * sin(uT * 5.3 + 1.1));
  float s = y / H;
  float meneo = uAncho * 0.55 * temb * pow(max(s, 0.0), 1.5) * (sin(s * 7.0 - uT * 8.3) + 0.55 * sin(s * 13.0 - uT * 13.7 + 1.7));
  float xx = x - meneo;
  // perfil: de la boca se abre hasta el ancho mayor y se cierra en punta redondeada
  float sMax = mix(0.38, 0.26, m);
  float r = s < sMax ? mix(uBase, uAncho, smoothstep(0.0, sMax, s)) : uAncho * pow(max(0.0, 1.0 - (s - sMax) / (1.0 - sMax)), 0.72);
  float orilla = 1.0 + (ruido(vec2(x / uAncho * 2.0, s * 6.0 - uT * 3.5)) - 0.5) * mix(0.5, 0.12, m) * smoothstep(0.1, 0.6, s);
  float d = abs(xx) / max(r * orilla, 1e-5);                          // 0 al centro, 1 en la orilla
  float blando = mix(0.42, 0.22, m);
  float cuerpo = (1.0 - smoothstep(1.0 - blando, 1.0 + blando * 0.25, d)) * smoothstep(1.02, 0.9, s) * smoothstep(-0.02, 0.03, s);
  // manto azul: tenue, más en la orilla
  vec3 col = vec3(0.30, 0.42, 1.0);
  float a = cuerpo * (0.16 + 0.24 * smoothstep(0.35, 0.95, d)) * (0.55 + 0.45 * m);
  // lengua amarilla: arriba de yb (con el aire se retira a la punta y se va)
  float yb = mix(0.06, 1.15, smoothstep(0.0, 0.85, m));
  float amar = cuerpo * smoothstep(yb - 0.1, yb + 0.12, s) * (1.0 - smoothstep(0.92, 1.0, s) * 0.6);
  vec3 cAm = mix(vec3(1.0, 0.95, 0.72), vec3(1.0, 0.55, 0.12), smoothstep(0.0, 0.85, d) * 0.8 + smoothstep(0.55, 1.0, s) * 0.45);
  cAm = mix(cAm, vec3(0.85, 0.28, 0.05), smoothstep(0.82, 1.0, s) * 0.6);
  float aAm = amar * mix(0.92, 0.55, smoothstep(0.6, 1.0, d));
  col = mix(col, cAm, aAm); a = a + aAm * (1.0 - a);
  // cono interior: azul claro, con filo brillante
  float sc = uConoAlto / H;
  if (uCono > 0.001 && s < sc) {
    float rc = uBase * 0.92 * pow(max(0.0, 1.0 - s / sc), 0.85);
    float dc = abs(x) / max(rc, 1e-5);
    float relleno = (1.0 - smoothstep(0.75, 1.0, dc)) * 0.45;
    float filo = exp(-pow((dc - 0.9) / 0.1, 2.0)) * 0.9;
    float aC = uCono * clamp(relleno + filo, 0.0, 1.0);
    vec3 cC = mix(vec3(0.38, 0.74, 1.0), vec3(0.78, 0.96, 1.0), filo);
    col = mix(col, cC, aC); a = a + aC * (1.0 - a);
  }
  gl_FragColor = vec4(col, clamp(a * uVida, 0.0, 1.0));
}`;function bu({base:i=.0056}={}){let e={uT:{value:0},uAlto:{value:.06},uAncho:{value:.008},uMezcla:{value:1},uCono:{value:1},uConoAlto:{value:.027},uBase:{value:i},uSopla:{value:0},uVida:{value:1}},t=new Ar(1,1);t.translate(0,.5,0);let n=new lt(t,new cn({uniforms:e,vertexShader:bT,fragmentShader:vT,transparent:!0,depthWrite:!1,side:Yt}));n.name="flama_shader",n.raycast=()=>{},n.renderOrder=5,n.frustumCulled=!1,n.visible=!1,n.material.userData.tipo="flama";let r=new w;function a({base:s,alto:o,ancho:l,mezcla:c=1,cono:u=0,conoAlto:h=0,despegue:p=0,sopla:f=0,tms:d=performance.now(),camara:_,vida:g=1}){e.uT.value=d/1e3,e.uAlto.value=o,e.uAncho.value=l,e.uMezcla.value=c,e.uCono.value=u,e.uConoAlto.value=h,e.uSopla.value=f,e.uVida.value=g,e.uBase.value=Math.min(i,l*.9),n.position.copy(s),n.position.y+=p,n.scale.set(2.6*l,1.2*o,1),_&&(_.getWorldPosition(r),n.rotation.set(0,Math.atan2(r.x-n.position.x,r.z-n.position.z),0))}return{malla:n,poner:a,U:e}}j0("mechero",{cerillo:{archivo:"mechero/sonidos/cerillo",gan:.8},encendido:{archivo:"mechero/sonidos/encendido",gan:1.2,cada:400},collarin:{archivo:"mechero/sonidos/collarin",continuo:!0,gan:.45},"llave-gas":{continuo:!0,gan:.35,tono:700},gas:{archivo:"mechero/sonidos/gas",continuo:!0,gan:.6},"caja-cerillos":{respaldo:"trinquete",gan:.5},"llave-tope":{respaldo:"tope",gan:.5},flama:{archivo:"flama",continuo:!0,gan:1.44},rugido:{continuo:!0,gan:.9,tono:170}});var hf=8,vu=18,xT=1.5,R_=(i,e,t)=>Math.min(t,Math.max(e,i)),ws={llave:0,collarin:0,cerillo:"guardado",encendido:!1,gas_suelto_s:0,tipo_de_flama:"apagada",tubo_caliente:!1,llamarada:!1,huele_a_gas:!1,cerillo_consumido:!1,flama_calada:!1,flama_sopla:!1,quemadura:!1};function xu(i="255,255,255"){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(${i},1)`),n.addColorStop(.45,`rgba(${i},.45)`),n.addColorStop(1,`rgba(${i},0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new Ya(e);return r.colorSpace=On,r}function C_({partes:i,escena:e,camara:t,lienzo:n,contenedor:r,aviso:a=()=>{},cambio:s=()=>{},activo:o=()=>!0,rodear:l=null}){let c={...ws},u={},h=i,p=0,f=0,d=1e9,_=0,g=-1,m=null,b=null,v=null,x=null,y=!1,M=[h.mechero_flama_azul,h.mechero_flama_cono],S=h.mechero_flama_amarilla,P=h.mechero_flama_azul.position.y,F=h.mechero_flama_cono.position.y,R=S.position.y,k=h.mechero_cerillo,N=h.mechero_caja_cerillos,L=h.mechero_manguera_grieta||e.getObjectByName("mechero_manguera_grieta");L&&(L.visible=!1);let H={p:k.position.clone(),q:k.quaternion.clone(),padre:k.parent},q=bu({base:.0052}),X=bu({base:.0012}),U=bu({base:.002});e.add(q.malla,X.malla,U.malla);let W=X.malla,ue=U.malla;for(let ce of[...M,S])ce.visible=!1;let he=new Vt({color:"#ff4a1c",transparent:!0,opacity:0,blending:Ni,depthWrite:!1}),Me=new lt(new di(.0061,.0061,.05,20,1,!0),he);Me.visible=!1,Me.raycast=()=>{},e.add(Me);let J=xu("214,224,236"),de=xu("255,170,60"),ge=[];for(let ce=0;ce<7;ce++){let Pe=new Tr(new ir({map:J,transparent:!0,opacity:0,depthWrite:!1}));Pe.userData.f=ce/7,Pe.visible=!1,e.add(Pe),ge.push(Pe)}let pe=new Tr(new ir({map:de,transparent:!0,opacity:0,depthWrite:!1,blending:Ni}));pe.visible=!1,e.add(pe);let Te=-1,_e=.05,Se=document.createElement("div");Object.assign(Se.style,{position:"absolute",inset:"0",pointerEvents:"none",background:"radial-gradient(circle at 50% 60%, rgba(255,190,90,.75), rgba(255,120,40,.25) 55%, rgba(255,120,40,0) 80%)",opacity:"0",transition:"opacity .5s ease-out",zIndex:"3"}),Se.className="destello-llamarada",r?.appendChild(Se);let fe=new w,Ce=new w;function re(){let ce=h.mechero_flama_azul.parent;return ce.updateMatrixWorld(!0),fe.set(0,P,0).applyMatrix4(ce.matrixWorld)}let me=()=>Math.max(0,c.llave-hf)/(90-hf),I=()=>c.collarin/90;function Z(){if(!c.encendido)return"apagada";let ce=I(),Pe=me();return ce<.25?"luminosa":ce<=.85?"azul":Pe<.4?"calada":"sopla"}function T(ce){c[ce]=!0,u[ce]=xT,s()}let E=()=>.12+.88*me(),D=new w;function j(){return N.updateMatrixWorld(!0),D.set(0,.06,0).applyMatrix4(N.matrixWorld)}let B=new It().setFromEuler(new ln(0,0,.55)),K=new It().setFromEuler(new ln(0,.4,.25)),te=new w(.0225,0,0);function O(ce,Pe){k.parent!==e&&e.attach(k),k.quaternion.copy(Pe),k.updateMatrixWorld(!0);let Ge=te.clone().applyQuaternion(Pe);k.position.copy(ce).sub(Ge)}function ie(ce=new w){return k.updateMatrixWorld(!0),ce.copy(te).applyMatrix4(k.matrixWorld)}function xe(){b=null,H.padre.attach(k),k.position.copy(H.p),k.quaternion.copy(H.q),c.cerillo="guardado",p=0,W.visible=!1}function Ae({enMano:ce=!1}={}){if(c.huele_a_gas)return a("Con olor a gas no se enciende nada: cierra la llave (palanca cruzada) y espera a que se ventile."),dn(30),!1;if(c.cerillo!=="guardado")return!1;if(c.encendido)return a("El mechero ya está encendido."),!1;if(b&&xe(),ha("mechero/cerillo"),dn(12),e.attach(k),ce)return m=null,c.cerillo="encendido_lejos",p=vu,s(),!0;N.updateMatrixWorld(!0),t.updateMatrixWorld();let Pe=Math.sign(N.worldToLocal(t.position.clone()).z)||1;return m={t0:performance.now(),dur:650,de:ie(),q0:k.quaternion.clone(),lija:N.localToWorld(new w(-.012,.0075,Pe*.0195))},c.cerillo="encendido_lejos",p=vu,s(),!0}function le(){return c.cerillo==="guardado"?!1:(m=null,O(re().clone().add(Ce.set(.007,.003,.002)),K),c.cerillo="encendido_en_la_boca",s(),!0)}function He(ce,Pe=!0){let Ge=c.llave;ce=R_(ce,0,90),!(Math.abs(ce-Ge)<.001)&&(c.llave=ce,Pe&&Kp("mechero/llave-gas",ce-Ge,120),(ce===0||ce===90)&&Ge!==ce&&(ha("mechero/llave-tope",.5),dn(10)),s())}function ve(ce,Pe=!0){let Ge=c.collarin;ce=R_(ce,0,90),!(Math.abs(ce-Ge)<.001)&&(c.collarin=ce,Pe&&Kp("mechero/collarin",ce-Ge,120),s())}function Ee(){c.quemadura||(T("quemadura"),dn(40),a("¡Quema! El tubo del mechero sigue caliente. No lo toques hasta que se enfríe; el collarín sí se puede girar."),Se.style.transition="none",Se.style.opacity="0.35",requestAnimationFrame(()=>{Se.style.transition="opacity .5s ease-out",Se.style.opacity="0"}))}let rt=ce=>{v={meta:ce===void 0?c.llave>45?0:90:ce},s()},nt=ce=>{x={meta:ce===void 0?c.collarin>30?0:60:ce},s()},we=new Di,ke=new ae,Xe=new Sn,z=new w;function Y(ce){let Pe=n.getBoundingClientRect();ke.set((ce.clientX-Pe.left)/Pe.width*2-1,-((ce.clientY-Pe.top)/Pe.height)*2+1),we.setFromCamera(ke,t)}let ee=null;function be(ce){let Pe=h.mechero_llave_palanca.getWorldPosition(new w);return Y(ce),Xe.set(new w(0,1,0),-Pe.y),we.ray.intersectPlane(Xe,z)?Jt.radToDeg(Math.atan2(z.z-Pe.z,z.x-Pe.x)):null}function oe(ce,Pe){return o()?ce==="gas"?(ee={control:ce,a0:be(Pe),v0:c.llave,x0:Pe.clientX},v=null,!0):ce==="aire"?(ee={control:ce,x0:Pe.clientX,v0:c.collarin},x=null,!0):ce==="cerillo"&&c.cerillo!=="guardado"?(ee={control:ce,x0:Pe.clientX,y0:Pe.clientY,movio:!1},m=null,!0):!1:!1}function ye(ce){if(ee){if(ee.control==="gas"){let Pe=be(ce);if(Pe===null||ee.a0===null){He(ee.v0+(ce.clientX-ee.x0)*.7);return}let Ge=Pe-ee.a0;Ge=(Ge+540)%360-180,He(ee.v0+Ge)}else if(ee.control==="aire")ve(ee.v0+(ce.clientX-ee.x0)*.6);else if(ee.control==="cerillo"){let Pe=re().clone();if(Y(ce),t.getWorldDirection(Ce),Xe.setFromNormalAndCoplanarPoint(Ce,Pe),we.ray.intersectPlane(Xe,z)){let Ge=l?.(z.clone().sub(te.clone().multiplyScalar(1.45).applyQuaternion(B)));Ge&&z.add(Ge),O(z,B),c.cerillo="encendido_lejos",ee.movio=!0,s()}}}}function ze(){if(!ee)return;let ce=ee;ee=null,ce.control==="cerillo"&&ce.movio&&(ie(Ce).distanceTo(re())<.03?le():$e())}function $e(){N.updateMatrixWorld(!0),b={t0:performance.now(),de:ie().clone(),q0:k.quaternion.clone(),y:N.getWorldPosition(new w).y+.002},c.cerillo="guardado",p=0,W.visible=!1,dn(15),a("Se te cayó el cerillo y se apagó. Raspa otro y llévalo sin soltarlo hasta la boca del tubo.",3500),s()}function Ze(ce){return o()?ce==="cerillo"?c.cerillo==="guardado"?Ae():!1:ce==="gas"?(rt(),!0):ce==="aire"?(nt(),!0):ce==="mechero"?c.cerillo==="encendido_lejos"?le():c.tubo_caliente?(Ee(),!0):!1:!1:!1}function Qe(ce){let Pe=!1;for(let Mt of Object.keys(u))u[Mt]-=ce,u[Mt]<=0&&(delete u[Mt],Mt!=="huele_a_gas"&&(c[Mt]=!1),Pe=!0);if(v){let Mt=v.meta-c.llave,Dt=220*ce;He(Math.abs(Mt)<=Dt?v.meta:c.llave+Math.sign(Mt)*Dt),c.llave===v.meta&&(v=null),Pe=!0}if(x){let Mt=x.meta-c.collarin,Dt=160*ce;ve(Math.abs(Mt)<=Dt?x.meta:c.collarin+Math.sign(Mt)*Dt),c.collarin===x.meta&&(x=null),Pe=!0}let Ge=me();Ge>0&&!c.encendido?c.gas_suelto_s+=ce:Ge===0?c.gas_suelto_s=Math.max(0,c.gas_suelto_s-ce/2):c.gas_suelto_s=0,c.gas_suelto_s>10&&!c.huele_a_gas&&(c.huele_a_gas=!0,a("Huele a gas: la llave está abierta y no hay flama. Ciérrala (palanca cruzada) y espera a que se ventile."),dn(30),Pe=!0),c.huele_a_gas&&c.gas_suelto_s<4&&(c.huele_a_gas=!1,Pe=!0),Ge>0&&!c.encendido&&c.gas_suelto_s>2&&!y&&c.cerillo==="guardado"&&(y=!0,a("Se oye el gas salir y no hay flama: ciérralo. El cerillo encendido va primero, luego se abre el gas.")),Ge===0&&(y=!1),Ge>0&&!c.encendido&&c.cerillo==="encendido_en_la_boca"&&(c.encendido=!0,g=0,_=0,c.gas_suelto_s>3?(Te=0,_e=.05+Math.min(.12,c.gas_suelto_s*.012),T("llamarada"),dn(60),ha("mechero/encendido",1),Se.style.transition="none",Se.style.opacity="1",requestAnimationFrame(()=>{Se.style.transition="opacity .6s ease-out",Se.style.opacity="0"}),a("¡Llamarada! Se juntó gas antes de acercar el cerillo. Primero el cerillo encendido en la boca y luego se abre el gas, despacio.")):ha("mechero/encendido",.4),c.gas_suelto_s=0,Pe=!0),c.encendido&&Ge===0&&(c.encendido=!1,d=0,Pe=!0),c.cerillo!=="guardado"&&(p-=ce,c.encendido&&g>=0&&(g+=ce)>1.2?(xe(),g=-1,Pe=!0):(p<=0&&(xe(),T("cerillo_consumido"),dn(30),a("¡Ay! El cerillo se consumió hasta los dedos. Enciéndelo solo cuando ya vayas a abrir el gas.")),Pe=!0));let Xn=c.tipo_de_flama;c.tipo_de_flama=Z(),c.tipo_de_flama==="calada"&&Xn!=="calada"&&(T("flama_calada"),ha("mechero/encendido",.5),a("La flama se metió al tubo (se «caló»): arde abajo, junto a la boquilla, y el tubo se pone al rojo. Cierra el gas y vuelve a encender con menos aire.")),c.tipo_de_flama==="sopla"?(_+=ce,_>2.5&&(c.encendido=!1,c.tipo_de_flama="apagada",T("flama_sopla"),d=0,y=!0,a("Demasiado aire: la flama se despegó de la boca y se apagó, pero el gas sigue saliendo. Cierra la llave."))):_=0,Xn!==c.tipo_de_flama&&(Pe=!0),c.encendido?(f+=ce*(c.tipo_de_flama==="calada"?7:1),d=0):(d+=ce,d>120&&(f=0));let Xt=c.encendido?f>=20:f>=20&&d<=120;Xt!==c.tubo_caliente&&(c.tubo_caliente=Xt,Pe=!0),(c.encendido||c.gas_suelto_s>0||Te>=0||m||b)&&(Pe=!0),Ge>0&&!c.encendido&&da("mechero/gas",.25+.6*Ge);let Wt=c.tipo_de_flama,fn=I();return Wt==="azul"||Wt==="luminosa"||Wt==="sopla"?(da("mechero/flama",(.3+.45*Ge)*(1-.55*Math.min(1,fn/.6))),fn>.12&&da("mechero/rugido",Math.min(1,(fn-.12)/.7)*(.35+.65*Ge)*(Wt==="sopla"?1.25:1))):Wt==="calada"&&da("mechero/flama",.38),Pe}function pt(ce){let Pe=c.tipo_de_flama,Ge=me(),Xn=I(),Xt=E(),Wt=Je=>1+Je*Math.sin(ce/53)*Math.sin(ce/31);if(h.mechero_llave_palanca.rotation.y=-Jt.degToRad(c.llave),h.mechero_collarin.rotation.y=Jt.degToRad(c.collarin),q.malla.visible=Pe==="azul"||Pe==="luminosa"||Pe==="sopla",q.malla.visible){let Je=Jt.smoothstep(Xn,.05,.6),At=Pe==="sopla"?1:0;q.poner({base:re(),tms:ce,camara:t,mezcla:Je,sopla:At,alto:Jt.lerp(.15*Xt,.062*Xt,Je)*(1-.2*At),ancho:Jt.lerp(.0125,.0082,Je)*(.75+.25*Xt),cono:Jt.smoothstep(Xn,.15,.7)*(1-.3*At),conoAlto:.027*Xt,despegue:At?.01+.004*Math.sin(ce/40)+.002*Math.sin(ce/17):0})}ue.visible=Pe==="calada",ue.visible&&U.poner({base:h.mechero_esprea.getWorldPosition(Ce).add(new w(0,.003,0)),tms:ce,camara:t,mezcla:1,alto:.012*Wt(.1),ancho:.003,cono:.7,conoAlto:.005});let fn=c.tubo_caliente?Pe==="calada"?.55:c.encendido?.12:.12*Math.max(0,1-d/120):0;if(Me.visible=fn>.01,Me.visible&&(h.mechero_canon.getWorldPosition(Me.position),Me.position.y+=.035,he.opacity=fn),m){let Je=Math.min(1,(ce-m.t0)/m.dur),At=Je*Je*(3-2*Je),tn=j(),ii=Je<.5?m.de.clone().lerp(m.lija,Math.min(1,Je*2.2)):m.lija.clone().lerp(tn,(Je-.5)*2);Je>.5&&(ii.y+=Math.sin((Je-.5)*2*Math.PI/2)*.02);let xa=m.q0.clone().slerp(B,At);O(ii,xa),Je>=1&&(m=null)}else if(b){let Je=Math.min(1,(ce-b.t0)/350),At=b.de.clone();At.y+=(b.y-At.y)*Je*Je,O(At,b.q0.clone().slerp(K.clone().set(0,0,0,1),Je)),ce-b.t0>1400&&xe()}else c.cerillo==="encendido_lejos"&&!ee&&k.parent===e&&ie(Ce).distanceTo(j())>.2&&O(j(),B);if(W.visible=c.cerillo!=="guardado"&&(!m||ce-m.t0>m.dur*.55),W.visible){let Je=Math.max(.35,p/vu),At=ie();At.y-=.002,X.poner({base:At,tms:ce,camara:t,mezcla:.12,alto:.024*Je,ancho:.0042*(.7+.3*Je),cono:0,conoAlto:0})}let Mt=Math.min(1,c.gas_suelto_s/10),Dt=re();if(ge.forEach((Je,At)=>{if(Je.visible=Mt>.02,!Je.visible)return;let tn=(Je.userData.f+ce/4200)%1;Je.position.set(Dt.x+Math.sin(At*2.1+ce/1800)*.012*tn,Dt.y+.004+.06*tn,Dt.z+Math.cos(At*1.7)*.01*tn);let ii=.02+.07*tn*(.5+Mt);Je.scale.set(ii,ii,1),Je.material.opacity=.32*Mt*Math.sin(tn*Math.PI)}),Te>=0){Te+=16;let Je=Te/700;if(pe.visible=Je<1,pe.visible){pe.position.copy(Dt).add(Ce.set(0,.02+.03*Je,0));let At=_e*(.4+1.4*Math.sqrt(Je));pe.scale.set(At,At*1.2,1),pe.material.opacity=.95*(1-Je)}else Te=-1}}function Rt(ce={}){m=null,v=null,x=null,ee=null,Te=-1,pe.visible=!1;for(let Pe of Object.keys(u))delete u[Pe];Object.assign(c,ws,Object.fromEntries(Object.entries(ce).filter(([Pe])=>Pe in ws))),f=c.tubo_caliente?25:0,d=1e9,_=0,g=-1,y=!1,c.encendido&&c.llave===0&&(c.llave=90),xe(),c.tipo_de_flama=Z(),s()}function G(ce=!c.encendido){if(!ce){v=null,He(0),c.encendido&&(c.encendido=!1,c.tipo_de_flama="apagada",d=0),s();return}if(!c.encendido){if(c.huele_a_gas){Ae();return}c.gas_suelto_s=0,c.cerillo==="guardado"&&(Ae(),m=null),le(),He(90,!1),ve(60,!1),c.encendido=!0,g=0,_=0,c.tipo_de_flama=Z(),ha("mechero/encendido",.4),s()}}return{Q:c,paso:Qe,dibujar:pt,reiniciar:Rt,flama:()=>q.malla.visible?q.malla:null,cayendo:()=>!!b,empezar:oe,mover:ye,soltar:ze,arrastrando:()=>!!ee,tocarPieza:Ze,encenderCerillo:Ae,acercarCerillo:le,ponerCerillo:O,guardarCerillo:xe,gas:rt,aire:nt,mechero:G,puntoBoca:re,cabezaMundo:ie,ponerLlave:ce=>{v=null,He(ce)},ponerAire:ce=>{x=null,ve(ce)},asentarLlave:()=>{c.llave>0&&c.llave<hf?He(0):c.llave>87&&c.llave<90&&He(90)},cerilloEstado:()=>({prendido:c.cerillo!=="guardado"&&W.visible,quemado:c.cerillo==="guardado"?0:Math.min(1,Math.max(0,1-p/vu)),cabeza:ie()}),calor:()=>c.tipo_de_flama==="azul"?1:c.tipo_de_flama==="luminosa"?.35:c.tipo_de_flama==="sopla"?.5:c.tipo_de_flama==="calada"?.1:0}}$0(["termometro"]);var P_=new xt,yu=new w;function yT(i,e){for(let t=i;t;t=t.parent)if(t.name&&e[t.name])return e[t.name];return P_.setFromObject(i),P_.getSize(yu),Math.max(yu.x,yu.y,yu.z)<.02?6e-4:8e-4}b_("termómetro");var $=i=>document.getElementById(i),mr=(i,e,t)=>Math.min(t,Math.max(e,i)),k_=i=>i*i*(3-2*i),wu=new URLSearchParams(location.search).get("captura"),MT=["termometro","soporte","vaso","mechero"],ST=MT.map(i=>fetch(`${i}.glb`).then(e=>{if(!e.ok)throw new Error(`modelo ${i}`);return e.arrayBuffer()})),ET=t_("termometro.json"),Lu=.001,Iu=105,TT=.282,wT=.211,L_=8,AT=3,RT=34,CT=4,z_=20,_a=new w(.13,0,.13),PT=.24,C={alto:Iu,sujeto:"pinza",volumen_del_vaso:200,temperatura_del_agua:23,hielo:0,...ws,hollin:!1,vaso_estrellado:!1,real:23,temperatura_del_bulbo:23,ojos:80,columna_cortada:!1,revisado:!1,avisado:!1,dedo_en_bulbo:!1,respondio:!1,anotando:!1,respuesta:"nada",respuestas_dadas:0,lecturas_bien:0,lecturas_anotadas:0,lecturas_en_ebullicion:0,toco_el_vaso:!1,en_la_orilla:!1,enfriado_al_aire:!0,guardado:!1,errores_de_paralaje:0,errores_de_cuidado:0,minuto:0,estable:!0,estrellado:!1,anotaciones:[],minAnotado:-1,ambiente:23,ebullicion:93,ojosMeta:null,modo:"normal",conocer:!1},LT={...C},yt=null,G_={llave:z_,tibia:40,hielo:0};function va(){let i=Is(),e={};for(let t of Object.keys(yt?.inicial||{}))t in C&&(e[t]=C[t]);return Object.assign(e,{lectura:H_(),temperatura_del_bulbo:C.temperatura_del_bulbo,inmersion_mm:i,toca:xf()?"fondo":"nada",estable:C.estable,respondio:C.respondio,anotando:C.anotando,respuesta:C.respuesta,sujeto:C.sujeto,ojos:C.ojos,de_cerca:C.modo==="ocular"}),yt?yt.derivar(e):e}var H_=()=>+(C.real+(C.columna_cortada?CT:0)).toFixed(2),Vi=[[0,.0026],[25,.01084],[50,.01852],[75,.02619],[100,.03387],[125,.04154],[150,.04922],[175,.05689],[200,.06457],[225,.07224],[250,.07992],[275,.08747]];function V_(i){for(let e=1;e<Vi.length;e++)if(i<=Vi[e][0]){let[t,n]=Vi[e-1],[r,a]=Vi[e];return n+(a-n)*(i-t)/(r-t)}return Vi[Vi.length-1][1]}var Du=()=>C.volumen_del_vaso>0?(V_(C.volumen_del_vaso)-Vi[0][1])/Lu:0,Is=()=>C.sujeto==="pinza"?+Math.max(0,Du()-C.alto).toFixed(1):0,xf=()=>C.sujeto==="pinza"&&C.alto<=.5,j_={azul:1,sopla:.5,luminosa:.35},Mu=()=>C.volumen_del_vaso>0&&!C.vaso_estrellado&&j_[C.tipo_de_flama]||0,qn=()=>Mu()>0,yf=()=>!!j_[C.tipo_de_flama],mf=()=>qn()&&C.temperatura_del_agua>=C.ebullicion-.05,ma=w_({alCambiar:(i,e)=>{Bt.setPixelRatio(e.dpr()),i.contornoMin>0&&pn.children.length&&uf(pn,i.contornoMin),ul(),dt()}}),Bt=new tu({antialias:ma.p.antialias,alpha:!0,preserveDrawingBuffer:wu==="portada"});Bt.setPixelRatio(ma.dpr());Bt.setClearColor(0,0);var pn=new io,bt=new zt(30,1,.005,10),IT=new w(-.5,.78,.55).normalize(),sn,cl=null,Ps=null,Cn=null,fl="completa",ba=!1,bi=!0,dt=()=>{bi=!0};function Su(i){let e=Jt.degToRad(bt.fov),t=2*Math.atan(Math.tan(e/2)*bt.aspect);return i/Math.sin(Math.min(e,t)/2)*(bt.aspect<1?.72:1.04)}var DT=new w;function NT(){let i=ft.termometro;return i.updateMatrixWorld(!0),DT.set(0,.085+(mr(H_(),-10,110)+10)*.0015833,.0013).applyMatrix4(i.matrixWorld)}function Au(i){let e=(n,r,a,s)=>{let o=new w(...n);return{p:o.clone().addScaledVector(new w(...r).normalize(),Su(bt.aspect<1&&s||a)),t:o}};if(i==="completa")return e([.03,.31,.03],[.42,.32,1],.33,.37);if(i==="mechero")return e([.12,.12,-.08],[.5,.42,1],.19);if(i==="estuche")return e([_a.x,.03,_a.z],[.1,1.2,1],.17);if(!ft.termometro)return e([.03,.3,.02],[.42,.32,1],.33);if(i==="bulbo"){let n=ft.termometro.getWorldPosition(new w).add(new w(0,.03,0));return{p:n.clone().addScaledVector(new w(.35,.25,1).normalize(),Su(.06)),t:n}}let t=NT().clone();return{p:t.clone().add(new w(0,C.ojos*Lu,Su(.045))),t}}function Mf(i){bt.position.copy(i.p),sn&&(sn.target.copy(i.t),sn.update()),bt.lookAt(i.t)}function W_(i,e){if(!e){Mf(i),Cn=null;return}Cn={t0:performance.now(),dur:e,p0:bt.position.clone(),p1:i.p,q0:sn.target.clone(),q1:i.t}}function gr(i,e=!1){ul(),ba=!1,fl=i,document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===i))),W_(Au(i),e?0:850)}function ul(){let i=$("lienzo"),e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;Bt.setSize(e,t,!1),Bt.domElement.style.width=`${e}px`,Bt.domElement.style.height=`${t}px`,bt.aspect=e/t,bt.updateProjectionMatrix(),dt()}var ft={},hl=[],Rs=[],rl={},df={};function OT(i){return i?i.startsWith("termometro")||i.startsWith("soporte_pinza")||i==="estuche"?"termo":i.startsWith("vaso")?"servir":i.startsWith("mechero_caja_cerillos")||i.startsWith("mechero_cerillo")?"cerillo":i.startsWith("mechero_llave")?"gas":i.startsWith("mechero_collarin")?"aire":i.startsWith("mechero_flama")?null:i.startsWith("mechero")?"mechero":null:null}var I_={conocer:["termometro"],mirar:["termometro"],leer:["termometro"],anotar:["termometro"],sujetar:["termometro"],bajar:["termometro","soporte_pinza"],guardar:["termometro","estuche"],servir:["vaso_cuerpo"],cerillo:["mechero_caja_cerillos","mechero_cerillo"],gas:["mechero_llave_palanca"],aire:["mechero_collarin"]},fr=[],Sf=null,Ht=null,dl=null,Ef=.09,zr=0,Cs=0,Qo=0,q_=[],X_=[],K_=[],jt=null,gf=null,kr=null,fa=null,el=null,As=.03,ga=0,tl=0,nl=null,pa=null,Zo=null;function Y_(i){for(;i;){if(fr.some(e=>e.nodo===i.name))return i.name;i=i.parent}return null}function Tf(i){for(;i;){if(i.name&&(ft[i.name]||i.name==="estuche"))return i.name;i=i.parent}return null}function _f(i){let e=new xt;return i.updateMatrixWorld(!0),i.traverse(t=>{t.isMesh&&Tf(t.parent)===i.name&&e.expandByObject(t)}),e}var FT=i=>i.material?.userData?.tipo;function UT(i){let[e,t,n,r]=i;for(let m of i)pn.add(m),m.traverse(b=>{/^(termometro|soporte|vaso|mechero)/.test(b.name)&&(ft[b.name]=b)});for(let m of Object.keys(I_))rl[m]={material:vs(),mallas:[]};let a=[];for(let m of i)m.traverse(b=>{b.isMesh&&a.push(b)});for(let m of a){let b=m.material,v=Tf(m);m.material=la(b);let x=FT(m);if(x==="flama"){m.material=new Vt({color:"#"+b.userData.cv_hex,transparent:!0,opacity:.8,blending:Ni,depthWrite:!1}),m.material.userData.tipo="flama",m.raycast=()=>{};continue}if(x==="liquido"){m.material.transparent=!0,m.material.depthWrite=!1,m.material.uniforms.uOpacidad.value=.5,m.renderOrder=1,m.raycast=()=>{};continue}hl.push(m),v&&(x==="toon"||x==="metal"||x==="coral")&&zi(m,yT(m,{soporte_base:.0011,soporte_varilla:.0011,mechero_base:.0011}));for(let[y,M]of Object.entries(I_)){let S=x==="vidrio"?null:M.find(F=>{let R=m;for(;R;){if(R.name===F)return!0;R=R.parent}return!1});if(!S)continue;let P=zi(m,.0017,rl[y].material);P.visible=!1,P.renderOrder=2,P.userData.nodo=S,rl[y].mallas.push(P)}}for(let m of Object.keys(ft))df[m]={p:ft[m].position.clone(),q:ft[m].quaternion.clone()};t.updateMatrixWorld(!0);let s=new xt().setFromObject(t);t.position.y=-s.min.y,ft.soporte_anillo.position.y=wT,t.updateMatrixWorld(!0),Cs=_f(ft.soporte_tela).max.y,Qo=_f(ft.soporte_base).max.y,n.position.set(0,Cs,0),zr=Cs+Vi[0][1],r.position.set(0,Qo,0),ft.mechero_llave_gas.position.y=df.mechero_llave_gas.p.y-Qo;for(let m of["mechero_caja_cerillos","mechero_cerillo"])ft[m]&&(ft[m].position.y=df[m].p.y-Qo,ft[m].position.x+=.02);dl=ft.vaso_liquido,n.updateMatrixWorld(!0),Ef=new xt().setFromObject(dl).max.y-Cs;for(let m of["vaso_arena","vaso_sal"])ft[m].visible=!1;for(let m of["mechero_flama_azul","mechero_flama_cono","mechero_flama_amarilla"])ft[m].visible=!1;Ht=ft.termometro;let o=new lt(new hi(.62,.002,.52),la({name:"mesa_t",userData:{cv_tipo:"toon",cv_hex:"C9CFD8"}}));o.position.set(.03,-.0011,-.02),pn.add(o),Zo=new Dn,Zo.name="estuche";let l=la({name:"estuche_t",userData:{cv_tipo:"toon",cv_hex:"2F4A6B"}}),c=la({name:"estuche_fondo",userData:{cv_tipo:"toon",cv_hex:"D9D2C3"}});for(let[m,b,v,x,y,M,S]of[[.33,.004,.034,0,.002,0,l],[.322,.001,.026,0,.0045,0,c],[.33,.014,.004,0,.007,.015,l],[.33,.014,.004,0,.007,-.015,l],[.004,.014,.034,.163,.007,0,l],[.004,.014,.034,-.163,.007,0,l]]){let P=new lt(new hi(m,b,v),S);P.position.set(x,y,M),S===l&&zi(P,6e-4),Zo.add(P),hl.push(P)}Zo.position.copy(_a),pn.add(Zo);let u=la({name:"piel_t",userData:{cv_tipo:"toon",cv_hex:"D9A07A"}});nl=new Dn;for(let[m,b,v]of[[-.008,.006,.4],[.008,.006,-.4],[0,-.008,0]]){let x=new lt(new Jr(.0055,.024,4,10),u);x.position.set(m,.29,b),x.rotation.z=v,zi(x,6e-4),nl.add(x)}nl.visible=!1,Ht.add(nl),pa=new lt(new Jr(.0062,.03,4,10),u),pa.position.set(0,.008,.012),pa.rotation.x=Math.PI/2,zi(pa,6e-4),pa.visible=!1,Ht.add(pa);let h=new Vt({visible:!1}),p=new lt(new di(.012,.012,.31,10),h);p.position.y=.152,p.userData.nombre="termometro_cuerpo",Ht.add(p),Rs.push(p);let f=new lt(new Rr(.03,10,8),h);f.userData.nombre="mechero_llave_palanca",ft.mechero_llave_palanca.add(f),Rs.push(f);let d=new lt(new di(.016,.016,.03,12),h);d.position.y=.01,d.userData.nombre="mechero_collarin",ft.mechero_collarin.add(d),Rs.push(d);let _=new lt(new Rr(.016,10,8),h);_.position.x=.018,_.userData.nombre="mechero_cerillo",ft.mechero_cerillo.add(_),Rs.push(_),BT();let g=la({name:"hielo_t",userData:{cv_tipo:"vidrio",cv_hex:"EEF7FF"}});for(let m=0;m<4;m++){let b=new lt(new hi(.016,.014,.016),g);b.rotation.set(.3*m,.7*m,.2),b.userData={x:[-.016,.014,-.004,.019][m],z:[.012,.01,-.017,-.01][m]},b.visible=!1,pn.add(b),K_.push(b)}jt=C_({partes:ft,escena:pn,camara:bt,lienzo:Bt.domElement,contenedor:$("escena"),aviso:kt,cambio:dt,activo:()=>C.modo==="normal"})}function BT(){let i=new xt().setFromObject(dl).getSize(new w);As=Math.min(i.x,i.z)/2;let e=_f(ft.vaso_cuerpo),t=e.getSize(new w),n=Math.max(t.x,t.z)/2,r=new Rr(1,8,6),a=new Vt({color:"#f4fbff",transparent:!0,opacity:.7,depthWrite:!1});for(let u=0;u<40;u++){let h=u<14,p=h?u*.45:u*2.39996,f=h?As*.96:As*.8*Math.sqrt(u*.618%1),d=new lt(r,a);d.userData={x:Math.cos(p)*f,z:Math.sin(p)*f,f:u*.37%1,k:.6+u*.29%1*.8,h:u*.53%1,pared:h},d.raycast=()=>{},d.visible=!1,d.renderOrder=2,pn.add(d),q_.push(d)}let s=xu("255,255,255");for(let u=0;u<12;u++){let h=new Tr(new ir({map:s,transparent:!0,opacity:0,depthWrite:!1}));h.userData={f:u/12,x:Math.cos(u*2.4)*As*.5,z:Math.sin(u*2.4)*As*.5},h.visible=!1,h.raycast=()=>{},pn.add(h),X_.push(h)}let o=As;gf=new lt(new es([new ae(o-.0032,0),new ae(o-.0016,3e-4),new ae(o-6e-4,.0011),new ae(o-1e-4,.0024)],48),new Vt({color:"#cfe6f7",transparent:!0,opacity:.75,side:Yt,depthWrite:!1})),kr=new lt(new Ja(o-.003,40),new Vt({color:"#d9ecf8",transparent:!0,opacity:.28,depthWrite:!1})),kr.rotation.x=-Math.PI/2;for(let u of[gf,kr])u.raycast=()=>{},u.renderOrder=2,u.visible=!1,pn.add(u);fa=new lt(new di(n+4e-4,n+4e-4,.014,40,1,!0),new Vt({color:"#1d1b1a",transparent:!0,opacity:0,depthWrite:!1})),fa.position.set(0,e.min.y+.007,0),fa.raycast=()=>{},fa.visible=!1,pn.add(fa);let l=[],c=n+6e-4;for(let u=0;u<5;u++){let h=-.9+u*.32,p=e.min.y+.004;for(let f=0;f<6;f++){let d=h+Math.sin(u*7+f*3)*.08,_=p+.006+(u+f)%3*.003;l.push(new w(Math.sin(h)*c,p,Math.cos(h)*c),new w(Math.sin(d)*c,_,Math.cos(d)*c)),h=d,p=_}}el=new sr(new mt().setFromPoints(l),new Ci({color:"#3a3f46"})),el.visible=!1,el.raycast=()=>{},pn.add(el)}function kT(i,e){let t=C.volumen_del_vaso>0&&!C.vaso_estrellado,n=C.temperatura_del_agua,r=C.ebullicion,a=Math.max(.004,e-zr),s=t&&mf(),o=t?mr((n-40)/30,0,1):0,l=t&&qn()?mr((n-72)/(r-72),0,1):0;q_.forEach((u,h)=>{let p=u.userData;if(p.pared){u.visible=h<Math.round(14*o*(s?.3:1)),u.visible&&(u.scale.setScalar(6e-4*p.k),u.position.set(p.x,zr+.002+p.h*(a-.004),p.z));return}let f=0,d=0;if(s)d=(p.f+i/(700*p.k))%1,f=(.0012+.0016*p.k)*(.6+.6*d);else if(l>0&&h-14<Math.round(26*l)){d=(p.f+i/(1100*p.k))%1;let _=.25+.5*l;f=d<_?(9e-4+7e-4*p.k)*(1-d/_):0}u.visible=f>1e-4,u.visible&&(u.scale.setScalar(f),u.position.set(p.x+Math.sin(i/180+h)*6e-4,zr+.002+(a-.003)*d,p.z))});let c=t?s?1:mr((n-85)/(r-85),0,1)*.35:0;X_.forEach(u=>{if(u.visible=c>.01,!u.visible)return;let h=(u.userData.f+i/3200)%1,p=.012+.05*h;u.position.set(u.userData.x+Math.sin(i/900+u.userData.f*9)*.006*h,e+.004+.09*h,u.userData.z),u.scale.set(p,p*1.3,1),u.material.opacity=.42*c*Math.sin(Math.PI*h)*(1-.3*h)});for(let u of[gf,kr])u.visible=t,u.position.set(0,e+(u===kr?1e-4:-2e-4),0);s?(kr.scale.set(1+.02*Math.sin(i/60),1+.02*Math.cos(i/47),1),kr.position.y+=6e-4*Math.sin(i/37)):kr.scale.set(1,1,1),fa.visible=ga>.02,fa.material.opacity=Math.min(.85,ga),el.visible=C.vaso_estrellado}function zT(i){C.tipo_de_flama==="luminosa"&&C.volumen_del_vaso>0&&!C.vaso_estrellado&&(ga=Math.min(1,ga+i/8),ga>.25&&(C.hollin=!0)),yf()&&C.volumen_del_vaso<=0&&!C.vaso_estrellado?(tl+=i,tl>4&&(C.vaso_estrellado=!0,tl=0,jn.crujido(),dn(40),kt("¡Crac! El vaso vacío se estrelló con la flama. Apaga el mechero y pon otro vaso en «Vaso»: el agua va antes de encender."))):tl=0}var xn=null,Mi=null;function GT(i=C.sujeto){return i==="pinza"?{p:new w(0,zr+C.alto*Lu,0),r:new ln(0,0,0)}:i==="mano"?{p:new w(.05,zr+.12,.13),r:new ln(.12,0,-.18)}:{p:new w(_a.x-.152,.0095,_a.z),r:new ln(0,0,-Math.PI/2)}}function Eu(i,e=650){let t={p:Ht.position.clone(),q:Ht.quaternion.clone()};C.sujeto=i,xn={t0:performance.now(),dur:e,de:t},dt()}var pf=new It;function HT(i){if(!Ht)return;let e=va(),t=GT();if(Mi){let r=Math.min(1,(i-Mi.t0)/1600),a=_a.z+(PT-_a.z)*Math.min(1,r*1.6),s=Math.max(0,r*1.6-1)/.6;t={p:new w(.03,.0035-.25*s*s,a+.04*s),r:new ln(r*9,0,-Math.PI/2)},r>=1&&qT()}if(pf.setFromEuler(t.r),xn){let r=Math.min(1,(i-xn.t0)/xn.dur),a=k_(r);Ht.position.lerpVectors(xn.de.p,t.p,a),Ht.position.y+=Math.sin(r*Math.PI)*.04,Ht.quaternion.slerpQuaternions(xn.de.q,pf,a),r>=1&&(xn=null,jn.pinza())}else Ht.position.copy(t.p),Ht.quaternion.copy(pf);nl.visible=C.sujeto==="mano"&&!xn,pa.visible=C.dedo_en_bulbo,C.sujeto==="pinza"&&!xn&&(ft.soporte_pinza.position.y=Ht.position.y+TT-ft.soporte.position.y),ft.termometro_columna.scale.y=(.085+(mr(e.lectura,-10,110)+10)*.0015833-.015)/(.275-.015),dl.visible=C.volumen_del_vaso>0,dl.scale.y=Math.max(.001,(V_(C.volumen_del_vaso)-Vi[0][1])/(Ef-Vi[0][1]));let n=zr+Du()*Lu;jt.dibujar(i),kT(i,n),K_.forEach((r,a)=>{r.visible=C.hielo>0&&C.volumen_del_vaso>0&&a<Math.ceil(C.hielo/.75),r.position.set(r.userData.x,n-.003,r.userData.z)})}var ml=23,xi=[];function J_(i){if(C.volumen_del_vaso<=0)return;let e=C.temperatura_del_agua;if(C.hielo>0?(C.hielo=Math.max(0,C.hielo-i*(qn()?Mu():.06)),e=0):qn()?e=Math.min(C.ebullicion,110-(110-e)*Math.exp(-i*Mu()/5)):e=C.ambiente+(e-C.ambiente)*Math.exp(-i/25),C.temperatura_del_agua=e,qn()&&C.hielo<=0&&e>=C.ebullicion-.01){let t=C.volumen_del_vaso;C.volumen_del_vaso=Math.max(0,t-VT*Mu()*i),t>60&&C.volumen_del_vaso<=60&&kt("Queda poca agua: se está yendo en vapor. Apaga el mechero o sirve más antes de que el vaso se quede seco.")}}var VT=8;function gl(){let i=C.ambiente;if(C.dedo_en_bulbo)return RT;if(C.sujeto!=="pinza"||C.volumen_del_vaso<=0)return i;let e=Is(),t=mr(e/14,0,1),n=C.temperatura_del_agua,r=n-(e<76?2*((76-e)/76)*(n-i)/(100-i):0);return xf()&&qn()&&(r=n+6),i+(r-i)*t}function jT(i,e){if(!$("respuesta").hidden)return!1;let n=i/1e3,r=C.real,a=C.temperatura_del_agua;zT(n),(qn()||C.minuto>0)&&(C.minuto+=qn()?n/L_:0),J_(qn()?n/L_:n/60);let s=gl();for(ml=s,C.temperatura_del_bulbo=s,C.real+=(s-C.real)*(1-Math.pow(.5,n/AT)),Math.abs(s-C.real)<.004&&(C.real=s),xi.push([e,C.real]);xi.length>2&&xi[1][0]<=e-3e3;)xi.shift();if(C.estable=e-xi[0][0]>=2900?Math.abs(C.real-xi[0][1])<.2:xi.every(([,o])=>Math.abs(o-C.real)<.05)&&Math.abs(s-C.real)<.05,C.real>35?C.enfriado_al_aire=!1:Is()===0&&Math.abs(C.real-C.ambiente)<2&&(C.enfriado_al_aire=!0),xf()&&qn()&&(C.toco_el_vaso=!0),C.ojosMeta!==null){let o=C.ojosMeta-C.ojos,l=160*n;return C.ojos=Math.abs(o)<=l?C.ojosMeta:C.ojos+Math.sign(o)*l,C.ojos===C.ojosMeta&&(C.ojosMeta=null),!0}return Math.abs(C.real-r)>1e-4||Math.abs(C.temperatura_del_agua-a)>1e-5||qn()||C.dedo_en_bulbo||C.volumen_del_vaso>0&&C.temperatura_del_agua>85||yf()}function Ru(){if(C.volumen_del_vaso<=0){kt("El vaso está vacío: sirve agua primero.");return}if(!qn()&&C.minuto===0){kt("Enciende el mechero: la tabla cuenta desde que se enciende.");return}let i=Math.floor(C.minuto);J_(i+1-C.minuto),C.minuto=i+1,In(),jn.interruptor()}var $_=4500,D_=0;function kt(i,e=$_){let t=C.modo==="ocular"?$("o-aviso"):$("aviso");C.modo==="ocular"?t.textContent=i:$("aviso-texto").textContent=i,t.hidden=!1,clearTimeout(D_),D_=setTimeout(_l,e)}function _l(){$("aviso").hidden=!0,$("o-aviso").hidden=!0}var Ls=[],wf={toca_el_fondo:()=>"¡El bulbo toca el fondo! Mide el vidrio caliente, no el agua: la columna brinca. Súbelo un poco.",medio_sumergido:()=>"Con el bulbo casi fuera del agua marca el aire, no el agua. Bájalo: el bulbo entero dentro.",paralaje:i=>`Leíste con los ojos ${i.ojos>0?"arriba":"abajo"} de la columna: la raya parece otra. Mira cómo cambia al bajar a nivel.`,leer_antes:()=>"La columna todavía se mueve: espera a que se detenga para leer.",sacarlo_para_leer:()=>"Fuera del agua la columna ya está bajando: esa lectura no es la del agua. Regrésalo y léelo dentro.",tocar_el_bulbo:()=>"¡Tu dedo calienta el bulbo! La columna sube hacia 34 °C. Tómalo por arriba, nunca por el bulbo.",choque_termico:()=>"¡Crac! Lo metiste caliente al agua fría: el vidrio del bulbo se estrelló. Déjalo enfriar al aire antes.",orilla:()=>"Acostado en la orilla rueda… y cae. Se rompió: no recojas el vidrio con la mano, avisa. Déjalo en su estuche.",columna_cortada:()=>"La columna está cortada (tiene un hueco): marca varios grados de más. No midas con él: avisa."},bf=["sacarlo_para_leer","medio_sumergido","paralaje","leer_antes","columna_cortada"],WT=["gas_antes","fuga","cerillo_consumido","calada","sopla","tocar_caliente","vaso_vacio"];wf.calentar_con_amarilla=()=>"La flama amarilla deja hollín negro en el vaso y casi no calienta: gira el collarín hasta que la flama sea azul.";function Z_(i,e=!1){for(let t of Ls){let n=(e||!bf.includes(t.id))&&!!t.f(i);n&&!t.activo&&(t.cuenta&&(ji.error(t.id),C.errores_de_cuidado++),!bf.includes(t.id)&&!WT.includes(t.id)&&(kt(wf[t.id]?.(i)||t.consecuencia),dn(30)),t.id==="toca_el_fondo"&&Zp("termometro"),t.id==="choque_termico"&&(C.estrellado=!0,jn.crujido()),t.id==="paralaje"&&(C.errores_de_paralaje++,C.ojosMeta=0,jn.pinza()),dt()),t.activo=n}}function In(){C.respondio=!1,C.anotando=!1,dt()}function bl(i,e=!1){if(C.sujeto!=="pinza")return;let t=+mr(i,0,Iu).toFixed(1);t!==C.alto&&(Math.floor(t/5)!==Math.floor(C.alto/5)&&jn.trinquete(.3),t===0&&C.alto>0&&(Zp("termometro",{gan:.8}),dn(15)),C.alto=t,In(),e&&dt())}function Q_(){xn||Mi||(C.sujeto==="mesa"?(C.guardado=!1,C.en_la_orilla=!1,C.alto=Iu,Eu("pinza")):C.sujeto==="mano"?Eu("pinza"):Is()>0?(Eu("mano"),kt("Lo sacaste del agua: la columna ya empezó a bajar. Se lee dentro del líquido.",3500)):Af(),In())}function Af(){if(!(xn||Mi)){if(C.sujeto==="pinza"&&Is()>0){kt("Primero súbelo fuera del agua.");return}if(!C.enfriado_al_aire){kt("Todavía está caliente: déjalo enfriar al aire antes de guardarlo.");return}C.en_la_orilla=!1,C.guardado=!0,C.estrellado=!1,C.sujeto!=="mesa"?Eu("mesa"):dt()}}function eb(){xn||Mi||(C.guardado=!1,C.sujeto="mesa",C.en_la_orilla=!0,Mi={t0:performance.now()},dt())}function qT(){Mi=null,jn.crujido(),dn(40),dt()}function Rf(i=50,e=z_){if(C.vaso_estrellado){kt("Está estrellado: no lo uses. Pon otro vaso en «Vaso».");return}if(C.volumen_del_vaso>=250){kt("Ya tiene 250 mL: con más se derrama al hervir.");return}let t=Math.min(250,C.volumen_del_vaso+i),n=t-C.volumen_del_vaso;C.temperatura_del_agua=C.volumen_del_vaso>0?(C.temperatura_del_agua*C.volumen_del_vaso+e*n)/t:e,C.volumen_del_vaso=t,jn.servir(),dn(8),In()}function il(i){if(yf()){kt("Apaga el mechero antes de cambiar el agua.");return}C.vaso_estrellado=!1,C.hollin=!1,ga=0,C.anotaciones=[],C.minAnotado=-1,C.minuto=0,C.lecturas_anotadas=0,C.lecturas_en_ebullicion=0,i==="vaciar"?(C.volumen_del_vaso=0,C.hielo=0,C.temperatura_del_agua=C.ambiente):(C.volumen_del_vaso=200,C.temperatura_del_agua=G_[i],C.hielo=i==="hielo"?3:0),jn.vidrio(),In()}function XT(i=!C.encendido){jt.mechero(i),Pf(),In()}function Nu(i){C.ojosMeta=null,C.ojos=mr(Math.round((C.ojos+i)*10)/10,-120,120),In()}var tb={modo:"leer"};function Wi(i=!0,e="leer"){if($("respuesta").hidden=!i,!i){dt();return}tb.modo=e,$("respuesta-titulo").textContent=e==="anotar"?`Minuto ${Math.floor(C.minuto)}: ¿qué marca?`:"¿Qué temperatura marca?",$("respuesta-sub").textContent=e==="anotar"?"Anótala en tu tabla, con una décima. El reloj se detiene mientras escribes.":"Escríbela en grados Celsius, con una décima. El reloj se detiene mientras escribes.",$("respuesta-nota").hidden=!0,$("respuesta-valor").value="",wu||$("respuesta-valor").focus()}function nb(i){var s;let e=parseFloat(String(i).replace(",",".").replace(/[^\d.\-]/g,"")),t=o=>{$("respuesta-nota").textContent=o,$("respuesta-nota").hidden=!1};if(!Number.isFinite(e))return t("Escribe la temperatura con números, por ejemplo 23.5"),!1;C.respuesta=e,C.respondio=!0,C.anotando=tb.modo==="anotar",C.respuestas_dadas++;let n=va();Z_(n,!0);let r=bf.map(o=>Ls.find(l=>l.id===o&&l.activo)).find(Boolean);if(yi?.reto.activo&&sb(n,{bloqueo:r?.id||null,v:e}),r)return C.respondio=!1,C.anotando=!1,t(wf[r.id](n)),dn(30),dt(),!1;if(((s=ji.datos()).respuestas||(s.respuestas=[])).push({dif:+(e-n.lectura).toFixed(2),dif_agua:+(e-C.temperatura_del_agua).toFixed(2),reto:yi?.reto.activo?Gt.id:null}),ji.pasos(0),Wi(!1),yi?.reto.activo&&!C.anotando)return dt(),!0;let a=Math.abs(e-n.lectura);if(C.anotando){let o=Math.floor(C.minuto);o===C.minAnotado?kt(`Ya anotaste el minuto ${o}: espera al siguiente.`):(C.anotaciones.push({m:o,t:e}),C.minAnotado=o,a<=1?(C.lecturas_anotadas++,n.hirviendo&&C.lecturas_en_ebullicion++,kt(`Anotado: minuto ${o}, ${e.toFixed(1)} °C.`,2200)):kt("Anotado, pero no coincide con la columna (± 1 °C): esa no cuenta. Revisa la raya de la punta."))}else a>.5?(kt("No coincide con la columna: lee el número de abajo y cuenta las rayas hasta la punta."),C.respondio=!1):kt(`¡Bien! Marca ${e.toFixed(1)} °C.`);return dt(),!0}function ib(){if(C.avisado=!0,In(),yi?.reto.activo){sb(va(),{avisar:!0});return}kt(C.columna_cortada?"Bien visto: la columna está cortada. Se reúne con golpecitos suaves, en vertical (lo hace el maestro).":C.estrellado?"Sí: el bulbo está estrellado. Pide otro termómetro.":"Revisa bien: este termómetro está entero.")}var en=null,Ln=null,yi=null,ji=null,Tu=[],Gt=null,vf=null,Pn=null,al=0,sl=[],KT={normal:{conocer:"#b-conocer",mirar:"#b-ocular",leer:"#b-responder",anotar:"#b-ocular",esperar:"#b-ocular"},ocular:{mirar:".t-campo",leer:"#o-responder",anotar:"#o-anotar",esperar:"#o-esperar",bajar:"#o-volver"}};function YT(){let{nota:i,...e}=yt.datos.arranque_usar||{};return{...LT,...yt.inicial,...e,anotaciones:[],modo:C.modo,conocer:C.conocer}}function Cf(i){xn=null,Mi=null;let{nota:e,inmersion_mm:t,temperaturas:n,...r}=i||{};Object.assign(C,YT(),r),t!==void 0&&(C.alto=t>0?+(Du()-t).toFixed(1):Iu),C.real=C.temperatura_del_bulbo=ml=gl(),xi=[],ga=C.hollin?.5:0,tl=0,jt?.reiniciar(C),Pf();for(let a of Ls)a.activo=!1}function Pf(){if(jt)for(let i of Object.keys(ws))C[i]=jt.Q[i]}function JT(){Ls=yt.errores.filter(a=>a.en_esta_pagina!==!1).map(a=>({...a,f:Ss(a.cuando)||(()=>!1),activo:!1}));let i=Ls.filter(a=>a.cuenta).map(a=>a.id);ji=h_("termometro-sesion-v1",i),window.__sesion=ji;let e=Object.fromEntries([...yt.cuidado.antes,...yt.pasos,...yt.cuidado.despues].map(a=>[a.id,a])),t=Object.fromEntries([...yt.datos.guia,...yt.datos.cuidado.antes,...yt.datos.cuidado.despues].map(a=>[a.id,a])),n={leer:[["Escribir la temperatura",()=>Wi(!0,"leer")]],anotar:[["Anotar",()=>Wi(!0,"anotar")],["Esperar 1 min",Ru]],hervir:[["Anotar",()=>Wi(!0,"anotar")],["Esperar 1 min",Ru]],concluir:(t.concluir.opciones||[]).map((a,s)=>[t.concluir.textos_opciones?.[s]||a,()=>rb(a)]),guardado:[["En su estuche",Af],["Acostado en la orilla",eb]]},r=()=>!C.encendido&&C.cerillo!=="encendido_en_la_boca"?"cerillo":"gas";sl=(yt.datos.orden_guiame||yt.pasos.map(a=>a.id)).map(a=>({...e[a],acciones:n[a]||null,...a==="gas"?{control:r}:{}})),en=u_({pasos:sl,sesion:ji,listo:"Mediste como en el laboratorio: bulbo dentro sin tocar el vaso, ojos a nivel, la curva hasta hervir y el termómetro frío en su estuche.",alListo:()=>{al||(al=setTimeout(()=>{al=0,en.G.paso>=sl.length&&pl(!1)},$_))}}),en.llenarLista(),Ln=l_({partes:ft,parteDe:Y_,parteEn:If,camara:bt,lienzo:Bt.domElement,escena:$("escena"),zonaLibre:ew,titulo:()=>Sf?.f[0]||"",activo:()=>C.modo==="normal",cambio:dt,grosor:9e-4}),Tu=yt.retos.map(a=>({...a,cond:a.condiciones.map(s=>({texto:s.texto,f:Ss(s.se_cumple)||(()=>!1)}))})),vf={empezar(){en.G.activa&&pl(!1),Cf(Gt.arranque),Gt.temperaturas&&(C.temperatura_del_agua=Gt.temperaturas[0],C.real=C.temperatura_del_bulbo=ml=gl(),xi=[]),C.modo==="normal"&&gr("completa"),dt()},alEmpezar(){kt(`¡Reto! ${Gt.texto}`),dt()}},ab(0),yi=f_({preguntas:yt.preguntas,sesion:ji,abrirResumen:vl,vibrar:dn,reto:vf,perfecto:"¡Perfecto! Ahora demuéstralo con el termómetro.",repaso:"Repasa con «Conocer las partes» o sigue con el reto práctico."}),new MutationObserver(()=>{$("reto-reloj").hidden&&C.columna_cortada&&(C.columna_cortada=!1,dt())}).observe($("reto-reloj"),{attributes:!0,attributeFilter:["hidden"]})}function rb(i){C.respuesta=i,kt(i==="se_queda_igual"?"Así es: mientras hierve, el calor se usa en volver vapor el agua y la temperatura no sube.":"Mira tu tabla: los últimos puntos, ¿siguen subiendo?"),dt()}function ab(i){Gt=Tu[i%Tu.length],Gt.i=i%Tu.length,Object.assign(vf,{titulo:Gt.titulo,texto:`${Gt.texto} Debes cumplir: ${Gt.condiciones.map(e=>e.texto.toLowerCase()).join("; ")}.`,boton:`Empezar reto (${Gt.tiempo_s} s)`,limite:Gt.tiempo_s*1e3,fueraDeTiempo:"Se acabó el tiempo. Recuerda: bulbo dentro sin tocar el vaso, ojos a la altura de la punta y esperar a que la columna se detenga.",bien:{leer_tres:"Tres lecturas bien y con los ojos a nivel. Así se lee un termómetro.",hervir:`El agua hirvió a ${C.ebullicion} °C y la temperatura se quedó quieta aunque la flama seguía.`,columna:"Bien: con la columna cortada marca de más. Se revisa antes de medir."}[Gt.id]||"¡Logrado!"})}function sb(i,{bloqueo:e=null,v:t=null,avisar:n=!1}={}){if(!yi?.reto.activo)return;let r=()=>Gt.cond.find(o=>!o.f(va())),a=(o,l)=>{o?(yi.terminarReto(!0),ab(Gt.i+1)):yi.terminarReto(!1,`Faltó: ${l.texto.toLowerCase()}.`,"condicion")};if(Gt.id==="leer_tres"){if(C.errores_de_paralaje>0){a(!1,Gt.cond[1]);return}if(e||t===null||C.anotando)return;if(Math.abs(t-i.lectura)>.5){kt("No coincide: vuelve a leer la raya de la punta.");return}if(C.lecturas_bien++,C.lecturas_bien>=Gt.temperaturas.length){let o=r();a(!o,o);return}C.respondio=!1,C.temperatura_del_agua=Gt.temperaturas[C.lecturas_bien],C.real=C.temperatura_del_bulbo=ml=gl(),xi=[],C.ojos=80,kt(`Bien. Siguiente vaso (${C.lecturas_bien+1} de 3): los ojos vuelven arriba.`);return}if(Gt.id==="columna"){if(t!==null){a(!1,Gt.cond[1]);return}if(n){let o=r();a(!o,o)}return}if(e||t===null||C.anotando)return;let s=r();a(!s,s)}function vl(i=!0){if($("resumen").hidden=!i,!i)return;let e=ji.datos(),t=e.respuestas||[],n=d_(e,yt.resumenErrores.filter(([r])=>Ls.some(a=>a.id===r)),yt.preguntas.length);n.push(["Lecturas escritas / diferencia media con la columna",t.length?`${t.length} / ${(t.reduce((r,a)=>r+Math.abs(a.dif),0)/t.length).toFixed(1)} °C`:"—"]),p_($("resumen-lista"),n),$("resumen-ok").focus()}function pl(i=!0){clearTimeout(al),al=0,_l(),en.reiniciar(i),$("pasos").hidden=!i,$("b-guia").setAttribute("aria-pressed",String(i)),i?(Cf(yt.datos.arranque_guia),$("ficha").hidden=!0,$("pista").hidden=!0,Ln.quitar(),C.modo==="normal"&&gr("completa")):$("pista").hidden=!1,dt()}function $T(i){let e=en.actual(i);return e?{id:e.paso.id,control:e.control,texto:`Paso ${e.n} de ${e.de} · ${e.texto}`}:null}var ZT={revisar:"estuche",sujetar:"estuche",agua:"completa",bajar:"completa",cerca:"completa",leer:"completa",cerillo:"mechero",boca:"mechero",gas:"mechero",azul:"mechero",apagar:"mechero",sacar:"completa",enfriar:"completa",guardado:"completa"},N_="";function QT(){let i=Pn?`${C.modo}:${en.G.paso}`:"";if(i===N_)return;N_=i,Pn&&!Bn.activo&&!$("ficha").hidden&&($("ficha").hidden=!0,Ln?.quitar());let e=Pn&&ZT[Pn.id];e&&C.modo==="normal"&&!Bn.activo&&(e!==fl||ba)&&gr(e)}function ob(i){let e=rl[i.control]?.mallas;if(!e)return null;if(i.control!=="cerillo")return e;let t=i.id!=="cerillo"&&C.cerillo!=="guardado"?"mechero_cerillo":"mechero_caja_cerillos",n=e.filter(r=>r.userData.nodo===t);return n.length?n:e}function Cu(i,e=fr.find(t=>t.nodo===i)){C.modo!=="normal"||!e||(Sf=e,o_(e.f),$("pista").hidden=!0,Ln.seleccionar(e.nodo),$("etiqueta").textContent=e.f[0],(e.nodo==="termometro_cuerpo"||e.nodo==="termometro_columna")&&(C.revisado=!0,dt()))}function xl(i=!C.conocer){C.conocer=i,$("b-conocer").setAttribute("aria-pressed",String(i)),$("conocer-banda").hidden=!i,$("pista").hidden=i||en.G.activa,i||(cb(!1),$("ficha").hidden=!0,Ln.quitar(),Sf=null)}var Bn={activo:!1,i:0};function Ou(i){Bn.i=mr(i,0,fr.length-1);let e=fr[Bn.i];Cu(e.nodo,e),$("rec-num").textContent=`${Bn.i+1} de ${fr.length}`,$("rec-ant").disabled=Bn.i===0,$("rec-sig").disabled=Bn.i===fr.length-1;let t,n;if(e.punto)Ht.updateMatrixWorld(!0),t=new w(...e.punto).applyMatrix4(Ht.matrixWorld),n=.05;else{let r=Ln.caja();t=r.getCenter(new w),n=Math.min(.16,r.getSize(new w).length())}ba=!1,W_({p:t.clone().addScaledVector(new w(.45,.4,1.1).normalize(),Math.max(Su(Math.max(n*.55,.03))*1.35,.12)),t},900)}function lb(){C.modo==="normal"&&(C.conocer||xl(!0),Bn.activo=!0,$("conocer-banda").hidden=!0,$("recorrido").hidden=!1,$("escena").classList.add("enfoque"),Ou(0))}function cb(i=!0){Bn.activo&&(Bn.activo=!1,$("recorrido").hidden=!0,$("escena").classList.remove("enfoque"),$("conocer-banda").hidden=!C.conocer,$("ficha").hidden=!0,Ln.quitar(),i&&gr("completa"))}function ew(){let i=Bt.domElement.getBoundingClientRect(),e=0;for(let r of[$("vistas"),document.querySelector(".barra"),$("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.bottom<i.top+i.height*.6&&(e=Math.max(e,a.bottom-i.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),n=t.left>i.left+i.width/2||t.height===0?i.height:Math.min(i.height,t.top-i.top-8);return{r:i,arriba:e>i.height*.6?0:e,abajo:Math.max(n,e+60)}}var Lf=new Di,O_=new ae;function ub(i){let e=Bt.domElement.getBoundingClientRect();O_.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),Lf.setFromCamera(O_,bt)}function If(i){ub(i);let e=Lf.intersectObjects([...hl,...Rs],!1)[0];return e?fr.some(t=>t.nodo===e.object.userData.nombre)?e.object.userData.nombre:Y_(e.object):null}var ff=new w;function ol(i){ub(i);let e=Lf.intersectObjects([...hl,...Rs],!1),t=null;for(let n of e){let r=n.object.userData.nombre||Tf(n.object),a=OT(r);if(!a){if(!t)return null;break}let s={control:a,nombre:r,bulbo:!1};if(a==="termo"&&r?.startsWith("termometro")&&(Ht.worldToLocal(ff.copy(n.point)),s.bulbo=ff.y<.022&&Math.abs(ff.x)<.02),!t)t=s;else if(t.control==="servir"&&a==="termo"){t=s;break}if(t.control!=="servir")break}return t}function vi(i){let e=Bt.domElement.getBoundingClientRect(),t=i.clone().project(bt);return{x:e.left+(t.x+1)/2*e.width,y:e.top+(1-t.y)/2*e.height}}function tw(){Ht.updateMatrixWorld(!0);let i=vi(Ht.getWorldPosition(new w)),e=vi(Ht.localToWorld(new w(0,.1,0)));return Math.max(.2,Math.hypot(e.x-i.x,e.y-i.y)/100)}var wt=null;function nw(){let i=Bt.domElement;i.addEventListener("pointerdown",t=>{if(C.modo!=="normal"||wt)return;let n=C.conocer?null:ol(t);if(!n){wt={conocer:!0,x0:t.clientX,y0:t.clientY,id:t.pointerId};return}wt={...n,x0:t.clientX,y0:t.clientY,id:t.pointerId,movio:!1,alto0:C.alto,ppm:n.control==="termo"?tw():1,t0:performance.now()},(n.control==="gas"||n.control==="aire"||n.control==="cerillo")&&(wt.mech=jt.empezar(n.control,t)),n.bulbo&&Is()<14&&!xn&&(C.dedo_en_bulbo=!0),sn.enabled=!1;try{i.setPointerCapture(t.pointerId)}catch{}dt()}),i.addEventListener("pointermove",t=>{!wt||wt.conocer||t.pointerId!==wt.id||(!wt.movio&&Math.hypot(t.clientX-wt.x0,t.clientY-wt.y0)>6&&(wt.movio=!0,C.sujeto==="pinza"&&(C.dedo_en_bulbo=!1)),wt.movio&&(wt.control==="termo"&&C.sujeto==="pinza"&&bl(wt.alto0-(t.clientY-wt.y0)/wt.ppm),wt.mech&&(jt.mover(t),In())))});let e=t=>{if(!wt||t.pointerId!==wt.id)return;let n=wt;wt=null,sn.enabled=!0;let r=C.dedo_en_bulbo;if(C.dedo_en_bulbo=!1,dt(),n.mech&&(jt.soltar(),jt.asentarLlave()),n.movio||Math.hypot(t.clientX-n.x0,t.clientY-n.y0)>6)return;if(n.conocer){let s=If(t);s&&C.conocer&&Cu(s);return}if(r&&performance.now()-n.t0>450)return;let a=en?.G.activa?Pn?.control:null;n.control==="termo"&&a==="conocer"&&!C.revisado?Cu("termometro_cuerpo"):n.control==="termo"&&(a==="mirar"||a==="leer"||a==="anotar")&&C.sujeto==="pinza"?Df():n.control==="termo"?Q_():n.control==="servir"?Rf():jt.tocarPieza(n.control)&&In()};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",t=>{wt&&t.pointerId===wt.id&&(wt.mech&&jt.soltar(),wt=null,C.dedo_en_bulbo=!1,sn.enabled=!0,dt())})}var yn=$("campo"),iw=yn.getContext("2d"),ll=null;function rw(i){return{lectura:i.lectura,ojos:C.ojos,cortada:C.columna_cortada,estrellado:C.estrellado,anotaciones:C.anotaciones,minuto:C.minuto,calentando:i.calentando}}var hb=S_({nombre:"la lectura de cerca del termómetro",lienzo:()=>yn,debeVerse:()=>C.modo==="ocular"&&yn.getBoundingClientRect().width>0,detalle:()=>`lado ${yn.width}×${yn.height}`}),db=E_({nombre:"la vista 3D del termómetro",lienzo:()=>Bt.domElement,debeVerse:()=>$("cargando").hidden});function pb(){let i=yn.getBoundingClientRect(),e=ma.dprCampo(),t=Math.round((i.width||640)*e),n=Math.round((i.height||440)*e);(yn.width!==t||yn.height!==n)&&(yn.width=t,yn.height=n);let r=va();ll=sf(iw,t,n,rw(r)),ll.dpr=t/(i.width||640),$("ocular-info").textContent=`La columna marca ${r.lectura.toFixed(1)} grados. Tus ojos están ${aw()}. ${C.anotaciones.length} lecturas en tu tabla; minuto ${Math.floor(C.minuto)}.`}var aw=()=>Math.abs(C.ojos)<=5?"a la altura de la punta":`${Math.abs(Math.round(C.ojos))} mm ${C.ojos>0?"arriba":"abajo"} de la punta`;function sw(){let i=null;yn.addEventListener("pointerdown",t=>{if(ll){i={id:t.pointerId,y:t.clientY};try{yn.setPointerCapture(t.pointerId)}catch{}}}),yn.addEventListener("pointermove",t=>{if(!i||t.pointerId!==i.id)return;let n=-(t.clientY-i.y)*ll.dpr/ll.ojosPx;i.y=t.clientY,Nu(n)});let e=t=>{!i||t.pointerId!==i.id||(i=null,C.ojos=Math.round(C.ojos),dt())};yn.addEventListener("pointerup",e),yn.addEventListener("pointercancel",e)}function Df(){C.modo!=="ocular"&&(C.modo="ocular",_l(),C.conocer&&xl(!1),Ln?.quitar(),$("escena").hidden=!0,$("ocular").hidden=!1,dt())}function Nf(){C.modo==="ocular"&&(C.modo="normal",_l(),$("ocular").hidden=!0,$("escena").hidden=!1,ul(),dt())}function yl(i=!0){if($("cajon").hidden=!i,!i)return;let e=(n,r,a,s,o)=>{let l=document.createElement("button");l.type="button",l.className="laminilla",l.dataset.muestra=n,l.setAttribute("aria-pressed",String(s));let c=document.createElement("strong");c.textContent=r;let u=document.createElement("span");return u.className="laminilla-ve",u.textContent=a,l.append(c,u),l.addEventListener("click",()=>{o(),yl(!1)}),l},t=Object.fromEntries(yt.resultado.muestras.map(n=>[n.id,n]));$("cajon-lista").replaceChildren(e("vaciar","Vaciar el vaso","Tira el agua y empieza otra tabla.",C.volumen_del_vaso===0,()=>il("vaciar")),e("llave",`${t.ambiente.nombre} (200 mL)`,"La de todos los días: ¿a cuánto estará?",!1,()=>il("llave")),e("tibia",`${t.tibia.nombre} (200 mL)`,"Para practicar la lectura.",!1,()=>il("tibia")),e("hielo",`${t.hielo.nombre} (200 mL)`,"Con flama: ¿sube la temperatura mientras se funde?",!1,()=>il("hielo"))),$("cajon-cerrar").focus()}var Pu={i:0};function Ml(i=!0){if($("foto-tarjeta").hidden=!i,!i)return;let e=yt.resultado.muestras.filter(r=>r.temperatura_C!=null),t=e[Pu.i%e.length],n=$("foto-lectura");sf(n.getContext("2d"),n.width,n.height,{lectura:t.temperatura_C,ojos:0},{tabla:!1}),$("foto-pie").textContent=`${t.nombre}: ${t.temperatura_C} °C`,$("foto-nota").textContent=(t.nota?t.nota.charAt(0).toUpperCase()+t.nota.slice(1)+". ":"")+yt.resultado.lectura.como_se_lee,$("foto-otra").textContent=`Otra lectura (${Pu.i%e.length+1}/${e.length})`}function ow(i){return Mi||C.en_la_orilla?"En la orilla de la mesa":C.sujeto==="mesa"?C.guardado?"En su estuche":"En la mesa":C.sujeto==="mano"?"En la mano, fuera del agua":i.toca==="fondo"?"Tocando el fondo":i.inmersion_mm>0?`${Math.round(i.inmersion_mm)} mm dentro del agua`:"En la pinza, fuera del agua"}function lw(i){$("estado").textContent=`${ow(i)} · marca ${i.lectura.toFixed(1)} °C${i.calentando?` · min ${Math.floor(C.minuto)}`:""}`,$("b-laminilla").textContent=`Vaso: ${Math.round(C.volumen_del_vaso)} mL${C.hielo>0?" con hielo":""}`,$("t-altura-txt").textContent=i.toca==="fondo"?"Toca el fondo":i.inmersion_mm>0?`${Math.round(i.inmersion_mm)} mm dentro`:"Fuera del agua",document.querySelector(".t-altura").hidden=C.sujeto!=="pinza"||C.modo!=="normal",$("v-ojos").textContent=Math.abs(C.ojos)<=5?"a nivel":`${Math.abs(Math.round(C.ojos))} mm ${C.ojos>0?"arriba":"abajo"}`,$("v-inmersion").textContent=i.toca==="fondo"?"toca el fondo":`${Math.round(i.inmersion_mm)} mm`,$("a-gas").textContent=C.llave>45?"Gas: cerrar":"Gas: abrir",$("a-aire").textContent=C.collarin>30?"Aire: cerrar":"Aire: abrir",$("a-acercar").disabled=C.cerillo!=="encendido_lejos",$("a-cerillo").disabled=C.cerillo!=="guardado"||C.encendido,$("o-anotar-txt").textContent=`Anotar (min ${Math.floor(C.minuto)})`}function cw(i){return C.sujeto==="mesa"?"El termómetro está en la mesa: vuelve al montaje y tócalo para ponerlo en la pinza.":C.sujeto==="mano"?"Lo tienes en la mano: fuera del agua la columna baja. Regrésalo a la pinza para leer.":i.inmersion_mm<14?"El bulbo no está dentro del agua: vuelve al montaje y arrastra el termómetro hacia abajo.":i.ojos_a_nivel?i.estable?"Ojos a nivel y columna quieta: lee el número de abajo y cuenta las rayas hasta la punta.":"La columna todavía se mueve: espera.":"Pon los ojos a la altura de la punta de la columna: arrastra arriba o abajo en el dibujo."}var F_=0;function uw(i){let e=Math.min(100,i-(F_||i));if(F_=i,cl&&C.modo==="normal"&&cl.revisar(i),W0("hervor",mf(),.45),jt&&$("respuesta").hidden&&(jt.paso(e/1e3)&&(bi=!0),Pf()),qn()&&!mf()&&C.temperatura_del_agua>75&&Math.random()<e/600&&jn.hervor(),Cn){let r=Math.min(1,(i-Cn.t0)/Cn.dur),a=k_(r);bt.position.lerpVectors(Cn.p0,Cn.p1,a);let s=new w().lerpVectors(Cn.q0,Cn.q1,a);sn.target.copy(s),bt.lookAt(s),r>=1&&(Cn=null,zp(sn)),bi=!0}else C.modo==="normal"&&sn?.update()&&(bi=!0);if(bt.position.y<.01&&(bt.position.y=.01,bt.lookAt(sn.target),bi=!0),(xn||Mi)&&(bi=!0),yt&&jT(e,i)&&(bi=!0),!bi)return;bi=!1;let t=va();en&&(Z_(t),en.evaluar(t),Pn=en.G.activa?$T(t):null,QT()),lw(t),HT(i),C.modo==="normal"&&fl==="columna"&&!ba&&!Cn&&Mf(Au("columna"));for(let[r,a]of Object.entries(rl)){let s=C.modo==="normal"&&Pn?.control===r;for(let o of a.mallas)o.visible=s}Ps?.apuntar(C.modo==="normal"&&Pn&&!Bn.activo?ob(Pn):null),document.querySelectorAll(".guiada").forEach(r=>r.classList.remove("guiada"));let n=Pn&&KT[C.modo==="ocular"?"ocular":"normal"][Pn.control];if(n&&document.querySelector(n)?.classList.add("guiada"),$("o-pista-guia").textContent=Pn?Pn.texto:cw(t),Ln?.actual()&&(Ln.material.uniforms.uGrosor.value=9e-4+5e-4*(.5+.5*Math.sin(i/260))),kp.value=Ln?.actual()&&C.modo==="normal"?1:0,C.modo==="ocular"){try{pb()}catch(r){ni(r,"pintar la lectura")}hb()}else bt.updateMatrixWorld(),Vo.value.copy(IT).transformDirection(bt.matrixWorldInverse),Bt.render(pn,bt),ma.cuadro(i),db(i),Ps?.colocar(),Ln?.colocar(),Ln?.actual()&&(bi=!0)}var U_=!1;function fb(){if(U_)return;U_=!0,$("b-sonido").hidden=!1,$("portada").hidden=!0,$("escena").hidden=!1,$("lienzo").appendChild(Bt.domElement),ul(),new ResizeObserver(()=>{ul(),cl?.limites(),C.modo==="normal"&&!ba&&!Cn&&Mf(Au(fl))}).observe($("lienzo")),new ResizeObserver(dt).observe(yn),sn=new lu(bt,Bt.domElement),Object.assign(sn,{enableDamping:!0,enablePan:!1,minDistance:.08,maxDistance:2.4,maxPolarAngle:1.52,rotateSpeed:.8}),sn.addEventListener("start",()=>{ba=!0}),Ps=C0({contenedor:$("escena"),camara:bt,lienzo:Bt.domElement}),cl=R0({camara:bt,controles:sn,lienzo:Bt.domElement,mallas:()=>hl,volver:()=>gr("completa"),lejos:()=>Math.max(...["completa","mechero","estuche"].map(e=>{let t=Au(e);return t.p.distanceTo(t.t)})),marco:!0,cambio:dt,activo:()=>C.modo==="normal"&&!Cn&&!wt,libre:e=>!ol(e)&&!(C.conocer&&If(e))}),gr("completa",!0),nw(),sw();let i=e=>{$("cargando").textContent="No se pudo cargar el montaje.",B_(e)};Promise.all([Promise.all(ST),ET]).then(([e,t])=>{yt=t,window.__termometro.L=yt,fr=yt.datos.partes.map(r=>({key:r.id_ficha||r.nodo,nodo:r.nodo,f:[r.nombre,r.para_que,r.como,r.error],punto:r.punto})),G_={llave:yt.resultado.muestras.find(r=>r.id==="ambiente").temperatura_C,tibia:yt.resultado.muestras.find(r=>r.id==="tibia").temperatura_C,hielo:0};let n=new ru().setMeshoptDecoder(L0);return Promise.all(e.map(r=>new Promise((a,s)=>n.parse(r,"",o=>a(o.scene),s)))).then(r=>{UT(r),JT(),Cf(null),$("cargando").hidden=!0,gr("completa",!0),dt(),dw(),A_(pn,ma.p.texturas),ma.p.contornoMin>0&&uf(pn,ma.p.contornoMin),document.dispatchEvent(new Event("termometro-listo")),P0({clave:"termometro-bienvenida-v1",pieza:"el termómetro"})})}).catch(i),Bt.setAnimationLoop(e=>{try{uw(e)}catch(t){B_(t),bi=!0}})}var hw=.14;function dw(){pn.traverse(i=>{if(!i.isMesh||i.material?.userData?.tipo!=="vidrio"||i.userData.cvVasoClaro||!i.material.uniforms?.uOpacidad)return;let e=i;for(;e&&!/^vaso/.test(e.name||"");)e=e.parent;if(!e)return;let t=i.material.clone();t.uniforms={...i.material.uniforms,uOpacidad:{value:hw}},t.userData={...i.material.userData},i.material=t,i.userData.cvVasoClaro=!0})}function B_(i){ni(i,"termómetro")}$("empezar").addEventListener("click",fb);document.querySelectorAll("#vistas button").forEach(i=>i.addEventListener("click",()=>gr(i.dataset.vista)));$("b-ocular").addEventListener("click",Df);$("o-volver").addEventListener("click",Nf);$("o-nivel").addEventListener("click",()=>{C.ojosMeta=null,C.ojos=0,In()});$("o-anotar").addEventListener("click",()=>Wi(!0,"anotar"));$("o-esperar").addEventListener("click",Ru);$("a-cerillo").addEventListener("click",()=>{jt?.encenderCerillo(),In()});$("a-acercar").addEventListener("click",()=>{jt?.acercarCerillo(),In()});$("a-gas").addEventListener("click",()=>{jt?.gas(),In()});$("a-aire").addEventListener("click",()=>{jt?.aire(),In()});$("a-servir").addEventListener("click",()=>Rf());$("o-avisar").addEventListener("click",ib);$("o-verfoto").addEventListener("click",()=>{Pu.i=0,Ml()});$("foto-otra").addEventListener("click",()=>{Pu.i++,Ml()});$("foto-cerrar").addEventListener("click",()=>Ml(!1));$("b-laminilla").addEventListener("click",()=>yl());$("cajon-cerrar").addEventListener("click",()=>yl(!1));$("t-subir").addEventListener("click",()=>bl(C.alto+5,!0));$("t-bajar").addEventListener("click",()=>bl(C.alto-5,!0));document.querySelectorAll(".b-paso button").forEach(i=>i.addEventListener("click",()=>{i.dataset.ojos?Nu(+i.dataset.ojos*5):bl(C.alto+ +i.dataset.alto*5,!0)}));document.querySelector(".b-paso[data-control=mirar]").addEventListener("keydown",i=>{(i.key==="ArrowUp"||i.key==="ArrowDown")&&(i.preventDefault(),Nu(i.key==="ArrowUp"?5:-5))});$("b-responder").addEventListener("click",()=>Wi(!0,"leer"));$("o-responder").addEventListener("click",()=>Wi(!0,"leer"));$("respuesta-cerrar").addEventListener("click",()=>Wi(!1));$("respuesta-forma").addEventListener("submit",i=>{i.preventDefault(),nb($("respuesta-valor").value)});$("b-guia").addEventListener("click",()=>pl(!en.G.activa));$("pasos-cerrar").addEventListener("click",()=>pl(!1));$("pasos-barra").addEventListener("click",()=>{let i=!$("pasos").classList.contains("desplegada");$("pasos").classList.toggle("desplegada",i),$("pasos-barra").setAttribute("aria-expanded",String(i))});$("pasos-min").addEventListener("click",()=>$("pasos").classList.add("minimizada"));$("pasos-pastilla").addEventListener("click",()=>$("pasos").classList.remove("minimizada"));$("b-conocer").addEventListener("click",()=>xl());$("b-usar").addEventListener("click",()=>xl(!1));$("b-recorrido").addEventListener("click",lb);$("rec-ant").addEventListener("click",()=>Ou(Bn.i-1));$("rec-sig").addEventListener("click",()=>Ou(Bn.i+1));$("ficha-cerrar").addEventListener("click",()=>{Bn.activo?cb():($("ficha").hidden=!0,Ln.quitar())});$("b-prueba").addEventListener("click",()=>yi?.abrir(!0));$("prueba-cerrar").addEventListener("click",()=>yi?.abrir(!1));$("resumen-ok").addEventListener("click",()=>vl(!1));$("resumen-cerrar").addEventListener("click",()=>vl(!1));$("resumen-nueva").addEventListener("click",()=>{ji.reiniciar(),vl(!0)});$("aviso-cerrar").addEventListener("click",_l);$("b-sonido").addEventListener("click",()=>{let i=k0();$("b-sonido").dataset.activo=String(i),$("b-sonido").setAttribute("aria-label",i?"Silenciar":"Activar sonido")});addEventListener("keydown",i=>{i.key==="Escape"&&($("respuesta").hidden?$("cajon").hidden?$("foto-tarjeta").hidden?C.modo==="ocular"&&Nf():Ml(!1):yl(!1):Wi(!1))});window.__termometro={sonda3d:()=>(Bt.render(pn,bt),db(performance.now(),!0).ultima),campoDebe:()=>hb.debe(),E:C,estado:va,abrirOcular:Df,cerrarOcular:Nf,sujetar:Q_,guardarEnEstuche:Af,dejarEnOrilla:eb,servir:Rf,llenar:il,mechero:XT,moverAlto:bl,moverOjos:Nu,esperarMinuto:Ru,responder:nb,avisar:ib,elegir:rb,abrirGuia:pl,abrirCajon:yl,abrirFoto:Ml,abrirRespuesta:Wi,modoConocer:xl,ficha:Cu,abrirRecorrido:lb,irA:gr,irParte:Ou,abrirResumen:vl,aviso:kt,guia:()=>({activa:en?.G.activa,paso:en?.G.paso,de:sl.length,id:sl[en?.G.paso]?.id||null,control:Pn?.control||null}),prueba:()=>yi,reto:()=>Gt?.id,sesion:()=>JSON.parse(JSON.stringify(ji.datos())),seleccion:()=>Ln?.actual()?.nombre||null,fichas:()=>fr.length,puntoQue(i,e){for(let t=0;t<=70;t+=4)for(let n=0;n<(t?12:1);n++){let r=Math.round(i.x+t*Math.cos(n*Math.PI/6)),a=Math.round(i.y+t*Math.sin(n*Math.PI/6));if(document.elementFromPoint(r,a)!==Bt.domElement)continue;let s=ol({clientX:r,clientY:a});if(s&&e(s))return{x:r,y:a}}return i},pantalla(i){return bt.updateMatrixWorld(),Ht.updateMatrixWorld(!0),i==="termo"?this.puntoQue(vi(Ht.localToWorld(new w(0,.2,0))),e=>e.control==="termo"&&!e.bulbo):i==="bulbo"?this.puntoQue(vi(Ht.localToWorld(new w(0,.008,0))),e=>e.bulbo):i==="vaso"?this.puntoQue(vi(new w(.03,Cs+.03,.035)),e=>e.control==="servir"):i==="mechero"?this.puntoQue(vi(ft.mechero_canon.getWorldPosition(new w).add(new w(0,.06,0))),e=>e.control==="mechero"):i==="caja"?this.puntoQue(vi(ft.mechero_caja_cerillos.getWorldPosition(new w).add(new w(0,.008,0))),e=>e.control==="cerillo"):i==="cerillo"?this.puntoQue(vi(jt.cabezaMundo()),e=>e.control==="cerillo"):i==="palanca"?this.puntoQue(vi(ft.mechero_llave_palanca.localToWorld(new w(.02,.004,0))),e=>e.control==="gas"):i==="collarin"?this.puntoQue(vi(ft.mechero_collarin.localToWorld(new w(0,.01,0))),e=>e.control==="aire"):i==="boca"?vi(jt.puntoBoca().clone()):null},bajo:(i,e)=>ol({clientX:i,clientY:e}),aLaVista(){let i=Pn;if(!i||C.modo!=="normal")return null;let e=ob(i);if(!e)return null;let t={servir:"vaso",gas:"palanca",aire:"collarin",cerillo:e[0]?.userData.nodo==="mechero_cerillo"?"cerillo":"caja",bajar:(i.id==="sacar","termo")}[i.control]||"termo",n=this.pantalla(t);if(!n)return null;let r={vaso:"servir",palanca:"gas",collarin:"aire",cerillo:"cerillo",caja:"cerillo"}[t]||"termo",a=Bt.domElement.getBoundingClientRect(),s=ol({clientX:n.x,clientY:n.y}),o=n.x>=a.left&&n.x<=a.right&&n.y>=a.top&&n.y<=a.bottom,l=s?.control===r,c=document.elementFromPoint(n.x,n.y)===Bt.domElement,u=1/0,h=-1/0,p=1/0,f=-1/0,d=new w;bt.updateMatrixWorld();for(let b of e){let v=b.geometry;if(!v?.attributes?.position)continue;v.boundingBox||v.computeBoundingBox();let x=v.boundingBox;if(!x.isEmpty()){b.updateWorldMatrix(!0,!1);for(let y=0;y<8;y++){d.set(y&1?x.max.x:x.min.x,y&2?x.max.y:x.min.y,y&4?x.max.z:x.min.z).applyMatrix4(b.matrixWorld).project(bt);let M=a.left+(d.x+1)/2*a.width,S=a.top+(1-d.y)/2*a.height;u=Math.min(u,M),h=Math.max(h,M),p=Math.min(p,S),f=Math.max(f,S)}}}let _=Ps?.el&&!Ps.el.hidden?Ps.el.getBoundingClientRect():null,g=_&&{x:_.left+_.width/2,y:_.bottom},m=g?g.x>=u-12&&g.x<=h+12&&g.y>=p-40&&g.y<=f:null;return{id:i.id,c:i.control,dentro:o,tocable:l,libre:c,flecha:m,punta:g&&[Math.round(g.x),Math.round(g.y)],pieza:[u,p,h,f].map(Math.round),x:Math.round(n.x),y:Math.round(n.y)}},listo:()=>!!en,cambio:dt,sonido:uu,mq:()=>jt,cam:()=>bt.position.toArray().map(i=>+i.toFixed(5)),irPaso(i){en.G.paso=i,en.G.marcados=i,dt()},camaraKit:()=>cl,ponerCam(i,e){bt.position.set(...i),e&&sn.target.set(...e),sn.update(),ba=!0,dt()},objetivo:()=>sn.target.toArray(),viajando:()=>!!Cn,vista:()=>fl,asentar(){C.real=C.temperatura_del_bulbo=ml=gl(),xi=[],C.estable=!0,dt()},pintarCampo:pb,quieto:()=>C.estable&&!xn&&!Mi&&!Cn&&C.ojosMeta===null,medidas:()=>({telaY:Cs,baseY:Qo,pisoVaso:zr,liquidoTope:Ef,agua:Du(),pinza:ft.soporte_pinza.getWorldPosition(new w).toArray()})};wu&&wu!=="frio"&&fb();
