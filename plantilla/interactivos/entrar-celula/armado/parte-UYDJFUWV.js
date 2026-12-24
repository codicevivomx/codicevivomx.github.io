import"./parte-KCFCO2UL.js";var dm=0,_u=1,pm=2;var Pr=1,mm=2,Pa=3,cn=0,Ft=1,Pt=2,Lr=0,qs=1,xu=2,yu=3,Mu=4,Xs=5;var La=100,fm=101,gm=102,vm=103,bm=104,Il=200,Ks=201,_m=202,xm=203,ym=204,Mm=205,Sm=206,Tm=207,Dl=208,Em=209,wm=210,Am=211,Rm=212,Cm=213,Pm=214,Su=0,Tu=1,Eu=2,Nl=3,wu=4,Au=5,Ru=6,Cu=7,Lm=0,Im=1,Dm=2,un=0,Pu=1,Lu=2,Iu=3,Du=4,Nu=5,Fu=6,Js=7;var Ys=301,Ia=302,Fl=303,Ul=304,Da=1e3,Qn=1001,Ol=1002,qi=1003,zl=1004;var Ir=1005;var Bt=1006,Na=1007;var wi=1008;var Xi=1009,Nm=1010,Fm=1011,$s=1012,Uu=1013,er=1014,Ki=1015,hn=1016,Ou=1017,zu=1018,Dr=1020,Um=35902,Om=35899,zm=1021,Bm=1022,Ji=1023,Fa=1026,tr=1027,km=1028,Bu=1029,Nr=1030,ku=1031;var Gu=1033,Bl=33776,kl=33777,Gl=33778,Vl=33779,Vu=35840,ju=35841,Hu=35842,Wu=35843,qu=36196,Xu=37492,Ku=37496,Ju=37488,Yu=37489,jl=37490,$u=37491,Zu=37808,Qu=37809,eh=37810,th=37811,ih=37812,nh=37813,rh=37814,ah=37815,sh=37816,oh=37817,lh=37818,ch=37819,uh=37820,hh=37821,dh=36492,ph=36494,mh=36495,fh=36283,gh=36284,Hl=36285,vh=36286;var bh=2300,Wl=2301;var _h=0,Zs=1,Ua=2;var xh=0,Gm=1,dn="",Un="srgb",bi="srgb-linear",yh="linear",gt="srgb";var Vm=512,jm=513,Hm=514,Mh=515,Wm=516,qm=517,Sh=518,Th=519;var Eh="300 es",wh=2e3;function u0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function h0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xm(){let n=da("canvas");return n.style.display="block",n}var _p={},pa=null;function bs(...n){let e="THREE."+n.shift();pa?pa("log",e,...n):console.log(e,...n)}function Km(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){let e="THREE."+(n=Km(n)).shift();if(pa)pa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ge(...n){let e="THREE."+(n=Km(n)).shift();if(pa)pa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function br(...n){let e=n.join(" ");e in _p||(_p[e]=!0,Le(...n))}function Jm(n,e,t){return new Promise(function(i,r){setTimeout(function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}},t)})}var Ym={[Su]:0,[Eu]:6,[wu]:4,[Nl]:5,[Tu]:1,[Ru]:2,[Cu]:7,[Au]:3},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xp=1234567,ua=Math.PI/180,_r=180/Math.PI;function Yi(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return($t[255&n]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[255&e]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[63&t|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[255&i]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function Ah(n,e){return(n%e+e)%e}function d0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function p0(n,e,t){return n!==e?(t-n)/(e-n):0}function fs(n,e,t){return(1-t)*n+t*e}function m0(n,e,t,i){return fs(n,e,1-Math.exp(-t*i))}function f0(n,e=1){return e-Math.abs(Ah(n,2*e)-e)}function g0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)}function v0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)}function b0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function _0(n,e){return n+Math.random()*(e-n)}function x0(n){return n*(.5-Math.random())}function y0(n){n!==void 0&&(xp=n);let e=xp+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function M0(n){return n*ua}function S0(n){return n*_r}function T0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function E0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function w0(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),u=s((e+i)/2),h=a((e-i)/2),m=s((e-i)/2),p=a((i-e)/2),d=s((i-e)/2);switch(r){case"XYX":n.set(o*u,l*h,l*m,o*c);break;case"YZY":n.set(l*m,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*m,o*u,o*c);break;case"XZX":n.set(o*u,l*d,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*d,o*c);break;case"ZYZ":n.set(l*d,l*p,o*u,o*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ql(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ch(n,e){if(e.constructor===Float32Array)return n;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ph(n,e){if(e.constructor===Float32Array)return n;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Xl={DEG2RAD:ua,RAD2DEG:_r,generateUUID:Yi,clamp:$e,euclideanModulo:Ah,mapLinear:d0,inverseLerp:p0,lerp:fs,damp:m0,pingpong:f0,smoothstep:g0,smootherstep:v0,randInt:b0,randFloat:_0,randFloatSpread:x0,seededRandom:y0,degToRad:M0,radToDeg:S0,isPowerOfTwo:T0,ceilPowerOfTwo:E0,floorPowerOfTwo:Rh,setQuaternionFromProperEuler:w0,normalize:Ph,denormalize:Ch},Fh=class Fh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fh.prototype.isVector2=!0;var ae=Fh,It=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],m=a[s+0],p=a[s+1],d=a[s+2],v=a[s+3];if(h!==v||l!==m||c!==p||u!==d){let g=l*m+c*p+u*d+h*v;g<0&&(m=-m,p=-p,d=-d,v=-v,g=-g);let f=1-o;if(g<.9995){let b=Math.acos(g),_=Math.sin(b);f=Math.sin(f*b)/_,l=l*f+m*(o=Math.sin(o*b)/_),c=c*f+p*o,u=u*f+d*o,h=h*f+v*o}else{l=l*f+m*o,c=c*f+p*o,u=u*f+d*o,h=h*f+v*o;let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=a[s],m=a[s+1],p=a[s+2],d=a[s+3];return e[t]=o*d+u*h+l*p-c*m,e[t+1]=l*d+u*m+c*h-o*p,e[t+2]=c*d+u*p+o*m-l*h,e[t+3]=u*d-o*h-l*m-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(a/2),m=l(i/2),p=l(r/2),d=l(a/2);switch(s){case"XYZ":this._x=m*u*h+c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h-m*p*d;break;case"YXZ":this._x=m*u*h+c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h+m*p*d;break;case"ZXY":this._x=m*u*h-c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h-m*p*d;break;case"ZYX":this._x=m*u*h-c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h+m*p*d;break;case"YZX":this._x=m*u*h+c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h-m*p*d;break;case"XZY":this._x=m*u*h-c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h+m*p*d;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],m=i+o+h;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-i*c,this._z=a*u+s*c+i*l-r*o,this._w=s*u-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uh=class Uh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),u=2*(o*t-a*r),h=2*(a*i-s*t);return this.x=t+l*c+s*h-o*u,this.y=i+l*u+o*c-a*h,this.z=r+l*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Nc.copy(this).projectOnVector(e),this.sub(Nc)}reflect(e){return this.sub(Nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uh.prototype.isVector3=!0;var A=Uh,Nc=new A,yp=new It,Oh=class Oh{constructor(e,t,i,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],m=i[2],p=i[5],d=i[8],v=r[0],g=r[3],f=r[6],b=r[1],_=r[4],S=r[7],M=r[2],x=r[5],E=r[8];return a[0]=s*v+o*b+l*M,a[3]=s*g+o*_+l*x,a[6]=s*f+o*S+l*E,a[1]=c*v+u*b+h*M,a[4]=c*g+u*_+h*x,a[7]=c*f+u*S+h*E,a[2]=m*v+p*b+d*M,a[5]=m*g+p*_+d*x,a[8]=m*f+p*S+d*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*a*u+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*s-o*c,m=o*l-u*a,p=c*a-s*l,d=t*h+i*m+r*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=h*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*s)*v,e[3]=m*v,e[4]=(u*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Oh.prototype.isMatrix3=!0;var Ve=Oh,Fc=new Ve,Mp=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function A0(){let n={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=Cn(r.r),r.g=Cn(r.g),r.b=Cn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=ha(r.r),r.g=ha(r.g),r.b=ha(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bi]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Mp,fromXYZ:Sp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[Un]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Mp,fromXYZ:Sp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),n}var et=A0();function Cn(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function ha(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Zr,Ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Zr===void 0&&(Zr=da("canvas")),Zr.width=e.width,Zr.height=e.height;let r=Zr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Zr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=da("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Cn(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Cn(t[i]/255)):t[i]=Cn(t[i]);return{data:t,width:e.width,height:e.height}}return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},R0=0,ma=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Uc(r[s].image)):a.push(Uc(r[s]))}else a=Uc(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ko.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var C0=0,Oc=new A,zt=class n extends an{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Yi(),this.name="",this.source=new ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i:Le(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null,zt.DEFAULT_MAPPING=300,zt.DEFAULT_ANISOTROPY=1;var zh=class zh{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],u=l[4],h=l[8],m=l[1],p=l[5],d=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-v)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+v)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,S=(p+1)/2,M=(f+1)/2,x=(u+m)/4,E=(h+v)/4,C=(d+g)/4;return _>S&&_>M?_<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(_),r=x/i,a=E/i):S>M?S<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(S),i=x/r,a=C/r):M<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(M),i=E/a,r=C/a),this.set(i,r,a,t),this}let b=Math.sqrt((g-d)*(g-d)+(h-v)*(h-v)+(m-u)*(m-u));return Math.abs(b)<.001&&(b=1),this.x=(g-d)/b,this.y=(h-v)/b,this.z=(m-u)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zh.prototype.isVector4=!0;var ht=zh,Jo=class extends an{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new zt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ma(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends Jo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_s=class extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ll=class Ll{constructor(e,t,i,r,a,s,o,l,c,u,h,m,p,d,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,u,h,m,p,d,v,g)}set(e,t,i,r,a,s,o,l,c,u,h,m,p,d,v,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=a,f[5]=s,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=m,f[3]=p,f[7]=d,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ll().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Qr.setFromMatrixColumn(e,0).length(),a=1/Qr.setFromMatrixColumn(e,1).length(),s=1/Qr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let m=s*u,p=s*h,d=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+d*c,t[5]=m-v*c,t[9]=-o*l,t[2]=v-m*c,t[6]=d+p*c,t[10]=s*l}else if(e.order==="YXZ"){let m=l*u,p=l*h,d=c*u,v=c*h;t[0]=m+v*o,t[4]=d*o-p,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=p*o-d,t[6]=v+m*o,t[10]=s*l}else if(e.order==="ZXY"){let m=l*u,p=l*h,d=c*u,v=c*h;t[0]=m-v*o,t[4]=-s*h,t[8]=d+p*o,t[1]=p+d*o,t[5]=s*u,t[9]=v-m*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let m=s*u,p=s*h,d=o*u,v=o*h;t[0]=l*u,t[4]=d*c-p,t[8]=m*c+v,t[1]=l*h,t[5]=v*c+m,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let m=s*l,p=s*c,d=o*l,v=o*c;t[0]=l*u,t[4]=v-m*h,t[8]=d*h+p,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+d,t[10]=m-v*h}else if(e.order==="XZY"){let m=s*l,p=s*c,d=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=m*h+v,t[5]=s*u,t[9]=p*h-d,t[2]=d*h-p,t[6]=o*u,t[10]=v*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(P0,e,L0)}lookAt(e,t,i){let r=this.elements;return Mi.subVectors(e,t),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Vn.crossVectors(i,Mi),Vn.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Vn.crossVectors(i,Mi)),Vn.normalize(),bo.crossVectors(Mi,Vn),r[0]=Vn.x,r[4]=bo.x,r[8]=Mi.x,r[1]=Vn.y,r[5]=bo.y,r[9]=Mi.y,r[2]=Vn.z,r[6]=bo.z,r[10]=Mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],m=i[9],p=i[13],d=i[2],v=i[6],g=i[10],f=i[14],b=i[3],_=i[7],S=i[11],M=i[15],x=r[0],E=r[4],C=r[8],D=r[12],R=r[1],k=r[5],N=r[9],G=r[13],J=r[2],ie=r[6],K=r[10],U=r[14],H=r[3],se=r[7],ve=r[11],Ae=r[15];return a[0]=s*x+o*R+l*J+c*H,a[4]=s*E+o*k+l*ie+c*se,a[8]=s*C+o*N+l*K+c*ve,a[12]=s*D+o*G+l*U+c*Ae,a[1]=u*x+h*R+m*J+p*H,a[5]=u*E+h*k+m*ie+p*se,a[9]=u*C+h*N+m*K+p*ve,a[13]=u*D+h*G+m*U+p*Ae,a[2]=d*x+v*R+g*J+f*H,a[6]=d*E+v*k+g*ie+f*se,a[10]=d*C+v*N+g*K+f*ve,a[14]=d*D+v*G+g*U+f*Ae,a[3]=b*x+_*R+S*J+M*H,a[7]=b*E+_*k+S*ie+M*se,a[11]=b*C+_*N+S*K+M*ve,a[15]=b*D+_*G+S*U+M*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],m=e[10],p=e[14],d=e[3],v=e[7],g=e[11],f=e[15],b=l*p-c*m,_=o*p-c*h,S=o*m-l*h,M=s*p-c*u,x=s*m-l*u,E=s*h-o*u;return t*(v*b-g*_+f*S)-i*(d*b-g*M+f*x)+r*(d*_-v*M+f*E)-a*(d*S-v*x+g*E)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-o*c)-i*(a*u-o*l)+r*(a*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],m=e[10],p=e[11],d=e[12],v=e[13],g=e[14],f=e[15],b=t*o-i*s,_=t*l-r*s,S=t*c-a*s,M=i*l-r*o,x=i*c-a*o,E=r*c-a*l,C=u*v-h*d,D=u*g-m*d,R=u*f-p*d,k=h*g-m*v,N=h*f-p*v,G=m*f-p*g,J=b*G-_*N+S*k+M*R-x*D+E*C;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ie=1/J;return e[0]=(o*G-l*N+c*k)*ie,e[1]=(r*N-i*G-a*k)*ie,e[2]=(v*E-g*x+f*M)*ie,e[3]=(m*x-h*E-p*M)*ie,e[4]=(l*R-s*G-c*D)*ie,e[5]=(t*G-r*R+a*D)*ie,e[6]=(g*S-d*E-f*_)*ie,e[7]=(u*E-m*S+p*_)*ie,e[8]=(s*N-o*R+c*C)*ie,e[9]=(i*R-t*N-a*C)*ie,e[10]=(d*x-v*S+f*b)*ie,e[11]=(h*S-u*x-p*b)*ie,e[12]=(o*D-s*k-l*C)*ie,e[13]=(t*k-i*D+r*C)*ie,e[14]=(v*_-d*M-g*b)*ie,e[15]=(u*M-h*_+m*b)*ie,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,h=o+o,m=a*c,p=a*u,d=a*h,v=s*u,g=s*h,f=o*h,b=l*c,_=l*u,S=l*h,M=i.x,x=i.y,E=i.z;return r[0]=(1-(v+f))*M,r[1]=(p+S)*M,r[2]=(d-_)*M,r[3]=0,r[4]=(p-S)*x,r[5]=(1-(m+f))*x,r[6]=(g+b)*x,r[7]=0,r[8]=(d+_)*E,r[9]=(g-b)*E,r[10]=(1-(m+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=Qr.set(r[0],r[1],r[2]).length(),o=Qr.set(r[4],r[5],r[6]).length(),l=Qr.set(r[8],r[9],r[10]).length();a<0&&(s=-s),Gi.copy(this);let c=1/s,u=1/o,h=1/l;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=u,Gi.elements[5]*=u,Gi.elements[6]*=u,Gi.elements[8]*=h,Gi.elements[9]*=h,Gi.elements[10]*=h,t.setFromRotationMatrix(Gi),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,a,s,o=2e3,l=!1){let c=this.elements,u=2*a/(t-e),h=2*a/(i-r),m=(t+e)/(t-e),p=(i+r)/(i-r),d,v;if(l)d=a/(s-a),v=s*a/(s-a);else if(o===2e3)d=-(s+a)/(s-a),v=-2*s*a/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-s/(s-a),v=-s*a/(s-a)}return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-r),m=-(t+e)/(t-e),p=-(i+r)/(i-r),d,v;if(l)d=1/(s-a),v=s/(s-a);else if(o===2e3)d=-2/(s-a),v=-(s+a)/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);d=-1/(s-a),v=-a/(s-a)}return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ll.prototype.isMatrix4=!0;var Ne=Ll,Qr=new A,Gi=new Ne,P0=new A(0,0,0),L0=new A(1,1,1),Vn=new A,bo=new A,Mi=new A,Tp=new Ne,Ep=new It,Pn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],m=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin($e(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ep.setFromEuler(this),this.setFromQuaternion(Ep,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var xs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},I0=0,wp=new A,ea=new It,xn=new Ne,_o=new A,as=new A,D0=new A,N0=new It,Ap=new A(1,0,0),Rp=new A(0,1,0),Cp=new A(0,0,1),Pp={type:"added"},F0={type:"removed"},ta={type:"childadded",child:null},zc={type:"childremoved",child:null},_t=class n extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new A,t=new Pn,i=new It,r=new A(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Ve}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.multiply(ea),this}rotateOnWorldAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.premultiply(ea),this}rotateX(e){return this.rotateOnAxis(Ap,e)}rotateY(e){return this.rotateOnAxis(Rp,e)}rotateZ(e){return this.rotateOnAxis(Cp,e)}translateOnAxis(e,t){return wp.copy(e).applyQuaternion(this.quaternion),this.position.add(wp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ap,e)}translateY(e){return this.translateOnAxis(Rp,e)}translateZ(e){return this.translateOnAxis(Cp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_o.copy(e):_o.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(as,_o,this.up):xn.lookAt(_o,as,this.up),this.quaternion.setFromRotationMatrix(xn),r&&(xn.extractRotation(r.matrixWorld),ea.setFromRotationMatrix(xn),this.quaternion.premultiply(ea.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pp),ta.child=e,this.dispatchEvent(ta),ta.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(F0),zc.child=e,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pp),ta.child=e,this.dispatchEvent(ta),ta.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,D0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,N0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),m=s(e.skeletons),p=s(e.animations),d=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=r,i;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_t.DEFAULT_UP=new A(0,1,0),_t.DEFAULT_MATRIX_AUTO_UPDATE=!0,_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&m>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},xo={h:0,s:0,l:0};function Bc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=Ah(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Bc(s,a,e+1/3),this.g=Bc(s,a,e),this.b=Bc(s,a,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function i(a){a!==void 0&&parseFloat(a)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let i=$m[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return et.workingToColorSpace(Zt.copy(this),e),65536*Math.round($e(255*Zt.r,0,255))+256*Math.round($e(255*Zt.g,0,255))+Math.round($e(255*Zt.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Zt.copy(this),t);let i=Zt.r,r=Zt.g,a=Zt.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let h=s-o;switch(c=u<=.5?h/(s+o):h/(2-s-o),s){case i:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-i)/h+2;break;case a:l=(i-r)/h+4}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e="srgb"){et.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,r=Zt.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(xo);let i=fs(jn.h,xo.h,t),r=fs(jn.s,xo.s,t),a=fs(jn.l,xo.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Fe;Fe.NAMES=$m;var Kn=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vi=new A,yn=new A,kc=new A,Mn=new A,ia=new A,na=new A,Lp=new A,Gc=new A,Vc=new A,jc=new A,Hc=new ht,Wc=new ht,qc=new ht,wn=class n{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Vi.subVectors(e,t),r.cross(Vi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Vi.subVectors(r,t),yn.subVectors(i,t),kc.subVectors(e,t);let s=Vi.dot(Vi),o=Vi.dot(yn),l=Vi.dot(kc),c=yn.dot(yn),u=yn.dot(kc),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;let m=1/h,p=(c*l-o*u)*m,d=(s*u-o*l)*m;return a.set(1-p-d,d,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Mn)!==null&&Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Mn.x),l.addScaledVector(s,Mn.y),l.addScaledVector(o,Mn.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return Hc.setScalar(0),Wc.setScalar(0),qc.setScalar(0),Hc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,i),qc.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Hc,a.x),s.addScaledVector(Wc,a.y),s.addScaledVector(qc,a.z),s}static isFrontFacing(e,t,i,r){return Vi.subVectors(i,t),yn.subVectors(e,t),Vi.cross(yn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),.5*Vi.cross(yn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;ia.subVectors(r,i),na.subVectors(a,i),Gc.subVectors(e,i);let l=ia.dot(Gc),c=na.dot(Gc);if(l<=0&&c<=0)return t.copy(i);Vc.subVectors(e,r);let u=ia.dot(Vc),h=na.dot(Vc);if(u>=0&&h<=u)return t.copy(r);let m=l*h-u*c;if(m<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),t.copy(i).addScaledVector(ia,s);jc.subVectors(e,a);let p=ia.dot(jc),d=na.dot(jc);if(d>=0&&p<=d)return t.copy(a);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(na,o);let g=u*d-p*h;if(g<=0&&h-u>=0&&p-d>=0)return Lp.subVectors(a,r),o=(h-u)/(h-u+(p-d)),t.copy(r).addScaledVector(Lp,o);let f=1/(g+v+m);return s=v*f,o=m*f,t.copy(i).addScaledVector(ia,s).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ji):ji.fromBufferAttribute(a,s),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yo.copy(i.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),Mo.subVectors(this.max,ss),ra.subVectors(e.a,ss),aa.subVectors(e.b,ss),sa.subVectors(e.c,ss),Hn.subVectors(aa,ra),Wn.subVectors(sa,aa),mr.subVectors(ra,sa);let t=[0,-Hn.z,Hn.y,0,-Wn.z,Wn.y,0,-mr.z,mr.y,Hn.z,0,-Hn.x,Wn.z,0,-Wn.x,mr.z,0,-mr.x,-Hn.y,Hn.x,0,-Wn.y,Wn.x,0,-mr.y,mr.x,0];return!!Xc(t,ra,aa,sa,Mo)&&(t=[1,0,0,0,1,0,0,0,1],!!Xc(t,ra,aa,sa,Mo)&&(So.crossVectors(Hn,Wn),t=[So.x,So.y,So.z],Xc(t,ra,aa,sa,Mo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ji).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Sn=[new A,new A,new A,new A,new A,new A,new A,new A],ji=new A,yo=new li,ra=new A,aa=new A,sa=new A,Hn=new A,Wn=new A,mr=new A,ss=new A,Mo=new A,So=new A,fr=new A;function Xc(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){fr.fromArray(n,a);let o=r.x*Math.abs(fr.x)+r.y*Math.abs(fr.y)+r.z*Math.abs(fr.z),l=e.dot(fr),c=t.dot(fr),u=i.dot(fr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var rS=O0();function O0(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,a[l]=c|u}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var Dt=new A,To=new ae,z0=0,Mt=class extends an{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ch(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ph(e,this.array)}};var ys=class extends Mt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ms=class extends Mt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ue=class extends Mt{constructor(e,t,i){super(new Float32Array(e),t,i)}},B0=new li,os=new A,Kc=new A,Kt=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):B0.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(os,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(Kc)),this.expandByPoint(os.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},k0=0,Ii=new Ne,Jc=new _t,oa=new A,Si=new li,ls=new li,Ht=new A,st=class n extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(u0(e)?Ms:ys)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ve().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,i){return Ii.makeTranslation(e,t,i),this.applyMatrix4(Ii),this}scale(e,t,i){return Ii.makeScale(e,t,i),this.applyMatrix4(Ii),this}lookAt(e){return Jc.lookAt(e),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ue(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Si.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(e){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(Si.min,ls.min),Si.expandByPoint(Ht),Ht.addVectors(Si.max,ls.max),Si.expandByPoint(Ht)):(Si.expandByPoint(ls.min),Si.expandByPoint(ls.max))}Si.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Ht.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Ht));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ht.fromBufferAttribute(o,c),l&&(oa.fromBufferAttribute(e,c),Ht.add(oa)),r=Math.max(r,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===i.count||(s=new Mt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new A,l[D]=new A;let u=new A,h=new A,m=new A,p=new ae,d=new ae,v=new ae,g=new A,f=new A;function b(D,R,k){c[D]=c[R]=c[k]=1,u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,R),m.fromBufferAttribute(i,k),p.fromBufferAttribute(a,D),d.fromBufferAttribute(a,R),v.fromBufferAttribute(a,k),h.sub(u),m.sub(u),d.sub(p),v.sub(p);let N=1/(d.x*v.y-v.x*d.y);isFinite(N)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(m,-d.y).multiplyScalar(N),f.copy(m).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(N),o[D].add(g),o[R].add(g),o[k].add(g),l[D].add(f),l[R].add(f),l[k].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,R=_.length;D<R;++D){let k=_[D],N=k.start;for(let G=N,J=N+k.count;G<J;G+=3)b(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let S=new A,M=new A,x=new A,E=new A;function C(D){x.fromBufferAttribute(r,D),E.copy(x);let R=o[D];S.copy(R),S.sub(x.multiplyScalar(x.dot(R))).normalize(),M.crossVectors(E,R);let k=M.dot(l[D])<0?-1:1;s.setXYZW(D,S.x,S.y,S.z,k)}for(let D=0,R=i.count;D<R;++D)c[D]&&C(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let m=0,p=i.count;m<p;m++)i.setXYZ(m,0,0,0);let r=new A,a=new A,s=new A,o=new A,l=new A,c=new A,u=new A,h=new A;if(e)for(let m=0,p=e.count;m<p;m+=3){let d=e.getX(m+0),v=e.getX(m+1),g=e.getX(m+2);r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let m=0,p=t.count;m<p;m+=3)r.fromBufferAttribute(t,m+0),a.fromBufferAttribute(t,m+1),s.fromBufferAttribute(t,m+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,m=new c.constructor(l.length*u),p=0,d=0;for(let v=0,g=l.length;v<g;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*u;for(let f=0;f<u;f++)m[d++]=c[p++]}return new Mt(m,u,h)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){let m=e(c[u],i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],h=a[c];for(let m=0,p=h.length;m<p;m++)u.push(h[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ga=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ip(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ip(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ip(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Yi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var oi=new A,va=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?ql(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyMatrix4(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyNormalMatrix(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.transformDirection(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){bs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ch(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ph(e,this.data.array)}},Yc=new A,G0=new A,V0=new Ve,Hi=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Yc.subVectors(i,t).cross(G0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Yc),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||V0.getNormalMatrix(e),r=this.coplanarPoint(Yc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var j0=0,vi=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:Le(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var aS=new A,sS=new A,oS=new A,lS=new ae,cS=new ae,uS=new Ne,hS=new A,dS=new A,pS=new A,mS=new ae,fS=new ae,gS=new ae;var vS=new A,bS=new A;var Tn=new A,$c=new A,Eo=new A,wo=new A,xr=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){$c.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),wo.copy(this.origin).sub($c);let a=.5*e.distanceTo(t),s=-this.direction.dot(Eo),o=wo.dot(this.direction),l=-wo.dot(Eo),c=wo.lengthSq(),u=Math.abs(1-s*s),h,m,p,d;if(u>0)if(h=s*l-o,m=s*o-l,d=a*u,h>=0)if(m>=-d)if(m<=d){let v=1/u;h*=v,m*=v,p=h*(h+s*m+2*o)+m*(s*h+m+2*l)+c}else m=a,h=Math.max(0,-(s*m+o)),p=-h*h+m*(m+2*l)+c;else m=-a,h=Math.max(0,-(s*m+o)),p=-h*h+m*(m+2*l)+c;else m<=-d?(h=Math.max(0,-(-s*a+o)),m=h>0?-a:Math.min(Math.max(-a,-l),a),p=-h*h+m*(m+2*l)+c):m<=d?(h=0,m=Math.min(Math.max(-a,-l),a),p=m*(m+2*l)+c):(h=Math.max(0,-(s*a+o)),m=h>0?a:Math.min(Math.max(-a,-l),a),p=-h*h+m*(m+2*l)+c);else m=s>0?-a:a,h=Math.max(0,-(s*m+o)),p=-h*h+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy($c).addScaledVector(Eo,m),p}intersectSphere(e,t){if(e.radius<0)return null;Tn.subVectors(e.center,this.origin);let i=Tn.dot(this.direction),r=Tn.dot(Tn)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),u>=0?(a=(e.min.y-m.y)*u,s=(e.max.y-m.y)*u):(a=(e.max.y-m.y)*u,s=(e.min.y-m.y)*u),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-m.z)*h,l=(e.max.z-m.z)*h):(o=(e.max.z-m.z)*h,l=(e.min.z-m.z)*h),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-s.x,m=e.y-s.y,p=e.z-s.z,d=t.x-s.x,v=t.y-s.y,g=t.z-s.z,f=i.x-s.x,b=i.y-s.y,_=i.z-s.z,S=Math.abs(l),M=Math.abs(c),x=Math.abs(u),E,C,D,R,k,N,G,J,ie,K,U,H;if(S>=M&&S>=x?(D=l,N=h,ie=d,H=f,l>=0?(E=c,C=u,R=m,k=p,G=v,J=g,K=b,U=_):(E=u,C=c,R=p,k=m,G=g,J=v,K=_,U=b)):M>=x?(D=c,N=m,ie=v,H=b,c>=0?(E=u,C=l,R=p,k=h,G=g,J=d,K=_,U=f):(E=l,C=u,R=h,k=p,G=d,J=g,K=f,U=_)):(D=u,N=p,ie=g,H=_,u>=0?(E=l,C=c,R=h,k=m,G=d,J=v,K=f,U=b):(E=c,C=l,R=m,k=h,G=v,J=d,K=b,U=f)),D===0)return null;let se=E/D,ve=C/D,Ae=R-se*N,$=k-ve*N,ce=G-se*ie,me=J-ve*ie,he=K-se*H,Ee=U-ve*H,de=he*me-Ee*ce,Se=Ae*Ee-$*he,Oe=ce*$-me*Ae;if(r){if(de<0||Se<0||Oe<0)return null}else if((de<0||Se<0||Oe<0)&&(de>0||Se>0||Oe>0))return null;let Ie=de+Se+Oe;if(Ie===0)return null;let te=1/D*(de*N+Se*ie+Oe*H);return(Ie>0?te<0:te>0)?null:this.at(te/Ie,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Di=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dp=new Ne,gr=new xr,Ao=new Kt,Np=new A,Ro=new A,Co=new A,Po=new A,Zc=new A,Lo=new A,Fp=new A,Io=new A,ft=class extends _t{constructor(e=new st,t=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Lo.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],h=a[l];u!==0&&(Zc.fromBufferAttribute(h,e),s?Lo.addScaledVector(Zc,u):Lo.addScaledVector(Zc.sub(t),u))}t.add(Lo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(a),gr.copy(e.ray).recast(e.near),Ao.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Ao,Np)===null||gr.origin.distanceToSquared(Np)>(e.far-e.near)**2))return;Dp.copy(a).invert(),gr.copy(e.ray).applyMatrix4(Dp),i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,gr)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,m=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let d=0,v=m.length;d<v;d++){let g=m[d],f=s[g.materialIndex];for(let b=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));b<_;b+=3)r=Do(this,f,e,i,c,u,h,o.getX(b),o.getX(b+1),o.getX(b+2)),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);d<v;d+=3)r=Do(this,s,e,i,c,u,h,o.getX(d),o.getX(d+1),o.getX(d+2)),r&&(r.faceIndex=Math.floor(d/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let d=0,v=m.length;d<v;d++){let g=m[d],f=s[g.materialIndex];for(let b=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));b<_;b+=3)r=Do(this,f,e,i,c,u,h,b,b+1,b+2),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);d<v;d+=3)r=Do(this,s,e,i,c,u,h,d,d+1,d+2),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}};function H0(n,e,t,i,r,a,s,o){let l;if(l=e.side===1?i.intersectTriangle(s,a,r,!0,o):i.intersectTriangle(r,a,s,e.side===0,o),l===null)return null;Io.copy(o),Io.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Io);return c<t.near||c>t.far?null:{distance:c,point:Io.clone(),object:n}}function Do(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Ro),n.getVertexPosition(l,Co),n.getVertexPosition(c,Po);let u=H0(n,e,t,i,Ro,Co,Po,Fp);if(u){let h=new A;wn.getBarycoord(Fp,Ro,Co,Po,h),r&&(u.uv=wn.getInterpolatedAttribute(r,o,l,c,h,new ae)),a&&(u.uv1=wn.getInterpolatedAttribute(a,o,l,c,h,new ae)),s&&(u.normal=wn.getInterpolatedAttribute(s,o,l,c,h,new A),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new A,materialIndex:0};wn.getNormal(Ro,Co,Po,m.normal),u.face=m,u.barycoord=h}return u}var cs=new ht,Up=new ht,Op=new ht,W0=new ht,zp=new Ne,No=new A,Qc=new Kt,Bp=new Ne,eu=new xr,Ss=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,No),this.boundingBox.expandByPoint(No)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,No),this.boundingSphere.expandByPoint(No)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qc.copy(this.boundingSphere),Qc.applyMatrix4(r),e.ray.intersectsSphere(Qc)!==!1&&(Bp.copy(r).invert(),eu.copy(e.ray).applyMatrix4(Bp),this.boundingBox!==null&&eu.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,eu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Up.fromBufferAttribute(r.attributes.skinIndex,e),Op.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(cs.copy(t),t.set(0,0,0,0)):(cs.set(t.x,t.y,t.z,1),t.set(0,0,0)),cs.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=Op.getComponent(a);if(s!==0){let o=Up.getComponent(a);zp.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(W0.copy(cs).applyMatrix4(zp),s)}}return t.isVector4&&(t.w=cs.w),t.applyMatrix4(this.bindMatrixInverse)}},ba=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},Jn=class extends zt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,u=1003,h,m){super(null,s,o,l,c,u,r,a,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kp=new Ne,q0=new Ne,Ts=class n{constructor(e=[],t=[]){this.uuid=Yi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ne;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:q0;kp.multiplyMatrices(o,t[a]),kp.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Jn(t,e,e,1023,1015);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(Le("Skeleton: No bone found with UUID:",a),s=new ba),this.bones.push(s),this.boneInverses.push(new Ne().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},ci=class extends Mt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},la=new Ne,Gp=new Ne,Fo=[],Vp=new li,X0=new Ne,us=new ft,hs=new Kt,yr=class extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,X0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,la),Vp.copy(e.boundingBox).applyMatrix4(la),this.boundingBox.union(Vp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,la),hs.copy(e.boundingSphere).applyMatrix4(la),this.boundingSphere.union(hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(i),e.ray.intersectsSphere(hs)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,la),Gp.multiplyMatrices(i,la),us.matrixWorld=Gp,us.raycast(e,Fo);for(let s=0,o=Fo.length;s<o;s++){let l=Fo[s];l.instanceId=a,l.object=this,t.push(l)}Fo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jn(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vr=new Kt,K0=new ae(.5,.5),Uo=new A,Ln=class{constructor(e=new Hi,t=new Hi,i=new Hi,r=new Hi,a=new Hi,s=new Hi){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],h=a[5],m=a[6],p=a[7],d=a[8],v=a[9],g=a[10],f=a[11],b=a[12],_=a[13],S=a[14],M=a[15];if(r[0].setComponents(c-s,p-u,f-d,M-b).normalize(),r[1].setComponents(c+s,p+u,f+d,M+b).normalize(),r[2].setComponents(c+o,p+h,f+v,M+_).normalize(),r[3].setComponents(c-o,p-h,f-v,M-_).normalize(),i)r[4].setComponents(l,m,g,S).normalize(),r[5].setComponents(c-l,p-m,f-g,M-S).normalize();else if(r[4].setComponents(c-l,p-m,f-g,M-S).normalize(),t===2e3)r[5].setComponents(c+l,p+m,f+g,M+S).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,m,g,S).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){vr.center.set(0,0,0);let t=K0.distanceTo(e.center);return vr.radius=.7071067811865476+t,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Uo.x=r.normal.x>0?e.max.x:e.min.x,Uo.y=r.normal.y>0?e.max.y:e.min.y,Uo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jp=new Ne,Es=class n{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];jp.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ln),i[r].setFromProjectionMatrix(jp,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ln),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var lu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},_S=new Ne,xS=new Fe(1,1,1),yS=new Ln,MS=new Es,SS=new li,TS=new Kt,ES=new A,wS=new A,AS=new A,RS=new A,CS=new lu,PS=new ft;var _a=class extends vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$o=new A,Zo=new A,Hp=new Ne,ds=new xr,Oo=new Kt,tu=new A,Wp=new A,Mr=class extends _t{constructor(e=new st,t=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)$o.fromBufferAttribute(t,r-1),Zo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=$o.distanceTo(Zo);e.setAttribute("lineDistance",new Ue(i,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(r),Oo.radius+=a,e.ray.intersectsSphere(Oo)===!1)return;Hp.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Hp);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let m=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let d=m,v=p-1;d<v;d+=c){let g=u.getX(d),f=u.getX(d+1),b=zo(this,e,ds,l,g,f,d);b&&t.push(b)}if(this.isLineLoop){let d=u.getX(p-1),v=u.getX(m),g=zo(this,e,ds,l,d,v,p-1);g&&t.push(g)}}else{let m=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let d=m,v=p-1;d<v;d+=c){let g=zo(this,e,ds,l,d,d+1,d);g&&t.push(g)}if(this.isLineLoop){let d=zo(this,e,ds,l,p-1,m,p-1);d&&t.push(d)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function zo(n,e,t,i,r,a,s){let o=n.geometry.attributes.position;if($o.fromBufferAttribute(o,r),Zo.fromBufferAttribute(o,a),t.distanceSqToSegment($o,Zo,tu,Wp)>i)return;tu.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(tu);return l<e.near||l>e.far?void 0:{distance:l,point:Wp.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var qp=new A,Xp=new A,ws=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)qp.fromBufferAttribute(t,r),Xp.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+qp.distanceTo(Xp);e.setAttribute("lineDistance",new Ue(i,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},As=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xa=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kp=new Ne,cu=new xr,Bo=new Kt,ko=new A,Rs=class extends _t{constructor(e=new st,t=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(r),Bo.radius+=a,e.ray.intersectsSphere(Bo)===!1)return;Kp.copy(r).invert(),cu.copy(e.ray).applyMatrix4(Kp);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null)for(let h=Math.max(0,s.start),m=Math.min(c.count,s.start+s.count);h<m;h++){let p=c.getX(h);ko.fromBufferAttribute(u,p),Jp(ko,p,l,r,e,t,this)}else for(let h=Math.max(0,s.start),m=Math.min(u.count,s.start+s.count);h<m;h++)ko.fromBufferAttribute(u,h),Jp(ko,h,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Jp(n,e,t,i,r,a,s){let o=cu.distanceSqToPoint(n);if(o<t){let l=new A;cu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Cs=class extends zt{constructor(e=[],t=301,i,r,a,s,o,l,c,u){super(e,t,i,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sr=class extends zt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var In=class extends zt{constructor(e,t,i=1014,r,a,s,o=1003,l=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,a,s,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ps=class extends In{constructor(e,t=1014,i=301,r,a,s=1003,o=1003,l,c=1026){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,a,s,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ls=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tr=class n extends st{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],u=[],h=[],m=0,p=0;function d(v,g,f,b,_,S,M,x,E,C,D){let R=S/E,k=M/C,N=S/2,G=M/2,J=x/2,ie=E+1,K=C+1,U=0,H=0,se=new A;for(let ve=0;ve<K;ve++){let Ae=ve*k-G;for(let $=0;$<ie;$++){let ce=$*R-N;se[v]=ce*b,se[g]=Ae*_,se[f]=J,c.push(se.x,se.y,se.z),se[v]=0,se[g]=0,se[f]=x>0?1:-1,u.push(se.x,se.y,se.z),h.push($/E),h.push(1-ve/C),U+=1}}for(let ve=0;ve<C;ve++)for(let Ae=0;Ae<E;Ae++){let $=m+Ae+ie*ve,ce=m+Ae+ie*(ve+1),me=m+(Ae+1)+ie*(ve+1),he=m+(Ae+1)+ie*ve;l.push($,ce,he),l.push(ce,me,he),H+=6}o.addGroup(p,H,D),p+=H,m+=U}d("z","y","x",-1,-1,i,t,e,s,a,0),d("z","y","x",1,-1,i,t,-e,s,a,1),d("x","z","y",1,1,e,i,t,r,s,2),d("x","z","y",1,-1,e,i,-t,r,s,3),d("x","y","z",1,-1,e,t,i,r,a,4),d("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Qo=class n extends st{constructor(e=1,t=1,i=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,m=t,p=2*h+m,d=2*i+a,v=r+1,g=new A,f=new A;for(let b=0;b<=d;b++){let _=0,S=0,M=0,x=0;if(b<=i){let D=b/i,R=D*Math.PI/2;S=-u-e*Math.cos(R),M=e*Math.sin(R),x=-e*Math.cos(R),_=D*h}else if(b<=i+a){let D=(b-i)/a;S=D*t-u,M=e,x=0,_=h+D*m}else{let D=(b-i-a)/i,R=D*Math.PI/2;S=u+e*Math.sin(R),M=e*Math.cos(R),x=e*Math.sin(R),_=h+m+D*h}let E=Math.max(0,Math.min(1,_/p)),C=0;b===0?C=.5/r:b===d&&(C=-.5/r);for(let D=0;D<=r;D++){let R=D/r,k=R*Math.PI*2,N=Math.sin(k),G=Math.cos(k);f.x=-M*G,f.y=S,f.z=M*N,o.push(f.x,f.y,f.z),g.set(-M*G,x,M*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+C,E)}if(b>0){let D=(b-1)*v;for(let R=0;R<r;R++){let k=D+R,N=D+R+1,G=b*v+R,J=b*v+R+1;s.push(k,N,G),s.push(N,J,G)}}}this.setIndex(s),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},el=class n extends st{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new A,u=new ae;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,m=3;h<=t;h++,m+=3){let p=i+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(s[m]/e+1)/2,u.y=(s[m+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yn=class n extends st{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],m=[],p=[],d=0,v=[],g=i/2,f=0;function b(_){let S=d,M=new ae,x=new A,E=0,C=_===!0?e:t,D=_===!0?1:-1;for(let k=1;k<=r;k++)h.push(0,g*D,0),m.push(0,D,0),p.push(.5,.5),d++;let R=d;for(let k=0;k<=r;k++){let N=k/r*l+o,G=Math.cos(N),J=Math.sin(N);x.x=C*J,x.y=g*D,x.z=C*G,h.push(x.x,x.y,x.z),m.push(0,D,0),M.x=.5*G+.5,M.y=.5*J*D+.5,p.push(M.x,M.y),d++}for(let k=0;k<r;k++){let N=S+k,G=R+k;_===!0?u.push(G,G+1,N):u.push(G+1,G,N),E+=3}c.addGroup(f,E,_===!0?1:2),f+=E}(function(){let _=new A,S=new A,M=0,x=(t-e)/i;for(let E=0;E<=a;E++){let C=[],D=E/a,R=D*(t-e)+e;for(let k=0;k<=r;k++){let N=k/r,G=N*l+o,J=Math.sin(G),ie=Math.cos(G);S.x=R*J,S.y=-D*i+g,S.z=R*ie,h.push(S.x,S.y,S.z),_.set(J,x,ie).normalize(),m.push(_.x,_.y,_.z),p.push(N,1-D),C.push(d++)}v.push(C)}for(let E=0;E<r;E++)for(let C=0;C<a;C++){let D=v[C][E],R=v[C+1][E],k=v[C+1][E+1],N=v[C][E+1];(e>0||C!==0)&&(u.push(D,R,N),M+=3),(t>0||C!==a-1)&&(u.push(R,k,N),M+=3)}c.addGroup(f,M,0),f+=M})(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ue(h,3)),this.setAttribute("normal",new Ue(m,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tl=class n extends Yn{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$n=class n extends st{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(p,d,v,g){let f=g+1,b=[];for(let _=0;_<=f;_++){b[_]=[];let S=p.clone().lerp(v,_/f),M=d.clone().lerp(v,_/f),x=f-_;for(let E=0;E<=x;E++)b[_][E]=E===0&&_===f?S:S.clone().lerp(M,E/x)}for(let _=0;_<f;_++)for(let S=0;S<2*(f-_)-1;S++){let M=Math.floor(S/2);S%2==0?(l(b[_][M+1]),l(b[_+1][M]),l(b[_][M])):(l(b[_][M+1]),l(b[_+1][M+1]),l(b[_+1][M]))}}function l(p){a.push(p.x,p.y,p.z)}function c(p,d){let v=3*p;d.x=e[v+0],d.y=e[v+1],d.z=e[v+2]}function u(p,d,v,g){g<0&&p.x===1&&(s[d]=p.x-1),v.x===0&&v.z===0&&(s[d]=g/2/Math.PI+.5)}function h(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let d=new A,v=new A,g=new A;for(let f=0;f<t.length;f+=3)c(t[f+0],d),c(t[f+1],v),c(t[f+2],g),o(d,v,g,p)})(r),(function(p){let d=new A;for(let v=0;v<a.length;v+=3)d.x=a[v+0],d.y=a[v+1],d.z=a[v+2],d.normalize().multiplyScalar(p),a[v+0]=d.x,a[v+1]=d.y,a[v+2]=d.z})(i),(function(){let p=new A;for(let d=0;d<a.length;d+=3){p.x=a[d+0],p.y=a[d+1],p.z=a[d+2];let v=h(p)/2/Math.PI+.5,g=m(p)/Math.PI+.5;s.push(v,1-g)}(function(){let d=new A,v=new A,g=new A,f=new A,b=new ae,_=new ae,S=new ae;for(let M=0,x=0;M<a.length;M+=9,x+=6){d.set(a[M+0],a[M+1],a[M+2]),v.set(a[M+3],a[M+4],a[M+5]),g.set(a[M+6],a[M+7],a[M+8]),b.set(s[x+0],s[x+1]),_.set(s[x+2],s[x+3]),S.set(s[x+4],s[x+5]),f.copy(d).add(v).add(g).divideScalar(3);let E=h(f);u(b,x+0,d,E),u(_,x+2,v,E),u(S,x+4,g,E)}})(),(function(){for(let d=0;d<s.length;d+=6){let v=s[d+0],g=s[d+2],f=s[d+4],b=Math.max(v,g,f),_=Math.min(v,g,f);b>.9&&_<.1&&(v<.2&&(s[d+0]+=1),g<.2&&(s[d+2]+=1),f<.2&&(s[d+4]+=1))}})()})(),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(a.slice(),3)),this.setAttribute("uv",new Ue(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},il=class n extends $n{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Go=new A,Vo=new A,iu=new A,jo=new wn,nl=class extends st{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(ua*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),m=new Map,p=[];for(let d=0;d<l;d+=3){s?(c[0]=s.getX(d),c[1]=s.getX(d+1),c[2]=s.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:v,b:g,c:f}=jo;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),jo.getNormal(iu),h[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let b=0;b<3;b++){let _=(b+1)%3,S=h[b],M=h[_],x=jo[u[b]],E=jo[u[_]],C=`${S}_${M}`,D=`${M}_${S}`,R=m.get(D);R?(iu.dot(R.normal)<=a&&(p.push(x.x,x.y,x.z),p.push(E.x,E.y,E.z)),m.set(D,null)):m.has(C)||m.set(C,{index0:c[b],index1:c[_],normal:iu.clone()})}}for(let d of m.values())if(d){let{index0:v,index1:g}=d;Go.fromBufferAttribute(o,v),Vo.fromBufferAttribute(o,g),p.push(Go.x,Go.y,Go.z),p.push(Vo.x,Vo.y,Vo.z)}this.setAttribute("position",new Ue(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let u=i[r];return(r+(s-u)/(i[r+1]-u))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ae:new A);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new A,r=[],a=[],s=[],o=new A,l=new Ne;for(let p=0;p<=e;p++){let d=p/e;r[p]=this.getTangentAt(d,new A)}a[0]=new A,s[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),m=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),m<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos($e(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,d))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos($e(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let d=1;d<=e;d++)a[d].applyMatrix4(l.makeRotationAxis(r[d],p*d)),s[d].crossVectors(r[d],a[d])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ya=class extends Ei{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,p=c-this.aY;l=m*u-p*h+this.aX,c=m*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rl=class extends ya{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Lh(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,u,h){let m=(s-a)/c-(o-a)/(c+u)+(o-s)/u,p=(o-s)/u-(l-s)/(u+h)+(l-o)/h;m*=u,p*=u,r(s,o,m,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var Yp=new A,$p=new A,nu=new Lh,ru=new Lh,au=new Lh,al=class extends Ei{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new A){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),u=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1),this.closed||c>0?o=r[(c-1)%a]:($p.subVectors(r[0],r[1]).add(r[0]),o=$p);let h=r[c%a],m=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(Yp.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=Yp),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(o.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(m),p),g=Math.pow(m.distanceToSquared(l),p);v<1e-4&&(v=1),d<1e-4&&(d=v),g<1e-4&&(g=v),nu.initNonuniformCatmullRom(o.x,h.x,m.x,l.x,d,v,g),ru.initNonuniformCatmullRom(o.y,h.y,m.y,l.y,d,v,g),au.initNonuniformCatmullRom(o.z,h.z,m.z,l.z,d,v,g)}else this.curveType==="catmullrom"&&(nu.initCatmullRom(o.x,h.x,m.x,l.x,this.tension),ru.initCatmullRom(o.y,h.y,m.y,l.y,this.tension),au.initCatmullRom(o.z,h.z,m.z,l.z,this.tension));return i.set(nu.calc(u),ru.calc(u),au.calc(u)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zp(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function J0(n,e){let t=1-n;return t*t*e}function Y0(n,e){return 2*(1-n)*n*e}function $0(n,e){return n*n*e}function gs(n,e,t,i){return J0(n,e)+Y0(n,t)+$0(n,i)}function Z0(n,e){let t=1-n;return t*t*t*e}function Q0(n,e){let t=1-n;return 3*t*t*n*e}function ev(n,e){return 3*(1-n)*n*n*e}function tv(n,e){return n*n*n*e}function vs(n,e,t,i,r){return Z0(n,e)+Q0(n,t)+ev(n,i)+tv(n,r)}var Is=class extends Ei{constructor(e=new ae,t=new ae,i=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ae){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(vs(e,r.x,a.x,s.x,o.x),vs(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sl=class extends Ei{constructor(e=new A,t=new A,i=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new A){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(vs(e,r.x,a.x,s.x,o.x),vs(e,r.y,a.y,s.y,o.y),vs(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ds=class extends Ei{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends Ei{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends Ei{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(gs(e,r.x,a.x,s.x),gs(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fs=class extends Ei{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(gs(e,r.x,a.x,s.x),gs(e,r.y,a.y,s.y),gs(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Us=class extends Ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],h=r[s>r.length-3?r.length-1:s+2];return i.set(Zp(o,l.x,c.x,u.x,h.x),Zp(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ae().fromArray(r))}return this}},ll=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:al,CubicBezierCurve:Is,CubicBezierCurve3:sl,EllipseCurve:ya,LineCurve:Ds,LineCurve3:ol,QuadraticBezierCurve:Ns,QuadraticBezierCurve3:Fs,SplineCurve:Us}),cl=class extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ll[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new ll[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Os=class extends cl{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ds(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Ns(this.currentPoint.clone(),new ae(e,t),new ae(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Is(this.currentPoint.clone(),new ae(e,t),new ae(i,r),new ae(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Us(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new ya(e,t,i,r,a,s,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zs=class extends Os{constructor(e){super(e),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Os().fromJSON(r))}return this}};function iv(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Zm(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(i&&(a=ov(n,e,a,t)),n.length>80*t){o=n[0],l=n[1];let u=o,h=l;for(let m=t;m<r;m+=t){let p=n[m],d=n[m+1];p<o&&(o=p),d<l&&(l=d),p>u&&(u=p),d>h&&(h=d)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Bs(a,s,t,o,l,c,0),s}function Zm(n,e,t,i,r){let a;if(r===bv(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=Qp(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=Qp(s/i|0,n[s],n[s+1],a);return a&&Ma(a,a.next)&&(Gs(a),a=a.next),a}function Er(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Ma(i,i.next)&&At(i.prev,i,i.next)!==0)i=i.next;else{if(Gs(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Bs(n,e,t,i,r,a,s){if(!n)return;!s&&a&&dv(n,i,r,a);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(a?rv(n,i,r,a):nv(n))e.push(l.i,n.i,c.i),Gs(n),n=c.next,o=c.next;else if((n=c)===o){s?s===1?Bs(n=av(Er(n),e),e,t,i,r,a,2):s===2&&sv(n,e,t,i,r,a):Bs(Er(n),e,t,i,r,a,1);break}}}function nv(n){let e=n.prev,t=n,i=n.next;if(At(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(r,a,s),h=Math.min(o,l,c),m=Math.max(r,a,s),p=Math.max(o,l,c),d=i.next;for(;d!==e;){if(d.x>=u&&d.x<=m&&d.y>=h&&d.y<=p&&ps(r,o,a,l,s,c,d.x,d.y)&&At(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function rv(n,e,t,i){let r=n.prev,a=n,s=n.next;if(At(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,u=r.y,h=a.y,m=s.y,p=Math.min(o,l,c),d=Math.min(u,h,m),v=Math.max(o,l,c),g=Math.max(u,h,m),f=uu(p,d,e,t,i),b=uu(v,g,e,t,i),_=n.prevZ,S=n.nextZ;for(;_&&_.z>=f&&S&&S.z<=b;){if(_.x>=p&&_.x<=v&&_.y>=d&&_.y<=g&&_!==r&&_!==s&&ps(o,u,l,h,c,m,_.x,_.y)&&At(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=p&&S.x<=v&&S.y>=d&&S.y<=g&&S!==r&&S!==s&&ps(o,u,l,h,c,m,S.x,S.y)&&At(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=v&&_.y>=d&&_.y<=g&&_!==r&&_!==s&&ps(o,u,l,h,c,m,_.x,_.y)&&At(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=b;){if(S.x>=p&&S.x<=v&&S.y>=d&&S.y<=g&&S!==r&&S!==s&&ps(o,u,l,h,c,m,S.x,S.y)&&At(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function av(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Ma(i,r)&&ef(i,t,t.next,r)&&ks(i,r)&&ks(r,i)&&(e.push(i.i,t.i,r.i),Gs(t),Gs(t.next),t=n=r),t=t.next}while(t!==n);return Er(t)}function sv(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&fv(s,o)){let l=tf(s,o);return s=Er(s,s.next),l=Er(l,l.next),Bs(s,e,t,i,r,a,0),void Bs(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function ov(n,e,t,i){let r=[];for(let a=0,s=e.length;a<s;a++){let o=Zm(n,e[a]*i,a<s-1?e[a+1]*i:n.length,i,!1);o===o.next&&(o.steiner=!0),r.push(mv(o))}r.sort(lv);for(let a=0;a<r.length;a++)t=cv(r[a],t);return t}function lv(n,e){let t=n.x-e.x;return t===0&&(t=n.y-e.y,t===0)&&(t=(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function cv(n,e){let t=uv(n,e);if(!t)return e;let i=tf(t,n);return Er(i,i.next),Er(t,t.next)}function uv(n,e){let t=e,i=n.x,r=n.y,a,s=-1/0;if(Ma(n,t))return t;do{if(Ma(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Qm(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);ks(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&hv(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function hv(n,e){return At(n.prev,n,e.prev)<0&&At(e.next,n,n.next)<0}function dv(n,e,t,i){let r=n;do r.z===0&&(r.z=uu(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,pv(r)}function pv(n){let e,t=1;do{let i,r=n;n=null;let a=null;for(e=0;r;){e++;let s=r,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(i=r,r=r.nextZ,o--):(i=s,s=s.nextZ,l--),a?a.nextZ=i:n=i,i.prevZ=a,a=i;r=s}a.nextZ=null,t*=2}while(e>1);return n}function uu(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function mv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Qm(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function ps(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&Qm(n,e,t,i,r,a,s,o)}function fv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!gv(n,e)&&(ks(n,e)&&ks(e,n)&&vv(n,e)&&(At(n.prev,n,e.prev)||At(n,e.prev,e))||Ma(n,e)&&At(n.prev,n,n.next)>0&&At(e.prev,e,e.next)>0)}function At(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ma(n,e){return n.x===e.x&&n.y===e.y}function ef(n,e,t,i){let r=Wo(At(n,e,t)),a=Wo(At(n,e,i)),s=Wo(At(t,i,n)),o=Wo(At(t,i,e));return r!==a&&s!==o||!(r!==0||!Ho(n,t,e))||!(a!==0||!Ho(n,i,e))||!(s!==0||!Ho(t,n,i))||!(o!==0||!Ho(t,e,i))}function Ho(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Wo(n){return n>0?1:n<0?-1:0}function gv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ef(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ks(n,e){return At(n.prev,n,n.next)<0?At(n,e,n.next)>=0&&At(n,n.prev,e)>=0:At(n,e,n.prev)<0||At(n,n.next,e)<0}function vv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function tf(n,e){let t=hu(n.i,n.x,n.y),i=hu(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Qp(n,e,t,i){let r=hu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Gs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bv(n,e,t,i){let r=0;for(let a=e,s=t-i;a<t;a+=i)r+=(n[s]-n[a])*(n[a+1]+n[s+1]),s=a;return r}var du=class{static triangulate(e,t,i=2){return iv(e,t,i)}},nn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];em(e),tm(i,e);let s=e.length;t.forEach(em);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,tm(i,t[l]);let o=du.triangulate(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function em(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function tm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ul=class n extends st{constructor(e=new zs([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,m=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:_v,_,S,M,x,E,C=!1;if(f){_=f.getSpacedPoints(u),C=!0,m=!1;let te=!!f.isCatmullRomCurve3&&f.closed;S=f.computeFrenetFrames(u,te),M=new A,x=new A,E=new A}m||(g=0,p=0,d=0,v=0);let D=o.extractPoints(c),R=D.shape,k=D.holes;if(!nn.isClockWise(R)){R=R.reverse();for(let te=0,le=k.length;te<le;te++){let P=k[te];nn.isClockWise(P)&&(k[te]=P.reverse())}}function N(te){let le=10000000000000001e-36,P=te[0];for(let X=1;X<=te.length;X++){let T=X%te.length,y=te[T],L=y.x-P.x,B=y.y-P.y,O=L*L+B*B,W=Math.max(Math.abs(y.x),Math.abs(y.y),Math.abs(P.x),Math.abs(P.y));O<=le*W*W?(te.splice(T,1),X--):P=y}}N(R),k.forEach(N);let G=k.length,J=R;for(let te=0;te<G;te++){let le=k[te];R=R.concat(le)}function ie(te,le,P){return le||Ge("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(le,P)}let K=R.length;function U(te,le,P){let X,T,y,L=te.x-le.x,B=te.y-le.y,O=P.x-te.x,W=P.y-te.y,Z=L*L+B*B,I=L*W-B*O;if(Math.abs(I)>Number.EPSILON){let Q=Math.sqrt(Z),pe=Math.sqrt(O*O+W*W),fe=le.x-B/Q,re=le.y+L/Q,Be=((P.x-W/pe-fe)*W-(P.y+O/pe-re)*O)/(L*W-B*O);X=fe+L*Be-te.x,T=re+B*Be-te.y;let xe=X*X+T*T;if(xe<=2)return new ae(X,T);y=Math.sqrt(xe/2)}else{let Q=!1;L>Number.EPSILON?O>Number.EPSILON&&(Q=!0):L<-Number.EPSILON?O<-Number.EPSILON&&(Q=!0):Math.sign(B)===Math.sign(W)&&(Q=!0),Q?(X=-B,T=L,y=Math.sqrt(Z)):(X=L,T=B,y=Math.sqrt(Z/2))}return new ae(X/y,T/y)}let H=[];for(let te=0,le=J.length,P=le-1,X=te+1;te<le;te++,P++,X++)P===le&&(P=0),X===le&&(X=0),H[te]=U(J[te],J[P],J[X]);let se=[],ve,Ae,$=H.concat();for(let te=0,le=G;te<le;te++){let P=k[te];ve=[];for(let X=0,T=P.length,y=T-1,L=X+1;X<T;X++,y++,L++)y===T&&(y=0),L===T&&(L=0),ve[X]=U(P[X],P[y],P[L]);se.push(ve),$=$.concat(ve)}if(g===0)Ae=nn.triangulateShape(J,k);else{let te=[],le=[];for(let P=0;P<g;P++){let X=P/g,T=p*Math.cos(X*Math.PI/2),y=d*Math.sin(X*Math.PI/2)+v;for(let L=0,B=J.length;L<B;L++){let O=ie(J[L],H[L],y);Ee(O.x,O.y,-T),X===0&&te.push(O)}for(let L=0,B=G;L<B;L++){let O=k[L];ve=se[L];let W=[];for(let Z=0,I=O.length;Z<I;Z++){let Q=ie(O[Z],ve[Z],y);Ee(Q.x,Q.y,-T),X===0&&W.push(Q)}X===0&&le.push(W)}}Ae=nn.triangulateShape(te,le)}let ce=Ae.length,me=d+v;for(let te=0;te<K;te++){let le=m?ie(R[te],$[te],me):R[te];C?(x.copy(S.normals[0]).multiplyScalar(le.x),M.copy(S.binormals[0]).multiplyScalar(le.y),E.copy(_[0]).add(x).add(M),Ee(E.x,E.y,E.z)):Ee(le.x,le.y,0)}for(let te=1;te<=u;te++)for(let le=0;le<K;le++){let P=m?ie(R[le],$[le],me):R[le];C?(x.copy(S.normals[te]).multiplyScalar(P.x),M.copy(S.binormals[te]).multiplyScalar(P.y),E.copy(_[te]).add(x).add(M),Ee(E.x,E.y,E.z)):Ee(P.x,P.y,h/u*te)}for(let te=g-1;te>=0;te--){let le=te/g,P=p*Math.cos(le*Math.PI/2),X=d*Math.sin(le*Math.PI/2)+v;for(let T=0,y=J.length;T<y;T++){let L=ie(J[T],H[T],X);Ee(L.x,L.y,h+P)}for(let T=0,y=k.length;T<y;T++){let L=k[T];ve=se[T];for(let B=0,O=L.length;B<O;B++){let W=ie(L[B],ve[B],X);C?Ee(W.x,W.y+_[u-1].y,_[u-1].x+P):Ee(W.x,W.y,h+P)}}}function he(te,le){let P=te.length;for(;--P>=0;){let X=P,T=P-1;T<0&&(T=te.length-1);for(let y=0,L=u+2*g;y<L;y++){let B=K*y,O=K*(y+1);Se(le+X+B,le+T+B,le+T+O,le+X+O)}}}function Ee(te,le,P){l.push(te),l.push(le),l.push(P)}function de(te,le,P){Oe(te),Oe(le),Oe(P);let X=r.length/3,T=b.generateTopUV(i,r,X-3,X-2,X-1);Ie(T[0]),Ie(T[1]),Ie(T[2])}function Se(te,le,P,X){Oe(te),Oe(le),Oe(X),Oe(le),Oe(P),Oe(X);let T=r.length/3,y=b.generateSideWallUV(i,r,T-6,T-3,T-2,T-1);Ie(y[0]),Ie(y[1]),Ie(y[3]),Ie(y[1]),Ie(y[2]),Ie(y[3])}function Oe(te){r.push(l[3*te+0]),r.push(l[3*te+1]),r.push(l[3*te+2])}function Ie(te){a.push(te.x),a.push(te.y)}(function(){let te=r.length/3;if(m){let le=0,P=K*le;for(let X=0;X<ce;X++){let T=Ae[X];de(T[2]+P,T[1]+P,T[0]+P)}le=u+2*g,P=K*le;for(let X=0;X<ce;X++){let T=Ae[X];de(T[0]+P,T[1]+P,T[2]+P)}}else{for(let le=0;le<ce;le++){let P=Ae[le];de(P[2],P[1],P[0])}for(let le=0;le<ce;le++){let P=Ae[le];de(P[0]+K*u,P[1]+K*u,P[2]+K*u)}}i.addGroup(te,r.length/3-te,0)})(),(function(){let te=r.length/3,le=0;he(J,le),le+=J.length;for(let P=0,X=k.length;P<X;P++){let T=k[P];he(T,le),le+=T.length}i.addGroup(te,r.length/3-te,1)})()}this.setAttribute("position",new Ue(r,3)),this.setAttribute("uv",new Ue(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return xv(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ll[r.type]().fromJSON(r)),new n(i,e.options)}},_v={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],u=e[3*r+1];return[new ae(a,s),new ae(o,l),new ae(c,u)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],u=e[3*i+1],h=e[3*i+2],m=e[3*r],p=e[3*r+1],d=e[3*r+2],v=e[3*a],g=e[3*a+1],f=e[3*a+2];return Math.abs(o-u)<Math.abs(s-c)?[new ae(s,1-l),new ae(c,1-h),new ae(m,1-d),new ae(v,1-f)]:[new ae(o,1-l),new ae(u,1-h),new ae(p,1-d),new ae(g,1-f)]}};function xv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var hl=class n extends $n{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Sa=class n extends st{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=$e(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],u=1/t,h=new A,m=new ae,p=new A,d=new A,v=new A,g=0,f=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,p.x=1*f,p.y=-g,p.z=0*f,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,p.x=1*f,p.y=-g,p.z=0*f,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let b=0;b<=t;b++){let _=i+b*u*r,S=Math.sin(_),M=Math.cos(_);for(let x=0;x<=e.length-1;x++){h.x=e[x].x*S,h.y=e[x].y,h.z=e[x].x*M,s.push(h.x,h.y,h.z),m.x=b/t,m.y=x/(e.length-1),o.push(m.x,m.y);let E=l[3*x+0]*S,C=l[3*x+1],D=l[3*x+0]*M;c.push(E,C,D)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let S=_+b*e.length,M=S,x=S+e.length,E=S+e.length+1,C=S+1;a.push(M,x,C),a.push(E,C,x)}this.setIndex(a),this.setAttribute("position",new Ue(s,3)),this.setAttribute("uv",new Ue(o,2)),this.setAttribute("normal",new Ue(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},dl=class n extends $n{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wi=class n extends st{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,m=t/l,p=[],d=[],v=[],g=[];for(let f=0;f<u;f++){let b=f*m-s;for(let _=0;_<c;_++){let S=_*h-a;d.push(S,-b,0),v.push(0,0,1),g.push(_/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let _=b+c*f,S=b+c*(f+1),M=b+1+c*(f+1),x=b+1+c*f;p.push(_,S,x),p.push(S,M,x)}this.setIndex(p),this.setAttribute("position",new Ue(d,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},pl=class n extends st{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],u=[],h=e,m=(t-e)/(r=Math.max(1,r)),p=new A,d=new ae;for(let v=0;v<=r;v++){for(let g=0;g<=i;g++){let f=a+g/i*s;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,u.push(d.x,d.y)}h+=m}for(let v=0;v<r;v++){let g=v*(i+1);for(let f=0;f<i;f++){let b=f+g,_=b,S=b+i+1,M=b+i+2,x=b+1;o.push(_,S,x),o.push(S,M,x)}}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ml=class n extends st{constructor(e=new zs([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;function c(u){let h=r.length/3,m=u.extractPoints(t),p=m.shape,d=m.holes;nn.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,f=d.length;g<f;g++){let b=d[g];nn.isClockWise(b)===!0&&(d[g]=b.reverse())}let v=nn.triangulateShape(p,d);for(let g=0,f=d.length;g<f;g++){let b=d[g];p=p.concat(b)}for(let g=0,f=p.length;g<f;g++){let b=p[g];r.push(b.x,b.y,0),a.push(0,0,1),s.push(b.x,b.y)}for(let g=0,f=v.length;g<f;g++){let b=v[g],_=b[0]+h,S=b[1]+h,M=b[2]+h;i.push(_,S,M),l+=3}}this.setIndex(i),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return yv(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}};function yv(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Zn=class n extends st{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,u=[],h=new A,m=new A,p=[],d=[],v=[],g=[];for(let f=0;f<=i;f++){let b=[],_=f/i,S=s+_*o,M=e*Math.cos(S),x=Math.sqrt(e*e-M*M),E=0;f===0&&s===0?E=.5/t:f===i&&l===Math.PI&&(E=-.5/t);for(let C=0;C<=t;C++){let D=C/t,R=r+D*a;h.x=-x*Math.cos(R),h.y=M,h.z=x*Math.sin(R),d.push(h.x,h.y,h.z),m.copy(h).normalize(),v.push(m.x,m.y,m.z),g.push(D+E,1-_),b.push(c++)}u.push(b)}for(let f=0;f<i;f++)for(let b=0;b<t;b++){let _=u[f][b+1],S=u[f][b],M=u[f+1][b],x=u[f+1][b+1];(f!==0||s>0)&&p.push(_,S,x),(f!==i-1||l<Math.PI)&&p.push(S,M,x)}this.setIndex(p),this.setAttribute("position",new Ue(d,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},fl=class n extends $n{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},gl=class n extends st{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI,s=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],h=[],m=new A,p=new A,d=new A;for(let v=0;v<=i;v++){let g=s+v/i*o;for(let f=0;f<=r;f++){let b=f/r*a;p.x=(e+t*Math.cos(g))*Math.cos(b),p.y=(e+t*Math.cos(g))*Math.sin(b),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),m.x=e*Math.cos(b),m.y=e*Math.sin(b),d.subVectors(p,m).normalize(),u.push(d.x,d.y,d.z),h.push(f/r),h.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=r;g++){let f=(r+1)*v+g-1,b=(r+1)*(v-1)+g-1,_=(r+1)*(v-1)+g,S=(r+1)*v+g;l.push(f,b,S),l.push(b,_,S)}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},vl=class n extends st{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=new A,m=new A,p=new A,d=new A,v=new A,g=new A,f=new A;for(let _=0;_<=i;++_){let S=_/i*a*Math.PI*2;b(S,a,s,e,p),b(S+.01,a,s,e,d),g.subVectors(d,p),f.addVectors(d,p),v.crossVectors(g,f),f.crossVectors(v,g),v.normalize(),f.normalize();for(let M=0;M<=r;++M){let x=M/r*Math.PI*2,E=-t*Math.cos(x),C=t*Math.sin(x);h.x=p.x+(E*f.x+C*v.x),h.y=p.y+(E*f.y+C*v.y),h.z=p.z+(E*f.z+C*v.z),l.push(h.x,h.y,h.z),m.subVectors(h,p).normalize(),c.push(m.x,m.y,m.z),u.push(_/i),u.push(M/r)}}for(let _=1;_<=i;_++)for(let S=1;S<=r;S++){let M=(r+1)*(_-1)+(S-1),x=(r+1)*_+(S-1),E=(r+1)*_+S,C=(r+1)*(_-1)+S;o.push(M,x,C),o.push(x,E,C)}function b(_,S,M,x,E){let C=Math.cos(_),D=Math.sin(_),R=M/S*_,k=Math.cos(R);E.x=x*(2+k)*.5*C,E.y=x*(2+k)*D*.5,E.z=x*Math.sin(R)*.5}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},bl=class n extends st{constructor(e=new Fs(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new A,l=new A,c=new ae,u=new A,h=[],m=[],p=[],d=[];function v(g){u=e.getPointAt(g/t,u);let f=s.normals[g],b=s.binormals[g];for(let _=0;_<=r;_++){let S=_/r*Math.PI*2,M=Math.sin(S),x=-Math.cos(S);l.x=x*f.x+M*b.x,l.y=x*f.y+M*b.y,l.z=x*f.z+M*b.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)v(g);v(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let f=0;f<=r;f++)c.x=g/t,c.y=f/r,p.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let f=1;f<=r;f++){let b=(r+1)*(g-1)+(f-1),_=(r+1)*g+(f-1),S=(r+1)*g+f,M=(r+1)*(g-1)+f;d.push(b,_,M),d.push(_,S,M)}})()})(),this.setIndex(d),this.setAttribute("position",new Ue(h,3)),this.setAttribute("normal",new Ue(m,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ll[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},_l=class extends st{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new A,a=new A;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],m=h.start;for(let p=m,d=m+h.count;p<d;p+=3)for(let v=0;v<3;v++){let g=o.getX(p+v),f=o.getX(p+(v+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,f),im(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,h=3*o+(c+1)%3;r.fromBufferAttribute(s,u),a.fromBufferAttribute(s,h),im(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ue(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function im(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var LS=Object.freeze({__proto__:null,BoxGeometry:Tr,CapsuleGeometry:Qo,CircleGeometry:el,ConeGeometry:tl,CylinderGeometry:Yn,DodecahedronGeometry:il,EdgesGeometry:nl,ExtrudeGeometry:ul,IcosahedronGeometry:hl,LatheGeometry:Sa,OctahedronGeometry:dl,PlaneGeometry:Wi,PolyhedronGeometry:$n,RingGeometry:pl,ShapeGeometry:ml,SphereGeometry:Zn,TetrahedronGeometry:fl,TorusGeometry:gl,TorusKnotGeometry:vl,TubeGeometry:bl,WireframeGeometry:_l});function Fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(nm(r))r.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(nm(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ti(n){let e={};for(let t=0;t<n.length;t++){let i=Fr(n[t]);for(let r in i)e[r]=i[r]}return e}function nm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Mv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ih(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var nf={clone:Fr,merge:ti},Sv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sv,this.fragmentShader=Tv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=Mv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ae().fromArray(r.value);break;case"v3":this.uniforms[i].value=new A().fromArray(r.value);break;case"v4":this.uniforms[i].value=new ht().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xl=class extends Jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ei=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ui=class extends ei{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return br('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){br('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yl=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ml=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xn(n,e){return n&&n.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n):n}function ms(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Ev(n){let e=n.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort(function(i,r){return n[i]-n[r]}),t}function rm(n,e,t){let i=n.length,r=new n.constructor(i);for(let a=0,s=0;s!==i;++a){let o=t[a]*e;for(let l=0;l!==e;++l)r[s++]=n[o+l]}return r}function wv(n,e,t,i){let r=1,a=n[0];for(;a!==void 0&&a[i]===void 0;)a=n[r++];if(a===void 0)return;let s=a[i];if(s!==void 0)if(Array.isArray(s))do s=a[i],s!==void 0&&(e.push(a.time),t.push(...s)),a=n[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[i],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=n[r++];while(a!==void 0);else do s=a[i],s!==void 0&&(e.push(a.time),t.push(s)),a=n[r++];while(a!==void 0)}var sn=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{n:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sl=class extends sn{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,o=2*t-i;break;case 2402:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,l=2*i-t;break;case 2402:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,p=this._weightNext,d=(i-t)/(r-t),v=d*d,g=v*d,f=-m*g+2*m*v-m*d,b=(1+m)*g+(-1.5-2*m)*v+(-.5+m)*d+1,_=(-1-p)*g+(1.5+p)*v+.5*d,S=p*g-p*v;for(let M=0;M!==o;++M)a[M]=f*s[u+M]+b*s[c+M]+_*s[l+M]+S*s[h+M];return a}},Tl=class extends sn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),h=1-u;for(let m=0;m!==o;++m)a[m]=s[c+m]*h+s[l+m]*u;return a}},El=class extends sn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wl=class extends sn{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(i-t)/(r-t),v=1-d;for(let g=0;g!==o;++g)a[g]=s[c+g]*v+s[l+g]*d;return a}let m=2*o,p=e-1;for(let d=0;d!==o;++d){let v=s[c+d],g=s[l+d],f=p*m+2*d,b=h[f],_=h[f+1],S=e*m+2*d,M=u[S],x=u[S+1],E=Rv(i,t,b,M,r);a[d]=rf(E,v,_,x,g)}return a}};function rf(n,e,t,i,r){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*r}function Av(n,e,t,i,r){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(r-i)}function Rv(n,e,t,i,r){let a=(n-e)/(r-e);for(let s=0;s<8;s++){let o=rf(a,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=Av(a,e,t,i,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var gi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xn(t,this.TimeBufferType),this.values=Xn(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xn(e.times,Array),values:Xn(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),ms(e.settings)&&(i.settings={inTangents:Xn(e.settings.inTangents,Array),outTangents:Xn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;ms(this.settings)&&(am(this.settings.inTangents,e),am(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;ms(this.settings)&&(sm(this.settings.inTangents,e),sm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&h0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,h=u-i,m=u+i;for(let p=0;p!==i;++p){let d=t[u+p];if(d!==t[h+p]||d!==t[m+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let u=o*i,h=s*i;for(let m=0;m!==i;++m)t[h+m]=t[u+m]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,ms(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function am(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function sm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}gi.prototype.ValueTypeName="",gi.prototype.TimeBufferType=Float32Array,gi.prototype.ValueBufferType=Float32Array,gi.prototype.DefaultInterpolation=2301;var An=class extends gi{constructor(e,t,i){super(e,t,i)}};An.prototype.ValueTypeName="bool",An.prototype.ValueBufferType=Array,An.prototype.DefaultInterpolation=2300,An.prototype.InterpolantFactoryMethodLinear=void 0,An.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}};Vs.prototype.ValueTypeName="color";var Dn=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}};Dn.prototype.ValueTypeName="number";var Al=class extends sn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)It.slerpFlat(a,0,s,c-o,s,c,l);return a}},on=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}};on.prototype.ValueTypeName="quaternion",on.prototype.InterpolantFactoryMethodSmooth=void 0;var Rn=class extends gi{constructor(e,t,i){super(e,t,i)}};Rn.prototype.ValueTypeName="string",Rn.prototype.ValueBufferType=Array,Rn.prototype.DefaultInterpolation=2300,Rn.prototype.InterpolantFactoryMethodLinear=void 0,Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var Nn=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}};Nn.prototype.ValueTypeName="vector";var Ta=class{constructor(e="",t=-1,i=[],r=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Yi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let s=0,o=i.length;s!==o;++s)t.push(Pv(i[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=i.length;a!==s;++a)t.push(gi.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let u=Ev(l);l=rm(l,1,u),c=rm(c,1,u),r||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new Dn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,s)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(a);if(u&&u.length>1){let h=u[1],m=r[h];m||(r[h]=m=[]),m.push(c)}}let s=[];for(let o in r)s.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return s}resetDuration(){let e=0;for(let t=0,i=this.tracks.length;t!==i;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Cv(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Dn;case"vector":case"vector2":case"vector3":case"vector4":return Nn;case"color":return Vs;case"quaternion":return on;case"bool":case"boolean":return An;case"string":return Rn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Pv(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Cv(n.type);if(n.times===void 0){let i=[],r=[];wv(n.keys,i,r,"value"),n.times=i,n.values=r}let t;return t=e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation),ms(n.settings)&&(t.settings={inTangents:Xn(n.settings.inTangents,Float32Array),outTangents:Xn(n.settings.outTangents,Float32Array)}),t}var rn={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(om(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!om(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function om(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Rl=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=c.length;h<m;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},af=new Rl,ln=class{constructor(e){this.manager=e!==void 0?e:af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ln.DEFAULT_MATERIAL_NAME="__DEFAULT";var En={},pu=class extends Error{constructor(e,t){super(e),this.response=t}},Ea=class extends ln{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=rn.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(En[e]!==void 0)return void En[e].push({onLoad:t,onProgress:i,onError:r});En[e]=[],En[e].push({onLoad:t,onProgress:i,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=En[e],h=c.body.getReader(),m=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=m?parseInt(m):0,d=p!==0,v=0,g=new ReadableStream({start(f){(function b(){h.read().then(({done:_,value:S})=>{if(_)f.close();else{v+=S.byteLength;let M=new ProgressEvent("progress",{lengthComputable:d,loaded:v,total:p});for(let x=0,E=u.length;x<E;x++){let C=u[x];C.onProgress&&C.onProgress(M)}f.enqueue(S),b()}},_=>{f.error(_)})})()}});return new Response(g)}throw new pu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(h);return c.arrayBuffer().then(p=>m.decode(p))}}}).then(c=>{rn.add(`file:${e}`,c);let u=En[e];delete En[e];for(let h=0,m=u.length;h<m;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=En[e];if(u===void 0)throw this.manager.itemError(e),c;delete En[e];for(let h=0,m=u.length;h<m;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ca=new WeakMap,Cl=class extends ln{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=rn.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let h=ca.get(s);h===void 0&&(h=[],ca.set(s,h)),h.push({onLoad:t,onError:r})}return s}let o=da("img");function l(){u(),t&&t(this);let h=ca.get(this)||[];for(let m=0;m<h.length;m++){let p=h[m];p.onLoad&&p.onLoad(this)}ca.delete(this),a.manager.itemEnd(e)}function c(h){u(),r&&r(h),rn.remove(`image:${e}`);let m=ca.get(this)||[];for(let p=0;p<m.length;p++){let d=m[p];d.onError&&d.onError(h)}ca.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),rn.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var wr=class extends ln{constructor(e){super(e)}load(e,t,i,r){let a=new zt,s=new Cl(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},wa=class extends _t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var su=new Ne,lm=new A,cm=new A,Aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ln,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lm.setFromMatrixPosition(e.matrixWorld),t.position.copy(lm),cm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(su,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qo=new A,Xo=new It,tn=new A,Ra=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qo,Xo,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Xo,tn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(qo,Xo,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Xo,tn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qn=new A,um=new ae,hm=new ae,Nt=class extends Ra{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*_r*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ua*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*_r*Math.atan(Math.tan(.5*ua*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,um,hm),t.subVectors(hm,um)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ua*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mu=class extends Aa{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=2*_r*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;i===t.fov&&r===t.aspect&&a===t.far||(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},js=class extends wa{constructor(e,t,i=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new mu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fu=class extends Aa{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0}},Hs=class extends wa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new fu}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ar=class extends Ra{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gu=class extends Aa{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends wa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new gu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Cr=class extends st{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ou=new WeakMap,Ws=class extends ln{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=rn.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{ou.has(s)===!0?(r&&r(ou.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return rn.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),ou.set(l,c),rn.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});rn.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var IS=new Ne,DS=new Ne,NS=new Ne;var Ca=class extends _t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Nt(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new Nt(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new Nt(-90,1,e,t);s.layers=this.layers,this.add(s);let o=new Nt(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new Nt(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new Nt(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,u]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,m,p),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Pl=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var FS=new A,US=new It,OS=new A,zS=new A,BS=new A;var kS=new A,GS=new It,VS=new A,jS=new A;var Lv=new RegExp("[\\[\\]\\.:\\/]","g"),Dh="[^\\[\\]\\.:\\/]",Iv="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",Dv=/((?:WC+[\/:])*)/.source.replace("WC",Dh),Nv=/(WCOD+)?/.source.replace("WCOD",Iv),Fv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),Uv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),Ov=new RegExp("^"+Dv+Nv+Fv+Uv+"$"),zv=["material","materials","bones","map"],vu=class{constructor(e,t,i){let r=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lv,"")}static parseTrackName(e){let t=Ov.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);zv.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Le("PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void Ge("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=vu,mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray],mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HS=new Float32Array(1);var WS=new Ne;var Bh=class Bh{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}};Bh.prototype.isMatrix2=!0;var bu=Bh,qS=new ae;var XS=new A,KS=new A,JS=new A,YS=new A,$S=new A,ZS=new A,QS=new A;var eT=new A;var tT=new A,iT=new Ne,nT=new Ne;var rT=new A,aT=new Fe,sT=new Fe;var oT=new A,lT=new A,cT=new A;var uT=new A,hT=new Ra;var dT=new li;var pT=new A;function Nh(n,e,t,i){let r=Bv(i);switch(t){case 1021:return n*e;case 1028:case 1029:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case 1023:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bv(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wf(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function jv(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,u=n.createBuffer(),h;if(n.bindBuffer(s,u),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)h=n.HALF_FLOAT;else if(o instanceof Uint16Array)h=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)h=n.SHORT;else if(o instanceof Uint32Array)h=n.UNSIGNED_INT;else if(o instanceof Int32Array)h=n.INT;else if(o instanceof Int8Array)h=n.BYTE;else if(o instanceof Uint8Array)h=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);h=n.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort((h,m)=>h.start-m.start);let u=0;for(let h=1;h<c.length;h++){let m=c[u],p=c[h];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++u,c[u]=p)}c.length=u+1;for(let h=0,m=c.length;h<m;h++){let p=c[h];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var Hv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wv=`#ifdef USE_ALPHAHASH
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
#endif`,qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yv=`#ifdef USE_AOMAP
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
#endif`,$v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zv=`#ifdef USE_BATCHING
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
#endif`,Qv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ib=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nb=`#ifdef USE_IRIDESCENCE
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
#endif`,rb=`#ifdef USE_BUMPMAP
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
#endif`,ab=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ub=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,db=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pb=`#define PI 3.141592653589793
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
} // validated`,mb=`vec3 transformedNormal = objectNormal;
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
#endif`,fb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_b="gl_FragColor = linearToOutputTexel( gl_FragColor );",xb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yb=`#ifdef USE_ENVMAP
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
#endif`,Mb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sb=`#ifdef USE_ENVMAP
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
#endif`,Tb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eb=`#ifdef USE_ENVMAP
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
#endif`,wb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ab=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pb=`#ifdef USE_GRADIENTMAP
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
}`,Lb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ib=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fb=`#ifdef USE_ENVMAP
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
#endif`,Ub=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kb=`PhysicalMaterial material;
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
#endif`,Gb=`uniform sampler2D dfgLUT;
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
}`,Vb=`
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
#endif`,jb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$b=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qb=`#if defined( USE_POINTS_UV )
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
#endif`,e_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n_=`#if defined( USE_MORPHCOLORS )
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
#endif`,r_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`#ifdef USE_MORPHTARGETS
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
#endif`,s_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d_=`#ifdef USE_NORMALMAP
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
#endif`,p_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,__=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R_=`float getShadowMask() {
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
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,L_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,D_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H_=`uniform sampler2D t2D;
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`uniform float backgroundBlurriness;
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`#include <common>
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
}`,Y_=`#if DEPTH_PACKING == 3200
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
}`,$_=`#define DISTANCE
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
}`,Z_=`#define DISTANCE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`uniform float scale;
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
}`,ix=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,rx=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,sx=`#define LAMBERT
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
}`,ox=`#define MATCAP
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
}`,lx=`#define MATCAP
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
}`,cx=`#define NORMAL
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
}`,ux=`#define NORMAL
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
}`,hx=`#define PHONG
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
}`,dx=`#define PHONG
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
}`,px=`#define STANDARD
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
}`,mx=`#define STANDARD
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
}`,fx=`#define TOON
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
}`,gx=`#define TOON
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
}`,vx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,xx=`uniform vec3 color;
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
}`,yx=`uniform float rotation;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Hv,alphahash_pars_fragment:Wv,alphamap_fragment:qv,alphamap_pars_fragment:Xv,alphatest_fragment:Kv,alphatest_pars_fragment:Jv,aomap_fragment:Yv,aomap_pars_fragment:$v,batching_pars_vertex:Zv,batching_vertex:Qv,begin_vertex:eb,beginnormal_vertex:tb,bsdfs:ib,iridescence_fragment:nb,bumpmap_pars_fragment:rb,clipping_planes_fragment:ab,clipping_planes_pars_fragment:sb,clipping_planes_pars_vertex:ob,clipping_planes_vertex:lb,color_fragment:cb,color_pars_fragment:ub,color_pars_vertex:hb,color_vertex:db,common:pb,defaultnormal_vertex:mb,displacementmap_pars_vertex:fb,displacementmap_vertex:gb,emissivemap_fragment:vb,emissivemap_pars_fragment:bb,colorspace_fragment:_b,colorspace_pars_fragment:xb,envmap_fragment:yb,envmap_common_pars_fragment:Mb,envmap_pars_fragment:Sb,envmap_pars_vertex:Tb,envmap_physical_pars_fragment:Fb,envmap_vertex:Eb,fog_vertex:wb,fog_pars_vertex:Ab,fog_fragment:Rb,fog_pars_fragment:Cb,gradientmap_pars_fragment:Pb,lightmap_pars_fragment:Lb,lights_lambert_fragment:Ib,lights_lambert_pars_fragment:Db,lights_pars_begin:Nb,lights_toon_fragment:Ub,lights_toon_pars_fragment:Ob,lights_phong_fragment:zb,lights_phong_pars_fragment:Bb,lights_physical_fragment:kb,lights_physical_pars_fragment:Gb,lights_fragment_begin:Vb,lights_fragment_maps:jb,lights_fragment_end:Hb,lightprobes_pars_fragment:Wb,logdepthbuf_fragment:qb,logdepthbuf_pars_fragment:Xb,logdepthbuf_pars_vertex:Kb,logdepthbuf_vertex:Jb,map_fragment:Yb,map_pars_fragment:$b,map_particle_fragment:Zb,map_particle_pars_fragment:Qb,metalnessmap_fragment:e_,metalnessmap_pars_fragment:t_,morphinstance_vertex:i_,morphcolor_vertex:n_,morphnormal_vertex:r_,morphtarget_pars_vertex:a_,morphtarget_vertex:s_,normal_fragment_begin:o_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:u_,normal_vertex:h_,normalmap_pars_fragment:d_,clearcoat_normal_fragment_begin:p_,clearcoat_normal_fragment_maps:m_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:g_,opaque_fragment:v_,packing:b_,premultiplied_alpha_fragment:__,project_vertex:x_,dithering_fragment:y_,dithering_pars_fragment:M_,roughnessmap_fragment:S_,roughnessmap_pars_fragment:T_,shadowmap_pars_fragment:E_,shadowmap_pars_vertex:w_,shadowmap_vertex:A_,shadowmask_pars_fragment:R_,skinbase_vertex:C_,skinning_pars_vertex:P_,skinning_vertex:L_,skinnormal_vertex:I_,specularmap_fragment:D_,specularmap_pars_fragment:N_,tonemapping_fragment:F_,tonemapping_pars_fragment:U_,transmission_fragment:O_,transmission_pars_fragment:z_,uv_pars_fragment:B_,uv_pars_vertex:k_,uv_vertex:G_,worldpos_vertex:V_,background_vert:j_,background_frag:H_,backgroundCube_vert:W_,backgroundCube_frag:q_,cube_vert:X_,cube_frag:K_,depth_vert:J_,depth_frag:Y_,distance_vert:$_,distance_frag:Z_,equirect_vert:Q_,equirect_frag:ex,linedashed_vert:tx,linedashed_frag:ix,meshbasic_vert:nx,meshbasic_frag:rx,meshlambert_vert:ax,meshlambert_frag:sx,meshmatcap_vert:ox,meshmatcap_frag:lx,meshnormal_vert:cx,meshnormal_frag:ux,meshphong_vert:hx,meshphong_frag:dx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:fx,meshtoon_frag:gx,points_vert:vx,points_frag:bx,shadow_vert:_x,shadow_frag:xx,sprite_vert:yx,sprite_frag:Mx},_e={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},mn={basic:{uniforms:ti([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:ti([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:ti([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:ti([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:ti([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:ti([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:ti([_e.points,_e.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:ti([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:ti([_e.common,_e.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:ti([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:ti([_e.sprite,_e.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:ti([_e.common,_e.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:ti([_e.lights,_e.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};mn.physical={uniforms:ti([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Kl={r:0,b:0,g:0},Sx=new Ne,Af=new Ve;function Tx(n,e,t,i,r,a){let s=new Fe(0),o,l,c=r===!0?0:1,u=null,h=0,m=null;function p(v){let g=v.isScene===!0?v.background:null;if(g&&g.isTexture){let f=v.backgroundBlurriness>0;g=e.get(g,f)}return g}function d(v,g){v.getRGB(Kl,Ih(n)),t.buffers.color.setClear(Kl.r,Kl.g,Kl.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(v,g=1){s.set(v),c=g,d(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(s,c)},render:function(v){let g=!1,f=p(v);f===null?d(s,c):f&&f.isColor&&(d(f,1),g=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(v,g){let f=p(g);f&&f.isCubeTexture?(l===void 0&&(l=new ft(new Tr(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Fr(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(g.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Af),l.material.toneMapped=et.getTransfer(f.colorSpace)!==gt,u===f&&h===f.version&&m===n.toneMapping||(l.material.needsUpdate=!0,u=f,h=f.version,m=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new ft(new Wi(2,2),new Jt({name:"BackgroundMaterial",uniforms:Fr(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=et.getTransfer(f.colorSpace)!==gt,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),u===f&&h===f.version&&m===n.toneMapping||(o.material.needsUpdate=!0,u=f,h=f.version,m=n.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function Ex(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(f){return n.bindVertexArray(f)}function l(f){return n.deleteVertexArray(f)}function c(f){let b=[],_=[],S=[];for(let M=0;M<t;M++)b[M]=0,_[M]=0,S[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:_,attributeDivisors:S,object:f,attributes:{},index:null}}function u(){let f=a.newAttributes;for(let b=0,_=f.length;b<_;b++)f[b]=0}function h(f){m(f,0)}function m(f,b){let _=a.newAttributes,S=a.enabledAttributes,M=a.attributeDivisors;_[f]=1,S[f]===0&&(n.enableVertexAttribArray(f),S[f]=1),M[f]!==b&&(n.vertexAttribDivisor(f,b),M[f]=b)}function p(){let f=a.newAttributes,b=a.enabledAttributes;for(let _=0,S=b.length;_<S;_++)b[_]!==f[_]&&(n.disableVertexAttribArray(_),b[_]=0)}function d(f,b,_,S,M,x,E){E===!0?n.vertexAttribIPointer(f,b,_,M,x):n.vertexAttribPointer(f,b,_,S,M,x)}function v(){g(),s=!0,a!==r&&(a=r,o(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(f,b,_,S,M){let x=!1,E=(function(C,D,R,k){let N=k.wireframe===!0,G=i[D.id];G===void 0&&(G={},i[D.id]=G);let J=C.isInstancedMesh===!0?C.id:0,ie=G[J];ie===void 0&&(ie={},G[J]=ie);let K=ie[R.id];K===void 0&&(K={},ie[R.id]=K);let U=K[N];return U===void 0&&(U=c(n.createVertexArray()),K[N]=U),U})(f,S,_,b);a!==E&&(a=E,o(a.object)),x=(function(C,D,R,k){let N=a.attributes,G=D.attributes,J=0,ie=R.getAttributes();for(let K in ie)if(ie[K].location>=0){let U=N[K],H=G[K];if(H===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(H=C.instanceColor)),U===void 0||U.attribute!==H||H&&U.data!==H.data)return!0;J++}return a.attributesNum!==J||a.index!==k})(f,S,_,M),x&&(function(C,D,R,k){let N={},G=D.attributes,J=0,ie=R.getAttributes();for(let K in ie)if(ie[K].location>=0){let U=G[K];U===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(U=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(U=C.instanceColor));let H={};H.attribute=U,U&&U.data&&(H.data=U.data),N[K]=H,J++}a.attributes=N,a.attributesNum=J,a.index=k})(f,S,_,M),M!==null&&e.update(M,n.ELEMENT_ARRAY_BUFFER),(x||s)&&(s=!1,(function(C,D,R,k){u();let N=k.attributes,G=R.getAttributes(),J=D.defaultAttributeValues;for(let ie in G){let K=G[ie];if(K.location>=0){let U=N[ie];if(U===void 0&&(ie==="instanceMatrix"&&C.instanceMatrix&&(U=C.instanceMatrix),ie==="instanceColor"&&C.instanceColor&&(U=C.instanceColor)),U!==void 0){let H=U.normalized,se=U.itemSize,ve=e.get(U);if(ve===void 0)continue;let Ae=ve.buffer,$=ve.type,ce=ve.bytesPerElement,me=$===n.INT||$===n.UNSIGNED_INT||U.gpuType===Uu;if(U.isInterleavedBufferAttribute){let he=U.data,Ee=he.isInterleavedBuffer===!0?he.stride:he.itemSize,de=U.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Se=0;Se<K.locationSize;Se++)m(K.location+Se,he.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Se=0;Se<K.locationSize;Se++)h(K.location+Se);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let Se=0;Se<K.locationSize;Se++)d(K.location+Se,se/K.locationSize,$,H,Ee*ce,(de+se/K.locationSize*Se)*ce,me)}else{if(U.isInstancedBufferAttribute){for(let he=0;he<K.locationSize;he++)m(K.location+he,U.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let he=0;he<K.locationSize;he++)h(K.location+he);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let he=0;he<K.locationSize;he++)d(K.location+he,se/K.locationSize,$,H,se*ce,se/K.locationSize*he*ce,me)}}else if(J!==void 0){let H=J[ie];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(K.location,H);break;case 3:n.vertexAttrib3fv(K.location,H);break;case 4:n.vertexAttrib4fv(K.location,H);break;default:n.vertexAttrib1fv(K.location,H)}}}}p()})(f,b,_,S),M!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:v,resetDefaultState:g,dispose:function(){v();for(let f in i){let b=i[f];for(let _ in b){let S=b[_];for(let M in S){let x=S[M];for(let E in x)l(x[E].object),delete x[E];delete S[M]}}delete i[f]}},releaseStatesOfGeometry:function(f){if(i[f.id]===void 0)return;let b=i[f.id];for(let _ in b){let S=b[_];for(let M in S){let x=S[M];for(let E in x)l(x[E].object),delete x[E];delete S[M]}}delete i[f.id]},releaseStatesOfObject:function(f){for(let b in i){let _=i[b],S=f.isInstancedMesh===!0?f.id:0,M=_[S];if(M!==void 0){for(let x in M){let E=M[x];for(let C in E)l(E[C].object),delete E[C];delete M[x]}delete _[S],Object.keys(_).length===0&&delete i[b]}}},releaseStatesOfProgram:function(f){for(let b in i){let _=i[b];for(let S in _){let M=_[S];if(M[f.id]===void 0)continue;let x=M[f.id];for(let E in x)l(x[E].object),delete x[E];delete M[f.id]}}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:p}}function wx(n,e,t){let i;this.setMode=function(r){i=r},this.render=function(r,a){n.drawArrays(i,r,a),t.update(a,i,1)},this.renderInstances=function(r,a,s){s!==0&&(n.drawArraysInstanced(i,r,a,s),t.update(a,i,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,r,0,a,0,s);let o=0;for(let l=0;l<s;l++)o+=a[l];t.update(o,i,1)}}function Ax(n,e,t,i){let r;function a(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(Le("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===Ji||i.convert(u)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let h=u===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Xi&&u!==Ki&&!h&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:n.getParameter(n.MAX_SAMPLES),samples:n.getParameter(n.SAMPLES)}}function Rx(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Hi,o=new Ve,l={value:null,needsUpdate:!1};function c(u,h,m,p){let d=u!==null?u.length:0,v=null;if(d!==0){if(v=l.value,p!==!0||v===null){let g=m+4*d,f=h.matrixWorldInverse;o.getNormalMatrix(f),(v===null||v.length<g)&&(v=new Float32Array(g));for(let b=0,_=m;b!==d;++b,_+=4)s.copy(u[b]).applyMatrix4(f,o),s.normal.toArray(v,_),v[_+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let m=u.length!==0||h||i!==0||r;return r=h,i=u.length,m},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,m){let p=u.clippingPlanes,d=u.clipIntersection,v=u.clipShadows,g=n.get(u);if(!r||p===null||p.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let f=a?0:i,b=4*f,_=g.clippingState||null;l.value=_,_=c(p,h,b,m);for(let S=0;S!==b;++S)_[S]=t[S];g.clippingState=_,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=f}}}Af.set(-1,0,0,0,1,0,0,0,1);var to=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Cs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tr(5,5,5),a=new Jt({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ft,blending:Lr});a.uniforms.tEquirect.value=t;let s=new ft(r,a),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=Bt),new Ca(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var Cx=new A,Px=new Fe,za=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ca(1,10,null),this._boxMesh=new ft(new Tr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=Cx}=a,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,m=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Px));let g=new Ca(i,r,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=m,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,Rh(e))}_fromTexture(e,t){e.mapping===Ys||e.mapping===Ia?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=sf(e,!1,!1),i=Math.log2(e)-3;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ys||e.mapping===Ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=of()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lx(),this._integrationMaterial=Ix());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-3)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dx());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(a,0,i)}};function sf(n,e,t){return new to(n,{minFilter:wi,generateMipmaps:e,type:hn,colorSpace:bi,depthBuffer:t})}function io(n,e,t){return new Jt({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Ft,blending:Lr,depthTest:!1,depthWrite:!1})}function Lx(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Ix(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function Dx(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function of(){return io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lf(){return io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nx(n){let e=new WeakMap,t=new WeakMap,i=null;function r(o,l){return l===Fl?o.mapping=Ys:l===Ul&&(o.mapping=Ia),o}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,h=u===Fl||u===Ul,m=u===Ys||u===Ia;if(h||m){let p=t.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return i===null&&(i=new za(n)),p=h?i.fromEquirectangular(c,p):i.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let v=c.image;return h&&v&&v.height>0||m&&v&&(function(g){let f=0,b=6;for(let _=0;_<b;_++)g[_]!==void 0&&f++;return f===b})(v)?(i===null&&(i=new za(n)),p=h?i.fromEquirectangular(c):i.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",s),p.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let u=c.mapping;if(u===Fl||u===Ul){if(e.has(c))return r(e.get(c).texture,c.mapping);{let h=c.image;if(h&&h.height>0){let m=new to(h.height);return m.fromEquirectangularTexture(n,c),e.set(c,m),c.addEventListener("dispose",a),r(m.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}}}function Fx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&br("WebGLRenderer: "+i+" extension not supported."),r}}}function Ux(n,e,t,i){let r={},a=new WeakMap,s=new FinalizationRegistry(u=>delete r[u]);function o(u){l(u.target)}function l(u){u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id],s.unregister(u);let h=a.get(u);h&&(e.remove(h),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function c(u){let h=u.index,m=u.attributes.position,p=0;if(m===void 0)return;let d=h!==null?h.array.length:m.array.length/3-1,v=new(m.count>=65535?Ms:ys)(6*Math.ceil(d/3),1),g=v.array;if(h!==null){let b=h.array;p=h.version;for(let _=0,S=0;_<d;_+=3){let M=b[_+0],x=b[_+1],E=b[_+2];g[S++]=M,g[S++]=x,g[S++]=x,g[S++]=E,g[S++]=E,g[S++]=M}}else{p=m.version;for(let b=0,_=0;b<d;b+=3){let S=b+0,M=b+1,x=b+2;g[_++]=S,g[_++]=M,g[_++]=M,g[_++]=x,g[_++]=x,g[_++]=S}}v.version=p;let f=a.get(u);f&&e.remove(f),a.set(u,v)}return{get:function(u,h){return r[h.id]!==void 0||(h.addEventListener("dispose",o),r[h.id]=new WeakRef(h),s.register(h,h.id,h),t.memory.geometries++),h},update:function(u){let h=u.attributes;for(let m in h)e.update(h[m],n.ARRAY_BUFFER)},getWireframeAttribute:function(u){let h=a.get(u);if(h){let m=u.index;m!==null&&h.version<m.version&&c(u)}else c(u);return a.get(u)},dispose:function(){for(let u in r){let h=r[u].deref();h!==void 0&&l(h)}}}}function Ox(n,e,t){let i,r,a;this.setMode=function(s){i=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,o){n.drawElements(i,o,r,s*a),t.update(o,i,1)},this.renderInstances=function(s,o,l){l!==0&&(n.drawElementsInstanced(i,o,r,s*a,l),t.update(o,i,l))},this.renderMultiDraw=function(s,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,o,0,r,s,0,l);let c=0;for(let u=0;u<l;u++)c+=o[u];t.update(c,i,1)}}function zx(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:Ge("WebGLInfo: Unknown draw mode:",i)}}}}function Bx(n,e,t){let i=new WeakMap,r=new ht;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=c!==void 0?c.length:0,h=i.get(s);if(h===void 0||h.count!==u){h!==void 0&&h.texture.dispose();let m=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,d=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],f=s.morphAttributes.color||[],b=0;m===!0&&(b=1),p===!0&&(b=2),d===!0&&(b=3);let _=s.attributes.position.count*b,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*S*4*u),x=new _s(M,_,S,u);x.type=Ki,x.needsUpdate=!0;let E=4*b;for(let C=0;C<u;C++){let D=v[C],R=g[C],k=f[C],N=_*S*4*C;for(let G=0;G<D.count;G++){let J=G*E;m===!0&&(r.fromBufferAttribute(D,G),M[N+J+0]=r.x,M[N+J+1]=r.y,M[N+J+2]=r.z,M[N+J+3]=0),p===!0&&(r.fromBufferAttribute(R,G),M[N+J+4]=r.x,M[N+J+5]=r.y,M[N+J+6]=r.z,M[N+J+7]=0),d===!0&&(r.fromBufferAttribute(k,G),M[N+J+8]=r.x,M[N+J+9]=r.y,M[N+J+10]=r.z,M[N+J+11]=k.itemSize===4?r.w:1)}}h={count:u,texture:x,size:new ae(_,S)},i.set(s,h),s.addEventListener("dispose",function C(){x.dispose(),i.delete(s),s.removeEventListener("dispose",C)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let d=0;d<l.length;d++)m+=l[d];let p=s.morphTargetsRelative?1:1-m;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}}}function kx(n,e,t,i,r){let a=new WeakMap;function s(o){let l=o.target;l.removeEventListener("dispose",s),i.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,u=e.get(o,c);if(a.get(u)!==l&&(e.update(u),a.set(u,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),a.get(o)!==l&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),a.set(o,l))),o.isSkinnedMesh){let h=o.skeleton;a.get(h)!==l&&(h.update(),a.set(h,l))}return u},dispose:function(){a=new WeakMap}}}var Gx={[Pu]:"LINEAR_TONE_MAPPING",[Lu]:"REINHARD_TONE_MAPPING",[Iu]:"CINEON_TONE_MAPPING",[Du]:"ACES_FILMIC_TONE_MAPPING",[Fu]:"AGX_TONE_MAPPING",[Js]:"NEUTRAL_TONE_MAPPING",[Nu]:"CUSTOM_TONE_MAPPING"};function Vx(n,e,t,i,r,a){let s=new Ti(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new st;u.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let h=new xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ft(u,h),p=new Ar(-1,1,1,-1,0,1),d,v=null,g=null,f=!1,b=null,_=[],S=!1;this.setSize=function(M,x){s.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let E=0;E<_.length;E++){let C=_[E];C.setSize&&C.setSize(M,x)}},this.setEffects=function(M){_=M,S=_.length>0&&_[0].isRenderPass===!0;let x=s.width,E=s.height;_.length>0&&o===null&&(o=new Ti(x,E,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(x,E,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&_.some(D=>D.needsDepthTexture===!0);C!==(s.depthTexture!==null)&&(C===!0&&c===null&&(c=new In(x,E),a===!0&&(c.format=tr,c.type=Dr)),s.dispose(),s.depthTexture=C?c:null,s.resolveDepthBuffer=C,s.storeMultisampledDepthBuffer=C);for(let D=0;D<_.length;D++){let R=_[D];R.setSize&&R.setSize(x,E),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,x){if(f||M.toneMapping===un&&_.length===0)return!1;if(b=x,x!==null){let E=x.width,C=x.height;s.width===E&&s.height===C||this.setSize(E,C)}return S===!1&&M.setRenderTarget(s),d=M.toneMapping,M.toneMapping=un,!0},this.hasRenderPass=function(){return S},this.end=function(M,x){M.toneMapping=d,f=!0;let E=s,C=o;for(let D=0;D<_.length;D++){let R=_[D];R.enabled!==!1&&(R.render(M,C,E,x),R.needsSwap!==!1&&(E=C,C=C===o?l:o))}if(v!==M.outputColorSpace||g!==M.toneMapping){v=M.outputColorSpace,g=M.toneMapping,h.defines={},et.getTransfer(v)===gt&&(h.defines.SRGB_TRANSFER="");let D=Gx[g];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,M.setRenderTarget(b),M.render(m,p),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Rf=new zt,Cf=new In(1,1),Pf=new Ps(1),Lf=new _s,If=new Yo,Df=new Cs,cf=[],uf=[],hf=new Float32Array(16),df=new Float32Array(9),pf=new Float32Array(4);function Ba(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=cf[r];if(a===void 0&&(a=new Float32Array(r),cf[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $l(n,e){let t=uf[e];t===void 0&&(t=new Int32Array(e),uf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Hx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function Wx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function qx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function Xx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;pf.set(i),n.uniformMatrix2fv(this.addr,!1,pf),Gt(t,i)}}function Kx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;df.set(i),n.uniformMatrix3fv(this.addr,!1,df),Gt(t,i)}}function Jx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;hf.set(i),n.uniformMatrix4fv(this.addr,!1,hf),Gt(t,i)}}function Yx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $x(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function Zx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function Qx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function ey(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ty(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function iy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function ny(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function Zl(n){return n.version===0&&(n.compareFunction=Th,n.needsUpdate=!0),n}function ry(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),a=this.type===n.SAMPLER_2D_SHADOW?Zl(Cf):Rf,t.setTexture2D(e||a,r)}function ay(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||If,r)}function sy(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),a=this.type===n.SAMPLER_CUBE_SHADOW?Zl(Pf):Df,t.setTextureCube(e||a,r)}function oy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Lf,r)}function ly(n){switch(n){case 5126:return jx;case 35664:return Hx;case 35665:return Wx;case 35666:return qx;case 35674:return Xx;case 35675:return Kx;case 35676:return Jx;case 5124:case 35670:return Yx;case 35667:case 35671:return $x;case 35668:case 35672:return Zx;case 35669:case 35673:return Qx;case 5125:return ey;case 36294:return ty;case 36295:return iy;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return oy}}function cy(n,e){n.uniform1fv(this.addr,e)}function uy(n,e){let t=Ba(e,this.size,2);n.uniform2fv(this.addr,t)}function hy(n,e){let t=Ba(e,this.size,3);n.uniform3fv(this.addr,t)}function dy(n,e){let t=Ba(e,this.size,4);n.uniform4fv(this.addr,t)}function py(n,e){let t=Ba(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function my(n,e){let t=Ba(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fy(n,e){let t=Ba(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function gy(n,e){n.uniform1iv(this.addr,e)}function vy(n,e){n.uniform2iv(this.addr,e)}function by(n,e){n.uniform3iv(this.addr,e)}function _y(n,e){n.uniform4iv(this.addr,e)}function xy(n,e){n.uniform1uiv(this.addr,e)}function yy(n,e){n.uniform2uiv(this.addr,e)}function My(n,e){n.uniform3uiv(this.addr,e)}function Sy(n,e){n.uniform4uiv(this.addr,e)}function Ty(n,e,t){let i=this.cache,r=e.length,a=$l(t,r),s;kt(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a)),s=this.type===n.SAMPLER_2D_SHADOW?Zl(Cf):Rf;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function Ey(n,e,t){let i=this.cache,r=e.length,a=$l(t,r);kt(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||If,a[s])}function wy(n,e,t){let i=this.cache,r=e.length,a=$l(t,r),s;kt(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a)),s=this.type===n.SAMPLER_CUBE_SHADOW?Zl(Pf):Df;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function Ay(n,e,t){let i=this.cache,r=e.length,a=$l(t,r);kt(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Lf,a[s])}function Ry(n){switch(n){case 5126:return cy;case 35664:return uy;case 35665:return hy;case 35666:return dy;case 35674:return py;case 35675:return my;case 35676:return fy;case 5124:case 35670:return gy;case 35667:case 35671:return vy;case 35668:case 35672:return by;case 35669:case 35673:return _y;case 5125:return xy;case 36294:return yy;case 36295:return My;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ay}}var Vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ly(t.type)}},jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ry(t.type)}},Hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},kh=/(\w+)(\])?(\[|\.)?/g;function mf(n,e){n.seq.push(e),n.map[e.id]=e}function Cy(n,e,t){let i=n.name,r=i.length;for(kh.lastIndex=0;;){let a=kh.exec(i),s=kh.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){mf(t,c===void 0?new Vh(o,n,e):new jh(o,n,e));break}{let u=t.map[o];u===void 0&&(u=new Hh(o),mf(t,u)),t=u}}}var Oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s);Cy(o,e.getUniformLocation(t,o.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function ff(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Py=0;function Ly(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var gf=new Ve;function Iy(n){et._getMatrix(gf,et.workingColorSpace,n);let e=`mat3( ${gf.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case yh:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ly(n.getShaderSource(e),s)}return r}function Dy(n,e){let t=Iy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ny={[Pu]:"Linear",[Lu]:"Reinhard",[Iu]:"Cineon",[Du]:"ACESFilmic",[Fu]:"AgX",[Js]:"Neutral",[Nu]:"Custom"};function Fy(n,e){let t=Ny[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new A;function Uy(){return et.getLuminanceCoefficients(Jl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Jl.x.toFixed(4)}, ${Jl.y.toFixed(4)}, ${Jl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Oy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function zy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function By(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function eo(n){return n!==""}function bf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _f(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(n){return n.replace(ky,Gy)}function Gy(n,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wh(t)}var Vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xf(n){return n.replace(Vy,jy)}function jy(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function yf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Hy={[Pr]:"SHADOWMAP_TYPE_PCF",[Pa]:"SHADOWMAP_TYPE_VSM"};function Wy(n){return Hy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qy={[Ia]:"ENVMAP_MODE_REFRACTION"};function Xy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":qy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ky={[Lm]:"ENVMAP_BLENDING_MULTIPLY",[Im]:"ENVMAP_BLENDING_MIX",[Dm]:"ENVMAP_BLENDING_ADD"};function Jy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ky[n.combine]||"ENVMAP_BLENDING_NONE"}function Yy(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=Wy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Xy(t),h=Jy(t),m=Oy(t),p=zy(a),d=r.createProgram(),v,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(eo).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(eo).join(`
`),g.length>0&&(g+=`
`)):(v=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),g=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==un?"#define TONE_MAPPING":"",t.toneMapping!==un?Ze.tonemapping_pars_fragment:"",t.toneMapping!==un?Fy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Dy("linearToOutputTexel",t.outputColorSpace),Uy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(eo).join(`
`)),s=Wh(s),s=bf(s,t),s=_f(s,t),o=Wh(o),o=bf(o,t),o=_f(o,t),s=xf(s),o=xf(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=f+v+s,_=f+g+o,S=ff(r,r.VERTEX_SHADER,b),M=ff(r,r.FRAGMENT_SHADER,_);function x(R){if(n.debug.checkShaderErrors){let k=r.getProgramInfoLog(d)||"",N=r.getShaderInfoLog(S)||"",G=r.getShaderInfoLog(M)||"",J=k.trim(),ie=N.trim(),K=G.trim(),U=!0,H=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,d,S,M);else{let se=vf(r,S,"vertex"),ve=vf(r,M,"fragment");Ge("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+J+`
`+se+`
`+ve)}else J!==""?Le("WebGLProgram: Program Info Log:",J):ie!==""&&K!==""||(H=!1);H&&(R.diagnostics={runnable:U,programLog:J,vertexShader:{log:ie,prefix:v},fragmentShader:{log:K,prefix:g}})}r.deleteShader(S),r.deleteShader(M),E=new Oa(r,d),C=By(r,d)}let E,C;r.attachShader(d,S),r.attachShader(d,M),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return E===void 0&&x(this),E},this.getAttributes=function(){return C===void 0&&x(this),C};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(d,37297)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Py++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=M,this}var $y=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Xh(e),t.set(e,i)),i}},Xh=class{constructor(e){this.id=$y++,this.code=e,this.usedTimes=0}};function Zy(n){return n===Nr||n===jl||n===Hl}function Qy(n,e,t,i,r,a){let s=new xs,o=new qh,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,v,g,f,b,_){let S=f.fog,M=b.geometry,x=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?f.environment:null,E=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,C=e.get(d.envMap||x,E),D=m[d.type],R=i.precision;d.precision!==null&&(R=i.getMaxPrecision(d.precision),R!==d.precision&&Le("WebGLProgram.getParameters:",d.precision,"not supported, using",R,"instead."));let k=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,N=k!==void 0?k.length:0,G,J,ie,K,U=0;if(M.morphAttributes.position!==void 0&&(U=1),M.morphAttributes.normal!==void 0&&(U=2),M.morphAttributes.color!==void 0&&(U=3),D){let ke=mn[D];G=ke.vertexShader,J=ke.fragmentShader}else{G=d.vertexShader,J=d.fragmentShader;let ke=o.getVertexShaderStage(d),Tt=o.getFragmentShaderStage(d);o.update(d,ke,Tt),ie=ke.id,K=Tt.id}let H=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),ve=b.isInstancedMesh===!0,Ae=b.isBatchedMesh===!0,$=!!d.map,ce=!!d.matcap,me=!!C,he=me&&C.isPMREMTexture===!0,Ee=!!d.aoMap,de=!!d.lightMap,Se=!!d.bumpMap&&d.wireframe===!1,Oe=!!d.normalMap,Ie=!!d.displacementMap,te=!!d.emissiveMap,le=!!d.metalnessMap,P=!!d.roughnessMap,X=d.anisotropy>0,T=d.clearcoat>0,y=d.diffuseRoughness>0,L=d.dispersion>0,B=d.retroreflectivity>0,O=d.iridescence>0,W=d.sheen>0,Z=d.transmission>0,I=X&&!!d.anisotropyMap,Q=T&&!!d.clearcoatMap,pe=T&&!!d.clearcoatNormalMap,fe=T&&!!d.clearcoatRoughnessMap,re=y&&!!d.diffuseRoughnessMap,Be=O&&!!d.iridescenceMap,xe=O&&!!d.iridescenceThicknessMap,ye=W&&!!d.sheenColorMap,ot=W&&!!d.sheenRoughnessMap,it=!!d.specularMap,be=!!d.specularColorMap,De=!!d.specularIntensityMap,Ke=Z&&!!d.transmissionMap,bt=Z&&!!d.thicknessMap,dt=!!d.gradientMap,V=!!d.alphaMap,ne=d.alphaTest>0,j=!!d.alphaHash,oe=!!d.extensions,ue=un;d.toneMapped&&(H!==null&&H.isXRRenderTarget!==!0||(ue=n.toneMapping));let we=he?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,Pe={shaderID:D,shaderType:d.type,shaderName:d.name,vertexShader:G,fragmentShader:J,defines:d.defines,customVertexShaderID:ie,customFragmentShaderID:K,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:R,batching:Ae,batchingColor:Ae&&b._colorsTexture!==null,instancing:ve,instancingColor:ve&&b.instanceColor!==null,instancingMorph:ve&&b.morphTexture!==null,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:$,matcap:ce,envMap:me,envMapMode:me&&C.mapping,envMapPMREM:he,envMapMaxLod:he?we.length-1:null,envMapSize:he?we[0].width:null,aoMap:Ee,lightMap:de,bumpMap:Se,normalMap:Oe,displacementMap:Ie,emissiveMap:te,normalMapObjectSpace:Oe&&d.normalMapType===Gm,normalMapTangentSpace:Oe&&d.normalMapType===xh,packedNormalMap:Oe&&d.normalMapType===xh&&Zy(d.normalMap.format),metalnessMap:le,roughnessMap:P,anisotropy:X,anisotropyMap:I,clearcoat:T,clearcoatMap:Q,clearcoatNormalMap:pe,clearcoatRoughnessMap:fe,diffuseRoughness:y,diffuseRoughnessMap:re,dispersion:L,retroreflection:B,iridescence:O,iridescenceMap:Be,iridescenceThicknessMap:xe,sheen:W,sheenColorMap:ye,sheenRoughnessMap:ot,specularMap:it,specularColorMap:be,specularIntensityMap:De,transmission:Z,transmissionMap:Ke,thicknessMap:bt,gradientMap:dt,opaque:d.transparent===!1&&d.blending===qs&&d.alphaToCoverage===!1,alphaMap:V,alphaTest:ne,alphaHash:j,combine:d.combine,mapUv:$&&p(d.map.channel),aoMapUv:Ee&&p(d.aoMap.channel),lightMapUv:de&&p(d.lightMap.channel),bumpMapUv:Se&&p(d.bumpMap.channel),normalMapUv:Oe&&p(d.normalMap.channel),displacementMapUv:Ie&&p(d.displacementMap.channel),emissiveMapUv:te&&p(d.emissiveMap.channel),metalnessMapUv:le&&p(d.metalnessMap.channel),roughnessMapUv:P&&p(d.roughnessMap.channel),anisotropyMapUv:I&&p(d.anisotropyMap.channel),clearcoatMapUv:Q&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:Be&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(d.sheenRoughnessMap.channel),specularMapUv:it&&p(d.specularMap.channel),specularColorMapUv:be&&p(d.specularColorMap.channel),specularIntensityMapUv:De&&p(d.specularIntensityMap.channel),transmissionMapUv:Ke&&p(d.transmissionMap.channel),thicknessMapUv:bt&&p(d.thicknessMap.channel),alphaMapUv:V&&p(d.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(Oe||X),vertexNormals:!!M.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!M.attributes.uv&&($||V),fog:!!S,useFog:d.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||M.attributes.normal===void 0&&Oe===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:U,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:_.filter(ke=>ke.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&g.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:$&&d.map.isVideoTexture===!0&&et.getTransfer(d.map.colorSpace)===gt,decodeVideoTextureEmissive:te&&d.emissiveMap.isVideoTexture===!0&&et.getTransfer(d.emissiveMap.colorSpace)===gt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Pt,flipSided:d.side===Ft,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:oe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&d.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe},getProgramCacheKey:function(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let g in d.defines)v.push(g),v.push(d.defines[g]);return d.isRawShaderMaterial===!1&&((function(g,f){g.push(f.precision),g.push(f.outputColorSpace),g.push(f.envMapMode),g.push(f.envMapPMREM),g.push(f.envMapMaxLod),g.push(f.envMapSize),g.push(f.mapUv),g.push(f.alphaMapUv),g.push(f.lightMapUv),g.push(f.aoMapUv),g.push(f.bumpMapUv),g.push(f.normalMapUv),g.push(f.displacementMapUv),g.push(f.emissiveMapUv),g.push(f.metalnessMapUv),g.push(f.roughnessMapUv),g.push(f.anisotropyMapUv),g.push(f.clearcoatMapUv),g.push(f.clearcoatNormalMapUv),g.push(f.clearcoatRoughnessMapUv),g.push(f.diffuseRoughnessMapUv),g.push(f.iridescenceMapUv),g.push(f.iridescenceThicknessMapUv),g.push(f.sheenColorMapUv),g.push(f.sheenRoughnessMapUv),g.push(f.specularMapUv),g.push(f.specularColorMapUv),g.push(f.specularIntensityMapUv),g.push(f.transmissionMapUv),g.push(f.thicknessMapUv),g.push(f.combine),g.push(f.fogExp2),g.push(f.sizeAttenuation),g.push(f.morphTargetsCount),g.push(f.numSunLights),g.push(f.numDirLights),g.push(f.numPointLights),g.push(f.numSpotLights),g.push(f.numSpotLightMaps),g.push(f.numHemiLights),g.push(f.numRectAreaLights),g.push(f.numSunLightShadows),g.push(f.numDirLightShadows),g.push(f.numPointLightShadows),g.push(f.numSpotLightShadows),g.push(f.numSpotLightShadowsWithMaps),g.push(f.numLightProbes),g.push(f.numLightProbeGrids),g.push(f.shadowMapType),g.push(f.toneMapping),g.push(f.numClippingPlanes),g.push(f.numClipIntersection),g.push(f.depthPacking)})(v,d),(function(g,f){s.disableAll(),f.instancing&&s.enable(0),f.instancingColor&&s.enable(1),f.instancingMorph&&s.enable(2),f.matcap&&s.enable(3),f.envMap&&s.enable(4),f.normalMapObjectSpace&&s.enable(5),f.normalMapTangentSpace&&s.enable(6),f.clearcoat&&s.enable(7),f.iridescence&&s.enable(8),f.alphaTest&&s.enable(9),f.vertexColors&&s.enable(10),f.vertexAlphas&&s.enable(11),f.vertexUv1s&&s.enable(12),f.vertexUv2s&&s.enable(13),f.vertexUv3s&&s.enable(14),f.vertexTangents&&s.enable(15),f.anisotropy&&s.enable(16),f.alphaHash&&s.enable(17),f.batching&&s.enable(18),f.dispersion&&s.enable(19),f.retroreflection&&s.enable(24),f.diffuseRoughness&&s.enable(25),f.batchingColor&&s.enable(20),f.gradientMap&&s.enable(21),f.packedNormalMap&&s.enable(22),f.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),f.fog&&s.enable(0),f.useFog&&s.enable(1),f.flatShading&&s.enable(2),f.logarithmicDepthBuffer&&s.enable(3),f.reversedDepthBuffer&&s.enable(4),f.skinning&&s.enable(5),f.morphTargets&&s.enable(6),f.morphNormals&&s.enable(7),f.morphColors&&s.enable(8),f.premultipliedAlpha&&s.enable(9),f.shadowMapEnabled&&s.enable(10),f.doubleSided&&s.enable(11),f.flipSided&&s.enable(12),f.useDepthPacking&&s.enable(13),f.dithering&&s.enable(14),f.transmission&&s.enable(15),f.sheen&&s.enable(16),f.opaque&&s.enable(17),f.pointsUvs&&s.enable(18),f.decodeVideoTexture&&s.enable(19),f.decodeVideoTextureEmissive&&s.enable(20),f.alphaToCoverage&&s.enable(21),f.numLightProbeGrids>0&&s.enable(22),f.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(v,d),v.push(n.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()},getUniforms:function(d){let v=m[d.type],g;if(v){let f=mn[v];g=nf.clone(f.uniforms)}else g=d.uniforms;return g},acquireProgram:function(d,v){let g=u.get(v);return g!==void 0?++g.usedTimes:(g=new Yy(n,v,d,r),c.push(g),u.set(v,g)),g},releaseProgram:function(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:c,dispose:function(){o.dispose()}}}function e1(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function t1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Mf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sf(){let n=[],e=0,t=[],i=[],r=[];function a(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function s(o,l,c,u,h,m){let p=n[e];return p===void 0?(p={id:o.id,object:o,geometry:l,material:c,materialVariant:a(o),groupOrder:u,renderOrder:o.renderOrder,z:h,group:m},n[e]=p):(p.id=o.id,p.object=o,p.geometry=l,p.material=c,p.materialVariant=a(o),p.groupOrder=u,p.renderOrder=o.renderOrder,p.z=h,p.group=m),e++,p}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(o,l,c,u,h,m,p){p.reversedDepth===!0&&(h=-h);let d=s(o,l,c,u,h,m);c.transmission>0?i.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(o,l,c,u,h,m){let p=s(o,l,c,u,h,m);c.transmission>0?i.unshift(p):c.transparent===!0?r.unshift(p):t.unshift(p)},finish:function(){for(let o=e,l=n.length;o<l;o++){let c=n[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||t1),i.length>1&&i.sort(l||Mf),r.length>1&&r.sort(l||Mf)}}}function i1(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Sf,n.set(e,[r])):t>=i.length?(r=new Sf,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function n1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new Fe};break;case"SpotLight":t={position:new A,direction:new A,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new A,halfWidth:new A,halfHeight:new A}}return n[e.id]=t,t}}}function r1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3}}return n[e.id]=t,t}}}var a1=0;function s1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function o1(n){let e=new n1,t=r1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new A);let r=new A,a=new Ne,s=new Ne;return{setup:function(o){let l=0,c=0,u=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let h=0,m=0,p=0,d=0,v=0,g=0,f=0,b=0,_=0,S=0,M=0,x=0,E=0,C=0;o.sort(s1);for(let R=0,k=o.length;R<k;R++){let N=o[R],G=N.color,J=N.intensity,ie=N.distance,K=null;if(N.shadow&&N.shadow.map&&(K=N.shadow.map.texture.format===Nr?N.shadow.map.texture:N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)l+=G.r*J,c+=G.g*J,u+=G.b*J;else if(N.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(N.sh.coefficients[U],J);C++}else if(N.isSunLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,se=t.get(N);se.shadowIntensity=H.intensity,se.shadowBias=H.bias,se.shadowNormalBias=H.normalBias,se.shadowRadius=H.radius,se.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=se,i.sunShadowMap[m]=K;let ve=H.getViewportCount();for(let Ae=0;Ae<ve;Ae++)i.sunShadowMatrix[p+Ae]=H.getMatrix(Ae),i.sunShadowCascade[p+Ae]=H._cascadeData[Ae];p+=ve,m++}i.sun[h]=U,h++}else if(N.isDirectionalLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,se=t.get(N);se.shadowIntensity=H.intensity,se.shadowBias=H.bias,se.shadowNormalBias=H.normalBias,se.shadowRadius=H.radius,se.shadowMapSize=H.mapSize,i.directionalShadow[d]=se,i.directionalShadowMap[d]=K,i.directionalShadowMatrix[d]=N.shadow.matrix,_++}i.directional[d]=U,d++}else if(N.isSpotLight){let U=e.get(N);U.position.setFromMatrixPosition(N.matrixWorld),U.color.copy(G).multiplyScalar(J),U.distance=ie,U.coneCos=Math.cos(N.angle),U.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),U.decay=N.decay,i.spot[g]=U;let H=N.shadow;if(N.map&&(i.spotLightMap[x]=N.map,x++,H.updateMatrices(N),N.castShadow&&E++),i.spotLightMatrix[g]=H.matrix,N.castShadow){let se=t.get(N);se.shadowIntensity=H.intensity,se.shadowBias=H.bias,se.shadowNormalBias=H.normalBias,se.shadowRadius=H.radius,se.shadowMapSize=H.mapSize,i.spotShadow[g]=se,i.spotShadowMap[g]=K,M++}g++}else if(N.isRectAreaLight){let U=e.get(N);U.color.copy(G).multiplyScalar(J),U.halfWidth.set(.5*N.width,0,0),U.halfHeight.set(0,.5*N.height,0),i.rectArea[f]=U,f++}else if(N.isPointLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),U.distance=N.distance,U.decay=N.decay,N.castShadow){let H=N.shadow,se=t.get(N);se.shadowIntensity=H.intensity,se.shadowBias=H.bias,se.shadowNormalBias=H.normalBias,se.shadowRadius=H.radius,se.shadowMapSize=H.mapSize,se.shadowCameraNear=H.camera.near,se.shadowCameraFar=H.camera.far,i.pointShadow[v]=se,i.pointShadowMap[v]=K,i.pointShadowMatrix[v]=N.shadow.matrix,S++}i.point[v]=U,v++}else if(N.isHemisphereLight){let U=e.get(N);U.skyColor.copy(N.color).multiplyScalar(J),U.groundColor.copy(N.groundColor).multiplyScalar(J),i.hemi[b]=U,b++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=u;let D=i.hash;D.sunLength===h&&D.directionalLength===d&&D.pointLength===v&&D.spotLength===g&&D.rectAreaLength===f&&D.hemiLength===b&&D.numSunShadows===m&&D.numDirectionalShadows===_&&D.numPointShadows===S&&D.numSpotShadows===M&&D.numSpotMaps===x&&D.numLightProbes===C||(i.sun.length=h,i.directional.length=d,i.spot.length=g,i.rectArea.length=f,i.point.length=v,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=p,i.sunShadowCascade.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+x-E,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,D.sunLength=h,D.directionalLength=d,D.pointLength=v,D.spotLength=g,D.rectAreaLength=f,D.hemiLength=b,D.numSunShadows=m,D.numDirectionalShadows=_,D.numPointShadows=S,D.numSpotShadows=M,D.numSpotMaps=x,D.numLightProbes=C,i.version=a1++)},setupView:function(o,l){let c=0,u=0,h=0,m=0,p=0,d=0,v=l.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let b=o[g];if(b.isSunLight){let _=i.sun[c];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(v),c++}else if(b.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(v),u++}else if(b.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(v),m++}else if(b.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(v),s.identity(),a.copy(b.matrixWorld),a.premultiply(v),s.extractRotation(a),_.halfWidth.set(.5*b.width,0,0),_.halfHeight.set(0,.5*b.height,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),p++}else if(b.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(v),h++}else if(b.isHemisphereLight){let _=i.hemi[d];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(v),d++}}},state:i}}function Tf(n){let e=new o1(n),t=[],i=[],r=[],a={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,i.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){i.push(s)}}}function l1(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new Tf(n),e.set(t,[a])):i>=r.length?(a=new Tf(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}var c1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u1=`uniform sampler2D shadow_pass;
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
}`,h1=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],d1=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Ef=new Ne,Qs=new A,Gh=new A;function p1(n,e,t){let i=new Ln,r=new ae,a=new ae,s=new ht,o=new yl,l=new Ml,c={},u=t.maxTextureSize,h={[cn]:Ft,[Ft]:cn,[Pt]:Pt},m=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:c1,fragmentShader:u1}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let d=new st;d.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ft(d,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let f=this.type;function b(x,E){let C=e.update(v);m.defines.VSM_SAMPLES!==x.blurSamples&&(m.defines.VSM_SAMPLES=x.blurSamples,p.defines.VSM_SAMPLES=x.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),x.mapPass===null?x.mapPass=new Ti(r.x,r.y,{format:Nr,type:hn}):x.mapPass.width===x.map.width&&x.mapPass.height===x.map.height||x.mapPass.setSize(x.map.width,x.map.height),m.uniforms.shadow_pass.value=x.map.depthTexture,m.uniforms.resolution.value.set(x.map.width,x.map.height),m.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(E,null,C,m,v,null),p.uniforms.shadow_pass.value=x.mapPass.texture,p.uniforms.resolution.value.set(x.map.width,x.map.height),p.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(E,null,C,p,v,null)}function _(x,E,C,D){let R=null,k=C.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(k!==void 0)R=k;else if(R=C.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let N=R.uuid,G=E.uuid,J=c[N];J===void 0&&(J={},c[N]=J);let ie=J[G];ie===void 0&&(ie=R.clone(),J[G]=ie,E.addEventListener("dispose",M)),R=ie}return R.visible=E.visible,R.wireframe=E.wireframe,R.side=D===Pa?E.shadowSide!==null?E.shadowSide:E.side:E.shadowSide!==null?E.shadowSide:h[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,C.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(n.properties.get(R).light=C),R}function S(x,E,C,D,R,k){if(x.visible===!1)return;if(x.layers.test(R)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&k===Pa)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,x.matrixWorld);let G=e.update(x),J=x.material;if(Array.isArray(J)){let ie=G.groups;for(let K=0,U=ie.length;K<U;K++){let H=ie[K],se=J[H.materialIndex];if(se&&se.visible){let ve=_(x,se,D,k);x.onBeforeShadow(n,x,E,C,G,ve,H),n.renderBufferDirect(C,null,G,ve,x,H),x.onAfterShadow(n,x,E,C,G,ve,H)}}}else if(J.visible){let ie=_(x,J,D,k);x.onBeforeShadow(n,x,E,C,G,ie,null),n.renderBufferDirect(C,null,G,ie,x,null),x.onAfterShadow(n,x,E,C,G,ie,null)}}let N=x.children;for(let G=0,J=N.length;G<J;G++)S(N[G],E,C,D,R,k)}function M(x){x.target.removeEventListener("dispose",M);for(let E in c){let C=c[E],D=x.target.uuid;D in C&&(C[D].dispose(),delete C[D])}}this.render=function(x,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;this.type===mm&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Lr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=f!==this.type;G&&E.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(ie=>ie.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,ie=x.length;J<ie;J++){let K=x[J],U=K.shadow;if(U===void 0){Le("WebGLShadowMap:",K,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let H=U.getFrameExtents();r.multiply(H),a.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/H.x),r.x=a.x*H.x,U.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/H.y),r.y=a.y*H.y,U.mapSize.y=a.y));let se=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=se,U.map===null||G===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Pa){if(K.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ti(r.x,r.y,{format:Nr,type:hn,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),U.map.texture.name=K.name+".shadowMap",U.map.depthTexture=new In(r.x,r.y,Ki),U.map.depthTexture.name=K.name+".shadowMapDepth",U.map.depthTexture.format=Fa,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=qi,U.map.depthTexture.magFilter=qi}else K.isPointLight?(U.map=new to(r.x),U.map.depthTexture=new Ps(r.x,er)):(U.map=new Ti(r.x,r.y),U.map.depthTexture=new In(r.x,r.y,er)),U.map.depthTexture.name=K.name+".shadowMap",U.map.depthTexture.format=Fa,this.type===Pr?(U.map.depthTexture.compareFunction=se?Sh:Mh,U.map.depthTexture.minFilter=Bt,U.map.depthTexture.magFilter=Bt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=qi,U.map.depthTexture.magFilter=qi);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget===!0||U.map.width===r.x&&U.map.height===r.y||U.map.setSize(r.x,r.y);let ve=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();K.isPointLight!==!0&&U.updateMatrices(K,C);let Ae=4294967294&U.camera.layers.mask?U.camera.layers:C.layers;for(let $=0;$<ve;$++){let ce=U.getCamera($);if(K.isPointLight){let me=U.camera,he=U.matrix,Ee=K.distance||me.far;Ee!==me.far&&(me.far=Ee,me.updateProjectionMatrix()),Qs.setFromMatrixPosition(K.matrixWorld),me.position.copy(Qs),Gh.copy(me.position),Gh.add(h1[$]),me.up.copy(d1[$]),me.lookAt(Gh),me.updateMatrixWorld(),he.makeTranslation(-Qs.x,-Qs.y,-Qs.z),Ef.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Ef,me.coordinateSystem,me.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,$),n.clear();else{$===0&&(n.setRenderTarget(U.map),n.clear());let me=U.getViewport($);s.set(a.x*me.x,a.y*me.y,a.x*me.z,a.y*me.w),N.viewport(s)}i=U.getFrustum($),S(E,C,ce,K,Ae,this.type)}U.isPointLightShadow!==!0&&this.type===Pa&&b(U,C),U.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(D,R,k)}}function m1(n,e){let t=new function(){let P=!1,X=new ht,T=null,y=new ht(0,0,0,0);return{setMask:function(L){T===L||P||(n.colorMask(L,L,L,L),T=L)},setLocked:function(L){P=L},setClear:function(L,B,O,W,Z){Z===!0&&(L*=W,B*=W,O*=W),X.set(L,B,O,W),y.equals(X)===!1&&(n.clearColor(L,B,O,W),y.copy(X))},reset:function(){P=!1,T=null,y.set(-1,0,0,0)}}},i=new function(){let P=!1,X=!1,T=null,y=null,L=null;return{setReversed:function(B){if(X!==B){let O=e.get("EXT_clip_control");B?O.clipControlEXT(O.LOWER_LEFT_EXT,O.ZERO_TO_ONE_EXT):O.clipControlEXT(O.LOWER_LEFT_EXT,O.NEGATIVE_ONE_TO_ONE_EXT),X=B;let W=L;L=null,this.setClear(W)}},getReversed:function(){return X},setTest:function(B){B?he(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(B){T===B||P||(n.depthMask(B),T=B)},setFunc:function(B){if(X&&(B=Ym[B]),y!==B){switch(B){case Su:n.depthFunc(n.NEVER);break;case Tu:n.depthFunc(n.ALWAYS);break;case Eu:n.depthFunc(n.LESS);break;case Nl:n.depthFunc(n.LEQUAL);break;case wu:n.depthFunc(n.EQUAL);break;case Au:n.depthFunc(n.GEQUAL);break;case Ru:n.depthFunc(n.GREATER);break;case Cu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}y=B}},setLocked:function(B){P=B},setClear:function(B){L!==B&&(L=B,X&&(B=1-B),n.clearDepth(B))},reset:function(){P=!1,T=null,y=null,L=null,X=!1}}},r=new function(){let P=!1,X=null,T=null,y=null,L=null,B=null,O=null,W=null,Z=null;return{setTest:function(I){P||(I?he(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(I){X===I||P||(n.stencilMask(I),X=I)},setFunc:function(I,Q,pe){T===I&&y===Q&&L===pe||(n.stencilFunc(I,Q,pe),T=I,y=Q,L=pe)},setOp:function(I,Q,pe){B===I&&O===Q&&W===pe||(n.stencilOp(I,Q,pe),B=I,O=Q,W=pe)},setLocked:function(I){P=I},setClear:function(I){Z!==I&&(n.clearStencil(I),Z=I)},reset:function(){P=!1,X=null,T=null,y=null,L=null,B=null,O=null,W=null,Z=null}}},a={},s=new WeakMap,o={},l={},c={},u=new WeakMap,h=[],m=null,p=!1,d=null,v=null,g=null,f=null,b=null,_=null,S=null,M=new Fe(0,0,0),x=0,E=!1,C=null,D=null,R=null,k=null,N=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ie=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(K)[1]),J=ie>=1):K.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),J=ie>=2);let U=null,H={},se=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),Ae=new ht().fromArray(se),$=new ht().fromArray(ve);function ce(P,X,T,y){let L=new Uint8Array(4),B=n.createTexture();n.bindTexture(P,B),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let O=0;O<T;O++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,y,0,n.RGBA,n.UNSIGNED_BYTE,L):n.texImage2D(X+O,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,L);return B}let me={};function he(P){o[P]!==!0&&(n.enable(P),o[P]=!0)}function Ee(P){o[P]!==!1&&(n.disable(P),o[P]=!1)}me[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),he(n.DEPTH_TEST),i.setFunc(Nl),Ie(!1),te(_u),he(n.CULL_FACE),Oe(Lr);let de={[La]:n.FUNC_ADD,[fm]:n.FUNC_SUBTRACT,[gm]:n.FUNC_REVERSE_SUBTRACT};de[vm]=n.MIN,de[bm]=n.MAX;let Se={[Il]:n.ZERO,[Ks]:n.ONE,[_m]:n.SRC_COLOR,[ym]:n.SRC_ALPHA,[wm]:n.SRC_ALPHA_SATURATE,[Dl]:n.DST_COLOR,[Sm]:n.DST_ALPHA,[xm]:n.ONE_MINUS_SRC_COLOR,[Mm]:n.ONE_MINUS_SRC_ALPHA,[Em]:n.ONE_MINUS_DST_COLOR,[Tm]:n.ONE_MINUS_DST_ALPHA,[Am]:n.CONSTANT_COLOR,[Rm]:n.ONE_MINUS_CONSTANT_COLOR,[Cm]:n.CONSTANT_ALPHA,[Pm]:n.ONE_MINUS_CONSTANT_ALPHA};function Oe(P,X,T,y,L,B,O,W,Z,I){if(P!==Lr){if(p===!1&&(he(n.BLEND),p=!0),P===Xs)L=L||X,B=B||T,O=O||y,X===v&&L===b||(n.blendEquationSeparate(de[X],de[L]),v=X,b=L),T===g&&y===f&&B===_&&O===S||(n.blendFuncSeparate(Se[T],Se[y],Se[B],Se[O]),g=T,f=y,_=B,S=O),W.equals(M)!==!1&&Z===x||(n.blendColor(W.r,W.g,W.b,Z),M.copy(W),x=Z),d=P,E=!1;else if(P!==d||I!==E){if(v===La&&b===La||(n.blendEquation(n.FUNC_ADD),v=La,b=La),I)switch(P){case qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xu:n.blendFunc(n.ONE,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ge("WebGLState: Invalid blending: ",P)}else switch(P){case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yu:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",P)}g=null,f=null,_=null,S=null,M.set(0,0,0),x=0,d=P,E=I}}else p===!0&&(Ee(n.BLEND),p=!1)}function Ie(P){C!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),C=P)}function te(P){P!==dm?(he(n.CULL_FACE),P!==D&&(P===_u?n.cullFace(n.BACK):P===pm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),D=P}function le(P,X,T){P?(he(n.POLYGON_OFFSET_FILL),k===X&&N===T||(k=X,N=T,i.getReversed()&&(X=-X,T=-T),n.polygonOffset(X,T))):Ee(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:he,disable:Ee,bindFramebuffer:function(P,X){return c[P]!==X&&(n.bindFramebuffer(P,X),c[P]=X,P===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=X),P===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=X),!0)},drawBuffers:function(P,X){let T=h,y=!1;if(P){T=u.get(X),T===void 0&&(T=[],u.set(X,T));let L=P.textures;if(T.length!==L.length||T[0]!==n.COLOR_ATTACHMENT0){for(let B=0,O=L.length;B<O;B++)T[B]=n.COLOR_ATTACHMENT0+B;T.length=L.length,y=!0}}else T[0]!==n.BACK&&(T[0]=n.BACK,y=!0);y&&n.drawBuffers(T)},useProgram:function(P){return m!==P&&(n.useProgram(P),m=P,!0)},setBlending:Oe,setMaterial:function(P,X){P.side===Pt?Ee(n.CULL_FACE):he(n.CULL_FACE);let T=P.side===Ft;X&&(T=!T),Ie(T),P.blending===qs&&P.transparent===!1?Oe(Lr):Oe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),i.setFunc(P.depthFunc),i.setTest(P.depthTest),i.setMask(P.depthWrite),t.setMask(P.colorWrite);let y=P.stencilWrite;r.setTest(y),y&&(r.setMask(P.stencilWriteMask),r.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),r.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),le(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Ie,setCullFace:te,setLineWidth:function(P){P!==R&&(J&&n.lineWidth(P),R=P)},setPolygonOffset:le,setScissorTest:function(P){P?he(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)},activeTexture:function(P){P===void 0&&(P=n.TEXTURE0+G-1),U!==P&&(n.activeTexture(P),U=P)},bindTexture:function(P,X,T){T===void 0&&(T=U===null?n.TEXTURE0+G-1:U);let y=H[T];y===void 0&&(y={type:void 0,texture:void 0},H[T]=y),y.type===P&&y.texture===X||(U!==T&&(n.activeTexture(T),U=T),n.bindTexture(P,X||me[P]),y.type=P,y.texture=X)},unbindTexture:function(){let P=H[U];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}},compressedTexImage3D:function(){try{n.compressedTexImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}},texImage2D:function(){try{n.texImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}},texImage3D:function(){try{n.texImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}},pixelStorei:function(P,X){l[P]!==X&&(n.pixelStorei(P,X),l[P]=X)},getParameter:function(P){return l[P]!==void 0?l[P]:n.getParameter(P)},updateUBOMapping:function(P,X){let T=s.get(X);T===void 0&&(T=new WeakMap,s.set(X,T));let y=T.get(P);y===void 0&&(y=n.getUniformBlockIndex(X,P.name),n.uniformBlockBinding(X,y,y),T.set(P,y))},uniformBlockBinding:function(P,X,T){let y=s.get(X).get(P);a[y]!==T&&(n.bindBufferBase(n.UNIFORM_BUFFER,y,T),a[y]=T)},texStorage2D:function(){try{n.texStorage2D(...arguments)}catch(P){Ge("WebGLState:",P)}},texStorage3D:function(){try{n.texStorage3D(...arguments)}catch(P){Ge("WebGLState:",P)}},texSubImage2D:function(){try{n.texSubImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}},texSubImage3D:function(){try{n.texSubImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}},scissor:function(P){Ae.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Ae.copy(P))},viewport:function(P){$.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),$.copy(P))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),o={},l={},U=null,H={},c={},a={},u=new WeakMap,h=[],m=null,p=!1,d=null,v=null,g=null,f=null,b=null,_=null,S=null,M=new Fe(0,0,0),x=0,E=!1,C=null,D=null,R=null,k=null,N=null,Ae.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function f1(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,h=new Set,m,p=new WeakMap,d=new Set,v=new FinalizationRegistry(T=>d.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,y){return g?new OffscreenCanvas(T,y):da("canvas")}function b(T,y,L){let B=1,O=X(T);if((O.width>L||O.height>L)&&(B=L/Math.max(O.width,O.height)),B<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let W=Math.floor(B*O.width),Z=Math.floor(B*O.height);m===void 0&&(m=f(W,Z));let I=y?f(W,Z):m;return I.width=W,I.height=Z,I.getContext("2d").drawImage(T,0,0,W,Z),Le("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+W+"x"+Z+")."),I}return"data"in T&&Le("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),T}return T}function _(T){return T.generateMipmaps}function S(T){n.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(T,y,L,B,O,W=!1){if(T!==null){if(n[T]!==void 0)return n[T];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z;B&&(Z=e.get("EXT_texture_norm16"),Z||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=y;if(y===n.RED&&(L===n.FLOAT&&(I=n.R32F),L===n.HALF_FLOAT&&(I=n.R16F),L===n.UNSIGNED_BYTE&&(I=n.R8),L===n.UNSIGNED_SHORT&&Z&&(I=Z.R16_EXT),L===n.SHORT&&Z&&(I=Z.R16_SNORM_EXT)),y===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(I=n.R8UI),L===n.UNSIGNED_SHORT&&(I=n.R16UI),L===n.UNSIGNED_INT&&(I=n.R32UI),L===n.BYTE&&(I=n.R8I),L===n.SHORT&&(I=n.R16I),L===n.INT&&(I=n.R32I)),y===n.RG&&(L===n.FLOAT&&(I=n.RG32F),L===n.HALF_FLOAT&&(I=n.RG16F),L===n.UNSIGNED_BYTE&&(I=n.RG8),L===n.UNSIGNED_SHORT&&Z&&(I=Z.RG16_EXT),L===n.SHORT&&Z&&(I=Z.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(I=n.RG8UI),L===n.UNSIGNED_SHORT&&(I=n.RG16UI),L===n.UNSIGNED_INT&&(I=n.RG32UI),L===n.BYTE&&(I=n.RG8I),L===n.SHORT&&(I=n.RG16I),L===n.INT&&(I=n.RG32I)),y===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(I=n.RGB8UI),L===n.UNSIGNED_SHORT&&(I=n.RGB16UI),L===n.UNSIGNED_INT&&(I=n.RGB32UI),L===n.BYTE&&(I=n.RGB8I),L===n.SHORT&&(I=n.RGB16I),L===n.INT&&(I=n.RGB32I)),y===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(I=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(I=n.RGBA16UI),L===n.UNSIGNED_INT&&(I=n.RGBA32UI),L===n.BYTE&&(I=n.RGBA8I),L===n.SHORT&&(I=n.RGBA16I),L===n.INT&&(I=n.RGBA32I)),y===n.RGB&&(L===n.UNSIGNED_SHORT&&Z&&(I=Z.RGB16_EXT),L===n.SHORT&&Z&&(I=Z.RGB16_SNORM_EXT),L===n.UNSIGNED_INT_5_9_9_9_REV&&(I=n.RGB9_E5),L===n.UNSIGNED_INT_10F_11F_11F_REV&&(I=n.R11F_G11F_B10F)),y===n.RGBA){let Q=W?yh:et.getTransfer(O);L===n.FLOAT&&(I=n.RGBA32F),L===n.HALF_FLOAT&&(I=n.RGBA16F),L===n.UNSIGNED_BYTE&&(I=Q===gt?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT&&Z&&(I=Z.RGBA16_EXT),L===n.SHORT&&Z&&(I=Z.RGBA16_SNORM_EXT),L===n.UNSIGNED_SHORT_4_4_4_4&&(I=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(I=n.RGB5_A1)}return I!==n.R16F&&I!==n.R32F&&I!==n.RG16F&&I!==n.RG32F&&I!==n.RGBA16F&&I!==n.RGBA32F||e.get("EXT_color_buffer_float"),I}function E(T,y){let L;return T?y===null||y===er||y===Dr?L=n.DEPTH24_STENCIL8:y===Ki?L=n.DEPTH32F_STENCIL8:y===$s&&(L=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===er||y===Dr?L=n.DEPTH_COMPONENT24:y===Ki?L=n.DEPTH_COMPONENT32F:y===$s&&(L=n.DEPTH_COMPONENT16),L}function C(T,y){return _(T)===!0||T.isFramebufferTexture&&T.minFilter!==qi&&T.minFilter!==Bt?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function D(T){let y=new WeakRef(T);i.get(T).__ref=y,d.add(y),v.register(T,y,y)}function R(T){let y=i.get(T).__ref;y!==void 0&&(d.delete(y),v.unregister(y))}function k(T){G(T.target)}function N(T){J(T.target)}function G(T){T.removeEventListener("dispose",k),R(T),(function(y){let L=i.get(y);if(L.__webglInit===void 0)return;let B=y.source,O=p.get(B);if(O){let W=O[L.__cacheKey];W.usedTimes--,W.usedTimes===0&&ie(y),Object.keys(O).length===0&&p.delete(B)}i.remove(y)})(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function J(T){T.removeEventListener("dispose",N),R(T),(function(y){let L=i.get(y);L.__depthDisposeCallback&&L.__depthDisposeCallback();let B=y.depthTexture;if(B&&B.renderTarget===y&&G(B),y.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(L.__webglFramebuffer[W]))for(let Z=0;Z<L.__webglFramebuffer[W].length;Z++)n.deleteFramebuffer(L.__webglFramebuffer[W][Z]);else n.deleteFramebuffer(L.__webglFramebuffer[W]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[W])}else{if(Array.isArray(L.__webglFramebuffer))for(let W=0;W<L.__webglFramebuffer.length;W++)n.deleteFramebuffer(L.__webglFramebuffer[W]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let W=0;W<L.__webglColorRenderbuffer.length;W++)L.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[W]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let O=y.textures;for(let W=0,Z=O.length;W<Z;W++){let I=i.get(O[W]);I.__webglTexture&&(n.deleteTexture(I.__webglTexture),s.memory.textures--),i.remove(O[W])}i.remove(y)})(T)}function ie(T){let y=i.get(T);n.deleteTexture(y.__webglTexture);let L=T.source;delete p.get(L)[y.__cacheKey],s.memory.textures--}let K=0;function U(T,y){let L=i.get(T);if(T.isVideoTexture&&(function(B){let O=s.render.frame;u.get(B)!==O&&(u.set(B,O),B.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&L.__version!==T.version){let B=T.image;if(B===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else{if(B.complete!==!1)return void he(L,T,y);Le("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(L.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+y)}function H(T,y){let L=i.get(T);T.version>0&&L.__version!==T.version?(function(B,O,W){if(O.image.length!==6)return;let Z=ce(B,O),I=O.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+W);let Q=i.get(I);if(I.version!==Q.__version||Z===!0){t.activeTexture(n.TEXTURE0+W);let pe=et.getPrimaries(et.workingColorSpace),fe=O.colorSpace===dn?null:et.getPrimaries(O.colorSpace),re=O.colorSpace===dn||pe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,O.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,O.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Be=O.isCompressedTexture||O.image[0].isCompressedTexture,xe=O.image[0]&&O.image[0].isDataTexture,ye=[];for(let j=0;j<6;j++)ye[j]=Be||xe?xe?O.image[j].image:O.image[j]:b(O.image[j],!0,r.maxCubemapSize),ye[j]=P(O,ye[j]);let ot=ye[0],it=a.convert(O.format,O.colorSpace),be=a.convert(O.type),De=x(O.internalFormat,it,be,O.normalized,O.colorSpace),Ke=O.isVideoTexture!==!0,bt=Q.__version===void 0||Z===!0,dt=I.dataReady,V,ne=C(O,ot);if($(n.TEXTURE_CUBE_MAP,O),O.isDepthTexture){if(De=E(O.format===tr,O.type),bt)if(Ke)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,De,ot.width,ot.height);else for(let j=0;j<6;j++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,De,ot.width,ot.height,0,it,be,null)}else if(Be){Ke&&bt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ne,De,ot.width,ot.height);for(let j=0;j<6;j++){V=ye[j].mipmaps;for(let oe=0;oe<V.length;oe++){let ue=V[oe];O.format!==Ji?it!==null?Ke?dt&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,oe,0,0,ue.width,ue.height,it,ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,oe,De,ue.width,ue.height,0,ue.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?dt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,oe,0,0,ue.width,ue.height,it,be,ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,oe,De,ue.width,ue.height,0,it,be,ue.data)}}}else{if(V=O.mipmaps,Ke&&bt){V.length>0&&ne++;let j=X(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ne,De,j.width,j.height)}for(let j=0;j<6;j++)if(xe){Ke?dt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ye[j].width,ye[j].height,it,be,ye[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,De,ye[j].width,ye[j].height,0,it,be,ye[j].data);for(let oe=0;oe<V.length;oe++){let ue=V[oe].image[j].image;Ke?dt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,oe+1,0,0,ue.width,ue.height,it,be,ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,oe+1,De,ue.width,ue.height,0,it,be,ue.data)}}else{Ke?dt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,it,be,ye[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,De,it,be,ye[j]);for(let oe=0;oe<V.length;oe++){let ue=V[oe];Ke?dt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,oe+1,0,0,it,be,ue.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,oe+1,De,it,be,ue.image[j])}}}_(O)&&O.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Q.__version=I.version,O.onUpdate&&O.onUpdate(O)}B.__version=O.version})(L,T,y):t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+y)}let se={[Da]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[Ol]:n.MIRRORED_REPEAT},ve={[qi]:n.NEAREST,[zl]:n.NEAREST_MIPMAP_NEAREST,[Ir]:n.NEAREST_MIPMAP_LINEAR,[Bt]:n.LINEAR,[Na]:n.LINEAR_MIPMAP_NEAREST,[wi]:n.LINEAR_MIPMAP_LINEAR},Ae={[Vm]:n.NEVER,[Th]:n.ALWAYS,[jm]:n.LESS,[Mh]:n.LEQUAL,[Hm]:n.EQUAL,[Sh]:n.GEQUAL,[Wm]:n.GREATER,[qm]:n.NOTEQUAL};function $(T,y){if(y.type!==Ki||e.has("OES_texture_float_linear")!==!1||y.magFilter!==Bt&&y.magFilter!==Na&&y.magFilter!==Ir&&y.magFilter!==wi&&y.minFilter!==Bt&&y.minFilter!==Na&&y.minFilter!==Ir&&y.minFilter!==wi||Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,se[y.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,se[y.wrapT]),T!==n.TEXTURE_3D&&T!==n.TEXTURE_2D_ARRAY||n.texParameteri(T,n.TEXTURE_WRAP_R,se[y.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ve[y.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ve[y.minFilter]),y.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ae[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===qi||y.minFilter!==Ir&&y.minFilter!==wi||y.type===Ki&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ce(T,y){let L=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",k),D(y));let B=y.source,O=p.get(B);O===void 0&&(O={},p.set(B,O));let W=(function(Z){let I=[];return I.push(Z.wrapS),I.push(Z.wrapT),I.push(Z.wrapR||0),I.push(Z.magFilter),I.push(Z.minFilter),I.push(Z.anisotropy),I.push(Z.internalFormat),I.push(Z.format),I.push(Z.type),I.push(Z.generateMipmaps),I.push(Z.mipmapsAutoUpdate),I.push(Z.premultiplyAlpha),I.push(Z.flipY),I.push(Z.unpackAlignment),I.push(Z.colorSpace),I.join()})(y);if(W!==T.__cacheKey){O[W]===void 0&&(O[W]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,L=!0),O[W].usedTimes++;let Z=O[T.__cacheKey];Z!==void 0&&(O[T.__cacheKey].usedTimes--,Z.usedTimes===0&&ie(y)),T.__cacheKey=W,T.__webglTexture=O[W].texture}return L}function me(T,y,L){return Math.floor(Math.floor(T/L)/y)}function he(T,y,L){let B=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(B=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(B=n.TEXTURE_3D);let O=ce(T,y),W=y.source;t.bindTexture(B,T.__webglTexture,n.TEXTURE0+L);let Z=i.get(W);if(W.version!==Z.__version||O===!0){if(t.activeTexture(n.TEXTURE0+L),!(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)){let be=et.getPrimaries(et.workingColorSpace),De=y.colorSpace===dn?null:et.getPrimaries(y.colorSpace),Ke=y.colorSpace===dn||be===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let I=b(y.image,!1,r.maxTextureSize);I=P(y,I);let Q=a.convert(y.format,y.colorSpace),pe=a.convert(y.type),fe,re=x(y.internalFormat,Q,pe,y.normalized,y.colorSpace,y.isVideoTexture);$(B,y);let Be=y.mipmaps,xe=y.isVideoTexture!==!0,ye=Z.__version===void 0||O===!0,ot=W.dataReady,it=C(y,I);if(y.isDepthTexture)re=E(y.format===tr,y.type),ye&&(xe?t.texStorage2D(n.TEXTURE_2D,1,re,I.width,I.height):t.texImage2D(n.TEXTURE_2D,0,re,I.width,I.height,0,Q,pe,null));else if(y.isDataTexture)if(Be.length>0){xe&&ye&&t.texStorage2D(n.TEXTURE_2D,it,re,Be[0].width,Be[0].height);for(let be=0,De=Be.length;be<De;be++)fe=Be[be],xe?ot&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,fe.width,fe.height,Q,pe,fe.data):t.texImage2D(n.TEXTURE_2D,be,re,fe.width,fe.height,0,Q,pe,fe.data);y.generateMipmaps=!1}else xe?(ye&&t.texStorage2D(n.TEXTURE_2D,it,re,I.width,I.height),ot&&(function(be,De,Ke,bt){let dt=be.updateRanges;if(dt.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,De.width,De.height,Ke,bt,De.data);else{dt.sort((ue,we)=>ue.start-we.start);let V=0;for(let ue=1;ue<dt.length;ue++){let we=dt[V],Pe=dt[ue],ke=we.start+we.count,Tt=me(Pe.start,De.width,4),fi=me(we.start,De.width,4);Pe.start<=ke+1&&Tt===fi&&me(Pe.start+Pe.count-1,De.width,4)===Tt?we.count=Math.max(we.count,Pe.start+Pe.count-we.start):(++V,dt[V]=Pe)}dt.length=V+1;let ne=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),oe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,De.width);for(let ue=0,we=dt.length;ue<we;ue++){let Pe=dt[ue],ke=Math.floor(Pe.start/4),Tt=Math.ceil(Pe.count/4),fi=ke%De.width,F=Math.floor(ke/De.width),Jr=Tt;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fi),t.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,fi,F,Jr,1,Ke,bt,De.data)}be.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,oe)}})(y,I,Q,pe)):t.texImage2D(n.TEXTURE_2D,0,re,I.width,I.height,0,Q,pe,I.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){xe&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,re,Be[0].width,Be[0].height,I.depth);for(let be=0,De=Be.length;be<De;be++)if(fe=Be[be],y.format!==Ji)if(Q!==null)if(xe){if(ot)if(y.layerUpdates.size>0){let Ke=Nh(fe.width,fe.height,y.format,y.type);for(let bt of y.layerUpdates){let dt=fe.data.subarray(bt*Ke/fe.data.BYTES_PER_ELEMENT,(bt+1)*Ke/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,bt,fe.width,fe.height,1,Q,dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,fe.width,fe.height,I.depth,Q,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,be,re,fe.width,fe.height,I.depth,0,fe.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?ot&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,fe.width,fe.height,I.depth,Q,pe,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,be,re,fe.width,fe.height,I.depth,0,Q,pe,fe.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{xe&&ye&&t.texStorage2D(n.TEXTURE_2D,it,re,Be[0].width,Be[0].height);for(let be=0,De=Be.length;be<De;be++)fe=Be[be],y.format!==Ji?Q!==null?xe?ot&&t.compressedTexSubImage2D(n.TEXTURE_2D,be,0,0,fe.width,fe.height,Q,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,be,re,fe.width,fe.height,0,fe.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?ot&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,fe.width,fe.height,Q,pe,fe.data):t.texImage2D(n.TEXTURE_2D,be,re,fe.width,fe.height,0,Q,pe,fe.data)}else if(y.isDataArrayTexture)if(xe){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,re,I.width,I.height,I.depth),ot)if(y.layerUpdates.size>0){let be=Nh(I.width,I.height,y.format,y.type);for(let De of y.layerUpdates){let Ke=I.data.subarray(De*be/I.data.BYTES_PER_ELEMENT,(De+1)*be/I.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,I.width,I.height,1,Q,pe,Ke)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,Q,pe,I.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,I.width,I.height,I.depth,0,Q,pe,I.data);else if(y.isData3DTexture)xe?(ye&&t.texStorage3D(n.TEXTURE_3D,it,re,I.width,I.height,I.depth),ot&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,Q,pe,I.data)):t.texImage3D(n.TEXTURE_3D,0,re,I.width,I.height,I.depth,0,Q,pe,I.data);else if(y.isFramebufferTexture){if(ye)if(xe)t.texStorage2D(n.TEXTURE_2D,it,re,I.width,I.height);else{let be=I.width,De=I.height;for(let Ke=0;Ke<it;Ke++)t.texImage2D(n.TEXTURE_2D,Ke,re,be,De,0,Q,pe,null),be>>=1,De>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let be=n.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),I.parentNode!==be)return be.appendChild(I),h.add(y),be.onpaint=De=>{let Ke=De.changedElements;for(let bt of h)Ke.includes(bt.image)&&(bt.needsUpdate=!0)},void be.requestPaint();if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,I);else{let Ke=n.RGBA,bt=n.RGBA,dt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ke,bt,dt,I)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Be.length>0){if(xe&&ye){let be=X(Be[0]);t.texStorage2D(n.TEXTURE_2D,it,re,be.width,be.height)}for(let be=0,De=Be.length;be<De;be++)fe=Be[be],xe?ot&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Q,pe,fe):t.texImage2D(n.TEXTURE_2D,be,re,Q,pe,fe);y.generateMipmaps=!1}else if(xe){if(ye){let be=X(I);t.texStorage2D(n.TEXTURE_2D,it,re,be.width,be.height)}ot&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Q,pe,I)}else t.texImage2D(n.TEXTURE_2D,0,re,Q,pe,I);_(y)&&y.mipmapsAutoUpdate===!0&&S(B),Z.__version=W.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Ee(T,y,L,B,O,W){let Z=a.convert(L.format,L.colorSpace),I=a.convert(L.type),Q=x(L.internalFormat,Z,I,L.normalized,L.colorSpace),pe=i.get(y),fe=i.get(L);if(fe.__renderTarget=y,!pe.__hasExternalTextures){let re=Math.max(1,y.width>>W),Be=Math.max(1,y.height>>W);O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?t.texImage3D(O,W,Q,re,Be,y.depth,0,Z,I,null):t.texImage2D(O,W,Q,re,Be,0,Z,I,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),le(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,B,O,fe.__webglTexture,0,te(y)):(O===n.TEXTURE_2D||O>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,B,O,fe.__webglTexture,W),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(T,y,L){if(n.bindRenderbuffer(n.RENDERBUFFER,T),y.depthBuffer){let B=y.depthTexture,O=B&&B.isDepthTexture?B.type:null,W=E(y.stencilBuffer,O),Z=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te(y),W,y.width,y.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,te(y),W,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,W,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,T)}else{let B=y.textures;for(let O=0;O<B.length;O++){let W=B[O],Z=a.convert(W.format,W.colorSpace),I=a.convert(W.type),Q=x(W.internalFormat,Z,I,W.normalized,W.colorSpace);le(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te(y),Q,y.width,y.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,te(y),Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(T,y,L){let B=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!y.depthTexture||!y.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let O=i.get(y.depthTexture);O.__renderTarget=y;let W=B?y.depthTexture.image[0]:y.depthTexture.image;O.__webglTexture&&W.width===y.width&&W.height===y.height||(W.width=y.width,W.height=y.height,y.depthTexture.needsUpdate=!0),B?H(y.depthTexture,0):U(y.depthTexture,0);let Z=O.__webglTexture,I=te(y),Q=B?n.TEXTURE_CUBE_MAP_POSITIVE_X+L:n.TEXTURE_2D,pe=y.depthTexture.format===tr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Fa)le(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,Q,Z,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,pe,Q,Z,0);else{if(y.depthTexture.format!==tr)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");le(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,Q,Z,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,pe,Q,Z,0)}}function Oe(T){let y=i.get(T),L=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let B=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),B){let O=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,B.removeEventListener("dispose",O)};B.addEventListener("dispose",O),y.__depthDisposeCallback=O}y.__boundDepthTexture=B}if(T.depthTexture&&!y.__autoAllocateDepthBuffer)if(L)for(let B=0;B<6;B++)Se(y.__webglFramebuffer[B],T,B);else T.texture.mipmaps.length>0?Se(y.__webglFramebuffer[0],T,0):Se(y.__webglFramebuffer,T,0);else if(L){y.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[B]),y.__webglDepthbuffer[B]===void 0)y.__webglDepthbuffer[B]=n.createRenderbuffer(),de(y.__webglDepthbuffer[B],T,!1);else{let O=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=y.__webglDepthbuffer[B];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,O,n.RENDERBUFFER,W)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),de(y.__webglDepthbuffer,T,!1);else{let B=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,O)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let Ie=[];function te(T){return Math.min(r.maxSamples,T.samples)}function le(T){let y=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function P(T,y){let L=T.colorSpace,B=T.format,O=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||L!==bi&&L!==dn&&(et.getTransfer(L)===gt?B===Ji&&O===Xi||Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",L)),y}function X(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=K;return T>=r.maxTextures&&Le("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,T},this.resetTextureUnits=function(){K=0},this.getTextureUnits=function(){return K},this.setTextureUnits=function(T){K=T},this.setTexture2D=U,this.setTexture2DArray=function(T,y){let L=i.get(T);T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version?he(L,T,y):(T.isExternalTexture&&(L.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+y))},this.setTexture3D=function(T,y){let L=i.get(T);T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version?he(L,T,y):t.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+y)},this.setTextureCube=H,this.rebindTextures=function(T,y,L){let B=i.get(T);y!==void 0&&Ee(B.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&Oe(T)},this.setupRenderTarget=function(T){let y=T.texture,L=i.get(T),B=i.get(y);T.addEventListener("dispose",N),D(T);let O=T.textures,W=T.isWebGLCubeRenderTarget===!0,Z=O.length>1;if(Z||(B.__webglTexture===void 0&&(B.__webglTexture=n.createTexture()),B.__version=y.version,s.memory.textures++),W){L.__webglFramebuffer=[];for(let I=0;I<6;I++)if(y.mipmaps.length>0){L.__webglFramebuffer[I]=[];for(let Q=0;Q<y.mipmaps.length;Q++)L.__webglFramebuffer[I][Q]=n.createFramebuffer()}else L.__webglFramebuffer[I]=n.createFramebuffer()}else{if(y.mipmaps.length>0){L.__webglFramebuffer=[];for(let I=0;I<y.mipmaps.length;I++)L.__webglFramebuffer[I]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(Z)for(let I=0,Q=O.length;I<Q;I++){let pe=i.get(O[I]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),s.memory.textures++)}if(T.samples>0&&le(T)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let I=0;I<O.length;I++){let Q=O[I];L.__webglColorRenderbuffer[I]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[I]);let pe=a.convert(Q.format,Q.colorSpace),fe=a.convert(Q.type),re=x(Q.internalFormat,pe,fe,Q.normalized,Q.colorSpace,T.isXRRenderTarget===!0),Be=te(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,re,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,L.__webglColorRenderbuffer[I])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),de(L.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture),$(n.TEXTURE_CUBE_MAP,y);for(let I=0;I<6;I++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Ee(L.__webglFramebuffer[I][Q],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,Q);else Ee(L.__webglFramebuffer[I],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);_(y)?S(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Z){for(let I=0,Q=O.length;I<Q;I++){let pe=O[I],fe=i.get(pe),re=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(re=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,fe.__webglTexture),$(re,pe),Ee(L.__webglFramebuffer,T,pe,n.COLOR_ATTACHMENT0+I,re,0),_(pe)&&S(re)}t.unbindTexture()}else{let I=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,B.__webglTexture),$(I,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Ee(L.__webglFramebuffer[Q],T,y,n.COLOR_ATTACHMENT0,I,Q);else Ee(L.__webglFramebuffer,T,y,n.COLOR_ATTACHMENT0,I,0);_(y)?S(I):y.mipmaps.length>0&&n.texParameteri(I,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Oe(T)},this.updateRenderTargetMipmap=function(T){let y=T.textures;for(let L=0,B=y.length;L<B;L++){let O=y[L];if(_(O)&&O.mipmapsAutoUpdate===!0){let W=M(T),Z=i.get(O).__webglTexture;t.bindTexture(W,Z),S(W),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(le(T)===!1){let y=T.textures,L=T.width,B=T.height,O=n.COLOR_BUFFER_BIT,W=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=i.get(T),I=y.length>1;if(I)for(let Q=0;Q<y.length;Q++)t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Z.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let Q=0;Q<y.length;Q++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(O|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(O|=n.STENCIL_BUFFER_BIT)),I){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Z.__webglColorRenderbuffer[Q]);let pe=i.get(y[Q]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,L,B,0,0,L,B,O,n.NEAREST),l===!0&&(Ie.length=0,Ie.push(n.COLOR_ATTACHMENT0+Q),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ie.push(W),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),I)for(let Q=0;Q<y.length;Q++){t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,Z.__webglColorRenderbuffer[Q]);let pe=i.get(y[Q]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}},this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=le,this.dispose=function(){for(let T of d){let y=T.deref();y!==void 0&&(y.isRenderTarget===!0?J(y):G(y))}d.clear(),h.clear()}}function g1(n,e){return{convert:function(t,i=dn){let r,a=et.getTransfer(i);if(t===Xi)return n.UNSIGNED_BYTE;if(t===Ou)return n.UNSIGNED_SHORT_4_4_4_4;if(t===zu)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Um)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Om)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===Nm)return n.BYTE;if(t===Fm)return n.SHORT;if(t===$s)return n.UNSIGNED_SHORT;if(t===Uu)return n.INT;if(t===er)return n.UNSIGNED_INT;if(t===Ki)return n.FLOAT;if(t===hn)return n.HALF_FLOAT;if(t===zm)return n.ALPHA;if(t===Bm)return n.RGB;if(t===Ji)return n.RGBA;if(t===Fa)return n.DEPTH_COMPONENT;if(t===tr)return n.DEPTH_STENCIL;if(t===km)return n.RED;if(t===Bu)return n.RED_INTEGER;if(t===Nr)return n.RG;if(t===ku)return n.RG_INTEGER;if(t===Gu)return n.RGBA_INTEGER;if(t===Bl||t===kl||t===Gl||t===Vl)if(a===gt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===kl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Gl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Vl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Vu||t===ju||t===Hu||t===Wu){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Vu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===ju)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Hu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Wu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===qu||t===Xu||t===Ku||t===Ju||t===Yu||t===jl||t===$u){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===qu||t===Xu)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Ku)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===Ju)return r.COMPRESSED_R11_EAC;if(t===Yu)return r.COMPRESSED_SIGNED_R11_EAC;if(t===jl)return r.COMPRESSED_RG11_EAC;if(t===$u)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===Zu||t===Qu||t===eh||t===th||t===ih||t===nh||t===rh||t===ah||t===sh||t===oh||t===lh||t===ch||t===uh||t===hh){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Zu)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Qu)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===eh)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===th)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===ih)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===nh)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===rh)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===ah)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===sh)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===oh)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===lh)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ch)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===uh)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===hh)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===dh||t===ph||t===mh){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===dh)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===fh||t===gh||t===Hl||t===vh){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===fh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Dr?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ls(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jt({vertexShader:v1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends an{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,h=null,m=null,p=null,d=null,v=typeof XRWebGLBinding<"u",g=new Kh,f={},b=t.getContextAttributes(),_=null,S=null,M=[],x=[],E=new ae,C=null,D=null,R=new Nt;R.viewport=new ht;let k=new Nt;k.viewport=new ht;let N=[R,k],G=new Pl,J=null,ie=null;function K($){let ce=x.indexOf($.inputSource);if(ce===-1)return;let me=M[ce];me!==void 0&&(me.update($.inputSource,$.frame,c||s),me.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",H);for(let $=0;$<M.length;$++){let ce=x[$];ce!==null&&(x[$]=null,M[$].disconnect(ce))}J=null,ie=null,g.reset();for(let $ in f)delete f[$];if(e.setRenderTarget(_),p=null,m=null,h=null,r=null,S=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}function H($){for(let ce=0;ce<$.removed.length;ce++){let me=$.removed[ce],he=x.indexOf(me);he>=0&&(x[he]=null,M[he].disconnect(me))}for(let ce=0;ce<$.added.length;ce++){let me=$.added[ce],he=x.indexOf(me);if(he===-1){for(let de=0;de<M.length;de++){if(de>=x.length){x.push(me),he=de;break}if(x[de]===null){x[de]=me,he=de;break}}if(he===-1)break}let Ee=M[he];Ee&&Ee.connect(me)}}function se($,ce){ce===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ce.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ce=M[$];return ce===void 0&&(ce=new fa,M[$]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function($){let ce=M[$];return ce===void 0&&(ce=new fa,M[$]=ce),ce.getGripSpace()},this.getHand=function($){let ce=M[$];return ce===void 0&&(ce=new fa,M[$]=ce),ce.getHandSpace()},this.setFramebufferScaleFactor=function($){a=$,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",U),r.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,me=null,he=null;b.depth&&(he=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=b.stencil?tr:Fa,me=b.stencil?Dr:er);let Ee={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};h=this.getBinding(),m=h.createProjectionLayer(Ee),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),S=new Ti(m.textureWidth,m.textureHeight,{format:Ji,type:Xi,depthTexture:new In(m.textureWidth,m.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ce={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ti(p.framebufferWidth,p.framebufferHeight,{format:Ji,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),Ae.setContext(r),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function($){if(r===null)return;let ce=$.near,me=$.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(me=g.depthFar)),G.near=k.near=R.near=ce,G.far=k.far=R.far=me,J===G.near&&ie===G.far||(r.updateRenderState({depthNear:G.near,depthFar:G.far}),J=G.near,ie=G.far),G.layers.mask=6|$.layers.mask,R.layers.mask=-5&G.layers.mask,k.layers.mask=-3&G.layers.mask;let he=$.parent,Ee=G.cameras;se(G,he);for(let de=0;de<Ee.length;de++)se(Ee[de],he);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),(function(de,Se,Oe){Oe===null?de.matrix.copy(Se.matrixWorld):(de.matrix.copy(Oe.matrixWorld),de.matrix.invert(),de.matrix.multiply(Se.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(Se.projectionMatrix),de.projectionMatrixInverse.copy(Se.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=2*_r*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)})($,G,he)},this.getCamera=function(){return G},this.getFoveation=function(){if(m!==null||p!==null)return l},this.setFoveation=function($){l=$,m!==null&&(m.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function($){return f[$]};let ve=null,Ae=new wf;Ae.setAnimationLoop(function($,ce){if(u=ce.getViewerPose(c||s),d=ce,u!==null){let me=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let he=!1;me.length!==G.cameras.length&&(G.cameras.length=0,he=!0);for(let de=0;de<me.length;de++){let Se=me[de],Oe=null;if(p!==null)Oe=p.getViewport(Se);else{let te=h.getViewSubImage(m,Se);Oe=te.viewport,de===0&&(e.setRenderTargetTextures(S,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(S))}let Ie=N[de];Ie===void 0&&(Ie=new Nt,Ie.layers.enable(de),Ie.viewport=new ht,N[de]=Ie),Ie.matrix.fromArray(Se.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Se.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),de===0&&(G.matrix.copy(Ie.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),he===!0&&G.cameras.push(Ie)}let Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let de=h.getDepthInformation(me[0]);de&&de.isValid&&de.texture&&g.init(de,r.renderState)}if(Ee&&Ee.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let de=0;de<me.length;de++){let Se=me[de].camera;if(Se){let Oe=f[Se];Oe||(Oe=new Ls,f[Se]=Oe);let Ie=h.getCameraImage(Se);Oe.sourceTexture=Ie}}}}for(let me=0;me<M.length;me++){let he=x[me],Ee=M[me];he!==null&&Ee!==void 0&&Ee.update(he,ce,c||s)}ve&&ve($,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),d=null}),this.setAnimationLoop=function($){ve=$},this.dispose=function(){}}},_1=new Ne,Nf=new Ve;function x1(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Ft&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Ft&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,r.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(Nf),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Ih(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?i(r,a):a.isMeshLambertMaterial?(i(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(i(r,a),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(i(r,a),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,u,h){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ft&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,u){let h=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,a)):a.isPointsMaterial?(function(c,u,h,m){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*h,c.scale.value=.5*m,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function y1(n,e,t,i){let r={},a={};function s(h,m,p,d){if((function(v,g,f,b){let _=v.value,S=g+"_"+f;if(Array.isArray(_)){b[S]===void 0&&(b[S]=[]);let M=b[S],x=!1;for(let E=0;E<_.length;E++)l(_[E],M,E)===!0&&(x=!0);return x}return l(_,b,S)})(h,m,p,d)===!0){let v=h.__offset,g=h.value;if(Array.isArray(g)){let f=0;for(let b=0;b<g.length;b++){let _=g[b],S=c(_,!0);o(_,h.__data,f),f+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else o(g,h.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,h.__data)}}function o(h,m,p){typeof h=="number"||typeof h=="boolean"?m[p]=h:h.isMatrix3?(m[p]=h.elements[0],m[p+1]=h.elements[1],m[p+2]=h.elements[2],m[p+3]=0,m[p+4]=h.elements[3],m[p+5]=h.elements[4],m[p+6]=h.elements[5],m[p+7]=0,m[p+8]=h.elements[6],m[p+9]=h.elements[7],m[p+10]=h.elements[8],m[p+11]=0):ArrayBuffer.isView(h)?m.set(h.subarray(0,m.length-p),p):h.toArray(m,p)}function l(h,m,p){if(m[p]===void 0)return typeof h=="number"||typeof h=="boolean"?m[p]=h:ArrayBuffer.isView(h)?m[p]=h.slice():m[p]=h.clone(),!0;{let d=m[p];if(typeof h=="number"||typeof h=="boolean"){if(d!==h)return m[p]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(d.equals(h)===!1)return d.copy(h),!0}}return!1}function c(h,m){let p={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(p.boundary=4,p.storage=4):h.isVector2?(p.boundary=8,p.storage=8):h.isVector3||h.isColor?(p.boundary=16,p.storage=12):h.isVector4?(p.boundary=16,p.storage=16):h.isMatrix3?(p.boundary=16,p.storage=48):h.isMatrix4?(p.boundary=16,p.storage=64):h.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(p.boundary=16,p.storage=h.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",h),m===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function u(h){let m=h.target;m.removeEventListener("dispose",u),n.deleteBuffer(r[m.id]),delete r[m.id],delete a[m.id]}return{bind:function(h,m){let p=m.program;i.uniformBlockBinding(h,p,r[h.id])},update:function(h,m){let p=r[h.id];p===void 0&&((function(g){let f=g.uniforms,b=0,_=16;for(let M=0,x=f.length;M<x;M++){let E=Array.isArray(f[M])?f[M]:[f[M]];for(let C=0,D=E.length;C<D;C++){let R=E[C],k=Array.isArray(R.value)?R.value:[R.value],N=Array.isArray(f[M])||Array.isArray(R.value),G=b;for(let ie=0,K=k.length;ie<K;ie++){let U=c(k[ie],N),H=b%_,se=H%U.boundary,ve=H+se;b+=se,ve!==0&&_-ve<U.storage&&(b+=_-ve),ie===0&&(G=b),b+=U.storage}let J=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new J((b-G)/Float32Array.BYTES_PER_ELEMENT),R.__offset=G}}let S=b%_;S>0&&(b+=_-S),g.__size=b,g.__cache={}})(h),p=(function(g){let f=n.createBuffer(),b=g.__size,_=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,f),n.bufferData(n.UNIFORM_BUFFER,b,_),n.bindBuffer(n.UNIFORM_BUFFER,null),f})(h),r[h.id]=p,h.addEventListener("dispose",u));let d=m.program;i.updateUBOMapping(h,d);let v=e.render.frame;a[h.id]!==v&&((function(g){let f=r[g.id],b=g.uniforms,_=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,f);for(let S=0,M=b.length;S<M;S++){let x=b[S];if(Array.isArray(x))for(let E=0,C=x.length;E<C;E++)s(x[E],S,E,_);else s(x,S,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)})(h),a[h.id]=v)},dispose:function(){for(let h in r)n.deleteBuffer(r[h]);r={},a={}}}}Nf.set(-1,0,0,0,1,0,0,0,1);var M1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pn=null;function S1(){return pn===null&&(pn=new Jn(M1,16,16,Nr,hn),pn.name="DFG_LUT",pn.minFilter=Bt,pn.magFilter=Bt,pn.wrapS=Qn,pn.wrapT=Qn,pn.generateMipmaps=!1,pn.needsUpdate=!0),pn}var Yl=class{constructor(e={}){let{canvas:t=Xm(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1,outputBufferType:p=Xi}=e,d;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=s;let v=p,g=new Set([Gu,ku,Bu]),f=new Set([Xi,er,$s,Dr,Ou,zu]),b=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},M=null,x=null,E=[],C=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,N=null,G=null,J=null,ie=null;this._outputColorSpace=Un;let K=0,U=0,H=null,se=-1,ve=null,Ae=new ht,$=new ht,ce=null,me=new Fe(0),he=0,Ee=t.width,de=t.height,Se=1,Oe=null,Ie=null,te=new ht(0,0,Ee,de),le=new ht(0,0,Ee,de),P=!1,X=new Ln,T=new Es,y=!1,L=!1,B=new Ne,O=new A,W=new ht,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},I=!1;function Q(){return H===null?Se:1}let pe,fe,re,Be,xe,ye,ot,it,be,De,Ke,bt,dt,V,ne,j,oe,ue,we,Pe,ke,Tt,fi,F=i;function Jr(w,z){return t.getContext(w,z)}try{let w={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",$a,!1),t.addEventListener("webglcontextrestored",Za,!1),t.addEventListener("webglcontextcreationerror",kn,!1),F===null){let z="webgl2";if(F=Jr(z,w),F===null)throw Jr(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ya()}catch(w){throw t.removeEventListener("webglcontextlost",$a,!1),t.removeEventListener("webglcontextrestored",Za,!1),t.removeEventListener("webglcontextcreationerror",kn,!1),Ge("WebGLRenderer: "+w.message),w}function Ya(){pe=new Fx(F),pe.init(),ke=new g1(F,pe),fe=new Ax(F,pe,e,ke),re=new m1(F,pe),fe.reversedDepthBuffer&&m&&re.buffers.depth.setReversed(!0),G=F.createFramebuffer(),J=F.createFramebuffer(),ie=F.createFramebuffer(),Be=new zx(F),xe=new e1,ye=new f1(F,pe,re,xe,fe,ke,Be),ot=new Nx(R),it=new jv(F),Tt=new Ex(F,it),be=new Ux(F,it,Be,Tt),De=new kx(F,be,it,Tt,Be),ue=new Bx(F,fe,ye),ne=new Rx(xe),Ke=new Qy(R,ot,pe,fe,Tt,ne),bt=new x1(R,xe),dt=new i1,V=new l1(pe),oe=new Tx(R,ot,re,De,d,l),j=new p1(R,De,fe),fi=new y1(F,Be,fe,re),we=new wx(F,pe,Be),Pe=new Ox(F,pe,Be),Be.programs=Ke.programs,R.capabilities=fe,R.extensions=pe,R.properties=xe,R.renderLists=dt,R.shadowMap=j,R.state=re,R.info=Be}v!==Xi&&(D=new Vx(v,t.width,t.height,o,r,a));let Ct=new Jh(R,F);function $a(w){w.preventDefault(),bs("WebGLRenderer: Context Lost."),k=!0}function Za(){bs("WebGLRenderer: Context Restored."),k=!1;let w=Be.autoReset,z=j.enabled,q=j.autoUpdate,ee=j.needsUpdate,Y=j.type;Ya(),Be.autoReset=w,j.enabled=z,j.autoUpdate=q,j.needsUpdate=ee,j.type=Y}function kn(w){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function rp(w){let z=w.target;z.removeEventListener("dispose",rp),(function(q){(function(ee){let Y=xe.get(ee).programs;Y!==void 0&&(Y.forEach(function(ge){Ke.releaseProgram(ge)}),ee.isShaderMaterial&&Ke.releaseShaderCache(ee))})(q),xe.remove(q)})(z)}function ap(w,z,q,ee){N!==null&&w.isNodeMaterial&&N.setObject(ee,w),y===!0&&ne.setState(w,q,!1),w.transparent===!0&&w.side===Pt&&w.forceSinglePass===!1?(w.side=Ft,w.needsUpdate=!0,Qa(w,z,ee),w.side=cn,w.needsUpdate=!0,Qa(w,z,ee),w.side=Pt):Qa(w,z,ee)}this.xr=Ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=pe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(w){w!==void 0&&(Se=w,this.setSize(Ee,de,!1))},this.getSize=function(w){return w.set(Ee,de)},this.setSize=function(w,z,q=!0){Ct.isPresenting?Le("WebGLRenderer: Can't change size while VR device is presenting."):(Ee=w,de=z,t.width=Math.floor(w*Se),t.height=Math.floor(z*Se),q===!0&&(t.style.width=w+"px",t.style.height=z+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,z))},this.getDrawingBufferSize=function(w){return w.set(Ee*Se,de*Se).floor()},this.setDrawingBufferSize=function(w,z,q){Ee=w,de=z,Se=q,t.width=Math.floor(w*q),t.height=Math.floor(z*q),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(v!==Xi){if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])}else Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(w){return w.copy(Ae)},this.getViewport=function(w){return w.copy(te)},this.setViewport=function(w,z,q,ee){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,z,q,ee),re.viewport(Ae.copy(te).multiplyScalar(Q()).round())},this.getScissor=function(w){return w.copy(le)},this.setScissor=function(w,z,q,ee){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,z,q,ee),re.scissor($.copy(le).multiplyScalar(Q()).round())},this.getScissorTest=function(){return P},this.setScissorTest=function(w){re.setScissorTest(P=w)},this.setOpaqueSort=function(w){Oe=w},this.setTransparentSort=function(w){Ie=w},this.getClearColor=function(w){return w.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,q=!0){let ee=0;if(w){let Y=!1;if(H!==null){let ge=H.texture.format;Y=g.has(ge)}if(Y){let ge=H.texture.type,Me=f.has(ge),Te=oe.getClearColor(),Re=oe.getClearAlpha(),ze=Te.r,at=Te.g,ut=Te.b;Me?(b[0]=ze,b[1]=at,b[2]=ut,b[3]=Re,F.clearBufferuiv(F.COLOR,0,b)):(_[0]=ze,_[1]=at,_[2]=ut,_[3]=Re,F.clearBufferiv(F.COLOR,0,_))}else ee|=F.COLOR_BUFFER_BIT}z&&(ee|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(ee|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&F.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){t.removeEventListener("webglcontextlost",$a,!1),t.removeEventListener("webglcontextrestored",Za,!1),t.removeEventListener("webglcontextcreationerror",kn,!1),oe.dispose(),dt.dispose(),V.dispose(),ye.dispose(),xe.dispose(),ot.dispose(),De.dispose(),be.dispose(),Tt.dispose(),fi.dispose(),Ke.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",sp),Ct.removeEventListener("sessionend",op),dr.stop()},this.renderBufferDirect=function(w,z,q,ee,Y,ge){z===null&&(z=Z);let Me=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Te=(function(rt,xt,Xt,He,qe){xt.isScene!==!0&&(xt=Z),ye.resetTextureUnits();let zi=xt.fog,Rc=He.isMeshStandardMaterial||He.isMeshLambertMaterial||He.isMeshPhongMaterial?xt.environment:null,es=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:et.workingColorSpace,ts=He.isMeshStandardMaterial||He.isMeshLambertMaterial&&!He.envMap||He.isMeshPhongMaterial&&!He.envMap,en=ot.get(He.envMap||Rc,ts),Yr=He.vertexColors===!0&&!!Xt.attributes.color&&Xt.attributes.color.itemSize===4,bn=!!Xt.attributes.tangent&&(!!He.normalMap||He.anisotropy>0),Cc=!!Xt.morphAttributes.position,$r=!!Xt.morphAttributes.normal,l0=!!Xt.morphAttributes.color,Pc=un;He.toneMapped&&(H!==null&&H.isXRRenderTarget!==!0||(Pc=R.toneMapping));let fp=Xt.morphAttributes.position||Xt.morphAttributes.normal||Xt.morphAttributes.color,c0=fp!==void 0?fp.length:0,Ye=xe.get(He),_n=x.state.lights;if(y===!0&&(L===!0||rt!==ve)){let vt=rt===ve&&He.id===se;ne.setState(He,rt,vt)}let Bi=!1,Lc=!1;He.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==_n.state.version||qe.isBatchedMesh&&Ye.batching===!1?Bi=!0:qe.isBatchedMesh||Ye.batching!==!0?qe.isBatchedMesh&&Ye.batchingColor===!0&&qe._colorsTexture===null||qe.isBatchedMesh&&Ye.batchingColor===!1&&qe._colorsTexture!==null||qe.isInstancedMesh&&Ye.instancing===!1?Bi=!0:qe.isInstancedMesh||Ye.instancing!==!0?qe.isSkinnedMesh&&Ye.skinning===!1?Bi=!0:qe.isSkinnedMesh||Ye.skinning!==!0?qe.isInstancedMesh&&Ye.instancingColor===!0&&qe.instanceColor===null||qe.isInstancedMesh&&Ye.instancingColor===!1&&qe.instanceColor!==null||qe.isInstancedMesh&&Ye.instancingMorph===!0&&qe.morphTexture===null||qe.isInstancedMesh&&Ye.instancingMorph===!1&&qe.morphTexture!==null||Ye.envMap!==en||He.fog===!0&&Ye.fog!==zi?Bi=!0:Ye.numClippingPlanes===void 0||Ye.numClippingPlanes===ne.numPlanes&&Ye.numIntersection===ne.numIntersection?Ye.vertexAlphas!==Yr||Ye.vertexTangents!==bn||Ye.morphTargets!==Cc||Ye.morphNormals!==$r||Ye.morphColors!==l0||Ye.morphTargetsCount!==c0||Ye.numLightProbeGrids!==hp(x.state.lightProbeGridArray)?Bi=!0:Ye.outputColorSpace===es&&Ye.toneMapping===Pc||(Lc=!0):Bi=!0:Bi=!0:Bi=!0:Bi=!0:(Bi=!0,Ye.__version=He.version);let Gn=Ye.currentProgram;Bi!==!0&&Lc!==!0||(Gn=Lc===!0?(function(vt,Li,ki,ns,vp){let pr=xe.get(vt),bp=pr.currentProgram.id+","+ns+","+vp,rs=pr.programVariants.get(bp);return rs===void 0?(rs=Qa(vt,Li,ki),pr.programVariants.set(bp,rs)):(pr.currentProgram=rs,pr.uniformsList=null,pr.outputColorSpace=ns,pr.toneMapping=vp),rs})(He,xt,qe,es,Pc):Qa(He,xt,qe),N&&He.isNodeMaterial&&N.onUpdateProgram(He,Gn,Ye));let gp=!1,is=!1,Ic=!1,yt=Gn.getUniforms(),Ci=Ye.uniforms;if(re.useProgram(Gn.program)&&(gp=!0,is=!0,Ic=!0),He.id!==se&&(se=He.id,is=!0),gp||ve!==rt){re.buffers.depth.getReversed()&&rt.reversedDepth!==!0&&(rt._reversedDepth=!0,rt.updateProjectionMatrix()),yt.setValue(F,"projectionMatrix",rt.projectionMatrix),yt.setValue(F,"viewMatrix",rt.matrixWorldInverse);let vt=yt.map.cameraPosition;vt!==void 0&&vt.setValue(F,O.setFromMatrixPosition(rt.matrixWorld)),fe.logarithmicDepthBuffer&&yt.setValue(F,"logDepthBufFC",2/(Math.log(rt.far+1)/Math.LN2)),(He.isMeshPhongMaterial||He.isMeshToonMaterial||He.isMeshLambertMaterial||He.isMeshBasicMaterial||He.isMeshStandardMaterial||He.isShaderMaterial)&&yt.setValue(F,"isOrthographic",rt.isOrthographicCamera===!0),ve!==rt&&(ve=rt,is=!0,Ic=!0)}if(Ye.needsLights&&(_n.state.sunShadowMap.length>0&&yt.setValue(F,"sunShadowMap",_n.state.sunShadowMap,ye),_n.state.directionalShadowMap.length>0&&yt.setValue(F,"directionalShadowMap",_n.state.directionalShadowMap,ye),_n.state.spotShadowMap.length>0&&yt.setValue(F,"spotShadowMap",_n.state.spotShadowMap,ye),_n.state.pointShadowMap.length>0&&yt.setValue(F,"pointShadowMap",_n.state.pointShadowMap,ye)),qe.isSkinnedMesh){yt.setOptional(F,qe,"bindMatrix"),yt.setOptional(F,qe,"bindMatrixInverse");let vt=qe.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),yt.setValue(F,"boneTexture",vt.boneTexture,ye))}qe.isBatchedMesh&&(yt.setOptional(F,qe,"batchingTexture"),yt.setValue(F,"batchingTexture",qe._matricesTexture,ye),yt.setOptional(F,qe,"batchingIdTexture"),yt.setValue(F,"batchingIdTexture",qe._indirectTexture,ye),yt.setOptional(F,qe,"batchingColorTexture"),qe._colorsTexture!==null&&yt.setValue(F,"batchingColorTexture",qe._colorsTexture,ye));let Dc=Xt.morphAttributes;if(Dc.position===void 0&&Dc.normal===void 0&&Dc.color===void 0||ue.update(qe,Xt,Gn),(is||Ye.receiveShadow!==qe.receiveShadow)&&(Ye.receiveShadow=qe.receiveShadow,yt.setValue(F,"receiveShadow",qe.receiveShadow)),(He.isMeshStandardMaterial||He.isMeshLambertMaterial||He.isMeshPhongMaterial)&&He.envMap===null&&xt.environment!==null&&(Ci.envMapIntensity.value=xt.environmentIntensity),Ci.dfgLUT!==void 0&&(Ci.dfgLUT.value=S1()),is){if(yt.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ye.needsLights&&(yi=Ic,(Pi=Ci).ambientLightColor.needsUpdate=yi,Pi.lightProbe.needsUpdate=yi,Pi.sunLights.needsUpdate=yi,Pi.sunLightShadows.needsUpdate=yi,Pi.directionalLights.needsUpdate=yi,Pi.directionalLightShadows.needsUpdate=yi,Pi.pointLights.needsUpdate=yi,Pi.pointLightShadows.needsUpdate=yi,Pi.spotLights.needsUpdate=yi,Pi.spotLightShadows.needsUpdate=yi,Pi.rectAreaLights.needsUpdate=yi,Pi.hemisphereLights.needsUpdate=yi),zi&&He.fog===!0&&bt.refreshFogUniforms(Ci,zi),bt.refreshMaterialUniforms(Ci,He,Se,de,x.state.transmissionRenderTarget[rt.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let vt=S,Li=0;for(let ki of x.state.lightProbeGridArray)ki.texture!==null&&(vt.textures[Li]=ki.texture,vt.min[Li]=ki.boundingBox.min,vt.max[Li]=ki.boundingBox.max,vt.resolution[Li]=ki.resolution,Li++);for(let ki in vt)vt[ki].length=Li;Ci.probesSH.value=vt.textures,Ci.probesMin.value=vt.min,Ci.probesMax.value=vt.max,Ci.probesResolution.value=vt.resolution}Oa.upload(F,dp(Ye),Ci,ye)}var Pi,yi;if(He.isShaderMaterial&&He.uniformsNeedUpdate===!0&&(Oa.upload(F,dp(Ye),Ci,ye),He.uniformsNeedUpdate=!1),He.isSpriteMaterial&&yt.setValue(F,"center",qe.center),yt.setValue(F,"modelViewMatrix",qe.modelViewMatrix),yt.setValue(F,"normalMatrix",qe.normalMatrix),yt.setValue(F,"modelMatrix",qe.matrixWorld),He.uniformsGroups!==void 0){let vt=He.uniformsGroups;for(let Li=0,ki=vt.length;Li<ki;Li++){let ns=vt[Li];fi.update(ns,Gn),fi.bind(ns,Gn)}}return Gn})(w,z,q,ee,Y);re.setMaterial(ee,Me);let Re=q.index,ze=1;if(ee.wireframe===!0){if(Re=be.getWireframeAttribute(q),Re===void 0)return;ze=2}let at=q.drawRange,ut=q.attributes.position,Ce=at.start*ze,nt=(at.start+at.count)*ze;ge!==null&&(Ce=Math.max(Ce,ge.start*ze),nt=Math.min(nt,(ge.start+ge.count)*ze)),Re!==null?(Ce=Math.max(Ce,0),nt=Math.min(nt,Re.count)):ut!=null&&(Ce=Math.max(Ce,0),nt=Math.min(nt,ut.count));let jt=nt-Ce;if(jt<0||jt===1/0)return;let Et;Tt.setup(Y,ee,Te,q,Re);let wt=we;if(Re!==null&&(Et=it.get(Re),wt=Pe,wt.setIndex(Et)),Y.isMesh)ee.wireframe===!0?(re.setLineWidth(ee.wireframeLinewidth*Q()),wt.setMode(F.LINES)):wt.setMode(F.TRIANGLES);else if(Y.isLine){let rt=ee.linewidth;rt===void 0&&(rt=1),re.setLineWidth(rt*Q()),Y.isLineSegments?wt.setMode(F.LINES):Y.isLineLoop?wt.setMode(F.LINE_LOOP):wt.setMode(F.LINE_STRIP)}else Y.isPoints?wt.setMode(F.POINTS):Y.isSprite&&wt.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))wt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let rt=Y._multiDrawStarts,xt=Y._multiDrawCounts,Xt=Y._multiDrawCount,He=Re?it.get(Re).bytesPerElement:1,qe=xe.get(ee).currentProgram.getUniforms();for(let zi=0;zi<Xt;zi++)qe.setValue(F,"_gl_DrawID",zi),wt.render(rt[zi]/He,xt[zi])}else if(Y.isInstancedMesh)wt.renderInstances(Ce,jt,Y.count);else if(q.isInstancedBufferGeometry){let rt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,xt=Math.min(q.instanceCount,rt);wt.renderInstances(Ce,jt,xt)}else wt.render(Ce,jt)},this.compile=function(w,z,q=null){q===null&&(q=w),N!==null&&N.renderStart(w,z,q),x=V.get(q),x.init(z),C.push(x),q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),w!==q&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),x.setupLights(),N!==null&&N.updateLights(x.state.lightsArray),L=this.localClippingEnabled,y=ne.init(this.clippingPlanes,L),y===!0&&ne.setGlobalState(this.clippingPlanes,z),N!==null&&j.render(x.state.shadowsArray,q,z);let ee=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ge=Y.material;if(ge)if(Array.isArray(ge))for(let Me=0;Me<ge.length;Me++){let Te=ge[Me];ap(Te,q,z,Y),ee.add(Te)}else ap(ge,q,z,Y),ee.add(ge)}),x=C.pop(),N!==null&&N.renderEnd(),ee},this.compileAsync=function(w,z,q=null){let ee=this.compile(w,z,q);return new Promise(Y=>{function ge(){ee.forEach(function(Me){let Te=xe.get(Me).currentProgram;(Te===void 0||Te.isReady())&&ee.delete(Me)}),ee.size!==0?setTimeout(ge,10):Y(w)}pe.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let wc=null;function sp(){dr.stop()}function op(){dr.start()}let dr=new wf;function Ac(w,z,q,ee){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)x.pushLight(w),w.castShadow&&x.pushShadow(w);else if(w.isSprite){let ge=z.isArrayCamera?T:X;if(!w.frustumCulled||w.intersectsFrustum(ge)){ee&&W.setFromMatrixPosition(w.matrixWorld).applyMatrix4(B);let Me=De.update(w),Te=w.material;Te.visible&&M.push(w,Me,Te,q,W.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let ge=z.isArrayCamera?T:X;if(!w.frustumCulled||w.intersectsFrustum(ge)){let Me=De.update(w),Te=w.material;if(ee&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),W.copy(w.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),W.copy(Me.boundingSphere.center)),W.applyMatrix4(w.matrixWorld).applyMatrix4(B)),Array.isArray(Te)){let Re=Me.groups;for(let ze=0,at=Re.length;ze<at;ze++){let ut=Re[ze],Ce=Te[ut.materialIndex];Ce&&Ce.visible&&M.push(w,Me,Ce,q,W.z,ut,z)}}else Te.visible&&M.push(w,Me,Te,q,W.z,null,z)}}}let Y=w.children;for(let ge=0,Me=Y.length;ge<Me;ge++)Ac(Y[ge],z,q,ee)}function lp(w,z,q,ee){let{opaque:Y,transmissive:ge,transparent:Me}=w;x.setupLightsView(q),y===!0&&ne.setGlobalState(R.clippingPlanes,q),ee&&re.viewport(Ae.copy(ee)),Y.length>0&&vo(Y,z,q),ge.length>0&&vo(ge,z,q),Me.length>0&&vo(Me,z,q),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function cp(w,z,q,ee){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[ee.id]===void 0){let ut=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[ee.id]=new Ti(1,1,{generateMipmaps:!0,type:ut?hn:Xi,minFilter:wi,samples:Math.max(4,fe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let Y=x.state.transmissionRenderTarget[ee.id],ge=ee.viewport||Ae;Y.setSize(ge.z*R.transmissionResolutionScale,ge.w*R.transmissionResolutionScale);let Me=R.getRenderTarget(),Te=R.getActiveCubeFace(),Re=R.getActiveMipmapLevel();R.setRenderTarget(Y),R.getClearColor(me),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),I&&oe.render(q);let ze=R.toneMapping;R.toneMapping=un;let at=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),x.setupLightsView(ee),y===!0&&ne.setGlobalState(R.clippingPlanes,ee),vo(w,q,ee),ye.updateMultisampleRenderTarget(Y),ye.updateRenderTargetMipmap(Y),pe.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Ce=0,nt=z.length;Ce<nt;Ce++){let jt=z[Ce],{object:Et,geometry:wt,material:rt,group:xt}=jt;if(rt.side===Pt&&Et.layers.test(ee.layers)){let Xt=rt.side;rt.side=Ft,rt.needsUpdate=!0,up(Et,q,ee,wt,rt,xt),rt.side=Xt,rt.needsUpdate=!0,ut=!0}}ut===!0&&(ye.updateMultisampleRenderTarget(Y),ye.updateRenderTargetMipmap(Y))}R.setRenderTarget(Me,Te,Re),R.setClearColor(me,he),at!==void 0&&(ee.viewport=at),R.toneMapping=ze}function vo(w,z,q){let ee=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,ge=w.length;Y<ge;Y++){let Me=w[Y],{object:Te,geometry:Re,group:ze}=Me,at=Me.material;at.allowOverride===!0&&ee!==null&&(at=ee),Te.layers.test(q.layers)&&up(Te,z,q,Re,at,ze)}}function up(w,z,q,ee,Y,ge){N!==null&&Y.isNodeMaterial&&N.setObject(w,Y),w.onBeforeRender(R,z,q,ee,Y,ge),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(R,z,q,ee,w,ge),Y.transparent===!0&&Y.side===Pt&&Y.forceSinglePass===!1?(Y.side=Ft,Y.needsUpdate=!0,R.renderBufferDirect(q,z,ee,Y,w,ge),Y.side=cn,Y.needsUpdate=!0,R.renderBufferDirect(q,z,ee,Y,w,ge),Y.side=Pt):R.renderBufferDirect(q,z,ee,Y,w,ge),w.onAfterRender(R,z,q,ee,Y,ge)}function hp(w){let z=0;for(let q of w)q.texture!==null&&z++;return z}function Qa(w,z,q){z.isScene!==!0&&(z=Z);let ee=xe.get(w),Y=x.state.lights,ge=x.state.shadowsArray,Me=Y.state.version,Te=Ke.getParameters(w,Y.state,ge,z,q,x.state.lightProbeGridArray),Re=Ke.getProgramCacheKey(Te),ze=ee.programs;ee.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,ee.fog=z.fog;let at=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ee.envMap=ot.get(w.envMap||ee.environment,at),ee.envMapRotation=ee.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",rp),ze=new Map,ee.programs=ze,ee.programVariants=new Map);let ut=ze.get(Re);if(ut!==void 0){if(ee.currentProgram===ut&&ee.lightsStateVersion===Me)return pp(w,Te),ut}else Te.uniforms=Ke.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,q,Te),w.onBeforeCompile(Te,R),ut=Ke.acquireProgram(Te,Re),ze.set(Re,ut),ee.uniforms=Te.uniforms;let Ce=ee.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(Ce.clippingPlanes=ne.uniform),pp(w,Te),ee.needsLights=(function(nt){return nt.isMeshLambertMaterial||nt.isMeshToonMaterial||nt.isMeshPhongMaterial||nt.isMeshStandardMaterial||nt.isShadowMaterial||nt.isShaderMaterial&&nt.lights===!0})(w),ee.lightsStateVersion=Me,ee.needsLights&&(Ce.ambientLightColor.value=Y.state.ambient,Ce.lightProbe.value=Y.state.probe,Ce.sunLights.value=Y.state.sun,Ce.sunLightShadows.value=Y.state.sunShadow,Ce.directionalLights.value=Y.state.directional,Ce.directionalLightShadows.value=Y.state.directionalShadow,Ce.spotLights.value=Y.state.spot,Ce.spotLightShadows.value=Y.state.spotShadow,Ce.rectAreaLights.value=Y.state.rectArea,Ce.ltc_1.value=Y.state.rectAreaLTC1,Ce.ltc_2.value=Y.state.rectAreaLTC2,Ce.pointLights.value=Y.state.point,Ce.pointLightShadows.value=Y.state.pointShadow,Ce.hemisphereLights.value=Y.state.hemi,Ce.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ce.sunShadowCascade.value=Y.state.sunShadowCascade,Ce.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ce.spotLightMatrix.value=Y.state.spotLightMatrix,Ce.spotLightMap.value=Y.state.spotLightMap,Ce.pointShadowMatrix.value=Y.state.pointShadowMatrix),ee.numLightProbeGrids=hp(x.state.lightProbeGridArray),ee.currentProgram=ut,ee.uniformsList=null,ut}function dp(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=Oa.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function pp(w,z){let q=xe.get(w);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function mp(w){let z=xe.get(w);return z.__readFormat===w.format&&z.__readType===w.type||(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=fe.textureFormatReadable(w.format),z.__typeReadable=fe.textureTypeReadable(w.type)),z}dr.setAnimationLoop(function(w){wc&&wc(w)}),typeof self<"u"&&dr.setContext(self),this.setAnimationLoop=function(w){wc=w,Ct.setAnimationLoop(w),w===null?dr.stop():dr.start()},Ct.addEventListener("sessionstart",sp),Ct.addEventListener("sessionend",op),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0)return void Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(k===!0)return;N!==null&&N.renderStart(w,z);let q=Ct.enabled===!0&&Ct.isPresenting===!0,ee=D!==null&&(H===null||q)&&D.begin(R,H);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Ct.enabled!==!0||Ct.isPresenting!==!0||D!==null&&D.isCompositing()!==!1||(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(z),z=Ct.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,z,H),x=V.get(w,C.length),x.init(z),x.state.textureUnits=ye.getTextureUnits(),C.push(x),B.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?T.setFromArrayCamera(z):X.setFromProjectionMatrix(B,wh,z.reversedDepth),L=this.localClippingEnabled,y=ne.init(this.clippingPlanes,L),M=dt.get(w,E.length),M.init(),E.push(M),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let ge=R.xr.getDepthSensingMesh();ge!==null&&Ac(ge,z,-1/0,R.sortObjects)}Ac(w,z,0,R.sortObjects),M.finish(),N!==null&&N.updateLights(x.state.lightsArray),R.sortObjects===!0&&M.sort(Oe,Ie),I=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,I&&oe.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),y===!0&&ne.beginShadows();let Y=x.state.shadowsArray;if(j.render(Y,w,z),y===!0&&ne.endShadows(),(ee&&D.hasRenderPass())===!1){let ge=M.opaque,Me=M.transmissive;if(x.setupLights(),z.isArrayCamera){let Te=z.cameras;if(Me.length>0)for(let Re=0,ze=Te.length;Re<ze;Re++)cp(ge,Me,w,Te[Re]);I&&oe.render(w);for(let Re=0,ze=Te.length;Re<ze;Re++){let at=Te[Re];lp(M,w,at,at.viewport)}}else Me.length>0&&cp(ge,Me,w,z),I&&oe.render(w),lp(M,w,z)}H!==null&&U===0&&(ye.updateMultisampleRenderTarget(H),ye.updateRenderTargetMipmap(H)),ee&&D.end(R),w.isScene===!0&&w.onAfterRender(R,w,z),Tt.resetDefaultState(),se=-1,ve=null,C.pop(),C.length>0?(x=C[C.length-1],ye.setTextureUnits(x.state.textureUnits),y===!0&&ne.setGlobalState(R.clippingPlanes,x.state.camera)):x=null,E.pop(),M=E.length>0?E[E.length-1]:null,N!==null&&N.renderEnd()},this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,z,q){let ee=xe.get(w);ee.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),xe.get(w.texture).__webglTexture=z,xe.get(w.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let q=xe.get(w);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,q=0){H=w,K=z,U=q;let ee=null,Y=!1,ge=!1;if(w){let Me=xe.get(w);if(Me.__useDefaultFramebuffer!==void 0)return re.bindFramebuffer(F.FRAMEBUFFER,Me.__webglFramebuffer),Ae.copy(w.viewport),$.copy(w.scissor),ce=w.scissorTest,re.viewport(Ae),re.scissor($),re.setScissorTest(ce),void(se=-1);if(Me.__webglFramebuffer===void 0)ye.setupRenderTarget(w);else if(Me.__hasExternalTextures)ye.rebindTextures(w,xe.get(w.texture).__webglTexture,xe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ze=w.depthTexture;if(Me.__boundDepthTexture!==ze){if(ze!==null&&xe.has(ze)&&(w.width!==ze.image.width||w.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(w)}}let Te=w.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ge=!0);let Re=xe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(ee=Array.isArray(Re[z])?Re[z][q]:Re[z],Y=!0):ee=w.samples>0&&ye.useMultisampledRTT(w)===!1?xe.get(w).__webglMultisampledFramebuffer:Array.isArray(Re)?Re[q]:Re,Ae.copy(w.viewport),$.copy(w.scissor),ce=w.scissorTest}else Ae.copy(te).multiplyScalar(Se).floor(),$.copy(le).multiplyScalar(Se).floor(),ce=P;if(q!==0&&(ee=G),re.bindFramebuffer(F.FRAMEBUFFER,ee)&&re.drawBuffers(w,ee),re.viewport(Ae),re.scissor($),re.setScissorTest(ce),Y){let Me=xe.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,Me.__webglTexture,q)}else if(ge){let Me=z;for(let Te=0;Te<w.textures.length;Te++){let Re=xe.get(w.textures[Te]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Te,Re.__webglTexture,q,Me)}}else if(w!==null&&q!==0){let Me=xe.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,q)}se=-1},this.readRenderTargetPixels=function(w,z,q,ee,Y,ge,Me,Te=0){if(!w||!w.isWebGLRenderTarget)return void Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(Re=Re[Me],Array.isArray(Re)&&(Re=Re[0])),Re){re.bindFramebuffer(F.FRAMEBUFFER,Re);try{let ze=w.textures[Te],at=ze.format,ut=ze.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Te);let Ce=mp(ze);if(Ce.__formatReadable===!1)return void Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)return void Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");z>=0&&z<=w.width-ee&&q>=0&&q<=w.height-Y&&F.readPixels(z,q,ee,Y,ke.convert(at),ke.convert(ut),ge)}finally{let ze=H!==null?xe.get(H).__webglFramebuffer:null;re.bindFramebuffer(F.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(w,z,q,ee,Y,ge,Me,Te=0){if(!w||!w.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(Re=Re[Me],Array.isArray(Re)&&(Re=Re[0])),Re){if(z>=0&&z<=w.width-ee&&q>=0&&q<=w.height-Y){re.bindFramebuffer(F.FRAMEBUFFER,Re);let ze=w.textures[Te],at=ze.format,ut=ze.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Te);let Ce=mp(ze);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,nt),F.bufferData(F.PIXEL_PACK_BUFFER,ge.byteLength,F.STREAM_READ),F.readPixels(z,q,ee,Y,ke.convert(at),ke.convert(ut),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let jt=H!==null?xe.get(H).__webglFramebuffer:null;re.bindFramebuffer(F.FRAMEBUFFER,jt);let Et=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Jm(F,Et,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,nt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ge),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(nt),F.deleteSync(Et),ge}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,z=null,q=0){let ee=Math.pow(2,-q),Y=Math.floor(w.image.width*ee),ge=Math.floor(w.image.height*ee),Me=z!==null?z.x:0,Te=z!==null?z.y:0;ye.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Me,Te,Y,ge),re.unbindTexture()},this.copyTextureToTexture=function(w,z,q=null,ee=null,Y=0,ge=0){let Me,Te,Re,ze,at,ut,Ce,nt,jt,Et=w.isCompressedTexture?w.mipmaps[ge]:w.image;if(q!==null)Me=q.max.x-q.min.x,Te=q.max.y-q.min.y,Re=q.isBox3?q.max.z-q.min.z:1,ze=q.min.x,at=q.min.y,ut=q.isBox3?q.min.z:0;else{let en=Math.pow(2,-Y);Me=Math.floor(Et.width*en),Te=Math.floor(Et.height*en),Re=w.isDataArrayTexture?Et.depth:w.isData3DTexture?Math.floor(Et.depth*en):1,ze=0,at=0,ut=0}ee!==null?(Ce=ee.x,nt=ee.y,jt=ee.z):(Ce=0,nt=0,jt=0);let wt=ke.convert(z.format),rt=ke.convert(z.type),xt;z.isData3DTexture?(ye.setTexture3D(z,0),xt=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ye.setTexture2DArray(z,0),xt=F.TEXTURE_2D_ARRAY):(ye.setTexture2D(z,0),xt=F.TEXTURE_2D),re.activeTexture(F.TEXTURE0),re.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),re.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),re.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);let Xt=re.getParameter(F.UNPACK_ROW_LENGTH),He=re.getParameter(F.UNPACK_IMAGE_HEIGHT),qe=re.getParameter(F.UNPACK_SKIP_PIXELS),zi=re.getParameter(F.UNPACK_SKIP_ROWS),Rc=re.getParameter(F.UNPACK_SKIP_IMAGES);re.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),re.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),re.pixelStorei(F.UNPACK_SKIP_PIXELS,ze),re.pixelStorei(F.UNPACK_SKIP_ROWS,at),re.pixelStorei(F.UNPACK_SKIP_IMAGES,ut);let es=w.isDataArrayTexture||w.isData3DTexture,ts=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let en=xe.get(w),Yr=xe.get(z),bn=xe.get(en.__renderTarget),Cc=xe.get(Yr.__renderTarget);re.bindFramebuffer(F.READ_FRAMEBUFFER,bn.__webglFramebuffer),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,Cc.__webglFramebuffer);for(let $r=0;$r<Re;$r++)es&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xe.get(w).__webglTexture,Y,ut+$r),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xe.get(z).__webglTexture,ge,jt+$r)),F.blitFramebuffer(ze,at,ze+Me,at+Te,Ce,nt,Ce+Me,nt+Te,F.DEPTH_BUFFER_BIT,F.NEAREST);re.bindFramebuffer(F.READ_FRAMEBUFFER,null),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||xe.has(w)){let en=xe.get(w),Yr=xe.get(z);re.bindFramebuffer(F.READ_FRAMEBUFFER,J),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,ie);for(let bn=0;bn<Re;bn++)es?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,en.__webglTexture,Y,ut+bn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,en.__webglTexture,Y),ts?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yr.__webglTexture,ge,jt+bn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yr.__webglTexture,ge),Y!==0?F.blitFramebuffer(ze,at,ze+Me,at+Te,Ce,nt,Ce+Me,nt+Te,F.COLOR_BUFFER_BIT,F.NEAREST):ts?F.copyTexSubImage3D(xt,ge,Ce,nt,jt+bn,ze,at,Me,Te):F.copyTexSubImage2D(xt,ge,Ce,nt,ze,at,Me,Te);re.bindFramebuffer(F.READ_FRAMEBUFFER,null),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ts?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(xt,ge,Ce,nt,jt,Me,Te,Re,wt,rt,Et.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(xt,ge,Ce,nt,jt,Me,Te,Re,wt,Et.data):F.texSubImage3D(xt,ge,Ce,nt,jt,Me,Te,Re,wt,rt,Et):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ge,Ce,nt,Me,Te,wt,rt,Et.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ge,Ce,nt,Et.width,Et.height,wt,Et.data):F.texSubImage2D(F.TEXTURE_2D,ge,Ce,nt,Me,Te,wt,rt,Et);re.pixelStorei(F.UNPACK_ROW_LENGTH,Xt),re.pixelStorei(F.UNPACK_IMAGE_HEIGHT,He),re.pixelStorei(F.UNPACK_SKIP_PIXELS,qe),re.pixelStorei(F.UNPACK_SKIP_ROWS,zi),re.pixelStorei(F.UNPACK_SKIP_IMAGES,Rc),ge===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&F.generateMipmap(xt),re.unbindTexture()},this.initRenderTarget=function(w){xe.get(w).__webglFramebuffer===void 0&&ye.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ye.setTextureCube(w,0):w.isData3DTexture?ye.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ye.setTexture2DArray(w,0):ye.setTexture2D(w,0),re.unbindTexture()},this.resetState=function(){K=0,U=0,H=null,re.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var $h="codice-ajustes",ec=(...n)=>e=>n.includes(e),tc=n=>typeof n=="boolean",$i={estiloMano:{grupo:"mano",omision:"holograma",valida:ec("suave","cristal","holograma"),texto:"suave | cristal | holograma"},vibracion:{grupo:"sonido",omision:!0,valida:tc,texto:"true | false · vibración corta del cel al tocar, encajar y topar"},volumen:{grupo:"sonido",omision:.6,valida:n=>typeof n=="number"&&n>=0&&n<=1,texto:"número de 0 a 1"},sonidosVetados:{grupo:"sonido",avanzado:!0,omision:[],valida:n=>Array.isArray(n)&&n.length<=200&&n.every(e=>typeof e=="string"&&/^[a-z0-9~][a-z0-9/_.~-]{0,119}$/i.test(e)),texto:"lista (hasta 200) de archivos de sonido, desde interactivos/ y sin .mp3"},calidad:{grupo:"vista",avanzado:!0,omision:"auto",valida:ec("auto","ligera","media","alta","deluxe"),texto:"auto | ligera | media | alta | deluxe · «Forzar calidad» (solo en Avanzadas, regla del 9 dic). deluxe (23 dic): lo guarda el selector de las piezas con Tlahcuilo; en las demás vale como alta"},ciudad:{grupo:"lugar",omision:null,valida:n=>n===null||typeof n=="string"&&/^[a-z0-9-]{1,60}$/.test(n),texto:"null o el id de un lugar de la tabla de lugares del motor de física (solo se recuerda en el aparato)"},altitud:{grupo:"lugar",omision:null,valida:n=>n===null||typeof n=="number"&&n>=-100&&n<=5e3,texto:"null (la de la ciudad) o metros de −100 a 5000 escritos a mano"},letraGrande:{grupo:"vista",omision:!1,valida:tc,texto:"true | false"},altoContraste:{grupo:"vista",omision:!1,valida:tc,texto:"true | false"},colores:{grupo:"vista",omision:"normal",valida:ec("normal","rojo-verde","azul-amarillo"),texto:"normal | rojo-verde | azul-amarillo (qué colores se confunden; los que son contenido, como el pH o la flama, no cambian)"},reducirMovimiento:{grupo:"vista",omision:"auto",valida:ec("auto","si","no"),texto:"auto (el del sistema) | si | no"},modoClase:{grupo:"clase",omision:!1,valida:tc,texto:"true | false · «Modo clase / Preparar para proyector»: entre otras cosas quita la mano"}},ic={volumen:"codice-volumen",estiloMano:"cv-manos-estilo"},Ff=()=>{try{return typeof localStorage<"u"?localStorage:null}catch{return null}},Ur=n=>Array.isArray(n)?n.slice():n,Uf=(n,e)=>JSON.stringify(n)===JSON.stringify(e);function Of(){let n={},e={},t=Ff();try{e=JSON.parse(t?.getItem($h)||"{}")||{}}catch{e={}}for(let[i,r]of Object.entries($i)){let a=e[i];if(i==="modoClase"&&a===void 0&&e.proyector!==void 0&&(a=e.proyector),(a===void 0||!r.valida(a))&&ic[i]&&t)try{let s=t.getItem(ic[i]);s!==null&&(a=i==="volumen"?parseFloat(s):s)}catch{}n[i]=a!==void 0&&r.valida(a)?Ur(a):Ur(r.omision)}return n}var hi=Of(),Yh=new Set;function T1(){let n=Ff();if(n)try{n.setItem($h,JSON.stringify({v:1,...hi})),n.setItem(ic.volumen,String(hi.volumen)),n.setItem(ic.estiloMano,hi.estiloMano)}catch{}}function zf(n,e){for(let t of n)for(let i of Yh)if(!i.clave||i.clave===t.clave)try{i.fn({...t,de:e})}catch(r){console.error("ajustes: un oyente falló",r)}}function Zi(n){if(!$i[n])throw new Error(`ajustes: no existe «${n}». Hay: ${Object.keys($i).join(", ")}`);return Ur(hi[n])}function ir(n){let e=[];for(let[t,i]of Object.entries(n||{})){let r=$i[t];if(!r){console.warn(`ajustes: no existe «${t}»`);continue}if(!r.valida(i)){console.warn(`ajustes: «${t}» no acepta ${JSON.stringify(i)} (${r.texto})`);continue}Uf(hi[t],i)||(e.push({clave:t,valor:Ur(i),antes:hi[t]}),hi[t]=Ur(i))}return e.length&&(T1(),zf(e,"aqui")),e.map(t=>t.clave)}var ka=(n,e)=>ir({[n]:e}).length>0;function Bf(n){let e=n?[n]:Object.keys($i);return ir(Object.fromEntries(e.filter(t=>$i[t]).map(t=>[t,Ur($i[t].omision)])))}function Or(n,e){let t={fn:n,clave:e};return Yh.add(t),()=>Yh.delete(t)}function no(){let n=hi.reducirMovimiento;if(n!=="auto")return n==="si";try{return!!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches}catch{return!1}}typeof window<"u"&&window.addEventListener&&window.addEventListener("storage",n=>{if(n.key!==$h)return;let e=Of(),t=[];for(let i of Object.keys($i))Uf(e[i],hi[i])||t.push({clave:i,valor:Ur(e[i]),antes:hi[i]});hi=e,t.length&&zf(t,"otra-pestana")});function kf(n=globalThis.document?.documentElement){if(!n)return()=>{};let e=()=>{n.dataset.letraGrande=hi.letraGrande?"si":"no",n.dataset.altoContraste=hi.altoContraste?"si":"no",n.dataset.colores=hi.colores,n.dataset.movimientoReducido=no()?"si":"no",n.dataset.modoClase=hi.modoClase?"si":"no"};e();let t=Or(i=>{["letraGrande","altoContraste","colores","reducirMovimiento","modoClase"].includes(i.clave)&&e()});try{globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").addEventListener("change",e)}catch{}return t}var Xe=null,kr=null,Gf=null,Xf=null;var On=!1;var Ga=Zi("volumen");var E1=n=>n*n*1.1;function Kf(n){Ga=Math.min(1,Math.max(0,n)),Gf&&Gf.gain.setTargetAtTime(E1(Ga),Xe.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(Ga*100)&&(e.value=String(Math.round(Ga*100)))}function w1(n){Kf(n),ka("volumen",Ga)}Or(n=>Kf(n.valor),"volumen");var Jf=()=>On;var A1=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href);var ja={},ao={},oo={},R1=.2;function C1(n){let e=n.getChannelData(0),t=Math.max(1,Math.round(n.sampleRate*.03)),i=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];i=Math.max(i,Math.sqrt(a/t))}return i>1e-4?Math.min(4,R1/i):1}var Yf={},ro={};function P1(n){let e=n.getChannelData(0),t=n.sampleRate,i=Math.max(1,Math.round(t*.005)),r=Math.floor(e.length/i),a=new Float32Array(r),s=0;for(let m=0;m<r;m++){let p=0;for(let d=m*i;d<(m+1)*i;d++)p+=e[d]*e[d];a[m]=Math.sqrt(p/i),s=Math.max(s,a[m])}let o=s*.02,l=18,c=[],u=-1,h=0;for(let m=0;m<=r;m++)if(m<r&&a[m]>o)u<0&&(u=m),h=0;else if(u>=0&&(++h>=l||m===r)){let d=m-h+1;(d-u)*.005>=.012&&c.push([Math.max(0,u-1)*.005,(d-u+3)*.005]),u=-1,h=0}return c.length>1?c:null}function L1(n){let e=Yf[n];if(!e)return null;let t=Math.floor(Math.random()*(e.length-1));return t>=(ro[n]??-1)&&ro[n]!==void 0&&t++,ro[n]=t%e.length,e[ro[n]]}var I1=new URL("../",new URL("../../kit/sonido.js",import.meta.url).href);var D1={},N1=n=>n.includes("/")?new URL(n+".mp3",I1):new URL(n+".mp3",A1),nd=n=>D1[n]||rc[n]?.archivo;var F1=!1,U1=null;function O1(n){return!n||ja[n]||Qh[n]?Qh[n]:Qh[n]=fetch(N1(n)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,i)=>Xe.decodeAudioData(e,t,i))).then(e=>{ja[n]=e,oo[n]=C1(e);let t=P1(e);t&&(Yf[n]=t),(window.__sonidosReales||(window.__sonidosReales=[])).push(n);for(let i of Object.keys(ao))tg(i)}).catch(()=>{})}var Qh={};var rc={};function $f(n,e){for(let[t,i]of Object.entries(e))rc[`${n}/${t}`]={gan:.7,cada:70,varia:.06,...i},F1&&Xe&&(U1||Promise.resolve()).then(()=>O1(nd(`${n}/${t}`)))}var Vf=1;function Zf(n,e=1){let t=rc[n];if(!t)return;if(t.continuo){Qf(n,e);return}if(!di(n,t.cada))return;ni(n);let i=Math.min(1,Math.max(0,e)),r=1-t.varia/2+Math.random()*t.varia;t.varia&&Math.abs(r-Vf)<t.varia*.15&&(r+=(r<1?1:-1)*t.varia*.3),Vf=r,!fn(nd(n),{gan:t.gan*(.45+.55*i)*(t.varia?.88+Math.random()*.24:1),tono:r,toma:!0})&&t.respaldo&&Hf[t.respaldo]&&(td[t.respaldo]=-1e9,Hf[t.respaldo](i))}var so={},ed={},nc=0;function z1(n){if(ed[n])return ed[n];let e=ja[n];if(!e||e.duration<.6)return null;let t=e.sampleRate,i=e.getChannelData(0),r=Math.round(t*.06),a=i.length-2*r,s=Math.min(Math.round(t*.25),a>>2),o=a-s,l=Xe.createBuffer(1,o,t),c=l.getChannelData(0);for(let u=0;u<o;u++)c[u]=i[r+u];for(let u=0;u<s;u++){let h=u/s;c[u]=i[r+u]*Math.sin(h*Math.PI/2)+i[r+o+u]*Math.cos(h*Math.PI/2)}return ed[n]=l}function Qf(n,e=.5){let t=rc[n];if(!t||!On||!Xe||Xe.state==="closed")return;let i=Math.min(1,Math.max(0,e)),r=Xe.currentTime,a=so[n];if(!a){let s=nd(n),o=z1(s),l=Xe.createBufferSource(),c=Xe.createGain();if(l.loop=!0,o)l.buffer=o,l.connect(c),a={f:l,g:c,real:!0,k:oo[s]||1};else{let u=Xe.createBiquadFilter();l.buffer=Xf,u.type="bandpass",u.frequency.value=t.tono||900,u.Q.value=1.1,l.connect(u).connect(c),a={f:l,g:c,real:!1,k:.35}}c.gain.setValueAtTime(1e-4,r),c.connect(kr),l.start(r,Math.random()*(a.real?l.buffer.duration*.9:.5)),so[n]=a,ni("roce:"+n)}a.t=performance.now(),a.v=i,a.g.gain.setTargetAtTime(t.gan*a.k*(.12+.88*Math.pow(i,.7)),r,.04),a.f.playbackRate.setTargetAtTime(.78+.5*i,r,.06),nc||(nc=setInterval(B1,50))}function B1(){let n=performance.now();for(let[e,t]of Object.entries(so)){let i=n-t.t;if(i>110&&!t.baja?(t.baja=!0,t.g.gain.setTargetAtTime(1e-4,Xe.currentTime,.05)):i<=110&&(t.baja=!1),i>600||!On){try{t.f.stop()}catch{}t.g.disconnect(),delete so[e]}}Object.keys(so).length||(clearInterval(nc),nc=0)}var jf={};function eg(n,e,t){let i=performance.now(),r=Math.min(.12,Math.max(.008,(i-(jf[n]??i-16))/1e3));jf[n]=i,e&&Qf(n,Math.abs(e)/r/t)}function fn(n,{gan:e=1,tono:t=1,desde:i=0,dur:r=0,cuando:a=0,toma:s=!1}={}){let o=ja[n];if(!o)return!1;if(nr>=ig)return!0;e*=oo[n]||1;let l=Xe.currentTime+a,c=Xe.createBufferSource(),u=Xe.createGain();c.buffer=o,c.playbackRate.value=t,nr++,c.onended=()=>{nr--};let h=s?L1(n):null;if(h){let m=h[1]/t;return u.gain.setValueAtTime(e,l),u.gain.setValueAtTime(e,l+Math.max(0,m-.012)),u.gain.linearRampToValueAtTime(1e-4,l+m),c.connect(u).connect(kr),c.start(l,h[0],h[1]+.01),(window.__tomas||(window.__tomas=[])).push(`${n}#${ro[n]}`),!0}return r?(u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(e,l+.04),u.gain.setValueAtTime(e,l+r-.08),u.gain.linearRampToValueAtTime(1e-4,l+r)):u.gain.value=e,c.connect(u).connect(kr),r?c.start(l,i,r+.02):c.start(l,i),!0}function ac(n,e,t=1){let i=ao[n]||(ao[n]={on:!1,vol:1,nodo:null});i.on===!!e&&i.vol===t||(i.on=!!e,i.vol=t,tg(n))}function tg(n){let e=ao[n];if(!e||!Xe)return;let t=On&&e.on&&ja[n];if(t&&!e.nodo){let i=Xe.createBufferSource(),r=Xe.createGain(),a=ja[n];i.buffer=a,i.loop=!0,i.loopStart=.15,i.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,Xe.currentTime),r.gain.setTargetAtTime(e.vol*.6*(oo[n]||1),Xe.currentTime,.12),i.connect(r).connect(kr),i.start(0,.15),e.nodo={f:i,g:r},ni("bucle:"+n)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(oo[n]||1),Xe.currentTime,.12);else if(!t&&e.nodo){let{f:i,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,Xe.currentTime,.08),i.stop(Xe.currentTime+.5)}}function ni(n){(window.__sonidos||(window.__sonidos=[])).push(n)}var ig=8,td={},nr=0;function k1(n,e){let t=performance.now();return t-(td[n]??-1e9)<e?!1:(td[n]=t,!0)}function ii(n,{f:e=2e3,q:t=3,dur:i=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=Xe.createBufferSource(),o=Xe.createBiquadFilter(),l=Xe.createGain();s.buffer=Xf,o.type=a,o.frequency.value=e,o.Q.value=t,l.gain.setValueAtTime(r,n),l.gain.exponentialRampToValueAtTime(1e-4,n+i),s.connect(o).connect(l).connect(kr),nr++,s.onended=()=>{nr--},s.start(n,Math.random()*.5,i+.02)}function zr(n,{f:e=800,dur:t=.06,gan:i=.2,forma:r="sine"}={}){let a=Xe.createOscillator(),s=Xe.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(i,n),s.gain.exponentialRampToValueAtTime(1e-4,n+t),a.connect(s).connect(kr),nr++,a.onended=()=>{nr--},a.start(n),a.stop(n+t+.02)}var di=(n,e=90)=>On&&Xe&&Xe.state!=="closed"&&nr<ig&&k1(n,e),Hf={revolver(){if(!di("revolver",150)||(ni("revolver"),fn("clic",{gan:.8,tono:.8})))return;let n=Xe.currentTime;ii(n,{f:2600,q:5,dur:.025,gan:.55}),zr(n,{f:950,dur:.045,gan:.18,forma:"triangle"}),ii(n+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(n=.5){if(!di("trinquete",45)||(ni("trinquete"),fn("perilla",{gan:.2+.25*Math.min(1,n),tono:.92+Math.random()*.16})))return;let e=Xe.currentTime;ii(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,n)})},interruptor(){if(!di("interruptor",90)||(ni("interruptor"),fn("interruptor",{gan:.8})))return;let n=Xe.currentTime;ii(n,{f:1800,q:2,dur:.02,gan:.5}),zr(n,{f:180,dur:.05,gan:.25}),ii(n+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!di("pinza",120)||(ni("pinza"),fn("clic",{gan:.6,tono:1.15})))return;let n=Xe.currentTime;ii(n,{f:3e3,q:4,dur:.02,gan:.5}),zr(n,{f:1250,dur:.07,gan:.12,forma:"triangle"}),ii(n+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!di("vidrio",200)||(ni("vidrio"),fn("vidrio",{gan:.6})))return;let n=Xe.currentTime;ii(n,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,i]of[[2390,.06,.35],[3710,.035,.25]])zr(n+.003,{f:e,dur:i,gan:t});ii(n+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!di("crujido",500))return;ni("crujido");let n=Xe.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;ii(n+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}zr(n,{f:2400,dur:.18,gan:.03})},pesa(){if(!di("pesa",90)||(ni("pesa"),fn("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let n=Xe.currentTime;ii(n,{f:1500,q:4,dur:.018,gan:.45}),zr(n,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(n=.6){if(!di("tope",120))return;ni("tope");let e=Xe.currentTime;ii(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,n),tipo:"lowpass"}),zr(e,{f:140,dur:.07,gan:.2*Math.min(1,n)})},gota(n=.5){if(!di("gota",70))return;ni("gota");let e=Xe.currentTime,t=Xe.createOscillator(),i=Xe.createGain(),r=900+900*n;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.18,e+.005),i.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(i).connect(kr),t.start(e),t.stop(e+.09)},verter(n=.5){if(!di("verter",100)||(ni("verter"),fn("agua",{gan:.25+.35*Math.min(1,n),desde:.3+Math.random()*1.6,dur:.32})))return;let e=Xe.currentTime,t=Math.min(1,n);ii(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!di("hervor",250))return;ni("hervor");let n=Xe.currentTime;for(let e=0;e<3;e++)ii(n+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(di("servir",1200)&&(ni("servir"),!fn("agua",{gan:.6,desde:.25,dur:1.4})))for(let n=0;n<6;n++)ii(Xe.currentTime+n*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!di("vertido",400))return;ni("vertido");let n=Xe.currentTime;ii(n,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};var Va=!1,Wf=0;function Br(n){Va=n,clearTimeout(Wf),n&&(Wf=setTimeout(()=>Br(!1),6e3)),id()}function id(){let n=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!n||!e)return;let t=On&&Va&&!n.hidden;if(e.hidden=!t,!t)return;let i=n.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(i.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,i.right-r)))}px`}function qf(){let n=document.getElementById("b-sonido");if(!n||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),i=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",i.type="range",i.id="volumen",i.min="0",i.max="100",i.step="5",i.value=String(Math.round(Ga*100)),i.setAttribute("aria-label","Volumen del sonido"),i.addEventListener("input",()=>{w1(+i.value/100),Br(!0)}),i.addEventListener("change",()=>{di("prueba-volumen",250)&&fn("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>n.click()),e.append(t,i,r),n.after(e),n.addEventListener("click",a=>{if(On&&!Va){a.stopImmediatePropagation(),a.preventDefault(),Br(!0);return}if(On&&Va){Br(!1);return}setTimeout(()=>Br(On),0)},!0),addEventListener("pointerdown",a=>{let s=a.target;Va&&!e.contains(s)&&!n.contains(s)&&Br(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&Va&&Br(!1)}),new MutationObserver(id).observe(n,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",id)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",qf):qf());var sc={metal:"duro",vidrio:"duro",porcelana:"duro",plastico:"duro",madera:"duro",hule:"blando",papel:"blando",tela:"blando",granos:"blando",agua:"fluido",gas:"fluido",fuego:"fuego",cerillo:"fuego",pantalla:"pantalla"},zn={"golpe suave":{clase:"efecto",prioridad:2,cada:120},golpe:{clase:"efecto",prioridad:3,cada:120},clic:{clase:"efecto",prioridad:3,cada:90},tocar:{clase:"efecto",prioridad:1,cada:90},raspar:{clase:"efecto",prioridad:3,cada:200},encender:{clase:"efecto",prioridad:4,cada:300},apagar:{clase:"efecto",prioridad:3,cada:300},gotear:{clase:"efecto",prioridad:2,cada:150},burbuja:{clase:"efecto",prioridad:1,cada:120},chapotear:{clase:"efecto",prioridad:2,cada:200},derramar:{clase:"efecto",prioridad:3,cada:300},crujir:{clase:"efecto",prioridad:4,cada:300},romper:{clase:"efecto",prioridad:5,cada:500},doblar:{clase:"efecto",prioridad:2,cada:150},estirar:{clase:"efecto",prioridad:2,cada:150},apretar:{clase:"efecto",prioridad:2,cada:150},sacudir:{clase:"efecto",prioridad:2,cada:200},aviso:{clase:"aviso",prioridad:5,cada:300},girar:{clase:"continuo",prioridad:1,cada:0},deslizar:{clase:"continuo",prioridad:1,cada:0},frotar:{clase:"continuo",prioridad:1,cada:0},verter:{clase:"continuo",prioridad:2,cada:0},burbujear:{clase:"continuo",prioridad:1,cada:0},sisear:{clase:"continuo",prioridad:2,cada:0},arder:{clase:"continuo",prioridad:1,cada:0}},G1=4,V1=2,ng=500,j1=.02,H1=1.5,rd=n=>n.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim().replace(/\s+/g," ");function rr(n){let[e,t]=typeof n=="string"?n.split("·").map(rd):[rd(n?.material||""),rd(n?.accion||"")];if(!sc[e])throw new Error(`Caquiztli: material desconocido «${e}» (en «${typeof n=="string"?n:JSON.stringify(n)}»). Hay: ${Object.keys(sc).join(", ")}`);if(!zn[t])throw new Error(`Caquiztli: acción desconocida «${t}» (en «${typeof n=="string"?n:JSON.stringify(n)}»). Hay: ${Object.keys(zn).join(", ")}`);return{material:e,accion:t}}var W1=n=>zn[n]?.clase||"efecto";function q1(n){let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}function X1(n,e){return e.accion!==n.accion?-1:e.material===n.material?4:sc[e.material]===sc[n.material]?2:0}function K1(n,e){let t=null,i=-1,r=-1;for(let a of e){let s=X1(n,a);if(s<0)continue;let o=q1(n.material+"|"+n.accion+"|"+a.archivo);(s>i||s===i&&o>r)&&(t=a,i=s,r=o)}return t?{s:t,p:i}:null}function rg(n,e,t=[]){let i=new Set(t),r=e.filter(o=>!i.has(o.archivo)),a={},s={};for(let o of Object.keys(n).sort()){let l=rr(n[o]),c=K1(l,r);a[o]=c?{archivo:c.s.archivo,material:l.material,accion:l.accion,clase:W1(l.accion),puntos:c.p,comparte:!1}:null,c&&(s[c.s.archivo]=(s[c.s.archivo]||0)+1)}for(let o of Object.values(a))o&&(o.comparte=s[o.archivo]>1);return a}function ag({reloj:n,encendido:e=()=>!0}){let t=[],i=[],r={},a=[],s={},o={},l=null,c=()=>null,u=new Map,h=()=>{let d=null;try{d=c()??null}catch{}return d!==null&&u.set(d,n()),d},m=d=>{let v=h();d.paso=v;let g=[...u].filter(([f,b])=>f!==v&&d.t-b<=H1).map(([f])=>f);return g.length&&(d.recientes=g),t.push(d),t.length>ng&&t.splice(0,t.length-ng),d},p=d=>{for(let v=i.length-1;v>=0;v--)i[v].fin<=d&&i.splice(v,1);for(;l&&l.fin<=d;){l=null;let v=a.shift();v&&(l={...v,fin:Math.max(d,v.desde)+v.dura},m({t:d,evento:v.evento,clase:"aviso",sonido:v.sonido,sono:!0,motivo:"en_cola"}),v.alSonar?.())}};return{pedir(d,{sonido:v,accion:g,dura:f=.3,cada:b,declarado:_=!0,alSonar:S}){let M=n(),x=zn[g]||zn.golpe,E=x.clase;p(M);let C={t:M,evento:d,clase:E,sonido:v,sono:!1,motivo:null};if(!_)return C.motivo="no_declarado",m(C);if(!v)return C.motivo="sin_sonido",m(C);if(!e())return C.motivo="apagado",m(C);if(E==="continuo"){let R=s[d];return s[d]=M,C.sono=!0,R!==void 0&&M-R<.25?C:m(C)}let D=(b??x.cada)/1e3;if(r[d]!==void 0&&M-r[d]<D)return C.motivo="repetido",m(C);if(E==="aviso")return l?a.length>=V1?(C.motivo="cola_llena",m(C)):(a.push({evento:d,sonido:v,dura:f,desde:M,alSonar:S}),r[d]=M,C.motivo="espera",m(C)):(l={evento:d,fin:M+f},r[d]=M,C.sono=!0,m(C));if(i.length>=G1){let R=0;for(let k=1;k<i.length;k++)i[k].prioridad<i[R].prioridad&&(R=k);if(i[R].prioridad>=x.prioridad)return C.motivo="lleno",m(C);m({t:M,evento:i[R].evento,clase:"efecto",sonido:i[R].sonido,sono:!1,motivo:"cortado"}),i.splice(R,1)}return i.push({evento:d,sonido:v,prioridad:x.prioridad,fin:M+f}),r[d]=M,C.sono=!0,m(C)},nivel(d,{sonido:v,accion:g,nivel:f}){let b=n(),_=Number.isFinite(f)?Math.min(1,Math.max(0,f)):0,S=o[d]||0,M=zn[g]?.clase||"continuo",x=_>j1;if(o[d]=x?_:0,x&&!S){let E={t:b,evento:d,clase:M,sonido:v,sono:!1,motivo:null,nivel:+_.toFixed(3)};v?e()?E.sono=!0:E.motivo="apagado":E.motivo="sin_sonido",m(E)}else!x&&S&&m({t:b,evento:d,clase:M,sonido:v,sono:!1,motivo:"termina",nivel:0});return x&&v&&e()?_:0},ponerPaso(d){c=typeof d=="function"?d:()=>null},marcarPaso(){h()},sonando(){return p(n()),{efectos:i.length,aviso:l?.evento||null,cola:a.length}},registro:()=>t.slice(),vaciar(){t=[]}}}function sg(n,e,t,i,r){let[a,s,o,l]=i,c=Number.isFinite(e)?e:0,u=o===a?c>=o?1:0:Math.min(1,Math.max(0,(c-a)/(o-a))),h=s+(l-s)*u;if(r==="continuo")return{nivel:Math.min(1,Math.max(0,h)),golpes:0};if(!(h>0)||!(t>0))return n.acum=0,{nivel:0,golpes:0};n.acum+=Math.min(h*t,4);let m=Math.floor(n.acum+1e-9);return n.acum=Math.max(0,n.acum-m),{nivel:0,golpes:m}}var Ni={"microscopio/macro.gira":"metal · girar","microscopio/micro.gira":"metal · girar","microscopio/revolver.encaja":"metal · clic","microscopio/revolver.gira":"metal · girar","microscopio/carro.desliza":"metal · deslizar","microscopio/pinza.cierra":"metal · golpe","microscopio/interruptor.cambia":"plastico · clic","microscopio/luz.gira":"plastico · girar","microscopio/diafragma.desliza":"metal · deslizar","microscopio/laminilla.toca":"vidrio · golpe suave","microscopio/objetivo.cruje":"vidrio · crujir","microscopio/aceite.gotea":"agua · gotear","estereoscopio/enfoque.gira":"plastico · girar","estereoscopio/selector.encaja":"plastico · clic","estereoscopio/tubos.desliza":"plastico · deslizar","estereoscopio/dioptrias.gira":"plastico · girar","estereoscopio/interruptor.cambia":"hule · clic","estereoscopio/placa.asienta":"plastico · golpe suave","estereoscopio/pinzas.cierra":"metal · golpe","mechero/cerillo.sale":"madera · deslizar","mechero/cerillo.raspa":"cerillo · raspar","mechero/cerillo.prende":"cerillo · encender","mechero/cerillo.cae":"madera · golpe suave","mechero/llave.gira":"metal · girar","mechero/llave.tope":"metal · golpe","mechero/collarin.gira":"metal · girar","mechero/collarin.tope":"metal · golpe","mechero/flama.enciende":"fuego · encender","mechero/flama.llamarada":"fuego · encender","mechero/flama.cala":"fuego · encender","mechero/manguera.desliza":"hule · deslizar","mechero/manguera.revisa":"hule · golpe suave","mechero/manguera.conecta":"hule · golpe suave","mechero/manguera.saca":"hule · golpe suave","mechero/fuga.sisea":"gas · sisear","mechero/sonda.mueve":"metal · clic","mechero/pinzas-crisol.cierra":"metal · golpe","mechero/capsula.asienta":"porcelana · golpe suave","mechero/capsula.cae":"porcelana · golpe","mechero/capsula.limpia":"papel · frotar","mechero/pinza-madera.cierra":"madera · golpe","mechero/pinza-madera.suelta":"madera · golpe suave","mechero/tubo.sale":"vidrio · golpe suave","mechero/tubo.asienta":"vidrio · golpe suave","mechero/tubo.hierve":"agua · burbujear","mechero/tubo.proyecta":"agua · burbuja","mechero/error.avisa":"pantalla · aviso","mechero/preparar.marca":"pantalla · tocar","mechero/gas.sale":"gas · sisear","mechero/flama.arde":"fuego · arder","mechero/alambre.chasquea":"metal · clic","separacion/error.avisa":"pantalla · aviso","separacion/pesa.encaja":"metal · clic","separacion/cuchara.toma":"granos · crujir","separacion/polvo.cae":"granos · verter","separacion/polvo.recoge":"granos · crujir","separacion/papel.vacia":"granos · verter","separacion/papel.llega":"papel · golpe suave","separacion/papel.dobla":"papel · doblar","separacion/papel.embudo":"papel · golpe suave","separacion/papel.moja":"agua · gotear","separacion/papel.tira":"papel · golpe suave","separacion/piseta.chorrea":"agua · verter","separacion/piseta.asienta":"plastico · golpe suave","separacion/probeta.asienta":"vidrio · golpe suave","separacion/probeta.tira":"agua · derramar","separacion/vaso.asienta":"vidrio · golpe suave","separacion/agua.vierte":"agua · verter","separacion/filtro.gota":"agua · gotear","separacion/agitador.mueve":"vidrio · frotar","separacion/agitador.guia":"vidrio · golpe suave","separacion/tela.pone":"metal · golpe suave","separacion/capsula.asienta":"porcelana · golpe suave","separacion/capsula.hierve":"agua · burbujear","separacion/capsula.rompe":"porcelana · romper","separacion/sal.chisporrotea":"granos · crujir","separacion/pinzas.cierra":"metal · golpe","separacion/pinzas.borde":"metal · golpe suave","balanza/pesa.desliza":"metal · deslizar","balanza/pesa.diente":"metal · clic","balanza/pesa.encaja":"metal · clic","balanza/perilla.gira":"metal · girar","balanza/perilla.tope":"metal · golpe","balanza/fiel.tope":"metal · golpe","balanza/muestra.pone":"metal · golpe suave","balanza/muestra.quita":"metal · golpe suave","balanza/recipiente.pone":"vidrio · golpe suave","balanza/base.asienta":"metal · golpe suave","balanza/base.golpe":"metal · golpe","balanza/base.recarga":"metal · golpe","balanza/base.cruje":"metal · crujir","balanza/pano.frota":"tela · frotar","termometro/agua.sirve":"agua · chapotear","termometro/agua.hierve":"agua · burbujear","termometro/agua.chasquea":"agua · burbuja","termometro/vaso.cambia":"vidrio · golpe suave","termometro/vaso.estrella":"vidrio · romper","termometro/termometro.asienta":"vidrio · golpe suave","termometro/termometro.sumerge":"agua · chapotear","termometro/termometro.fondo":"vidrio · golpe suave","termometro/termometro.estrella":"vidrio · romper","termometro/pinza.diente":"metal · clic","termometro/pinza.abajo":"metal · golpe","termometro/lectura.paralaje":"pantalla · aviso","termometro/minuto.marca":"pantalla · tocar","dinamometro/objeto.cuelga":"metal · estirar","dinamometro/objeto.platillo":"metal · golpe suave","dinamometro/objeto.mesa":"metal · golpe suave","dinamometro/resorte.suelta":"metal · estirar","dinamometro/resorte.tope":"metal · golpe","dinamometro/fiel.tope":"metal · golpe","dinamometro/tuerca.diente":"metal · clic","dinamometro/pesa.encaja":"metal · clic","dinamometro/pesa.diente":"metal · clic","dinamometro/error.avisa":"pantalla · aviso","dinamometro/respuesta.bien":"pantalla · tocar","ollin/vaso.hierve":"agua · burbujear","probeta/agua.vierte":"agua · verter","probeta/gota.cae":"agua · gotear","probeta/agua.derrama":"agua · derramar","probeta/probeta.inclina":"vidrio · deslizar","probeta/probeta.asienta":"vidrio · golpe suave","probeta/probeta.rompe":"vidrio · romper","probeta/solido.golpea":"vidrio · golpe","probeta/solido.resbala":"vidrio · golpe suave","probeta/solido.sale":"vidrio · golpe suave","probeta/protector.cambia":"plastico · golpe suave","probeta/error.avisa":"pantalla · aviso","ph/gotero.asienta":"vidrio · golpe suave","ph/gota.cae":"agua · gotear","ph/pipeta.carga":"agua · gotear","ph/envase.abre":"plastico · clic","ph/envase.cierra":"plastico · clic","ph/tira.sale":"papel · golpe suave","ph/tira.sumerge":"agua · chapotear","ph/carta.marca":"papel · golpe suave","ph/mezcla.burbujea":"agua · burbujear","ph/frascos.repone":"vidrio · golpe suave","ph/vaso.lava":"agua · verter","ph/tabla.anota":"pantalla · tocar","ph/error.avisa":"pantalla · aviso","clasifica/ficha.abre":"papel · golpe suave","clasifica/tarjeta.elige":"papel · golpe suave","clasifica/tarjeta.pone":"papel · golpe suave","clasifica/euglena.llega":"papel · golpe suave","clasifica/foto.observa":"pantalla · tocar","clasifica/criterio.cambia":"pantalla · tocar","clasifica/rama.elige":"pantalla · tocar","clasifica/arbol.une":"pantalla · tocar","clasifica/arbol.separa":"pantalla · tocar","clasifica/arbol.compara":"pantalla · tocar","clasifica/vista.cambia":"pantalla · tocar","clasifica/respuesta.bien":"pantalla · tocar","clasifica/respuesta.mal":"pantalla · aviso","clasifica/error.avisa":"pantalla · aviso","vacunas/agente.abre":"papel · golpe suave","vacunas/tarjeta.elige":"papel · golpe suave","vacunas/tarjeta.pone":"papel · golpe suave","vacunas/antibiotico.da":"plastico · sacudir","vacunas/micro.abre":"pantalla · tocar","vacunas/micro.encuentra":"pantalla · tocar","vacunas/electronico.ve":"pantalla · tocar","vacunas/vacunados.cambia":"pantalla · tocar","vacunas/prediccion.elige":"pantalla · tocar","vacunas/brote.suelta":"pantalla · tocar","vacunas/contagio.cuenta":"pantalla · tocar","vacunas/brote.termina":"pantalla · tocar","vacunas/conclusion.anota":"pantalla · tocar","vacunas/vista.cambia":"pantalla · tocar","vacunas/respuesta.bien":"pantalla · tocar","vacunas/respuesta.mal":"pantalla · aviso","vacunas/error.avisa":"pantalla · aviso"};var J1=[["kit/sonidos/anillo-dioptrias","plastico","girar","estereoscopio/dioptrias",2.9],["kit/sonidos/boton-luz","hule","clic","estereoscopio/interruptor",2.9],["kit/sonidos/carro","metal","deslizar","microscopio/carro",2.9],["kit/sonidos/cremallera","plastico","girar","estereoscopio/enfoque",2.9],["kit/sonidos/flama","fuego","arder","mechero/flama",34.1],["kit/sonidos/hervor","agua","burbujear","termometro/hervor",26.4],["kit/sonidos/interruptor-balancin","plastico","clic","microscopio/interruptor",2.5],["kit/sonidos/palanca-diafragma","metal","deslizar","microscopio/diafragma",2.9],["kit/sonidos/perilla-luz","plastico","girar","microscopio/luz",2.5],["kit/sonidos/pinza-platina","metal","golpe","estereoscopio/pinzas",2.9],["kit/sonidos/pinza-resorte","metal","golpe","microscopio/pinza",3.7],["kit/sonidos/placa","plastico","golpe suave","estereoscopio/placa",4.5],["kit/sonidos/revolver","metal","clic","microscopio/revolver",2.9],["kit/sonidos/selector-aumentos","plastico","clic","estereoscopio/selector",4.1],["kit/sonidos/tornillo-macro","metal","girar","microscopio/macro",2.9],["kit/sonidos/tornillo-micro","metal","girar","microscopio/micro",1.5],["kit/sonidos/tubos","plastico","deslizar","estereoscopio/tubos",3.3],["mechero/sonidos/cerillo","cerillo","raspar","mechero/cerillo",11.7],["mechero/sonidos/collarin","metal","girar","mechero/collarin",10.4],["mechero/sonidos/encendido","fuego","encender","mechero/encendido",8.5],["mechero/sonidos/gas","gas","sisear","mechero/gas",31.7],["~/balanza-base-b","madera","golpe","balanza/base",12.3],["~/balanza-base-c","madera","golpe","balanza/base",6.2],["~/balanza-base-d","madera","golpe","balanza/base",6.6],["~/balanza-fiel-tope-b","metal","golpe","balanza/fiel-tope",7.8],["~/balanza-fiel-tope-c","metal","golpe","balanza/fiel-tope",11.5],["~/balanza-fiel-tope-d","metal","golpe","balanza/fiel-tope",2.9],["~/balanza-fiel-tope-e","metal","golpe","balanza/fiel-tope",7.2],["~/balanza-muestra-b","metal","golpe suave","balanza/muestra",9.2],["~/balanza-muestra-c","metal","golpe suave","balanza/muestra",4.3],["~/balanza-muestra-d","metal","golpe suave","balanza/muestra",9.6],["~/balanza-muestra-e","metal","golpe suave","balanza/muestra",10.4],["~/balanza-pesa-desliza-b","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-c","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-d","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-e","metal","deslizar","balanza/pesa-desliza",14.9],["~/balanza-pesa-muesca-b","metal","clic","balanza/pesa-muesca",7.2],["~/balanza-pesa-muesca-c","metal","clic","balanza/pesa-muesca",7.2],["~/balanza-pesa-muesca-d","metal","clic","balanza/pesa-muesca",9.4],["~/balanza-pesa-muesca-e","metal","clic","balanza/pesa-muesca",9.4],["~/balanza-recipiente-b","vidrio","golpe suave","balanza/recipiente",5.6],["~/balanza-recipiente-c","vidrio","golpe suave","balanza/recipiente",2.9],["~/balanza-recipiente-d","vidrio","golpe suave","balanza/recipiente",3.3],["~/balanza-recipiente-e","vidrio","golpe suave","balanza/recipiente",10.9],["~/balanza-tornillo-cero-b","metal","girar","balanza/tornillo-cero",20],["~/balanza-tornillo-cero-c","metal","girar","balanza/tornillo-cero",20],["~/balanza-tornillo-cero-d","metal","girar","balanza/tornillo-cero",20],["~/clasifica-boton-b","pantalla","tocar","clasifica/boton",3.3],["~/clasifica-boton-c","pantalla","tocar","clasifica/boton",2.1],["~/clasifica-boton-d","pantalla","tocar","clasifica/boton",3.7],["~/clasifica-tarjeta-b","papel","golpe suave","clasifica/tarjeta",8.8],["~/clasifica-tarjeta-c","papel","golpe suave","clasifica/tarjeta",2.9],["~/clasifica-tarjeta-d","papel","golpe suave","clasifica/tarjeta",4.5],["~/clasifica-tarjeta-e","papel","golpe suave","clasifica/tarjeta",3.1],["~/dinamometro-cilindro-mesa-b","metal","golpe","dinamometro/cilindro-mesa",3.7],["~/dinamometro-cilindro-mesa-c","metal","golpe","dinamometro/cilindro-mesa",13.1],["~/dinamometro-cilindro-mesa-d","metal","golpe","dinamometro/cilindro-mesa",10.4],["~/dinamometro-cilindro-mesa-e","metal","golpe","dinamometro/cilindro-mesa",10.7],["~/dinamometro-pesa-desliza-b","metal","deslizar","dinamometro/pesa-desliza",20],["~/dinamometro-pesa-desliza-c","metal","deslizar","dinamometro/pesa-desliza",14.1],["~/dinamometro-pesa-desliza-d","metal","deslizar","dinamometro/pesa-desliza",11.7],["~/dinamometro-pesa-desliza-e","metal","deslizar","dinamometro/pesa-desliza",20],["~/dinamometro-pesa-platillo-b","metal","golpe suave","dinamometro/pesa-platillo",3.3],["~/dinamometro-pesa-platillo-c","metal","golpe suave","dinamometro/pesa-platillo",2.5],["~/dinamometro-pesa-platillo-d","metal","golpe suave","dinamometro/pesa-platillo",6.6],["~/dinamometro-pesa-platillo-e","metal","golpe suave","dinamometro/pesa-platillo",6.4],["~/dinamometro-resorte-b","metal","estirar","dinamometro/resorte",24.3],["~/dinamometro-resorte-c","metal","estirar","dinamometro/resorte",27.4],["~/dinamometro-resorte-d","metal","estirar","dinamometro/resorte",9.6],["~/dinamometro-resorte-e","metal","estirar","dinamometro/resorte",23.5],["~/dinamometro-soltar-b","metal","golpe","dinamometro/soltar",10.7],["~/dinamometro-soltar-c","metal","golpe","dinamometro/soltar",7.2],["~/dinamometro-soltar-d","metal","golpe","dinamometro/soltar",20.7],["~/dinamometro-soltar-e","metal","golpe","dinamometro/soltar",7.2],["~/dinamometro-tope-b","plastico","golpe","dinamometro/tope",3.5],["~/dinamometro-tope-c","plastico","golpe","dinamometro/tope",8.4],["~/dinamometro-tope-d","plastico","golpe","dinamometro/tope",3.3],["~/dinamometro-tope-e","plastico","golpe","dinamometro/tope",2.5],["~/dinamometro-tornillo-cero-b","metal","girar","dinamometro/tornillo-cero",20],["~/dinamometro-tornillo-cero-c","metal","girar","dinamometro/tornillo-cero",20],["~/dinamometro-tornillo-cero-d","metal","girar","dinamometro/tornillo-cero",19.6],["~/dinamometro-tornillo-cero-e","metal","girar","dinamometro/tornillo-cero",20],["~/estereoscopio-dioptrias-b","plastico","girar","estereoscopio/dioptrias",12.3],["~/estereoscopio-dioptrias-c","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-dioptrias-d","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-dioptrias-e","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-enfoque-b","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-c","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-d","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-e","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-interruptor-b","hule","clic","estereoscopio/interruptor",7.6],["~/estereoscopio-interruptor-c","hule","clic","estereoscopio/interruptor",7.8],["~/estereoscopio-interruptor-d","hule","clic","estereoscopio/interruptor",7.4],["~/estereoscopio-interruptor-e","hule","clic","estereoscopio/interruptor",7.6],["~/estereoscopio-pinzas-b","metal","golpe","estereoscopio/pinzas",6.8],["~/estereoscopio-pinzas-c","metal","golpe","estereoscopio/pinzas",7.2],["~/estereoscopio-pinzas-d","metal","golpe","estereoscopio/pinzas",7],["~/estereoscopio-pinzas-e","metal","golpe","estereoscopio/pinzas",9.2],["~/estereoscopio-placa-b","plastico","golpe suave","estereoscopio/placa",5.1],["~/estereoscopio-placa-c","plastico","golpe suave","estereoscopio/placa",5.6],["~/estereoscopio-placa-d","plastico","golpe suave","estereoscopio/placa",2.9],["~/estereoscopio-placa-e","plastico","golpe suave","estereoscopio/placa",2.9],["~/estereoscopio-selector-b","plastico","clic","estereoscopio/selector",10.7],["~/estereoscopio-selector-c","plastico","clic","estereoscopio/selector",14.9],["~/estereoscopio-selector-d","plastico","clic","estereoscopio/selector",24.9],["~/estereoscopio-selector-e","plastico","clic","estereoscopio/selector",8.2],["~/estereoscopio-tubos-b","plastico","deslizar","estereoscopio/tubos",20],["~/estereoscopio-tubos-c","plastico","deslizar","estereoscopio/tubos",20],["~/estereoscopio-tubos-d","plastico","deslizar","estereoscopio/tubos",9],["~/estereoscopio-tubos-e","plastico","deslizar","estereoscopio/tubos",20],["~/mechero-borboteo-b","agua","burbuja","mechero/borboteo",27.4],["~/mechero-borboteo-c","agua","burbuja","mechero/borboteo",27.4],["~/mechero-borboteo-d","agua","burbuja","mechero/borboteo",27.4],["~/mechero-capsula-b","porcelana","golpe suave","mechero/capsula",15.6],["~/mechero-capsula-c","porcelana","golpe suave","mechero/capsula",2.5],["~/mechero-capsula-d","porcelana","golpe suave","mechero/capsula",3.1],["~/mechero-cerillo-b","cerillo","raspar","mechero/cerillo",2.5],["~/mechero-cerillo-c","cerillo","raspar","mechero/cerillo",8.6],["~/mechero-cerillo-d","cerillo","raspar","mechero/cerillo",4.3],["~/mechero-cerillo-e","cerillo","raspar","mechero/cerillo",27.4],["~/mechero-collarin-b","metal","girar","mechero/collarin",20],["~/mechero-collarin-c","metal","girar","mechero/collarin",20],["~/mechero-collarin-d","metal","girar","mechero/collarin",20],["~/mechero-encendido-b","fuego","encender","mechero/encendido",13.7],["~/mechero-encendido-c","fuego","encender","mechero/encendido",23.1],["~/mechero-encendido-d","fuego","encender","mechero/encendido",10],["~/mechero-encendido-e","fuego","encender","mechero/encendido",4.9],["~/mechero-flama-b","fuego","arder","mechero/flama",20],["~/mechero-flama-c","fuego","arder","mechero/flama",20],["~/mechero-flama-d","fuego","arder","mechero/flama",20],["~/mechero-flama-e","fuego","arder","mechero/flama",20],["~/mechero-gas-b","gas","sisear","mechero/gas",20],["~/mechero-gas-c","gas","sisear","mechero/gas",20],["~/mechero-gas-d","gas","sisear","mechero/gas",20],["~/mechero-gas-e","gas","sisear","mechero/gas",20],["~/mechero-llave-gas-b","metal","girar","mechero/llave-gas",20],["~/mechero-llave-gas-c","metal","girar","mechero/llave-gas",11.9],["~/mechero-llave-gas-d","metal","girar","mechero/llave-gas",20],["~/mechero-manguera-b","hule","golpe suave","mechero/manguera",9],["~/mechero-manguera-c","hule","golpe suave","mechero/manguera",8.8],["~/mechero-manguera-d","hule","golpe suave","mechero/manguera",11.9],["~/mechero-papel-b","papel","frotar","mechero/papel",20],["~/mechero-papel-c","papel","frotar","mechero/papel",20],["~/mechero-papel-d","papel","frotar","mechero/papel",13.9],["~/mechero-pinza-madera-b","madera","golpe","mechero/pinza-madera",7.2],["~/mechero-pinza-madera-c","madera","golpe","mechero/pinza-madera",7],["~/mechero-pinza-madera-d","madera","golpe","mechero/pinza-madera",3.5],["~/mechero-pinzas-crisol-b","metal","golpe","mechero/pinzas-crisol",2.7],["~/mechero-pinzas-crisol-c","metal","golpe","mechero/pinzas-crisol",7.8],["~/mechero-pinzas-crisol-d","metal","golpe","mechero/pinzas-crisol",8],["~/mechero-sonda-b","metal","golpe suave","mechero/sonda",2.9],["~/mechero-sonda-c","metal","golpe suave","mechero/sonda",9],["~/mechero-sonda-d","metal","golpe suave","mechero/sonda",20.7],["~/mechero-sonda-e","metal","golpe suave","mechero/sonda",12.9],["~/mechero-tubo-ensayo-b","vidrio","golpe suave","mechero/tubo-ensayo",2.9],["~/mechero-tubo-ensayo-c","vidrio","golpe suave","mechero/tubo-ensayo",3.5],["~/mechero-tubo-ensayo-d","vidrio","golpe suave","mechero/tubo-ensayo",3.9],["~/microscopio-carro-b","metal","deslizar","microscopio/carro",20],["~/microscopio-carro-c","metal","deslizar","microscopio/carro",19.8],["~/microscopio-carro-d","metal","deslizar","microscopio/carro",13.9],["~/microscopio-carro-e","metal","deslizar","microscopio/carro",20],["~/microscopio-crujido-b","vidrio","crujir","microscopio/crujido",5.8],["~/microscopio-crujido-c","vidrio","crujir","microscopio/crujido",3.7],["~/microscopio-crujido-d","vidrio","crujir","microscopio/crujido",24.5],["~/microscopio-crujido-e","vidrio","crujir","microscopio/crujido",3.5],["~/microscopio-diafragma-b","metal","deslizar","microscopio/diafragma",20],["~/microscopio-diafragma-c","metal","deslizar","microscopio/diafragma",20],["~/microscopio-diafragma-d","metal","deslizar","microscopio/diafragma",20],["~/microscopio-interruptor-b","plastico","clic","microscopio/interruptor",7.2],["~/microscopio-interruptor-c","plastico","clic","microscopio/interruptor",5.1],["~/microscopio-interruptor-d","plastico","clic","microscopio/interruptor",4.1],["~/microscopio-interruptor-e","plastico","clic","microscopio/interruptor",4.3],["~/microscopio-laminilla-b","vidrio","golpe suave","microscopio/laminilla",3.9],["~/microscopio-laminilla-c","vidrio","golpe suave","microscopio/laminilla",2.5],["~/microscopio-laminilla-d","vidrio","golpe suave","microscopio/laminilla",8.8],["~/microscopio-laminilla-e","vidrio","golpe suave","microscopio/laminilla",2.9],["~/microscopio-luz-b","plastico","girar","microscopio/luz",20],["~/microscopio-luz-c","plastico","girar","microscopio/luz",20],["~/microscopio-luz-d","plastico","girar","microscopio/luz",20],["~/microscopio-luz-e","plastico","girar","microscopio/luz",20],["~/microscopio-macro-b","metal","girar","microscopio/macro",20],["~/microscopio-macro-c","metal","girar","microscopio/macro",20],["~/microscopio-macro-d","metal","girar","microscopio/macro",20],["~/microscopio-macro-e","metal","girar","microscopio/macro",20],["~/microscopio-micro-b","metal","girar","microscopio/micro",20],["~/microscopio-micro-c","metal","girar","microscopio/micro",20],["~/microscopio-micro-d","metal","girar","microscopio/micro",20],["~/microscopio-micro-e","metal","girar","microscopio/micro",20],["~/microscopio-pinza-b","metal","golpe","microscopio/pinza",7],["~/microscopio-pinza-c","metal","golpe","microscopio/pinza",8.6],["~/microscopio-pinza-d","metal","golpe","microscopio/pinza",2.5],["~/microscopio-pinza-e","metal","golpe","microscopio/pinza",2.3],["~/microscopio-revolver-b","metal","clic","microscopio/revolver",7.4],["~/microscopio-revolver-c","metal","clic","microscopio/revolver",7.4],["~/microscopio-revolver-d","metal","clic","microscopio/revolver",7.6],["~/microscopio-revolver-e","metal","clic","microscopio/revolver",8.6],["~/ph-carta-b","papel","golpe suave","ph/carta",3.3],["~/ph-carta-c","papel","golpe suave","ph/carta",12.3],["~/ph-carta-d","papel","golpe suave","ph/carta",3.3],["~/ph-carta-e","papel","golpe suave","ph/carta",7.2],["~/ph-efervescencia-b","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-c","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-d","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-e","agua","burbujear","ph/efervescencia",20],["~/ph-envase-b","plastico","clic","ph/envase",3.5],["~/ph-envase-c","plastico","clic","ph/envase",7.4],["~/ph-envase-d","plastico","clic","ph/envase",7.2],["~/ph-envase-e","plastico","clic","ph/envase",3.1],["~/ph-gota-b","agua","gotear","ph/gota",2.7],["~/ph-gota-c","agua","gotear","ph/gota",19],["~/ph-gota-d","agua","gotear","ph/gota",27],["~/ph-gotero-frasco-b","vidrio","golpe suave","ph/gotero-frasco",8.8],["~/ph-gotero-frasco-c","vidrio","golpe suave","ph/gotero-frasco",7.8],["~/ph-gotero-frasco-d","vidrio","golpe suave","ph/gotero-frasco",3.7],["~/ph-gotero-frasco-e","vidrio","golpe suave","ph/gotero-frasco",3.3],["~/ph-lavar-b","agua","verter","ph/lavar",20],["~/ph-lavar-c","agua","verter","ph/lavar",18],["~/ph-lavar-d","agua","verter","ph/lavar",20],["~/ph-lavar-e","agua","verter","ph/lavar",20],["~/ph-tira-b","papel","golpe suave","ph/tira",5.3],["~/ph-tira-c","papel","golpe suave","ph/tira",4.5],["~/ph-tira-d","papel","golpe suave","ph/tira",4.3],["~/ph-tira-e","papel","golpe suave","ph/tira",24.3],["~/ph-tira-mojada-b","agua","chapotear","ph/tira-mojada",7.4],["~/ph-tira-mojada-c","agua","chapotear","ph/tira-mojada",2.5],["~/ph-tira-mojada-d","agua","chapotear","ph/tira-mojada",2.7],["~/ph-tira-mojada-e","agua","chapotear","ph/tira-mojada",2.7],["~/prensa-jeringas-abrazadera-b","metal","clic","prensa-jeringas/abrazadera",20.7],["~/prensa-jeringas-abrazadera-c","metal","clic","prensa-jeringas/abrazadera",20.7],["~/prensa-jeringas-abrazadera-d","metal","clic","prensa-jeringas/abrazadera",2.5],["~/prensa-jeringas-burbuja-b","agua","burbuja","prensa-jeringas/burbuja",12.7],["~/prensa-jeringas-burbuja-c","agua","burbuja","prensa-jeringas/burbuja",27.4],["~/prensa-jeringas-burbuja-d","agua","burbuja","prensa-jeringas/burbuja",20.2],["~/prensa-jeringas-burbuja-e","agua","burbuja","prensa-jeringas/burbuja",27.4],["~/prensa-jeringas-doblez-b","plastico","doblar","prensa-jeringas/doblez",4.5],["~/prensa-jeringas-doblez-c","plastico","doblar","prensa-jeringas/doblez",17.2],["~/prensa-jeringas-doblez-d","plastico","doblar","prensa-jeringas/doblez",4.1],["~/prensa-jeringas-doblez-e","plastico","doblar","prensa-jeringas/doblez",19.6],["~/prensa-jeringas-embolo-b","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-c","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-d","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-e","hule","frotar","prensa-jeringas/embolo",12.3],["~/prensa-jeringas-manguera-b","plastico","golpe suave","prensa-jeringas/manguera",11.1],["~/prensa-jeringas-manguera-c","plastico","golpe suave","prensa-jeringas/manguera",2.5],["~/prensa-jeringas-manguera-d","plastico","golpe suave","prensa-jeringas/manguera",8],["~/prensa-jeringas-manguera-e","plastico","golpe suave","prensa-jeringas/manguera",2.7],["~/prensa-jeringas-pesa-b","metal","golpe suave","prensa-jeringas/pesa",4.3],["~/prensa-jeringas-pesa-c","metal","golpe suave","prensa-jeringas/pesa",9.6],["~/prensa-jeringas-pesa-d","metal","golpe suave","prensa-jeringas/pesa",6],["~/prensa-jeringas-pesa-e","metal","golpe suave","prensa-jeringas/pesa",9.4],["~/prensa-jeringas-regla-b","plastico","golpe suave","prensa-jeringas/regla",9.2],["~/prensa-jeringas-regla-c","plastico","golpe suave","prensa-jeringas/regla",15.3],["~/prensa-jeringas-regla-d","plastico","golpe suave","prensa-jeringas/regla",6],["~/prensa-jeringas-regla-e","plastico","golpe suave","prensa-jeringas/regla",7.8],["~/prensa-jeringas-tope-b","metal","golpe","prensa-jeringas/tope",4.3],["~/prensa-jeringas-tope-c","metal","golpe","prensa-jeringas/tope",7.6],["~/prensa-jeringas-tope-d","metal","golpe","prensa-jeringas/tope",6],["~/prensa-jeringas-tope-e","metal","golpe","prensa-jeringas/tope",7.6],["~/prensa-jeringas-trapo-b","tela","frotar","prensa-jeringas/trapo",10.2],["~/prensa-jeringas-trapo-c","tela","frotar","prensa-jeringas/trapo",20],["~/prensa-jeringas-trapo-d","tela","frotar","prensa-jeringas/trapo",20],["~/probeta-derrame-b","agua","derramar","probeta/derrame",8.6],["~/probeta-derrame-c","agua","derramar","probeta/derrame",16],["~/probeta-derrame-d","agua","derramar","probeta/derrame",27.4],["~/probeta-gota-b","agua","gotear","probeta/gota",2.7],["~/probeta-gota-c","agua","gotear","probeta/gota",3.5],["~/probeta-gota-d","agua","gotear","probeta/gota",7.6],["~/probeta-gota-e","agua","gotear","probeta/gota",3.3],["~/probeta-inclinar-b","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-c","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-d","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-e","vidrio","deslizar","probeta/inclinar",20],["~/probeta-protector-b","plastico","golpe suave","probeta/protector",7.8],["~/probeta-protector-c","plastico","golpe suave","probeta/protector",4.1],["~/probeta-protector-d","plastico","golpe suave","probeta/protector",10.9],["~/probeta-protector-e","plastico","golpe suave","probeta/protector",8.2],["~/probeta-rotura-b","vidrio","romper","probeta/rotura",27.4],["~/probeta-rotura-c","vidrio","romper","probeta/rotura",6.2],["~/probeta-rotura-d","vidrio","romper","probeta/rotura",10.9],["~/probeta-rotura-e","vidrio","romper","probeta/rotura",4.9],["~/probeta-solido-b","vidrio","golpe","probeta/solido",9.6],["~/probeta-solido-c","vidrio","golpe","probeta/solido",8.2],["~/probeta-solido-d","vidrio","golpe","probeta/solido",15.8],["~/probeta-solido-e","vidrio","golpe","probeta/solido",7.2],["~/probeta-vertido-b","agua","verter","probeta/vertido",20],["~/probeta-vertido-c","agua","verter","probeta/vertido",20],["~/probeta-vertido-d","agua","verter","probeta/vertido",20],["~/probeta-vertido-e","agua","verter","probeta/vertido",20],["~/probeta-vidrio-b","vidrio","golpe suave","probeta/vidrio",4.5],["~/probeta-vidrio-c","vidrio","golpe suave","probeta/vidrio",5.1],["~/probeta-vidrio-d","vidrio","golpe suave","probeta/vidrio",2.7],["~/probeta-vidrio-e","vidrio","golpe suave","probeta/vidrio",8.6],["~/separacion-agitador-b","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-c","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-d","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-e","vidrio","frotar","separacion/agitador",20],["~/separacion-capsula-b","porcelana","golpe suave","separacion/capsula",9.4],["~/separacion-capsula-c","porcelana","golpe suave","separacion/capsula",5.3],["~/separacion-capsula-d","porcelana","golpe suave","separacion/capsula",9.8],["~/separacion-capsula-e","porcelana","golpe suave","separacion/capsula",8.8],["~/separacion-chisporroteo-b","granos","crujir","separacion/chisporroteo",3.5],["~/separacion-chisporroteo-c","granos","crujir","separacion/chisporroteo",8],["~/separacion-chisporroteo-d","granos","crujir","separacion/chisporroteo",9.6],["~/separacion-chisporroteo-e","granos","crujir","separacion/chisporroteo",13.9],["~/separacion-gota-b","agua","gotear","separacion/gota",10],["~/separacion-gota-c","agua","gotear","separacion/gota",26.2],["~/separacion-gota-d","agua","gotear","separacion/gota",7.2],["~/separacion-gota-e","agua","gotear","separacion/gota",2.3],["~/separacion-hervor-b","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-c","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-d","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-e","agua","burbujear","separacion/hervor",20],["~/separacion-papel-b","papel","doblar","separacion/papel",8.8],["~/separacion-papel-c","papel","doblar","separacion/papel",9.6],["~/separacion-papel-d","papel","doblar","separacion/papel",11.5],["~/separacion-pesa-b","metal","clic","separacion/pesa",5.6],["~/separacion-pesa-c","metal","clic","separacion/pesa",5.6],["~/separacion-pesa-d","metal","clic","separacion/pesa",10.4],["~/separacion-pinzas-b","metal","clic","separacion/pinzas",8],["~/separacion-pinzas-c","metal","clic","separacion/pinzas",7.8],["~/separacion-pinzas-d","metal","clic","separacion/pinzas",2.7],["~/separacion-pinzas-e","metal","clic","separacion/pinzas",7.2],["~/separacion-piseta-b","plastico","apretar","separacion/piseta",14.9],["~/separacion-piseta-c","plastico","apretar","separacion/piseta",14.5],["~/separacion-piseta-d","plastico","apretar","separacion/piseta",13.7],["~/separacion-piseta-e","plastico","apretar","separacion/piseta",27.4],["~/separacion-polvo-b","granos","verter","separacion/polvo",20],["~/separacion-polvo-c","granos","verter","separacion/polvo",11.1],["~/separacion-polvo-d","granos","verter","separacion/polvo",20],["~/separacion-polvo-e","granos","verter","separacion/polvo",20],["~/separacion-rotura-b","porcelana","romper","separacion/rotura",9.8],["~/separacion-rotura-c","porcelana","romper","separacion/rotura",5.3],["~/separacion-rotura-d","porcelana","romper","separacion/rotura",4.3],["~/separacion-rotura-e","porcelana","romper","separacion/rotura",7.8],["~/separacion-tela-b","metal","golpe suave","separacion/tela",13.5],["~/separacion-tela-c","metal","golpe suave","separacion/tela",13.9],["~/separacion-tela-d","metal","golpe suave","separacion/tela",13.3],["~/separacion-verter-b","agua","verter","separacion/verter",20],["~/separacion-verter-c","agua","verter","separacion/verter",20],["~/separacion-verter-d","agua","verter","separacion/verter",20],["~/separacion-verter-e","agua","verter","separacion/verter",20],["~/termometro-bulbo-b","vidrio","golpe suave","termometro/bulbo",9],["~/termometro-bulbo-c","vidrio","golpe suave","termometro/bulbo",6.6],["~/termometro-bulbo-d","vidrio","golpe suave","termometro/bulbo",7.2],["~/termometro-bulbo-e","vidrio","golpe suave","termometro/bulbo",4.7],["~/termometro-hervor-b","agua","burbujear","termometro/hervor",20],["~/termometro-hervor-c","agua","burbujear","termometro/hervor",20],["~/termometro-hervor-d","agua","burbujear","termometro/hervor",20],["~/termometro-minuto-b","plastico","clic","termometro/minuto",8],["~/termometro-minuto-c","plastico","clic","termometro/minuto",7.2],["~/termometro-minuto-d","plastico","clic","termometro/minuto",4.5],["~/termometro-pinza-b","metal","clic","termometro/pinza",12.5],["~/termometro-pinza-c","metal","clic","termometro/pinza",8],["~/termometro-pinza-d","metal","clic","termometro/pinza",9.2],["~/termometro-rotura-b","vidrio","romper","termometro/rotura",3.3],["~/termometro-rotura-c","vidrio","romper","termometro/rotura",8.6],["~/termometro-rotura-d","vidrio","romper","termometro/rotura",5.6],["~/termometro-servir-b","agua","verter","termometro/servir",20],["~/termometro-servir-c","agua","verter","termometro/servir",20],["~/termometro-servir-d","agua","verter","termometro/servir",20],["~/termometro-soporte-b","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-c","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-d","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-e","metal","deslizar","termometro/soporte",20],["~/termometro-vaso-b","vidrio","golpe suave","termometro/vaso",2.9],["~/termometro-vaso-c","vidrio","golpe suave","termometro/vaso",8.8],["~/termometro-vaso-d","vidrio","golpe suave","termometro/vaso",2.7],["~/termometro-vaso-e","vidrio","golpe suave","termometro/vaso",8.4],["~/vacunas-antibiotico-b","plastico","sacudir","vacunas/antibiotico",6.6],["~/vacunas-antibiotico-c","plastico","sacudir","vacunas/antibiotico",10.2],["~/vacunas-antibiotico-d","plastico","sacudir","vacunas/antibiotico",9.2],["~/vacunas-antibiotico-e","plastico","sacudir","vacunas/antibiotico",6.2],["~/vacunas-boton-b","pantalla","tocar","vacunas/boton",2.3],["~/vacunas-boton-c","pantalla","tocar","vacunas/boton",2.9],["~/vacunas-boton-d","pantalla","tocar","vacunas/boton",7.4],["~/vacunas-boton-e","pantalla","tocar","vacunas/boton",2.3],["~/vacunas-contagio-b","pantalla","aviso","vacunas/contagio",2.5],["~/vacunas-contagio-c","pantalla","aviso","vacunas/contagio",2.5],["~/vacunas-contagio-d","pantalla","aviso","vacunas/contagio",7.8],["~/vacunas-contagio-e","pantalla","aviso","vacunas/contagio",2.7],["~/vacunas-tarjeta-b","papel","golpe suave","vacunas/tarjeta",4.3],["~/vacunas-tarjeta-c","papel","golpe suave","vacunas/tarjeta",8.6],["~/vacunas-tarjeta-d","papel","golpe suave","vacunas/tarjeta",9.4],["~/vacunas-tarjeta-e","papel","golpe suave","vacunas/tarjeta",11.9],["sonidos-piezas/burbuja","agua","burbuja","prensa-jeringas/burbuja",13.2],["sonidos-piezas/embolo","hule","frotar","prensa-jeringas/embolo",8.9],["sonidos-piezas/gotero","agua","gotear","ph/gota",4.1],["sonidos-piezas/manguera","plastico","golpe suave","prensa-jeringas/manguera",2],["sonidos-piezas/papel","papel","doblar","separacion/papel",12.9],["sonidos-piezas/polvo","granos","verter","separacion/polvo",17],["sonidos-piezas/resorte","metal","estirar","dinamometro/resorte",10.6],["sonidos-piezas/termometro","vidrio","golpe suave","termometro/bulbo",5.3],["sonidos-piezas/tira","papel","golpe suave","ph/tira",3.4],["sonidos-piezas/trapo","tela","frotar","prensa-jeringas/trapo",10.6]],og=J1.map(([n,e,t,i,r])=>({archivo:n.replace("~/","sala-sonidos/candidatos/"),material:e,accion:t,origen:i,kb:r}));var lg=[];var Y1=.6,$1=.04,Z1={clic:"interruptor",golpe:"tope","golpe suave":"tope",gotear:"gota",crujir:"crujido"},Q1=()=>performance.now()/1e3,ad=[],ar={},sd=new Map,Qi=ag({reloj:Q1,encendido:Jf});function ug(){ar=rg(Ni,og,[...lg,...ad]);for(let n of sd.values())n._declarar()}ug();function hg(n){let e=[...new Set((n||[]).filter(t=>typeof t=="string"))].sort();e.join("|")!==ad.join("|")&&(ad=e,ug())}var eM=()=>({...ar});var lo=[],tM=!1,od=!1,oc=0,cg=0;function dg(n){let e=oc?Math.min(.25,(n-oc)/1e3):0;oc=n;let t=tM||typeof document<"u"&&document.hidden;for(let i of lo){let r=0;if(!t)try{r=i.fuente()}catch{r=0}let a=ar[i.ev],{accion:s}=rr(Ni[i.ev]),{nivel:o,golpes:l}=sg(i.estado,r,e,i.curva,i.clase);if(i.clase==="continuo"){let c=Qi.nivel(i.ev,{sonido:a?.archivo||null,accion:s,nivel:o});i.archivo&&i.archivo!==a?.archivo&&ac(i.archivo,!1,0),i.archivo=a?.archivo||null,i.archivo&&ac(i.archivo,c>0,c)}else for(let c=0;c<l;c++)i.S.suena(i.hecho)}lo.length?requestAnimationFrame(dg):(od=!1,oc=0)}function pg({pieza:n,paso:e}){e&&(Qi.ponerPaso(e),cg||(cg=setInterval(()=>Qi.marcarPaso(),100)));let t=Object.keys(Ni).filter(s=>s.startsWith(n+"/"));t.length||console.warn(`Caquiztli: la pieza «${n}» no tiene eventos en kit/sonidos/eventos.js`);let i=s=>s.slice(n.length+1),r={_declarar(){let s={};for(let o of t){let l=ar[o],{accion:c}=rr(Ni[o]),u=zn[c];s[i(o)]={archivo:l?.archivo,gan:Y1,varia:u.clase==="continuo"?0:$1,cada:0,continuo:u.clase==="continuo",respaldo:Z1[c]}}$f(n,s)},suena(s,{fuerza:o=1}={}){let l=n+"/"+s;if(!Ni[l])return a(l);let c=ar[l],{accion:u}=rr(Ni[l]),h=Qi.pedir(l,{sonido:c?.archivo||null,accion:u});return h.sono&&Zf(l,o),h.sono},mueve(s,o,l){let c=n+"/"+s;if(!Ni[c])return a(c);let u=ar[c],{accion:h}=rr(Ni[c]),m=Qi.pedir(c,{sonido:u?.archivo||null,accion:h});return m.sono&&eg(c,o,l),m.sono},seguir(s,o,{curva:l=[0,0,1,1]}={}){let c=n+"/"+s;if(!Ni[c])return a(c),()=>{};let u=zn[rr(Ni[c]).accion].clase,h={S:r,ev:c,hecho:s,fuente:o,curva:l,clase:u,estado:{acum:0},archivo:null};return lo.push(h),!od&&typeof requestAnimationFrame<"u"&&(od=!0,requestAnimationFrame(dg)),()=>{let m=lo.indexOf(h);m>=0&&lo.splice(m,1);let p=ar[c];u==="continuo"&&(Qi.nivel(c,{sonido:p?.archivo||null,accion:rr(Ni[c]).accion,nivel:0}),p?.archivo&&ac(p.archivo,!1,0))}},eventos:()=>t.slice(),eleccion:()=>Object.fromEntries(t.map(s=>[s,ar[s]?.archivo||null])),registro:Qi.registro,vaciarRegistro:Qi.vaciar,quitar(){sd.delete(n)}};function a(s){return Qi.pedir(s,{sonido:null,accion:"golpe",declarado:!1}),console.warn(`Caquiztli: «${s}» no está declarado en kit/sonidos/eventos.js`),!1}return sd.set(n,r),r._declarar(),r}hg(Zi("sonidosVetados"));Or(n=>hg(n.valor),"sonidosVetados");window.__caquiztli={registro:Qi.registro,vaciar:Qi.vaciar,eleccion:eM};var iM=1.25,nM=160;function mg({holgura:n=1.25,cuadros:e=160}={}){iM=Math.max(1,n),nM=Math.max(8,e|0)}var lc=["ligera","media","alta"],cc={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},rM=1e3/24,aM=1e3/12,sM=45,oM=250,lM=3e3;function cM(n){try{let e=n?.getExtension("WEBGL_debug_renderer_info");return String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n?.getParameter(n.RENDERER)||"")}catch{return""}}var uM=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,hM=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function dM(){try{let n=document.createElement("canvas");n.width=n.height=1;let e=n.getContext("webgl2")||n.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function pM({gl:n,nav:e=globalThis.navigator||{}}={}){let t=cM(n),i=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",o="equipo con memoria y tarjeta suficientes";return uM.test(t)?(s="ligera",o=`dibujo por software (${t})`):i&&i<=2?(s="ligera",o=`memoria de ${i} GB`):hM.test(t)?(s="ligera",o=`tarjeta de gama baja (${t})`):(i&&i<=4||r<=4||a)&&(s="media",o=a?"ahorro de datos":i&&i<=4?`memoria de ${i} GB`:`${r} núcleos`),{nivel:s,razon:o,gpu:t,mem:i??null,nucleos:r}}function fg({renderer:n,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let i=new URLSearchParams(t).get("calidad"),r=i||Zi("calidad"),a=lc.includes(r)?r:!i&&r==="deluxe"?"alta":null,s=pM({gl:n?.getContext?.()||dM()}),o={nivel:a||s.nivel,forzada:!!a,deteccion:s,historia:[{nivel:a||s.nivel,razon:a?new URLSearchParams(t).get("calidad")?"?calidad= en el enlace":"ajustes del aparato":s.razon,t:0}],get p(){return cc[o.nivel]},dpr(v=globalThis.devicePixelRatio||1){return Math.min(v,cc[o.nivel].dpr)},dprCampo(v=globalThis.devicePixelRatio||1){return Math.min(v,cc[o.nivel].dprCampo)},poner:m,bajar:p,cuadro:d,cps:0},l=0,c=[],u=0;function h(v=!1){let g=cc[o.nivel];if(mg({holgura:g.holgura,cuadros:g.cuadros}),!v)try{e?.(g,o)}catch(f){console.warn("calidad:",f)}}function m(v,g=""){return!lc.includes(v)||v===o.nivel?!1:(o.nivel=v,o.historia.push({nivel:v,razon:g,t:Math.round(performance.now())}),h(),!0)}function p(v="cuadros lentos"){let g=lc.indexOf(o.nivel);return g>0?m(lc[g-1],v):!1}function d(v=performance.now()){let g=v-l;if(l=v,!(g>0)||g>oM||(c.push(g),c.length<sM))return;let f=[...c].sort((_,S)=>_-S),b=f[f.length>>1];o.cps=Math.round(1e3/b),c=[],!(o.forzada||v-u<lM)&&(b>aM&&o.nivel!=="ligera"?(u=v,m("ligera",`${o.cps} cuadros por segundo`)):b>rM&&(u=v,p(`${o.cps} cuadros por segundo`)))}return h(!0),globalThis.__calidad=o,o}var Ut={titulo:"Ajustes",sub:"De este aparato · nada sale de aquí",listo:"Listo",restablecer:"Restablecer todo",preparar:"Preparar para proyector",deshacer:"Deshacer «Preparar para proyector»",grupos:{ver:"Ver",mano:"Mano y sonido",laboratorio:"Laboratorio",clase:"Clase"},avanzadas:"Opciones avanzadas",probar:"Probar sonido",privacidad:"Se recuerda la ciudad que elegiste, solo en este aparato. Tu ubicación no se guarda ni se envía.",ubicacion:"Usar mi ubicación",buscando:"Buscando la altitud…",sinAltitud:"Tu aparato no dio la altitud: elige tu ciudad.",vetos:n=>`Sala de vetos (autor) · ${n} vetado${n===1?"":"s"}`},mM={suave:"Suave",cristal:"Cristal",holograma:"Holograma"},gg=[{g:"ver",k:"letraGrande",nombre:"Letra",tipo:"si-no",si:"Grande",no:"Normal"},{g:"ver",k:"altoContraste",nombre:"Contraste",tipo:"si-no",si:"Alto",no:"Normal"},{g:"ver",k:"colores",nombre:"Colores",tipo:"lista",textos:{normal:"Normal","rojo-verde":"Rojo y verde se confunden","azul-amarillo":"Azul y amarillo se confunden"},nota:"Cada estado lleva además su forma (✓ ✕ ⚠ ●)."},{g:"ver",k:"reducirMovimiento",nombre:"Movimiento",tipo:"lista",textos:{auto:"Como mi aparato",si:"Reducido",no:"Completo"},nota:"Reducido: disolvencias en vez de vuelos. La física no cambia."},{g:"mano",k:"estiloMano",nombre:"Estilo de mano",tipo:"lista",textos:mM},{g:"mano",k:"volumen",nombre:"Volumen",tipo:"volumen"},{g:"mano",k:"sonidosVetados",nombre:"Vetos",tipo:"vetos",soloAutor:!0},{g:"laboratorio",k:"ciudad",nombre:"¿Dónde estás?",tipo:"lugar"},{g:"laboratorio",k:"calidad",nombre:"Calidad",tipo:"lista",avanzada:!0,textos:{auto:"Automática",ligera:"Ligera",media:"Media",alta:"Alta",deluxe:"Deluxe"},nota:"Automática: la pieza baja lo que se ve si el aparato no puede, nunca lo que se hace. Forzar un nivel lo deja quieto."},{g:"clase",k:"modoClase",nombre:"Modo clase",tipo:"si-no",si:"Encendido",no:"Apagado",nota:"Pantalla completa, letra de proyector y sin la mano en pantalla; flechas, Re Pág/Av Pág o control de presentaciones."}],_g=n=>!!$i[n],fM=(n,e)=>_g(n)&&$i[n].valida(e),vg=n=>n.textos?Object.keys(n.textos).filter(e=>fM(n.k,e)):n.tipo==="si-no"?[!0,!1]:[],bg=new WeakSet;function gM(n=document.documentElement){bg.has(n)||(bg.add(n),kf(n))}async function vM(){try{return(await import("./parte-G5VGPDM7.js")).lugaresParaElegir().map(e=>({id:e.id,nombre:e.nombre+(e.estado&&e.tipo!=="alcaldia"?", "+e.estado:""),altitud:e.altitud_m,grupo:e.tipo}))}catch{return[["cdmx","Ciudad de México",2240],["toluca","Toluca",2660],["puebla","Puebla",2135],["guadalajara","Guadalajara",1566],["monterrey","Monterrey",540],["merida","Mérida",9],["veracruz","Veracruz",10]].map(([n,e,t])=>({id:n,nombre:e,altitud:t}))}}var bM=0;function xg(n={}){let e=new URLSearchParams(location.search),t=n.autor??e.has("autor"),i="cv-ajustes-"+ ++bM;gM();let r=[],a=null,s="ver",o=null;vM().then(x=>{r=x,p()});let l=document.createElement("button");l.type="button",l.className="cv-aj-boton",l.setAttribute("aria-haspopup","dialog"),l.setAttribute("aria-controls",i),l.innerHTML=`<span aria-hidden="true">⚙</span> ${Ut.titulo}`,l.addEventListener("click",()=>_()),n.boton?.append(l);let c=document.createElement("div");c.className="cv-aj-velo",c.hidden=!0;let u=document.createElement("section");u.className="cv-aj",u.id=i,u.hidden=!0,u.setAttribute("role","dialog"),u.setAttribute("aria-modal","true"),u.setAttribute("aria-labelledby",i+"-t"),u.innerHTML=`
    <div class="cv-aj-asa" aria-hidden="true"></div>
    <header class="cv-aj-cabeza"><h2 id="${i}-t">${Ut.titulo}<small>${Ut.sub}</small></h2><button type="button" class="cv-aj-listo">${Ut.listo}</button></header>
    <div class="cv-aj-cuerpo">
      <button type="button" class="cv-aj-preparar" aria-pressed="false"></button>
      <div class="cv-aj-pestanas" role="tablist">${["ver","mano","laboratorio"].map(x=>`<button type="button" role="tab" data-g="${x}">${Ut.grupos[x]}</button>`).join("")}</div>
      <div class="cv-aj-lista"></div>
    </div>
    <footer class="cv-aj-pie"><button type="button" class="cv-aj-restablecer">${Ut.restablecer}</button></footer>`,document.body.append(c,u);let h=u.querySelector(".cv-aj-lista");function m(x){let E=Zi(x.k),C="",D="";if(x.tipo==="si-no")C=E?x.si:x.no,D=`<div class="cv-aj-seg" role="group" aria-label="${x.nombre}">${[!1,!0].map(R=>`<button type="button" data-v="${R}" aria-pressed="${E===R}">${R?x.si:x.no}</button>`).join("")}</div>`;else if(x.tipo==="lista")C=x.textos[E]??String(E),D=`<div class="cv-aj-seg" role="group" aria-label="${x.nombre}">${vg(x).map(R=>`<button type="button" data-v="${R}" aria-pressed="${E===R}">${x.textos[R]}</button>`).join("")}</div>`;else if(x.tipo==="volumen")C=E===0?"Sin sonido":Math.round(E*100)+" %",D=`<input type="range" min="0" max="1" step="0.05" value="${E}" aria-label="Volumen" data-vol>${n.alSonar?`<button type="button" class="cv-aj-chico" data-probar>${Ut.probar}</button>`:""}`;else if(x.tipo==="lugar"){let R=Zi("altitud"),k=E===null?null:r.find(G=>G.id===E),N=E===null&&R!==null;C=k?`${k.nombre} · ${k.altitud} m`:N?`${R} m`:"El de cada práctica",D=`<select aria-label="Ciudad o alcaldía"><option value="">El de cada práctica</option>${r.map(G=>`<option value="${G.id}"${G.id===E?" selected":""}>${G.nombre} (${G.altitud} m)</option>`).join("")}<option value="otra"${N?" selected":""}>Otra altitud…</option></select>
        <label class="cv-aj-otra"${N?"":" hidden"}>Altitud (metros sobre el nivel del mar) <input type="number" inputmode="numeric" min="-100" max="5000" step="1" value="${R??""}" data-altitud></label>
        <button type="button" class="cv-aj-chico" data-ubicacion>${Ut.ubicacion}</button><p class="cv-aj-nota">${Ut.privacidad}</p>`}else x.tipo==="vetos"&&(C=Ut.vetos(E.length),D=`<p class="cv-aj-nota">Oír lo que eligió el motor y vetar lo que suene mal. Solo Gato.</p><a class="cv-aj-chico" href="${new URL("../sala-sonidos/",new URL("../../kit/ajustes-pantalla.js",import.meta.url).href)}">Abrir la sala</a>`);return`<div class="cv-aj-ajuste" data-k="${x.k}">
      <button type="button" class="cv-aj-renglon" aria-expanded="false"><span class="cv-aj-nombre">${x.nombre}</span><span class="cv-aj-valor">${C}</span></button>
      <div class="cv-aj-opciones">${D}${x.nota?`<p class="cv-aj-nota">${x.nota}</p>`:""}</div></div>`}function p(){let x=new Set([...h.querySelectorAll(".cv-aj-ajuste.abierto")].map(D=>D.dataset.k)),E=document.activeElement?.closest?.(".cv-aj-ajuste")?.dataset.k;h.innerHTML=Object.keys(Ut.grupos).map(D=>{let R=gg.filter(G=>G.g===D&&_g(G.k)&&(!G.soloAutor||t)),k=R.filter(G=>!G.avanzada),N=R.filter(G=>G.avanzada);return R.length?`<div class="cv-aj-grupo" data-g="${D}"><h3>${Ut.grupos[D]}</h3>${k.map(m).join("")}
        ${N.length?`<details class="cv-aj-avanzadas"${N.some(G=>x.has(G.k))?" open":""}><summary>${Ut.avanzadas}</summary>${N.map(m).join("")}</details>`:""}</div>`:""}).join("");for(let D of x)d(D);for(let D of u.querySelectorAll(".cv-aj-pestanas button"))D.setAttribute("aria-selected",String(D.dataset.g===s));h.dataset.g=s;let C=u.querySelector(".cv-aj-preparar");C.textContent=a?Ut.deshacer:Ut.preparar,C.setAttribute("aria-pressed",String(!!a)),E&&h.querySelector(`.cv-aj-ajuste[data-k="${E}"] .cv-aj-renglon`)?.focus({preventScroll:!0})}function d(x,E=!0){let C=h.querySelector(`.cv-aj-ajuste[data-k="${x}"]`);C&&(C.classList.toggle("abierto",E),C.querySelector(".cv-aj-renglon").setAttribute("aria-expanded",String(E)))}let v=x=>gg.find(E=>E.k===x);h.addEventListener("click",x=>{let E=x.target,C=E.closest(".cv-aj-ajuste");if(!C)return;let D=C.dataset.k;if(E.closest(".cv-aj-renglon"))return d(D,!C.classList.contains("abierto"));let R=E.closest(".cv-aj-seg button");if(R){let k=R.dataset.v;ka(D,k==="true"?!0:k==="false"?!1:k);return}if(E.matches("[data-probar]"))return n.alSonar?.();if(E.matches("[data-ubicacion]"))return g(E)}),h.addEventListener("change",x=>{let E=x.target;if(E.matches("select")){if(E.value==="otra"){E.parentElement.querySelector(".cv-aj-otra").hidden=!1,E.parentElement.querySelector("[data-altitud]").focus();return}ir({ciudad:E.value===""?null:E.value,altitud:null})}E.matches("[data-altitud]")&&E.value!==""&&ir({ciudad:null,altitud:Math.round(+E.value)})}),h.addEventListener("input",x=>{let E=x.target;E.matches("[data-vol]")&&ka("volumen",+E.value)});function g(x){if(!navigator.geolocation){x.textContent=Ut.sinAltitud;return}x.textContent=Ut.buscando,navigator.geolocation.getCurrentPosition(E=>{let C=E.coords.altitude;if(C==null||!r.length){x.textContent=Ut.sinAltitud;return}let D=r.reduce((R,k)=>Math.abs(k.altitud-C)<Math.abs(R.altitud-C)?k:R);ir({ciudad:D.id,altitud:null})},()=>{x.textContent=Ut.sinAltitud},{enableHighAccuracy:!1,timeout:15e3,maximumAge:6e5})}for(let x of u.querySelectorAll(".cv-aj-pestanas button"))x.addEventListener("click",()=>{s=x.dataset.g,p()});u.querySelector(".cv-aj-preparar").addEventListener("click",()=>{if(a)ir(a),a=null;else{let x={modoClase:!0,letraGrande:!0,altoContraste:!0};a=Object.fromEntries(Object.keys(x).map(E=>[E,Zi(E)])),ir(x)}p()}),u.querySelector(".cv-aj-restablecer").addEventListener("click",()=>{a=null,Bf()}),u.querySelector(".cv-aj-listo").addEventListener("click",()=>S()),c.addEventListener("click",()=>S());let f=Or(()=>{u.hidden||p()});function b(x){if(!!u.hidden){x.key===","&&!x.ctrlKey&&!x.metaKey&&!x.altKey&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||"")&&!document.activeElement?.isContentEditable&&(x.preventDefault(),_());return}if(x.key==="Escape"){x.preventDefault(),S();return}let C=[...u.querySelectorAll(".cv-aj-preparar, .cv-aj-renglon, .cv-aj-listo, .cv-aj-restablecer")].filter(R=>R.checkVisibility?R.checkVisibility():!!R.offsetParent),D=C.indexOf(document.activeElement);if(["ArrowDown","PageDown","ArrowUp","PageUp"].includes(x.key)&&!/^(INPUT|SELECT)$/.test(document.activeElement?.tagName||"")){x.preventDefault();let R=x.key==="ArrowDown"||x.key==="PageDown"?1:-1,k=C[(D+R+C.length)%C.length];k?.focus(),k?.scrollIntoView({block:"nearest"})}if((x.key==="ArrowLeft"||x.key==="ArrowRight")&&document.activeElement?.classList.contains("cv-aj-renglon")){let R=v(document.activeElement.closest(".cv-aj-ajuste").dataset.k),k=R&&vg(R);if(!k?.length)return;x.preventDefault();let N=k.indexOf(Zi(R.k));ka(R.k,k[(N+(x.key==="ArrowRight"?1:-1)+k.length)%k.length])}}document.addEventListener("keydown",b);function _(x){x&&Ut.grupos[x]&&(s=x==="clase"?"ver":x),o=document.activeElement,p(),c.hidden=!1,u.hidden=!1,requestAnimationFrame(()=>u.classList.add("abierto"));let E=x&&h.querySelector(`.cv-aj-grupo[data-g="${x}"] .cv-aj-renglon`);(E||u.querySelector(".cv-aj-renglon"))?.focus({preventScroll:!0}),E?.scrollIntoView({block:"nearest"}),u.dispatchEvent(new CustomEvent("cv-ajustes-abierto",{bubbles:!0}))}function S(){u.hidden||(u.classList.remove("abierto"),c.hidden=!0,setTimeout(()=>{u.classList.contains("abierto")||(u.hidden=!0)},no()?0:220),(o instanceof HTMLElement?o:l).focus?.({preventScroll:!0}),u.dispatchEvent(new CustomEvent("cv-ajustes-cerrado",{bubbles:!0})))}function M(){f(),document.removeEventListener("keydown",b),l.remove(),c.remove(),u.remove()}return e.has("ajustes")&&_(e.get("ajustes")||void 0),{abrir:_,cerrar:S,quitar:M,panel:u,boton:l}}var Yt={k:.09,n:.5,cLlave:.05,cSal:1.2,vMin:.25,anchoMm:22,tiraMm:.5,flujo:2,gota:7,capacidadPapel:70,difusion:.02},ld=Math.round(Yt.anchoMm/Yt.tiraMm);function uc(n=Yt.n){return{V:1,n,minV:1,despegada:!1,recuperada:!1}}function yg(n,e,t){let i=Yt.k*(n.n/n.V-e)*t;return n.V=Math.min(1,Math.max(Yt.vMin,n.V+i)),n.minV=Math.min(n.minV,n.V),n.V<.9&&(n.despegada=!0),n.despegada&&n.V>=.999&&(n.recuperada=!0),n}function cd(){return{c:new Float32Array(ld).fill(Yt.cLlave),charco:0,cCharco:Yt.cLlave,papel:{puesto:!1,mojado:0},gotas:0}}function Mg(n,e){let t=Yt.gota;n.cCharco=(n.cCharco*n.charco+e*t)/(n.charco+t),n.charco+=t,n.gotas++}function Sg(n,e){let t=n.c,i=t.length,r=0;if(n.papel.puesto&&n.papel.mojado<1&&n.charco>0&&(r=Yt.flujo),r>0){let s=Math.min(1,r*e),o=r*e;for(let l=i-1;l>0;l--)t[l]+=s*(t[l-1]-t[l]);t[0]+=s*(n.cCharco-t[0]),n.charco=Math.max(0,n.charco-o),n.papel.mojado=Math.min(1,n.papel.mojado+o/Yt.capacidadPapel)}let a=Yt.difusion*e;if(a>0){let s=Float32Array.from(t);for(let o=0;o<i;o++)t[o]+=a*((s[o-1]??s[o])-2*s[o]+(s[o+1]??s[o]))}return r}function ud(n,e){let t=Math.max(0,Math.min(ld-1,e/Yt.tiraMm-.5)),i=Math.floor(t),r=t-i;return n.c[i]*(1-r)+n.c[Math.min(ld-1,i+1)]*r}var ri={archivos:{ligera:"fotos/campo-1024.webp",alta:"fotos/campo-1600.webp",deluxe:"fotos/campo-1600.webp"},centro:[651.65,650.9],radio:600.35,radioUm:225,orilla:1.02,credito:"Foto: Trương Minh Khải · CC BY 4.0"},sr=46,_M={A:{color:1,puntos:[195,567,225,565,255,580,300,608,350,640,400,672,440,690,465,713,490,722,512,722,517,745,540,770,575,793,605,812,618,826,605,850,597,882,570,875,540,858,480,838,440,825,420,805,380,775,330,742,280,715,235,697,205,675,183,650,170,630,175,600]},B:{color:1,puntos:[535,655,560,660,600,680,650,705,700,735,730,765,735,790,732,835,728,848,700,842,660,828,618,826,605,812,575,793,540,770,517,745,512,722,528,700,532,675]},C:{color:1.25,puntos:[730,765,760,758,815,770,825,780,830,800,860,830,920,865,985,903,978,960,972,985,950,990,910,972,880,960,848,955,820,925,770,890,735,855,728,848,732,835,735,790]},D:{color:1.15,puntos:[320,452,350,458,400,485,460,515,520,530,560,555,620,585,680,620,730,650,790,690,822,715,818,745,815,770,760,758,730,765,700,735,650,705,600,680,560,660,535,655,525,648,505,637,470,635,460,620,420,590,370,555,325,522,300,492,298,480,305,462]},E:{color:1,puntos:[618,826,660,828,700,842,728,848,735,855,770,890,820,925,848,955,845,1018,800,1013,770,1008,735,1010,715,985,680,960,640,940,605,910,597,882,605,850]},F:{color:.08,puntos:[440,835,480,838,540,858,570,875,597,882,605,910,640,940,680,960,715,985,735,1010,725,1040,720,1068,690,1062,640,1045,580,1010,520,985,500,965,460,930,420,895,415,885,430,870,438,850]},G:{color:1.05,puntos:[60,600,100,612,150,625,170,630,183,650,205,675,235,697,280,715,330,742,380,775,420,805,440,825,438,850,430,870,415,885,380,885,330,860,270,825,210,797,185,787,140,755,90,717,58,698]}},Tg=ri.radioUm/ri.radio,xM=(n,e)=>[(n-ri.centro[0])*Tg,-(e-ri.centro[1])*Tg],Gr=Object.fromEntries(Object.entries(_M).map(([n,e])=>{let t=[];for(let i=0;i<e.puntos.length;i+=2)t.push(xM(e.puntos[i],e.puntos[i+1]));return[n,{id:n,color:e.color,contorno:t.reverse()}]}));function hd(n,e,t){let i=!1;for(let r=0,a=n.length-1;r<n.length;a=r++){let[s,o]=n[r],[l,c]=n[a];o>t!=c>t&&e<(l-s)*(t-o)/(c-o)+s&&(i=!i)}return i}var Eg=[.004,.0135,.003],wg=[["El campo","Foto real a 400× de cebolla morada. Trương Minh Khải, Wikimedia Commons, CC BY 4.0. Recortada y reducida.","https://commons.wikimedia.org/wiki/File:Plasmolysis_of_red_onion_(Allium_cepa)_cells.jpg"],["El color está en la vacuola","Collings (2019), Plants 8: 596.","https://doi.org/10.3390/plants8120596"],["La vacuola ocupa hasta 90 %","BioNumbers 108542, de Nobel (2005).","https://bionumbers.hms.harvard.edu/bionumber.aspx?id=108542"],["El citoplasma en red, pegado a la membrana","Reuzeau y otros (1997), Protoplasma 199: 173. Leído: el resumen. Aquí la red se dibuja más gruesa de lo que es.","https://doi.org/10.1007/BF01294505"],["Los cordones que la cruzan","Oparka y otros (1990), Planta 180: 555. Leído: el resumen.","https://doi.org/10.1007/BF02411454"],["Los hilos entre membrana y pared","Lang-Pauluzzi (2000), Journal of Microscopy 198: 188. Leído: el resumen.","https://doi.org/10.1046/j.1365-2818.2000.00677.x"],["Las fibras cruzadas de la pared","Zhang y otros (2016), The Plant Journal 85. Leído: el resumen.","https://doi.org/10.1111/tpj.13102"]];function Ag(n){n.colorSpace=dn,n.generateMipmaps=!0,n.minFilter=wi,n.magFilter=Bt,n.wrapS=n.wrapT=Qn,n.anisotropy=4;let e=n.image?.width||1024;return{uFoto:{value:n},uBorroso:{value:9},uRadio:{value:ri.radioUm},uMedia:{value:ri.radioUm*ri.orilla},uPorUm:{value:e/(2*ri.radioUm*ri.orilla)}}}var dd=`
uniform sampler2D uFoto; uniform float uBorroso, uRadio, uMedia, uPorUm;
vec3 campo(vec2 um) {                                                        // um: micrómetros en la muestra
  float r = length(um); vec2 uv = um / (2. * uMedia) + .5; vec3 c;
  if (uBorroso < .25) c = texture2D(uFoto, uv).rgb;
  else { c = vec3(0.); float lod = max(0., log2(uBorroso * uPorUm * .55)); for (int i = 0; i < 16; i++) { float a = float(i) * 2.39996, k = sqrt((float(i) + .5) / 16.) * uBorroso; c += textureLod(uFoto, uv + vec2(cos(a), sin(a)) * k / (2. * uMedia), lod).rgb; } c /= 16.; }
  float orilla = 1. - smoothstep(uRadio - 1.2, uRadio + .6, r);               // el diafragma del ocular corta el campo
  return c * orilla * mix(1., .86, smoothstep(.72, 1., r / uRadio));
}`;function Rg(n){let e=document.createElement("canvas");e.width=e.height=512;let t=new Sr(e);t.colorSpace=dn,t.generateMipmaps=!1,t.minFilter=Bt;let i={uMascara:{value:t},uCaja:{value:new ht(0,0,1,1)},uAbre:{value:0},uLejos:{value:0}},r=ri.radioUm*14,a=new ft(new Wi(r,r),new Jt({transparent:!0,depthWrite:!1,side:Pt,uniforms:{...n,...i},vertexShader:"varying vec2 vUm; void main() { vUm = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:dd+`uniform sampler2D uMascara; uniform vec4 uCaja; uniform float uAbre, uLejos; varying vec2 vUm;
      void main() { vec2 q = (vUm - uCaja.xy) / uCaja.zw; float d = all(greaterThan(q, vec2(0.))) && all(lessThan(q, vec2(1.))) ? texture2D(uMascara, q).r : 0.;
        gl_FragColor = vec4(campo(vUm) * mix(1., .55, uLejos), 1. - d * uAbre); }`}));a.renderOrder=20,a.frustumCulled=!1;function s(o){let l=Gr[o].contorno,c=l.map(f=>f[0]),u=l.map(f=>f[1]),h=6,m=Math.min(...c)-h,p=Math.min(...u)-h,d=Math.max(...c)-m+h,v=Math.max(...u)-p+h,g=e.getContext("2d");g.fillStyle="#000",g.fillRect(0,0,512,512),g.beginPath(),l.forEach((f,b)=>{let _=(f[0]-m)/d*512,S=(1-(f[1]-p)/v)*512;b?g.lineTo(_,S):g.moveTo(_,S)}),g.closePath(),g.fillStyle="#fff",g.fill(),i.uCaja.value.set(m,p,d,v),t.needsUpdate=!0}return{malla:a,recortar:s,...i}}function pd(n,e){if(e===_h)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ua||e===Zs){let t=n.getIndex();if(t===null){let a=[],s=n.getAttribute("position");if(s!==void 0){for(let o=0;o<s.count;o++)a.push(o);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Ua)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(r),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Cg(n){let e=new Map,t=new Map,i=n.clone();return Pg(n,i,function(r,a){e.set(a,r),t.set(r,a)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),o=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),i}function Pg(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Pg(n.children[i],e.children[i],t)}var hc=class extends ln{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new dc(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new dc(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nd(t)})}load(e,t,i,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=Fn.extractUrlBase(e);s=Fn.resolveURL(c,this.path)}else s=Fn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Ea(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(u){t(u),a.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Fg){try{s[tt.KHR_BINARY_GLTF]=new Fd(e)}catch(h){r&&r(h);return}a=JSON.parse(s[tt.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Vd(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,s[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let h=a.extensionsUsed[u],m=a.extensionsRequired||[];switch(h){case tt.KHR_MATERIALS_UNLIT:s[h]=new bd;break;case tt.KHR_DRACO_MESH_COMPRESSION:s[h]=new Ud(a,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:s[h]=new Od;break;case tt.KHR_MESH_QUANTIZATION:s[h]=new zd;break;default:m.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,a){i.parse(e,t,r,a)})}};function yM(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Rt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vd=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,u=new Fe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],bi);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Rr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Hs(u),c.distance=h;break;case"spot":c=new js(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),gn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,a=i.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},bd=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Di}extendParams(e,t,i){let r=[];e.color=new Fe(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],bi),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",a.baseColorTexture,Un))}return Promise.all(r)}},_d=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},xd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(a,a)}return Promise.all(r)}},yd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}},Md=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},Td=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],bi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Un)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},Ed=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},wd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let a=i.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(a[0],a[1],a[2],bi),Promise.all(r)}},Ad=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Rd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let a=i.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(a[0],a[1],a[2],bi),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Un)),Promise.all(r)}},Cd=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}},Pd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Rt(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},Ld=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},Id=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,s.source,l)}},Dd=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,s.source,l)}},dc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,m=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,h,m,r.mode,r.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(u*h);return s.decodeGltfBuffer(new Uint8Array(p),u,h,m,r.mode,r.filter),p})})}else return null}},Nd=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==Fi.TRIANGLES&&c.mode!==Fi.TRIANGLE_STRIP&&c.mode!==Fi.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=i.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],m=c[0].count,p=[];for(let d of h){let v=new Ne,g=new A,f=new It,b=new A(1,1,1),_=new yr(d.geometry,d.material,m);for(let M=0;M<m;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,M),l.SCALE&&b.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,v.compose(g,f,b));let S=null;for(let M in l)if(M==="_COLOR_0"){let x=l[M];_.instanceColor=new ci(x.array,x.itemSize,x.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(S===null){let E=_.geometry;S=new st,S.name=E.name;for(let C in E.attributes)S.setAttribute(C,E.attributes[C]);for(let C in E.morphAttributes)S.morphAttributes[C]=E.morphAttributes[C];E.index!==null&&S.setIndex(E.index),S.morphTargetsRelative=E.morphTargetsRelative;for(let C of E.groups)S.addGroup(C.start,C.count,C.materialIndex);E.boundingBox!==null&&(S.boundingBox=E.boundingBox.clone()),E.boundingSphere!==null&&(S.boundingSphere=E.boundingSphere.clone()),S.drawRange.start=E.drawRange.start,S.drawRange.count=E.drawRange.count,S.userData=Object.assign({},E.userData),_.geometry=S}let x=l[M];S.setAttribute(M,new ci(x.array,x.itemSize,x.normalized))}_t.prototype.copy.call(_,d),this.parser.assignFinalMaterial(_),p.push(_)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Fg="glTF",co=12,Lg={JSON:1313821514,BIN:5130562},Fd=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,co),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-co,a=new DataView(e,co),s=0;for(;s<r;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===Lg.JSON){let c=new Uint8Array(e,co+s,o);this.content=i.decode(c)}else if(l===Lg.BIN){let c=co+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ud=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let u in s){let h=kd[u]||u.toLowerCase();o[h]=s[u]}for(let u in e.attributes){let h=kd[u]||u.toLowerCase();if(s[u]!==void 0){let m=i.accessors[e.attributes[u]],p=Ha[m.componentType];c[h]=p.name,l[h]=m.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,m){r.decodeDracoFile(u,function(p){for(let d in p.attributes){let v=p.attributes[d],g=l[d];g!==void 0&&(v.normalized=g)}h(p)},o,c,bi,m)})})}},Od=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},zd=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},pc=class extends sn{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=i[a+s];return t}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(i-t)/u,m=h*h,p=m*h,d=e*c,v=d-c,g=-2*p+3*m,f=p-m,b=1-g,_=f-m+h;for(let S=0;S!==o;S++){let M=s[v+S+o],x=s[v+S+l]*u,E=s[d+S+o],C=s[d+S]*u;a[S]=b*M+_*x+g*E+f*C}return a}},MM=new It,Bd=class extends pc{interpolate_(e,t,i,r){let a=super.interpolate_(e,t,i,r);return MM.fromArray(a).normalize().toArray(a),a}},Fi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ha={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ig={9728:qi,9729:Bt,9984:zl,9985:Na,9986:Ir,9987:wi},Dg={33071:Qn,33648:Ol,10497:Da},md={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},or={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},SM={CUBICSPLINE:void 0,LINEAR:Wl,STEP:bh},fd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function TM(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ei({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cn})),n.DefaultMaterial}function Vr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function gn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function EM(n,e,t){let i=!1,r=!1,a=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(a=!0),i&&r&&a)break}if(!i&&!r&&!a)return Promise.resolve(n);let s=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let m=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;s.push(m)}if(r){let m=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(m)}if(a){let m=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(m)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],m=c[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=h),a&&(n.morphAttributes.color=m),n.morphTargetsRelative=!0,n})}function wM(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function AM(n){let e,t=n.extensions&&n.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gd(t.attributes):e=n.indices+":"+gd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+gd(n.targets[i]);return e}function gd(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Gd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function RM(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var CM=new Ne,Vd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&s<98?(this.textureLoader=new wr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ws(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ea(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(s){let o={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:i,userData:{}};return Vr(a,o,r),gn(o,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(i[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,u]of s.children.entries())a(u,o.children[c])};return a(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&i.push(a)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return i.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){i.load(Fn.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=md[r.type],o=Ha[r.componentType],l=r.normalized===!0,c=new o(r.count*s);return Promise.resolve(new Mt(c,s,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=md[r.type],c=Ha[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,m=r.byteOffset||0,p=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,d=r.normalized===!0,v,g;if(p&&p!==h){let f=Math.floor(m/p),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count,_=t.cache.get(b);_||(v=new c(o,f*p,r.count*p/u),_=new ga(v,p/u),t.cache.add(b,_)),g=new va(_,l,m%p/u,d)}else o===null?v=new c(r.count*l):v=new c(o,m,r.count*l),g=new Mt(v,l,d);if(r.sparse!==void 0){let f=md.SCALAR,b=Ha[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,S=r.sparse.values.byteOffset||0,M=new b(s[1],_,r.sparse.count*f),x=new c(s[2],S,r.sparse.count*l);o!==null&&(g=new Mt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,C=M.length;E<C;E++){let D=M[E];if(g.setX(D,x[E*l]),l>=2&&g.setY(D,x[E*l+1]),l>=3&&g.setZ(D,x[E*l+2]),l>=4&&g.setW(D,x[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,i=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=i.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,i){let r=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=s.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let m=(a.samplers||{})[s.sampler]||{};return u.magFilter=Ig[m.magFilter]||Bt,u.minFilter=Ig[m.minFilter]||wi,u.wrapS=Dg[m.wrapS]||Da,u.wrapT=Dg[m.wrapT]||Da,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==qi&&u.minFilter!==Bt,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(m=>m.clone());let s=r.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)u=i.getDependency("bufferView",s.bufferView).then(function(m){return new Promise(function(p,d){t.parse(m,p,d)})});else{if(s.bufferView!==void 0)l=i.getDependency("bufferView",s.bufferView).then(function(m){c=!0;let p=new Blob([m],{type:s.mimeType});return l=o.createObjectURL(p),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(m){return new Promise(function(p,d){let v=p;t.isImageBitmapLoader===!0&&(v=function(g){let f=new zt(g);f.needsUpdate=!0,p(f)}),t.load(Fn.resolveURL(m,a.path),v,void 0,d)})})}let h=u.then(function(m){return c===!0&&o.revokeObjectURL(l),gn(m,s),m.userData.mimeType=s.mimeType||RM(s.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),m});return this.sourceCache[e]=h,h}assignTexture(e,t,i,r){let a=this;return this.getDependency("texture",i.index).then(function(s){if(!s)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(s=s.clone(),s.channel=i.texCoord),a.extensions[tt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new xa,vi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new _a,vi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(r||a||s){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return ei}loadMaterial(e){let t=this,i=this.json,r=this.extensions,a=i.materials[e],s,o={},l=a.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let h=r[tt.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),c.push(h.extendParams(o,a,t))}else{let h=a.pbrMetallicRoughness||{};if(o.color=new Fe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let m=h.baseColorFactor;o.color.setRGB(m[0],m[1],m[2],bi),o.opacity=m[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Un)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Pt);let u=a.alphaMode||fd.OPAQUE;if(u===fd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===fd.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==Di&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new ae(1,1),a.normalTexture.scale!==void 0)){let h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&s!==Di&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==Di){let h=a.emissiveFactor;o.emissive=new Fe().setRGB(h[0],h[1],h[2],bi)}return a.emissiveTexture!==void 0&&s!==Di&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,Un)),Promise.all(c).then(function(){let h=new s(o);return a.name&&(h.name=a.name),gn(h,a),t.associations.set(h,{materials:e}),a.extensions&&Vr(r,h,a),h})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function a(o){return i[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Ng(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=AM(c),h=r[u];if(h)s.push(h.promise);else{let m;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?m=a(c):m=Ng(new st,c,t),c.mode===Fi.TRIANGLE_STRIP?m=m.then(p=>pd(p,Zs)):c.mode===Fi.TRIANGLE_FAN&&(m=m.then(p=>pd(p,Ua))),r[u]={primitive:c,promise:m},s.push(m)}}return Promise.all(s)}loadMesh(e){let t=this,i=this.json,r=this.extensions,a=i.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let u=s[l].material===void 0?TM(this.cache):this.getDependency("material",s[l].material);o.push(u)}return o.push(t.loadGeometries(s)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,d=u.length;p<d;p++){let v=u[p],g=s[p],f,b=c[p];if(g.mode===Fi.TRIANGLES||g.mode===Fi.TRIANGLE_STRIP||g.mode===Fi.TRIANGLE_FAN||g.mode===void 0){let _=a.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");_&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=_&&S?new Ss(v,b):new ft(v,b),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(g.mode===Fi.LINES)f=new ws(v,b);else if(g.mode===Fi.LINE_STRIP)f=new Mr(v,b);else if(g.mode===Fi.LINE_LOOP)f=new As(v,b);else if(g.mode===Fi.POINTS)f=new Rs(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(f.geometry.morphAttributes).length>0&&wM(f,a),f.name=t.createUniqueName(a.name||"mesh_"+e),gn(f,a),g.extensions&&Vr(r,f,g),t.assignFinalMaterial(f),h.push(f)}for(let p=0,d=h.length;p<d;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return a.extensions&&Vr(r,h[0],a),h[0];let m=new Qt;a.extensions&&Vr(r,m,a),t.associations.set(m,{meshes:e});for(let p=0,d=h.length;p<d;p++)m.add(h[p]);return m})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Nt(Xl.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Ar(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),gn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,a=t.joints.length;r<a;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let a=r.pop(),s=r,o=[],l=[];for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h){o.push(h);let m=new Ne;a!==null&&m.fromArray(a.array,c*16),l.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ts(o,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],o=[],l=[],c=[],u=[];for(let h=0,m=r.channels.length;h<m;h++){let p=r.channels[h],d=r.samplers[p.sampler],v=p.target,g=v.node,f=r.parameters!==void 0?r.parameters[d.input]:d.input,b=r.parameters!==void 0?r.parameters[d.output]:d.output;v.node!==void 0&&(s.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",b)),c.push(d),u.push(v))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let m=h[0],p=h[1],d=h[2],v=h[3],g=h[4],f=[];for(let _=0,S=m.length;_<S;_++){let M=m[_],x=p[_],E=d[_],C=v[_],D=g[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let R=i._createAnimationTracks(M,x,E,C,D);if(R)for(let k=0;k<R.length;k++)f.push(R[k])}let b=new Ta(a,void 0,f);return gn(b,r),b})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){let s=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),s})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],a=i._loadNodeShallow(e),s=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)s.push(i.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let u=c[0],h=c[1],m=c[2];m!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(m,CM)});for(let p=0,d=h.length;p<d;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,d=h[0];u.pivot=new A().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],d.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(a.isBone===!0?u=new ba:c.length>1?u=new Qt:c.length===1?u=c[0]:u=new _t,u!==c[0])for(let h=0,m=c.length;h<m;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=s),gn(u,a),a.extensions&&Vr(i,u,a),a.matrix!==void 0){let h=new Ne;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,a=new Qt;i.name&&(a.name=r.createUniqueName(i.name)),gn(a,i),i.extensions&&Vr(t,a,i);let s=i.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(r.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let m=l[u];m.parent!==null?a.add(Cg(m)):a.add(m)}let c=u=>{let h=new Map;for(let[m,p]of r.associations)(m instanceof vi||m instanceof zt)&&h.set(m,p);return u.traverse(m=>{let p=r.associations.get(m);p!=null&&h.set(m,p)}),h};return r.associations=c(a),a})}_createAnimationTracks(e,t,i,r,a){let s=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}or[a.path]===or.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(or[a.path]){case or.weights:u=Dn;break;case or.rotation:u=on;break;case or.translation:case or.scale:u=Nn;break;default:i.itemSize===1?u=Dn:u=Nn;break}let h=r.interpolation!==void 0?SM[r.interpolation]:Wl,m=this._getArrayFromAccessor(i);for(let p=0,d=l.length;p<d;p++){let v=new u(l[p]+"."+or[a.path],t.array,m,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),s.push(v)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Gd(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof on?Bd:pc;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function PM(n,e,t){let i=e.attributes,r=new li;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),o.normalized){let u=Gd(Ha[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new A,l=new A;for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h.POSITION!==void 0){let m=t.json.accessors[h.POSITION],p=m.min,d=m.max;if(p!==void 0&&d!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(d[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(d[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(d[2]))),m.normalized){let v=Gd(Ha[m.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;let s=new Kt;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=s}function Ng(n,e,t){let i=e.attributes,r=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){n.setAttribute(o,l)})}for(let s in i){let o=kd[s]||s.toLowerCase();o in n.attributes||r.push(a(i[s],o))}if(e.indices!==void 0&&!n.index){let s=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(s)}return et.workingColorSpace!==bi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),gn(n,e),PM(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?EM(n,e.targets,t):n})}var Ug=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(n),a,s=WebAssembly.instantiate(r,{}).then(function(f){a=f.instance,a.exports.__wasm_call_ctors()});function o(f){for(var b=new Uint8Array(f.length),_=0;_<f.length;++_){var S=f.charCodeAt(_);b[_]=S>96?S-97:S>64?S-39:S+4}for(var M=0,_=0;_<f.length;++_)b[M++]=b[_]<60?i[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,M)}function l(f,b,_,S,M,x,E){var C=f.exports.sbrk,D=S+3&-4,R=C(D*M),k=C(x.length),N=new Uint8Array(f.exports.memory.buffer);N.set(x,k);var G=b(R,S,M,k,x.length);if(G==0&&E&&E(R,D,M),_.set(N.subarray(R,R+S*M)),C(R-C(0)),G!=0)throw new Error("Malformed buffer data: "+G)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],m=0;function p(f){var b={object:new Worker(f),pending:0,requests:{}};return b.object.onmessage=function(_){var S=_.data;b.pending-=S.count,b.requests[S.id][S.action](S.value),delete b.requests[S.id]},b}function d(f){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([b],{type:"text/javascript"}),S=URL.createObjectURL(_),M=h.length;M<f;++M)h[M]=p(S);for(var M=f;M<h.length;++M)h[M].object.postMessage({});h.length=f,URL.revokeObjectURL(S)}function v(f,b,_,S,M){for(var x=h[0],E=1;E<h.length;++E)h[E].pending<x.pending&&(x=h[E]);return new Promise(function(C,D){var R=new Uint8Array(_),k=++m;x.pending+=f,x.requests[k]={resolve:C,reject:D},x.object.postMessage({id:k,count:f,size:b,source:R,mode:S,filter:M},[R.buffer])})}function g(f){var b=f.data;self.ready.then(function(_){if(!b.id)return self.close();try{var S=new Uint8Array(b.count*b.size);l(_,_.exports[b.mode],S,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:S},[S.buffer])}catch(M){self.postMessage({id:b.id,count:b.count,action:"reject",value:M})}})}return{ready:s,supported:!0,useWorkers:function(f){d(f)},decodeVertexBuffer:function(f,b,_,S,M){l(a,a.exports.meshopt_decodeVertexBuffer,f,b,_,S,a.exports[c[M]])},decodeIndexBuffer:function(f,b,_,S){l(a,a.exports.meshopt_decodeIndexBuffer,f,b,_,S)},decodeIndexSequence:function(f,b,_,S){l(a,a.exports.meshopt_decodeIndexSequence,f,b,_,S)},decodeGltfBuffer:function(f,b,_,S,M,x){l(a,a.exports[u[M]],f,b,_,S,a.exports[c[x]])},decodeGltfBufferAsync:function(f,b,_,S,M){return h.length>0?v(f,b,_,u[S],c[M]):s.then(function(){var x=new Uint8Array(f*b);return l(a,a.exports[u[S]],x,f,b,_,a.exports[c[M]]),x})}}})();var Wa=new A(0,.317,.094),mc=new A(0,Math.SQRT1_2,Math.SQRT1_2),jd=.011,LM=.0112,IM=/ocular|funda|aceite|papel_seda|caja_laminillas|laminilla_mejilla/,DM=[[/crema/,15856889,.28,0],[/negro_gastado|negro_mate|hule/,1316637,.42,.1],[/cromo|metal_carro/,12831188,.2,1],[/metal_pintado/,7042180,.34,.75],[/grabado_blanco/,15922424,.6,0],[/grabado/,2237998,.6,0],[/coral/,14829631,.35,0],[/led/,16777215,.4,0],[/lente|vidrio_lente/,725552,.05,.2],[/banda_4x/,14039604,.4,0],[/banda_10x/,15774761,.4,0],[/banda_40x/,4030422,.4,0],[/banda_100x/,15922424,.4,0],[/filtro/,7317736,.3,0],[/muestra_cebolla$/,11561656,.5,0]];function NM(n){n.updateMatrixWorld(!0);let e=new Map,t=new A,i=new Ve;n.traverse(a=>{if(!a.isMesh)return;for(let p=a;p;p=p.parent)if(IM.test(p.name))return;let s=DM.find(([p])=>p.test(a.material.name)),o=/vidrio_laminilla|vidrio_canto|esmerilado|agua/.test(a.material.name);if(!s&&!o)return;let l=s?s[0].toString():"vidrio",c=e.get(l)||{c:s,p:[],n:[],i:[]};e.set(l,c);let u=a.geometry.attributes.position,h=a.geometry.attributes.normal,m=c.p.length/3;i.getNormalMatrix(a.matrixWorld);for(let p=0;p<u.count;p++)t.fromBufferAttribute(u,p).applyMatrix4(a.matrixWorld),c.p.push(t.x,t.y,t.z),t.fromBufferAttribute(h,p).applyMatrix3(i).normalize(),c.n.push(t.x,t.y,t.z);for(let p of a.geometry.index.array)c.i.push(m+p);a.geometry.dispose()});let r=new Qt;for(let a of e.values()){let s=new st;s.setAttribute("position",new Ue(a.p,3)),s.setAttribute("normal",new Ue(a.n,3)),s.setIndex(a.i);let o=a.c?new ei({color:a.c[1],roughness:a.c[2],metalness:a.c[3]}):new ei({color:14478591,roughness:.08,transparent:!0,opacity:.35});a.c&&/led/.test(a.c[0].source)&&(o.emissive.set(16777215),o.emissiveIntensity=1.6);let l=new ft(s,o);l.castShadow=!!a.c,l.receiveShadow=!0,r.add(l)}return r}function FM(n){let e=new Kn,t=(a,s,o,l,c,u,h)=>{let m=new ft(new Wi(a,s),new Di({color:new Fe(u).multiplyScalar(h),side:Pt}));m.position.set(o,l,c),m.lookAt(0,0,0),e.add(m)};e.background=new Fe(10134968).multiplyScalar(.62),t(5,3.4,-4,5,3,16777215,7),t(1.1,7,6,1.5,2,14674431,6),t(7,1.2,0,2,-6,16777215,3),t(14,14,0,-4,0,14541806,.7);let i=new za(n),r=i.fromScene(e,.03).texture;return i.dispose(),e.traverse(a=>{a.isMesh&&(a.geometry.dispose(),a.material.dispose())}),r}function UM(){let n=document.createElement("canvas");n.width=1024,n.height=64;let e=n.getContext("2d");e.fillStyle="#fff",e.font="600 46px Inter, system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("10× / 18",512,34);let t=new Sr(n);return t.anisotropy=8,t}function OM(n,e){let t=new Qt,i=(d,v)=>new ae(d/1e3,v/1e3),r=e?96:56,a=new ei({color:987414,roughness:.62,side:Pt}),s=new ei({color:1514275,roughness:.3,metalness:.35}),o=new ei({color:13620962,roughness:.16,metalness:1,side:Pt}),l=(d,v,g=r)=>{let f=new ft(new Sa(d,g),v);return f.castShadow=f.receiveShadow=!0,t.add(f),f},c=(d,v,g,f,b,_)=>Array.from({length:_+1},(S,M)=>{let x=f+(b-f)*M/_;return i(d+g*Math.cos(x),v+g*Math.sin(x))});l([i(14.4,-42.6),i(15.2,-42.8),i(15.4,-43.4),i(15.4,-60)],new ei({color:15856889,roughness:.28})),l([i(15.4,-59),i(18.6,-59.4),i(19.4,-60.4),i(19.4,-66),i(18.6,-67),i(15,-67)].reverse(),s),l([i(20.4,-66),i(20.8,-67),i(20.8,-84)].reverse(),new ei({color:15856889,roughness:.28})),l([i(14.4,-43),i(14.4,-27),i(15.1,-26.4),i(15.1,-20)],s),l([i(15.12,-20),i(15.5,-19.6),i(15.5,-18.6),i(15.12,-18.2)],o),l([i(15.1,-18.2),i(15.1,-8.4)],s),l([i(15.1,-8.4),i(16.3,-7.6),i(16.6,-6),i(16.6,1.2),...c(14.6,3.2,2.05,-.6,Math.PI*.82,e?12:7),i(12.4,1.6),i(11.9,.4)],a),l([i(12.1,.7),i(11.6,.95),i(11.15,.4),i(11.1,-2.6)],o);{let d=e?84:48,v=new yr(new Yn(4e-4,4e-4,.0062,5,1,!0),a,d),g=new _t;for(let f=0;f<d;f++){let b=f/d*Math.PI*2;g.position.set(Math.cos(b)*.01652,-.0024,Math.sin(b)*.01652),g.updateMatrix(),v.setMatrixAt(f,g.matrix)}t.add(v)}let u=new ft(new Yn(.01516,.01516,.0056,r,1,!0),new ei({map:UM(),transparent:!0,roughness:.6}));u.position.y=-.0135,u.rotation.y=Math.PI,t.add(u);let h={uTan:{value:.2},uU:{value:new A},uW:{value:new A},uEje:{value:mc},uLente:{value:Wa},uPupila:{value:new ae(jd,.0027)},uCerca:{value:0}},m=new Zn(.028,e?56:32,e?16:9,0,Math.PI*2,0,Math.asin(LM/.028));m.translate(0,-.028,0);let p=new ft(m,new Jt({uniforms:{...n,...h},vertexShader:"varying vec3 vP, vN; void main() { vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:dd+`uniform float uTan, uCerca; uniform vec3 uU, uW, uEje, uLente; uniform vec2 uPupila; varying vec3 vP, vN;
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
      }`}));return t.add(p),t.position.copy(Wa),t.quaternion.setFromUnitVectors(new A(0,1,0),mc),h.uW.value.set(0,Math.SQRT1_2,-Math.SQRT1_2),h.uU.value.set(1,0,0),{grupo:t,uL:h}}async function Og(n,e,{nivel:t}){let i=await new hc().setMeshoptDecoder(Ug).loadAsync(new URL("../microscopio-demo/microscopio-ligera.glb",new URL("../aparato.js",import.meta.url).href).href),r=new Kn,a=NM(i.scene),s=OM(e,t!=="ligera");r.add(a,s.grupo),r.environment=FM(n),r.environmentIntensity=.85,r.background=null;let o=new Rr(16777215,1.7);if(o.position.set(-.35,.75,.42),o.target.position.set(0,.15,0),r.add(o,o.target),t!=="ligera"){n.shadowMap.enabled=!0,n.shadowMap.type=Pr,o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.radius=5,o.shadow.bias=-6e-4,o.shadow.normalBias=6e-4;let h=o.shadow.camera;h.left=h.bottom=-.24,h.right=h.top=.24,h.near=.3,h.far=1.5}{let h=new ft(new Wi(6,6),new Jt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main() { v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 v; void main() { vec2 q = abs(v - vec2(.02, .01)) - vec2(.05, .075); float d = length(max(q, 0.)); gl_FragColor = vec4(.16, .2, .3, .42 * exp(-d * 34.) + .16 * exp(-d * 9.)); }"}));h.rotation.x=-Math.PI/2,h.position.y=-.003,r.add(h)}let l=0,c=0;r.traverse(h=>{let m=h;m.isMesh&&(l+=(m.geometry.index?m.geometry.index.count/3:0)*(m.count||1),c++)});let u=h=>{r.environmentIntensity=.85*(1-h),o.intensity=1.7*(1-h)};return{escena:r,uL:s.uL,apagar:u,triangulos:l,llamadas:c,soltar(){r.traverse(h=>{let m=h;m.isMesh&&(m.geometry.dispose(),m.material.dispose())}),r.environment?.dispose()}}}var Bg=(n,e)=>`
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
`,Ui=`
uniform float uReloj, uConc, uColor, uTecho, uPiso, uPasos, uVuelta, uFuera; uniform vec3 uAbsorbe, uEjeX, uEjeY, uMedio, uEjes;
float azar(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float ruido(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(azar(i), azar(i + vec2(1, 0)), f.x), mix(azar(i + vec2(0, 1)), azar(i + vec2(1, 1)), f.x), f.y); }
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
`,fc=`
float corre(vec2 uv) { float carril = floor(uv.y * 26.), v = (azar(vec2(carril, 3.)) - .35) * 1.5, s = uv.x * uVuelta; return ruido(vec2(s * .16 - uReloj * v * 1.1, uv.y * 70.)) * .6 + ruido(vec2(s * .55 - uReloj * v * 3.2, uv.y * 150.)) * .4; }
// hilos de una red: donde dos puntos quedan a la misma distancia. Regresa la distancia al hilo más cercano (en mallas)
float red(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), r = g - f + .5 + .42 * sin(uReloj * .35 + 6.283 * vec2(azar(i + g), azar(i + g + 31.7))); float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(b) - sqrt(a); }
`,zg="float r = length(vQ); if (r > 1.) discard;",pt={paredV:`varying vec3 vP, vN; varying vec2 vUV;
void main() { vec2 uv = position.xy / REJA; vUV = uv; vN = -afueraPared(uv); vP = pared(uv) - vN * .5; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,paredF:`uniform sampler2D tDetras; uniform float uSal; varying vec3 vP, vN; varying vec2 vUV;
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
void main() { vec2 uv = vec2(fract(aS.x + uReloj * aS.z / uVuelta), aS.y + .006 * sin(uReloj * .5 + aS.x * 40.)); vec3 p = forma(uv) - afuera(uv) * (.4 + aS.w); vec4 q = viewMatrix * vec4(p, 1.); vA = smoothstep(3., 9., -q.z); q.xy += position.xy * aS.w * .5; vQ = position.xy; gl_Position = projectionMatrix * q; }`,granoF:`varying vec2 vQ; varying float vA; void main() { ${zg} float b = smoothstep(-.7, 1., -vQ.y); vec3 c = mix(vec3(.74, .82, .88), vec3(1.), b * .7 + .3 * smoothstep(.8, .1, r)); gl_FragColor = vec4(c, vA * smoothstep(1., .45, r) * .8); }`,quitaF:"varying vec3 vP, vN; varying vec2 vUV; void main() { vec3 V = normalize(vP - cameraPosition); gl_FragColor = vec4(pasa(uFuera > .5 ? cuerda(vP, V) : max(0., distance(vP, cameraPosition) - entrada(V))), 1.); }",daF:`varying vec3 vP, vN; varying vec2 vUV;
void main() { vec3 V = normalize(vP - cameraPosition), N = normalize(vN); float d = distance(vP, cameraPosition), d0 = uFuera > .5 ? d - min(d, cuerda(vP, V)) : min(d, entrada(V)); N = normalize(N + (corre(vUV) - .5) * .35 * vec3(uEjeX.xy, .4));
  vec3 H = normalize(normalize(vec3(.25, .1, -1.)) - V); float s = pow(max(0., dot(N, H)), 50.) * .2 + pow(1. - abs(dot(V, N)), 4.) * .1;
  gl_FragColor = vec4(brillo(V, d0, d) + pasa(d - d0) * vec3(.8, .95, 1.) * s, 1.); }`,cordon:n=>`uniform float uReloj; uniform vec3 uA[${n}], uB[${n}], uM[${n}];
vec3 cordon(int i, float k) { return mix(mix(uA[i], uM[i], k), mix(uM[i], uB[i], k), k) + vec3(0., 0., sin(k * 6.283 + float(i) * 2. + uReloj * .25) * .5); }`,cordonV:`attribute float aI; varying vec3 vP, vN; varying vec2 vK;
void main() { int i = int(aI + .5); float k = position.x, e = 6.28318 * position.y; vec3 t = normalize(cordon(i, min(1., k + .02)) - cordon(i, max(0., k - .02))), a = normalize(cross(t, vec3(.1, .2, 1.))), b = cross(t, a);
  float r = mix(.42, 2.4, pow(abs(k * 2. - 1.), 7.)) + .3 * smoothstep(.3, 1., sin(k * 26. - uReloj * 1.2 + float(i) * 3.)); vK = vec2(k, position.y + float(i)); vN = a * cos(e) + b * sin(e); vP = cordon(i, k) + vN * r; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,cordonF:`varying vec3 vP, vN; varying vec2 vK; void main() { vec3 V = normalize(vP - cameraPosition), N = normalize(vN); if (dot(N, V) > 0.) N = -N; float d = distance(vP, cameraPosition), d0 = min(d, entrada(V)), f = 1. - abs(dot(N, V)), l = .5 - .5 * N.z;
  gl_FragColor = vec4(mix(vec3(.80, .87, .92), vec3(1.), l * .6 + f * .4) * pasa(d - d0) + brillo(V, d0, d), (.16 + .62 * f + .3 * smoothstep(.45, .8, ruido(vec2(vK.x * 34. - uReloj * 1.1, vK.y * 9.)))) * smoothstep(20., 60., d) * smoothstep(0., .07, vK.x) * smoothstep(1., .93, vK.x)); }`,viajeroV:`attribute vec4 aS; varying vec2 vQ; varying vec3 vP; varying float vA;
void main() { int i = int(aS.x + .5); float k = fract(aS.y + uReloj * aS.z / distance(uA[i], uB[i])); vP = cordon(i, k) + vec3(sin(aS.y * 90.), cos(aS.y * 70.), sin(aS.y * 50.)) * .7; vec4 q = viewMatrix * vec4(vP, 1.); vA = smoothstep(8., 22., -q.z); q.xy += position.xy * aS.w * .5; vQ = position.xy; gl_Position = projectionMatrix * q; }`,viajeroF:`varying vec2 vQ; varying vec3 vP; varying float vA; void main() { ${zg} vec3 V = normalize(vP - cameraPosition); float d = distance(vP, cameraPosition), d0 = min(d, entrada(V)); gl_FragColor = vec4(mix(vec3(.78, .86, .92), vec3(1.), smoothstep(-.7, 1., -vQ.y)) * pasa(d - d0) + brillo(V, d0, d) * .6, vA * smoothstep(1., .75, r) * .95); }`,bolaV:"varying vec3 vP, vN, vL; void main() { vL = position; vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; vN = normalize(mat3(modelMatrix) * (normal / vec3(1., 1., .6))); gl_Position = projectionMatrix * viewMatrix * p; }",nucleoF:`varying vec3 vP, vN, vL; uniform vec3 uC;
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
  vA = min(1., abs(uFlujo)) * sin(k * 3.14159) * smoothstep(4., 10., -q.z); vec2 e = position.xy * vec2(.26, .95); q.xy += vec2(d.y, -d.x) * e.x + d * e.y; vQ = position.xy; gl_Position = projectionMatrix * q; }`,aguaF:"varying vec2 vQ; varying float vA; void main() { gl_FragColor = vec4(.84, .97, 1., vA * smoothstep(1., .35, length(vQ))); }"};var lt=96,_i=34,zM={ligera:{granos:420,hilos:260,pasos:4},alta:{granos:1100,hilos:620,pasos:7},deluxe:{granos:1900,hilos:1e3,pasos:12}},BM=9,gc=1.7,pi=(n,e,t)=>n+(e-n)*t,qd=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),kg=(n,e,t)=>{let i=qd((t-n)/(e-n));return i*i*(3-2*i)},Hd=n=>()=>(n=n*16807%2147483647)/2147483647;function kM(n,e){let t=[],i=n.length;for(let o=0;o<i;o++)for(let l=0;l<12;l++){let c=l/12,u=n[(o+i-1)%i],h=n[o],m=n[(o+1)%i],p=n[(o+2)%i];t.push([0,1].map(d=>.5*(2*h[d]+(m[d]-u[d])*c+(2*u[d]-5*h[d]+4*m[d]-p[d])*c*c+(3*h[d]-u[d]-3*m[d]+p[d])*c*c*c)))}let r=[0];for(let o=1;o<=t.length;o++){let l=t[o-1],c=t[o%t.length];r.push(r[o-1]+Math.hypot(c[0]-l[0],c[1]-l[1]))}let a=r[t.length],s=[];for(let o=0,l=0;o<e;o++){let c=a*o/e;for(;r[l+1]<c;)l++;let u=t[l],h=t[(l+1)%t.length],m=(c-r[l])/(r[l+1]-r[l]||1);s.push([pi(u[0],h[0],m),pi(u[1],h[1],m)])}return{puntos:s,largo:a}}var Xd=(n,e)=>n[(e+n.length-1)%n.length],uo=(n,e)=>n[(e+1)%n.length];function GM(n,e){for(let t=0;t<e;t++)n=n.map((i,r)=>{let a=Xd(n,r),s=uo(n,r);return[i[0]/2+(a[0]+s[0])/4,i[1]/2+(a[1]+s[1])/4]});return n}var VM=n=>n.map((e,t)=>{let i=Xd(n,t),r=uo(n,t),a=Math.hypot(r[0]-i[0],r[1]-i[1])||1;return[(r[1]-i[1])/a,-(r[0]-i[0])/a]}),Vg=n=>n.reduce((e,t)=>[e[0]+t[0]/n.length,e[1]+t[1]/n.length],[0,0]);function jM(n,e){let t=Vg(n),i=g=>(g[0]-t[0])*e.x+(g[1]-t[1])*e.y,r=g=>-(g[0]-t[0])*e.y+(g[1]-t[1])*e.x,a=n.map(i),s=Math.min(...a),o=Math.max(...a),l=24,c=Array.from({length:l+1},(g,f)=>{let b=pi(s+5,o-5,f/l),_=[];for(let S=0;S<n.length;S++){let M=a[S],x=a[(S+1)%n.length];M>b!=x>b&&_.push(pi(r(n[S]),r(uo(n,S)),(b-M)/(x-M)))}return(Math.min(..._)+Math.max(..._))/2}),u=0,h=0,m=0,p=0;c.forEach((g,f)=>{let b=f/l-.5;u+=g,h+=b,m+=b*b,p+=b*g});let d=(p-h*u/(l+1))/(m-h*h/(l+1)),v=u/(l+1);return n.map(g=>{let f=qd(i(g),s+14,o-14),b=v+d*((f-s-5)/(o-s-10)-.5);return[t[0]+e.x*f-e.y*b,t[1]+e.y*f+e.x*b]})}function HM(n,e,t){let r=Array.from({length:241},(s,o)=>{let l=o/240*(Math.PI/2);return[Math.pow(Math.max(0,Math.cos(l)),2/n),Math.pow(Math.sin(l),2/n)]}),a=[0];for(let s=1;s<=240;s++)a.push(a[s-1]+Math.hypot((r[s][0]-r[s-1][0])*e,(r[s][1]-r[s-1][1])*t));return s=>{let o=s*a[240],l=1;for(;l<240&&a[l]<o;)l++;let c=(o-a[l-1])/(a[l]-a[l-1]||1);return[pi(r[l-1][0],r[l][0],c),pi(r[l-1][1],r[l][1],c)]}}function Gg(n,e,t,i,r){let a=new Float32Array(lt*_i*3),s=HM(i,18,t/2);for(let o=0;o<_i;o++){let l=2*o/(_i-1)-1,[c,u]=s(Math.abs(l));for(let h=0;h<lt;h++)a.set([pi(e[h][0],n[h][0],c),pi(e[h][1],n[h][1],c),r+Math.sign(l)*u*t/2],(o*lt+h)*3)}return a}var Wd=()=>{let n=new Cr;return n.setAttribute("position",new Mt(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),n.setIndex([0,1,2,1,3,2]),n};function jg(n,{nivel:e="alta",vecinas:t=[]}={}){let i=zM[e],{puntos:r,largo:a}=kM(n.contorno,lt),s=VM(r),o=r.map((V,ne)=>[V[0]-s[ne][0]*gc,V[1]-s[ne][1]*gc]),l=Vg(r),c=-sr/2-1,u=0,h=0,m=0;for(let V of r){let ne=V[0]-l[0],j=V[1]-l[1];u+=ne*ne,h+=ne*j,m+=j*j}let p=.5*Math.atan2(2*h,u-m),d=new A(Math.cos(p),Math.sin(p),0);d.y<0&&d.negate();let v=new A(-d.y,d.x,0),g=new A(l[0],l[1],c),f=V=>(V[0]-l[0])*d.x+(V[1]-l[1])*d.y,b=V=>(V[0]-l[0])*v.x+(V[1]-l[1])*v.y,_=o.map(f),S=Math.min(..._),M=Math.max(..._),x=M-S,E=jM(o,d),C=Gg(o,E,sr+2,6,c),D=GM(o,70).map(V=>{let ne=f(V)*.67,j=b(V)*.8;return[l[0]+d.x*ne+v.x*j,l[1]+d.y*ne+v.y*j]}),R=Math.max(...E.map(V=>Math.abs(f(V)))),k=Math.min(...[1,-1].map(V=>Math.max(...D.map(ne=>V*f(ne)))))-14,N=E.map(V=>{let ne=f(V)*k/R,j=b(V)*.8;return[l[0]+d.x*ne+v.x*j,l[1]+d.y*ne+v.y*j]}),G=Gg(D,N,sr*.78,2.3,c),J=new Float32Array(lt*_i*4),ie=new Float32Array(lt*_i*4),K=0;for(let V=0;V<lt*_i;V++){let ne=Math.abs(f([C[V*3],C[V*3+1]]));for(let j=0;j<3;j++)J[V*4+j]=C[V*3+j],ie[V*4+j]=G[V*3+j];J[V*4+3]=ne,K=Math.max(K,ne)}for(let V=0;V<lt*_i;V++)J[V*4+3]/=K;let U=(V,ne=lt,j=_i)=>{let oe=new Jn(V,ne,j,Ji,Ki);return oe.needsUpdate=!0,oe},H=0,se=(V,ne,j)=>{let oe=(Math.min(_i-1,ne)*lt+(V%lt+lt)%lt)*4,ue=kg(0,1,j*1.6-(1-J[oe+3])*.6);return[0,1,2].map(we=>pi(J[oe+we],ie[oe+we],ue))};function ve(V,ne,j=H){let oe=(V%1+1)%1*lt,ue=ne*(_i-1),we=Math.floor(oe),Pe=Math.floor(ue),ke=oe-we,Tt=ue-Pe,fi=se(we,Pe,j),F=se(we+1,Pe,j),Jr=se(we,Pe+1,j),Ya=se(we+1,Pe+1,j),[Ct,$a,Za]=[0,1,2].map(kn=>pi(pi(fi[kn],F[kn],ke),pi(Jr[kn],Ya[kn],ke),Tt));return new A(Ct,$a,Za)}function Ae(V){let ne=0,j=[l[0],l[1],c],oe=we=>we.map((Pe,ke)=>Pe-j[ke]),ue=(we,Pe,ke)=>we[0]*(Pe[1]*ke[2]-Pe[2]*ke[1])-we[1]*(Pe[0]*ke[2]-Pe[2]*ke[0])+we[2]*(Pe[0]*ke[1]-Pe[1]*ke[0]);for(let we=0;we<_i-1;we++)for(let Pe=0;Pe<lt;Pe++){let ke=oe(se(Pe,we,V)),Tt=oe(se(Pe+1,we,V)),fi=oe(se(Pe+1,we+1,V)),F=oe(se(Pe,we+1,V));ne+=ue(ke,Tt,fi)+ue(ke,fi,F)}return Math.abs(ne)/6}let $=Ae(0),ce=Array.from({length:41},(V,ne)=>Ae(ne/40)/$),me=V=>{for(let ne=1;ne<=40;ne++)if(ce[ne]<=V)return qd((ne-1+(ce[ne-1]-V)/(ce[ne-1]-ce[ne]||1))/40);return 1},he=new Float32Array(lt*4),Ee=r.map((V,ne)=>{let j=V[0]+s[ne][0]*9,oe=V[1]+s[ne][1]*9,ue=t.find(we=>we.dentro(j,oe));return Math.min(1,ue?ue.color:.5)}),de=r.map((V,ne)=>t.findIndex(j=>j.dentro(V[0]+s[ne][0]*9,V[1]+s[ne][1]*9)));for(let V=0;V<lt;V++)he[V*4]=Ee[V]*.4+(uo(Ee,V)+Xd(Ee,V))*.3,he[V*4+1]=de[V]!==uo(de,V)?1:0,he[V*4+3]=1;let Se={tPared:{value:U(J)},tChica:{value:U(ie)},tDetras:{value:U(he,lt,1)},uT:{value:0},uReloj:{value:0},uConc:{value:1},uColor:{value:n.color},uTecho:{value:c+sr/2},uPiso:{value:c-sr/2},uAbsorbe:{value:new A(...Eg)},uEjeX:{value:d},uEjeY:{value:v},uPasos:{value:i.pasos},uFlujo:{value:0},uSal:{value:0},uPx:{value:.002},uVuelta:{value:a},uFuera:{value:0},uMedio:{value:g},uEjes:{value:new A(1,1,1)}},Oe=null,Ie=Bg(lt,_i),te=new Qt,le=new Kt(g.clone(),x),P=(V,ne,j)=>{let oe=new Jt({depthWrite:!ne.transparent,...ne,uniforms:{...Se,...ne.uniforms||{}}});V.boundingSphere=le;let ue=new ft(V,oe);return ue.frustumCulled=!1,ue.renderOrder=j,te.add(ue),ue},X=new st;{let V=[],ne=[];for(let j=0;j<_i;j++)for(let oe=0;oe<=lt;oe++)V.push(oe,j,0);for(let j=0;j<_i-1;j++)for(let oe=0;oe<lt;oe++){let ue=j*(lt+1)+oe,we=ue+lt+1;ne.push(ue,ue+1,we+1,ue,we+1,we)}X.setAttribute("position",new Mt(new Float32Array(V),3)),X.setIndex(ne)}P(X,{side:Ft,vertexShader:Ie+pt.paredV,fragmentShader:Ui+pt.paredF},0);{let V=new st,ne=[],j=[],oe=[[-1.6,-.4],[gc,-.4],[gc,-BM-3]];oe.forEach(([ue,we],Pe)=>r.forEach((ke,Tt)=>ne.push(ke[0]-s[Tt][0]*ue,ke[1]-s[Tt][1]*ue,we))||Pe);for(let ue=0;ue<2;ue++)for(let we=0;we<lt;we++){let Pe=ue*lt+we,ke=ue*lt+(we+1)%lt;j.push(Pe,ke,ke+lt,Pe,ke+lt,Pe+lt)}V.setAttribute("position",new Mt(new Float32Array(ne),3)),V.setAttribute("aL",new Mt(new Float32Array(oe.flatMap((ue,we)=>r.map(()=>we))),1)),V.setIndex(j),Oe=P(V,{side:Pt,vertexShader:"attribute float aL; varying float vL; varying vec3 vP; void main() { vL = aL; vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:Ui+pt.corteF},0)}{let V=new Cr,ne=new Float32Array(i.hilos*4),j=Hd(7);V.setAttribute("position",new Mt(new Float32Array([-1,0,0,1,0,0,-1,.5,0,1,.5,0,-1,1,0,1,1,0]),3)),V.setIndex([0,1,2,1,3,2,2,3,4,3,5,4]);for(let oe=0;oe<i.hilos;oe++)ne.set([j(),.13+j()*.74,j(),j()],oe*4);V.setAttribute("aS",new ci(ne,4)),V.instanceCount=i.hilos,P(V,{transparent:!0,side:Pt,vertexShader:Ie+pt.hiloV,fragmentShader:pt.hiloF},1)}P(X,{side:Ft,transparent:!0,vertexShader:Ie+pt.capaV("0.05"),fragmentShader:Ui+fc+pt.membranaF},2);{let V=Wd(),ne=new Float32Array(i.granos*4),j=Hd(99);for(let oe=0;oe<i.granos;oe++){let ue=Math.floor(j()*15);ne.set([j(),.2+(ue+j()*.35)*.041,(ue*7919%13/13-.4)*9*(.7+j()*.6),.35+j()*j()*.95],oe*4)}V.setAttribute("aS",new ci(ne,4)),V.instanceCount=i.granos,P(V,{transparent:!0,vertexShader:Ie+pt.granoV,fragmentShader:Ui+pt.granoF},3)}P(X,{side:Ft,transparent:!0,colorWrite:!1,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,vertexShader:Ie+pt.capaV("1.3"),fragmentShader:"void main() { gl_FragColor = vec4(0.); }"},3.5),P(X,{side:Ft,transparent:!0,blending:Xs,blendSrc:Dl,blendDst:Il,vertexShader:Ie+pt.capaV("1.3"),fragmentShader:Ui+pt.quitaF},4),P(X,{side:Ft,transparent:!0,blending:Xs,blendSrc:Ks,blendDst:Ks,vertexShader:Ie+pt.capaV("1.3"),fragmentShader:Ui+fc+pt.daF},5);let T=8,y=S+x*.47,L=0;o.forEach((V,ne)=>{b(V)>0&&Math.abs(f(V)-y)<Math.abs(f(o[L])-y)&&(L=ne)}),b(o[L])<=0&&(L=o.findIndex(V=>b(V)>0));let B=L/lt,O=.42,W=[[.16,.72],[.31,.24],[.52,.82],[.68,.3],[.86,.66],[.44,.12]],Z=W.length,I=()=>({value:W.map(()=>new A)}),Q=I(),pe=I(),fe=I(),re={uA:Q,uB:pe,uM:fe};{let j=new Cr,oe=[],ue=[];for(let we=0;we<=26;we++)for(let Pe=0;Pe<=9;Pe++)oe.push(we/26,Pe/9,0);for(let we=0;we<26;we++)for(let Pe=0;Pe<9;Pe++){let ke=we*10+Pe;ue.push(ke,ke+1,ke+9+2,ke,ke+9+2,ke+9+1)}j.setAttribute("position",new Mt(new Float32Array(oe),3)),j.setIndex(ue),j.setAttribute("aI",new ci(new Float32Array(W.map((we,Pe)=>Pe)),1)),j.instanceCount=Z,P(j,{transparent:!0,side:Pt,uniforms:re,vertexShader:pt.cordon(Z)+pt.cordonV,fragmentShader:Ui+pt.cordonF},6)}{let V=Wd(),ne=Math.round(i.granos/9),j=new Float32Array(ne*4);for(let oe=0;oe<ne;oe++)j.set([oe%Z,oe*.618%1,(oe%3?1:-1)*(3+oe%5),.4+oe*7%10/14],oe*4);V.setAttribute("aS",new ci(j,4)),V.instanceCount=ne,P(V,{transparent:!0,uniforms:re,vertexShader:pt.cordon(Z)+pt.viajeroV,fragmentShader:Ui+pt.viajeroF},9)}let Be={value:new A},xe=new Zn(1,36,24),ye=P(xe,{transparent:!0,depthWrite:!0,uniforms:{uC:Be},vertexShader:pt.bolaV,fragmentShader:Ui+pt.nucleoF},7),ot=P(xe,{transparent:!0,vertexShader:pt.bolaV,fragmentShader:Ui+pt.fundaF},8),it=P(X,{side:cn,transparent:!0,vertexShader:Ie+pt.capaV("0.0"),fragmentShader:Ui+fc+pt.afueraF},9.5);it.visible=!1;{let V=Wd(),ne=Math.round(i.granos/2.4),j=new Float32Array(ne*4),oe=Hd(5);for(let ue=0;ue<ne*4;ue++)j[ue]=oe();V.setAttribute("aS",new ci(j,4)),V.instanceCount=ne,P(V,{transparent:!0,vertexShader:Ie+pt.aguaV,fragmentShader:pt.aguaF},10)}function be(){let V=ve(B,O),ne=g.clone().sub(V).setZ(0).normalize();Be.value.copy(V).addScaledVector(ne,T*.74+.8),ye.position.copy(Be.value),ye.lookAt(Be.value.clone().add(ne)),ye.scale.set(T,T,T*.76),ot.position.copy(ye.position),ot.quaternion.copy(ye.quaternion),ot.scale.copy(ye.scale).multiplyScalar(1.17),W.forEach(([j,oe],ue)=>{let we=ve(j,oe),Pe=ue<4?Be.value.clone().addScaledVector(we.clone().sub(Be.value).normalize(),T*.8):ve(W[ue-4][0]+.09,.45);Q.value[ue].copy(Pe),pe.value[ue].copy(we),fe.value[ue].copy(Pe).add(we).multiplyScalar(.5).lerp(g,.32),fe.value[ue].z+=ue%2?4:-4})}let De=0;_.forEach((V,ne)=>{V<_[De]&&(De=ne)});let Ke=()=>{let V=ve(De/lt,.5);return(V.x-l[0])*d.x+(V.y-l[1])*d.y};function bt(V){H=me(V),Se.uT.value=H,Se.uConc.value=1/V,be();let ne=kg(0,1,H);return Se.uEjes.value.set(pi(x*.5,-f(D[De]),ne)*1.02,pi(21,15.5,ne),pi(sr/2,sr*.39,ne)),H}function dt(V,ne){let j=V<Ke()-.2;return Se.uFuera.value=j&&!ne?1:0,it.visible=j&&!ne,Oe&&(Oe.visible=ne),j}return bt(1),{grupo:te,U:Se,centro:g,eje:d,ojo:dt,punta:Ke,lado:v,LARGO:x,xMin:S,xMax:M,poner:bt,sitio:ve,tabla:ce,volumen:$,nucleo:Be.value,radioNucleo:T,contorno:r,anclaNucleo:[B,O],medios:fe.value,triangulos:()=>te.children.reduce((V,ne)=>V+ne.geometry.index.count/3*(ne.geometry.isInstancedBufferGeometry?ne.geometry.instanceCount:1),0),soltar(){for(let V of te.children)V.geometry.dispose(),V.material.dispose();Se.tPared.value.dispose(),Se.tChica.value.dispose(),Se.tDetras.value.dispose()}}}var We=n=>document.getElementById(n),Zd=new URLSearchParams(location.search),mi=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),jr=(n,e,t)=>n+(e-n)*t,xi=(n,e,t)=>{let i=mi((t-n)/(e-n));return i*i*(3-2*i)},cr=46,Yg=74,WM=2,$g=4,qM=pg({pieza:"ph"});We("fuentes").replaceChildren(...wg.map(([n,e,t])=>{let i=document.createElement("li"),r=document.createElement("b"),a=document.createElement("a");return r.textContent=n,a.textContent=e,a.href=t,a.target="_blank",a.rel="noopener",i.append(r,a),i}));We("credito").textContent=ri.credito;var Je="portada",Ri="alta",Oi=1,Wt=1,Kd=.2,Qd=.2,Mc=1e3,ep=0,qt,Kr,mo,Hr,vc,ai=null,_c="A",Ot=0,si=0,ct=0,fo=0,qa=9,Ka=9,ur=!1,Wr=!0,Lt={x:0,y:0,z:1},Qe={yaw:0,pitch:0,vy:0,vp:0,avance:.17,avanceMeta:.17},je={cel:uc(),porta:cd(),modo:"",quieto:0,vAntes:1,flujo:0},vn=new Nt(cr,1,.002,6),Vt=new Nt(cr,1,.4,6e3),Ja=()=>no();function Ai(n){Je=n,document.body.dataset.etapa=n;let e=n==="campo"||n==="entra"||n==="dentro"||n==="sale"&&Ot>.5;document.body.dataset.tema=e?"oscuro":"claro",We("b-regresar").hidden=!(n==="campo"||n==="dentro"),We("b-regresar").setAttribute("aria-label",n==="dentro"?"Salir de la célula":"Regresar al microscopio"),We("chapa").hidden=!(n==="campo"||n==="entra"||n==="dentro"),Zg(),We("credito").hidden=n!=="campo",We("enfoque").hidden=!(n==="campo"&&!ur),xc()}function Zg(){let n=Je==="campo"||ct<.3?"400× · foto real":"Modelo · acelerado";We("chapa").textContent!==n&&(We("chapa").textContent=n)}function xc(){let[n,e,t=!0]={portada:["Entra a una célula de cebolla.","Empezar"],viaje:["Desliza hacia arriba para acercarte al lente.","Acercar",!1],campo:ur?["Toca una célula morada.",""]:["Enfoca hasta ver las orillas.",""],entra:["",""],sale:["",""],dentro:{"":["Estás dentro de la vacuola. Arrastra para mirar.","Poner agua con sal"],sal:["Afuera hay más sal: el agua sale.",""],seca:["La membrana se despegó de la pared.","Poner agua"],agua:["El agua regresa a la vacuola.",""],llena:["Llena otra vez: la membrana toca la pared.","Salir de la célula"]}[je.modo]}[Je];We("haz").textContent!==n&&(We("haz").textContent=n),We("haz").hidden=!n,We("b-haz").hidden=!e,We("b-haz").textContent=e,We("b-haz").classList.toggle("principal",t),We("b-haz").classList.toggle("sobre",!t)}var Sc=fg({alCambiar:()=>{qt&&(Sc.nivel==="ligera"&&(Ri="ligera"),Ec())}});Ri=["ligera","alta","deluxe"].includes(Zd.get("calidad")||"")?Zd.get("calidad"):Sc.nivel==="ligera"?"ligera":"alta";var Qg=()=>Math.min(devicePixelRatio||1,{ligera:1,alta:Sc.nivel==="media"?1.5:2,deluxe:2.5}[Ri]);async function XM(){qt=new Yl({canvas:We("lienzo"),antialias:Ri!=="ligera",alpha:!0,powerPreference:"high-performance"}),qt.toneMapping=Js,qt.toneMappingExposure=1,qt.autoClear=!0;let n=await new wr().loadAsync(new URL(ri.archivos[Ri],new URL("../entrar.js",import.meta.url).href).href);vc=Ag(n),Kr=await Og(qt,vc,{nivel:Ri}),mo=new Kn,Hr=Rg(vc),mo.add(Hr.malla),Tc("A"),Ec(),Ai("viaje"),requestAnimationFrame(ip),We("lienzo").classList.add("listo"),We("fija").classList.add("se-va"),setTimeout(()=>{We("fija").hidden=!0},600)}function Tc(n){if(ai&&_c===n&&ai.nivel===Ri)return;ai&&(mo.remove(ai.grupo),ai.soltar()),_c=n;let e=Object.values(Gr).filter(t=>t.id!==n).map(t=>({color:t.color,dentro:(i,r)=>hd(t.contorno,i,r)}));ai=Object.assign(jg(Gr[n],{nivel:Ri,vecinas:e}),{nivel:Ri}),ai.grupo.visible=!1,mo.add(ai.grupo),Hr.recortar(n)}function Ec(){Oi=innerWidth,Wt=innerHeight,qt.setPixelRatio(Qg()),qt.setSize(Oi,Wt,!1);for(let t of[vn,Vt])t.aspect=Oi/Wt;let n=Math.tan(cr*Math.PI/360),e=Oi>Wt;Qd=Math.min(n,n*Oi/Wt),Kd=Qd*(e?.8:.94),ep=Math.round(Wt*(e?.085:.03));for(let t of[vn,Vt])t.setViewOffset(Oi,Wt,0,ep,Oi,Wt);Mc=ri.radioUm/Kd,Kr&&(Kr.uL.uTan.value=Kd)}addEventListener("resize",()=>{qt&&Ec()});var St=new A,Bn=new A,e0=new A,t0=new A(0,1,0),Hg=new A(0,0,1),Jd=new It,Wg=new It,qg=new It,KM=new Ne,Yd=new It,JM=new A,$d=(n,e,t)=>n.setFromRotationMatrix(KM.lookAt(JM,e,t));function YM(n){let e=xi(0,1,Ot),t=Math.min(1,Oi/Wt),i=.0375/(2*Qd*jr(.5,.66,1-t)),r=Math.sin(n*.35)*.05*(1-e);St.set(.62+r,.62,.86).normalize();let a=xi(0,.86,Ot);St.lerp(mc,a).normalize();let s=i*Math.pow(jd/i,e);vn.position.copy(Wa).addScaledVector(St,s),Bn.copy(Wa).addScaledVector(e0.set(-.006,-.036,-.012),(1-a)*(i/.19)),vn.up.copy(t0),vn.lookAt(Bn),vn.near=Math.max(.0015,s*.08),vn.fov=cr,vn.updateProjectionMatrix(),Kr.uL.uCerca.value=xi(.45,.95,Ot),Kr.apagar(xi(.84,.97,Ot))}function $M(n){let e=ai,t=xi(0,.46,ct),i=xi(.3,1,ct),r=(Math.exp(-6*ct)-Math.exp(-6))/(1-Math.exp(-6)),a=Mc/Lt.z;if($d(Jd,St.set(0,0,-1),t0),ct<=0){Vt.quaternion.copy(Jd),Vt.position.set(Lt.x,Lt.y,a),Vt.fov=cr,Vt.near=1,Vt.updateProjectionMatrix();return}$d(Wg,St.set(0,0,-1),e.eje),$d(qg,e.eje,Hg);let s=e.xMin+e.LARGO*Qe.avance;e.ojo(s,ct<.75),Bn.copy(e.centro).addScaledVector(e.eje,s),Bn.x+=Math.sin(n*.31)*.5,Bn.z+=Math.sin(n*.43)*.6-1,Vt.position.set(jr(Lt.x,Bn.x,xi(0,.55,ct)),jr(Lt.y,Bn.y,xi(0,.55,ct)),Bn.z+(a-Bn.z)*r),Vt.quaternion.copy(Jd).slerp(Wg,t).slerp(qg,i);let o=xi(.8,1,ct);Yd.setFromAxisAngle(Hg,Qe.yaw*o),Vt.quaternion.premultiply(Yd),Vt.quaternion.multiply(Yd.setFromAxisAngle(St.set(1,0,0),Qe.pitch*o)),Vt.fov=jr(cr,Yg,xi(.25,1,ct)),Vt.near=jr(1,.4,xi(.2,.5,ct)),Vt.updateProjectionMatrix()}function Xg(n){je.porta.papel.puesto=!0,je.porta.papel.mojado=0,je.porta.charco=0;for(let e=0;e<4;e++)Mg(je.porta,n?Yt.cSal:Yt.cLlave);je.modo=n?"sal":"agua",je.quieto=0,Qe.avanceMeta=n?.035:.17,xc()}function ZM(n){if(!je.modo)return;let e=je.cel.V;for(let i=0;i<4;i++){let r=n*WM/4;Sg(je.porta,r),yg(je.cel,ud(je.porta,$g),r)}let t=(je.cel.V-e)/Math.max(n,.001);je.flujo+=(-t*14-je.flujo)*mi(n*3),je.quieto=Math.abs(t)<.006?je.quieto+n:0,je.modo==="sal"&&je.cel.V<.6&&(je.quieto>.6||je.cel.V<.44)&&(je.modo="seca",xc()),je.modo==="agua"&&je.cel.V>.995&&je.quieto>.8&&(je.modo="llena",xc())}var Kg=[...We("nombres").children];function QM(){if(!(Je==="dentro"&&ct>.995)){for(let o of Kg)o.hidden=!0;return}let e=ai,t=je.cel.V<.72,i=[];i.push(["Núcleo",e.nucleo,.55,e.radioNucleo]),t||i.push(["Citoplasma",e.medios[1],.95,1.5]);for(let[o,l]of[[.25,.5],[.75,.5],[.02,.6],[.5,.4],[.35,.55],[.85,.45]])i.push(["Pared celular",e.sitio(o,l,0),1.25,0,o,l]);e.U.uFuera.value&&i.push(["Vacuola",e0.copy(e.centro).addScaledVector(e.eje,e.punta()+10).clone(),.8,12]);let r=null,a=.62;for(let o of i){if(St.copy(o[1]).project(Vt),St.z>1||Math.abs(St.x)>.7||St.y<-.25||St.y>.62)continue;let l=Math.hypot(St.x*Math.min(1,Oi/Wt),St.y)*o[2];l<a&&(a=l,r=o)}let s=[];r&&(s.push([r[0],r[1],r[3]]),r.length>4&&s.push([t?"Membrana":"Citoplasma",e.sitio(r[4],r[5]-.16),0])),Kg.forEach((o,l)=>{let c=s[l];if(!c){o.hidden=!0;return}if(St.copy(c[1]),St.z+=c[2],St.project(Vt),St.z>1||Math.abs(St.x)>.86){o.hidden=!0;return}o.textContent!==c[0]&&(o.textContent=c[0]),o.hidden=!1,o.style.transform=`translate(calc(${((St.x*.5+.5)*Oi).toFixed(1)}px - 50%), calc(${((.5-St.y*.5)*Wt).toFixed(1)}px - 100% - 20px))`})}function eS(){let n=We("senal");if(n.classList.toggle("sube",Je==="viaje"),Je==="viaje"&&Ot<.04)St.copy(Wa).project(vn);else if(Je==="campo"&&ur&&ct===0){let e=Gr.A.contorno,t=e.reduce((i,r)=>[i[0]+r[0]/e.length,i[1]+r[1]/e.length],[0,0]);St.set(t[0],t[1],0).project(Vt)}else{n.hidden=!0;return}n.hidden=!1,n.style.left=`${(St.x*.5+.5)*Oi}px`,n.style.top=`${(.5-St.y*.5)*Wt}px`}var tp=0,qr=0,Xa=0,Jg=Zd.has("captura");function ip(n){let e=Math.min(.05,(n-tp)/1e3||.016);tp=n,Jg||i0(e),Sc.cuadro(n),(!document.hidden||Jg)&&requestAnimationFrame(ip)}document.addEventListener("visibilitychange",()=>{!document.hidden&&qt&&(tp=performance.now(),requestAnimationFrame(ip))});function i0(n){let e=je.modo==="sal"||je.modo==="agua"?.03:.5;if(qr+=n,Je==="viaje"||Je==="sale"){Wr&&Je==="viaje"&&(si=si>.3?1:si);let t=Je==="sale"?.42:.55,i=si-Ot;Ot+=Math.sign(i)*Math.min(Math.abs(i),n*(Wr||Je==="sale"?t:4*Math.abs(i)+.05)),Je==="viaje"&&Ot>=.9995&&(Ot=1,Ai("campo"))}if(Je==="entra"||Je==="sale"&&ct>0){let t=Je==="sale"?3:4.6;ct=mi(ct+(fo>ct?n:-n)/t),Je==="entra"&&ct>.3&&We("letrero").hidden&&!Xa&&(We("letrero").hidden=!1,Xa=qr),Je==="entra"&&ct>=1&&Ai("dentro"),Je==="sale"&&ct<=0&&(ai.grupo.visible=!1,bc(),setTimeout(()=>{si=0},350))}if(Xa&&qr-Xa>4.4&&(We("letrero").hidden=!0),Je==="sale"&&ct===0&&Ot<=5e-4&&si===0&&(Ot=0,Ai("viaje")),Je==="sale"||Je==="viaje"){let t=Ot>.52?"oscuro":"claro";document.body.dataset.tema!==t&&(document.body.dataset.tema=t)}if(qa+=(Ka-qa)*mi(n*10),vc.uBorroso.value=qa<.3?0:qa,Je==="dentro"||ct>.6){if(Wr){Qe.yaw+=Qe.vy*n,Qe.pitch=mi(Qe.pitch+Qe.vp*n,-1.35,1.35);let t=Math.exp(-n*3.2);Qe.vy*=t,Qe.vp*=t}Qe.avance+=mi((Qe.avanceMeta-Qe.avance)*mi(n*4),-n*e,n*e)}ZM(n),tS()}function tS(){if(Ot<1)YM(qr),qt.setClearColor(0,0),qt.render(Kr.escena,vn);else{let n=ai;ct>0?(n.grupo.visible=ct>.01,Hr.uAbre.value=xi(.1,.42,ct),Hr.uLejos.value=xi(.2,.6,ct),n.poner(je.cel.V),n.U.uReloj.value=qr,n.U.uFlujo.value=je.flujo,n.U.uSal.value=mi((ud(je.porta,$g)-Yt.cLlave)/Yt.cSal)):(Hr.uAbre.value=0,Hr.uLejos.value=0),$M(qr),n.U.uPx.value=2*Math.tan(Vt.fov*Math.PI/360)/(Wt*Qg()),qt.setClearColor(ct>.75?13221071:329483,1),qt.render(mo,Vt)}{let n=Je==="viaje"?String(1-xi(.3,.45,Ot)):"";for(let e of[We("haz"),We("b-haz")])e.style.opacity=n,e.style.visibility=n==="0"?"hidden":""}eS(),QM(),ct>0&&Zg()}function yc(n){We("velo").classList.add("puesto"),setTimeout(()=>{n(),setTimeout(()=>We("velo").classList.remove("puesto"),60)},380)}function go(){Je==="viaje"&&(Ja()?yc(()=>{Ot=si=1,Ai("campo")}):(Wr=!0,si=1))}function n0(n){Je!=="campo"||!ur||(Tc(n),je.cel=uc(),je.porta=cd(),je.modo="",je.flujo=0,Object.assign(Qe,{yaw:0,pitch:0,vy:0,vp:0,avance:.17,avanceMeta:.17}),Xa=0,fo=1,qM.suena("tabla.anota"),Ja()?yc(()=>{ct=1,Ai("dentro"),We("letrero").hidden=!1,Xa=qr}):Ai("entra"))}function np(){if(We("letrero").hidden=!0,Je==="campo"){Ja()?yc(()=>{Ot=si=0,bc(),Ai("viaje")}):(Ai("sale"),si=0,bc());return}Je==="dentro"&&(Ja()?yc(()=>{ct=fo=0,Ot=si=0,ai.grupo.visible=!1,bc(),Ai("viaje")}):(fo=0,Qe.vy=Qe.vp=0,Qe.yaw=Math.atan2(Math.sin(Qe.yaw),Math.cos(Qe.yaw)),Ai("sale")))}function bc(){Lt.x=Lt.y=0,Lt.z=1,je.modo="",je.cel=uc(),je.flujo=0}var Xr=new Map,ho=0,lr=null,hr=We("lienzo");hr.addEventListener("pointerdown",n=>{hr.setPointerCapture(n.pointerId),Xr.set(n.pointerId,{x:n.clientX,y:n.clientY}),Wr=!1,Qe.vy=Qe.vp=0,lr=Xr.size===1?{x:n.clientX,y:n.clientY,t:performance.now()}:null,ho=0});hr.addEventListener("pointermove",n=>{let e=Xr.get(n.pointerId);if(!e)return;let t=n.clientX-e.x,i=n.clientY-e.y;if(e.x=n.clientX,e.y=n.clientY,lr&&Math.hypot(e.x-lr.x,e.y-lr.y)>9&&(lr=null),Xr.size>1){let[r,a]=[...Xr.values()],s=Math.hypot(r.x-a.x,r.y-a.y);ho&&a0(s/ho),ho=s;return}if(Je==="viaje")Ja()?i<-4&&(Wr=!0,go()):si=mi(si-i/(Wt*.62));else if(Je==="campo"){let r=2*Mc*Math.tan(cr*Math.PI/360)/Wt/Lt.z;Lt.x-=t*r,Lt.y+=i*r,s0()}else if(Je==="dentro"){let r=Yg*Math.PI/180/Wt;Qe.yaw+=t*r,Qe.pitch=mi(Qe.pitch+i*r,-1.35,1.35),Qe.vy=jr(Qe.vy,t*r*60,.4),Qe.vp=jr(Qe.vp,i*r*60,.4)}});var r0=n=>{Xr.delete(n.pointerId)&&(Wr=!Xr.size,ho=0,lr&&n.type==="pointerup"&&performance.now()-lr.t<700&&iS(n.clientX,n.clientY),lr=null)};hr.addEventListener("pointerup",r0);hr.addEventListener("pointercancel",r0);hr.addEventListener("wheel",n=>{n.preventDefault(),a0(Math.exp(-n.deltaY*.0016))},{passive:!1});function a0(n){Je==="viaje"?Ja()?n>1&&go():si=mi(si+Math.log(n)*.55):Je==="campo"?(Lt.z=mi(Lt.z*n,1,4),s0()):Je==="dentro"&&(Qe.avanceMeta=mi(Qe.avanceMeta+Math.log(n)*.35,.035,.84))}function s0(){let n=ri.radioUm*(1-.72/Lt.z),e=Math.hypot(Lt.x,Lt.y);e>n&&(Lt.x*=n/e,Lt.y*=n/e)}function iS(n,e){if(Je==="viaje"){go();return}if(Je!=="campo"||!ur)return;let t=2*(Mc/Lt.z)*Math.tan(cr*Math.PI/360)/Wt,i=Lt.x+(n-Oi/2)*t,r=Lt.y-(e+ep-Wt/2)*t,a=Object.values(Gr).find(s=>s.color>.5&&hd(s.contorno,i,r));a?n0(a.id):We("haz").textContent="Prueba con la del punto azul."}hr.addEventListener("keydown",n=>{let t=n.key;if((t==="Enter"||t===" ")&&Je==="viaje")go();else if((t==="Enter"||t===" ")&&Je==="campo")n0("A");else if(t==="Escape")np();else if(Je==="dentro"&&t.startsWith("Arrow"))t==="ArrowLeft"&&(Qe.yaw+=.12),t==="ArrowRight"&&(Qe.yaw-=.12),t==="ArrowUp"&&(Qe.pitch=mi(Qe.pitch+.12,-1.35,1.35)),t==="ArrowDown"&&(Qe.pitch=mi(Qe.pitch-.12,-1.35,1.35));else return;n.preventDefault()});We("r-enfoque").addEventListener("input",n=>{let e=Number(n.target.value),t=Math.abs(e-62);n.target.style.setProperty("--v",String(e/100)),Ka=t<3?0:t/62*13});We("r-enfoque").addEventListener("change",()=>{Ka<1.6&&(Ka=0,ur=!0,Ai("campo"),hr.focus({preventScroll:!0}))});We("r-enfoque").style.setProperty("--v","0.18");Ka=qa=9.2;We("b-haz").addEventListener("click",()=>{Je==="viaje"?go():Je==="dentro"&&(je.modo===""?Xg(!0):je.modo==="seca"?Xg(!1):je.modo==="llena"&&np())});We("b-regresar").addEventListener("click",np);var nS=xg({});We("b-ajustes").addEventListener("click",()=>nS.abrir());var po=We("d-datos");We("b-datos").addEventListener("click",()=>po.showModal());We("b-cerrar").addEventListener("click",()=>po.close());po.addEventListener("click",n=>{n.target===po&&po.close()});function o0(){for(let n of We("calidad").children)n.setAttribute("aria-checked",String(n.dataset.nivel===Ri))}o0();We("calidad").addEventListener("click",n=>{let e=n.target.closest("[data-nivel]")?.dataset.nivel;if(!(!e||e===Ri)&&(Ri=e,o0(),qt)){let t=je.cel.V;Tc(_c),ai.poner(t),Ec()}});We("b-datos").hidden=We("b-ajustes").hidden=!1;globalThis.__entrar={estado:()=>({etapa:Je,p:Ot,e:ct,V:je.cel.V,T:ai?.U.uT.value??0,modo:je.modo,nitido:ur,nivel:Ri,elegida:_c,yaw:Qe.yaw,pitch:Qe.pitch,z:Lt.z,tri:{microscopio:Kr?.triangulos,celula:ai?.triangulos()},dibuja:qt?{llamadas:qt.info.render.calls,triangulos:qt.info.render.triangles}:null}),poner:n=>{"p"in n&&(Ot=si=n.p),"e"in n&&(ct=fo=n.e),"foco"in n&&(Ka=qa=n.foco,ur=n.foco<1),"V"in n&&(je.cel.V=n.V),"modo"in n&&(je.modo=n.modo),"flujo"in n&&(je.flujo=n.flujo),Object.assign(Qe,n.mira||{}),n.celula&&Tc(n.celula),n.etapa&&Ai(n.etapa)},paso:i0,empezar:XM};export{XM as empezar};
