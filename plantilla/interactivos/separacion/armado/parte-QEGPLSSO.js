import{b as Xu,c as qu,d as Yu,e as Ga,f as Ho,g as $u}from"./parte-ICCGY6ED.js";import{a as Ku,c as Ju,d as Zu,e as Qu,f as Va}from"./parte-UBUDKZMA.js";import{b as Wu,f as ju}from"./parte-ZONA6TFA.js";var nm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},rm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jh=0,Ql=1,Zh=2;var wa=1,Qh=2,vr=3,yr=0,kt=1,Si=2,Rn=0,Aa=1,ec=2,tc=3,ic=4,ed=5;var xr=100,td=101,id=102,nd=103,rd=104,ad=200,sd=201,od=202,ld=203,cd=204,ud=205,hd=206,dd=207,pd=208,md=209,fd=210,gd=211,_d=212,vd=213,yd=214,nc=0,rc=1,ac=2,go=3,sc=4,oc=5,lc=6,cc=7,xd=0,bd=1,Md=2,Ti=0,uc=1,hc=2,dc=3,pc=4,mc=5,fc=6,gc=7;var Ca=301,br=302,_o=303,vo=304,Sd=1e3,yo=1001,Td=1002,ln=1003,Ed=1004;var Ra=1005;var ti=1006,xo=1007;var cn=1008;var di=1009,wd=1010,Ad=1011,Pa=1012,_c=1013,un=1014,Wi=1015,Ei=1016,vc=1017,yc=1018,Pn=1020,Cd=35902,Rd=35899,Pd=1021,Id=1022,ji=1023,Mr=1026,hn=1027,Ld=1028,xc=1029,In=1030,bc=1031;var Mc=1033,bo=33776,Mo=33777,So=33778,To=33779,Sc=35840,Tc=35841,Ec=35842,wc=35843,Ac=36196,Cc=37492,Rc=37496,Pc=37488,Ic=37489,Eo=37490,Lc=37491,Nc=37808,Dc=37809,Uc=37810,Oc=37811,Fc=37812,zc=37813,Bc=37814,kc=37815,Gc=37816,Vc=37817,Hc=37818,Wc=37819,jc=37820,Xc=37821,qc=36492,Yc=36494,$c=36495,Kc=36283,Jc=36284,wo=36285,Zc=36286;var am=2300,sm=2301;var om=0,lm=1,cm=2;var Qc=0,Nd=1,Ln="",eu="srgb",Ao="srgb-linear",tu="linear",ct="srgb";var Dd=512,Ud=513,Od=514,iu=515,Fd=516,zd=517,nu=518,ru=519;var au="300 es",su=2e3;function um(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function hm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function rr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Bd(){let r=rr("canvas");return r.style.display="block",r}var eh={},ar=null;function ta(...r){let e="THREE."+r.shift();ar?ar("log",e,...r):console.log(e,...r)}function kd(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Be(...r){let e="THREE."+(r=kd(r)).shift();if(ar)ar("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function We(...r){let e="THREE."+(r=kd(r)).shift();if(ar)ar("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Tn(...r){let e=r.join(" ");e in eh||(eh[e]=!0,Be(...r))}function Gd(r,e,t){return new Promise(function(i,n){setTimeout(function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}},t)})}var Vd={[nc]:0,[ac]:6,[sc]:4,[go]:5,[rc]:1,[lc]:2,[cc]:7,[oc]:3},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let a=0,s=n.length;a<s;a++)n[a].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],th=1234567,ir=Math.PI/180,En=180/Math.PI;function pi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(It[255&r]+It[r>>8&255]+It[r>>16&255]+It[r>>24&255]+"-"+It[255&e]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[63&t|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[255&i]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]).toLowerCase()}function Ze(r,e,t){return Math.max(e,Math.min(t,r))}function ou(r,e){return(r%e+e)%e}function dm(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function pm(r,e,t){return r!==e?(t-r)/(e-r):0}function Zr(r,e,t){return(1-t)*r+t*e}function mm(r,e,t,i){return Zr(r,e,1-Math.exp(-t*i))}function fm(r,e=1){return e-Math.abs(ou(r,2*e)-e)}function gm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)}function _m(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)}function vm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function ym(r,e){return r+Math.random()*(e-r)}function xm(r){return r*(.5-Math.random())}function bm(r){r!==void 0&&(th=r);let e=th+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function Mm(r){return r*ir}function Sm(r){return r*En}function Tm(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Em(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function lu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function wm(r,e,t,i,n){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),u=s((e+i)/2),h=a((e-i)/2),d=s((e-i)/2),m=a((i-e)/2),p=s((i-e)/2);switch(n){case"XYX":r.set(o*u,c*h,c*d,o*l);break;case"YZY":r.set(c*d,o*u,c*h,o*l);break;case"ZXZ":r.set(c*h,c*d,o*u,o*l);break;case"XZX":r.set(o*u,c*p,c*m,o*l);break;case"YXY":r.set(c*m,o*u,c*p,o*l);break;case"ZYZ":r.set(c*p,c*m,o*u,o*l);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Co(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cu(r,e){if(e.constructor===Float32Array)return r;let t=Co(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function uu(r,e){if(e.constructor===Float32Array)return r;let t=Co(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Am={DEG2RAD:ir,RAD2DEG:En,generateUUID:pi,clamp:Ze,euclideanModulo:ou,mapLinear:dm,inverseLerp:pm,lerp:Zr,damp:mm,pingpong:fm,smoothstep:gm,smootherstep:_m,randInt:vm,randFloat:ym,randFloatSpread:xm,seededRandom:bm,degToRad:Mm,radToDeg:Sm,isPowerOfTwo:Tm,ceilPowerOfTwo:Em,floorPowerOfTwo:lu,setQuaternionFromProperEuler:wm,normalize:uu,denormalize:cu},fu=class fu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*n+e.x,this.y=a*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fu.prototype.isVector2=!0;var ge=fu,ei=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,s,o){let c=i[n+0],l=i[n+1],u=i[n+2],h=i[n+3],d=a[s+0],m=a[s+1],p=a[s+2],g=a[s+3];if(h!==g||c!==d||l!==m||u!==p){let _=c*d+l*m+u*p+h*g;_<0&&(d=-d,m=-m,p=-p,g=-g,_=-_);let f=1-o;if(_<.9995){let y=Math.acos(_),x=Math.sin(y);f=Math.sin(f*y)/x,c=c*f+d*(o=Math.sin(o*y)/x),l=l*f+m*o,u=u*f+p*o,h=h*f+g*o}else{c=c*f+d*o,l=l*f+m*o,u=u*f+p*o,h=h*f+g*o;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,a,s){let o=i[n],c=i[n+1],l=i[n+2],u=i[n+3],h=a[s],d=a[s+1],m=a[s+2],p=a[s+3];return e[t]=o*p+u*h+c*m-l*d,e[t+1]=c*p+u*d+l*h-o*m,e[t+2]=l*p+u*m+o*d-c*h,e[t+3]=u*p-o*h-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(n/2),h=o(a/2),d=c(i/2),m=c(n/2),p=c(a/2);switch(s){case"XYZ":this._x=d*u*h+l*m*p,this._y=l*m*h-d*u*p,this._z=l*u*p+d*m*h,this._w=l*u*h-d*m*p;break;case"YXZ":this._x=d*u*h+l*m*p,this._y=l*m*h-d*u*p,this._z=l*u*p-d*m*h,this._w=l*u*h+d*m*p;break;case"ZXY":this._x=d*u*h-l*m*p,this._y=l*m*h+d*u*p,this._z=l*u*p+d*m*h,this._w=l*u*h-d*m*p;break;case"ZYX":this._x=d*u*h-l*m*p,this._y=l*m*h+d*u*p,this._z=l*u*p-d*m*h,this._w=l*u*h+d*m*p;break;case"YZX":this._x=d*u*h+l*m*p,this._y=l*m*h+d*u*p,this._z=l*u*p-d*m*h,this._w=l*u*h-d*m*p;break;case"XZY":this._x=d*u*h-l*m*p,this._y=l*m*h-d*u*p,this._z=l*u*p+d*m*h,this._w=l*u*h+d*m*p;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(a-l)*m,this._z=(s-n)*m}else if(i>o&&i>h){let m=2*Math.sqrt(1+i-o-h);this._w=(u-c)/m,this._x=.25*m,this._y=(n+s)/m,this._z=(a+l)/m}else if(o>h){let m=2*Math.sqrt(1+o-i-h);this._w=(a-l)/m,this._x=(n+s)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-i-o);this._w=(s-n)/m,this._x=(a+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+s*o+n*l-a*c,this._y=n*u+s*c+a*o-i*l,this._z=a*u+s*l+i*c-n*o,this._w=s*u-i*o-n*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,a=-a,s=-s,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gu=class gu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ih.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ih.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*n-o*i),u=2*(o*t-a*n),h=2*(a*i-s*t);return this.x=t+c*l+s*h-o*u,this.y=i+c*u+o*l-a*h,this.z=n+c*h+a*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=n*c-a*o,this.y=a*s-i*c,this.z=i*o-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wo.copy(this).projectOnVector(e),this.sub(Wo)}reflect(e){return this.sub(Wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gu.prototype.isVector3=!0;var L=gu,Wo=new L,ih=new ei,_u=class _u{constructor(e,t,i,n,a,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,c,l)}set(e,t,i,n,a,s,o,c,l){let u=this.elements;return u[0]=e,u[1]=n,u[2]=o,u[3]=t,u[4]=a,u[5]=c,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],m=i[5],p=i[8],g=n[0],_=n[3],f=n[6],y=n[1],x=n[4],w=n[7],S=n[2],M=n[5],I=n[8];return a[0]=s*g+o*y+c*S,a[3]=s*_+o*x+c*M,a[6]=s*f+o*w+c*I,a[1]=l*g+u*y+h*S,a[4]=l*_+u*x+h*M,a[7]=l*f+u*w+h*I,a[2]=d*g+m*y+p*S,a[5]=d*_+m*x+p*M,a[8]=d*f+m*w+p*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*o*l-i*a*u+i*o*c+n*a*l-n*s*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*s-o*l,d=o*c-u*a,m=l*a-s*c,p=t*h+i*d+n*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=h*g,e[1]=(n*l-u*i)*g,e[2]=(o*i-n*s)*g,e[3]=d*g,e[4]=(u*t-n*c)*g,e[5]=(n*a-o*t)*g,e[6]=m*g,e[7]=(i*c-l*t)*g,e[8]=(s*t-i*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-n*l,n*c,-n*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(e,t)),this}rotate(e){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-e)),this}translate(e,t){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_u.prototype.isMatrix3=!0;var Ye=_u,jo=new Ye,nh=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cm(){let r={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(n,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(n.r=ki(n.r),n.g=ki(n.g),n.b=ki(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(n.r=nr(n.r),n.g=nr(n.g),n.b=nr(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?"linear":this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Ao]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:nh,fromXYZ:rh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[eu]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:nh,fromXYZ:rh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),r}var nt=Cm();function ki(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function nr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var kn,Ms=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{kn===void 0&&(kn=rr("canvas")),kn.width=e.width,kn.height=e.height;let n=kn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=kn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let s=0;s<a.length;s++)a[s]=255*ki(a[s]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*ki(t[i]/255)):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rm=0,sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?a.push(Xo(n[s].image)):a.push(Xo(n[s]))}else a=Xo(n);i.url=a}return t||(e.images[this.uuid]=i),i}};function Xo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ms.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Pm=0,qo=new L,Nt=class r extends ui{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,a=1006,s=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=pi(),this.name="",this.source=new sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qo).x}get height(){return this.source.getSize(qo).y}get depth(){return this.source.getSize(qo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i:Be(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null,Nt.DEFAULT_MAPPING=300,Nt.DEFAULT_ANISOTROPY=1;var vu=class vu{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],m=c[5],p=c[9],g=c[2],_=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(p-_)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(p+_)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,w=(m+1)/2,S=(f+1)/2,M=(u+d)/4,I=(h+g)/4,R=(p+_)/4;return x>w&&x>S?x<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(x),n=M/i,a=I/i):w>S?w<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(w),i=M/n,a=R/n):S<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(S),i=I/a,n=R/a),this.set(i,n,a,t),this}let y=Math.sqrt((_-p)*(_-p)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(_-p)/y,this.y=(h-g)/y,this.z=(d-u)/y,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vu.prototype.isVector4=!0;var lt=vu,Ss=class extends ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let n=i.count;for(let a=0;a<n;a++)this.textures[a]=new Nt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wt=class extends Ss{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ia=class extends Nt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ts=class extends Nt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var fo=class fo{constructor(e,t,i,n,a,s,o,c,l,u,h,d,m,p,g,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,c,l,u,h,d,m,p,g,_)}set(e,t,i,n,a,s,o,c,l,u,h,d,m,p,g,_){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=a,f[5]=s,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=p,f[11]=g,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/Gn.setFromMatrixColumn(e,0).length(),a=1/Gn.setFromMatrixColumn(e,1).length(),s=1/Gn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let d=s*u,m=s*h,p=o*u,g=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+p*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=p+m*l,t[10]=s*c}else if(e.order==="YXZ"){let d=c*u,m=c*h,p=l*u,g=l*h;t[0]=d+g*o,t[4]=p*o-m,t[8]=s*l,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=m*o-p,t[6]=g+d*o,t[10]=s*c}else if(e.order==="ZXY"){let d=c*u,m=c*h,p=l*u,g=l*h;t[0]=d-g*o,t[4]=-s*h,t[8]=p+m*o,t[1]=m+p*o,t[5]=s*u,t[9]=g-d*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let d=s*u,m=s*h,p=o*u,g=o*h;t[0]=c*u,t[4]=p*l-m,t[8]=d*l+g,t[1]=c*h,t[5]=g*l+d,t[9]=m*l-p,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let d=s*c,m=s*l,p=o*c,g=o*l;t[0]=c*u,t[4]=g-d*h,t[8]=p*h+m,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-l*u,t[6]=m*h+p,t[10]=d-g*h}else if(e.order==="XZY"){let d=s*c,m=s*l,p=o*c,g=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+g,t[5]=s*u,t[9]=m*h-p,t[2]=p*h-m,t[6]=o*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Im,e,Lm)}lookAt(e,t,i){let n=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Ji.crossVectors(i,Vt),Ji.lengthSq()===0&&(Math.abs(i.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Ji.crossVectors(i,Vt)),Ji.normalize(),Ha.crossVectors(Vt,Ji),n[0]=Ji.x,n[4]=Ha.x,n[8]=Vt.x,n[1]=Ji.y,n[5]=Ha.y,n[9]=Vt.y,n[2]=Ji.z,n[6]=Ha.z,n[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],m=i[13],p=i[2],g=i[6],_=i[10],f=i[14],y=i[3],x=i[7],w=i[11],S=i[15],M=n[0],I=n[4],R=n[8],O=n[12],U=n[1],$=n[5],k=n[9],K=n[13],ne=n[2],pe=n[6],ie=n[10],V=n[14],Y=n[3],_e=n[7],Se=n[11],Le=n[15];return a[0]=s*M+o*U+c*ne+l*Y,a[4]=s*I+o*$+c*pe+l*_e,a[8]=s*R+o*k+c*ie+l*Se,a[12]=s*O+o*K+c*V+l*Le,a[1]=u*M+h*U+d*ne+m*Y,a[5]=u*I+h*$+d*pe+m*_e,a[9]=u*R+h*k+d*ie+m*Se,a[13]=u*O+h*K+d*V+m*Le,a[2]=p*M+g*U+_*ne+f*Y,a[6]=p*I+g*$+_*pe+f*_e,a[10]=p*R+g*k+_*ie+f*Se,a[14]=p*O+g*K+_*V+f*Le,a[3]=y*M+x*U+w*ne+S*Y,a[7]=y*I+x*$+w*pe+S*_e,a[11]=y*R+x*k+w*ie+S*Se,a[15]=y*O+x*K+w*V+S*Le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],m=e[14],p=e[3],g=e[7],_=e[11],f=e[15],y=c*m-l*d,x=o*m-l*h,w=o*d-c*h,S=s*m-l*u,M=s*d-c*u,I=s*h-o*u;return t*(g*y-_*x+f*w)-i*(p*y-_*S+f*M)+n*(p*x-g*S+f*I)-a*(p*w-g*M+_*I)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],a=e[1],s=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(s*u-o*l)-i*(a*u-o*c)+n*(a*l-s*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],m=e[11],p=e[12],g=e[13],_=e[14],f=e[15],y=t*o-i*s,x=t*c-n*s,w=t*l-a*s,S=i*c-n*o,M=i*l-a*o,I=n*l-a*c,R=u*g-h*p,O=u*_-d*p,U=u*f-m*p,$=h*_-d*g,k=h*f-m*g,K=d*f-m*_,ne=y*K-x*k+w*$+S*U-M*O+I*R;if(ne===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let pe=1/ne;return e[0]=(o*K-c*k+l*$)*pe,e[1]=(n*k-i*K-a*$)*pe,e[2]=(g*I-_*M+f*S)*pe,e[3]=(d*M-h*I-m*S)*pe,e[4]=(c*U-s*K-l*O)*pe,e[5]=(t*K-n*U+a*O)*pe,e[6]=(_*w-p*I-f*x)*pe,e[7]=(u*I-d*w+m*x)*pe,e[8]=(s*k-o*U+l*R)*pe,e[9]=(i*U-t*k-a*R)*pe,e[10]=(p*M-g*w+f*y)*pe,e[11]=(h*w-u*M-m*y)*pe,e[12]=(o*O-s*$-c*R)*pe,e[13]=(t*$-i*O+n*R)*pe,e[14]=(g*x-p*S-_*y)*pe,e[15]=(u*S-h*x+d*y)*pe,this}scale(e){let t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,u=a*o;return this.set(l*s+i,l*o-n*c,l*c+n*o,0,l*o+n*c,u*o+i,u*c-n*s,0,l*c-n*o,u*c+n*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,s){return this.set(1,i,a,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,u=s+s,h=o+o,d=a*l,m=a*u,p=a*h,g=s*u,_=s*h,f=o*h,y=c*l,x=c*u,w=c*h,S=i.x,M=i.y,I=i.z;return n[0]=(1-(g+f))*S,n[1]=(m+w)*S,n[2]=(p-x)*S,n[3]=0,n[4]=(m-w)*M,n[5]=(1-(d+f))*M,n[6]=(_+y)*M,n[7]=0,n[8]=(p+x)*I,n[9]=(_-y)*I,n[10]=(1-(d+g))*I,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=Gn.set(n[0],n[1],n[2]).length(),o=Gn.set(n[4],n[5],n[6]).length(),c=Gn.set(n[8],n[9],n[10]).length();a<0&&(s=-s),si.copy(this);let l=1/s,u=1/o,h=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,t.setFromRotationMatrix(si),i.x=s,i.y=o,i.z=c,this}makePerspective(e,t,i,n,a,s,o=2e3,c=!1){let l=this.elements,u=2*a/(t-e),h=2*a/(i-n),d=(t+e)/(t-e),m=(i+n)/(i-n),p,g;if(c)p=a/(s-a),g=s*a/(s-a);else if(o===2e3)p=-(s+a)/(s-a),g=-2*s*a/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),g=-s*a/(s-a)}return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,a,s,o=2e3,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-n),d=-(t+e)/(t-e),m=-(i+n)/(i-n),p,g;if(c)p=1/(s-a),g=s/(s-a);else if(o===2e3)p=-2/(s-a),g=-(s+a)/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=-1/(s-a),g=-a/(s-a)}return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};fo.prototype.isMatrix4=!0;var je=fo,Gn=new L,si=new je,Im=new L(0,0,0),Lm=new L(1,1,1),Ji=new L,Ha=new L,Vt=new L,ah=new je,sh=new ei,Gi=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,a=n[0],s=n[4],o=n[8],c=n[1],l=n[5],u=n[9],h=n[2],d=n[6],m=n[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ah,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sh.setFromEuler(this),this.setFromQuaternion(sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Nm=0,oh=new L,Vn=new ei,Li=new je,Wa=new L,Br=new L,Dm=new L,Um=new ei,lh=new L(1,0,0),ch=new L(0,1,0),uh=new L(0,0,1),hh={type:"added"},Om={type:"removed"},Hn={type:"childadded",child:null},Yo={type:"childremoved",child:null},xt=class r extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new L,t=new Gi,i=new ei,n=new L(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new je},normalMatrix:{value:new Ye}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vn.setFromAxisAngle(e,t),this.quaternion.multiply(Vn),this}rotateOnWorldAxis(e,t){return Vn.setFromAxisAngle(e,t),this.quaternion.premultiply(Vn),this}rotateX(e){return this.rotateOnAxis(lh,e)}rotateY(e){return this.rotateOnAxis(ch,e)}rotateZ(e){return this.rotateOnAxis(uh,e)}translateOnAxis(e,t){return oh.copy(e).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lh,e)}translateY(e){return this.translateOnAxis(ch,e)}translateZ(e){return this.translateOnAxis(uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wa.copy(e):Wa.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Br,Wa,this.up):Li.lookAt(Wa,Br,this.up),this.quaternion.setFromRotationMatrix(Li),n&&(Li.extractRotation(n.matrixWorld),Vn.setFromRotationMatrix(Li),this.quaternion.premultiply(Vn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hh),Hn.child=e,this.dispatchEvent(Hn),Hn.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Om),Yo.child=e,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hh),Hn.child=e,this.dispatchEvent(Hn),Hn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,Dm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*n,a[13]+=i-a[1]*t-a[5]*i-a[9]*n,a[14]+=n-a[2]*t-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];a(e.shapes,h)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));n.material=o}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),h=s(e.shapes),d=s(e.skeletons),m=s(e.animations),p=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),p.length>0&&(i.nodes=p)}return i.object=n,i;function s(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xt.DEFAULT_UP=new L(0,1,0),xt.DEFAULT_MATRIX_AUTO_UPDATE=!0,xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fm={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let g of e.hand.values()){let _=t.getJointPose(g,i),f=this._getHandJoint(l,g);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,p=.005;l.inputState.pinching&&d>m+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fm)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Sn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},ja={h:0,s:0,l:0};function $o(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=nt.workingColorSpace){if(e=ou(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=$o(s,a,e+1/3),this.g=$o(s,a,e),this.b=$o(s,a,e-1/3)}return nt.colorSpaceToWorking(this,n),this}setStyle(e,t="srgb"){function i(a){a!==void 0&&parseFloat(a)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=n[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let i=Hd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return nt.workingToColorSpace(Lt.copy(this),e),65536*Math.round(Ze(255*Lt.r,0,255))+256*Math.round(Ze(255*Lt.g,0,255))+Math.round(Ze(255*Lt.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Lt.copy(this),t);let i=Lt.r,n=Lt.g,a=Lt.b,s=Math.max(i,n,a),o=Math.min(i,n,a),c,l,u=(o+s)/2;if(o===s)c=0,l=0;else{let h=s-o;switch(l=u<=.5?h/(s+o):h/(2-s-o),s){case i:c=(n-a)/h+(n<a?6:0);break;case n:c=(a-i)/h+2;break;case a:c=(i-n)/h+4}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e="srgb"){nt.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,i=Lt.g,n=Lt.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(ja);let i=Zr(Zi.h,ja.h,t),n=Zr(Zi.s,ja.s,t),a=Zr(Zi.l,ja.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new qe;qe.NAMES=Hd;var yl=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new L,Ni=new L,Ko=new L,Di=new L,Wn=new L,jn=new L,dh=new L,Jo=new L,Zo=new L,Qo=new L,el=new lt,tl=new lt,il=new lt,yi=class r{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),oi.subVectors(e,t),n.cross(oi);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){oi.subVectors(n,t),Ni.subVectors(i,t),Ko.subVectors(e,t);let s=oi.dot(oi),o=oi.dot(Ni),c=oi.dot(Ko),l=Ni.dot(Ni),u=Ni.dot(Ko),h=s*l-o*o;if(h===0)return a.set(0,0,0),null;let d=1/h,m=(l*c-o*u)*d,p=(s*u-o*c)*d;return a.set(1-m-p,p,m)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Di)!==null&&Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,i,n,a,s,o,c){return this.getBarycoord(e,t,i,n,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Di.x),c.addScaledVector(s,Di.y),c.addScaledVector(o,Di.z),c)}static getInterpolatedAttribute(e,t,i,n,a,s){return el.setScalar(0),tl.setScalar(0),il.setScalar(0),el.fromBufferAttribute(e,t),tl.fromBufferAttribute(e,i),il.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(el,a.x),s.addScaledVector(tl,a.y),s.addScaledVector(il,a.z),s}static isFrontFacing(e,t,i,n){return oi.subVectors(i,t),Ni.subVectors(e,t),oi.cross(Ni).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),.5*oi.cross(Ni).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,a=this.c,s,o;Wn.subVectors(n,i),jn.subVectors(a,i),Jo.subVectors(e,i);let c=Wn.dot(Jo),l=jn.dot(Jo);if(c<=0&&l<=0)return t.copy(i);Zo.subVectors(e,n);let u=Wn.dot(Zo),h=jn.dot(Zo);if(u>=0&&h<=u)return t.copy(n);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return s=c/(c-u),t.copy(i).addScaledVector(Wn,s);Qo.subVectors(e,a);let m=Wn.dot(Qo),p=jn.dot(Qo);if(p>=0&&m<=p)return t.copy(a);let g=m*l-c*p;if(g<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(jn,o);let _=u*p-m*h;if(_<=0&&h-u>=0&&m-p>=0)return dh.subVectors(a,n),o=(h-u)/(h-u+(m-p)),t.copy(n).addScaledVector(dh,o);let f=1/(_+g+d);return s=g*f,o=d*f,t.copy(i).addScaledVector(Wn,s).addScaledVector(jn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,li):li.fromBufferAttribute(a,s),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xa.copy(i.boundingBox)),Xa.applyMatrix4(e.matrixWorld),this.union(Xa)}let n=e.children;for(let a=0,s=n.length;a<s;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),qa.subVectors(this.max,kr),Xn.subVectors(e.a,kr),qn.subVectors(e.b,kr),Yn.subVectors(e.c,kr),Qi.subVectors(qn,Xn),en.subVectors(Yn,qn),yn.subVectors(Xn,Yn);let t=[0,-Qi.z,Qi.y,0,-en.z,en.y,0,-yn.z,yn.y,Qi.z,0,-Qi.x,en.z,0,-en.x,yn.z,0,-yn.x,-Qi.y,Qi.x,0,-en.y,en.x,0,-yn.y,yn.x,0];return!!nl(t,Xn,qn,Yn,qa)&&(t=[1,0,0,0,1,0,0,0,1],!!nl(t,Xn,qn,Yn,qa)&&(Ya.crossVectors(Qi,en),t=[Ya.x,Ya.y,Ya.z],nl(t,Xn,qn,Yn,qa)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(li).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new L,new L,new L,new L,new L,new L,new L,new L],li=new L,Xa=new jt,Xn=new L,qn=new L,Yn=new L,Qi=new L,en=new L,yn=new L,kr=new L,qa=new L,Ya=new L,xn=new L;function nl(r,e,t,i,n){for(let a=0,s=r.length-3;a<=s;a+=3){xn.fromArray(r,a);let o=n.x*Math.abs(xn.x)+n.y*Math.abs(xn.y)+n.z*Math.abs(xn.z),c=e.dot(xn),l=t.dot(xn),u=i.dot(xn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var ix=zm();function zm(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,n[c]=24,n[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,n[c]=-l-1,n[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,n[c]=13,n[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,n[c]=24,n[256|c]=24):(i[c]=31744,i[256|c]=64512,n[c]=13,n[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;!(8388608&l);)l<<=1,u-=8388608;l&=-8388609,u+=947912704,a[c]=l|u}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:a,exponentTable:s,offsetTable:o}}var Et=new L,$a=new ge,Bm=0,Qt=class extends ui{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Co(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$a.fromBufferAttribute(this,t),$a.applyMatrix3(e),this.setXY(t,$a.x,$a.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):uu(e,this.array)}};var na=class extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ra=class extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ve=class extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},km=new jt,Gr=new L,rl=new L,Xt=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):km.setFromPoints(e).getCenter(i);let n=0;for(let a=0,s=e.length;a<s;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Gr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(rl)),this.expandByPoint(Gr.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gm=0,Zt=new je,al=new xt,$n=new L,Ht=new jt,Vr=new jt,Rt=new L,mt=class r extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(um(e)?ra:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ye().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,i){return Zt.makeTranslation(e,t,i),this.applyMatrix4(Zt),this}scale(e,t,i){return Zt.makeScale(e,t,i),this.applyMatrix4(Zt),this}lookAt(e){return al.lookAt(e),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($n).negate(),this.translate($n.x,$n.y,$n.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,a=e.length;n<a;n++){let s=e[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let a=t[i];Ht.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new L,1/0);if(e){let i=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(Ht.min,Vr.min),Ht.expandByPoint(Rt),Rt.addVectors(Ht.max,Vr.max),Ht.expandByPoint(Rt)):(Ht.expandByPoint(Vr.min),Ht.expandByPoint(Vr.max))}Ht.getCenter(i);let n=0;for(let a=0,s=e.count;a<s;a++)Rt.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(Rt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Rt.fromBufferAttribute(o,l),c&&($n.fromBufferAttribute(e,l),Rt.add($n)),n=Math.max(n,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===i.count||(s=new Qt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],c=[],l=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new L,c[O]=new L;let u=new L,h=new L,d=new L,m=new ge,p=new ge,g=new ge,_=new L,f=new L;function y(O,U,$){l[O]=l[U]=l[$]=1,u.fromBufferAttribute(i,O),h.fromBufferAttribute(i,U),d.fromBufferAttribute(i,$),m.fromBufferAttribute(a,O),p.fromBufferAttribute(a,U),g.fromBufferAttribute(a,$),h.sub(u),d.sub(u),p.sub(m),g.sub(m);let k=1/(p.x*g.y-g.x*p.y);isFinite(k)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(k),f.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(k),o[O].add(_),o[U].add(_),o[$].add(_),c[O].add(f),c[U].add(f),c[$].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let O=0,U=x.length;O<U;++O){let $=x[O],k=$.start;for(let K=k,ne=k+$.count;K<ne;K+=3)y(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let w=new L,S=new L,M=new L,I=new L;function R(O){M.fromBufferAttribute(n,O),I.copy(M);let U=o[O];w.copy(U),w.sub(M.multiplyScalar(M.dot(U))).normalize(),S.crossVectors(I,U);let $=S.dot(c[O])<0?-1:1;s.setXYZW(O,w.x,w.y,w.z,$)}for(let O=0,U=i.count;O<U;++O)l[O]&&R(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let n=new L,a=new L,s=new L,o=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let d=0,m=e.count;d<m;d+=3){let p=e.getX(d+0),g=e.getX(d+1),_=e.getX(d+2);n.fromBufferAttribute(t,p),a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),u.subVectors(s,a),h.subVectors(n,a),u.cross(h),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)n.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),u.subVectors(s,a),h.subVectors(n,a),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),m=0,p=0;for(let g=0,_=c.length;g<_;g++){m=o.isInterleavedBufferAttribute?c[g]*o.data.stride+o.offset:c[g]*u;for(let f=0;f<u;f++)d[p++]=l[m++]}return new Qt(d,u,h)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let c=e(n[o],i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let u=0,h=l.length;u<h;u++){let d=e(l[u],i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(n[c]=u,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let l in n){let u=n[l];this.setAttribute(l,u.clone(t))}let a=e.morphAttributes;for(let l in a){let u=[],h=a[l];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,u=s.length;l<u;l++){let h=s[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Es=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,a=this.stride;n<a;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ph(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ph(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ph(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=pi()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Ot=new L,aa=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?Co(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=a,this}clone(e){if(e===void 0){ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):uu(e,this.data.array)}},sl=new L,Vm=new L,Hm=new Ye,ci=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=sl.subVectors(i,t).cross(Vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(sl),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Hm.getNormalMatrix(e),n=this.coplanarPoint(sl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kn,Wm=0,hi=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:Be(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function n(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=n(e.textures),s=n(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ws=class extends hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hr=new L,Jn=new L,Zn=new L,Qn=new ge,Wr=new ge,Wd=new je,Ka=new L,jr=new L,Ja=new L,mh=new ge,ol=new ge,fh=new ge,xl=class extends xt{constructor(e=new ws){if(super(),this.isSprite=!0,this.type="Sprite",Kn===void 0){Kn=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Es(t,5);Kn.setIndex([0,1,2,0,2,3]),Kn.setAttribute("position",new aa(i,3,0,!1)),Kn.setAttribute("uv",new aa(i,2,3,!1))}this.geometry=Kn,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jn.setFromMatrixScale(this.matrixWorld),Wd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jn.multiplyScalar(-Zn.z);let i=this.material.rotation,n,a;i!==0&&(a=Math.cos(i),n=Math.sin(i));let s=this.center;Za(Ka.set(-.5,-.5,0),Zn,s,Jn,n,a),Za(jr.set(.5,-.5,0),Zn,s,Jn,n,a),Za(Ja.set(.5,.5,0),Zn,s,Jn,n,a),mh.set(0,0),ol.set(1,0),fh.set(1,1);let o=e.ray.intersectTriangle(Ka,jr,Ja,!1,Hr);if(o===null&&(Za(jr.set(-.5,.5,0),Zn,s,Jn,n,a),ol.set(0,1),o=e.ray.intersectTriangle(Ka,Ja,jr,!1,Hr),o===null))return;let c=e.ray.origin.distanceTo(Hr);c<e.near||c>e.far||t.push({distance:c,point:Hr.clone(),uv:yi.getInterpolation(Hr,Ka,jr,Ja,mh,ol,fh,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Za(r,e,t,i,n,a){Qn.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(Wr.x=a*Qn.x-n*Qn.y,Wr.y=n*Qn.x+a*Qn.y):Wr.copy(Qn),r.copy(e),r.x+=Wr.x,r.y+=Wr.y,r.applyMatrix4(Wd)}var nx=new L,rx=new L;var Oi=new L,ll=new L,Qa=new L,es=new L,rn=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ll.copy(e).add(t).multiplyScalar(.5),Qa.copy(t).sub(e).normalize(),es.copy(this.origin).sub(ll);let a=.5*e.distanceTo(t),s=-this.direction.dot(Qa),o=es.dot(this.direction),c=-es.dot(Qa),l=es.lengthSq(),u=Math.abs(1-s*s),h,d,m,p;if(u>0)if(h=s*c-o,d=s*o-c,p=a*u,h>=0)if(d>=-p)if(d<=p){let g=1/u;h*=g,d*=g,m=h*(h+s*d+2*o)+d*(s*h+d+2*c)+l}else d=a,h=Math.max(0,-(s*d+o)),m=-h*h+d*(d+2*c)+l;else d=-a,h=Math.max(0,-(s*d+o)),m=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-s*a+o)),d=h>0?-a:Math.min(Math.max(-a,-c),a),m=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-a,-c),a),m=d*(d+2*c)+l):(h=Math.max(0,-(s*a+o)),d=h>0?a:Math.min(Math.max(-a,-c),a),m=-h*h+d*(d+2*c)+l);else d=s>0?-a:a,h=Math.max(0,-(s*d+o)),m=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(ll).addScaledVector(Qa,d),m}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),n=Oi.dot(Oi)-i*i,a=e.radius*e.radius;if(n>a)return null;let s=Math.sqrt(a-n),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,s,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,n=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,n=(e.min.x-d.x)*l),u>=0?(a=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),i>s||a>n?null:((a>i||isNaN(i))&&(i=a),(s<n||isNaN(n))&&(n=s),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||o>n?null:((o>i||i!=i)&&(i=o),(c<n||n!=n)&&(n=c),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,n,a){let s=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-s.x,d=e.y-s.y,m=e.z-s.z,p=t.x-s.x,g=t.y-s.y,_=t.z-s.z,f=i.x-s.x,y=i.y-s.y,x=i.z-s.z,w=Math.abs(c),S=Math.abs(l),M=Math.abs(u),I,R,O,U,$,k,K,ne,pe,ie,V,Y;if(w>=S&&w>=M?(O=c,k=h,pe=p,Y=f,c>=0?(I=l,R=u,U=d,$=m,K=g,ne=_,ie=y,V=x):(I=u,R=l,U=m,$=d,K=_,ne=g,ie=x,V=y)):S>=M?(O=l,k=d,pe=g,Y=y,l>=0?(I=u,R=c,U=m,$=h,K=_,ne=p,ie=x,V=f):(I=c,R=u,U=h,$=m,K=p,ne=_,ie=f,V=x)):(O=u,k=m,pe=_,Y=x,u>=0?(I=c,R=l,U=h,$=d,K=p,ne=g,ie=f,V=y):(I=l,R=c,U=d,$=h,K=g,ne=p,ie=y,V=f)),O===0)return null;let _e=I/O,Se=R/O,Le=U-_e*k,q=$-Se*k,T=K-_e*pe,ce=ne-Se*pe,F=ie-_e*Y,se=V-Se*Y,te=F*ce-se*T,fe=Le*se-q*F,xe=T*q-ce*Le;if(n){if(te<0||fe<0||xe<0)return null}else if((te<0||fe<0||xe<0)&&(te>0||fe>0||xe>0))return null;let Oe=te+fe+xe;if(Oe===0)return null;let j=1/O*(te*k+fe*pe+xe*Y);return(Oe>0?j<0:j>0)?null:this.at(j/Oe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},As=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gh=new je,bn=new rn,ts=new Xt,_h=new L,is=new L,ns=new L,rs=new L,cl=new L,as=new L,vh=new L,ss=new L,Bt=class extends xt{constructor(e=new mt,t=new As){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){let s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(a&&o){as.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let u=o[c],h=a[c];u!==0&&(cl.fromBufferAttribute(h,e),s?as.addScaledVector(cl,u):as.addScaledVector(cl.sub(t),u))}t.add(as)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,a=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),ts.copy(i.boundingSphere),ts.applyMatrix4(a),bn.copy(e.ray).recast(e.near),ts.containsPoint(bn.origin)===!1&&(bn.intersectSphere(ts,_h)===null||bn.origin.distanceToSquared(_h)>(e.far-e.near)**2))return;gh.copy(a).invert(),bn.copy(e.ray).applyMatrix4(gh),i.boundingBox!==null&&bn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,bn)}}_computeIntersections(e,t,i){let n,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,g=d.length;p<g;p++){let _=d[p],f=s[_.materialIndex];for(let y=Math.max(_.start,m.start),x=Math.min(o.count,Math.min(_.start+_.count,m.start+m.count));y<x;y+=3)n=os(this,f,e,i,l,u,h,o.getX(y),o.getX(y+1),o.getX(y+2)),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=_.materialIndex,t.push(n))}else for(let p=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);p<g;p+=3)n=os(this,s,e,i,l,u,h,o.getX(p),o.getX(p+1),o.getX(p+2)),n&&(n.faceIndex=Math.floor(p/3),t.push(n));else if(c!==void 0)if(Array.isArray(s))for(let p=0,g=d.length;p<g;p++){let _=d[p],f=s[_.materialIndex];for(let y=Math.max(_.start,m.start),x=Math.min(c.count,Math.min(_.start+_.count,m.start+m.count));y<x;y+=3)n=os(this,f,e,i,l,u,h,y,y+1,y+2),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=_.materialIndex,t.push(n))}else for(let p=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);p<g;p+=3)n=os(this,s,e,i,l,u,h,p,p+1,p+2),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}};function jm(r,e,t,i,n,a,s,o){let c;if(c=e.side===1?i.intersectTriangle(s,a,n,!0,o):i.intersectTriangle(n,a,s,e.side===0,o),c===null)return null;ss.copy(o),ss.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(ss);return l<t.near||l>t.far?null:{distance:l,point:ss.clone(),object:r}}function os(r,e,t,i,n,a,s,o,c,l){r.getVertexPosition(o,is),r.getVertexPosition(c,ns),r.getVertexPosition(l,rs);let u=jm(r,e,t,i,is,ns,rs,vh);if(u){let h=new L;yi.getBarycoord(vh,is,ns,rs,h),n&&(u.uv=yi.getInterpolatedAttribute(n,o,c,l,h,new ge)),a&&(u.uv1=yi.getInterpolatedAttribute(a,o,c,l,h,new ge)),s&&(u.normal=yi.getInterpolatedAttribute(s,o,c,l,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new L,materialIndex:0};yi.getNormal(is,ns,rs,d.normal),u.face=d,u.barycoord=h}return u}var Xr=new lt,yh=new lt,xh=new lt,Xm=new lt,bh=new je,ls=new L,ul=new Xt,Mh=new je,hl=new rn,bl=class extends Bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ls),this.boundingBox.expandByPoint(ls)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ls),this.boundingSphere.expandByPoint(ls)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(n),e.ray.intersectsSphere(ul)!==!1&&(Mh.copy(n).invert(),hl.copy(e.ray).applyMatrix4(Mh),this.boundingBox!==null&&hl.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,hl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;yh.fromBufferAttribute(n.attributes.skinIndex,e),xh.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(Xr.copy(t),t.set(0,0,0,0)):(Xr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Xr.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=xh.getComponent(a);if(s!==0){let o=yh.getComponent(a);bh.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Xm.copy(Xr).applyMatrix4(bh),s)}}return t.isVector4&&(t.w=Xr.w),t.applyMatrix4(this.bindMatrixInverse)}},Cs=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},cr=class extends Nt{constructor(e=null,t=1,i=1,n,a,s,o,c,l=1003,u=1003,h,d){super(null,s,o,c,l,u,n,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sh=new je,qm=new je,Ml=class r{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new je;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:qm;Sh.multiplyMatrices(o,t[a]),Sh.toArray(i,16*a)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new cr(t,e,e,1023,1015);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let a=e.bones[i],s=t[a];s===void 0&&(Be("Skeleton: No bone found with UUID:",a),s=new Cs),this.bones.push(s),this.boneInverses.push(new je().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,a=t.length;n<a;n++){let s=t[n];e.bones.push(s.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},sa=class extends Qt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new je,Th=new je,cs=[],Eh=new jt,Ym=new je,qr=new Bt,Yr=new Xt,Sl=class extends Bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sa(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Ym)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,er),Eh.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(Eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,er),Yr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=n[a+s]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(i),e.ray.intersectsSphere(Yr)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,er),Th.multiplyMatrices(i,er),qr.matrixWorld=Th,qr.raycast(e,cs);for(let s=0,o=cs.length;s<o;s++){let c=cs[s];c.instanceId=a,c.object=this,t.push(c)}cs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sa(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new cr(new Float32Array(n*this.count),n,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=n*e;return a[c]=o,a.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mn=new Xt,$m=new ge(.5,.5),us=new L,Vi=class{constructor(e=new ci,t=new ci,i=new ci,n=new ci,a=new ci,s=new ci){this.planes=[e,t,i,n,a,s]}set(e,t,i,n,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let n=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],u=a[4],h=a[5],d=a[6],m=a[7],p=a[8],g=a[9],_=a[10],f=a[11],y=a[12],x=a[13],w=a[14],S=a[15];if(n[0].setComponents(l-s,m-u,f-p,S-y).normalize(),n[1].setComponents(l+s,m+u,f+p,S+y).normalize(),n[2].setComponents(l+o,m+h,f+g,S+x).normalize(),n[3].setComponents(l-o,m-h,f-g,S-x).normalize(),i)n[4].setComponents(c,d,_,w).normalize(),n[5].setComponents(l-c,m-d,f-_,S-w).normalize();else if(n[4].setComponents(l-c,m-d,f-_,S-w).normalize(),t===2e3)n[5].setComponents(l+c,m+d,f+_,S+w).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(c,d,_,w).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mn)}intersectsSprite(e){Mn.center.set(0,0,0);let t=$m.distanceTo(e.center);return Mn.radius=.7071067811865476+t,Mn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(us.x=n.normal.x>0?e.max.x:e.min.x,us.y=n.normal.y>0?e.max.y:e.min.y,us.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(us)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wh=new je,oa=class r{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let a=t[n];wh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[n]===void 0&&(i[n]=new Vi),i[n].setFromProjectionMatrix(wh,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Vi),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Tl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},ax=new je,sx=new qe(1,1,1),ox=new Vi,lx=new oa,cx=new jt,ux=new Xt,hx=new L,dx=new L,px=new L,mx=new L,fx=new Tl,gx=new Bt;var Rs=class extends hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ps=new L,Is=new L,Ah=new je,$r=new rn,hs=new Xt,dl=new L,Ch=new L,la=class extends xt{constructor(e=new mt,t=new Rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)Ps.fromBufferAttribute(t,n-1),Is.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Ps.distanceTo(Is);e.setAttribute("lineDistance",new Ve(i,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hs.copy(i.boundingSphere),hs.applyMatrix4(n),hs.radius+=a,e.ray.intersectsSphere(hs)===!1)return;Ah.copy(n).invert(),$r.copy(e.ray).applyMatrix4(Ah);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,s.start),m=Math.min(u.count,s.start+s.count);for(let p=d,g=m-1;p<g;p+=l){let _=u.getX(p),f=u.getX(p+1),y=ds(this,e,$r,c,_,f,p);y&&t.push(y)}if(this.isLineLoop){let p=u.getX(m-1),g=u.getX(d),_=ds(this,e,$r,c,p,g,m-1);_&&t.push(_)}}else{let d=Math.max(0,s.start),m=Math.min(h.count,s.start+s.count);for(let p=d,g=m-1;p<g;p+=l){let _=ds(this,e,$r,c,p,p+1,p);_&&t.push(_)}if(this.isLineLoop){let p=ds(this,e,$r,c,m-1,d,m-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){let s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}};function ds(r,e,t,i,n,a,s){let o=r.geometry.attributes.position;if(Ps.fromBufferAttribute(o,n),Is.fromBufferAttribute(o,a),t.distanceSqToSegment(Ps,Is,dl,Ch)>i)return;dl.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(dl);return c<e.near||c>e.far?void 0:{distance:c,point:Ch.clone().applyMatrix4(r.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:r}}var Rh=new L,Ph=new L,El=class extends la{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)Rh.fromBufferAttribute(t,n),Ph.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Rh.distanceTo(Ph);e.setAttribute("lineDistance",new Ve(i,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wl=class extends la{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ls=class extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ih=new je,Al=new rn,ps=new Xt,ms=new L,Cl=class extends xt{constructor(e=new mt,t=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ps.copy(i.boundingSphere),ps.applyMatrix4(n),ps.radius+=a,e.ray.intersectsSphere(ps)===!1)return;Ih.copy(n).invert(),Al.copy(e.ray).applyMatrix4(Ih);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null)for(let h=Math.max(0,s.start),d=Math.min(l.count,s.start+s.count);h<d;h++){let m=l.getX(h);ms.fromBufferAttribute(u,m),Lh(ms,m,c,n,e,t,this)}else for(let h=Math.max(0,s.start),d=Math.min(u.count,s.start+s.count);h<d;h++)ms.fromBufferAttribute(u,h),Lh(ms,h,c,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){let s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}};function Lh(r,e,t,i,n,a,s){let o=Al.distanceSqToPoint(r);if(o<t){let c=new L;Al.closestPointToPoint(r,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var ca=class extends Nt{constructor(e=[],t=301,i,n,a,s,o,c,l,u){super(e,t,i,n,a,s,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rl=class extends Nt{constructor(e,t,i,n,a,s,o,c,l){super(e,t,i,n,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Nt{constructor(e,t,i=1014,n,a,s,o=1003,c=1003,l,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},n,a,s,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ua=class extends Hi{constructor(e,t=1014,i=301,n,a,s=1003,o=1003,c,l=1026){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,n,a,s,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wn=class r extends mt{constructor(e=1,t=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=0,m=0;function p(g,_,f,y,x,w,S,M,I,R,O){let U=w/I,$=S/R,k=w/2,K=S/2,ne=M/2,pe=I+1,ie=R+1,V=0,Y=0,_e=new L;for(let Se=0;Se<ie;Se++){let Le=Se*$-K;for(let q=0;q<pe;q++){let T=q*U-k;_e[g]=T*y,_e[_]=Le*x,_e[f]=ne,l.push(_e.x,_e.y,_e.z),_e[g]=0,_e[_]=0,_e[f]=M>0?1:-1,u.push(_e.x,_e.y,_e.z),h.push(q/I),h.push(1-Se/R),V+=1}}for(let Se=0;Se<R;Se++)for(let Le=0;Le<I;Le++){let q=d+Le+pe*Se,T=d+Le+pe*(Se+1),ce=d+(Le+1)+pe*(Se+1),F=d+(Le+1)+pe*Se;c.push(q,T,F),c.push(T,ce,F),Y+=6}o.addGroup(m,Y,O),m+=Y,d+=V}p("z","y","x",-1,-1,i,t,e,s,a,0),p("z","y","x",1,-1,i,t,-e,s,a,1),p("x","z","y",1,1,e,i,t,n,s,2),p("x","z","y",1,-1,e,i,-t,n,s,3),p("x","y","z",1,-1,e,t,i,n,a,4),p("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(c),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ns=class r extends mt{constructor(e=1,t=1,i=4,n=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),a=Math.max(1,Math.floor(a));let s=[],o=[],c=[],l=[],u=t/2,h=Math.PI/2*e,d=t,m=2*h+d,p=2*i+a,g=n+1,_=new L,f=new L;for(let y=0;y<=p;y++){let x=0,w=0,S=0,M=0;if(y<=i){let O=y/i,U=O*Math.PI/2;w=-u-e*Math.cos(U),S=e*Math.sin(U),M=-e*Math.cos(U),x=O*h}else if(y<=i+a){let O=(y-i)/a;w=O*t-u,S=e,M=0,x=h+O*d}else{let O=(y-i-a)/i,U=O*Math.PI/2;w=u+e*Math.sin(U),S=e*Math.cos(U),M=e*Math.sin(U),x=h+d+O*h}let I=Math.max(0,Math.min(1,x/m)),R=0;y===0?R=.5/n:y===p&&(R=-.5/n);for(let O=0;O<=n;O++){let U=O/n,$=U*Math.PI*2,k=Math.sin($),K=Math.cos($);f.x=-S*K,f.y=w,f.z=S*k,o.push(f.x,f.y,f.z),_.set(-S*K,M,S*k),_.normalize(),c.push(_.x,_.y,_.z),l.push(U+R,I)}if(y>0){let O=(y-1)*g;for(let U=0;U<n;U++){let $=O+U,k=O+U+1,K=y*g+U,ne=y*g+U+1;s.push($,k,K),s.push(k,ne,K)}}}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ds=class r extends mt{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let a=[],s=[],o=[],c=[],l=new L,u=new ge;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let m=i+h/t*n;l.x=e*Math.cos(m),l.y=e*Math.sin(m),s.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(s[d]/e+1)/2,u.y=(s[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},da=class r extends mt{constructor(e=1,t=1,i=1,n=32,a=1,s=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),a=Math.floor(a);let u=[],h=[],d=[],m=[],p=0,g=[],_=i/2,f=0;function y(x){let w=p,S=new ge,M=new L,I=0,R=x===!0?e:t,O=x===!0?1:-1;for(let $=1;$<=n;$++)h.push(0,_*O,0),d.push(0,O,0),m.push(.5,.5),p++;let U=p;for(let $=0;$<=n;$++){let k=$/n*c+o,K=Math.cos(k),ne=Math.sin(k);M.x=R*ne,M.y=_*O,M.z=R*K,h.push(M.x,M.y,M.z),d.push(0,O,0),S.x=.5*K+.5,S.y=.5*ne*O+.5,m.push(S.x,S.y),p++}for(let $=0;$<n;$++){let k=w+$,K=U+$;x===!0?u.push(K,K+1,k):u.push(K+1,K,k),I+=3}l.addGroup(f,I,x===!0?1:2),f+=I}(function(){let x=new L,w=new L,S=0,M=(t-e)/i;for(let I=0;I<=a;I++){let R=[],O=I/a,U=O*(t-e)+e;for(let $=0;$<=n;$++){let k=$/n,K=k*c+o,ne=Math.sin(K),pe=Math.cos(K);w.x=U*ne,w.y=-O*i+_,w.z=U*pe,h.push(w.x,w.y,w.z),x.set(ne,M,pe).normalize(),d.push(x.x,x.y,x.z),m.push(k,1-O),R.push(p++)}g.push(R)}for(let I=0;I<n;I++)for(let R=0;R<a;R++){let O=g[R][I],U=g[R+1][I],$=g[R+1][I+1],k=g[R][I+1];(e>0||R!==0)&&(u.push(O,U,k),S+=3),(t>0||R!==a-1)&&(u.push(U,$,k),S+=3)}l.addGroup(f,S,0),f+=S})(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Us=class r extends da{constructor(e=1,t=1,i=32,n=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,n,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},an=class r extends mt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let a=[],s=[];function o(m,p,g,_){let f=_+1,y=[];for(let x=0;x<=f;x++){y[x]=[];let w=m.clone().lerp(g,x/f),S=p.clone().lerp(g,x/f),M=f-x;for(let I=0;I<=M;I++)y[x][I]=I===0&&x===f?w:w.clone().lerp(S,I/M)}for(let x=0;x<f;x++)for(let w=0;w<2*(f-x)-1;w++){let S=Math.floor(w/2);w%2==0?(c(y[x][S+1]),c(y[x+1][S]),c(y[x][S])):(c(y[x][S+1]),c(y[x+1][S+1]),c(y[x+1][S]))}}function c(m){a.push(m.x,m.y,m.z)}function l(m,p){let g=3*m;p.x=e[g+0],p.y=e[g+1],p.z=e[g+2]}function u(m,p,g,_){_<0&&m.x===1&&(s[p]=m.x-1),g.x===0&&g.z===0&&(s[p]=_/2/Math.PI+.5)}function h(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}(function(m){let p=new L,g=new L,_=new L;for(let f=0;f<t.length;f+=3)l(t[f+0],p),l(t[f+1],g),l(t[f+2],_),o(p,g,_,m)})(n),(function(m){let p=new L;for(let g=0;g<a.length;g+=3)p.x=a[g+0],p.y=a[g+1],p.z=a[g+2],p.normalize().multiplyScalar(m),a[g+0]=p.x,a[g+1]=p.y,a[g+2]=p.z})(i),(function(){let m=new L;for(let p=0;p<a.length;p+=3){m.x=a[p+0],m.y=a[p+1],m.z=a[p+2];let g=h(m)/2/Math.PI+.5,_=d(m)/Math.PI+.5;s.push(g,1-_)}(function(){let p=new L,g=new L,_=new L,f=new L,y=new ge,x=new ge,w=new ge;for(let S=0,M=0;S<a.length;S+=9,M+=6){p.set(a[S+0],a[S+1],a[S+2]),g.set(a[S+3],a[S+4],a[S+5]),_.set(a[S+6],a[S+7],a[S+8]),y.set(s[M+0],s[M+1]),x.set(s[M+2],s[M+3]),w.set(s[M+4],s[M+5]),f.copy(p).add(g).add(_).divideScalar(3);let I=h(f);u(y,M+0,p,I),u(x,M+2,g,I),u(w,M+4,_,I)}})(),(function(){for(let p=0;p<s.length;p+=6){let g=s[p+0],_=s[p+2],f=s[p+4],y=Math.max(g,_,f),x=Math.min(g,_,f);y>.9&&x<.1&&(g<.2&&(s[p+0]+=1),_<.2&&(s[p+2]+=1),f<.2&&(s[p+4]+=1))}})()})(),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(a.slice(),3)),this.setAttribute("uv",new Ve(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},Os=class r extends an{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},fs=new L,gs=new L,pl=new L,_s=new yi,Fs=class extends mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),a=Math.cos(ir*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d=new Map,m=[];for(let p=0;p<c;p+=3){s?(l[0]=s.getX(p),l[1]=s.getX(p+1),l[2]=s.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:g,b:_,c:f}=_s;if(g.fromBufferAttribute(o,l[0]),_.fromBufferAttribute(o,l[1]),f.fromBufferAttribute(o,l[2]),_s.getNormal(pl),h[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,h[1]=`${Math.round(_.x*n)},${Math.round(_.y*n)},${Math.round(_.z*n)}`,h[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let y=0;y<3;y++){let x=(y+1)%3,w=h[y],S=h[x],M=_s[u[y]],I=_s[u[x]],R=`${w}_${S}`,O=`${S}_${w}`,U=d.get(O);U?(pl.dot(U.normal)<=a&&(m.push(M.x,M.y,M.z),m.push(I.x,I.y,I.z)),d.set(O,null)):d.has(R)||d.set(R,{index0:l[y],index1:l[x],normal:pl.clone()})}}for(let p of d.values())if(p){let{index0:g,index1:_}=p;fs.fromBufferAttribute(o,g),gs.fromBufferAttribute(o,_),m.push(fs.x,fs.y,fs.z),m.push(gs.x,gs.y,gs.z)}this.setAttribute("position",new Ve(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},qt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(n),t.push(a),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,a=i.length,s;s=t||e*i[a-1];let o,c=0,l=a-1;for(;c<=l;)if(n=Math.floor(c+(l-c)/2),o=i[n]-s,o<0)c=n+1;else{if(!(o>0)){l=n;break}l=n-1}if(n=l,i[n]===s)return n/(a-1);let u=i[n];return(n+(s-u)/(i[n+1]-u))/(a-1)}getTangent(e,t){let n=e-1e-4,a=e+1e-4;n<0&&(n=0),a>1&&(a=1);let s=this.getPoint(n),o=this.getPoint(a),c=t||(s.isVector2?new ge:new L);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,n=[],a=[],s=[],o=new L,c=new je;for(let m=0;m<=e;m++){let p=m/e;n[m]=this.getTangentAt(p,new L)}a[0]=new L,s[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(n[0].x),h=Math.abs(n[0].y),d=Math.abs(n[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),a[0].crossVectors(n[0],o),s[0].crossVectors(n[0],a[0]);for(let m=1;m<=e;m++){if(a[m]=a[m-1].clone(),s[m]=s[m-1].clone(),o.crossVectors(n[m-1],n[m]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ze(n[m-1].dot(n[m]),-1,1));a[m].applyMatrix4(c.makeRotationAxis(o,p))}s[m].crossVectors(n[m],a[m])}if(t===!0){let m=Math.acos(Ze(a[0].dot(a[e]),-1,1));m/=e,n[0].dot(o.crossVectors(a[0],a[e]))>0&&(m=-m);for(let p=1;p<=e;p++)a[p].applyMatrix4(c.makeRotationAxis(n[p],m*p)),s[p].crossVectors(n[p],a[p])}return{tangents:n,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ur=class extends qt{constructor(e=0,t=0,i=1,n=1,a=0,s=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ge){let i=t,n=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=n;for(;a>n;)a-=n;a<Number.EPSILON&&(a=s?0:n),this.aClockwise!==!0||s||(a===n?a=-n:a-=n);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*u-m*h+this.aX,l=d*h+m*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zs=class extends ur{constructor(e,t,i,n,a,s){super(e,t,i,i,n,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function hu(){let r=0,e=0,t=0,i=0;function n(a,s,o,c){r=a,e=o,t=-3*a+3*s-2*o-c,i=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){n(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,u,h){let d=(s-a)/l-(o-a)/(l+u)+(o-s)/u,m=(o-s)/u-(c-s)/(u+h)+(c-o)/h;d*=u,m*=u,n(s,o,d,m)},calc:function(a){let s=a*a;return r+e*a+t*s+i*(s*a)}}}var Nh=new L,Dh=new L,ml=new hu,fl=new hu,gl=new hu,Bs=class extends qt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new L){let i=t,n=this.points,a=n.length,s=(a-(this.closed?0:1))*e,o,c,l=Math.floor(s),u=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:u===0&&l===a-1&&(l=a-2,u=1),this.closed||l>0?o=n[(l-1)%a]:(Dh.subVectors(n[0],n[1]).add(n[0]),o=Dh);let h=n[l%a],d=n[(l+1)%a];if(this.closed||l+2<a?c=n[(l+2)%a]:(Nh.subVectors(n[a-1],n[a-2]).add(n[a-1]),c=Nh),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(h),m),g=Math.pow(h.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(c),m);g<1e-4&&(g=1),p<1e-4&&(p=g),_<1e-4&&(_=g),ml.initNonuniformCatmullRom(o.x,h.x,d.x,c.x,p,g,_),fl.initNonuniformCatmullRom(o.y,h.y,d.y,c.y,p,g,_),gl.initNonuniformCatmullRom(o.z,h.z,d.z,c.z,p,g,_)}else this.curveType==="catmullrom"&&(ml.initCatmullRom(o.x,h.x,d.x,c.x,this.tension),fl.initCatmullRom(o.y,h.y,d.y,c.y,this.tension),gl.initCatmullRom(o.z,h.z,d.z,c.z,this.tension));return i.set(ml.calc(u),fl.calc(u),gl.calc(u)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uh(r,e,t,i,n){let a=.5*(i-e),s=.5*(n-t),o=r*r;return(2*t-2*i+a+s)*(r*o)+(-3*t+3*i-2*a-s)*o+a*r+t}function Km(r,e){let t=1-r;return t*t*e}function Jm(r,e){return 2*(1-r)*r*e}function Zm(r,e){return r*r*e}function Qr(r,e,t,i){return Km(r,e)+Jm(r,t)+Zm(r,i)}function Qm(r,e){let t=1-r;return t*t*t*e}function ef(r,e){let t=1-r;return 3*t*t*r*e}function tf(r,e){return 3*(1-r)*r*r*e}function nf(r,e){return r*r*r*e}function ea(r,e,t,i,n){return Qm(r,e)+ef(r,t)+tf(r,i)+nf(r,n)}var pa=class extends qt{constructor(e=new ge,t=new ge,i=new ge,n=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ge){let i=t,n=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(ea(e,n.x,a.x,s.x,o.x),ea(e,n.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ks=class extends qt{constructor(e=new L,t=new L,i=new L,n=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new L){let i=t,n=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(ea(e,n.x,a.x,s.x,o.x),ea(e,n.y,a.y,s.y,o.y),ea(e,n.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends qt{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends qt{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends qt{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){let i=t,n=this.v0,a=this.v1,s=this.v2;return i.set(Qr(e,n.x,a.x,s.x),Qr(e,n.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends qt{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,n=this.v0,a=this.v1,s=this.v2;return i.set(Qr(e,n.x,a.x,s.x),Qr(e,n.y,a.y,s.y),Qr(e,n.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends qt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let i=t,n=this.points,a=(n.length-1)*e,s=Math.floor(a),o=a-s,c=n[s===0?s:s-1],l=n[s],u=n[s>n.length-2?n.length-1:s+1],h=n[s>n.length-3?n.length-1:s+2];return i.set(Uh(o,c.x,l.x,u.x,h.x),Uh(o,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ge().fromArray(n))}return this}},Vs=Object.freeze({__proto__:null,ArcCurve:zs,CatmullRomCurve3:Bs,CubicBezierCurve:pa,CubicBezierCurve3:ks,EllipseCurve:ur,LineCurve:ma,LineCurve3:Gs,QuadraticBezierCurve:fa,QuadraticBezierCurve3:ga,SplineCurve:_a}),Hs=class extends qt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vs[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),a=0;for(;a<n.length;){if(n[a]>=i){let s=n[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,a=this.curves;n<a.length;n++){let s=a[n],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Vs[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},va=class extends Hs{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ma(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let a=new fa(this.currentPoint.clone(),new ge(e,t),new ge(i,n));return this.curves.push(a),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,a,s){let o=new pa(this.currentPoint.clone(),new ge(e,t),new ge(i,n),new ge(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new _a(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,n,a,s),this}absarc(e,t,i,n,a,s){return this.absellipse(e,t,i,i,n,a,s),this}ellipse(e,t,i,n,a,s,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,n,a,s,o,c),this}absellipse(e,t,i,n,a,s,o,c){let l=new ur(e,t,i,n,a,s,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ya=class extends va{constructor(e){super(e),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new va().fromJSON(n))}return this}};function rf(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,a=jd(r,0,n,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l;if(i&&(a=cf(r,e,a,t)),r.length>80*t){o=r[0],c=r[1];let u=o,h=c;for(let d=t;d<n;d+=t){let m=r[d],p=r[d+1];m<o&&(o=m),p<c&&(c=p),m>u&&(u=m),p>h&&(h=p)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return xa(a,s,t,o,c,l,0),s}function jd(r,e,t,i,n){let a;if(n===xf(r,e,t,i)>0)for(let s=e;s<t;s+=i)a=Oh(s/i|0,r[s],r[s+1],a);else for(let s=t-i;s>=e;s-=i)a=Oh(s/i|0,r[s],r[s+1],a);return a&&hr(a,a.next)&&(Ma(a),a=a.next),a}function An(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!hr(i,i.next)&&_t(i.prev,i,i.next)!==0)i=i.next;else{if(Ma(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function xa(r,e,t,i,n,a,s){if(!r)return;!s&&a&&mf(r,i,n,a);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(a?sf(r,i,n,a):af(r))e.push(c.i,r.i,l.i),Ma(r),r=l.next,o=l.next;else if((r=l)===o){s?s===1?xa(r=of(An(r),e),e,t,i,n,a,2):s===2&&lf(r,e,t,i,n,a):xa(An(r),e,t,i,n,a,1);break}}}function af(r){let e=r.prev,t=r,i=r.next;if(_t(e,t,i)>=0)return!1;let n=e.x,a=t.x,s=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(n,a,s),h=Math.min(o,c,l),d=Math.max(n,a,s),m=Math.max(o,c,l),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=m&&Kr(n,o,a,c,s,l,p.x,p.y)&&_t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sf(r,e,t,i){let n=r.prev,a=r,s=r.next;if(_t(n,a,s)>=0)return!1;let o=n.x,c=a.x,l=s.x,u=n.y,h=a.y,d=s.y,m=Math.min(o,c,l),p=Math.min(u,h,d),g=Math.max(o,c,l),_=Math.max(u,h,d),f=Pl(m,p,e,t,i),y=Pl(g,_,e,t,i),x=r.prevZ,w=r.nextZ;for(;x&&x.z>=f&&w&&w.z<=y;){if(x.x>=m&&x.x<=g&&x.y>=p&&x.y<=_&&x!==n&&x!==s&&Kr(o,u,c,h,l,d,x.x,x.y)&&_t(x.prev,x,x.next)>=0||(x=x.prevZ,w.x>=m&&w.x<=g&&w.y>=p&&w.y<=_&&w!==n&&w!==s&&Kr(o,u,c,h,l,d,w.x,w.y)&&_t(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;x&&x.z>=f;){if(x.x>=m&&x.x<=g&&x.y>=p&&x.y<=_&&x!==n&&x!==s&&Kr(o,u,c,h,l,d,x.x,x.y)&&_t(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;w&&w.z<=y;){if(w.x>=m&&w.x<=g&&w.y>=p&&w.y<=_&&w!==n&&w!==s&&Kr(o,u,c,h,l,d,w.x,w.y)&&_t(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function of(r,e){let t=r;do{let i=t.prev,n=t.next.next;!hr(i,n)&&qd(i,t,t.next,n)&&ba(i,n)&&ba(n,i)&&(e.push(i.i,t.i,n.i),Ma(t),Ma(t.next),t=r=n),t=t.next}while(t!==r);return An(t)}function lf(r,e,t,i,n,a){let s=r;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&_f(s,o)){let c=Yd(s,o);return s=An(s,s.next),c=An(c,c.next),xa(s,e,t,i,n,a,0),void xa(c,e,t,i,n,a,0)}o=o.next}s=s.next}while(s!==r)}function cf(r,e,t,i){let n=[];for(let a=0,s=e.length;a<s;a++){let o=jd(r,e[a]*i,a<s-1?e[a+1]*i:r.length,i,!1);o===o.next&&(o.steiner=!0),n.push(gf(o))}n.sort(uf);for(let a=0;a<n.length;a++)t=hf(n[a],t);return t}function uf(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function hf(r,e){let t=df(r,e);if(!t)return e;let i=Yd(t,r);return An(i,i.next),An(t,t.next)}function df(r,e){let t=e,i=r.x,n=r.y,a,s=-1/0;if(hr(r,t))return t;do{if(hr(r,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let h=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Xd(n<l?i:s,n,c,l,n<l?s:i,n,t.x,t.y)){let h=Math.abs(n-t.y)/(i-t.x);ba(t,r)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&pf(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function pf(r,e){return _t(r.prev,r,e.prev)<0&&_t(e.next,r,r.next)<0}function mf(r,e,t,i){let n=r;do n.z===0&&(n.z=Pl(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,ff(n)}function ff(r){let e,t=1;do{let i,n=r;r=null;let a=null;for(e=0;n;){e++;let s=n,o=0;for(let l=0;l<t&&(o++,s=s.nextZ,s);l++);let c=t;for(;o>0||c>0&&s;)o!==0&&(c===0||!s||n.z<=s.z)?(i=n,n=n.nextZ,o--):(i=s,s=s.nextZ,c--),a?a.nextZ=i:r=i,i.prevZ=a,a=i;n=s}a.nextZ=null,t*=2}while(e>1);return r}function Pl(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function gf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Xd(r,e,t,i,n,a,s,o){return(n-s)*(e-o)>=(r-s)*(a-o)&&(r-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(n-s)*(i-o)}function Kr(r,e,t,i,n,a,s,o){return!(r===s&&e===o)&&Xd(r,e,t,i,n,a,s,o)}function _f(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!vf(r,e)&&(ba(r,e)&&ba(e,r)&&yf(r,e)&&(_t(r.prev,r,e.prev)||_t(r,e.prev,e))||hr(r,e)&&_t(r.prev,r,r.next)>0&&_t(e.prev,e,e.next)>0)}function _t(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function hr(r,e){return r.x===e.x&&r.y===e.y}function qd(r,e,t,i){let n=ys(_t(r,e,t)),a=ys(_t(r,e,i)),s=ys(_t(t,i,r)),o=ys(_t(t,i,e));return n!==a&&s!==o||!(n!==0||!vs(r,t,e))||!(a!==0||!vs(r,i,e))||!(s!==0||!vs(t,r,i))||!(o!==0||!vs(t,e,i))}function vs(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ys(r){return r>0?1:r<0?-1:0}function vf(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&qd(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function ba(r,e){return _t(r.prev,r,r.next)<0?_t(r,e,r.next)>=0&&_t(r,r.prev,e)>=0:_t(r,e,r.prev)<0||_t(r,r.next,e)<0}function yf(r,e){let t=r,i=!1,n=(r.x+e.x)/2,a=(r.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&n<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function Yd(r,e){let t=Il(r.i,r.x,r.y),i=Il(e.i,e.x,e.y),n=r.next,a=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Oh(r,e,t,i){let n=Il(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ma(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Il(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xf(r,e,t,i){let n=0;for(let a=e,s=t-i;a<t;a+=i)n+=(r[s]-r[a])*(r[a+1]+r[s+1]),s=a;return n}var Ll=class{static triangulate(e,t,i=2){return rf(e,t,i)}},xi=class r{static area(e){let t=e.length,i=0;for(let n=t-1,a=0;a<t;n=a++)i+=e[n].x*e[a].y-e[a].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],a=[];Fh(e),zh(i,e);let s=e.length;t.forEach(Fh);for(let c=0;c<t.length;c++)n.push(s),s+=t[c].length,zh(i,t[c]);let o=Ll.triangulate(i,n);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function Fh(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function zh(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Ws=class r extends mt{constructor(e=new ya([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],a=[];for(let o=0,c=e.length;o<c;o++)s(e[o]);function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,m=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:m-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:bf,x,w,S,M,I,R=!1;if(f){x=f.getSpacedPoints(u),R=!0,d=!1;let j=!!f.isCatmullRomCurve3&&f.closed;w=f.computeFrenetFrames(u,j),S=new L,M=new L,I=new L}d||(_=0,m=0,p=0,g=0);let O=o.extractPoints(l),U=O.shape,$=O.holes;if(!xi.isClockWise(U)){U=U.reverse();for(let j=0,oe=$.length;j<oe;j++){let A=$[j];xi.isClockWise(A)&&($[j]=A.reverse())}}function k(j){let oe=10000000000000001e-36,A=j[0];for(let Z=1;Z<=j.length;Z++){let b=Z%j.length,v=j[b],C=v.x-A.x,H=v.y-A.y,B=C*C+H*H,W=Math.max(Math.abs(v.x),Math.abs(v.y),Math.abs(A.x),Math.abs(A.y));B<=oe*W*W?(j.splice(b,1),Z--):A=v}}k(U),$.forEach(k);let K=$.length,ne=U;for(let j=0;j<K;j++){let oe=$[j];U=U.concat(oe)}function pe(j,oe,A){return oe||We("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(oe,A)}let ie=U.length;function V(j,oe,A){let Z,b,v,C=j.x-oe.x,H=j.y-oe.y,B=A.x-j.x,W=A.y-j.y,ue=C*C+H*H,D=C*W-H*B;if(Math.abs(D)>Number.EPSILON){let he=Math.sqrt(ue),be=Math.sqrt(B*B+W*W),Ae=oe.x-H/he,de=oe.y+C/he,ke=((A.x-W/be-Ae)*W-(A.y+B/be-de)*B)/(C*W-H*B);Z=Ae+C*ke-j.x,b=de+H*ke-j.y;let Pe=Z*Z+b*b;if(Pe<=2)return new ge(Z,b);v=Math.sqrt(Pe/2)}else{let he=!1;C>Number.EPSILON?B>Number.EPSILON&&(he=!0):C<-Number.EPSILON?B<-Number.EPSILON&&(he=!0):Math.sign(H)===Math.sign(W)&&(he=!0),he?(Z=-H,b=C,v=Math.sqrt(ue)):(Z=C,b=H,v=Math.sqrt(ue/2))}return new ge(Z/v,b/v)}let Y=[];for(let j=0,oe=ne.length,A=oe-1,Z=j+1;j<oe;j++,A++,Z++)A===oe&&(A=0),Z===oe&&(Z=0),Y[j]=V(ne[j],ne[A],ne[Z]);let _e=[],Se,Le,q=Y.concat();for(let j=0,oe=K;j<oe;j++){let A=$[j];Se=[];for(let Z=0,b=A.length,v=b-1,C=Z+1;Z<b;Z++,v++,C++)v===b&&(v=0),C===b&&(C=0),Se[Z]=V(A[Z],A[v],A[C]);_e.push(Se),q=q.concat(Se)}if(_===0)Le=xi.triangulateShape(ne,$);else{let j=[],oe=[];for(let A=0;A<_;A++){let Z=A/_,b=m*Math.cos(Z*Math.PI/2),v=p*Math.sin(Z*Math.PI/2)+g;for(let C=0,H=ne.length;C<H;C++){let B=pe(ne[C],Y[C],v);se(B.x,B.y,-b),Z===0&&j.push(B)}for(let C=0,H=K;C<H;C++){let B=$[C];Se=_e[C];let W=[];for(let ue=0,D=B.length;ue<D;ue++){let he=pe(B[ue],Se[ue],v);se(he.x,he.y,-b),Z===0&&W.push(he)}Z===0&&oe.push(W)}}Le=xi.triangulateShape(j,oe)}let T=Le.length,ce=p+g;for(let j=0;j<ie;j++){let oe=d?pe(U[j],q[j],ce):U[j];R?(M.copy(w.normals[0]).multiplyScalar(oe.x),S.copy(w.binormals[0]).multiplyScalar(oe.y),I.copy(x[0]).add(M).add(S),se(I.x,I.y,I.z)):se(oe.x,oe.y,0)}for(let j=1;j<=u;j++)for(let oe=0;oe<ie;oe++){let A=d?pe(U[oe],q[oe],ce):U[oe];R?(M.copy(w.normals[j]).multiplyScalar(A.x),S.copy(w.binormals[j]).multiplyScalar(A.y),I.copy(x[j]).add(M).add(S),se(I.x,I.y,I.z)):se(A.x,A.y,h/u*j)}for(let j=_-1;j>=0;j--){let oe=j/_,A=m*Math.cos(oe*Math.PI/2),Z=p*Math.sin(oe*Math.PI/2)+g;for(let b=0,v=ne.length;b<v;b++){let C=pe(ne[b],Y[b],Z);se(C.x,C.y,h+A)}for(let b=0,v=$.length;b<v;b++){let C=$[b];Se=_e[b];for(let H=0,B=C.length;H<B;H++){let W=pe(C[H],Se[H],Z);R?se(W.x,W.y+x[u-1].y,x[u-1].x+A):se(W.x,W.y,h+A)}}}function F(j,oe){let A=j.length;for(;--A>=0;){let Z=A,b=A-1;b<0&&(b=j.length-1);for(let v=0,C=u+2*_;v<C;v++){let H=ie*v,B=ie*(v+1);fe(oe+Z+H,oe+b+H,oe+b+B,oe+Z+B)}}}function se(j,oe,A){c.push(j),c.push(oe),c.push(A)}function te(j,oe,A){xe(j),xe(oe),xe(A);let Z=n.length/3,b=y.generateTopUV(i,n,Z-3,Z-2,Z-1);Oe(b[0]),Oe(b[1]),Oe(b[2])}function fe(j,oe,A,Z){xe(j),xe(oe),xe(Z),xe(oe),xe(A),xe(Z);let b=n.length/3,v=y.generateSideWallUV(i,n,b-6,b-3,b-2,b-1);Oe(v[0]),Oe(v[1]),Oe(v[3]),Oe(v[1]),Oe(v[2]),Oe(v[3])}function xe(j){n.push(c[3*j+0]),n.push(c[3*j+1]),n.push(c[3*j+2])}function Oe(j){a.push(j.x),a.push(j.y)}(function(){let j=n.length/3;if(d){let oe=0,A=ie*oe;for(let Z=0;Z<T;Z++){let b=Le[Z];te(b[2]+A,b[1]+A,b[0]+A)}oe=u+2*_,A=ie*oe;for(let Z=0;Z<T;Z++){let b=Le[Z];te(b[0]+A,b[1]+A,b[2]+A)}}else{for(let oe=0;oe<T;oe++){let A=Le[oe];te(A[2],A[1],A[0])}for(let oe=0;oe<T;oe++){let A=Le[oe];te(A[0]+ie*u,A[1]+ie*u,A[2]+ie*u)}}i.addGroup(j,n.length/3-j,0)})(),(function(){let j=n.length/3,oe=0;F(ne,oe),oe+=ne.length;for(let A=0,Z=$.length;A<Z;A++){let b=$[A];F(b,oe),oe+=b.length}i.addGroup(j,n.length/3-j,1)})()}this.setAttribute("position",new Ve(n,3)),this.setAttribute("uv",new Ve(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Mf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Vs[n.type]().fromJSON(n)),new r(i,e.options)}},bf={generateTopUV:function(r,e,t,i,n){let a=e[3*t],s=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*n],u=e[3*n+1];return[new ge(a,s),new ge(o,c),new ge(l,u)]},generateSideWallUV:function(r,e,t,i,n,a){let s=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],u=e[3*i+1],h=e[3*i+2],d=e[3*n],m=e[3*n+1],p=e[3*n+2],g=e[3*a],_=e[3*a+1],f=e[3*a+2];return Math.abs(o-u)<Math.abs(s-l)?[new ge(s,1-c),new ge(l,1-h),new ge(d,1-p),new ge(g,1-f)]:[new ge(o,1-c),new ge(u,1-h),new ge(m,1-p),new ge(_,1-f)]}};function Mf(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let a=r[i];t.shapes.push(a.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var js=class r extends an{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Xs=class r extends mt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Ze(n,0,2*Math.PI);let a=[],s=[],o=[],c=[],l=[],u=1/t,h=new L,d=new ge,m=new L,p=new L,g=new L,_=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:_=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,m.x=1*f,m.y=-_,m.z=0*f,g.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:g.normalize(),c.push(g.x,g.y,g.z);break;default:_=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,m.x=1*f,m.y=-_,m.z=0*f,p.copy(m),m.x+=g.x,m.y+=g.y,m.z+=g.z,m.normalize(),c.push(m.x,m.y,m.z),g.copy(p)}for(let y=0;y<=t;y++){let x=i+y*u*n,w=Math.sin(x),S=Math.cos(x);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*w,h.y=e[M].y,h.z=e[M].x*S,s.push(h.x,h.y,h.z),d.x=y/t,d.y=M/(e.length-1),o.push(d.x,d.y);let I=c[3*M+0]*w,R=c[3*M+1],O=c[3*M+0]*S;l.push(I,R,O)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let w=x+y*e.length,S=w,M=w+e.length,I=w+e.length+1,R=w+1;a.push(S,M,R),a.push(I,R,M)}this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(o,2)),this.setAttribute("normal",new Ve(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},qs=class r extends an{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},dr=class r extends mt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,u=c+1,h=e/o,d=t/c,m=[],p=[],g=[],_=[];for(let f=0;f<u;f++){let y=f*d-s;for(let x=0;x<l;x++){let w=x*h-a;p.push(w,-y,0),g.push(0,0,1),_.push(x/o),_.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<o;y++){let x=y+l*f,w=y+l*(f+1),S=y+1+l*(f+1),M=y+1+l*f;m.push(x,w,M),m.push(w,S,M)}this.setIndex(m),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(g,3)),this.setAttribute("uv",new Ve(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ys=class r extends mt{constructor(e=.5,t=1,i=32,n=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],c=[],l=[],u=[],h=e,d=(t-e)/(n=Math.max(1,n)),m=new L,p=new ge;for(let g=0;g<=n;g++){for(let _=0;_<=i;_++){let f=a+_/i*s;m.x=h*Math.cos(f),m.y=h*Math.sin(f),c.push(m.x,m.y,m.z),l.push(0,0,1),p.x=(m.x/t+1)/2,p.y=(m.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let g=0;g<n;g++){let _=g*(i+1);for(let f=0;f<i;f++){let y=f+_,x=y,w=y+i+1,S=y+i+2,M=y+1;o.push(x,w,M),o.push(w,S,M)}}this.setIndex(o),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},$s=class r extends mt{constructor(e=new ya([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],a=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;function l(u){let h=n.length/3,d=u.extractPoints(t),m=d.shape,p=d.holes;xi.isClockWise(m)===!1&&(m=m.reverse());for(let _=0,f=p.length;_<f;_++){let y=p[_];xi.isClockWise(y)===!0&&(p[_]=y.reverse())}let g=xi.triangulateShape(m,p);for(let _=0,f=p.length;_<f;_++){let y=p[_];m=m.concat(y)}for(let _=0,f=m.length;_<f;_++){let y=m[_];n.push(y.x,y.y,0),a.push(0,0,1),s.push(y.x,y.y)}for(let _=0,f=g.length;_<f;_++){let y=g[_],x=y[0]+h,w=y[1]+h,S=y[2]+h;i.push(x,w,S),c+=3}}this.setIndex(i),this.setAttribute("position",new Ve(n,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Sf(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,a=e.shapes.length;n<a;n++){let s=t[e.shapes[n]];i.push(s)}return new r(i,e.curveSegments)}};function Sf(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,i=r.length;t<i;t++){let n=r[t];e.shapes.push(n.uuid)}else e.shapes.push(r.uuid);return e}var Ks=class r extends mt{constructor(e=1,t=32,i=16,n=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,u=[],h=new L,d=new L,m=[],p=[],g=[],_=[];for(let f=0;f<=i;f++){let y=[],x=f/i,w=s+x*o,S=e*Math.cos(w),M=Math.sqrt(e*e-S*S),I=0;f===0&&s===0?I=.5/t:f===i&&c===Math.PI&&(I=-.5/t);for(let R=0;R<=t;R++){let O=R/t,U=n+O*a;h.x=-M*Math.cos(U),h.y=S,h.z=M*Math.sin(U),p.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),_.push(O+I,1-x),y.push(l++)}u.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){let x=u[f][y+1],w=u[f][y],S=u[f+1][y],M=u[f+1][y+1];(f!==0||s>0)&&m.push(x,w,M),(f!==i-1||c<Math.PI)&&m.push(w,S,M)}this.setIndex(m),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(g,3)),this.setAttribute("uv",new Ve(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Js=class r extends an{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Zs=class r extends mt{constructor(e=1,t=.4,i=12,n=48,a=2*Math.PI,s=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:a,thetaStart:s,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],u=[],h=[],d=new L,m=new L,p=new L;for(let g=0;g<=i;g++){let _=s+g/i*o;for(let f=0;f<=n;f++){let y=f/n*a;m.x=(e+t*Math.cos(_))*Math.cos(y),m.y=(e+t*Math.cos(_))*Math.sin(y),m.z=t*Math.sin(_),l.push(m.x,m.y,m.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(m,d).normalize(),u.push(p.x,p.y,p.z),h.push(f/n),h.push(g/i)}}for(let g=1;g<=i;g++)for(let _=1;_<=n;_++){let f=(n+1)*g+_-1,y=(n+1)*(g-1)+_-1,x=(n+1)*(g-1)+_,w=(n+1)*g+_;c.push(f,y,w),c.push(y,x,w)}this.setIndex(c),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Qs=class r extends mt{constructor(e=1,t=.4,i=64,n=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:a,q:s},i=Math.floor(i),n=Math.floor(n);let o=[],c=[],l=[],u=[],h=new L,d=new L,m=new L,p=new L,g=new L,_=new L,f=new L;for(let x=0;x<=i;++x){let w=x/i*a*Math.PI*2;y(w,a,s,e,m),y(w+.01,a,s,e,p),_.subVectors(p,m),f.addVectors(p,m),g.crossVectors(_,f),f.crossVectors(g,_),g.normalize(),f.normalize();for(let S=0;S<=n;++S){let M=S/n*Math.PI*2,I=-t*Math.cos(M),R=t*Math.sin(M);h.x=m.x+(I*f.x+R*g.x),h.y=m.y+(I*f.y+R*g.y),h.z=m.z+(I*f.z+R*g.z),c.push(h.x,h.y,h.z),d.subVectors(h,m).normalize(),l.push(d.x,d.y,d.z),u.push(x/i),u.push(S/n)}}for(let x=1;x<=i;x++)for(let w=1;w<=n;w++){let S=(n+1)*(x-1)+(w-1),M=(n+1)*x+(w-1),I=(n+1)*x+w,R=(n+1)*(x-1)+w;o.push(S,M,R),o.push(M,I,R)}function y(x,w,S,M,I){let R=Math.cos(x),O=Math.sin(x),U=S/w*x,$=Math.cos(U);I.x=M*(2+$)*.5*R,I.y=M*(2+$)*O*.5,I.z=M*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},eo=class r extends mt{constructor(e=new ga(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,n=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new L,c=new L,l=new ge,u=new L,h=[],d=[],m=[],p=[];function g(_){u=e.getPointAt(_/t,u);let f=s.normals[_],y=s.binormals[_];for(let x=0;x<=n;x++){let w=x/n*Math.PI*2,S=Math.sin(w),M=-Math.cos(w);c.x=M*f.x+S*y.x,c.y=M*f.y+S*y.y,c.z=M*f.z+S*y.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+i*c.x,o.y=u.y+i*c.y,o.z=u.z+i*c.z,h.push(o.x,o.y,o.z)}}(function(){for(let _=0;_<t;_++)g(_);g(a===!1?t:0),(function(){for(let _=0;_<=t;_++)for(let f=0;f<=n;f++)l.x=_/t,l.y=f/n,m.push(l.x,l.y)})(),(function(){for(let _=1;_<=t;_++)for(let f=1;f<=n;f++){let y=(n+1)*(_-1)+(f-1),x=(n+1)*_+(f-1),w=(n+1)*_+f,S=(n+1)*(_-1)+f;p.push(y,x,S),p.push(x,w,S)}})()})(),this.setIndex(p),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Vs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},to=class extends mt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new L,a=new L;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){let h=c[l],d=h.start;for(let m=d,p=d+h.count;m<p;m+=3)for(let g=0;g<3;g++){let _=o.getX(m+g),f=o.getX(m+(g+1)%3);n.fromBufferAttribute(s,_),a.fromBufferAttribute(s,f),Bh(n,a,i)===!0&&(t.push(n.x,n.y,n.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let l=0;l<3;l++){let u=3*o+l,h=3*o+(l+1)%3;n.fromBufferAttribute(s,u),a.fromBufferAttribute(s,h),Bh(n,a,i)===!0&&(t.push(n.x,n.y,n.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ve(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Bh(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var _x=Object.freeze({__proto__:null,BoxGeometry:wn,CapsuleGeometry:Ns,CircleGeometry:Ds,ConeGeometry:Us,CylinderGeometry:da,DodecahedronGeometry:Os,EdgesGeometry:Fs,ExtrudeGeometry:Ws,IcosahedronGeometry:js,LatheGeometry:Xs,OctahedronGeometry:qs,PlaneGeometry:dr,PolyhedronGeometry:an,RingGeometry:Ys,ShapeGeometry:$s,SphereGeometry:Ks,TetrahedronGeometry:Js,TorusGeometry:Zs,TorusKnotGeometry:Qs,TubeGeometry:eo,WireframeGeometry:to});function Nn(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(kh(n))n.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(kh(n[0])){let a=[];for(let s=0,o=n.length;s<o;s++)a[s]=n[s].clone();e[t][i]=a}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Dt(r){let e={};for(let t=0;t<r.length;t++){let i=Nn(r[t]);for(let n in i)e[n]=i[n]}return e}function kh(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Tf(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function du(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var $d={clone:Nn,merge:Dt},Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nn(e.uniforms),this.uniformsGroups=Tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(n.value);break;case"v2":this.uniforms[i].value=new ge().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new lt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(n.value);break;case"m4":this.uniforms[i].value=new je().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},io=class extends Mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},no=class extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nl=class extends no{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ro=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ao=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nn(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function Jr(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Af(r){let e=r.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort(function(i,n){return r[i]-r[n]}),t}function Gh(r,e,t){let i=r.length,n=new r.constructor(i);for(let a=0,s=0;s!==i;++a){let o=t[a]*e;for(let c=0;c!==e;++c)n[s++]=r[o+c]}return n}function Cf(r,e,t,i){let n=1,a=r[0];for(;a!==void 0&&a[i]===void 0;)a=r[n++];if(a===void 0)return;let s=a[i];if(s!==void 0)if(Array.isArray(s))do s=a[i],s!==void 0&&(e.push(a.time),t.push(...s)),a=r[n++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[i],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=r[n++];while(a!==void 0);else do s=a[i],s!==void 0&&(e.push(a.time),t.push(s)),a=r[n++];while(a!==void 0)}var sn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],a=t[i-1];i:{e:{let s;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=n,n=t[++i],e<n)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(n=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,n)}return this.interpolate_(i,a,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,a=e*n;for(let s=0;s!==n;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},so=class extends sn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,i){let n=this.parameterPositions,a=e-2,s=e+1,o=n[a],c=n[s];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,o=2*t-i;break;case 2402:a=n.length-2,o=t+n[a]-n[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,c=2*i-t;break;case 2402:s=1,c=i+n[1]-n[0];break;default:s=e-1,c=t}let l=.5*(i-t),u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,p=(i-t)/(n-t),g=p*p,_=g*p,f=-d*_+2*d*g-d*p,y=(1+d)*_+(-1.5-2*d)*g+(-.5+d)*p+1,x=(-1-m)*_+(1.5+m)*g+.5*p,w=m*_-m*g;for(let S=0;S!==o;++S)a[S]=f*s[u+S]+y*s[l+S]+x*s[c+S]+w*s[h+S];return a}},oo=class extends sn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(n-t),h=1-u;for(let d=0;d!==o;++d)a[d]=s[l+d]*h+s[c+d]*u;return a}},lo=class extends sn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},co=class extends sn{interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(n-t),g=1-p;for(let _=0;_!==o;++_)a[_]=s[l+_]*g+s[c+_]*p;return a}let d=2*o,m=e-1;for(let p=0;p!==o;++p){let g=s[l+p],_=s[c+p],f=m*d+2*p,y=h[f],x=h[f+1],w=e*d+2*p,S=u[w],M=u[w+1],I=Pf(i,t,y,S,n);a[p]=Kd(I,g,x,M,_)}return a}};function Kd(r,e,t,i,n){let a=1-r;return a*a*a*e+3*a*a*r*t+3*a*r*r*i+r*r*r*n}function Rf(r,e,t,i,n){let a=1-r;return 3*a*a*(t-e)+6*a*r*(i-t)+3*r*r*(n-i)}function Pf(r,e,t,i,n){let a=(r-e)/(n-e);for(let s=0;s<8;s++){let o=Kd(a,e,t,i,n)-r;if(Math.abs(o)<1e-10)break;let c=Rf(a,e,t,i,n);if(Math.abs(c)<1e-10)break;a=Math.max(0,Math.min(1,a-o/c))}return a}var zt=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nn(t,this.TimeBufferType),this.values=nn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:nn(e.times,Array),values:nn(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Jr(e.settings)&&(i.settings={inTangents:nn(e.settings.inTangents,Array),outTangents:nn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new co(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return Be("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Jr(this.settings)&&(Vh(this.settings.inTangents,e),Vh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Jr(this.settings)&&(Hh(this.settings.inTangents,e),Hh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,a=0,s=n-1;for(;a!==n&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==n){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,a=i.length;a===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){We("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){We("KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(n!==void 0&&hm(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){We("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===2302,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(n)c=!0;else{let u=o*i,h=u-i,d=u+i;for(let m=0;m!==i;++m){let p=t[u+m];if(p!==t[h+m]||p!==t[d+m]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let u=o*i,h=s*i;for(let d=0;d!==i;++d)t[h+d]=t[u+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,Jr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Vh(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function Hh(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}zt.prototype.ValueTypeName="",zt.prototype.TimeBufferType=Float32Array,zt.prototype.ValueBufferType=Float32Array,zt.prototype.DefaultInterpolation=2301;var zi=class extends zt{constructor(e,t,i){super(e,t,i)}};zi.prototype.ValueTypeName="bool",zi.prototype.ValueBufferType=Array,zi.prototype.DefaultInterpolation=2300,zi.prototype.InterpolantFactoryMethodLinear=void 0,zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends zt{constructor(e,t,i,n){super(e,t,i,n)}};Sa.prototype.ValueTypeName="color";var pr=class extends zt{constructor(e,t,i,n){super(e,t,i,n)}};pr.prototype.ValueTypeName="number";var uo=class extends sn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let u=l+o;l!==u;l+=4)ei.slerpFlat(a,0,s,l-o,s,l,c);return a}},mr=class extends zt{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}};mr.prototype.ValueTypeName="quaternion",mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends zt{constructor(e,t,i){super(e,t,i)}};Bi.prototype.ValueTypeName="string",Bi.prototype.ValueBufferType=Array,Bi.prototype.DefaultInterpolation=2300,Bi.prototype.InterpolantFactoryMethodLinear=void 0,Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends zt{constructor(e,t,i,n){super(e,t,i,n)}};Ta.prototype.ValueTypeName="vector";var Dl=class{constructor(e="",t=-1,i=[],n=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let s=0,o=i.length;s!==o;++s)t.push(Lf(i[s]).scale(n));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=i.length;a!==s;++a)t.push(zt.toJSON(i[a]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let a=t.length,s=[];for(let o=0;o<a;o++){let c=[],l=[];c.push((o+a-1)%a,o,(o+1)%a),l.push(0,1,0);let u=Af(c);c=Gh(c,1,u),l=Gh(l,1,u),n||c[0]!==0||(c.push(a),l.push(l[0])),s.push(new pr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,s)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(a);if(u&&u.length>1){let h=u[1],d=n[h];d||(n[h]=d=[]),d.push(l)}}let s=[];for(let o in n)s.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return s}resetDuration(){let e=0;for(let t=0,i=this.tracks.length;t!==i;++t){let n=this.tracks[t];e=Math.max(e,n.times[n.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function If(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return pr;case"vector":case"vector2":case"vector3":case"vector4":return Ta;case"color":return Sa;case"quaternion":return mr;case"bool":case"boolean":return zi;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Lf(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=If(r.type);if(r.times===void 0){let i=[],n=[];Cf(r.keys,i,n,"value"),r.times=i,r.values=n}let t;return t=e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation),Jr(r.settings)&&(t.settings={inTangents:nn(r.settings.inTangents,Float32Array),outTangents:nn(r.settings.outTangents,Float32Array)}),t}var bi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Wh(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Wh(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Wh(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ho=class{constructor(e,t,i){let n=this,a,s=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){c++,s===!1&&n.onStart!==void 0&&n.onStart(u,o,c),s=!0},this.itemEnd=function(u){o++,n.onProgress!==void 0&&n.onProgress(u,o,c),o===c&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let m=l[h],p=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jd=new ho,on=class{constructor(e){this.manager=e!==void 0?e:Jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,a){i.load(e,n,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};on.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi={},Ul=class extends Error{constructor(e,t){super(e),this.response=t}},Ol=class extends on{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=bi.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(Fi[e]!==void 0)return void Fi[e].push({onLoad:t,onProgress:i,onError:n});Fi[e]=[],Fi[e].push({onLoad:t,onProgress:i,onError:n});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(s).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Fi[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=d?parseInt(d):0,p=m!==0,g=0,_=new ReadableStream({start(f){(function y(){h.read().then(({done:x,value:w})=>{if(x)f.close();else{g+=w.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:m});for(let M=0,I=u.length;M<I;M++){let R=u[M];R.onProgress&&R.onProgress(S)}f.enqueue(w),y()}},x=>{f.error(x)})})()}});return new Response(_)}throw new Ul(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{bi.add(`file:${e}`,l);let u=Fi[e];delete Fi[e];for(let h=0,d=u.length;h<d;h++){let m=u[h];m.onLoad&&m.onLoad(l)}}).catch(l=>{let u=Fi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Fi[e];for(let h=0,d=u.length;h<d;h++){let m=u[h];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var tr=new WeakMap,po=class extends on{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=bi.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let h=tr.get(s);h===void 0&&(h=[],tr.set(s,h)),h.push({onLoad:t,onError:n})}return s}let o=rr("img");function c(){u(),t&&t(this);let h=tr.get(this)||[];for(let d=0;d<h.length;d++){let m=h[d];m.onLoad&&m.onLoad(this)}tr.delete(this),a.manager.itemEnd(e)}function l(h){u(),n&&n(h),bi.remove(`image:${e}`);let d=tr.get(this)||[];for(let m=0;m<d.length;m++){let p=d[m];p.onError&&p.onError(h)}tr.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bi.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Fl=class extends on{constructor(e){super(e)}load(e,t,i,n){let a=new Nt,s=new po(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,n),a}},Cn=class extends xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zl=class extends Cn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_l=new je,jh=new L,Xh=new L,fr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(jh),Xh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){_l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(_l,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=n?n.z/a.x:1,o=n?n.w/a.y:1,c=n?n.x/a.x:0,l=n?n.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(_l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xs=new L,bs=new ei,vi=new L,gr=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xs,bs,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xs,bs,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(xs,bs,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xs,bs,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},tn=new L,qh=new ge,Yh=new ge,Ft=class extends gr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*En*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ir*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*En*Math.atan(Math.tan(.5*ir*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tn.x,tn.y).multiplyScalar(-e/tn.z),tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tn.x,tn.y).multiplyScalar(-e/tn.z)}getViewSize(e,t){return this.getViewBounds(e,qh,Yh),t.subVectors(Yh,qh)}setViewOffset(e,t,i,n,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ir*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*n/c,t-=s.offsetY*i/l,n*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bl=class extends fr{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=2*En*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;i===t.fov&&n===t.aspect&&a===t.far||(t.fov=i,t.aspect=n,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},kl=class extends Cn{constructor(e,t,i=0,n=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=i,this.angle=n,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Bl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Gl=class extends fr{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0}},Vl=class extends Cn{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Gl}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ea=class extends gr{constructor(e=-1,t=1,i=1,n=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,a=i-e,s=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hl=class extends fr{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wl=class extends Cn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Hl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var jl=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var vl=new WeakMap,Xl=class extends on{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=bi.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(l=>{vl.has(s)===!0?(n&&n(vl.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(l),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(l){return bi.add(`image-bitmap:${e}`,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){n&&n(l),vl.set(c,l),bi.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});bi.add(`image-bitmap:${e}`,c),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vx=new je,yx=new je,xx=new je;var _r=class extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ft(-90,1,e,t);n.layers=this.layers,this.add(n);let a=new Ft(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new Ft(-90,1,e,t);s.layers=this.layers,this.add(s);let o=new Ft(-90,1,e,t);o.layers=this.layers,this.add(o);let c=new Ft(-90,1,e,t);c.layers=this.layers,this.add(c);let l=new Ft(-90,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;_=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(i,0,n),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,n),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,n),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,n),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,n),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,m),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},mo=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bx=new L,Mx=new ei,Sx=new L,Tx=new L,Ex=new L;var wx=new L,Ax=new ei,Cx=new L,Rx=new L;var Nf=new RegExp("[\\[\\]\\.:\\/]","g"),pu="[^\\[\\]\\.:\\/]",Df="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",Uf=/((?:WC+[\/:])*)/.source.replace("WC",pu),Of=/(WCOD+)?/.source.replace("WCOD",Df),Ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),zf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),Bf=new RegExp("^"+Uf+Of+Ff+zf+"$"),kf=["material","materials","bones","map"],ql=class{constructor(e,t,i){let n=i||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=i.length;n!==a;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},pt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nf,"")}static parseTrackName(e){let t=Bf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=i.nodeName.substring(n+1);kf.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,a=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Be("PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void We("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void We("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void We("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[n];if(s===void 0)return void We("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+n+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=ql,pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray],pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Px=new Float32Array(1);var $h=new je,Yl=class{constructor(e,t,i=0,n=1/0){this.ray=new rn(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $h.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($h),this}intersectObject(e,t=!0,i=[]){return $l(e,this,i,t),i.sort(Kh),i}intersectObjects(e,t=!0,i=[]){for(let n=0,a=e.length;n<a;n++)$l(e[n],this,i,t);return i.sort(Kh),i}};function Kh(r,e){return r.distance-e.distance}function $l(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let a=r.children;for(let s=0,o=a.length;s<o;s++)$l(a[s],e,t,!0)}}var Kl=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var yu=class yu{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=n,this}};yu.prototype.isMatrix2=!0;var Jl=yu,Ix=new ge;var Lx=new L,Nx=new L,Dx=new L,Ux=new L,Ox=new L,Fx=new L,zx=new L;var Bx=new L;var kx=new L,Gx=new je,Vx=new je;var Hx=new L,Wx=new qe,jx=new qe;var Xx=new L,qx=new L,Yx=new L;var $x=new L,Kx=new gr;var Jx=new jt;var Zx=new L;var Zl=class extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function mu(r,e,t,i){let n=Gf(i);switch(t){case 1021:return r*e;case 1028:case 1029:return r*e/n.components*n.byteLength;case 1030:case 1031:return r*e*2/n.components*n.byteLength;case 1022:return r*e*3/n.components*n.byteLength;case 1023:case 1033:return r*e*4/n.components*n.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gf(r){switch(r){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yp(){let r=null,e=!1,t=null,i=null;function n(a,s){i=r.requestAnimationFrame(n),t(a,s)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function Hf(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(a,s){let o=a.array,c=a.usage,l=o.byteLength,u=r.createBuffer(),h;if(r.bindBuffer(s,u),r.bufferData(s,o,c),a.onUploadCallback(),o instanceof Float32Array)h=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)h=r.HALF_FLOAT;else if(o instanceof Uint16Array)h=a.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)h=r.SHORT;else if(o instanceof Uint32Array)h=r.UNSIGNED_INT;else if(o instanceof Int32Array)h=r.INT;else if(o instanceof Int8Array)h=r.BYTE;else if(o instanceof Uint8Array)h=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);h=r.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:l}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let c=s.array,l=s.updateRanges;if(r.bindBuffer(o,a),l.length===0)r.bufferSubData(o,0,c);else{l.sort((h,d)=>h.start-d.start);let u=0;for(let h=1;h<l.length;h++){let d=l[u],m=l[h];m.start<=d.start+d.count+1?d.count=Math.max(d.count,m.start+m.count-d.start):(++u,l[u]=m)}l.length=u+1;for(let h=0,d=l.length;h<d;h++){let m=l[h];r.bufferSubData(o,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}s.clearUpdateRanges()}s.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jf=`#ifdef USE_ALPHAHASH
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
#endif`,Xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kf=`#ifdef USE_AOMAP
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
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ng=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pg=`#define PI 3.141592653589793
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
} // validated`,mg=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pg=`#ifdef USE_GRADIENTMAP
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
}`,Ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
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
#endif`,Gg=`uniform sampler2D dfgLUT;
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
}`,Vg=`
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qg=`#if defined( USE_POINTS_UV )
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
#endif`,__=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b_=`#ifdef DITHERING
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
#endif`,C_=`float getShadowMask() {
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
}`,R_=`#ifdef USE_SKINNING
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
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,N_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W_=`uniform sampler2D t2D;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform float backgroundBlurriness;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`#include <common>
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
}`,K_=`#if DEPTH_PACKING == 3200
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
}`,J_=`#define DISTANCE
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
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,h0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,f0=`#define TOON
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
}`,g0=`#define TOON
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
}`,_0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,b0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Wf,alphahash_pars_fragment:jf,alphamap_fragment:Xf,alphamap_pars_fragment:qf,alphatest_fragment:Yf,alphatest_pars_fragment:$f,aomap_fragment:Kf,aomap_pars_fragment:Jf,batching_pars_vertex:Zf,batching_vertex:Qf,begin_vertex:eg,beginnormal_vertex:tg,bsdfs:ig,iridescence_fragment:ng,bumpmap_pars_fragment:rg,clipping_planes_fragment:ag,clipping_planes_pars_fragment:sg,clipping_planes_pars_vertex:og,clipping_planes_vertex:lg,color_fragment:cg,color_pars_fragment:ug,color_pars_vertex:hg,color_vertex:dg,common:pg,defaultnormal_vertex:mg,displacementmap_pars_vertex:fg,displacementmap_vertex:gg,emissivemap_fragment:_g,emissivemap_pars_fragment:vg,colorspace_fragment:yg,colorspace_pars_fragment:xg,envmap_fragment:bg,envmap_common_pars_fragment:Mg,envmap_pars_fragment:Sg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Ug,envmap_vertex:Eg,fog_vertex:wg,fog_pars_vertex:Ag,fog_fragment:Cg,fog_pars_fragment:Rg,gradientmap_pars_fragment:Pg,lightmap_pars_fragment:Ig,lights_lambert_fragment:Lg,lights_lambert_pars_fragment:Ng,lights_pars_begin:Dg,lights_toon_fragment:Og,lights_toon_pars_fragment:Fg,lights_phong_fragment:zg,lights_phong_pars_fragment:Bg,lights_physical_fragment:kg,lights_physical_pars_fragment:Gg,lights_fragment_begin:Vg,lights_fragment_maps:Hg,lights_fragment_end:Wg,lightprobes_pars_fragment:jg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:qg,logdepthbuf_pars_vertex:Yg,logdepthbuf_vertex:$g,map_fragment:Kg,map_pars_fragment:Jg,map_particle_fragment:Zg,map_particle_pars_fragment:Qg,metalnessmap_fragment:e_,metalnessmap_pars_fragment:t_,morphinstance_vertex:i_,morphcolor_vertex:n_,morphnormal_vertex:r_,morphtarget_pars_vertex:a_,morphtarget_vertex:s_,normal_fragment_begin:o_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:u_,normal_vertex:h_,normalmap_pars_fragment:d_,clearcoat_normal_fragment_begin:p_,clearcoat_normal_fragment_maps:m_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:g_,opaque_fragment:__,packing:v_,premultiplied_alpha_fragment:y_,project_vertex:x_,dithering_fragment:b_,dithering_pars_fragment:M_,roughnessmap_fragment:S_,roughnessmap_pars_fragment:T_,shadowmap_pars_fragment:E_,shadowmap_pars_vertex:w_,shadowmap_vertex:A_,shadowmask_pars_fragment:C_,skinbase_vertex:R_,skinning_pars_vertex:P_,skinning_vertex:I_,skinnormal_vertex:L_,specularmap_fragment:N_,specularmap_pars_fragment:D_,tonemapping_fragment:U_,tonemapping_pars_fragment:O_,transmission_fragment:F_,transmission_pars_fragment:z_,uv_pars_fragment:B_,uv_pars_vertex:k_,uv_vertex:G_,worldpos_vertex:V_,background_vert:H_,background_frag:W_,backgroundCube_vert:j_,backgroundCube_frag:X_,cube_vert:q_,cube_frag:Y_,depth_vert:$_,depth_frag:K_,distance_vert:J_,distance_frag:Z_,equirect_vert:Q_,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:i0,meshbasic_vert:n0,meshbasic_frag:r0,meshlambert_vert:a0,meshlambert_frag:s0,meshmatcap_vert:o0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:u0,meshphong_vert:h0,meshphong_frag:d0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:f0,meshtoon_frag:g0,points_vert:_0,points_frag:v0,shadow_vert:y0,shadow_frag:x0,sprite_vert:b0,sprite_frag:M0},Re={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Ai={basic:{uniforms:Dt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Dt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Dt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Dt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Dt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new qe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Dt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Dt([Re.points,Re.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Dt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Dt([Re.common,Re.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Dt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Dt([Re.sprite,Re.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Dt([Re.common,Re.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Dt([Re.lights,Re.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ai.physical={uniforms:Dt([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Ro={r:0,b:0,g:0},S0=new je,xp=new Ye;function T0(r,e,t,i,n,a){let s=new qe(0),o,c,l=n===!0?0:1,u=null,h=0,d=null;function m(g){let _=g.isScene===!0?g.background:null;if(_&&_.isTexture){let f=g.backgroundBlurriness>0;_=e.get(_,f)}return _}function p(g,_){g.getRGB(Ro,du(r)),t.buffers.color.setClear(Ro.r,Ro.g,Ro.b,_,a)}return{getClearColor:function(){return s},setClearColor:function(g,_=1){s.set(g),l=_,p(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,p(s,l)},render:function(g){let _=!1,f=m(g);f===null?p(s,l):f&&f.isColor&&(p(f,1),_=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(g,_){let f=m(_);f&&f.isCubeTexture?(c===void 0&&(c=new Bt(new wn(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Nn(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,x,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(_.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xp),c.material.toneMapped=nt.getTransfer(f.colorSpace)!==ct,u===f&&h===f.version&&d===r.toneMapping||(c.material.needsUpdate=!0,u=f,h=f.version,d=r.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new Bt(new dr(2,2),new Mi({name:"BackgroundMaterial",uniforms:Nn(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,o.material.toneMapped=nt.getTransfer(f.colorSpace)!==ct,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),u===f&&h===f.version&&d===r.toneMapping||(o.material.needsUpdate=!0,u=f,h=f.version,d=r.toneMapping),o.layers.enableAll(),g.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function E0(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=l(null),a=n,s=!1;function o(f){return r.bindVertexArray(f)}function c(f){return r.deleteVertexArray(f)}function l(f){let y=[],x=[],w=[];for(let S=0;S<t;S++)y[S]=0,x[S]=0,w[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:w,object:f,attributes:{},index:null}}function u(){let f=a.newAttributes;for(let y=0,x=f.length;y<x;y++)f[y]=0}function h(f){d(f,0)}function d(f,y){let x=a.newAttributes,w=a.enabledAttributes,S=a.attributeDivisors;x[f]=1,w[f]===0&&(r.enableVertexAttribArray(f),w[f]=1),S[f]!==y&&(r.vertexAttribDivisor(f,y),S[f]=y)}function m(){let f=a.newAttributes,y=a.enabledAttributes;for(let x=0,w=y.length;x<w;x++)y[x]!==f[x]&&(r.disableVertexAttribArray(x),y[x]=0)}function p(f,y,x,w,S,M,I){I===!0?r.vertexAttribIPointer(f,y,x,S,M):r.vertexAttribPointer(f,y,x,w,S,M)}function g(){_(),s=!0,a!==n&&(a=n,o(a.object))}function _(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(f,y,x,w,S){let M=!1,I=(function(R,O,U,$){let k=$.wireframe===!0,K=i[O.id];K===void 0&&(K={},i[O.id]=K);let ne=R.isInstancedMesh===!0?R.id:0,pe=K[ne];pe===void 0&&(pe={},K[ne]=pe);let ie=pe[U.id];ie===void 0&&(ie={},pe[U.id]=ie);let V=ie[k];return V===void 0&&(V=l(r.createVertexArray()),ie[k]=V),V})(f,w,x,y);a!==I&&(a=I,o(a.object)),M=(function(R,O,U,$){let k=a.attributes,K=O.attributes,ne=0,pe=U.getAttributes();for(let ie in pe)if(pe[ie].location>=0){let V=k[ie],Y=K[ie];if(Y===void 0&&(ie==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),ie==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),V===void 0||V.attribute!==Y||Y&&V.data!==Y.data)return!0;ne++}return a.attributesNum!==ne||a.index!==$})(f,w,x,S),M&&(function(R,O,U,$){let k={},K=O.attributes,ne=0,pe=U.getAttributes();for(let ie in pe)if(pe[ie].location>=0){let V=K[ie];V===void 0&&(ie==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),ie==="instanceColor"&&R.instanceColor&&(V=R.instanceColor));let Y={};Y.attribute=V,V&&V.data&&(Y.data=V.data),k[ie]=Y,ne++}a.attributes=k,a.attributesNum=ne,a.index=$})(f,w,x,S),S!==null&&e.update(S,r.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(R,O,U,$){u();let k=$.attributes,K=U.getAttributes(),ne=O.defaultAttributeValues;for(let pe in K){let ie=K[pe];if(ie.location>=0){let V=k[pe];if(V===void 0&&(pe==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),pe==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),V!==void 0){let Y=V.normalized,_e=V.itemSize,Se=e.get(V);if(Se===void 0)continue;let Le=Se.buffer,q=Se.type,T=Se.bytesPerElement,ce=q===r.INT||q===r.UNSIGNED_INT||V.gpuType===_c;if(V.isInterleavedBufferAttribute){let F=V.data,se=F.isInterleavedBuffer===!0?F.stride:F.itemSize,te=V.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let fe=0;fe<ie.locationSize;fe++)d(ie.location+fe,F.meshPerAttribute);R.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let fe=0;fe<ie.locationSize;fe++)h(ie.location+fe);r.bindBuffer(r.ARRAY_BUFFER,Le);for(let fe=0;fe<ie.locationSize;fe++)p(ie.location+fe,_e/ie.locationSize,q,Y,se*T,(te+_e/ie.locationSize*fe)*T,ce)}else{if(V.isInstancedBufferAttribute){for(let F=0;F<ie.locationSize;F++)d(ie.location+F,V.meshPerAttribute);R.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let F=0;F<ie.locationSize;F++)h(ie.location+F);r.bindBuffer(r.ARRAY_BUFFER,Le);for(let F=0;F<ie.locationSize;F++)p(ie.location+F,_e/ie.locationSize,q,Y,_e*T,_e/ie.locationSize*F*T,ce)}}else if(ne!==void 0){let Y=ne[pe];if(Y!==void 0)switch(Y.length){case 2:r.vertexAttrib2fv(ie.location,Y);break;case 3:r.vertexAttrib3fv(ie.location,Y);break;case 4:r.vertexAttrib4fv(ie.location,Y);break;default:r.vertexAttrib1fv(ie.location,Y)}}}}m()})(f,y,x,w),S!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:g,resetDefaultState:_,dispose:function(){g();for(let f in i){let y=i[f];for(let x in y){let w=y[x];for(let S in w){let M=w[S];for(let I in M)c(M[I].object),delete M[I];delete w[S]}}delete i[f]}},releaseStatesOfGeometry:function(f){if(i[f.id]===void 0)return;let y=i[f.id];for(let x in y){let w=y[x];for(let S in w){let M=w[S];for(let I in M)c(M[I].object),delete M[I];delete w[S]}}delete i[f.id]},releaseStatesOfObject:function(f){for(let y in i){let x=i[y],w=f.isInstancedMesh===!0?f.id:0,S=x[w];if(S!==void 0){for(let M in S){let I=S[M];for(let R in I)c(I[R].object),delete I[R];delete S[M]}delete x[w],Object.keys(x).length===0&&delete i[y]}}},releaseStatesOfProgram:function(f){for(let y in i){let x=i[y];for(let w in x){let S=x[w];if(S[f.id]===void 0)continue;let M=S[f.id];for(let I in M)c(M[I].object),delete M[I];delete S[f.id]}}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:m}}function w0(r,e,t){let i;this.setMode=function(n){i=n},this.render=function(n,a){r.drawArrays(i,n,a),t.update(a,i,1)},this.renderInstances=function(n,a,s){s!==0&&(r.drawArraysInstanced(i,n,a,s),t.update(a,i,s))},this.renderMultiDraw=function(n,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,n,0,a,0,s);let o=0;for(let c=0;c<s;c++)o+=a[c];t.update(o,i,1)}}function A0(r,e,t,i){let n;function a(u){if(u==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(Be("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=t.logarithmicDepthBuffer===!0&&c===!1;return t.reversedDepthBuffer===!0&&c===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&c===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:a,textureFormatReadable:function(u){return u===ji||i.convert(u)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let h=u===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==di&&u!==Wi&&!h&&i.convert(u)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:r.getParameter(r.MAX_SAMPLES),samples:r.getParameter(r.SAMPLES)}}function C0(r){let e=this,t=null,i=0,n=!1,a=!1,s=new ci,o=new Ye,c={value:null,needsUpdate:!1};function l(u,h,d,m){let p=u!==null?u.length:0,g=null;if(p!==0){if(g=c.value,m!==!0||g===null){let _=d+4*p,f=h.matrixWorldInverse;o.getNormalMatrix(f),(g===null||g.length<_)&&(g=new Float32Array(_));for(let y=0,x=d;y!==p;++y,x+=4)s.copy(u[y]).applyMatrix4(f,o),s.normal.toArray(g,x),g[x+3]=s.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,g}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||n;return n=h,i=u.length,d},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=l(u,h,0)},this.setState=function(u,h,d){let m=u.clippingPlanes,p=u.clipIntersection,g=u.clipShadows,_=r.get(u);if(!n||m===null||m.length===0||a&&!g)a?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let f=a?0:i,y=4*f,x=_.clippingState||null;c.value=x,x=l(m,h,y,d);for(let w=0;w!==y;++w)x[w]=t[w];_.clippingState=x,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=f}}}xp.set(-1,0,0,0,1,0,0,0,1);var Na=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new ca(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new wn(5,5,5),a=new Mi({name:"CubemapFromEquirect",uniforms:Nn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kt,blending:Rn});a.uniforms.tEquirect.value=t;let s=new Bt(n,a),o=t.minFilter;return t.minFilter===cn&&(t.minFilter=ti),new _r(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(a)}};var R0=new L,P0=new qe,Io=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _r(1,10,null),this._boxMesh=new Bt(new wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,a={}){let{size:s=256,position:o=R0}=a,c=this._renderer;this._setSize(s);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,p=c.autoClearStencil,g=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(e.background=c.getClearColor(P0));let _=new _r(i,n,u);return _.position.copy(o),_.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=p,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,lu(e))}_fromTexture(e,t){e.mapping===Ca||e.mapping===br?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Zd(e,!1,!1),i=Math.log2(e)-3;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,a=this._cubeCamera;n.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ca||e.mapping===br?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=I0(),this._integrationMaterial=L0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=i;s++){let o=r.lodToRoughness(s,i);if(s>i-3)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=N0());let i=this._blurMaterial,n=i.uniforms,a=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=a.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(a,0,i)}};function Zd(r,e,t){return new Na(r,{minFilter:cn,generateMipmaps:e,type:Ei,colorSpace:Ao,depthBuffer:t})}function Da(r,e,t){return new Mi({name:r,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:kt,blending:Rn,depthTest:!1,depthWrite:!1})}function I0(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function L0(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function N0(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Qd(){return Da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ep(){return Da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function D0(r){let e=new WeakMap,t=new WeakMap,i=null;function n(o,c){return c===_o?o.mapping=Ca:c===vo&&(o.mapping=br),o}function a(o){let c=o.target;c.removeEventListener("dispose",a);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}return{get:function(o,c=!1){return o==null?null:c?(function(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let u=l.mapping,h=u===_o||u===vo,d=u===Ca||u===br;if(h||d){let m=t.get(l),p=m!==void 0?m.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==p)return i===null&&(i=new Io(r)),m=h?i.fromEquirectangular(l,m):i.fromCubemap(l,m),m.texture.pmremVersion=l.pmremVersion,t.set(l,m),m.texture;if(m!==void 0)return m.texture;{let g=l.image;return h&&g&&g.height>0||d&&g&&(function(_){let f=0,y=6;for(let x=0;x<y;x++)_[x]!==void 0&&f++;return f===y})(g)?(i===null&&(i=new Io(r)),m=h?i.fromEquirectangular(l):i.fromCubemap(l),m.texture.pmremVersion=l.pmremVersion,t.set(l,m),l.addEventListener("dispose",s),m.texture):null}}}return l})(o):(function(l){if(l&&l.isTexture){let u=l.mapping;if(u===_o||u===vo){if(e.has(l))return n(e.get(l).texture,l.mapping);{let h=l.image;if(h&&h.height>0){let d=new Na(h.height);return d.fromEquirectangularTexture(r,l),e.set(l,d),l.addEventListener("dispose",a),n(d.texture,l.mapping)}return null}}}return l})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}}}function U0(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Tn("WebGLRenderer: "+i+" extension not supported."),n}}}function O0(r,e,t,i){let n={},a=new WeakMap,s=new FinalizationRegistry(u=>delete n[u]);function o(u){c(u.target)}function c(u){u.index!==null&&e.remove(u.index);for(let d in u.attributes)e.remove(u.attributes[d]);u.removeEventListener("dispose",o),delete n[u.id],s.unregister(u);let h=a.get(u);h&&(e.remove(h),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function l(u){let h=u.index,d=u.attributes.position,m=0;if(d===void 0)return;let p=h!==null?h.array.length:d.array.length/3-1,g=new(d.count>=65535?ra:na)(6*Math.ceil(p/3),1),_=g.array;if(h!==null){let y=h.array;m=h.version;for(let x=0,w=0;x<p;x+=3){let S=y[x+0],M=y[x+1],I=y[x+2];_[w++]=S,_[w++]=M,_[w++]=M,_[w++]=I,_[w++]=I,_[w++]=S}}else{m=d.version;for(let y=0,x=0;y<p;y+=3){let w=y+0,S=y+1,M=y+2;_[x++]=w,_[x++]=S,_[x++]=S,_[x++]=M,_[x++]=M,_[x++]=w}}g.version=m;let f=a.get(u);f&&e.remove(f),a.set(u,g)}return{get:function(u,h){return n[h.id]!==void 0||(h.addEventListener("dispose",o),n[h.id]=new WeakRef(h),s.register(h,h.id,h),t.memory.geometries++),h},update:function(u){let h=u.attributes;for(let d in h)e.update(h[d],r.ARRAY_BUFFER)},getWireframeAttribute:function(u){let h=a.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return a.get(u)},dispose:function(){for(let u in n){let h=n[u].deref();h!==void 0&&c(h)}}}}function F0(r,e,t){let i,n,a;this.setMode=function(s){i=s},this.setIndex=function(s){n=s.type,a=s.bytesPerElement},this.render=function(s,o){r.drawElements(i,o,n,s*a),t.update(o,i,1)},this.renderInstances=function(s,o,c){c!==0&&(r.drawElementsInstanced(i,o,n,s*a,c),t.update(o,i,c))},this.renderMultiDraw=function(s,o,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,o,0,n,s,0,c);let l=0;for(let u=0;u<c;u++)l+=o[u];t.update(l,i,1)}}function z0(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:We("WebGLInfo: Unknown draw mode:",i)}}}}function B0(r,e,t){let i=new WeakMap,n=new lt;return{update:function(a,s,o){let c=a.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=l!==void 0?l.length:0,h=i.get(s);if(h===void 0||h.count!==u){h!==void 0&&h.texture.dispose();let d=s.morphAttributes.position!==void 0,m=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],_=s.morphAttributes.normal||[],f=s.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),p===!0&&(y=3);let x=s.attributes.position.count*y,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*w*4*u),M=new ia(S,x,w,u);M.type=Wi,M.needsUpdate=!0;let I=4*y;for(let R=0;R<u;R++){let O=g[R],U=_[R],$=f[R],k=x*w*4*R;for(let K=0;K<O.count;K++){let ne=K*I;d===!0&&(n.fromBufferAttribute(O,K),S[k+ne+0]=n.x,S[k+ne+1]=n.y,S[k+ne+2]=n.z,S[k+ne+3]=0),m===!0&&(n.fromBufferAttribute(U,K),S[k+ne+4]=n.x,S[k+ne+5]=n.y,S[k+ne+6]=n.z,S[k+ne+7]=0),p===!0&&(n.fromBufferAttribute($,K),S[k+ne+8]=n.x,S[k+ne+9]=n.y,S[k+ne+10]=n.z,S[k+ne+11]=$.itemSize===4?n.w:1)}}h={count:u,texture:M,size:new ge(x,w)},i.set(s,h),s.addEventListener("dispose",function R(){M.dispose(),i.delete(s),s.removeEventListener("dispose",R)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let p=0;p<c.length;p++)d+=c[p];let m=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",m),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}}}function k0(r,e,t,i,n){let a=new WeakMap;function s(o){let c=o.target;c.removeEventListener("dispose",s),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:function(o){let c=n.render.frame,l=o.geometry,u=e.get(o,l);if(a.get(u)!==c&&(e.update(u),a.set(u,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),a.get(o)!==c&&(t.update(o.instanceMatrix,r.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,r.ARRAY_BUFFER),a.set(o,c))),o.isSkinnedMesh){let h=o.skeleton;a.get(h)!==c&&(h.update(),a.set(h,c))}return u},dispose:function(){a=new WeakMap}}}var G0={[uc]:"LINEAR_TONE_MAPPING",[hc]:"REINHARD_TONE_MAPPING",[dc]:"CINEON_TONE_MAPPING",[pc]:"ACES_FILMIC_TONE_MAPPING",[fc]:"AGX_TONE_MAPPING",[gc]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function V0(r,e,t,i,n,a){let s=new Wt(e,t,{type:r,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new mt;u.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let h=new io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(u,h),m=new Ea(-1,1,1,-1,0,1),p,g=null,_=null,f=!1,y=null,x=[],w=!1;this.setSize=function(S,M){s.setSize(S,M),o!==null&&o.setSize(S,M),c!==null&&c.setSize(S,M);for(let I=0;I<x.length;I++){let R=x[I];R.setSize&&R.setSize(S,M)}},this.setEffects=function(S){x=S,w=x.length>0&&x[0].isRenderPass===!0;let M=s.width,I=s.height;x.length>0&&o===null&&(o=new Wt(M,I,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),c=new Wt(M,I,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let R=n===!0&&x.some(O=>O.needsDepthTexture===!0);R!==(s.depthTexture!==null)&&(R===!0&&l===null&&(l=new Hi(M,I),a===!0&&(l.format=hn,l.type=Pn)),s.dispose(),s.depthTexture=R?l:null,s.resolveDepthBuffer=R,s.storeMultisampledDepthBuffer=R);for(let O=0;O<x.length;O++){let U=x[O];U.setSize&&U.setSize(M,I),R&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(S,M){if(f||S.toneMapping===Ti&&x.length===0)return!1;if(y=M,M!==null){let I=M.width,R=M.height;s.width===I&&s.height===R||this.setSize(I,R)}return w===!1&&S.setRenderTarget(s),p=S.toneMapping,S.toneMapping=Ti,!0},this.hasRenderPass=function(){return w},this.end=function(S,M){S.toneMapping=p,f=!0;let I=s,R=o;for(let O=0;O<x.length;O++){let U=x[O];U.enabled!==!1&&(U.render(S,R,I,M),U.needsSwap!==!1&&(I=R,R=R===o?c:o))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,h.defines={},nt.getTransfer(g)===ct&&(h.defines.SRGB_TRANSFER="");let O=G0[_];O&&(h.defines[O]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(y),S.render(d,m),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var bp=new Nt,Mp=new Hi(1,1),Sp=new ua(1),Tp=new ia,Ep=new Ts,wp=new ca,tp=[],ip=[],np=new Float32Array(16),rp=new Float32Array(9),ap=new Float32Array(4);function Tr(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,a=tp[n];if(a===void 0&&(a=new Float32Array(n),tp[n]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function At(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Ct(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Lo(r,e){let t=ip[e];t===void 0&&(t=new Int32Array(e),ip[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function H0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function W0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;r.uniform2fv(this.addr,e),Ct(t,e)}}function j0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;r.uniform3fv(this.addr,e),Ct(t,e)}}function X0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;r.uniform4fv(this.addr,e),Ct(t,e)}}function q0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,i))return;ap.set(i),r.uniformMatrix2fv(this.addr,!1,ap),Ct(t,i)}}function Y0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,i))return;rp.set(i),r.uniformMatrix3fv(this.addr,!1,rp),Ct(t,i)}}function $0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,i))return;np.set(i),r.uniformMatrix4fv(this.addr,!1,np),Ct(t,i)}}function K0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function J0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;r.uniform2iv(this.addr,e),Ct(t,e)}}function Z0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;r.uniform3iv(this.addr,e),Ct(t,e)}}function Q0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;r.uniform4iv(this.addr,e),Ct(t,e)}}function ev(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function tv(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;r.uniform2uiv(this.addr,e),Ct(t,e)}}function iv(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;r.uniform3uiv(this.addr,e),Ct(t,e)}}function nv(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;r.uniform4uiv(this.addr,e),Ct(t,e)}}function No(r){return r.version===0&&(r.compareFunction=ru,r.needsUpdate=!0),r}function rv(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),a;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),a=this.type===r.SAMPLER_2D_SHADOW?No(Mp):bp,t.setTexture2D(e||a,n)}function av(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Ep,n)}function sv(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),a;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),a=this.type===r.SAMPLER_CUBE_SHADOW?No(Sp):wp,t.setTextureCube(e||a,n)}function ov(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Tp,n)}function lv(r){switch(r){case 5126:return H0;case 35664:return W0;case 35665:return j0;case 35666:return X0;case 35674:return q0;case 35675:return Y0;case 35676:return $0;case 5124:case 35670:return K0;case 35667:case 35671:return J0;case 35668:case 35672:return Z0;case 35669:case 35673:return Q0;case 5125:return ev;case 36294:return tv;case 36295:return iv;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return ov}}function cv(r,e){r.uniform1fv(this.addr,e)}function uv(r,e){let t=Tr(e,this.size,2);r.uniform2fv(this.addr,t)}function hv(r,e){let t=Tr(e,this.size,3);r.uniform3fv(this.addr,t)}function dv(r,e){let t=Tr(e,this.size,4);r.uniform4fv(this.addr,t)}function pv(r,e){let t=Tr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function mv(r,e){let t=Tr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function fv(r,e){let t=Tr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function gv(r,e){r.uniform1iv(this.addr,e)}function _v(r,e){r.uniform2iv(this.addr,e)}function vv(r,e){r.uniform3iv(this.addr,e)}function yv(r,e){r.uniform4iv(this.addr,e)}function xv(r,e){r.uniform1uiv(this.addr,e)}function bv(r,e){r.uniform2uiv(this.addr,e)}function Mv(r,e){r.uniform3uiv(this.addr,e)}function Sv(r,e){r.uniform4uiv(this.addr,e)}function Tv(r,e,t){let i=this.cache,n=e.length,a=Lo(t,n),s;At(i,a)||(r.uniform1iv(this.addr,a),Ct(i,a)),s=this.type===r.SAMPLER_2D_SHADOW?No(Mp):bp;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||s,a[o])}function Ev(r,e,t){let i=this.cache,n=e.length,a=Lo(t,n);At(i,a)||(r.uniform1iv(this.addr,a),Ct(i,a));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||Ep,a[s])}function wv(r,e,t){let i=this.cache,n=e.length,a=Lo(t,n),s;At(i,a)||(r.uniform1iv(this.addr,a),Ct(i,a)),s=this.type===r.SAMPLER_CUBE_SHADOW?No(Sp):wp;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||s,a[o])}function Av(r,e,t){let i=this.cache,n=e.length,a=Lo(t,n);At(i,a)||(r.uniform1iv(this.addr,a),Ct(i,a));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||Tp,a[s])}function Cv(r){switch(r){case 5126:return cv;case 35664:return uv;case 35665:return hv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return fv;case 5124:case 35670:return gv;case 35667:case 35671:return _v;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return xv;case 36294:return bv;case 36295:return Mv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Av}}var Mu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lv(t.type)}},Su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cv(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let a=0,s=n.length;a!==s;++a){let o=n[a];o.setValue(e,t[o.id],i)}}},xu=/(\w+)(\])?(\[|\.)?/g;function sp(r,e){r.seq.push(e),r.map[e.id]=e}function Rv(r,e,t){let i=r.name,n=i.length;for(xu.lastIndex=0;;){let a=xu.exec(i),s=xu.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o|=0),l===void 0||l==="["&&s+2===n){sp(t,l===void 0?new Mu(o,r,e):new Su(o,r,e));break}{let u=t.map[o];u===void 0&&(u=new Tu(o),sp(t,u)),t=u}}}var Sr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s);Rv(o,e.getUniformLocation(t,o.name),this)}let n=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(s):a.push(s);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,i,n){let a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,a=e.length;n!==a;++n){let s=e[n];s.id in t&&i.push(s)}return i}};function op(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Pv=0;function Iv(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=n;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var lp=new Ye;function Lv(r){nt._getMatrix(lp,nt.workingColorSpace,r);let e=`mat3( ${lp.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(r)){case tu:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function cp(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+Iv(r.getShaderSource(e),s)}return n}function Nv(r,e){let t=Lv(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dv={[uc]:"Linear",[hc]:"Reinhard",[dc]:"Cineon",[pc]:"ACESFilmic",[fc]:"AgX",[gc]:"Neutral",[mc]:"Custom"};function Uv(r,e){let t=Dv[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Po=new L;function Ov(){return nt.getLuminanceCoefficients(Po),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Po.x.toFixed(4)}, ${Po.y.toFixed(4)}, ${Po.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function zv(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Bv(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let a=r.getActiveAttrib(e,n),s=a.name,o=1;a.type===r.FLOAT_MAT2&&(o=2),a.type===r.FLOAT_MAT3&&(o=3),a.type===r.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:r.getAttribLocation(e,s),locationSize:o}}return t}function La(r){return r!==""}function up(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(r){return r.replace(kv,Gv)}function Gv(r,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Eu(t)}var Vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dp(r){return r.replace(Vv,Hv)}function Hv(r,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function pp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Wv={[wa]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function jv(r){return Wv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xv={[br]:"ENVMAP_MODE_REFRACTION"};function qv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Xv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yv={[xd]:"ENVMAP_BLENDING_MULTIPLY",[bd]:"ENVMAP_BLENDING_MIX",[Md]:"ENVMAP_BLENDING_ADD"};function $v(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Yv[r.combine]||"ENVMAP_BLENDING_NONE"}function Kv(r,e,t,i){let n=r.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=jv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=qv(t),h=$v(t),d=Fv(t),m=zv(a),p=n.createProgram(),g,_,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(La).join(`
`),g.length>0&&(g+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(La).join(`
`),_.length>0&&(_+=`
`)):(g=[pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),_=[pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?it.tonemapping_pars_fragment:"",t.toneMapping!==Ti?Uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Nv("linearToOutputTexel",t.outputColorSpace),Ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),s=Eu(s),s=up(s,t),s=hp(s,t),o=Eu(o),o=up(o,t),o=hp(o,t),s=dp(s),o=dp(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["#define varying in",t.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=f+g+s,x=f+_+o,w=op(n,n.VERTEX_SHADER,y),S=op(n,n.FRAGMENT_SHADER,x);function M(U){if(r.debug.checkShaderErrors){let $=n.getProgramInfoLog(p)||"",k=n.getShaderInfoLog(w)||"",K=n.getShaderInfoLog(S)||"",ne=$.trim(),pe=k.trim(),ie=K.trim(),V=!0,Y=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,w,S);else{let _e=cp(n,w,"vertex"),Se=cp(n,S,"fragment");We("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+ne+`
`+_e+`
`+Se)}else ne!==""?Be("WebGLProgram: Program Info Log:",ne):pe!==""&&ie!==""||(Y=!1);Y&&(U.diagnostics={runnable:V,programLog:ne,vertexShader:{log:pe,prefix:g},fragmentShader:{log:ie,prefix:_}})}n.deleteShader(w),n.deleteShader(S),I=new Sr(n,p),R=Bv(n,p)}let I,R;n.attachShader(p,w),n.attachShader(p,S),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p),this.getUniforms=function(){return I===void 0&&M(this),I},this.getAttributes=function(){return R===void 0&&M(this),R};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=n.getProgramParameter(p,37297)),O},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=S,this}var Jv=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Au(e),t.set(e,i)),i}},Au=class{constructor(e){this.id=Jv++,this.code=e,this.usedTimes=0}};function Zv(r){return r===In||r===Eo||r===wo}function Qv(r,e,t,i,n,a){let s=new or,o=new wu,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return c.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,g,_,f,y,x){let w=f.fog,S=y.geometry,M=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?f.environment:null,I=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,R=e.get(p.envMap||M,I),O=d[p.type],U=i.precision;p.precision!==null&&(U=i.getMaxPrecision(p.precision),U!==p.precision&&Be("WebGLProgram.getParameters:",p.precision,"not supported, using",U,"instead."));let $=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,k=$!==void 0?$.length:0,K,ne,pe,ie,V=0;if(S.morphAttributes.position!==void 0&&(V=1),S.morphAttributes.normal!==void 0&&(V=2),S.morphAttributes.color!==void 0&&(V=3),O){let ft=Ai[O];K=ft.vertexShader,ne=ft.fragmentShader}else{K=p.vertexShader,ne=p.fragmentShader;let ft=o.getVertexShaderStage(p),vt=o.getFragmentShaderStage(p);o.update(p,ft,vt),pe=ft.id,ie=vt.id}let Y=r.getRenderTarget(),_e=r.state.buffers.depth.getReversed(),Se=y.isInstancedMesh===!0,Le=y.isBatchedMesh===!0,q=!!p.map,T=!!p.matcap,ce=!!R,F=ce&&R.isPMREMTexture===!0,se=!!p.aoMap,te=!!p.lightMap,fe=!!p.bumpMap&&p.wireframe===!1,xe=!!p.normalMap,Oe=!!p.displacementMap,j=!!p.emissiveMap,oe=!!p.metalnessMap,A=!!p.roughnessMap,Z=p.anisotropy>0,b=p.clearcoat>0,v=p.diffuseRoughness>0,C=p.dispersion>0,H=p.retroreflectivity>0,B=p.iridescence>0,W=p.sheen>0,ue=p.transmission>0,D=Z&&!!p.anisotropyMap,he=b&&!!p.clearcoatMap,be=b&&!!p.clearcoatNormalMap,Ae=b&&!!p.clearcoatRoughnessMap,de=v&&!!p.diffuseRoughnessMap,ke=B&&!!p.iridescenceMap,Pe=B&&!!p.iridescenceThicknessMap,Ie=W&&!!p.sheenColorMap,at=W&&!!p.sheenRoughnessMap,Ke=!!p.specularMap,we=!!p.specularColorMap,Ue=!!p.specularIntensityMap,$e=ue&&!!p.transmissionMap,rt=ue&&!!p.thicknessMap,ot=!!p.gradientMap,st=!!p.alphaMap,ut=p.alphaTest>0,Fe=!!p.alphaHash,tt=!!p.extensions,Je=Ti;p.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(Je=r.toneMapping));let Mt=F?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,St={shaderID:O,shaderType:p.type,shaderName:p.name,vertexShader:K,fragmentShader:ne,defines:p.defines,customVertexShaderID:pe,customFragmentShaderID:ie,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:U,batching:Le,batchingColor:Le&&y._colorsTexture!==null,instancing:Se,instancingColor:Se&&y.instanceColor!==null,instancingMorph:Se&&y.morphTexture!==null,outputColorSpace:Y===null?r.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:q,matcap:T,envMap:ce,envMapMode:ce&&R.mapping,envMapPMREM:F,envMapMaxLod:F?Mt.length-1:null,envMapSize:F?Mt[0].width:null,aoMap:se,lightMap:te,bumpMap:fe,normalMap:xe,displacementMap:Oe,emissiveMap:j,normalMapObjectSpace:xe&&p.normalMapType===Nd,normalMapTangentSpace:xe&&p.normalMapType===Qc,packedNormalMap:xe&&p.normalMapType===Qc&&Zv(p.normalMap.format),metalnessMap:oe,roughnessMap:A,anisotropy:Z,anisotropyMap:D,clearcoat:b,clearcoatMap:he,clearcoatNormalMap:be,clearcoatRoughnessMap:Ae,diffuseRoughness:v,diffuseRoughnessMap:de,dispersion:C,retroreflection:H,iridescence:B,iridescenceMap:ke,iridescenceThicknessMap:Pe,sheen:W,sheenColorMap:Ie,sheenRoughnessMap:at,specularMap:Ke,specularColorMap:we,specularIntensityMap:Ue,transmission:ue,transmissionMap:$e,thicknessMap:rt,gradientMap:ot,opaque:p.transparent===!1&&p.blending===Aa&&p.alphaToCoverage===!1,alphaMap:st,alphaTest:ut,alphaHash:Fe,combine:p.combine,mapUv:q&&m(p.map.channel),aoMapUv:se&&m(p.aoMap.channel),lightMapUv:te&&m(p.lightMap.channel),bumpMapUv:fe&&m(p.bumpMap.channel),normalMapUv:xe&&m(p.normalMap.channel),displacementMapUv:Oe&&m(p.displacementMap.channel),emissiveMapUv:j&&m(p.emissiveMap.channel),metalnessMapUv:oe&&m(p.metalnessMap.channel),roughnessMapUv:A&&m(p.roughnessMap.channel),anisotropyMapUv:D&&m(p.anisotropyMap.channel),clearcoatMapUv:he&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:be&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:ke&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:at&&m(p.sheenRoughnessMap.channel),specularMapUv:Ke&&m(p.specularMap.channel),specularColorMapUv:we&&m(p.specularColorMap.channel),specularIntensityMapUv:Ue&&m(p.specularIntensityMap.channel),transmissionMapUv:$e&&m(p.transmissionMap.channel),thicknessMapUv:rt&&m(p.thicknessMap.channel),alphaMapUv:st&&m(p.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(xe||Z),vertexNormals:!!S.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!S.attributes.uv&&(q||st),fog:!!w,useFog:p.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||S.attributes.normal===void 0&&xe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:V,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numLightProbeGrids:x.filter(ft=>ft.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:Je,decodeVideoTexture:q&&p.map.isVideoTexture===!0&&nt.getTransfer(p.map.colorSpace)===ct,decodeVideoTextureEmissive:j&&p.emissiveMap.isVideoTexture===!0&&nt.getTransfer(p.emissiveMap.colorSpace)===ct,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Si,flipSided:p.side===kt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:tt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&p.extensions.multiDraw===!0||Le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return St.vertexUv1s=c.has(1),St.vertexUv2s=c.has(2),St.vertexUv3s=c.has(3),c.clear(),St},getProgramCacheKey:function(p){let g=[];if(p.shaderID?g.push(p.shaderID):(g.push(p.customVertexShaderID),g.push(p.customFragmentShaderID)),p.defines!==void 0)for(let _ in p.defines)g.push(_),g.push(p.defines[_]);return p.isRawShaderMaterial===!1&&((function(_,f){_.push(f.precision),_.push(f.outputColorSpace),_.push(f.envMapMode),_.push(f.envMapPMREM),_.push(f.envMapMaxLod),_.push(f.envMapSize),_.push(f.mapUv),_.push(f.alphaMapUv),_.push(f.lightMapUv),_.push(f.aoMapUv),_.push(f.bumpMapUv),_.push(f.normalMapUv),_.push(f.displacementMapUv),_.push(f.emissiveMapUv),_.push(f.metalnessMapUv),_.push(f.roughnessMapUv),_.push(f.anisotropyMapUv),_.push(f.clearcoatMapUv),_.push(f.clearcoatNormalMapUv),_.push(f.clearcoatRoughnessMapUv),_.push(f.diffuseRoughnessMapUv),_.push(f.iridescenceMapUv),_.push(f.iridescenceThicknessMapUv),_.push(f.sheenColorMapUv),_.push(f.sheenRoughnessMapUv),_.push(f.specularMapUv),_.push(f.specularColorMapUv),_.push(f.specularIntensityMapUv),_.push(f.transmissionMapUv),_.push(f.thicknessMapUv),_.push(f.combine),_.push(f.fogExp2),_.push(f.sizeAttenuation),_.push(f.morphTargetsCount),_.push(f.numSunLights),_.push(f.numDirLights),_.push(f.numPointLights),_.push(f.numSpotLights),_.push(f.numSpotLightMaps),_.push(f.numHemiLights),_.push(f.numRectAreaLights),_.push(f.numSunLightShadows),_.push(f.numDirLightShadows),_.push(f.numPointLightShadows),_.push(f.numSpotLightShadows),_.push(f.numSpotLightShadowsWithMaps),_.push(f.numLightProbes),_.push(f.numLightProbeGrids),_.push(f.shadowMapType),_.push(f.toneMapping),_.push(f.numClippingPlanes),_.push(f.numClipIntersection),_.push(f.depthPacking)})(g,p),(function(_,f){s.disableAll(),f.instancing&&s.enable(0),f.instancingColor&&s.enable(1),f.instancingMorph&&s.enable(2),f.matcap&&s.enable(3),f.envMap&&s.enable(4),f.normalMapObjectSpace&&s.enable(5),f.normalMapTangentSpace&&s.enable(6),f.clearcoat&&s.enable(7),f.iridescence&&s.enable(8),f.alphaTest&&s.enable(9),f.vertexColors&&s.enable(10),f.vertexAlphas&&s.enable(11),f.vertexUv1s&&s.enable(12),f.vertexUv2s&&s.enable(13),f.vertexUv3s&&s.enable(14),f.vertexTangents&&s.enable(15),f.anisotropy&&s.enable(16),f.alphaHash&&s.enable(17),f.batching&&s.enable(18),f.dispersion&&s.enable(19),f.retroreflection&&s.enable(24),f.diffuseRoughness&&s.enable(25),f.batchingColor&&s.enable(20),f.gradientMap&&s.enable(21),f.packedNormalMap&&s.enable(22),f.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),f.fog&&s.enable(0),f.useFog&&s.enable(1),f.flatShading&&s.enable(2),f.logarithmicDepthBuffer&&s.enable(3),f.reversedDepthBuffer&&s.enable(4),f.skinning&&s.enable(5),f.morphTargets&&s.enable(6),f.morphNormals&&s.enable(7),f.morphColors&&s.enable(8),f.premultipliedAlpha&&s.enable(9),f.shadowMapEnabled&&s.enable(10),f.doubleSided&&s.enable(11),f.flipSided&&s.enable(12),f.useDepthPacking&&s.enable(13),f.dithering&&s.enable(14),f.transmission&&s.enable(15),f.sheen&&s.enable(16),f.opaque&&s.enable(17),f.pointsUvs&&s.enable(18),f.decodeVideoTexture&&s.enable(19),f.decodeVideoTextureEmissive&&s.enable(20),f.alphaToCoverage&&s.enable(21),f.numLightProbeGrids>0&&s.enable(22),f.hasPositionAttribute&&s.enable(23),_.push(s.mask)})(g,p),g.push(r.outputColorSpace)),g.push(p.customProgramCacheKey),g.join()},getUniforms:function(p){let g=d[p.type],_;if(g){let f=Ai[g];_=$d.clone(f.uniforms)}else _=p.uniforms;return _},acquireProgram:function(p,g){let _=u.get(g);return _!==void 0?++_.usedTimes:(_=new Kv(r,g,p,n),l.push(_),u.set(g,_)),_},releaseProgram:function(p){if(--p.usedTimes===0){let g=l.indexOf(p);l[g]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:l,dispose:function(){o.dispose()}}}function ey(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function ty(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function mp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function fp(){let r=[],e=0,t=[],i=[],n=[];function a(o){let c=0;return o.isInstancedMesh&&(c+=2),o.isSkinnedMesh&&(c+=1),c}function s(o,c,l,u,h,d){let m=r[e];return m===void 0?(m={id:o.id,object:o,geometry:c,material:l,materialVariant:a(o),groupOrder:u,renderOrder:o.renderOrder,z:h,group:d},r[e]=m):(m.id=o.id,m.object=o,m.geometry=c,m.material=l,m.materialVariant=a(o),m.groupOrder=u,m.renderOrder=o.renderOrder,m.z=h,m.group=d),e++,m}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(o,c,l,u,h,d,m){m.reversedDepth===!0&&(h=-h);let p=s(o,c,l,u,h,d);l.transmission>0?i.push(p):l.transparent===!0?n.push(p):t.push(p)},unshift:function(o,c,l,u,h,d){let m=s(o,c,l,u,h,d);l.transmission>0?i.unshift(m):l.transparent===!0?n.unshift(m):t.unshift(m)},finish:function(){for(let o=e,c=r.length;o<c;o++){let l=r[o];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(o,c){t.length>1&&t.sort(o||ty),i.length>1&&i.sort(c||mp),n.length>1&&n.sort(c||mp)}}}function iy(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new fp,r.set(e,[n])):t>=i.length?(n=new fp,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function ny(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new qe};break;case"SpotLight":t={position:new L,direction:new L,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new L,halfWidth:new L,halfHeight:new L}}return r[e.id]=t,t}}}function ry(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3}}return r[e.id]=t,t}}}var ay=0;function sy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function oy(r){let e=new ny,t=ry(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new L);let n=new L,a=new je,s=new je;return{setup:function(o){let c=0,l=0,u=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let h=0,d=0,m=0,p=0,g=0,_=0,f=0,y=0,x=0,w=0,S=0,M=0,I=0,R=0;o.sort(sy);for(let U=0,$=o.length;U<$;U++){let k=o[U],K=k.color,ne=k.intensity,pe=k.distance,ie=null;if(k.shadow&&k.shadow.map&&(ie=k.shadow.map.texture.format===In?k.shadow.map.texture:k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)c+=K.r*ne,l+=K.g*ne,u+=K.b*ne;else if(k.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(k.sh.coefficients[V],ne);R++}else if(k.isSunLight){let V=e.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Y=k.shadow,_e=t.get(k);_e.shadowIntensity=Y.intensity,_e.shadowBias=Y.bias,_e.shadowNormalBias=Y.normalBias,_e.shadowRadius=Y.radius,_e.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[d]=_e,i.sunShadowMap[d]=ie;let Se=Y.getViewportCount();for(let Le=0;Le<Se;Le++)i.sunShadowMatrix[m+Le]=Y.getMatrix(Le),i.sunShadowCascade[m+Le]=Y._cascadeData[Le];m+=Se,d++}i.sun[h]=V,h++}else if(k.isDirectionalLight){let V=e.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Y=k.shadow,_e=t.get(k);_e.shadowIntensity=Y.intensity,_e.shadowBias=Y.bias,_e.shadowNormalBias=Y.normalBias,_e.shadowRadius=Y.radius,_e.shadowMapSize=Y.mapSize,i.directionalShadow[p]=_e,i.directionalShadowMap[p]=ie,i.directionalShadowMatrix[p]=k.shadow.matrix,x++}i.directional[p]=V,p++}else if(k.isSpotLight){let V=e.get(k);V.position.setFromMatrixPosition(k.matrixWorld),V.color.copy(K).multiplyScalar(ne),V.distance=pe,V.coneCos=Math.cos(k.angle),V.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),V.decay=k.decay,i.spot[_]=V;let Y=k.shadow;if(k.map&&(i.spotLightMap[M]=k.map,M++,Y.updateMatrices(k),k.castShadow&&I++),i.spotLightMatrix[_]=Y.matrix,k.castShadow){let _e=t.get(k);_e.shadowIntensity=Y.intensity,_e.shadowBias=Y.bias,_e.shadowNormalBias=Y.normalBias,_e.shadowRadius=Y.radius,_e.shadowMapSize=Y.mapSize,i.spotShadow[_]=_e,i.spotShadowMap[_]=ie,S++}_++}else if(k.isRectAreaLight){let V=e.get(k);V.color.copy(K).multiplyScalar(ne),V.halfWidth.set(.5*k.width,0,0),V.halfHeight.set(0,.5*k.height,0),i.rectArea[f]=V,f++}else if(k.isPointLight){let V=e.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),V.distance=k.distance,V.decay=k.decay,k.castShadow){let Y=k.shadow,_e=t.get(k);_e.shadowIntensity=Y.intensity,_e.shadowBias=Y.bias,_e.shadowNormalBias=Y.normalBias,_e.shadowRadius=Y.radius,_e.shadowMapSize=Y.mapSize,_e.shadowCameraNear=Y.camera.near,_e.shadowCameraFar=Y.camera.far,i.pointShadow[g]=_e,i.pointShadowMap[g]=ie,i.pointShadowMatrix[g]=k.shadow.matrix,w++}i.point[g]=V,g++}else if(k.isHemisphereLight){let V=e.get(k);V.skyColor.copy(k.color).multiplyScalar(ne),V.groundColor.copy(k.groundColor).multiplyScalar(ne),i.hemi[y]=V,y++}}f>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=u;let O=i.hash;O.sunLength===h&&O.directionalLength===p&&O.pointLength===g&&O.spotLength===_&&O.rectAreaLength===f&&O.hemiLength===y&&O.numSunShadows===d&&O.numDirectionalShadows===x&&O.numPointShadows===w&&O.numSpotShadows===S&&O.numSpotMaps===M&&O.numLightProbes===R||(i.sun.length=h,i.directional.length=p,i.spot.length=_,i.rectArea.length=f,i.point.length=g,i.hemi.length=y,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.directionalShadowMatrix.length=x,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+M-I,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=R,O.sunLength=h,O.directionalLength=p,O.pointLength=g,O.spotLength=_,O.rectAreaLength=f,O.hemiLength=y,O.numSunShadows=d,O.numDirectionalShadows=x,O.numPointShadows=w,O.numSpotShadows=S,O.numSpotMaps=M,O.numLightProbes=R,i.version=ay++)},setupView:function(o,c){let l=0,u=0,h=0,d=0,m=0,p=0,g=c.matrixWorldInverse;for(let _=0,f=o.length;_<f;_++){let y=o[_];if(y.isSunLight){let x=i.sun[l];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),l++}else if(y.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(g),u++}else if(y.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let x=i.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),s.identity(),a.copy(y.matrixWorld),a.premultiply(g),s.extractRotation(a),x.halfWidth.set(.5*y.width,0,0),x.halfHeight.set(0,.5*y.height,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),m++}else if(y.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){let x=i.hemi[p];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),p++}}},state:i}}function gp(r){let e=new oy(r),t=[],i=[],n=[],a={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,i.length=0,n.length=0},state:a,setupLights:function(){e.setup(t),n.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?n.push(s):t.push(s)},pushShadow:function(s){i.push(s)}}}function ly(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),a;return n===void 0?(a=new gp(r),e.set(t,[a])):i>=n.length?(a=new gp(r),n.push(a)):a=n[i],a},dispose:function(){e=new WeakMap}}}var cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uy=`uniform sampler2D shadow_pass;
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
}`,hy=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],dy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],_p=new je,Ia=new L,bu=new L;function py(r,e,t){let i=new Vi,n=new ge,a=new ge,s=new lt,o=new ro,c=new ao,l={},u=t.maxTextureSize,h={[yr]:kt,[kt]:yr,[Si]:Si},d=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:cy,fragmentShader:uy}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let p=new mt;p.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Bt(p,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let f=this.type;function y(M,I){let R=e.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new Wt(n.x,n.y,{format:In,type:Ei}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(I,null,R,d,g,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(I,null,R,m,g,null)}function x(M,I,R,O){let U=null,$=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if($!==void 0)U=$;else if(U=R.isPointLight===!0?c:o,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let k=U.uuid,K=I.uuid,ne=l[k];ne===void 0&&(ne={},l[k]=ne);let pe=ne[K];pe===void 0&&(pe=U.clone(),ne[K]=pe,I.addEventListener("dispose",S)),U=pe}return U.visible=I.visible,U.wireframe=I.wireframe,U.side=O===vr?I.shadowSide!==null?I.shadowSide:I.side:I.shadowSide!==null?I.shadowSide:h[I.side],U.alphaMap=I.alphaMap,U.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,U.map=I.map,U.clipShadows=I.clipShadows,U.clippingPlanes=I.clippingPlanes,U.clipIntersection=I.clipIntersection,U.displacementMap=I.displacementMap,U.displacementScale=I.displacementScale,U.displacementBias=I.displacementBias,U.wireframeLinewidth=I.wireframeLinewidth,U.linewidth=I.linewidth,R.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(r.properties.get(U).light=R),U}function w(M,I,R,O,U,$){if(M.visible===!1)return;if(M.layers.test(U)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&$===vr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let K=e.update(M),ne=M.material;if(Array.isArray(ne)){let pe=K.groups;for(let ie=0,V=pe.length;ie<V;ie++){let Y=pe[ie],_e=ne[Y.materialIndex];if(_e&&_e.visible){let Se=x(M,_e,O,$);M.onBeforeShadow(r,M,I,R,K,Se,Y),r.renderBufferDirect(R,null,K,Se,M,Y),M.onAfterShadow(r,M,I,R,K,Se,Y)}}}else if(ne.visible){let pe=x(M,ne,O,$);M.onBeforeShadow(r,M,I,R,K,pe,null),r.renderBufferDirect(R,null,K,pe,M,null),M.onAfterShadow(r,M,I,R,K,pe,null)}}let k=M.children;for(let K=0,ne=k.length;K<ne;K++)w(k[K],I,R,O,U,$)}function S(M){M.target.removeEventListener("dispose",S);for(let I in l){let R=l[I],O=M.target.uuid;O in R&&(R[O].dispose(),delete R[O])}}this.render=function(M,I,R){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||M.length===0)return;this.type===Qh&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wa);let O=r.getRenderTarget(),U=r.getActiveCubeFace(),$=r.getActiveMipmapLevel(),k=r.state;k.setBlending(Rn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let K=f!==this.type;K&&I.traverse(function(ne){ne.material&&(Array.isArray(ne.material)?ne.material.forEach(pe=>pe.needsUpdate=!0):ne.material.needsUpdate=!0)});for(let ne=0,pe=M.length;ne<pe;ne++){let ie=M[ne],V=ie.shadow;if(V===void 0){Be("WebGLShadowMap:",ie,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let Y=V.getFrameExtents();n.multiply(Y),a.copy(V.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(a.x=Math.floor(u/Y.x),n.x=a.x*Y.x,V.mapSize.x=a.x),n.y>u&&(a.y=Math.floor(u/Y.y),n.y=a.y*Y.y,V.mapSize.y=a.y));let _e=r.state.buffers.depth.getReversed();if(V.camera._reversedDepth=_e,V.map===null||K===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===vr){if(ie.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Wt(n.x,n.y,{format:In,type:Ei,minFilter:ti,magFilter:ti,generateMipmaps:!1}),V.map.texture.name=ie.name+".shadowMap",V.map.depthTexture=new Hi(n.x,n.y,Wi),V.map.depthTexture.name=ie.name+".shadowMapDepth",V.map.depthTexture.format=Mr,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ln,V.map.depthTexture.magFilter=ln}else ie.isPointLight?(V.map=new Na(n.x),V.map.depthTexture=new ua(n.x,un)):(V.map=new Wt(n.x,n.y),V.map.depthTexture=new Hi(n.x,n.y,un)),V.map.depthTexture.name=ie.name+".shadowMap",V.map.depthTexture.format=Mr,this.type===wa?(V.map.depthTexture.compareFunction=_e?nu:iu,V.map.depthTexture.minFilter=ti,V.map.depthTexture.magFilter=ti):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ln,V.map.depthTexture.magFilter=ln);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget===!0||V.map.width===n.x&&V.map.height===n.y||V.map.setSize(n.x,n.y);let Se=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();ie.isPointLight!==!0&&V.updateMatrices(ie,R);let Le=4294967294&V.camera.layers.mask?V.camera.layers:R.layers;for(let q=0;q<Se;q++){let T=V.getCamera(q);if(ie.isPointLight){let ce=V.camera,F=V.matrix,se=ie.distance||ce.far;se!==ce.far&&(ce.far=se,ce.updateProjectionMatrix()),Ia.setFromMatrixPosition(ie.matrixWorld),ce.position.copy(Ia),bu.copy(ce.position),bu.add(hy[q]),ce.up.copy(dy[q]),ce.lookAt(bu),ce.updateMatrixWorld(),F.makeTranslation(-Ia.x,-Ia.y,-Ia.z),_p.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),V._frustum.setFromProjectionMatrix(_p,ce.coordinateSystem,ce.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)r.setRenderTarget(V.map,q),r.clear();else{q===0&&(r.setRenderTarget(V.map),r.clear());let ce=V.getViewport(q);s.set(a.x*ce.x,a.y*ce.y,a.x*ce.z,a.y*ce.w),k.viewport(s)}i=V.getFrustum(q),w(I,R,T,ie,Le,this.type)}V.isPointLightShadow!==!0&&this.type===vr&&y(V,R),V.needsUpdate=!1}f=this.type,_.needsUpdate=!1,r.setRenderTarget(O,U,$)}}function my(r,e){let t=new function(){let A=!1,Z=new lt,b=null,v=new lt(0,0,0,0);return{setMask:function(C){b===C||A||(r.colorMask(C,C,C,C),b=C)},setLocked:function(C){A=C},setClear:function(C,H,B,W,ue){ue===!0&&(C*=W,H*=W,B*=W),Z.set(C,H,B,W),v.equals(Z)===!1&&(r.clearColor(C,H,B,W),v.copy(Z))},reset:function(){A=!1,b=null,v.set(-1,0,0,0)}}},i=new function(){let A=!1,Z=!1,b=null,v=null,C=null;return{setReversed:function(H){if(Z!==H){let B=e.get("EXT_clip_control");H?B.clipControlEXT(B.LOWER_LEFT_EXT,B.ZERO_TO_ONE_EXT):B.clipControlEXT(B.LOWER_LEFT_EXT,B.NEGATIVE_ONE_TO_ONE_EXT),Z=H;let W=C;C=null,this.setClear(W)}},getReversed:function(){return Z},setTest:function(H){H?F(r.DEPTH_TEST):se(r.DEPTH_TEST)},setMask:function(H){b===H||A||(r.depthMask(H),b=H)},setFunc:function(H){if(Z&&(H=Vd[H]),v!==H){switch(H){case nc:r.depthFunc(r.NEVER);break;case rc:r.depthFunc(r.ALWAYS);break;case ac:r.depthFunc(r.LESS);break;case go:r.depthFunc(r.LEQUAL);break;case sc:r.depthFunc(r.EQUAL);break;case oc:r.depthFunc(r.GEQUAL);break;case lc:r.depthFunc(r.GREATER);break;case cc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}v=H}},setLocked:function(H){A=H},setClear:function(H){C!==H&&(C=H,Z&&(H=1-H),r.clearDepth(H))},reset:function(){A=!1,b=null,v=null,C=null,Z=!1}}},n=new function(){let A=!1,Z=null,b=null,v=null,C=null,H=null,B=null,W=null,ue=null;return{setTest:function(D){A||(D?F(r.STENCIL_TEST):se(r.STENCIL_TEST))},setMask:function(D){Z===D||A||(r.stencilMask(D),Z=D)},setFunc:function(D,he,be){b===D&&v===he&&C===be||(r.stencilFunc(D,he,be),b=D,v=he,C=be)},setOp:function(D,he,be){H===D&&B===he&&W===be||(r.stencilOp(D,he,be),H=D,B=he,W=be)},setLocked:function(D){A=D},setClear:function(D){ue!==D&&(r.clearStencil(D),ue=D)},reset:function(){A=!1,Z=null,b=null,v=null,C=null,H=null,B=null,W=null,ue=null}}},a={},s=new WeakMap,o={},c={},l={},u=new WeakMap,h=[],d=null,m=!1,p=null,g=null,_=null,f=null,y=null,x=null,w=null,S=new qe(0,0,0),M=0,I=!1,R=null,O=null,U=null,$=null,k=null,K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,pe=0,ie=r.getParameter(r.VERSION);ie.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(ie)[1]),ne=pe>=1):ie.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),ne=pe>=2);let V=null,Y={},_e=r.getParameter(r.SCISSOR_BOX),Se=r.getParameter(r.VIEWPORT),Le=new lt().fromArray(_e),q=new lt().fromArray(Se);function T(A,Z,b,v){let C=new Uint8Array(4),H=r.createTexture();r.bindTexture(A,H),r.texParameteri(A,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(A,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let B=0;B<b;B++)A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY?r.texImage3D(Z,0,r.RGBA,1,1,v,0,r.RGBA,r.UNSIGNED_BYTE,C):r.texImage2D(Z+B,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,C);return H}let ce={};function F(A){o[A]!==!0&&(r.enable(A),o[A]=!0)}function se(A){o[A]!==!1&&(r.disable(A),o[A]=!1)}ce[r.TEXTURE_2D]=T(r.TEXTURE_2D,r.TEXTURE_2D,1),ce[r.TEXTURE_CUBE_MAP]=T(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[r.TEXTURE_2D_ARRAY]=T(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ce[r.TEXTURE_3D]=T(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),F(r.DEPTH_TEST),i.setFunc(go),Oe(!1),j(Ql),F(r.CULL_FACE),xe(Rn);let te={[xr]:r.FUNC_ADD,[td]:r.FUNC_SUBTRACT,[id]:r.FUNC_REVERSE_SUBTRACT};te[nd]=r.MIN,te[rd]=r.MAX;let fe={[ad]:r.ZERO,[sd]:r.ONE,[od]:r.SRC_COLOR,[cd]:r.SRC_ALPHA,[fd]:r.SRC_ALPHA_SATURATE,[pd]:r.DST_COLOR,[hd]:r.DST_ALPHA,[ld]:r.ONE_MINUS_SRC_COLOR,[ud]:r.ONE_MINUS_SRC_ALPHA,[md]:r.ONE_MINUS_DST_COLOR,[dd]:r.ONE_MINUS_DST_ALPHA,[gd]:r.CONSTANT_COLOR,[_d]:r.ONE_MINUS_CONSTANT_COLOR,[vd]:r.CONSTANT_ALPHA,[yd]:r.ONE_MINUS_CONSTANT_ALPHA};function xe(A,Z,b,v,C,H,B,W,ue,D){if(A!==Rn){if(m===!1&&(F(r.BLEND),m=!0),A===ed)C=C||Z,H=H||b,B=B||v,Z===g&&C===y||(r.blendEquationSeparate(te[Z],te[C]),g=Z,y=C),b===_&&v===f&&H===x&&B===w||(r.blendFuncSeparate(fe[b],fe[v],fe[H],fe[B]),_=b,f=v,x=H,w=B),W.equals(S)!==!1&&ue===M||(r.blendColor(W.r,W.g,W.b,ue),S.copy(W),M=ue),p=A,I=!1;else if(A!==p||D!==I){if(g===xr&&y===xr||(r.blendEquation(r.FUNC_ADD),g=xr,y=xr),D)switch(A){case Aa:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ec:r.blendFunc(r.ONE,r.ONE);break;case tc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ic:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:We("WebGLState: Invalid blending: ",A)}else switch(A){case Aa:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ec:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case tc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",A)}_=null,f=null,x=null,w=null,S.set(0,0,0),M=0,p=A,I=D}}else m===!0&&(se(r.BLEND),m=!1)}function Oe(A){R!==A&&(A?r.frontFace(r.CW):r.frontFace(r.CCW),R=A)}function j(A){A!==Jh?(F(r.CULL_FACE),A!==O&&(A===Ql?r.cullFace(r.BACK):A===Zh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):se(r.CULL_FACE),O=A}function oe(A,Z,b){A?(F(r.POLYGON_OFFSET_FILL),$===Z&&k===b||($=Z,k=b,i.getReversed()&&(Z=-Z,b=-b),r.polygonOffset(Z,b))):se(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:F,disable:se,bindFramebuffer:function(A,Z){return l[A]!==Z&&(r.bindFramebuffer(A,Z),l[A]=Z,A===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=Z),A===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=Z),!0)},drawBuffers:function(A,Z){let b=h,v=!1;if(A){b=u.get(Z),b===void 0&&(b=[],u.set(Z,b));let C=A.textures;if(b.length!==C.length||b[0]!==r.COLOR_ATTACHMENT0){for(let H=0,B=C.length;H<B;H++)b[H]=r.COLOR_ATTACHMENT0+H;b.length=C.length,v=!0}}else b[0]!==r.BACK&&(b[0]=r.BACK,v=!0);v&&r.drawBuffers(b)},useProgram:function(A){return d!==A&&(r.useProgram(A),d=A,!0)},setBlending:xe,setMaterial:function(A,Z){A.side===Si?se(r.CULL_FACE):F(r.CULL_FACE);let b=A.side===kt;Z&&(b=!b),Oe(b),A.blending===Aa&&A.transparent===!1?xe(Rn):xe(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),i.setFunc(A.depthFunc),i.setTest(A.depthTest),i.setMask(A.depthWrite),t.setMask(A.colorWrite);let v=A.stencilWrite;n.setTest(v),v&&(n.setMask(A.stencilWriteMask),n.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),n.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),oe(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?F(r.SAMPLE_ALPHA_TO_COVERAGE):se(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Oe,setCullFace:j,setLineWidth:function(A){A!==U&&(ne&&r.lineWidth(A),U=A)},setPolygonOffset:oe,setScissorTest:function(A){A?F(r.SCISSOR_TEST):se(r.SCISSOR_TEST)},activeTexture:function(A){A===void 0&&(A=r.TEXTURE0+K-1),V!==A&&(r.activeTexture(A),V=A)},bindTexture:function(A,Z,b){b===void 0&&(b=V===null?r.TEXTURE0+K-1:V);let v=Y[b];v===void 0&&(v={type:void 0,texture:void 0},Y[b]=v),v.type===A&&v.texture===Z||(V!==b&&(r.activeTexture(b),V=b),r.bindTexture(A,Z||ce[A]),v.type=A,v.texture=Z)},unbindTexture:function(){let A=Y[V];A!==void 0&&A.type!==void 0&&(r.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(A){We("WebGLState:",A)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(A){We("WebGLState:",A)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(A){We("WebGLState:",A)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(A){We("WebGLState:",A)}},pixelStorei:function(A,Z){c[A]!==Z&&(r.pixelStorei(A,Z),c[A]=Z)},getParameter:function(A){return c[A]!==void 0?c[A]:r.getParameter(A)},updateUBOMapping:function(A,Z){let b=s.get(Z);b===void 0&&(b=new WeakMap,s.set(Z,b));let v=b.get(A);v===void 0&&(v=r.getUniformBlockIndex(Z,A.name),r.uniformBlockBinding(Z,v,v),b.set(A,v))},uniformBlockBinding:function(A,Z,b){let v=s.get(Z).get(A);a[v]!==b&&(r.bindBufferBase(r.UNIFORM_BUFFER,v,b),a[v]=b)},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(A){We("WebGLState:",A)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(A){We("WebGLState:",A)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(A){We("WebGLState:",A)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(A){We("WebGLState:",A)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(A){We("WebGLState:",A)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(A){We("WebGLState:",A)}},scissor:function(A){Le.equals(A)===!1&&(r.scissor(A.x,A.y,A.z,A.w),Le.copy(A))},viewport:function(A){q.equals(A)===!1&&(r.viewport(A.x,A.y,A.z,A.w),q.copy(A))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),o={},c={},V=null,Y={},l={},a={},u=new WeakMap,h=[],d=null,m=!1,p=null,g=null,_=null,f=null,y=null,x=null,w=null,S=new qe(0,0,0),M=0,I=!1,R=null,O=null,U=null,$=null,k=null,Le.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function fy(r,e,t,i,n,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new ge,u=new WeakMap,h=new Set,d,m=new WeakMap,p=new Set,g=new FinalizationRegistry(b=>p.delete(b)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,v){return _?new OffscreenCanvas(b,v):rr("canvas")}function y(b,v,C){let H=1,B=Z(b);if((B.width>C||B.height>C)&&(H=C/Math.max(B.width,B.height)),H<1){if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let W=Math.floor(H*B.width),ue=Math.floor(H*B.height);d===void 0&&(d=f(W,ue));let D=v?f(W,ue):d;return D.width=W,D.height=ue,D.getContext("2d").drawImage(b,0,0,W,ue),Be("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+W+"x"+ue+")."),D}return"data"in b&&Be("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),b}return b}function x(b){return b.generateMipmaps}function w(b){r.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?r.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(b,v,C,H,B,W=!1){if(b!==null){if(r[b]!==void 0)return r[b];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ue;H&&(ue=e.get("EXT_texture_norm16"),ue||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=v;if(v===r.RED&&(C===r.FLOAT&&(D=r.R32F),C===r.HALF_FLOAT&&(D=r.R16F),C===r.UNSIGNED_BYTE&&(D=r.R8),C===r.UNSIGNED_SHORT&&ue&&(D=ue.R16_EXT),C===r.SHORT&&ue&&(D=ue.R16_SNORM_EXT)),v===r.RED_INTEGER&&(C===r.UNSIGNED_BYTE&&(D=r.R8UI),C===r.UNSIGNED_SHORT&&(D=r.R16UI),C===r.UNSIGNED_INT&&(D=r.R32UI),C===r.BYTE&&(D=r.R8I),C===r.SHORT&&(D=r.R16I),C===r.INT&&(D=r.R32I)),v===r.RG&&(C===r.FLOAT&&(D=r.RG32F),C===r.HALF_FLOAT&&(D=r.RG16F),C===r.UNSIGNED_BYTE&&(D=r.RG8),C===r.UNSIGNED_SHORT&&ue&&(D=ue.RG16_EXT),C===r.SHORT&&ue&&(D=ue.RG16_SNORM_EXT)),v===r.RG_INTEGER&&(C===r.UNSIGNED_BYTE&&(D=r.RG8UI),C===r.UNSIGNED_SHORT&&(D=r.RG16UI),C===r.UNSIGNED_INT&&(D=r.RG32UI),C===r.BYTE&&(D=r.RG8I),C===r.SHORT&&(D=r.RG16I),C===r.INT&&(D=r.RG32I)),v===r.RGB_INTEGER&&(C===r.UNSIGNED_BYTE&&(D=r.RGB8UI),C===r.UNSIGNED_SHORT&&(D=r.RGB16UI),C===r.UNSIGNED_INT&&(D=r.RGB32UI),C===r.BYTE&&(D=r.RGB8I),C===r.SHORT&&(D=r.RGB16I),C===r.INT&&(D=r.RGB32I)),v===r.RGBA_INTEGER&&(C===r.UNSIGNED_BYTE&&(D=r.RGBA8UI),C===r.UNSIGNED_SHORT&&(D=r.RGBA16UI),C===r.UNSIGNED_INT&&(D=r.RGBA32UI),C===r.BYTE&&(D=r.RGBA8I),C===r.SHORT&&(D=r.RGBA16I),C===r.INT&&(D=r.RGBA32I)),v===r.RGB&&(C===r.UNSIGNED_SHORT&&ue&&(D=ue.RGB16_EXT),C===r.SHORT&&ue&&(D=ue.RGB16_SNORM_EXT),C===r.UNSIGNED_INT_5_9_9_9_REV&&(D=r.RGB9_E5),C===r.UNSIGNED_INT_10F_11F_11F_REV&&(D=r.R11F_G11F_B10F)),v===r.RGBA){let he=W?tu:nt.getTransfer(B);C===r.FLOAT&&(D=r.RGBA32F),C===r.HALF_FLOAT&&(D=r.RGBA16F),C===r.UNSIGNED_BYTE&&(D=he===ct?r.SRGB8_ALPHA8:r.RGBA8),C===r.UNSIGNED_SHORT&&ue&&(D=ue.RGBA16_EXT),C===r.SHORT&&ue&&(D=ue.RGBA16_SNORM_EXT),C===r.UNSIGNED_SHORT_4_4_4_4&&(D=r.RGBA4),C===r.UNSIGNED_SHORT_5_5_5_1&&(D=r.RGB5_A1)}return D!==r.R16F&&D!==r.R32F&&D!==r.RG16F&&D!==r.RG32F&&D!==r.RGBA16F&&D!==r.RGBA32F||e.get("EXT_color_buffer_float"),D}function I(b,v){let C;return b?v===null||v===un||v===Pn?C=r.DEPTH24_STENCIL8:v===Wi?C=r.DEPTH32F_STENCIL8:v===Pa&&(C=r.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===un||v===Pn?C=r.DEPTH_COMPONENT24:v===Wi?C=r.DEPTH_COMPONENT32F:v===Pa&&(C=r.DEPTH_COMPONENT16),C}function R(b,v){return x(b)===!0||b.isFramebufferTexture&&b.minFilter!==ln&&b.minFilter!==ti?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function O(b){let v=new WeakRef(b);i.get(b).__ref=v,p.add(v),g.register(b,v,v)}function U(b){let v=i.get(b).__ref;v!==void 0&&(p.delete(v),g.unregister(v))}function $(b){K(b.target)}function k(b){ne(b.target)}function K(b){b.removeEventListener("dispose",$),U(b),(function(v){let C=i.get(v);if(C.__webglInit===void 0)return;let H=v.source,B=m.get(H);if(B){let W=B[C.__cacheKey];W.usedTimes--,W.usedTimes===0&&pe(v),Object.keys(B).length===0&&m.delete(H)}i.remove(v)})(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&h.delete(b)}function ne(b){b.removeEventListener("dispose",k),U(b),(function(v){let C=i.get(v);C.__depthDisposeCallback&&C.__depthDisposeCallback();let H=v.depthTexture;if(H&&H.renderTarget===v&&K(H),v.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(C.__webglFramebuffer[W]))for(let ue=0;ue<C.__webglFramebuffer[W].length;ue++)r.deleteFramebuffer(C.__webglFramebuffer[W][ue]);else r.deleteFramebuffer(C.__webglFramebuffer[W]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[W])}else{if(Array.isArray(C.__webglFramebuffer))for(let W=0;W<C.__webglFramebuffer.length;W++)r.deleteFramebuffer(C.__webglFramebuffer[W]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let W=0;W<C.__webglColorRenderbuffer.length;W++)C.__webglColorRenderbuffer[W]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[W]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let B=v.textures;for(let W=0,ue=B.length;W<ue;W++){let D=i.get(B[W]);D.__webglTexture&&(r.deleteTexture(D.__webglTexture),s.memory.textures--),i.remove(B[W])}i.remove(v)})(b)}function pe(b){let v=i.get(b);r.deleteTexture(v.__webglTexture);let C=b.source;delete m.get(C)[v.__cacheKey],s.memory.textures--}let ie=0;function V(b,v){let C=i.get(b);if(b.isVideoTexture&&(function(H){let B=s.render.frame;u.get(H)!==B&&(u.set(H,B),H.update())})(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&C.__version!==b.version){let H=b.image;if(H===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else{if(H.complete!==!1)return void F(C,b,v);Be("WebGLRenderer: Texture marked for update but image is incomplete")}}else b.isExternalTexture&&(C.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,C.__webglTexture,r.TEXTURE0+v)}function Y(b,v){let C=i.get(b);b.version>0&&C.__version!==b.version?(function(H,B,W){if(B.image.length!==6)return;let ue=T(H,B),D=B.source;t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+W);let he=i.get(D);if(D.version!==he.__version||ue===!0){t.activeTexture(r.TEXTURE0+W);let be=nt.getPrimaries(nt.workingColorSpace),Ae=B.colorSpace===Ln?null:nt.getPrimaries(B.colorSpace),de=B.colorSpace===Ln||be===Ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,B.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let ke=B.isCompressedTexture||B.image[0].isCompressedTexture,Pe=B.image[0]&&B.image[0].isDataTexture,Ie=[];for(let Fe=0;Fe<6;Fe++)Ie[Fe]=ke||Pe?Pe?B.image[Fe].image:B.image[Fe]:y(B.image[Fe],!0,n.maxCubemapSize),Ie[Fe]=A(B,Ie[Fe]);let at=Ie[0],Ke=a.convert(B.format,B.colorSpace),we=a.convert(B.type),Ue=M(B.internalFormat,Ke,we,B.normalized,B.colorSpace),$e=B.isVideoTexture!==!0,rt=he.__version===void 0||ue===!0,ot=D.dataReady,st,ut=R(B,at);if(q(r.TEXTURE_CUBE_MAP,B),B.isDepthTexture){if(Ue=I(B.format===hn,B.type),rt)if($e)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Ue,at.width,at.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ue,at.width,at.height,0,Ke,we,null)}else if(ke){$e&&rt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ut,Ue,at.width,at.height);for(let Fe=0;Fe<6;Fe++){st=Ie[Fe].mipmaps;for(let tt=0;tt<st.length;tt++){let Je=st[tt];B.format!==ji?Ke!==null?$e?ot&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt,0,0,Je.width,Je.height,Ke,Je.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt,Ue,Je.width,Je.height,0,Je.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?ot&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt,0,0,Je.width,Je.height,Ke,we,Je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt,Ue,Je.width,Je.height,0,Ke,we,Je.data)}}}else{if(st=B.mipmaps,$e&&rt){st.length>0&&ut++;let Fe=Z(Ie[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ut,Ue,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(Pe){$e?ot&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Ie[Fe].width,Ie[Fe].height,Ke,we,Ie[Fe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ue,Ie[Fe].width,Ie[Fe].height,0,Ke,we,Ie[Fe].data);for(let tt=0;tt<st.length;tt++){let Je=st[tt].image[Fe].image;$e?ot&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt+1,0,0,Je.width,Je.height,Ke,we,Je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt+1,Ue,Je.width,Je.height,0,Ke,we,Je.data)}}else{$e?ot&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Ke,we,Ie[Fe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ue,Ke,we,Ie[Fe]);for(let tt=0;tt<st.length;tt++){let Je=st[tt];$e?ot&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt+1,0,0,Ke,we,Je.image[Fe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt+1,Ue,Ke,we,Je.image[Fe])}}}x(B)&&B.mipmapsAutoUpdate===!0&&w(r.TEXTURE_CUBE_MAP),he.__version=D.version,B.onUpdate&&B.onUpdate(B)}H.__version=B.version})(C,b,v):t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+v)}let _e={[Sd]:r.REPEAT,[yo]:r.CLAMP_TO_EDGE,[Td]:r.MIRRORED_REPEAT},Se={[ln]:r.NEAREST,[Ed]:r.NEAREST_MIPMAP_NEAREST,[Ra]:r.NEAREST_MIPMAP_LINEAR,[ti]:r.LINEAR,[xo]:r.LINEAR_MIPMAP_NEAREST,[cn]:r.LINEAR_MIPMAP_LINEAR},Le={[Dd]:r.NEVER,[ru]:r.ALWAYS,[Ud]:r.LESS,[iu]:r.LEQUAL,[Od]:r.EQUAL,[nu]:r.GEQUAL,[Fd]:r.GREATER,[zd]:r.NOTEQUAL};function q(b,v){if(v.type!==Wi||e.has("OES_texture_float_linear")!==!1||v.magFilter!==ti&&v.magFilter!==xo&&v.magFilter!==Ra&&v.magFilter!==cn&&v.minFilter!==ti&&v.minFilter!==xo&&v.minFilter!==Ra&&v.minFilter!==cn||Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(b,r.TEXTURE_WRAP_S,_e[v.wrapS]),r.texParameteri(b,r.TEXTURE_WRAP_T,_e[v.wrapT]),b!==r.TEXTURE_3D&&b!==r.TEXTURE_2D_ARRAY||r.texParameteri(b,r.TEXTURE_WRAP_R,_e[v.wrapR]),r.texParameteri(b,r.TEXTURE_MAG_FILTER,Se[v.magFilter]),r.texParameteri(b,r.TEXTURE_MIN_FILTER,Se[v.minFilter]),v.compareFunction&&(r.texParameteri(b,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(b,r.TEXTURE_COMPARE_FUNC,Le[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ln||v.minFilter!==Ra&&v.minFilter!==cn||v.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");r.texParameterf(b,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function T(b,v){let C=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",$),O(v));let H=v.source,B=m.get(H);B===void 0&&(B={},m.set(H,B));let W=(function(ue){let D=[];return D.push(ue.wrapS),D.push(ue.wrapT),D.push(ue.wrapR||0),D.push(ue.magFilter),D.push(ue.minFilter),D.push(ue.anisotropy),D.push(ue.internalFormat),D.push(ue.format),D.push(ue.type),D.push(ue.generateMipmaps),D.push(ue.mipmapsAutoUpdate),D.push(ue.premultiplyAlpha),D.push(ue.flipY),D.push(ue.unpackAlignment),D.push(ue.colorSpace),D.join()})(v);if(W!==b.__cacheKey){B[W]===void 0&&(B[W]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,C=!0),B[W].usedTimes++;let ue=B[b.__cacheKey];ue!==void 0&&(B[b.__cacheKey].usedTimes--,ue.usedTimes===0&&pe(v)),b.__cacheKey=W,b.__webglTexture=B[W].texture}return C}function ce(b,v,C){return Math.floor(Math.floor(b/C)/v)}function F(b,v,C){let H=r.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(H=r.TEXTURE_2D_ARRAY),v.isData3DTexture&&(H=r.TEXTURE_3D);let B=T(b,v),W=v.source;t.bindTexture(H,b.__webglTexture,r.TEXTURE0+C);let ue=i.get(W);if(W.version!==ue.__version||B===!0){if(t.activeTexture(r.TEXTURE0+C),!(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)){let we=nt.getPrimaries(nt.workingColorSpace),Ue=v.colorSpace===Ln?null:nt.getPrimaries(v.colorSpace),$e=v.colorSpace===Ln||we===Ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment);let D=y(v.image,!1,n.maxTextureSize);D=A(v,D);let he=a.convert(v.format,v.colorSpace),be=a.convert(v.type),Ae,de=M(v.internalFormat,he,be,v.normalized,v.colorSpace,v.isVideoTexture);q(H,v);let ke=v.mipmaps,Pe=v.isVideoTexture!==!0,Ie=ue.__version===void 0||B===!0,at=W.dataReady,Ke=R(v,D);if(v.isDepthTexture)de=I(v.format===hn,v.type),Ie&&(Pe?t.texStorage2D(r.TEXTURE_2D,1,de,D.width,D.height):t.texImage2D(r.TEXTURE_2D,0,de,D.width,D.height,0,he,be,null));else if(v.isDataTexture)if(ke.length>0){Pe&&Ie&&t.texStorage2D(r.TEXTURE_2D,Ke,de,ke[0].width,ke[0].height);for(let we=0,Ue=ke.length;we<Ue;we++)Ae=ke[we],Pe?at&&t.texSubImage2D(r.TEXTURE_2D,we,0,0,Ae.width,Ae.height,he,be,Ae.data):t.texImage2D(r.TEXTURE_2D,we,de,Ae.width,Ae.height,0,he,be,Ae.data);v.generateMipmaps=!1}else Pe?(Ie&&t.texStorage2D(r.TEXTURE_2D,Ke,de,D.width,D.height),at&&(function(we,Ue,$e,rt){let ot=we.updateRanges;if(ot.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ue.width,Ue.height,$e,rt,Ue.data);else{ot.sort((Je,Mt)=>Je.start-Mt.start);let st=0;for(let Je=1;Je<ot.length;Je++){let Mt=ot[st],St=ot[Je],ft=Mt.start+Mt.count,vt=ce(St.start,Ue.width,4),ni=ce(Mt.start,Ue.width,4);St.start<=ft+1&&vt===ni&&ce(St.start+St.count-1,Ue.width,4)===vt?Mt.count=Math.max(Mt.count,St.start+St.count-Mt.start):(++st,ot[st]=St)}ot.length=st+1;let ut=t.getParameter(r.UNPACK_ROW_LENGTH),Fe=t.getParameter(r.UNPACK_SKIP_PIXELS),tt=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,Ue.width);for(let Je=0,Mt=ot.length;Je<Mt;Je++){let St=ot[Je],ft=Math.floor(St.start/4),vt=Math.ceil(St.count/4),ni=ft%Ue.width,z=Math.floor(ft/Ue.width),Ci=vt;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ni),t.pixelStorei(r.UNPACK_SKIP_ROWS,z),t.texSubImage2D(r.TEXTURE_2D,0,ni,z,Ci,1,$e,rt,Ue.data)}we.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,ut),t.pixelStorei(r.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(r.UNPACK_SKIP_ROWS,tt)}})(v,D,he,be)):t.texImage2D(r.TEXTURE_2D,0,de,D.width,D.height,0,he,be,D.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Pe&&Ie&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ke,de,ke[0].width,ke[0].height,D.depth);for(let we=0,Ue=ke.length;we<Ue;we++)if(Ae=ke[we],v.format!==ji)if(he!==null)if(Pe){if(at)if(v.layerUpdates.size>0){let $e=mu(Ae.width,Ae.height,v.format,v.type);for(let rt of v.layerUpdates){let ot=Ae.data.subarray(rt*$e/Ae.data.BYTES_PER_ELEMENT,(rt+1)*$e/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,rt,Ae.width,Ae.height,1,he,ot)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,Ae.width,Ae.height,D.depth,he,Ae.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,we,de,Ae.width,Ae.height,D.depth,0,Ae.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?at&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,Ae.width,Ae.height,D.depth,he,be,Ae.data):t.texImage3D(r.TEXTURE_2D_ARRAY,we,de,Ae.width,Ae.height,D.depth,0,he,be,Ae.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Pe&&Ie&&t.texStorage2D(r.TEXTURE_2D,Ke,de,ke[0].width,ke[0].height);for(let we=0,Ue=ke.length;we<Ue;we++)Ae=ke[we],v.format!==ji?he!==null?Pe?at&&t.compressedTexSubImage2D(r.TEXTURE_2D,we,0,0,Ae.width,Ae.height,he,Ae.data):t.compressedTexImage2D(r.TEXTURE_2D,we,de,Ae.width,Ae.height,0,Ae.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?at&&t.texSubImage2D(r.TEXTURE_2D,we,0,0,Ae.width,Ae.height,he,be,Ae.data):t.texImage2D(r.TEXTURE_2D,we,de,Ae.width,Ae.height,0,he,be,Ae.data)}else if(v.isDataArrayTexture)if(Pe){if(Ie&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ke,de,D.width,D.height,D.depth),at)if(v.layerUpdates.size>0){let we=mu(D.width,D.height,v.format,v.type);for(let Ue of v.layerUpdates){let $e=D.data.subarray(Ue*we/D.data.BYTES_PER_ELEMENT,(Ue+1)*we/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ue,D.width,D.height,1,he,be,$e)}v.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,he,be,D.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,de,D.width,D.height,D.depth,0,he,be,D.data);else if(v.isData3DTexture)Pe?(Ie&&t.texStorage3D(r.TEXTURE_3D,Ke,de,D.width,D.height,D.depth),at&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,he,be,D.data)):t.texImage3D(r.TEXTURE_3D,0,de,D.width,D.height,D.depth,0,he,be,D.data);else if(v.isFramebufferTexture){if(Ie)if(Pe)t.texStorage2D(r.TEXTURE_2D,Ke,de,D.width,D.height);else{let we=D.width,Ue=D.height;for(let $e=0;$e<Ke;$e++)t.texImage2D(r.TEXTURE_2D,$e,de,we,Ue,0,he,be,null),we>>=1,Ue>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in r){let we=r.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),D.parentNode!==we)return we.appendChild(D),h.add(v),we.onpaint=Ue=>{let $e=Ue.changedElements;for(let rt of h)$e.includes(rt.image)&&(rt.needsUpdate=!0)},void we.requestPaint();if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,D);else{let $e=r.RGBA,rt=r.RGBA,ot=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,$e,rt,ot,D)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ke.length>0){if(Pe&&Ie){let we=Z(ke[0]);t.texStorage2D(r.TEXTURE_2D,Ke,de,we.width,we.height)}for(let we=0,Ue=ke.length;we<Ue;we++)Ae=ke[we],Pe?at&&t.texSubImage2D(r.TEXTURE_2D,we,0,0,he,be,Ae):t.texImage2D(r.TEXTURE_2D,we,de,he,be,Ae);v.generateMipmaps=!1}else if(Pe){if(Ie){let we=Z(D);t.texStorage2D(r.TEXTURE_2D,Ke,de,we.width,we.height)}at&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,he,be,D)}else t.texImage2D(r.TEXTURE_2D,0,de,he,be,D);x(v)&&v.mipmapsAutoUpdate===!0&&w(H),ue.__version=W.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function se(b,v,C,H,B,W){let ue=a.convert(C.format,C.colorSpace),D=a.convert(C.type),he=M(C.internalFormat,ue,D,C.normalized,C.colorSpace),be=i.get(v),Ae=i.get(C);if(Ae.__renderTarget=v,!be.__hasExternalTextures){let de=Math.max(1,v.width>>W),ke=Math.max(1,v.height>>W);B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY?t.texImage3D(B,W,he,de,ke,v.depth,0,ue,D,null):t.texImage2D(B,W,he,de,ke,0,ue,D,null)}t.bindFramebuffer(r.FRAMEBUFFER,b),oe(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,H,B,Ae.__webglTexture,0,j(v)):(B===r.TEXTURE_2D||B>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,H,B,Ae.__webglTexture,W),t.bindFramebuffer(r.FRAMEBUFFER,null)}function te(b,v,C){if(r.bindRenderbuffer(r.RENDERBUFFER,b),v.depthBuffer){let H=v.depthTexture,B=H&&H.isDepthTexture?H.type:null,W=I(v.stencilBuffer,B),ue=v.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;oe(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,j(v),W,v.width,v.height):C?r.renderbufferStorageMultisample(r.RENDERBUFFER,j(v),W,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,W,v.width,v.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ue,r.RENDERBUFFER,b)}else{let H=v.textures;for(let B=0;B<H.length;B++){let W=H[B],ue=a.convert(W.format,W.colorSpace),D=a.convert(W.type),he=M(W.internalFormat,ue,D,W.normalized,W.colorSpace);oe(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,j(v),he,v.width,v.height):C?r.renderbufferStorageMultisample(r.RENDERBUFFER,j(v),he,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,he,v.width,v.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function fe(b,v,C){let H=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,b),!v.depthTexture||!v.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=i.get(v.depthTexture);B.__renderTarget=v;let W=H?v.depthTexture.image[0]:v.depthTexture.image;B.__webglTexture&&W.width===v.width&&W.height===v.height||(W.width=v.width,W.height=v.height,v.depthTexture.needsUpdate=!0),H?Y(v.depthTexture,0):V(v.depthTexture,0);let ue=B.__webglTexture,D=j(v),he=H?r.TEXTURE_CUBE_MAP_POSITIVE_X+C:r.TEXTURE_2D,be=v.depthTexture.format===hn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(v.depthTexture.format===Mr)oe(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,be,he,ue,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,be,he,ue,0);else{if(v.depthTexture.format!==hn)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");oe(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,be,he,ue,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,be,he,ue,0)}}function xe(b){let v=i.get(b),C=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let H=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),H){let B=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,H.removeEventListener("dispose",B)};H.addEventListener("dispose",B),v.__depthDisposeCallback=B}v.__boundDepthTexture=H}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(C)for(let H=0;H<6;H++)fe(v.__webglFramebuffer[H],b,H);else b.texture.mipmaps.length>0?fe(v.__webglFramebuffer[0],b,0):fe(v.__webglFramebuffer,b,0);else if(C){v.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[H]),v.__webglDepthbuffer[H]===void 0)v.__webglDepthbuffer[H]=r.createRenderbuffer(),te(v.__webglDepthbuffer[H],b,!1);else{let B=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer[H];r.bindRenderbuffer(r.RENDERBUFFER,W),r.framebufferRenderbuffer(r.FRAMEBUFFER,B,r.RENDERBUFFER,W)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=r.createRenderbuffer(),te(v.__webglDepthbuffer,b,!1);else{let H=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,B=v.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,B),r.framebufferRenderbuffer(r.FRAMEBUFFER,H,r.RENDERBUFFER,B)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Oe=[];function j(b){return Math.min(n.maxSamples,b.samples)}function oe(b){let v=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function A(b,v){let C=b.colorSpace,H=b.format,B=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||C!==Ao&&C!==Ln&&(nt.getTransfer(C)===ct?H===ji&&B===di||Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",C)),v}function Z(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=function(){let b=ie;return b>=n.maxTextures&&Be("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+n.maxTextures),ie+=1,b},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(b){ie=b},this.setTexture2D=V,this.setTexture2DArray=function(b,v){let C=i.get(b);b.isRenderTargetTexture===!1&&b.version>0&&C.__version!==b.version?F(C,b,v):(b.isExternalTexture&&(C.__webglTexture=b.sourceTexture?b.sourceTexture:null),t.bindTexture(r.TEXTURE_2D_ARRAY,C.__webglTexture,r.TEXTURE0+v))},this.setTexture3D=function(b,v){let C=i.get(b);b.isRenderTargetTexture===!1&&b.version>0&&C.__version!==b.version?F(C,b,v):t.bindTexture(r.TEXTURE_3D,C.__webglTexture,r.TEXTURE0+v)},this.setTextureCube=Y,this.rebindTextures=function(b,v,C){let H=i.get(b);v!==void 0&&se(H.__webglFramebuffer,b,b.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),C!==void 0&&xe(b)},this.setupRenderTarget=function(b){let v=b.texture,C=i.get(b),H=i.get(v);b.addEventListener("dispose",k),O(b);let B=b.textures,W=b.isWebGLCubeRenderTarget===!0,ue=B.length>1;if(ue||(H.__webglTexture===void 0&&(H.__webglTexture=r.createTexture()),H.__version=v.version,s.memory.textures++),W){C.__webglFramebuffer=[];for(let D=0;D<6;D++)if(v.mipmaps.length>0){C.__webglFramebuffer[D]=[];for(let he=0;he<v.mipmaps.length;he++)C.__webglFramebuffer[D][he]=r.createFramebuffer()}else C.__webglFramebuffer[D]=r.createFramebuffer()}else{if(v.mipmaps.length>0){C.__webglFramebuffer=[];for(let D=0;D<v.mipmaps.length;D++)C.__webglFramebuffer[D]=r.createFramebuffer()}else C.__webglFramebuffer=r.createFramebuffer();if(ue)for(let D=0,he=B.length;D<he;D++){let be=i.get(B[D]);be.__webglTexture===void 0&&(be.__webglTexture=r.createTexture(),s.memory.textures++)}if(b.samples>0&&oe(b)===!1){C.__webglMultisampledFramebuffer=r.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let D=0;D<B.length;D++){let he=B[D];C.__webglColorRenderbuffer[D]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,C.__webglColorRenderbuffer[D]);let be=a.convert(he.format,he.colorSpace),Ae=a.convert(he.type),de=M(he.internalFormat,be,Ae,he.normalized,he.colorSpace,b.isXRRenderTarget===!0),ke=j(b);r.renderbufferStorageMultisample(r.RENDERBUFFER,ke,de,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,C.__webglColorRenderbuffer[D])}r.bindRenderbuffer(r.RENDERBUFFER,null),b.depthBuffer&&(C.__webglDepthRenderbuffer=r.createRenderbuffer(),te(C.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(W){t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture),q(r.TEXTURE_CUBE_MAP,v);for(let D=0;D<6;D++)if(v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)se(C.__webglFramebuffer[D][he],b,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,he);else se(C.__webglFramebuffer[D],b,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);x(v)?w(r.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let D=0,he=B.length;D<he;D++){let be=B[D],Ae=i.get(be),de=r.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(de=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(de,Ae.__webglTexture),q(de,be),se(C.__webglFramebuffer,b,be,r.COLOR_ATTACHMENT0+D,de,0),x(be)&&w(de)}t.unbindTexture()}else{let D=r.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(D=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(D,H.__webglTexture),q(D,v),v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)se(C.__webglFramebuffer[he],b,v,r.COLOR_ATTACHMENT0,D,he);else se(C.__webglFramebuffer,b,v,r.COLOR_ATTACHMENT0,D,0);x(v)?w(D):v.mipmaps.length>0&&r.texParameteri(D,r.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&xe(b)},this.updateRenderTargetMipmap=function(b){let v=b.textures;for(let C=0,H=v.length;C<H;C++){let B=v[C];if(x(B)&&B.mipmapsAutoUpdate===!0){let W=S(b),ue=i.get(B).__webglTexture;t.bindTexture(W,ue),w(W),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(b){if(b.samples>0){if(oe(b)===!1){let v=b.textures,C=b.width,H=b.height,B=r.COLOR_BUFFER_BIT,W=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=i.get(b),D=v.length>1;if(D)for(let he=0;he<v.length;he++)t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let he=0;he<v.length;he++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(B|=r.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(B|=r.STENCIL_BUFFER_BIT)),D){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ue.__webglColorRenderbuffer[he]);let be=i.get(v[he]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,be,0)}r.blitFramebuffer(0,0,C,H,0,0,C,H,B,r.NEAREST),c===!0&&(Oe.length=0,Oe.push(r.COLOR_ATTACHMENT0+he),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Oe.push(W),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),D)for(let he=0;he<v.length;he++){t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.RENDERBUFFER,ue.__webglColorRenderbuffer[he]);let be=i.get(v[he]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.TEXTURE_2D,be,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){let v=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[v])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=oe,this.dispose=function(){for(let b of p){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?ne(v):K(v))}p.clear(),h.clear()}}function gy(r,e){return{convert:function(t,i=Ln){let n,a=nt.getTransfer(i);if(t===di)return r.UNSIGNED_BYTE;if(t===vc)return r.UNSIGNED_SHORT_4_4_4_4;if(t===yc)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Cd)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Rd)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===wd)return r.BYTE;if(t===Ad)return r.SHORT;if(t===Pa)return r.UNSIGNED_SHORT;if(t===_c)return r.INT;if(t===un)return r.UNSIGNED_INT;if(t===Wi)return r.FLOAT;if(t===Ei)return r.HALF_FLOAT;if(t===Pd)return r.ALPHA;if(t===Id)return r.RGB;if(t===ji)return r.RGBA;if(t===Mr)return r.DEPTH_COMPONENT;if(t===hn)return r.DEPTH_STENCIL;if(t===Ld)return r.RED;if(t===xc)return r.RED_INTEGER;if(t===In)return r.RG;if(t===bc)return r.RG_INTEGER;if(t===Mc)return r.RGBA_INTEGER;if(t===bo||t===Mo||t===So||t===To)if(a===ct){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===bo)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Mo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===So)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===To)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===bo)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Mo)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===So)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===To)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Sc||t===Tc||t===Ec||t===wc){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===Sc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Tc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Ec)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===wc)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Ac||t===Cc||t===Rc||t===Pc||t===Ic||t===Eo||t===Lc){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===Ac||t===Cc)return a===ct?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===Rc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(t===Pc)return n.COMPRESSED_R11_EAC;if(t===Ic)return n.COMPRESSED_SIGNED_R11_EAC;if(t===Eo)return n.COMPRESSED_RG11_EAC;if(t===Lc)return n.COMPRESSED_SIGNED_RG11_EAC}if(t===Nc||t===Dc||t===Uc||t===Oc||t===Fc||t===zc||t===Bc||t===kc||t===Gc||t===Vc||t===Hc||t===Wc||t===jc||t===Xc){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===Nc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Dc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Uc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Oc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Fc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===zc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Bc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===kc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Gc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Vc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Hc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Wc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===jc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Xc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===qc||t===Yc||t===$c){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===qc)return a===ct?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Yc)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===$c)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Kc||t===Jc||t===wo||t===Zc){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===Kc)return n.COMPRESSED_RED_RGTC1_EXT;if(t===Jc)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===wo)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Zc)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Pn?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var _y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vy=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ha(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mi({vertexShader:_y,fragmentShader:vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new dr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends ui{constructor(e,t){super();let i=this,n=null,a=1,s=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,m=null,p=null,g=typeof XRWebGLBinding<"u",_=new Cu,f={},y=t.getContextAttributes(),x=null,w=null,S=[],M=[],I=new ge,R=null,O=null,U=new Ft;U.viewport=new lt;let $=new Ft;$.viewport=new lt;let k=[U,$],K=new mo,ne=null,pe=null;function ie(q){let T=M.indexOf(q.inputSource);if(T===-1)return;let ce=S[T];ce!==void 0&&(ce.update(q.inputSource,q.frame,l||s),ce.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){n.removeEventListener("select",ie),n.removeEventListener("selectstart",ie),n.removeEventListener("selectend",ie),n.removeEventListener("squeeze",ie),n.removeEventListener("squeezestart",ie),n.removeEventListener("squeezeend",ie),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",Y);for(let q=0;q<S.length;q++){let T=M[q];T!==null&&(M[q]=null,S[q].disconnect(T))}ne=null,pe=null,_.reset();for(let q in f)delete f[q];if(e.setRenderTarget(x),m=null,d=null,h=null,n=null,w=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(I.width,I.height,!1),O!==null){let q=O.camera;q.fov=O.fov,q.zoom=O.zoom,q.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}function Y(q){for(let T=0;T<q.removed.length;T++){let ce=q.removed[T],F=M.indexOf(ce);F>=0&&(M[F]=null,S[F].disconnect(ce))}for(let T=0;T<q.added.length;T++){let ce=q.added[T],F=M.indexOf(ce);if(F===-1){for(let te=0;te<S.length;te++){if(te>=M.length){M.push(ce),F=te;break}if(M[te]===null){M[te]=ce,F=te;break}}if(F===-1)break}let se=S[F];se&&se.connect(ce)}}function _e(q,T){T===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(T.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let T=S[q];return T===void 0&&(T=new lr,S[q]=T),T.getTargetRaySpace()},this.getControllerGrip=function(q){let T=S[q];return T===void 0&&(T=new lr,S[q]=T),T.getGripSpace()},this.getHand=function(q){let T=S[q];return T===void 0&&(T=new lr,S[q]=T),T.getHandSpace()},this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(n,t)),h},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(x=e.getRenderTarget(),n.addEventListener("select",ie),n.addEventListener("selectstart",ie),n.addEventListener("selectend",ie),n.addEventListener("squeeze",ie),n.addEventListener("squeezestart",ie),n.addEventListener("squeezeend",ie),n.addEventListener("end",V),n.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let T=null,ce=null,F=null;y.depth&&(F=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,T=y.stencil?hn:Mr,ce=y.stencil?Pn:un);let se={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(se),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Wt(d.textureWidth,d.textureHeight,{format:ji,type:di,depthTexture:new Hi(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,T),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let T={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(n,t,T),n.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Wt(m.framebufferWidth,m.framebufferHeight,{format:ji,type:di,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await n.requestReferenceSpace(o),Le.setContext(n),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(q){if(n===null)return;let T=q.near,ce=q.far;_.texture!==null&&(_.depthNear>0&&(T=_.depthNear),_.depthFar>0&&(ce=_.depthFar)),K.near=$.near=U.near=T,K.far=$.far=U.far=ce,ne===K.near&&pe===K.far||(n.updateRenderState({depthNear:K.near,depthFar:K.far}),ne=K.near,pe=K.far),K.layers.mask=6|q.layers.mask,U.layers.mask=-5&K.layers.mask,$.layers.mask=-3&K.layers.mask;let F=q.parent,se=K.cameras;_e(K,F);for(let te=0;te<se.length;te++)_e(se[te],F);K.projectionMatrix.copy(U.projectionMatrix),K.projectionMatrixInverse.copy(U.projectionMatrixInverse),O===null&&q.isPerspectiveCamera&&(O={camera:q,fov:q.fov,zoom:q.zoom}),(function(te,fe,xe){xe===null?te.matrix.copy(fe.matrixWorld):(te.matrix.copy(xe.matrixWorld),te.matrix.invert(),te.matrix.multiply(fe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=2*En*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)})(q,K,F)},this.getCamera=function(){return K},this.getFoveation=function(){if(d!==null||m!==null)return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(K)},this.getCameraTexture=function(q){return f[q]};let Se=null,Le=new yp;Le.setAnimationLoop(function(q,T){if(u=T.getViewerPose(l||s),p=T,u!==null){let ce=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let F=!1;ce.length!==K.cameras.length&&(K.cameras.length=0,F=!0);for(let te=0;te<ce.length;te++){let fe=ce[te],xe=null;if(m!==null)xe=m.getViewport(fe);else{let j=h.getViewSubImage(d,fe);xe=j.viewport,te===0&&(e.setRenderTargetTextures(w,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(w))}let Oe=k[te];Oe===void 0&&(Oe=new Ft,Oe.layers.enable(te),Oe.viewport=new lt,k[te]=Oe),Oe.matrix.fromArray(fe.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(fe.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(xe.x,xe.y,xe.width,xe.height),te===0&&(K.matrix.copy(Oe.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),F===!0&&K.cameras.push(Oe)}let se=n.enabledFeatures;if(se&&se.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let te=h.getDepthInformation(ce[0]);te&&te.isValid&&te.texture&&_.init(te,n.renderState)}if(se&&se.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let te=0;te<ce.length;te++){let fe=ce[te].camera;if(fe){let xe=f[fe];xe||(xe=new ha,f[fe]=xe);let Oe=h.getCameraImage(fe);xe.sourceTexture=Oe}}}}for(let ce=0;ce<S.length;ce++){let F=M[ce],se=S[ce];F!==null&&se!==void 0&&se.update(F,T,l||s)}Se&&Se(q,T),T.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:T}),p=null}),this.setAnimationLoop=function(q){Se=q},this.dispose=function(){}}},yy=new je,Ap=new Ye;function xy(r,e){function t(n,a){n.matrixAutoUpdate===!0&&n.updateMatrix(),a.value.copy(n.matrix)}function i(n,a){n.opacity.value=a.opacity,a.color&&n.diffuse.value.copy(a.color),a.emissive&&n.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(n.map.value=a.map,t(a.map,n.mapTransform)),a.alphaMap&&(n.alphaMap.value=a.alphaMap,t(a.alphaMap,n.alphaMapTransform)),a.bumpMap&&(n.bumpMap.value=a.bumpMap,t(a.bumpMap,n.bumpMapTransform),n.bumpScale.value=a.bumpScale,a.side===kt&&(n.bumpScale.value*=-1)),a.normalMap&&(n.normalMap.value=a.normalMap,t(a.normalMap,n.normalMapTransform),n.normalScale.value.copy(a.normalScale),a.side===kt&&n.normalScale.value.negate()),a.displacementMap&&(n.displacementMap.value=a.displacementMap,t(a.displacementMap,n.displacementMapTransform),n.displacementScale.value=a.displacementScale,n.displacementBias.value=a.displacementBias),a.emissiveMap&&(n.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,n.emissiveMapTransform)),a.specularMap&&(n.specularMap.value=a.specularMap,t(a.specularMap,n.specularMapTransform)),a.alphaTest>0&&(n.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,c=s.envMapRotation;o&&(n.envMap.value=o,n.envMapRotation.value.setFromMatrix4(yy.makeRotationFromEuler(c)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&n.envMapRotation.value.premultiply(Ap),n.reflectivity.value=a.reflectivity,n.ior.value=a.ior,n.refractionRatio.value=a.refractionRatio),a.lightMap&&(n.lightMap.value=a.lightMap,n.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,n.lightMapTransform)),a.aoMap&&(n.aoMap.value=a.aoMap,n.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,a){a.color.getRGB(n.fogColor.value,du(r)),a.isFog?(n.fogNear.value=a.near,n.fogFar.value=a.far):a.isFogExp2&&(n.fogDensity.value=a.density)},refreshMaterialUniforms:function(n,a,s,o,c){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?i(n,a):a.isMeshLambertMaterial?(i(n,a),a.envMap&&(n.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(i(n,a),(function(l,u){u.gradientMap&&(l.gradientMap.value=u.gradientMap)})(n,a)):a.isMeshPhongMaterial?(i(n,a),(function(l,u){l.specular.value.copy(u.specular),l.shininess.value=Math.max(u.shininess,1e-4)})(n,a),a.envMap&&(n.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(i(n,a),(function(l,u){l.metalness.value=u.metalness,u.metalnessMap&&(l.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,l.metalnessMapTransform)),l.roughness.value=u.roughness,u.roughnessMap&&(l.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,l.roughnessMapTransform)),u.envMap&&(l.envMapIntensity.value=u.envMapIntensity)})(n,a),a.isMeshPhysicalMaterial&&(function(l,u,h){l.ior.value=u.ior,u.diffuseRoughness>0&&(l.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(l.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,l.diffuseRoughnessMapTransform))),u.sheen>0&&(l.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),l.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(l.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,l.sheenColorMapTransform)),u.sheenRoughnessMap&&(l.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,l.sheenRoughnessMapTransform))),u.clearcoat>0&&(l.clearcoat.value=u.clearcoat,l.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(l.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,l.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(l.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===kt&&l.clearcoatNormalScale.value.negate())),u.dispersion>0&&(l.dispersion.value=u.dispersion),u.retroreflectivity>0&&(l.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(l.iridescence.value=u.iridescence,l.iridescenceIOR.value=u.iridescenceIOR,l.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,l.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(l.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,l.iridescenceMapTransform)),u.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),u.transmission>0&&(l.transmission.value=u.transmission,l.transmissionSamplerMap.value=h.texture,l.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(l.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,l.transmissionMapTransform)),l.thickness.value=u.thickness,u.thicknessMap&&(l.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=u.attenuationDistance,l.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(l.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(l.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=u.specularIntensity,l.specularColor.value.copy(u.specularColor),u.specularColorMap&&(l.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,l.specularColorMapTransform)),u.specularIntensityMap&&(l.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,l.specularIntensityMapTransform))})(n,a,c)):a.isMeshMatcapMaterial?(i(n,a),(function(l,u){u.matcap&&(l.matcap.value=u.matcap)})(n,a)):a.isMeshDepthMaterial?i(n,a):a.isMeshDistanceMaterial?(i(n,a),(function(l,u){let h=e.get(u).light;l.referencePosition.value.setFromMatrixPosition(h.matrixWorld),l.nearDistance.value=h.shadow.camera.near,l.farDistance.value=h.shadow.camera.far})(n,a)):a.isMeshNormalMaterial?i(n,a):a.isLineBasicMaterial?((function(l,u){l.diffuse.value.copy(u.color),l.opacity.value=u.opacity,u.map&&(l.map.value=u.map,t(u.map,l.mapTransform))})(n,a),a.isLineDashedMaterial&&(function(l,u){l.dashSize.value=u.dashSize,l.totalSize.value=u.dashSize+u.gapSize,l.scale.value=u.scale})(n,a)):a.isPointsMaterial?(function(l,u,h,d){l.diffuse.value.copy(u.color),l.opacity.value=u.opacity,l.size.value=u.size*h,l.scale.value=.5*d,u.map&&(l.map.value=u.map,t(u.map,l.uvTransform)),u.alphaMap&&(l.alphaMap.value=u.alphaMap,t(u.alphaMap,l.alphaMapTransform)),u.alphaTest>0&&(l.alphaTest.value=u.alphaTest)})(n,a,s,o):a.isSpriteMaterial?(function(l,u){l.diffuse.value.copy(u.color),l.opacity.value=u.opacity,l.rotation.value=u.rotation,u.map&&(l.map.value=u.map,t(u.map,l.mapTransform)),u.alphaMap&&(l.alphaMap.value=u.alphaMap,t(u.alphaMap,l.alphaMapTransform)),u.alphaTest>0&&(l.alphaTest.value=u.alphaTest)})(n,a):a.isShadowMaterial?(n.color.value.copy(a.color),n.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function by(r,e,t,i){let n={},a={};function s(h,d,m,p){if((function(g,_,f,y){let x=g.value,w=_+"_"+f;if(Array.isArray(x)){y[w]===void 0&&(y[w]=[]);let S=y[w],M=!1;for(let I=0;I<x.length;I++)c(x[I],S,I)===!0&&(M=!0);return M}return c(x,y,w)})(h,d,m,p)===!0){let g=h.__offset,_=h.value;if(Array.isArray(_)){let f=0;for(let y=0;y<_.length;y++){let x=_[y],w=l(x,!0);o(x,h.__data,f),f+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else o(_,h.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,g,h.__data)}}function o(h,d,m){typeof h=="number"||typeof h=="boolean"?d[m]=h:h.isMatrix3?(d[m]=h.elements[0],d[m+1]=h.elements[1],d[m+2]=h.elements[2],d[m+3]=0,d[m+4]=h.elements[3],d[m+5]=h.elements[4],d[m+6]=h.elements[5],d[m+7]=0,d[m+8]=h.elements[6],d[m+9]=h.elements[7],d[m+10]=h.elements[8],d[m+11]=0):ArrayBuffer.isView(h)?d.set(h.subarray(0,d.length-m),m):h.toArray(d,m)}function c(h,d,m){if(d[m]===void 0)return typeof h=="number"||typeof h=="boolean"?d[m]=h:ArrayBuffer.isView(h)?d[m]=h.slice():d[m]=h.clone(),!0;{let p=d[m];if(typeof h=="number"||typeof h=="boolean"){if(p!==h)return d[m]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(p.equals(h)===!1)return p.copy(h),!0}}return!1}function l(h,d){let m={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(m.boundary=4,m.storage=4):h.isVector2?(m.boundary=8,m.storage=8):h.isVector3||h.isColor?(m.boundary=16,m.storage=12):h.isVector4?(m.boundary=16,m.storage=16):h.isMatrix3?(m.boundary=16,m.storage=48):h.isMatrix4?(m.boundary=16,m.storage=64):h.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(m.boundary=16,m.storage=h.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",h),d===!0&&(m.boundary=16,m.storage=16*Math.ceil(m.storage/16)),m}function u(h){let d=h.target;d.removeEventListener("dispose",u),r.deleteBuffer(n[d.id]),delete n[d.id],delete a[d.id]}return{bind:function(h,d){let m=d.program;i.uniformBlockBinding(h,m,n[h.id])},update:function(h,d){let m=n[h.id];m===void 0&&((function(_){let f=_.uniforms,y=0,x=16;for(let S=0,M=f.length;S<M;S++){let I=Array.isArray(f[S])?f[S]:[f[S]];for(let R=0,O=I.length;R<O;R++){let U=I[R],$=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(f[S])||Array.isArray(U.value),K=y;for(let pe=0,ie=$.length;pe<ie;pe++){let V=l($[pe],k),Y=y%x,_e=Y%V.boundary,Se=Y+_e;y+=_e,Se!==0&&x-Se<V.storage&&(y+=x-Se),pe===0&&(K=y),y+=V.storage}let ne=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new ne((y-K)/Float32Array.BYTES_PER_ELEMENT),U.__offset=K}}let w=y%x;w>0&&(y+=x-w),_.__size=y,_.__cache={}})(h),m=(function(_){let f=r.createBuffer(),y=_.__size,x=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,f),r.bufferData(r.UNIFORM_BUFFER,y,x),r.bindBuffer(r.UNIFORM_BUFFER,null),f})(h),n[h.id]=m,h.addEventListener("dispose",u));let p=d.program;i.updateUBOMapping(h,p);let g=e.render.frame;a[h.id]!==g&&((function(_){let f=n[_.id],y=_.uniforms,x=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,f);for(let w=0,S=y.length;w<S;w++){let M=y[w];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)s(M[I],w,I,x);else s(M,w,0,x)}r.bindBuffer(r.UNIFORM_BUFFER,null)})(h),a[h.id]=g)},dispose:function(){for(let h in n)r.deleteBuffer(n[h]);n={},a={}}}}Ap.set(-1,0,0,0,1,0,0,0,1);var My=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function Sy(){return wi===null&&(wi=new cr(My,16,16,In,Ei),wi.name="DFG_LUT",wi.minFilter=ti,wi.magFilter=ti,wi.wrapS=yo,wi.wrapT=yo,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var vp=class{constructor(e={}){let{canvas:t=Bd(),context:i=null,depth:n=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:m=di}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let g=m,_=new Set([Mc,bc,xc]),f=new Set([di,un,Pa,Pn,vc,yc]),y=new Uint32Array(4),x=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},S=null,M=null,I=[],R=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,$=!1,k=null,K=null,ne=null,pe=null;this._outputColorSpace=eu;let ie=0,V=0,Y=null,_e=-1,Se=null,Le=new lt,q=new lt,T=null,ce=new qe(0),F=0,se=t.width,te=t.height,fe=1,xe=null,Oe=null,j=new lt(0,0,se,te),oe=new lt(0,0,se,te),A=!1,Z=new Vi,b=new oa,v=!1,C=!1,H=new je,B=new L,W=new lt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function he(){return Y===null?fe:1}let be,Ae,de,ke,Pe,Ie,at,Ke,we,Ue,$e,rt,ot,st,ut,Fe,tt,Je,Mt,St,ft,vt,ni,z=i;function Ci(E,G){return t.getContext(E,G)}try{let E={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",On,!1),t.addEventListener("webglcontextrestored",Fn,!1),t.addEventListener("webglcontextcreationerror",Pr,!1),z===null){let G="webgl2";if(z=Ci(G,E),z===null)throw Ci(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Un()}catch(E){throw t.removeEventListener("webglcontextlost",On,!1),t.removeEventListener("webglcontextrestored",Fn,!1),t.removeEventListener("webglcontextcreationerror",Pr,!1),We("WebGLRenderer: "+E.message),E}function Un(){be=new U0(z),be.init(),ft=new gy(z,be),Ae=new A0(z,be,e,ft),de=new my(z,be),Ae.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),K=z.createFramebuffer(),ne=z.createFramebuffer(),pe=z.createFramebuffer(),ke=new z0(z),Pe=new ey,Ie=new fy(z,be,de,Pe,Ae,ft,ke),at=new D0(U),Ke=new Hf(z),vt=new E0(z,Ke),we=new O0(z,Ke,ke,vt),Ue=new k0(z,we,Ke,vt,ke),Je=new B0(z,Ae,Ie),ut=new C0(Pe),$e=new Qv(U,at,be,Ae,vt,ut),rt=new xy(U,Pe),ot=new iy,st=new ly(be),tt=new T0(U,at,de,Ue,p,c),Fe=new py(U,Ue,Ae),ni=new by(z,ke,Ae,de),Mt=new w0(z,be,ke),St=new F0(z,be,ke),ke.programs=$e.programs,U.capabilities=Ae,U.extensions=be,U.properties=Pe,U.renderLists=ot,U.shadowMap=Fe,U.state=de,U.info=ke}g!==di&&(O=new V0(g,t.width,t.height,o,n,a));let yt=new Ru(U,z);function On(E){E.preventDefault(),ta("WebGLRenderer: Context Lost."),$=!0}function Fn(){ta("WebGLRenderer: Context Restored."),$=!1;let E=ke.autoReset,G=Fe.enabled,ee=Fe.autoUpdate,ae=Fe.needsUpdate,re=Fe.type;Un(),ke.autoReset=E,Fe.enabled=G,Fe.autoUpdate=ee,Fe.needsUpdate=ae,Fe.type=re}function Pr(E){We("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Oa(E){let G=E.target;G.removeEventListener("dispose",Oa),(function(ee){(function(ae){let re=Pe.get(ae).programs;re!==void 0&&(re.forEach(function(Ee){$e.releaseProgram(Ee)}),ae.isShaderMaterial&&$e.releaseShaderCache(ae))})(ee),Pe.remove(ee)})(G)}function Fa(E,G,ee,ae){k!==null&&E.isNodeMaterial&&k.setObject(ae,E),v===!0&&ut.setState(E,ee,!1),E.transparent===!0&&E.side===Si&&E.forceSinglePass===!1?(E.side=kt,E.needsUpdate=!0,Yi(E,G,ae),E.side=yr,E.needsUpdate=!0,Yi(E,G,ae),E.side=Si):Yi(E,G,ae)}this.xr=yt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(E){E!==void 0&&(fe=E,this.setSize(se,te,!1))},this.getSize=function(E){return E.set(se,te)},this.setSize=function(E,G,ee=!0){yt.isPresenting?Be("WebGLRenderer: Can't change size while VR device is presenting."):(se=E,te=G,t.width=Math.floor(E*fe),t.height=Math.floor(G*fe),ee===!0&&(t.style.width=E+"px",t.style.height=G+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,E,G))},this.getDrawingBufferSize=function(E){return E.set(se*fe,te*fe).floor()},this.setDrawingBufferSize=function(E,G,ee){se=E,te=G,fe=ee,t.width=Math.floor(E*ee),t.height=Math.floor(G*ee),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(g!==di){if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(E||[])}else We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(E){return E.copy(Le)},this.getViewport=function(E){return E.copy(j)},this.setViewport=function(E,G,ee,ae){E.isVector4?j.set(E.x,E.y,E.z,E.w):j.set(E,G,ee,ae),de.viewport(Le.copy(j).multiplyScalar(he()).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,G,ee,ae){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,G,ee,ae),de.scissor(q.copy(oe).multiplyScalar(he()).round())},this.getScissorTest=function(){return A},this.setScissorTest=function(E){de.setScissorTest(A=E)},this.setOpaqueSort=function(E){xe=E},this.setTransparentSort=function(E){Oe=E},this.getClearColor=function(E){return E.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,ee=!0){let ae=0;if(E){let re=!1;if(Y!==null){let Ee=Y.texture.format;re=_.has(Ee)}if(re){let Ee=Y.texture.type,ve=f.has(Ee),P=tt.getClearColor(),N=tt.getClearAlpha(),X=P.r,J=P.g,Te=P.b;ve?(y[0]=X,y[1]=J,y[2]=Te,y[3]=N,z.clearBufferuiv(z.COLOR,0,y)):(x[0]=X,x[1]=J,x[2]=Te,x[3]=N,z.clearBufferiv(z.COLOR,0,x))}else ae|=z.COLOR_BUFFER_BIT}G&&(ae|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(ae|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&z.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),k=E},this.dispose=function(){t.removeEventListener("webglcontextlost",On,!1),t.removeEventListener("webglcontextrestored",Fn,!1),t.removeEventListener("webglcontextcreationerror",Pr,!1),tt.dispose(),ot.dispose(),st.dispose(),Ie.dispose(),Pe.dispose(),at.dispose(),Ue.dispose(),we.dispose(),vt.dispose(),ni.dispose(),$e.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",za),yt.removeEventListener("sessionend",Ba),Ri.stop()},this.renderBufferDirect=function(E,G,ee,ae,re,Ee){G===null&&(G=ue);let ve=re.isMesh&&re.matrixWorld.determinantAffine()<0,P=(function(Ce,Ge,He,Ne,ze){Ge.isScene!==!0&&(Ge=ue),Ie.resetTextureUnits();let Tt=Ge.fog,Fo=Ne.isMeshStandardMaterial||Ne.isMeshLambertMaterial||Ne.isMeshPhongMaterial?Ge.environment:null,Dr=Y===null?U.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:nt.workingColorSpace,Ur=Ne.isMeshStandardMaterial||Ne.isMeshLambertMaterial&&!Ne.envMap||Ne.isMeshPhongMaterial&&!Ne.envMap,_i=at.get(Ne.envMap||Fo,Ur),zn=Ne.vertexColors===!0&&!!He.attributes.color&&He.attributes.color.itemSize===4,Pi=!!He.attributes.tangent&&(!!Ne.normalMap||Ne.anisotropy>0),zo=!!He.morphAttributes.position,Bn=!!He.morphAttributes.normal,tm=!!He.morphAttributes.color,Bo=Ti;Ne.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(Bo=U.toneMapping));let ku=He.morphAttributes.position||He.morphAttributes.normal||He.morphAttributes.color,im=ku!==void 0?ku.length:0,Qe=Pe.get(Ne),Ii=M.state.lights;if(v===!0&&(C===!0||Ce!==Se)){let ht=Ce===Se&&Ne.id===_e;ut.setState(Ne,Ce,ht)}let ri=!1,ko=!1;Ne.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Ii.state.version||ze.isBatchedMesh&&Qe.batching===!1?ri=!0:ze.isBatchedMesh||Qe.batching!==!0?ze.isBatchedMesh&&Qe.batchingColor===!0&&ze._colorsTexture===null||ze.isBatchedMesh&&Qe.batchingColor===!1&&ze._colorsTexture!==null||ze.isInstancedMesh&&Qe.instancing===!1?ri=!0:ze.isInstancedMesh||Qe.instancing!==!0?ze.isSkinnedMesh&&Qe.skinning===!1?ri=!0:ze.isSkinnedMesh||Qe.skinning!==!0?ze.isInstancedMesh&&Qe.instancingColor===!0&&ze.instanceColor===null||ze.isInstancedMesh&&Qe.instancingColor===!1&&ze.instanceColor!==null||ze.isInstancedMesh&&Qe.instancingMorph===!0&&ze.morphTexture===null||ze.isInstancedMesh&&Qe.instancingMorph===!1&&ze.morphTexture!==null||Qe.envMap!==_i||Ne.fog===!0&&Qe.fog!==Tt?ri=!0:Qe.numClippingPlanes===void 0||Qe.numClippingPlanes===ut.numPlanes&&Qe.numIntersection===ut.numIntersection?Qe.vertexAlphas!==zn||Qe.vertexTangents!==Pi||Qe.morphTargets!==zo||Qe.morphNormals!==Bn||Qe.morphColors!==tm||Qe.morphTargetsCount!==im||Qe.numLightProbeGrids!==ka(M.state.lightProbeGridArray)?ri=!0:Qe.outputColorSpace===Dr&&Qe.toneMapping===Bo||(ko=!0):ri=!0:ri=!0:ri=!0:ri=!0:(ri=!0,Qe.__version=Ne.version);let Ki=Qe.currentProgram;ri!==!0&&ko!==!0||(Ki=ko===!0?(function(ht,Jt,ai,Fr,Vu){let vn=Pe.get(ht),Hu=vn.currentProgram.id+","+Fr+","+Vu,zr=vn.programVariants.get(Hu);return zr===void 0?(zr=Yi(ht,Jt,ai),vn.programVariants.set(Hu,zr)):(vn.currentProgram=zr,vn.uniformsList=null,vn.outputColorSpace=Fr,vn.toneMapping=Vu),zr})(Ne,Ge,ze,Dr,Bo):Yi(Ne,Ge,ze),k&&Ne.isNodeMaterial&&k.onUpdateProgram(Ne,Ki,Qe));let Gu=!1,Or=!1,Go=!1,gt=Ki.getUniforms(),$t=Qe.uniforms;if(de.useProgram(Ki.program)&&(Gu=!0,Or=!0,Go=!0),Ne.id!==_e&&(_e=Ne.id,Or=!0),Gu||Se!==Ce){de.buffers.depth.getReversed()&&Ce.reversedDepth!==!0&&(Ce._reversedDepth=!0,Ce.updateProjectionMatrix()),gt.setValue(z,"projectionMatrix",Ce.projectionMatrix),gt.setValue(z,"viewMatrix",Ce.matrixWorldInverse);let ht=gt.map.cameraPosition;ht!==void 0&&ht.setValue(z,B.setFromMatrixPosition(Ce.matrixWorld)),Ae.logarithmicDepthBuffer&&gt.setValue(z,"logDepthBufFC",2/(Math.log(Ce.far+1)/Math.LN2)),(Ne.isMeshPhongMaterial||Ne.isMeshToonMaterial||Ne.isMeshLambertMaterial||Ne.isMeshBasicMaterial||Ne.isMeshStandardMaterial||Ne.isShaderMaterial)&&gt.setValue(z,"isOrthographic",Ce.isOrthographicCamera===!0),Se!==Ce&&(Se=Ce,Or=!0,Go=!0)}if(Qe.needsLights&&(Ii.state.sunShadowMap.length>0&&gt.setValue(z,"sunShadowMap",Ii.state.sunShadowMap,Ie),Ii.state.directionalShadowMap.length>0&&gt.setValue(z,"directionalShadowMap",Ii.state.directionalShadowMap,Ie),Ii.state.spotShadowMap.length>0&&gt.setValue(z,"spotShadowMap",Ii.state.spotShadowMap,Ie),Ii.state.pointShadowMap.length>0&&gt.setValue(z,"pointShadowMap",Ii.state.pointShadowMap,Ie)),ze.isSkinnedMesh){gt.setOptional(z,ze,"bindMatrix"),gt.setOptional(z,ze,"bindMatrixInverse");let ht=ze.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),gt.setValue(z,"boneTexture",ht.boneTexture,Ie))}ze.isBatchedMesh&&(gt.setOptional(z,ze,"batchingTexture"),gt.setValue(z,"batchingTexture",ze._matricesTexture,Ie),gt.setOptional(z,ze,"batchingIdTexture"),gt.setValue(z,"batchingIdTexture",ze._indirectTexture,Ie),gt.setOptional(z,ze,"batchingColorTexture"),ze._colorsTexture!==null&&gt.setValue(z,"batchingColorTexture",ze._colorsTexture,Ie));let Vo=He.morphAttributes;if(Vo.position===void 0&&Vo.normal===void 0&&Vo.color===void 0||Je.update(ze,He,Ki),(Or||Qe.receiveShadow!==ze.receiveShadow)&&(Qe.receiveShadow=ze.receiveShadow,gt.setValue(z,"receiveShadow",ze.receiveShadow)),(Ne.isMeshStandardMaterial||Ne.isMeshLambertMaterial||Ne.isMeshPhongMaterial)&&Ne.envMap===null&&Ge.environment!==null&&($t.envMapIntensity.value=Ge.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=Sy()),Or){if(gt.setValue(z,"toneMappingExposure",U.toneMappingExposure),Qe.needsLights&&(Gt=Go,(Kt=$t).ambientLightColor.needsUpdate=Gt,Kt.lightProbe.needsUpdate=Gt,Kt.sunLights.needsUpdate=Gt,Kt.sunLightShadows.needsUpdate=Gt,Kt.directionalLights.needsUpdate=Gt,Kt.directionalLightShadows.needsUpdate=Gt,Kt.pointLights.needsUpdate=Gt,Kt.pointLightShadows.needsUpdate=Gt,Kt.spotLights.needsUpdate=Gt,Kt.spotLightShadows.needsUpdate=Gt,Kt.rectAreaLights.needsUpdate=Gt,Kt.hemisphereLights.needsUpdate=Gt),Tt&&Ne.fog===!0&&rt.refreshFogUniforms($t,Tt),rt.refreshMaterialUniforms($t,Ne,fe,te,M.state.transmissionRenderTarget[Ce.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let ht=w,Jt=0;for(let ai of M.state.lightProbeGridArray)ai.texture!==null&&(ht.textures[Jt]=ai.texture,ht.min[Jt]=ai.boundingBox.min,ht.max[Jt]=ai.boundingBox.max,ht.resolution[Jt]=ai.resolution,Jt++);for(let ai in ht)ht[ai].length=Jt;$t.probesSH.value=ht.textures,$t.probesMin.value=ht.min,$t.probesMax.value=ht.max,$t.probesResolution.value=ht.resolution}Sr.upload(z,$i(Qe),$t,Ie)}var Kt,Gt;if(Ne.isShaderMaterial&&Ne.uniformsNeedUpdate===!0&&(Sr.upload(z,$i(Qe),$t,Ie),Ne.uniformsNeedUpdate=!1),Ne.isSpriteMaterial&&gt.setValue(z,"center",ze.center),gt.setValue(z,"modelViewMatrix",ze.modelViewMatrix),gt.setValue(z,"normalMatrix",ze.normalMatrix),gt.setValue(z,"modelMatrix",ze.matrixWorld),Ne.uniformsGroups!==void 0){let ht=Ne.uniformsGroups;for(let Jt=0,ai=ht.length;Jt<ai;Jt++){let Fr=ht[Jt];ni.update(Fr,Ki),ni.bind(Fr,Ki)}}return Ki})(E,G,ee,ae,re);de.setMaterial(ae,ve);let N=ee.index,X=1;if(ae.wireframe===!0){if(N=we.getWireframeAttribute(ee),N===void 0)return;X=2}let J=ee.drawRange,Te=ee.attributes.position,Q=J.start*X,De=(J.start+J.count)*X;Ee!==null&&(Q=Math.max(Q,Ee.start*X),De=Math.min(De,(Ee.start+Ee.count)*X)),N!==null?(Q=Math.max(Q,0),De=Math.min(De,N.count)):Te!=null&&(Q=Math.max(Q,0),De=Math.min(De,Te.count));let le=De-Q;if(le<0||le===1/0)return;let ye;vt.setup(re,ae,P,ee,N);let me=Mt;if(N!==null&&(ye=Ke.get(N),me=St,me.setIndex(ye)),re.isMesh)ae.wireframe===!0?(de.setLineWidth(ae.wireframeLinewidth*he()),me.setMode(z.LINES)):me.setMode(z.TRIANGLES);else if(re.isLine){let Ce=ae.linewidth;Ce===void 0&&(Ce=1),de.setLineWidth(Ce*he()),re.isLineSegments?me.setMode(z.LINES):re.isLineLoop?me.setMode(z.LINE_LOOP):me.setMode(z.LINE_STRIP)}else re.isPoints?me.setMode(z.POINTS):re.isSprite&&me.setMode(z.TRIANGLES);if(re.isBatchedMesh)if(be.get("WEBGL_multi_draw"))me.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Ce=re._multiDrawStarts,Ge=re._multiDrawCounts,He=re._multiDrawCount,Ne=N?Ke.get(N).bytesPerElement:1,ze=Pe.get(ae).currentProgram.getUniforms();for(let Tt=0;Tt<He;Tt++)ze.setValue(z,"_gl_DrawID",Tt),me.render(Ce[Tt]/Ne,Ge[Tt])}else if(re.isInstancedMesh)me.renderInstances(Q,le,re.count);else if(ee.isInstancedBufferGeometry){let Ce=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ge=Math.min(ee.instanceCount,Ce);me.renderInstances(Q,le,Ge)}else me.render(Q,le)},this.compile=function(E,G,ee=null){ee===null&&(ee=E),k!==null&&k.renderStart(E,G,ee),M=st.get(ee),M.init(G),R.push(M),ee.traverseVisible(function(re){re.isLight&&re.layers.test(G.layers)&&(M.pushLight(re),re.castShadow&&M.pushShadow(re))}),E!==ee&&E.traverseVisible(function(re){re.isLight&&re.layers.test(G.layers)&&(M.pushLight(re),re.castShadow&&M.pushShadow(re))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),C=this.localClippingEnabled,v=ut.init(this.clippingPlanes,C),v===!0&&ut.setGlobalState(this.clippingPlanes,G),k!==null&&Fe.render(M.state.shadowsArray,ee,G);let ae=new Set;return E.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Ee=re.material;if(Ee)if(Array.isArray(Ee))for(let ve=0;ve<Ee.length;ve++){let P=Ee[ve];Fa(P,ee,G,re),ae.add(P)}else Fa(Ee,ee,G,re),ae.add(Ee)}),M=R.pop(),k!==null&&k.renderEnd(),ae},this.compileAsync=function(E,G,ee=null){let ae=this.compile(E,G,ee);return new Promise(re=>{function Ee(){ae.forEach(function(ve){let P=Pe.get(ve).currentProgram;(P===void 0||P.isReady())&&ae.delete(ve)}),ae.size!==0?setTimeout(Ee,10):re(E)}be.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let qi=null;function za(){Ri.stop()}function Ba(){Ri.start()}let Ri=new yp;function fn(E,G,ee,ae){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)ee=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Ee=G.isArrayCamera?b:Z;if(!E.frustumCulled||E.intersectsFrustum(Ee)){ae&&W.setFromMatrixPosition(E.matrixWorld).applyMatrix4(H);let ve=Ue.update(E),P=E.material;P.visible&&S.push(E,ve,P,ee,W.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let Ee=G.isArrayCamera?b:Z;if(!E.frustumCulled||E.intersectsFrustum(Ee)){let ve=Ue.update(E),P=E.material;if(ae&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),W.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),W.copy(ve.boundingSphere.center)),W.applyMatrix4(E.matrixWorld).applyMatrix4(H)),Array.isArray(P)){let N=ve.groups;for(let X=0,J=N.length;X<J;X++){let Te=N[X],Q=P[Te.materialIndex];Q&&Q.visible&&S.push(E,ve,Q,ee,W.z,Te,G)}}else P.visible&&S.push(E,ve,P,ee,W.z,null,G)}}}let re=E.children;for(let Ee=0,ve=re.length;Ee<ve;Ee++)fn(re[Ee],G,ee,ae)}function Ir(E,G,ee,ae){let{opaque:re,transmissive:Ee,transparent:ve}=E;M.setupLightsView(ee),v===!0&&ut.setGlobalState(U.clippingPlanes,ee),ae&&de.viewport(Le.copy(ae)),re.length>0&&gi(re,G,ee),Ee.length>0&&gi(Ee,G,ee),ve.length>0&&gi(ve,G,ee),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function gn(E,G,ee,ae){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ae.id]===void 0){let Te=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ae.id]=new Wt(1,1,{generateMipmaps:!0,type:Te?Ei:di,minFilter:cn,samples:Math.max(4,Ae.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let re=M.state.transmissionRenderTarget[ae.id],Ee=ae.viewport||Le;re.setSize(Ee.z*U.transmissionResolutionScale,Ee.w*U.transmissionResolutionScale);let ve=U.getRenderTarget(),P=U.getActiveCubeFace(),N=U.getActiveMipmapLevel();U.setRenderTarget(re),U.getClearColor(ce),F=U.getClearAlpha(),F<1&&U.setClearColor(16777215,.5),U.clear(),D&&tt.render(ee);let X=U.toneMapping;U.toneMapping=Ti;let J=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),M.setupLightsView(ae),v===!0&&ut.setGlobalState(U.clippingPlanes,ae),gi(E,ee,ae),Ie.updateMultisampleRenderTarget(re),Ie.updateRenderTargetMipmap(re),be.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Q=0,De=G.length;Q<De;Q++){let le=G[Q],{object:ye,geometry:me,material:Ce,group:Ge}=le;if(Ce.side===Si&&ye.layers.test(ae.layers)){let He=Ce.side;Ce.side=kt,Ce.needsUpdate=!0,_n(ye,ee,ae,me,Ce,Ge),Ce.side=He,Ce.needsUpdate=!0,Te=!0}}Te===!0&&(Ie.updateMultisampleRenderTarget(re),Ie.updateRenderTargetMipmap(re))}U.setRenderTarget(ve,P,N),U.setClearColor(ce,F),J!==void 0&&(ae.viewport=J),U.toneMapping=X}function gi(E,G,ee){let ae=G.isScene===!0?G.overrideMaterial:null;for(let re=0,Ee=E.length;re<Ee;re++){let ve=E[re],{object:P,geometry:N,group:X}=ve,J=ve.material;J.allowOverride===!0&&ae!==null&&(J=ae),P.layers.test(ee.layers)&&_n(P,G,ee,N,J,X)}}function _n(E,G,ee,ae,re,Ee){k!==null&&re.isNodeMaterial&&k.setObject(E,re),E.onBeforeRender(U,G,ee,ae,re,Ee),E.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),re.onBeforeRender(U,G,ee,ae,E,Ee),re.transparent===!0&&re.side===Si&&re.forceSinglePass===!1?(re.side=kt,re.needsUpdate=!0,U.renderBufferDirect(ee,G,ae,re,E,Ee),re.side=yr,re.needsUpdate=!0,U.renderBufferDirect(ee,G,ae,re,E,Ee),re.side=Si):U.renderBufferDirect(ee,G,ae,re,E,Ee),E.onAfterRender(U,G,ee,ae,re,Ee)}function ka(E){let G=0;for(let ee of E)ee.texture!==null&&G++;return G}function Yi(E,G,ee){G.isScene!==!0&&(G=ue);let ae=Pe.get(E),re=M.state.lights,Ee=M.state.shadowsArray,ve=re.state.version,P=$e.getParameters(E,re.state,Ee,G,ee,M.state.lightProbeGridArray),N=$e.getProgramCacheKey(P),X=ae.programs;ae.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,ae.fog=G.fog;let J=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;ae.envMap=at.get(E.envMap||ae.environment,J),ae.envMapRotation=ae.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,X===void 0&&(E.addEventListener("dispose",Oa),X=new Map,ae.programs=X,ae.programVariants=new Map);let Te=X.get(N);if(Te!==void 0){if(ae.currentProgram===Te&&ae.lightsStateVersion===ve)return Lr(E,P),Te}else P.uniforms=$e.getUniforms(E),k!==null&&E.isNodeMaterial&&k.build(E,ee,P),E.onBeforeCompile(P,U),Te=$e.acquireProgram(P,N),X.set(N,Te),ae.uniforms=P.uniforms;let Q=ae.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Q.clippingPlanes=ut.uniform),Lr(E,P),ae.needsLights=(function(De){return De.isMeshLambertMaterial||De.isMeshToonMaterial||De.isMeshPhongMaterial||De.isMeshStandardMaterial||De.isShadowMaterial||De.isShaderMaterial&&De.lights===!0})(E),ae.lightsStateVersion=ve,ae.needsLights&&(Q.ambientLightColor.value=re.state.ambient,Q.lightProbe.value=re.state.probe,Q.sunLights.value=re.state.sun,Q.sunLightShadows.value=re.state.sunShadow,Q.directionalLights.value=re.state.directional,Q.directionalLightShadows.value=re.state.directionalShadow,Q.spotLights.value=re.state.spot,Q.spotLightShadows.value=re.state.spotShadow,Q.rectAreaLights.value=re.state.rectArea,Q.ltc_1.value=re.state.rectAreaLTC1,Q.ltc_2.value=re.state.rectAreaLTC2,Q.pointLights.value=re.state.point,Q.pointLightShadows.value=re.state.pointShadow,Q.hemisphereLights.value=re.state.hemi,Q.sunShadowMatrix.value=re.state.sunShadowMatrix,Q.sunShadowCascade.value=re.state.sunShadowCascade,Q.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Q.spotLightMatrix.value=re.state.spotLightMatrix,Q.spotLightMap.value=re.state.spotLightMap,Q.pointShadowMatrix.value=re.state.pointShadowMatrix),ae.numLightProbeGrids=ka(M.state.lightProbeGridArray),ae.currentProgram=Te,ae.uniformsList=null,Te}function $i(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=Sr.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Lr(E,G){let ee=Pe.get(E);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function Nr(E){let G=Pe.get(E);return G.__readFormat===E.format&&G.__readType===E.type||(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=Ae.textureFormatReadable(E.format),G.__typeReadable=Ae.textureTypeReadable(E.type)),G}Ri.setAnimationLoop(function(E){qi&&qi(E)}),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(E){qi=E,yt.setAnimationLoop(E),E===null?Ri.stop():Ri.start()},yt.addEventListener("sessionstart",za),yt.addEventListener("sessionend",Ba),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0)return void We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if($===!0)return;k!==null&&k.renderStart(E,G);let ee=yt.enabled===!0&&yt.isPresenting===!0,ae=O!==null&&(Y===null||ee)&&O.begin(U,Y);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),yt.enabled!==!0||yt.isPresenting!==!0||O!==null&&O.isCompositing()!==!1||(yt.cameraAutoUpdate===!0&&yt.updateCamera(G),G=yt.getCamera()),E.isScene===!0&&E.onBeforeRender(U,E,G,Y),M=st.get(E,R.length),M.init(G),M.state.textureUnits=Ie.getTextureUnits(),R.push(M),H.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?b.setFromArrayCamera(G):Z.setFromProjectionMatrix(H,su,G.reversedDepth),C=this.localClippingEnabled,v=ut.init(this.clippingPlanes,C),S=ot.get(E,I.length),S.init(),I.push(S),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Ee=U.xr.getDepthSensingMesh();Ee!==null&&fn(Ee,G,-1/0,U.sortObjects)}fn(E,G,0,U.sortObjects),S.finish(),k!==null&&k.updateLights(M.state.lightsArray),U.sortObjects===!0&&S.sort(xe,Oe),D=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,D&&tt.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),v===!0&&ut.beginShadows();let re=M.state.shadowsArray;if(Fe.render(re,E,G),v===!0&&ut.endShadows(),(ae&&O.hasRenderPass())===!1){let Ee=S.opaque,ve=S.transmissive;if(M.setupLights(),G.isArrayCamera){let P=G.cameras;if(ve.length>0)for(let N=0,X=P.length;N<X;N++)gn(Ee,ve,E,P[N]);D&&tt.render(E);for(let N=0,X=P.length;N<X;N++){let J=P[N];Ir(S,E,J,J.viewport)}}else ve.length>0&&gn(Ee,ve,E,G),D&&tt.render(E),Ir(S,E,G)}Y!==null&&V===0&&(Ie.updateMultisampleRenderTarget(Y),Ie.updateRenderTargetMipmap(Y)),ae&&O.end(U),E.isScene===!0&&E.onAfterRender(U,E,G),vt.resetDefaultState(),_e=-1,Se=null,R.pop(),R.length>0?(M=R[R.length-1],Ie.setTextureUnits(M.state.textureUnits),v===!0&&ut.setGlobalState(U.clippingPlanes,M.state.camera)):M=null,I.pop(),S=I.length>0?I[I.length-1]:null,k!==null&&k.renderEnd()},this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(E,G,ee){let ae=Pe.get(E);ae.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Pe.get(E.texture).__webglTexture=G,Pe.get(E.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ee,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let ee=Pe.get(E);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,ee=0){Y=E,ie=G,V=ee;let ae=null,re=!1,Ee=!1;if(E){let ve=Pe.get(E);if(ve.__useDefaultFramebuffer!==void 0)return de.bindFramebuffer(z.FRAMEBUFFER,ve.__webglFramebuffer),Le.copy(E.viewport),q.copy(E.scissor),T=E.scissorTest,de.viewport(Le),de.scissor(q),de.setScissorTest(T),void(_e=-1);if(ve.__webglFramebuffer===void 0)Ie.setupRenderTarget(E);else if(ve.__hasExternalTextures)Ie.rebindTextures(E,Pe.get(E.texture).__webglTexture,Pe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let X=E.depthTexture;if(ve.__boundDepthTexture!==X){if(X!==null&&Pe.has(X)&&(E.width!==X.image.width||E.height!==X.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(E)}}let P=E.texture;(P.isData3DTexture||P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Ee=!0);let N=Pe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(ae=Array.isArray(N[G])?N[G][ee]:N[G],re=!0):ae=E.samples>0&&Ie.useMultisampledRTT(E)===!1?Pe.get(E).__webglMultisampledFramebuffer:Array.isArray(N)?N[ee]:N,Le.copy(E.viewport),q.copy(E.scissor),T=E.scissorTest}else Le.copy(j).multiplyScalar(fe).floor(),q.copy(oe).multiplyScalar(fe).floor(),T=A;if(ee!==0&&(ae=K),de.bindFramebuffer(z.FRAMEBUFFER,ae)&&de.drawBuffers(E,ae),de.viewport(Le),de.scissor(q),de.setScissorTest(T),re){let ve=Pe.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,ve.__webglTexture,ee)}else if(Ee){let ve=G;for(let P=0;P<E.textures.length;P++){let N=Pe.get(E.textures[P]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+P,N.__webglTexture,ee,ve)}}else if(E!==null&&ee!==0){let ve=Pe.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,ee)}_e=-1},this.readRenderTargetPixels=function(E,G,ee,ae,re,Ee,ve,P=0){if(!E||!E.isWebGLRenderTarget)return void We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let N=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(N=N[ve],Array.isArray(N)&&(N=N[0])),N){de.bindFramebuffer(z.FRAMEBUFFER,N);try{let X=E.textures[P],J=X.format,Te=X.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+P);let Q=Nr(X);if(Q.__formatReadable===!1)return void We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Q.__typeReadable===!1)return void We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");G>=0&&G<=E.width-ae&&ee>=0&&ee<=E.height-re&&z.readPixels(G,ee,ae,re,ft.convert(J),ft.convert(Te),Ee)}finally{let X=Y!==null?Pe.get(Y).__webglFramebuffer:null;de.bindFramebuffer(z.FRAMEBUFFER,X)}}},this.readRenderTargetPixelsAsync=async function(E,G,ee,ae,re,Ee,ve,P=0){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let N=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(N=N[ve],Array.isArray(N)&&(N=N[0])),N){if(G>=0&&G<=E.width-ae&&ee>=0&&ee<=E.height-re){de.bindFramebuffer(z.FRAMEBUFFER,N);let X=E.textures[P],J=X.format,Te=X.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+P);let Q=Nr(X);if(Q.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Q.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,De),z.bufferData(z.PIXEL_PACK_BUFFER,Ee.byteLength,z.STREAM_READ),z.readPixels(G,ee,ae,re,ft.convert(J),ft.convert(Te),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let le=Y!==null?Pe.get(Y).__webglFramebuffer:null;de.bindFramebuffer(z.FRAMEBUFFER,le);let ye=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Gd(z,ye,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,De),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ee),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(De),z.deleteSync(ye),Ee}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,G=null,ee=0){let ae=Math.pow(2,-ee),re=Math.floor(E.image.width*ae),Ee=Math.floor(E.image.height*ae),ve=G!==null?G.x:0,P=G!==null?G.y:0;Ie.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,ee,0,0,ve,P,re,Ee),de.unbindTexture()},this.copyTextureToTexture=function(E,G,ee=null,ae=null,re=0,Ee=0){let ve,P,N,X,J,Te,Q,De,le,ye=E.isCompressedTexture?E.mipmaps[Ee]:E.image;if(ee!==null)ve=ee.max.x-ee.min.x,P=ee.max.y-ee.min.y,N=ee.isBox3?ee.max.z-ee.min.z:1,X=ee.min.x,J=ee.min.y,Te=ee.isBox3?ee.min.z:0;else{let _i=Math.pow(2,-re);ve=Math.floor(ye.width*_i),P=Math.floor(ye.height*_i),N=E.isDataArrayTexture?ye.depth:E.isData3DTexture?Math.floor(ye.depth*_i):1,X=0,J=0,Te=0}ae!==null?(Q=ae.x,De=ae.y,le=ae.z):(Q=0,De=0,le=0);let me=ft.convert(G.format),Ce=ft.convert(G.type),Ge;G.isData3DTexture?(Ie.setTexture3D(G,0),Ge=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ie.setTexture2DArray(G,0),Ge=z.TEXTURE_2D_ARRAY):(Ie.setTexture2D(G,0),Ge=z.TEXTURE_2D),de.activeTexture(z.TEXTURE0),de.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),de.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),de.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let He=de.getParameter(z.UNPACK_ROW_LENGTH),Ne=de.getParameter(z.UNPACK_IMAGE_HEIGHT),ze=de.getParameter(z.UNPACK_SKIP_PIXELS),Tt=de.getParameter(z.UNPACK_SKIP_ROWS),Fo=de.getParameter(z.UNPACK_SKIP_IMAGES);de.pixelStorei(z.UNPACK_ROW_LENGTH,ye.width),de.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ye.height),de.pixelStorei(z.UNPACK_SKIP_PIXELS,X),de.pixelStorei(z.UNPACK_SKIP_ROWS,J),de.pixelStorei(z.UNPACK_SKIP_IMAGES,Te);let Dr=E.isDataArrayTexture||E.isData3DTexture,Ur=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let _i=Pe.get(E),zn=Pe.get(G),Pi=Pe.get(_i.__renderTarget),zo=Pe.get(zn.__renderTarget);de.bindFramebuffer(z.READ_FRAMEBUFFER,Pi.__webglFramebuffer),de.bindFramebuffer(z.DRAW_FRAMEBUFFER,zo.__webglFramebuffer);for(let Bn=0;Bn<N;Bn++)Dr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.get(E).__webglTexture,re,Te+Bn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.get(G).__webglTexture,Ee,le+Bn)),z.blitFramebuffer(X,J,X+ve,J+P,Q,De,Q+ve,De+P,z.DEPTH_BUFFER_BIT,z.NEAREST);de.bindFramebuffer(z.READ_FRAMEBUFFER,null),de.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(re!==0||E.isRenderTargetTexture||Pe.has(E)){let _i=Pe.get(E),zn=Pe.get(G);de.bindFramebuffer(z.READ_FRAMEBUFFER,ne),de.bindFramebuffer(z.DRAW_FRAMEBUFFER,pe);for(let Pi=0;Pi<N;Pi++)Dr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_i.__webglTexture,re,Te+Pi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_i.__webglTexture,re),Ur?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zn.__webglTexture,Ee,le+Pi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,zn.__webglTexture,Ee),re!==0?z.blitFramebuffer(X,J,X+ve,J+P,Q,De,Q+ve,De+P,z.COLOR_BUFFER_BIT,z.NEAREST):Ur?z.copyTexSubImage3D(Ge,Ee,Q,De,le+Pi,X,J,ve,P):z.copyTexSubImage2D(Ge,Ee,Q,De,X,J,ve,P);de.bindFramebuffer(z.READ_FRAMEBUFFER,null),de.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ur?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ge,Ee,Q,De,le,ve,P,N,me,Ce,ye.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Ge,Ee,Q,De,le,ve,P,N,me,ye.data):z.texSubImage3D(Ge,Ee,Q,De,le,ve,P,N,me,Ce,ye):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ee,Q,De,ve,P,me,Ce,ye.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ee,Q,De,ye.width,ye.height,me,ye.data):z.texSubImage2D(z.TEXTURE_2D,Ee,Q,De,ve,P,me,Ce,ye);de.pixelStorei(z.UNPACK_ROW_LENGTH,He),de.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ne),de.pixelStorei(z.UNPACK_SKIP_PIXELS,ze),de.pixelStorei(z.UNPACK_SKIP_ROWS,Tt),de.pixelStorei(z.UNPACK_SKIP_IMAGES,Fo),Ee===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&z.generateMipmap(Ge),de.unbindTexture()},this.initRenderTarget=function(E){Pe.get(E).__webglFramebuffer===void 0&&Ie.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ie.setTextureCube(E,0):E.isData3DTexture?Ie.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ie.setTexture2DArray(E,0):Ie.setTexture2D(E,0),de.unbindTexture()},this.resetState=function(){ie=0,V=0,Y=null,de.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return su}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Do={metal:"duro",vidrio:"duro",porcelana:"duro",plastico:"duro",madera:"duro",hule:"blando",papel:"blando",tela:"blando",granos:"blando",agua:"fluido",gas:"fluido",fuego:"fuego",cerillo:"fuego",pantalla:"pantalla"},Xi={"golpe suave":{clase:"efecto",prioridad:2,cada:120},golpe:{clase:"efecto",prioridad:3,cada:120},clic:{clase:"efecto",prioridad:3,cada:90},tocar:{clase:"efecto",prioridad:1,cada:90},raspar:{clase:"efecto",prioridad:3,cada:200},encender:{clase:"efecto",prioridad:4,cada:300},apagar:{clase:"efecto",prioridad:3,cada:300},gotear:{clase:"efecto",prioridad:2,cada:150},burbuja:{clase:"efecto",prioridad:1,cada:120},chapotear:{clase:"efecto",prioridad:2,cada:200},derramar:{clase:"efecto",prioridad:3,cada:300},crujir:{clase:"efecto",prioridad:4,cada:300},romper:{clase:"efecto",prioridad:5,cada:500},doblar:{clase:"efecto",prioridad:2,cada:150},estirar:{clase:"efecto",prioridad:2,cada:150},apretar:{clase:"efecto",prioridad:2,cada:150},sacudir:{clase:"efecto",prioridad:2,cada:200},aviso:{clase:"aviso",prioridad:5,cada:300},girar:{clase:"continuo",prioridad:1,cada:0},deslizar:{clase:"continuo",prioridad:1,cada:0},frotar:{clase:"continuo",prioridad:1,cada:0},verter:{clase:"continuo",prioridad:2,cada:0},burbujear:{clase:"continuo",prioridad:1,cada:0},sisear:{clase:"continuo",prioridad:2,cada:0},arder:{clase:"continuo",prioridad:1,cada:0}},Ty=4,Ey=2,Cp=500,wy=.02,Ay=1.5,Pu=r=>r.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim().replace(/\s+/g," ");function dn(r){let[e,t]=typeof r=="string"?r.split("·").map(Pu):[Pu(r?.material||""),Pu(r?.accion||"")];if(!Do[e])throw new Error(`Caquiztli: material desconocido «${e}» (en «${typeof r=="string"?r:JSON.stringify(r)}»). Hay: ${Object.keys(Do).join(", ")}`);if(!Xi[t])throw new Error(`Caquiztli: acción desconocida «${t}» (en «${typeof r=="string"?r:JSON.stringify(r)}»). Hay: ${Object.keys(Xi).join(", ")}`);return{material:e,accion:t}}var Rp=r=>Xi[r]?.clase||"efecto";function Cy(r){let e=2166136261;for(let t=0;t<r.length;t++)e^=r.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}var Ry=new Set(["microscopio"]);function Py(r,e,t){let[i,n]=r.split("/");if(!n||!Ry.has(i))return null;let a=t.filter(c=>c.origen===`${i}/${n.split(".")[0]}`&&c.accion===e.accion),s=a.filter(c=>c.archivo.startsWith("kit/")),o=Rp(e.accion)==="continuo";return Pp(e,o?a.filter(c=>!s.includes(c)):s.length?s:a)}function Iy(r,e){return e.accion!==r.accion?-1:e.material===r.material?4:Do[e.material]===Do[r.material]?2:0}function Pp(r,e){let t=null,i=-1,n=-1;for(let a of e){let s=Iy(r,a);if(s<0)continue;let o=Cy(r.material+"|"+r.accion+"|"+a.archivo);(s>i||s===i&&o>n)&&(t=a,i=s,n=o)}return t?{s:t,p:i}:null}function Ip(r,e,t=[]){let i=new Set(t),n=e.filter(o=>!i.has(o.archivo)),a={},s={};for(let o of Object.keys(r).sort()){let c=dn(r[o]),l=Pp(c,n),u=Py(o,c,n),h=u&&l?.s.origen!==u.s.origen?u:l;a[o]=h?{archivo:h.s.archivo,material:c.material,accion:c.accion,clase:Rp(c.accion),puntos:h.p,comparte:!1}:null,h&&(s[h.s.archivo]=(s[h.s.archivo]||0)+1)}for(let o of Object.values(a))o&&(o.comparte=s[o.archivo]>1);return a}function Lp({reloj:r,encendido:e=()=>!0}){let t=[],i=[],n={},a=[],s={},o={},c=null,l=()=>null,u=new Map,h=()=>{let p=null;try{p=l()??null}catch{}return p!==null&&u.set(p,r()),p},d=p=>{let g=h();p.paso=g;let _=[...u].filter(([f,y])=>f!==g&&p.t-y<=Ay).map(([f])=>f);return _.length&&(p.recientes=_),t.push(p),t.length>Cp&&t.splice(0,t.length-Cp),p},m=p=>{for(let g=i.length-1;g>=0;g--)i[g].fin<=p&&i.splice(g,1);for(;c&&c.fin<=p;){c=null;let g=a.shift();g&&(c={...g,fin:Math.max(p,g.desde)+g.dura},d({t:p,evento:g.evento,clase:"aviso",sonido:g.sonido,sono:!0,motivo:"en_cola"}),g.alSonar?.())}};return{pedir(p,{sonido:g,accion:_,dura:f=.3,cada:y,declarado:x=!0,alSonar:w}){let S=r(),M=Xi[_]||Xi.golpe,I=M.clase;m(S);let R={t:S,evento:p,clase:I,sonido:g,sono:!1,motivo:null};if(!x)return R.motivo="no_declarado",d(R);if(!g)return R.motivo="sin_sonido",d(R);if(!e())return R.motivo="apagado",d(R);if(I==="continuo"){let U=s[p];return s[p]=S,R.sono=!0,U!==void 0&&S-U<.25?R:d(R)}let O=(y??M.cada)/1e3;if(n[p]!==void 0&&S-n[p]<O)return R.motivo="repetido",d(R);if(I==="aviso")return c?a.length>=Ey?(R.motivo="cola_llena",d(R)):(a.push({evento:p,sonido:g,dura:f,desde:S,alSonar:w}),n[p]=S,R.motivo="espera",d(R)):(c={evento:p,fin:S+f},n[p]=S,R.sono=!0,d(R));if(i.length>=Ty){let U=0;for(let $=1;$<i.length;$++)i[$].prioridad<i[U].prioridad&&(U=$);if(i[U].prioridad>=M.prioridad)return R.motivo="lleno",d(R);d({t:S,evento:i[U].evento,clase:"efecto",sonido:i[U].sonido,sono:!1,motivo:"cortado"}),i.splice(U,1)}return i.push({evento:p,sonido:g,prioridad:M.prioridad,fin:S+f}),n[p]=S,R.sono=!0,d(R)},nivel(p,{sonido:g,accion:_,nivel:f}){let y=r(),x=Number.isFinite(f)?Math.min(1,Math.max(0,f)):0,w=o[p]||0,S=Xi[_]?.clase||"continuo",M=x>wy;if(o[p]=M?x:0,M&&!w){let I={t:y,evento:p,clase:S,sonido:g,sono:!1,motivo:null,nivel:+x.toFixed(3)};g?e()?I.sono=!0:I.motivo="apagado":I.motivo="sin_sonido",d(I)}else!M&&w&&d({t:y,evento:p,clase:S,sonido:g,sono:!1,motivo:"termina",nivel:0});return M&&g&&e()?x:0},ponerPaso(p){l=typeof p=="function"?p:()=>null},marcarPaso(){h()},sonando(){return m(r()),{efectos:i.length,aviso:c?.evento||null,cola:a.length}},registro:()=>t.slice(),vaciar(){t=[]}}}function Np(r,e,t,i,n){let[a,s,o,c]=i,l=Number.isFinite(e)?e:0,u=o===a?l>=o?1:0:Math.min(1,Math.max(0,(l-a)/(o-a))),h=s+(c-s)*u;if(n==="continuo")return{nivel:Math.min(1,Math.max(0,h)),golpes:0};if(!(h>0)||!(t>0))return r.acum=0,{nivel:0,golpes:0};r.acum+=Math.min(h*t,4);let d=Math.floor(r.acum+1e-9);return r.acum=Math.max(0,r.acum-d),{nivel:0,golpes:d}}var Yt={"microscopio/macro.gira":"metal · girar","microscopio/micro.gira":"metal · girar","microscopio/revolver.encaja":"metal · clic","microscopio/revolver.gira":"metal · girar","microscopio/carro.desliza":"metal · deslizar","microscopio/pinza.cierra":"metal · golpe","microscopio/interruptor.cambia":"plastico · clic","microscopio/luz.gira":"plastico · girar","microscopio/diafragma.desliza":"metal · deslizar","microscopio/laminilla.toca":"vidrio · golpe suave","microscopio/objetivo.cruje":"vidrio · crujir","microscopio/aceite.gotea":"agua · gotear","microscopio/gotero.asienta":"hule · golpe suave","microscopio/papel.toma":"papel · golpe suave","microscopio/papel.frota":"papel · frotar","estereoscopio/enfoque.gira":"plastico · girar","estereoscopio/selector.encaja":"plastico · clic","estereoscopio/tubos.desliza":"plastico · deslizar","estereoscopio/dioptrias.gira":"plastico · girar","estereoscopio/interruptor.cambia":"hule · clic","estereoscopio/placa.asienta":"plastico · golpe suave","estereoscopio/pinzas.cierra":"metal · golpe","mechero/cerillo.sale":"madera · deslizar","mechero/cerillo.raspa":"cerillo · raspar","mechero/cerillo.prende":"cerillo · encender","mechero/cerillo.cae":"madera · golpe suave","mechero/llave.gira":"metal · girar","mechero/llave.tope":"metal · golpe","mechero/collarin.gira":"metal · girar","mechero/collarin.tope":"metal · golpe","mechero/flama.enciende":"fuego · encender","mechero/flama.llamarada":"fuego · encender","mechero/flama.cala":"fuego · encender","mechero/manguera.desliza":"hule · deslizar","mechero/manguera.revisa":"hule · golpe suave","mechero/manguera.conecta":"hule · golpe suave","mechero/manguera.saca":"hule · golpe suave","mechero/fuga.sisea":"gas · sisear","mechero/sonda.mueve":"metal · clic","mechero/pinzas-crisol.cierra":"metal · golpe","mechero/capsula.asienta":"porcelana · golpe suave","mechero/capsula.cae":"porcelana · golpe","mechero/capsula.limpia":"papel · frotar","mechero/pinza-madera.cierra":"madera · golpe","mechero/pinza-madera.suelta":"madera · golpe suave","mechero/tubo.sale":"vidrio · golpe suave","mechero/tubo.asienta":"vidrio · golpe suave","mechero/tubo.hierve":"agua · burbujear","mechero/tubo.proyecta":"agua · burbuja","mechero/error.avisa":"pantalla · aviso","mechero/preparar.marca":"pantalla · tocar","mechero/gas.sale":"gas · sisear","mechero/flama.arde":"fuego · arder","mechero/alambre.chasquea":"metal · clic","separacion/error.avisa":"pantalla · aviso","separacion/pesa.encaja":"metal · clic","separacion/cuchara.toma":"granos · crujir","separacion/polvo.cae":"granos · verter","separacion/polvo.recoge":"granos · crujir","separacion/papel.vacia":"granos · verter","separacion/papel.llega":"papel · golpe suave","separacion/papel.dobla":"papel · doblar","separacion/papel.embudo":"papel · golpe suave","separacion/papel.moja":"agua · gotear","separacion/papel.tira":"papel · golpe suave","separacion/piseta.chorrea":"agua · verter","separacion/piseta.asienta":"plastico · golpe suave","separacion/probeta.asienta":"vidrio · golpe suave","separacion/probeta.tira":"agua · derramar","separacion/vaso.asienta":"vidrio · golpe suave","separacion/agua.vierte":"agua · verter","separacion/filtro.gota":"agua · gotear","separacion/agitador.mueve":"vidrio · frotar","separacion/agitador.guia":"vidrio · golpe suave","separacion/tela.pone":"metal · golpe suave","separacion/capsula.asienta":"porcelana · golpe suave","separacion/capsula.hierve":"agua · burbujear","separacion/capsula.rompe":"porcelana · romper","separacion/sal.chisporrotea":"granos · crujir","separacion/pinzas.cierra":"metal · golpe","separacion/pinzas.borde":"metal · golpe suave","balanza/pesa.desliza":"metal · deslizar","balanza/pesa.diente":"metal · clic","balanza/pesa.encaja":"metal · clic","balanza/perilla.gira":"metal · girar","balanza/perilla.tope":"metal · golpe","balanza/fiel.tope":"metal · golpe","balanza/muestra.pone":"metal · golpe suave","balanza/muestra.quita":"metal · golpe suave","balanza/recipiente.pone":"vidrio · golpe suave","balanza/base.asienta":"metal · golpe suave","balanza/base.golpe":"metal · golpe","balanza/base.recarga":"metal · golpe","balanza/base.cruje":"metal · crujir","balanza/pano.frota":"tela · frotar","termometro/agua.sirve":"agua · chapotear","termometro/agua.hierve":"agua · burbujear","termometro/agua.chasquea":"agua · burbuja","termometro/vaso.cambia":"vidrio · golpe suave","termometro/vaso.estrella":"vidrio · romper","termometro/termometro.asienta":"vidrio · golpe suave","termometro/termometro.sumerge":"agua · chapotear","termometro/termometro.fondo":"vidrio · golpe suave","termometro/termometro.estrella":"vidrio · romper","termometro/pinza.diente":"metal · clic","termometro/pinza.abajo":"metal · golpe","termometro/lectura.paralaje":"pantalla · aviso","termometro/minuto.marca":"pantalla · tocar","dinamometro-molde/objeto.cuelga":"metal · estirar","dinamometro-molde/objeto.platillo":"metal · golpe suave","dinamometro-molde/objeto.mesa":"metal · golpe suave","dinamometro-molde/pesa.encaja":"metal · clic","dinamometro-molde/pesa.diente":"metal · clic","dinamometro-molde/marca.corre":"pantalla · tocar","dinamometro-molde/tuerca.diente":"metal · clic","dinamometro-molde/resorte.tope":"metal · golpe","dinamometro-molde/lectura.bien":"metal · clic","dinamometro-molde/lectura.mira":"pantalla · tocar","dinamometro/objeto.cuelga":"metal · estirar","dinamometro/objeto.platillo":"metal · golpe suave","dinamometro/objeto.mesa":"metal · golpe suave","dinamometro/resorte.suelta":"metal · estirar","dinamometro/resorte.tope":"metal · golpe","dinamometro/fiel.tope":"metal · golpe","dinamometro/tuerca.diente":"metal · clic","dinamometro/pesa.encaja":"metal · clic","dinamometro/pesa.diente":"metal · clic","dinamometro/error.avisa":"pantalla · aviso","dinamometro/respuesta.bien":"pantalla · tocar","ollin/vaso.hierve":"agua · burbujear","probeta/agua.vierte":"agua · verter","probeta/gota.cae":"agua · gotear","probeta/agua.derrama":"agua · derramar","probeta/probeta.inclina":"vidrio · deslizar","probeta/probeta.asienta":"vidrio · golpe suave","probeta/probeta.rompe":"vidrio · romper","probeta/solido.golpea":"vidrio · golpe","probeta/solido.resbala":"vidrio · golpe suave","probeta/solido.sale":"vidrio · golpe suave","probeta/protector.cambia":"plastico · golpe suave","probeta/error.avisa":"pantalla · aviso","probeta-modelo/liga.brinca":"hule · golpe suave","probeta-modelo/ojos.encajan":"pantalla · tocar","probeta-modelo/solido.entra":"agua · chapotear","probeta-modelo/solido.resbala":"vidrio · golpe suave","probeta-modelo/vidrio.toca":"vidrio · golpe suave","probeta-modelo/gota.cae":"agua · gotear","probeta-modelo/agua.vierte":"agua · verter","ph/gotero.asienta":"vidrio · golpe suave","ph/gota.cae":"agua · gotear","ph/pipeta.carga":"agua · gotear","ph/envase.abre":"plastico · clic","ph/envase.cierra":"plastico · clic","ph/tira.sale":"papel · golpe suave","ph/tira.sumerge":"agua · chapotear","ph/carta.marca":"papel · golpe suave","ph/mezcla.burbujea":"agua · burbujear","ph/frascos.repone":"vidrio · golpe suave","ph/vaso.lava":"agua · verter","ph/tabla.anota":"pantalla · tocar","ph/error.avisa":"pantalla · aviso","clasifica/ficha.abre":"papel · golpe suave","clasifica/tarjeta.elige":"papel · golpe suave","clasifica/tarjeta.pone":"papel · golpe suave","clasifica/euglena.llega":"papel · golpe suave","clasifica/foto.observa":"pantalla · tocar","clasifica/criterio.cambia":"pantalla · tocar","clasifica/rama.elige":"pantalla · tocar","clasifica/arbol.une":"pantalla · tocar","clasifica/arbol.separa":"pantalla · tocar","clasifica/arbol.compara":"pantalla · tocar","clasifica/vista.cambia":"pantalla · tocar","clasifica/respuesta.bien":"pantalla · tocar","clasifica/respuesta.mal":"pantalla · aviso","clasifica/error.avisa":"pantalla · aviso","vacunas/agente.abre":"papel · golpe suave","vacunas/tarjeta.elige":"papel · golpe suave","vacunas/tarjeta.pone":"papel · golpe suave","vacunas/antibiotico.da":"plastico · sacudir","vacunas/micro.abre":"pantalla · tocar","vacunas/micro.encuentra":"pantalla · tocar","vacunas/electronico.ve":"pantalla · tocar","vacunas/vacunados.cambia":"pantalla · tocar","vacunas/prediccion.elige":"pantalla · tocar","vacunas/brote.suelta":"pantalla · tocar","vacunas/contagio.cuenta":"pantalla · tocar","vacunas/brote.termina":"pantalla · tocar","vacunas/conclusion.anota":"pantalla · tocar","vacunas/vista.cambia":"pantalla · tocar","vacunas/respuesta.bien":"pantalla · tocar","vacunas/respuesta.mal":"pantalla · aviso","vacunas/error.avisa":"pantalla · aviso","unidad-lo-vivo-de-cerca/foto.enfoca":"pantalla · tocar","unidad-lo-vivo-de-cerca/respuesta.bien":"pantalla · tocar","unidad-lo-vivo-de-cerca/pagina.guarda":"papel · golpe suave","sub-celula-vegetal/gota.cae":"agua · gotear","sub-celula-vegetal/gotero.asienta":"vidrio · golpe suave","sub-celula-vegetal/papel.sale":"papel · golpe suave","sub-celula-vegetal/pagina.guarda":"papel · golpe suave","sub-celula-vegetal/micrometrico.gira":"metal · girar","sub-celula-vegetal/revolver.cae":"metal · clic","prensa/embolo.desliza":"plastico · deslizar","prensa/embolo.tope":"plastico · golpe suave","prensa/embolo.sale":"plastico · golpe","prensa/embolo.entra":"plastico · clic","prensa/manguera.conecta":"hule · golpe suave","prensa/manguera.tope":"hule · clic","prensa/manguera.saca":"hule · golpe suave","prensa/manguera.dobla":"plastico · doblar","prensa/manguera.zafa":"agua · derramar","prensa/punta.agua":"agua · chapotear","prensa/aire.burbuja":"agua · burbuja","prensa/pesa.asienta":"metal · golpe suave","prensa/pesa.cae":"metal · golpe","prensa/platillo.asienta":"plastico · golpe suave","prensa/regla.asienta":"plastico · golpe suave","prensa/jeringa.encaja":"plastico · clic","prensa/jeringa.vaso":"vidrio · golpe suave","prensa/trapo.frota":"tela · frotar","prensa/cilindro.cuelga":"metal · estirar","prensa/cilindro.mesa":"metal · golpe suave","prensa/cilindro.agua":"agua · chapotear","prensa/cilindro.fondo":"vidrio · golpe suave","prensa/pinza.desliza":"metal · deslizar","prensa/resorte.tope":"metal · golpe","prensa/respuesta.bien":"pantalla · tocar","prensa/error.avisa":"pantalla · aviso"};var Ly=[["kit/sonidos/anillo-dioptrias","plastico","girar","estereoscopio/dioptrias",2.9],["kit/sonidos/boton-luz","hule","clic","estereoscopio/interruptor",2.9],["kit/sonidos/carro","metal","deslizar","microscopio/carro",2.9],["kit/sonidos/cremallera","plastico","girar","estereoscopio/enfoque",2.9],["kit/sonidos/flama","fuego","arder","mechero/flama",34.1],["kit/sonidos/hervor","agua","burbujear","termometro/hervor",26.4],["kit/sonidos/interruptor-balancin","plastico","clic","microscopio/interruptor",2.5],["kit/sonidos/palanca-diafragma","metal","deslizar","microscopio/diafragma",2.9],["kit/sonidos/perilla-luz","plastico","girar","microscopio/luz",2.5],["kit/sonidos/pinza-platina","metal","golpe","estereoscopio/pinzas",2.9],["kit/sonidos/pinza-resorte","metal","golpe","microscopio/pinza",3.7],["kit/sonidos/placa","plastico","golpe suave","estereoscopio/placa",4.5],["kit/sonidos/revolver","metal","clic","microscopio/revolver",2.9],["kit/sonidos/selector-aumentos","plastico","clic","estereoscopio/selector",4.1],["kit/sonidos/tornillo-macro","metal","girar","microscopio/macro",2.9],["kit/sonidos/tornillo-micro","metal","girar","microscopio/micro",1.5],["kit/sonidos/tubos","plastico","deslizar","estereoscopio/tubos",3.3],["mechero/sonidos/cerillo","cerillo","raspar","mechero/cerillo",11.7],["mechero/sonidos/collarin","metal","girar","mechero/collarin",10.4],["mechero/sonidos/encendido","fuego","encender","mechero/encendido",8.5],["mechero/sonidos/gas","gas","sisear","mechero/gas",31.7],["~/balanza-base-b","madera","golpe","balanza/base",12.3],["~/balanza-base-c","madera","golpe","balanza/base",6.2],["~/balanza-base-d","madera","golpe","balanza/base",6.6],["~/balanza-fiel-tope-b","metal","golpe","balanza/fiel-tope",7.8],["~/balanza-fiel-tope-c","metal","golpe","balanza/fiel-tope",11.5],["~/balanza-fiel-tope-d","metal","golpe","balanza/fiel-tope",2.9],["~/balanza-fiel-tope-e","metal","golpe","balanza/fiel-tope",7.2],["~/balanza-muestra-b","metal","golpe suave","balanza/muestra",9.2],["~/balanza-muestra-c","metal","golpe suave","balanza/muestra",4.3],["~/balanza-muestra-d","metal","golpe suave","balanza/muestra",9.6],["~/balanza-muestra-e","metal","golpe suave","balanza/muestra",10.4],["~/balanza-pesa-desliza-b","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-c","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-d","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-e","metal","deslizar","balanza/pesa-desliza",14.9],["~/balanza-pesa-muesca-b","metal","clic","balanza/pesa-muesca",7.2],["~/balanza-pesa-muesca-c","metal","clic","balanza/pesa-muesca",7.2],["~/balanza-pesa-muesca-d","metal","clic","balanza/pesa-muesca",9.4],["~/balanza-pesa-muesca-e","metal","clic","balanza/pesa-muesca",9.4],["~/balanza-recipiente-b","vidrio","golpe suave","balanza/recipiente",5.6],["~/balanza-recipiente-c","vidrio","golpe suave","balanza/recipiente",2.9],["~/balanza-recipiente-d","vidrio","golpe suave","balanza/recipiente",3.3],["~/balanza-recipiente-e","vidrio","golpe suave","balanza/recipiente",10.9],["~/balanza-tornillo-cero-b","metal","girar","balanza/tornillo-cero",20],["~/balanza-tornillo-cero-c","metal","girar","balanza/tornillo-cero",20],["~/balanza-tornillo-cero-d","metal","girar","balanza/tornillo-cero",20],["~/clasifica-boton-b","pantalla","tocar","clasifica/boton",3.3],["~/clasifica-boton-c","pantalla","tocar","clasifica/boton",2.1],["~/clasifica-boton-d","pantalla","tocar","clasifica/boton",3.7],["~/clasifica-tarjeta-b","papel","golpe suave","clasifica/tarjeta",8.8],["~/clasifica-tarjeta-c","papel","golpe suave","clasifica/tarjeta",2.9],["~/clasifica-tarjeta-d","papel","golpe suave","clasifica/tarjeta",4.5],["~/clasifica-tarjeta-e","papel","golpe suave","clasifica/tarjeta",3.1],["~/dinamometro-cilindro-mesa-b","metal","golpe","dinamometro/cilindro-mesa",3.7],["~/dinamometro-cilindro-mesa-c","metal","golpe","dinamometro/cilindro-mesa",13.1],["~/dinamometro-cilindro-mesa-d","metal","golpe","dinamometro/cilindro-mesa",10.4],["~/dinamometro-cilindro-mesa-e","metal","golpe","dinamometro/cilindro-mesa",10.7],["~/dinamometro-pesa-desliza-b","metal","deslizar","dinamometro/pesa-desliza",20],["~/dinamometro-pesa-desliza-c","metal","deslizar","dinamometro/pesa-desliza",14.1],["~/dinamometro-pesa-desliza-d","metal","deslizar","dinamometro/pesa-desliza",11.7],["~/dinamometro-pesa-desliza-e","metal","deslizar","dinamometro/pesa-desliza",20],["~/dinamometro-pesa-platillo-b","metal","golpe suave","dinamometro/pesa-platillo",3.3],["~/dinamometro-pesa-platillo-c","metal","golpe suave","dinamometro/pesa-platillo",2.5],["~/dinamometro-pesa-platillo-d","metal","golpe suave","dinamometro/pesa-platillo",6.6],["~/dinamometro-pesa-platillo-e","metal","golpe suave","dinamometro/pesa-platillo",6.4],["~/dinamometro-resorte-b","metal","estirar","dinamometro/resorte",24.3],["~/dinamometro-resorte-c","metal","estirar","dinamometro/resorte",27.4],["~/dinamometro-resorte-d","metal","estirar","dinamometro/resorte",9.6],["~/dinamometro-resorte-e","metal","estirar","dinamometro/resorte",23.5],["~/dinamometro-soltar-b","metal","golpe","dinamometro/soltar",10.7],["~/dinamometro-soltar-c","metal","golpe","dinamometro/soltar",7.2],["~/dinamometro-soltar-d","metal","golpe","dinamometro/soltar",20.7],["~/dinamometro-soltar-e","metal","golpe","dinamometro/soltar",7.2],["~/dinamometro-tope-b","plastico","golpe","dinamometro/tope",3.5],["~/dinamometro-tope-c","plastico","golpe","dinamometro/tope",8.4],["~/dinamometro-tope-d","plastico","golpe","dinamometro/tope",3.3],["~/dinamometro-tope-e","plastico","golpe","dinamometro/tope",2.5],["~/dinamometro-tornillo-cero-b","metal","girar","dinamometro/tornillo-cero",20],["~/dinamometro-tornillo-cero-c","metal","girar","dinamometro/tornillo-cero",20],["~/dinamometro-tornillo-cero-d","metal","girar","dinamometro/tornillo-cero",19.6],["~/dinamometro-tornillo-cero-e","metal","girar","dinamometro/tornillo-cero",20],["~/estereoscopio-dioptrias-b","plastico","girar","estereoscopio/dioptrias",12.3],["~/estereoscopio-dioptrias-c","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-dioptrias-d","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-dioptrias-e","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-enfoque-b","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-c","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-d","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-e","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-interruptor-b","hule","clic","estereoscopio/interruptor",7.6],["~/estereoscopio-interruptor-c","hule","clic","estereoscopio/interruptor",7.8],["~/estereoscopio-interruptor-d","hule","clic","estereoscopio/interruptor",7.4],["~/estereoscopio-interruptor-e","hule","clic","estereoscopio/interruptor",7.6],["~/estereoscopio-pinzas-b","metal","golpe","estereoscopio/pinzas",6.8],["~/estereoscopio-pinzas-c","metal","golpe","estereoscopio/pinzas",7.2],["~/estereoscopio-pinzas-d","metal","golpe","estereoscopio/pinzas",7],["~/estereoscopio-pinzas-e","metal","golpe","estereoscopio/pinzas",9.2],["~/estereoscopio-placa-b","plastico","golpe suave","estereoscopio/placa",5.1],["~/estereoscopio-placa-c","plastico","golpe suave","estereoscopio/placa",5.6],["~/estereoscopio-placa-d","plastico","golpe suave","estereoscopio/placa",2.9],["~/estereoscopio-placa-e","plastico","golpe suave","estereoscopio/placa",2.9],["~/estereoscopio-selector-b","plastico","clic","estereoscopio/selector",10.7],["~/estereoscopio-selector-c","plastico","clic","estereoscopio/selector",14.9],["~/estereoscopio-selector-d","plastico","clic","estereoscopio/selector",24.9],["~/estereoscopio-selector-e","plastico","clic","estereoscopio/selector",8.2],["~/estereoscopio-tubos-b","plastico","deslizar","estereoscopio/tubos",20],["~/estereoscopio-tubos-c","plastico","deslizar","estereoscopio/tubos",20],["~/estereoscopio-tubos-d","plastico","deslizar","estereoscopio/tubos",9],["~/estereoscopio-tubos-e","plastico","deslizar","estereoscopio/tubos",20],["~/mechero-borboteo-b","agua","burbuja","mechero/borboteo",27.4],["~/mechero-borboteo-c","agua","burbuja","mechero/borboteo",27.4],["~/mechero-borboteo-d","agua","burbuja","mechero/borboteo",27.4],["~/mechero-capsula-b","porcelana","golpe suave","mechero/capsula",15.6],["~/mechero-capsula-c","porcelana","golpe suave","mechero/capsula",2.5],["~/mechero-capsula-d","porcelana","golpe suave","mechero/capsula",3.1],["~/mechero-cerillo-b","cerillo","raspar","mechero/cerillo",2.5],["~/mechero-cerillo-c","cerillo","raspar","mechero/cerillo",8.6],["~/mechero-cerillo-d","cerillo","raspar","mechero/cerillo",4.3],["~/mechero-cerillo-e","cerillo","raspar","mechero/cerillo",27.4],["~/mechero-collarin-b","metal","girar","mechero/collarin",20],["~/mechero-collarin-c","metal","girar","mechero/collarin",20],["~/mechero-collarin-d","metal","girar","mechero/collarin",20],["~/mechero-encendido-b","fuego","encender","mechero/encendido",13.7],["~/mechero-encendido-c","fuego","encender","mechero/encendido",23.1],["~/mechero-encendido-d","fuego","encender","mechero/encendido",10],["~/mechero-encendido-e","fuego","encender","mechero/encendido",4.9],["~/mechero-flama-b","fuego","arder","mechero/flama",20],["~/mechero-flama-c","fuego","arder","mechero/flama",20],["~/mechero-flama-d","fuego","arder","mechero/flama",20],["~/mechero-flama-e","fuego","arder","mechero/flama",20],["~/mechero-gas-b","gas","sisear","mechero/gas",20],["~/mechero-gas-c","gas","sisear","mechero/gas",20],["~/mechero-gas-d","gas","sisear","mechero/gas",20],["~/mechero-gas-e","gas","sisear","mechero/gas",20],["~/mechero-llave-gas-b","metal","girar","mechero/llave-gas",20],["~/mechero-llave-gas-c","metal","girar","mechero/llave-gas",11.9],["~/mechero-llave-gas-d","metal","girar","mechero/llave-gas",20],["~/mechero-manguera-b","hule","golpe suave","mechero/manguera",9],["~/mechero-manguera-c","hule","golpe suave","mechero/manguera",8.8],["~/mechero-manguera-d","hule","golpe suave","mechero/manguera",11.9],["~/mechero-papel-b","papel","frotar","mechero/papel",20],["~/mechero-papel-c","papel","frotar","mechero/papel",20],["~/mechero-papel-d","papel","frotar","mechero/papel",13.9],["~/mechero-pinza-madera-b","madera","golpe","mechero/pinza-madera",7.2],["~/mechero-pinza-madera-c","madera","golpe","mechero/pinza-madera",7],["~/mechero-pinza-madera-d","madera","golpe","mechero/pinza-madera",3.5],["~/mechero-pinzas-crisol-b","metal","golpe","mechero/pinzas-crisol",2.7],["~/mechero-pinzas-crisol-c","metal","golpe","mechero/pinzas-crisol",7.8],["~/mechero-pinzas-crisol-d","metal","golpe","mechero/pinzas-crisol",8],["~/mechero-sonda-b","metal","golpe suave","mechero/sonda",2.9],["~/mechero-sonda-c","metal","golpe suave","mechero/sonda",9],["~/mechero-sonda-d","metal","golpe suave","mechero/sonda",20.7],["~/mechero-sonda-e","metal","golpe suave","mechero/sonda",12.9],["~/mechero-tubo-ensayo-b","vidrio","golpe suave","mechero/tubo-ensayo",2.9],["~/mechero-tubo-ensayo-c","vidrio","golpe suave","mechero/tubo-ensayo",3.5],["~/mechero-tubo-ensayo-d","vidrio","golpe suave","mechero/tubo-ensayo",3.9],["~/microscopio-carro-b","metal","deslizar","microscopio/carro",20],["~/microscopio-carro-c","metal","deslizar","microscopio/carro",19.8],["~/microscopio-carro-d","metal","deslizar","microscopio/carro",13.9],["~/microscopio-carro-e","metal","deslizar","microscopio/carro",20],["~/microscopio-crujido-b","vidrio","crujir","microscopio/crujido",5.8],["~/microscopio-crujido-c","vidrio","crujir","microscopio/crujido",3.7],["~/microscopio-crujido-d","vidrio","crujir","microscopio/crujido",24.5],["~/microscopio-crujido-e","vidrio","crujir","microscopio/crujido",3.5],["~/microscopio-diafragma-b","metal","deslizar","microscopio/diafragma",20],["~/microscopio-diafragma-c","metal","deslizar","microscopio/diafragma",20],["~/microscopio-diafragma-d","metal","deslizar","microscopio/diafragma",20],["~/microscopio-interruptor-b","plastico","clic","microscopio/interruptor",7.2],["~/microscopio-interruptor-c","plastico","clic","microscopio/interruptor",5.1],["~/microscopio-interruptor-d","plastico","clic","microscopio/interruptor",4.1],["~/microscopio-interruptor-e","plastico","clic","microscopio/interruptor",4.3],["~/microscopio-laminilla-b","vidrio","golpe suave","microscopio/laminilla",3.9],["~/microscopio-laminilla-c","vidrio","golpe suave","microscopio/laminilla",2.5],["~/microscopio-laminilla-d","vidrio","golpe suave","microscopio/laminilla",8.8],["~/microscopio-laminilla-e","vidrio","golpe suave","microscopio/laminilla",2.9],["~/microscopio-luz-b","plastico","girar","microscopio/luz",20],["~/microscopio-luz-c","plastico","girar","microscopio/luz",20],["~/microscopio-luz-d","plastico","girar","microscopio/luz",20],["~/microscopio-luz-e","plastico","girar","microscopio/luz",20],["~/microscopio-macro-b","metal","girar","microscopio/macro",20],["~/microscopio-macro-c","metal","girar","microscopio/macro",20],["~/microscopio-macro-d","metal","girar","microscopio/macro",20],["~/microscopio-macro-e","metal","girar","microscopio/macro",20],["~/microscopio-micro-b","metal","girar","microscopio/micro",20],["~/microscopio-micro-c","metal","girar","microscopio/micro",20],["~/microscopio-micro-d","metal","girar","microscopio/micro",20],["~/microscopio-micro-e","metal","girar","microscopio/micro",20],["~/microscopio-pinza-b","metal","golpe","microscopio/pinza",7],["~/microscopio-pinza-c","metal","golpe","microscopio/pinza",8.6],["~/microscopio-pinza-d","metal","golpe","microscopio/pinza",2.5],["~/microscopio-pinza-e","metal","golpe","microscopio/pinza",2.3],["~/microscopio-revolver-b","metal","clic","microscopio/revolver",7.4],["~/microscopio-revolver-c","metal","clic","microscopio/revolver",7.4],["~/microscopio-revolver-d","metal","clic","microscopio/revolver",7.6],["~/microscopio-revolver-e","metal","clic","microscopio/revolver",8.6],["~/ph-carta-b","papel","golpe suave","ph/carta",3.3],["~/ph-carta-c","papel","golpe suave","ph/carta",12.3],["~/ph-carta-d","papel","golpe suave","ph/carta",3.3],["~/ph-carta-e","papel","golpe suave","ph/carta",7.2],["~/ph-efervescencia-b","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-c","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-d","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-e","agua","burbujear","ph/efervescencia",20],["~/ph-envase-b","plastico","clic","ph/envase",3.5],["~/ph-envase-c","plastico","clic","ph/envase",7.4],["~/ph-envase-d","plastico","clic","ph/envase",7.2],["~/ph-envase-e","plastico","clic","ph/envase",3.1],["~/ph-gota-b","agua","gotear","ph/gota",2.7],["~/ph-gota-c","agua","gotear","ph/gota",19],["~/ph-gota-d","agua","gotear","ph/gota",27],["~/ph-gotero-frasco-b","vidrio","golpe suave","ph/gotero-frasco",8.8],["~/ph-gotero-frasco-c","vidrio","golpe suave","ph/gotero-frasco",7.8],["~/ph-gotero-frasco-d","vidrio","golpe suave","ph/gotero-frasco",3.7],["~/ph-gotero-frasco-e","vidrio","golpe suave","ph/gotero-frasco",3.3],["~/ph-lavar-b","agua","verter","ph/lavar",20],["~/ph-lavar-c","agua","verter","ph/lavar",18],["~/ph-lavar-d","agua","verter","ph/lavar",20],["~/ph-lavar-e","agua","verter","ph/lavar",20],["~/ph-tira-b","papel","golpe suave","ph/tira",5.3],["~/ph-tira-c","papel","golpe suave","ph/tira",4.5],["~/ph-tira-d","papel","golpe suave","ph/tira",4.3],["~/ph-tira-e","papel","golpe suave","ph/tira",24.3],["~/ph-tira-mojada-b","agua","chapotear","ph/tira-mojada",7.4],["~/ph-tira-mojada-c","agua","chapotear","ph/tira-mojada",2.5],["~/ph-tira-mojada-d","agua","chapotear","ph/tira-mojada",2.7],["~/ph-tira-mojada-e","agua","chapotear","ph/tira-mojada",2.7],["~/prensa-jeringas-abrazadera-b","metal","clic","prensa-jeringas/abrazadera",20.7],["~/prensa-jeringas-abrazadera-c","metal","clic","prensa-jeringas/abrazadera",20.7],["~/prensa-jeringas-abrazadera-d","metal","clic","prensa-jeringas/abrazadera",2.5],["~/prensa-jeringas-burbuja-b","agua","burbuja","prensa-jeringas/burbuja",12.7],["~/prensa-jeringas-burbuja-c","agua","burbuja","prensa-jeringas/burbuja",27.4],["~/prensa-jeringas-burbuja-d","agua","burbuja","prensa-jeringas/burbuja",20.2],["~/prensa-jeringas-burbuja-e","agua","burbuja","prensa-jeringas/burbuja",27.4],["~/prensa-jeringas-doblez-b","plastico","doblar","prensa-jeringas/doblez",4.5],["~/prensa-jeringas-doblez-c","plastico","doblar","prensa-jeringas/doblez",17.2],["~/prensa-jeringas-doblez-d","plastico","doblar","prensa-jeringas/doblez",4.1],["~/prensa-jeringas-doblez-e","plastico","doblar","prensa-jeringas/doblez",19.6],["~/prensa-jeringas-embolo-b","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-c","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-d","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-e","hule","frotar","prensa-jeringas/embolo",12.3],["~/prensa-jeringas-manguera-b","plastico","golpe suave","prensa-jeringas/manguera",11.1],["~/prensa-jeringas-manguera-c","plastico","golpe suave","prensa-jeringas/manguera",2.5],["~/prensa-jeringas-manguera-d","plastico","golpe suave","prensa-jeringas/manguera",8],["~/prensa-jeringas-manguera-e","plastico","golpe suave","prensa-jeringas/manguera",2.7],["~/prensa-jeringas-pesa-b","metal","golpe suave","prensa-jeringas/pesa",4.3],["~/prensa-jeringas-pesa-c","metal","golpe suave","prensa-jeringas/pesa",9.6],["~/prensa-jeringas-pesa-d","metal","golpe suave","prensa-jeringas/pesa",6],["~/prensa-jeringas-pesa-e","metal","golpe suave","prensa-jeringas/pesa",9.4],["~/prensa-jeringas-regla-b","plastico","golpe suave","prensa-jeringas/regla",9.2],["~/prensa-jeringas-regla-c","plastico","golpe suave","prensa-jeringas/regla",15.3],["~/prensa-jeringas-regla-d","plastico","golpe suave","prensa-jeringas/regla",6],["~/prensa-jeringas-regla-e","plastico","golpe suave","prensa-jeringas/regla",7.8],["~/prensa-jeringas-tope-b","metal","golpe","prensa-jeringas/tope",4.3],["~/prensa-jeringas-tope-c","metal","golpe","prensa-jeringas/tope",7.6],["~/prensa-jeringas-tope-d","metal","golpe","prensa-jeringas/tope",6],["~/prensa-jeringas-tope-e","metal","golpe","prensa-jeringas/tope",7.6],["~/prensa-jeringas-trapo-b","tela","frotar","prensa-jeringas/trapo",10.2],["~/prensa-jeringas-trapo-c","tela","frotar","prensa-jeringas/trapo",20],["~/prensa-jeringas-trapo-d","tela","frotar","prensa-jeringas/trapo",20],["~/probeta-derrame-b","agua","derramar","probeta/derrame",8.6],["~/probeta-derrame-c","agua","derramar","probeta/derrame",16],["~/probeta-derrame-d","agua","derramar","probeta/derrame",27.4],["~/probeta-gota-b","agua","gotear","probeta/gota",2.7],["~/probeta-gota-c","agua","gotear","probeta/gota",3.5],["~/probeta-gota-d","agua","gotear","probeta/gota",7.6],["~/probeta-gota-e","agua","gotear","probeta/gota",3.3],["~/probeta-inclinar-b","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-c","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-d","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-e","vidrio","deslizar","probeta/inclinar",20],["~/probeta-protector-b","plastico","golpe suave","probeta/protector",7.8],["~/probeta-protector-c","plastico","golpe suave","probeta/protector",4.1],["~/probeta-protector-d","plastico","golpe suave","probeta/protector",10.9],["~/probeta-protector-e","plastico","golpe suave","probeta/protector",8.2],["~/probeta-rotura-b","vidrio","romper","probeta/rotura",27.4],["~/probeta-rotura-c","vidrio","romper","probeta/rotura",6.2],["~/probeta-rotura-d","vidrio","romper","probeta/rotura",10.9],["~/probeta-rotura-e","vidrio","romper","probeta/rotura",4.9],["~/probeta-solido-b","vidrio","golpe","probeta/solido",9.6],["~/probeta-solido-c","vidrio","golpe","probeta/solido",8.2],["~/probeta-solido-d","vidrio","golpe","probeta/solido",15.8],["~/probeta-solido-e","vidrio","golpe","probeta/solido",7.2],["~/probeta-vertido-b","agua","verter","probeta/vertido",20],["~/probeta-vertido-c","agua","verter","probeta/vertido",20],["~/probeta-vertido-d","agua","verter","probeta/vertido",20],["~/probeta-vertido-e","agua","verter","probeta/vertido",20],["~/probeta-vidrio-b","vidrio","golpe suave","probeta/vidrio",4.5],["~/probeta-vidrio-c","vidrio","golpe suave","probeta/vidrio",5.1],["~/probeta-vidrio-d","vidrio","golpe suave","probeta/vidrio",2.7],["~/probeta-vidrio-e","vidrio","golpe suave","probeta/vidrio",8.6],["~/separacion-agitador-b","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-c","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-d","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-e","vidrio","frotar","separacion/agitador",20],["~/separacion-capsula-b","porcelana","golpe suave","separacion/capsula",9.4],["~/separacion-capsula-c","porcelana","golpe suave","separacion/capsula",5.3],["~/separacion-capsula-d","porcelana","golpe suave","separacion/capsula",9.8],["~/separacion-capsula-e","porcelana","golpe suave","separacion/capsula",8.8],["~/separacion-chisporroteo-b","granos","crujir","separacion/chisporroteo",3.5],["~/separacion-chisporroteo-c","granos","crujir","separacion/chisporroteo",8],["~/separacion-chisporroteo-d","granos","crujir","separacion/chisporroteo",9.6],["~/separacion-chisporroteo-e","granos","crujir","separacion/chisporroteo",13.9],["~/separacion-gota-b","agua","gotear","separacion/gota",10],["~/separacion-gota-c","agua","gotear","separacion/gota",26.2],["~/separacion-gota-d","agua","gotear","separacion/gota",7.2],["~/separacion-gota-e","agua","gotear","separacion/gota",2.3],["~/separacion-hervor-b","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-c","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-d","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-e","agua","burbujear","separacion/hervor",20],["~/separacion-papel-b","papel","doblar","separacion/papel",8.8],["~/separacion-papel-c","papel","doblar","separacion/papel",9.6],["~/separacion-papel-d","papel","doblar","separacion/papel",11.5],["~/separacion-pesa-b","metal","clic","separacion/pesa",5.6],["~/separacion-pesa-c","metal","clic","separacion/pesa",5.6],["~/separacion-pesa-d","metal","clic","separacion/pesa",10.4],["~/separacion-pinzas-b","metal","clic","separacion/pinzas",8],["~/separacion-pinzas-c","metal","clic","separacion/pinzas",7.8],["~/separacion-pinzas-d","metal","clic","separacion/pinzas",2.7],["~/separacion-pinzas-e","metal","clic","separacion/pinzas",7.2],["~/separacion-piseta-b","plastico","apretar","separacion/piseta",14.9],["~/separacion-piseta-c","plastico","apretar","separacion/piseta",14.5],["~/separacion-piseta-d","plastico","apretar","separacion/piseta",13.7],["~/separacion-piseta-e","plastico","apretar","separacion/piseta",27.4],["~/separacion-polvo-b","granos","verter","separacion/polvo",20],["~/separacion-polvo-c","granos","verter","separacion/polvo",11.1],["~/separacion-polvo-d","granos","verter","separacion/polvo",20],["~/separacion-polvo-e","granos","verter","separacion/polvo",20],["~/separacion-rotura-b","porcelana","romper","separacion/rotura",9.8],["~/separacion-rotura-c","porcelana","romper","separacion/rotura",5.3],["~/separacion-rotura-d","porcelana","romper","separacion/rotura",4.3],["~/separacion-rotura-e","porcelana","romper","separacion/rotura",7.8],["~/separacion-tela-b","metal","golpe suave","separacion/tela",13.5],["~/separacion-tela-c","metal","golpe suave","separacion/tela",13.9],["~/separacion-tela-d","metal","golpe suave","separacion/tela",13.3],["~/separacion-verter-b","agua","verter","separacion/verter",20],["~/separacion-verter-c","agua","verter","separacion/verter",20],["~/separacion-verter-d","agua","verter","separacion/verter",20],["~/separacion-verter-e","agua","verter","separacion/verter",20],["~/termometro-bulbo-b","vidrio","golpe suave","termometro/bulbo",9],["~/termometro-bulbo-c","vidrio","golpe suave","termometro/bulbo",6.6],["~/termometro-bulbo-d","vidrio","golpe suave","termometro/bulbo",7.2],["~/termometro-bulbo-e","vidrio","golpe suave","termometro/bulbo",4.7],["~/termometro-hervor-b","agua","burbujear","termometro/hervor",20],["~/termometro-hervor-c","agua","burbujear","termometro/hervor",20],["~/termometro-hervor-d","agua","burbujear","termometro/hervor",20],["~/termometro-minuto-b","plastico","clic","termometro/minuto",8],["~/termometro-minuto-c","plastico","clic","termometro/minuto",7.2],["~/termometro-minuto-d","plastico","clic","termometro/minuto",4.5],["~/termometro-pinza-b","metal","clic","termometro/pinza",12.5],["~/termometro-pinza-c","metal","clic","termometro/pinza",8],["~/termometro-pinza-d","metal","clic","termometro/pinza",9.2],["~/termometro-rotura-b","vidrio","romper","termometro/rotura",3.3],["~/termometro-rotura-c","vidrio","romper","termometro/rotura",8.6],["~/termometro-rotura-d","vidrio","romper","termometro/rotura",5.6],["~/termometro-servir-b","agua","verter","termometro/servir",20],["~/termometro-servir-c","agua","verter","termometro/servir",20],["~/termometro-servir-d","agua","verter","termometro/servir",20],["~/termometro-soporte-b","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-c","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-d","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-e","metal","deslizar","termometro/soporte",20],["~/termometro-vaso-b","vidrio","golpe suave","termometro/vaso",2.9],["~/termometro-vaso-c","vidrio","golpe suave","termometro/vaso",8.8],["~/termometro-vaso-d","vidrio","golpe suave","termometro/vaso",2.7],["~/termometro-vaso-e","vidrio","golpe suave","termometro/vaso",8.4],["~/vacunas-antibiotico-b","plastico","sacudir","vacunas/antibiotico",6.6],["~/vacunas-antibiotico-c","plastico","sacudir","vacunas/antibiotico",10.2],["~/vacunas-antibiotico-d","plastico","sacudir","vacunas/antibiotico",9.2],["~/vacunas-antibiotico-e","plastico","sacudir","vacunas/antibiotico",6.2],["~/vacunas-boton-b","pantalla","tocar","vacunas/boton",2.3],["~/vacunas-boton-c","pantalla","tocar","vacunas/boton",2.9],["~/vacunas-boton-d","pantalla","tocar","vacunas/boton",7.4],["~/vacunas-boton-e","pantalla","tocar","vacunas/boton",2.3],["~/vacunas-contagio-b","pantalla","aviso","vacunas/contagio",2.5],["~/vacunas-contagio-c","pantalla","aviso","vacunas/contagio",2.5],["~/vacunas-contagio-d","pantalla","aviso","vacunas/contagio",7.8],["~/vacunas-contagio-e","pantalla","aviso","vacunas/contagio",2.7],["~/vacunas-tarjeta-b","papel","golpe suave","vacunas/tarjeta",4.3],["~/vacunas-tarjeta-c","papel","golpe suave","vacunas/tarjeta",8.6],["~/vacunas-tarjeta-d","papel","golpe suave","vacunas/tarjeta",9.4],["~/vacunas-tarjeta-e","papel","golpe suave","vacunas/tarjeta",11.9],["sonidos-piezas/burbuja","agua","burbuja","prensa-jeringas/burbuja",13.2],["sonidos-piezas/embolo","hule","frotar","prensa-jeringas/embolo",8.9],["sonidos-piezas/gotero","agua","gotear","ph/gota",4.1],["sonidos-piezas/manguera","plastico","golpe suave","prensa-jeringas/manguera",2],["sonidos-piezas/papel","papel","doblar","separacion/papel",12.9],["sonidos-piezas/polvo","granos","verter","separacion/polvo",17],["sonidos-piezas/resorte","metal","estirar","dinamometro/resorte",10.6],["sonidos-piezas/termometro","vidrio","golpe suave","termometro/bulbo",5.3],["sonidos-piezas/tira","papel","golpe suave","ph/tira",3.4],["sonidos-piezas/trapo","tela","frotar","prensa-jeringas/trapo",10.6]],Dp=Ly.map(([r,e,t,i,n])=>({archivo:r.replace("~/","sala-sonidos/candidatos/"),material:e,accion:t,origen:i,kb:n}));var Up=[];var Ny=.6,Dy=.04,Uy={clic:"interruptor",golpe:"tope","golpe suave":"tope",gotear:"gota",crujir:"crujido"},Oy=()=>performance.now()/1e3,Iu=[],pn={},Lu=new Map,mi=Lp({reloj:Oy,encendido:Ku});function Du(){pn=Ip(Yt,Dp,[...Up,...Iu]);for(let r of Lu.values())r._declarar()}Du();function Fp(r){let e=[...new Set((r||[]).filter(t=>typeof t=="string"))].sort();e.join("|")!==Iu.join("|")&&(Iu=e,Du())}var Fy=()=>({...pn}),jM=(r,e,t)=>()=>{let i=r.ver(e)?.[t];return i===!0?1:i===!1?0:Number(i)||0},Ua=[],zy=!1,Nu=!1,Uo=0,Op=0;function zp(r){let e=Uo?Math.min(.25,(r-Uo)/1e3):0;Uo=r;let t=zy||typeof document<"u"&&document.hidden;for(let i of Ua){let n=0;if(!t)try{n=i.fuente()}catch{n=0}let a=pn[i.ev],{accion:s}=dn(Yt[i.ev]),{nivel:o,golpes:c}=Np(i.estado,n,e,i.curva,i.clase);if(i.clase==="continuo"){let l=mi.nivel(i.ev,{sonido:a?.archivo||null,accion:s,nivel:o});i.archivo&&i.archivo!==a?.archivo&&Va(i.archivo,!1,0),i.archivo=a?.archivo||null,i.archivo&&Va(i.archivo,l>0,l)}else for(let l=0;l<c;l++)i.S.suena(i.hecho)}Ua.length?requestAnimationFrame(zp):(Nu=!1,Uo=0)}function XM({pieza:r,paso:e,eventos:t}){if(t){for(let[o,c]of Object.entries(t))Yt[`${r}/${o}`]=c;Du()}e&&(mi.ponerPaso(e),Op||(Op=setInterval(()=>mi.marcarPaso(),100)));let i=Object.keys(Yt).filter(o=>o.startsWith(r+"/"));i.length||console.warn(`Caquiztli: la pieza «${r}» no tiene eventos en kit/sonidos/eventos.js`);let n=o=>o.slice(r.length+1),a={_declarar(){let o={};for(let c of i){let l=pn[c],{accion:u}=dn(Yt[c]),h=Xi[u];o[n(c)]={archivo:l?.archivo,gan:Ny,varia:h.clase==="continuo"?0:Dy,cada:0,continuo:h.clase==="continuo",respaldo:Uy[u]}}Ju(r,o)},suena(o,{fuerza:c=1}={}){let l=r+"/"+o;if(!Yt[l])return s(l);let u=pn[l],{accion:h}=dn(Yt[l]),d=mi.pedir(l,{sonido:u?.archivo||null,accion:h});return d.sono&&Zu(l,c),d.sono},mueve(o,c,l){let u=r+"/"+o;if(!Yt[u])return s(u);let h=pn[u],{accion:d}=dn(Yt[u]),m=mi.pedir(u,{sonido:h?.archivo||null,accion:d});return m.sono&&Qu(u,c,l),m.sono},seguir(o,c,{curva:l=[0,0,1,1]}={}){let u=r+"/"+o;if(!Yt[u])return s(u),()=>{};let h=Xi[dn(Yt[u]).accion].clase,d={S:a,ev:u,hecho:o,fuente:c,curva:l,clase:h,estado:{acum:0},archivo:null};return Ua.push(d),!Nu&&typeof requestAnimationFrame<"u"&&(Nu=!0,requestAnimationFrame(zp)),()=>{let m=Ua.indexOf(d);m>=0&&Ua.splice(m,1);let p=pn[u];h==="continuo"&&(mi.nivel(u,{sonido:p?.archivo||null,accion:dn(Yt[u]).accion,nivel:0}),p?.archivo&&Va(p.archivo,!1,0))}},eventos:()=>i.slice(),eleccion:()=>Object.fromEntries(i.map(o=>[o,pn[o]?.archivo||null])),registro:mi.registro,vaciarRegistro:mi.vaciar,quitar(){Lu.delete(r)}};function s(o){return mi.pedir(o,{sonido:null,accion:"golpe",declarado:!1}),console.warn(`Caquiztli: «${o}» no está declarado en kit/sonidos/eventos.js`),!1}return Lu.set(r,a),a._declarar(),a}Fp(Wu("sonidosVetados"));ju(r=>Fp(r.valor),"sonidosVetados");window.__caquiztli={registro:mi.registro,vaciar:mi.vaciar,eleccion:Fy};var By="1.0",ky="1.0.0",Uu=1,Gy=50,Vy=["mecanica","fluidos","electricidad","quimica","termico","optica"],Hy=["ambiente","estante","cuarentena"],Ou=8192;function KM(r){let{calibracion:e,semilla:t=1,depurar:i=!1,auditarCada:n=20,reloj:a=null,transaccion:s=!0,compensar:o=!0}=r;if(!e||typeof e!="object")throw new Error("Ollin: falta la calibración (no hay valores por omisión, docs/motor.md §1.3)");let c=P=>Vy.indexOf(P.id),l=[...r.modulos].sort((P,N)=>c(P)-c(N)),u=l.length;for(let P=0;P<u;P++){let N=l[P];if(N.interfaz!==Uu)throw new Error(`Ollin: el módulo «${N.id}» usa la interfaz ${N.interfaz} y este núcleo la ${Uu}`);for(let X of N.requiere||[]){let J=l.findIndex(Te=>Te.id===X);if(J<0||J>P)throw new Error(`Ollin: «${N.id}» requiere el módulo «${X}» antes que él`)}}let h=r.dtMs||Gy,d=h/1e3,m=[],p=new Map,g=[],_=!1;function f(P,N={}){if(_)throw new Error(`Ollin: la mesa ya está armada; «${P}» se declara antes del primer paso`);if(typeof P!="string"||!P)throw new Error("Ollin: una entidad necesita un id de texto");if(p.has(P))throw new Error(`Ollin: ya hay una entidad «${P}»`);return p.set(P,m.length),m.push({id:P,deposito:!!N.deposito,clase:N.clase||"objeto",props:N.props||{},de:N.de??-1}),m.length-1}let y=P=>{let N=p.get(P);if(N===void 0)throw new Error(`Ollin: no hay ninguna entidad «${P}»`);return N},x=0,w=0,S=0,M=0,I=0,R=new Float64Array(0),O=R,U=R,$=[],k=[],K=[],ne=[],pe=[],ie=[],V=["cuarentena"],Y=[],_e=0,Se=0,Le=new Int32Array(0),q=Le,T=new Uint8Array(0),ce=Le,F=T,se=0,te=0,fe=0,xe=0,Oe=0,j=0,oe=0,A=new Int32Array(Ou*3),Z=new Float64Array(Ou),b=0,v=0,C=0,H=0,B=[{nombre:"ollin_falla",mod:-1,atencion:!0}],W=0,ue=0,D=0,he=!1,be=0,Ae=0,de=new Uint8Array(u),ke=[],Pe=[],Ie=new Uint8Array(0),at=new Int32Array(0),Ke=new Float64Array(0),we=Ke,Ue=[],$e=[],rt="",ot=new Float64Array(1),st=new Float64Array(2),ut=new Float64Array(4),Fe=new Int32Array(16384),tt=new Float64Array(16384),Je=new Int32Array(1);function Mt(P,N,X){let J=Le[N],Te=q[N];T[N]&&X>P[J]&&(X=P[J]>0?P[J]:0);let Q=P[J],De=-X,le=Q+De;o&&(P[J+se]+=(Q<0?-Q:Q)>=(X<0?-X:X)?Q-le+De:De-le+Q),P[J]=le,Q=P[Te],le=Q+X,o&&(P[Te+se]+=(Q<0?-Q:Q)>=(X<0?-X:X)?Q-le+X:X-le+Q),P[Te]=le;let ye=te+N;Q=P[ye],le=Q+X,o&&(P[ye+S]+=(Q<0?-Q:Q)>=(X<0?-X:X)?Q-le+X:X-le+Q),P[ye]=le,ot[0]=X}function St(P,N){Mt(O,P,N)}function ft(){let P=Je[0];for(let N=0;N<P;N++)Mt(O,Fe[N],tt[N]);Je[0]=0}function vt(P,N,X){if(v<Ou){let J=v*3;A[J]=W,A[J+1]=P,A[J+2]=N,Z[v]=X===void 0?0:X,v++}else H++;B[P].atencion&&(he=!0)}function ni(){let P=O[j]+1831565813>>>0;O[j]=P;let N=Math.imul(P^P>>>15,P|1);N^=N+Math.imul(N^N>>>7,N|61),ut[0]=((N^N>>>14)>>>0)/4294967296}function z(){if(_)return;for(let le of Hy)f(le,{deposito:!0,clase:"deposito"});let P={entidad:f,indice:y,entidades:m,calibracion:e,tiene:le=>p.has(le)};for(let le of l)le.entidades?.(P);_=!0,x=m.length,F=new Uint8Array(x);for(let le=0;le<x;le++)F[le]=m[le].deposito?1:0,F[le]||I++;oe=y("cuarentena");for(let le=0;le<u;le++)for(let[ye,me]of Object.entries(l[le].libros||{}))for(let Ce of me.porSustancia||[ye]){let Ge=me.porSustancia?`${ye}:${Ce}`:ye;if($.some(Ne=>Ne.id===Ge))continue;let He=me.partes||[""];$.push({id:Ge,unidad:me.unidad,noNegativa:!!me.noNegativa,partes:He,base:Se,mod:le}),Se+=He.length*x}w=$.length;for(let le=0;le<u;le++){let ye=l[le];for(let[me,Ce]of Object.entries(ye.campos||{})){if(Y.some(Ge=>Ge.nombre===me))throw new Error(`Ollin: el campo «${me}» ya tiene dueño (regla N2)`);Y.push({nombre:me,mod:le,o:Y.length,min:Ce.min??-1/0,max:Ce.max??1/0,inicial:Ce.inicial??0,unidad:Ce.unidad})}for(let[me,Ce]of Object.entries(ye.eventos||{}))B.push({nombre:me,mod:le,atencion:!!Ce.atencion,causa:Ce.causa||null}),Ce.evento_salida&&B.push({nombre:Ce.evento_salida,mod:le,atencion:!1,causa:Ce.causa_salida||null})}let N=le=>{let ye=$.findIndex(me=>me.id===le);if(ye<0)throw new Error(`Ollin: no hay libro «${le}»`);return ye},X=(le,ye)=>{if(typeof ye=="number")return ye;let me=$[le].partes.indexOf(ye||"");if(me<0)throw new Error(`Ollin: el libro «${$[le].id}» no tiene la parte «${ye}»`);return me},J=le=>{let ye=V.indexOf(le);return ye<0&&(ye=V.length,V.push(le)),ye};function Te(le,ye,me,Ce,Ge,He){let Ne=typeof le=="number"?le:N(le),ze=$[Ne];return k.push(ze.base+X(Ne,me)*x+ye),K.push(ze.base+X(Ne,Ge)*x+Ce),ne.push(Ne),pe.push(J(He)),ie.push(ze.noNegativa&&!F[ye]?1:0),k.length-1}let Q=le=>{let ye=B.findIndex(me=>me.nombre===le);if(ye<0)throw new Error(`Ollin: no hay evento «${le}»`);return ye};for(let le=0;le<u;le++){let ye=l[le],me=ye.datos||{},Ce=He=>He&&typeof He=="object"&&"valor"in He?He.valor:He,Ge={N:x,dtS:d,dtMs:h,esDeposito:F,entidades:m,indice:y,calibracion:e,mio:null,modulo:ye.id,libro:N,cuenta:Te,evento:Q,casilla:(He,Ne)=>{let ze=N(He);return $[ze].base+X(ze,Ne)*x},campo:He=>{let Ne=Y.find(ze=>ze.nombre===He);if(!Ne)throw new Error(`Ollin: no hay campo «${He}»`);return Ne.o},extras:He=>{let Ne=_e;return _e+=He,Ne},dato(He,Ne,ze){let Tt=Ce(me[He]?.[Ne]?.[ze]);if(Tt==null)throw new Error(`Ollin: falta un dato: ${Ne}.${ze} (tabla de «${ye.id}», grupo ${He})`);return Tt},datoSi(He,Ne,ze){let Tt=Ce(me[He]?.[Ne]?.[ze]);return Tt===void 0?null:Tt},cal(He){let Ne=e;for(let Tt of He.split("."))Ne=Ne?.[Tt];let ze=Ce(Ne);if(ze==null)throw new Error(`Ollin: falta en la calibración: ${He}`);return ze},mover:St,movido:ot,colaCu:Fe,colaQ:tt,nCola:Je,asentar:ft,emitir:vt,azar:ni,mat:ut,expEn:Xu,lnEn:qu,potenciaEn:Yu,oCas:0,oCam:0,oExt:0,oCuar:0,get paso(){return W}};Ue.push(Ge),ye.armar(Ge)}ce=new Int32Array(Se).fill(-1);for(let le=0;le<w;le++)for(let ye=0;ye<$[le].partes.length;ye++)for(let me=0;me<x;me++)F[me]||(ce[$[le].base+ye*x+me]=Te(le,me,ye,oe,0,"cuarentena"));S=k.length,Le=Int32Array.from(k),q=Int32Array.from(K),T=Uint8Array.from(ie),se=Se,te=2*Se,fe=te+2*S,xe=fe+x,Oe=xe+Y.length*x,j=Oe+_e,M=j+1,R=new Float64Array(M),O=s?new Float64Array(M):R,U=i?new Float64Array(M):R,Ie=new Uint8Array(x),at=new Int32Array(x),Ke=new Float64Array(w),we=new Float64Array(w);for(let le of Y)for(let ye=0;ye<x;ye++)R[xe+le.o*x+ye]=le.inicial;R[j]=t>>>0;for(let le=0;le<u;le++){let ye=Ue[le];ye.oCam=xe,ye.oExt=Oe,ye.oCuar=fe,l[le].iniciar?.(ye,R)}let De=O;O=R;for(let[le,ye,me]of g){let Ce=l[le].acciones[ye],Ge=Ce.preparar(Ue[le],...me);Pe.push({mod:le,acc:ye,v:Array.from(Ge)}),Ce.aplicar(Ue[le],R,Ge)}for(let le=0;le<u;le++)l[le].derivar?.(Ue[le],R);O=De,b=v,g.length=0;for(let le=0;le<w;le++){Ci(R,le,o),Ke[le]=st[0];let ye=0,me=$[le];for(let Ce=0;Ce<me.partes.length*x;Ce++){let Ge=R[me.base+Ce];F[Ce%x]||(ye+=Ge<0?-Ge:Ge)}we[le]=ye}if(!Fn(R,!0)||!On(R))throw new Error(`Ollin: la mesa no pasa los invariantes al armarse (${rt})`);ka()}function Ci(P,N,X){let J=$[N],Te=J.partes.length*x,Q=0,De=0;for(let le=0;le<Te;le++){let ye=P[J.base+le],me=Q+ye;De+=(Q<0?-Q:Q)>=(ye<0?-ye:ye)?Q-me+ye:ye-me+Q,Q=me,X&&(ye=P[se+J.base+le],me=Q+ye,De+=(Q<0?-Q:Q)>=(ye<0?-ye:ye)?Q-me+ye:ye-me+Q,Q=me)}st[0]=Q+De}function Un(P,N){let X=0;for(let J=0;J<S;J++)ne[J]===N&&F[Le[J]%x]&&P[te+J]>0&&(X+=P[te+J]);st[1]=X>we[N]?X:we[N]}function yt(P=R,N=o){z();let X=[];for(let J=0;J<w;J++){Ci(P,J,N),Un(P,J);let Te=st[0]-Ke[J],Q=st[1];X.push({libro:$[J].id,unidad:$[J].unidad,error:Te,escala:Q,relativo:Q>0?Math.abs(Te)/Q:Math.abs(Te)})}return X}function On(P){for(let N=0;N<w;N++){Ci(P,N,o),Un(P,N);let X=st[0]-Ke[N];if(!((X<0?-X:X)<=1e-9*st[1]))return rt=`el libro «${$[N].id}» no cuadra`,!1}return!0}function Fn(P,N){let X=0;for(let J=0;J<x;J++)if(Ie[J]=0,!(F[J]||P[fe+J])){for(let Te=0;Te<w;Te++){let Q=$[Te];for(let De=0;De<Q.partes.length;De++){let le=P[Q.base+De*x+J];(le-le!==0||Q.noNegativa&&le<0)&&(Ie[J]=1,rt=`«${m[J].id}»: ${Q.id} no es un número válido`)}}if(N)for(let Te=0;Te<Y.length;Te++){let Q=P[xe+Te*x+J];Q>=Y[Te].min&&Q<=Y[Te].max||(Ie[J]=1,rt=`«${m[J].id}»: ${Y[Te].nombre} fuera de rango`)}Ie[J]&&X++}for(let J=0;J<u;J++){let Te=l[J].invariantes;if(!de[J]&&Te){let Q=Te(Ue[J],P,Ie);Q&&(X+=Q,rt=`invariante de «${l[J].id}»`)}}return X===0}function Pr(P){for(let N=0;N<Y.length;N++){if(Y[N].mod===P)continue;let X=xe+N*x;for(let J=0;J<x;J++)if(O[X+J]!==U[X+J]&&!(O[X+J]!==O[X+J]&&U[X+J]!==U[X+J]))return Y[N].nombre}return null}function Oa(){for(;D<ke.length&&ke[D].paso<=W;){let P=ke[D++];P.acc!=="__nula"&&!de[P.mod]&&l[P.mod].acciones[P.acc].aplicar(Ue[P.mod],O,P.v)}}function Fa(){if(s){let P=R;R=O,O=P}b=v,ue=D}function qi(P,N,X){$e.push({paso:W,modulo:X>=0?l[X].id:"",invariante:P,entidad:N>=0?m[N].id:null})}function za(){let P=i||(W+1)%n===0;for(let N=0;N<=I+u+8;N++){s&&O.set(R),v=b,D=ue,he=!1;let X=!1,J=-1,Te=!0,Q=null;try{Oa(),Te=!1;for(let me=0;me<u&&!Q;me++){if(de[me])continue;J=me,i&&U.set(O);let Ce=l[me],Ge=Ce.subpasos||1;for(let He=0;He<Ge;He++)Ce.paso(Ue[me],O,d/Ge);if(i&&(Q=Pr(me),Q)){rt=`«${Ce.id}» escribió en una casilla ajena: ${Q} (regla N2)`;break}J=-1}!Q&&J<0&&(X=Fn(O,P),X&&P&&(X=On(O)))}catch(me){rt=`«${Te?"una acción de la mano":l[J].id}» lanzó: ${me instanceof Error?me.message:me}`,Te&&(J=-2)}if(X){Fa(),W++;return}if(Ae++,J>=0){s&&O.set(R),v=b,de[J]=1,vt(0,-1,J),qi(rt,-1,J),be++,b=v;continue}if(J===-2){let me=D-1;s&&O.set(R),v=b,qi(rt,-1,-1),be++,me>=ue&&me<ke.length&&(ke[me]={paso:ke[me].paso,mod:ke[me].mod,acc:"__nula",v:[]}),vt(0,-1,-1),b=v;continue}let De=0;for(let me=0;me<u&&De===0;me++){let Ce=l[me].culpables;!de[me]&&Ce&&(De=Ce(Ue[me],O,Ie,at))}if(De===0)for(let me=0;me<x;me++)Ie[me]&&(at[De++]=me);if(s&&O.set(R),v=b,D=ue,De===0||!s){for(let me=0;me<u;me++)de[me]=1;vt(0,-1,-1),qi(rt,-1,-1),b=v,be++,W++;return}let le=!1;for(let me=0;me<De;me++){let Ce=at[me];for(let Ge=Ce;Ge<Se;Ge+=x)if(ce[Ge]>=0){let He=O[Ge];He-He===0?Mt(O,ce[Ge],He):(O[Ge]=0,le=!0)}O[fe+Ce]=1,vt(0,Ce,0),qi(rt,Ce,-1),be++}(le||!Ba(O))&&Ri(O);let ye=R;R=O,O=ye,b=v}for(let N=0;N<u;N++)de[N]=1;W++}function Ba(P){for(let N=0;N<2*Se+2*S;N++)if(P[N]-P[N]!==0)return!1;return!0}function Ri(P){for(let N=0;N<2*Se+2*S;N++)P[N]-P[N]!==0&&(P[N]=0);for(let N=0;N<w;N++)Ci(P,N,o),Ke[N]=st[0];$e.push({paso:W,modulo:"",invariante:"un libro tenía un número roto: se volvió a anclar",entidad:null})}let fn=new Map;function Ir(){for(;C<b;C++){let P=C*3,N=B[A[P+1]].nombre,X=A[P+2],J=X>=0?m[X].id:"";for(let Te of[`${N}|${J}`,`${N}|*`]){let Q=fn.get(Te);if(Q)for(let De of Q)try{De({evento:N,id:J,paso:A[P],dato:Z[C]})}catch(le){console.warn("ollin: falló quien escuchaba",N,le)}}}}let gn={__t:0},gi=[],_n=-1;function ka(){for(let P=0;P<u;P++)l[P].planos?.(Ue[P],(N,X)=>{gi.push([N,X]),gn[N]=X(R)})}let Yi=new Map,$i=new Map,Lr=new Map;function Nr(){for(let P of $i.values())W>=P.sig&&(P.t.push(W*h/1e3),P.v.push(+P.leer(R)),P.sig=W+P.cada)}let E=0,G=-1,ee=new Map,ae=0;function re(){for(ae>b&&(ae=b);ae<b;ae++){let P=ae*3,N=B[A[P+1]];if(!N.causa)continue;let X=A[P+2],J=X>=0?m[X].id:"",Te=null;try{Te=N.causa(Ue[N.mod],R,X,Z[ae])}catch(De){console.warn(`Ollin: la causa de «${N.nombre}» lanzó:`,De)}if(!Te)continue;let Q=Object.freeze({evento:N.nombre,id:J,paso:A[P],t_s:A[P]*h/1e3,...Te});if(ee.delete(`${N.nombre}|${J}`),ee.set(`${N.nombre}|${J}`,Q),ee.set(`${N.nombre}|*`,Q),ee.size>512)for(let De of ee.keys()){ee.delete(De);break}}}function Ee(){za(),re(),$i.size&&Nr()}let ve={factor:1,presupuestoMs:1/0,pausado:!1,get paso(){return W},get t_s(){return W*h/1e3},get fallas(){return be},get descartes(){return Ae},get armado(){return _},get eventosPerdidos(){return H},get adelantando(){return G>=0},dtMs:h,reportes:$e,get version(){return{api:By,nucleo:ky,interfaz:Uu,modulos:Object.fromEntries(l.map(P=>[P.id,P.version])),datos:Object.fromEntries(l.filter(P=>P.datos).map(P=>[P.id,`${P.datos?.version} (${P.datos?.fecha})`])),calibracion:e.version||"sin versión"}},armar(){return z(),ve},objeto(P,N={}){return f(P,{props:N,clase:N.clase||"objeto"}),ve},apagado:P=>de[l.findIndex(N=>N.id===P)]===1,enCuarentena(P){return z(),R[fe+y(P)]===1},darPasos(P){z();for(let N=0;N<P;N++)Ee();Ir()},adelantar(P,N=64){z(),G=W+Math.round(P*1e3/h),ve.factor=N},pausar(P=!0){ve.pausado=P},cuadro(P){if(z(),ve.pausado||!(P>0))return 0;P>250&&(P=250),E+=P*ve.factor;let N=250*ve.factor;E>N&&(E=N);let X=0,J=ve.presupuestoMs<1/0&&a?a():0;for(;E>=h;){if(G>=0&&W>=G){G=-1,ve.factor=1,E=0;break}if(Ee(),E-=h,X++,he&&ve.factor>1){G=-1,ve.factor=1,E=0;break}if(ve.presupuestoMs<1/0&&a&&(X&7)===0&&a()-J>ve.presupuestoMs)break}return X&&Ir(),X},ver(P){z();let N=y(P),X=Yi.get(P);X||(X={id:P,en_cuarentena:!1},Yi.set(P,X)),X.en_cuarentena=R[fe+N]===1;for(let J=0;J<u;J++)l[J].vista?.(Ue[J],R,N,X);return X},estado(){if(z(),_n!==W){_n=W,gn.__t=W*h;for(let P=0;P<gi.length;P++)gn[gi[P][0]]=gi[P][1](R)}return gn},cuando(P,N,X){typeof N=="function"&&(X=N,N="*");let J=`${P}|${N}`,Te=fn.get(J);Te||(Te=[],fn.set(J,Te)),Te.push(X);let Q=Te;return()=>{let De=Q.indexOf(X);De>=0&&Q.splice(De,1)}},porque(P,N){return P&&typeof P=="object"&&(N=P.id,P=P.evento),ee.get(`${P}|${N===void 0?"*":N}`)??null},eventos(){let P=[];for(let N=0;N<b;N++)P.push({paso:A[N*3],evento:B[A[N*3+1]].nombre,id:A[N*3+2]>=0?m[A[N*3+2]].id:"",dato:Z[N]});return P},auditar:yt,seguir(P,{cada_s:N=1}={}){z();let X=gi.find(J=>J[0]===P);if(!X)throw new Error(`Ollin: no hay casilla «${P}» en M.estado()`);$i.has(P)||$i.set(P,{cada:Math.max(1,Math.round(N*1e3/h)),leer:X[1],t:[],v:[],sig:W}),Nr()},historial(P){let N=$i.get(P);return N?{t_s:N.t,valor:N.v}:null},marcar(P){z(),Lr.set(P,{paso:W,acu:R.slice(te,te+2*S)})},balance(P,{desde:N}={}){z();let X=y(P),J=N?Lr.get(N):null,Te=[];if(N&&!J)throw new Error(`Ollin: no hay ninguna marca «${N}»`);for(let Q=0;Q<S;Q++){let De=Le[Q]%x,le=q[Q]%x;if(De!==X&&le!==X)continue;let ye=R[te+Q]+R[te+S+Q]-(J?J.acu[Q]+J.acu[S+Q]:0);ye!==0&&Te.push({libro:$[ne[Q]].id,unidad:$[ne[Q]].unidad,de:m[De].id,a:m[le].id,motivo:V[pe[Q]],cantidad:ye})}return Te},huella(){z();let[P,N]=Ga(new Uint8Array(R.buffer,R.byteOffset,R.byteLength));return[P,N]=Ga(new Uint8Array(A.buffer,0,b*12),P,N),[P,N]=Ga(Uint8Array.of(W&255,W>>>8&255,W>>>16&255,W>>>24,...de),P,N),Ho(P)+Ho(N)},guardar(){z();let P=new Uint8Array(R.buffer,R.byteOffset,R.byteLength),N="";for(let X=0;X<P.length;X++)N+=(P[X]<16?"0":"")+P[X].toString(16);return JSON.stringify({ollin:ve.version,tam:M,paso:W,iBit:ue,apagados:Array.from(de),fallas:be,nEv:b,ev:Array.from(A.subarray(0,b*3)),evd:Array.from(Z.subarray(0,b)),semilla:t,iniciales:Pe,bitacora:ke,tot0:Array.from(Ke),estado:N})},cargar(P){z();let N=JSON.parse(P);if(JSON.stringify(N.ollin)!==JSON.stringify(ve.version)||N.tam!==M)throw new Error("Ollin: estado guardado de otra versión o de otra mesa: la práctica empieza de cero");let X=new Uint8Array(R.buffer,R.byteOffset,R.byteLength);for(let J=0;J<X.length;J++)X[J]=parseInt(N.estado.substr(J*2,2),16);W=N.paso,ue=N.iBit,de.set(N.apagados),be=N.fallas,b=N.nEv,A.set(N.ev),Z.set(N.evd),C=b,ae=b,ee.clear(),E=0,G=-1,ve.factor=1,ke.length=0;for(let J of N.bitacora)ke.push(J);Ke.set(N.tot0),_n=-1},reporte(){return z(),{ollin:ve.version,semilla:t,paso:W,iniciales:Pe,bitacora:ke.slice(),fallas:$e.slice(),huella:ve.huella()}},bitacora:()=>ke.slice(),interno(){return z(),{E:R,N:x,NL:w,NC:S,TAM:M,libros:$,campos:Y,ents:m,motivos:V,oCam:xe,oExt:Oe,oCuar:fe,oAcu:te,ctxs:Ue,modulos:l}}};for(let P=0;P<u;P++)for(let[N,X]of Object.entries(l[P].acciones||{})){if(N in ve)throw new Error(`Ollin: la acción «${N}» de «${l[P].id}» choca con el núcleo o con otro módulo`);ve[N]=(...J)=>{if(!_)return X.definir?.({entidad:f,indice:y,entidades:m,tiene:Q=>p.has(Q)},...J),g.push([P,N,J]),ve;let Te=X.preparar(Ue[P],...J);return ke.push({paso:W,mod:P,acc:N,v:Array.from(Te)}),_n=-1,ve}}for(let P=0;P<u;P++)for(let[N,X]of Object.entries(l[P].consultas||{})){if(N in ve)throw new Error(`Ollin: la consulta «${N}» de «${l[P].id}» choca con el núcleo o con otro módulo`);ve[N]=(...J)=>(z(),X(Ue[P],R,...J))}return ve}var mn={version:"1.4.0",fecha:"2026-12-24",nota:"Tabla del módulo térmico de Ollin. Cada valor trae su fuente (claves en «fuentes», las mismas de docs/motor.md §1.4). Un dato sin fuente abierta va con «verificar»: si además no tiene valor (null), la mesa que lo necesite no se arma. Unidades SI salvo que el nombre diga otra cosa.",fuentes:{MI:"MakeItFrom, IEC 60672 tipo C 110, porcelana silícea (makeitfrom.com/material-properties/Plastic-Processed-Siliceous-Porcelain-IEC-60672-Type-C-110)",N:"NIST Chemistry WebBook (webbook.nist.gov): agua ID=C7732185, etanol ID=C64175, cloruro de sodio ID=C7647145",O:"OpenStax, University Physics Volume 2 (CC BY), cap. 1: tablas 1.3, 1.4 y 1.5",O1:"OpenStax, University Physics Volume 1 (CC BY), tabla 14.2",P:"PubChem (PUG-View): etanol CID 702, cloruro de sodio CID 5234, sacarosa CID 5988",F:"Flinn Scientific, citada en plantilla/modelos/mechero/datos.json (fuente S1)",A:"Arizona State University, citada en plantilla/modelos/mechero/datos.json (fuente S2)",R:"docs/referencias/calor.md (fichero de referencias de calor). §2, alambre de nicrom: verificado con Claude Science el 16 dic 2026 (modelo de bloque único; script calculos_lab.py) y aprobado por Gato; fichas Nichrome 80 y Kanthal Nikrothal citadas ahí"},sustancias:{agua:{c_liquido:{valor:4186,unidad:"J/(kg·K)",fuente:"O t. 1.3"},c_solido:{valor:2090,unidad:"J/(kg·K)",fuente:"O t. 1.3 (hielo)"},calor_fusion:{valor:334e3,unidad:"J/kg",fuente:"O t. 1.4 (a 0.00 °C)"},densidad_solido_kg_m3:{valor:917,unidad:"kg/m³",fuente:"O1 t. 14.2 (hielo a 0 °C)"},c_vapor:{valor:2020,unidad:"J/(kg·K)",fuente:"O t. 1.3"},calor_vaporizacion:{valor:2256e3,unidad:"J/kg",fuente:"O t. 1.4"},ebullicion_normal_K:{valor:373.15,unidad:"K",fuente:"O t. 1.4 (100.0 °C)"},masa_molar_kg_mol:{valor:.0180153,unidad:"kg/mol",fuente:"N (encabezado de la página del agua)",verificar:"valor de libro; confirmar con la página a la vista"},densidad_kg_m3:{valor:998.2,unidad:"kg/m³",fuente:"O1 t. 14.2 (20 °C)"},antoine_ebullicion:{valor:[5.08354,1663.125,-45.622],unidad:"log10 P(bar) = A − B/(T(K) + C)",fuente:"N (Bridgeman y Aldrich, 1964), 344 a 373 K"},antoine:{valor:[4.6543,1435.264,-64.848],unidad:"log10 P(bar) = A − B/(T(K) + C)",fuente:"N (Stull, 1947), 255.9 a 373 K; para evaporar sin hervir"}},etanol:{c_liquido:{valor:2450,unidad:"J/(kg·K)",fuente:"O t. 1.3"},calor_vaporizacion:{valor:854e3,unidad:"J/kg",fuente:"O t. 1.4"},ebullicion_normal_K:{valor:351.45,unidad:"K",fuente:"O t. 1.4 (78.3 °C)"},masa_molar_kg_mol:{valor:.04607,unidad:"kg/mol",fuente:"P"},densidad_kg_m3:{valor:789.3,unidad:"kg/m³",fuente:"P (CRC, 95.ª ed.), 20 °C"},antoine:{valor:[5.24677,1598.673,-46.424],unidad:"log10 P(bar) = A − B/(T(K) + C)",fuente:"N (Ambrose y Sprake, 1970), 292.77 a 366.63 K"}},sal:{c_solido:{valor:864,unidad:"J/(kg·K)",fuente:"N (Shomate, Chase 1998): 50.50 J/(mol·K) a 298 K entre 58.44 g/mol"},masa_molar_kg_mol:{valor:.05844,unidad:"kg/mol",fuente:"P"},iones:{valor:2,fuente:"NaCl → Na⁺ + Cl⁻"},densidad_kg_m3:{valor:2170,unidad:"kg/m³",fuente:"P (CRC, 94.ª ed.), 25 °C"},solubilidad_g_100g:{valor:[[25,36]],unidad:"[°C, g por 100 g de agua]",fuente:"P (CRC, 94.ª ed.)"},solubilidad_caliente_pendiente:{valor:null,candidato:[100,40.1],fuente:"P (Merck Index, 2013): 1 g en 2.6 mL de agua hirviendo",verificar:"supone que los mL se miden en caliente; cuando se confirme (T7) entra como segundo punto de solubilidad_g_100g"}},azucar:{c_solido:{valor:null,verificar:"calor específico de la sacarosa: sin fuente abierta"},masa_molar_kg_mol:{valor:.3423,unidad:"kg/mol",fuente:"P",verificar:"valor de libro; confirmar con la página a la vista"},iones:{valor:1,fuente:"no se disocia"},solubilidad_g_100g:{valor:[[25,200.6]],unidad:"[°C, g por 100 g de agua]",fuente:"P (ICSC): 200 g por 100 mL a 25 °C"}},arena:{c_solido:{valor:840,unidad:"J/(kg·K)",fuente:"O t. 1.3 («concreto, granito»: aproximación)"},densidad_kg_m3:{valor:2600,unidad:"kg/m³",verificar:"sin fuente abierta (igual que en sustancias.json)"}}},materiales:{vidrio:{calor_especifico:{valor:840,unidad:"J/(kg·K)",fuente:"O t. 1.3"}},borosilicato:{calor_especifico:{valor:840,unidad:"J/(kg·K)",fuente:"O t. 1.3 (vidrio genérico)",verificar:"la ficha de DURAN solo trae gráfica"}},cobre:{calor_especifico:{valor:387,unidad:"J/(kg·K)",fuente:"O t. 1.3"}},hierro:{calor_especifico:{valor:452,unidad:"J/(kg·K)",fuente:"O t. 1.3 (hierro, acero)"}},aluminio:{calor_especifico:{valor:900,unidad:"J/(kg·K)",fuente:"O t. 1.3"}},madera:{calor_especifico:{valor:1700,unidad:"J/(kg·K)",fuente:"O t. 1.3"}},porcelana:{calor_especifico:{valor:830,unidad:"J/(kg·K)",fuente:"MI",verificar:"porcelana C 110, el tipo de la de laboratorio; la página no dice a qué temperatura. Confirmar con una ficha de laboratorio (Engineering ToolBox da 1070 a 1085, sin decir qué porcelana)"}},acero_inoxidable:{calor_especifico:{valor:null,verificar:"sin fuente abierta"}},nicromo:{calor_especifico:{valor:450,unidad:"J/(kg·K)",fuente:"R §2 (0.44–0.46 J/(g·°C) a 20 °C; sube a ≈ 0.63 a 800 °C)",verificar:"valor tomado del fichero; el carril A no abrió la ficha de Kanthal. No cambia los tiempos del alambre (salen de τ), solo cuánta energía guarda"}},laton:{calor_especifico:{valor:null,verificar:"sin fuente abierta"}},tela_asbesto:{calor_especifico:{valor:null,verificar:"sin fuente abierta"}}},alambres:{"nicrom_0.5mm":{diametro_mm:{valor:.5,unidad:"mm",fuente:"R §2 (aprobado por Gato, 16 dic)"},tau_calentar_s:{valor:1.2,unidad:"s",fuente:"R §2: hacia la temperatura máxima en la flama azul (modelo completo: 1.0–1.3 s)"},maximo_en_flama_C:{valor:950,unidad:"°C",fuente:"R §2: 862–955 °C en flama de 1300 °C con gases de 1.5 a 6 m/s"},tau_enfriar_s:{valor:4.8,unidad:"s",fuente:"R §2: hacia el ambiente (modelo completo: 4.5–5.2 s)"},rojo_C:{valor:800,unidad:"°C",fuente:"R §2: bandera alambre_rojo, rojo cereza opaco (aprobado por Gato, 16 dic; antes 900)"},deja_de_brillar_C:{valor:525,unidad:"°C",fuente:"R §2: punto de Draper"},histeresis_rojo_C:{valor:25,unidad:"°C",ilustrativo:"sin fuente: solo evita que la bandera parpadee justo en 800 °C"}}},flama:{azul_punta_C:{valor_min:1200,valor_max:1500,unidad:"°C",fuente:"A («about 1200 °C») y F (1500 °C)"},azul_cono_C:{valor_min:300,valor_max:350,unidad:"°C",fuente:"F: dentro del cono de gas sin quemar"},azul_pared_C:{valor:null,verificar:"sin fuente abierta; la orilla sí quema la madera (University of Waterloo, Chem 13 News)"},azul_envoltura_C:{valor:null,verificar:"sin fuente abierta"},amarilla_C:{valor:null,verificar:"no se encontró"}}};var et=273.15,jy=567e-10,Ar=2.302585092994046,Xy=.2,Jp=1e-12,qy=8.314462618,Yy=44.097,fi=1e-6,Dn=1,Er=5e3,$y=4,Bp=["liquido","disuelto","solido"],ii=0,wr=1,wt=2,kp=["apagada","amarilla","azul","calada","sopla"],Gp=["ninguno","aviso","rojo"],Ut=Object.keys(mn.sustancias),Me=Ut.length,dt=Ut.indexOf("agua"),Pt=r=>r-r===0,bt=(r,e)=>{if(typeof r!="number"||!Pt(r))throw new Error(`Ollin: ${e} debe ser un número (llegó ${r})`);return r},Xe=(r,e)=>{if(bt(r,e)<0)throw new Error(`Ollin: ${e} no puede ser negativo (llegó ${r})`);return r},Vp={id:"termico",version:"1.8.1",interfaz:1,requiere:[],libros:{energia:{unidad:"J"},masa:{unidad:"kg",porSustancia:Ut,partes:Bp,noNegativa:!0}},campos:{temperatura_K:{unidad:"K",inicial:et+20,min:Dn,max:Er,lectura:"°C"},potencia_W:{unidad:"W",inicial:0,min:-1e6,max:1e6},flama_W:{unidad:"W",inicial:0,min:0,max:1e6},flama_de:{unidad:"índice",inicial:-1,min:-1,max:1e6},hirviendo:{unidad:"0/1",inicial:0,min:0,max:1},racha:{unidad:"pasos",inicial:0,min:-1e9,max:1e9},hierve:{unidad:"0/1",inicial:0,min:0,max:1},ebullicion_K:{unidad:"K",inicial:0,min:0,max:Er},vapor_kg_s:{unidad:"kg/s",inicial:0,min:0,max:1e3},pos_x:{unidad:"m",inicial:0,min:-1e3,max:1e3},pos_y:{unidad:"m",inicial:0,min:-1e3,max:1e3},pos_z:{unidad:"m",inicial:0,min:-1e3,max:1e3},con_pos:{unidad:"0/1",inicial:0,min:0,max:1},cercania:{unidad:"0–1",inicial:0,min:0,max:1},caliente:{unidad:"0/1",inicial:0,min:0,max:1},casi_seco:{unidad:"0/1/2",inicial:0,min:0,max:2},seco:{unidad:"0/1",inicial:1,min:0,max:1},saturado:{unidad:"0/1",inicial:0,min:0,max:1},cristales:{unidad:"0/1",inicial:0,min:0,max:1},agitacion:{unidad:"0–1",inicial:0,min:0,max:1},mezcla_sin_datos:{unidad:"0/1",inicial:0,min:0,max:1},llave:{unidad:"grados",inicial:0,min:0,max:360},collarin:{unidad:"grados",inicial:0,min:0,max:360},encendida:{unidad:"0/1",inicial:0,min:0,max:1},tipo_flama:{unidad:"0–4",inicial:0,min:0,max:4},util_W:{unidad:"W",inicial:0,min:0,max:1e6},cerca_azul:{unidad:"0–1",inicial:0,min:0,max:1},rojo:{unidad:"0/1",inicial:0,min:0,max:1},riesgo_violenta:{unidad:"0/1",inicial:0,min:0,max:1},gas_g_s:{unidad:"g/s",inicial:0,min:0,max:1e3},gas_suelto_g:{unidad:"g",inicial:0,min:0,max:1e3},sopla_s:{unidad:"s",inicial:0,min:0,max:1e6},sostiene:{unidad:"índice",inicial:-1,min:-1,max:1e6},mano_K:{unidad:"K",inicial:et+20,min:Dn,max:Er},mano_nivel:{unidad:"0/1/2",inicial:0,min:0,max:2},mano_causa:{unidad:"índice",inicial:-1,min:-1,max:1e6}},derivadas:{temperatura:{unidad:"K",min:Dn,max:Er,lectura:"°C"}},subpasos:1,datos:mn,eventos:{hierve:{umbral:!0,atencion:!0,entra:"4 pasos seguidos hirviendo (0.2 s)",sale:"20 pasos seguidos sin hervir (1 s)",evento_salida:"deja_de_hervir",causa(r,e,t){let i=r.mio,n=i.cont[t];if(!(n>=0))return null;let a=0;for(let s=0;s<Me;s++)a+=e[i.casM[s*3+1]+n];return{causa:"llega_a_ebullicion",datos:{temperatura_C:e[i.o_temperatura_K+n]-et,ebullicion_C:e[i.o_ebullicion_K+n]-et,ebullicion_agua_del_lugar_C:Fu(r,e[i.xAmb+1])-et,presion_kPa:e[i.xAmb+1]*.001,disuelto_g:a*1e3,calor_de_flama_W:e[i.o_flama_W+t]},regla:"temperatura_C >= ebullicion_C",que_lo_cambiaria:[{que:"calor_de_flama_W",hacia:"menos",hasta:null},{que:"presion_kPa",hacia:"mas",hasta:null}]}}},se_seca:{atencion:!0},casi_seco:{umbral:!0,atencion:!0,entra:"menos de casi_seco_mL.entra de líquido",sale:"más de casi_seco_mL.sale"},cristaliza:{umbral:!0,entra:"aparece el primer cristal",sale:"ya no quedan cristales",causa:(r,e,t)=>Kp(r,e,t,"queda_solido_y_ya_casi_no_cabe","sin_disolver_g > 0 y disuelto_g >= 0.98 * maximo_g")},se_satura:{umbral:!0,entra:"lo disuelto llega al máximo",sale:"baja de 98 % del máximo",causa:(r,e,t)=>Kp(r,e,t,"disuelto_llega_al_maximo","disuelto_g >= maximo_g")},caliente:{umbral:!0,entra:"sube de caliente_C.entra",sale:"baja de caliente_C.sale",evento_salida:"se_enfria"},se_enciende:{},se_apaga:{causa(r,e,t,i){let n=r.mio,a=n.fl,s=Math.min(1,e[n.o_llave+t]/a.llave_max_grados),o=a.aire_primario_max*Math.min(1,e[n.o_collarin+t]/a.collarin_max_grados),c={gas:s,aire_primario:o,flama_anterior:i,aire_max_sin_soplar:a.lambda_2,gas_min_para_soplar:a.gas_poco,sopla_apaga_s:a.sopla_apaga_s};return s>0?i===4?{causa:"flama_despegada",datos:c,regla:"aire_primario > aire_max_sin_soplar y gas >= gas_min_para_soplar durante sopla_apaga_s",que_lo_cambiaria:[{que:"aire_primario",hacia:"menos",hasta:a.lambda_2},{que:"gas",hacia:"menos",hasta:a.gas_poco}]}:{causa:"se_apago_a_mano",datos:c,regla:"encendida == 0",que_lo_cambiaria:[]}:{causa:"se_cerro_el_gas",datos:c,regla:"gas == 0",que_lo_cambiaria:[{que:"gas",hacia:"mas",hasta:null}]}}},llamarada:{atencion:!0,causa(r,e,t,i){let n=r.mio.gas;return n?{causa:"gas_suelto_en_rango",datos:{gas_fraccion:i,limite_inferior:n.lie,limite_superior:n.lse,volumen_L:n.vol_m3*1e3},regla:"gas_fraccion >= limite_inferior al prender (arriba del superior prende por la orilla de la nube)",que_lo_cambiaria:[{que:"gas_fraccion",hacia:"menos",hasta:n.lie}]}:null}},peligro_aviso:{umbral:!0,entra:"lo más caliente cerca de la mano llega a peligro.aviso_C (o baja de rojo a aviso)",sale:"baja de aviso_C − histeresis_C",evento_salida:"peligro_pasa"},peligro_rojo:{umbral:!0,atencion:!0,entra:"llega a peligro.rojo_C",sale:"baja de rojo_C − histeresis_C"},alambre_rojo:{umbral:!0,entra:"el alambre llega a su rojo_C (tabla «alambres»: 800 °C, rojo cereza opaco)",sale:"baja de rojo_C − histeresis_rojo_C",evento_salida:"alambre_deja_el_rojo"},ebullicion_violenta:{umbral:!0,atencion:!0,entra:"recipiente de boca angosta en la flama, líquido quieto y a menos de ebullicion_violenta.margen_C de hervir",sale:"se retira de la flama, se agita, se seca o se enfría margen_C + histeresis_C",evento_salida:"ebullicion_violenta_pasa"},se_funde:{atencion:!0}},limites:[{que:"Un cuerpo, una sola temperatura",deja_de_valer:"cuerpo largo o grueso calentado de un lado",hace:"la pieza lo parte en tramos"},{que:"El líquido es una sola temperatura",deja_de_valer:"líquido quieto calentado solo del fondo (hervor violento, §2.7)",hace:"la proyección no se simula (no hay evento «proyecta»); sí se avisa el riesgo con «ebullicion_violenta»"},{que:"El alambre delgado sigue una exponencial de calibración",deja_de_valer:"otra flama que la azul de 1300 °C, otro grosor, alambre a medias dentro de la flama",hace:"solo calienta en la flama azul; cada grosor es una fila de la tabla «alambres»; se aleja ≤ 27 °C del modelo completo"},{que:"Método de primer orden (Euler implícito)",deja_de_valer:"algo cambia más rápido que el paso de 50 ms",hace:"llega al mismo final y conserva la energía; el camino se suaviza"},{que:"La flama es una zona con potencia de calibración",deja_de_valer:"viento, varias flamas sobre un mismo cuerpo",hace:"cada cuerpo recibe de una sola flama; el viento no se simula"},{que:"El cono de gas sin quemar es una pregunta (M.enFlama), no una zona fría para los cuerpos",deja_de_valer:"un cuerpo chico puesto justo adentro del cono",hace:"la zona caliente lo calienta como siempre; la pieza que entra a la flama pregunta con M.enFlama. El alto del cono sale de una rapidez del gas supuesta"},{que:"Tipo de flama por cortes de calibración",deja_de_valer:"se quiere el mechero real: los cortes del collarín, cuánto calienta la calada y cuánto dura la que sopla no tienen fuente",hace:"luminosa, azul, calada o sopla según collarín y llave; la calada y la que sopla calientan una fracción de la azul (factor_calada, factor_sopla) en la misma zona; la que sopla se apaga a los sopla_apaga_s. La calada no calienta el tubo del mechero (no es un cuerpo de Ollin todavía)"},{que:"Gasto de gas de calibración",deja_de_valer:"se quiere el gasto real del mechero de la escuela o su relación con la potencia útil",hace:"gas_g_s = gasto_max_g_s × llave / llave_max (lineal); gasto_max_g_s es de prueba, «verificar» (T8). La potencia útil sigue saliendo de potencia_util_W, no del gasto"},{que:"Gas suelto como un solo número cerca de la boca",deja_de_valer:"importa dónde está el gas (corrientes, cuarto cerrado) o la llamarada",hace:"se junta lo que no arde y se dispersa con τ = gas_ventila_s. La llamarada es un evento al prender (fracción de gas en flama.llamarada.volumen_L, un supuesto, desde el límite inferior del propano; arriba del superior prende por la orilla de la nube, que no se dibuja aparte): no tiene tamaño, forma ni calor, y solo la prende la flama del propio quemador"},{que:"Convección al aire y películas con coeficiente constante",deja_de_valer:"corriente fuerte; líquido hirviendo o agitado",hace:"calibración; se declara"},{que:"Lo disuelto sube el punto de ebullición con la cuenta ideal",deja_de_valer:"salmuera concentrada (al saturar da +5.7 °C y lo medido es +8.3 °C)",hace:"se declara en la ficha"},{que:"Mezclas de líquidos con la cuenta ideal",deja_de_valer:"agua con alcohol (sin coeficientes de actividad con fuente)",hace:"marca «no_se_simula»: la ebullición es solo una tendencia"},{que:"Presión de vapor del agua con Antoine por tramos",deja_de_valer:"fuera de 0.5 a 1.1 bar de presión del ambiente",hace:"el mundo no se arma con esa presión"},{que:"El hielo está a 0 °C y el agua es una sola temperatura",deja_de_valer:"agua quieta en capas (la de abajo a 4 °C); hielo con sal o con alcohol, que funde bajo 0 °C",hace:"con sal o alcohol marca «no_se_simula». Cuánto calor pasa del agua al hielo es calibración, «verificar»"},{que:"El agua sin hielo no se congela sola",deja_de_valer:"ambiente bajo 0 °C",hace:"sigue líquida; si ya hay hielo, sí crece"},{que:"Sin calor de disolución ni de mezcla",deja_de_valer:"sales que enfrían o calientan mucho al disolverse",hace:"lista cerrada de sustancias"},{que:"El vapor desaparece al ambiente",deja_de_valer:"recipiente tapado o cerrado",hace:"no se simula"},{que:"Sin hollín ni daño por temperatura",deja_de_valer:"flama amarilla sobre algo frío; vidrio sobrecalentado; azúcar a más de 160 °C",hace:"todavía no se simula (pendiente de datos «verificar»)"},{que:"La temperatura «cerca de la mano» es la del cuerpo más caliente a menos de un radio, o la de la flama si la mano entra a su zona",deja_de_valer:"aire caliente sobre una flama fuera de la zona declarada",hace:"no se simula el aire: solo cuerpos y zonas"}],entidades(r){for(let e of r.entidades.slice())!e.deposito&&e.clase==="objeto"&&e.props.capacidad_mL!==void 0&&r.entidad(`${e.id}:contenido`,{clase:"contenido",de:r.indice(e.id),props:{}});r.entidad("fuente",{deposito:!0,clase:"deposito"}),r.tiene("mano")||r.entidad("mano",{deposito:!0,clase:"mano"})},armar(r){let e=r.N,t=r.entidades,i=$y*e,n=d=>new Float64Array(d),a=d=>new Int32Array(d).fill(-1),s=r.cal("termico"),o=r.mio={N:e,KMAX:i,iAmb:r.indice("ambiente"),iEst:r.indice("estante"),iFue:r.indice("fuente"),iMano:r.indice("mano"),tipo:new Uint8Array(e),de:a(e),cont:a(e),Cf:n(e),Ga:n(e),eA:n(e),Asup:n(e),Amoj:n(e),flamas:[],tauCal:n(e),TmaxK:n(e),rojoK:n(e),histRojo:n(e),brillaK:n(e),Gw:n(e),Gf:n(e),angosta:new Uint8Array(e),viol:null,cl:n(Me),cs:n(Me),cv:n(Me),Lv:n(Me),Tn:n(Me),Mm:n(Me),iones:n(Me),rho:n(Me),volatil:new Uint8Array(Me),soluto:new Uint8Array(Me),antE:n(Me*3),antV:n(Me*3),sol:[],hPel:Xe(s.h_pelicula_W_m2K,"termico.h_pelicula_W_m2K"),hSeco:Xe(s.h_seco_W_m2K,"termico.h_seco_W_m2K"),ke:Xe(s.k_e_kg_s_m2_Pa,"termico.k_e_kg_s_m2_Pa"),kd:Xe(s.k_d_1_s,"termico.k_d_1_s"),dis:s.disolver?{quieta:Xe(s.disolver.quieta_1_s,"termico.disolver.quieta_1_s"),revuelta:Xe(s.disolver.revuelta_1_s,"termico.disolver.revuelta_1_s")}:null,util:Xe(s.potencia_util_W,"termico.potencia_util_W"),fl:(Xe(s.flama.factor_calada,"termico.flama.factor_calada"),Xe(s.flama.factor_sopla,"termico.flama.factor_sopla"),Xe(s.flama.sopla_apaga_s,"termico.flama.sopla_apaga_s"),s.flama),cal:s.caliente_C,casi:s.casi_seco_mL,contacto:s.contacto_W_m2K,pel:r.cal("peligro"),zonaAzul_K:et+mn.flama.azul_punta_C.valor_min,cono:s.flama.cono?{radio:Xe(s.flama.cono.radio_m,"termico.flama.cono.radio_m"),rapidez:Xe(s.flama.cono.rapidez_max,"termico.flama.cono.rapidez_max"),pared:Xe(s.flama.cono.pared_m,"termico.flama.cono.pared_m"),punta:Xe(s.flama.cono.punta_m,"termico.flama.cono.punta_m")}:null,gas:s.flama?.gasto_max_g_s===void 0?null:{max:Xe(s.flama.gasto_max_g_s,"termico.flama.gasto_max_g_s"),tau:Xe(s.flama.gas_ventila_s,"termico.flama.gas_ventila_s")||1,vol_m3:s.flama.llamarada?Xe(s.flama.llamarada.volumen_L,"termico.flama.llamarada.volumen_L")*.001:0,lie:s.flama.llamarada?Xe(s.flama.llamarada.limite_inferior,"termico.flama.llamarada.limite_inferior"):0,lse:s.flama.llamarada?Xe(s.flama.llamarada.limite_superior,"termico.flama.llamarada.limite_superior"):0},A:n(e*e),b:n(e),x:n(e),T:n(e),C:n(e),Gr:n(e),Gi:n(e),src:n(e),act:new Uint8Array(e),fijo:new Uint8Array(e),teb:n(e),md:n(e*Me),xs:n(Me),ord:new Int32Array(e),cuAire:a(e),cuRad:a(e),cuFuente:a(e),cuFlama:new Map,cuPar:a(e*e),cuInt:a(e),cuSeco:a(e),cuVapE:a(e),cuVapM:a(e*Me),cuResE:a(e),cuResM:a(e*Me),cuDis:a(e*Me),cuCri:a(e*Me),cuFun:a(e),cuCon:a(e),cuDerH:a(e),Gh:n(e),hielo:n(e),conHielo:new Uint8Array(e),lado:n(e),cuPonE:a(e),cuPonM:a(e*Me*3),cuDerE:a(e),cuDerM:a(e*Me*2),cuVerE:new Map,cuVerM:new Map};for(let d=0;d<Me;d++){let m=Ut[d],p=y=>r.datoSi("sustancias",m,y),g=y=>{let x=p(y);return x===null?NaN:x};o.cl[d]=g("c_liquido"),o.cs[d]=g("c_solido"),o.cv[d]=p("c_vapor")===null?o.cl[d]:g("c_vapor"),o.Lv[d]=g("calor_vaporizacion"),o.Tn[d]=g("ebullicion_normal_K"),o.Mm[d]=g("masa_molar_kg_mol"),o.iones[d]=p("iones")===null?1:g("iones"),o.rho[d]=g("densidad_kg_m3"),o.volatil[d]=Pt(o.cl[d])&&Pt(o.Lv[d])?1:0,o.soluto[d]=p("solubilidad_g_100g")?1:0;let _=p("antoine_ebullicion")||p("antoine"),f=p("antoine")||p("antoine_ebullicion");for(let y=0;y<3;y++)o.antE[d*3+y]=_?_[y]:NaN,o.antV[d*3+y]=f?f[y]:NaN;o.sol.push(p("solubilidad_g_100g")||[])}let c=r.datoSi("sustancias","agua","calor_fusion"),l=r.datoSi("sustancias","agua","densidad_solido_kg_m3");o.Lf=c===null?0:c,o.rhoH=l===null?NaN:l,o.hie=s.hielo&&c!==null&&l!==null?{quieto:Xe(s.hielo.quieto_W_m2K,"termico.hielo.quieto_W_m2K"),agitado:Xe(s.hielo.agitado_W_m2K,"termico.hielo.agitado_W_m2K"),trozo:Xe(s.hielo.trozo_cm,"termico.hielo.trozo_cm")}:null;let u=Xe(s.h_aire_W_m2K,"termico.h_aire_W_m2K"),h=Xe(s.emisividad,"termico.emisividad");for(let d=0;d<e;d++){let m=t[d],p=m.props;if(m.clase==="flama"){o.tipo[d]=3,o.flamas.push(d);continue}if(m.deposito){o.tipo[d]=9;continue}if(m.clase==="contenido"){let g=t[m.de].props;o.tipo[d]=1,o.de[d]=m.de,o.cont[m.de]=d,o.Asup[d]=Xe(g.area_superficie_cm2??0,`${t[m.de].id}.area_superficie_cm2`)*1e-4,o.Amoj[d]=Xe(g.area_mojada_cm2,`${t[m.de].id}.area_mojada_cm2 (el área de líquido que toca el recipiente)`)*1e-4,o.lado[d]=(g.trozo_hielo_cm===void 0?o.hie?o.hie.trozo:0:Xe(g.trozo_hielo_cm,`${t[m.de].id}.trozo_hielo_cm`))*.01,o.Ga[d]=u*o.Asup[d],o.eA[d]=h*o.Asup[d]}else{if(typeof p.material!="string")throw new Error(`Ollin: «${m.id}» no dice de qué material es`);let g=r.dato("materiales",p.material,"calor_especifico"),_=Xe(p.masa_g,`${m.id}.masa_g`)*.001,f=Xe(p.area_aire_cm2,`${m.id}.area_aire_cm2`)*1e-4;if(!(_>0))throw new Error(`Ollin: «${m.id}» necesita masa_g mayor que cero`);if(o.Cf[d]=_*g,o.Ga[d]=(p.h_aire_W_m2K===void 0?u:Xe(p.h_aire_W_m2K,`${m.id}.h_aire_W_m2K`))*f,o.eA[d]=(p.emisividad===void 0?h:Xe(p.emisividad,`${m.id}.emisividad`))*f,p.alambre!==void 0){let y=S=>Xe(r.dato("alambres",p.alambre,S),`alambres.${p.alambre}.${S}`),x=y("tau_calentar_s"),w=y("tau_enfriar_s");if(!(x>0)||!(w>0))throw new Error(`Ollin: los tiempos del alambre «${p.alambre}» deben ser mayores que cero`);o.tauCal[d]=x,o.TmaxK[d]=et+y("maximo_en_flama_C"),o.rojoK[d]=et+y("rojo_C"),o.histRojo[d]=y("histeresis_rojo_C"),o.brillaK[d]=et+y("deja_de_brillar_C"),o.Ga[d]=o.Cf[d]/w,o.eA[d]=0}if(p.boca_angosta&&(o.angosta[d]=1,!o.viol)){let y=r.cal("termico.ebullicion_violenta");o.viol={margen:Xe(y.margen_C,"termico.ebullicion_violenta.margen_C"),hist:Xe(y.histeresis_C,"termico.ebullicion_violenta.histeresis_C"),agita:Xe(y.agitacion_min,"termico.ebullicion_violenta.agitacion_min")}}}o.cuAire[d]=r.cuenta("energia",d,0,o.iAmb,0,"al aire"),o.cuRad[d]=r.cuenta("energia",d,0,o.iAmb,0,"radiación"),o.cuFuente[d]=r.cuenta("energia",o.iFue,0,d,0,"fuente de calor")}for(let d of o.flamas)for(let m=0;m<e;m++)o.tipo[m]===0&&o.cuFlama.set(d*e+m,r.cuenta("energia",d,0,m,0,"flama"));for(let d=0;d<e;d++)for(let m=d+1;m<e;m++)o.tipo[d]<=1&&o.tipo[m]<=1&&(o.cuPar[d*e+m]=r.cuenta("energia",d,0,m,0,"contacto"));for(let d=0;d<e;d++){if(o.tipo[d]!==1)continue;let m=o.de[d];o.cuInt[d]=r.cuenta("energia",m,0,d,0,"pared del recipiente"),o.cuSeco[d]=r.cuenta("energia",d,0,m,0,"se secó"),o.cuVapE[d]=r.cuenta("energia",d,0,o.iAmb,0,"vapor"),o.cuResE[d]=r.cuenta("energia",d,0,o.iAmb,0,"residuo al secarse"),o.cuPonE[d]=r.cuenta("energia",o.iEst,0,d,0,"poner");for(let p=0;p<Me;p++){let g=`masa:${Ut[p]}`;o.cuVapM[d*Me+p]=r.cuenta(g,d,ii,o.iAmb,ii,"vapor"),o.cuResM[d*Me+p]=r.cuenta(g,d,ii,o.iAmb,ii,"residuo al secarse"),o.cuDis[d*Me+p]=r.cuenta(g,d,wt,d,wr,"disolver"),o.cuCri[d*Me+p]=r.cuenta(g,d,wr,d,wt,"cristalizar");for(let _=0;_<3;_++)o.cuPonM[(d*Me+p)*3+_]=r.cuenta(g,o.iEst,_,d,_,"poner")}o.cuFun[d]=r.cuenta(`masa:${Ut[dt]}`,d,wt,d,ii,"fundir"),o.cuCon[d]=r.cuenta(`masa:${Ut[dt]}`,d,ii,d,wt,"congelar"),o.cuDerH[d]=r.cuenta(`masa:${Ut[dt]}`,d,wt,o.iAmb,wt,"derramar"),o.cuDerE[d]=r.cuenta("energia",d,0,o.iAmb,0,"derramar");for(let p=0;p<Me;p++)for(let g=0;g<2;g++)o.cuDerM[(d*Me+p)*2+g]=r.cuenta(`masa:${Ut[p]}`,d,g,o.iAmb,g,"derramar");for(let p=0;p<e;p++)if(p!==d&&t[p].clase==="contenido"){o.cuVerE.set(d*e+p,r.cuenta("energia",d,0,p,0,"verter"));for(let g=0;g<Me;g++)for(let _=0;_<2;_++)o.cuVerM.set(((d*e+p)*Me+g)*2+_,r.cuenta(`masa:${Ut[g]}`,d,_,p,_,"verter"))}}o.xK=r.extras(i*3),o.xAmb=r.extras(4);for(let d of Object.keys(Vp.campos||{}))o["o_"+d]=r.campo(d);o.evs={};for(let d of["hierve","deja_de_hervir","se_seca","casi_seco","cristaliza","se_satura","caliente","se_enfria","se_enciende","se_apaga","llamarada","peligro_aviso","peligro_rojo","peligro_pasa","alambre_rojo","alambre_deja_el_rojo","ebullicion_violenta","ebullicion_violenta_pasa","se_funde"])o.evs[d]=r.evento(d)},iniciar(r,e){let t=r.mio,i=t.N,n=r.cal("ambiente");for(let s of Object.keys(Vp.campos||{}))t["o_"+s]=r.oCam+t["o_"+s]*i;t.casE=r.casilla("energia",0),t.casM=new Int32Array(Me*3);for(let s=0;s<Me;s++)for(let o=0;o<3;o++)t.casM[s*3+o]=r.casilla(`masa:${Ut[s]}`,o);t.xK+=r.oExt,t.xAmb+=r.oExt;let a=et+bt(n.temperatura_C,"ambiente.temperatura_C");e[t.xAmb]=a,e[t.xAmb+1]=Yp(n),e[t.xAmb+2]=$p(n.humedad),e[t.xAmb+3]=n.corriente===void 0?0:Xe(n.corriente,"ambiente.corriente");for(let s=0;s<t.KMAX;s++)e[t.xK+s*3]=-1,e[t.xK+s*3+1]=-1;for(let s=0;s<i;s++){if(e[t.o_temperatura_K+s]=a,t.tipo[s]!==0)continue;let o=r.entidades[s].props,c=o.temperatura_C===void 0?a:et+bt(o.temperatura_C,`${r.entidades[s].id}.temperatura_C`);e[t.casE+s]=t.Cf[s]*(c-et),e[t.o_temperatura_K+s]=c}e[t.o_mano_K+t.iMano]=a},derivar(r,e){let t=r.mio;Wp(r,e),Oo(t,e)},paso(r,e,t){let i=r.mio,n=i.N,a=r.colaCu,s=r.colaQ,o=r.mat,c=1/t,l=r.oCuar,{A:u,b:h,x:d,T:m,C:p,Gr:g,Gi:_,src:f,act:y,fijo:x,teb:w,md:S,tipo:M,de:I,casE:R,casM:O,Cf:U,Ga:$,eA:k,Gw:K,Gf:ne,Gh:pe,hielo:ie,conHielo:V}=i,Y=e[i.xAmb],_e=e[i.xAmb+1],Se=e[i.xAmb+2],Le=1+e[i.xAmb+3],q=0;for(let T=0;T<n;T++){if(y[T]=0,g[T]=0,_[T]=0,f[T]=0,K[T]=0,ne[T]=0,pe[T]=0,ie[T]=0,M[T]>1||e[l+T])continue;let ce=U[T],F=0;if(M[T]===1){if(e[l+I[T]])continue;ce=0;for(let fe=0;fe<Me;fe++){let xe=e[O[fe*3]+T];S[T*Me+fe]=0,xe>0&&(ce+=xe*i.cl[fe],F+=xe);let Oe=e[O[fe*3+1]+T]+e[O[fe*3+2]+T];Oe>0&&fe!==dt&&(ce+=Oe*i.cs[fe])}let te=e[O[dt*3+wt]+T];te>0&&(ie[T]=te,V[T]=Qp(i,e,T,F)?1:0,e[i.o_hirviendo+T]=0,V[T]?ce+=te*i.cs[dt]:pe[T]=Jy(i,e,T,te,F))}if(p[T]=ce,ce!==ce){e[i.o_temperatura_K+T]=ce;continue}if(!(ce>Jp)){e[i.o_hirviendo+T]=0,e[i.o_racha+T]=0,e[i.o_vapor_kg_s+T]=0,M[T]===1&&e[i.o_hierve+T]&&(e[i.o_hierve+T]=0,r.emitir(i.evs.deja_de_hervir,I[T],0));continue}let se=et+(ie[T]>0?e[R+T]+ie[T]*i.Lf:e[R+T])/ce;if(m[T]=se,y[T]=1,g[T]=jy*k[T]*(se*se+Y*Y)*(se+Y),f[T]=e[i.o_potencia_W+T]+e[i.o_flama_W+T],K[T]=$[T],i.tauCal[T]>0){let te=e[i.o_cerca_azul+T];K[T]=(1-te)*$[T],ne[T]=te*ce/i.tauCal[T]}if(M[T]===1){if(_[T]=(F>fi?i.hPel:i.hSeco)*i.Amoj[T],!(F>fi)){e[i.o_hirviendo+T]=0,w[T]=0;continue}if(w[T]=Zp(r,i,e,T,_e),e[i.o_ebullicion_K+T]=w[T],!e[i.o_hirviendo+T]&&i.ke>0&&i.Asup[T]>0)for(let te=0;te<Me;te++){if(!(i.xs[te]>0))continue;o[0]=Ar*(i.antV[te*3]-i.antV[te*3+1]/(se+i.antV[te*3+2])),r.expEn(o,0);let fe=i.xs[te]*o[0];if(te===0&&Se>0&&(o[0]=Ar*(i.antV[0]-i.antV[1]/(Y+i.antV[2])),r.expEn(o,0),fe-=Se*o[0]),fe>0){let xe=i.ke*i.Asup[T]*fe*1e5*Le;S[T*Me+te]=xe,f[T]-=xe*(i.Lv[te]+(i.cl[te]-i.cv[te])*(i.Tn[te]-se))}}}}for(let T=0;T<3;T++){u.fill(0);for(let F=0;F<n;F++)if(x[F]=!y[F]||e[i.o_hirviendo+F]?1:0,x[F])u[F*n+F]=1,h[F]=y[F]?w[F]:0;else{let se=K[F]+g[F];u[F*n+F]=p[F]*c+se+ne[F]+pe[F],h[F]=p[F]*c*m[F]+se*Y+f[F]+ne[F]*i.TmaxK[F]+pe[F]*et}for(let F=0;F<n;F++){let se=_[F];se>0&&y[F]&&y[I[F]]&&Hp(u,h,x,w,n,I[F],F,se)}for(let F=0;F<i.KMAX;F++){let se=e[i.xK+F*3+2];if(!(se>0))continue;let te=e[i.xK+F*3],fe=e[i.xK+F*3+1];te<0||!y[te]||!y[fe]||Hp(u,h,x,w,n,te,fe,se)}for(let F=0;F<n;F++){let se=F*n,te=u[se+F];for(let xe=0;xe<F;xe++){let Oe=u[se+xe];te-=Oe*Oe}te=Math.sqrt(te),u[se+F]=te;let fe=1/te;for(let xe=F+1;xe<n;xe++){let Oe=xe*n,j=u[Oe+F];if(!(j===0&&F===0)){for(let oe=0;oe<F;oe++)j-=u[Oe+oe]*u[se+oe];u[Oe+F]=j*fe}}}for(let F=0;F<n;F++){let se=F*n,te=h[F];for(let fe=0;fe<F;fe++)te-=u[se+fe]*d[fe];d[F]=te/u[se+F]}for(let F=n-1;F>=0;F--){let se=d[F];for(let te=F+1;te<n;te++)se-=u[te*n+F]*d[te];d[F]=se/u[F*n+F]}let ce=!1;for(let F=0;F<n;F++)if(M[F]===1&&y[F]&&!x[F]&&!(ie[F]>0)&&w[F]>0&&d[F]>w[F]){e[i.o_hirviendo+F]=1,ce=!0;for(let se=0;se<Me;se++)S[F*Me+se]>0&&(f[F]+=S[F*Me+se]*(i.Lv[se]+(i.cl[se]-i.cv[se])*(i.Tn[se]-m[F])),S[F*Me+se]=0)}if(!ce)break}for(let T=0;T<n;T++){let ce=_[T];ce>0&&y[T]&&y[I[T]]&&(a[q]=i.cuInt[T],s[q++]=ce*(d[I[T]]-d[T])*t)}for(let T=0;T<i.KMAX;T++){let ce=e[i.xK+T*3+2];if(!(ce>0))continue;let F=e[i.xK+T*3],se=e[i.xK+T*3+1];F<0||!y[F]||!y[se]||(a[q]=i.cuPar[F*n+se],s[q++]=ce*(d[F]-d[se])*t)}for(let T=0;T<n;T++){if(!y[T])continue;let ce=d[T]-Y;K[T]!==0&&(a[q]=i.cuAire[T],s[q++]=K[T]*ce*t),ne[T]!==0&&(a[q]=i.cuFlama.get(e[i.o_flama_de+T]*n+T),s[q++]=ne[T]*(i.TmaxK[T]-d[T])*t),g[T]!==0&&(a[q]=i.cuRad[T],s[q++]=g[T]*ce*t);let F=e[i.o_potencia_W+T];F!==0&&(a[q]=i.cuFuente[T],s[q++]=F*t);let se=e[i.o_flama_W+T];se!==0&&(a[q]=i.cuFlama.get(e[i.o_flama_de+T]*n+T),s[q++]=se*t)}r.nCola[0]=q,r.asentar(),q=0;for(let T=0;T<n;T++){if(M[T]!==1||!y[T])continue;ie[T]>0&&Zy(r,i,e,T,d[T],t);let ce=e[R+T],F=0,se=0;for(let j=0;j<Me;j++)F+=e[O[j*3]+T];if(F>fi)if(e[i.o_hirviendo+T]){let j=w[T]-et,oe=ce-p[T]*j;if(oe>0){let A=0,Z=0;for(let v=0;v<Me;v++){i.xs[v]=0;let C=e[O[v*3]+T];if(!(C>0))continue;o[0]=Ar*(i.antE[v*3]-i.antE[v*3+1]/(w[T]+i.antE[v*3+2])),r.expEn(o,0);let H=C*o[0];i.xs[v]=H,A+=H}for(let v=0;v<Me;v++)i.xs[v]>0&&(i.xs[v]/=A,Z+=i.xs[v]*(i.Lv[v]+(i.cl[v]-i.cv[v])*(i.Tn[v]-w[T])));let b=oe/Z;for(let v=0;v<Me;v++){if(!(i.xs[v]>0))continue;let C=b*i.xs[v],H=e[O[v*3]+T];C>H&&(C=H);let B=C*(i.cl[v]*j+i.Lv[v]+(i.cl[v]-i.cv[v])*(i.Tn[v]-w[T]));a[q]=i.cuVapM[T*Me+v],s[q++]=C,a[q]=i.cuVapE[T],s[q++]=B,ce-=B,F-=C,se+=C}}else e[i.o_hirviendo+T]=0}else for(let j=0;j<Me;j++){let oe=S[T*Me+j]*t;if(!(oe>0))continue;let A=e[O[j*3]+T];oe>A&&(oe=A);let Z=oe*(i.cl[j]*(m[T]-et)+i.Lv[j]+(i.cl[j]-i.cv[j])*(i.Tn[j]-m[T]));a[q]=i.cuVapM[T*Me+j],s[q++]=oe,a[q]=i.cuVapE[T],s[q++]=Z,ce-=Z,F-=oe,se+=oe}e[i.o_vapor_kg_s+T]=se*c,r.nCola[0]=q,r.asentar(),q=0;let te=0;for(let j=0;j<Me;j++)te+=e[O[j*3]+T];if(te<fi&&!e[i.o_seco+T]&&!(e[O[dt*3+wt]+T]>0)){if(te>0){let oe=Cr(i,e,T),A=et+e[R+T]/oe;for(let Z=0;Z<Me;Z++){let b=e[O[Z*3]+T];b>0&&(a[q]=i.cuResM[T*Me+Z],s[q++]=b,a[q]=i.cuResE[T],s[q++]=b*i.cl[Z]*(A-et))}}let j=0;for(let oe=0;oe<Me;oe++){let A=e[O[oe*3+1]+T];A>0&&(a[q]=i.cuCri[T*Me+oe],s[q++]=A),j+=A+e[O[oe*3+2]+T]}r.nCola[0]=q,r.asentar(),q=0,j>0||r.mover(i.cuSeco[T],e[R+T]),e[i.o_hirviendo+T]=0,e[i.o_seco+T]=1,e[i.o_saturado+T]=0,r.emitir(i.evs.se_seca,I[T],0)}else if(te>=fi){e[i.o_seco+T]=0;let j=e[O[0]+T];if(j>fi){let oe=Cr(i,e,T),A=Rr(i,e,T)/oe,Z=0,b=0;for(let v=0;v<Me;v++){if(!i.soluto[v])continue;let C=e[O[v*3+1]+T],H=e[O[v*3+2]+T];if(!(C>0)&&!(H>0))continue;let B=zu(i.sol[v],A)*j/100;if(C>B)r.mover(i.cuCri[T*Me+v],C-B),Z=1;else if(H>0&&(i.dis||i.kd>0)){let W=(i.dis?i.dis.quieta+(i.dis.revuelta-i.dis.quieta)*e[i.o_agitacion+T]:i.kd*(1+e[i.o_agitacion+T]))*(1-C/B)*H*t;W>B-C&&(W=B-C),W>0&&r.mover(i.cuDis[T*Me+v],W),C+W>=B*.999999999&&(Z=1)}else C>=B*(e[i.o_saturado+T]?.98:.999999999)&&(Z=1);e[O[v*3+2]+T]>0&&C>=B*.98&&(b=1)}Z&&!e[i.o_saturado+T]?(e[i.o_saturado+T]=1,r.emitir(i.evs.se_satura,I[T],0)):Z||(e[i.o_saturado+T]=0),b&&!e[i.o_cristales+T]?(e[i.o_cristales+T]=1,r.emitir(i.evs.cristaliza,I[T],0)):b||(e[i.o_cristales+T]=0)}}else for(let j=0;j<Me;j++){let oe=e[O[j*3+1]+T];oe>0&&r.mover(i.cuCri[T*Me+j],oe)}let fe=e[i.o_racha+T];if(e[i.o_hirviendo+T]){let j=fe>0?fe+1:1;e[i.o_racha+T]=j,!e[i.o_hierve+T]&&j>=4&&(e[i.o_hierve+T]=1,r.emitir(i.evs.hierve,I[T],0))}else{let j=fe<0?fe-1:-1;e[i.o_racha+T]=j,e[i.o_hierve+T]&&j<=-20&&(e[i.o_hierve+T]=0,r.emitir(i.evs.deja_de_hervir,I[T],0))}let xe=0;for(let j=0;j<Me;j++){let oe=e[O[j*3]+T];oe>0&&(xe+=oe/i.rho[j])}ie[T]>0&&(xe+=e[O[dt*3+wt]+T]/i.rho[dt]),xe*=1e6;let Oe=e[i.o_casi_seco+T];xe>i.casi.sale?e[i.o_casi_seco+T]=1:Oe===1&&xe<i.casi.entra&&xe>0?(e[i.o_casi_seco+T]=2,r.emitir(i.evs.casi_seco,I[T],0)):xe===0&&Oe!==0&&(e[i.o_casi_seco+T]=0)}Wp(r,e);for(let T=0;T<n;T++)if(!(M[T]!==3||e[l+T])){if(e[i.o_tipo_flama+T]!==4){e[i.o_sopla_s+T]=0;continue}e[i.o_sopla_s+T]+=t,e[i.o_sopla_s+T]>=i.fl.sopla_apaga_s-1e-9&&(e[i.o_tipo_flama+T]=0,e[i.o_encendida+T]=0,e[i.o_util_W+T]=0,e[i.o_sopla_s+T]=0,r.emitir(i.evs.se_apaga,T,4),Oo(i,e))}if(i.gas)for(let T=0;T<n;T++){if(M[T]!==3||e[l+T])continue;let ce=e[i.o_llave+T]/i.fl.llave_max_grados,F=i.gas.max*(ce>1?1:ce>0?ce:0),se=e[i.o_tipo_flama+T],te=e[i.o_encendida+T]===1&&se>=1&&se<=4;e[i.o_gas_g_s+T]=F,e[i.o_gas_suelto_g+T]=(e[i.o_gas_suelto_g+T]+(te?0:F*t))/(1+t/i.gas.tau)}for(let T=0;T<n;T++){if(M[T]!==0||e[l+T])continue;let ce=e[i.o_temperatura_K+T]-et;if(e[i.o_caliente+T]?ce<i.cal.sale&&(e[i.o_caliente+T]=0,r.emitir(i.evs.se_enfria,T,ce)):ce>i.cal.entra&&(e[i.o_caliente+T]=1,r.emitir(i.evs.caliente,T,ce)),i.rojoK[T]>0){let se=e[i.o_temperatura_K+T];e[i.o_rojo+T]?se<i.rojoK[T]-i.histRojo[T]&&(e[i.o_rojo+T]=0,r.emitir(i.evs.alambre_deja_el_rojo,T,ce)):se>=i.rojoK[T]&&(e[i.o_rojo+T]=1,r.emitir(i.evs.alambre_rojo,T,ce))}let F=i.cont[T];if(F>=0&&i.angosta[T]){let se=e[i.o_riesgo_violenta+F],te=e[i.o_temperatura_K+F],fe=e[i.o_ebullicion_K+F],xe=!e[i.o_seco+F]&&!e[l+F]&&fe>0&&e[i.o_flama_W+T]>0&&e[i.o_agitacion+F]<i.viol.agita&&te>=fe-i.viol.margen-(se?i.viol.hist:0)?1:0;xe!==se&&(e[i.o_riesgo_violenta+F]=xe,r.emitir(xe?i.evs.ebullicion_violenta:i.evs.ebullicion_violenta_pasa,T,te-et))}}Qy(r,e)},vista(r,e,t,i){let n=r.mio,a=n.tipo[t];if(a===0){i.temperatura_C=e[n.o_temperatura_K+t]-et,i.caliente=e[n.o_caliente+t]===1,i.cercania_flama=e[n.o_cercania+t],i.calor_de_flama_W=e[n.o_flama_W+t],i.hollin_mg=null,i.daño="ninguno",n.rojoK[t]>0&&(i.alambre_rojo=e[n.o_rojo+t]===1,i.brilla=e[n.o_temperatura_K+t]>=n.brillaK[t],i.en_flama_azul=e[n.o_cerca_azul+t]);let s=n.cont[t];if(s>=0&&n.angosta[t]&&(i.riesgo_ebullicion_violenta=e[n.o_riesgo_violenta+s]===1),s>=0){let o=0,c=0,l=0;i.disuelto_g=i.disuelto_g||{},i.solido_g=i.solido_g||{},i.liquidos_g=i.liquidos_g||{};for(let h=0;h<Me;h++){let d=e[n.casM[h*3]+s],m=e[n.casM[h*3+1]+s],p=e[n.casM[h*3+2]+s];o+=d,d>0&&(c+=d/n.rho[h]),n.volatil[h]?i.liquidos_g[Ut[h]]=d*1e3:(i.disuelto_g[Ut[h]]=m*1e3,i.solido_g[Ut[h]]=p*1e3,n.soluto[h]&&(l+=p))}i.liquido_g=o*1e3,i.liquido_mL=c*1e6,i.agua_g=e[n.casM[0]+s]*1e3,i.cristales_g=l*1e3;let u=e[n.casM[dt*3+wt]+s];i.hielo_g=u*1e3,i.nivel_mL=(c+(u>0?u/n.rho[dt]:0))*1e6,i.temperatura_liquido_C=e[n.o_temperatura_K+s]-et,i.ebullicion_C=o>fi?e[n.o_ebullicion_K+s]-et:null,i.hierve=e[n.o_hierve+s]===1,i.evapora_g_s=e[n.o_vapor_kg_s+s]*1e3,i.burbujeo=i.hierve&&e[n.o_hirviendo+s]?Math.min(1,i.evapora_g_s/Xy):0,i.seco=!(o>=fi),i.saturado=e[n.o_saturado+s]===1,i.casi_seco=e[n.o_casi_seco+s]===2,i.no_se_simula=e[n.o_mezcla_sin_datos+s]===1?"mezcla de líquidos sin coeficientes con fuente: la ebullición es solo una tendencia":u>0&&Ky(n,e,s)?"hielo con algo disuelto o con alcohol: funde bajo 0 °C y aquí se queda en 0 °C":null}}else if(a===3){let s=e[n.o_tipo_flama+t];i.tipo_de_flama=kp[s],i.color=s===1?"amarilla":s===2||s===4?"azul":null,i.potencia_W=e[n.o_util_W+t],i.se_apaga_en_s=s===4?Math.max(0,n.fl.sopla_apaga_s-e[n.o_sopla_s+t]):null,i.llave_grados=e[n.o_llave+t],i.collarin_grados=e[n.o_collarin+t],i.encendida=e[n.o_encendida+t]===1,i.gas_g_s=n.gas?e[n.o_gas_g_s+t]:null,i.gas_sale=n.gas?e[n.o_gas_g_s+t]/(n.gas.max||1):null,i.gas_suelto_g=n.gas?e[n.o_gas_suelto_g+t]:null;let o=n.gas&&n.gas.vol_m3>0?qp(n,e,t):null;i.gas_fraccion=o,i.gas_inflamable=o===null?null:o>=n.gas.lie,i.cono_m=jp(n,e,t),i.zona_caliente_C=s===2?n.zonaAzul_K-et:null}else t===n.iMano?(i.temperatura_C=e[n.o_mano_K+t]-et,i.nivel=Gp[e[n.o_mano_nivel+t]],i.causa=e[n.o_mano_causa+t]>=0?r.entidades[e[n.o_mano_causa+t]].id:null,i.sostiene=e[n.o_sostiene+t]>=0?r.entidades[e[n.o_sostiene+t]].id:null):t===n.iAmb&&(i.temperatura_C=e[n.xAmb]-et,i.presion_kPa=e[n.xAmb+1]*.001,i.humedad=e[n.xAmb+2],i.corriente=e[n.xAmb+3],i.ebullicion_agua_C=Fu(r,e[n.xAmb+1])-et);return i},planos(r,e){let t=r.mio,i=t.N;for(let n=0;n<i;n++){let a=r.entidades[n].id,s=t.tipo[n];if(s===0){e(`${a}_temperatura`,c=>c[t.o_temperatura_K+n]-et),e(`${a}_caliente`,c=>c[t.o_caliente+n]===1),t.rojoK[n]>0&&e(`${a}_alambre_rojo`,c=>c[t.o_rojo+n]===1);let o=t.cont[n];o>=0&&t.angosta[n]&&e(`${a}_riesgo_ebullicion_violenta`,c=>c[t.o_riesgo_violenta+o]===1),o>=0&&(e(`${a}_hierve`,c=>c[t.o_hierve+o]===1),e(`${a}_liquido_g`,c=>{let l=0;for(let u=0;u<Me;u++)l+=c[t.casM[u*3]+o];return l*1e3}),e(`${a}_agua_mL`,c=>c[t.casM[0]+o]/t.rho[0]*1e6),e(`${a}_hielo_g`,c=>c[t.casM[dt*3+wt]+o]*1e3),e(`${a}_cristales_g`,c=>{let l=0;for(let u=0;u<Me;u++)t.soluto[u]&&(l+=c[t.casM[u*3+2]+o]);return l*1e3}),e(`${a}_seco`,c=>{let l=0;for(let u=0;u<Me;u++)l+=c[t.casM[u*3]+o];return!(l>=fi)}),e(`${a}_temperatura_liquido`,c=>c[t.o_temperatura_K+o]-et))}else s===3&&(e(`${a}_tipo_de_flama`,o=>kp[o[t.o_tipo_flama+n]]),e(`${a}_llave`,o=>o[t.o_llave+n]),e(`${a}_collarin`,o=>o[t.o_collarin+n]))}e("mano_temperatura",n=>n[t.o_mano_K+t.iMano]-et),e("mano_peligro",n=>Gp[n[t.o_mano_nivel+t.iMano]]),e("mano_causa",n=>n[t.o_mano_causa+t.iMano]>=0?r.entidades[n[t.o_mano_causa+t.iMano]].id:""),e("ambiente_temperatura",n=>n[t.xAmb]-et),e("ambiente_presion_kPa",n=>n[t.xAmb+1]*.001),e("ambiente_ebullicion",n=>Fu(r,n[t.xAmb+1])-et)},consultas:{masa_g(r,e,t){let i=r.mio,n=r.indice(t),a=i.cont[n],s=Number(r.entidades[n].props.masa_g)||0;if(a>=0)for(let o=0;o<Me;o++)for(let c=0;c<3;c++)s+=e[i.casM[o*3+c]+a]*1e3;return s},peligroEn(r,e,t,i){let n=r.mio,a=i===void 0?n.pel.radio_m:i,s=e[n.xAmb],o="ambiente";if(typeof t=="string"){let l=r.indice(t);s=e[n.o_temperatura_K+l],o=t}else for(let l=0;l<n.N;l++){if(n.tipo[l]===0&&e[n.o_con_pos+l]&&!e[r.oCuar+l]){let u=e[n.o_pos_x+l]-t[0],h=e[n.o_pos_y+l]-t[1],d=e[n.o_pos_z+l]-t[2];u*u+h*h+d*d<=a*a&&e[n.o_temperatura_K+l]>s&&(s=e[n.o_temperatura_K+l],o=r.entidades[l].id)}n.tipo[l]===3&&e[n.o_tipo_flama+l]>=1&&e[n.o_tipo_flama+l]<=2&&Bu(n,e,l,t[0],t[1],t[2])>0&&n.zonaAzul_K>s&&(s=n.zonaAzul_K,o=r.entidades[l].id)}let c=s-et;return{temperatura_C:c,nivel:c>=n.pel.rojo_C?"rojo":c>=n.pel.aviso_C?"aviso":"ninguno",causa:o}},enFlama(r,e,t,i){let n=r.mio,a=r.indice(t);if(n.tipo[a]!==3)throw new Error(`Ollin: «${t}» no es una flama`);let[s,o,c]=[bt(i?.[0],"x"),bt(i?.[1],"y"),bt(i?.[2],"z")],l=jp(n,e,a),u={zona:"fuera",temperatura_C:null,prende:!1,honda_m:null};if(l===null||!e[n.o_con_pos+a])return u;let h=s-e[n.o_pos_x+a],d=c-e[n.o_pos_z+a],m=Math.sqrt(h*h+d*d),p=o-e[n.o_pos_y+a],g=n.cono.radio,_=(g*(l-p)-m*l)/Math.sqrt(g*g+l*l),f=Math.sqrt(m*m+(p-l)*(p-l))<=n.cono.punta;return p<0?u:f?{zona:"punta",temperatura_C:[mn.flama.azul_punta_C.valor_min,mn.flama.azul_punta_C.valor_max],prende:!0,honda_m:_}:Math.abs(_)<=n.cono.pared/2?{zona:"pared",temperatura_C:null,prende:!0,honda_m:_}:_>0?{zona:"cono",temperatura_C:[mn.flama.azul_cono_C.valor_min,mn.flama.azul_cono_C.valor_max],prende:!1,honda_m:_}:m<=n.fl.zona.radio_m&&p<=n.fl.zona.alto_max_m?{zona:"envoltura",temperatura_C:null,prende:!0,honda_m:_}:{...u,honda_m:_}},umbralesPeligro(r){let e=r.mio.pel;return{aviso_C:e.aviso_C,rojo_C:e.rojo_C,histeresis_C:e.histeresis_C,radio_m:e.radio_m}}},invariantes(r,e,t){let i=r.mio,n=0;for(let a=0;a<i.N;a++){if(i.tipo[a]>1||e[r.oCuar+a])continue;let s=e[i.o_temperatura_K+a];s>=Dn&&s<=Er||(t[a]||(t[a]=1),n++)}return n},culpables(r,e,t,i){let n=r.mio,a=n.N,s=0,o=h=>n.tipo[h]===1?n.de[h]:h,c=h=>{let d=o(h);for(let m=0;m<s;m++)if(i[m]===d)return;i[s++]=d,n.cont[d]>=0&&!e[r.oCuar+n.cont[d]]&&(i[s++]=n.cont[d])};for(let h=0;h<a;h++)n.tipo[h]>1||e[r.oCuar+h]||(!Pt(n.Cf[h])||!Pt(e[n.o_potencia_W+h])||!Pt(e[n.o_flama_W+h])||!Pt(e[n.casE+h])||n.Cf[h]<0)&&c(h);if(s)return s;for(let h=0;h<a;h++)if(!(n.tipo[h]!==1||e[r.oCuar+h]))for(let d=0;d<Me*3;d++){let m=e[n.casM[d]+h];if(!Pt(m)||m<0){c(h);break}}if(s)return s;for(let h=0;h<n.KMAX;h++){let d=e[n.xK+h*3+2];if(!Pt(d)||d<0){let m=e[n.xK+h*3];m>=0&&!e[r.oCuar+m]&&c(m)}}if(s)return s;let l=-1,u=0;for(let h=0;h<a;h++){if(n.tipo[h]>1||e[r.oCuar+h])continue;let d=e[n.o_temperatura_K+h];if(Pt(d)){let m=d<Dn?Dn-d:d-Er;m>u&&(u=m,l=h)}else l<0&&(l=h)}return l>=0&&c(l),s},acciones:{poner:{preparar(r,e,t={}){let i=r.mio,n=i.cont[r.indice(e)];if(!(n>=0))throw new Error(`Ollin: «${e}» no es un recipiente (le falta capacidad_mL)`);let a=new Array(3+Me*3).fill(0);a[0]=n,a[1]=t.temperatura_C===void 0?NaN:et+bt(t.temperatura_C,"temperatura_C");let s=(o,c,l)=>{let u=Ut.indexOf(o);if(u<0)throw new Error(`Ollin: «${o}» no está en la tabla de sustancias: esta mezcla no se simula`);let h=c===ii?Pt(i.cl[u])?Pt(i.Lv[u])?Pt(i.antE[u*3])?Pt(i.rho[u])?Pt(i.Mm[u])?"":"masa_molar_kg_mol":"densidad_kg_m3":"antoine":"calor_vaporizacion":"c_liquido":Pt(i.cs[u])?c===wr&&!Pt(i.Mm[u])?"masa_molar_kg_mol":c===wr&&!i.soluto[u]?"solubilidad_g_100g":"":"c_solido";if(h)throw new Error(`Ollin: falta un dato: ${o}.${h} (no se puede poner como ${Bp[c]})`);if(u===dt&&c===wt)throw new Error("Ollin: el hielo se pone con hielo_g, no con solido_g");a[2+u*3+c]+=Xe(l,`${o} (g)`)*.001};if(t.hielo_g!==void 0){if(!i.hie||!Pt(i.cs[dt]))throw new Error("Ollin: falta en la calibración o en la tabla lo del hielo (termico.hielo; agua.calor_fusion, densidad_solido_kg_m3, c_solido)");if(!(i.lado[n]>0))throw new Error("Ollin: el trozo de hielo debe medir más de 0 cm (trozo_hielo_cm)");a[2+dt*3+wt]=Xe(t.hielo_g,"hielo_g")*.001;let o=t.hielo_C===void 0?0:bt(t.hielo_C,"hielo_C");if(o>0||o<Dn-et)throw new Error(`Ollin: hielo_C no puede pasar de 0 °C (llegó ${o})`);a[2+Me*3]=o}for(let[o,c]of Object.entries(t))if(!(o==="hielo_g"||o==="hielo_C")){if(o.endsWith("_g")&&typeof c=="number")s(o.slice(0,-2),ii,c);else if(o!=="temperatura_C"&&o!=="disuelto_g"&&o!=="solido_g")throw new Error(`Ollin: poner no entiende «${o}»`)}for(let[o,c]of Object.entries(t.disuelto_g||{}))s(o,wr,c);for(let[o,c]of Object.entries(t.solido_g||{}))s(o,wt,c);return a},aplicar(r,e,t){let i=r.mio,n=t[0],a=(t[1]===t[1]?t[1]:e[i.xAmb])-et,s=0;for(let o=0;o<Me;o++)for(let c=0;c<3;c++){let l=t[2+o*3+c];l>0&&(r.mover(i.cuPonM[(n*Me+o)*3+c],l),s+=o===dt&&c===wt?l*(i.cs[o]*t[2+Me*3]-i.Lf):l*(c===ii?i.cl[o]:i.cs[o])*a)}r.mover(i.cuPonE[n],s)}},verter:{preparar(r,e,t,i={}){let n=r.mio,a=n.cont[r.indice(e)],s=n.cont[r.indice(t)];if(!(a>=0)||!(s>=0)||a===s)throw new Error(`Ollin: verter necesita dos recipientes distintos («${e}» → «${t}»)`);return[a,s,Xe(i.masa_g,"masa_g")*.001]},aplicar(r,e,t){let i=r.mio,n=t[0]*i.N+t[1];Xp(r,e,t[0],t[2],(a,s)=>i.cuVerM.get((n*Me+a)*2+s),i.cuVerE.get(n))}},derramar:{preparar(r,e,t={}){let i=r.mio.cont[r.indice(e)];if(!(i>=0))throw new Error(`Ollin: «${e}» no es un recipiente (le falta capacidad_mL)`);return[i,Xe(t.masa_g??(t.hielo_g===void 0?t.masa_g:0),"masa_g")*.001,t.hielo_g===void 0?0:Xe(t.hielo_g,"hielo_g")*.001]},aplicar(r,e,t){let i=r.mio,n=t[0],a=e[i.casM[dt*3+wt]+n];if(t[2]>0&&a>0){let s=Rr(i,e,n)/Cr(i,e,n);r.mover(i.cuDerH[n],t[2]<a?t[2]:a),r.mover(i.cuDerE[n],r.movido[0]*((s<0?i.cs[dt]*s:0)-i.Lf))}Xp(r,e,n,t[1],(s,o)=>i.cuDerM[(n*Me+s)*2+o],i.cuDerE[n])}},contacto:{preparar(r,e,t,i={}){let n=r.mio,a=r.indice(e),s=r.indice(t);if(a===s||n.tipo[a]!==0||n.tipo[s]!==0)throw new Error(`Ollin: un contacto une dos objetos distintos («${e}», «${t}»)`);if(a>s){let c=a;a=s,s=c}let o=i.conductancia_W_K;if(o===void 0){let c=n.contacto?.[i.tipo||"apoyado"];if(c===void 0)throw new Error(`Ollin: falta en la calibración: termico.contacto_W_m2K.${i.tipo||"apoyado"}`);o=c*Xe(i.area_cm2,"area_cm2")*1e-4}return[a,s,Xe(o,"conductancia_W_K")]},aplicar(r,e,t){let i=r.mio,n=-1;for(let s=0;s<i.KMAX;s++){let o=i.xK+s*3;if(e[o]===t[0]&&e[o+1]===t[1]){n=s;break}n<0&&e[o]<0&&(n=s)}if(n<0)throw new Error("Ollin: ya no caben más contactos en esta mesa");let a=i.xK+n*3;t[2]>0?(e[a]=t[0],e[a+1]=t[1],e[a+2]=t[2]):(e[a]=-1,e[a+1]=-1,e[a+2]=0)}},soltar:{preparar(r,e,t){let i=r.indice(e),n=r.indice(t);if(i>n){let a=i;i=n,n=a}return[i,n]},aplicar(r,e,t){let i=r.mio;for(let n=0;n<i.KMAX;n++){let a=i.xK+n*3;e[a]===t[0]&&e[a+1]===t[1]&&(e[a]=-1,e[a+1]=-1,e[a+2]=0)}}},mover:{preparar(r,e,t){let i=r.indice(e);if(r.mio.tipo[i]!==0)throw new Error(`Ollin: «${e}» no es un objeto que se mueva`);return t?[i,1,bt(t[0],"x"),bt(t[1],"y"),bt(t[2],"z")]:[i,0,0,0,0]},aplicar(r,e,t){let i=r.mio,n=t[0];e[i.o_con_pos+n]=t[1],e[i.o_pos_x+n]=t[2],e[i.o_pos_y+n]=t[3],e[i.o_pos_z+n]=t[4],Oo(i,e)}},flama:{definir(r,e){r.tiene(e)||r.entidad(e,{deposito:!0,clase:"flama"})},preparar(r,e,t={}){let i=r.indice(e);if(r.mio.tipo[i]!==3)throw new Error(`Ollin: «${e}» no es una flama (se declara con M.flama antes del primer paso)`);if(t.gas!==void 0&&t.gas!=="lp")throw new Error(`Ollin: el gas «${t.gas}» no está en la tabla`);let n=(s,o)=>s===void 0?NaN:Xe(s,o),a=t.boca_m;return[i,n(t.llave_grados,"llave_grados"),n(t.collarin_grados,"collarin_grados"),t.encendida===void 0?NaN:t.encendida?1:0,a?bt(a[0],"x"):NaN,a?bt(a[1],"y"):NaN,a?bt(a[2],"z"):NaN]},aplicar(r,e,t){let i=r.mio,n=t[0],a=e[i.o_tipo_flama+n];t[1]===t[1]&&(e[i.o_llave+n]=t[1]>360?360:t[1]),t[2]===t[2]&&(e[i.o_collarin+n]=t[2]>360?360:t[2]),t[3]===t[3]&&(e[i.o_encendida+n]=t[3]),t[4]===t[4]&&(e[i.o_pos_x+n]=t[4],e[i.o_pos_y+n]=t[5],e[i.o_pos_z+n]=t[6],e[i.o_con_pos+n]=1);let s=i.fl,o=Math.min(1,e[i.o_llave+n]/s.llave_max_grados),c=s.aire_primario_max*Math.min(1,e[i.o_collarin+n]/s.collarin_max_grados),l=0;if(e[i.o_encendida+n]&&o>0){let u=a===2?.98:a===1?1.02:1;l=c<s.lambda_1*u?1:c<=s.lambda_2?2:o<s.gas_poco?3:4}else o>0||(e[i.o_encendida+n]=0);if(e[i.o_tipo_flama+n]=l,l!==4&&(e[i.o_sopla_s+n]=0),e[i.o_util_W+n]=i.util*o*(l===2?1:l===1?s.factor_amarilla:l===3?s.factor_calada:l===4?s.factor_sopla:0),l&&!a){r.emitir(i.evs.se_enciende,n,l);let u=qp(i,e,n);i.gas&&i.gas.vol_m3>0&&u>=i.gas.lie&&(r.emitir(i.evs.llamarada,n,u),e[i.o_gas_suelto_g+n]=0)}else!l&&a&&r.emitir(i.evs.se_apaga,n,a);Oo(i,e)}},fuente:{preparar(r,e,t={}){let i=r.mio,n=r.indice(e);if(t.al_contenido&&(n=i.cont[n]),!(n>=0)||i.tipo[n]>1)throw new Error(`Ollin: «${e}» no puede recibir una fuente de calor`);let a=bt(t.potencia_W,"potencia_W");if(a<-1e6||a>1e6)throw new Error("Ollin: potencia_W fuera de rango (±1 000 000 W)");return[n,a]},aplicar(r,e,t){e[r.mio.o_potencia_W+t[0]]=t[1]}},ambiente:{preparar(r,e={}){return[e.temperatura_C===void 0?NaN:et+bt(e.temperatura_C,"temperatura_C"),e.presion_kPa===void 0&&e.altitud_m===void 0?NaN:Yp(e),e.humedad===void 0?NaN:$p(e.humedad),e.corriente===void 0?NaN:Xe(e.corriente,"corriente")]},aplicar(r,e,t){let i=r.mio;for(let n=0;n<4;n++)t[n]===t[n]&&(e[i.xAmb+n]=t[n])}},agitar:{preparar(r,e,t=1){let i=r.mio.cont[r.indice(e)];if(!(i>=0))throw new Error(`Ollin: «${e}» no es un recipiente`);return[i,Math.min(1,Xe(t,"nivel"))]},aplicar(r,e,t){e[r.mio.o_agitacion+t[0]]=t[1]}},mano:{preparar(r,e,t={}){return[e?1:0,e?bt(e[0],"x"):0,e?bt(e[1],"y"):0,e?bt(e[2],"z"):0,t.sostiene?r.indice(t.sostiene):-1]},aplicar(r,e,t){let i=r.mio,n=i.iMano;e[i.o_con_pos+n]=t[0],e[i.o_pos_x+n]=t[1],e[i.o_pos_y+n]=t[2],e[i.o_pos_z+n]=t[3],e[i.o_sostiene+n]=t[4]}}}};function Hp(r,e,t,i,n,a,s,o){if(a>s){let c=a;a=s,s=c}t[a]||(r[a*n+a]+=o,t[s]&&(e[a]+=o*i[s])),t[s]||(r[s*n+s]+=o,t[a]?e[s]+=o*i[a]:r[s*n+a]-=o)}function Zp(r,e,t,i,n){let a=e.casM,s=r.mat,o=0,c=0,l=-1;for(let d=0;d<Me;d++){let m=t[a[d*3]+i];if(e.xs[d]=0,m>0){let g=m/e.Mm[d];e.xs[d]=g,o+=g,c++,l=d}let p=t[a[d*3+1]+i];p>0&&(o+=e.iones[d]*p/e.Mm[d])}for(let d=0;d<Me;d++)e.xs[d]/=o;if(t[e.o_mezcla_sin_datos+i]=c>1?1:0,c===1){let d=l;return s[0]=n*1e-5/e.xs[d],r.lnEn(s,0),e.antE[d*3+1]/(e.antE[d*3]-s[0]/Ar)-e.antE[d*3+2]}let u=250,h=450;for(let d=0;d<40;d++){let m=.5*(u+h),p=0;for(let g=0;g<Me;g++)e.xs[g]>0&&(s[0]=Ar*(e.antE[g*3]-e.antE[g*3+1]/(m+e.antE[g*3+2])),r.expEn(s,0),p+=e.xs[g]*s[0]);p*1e5<n?u=m:h=m}return .5*(u+h)}function Qp(r,e,t,i){return!(i>fi)||e[r.casE+t]+e[r.casM[dt*3+wt]+t]*r.Lf<0}function Rr(r,e,t){let i=e[r.casM[dt*3+wt]+t];return i>0?e[r.casE+t]+i*r.Lf:e[r.casE+t]}function Ky(r,e,t){for(let i=0;i<Me;i++)if(e[r.casM[i*3+wr]+t]>0||i!==dt&&e[r.casM[i*3+ii]+t]>0)return!0;return!1}function Jy(r,e,t,i,n){let a=r.lado[t],s=r.rhoH*a*a*a,o=i/s,c=6*a*a*o;if(o<1){let l=o<.001?.1:1;for(let u=0;u<12;u++)l-=(l*l*l-o)/(3*l*l);c=6*a*a*l*l}return(r.hie.quieto+(r.hie.agitado-r.hie.quieto)*e[r.o_agitacion+t])*c*(1+i/n)}function Zy(r,e,t,i,n,a){let s=e.casM[dt*3+wt]+i,o=e.casM[dt*3+ii]+i,c=t[s],l=e.conHielo[i]?Rr(e,t,i)/e.Lf:e.Gh[i]*(n-et)*a/e.Lf;l>0?(r.mover(e.cuFun[i],l<c?l:c),t[s]>0||r.emitir(e.evs.se_funde,e.de[i],0)):l<0&&t[o]>0&&r.mover(e.cuCon[i],-l<t[o]?-l:t[o])}function Cr(r,e,t){let i=0,n=0;for(let s=0;s<Me;s++){let o=e[r.casM[s*3]+t];o!==0&&(i+=o*r.cl[s],n+=o);let c=e[r.casM[s*3+1]+t]+e[r.casM[s*3+2]+t];c!==0&&s!==dt&&(i+=c*r.cs[s])}let a=e[r.casM[dt*3+wt]+t];return a>0&&Qp(r,e,t,n)&&(i+=a*r.cs[dt]),i}function zu(r,e){if(!r.length)return 1/0;if(e<=r[0][0])return r[0][1];for(let t=1;t<r.length;t++)if(e<=r[t][0])return r[t-1][1]+(r[t][1]-r[t-1][1])*(e-r[t-1][0])/(r[t][0]-r[t-1][0]);return r[r.length-1][1]}function Wp(r,e){let t=r.mio,i=t.N;for(let n=0;n<i;n++)t.tipo[n]===0&&!e[r.oCuar+n]&&(e[t.o_temperatura_K+n]=et+e[t.casE+n]/t.Cf[n]);for(let n=0;n<i;n++){if(t.tipo[n]!==1||e[r.oCuar+n])continue;let a=Cr(t,e,n);e[t.o_temperatura_K+n]=a>Jp?et+Rr(t,e,n)/a:e[t.o_temperatura_K+t.de[n]];let s=0;for(let o=0;o<Me;o++)s+=e[t.casM[o*3]+n];s>fi&&(e[t.o_ebullicion_K+n]=Zp(r,t,e,n,e[t.xAmb+1]))}}function jp(r,e,t){if(!r.cono||e[r.o_tipo_flama+t]!==2)return null;let i=r.cono.rapidez*Math.min(1,e[r.o_llave+t]/r.fl.llave_max_grados),n=i*i-1;return r.cono.radio*Math.sqrt(n>.35?n:.35)}function Bu(r,e,t,i,n,a){if(!e[r.o_con_pos+t])return 0;let s=r.fl.zona,o=i-e[r.o_pos_x+t],c=a-e[r.o_pos_z+t],l=Math.sqrt(o*o+c*c),u=n-e[r.o_pos_y+t],h=l<=s.radio_m?1:l>=s.radio_m+s.franja_m?0:1-(l-s.radio_m)/s.franja_m,d=u<s.alto_min_m-s.franja_m||u>s.alto_max_m+s.franja_m?0:u<s.alto_min_m?1-(s.alto_min_m-u)/s.franja_m:u>s.alto_max_m?1-(u-s.alto_max_m)/s.franja_m:1;return h*d}function Oo(r,e){let t=r.N,i=r.ord,n=0;for(let a=0;a<t;a++)r.tipo[a]===0&&(e[r.o_flama_W+a]=0,e[r.o_flama_de+a]=-1,e[r.o_cercania+a]=0,e[r.o_cerca_azul+a]=0,e[r.o_con_pos+a]&&(i[n++]=a));for(let a=1;a<n;a++){let s=i[a],o=a-1;for(;o>=0&&e[r.o_pos_y+i[o]]>e[r.o_pos_y+s];)i[o+1]=i[o],o--;i[o+1]=s}for(let a of r.flamas){let s=e[r.o_util_W+a],o=1;for(let c=0;c<n;c++){let l=i[c],u=Bu(r,e,a,e[r.o_pos_x+l],e[r.o_pos_y+l],e[r.o_pos_z+l]);if(u>e[r.o_cercania+l]&&(e[r.o_cercania+l]=u),r.tauCal[l]>0){e[r.o_tipo_flama+a]===2&&u>e[r.o_cerca_azul+l]&&(e[r.o_cerca_azul+l]=u,e[r.o_flama_de+l]=a);continue}if(!(u>0)||!(s>0)||!(o>0))continue;let h=s*u*o;h>e[r.o_flama_W+l]&&(e[r.o_flama_W+l]=h,e[r.o_flama_de+l]=a),o-=u*o}}}function Qy(r,e){let t=r.mio,i=t.iMano,n=t.pel,a=e[t.xAmb],s=-1,o=e[t.o_sostiene+i];if(o>=0&&!e[r.oCuar+o]&&e[t.o_temperatura_K+o]>a&&(a=e[t.o_temperatura_K+o],s=o),e[t.o_con_pos+i]){let h=e[t.o_pos_x+i],d=e[t.o_pos_y+i],m=e[t.o_pos_z+i],p=n.radio_m*n.radio_m;for(let g=0;g<t.N;g++)if(t.tipo[g]===0&&e[t.o_con_pos+g]&&!e[r.oCuar+g]){let _=e[t.o_pos_x+g]-h,f=e[t.o_pos_y+g]-d,y=e[t.o_pos_z+g]-m;_*_+f*f+y*y<=p&&e[t.o_temperatura_K+g]>a&&(a=e[t.o_temperatura_K+g],s=g)}else if(t.tipo[g]===3){let _=e[t.o_tipo_flama+g];(_===1||_===2)&&t.zonaAzul_K>a&&Bu(t,e,g,h,d,m)>0&&(a=t.zonaAzul_K,s=g)}}e[t.o_mano_K+i]=a,e[t.o_mano_causa+i]=s;let c=a-et,l=e[t.o_mano_nivel+i],u=c>=n.rojo_C||l===2&&c>=n.rojo_C-n.histeresis_C?2:c>=n.aviso_C||l>=1&&c>=n.aviso_C-n.histeresis_C?1:0;u!==l&&(e[t.o_mano_nivel+i]=u,r.emitir(u===2?t.evs.peligro_rojo:u===1?t.evs.peligro_aviso:t.evs.peligro_pasa,i,c))}function Xp(r,e,t,i,n,a){let s=r.mio,o=Cr(s,e,t),c=0,l=0;for(let d=0;d<Me;d++)c+=e[s.casM[d*3]+t]+e[s.casM[d*3+1]+t];if(!(c>0))return;let u=i>=c?1:i/c,h=Rr(s,e,t)/o;for(let d=0;d<Me;d++)for(let m=0;m<2;m++){let p=e[s.casM[d*3+m]+t]*u;p>0&&(r.mover(n(d,m),p),l+=r.movido[0]*(m===ii?s.cl[d]:s.cs[d])*h)}r.mover(a,l)}function qp(r,e,t){if(!r.gas||!(r.gas.vol_m3>0))return 0;let i=e[r.o_gas_suelto_g+t]*qy*e[r.xAmb]/(Yy*e[r.xAmb+1]*r.gas.vol_m3);return i>1?1:i>0?i:0}function Yp(r){let e=r.presion_kPa!==void 0&&r.presion_kPa!==null?bt(r.presion_kPa,"ambiente.presion_kPa")*1e3:r.altitud_m!==void 0&&r.altitud_m!==null?$u(bt(r.altitud_m,"ambiente.altitud_m")):NaN;if(e!==e)throw new Error("Ollin: falta la presión del ambiente (presion_kPa o altitud_m): no hay valor por omisión");if(e<5e4||e>11e4)throw new Error(`Ollin: presión del ambiente fuera de lo que se simula (50 a 110 kPa; llegó ${(e/1e3).toFixed(1)} kPa)`);return e}function $p(r){if(r==null)throw new Error("Ollin: falta la humedad del ambiente (0 a 1): no hay valor por omisión");if(Xe(r,"ambiente.humedad")>1)throw new Error("Ollin: la humedad va de 0 a 1");return r}function Fu(r,e){let t=r.mio,i=r.mat;return i[0]=e*1e-5,r.lnEn(i,0),t.antE[1]/(t.antE[0]-i[0]/Ar)-t.antE[2]}function Kp(r,e,t,i,n){let a=r.mio,s=a.cont[t];if(!(s>=0))return null;let o=e[a.casM[0]+s],c=Rr(a,e,s)/Cr(a,e,s),l=-1,u=-1;for(let p=0;p<Me;p++){if(!a.soluto[p])continue;let g=zu(a.sol[p],c)*o/100,_=g>0?e[a.casM[p*3+1]+s]/g:0;_>u&&(u=_,l=p)}if(l<0)return null;let h=zu(a.sol[l],c),d=e[a.casM[l*3+1]+s],m=e[a.casM[l*3+2]+s];return{causa:i,sustancia:Ut[l],datos:{disuelto_g:d*1e3,maximo_g:h*o*10,sin_disolver_g:m*1e3,agua_g:o*1e3,temperatura_C:c,solubilidad_g_100g:h},regla:n,que_lo_cambiaria:[{que:"agua_g",hacia:"mas",hasta:h>0?(d+m)*1e5/h:null},{que:"temperatura_C",hacia:"mas",hasta:null}]}}var nS={version:"prueba-2 (2026-12-24)",nota:"Calibración DE PRUEBA de Ollin: ningún valor de «termico» está medido todavía en la escuela (docs/motor.md §10). Sirve para armar mesas y pruebas; las piezas reales usarán la calibración medida. Los comentarios de cada valor van en «notas».",ambiente:{lugar:"ciudad-de-mexico",altitud_m:2240,temperatura_C:22,humedad:.4,corriente:0},termico:{potencia_util_W:250,h_aire_W_m2K:8,emisividad:.9,h_pelicula_W_m2K:500,h_seco_W_m2K:50,k_e_kg_s_m2_Pa:5e-8,k_d_1_s:.05,contacto_W_m2K:{apoyado:100,pinza:50},hielo:{quieto_W_m2K:450,agitado_W_m2K:2e3,trozo_cm:2},caliente_C:{entra:50,sale:45},casi_seco_mL:{entra:2,sale:5},ebullicion_violenta:{margen_C:25,histeresis_C:2,agitacion_min:.2},flama:{aire_primario_max:1,lambda_1:.25,lambda_2:.85,gas_poco:.4,factor_amarilla:.6,factor_calada:.15,factor_sopla:.5,sopla_apaga_s:2.5,llave_max_grados:90,collarin_max_grados:90,gasto_max_g_s:.0216,gas_ventila_s:4,llamarada:{volumen_L:1,limite_inferior:.021,limite_superior:.095},zona:{radio_m:.03,alto_min_m:.02,alto_max_m:.12,franja_m:.01},cono:{radio_m:.00532,rapidez_max:7.4,pared_m:8e-4,punta_m:.003}}},peligro:{aviso_C:44,rojo_C:49,histeresis_C:2,radio_m:.05},notas:{"termico.flama.cono":"de C (sub-flama): boca de 5.6 mm de radio; rapidez_max es la del gas entre el paso de la llama con la llave abierta. Supuesto, «verificar»: da los 25 mm del mechero de la página con la llave a dos tercios. pared_m y punta_m: del dibujo.","ambiente.altitud_m":"Ciudad de México, 2240 m (altitud general de la ciudad; fuente en lugares.json, «altitud_ciudad»). Con la atmósfera estándar: 77.2 kPa y el agua hierve a 92.6 °C.","ambiente.temperatura_C":"de prueba; lo pone el alumno o la medición T9","ambiente.humedad":"de prueba; medición T9","termico.potencia_util_W":"250 W: el valor de hoy en separacion.js, «verificar» (medición T1/T8)","termico.flama.gasto_max_g_s":"0.0216 g/s de gas con la llave abierta: 1.0 kW de potencia química con propano (46.33 kJ/g, docs/motor.md §2.1), dentro de los 0.4–2.1 kW de un mechero escolar (docs/referencias/calor.md §1). De prueba, «verificar» (medición T8: pesar el tanque antes y después)","termico.flama.gas_ventila_s":"4 s: cuánto tarda en dispersarse el gas suelto junto a la boca en un salón sin corrientes. Supuesto de prueba, «verificar»","termico.flama.llamarada":"límites de inflamabilidad del propano en aire, 2.1 % a 9.5 % en volumen (docs/motor.md §2.1). volumen_L = 1: el litro de aire junto a la boca donde se reparte el gas suelto; supuesto de prueba, «verificar». Con la llave abierta y sin prender, el gas llega a 86 mg: 6.2 % en la Ciudad de México y 4.7 % al nivel del mar (inflamable); con menos de un tercio de llave no llega al 2.1 %","termico.h_aire_W_m2K":"8: valor típico sin fuente abierta, «verificar» (T3)","termico.emisividad":"0.9 de prueba, «verificar»","termico.h_pelicula_W_m2K":"500 de prueba, «verificar» (T1 con dos termómetros)","termico.h_seco_W_m2K":"50 de prueba: costra seca contra la pared","termico.k_e_kg_s_m2_Pa":"5e-8 de prueba (T3 destapado menos tapado)","termico.k_d_1_s":"0.05 de prueba (qué tan rápido se disuelve)","termico.contacto_W_m2K":"de prueba","termico.hielo":"cuánto calor pasa del agua al hielo por superficie. 450 con el agua quieta: orden de magnitud de la convección natural en un cubo de 2 cm; 2000 bien agitada. Supuestos, «verificar» (T6: hielo pesado, agua medida y cronómetro). trozo_cm: lado del cubo; hielo picado, 1 o menos (trozo_hielo_cm en el recipiente)","termico.ebullicion_violenta":"ilustrativo (no es física, es cuándo avisar): el aviso para Tlamatini entra cuando al líquido quieto de un recipiente de boca angosta le faltan 25 °C para hervir (unos 10 s antes, a medio gas); moverlo (agitar ≥ 0.2) lo quita. docs/referencias/calor.md §5","termico.flama":"zona de prueba. Cortes del tipo de flama (19 dic): un solo par para Ollin y la pieza, los de mechero/quemador.js: luminosa con collarín < 0.25, azul hasta 0.85 y, con más aire, calada si el gas es < 0.4 o sopla si es más. Sin fuente: «verificar» con el mechero de la escuela (docs/motor.md §6, riesgo 1)","termico.flama.factor_calada":"0.15: la flama calada arde dentro del tubo, junto a la boquilla; a lo que está sobre la boca le llega poco calor (15 % de la azul con el mismo gas). Supuesto de prueba, «verificar»","termico.flama.factor_sopla":"0.5: la flama que sopla está despegada de la boca y es inestable; mientras dura calienta la mitad que la azul. Supuesto de prueba, «verificar»","termico.flama.sopla_apaga_s":"2.5 s: lo que tarda en apagarse la flama despegada (el valor de la pieza del mechero, quemador.js). Supuesto de prueba, «verificar»",peligro:"44 °C (aviso) y 49 °C (rojo): los dio Gato en el encargo del 16 dic; la fuente va en docs/referencias/calor.md. Histéresis y radio: de prueba."}};var rS={quema:49,aviso:44},aS="Todavía se siente caliente: espera a que se enfríe un poco más.",sS=8,oS=18,em={huele:"Huele a gas: avisa a tu maestro. No prendas ni apagues nada. Cierra la llave si es seguro, y sal si sigue oliendo.",ventila:"La llave ya está cerrada, pero todavía hay gas. Espera a que se ventile y no prendas nada.",listo:"Ya se ventiló. Empieza otra vez: primero el cerillo encendido y luego el gas."},tx="La flama se apagó. Enciende otra vez: cerillo encendido a la boca del tubo y luego el gas.";function lS(r){let e=r.findIndex(i=>i.id==="gas"),t=r.findIndex(i=>/(^|_)apagar$/.test(i.id));return r.map((i,n)=>{let a=o=>n>e&&n<t&&i.control&&!i.pide&&!o.encendido,s=(o,c)=>typeof o=="function"?o(c):o;return{...i,hecho:o=>i.hecho(o)&&!o.huele_a_gas,texto:o=>o.huele_a_gas?o.llave>0?em.huele:em.ventila:a(o)?tx:s(i.texto,o),control:o=>o.huele_a_gas?o.llave>0?"gas":null:i.id==="gas"&&!o.encendido||a(o)?o.cerillo==="encendido_en_la_boca"?"gas":"cerillo":s(i.control,o)}})}var cS={llave:0,collarin:0,cerillo:"guardado",encendido:!1,gas_suelto_s:0,tipo_de_flama:"apagada",tubo_caliente:!1,llamarada:!1,huele_a_gas:!1,cerillo_consumido:!1,flama_calada:!1,flama_sopla:!1,quemadura:!1};export{nm as a,rm as b,yr as c,kt as d,Si as e,Rn as f,Aa as g,ec as h,ed as i,xr as j,ad as k,sd as l,od as m,ld as n,dd as o,rc as p,go as q,Sd as r,yo as s,Td as t,ln as u,Ed as v,Ra as w,ti as x,xo as y,cn as z,Wi as A,am as B,sm as C,om as D,lm as E,cm as F,eu as G,Ao as H,Am as I,ge as J,ei as K,L,Ye as M,nt as N,Nt as O,lt as P,Wt as Q,je as R,Gi as S,xt as T,Sn as U,qe as V,yl as W,jt as X,Qt as Y,Ve as Z,Xt as _,mt as $,Es as aa,aa as ba,ci as ca,hi as da,ws as ea,xl as fa,rn as ga,As as ha,Bt as ia,bl as ja,Cs as ka,Ml as la,sa as ma,Sl as na,Rs as oa,la as pa,El as qa,wl as ra,Ls as sa,Cl as ta,Rl as ua,Hi as va,wn as wa,Ds as xa,da as ya,Us as za,Fs as Aa,Bs as Ba,dr as Ca,Ks as Da,Zs as Ea,eo as Fa,Mi as Ga,no as Ha,Nl as Ia,sn as Ja,pr as Ka,mr as La,Ta as Ma,Dl as Na,on as Oa,Ol as Pa,Fl as Qa,zl as Ra,Ft as Sa,kl as Ta,Vl as Ua,Ea as Va,Wl as Wa,jl as Xa,Xl as Ya,pt as Za,Yl as _a,Kl as $a,Zl as ab,it as bb,vp as cb,jM as db,XM as eb,KM as fb,mn as gb,Vp as hb,Rr as ib,Cr as jb,nS as kb,rS as lb,aS as mb,sS as nb,oS as ob,em as pb,lS as qb,cS as rb};
