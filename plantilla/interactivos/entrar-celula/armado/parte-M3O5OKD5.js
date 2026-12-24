import"./parte-KCFCO2UL.js";var Pm=0,Wu=1,Lm=2;var Zr=1,Im=2,$a=3,Rn=0,Yt=1,kt=2,Qr=0,mo=1,qu=2,Xu=3,Ku=4,fo=5;var Za=100,Dm=101,Nm=102,Fm=103,Um=104,tc=200,go=201,Om=202,zm=203,Bm=204,km=205,Gm=206,Vm=207,ic=208,jm=209,Hm=210,Wm=211,qm=212,Xm=213,Km=214,Ju=0,Yu=1,$u=2,nc=3,Zu=4,Qu=5,eh=6,th=7,Jm=0,Ym=1,$m=2,Cn=0,ih=1,nh=2,rh=3,ah=4,sh=5,oh=6,vo=7;var bo=301,Qa=302,rc=303,ac=304,yr=1e3,Mr=1001,sc=1002,pn=1003,oc=1004;var ea=1005;var Dt=1006,es=1007;var Gi=1008;var Ei=1009,Zm=1010,Qm=1011,_o=1012,lh=1013,Sr=1014,mn=1015,Zi=1016,ch=1017,uh=1018,ta=1020,ef=35902,tf=35899,nf=1021,rf=1022,Vi=1023,ts=1026,Tr=1027,lc=1028,hh=1029,ia=1030,dh=1031;var ph=1033,cc=33776,uc=33777,hc=33778,dc=33779,mh=35840,fh=35841,gh=35842,vh=35843,bh=36196,_h=37492,xh=37496,yh=37488,Mh=37489,pc=37490,Sh=37491,Th=37808,Eh=37809,wh=37810,Ah=37811,Rh=37812,Ch=37813,Ph=37814,Lh=37815,Ih=37816,Dh=37817,Nh=37818,Fh=37819,Uh=37820,Oh=37821,zh=36492,Bh=36494,kh=36495,Gh=36283,Vh=36284,mc=36285,jh=36286;var Hh=2300,fc=2301;var Wh=0,xo=1,is=2;var qh=0,af=1,Pn="",ir="srgb",Di="srgb-linear",Xh="linear",Et="srgb";var sf=512,of=513,lf=514,Kh=515,cf=516,uf=517,Jh=518,Yh=519;var $h="300 es",Zh=2e3;function F0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function U0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hf(){let n=Na("canvas");return n.style.display="block",n}var Op={},Fa=null;function Bs(...n){let e="THREE."+n.shift();Fa?Fa("log",e,...n):console.log(e,...n)}function df(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ie(...n){let e="THREE."+(n=df(n)).shift();if(Fa)Fa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ge(...n){let e="THREE."+(n=df(n)).shift();if(Fa)Fa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function kr(...n){let e=n.join(" ");e in Op||(Op[e]=!0,Ie(...n))}function pf(n,e,t){return new Promise(function(i,r){setTimeout(function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}},t)})}var mf={[Ju]:0,[$u]:6,[Zu]:4,[nc]:5,[Yu]:1,[eh]:2,[th]:7,[Qu]:3},Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zp=1234567,Ia=Math.PI/180,Gr=180/Math.PI;function fn(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(ui[255&n]+ui[n>>8&255]+ui[n>>16&255]+ui[n>>24&255]+"-"+ui[255&e]+ui[e>>8&255]+"-"+ui[e>>16&15|64]+ui[e>>24&255]+"-"+ui[63&t|128]+ui[t>>8&255]+"-"+ui[t>>16&255]+ui[t>>24&255]+ui[255&i]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Qh(n,e){return(n%e+e)%e}function O0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function z0(n,e,t){return n!==e?(t-n)/(e-n):0}function Us(n,e,t){return(1-t)*n+t*e}function B0(n,e,t,i){return Us(n,e,1-Math.exp(-t*i))}function k0(n,e=1){return e-Math.abs(Qh(n,2*e)-e)}function G0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)}function V0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)}function j0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function H0(n,e){return n+Math.random()*(e-n)}function W0(n){return n*(.5-Math.random())}function q0(n){n!==void 0&&(zp=n);let e=zp+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function X0(n){return n*Ia}function K0(n){return n*Gr}function J0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Y0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ed(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $0(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),u=s((e+i)/2),h=a((e-i)/2),m=s((e-i)/2),p=a((i-e)/2),d=s((i-e)/2);switch(r){case"XYX":n.set(o*u,l*h,l*m,o*c);break;case"YZY":n.set(l*m,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*m,o*u,o*c);break;case"XZX":n.set(o*u,l*d,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*d,o*c);break;case"ZYZ":n.set(l*d,l*p,o*u,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function gc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function td(n,e){if(e.constructor===Float32Array)return n;let t=gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function id(n,e){if(e.constructor===Float32Array)return n;let t=gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var vc={DEG2RAD:Ia,RAD2DEG:Gr,generateUUID:fn,clamp:et,euclideanModulo:Qh,mapLinear:O0,inverseLerp:z0,lerp:Us,damp:B0,pingpong:k0,smoothstep:G0,smootherstep:V0,randInt:j0,randFloat:H0,randFloatSpread:W0,seededRandom:q0,degToRad:X0,radToDeg:K0,isPowerOfTwo:J0,ceilPowerOfTwo:Y0,floorPowerOfTwo:ed,setQuaternionFromProperEuler:$0,normalize:id,denormalize:td},od=class od{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};od.prototype.isVector2=!0;var ae=od,Ht=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],m=a[s+0],p=a[s+1],d=a[s+2],v=a[s+3];if(h!==v||l!==m||c!==p||u!==d){let g=l*m+c*p+u*d+h*v;g<0&&(m=-m,p=-p,d=-d,v=-v,g=-g);let f=1-o;if(g<.9995){let b=Math.acos(g),x=Math.sin(b);f=Math.sin(f*b)/x,l=l*f+m*(o=Math.sin(o*b)/x),c=c*f+p*o,u=u*f+d*o,h=h*f+v*o}else{l=l*f+m*o,c=c*f+p*o,u=u*f+d*o,h=h*f+v*o;let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=a[s],m=a[s+1],p=a[s+2],d=a[s+3];return e[t]=o*d+u*h+l*p-c*m,e[t+1]=l*d+u*m+c*h-o*p,e[t+2]=c*d+u*p+o*m-l*h,e[t+3]=u*d-o*h-l*m-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(a/2),m=l(i/2),p=l(r/2),d=l(a/2);switch(s){case"XYZ":this._x=m*u*h+c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h-m*p*d;break;case"YXZ":this._x=m*u*h+c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h+m*p*d;break;case"ZXY":this._x=m*u*h-c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h-m*p*d;break;case"ZYX":this._x=m*u*h-c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h+m*p*d;break;case"YZX":this._x=m*u*h+c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h-m*p*d;break;case"XZY":this._x=m*u*h-c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h+m*p*d;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],m=i+o+h;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-i*c,this._z=a*u+s*c+i*l-r*o,this._w=s*u-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ld=class ld{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),u=2*(o*t-a*r),h=2*(a*i-s*t);return this.x=t+l*c+s*h-o*u,this.y=i+l*u+o*c-a*h,this.z=r+l*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return su.copy(this).projectOnVector(e),this.sub(su)}reflect(e){return this.sub(su.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ld.prototype.isVector3=!0;var A=ld,su=new A,Bp=new Ht,cd=class cd{constructor(e,t,i,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],m=i[2],p=i[5],d=i[8],v=r[0],g=r[3],f=r[6],b=r[1],x=r[4],S=r[7],y=r[2],_=r[5],E=r[8];return a[0]=s*v+o*b+l*y,a[3]=s*g+o*x+l*_,a[6]=s*f+o*S+l*E,a[1]=c*v+u*b+h*y,a[4]=c*g+u*x+h*_,a[7]=c*f+u*S+h*E,a[2]=m*v+p*b+d*y,a[5]=m*g+p*x+d*_,a[8]=m*f+p*S+d*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*a*u+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*s-o*c,m=o*l-u*a,p=c*a-s*l,d=t*h+i*m+r*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=h*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*s)*v,e[3]=m*v,e[4]=(u*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ou.makeScale(e,t)),this}rotate(e){return kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ou.makeRotation(-e)),this}translate(e,t){return kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cd.prototype.isMatrix3=!0;var Ve=cd,ou=new Ve,kp=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gp=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){let n={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=Kn(r.r),r.g=Kn(r.g),r.b=Kn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=Da(r.r),r.g=Da(r.g),r.b=Da(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Di]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:kp,fromXYZ:Gp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[ir]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:kp,fromXYZ:Gp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),n}var it=Z0();function Kn(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Da(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var xa,vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xa===void 0&&(xa=Na("canvas")),xa.width=e.width,xa.height=e.height;let r=xa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=xa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Kn(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Kn(t[i]/255)):t[i]=Kn(t[i]);return{data:t,width:e.width,height:e.height}}return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Q0=0,Ua=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(lu(r[s].image)):a.push(lu(r[s]))}else a=lu(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function lu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var ev=0,cu=new A,Qt=class n extends Sn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=fn(),this.name="",this.source=new Ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cu).x}get height(){return this.source.getSize(cu).y}get depth(){return this.source.getSize(cu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i:Ie(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null,Qt.DEFAULT_MAPPING=300,Qt.DEFAULT_ANISOTROPY=1;var ud=class ud{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],u=l[4],h=l[8],m=l[1],p=l[5],d=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-v)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+v)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,S=(p+1)/2,y=(f+1)/2,_=(u+m)/4,E=(h+v)/4,C=(d+g)/4;return x>S&&x>y?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=_/i,a=E/i):S>y?S<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(S),i=_/r,a=C/r):y<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(y),i=E/a,r=C/a),this.set(i,r,a,t),this}let b=Math.sqrt((g-d)*(g-d)+(h-v)*(h-v)+(m-u)*(m-u));return Math.abs(b)<.001&&(b=1),this.x=(g-d)/b,this.y=(h-v)/b,this.z=(m-u)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ud.prototype.isVector4=!0;var pt=ud,bl=class extends Sn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Qt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ua(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends bl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ks=class extends Qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends Qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ec=class ec{constructor(e,t,i,r,a,s,o,l,c,u,h,m,p,d,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,u,h,m,p,d,v,g)}set(e,t,i,r,a,s,o,l,c,u,h,m,p,d,v,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=a,f[5]=s,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=m,f[3]=p,f[7]=d,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ec().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ya.setFromMatrixColumn(e,0).length(),a=1/ya.setFromMatrixColumn(e,1).length(),s=1/ya.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let m=s*u,p=s*h,d=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+d*c,t[5]=m-v*c,t[9]=-o*l,t[2]=v-m*c,t[6]=d+p*c,t[10]=s*l}else if(e.order==="YXZ"){let m=l*u,p=l*h,d=c*u,v=c*h;t[0]=m+v*o,t[4]=d*o-p,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=p*o-d,t[6]=v+m*o,t[10]=s*l}else if(e.order==="ZXY"){let m=l*u,p=l*h,d=c*u,v=c*h;t[0]=m-v*o,t[4]=-s*h,t[8]=d+p*o,t[1]=p+d*o,t[5]=s*u,t[9]=v-m*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let m=s*u,p=s*h,d=o*u,v=o*h;t[0]=l*u,t[4]=d*c-p,t[8]=m*c+v,t[1]=l*h,t[5]=v*c+m,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let m=s*l,p=s*c,d=o*l,v=o*c;t[0]=l*u,t[4]=v-m*h,t[8]=d*h+p,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+d,t[10]=m-v*h}else if(e.order==="XZY"){let m=s*l,p=s*c,d=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=m*h+v,t[5]=s*u,t[9]=p*h-d,t[2]=d*h-p,t[6]=o*u,t[10]=v*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tv,e,iv)}lookAt(e,t,i){let r=this.elements;return Oi.subVectors(e,t),Oi.lengthSq()===0&&(Oi.z=1),Oi.normalize(),hr.crossVectors(i,Oi),hr.lengthSq()===0&&(Math.abs(i.z)===1?Oi.x+=1e-4:Oi.z+=1e-4,Oi.normalize(),hr.crossVectors(i,Oi)),hr.normalize(),Go.crossVectors(Oi,hr),r[0]=hr.x,r[4]=Go.x,r[8]=Oi.x,r[1]=hr.y,r[5]=Go.y,r[9]=Oi.y,r[2]=hr.z,r[6]=Go.z,r[10]=Oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],m=i[9],p=i[13],d=i[2],v=i[6],g=i[10],f=i[14],b=i[3],x=i[7],S=i[11],y=i[15],_=r[0],E=r[4],C=r[8],D=r[12],R=r[1],H=r[5],F=r[9],V=r[13],U=r[2],W=r[6],z=r[10],N=r[14],G=r[3],Z=r[7],se=r[11],fe=r[15];return a[0]=s*_+o*R+l*U+c*G,a[4]=s*E+o*H+l*W+c*Z,a[8]=s*C+o*F+l*z+c*se,a[12]=s*D+o*V+l*N+c*fe,a[1]=u*_+h*R+m*U+p*G,a[5]=u*E+h*H+m*W+p*Z,a[9]=u*C+h*F+m*z+p*se,a[13]=u*D+h*V+m*N+p*fe,a[2]=d*_+v*R+g*U+f*G,a[6]=d*E+v*H+g*W+f*Z,a[10]=d*C+v*F+g*z+f*se,a[14]=d*D+v*V+g*N+f*fe,a[3]=b*_+x*R+S*U+y*G,a[7]=b*E+x*H+S*W+y*Z,a[11]=b*C+x*F+S*z+y*se,a[15]=b*D+x*V+S*N+y*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],m=e[10],p=e[14],d=e[3],v=e[7],g=e[11],f=e[15],b=l*p-c*m,x=o*p-c*h,S=o*m-l*h,y=s*p-c*u,_=s*m-l*u,E=s*h-o*u;return t*(v*b-g*x+f*S)-i*(d*b-g*y+f*_)+r*(d*x-v*y+f*E)-a*(d*S-v*_+g*E)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-o*c)-i*(a*u-o*l)+r*(a*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],m=e[10],p=e[11],d=e[12],v=e[13],g=e[14],f=e[15],b=t*o-i*s,x=t*l-r*s,S=t*c-a*s,y=i*l-r*o,_=i*c-a*o,E=r*c-a*l,C=u*v-h*d,D=u*g-m*d,R=u*f-p*d,H=h*g-m*v,F=h*f-p*v,V=m*f-p*g,U=b*V-x*F+S*H+y*R-_*D+E*C;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/U;return e[0]=(o*V-l*F+c*H)*W,e[1]=(r*F-i*V-a*H)*W,e[2]=(v*E-g*_+f*y)*W,e[3]=(m*_-h*E-p*y)*W,e[4]=(l*R-s*V-c*D)*W,e[5]=(t*V-r*R+a*D)*W,e[6]=(g*S-d*E-f*x)*W,e[7]=(u*E-m*S+p*x)*W,e[8]=(s*F-o*R+c*C)*W,e[9]=(i*R-t*F-a*C)*W,e[10]=(d*_-v*S+f*b)*W,e[11]=(h*S-u*_-p*b)*W,e[12]=(o*D-s*H-l*C)*W,e[13]=(t*H-i*D+r*C)*W,e[14]=(v*x-d*y-g*b)*W,e[15]=(u*y-h*x+m*b)*W,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,h=o+o,m=a*c,p=a*u,d=a*h,v=s*u,g=s*h,f=o*h,b=l*c,x=l*u,S=l*h,y=i.x,_=i.y,E=i.z;return r[0]=(1-(v+f))*y,r[1]=(p+S)*y,r[2]=(d-x)*y,r[3]=0,r[4]=(p-S)*_,r[5]=(1-(m+f))*_,r[6]=(g+b)*_,r[7]=0,r[8]=(d+x)*E,r[9]=(g-b)*E,r[10]=(1-(m+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=ya.set(r[0],r[1],r[2]).length(),o=ya.set(r[4],r[5],r[6]).length(),l=ya.set(r[8],r[9],r[10]).length();a<0&&(s=-s),ln.copy(this);let c=1/s,u=1/o,h=1/l;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=u,ln.elements[5]*=u,ln.elements[6]*=u,ln.elements[8]*=h,ln.elements[9]*=h,ln.elements[10]*=h,t.setFromRotationMatrix(ln),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,a,s,o=2e3,l=!1){let c=this.elements,u=2*a/(t-e),h=2*a/(i-r),m=(t+e)/(t-e),p=(i+r)/(i-r),d,v;if(l)d=a/(s-a),v=s*a/(s-a);else if(o===2e3)d=-(s+a)/(s-a),v=-2*s*a/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-s/(s-a),v=-s*a/(s-a)}return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-r),m=-(t+e)/(t-e),p=-(i+r)/(i-r),d,v;if(l)d=1/(s-a),v=s/(s-a);else if(o===2e3)d=-2/(s-a),v=-(s+a)/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);d=-1/(s-a),v=-a/(s-a)}return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ec.prototype.isMatrix4=!0;var Ue=ec,ya=new A,ln=new Ue,tv=new A(0,0,0),iv=new A(1,1,1),hr=new A,Go=new A,Oi=new A,Vp=new Ue,jp=new Ht,Jn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],m=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(et(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-et(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jp.setFromEuler(this),this.setFromQuaternion(jp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},nv=0,Hp=new A,Ma=new Ht,kn=new Ue,Vo=new A,ws=new A,rv=new A,av=new Ht,Wp=new A(1,0,0),qp=new A(0,1,0),Xp=new A(0,0,1),Kp={type:"added"},sv={type:"removed"},Sa={type:"childadded",child:null},uu={type:"childremoved",child:null},Rt=class n extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new A,t=new Jn,i=new Ht,r=new A(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Ve}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.premultiply(Ma),this}rotateX(e){return this.rotateOnAxis(Wp,e)}rotateY(e){return this.rotateOnAxis(qp,e)}rotateZ(e){return this.rotateOnAxis(Xp,e)}translateOnAxis(e,t){return Hp.copy(e).applyQuaternion(this.quaternion),this.position.add(Hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wp,e)}translateY(e){return this.translateOnAxis(qp,e)}translateZ(e){return this.translateOnAxis(Xp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vo.copy(e):Vo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(ws,Vo,this.up):kn.lookAt(Vo,ws,this.up),this.quaternion.setFromRotationMatrix(kn),r&&(kn.extractRotation(r.matrixWorld),Ma.setFromRotationMatrix(kn),this.quaternion.premultiply(Ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kp),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sv),uu.child=e,this.dispatchEvent(uu),uu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kp),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,rv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,av,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),m=s(e.skeletons),p=s(e.animations),d=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=r,i;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rt.DEFAULT_UP=new A(0,1,0),Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ov={type:"move"},Oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&m>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ov)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new di;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},jo={h:0,s:0,l:0};function hu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=Qh(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=hu(s,a,e+1/3),this.g=hu(s,a,e),this.b=hu(s,a,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function i(a){a!==void 0&&parseFloat(a)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let i=ff[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return it.workingToColorSpace(hi.copy(this),e),65536*Math.round(et(255*hi.r,0,255))+256*Math.round(et(255*hi.g,0,255))+Math.round(et(255*hi.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(hi.copy(this),t);let i=hi.r,r=hi.g,a=hi.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let h=s-o;switch(c=u<=.5?h/(s+o):h/(2-s-o),s){case i:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-i)/h+2;break;case a:l=(i-r)/h+4}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e="srgb"){it.workingToColorSpace(hi.copy(this),e);let t=hi.r,i=hi.g,r=hi.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(dr),this.setHSL(dr.h+e,dr.s+t,dr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(dr),e.getHSL(jo);let i=Us(dr.h,jo.h,t),r=Us(dr.s,jo.s,t),a=Us(dr.l,jo.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Ne;Ne.NAMES=ff;var Tn=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},cn=new A,Gn=new A,du=new A,Vn=new A,Ta=new A,Ea=new A,Jp=new A,pu=new A,mu=new A,fu=new A,gu=new pt,vu=new pt,bu=new pt,dn=class n{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),cn.subVectors(e,t),r.cross(cn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){cn.subVectors(r,t),Gn.subVectors(i,t),du.subVectors(e,t);let s=cn.dot(cn),o=cn.dot(Gn),l=cn.dot(du),c=Gn.dot(Gn),u=Gn.dot(du),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;let m=1/h,p=(c*l-o*u)*m,d=(s*u-o*l)*m;return a.set(1-p-d,d,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Vn)!==null&&Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Vn.x),l.addScaledVector(s,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return gu.setScalar(0),vu.setScalar(0),bu.setScalar(0),gu.fromBufferAttribute(e,t),vu.fromBufferAttribute(e,i),bu.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(gu,a.x),s.addScaledVector(vu,a.y),s.addScaledVector(bu,a.z),s}static isFrontFacing(e,t,i,r){return cn.subVectors(i,t),Gn.subVectors(e,t),cn.cross(Gn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),.5*cn.cross(Gn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Ta.subVectors(r,i),Ea.subVectors(a,i),pu.subVectors(e,i);let l=Ta.dot(pu),c=Ea.dot(pu);if(l<=0&&c<=0)return t.copy(i);mu.subVectors(e,r);let u=Ta.dot(mu),h=Ea.dot(mu);if(u>=0&&h<=u)return t.copy(r);let m=l*h-u*c;if(m<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),t.copy(i).addScaledVector(Ta,s);fu.subVectors(e,a);let p=Ta.dot(fu),d=Ea.dot(fu);if(d>=0&&p<=d)return t.copy(a);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(Ea,o);let g=u*d-p*h;if(g<=0&&h-u>=0&&p-d>=0)return Jp.subVectors(a,r),o=(h-u)/(h-u+(p-d)),t.copy(r).addScaledVector(Jp,o);let f=1/(g+v+m);return s=v*f,o=m*f,t.copy(i).addScaledVector(Ta,s).addScaledVector(Ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mi=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,un):un.fromBufferAttribute(a,s),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ho.copy(i.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),Wo.subVectors(this.max,As),wa.subVectors(e.a,As),Aa.subVectors(e.b,As),Ra.subVectors(e.c,As),pr.subVectors(Aa,wa),mr.subVectors(Ra,Aa),Ur.subVectors(wa,Ra);let t=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Ur.z,Ur.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Ur.z,0,-Ur.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Ur.y,Ur.x,0];return!!_u(t,wa,Aa,Ra,Wo)&&(t=[1,0,0,0,1,0,0,0,1],!!_u(t,wa,Aa,Ra,Wo)&&(qo.crossVectors(pr,mr),t=[qo.x,qo.y,qo.z],_u(t,wa,Aa,Ra,Wo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(un).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new A,new A,new A,new A,new A,new A,new A,new A],un=new A,Ho=new Mi,wa=new A,Aa=new A,Ra=new A,pr=new A,mr=new A,Ur=new A,As=new A,Wo=new A,qo=new A,Or=new A;function _u(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Or.fromArray(n,a);let o=r.x*Math.abs(Or.x)+r.y*Math.abs(Or.y)+r.z*Math.abs(Or.z),l=e.dot(Or),c=t.dot(Or),u=i.dot(Or);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var FS=lv();function lv(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,a[l]=c|u}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var Kt=new A,Xo=new ae,cv=0,It=class extends Sn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?gc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):td(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):id(e,this.array)}};var Vs=class extends It{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var js=class extends It{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Oe=class extends It{constructor(e,t,i){super(new Float32Array(e),t,i)}},uv=new Mi,Rs=new A,xu=new A,li=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):uv.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);let t=Rs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Rs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(xu)),this.expandByPoint(Rs.copy(e.center).sub(xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hv=0,Yi=new Ue,yu=new Rt,Ca=new A,zi=new Mi,Cs=new Mi,ai=new A,dt=class n extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(F0(e)?js:Vs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ve().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yi.makeRotationFromQuaternion(e),this.applyMatrix4(Yi),this}rotateX(e){return Yi.makeRotationX(e),this.applyMatrix4(Yi),this}rotateY(e){return Yi.makeRotationY(e),this.applyMatrix4(Yi),this}rotateZ(e){return Yi.makeRotationZ(e),this.applyMatrix4(Yi),this}translate(e,t,i){return Yi.makeTranslation(e,t,i),this.applyMatrix4(Yi),this}scale(e,t,i){return Yi.makeScale(e,t,i),this.applyMatrix4(Yi),this}lookAt(e){return yu.lookAt(e),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ca).negate(),this.translate(Ca.x,Ca.y,Ca.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Oe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];zi.setFromBufferAttribute(a),this.morphTargetsRelative?(ai.addVectors(this.boundingBox.min,zi.min),this.boundingBox.expandByPoint(ai),ai.addVectors(this.boundingBox.max,zi.max),this.boundingBox.expandByPoint(ai)):(this.boundingBox.expandByPoint(zi.min),this.boundingBox.expandByPoint(zi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(e){let i=this.boundingSphere.center;if(zi.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(ai.addVectors(zi.min,Cs.min),zi.expandByPoint(ai),ai.addVectors(zi.max,Cs.max),zi.expandByPoint(ai)):(zi.expandByPoint(Cs.min),zi.expandByPoint(Cs.max))}zi.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)ai.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(ai));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ai.fromBufferAttribute(o,c),l&&(Ca.fromBufferAttribute(e,c),ai.add(Ca)),r=Math.max(r,i.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===i.count||(s=new It(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new A,l[D]=new A;let u=new A,h=new A,m=new A,p=new ae,d=new ae,v=new ae,g=new A,f=new A;function b(D,R,H){c[D]=c[R]=c[H]=1,u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,R),m.fromBufferAttribute(i,H),p.fromBufferAttribute(a,D),d.fromBufferAttribute(a,R),v.fromBufferAttribute(a,H),h.sub(u),m.sub(u),d.sub(p),v.sub(p);let F=1/(d.x*v.y-v.x*d.y);isFinite(F)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(m,-d.y).multiplyScalar(F),f.copy(m).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(F),o[D].add(g),o[R].add(g),o[H].add(g),l[D].add(f),l[R].add(f),l[H].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let D=0,R=x.length;D<R;++D){let H=x[D],F=H.start;for(let V=F,U=F+H.count;V<U;V+=3)b(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let S=new A,y=new A,_=new A,E=new A;function C(D){_.fromBufferAttribute(r,D),E.copy(_);let R=o[D];S.copy(R),S.sub(_.multiplyScalar(_.dot(R))).normalize(),y.crossVectors(E,R);let H=y.dot(l[D])<0?-1:1;s.setXYZW(D,S.x,S.y,S.z,H)}for(let D=0,R=i.count;D<R;++D)c[D]&&C(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new It(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let m=0,p=i.count;m<p;m++)i.setXYZ(m,0,0,0);let r=new A,a=new A,s=new A,o=new A,l=new A,c=new A,u=new A,h=new A;if(e)for(let m=0,p=e.count;m<p;m+=3){let d=e.getX(m+0),v=e.getX(m+1),g=e.getX(m+2);r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let m=0,p=t.count;m<p;m+=3)r.fromBufferAttribute(t,m+0),a.fromBufferAttribute(t,m+1),s.fromBufferAttribute(t,m+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ai.fromBufferAttribute(e,t),ai.normalize(),e.setXYZ(t,ai.x,ai.y,ai.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,m=new c.constructor(l.length*u),p=0,d=0;for(let v=0,g=l.length;v<g;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*u;for(let f=0;f<u;f++)m[d++]=c[p++]}return new It(m,u,h)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){let m=e(c[u],i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],h=a[c];for(let m=0,p=h.length;m<p;m++)u.push(h[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},za=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Yp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=fn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var xi=new A,Ba=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?gc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Bs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Bs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):td(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):id(e,this.data.array)}},Mu=new A,dv=new A,pv=new Ve,hn=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Mu.subVectors(i,t).cross(dv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Mu),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||pv.getNormalMatrix(e),r=this.coplanarPoint(Mu).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var mv=0,Ii=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=fn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:Ie(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new hn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var US=new A,OS=new A,zS=new A,BS=new ae,kS=new ae,GS=new Ue,VS=new A,jS=new A,HS=new A,WS=new ae,qS=new ae,XS=new ae;var KS=new A,JS=new A;var Hn=new A,Su=new A,Ko=new A,Jo=new A,Vr=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Su.copy(e).add(t).multiplyScalar(.5),Ko.copy(t).sub(e).normalize(),Jo.copy(this.origin).sub(Su);let a=.5*e.distanceTo(t),s=-this.direction.dot(Ko),o=Jo.dot(this.direction),l=-Jo.dot(Ko),c=Jo.lengthSq(),u=Math.abs(1-s*s),h,m,p,d;if(u>0)if(h=s*l-o,m=s*o-l,d=a*u,h>=0)if(m>=-d)if(m<=d){let v=1/u;h*=v,m*=v,p=h*(h+s*m+2*o)+m*(s*h+m+2*l)+c}else m=a,h=Math.max(0,-(s*m+o)),p=-h*h+m*(m+2*l)+c;else m=-a,h=Math.max(0,-(s*m+o)),p=-h*h+m*(m+2*l)+c;else m<=-d?(h=Math.max(0,-(-s*a+o)),m=h>0?-a:Math.min(Math.max(-a,-l),a),p=-h*h+m*(m+2*l)+c):m<=d?(h=0,m=Math.min(Math.max(-a,-l),a),p=m*(m+2*l)+c):(h=Math.max(0,-(s*a+o)),m=h>0?a:Math.min(Math.max(-a,-l),a),p=-h*h+m*(m+2*l)+c);else m=s>0?-a:a,h=Math.max(0,-(s*m+o)),p=-h*h+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Su).addScaledVector(Ko,m),p}intersectSphere(e,t){if(e.radius<0)return null;Hn.subVectors(e.center,this.origin);let i=Hn.dot(this.direction),r=Hn.dot(Hn)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),u>=0?(a=(e.min.y-m.y)*u,s=(e.max.y-m.y)*u):(a=(e.max.y-m.y)*u,s=(e.min.y-m.y)*u),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-m.z)*h,l=(e.max.z-m.z)*h):(o=(e.max.z-m.z)*h,l=(e.min.z-m.z)*h),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-s.x,m=e.y-s.y,p=e.z-s.z,d=t.x-s.x,v=t.y-s.y,g=t.z-s.z,f=i.x-s.x,b=i.y-s.y,x=i.z-s.z,S=Math.abs(l),y=Math.abs(c),_=Math.abs(u),E,C,D,R,H,F,V,U,W,z,N,G;if(S>=y&&S>=_?(D=l,F=h,W=d,G=f,l>=0?(E=c,C=u,R=m,H=p,V=v,U=g,z=b,N=x):(E=u,C=c,R=p,H=m,V=g,U=v,z=x,N=b)):y>=_?(D=c,F=m,W=v,G=b,c>=0?(E=u,C=l,R=p,H=h,V=g,U=d,z=x,N=f):(E=l,C=u,R=h,H=p,V=d,U=g,z=f,N=x)):(D=u,F=p,W=g,G=x,u>=0?(E=l,C=c,R=h,H=m,V=d,U=v,z=f,N=b):(E=c,C=l,R=m,H=h,V=v,U=d,z=b,N=f)),D===0)return null;let Z=E/D,se=C/D,fe=R-Z*F,q=H-se*F,ce=V-Z*W,de=U-se*W,ue=z-Z*G,Te=N-se*G,me=ue*de-Te*ce,Pe=fe*Te-q*ue,ze=ce*q-de*fe;if(r){if(me<0||Pe<0||ze<0)return null}else if((me<0||Pe<0||ze<0)&&(me>0||Pe>0||ze>0))return null;let ke=me+Pe+ze;if(ke===0)return null;let re=1/D*(me*F+Pe*W+ze*G);return(ke>0?re<0:re>0)?null:this.at(re/ke,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$i=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$p=new Ue,zr=new Vr,Yo=new li,Zp=new A,$o=new A,Zo=new A,Qo=new A,Tu=new A,el=new A,Qp=new A,tl=new A,_t=class extends Rt{constructor(e=new dt,t=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){el.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],h=a[l];u!==0&&(Tu.fromBufferAttribute(h,e),s?el.addScaledVector(Tu,u):el.addScaledVector(Tu.sub(t),u))}t.add(el)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(a),zr.copy(e.ray).recast(e.near),Yo.containsPoint(zr.origin)===!1&&(zr.intersectSphere(Yo,Zp)===null||zr.origin.distanceToSquared(Zp)>(e.far-e.near)**2))return;$p.copy(a).invert(),zr.copy(e.ray).applyMatrix4($p),i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,zr)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,m=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let d=0,v=m.length;d<v;d++){let g=m[d],f=s[g.materialIndex];for(let b=Math.max(g.start,p.start),x=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));b<x;b+=3)r=il(this,f,e,i,c,u,h,o.getX(b),o.getX(b+1),o.getX(b+2)),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);d<v;d+=3)r=il(this,s,e,i,c,u,h,o.getX(d),o.getX(d+1),o.getX(d+2)),r&&(r.faceIndex=Math.floor(d/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let d=0,v=m.length;d<v;d++){let g=m[d],f=s[g.materialIndex];for(let b=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));b<x;b+=3)r=il(this,f,e,i,c,u,h,b,b+1,b+2),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);d<v;d+=3)r=il(this,s,e,i,c,u,h,d,d+1,d+2),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}};function fv(n,e,t,i,r,a,s,o){let l;if(l=e.side===1?i.intersectTriangle(s,a,r,!0,o):i.intersectTriangle(r,a,s,e.side===0,o),l===null)return null;tl.copy(o),tl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(tl);return c<t.near||c>t.far?null:{distance:c,point:tl.clone(),object:n}}function il(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,$o),n.getVertexPosition(l,Zo),n.getVertexPosition(c,Qo);let u=fv(n,e,t,i,$o,Zo,Qo,Qp);if(u){let h=new A;dn.getBarycoord(Qp,$o,Zo,Qo,h),r&&(u.uv=dn.getInterpolatedAttribute(r,o,l,c,h,new ae)),a&&(u.uv1=dn.getInterpolatedAttribute(a,o,l,c,h,new ae)),s&&(u.normal=dn.getInterpolatedAttribute(s,o,l,c,h,new A),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new A,materialIndex:0};dn.getNormal($o,Zo,Qo,m.normal),u.face=m,u.barycoord=h}return u}var Ps=new pt,em=new pt,tm=new pt,gv=new pt,im=new Ue,nl=new A,Eu=new li,nm=new Ue,wu=new Vr,Hs=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,nl),this.boundingBox.expandByPoint(nl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,nl),this.boundingSphere.expandByPoint(nl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eu.copy(this.boundingSphere),Eu.applyMatrix4(r),e.ray.intersectsSphere(Eu)!==!1&&(nm.copy(r).invert(),wu.copy(e.ray).applyMatrix4(nm),this.boundingBox!==null&&wu.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,wu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;em.fromBufferAttribute(r.attributes.skinIndex,e),tm.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ps.copy(t),t.set(0,0,0,0)):(Ps.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ps.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=tm.getComponent(a);if(s!==0){let o=em.getComponent(a);im.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(gv.copy(Ps).applyMatrix4(im),s)}}return t.isVector4&&(t.w=Ps.w),t.applyMatrix4(this.bindMatrixInverse)}},ka=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yn=class extends Qt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,u=1003,h,m){super(null,s,o,l,c,u,r,a,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rm=new Ue,vv=new Ue,Ws=class n{constructor(e=[],t=[]){this.uuid=fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ue;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:vv;rm.multiplyMatrices(o,t[a]),rm.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Yn(t,e,e,1023,1015);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(Ie("Skeleton: No bone found with UUID:",a),s=new ka),this.bones.push(s),this.boneInverses.push(new Ue().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Si=class extends It{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pa=new Ue,am=new Ue,rl=[],sm=new Mi,bv=new Ue,Ls=new _t,Is=new li,jr=class extends _t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,bv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pa),sm.copy(e.boundingBox).applyMatrix4(Pa),this.boundingBox.union(sm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pa),Is.copy(e.boundingSphere).applyMatrix4(Pa),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(i),e.ray.intersectsSphere(Is)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Pa),am.multiplyMatrices(i,Pa),Ls.matrixWorld=am,Ls.raycast(e,rl);for(let s=0,o=rl.length;s<o;s++){let l=rl[s];l.instanceId=a,l.object=this,t.push(l)}rl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yn(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Br=new li,_v=new ae(.5,.5),al=new A,$n=class{constructor(e=new hn,t=new hn,i=new hn,r=new hn,a=new hn,s=new hn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],h=a[5],m=a[6],p=a[7],d=a[8],v=a[9],g=a[10],f=a[11],b=a[12],x=a[13],S=a[14],y=a[15];if(r[0].setComponents(c-s,p-u,f-d,y-b).normalize(),r[1].setComponents(c+s,p+u,f+d,y+b).normalize(),r[2].setComponents(c+o,p+h,f+v,y+x).normalize(),r[3].setComponents(c-o,p-h,f-v,y-x).normalize(),i)r[4].setComponents(l,m,g,S).normalize(),r[5].setComponents(c-l,p-m,f-g,y-S).normalize();else if(r[4].setComponents(c-l,p-m,f-g,y-S).normalize(),t===2e3)r[5].setComponents(c+l,p+m,f+g,y+S).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,m,g,S).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){Br.center.set(0,0,0);let t=_v.distanceTo(e.center);return Br.radius=.7071067811865476+t,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(al.x=r.normal.x>0?e.max.x:e.min.x,al.y=r.normal.y>0?e.max.y:e.min.y,al.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},om=new Ue,qs=class n{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];om.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new $n),i[r].setFromProjectionMatrix(om,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $n),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Nu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},YS=new Ue,$S=new Ne(1,1,1),ZS=new $n,QS=new qs,eT=new Mi,tT=new li,iT=new A,nT=new A,rT=new A,aT=new A,sT=new Nu,oT=new _t;var Ga=class extends Ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xl=new A,yl=new A,lm=new Ue,Ds=new Vr,sl=new li,Au=new A,cm=new A,Hr=class extends Rt{constructor(e=new dt,t=new Ga){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)xl.fromBufferAttribute(t,r-1),yl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=xl.distanceTo(yl);e.setAttribute("lineDistance",new Oe(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sl.copy(i.boundingSphere),sl.applyMatrix4(r),sl.radius+=a,e.ray.intersectsSphere(sl)===!1)return;lm.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(lm);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let m=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let d=m,v=p-1;d<v;d+=c){let g=u.getX(d),f=u.getX(d+1),b=ol(this,e,Ds,l,g,f,d);b&&t.push(b)}if(this.isLineLoop){let d=u.getX(p-1),v=u.getX(m),g=ol(this,e,Ds,l,d,v,p-1);g&&t.push(g)}}else{let m=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let d=m,v=p-1;d<v;d+=c){let g=ol(this,e,Ds,l,d,d+1,d);g&&t.push(g)}if(this.isLineLoop){let d=ol(this,e,Ds,l,p-1,m,p-1);d&&t.push(d)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function ol(n,e,t,i,r,a,s){let o=n.geometry.attributes.position;if(xl.fromBufferAttribute(o,r),yl.fromBufferAttribute(o,a),t.distanceSqToSegment(xl,yl,Au,cm)>i)return;Au.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Au);return l<e.near||l>e.far?void 0:{distance:l,point:cm.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var um=new A,hm=new A,Xs=class extends Hr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)um.fromBufferAttribute(t,r),hm.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+um.distanceTo(hm);e.setAttribute("lineDistance",new Oe(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ks=class extends Hr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Va=class extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dm=new Ue,Fu=new Vr,ll=new li,cl=new A,Js=class extends Rt{constructor(e=new dt,t=new Va){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ll.copy(i.boundingSphere),ll.applyMatrix4(r),ll.radius+=a,e.ray.intersectsSphere(ll)===!1)return;dm.copy(r).invert(),Fu.copy(e.ray).applyMatrix4(dm);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null)for(let h=Math.max(0,s.start),m=Math.min(c.count,s.start+s.count);h<m;h++){let p=c.getX(h);cl.fromBufferAttribute(u,p),pm(cl,p,l,r,e,t,this)}else for(let h=Math.max(0,s.start),m=Math.min(u.count,s.start+s.count);h<m;h++)cl.fromBufferAttribute(u,h),pm(cl,h,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function pm(n,e,t,i,r,a,s){let o=Fu.distanceSqToPoint(n);if(o<t){let l=new A;Fu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Ys=class extends Qt{constructor(e=[],t=301,i,r,a,s,o,l,c,u){super(e,t,i,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wr=class extends Qt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zn=class extends Qt{constructor(e,t,i=1014,r,a,s,o=1003,l=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,a,s,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ua(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$s=class extends Zn{constructor(e,t=1014,i=301,r,a,s=1003,o=1003,l,c=1026){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,a,s,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zs=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qr=class n extends dt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],u=[],h=[],m=0,p=0;function d(v,g,f,b,x,S,y,_,E,C,D){let R=S/E,H=y/C,F=S/2,V=y/2,U=_/2,W=E+1,z=C+1,N=0,G=0,Z=new A;for(let se=0;se<z;se++){let fe=se*H-V;for(let q=0;q<W;q++){let ce=q*R-F;Z[v]=ce*b,Z[g]=fe*x,Z[f]=U,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[g]=0,Z[f]=_>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(q/E),h.push(1-se/C),N+=1}}for(let se=0;se<C;se++)for(let fe=0;fe<E;fe++){let q=m+fe+W*se,ce=m+fe+W*(se+1),de=m+(fe+1)+W*(se+1),ue=m+(fe+1)+W*se;l.push(q,ce,ue),l.push(ce,de,ue),G+=6}o.addGroup(p,G,D),p+=G,m+=N}d("z","y","x",-1,-1,i,t,e,s,a,0),d("z","y","x",1,-1,i,t,-e,s,a,1),d("x","z","y",1,1,e,i,t,r,s,2),d("x","z","y",1,-1,e,i,-t,r,s,3),d("x","y","z",1,-1,e,t,i,r,a,4),d("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ml=class n extends dt{constructor(e=1,t=1,i=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,m=t,p=2*h+m,d=2*i+a,v=r+1,g=new A,f=new A;for(let b=0;b<=d;b++){let x=0,S=0,y=0,_=0;if(b<=i){let D=b/i,R=D*Math.PI/2;S=-u-e*Math.cos(R),y=e*Math.sin(R),_=-e*Math.cos(R),x=D*h}else if(b<=i+a){let D=(b-i)/a;S=D*t-u,y=e,_=0,x=h+D*m}else{let D=(b-i-a)/i,R=D*Math.PI/2;S=u+e*Math.sin(R),y=e*Math.cos(R),_=e*Math.sin(R),x=h+m+D*h}let E=Math.max(0,Math.min(1,x/p)),C=0;b===0?C=.5/r:b===d&&(C=-.5/r);for(let D=0;D<=r;D++){let R=D/r,H=R*Math.PI*2,F=Math.sin(H),V=Math.cos(H);f.x=-y*V,f.y=S,f.z=y*F,o.push(f.x,f.y,f.z),g.set(-y*V,_,y*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+C,E)}if(b>0){let D=(b-1)*v;for(let R=0;R<r;R++){let H=D+R,F=D+R+1,V=b*v+R,U=b*v+R+1;s.push(H,F,V),s.push(F,U,V)}}}this.setIndex(s),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Sl=class n extends dt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new A,u=new ae;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,m=3;h<=t;h++,m+=3){let p=i+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(s[m]/e+1)/2,u.y=(s[m+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(o,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vr=class n extends dt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],m=[],p=[],d=0,v=[],g=i/2,f=0;function b(x){let S=d,y=new ae,_=new A,E=0,C=x===!0?e:t,D=x===!0?1:-1;for(let H=1;H<=r;H++)h.push(0,g*D,0),m.push(0,D,0),p.push(.5,.5),d++;let R=d;for(let H=0;H<=r;H++){let F=H/r*l+o,V=Math.cos(F),U=Math.sin(F);_.x=C*U,_.y=g*D,_.z=C*V,h.push(_.x,_.y,_.z),m.push(0,D,0),y.x=.5*V+.5,y.y=.5*U*D+.5,p.push(y.x,y.y),d++}for(let H=0;H<r;H++){let F=S+H,V=R+H;x===!0?u.push(V,V+1,F):u.push(V+1,V,F),E+=3}c.addGroup(f,E,x===!0?1:2),f+=E}(function(){let x=new A,S=new A,y=0,_=(t-e)/i;for(let E=0;E<=a;E++){let C=[],D=E/a,R=D*(t-e)+e;for(let H=0;H<=r;H++){let F=H/r,V=F*l+o,U=Math.sin(V),W=Math.cos(V);S.x=R*U,S.y=-D*i+g,S.z=R*W,h.push(S.x,S.y,S.z),x.set(U,_,W).normalize(),m.push(x.x,x.y,x.z),p.push(F,1-D),C.push(d++)}v.push(C)}for(let E=0;E<r;E++)for(let C=0;C<a;C++){let D=v[C][E],R=v[C+1][E],H=v[C+1][E+1],F=v[C][E+1];(e>0||C!==0)&&(u.push(D,R,F),y+=3),(t>0||C!==a-1)&&(u.push(R,H,F),y+=3)}c.addGroup(f,y,0),f+=y})(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(m,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tl=class n extends vr{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},br=class n extends dt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(p,d,v,g){let f=g+1,b=[];for(let x=0;x<=f;x++){b[x]=[];let S=p.clone().lerp(v,x/f),y=d.clone().lerp(v,x/f),_=f-x;for(let E=0;E<=_;E++)b[x][E]=E===0&&x===f?S:S.clone().lerp(y,E/_)}for(let x=0;x<f;x++)for(let S=0;S<2*(f-x)-1;S++){let y=Math.floor(S/2);S%2==0?(l(b[x][y+1]),l(b[x+1][y]),l(b[x][y])):(l(b[x][y+1]),l(b[x+1][y+1]),l(b[x+1][y]))}}function l(p){a.push(p.x,p.y,p.z)}function c(p,d){let v=3*p;d.x=e[v+0],d.y=e[v+1],d.z=e[v+2]}function u(p,d,v,g){g<0&&p.x===1&&(s[d]=p.x-1),v.x===0&&v.z===0&&(s[d]=g/2/Math.PI+.5)}function h(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let d=new A,v=new A,g=new A;for(let f=0;f<t.length;f+=3)c(t[f+0],d),c(t[f+1],v),c(t[f+2],g),o(d,v,g,p)})(r),(function(p){let d=new A;for(let v=0;v<a.length;v+=3)d.x=a[v+0],d.y=a[v+1],d.z=a[v+2],d.normalize().multiplyScalar(p),a[v+0]=d.x,a[v+1]=d.y,a[v+2]=d.z})(i),(function(){let p=new A;for(let d=0;d<a.length;d+=3){p.x=a[d+0],p.y=a[d+1],p.z=a[d+2];let v=h(p)/2/Math.PI+.5,g=m(p)/Math.PI+.5;s.push(v,1-g)}(function(){let d=new A,v=new A,g=new A,f=new A,b=new ae,x=new ae,S=new ae;for(let y=0,_=0;y<a.length;y+=9,_+=6){d.set(a[y+0],a[y+1],a[y+2]),v.set(a[y+3],a[y+4],a[y+5]),g.set(a[y+6],a[y+7],a[y+8]),b.set(s[_+0],s[_+1]),x.set(s[_+2],s[_+3]),S.set(s[_+4],s[_+5]),f.copy(d).add(v).add(g).divideScalar(3);let E=h(f);u(b,_+0,d,E),u(x,_+2,v,E),u(S,_+4,g,E)}})(),(function(){for(let d=0;d<s.length;d+=6){let v=s[d+0],g=s[d+2],f=s[d+4],b=Math.max(v,g,f),x=Math.min(v,g,f);b>.9&&x<.1&&(v<.2&&(s[d+0]+=1),g<.2&&(s[d+2]+=1),f<.2&&(s[d+4]+=1))}})()})(),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(a.slice(),3)),this.setAttribute("uv",new Oe(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},El=class n extends br{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ul=new A,hl=new A,Ru=new A,dl=new dn,wl=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Ia*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),m=new Map,p=[];for(let d=0;d<l;d+=3){s?(c[0]=s.getX(d),c[1]=s.getX(d+1),c[2]=s.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:v,b:g,c:f}=dl;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),dl.getNormal(Ru),h[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let b=0;b<3;b++){let x=(b+1)%3,S=h[b],y=h[x],_=dl[u[b]],E=dl[u[x]],C=`${S}_${y}`,D=`${y}_${S}`,R=m.get(D);R?(Ru.dot(R.normal)<=a&&(p.push(_.x,_.y,_.z),p.push(E.x,E.y,E.z)),m.set(D,null)):m.has(C)||m.set(C,{index0:c[b],index1:c[x],normal:Ru.clone()})}}for(let d of m.values())if(d){let{index0:v,index1:g}=d;ul.fromBufferAttribute(o,v),hl.fromBufferAttribute(o,g),p.push(ul.x,ul.y,ul.z),p.push(hl.x,hl.y,hl.z)}this.setAttribute("position",new Oe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ie("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let u=i[r];return(r+(s-u)/(i[r+1]-u))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ae:new A);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new A,r=[],a=[],s=[],o=new A,l=new Ue;for(let p=0;p<=e;p++){let d=p/e;r[p]=this.getTangentAt(d,new A)}a[0]=new A,s[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),m=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),m<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(et(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,d))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(et(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let d=1;d<=e;d++)a[d].applyMatrix4(l.makeRotationAxis(r[d],p*d)),s[d].crossVectors(r[d],a[d])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ja=class extends Bi{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,p=c-this.aY;l=m*u-p*h+this.aX,c=m*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Al=class extends ja{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function nd(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,u,h){let m=(s-a)/c-(o-a)/(c+u)+(o-s)/u,p=(o-s)/u-(l-s)/(u+h)+(l-o)/h;m*=u,p*=u,r(s,o,m,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var mm=new A,fm=new A,Cu=new nd,Pu=new nd,Lu=new nd,Rl=class extends Bi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new A){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),u=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1),this.closed||c>0?o=r[(c-1)%a]:(fm.subVectors(r[0],r[1]).add(r[0]),o=fm);let h=r[c%a],m=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(mm.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=mm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(o.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(m),p),g=Math.pow(m.distanceToSquared(l),p);v<1e-4&&(v=1),d<1e-4&&(d=v),g<1e-4&&(g=v),Cu.initNonuniformCatmullRom(o.x,h.x,m.x,l.x,d,v,g),Pu.initNonuniformCatmullRom(o.y,h.y,m.y,l.y,d,v,g),Lu.initNonuniformCatmullRom(o.z,h.z,m.z,l.z,d,v,g)}else this.curveType==="catmullrom"&&(Cu.initCatmullRom(o.x,h.x,m.x,l.x,this.tension),Pu.initCatmullRom(o.y,h.y,m.y,l.y,this.tension),Lu.initCatmullRom(o.z,h.z,m.z,l.z,this.tension));return i.set(Cu.calc(u),Pu.calc(u),Lu.calc(u)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gm(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function xv(n,e){let t=1-n;return t*t*e}function yv(n,e){return 2*(1-n)*n*e}function Mv(n,e){return n*n*e}function Os(n,e,t,i){return xv(n,e)+yv(n,t)+Mv(n,i)}function Sv(n,e){let t=1-n;return t*t*t*e}function Tv(n,e){let t=1-n;return 3*t*t*n*e}function Ev(n,e){return 3*(1-n)*n*n*e}function wv(n,e){return n*n*n*e}function zs(n,e,t,i,r){return Sv(n,e)+Tv(n,t)+Ev(n,i)+wv(n,r)}var Qs=class extends Bi{constructor(e=new ae,t=new ae,i=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ae){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(zs(e,r.x,a.x,s.x,o.x),zs(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends Bi{constructor(e=new A,t=new A,i=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new A){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(zs(e,r.x,a.x,s.x,o.x),zs(e,r.y,a.y,s.y,o.y),zs(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends Bi{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends Bi{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends Bi{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Os(e,r.x,a.x,s.x),Os(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends Bi{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Os(e,r.x,a.x,s.x),Os(e,r.y,a.y,s.y),Os(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends Bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],h=r[s>r.length-3?r.length-1:s+2];return i.set(gm(o,l.x,c.x,u.x,h.x),gm(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ae().fromArray(r))}return this}},Ll=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:Rl,CubicBezierCurve:Qs,CubicBezierCurve3:Cl,EllipseCurve:ja,LineCurve:eo,LineCurve3:Pl,QuadraticBezierCurve:to,QuadraticBezierCurve3:io,SplineCurve:no}),Il=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ll[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Ll[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ro=class extends Il{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new eo(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new to(this.currentPoint.clone(),new ae(e,t),new ae(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Qs(this.currentPoint.clone(),new ae(e,t),new ae(i,r),new ae(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new no(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new ja(e,t,i,r,a,s,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ao=class extends ro{constructor(e){super(e),this.uuid=fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ro().fromJSON(r))}return this}};function Av(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=gf(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(i&&(a=Iv(n,e,a,t)),n.length>80*t){o=n[0],l=n[1];let u=o,h=l;for(let m=t;m<r;m+=t){let p=n[m],d=n[m+1];p<o&&(o=p),d<l&&(l=d),p>u&&(u=p),d>h&&(h=d)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return so(a,s,t,o,l,c,0),s}function gf(n,e,t,i,r){let a;if(r===jv(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=vm(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=vm(s/i|0,n[s],n[s+1],a);return a&&Ha(a,a.next)&&(lo(a),a=a.next),a}function Xr(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Ha(i,i.next)&&zt(i.prev,i,i.next)!==0)i=i.next;else{if(lo(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function so(n,e,t,i,r,a,s){if(!n)return;!s&&a&&Ov(n,i,r,a);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(a?Cv(n,i,r,a):Rv(n))e.push(l.i,n.i,c.i),lo(n),n=c.next,o=c.next;else if((n=c)===o){s?s===1?so(n=Pv(Xr(n),e),e,t,i,r,a,2):s===2&&Lv(n,e,t,i,r,a):so(Xr(n),e,t,i,r,a,1);break}}}function Rv(n){let e=n.prev,t=n,i=n.next;if(zt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(r,a,s),h=Math.min(o,l,c),m=Math.max(r,a,s),p=Math.max(o,l,c),d=i.next;for(;d!==e;){if(d.x>=u&&d.x<=m&&d.y>=h&&d.y<=p&&Ns(r,o,a,l,s,c,d.x,d.y)&&zt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Cv(n,e,t,i){let r=n.prev,a=n,s=n.next;if(zt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,u=r.y,h=a.y,m=s.y,p=Math.min(o,l,c),d=Math.min(u,h,m),v=Math.max(o,l,c),g=Math.max(u,h,m),f=Uu(p,d,e,t,i),b=Uu(v,g,e,t,i),x=n.prevZ,S=n.nextZ;for(;x&&x.z>=f&&S&&S.z<=b;){if(x.x>=p&&x.x<=v&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&Ns(o,u,l,h,c,m,x.x,x.y)&&zt(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=p&&S.x<=v&&S.y>=d&&S.y<=g&&S!==r&&S!==s&&Ns(o,u,l,h,c,m,S.x,S.y)&&zt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=v&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&Ns(o,u,l,h,c,m,x.x,x.y)&&zt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=b;){if(S.x>=p&&S.x<=v&&S.y>=d&&S.y<=g&&S!==r&&S!==s&&Ns(o,u,l,h,c,m,S.x,S.y)&&zt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Pv(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Ha(i,r)&&bf(i,t,t.next,r)&&oo(i,r)&&oo(r,i)&&(e.push(i.i,t.i,r.i),lo(t),lo(t.next),t=n=r),t=t.next}while(t!==n);return Xr(t)}function Lv(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&kv(s,o)){let l=_f(s,o);return s=Xr(s,s.next),l=Xr(l,l.next),so(s,e,t,i,r,a,0),void so(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Iv(n,e,t,i){let r=[];for(let a=0,s=e.length;a<s;a++){let o=gf(n,e[a]*i,a<s-1?e[a+1]*i:n.length,i,!1);o===o.next&&(o.steiner=!0),r.push(Bv(o))}r.sort(Dv);for(let a=0;a<r.length;a++)t=Nv(r[a],t);return t}function Dv(n,e){let t=n.x-e.x;return t===0&&(t=n.y-e.y,t===0)&&(t=(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Nv(n,e){let t=Fv(n,e);if(!t)return e;let i=_f(t,n);return Xr(i,i.next),Xr(t,t.next)}function Fv(n,e){let t=e,i=n.x,r=n.y,a,s=-1/0;if(Ha(n,t))return t;do{if(Ha(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&vf(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);oo(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Uv(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Uv(n,e){return zt(n.prev,n,e.prev)<0&&zt(e.next,n,n.next)<0}function Ov(n,e,t,i){let r=n;do r.z===0&&(r.z=Uu(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,zv(r)}function zv(n){let e,t=1;do{let i,r=n;n=null;let a=null;for(e=0;r;){e++;let s=r,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(i=r,r=r.nextZ,o--):(i=s,s=s.nextZ,l--),a?a.nextZ=i:n=i,i.prevZ=a,a=i;r=s}a.nextZ=null,t*=2}while(e>1);return n}function Uu(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Bv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function vf(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function Ns(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&vf(n,e,t,i,r,a,s,o)}function kv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Gv(n,e)&&(oo(n,e)&&oo(e,n)&&Vv(n,e)&&(zt(n.prev,n,e.prev)||zt(n,e.prev,e))||Ha(n,e)&&zt(n.prev,n,n.next)>0&&zt(e.prev,e,e.next)>0)}function zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ha(n,e){return n.x===e.x&&n.y===e.y}function bf(n,e,t,i){let r=ml(zt(n,e,t)),a=ml(zt(n,e,i)),s=ml(zt(t,i,n)),o=ml(zt(t,i,e));return r!==a&&s!==o||!(r!==0||!pl(n,t,e))||!(a!==0||!pl(n,i,e))||!(s!==0||!pl(t,n,i))||!(o!==0||!pl(t,e,i))}function pl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ml(n){return n>0?1:n<0?-1:0}function Gv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&bf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function oo(n,e){return zt(n.prev,n,n.next)<0?zt(n,e,n.next)>=0&&zt(n,n.prev,e)>=0:zt(n,e,n.prev)<0||zt(n,n.next,e)<0}function Vv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function _f(n,e){let t=Ou(n.i,n.x,n.y),i=Ou(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function vm(n,e,t,i){let r=Ou(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function lo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ou(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jv(n,e,t,i){let r=0;for(let a=e,s=t-i;a<t;a+=i)r+=(n[s]-n[a])*(n[a+1]+n[s+1]),s=a;return r}var zu=class{static triangulate(e,t,i=2){return Av(e,t,i)}},yn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];bm(e),_m(i,e);let s=e.length;t.forEach(bm);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,_m(i,t[l]);let o=zu.triangulate(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function bm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function _m(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Dl=class n extends dt{constructor(e=new ao([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,m=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Hv,x,S,y,_,E,C=!1;if(f){x=f.getSpacedPoints(u),C=!0,m=!1;let re=!!f.isCatmullRomCurve3&&f.closed;S=f.computeFrenetFrames(u,re),y=new A,_=new A,E=new A}m||(g=0,p=0,d=0,v=0);let D=o.extractPoints(c),R=D.shape,H=D.holes;if(!yn.isClockWise(R)){R=R.reverse();for(let re=0,oe=H.length;re<oe;re++){let L=H[re];yn.isClockWise(L)&&(H[re]=L.reverse())}}function F(re){let oe=10000000000000001e-36,L=re[0];for(let Y=1;Y<=re.length;Y++){let T=Y%re.length,M=re[T],P=M.x-L.x,j=M.y-L.y,k=P*P+j*j,K=Math.max(Math.abs(M.x),Math.abs(M.y),Math.abs(L.x),Math.abs(L.y));k<=oe*K*K?(re.splice(T,1),Y--):L=M}}F(R),H.forEach(F);let V=H.length,U=R;for(let re=0;re<V;re++){let oe=H[re];R=R.concat(oe)}function W(re,oe,L){return oe||Ge("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(oe,L)}let z=R.length;function N(re,oe,L){let Y,T,M,P=re.x-oe.x,j=re.y-oe.y,k=L.x-re.x,K=L.y-re.y,ee=P*P+j*j,I=P*K-j*k;if(Math.abs(I)>Number.EPSILON){let Q=Math.sqrt(ee),ve=Math.sqrt(k*k+K*K),ge=oe.x-j/Q,ne=oe.y+P/Q,Xe=((L.x-K/ve-ge)*K-(L.y+k/ve-ne)*k)/(P*K-j*k);Y=ge+P*Xe-re.x,T=ne+j*Xe-re.y;let pe=Y*Y+T*T;if(pe<=2)return new ae(Y,T);M=Math.sqrt(pe/2)}else{let Q=!1;P>Number.EPSILON?k>Number.EPSILON&&(Q=!0):P<-Number.EPSILON?k<-Number.EPSILON&&(Q=!0):Math.sign(j)===Math.sign(K)&&(Q=!0),Q?(Y=-j,T=P,M=Math.sqrt(ee)):(Y=P,T=j,M=Math.sqrt(ee/2))}return new ae(Y/M,T/M)}let G=[];for(let re=0,oe=U.length,L=oe-1,Y=re+1;re<oe;re++,L++,Y++)L===oe&&(L=0),Y===oe&&(Y=0),G[re]=N(U[re],U[L],U[Y]);let Z=[],se,fe,q=G.concat();for(let re=0,oe=V;re<oe;re++){let L=H[re];se=[];for(let Y=0,T=L.length,M=T-1,P=Y+1;Y<T;Y++,M++,P++)M===T&&(M=0),P===T&&(P=0),se[Y]=N(L[Y],L[M],L[P]);Z.push(se),q=q.concat(se)}if(g===0)fe=yn.triangulateShape(U,H);else{let re=[],oe=[];for(let L=0;L<g;L++){let Y=L/g,T=p*Math.cos(Y*Math.PI/2),M=d*Math.sin(Y*Math.PI/2)+v;for(let P=0,j=U.length;P<j;P++){let k=W(U[P],G[P],M);Te(k.x,k.y,-T),Y===0&&re.push(k)}for(let P=0,j=V;P<j;P++){let k=H[P];se=Z[P];let K=[];for(let ee=0,I=k.length;ee<I;ee++){let Q=W(k[ee],se[ee],M);Te(Q.x,Q.y,-T),Y===0&&K.push(Q)}Y===0&&oe.push(K)}}fe=yn.triangulateShape(re,oe)}let ce=fe.length,de=d+v;for(let re=0;re<z;re++){let oe=m?W(R[re],q[re],de):R[re];C?(_.copy(S.normals[0]).multiplyScalar(oe.x),y.copy(S.binormals[0]).multiplyScalar(oe.y),E.copy(x[0]).add(_).add(y),Te(E.x,E.y,E.z)):Te(oe.x,oe.y,0)}for(let re=1;re<=u;re++)for(let oe=0;oe<z;oe++){let L=m?W(R[oe],q[oe],de):R[oe];C?(_.copy(S.normals[re]).multiplyScalar(L.x),y.copy(S.binormals[re]).multiplyScalar(L.y),E.copy(x[re]).add(_).add(y),Te(E.x,E.y,E.z)):Te(L.x,L.y,h/u*re)}for(let re=g-1;re>=0;re--){let oe=re/g,L=p*Math.cos(oe*Math.PI/2),Y=d*Math.sin(oe*Math.PI/2)+v;for(let T=0,M=U.length;T<M;T++){let P=W(U[T],G[T],Y);Te(P.x,P.y,h+L)}for(let T=0,M=H.length;T<M;T++){let P=H[T];se=Z[T];for(let j=0,k=P.length;j<k;j++){let K=W(P[j],se[j],Y);C?Te(K.x,K.y+x[u-1].y,x[u-1].x+L):Te(K.x,K.y,h+L)}}}function ue(re,oe){let L=re.length;for(;--L>=0;){let Y=L,T=L-1;T<0&&(T=re.length-1);for(let M=0,P=u+2*g;M<P;M++){let j=z*M,k=z*(M+1);Pe(oe+Y+j,oe+T+j,oe+T+k,oe+Y+k)}}}function Te(re,oe,L){l.push(re),l.push(oe),l.push(L)}function me(re,oe,L){ze(re),ze(oe),ze(L);let Y=r.length/3,T=b.generateTopUV(i,r,Y-3,Y-2,Y-1);ke(T[0]),ke(T[1]),ke(T[2])}function Pe(re,oe,L,Y){ze(re),ze(oe),ze(Y),ze(oe),ze(L),ze(Y);let T=r.length/3,M=b.generateSideWallUV(i,r,T-6,T-3,T-2,T-1);ke(M[0]),ke(M[1]),ke(M[3]),ke(M[1]),ke(M[2]),ke(M[3])}function ze(re){r.push(l[3*re+0]),r.push(l[3*re+1]),r.push(l[3*re+2])}function ke(re){a.push(re.x),a.push(re.y)}(function(){let re=r.length/3;if(m){let oe=0,L=z*oe;for(let Y=0;Y<ce;Y++){let T=fe[Y];me(T[2]+L,T[1]+L,T[0]+L)}oe=u+2*g,L=z*oe;for(let Y=0;Y<ce;Y++){let T=fe[Y];me(T[0]+L,T[1]+L,T[2]+L)}}else{for(let oe=0;oe<ce;oe++){let L=fe[oe];me(L[2],L[1],L[0])}for(let oe=0;oe<ce;oe++){let L=fe[oe];me(L[0]+z*u,L[1]+z*u,L[2]+z*u)}}i.addGroup(re,r.length/3-re,0)})(),(function(){let re=r.length/3,oe=0;ue(U,oe),oe+=U.length;for(let L=0,Y=H.length;L<Y;L++){let T=H[L];ue(T,oe),oe+=T.length}i.addGroup(re,r.length/3-re,1)})()}this.setAttribute("position",new Oe(r,3)),this.setAttribute("uv",new Oe(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Wv(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ll[r.type]().fromJSON(r)),new n(i,e.options)}},Hv={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],u=e[3*r+1];return[new ae(a,s),new ae(o,l),new ae(c,u)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],u=e[3*i+1],h=e[3*i+2],m=e[3*r],p=e[3*r+1],d=e[3*r+2],v=e[3*a],g=e[3*a+1],f=e[3*a+2];return Math.abs(o-u)<Math.abs(s-c)?[new ae(s,1-l),new ae(c,1-h),new ae(m,1-d),new ae(v,1-f)]:[new ae(o,1-l),new ae(u,1-h),new ae(p,1-d),new ae(g,1-f)]}};function Wv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Nl=class n extends br{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wa=class n extends dt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=et(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],u=1/t,h=new A,m=new ae,p=new A,d=new A,v=new A,g=0,f=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,p.x=1*f,p.y=-g,p.z=0*f,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,p.x=1*f,p.y=-g,p.z=0*f,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let b=0;b<=t;b++){let x=i+b*u*r,S=Math.sin(x),y=Math.cos(x);for(let _=0;_<=e.length-1;_++){h.x=e[_].x*S,h.y=e[_].y,h.z=e[_].x*y,s.push(h.x,h.y,h.z),m.x=b/t,m.y=_/(e.length-1),o.push(m.x,m.y);let E=l[3*_+0]*S,C=l[3*_+1],D=l[3*_+0]*y;c.push(E,C,D)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let S=x+b*e.length,y=S,_=S+e.length,E=S+e.length+1,C=S+1;a.push(y,_,C),a.push(E,C,_)}this.setIndex(a),this.setAttribute("position",new Oe(s,3)),this.setAttribute("uv",new Oe(o,2)),this.setAttribute("normal",new Oe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Fl=class n extends br{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ki=class n extends dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,m=t/l,p=[],d=[],v=[],g=[];for(let f=0;f<u;f++){let b=f*m-s;for(let x=0;x<c;x++){let S=x*h-a;d.push(S,-b,0),v.push(0,0,1),g.push(x/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let x=b+c*f,S=b+c*(f+1),y=b+1+c*(f+1),_=b+1+c*f;p.push(x,S,_),p.push(S,y,_)}this.setIndex(p),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ul=class n extends dt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],u=[],h=e,m=(t-e)/(r=Math.max(1,r)),p=new A,d=new ae;for(let v=0;v<=r;v++){for(let g=0;g<=i;g++){let f=a+g/i*s;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,u.push(d.x,d.y)}h+=m}for(let v=0;v<r;v++){let g=v*(i+1);for(let f=0;f<i;f++){let b=f+g,x=b,S=b+i+1,y=b+i+2,_=b+1;o.push(x,S,_),o.push(S,y,_)}}this.setIndex(o),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ol=class n extends dt{constructor(e=new ao([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;function c(u){let h=r.length/3,m=u.extractPoints(t),p=m.shape,d=m.holes;yn.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,f=d.length;g<f;g++){let b=d[g];yn.isClockWise(b)===!0&&(d[g]=b.reverse())}let v=yn.triangulateShape(p,d);for(let g=0,f=d.length;g<f;g++){let b=d[g];p=p.concat(b)}for(let g=0,f=p.length;g<f;g++){let b=p[g];r.push(b.x,b.y,0),a.push(0,0,1),s.push(b.x,b.y)}for(let g=0,f=v.length;g<f;g++){let b=v[g],x=b[0]+h,S=b[1]+h,y=b[2]+h;i.push(x,S,y),l+=3}}this.setIndex(i),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return qv(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}};function qv(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var _r=class n extends dt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,u=[],h=new A,m=new A,p=[],d=[],v=[],g=[];for(let f=0;f<=i;f++){let b=[],x=f/i,S=s+x*o,y=e*Math.cos(S),_=Math.sqrt(e*e-y*y),E=0;f===0&&s===0?E=.5/t:f===i&&l===Math.PI&&(E=-.5/t);for(let C=0;C<=t;C++){let D=C/t,R=r+D*a;h.x=-_*Math.cos(R),h.y=y,h.z=_*Math.sin(R),d.push(h.x,h.y,h.z),m.copy(h).normalize(),v.push(m.x,m.y,m.z),g.push(D+E,1-x),b.push(c++)}u.push(b)}for(let f=0;f<i;f++)for(let b=0;b<t;b++){let x=u[f][b+1],S=u[f][b],y=u[f+1][b],_=u[f+1][b+1];(f!==0||s>0)&&p.push(x,S,_),(f!==i-1||l<Math.PI)&&p.push(S,y,_)}this.setIndex(p),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},zl=class n extends br{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Bl=class n extends dt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI,s=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],h=[],m=new A,p=new A,d=new A;for(let v=0;v<=i;v++){let g=s+v/i*o;for(let f=0;f<=r;f++){let b=f/r*a;p.x=(e+t*Math.cos(g))*Math.cos(b),p.y=(e+t*Math.cos(g))*Math.sin(b),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),m.x=e*Math.cos(b),m.y=e*Math.sin(b),d.subVectors(p,m).normalize(),u.push(d.x,d.y,d.z),h.push(f/r),h.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=r;g++){let f=(r+1)*v+g-1,b=(r+1)*(v-1)+g-1,x=(r+1)*(v-1)+g,S=(r+1)*v+g;l.push(f,b,S),l.push(b,x,S)}this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},kl=class n extends dt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=new A,m=new A,p=new A,d=new A,v=new A,g=new A,f=new A;for(let x=0;x<=i;++x){let S=x/i*a*Math.PI*2;b(S,a,s,e,p),b(S+.01,a,s,e,d),g.subVectors(d,p),f.addVectors(d,p),v.crossVectors(g,f),f.crossVectors(v,g),v.normalize(),f.normalize();for(let y=0;y<=r;++y){let _=y/r*Math.PI*2,E=-t*Math.cos(_),C=t*Math.sin(_);h.x=p.x+(E*f.x+C*v.x),h.y=p.y+(E*f.y+C*v.y),h.z=p.z+(E*f.z+C*v.z),l.push(h.x,h.y,h.z),m.subVectors(h,p).normalize(),c.push(m.x,m.y,m.z),u.push(x/i),u.push(y/r)}}for(let x=1;x<=i;x++)for(let S=1;S<=r;S++){let y=(r+1)*(x-1)+(S-1),_=(r+1)*x+(S-1),E=(r+1)*x+S,C=(r+1)*(x-1)+S;o.push(y,_,C),o.push(_,E,C)}function b(x,S,y,_,E){let C=Math.cos(x),D=Math.sin(x),R=y/S*x,H=Math.cos(R);E.x=_*(2+H)*.5*C,E.y=_*(2+H)*D*.5,E.z=_*Math.sin(R)*.5}this.setIndex(o),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Gl=class n extends dt{constructor(e=new io(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new A,l=new A,c=new ae,u=new A,h=[],m=[],p=[],d=[];function v(g){u=e.getPointAt(g/t,u);let f=s.normals[g],b=s.binormals[g];for(let x=0;x<=r;x++){let S=x/r*Math.PI*2,y=Math.sin(S),_=-Math.cos(S);l.x=_*f.x+y*b.x,l.y=_*f.y+y*b.y,l.z=_*f.z+y*b.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)v(g);v(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let f=0;f<=r;f++)c.x=g/t,c.y=f/r,p.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let f=1;f<=r;f++){let b=(r+1)*(g-1)+(f-1),x=(r+1)*g+(f-1),S=(r+1)*g+f,y=(r+1)*(g-1)+f;d.push(b,x,y),d.push(x,S,y)}})()})(),this.setIndex(d),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(m,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ll[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Vl=class extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new A,a=new A;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],m=h.start;for(let p=m,d=m+h.count;p<d;p+=3)for(let v=0;v<3;v++){let g=o.getX(p+v),f=o.getX(p+(v+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,f),xm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,h=3*o+(c+1)%3;r.fromBufferAttribute(s,u),a.fromBufferAttribute(s,h),xm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Oe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function xm(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var lT=Object.freeze({__proto__:null,BoxGeometry:qr,CapsuleGeometry:Ml,CircleGeometry:Sl,ConeGeometry:Tl,CylinderGeometry:vr,DodecahedronGeometry:El,EdgesGeometry:wl,ExtrudeGeometry:Dl,IcosahedronGeometry:Nl,LatheGeometry:Wa,OctahedronGeometry:Fl,PlaneGeometry:ki,PolyhedronGeometry:br,RingGeometry:Ul,ShapeGeometry:Ol,SphereGeometry:_r,TetrahedronGeometry:zl,TorusGeometry:Bl,TorusKnotGeometry:kl,TubeGeometry:Gl,WireframeGeometry:Vl});function na(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(ym(r))r.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(ym(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function mi(n){let e={};for(let t=0;t<n.length;t++){let i=na(n[t]);for(let r in i)e[r]=i[r]}return e}function ym(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Xv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var xf={clone:na,merge:mi},Kv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kv,this.fragmentShader=Jv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=na(e.uniforms),this.uniformsGroups=Xv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(r.value);break;case"v2":this.uniforms[i].value=new ae().fromArray(r.value);break;case"v3":this.uniforms[i].value=new A().fromArray(r.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ue().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jl=class extends ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pi=class extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ti=class extends pi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Hl=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wl=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gr(n,e){return n&&n.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n):n}function Fs(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Yv(n){let e=n.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort(function(i,r){return n[i]-n[r]}),t}function Mm(n,e,t){let i=n.length,r=new n.constructor(i);for(let a=0,s=0;s!==i;++a){let o=t[a]*e;for(let l=0;l!==e;++l)r[s++]=n[o+l]}return r}function $v(n,e,t,i){let r=1,a=n[0];for(;a!==void 0&&a[i]===void 0;)a=n[r++];if(a===void 0)return;let s=a[i];if(s!==void 0)if(Array.isArray(s))do s=a[i],s!==void 0&&(e.push(a.time),t.push(...s)),a=n[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[i],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=n[r++];while(a!==void 0);else do s=a[i],s!==void 0&&(e.push(a.time),t.push(s)),a=n[r++];while(a!==void 0)}var En=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{n:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ql=class extends En{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,o=2*t-i;break;case 2402:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,l=2*i-t;break;case 2402:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,p=this._weightNext,d=(i-t)/(r-t),v=d*d,g=v*d,f=-m*g+2*m*v-m*d,b=(1+m)*g+(-1.5-2*m)*v+(-.5+m)*d+1,x=(-1-p)*g+(1.5+p)*v+.5*d,S=p*g-p*v;for(let y=0;y!==o;++y)a[y]=f*s[u+y]+b*s[c+y]+x*s[l+y]+S*s[h+y];return a}},Xl=class extends En{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),h=1-u;for(let m=0;m!==o;++m)a[m]=s[c+m]*h+s[l+m]*u;return a}},Kl=class extends En{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Jl=class extends En{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(i-t)/(r-t),v=1-d;for(let g=0;g!==o;++g)a[g]=s[c+g]*v+s[l+g]*d;return a}let m=2*o,p=e-1;for(let d=0;d!==o;++d){let v=s[c+d],g=s[l+d],f=p*m+2*d,b=h[f],x=h[f+1],S=e*m+2*d,y=u[S],_=u[S+1],E=Qv(i,t,b,y,r);a[d]=yf(E,v,x,_,g)}return a}};function yf(n,e,t,i,r){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*r}function Zv(n,e,t,i,r){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(r-i)}function Qv(n,e,t,i,r){let a=(n-e)/(r-e);for(let s=0;s<8;s++){let o=yf(a,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=Zv(a,e,t,i,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Li=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gr(t,this.TimeBufferType),this.values=gr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gr(e.times,Array),values:gr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Fs(e.settings)&&(i.settings={inTangents:gr(e.settings.inTangents,Array),outTangents:gr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return Ie("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Fs(this.settings)&&(Sm(this.settings.inTangents,e),Sm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Fs(this.settings)&&(Tm(this.settings.inTangents,e),Tm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&U0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,h=u-i,m=u+i;for(let p=0;p!==i;++p){let d=t[u+p];if(d!==t[h+p]||d!==t[m+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let u=o*i,h=s*i;for(let m=0;m!==i;++m)t[h+m]=t[u+m]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,Fs(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Sm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Tm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Li.prototype.ValueTypeName="",Li.prototype.TimeBufferType=Float32Array,Li.prototype.ValueBufferType=Float32Array,Li.prototype.DefaultInterpolation=2301;var qn=class extends Li{constructor(e,t,i){super(e,t,i)}};qn.prototype.ValueTypeName="bool",qn.prototype.ValueBufferType=Array,qn.prototype.DefaultInterpolation=2300,qn.prototype.InterpolantFactoryMethodLinear=void 0,qn.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends Li{constructor(e,t,i,r){super(e,t,i,r)}};co.prototype.ValueTypeName="color";var Qn=class extends Li{constructor(e,t,i,r){super(e,t,i,r)}};Qn.prototype.ValueTypeName="number";var Yl=class extends En{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ht.slerpFlat(a,0,s,c-o,s,c,l);return a}},wn=class extends Li{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}};wn.prototype.ValueTypeName="quaternion",wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends Li{constructor(e,t,i){super(e,t,i)}};Xn.prototype.ValueTypeName="string",Xn.prototype.ValueBufferType=Array,Xn.prototype.DefaultInterpolation=2300,Xn.prototype.InterpolantFactoryMethodLinear=void 0,Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends Li{constructor(e,t,i,r){super(e,t,i,r)}};er.prototype.ValueTypeName="vector";var qa=class{constructor(e="",t=-1,i=[],r=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=fn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let s=0,o=i.length;s!==o;++s)t.push(tb(i[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=i.length;a!==s;++a)t.push(Li.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let u=Yv(l);l=Mm(l,1,u),c=Mm(c,1,u),r||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new Qn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,s)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(a);if(u&&u.length>1){let h=u[1],m=r[h];m||(r[h]=m=[]),m.push(c)}}let s=[];for(let o in r)s.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return s}resetDuration(){let e=0;for(let t=0,i=this.tracks.length;t!==i;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function eb(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qn;case"vector":case"vector2":case"vector3":case"vector4":return er;case"color":return co;case"quaternion":return wn;case"bool":case"boolean":return qn;case"string":return Xn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function tb(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=eb(n.type);if(n.times===void 0){let i=[],r=[];$v(n.keys,i,r,"value"),n.times=i,n.values=r}let t;return t=e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation),Fs(n.settings)&&(t.settings={inTangents:gr(n.settings.inTangents,Float32Array),outTangents:gr(n.settings.outTangents,Float32Array)}),t}var Mn={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Em(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Em(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Em(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var $l=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=c.length;h<m;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mf=new $l,An=class{constructor(e){this.manager=e!==void 0?e:Mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};An.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wn={},Bu=class extends Error{constructor(e,t){super(e),this.response=t}},Xa=class extends An{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Mn.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(Wn[e]!==void 0)return void Wn[e].push({onLoad:t,onProgress:i,onError:r});Wn[e]=[],Wn[e].push({onLoad:t,onProgress:i,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Wn[e],h=c.body.getReader(),m=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=m?parseInt(m):0,d=p!==0,v=0,g=new ReadableStream({start(f){(function b(){h.read().then(({done:x,value:S})=>{if(x)f.close();else{v+=S.byteLength;let y=new ProgressEvent("progress",{lengthComputable:d,loaded:v,total:p});for(let _=0,E=u.length;_<E;_++){let C=u[_];C.onProgress&&C.onProgress(y)}f.enqueue(S),b()}},x=>{f.error(x)})})()}});return new Response(g)}throw new Bu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(h);return c.arrayBuffer().then(p=>m.decode(p))}}}).then(c=>{Mn.add(`file:${e}`,c);let u=Wn[e];delete Wn[e];for(let h=0,m=u.length;h<m;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Wn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Wn[e];for(let h=0,m=u.length;h<m;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var La=new WeakMap,Zl=class extends An{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Mn.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let h=La.get(s);h===void 0&&(h=[],La.set(s,h)),h.push({onLoad:t,onError:r})}return s}let o=Na("img");function l(){u(),t&&t(this);let h=La.get(this)||[];for(let m=0;m<h.length;m++){let p=h[m];p.onLoad&&p.onLoad(this)}La.delete(this),a.manager.itemEnd(e)}function c(h){u(),r&&r(h),Mn.remove(`image:${e}`);let m=La.get(this)||[];for(let p=0;p<m.length;p++){let d=m[p];d.onError&&d.onError(h)}La.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Mn.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Kr=class extends An{constructor(e){super(e)}load(e,t,i,r){let a=new Qt,s=new Zl(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Ka=class extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Iu=new Ue,wm=new A,Am=new A,Ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $n,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wm.setFromMatrixPosition(e.matrixWorld),t.position.copy(wm),Am.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Am),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Iu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Iu,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Iu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fl=new A,gl=new Ht,xn=new A,xr=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fl,gl,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,gl,xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(fl,gl,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,gl,xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fr=new A,Rm=new ae,Cm=new ae,Jt=class extends xr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Gr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ia*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Gr*Math.atan(Math.tan(.5*Ia*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,t){return this.getViewBounds(e,Rm,Cm),t.subVectors(Cm,Rm)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ia*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ku=class extends Ja{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=2*Gr*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;i===t.fov&&r===t.aspect&&a===t.far||(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},uo=class extends Ka{constructor(e,t,i=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new ku}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Gu=class extends Ja{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},ho=class extends Ka{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Gu}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Jr=class extends xr{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vu=class extends Ja{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends Ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Vu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var tr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},$r=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Du=new WeakMap,po=class extends An{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Mn.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{Du.has(s)===!0?(r&&r(Du.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Mn.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Du.set(l,c),Mn.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Mn.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var cT=new Ue,uT=new Ue,hT=new Ue;var Ya=class extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Jt(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new Jt(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new Jt(-90,1,e,t);s.layers=this.layers,this.add(s);let o=new Jt(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new Jt(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new Jt(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,u]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,m,p),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Ql=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dT=new A,pT=new Ht,mT=new A,fT=new A,gT=new A;var vT=new A,bT=new Ht,_T=new A,xT=new A;var ib=new RegExp("[\\[\\]\\.:\\/]","g"),ad="[^\\[\\]\\.:\\/]",nb="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",rb=/((?:WC+[\/:])*)/.source.replace("WC",ad),ab=/(WCOD+)?/.source.replace("WCOD",nb),sb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ad),ob=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ad),lb=new RegExp("^"+rb+ab+sb+ob+"$"),cb=["material","materials","bones","map"],ju=class{constructor(e,t,i){let r=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ib,"")}static parseTrackName(e){let t=lb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);cb.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Ie("PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void Ge("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=ju,Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray],Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yT=new Float32Array(1);var MT=new Ue;var hd=class hd{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}};hd.prototype.isMatrix2=!0;var Hu=hd,ST=new ae;var TT=new A,ET=new A,wT=new A,AT=new A,RT=new A,CT=new A,PT=new A;var LT=new A;var IT=new A,DT=new Ue,NT=new Ue;var FT=new A,UT=new Ne,OT=new Ne;var zT=new A,BT=new A,kT=new A;var GT=new A,VT=new xr;var jT=new Mi;var HT=new A;function sd(n,e,t,i){let r=ub(i);switch(t){case 1021:return n*e;case 1028:case 1029:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case 1023:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ub(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function jf(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function mb(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,u=n.createBuffer(),h;if(n.bindBuffer(s,u),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)h=n.HALF_FLOAT;else if(o instanceof Uint16Array)h=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)h=n.SHORT;else if(o instanceof Uint32Array)h=n.UNSIGNED_INT;else if(o instanceof Int32Array)h=n.INT;else if(o instanceof Int8Array)h=n.BYTE;else if(o instanceof Uint8Array)h=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);h=n.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort((h,m)=>h.start-m.start);let u=0;for(let h=1;h<c.length;h++){let m=c[u],p=c[h];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++u,c[u]=p)}c.length=u+1;for(let h=0,m=c.length;h<m;h++){let p=c[h];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var fb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gb=`#ifdef USE_ALPHAHASH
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
#endif`,vb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_b=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yb=`#ifdef USE_AOMAP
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
#endif`,Mb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sb=`#ifdef USE_BATCHING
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
#endif`,Tb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ab=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rb=`#ifdef USE_IRIDESCENCE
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
#endif`,Cb=`#ifdef USE_BUMPMAP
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
#endif`,Pb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ib=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ub=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zb=`#define PI 3.141592653589793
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
} // validated`,Bb=`vec3 transformedNormal = objectNormal;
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
#endif`,kb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qb=`#ifdef USE_ENVMAP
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
#endif`,Xb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kb=`#ifdef USE_ENVMAP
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
#endif`,Jb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yb=`#ifdef USE_ENVMAP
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
#endif`,$b=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t_=`#ifdef USE_GRADIENTMAP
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
}`,i_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s_=`#ifdef USE_ENVMAP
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
#endif`,o_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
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
#endif`,d_=`uniform sampler2D dfgLUT;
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
}`,p_=`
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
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
#endif`,f_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,v_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T_=`#if defined( USE_POINTS_UV )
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
#endif`,E_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R_=`#if defined( USE_MORPHCOLORS )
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
#endif`,C_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P_=`#ifdef USE_MORPHTARGETS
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
#endif`,L_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O_=`#ifdef USE_NORMALMAP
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
#endif`,z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q_=`float getShadowMask() {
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
}`,ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fx=`uniform sampler2D t2D;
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform float backgroundBlurriness;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
}`,Mx=`#define DISTANCE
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
}`,Sx=`#define DISTANCE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Px=`#define LAMBERT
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
}`,Lx=`#define LAMBERT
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
}`,Ix=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Nx=`#define NORMAL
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
}`,Fx=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,Ox=`#define PHONG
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
}`,zx=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,kx=`#define TOON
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
}`,Gx=`#define TOON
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
}`,Vx=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,qx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:fb,alphahash_pars_fragment:gb,alphamap_fragment:vb,alphamap_pars_fragment:bb,alphatest_fragment:_b,alphatest_pars_fragment:xb,aomap_fragment:yb,aomap_pars_fragment:Mb,batching_pars_vertex:Sb,batching_vertex:Tb,begin_vertex:Eb,beginnormal_vertex:wb,bsdfs:Ab,iridescence_fragment:Rb,bumpmap_pars_fragment:Cb,clipping_planes_fragment:Pb,clipping_planes_pars_fragment:Lb,clipping_planes_pars_vertex:Ib,clipping_planes_vertex:Db,color_fragment:Nb,color_pars_fragment:Fb,color_pars_vertex:Ub,color_vertex:Ob,common:zb,defaultnormal_vertex:Bb,displacementmap_pars_vertex:kb,displacementmap_vertex:Gb,emissivemap_fragment:Vb,emissivemap_pars_fragment:jb,colorspace_fragment:Hb,colorspace_pars_fragment:Wb,envmap_fragment:qb,envmap_common_pars_fragment:Xb,envmap_pars_fragment:Kb,envmap_pars_vertex:Jb,envmap_physical_pars_fragment:s_,envmap_vertex:Yb,fog_vertex:$b,fog_pars_vertex:Zb,fog_fragment:Qb,fog_pars_fragment:e_,gradientmap_pars_fragment:t_,lightmap_pars_fragment:i_,lights_lambert_fragment:n_,lights_lambert_pars_fragment:r_,lights_pars_begin:a_,lights_toon_fragment:o_,lights_toon_pars_fragment:l_,lights_phong_fragment:c_,lights_phong_pars_fragment:u_,lights_physical_fragment:h_,lights_physical_pars_fragment:d_,lights_fragment_begin:p_,lights_fragment_maps:m_,lights_fragment_end:f_,lightprobes_pars_fragment:g_,logdepthbuf_fragment:v_,logdepthbuf_pars_fragment:b_,logdepthbuf_pars_vertex:__,logdepthbuf_vertex:x_,map_fragment:y_,map_pars_fragment:M_,map_particle_fragment:S_,map_particle_pars_fragment:T_,metalnessmap_fragment:E_,metalnessmap_pars_fragment:w_,morphinstance_vertex:A_,morphcolor_vertex:R_,morphnormal_vertex:C_,morphtarget_pars_vertex:P_,morphtarget_vertex:L_,normal_fragment_begin:I_,normal_fragment_maps:D_,normal_pars_fragment:N_,normal_pars_vertex:F_,normal_vertex:U_,normalmap_pars_fragment:O_,clearcoat_normal_fragment_begin:z_,clearcoat_normal_fragment_maps:B_,clearcoat_pars_fragment:k_,iridescence_pars_fragment:G_,opaque_fragment:V_,packing:j_,premultiplied_alpha_fragment:H_,project_vertex:W_,dithering_fragment:q_,dithering_pars_fragment:X_,roughnessmap_fragment:K_,roughnessmap_pars_fragment:J_,shadowmap_pars_fragment:Y_,shadowmap_pars_vertex:$_,shadowmap_vertex:Z_,shadowmask_pars_fragment:Q_,skinbase_vertex:ex,skinning_pars_vertex:tx,skinning_vertex:ix,skinnormal_vertex:nx,specularmap_fragment:rx,specularmap_pars_fragment:ax,tonemapping_fragment:sx,tonemapping_pars_fragment:ox,transmission_fragment:lx,transmission_pars_fragment:cx,uv_pars_fragment:ux,uv_pars_vertex:hx,uv_vertex:dx,worldpos_vertex:px,background_vert:mx,background_frag:fx,backgroundCube_vert:gx,backgroundCube_frag:vx,cube_vert:bx,cube_frag:_x,depth_vert:xx,depth_frag:yx,distance_vert:Mx,distance_frag:Sx,equirect_vert:Tx,equirect_frag:Ex,linedashed_vert:wx,linedashed_frag:Ax,meshbasic_vert:Rx,meshbasic_frag:Cx,meshlambert_vert:Px,meshlambert_frag:Lx,meshmatcap_vert:Ix,meshmatcap_frag:Dx,meshnormal_vert:Nx,meshnormal_frag:Fx,meshphong_vert:Ux,meshphong_frag:Ox,meshphysical_vert:zx,meshphysical_frag:Bx,meshtoon_vert:kx,meshtoon_frag:Gx,points_vert:Vx,points_frag:jx,shadow_vert:Hx,shadow_frag:Wx,sprite_vert:qx,sprite_frag:Xx},xe={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},In={basic:{uniforms:mi([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:mi([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:mi([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:mi([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:mi([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:mi([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:mi([xe.points,xe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:mi([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:mi([xe.common,xe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:mi([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:mi([xe.sprite,xe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:mi([xe.common,xe.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:mi([xe.lights,xe.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};In.physical={uniforms:mi([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var bc={r:0,b:0,g:0},Kx=new Ue,Hf=new Ve;function Jx(n,e,t,i,r,a){let s=new Ne(0),o,l,c=r===!0?0:1,u=null,h=0,m=null;function p(v){let g=v.isScene===!0?v.background:null;if(g&&g.isTexture){let f=v.backgroundBlurriness>0;g=e.get(g,f)}return g}function d(v,g){v.getRGB(bc,rd(n)),t.buffers.color.setClear(bc.r,bc.g,bc.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(v,g=1){s.set(v),c=g,d(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(s,c)},render:function(v){let g=!1,f=p(v);f===null?d(s,c):f&&f.isColor&&(d(f,1),g=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(v,g){let f=p(g);f&&f.isCubeTexture?(l===void 0&&(l=new _t(new qr(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:na(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,x,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(g.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Hf),l.material.toneMapped=it.getTransfer(f.colorSpace)!==Et,u===f&&h===f.version&&m===n.toneMapping||(l.material.needsUpdate=!0,u=f,h=f.version,m=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new _t(new ki(2,2),new ei({name:"BackgroundMaterial",uniforms:na(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=it.getTransfer(f.colorSpace)!==Et,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),u===f&&h===f.version&&m===n.toneMapping||(o.material.needsUpdate=!0,u=f,h=f.version,m=n.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function Yx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(f){return n.bindVertexArray(f)}function l(f){return n.deleteVertexArray(f)}function c(f){let b=[],x=[],S=[];for(let y=0;y<t;y++)b[y]=0,x[y]=0,S[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:x,attributeDivisors:S,object:f,attributes:{},index:null}}function u(){let f=a.newAttributes;for(let b=0,x=f.length;b<x;b++)f[b]=0}function h(f){m(f,0)}function m(f,b){let x=a.newAttributes,S=a.enabledAttributes,y=a.attributeDivisors;x[f]=1,S[f]===0&&(n.enableVertexAttribArray(f),S[f]=1),y[f]!==b&&(n.vertexAttribDivisor(f,b),y[f]=b)}function p(){let f=a.newAttributes,b=a.enabledAttributes;for(let x=0,S=b.length;x<S;x++)b[x]!==f[x]&&(n.disableVertexAttribArray(x),b[x]=0)}function d(f,b,x,S,y,_,E){E===!0?n.vertexAttribIPointer(f,b,x,y,_):n.vertexAttribPointer(f,b,x,S,y,_)}function v(){g(),s=!0,a!==r&&(a=r,o(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(f,b,x,S,y){let _=!1,E=(function(C,D,R,H){let F=H.wireframe===!0,V=i[D.id];V===void 0&&(V={},i[D.id]=V);let U=C.isInstancedMesh===!0?C.id:0,W=V[U];W===void 0&&(W={},V[U]=W);let z=W[R.id];z===void 0&&(z={},W[R.id]=z);let N=z[F];return N===void 0&&(N=c(n.createVertexArray()),z[F]=N),N})(f,S,x,b);a!==E&&(a=E,o(a.object)),_=(function(C,D,R,H){let F=a.attributes,V=D.attributes,U=0,W=R.getAttributes();for(let z in W)if(W[z].location>=0){let N=F[z],G=V[z];if(G===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),N===void 0||N.attribute!==G||G&&N.data!==G.data)return!0;U++}return a.attributesNum!==U||a.index!==H})(f,S,x,y),_&&(function(C,D,R,H){let F={},V=D.attributes,U=0,W=R.getAttributes();for(let z in W)if(W[z].location>=0){let N=V[z];N===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(N=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(N=C.instanceColor));let G={};G.attribute=N,N&&N.data&&(G.data=N.data),F[z]=G,U++}a.attributes=F,a.attributesNum=U,a.index=H})(f,S,x,y),y!==null&&e.update(y,n.ELEMENT_ARRAY_BUFFER),(_||s)&&(s=!1,(function(C,D,R,H){u();let F=H.attributes,V=R.getAttributes(),U=D.defaultAttributeValues;for(let W in V){let z=V[W];if(z.location>=0){let N=F[W];if(N===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(N=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(N=C.instanceColor)),N!==void 0){let G=N.normalized,Z=N.itemSize,se=e.get(N);if(se===void 0)continue;let fe=se.buffer,q=se.type,ce=se.bytesPerElement,de=q===n.INT||q===n.UNSIGNED_INT||N.gpuType===lh;if(N.isInterleavedBufferAttribute){let ue=N.data,Te=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,me=N.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Pe=0;Pe<z.locationSize;Pe++)m(z.location+Pe,ue.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Pe=0;Pe<z.locationSize;Pe++)h(z.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let Pe=0;Pe<z.locationSize;Pe++)d(z.location+Pe,Z/z.locationSize,q,G,Te*ce,(me+Z/z.locationSize*Pe)*ce,de)}else{if(N.isInstancedBufferAttribute){for(let ue=0;ue<z.locationSize;ue++)m(z.location+ue,N.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ue=0;ue<z.locationSize;ue++)h(z.location+ue);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let ue=0;ue<z.locationSize;ue++)d(z.location+ue,Z/z.locationSize,q,G,Z*ce,Z/z.locationSize*ue*ce,de)}}else if(U!==void 0){let G=U[W];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(z.location,G);break;case 3:n.vertexAttrib3fv(z.location,G);break;case 4:n.vertexAttrib4fv(z.location,G);break;default:n.vertexAttrib1fv(z.location,G)}}}}p()})(f,b,x,S),y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(y).buffer))},reset:v,resetDefaultState:g,dispose:function(){v();for(let f in i){let b=i[f];for(let x in b){let S=b[x];for(let y in S){let _=S[y];for(let E in _)l(_[E].object),delete _[E];delete S[y]}}delete i[f]}},releaseStatesOfGeometry:function(f){if(i[f.id]===void 0)return;let b=i[f.id];for(let x in b){let S=b[x];for(let y in S){let _=S[y];for(let E in _)l(_[E].object),delete _[E];delete S[y]}}delete i[f.id]},releaseStatesOfObject:function(f){for(let b in i){let x=i[b],S=f.isInstancedMesh===!0?f.id:0,y=x[S];if(y!==void 0){for(let _ in y){let E=y[_];for(let C in E)l(E[C].object),delete E[C];delete y[_]}delete x[S],Object.keys(x).length===0&&delete i[b]}}},releaseStatesOfProgram:function(f){for(let b in i){let x=i[b];for(let S in x){let y=x[S];if(y[f.id]===void 0)continue;let _=y[f.id];for(let E in _)l(_[E].object),delete _[E];delete y[f.id]}}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:p}}function $x(n,e,t){let i;this.setMode=function(r){i=r},this.render=function(r,a){n.drawArrays(i,r,a),t.update(a,i,1)},this.renderInstances=function(r,a,s){s!==0&&(n.drawArraysInstanced(i,r,a,s),t.update(a,i,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,r,0,a,0,s);let o=0;for(let l=0;l<s;l++)o+=a[l];t.update(o,i,1)}}function Zx(n,e,t,i){let r;function a(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(Ie("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===Vi||i.convert(u)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let h=u===Zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Ei&&u!==mn&&!h&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:n.getParameter(n.MAX_SAMPLES),samples:n.getParameter(n.SAMPLES)}}function Qx(n){let e=this,t=null,i=0,r=!1,a=!1,s=new hn,o=new Ve,l={value:null,needsUpdate:!1};function c(u,h,m,p){let d=u!==null?u.length:0,v=null;if(d!==0){if(v=l.value,p!==!0||v===null){let g=m+4*d,f=h.matrixWorldInverse;o.getNormalMatrix(f),(v===null||v.length<g)&&(v=new Float32Array(g));for(let b=0,x=m;b!==d;++b,x+=4)s.copy(u[b]).applyMatrix4(f,o),s.normal.toArray(v,x),v[x+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let m=u.length!==0||h||i!==0||r;return r=h,i=u.length,m},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,m){let p=u.clippingPlanes,d=u.clipIntersection,v=u.clipShadows,g=n.get(u);if(!r||p===null||p.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let f=a?0:i,b=4*f,x=g.clippingState||null;l.value=x,x=c(p,h,b,m);for(let S=0;S!==b;++S)x[S]=t[S];g.clippingState=x,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=f}}}Hf.set(-1,0,0,0,1,0,0,0,1);var So=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ys(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qr(5,5,5),a=new ei({name:"CubemapFromEquirect",uniforms:na(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:Qr});a.uniforms.tEquirect.value=t;let s=new _t(r,a),o=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Dt),new Ya(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var ey=new A,ty=new Ne,rs=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ya(1,10,null),this._boxMesh=new _t(new qr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=ey}=a,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,m=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(ty));let g=new Ya(i,r,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=m,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,ed(e))}_fromTexture(e,t){e.mapping===bo||e.mapping===Qa?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Sf(e,!1,!1),i=Math.log2(e)-3;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Sf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===bo||e.mapping===Qa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=iy(),this._integrationMaterial=ny());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-3)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ry());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(a,0,i)}};function Sf(n,e,t){return new So(n,{minFilter:Gi,generateMipmaps:e,type:Zi,colorSpace:Di,depthBuffer:t})}function To(n,e,t){return new ei({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Yt,blending:Qr,depthTest:!1,depthWrite:!1})}function iy(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function ny(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function ry(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Tf(){return To("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ef(){return To("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ay(n){let e=new WeakMap,t=new WeakMap,i=null;function r(o,l){return l===rc?o.mapping=bo:l===ac&&(o.mapping=Qa),o}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,h=u===rc||u===ac,m=u===bo||u===Qa;if(h||m){let p=t.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return i===null&&(i=new rs(n)),p=h?i.fromEquirectangular(c,p):i.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let v=c.image;return h&&v&&v.height>0||m&&v&&(function(g){let f=0,b=6;for(let x=0;x<b;x++)g[x]!==void 0&&f++;return f===b})(v)?(i===null&&(i=new rs(n)),p=h?i.fromEquirectangular(c):i.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",s),p.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let u=c.mapping;if(u===rc||u===ac){if(e.has(c))return r(e.get(c).texture,c.mapping);{let h=c.image;if(h&&h.height>0){let m=new So(h.height);return m.fromEquirectangularTexture(n,c),e.set(c,m),c.addEventListener("dispose",a),r(m.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}}}function sy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&kr("WebGLRenderer: "+i+" extension not supported."),r}}}function oy(n,e,t,i){let r={},a=new WeakMap,s=new FinalizationRegistry(u=>delete r[u]);function o(u){l(u.target)}function l(u){u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id],s.unregister(u);let h=a.get(u);h&&(e.remove(h),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function c(u){let h=u.index,m=u.attributes.position,p=0;if(m===void 0)return;let d=h!==null?h.array.length:m.array.length/3-1,v=new(m.count>=65535?js:Vs)(6*Math.ceil(d/3),1),g=v.array;if(h!==null){let b=h.array;p=h.version;for(let x=0,S=0;x<d;x+=3){let y=b[x+0],_=b[x+1],E=b[x+2];g[S++]=y,g[S++]=_,g[S++]=_,g[S++]=E,g[S++]=E,g[S++]=y}}else{p=m.version;for(let b=0,x=0;b<d;b+=3){let S=b+0,y=b+1,_=b+2;g[x++]=S,g[x++]=y,g[x++]=y,g[x++]=_,g[x++]=_,g[x++]=S}}v.version=p;let f=a.get(u);f&&e.remove(f),a.set(u,v)}return{get:function(u,h){return r[h.id]!==void 0||(h.addEventListener("dispose",o),r[h.id]=new WeakRef(h),s.register(h,h.id,h),t.memory.geometries++),h},update:function(u){let h=u.attributes;for(let m in h)e.update(h[m],n.ARRAY_BUFFER)},getWireframeAttribute:function(u){let h=a.get(u);if(h){let m=u.index;m!==null&&h.version<m.version&&c(u)}else c(u);return a.get(u)},dispose:function(){for(let u in r){let h=r[u].deref();h!==void 0&&l(h)}}}}function ly(n,e,t){let i,r,a;this.setMode=function(s){i=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,o){n.drawElements(i,o,r,s*a),t.update(o,i,1)},this.renderInstances=function(s,o,l){l!==0&&(n.drawElementsInstanced(i,o,r,s*a,l),t.update(o,i,l))},this.renderMultiDraw=function(s,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,o,0,r,s,0,l);let c=0;for(let u=0;u<l;u++)c+=o[u];t.update(c,i,1)}}function cy(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:Ge("WebGLInfo: Unknown draw mode:",i)}}}}function uy(n,e,t){let i=new WeakMap,r=new pt;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=c!==void 0?c.length:0,h=i.get(s);if(h===void 0||h.count!==u){h!==void 0&&h.texture.dispose();let m=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,d=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],f=s.morphAttributes.color||[],b=0;m===!0&&(b=1),p===!0&&(b=2),d===!0&&(b=3);let x=s.attributes.position.count*b,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let y=new Float32Array(x*S*4*u),_=new ks(y,x,S,u);_.type=mn,_.needsUpdate=!0;let E=4*b;for(let C=0;C<u;C++){let D=v[C],R=g[C],H=f[C],F=x*S*4*C;for(let V=0;V<D.count;V++){let U=V*E;m===!0&&(r.fromBufferAttribute(D,V),y[F+U+0]=r.x,y[F+U+1]=r.y,y[F+U+2]=r.z,y[F+U+3]=0),p===!0&&(r.fromBufferAttribute(R,V),y[F+U+4]=r.x,y[F+U+5]=r.y,y[F+U+6]=r.z,y[F+U+7]=0),d===!0&&(r.fromBufferAttribute(H,V),y[F+U+8]=r.x,y[F+U+9]=r.y,y[F+U+10]=r.z,y[F+U+11]=H.itemSize===4?r.w:1)}}h={count:u,texture:_,size:new ae(x,S)},i.set(s,h),s.addEventListener("dispose",function C(){_.dispose(),i.delete(s),s.removeEventListener("dispose",C)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let d=0;d<l.length;d++)m+=l[d];let p=s.morphTargetsRelative?1:1-m;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}}}function hy(n,e,t,i,r){let a=new WeakMap;function s(o){let l=o.target;l.removeEventListener("dispose",s),i.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,u=e.get(o,c);if(a.get(u)!==l&&(e.update(u),a.set(u,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),a.get(o)!==l&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),a.set(o,l))),o.isSkinnedMesh){let h=o.skeleton;a.get(h)!==l&&(h.update(),a.set(h,l))}return u},dispose:function(){a=new WeakMap}}}var dy={[ih]:"LINEAR_TONE_MAPPING",[nh]:"REINHARD_TONE_MAPPING",[rh]:"CINEON_TONE_MAPPING",[ah]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[vo]:"NEUTRAL_TONE_MAPPING",[sh]:"CUSTOM_TONE_MAPPING"};function py(n,e,t,i,r,a){let s=new yi(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new dt;u.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let h=new jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new _t(u,h),p=new Jr(-1,1,1,-1,0,1),d,v=null,g=null,f=!1,b=null,x=[],S=!1;this.setSize=function(y,_){s.setSize(y,_),o!==null&&o.setSize(y,_),l!==null&&l.setSize(y,_);for(let E=0;E<x.length;E++){let C=x[E];C.setSize&&C.setSize(y,_)}},this.setEffects=function(y){x=y,S=x.length>0&&x[0].isRenderPass===!0;let _=s.width,E=s.height;x.length>0&&o===null&&(o=new yi(_,E,{type:Zi,depthBuffer:!1,stencilBuffer:!1}),l=new yi(_,E,{type:Zi,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&x.some(D=>D.needsDepthTexture===!0);C!==(s.depthTexture!==null)&&(C===!0&&c===null&&(c=new Zn(_,E),a===!0&&(c.format=Tr,c.type=ta)),s.dispose(),s.depthTexture=C?c:null,s.resolveDepthBuffer=C,s.storeMultisampledDepthBuffer=C);for(let D=0;D<x.length;D++){let R=x[D];R.setSize&&R.setSize(_,E),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(y,_){if(f||y.toneMapping===Cn&&x.length===0)return!1;if(b=_,_!==null){let E=_.width,C=_.height;s.width===E&&s.height===C||this.setSize(E,C)}return S===!1&&y.setRenderTarget(s),d=y.toneMapping,y.toneMapping=Cn,!0},this.hasRenderPass=function(){return S},this.end=function(y,_){y.toneMapping=d,f=!0;let E=s,C=o;for(let D=0;D<x.length;D++){let R=x[D];R.enabled!==!1&&(R.render(y,C,E,_),R.needsSwap!==!1&&(E=C,C=C===o?l:o))}if(v!==y.outputColorSpace||g!==y.toneMapping){v=y.outputColorSpace,g=y.toneMapping,h.defines={},it.getTransfer(v)===Et&&(h.defines.SRGB_TRANSFER="");let D=dy[g];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,y.setRenderTarget(b),y.render(m,p),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Wf=new Qt,qf=new Zn(1,1),Xf=new $s(1),Kf=new ks,Jf=new _l,Yf=new Ys,wf=[],Af=[],Rf=new Float32Array(16),Cf=new Float32Array(9),Pf=new Float32Array(4);function as(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=wf[r];if(a===void 0&&(a=new Float32Array(r),wf[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function ti(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ii(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yc(n,e){let t=Af[e];t===void 0&&(t=new Int32Array(e),Af[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function my(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function fy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;n.uniform2fv(this.addr,e),ii(t,e)}}function gy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ti(t,e))return;n.uniform3fv(this.addr,e),ii(t,e)}}function vy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;n.uniform4fv(this.addr,e),ii(t,e)}}function by(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ii(t,e)}else{if(ti(t,i))return;Pf.set(i),n.uniformMatrix2fv(this.addr,!1,Pf),ii(t,i)}}function _y(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ii(t,e)}else{if(ti(t,i))return;Cf.set(i),n.uniformMatrix3fv(this.addr,!1,Cf),ii(t,i)}}function xy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ii(t,e)}else{if(ti(t,i))return;Rf.set(i),n.uniformMatrix4fv(this.addr,!1,Rf),ii(t,i)}}function yy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function My(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;n.uniform2iv(this.addr,e),ii(t,e)}}function Sy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ti(t,e))return;n.uniform3iv(this.addr,e),ii(t,e)}}function Ty(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;n.uniform4iv(this.addr,e),ii(t,e)}}function Ey(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function wy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;n.uniform2uiv(this.addr,e),ii(t,e)}}function Ay(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ti(t,e))return;n.uniform3uiv(this.addr,e),ii(t,e)}}function Ry(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;n.uniform4uiv(this.addr,e),ii(t,e)}}function Mc(n){return n.version===0&&(n.compareFunction=Yh,n.needsUpdate=!0),n}function Cy(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),a=this.type===n.SAMPLER_2D_SHADOW?Mc(qf):Wf,t.setTexture2D(e||a,r)}function Py(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Jf,r)}function Ly(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),a=this.type===n.SAMPLER_CUBE_SHADOW?Mc(Xf):Yf,t.setTextureCube(e||a,r)}function Iy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Kf,r)}function Dy(n){switch(n){case 5126:return my;case 35664:return fy;case 35665:return gy;case 35666:return vy;case 35674:return by;case 35675:return _y;case 35676:return xy;case 5124:case 35670:return yy;case 35667:case 35671:return My;case 35668:case 35672:return Sy;case 35669:case 35673:return Ty;case 5125:return Ey;case 36294:return wy;case 36295:return Ay;case 36296:return Ry;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Iy}}function Ny(n,e){n.uniform1fv(this.addr,e)}function Fy(n,e){let t=as(e,this.size,2);n.uniform2fv(this.addr,t)}function Uy(n,e){let t=as(e,this.size,3);n.uniform3fv(this.addr,t)}function Oy(n,e){let t=as(e,this.size,4);n.uniform4fv(this.addr,t)}function zy(n,e){let t=as(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function By(n,e){let t=as(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ky(n,e){let t=as(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Gy(n,e){n.uniform1iv(this.addr,e)}function Vy(n,e){n.uniform2iv(this.addr,e)}function jy(n,e){n.uniform3iv(this.addr,e)}function Hy(n,e){n.uniform4iv(this.addr,e)}function Wy(n,e){n.uniform1uiv(this.addr,e)}function qy(n,e){n.uniform2uiv(this.addr,e)}function Xy(n,e){n.uniform3uiv(this.addr,e)}function Ky(n,e){n.uniform4uiv(this.addr,e)}function Jy(n,e,t){let i=this.cache,r=e.length,a=yc(t,r),s;ti(i,a)||(n.uniform1iv(this.addr,a),ii(i,a)),s=this.type===n.SAMPLER_2D_SHADOW?Mc(qf):Wf;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function Yy(n,e,t){let i=this.cache,r=e.length,a=yc(t,r);ti(i,a)||(n.uniform1iv(this.addr,a),ii(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Jf,a[s])}function $y(n,e,t){let i=this.cache,r=e.length,a=yc(t,r),s;ti(i,a)||(n.uniform1iv(this.addr,a),ii(i,a)),s=this.type===n.SAMPLER_CUBE_SHADOW?Mc(Xf):Yf;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function Zy(n,e,t){let i=this.cache,r=e.length,a=yc(t,r);ti(i,a)||(n.uniform1iv(this.addr,a),ii(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Kf,a[s])}function Qy(n){switch(n){case 5126:return Ny;case 35664:return Fy;case 35665:return Uy;case 35666:return Oy;case 35674:return zy;case 35675:return By;case 35676:return ky;case 5124:case 35670:return Gy;case 35667:case 35671:return Vy;case 35668:case 35672:return jy;case 35669:case 35673:return Hy;case 5125:return Wy;case 36294:return qy;case 36295:return Xy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Zy}}var md=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Dy(t.type)}},fd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qy(t.type)}},gd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},dd=/(\w+)(\])?(\[|\.)?/g;function Lf(n,e){n.seq.push(e),n.map[e.id]=e}function e1(n,e,t){let i=n.name,r=i.length;for(dd.lastIndex=0;;){let a=dd.exec(i),s=dd.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){Lf(t,c===void 0?new md(o,n,e):new fd(o,n,e));break}{let u=t.map[o];u===void 0&&(u=new gd(o),Lf(t,u)),t=u}}}var ns=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s);e1(o,e.getUniformLocation(t,o.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function If(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var t1=0;function i1(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var Df=new Ve;function n1(n){it._getMatrix(Df,it.workingColorSpace,n);let e=`mat3( ${Df.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Xh:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Nf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+i1(n.getShaderSource(e),s)}return r}function r1(n,e){let t=n1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var a1={[ih]:"Linear",[nh]:"Reinhard",[rh]:"Cineon",[ah]:"ACESFilmic",[oh]:"AgX",[vo]:"Neutral",[sh]:"Custom"};function s1(n,e){let t=a1[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _c=new A;function o1(){return it.getLuminanceCoefficients(_c),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${_c.x.toFixed(4)}, ${_c.y.toFixed(4)}, ${_c.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function c1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function u1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function Mo(n){return n!==""}function Ff(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(n){return n.replace(h1,d1)}function d1(n,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vd(t)}var p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(n){return n.replace(p1,m1)}function m1(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function zf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var f1={[Zr]:"SHADOWMAP_TYPE_PCF",[$a]:"SHADOWMAP_TYPE_VSM"};function g1(n){return f1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v1={[Qa]:"ENVMAP_MODE_REFRACTION"};function b1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":v1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _1={[Jm]:"ENVMAP_BLENDING_MULTIPLY",[Ym]:"ENVMAP_BLENDING_MIX",[$m]:"ENVMAP_BLENDING_ADD"};function x1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_1[n.combine]||"ENVMAP_BLENDING_NONE"}function y1(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=g1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=b1(t),h=x1(t),m=l1(t),p=c1(a),d=r.createProgram(),v,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mo).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mo).join(`
`),g.length>0&&(g+=`
`)):(v=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),g=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Cn?s1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,r1("linearToOutputTexel",t.outputColorSpace),o1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),s=vd(s),s=Ff(s,t),s=Uf(s,t),o=vd(o),o=Ff(o,t),o=Uf(o,t),s=Of(s),o=Of(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=f+v+s,x=f+g+o,S=If(r,r.VERTEX_SHADER,b),y=If(r,r.FRAGMENT_SHADER,x);function _(R){if(n.debug.checkShaderErrors){let H=r.getProgramInfoLog(d)||"",F=r.getShaderInfoLog(S)||"",V=r.getShaderInfoLog(y)||"",U=H.trim(),W=F.trim(),z=V.trim(),N=!0,G=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,d,S,y);else{let Z=Nf(r,S,"vertex"),se=Nf(r,y,"fragment");Ge("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+Z+`
`+se)}else U!==""?Ie("WebGLProgram: Program Info Log:",U):W!==""&&z!==""||(G=!1);G&&(R.diagnostics={runnable:N,programLog:U,vertexShader:{log:W,prefix:v},fragmentShader:{log:z,prefix:g}})}r.deleteShader(S),r.deleteShader(y),E=new ns(r,d),C=u1(r,d)}let E,C;r.attachShader(d,S),r.attachShader(d,y),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return E===void 0&&_(this),E},this.getAttributes=function(){return C===void 0&&_(this),C};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(d,37297)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t1++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=y,this}var M1=0,bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _d(e),t.set(e,i)),i}},_d=class{constructor(e){this.id=M1++,this.code=e,this.usedTimes=0}};function S1(n){return n===ia||n===pc||n===mc}function T1(n,e,t,i,r,a){let s=new Gs,o=new bd,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,v,g,f,b,x){let S=f.fog,y=b.geometry,_=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?f.environment:null,E=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,C=e.get(d.envMap||_,E),D=m[d.type],R=i.precision;d.precision!==null&&(R=i.getMaxPrecision(d.precision),R!==d.precision&&Ie("WebGLProgram.getParameters:",d.precision,"not supported, using",R,"instead."));let H=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,F=H!==void 0?H.length:0,V,U,W,z,N=0;if(y.morphAttributes.position!==void 0&&(N=1),y.morphAttributes.normal!==void 0&&(N=2),y.morphAttributes.color!==void 0&&(N=3),D){let bt=In[D];V=bt.vertexShader,U=bt.fragmentShader}else{V=d.vertexShader,U=d.fragmentShader;let bt=o.getVertexShaderStage(d),Xt=o.getFragmentShaderStage(d);o.update(d,bt,Xt),W=bt.id,z=Xt.id}let G=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),se=b.isInstancedMesh===!0,fe=b.isBatchedMesh===!0,q=!!d.map,ce=!!d.matcap,de=!!C,ue=de&&C.isPMREMTexture===!0,Te=!!d.aoMap,me=!!d.lightMap,Pe=!!d.bumpMap&&d.wireframe===!1,ze=!!d.normalMap,ke=!!d.displacementMap,re=!!d.emissiveMap,oe=!!d.metalnessMap,L=!!d.roughnessMap,Y=d.anisotropy>0,T=d.clearcoat>0,M=d.diffuseRoughness>0,P=d.dispersion>0,j=d.retroreflectivity>0,k=d.iridescence>0,K=d.sheen>0,ee=d.transmission>0,I=Y&&!!d.anisotropyMap,Q=T&&!!d.clearcoatMap,ve=T&&!!d.clearcoatNormalMap,ge=T&&!!d.clearcoatRoughnessMap,ne=M&&!!d.diffuseRoughnessMap,Xe=k&&!!d.iridescenceMap,pe=k&&!!d.iridescenceThicknessMap,ye=K&&!!d.sheenColorMap,ct=K&&!!d.sheenRoughnessMap,rt=!!d.specularMap,be=!!d.specularColorMap,Fe=!!d.specularIntensityMap,Ye=ee&&!!d.transmissionMap,yt=ee&&!!d.thicknessMap,gt=!!d.gradientMap,St=!!d.alphaMap,wt=d.alphaTest>0,Ae=!!d.alphaHash,$e=!!d.extensions,Ze=Cn;d.toneMapped&&(G!==null&&G.isXRRenderTarget!==!0||(Ze=n.toneMapping));let Ct=ue?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,jt={shaderID:D,shaderType:d.type,shaderName:d.name,vertexShader:V,fragmentShader:U,defines:d.defines,customVertexShaderID:W,customFragmentShaderID:z,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:R,batching:fe,batchingColor:fe&&b._colorsTexture!==null,instancing:se,instancingColor:se&&b.instanceColor!==null,instancingMorph:se&&b.morphTexture!==null,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:q,matcap:ce,envMap:de,envMapMode:de&&C.mapping,envMapPMREM:ue,envMapMaxLod:ue?Ct.length-1:null,envMapSize:ue?Ct[0].width:null,aoMap:Te,lightMap:me,bumpMap:Pe,normalMap:ze,displacementMap:ke,emissiveMap:re,normalMapObjectSpace:ze&&d.normalMapType===af,normalMapTangentSpace:ze&&d.normalMapType===qh,packedNormalMap:ze&&d.normalMapType===qh&&S1(d.normalMap.format),metalnessMap:oe,roughnessMap:L,anisotropy:Y,anisotropyMap:I,clearcoat:T,clearcoatMap:Q,clearcoatNormalMap:ve,clearcoatRoughnessMap:ge,diffuseRoughness:M,diffuseRoughnessMap:ne,dispersion:P,retroreflection:j,iridescence:k,iridescenceMap:Xe,iridescenceThicknessMap:pe,sheen:K,sheenColorMap:ye,sheenRoughnessMap:ct,specularMap:rt,specularColorMap:be,specularIntensityMap:Fe,transmission:ee,transmissionMap:Ye,thicknessMap:yt,gradientMap:gt,opaque:d.transparent===!1&&d.blending===mo&&d.alphaToCoverage===!1,alphaMap:St,alphaTest:wt,alphaHash:Ae,combine:d.combine,mapUv:q&&p(d.map.channel),aoMapUv:Te&&p(d.aoMap.channel),lightMapUv:me&&p(d.lightMap.channel),bumpMapUv:Pe&&p(d.bumpMap.channel),normalMapUv:ze&&p(d.normalMap.channel),displacementMapUv:ke&&p(d.displacementMap.channel),emissiveMapUv:re&&p(d.emissiveMap.channel),metalnessMapUv:oe&&p(d.metalnessMap.channel),roughnessMapUv:L&&p(d.roughnessMap.channel),anisotropyMapUv:I&&p(d.anisotropyMap.channel),clearcoatMapUv:Q&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:Xe&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:ct&&p(d.sheenRoughnessMap.channel),specularMapUv:rt&&p(d.specularMap.channel),specularColorMapUv:be&&p(d.specularColorMap.channel),specularIntensityMapUv:Fe&&p(d.specularIntensityMap.channel),transmissionMapUv:Ye&&p(d.transmissionMap.channel),thicknessMapUv:yt&&p(d.thicknessMap.channel),alphaMapUv:St&&p(d.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ze||Y),vertexNormals:!!y.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!y.attributes.uv&&(q||St),fog:!!S,useFog:d.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||y.attributes.normal===void 0&&ze===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Z,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:N,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:x.filter(bt=>bt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&g.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ze,decodeVideoTexture:q&&d.map.isVideoTexture===!0&&it.getTransfer(d.map.colorSpace)===Et,decodeVideoTextureEmissive:re&&d.emissiveMap.isVideoTexture===!0&&it.getTransfer(d.emissiveMap.colorSpace)===Et,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===kt,flipSided:d.side===Yt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:$e&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&d.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt},getProgramCacheKey:function(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let g in d.defines)v.push(g),v.push(d.defines[g]);return d.isRawShaderMaterial===!1&&((function(g,f){g.push(f.precision),g.push(f.outputColorSpace),g.push(f.envMapMode),g.push(f.envMapPMREM),g.push(f.envMapMaxLod),g.push(f.envMapSize),g.push(f.mapUv),g.push(f.alphaMapUv),g.push(f.lightMapUv),g.push(f.aoMapUv),g.push(f.bumpMapUv),g.push(f.normalMapUv),g.push(f.displacementMapUv),g.push(f.emissiveMapUv),g.push(f.metalnessMapUv),g.push(f.roughnessMapUv),g.push(f.anisotropyMapUv),g.push(f.clearcoatMapUv),g.push(f.clearcoatNormalMapUv),g.push(f.clearcoatRoughnessMapUv),g.push(f.diffuseRoughnessMapUv),g.push(f.iridescenceMapUv),g.push(f.iridescenceThicknessMapUv),g.push(f.sheenColorMapUv),g.push(f.sheenRoughnessMapUv),g.push(f.specularMapUv),g.push(f.specularColorMapUv),g.push(f.specularIntensityMapUv),g.push(f.transmissionMapUv),g.push(f.thicknessMapUv),g.push(f.combine),g.push(f.fogExp2),g.push(f.sizeAttenuation),g.push(f.morphTargetsCount),g.push(f.numSunLights),g.push(f.numDirLights),g.push(f.numPointLights),g.push(f.numSpotLights),g.push(f.numSpotLightMaps),g.push(f.numHemiLights),g.push(f.numRectAreaLights),g.push(f.numSunLightShadows),g.push(f.numDirLightShadows),g.push(f.numPointLightShadows),g.push(f.numSpotLightShadows),g.push(f.numSpotLightShadowsWithMaps),g.push(f.numLightProbes),g.push(f.numLightProbeGrids),g.push(f.shadowMapType),g.push(f.toneMapping),g.push(f.numClippingPlanes),g.push(f.numClipIntersection),g.push(f.depthPacking)})(v,d),(function(g,f){s.disableAll(),f.instancing&&s.enable(0),f.instancingColor&&s.enable(1),f.instancingMorph&&s.enable(2),f.matcap&&s.enable(3),f.envMap&&s.enable(4),f.normalMapObjectSpace&&s.enable(5),f.normalMapTangentSpace&&s.enable(6),f.clearcoat&&s.enable(7),f.iridescence&&s.enable(8),f.alphaTest&&s.enable(9),f.vertexColors&&s.enable(10),f.vertexAlphas&&s.enable(11),f.vertexUv1s&&s.enable(12),f.vertexUv2s&&s.enable(13),f.vertexUv3s&&s.enable(14),f.vertexTangents&&s.enable(15),f.anisotropy&&s.enable(16),f.alphaHash&&s.enable(17),f.batching&&s.enable(18),f.dispersion&&s.enable(19),f.retroreflection&&s.enable(24),f.diffuseRoughness&&s.enable(25),f.batchingColor&&s.enable(20),f.gradientMap&&s.enable(21),f.packedNormalMap&&s.enable(22),f.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),f.fog&&s.enable(0),f.useFog&&s.enable(1),f.flatShading&&s.enable(2),f.logarithmicDepthBuffer&&s.enable(3),f.reversedDepthBuffer&&s.enable(4),f.skinning&&s.enable(5),f.morphTargets&&s.enable(6),f.morphNormals&&s.enable(7),f.morphColors&&s.enable(8),f.premultipliedAlpha&&s.enable(9),f.shadowMapEnabled&&s.enable(10),f.doubleSided&&s.enable(11),f.flipSided&&s.enable(12),f.useDepthPacking&&s.enable(13),f.dithering&&s.enable(14),f.transmission&&s.enable(15),f.sheen&&s.enable(16),f.opaque&&s.enable(17),f.pointsUvs&&s.enable(18),f.decodeVideoTexture&&s.enable(19),f.decodeVideoTextureEmissive&&s.enable(20),f.alphaToCoverage&&s.enable(21),f.numLightProbeGrids>0&&s.enable(22),f.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(v,d),v.push(n.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()},getUniforms:function(d){let v=m[d.type],g;if(v){let f=In[v];g=xf.clone(f.uniforms)}else g=d.uniforms;return g},acquireProgram:function(d,v){let g=u.get(v);return g!==void 0?++g.usedTimes:(g=new y1(n,v,d,r),c.push(g),u.set(v,g)),g},releaseProgram:function(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:c,dispose:function(){o.dispose()}}}function E1(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function w1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Bf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function kf(){let n=[],e=0,t=[],i=[],r=[];function a(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function s(o,l,c,u,h,m){let p=n[e];return p===void 0?(p={id:o.id,object:o,geometry:l,material:c,materialVariant:a(o),groupOrder:u,renderOrder:o.renderOrder,z:h,group:m},n[e]=p):(p.id=o.id,p.object=o,p.geometry=l,p.material=c,p.materialVariant=a(o),p.groupOrder=u,p.renderOrder=o.renderOrder,p.z=h,p.group=m),e++,p}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(o,l,c,u,h,m,p){p.reversedDepth===!0&&(h=-h);let d=s(o,l,c,u,h,m);c.transmission>0?i.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(o,l,c,u,h,m){let p=s(o,l,c,u,h,m);c.transmission>0?i.unshift(p):c.transparent===!0?r.unshift(p):t.unshift(p)},finish:function(){for(let o=e,l=n.length;o<l;o++){let c=n[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||w1),i.length>1&&i.sort(l||Bf),r.length>1&&r.sort(l||Bf)}}}function A1(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new kf,n.set(e,[r])):t>=i.length?(r=new kf,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function R1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new Ne};break;case"SpotLight":t={position:new A,direction:new A,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new A,halfWidth:new A,halfHeight:new A}}return n[e.id]=t,t}}}function C1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3}}return n[e.id]=t,t}}}var P1=0;function L1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function I1(n){let e=new R1,t=C1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new A);let r=new A,a=new Ue,s=new Ue;return{setup:function(o){let l=0,c=0,u=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let h=0,m=0,p=0,d=0,v=0,g=0,f=0,b=0,x=0,S=0,y=0,_=0,E=0,C=0;o.sort(L1);for(let R=0,H=o.length;R<H;R++){let F=o[R],V=F.color,U=F.intensity,W=F.distance,z=null;if(F.shadow&&F.shadow.map&&(z=F.shadow.map.texture.format===ia?F.shadow.map.texture:F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)l+=V.r*U,c+=V.g*U,u+=V.b*U;else if(F.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(F.sh.coefficients[N],U);C++}else if(F.isSunLight){let N=e.get(F);if(N.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let G=F.shadow,Z=t.get(F);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=Z,i.sunShadowMap[m]=z;let se=G.getViewportCount();for(let fe=0;fe<se;fe++)i.sunShadowMatrix[p+fe]=G.getMatrix(fe),i.sunShadowCascade[p+fe]=G._cascadeData[fe];p+=se,m++}i.sun[h]=N,h++}else if(F.isDirectionalLight){let N=e.get(F);if(N.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let G=F.shadow,Z=t.get(F);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.directionalShadow[d]=Z,i.directionalShadowMap[d]=z,i.directionalShadowMatrix[d]=F.shadow.matrix,x++}i.directional[d]=N,d++}else if(F.isSpotLight){let N=e.get(F);N.position.setFromMatrixPosition(F.matrixWorld),N.color.copy(V).multiplyScalar(U),N.distance=W,N.coneCos=Math.cos(F.angle),N.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),N.decay=F.decay,i.spot[g]=N;let G=F.shadow;if(F.map&&(i.spotLightMap[_]=F.map,_++,G.updateMatrices(F),F.castShadow&&E++),i.spotLightMatrix[g]=G.matrix,F.castShadow){let Z=t.get(F);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.spotShadow[g]=Z,i.spotShadowMap[g]=z,y++}g++}else if(F.isRectAreaLight){let N=e.get(F);N.color.copy(V).multiplyScalar(U),N.halfWidth.set(.5*F.width,0,0),N.halfHeight.set(0,.5*F.height,0),i.rectArea[f]=N,f++}else if(F.isPointLight){let N=e.get(F);if(N.color.copy(F.color).multiplyScalar(F.intensity),N.distance=F.distance,N.decay=F.decay,F.castShadow){let G=F.shadow,Z=t.get(F);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,i.pointShadow[v]=Z,i.pointShadowMap[v]=z,i.pointShadowMatrix[v]=F.shadow.matrix,S++}i.point[v]=N,v++}else if(F.isHemisphereLight){let N=e.get(F);N.skyColor.copy(F.color).multiplyScalar(U),N.groundColor.copy(F.groundColor).multiplyScalar(U),i.hemi[b]=N,b++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=u;let D=i.hash;D.sunLength===h&&D.directionalLength===d&&D.pointLength===v&&D.spotLength===g&&D.rectAreaLength===f&&D.hemiLength===b&&D.numSunShadows===m&&D.numDirectionalShadows===x&&D.numPointShadows===S&&D.numSpotShadows===y&&D.numSpotMaps===_&&D.numLightProbes===C||(i.sun.length=h,i.directional.length=d,i.spot.length=g,i.rectArea.length=f,i.point.length=v,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=p,i.sunShadowCascade.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.directionalShadowMatrix.length=x,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+_-E,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,D.sunLength=h,D.directionalLength=d,D.pointLength=v,D.spotLength=g,D.rectAreaLength=f,D.hemiLength=b,D.numSunShadows=m,D.numDirectionalShadows=x,D.numPointShadows=S,D.numSpotShadows=y,D.numSpotMaps=_,D.numLightProbes=C,i.version=P1++)},setupView:function(o,l){let c=0,u=0,h=0,m=0,p=0,d=0,v=l.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let b=o[g];if(b.isSunLight){let x=i.sun[c];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(v),c++}else if(b.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(v),u++}else if(b.isSpotLight){let x=i.spot[m];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(v),x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(v),m++}else if(b.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(v),s.identity(),a.copy(b.matrixWorld),a.premultiply(v),s.extractRotation(a),x.halfWidth.set(.5*b.width,0,0),x.halfHeight.set(0,.5*b.height,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),p++}else if(b.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(v),h++}else if(b.isHemisphereLight){let x=i.hemi[d];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(v),d++}}},state:i}}function Gf(n){let e=new I1(n),t=[],i=[],r=[],a={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,i.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){i.push(s)}}}function D1(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new Gf(n),e.set(t,[a])):i>=r.length?(a=new Gf(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}var N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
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
}`,U1=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],O1=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Vf=new Ue,yo=new A,pd=new A;function z1(n,e,t){let i=new $n,r=new ae,a=new ae,s=new pt,o=new Hl,l=new Wl,c={},u=t.maxTextureSize,h={[Rn]:Yt,[Yt]:Rn,[kt]:kt},m=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:N1,fragmentShader:F1}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let d=new dt;d.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new _t(d,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let f=this.type;function b(_,E){let C=e.update(v);m.defines.VSM_SAMPLES!==_.blurSamples&&(m.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new yi(r.x,r.y,{format:ia,type:Zi}):_.mapPass.width===_.map.width&&_.mapPass.height===_.map.height||_.mapPass.setSize(_.map.width,_.map.height),m.uniforms.shadow_pass.value=_.map.depthTexture,m.uniforms.resolution.value.set(_.map.width,_.map.height),m.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(E,null,C,m,v,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(E,null,C,p,v,null)}function x(_,E,C,D){let R=null,H=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(H!==void 0)R=H;else if(R=C.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=R.uuid,V=E.uuid,U=c[F];U===void 0&&(U={},c[F]=U);let W=U[V];W===void 0&&(W=R.clone(),U[V]=W,E.addEventListener("dispose",y)),R=W}return R.visible=E.visible,R.wireframe=E.wireframe,R.side=D===$a?E.shadowSide!==null?E.shadowSide:E.side:E.shadowSide!==null?E.shadowSide:h[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,C.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(n.properties.get(R).light=C),R}function S(_,E,C,D,R,H){if(_.visible===!1)return;if(_.layers.test(R)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&H===$a)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);let V=e.update(_),U=_.material;if(Array.isArray(U)){let W=V.groups;for(let z=0,N=W.length;z<N;z++){let G=W[z],Z=U[G.materialIndex];if(Z&&Z.visible){let se=x(_,Z,D,H);_.onBeforeShadow(n,_,E,C,V,se,G),n.renderBufferDirect(C,null,V,se,_,G),_.onAfterShadow(n,_,E,C,V,se,G)}}}else if(U.visible){let W=x(_,U,D,H);_.onBeforeShadow(n,_,E,C,V,W,null),n.renderBufferDirect(C,null,V,W,_,null),_.onAfterShadow(n,_,E,C,V,W,null)}}let F=_.children;for(let V=0,U=F.length;V<U;V++)S(F[V],E,C,D,R,H)}function y(_){_.target.removeEventListener("dispose",y);for(let E in c){let C=c[E],D=_.target.uuid;D in C&&(C[D].dispose(),delete C[D])}}this.render=function(_,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===Im&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Qr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=f!==this.type;V&&E.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(W=>W.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,W=_.length;U<W;U++){let z=_[U],N=z.shadow;if(N===void 0){Ie("WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let G=N.getFrameExtents();r.multiply(G),a.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/G.x),r.x=a.x*G.x,N.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/G.y),r.y=a.y*G.y,N.mapSize.y=a.y));let Z=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=Z,N.map===null||V===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===$a){if(z.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new yi(r.x,r.y,{format:ia,type:Zi,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),N.map.texture.name=z.name+".shadowMap",N.map.depthTexture=new Zn(r.x,r.y,mn),N.map.depthTexture.name=z.name+".shadowMapDepth",N.map.depthTexture.format=ts,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=pn,N.map.depthTexture.magFilter=pn}else z.isPointLight?(N.map=new So(r.x),N.map.depthTexture=new $s(r.x,Sr)):(N.map=new yi(r.x,r.y),N.map.depthTexture=new Zn(r.x,r.y,Sr)),N.map.depthTexture.name=z.name+".shadowMap",N.map.depthTexture.format=ts,this.type===Zr?(N.map.depthTexture.compareFunction=Z?Jh:Kh,N.map.depthTexture.minFilter=Dt,N.map.depthTexture.magFilter=Dt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=pn,N.map.depthTexture.magFilter=pn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget===!0||N.map.width===r.x&&N.map.height===r.y||N.map.setSize(r.x,r.y);let se=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();z.isPointLight!==!0&&N.updateMatrices(z,C);let fe=4294967294&N.camera.layers.mask?N.camera.layers:C.layers;for(let q=0;q<se;q++){let ce=N.getCamera(q);if(z.isPointLight){let de=N.camera,ue=N.matrix,Te=z.distance||de.far;Te!==de.far&&(de.far=Te,de.updateProjectionMatrix()),yo.setFromMatrixPosition(z.matrixWorld),de.position.copy(yo),pd.copy(de.position),pd.add(U1[q]),de.up.copy(O1[q]),de.lookAt(pd),de.updateMatrixWorld(),ue.makeTranslation(-yo.x,-yo.y,-yo.z),Vf.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Vf,de.coordinateSystem,de.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,q),n.clear();else{q===0&&(n.setRenderTarget(N.map),n.clear());let de=N.getViewport(q);s.set(a.x*de.x,a.y*de.y,a.x*de.z,a.y*de.w),F.viewport(s)}i=N.getFrustum(q),S(E,C,ce,z,fe,this.type)}N.isPointLightShadow!==!0&&this.type===$a&&b(N,C),N.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(D,R,H)}}function B1(n,e){let t=new function(){let L=!1,Y=new pt,T=null,M=new pt(0,0,0,0);return{setMask:function(P){T===P||L||(n.colorMask(P,P,P,P),T=P)},setLocked:function(P){L=P},setClear:function(P,j,k,K,ee){ee===!0&&(P*=K,j*=K,k*=K),Y.set(P,j,k,K),M.equals(Y)===!1&&(n.clearColor(P,j,k,K),M.copy(Y))},reset:function(){L=!1,T=null,M.set(-1,0,0,0)}}},i=new function(){let L=!1,Y=!1,T=null,M=null,P=null;return{setReversed:function(j){if(Y!==j){let k=e.get("EXT_clip_control");j?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT),Y=j;let K=P;P=null,this.setClear(K)}},getReversed:function(){return Y},setTest:function(j){j?ue(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(j){T===j||L||(n.depthMask(j),T=j)},setFunc:function(j){if(Y&&(j=mf[j]),M!==j){switch(j){case Ju:n.depthFunc(n.NEVER);break;case Yu:n.depthFunc(n.ALWAYS);break;case $u:n.depthFunc(n.LESS);break;case nc:n.depthFunc(n.LEQUAL);break;case Zu:n.depthFunc(n.EQUAL);break;case Qu:n.depthFunc(n.GEQUAL);break;case eh:n.depthFunc(n.GREATER);break;case th:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}M=j}},setLocked:function(j){L=j},setClear:function(j){P!==j&&(P=j,Y&&(j=1-j),n.clearDepth(j))},reset:function(){L=!1,T=null,M=null,P=null,Y=!1}}},r=new function(){let L=!1,Y=null,T=null,M=null,P=null,j=null,k=null,K=null,ee=null;return{setTest:function(I){L||(I?ue(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(I){Y===I||L||(n.stencilMask(I),Y=I)},setFunc:function(I,Q,ve){T===I&&M===Q&&P===ve||(n.stencilFunc(I,Q,ve),T=I,M=Q,P=ve)},setOp:function(I,Q,ve){j===I&&k===Q&&K===ve||(n.stencilOp(I,Q,ve),j=I,k=Q,K=ve)},setLocked:function(I){L=I},setClear:function(I){ee!==I&&(n.clearStencil(I),ee=I)},reset:function(){L=!1,Y=null,T=null,M=null,P=null,j=null,k=null,K=null,ee=null}}},a={},s=new WeakMap,o={},l={},c={},u=new WeakMap,h=[],m=null,p=!1,d=null,v=null,g=null,f=null,b=null,x=null,S=null,y=new Ne(0,0,0),_=0,E=!1,C=null,D=null,R=null,H=null,F=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,W=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=W>=2);let N=null,G={},Z=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),fe=new pt().fromArray(Z),q=new pt().fromArray(se);function ce(L,Y,T,M){let P=new Uint8Array(4),j=n.createTexture();n.bindTexture(L,j),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let k=0;k<T;k++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,M,0,n.RGBA,n.UNSIGNED_BYTE,P):n.texImage2D(Y+k,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,P);return j}let de={};function ue(L){o[L]!==!0&&(n.enable(L),o[L]=!0)}function Te(L){o[L]!==!1&&(n.disable(L),o[L]=!1)}de[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),ue(n.DEPTH_TEST),i.setFunc(nc),ke(!1),re(Wu),ue(n.CULL_FACE),ze(Qr);let me={[Za]:n.FUNC_ADD,[Dm]:n.FUNC_SUBTRACT,[Nm]:n.FUNC_REVERSE_SUBTRACT};me[Fm]=n.MIN,me[Um]=n.MAX;let Pe={[tc]:n.ZERO,[go]:n.ONE,[Om]:n.SRC_COLOR,[Bm]:n.SRC_ALPHA,[Hm]:n.SRC_ALPHA_SATURATE,[ic]:n.DST_COLOR,[Gm]:n.DST_ALPHA,[zm]:n.ONE_MINUS_SRC_COLOR,[km]:n.ONE_MINUS_SRC_ALPHA,[jm]:n.ONE_MINUS_DST_COLOR,[Vm]:n.ONE_MINUS_DST_ALPHA,[Wm]:n.CONSTANT_COLOR,[qm]:n.ONE_MINUS_CONSTANT_COLOR,[Xm]:n.CONSTANT_ALPHA,[Km]:n.ONE_MINUS_CONSTANT_ALPHA};function ze(L,Y,T,M,P,j,k,K,ee,I){if(L!==Qr){if(p===!1&&(ue(n.BLEND),p=!0),L===fo)P=P||Y,j=j||T,k=k||M,Y===v&&P===b||(n.blendEquationSeparate(me[Y],me[P]),v=Y,b=P),T===g&&M===f&&j===x&&k===S||(n.blendFuncSeparate(Pe[T],Pe[M],Pe[j],Pe[k]),g=T,f=M,x=j,S=k),K.equals(y)!==!1&&ee===_||(n.blendColor(K.r,K.g,K.b,ee),y.copy(K),_=ee),d=L,E=!1;else if(L!==d||I!==E){if(v===Za&&b===Za||(n.blendEquation(n.FUNC_ADD),v=Za,b=Za),I)switch(L){case mo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qu:n.blendFunc(n.ONE,n.ONE);break;case Xu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ku:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ge("WebGLState: Invalid blending: ",L)}else switch(L){case mo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xu:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ku:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",L)}g=null,f=null,x=null,S=null,y.set(0,0,0),_=0,d=L,E=I}}else p===!0&&(Te(n.BLEND),p=!1)}function ke(L){C!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),C=L)}function re(L){L!==Pm?(ue(n.CULL_FACE),L!==D&&(L===Wu?n.cullFace(n.BACK):L===Lm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),D=L}function oe(L,Y,T){L?(ue(n.POLYGON_OFFSET_FILL),H===Y&&F===T||(H=Y,F=T,i.getReversed()&&(Y=-Y,T=-T),n.polygonOffset(Y,T))):Te(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:ue,disable:Te,bindFramebuffer:function(L,Y){return c[L]!==Y&&(n.bindFramebuffer(L,Y),c[L]=Y,L===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=Y),L===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=Y),!0)},drawBuffers:function(L,Y){let T=h,M=!1;if(L){T=u.get(Y),T===void 0&&(T=[],u.set(Y,T));let P=L.textures;if(T.length!==P.length||T[0]!==n.COLOR_ATTACHMENT0){for(let j=0,k=P.length;j<k;j++)T[j]=n.COLOR_ATTACHMENT0+j;T.length=P.length,M=!0}}else T[0]!==n.BACK&&(T[0]=n.BACK,M=!0);M&&n.drawBuffers(T)},useProgram:function(L){return m!==L&&(n.useProgram(L),m=L,!0)},setBlending:ze,setMaterial:function(L,Y){L.side===kt?Te(n.CULL_FACE):ue(n.CULL_FACE);let T=L.side===Yt;Y&&(T=!T),ke(T),L.blending===mo&&L.transparent===!1?ze(Qr):ze(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),i.setFunc(L.depthFunc),i.setTest(L.depthTest),i.setMask(L.depthWrite),t.setMask(L.colorWrite);let M=L.stencilWrite;r.setTest(M),M&&(r.setMask(L.stencilWriteMask),r.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),r.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),oe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ke,setCullFace:re,setLineWidth:function(L){L!==R&&(U&&n.lineWidth(L),R=L)},setPolygonOffset:oe,setScissorTest:function(L){L?ue(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)},activeTexture:function(L){L===void 0&&(L=n.TEXTURE0+V-1),N!==L&&(n.activeTexture(L),N=L)},bindTexture:function(L,Y,T){T===void 0&&(T=N===null?n.TEXTURE0+V-1:N);let M=G[T];M===void 0&&(M={type:void 0,texture:void 0},G[T]=M),M.type===L&&M.texture===Y||(N!==T&&(n.activeTexture(T),N=T),n.bindTexture(L,Y||de[L]),M.type=L,M.texture=Y)},unbindTexture:function(){let L=G[N];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}},compressedTexImage3D:function(){try{n.compressedTexImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}},texImage2D:function(){try{n.texImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}},texImage3D:function(){try{n.texImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}},pixelStorei:function(L,Y){l[L]!==Y&&(n.pixelStorei(L,Y),l[L]=Y)},getParameter:function(L){return l[L]!==void 0?l[L]:n.getParameter(L)},updateUBOMapping:function(L,Y){let T=s.get(Y);T===void 0&&(T=new WeakMap,s.set(Y,T));let M=T.get(L);M===void 0&&(M=n.getUniformBlockIndex(Y,L.name),n.uniformBlockBinding(Y,M,M),T.set(L,M))},uniformBlockBinding:function(L,Y,T){let M=s.get(Y).get(L);a[M]!==T&&(n.bindBufferBase(n.UNIFORM_BUFFER,M,T),a[M]=T)},texStorage2D:function(){try{n.texStorage2D(...arguments)}catch(L){Ge("WebGLState:",L)}},texStorage3D:function(){try{n.texStorage3D(...arguments)}catch(L){Ge("WebGLState:",L)}},texSubImage2D:function(){try{n.texSubImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}},texSubImage3D:function(){try{n.texSubImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}},scissor:function(L){fe.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),fe.copy(L))},viewport:function(L){q.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),q.copy(L))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),o={},l={},N=null,G={},c={},a={},u=new WeakMap,h=[],m=null,p=!1,d=null,v=null,g=null,f=null,b=null,x=null,S=null,y=new Ne(0,0,0),_=0,E=!1,C=null,D=null,R=null,H=null,F=null,fe.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function k1(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,h=new Set,m,p=new WeakMap,d=new Set,v=new FinalizationRegistry(T=>d.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,M){return g?new OffscreenCanvas(T,M):Na("canvas")}function b(T,M,P){let j=1,k=Y(T);if((k.width>P||k.height>P)&&(j=P/Math.max(k.width,k.height)),j<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let K=Math.floor(j*k.width),ee=Math.floor(j*k.height);m===void 0&&(m=f(K,ee));let I=M?f(K,ee):m;return I.width=K,I.height=ee,I.getContext("2d").drawImage(T,0,0,K,ee),Ie("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+K+"x"+ee+")."),I}return"data"in T&&Ie("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),T}return T}function x(T){return T.generateMipmaps}function S(T){n.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(T,M,P,j,k,K=!1){if(T!==null){if(n[T]!==void 0)return n[T];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ee;j&&(ee=e.get("EXT_texture_norm16"),ee||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=M;if(M===n.RED&&(P===n.FLOAT&&(I=n.R32F),P===n.HALF_FLOAT&&(I=n.R16F),P===n.UNSIGNED_BYTE&&(I=n.R8),P===n.UNSIGNED_SHORT&&ee&&(I=ee.R16_EXT),P===n.SHORT&&ee&&(I=ee.R16_SNORM_EXT)),M===n.RED_INTEGER&&(P===n.UNSIGNED_BYTE&&(I=n.R8UI),P===n.UNSIGNED_SHORT&&(I=n.R16UI),P===n.UNSIGNED_INT&&(I=n.R32UI),P===n.BYTE&&(I=n.R8I),P===n.SHORT&&(I=n.R16I),P===n.INT&&(I=n.R32I)),M===n.RG&&(P===n.FLOAT&&(I=n.RG32F),P===n.HALF_FLOAT&&(I=n.RG16F),P===n.UNSIGNED_BYTE&&(I=n.RG8),P===n.UNSIGNED_SHORT&&ee&&(I=ee.RG16_EXT),P===n.SHORT&&ee&&(I=ee.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(P===n.UNSIGNED_BYTE&&(I=n.RG8UI),P===n.UNSIGNED_SHORT&&(I=n.RG16UI),P===n.UNSIGNED_INT&&(I=n.RG32UI),P===n.BYTE&&(I=n.RG8I),P===n.SHORT&&(I=n.RG16I),P===n.INT&&(I=n.RG32I)),M===n.RGB_INTEGER&&(P===n.UNSIGNED_BYTE&&(I=n.RGB8UI),P===n.UNSIGNED_SHORT&&(I=n.RGB16UI),P===n.UNSIGNED_INT&&(I=n.RGB32UI),P===n.BYTE&&(I=n.RGB8I),P===n.SHORT&&(I=n.RGB16I),P===n.INT&&(I=n.RGB32I)),M===n.RGBA_INTEGER&&(P===n.UNSIGNED_BYTE&&(I=n.RGBA8UI),P===n.UNSIGNED_SHORT&&(I=n.RGBA16UI),P===n.UNSIGNED_INT&&(I=n.RGBA32UI),P===n.BYTE&&(I=n.RGBA8I),P===n.SHORT&&(I=n.RGBA16I),P===n.INT&&(I=n.RGBA32I)),M===n.RGB&&(P===n.UNSIGNED_SHORT&&ee&&(I=ee.RGB16_EXT),P===n.SHORT&&ee&&(I=ee.RGB16_SNORM_EXT),P===n.UNSIGNED_INT_5_9_9_9_REV&&(I=n.RGB9_E5),P===n.UNSIGNED_INT_10F_11F_11F_REV&&(I=n.R11F_G11F_B10F)),M===n.RGBA){let Q=K?Xh:it.getTransfer(k);P===n.FLOAT&&(I=n.RGBA32F),P===n.HALF_FLOAT&&(I=n.RGBA16F),P===n.UNSIGNED_BYTE&&(I=Q===Et?n.SRGB8_ALPHA8:n.RGBA8),P===n.UNSIGNED_SHORT&&ee&&(I=ee.RGBA16_EXT),P===n.SHORT&&ee&&(I=ee.RGBA16_SNORM_EXT),P===n.UNSIGNED_SHORT_4_4_4_4&&(I=n.RGBA4),P===n.UNSIGNED_SHORT_5_5_5_1&&(I=n.RGB5_A1)}return I!==n.R16F&&I!==n.R32F&&I!==n.RG16F&&I!==n.RG32F&&I!==n.RGBA16F&&I!==n.RGBA32F||e.get("EXT_color_buffer_float"),I}function E(T,M){let P;return T?M===null||M===Sr||M===ta?P=n.DEPTH24_STENCIL8:M===mn?P=n.DEPTH32F_STENCIL8:M===_o&&(P=n.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Sr||M===ta?P=n.DEPTH_COMPONENT24:M===mn?P=n.DEPTH_COMPONENT32F:M===_o&&(P=n.DEPTH_COMPONENT16),P}function C(T,M){return x(T)===!0||T.isFramebufferTexture&&T.minFilter!==pn&&T.minFilter!==Dt?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function D(T){let M=new WeakRef(T);i.get(T).__ref=M,d.add(M),v.register(T,M,M)}function R(T){let M=i.get(T).__ref;M!==void 0&&(d.delete(M),v.unregister(M))}function H(T){V(T.target)}function F(T){U(T.target)}function V(T){T.removeEventListener("dispose",H),R(T),(function(M){let P=i.get(M);if(P.__webglInit===void 0)return;let j=M.source,k=p.get(j);if(k){let K=k[P.__cacheKey];K.usedTimes--,K.usedTimes===0&&W(M),Object.keys(k).length===0&&p.delete(j)}i.remove(M)})(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function U(T){T.removeEventListener("dispose",F),R(T),(function(M){let P=i.get(M);P.__depthDisposeCallback&&P.__depthDisposeCallback();let j=M.depthTexture;if(j&&j.renderTarget===M&&V(j),M.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(P.__webglFramebuffer[K]))for(let ee=0;ee<P.__webglFramebuffer[K].length;ee++)n.deleteFramebuffer(P.__webglFramebuffer[K][ee]);else n.deleteFramebuffer(P.__webglFramebuffer[K]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[K])}else{if(Array.isArray(P.__webglFramebuffer))for(let K=0;K<P.__webglFramebuffer.length;K++)n.deleteFramebuffer(P.__webglFramebuffer[K]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let K=0;K<P.__webglColorRenderbuffer.length;K++)P.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[K]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let k=M.textures;for(let K=0,ee=k.length;K<ee;K++){let I=i.get(k[K]);I.__webglTexture&&(n.deleteTexture(I.__webglTexture),s.memory.textures--),i.remove(k[K])}i.remove(M)})(T)}function W(T){let M=i.get(T);n.deleteTexture(M.__webglTexture);let P=T.source;delete p.get(P)[M.__cacheKey],s.memory.textures--}let z=0;function N(T,M){let P=i.get(T);if(T.isVideoTexture&&(function(j){let k=s.render.frame;u.get(j)!==k&&(u.set(j,k),j.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&P.__version!==T.version){let j=T.image;if(j===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else{if(j.complete!==!1)return void ue(P,T,M);Ie("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(P.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,P.__webglTexture,n.TEXTURE0+M)}function G(T,M){let P=i.get(T);T.version>0&&P.__version!==T.version?(function(j,k,K){if(k.image.length!==6)return;let ee=ce(j,k),I=k.source;t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+K);let Q=i.get(I);if(I.version!==Q.__version||ee===!0){t.activeTexture(n.TEXTURE0+K);let ve=it.getPrimaries(it.workingColorSpace),ge=k.colorSpace===Pn?null:it.getPrimaries(k.colorSpace),ne=k.colorSpace===Pn||ve===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Xe=k.isCompressedTexture||k.image[0].isCompressedTexture,pe=k.image[0]&&k.image[0].isDataTexture,ye=[];for(let Ae=0;Ae<6;Ae++)ye[Ae]=Xe||pe?pe?k.image[Ae].image:k.image[Ae]:b(k.image[Ae],!0,r.maxCubemapSize),ye[Ae]=L(k,ye[Ae]);let ct=ye[0],rt=a.convert(k.format,k.colorSpace),be=a.convert(k.type),Fe=_(k.internalFormat,rt,be,k.normalized,k.colorSpace),Ye=k.isVideoTexture!==!0,yt=Q.__version===void 0||ee===!0,gt=I.dataReady,St,wt=C(k,ct);if(q(n.TEXTURE_CUBE_MAP,k),k.isDepthTexture){if(Fe=E(k.format===Tr,k.type),yt)if(Ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Fe,ct.width,ct.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Fe,ct.width,ct.height,0,rt,be,null)}else if(Xe){Ye&&yt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Fe,ct.width,ct.height);for(let Ae=0;Ae<6;Ae++){St=ye[Ae].mipmaps;for(let $e=0;$e<St.length;$e++){let Ze=St[$e];k.format!==Vi?rt!==null?Ye?gt&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,0,0,Ze.width,Ze.height,rt,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,Fe,Ze.width,Ze.height,0,Ze.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?gt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,0,0,Ze.width,Ze.height,rt,be,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,Fe,Ze.width,Ze.height,0,rt,be,Ze.data)}}}else{if(St=k.mipmaps,Ye&&yt){St.length>0&&wt++;let Ae=Y(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Fe,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(pe){Ye?gt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ye[Ae].width,ye[Ae].height,rt,be,ye[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Fe,ye[Ae].width,ye[Ae].height,0,rt,be,ye[Ae].data);for(let $e=0;$e<St.length;$e++){let Ze=St[$e].image[Ae].image;Ye?gt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,0,0,Ze.width,Ze.height,rt,be,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,Fe,Ze.width,Ze.height,0,rt,be,Ze.data)}}else{Ye?gt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,rt,be,ye[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Fe,rt,be,ye[Ae]);for(let $e=0;$e<St.length;$e++){let Ze=St[$e];Ye?gt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,0,0,rt,be,Ze.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,Fe,rt,be,Ze.image[Ae])}}}x(k)&&k.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Q.__version=I.version,k.onUpdate&&k.onUpdate(k)}j.__version=k.version})(P,T,M):t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+M)}let Z={[yr]:n.REPEAT,[Mr]:n.CLAMP_TO_EDGE,[sc]:n.MIRRORED_REPEAT},se={[pn]:n.NEAREST,[oc]:n.NEAREST_MIPMAP_NEAREST,[ea]:n.NEAREST_MIPMAP_LINEAR,[Dt]:n.LINEAR,[es]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},fe={[sf]:n.NEVER,[Yh]:n.ALWAYS,[of]:n.LESS,[Kh]:n.LEQUAL,[lf]:n.EQUAL,[Jh]:n.GEQUAL,[cf]:n.GREATER,[uf]:n.NOTEQUAL};function q(T,M){if(M.type!==mn||e.has("OES_texture_float_linear")!==!1||M.magFilter!==Dt&&M.magFilter!==es&&M.magFilter!==ea&&M.magFilter!==Gi&&M.minFilter!==Dt&&M.minFilter!==es&&M.minFilter!==ea&&M.minFilter!==Gi||Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Z[M.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Z[M.wrapT]),T!==n.TEXTURE_3D&&T!==n.TEXTURE_2D_ARRAY||n.texParameteri(T,n.TEXTURE_WRAP_R,Z[M.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,se[M.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,se[M.minFilter]),M.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,fe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===pn||M.minFilter!==ea&&M.minFilter!==Gi||M.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ce(T,M){let P=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",H),D(M));let j=M.source,k=p.get(j);k===void 0&&(k={},p.set(j,k));let K=(function(ee){let I=[];return I.push(ee.wrapS),I.push(ee.wrapT),I.push(ee.wrapR||0),I.push(ee.magFilter),I.push(ee.minFilter),I.push(ee.anisotropy),I.push(ee.internalFormat),I.push(ee.format),I.push(ee.type),I.push(ee.generateMipmaps),I.push(ee.mipmapsAutoUpdate),I.push(ee.premultiplyAlpha),I.push(ee.flipY),I.push(ee.unpackAlignment),I.push(ee.colorSpace),I.join()})(M);if(K!==T.__cacheKey){k[K]===void 0&&(k[K]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,P=!0),k[K].usedTimes++;let ee=k[T.__cacheKey];ee!==void 0&&(k[T.__cacheKey].usedTimes--,ee.usedTimes===0&&W(M)),T.__cacheKey=K,T.__webglTexture=k[K].texture}return P}function de(T,M,P){return Math.floor(Math.floor(T/P)/M)}function ue(T,M,P){let j=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=n.TEXTURE_3D);let k=ce(T,M),K=M.source;t.bindTexture(j,T.__webglTexture,n.TEXTURE0+P);let ee=i.get(K);if(K.version!==ee.__version||k===!0){if(t.activeTexture(n.TEXTURE0+P),!(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)){let be=it.getPrimaries(it.workingColorSpace),Fe=M.colorSpace===Pn?null:it.getPrimaries(M.colorSpace),Ye=M.colorSpace===Pn||be===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let I=b(M.image,!1,r.maxTextureSize);I=L(M,I);let Q=a.convert(M.format,M.colorSpace),ve=a.convert(M.type),ge,ne=_(M.internalFormat,Q,ve,M.normalized,M.colorSpace,M.isVideoTexture);q(j,M);let Xe=M.mipmaps,pe=M.isVideoTexture!==!0,ye=ee.__version===void 0||k===!0,ct=K.dataReady,rt=C(M,I);if(M.isDepthTexture)ne=E(M.format===Tr,M.type),ye&&(pe?t.texStorage2D(n.TEXTURE_2D,1,ne,I.width,I.height):t.texImage2D(n.TEXTURE_2D,0,ne,I.width,I.height,0,Q,ve,null));else if(M.isDataTexture)if(Xe.length>0){pe&&ye&&t.texStorage2D(n.TEXTURE_2D,rt,ne,Xe[0].width,Xe[0].height);for(let be=0,Fe=Xe.length;be<Fe;be++)ge=Xe[be],pe?ct&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,ge.width,ge.height,Q,ve,ge.data):t.texImage2D(n.TEXTURE_2D,be,ne,ge.width,ge.height,0,Q,ve,ge.data);M.generateMipmaps=!1}else pe?(ye&&t.texStorage2D(n.TEXTURE_2D,rt,ne,I.width,I.height),ct&&(function(be,Fe,Ye,yt){let gt=be.updateRanges;if(gt.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe.width,Fe.height,Ye,yt,Fe.data);else{gt.sort((Ze,Ct)=>Ze.start-Ct.start);let St=0;for(let Ze=1;Ze<gt.length;Ze++){let Ct=gt[St],jt=gt[Ze],bt=Ct.start+Ct.count,Xt=de(jt.start,Fe.width,4),Wi=de(Ct.start,Fe.width,4);jt.start<=bt+1&&Xt===Wi&&de(jt.start+jt.count-1,Fe.width,4)===Xt?Ct.count=Math.max(Ct.count,jt.start+jt.count-Ct.start):(++St,gt[St]=jt)}gt.length=St+1;let wt=t.getParameter(n.UNPACK_ROW_LENGTH),Ae=t.getParameter(n.UNPACK_SKIP_PIXELS),$e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,Fe.width);for(let Ze=0,Ct=gt.length;Ze<Ct;Ze++){let jt=gt[Ze],bt=Math.floor(jt.start/4),Xt=Math.ceil(jt.count/4),Wi=bt%Fe.width,O=Math.floor(bt/Fe.width),On=Xt;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Wi),t.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,Wi,O,On,1,Ye,yt,Fe.data)}be.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,wt),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,$e)}})(M,I,Q,ve)):t.texImage2D(n.TEXTURE_2D,0,ne,I.width,I.height,0,Q,ve,I.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){pe&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,ne,Xe[0].width,Xe[0].height,I.depth);for(let be=0,Fe=Xe.length;be<Fe;be++)if(ge=Xe[be],M.format!==Vi)if(Q!==null)if(pe){if(ct)if(M.layerUpdates.size>0){let Ye=sd(ge.width,ge.height,M.format,M.type);for(let yt of M.layerUpdates){let gt=ge.data.subarray(yt*Ye/ge.data.BYTES_PER_ELEMENT,(yt+1)*Ye/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,yt,ge.width,ge.height,1,Q,gt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,ge.width,ge.height,I.depth,Q,ge.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,be,ne,ge.width,ge.height,I.depth,0,ge.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?ct&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,ge.width,ge.height,I.depth,Q,ve,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,be,ne,ge.width,ge.height,I.depth,0,Q,ve,ge.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{pe&&ye&&t.texStorage2D(n.TEXTURE_2D,rt,ne,Xe[0].width,Xe[0].height);for(let be=0,Fe=Xe.length;be<Fe;be++)ge=Xe[be],M.format!==Vi?Q!==null?pe?ct&&t.compressedTexSubImage2D(n.TEXTURE_2D,be,0,0,ge.width,ge.height,Q,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,be,ne,ge.width,ge.height,0,ge.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?ct&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,ge.width,ge.height,Q,ve,ge.data):t.texImage2D(n.TEXTURE_2D,be,ne,ge.width,ge.height,0,Q,ve,ge.data)}else if(M.isDataArrayTexture)if(pe){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,ne,I.width,I.height,I.depth),ct)if(M.layerUpdates.size>0){let be=sd(I.width,I.height,M.format,M.type);for(let Fe of M.layerUpdates){let Ye=I.data.subarray(Fe*be/I.data.BYTES_PER_ELEMENT,(Fe+1)*be/I.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Fe,I.width,I.height,1,Q,ve,Ye)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,Q,ve,I.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,I.width,I.height,I.depth,0,Q,ve,I.data);else if(M.isData3DTexture)pe?(ye&&t.texStorage3D(n.TEXTURE_3D,rt,ne,I.width,I.height,I.depth),ct&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,Q,ve,I.data)):t.texImage3D(n.TEXTURE_3D,0,ne,I.width,I.height,I.depth,0,Q,ve,I.data);else if(M.isFramebufferTexture){if(ye)if(pe)t.texStorage2D(n.TEXTURE_2D,rt,ne,I.width,I.height);else{let be=I.width,Fe=I.height;for(let Ye=0;Ye<rt;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,ne,be,Fe,0,Q,ve,null),be>>=1,Fe>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let be=n.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),I.parentNode!==be)return be.appendChild(I),h.add(M),be.onpaint=Fe=>{let Ye=Fe.changedElements;for(let yt of h)Ye.includes(yt.image)&&(yt.needsUpdate=!0)},void be.requestPaint();if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,I);else{let Ye=n.RGBA,yt=n.RGBA,gt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,yt,gt,I)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Xe.length>0){if(pe&&ye){let be=Y(Xe[0]);t.texStorage2D(n.TEXTURE_2D,rt,ne,be.width,be.height)}for(let be=0,Fe=Xe.length;be<Fe;be++)ge=Xe[be],pe?ct&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Q,ve,ge):t.texImage2D(n.TEXTURE_2D,be,ne,Q,ve,ge);M.generateMipmaps=!1}else if(pe){if(ye){let be=Y(I);t.texStorage2D(n.TEXTURE_2D,rt,ne,be.width,be.height)}ct&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Q,ve,I)}else t.texImage2D(n.TEXTURE_2D,0,ne,Q,ve,I);x(M)&&M.mipmapsAutoUpdate===!0&&S(j),ee.__version=K.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Te(T,M,P,j,k,K){let ee=a.convert(P.format,P.colorSpace),I=a.convert(P.type),Q=_(P.internalFormat,ee,I,P.normalized,P.colorSpace),ve=i.get(M),ge=i.get(P);if(ge.__renderTarget=M,!ve.__hasExternalTextures){let ne=Math.max(1,M.width>>K),Xe=Math.max(1,M.height>>K);k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?t.texImage3D(k,K,Q,ne,Xe,M.depth,0,ee,I,null):t.texImage2D(k,K,Q,ne,Xe,0,ee,I,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),oe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,k,ge.__webglTexture,0,re(M)):(k===n.TEXTURE_2D||k>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,k,ge.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(T,M,P){if(n.bindRenderbuffer(n.RENDERBUFFER,T),M.depthBuffer){let j=M.depthTexture,k=j&&j.isDepthTexture?j.type:null,K=E(M.stencilBuffer,k),ee=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;oe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re(M),K,M.width,M.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,re(M),K,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,K,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,T)}else{let j=M.textures;for(let k=0;k<j.length;k++){let K=j[k],ee=a.convert(K.format,K.colorSpace),I=a.convert(K.type),Q=_(K.internalFormat,ee,I,K.normalized,K.colorSpace);oe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re(M),Q,M.width,M.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,re(M),Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(T,M,P){let j=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!M.depthTexture||!M.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=i.get(M.depthTexture);k.__renderTarget=M;let K=j?M.depthTexture.image[0]:M.depthTexture.image;k.__webglTexture&&K.width===M.width&&K.height===M.height||(K.width=M.width,K.height=M.height,M.depthTexture.needsUpdate=!0),j?G(M.depthTexture,0):N(M.depthTexture,0);let ee=k.__webglTexture,I=re(M),Q=j?n.TEXTURE_CUBE_MAP_POSITIVE_X+P:n.TEXTURE_2D,ve=M.depthTexture.format===Tr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ts)oe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,Q,ee,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,ve,Q,ee,0);else{if(M.depthTexture.format!==Tr)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");oe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,Q,ee,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,ve,Q,ee,0)}}function ze(T){let M=i.get(T),P=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let j=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){let k=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",k)};j.addEventListener("dispose",k),M.__depthDisposeCallback=k}M.__boundDepthTexture=j}if(T.depthTexture&&!M.__autoAllocateDepthBuffer)if(P)for(let j=0;j<6;j++)Pe(M.__webglFramebuffer[j],T,j);else T.texture.mipmaps.length>0?Pe(M.__webglFramebuffer[0],T,0):Pe(M.__webglFramebuffer,T,0);else if(P){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=n.createRenderbuffer(),me(M.__webglDepthbuffer[j],T,!1);else{let k=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,K)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),me(M.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,k)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let ke=[];function re(T){return Math.min(r.maxSamples,T.samples)}function oe(T){let M=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function L(T,M){let P=T.colorSpace,j=T.format,k=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||P!==Di&&P!==Pn&&(it.getTransfer(P)===Et?j===Vi&&k===Ei||Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",P)),M}function Y(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=z;return T>=r.maxTextures&&Ie("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,T},this.resetTextureUnits=function(){z=0},this.getTextureUnits=function(){return z},this.setTextureUnits=function(T){z=T},this.setTexture2D=N,this.setTexture2DArray=function(T,M){let P=i.get(T);T.isRenderTargetTexture===!1&&T.version>0&&P.__version!==T.version?ue(P,T,M):(T.isExternalTexture&&(P.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(n.TEXTURE_2D_ARRAY,P.__webglTexture,n.TEXTURE0+M))},this.setTexture3D=function(T,M){let P=i.get(T);T.isRenderTargetTexture===!1&&T.version>0&&P.__version!==T.version?ue(P,T,M):t.bindTexture(n.TEXTURE_3D,P.__webglTexture,n.TEXTURE0+M)},this.setTextureCube=G,this.rebindTextures=function(T,M,P){let j=i.get(T);M!==void 0&&Te(j.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),P!==void 0&&ze(T)},this.setupRenderTarget=function(T){let M=T.texture,P=i.get(T),j=i.get(M);T.addEventListener("dispose",F),D(T);let k=T.textures,K=T.isWebGLCubeRenderTarget===!0,ee=k.length>1;if(ee||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=M.version,s.memory.textures++),K){P.__webglFramebuffer=[];for(let I=0;I<6;I++)if(M.mipmaps.length>0){P.__webglFramebuffer[I]=[];for(let Q=0;Q<M.mipmaps.length;Q++)P.__webglFramebuffer[I][Q]=n.createFramebuffer()}else P.__webglFramebuffer[I]=n.createFramebuffer()}else{if(M.mipmaps.length>0){P.__webglFramebuffer=[];for(let I=0;I<M.mipmaps.length;I++)P.__webglFramebuffer[I]=n.createFramebuffer()}else P.__webglFramebuffer=n.createFramebuffer();if(ee)for(let I=0,Q=k.length;I<Q;I++){let ve=i.get(k[I]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),s.memory.textures++)}if(T.samples>0&&oe(T)===!1){P.__webglMultisampledFramebuffer=n.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let I=0;I<k.length;I++){let Q=k[I];P.__webglColorRenderbuffer[I]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,P.__webglColorRenderbuffer[I]);let ve=a.convert(Q.format,Q.colorSpace),ge=a.convert(Q.type),ne=_(Q.internalFormat,ve,ge,Q.normalized,Q.colorSpace,T.isXRRenderTarget===!0),Xe=re(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,ne,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,P.__webglColorRenderbuffer[I])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(P.__webglDepthRenderbuffer=n.createRenderbuffer(),me(P.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),q(n.TEXTURE_CUBE_MAP,M);for(let I=0;I<6;I++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Te(P.__webglFramebuffer[I][Q],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,Q);else Te(P.__webglFramebuffer[I],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);x(M)?S(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ee){for(let I=0,Q=k.length;I<Q;I++){let ve=k[I],ge=i.get(ve),ne=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ne=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,ge.__webglTexture),q(ne,ve),Te(P.__webglFramebuffer,T,ve,n.COLOR_ATTACHMENT0+I,ne,0),x(ve)&&S(ne)}t.unbindTexture()}else{let I=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,j.__webglTexture),q(I,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Te(P.__webglFramebuffer[Q],T,M,n.COLOR_ATTACHMENT0,I,Q);else Te(P.__webglFramebuffer,T,M,n.COLOR_ATTACHMENT0,I,0);x(M)?S(I):M.mipmaps.length>0&&n.texParameteri(I,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&ze(T)},this.updateRenderTargetMipmap=function(T){let M=T.textures;for(let P=0,j=M.length;P<j;P++){let k=M[P];if(x(k)&&k.mipmapsAutoUpdate===!0){let K=y(T),ee=i.get(k).__webglTexture;t.bindTexture(K,ee),S(K),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(oe(T)===!1){let M=T.textures,P=T.width,j=T.height,k=n.COLOR_BUFFER_BIT,K=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=i.get(T),I=M.length>1;if(I)for(let Q=0;Q<M.length;Q++)t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let Q=0;Q<M.length;Q++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(k|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(k|=n.STENCIL_BUFFER_BIT)),I){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ee.__webglColorRenderbuffer[Q]);let ve=i.get(M[Q]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ve,0)}n.blitFramebuffer(0,0,P,j,0,0,P,j,k,n.NEAREST),l===!0&&(ke.length=0,ke.push(n.COLOR_ATTACHMENT0+Q),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ke.push(K),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),I)for(let Q=0;Q<M.length;Q++){t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,ee.__webglColorRenderbuffer[Q]);let ve=i.get(M[Q]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let M=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}},this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=oe,this.dispose=function(){for(let T of d){let M=T.deref();M!==void 0&&(M.isRenderTarget===!0?U(M):V(M))}d.clear(),h.clear()}}function G1(n,e){return{convert:function(t,i=Pn){let r,a=it.getTransfer(i);if(t===Ei)return n.UNSIGNED_BYTE;if(t===ch)return n.UNSIGNED_SHORT_4_4_4_4;if(t===uh)return n.UNSIGNED_SHORT_5_5_5_1;if(t===ef)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===tf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===Zm)return n.BYTE;if(t===Qm)return n.SHORT;if(t===_o)return n.UNSIGNED_SHORT;if(t===lh)return n.INT;if(t===Sr)return n.UNSIGNED_INT;if(t===mn)return n.FLOAT;if(t===Zi)return n.HALF_FLOAT;if(t===nf)return n.ALPHA;if(t===rf)return n.RGB;if(t===Vi)return n.RGBA;if(t===ts)return n.DEPTH_COMPONENT;if(t===Tr)return n.DEPTH_STENCIL;if(t===lc)return n.RED;if(t===hh)return n.RED_INTEGER;if(t===ia)return n.RG;if(t===dh)return n.RG_INTEGER;if(t===ph)return n.RGBA_INTEGER;if(t===cc||t===uc||t===hc||t===dc)if(a===Et){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===cc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===cc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===uc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===hc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===dc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===mh||t===fh||t===gh||t===vh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===mh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===bh||t===_h||t===xh||t===yh||t===Mh||t===pc||t===Sh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===bh||t===_h)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===xh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===yh)return r.COMPRESSED_R11_EAC;if(t===Mh)return r.COMPRESSED_SIGNED_R11_EAC;if(t===pc)return r.COMPRESSED_RG11_EAC;if(t===Sh)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===Th||t===Eh||t===wh||t===Ah||t===Rh||t===Ch||t===Ph||t===Lh||t===Ih||t===Dh||t===Nh||t===Fh||t===Uh||t===Oh){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Th)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Eh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===wh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Ah)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Rh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Ch)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ph)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Lh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ih)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Dh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Nh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Fh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Uh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Oh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===zh||t===Bh||t===kh){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===zh)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Gh||t===Vh||t===mc||t===jh){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Gh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ta?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var V1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j1=`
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

}`,xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Zs(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ei({vertexShader:V1,fragmentShader:j1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yd=class extends Sn{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,h=null,m=null,p=null,d=null,v=typeof XRWebGLBinding<"u",g=new xd,f={},b=t.getContextAttributes(),x=null,S=null,y=[],_=[],E=new ae,C=null,D=null,R=new Jt;R.viewport=new pt;let H=new Jt;H.viewport=new pt;let F=[R,H],V=new Ql,U=null,W=null;function z(q){let ce=_.indexOf(q.inputSource);if(ce===-1)return;let de=y[ce];de!==void 0&&(de.update(q.inputSource,q.frame,c||s),de.dispatchEvent({type:q.type,data:q.inputSource}))}function N(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",G);for(let q=0;q<y.length;q++){let ce=_[q];ce!==null&&(_[q]=null,y[q].disconnect(ce))}U=null,W=null,g.reset();for(let q in f)delete f[q];if(e.setRenderTarget(x),p=null,m=null,h=null,r=null,S=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),D!==null){let q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}function G(q){for(let ce=0;ce<q.removed.length;ce++){let de=q.removed[ce],ue=_.indexOf(de);ue>=0&&(_[ue]=null,y[ue].disconnect(de))}for(let ce=0;ce<q.added.length;ce++){let de=q.added[ce],ue=_.indexOf(de);if(ue===-1){for(let me=0;me<y.length;me++){if(me>=_.length){_.push(de),ue=me;break}if(_[me]===null){_[me]=de,ue=me;break}}if(ue===-1)break}let Te=y[ue];Te&&Te.connect(de)}}function Z(q,ce){ce===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ce.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ce=y[q];return ce===void 0&&(ce=new Oa,y[q]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(q){let ce=y[q];return ce===void 0&&(ce=new Oa,y[q]=ce),ce.getGripSpace()},this.getHand=function(q){let ce=y[q];return ce===void 0&&(ce=new Oa,y[q]=ce),ce.getHandSpace()},this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",N),r.addEventListener("inputsourceschange",G),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,de=null,ue=null;b.depth&&(ue=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=b.stencil?Tr:ts,de=b.stencil?ta:Sr);let Te={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:a};h=this.getBinding(),m=h.createProjectionLayer(Te),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),S=new yi(m.textureWidth,m.textureHeight,{format:Vi,type:Ei,depthTexture:new Zn(m.textureWidth,m.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ce={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new yi(p.framebufferWidth,p.framebufferHeight,{format:Vi,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(q){if(r===null)return;let ce=q.near,de=q.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(de=g.depthFar)),V.near=H.near=R.near=ce,V.far=H.far=R.far=de,U===V.near&&W===V.far||(r.updateRenderState({depthNear:V.near,depthFar:V.far}),U=V.near,W=V.far),V.layers.mask=6|q.layers.mask,R.layers.mask=-5&V.layers.mask,H.layers.mask=-3&V.layers.mask;let ue=q.parent,Te=V.cameras;Z(V,ue);for(let me=0;me<Te.length;me++)Z(Te[me],ue);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),(function(me,Pe,ze){ze===null?me.matrix.copy(Pe.matrixWorld):(me.matrix.copy(ze.matrixWorld),me.matrix.invert(),me.matrix.multiply(Pe.matrixWorld)),me.matrix.decompose(me.position,me.quaternion,me.scale),me.updateMatrixWorld(!0),me.projectionMatrix.copy(Pe.projectionMatrix),me.projectionMatrixInverse.copy(Pe.projectionMatrixInverse),me.isPerspectiveCamera&&(me.fov=2*Gr*Math.atan(1/me.projectionMatrix.elements[5]),me.zoom=1)})(q,V,ue)},this.getCamera=function(){return V},this.getFoveation=function(){if(m!==null||p!==null)return l},this.setFoveation=function(q){l=q,m!==null&&(m.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(q){return f[q]};let se=null,fe=new jf;fe.setAnimationLoop(function(q,ce){if(u=ce.getViewerPose(c||s),d=ce,u!==null){let de=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ue=!1;de.length!==V.cameras.length&&(V.cameras.length=0,ue=!0);for(let me=0;me<de.length;me++){let Pe=de[me],ze=null;if(p!==null)ze=p.getViewport(Pe);else{let re=h.getViewSubImage(m,Pe);ze=re.viewport,me===0&&(e.setRenderTargetTextures(S,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(S))}let ke=F[me];ke===void 0&&(ke=new Jt,ke.layers.enable(me),ke.viewport=new pt,F[me]=ke),ke.matrix.fromArray(Pe.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Pe.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(ze.x,ze.y,ze.width,ze.height),me===0&&(V.matrix.copy(ke.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ue===!0&&V.cameras.push(ke)}let Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let me=h.getDepthInformation(de[0]);me&&me.isValid&&me.texture&&g.init(me,r.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let me=0;me<de.length;me++){let Pe=de[me].camera;if(Pe){let ze=f[Pe];ze||(ze=new Zs,f[Pe]=ze);let ke=h.getCameraImage(Pe);ze.sourceTexture=ke}}}}for(let de=0;de<y.length;de++){let ue=_[de],Te=y[de];ue!==null&&Te!==void 0&&Te.update(ue,ce,c||s)}se&&se(q,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),d=null}),this.setAnimationLoop=function(q){se=q},this.dispose=function(){}}},H1=new Ue,$f=new Ve;function W1(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Yt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Yt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,r.envMapRotation.value.setFromMatrix4(H1.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply($f),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,rd(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?i(r,a):a.isMeshLambertMaterial?(i(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(i(r,a),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(i(r,a),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,u,h){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Yt&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,u){let h=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,a)):a.isPointsMaterial?(function(c,u,h,m){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*h,c.scale.value=.5*m,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function q1(n,e,t,i){let r={},a={};function s(h,m,p,d){if((function(v,g,f,b){let x=v.value,S=g+"_"+f;if(Array.isArray(x)){b[S]===void 0&&(b[S]=[]);let y=b[S],_=!1;for(let E=0;E<x.length;E++)l(x[E],y,E)===!0&&(_=!0);return _}return l(x,b,S)})(h,m,p,d)===!0){let v=h.__offset,g=h.value;if(Array.isArray(g)){let f=0;for(let b=0;b<g.length;b++){let x=g[b],S=c(x,!0);o(x,h.__data,f),f+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else o(g,h.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,h.__data)}}function o(h,m,p){typeof h=="number"||typeof h=="boolean"?m[p]=h:h.isMatrix3?(m[p]=h.elements[0],m[p+1]=h.elements[1],m[p+2]=h.elements[2],m[p+3]=0,m[p+4]=h.elements[3],m[p+5]=h.elements[4],m[p+6]=h.elements[5],m[p+7]=0,m[p+8]=h.elements[6],m[p+9]=h.elements[7],m[p+10]=h.elements[8],m[p+11]=0):ArrayBuffer.isView(h)?m.set(h.subarray(0,m.length-p),p):h.toArray(m,p)}function l(h,m,p){if(m[p]===void 0)return typeof h=="number"||typeof h=="boolean"?m[p]=h:ArrayBuffer.isView(h)?m[p]=h.slice():m[p]=h.clone(),!0;{let d=m[p];if(typeof h=="number"||typeof h=="boolean"){if(d!==h)return m[p]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(d.equals(h)===!1)return d.copy(h),!0}}return!1}function c(h,m){let p={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(p.boundary=4,p.storage=4):h.isVector2?(p.boundary=8,p.storage=8):h.isVector3||h.isColor?(p.boundary=16,p.storage=12):h.isVector4?(p.boundary=16,p.storage=16):h.isMatrix3?(p.boundary=16,p.storage=48):h.isMatrix4?(p.boundary=16,p.storage=64):h.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(p.boundary=16,p.storage=h.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",h),m===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function u(h){let m=h.target;m.removeEventListener("dispose",u),n.deleteBuffer(r[m.id]),delete r[m.id],delete a[m.id]}return{bind:function(h,m){let p=m.program;i.uniformBlockBinding(h,p,r[h.id])},update:function(h,m){let p=r[h.id];p===void 0&&((function(g){let f=g.uniforms,b=0,x=16;for(let y=0,_=f.length;y<_;y++){let E=Array.isArray(f[y])?f[y]:[f[y]];for(let C=0,D=E.length;C<D;C++){let R=E[C],H=Array.isArray(R.value)?R.value:[R.value],F=Array.isArray(f[y])||Array.isArray(R.value),V=b;for(let W=0,z=H.length;W<z;W++){let N=c(H[W],F),G=b%x,Z=G%N.boundary,se=G+Z;b+=Z,se!==0&&x-se<N.storage&&(b+=x-se),W===0&&(V=b),b+=N.storage}let U=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new U((b-V)/Float32Array.BYTES_PER_ELEMENT),R.__offset=V}}let S=b%x;S>0&&(b+=x-S),g.__size=b,g.__cache={}})(h),p=(function(g){let f=n.createBuffer(),b=g.__size,x=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,f),n.bufferData(n.UNIFORM_BUFFER,b,x),n.bindBuffer(n.UNIFORM_BUFFER,null),f})(h),r[h.id]=p,h.addEventListener("dispose",u));let d=m.program;i.updateUBOMapping(h,d);let v=e.render.frame;a[h.id]!==v&&((function(g){let f=r[g.id],b=g.uniforms,x=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,f);for(let S=0,y=b.length;S<y;S++){let _=b[S];if(Array.isArray(_))for(let E=0,C=_.length;E<C;E++)s(_[E],S,E,x);else s(_,S,0,x)}n.bindBuffer(n.UNIFORM_BUFFER,null)})(h),a[h.id]=v)},dispose:function(){for(let h in r)n.deleteBuffer(r[h]);r={},a={}}}}$f.set(-1,0,0,0,1,0,0,0,1);var X1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ln=null;function K1(){return Ln===null&&(Ln=new Yn(X1,16,16,ia,Zi),Ln.name="DFG_LUT",Ln.minFilter=Dt,Ln.magFilter=Dt,Ln.wrapS=Mr,Ln.wrapT=Mr,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}var xc=class{constructor(e={}){let{canvas:t=hf(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1,outputBufferType:p=Ei}=e,d;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=s;let v=p,g=new Set([ph,dh,hh]),f=new Set([Ei,Sr,_o,ta,ch,uh]),b=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},y=null,_=null,E=[],C=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,H=!1,F=null,V=null,U=null,W=null;this._outputColorSpace=ir;let z=0,N=0,G=null,Z=-1,se=null,fe=new pt,q=new pt,ce=null,de=new Ne(0),ue=0,Te=t.width,me=t.height,Pe=1,ze=null,ke=null,re=new pt(0,0,Te,me),oe=new pt(0,0,Te,me),L=!1,Y=new $n,T=new qs,M=!1,P=!1,j=new Ue,k=new A,K=new pt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},I=!1;function Q(){return G===null?Pe:1}let ve,ge,ne,Xe,pe,ye,ct,rt,be,Fe,Ye,yt,gt,St,wt,Ae,$e,Ze,Ct,jt,bt,Xt,Wi,O=i;function On(w,B){return t.getContext(w,B)}try{let w={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",va,!1),t.addEventListener("webglcontextrestored",_s,!1),t.addEventListener("webglcontextcreationerror",xs,!1),O===null){let B="webgl2";if(O=On(B,w),O===null)throw On(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}bs()}catch(w){throw t.removeEventListener("webglcontextlost",va,!1),t.removeEventListener("webglcontextrestored",_s,!1),t.removeEventListener("webglcontextcreationerror",xs,!1),Ge("WebGLRenderer: "+w.message),w}function bs(){ve=new sy(O),ve.init(),bt=new G1(O,ve),ge=new Zx(O,ve,e,bt),ne=new B1(O,ve),ge.reversedDepthBuffer&&m&&ne.buffers.depth.setReversed(!0),V=O.createFramebuffer(),U=O.createFramebuffer(),W=O.createFramebuffer(),Xe=new cy(O),pe=new E1,ye=new k1(O,ve,ne,pe,ge,bt,Xe),ct=new ay(R),rt=new mb(O),Xt=new Yx(O,rt),be=new oy(O,rt,Xe,Xt),Fe=new hy(O,be,rt,Xt,Xe),Ze=new uy(O,ge,ye),wt=new Qx(pe),Ye=new T1(R,ct,ve,ge,Xt,wt),yt=new W1(R,pe),gt=new A1,St=new D1(ve),$e=new Jx(R,ct,ne,Fe,d,l),Ae=new z1(R,Fe,ge),Wi=new q1(O,Xe,ge,ne),Ct=new $x(O,ve,Xe),jt=new ly(O,ve,Xe),Xe.programs=Ye.programs,R.capabilities=ge,R.extensions=ve,R.properties=pe,R.renderLists=gt,R.shadowMap=Ae,R.state=ne,R.info=Xe}v!==Ei&&(D=new py(v,t.width,t.height,o,r,a));let Nt=new yd(R,O);function va(w){w.preventDefault(),Bs("WebGLRenderer: Context Lost."),H=!0}function _s(){Bs("WebGLRenderer: Context Restored."),H=!1;let w=Xe.autoReset,B=Ae.enabled,J=Ae.autoUpdate,te=Ae.needsUpdate,$=Ae.type;bs(),Xe.autoReset=w,Ae.enabled=B,Ae.autoUpdate=J,Ae.needsUpdate=te,Ae.type=$}function xs(w){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function X(w){let B=w.target;B.removeEventListener("dispose",X),(function(J){(function(te){let $=pe.get(te).programs;$!==void 0&&($.forEach(function(_e){Ye.releaseProgram(_e)}),te.isShaderMaterial&&Ye.releaseShaderCache(te))})(J),pe.remove(J)})(B)}function le(w,B,J,te){F!==null&&w.isNodeMaterial&&F.setObject(te,w),M===!0&&wt.setState(w,J,!1),w.transparent===!0&&w.side===kt&&w.forceSinglePass===!1?(w.side=Yt,w.needsUpdate=!0,ci(w,B,te),w.side=Rn,w.needsUpdate=!0,ci(w,B,te),w.side=kt):ci(w,B,te)}this.xr=Nt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=ve.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ve.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(w){w!==void 0&&(Pe=w,this.setSize(Te,me,!1))},this.getSize=function(w){return w.set(Te,me)},this.setSize=function(w,B,J=!0){Nt.isPresenting?Ie("WebGLRenderer: Can't change size while VR device is presenting."):(Te=w,me=B,t.width=Math.floor(w*Pe),t.height=Math.floor(B*Pe),J===!0&&(t.style.width=w+"px",t.style.height=B+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,B))},this.getDrawingBufferSize=function(w){return w.set(Te*Pe,me*Pe).floor()},this.setDrawingBufferSize=function(w,B,J){Te=w,me=B,Pe=J,t.width=Math.floor(w*J),t.height=Math.floor(B*J),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(v!==Ei){if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])}else Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(w){return w.copy(fe)},this.getViewport=function(w){return w.copy(re)},this.setViewport=function(w,B,J,te){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,B,J,te),ne.viewport(fe.copy(re).multiplyScalar(Q()).round())},this.getScissor=function(w){return w.copy(oe)},this.setScissor=function(w,B,J,te){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,B,J,te),ne.scissor(q.copy(oe).multiplyScalar(Q()).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(w){ne.setScissorTest(L=w)},this.setOpaqueSort=function(w){ze=w},this.setTransparentSort=function(w){ke=w},this.getClearColor=function(w){return w.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,J=!0){let te=0;if(w){let $=!1;if(G!==null){let _e=G.texture.format;$=g.has(_e)}if($){let _e=G.texture.type,Se=f.has(_e),we=$e.getClearColor(),Ce=$e.getClearAlpha(),Be=we.r,ht=we.g,vt=we.b;Se?(b[0]=Be,b[1]=ht,b[2]=vt,b[3]=Ce,O.clearBufferuiv(O.COLOR,0,b)):(x[0]=Be,x[1]=ht,x[2]=vt,x[3]=Ce,O.clearBufferiv(O.COLOR,0,x))}else te|=O.COLOR_BUFFER_BIT}B&&(te|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(te|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&O.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",va,!1),t.removeEventListener("webglcontextrestored",_s,!1),t.removeEventListener("webglcontextcreationerror",xs,!1),$e.dispose(),gt.dispose(),St.dispose(),ye.dispose(),pe.dispose(),ct.dispose(),Fe.dispose(),be.dispose(),Xt.dispose(),Wi.dispose(),Ye.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Ee),Nt.removeEventListener("sessionend",De),Re.stop()},this.renderBufferDirect=function(w,B,J,te,$,_e){B===null&&(B=ee);let Se=$.isMesh&&$.matrixWorld.determinantAffine()<0,we=(function(lt,Pt,oi,We,Ke){Pt.isScene!==!0&&(Pt=ee),ye.resetTextureUnits();let an=Pt.fog,eu=We.isMeshStandardMaterial||We.isMeshLambertMaterial||We.isMeshPhongMaterial?Pt.environment:null,ys=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:it.workingColorSpace,Ms=We.isMeshStandardMaterial||We.isMeshLambertMaterial&&!We.envMap||We.isMeshPhongMaterial&&!We.envMap,_n=ct.get(We.envMap||eu,Ms),ba=We.vertexColors===!0&&!!oi.attributes.color&&oi.attributes.color.itemSize===4,zn=!!oi.attributes.tangent&&(!!We.normalMap||We.anisotropy>0),tu=!!oi.morphAttributes.position,_a=!!oi.morphAttributes.normal,D0=!!oi.morphAttributes.color,iu=Cn;We.toneMapped&&(G!==null&&G.isXRRenderTarget!==!0||(iu=R.toneMapping));let Dp=oi.morphAttributes.position||oi.morphAttributes.normal||oi.morphAttributes.color,N0=Dp!==void 0?Dp.length:0,Qe=pe.get(We),Bn=_.state.lights;if(M===!0&&(P===!0||lt!==se)){let At=lt===se&&We.id===Z;wt.setState(We,lt,At)}let sn=!1,nu=!1;We.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Bn.state.version||Ke.isBatchedMesh&&Qe.batching===!1?sn=!0:Ke.isBatchedMesh||Qe.batching!==!0?Ke.isBatchedMesh&&Qe.batchingColor===!0&&Ke._colorsTexture===null||Ke.isBatchedMesh&&Qe.batchingColor===!1&&Ke._colorsTexture!==null||Ke.isInstancedMesh&&Qe.instancing===!1?sn=!0:Ke.isInstancedMesh||Qe.instancing!==!0?Ke.isSkinnedMesh&&Qe.skinning===!1?sn=!0:Ke.isSkinnedMesh||Qe.skinning!==!0?Ke.isInstancedMesh&&Qe.instancingColor===!0&&Ke.instanceColor===null||Ke.isInstancedMesh&&Qe.instancingColor===!1&&Ke.instanceColor!==null||Ke.isInstancedMesh&&Qe.instancingMorph===!0&&Ke.morphTexture===null||Ke.isInstancedMesh&&Qe.instancingMorph===!1&&Ke.morphTexture!==null||Qe.envMap!==_n||We.fog===!0&&Qe.fog!==an?sn=!0:Qe.numClippingPlanes===void 0||Qe.numClippingPlanes===wt.numPlanes&&Qe.numIntersection===wt.numIntersection?Qe.vertexAlphas!==ba||Qe.vertexTangents!==zn||Qe.morphTargets!==tu||Qe.morphNormals!==_a||Qe.morphColors!==D0||Qe.morphTargetsCount!==N0||Qe.numLightProbeGrids!==si(_.state.lightProbeGridArray)?sn=!0:Qe.outputColorSpace===ys&&Qe.toneMapping===iu||(nu=!0):sn=!0:sn=!0:sn=!0:sn=!0:(sn=!0,Qe.__version=We.version);let ur=Qe.currentProgram;sn!==!0&&nu!==!0||(ur=nu===!0?(function(At,Ji,on,Ts,Fp){let Fr=pe.get(At),Up=Fr.currentProgram.id+","+Ts+","+Fp,Es=Fr.programVariants.get(Up);return Es===void 0?(Es=ci(At,Ji,on),Fr.programVariants.set(Up,Es)):(Fr.currentProgram=Es,Fr.uniformsList=null,Fr.outputColorSpace=Ts,Fr.toneMapping=Fp),Es})(We,Pt,Ke,ys,iu):ci(We,Pt,Ke),F&&We.isNodeMaterial&&F.onUpdateProgram(We,ur,Qe));let Np=!1,Ss=!1,ru=!1,Lt=ur.getUniforms(),Xi=Qe.uniforms;if(ne.useProgram(ur.program)&&(Np=!0,Ss=!0,ru=!0),We.id!==Z&&(Z=We.id,Ss=!0),Np||se!==lt){ne.buffers.depth.getReversed()&&lt.reversedDepth!==!0&&(lt._reversedDepth=!0,lt.updateProjectionMatrix()),Lt.setValue(O,"projectionMatrix",lt.projectionMatrix),Lt.setValue(O,"viewMatrix",lt.matrixWorldInverse);let At=Lt.map.cameraPosition;At!==void 0&&At.setValue(O,k.setFromMatrixPosition(lt.matrixWorld)),ge.logarithmicDepthBuffer&&Lt.setValue(O,"logDepthBufFC",2/(Math.log(lt.far+1)/Math.LN2)),(We.isMeshPhongMaterial||We.isMeshToonMaterial||We.isMeshLambertMaterial||We.isMeshBasicMaterial||We.isMeshStandardMaterial||We.isShaderMaterial)&&Lt.setValue(O,"isOrthographic",lt.isOrthographicCamera===!0),se!==lt&&(se=lt,Ss=!0,ru=!0)}if(Qe.needsLights&&(Bn.state.sunShadowMap.length>0&&Lt.setValue(O,"sunShadowMap",Bn.state.sunShadowMap,ye),Bn.state.directionalShadowMap.length>0&&Lt.setValue(O,"directionalShadowMap",Bn.state.directionalShadowMap,ye),Bn.state.spotShadowMap.length>0&&Lt.setValue(O,"spotShadowMap",Bn.state.spotShadowMap,ye),Bn.state.pointShadowMap.length>0&&Lt.setValue(O,"pointShadowMap",Bn.state.pointShadowMap,ye)),Ke.isSkinnedMesh){Lt.setOptional(O,Ke,"bindMatrix"),Lt.setOptional(O,Ke,"bindMatrixInverse");let At=Ke.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),Lt.setValue(O,"boneTexture",At.boneTexture,ye))}Ke.isBatchedMesh&&(Lt.setOptional(O,Ke,"batchingTexture"),Lt.setValue(O,"batchingTexture",Ke._matricesTexture,ye),Lt.setOptional(O,Ke,"batchingIdTexture"),Lt.setValue(O,"batchingIdTexture",Ke._indirectTexture,ye),Lt.setOptional(O,Ke,"batchingColorTexture"),Ke._colorsTexture!==null&&Lt.setValue(O,"batchingColorTexture",Ke._colorsTexture,ye));let au=oi.morphAttributes;if(au.position===void 0&&au.normal===void 0&&au.color===void 0||Ze.update(Ke,oi,ur),(Ss||Qe.receiveShadow!==Ke.receiveShadow)&&(Qe.receiveShadow=Ke.receiveShadow,Lt.setValue(O,"receiveShadow",Ke.receiveShadow)),(We.isMeshStandardMaterial||We.isMeshLambertMaterial||We.isMeshPhongMaterial)&&We.envMap===null&&Pt.environment!==null&&(Xi.envMapIntensity.value=Pt.environmentIntensity),Xi.dfgLUT!==void 0&&(Xi.dfgLUT.value=K1()),Ss){if(Lt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Qe.needsLights&&(Ui=ru,(Ki=Xi).ambientLightColor.needsUpdate=Ui,Ki.lightProbe.needsUpdate=Ui,Ki.sunLights.needsUpdate=Ui,Ki.sunLightShadows.needsUpdate=Ui,Ki.directionalLights.needsUpdate=Ui,Ki.directionalLightShadows.needsUpdate=Ui,Ki.pointLights.needsUpdate=Ui,Ki.pointLightShadows.needsUpdate=Ui,Ki.spotLights.needsUpdate=Ui,Ki.spotLightShadows.needsUpdate=Ui,Ki.rectAreaLights.needsUpdate=Ui,Ki.hemisphereLights.needsUpdate=Ui),an&&We.fog===!0&&yt.refreshFogUniforms(Xi,an),yt.refreshMaterialUniforms(Xi,We,Pe,me,_.state.transmissionRenderTarget[lt.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let At=S,Ji=0;for(let on of _.state.lightProbeGridArray)on.texture!==null&&(At.textures[Ji]=on.texture,At.min[Ji]=on.boundingBox.min,At.max[Ji]=on.boundingBox.max,At.resolution[Ji]=on.resolution,Ji++);for(let on in At)At[on].length=Ji;Xi.probesSH.value=At.textures,Xi.probesMin.value=At.min,Xi.probesMax.value=At.max,Xi.probesResolution.value=At.resolution}ns.upload(O,rn(Qe),Xi,ye)}var Ki,Ui;if(We.isShaderMaterial&&We.uniformsNeedUpdate===!0&&(ns.upload(O,rn(Qe),Xi,ye),We.uniformsNeedUpdate=!1),We.isSpriteMaterial&&Lt.setValue(O,"center",Ke.center),Lt.setValue(O,"modelViewMatrix",Ke.modelViewMatrix),Lt.setValue(O,"normalMatrix",Ke.normalMatrix),Lt.setValue(O,"modelMatrix",Ke.matrixWorld),We.uniformsGroups!==void 0){let At=We.uniformsGroups;for(let Ji=0,on=At.length;Ji<on;Ji++){let Ts=At[Ji];Wi.update(Ts,ur),Wi.bind(Ts,ur)}}return ur})(w,B,J,te,$);ne.setMaterial(te,Se);let Ce=J.index,Be=1;if(te.wireframe===!0){if(Ce=be.getWireframeAttribute(J),Ce===void 0)return;Be=2}let ht=J.drawRange,vt=J.attributes.position,Le=ht.start*Be,ot=(ht.start+ht.count)*Be;_e!==null&&(Le=Math.max(Le,_e.start*Be),ot=Math.min(ot,(_e.start+_e.count)*Be)),Ce!==null?(Le=Math.max(Le,0),ot=Math.min(ot,Ce.count)):vt!=null&&(Le=Math.max(Le,0),ot=Math.min(ot,vt.count));let ri=ot-Le;if(ri<0||ri===1/0)return;let Ut;Xt.setup($,te,we,J,Ce);let Ot=Ct;if(Ce!==null&&(Ut=rt.get(Ce),Ot=jt,Ot.setIndex(Ut)),$.isMesh)te.wireframe===!0?(ne.setLineWidth(te.wireframeLinewidth*Q()),Ot.setMode(O.LINES)):Ot.setMode(O.TRIANGLES);else if($.isLine){let lt=te.linewidth;lt===void 0&&(lt=1),ne.setLineWidth(lt*Q()),$.isLineSegments?Ot.setMode(O.LINES):$.isLineLoop?Ot.setMode(O.LINE_LOOP):Ot.setMode(O.LINE_STRIP)}else $.isPoints?Ot.setMode(O.POINTS):$.isSprite&&Ot.setMode(O.TRIANGLES);if($.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Ot.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let lt=$._multiDrawStarts,Pt=$._multiDrawCounts,oi=$._multiDrawCount,We=Ce?rt.get(Ce).bytesPerElement:1,Ke=pe.get(te).currentProgram.getUniforms();for(let an=0;an<oi;an++)Ke.setValue(O,"_gl_DrawID",an),Ot.render(lt[an]/We,Pt[an])}else if($.isInstancedMesh)Ot.renderInstances(Le,ri,$.count);else if(J.isInstancedBufferGeometry){let lt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pt=Math.min(J.instanceCount,lt);Ot.renderInstances(Le,ri,Pt)}else Ot.render(Le,ri)},this.compile=function(w,B,J=null){J===null&&(J=w),F!==null&&F.renderStart(w,B,J),_=St.get(J),_.init(B),C.push(_),J.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),w!==J&&w.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),_.setupLights(),F!==null&&F.updateLights(_.state.lightsArray),P=this.localClippingEnabled,M=wt.init(this.clippingPlanes,P),M===!0&&wt.setGlobalState(this.clippingPlanes,B),F!==null&&Ae.render(_.state.shadowsArray,J,B);let te=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let _e=$.material;if(_e)if(Array.isArray(_e))for(let Se=0;Se<_e.length;Se++){let we=_e[Se];le(we,J,B,$),te.add(we)}else le(_e,J,B,$),te.add(_e)}),_=C.pop(),F!==null&&F.renderEnd(),te},this.compileAsync=function(w,B,J=null){let te=this.compile(w,B,J);return new Promise($=>{function _e(){te.forEach(function(Se){let we=pe.get(Se).currentProgram;(we===void 0||we.isReady())&&te.delete(Se)}),te.size!==0?setTimeout(_e,10):$(w)}ve.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let he=null;function Ee(){Re.stop()}function De(){Re.start()}let Re=new jf;function He(w,B,J,te){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)_.pushLight(w),w.castShadow&&_.pushShadow(w);else if(w.isSprite){let _e=B.isArrayCamera?T:Y;if(!w.frustumCulled||w.intersectsFrustum(_e)){te&&K.setFromMatrixPosition(w.matrixWorld).applyMatrix4(j);let Se=Fe.update(w),we=w.material;we.visible&&y.push(w,Se,we,J,K.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let _e=B.isArrayCamera?T:Y;if(!w.frustumCulled||w.intersectsFrustum(_e)){let Se=Fe.update(w),we=w.material;if(te&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),K.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),K.copy(Se.boundingSphere.center)),K.applyMatrix4(w.matrixWorld).applyMatrix4(j)),Array.isArray(we)){let Ce=Se.groups;for(let Be=0,ht=Ce.length;Be<ht;Be++){let vt=Ce[Be],Le=we[vt.materialIndex];Le&&Le.visible&&y.push(w,Se,Le,J,K.z,vt,B)}}else we.visible&&y.push(w,Se,we,J,K.z,null,B)}}}let $=w.children;for(let _e=0,Se=$.length;_e<Se;_e++)He($[_e],B,J,te)}function at(w,B,J,te){let{opaque:$,transmissive:_e,transparent:Se}=w;_.setupLightsView(J),M===!0&&wt.setGlobalState(R.clippingPlanes,J),te&&ne.viewport(fe.copy(te)),$.length>0&&qi($,B,J),_e.length>0&&qi(_e,B,J),Se.length>0&&qi(Se,B,J),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function nn(w,B,J,te){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[te.id]===void 0){let vt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[te.id]=new yi(1,1,{generateMipmaps:!0,type:vt?Zi:Ei,minFilter:Gi,samples:Math.max(4,ge.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let $=_.state.transmissionRenderTarget[te.id],_e=te.viewport||fe;$.setSize(_e.z*R.transmissionResolutionScale,_e.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),we=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget($),R.getClearColor(de),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),I&&$e.render(J);let Be=R.toneMapping;R.toneMapping=Cn;let ht=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),_.setupLightsView(te),M===!0&&wt.setGlobalState(R.clippingPlanes,te),qi(w,J,te),ye.updateMultisampleRenderTarget($),ye.updateRenderTargetMipmap($),ve.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Le=0,ot=B.length;Le<ot;Le++){let ri=B[Le],{object:Ut,geometry:Ot,material:lt,group:Pt}=ri;if(lt.side===kt&&Ut.layers.test(te.layers)){let oi=lt.side;lt.side=Yt,lt.needsUpdate=!0,Ft(Ut,J,te,Ot,lt,Pt),lt.side=oi,lt.needsUpdate=!0,vt=!0}}vt===!0&&(ye.updateMultisampleRenderTarget($),ye.updateRenderTargetMipmap($))}R.setRenderTarget(Se,we,Ce),R.setClearColor(de,ue),ht!==void 0&&(te.viewport=ht),R.toneMapping=Be}function qi(w,B,J){let te=B.isScene===!0?B.overrideMaterial:null;for(let $=0,_e=w.length;$<_e;$++){let Se=w[$],{object:we,geometry:Ce,group:Be}=Se,ht=Se.material;ht.allowOverride===!0&&te!==null&&(ht=te),we.layers.test(J.layers)&&Ft(we,B,J,Ce,ht,Be)}}function Ft(w,B,J,te,$,_e){F!==null&&$.isNodeMaterial&&F.setObject(w,$),w.onBeforeRender(R,B,J,te,$,_e),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(R,B,J,te,w,_e),$.transparent===!0&&$.side===kt&&$.forceSinglePass===!1?($.side=Yt,$.needsUpdate=!0,R.renderBufferDirect(J,B,te,$,w,_e),$.side=Rn,$.needsUpdate=!0,R.renderBufferDirect(J,B,te,$,w,_e),$.side=kt):R.renderBufferDirect(J,B,te,$,w,_e),w.onAfterRender(R,B,J,te,$,_e)}function si(w){let B=0;for(let J of w)J.texture!==null&&B++;return B}function ci(w,B,J){B.isScene!==!0&&(B=ee);let te=pe.get(w),$=_.state.lights,_e=_.state.shadowsArray,Se=$.state.version,we=Ye.getParameters(w,$.state,_e,B,J,_.state.lightProbeGridArray),Ce=Ye.getProgramCacheKey(we),Be=te.programs;te.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,te.fog=B.fog;let ht=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;te.envMap=ct.get(w.envMap||te.environment,ht),te.envMapRotation=te.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Be===void 0&&(w.addEventListener("dispose",X),Be=new Map,te.programs=Be,te.programVariants=new Map);let vt=Be.get(Ce);if(vt!==void 0){if(te.currentProgram===vt&&te.lightsStateVersion===Se)return Nr(w,we),vt}else we.uniforms=Ye.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,J,we),w.onBeforeCompile(we,R),vt=Ye.acquireProgram(we,Ce),Be.set(Ce,vt),te.uniforms=we.uniforms;let Le=te.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(Le.clippingPlanes=wt.uniform),Nr(w,we),te.needsLights=(function(ot){return ot.isMeshLambertMaterial||ot.isMeshToonMaterial||ot.isMeshPhongMaterial||ot.isMeshStandardMaterial||ot.isShadowMaterial||ot.isShaderMaterial&&ot.lights===!0})(w),te.lightsStateVersion=Se,te.needsLights&&(Le.ambientLightColor.value=$.state.ambient,Le.lightProbe.value=$.state.probe,Le.sunLights.value=$.state.sun,Le.sunLightShadows.value=$.state.sunShadow,Le.directionalLights.value=$.state.directional,Le.directionalLightShadows.value=$.state.directionalShadow,Le.spotLights.value=$.state.spot,Le.spotLightShadows.value=$.state.spotShadow,Le.rectAreaLights.value=$.state.rectArea,Le.ltc_1.value=$.state.rectAreaLTC1,Le.ltc_2.value=$.state.rectAreaLTC2,Le.pointLights.value=$.state.point,Le.pointLightShadows.value=$.state.pointShadow,Le.hemisphereLights.value=$.state.hemi,Le.sunShadowMatrix.value=$.state.sunShadowMatrix,Le.sunShadowCascade.value=$.state.sunShadowCascade,Le.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Le.spotLightMatrix.value=$.state.spotLightMatrix,Le.spotLightMap.value=$.state.spotLightMap,Le.pointShadowMatrix.value=$.state.pointShadowMatrix),te.numLightProbeGrids=si(_.state.lightProbeGridArray),te.currentProgram=vt,te.uniformsList=null,vt}function rn(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=ns.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Nr(w,B){let J=pe.get(w);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function ko(w){let B=pe.get(w);return B.__readFormat===w.format&&B.__readType===w.type||(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=ge.textureFormatReadable(w.format),B.__typeReadable=ge.textureTypeReadable(w.type)),B}Re.setAnimationLoop(function(w){he&&he(w)}),typeof self<"u"&&Re.setContext(self),this.setAnimationLoop=function(w){he=w,Nt.setAnimationLoop(w),w===null?Re.stop():Re.start()},Nt.addEventListener("sessionstart",Ee),Nt.addEventListener("sessionend",De),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0)return void Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(H===!0)return;F!==null&&F.renderStart(w,B);let J=Nt.enabled===!0&&Nt.isPresenting===!0,te=D!==null&&(G===null||J)&&D.begin(R,G);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Nt.enabled!==!0||Nt.isPresenting!==!0||D!==null&&D.isCompositing()!==!1||(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(B),B=Nt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,B,G),_=St.get(w,C.length),_.init(B),_.state.textureUnits=ye.getTextureUnits(),C.push(_),j.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?T.setFromArrayCamera(B):Y.setFromProjectionMatrix(j,Zh,B.reversedDepth),P=this.localClippingEnabled,M=wt.init(this.clippingPlanes,P),y=gt.get(w,E.length),y.init(),E.push(y),this.info.render.frame++,Nt.enabled===!0&&Nt.isPresenting===!0){let _e=R.xr.getDepthSensingMesh();_e!==null&&He(_e,B,-1/0,R.sortObjects)}He(w,B,0,R.sortObjects),y.finish(),F!==null&&F.updateLights(_.state.lightsArray),R.sortObjects===!0&&y.sort(ze,ke),I=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,I&&$e.addToRenderList(y,w),this.info.autoReset===!0&&this.info.reset(),M===!0&&wt.beginShadows();let $=_.state.shadowsArray;if(Ae.render($,w,B),M===!0&&wt.endShadows(),(te&&D.hasRenderPass())===!1){let _e=y.opaque,Se=y.transmissive;if(_.setupLights(),B.isArrayCamera){let we=B.cameras;if(Se.length>0)for(let Ce=0,Be=we.length;Ce<Be;Ce++)nn(_e,Se,w,we[Ce]);I&&$e.render(w);for(let Ce=0,Be=we.length;Ce<Be;Ce++){let ht=we[Ce];at(y,w,ht,ht.viewport)}}else Se.length>0&&nn(_e,Se,w,B),I&&$e.render(w),at(y,w,B)}G!==null&&N===0&&(ye.updateMultisampleRenderTarget(G),ye.updateRenderTargetMipmap(G)),te&&D.end(R),w.isScene===!0&&w.onAfterRender(R,w,B),Xt.resetDefaultState(),Z=-1,se=null,C.pop(),C.length>0?(_=C[C.length-1],ye.setTextureUnits(_.state.textureUnits),M===!0&&wt.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,E.pop(),y=E.length>0?E[E.length-1]:null,F!==null&&F.renderEnd()},this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,B,J){let te=pe.get(w);te.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),pe.get(w.texture).__webglTexture=B,pe.get(w.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:J,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let J=pe.get(w);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,J=0){G=w,z=B,N=J;let te=null,$=!1,_e=!1;if(w){let Se=pe.get(w);if(Se.__useDefaultFramebuffer!==void 0)return ne.bindFramebuffer(O.FRAMEBUFFER,Se.__webglFramebuffer),fe.copy(w.viewport),q.copy(w.scissor),ce=w.scissorTest,ne.viewport(fe),ne.scissor(q),ne.setScissorTest(ce),void(Z=-1);if(Se.__webglFramebuffer===void 0)ye.setupRenderTarget(w);else if(Se.__hasExternalTextures)ye.rebindTextures(w,pe.get(w.texture).__webglTexture,pe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Be=w.depthTexture;if(Se.__boundDepthTexture!==Be){if(Be!==null&&pe.has(Be)&&(w.width!==Be.image.width||w.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(w)}}let we=w.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(_e=!0);let Ce=pe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(te=Array.isArray(Ce[B])?Ce[B][J]:Ce[B],$=!0):te=w.samples>0&&ye.useMultisampledRTT(w)===!1?pe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ce)?Ce[J]:Ce,fe.copy(w.viewport),q.copy(w.scissor),ce=w.scissorTest}else fe.copy(re).multiplyScalar(Pe).floor(),q.copy(oe).multiplyScalar(Pe).floor(),ce=L;if(J!==0&&(te=V),ne.bindFramebuffer(O.FRAMEBUFFER,te)&&ne.drawBuffers(w,te),ne.viewport(fe),ne.scissor(q),ne.setScissorTest(ce),$){let Se=pe.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se.__webglTexture,J)}else if(_e){let Se=B;for(let we=0;we<w.textures.length;we++){let Ce=pe.get(w.textures[we]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+we,Ce.__webglTexture,J,Se)}}else if(w!==null&&J!==0){let Se=pe.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Se.__webglTexture,J)}Z=-1},this.readRenderTargetPixels=function(w,B,J,te,$,_e,Se,we=0){if(!w||!w.isWebGLRenderTarget)return void Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){ne.bindFramebuffer(O.FRAMEBUFFER,Ce);try{let Be=w.textures[we],ht=Be.format,vt=Be.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+we);let Le=ko(Be);if(Le.__formatReadable===!1)return void Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)return void Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");B>=0&&B<=w.width-te&&J>=0&&J<=w.height-$&&O.readPixels(B,J,te,$,bt.convert(ht),bt.convert(vt),_e)}finally{let Be=G!==null?pe.get(G).__webglFramebuffer:null;ne.bindFramebuffer(O.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(w,B,J,te,$,_e,Se,we=0){if(!w||!w.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){if(B>=0&&B<=w.width-te&&J>=0&&J<=w.height-$){ne.bindFramebuffer(O.FRAMEBUFFER,Ce);let Be=w.textures[we],ht=Be.format,vt=Be.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+we);let Le=ko(Be);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ot),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),O.readPixels(B,J,te,$,bt.convert(ht),bt.convert(vt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let ri=G!==null?pe.get(G).__webglFramebuffer:null;ne.bindFramebuffer(O.FRAMEBUFFER,ri);let Ut=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await pf(O,Ut,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ot),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ot),O.deleteSync(Ut),_e}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,J=0){let te=Math.pow(2,-J),$=Math.floor(w.image.width*te),_e=Math.floor(w.image.height*te),Se=B!==null?B.x:0,we=B!==null?B.y:0;ye.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Se,we,$,_e),ne.unbindTexture()},this.copyTextureToTexture=function(w,B,J=null,te=null,$=0,_e=0){let Se,we,Ce,Be,ht,vt,Le,ot,ri,Ut=w.isCompressedTexture?w.mipmaps[_e]:w.image;if(J!==null)Se=J.max.x-J.min.x,we=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,Be=J.min.x,ht=J.min.y,vt=J.isBox3?J.min.z:0;else{let _n=Math.pow(2,-$);Se=Math.floor(Ut.width*_n),we=Math.floor(Ut.height*_n),Ce=w.isDataArrayTexture?Ut.depth:w.isData3DTexture?Math.floor(Ut.depth*_n):1,Be=0,ht=0,vt=0}te!==null?(Le=te.x,ot=te.y,ri=te.z):(Le=0,ot=0,ri=0);let Ot=bt.convert(B.format),lt=bt.convert(B.type),Pt;B.isData3DTexture?(ye.setTexture3D(B,0),Pt=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ye.setTexture2DArray(B,0),Pt=O.TEXTURE_2D_ARRAY):(ye.setTexture2D(B,0),Pt=O.TEXTURE_2D),ne.activeTexture(O.TEXTURE0),ne.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),ne.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ne.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let oi=ne.getParameter(O.UNPACK_ROW_LENGTH),We=ne.getParameter(O.UNPACK_IMAGE_HEIGHT),Ke=ne.getParameter(O.UNPACK_SKIP_PIXELS),an=ne.getParameter(O.UNPACK_SKIP_ROWS),eu=ne.getParameter(O.UNPACK_SKIP_IMAGES);ne.pixelStorei(O.UNPACK_ROW_LENGTH,Ut.width),ne.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ut.height),ne.pixelStorei(O.UNPACK_SKIP_PIXELS,Be),ne.pixelStorei(O.UNPACK_SKIP_ROWS,ht),ne.pixelStorei(O.UNPACK_SKIP_IMAGES,vt);let ys=w.isDataArrayTexture||w.isData3DTexture,Ms=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let _n=pe.get(w),ba=pe.get(B),zn=pe.get(_n.__renderTarget),tu=pe.get(ba.__renderTarget);ne.bindFramebuffer(O.READ_FRAMEBUFFER,zn.__webglFramebuffer),ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,tu.__webglFramebuffer);for(let _a=0;_a<Ce;_a++)ys&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pe.get(w).__webglTexture,$,vt+_a),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pe.get(B).__webglTexture,_e,ri+_a)),O.blitFramebuffer(Be,ht,Be+Se,ht+we,Le,ot,Le+Se,ot+we,O.DEPTH_BUFFER_BIT,O.NEAREST);ne.bindFramebuffer(O.READ_FRAMEBUFFER,null),ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||pe.has(w)){let _n=pe.get(w),ba=pe.get(B);ne.bindFramebuffer(O.READ_FRAMEBUFFER,U),ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,W);for(let zn=0;zn<Ce;zn++)ys?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_n.__webglTexture,$,vt+zn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_n.__webglTexture,$),Ms?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ba.__webglTexture,_e,ri+zn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ba.__webglTexture,_e),$!==0?O.blitFramebuffer(Be,ht,Be+Se,ht+we,Le,ot,Le+Se,ot+we,O.COLOR_BUFFER_BIT,O.NEAREST):Ms?O.copyTexSubImage3D(Pt,_e,Le,ot,ri+zn,Be,ht,Se,we):O.copyTexSubImage2D(Pt,_e,Le,ot,Be,ht,Se,we);ne.bindFramebuffer(O.READ_FRAMEBUFFER,null),ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ms?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Pt,_e,Le,ot,ri,Se,we,Ce,Ot,lt,Ut.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Pt,_e,Le,ot,ri,Se,we,Ce,Ot,Ut.data):O.texSubImage3D(Pt,_e,Le,ot,ri,Se,we,Ce,Ot,lt,Ut):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_e,Le,ot,Se,we,Ot,lt,Ut.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_e,Le,ot,Ut.width,Ut.height,Ot,Ut.data):O.texSubImage2D(O.TEXTURE_2D,_e,Le,ot,Se,we,Ot,lt,Ut);ne.pixelStorei(O.UNPACK_ROW_LENGTH,oi),ne.pixelStorei(O.UNPACK_IMAGE_HEIGHT,We),ne.pixelStorei(O.UNPACK_SKIP_PIXELS,Ke),ne.pixelStorei(O.UNPACK_SKIP_ROWS,an),ne.pixelStorei(O.UNPACK_SKIP_IMAGES,eu),_e===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Pt),ne.unbindTexture()},this.initRenderTarget=function(w){pe.get(w).__webglFramebuffer===void 0&&ye.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ye.setTextureCube(w,0):w.isData3DTexture?ye.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ye.setTexture2DArray(w,0):ye.setTexture2D(w,0),ne.unbindTexture()},this.resetState=function(){z=0,N=0,G=null,ne.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var Sd="codice-ajustes",Sc=(...n)=>e=>n.includes(e),Tc=n=>typeof n=="boolean",gn={estiloMano:{grupo:"mano",omision:"holograma",valida:Sc("suave","cristal","holograma"),texto:"suave | cristal | holograma"},vibracion:{grupo:"sonido",omision:!0,valida:Tc,texto:"true | false · vibración corta del cel al tocar, encajar y topar"},volumen:{grupo:"sonido",omision:.6,valida:n=>typeof n=="number"&&n>=0&&n<=1,texto:"número de 0 a 1"},sonidosVetados:{grupo:"sonido",avanzado:!0,omision:[],valida:n=>Array.isArray(n)&&n.length<=200&&n.every(e=>typeof e=="string"&&/^[a-z0-9~][a-z0-9/_.~-]{0,119}$/i.test(e)),texto:"lista (hasta 200) de archivos de sonido, desde interactivos/ y sin .mp3"},calidad:{grupo:"vista",avanzado:!0,omision:"auto",valida:Sc("auto","ligera","media","alta","deluxe"),texto:"auto | ligera | media | alta | deluxe · «Forzar calidad» (solo en Avanzadas, regla del 9 dic). deluxe (23 dic): lo guarda el selector de las piezas con Tlahcuilo; en las demás vale como alta"},ciudad:{grupo:"lugar",omision:null,valida:n=>n===null||typeof n=="string"&&/^[a-z0-9-]{1,60}$/.test(n),texto:"null o el id de un lugar de la tabla de lugares del motor de física (solo se recuerda en el aparato)"},altitud:{grupo:"lugar",omision:null,valida:n=>n===null||typeof n=="number"&&n>=-100&&n<=5e3,texto:"null (la de la ciudad) o metros de −100 a 5000 escritos a mano"},letraGrande:{grupo:"vista",omision:!1,valida:Tc,texto:"true | false"},altoContraste:{grupo:"vista",omision:!1,valida:Tc,texto:"true | false"},colores:{grupo:"vista",omision:"normal",valida:Sc("normal","rojo-verde","azul-amarillo"),texto:"normal | rojo-verde | azul-amarillo (qué colores se confunden; los que son contenido, como el pH o la flama, no cambian)"},reducirMovimiento:{grupo:"vista",omision:"auto",valida:Sc("auto","si","no"),texto:"auto (el del sistema) | si | no"},modoClase:{grupo:"clase",omision:!1,valida:Tc,texto:"true | false · «Modo clase / Preparar para proyector»: entre otras cosas quita la mano"}},Ec={volumen:"codice-volumen",estiloMano:"cv-manos-estilo"},Zf=()=>{try{return typeof localStorage<"u"?localStorage:null}catch{return null}},ra=n=>Array.isArray(n)?n.slice():n,Qf=(n,e)=>JSON.stringify(n)===JSON.stringify(e);function eg(){let n={},e={},t=Zf();try{e=JSON.parse(t?.getItem(Sd)||"{}")||{}}catch{e={}}for(let[i,r]of Object.entries(gn)){let a=e[i];if(i==="modoClase"&&a===void 0&&e.proyector!==void 0&&(a=e.proyector),(a===void 0||!r.valida(a))&&Ec[i]&&t)try{let s=t.getItem(Ec[i]);s!==null&&(a=i==="volumen"?parseFloat(s):s)}catch{}n[i]=a!==void 0&&r.valida(a)?ra(a):ra(r.omision)}return n}var wi=eg(),Md=new Set;function J1(){let n=Zf();if(n)try{n.setItem(Sd,JSON.stringify({v:1,...wi})),n.setItem(Ec.volumen,String(wi.volumen)),n.setItem(Ec.estiloMano,wi.estiloMano)}catch{}}function tg(n,e){for(let t of n)for(let i of Md)if(!i.clave||i.clave===t.clave)try{i.fn({...t,de:e})}catch(r){console.error("ajustes: un oyente falló",r)}}function vn(n){if(!gn[n])throw new Error(`ajustes: no existe «${n}». Hay: ${Object.keys(gn).join(", ")}`);return ra(wi[n])}function Er(n){let e=[];for(let[t,i]of Object.entries(n||{})){let r=gn[t];if(!r){console.warn(`ajustes: no existe «${t}»`);continue}if(!r.valida(i)){console.warn(`ajustes: «${t}» no acepta ${JSON.stringify(i)} (${r.texto})`);continue}Qf(wi[t],i)||(e.push({clave:t,valor:ra(i),antes:wi[t]}),wi[t]=ra(i))}return e.length&&(J1(),tg(e,"aqui")),e.map(t=>t.clave)}var os=(n,e)=>Er({[n]:e}).length>0;function ig(n){let e=n?[n]:Object.keys(gn);return Er(Object.fromEntries(e.filter(t=>gn[t]).map(t=>[t,ra(gn[t].omision)])))}function aa(n,e){let t={fn:n,clave:e};return Md.add(t),()=>Md.delete(t)}function Eo(){let n=wi.reducirMovimiento;if(n!=="auto")return n==="si";try{return!!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches}catch{return!1}}typeof window<"u"&&window.addEventListener&&window.addEventListener("storage",n=>{if(n.key!==Sd)return;let e=eg(),t=[];for(let i of Object.keys(gn))Qf(e[i],wi[i])||t.push({clave:i,valor:ra(e[i]),antes:wi[i]});wi=e,t.length&&tg(t,"otra-pestana")});function ng(n=globalThis.document?.documentElement){if(!n)return()=>{};let e=()=>{n.dataset.letraGrande=wi.letraGrande?"si":"no",n.dataset.altoContraste=wi.altoContraste?"si":"no",n.dataset.colores=wi.colores,n.dataset.movimientoReducido=Eo()?"si":"no",n.dataset.modoClase=wi.modoClase?"si":"no"};e();let t=aa(i=>{["letraGrande","altoContraste","colores","reducirMovimiento","modoClase"].includes(i.clave)&&e()});try{globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").addEventListener("change",e)}catch{}return t}var Je=null,la=null,rg=null,ug=null;var nr=!1;var ls=vn("volumen");var Y1=n=>n*n*1.1;function hg(n){ls=Math.min(1,Math.max(0,n)),rg&&rg.gain.setTargetAtTime(Y1(ls),Je.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(ls*100)&&(e.value=String(Math.round(ls*100)))}function $1(n){hg(n),os("volumen",ls)}aa(n=>hg(n.valor),"volumen");var dg=()=>nr;var Z1=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href);var us={},Ao={},Co={},Q1=.2;function eM(n){let e=n.getChannelData(0),t=Math.max(1,Math.round(n.sampleRate*.03)),i=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];i=Math.max(i,Math.sqrt(a/t))}return i>1e-4?Math.min(4,Q1/i):1}var pg={},wo={};function tM(n){let e=n.getChannelData(0),t=n.sampleRate,i=Math.max(1,Math.round(t*.005)),r=Math.floor(e.length/i),a=new Float32Array(r),s=0;for(let m=0;m<r;m++){let p=0;for(let d=m*i;d<(m+1)*i;d++)p+=e[d]*e[d];a[m]=Math.sqrt(p/i),s=Math.max(s,a[m])}let o=s*.02,l=18,c=[],u=-1,h=0;for(let m=0;m<=r;m++)if(m<r&&a[m]>o)u<0&&(u=m),h=0;else if(u>=0&&(++h>=l||m===r)){let d=m-h+1;(d-u)*.005>=.012&&c.push([Math.max(0,u-1)*.005,(d-u+3)*.005]),u=-1,h=0}return c.length>1?c:null}function iM(n){let e=pg[n];if(!e)return null;let t=Math.floor(Math.random()*(e.length-1));return t>=(wo[n]??-1)&&wo[n]!==void 0&&t++,wo[n]=t%e.length,e[wo[n]]}var nM=new URL("../",new URL("../../kit/sonido.js",import.meta.url).href);var rM={},aM=n=>n.includes("/")?new URL(n+".mp3",nM):new URL(n+".mp3",Z1),Cd=n=>rM[n]||Ac[n]?.archivo;var sM=!1,oM=null;function lM(n){return!n||us[n]||Ed[n]?Ed[n]:Ed[n]=fetch(aM(n)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,i)=>Je.decodeAudioData(e,t,i))).then(e=>{us[n]=e,Co[n]=eM(e);let t=tM(e);t&&(pg[n]=t),(window.__sonidosReales||(window.__sonidosReales=[])).push(n);for(let i of Object.keys(Ao))bg(i)}).catch(()=>{})}var Ed={};var Ac={};function mg(n,e){for(let[t,i]of Object.entries(e))Ac[`${n}/${t}`]={gan:.7,cada:70,varia:.06,...i},sM&&Je&&(oM||Promise.resolve()).then(()=>lM(Cd(`${n}/${t}`)))}var ag=1;function fg(n,e=1){let t=Ac[n];if(!t)return;if(t.continuo){gg(n,e);return}if(!Ai(n,t.cada))return;gi(n);let i=Math.min(1,Math.max(0,e)),r=1-t.varia/2+Math.random()*t.varia;t.varia&&Math.abs(r-ag)<t.varia*.15&&(r+=(r<1?1:-1)*t.varia*.3),ag=r,!Dn(Cd(n),{gan:t.gan*(.45+.55*i)*(t.varia?.88+Math.random()*.24:1),tono:r,toma:!0})&&t.respaldo&&og[t.respaldo]&&(Ad[t.respaldo]=-1e9,og[t.respaldo](i))}var Ro={},wd={},wc=0;function cM(n){if(wd[n])return wd[n];let e=us[n];if(!e||e.duration<.6)return null;let t=e.sampleRate,i=e.getChannelData(0),r=Math.round(t*.06),a=i.length-2*r,s=Math.min(Math.round(t*.25),a>>2),o=a-s,l=Je.createBuffer(1,o,t),c=l.getChannelData(0);for(let u=0;u<o;u++)c[u]=i[r+u];for(let u=0;u<s;u++){let h=u/s;c[u]=i[r+u]*Math.sin(h*Math.PI/2)+i[r+o+u]*Math.cos(h*Math.PI/2)}return wd[n]=l}function gg(n,e=.5){let t=Ac[n];if(!t||!nr||!Je||Je.state==="closed")return;let i=Math.min(1,Math.max(0,e)),r=Je.currentTime,a=Ro[n];if(!a){let s=Cd(n),o=cM(s),l=Je.createBufferSource(),c=Je.createGain();if(l.loop=!0,o)l.buffer=o,l.connect(c),a={f:l,g:c,real:!0,k:Co[s]||1};else{let u=Je.createBiquadFilter();l.buffer=ug,u.type="bandpass",u.frequency.value=t.tono||900,u.Q.value=1.1,l.connect(u).connect(c),a={f:l,g:c,real:!1,k:.35}}c.gain.setValueAtTime(1e-4,r),c.connect(la),l.start(r,Math.random()*(a.real?l.buffer.duration*.9:.5)),Ro[n]=a,gi("roce:"+n)}a.t=performance.now(),a.v=i,a.g.gain.setTargetAtTime(t.gan*a.k*(.12+.88*Math.pow(i,.7)),r,.04),a.f.playbackRate.setTargetAtTime(.78+.5*i,r,.06),wc||(wc=setInterval(uM,50))}function uM(){let n=performance.now();for(let[e,t]of Object.entries(Ro)){let i=n-t.t;if(i>110&&!t.baja?(t.baja=!0,t.g.gain.setTargetAtTime(1e-4,Je.currentTime,.05)):i<=110&&(t.baja=!1),i>600||!nr){try{t.f.stop()}catch{}t.g.disconnect(),delete Ro[e]}}Object.keys(Ro).length||(clearInterval(wc),wc=0)}var sg={};function vg(n,e,t){let i=performance.now(),r=Math.min(.12,Math.max(.008,(i-(sg[n]??i-16))/1e3));sg[n]=i,e&&gg(n,Math.abs(e)/r/t)}function Dn(n,{gan:e=1,tono:t=1,desde:i=0,dur:r=0,cuando:a=0,toma:s=!1}={}){let o=us[n];if(!o)return!1;if(wr>=_g)return!0;e*=Co[n]||1;let l=Je.currentTime+a,c=Je.createBufferSource(),u=Je.createGain();c.buffer=o,c.playbackRate.value=t,wr++,c.onended=()=>{wr--};let h=s?iM(n):null;if(h){let m=h[1]/t;return u.gain.setValueAtTime(e,l),u.gain.setValueAtTime(e,l+Math.max(0,m-.012)),u.gain.linearRampToValueAtTime(1e-4,l+m),c.connect(u).connect(la),c.start(l,h[0],h[1]+.01),(window.__tomas||(window.__tomas=[])).push(`${n}#${wo[n]}`),!0}return r?(u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(e,l+.04),u.gain.setValueAtTime(e,l+r-.08),u.gain.linearRampToValueAtTime(1e-4,l+r)):u.gain.value=e,c.connect(u).connect(la),r?c.start(l,i,r+.02):c.start(l,i),!0}function Rc(n,e,t=1){let i=Ao[n]||(Ao[n]={on:!1,vol:1,nodo:null});i.on===!!e&&i.vol===t||(i.on=!!e,i.vol=t,bg(n))}function bg(n){let e=Ao[n];if(!e||!Je)return;let t=nr&&e.on&&us[n];if(t&&!e.nodo){let i=Je.createBufferSource(),r=Je.createGain(),a=us[n];i.buffer=a,i.loop=!0,i.loopStart=.15,i.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,Je.currentTime),r.gain.setTargetAtTime(e.vol*.6*(Co[n]||1),Je.currentTime,.12),i.connect(r).connect(la),i.start(0,.15),e.nodo={f:i,g:r},gi("bucle:"+n)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(Co[n]||1),Je.currentTime,.12);else if(!t&&e.nodo){let{f:i,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,Je.currentTime,.08),i.stop(Je.currentTime+.5)}}function gi(n){(window.__sonidos||(window.__sonidos=[])).push(n)}var _g=8,Ad={},wr=0;function hM(n,e){let t=performance.now();return t-(Ad[n]??-1e9)<e?!1:(Ad[n]=t,!0)}function fi(n,{f:e=2e3,q:t=3,dur:i=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=Je.createBufferSource(),o=Je.createBiquadFilter(),l=Je.createGain();s.buffer=ug,o.type=a,o.frequency.value=e,o.Q.value=t,l.gain.setValueAtTime(r,n),l.gain.exponentialRampToValueAtTime(1e-4,n+i),s.connect(o).connect(l).connect(la),wr++,s.onended=()=>{wr--},s.start(n,Math.random()*.5,i+.02)}function sa(n,{f:e=800,dur:t=.06,gan:i=.2,forma:r="sine"}={}){let a=Je.createOscillator(),s=Je.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(i,n),s.gain.exponentialRampToValueAtTime(1e-4,n+t),a.connect(s).connect(la),wr++,a.onended=()=>{wr--},a.start(n),a.stop(n+t+.02)}var Ai=(n,e=90)=>nr&&Je&&Je.state!=="closed"&&wr<_g&&hM(n,e),og={revolver(){if(!Ai("revolver",150)||(gi("revolver"),Dn("clic",{gan:.8,tono:.8})))return;let n=Je.currentTime;fi(n,{f:2600,q:5,dur:.025,gan:.55}),sa(n,{f:950,dur:.045,gan:.18,forma:"triangle"}),fi(n+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(n=.5){if(!Ai("trinquete",45)||(gi("trinquete"),Dn("perilla",{gan:.2+.25*Math.min(1,n),tono:.92+Math.random()*.16})))return;let e=Je.currentTime;fi(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,n)})},interruptor(){if(!Ai("interruptor",90)||(gi("interruptor"),Dn("interruptor",{gan:.8})))return;let n=Je.currentTime;fi(n,{f:1800,q:2,dur:.02,gan:.5}),sa(n,{f:180,dur:.05,gan:.25}),fi(n+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!Ai("pinza",120)||(gi("pinza"),Dn("clic",{gan:.6,tono:1.15})))return;let n=Je.currentTime;fi(n,{f:3e3,q:4,dur:.02,gan:.5}),sa(n,{f:1250,dur:.07,gan:.12,forma:"triangle"}),fi(n+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!Ai("vidrio",200)||(gi("vidrio"),Dn("vidrio",{gan:.6})))return;let n=Je.currentTime;fi(n,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,i]of[[2390,.06,.35],[3710,.035,.25]])sa(n+.003,{f:e,dur:i,gan:t});fi(n+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!Ai("crujido",500))return;gi("crujido");let n=Je.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;fi(n+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}sa(n,{f:2400,dur:.18,gan:.03})},pesa(){if(!Ai("pesa",90)||(gi("pesa"),Dn("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let n=Je.currentTime;fi(n,{f:1500,q:4,dur:.018,gan:.45}),sa(n,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(n=.6){if(!Ai("tope",120))return;gi("tope");let e=Je.currentTime;fi(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,n),tipo:"lowpass"}),sa(e,{f:140,dur:.07,gan:.2*Math.min(1,n)})},gota(n=.5){if(!Ai("gota",70))return;gi("gota");let e=Je.currentTime,t=Je.createOscillator(),i=Je.createGain(),r=900+900*n;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.18,e+.005),i.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(i).connect(la),t.start(e),t.stop(e+.09)},verter(n=.5){if(!Ai("verter",100)||(gi("verter"),Dn("agua",{gan:.25+.35*Math.min(1,n),desde:.3+Math.random()*1.6,dur:.32})))return;let e=Je.currentTime,t=Math.min(1,n);fi(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!Ai("hervor",250))return;gi("hervor");let n=Je.currentTime;for(let e=0;e<3;e++)fi(n+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(Ai("servir",1200)&&(gi("servir"),!Dn("agua",{gan:.6,desde:.25,dur:1.4})))for(let n=0;n<6;n++)fi(Je.currentTime+n*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!Ai("vertido",400))return;gi("vertido");let n=Je.currentTime;fi(n,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};var cs=!1,lg=0;function oa(n){cs=n,clearTimeout(lg),n&&(lg=setTimeout(()=>oa(!1),6e3)),Rd()}function Rd(){let n=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!n||!e)return;let t=nr&&cs&&!n.hidden;if(e.hidden=!t,!t)return;let i=n.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(i.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,i.right-r)))}px`}function cg(){let n=document.getElementById("b-sonido");if(!n||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),i=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",i.type="range",i.id="volumen",i.min="0",i.max="100",i.step="5",i.value=String(Math.round(ls*100)),i.setAttribute("aria-label","Volumen del sonido"),i.addEventListener("input",()=>{$1(+i.value/100),oa(!0)}),i.addEventListener("change",()=>{Ai("prueba-volumen",250)&&Dn("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>n.click()),e.append(t,i,r),n.after(e),n.addEventListener("click",a=>{if(nr&&!cs){a.stopImmediatePropagation(),a.preventDefault(),oa(!0);return}if(nr&&cs){oa(!1);return}setTimeout(()=>oa(nr),0)},!0),addEventListener("pointerdown",a=>{let s=a.target;cs&&!e.contains(s)&&!n.contains(s)&&oa(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&cs&&oa(!1)}),new MutationObserver(Rd).observe(n,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",Rd)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",cg):cg());var Cc={metal:"duro",vidrio:"duro",porcelana:"duro",plastico:"duro",madera:"duro",hule:"blando",papel:"blando",tela:"blando",granos:"blando",agua:"fluido",gas:"fluido",fuego:"fuego",cerillo:"fuego",pantalla:"pantalla"},rr={"golpe suave":{clase:"efecto",prioridad:2,cada:120},golpe:{clase:"efecto",prioridad:3,cada:120},clic:{clase:"efecto",prioridad:3,cada:90},tocar:{clase:"efecto",prioridad:1,cada:90},raspar:{clase:"efecto",prioridad:3,cada:200},encender:{clase:"efecto",prioridad:4,cada:300},apagar:{clase:"efecto",prioridad:3,cada:300},gotear:{clase:"efecto",prioridad:2,cada:150},burbuja:{clase:"efecto",prioridad:1,cada:120},chapotear:{clase:"efecto",prioridad:2,cada:200},derramar:{clase:"efecto",prioridad:3,cada:300},crujir:{clase:"efecto",prioridad:4,cada:300},romper:{clase:"efecto",prioridad:5,cada:500},doblar:{clase:"efecto",prioridad:2,cada:150},estirar:{clase:"efecto",prioridad:2,cada:150},apretar:{clase:"efecto",prioridad:2,cada:150},sacudir:{clase:"efecto",prioridad:2,cada:200},aviso:{clase:"aviso",prioridad:5,cada:300},girar:{clase:"continuo",prioridad:1,cada:0},deslizar:{clase:"continuo",prioridad:1,cada:0},frotar:{clase:"continuo",prioridad:1,cada:0},verter:{clase:"continuo",prioridad:2,cada:0},burbujear:{clase:"continuo",prioridad:1,cada:0},sisear:{clase:"continuo",prioridad:2,cada:0},arder:{clase:"continuo",prioridad:1,cada:0}},dM=4,pM=2,xg=500,mM=.02,fM=1.5,Pd=n=>n.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim().replace(/\s+/g," ");function Ar(n){let[e,t]=typeof n=="string"?n.split("·").map(Pd):[Pd(n?.material||""),Pd(n?.accion||"")];if(!Cc[e])throw new Error(`Caquiztli: material desconocido «${e}» (en «${typeof n=="string"?n:JSON.stringify(n)}»). Hay: ${Object.keys(Cc).join(", ")}`);if(!rr[t])throw new Error(`Caquiztli: acción desconocida «${t}» (en «${typeof n=="string"?n:JSON.stringify(n)}»). Hay: ${Object.keys(rr).join(", ")}`);return{material:e,accion:t}}var gM=n=>rr[n]?.clase||"efecto";function vM(n){let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}function bM(n,e){return e.accion!==n.accion?-1:e.material===n.material?4:Cc[e.material]===Cc[n.material]?2:0}function _M(n,e){let t=null,i=-1,r=-1;for(let a of e){let s=bM(n,a);if(s<0)continue;let o=vM(n.material+"|"+n.accion+"|"+a.archivo);(s>i||s===i&&o>r)&&(t=a,i=s,r=o)}return t?{s:t,p:i}:null}function yg(n,e,t=[]){let i=new Set(t),r=e.filter(o=>!i.has(o.archivo)),a={},s={};for(let o of Object.keys(n).sort()){let l=Ar(n[o]),c=_M(l,r);a[o]=c?{archivo:c.s.archivo,material:l.material,accion:l.accion,clase:gM(l.accion),puntos:c.p,comparte:!1}:null,c&&(s[c.s.archivo]=(s[c.s.archivo]||0)+1)}for(let o of Object.values(a))o&&(o.comparte=s[o.archivo]>1);return a}function Mg({reloj:n,encendido:e=()=>!0}){let t=[],i=[],r={},a=[],s={},o={},l=null,c=()=>null,u=new Map,h=()=>{let d=null;try{d=c()??null}catch{}return d!==null&&u.set(d,n()),d},m=d=>{let v=h();d.paso=v;let g=[...u].filter(([f,b])=>f!==v&&d.t-b<=fM).map(([f])=>f);return g.length&&(d.recientes=g),t.push(d),t.length>xg&&t.splice(0,t.length-xg),d},p=d=>{for(let v=i.length-1;v>=0;v--)i[v].fin<=d&&i.splice(v,1);for(;l&&l.fin<=d;){l=null;let v=a.shift();v&&(l={...v,fin:Math.max(d,v.desde)+v.dura},m({t:d,evento:v.evento,clase:"aviso",sonido:v.sonido,sono:!0,motivo:"en_cola"}),v.alSonar?.())}};return{pedir(d,{sonido:v,accion:g,dura:f=.3,cada:b,declarado:x=!0,alSonar:S}){let y=n(),_=rr[g]||rr.golpe,E=_.clase;p(y);let C={t:y,evento:d,clase:E,sonido:v,sono:!1,motivo:null};if(!x)return C.motivo="no_declarado",m(C);if(!v)return C.motivo="sin_sonido",m(C);if(!e())return C.motivo="apagado",m(C);if(E==="continuo"){let R=s[d];return s[d]=y,C.sono=!0,R!==void 0&&y-R<.25?C:m(C)}let D=(b??_.cada)/1e3;if(r[d]!==void 0&&y-r[d]<D)return C.motivo="repetido",m(C);if(E==="aviso")return l?a.length>=pM?(C.motivo="cola_llena",m(C)):(a.push({evento:d,sonido:v,dura:f,desde:y,alSonar:S}),r[d]=y,C.motivo="espera",m(C)):(l={evento:d,fin:y+f},r[d]=y,C.sono=!0,m(C));if(i.length>=dM){let R=0;for(let H=1;H<i.length;H++)i[H].prioridad<i[R].prioridad&&(R=H);if(i[R].prioridad>=_.prioridad)return C.motivo="lleno",m(C);m({t:y,evento:i[R].evento,clase:"efecto",sonido:i[R].sonido,sono:!1,motivo:"cortado"}),i.splice(R,1)}return i.push({evento:d,sonido:v,prioridad:_.prioridad,fin:y+f}),r[d]=y,C.sono=!0,m(C)},nivel(d,{sonido:v,accion:g,nivel:f}){let b=n(),x=Number.isFinite(f)?Math.min(1,Math.max(0,f)):0,S=o[d]||0,y=rr[g]?.clase||"continuo",_=x>mM;if(o[d]=_?x:0,_&&!S){let E={t:b,evento:d,clase:y,sonido:v,sono:!1,motivo:null,nivel:+x.toFixed(3)};v?e()?E.sono=!0:E.motivo="apagado":E.motivo="sin_sonido",m(E)}else!_&&S&&m({t:b,evento:d,clase:y,sonido:v,sono:!1,motivo:"termina",nivel:0});return _&&v&&e()?x:0},ponerPaso(d){c=typeof d=="function"?d:()=>null},marcarPaso(){h()},sonando(){return p(n()),{efectos:i.length,aviso:l?.evento||null,cola:a.length}},registro:()=>t.slice(),vaciar(){t=[]}}}function Sg(n,e,t,i,r){let[a,s,o,l]=i,c=Number.isFinite(e)?e:0,u=o===a?c>=o?1:0:Math.min(1,Math.max(0,(c-a)/(o-a))),h=s+(l-s)*u;if(r==="continuo")return{nivel:Math.min(1,Math.max(0,h)),golpes:0};if(!(h>0)||!(t>0))return n.acum=0,{nivel:0,golpes:0};n.acum+=Math.min(h*t,4);let m=Math.floor(n.acum+1e-9);return n.acum=Math.max(0,n.acum-m),{nivel:0,golpes:m}}var Qi={"microscopio/macro.gira":"metal · girar","microscopio/micro.gira":"metal · girar","microscopio/revolver.encaja":"metal · clic","microscopio/revolver.gira":"metal · girar","microscopio/carro.desliza":"metal · deslizar","microscopio/pinza.cierra":"metal · golpe","microscopio/interruptor.cambia":"plastico · clic","microscopio/luz.gira":"plastico · girar","microscopio/diafragma.desliza":"metal · deslizar","microscopio/laminilla.toca":"vidrio · golpe suave","microscopio/objetivo.cruje":"vidrio · crujir","microscopio/aceite.gotea":"agua · gotear","estereoscopio/enfoque.gira":"plastico · girar","estereoscopio/selector.encaja":"plastico · clic","estereoscopio/tubos.desliza":"plastico · deslizar","estereoscopio/dioptrias.gira":"plastico · girar","estereoscopio/interruptor.cambia":"hule · clic","estereoscopio/placa.asienta":"plastico · golpe suave","estereoscopio/pinzas.cierra":"metal · golpe","mechero/cerillo.sale":"madera · deslizar","mechero/cerillo.raspa":"cerillo · raspar","mechero/cerillo.prende":"cerillo · encender","mechero/cerillo.cae":"madera · golpe suave","mechero/llave.gira":"metal · girar","mechero/llave.tope":"metal · golpe","mechero/collarin.gira":"metal · girar","mechero/collarin.tope":"metal · golpe","mechero/flama.enciende":"fuego · encender","mechero/flama.llamarada":"fuego · encender","mechero/flama.cala":"fuego · encender","mechero/manguera.desliza":"hule · deslizar","mechero/manguera.revisa":"hule · golpe suave","mechero/manguera.conecta":"hule · golpe suave","mechero/manguera.saca":"hule · golpe suave","mechero/fuga.sisea":"gas · sisear","mechero/sonda.mueve":"metal · clic","mechero/pinzas-crisol.cierra":"metal · golpe","mechero/capsula.asienta":"porcelana · golpe suave","mechero/capsula.cae":"porcelana · golpe","mechero/capsula.limpia":"papel · frotar","mechero/pinza-madera.cierra":"madera · golpe","mechero/pinza-madera.suelta":"madera · golpe suave","mechero/tubo.sale":"vidrio · golpe suave","mechero/tubo.asienta":"vidrio · golpe suave","mechero/tubo.hierve":"agua · burbujear","mechero/tubo.proyecta":"agua · burbuja","mechero/error.avisa":"pantalla · aviso","mechero/preparar.marca":"pantalla · tocar","mechero/gas.sale":"gas · sisear","mechero/flama.arde":"fuego · arder","mechero/alambre.chasquea":"metal · clic","separacion/error.avisa":"pantalla · aviso","separacion/pesa.encaja":"metal · clic","separacion/cuchara.toma":"granos · crujir","separacion/polvo.cae":"granos · verter","separacion/polvo.recoge":"granos · crujir","separacion/papel.vacia":"granos · verter","separacion/papel.llega":"papel · golpe suave","separacion/papel.dobla":"papel · doblar","separacion/papel.embudo":"papel · golpe suave","separacion/papel.moja":"agua · gotear","separacion/papel.tira":"papel · golpe suave","separacion/piseta.chorrea":"agua · verter","separacion/piseta.asienta":"plastico · golpe suave","separacion/probeta.asienta":"vidrio · golpe suave","separacion/probeta.tira":"agua · derramar","separacion/vaso.asienta":"vidrio · golpe suave","separacion/agua.vierte":"agua · verter","separacion/filtro.gota":"agua · gotear","separacion/agitador.mueve":"vidrio · frotar","separacion/agitador.guia":"vidrio · golpe suave","separacion/tela.pone":"metal · golpe suave","separacion/capsula.asienta":"porcelana · golpe suave","separacion/capsula.hierve":"agua · burbujear","separacion/capsula.rompe":"porcelana · romper","separacion/sal.chisporrotea":"granos · crujir","separacion/pinzas.cierra":"metal · golpe","separacion/pinzas.borde":"metal · golpe suave","balanza/pesa.desliza":"metal · deslizar","balanza/pesa.diente":"metal · clic","balanza/pesa.encaja":"metal · clic","balanza/perilla.gira":"metal · girar","balanza/perilla.tope":"metal · golpe","balanza/fiel.tope":"metal · golpe","balanza/muestra.pone":"metal · golpe suave","balanza/muestra.quita":"metal · golpe suave","balanza/recipiente.pone":"vidrio · golpe suave","balanza/base.asienta":"metal · golpe suave","balanza/base.golpe":"metal · golpe","balanza/base.recarga":"metal · golpe","balanza/base.cruje":"metal · crujir","balanza/pano.frota":"tela · frotar","termometro/agua.sirve":"agua · chapotear","termometro/agua.hierve":"agua · burbujear","termometro/agua.chasquea":"agua · burbuja","termometro/vaso.cambia":"vidrio · golpe suave","termometro/vaso.estrella":"vidrio · romper","termometro/termometro.asienta":"vidrio · golpe suave","termometro/termometro.sumerge":"agua · chapotear","termometro/termometro.fondo":"vidrio · golpe suave","termometro/termometro.estrella":"vidrio · romper","termometro/pinza.diente":"metal · clic","termometro/pinza.abajo":"metal · golpe","termometro/lectura.paralaje":"pantalla · aviso","termometro/minuto.marca":"pantalla · tocar","dinamometro/objeto.cuelga":"metal · estirar","dinamometro/objeto.platillo":"metal · golpe suave","dinamometro/objeto.mesa":"metal · golpe suave","dinamometro/resorte.suelta":"metal · estirar","dinamometro/resorte.tope":"metal · golpe","dinamometro/fiel.tope":"metal · golpe","dinamometro/tuerca.diente":"metal · clic","dinamometro/pesa.encaja":"metal · clic","dinamometro/pesa.diente":"metal · clic","dinamometro/error.avisa":"pantalla · aviso","dinamometro/respuesta.bien":"pantalla · tocar","ollin/vaso.hierve":"agua · burbujear","probeta/agua.vierte":"agua · verter","probeta/gota.cae":"agua · gotear","probeta/agua.derrama":"agua · derramar","probeta/probeta.inclina":"vidrio · deslizar","probeta/probeta.asienta":"vidrio · golpe suave","probeta/probeta.rompe":"vidrio · romper","probeta/solido.golpea":"vidrio · golpe","probeta/solido.resbala":"vidrio · golpe suave","probeta/solido.sale":"vidrio · golpe suave","probeta/protector.cambia":"plastico · golpe suave","probeta/error.avisa":"pantalla · aviso","ph/gotero.asienta":"vidrio · golpe suave","ph/gota.cae":"agua · gotear","ph/pipeta.carga":"agua · gotear","ph/envase.abre":"plastico · clic","ph/envase.cierra":"plastico · clic","ph/tira.sale":"papel · golpe suave","ph/tira.sumerge":"agua · chapotear","ph/carta.marca":"papel · golpe suave","ph/mezcla.burbujea":"agua · burbujear","ph/frascos.repone":"vidrio · golpe suave","ph/vaso.lava":"agua · verter","ph/tabla.anota":"pantalla · tocar","ph/error.avisa":"pantalla · aviso","clasifica/ficha.abre":"papel · golpe suave","clasifica/tarjeta.elige":"papel · golpe suave","clasifica/tarjeta.pone":"papel · golpe suave","clasifica/euglena.llega":"papel · golpe suave","clasifica/foto.observa":"pantalla · tocar","clasifica/criterio.cambia":"pantalla · tocar","clasifica/rama.elige":"pantalla · tocar","clasifica/arbol.une":"pantalla · tocar","clasifica/arbol.separa":"pantalla · tocar","clasifica/arbol.compara":"pantalla · tocar","clasifica/vista.cambia":"pantalla · tocar","clasifica/respuesta.bien":"pantalla · tocar","clasifica/respuesta.mal":"pantalla · aviso","clasifica/error.avisa":"pantalla · aviso","vacunas/agente.abre":"papel · golpe suave","vacunas/tarjeta.elige":"papel · golpe suave","vacunas/tarjeta.pone":"papel · golpe suave","vacunas/antibiotico.da":"plastico · sacudir","vacunas/micro.abre":"pantalla · tocar","vacunas/micro.encuentra":"pantalla · tocar","vacunas/electronico.ve":"pantalla · tocar","vacunas/vacunados.cambia":"pantalla · tocar","vacunas/prediccion.elige":"pantalla · tocar","vacunas/brote.suelta":"pantalla · tocar","vacunas/contagio.cuenta":"pantalla · tocar","vacunas/brote.termina":"pantalla · tocar","vacunas/conclusion.anota":"pantalla · tocar","vacunas/vista.cambia":"pantalla · tocar","vacunas/respuesta.bien":"pantalla · tocar","vacunas/respuesta.mal":"pantalla · aviso","vacunas/error.avisa":"pantalla · aviso"};var xM=[["kit/sonidos/anillo-dioptrias","plastico","girar","estereoscopio/dioptrias",2.9],["kit/sonidos/boton-luz","hule","clic","estereoscopio/interruptor",2.9],["kit/sonidos/carro","metal","deslizar","microscopio/carro",2.9],["kit/sonidos/cremallera","plastico","girar","estereoscopio/enfoque",2.9],["kit/sonidos/flama","fuego","arder","mechero/flama",34.1],["kit/sonidos/hervor","agua","burbujear","termometro/hervor",26.4],["kit/sonidos/interruptor-balancin","plastico","clic","microscopio/interruptor",2.5],["kit/sonidos/palanca-diafragma","metal","deslizar","microscopio/diafragma",2.9],["kit/sonidos/perilla-luz","plastico","girar","microscopio/luz",2.5],["kit/sonidos/pinza-platina","metal","golpe","estereoscopio/pinzas",2.9],["kit/sonidos/pinza-resorte","metal","golpe","microscopio/pinza",3.7],["kit/sonidos/placa","plastico","golpe suave","estereoscopio/placa",4.5],["kit/sonidos/revolver","metal","clic","microscopio/revolver",2.9],["kit/sonidos/selector-aumentos","plastico","clic","estereoscopio/selector",4.1],["kit/sonidos/tornillo-macro","metal","girar","microscopio/macro",2.9],["kit/sonidos/tornillo-micro","metal","girar","microscopio/micro",1.5],["kit/sonidos/tubos","plastico","deslizar","estereoscopio/tubos",3.3],["mechero/sonidos/cerillo","cerillo","raspar","mechero/cerillo",11.7],["mechero/sonidos/collarin","metal","girar","mechero/collarin",10.4],["mechero/sonidos/encendido","fuego","encender","mechero/encendido",8.5],["mechero/sonidos/gas","gas","sisear","mechero/gas",31.7],["~/balanza-base-b","madera","golpe","balanza/base",12.3],["~/balanza-base-c","madera","golpe","balanza/base",6.2],["~/balanza-base-d","madera","golpe","balanza/base",6.6],["~/balanza-fiel-tope-b","metal","golpe","balanza/fiel-tope",7.8],["~/balanza-fiel-tope-c","metal","golpe","balanza/fiel-tope",11.5],["~/balanza-fiel-tope-d","metal","golpe","balanza/fiel-tope",2.9],["~/balanza-fiel-tope-e","metal","golpe","balanza/fiel-tope",7.2],["~/balanza-muestra-b","metal","golpe suave","balanza/muestra",9.2],["~/balanza-muestra-c","metal","golpe suave","balanza/muestra",4.3],["~/balanza-muestra-d","metal","golpe suave","balanza/muestra",9.6],["~/balanza-muestra-e","metal","golpe suave","balanza/muestra",10.4],["~/balanza-pesa-desliza-b","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-c","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-d","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-e","metal","deslizar","balanza/pesa-desliza",14.9],["~/balanza-pesa-muesca-b","metal","clic","balanza/pesa-muesca",7.2],["~/balanza-pesa-muesca-c","metal","clic","balanza/pesa-muesca",7.2],["~/balanza-pesa-muesca-d","metal","clic","balanza/pesa-muesca",9.4],["~/balanza-pesa-muesca-e","metal","clic","balanza/pesa-muesca",9.4],["~/balanza-recipiente-b","vidrio","golpe suave","balanza/recipiente",5.6],["~/balanza-recipiente-c","vidrio","golpe suave","balanza/recipiente",2.9],["~/balanza-recipiente-d","vidrio","golpe suave","balanza/recipiente",3.3],["~/balanza-recipiente-e","vidrio","golpe suave","balanza/recipiente",10.9],["~/balanza-tornillo-cero-b","metal","girar","balanza/tornillo-cero",20],["~/balanza-tornillo-cero-c","metal","girar","balanza/tornillo-cero",20],["~/balanza-tornillo-cero-d","metal","girar","balanza/tornillo-cero",20],["~/clasifica-boton-b","pantalla","tocar","clasifica/boton",3.3],["~/clasifica-boton-c","pantalla","tocar","clasifica/boton",2.1],["~/clasifica-boton-d","pantalla","tocar","clasifica/boton",3.7],["~/clasifica-tarjeta-b","papel","golpe suave","clasifica/tarjeta",8.8],["~/clasifica-tarjeta-c","papel","golpe suave","clasifica/tarjeta",2.9],["~/clasifica-tarjeta-d","papel","golpe suave","clasifica/tarjeta",4.5],["~/clasifica-tarjeta-e","papel","golpe suave","clasifica/tarjeta",3.1],["~/dinamometro-cilindro-mesa-b","metal","golpe","dinamometro/cilindro-mesa",3.7],["~/dinamometro-cilindro-mesa-c","metal","golpe","dinamometro/cilindro-mesa",13.1],["~/dinamometro-cilindro-mesa-d","metal","golpe","dinamometro/cilindro-mesa",10.4],["~/dinamometro-cilindro-mesa-e","metal","golpe","dinamometro/cilindro-mesa",10.7],["~/dinamometro-pesa-desliza-b","metal","deslizar","dinamometro/pesa-desliza",20],["~/dinamometro-pesa-desliza-c","metal","deslizar","dinamometro/pesa-desliza",14.1],["~/dinamometro-pesa-desliza-d","metal","deslizar","dinamometro/pesa-desliza",11.7],["~/dinamometro-pesa-desliza-e","metal","deslizar","dinamometro/pesa-desliza",20],["~/dinamometro-pesa-platillo-b","metal","golpe suave","dinamometro/pesa-platillo",3.3],["~/dinamometro-pesa-platillo-c","metal","golpe suave","dinamometro/pesa-platillo",2.5],["~/dinamometro-pesa-platillo-d","metal","golpe suave","dinamometro/pesa-platillo",6.6],["~/dinamometro-pesa-platillo-e","metal","golpe suave","dinamometro/pesa-platillo",6.4],["~/dinamometro-resorte-b","metal","estirar","dinamometro/resorte",24.3],["~/dinamometro-resorte-c","metal","estirar","dinamometro/resorte",27.4],["~/dinamometro-resorte-d","metal","estirar","dinamometro/resorte",9.6],["~/dinamometro-resorte-e","metal","estirar","dinamometro/resorte",23.5],["~/dinamometro-soltar-b","metal","golpe","dinamometro/soltar",10.7],["~/dinamometro-soltar-c","metal","golpe","dinamometro/soltar",7.2],["~/dinamometro-soltar-d","metal","golpe","dinamometro/soltar",20.7],["~/dinamometro-soltar-e","metal","golpe","dinamometro/soltar",7.2],["~/dinamometro-tope-b","plastico","golpe","dinamometro/tope",3.5],["~/dinamometro-tope-c","plastico","golpe","dinamometro/tope",8.4],["~/dinamometro-tope-d","plastico","golpe","dinamometro/tope",3.3],["~/dinamometro-tope-e","plastico","golpe","dinamometro/tope",2.5],["~/dinamometro-tornillo-cero-b","metal","girar","dinamometro/tornillo-cero",20],["~/dinamometro-tornillo-cero-c","metal","girar","dinamometro/tornillo-cero",20],["~/dinamometro-tornillo-cero-d","metal","girar","dinamometro/tornillo-cero",19.6],["~/dinamometro-tornillo-cero-e","metal","girar","dinamometro/tornillo-cero",20],["~/estereoscopio-dioptrias-b","plastico","girar","estereoscopio/dioptrias",12.3],["~/estereoscopio-dioptrias-c","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-dioptrias-d","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-dioptrias-e","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-enfoque-b","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-c","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-d","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-e","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-interruptor-b","hule","clic","estereoscopio/interruptor",7.6],["~/estereoscopio-interruptor-c","hule","clic","estereoscopio/interruptor",7.8],["~/estereoscopio-interruptor-d","hule","clic","estereoscopio/interruptor",7.4],["~/estereoscopio-interruptor-e","hule","clic","estereoscopio/interruptor",7.6],["~/estereoscopio-pinzas-b","metal","golpe","estereoscopio/pinzas",6.8],["~/estereoscopio-pinzas-c","metal","golpe","estereoscopio/pinzas",7.2],["~/estereoscopio-pinzas-d","metal","golpe","estereoscopio/pinzas",7],["~/estereoscopio-pinzas-e","metal","golpe","estereoscopio/pinzas",9.2],["~/estereoscopio-placa-b","plastico","golpe suave","estereoscopio/placa",5.1],["~/estereoscopio-placa-c","plastico","golpe suave","estereoscopio/placa",5.6],["~/estereoscopio-placa-d","plastico","golpe suave","estereoscopio/placa",2.9],["~/estereoscopio-placa-e","plastico","golpe suave","estereoscopio/placa",2.9],["~/estereoscopio-selector-b","plastico","clic","estereoscopio/selector",10.7],["~/estereoscopio-selector-c","plastico","clic","estereoscopio/selector",14.9],["~/estereoscopio-selector-d","plastico","clic","estereoscopio/selector",24.9],["~/estereoscopio-selector-e","plastico","clic","estereoscopio/selector",8.2],["~/estereoscopio-tubos-b","plastico","deslizar","estereoscopio/tubos",20],["~/estereoscopio-tubos-c","plastico","deslizar","estereoscopio/tubos",20],["~/estereoscopio-tubos-d","plastico","deslizar","estereoscopio/tubos",9],["~/estereoscopio-tubos-e","plastico","deslizar","estereoscopio/tubos",20],["~/mechero-borboteo-b","agua","burbuja","mechero/borboteo",27.4],["~/mechero-borboteo-c","agua","burbuja","mechero/borboteo",27.4],["~/mechero-borboteo-d","agua","burbuja","mechero/borboteo",27.4],["~/mechero-capsula-b","porcelana","golpe suave","mechero/capsula",15.6],["~/mechero-capsula-c","porcelana","golpe suave","mechero/capsula",2.5],["~/mechero-capsula-d","porcelana","golpe suave","mechero/capsula",3.1],["~/mechero-cerillo-b","cerillo","raspar","mechero/cerillo",2.5],["~/mechero-cerillo-c","cerillo","raspar","mechero/cerillo",8.6],["~/mechero-cerillo-d","cerillo","raspar","mechero/cerillo",4.3],["~/mechero-cerillo-e","cerillo","raspar","mechero/cerillo",27.4],["~/mechero-collarin-b","metal","girar","mechero/collarin",20],["~/mechero-collarin-c","metal","girar","mechero/collarin",20],["~/mechero-collarin-d","metal","girar","mechero/collarin",20],["~/mechero-encendido-b","fuego","encender","mechero/encendido",13.7],["~/mechero-encendido-c","fuego","encender","mechero/encendido",23.1],["~/mechero-encendido-d","fuego","encender","mechero/encendido",10],["~/mechero-encendido-e","fuego","encender","mechero/encendido",4.9],["~/mechero-flama-b","fuego","arder","mechero/flama",20],["~/mechero-flama-c","fuego","arder","mechero/flama",20],["~/mechero-flama-d","fuego","arder","mechero/flama",20],["~/mechero-flama-e","fuego","arder","mechero/flama",20],["~/mechero-gas-b","gas","sisear","mechero/gas",20],["~/mechero-gas-c","gas","sisear","mechero/gas",20],["~/mechero-gas-d","gas","sisear","mechero/gas",20],["~/mechero-gas-e","gas","sisear","mechero/gas",20],["~/mechero-llave-gas-b","metal","girar","mechero/llave-gas",20],["~/mechero-llave-gas-c","metal","girar","mechero/llave-gas",11.9],["~/mechero-llave-gas-d","metal","girar","mechero/llave-gas",20],["~/mechero-manguera-b","hule","golpe suave","mechero/manguera",9],["~/mechero-manguera-c","hule","golpe suave","mechero/manguera",8.8],["~/mechero-manguera-d","hule","golpe suave","mechero/manguera",11.9],["~/mechero-papel-b","papel","frotar","mechero/papel",20],["~/mechero-papel-c","papel","frotar","mechero/papel",20],["~/mechero-papel-d","papel","frotar","mechero/papel",13.9],["~/mechero-pinza-madera-b","madera","golpe","mechero/pinza-madera",7.2],["~/mechero-pinza-madera-c","madera","golpe","mechero/pinza-madera",7],["~/mechero-pinza-madera-d","madera","golpe","mechero/pinza-madera",3.5],["~/mechero-pinzas-crisol-b","metal","golpe","mechero/pinzas-crisol",2.7],["~/mechero-pinzas-crisol-c","metal","golpe","mechero/pinzas-crisol",7.8],["~/mechero-pinzas-crisol-d","metal","golpe","mechero/pinzas-crisol",8],["~/mechero-sonda-b","metal","golpe suave","mechero/sonda",2.9],["~/mechero-sonda-c","metal","golpe suave","mechero/sonda",9],["~/mechero-sonda-d","metal","golpe suave","mechero/sonda",20.7],["~/mechero-sonda-e","metal","golpe suave","mechero/sonda",12.9],["~/mechero-tubo-ensayo-b","vidrio","golpe suave","mechero/tubo-ensayo",2.9],["~/mechero-tubo-ensayo-c","vidrio","golpe suave","mechero/tubo-ensayo",3.5],["~/mechero-tubo-ensayo-d","vidrio","golpe suave","mechero/tubo-ensayo",3.9],["~/microscopio-carro-b","metal","deslizar","microscopio/carro",20],["~/microscopio-carro-c","metal","deslizar","microscopio/carro",19.8],["~/microscopio-carro-d","metal","deslizar","microscopio/carro",13.9],["~/microscopio-carro-e","metal","deslizar","microscopio/carro",20],["~/microscopio-crujido-b","vidrio","crujir","microscopio/crujido",5.8],["~/microscopio-crujido-c","vidrio","crujir","microscopio/crujido",3.7],["~/microscopio-crujido-d","vidrio","crujir","microscopio/crujido",24.5],["~/microscopio-crujido-e","vidrio","crujir","microscopio/crujido",3.5],["~/microscopio-diafragma-b","metal","deslizar","microscopio/diafragma",20],["~/microscopio-diafragma-c","metal","deslizar","microscopio/diafragma",20],["~/microscopio-diafragma-d","metal","deslizar","microscopio/diafragma",20],["~/microscopio-interruptor-b","plastico","clic","microscopio/interruptor",7.2],["~/microscopio-interruptor-c","plastico","clic","microscopio/interruptor",5.1],["~/microscopio-interruptor-d","plastico","clic","microscopio/interruptor",4.1],["~/microscopio-interruptor-e","plastico","clic","microscopio/interruptor",4.3],["~/microscopio-laminilla-b","vidrio","golpe suave","microscopio/laminilla",3.9],["~/microscopio-laminilla-c","vidrio","golpe suave","microscopio/laminilla",2.5],["~/microscopio-laminilla-d","vidrio","golpe suave","microscopio/laminilla",8.8],["~/microscopio-laminilla-e","vidrio","golpe suave","microscopio/laminilla",2.9],["~/microscopio-luz-b","plastico","girar","microscopio/luz",20],["~/microscopio-luz-c","plastico","girar","microscopio/luz",20],["~/microscopio-luz-d","plastico","girar","microscopio/luz",20],["~/microscopio-luz-e","plastico","girar","microscopio/luz",20],["~/microscopio-macro-b","metal","girar","microscopio/macro",20],["~/microscopio-macro-c","metal","girar","microscopio/macro",20],["~/microscopio-macro-d","metal","girar","microscopio/macro",20],["~/microscopio-macro-e","metal","girar","microscopio/macro",20],["~/microscopio-micro-b","metal","girar","microscopio/micro",20],["~/microscopio-micro-c","metal","girar","microscopio/micro",20],["~/microscopio-micro-d","metal","girar","microscopio/micro",20],["~/microscopio-micro-e","metal","girar","microscopio/micro",20],["~/microscopio-pinza-b","metal","golpe","microscopio/pinza",7],["~/microscopio-pinza-c","metal","golpe","microscopio/pinza",8.6],["~/microscopio-pinza-d","metal","golpe","microscopio/pinza",2.5],["~/microscopio-pinza-e","metal","golpe","microscopio/pinza",2.3],["~/microscopio-revolver-b","metal","clic","microscopio/revolver",7.4],["~/microscopio-revolver-c","metal","clic","microscopio/revolver",7.4],["~/microscopio-revolver-d","metal","clic","microscopio/revolver",7.6],["~/microscopio-revolver-e","metal","clic","microscopio/revolver",8.6],["~/ph-carta-b","papel","golpe suave","ph/carta",3.3],["~/ph-carta-c","papel","golpe suave","ph/carta",12.3],["~/ph-carta-d","papel","golpe suave","ph/carta",3.3],["~/ph-carta-e","papel","golpe suave","ph/carta",7.2],["~/ph-efervescencia-b","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-c","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-d","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-e","agua","burbujear","ph/efervescencia",20],["~/ph-envase-b","plastico","clic","ph/envase",3.5],["~/ph-envase-c","plastico","clic","ph/envase",7.4],["~/ph-envase-d","plastico","clic","ph/envase",7.2],["~/ph-envase-e","plastico","clic","ph/envase",3.1],["~/ph-gota-b","agua","gotear","ph/gota",2.7],["~/ph-gota-c","agua","gotear","ph/gota",19],["~/ph-gota-d","agua","gotear","ph/gota",27],["~/ph-gotero-frasco-b","vidrio","golpe suave","ph/gotero-frasco",8.8],["~/ph-gotero-frasco-c","vidrio","golpe suave","ph/gotero-frasco",7.8],["~/ph-gotero-frasco-d","vidrio","golpe suave","ph/gotero-frasco",3.7],["~/ph-gotero-frasco-e","vidrio","golpe suave","ph/gotero-frasco",3.3],["~/ph-lavar-b","agua","verter","ph/lavar",20],["~/ph-lavar-c","agua","verter","ph/lavar",18],["~/ph-lavar-d","agua","verter","ph/lavar",20],["~/ph-lavar-e","agua","verter","ph/lavar",20],["~/ph-tira-b","papel","golpe suave","ph/tira",5.3],["~/ph-tira-c","papel","golpe suave","ph/tira",4.5],["~/ph-tira-d","papel","golpe suave","ph/tira",4.3],["~/ph-tira-e","papel","golpe suave","ph/tira",24.3],["~/ph-tira-mojada-b","agua","chapotear","ph/tira-mojada",7.4],["~/ph-tira-mojada-c","agua","chapotear","ph/tira-mojada",2.5],["~/ph-tira-mojada-d","agua","chapotear","ph/tira-mojada",2.7],["~/ph-tira-mojada-e","agua","chapotear","ph/tira-mojada",2.7],["~/prensa-jeringas-abrazadera-b","metal","clic","prensa-jeringas/abrazadera",20.7],["~/prensa-jeringas-abrazadera-c","metal","clic","prensa-jeringas/abrazadera",20.7],["~/prensa-jeringas-abrazadera-d","metal","clic","prensa-jeringas/abrazadera",2.5],["~/prensa-jeringas-burbuja-b","agua","burbuja","prensa-jeringas/burbuja",12.7],["~/prensa-jeringas-burbuja-c","agua","burbuja","prensa-jeringas/burbuja",27.4],["~/prensa-jeringas-burbuja-d","agua","burbuja","prensa-jeringas/burbuja",20.2],["~/prensa-jeringas-burbuja-e","agua","burbuja","prensa-jeringas/burbuja",27.4],["~/prensa-jeringas-doblez-b","plastico","doblar","prensa-jeringas/doblez",4.5],["~/prensa-jeringas-doblez-c","plastico","doblar","prensa-jeringas/doblez",17.2],["~/prensa-jeringas-doblez-d","plastico","doblar","prensa-jeringas/doblez",4.1],["~/prensa-jeringas-doblez-e","plastico","doblar","prensa-jeringas/doblez",19.6],["~/prensa-jeringas-embolo-b","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-c","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-d","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-e","hule","frotar","prensa-jeringas/embolo",12.3],["~/prensa-jeringas-manguera-b","plastico","golpe suave","prensa-jeringas/manguera",11.1],["~/prensa-jeringas-manguera-c","plastico","golpe suave","prensa-jeringas/manguera",2.5],["~/prensa-jeringas-manguera-d","plastico","golpe suave","prensa-jeringas/manguera",8],["~/prensa-jeringas-manguera-e","plastico","golpe suave","prensa-jeringas/manguera",2.7],["~/prensa-jeringas-pesa-b","metal","golpe suave","prensa-jeringas/pesa",4.3],["~/prensa-jeringas-pesa-c","metal","golpe suave","prensa-jeringas/pesa",9.6],["~/prensa-jeringas-pesa-d","metal","golpe suave","prensa-jeringas/pesa",6],["~/prensa-jeringas-pesa-e","metal","golpe suave","prensa-jeringas/pesa",9.4],["~/prensa-jeringas-regla-b","plastico","golpe suave","prensa-jeringas/regla",9.2],["~/prensa-jeringas-regla-c","plastico","golpe suave","prensa-jeringas/regla",15.3],["~/prensa-jeringas-regla-d","plastico","golpe suave","prensa-jeringas/regla",6],["~/prensa-jeringas-regla-e","plastico","golpe suave","prensa-jeringas/regla",7.8],["~/prensa-jeringas-tope-b","metal","golpe","prensa-jeringas/tope",4.3],["~/prensa-jeringas-tope-c","metal","golpe","prensa-jeringas/tope",7.6],["~/prensa-jeringas-tope-d","metal","golpe","prensa-jeringas/tope",6],["~/prensa-jeringas-tope-e","metal","golpe","prensa-jeringas/tope",7.6],["~/prensa-jeringas-trapo-b","tela","frotar","prensa-jeringas/trapo",10.2],["~/prensa-jeringas-trapo-c","tela","frotar","prensa-jeringas/trapo",20],["~/prensa-jeringas-trapo-d","tela","frotar","prensa-jeringas/trapo",20],["~/probeta-derrame-b","agua","derramar","probeta/derrame",8.6],["~/probeta-derrame-c","agua","derramar","probeta/derrame",16],["~/probeta-derrame-d","agua","derramar","probeta/derrame",27.4],["~/probeta-gota-b","agua","gotear","probeta/gota",2.7],["~/probeta-gota-c","agua","gotear","probeta/gota",3.5],["~/probeta-gota-d","agua","gotear","probeta/gota",7.6],["~/probeta-gota-e","agua","gotear","probeta/gota",3.3],["~/probeta-inclinar-b","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-c","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-d","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-e","vidrio","deslizar","probeta/inclinar",20],["~/probeta-protector-b","plastico","golpe suave","probeta/protector",7.8],["~/probeta-protector-c","plastico","golpe suave","probeta/protector",4.1],["~/probeta-protector-d","plastico","golpe suave","probeta/protector",10.9],["~/probeta-protector-e","plastico","golpe suave","probeta/protector",8.2],["~/probeta-rotura-b","vidrio","romper","probeta/rotura",27.4],["~/probeta-rotura-c","vidrio","romper","probeta/rotura",6.2],["~/probeta-rotura-d","vidrio","romper","probeta/rotura",10.9],["~/probeta-rotura-e","vidrio","romper","probeta/rotura",4.9],["~/probeta-solido-b","vidrio","golpe","probeta/solido",9.6],["~/probeta-solido-c","vidrio","golpe","probeta/solido",8.2],["~/probeta-solido-d","vidrio","golpe","probeta/solido",15.8],["~/probeta-solido-e","vidrio","golpe","probeta/solido",7.2],["~/probeta-vertido-b","agua","verter","probeta/vertido",20],["~/probeta-vertido-c","agua","verter","probeta/vertido",20],["~/probeta-vertido-d","agua","verter","probeta/vertido",20],["~/probeta-vertido-e","agua","verter","probeta/vertido",20],["~/probeta-vidrio-b","vidrio","golpe suave","probeta/vidrio",4.5],["~/probeta-vidrio-c","vidrio","golpe suave","probeta/vidrio",5.1],["~/probeta-vidrio-d","vidrio","golpe suave","probeta/vidrio",2.7],["~/probeta-vidrio-e","vidrio","golpe suave","probeta/vidrio",8.6],["~/separacion-agitador-b","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-c","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-d","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-e","vidrio","frotar","separacion/agitador",20],["~/separacion-capsula-b","porcelana","golpe suave","separacion/capsula",9.4],["~/separacion-capsula-c","porcelana","golpe suave","separacion/capsula",5.3],["~/separacion-capsula-d","porcelana","golpe suave","separacion/capsula",9.8],["~/separacion-capsula-e","porcelana","golpe suave","separacion/capsula",8.8],["~/separacion-chisporroteo-b","granos","crujir","separacion/chisporroteo",3.5],["~/separacion-chisporroteo-c","granos","crujir","separacion/chisporroteo",8],["~/separacion-chisporroteo-d","granos","crujir","separacion/chisporroteo",9.6],["~/separacion-chisporroteo-e","granos","crujir","separacion/chisporroteo",13.9],["~/separacion-gota-b","agua","gotear","separacion/gota",10],["~/separacion-gota-c","agua","gotear","separacion/gota",26.2],["~/separacion-gota-d","agua","gotear","separacion/gota",7.2],["~/separacion-gota-e","agua","gotear","separacion/gota",2.3],["~/separacion-hervor-b","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-c","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-d","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-e","agua","burbujear","separacion/hervor",20],["~/separacion-papel-b","papel","doblar","separacion/papel",8.8],["~/separacion-papel-c","papel","doblar","separacion/papel",9.6],["~/separacion-papel-d","papel","doblar","separacion/papel",11.5],["~/separacion-pesa-b","metal","clic","separacion/pesa",5.6],["~/separacion-pesa-c","metal","clic","separacion/pesa",5.6],["~/separacion-pesa-d","metal","clic","separacion/pesa",10.4],["~/separacion-pinzas-b","metal","clic","separacion/pinzas",8],["~/separacion-pinzas-c","metal","clic","separacion/pinzas",7.8],["~/separacion-pinzas-d","metal","clic","separacion/pinzas",2.7],["~/separacion-pinzas-e","metal","clic","separacion/pinzas",7.2],["~/separacion-piseta-b","plastico","apretar","separacion/piseta",14.9],["~/separacion-piseta-c","plastico","apretar","separacion/piseta",14.5],["~/separacion-piseta-d","plastico","apretar","separacion/piseta",13.7],["~/separacion-piseta-e","plastico","apretar","separacion/piseta",27.4],["~/separacion-polvo-b","granos","verter","separacion/polvo",20],["~/separacion-polvo-c","granos","verter","separacion/polvo",11.1],["~/separacion-polvo-d","granos","verter","separacion/polvo",20],["~/separacion-polvo-e","granos","verter","separacion/polvo",20],["~/separacion-rotura-b","porcelana","romper","separacion/rotura",9.8],["~/separacion-rotura-c","porcelana","romper","separacion/rotura",5.3],["~/separacion-rotura-d","porcelana","romper","separacion/rotura",4.3],["~/separacion-rotura-e","porcelana","romper","separacion/rotura",7.8],["~/separacion-tela-b","metal","golpe suave","separacion/tela",13.5],["~/separacion-tela-c","metal","golpe suave","separacion/tela",13.9],["~/separacion-tela-d","metal","golpe suave","separacion/tela",13.3],["~/separacion-verter-b","agua","verter","separacion/verter",20],["~/separacion-verter-c","agua","verter","separacion/verter",20],["~/separacion-verter-d","agua","verter","separacion/verter",20],["~/separacion-verter-e","agua","verter","separacion/verter",20],["~/termometro-bulbo-b","vidrio","golpe suave","termometro/bulbo",9],["~/termometro-bulbo-c","vidrio","golpe suave","termometro/bulbo",6.6],["~/termometro-bulbo-d","vidrio","golpe suave","termometro/bulbo",7.2],["~/termometro-bulbo-e","vidrio","golpe suave","termometro/bulbo",4.7],["~/termometro-hervor-b","agua","burbujear","termometro/hervor",20],["~/termometro-hervor-c","agua","burbujear","termometro/hervor",20],["~/termometro-hervor-d","agua","burbujear","termometro/hervor",20],["~/termometro-minuto-b","plastico","clic","termometro/minuto",8],["~/termometro-minuto-c","plastico","clic","termometro/minuto",7.2],["~/termometro-minuto-d","plastico","clic","termometro/minuto",4.5],["~/termometro-pinza-b","metal","clic","termometro/pinza",12.5],["~/termometro-pinza-c","metal","clic","termometro/pinza",8],["~/termometro-pinza-d","metal","clic","termometro/pinza",9.2],["~/termometro-rotura-b","vidrio","romper","termometro/rotura",3.3],["~/termometro-rotura-c","vidrio","romper","termometro/rotura",8.6],["~/termometro-rotura-d","vidrio","romper","termometro/rotura",5.6],["~/termometro-servir-b","agua","verter","termometro/servir",20],["~/termometro-servir-c","agua","verter","termometro/servir",20],["~/termometro-servir-d","agua","verter","termometro/servir",20],["~/termometro-soporte-b","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-c","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-d","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-e","metal","deslizar","termometro/soporte",20],["~/termometro-vaso-b","vidrio","golpe suave","termometro/vaso",2.9],["~/termometro-vaso-c","vidrio","golpe suave","termometro/vaso",8.8],["~/termometro-vaso-d","vidrio","golpe suave","termometro/vaso",2.7],["~/termometro-vaso-e","vidrio","golpe suave","termometro/vaso",8.4],["~/vacunas-antibiotico-b","plastico","sacudir","vacunas/antibiotico",6.6],["~/vacunas-antibiotico-c","plastico","sacudir","vacunas/antibiotico",10.2],["~/vacunas-antibiotico-d","plastico","sacudir","vacunas/antibiotico",9.2],["~/vacunas-antibiotico-e","plastico","sacudir","vacunas/antibiotico",6.2],["~/vacunas-boton-b","pantalla","tocar","vacunas/boton",2.3],["~/vacunas-boton-c","pantalla","tocar","vacunas/boton",2.9],["~/vacunas-boton-d","pantalla","tocar","vacunas/boton",7.4],["~/vacunas-boton-e","pantalla","tocar","vacunas/boton",2.3],["~/vacunas-contagio-b","pantalla","aviso","vacunas/contagio",2.5],["~/vacunas-contagio-c","pantalla","aviso","vacunas/contagio",2.5],["~/vacunas-contagio-d","pantalla","aviso","vacunas/contagio",7.8],["~/vacunas-contagio-e","pantalla","aviso","vacunas/contagio",2.7],["~/vacunas-tarjeta-b","papel","golpe suave","vacunas/tarjeta",4.3],["~/vacunas-tarjeta-c","papel","golpe suave","vacunas/tarjeta",8.6],["~/vacunas-tarjeta-d","papel","golpe suave","vacunas/tarjeta",9.4],["~/vacunas-tarjeta-e","papel","golpe suave","vacunas/tarjeta",11.9],["sonidos-piezas/burbuja","agua","burbuja","prensa-jeringas/burbuja",13.2],["sonidos-piezas/embolo","hule","frotar","prensa-jeringas/embolo",8.9],["sonidos-piezas/gotero","agua","gotear","ph/gota",4.1],["sonidos-piezas/manguera","plastico","golpe suave","prensa-jeringas/manguera",2],["sonidos-piezas/papel","papel","doblar","separacion/papel",12.9],["sonidos-piezas/polvo","granos","verter","separacion/polvo",17],["sonidos-piezas/resorte","metal","estirar","dinamometro/resorte",10.6],["sonidos-piezas/termometro","vidrio","golpe suave","termometro/bulbo",5.3],["sonidos-piezas/tira","papel","golpe suave","ph/tira",3.4],["sonidos-piezas/trapo","tela","frotar","prensa-jeringas/trapo",10.6]],Tg=xM.map(([n,e,t,i,r])=>({archivo:n.replace("~/","sala-sonidos/candidatos/"),material:e,accion:t,origen:i,kb:r}));var Eg=[];var yM=.6,MM=.04,SM={clic:"interruptor",golpe:"tope","golpe suave":"tope",gotear:"gota",crujir:"crujido"},TM=()=>performance.now()/1e3,Ld=[],Rr={},Id=new Map,bn=Mg({reloj:TM,encendido:dg});function Ag(){Rr=yg(Qi,Tg,[...Eg,...Ld]);for(let n of Id.values())n._declarar()}Ag();function Rg(n){let e=[...new Set((n||[]).filter(t=>typeof t=="string"))].sort();e.join("|")!==Ld.join("|")&&(Ld=e,Ag())}var EM=()=>({...Rr});var Po=[],wM=!1,Dd=!1,Pc=0,wg=0;function Cg(n){let e=Pc?Math.min(.25,(n-Pc)/1e3):0;Pc=n;let t=wM||typeof document<"u"&&document.hidden;for(let i of Po){let r=0;if(!t)try{r=i.fuente()}catch{r=0}let a=Rr[i.ev],{accion:s}=Ar(Qi[i.ev]),{nivel:o,golpes:l}=Sg(i.estado,r,e,i.curva,i.clase);if(i.clase==="continuo"){let c=bn.nivel(i.ev,{sonido:a?.archivo||null,accion:s,nivel:o});i.archivo&&i.archivo!==a?.archivo&&Rc(i.archivo,!1,0),i.archivo=a?.archivo||null,i.archivo&&Rc(i.archivo,c>0,c)}else for(let c=0;c<l;c++)i.S.suena(i.hecho)}Po.length?requestAnimationFrame(Cg):(Dd=!1,Pc=0)}function Pg({pieza:n,paso:e}){e&&(bn.ponerPaso(e),wg||(wg=setInterval(()=>bn.marcarPaso(),100)));let t=Object.keys(Qi).filter(s=>s.startsWith(n+"/"));t.length||console.warn(`Caquiztli: la pieza «${n}» no tiene eventos en kit/sonidos/eventos.js`);let i=s=>s.slice(n.length+1),r={_declarar(){let s={};for(let o of t){let l=Rr[o],{accion:c}=Ar(Qi[o]),u=rr[c];s[i(o)]={archivo:l?.archivo,gan:yM,varia:u.clase==="continuo"?0:MM,cada:0,continuo:u.clase==="continuo",respaldo:SM[c]}}mg(n,s)},suena(s,{fuerza:o=1}={}){let l=n+"/"+s;if(!Qi[l])return a(l);let c=Rr[l],{accion:u}=Ar(Qi[l]),h=bn.pedir(l,{sonido:c?.archivo||null,accion:u});return h.sono&&fg(l,o),h.sono},mueve(s,o,l){let c=n+"/"+s;if(!Qi[c])return a(c);let u=Rr[c],{accion:h}=Ar(Qi[c]),m=bn.pedir(c,{sonido:u?.archivo||null,accion:h});return m.sono&&vg(c,o,l),m.sono},seguir(s,o,{curva:l=[0,0,1,1]}={}){let c=n+"/"+s;if(!Qi[c])return a(c),()=>{};let u=rr[Ar(Qi[c]).accion].clase,h={S:r,ev:c,hecho:s,fuente:o,curva:l,clase:u,estado:{acum:0},archivo:null};return Po.push(h),!Dd&&typeof requestAnimationFrame<"u"&&(Dd=!0,requestAnimationFrame(Cg)),()=>{let m=Po.indexOf(h);m>=0&&Po.splice(m,1);let p=Rr[c];u==="continuo"&&(bn.nivel(c,{sonido:p?.archivo||null,accion:Ar(Qi[c]).accion,nivel:0}),p?.archivo&&Rc(p.archivo,!1,0))}},eventos:()=>t.slice(),eleccion:()=>Object.fromEntries(t.map(s=>[s,Rr[s]?.archivo||null])),registro:bn.registro,vaciarRegistro:bn.vaciar,quitar(){Id.delete(n)}};function a(s){return bn.pedir(s,{sonido:null,accion:"golpe",declarado:!1}),console.warn(`Caquiztli: «${s}» no está declarado en kit/sonidos/eventos.js`),!1}return Id.set(n,r),r._declarar(),r}Rg(vn("sonidosVetados"));aa(n=>Rg(n.valor),"sonidosVetados");window.__caquiztli={registro:bn.registro,vaciar:bn.vaciar,eleccion:EM};var AM=1.25,RM=160;function Lg({holgura:n=1.25,cuadros:e=160}={}){AM=Math.max(1,n),RM=Math.max(8,e|0)}var Lc=["ligera","media","alta"],Ic={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},CM=1e3/24,PM=1e3/12,LM=45,IM=250,DM=3e3;function NM(n){try{let e=n?.getExtension("WEBGL_debug_renderer_info");return String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n?.getParameter(n.RENDERER)||"")}catch{return""}}var FM=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,UM=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function OM(){try{let n=document.createElement("canvas");n.width=n.height=1;let e=n.getContext("webgl2")||n.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function zM({gl:n,nav:e=globalThis.navigator||{}}={}){let t=NM(n),i=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",o="equipo con memoria y tarjeta suficientes";return FM.test(t)?(s="ligera",o=`dibujo por software (${t})`):i&&i<=2?(s="ligera",o=`memoria de ${i} GB`):UM.test(t)?(s="ligera",o=`tarjeta de gama baja (${t})`):(i&&i<=4||r<=4||a)&&(s="media",o=a?"ahorro de datos":i&&i<=4?`memoria de ${i} GB`:`${r} núcleos`),{nivel:s,razon:o,gpu:t,mem:i??null,nucleos:r}}function Ig({renderer:n,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let i=new URLSearchParams(t).get("calidad"),r=i||vn("calidad"),a=Lc.includes(r)?r:!i&&r==="deluxe"?"alta":null,s=zM({gl:n?.getContext?.()||OM()}),o={nivel:a||s.nivel,forzada:!!a,deteccion:s,historia:[{nivel:a||s.nivel,razon:a?new URLSearchParams(t).get("calidad")?"?calidad= en el enlace":"ajustes del aparato":s.razon,t:0}],get p(){return Ic[o.nivel]},dpr(v=globalThis.devicePixelRatio||1){return Math.min(v,Ic[o.nivel].dpr)},dprCampo(v=globalThis.devicePixelRatio||1){return Math.min(v,Ic[o.nivel].dprCampo)},poner:m,bajar:p,cuadro:d,cps:0},l=0,c=[],u=0;function h(v=!1){let g=Ic[o.nivel];if(Lg({holgura:g.holgura,cuadros:g.cuadros}),!v)try{e?.(g,o)}catch(f){console.warn("calidad:",f)}}function m(v,g=""){return!Lc.includes(v)||v===o.nivel?!1:(o.nivel=v,o.historia.push({nivel:v,razon:g,t:Math.round(performance.now())}),h(),!0)}function p(v="cuadros lentos"){let g=Lc.indexOf(o.nivel);return g>0?m(Lc[g-1],v):!1}function d(v=performance.now()){let g=v-l;if(l=v,!(g>0)||g>IM||(c.push(g),c.length<LM))return;let f=[...c].sort((x,S)=>x-S),b=f[f.length>>1];o.cps=Math.round(1e3/b),c=[],!(o.forzada||v-u<DM)&&(b>PM&&o.nivel!=="ligera"?(u=v,m("ligera",`${o.cps} cuadros por segundo`)):b>CM&&(u=v,p(`${o.cps} cuadros por segundo`)))}return h(!0),globalThis.__calidad=o,o}var $t={titulo:"Ajustes",sub:"De este aparato · nada sale de aquí",listo:"Listo",restablecer:"Restablecer todo",preparar:"Preparar para proyector",deshacer:"Deshacer «Preparar para proyector»",grupos:{ver:"Ver",mano:"Mano y sonido",laboratorio:"Laboratorio",clase:"Clase"},avanzadas:"Opciones avanzadas",probar:"Probar sonido",privacidad:"Se recuerda la ciudad que elegiste, solo en este aparato. Tu ubicación no se guarda ni se envía.",ubicacion:"Usar mi ubicación",buscando:"Buscando la altitud…",sinAltitud:"Tu aparato no dio la altitud: elige tu ciudad.",vetos:n=>`Sala de vetos (autor) · ${n} vetado${n===1?"":"s"}`},BM={suave:"Suave",cristal:"Cristal",holograma:"Holograma"},Dg=[{g:"ver",k:"letraGrande",nombre:"Letra",tipo:"si-no",si:"Grande",no:"Normal"},{g:"ver",k:"altoContraste",nombre:"Contraste",tipo:"si-no",si:"Alto",no:"Normal"},{g:"ver",k:"colores",nombre:"Colores",tipo:"lista",textos:{normal:"Normal","rojo-verde":"Rojo y verde se confunden","azul-amarillo":"Azul y amarillo se confunden"},nota:"Cada estado lleva además su forma (✓ ✕ ⚠ ●)."},{g:"ver",k:"reducirMovimiento",nombre:"Movimiento",tipo:"lista",textos:{auto:"Como mi aparato",si:"Reducido",no:"Completo"},nota:"Reducido: disolvencias en vez de vuelos. La física no cambia."},{g:"mano",k:"estiloMano",nombre:"Estilo de mano",tipo:"lista",textos:BM},{g:"mano",k:"volumen",nombre:"Volumen",tipo:"volumen"},{g:"mano",k:"sonidosVetados",nombre:"Vetos",tipo:"vetos",soloAutor:!0},{g:"laboratorio",k:"ciudad",nombre:"¿Dónde estás?",tipo:"lugar"},{g:"laboratorio",k:"calidad",nombre:"Calidad",tipo:"lista",avanzada:!0,textos:{auto:"Automática",ligera:"Ligera",media:"Media",alta:"Alta",deluxe:"Deluxe"},nota:"Automática: la pieza baja lo que se ve si el aparato no puede, nunca lo que se hace. Forzar un nivel lo deja quieto."},{g:"clase",k:"modoClase",nombre:"Modo clase",tipo:"si-no",si:"Encendido",no:"Apagado",nota:"Pantalla completa, letra de proyector y sin la mano en pantalla; flechas, Re Pág/Av Pág o control de presentaciones."}],Ug=n=>!!gn[n],kM=(n,e)=>Ug(n)&&gn[n].valida(e),Ng=n=>n.textos?Object.keys(n.textos).filter(e=>kM(n.k,e)):n.tipo==="si-no"?[!0,!1]:[],Fg=new WeakSet;function GM(n=document.documentElement){Fg.has(n)||(Fg.add(n),ng(n))}async function VM(){try{return(await import("./parte-6HVQ4IYQ.js")).lugaresParaElegir().map(e=>({id:e.id,nombre:e.nombre+(e.estado&&e.tipo!=="alcaldia"?", "+e.estado:""),altitud:e.altitud_m,grupo:e.tipo}))}catch{return[["cdmx","Ciudad de México",2240],["toluca","Toluca",2660],["puebla","Puebla",2135],["guadalajara","Guadalajara",1566],["monterrey","Monterrey",540],["merida","Mérida",9],["veracruz","Veracruz",10]].map(([n,e,t])=>({id:n,nombre:e,altitud:t}))}}var jM=0;function Og(n={}){let e=new URLSearchParams(location.search),t=n.autor??e.has("autor"),i="cv-ajustes-"+ ++jM;GM();let r=[],a=null,s="ver",o=null;VM().then(_=>{r=_,p()});let l=document.createElement("button");l.type="button",l.className="cv-aj-boton",l.setAttribute("aria-haspopup","dialog"),l.setAttribute("aria-controls",i),l.innerHTML=`<span aria-hidden="true">⚙</span> ${$t.titulo}`,l.addEventListener("click",()=>x()),n.boton?.append(l);let c=document.createElement("div");c.className="cv-aj-velo",c.hidden=!0;let u=document.createElement("section");u.className="cv-aj",u.id=i,u.hidden=!0,u.setAttribute("role","dialog"),u.setAttribute("aria-modal","true"),u.setAttribute("aria-labelledby",i+"-t"),u.innerHTML=`
    <div class="cv-aj-asa" aria-hidden="true"></div>
    <header class="cv-aj-cabeza"><h2 id="${i}-t">${$t.titulo}<small>${$t.sub}</small></h2><button type="button" class="cv-aj-listo">${$t.listo}</button></header>
    <div class="cv-aj-cuerpo">
      <button type="button" class="cv-aj-preparar" aria-pressed="false"></button>
      <div class="cv-aj-pestanas" role="tablist">${["ver","mano","laboratorio"].map(_=>`<button type="button" role="tab" data-g="${_}">${$t.grupos[_]}</button>`).join("")}</div>
      <div class="cv-aj-lista"></div>
    </div>
    <footer class="cv-aj-pie"><button type="button" class="cv-aj-restablecer">${$t.restablecer}</button></footer>`,document.body.append(c,u);let h=u.querySelector(".cv-aj-lista");function m(_){let E=vn(_.k),C="",D="";if(_.tipo==="si-no")C=E?_.si:_.no,D=`<div class="cv-aj-seg" role="group" aria-label="${_.nombre}">${[!1,!0].map(R=>`<button type="button" data-v="${R}" aria-pressed="${E===R}">${R?_.si:_.no}</button>`).join("")}</div>`;else if(_.tipo==="lista")C=_.textos[E]??String(E),D=`<div class="cv-aj-seg" role="group" aria-label="${_.nombre}">${Ng(_).map(R=>`<button type="button" data-v="${R}" aria-pressed="${E===R}">${_.textos[R]}</button>`).join("")}</div>`;else if(_.tipo==="volumen")C=E===0?"Sin sonido":Math.round(E*100)+" %",D=`<input type="range" min="0" max="1" step="0.05" value="${E}" aria-label="Volumen" data-vol>${n.alSonar?`<button type="button" class="cv-aj-chico" data-probar>${$t.probar}</button>`:""}`;else if(_.tipo==="lugar"){let R=vn("altitud"),H=E===null?null:r.find(V=>V.id===E),F=E===null&&R!==null;C=H?`${H.nombre} · ${H.altitud} m`:F?`${R} m`:"El de cada práctica",D=`<select aria-label="Ciudad o alcaldía"><option value="">El de cada práctica</option>${r.map(V=>`<option value="${V.id}"${V.id===E?" selected":""}>${V.nombre} (${V.altitud} m)</option>`).join("")}<option value="otra"${F?" selected":""}>Otra altitud…</option></select>
        <label class="cv-aj-otra"${F?"":" hidden"}>Altitud (metros sobre el nivel del mar) <input type="number" inputmode="numeric" min="-100" max="5000" step="1" value="${R??""}" data-altitud></label>
        <button type="button" class="cv-aj-chico" data-ubicacion>${$t.ubicacion}</button><p class="cv-aj-nota">${$t.privacidad}</p>`}else _.tipo==="vetos"&&(C=$t.vetos(E.length),D=`<p class="cv-aj-nota">Oír lo que eligió el motor y vetar lo que suene mal. Solo Gato.</p><a class="cv-aj-chico" href="${new URL("../sala-sonidos/",new URL("../../kit/ajustes-pantalla.js",import.meta.url).href)}">Abrir la sala</a>`);return`<div class="cv-aj-ajuste" data-k="${_.k}">
      <button type="button" class="cv-aj-renglon" aria-expanded="false"><span class="cv-aj-nombre">${_.nombre}</span><span class="cv-aj-valor">${C}</span></button>
      <div class="cv-aj-opciones">${D}${_.nota?`<p class="cv-aj-nota">${_.nota}</p>`:""}</div></div>`}function p(){let _=new Set([...h.querySelectorAll(".cv-aj-ajuste.abierto")].map(D=>D.dataset.k)),E=document.activeElement?.closest?.(".cv-aj-ajuste")?.dataset.k;h.innerHTML=Object.keys($t.grupos).map(D=>{let R=Dg.filter(V=>V.g===D&&Ug(V.k)&&(!V.soloAutor||t)),H=R.filter(V=>!V.avanzada),F=R.filter(V=>V.avanzada);return R.length?`<div class="cv-aj-grupo" data-g="${D}"><h3>${$t.grupos[D]}</h3>${H.map(m).join("")}
        ${F.length?`<details class="cv-aj-avanzadas"${F.some(V=>_.has(V.k))?" open":""}><summary>${$t.avanzadas}</summary>${F.map(m).join("")}</details>`:""}</div>`:""}).join("");for(let D of _)d(D);for(let D of u.querySelectorAll(".cv-aj-pestanas button"))D.setAttribute("aria-selected",String(D.dataset.g===s));h.dataset.g=s;let C=u.querySelector(".cv-aj-preparar");C.textContent=a?$t.deshacer:$t.preparar,C.setAttribute("aria-pressed",String(!!a)),E&&h.querySelector(`.cv-aj-ajuste[data-k="${E}"] .cv-aj-renglon`)?.focus({preventScroll:!0})}function d(_,E=!0){let C=h.querySelector(`.cv-aj-ajuste[data-k="${_}"]`);C&&(C.classList.toggle("abierto",E),C.querySelector(".cv-aj-renglon").setAttribute("aria-expanded",String(E)))}let v=_=>Dg.find(E=>E.k===_);h.addEventListener("click",_=>{let E=_.target,C=E.closest(".cv-aj-ajuste");if(!C)return;let D=C.dataset.k;if(E.closest(".cv-aj-renglon"))return d(D,!C.classList.contains("abierto"));let R=E.closest(".cv-aj-seg button");if(R){let H=R.dataset.v;os(D,H==="true"?!0:H==="false"?!1:H);return}if(E.matches("[data-probar]"))return n.alSonar?.();if(E.matches("[data-ubicacion]"))return g(E)}),h.addEventListener("change",_=>{let E=_.target;if(E.matches("select")){if(E.value==="otra"){E.parentElement.querySelector(".cv-aj-otra").hidden=!1,E.parentElement.querySelector("[data-altitud]").focus();return}Er({ciudad:E.value===""?null:E.value,altitud:null})}E.matches("[data-altitud]")&&E.value!==""&&Er({ciudad:null,altitud:Math.round(+E.value)})}),h.addEventListener("input",_=>{let E=_.target;E.matches("[data-vol]")&&os("volumen",+E.value)});function g(_){if(!navigator.geolocation){_.textContent=$t.sinAltitud;return}_.textContent=$t.buscando,navigator.geolocation.getCurrentPosition(E=>{let C=E.coords.altitude;if(C==null||!r.length){_.textContent=$t.sinAltitud;return}let D=r.reduce((R,H)=>Math.abs(H.altitud-C)<Math.abs(R.altitud-C)?H:R);Er({ciudad:D.id,altitud:null})},()=>{_.textContent=$t.sinAltitud},{enableHighAccuracy:!1,timeout:15e3,maximumAge:6e5})}for(let _ of u.querySelectorAll(".cv-aj-pestanas button"))_.addEventListener("click",()=>{s=_.dataset.g,p()});u.querySelector(".cv-aj-preparar").addEventListener("click",()=>{if(a)Er(a),a=null;else{let _={modoClase:!0,letraGrande:!0,altoContraste:!0};a=Object.fromEntries(Object.keys(_).map(E=>[E,vn(E)])),Er(_)}p()}),u.querySelector(".cv-aj-restablecer").addEventListener("click",()=>{a=null,ig()}),u.querySelector(".cv-aj-listo").addEventListener("click",()=>S()),c.addEventListener("click",()=>S());let f=aa(()=>{u.hidden||p()});function b(_){if(!!u.hidden){_.key===","&&!_.ctrlKey&&!_.metaKey&&!_.altKey&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||"")&&!document.activeElement?.isContentEditable&&(_.preventDefault(),x());return}if(_.key==="Escape"){_.preventDefault(),S();return}let C=[...u.querySelectorAll(".cv-aj-preparar, .cv-aj-renglon, .cv-aj-listo, .cv-aj-restablecer")].filter(R=>R.checkVisibility?R.checkVisibility():!!R.offsetParent),D=C.indexOf(document.activeElement);if(["ArrowDown","PageDown","ArrowUp","PageUp"].includes(_.key)&&!/^(INPUT|SELECT)$/.test(document.activeElement?.tagName||"")){_.preventDefault();let R=_.key==="ArrowDown"||_.key==="PageDown"?1:-1,H=C[(D+R+C.length)%C.length];H?.focus(),H?.scrollIntoView({block:"nearest"})}if((_.key==="ArrowLeft"||_.key==="ArrowRight")&&document.activeElement?.classList.contains("cv-aj-renglon")){let R=v(document.activeElement.closest(".cv-aj-ajuste").dataset.k),H=R&&Ng(R);if(!H?.length)return;_.preventDefault();let F=H.indexOf(vn(R.k));os(R.k,H[(F+(_.key==="ArrowRight"?1:-1)+H.length)%H.length])}}document.addEventListener("keydown",b);function x(_){_&&$t.grupos[_]&&(s=_==="clase"?"ver":_),o=document.activeElement,p(),c.hidden=!1,u.hidden=!1,_==="mano"&&d("volumen"),requestAnimationFrame(()=>u.classList.add("abierto"));let E=_&&h.querySelector(`.cv-aj-grupo[data-g="${_}"] .cv-aj-renglon`);(E||u.querySelector(".cv-aj-renglon"))?.focus({preventScroll:!0}),E?.scrollIntoView({block:"nearest"}),u.dispatchEvent(new CustomEvent("cv-ajustes-abierto",{bubbles:!0}))}function S(){u.hidden||(u.classList.remove("abierto"),c.hidden=!0,setTimeout(()=>{u.classList.contains("abierto")||(u.hidden=!0)},Eo()?0:220),(o instanceof HTMLElement?o:l).focus?.({preventScroll:!0}),u.dispatchEvent(new CustomEvent("cv-ajustes-cerrado",{bubbles:!0})))}function y(){f(),document.removeEventListener("keydown",b),l.remove(),c.remove(),u.remove()}return e.has("ajustes")&&x(e.get("ajustes")||void 0),{abrir:x,cerrar:S,quitar:y,panel:u,boton:l}}var Wt={k:.09,n:.5,cLlave:.05,cSal:1.2,vMin:.25,anchoMm:22,tiraMm:.5,flujo:2,gota:7,capacidadPapel:70,difusion:.02},Nd=Math.round(Wt.anchoMm/Wt.tiraMm);function Dc(n=Wt.n){return{V:1,n,minV:1,despegada:!1,recuperada:!1}}function zg(n,e,t){let i=Wt.k*(n.n/n.V-e)*t;return n.V=Math.min(1,Math.max(Wt.vMin,n.V+i)),n.minV=Math.min(n.minV,n.V),n.V<.9&&(n.despegada=!0),n.despegada&&n.V>=.999&&(n.recuperada=!0),n}function Nc(){return{c:new Float32Array(Nd).fill(Wt.cLlave),charco:0,cCharco:Wt.cLlave,papel:{puesto:!1,mojado:0},gotas:0}}function Bg(n,e){let t=Wt.gota;n.cCharco=(n.cCharco*n.charco+e*t)/(n.charco+t),n.charco+=t,n.gotas++}function kg(n,e){let t=n.c,i=t.length,r=0;if(n.papel.puesto&&n.papel.mojado<1&&n.charco>0&&(r=Wt.flujo),r>0){let s=Math.min(1,r*e),o=r*e;for(let l=i-1;l>0;l--)t[l]+=s*(t[l-1]-t[l]);t[0]+=s*(n.cCharco-t[0]),n.charco=Math.max(0,n.charco-o),n.papel.mojado=Math.min(1,n.papel.mojado+o/Wt.capacidadPapel)}let a=Wt.difusion*e;if(a>0){let s=Float32Array.from(t);for(let o=0;o<i;o++)t[o]+=a*((s[o-1]??s[o])-2*s[o]+(s[o+1]??s[o]))}return r}function Fc(n,e){let t=Math.max(0,Math.min(Nd-1,e/Wt.tiraMm-.5)),i=Math.floor(t),r=t-i;return n.c[i]*(1-r)+n.c[Math.min(Nd-1,i+1)]*r}var vi={archivos:{ligera:"fotos/campo-1024.webp",alta:"fotos/campo-1600.webp",deluxe:"fotos/campo-1600.webp"},centro:[651.65,650.9],radio:600.35,radioUm:225,orilla:1.02,credito:"Foto: Trương Minh Khải · CC BY 4.0"},ar=46,HM={A:{color:1,puntos:[195,567,225,565,255,580,300,608,350,640,400,672,440,690,465,713,490,722,512,722,517,745,540,770,575,793,605,812,618,826,605,850,597,882,570,875,540,858,480,838,440,825,420,805,380,775,330,742,280,715,235,697,205,675,183,650,170,630,175,600]},B:{color:1,puntos:[535,655,560,660,600,680,650,705,700,735,730,765,735,790,732,835,728,848,700,842,660,828,618,826,605,812,575,793,540,770,517,745,512,722,528,700,532,675]},C:{color:1.25,puntos:[730,765,760,758,815,770,825,780,830,800,860,830,920,865,985,903,978,960,972,985,950,990,910,972,880,960,848,955,820,925,770,890,735,855,728,848,732,835,735,790]},D:{color:1.15,puntos:[320,452,350,458,400,485,460,515,520,530,560,555,620,585,680,620,730,650,790,690,822,715,818,745,815,770,760,758,730,765,700,735,650,705,600,680,560,660,535,655,525,648,505,637,470,635,460,620,420,590,370,555,325,522,300,492,298,480,305,462]},E:{color:1,puntos:[618,826,660,828,700,842,728,848,735,855,770,890,820,925,848,955,845,1018,800,1013,770,1008,735,1010,715,985,680,960,640,940,605,910,597,882,605,850]},F:{color:.08,puntos:[440,835,480,838,540,858,570,875,597,882,605,910,640,940,680,960,715,985,735,1010,725,1040,720,1068,690,1062,640,1045,580,1010,520,985,500,965,460,930,420,895,415,885,430,870,438,850]},G:{color:1.05,puntos:[60,600,100,612,150,625,170,630,183,650,205,675,235,697,280,715,330,742,380,775,420,805,440,825,438,850,430,870,415,885,380,885,330,860,270,825,210,797,185,787,140,755,90,717,58,698]}},Gg=vi.radioUm/vi.radio,WM=(n,e)=>[(n-vi.centro[0])*Gg,-(e-vi.centro[1])*Gg],ca=Object.fromEntries(Object.entries(HM).map(([n,e])=>{let t=[];for(let i=0;i<e.puntos.length;i+=2)t.push(WM(e.puntos[i],e.puntos[i+1]));return[n,{id:n,color:e.color,contorno:t.reverse()}]}));function Fd(n,e,t){let i=!1;for(let r=0,a=n.length-1;r<n.length;a=r++){let[s,o]=n[r],[l,c]=n[a];o>t!=c>t&&e<(l-s)*(t-o)/(c-o)+s&&(i=!i)}return i}var Vg=[.004,.0135,.003],jg=[["El campo","Foto real a 400× de cebolla morada. Trương Minh Khải, Wikimedia Commons, CC BY 4.0. Recortada y reducida.","https://commons.wikimedia.org/wiki/File:Plasmolysis_of_red_onion_(Allium_cepa)_cells.jpg"],["El color está en la vacuola","Collings (2019), Plants 8: 596.","https://doi.org/10.3390/plants8120596"],["La vacuola ocupa hasta 90 %","BioNumbers 108542, de Nobel (2005).","https://bionumbers.hms.harvard.edu/bionumber.aspx?id=108542"],["El citoplasma en red, pegado a la membrana","Reuzeau y otros (1997), Protoplasma 199: 173. Leído: el resumen. Aquí la red se dibuja más gruesa de lo que es.","https://doi.org/10.1007/BF01294505"],["Los cordones que la cruzan","Oparka y otros (1990), Planta 180: 555. Leído: el resumen.","https://doi.org/10.1007/BF02411454"],["Los hilos entre membrana y pared","Lang-Pauluzzi (2000), Journal of Microscopy 198: 188. Leído: el resumen.","https://doi.org/10.1046/j.1365-2818.2000.00677.x"],["Las fibras cruzadas de la pared","Zhang y otros (2016), The Plant Journal 85. Leído: el resumen.","https://doi.org/10.1111/tpj.13102"]];function Hg(n){n.colorSpace=Pn,n.generateMipmaps=!0,n.minFilter=Gi,n.magFilter=Dt,n.wrapS=n.wrapT=Mr,n.anisotropy=4;let e=n.image?.width||1024;return{uFoto:{value:n},uBorroso:{value:9},uRadio:{value:vi.radioUm},uMedia:{value:vi.radioUm*vi.orilla},uPorUm:{value:e/(2*vi.radioUm*vi.orilla)}}}var Ud=`
uniform sampler2D uFoto; uniform float uBorroso, uRadio, uMedia, uPorUm;
vec3 campo(vec2 um) {                                                        // um: micrómetros en la muestra
  float r = length(um); vec2 uv = um / (2. * uMedia) + .5; vec3 c;
  if (uBorroso < .25) c = texture2D(uFoto, uv).rgb;
  else { c = vec3(0.); float lod = max(0., log2(uBorroso * uPorUm * .55)); for (int i = 0; i < 16; i++) { float a = float(i) * 2.39996, k = sqrt((float(i) + .5) / 16.) * uBorroso; c += textureLod(uFoto, uv + vec2(cos(a), sin(a)) * k / (2. * uMedia), lod).rgb; } c /= 16.; }
  float orilla = 1. - smoothstep(uRadio - 1.2, uRadio + .6, r);               // el diafragma del ocular corta el campo
  return c * orilla * mix(1., .86, smoothstep(.72, 1., r / uRadio));
}`;function Wg(n){let e=document.createElement("canvas");e.width=e.height=512;let t=new Wr(e);t.colorSpace=Pn,t.generateMipmaps=!1,t.minFilter=Dt;let i={uMascara:{value:t},uCaja:{value:new pt(0,0,1,1)},uAbre:{value:0},uLejos:{value:0}},r=vi.radioUm*14,a=new _t(new ki(r,r),new ei({transparent:!0,depthWrite:!1,side:kt,uniforms:{...n,...i},vertexShader:"varying vec2 vUm; void main() { vUm = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Ud+`uniform sampler2D uMascara; uniform vec4 uCaja; uniform float uAbre, uLejos; varying vec2 vUm;
      void main() { vec2 q = (vUm - uCaja.xy) / uCaja.zw; float d = all(greaterThan(q, vec2(0.))) && all(lessThan(q, vec2(1.))) ? texture2D(uMascara, q).r : 0.;
        gl_FragColor = vec4(campo(vUm) * mix(1., .55, uLejos), 1. - d * uAbre); }`}));a.renderOrder=20,a.frustumCulled=!1;function s(o){let l=ca[o].contorno,c=l.map(f=>f[0]),u=l.map(f=>f[1]),h=6,m=Math.min(...c)-h,p=Math.min(...u)-h,d=Math.max(...c)-m+h,v=Math.max(...u)-p+h,g=e.getContext("2d");g.fillStyle="#000",g.fillRect(0,0,512,512),g.beginPath(),l.forEach((f,b)=>{let x=(f[0]-m)/d*512,S=(1-(f[1]-p)/v)*512;b?g.lineTo(x,S):g.moveTo(x,S)}),g.closePath(),g.fillStyle="#fff",g.fill(),i.uCaja.value.set(m,p,d,v),t.needsUpdate=!0}return{malla:a,recortar:s,...i}}function Od(n,e){if(e===Wh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===is||e===xo){let t=n.getIndex();if(t===null){let a=[],s=n.getAttribute("position");if(s!==void 0){for(let o=0;o<s.count;o++)a.push(o);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===is)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(r),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function qg(n){let e=new Map,t=new Map,i=n.clone();return Xg(n,i,function(r,a){e.set(a,r),t.set(r,a)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),o=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),i}function Xg(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Xg(n.children[i],e.children[i],t)}var Uc=class extends An{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Oc(t,nt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Oc(t,nt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new rp(t)})}load(e,t,i,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=tr.extractUrlBase(e);s=tr.resolveURL(c,this.path)}else s=tr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Xa(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(u){t(u),a.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Zg){try{s[nt.KHR_BINARY_GLTF]=new ap(e)}catch(h){r&&r(h);return}a=JSON.parse(s[nt.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new dp(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,s[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let h=a.extensionsUsed[u],m=a.extensionsRequired||[];switch(h){case nt.KHR_MATERIALS_UNLIT:s[h]=new Vd;break;case nt.KHR_DRACO_MESH_COMPRESSION:s[h]=new sp(a,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:s[h]=new op;break;case nt.KHR_MESH_QUANTIZATION:s[h]=new lp;break;default:m.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,a){i.parse(e,t,r,a)})}};function qM(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Bt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gd=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,u=new Ne(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Di);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Yr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ho(u),c.distance=h;break;case"spot":c=new uo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Nn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,a=i.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},Vd=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return $i}extendParams(e,t,i){let r=[];e.color=new Ne(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Di),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",a.baseColorTexture,ir))}return Promise.all(r)}},jd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Hd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(a,a)}return Promise.all(r)}},Wd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}},qd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Xd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Di)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,ir)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},Yd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let a=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(a[0],a[1],a[2],Di),Promise.all(r)}},$d=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Zd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let a=i.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(a[0],a[1],a[2],Di),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,ir)),Promise.all(r)}},Qd=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}},ep=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},tp=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},ip=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,s.source,l)}},np=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,s.source,l)}},Oc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,m=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,h,m,r.mode,r.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(u*h);return s.decodeGltfBuffer(new Uint8Array(p),u,h,m,r.mode,r.filter),p})})}else return null}},rp=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==en.TRIANGLES&&c.mode!==en.TRIANGLE_STRIP&&c.mode!==en.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=i.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],m=c[0].count,p=[];for(let d of h){let v=new Ue,g=new A,f=new Ht,b=new A(1,1,1),x=new jr(d.geometry,d.material,m);for(let y=0;y<m;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,y),l.SCALE&&b.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,v.compose(g,f,b));let S=null;for(let y in l)if(y==="_COLOR_0"){let _=l[y];x.instanceColor=new Si(_.array,_.itemSize,_.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(S===null){let E=x.geometry;S=new dt,S.name=E.name;for(let C in E.attributes)S.setAttribute(C,E.attributes[C]);for(let C in E.morphAttributes)S.morphAttributes[C]=E.morphAttributes[C];E.index!==null&&S.setIndex(E.index),S.morphTargetsRelative=E.morphTargetsRelative;for(let C of E.groups)S.addGroup(C.start,C.count,C.materialIndex);E.boundingBox!==null&&(S.boundingBox=E.boundingBox.clone()),E.boundingSphere!==null&&(S.boundingSphere=E.boundingSphere.clone()),S.drawRange.start=E.drawRange.start,S.drawRange.count=E.drawRange.count,S.userData=Object.assign({},E.userData),x.geometry=S}let _=l[y];S.setAttribute(y,new Si(_.array,_.itemSize,_.normalized))}Rt.prototype.copy.call(x,d),this.parser.assignFinalMaterial(x),p.push(x)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Zg="glTF",Lo=12,Kg={JSON:1313821514,BIN:5130562},ap=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Lo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Zg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Lo,a=new DataView(e,Lo),s=0;for(;s<r;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===Kg.JSON){let c=new Uint8Array(e,Lo+s,o);this.content=i.decode(c)}else if(l===Kg.BIN){let c=Lo+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let u in s){let h=up[u]||u.toLowerCase();o[h]=s[u]}for(let u in e.attributes){let h=up[u]||u.toLowerCase();if(s[u]!==void 0){let m=i.accessors[e.attributes[u]],p=hs[m.componentType];c[h]=p.name,l[h]=m.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,m){r.decodeDracoFile(u,function(p){for(let d in p.attributes){let v=p.attributes[d],g=l[d];g!==void 0&&(v.normalized=g)}h(p)},o,c,Di,m)})})}},op=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},lp=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},zc=class extends En{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=i[a+s];return t}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(i-t)/u,m=h*h,p=m*h,d=e*c,v=d-c,g=-2*p+3*m,f=p-m,b=1-g,x=f-m+h;for(let S=0;S!==o;S++){let y=s[v+S+o],_=s[v+S+l]*u,E=s[d+S+o],C=s[d+S]*u;a[S]=b*y+x*_+g*E+f*C}return a}},XM=new Ht,cp=class extends zc{interpolate_(e,t,i,r){let a=super.interpolate_(e,t,i,r);return XM.fromArray(a).normalize().toArray(a),a}},en={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},hs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jg={9728:pn,9729:Dt,9984:oc,9985:es,9986:ea,9987:Gi},Yg={33071:Mr,33648:sc,10497:yr},zd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},up={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},KM={CUBICSPLINE:void 0,LINEAR:fc,STEP:Hh},Bd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function JM(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new pi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rn})),n.DefaultMaterial}function ua(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Nn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function YM(n,e,t){let i=!1,r=!1,a=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(a=!0),i&&r&&a)break}if(!i&&!r&&!a)return Promise.resolve(n);let s=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let m=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;s.push(m)}if(r){let m=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(m)}if(a){let m=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(m)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],m=c[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=h),a&&(n.morphAttributes.color=m),n.morphTargetsRelative=!0,n})}function $M(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ZM(n){let e,t=n.extensions&&n.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kd(t.attributes):e=n.indices+":"+kd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+kd(n.targets[i]);return e}function kd(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function hp(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function QM(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var eS=new Ue,dp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&s<98?(this.textureLoader=new Kr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new po(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(s){let o={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:i,userData:{}};return ua(a,o,r),Nn(o,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(i[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,u]of s.children.entries())a(u,o.children[c])};return a(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&i.push(a)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return i.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){i.load(tr.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=zd[r.type],o=hs[r.componentType],l=r.normalized===!0,c=new o(r.count*s);return Promise.resolve(new It(c,s,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=zd[r.type],c=hs[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,m=r.byteOffset||0,p=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,d=r.normalized===!0,v,g;if(p&&p!==h){let f=Math.floor(m/p),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count,x=t.cache.get(b);x||(v=new c(o,f*p,r.count*p/u),x=new za(v,p/u),t.cache.add(b,x)),g=new Ba(x,l,m%p/u,d)}else o===null?v=new c(r.count*l):v=new c(o,m,r.count*l),g=new It(v,l,d);if(r.sparse!==void 0){let f=zd.SCALAR,b=hs[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,S=r.sparse.values.byteOffset||0,y=new b(s[1],x,r.sparse.count*f),_=new c(s[2],S,r.sparse.count*l);o!==null&&(g=new It(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,C=y.length;E<C;E++){let D=y[E];if(g.setX(D,_[E*l]),l>=2&&g.setY(D,_[E*l+1]),l>=3&&g.setZ(D,_[E*l+2]),l>=4&&g.setW(D,_[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,i=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=i.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,i){let r=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=s.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let m=(a.samplers||{})[s.sampler]||{};return u.magFilter=Jg[m.magFilter]||Dt,u.minFilter=Jg[m.minFilter]||Gi,u.wrapS=Yg[m.wrapS]||yr,u.wrapT=Yg[m.wrapT]||yr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==pn&&u.minFilter!==Dt,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(m=>m.clone());let s=r.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)u=i.getDependency("bufferView",s.bufferView).then(function(m){return new Promise(function(p,d){t.parse(m,p,d)})});else{if(s.bufferView!==void 0)l=i.getDependency("bufferView",s.bufferView).then(function(m){c=!0;let p=new Blob([m],{type:s.mimeType});return l=o.createObjectURL(p),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(m){return new Promise(function(p,d){let v=p;t.isImageBitmapLoader===!0&&(v=function(g){let f=new Qt(g);f.needsUpdate=!0,p(f)}),t.load(tr.resolveURL(m,a.path),v,void 0,d)})})}let h=u.then(function(m){return c===!0&&o.revokeObjectURL(l),Nn(m,s),m.userData.mimeType=s.mimeType||QM(s.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),m});return this.sourceCache[e]=h,h}assignTexture(e,t,i,r){let a=this;return this.getDependency("texture",i.index).then(function(s){if(!s)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(s=s.clone(),s.channel=i.texCoord),a.extensions[nt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Va,Ii.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Ga,Ii.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(r||a||s){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return pi}loadMaterial(e){let t=this,i=this.json,r=this.extensions,a=i.materials[e],s,o={},l=a.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){let h=r[nt.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),c.push(h.extendParams(o,a,t))}else{let h=a.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let m=h.baseColorFactor;o.color.setRGB(m[0],m[1],m[2],Di),o.opacity=m[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,ir)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=kt);let u=a.alphaMode||Bd.OPAQUE;if(u===Bd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Bd.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==$i&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new ae(1,1),a.normalTexture.scale!==void 0)){let h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&s!==$i&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==$i){let h=a.emissiveFactor;o.emissive=new Ne().setRGB(h[0],h[1],h[2],Di)}return a.emissiveTexture!==void 0&&s!==$i&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,ir)),Promise.all(c).then(function(){let h=new s(o);return a.name&&(h.name=a.name),Nn(h,a),t.associations.set(h,{materials:e}),a.extensions&&ua(r,h,a),h})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function a(o){return i[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return $g(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=ZM(c),h=r[u];if(h)s.push(h.promise);else{let m;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?m=a(c):m=$g(new dt,c,t),c.mode===en.TRIANGLE_STRIP?m=m.then(p=>Od(p,xo)):c.mode===en.TRIANGLE_FAN&&(m=m.then(p=>Od(p,is))),r[u]={primitive:c,promise:m},s.push(m)}}return Promise.all(s)}loadMesh(e){let t=this,i=this.json,r=this.extensions,a=i.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let u=s[l].material===void 0?JM(this.cache):this.getDependency("material",s[l].material);o.push(u)}return o.push(t.loadGeometries(s)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,d=u.length;p<d;p++){let v=u[p],g=s[p],f,b=c[p];if(g.mode===en.TRIANGLES||g.mode===en.TRIANGLE_STRIP||g.mode===en.TRIANGLE_FAN||g.mode===void 0){let x=a.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");x&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=x&&S?new Hs(v,b):new _t(v,b),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(g.mode===en.LINES)f=new Xs(v,b);else if(g.mode===en.LINE_STRIP)f=new Hr(v,b);else if(g.mode===en.LINE_LOOP)f=new Ks(v,b);else if(g.mode===en.POINTS)f=new Js(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(f.geometry.morphAttributes).length>0&&$M(f,a),f.name=t.createUniqueName(a.name||"mesh_"+e),Nn(f,a),g.extensions&&ua(r,f,g),t.assignFinalMaterial(f),h.push(f)}for(let p=0,d=h.length;p<d;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return a.extensions&&ua(r,h[0],a),h[0];let m=new di;a.extensions&&ua(r,m,a),t.associations.set(m,{meshes:e});for(let p=0,d=h.length;p<d;p++)m.add(h[p]);return m})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Jt(vc.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Jr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Nn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,a=t.joints.length;r<a;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let a=r.pop(),s=r,o=[],l=[];for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h){o.push(h);let m=new Ue;a!==null&&m.fromArray(a.array,c*16),l.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ws(o,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],o=[],l=[],c=[],u=[];for(let h=0,m=r.channels.length;h<m;h++){let p=r.channels[h],d=r.samplers[p.sampler],v=p.target,g=v.node,f=r.parameters!==void 0?r.parameters[d.input]:d.input,b=r.parameters!==void 0?r.parameters[d.output]:d.output;v.node!==void 0&&(s.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",b)),c.push(d),u.push(v))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let m=h[0],p=h[1],d=h[2],v=h[3],g=h[4],f=[];for(let x=0,S=m.length;x<S;x++){let y=m[x],_=p[x],E=d[x],C=v[x],D=g[x];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let R=i._createAnimationTracks(y,_,E,C,D);if(R)for(let H=0;H<R.length;H++)f.push(R[H])}let b=new qa(a,void 0,f);return Nn(b,r),b})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){let s=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),s})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],a=i._loadNodeShallow(e),s=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)s.push(i.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let u=c[0],h=c[1],m=c[2];m!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(m,eS)});for(let p=0,d=h.length;p<d;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,d=h[0];u.pivot=new A().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],d.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(a.isBone===!0?u=new ka:c.length>1?u=new di:c.length===1?u=c[0]:u=new Rt,u!==c[0])for(let h=0,m=c.length;h<m;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=s),Nn(u,a),a.extensions&&ua(i,u,a),a.matrix!==void 0){let h=new Ue;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,a=new di;i.name&&(a.name=r.createUniqueName(i.name)),Nn(a,i),i.extensions&&ua(t,a,i);let s=i.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(r.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let m=l[u];m.parent!==null?a.add(qg(m)):a.add(m)}let c=u=>{let h=new Map;for(let[m,p]of r.associations)(m instanceof Ii||m instanceof Qt)&&h.set(m,p);return u.traverse(m=>{let p=r.associations.get(m);p!=null&&h.set(m,p)}),h};return r.associations=c(a),a})}_createAnimationTracks(e,t,i,r,a){let s=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Cr[a.path]===Cr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Cr[a.path]){case Cr.weights:u=Qn;break;case Cr.rotation:u=wn;break;case Cr.translation:case Cr.scale:u=er;break;default:i.itemSize===1?u=Qn:u=er;break}let h=r.interpolation!==void 0?KM[r.interpolation]:fc,m=this._getArrayFromAccessor(i);for(let p=0,d=l.length;p<d;p++){let v=new u(l[p]+"."+Cr[a.path],t.array,m,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),s.push(v)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=hp(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof wn?cp:zc;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tS(n,e,t){let i=e.attributes,r=new Mi;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),o.normalized){let u=hp(hs[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new A,l=new A;for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h.POSITION!==void 0){let m=t.json.accessors[h.POSITION],p=m.min,d=m.max;if(p!==void 0&&d!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(d[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(d[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(d[2]))),m.normalized){let v=hp(hs[m.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;let s=new li;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=s}function $g(n,e,t){let i=e.attributes,r=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){n.setAttribute(o,l)})}for(let s in i){let o=up[s]||s.toLowerCase();o in n.attributes||r.push(a(i[s],o))}if(e.indices!==void 0&&!n.index){let s=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(s)}return it.workingColorSpace!==Di&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Nn(n,e),tS(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?YM(n,e.targets,t):n})}var Qg=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(n),a,s=WebAssembly.instantiate(r,{}).then(function(f){a=f.instance,a.exports.__wasm_call_ctors()});function o(f){for(var b=new Uint8Array(f.length),x=0;x<f.length;++x){var S=f.charCodeAt(x);b[x]=S>96?S-97:S>64?S-39:S+4}for(var y=0,x=0;x<f.length;++x)b[y++]=b[x]<60?i[b[x]]:(b[x]-60)*64+b[++x];return b.buffer.slice(0,y)}function l(f,b,x,S,y,_,E){var C=f.exports.sbrk,D=S+3&-4,R=C(D*y),H=C(_.length),F=new Uint8Array(f.exports.memory.buffer);F.set(_,H);var V=b(R,S,y,H,_.length);if(V==0&&E&&E(R,D,y),x.set(F.subarray(R,R+S*y)),C(R-C(0)),V!=0)throw new Error("Malformed buffer data: "+V)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],m=0;function p(f){var b={object:new Worker(f),pending:0,requests:{}};return b.object.onmessage=function(x){var S=x.data;b.pending-=S.count,b.requests[S.id][S.action](S.value),delete b.requests[S.id]},b}function d(f){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),x=new Blob([b],{type:"text/javascript"}),S=URL.createObjectURL(x),y=h.length;y<f;++y)h[y]=p(S);for(var y=f;y<h.length;++y)h[y].object.postMessage({});h.length=f,URL.revokeObjectURL(S)}function v(f,b,x,S,y){for(var _=h[0],E=1;E<h.length;++E)h[E].pending<_.pending&&(_=h[E]);return new Promise(function(C,D){var R=new Uint8Array(x),H=++m;_.pending+=f,_.requests[H]={resolve:C,reject:D},_.object.postMessage({id:H,count:f,size:b,source:R,mode:S,filter:y},[R.buffer])})}function g(f){var b=f.data;self.ready.then(function(x){if(!b.id)return self.close();try{var S=new Uint8Array(b.count*b.size);l(x,x.exports[b.mode],S,b.count,b.size,b.source,x.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:S},[S.buffer])}catch(y){self.postMessage({id:b.id,count:b.count,action:"reject",value:y})}})}return{ready:s,supported:!0,useWorkers:function(f){d(f)},decodeVertexBuffer:function(f,b,x,S,y){l(a,a.exports.meshopt_decodeVertexBuffer,f,b,x,S,a.exports[c[y]])},decodeIndexBuffer:function(f,b,x,S){l(a,a.exports.meshopt_decodeIndexBuffer,f,b,x,S)},decodeIndexSequence:function(f,b,x,S){l(a,a.exports.meshopt_decodeIndexSequence,f,b,x,S)},decodeGltfBuffer:function(f,b,x,S,y,_){l(a,a.exports[u[y]],f,b,x,S,a.exports[c[_]])},decodeGltfBufferAsync:function(f,b,x,S,y){return h.length>0?v(f,b,x,u[S],c[y]):s.then(function(){var _=new Uint8Array(f*b);return l(a,a.exports[u[S]],_,f,b,x,a.exports[c[y]]),_})}}})();var ds=new A(0,.317,.094),Bc=new A(0,Math.SQRT1_2,Math.SQRT1_2),pp=.011,iS=.0112,nS=/ocular|funda|aceite|papel_seda|caja_laminillas|laminilla_mejilla/,rS=[[/crema/,15856889,.28,0],[/negro_gastado|negro_mate|hule/,1316637,.42,.1],[/cromo|metal_carro/,12831188,.2,1],[/metal_pintado/,7042180,.34,.75],[/grabado_blanco/,15922424,.6,0],[/grabado/,2237998,.6,0],[/coral/,14829631,.35,0],[/led/,16777215,.4,0],[/lente|vidrio_lente/,725552,.05,.2],[/banda_4x/,14039604,.4,0],[/banda_10x/,15774761,.4,0],[/banda_40x/,4030422,.4,0],[/banda_100x/,15922424,.4,0],[/filtro/,7317736,.3,0],[/muestra_cebolla$/,11561656,.5,0]];function aS(n){n.updateMatrixWorld(!0);let e=new Map,t=new A,i=new Ve;n.traverse(a=>{if(!a.isMesh)return;for(let p=a;p;p=p.parent)if(nS.test(p.name))return;let s=rS.find(([p])=>p.test(a.material.name)),o=/vidrio_laminilla|vidrio_canto|esmerilado|agua/.test(a.material.name);if(!s&&!o)return;let l=s?s[0].toString():"vidrio",c=e.get(l)||{c:s,p:[],n:[],i:[]};e.set(l,c);let u=a.geometry.attributes.position,h=a.geometry.attributes.normal,m=c.p.length/3;i.getNormalMatrix(a.matrixWorld);for(let p=0;p<u.count;p++)t.fromBufferAttribute(u,p).applyMatrix4(a.matrixWorld),c.p.push(t.x,t.y,t.z),t.fromBufferAttribute(h,p).applyMatrix3(i).normalize(),c.n.push(t.x,t.y,t.z);for(let p of a.geometry.index.array)c.i.push(m+p);a.geometry.dispose()});let r=new di;for(let a of e.values()){let s=new dt;s.setAttribute("position",new Oe(a.p,3)),s.setAttribute("normal",new Oe(a.n,3)),s.setIndex(a.i);let o=a.c?new pi({color:a.c[1],roughness:a.c[2],metalness:a.c[3]}):new pi({color:14478591,roughness:.08,transparent:!0,opacity:.35});a.c&&/led/.test(a.c[0].source)&&(o.emissive.set(16777215),o.emissiveIntensity=1.6);let l=new _t(s,o);l.castShadow=!!a.c,l.receiveShadow=!0,r.add(l)}return r}function sS(n){let e=new Tn,t=(a,s,o,l,c,u,h)=>{let m=new _t(new ki(a,s),new $i({color:new Ne(u).multiplyScalar(h),side:kt}));m.position.set(o,l,c),m.lookAt(0,0,0),e.add(m)};e.background=new Ne(10134968).multiplyScalar(.62),t(5,3.4,-4,5,3,16777215,7),t(1.1,7,6,1.5,2,14674431,6),t(7,1.2,0,2,-6,16777215,3),t(14,14,0,-4,0,14541806,.7);let i=new rs(n),r=i.fromScene(e,.03).texture;return i.dispose(),e.traverse(a=>{a.isMesh&&(a.geometry.dispose(),a.material.dispose())}),r}function oS(){let n=document.createElement("canvas");n.width=1024,n.height=64;let e=n.getContext("2d");e.fillStyle="#fff",e.font="600 46px Inter, system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("10× / 18",512,34);let t=new Wr(n);return t.anisotropy=8,t}function lS(n,e){let t=new di,i=(d,v)=>new ae(d/1e3,v/1e3),r=e?96:56,a=new pi({color:987414,roughness:.62,side:kt}),s=new pi({color:1514275,roughness:.3,metalness:.35}),o=new pi({color:13620962,roughness:.16,metalness:1,side:kt}),l=(d,v,g=r)=>{let f=new _t(new Wa(d,g),v);return f.castShadow=f.receiveShadow=!0,t.add(f),f},c=(d,v,g,f,b,x)=>Array.from({length:x+1},(S,y)=>{let _=f+(b-f)*y/x;return i(d+g*Math.cos(_),v+g*Math.sin(_))});l([i(14.4,-42.6),i(15.2,-42.8),i(15.4,-43.4),i(15.4,-60)],new pi({color:15856889,roughness:.28})),l([i(15.4,-59),i(18.6,-59.4),i(19.4,-60.4),i(19.4,-66),i(18.6,-67),i(15,-67)].reverse(),s),l([i(20.4,-66),i(20.8,-67),i(20.8,-84)].reverse(),new pi({color:15856889,roughness:.28})),l([i(14.4,-43),i(14.4,-27),i(15.1,-26.4),i(15.1,-20)],s),l([i(15.12,-20),i(15.5,-19.6),i(15.5,-18.6),i(15.12,-18.2)],o),l([i(15.1,-18.2),i(15.1,-8.4)],s),l([i(15.1,-8.4),i(16.3,-7.6),i(16.6,-6),i(16.6,1.2),...c(14.6,3.2,2.05,-.6,Math.PI*.82,e?12:7),i(12.4,1.6),i(11.9,.4)],a),l([i(12.1,.7),i(11.6,.95),i(11.15,.4),i(11.1,-2.6)],o);{let d=e?84:48,v=new jr(new vr(4e-4,4e-4,.0062,5,1,!0),a,d),g=new Rt;for(let f=0;f<d;f++){let b=f/d*Math.PI*2;g.position.set(Math.cos(b)*.01652,-.0024,Math.sin(b)*.01652),g.updateMatrix(),v.setMatrixAt(f,g.matrix)}t.add(v)}let u=new _t(new vr(.01516,.01516,.0056,r,1,!0),new pi({map:oS(),transparent:!0,roughness:.6}));u.position.y=-.0135,u.rotation.y=Math.PI,t.add(u);let h={uTan:{value:.2},uU:{value:new A},uW:{value:new A},uEje:{value:Bc},uLente:{value:ds},uPupila:{value:new ae(pp,.0027)},uCerca:{value:0}},m=new _r(.028,e?56:32,e?16:9,0,Math.PI*2,0,Math.asin(iS/.028));m.translate(0,-.028,0);let p=new _t(m,new ei({uniforms:{...n,...h},vertexShader:"varying vec3 vP, vN; void main() { vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:Ud+`uniform float uTan, uCerca; uniform vec3 uU, uW, uEje, uLente; uniform vec2 uPupila; varying vec3 vP, vN;
      float ventana(vec3 r, vec3 c, vec3 a, vec3 b, vec2 m) { float d = dot(r, c); if (d <= 0.) return 0.; vec2 q = abs(vec2(dot(r, a), dot(r, b)) / d) - m; return smoothstep(.06, -.02, max(q.x, q.y)); }
      vec3 cielo(vec3 r) { vec3 a = normalize(vec3(-.45, .72, .52)), t = normalize(cross(a, vec3(0., 1., 0.))), s = cross(t, a), b = normalize(vec3(.86, .32, .4)), t2 = normalize(cross(b, vec3(0., 1., 0.)));
        float w = ventana(r, a, t, s, vec2(.42, .3)); w *= .75 + .25 * step(.02, abs(dot(r, t) / max(.01, dot(r, a)))); return vec3(1.) * w + vec3(.8, .9, 1.) * ventana(r, b, t2, cross(t2, b), vec2(.1, .8)) * .8 + vec3(.2, .24, .32) * smoothstep(-.2, 1., r.y); }
      void main() {
        vec3 V = normalize(vP - cameraPosition), N = normalize(vN); float a = -dot(V, uEje); vec3 c = vec3(0.);
        if (a > .05) {
          vec2 tg = vec2(dot(V, uU), dot(V, uW)) / a;                                                    // hacia dónde mira este rayo
          vec3 o = vP - uLente, q = o - V * ((uPupila.x - dot(o, uEje)) / a);                              // por dónde cruza el plano de la pupila
          float ab = length(vec2(dot(q, uU), dot(q, uW))), pasa = 1. - smoothstep(uPupila.y * .82, uPupila.y * 1.12, ab);
          c = campo(tg / uTan * uRadio) * pasa;
          c += (vec3(.10, .12, .28) * exp(-ab * ab * 6e4) + vec3(.80, .52, .78) * exp(-ab * ab * 2.2e4) * .62 + vec3(.40, .24, .48) * exp(-ab * ab * 6e3) * .45) * (1. - pasa * smoothstep(1.25, .95, length(tg) / uTan)) * (1. - smoothstep(0., .45, uCerca));      // la luz de la muestra que sube por el tubo
        }
        vec3 R = reflect(V, N), R2 = reflect(V, normalize(mix(uEje, N, -.7)));                            // la cara de afuera y la de adentro
        float f = .05 + .6 * pow(1. - max(0., -dot(V, N)), 4.), lejos = 1. - uCerca;
        c += (cielo(R) * vec3(.62, .55, 1.) * (f + .10) + cielo(R2) * vec3(.35, 1., .75) * .05) * lejos;
        gl_FragColor = vec4(c, 1.);
      }`}));return t.add(p),t.position.copy(ds),t.quaternion.setFromUnitVectors(new A(0,1,0),Bc),h.uW.value.set(0,Math.SQRT1_2,-Math.SQRT1_2),h.uU.value.set(1,0,0),{grupo:t,uL:h}}async function e0(n,e,{nivel:t}){let i=await new Uc().setMeshoptDecoder(Qg).loadAsync(new URL("../microscopio-demo/microscopio-ligera.glb",new URL("../aparato.js",import.meta.url).href).href),r=new Tn,a=aS(i.scene),s=lS(e,t!=="ligera");r.add(a,s.grupo),r.environment=sS(n),r.environmentIntensity=.85,r.background=null;let o=new Yr(16777215,1.7);if(o.position.set(-.35,.75,.42),o.target.position.set(0,.15,0),r.add(o,o.target),t!=="ligera"){n.shadowMap.enabled=!0,n.shadowMap.type=Zr,o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.radius=5,o.shadow.bias=-6e-4,o.shadow.normalBias=6e-4;let h=o.shadow.camera;h.left=h.bottom=-.24,h.right=h.top=.24,h.near=.3,h.far=1.5}{let h=new _t(new ki(6,6),new ei({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main() { v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 v; void main() { vec2 q = abs(v - vec2(.02, .01)) - vec2(.05, .075); float d = length(max(q, 0.)); gl_FragColor = vec4(.16, .2, .3, .42 * exp(-d * 34.) + .16 * exp(-d * 9.)); }"}));h.rotation.x=-Math.PI/2,h.position.y=-.003,r.add(h)}let l=0,c=0;r.traverse(h=>{let m=h;m.isMesh&&(l+=(m.geometry.index?m.geometry.index.count/3:0)*(m.count||1),c++)});let u=h=>{r.environmentIntensity=.85*(1-h),o.intensity=1.7*(1-h)};return{escena:r,uL:s.uL,apagar:u,triangulos:l,llamadas:c,soltar(){r.traverse(h=>{let m=h;m.isMesh&&(m.geometry.dispose(),m.material.dispose())}),r.environment?.dispose()}}}var mp=[220,124],t0={ligera:[448,256],alta:[768,432],deluxe:[1024,576]},cS="vec2 rizo(vec2 p) { const float e = .3; float a = ruido(p); return vec2(ruido(p + vec2(0., e)) - a, a - ruido(p + vec2(e, 0.))) / e; }",uS=`varying vec2 vU; uniform sampler2D tAntes, tRuido; uniform vec2 uTam, uPunto; uniform float uDt, uR, uDR, uFuente, uT, uSem;
float ruido(vec2 p) { vec2 i = floor(p), f = p - i; return texture2D(tRuido, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }
${cS}
// lee entre puntos sin emborronar (Catmull-Rom en cinco lecturas): con la lectura común los hilos se borran en un segundo
vec4 fino(vec2 u) { vec2 s = u / uPunto, c = floor(s - .5) + .5, f = s - c, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w = w1 + w2; vec2 a = (c - 1.) * uPunto, b = (c + w2 / w) * uPunto, d = (c + 2.) * uPunto;
  vec4 m = texture2D(tAntes, b), r = texture2D(tAntes, vec2(b.x, a.y)) * w.x * w0.y + texture2D(tAntes, vec2(a.x, b.y)) * w0.x * w.y + m * w.x * w.y + texture2D(tAntes, vec2(d.x, b.y)) * w3.x * w.y + texture2D(tAntes, vec2(b.x, d.y)) * w.x * w3.y; return clamp(r / (w.x * w0.y + w0.x * w.y + w.x * w.y + w3.x * w.y + w.x * w3.y), 0., 1.); }
void main() {
  vec2 w = (vU - .5) * uTam; float r = length(w); vec2 n = w / max(r, .01);
  float dedo = .12 + 1.75 * mix(ruido(n * 3.1 + uSem + r * .012), ruido(n * 8.3 - uSem + r * .02), .45), cerca = smoothstep(uR + 26., uR - 4., r), brio = exp(-uT * .28);
  vec2 v = n * uDR * dedo * (r < uR ? r / max(uR, 1.) : uR / r) + (rizo(w * .055 + uSem + uT * .10) * 38. + rizo(w * .13 - uSem - uT * .16) * 24. + rizo(w * .37 + uSem * 2. + uT * .3) * 9.) * cerca * brio;
  vec4 a = fino(vU - v * uDt / uTam); float c = a.r, g = a.g;
  float nace = smoothstep(uFuente + 1.2, uFuente - 1.2, r + (ruido(w * .5 + uSem) - .5) * 5.) * step(.01, uFuente), gira = r * .05 + 1.6 * ruido(w * .06 + uSem) + uT * .10; vec2 e = mat2(cos(gira), -sin(gira), sin(gira), cos(gira)) * n;
  float veta = mix(.55, smoothstep(.30, .70, ruido(e * 4.2 + uSem + uT * .14) * .62 + ruido(e * 10. - uSem - uT * .10) * .38), smoothstep(1.5, 9., r));      // hebras que salen de la gota hacia afuera; casi fijas: si cambiaran rápido, al alejarse quedarían anillos
  c = max(c, nace); g = mix(g, veta, nace * .7);
  c += (1. - c) * min(1., uDt * .8) * smoothstep(uR * .95, uR * .3, r); g += (.5 - g) * min(1., uDt * .2);
  gl_FragColor = vec4(c, g, 0., 1.); }`;function i0(n,e,t){let[i,r]=t0[e]||t0.alta,a=n.extensions.has("EXT_color_buffer_float")||n.extensions.has("EXT_color_buffer_half_float"),s=()=>new yi(i,r,{type:a?Zi:Ei,format:Vi,minFilter:Dt,magFilter:Dt,depthBuffer:!1}),o=s(),l=s(),c=0,u=!0,h=new xr,m=new Tn,p=new ki(2,2),d={tAntes:{value:o.texture},tRuido:{value:t},uTam:{value:new ae(...mp)},uPunto:{value:new ae(1/i,1/r)},uDt:{value:0},uR:{value:0},uDR:{value:0},uFuente:{value:0},uT:{value:0},uSem:{value:0}},v=new ei({uniforms:d,vertexShader:"varying vec2 vU; void main() { vU = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:uS,depthTest:!1,depthWrite:!1}),g=new _t(p,v);g.frustumCulled=!1,m.add(g);let f=new Ne;return{punto:d.uPunto.value,textura:()=>o.texture,reinicia(){u=!0,c=0,d.uR.value=0,d.uT.value=0,d.uSem.value=(d.uSem.value+7.31)%60},paso(b,x,S){let y=n.getRenderTarget();if(u){u=!1;let D=n.getClearAlpha();n.getClearColor(f),n.setClearColor(new Ne(0,.5,0),1);for(let R of[o,l])n.setRenderTarget(R),n.clear();n.setClearColor(f,D)}c=Math.min(c+b,1.2);let _=Math.min(40,Math.round(c*40));if(!_){n.setRenderTarget(y);return}let E=c/_,C=d.uR.value;c=0,d.uDt.value=E,d.uDR.value=Math.max(0,x-C)/(E*_),d.uFuente.value=S;for(let D=1;D<=_;D++)d.uR.value=C+(x-C)*D/_,d.uT.value+=E,d.tAntes.value=o.texture,n.setRenderTarget(l),n.render(m,h),[o,l]=[l,o];d.uR.value=x,n.setRenderTarget(y)},soltar(){o.dispose(),l.dispose(),p.dispose(),v.dispose()}}}var r0=(n,e)=>`
uniform highp sampler2D tPared, tChica; uniform float uT;
ivec2 celda(ivec2 i) { return ivec2(((i.x % ${n}) + ${n}) % ${n}, clamp(i.y, 0, ${e-1})); }
vec3 punto(ivec2 i) { i = celda(i); vec4 a = texelFetch(tPared, i, 0), b = texelFetch(tChica, i, 0); return mix(a.xyz, b.xyz, smoothstep(0., 1., clamp(uT * 1.6 - (1. - a.w) * .6, 0., 1.))); }
vec3 quieto(ivec2 i) { return texelFetch(tPared, celda(i), 0).xyz; }
vec3 forma(vec2 uv) { vec2 g = uv * vec2(${n}., ${e-1}.); ivec2 i = ivec2(floor(g)); vec2 f = g - vec2(i); return mix(mix(punto(i), punto(i + ivec2(1, 0)), f.x), mix(punto(i + ivec2(0, 1)), punto(i + ivec2(1, 1)), f.x), f.y); }
vec3 pared(vec2 uv) { vec2 g = uv * vec2(${n}., ${e-1}.); ivec2 i = ivec2(floor(g)); vec2 f = g - vec2(i); return mix(mix(quieto(i), quieto(i + ivec2(1, 0)), f.x), mix(quieto(i + ivec2(0, 1)), quieto(i + ivec2(1, 1)), f.x), f.y); }
// cerca de los polos los renglones se juntan en una línea y el producto cruz ya no dice nada: ahí mira derecho hacia arriba o hacia abajo
vec3 polo(vec3 d, float v) { return normalize(mix(d / max(1e-6, length(d)), vec3(0., 0., sign(v - .5)), smoothstep(.12, .03, min(v, 1. - v)))); }
vec3 afuera(vec2 uv) { vec2 w = vec2(uv.x, clamp(uv.y, .062, .938)); return polo(cross(forma(w + vec2(.0156, 0.)) - forma(w - vec2(.0156, 0.)), forma(w + vec2(0., .03)) - forma(w - vec2(0., .03))), uv.y); }
vec3 afueraPared(vec2 uv) { vec2 w = vec2(uv.x, clamp(uv.y, .062, .938)); return polo(cross(pared(w + vec2(.0208, 0.)) - pared(w - vec2(.0208, 0.)), pared(w + vec2(0., .03)) - pared(w - vec2(0., .03))), uv.y); }
const vec2 REJA = vec2(${n}., ${e-1}.);
`,tn=`
uniform sampler2D tRuido; uniform float uReloj, uConc, uColor, uTecho, uPiso, uPasos, uVuelta, uFuera; uniform vec3 uAbsorbe, uEjeX, uEjeY, uMedio, uEjes;
float azar(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
// el mismo ruido de siempre, ya calculado en una textura (celula3d.js): una lectura en lugar de cuatro cuentas; se pide decenas de veces por punto
float ruido(vec2 p) { vec2 i = floor(p), f = p - i; return texture2D(tRuido, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }
float nube(vec2 p) { return ruido(p) * .6 + ruido(p * 2.1 + 7.3) * .4; }
// la luz del condensador entra por abajo, por una pared de fibras: llega en haces
float haces(vec2 p) { float a = nube(p * .085 + vec2(uReloj * .014, -uReloj * .01)), b = ruido(p * .27 - vec2(uReloj * .03, uReloj * .02)); float h = smoothstep(.4, .72, a * .6 + b * .4); return h * h; }
vec3 pasa(float d) { return exp(-uAbsorbe * (d * uConc * uColor)); }
vec3 enEjes(vec3 v) { return vec3(dot(v, uEjeX), dot(v, uEjeY), v.z) / uEjes; }
// cuánta vacuola hay entre el ojo y un punto de la orilla de atrás, visto desde afuera (como si fuera un elipsoide)
float cuerda(vec3 p, vec3 dir) { vec3 e = enEjes(p - uMedio), d = enEjes(dir); return max(0., 2. * dot(e, d) / dot(d, d)); }
float entrada(vec3 dir) {
  if (uFuera > .5) { vec3 o = enEjes(cameraPosition - uMedio), d = enEjes(dir); float a = dot(d, d), b = dot(o, d), k = b * b - a * (dot(o, o) - 1.); return max(0., (-b - sqrt(max(0., k))) / a); }
  return cameraPosition.z > uTecho && dir.z < 0. ? (cameraPosition.z - uTecho) / -dir.z : 0.; }
float altura(vec3 p) { return clamp((p.z - uPiso) / (uTecho - uPiso), 0., 1.); }
// lo que brilla el agua de la vacuola entre d0 y d1: los haces vistos de lado
vec3 brillo(vec3 dir, float d0, float d1) {
  float paso = (d1 - d0) / uPasos, j = .42 + .16 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); vec3 t = vec3(0.);
  for (float i = 0.; i < uPasos; i++) { float d = d0 + (i + j) * paso; vec3 p = cameraPosition + dir * d; t += pasa(d - d0) * haces(p.xy + p.z * vec2(.35, .2)) * mix(1.3, .2, altura(p)); }
  return t * paso * .0052 * mix(vec3(.9, .96, 1.), vec3(1., .88, .93), clamp(uColor, 0., 1.));
}
`,kc=`
float corre(vec2 uv) { float carril = floor(uv.y * 26.), v = (azar(vec2(carril, 3.)) - .35) * 1.5, s = uv.x * uVuelta; return ruido(vec2(s * .16 - uReloj * v * 1.1, uv.y * 70.)) * .6 + ruido(vec2(s * .55 - uReloj * v * 3.2, uv.y * 150.)) * .4; }
// hilos de una red: donde dos puntos quedan a la misma distancia. Regresa la distancia al hilo más cercano (en mallas)
float red(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), r = g - f + .5 + .42 * sin(uReloj * .35 + 6.283 * vec2(azar(i + g), azar(i + g + 31.7))); float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(b) - sqrt(a); }
`,n0="float r = length(vQ); if (r > 1.) discard;",xt={paredV:`varying vec3 vP, vN; varying vec2 vUV;
void main() { vec2 uv = position.xy / REJA; vUV = uv; vN = -afueraPared(uv); vP = pared(uv) - vN * .5; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,paredF:`uniform sampler2D tDetras; uniform float uSal; uniform vec4 uGota; uniform vec3 uBano; uniform vec2 uGolpe; uniform float uT, uLleno, uDeshace, uHueso; uniform sampler2D tMezcla; uniform vec2 uCae, uTam; varying vec3 vP, vN; varying vec2 vUV;
// el agua de AFUERA, vista a través de la pared: la gota que cae y el baño que rodea la célula desde donde cayó. uBano: hasta dónde va (µm), cuánta sal había y cuánta trae
// la pared desenrollada: el techo queda en medio y las paredes se abren hacia afuera, para que el agua escurra sin cortes por la orilla
vec2 abre(vec3 p) { vec3 k = p - uMedio; vec2 e = vec2(dot(k, uEjeX), dot(k, uEjeY)), a = vec2(clamp(e.x, -uHueso, uHueso), 0.), o = e - a; float l = length(o), baja = uTecho - p.z; l = mix(l, 42. - l, smoothstep(6., 2., p.z - uPiso) * step(l, 21.)); return a + o / max(.01, length(o)) * (l + baja * smoothstep(0., 15., l)) - uCae; }
vec2 mezclada(vec2 w) {
  float r = length(w); vec2 m = w / uTam + .5; float lejos = smoothstep(9., -9., r - uBano.x + (nube(w * .09) - .5) * 30.);
  vec2 b = abs(m - .5) * 2.; float d = smoothstep(1., .84, max(b.x, b.y)); return d > 0. ? mix(vec2(lejos, .5), texture2D(tMezcla, m).rg, d) : vec2(lejos, .5); }
float cuerpo(vec2 x) { return x.r * (1. + (x.g - .5) * 1.1); }
vec3 deAfuera(vec3 col, vec3 V, vec2 q, float d) {
  float vivo = 1. - uLleno; vec2 x = vec2(1., .5), w = vec2(0.); if (vivo > 0. && uBano.x > 0.) { w = abre(vP); x = mezclada(w); } else if (uBano.x <= 0.) x = vec2(0., .5);
  float diluye = mix(.30, 1., smoothstep(uBano.x * 1.2 + 6., uBano.x * .35, length(w))), c = mix(x.r * mix(x.r, 1., .55) * diluye * mix(.45, 1.2, x.g), 1., uLleno), veta = (x.g - .5) * vivo * 2., sal = mix(uBano.y, uBano.z, c);
  if (sal > .01) { col = mix(col, col * vec3(.30, .70, 1.12) + vec3(0., .03, .08), sal * mix(.72, mix(.46, .68, smoothstep(.05, .5, uT)), smoothstep(40., 170., uBano.x)) * (1. + .25 * veta));      // al rodearla se nota mucho; ya adentro deja ver el morado
    vec2 g = mat2(.8, -.6, .6, .8) * q * .3 + vec2(uReloj * .12, sin(uReloj * .3) * .3); g += (vec2(ruido(g * .7), ruido(g * .7 + 40.)) - .5) * 1.6; vec2 i = floor(g), e = fract(g) - .5 - (vec2(azar(i), azar(i + 5.3)) - .5) * .7; float t = mix(.05, .15, azar(i + 2.7)); col += vec3(.75, .9, 1.) * sal * smoothstep(t, t * .3, length(e)) * step(.42, azar(i + 9.1)) * smoothstep(90., 20., d); }
  // donde cambia la sal, el agua desvía la luz: un hilo se ve claro de un lado y oscuro del otro, como al deshacer azúcar en un vaso
  if (vivo > 0. && uBano.x > 0.) { const vec2 L = vec2(.6, .8); float s = cuerpo(mezclada(w + L * .45)) - cuerpo(mezclada(w - L * .45)); s = clamp(s * 1.3, -.5, .6) * vivo * diluye; col = col * (1. + s * .36) + vec3(.55, .75, .85) * max(0., s) * .15; }
  if (uGota.w > 0.) { vec3 o = uGota.xyz - cameraPosition; float k = dot(o, V); vec3 h = V * k - o; h /= uGota.w * vec3(1. + uDeshace * .75, 1. + uDeshace * .75, 1. - uDeshace * .72); float b = length(h); if (k > 0. && b < 1.12) {
    // una gota: clara en medio, oscura junto a la orilla, un filo de luz, el brillo de la lámpara y, abajo, la luz que junta como lente
    vec3 lado = normalize(cross(V, vec3(0., 0., 1.)) + vec3(1e-5)), alto = cross(lado, V); vec2 p = vec2(dot(h, lado), dot(h, alto)); float z = sqrt(max(0., 1. - b * b));
    vec3 g = mix(vec3(.62, .82, .94), vec3(.10, .40, .92), uBano.z) * mix(.62, 1.25, z) + vec3(.35, .5, .55) * smoothstep(.75, 0., length(p - vec2(.18, -.45))) * mix(1., .75, uBano.z);
    if (uBano.z > .5) { vec2 m = p / (.55 + .45 * z) * 5.5 + vec2(uReloj * .3, 0.), i = floor(m), e = fract(m) - .5 - (vec2(azar(i), azar(i + 3.1)) - .5) * .6; g += vec3(.8, .92, 1.) * smoothstep(.17, .07, length(e)) * step(.4, azar(i + 7.7)) * z; }
    float filo = 1. - smoothstep(.05, .4, uDeshace);
    g = mix(g, vec3(1.), smoothstep(.9, .97, b) * .7 * filo + smoothstep(.26, .16, length((p - vec2(-.36, .46)) * vec2(1., 1.7))) * .95 * filo + smoothstep(.07, .04, length(p - vec2(-.1, .68))) * .8 * filo);
    // al tocar el agua pierde su orilla y se deshace en hebras, de afuera hacia adentro
    float vira = uDeshace * 2.6 * (1.1 - b * .7); vec2 pg = mat2(cos(vira), -sin(vira), sin(vira), cos(vira)) * p; float queda = smoothstep(uDeshace * 1.62 - .62, uDeshace * 1.62, (1. - b) * .72 + (nube(pg * 2.2 + 3.) * .6 + nube(pg * 5.5) * .4) * .62); queda *= queda;
    col = mix(col, g, smoothstep(1., mix(.55, .97, filo), b) * .95 * mix(1., queda, step(.001, uDeshace))); col *= 1. - .3 * smoothstep(1.12, 1., b) * step(1., b) * filo; } }
  return col; }
float fibra(vec2 q, float a, float e) { float c = cos(a), s = sin(a); q = mat2(c, -s, s, c) * q; return smoothstep(.25, .85, ruido(vec2(q.x * .09, q.y * 3.6) * e) * .55 + ruido(vec2(q.x * .22 + 9., q.y * 9.) * e) * .45); }
void main() {
  vec3 V = normalize(vP - cameraPosition), N = normalize(vN); float d = distance(vP, cameraPosition), tapa = smoothstep(.6, .8, abs(N.z)), alto = altura(vP);
  vec3 tx = normalize(cross(vec3(0., 0., 1.), N) + vec3(1e-5)); vec2 corre = vec2(dot(V, tx), V.z) / max(.25, -dot(V, N)), correT = V.xy / max(.25, abs(V.z));
  vec2 q = vec2(vUV.x * uVuelta, vP.z), qt = vP.xy;                                            // lo que está más adentro de la pared se corre al moverse
  float lados = tapa > .99 ? 0. : fibra(q, .5, 1.) * .5 + fibra(q + corre * 1.5, -.8, .8) * .34 + fibra(q + corre * 3.2, 1.45, .6) * .24;
  float tapas = tapa < .01 ? 0. : fibra(qt, .5, 1.) * .5 + fibra(qt + correT * 1.5, -.8, .8) * .34 + fibra(qt + correT * 3.2, 1.45, .6) * .24;
  float junto = smoothstep(45., 8., d); if (junto > 0.) { vec2 qf = mix(q, qt, step(.5, tapa)); float fina = fibra(qf, .5, 3.1) * .5 + fibra(qf, -.8, 2.7) * .5; lados = mix(lados, lados * .6 + fina * .45, junto); tapas = mix(tapas, tapas * .6 + fina * .45, junto); }      // de cerca salen las fibras más finas
  float trama = mix(lados, tapas, tapa), h = haces(vP.xy + vP.z * vec2(.35, .2));
  float luz = mix(.93, .6, pow(alto, .8)) + .05 * max(0., N.z); luz *= .88 + .16 * h;
  float gu = vUV.x * uVuelta / 3.9, corrida = clamp(corre.x, -1.6, 1.6) * 3.; vec2 uvD = vec2(fract((vUV.x * uVuelta + corrida) / uVuelta), .5), v0 = texture2D(tDetras, uvD).xy, v1 = texture2D(tDetras, uvD + vec2(.0104, 0.)).xy, vm = texture2D(tDetras, uvD - vec2(.0104, 0.)).xy;
  float ff = fract(uvD.x * 96.), ve = mix(v0.x, v1.x, ff), junta = max(v0.y * (1. - abs(ff - .5) * 2.), max(v1.y * ff, vm.y * (1. - ff)) * .4);
  vec3 vecina = mix(vec3(.94, .96, .96), vec3(.90, .72, .86), smoothstep(.15, .9, ve)); vecina = mix(vecina, vec3(.99, 1., 1.), junta * .5);
  vec3 col = mix(vecina, vec3(.95, .985, 1.), tapa * .9) * luz * (.93 + (trama - .4) * .42 * smoothstep(120., 10., d));
  col = mix(col, vec3(.95, .985, 1.) * (luz * .8 + .2), pow(1. - abs(dot(V, N)), 2.4) * .4);    // de canto se atraviesa más pared: más blanca
  if (uBano.y + uBano.z + uGota.w > 0.) col = deAfuera(col, V, mix(q + corre * 5., qt + correT * 5., step(.5, tapa)), d);
  gl_FragColor = vec4(col * mix(1., .93, uSal), 1.); }`,hiloV:`attribute vec4 aS; varying float vA, vX, vK; uniform float uPx;
void main() { vec2 uv = aS.xy; vec3 a = pared(uv + (aS.zw - .5) * vec2(.018, .05)), b = forma(uv); float l = distance(pared(uv), b), k = position.y; vec3 p = mix(b, a, k); p.z -= sin(k * 3.14159) * l * .06 * (aS.z - .3);
  vec4 q = viewMatrix * vec4(p, 1.), qa = viewMatrix * vec4(a, 1.), qb = viewMatrix * vec4(b, 1.); vec2 d = qa.xy / max(1., -qa.z) - qb.xy / max(1., -qb.z); d /= max(1e-5, length(d));
  float ancho = mix(.045, .13, pow(abs(k * 2. - 1.), 3.)) * (.6 + aS.w), menor = -q.z * uPx * .7; q.xy += vec2(-d.y, d.x) * max(ancho, menor) * position.x;
  vX = position.x; vK = k; vA = smoothstep(.8, 3., l) * (.35 + .65 * aS.w) * min(1., ancho / max(1e-4, menor) + .35) * step(q.z, -3.); gl_Position = projectionMatrix * q; }`,hiloF:"varying float vA, vX, vK; void main() { gl_FragColor = vec4(mix(vec3(1.), vec3(.88, .95, .98), vK), vA * (1. - vX * vX) * .9 * smoothstep(1., .82, vK)); }",corteF:"varying float vL; varying vec3 vP; void main() { float lam = .5 + .5 * sin(vL * 44. + ruido(vP.xy * .3) * 3.); vec3 c = vL < 1. ? mix(vec3(.72, .80, .86), vec3(.97, 1., 1.), lam * .5 + .5 * sin(clamp(vL, 0., 1.) * 3.14159)) : vec3(.86, .92, .95) * mix(1., .62, vL - 1.); gl_FragColor = vec4(c * (.8 + .2 * haces(vP.xy)), 1.); }",capaV:n=>`invariant gl_Position; varying vec3 vP, vN; varying vec2 vUV; void main() { vec2 uv = position.xy / REJA; vUV = uv; vN = -afuera(uv); vP = forma(uv) + vN * ${n}; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,membranaF:`varying vec3 vP, vN; varying vec2 vUV; uniform float uT;
void main() { vec3 V = normalize(vP - cameraPosition), N = normalize(vN); float f = pow(1. - abs(dot(V, N)), 2.), c = corre(vUV), suelta = smoothstep(.04, .3, uT), lejosTapa = smoothstep(.95, .7, abs(N.z)), d = distance(vP, cameraPosition);
  vec2 q = vec2(vUV.x * uVuelta * .42, vUV.y * 82.) / 4.;                                    // estirada a lo largo, como corren los granitos: que no parezca un muro de células
  q += .4 * vec2(ruido(q * 1.3 + uReloj * .05), ruido(q * 1.3 + 9.)); float h = red(q), an = .05 + .07 * ruido(q * .8 + 4.), gordo = smoothstep(an, an * .15, h), orilla = smoothstep(an * 1.9, an, h) * (1. - gordo), cerca = smoothstep(120., 30., d) * smoothstep(3., 26., d) * lejosTapa;
  vec3 col = vec3(.94, .985, .98) * mix(1.05, .7, altura(vP)); col = mix(col, vec3(.45, .52, .60), orilla * .75) + gordo * gordo * .12;                                    // el hilo es un cilindro claro: brilla en medio y oscurece en la orilla
  gl_FragColor = vec4(col, clamp(.04 + .12 * smoothstep(.45, .85, c) * lejosTapa + (gordo * .42 + orilla * .14) * cerca + f * mix(.16, .5, suelta) + suelta * .1, 0., 1.)); }`,granoV:`attribute vec4 aS; varying vec2 vQ; varying float vA; uniform float uReloj, uVuelta;
void main() { vec2 uv = vec2(fract(aS.x + uReloj * aS.z / uVuelta), aS.y + .006 * sin(uReloj * .5 + aS.x * 40.)); vec3 p = forma(uv) - afuera(uv) * (.4 + aS.w); vec4 q = viewMatrix * vec4(p, 1.); vA = smoothstep(3., 9., -q.z); q.xy += position.xy * aS.w * .5; vQ = position.xy; gl_Position = projectionMatrix * q; }`,granoF:`varying vec2 vQ; varying float vA; void main() { ${n0} float b = smoothstep(-.7, 1., -vQ.y); vec3 c = mix(vec3(.74, .82, .88), vec3(1.), b * .7 + .3 * smoothstep(.8, .1, r)); gl_FragColor = vec4(c, vA * smoothstep(1., .45, r) * .8); }`,quitaF:"varying vec3 vP, vN; varying vec2 vUV; void main() { vec3 V = normalize(vP - cameraPosition); gl_FragColor = vec4(pasa(uFuera > .5 ? cuerda(vP, V) : max(0., distance(vP, cameraPosition) - entrada(V))), 1.); }",daF:`varying vec3 vP, vN; varying vec2 vUV;
void main() { vec3 V = normalize(vP - cameraPosition), N = normalize(vN); float d = distance(vP, cameraPosition), d0 = uFuera > .5 ? d - min(d, cuerda(vP, V)) : min(d, entrada(V)); N = normalize(N + (corre(vUV) - .5) * .35 * vec3(uEjeX.xy, .4));
  vec3 H = normalize(normalize(vec3(.25, .1, -1.)) - V); float s = pow(max(0., dot(N, H)), 50.) * .2 + pow(1. - abs(dot(V, N)), 4.) * .1;
  gl_FragColor = vec4(brillo(V, d0, d) + pasa(d - d0) * vec3(.8, .95, 1.) * s, 1.); }`,cordon:n=>`uniform float uReloj; uniform vec3 uA[${n}], uB[${n}], uM[${n}];
vec3 cordon(int i, float k) { return mix(mix(uA[i], uM[i], k), mix(uM[i], uB[i], k), k) + vec3(0., 0., sin(k * 6.283 + float(i) * 2. + uReloj * .25) * .5); }`,cordonV:`attribute float aI; varying vec3 vP, vN; varying vec2 vK;
void main() { int i = int(aI + .5); float k = position.x, e = 6.28318 * position.y; vec3 t = normalize(cordon(i, min(1., k + .02)) - cordon(i, max(0., k - .02))), a = normalize(cross(t, vec3(.1, .2, 1.))), b = cross(t, a);
  float r = mix(.42, 2.4, pow(abs(k * 2. - 1.), 7.)) + .3 * smoothstep(.3, 1., sin(k * 26. - uReloj * 1.2 + float(i) * 3.)); vK = vec2(k, position.y + float(i)); vN = a * cos(e) + b * sin(e); vP = cordon(i, k) + vN * r; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,cordonF:`varying vec3 vP, vN; varying vec2 vK; void main() { vec3 V = normalize(vP - cameraPosition), N = normalize(vN); if (dot(N, V) > 0.) N = -N; float d = distance(vP, cameraPosition), d0 = min(d, entrada(V)), f = 1. - abs(dot(N, V)), l = .5 - .5 * N.z;
  gl_FragColor = vec4(mix(vec3(.80, .87, .92), vec3(1.), l * .6 + f * .4) * pasa(d - d0) + brillo(V, d0, d), (.16 + .62 * f + .3 * smoothstep(.45, .8, ruido(vec2(vK.x * 34. - uReloj * 1.1, vK.y * 9.)))) * smoothstep(20., 60., d) * smoothstep(0., .07, vK.x) * smoothstep(1., .93, vK.x)); }`,viajeroV:`attribute vec4 aS; varying vec2 vQ; varying vec3 vP; varying float vA;
void main() { int i = int(aS.x + .5); float k = fract(aS.y + uReloj * aS.z / distance(uA[i], uB[i])); vP = cordon(i, k) + vec3(sin(aS.y * 90.), cos(aS.y * 70.), sin(aS.y * 50.)) * .7; vec4 q = viewMatrix * vec4(vP, 1.); vA = smoothstep(8., 22., -q.z); q.xy += position.xy * aS.w * .5; vQ = position.xy; gl_Position = projectionMatrix * q; }`,viajeroF:`varying vec2 vQ; varying vec3 vP; varying float vA; void main() { ${n0} vec3 V = normalize(vP - cameraPosition); float d = distance(vP, cameraPosition), d0 = min(d, entrada(V)); gl_FragColor = vec4(mix(vec3(.78, .86, .92), vec3(1.), smoothstep(-.7, 1., -vQ.y)) * pasa(d - d0) + brillo(V, d0, d) * .6, vA * smoothstep(1., .75, r) * .95); }`,bolaV:"varying vec3 vP, vN, vL; void main() { vL = position; vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; vN = normalize(mat3(modelMatrix) * (normal / vec3(1., 1., .6))); gl_Position = projectionMatrix * viewMatrix * p; }",nucleoF:`varying vec3 vP, vN, vL; uniform vec3 uC;
float r3(vec3 p) { float z = floor(p.z), f = fract(p.z); f = f * f * (3. - 2. * f); return mix(ruido(p.xy + z * 17.3), ruido(p.xy + (z + 1.) * 17.3), f); }
float bola(vec3 dir, vec3 c, float r) { vec3 o = vP - uC; return smoothstep(r, r * .55, length(o + dir * dot(c - o, dir) - c)); }
void main() { vec3 V = normalize(vP - cameraPosition), N = normalize(vN), q = refract(V, N, .92); float d = distance(vP, cameraPosition), d0 = min(d, entrada(V)), f = 1. - abs(dot(N, V));
  float cro = smoothstep(.45, .75, r3(vL * 7. + 20.)) * .5 + smoothstep(.45, .75, r3((vL + q * .25) * 9. + 40.)) * .3 + smoothstep(.4, .8, r3((vL + q * .5) * 17. + 60.)) * .35;                  // cromatina: grumos a dos profundidades
  float luz = .62 + .42 * smoothstep(-.9, .9, -N.z - q.z * .3); vec3 col = mix(vec3(.97, .98, 1.), vec3(.62, .68, .82), cro * .8) * luz;
  float nu = max(bola(q, vec3(1.8, -1.2, .6), 2.3), bola(q, vec3(-2.6, 1.8, -1.), 1.6)); col = mix(col, vec3(.50, .54, .74) * (luz + .1), nu * .75);
  col = mix(col, vec3(1.), pow(f, 3.) * .8) + pow(max(0., dot(N, normalize(normalize(vec3(.3, .2, 1.)) - V))), 40.) * .35;
  gl_FragColor = vec4(col * pasa(d - d0) + brillo(V, d0, d) * .7, 1.); }`,fundaF:"varying vec3 vP, vN, vL; void main() { vec3 V = normalize(vP - cameraPosition); float d = distance(vP, cameraPosition), f = pow(1. - abs(dot(normalize(vN), V)), 1.6); gl_FragColor = vec4(vec3(.95, 1., 1.) * pasa(d - min(d, entrada(V))), f * .5 + .05); }",afueraF:`varying vec3 vP, vN; varying vec2 vUV;
void main() { vec3 V = normalize(vP - cameraPosition), N = -normalize(vN); float d = distance(vP, cameraPosition), f = pow(1. - abs(dot(V, N)), 3.6), c = corre(vUV); vec3 M = normalize(N + (c - .5) * .3 * vec3(uEjeX.xy, .4));
  float s = pow(max(0., dot(M, normalize(normalize(vec3(-.3, .2, 1.)) - V))), 38.) * .55 + pow(max(0., dot(M, normalize(normalize(vec3(.3, .1, -1.)) - V))), 26.) * .4;
  gl_FragColor = vec4(mix(vec3(.93, .97, 1.), vec3(1.), s), clamp(.04 + .08 * smoothstep(.5, .85, c) + f * .85 + s, 0., 1.) * smoothstep(.5, 5., d)); }`,aguaV:`attribute vec4 aS; varying vec2 vQ; varying float vA; uniform float uReloj, uFlujo;
void main() { vec2 uv = vec2(aS.x, .15 + aS.y * .7); float k = fract(aS.z + uReloj * (.35 + aS.w * .3) * sign(uFlujo)); vec3 n = -afuera(uv), p = forma(uv) + n * mix(12., -4., k); vec4 q = viewMatrix * vec4(p, 1.), q2 = viewMatrix * vec4(p + n, 1.); vec2 d = q2.xy - q.xy; d /= max(.001, length(d));
  vA = min(1., abs(uFlujo)) * sin(k * 3.14159) * smoothstep(4., 10., -q.z); vec2 e = position.xy * vec2(.26, .95); q.xy += vec2(d.y, -d.x) * e.x + d * e.y; vQ = position.xy; gl_Position = projectionMatrix * q; }`,aguaF:"varying vec2 vQ; varying float vA; void main() { gl_FragColor = vec4(.84, .97, 1., vA * smoothstep(1., .35, length(vQ))); }"};var mt=96,bi=34,hS={ligera:{granos:420,hilos:260,pasos:4},alta:{granos:1100,hilos:620,pasos:7},deluxe:{granos:1900,hilos:1e3,pasos:12}},dS=9,Gc=1.7,Ri=(n,e,t)=>n+(e-n)*t,vp=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),a0=(n,e,t)=>{let i=vp((t-n)/(e-n));return i*i*(3-2*i)},fp=n=>()=>(n=n*16807%2147483647)/2147483647;function pS(n,e){let t=[],i=n.length;for(let o=0;o<i;o++)for(let l=0;l<12;l++){let c=l/12,u=n[(o+i-1)%i],h=n[o],m=n[(o+1)%i],p=n[(o+2)%i];t.push([0,1].map(d=>.5*(2*h[d]+(m[d]-u[d])*c+(2*u[d]-5*h[d]+4*m[d]-p[d])*c*c+(3*h[d]-u[d]-3*m[d]+p[d])*c*c*c)))}let r=[0];for(let o=1;o<=t.length;o++){let l=t[o-1],c=t[o%t.length];r.push(r[o-1]+Math.hypot(c[0]-l[0],c[1]-l[1]))}let a=r[t.length],s=[];for(let o=0,l=0;o<e;o++){let c=a*o/e;for(;r[l+1]<c;)l++;let u=t[l],h=t[(l+1)%t.length],m=(c-r[l])/(r[l+1]-r[l]||1);s.push([Ri(u[0],h[0],m),Ri(u[1],h[1],m)])}return{puntos:s,largo:a}}var bp=(n,e)=>n[(e+n.length-1)%n.length],Io=(n,e)=>n[(e+1)%n.length];function mS(n,e){for(let t=0;t<e;t++)n=n.map((i,r)=>{let a=bp(n,r),s=Io(n,r);return[i[0]/2+(a[0]+s[0])/4,i[1]/2+(a[1]+s[1])/4]});return n}var fS=n=>n.map((e,t)=>{let i=bp(n,t),r=Io(n,t),a=Math.hypot(r[0]-i[0],r[1]-i[1])||1;return[(r[1]-i[1])/a,-(r[0]-i[0])/a]}),o0=n=>n.reduce((e,t)=>[e[0]+t[0]/n.length,e[1]+t[1]/n.length],[0,0]);function gS(n,e){let t=o0(n),i=g=>(g[0]-t[0])*e.x+(g[1]-t[1])*e.y,r=g=>-(g[0]-t[0])*e.y+(g[1]-t[1])*e.x,a=n.map(i),s=Math.min(...a),o=Math.max(...a),l=24,c=Array.from({length:l+1},(g,f)=>{let b=Ri(s+5,o-5,f/l),x=[];for(let S=0;S<n.length;S++){let y=a[S],_=a[(S+1)%n.length];y>b!=_>b&&x.push(Ri(r(n[S]),r(Io(n,S)),(b-y)/(_-y)))}return(Math.min(...x)+Math.max(...x))/2}),u=0,h=0,m=0,p=0;c.forEach((g,f)=>{let b=f/l-.5;u+=g,h+=b,m+=b*b,p+=b*g});let d=(p-h*u/(l+1))/(m-h*h/(l+1)),v=u/(l+1);return n.map(g=>{let f=vp(i(g),s+14,o-14),b=v+d*((f-s-5)/(o-s-10)-.5);return[t[0]+e.x*f-e.y*b,t[1]+e.y*f+e.x*b]})}function vS(n,e,t){let r=Array.from({length:241},(s,o)=>{let l=o/240*(Math.PI/2);return[Math.pow(Math.max(0,Math.cos(l)),2/n),Math.pow(Math.sin(l),2/n)]}),a=[0];for(let s=1;s<=240;s++)a.push(a[s-1]+Math.hypot((r[s][0]-r[s-1][0])*e,(r[s][1]-r[s-1][1])*t));return s=>{let o=s*a[240],l=1;for(;l<240&&a[l]<o;)l++;let c=(o-a[l-1])/(a[l]-a[l-1]||1);return[Ri(r[l-1][0],r[l][0],c),Ri(r[l-1][1],r[l][1],c)]}}function s0(n,e,t,i,r){let a=new Float32Array(mt*bi*3),s=vS(i,18,t/2);for(let o=0;o<bi;o++){let l=2*o/(bi-1)-1,[c,u]=s(Math.abs(l));for(let h=0;h<mt;h++)a.set([Ri(e[h][0],n[h][0],c),Ri(e[h][1],n[h][1],c),r+Math.sign(l)*u*t/2],(o*mt+h)*3)}return a}var gp=()=>{let n=new $r;return n.setAttribute("position",new It(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),n.setIndex([0,1,2,1,3,2]),n},sr=null;function bS(){if(sr)return sr;let n=new Uint8Array(65536),e=t=>t-Math.floor(t);for(let t=0;t<256;t++)for(let i=0;i<256;i++){let r=e(i*.1031),a=e(t*.1031),s=r,o=r*(a+33.33)+a*(s+33.33)+s*(r+33.33);r+=o,a+=o,s+=o,n[t*256+i]=e((r+a)*s)*255}return sr=new Yn(n,256,256,lc,Ei),sr.wrapS=sr.wrapT=yr,sr.magFilter=sr.minFilter=Dt,sr.needsUpdate=!0,sr}function l0(n,{nivel:e="alta",vecinas:t=[]}={}){let i=hS[e],{puntos:r,largo:a}=pS(n.contorno,mt),s=fS(r),o=r.map((X,le)=>[X[0]-s[le][0]*Gc,X[1]-s[le][1]*Gc]),l=o0(r),c=-ar/2-1,u=0,h=0,m=0;for(let X of r){let le=X[0]-l[0],he=X[1]-l[1];u+=le*le,h+=le*he,m+=he*he}let p=.5*Math.atan2(2*h,u-m),d=new A(Math.cos(p),Math.sin(p),0);d.y<0&&d.negate();let v=new A(-d.y,d.x,0),g=new A(l[0],l[1],c),f=X=>(X[0]-l[0])*d.x+(X[1]-l[1])*d.y,b=X=>(X[0]-l[0])*v.x+(X[1]-l[1])*v.y,x=o.map(f),S=Math.min(...x),y=Math.max(...x),_=y-S,E=gS(o,d),C=s0(o,E,ar+2,6,c),D=mS(o,70).map(X=>{let le=f(X)*.67,he=b(X)*.8;return[l[0]+d.x*le+v.x*he,l[1]+d.y*le+v.y*he]}),R=Math.max(...E.map(X=>Math.abs(f(X)))),H=Math.min(...[1,-1].map(X=>Math.max(...D.map(le=>X*f(le)))))-14,F=E.map(X=>{let le=f(X)*H/R,he=b(X)*.8;return[l[0]+d.x*le+v.x*he,l[1]+d.y*le+v.y*he]}),V=s0(D,F,ar*.78,2.3,c),U=new Float32Array(mt*bi*4),W=new Float32Array(mt*bi*4),z=0;for(let X=0;X<mt*bi;X++){let le=Math.abs(f([C[X*3],C[X*3+1]]));for(let he=0;he<3;he++)U[X*4+he]=C[X*3+he],W[X*4+he]=V[X*3+he];U[X*4+3]=le,z=Math.max(z,le)}for(let X=0;X<mt*bi;X++)U[X*4+3]/=z;let N=(X,le=mt,he=bi)=>{let Ee=new Yn(X,le,he,Vi,mn);return Ee.needsUpdate=!0,Ee},G=0,Z=(X,le,he)=>{let Ee=(Math.min(bi-1,le)*mt+(X%mt+mt)%mt)*4,De=a0(0,1,he*1.6-(1-U[Ee+3])*.6);return[0,1,2].map(Re=>Ri(U[Ee+Re],W[Ee+Re],De))};function se(X,le,he=G){let Ee=(X%1+1)%1*mt,De=le*(bi-1),Re=Math.floor(Ee),He=Math.floor(De),at=Ee-Re,nn=De-He,qi=Z(Re,He,he),Ft=Z(Re+1,He,he),si=Z(Re,He+1,he),ci=Z(Re+1,He+1,he),[rn,Nr,ko]=[0,1,2].map(w=>Ri(Ri(qi[w],Ft[w],at),Ri(si[w],ci[w],at),nn));return new A(rn,Nr,ko)}function fe(X){let le=0,he=[l[0],l[1],c],Ee=Re=>Re.map((He,at)=>He-he[at]),De=(Re,He,at)=>Re[0]*(He[1]*at[2]-He[2]*at[1])-Re[1]*(He[0]*at[2]-He[2]*at[0])+Re[2]*(He[0]*at[1]-He[1]*at[0]);for(let Re=0;Re<bi-1;Re++)for(let He=0;He<mt;He++){let at=Ee(Z(He,Re,X)),nn=Ee(Z(He+1,Re,X)),qi=Ee(Z(He+1,Re+1,X)),Ft=Ee(Z(He,Re+1,X));le+=De(at,nn,qi)+De(at,qi,Ft)}return Math.abs(le)/6}let q=mt/2,ce=[...Array.from({length:bi/2},(X,le)=>le*2),bi-1],de=ce.length,ue=new Float32Array(q*de*3),Te=new Float32Array(q*de*3);function me(X,le){for(let he=0;he<de;he++)for(let Ee=0;Ee<q;Ee++){let De=Z(Ee*2,ce[he],le),Re=(he*q+Ee)*3;X[Re]=De[0],X[Re+1]=De[1],X[Re+2]=De[2]}}me(ue,0),me(Te,0);let Pe=new A,ze=new A,ke=new A,re=new A,oe=new A,L=new A,Y=new A,T=new dn;function M(X,le){let he=le?ue:Te,Ee=1e9,De=0;for(let Ft=0;Ft<q*de;Ft++){let si=he[Ft*3]-X.x,ci=he[Ft*3+1]-X.y,rn=he[Ft*3+2]-X.z,Nr=si*si+ci*ci+rn*rn;Nr<Ee&&(Ee=Nr,De=Ft)}let Re=De%q,He=(De-Re)/q,at=(Ft,si,ci)=>Ft.fromArray(he,(ci*q+(si+q)%q)*3);Ee=1e9,Y.set(0,0,0);for(let Ft=Math.max(0,He-1);Ft<=Math.min(de-2,He);Ft++)for(let si=Re-1;si<=Re;si++)for(let ci=0;ci<2;ci++){if(at(Pe,si,Ft),ci?(at(ze,si+1,Ft+1),at(ke,si,Ft+1)):(at(ze,si+1,Ft),at(ke,si+1,Ft+1)),T.set(Pe,ze,ke),T.getNormal(L),L.lengthSq()<.5)continue;T.closestPointToPoint(X,oe);let rn=oe.distanceToSquared(X);rn<Ee-1e-6?(Ee=rn,re.copy(oe),Y.copy(L)):rn<Ee+1e-6&&Y.add(L)}let nn=Y.dot(oe.copy(X).sub(re))<=0?1:-1,qi=Math.sqrt(Ee)*nn;return Ee>1e-4?oe.copy(X).sub(re).multiplyScalar(1/qi):oe.copy(Y).normalize().negate(),{d:qi,x:oe.x,y:oe.y,z:oe.z}}let P=fe(0),j=Array.from({length:41},(X,le)=>fe(le/40)/P),k=X=>{for(let le=1;le<=40;le++)if(j[le]<=X)return vp((le-1+(j[le-1]-X)/(j[le-1]-j[le]||1))/40);return 1},K=new Float32Array(mt*4),ee=r.map((X,le)=>{let he=X[0]+s[le][0]*9,Ee=X[1]+s[le][1]*9,De=t.find(Re=>Re.dentro(he,Ee));return Math.min(1,De?De.color:.5)}),I=r.map((X,le)=>t.findIndex(he=>he.dentro(X[0]+s[le][0]*9,X[1]+s[le][1]*9)));for(let X=0;X<mt;X++)K[X*4]=ee[X]*.4+(Io(ee,X)+bp(ee,X))*.3,K[X*4+1]=I[X]!==Io(I,X)?1:0,K[X*4+3]=1;let Q={tRuido:{value:bS()},tPared:{value:N(U)},tChica:{value:N(W)},tDetras:{value:N(K,mt,1)},uT:{value:0},uReloj:{value:0},uConc:{value:1},uColor:{value:n.color},uTecho:{value:c+ar/2},uPiso:{value:c-ar/2},uAbsorbe:{value:new A(...Vg)},uEjeX:{value:d},uEjeY:{value:v},uPasos:{value:i.pasos},uFlujo:{value:0},uSal:{value:0},uGota:{value:new pt(0,0,0,0)},uBano:{value:new A(0,0,0)},uGolpe:{value:new ae},uCae:{value:new ae},uTam:{value:new ae(...mp)},tMezcla:{value:null},uLleno:{value:0},uDeshace:{value:0},uHueso:{value:_/2-20},uPx:{value:.002},uVuelta:{value:a},uFuera:{value:0},uMedio:{value:g},uEjes:{value:new A(1,1,1)}},ve=null,ge=r0(mt,bi),ne=new di,Xe=new li(g.clone(),_),pe=(X,le,he)=>{let Ee=new ei({depthWrite:!le.transparent,...le,uniforms:{...Q,...le.uniforms||{}}});X.boundingSphere=Xe;let De=new _t(X,Ee);return De.frustumCulled=!1,De.renderOrder=he,ne.add(De),De},ye=new dt;{let X=[],le=[];for(let he=0;he<bi;he++)for(let Ee=0;Ee<=mt;Ee++)X.push(Ee,he,0);for(let he=0;he<bi-1;he++)for(let Ee=0;Ee<mt;Ee++){let De=he*(mt+1)+Ee,Re=De+mt+1;le.push(De,De+1,Re+1,De,Re+1,Re)}ye.setAttribute("position",new It(new Float32Array(X),3)),ye.setIndex(le)}pe(ye,{side:Yt,vertexShader:ge+xt.paredV,fragmentShader:tn+xt.paredF},0);{let X=new dt,le=[],he=[],Ee=[[-1.6,-.4],[Gc,-.4],[Gc,-dS-3]];Ee.forEach(([De,Re],He)=>r.forEach((at,nn)=>le.push(at[0]-s[nn][0]*De,at[1]-s[nn][1]*De,Re))||He);for(let De=0;De<2;De++)for(let Re=0;Re<mt;Re++){let He=De*mt+Re,at=De*mt+(Re+1)%mt;he.push(He,at,at+mt,He,at+mt,He+mt)}X.setAttribute("position",new It(new Float32Array(le),3)),X.setAttribute("aL",new It(new Float32Array(Ee.flatMap((De,Re)=>r.map(()=>Re))),1)),X.setIndex(he),ve=pe(X,{side:kt,vertexShader:"attribute float aL; varying float vL; varying vec3 vP; void main() { vL = aL; vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:tn+xt.corteF},0)}{let X=new $r,le=new Float32Array(i.hilos*4),he=fp(7);X.setAttribute("position",new It(new Float32Array([-1,0,0,1,0,0,-1,.5,0,1,.5,0,-1,1,0,1,1,0]),3)),X.setIndex([0,1,2,1,3,2,2,3,4,3,5,4]);for(let Ee=0;Ee<i.hilos;Ee++)le.set([he(),.13+he()*.74,he(),he()],Ee*4);X.setAttribute("aS",new Si(le,4)),X.instanceCount=i.hilos,pe(X,{transparent:!0,side:kt,vertexShader:ge+xt.hiloV,fragmentShader:xt.hiloF},1)}pe(ye,{side:Yt,transparent:!0,vertexShader:ge+xt.capaV("0.05"),fragmentShader:tn+kc+xt.membranaF},2);{let X=gp(),le=new Float32Array(i.granos*4),he=fp(99);for(let Ee=0;Ee<i.granos;Ee++){let De=Math.floor(he()*15);le.set([he(),.2+(De+he()*.35)*.041,(De*7919%13/13-.4)*9*(.7+he()*.6),.35+he()*he()*.95],Ee*4)}X.setAttribute("aS",new Si(le,4)),X.instanceCount=i.granos,pe(X,{transparent:!0,vertexShader:ge+xt.granoV,fragmentShader:tn+xt.granoF},3)}pe(ye,{side:Yt,transparent:!0,colorWrite:!1,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,vertexShader:ge+xt.capaV("1.3"),fragmentShader:"void main() { gl_FragColor = vec4(0.); }"},3.5),pe(ye,{side:Yt,transparent:!0,blending:fo,blendSrc:ic,blendDst:tc,vertexShader:ge+xt.capaV("1.3"),fragmentShader:tn+xt.quitaF},4),pe(ye,{side:Yt,transparent:!0,blending:fo,blendSrc:go,blendDst:go,vertexShader:ge+xt.capaV("1.3"),fragmentShader:tn+kc+xt.daF},5);let ct=8,rt=S+_*.47,be=0;o.forEach((X,le)=>{b(X)>0&&Math.abs(f(X)-rt)<Math.abs(f(o[be])-rt)&&(be=le)}),b(o[be])<=0&&(be=o.findIndex(X=>b(X)>0));let Fe=be/mt,Ye=.42,yt=[[.16,.72],[.31,.24],[.52,.82],[.68,.3],[.86,.66],[.44,.12]],gt=yt.length,St=()=>({value:yt.map(()=>new A)}),wt=St(),Ae=St(),$e=St(),Ze={uA:wt,uB:Ae,uM:$e};{let he=new $r,Ee=[],De=[];for(let Re=0;Re<=26;Re++)for(let He=0;He<=9;He++)Ee.push(Re/26,He/9,0);for(let Re=0;Re<26;Re++)for(let He=0;He<9;He++){let at=Re*10+He;De.push(at,at+1,at+9+2,at,at+9+2,at+9+1)}he.setAttribute("position",new It(new Float32Array(Ee),3)),he.setIndex(De),he.setAttribute("aI",new Si(new Float32Array(yt.map((Re,He)=>He)),1)),he.instanceCount=gt,pe(he,{transparent:!0,side:kt,uniforms:Ze,vertexShader:xt.cordon(gt)+xt.cordonV,fragmentShader:tn+xt.cordonF},6)}{let X=gp(),le=Math.round(i.granos/9),he=new Float32Array(le*4);for(let Ee=0;Ee<le;Ee++)he.set([Ee%gt,Ee*.618%1,(Ee%3?1:-1)*(3+Ee%5),.4+Ee*7%10/14],Ee*4);X.setAttribute("aS",new Si(he,4)),X.instanceCount=le,pe(X,{transparent:!0,uniforms:Ze,vertexShader:xt.cordon(gt)+xt.viajeroV,fragmentShader:tn+xt.viajeroF},9)}let Ct={value:new A},jt=new _r(1,36,24),bt=pe(jt,{transparent:!0,depthWrite:!0,uniforms:{uC:Ct},vertexShader:xt.bolaV,fragmentShader:tn+xt.nucleoF},7),Xt=pe(jt,{transparent:!0,vertexShader:xt.bolaV,fragmentShader:tn+xt.fundaF},8),Wi=pe(ye,{side:Rn,transparent:!0,vertexShader:ge+xt.capaV("0.0"),fragmentShader:tn+kc+xt.afueraF},9.5);Wi.visible=!1;{let X=gp(),le=Math.round(i.granos/2.4),he=new Float32Array(le*4),Ee=fp(5);for(let De=0;De<le*4;De++)he[De]=Ee();X.setAttribute("aS",new Si(he,4)),X.instanceCount=le,pe(X,{transparent:!0,vertexShader:ge+xt.aguaV,fragmentShader:xt.aguaF},10)}function O(){let X=se(Fe,Ye),le=g.clone().sub(X).setZ(0).normalize();Ct.value.copy(X).addScaledVector(le,ct*.74+.8),bt.position.copy(Ct.value),bt.lookAt(Ct.value.clone().add(le)),bt.scale.set(ct,ct,ct*.76),Xt.position.copy(bt.position),Xt.quaternion.copy(bt.quaternion),Xt.scale.copy(bt.scale).multiplyScalar(1.17),yt.forEach(([he,Ee],De)=>{let Re=se(he,Ee),He=De<4?Ct.value.clone().addScaledVector(Re.clone().sub(Ct.value).normalize(),ct*.8):se(yt[De-4][0]+.09,.45);wt.value[De].copy(He),Ae.value[De].copy(Re),$e.value[De].copy(He).add(Re).multiplyScalar(.5).lerp(g,.32),$e.value[De].z+=De%2?4:-4})}let On=0;x.forEach((X,le)=>{X<x[On]&&(On=le)});let bs=()=>{let X=se(On/mt,.5);return(X.x-l[0])*d.x+(X.y-l[1])*d.y},Nt=-1;function va(X){if(X===Nt)return G;Nt=X,G=k(X),me(Te,G),Q.uT.value=G,Q.uConc.value=1/X,O();let le=a0(0,1,G);return Q.uEjes.value.set(Ri(_*.5,-f(D[On]),le)*1.02,Ri(21,15.5,le),Ri(ar/2,ar*.39,le)),G}function _s(X,le){Q.uFuera.value=X&&!le?1:0,Wi.visible=X&&!le,ve&&(ve.visible=le)}let xs=(X,le=0)=>{let he=g.clone().addScaledVector(d,X);return he.z+=le,he};return va(1),{techo:c+ar/2,grupo:ne,U:Q,centro:g,eje:d,ojo:_s,enEje:xs,cerca:M,punta:bs,lado:v,LARGO:_,xMin:S,xMax:y,poner:va,sitio:se,tabla:j,volumen:P,nucleo:Ct.value,radioNucleo:ct,contorno:r,anclaNucleo:[Fe,Ye],medios:$e.value,triangulos:()=>ne.children.reduce((X,le)=>X+le.geometry.index.count/3*(le.geometry.isInstancedBufferGeometry?le.geometry.instanceCount:1),0),soltar(){for(let X of ne.children)X.geometry.dispose(),X.material.dispose();Q.tPared.value.dispose(),Q.tChica.value.dispose(),Q.tDetras.value.dispose()}}}var ha=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),_p=n=>Math.atan2(Math.sin(n),Math.cos(n)),Do={dentro:6,paseo:2.2,hueco:1,pared:1.2,nucleo:4},_S=.8,ps=1.35;function c0(n){let e=new A,t=new A,i=new A,r=new A,a=new A,s=new A,o=new A,l=new A,c=new A,u=Math.atan2(n.eje.y,n.eje.x),h={yaw:0,pitch:0,vy:0,vp:0},m=null,p=null,d=!1,v=!1,g=1,f=0,b=0,x=U=>{for(let W=0;W<12;W++){let z=n.cerca(U,!0);if(z.d>=1.5)break;U.x+=z.x*(1.55-z.d),U.y+=z.y*(1.55-z.d),U.z+=z.z*(1.55-z.d)}return U},S=x(n.enEje(n.xMin+n.LARGO*.17,-1)),y=x(n.enEje(n.xMin+n.LARGO*.035,-1));function _(U){let W=Math.cos(h.pitch),z=u+h.yaw;return U.set(Math.cos(z)*W,Math.sin(z)*W,Math.sin(h.pitch))}function E(U){let W=n.cerca(U,!1),z=n.cerca(U,!0),N=v?-1:1,G=r.copy(U).sub(n.nucleo),Z=G.length()||1;return[{d:W.d*N-(v?Do.hueco:m?.que==="paseo"?Do.paseo:Do.dentro),x:W.x*N,y:W.y*N,z:W.z*N,cruza:W.d*N<0},{d:z.d-Do.pared,x:z.x,y:z.y,z:z.z,cruza:z.d<0},{d:v?99:Z-n.radioNucleo*1.17-Do.nucleo,x:G.x/Z,y:G.y/Z,z:G.z/Z,cruza:!v&&Z<n.radioNucleo*1.17}]}function C(U){let W=E(e);c.copy(e).add(U);for(let G=0;G<5;G++){let Z=!0;if(E(c).forEach((se,fe)=>{let q=Math.min(0,W[fe].d+.03)-se.d;q>.001&&(c.x+=se.x*q,c.y+=se.y*q,c.z+=se.z*q,Z=!1)}),Z)break}if(E(c).some((G,Z)=>G.cruza||G.d<-.08&&G.d<W[Z].d-.001))return 0;let N=a.copy(c).sub(e).length();return e.copy(c),N}function D(U){let W=null,z=.6;for(let N of E(e)){let G=-(U.x*N.x+U.y*N.y+U.z*N.z);N.d<1&&G>0&&N.d<z&&(z=N.d,W=N)}return W}function R(U){let W=U.length();if(W<1e-5)return 0;let z=Math.ceil(W/_S),N=U.clone().divideScalar(z),G=0;for(let Z=0;Z<z;Z++){let se=C(N);if(G+=se,se>W/z*.4)continue;let fe=D(N);if(!fe)continue;l.set(fe.x,fe.y,fe.z),s.copy(N).addScaledVector(l,-N.dot(l)),s.length()<W/z*.4&&(s.copy(n.eje).addScaledVector(l,-n.eje.dot(l)),s.length()<.2&&s.set(-l.y,l.x,0),s.multiplyScalar(g)),s.setLength(W/z);let q=C(s);q<W/z*.3&&(g=-g,q=Math.max(q,C(s.negate()))),G+=q}return G}function H(){let U=e.clone(),W=_(new A),z=new A,N=new A,G=.5;for(let[Z,se,fe]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[.7,.7,0],[.7,-.7,0],[-.7,.7,0],[-.7,-.7,0]]){z.copy(n.eje).multiplyScalar(Z),z.x+=-n.eje.y*se,z.y+=n.eje.x*se,z.z+=fe,z.multiplyScalar(.7);let q=0;for(let ce=0;ce<5;ce++)q+=C(z.clone());q=U.distanceTo(e)*(1.3+(d?-1:1)*.3*z.dot(W)),q>G&&(G=q,N.copy(e).sub(U)),e.copy(U)}N.lengthSq()>0?i.copy(N).setLength(14):i.set(0,0,0)}function F(){let U=n.cerca(e,!1).d;U<0!==v&&(v=U<0)}let V={ojo:e,mira:h,hacia:_,orillas:E,get fuera(){return v},get cruces(){return b},get viaja(){return m?m.que:""},pared:()=>n.cerca(e,!0).d,membrana:F,pellizca(U){m=null,p=null,d=U<1,f=0,_(s),i.dot(s)*Math.log(U)<0&&i.set(0,0,0),i.addScaledVector(s,Math.log(U)*34),i.length()>60&&i.setLength(60)},voltea(){p=null},ve(U,{v:W=46,mirar:z=null,que:N="toque",espera:G=!1}={}){i.set(0,0,0),f=0,m={p:U.clone(),v:W,que:N,espera:G,de:e.clone()},z&&V.mirarA(z,U)},mirarA(U,W=e){r.copy(U).sub(W);let z=r.length();z<.5||(p={yaw:_p(Math.atan2(r.y,r.x)-u),pitch:ha(Math.asin(r.z/z),-ps,ps),v:3.2})},inclina(U,W,z=2.2){p={yaw:U,pitch:W,v:z}},centro:U=>U?y:S,en(U){e.copy(U),m=p=null,t.set(0,0,0),i.set(0,0,0),h.vy=h.vp=0,F()},toca(U){r.copy(n.nucleo).sub(e);let W=r.dot(U),z=n.radioNucleo*1.17;if(W>0&&r.lengthSq()-W*W<z*z&&!v)return{que:"nucleo",p:n.nucleo.clone(),d:W};let N=v?-1:1,G=0;c.copy(e);for(let Z=0;Z<60;Z++){let se=n.cerca(c,!0),fe=n.cerca(c,!1),q=Math.min(se.d,fe.d*N);if(q<.35){let de=se.d<fe.d*N,ue=de?se:fe,Te=de?1:N;return{que:de?"pared":"membrana",p:c.clone(),d:G,n:new A(ue.x*Te,ue.y*Te,ue.z*Te)}}let ce=Math.max(.3,q*.9);G+=ce,c.addScaledVector(U,ce)}return{que:"nada",p:c.clone(),d:G}},toque(U){let W=V.toca(U),z=n.radioNucleo*1.17;if(W.que==="nucleo"){r.copy(e).sub(W.p).setLength(z+9);let G=W.p.clone().add(r);return G.distanceTo(e)<2&&G.addScaledVector(r.normalize(),-4.5),V.ve(G,{mirar:W.p}),"nucleo"}if(W.d>42||!W.n)return V.ve(e.clone().addScaledVector(U,24),{mirar:e.clone().addScaledVector(U,200)}),"libre";let N=W.p.clone().addScaledVector(W.n,v?1.6:8);return N.distanceTo(e)<3&&(s.copy(U).addScaledVector(W.n,-U.dot(W.n)),s.length()<.25&&s.copy(n.eje).multiplyScalar(g),N.addScaledVector(s.normalize(),9)),V.ve(N,{mirar:W.p}),W.que},paso(U,W=!0){if(p){let se=ha(U*p.v),fe=_p(p.yaw-h.yaw),q=p.pitch-h.pitch;h.yaw+=fe*se,h.pitch+=q*se,h.vy=h.vp=0,Math.abs(fe)+Math.abs(q)<.004&&(p=null)}else if(W){h.yaw+=h.vy*U,h.pitch=ha(h.pitch+h.vp*U,-ps,ps);let se=Math.exp(-U*3.2);h.vy*=se,h.vp*=se}o.set(0,0,0);let z=0;if(m?(o.copy(m.p).sub(e),z=o.length(),o.setLength(Math.min(m.v,z*3.2))):i.lengthSq()>1e-4&&o.copy(i).multiplyScalar(5),t.lerp(o,ha(U*9)),t.lengthSq()<.001&&!m)return t.set(0,0,0),i.set(0,0,0),0;let N=a.copy(e).clone(),G=v;R(o.copy(t).multiplyScalar(U)),m||i.multiplyScalar(Math.exp(-5*U)),n.cerca(e,!1).d<0!==G&&b++;let Z=N.distanceTo(e);if(!m&&!p&&!d&&i.length()>.5&&Z>.04&&(r.copy(e).sub(N).divideScalar(Z),_(s),r.dot(s)<.9)){let se=ha(U*2.6);h.yaw+=_p(Math.atan2(r.y,r.x)-u-h.yaw)*se*(Math.abs(r.z)>.9?0:1),h.pitch+=(ha(Math.asin(ha(r.z,-1,1)),-ps,ps)-h.pitch)*se}if(!m&&i.length()>2&&(f=Z<t.length()*U*.15?f+U:0,f>.16&&(f=0,H())),m){let se=m.p.distanceTo(e);if(se<.4)m=null;else if(!m.espera&&(f=se>z-.02*U*m.v?f+U:Math.max(0,f-U),f>(m.que==="centro"?1.2:m.que==="toque"?.25:.5))){let fe=m.que==="toque"&&m.de.distanceTo(e)<3;m=null,f=0,fe&&(p=null,H())}}return Z}};return V.en(S),V}var je=n=>document.getElementById(n),Ep=new URLSearchParams(location.search),Fi=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),cr=(n,e,t)=>n+(e-n)*t,ni=(n,e,t)=>{let i=Fi((t-n)/(e-n));return i*i*(3-2*i)},Lr=46,b0=74,xS=2,Cp=4,_0=Pg({pieza:"ph"});je("fuentes").replaceChildren(...jg.map(([n,e,t])=>{let i=document.createElement("li"),r=document.createElement("b"),a=document.createElement("a");return r.textContent=n,a.textContent=e,a.href=t,a.target="_blank",a.rel="noopener",i.append(r,a),i}));je("credito").textContent=vi.credito;var qe="portada",Ni="alta",Ci=1,qt=1,xp=.2,wp=.2,Jc=1e3,Ap=0,Gt,fa,gs,da,Hc,ut=null,qc="A",Me=null,Pr=0,Zt=0,_i=0,ft=0,zo=0,ms=9,vs=9,Ir=!1,pa=!0,Vt={x:0,y:0,z:1},Xc=1.25,No=10,Fn=null,ie={cel:Dc(),porta:Nc(),modo:"",quieto:0,flujo:0,t:9,cayo:!0,sale:!1,vDe:1,lleno:1,vista:9},Un=new Jt(Lr,1,.002,6),Mt=new Jt(Lr,1,.4,6e3),Pi=()=>Eo();function ji(n){qe=n,document.body.dataset.etapa=n;let e=n==="campo"||n==="entra"||n==="dentro"||n==="sale"&&Zt>.5;document.body.dataset.tema=e?"oscuro":"claro",je("b-regresar").hidden=!(n==="campo"||n==="dentro"),je("b-regresar").setAttribute("aria-label",n==="dentro"?"Salir de la célula":"Regresar al microscopio"),je("chapa").hidden=!(n==="campo"||n==="entra"||n==="dentro"),x0(),je("credito").hidden=n!=="campo",je("enfoque").hidden=!(n==="campo"&&!Ir),Fo()}function x0(){let n=qe==="campo"||ft<.3?"400× · foto real":"Modelo · acelerado";je("chapa").textContent!==n&&(je("chapa").textContent=n)}function Fo(){let[n,e,t=!0]={portada:["Entra a una célula de cebolla.","Empezar"],viaje:["Desliza hacia arriba para acercarte al lente.","Acercar",!1],campo:Ir?["Toca una célula morada.",""]:["Enfoca hasta ver las orillas.",""],entra:["",""],sale:["",""],dentro:{"":["Estás dentro de la vacuola. Toca algo para acercarte.","Echar agua con sal afuera"],sal:[ie.sale?"Afuera hay más sal. El agua de la célula se sale.":"",""],seca:["La célula se encogió. Su pared, que es dura, se quedó en su lugar.","Echar agua sola afuera"],agua:[ie.sale?"El agua regresa a la vacuola.":"",""],llena:["Llena otra vez: la membrana toca la pared.","Salir de la célula"]}[ie.modo]}[qe];je("haz").textContent!==n&&(je("haz").textContent=n),je("haz").hidden=!n,je("b-haz").hidden=!e,je("b-haz").textContent=e,je("b-haz").classList.toggle("principal",t),je("b-haz").classList.toggle("sobre",!t)}var Yc=Ig({alCambiar:()=>{Gt&&(Yc.nivel==="ligera"&&(Ni="ligera"),Zc())}});Ni=["ligera","alta","deluxe"].includes(Ep.get("calidad")||"")?Ep.get("calidad"):Yc.nivel==="ligera"?"ligera":"alta";var y0=()=>Math.min(devicePixelRatio||1,{ligera:1,alta:Yc.nivel==="media"?1.5:2,deluxe:2.5}[Ni]);async function yS(){Gt=new xc({canvas:je("lienzo"),antialias:Ni!=="ligera",alpha:!0,powerPreference:"high-performance"}),Gt.toneMapping=vo,Gt.toneMappingExposure=1,Gt.autoClear=!0;let n=await new Kr().loadAsync(new URL(vi.archivos[Ni],new URL("../entrar.js",import.meta.url).href).href);Hc=Hg(n),fa=await e0(Gt,Hc,{nivel:Ni}),gs=new Tn,da=Wg(Hc),gs.add(da.malla),$c("A"),Zc(),MS(),ji("viaje"),requestAnimationFrame(Lp),je("lienzo").classList.add("listo"),je("fija").classList.add("se-va"),setTimeout(()=>{je("fija").hidden=!0},600)}function $c(n){if(ut&&qc===n&&ut.nivel===Ni)return;let e=ut;qc=n,Fn?.soltar(),Fn=null,ie.lleno=1;let t=Object.values(ca).filter(r=>r.id!==n).map(r=>({color:r.color,dentro:(a,s)=>Fd(r.contorno,a,s)}));ut=Object.assign(l0(ca[n],{nivel:Ni,vecinas:t}),{nivel:Ni}),ut.grupo.visible=!1,gs.add(ut.grupo),da.recortar(n),Fn=i0(Gt,Ni,ut.U.tRuido.value),Fn.paso(.03,1,1),ut.U.tMezcla.value=Fn.textura(),Fn.reinicia();let i=Me;Me=c0(ut),i&&e.id===n&&(ut.poner(ie.cel.V),Me.en(i.ojo),Object.assign(Me.mira,i.mira)),ut.id=n,e&&(gs.remove(e.grupo),e.soltar())}function MS(){let n=ut.grupo,e=n.children.map(t=>t.visible);n.visible=!0;for(let t of n.children)t.visible=!0;Gt.setViewport(0,0,8,8),Mt.position.copy(Me.ojo),Mt.lookAt(ut.centro),Gt.render(gs,Mt),n.children.forEach((t,i)=>{t.visible=e[i]}),n.visible=!1,Gt.setViewport(0,0,Ci,qt)}function Zc(){Ci=innerWidth,qt=innerHeight,Gt.setPixelRatio(y0()),Gt.setSize(Ci,qt,!1);for(let t of[Un,Mt])t.aspect=Ci/qt;let n=Math.tan(Lr*Math.PI/360),e=Ci>qt;wp=Math.min(n,n*Ci/qt),xp=wp*(e?.8:.94),Ap=Math.round(qt*(e?.085:.03));for(let t of[Un,Mt])t.setViewOffset(Ci,qt,0,Ap,Ci,qt);Jc=vi.radioUm/xp,fa&&(fa.uL.uTan.value=xp)}addEventListener("resize",()=>{Gt&&Zc()});var st=new A,or=new A,Pp=new A,M0=new A(0,1,0),u0=new A(0,0,1),yp=new Ht,h0=new Ht,d0=new Ht,SS=new Ue,Mp=new Ht,TS=new A,Sp=(n,e,t)=>n.setFromRotationMatrix(SS.lookAt(TS,e,t));function ES(n){let e=ni(0,1,Zt),t=Math.min(1,Ci/qt),i=.0375/(2*wp*cr(.5,.66,1-t)),r=Math.sin(n*.35)*.05*(1-e);st.set(.62+r,.62,.86).normalize();let a=ni(0,.86,Zt);st.lerp(Bc,a).normalize();let s=i*Math.pow(pp/i,e);Un.position.copy(ds).addScaledVector(st,s),or.copy(ds).addScaledVector(Pp.set(-.006,-.036,-.012),(1-a)*(i/.19)),Un.up.copy(M0),Un.lookAt(or),Un.near=Math.max(.0015,s*.08),Un.fov=Lr,Un.updateProjectionMatrix(),fa.uL.uCerca.value=ni(.45,.95,Zt),fa.apagar(ni(.84,.97,Zt))}function wS(n){let e=ut,t=ni(0,.46,ft),i=ni(.3,1,ft),r=(Math.exp(-6*ft)-Math.exp(-6))/(1-Math.exp(-6)),a=Jc/Vt.z;if(Sp(yp,st.set(0,0,-1),M0),ft<=0){Mt.quaternion.copy(yp),Mt.position.set(Vt.x,Vt.y,a),Mt.fov=Lr,Mt.near=1,Mt.updateProjectionMatrix();return}Sp(h0,st.set(0,0,-1),e.eje),Sp(d0,e.eje,u0),e.ojo(Me.fuera,ft<.75);let s=Pi()?0:Fi((Me.pared()-1.2)/4);or.copy(Me.ojo),or.x+=Math.sin(n*.31)*.5*s,or.z+=Math.sin(n*.43)*.6*s,Mt.position.set(cr(Vt.x,or.x,ni(0,.55,ft)),cr(Vt.y,or.y,ni(0,.55,ft)),or.z+(a-or.z)*r),Mt.quaternion.copy(yp).slerp(h0,t).slerp(d0,i);let o=ni(.8,1,ft);Mp.setFromAxisAngle(u0,Me.mira.yaw*o),Mt.quaternion.premultiply(Mp),Mt.quaternion.multiply(Mp.setFromAxisAngle(st.set(1,0,0),Me.mira.pitch*o)),Mt.fov=cr(Lr,b0,ni(.25,1,ft)),Mt.near=cr(1,.4,ni(.2,.5,ft)),Mt.updateProjectionMatrix()}function p0(n){ie.modo=n?"sal":"agua",ie.quieto=0,ie.t=ie.vista=ie.lleno=0,ie.cayo=!1,ie.sale=!1,Fn?.reinicia(),ie.vDe=ie.cel.V,Pr=0,Qc=!1;let e=ut,t=Math.min(e.xMax-14,(Me.ojo.x-e.centro.x)*e.eje.x+(Me.ojo.y-e.centro.y)*e.eje.y+19),i=e.enEje(t);e.U.uGolpe.value.set(i.x,i.y),e.U.uCae.value.set(t,0),e.U.uBano.value.set(0,n?0:1,n?1:0),Pi()||Me.inclina(0,.82,3.4),Fo()}function AS(){let n=ie.modo==="sal";ie.cayo=!0,ie.porta.papel.puesto=!0,ie.porta.papel.mojado=0,ie.porta.charco=0;for(let e=0;e<4;e++)Bg(ie.porta,n?Wt.cSal:Wt.cLlave);_0.suena("gota.cae")}var m0=()=>Fi((Fc(ie.porta,Cp)-Wt.cLlave)/(Wt.cSal-Wt.cLlave));function RS(){let n=ut.U,e=Fi(ie.t/Xc),t=ut.techo,i=ie.t-Xc,r=1.5,a=ie.modo&&i<r&&(!Pi()||ie.cayo)&&!(Pi()&&i>0);n.uDeshace.value=ni(0,r,Math.max(0,i)),n.uGota.value.set(n.uGolpe.value.x,n.uGolpe.value.y,t+(i<0?cr(No*7,No*.9,e*e):No*(.9-.75*ni(0,r,i))),a?No:0);let s=ie.modo==="sal"?m0():1-m0(),o=ut.LARGO+75,l=ie.modo==="seca"||ie.modo==="llena";n.uBano.value.x=ie.cayo?l||ie.lleno>=1?500:Math.max(s,ni(-.2,1.7,i)*.2)*o:-30;let c=Math.max(0,Math.min(1.2,ie.t-ie.vista));ie.vista=ie.t,Pi()?ie.lleno=ie.cayo?1:0:ie.cayo&&s>.95&&(ie.lleno=Math.min(1,ie.lleno+c/2.6)),n.uLleno.value=ie.cayo?ni(0,1,ie.lleno):0,ie.modo&&ie.cayo&&ie.lleno<1&&c>0&&Fn&&(Fn.paso(c,n.uBano.value.x,i<r*.8?No*cr(.35,1.15,ni(0,.7,i)):0),n.tMezcla.value=Fn.textura()),ie.modo||n.uBano.value.set(0,0,0)}function S0(){Me.inclina(0,0,1.6);let n=Me.centro(ie.modo==="sal");Pi()?ga(()=>Me.en(n)):Me.ve(n,{v:ie.modo==="sal"?5:9,que:"paseo",espera:!0})}var Kc=()=>ie.modo==="seca"||ie.modo==="sal"&&Me.fuera,T0=()=>Me.viaja==="paseo"||Me.viaja==="centro"||Me.ojo.distanceTo(Me.centro(Kc()))<6;function E0(){if(ie.modo==="sal"&&!Me.fuera&&ie.cel.V>.62||ie.modo==="agua"){S0();return}let n=Me.centro(Kc());if(Pi()||Kc()!==Me.fuera){ga(()=>{Me.en(n),Me.inclina(0,0,60)});return}Me.ve(n,{v:60,que:"centro"}),Me.inclina(0,0,3.4),Pr=Hi}function CS(n){if(!ie.modo)return;ie.t+=n;let e=Pi()?0:3.5;if(!ie.cayo){if(ie.t<(Pi()?.4:Xc))return;AS()}ie.t>=e&&ie.t-n<e&&(!Me.viaja&&!Qc?S0():Me.inclina(Me.mira.yaw,0,1.6));let t=ie.cel.V;for(let r=0;r<4;r++){let a=n*xS/4;kg(ie.porta,a),zg(ie.cel,Fc(ie.porta,Cp),a)}let i=(ie.cel.V-t)/Math.max(n,.001);ie.flujo+=(-i*14-ie.flujo)*Fi(n*3),!ie.sale&&Math.abs(ie.cel.V-ie.vDe)>.004&&(ie.sale=!0,Fo()),ie.quieto=Math.abs(i)<.006?ie.quieto+n:0,ie.modo==="sal"&&ie.cel.V<.6&&(ie.quieto>.6||ie.cel.V<.44)&&(ie.modo="seca",Fo()),ie.modo==="agua"&&ie.cel.V>.995&&ie.quieto>.8&&(ie.modo="llena",Fo())}var f0=(n,e)=>{n.textContent!==e&&(n.textContent=e),n.style.transform=`translate(calc(${((st.x*.5+.5)*Ci).toFixed(1)}px - 50%), calc(${((.5-st.y*.5)*qt).toFixed(1)}px - 100% - 20px))`},Vc=[...je("nombres").children],g0=null,Tp=0;function PS(){if(!(qe==="dentro"&&ft>.995)){for(let o of Vc)o.hidden=!0;return}let e=ut,t=ie.cel.V<.72,i=[];if(ie.modo&&ie.t<Xc+1){let o=e.U.uGota.value;Vc[1].hidden=!0,st.set(o.x,o.y,Math.max(e.techo,o.z));let l=st.distanceTo(Mt.position);st.project(Mt),st.y+=o.w*1.05/(l*Math.tan(Mt.fov*Math.PI/360));let c=Vc[0];c.hidden=st.z>1||Math.abs(st.x)>.8||st.y>.72||st.y<-.4,c.hidden||f0(c,ie.modo==="sal"?"Agua con sal":"Agua sola");return}i.push(["Núcleo",e.nucleo,.55,e.radioNucleo]),t||i.push(["Citoplasma",e.medios[1],.95,1.5]);for(let[o,l]of[[.25,.5],[.75,.5],[.02,.6],[.5,.4],[.35,.55],[.85,.45]])i.push(["Pared celular",e.sitio(o,l,0),1.25,0,o,l]);e.U.uFuera.value&&i.push(["Vacuola",Pp.copy(e.centro).addScaledVector(e.eje,e.punta()+10).clone(),.8,12]);let r=null,a=.62;for(let o of i){if(st.copy(o[1]).project(Mt),st.z>1||Math.abs(st.x)>.7||st.y<-.25||st.y>.62)continue;let l=Math.hypot(st.x*Math.min(1,Ci/qt),st.y)*o[2];l<a&&(a=l,r=o)}if(!r&&!t){if(Hi>Tp){Tp=Hi+.3;let o=Me.toca(Me.hacia(st).clone());g0=o.d<26&&o.que!=="nucleo"?[Me.fuera?o.que==="pared"?"Pared celular":"Membrana":"Citoplasma",o.p,1,0]:null}r=g0}else Tp=0;let s=[];r&&(s.push([r[0],r[1],r[3]]),r.length>4&&s.push([t?"Membrana":"Citoplasma",e.sitio(r[4],r[5]-.16),0])),Vc.forEach((o,l)=>{let c=s[l];if(!c){o.hidden=!0;return}if(st.copy(c[1]),st.z+=c[2],st.project(Mt),st.z>1||Math.abs(st.x)>.86){o.hidden=!0;return}o.hidden=!1,f0(o,c[0])})}function LS(){let n=je("senal");if(n.classList.toggle("sube",qe==="viaje"),qe==="viaje"&&Zt<.04)st.copy(ds).project(Un);else if(qe==="campo"&&Ir&&ft===0){let e=ca.A.contorno,t=e.reduce((i,r)=>[i[0]+r[0]/e.length,i[1]+r[1]/e.length],[0,0]);st.set(t[0],t[1],0).project(Mt)}else{n.hidden=!0;return}n.hidden=!1,n.style.left=`${(st.x*.5+.5)*Ci}px`,n.style.top=`${(.5-st.y*.5)*qt}px`}var Rp=0,Hi=0,fs=0,v0=Ep.has("captura");function Lp(n){let e=Math.min(.05,(n-Rp)/1e3||.016);Rp=n,v0||w0(e),Yc.cuadro(n),(!document.hidden||v0)&&requestAnimationFrame(Lp)}document.addEventListener("visibilitychange",()=>{!document.hidden&&Gt&&(Rp=performance.now(),requestAnimationFrame(Lp))});function w0(n,e=!1){if(Hi+=n,qe==="viaje"||qe==="sale"){pa&&qe==="viaje"&&(_i=_i>.3?1:_i);let t=qe==="sale"?.42:.55,i=_i-Zt;Zt+=Math.sign(i)*Math.min(Math.abs(i),n*(pa||qe==="sale"?t:4*Math.abs(i)+.05)),qe==="viaje"&&Zt>=.9995&&(Zt=1,ji("campo"))}if(qe==="entra"||qe==="sale"&&ft>0){let t=qe==="sale"?3:4.6;ft=Fi(ft+(zo>ft?n:-n)/t),qe==="entra"&&ft>.3&&je("letrero").hidden&&!fs&&(je("letrero").hidden=!1,fs=Hi),qe==="entra"&&ft>=1&&ji("dentro"),qe==="sale"&&ft<=0&&(ut.grupo.visible=!1,Wc(),setTimeout(()=>{_i=0},350))}if(fs&&Hi-fs>4.4&&(je("letrero").hidden=!0),qe==="sale"&&ft===0&&Zt<=5e-4&&_i===0&&(Zt=0,ji("viaje")),qe==="sale"||qe==="viaje"){let t=Zt>.52?"oscuro":"claro";document.body.dataset.tema!==t&&(document.body.dataset.tema=t)}if(ms+=(vs-ms)*Fi(n*10),Hc.uBorroso.value=ms<.3?0:ms,CS(n),ft>0&&(ut.poner(ie.cel.V),Me.membrana()),qe==="dentro"||ft>.6){if(Me.paso(n,pa),Pr&&(Me.viaja!=="centro"||Hi-Pr>3.2)){Pr=0;let t=Me.centro(Kc());Me.ojo.distanceTo(t)>4&&(!Me.viaja||Me.viaja==="centro")&&ga(()=>Me.en(t))}if(qe==="dentro"){let t=T0()?"Salir de la célula":"Volver al centro";je("b-regresar").getAttribute("aria-label")!==t&&je("b-regresar").setAttribute("aria-label",t)}}e||IS()}function IS(){if(Zt<1)ES(Hi),Gt.setClearColor(0,0),Gt.render(fa.escena,Un);else{let n=ut;ft>0?(n.grupo.visible=ft>.01,da.uAbre.value=ni(.1,.42,ft),da.uLejos.value=ni(.2,.6,ft),RS(),n.U.uReloj.value=Hi,n.U.uFlujo.value=ie.flujo,n.U.uSal.value=Fi((Fc(ie.porta,Cp)-Wt.cLlave)/Wt.cSal)):(da.uAbre.value=0,da.uLejos.value=0),wS(Hi),n.U.uPx.value=2*Math.tan(Mt.fov*Math.PI/360)/(qt*y0()),Gt.setClearColor(ft>.75?13221071:329483,1),Gt.render(gs,Mt)}{let n=qe==="viaje"?String(1-ni(.3,.45,Zt)):"";for(let e of[je("haz"),je("b-haz")])e.style.opacity=n,e.style.visibility=n==="0"?"hidden":""}LS(),PS(),ft>0&&x0()}function ga(n){je("velo").classList.add("puesto"),setTimeout(()=>{n(),setTimeout(()=>je("velo").classList.remove("puesto"),60)},380)}function Bo(){qe==="viaje"&&(Pi()?ga(()=>{Zt=_i=1,ji("campo")}):(pa=!0,_i=1))}function A0(n){qe!=="campo"||!Ir||($c(n),ie.cel=Dc(),ie.porta=Nc(),ie.modo="",ie.flujo=0,ut.poner(1),Me.en(Me.centro(!1)),Object.assign(Me.mira,{yaw:0,pitch:0}),Pr=0,fs=0,zo=1,_0.suena("tabla.anota"),Pi()?ga(()=>{ft=1,ji("dentro"),je("letrero").hidden=!1,fs=Hi}):ji("entra"))}function R0(){if(je("letrero").hidden=!0,qe==="campo"){Pi()?ga(()=>{Zt=_i=0,Wc(),ji("viaje")}):(ji("sale"),_i=0,Wc());return}if(qe==="dentro")if(Pi())ga(()=>{ft=zo=0,Zt=_i=0,ut.grupo.visible=!1,Wc(),ji("viaje")});else{zo=0;let n=Me.mira;n.vy=n.vp=0,n.yaw=Math.atan2(Math.sin(n.yaw),Math.cos(n.yaw)),Me.ve(Me.ojo),ji("sale")}}function Wc(){Vt.x=Vt.y=0,Vt.z=1,ie.modo="",ie.cel=Dc(),ie.flujo=0,ie.t=ie.vista=9,ie.lleno=1,ie.cayo=!0}var Qc=!1,jc={t:-9,x:0,y:0},ma=new Map,Uo=0,lr=null,Dr=je("lienzo");Dr.addEventListener("pointerdown",n=>{Dr.setPointerCapture(n.pointerId),ma.set(n.pointerId,{x:n.clientX,y:n.clientY}),pa=!1,Me&&(Me.mira.vy=Me.mira.vp=0),lr=ma.size===1?{x:n.clientX,y:n.clientY,t:performance.now()}:null,Uo=0});Dr.addEventListener("pointermove",n=>{let e=ma.get(n.pointerId);if(!e)return;let t=n.clientX-e.x,i=n.clientY-e.y;if(e.x=n.clientX,e.y=n.clientY,lr&&Math.hypot(e.x-lr.x,e.y-lr.y)>9&&(lr=null),ma.size>1){let[r,a]=[...ma.values()],s=Math.hypot(r.x-a.x,r.y-a.y);Uo&&Ip(s/Uo),Uo=s;return}if(qe==="viaje")Pi()?i<-4&&(pa=!0,Bo()):_i=Fi(_i-i/(qt*.62));else if(qe==="campo"){let r=2*Jc*Math.tan(Lr*Math.PI/360)/qt/Vt.z;Vt.x-=t*r,Vt.y+=i*r,P0()}else if(qe==="dentro"){if(lr)return;let r=b0*Math.PI/180/qt,a=Me.mira;Me.voltea(),a.yaw+=t*r,a.pitch=Fi(a.pitch+i*r,-1.35,1.35),a.vy=cr(a.vy,t*r*60,.4),a.vp=cr(a.vp,i*r*60,.4)}});var C0=n=>{ma.delete(n.pointerId)&&(pa=!ma.size,Uo=0,lr&&n.type==="pointerup"&&performance.now()-lr.t<700&&DS(n.clientX,n.clientY),lr=null)};Dr.addEventListener("pointerup",C0);Dr.addEventListener("pointercancel",C0);Dr.addEventListener("wheel",n=>{n.preventDefault(),Ip(Math.exp(-n.deltaY*.0016))},{passive:!1});function Ip(n){qe==="viaje"?Pi()?n>1&&Bo():_i=Fi(_i+Math.log(n)*.55):qe==="campo"?(Vt.z=Fi(Vt.z*n,1,4),P0()):qe==="dentro"&&(Qc=!0,Pr=0,Me.pellizca(n))}function P0(){let n=vi.radioUm*(1-.72/Vt.z),e=Math.hypot(Vt.x,Vt.y);e>n&&(Vt.x*=n/e,Vt.y*=n/e)}function DS(n,e){if(qe==="viaje"){Bo();return}if(qe==="dentro"){let s=Hi-jc.t<.36&&Math.hypot(n-jc.x,e-jc.y)<44;if(jc={t:s?-9:Hi,x:n,y:e},s){E0();return}Qc=!0,Pr=0,Me.toque(st.set(n/Ci*2-1,1-e/qt*2,.5).unproject(Mt).sub(Mt.position).normalize().clone());return}if(qe!=="campo"||!Ir)return;let t=2*(Jc/Vt.z)*Math.tan(Lr*Math.PI/360)/qt,i=Vt.x+(n-Ci/2)*t,r=Vt.y-(e+Ap-qt/2)*t,a=Object.values(ca).find(s=>s.color>.5&&Fd(s.contorno,i,r));a?A0(a.id):je("haz").textContent="Prueba con la del punto azul."}Dr.addEventListener("keydown",n=>{let t=n.key;if((t==="Enter"||t===" ")&&qe==="viaje")Bo();else if((t==="Enter"||t===" ")&&qe==="campo")A0("A");else if(t==="Escape")L0();else if(qe==="dentro"&&(t==="+"||t==="-"))Ip(t==="+"?1.6:1/1.6);else if(qe==="dentro"&&t.startsWith("Arrow")){let i=Me.mira;Me.voltea(),t==="ArrowLeft"&&(i.yaw+=.12),t==="ArrowRight"&&(i.yaw-=.12),t==="ArrowUp"&&(i.pitch=Fi(i.pitch+.12,-1.35,1.35)),t==="ArrowDown"&&(i.pitch=Fi(i.pitch-.12,-1.35,1.35))}else return;n.preventDefault()});je("r-enfoque").addEventListener("input",n=>{let e=Number(n.target.value),t=Math.abs(e-62);n.target.style.setProperty("--v",String(e/100)),vs=t<3?0:t/62*13});je("r-enfoque").addEventListener("change",()=>{vs<1.6&&(vs=0,Ir=!0,ji("campo"),Dr.focus({preventScroll:!0}))});je("r-enfoque").style.setProperty("--v","0.18");vs=ms=9.2;je("b-haz").addEventListener("click",()=>{qe==="viaje"?Bo():qe==="dentro"&&(ie.modo===""?p0(!0):ie.modo==="seca"?p0(!1):ie.modo==="llena"&&R0())});function L0(){qe==="dentro"&&!T0()?E0():R0()}je("b-regresar").addEventListener("click",L0);var NS=Og({});je("b-ajustes").addEventListener("click",()=>NS.abrir());var Oo=je("d-datos");je("b-datos").addEventListener("click",()=>Oo.showModal());je("b-cerrar").addEventListener("click",()=>Oo.close());Oo.addEventListener("click",n=>{n.target===Oo&&Oo.close()});function I0(){for(let n of je("calidad").children)n.setAttribute("aria-checked",String(n.dataset.nivel===Ni))}I0();je("calidad").addEventListener("click",n=>{let e=n.target.closest("[data-nivel]")?.dataset.nivel;!e||e===Ni||(Ni=e,I0(),Gt&&($c(qc),Zc()))});je("b-datos").hidden=je("b-ajustes").hidden=!1;globalThis.__entrar={estado:()=>({ojo:Me?.ojo.toArray(),hacia:Me?.hacia(Pp).toArray(),etapa:qe,p:Zt,e:ft,V:ie.cel.V,T:ut?.U.uT.value??0,modo:ie.modo,nitido:Ir,nivel:Ni,elegida:qc,yaw:Me?.mira.yaw??0,pitch:Me?.mira.pitch??0,z:Vt.z,cruces:Me?.cruces??0,pared:Me?.pared()??9,fuera:!!Me?.fuera,bano:(ut?.U.uBano.value.x??0)/170,viaja:Me?.viaja??"",tri:{microscopio:fa?.triangulos,celula:ut?.triangulos()},dibuja:Gt?{llamadas:Gt.info.render.calls,triangulos:Gt.info.render.triangles}:null}),poner:n=>{if("p"in n&&(Zt=_i=n.p),"e"in n&&(ft=zo=n.e),"foco"in n&&(vs=ms=n.foco,Ir=n.foco<1),"V"in n&&(ie.cel.V=n.V),"modo"in n&&(ie.modo=n.modo,ie.cayo=!0,ie.t=ie.vista=9,ie.lleno=1,ie.vDe=ie.cel.V,ie.sale=!0,ie.porta=Nc(),(n.modo==="sal"||n.modo==="seca")&&ie.porta.c.fill(Wt.cSal),ut?.U.uBano.value.set(500,n.modo==="agua"?1:0,n.modo==="sal"||n.modo==="seca"?1:0)),"flujo"in n&&(ie.flujo=n.flujo),n.celula&&$c(n.celula),ut&&ut.poner(ie.cel.V),Me&&n.mira){let e=n.mira;"avance"in e&&Me.en(e.avance===.17||e.avance===.035?Me.centro(e.avance===.035):ut.enEje(ut.xMin+ut.LARGO*e.avance,-1)),"yaw"in e&&(Me.mira.yaw=e.yaw),"pitch"in e&&(Me.mira.pitch=e.pitch),Me.membrana()}n.etapa&&ji(n.etapa)},capas:n=>{let e=ut.grupo.children;return n!==void 0&&e.forEach((t,i)=>{t.material.visible=i!==n}),e.length},donde:()=>(st.copy(ut.nucleo).project(Mt),[(st.x*.5+.5)*Ci,(.5-st.y*.5)*qt]),paso:w0,empezar:yS};export{yS as empezar};
