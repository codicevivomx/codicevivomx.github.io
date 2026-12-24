import{b as Hu,c as Wu,d as ju,e as za,f as ko,g as Xu}from"./parte-ICCGY6ED.js";import{a as qu,c as Yu,d as $u,e as Ku,f as Ba}from"./parte-OY7L6SMX.js";import{b as Gu,f as Vu}from"./parte-NIOKTJPF.js";var Jp={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zp={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yh=0,Kl=1,$h=2;var ba=1,Kh=2,fr=3,gr=0,Ft=1,yi=2,An=0,Ma=1,Jl=2,Zl=3,Ql=4,Jh=5;var _r=100,Zh=101,Qh=102,ed=103,td=104,id=200,nd=201,rd=202,ad=203,sd=204,od=205,ld=206,cd=207,ud=208,hd=209,dd=210,pd=211,md=212,fd=213,gd=214,ec=0,tc=1,ic=2,po=3,nc=4,rc=5,ac=6,sc=7,_d=0,vd=1,yd=2,xi=0,oc=1,lc=2,cc=3,uc=4,hc=5,dc=6,pc=7;var Sa=301,vr=302,mo=303,fo=304,xd=1e3,go=1001,bd=1002,an=1003,Md=1004;var Ta=1005;var Jt=1006,_o=1007;var sn=1008;var ci=1009,Sd=1010,Td=1011,Ea=1012,mc=1013,on=1014,Gi=1015,bi=1016,fc=1017,gc=1018,Cn=1020,Ed=35902,wd=35899,Ad=1021,Cd=1022,Vi=1023,yr=1026,ln=1027,Rd=1028,_c=1029,Rn=1030,vc=1031;var yc=1033,vo=33776,yo=33777,xo=33778,bo=33779,xc=35840,bc=35841,Mc=35842,Sc=35843,Tc=36196,Ec=37492,wc=37496,Ac=37488,Cc=37489,Mo=37490,Rc=37491,Pc=37808,Ic=37809,Lc=37810,Nc=37811,Dc=37812,Uc=37813,Oc=37814,Fc=37815,zc=37816,Bc=37817,kc=37818,Gc=37819,Vc=37820,Hc=37821,Wc=36492,jc=36494,Xc=36495,qc=36283,Yc=36284,So=36285,$c=36286;var Qp=2300,em=2301;var tm=0,im=1,nm=2;var Kc=0,Pd=1,Pn="",Jc="srgb",To="srgb-linear",Zc="linear",ct="srgb";var Id=512,Ld=513,Nd=514,Qc=515,Dd=516,Ud=517,eu=518,tu=519;var iu="300 es",nu=2e3;function rm(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function am(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function tr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Od(){let r=tr("canvas");return r.style.display="block",r}var Ju={},ir=null;function Kr(...r){let e="THREE."+r.shift();ir?ir("log",e,...r):console.log(e,...r)}function Fd(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Be(...r){let e="THREE."+(r=Fd(r)).shift();if(ir)ir("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function We(...r){let e="THREE."+(r=Fd(r)).shift();if(ir)ir("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Mn(...r){let e=r.join(" ");e in Ju||(Ju[e]=!0,Be(...r))}function zd(r,e,t){return new Promise(function(i,n){setTimeout(function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}},t)})}var Bd={[ec]:0,[ic]:6,[nc]:4,[po]:5,[tc]:1,[ac]:2,[sc]:7,[rc]:3},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let a=0,s=n.length;a<s;a++)n[a].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zu=1234567,Qn=Math.PI/180,Sn=180/Math.PI;function ui(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Rt[255&r]+Rt[r>>8&255]+Rt[r>>16&255]+Rt[r>>24&255]+"-"+Rt[255&e]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[63&t|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[255&i]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function Je(r,e,t){return Math.max(e,Math.min(t,r))}function ru(r,e){return(r%e+e)%e}function sm(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function om(r,e,t){return r!==e?(t-r)/(e-r):0}function qr(r,e,t){return(1-t)*r+t*e}function lm(r,e,t,i){return qr(r,e,1-Math.exp(-t*i))}function cm(r,e=1){return e-Math.abs(ru(r,2*e)-e)}function um(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)}function hm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)}function dm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function pm(r,e){return r+Math.random()*(e-r)}function mm(r){return r*(.5-Math.random())}function fm(r){r!==void 0&&(Zu=r);let e=Zu+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function gm(r){return r*Qn}function _m(r){return r*Sn}function vm(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function ym(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function au(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function xm(r,e,t,i,n){let a=Math.cos,s=Math.sin,o=a(t/2),u=s(t/2),l=a((e+i)/2),c=s((e+i)/2),h=a((e-i)/2),m=s((e-i)/2),d=a((i-e)/2),p=s((i-e)/2);switch(n){case"XYX":r.set(o*c,u*h,u*m,o*l);break;case"YZY":r.set(u*m,o*c,u*h,o*l);break;case"ZXZ":r.set(u*h,u*m,o*c,o*l);break;case"XZX":r.set(o*c,u*p,u*d,o*l);break;case"YXY":r.set(u*d,o*c,u*p,o*l);break;case"ZYZ":r.set(u*p,u*d,o*c,o*l);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Eo(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function su(r,e){if(e.constructor===Float32Array)return r;let t=Eo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function ou(r,e){if(e.constructor===Float32Array)return r;let t=Eo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var bm={DEG2RAD:Qn,RAD2DEG:Sn,generateUUID:ui,clamp:Je,euclideanModulo:ru,mapLinear:sm,inverseLerp:om,lerp:qr,damp:lm,pingpong:cm,smoothstep:um,smootherstep:hm,randInt:dm,randFloat:pm,randFloatSpread:mm,seededRandom:fm,degToRad:gm,radToDeg:_m,isPowerOfTwo:vm,ceilPowerOfTwo:ym,floorPowerOfTwo:au,setQuaternionFromProperEuler:xm,normalize:ou,denormalize:su},du=class du{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*n+e.x,this.y=a*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};du.prototype.isVector2=!0;var ve=du,Kt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,s,o){let u=i[n+0],l=i[n+1],c=i[n+2],h=i[n+3],m=a[s+0],d=a[s+1],p=a[s+2],_=a[s+3];if(h!==_||u!==m||l!==d||c!==p){let g=u*m+l*d+c*p+h*_;g<0&&(m=-m,d=-d,p=-p,_=-_,g=-g);let f=1-o;if(g<.9995){let x=Math.acos(g),y=Math.sin(x);f=Math.sin(f*x)/y,u=u*f+m*(o=Math.sin(o*x)/y),l=l*f+d*o,c=c*f+p*o,h=h*f+_*o}else{u=u*f+m*o,l=l*f+d*o,c=c*f+p*o,h=h*f+_*o;let x=1/Math.sqrt(u*u+l*l+c*c+h*h);u*=x,l*=x,c*=x,h*=x}}e[t]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,a,s){let o=i[n],u=i[n+1],l=i[n+2],c=i[n+3],h=a[s],m=a[s+1],d=a[s+2],p=a[s+3];return e[t]=o*p+c*h+u*d-l*m,e[t+1]=u*p+c*m+l*h-o*d,e[t+2]=l*p+c*d+o*m-u*h,e[t+3]=c*p-o*h-u*m-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,a=e._z,s=e._order,o=Math.cos,u=Math.sin,l=o(i/2),c=o(n/2),h=o(a/2),m=u(i/2),d=u(n/2),p=u(a/2);switch(s){case"XYZ":this._x=m*c*h+l*d*p,this._y=l*d*h-m*c*p,this._z=l*c*p+m*d*h,this._w=l*c*h-m*d*p;break;case"YXZ":this._x=m*c*h+l*d*p,this._y=l*d*h-m*c*p,this._z=l*c*p-m*d*h,this._w=l*c*h+m*d*p;break;case"ZXY":this._x=m*c*h-l*d*p,this._y=l*d*h+m*c*p,this._z=l*c*p+m*d*h,this._w=l*c*h-m*d*p;break;case"ZYX":this._x=m*c*h-l*d*p,this._y=l*d*h+m*c*p,this._z=l*c*p-m*d*h,this._w=l*c*h+m*d*p;break;case"YZX":this._x=m*c*h+l*d*p,this._y=l*d*h+m*c*p,this._z=l*c*p-m*d*h,this._w=l*c*h-m*d*p;break;case"XZY":this._x=m*c*h-l*d*p,this._y=l*d*h-m*c*p,this._z=l*c*p+m*d*h,this._w=l*c*h+m*d*p;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],a=t[8],s=t[1],o=t[5],u=t[9],l=t[2],c=t[6],h=t[10],m=i+o+h;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(c-u)*d,this._y=(a-l)*d,this._z=(s-n)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(c-u)/d,this._x=.25*d,this._y=(n+s)/d,this._z=(a+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(a-l)/d,this._x=(n+s)/d,this._y=.25*d,this._z=(u+c)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(s-n)/d,this._x=(a+l)/d,this._y=(u+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,a=e._z,s=e._w,o=t._x,u=t._y,l=t._z,c=t._w;return this._x=i*c+s*o+n*l-a*u,this._y=n*c+s*u+a*o-i*l,this._z=a*c+s*l+i*u-n*o,this._w=s*c-i*o-n*u-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,a=-a,s=-s,o=-o);let u=1-t;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);u=Math.sin(u*l)/c,t=Math.sin(t*l)/c,this._x=this._x*u+i*t,this._y=this._y*u+n*t,this._z=this._z*u+a*t,this._w=this._w*u+s*t,this._onChangeCallback()}else this._x=this._x*u+i*t,this._y=this._y*u+n*t,this._z=this._z*u+a*t,this._w=this._w*u+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pu=class pu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,a=e.x,s=e.y,o=e.z,u=e.w,l=2*(s*n-o*i),c=2*(o*t-a*n),h=2*(a*i-s*t);return this.x=t+u*l+s*h-o*c,this.y=i+u*c+o*l-a*h,this.z=n+u*h+a*c-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,a=e.z,s=t.x,o=t.y,u=t.z;return this.x=n*u-a*o,this.y=a*s-i*u,this.z=i*o-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Go.copy(this).projectOnVector(e),this.sub(Go)}reflect(e){return this.sub(Go.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pu.prototype.isVector3=!0;var L=pu,Go=new L,Qu=new Kt,mu=class mu{constructor(e,t,i,n,a,s,o,u,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,u,l)}set(e,t,i,n,a,s,o,u,l){let c=this.elements;return c[0]=e,c[1]=n,c[2]=o,c[3]=t,c[4]=a,c[5]=u,c[6]=i,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[3],u=i[6],l=i[1],c=i[4],h=i[7],m=i[2],d=i[5],p=i[8],_=n[0],g=n[3],f=n[6],x=n[1],y=n[4],E=n[7],S=n[2],M=n[5],P=n[8];return a[0]=s*_+o*x+u*S,a[3]=s*g+o*y+u*M,a[6]=s*f+o*E+u*P,a[1]=l*_+c*x+h*S,a[4]=l*g+c*y+h*M,a[7]=l*f+c*E+h*P,a[2]=m*_+d*x+p*S,a[5]=m*g+d*y+p*M,a[8]=m*f+d*E+p*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],u=e[6],l=e[7],c=e[8];return t*s*c-t*o*l-i*a*c+i*o*u+n*a*l-n*s*u}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],u=e[6],l=e[7],c=e[8],h=c*s-o*l,m=o*u-c*a,d=l*a-s*u,p=t*h+i*m+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=h*_,e[1]=(n*l-c*i)*_,e[2]=(o*i-n*s)*_,e[3]=m*_,e[4]=(c*t-n*u)*_,e[5]=(n*a-o*t)*_,e[6]=d*_,e[7]=(i*u-l*t)*_,e[8]=(s*t-i*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,s,o){let u=Math.cos(a),l=Math.sin(a);return this.set(i*u,i*l,-i*(u*s+l*o)+s+e,-n*l,n*u,-n*(-l*s+u*o)+o+t,0,0,1),this}scale(e,t){return Mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vo.makeScale(e,t)),this}rotate(e){return Mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vo.makeRotation(-e)),this}translate(e,t){return Mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};mu.prototype.isMatrix3=!0;var qe=mu,Vo=new qe,eh=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),th=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mm(){let r={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(n,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(n.r=Fi(n.r),n.g=Fi(n.g),n.b=Fi(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(n.r=er(n.r),n.g=er(n.g),n.b=er(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?"linear":this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[To]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:eh,fromXYZ:th,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[Jc]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:eh,fromXYZ:th,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),r}var nt=Mm();function Fi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function er(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Fn,ys=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fn===void 0&&(Fn=tr("canvas")),Fn.width=e.width,Fn.height=e.height;let n=Fn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Fn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=tr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let s=0;s<a.length;s++)a[s]=255*Fi(a[s]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Fi(t[i]/255)):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sm=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?a.push(Ho(n[s].image)):a.push(Ho(n[s]))}else a=Ho(n);i.url=a}return t||(e.images[this.uuid]=i),i}};function Ho(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ys.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Tm=0,Wo=new L,It=class r extends oi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,a=1006,s=1008,o=1023,u=1009,l=r.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ui(),this.name="",this.source=new nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=u,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i:Be(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null,It.DEFAULT_MAPPING=300,It.DEFAULT_ANISOTROPY=1;var fu=class fu{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a,u=e.elements,l=u[0],c=u[4],h=u[8],m=u[1],d=u[5],p=u[9],_=u[2],g=u[6],f=u[10];if(Math.abs(c-m)<.01&&Math.abs(h-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+m)<.1&&Math.abs(h+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,E=(d+1)/2,S=(f+1)/2,M=(c+m)/4,P=(h+_)/4,C=(p+g)/4;return y>E&&y>S?y<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(y),n=M/i,a=P/i):E>S?E<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(E),i=M/n,a=C/n):S<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(S),i=P/a,n=C/a),this.set(i,n,a,t),this}let x=Math.sqrt((g-p)*(g-p)+(h-_)*(h-_)+(m-c)*(m-c));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(h-_)/x,this.z=(m-c)/x,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fu.prototype.isVector4=!0;var lt=fu,xs=class extends oi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let n=i.count;for(let a=0;a<n;a++)this.textures[a]=new It({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends xs{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Jr=class extends It{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bs=class extends It{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ho=class ho{constructor(e,t,i,n,a,s,o,u,l,c,h,m,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,u,l,c,h,m,d,p,_,g)}set(e,t,i,n,a,s,o,u,l,c,h,m,d,p,_,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=a,f[5]=s,f[9]=o,f[13]=u,f[2]=l,f[6]=c,f[10]=h,f[14]=m,f[3]=d,f[7]=p,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ho().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/zn.setFromMatrixColumn(e,0).length(),a=1/zn.setFromMatrixColumn(e,1).length(),s=1/zn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),u=Math.cos(n),l=Math.sin(n),c=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let m=s*c,d=s*h,p=o*c,_=o*h;t[0]=u*c,t[4]=-u*h,t[8]=l,t[1]=d+p*l,t[5]=m-_*l,t[9]=-o*u,t[2]=_-m*l,t[6]=p+d*l,t[10]=s*u}else if(e.order==="YXZ"){let m=u*c,d=u*h,p=l*c,_=l*h;t[0]=m+_*o,t[4]=p*o-d,t[8]=s*l,t[1]=s*h,t[5]=s*c,t[9]=-o,t[2]=d*o-p,t[6]=_+m*o,t[10]=s*u}else if(e.order==="ZXY"){let m=u*c,d=u*h,p=l*c,_=l*h;t[0]=m-_*o,t[4]=-s*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=s*c,t[9]=_-m*o,t[2]=-s*l,t[6]=o,t[10]=s*u}else if(e.order==="ZYX"){let m=s*c,d=s*h,p=o*c,_=o*h;t[0]=u*c,t[4]=p*l-d,t[8]=m*l+_,t[1]=u*h,t[5]=_*l+m,t[9]=d*l-p,t[2]=-l,t[6]=o*u,t[10]=s*u}else if(e.order==="YZX"){let m=s*u,d=s*l,p=o*u,_=o*l;t[0]=u*c,t[4]=_-m*h,t[8]=p*h+d,t[1]=h,t[5]=s*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*h+p,t[10]=m-_*h}else if(e.order==="XZY"){let m=s*u,d=s*l,p=o*u,_=o*l;t[0]=u*c,t[4]=-h,t[8]=l*c,t[1]=m*h+_,t[5]=s*c,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*c,t[10]=_*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Em,e,wm)}lookAt(e,t,i){let n=this.elements;return Bt.subVectors(e,t),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),Yi.crossVectors(i,Bt),Yi.lengthSq()===0&&(Math.abs(i.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),Yi.crossVectors(i,Bt)),Yi.normalize(),ka.crossVectors(Bt,Yi),n[0]=Yi.x,n[4]=ka.x,n[8]=Bt.x,n[1]=Yi.y,n[5]=ka.y,n[9]=Bt.y,n[2]=Yi.z,n[6]=ka.z,n[10]=Bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[4],u=i[8],l=i[12],c=i[1],h=i[5],m=i[9],d=i[13],p=i[2],_=i[6],g=i[10],f=i[14],x=i[3],y=i[7],E=i[11],S=i[15],M=n[0],P=n[4],C=n[8],O=n[12],U=n[1],X=n[5],B=n[9],q=n[13],te=n[2],he=n[6],re=n[10],G=n[14],Y=n[3],ie=n[7],w=n[11],me=n[15];return a[0]=s*M+o*U+u*te+l*Y,a[4]=s*P+o*X+u*he+l*ie,a[8]=s*C+o*B+u*re+l*w,a[12]=s*O+o*q+u*G+l*me,a[1]=c*M+h*U+m*te+d*Y,a[5]=c*P+h*X+m*he+d*ie,a[9]=c*C+h*B+m*re+d*w,a[13]=c*O+h*q+m*G+d*me,a[2]=p*M+_*U+g*te+f*Y,a[6]=p*P+_*X+g*he+f*ie,a[10]=p*C+_*B+g*re+f*w,a[14]=p*O+_*q+g*G+f*me,a[3]=x*M+y*U+E*te+S*Y,a[7]=x*P+y*X+E*he+S*ie,a[11]=x*C+y*B+E*re+S*w,a[15]=x*O+y*q+E*G+S*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],s=e[1],o=e[5],u=e[9],l=e[13],c=e[2],h=e[6],m=e[10],d=e[14],p=e[3],_=e[7],g=e[11],f=e[15],x=u*d-l*m,y=o*d-l*h,E=o*m-u*h,S=s*d-l*c,M=s*m-u*c,P=s*h-o*c;return t*(_*x-g*y+f*E)-i*(p*x-g*S+f*M)+n*(p*y-_*S+f*P)-a*(p*E-_*M+g*P)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],a=e[1],s=e[5],o=e[9],u=e[2],l=e[6],c=e[10];return t*(s*c-o*l)-i*(a*c-o*u)+n*(a*l-s*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],u=e[6],l=e[7],c=e[8],h=e[9],m=e[10],d=e[11],p=e[12],_=e[13],g=e[14],f=e[15],x=t*o-i*s,y=t*u-n*s,E=t*l-a*s,S=i*u-n*o,M=i*l-a*o,P=n*l-a*u,C=c*_-h*p,O=c*g-m*p,U=c*f-d*p,X=h*g-m*_,B=h*f-d*_,q=m*f-d*g,te=x*q-y*B+E*X+S*U-M*O+P*C;if(te===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let he=1/te;return e[0]=(o*q-u*B+l*X)*he,e[1]=(n*B-i*q-a*X)*he,e[2]=(_*P-g*M+f*S)*he,e[3]=(m*M-h*P-d*S)*he,e[4]=(u*U-s*q-l*O)*he,e[5]=(t*q-n*U+a*O)*he,e[6]=(g*E-p*P-f*y)*he,e[7]=(c*P-m*E+d*y)*he,e[8]=(s*B-o*U+l*C)*he,e[9]=(i*U-t*B-a*C)*he,e[10]=(p*M-_*E+f*x)*he,e[11]=(h*E-c*M-d*x)*he,e[12]=(o*O-s*X-u*C)*he,e[13]=(t*X-i*O+n*C)*he,e[14]=(_*y-p*S-g*x)*he,e[15]=(c*S-h*y+m*x)*he,this}scale(e){let t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),a=1-i,s=e.x,o=e.y,u=e.z,l=a*s,c=a*o;return this.set(l*s+i,l*o-n*u,l*u+n*o,0,l*o+n*u,c*o+i,c*u-n*s,0,l*u-n*o,c*u+n*s,a*u*u+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,s){return this.set(1,i,a,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,a=t._x,s=t._y,o=t._z,u=t._w,l=a+a,c=s+s,h=o+o,m=a*l,d=a*c,p=a*h,_=s*c,g=s*h,f=o*h,x=u*l,y=u*c,E=u*h,S=i.x,M=i.y,P=i.z;return n[0]=(1-(_+f))*S,n[1]=(d+E)*S,n[2]=(p-y)*S,n[3]=0,n[4]=(d-E)*M,n[5]=(1-(m+f))*M,n[6]=(g+x)*M,n[7]=0,n[8]=(p+y)*P,n[9]=(g-x)*P,n[10]=(1-(m+_))*P,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=zn.set(n[0],n[1],n[2]).length(),o=zn.set(n[4],n[5],n[6]).length(),u=zn.set(n[8],n[9],n[10]).length();a<0&&(s=-s),ni.copy(this);let l=1/s,c=1/o,h=1/u;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=c,ni.elements[5]*=c,ni.elements[6]*=c,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,t.setFromRotationMatrix(ni),i.x=s,i.y=o,i.z=u,this}makePerspective(e,t,i,n,a,s,o=2e3,u=!1){let l=this.elements,c=2*a/(t-e),h=2*a/(i-n),m=(t+e)/(t-e),d=(i+n)/(i-n),p,_;if(u)p=a/(s-a),_=s*a/(s-a);else if(o===2e3)p=-(s+a)/(s-a),_=-2*s*a/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),_=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,a,s,o=2e3,u=!1){let l=this.elements,c=2/(t-e),h=2/(i-n),m=-(t+e)/(t-e),d=-(i+n)/(i-n),p,_;if(u)p=1/(s-a),_=s/(s-a);else if(o===2e3)p=-2/(s-a),_=-(s+a)/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=-1/(s-a),_=-a/(s-a)}return l[0]=c,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ho.prototype.isMatrix4=!0;var je=ho,zn=new L,ni=new je,Em=new L(0,0,0),wm=new L(1,1,1),Yi=new L,ka=new L,Bt=new L,ih=new je,nh=new Kt,zi=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,a=n[0],s=n[4],o=n[8],u=n[1],l=n[5],c=n[9],h=n[2],m=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Je(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ih,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nh.setFromEuler(this),this.setFromQuaternion(nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Am=0,rh=new L,Bn=new Kt,Ri=new je,Ga=new L,Dr=new L,Cm=new L,Rm=new Kt,ah=new L(1,0,0),sh=new L(0,1,0),oh=new L(0,0,1),lh={type:"added"},Pm={type:"removed"},kn={type:"childadded",child:null},jo={type:"childremoved",child:null},yt=class r extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new L,t=new zi,i=new Kt,n=new L(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new je},normalMatrix:{value:new qe}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bn.setFromAxisAngle(e,t),this.quaternion.multiply(Bn),this}rotateOnWorldAxis(e,t){return Bn.setFromAxisAngle(e,t),this.quaternion.premultiply(Bn),this}rotateX(e){return this.rotateOnAxis(ah,e)}rotateY(e){return this.rotateOnAxis(sh,e)}rotateZ(e){return this.rotateOnAxis(oh,e)}translateOnAxis(e,t){return rh.copy(e).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ah,e)}translateY(e){return this.translateOnAxis(sh,e)}translateZ(e){return this.translateOnAxis(oh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ga.copy(e):Ga.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Dr,Ga,this.up):Ri.lookAt(Ga,Dr,this.up),this.quaternion.setFromRotationMatrix(Ri),n&&(Ri.extractRotation(n.matrixWorld),Bn.setFromRotationMatrix(Ri),this.quaternion.premultiply(Bn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lh),kn.child=e,this.dispatchEvent(kn),kn.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pm),jo.child=e,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lh),kn.child=e,this.dispatchEvent(kn),kn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,Cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*n,a[13]+=i-a[1]*t-a[5]*i-a[9]*n,a[14]+=n-a[2]*t-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};function a(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let l=0,c=u.length;l<c;l++){let h=u[l];a(e.shapes,h)}else a(e.shapes,u)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,l=this.material.length;u<l;u++)o.push(a(e.materials,this.material[u]));n.material=o}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];n.animations.push(a(e.animations,u))}}if(t){let o=s(e.geometries),u=s(e.materials),l=s(e.textures),c=s(e.images),h=s(e.shapes),m=s(e.skeletons),d=s(e.animations),p=s(e.nodes);o.length>0&&(i.geometries=o),u.length>0&&(i.materials=u),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function s(o){let u=[];for(let l in o){let c=o[l];delete c.metadata,u.push(c)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yt.DEFAULT_UP=new L(0,1,0),yt.DEFAULT_MATRIX_AUTO_UPDATE=!0,yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Im={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,s=null,o=this._targetRay,u=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),f=this._getHandJoint(l,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],m=c.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&m>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return o!==null&&(o.visible=n!==null),u!==null&&(u.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Va={h:0,s:0,l:0};function Xo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=nt.workingColorSpace){if(e=ru(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Xo(s,a,e+1/3),this.g=Xo(s,a,e),this.b=Xo(s,a,e-1/3)}return nt.colorSpaceToWorking(this,n),this}setStyle(e,t="srgb"){function i(a){a!==void 0&&parseFloat(a)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=n[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let i=kd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return nt.workingToColorSpace(Pt.copy(this),e),65536*Math.round(Je(255*Pt.r,0,255))+256*Math.round(Je(255*Pt.g,0,255))+Math.round(Je(255*Pt.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Pt.copy(this),t);let i=Pt.r,n=Pt.g,a=Pt.b,s=Math.max(i,n,a),o=Math.min(i,n,a),u,l,c=(o+s)/2;if(o===s)u=0,l=0;else{let h=s-o;switch(l=c<=.5?h/(s+o):h/(2-s-o),s){case i:u=(n-a)/h+(n<a?6:0);break;case n:u=(a-i)/h+2;break;case a:u=(i-n)/h+4}u/=6}return e.h=u,e.s=l,e.l=c,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e="srgb"){nt.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,i=Pt.g,n=Pt.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Va);let i=qr($i.h,Va.h,t),n=qr($i.s,Va.s,t),a=qr($i.l,Va.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new Xe;Xe.NAMES=kd;var gl=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new L,Pi=new L,qo=new L,Ii=new L,Gn=new L,Vn=new L,ch=new L,Yo=new L,$o=new L,Ko=new L,Jo=new lt,Zo=new lt,Qo=new lt,fi=class r{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ri.subVectors(e,t),n.cross(ri);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){ri.subVectors(n,t),Pi.subVectors(i,t),qo.subVectors(e,t);let s=ri.dot(ri),o=ri.dot(Pi),u=ri.dot(qo),l=Pi.dot(Pi),c=Pi.dot(qo),h=s*l-o*o;if(h===0)return a.set(0,0,0),null;let m=1/h,d=(l*u-o*c)*m,p=(s*c-o*u)*m;return a.set(1-d-p,p,d)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ii)!==null&&Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,i,n,a,s,o,u){return this.getBarycoord(e,t,i,n,Ii)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,Ii.x),u.addScaledVector(s,Ii.y),u.addScaledVector(o,Ii.z),u)}static getInterpolatedAttribute(e,t,i,n,a,s){return Jo.setScalar(0),Zo.setScalar(0),Qo.setScalar(0),Jo.fromBufferAttribute(e,t),Zo.fromBufferAttribute(e,i),Qo.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(Jo,a.x),s.addScaledVector(Zo,a.y),s.addScaledVector(Qo,a.z),s}static isFrontFacing(e,t,i,n){return ri.subVectors(i,t),Pi.subVectors(e,t),ri.cross(Pi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),.5*ri.cross(Pi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,a=this.c,s,o;Gn.subVectors(n,i),Vn.subVectors(a,i),Yo.subVectors(e,i);let u=Gn.dot(Yo),l=Vn.dot(Yo);if(u<=0&&l<=0)return t.copy(i);$o.subVectors(e,n);let c=Gn.dot($o),h=Vn.dot($o);if(c>=0&&h<=c)return t.copy(n);let m=u*h-c*l;if(m<=0&&u>=0&&c<=0&&u-c>0)return s=u/(u-c),t.copy(i).addScaledVector(Gn,s);Ko.subVectors(e,a);let d=Gn.dot(Ko),p=Vn.dot(Ko);if(p>=0&&d<=p)return t.copy(a);let _=d*l-u*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(Vn,o);let g=c*p-d*h;if(g<=0&&h-c>=0&&d-p>=0)return ch.subVectors(a,n),o=(h-c)/(h-c+(d-p)),t.copy(n).addScaledVector(ch,o);let f=1/(g+_+m);return s=_*f,o=m*f,t.copy(i).addScaledVector(Gn,s).addScaledVector(Vn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ai):ai.fromBufferAttribute(a,s),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ha.copy(i.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let n=e.children;for(let a=0,s=n.length;a<s;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ur),Wa.subVectors(this.max,Ur),Hn.subVectors(e.a,Ur),Wn.subVectors(e.b,Ur),jn.subVectors(e.c,Ur),Ki.subVectors(Wn,Hn),Ji.subVectors(jn,Wn),_n.subVectors(Hn,jn);let t=[0,-Ki.z,Ki.y,0,-Ji.z,Ji.y,0,-_n.z,_n.y,Ki.z,0,-Ki.x,Ji.z,0,-Ji.x,_n.z,0,-_n.x,-Ki.y,Ki.x,0,-Ji.y,Ji.x,0,-_n.y,_n.x,0];return!!el(t,Hn,Wn,jn,Wa)&&(t=[1,0,0,0,1,0,0,0,1],!!el(t,Hn,Wn,jn,Wa)&&(ja.crossVectors(Ki,Ji),t=[ja.x,ja.y,ja.z],el(t,Hn,Wn,jn,Wa)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ai).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new L,new L,new L,new L,new L,new L,new L,new L],ai=new L,Ha=new Vt,Hn=new L,Wn=new L,jn=new L,Ki=new L,Ji=new L,_n=new L,Ur=new L,Wa=new L,ja=new L,vn=new L;function el(r,e,t,i,n){for(let a=0,s=r.length-3;a<=s;a+=3){vn.fromArray(r,a);let o=n.x*Math.abs(vn.x)+n.y*Math.abs(vn.y)+n.z*Math.abs(vn.z),u=e.dot(vn),l=t.dot(vn),c=i.dot(vn);if(Math.max(-Math.max(u,l,c),Math.min(u,l,c))>o)return!1}return!0}var qy=Lm();function Lm(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let u=0;u<256;++u){let l=u-127;l<-27?(i[u]=0,i[256|u]=32768,n[u]=24,n[256|u]=24):l<-14?(i[u]=1024>>-l-14,i[256|u]=1024>>-l-14|32768,n[u]=-l-1,n[256|u]=-l-1):l<=15?(i[u]=l+15<<10,i[256|u]=l+15<<10|32768,n[u]=13,n[256|u]=13):l<128?(i[u]=31744,i[256|u]=64512,n[u]=24,n[256|u]=24):(i[u]=31744,i[256|u]=64512,n[u]=13,n[256|u]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let u=1;u<1024;++u){let l=u<<13,c=0;for(;!(8388608&l);)l<<=1,c-=8388608;l&=-8388609,c+=947912704,a[u]=l|c}for(let u=1024;u<2048;++u)a[u]=939524096+(u-1024<<13);for(let u=1;u<31;++u)s[u]=u<<23;s[31]=1199570944,s[32]=2147483648;for(let u=33;u<63;++u)s[u]=2147483648+(u-32<<23);s[63]=3347054592;for(let u=1;u<64;++u)u!==32&&(o[u]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:a,exponentTable:s,offsetTable:o}}var St=new L,Xa=new ve,Nm=0,$t=class extends oi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Eo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXY(t,Xa.x,Xa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):su(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ou(e,this.array)}};var Zr=class extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qr=class extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ve=class extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}},Dm=new Vt,Or=new L,tl=new L,Ht=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Dm.setFromPoints(e).getCenter(i);let n=0;for(let a=0,s=e.length;a<s;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);let t=Or.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Or,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(tl)),this.expandByPoint(Or.copy(e.center).sub(tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Um=0,Yt=new je,il=new yt,Xn=new L,kt=new Vt,Fr=new Vt,At=new L,pt=class r extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rm(e)?Qr:Zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new qe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yt.makeRotationFromQuaternion(e),this.applyMatrix4(Yt),this}rotateX(e){return Yt.makeRotationX(e),this.applyMatrix4(Yt),this}rotateY(e){return Yt.makeRotationY(e),this.applyMatrix4(Yt),this}rotateZ(e){return Yt.makeRotationZ(e),this.applyMatrix4(Yt),this}translate(e,t,i){return Yt.makeTranslation(e,t,i),this.applyMatrix4(Yt),this}scale(e,t,i){return Yt.makeScale(e,t,i),this.applyMatrix4(Yt),this}lookAt(e){return il.lookAt(e),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xn).negate(),this.translate(Xn.x,Xn.y,Xn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,a=e.length;n<a;n++){let s=e[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let a=t[i];kt.setFromBufferAttribute(a),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new L,1/0);if(e){let i=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(kt.min,Fr.min),kt.expandByPoint(At),At.addVectors(kt.max,Fr.max),kt.expandByPoint(At)):(kt.expandByPoint(Fr.min),kt.expandByPoint(Fr.max))}kt.getCenter(i);let n=0;for(let a=0,s=e.count;a<s;a++)At.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(At));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],u=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)At.fromBufferAttribute(o,l),u&&(Xn.fromBufferAttribute(e,l),At.add(Xn)),n=Math.max(n,i.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===i.count||(s=new $t(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],u=[],l=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new L,u[O]=new L;let c=new L,h=new L,m=new L,d=new ve,p=new ve,_=new ve,g=new L,f=new L;function x(O,U,X){l[O]=l[U]=l[X]=1,c.fromBufferAttribute(i,O),h.fromBufferAttribute(i,U),m.fromBufferAttribute(i,X),d.fromBufferAttribute(a,O),p.fromBufferAttribute(a,U),_.fromBufferAttribute(a,X),h.sub(c),m.sub(c),p.sub(d),_.sub(d);let B=1/(p.x*_.y-_.x*p.y);isFinite(B)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(m,-p.y).multiplyScalar(B),f.copy(m).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(B),o[O].add(g),o[U].add(g),o[X].add(g),u[O].add(f),u[U].add(f),u[X].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let O=0,U=y.length;O<U;++O){let X=y[O],B=X.start;for(let q=B,te=B+X.count;q<te;q+=3)x(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let E=new L,S=new L,M=new L,P=new L;function C(O){M.fromBufferAttribute(n,O),P.copy(M);let U=o[O];E.copy(U),E.sub(M.multiplyScalar(M.dot(U))).normalize(),S.crossVectors(P,U);let X=S.dot(u[O])<0?-1:1;s.setXYZW(O,E.x,E.y,E.z,X)}for(let O=0,U=i.count;O<U;++O)l[O]&&C(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new $t(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let m=0,d=i.count;m<d;m++)i.setXYZ(m,0,0,0);let n=new L,a=new L,s=new L,o=new L,u=new L,l=new L,c=new L,h=new L;if(e)for(let m=0,d=e.count;m<d;m+=3){let p=e.getX(m+0),_=e.getX(m+1),g=e.getX(m+2);n.fromBufferAttribute(t,p),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),c.subVectors(s,a),h.subVectors(n,a),c.cross(h),o.fromBufferAttribute(i,p),u.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),o.add(c),u.add(c),l.add(c),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,u.x,u.y,u.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let m=0,d=t.count;m<d;m+=3)n.fromBufferAttribute(t,m+0),a.fromBufferAttribute(t,m+1),s.fromBufferAttribute(t,m+2),c.subVectors(s,a),h.subVectors(n,a),c.cross(h),i.setXYZ(m+0,c.x,c.y,c.z),i.setXYZ(m+1,c.x,c.y,c.z),i.setXYZ(m+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,u){let l=o.array,c=o.itemSize,h=o.normalized,m=new l.constructor(u.length*c),d=0,p=0;for(let _=0,g=u.length;_<g;_++){d=o.isInterleavedBufferAttribute?u[_]*o.data.stride+o.offset:u[_]*c;for(let f=0;f<c;f++)m[p++]=l[d++]}return new $t(m,c,h)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let u=e(n[o],i);t.setAttribute(o,u)}let a=this.morphAttributes;for(let o in a){let u=[],l=a[o];for(let c=0,h=l.length;c<h;c++){let m=e(l[c],i);u.push(m)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,u=s.length;o<u;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let l in u)u[l]!==void 0&&(e[l]=u[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let u in i){let l=i[u];e.data.attributes[u]=l.toJSON(e.data)}let n={},a=!1;for(let u in this.morphAttributes){let l=this.morphAttributes[u],c=[];for(let h=0,m=l.length;h<m;h++){let d=l[h];c.push(d.toJSON(e.data))}c.length>0&&(n[u]=c,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let l in n){let c=n[l];this.setAttribute(l,c.clone(t))}let a=e.morphAttributes;for(let l in a){let c=[],h=a[l];for(let m=0,d=h.length;m<d;m++)c.push(h[m].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,c=s.length;l<c;l++){let h=s[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,a=this.stride;n<a;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=uh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=uh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function uh(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=ui()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Nt=new L,ea=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?Eo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Kr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Kr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):su(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ou(e,this.data.array)}},nl=new L,Om=new L,Fm=new qe,si=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=nl.subVectors(i,t).cross(Om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(nl),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Fm.getNormalMatrix(e),n=this.coplanarPoint(nl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qn,zm=0,li=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:Be(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function n(a){let s=[];for(let o in a){let u=a[o];delete u.metadata,s.push(u)}return s}if(i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=n(e.textures),s=n(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new si().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ss=class extends li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zr=new L,Yn=new L,$n=new L,Kn=new ve,Br=new ve,Gd=new je,qa=new L,kr=new L,Ya=new L,hh=new ve,rl=new ve,dh=new ve,_l=class extends yt{constructor(e=new Ss){if(super(),this.isSprite=!0,this.type="Sprite",qn===void 0){qn=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ms(t,5);qn.setIndex([0,1,2,0,2,3]),qn.setAttribute("position",new ea(i,3,0,!1)),qn.setAttribute("uv",new ea(i,2,3,!1))}this.geometry=qn,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yn.setFromMatrixScale(this.matrixWorld),Gd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$n.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yn.multiplyScalar(-$n.z);let i=this.material.rotation,n,a;i!==0&&(a=Math.cos(i),n=Math.sin(i));let s=this.center;$a(qa.set(-.5,-.5,0),$n,s,Yn,n,a),$a(kr.set(.5,-.5,0),$n,s,Yn,n,a),$a(Ya.set(.5,.5,0),$n,s,Yn,n,a),hh.set(0,0),rl.set(1,0),dh.set(1,1);let o=e.ray.intersectTriangle(qa,kr,Ya,!1,zr);if(o===null&&($a(kr.set(-.5,.5,0),$n,s,Yn,n,a),rl.set(0,1),o=e.ray.intersectTriangle(qa,Ya,kr,!1,zr),o===null))return;let u=e.ray.origin.distanceTo(zr);u<e.near||u>e.far||t.push({distance:u,point:zr.clone(),uv:fi.getInterpolation(zr,qa,kr,Ya,hh,rl,dh,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function $a(r,e,t,i,n,a){Kn.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(Br.x=a*Kn.x-n*Kn.y,Br.y=n*Kn.x+a*Kn.y):Br.copy(Kn),r.copy(e),r.x+=Br.x,r.y+=Br.y,r.applyMatrix4(Gd)}var Yy=new L,$y=new L;var Ni=new L,al=new L,Ka=new L,Ja=new L,en=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){al.copy(e).add(t).multiplyScalar(.5),Ka.copy(t).sub(e).normalize(),Ja.copy(this.origin).sub(al);let a=.5*e.distanceTo(t),s=-this.direction.dot(Ka),o=Ja.dot(this.direction),u=-Ja.dot(Ka),l=Ja.lengthSq(),c=Math.abs(1-s*s),h,m,d,p;if(c>0)if(h=s*u-o,m=s*o-u,p=a*c,h>=0)if(m>=-p)if(m<=p){let _=1/c;h*=_,m*=_,d=h*(h+s*m+2*o)+m*(s*h+m+2*u)+l}else m=a,h=Math.max(0,-(s*m+o)),d=-h*h+m*(m+2*u)+l;else m=-a,h=Math.max(0,-(s*m+o)),d=-h*h+m*(m+2*u)+l;else m<=-p?(h=Math.max(0,-(-s*a+o)),m=h>0?-a:Math.min(Math.max(-a,-u),a),d=-h*h+m*(m+2*u)+l):m<=p?(h=0,m=Math.min(Math.max(-a,-u),a),d=m*(m+2*u)+l):(h=Math.max(0,-(s*a+o)),m=h>0?a:Math.min(Math.max(-a,-u),a),d=-h*h+m*(m+2*u)+l);else m=s>0?-a:a,h=Math.max(0,-(s*m+o)),d=-h*h+m*(m+2*u)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(al).addScaledVector(Ka,m),d}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let i=Ni.dot(this.direction),n=Ni.dot(Ni)-i*i,a=e.radius*e.radius;if(n>a)return null;let s=Math.sqrt(a-n),o=i-s,u=i+s;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,s,o,u,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,m=this.origin;return l>=0?(i=(e.min.x-m.x)*l,n=(e.max.x-m.x)*l):(i=(e.max.x-m.x)*l,n=(e.min.x-m.x)*l),c>=0?(a=(e.min.y-m.y)*c,s=(e.max.y-m.y)*c):(a=(e.max.y-m.y)*c,s=(e.min.y-m.y)*c),i>s||a>n?null:((a>i||isNaN(i))&&(i=a),(s<n||isNaN(n))&&(n=s),h>=0?(o=(e.min.z-m.z)*h,u=(e.max.z-m.z)*h):(o=(e.max.z-m.z)*h,u=(e.min.z-m.z)*h),i>u||o>n?null:((o>i||i!=i)&&(i=o),(u<n||n!=n)&&(n=u),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,i,n,a){let s=this.origin,o=this.direction,u=o.x,l=o.y,c=o.z,h=e.x-s.x,m=e.y-s.y,d=e.z-s.z,p=t.x-s.x,_=t.y-s.y,g=t.z-s.z,f=i.x-s.x,x=i.y-s.y,y=i.z-s.z,E=Math.abs(u),S=Math.abs(l),M=Math.abs(c),P,C,O,U,X,B,q,te,he,re,G,Y;if(E>=S&&E>=M?(O=u,B=h,he=p,Y=f,u>=0?(P=l,C=c,U=m,X=d,q=_,te=g,re=x,G=y):(P=c,C=l,U=d,X=m,q=g,te=_,re=y,G=x)):S>=M?(O=l,B=m,he=_,Y=x,l>=0?(P=c,C=u,U=d,X=h,q=g,te=p,re=y,G=f):(P=u,C=c,U=h,X=d,q=p,te=g,re=f,G=y)):(O=c,B=d,he=g,Y=y,c>=0?(P=u,C=l,U=h,X=m,q=p,te=_,re=f,G=x):(P=l,C=u,U=m,X=h,q=_,te=p,re=x,G=f)),O===0)return null;let ie=P/O,w=C/O,me=U-ie*B,F=X-w*B,Z=q-ie*he,ee=te-w*he,de=re-ie*Y,be=G-w*Y,ge=de*ee-be*Z,pe=me*be-F*de,Me=Z*F-ee*me;if(n){if(ge<0||pe<0||Me<0)return null}else if((ge<0||pe<0||Me<0)&&(ge>0||pe>0||Me>0))return null;let Oe=ge+pe+Me;if(Oe===0)return null;let ne=1/O*(ge*B+pe*he+Me*Y);return(Oe>0?ne<0:ne>0)?null:this.at(ne/Oe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ts=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ph=new je,yn=new en,Za=new Ht,mh=new L,Qa=new L,es=new L,ts=new L,sl=new L,is=new L,fh=new L,ns=new L,Ot=class extends yt{constructor(e=new pt,t=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){let s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(a&&o){is.set(0,0,0);for(let u=0,l=a.length;u<l;u++){let c=o[u],h=a[u];c!==0&&(sl.fromBufferAttribute(h,e),s?is.addScaledVector(sl,c):is.addScaledVector(sl.sub(t),c))}t.add(is)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,a=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(a),yn.copy(e.ray).recast(e.near),Za.containsPoint(yn.origin)===!1&&(yn.intersectSphere(Za,mh)===null||yn.origin.distanceToSquared(mh)>(e.far-e.near)**2))return;ph.copy(a).invert(),yn.copy(e.ray).applyMatrix4(ph),i.boundingBox!==null&&yn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,yn)}}_computeIntersections(e,t,i){let n,a=this.geometry,s=this.material,o=a.index,u=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,h=a.attributes.normal,m=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,_=m.length;p<_;p++){let g=m[p],f=s[g.materialIndex];for(let x=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));x<y;x+=3)n=rs(this,f,e,i,l,c,h,o.getX(x),o.getX(x+1),o.getX(x+2)),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,t.push(n))}else for(let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);p<_;p+=3)n=rs(this,s,e,i,l,c,h,o.getX(p),o.getX(p+1),o.getX(p+2)),n&&(n.faceIndex=Math.floor(p/3),t.push(n));else if(u!==void 0)if(Array.isArray(s))for(let p=0,_=m.length;p<_;p++){let g=m[p],f=s[g.materialIndex];for(let x=Math.max(g.start,d.start),y=Math.min(u.count,Math.min(g.start+g.count,d.start+d.count));x<y;x+=3)n=rs(this,f,e,i,l,c,h,x,x+1,x+2),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,t.push(n))}else for(let p=Math.max(0,d.start),_=Math.min(u.count,d.start+d.count);p<_;p+=3)n=rs(this,s,e,i,l,c,h,p,p+1,p+2),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}};function Bm(r,e,t,i,n,a,s,o){let u;if(u=e.side===1?i.intersectTriangle(s,a,n,!0,o):i.intersectTriangle(n,a,s,e.side===0,o),u===null)return null;ns.copy(o),ns.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(ns);return l<t.near||l>t.far?null:{distance:l,point:ns.clone(),object:r}}function rs(r,e,t,i,n,a,s,o,u,l){r.getVertexPosition(o,Qa),r.getVertexPosition(u,es),r.getVertexPosition(l,ts);let c=Bm(r,e,t,i,Qa,es,ts,fh);if(c){let h=new L;fi.getBarycoord(fh,Qa,es,ts,h),n&&(c.uv=fi.getInterpolatedAttribute(n,o,u,l,h,new ve)),a&&(c.uv1=fi.getInterpolatedAttribute(a,o,u,l,h,new ve)),s&&(c.normal=fi.getInterpolatedAttribute(s,o,u,l,h,new L),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let m={a:o,b:u,c:l,normal:new L,materialIndex:0};fi.getNormal(Qa,es,ts,m.normal),c.face=m,c.barycoord=h}return c}var Gr=new lt,gh=new lt,_h=new lt,km=new lt,vh=new je,as=new L,ol=new Ht,yh=new je,ll=new en,vl=class extends Ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,as),this.boundingBox.expandByPoint(as)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ht),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,as),this.boundingSphere.expandByPoint(as)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ol.copy(this.boundingSphere),ol.applyMatrix4(n),e.ray.intersectsSphere(ol)!==!1&&(yh.copy(n).invert(),ll.copy(e.ray).applyMatrix4(yh),this.boundingBox!==null&&ll.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,ll)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;gh.fromBufferAttribute(n.attributes.skinIndex,e),_h.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(Gr.copy(t),t.set(0,0,0,0)):(Gr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Gr.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=_h.getComponent(a);if(s!==0){let o=gh.getComponent(a);vh.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(km.copy(Gr).applyMatrix4(vh),s)}}return t.isVector4&&(t.w=Gr.w),t.applyMatrix4(this.bindMatrixInverse)}},Es=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},sr=class extends It{constructor(e=null,t=1,i=1,n,a,s,o,u,l=1003,c=1003,h,m){super(null,s,o,u,l,c,n,a,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xh=new je,Gm=new je,yl=class r{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new je;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:Gm;xh.multiplyMatrices(o,t[a]),xh.toArray(i,16*a)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new sr(t,e,e,1023,1015);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let a=e.bones[i],s=t[a];s===void 0&&(Be("Skeleton: No bone found with UUID:",a),s=new Es),this.bones.push(s),this.boneInverses.push(new je().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,a=t.length;n<a;n++){let s=t[n];e.bones.push(s.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},ta=class extends $t{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jn=new je,bh=new je,ss=[],Mh=new Vt,Vm=new je,Vr=new Ot,Hr=new Ht,xl=class extends Ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jn),Mh.copy(e.boundingBox).applyMatrix4(Jn),this.boundingBox.union(Mh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ht),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jn),Hr.copy(e.boundingSphere).applyMatrix4(Jn),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=n[a+s]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(i),e.ray.intersectsSphere(Hr)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Jn),bh.multiplyMatrices(i,Jn),Vr.matrixWorld=bh,Vr.raycast(e,ss);for(let s=0,o=ss.length;s<o;s++){let u=ss[s];u.instanceId=a,u.object=this,t.push(u)}ss.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(n*this.count),n,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,u=n*e;return a[u]=o,a.set(i,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xn=new Ht,Hm=new ve(.5,.5),os=new L,Bi=class{constructor(e=new si,t=new si,i=new si,n=new si,a=new si,s=new si){this.planes=[e,t,i,n,a,s]}set(e,t,i,n,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let n=this.planes,a=e.elements,s=a[0],o=a[1],u=a[2],l=a[3],c=a[4],h=a[5],m=a[6],d=a[7],p=a[8],_=a[9],g=a[10],f=a[11],x=a[12],y=a[13],E=a[14],S=a[15];if(n[0].setComponents(l-s,d-c,f-p,S-x).normalize(),n[1].setComponents(l+s,d+c,f+p,S+x).normalize(),n[2].setComponents(l+o,d+h,f+_,S+y).normalize(),n[3].setComponents(l-o,d-h,f-_,S-y).normalize(),i)n[4].setComponents(u,m,g,E).normalize(),n[5].setComponents(l-u,d-m,f-g,S-E).normalize();else if(n[4].setComponents(l-u,d-m,f-g,S-E).normalize(),t===2e3)n[5].setComponents(l+u,d+m,f+g,S+E).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(u,m,g,E).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xn)}intersectsSprite(e){xn.center.set(0,0,0);let t=Hm.distanceTo(e.center);return xn.radius=.7071067811865476+t,xn.applyMatrix4(e.matrixWorld),this.intersectsSphere(xn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(os.x=n.normal.x>0?e.max.x:e.min.x,os.y=n.normal.y>0?e.max.y:e.min.y,os.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(os)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sh=new je,ia=class r{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let a=t[n];Sh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[n]===void 0&&(i[n]=new Bi),i[n].setFromProjectionMatrix(Sh,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Bi),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}};var bl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},Ky=new je,Jy=new Xe(1,1,1),Zy=new Bi,Qy=new ia,ex=new Vt,tx=new Ht,ix=new L,nx=new L,rx=new L,ax=new L,sx=new bl,ox=new Ot;var ws=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},As=new L,Cs=new L,Th=new je,Wr=new en,ls=new Ht,cl=new L,Eh=new L,na=class extends yt{constructor(e=new pt,t=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)As.fromBufferAttribute(t,n-1),Cs.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=As.distanceTo(Cs);e.setAttribute("lineDistance",new Ve(i,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ls.copy(i.boundingSphere),ls.applyMatrix4(n),ls.radius+=a,e.ray.intersectsSphere(ls)===!1)return;Th.copy(n).invert(),Wr.copy(e.ray).applyMatrix4(Th);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,l=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){let m=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);for(let p=m,_=d-1;p<_;p+=l){let g=c.getX(p),f=c.getX(p+1),x=cs(this,e,Wr,u,g,f,p);x&&t.push(x)}if(this.isLineLoop){let p=c.getX(d-1),_=c.getX(m),g=cs(this,e,Wr,u,p,_,d-1);g&&t.push(g)}}else{let m=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);for(let p=m,_=d-1;p<_;p+=l){let g=cs(this,e,Wr,u,p,p+1,p);g&&t.push(g)}if(this.isLineLoop){let p=cs(this,e,Wr,u,d-1,m,d-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){let s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}};function cs(r,e,t,i,n,a,s){let o=r.geometry.attributes.position;if(As.fromBufferAttribute(o,n),Cs.fromBufferAttribute(o,a),t.distanceSqToSegment(As,Cs,cl,Eh)>i)return;cl.applyMatrix4(r.matrixWorld);let u=e.ray.origin.distanceTo(cl);return u<e.near||u>e.far?void 0:{distance:u,point:Eh.clone().applyMatrix4(r.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:r}}var wh=new L,Ah=new L,Ml=class extends na{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)wh.fromBufferAttribute(t,n),Ah.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+wh.distanceTo(Ah);e.setAttribute("lineDistance",new Ve(i,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Sl=class extends na{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Rs=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ch=new je,Tl=new en,us=new Ht,hs=new L,El=class extends yt{constructor(e=new pt,t=new Rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),us.copy(i.boundingSphere),us.applyMatrix4(n),us.radius+=a,e.ray.intersectsSphere(us)===!1)return;Ch.copy(n).invert(),Tl.copy(e.ray).applyMatrix4(Ch);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,l=i.index,c=i.attributes.position;if(l!==null)for(let h=Math.max(0,s.start),m=Math.min(l.count,s.start+s.count);h<m;h++){let d=l.getX(h);hs.fromBufferAttribute(c,d),Rh(hs,d,u,n,e,t,this)}else for(let h=Math.max(0,s.start),m=Math.min(c.count,s.start+s.count);h<m;h++)hs.fromBufferAttribute(c,h),Rh(hs,h,u,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){let s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}};function Rh(r,e,t,i,n,a,s){let o=Tl.distanceSqToPoint(r);if(o<t){let u=new L;Tl.closestPointToPoint(r,u),u.applyMatrix4(i);let l=n.ray.origin.distanceTo(u);if(l<n.near||l>n.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var ra=class extends It{constructor(e=[],t=301,i,n,a,s,o,u,l,c){super(e,t,i,n,a,s,o,u,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wl=class extends It{constructor(e,t,i,n,a,s,o,u,l){super(e,t,i,n,a,s,o,u,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends It{constructor(e,t,i=1014,n,a,s,o=1003,u=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},n,a,s,o,u,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},aa=class extends ki{constructor(e,t=1014,i=301,n,a,s=1003,o=1003,u,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,n,a,s,o,u,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sa=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tn=class r extends pt{constructor(e=1,t=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let u=[],l=[],c=[],h=[],m=0,d=0;function p(_,g,f,x,y,E,S,M,P,C,O){let U=E/P,X=S/C,B=E/2,q=S/2,te=M/2,he=P+1,re=C+1,G=0,Y=0,ie=new L;for(let w=0;w<re;w++){let me=w*X-q;for(let F=0;F<he;F++){let Z=F*U-B;ie[_]=Z*x,ie[g]=me*y,ie[f]=te,l.push(ie.x,ie.y,ie.z),ie[_]=0,ie[g]=0,ie[f]=M>0?1:-1,c.push(ie.x,ie.y,ie.z),h.push(F/P),h.push(1-w/C),G+=1}}for(let w=0;w<C;w++)for(let me=0;me<P;me++){let F=m+me+he*w,Z=m+me+he*(w+1),ee=m+(me+1)+he*(w+1),de=m+(me+1)+he*w;u.push(F,Z,de),u.push(Z,ee,de),Y+=6}o.addGroup(d,Y,O),d+=Y,m+=G}p("z","y","x",-1,-1,i,t,e,s,a,0),p("z","y","x",1,-1,i,t,-e,s,a,1),p("x","z","y",1,1,e,i,t,n,s,2),p("x","z","y",1,-1,e,i,-t,n,s,3),p("x","y","z",1,-1,e,t,i,n,a,4),p("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(u),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ps=class r extends pt{constructor(e=1,t=1,i=4,n=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),a=Math.max(1,Math.floor(a));let s=[],o=[],u=[],l=[],c=t/2,h=Math.PI/2*e,m=t,d=2*h+m,p=2*i+a,_=n+1,g=new L,f=new L;for(let x=0;x<=p;x++){let y=0,E=0,S=0,M=0;if(x<=i){let O=x/i,U=O*Math.PI/2;E=-c-e*Math.cos(U),S=e*Math.sin(U),M=-e*Math.cos(U),y=O*h}else if(x<=i+a){let O=(x-i)/a;E=O*t-c,S=e,M=0,y=h+O*m}else{let O=(x-i-a)/i,U=O*Math.PI/2;E=c+e*Math.sin(U),S=e*Math.cos(U),M=e*Math.sin(U),y=h+m+O*h}let P=Math.max(0,Math.min(1,y/d)),C=0;x===0?C=.5/n:x===p&&(C=-.5/n);for(let O=0;O<=n;O++){let U=O/n,X=U*Math.PI*2,B=Math.sin(X),q=Math.cos(X);f.x=-S*q,f.y=E,f.z=S*B,o.push(f.x,f.y,f.z),g.set(-S*q,M,S*B),g.normalize(),u.push(g.x,g.y,g.z),l.push(U+C,P)}if(x>0){let O=(x-1)*_;for(let U=0;U<n;U++){let X=O+U,B=O+U+1,q=x*_+U,te=x*_+U+1;s.push(X,B,q),s.push(B,te,q)}}}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Is=class r extends pt{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let a=[],s=[],o=[],u=[],l=new L,c=new ve;s.push(0,0,0),o.push(0,0,1),u.push(.5,.5);for(let h=0,m=3;h<=t;h++,m+=3){let d=i+h/t*n;l.x=e*Math.cos(d),l.y=e*Math.sin(d),s.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(s[m]/e+1)/2,c.y=(s[m+1]/e+1)/2,u.push(c.x,c.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},oa=class r extends pt{constructor(e=1,t=1,i=1,n=32,a=1,s=!1,o=0,u=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:u};let l=this;n=Math.floor(n),a=Math.floor(a);let c=[],h=[],m=[],d=[],p=0,_=[],g=i/2,f=0;function x(y){let E=p,S=new ve,M=new L,P=0,C=y===!0?e:t,O=y===!0?1:-1;for(let X=1;X<=n;X++)h.push(0,g*O,0),m.push(0,O,0),d.push(.5,.5),p++;let U=p;for(let X=0;X<=n;X++){let B=X/n*u+o,q=Math.cos(B),te=Math.sin(B);M.x=C*te,M.y=g*O,M.z=C*q,h.push(M.x,M.y,M.z),m.push(0,O,0),S.x=.5*q+.5,S.y=.5*te*O+.5,d.push(S.x,S.y),p++}for(let X=0;X<n;X++){let B=E+X,q=U+X;y===!0?c.push(q,q+1,B):c.push(q+1,q,B),P+=3}l.addGroup(f,P,y===!0?1:2),f+=P}(function(){let y=new L,E=new L,S=0,M=(t-e)/i;for(let P=0;P<=a;P++){let C=[],O=P/a,U=O*(t-e)+e;for(let X=0;X<=n;X++){let B=X/n,q=B*u+o,te=Math.sin(q),he=Math.cos(q);E.x=U*te,E.y=-O*i+g,E.z=U*he,h.push(E.x,E.y,E.z),y.set(te,M,he).normalize(),m.push(y.x,y.y,y.z),d.push(B,1-O),C.push(p++)}_.push(C)}for(let P=0;P<n;P++)for(let C=0;C<a;C++){let O=_[C][P],U=_[C+1][P],X=_[C+1][P+1],B=_[C][P+1];(e>0||C!==0)&&(c.push(O,U,B),S+=3),(t>0||C!==a-1)&&(c.push(U,X,B),S+=3)}l.addGroup(f,S,0),f+=S})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(m,3)),this.setAttribute("uv",new Ve(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ls=class r extends oa{constructor(e=1,t=1,i=32,n=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,n,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tn=class r extends pt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let a=[],s=[];function o(d,p,_,g){let f=g+1,x=[];for(let y=0;y<=f;y++){x[y]=[];let E=d.clone().lerp(_,y/f),S=p.clone().lerp(_,y/f),M=f-y;for(let P=0;P<=M;P++)x[y][P]=P===0&&y===f?E:E.clone().lerp(S,P/M)}for(let y=0;y<f;y++)for(let E=0;E<2*(f-y)-1;E++){let S=Math.floor(E/2);E%2==0?(u(x[y][S+1]),u(x[y+1][S]),u(x[y][S])):(u(x[y][S+1]),u(x[y+1][S+1]),u(x[y+1][S]))}}function u(d){a.push(d.x,d.y,d.z)}function l(d,p){let _=3*d;p.x=e[_+0],p.y=e[_+1],p.z=e[_+2]}function c(d,p,_,g){g<0&&d.x===1&&(s[p]=d.x-1),_.x===0&&_.z===0&&(s[p]=g/2/Math.PI+.5)}function h(d){return Math.atan2(d.z,-d.x)}function m(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}(function(d){let p=new L,_=new L,g=new L;for(let f=0;f<t.length;f+=3)l(t[f+0],p),l(t[f+1],_),l(t[f+2],g),o(p,_,g,d)})(n),(function(d){let p=new L;for(let _=0;_<a.length;_+=3)p.x=a[_+0],p.y=a[_+1],p.z=a[_+2],p.normalize().multiplyScalar(d),a[_+0]=p.x,a[_+1]=p.y,a[_+2]=p.z})(i),(function(){let d=new L;for(let p=0;p<a.length;p+=3){d.x=a[p+0],d.y=a[p+1],d.z=a[p+2];let _=h(d)/2/Math.PI+.5,g=m(d)/Math.PI+.5;s.push(_,1-g)}(function(){let p=new L,_=new L,g=new L,f=new L,x=new ve,y=new ve,E=new ve;for(let S=0,M=0;S<a.length;S+=9,M+=6){p.set(a[S+0],a[S+1],a[S+2]),_.set(a[S+3],a[S+4],a[S+5]),g.set(a[S+6],a[S+7],a[S+8]),x.set(s[M+0],s[M+1]),y.set(s[M+2],s[M+3]),E.set(s[M+4],s[M+5]),f.copy(p).add(_).add(g).divideScalar(3);let P=h(f);c(x,M+0,p,P),c(y,M+2,_,P),c(E,M+4,g,P)}})(),(function(){for(let p=0;p<s.length;p+=6){let _=s[p+0],g=s[p+2],f=s[p+4],x=Math.max(_,g,f),y=Math.min(_,g,f);x>.9&&y<.1&&(_<.2&&(s[p+0]+=1),g<.2&&(s[p+2]+=1),f<.2&&(s[p+4]+=1))}})()})(),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(a.slice(),3)),this.setAttribute("uv",new Ve(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},Ns=class r extends tn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ds=new L,ps=new L,ul=new L,ms=new fi,Ds=class extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),a=Math.cos(Qn*t),s=e.getIndex(),o=e.getAttribute("position"),u=s?s.count:o.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),m=new Map,d=[];for(let p=0;p<u;p+=3){s?(l[0]=s.getX(p),l[1]=s.getX(p+1),l[2]=s.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:_,b:g,c:f}=ms;if(_.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),f.fromBufferAttribute(o,l[2]),ms.getNormal(ul),h[0]=`${Math.round(_.x*n)},${Math.round(_.y*n)},${Math.round(_.z*n)}`,h[1]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,h[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let x=0;x<3;x++){let y=(x+1)%3,E=h[x],S=h[y],M=ms[c[x]],P=ms[c[y]],C=`${E}_${S}`,O=`${S}_${E}`,U=m.get(O);U?(ul.dot(U.normal)<=a&&(d.push(M.x,M.y,M.z),d.push(P.x,P.y,P.z)),m.set(O,null)):m.has(C)||m.set(C,{index0:l[x],index1:l[y],normal:ul.clone()})}}for(let p of m.values())if(p){let{index0:_,index1:g}=p;ds.fromBufferAttribute(o,_),ps.fromBufferAttribute(o,g),d.push(ds.x,ds.y,ds.z),d.push(ps.x,ps.y,ps.z)}this.setAttribute("position",new Ve(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Wt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(n),t.push(a),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,a=i.length,s;s=t||e*i[a-1];let o,u=0,l=a-1;for(;u<=l;)if(n=Math.floor(u+(l-u)/2),o=i[n]-s,o<0)u=n+1;else{if(!(o>0)){l=n;break}l=n-1}if(n=l,i[n]===s)return n/(a-1);let c=i[n];return(n+(s-c)/(i[n+1]-c))/(a-1)}getTangent(e,t){let n=e-1e-4,a=e+1e-4;n<0&&(n=0),a>1&&(a=1);let s=this.getPoint(n),o=this.getPoint(a),u=t||(s.isVector2?new ve:new L);return u.copy(o).sub(s).normalize(),u}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,n=[],a=[],s=[],o=new L,u=new je;for(let d=0;d<=e;d++){let p=d/e;n[d]=this.getTangentAt(p,new L)}a[0]=new L,s[0]=new L;let l=Number.MAX_VALUE,c=Math.abs(n[0].x),h=Math.abs(n[0].y),m=Math.abs(n[0].z);c<=l&&(l=c,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),m<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),a[0].crossVectors(n[0],o),s[0].crossVectors(n[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),s[d]=s[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Je(n[d-1].dot(n[d]),-1,1));a[d].applyMatrix4(u.makeRotationAxis(o,p))}s[d].crossVectors(n[d],a[d])}if(t===!0){let d=Math.acos(Je(a[0].dot(a[e]),-1,1));d/=e,n[0].dot(o.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(u.makeRotationAxis(n[p],d*p)),s[p].crossVectors(n[p],a[p])}return{tangents:n,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends Wt{constructor(e=0,t=0,i=1,n=1,a=0,s=2*Math.PI,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=u}getPoint(e,t=new ve){let i=t,n=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=n;for(;a>n;)a-=n;a<Number.EPSILON&&(a=s?0:n),this.aClockwise!==!0||s||(a===n?a=-n:a-=n);let o=this.aStartAngle+e*a,u=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=u-this.aX,d=l-this.aY;u=m*c-d*h+this.aX,l=m*h+d*c+this.aY}return i.set(u,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Us=class extends or{constructor(e,t,i,n,a,s){super(e,t,i,i,n,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function lu(){let r=0,e=0,t=0,i=0;function n(a,s,o,u){r=a,e=o,t=-3*a+3*s-2*o-u,i=2*a-2*s+o+u}return{initCatmullRom:function(a,s,o,u,l){n(s,o,l*(o-a),l*(u-s))},initNonuniformCatmullRom:function(a,s,o,u,l,c,h){let m=(s-a)/l-(o-a)/(l+c)+(o-s)/c,d=(o-s)/c-(u-s)/(c+h)+(u-o)/h;m*=c,d*=c,n(s,o,m,d)},calc:function(a){let s=a*a;return r+e*a+t*s+i*(s*a)}}}var Ph=new L,Ih=new L,hl=new lu,dl=new lu,pl=new lu,Os=class extends Wt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new L){let i=t,n=this.points,a=n.length,s=(a-(this.closed?0:1))*e,o,u,l=Math.floor(s),c=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:c===0&&l===a-1&&(l=a-2,c=1),this.closed||l>0?o=n[(l-1)%a]:(Ih.subVectors(n[0],n[1]).add(n[0]),o=Ih);let h=n[l%a],m=n[(l+1)%a];if(this.closed||l+2<a?u=n[(l+2)%a]:(Ph.subVectors(n[a-1],n[a-2]).add(n[a-1]),u=Ph),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(m),d),g=Math.pow(m.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),hl.initNonuniformCatmullRom(o.x,h.x,m.x,u.x,p,_,g),dl.initNonuniformCatmullRom(o.y,h.y,m.y,u.y,p,_,g),pl.initNonuniformCatmullRom(o.z,h.z,m.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(o.x,h.x,m.x,u.x,this.tension),dl.initCatmullRom(o.y,h.y,m.y,u.y,this.tension),pl.initCatmullRom(o.z,h.z,m.z,u.z,this.tension));return i.set(hl.calc(c),dl.calc(c),pl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lh(r,e,t,i,n){let a=.5*(i-e),s=.5*(n-t),o=r*r;return(2*t-2*i+a+s)*(r*o)+(-3*t+3*i-2*a-s)*o+a*r+t}function Wm(r,e){let t=1-r;return t*t*e}function jm(r,e){return 2*(1-r)*r*e}function Xm(r,e){return r*r*e}function Yr(r,e,t,i){return Wm(r,e)+jm(r,t)+Xm(r,i)}function qm(r,e){let t=1-r;return t*t*t*e}function Ym(r,e){let t=1-r;return 3*t*t*r*e}function $m(r,e){return 3*(1-r)*r*r*e}function Km(r,e){return r*r*r*e}function $r(r,e,t,i,n){return qm(r,e)+Ym(r,t)+$m(r,i)+Km(r,n)}var la=class extends Wt{constructor(e=new ve,t=new ve,i=new ve,n=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ve){let i=t,n=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set($r(e,n.x,a.x,s.x,o.x),$r(e,n.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fs=class extends Wt{constructor(e=new L,t=new L,i=new L,n=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new L){let i=t,n=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set($r(e,n.x,a.x,s.x,o.x),$r(e,n.y,a.y,s.y,o.y),$r(e,n.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends Wt{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zs=class extends Wt{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Wt{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,n=this.v0,a=this.v1,s=this.v2;return i.set(Yr(e,n.x,a.x,s.x),Yr(e,n.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Wt{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,n=this.v0,a=this.v1,s=this.v2;return i.set(Yr(e,n.x,a.x,s.x),Yr(e,n.y,a.y,s.y),Yr(e,n.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Wt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,n=this.points,a=(n.length-1)*e,s=Math.floor(a),o=a-s,u=n[s===0?s:s-1],l=n[s],c=n[s>n.length-2?n.length-1:s+1],h=n[s>n.length-3?n.length-1:s+2];return i.set(Lh(o,u.x,l.x,c.x,h.x),Lh(o,u.y,l.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ve().fromArray(n))}return this}},Bs=Object.freeze({__proto__:null,ArcCurve:Us,CatmullRomCurve3:Os,CubicBezierCurve:la,CubicBezierCurve3:Fs,EllipseCurve:or,LineCurve:ca,LineCurve3:zs,QuadraticBezierCurve:ua,QuadraticBezierCurve3:ha,SplineCurve:da}),ks=class extends Wt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bs[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),a=0;for(;a<n.length;){if(n[a]>=i){let s=n[a]-i,o=this.curves[a],u=o.getLength(),l=u===0?0:1-s/u;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,a=this.curves;n<a.length;n++){let s=a[n],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,u=s.getPoints(o);for(let l=0;l<u.length;l++){let c=u[l];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Bs[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},pa=class extends ks{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ca(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let a=new ua(this.currentPoint.clone(),new ve(e,t),new ve(i,n));return this.curves.push(a),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,a,s){let o=new la(this.currentPoint.clone(),new ve(e,t),new ve(i,n),new ve(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new da(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,a,s){let o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+o,t+u,i,n,a,s),this}absarc(e,t,i,n,a,s){return this.absellipse(e,t,i,i,n,a,s),this}ellipse(e,t,i,n,a,s,o,u){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,i,n,a,s,o,u),this}absellipse(e,t,i,n,a,s,o,u){let l=new or(e,t,i,n,a,s,o,u);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ma=class extends pa{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new pa().fromJSON(n))}return this}};function Jm(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,a=Vd(r,0,n,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,u,l;if(i&&(a=nf(r,e,a,t)),r.length>80*t){o=r[0],u=r[1];let c=o,h=u;for(let m=t;m<n;m+=t){let d=r[m],p=r[m+1];d<o&&(o=d),p<u&&(u=p),d>c&&(c=d),p>h&&(h=p)}l=Math.max(c-o,h-u),l=l!==0?32767/l:0}return fa(a,s,t,o,u,l,0),s}function Vd(r,e,t,i,n){let a;if(n===mf(r,e,t,i)>0)for(let s=e;s<t;s+=i)a=Nh(s/i|0,r[s],r[s+1],a);else for(let s=t-i;s>=e;s-=i)a=Nh(s/i|0,r[s],r[s+1],a);return a&&lr(a,a.next)&&(_a(a),a=a.next),a}function En(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!lr(i,i.next)&&gt(i.prev,i,i.next)!==0)i=i.next;else{if(_a(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function fa(r,e,t,i,n,a,s){if(!r)return;!s&&a&&lf(r,i,n,a);let o=r;for(;r.prev!==r.next;){let u=r.prev,l=r.next;if(a?Qm(r,i,n,a):Zm(r))e.push(u.i,r.i,l.i),_a(r),r=l.next,o=l.next;else if((r=l)===o){s?s===1?fa(r=ef(En(r),e),e,t,i,n,a,2):s===2&&tf(r,e,t,i,n,a):fa(En(r),e,t,i,n,a,1);break}}}function Zm(r){let e=r.prev,t=r,i=r.next;if(gt(e,t,i)>=0)return!1;let n=e.x,a=t.x,s=i.x,o=e.y,u=t.y,l=i.y,c=Math.min(n,a,s),h=Math.min(o,u,l),m=Math.max(n,a,s),d=Math.max(o,u,l),p=i.next;for(;p!==e;){if(p.x>=c&&p.x<=m&&p.y>=h&&p.y<=d&&jr(n,o,a,u,s,l,p.x,p.y)&&gt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qm(r,e,t,i){let n=r.prev,a=r,s=r.next;if(gt(n,a,s)>=0)return!1;let o=n.x,u=a.x,l=s.x,c=n.y,h=a.y,m=s.y,d=Math.min(o,u,l),p=Math.min(c,h,m),_=Math.max(o,u,l),g=Math.max(c,h,m),f=Al(d,p,e,t,i),x=Al(_,g,e,t,i),y=r.prevZ,E=r.nextZ;for(;y&&y.z>=f&&E&&E.z<=x;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=g&&y!==n&&y!==s&&jr(o,c,u,h,l,m,y.x,y.y)&&gt(y.prev,y,y.next)>=0||(y=y.prevZ,E.x>=d&&E.x<=_&&E.y>=p&&E.y<=g&&E!==n&&E!==s&&jr(o,c,u,h,l,m,E.x,E.y)&&gt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;y&&y.z>=f;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=g&&y!==n&&y!==s&&jr(o,c,u,h,l,m,y.x,y.y)&&gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;E&&E.z<=x;){if(E.x>=d&&E.x<=_&&E.y>=p&&E.y<=g&&E!==n&&E!==s&&jr(o,c,u,h,l,m,E.x,E.y)&&gt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function ef(r,e){let t=r;do{let i=t.prev,n=t.next.next;!lr(i,n)&&Wd(i,t,t.next,n)&&ga(i,n)&&ga(n,i)&&(e.push(i.i,t.i,n.i),_a(t),_a(t.next),t=r=n),t=t.next}while(t!==r);return En(t)}function tf(r,e,t,i,n,a){let s=r;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&hf(s,o)){let u=jd(s,o);return s=En(s,s.next),u=En(u,u.next),fa(s,e,t,i,n,a,0),void fa(u,e,t,i,n,a,0)}o=o.next}s=s.next}while(s!==r)}function nf(r,e,t,i){let n=[];for(let a=0,s=e.length;a<s;a++){let o=Vd(r,e[a]*i,a<s-1?e[a+1]*i:r.length,i,!1);o===o.next&&(o.steiner=!0),n.push(uf(o))}n.sort(rf);for(let a=0;a<n.length;a++)t=af(n[a],t);return t}function rf(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function af(r,e){let t=sf(r,e);if(!t)return e;let i=jd(t,r);return En(i,i.next),En(t,t.next)}function sf(r,e){let t=e,i=r.x,n=r.y,a,s=-1/0;if(lr(r,t))return t;do{if(lr(r,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let h=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,u=a.x,l=a.y,c=1/0;t=a;do{if(i>=t.x&&t.x>=u&&i!==t.x&&Hd(n<l?i:s,n,u,l,n<l?s:i,n,t.x,t.y)){let h=Math.abs(n-t.y)/(i-t.x);ga(t,r)&&(h<c||h===c&&(t.x>a.x||t.x===a.x&&of(a,t)))&&(a=t,c=h)}t=t.next}while(t!==o);return a}function of(r,e){return gt(r.prev,r,e.prev)<0&&gt(e.next,r,r.next)<0}function lf(r,e,t,i){let n=r;do n.z===0&&(n.z=Al(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,cf(n)}function cf(r){let e,t=1;do{let i,n=r;r=null;let a=null;for(e=0;n;){e++;let s=n,o=0;for(let l=0;l<t&&(o++,s=s.nextZ,s);l++);let u=t;for(;o>0||u>0&&s;)o!==0&&(u===0||!s||n.z<=s.z)?(i=n,n=n.nextZ,o--):(i=s,s=s.nextZ,u--),a?a.nextZ=i:r=i,i.prevZ=a,a=i;n=s}a.nextZ=null,t*=2}while(e>1);return r}function Al(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function uf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Hd(r,e,t,i,n,a,s,o){return(n-s)*(e-o)>=(r-s)*(a-o)&&(r-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(n-s)*(i-o)}function jr(r,e,t,i,n,a,s,o){return!(r===s&&e===o)&&Hd(r,e,t,i,n,a,s,o)}function hf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!df(r,e)&&(ga(r,e)&&ga(e,r)&&pf(r,e)&&(gt(r.prev,r,e.prev)||gt(r,e.prev,e))||lr(r,e)&&gt(r.prev,r,r.next)>0&&gt(e.prev,e,e.next)>0)}function gt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function lr(r,e){return r.x===e.x&&r.y===e.y}function Wd(r,e,t,i){let n=gs(gt(r,e,t)),a=gs(gt(r,e,i)),s=gs(gt(t,i,r)),o=gs(gt(t,i,e));return n!==a&&s!==o||!(n!==0||!fs(r,t,e))||!(a!==0||!fs(r,i,e))||!(s!==0||!fs(t,r,i))||!(o!==0||!fs(t,e,i))}function fs(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function gs(r){return r>0?1:r<0?-1:0}function df(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Wd(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function ga(r,e){return gt(r.prev,r,r.next)<0?gt(r,e,r.next)>=0&&gt(r,r.prev,e)>=0:gt(r,e,r.prev)<0||gt(r,r.next,e)<0}function pf(r,e){let t=r,i=!1,n=(r.x+e.x)/2,a=(r.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&n<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function jd(r,e){let t=Cl(r.i,r.x,r.y),i=Cl(e.i,e.x,e.y),n=r.next,a=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Nh(r,e,t,i){let n=Cl(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function _a(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Cl(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mf(r,e,t,i){let n=0;for(let a=e,s=t-i;a<t;a+=i)n+=(r[s]-r[a])*(r[a+1]+r[s+1]),s=a;return n}var Rl=class{static triangulate(e,t,i=2){return Jm(e,t,i)}},gi=class r{static area(e){let t=e.length,i=0;for(let n=t-1,a=0;a<t;n=a++)i+=e[n].x*e[a].y-e[a].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],a=[];Dh(e),Uh(i,e);let s=e.length;t.forEach(Dh);for(let u=0;u<t.length;u++)n.push(s),s+=t[u].length,Uh(i,t[u]);let o=Rl.triangulate(i,n);for(let u=0;u<o.length;u+=3)a.push(o.slice(u,u+3));return a}};function Dh(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Uh(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Gs=class r extends pt{constructor(e=new ma([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],a=[];for(let o=0,u=e.length;o<u;o++)s(e[o]);function s(o){let u=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,m=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:ff,y,E,S,M,P,C=!1;if(f){y=f.getSpacedPoints(c),C=!0,m=!1;let ne=!!f.isCatmullRomCurve3&&f.closed;E=f.computeFrenetFrames(c,ne),S=new L,M=new L,P=new L}m||(g=0,d=0,p=0,_=0);let O=o.extractPoints(l),U=O.shape,X=O.holes;if(!gi.isClockWise(U)){U=U.reverse();for(let ne=0,_e=X.length;ne<_e;ne++){let A=X[ne];gi.isClockWise(A)&&(X[ne]=A.reverse())}}function B(ne){let _e=10000000000000001e-36,A=ne[0];for(let $=1;$<=ne.length;$++){let b=$%ne.length,v=ne[b],I=v.x-A.x,H=v.y-A.y,V=I*I+H*H,W=Math.max(Math.abs(v.x),Math.abs(v.y),Math.abs(A.x),Math.abs(A.y));V<=_e*W*W?(ne.splice(b,1),$--):A=v}}B(U),X.forEach(B);let q=X.length,te=U;for(let ne=0;ne<q;ne++){let _e=X[ne];U=U.concat(_e)}function he(ne,_e,A){return _e||We("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(_e,A)}let re=U.length;function G(ne,_e,A){let $,b,v,I=ne.x-_e.x,H=ne.y-_e.y,V=A.x-ne.x,W=A.y-ne.y,le=I*I+H*H,D=I*W-H*V;if(Math.abs(D)>Number.EPSILON){let ce=Math.sqrt(le),Se=Math.sqrt(V*V+W*W),Ce=_e.x-H/ce,ue=_e.y+I/ce,ke=((A.x-W/Se-Ce)*W-(A.y+V/Se-ue)*V)/(I*W-H*V);$=Ce+I*ke-ne.x,b=ue+H*ke-ne.y;let Ie=$*$+b*b;if(Ie<=2)return new ve($,b);v=Math.sqrt(Ie/2)}else{let ce=!1;I>Number.EPSILON?V>Number.EPSILON&&(ce=!0):I<-Number.EPSILON?V<-Number.EPSILON&&(ce=!0):Math.sign(H)===Math.sign(W)&&(ce=!0),ce?($=-H,b=I,v=Math.sqrt(le)):($=I,b=H,v=Math.sqrt(le/2))}return new ve($/v,b/v)}let Y=[];for(let ne=0,_e=te.length,A=_e-1,$=ne+1;ne<_e;ne++,A++,$++)A===_e&&(A=0),$===_e&&($=0),Y[ne]=G(te[ne],te[A],te[$]);let ie=[],w,me,F=Y.concat();for(let ne=0,_e=q;ne<_e;ne++){let A=X[ne];w=[];for(let $=0,b=A.length,v=b-1,I=$+1;$<b;$++,v++,I++)v===b&&(v=0),I===b&&(I=0),w[$]=G(A[$],A[v],A[I]);ie.push(w),F=F.concat(w)}if(g===0)me=gi.triangulateShape(te,X);else{let ne=[],_e=[];for(let A=0;A<g;A++){let $=A/g,b=d*Math.cos($*Math.PI/2),v=p*Math.sin($*Math.PI/2)+_;for(let I=0,H=te.length;I<H;I++){let V=he(te[I],Y[I],v);be(V.x,V.y,-b),$===0&&ne.push(V)}for(let I=0,H=q;I<H;I++){let V=X[I];w=ie[I];let W=[];for(let le=0,D=V.length;le<D;le++){let ce=he(V[le],w[le],v);be(ce.x,ce.y,-b),$===0&&W.push(ce)}$===0&&_e.push(W)}}me=gi.triangulateShape(ne,_e)}let Z=me.length,ee=p+_;for(let ne=0;ne<re;ne++){let _e=m?he(U[ne],F[ne],ee):U[ne];C?(M.copy(E.normals[0]).multiplyScalar(_e.x),S.copy(E.binormals[0]).multiplyScalar(_e.y),P.copy(y[0]).add(M).add(S),be(P.x,P.y,P.z)):be(_e.x,_e.y,0)}for(let ne=1;ne<=c;ne++)for(let _e=0;_e<re;_e++){let A=m?he(U[_e],F[_e],ee):U[_e];C?(M.copy(E.normals[ne]).multiplyScalar(A.x),S.copy(E.binormals[ne]).multiplyScalar(A.y),P.copy(y[ne]).add(M).add(S),be(P.x,P.y,P.z)):be(A.x,A.y,h/c*ne)}for(let ne=g-1;ne>=0;ne--){let _e=ne/g,A=d*Math.cos(_e*Math.PI/2),$=p*Math.sin(_e*Math.PI/2)+_;for(let b=0,v=te.length;b<v;b++){let I=he(te[b],Y[b],$);be(I.x,I.y,h+A)}for(let b=0,v=X.length;b<v;b++){let I=X[b];w=ie[b];for(let H=0,V=I.length;H<V;H++){let W=he(I[H],w[H],$);C?be(W.x,W.y+y[c-1].y,y[c-1].x+A):be(W.x,W.y,h+A)}}}function de(ne,_e){let A=ne.length;for(;--A>=0;){let $=A,b=A-1;b<0&&(b=ne.length-1);for(let v=0,I=c+2*g;v<I;v++){let H=re*v,V=re*(v+1);pe(_e+$+H,_e+b+H,_e+b+V,_e+$+V)}}}function be(ne,_e,A){u.push(ne),u.push(_e),u.push(A)}function ge(ne,_e,A){Me(ne),Me(_e),Me(A);let $=n.length/3,b=x.generateTopUV(i,n,$-3,$-2,$-1);Oe(b[0]),Oe(b[1]),Oe(b[2])}function pe(ne,_e,A,$){Me(ne),Me(_e),Me($),Me(_e),Me(A),Me($);let b=n.length/3,v=x.generateSideWallUV(i,n,b-6,b-3,b-2,b-1);Oe(v[0]),Oe(v[1]),Oe(v[3]),Oe(v[1]),Oe(v[2]),Oe(v[3])}function Me(ne){n.push(u[3*ne+0]),n.push(u[3*ne+1]),n.push(u[3*ne+2])}function Oe(ne){a.push(ne.x),a.push(ne.y)}(function(){let ne=n.length/3;if(m){let _e=0,A=re*_e;for(let $=0;$<Z;$++){let b=me[$];ge(b[2]+A,b[1]+A,b[0]+A)}_e=c+2*g,A=re*_e;for(let $=0;$<Z;$++){let b=me[$];ge(b[0]+A,b[1]+A,b[2]+A)}}else{for(let _e=0;_e<Z;_e++){let A=me[_e];ge(A[2],A[1],A[0])}for(let _e=0;_e<Z;_e++){let A=me[_e];ge(A[0]+re*c,A[1]+re*c,A[2]+re*c)}}i.addGroup(ne,n.length/3-ne,0)})(),(function(){let ne=n.length/3,_e=0;de(te,_e),_e+=te.length;for(let A=0,$=X.length;A<$;A++){let b=X[A];de(b,_e),_e+=b.length}i.addGroup(ne,n.length/3-ne,1)})()}this.setAttribute("position",new Ve(n,3)),this.setAttribute("uv",new Ve(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return gf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Bs[n.type]().fromJSON(n)),new r(i,e.options)}},ff={generateTopUV:function(r,e,t,i,n){let a=e[3*t],s=e[3*t+1],o=e[3*i],u=e[3*i+1],l=e[3*n],c=e[3*n+1];return[new ve(a,s),new ve(o,u),new ve(l,c)]},generateSideWallUV:function(r,e,t,i,n,a){let s=e[3*t],o=e[3*t+1],u=e[3*t+2],l=e[3*i],c=e[3*i+1],h=e[3*i+2],m=e[3*n],d=e[3*n+1],p=e[3*n+2],_=e[3*a],g=e[3*a+1],f=e[3*a+2];return Math.abs(o-c)<Math.abs(s-l)?[new ve(s,1-u),new ve(l,1-h),new ve(m,1-p),new ve(_,1-f)]:[new ve(o,1-u),new ve(c,1-h),new ve(d,1-p),new ve(g,1-f)]}};function gf(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let a=r[i];t.shapes.push(a.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vs=class r extends tn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Hs=class r extends pt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Je(n,0,2*Math.PI);let a=[],s=[],o=[],u=[],l=[],c=1/t,h=new L,m=new ve,d=new L,p=new L,_=new L,g=0,f=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,f=e[x+1].y-e[x].y,d.x=1*f,d.y=-g,d.z=0*f,_.copy(d),d.normalize(),u.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),u.push(_.x,_.y,_.z);break;default:g=e[x+1].x-e[x].x,f=e[x+1].y-e[x].y,d.x=1*f,d.y=-g,d.z=0*f,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),u.push(d.x,d.y,d.z),_.copy(p)}for(let x=0;x<=t;x++){let y=i+x*c*n,E=Math.sin(y),S=Math.cos(y);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*E,h.y=e[M].y,h.z=e[M].x*S,s.push(h.x,h.y,h.z),m.x=x/t,m.y=M/(e.length-1),o.push(m.x,m.y);let P=u[3*M+0]*E,C=u[3*M+1],O=u[3*M+0]*S;l.push(P,C,O)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let E=y+x*e.length,S=E,M=E+e.length,P=E+e.length+1,C=E+1;a.push(S,M,C),a.push(P,C,M)}this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(o,2)),this.setAttribute("normal",new Ve(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Ws=class r extends tn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},cr=class r extends pt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let a=e/2,s=t/2,o=Math.floor(i),u=Math.floor(n),l=o+1,c=u+1,h=e/o,m=t/u,d=[],p=[],_=[],g=[];for(let f=0;f<c;f++){let x=f*m-s;for(let y=0;y<l;y++){let E=y*h-a;p.push(E,-x,0),_.push(0,0,1),g.push(y/o),g.push(1-f/u)}}for(let f=0;f<u;f++)for(let x=0;x<o;x++){let y=x+l*f,E=x+l*(f+1),S=x+1+l*(f+1),M=x+1+l*f;d.push(y,E,M),d.push(E,S,M)}this.setIndex(d),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},js=class r extends pt{constructor(e=.5,t=1,i=32,n=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],u=[],l=[],c=[],h=e,m=(t-e)/(n=Math.max(1,n)),d=new L,p=new ve;for(let _=0;_<=n;_++){for(let g=0;g<=i;g++){let f=a+g/i*s;d.x=h*Math.cos(f),d.y=h*Math.sin(f),u.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,c.push(p.x,p.y)}h+=m}for(let _=0;_<n;_++){let g=_*(i+1);for(let f=0;f<i;f++){let x=f+g,y=x,E=x+i+1,S=x+i+2,M=x+1;o.push(y,E,M),o.push(E,S,M)}}this.setIndex(o),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Xs=class r extends pt{constructor(e=new ma([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],a=[],s=[],o=0,u=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(o,u,c),o+=u,u=0;function l(c){let h=n.length/3,m=c.extractPoints(t),d=m.shape,p=m.holes;gi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,f=p.length;g<f;g++){let x=p[g];gi.isClockWise(x)===!0&&(p[g]=x.reverse())}let _=gi.triangulateShape(d,p);for(let g=0,f=p.length;g<f;g++){let x=p[g];d=d.concat(x)}for(let g=0,f=d.length;g<f;g++){let x=d[g];n.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let g=0,f=_.length;g<f;g++){let x=_[g],y=x[0]+h,E=x[1]+h,S=x[2]+h;i.push(y,E,S),u+=3}}this.setIndex(i),this.setAttribute("position",new Ve(n,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return _f(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,a=e.shapes.length;n<a;n++){let s=t[e.shapes[n]];i.push(s)}return new r(i,e.curveSegments)}};function _f(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,i=r.length;t<i;t++){let n=r[t];e.shapes.push(n.uuid)}else e.shapes.push(r.uuid);return e}var qs=class r extends pt{constructor(e=1,t=32,i=16,n=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let u=Math.min(s+o,Math.PI),l=0,c=[],h=new L,m=new L,d=[],p=[],_=[],g=[];for(let f=0;f<=i;f++){let x=[],y=f/i,E=s+y*o,S=e*Math.cos(E),M=Math.sqrt(e*e-S*S),P=0;f===0&&s===0?P=.5/t:f===i&&u===Math.PI&&(P=-.5/t);for(let C=0;C<=t;C++){let O=C/t,U=n+O*a;h.x=-M*Math.cos(U),h.y=S,h.z=M*Math.sin(U),p.push(h.x,h.y,h.z),m.copy(h).normalize(),_.push(m.x,m.y,m.z),g.push(O+P,1-y),x.push(l++)}c.push(x)}for(let f=0;f<i;f++)for(let x=0;x<t;x++){let y=c[f][x+1],E=c[f][x],S=c[f+1][x],M=c[f+1][x+1];(f!==0||s>0)&&d.push(y,E,M),(f!==i-1||u<Math.PI)&&d.push(E,S,M)}this.setIndex(d),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ys=class r extends tn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},$s=class r extends pt{constructor(e=1,t=.4,i=12,n=48,a=2*Math.PI,s=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:a,thetaStart:s,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let u=[],l=[],c=[],h=[],m=new L,d=new L,p=new L;for(let _=0;_<=i;_++){let g=s+_/i*o;for(let f=0;f<=n;f++){let x=f/n*a;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),m.x=e*Math.cos(x),m.y=e*Math.sin(x),p.subVectors(d,m).normalize(),c.push(p.x,p.y,p.z),h.push(f/n),h.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=n;g++){let f=(n+1)*_+g-1,x=(n+1)*(_-1)+g-1,y=(n+1)*(_-1)+g,E=(n+1)*_+g;u.push(f,x,E),u.push(x,y,E)}this.setIndex(u),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Ks=class r extends pt{constructor(e=1,t=.4,i=64,n=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:a,q:s},i=Math.floor(i),n=Math.floor(n);let o=[],u=[],l=[],c=[],h=new L,m=new L,d=new L,p=new L,_=new L,g=new L,f=new L;for(let y=0;y<=i;++y){let E=y/i*a*Math.PI*2;x(E,a,s,e,d),x(E+.01,a,s,e,p),g.subVectors(p,d),f.addVectors(p,d),_.crossVectors(g,f),f.crossVectors(_,g),_.normalize(),f.normalize();for(let S=0;S<=n;++S){let M=S/n*Math.PI*2,P=-t*Math.cos(M),C=t*Math.sin(M);h.x=d.x+(P*f.x+C*_.x),h.y=d.y+(P*f.y+C*_.y),h.z=d.z+(P*f.z+C*_.z),u.push(h.x,h.y,h.z),m.subVectors(h,d).normalize(),l.push(m.x,m.y,m.z),c.push(y/i),c.push(S/n)}}for(let y=1;y<=i;y++)for(let E=1;E<=n;E++){let S=(n+1)*(y-1)+(E-1),M=(n+1)*y+(E-1),P=(n+1)*y+E,C=(n+1)*(y-1)+E;o.push(S,M,C),o.push(M,P,C)}function x(y,E,S,M,P){let C=Math.cos(y),O=Math.sin(y),U=S/E*y,X=Math.cos(U);P.x=M*(2+X)*.5*C,P.y=M*(2+X)*O*.5,P.z=M*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Js=class r extends pt{constructor(e=new ha(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,n=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new L,u=new L,l=new ve,c=new L,h=[],m=[],d=[],p=[];function _(g){c=e.getPointAt(g/t,c);let f=s.normals[g],x=s.binormals[g];for(let y=0;y<=n;y++){let E=y/n*Math.PI*2,S=Math.sin(E),M=-Math.cos(E);u.x=M*f.x+S*x.x,u.y=M*f.y+S*x.y,u.z=M*f.z+S*x.z,u.normalize(),m.push(u.x,u.y,u.z),o.x=c.x+i*u.x,o.y=c.y+i*u.y,o.z=c.z+i*u.z,h.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)_(g);_(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let f=0;f<=n;f++)l.x=g/t,l.y=f/n,d.push(l.x,l.y)})(),(function(){for(let g=1;g<=t;g++)for(let f=1;f<=n;f++){let x=(n+1)*(g-1)+(f-1),y=(n+1)*g+(f-1),E=(n+1)*g+f,S=(n+1)*(g-1)+f;p.push(x,y,S),p.push(y,E,S)}})()})(),this.setIndex(p),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(m,3)),this.setAttribute("uv",new Ve(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Bs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Zs=class extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new L,a=new L;if(e.index!==null){let s=e.attributes.position,o=e.index,u=e.groups;u.length===0&&(u=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,c=u.length;l<c;++l){let h=u[l],m=h.start;for(let d=m,p=m+h.count;d<p;d+=3)for(let _=0;_<3;_++){let g=o.getX(d+_),f=o.getX(d+(_+1)%3);n.fromBufferAttribute(s,g),a.fromBufferAttribute(s,f),Oh(n,a,i)===!0&&(t.push(n.x,n.y,n.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,u=s.count/3;o<u;o++)for(let l=0;l<3;l++){let c=3*o+l,h=3*o+(l+1)%3;n.fromBufferAttribute(s,c),a.fromBufferAttribute(s,h),Oh(n,a,i)===!0&&(t.push(n.x,n.y,n.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ve(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Oh(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var lx=Object.freeze({__proto__:null,BoxGeometry:Tn,CapsuleGeometry:Ps,CircleGeometry:Is,ConeGeometry:Ls,CylinderGeometry:oa,DodecahedronGeometry:Ns,EdgesGeometry:Ds,ExtrudeGeometry:Gs,IcosahedronGeometry:Vs,LatheGeometry:Hs,OctahedronGeometry:Ws,PlaneGeometry:cr,PolyhedronGeometry:tn,RingGeometry:js,ShapeGeometry:Xs,SphereGeometry:qs,TetrahedronGeometry:Ys,TorusGeometry:$s,TorusKnotGeometry:Ks,TubeGeometry:Js,WireframeGeometry:Zs});function In(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(Fh(n))n.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Fh(n[0])){let a=[];for(let s=0,o=n.length;s<o;s++)a[s]=n[s].clone();e[t][i]=a}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Lt(r){let e={};for(let t=0;t<r.length;t++){let i=In(r[t]);for(let n in i)e[n]=i[n]}return e}function Fh(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function vf(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function cu(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Xd={clone:In,merge:Lt},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vi=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=In(e.uniforms),this.uniformsGroups=vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(n.value);break;case"v2":this.uniforms[i].value=new ve().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new lt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(n.value);break;case"m4":this.uniforms[i].value=new je().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qs=class extends vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},eo=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pl=class extends eo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Mn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Mn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var to=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},io=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qi(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function Xr(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function bf(r){let e=r.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort(function(i,n){return r[i]-r[n]}),t}function zh(r,e,t){let i=r.length,n=new r.constructor(i);for(let a=0,s=0;s!==i;++a){let o=t[a]*e;for(let u=0;u!==e;++u)n[s++]=r[o+u]}return n}function Mf(r,e,t,i){let n=1,a=r[0];for(;a!==void 0&&a[i]===void 0;)a=r[n++];if(a===void 0)return;let s=a[i];if(s!==void 0)if(Array.isArray(s))do s=a[i],s!==void 0&&(e.push(a.time),t.push(...s)),a=r[n++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[i],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=r[n++];while(a!==void 0);else do s=a[i],s!==void 0&&(e.push(a.time),t.push(s)),a=r[n++];while(a!==void 0)}var nn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],a=t[i-1];i:{e:{let s;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=n,n=t[++i],e<n)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let u=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===u)break;if(n=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(n=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,n)}return this.interpolate_(i,a,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,a=e*n;for(let s=0;s!==n;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},no=class extends nn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,i){let n=this.parameterPositions,a=e-2,s=e+1,o=n[a],u=n[s];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,o=2*t-i;break;case 2402:a=n.length-2,o=t+n[a]-n[a+1];break;default:a=e,o=i}if(u===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,u=2*i-t;break;case 2402:s=1,u=i+n[1]-n[0];break;default:s=e-1,u=t}let l=.5*(i-t),c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(u-i),this._offsetPrev=a*c,this._offsetNext=s*c}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,u=e*o,l=u-o,c=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,d=this._weightNext,p=(i-t)/(n-t),_=p*p,g=_*p,f=-m*g+2*m*_-m*p,x=(1+m)*g+(-1.5-2*m)*_+(-.5+m)*p+1,y=(-1-d)*g+(1.5+d)*_+.5*p,E=d*g-d*_;for(let S=0;S!==o;++S)a[S]=f*s[c+S]+x*s[l+S]+y*s[u+S]+E*s[h+S];return a}},ro=class extends nn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,u=e*o,l=u-o,c=(i-t)/(n-t),h=1-c;for(let m=0;m!==o;++m)a[m]=s[l+m]*h+s[u+m]*c;return a}},ao=class extends nn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},so=class extends nn{interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,u=e*o,l=u-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(i-t)/(n-t),_=1-p;for(let g=0;g!==o;++g)a[g]=s[l+g]*_+s[u+g]*p;return a}let m=2*o,d=e-1;for(let p=0;p!==o;++p){let _=s[l+p],g=s[u+p],f=d*m+2*p,x=h[f],y=h[f+1],E=e*m+2*p,S=c[E],M=c[E+1],P=Tf(i,t,x,S,n);a[p]=qd(P,_,y,M,g)}return a}};function qd(r,e,t,i,n){let a=1-r;return a*a*a*e+3*a*a*r*t+3*a*r*r*i+r*r*r*n}function Sf(r,e,t,i,n){let a=1-r;return 3*a*a*(t-e)+6*a*r*(i-t)+3*r*r*(n-i)}function Tf(r,e,t,i,n){let a=(r-e)/(n-e);for(let s=0;s<8;s++){let o=qd(a,e,t,i,n)-r;if(Math.abs(o)<1e-10)break;let u=Sf(a,e,t,i,n);if(Math.abs(u)<1e-10)break;a=Math.max(0,Math.min(1,a-o/u))}return a}var Ut=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qi(t,this.TimeBufferType),this.values=Qi(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Qi(e.times,Array),values:Qi(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Xr(e.settings)&&(i.settings={inTangents:Qi(e.settings.inTangents,Array),outTangents:Qi(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new so(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return Be("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Xr(this.settings)&&(Bh(this.settings.inTangents,e),Bh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Xr(this.settings)&&(kh(this.settings.inTangents,e),kh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,a=0,s=n-1;for(;a!==n&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==n){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,a=i.length;a===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let u=i[o];if(typeof u=="number"&&isNaN(u)){We("KeyframeTrack: Time is not a valid number.",this,o,u),e=!1;break}if(s!==null&&s>u){We("KeyframeTrack: Out of order keys.",this,o,u,s),e=!1;break}s=u}if(n!==void 0&&am(n))for(let o=0,u=n.length;o!==u;++o){let l=n[o];if(isNaN(l)){We("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===2302,a=e.length-1,s=1;for(let o=1;o<a;++o){let u=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(n)u=!0;else{let c=o*i,h=c-i,m=c+i;for(let d=0;d!==i;++d){let p=t[c+d];if(p!==t[h+d]||p!==t[m+d]){u=!0;break}}}if(u){if(o!==s){e[s]=e[o];let c=o*i,h=s*i;for(let m=0;m!==i;++m)t[h+m]=t[c+m]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,u=s*i,l=0;l!==i;++l)t[u+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,Xr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Bh(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function kh(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}Ut.prototype.ValueTypeName="",Ut.prototype.TimeBufferType=Float32Array,Ut.prototype.ValueBufferType=Float32Array,Ut.prototype.DefaultInterpolation=2301;var Ui=class extends Ut{constructor(e,t,i){super(e,t,i)}};Ui.prototype.ValueTypeName="bool",Ui.prototype.ValueBufferType=Array,Ui.prototype.DefaultInterpolation=2300,Ui.prototype.InterpolantFactoryMethodLinear=void 0,Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Ut{constructor(e,t,i,n){super(e,t,i,n)}};va.prototype.ValueTypeName="color";var ur=class extends Ut{constructor(e,t,i,n){super(e,t,i,n)}};ur.prototype.ValueTypeName="number";var oo=class extends nn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,u=(i-t)/(n-t),l=e*o;for(let c=l+o;l!==c;l+=4)Kt.slerpFlat(a,0,s,l-o,s,l,u);return a}},hr=class extends Ut{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}};hr.prototype.ValueTypeName="quaternion",hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Ut{constructor(e,t,i){super(e,t,i)}};Oi.prototype.ValueTypeName="string",Oi.prototype.ValueBufferType=Array,Oi.prototype.DefaultInterpolation=2300,Oi.prototype.InterpolantFactoryMethodLinear=void 0,Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends Ut{constructor(e,t,i,n){super(e,t,i,n)}};ya.prototype.ValueTypeName="vector";var Il=class{constructor(e="",t=-1,i=[],n=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let s=0,o=i.length;s!==o;++s)t.push(wf(i[s]).scale(n));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=i.length;a!==s;++a)t.push(Ut.toJSON(i[a]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let a=t.length,s=[];for(let o=0;o<a;o++){let u=[],l=[];u.push((o+a-1)%a,o,(o+1)%a),l.push(0,1,0);let c=bf(u);u=zh(u,1,c),l=zh(l,1,c),n||u[0]!==0||(u.push(a),l.push(l[0])),s.push(new ur(".morphTargetInfluences["+t[o].name+"]",u,l).scale(1/i))}return new this(e,-1,s)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,u=e.length;o<u;o++){let l=e[o],c=l.name.match(a);if(c&&c.length>1){let h=c[1],m=n[h];m||(n[h]=m=[]),m.push(l)}}let s=[];for(let o in n)s.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return s}resetDuration(){let e=0;for(let t=0,i=this.tracks.length;t!==i;++t){let n=this.tracks[t];e=Math.max(e,n.times[n.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ef(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ur;case"vector":case"vector2":case"vector3":case"vector4":return ya;case"color":return va;case"quaternion":return hr;case"bool":case"boolean":return Ui;case"string":return Oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function wf(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ef(r.type);if(r.times===void 0){let i=[],n=[];Mf(r.keys,i,n,"value"),r.times=i,r.values=n}let t;return t=e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation),Xr(r.settings)&&(t.settings={inTangents:Qi(r.settings.inTangents,Float32Array),outTangents:Qi(r.settings.outTangents,Float32Array)}),t}var _i={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Gh(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Gh(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Gh(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var lo=class{constructor(e,t,i){let n=this,a,s=!1,o=0,u=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){u++,s===!1&&n.onStart!==void 0&&n.onStart(c,o,u),s=!0},this.itemEnd=function(c){o++,n.onProgress!==void 0&&n.onProgress(c,o,u),o===u&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,m=l.length;h<m;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yd=new lo,rn=class{constructor(e){this.manager=e!==void 0?e:Yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,a){i.load(e,n,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di={},Ll=class extends Error{constructor(e,t){super(e),this.response=t}},Nl=class extends rn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=_i.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(Di[e]!==void 0)return void Di[e].push({onLoad:t,onProgress:i,onError:n});Di[e]=[],Di[e].push({onLoad:t,onProgress:i,onError:n});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,u=this.responseType;fetch(s).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=Di[e],h=l.body.getReader(),m=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=m?parseInt(m):0,p=d!==0,_=0,g=new ReadableStream({start(f){(function x(){h.read().then(({done:y,value:E})=>{if(y)f.close();else{_+=E.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let M=0,P=c.length;M<P;M++){let C=c[M];C.onProgress&&C.onProgress(S)}f.enqueue(E),x()}},y=>{f.error(y)})})()}});return new Response(g)}throw new Ll(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(u){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return l.json();default:if(o==="")return l.text();{let c=/charset="?([^;"\s]*)"?/i.exec(o),h=c&&c[1]?c[1].toLowerCase():void 0,m=new TextDecoder(h);return l.arrayBuffer().then(d=>m.decode(d))}}}).then(l=>{_i.add(`file:${e}`,l);let c=Di[e];delete Di[e];for(let h=0,m=c.length;h<m;h++){let d=c[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let c=Di[e];if(c===void 0)throw this.manager.itemError(e),l;delete Di[e];for(let h=0,m=c.length;h<m;h++){let d=c[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zn=new WeakMap,co=class extends rn{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=_i.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let h=Zn.get(s);h===void 0&&(h=[],Zn.set(s,h)),h.push({onLoad:t,onError:n})}return s}let o=tr("img");function u(){c(),t&&t(this);let h=Zn.get(this)||[];for(let m=0;m<h.length;m++){let d=h[m];d.onLoad&&d.onLoad(this)}Zn.delete(this),a.manager.itemEnd(e)}function l(h){c(),n&&n(h),_i.remove(`image:${e}`);let m=Zn.get(this)||[];for(let d=0;d<m.length;d++){let p=m[d];p.onError&&p.onError(h)}Zn.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function c(){o.removeEventListener("load",u,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",u,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_i.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Dl=class extends rn{constructor(e){super(e)}load(e,t,i,n){let a=new It,s=new co(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,n),a}},wn=class extends yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ul=class extends wn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ml=new je,Vh=new L,Hh=new L,dr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vh),Hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ml,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=n?n.z/a.x:1,o=n?n.w/a.y:1,u=n?n.x/a.x:0,l=n?n.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+u,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+u,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_s=new L,vs=new Kt,mi=new L,pr=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_s,vs,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_s,vs,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(_s,vs,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_s,vs,mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zi=new L,Wh=new ve,jh=new ve,Dt=class extends pr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Sn*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Qn*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Sn*Math.atan(Math.tan(.5*Qn*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Wh,jh),t.subVectors(jh,Wh)}setViewOffset(e,t,i,n,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Qn*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let u=s.fullWidth,l=s.fullHeight;a+=s.offsetX*n/u,t-=s.offsetY*i/l,n*=s.width/u,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ol=class extends dr{constructor(){super(new Dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=2*Sn*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;i===t.fov&&n===t.aspect&&a===t.far||(t.fov=i,t.aspect=n,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Fl=class extends wn{constructor(e,t,i=0,n=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=i,this.angle=n,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Ol}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},zl=class extends dr{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0}},Bl=class extends wn{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new zl}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xa=class extends pr{constructor(e=-1,t=1,i=1,n=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,a=i-e,s=i+e,o=n+t,u=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=c*this.view.offsetY,u=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kl=class extends dr{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gl=class extends wn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new kl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vl=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var fl=new WeakMap,Hl=class extends rn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=_i.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(l=>{fl.has(s)===!0?(n&&n(fl.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(l),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let u=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(l){return _i.add(`image-bitmap:${e}`,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){n&&n(l),fl.set(u,l),_i.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});_i.add(`image-bitmap:${e}`,u),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var cx=new je,ux=new je,hx=new je;var mr=class extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Dt(-90,1,e,t);n.layers=this.layers,this.add(n);let a=new Dt(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new Dt(-90,1,e,t);s.layers=this.layers,this.add(s);let o=new Dt(-90,1,e,t);o.layers=this.layers,this.add(o);let u=new Dt(-90,1,e,t);u.layers=this.layers,this.add(u);let l=new Dt(-90,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,a,s,o,u]=t;for(let l of t)this.remove(l);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,u,l,c]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(i,0,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(i,4,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,m,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},uo=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dx=new L,px=new Kt,mx=new L,fx=new L,gx=new L;var _x=new L,vx=new Kt,yx=new L,xx=new L;var Af=new RegExp("[\\[\\]\\.:\\/]","g"),uu="[^\\[\\]\\.:\\/]",Cf="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",Rf=/((?:WC+[\/:])*)/.source.replace("WC",uu),Pf=/(WCOD+)?/.source.replace("WCOD",Cf),If=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),Lf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),Nf=new RegExp("^"+Rf+Pf+If+Lf+"$"),Df=["material","materials","bones","map"],Wl=class{constructor(e,t,i){let n=i||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=i.length;n!==a;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},dt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Af,"")}static parseTrackName(e){let t=Nf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=i.nodeName.substring(n+1);Df.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let u=i(o.children);if(u)return u}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,a=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Be("PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void We("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void We("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void We("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[n];if(s===void 0)return void We("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+n+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}u=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(u=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=Wl,dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray],dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bx=new Float32Array(1);var Xh=new je,jl=class{constructor(e,t,i=0,n=1/0){this.ray=new en(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xh),this}intersectObject(e,t=!0,i=[]){return Xl(e,this,i,t),i.sort(qh),i}intersectObjects(e,t=!0,i=[]){for(let n=0,a=e.length;n<a;n++)Xl(e[n],this,i,t);return i.sort(qh),i}};function qh(r,e){return r.distance-e.distance}function Xl(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let a=r.children;for(let s=0,o=a.length;s<o;s++)Xl(a[s],e,t,!0)}}var ql=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var gu=class gu{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=n,this}};gu.prototype.isMatrix2=!0;var Yl=gu,Mx=new ve;var Sx=new L,Tx=new L,Ex=new L,wx=new L,Ax=new L,Cx=new L,Rx=new L;var Px=new L;var Ix=new L,Lx=new je,Nx=new je;var Dx=new L,Ux=new Xe,Ox=new Xe;var Fx=new L,zx=new L,Bx=new L;var kx=new L,Gx=new pr;var Vx=new Vt;var Hx=new L;var $l=class extends oi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function hu(r,e,t,i){let n=Uf(i);switch(t){case 1021:return r*e;case 1028:case 1029:return r*e/n.components*n.byteLength;case 1030:case 1031:return r*e*2/n.components*n.byteLength;case 1022:return r*e*3/n.components*n.byteLength;case 1023:case 1033:return r*e*4/n.components*n.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uf(r){switch(r){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gp(){let r=null,e=!1,t=null,i=null;function n(a,s){i=r.requestAnimationFrame(n),t(a,s)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function Ff(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(a,s){let o=a.array,u=a.usage,l=o.byteLength,c=r.createBuffer(),h;if(r.bindBuffer(s,c),r.bufferData(s,o,u),a.onUploadCallback(),o instanceof Float32Array)h=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)h=r.HALF_FLOAT;else if(o instanceof Uint16Array)h=a.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)h=r.SHORT;else if(o instanceof Uint32Array)h=r.UNSIGNED_INT;else if(o instanceof Int32Array)h=r.INT;else if(o instanceof Int8Array)h=r.BYTE;else if(o instanceof Uint8Array)h=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);h=r.UNSIGNED_BYTE}return{buffer:c,type:h,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:l}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let u=s.array,l=s.updateRanges;if(r.bindBuffer(o,a),l.length===0)r.bufferSubData(o,0,u);else{l.sort((h,m)=>h.start-m.start);let c=0;for(let h=1;h<l.length;h++){let m=l[c],d=l[h];d.start<=m.start+m.count+1?m.count=Math.max(m.count,d.start+d.count-m.start):(++c,l[c]=d)}l.length=c+1;for(let h=0,m=l.length;h<m;h++){let d=l[h];r.bufferSubData(o,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}s.clearUpdateRanges()}s.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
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
#endif`,jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xf=`#ifdef USE_BATCHING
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
#endif`,qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,lg=`vec3 transformedNormal = objectNormal;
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
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,Eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dg=`PhysicalMaterial material;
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
#endif`,Ug=`uniform sampler2D dfgLUT;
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
}`,Og=`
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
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
#endif`,e_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s_=`#ifdef USE_NORMALMAP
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
#endif`,o_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,__=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M_=`float getShadowMask() {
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
}`,S_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,E_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w_=`#ifdef USE_SKINNING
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
#endif`,A_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z_=`uniform sampler2D t2D;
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k_=`uniform float backgroundBlurriness;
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`#include <common>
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
}`,W_=`#if DEPTH_PACKING == 3200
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
}`,j_=`#define DISTANCE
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
}`,X_=`#define DISTANCE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`uniform float scale;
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
}`,K_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,Z_=`uniform vec3 diffuse;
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
}`,Q_=`#define LAMBERT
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
}`,e0=`#define LAMBERT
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
}`,t0=`#define MATCAP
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
}`,i0=`#define MATCAP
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
}`,n0=`#define NORMAL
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
}`,r0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,s0=`#define PHONG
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
}`,o0=`#define STANDARD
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
}`,l0=`#define STANDARD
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
}`,c0=`#define TOON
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
}`,u0=`#define TOON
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
}`,h0=`uniform float size;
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
}`,d0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 color;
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
}`,f0=`uniform float rotation;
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
}`,g0=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:zf,alphahash_pars_fragment:Bf,alphamap_fragment:kf,alphamap_pars_fragment:Gf,alphatest_fragment:Vf,alphatest_pars_fragment:Hf,aomap_fragment:Wf,aomap_pars_fragment:jf,batching_pars_vertex:Xf,batching_vertex:qf,begin_vertex:Yf,beginnormal_vertex:$f,bsdfs:Kf,iridescence_fragment:Jf,bumpmap_pars_fragment:Zf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:tg,clipping_planes_vertex:ig,color_fragment:ng,color_pars_fragment:rg,color_pars_vertex:ag,color_vertex:sg,common:og,defaultnormal_vertex:lg,displacementmap_pars_vertex:cg,displacementmap_vertex:ug,emissivemap_fragment:hg,emissivemap_pars_fragment:dg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:fg,envmap_common_pars_fragment:gg,envmap_pars_fragment:_g,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Rg,envmap_vertex:yg,fog_vertex:xg,fog_pars_vertex:bg,fog_fragment:Mg,fog_pars_fragment:Sg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Eg,lights_lambert_fragment:wg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Cg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Ig,lights_phong_fragment:Lg,lights_phong_pars_fragment:Ng,lights_physical_fragment:Dg,lights_physical_pars_fragment:Ug,lights_fragment_begin:Og,lights_fragment_maps:Fg,lights_fragment_end:zg,lightprobes_pars_fragment:Bg,logdepthbuf_fragment:kg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Hg,map_fragment:Wg,map_pars_fragment:jg,map_particle_fragment:Xg,map_particle_pars_fragment:qg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:$g,morphinstance_vertex:Kg,morphcolor_vertex:Jg,morphnormal_vertex:Zg,morphtarget_pars_vertex:Qg,morphtarget_vertex:e_,normal_fragment_begin:t_,normal_fragment_maps:i_,normal_pars_fragment:n_,normal_pars_vertex:r_,normal_vertex:a_,normalmap_pars_fragment:s_,clearcoat_normal_fragment_begin:o_,clearcoat_normal_fragment_maps:l_,clearcoat_pars_fragment:c_,iridescence_pars_fragment:u_,opaque_fragment:h_,packing:d_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:f_,dithering_pars_fragment:g_,roughnessmap_fragment:__,roughnessmap_pars_fragment:v_,shadowmap_pars_fragment:y_,shadowmap_pars_vertex:x_,shadowmap_vertex:b_,shadowmask_pars_fragment:M_,skinbase_vertex:S_,skinning_pars_vertex:T_,skinning_vertex:E_,skinnormal_vertex:w_,specularmap_fragment:A_,specularmap_pars_fragment:C_,tonemapping_fragment:R_,tonemapping_pars_fragment:P_,transmission_fragment:I_,transmission_pars_fragment:L_,uv_pars_fragment:N_,uv_pars_vertex:D_,uv_vertex:U_,worldpos_vertex:O_,background_vert:F_,background_frag:z_,backgroundCube_vert:B_,backgroundCube_frag:k_,cube_vert:G_,cube_frag:V_,depth_vert:H_,depth_frag:W_,distance_vert:j_,distance_frag:X_,equirect_vert:q_,equirect_frag:Y_,linedashed_vert:$_,linedashed_frag:K_,meshbasic_vert:J_,meshbasic_frag:Z_,meshlambert_vert:Q_,meshlambert_frag:e0,meshmatcap_vert:t0,meshmatcap_frag:i0,meshnormal_vert:n0,meshnormal_frag:r0,meshphong_vert:a0,meshphong_frag:s0,meshphysical_vert:o0,meshphysical_frag:l0,meshtoon_vert:c0,meshtoon_frag:u0,points_vert:h0,points_frag:d0,shadow_vert:p0,shadow_frag:m0,sprite_vert:f0,sprite_frag:g0},Pe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Si={basic:{uniforms:Lt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Lt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Lt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Lt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Lt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Lt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Lt([Pe.points,Pe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Lt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Lt([Pe.common,Pe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Lt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Lt([Pe.sprite,Pe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:Lt([Pe.common,Pe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:Lt([Pe.lights,Pe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Si.physical={uniforms:Lt([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var wo={r:0,b:0,g:0},_0=new je,_p=new qe;function v0(r,e,t,i,n,a){let s=new Xe(0),o,u,l=n===!0?0:1,c=null,h=0,m=null;function d(_){let g=_.isScene===!0?_.background:null;if(g&&g.isTexture){let f=_.backgroundBlurriness>0;g=e.get(g,f)}return g}function p(_,g){_.getRGB(wo,cu(r)),t.buffers.color.setClear(wo.r,wo.g,wo.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(_,g=1){s.set(_),l=g,p(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(s,l)},render:function(_){let g=!1,f=d(_);f===null?p(s,l):f&&f.isColor&&(p(f,1),g=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(r.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(_,g){let f=d(g);f&&f.isCubeTexture?(u===void 0&&(u=new Ot(new Tn(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:In(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(x,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=f,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(g.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(_p),u.material.toneMapped=nt.getTransfer(f.colorSpace)!==ct,c===f&&h===f.version&&m===r.toneMapping||(u.material.needsUpdate=!0,c=f,h=f.version,m=r.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new Ot(new cr(2,2),new vi({name:"BackgroundMaterial",uniforms:In(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=nt.getTransfer(f.colorSpace)!==ct,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),c===f&&h===f.version&&m===r.toneMapping||(o.material.needsUpdate=!0,c=f,h=f.version,m=r.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function y0(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=l(null),a=n,s=!1;function o(f){return r.bindVertexArray(f)}function u(f){return r.deleteVertexArray(f)}function l(f){let x=[],y=[],E=[];for(let S=0;S<t;S++)x[S]=0,y[S]=0,E[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,attributeDivisors:E,object:f,attributes:{},index:null}}function c(){let f=a.newAttributes;for(let x=0,y=f.length;x<y;x++)f[x]=0}function h(f){m(f,0)}function m(f,x){let y=a.newAttributes,E=a.enabledAttributes,S=a.attributeDivisors;y[f]=1,E[f]===0&&(r.enableVertexAttribArray(f),E[f]=1),S[f]!==x&&(r.vertexAttribDivisor(f,x),S[f]=x)}function d(){let f=a.newAttributes,x=a.enabledAttributes;for(let y=0,E=x.length;y<E;y++)x[y]!==f[y]&&(r.disableVertexAttribArray(y),x[y]=0)}function p(f,x,y,E,S,M,P){P===!0?r.vertexAttribIPointer(f,x,y,S,M):r.vertexAttribPointer(f,x,y,E,S,M)}function _(){g(),s=!0,a!==n&&(a=n,o(a.object))}function g(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(f,x,y,E,S){let M=!1,P=(function(C,O,U,X){let B=X.wireframe===!0,q=i[O.id];q===void 0&&(q={},i[O.id]=q);let te=C.isInstancedMesh===!0?C.id:0,he=q[te];he===void 0&&(he={},q[te]=he);let re=he[U.id];re===void 0&&(re={},he[U.id]=re);let G=re[B];return G===void 0&&(G=l(r.createVertexArray()),re[B]=G),G})(f,E,y,x);a!==P&&(a=P,o(a.object)),M=(function(C,O,U,X){let B=a.attributes,q=O.attributes,te=0,he=U.getAttributes();for(let re in he)if(he[re].location>=0){let G=B[re],Y=q[re];if(Y===void 0&&(re==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),re==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),G===void 0||G.attribute!==Y||Y&&G.data!==Y.data)return!0;te++}return a.attributesNum!==te||a.index!==X})(f,E,y,S),M&&(function(C,O,U,X){let B={},q=O.attributes,te=0,he=U.getAttributes();for(let re in he)if(he[re].location>=0){let G=q[re];G===void 0&&(re==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),re==="instanceColor"&&C.instanceColor&&(G=C.instanceColor));let Y={};Y.attribute=G,G&&G.data&&(Y.data=G.data),B[re]=Y,te++}a.attributes=B,a.attributesNum=te,a.index=X})(f,E,y,S),S!==null&&e.update(S,r.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(C,O,U,X){c();let B=X.attributes,q=U.getAttributes(),te=O.defaultAttributeValues;for(let he in q){let re=q[he];if(re.location>=0){let G=B[he];if(G===void 0&&(he==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),he==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),G!==void 0){let Y=G.normalized,ie=G.itemSize,w=e.get(G);if(w===void 0)continue;let me=w.buffer,F=w.type,Z=w.bytesPerElement,ee=F===r.INT||F===r.UNSIGNED_INT||G.gpuType===mc;if(G.isInterleavedBufferAttribute){let de=G.data,be=de.isInterleavedBuffer===!0?de.stride:de.itemSize,ge=G.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let pe=0;pe<re.locationSize;pe++)m(re.location+pe,de.meshPerAttribute);C.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let pe=0;pe<re.locationSize;pe++)h(re.location+pe);r.bindBuffer(r.ARRAY_BUFFER,me);for(let pe=0;pe<re.locationSize;pe++)p(re.location+pe,ie/re.locationSize,F,Y,be*Z,(ge+ie/re.locationSize*pe)*Z,ee)}else{if(G.isInstancedBufferAttribute){for(let de=0;de<re.locationSize;de++)m(re.location+de,G.meshPerAttribute);C.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let de=0;de<re.locationSize;de++)h(re.location+de);r.bindBuffer(r.ARRAY_BUFFER,me);for(let de=0;de<re.locationSize;de++)p(re.location+de,ie/re.locationSize,F,Y,ie*Z,ie/re.locationSize*de*Z,ee)}}else if(te!==void 0){let Y=te[he];if(Y!==void 0)switch(Y.length){case 2:r.vertexAttrib2fv(re.location,Y);break;case 3:r.vertexAttrib3fv(re.location,Y);break;case 4:r.vertexAttrib4fv(re.location,Y);break;default:r.vertexAttrib1fv(re.location,Y)}}}}d()})(f,x,y,E),S!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:_,resetDefaultState:g,dispose:function(){_();for(let f in i){let x=i[f];for(let y in x){let E=x[y];for(let S in E){let M=E[S];for(let P in M)u(M[P].object),delete M[P];delete E[S]}}delete i[f]}},releaseStatesOfGeometry:function(f){if(i[f.id]===void 0)return;let x=i[f.id];for(let y in x){let E=x[y];for(let S in E){let M=E[S];for(let P in M)u(M[P].object),delete M[P];delete E[S]}}delete i[f.id]},releaseStatesOfObject:function(f){for(let x in i){let y=i[x],E=f.isInstancedMesh===!0?f.id:0,S=y[E];if(S!==void 0){for(let M in S){let P=S[M];for(let C in P)u(P[C].object),delete P[C];delete S[M]}delete y[E],Object.keys(y).length===0&&delete i[x]}}},releaseStatesOfProgram:function(f){for(let x in i){let y=i[x];for(let E in y){let S=y[E];if(S[f.id]===void 0)continue;let M=S[f.id];for(let P in M)u(M[P].object),delete M[P];delete S[f.id]}}},initAttributes:c,enableAttribute:h,disableUnusedAttributes:d}}function x0(r,e,t){let i;this.setMode=function(n){i=n},this.render=function(n,a){r.drawArrays(i,n,a),t.update(a,i,1)},this.renderInstances=function(n,a,s){s!==0&&(r.drawArraysInstanced(i,n,a,s),t.update(a,i,s))},this.renderMultiDraw=function(n,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,n,0,a,0,s);let o=0;for(let u=0;u<s;u++)o+=a[u];t.update(o,i,1)}}function b0(r,e,t,i){let n;function a(c){if(c==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";c="mediump"}return c==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(Be("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=t.logarithmicDepthBuffer===!0&&u===!1;return t.reversedDepthBuffer===!0&&u===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let c=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:a,textureFormatReadable:function(c){return c===Vi||i.convert(c)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(c){let h=c===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(c!==ci&&c!==Gi&&!h&&i.convert(c)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:l,reversedDepthBuffer:u,maxTextures:r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:r.getParameter(r.MAX_SAMPLES),samples:r.getParameter(r.SAMPLES)}}function M0(r){let e=this,t=null,i=0,n=!1,a=!1,s=new si,o=new qe,u={value:null,needsUpdate:!1};function l(c,h,m,d){let p=c!==null?c.length:0,_=null;if(p!==0){if(_=u.value,d!==!0||_===null){let g=m+4*p,f=h.matrixWorldInverse;o.getNormalMatrix(f),(_===null||_.length<g)&&(_=new Float32Array(g));for(let x=0,y=m;x!==p;++x,y+=4)s.copy(c[x]).applyMatrix4(f,o),s.normal.toArray(_,y),_[y+3]=s.constant}u.value=_,u.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,_}this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(c,h){let m=c.length!==0||h||i!==0||n;return n=h,i=c.length,m},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(c,h){t=l(c,h,0)},this.setState=function(c,h,m){let d=c.clippingPlanes,p=c.clipIntersection,_=c.clipShadows,g=r.get(c);if(!n||d===null||d.length===0||a&&!_)a?l(null):(function(){u.value!==t&&(u.value=t,u.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let f=a?0:i,x=4*f,y=g.clippingState||null;u.value=y,y=l(d,h,x,m);for(let E=0;E!==x;++E)y[E]=t[E];g.clippingState=y,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=f}}}_p.set(-1,0,0,0,1,0,0,0,1);var Ca=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new ra(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Tn(5,5,5),a=new vi({name:"CubemapFromEquirect",uniforms:In(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ft,blending:An});a.uniforms.tEquirect.value=t;let s=new Ot(n,a),o=t.minFilter;return t.minFilter===sn&&(t.minFilter=Jt),new mr(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(a)}};var S0=new L,T0=new Xe,Co=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mr(1,10,null),this._boxMesh=new Ot(new Tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,a={}){let{size:s=256,position:o=S0}=a,u=this._renderer;this._setSize(s);let l=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let h=u.autoClear,m=u.autoClearColor,d=u.autoClearDepth,p=u.autoClearStencil,_=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,_===null&&(e.background=u.getClearColor(T0));let g=new mr(i,n,c);return g.position.copy(o),g.update(u,e),u.autoClear=h,u.autoClearColor=m,u.autoClearDepth=d,u.autoClearStencil=p,e.background=_,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,au(e))}_fromTexture(e,t){e.mapping===Sa||e.mapping===vr?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=$d(e,!1,!1),i=Math.log2(e)-3;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$d(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,a=this._cubeCamera;n.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Sa||e.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=E0(),this._integrationMaterial=w0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=i;s++){let o=r.lodToRoughness(s,i);if(s>i-3)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let u=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=u,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=A0());let i=this._blurMaterial,n=i.uniforms,a=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=a.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(a,0,i)}};function $d(r,e,t){return new Ca(r,{minFilter:sn,generateMipmaps:e,type:bi,colorSpace:To,depthBuffer:t})}function Ra(r,e,t){return new vi({name:r,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Ft,blending:An,depthTest:!1,depthWrite:!1})}function E0(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function w0(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function A0(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Kd(){return Ra("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jd(){return Ra("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function C0(r){let e=new WeakMap,t=new WeakMap,i=null;function n(o,u){return u===mo?o.mapping=Sa:u===fo&&(o.mapping=vr),o}function a(o){let u=o.target;u.removeEventListener("dispose",a);let l=e.get(u);l!==void 0&&(e.delete(u),l.dispose())}function s(o){let u=o.target;u.removeEventListener("dispose",s);let l=t.get(u);l!==void 0&&(t.delete(u),l.dispose())}return{get:function(o,u=!1){return o==null?null:u?(function(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let c=l.mapping,h=c===mo||c===fo,m=c===Sa||c===vr;if(h||m){let d=t.get(l),p=d!==void 0?d.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==p)return i===null&&(i=new Co(r)),d=h?i.fromEquirectangular(l,d):i.fromCubemap(l,d),d.texture.pmremVersion=l.pmremVersion,t.set(l,d),d.texture;if(d!==void 0)return d.texture;{let _=l.image;return h&&_&&_.height>0||m&&_&&(function(g){let f=0,x=6;for(let y=0;y<x;y++)g[y]!==void 0&&f++;return f===x})(_)?(i===null&&(i=new Co(r)),d=h?i.fromEquirectangular(l):i.fromCubemap(l),d.texture.pmremVersion=l.pmremVersion,t.set(l,d),l.addEventListener("dispose",s),d.texture):null}}}return l})(o):(function(l){if(l&&l.isTexture){let c=l.mapping;if(c===mo||c===fo){if(e.has(l))return n(e.get(l).texture,l.mapping);{let h=l.image;if(h&&h.height>0){let m=new Ca(h.height);return m.fromEquirectangularTexture(r,l),e.set(l,m),l.addEventListener("dispose",a),n(m.texture,l.mapping)}return null}}}return l})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}}}function R0(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Mn("WebGLRenderer: "+i+" extension not supported."),n}}}function P0(r,e,t,i){let n={},a=new WeakMap,s=new FinalizationRegistry(c=>delete n[c]);function o(c){u(c.target)}function u(c){c.index!==null&&e.remove(c.index);for(let m in c.attributes)e.remove(c.attributes[m]);c.removeEventListener("dispose",o),delete n[c.id],s.unregister(c);let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function l(c){let h=c.index,m=c.attributes.position,d=0;if(m===void 0)return;let p=h!==null?h.array.length:m.array.length/3-1,_=new(m.count>=65535?Qr:Zr)(6*Math.ceil(p/3),1),g=_.array;if(h!==null){let x=h.array;d=h.version;for(let y=0,E=0;y<p;y+=3){let S=x[y+0],M=x[y+1],P=x[y+2];g[E++]=S,g[E++]=M,g[E++]=M,g[E++]=P,g[E++]=P,g[E++]=S}}else{d=m.version;for(let x=0,y=0;x<p;x+=3){let E=x+0,S=x+1,M=x+2;g[y++]=E,g[y++]=S,g[y++]=S,g[y++]=M,g[y++]=M,g[y++]=E}}_.version=d;let f=a.get(c);f&&e.remove(f),a.set(c,_)}return{get:function(c,h){return n[h.id]!==void 0||(h.addEventListener("dispose",o),n[h.id]=new WeakRef(h),s.register(h,h.id,h),t.memory.geometries++),h},update:function(c){let h=c.attributes;for(let m in h)e.update(h[m],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let h=a.get(c);if(h){let m=c.index;m!==null&&h.version<m.version&&l(c)}else l(c);return a.get(c)},dispose:function(){for(let c in n){let h=n[c].deref();h!==void 0&&u(h)}}}}function I0(r,e,t){let i,n,a;this.setMode=function(s){i=s},this.setIndex=function(s){n=s.type,a=s.bytesPerElement},this.render=function(s,o){r.drawElements(i,o,n,s*a),t.update(o,i,1)},this.renderInstances=function(s,o,u){u!==0&&(r.drawElementsInstanced(i,o,n,s*a,u),t.update(o,i,u))},this.renderMultiDraw=function(s,o,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,o,0,n,s,0,u);let l=0;for(let c=0;c<u;c++)l+=o[c];t.update(l,i,1)}}function L0(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:We("WebGLInfo: Unknown draw mode:",i)}}}}function N0(r,e,t){let i=new WeakMap,n=new lt;return{update:function(a,s,o){let u=a.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,c=l!==void 0?l.length:0,h=i.get(s);if(h===void 0||h.count!==c){h!==void 0&&h.texture.dispose();let m=s.morphAttributes.position!==void 0,d=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,_=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],f=s.morphAttributes.color||[],x=0;m===!0&&(x=1),d===!0&&(x=2),p===!0&&(x=3);let y=s.attributes.position.count*x,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*E*4*c),M=new Jr(S,y,E,c);M.type=Gi,M.needsUpdate=!0;let P=4*x;for(let C=0;C<c;C++){let O=_[C],U=g[C],X=f[C],B=y*E*4*C;for(let q=0;q<O.count;q++){let te=q*P;m===!0&&(n.fromBufferAttribute(O,q),S[B+te+0]=n.x,S[B+te+1]=n.y,S[B+te+2]=n.z,S[B+te+3]=0),d===!0&&(n.fromBufferAttribute(U,q),S[B+te+4]=n.x,S[B+te+5]=n.y,S[B+te+6]=n.z,S[B+te+7]=0),p===!0&&(n.fromBufferAttribute(X,q),S[B+te+8]=n.x,S[B+te+9]=n.y,S[B+te+10]=n.z,S[B+te+11]=X.itemSize===4?n.w:1)}}h={count:c,texture:M,size:new ve(y,E)},i.set(s,h),s.addEventListener("dispose",function C(){M.dispose(),i.delete(s),s.removeEventListener("dispose",C)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let m=0;for(let p=0;p<u.length;p++)m+=u[p];let d=s.morphTargetsRelative?1:1-m;o.getUniforms().setValue(r,"morphTargetBaseInfluence",d),o.getUniforms().setValue(r,"morphTargetInfluences",u)}o.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}}}function D0(r,e,t,i,n){let a=new WeakMap;function s(o){let u=o.target;u.removeEventListener("dispose",s),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:function(o){let u=n.render.frame,l=o.geometry,c=e.get(o,l);if(a.get(c)!==u&&(e.update(c),a.set(c,u)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),a.get(o)!==u&&(t.update(o.instanceMatrix,r.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,r.ARRAY_BUFFER),a.set(o,u))),o.isSkinnedMesh){let h=o.skeleton;a.get(h)!==u&&(h.update(),a.set(h,u))}return c},dispose:function(){a=new WeakMap}}}var U0={[oc]:"LINEAR_TONE_MAPPING",[lc]:"REINHARD_TONE_MAPPING",[cc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[hc]:"CUSTOM_TONE_MAPPING"};function O0(r,e,t,i,n,a){let s=new Gt(e,t,{type:r,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,u=null,l=null,c=new pt;c.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let h=new Qs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Ot(c,h),d=new xa(-1,1,1,-1,0,1),p,_=null,g=null,f=!1,x=null,y=[],E=!1;this.setSize=function(S,M){s.setSize(S,M),o!==null&&o.setSize(S,M),u!==null&&u.setSize(S,M);for(let P=0;P<y.length;P++){let C=y[P];C.setSize&&C.setSize(S,M)}},this.setEffects=function(S){y=S,E=y.length>0&&y[0].isRenderPass===!0;let M=s.width,P=s.height;y.length>0&&o===null&&(o=new Gt(M,P,{type:bi,depthBuffer:!1,stencilBuffer:!1}),u=new Gt(M,P,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&y.some(O=>O.needsDepthTexture===!0);C!==(s.depthTexture!==null)&&(C===!0&&l===null&&(l=new ki(M,P),a===!0&&(l.format=ln,l.type=Cn)),s.dispose(),s.depthTexture=C?l:null,s.resolveDepthBuffer=C,s.storeMultisampledDepthBuffer=C);for(let O=0;O<y.length;O++){let U=y[O];U.setSize&&U.setSize(M,P),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(S,M){if(f||S.toneMapping===xi&&y.length===0)return!1;if(x=M,M!==null){let P=M.width,C=M.height;s.width===P&&s.height===C||this.setSize(P,C)}return E===!1&&S.setRenderTarget(s),p=S.toneMapping,S.toneMapping=xi,!0},this.hasRenderPass=function(){return E},this.end=function(S,M){S.toneMapping=p,f=!0;let P=s,C=o;for(let O=0;O<y.length;O++){let U=y[O];U.enabled!==!1&&(U.render(S,C,P,M),U.needsSwap!==!1&&(P=C,C=C===o?u:o))}if(_!==S.outputColorSpace||g!==S.toneMapping){_=S.outputColorSpace,g=S.toneMapping,h.defines={},nt.getTransfer(_)===ct&&(h.defines.SRGB_TRANSFER="");let O=U0[g];O&&(h.defines[O]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(x),S.render(m,d),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),u!==null&&u.dispose(),c.dispose(),h.dispose()}}var vp=new It,yp=new ki(1,1),xp=new aa(1),bp=new Jr,Mp=new bs,Sp=new ra,Zd=[],Qd=[],ep=new Float32Array(16),tp=new Float32Array(9),ip=new Float32Array(4);function br(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,a=Zd[n];if(a===void 0&&(a=new Float32Array(n),Zd[n]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function Et(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function wt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Ro(r,e){let t=Qd[e];t===void 0&&(t=new Int32Array(e),Qd[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function F0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function z0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;r.uniform2fv(this.addr,e),wt(t,e)}}function B0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;r.uniform3fv(this.addr,e),wt(t,e)}}function k0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;r.uniform4fv(this.addr,e),wt(t,e)}}function G0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;ip.set(i),r.uniformMatrix2fv(this.addr,!1,ip),wt(t,i)}}function V0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;tp.set(i),r.uniformMatrix3fv(this.addr,!1,tp),wt(t,i)}}function H0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;ep.set(i),r.uniformMatrix4fv(this.addr,!1,ep),wt(t,i)}}function W0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function j0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;r.uniform2iv(this.addr,e),wt(t,e)}}function X0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;r.uniform3iv(this.addr,e),wt(t,e)}}function q0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;r.uniform4iv(this.addr,e),wt(t,e)}}function Y0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function $0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;r.uniform2uiv(this.addr,e),wt(t,e)}}function K0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;r.uniform3uiv(this.addr,e),wt(t,e)}}function J0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;r.uniform4uiv(this.addr,e),wt(t,e)}}function Po(r){return r.version===0&&(r.compareFunction=tu,r.needsUpdate=!0),r}function Z0(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),a;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),a=this.type===r.SAMPLER_2D_SHADOW?Po(yp):vp,t.setTexture2D(e||a,n)}function Q0(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Mp,n)}function ev(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),a;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),a=this.type===r.SAMPLER_CUBE_SHADOW?Po(xp):Sp,t.setTextureCube(e||a,n)}function tv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||bp,n)}function iv(r){switch(r){case 5126:return F0;case 35664:return z0;case 35665:return B0;case 35666:return k0;case 35674:return G0;case 35675:return V0;case 35676:return H0;case 5124:case 35670:return W0;case 35667:case 35671:return j0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return $0;case 36295:return K0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}function nv(r,e){r.uniform1fv(this.addr,e)}function rv(r,e){let t=br(e,this.size,2);r.uniform2fv(this.addr,t)}function av(r,e){let t=br(e,this.size,3);r.uniform3fv(this.addr,t)}function sv(r,e){let t=br(e,this.size,4);r.uniform4fv(this.addr,t)}function ov(r,e){let t=br(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function lv(r,e){let t=br(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function cv(r,e){let t=br(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function uv(r,e){r.uniform1iv(this.addr,e)}function hv(r,e){r.uniform2iv(this.addr,e)}function dv(r,e){r.uniform3iv(this.addr,e)}function pv(r,e){r.uniform4iv(this.addr,e)}function mv(r,e){r.uniform1uiv(this.addr,e)}function fv(r,e){r.uniform2uiv(this.addr,e)}function gv(r,e){r.uniform3uiv(this.addr,e)}function _v(r,e){r.uniform4uiv(this.addr,e)}function vv(r,e,t){let i=this.cache,n=e.length,a=Ro(t,n),s;Et(i,a)||(r.uniform1iv(this.addr,a),wt(i,a)),s=this.type===r.SAMPLER_2D_SHADOW?Po(yp):vp;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||s,a[o])}function yv(r,e,t){let i=this.cache,n=e.length,a=Ro(t,n);Et(i,a)||(r.uniform1iv(this.addr,a),wt(i,a));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||Mp,a[s])}function xv(r,e,t){let i=this.cache,n=e.length,a=Ro(t,n),s;Et(i,a)||(r.uniform1iv(this.addr,a),wt(i,a)),s=this.type===r.SAMPLER_CUBE_SHADOW?Po(xp):Sp;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||s,a[o])}function bv(r,e,t){let i=this.cache,n=e.length,a=Ro(t,n);Et(i,a)||(r.uniform1iv(this.addr,a),wt(i,a));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||bp,a[s])}function Mv(r){switch(r){case 5126:return nv;case 35664:return rv;case 35665:return av;case 35666:return sv;case 35674:return ov;case 35675:return lv;case 35676:return cv;case 5124:case 35670:return uv;case 35667:case 35671:return hv;case 35668:case 35672:return dv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return fv;case 36295:return gv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return bv}}var yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=iv(t.type)}},xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mv(t.type)}},bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let a=0,s=n.length;a!==s;++a){let o=n[a];o.setValue(e,t[o.id],i)}}},_u=/(\w+)(\])?(\[|\.)?/g;function np(r,e){r.seq.push(e),r.map[e.id]=e}function Sv(r,e,t){let i=r.name,n=i.length;for(_u.lastIndex=0;;){let a=_u.exec(i),s=_u.lastIndex,o=a[1],u=a[2]==="]",l=a[3];if(u&&(o|=0),l===void 0||l==="["&&s+2===n){np(t,l===void 0?new yu(o,r,e):new xu(o,r,e));break}{let c=t.map[o];c===void 0&&(c=new bu(o),np(t,c)),t=c}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s);Sv(o,e.getUniformLocation(t,o.name),this)}let n=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(s):a.push(s);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,i,n){let a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,s=t.length;a!==s;++a){let o=t[a],u=i[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,a=e.length;n!==a;++n){let s=e[n];s.id in t&&i.push(s)}return i}};function rp(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Tv=0;function Ev(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=n;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var ap=new qe;function wv(r){nt._getMatrix(ap,nt.workingColorSpace,r);let e=`mat3( ${ap.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(r)){case Zc:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function sp(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+Ev(r.getShaderSource(e),s)}return n}function Av(r,e){let t=wv(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cv={[oc]:"Linear",[lc]:"Reinhard",[cc]:"Cineon",[uc]:"ACESFilmic",[dc]:"AgX",[pc]:"Neutral",[hc]:"Custom"};function Rv(r,e){let t=Cv[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ao=new L;function Pv(){return nt.getLuminanceCoefficients(Ao),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ao.x.toFixed(4)}, ${Ao.y.toFixed(4)}, ${Ao.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function Lv(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Nv(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let a=r.getActiveAttrib(e,n),s=a.name,o=1;a.type===r.FLOAT_MAT2&&(o=2),a.type===r.FLOAT_MAT3&&(o=3),a.type===r.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:r.getAttribLocation(e,s),locationSize:o}}return t}function Aa(r){return r!==""}function op(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(r){return r.replace(Dv,Uv)}function Uv(r,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mu(t)}var Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cp(r){return r.replace(Ov,Fv)}function Fv(r,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function up(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}var zv={[ba]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function Bv(r){return zv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kv={[vr]:"ENVMAP_MODE_REFRACTION"};function Gv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":kv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vv={[_d]:"ENVMAP_BLENDING_MULTIPLY",[vd]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};function Hv(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Vv[r.combine]||"ENVMAP_BLENDING_NONE"}function Wv(r,e,t,i){let n=r.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,u=Bv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Gv(t),h=Hv(t),m=Iv(t),d=Lv(a),p=n.createProgram(),_,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Aa).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Aa).join(`
`),g.length>0&&(g+=`
`)):(_=[up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),g=[up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?et.tonemapping_pars_fragment:"",t.toneMapping!==xi?Rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Av("linearToOutputTexel",t.outputColorSpace),Pv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),s=Mu(s),s=op(s,t),s=lp(s,t),o=Mu(o),o=op(o,t),o=lp(o,t),s=cp(s),o=cp(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=f+_+s,y=f+g+o,E=rp(n,n.VERTEX_SHADER,x),S=rp(n,n.FRAGMENT_SHADER,y);function M(U){if(r.debug.checkShaderErrors){let X=n.getProgramInfoLog(p)||"",B=n.getShaderInfoLog(E)||"",q=n.getShaderInfoLog(S)||"",te=X.trim(),he=B.trim(),re=q.trim(),G=!0,Y=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,E,S);else{let ie=sp(n,E,"vertex"),w=sp(n,S,"fragment");We("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+te+`
`+ie+`
`+w)}else te!==""?Be("WebGLProgram: Program Info Log:",te):he!==""&&re!==""||(Y=!1);Y&&(U.diagnostics={runnable:G,programLog:te,vertexShader:{log:he,prefix:_},fragmentShader:{log:re,prefix:g}})}n.deleteShader(E),n.deleteShader(S),P=new xr(n,p),C=Nv(n,p)}let P,C;n.attachShader(p,E),n.attachShader(p,S),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p),this.getUniforms=function(){return P===void 0&&M(this),P},this.getAttributes=function(){return C===void 0&&M(this),C};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=n.getProgramParameter(p,37297)),O},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=S,this}var jv=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Tu(e),t.set(e,i)),i}},Tu=class{constructor(e){this.id=jv++,this.code=e,this.usedTimes=0}};function Xv(r){return r===Rn||r===Mo||r===So}function qv(r,e,t,i,n,a){let s=new rr,o=new Su,u=new Set,l=[],c=new Map,h=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return u.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,_,g,f,x,y){let E=f.fog,S=x.geometry,M=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?f.environment:null,P=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,C=e.get(p.envMap||M,P),O=m[p.type],U=i.precision;p.precision!==null&&(U=i.getMaxPrecision(p.precision),U!==p.precision&&Be("WebGLProgram.getParameters:",p.precision,"not supported, using",U,"instead."));let X=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,B=X!==void 0?X.length:0,q,te,he,re,G=0;if(S.morphAttributes.position!==void 0&&(G=1),S.morphAttributes.normal!==void 0&&(G=2),S.morphAttributes.color!==void 0&&(G=3),O){let mt=Si[O];q=mt.vertexShader,te=mt.fragmentShader}else{q=p.vertexShader,te=p.fragmentShader;let mt=o.getVertexShaderStage(p),_t=o.getFragmentShaderStage(p);o.update(p,mt,_t),he=mt.id,re=_t.id}let Y=r.getRenderTarget(),ie=r.state.buffers.depth.getReversed(),w=x.isInstancedMesh===!0,me=x.isBatchedMesh===!0,F=!!p.map,Z=!!p.matcap,ee=!!C,de=ee&&C.isPMREMTexture===!0,be=!!p.aoMap,ge=!!p.lightMap,pe=!!p.bumpMap&&p.wireframe===!1,Me=!!p.normalMap,Oe=!!p.displacementMap,ne=!!p.emissiveMap,_e=!!p.metalnessMap,A=!!p.roughnessMap,$=p.anisotropy>0,b=p.clearcoat>0,v=p.diffuseRoughness>0,I=p.dispersion>0,H=p.retroreflectivity>0,V=p.iridescence>0,W=p.sheen>0,le=p.transmission>0,D=$&&!!p.anisotropyMap,ce=b&&!!p.clearcoatMap,Se=b&&!!p.clearcoatNormalMap,Ce=b&&!!p.clearcoatRoughnessMap,ue=v&&!!p.diffuseRoughnessMap,ke=V&&!!p.iridescenceMap,Ie=V&&!!p.iridescenceThicknessMap,Le=W&&!!p.sheenColorMap,at=W&&!!p.sheenRoughnessMap,$e=!!p.specularMap,Ae=!!p.specularColorMap,Ue=!!p.specularIntensityMap,Ye=le&&!!p.transmissionMap,rt=le&&!!p.thicknessMap,ot=!!p.gradientMap,st=!!p.alphaMap,ut=p.alphaTest>0,Fe=!!p.alphaHash,Qe=!!p.extensions,Ke=xi;p.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(Ke=r.toneMapping));let xt=de?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,bt={shaderID:O,shaderType:p.type,shaderName:p.name,vertexShader:q,fragmentShader:te,defines:p.defines,customVertexShaderID:he,customFragmentShaderID:re,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:U,batching:me,batchingColor:me&&x._colorsTexture!==null,instancing:w,instancingColor:w&&x.instanceColor!==null,instancingMorph:w&&x.morphTexture!==null,outputColorSpace:Y===null?r.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:F,matcap:Z,envMap:ee,envMapMode:ee&&C.mapping,envMapPMREM:de,envMapMaxLod:de?xt.length-1:null,envMapSize:de?xt[0].width:null,aoMap:be,lightMap:ge,bumpMap:pe,normalMap:Me,displacementMap:Oe,emissiveMap:ne,normalMapObjectSpace:Me&&p.normalMapType===Pd,normalMapTangentSpace:Me&&p.normalMapType===Kc,packedNormalMap:Me&&p.normalMapType===Kc&&Xv(p.normalMap.format),metalnessMap:_e,roughnessMap:A,anisotropy:$,anisotropyMap:D,clearcoat:b,clearcoatMap:ce,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:v,diffuseRoughnessMap:ue,dispersion:I,retroreflection:H,iridescence:V,iridescenceMap:ke,iridescenceThicknessMap:Ie,sheen:W,sheenColorMap:Le,sheenRoughnessMap:at,specularMap:$e,specularColorMap:Ae,specularIntensityMap:Ue,transmission:le,transmissionMap:Ye,thicknessMap:rt,gradientMap:ot,opaque:p.transparent===!1&&p.blending===Ma&&p.alphaToCoverage===!1,alphaMap:st,alphaTest:ut,alphaHash:Fe,combine:p.combine,mapUv:F&&d(p.map.channel),aoMapUv:be&&d(p.aoMap.channel),lightMapUv:ge&&d(p.lightMap.channel),bumpMapUv:pe&&d(p.bumpMap.channel),normalMapUv:Me&&d(p.normalMap.channel),displacementMapUv:Oe&&d(p.displacementMap.channel),emissiveMapUv:ne&&d(p.emissiveMap.channel),metalnessMapUv:_e&&d(p.metalnessMap.channel),roughnessMapUv:A&&d(p.roughnessMap.channel),anisotropyMapUv:D&&d(p.anisotropyMap.channel),clearcoatMapUv:ce&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:Se&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:ke&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:at&&d(p.sheenRoughnessMap.channel),specularMapUv:$e&&d(p.specularMap.channel),specularColorMapUv:Ae&&d(p.specularColorMap.channel),specularIntensityMapUv:Ue&&d(p.specularIntensityMap.channel),transmissionMapUv:Ye&&d(p.transmissionMap.channel),thicknessMapUv:rt&&d(p.thicknessMap.channel),alphaMapUv:st&&d(p.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(Me||$),vertexNormals:!!S.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!S.attributes.uv&&(F||st),fog:!!E,useFog:p.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||S.attributes.normal===void 0&&Me===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:x.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:G,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:y.filter(mt=>mt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ke,decodeVideoTexture:F&&p.map.isVideoTexture===!0&&nt.getTransfer(p.map.colorSpace)===ct,decodeVideoTextureEmissive:ne&&p.emissiveMap.isVideoTexture===!0&&nt.getTransfer(p.emissiveMap.colorSpace)===ct,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===yi,flipSided:p.side===Ft,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Qe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&p.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return bt.vertexUv1s=u.has(1),bt.vertexUv2s=u.has(2),bt.vertexUv3s=u.has(3),u.clear(),bt},getProgramCacheKey:function(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let g in p.defines)_.push(g),_.push(p.defines[g]);return p.isRawShaderMaterial===!1&&((function(g,f){g.push(f.precision),g.push(f.outputColorSpace),g.push(f.envMapMode),g.push(f.envMapPMREM),g.push(f.envMapMaxLod),g.push(f.envMapSize),g.push(f.mapUv),g.push(f.alphaMapUv),g.push(f.lightMapUv),g.push(f.aoMapUv),g.push(f.bumpMapUv),g.push(f.normalMapUv),g.push(f.displacementMapUv),g.push(f.emissiveMapUv),g.push(f.metalnessMapUv),g.push(f.roughnessMapUv),g.push(f.anisotropyMapUv),g.push(f.clearcoatMapUv),g.push(f.clearcoatNormalMapUv),g.push(f.clearcoatRoughnessMapUv),g.push(f.diffuseRoughnessMapUv),g.push(f.iridescenceMapUv),g.push(f.iridescenceThicknessMapUv),g.push(f.sheenColorMapUv),g.push(f.sheenRoughnessMapUv),g.push(f.specularMapUv),g.push(f.specularColorMapUv),g.push(f.specularIntensityMapUv),g.push(f.transmissionMapUv),g.push(f.thicknessMapUv),g.push(f.combine),g.push(f.fogExp2),g.push(f.sizeAttenuation),g.push(f.morphTargetsCount),g.push(f.numSunLights),g.push(f.numDirLights),g.push(f.numPointLights),g.push(f.numSpotLights),g.push(f.numSpotLightMaps),g.push(f.numHemiLights),g.push(f.numRectAreaLights),g.push(f.numSunLightShadows),g.push(f.numDirLightShadows),g.push(f.numPointLightShadows),g.push(f.numSpotLightShadows),g.push(f.numSpotLightShadowsWithMaps),g.push(f.numLightProbes),g.push(f.numLightProbeGrids),g.push(f.shadowMapType),g.push(f.toneMapping),g.push(f.numClippingPlanes),g.push(f.numClipIntersection),g.push(f.depthPacking)})(_,p),(function(g,f){s.disableAll(),f.instancing&&s.enable(0),f.instancingColor&&s.enable(1),f.instancingMorph&&s.enable(2),f.matcap&&s.enable(3),f.envMap&&s.enable(4),f.normalMapObjectSpace&&s.enable(5),f.normalMapTangentSpace&&s.enable(6),f.clearcoat&&s.enable(7),f.iridescence&&s.enable(8),f.alphaTest&&s.enable(9),f.vertexColors&&s.enable(10),f.vertexAlphas&&s.enable(11),f.vertexUv1s&&s.enable(12),f.vertexUv2s&&s.enable(13),f.vertexUv3s&&s.enable(14),f.vertexTangents&&s.enable(15),f.anisotropy&&s.enable(16),f.alphaHash&&s.enable(17),f.batching&&s.enable(18),f.dispersion&&s.enable(19),f.retroreflection&&s.enable(24),f.diffuseRoughness&&s.enable(25),f.batchingColor&&s.enable(20),f.gradientMap&&s.enable(21),f.packedNormalMap&&s.enable(22),f.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),f.fog&&s.enable(0),f.useFog&&s.enable(1),f.flatShading&&s.enable(2),f.logarithmicDepthBuffer&&s.enable(3),f.reversedDepthBuffer&&s.enable(4),f.skinning&&s.enable(5),f.morphTargets&&s.enable(6),f.morphNormals&&s.enable(7),f.morphColors&&s.enable(8),f.premultipliedAlpha&&s.enable(9),f.shadowMapEnabled&&s.enable(10),f.doubleSided&&s.enable(11),f.flipSided&&s.enable(12),f.useDepthPacking&&s.enable(13),f.dithering&&s.enable(14),f.transmission&&s.enable(15),f.sheen&&s.enable(16),f.opaque&&s.enable(17),f.pointsUvs&&s.enable(18),f.decodeVideoTexture&&s.enable(19),f.decodeVideoTextureEmissive&&s.enable(20),f.alphaToCoverage&&s.enable(21),f.numLightProbeGrids>0&&s.enable(22),f.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(_,p),_.push(r.outputColorSpace)),_.push(p.customProgramCacheKey),_.join()},getUniforms:function(p){let _=m[p.type],g;if(_){let f=Si[_];g=Xd.clone(f.uniforms)}else g=p.uniforms;return g},acquireProgram:function(p,_){let g=c.get(_);return g!==void 0?++g.usedTimes:(g=new Wv(r,_,p,n),l.push(g),c.set(_,g)),g},releaseProgram:function(p){if(--p.usedTimes===0){let _=l.indexOf(p);l[_]=l[l.length-1],l.pop(),c.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:l,dispose:function(){o.dispose()}}}function Yv(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function $v(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function hp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function dp(){let r=[],e=0,t=[],i=[],n=[];function a(o){let u=0;return o.isInstancedMesh&&(u+=2),o.isSkinnedMesh&&(u+=1),u}function s(o,u,l,c,h,m){let d=r[e];return d===void 0?(d={id:o.id,object:o,geometry:u,material:l,materialVariant:a(o),groupOrder:c,renderOrder:o.renderOrder,z:h,group:m},r[e]=d):(d.id=o.id,d.object=o,d.geometry=u,d.material=l,d.materialVariant=a(o),d.groupOrder=c,d.renderOrder=o.renderOrder,d.z=h,d.group=m),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(o,u,l,c,h,m,d){d.reversedDepth===!0&&(h=-h);let p=s(o,u,l,c,h,m);l.transmission>0?i.push(p):l.transparent===!0?n.push(p):t.push(p)},unshift:function(o,u,l,c,h,m){let d=s(o,u,l,c,h,m);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let o=e,u=r.length;o<u;o++){let l=r[o];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(o,u){t.length>1&&t.sort(o||$v),i.length>1&&i.sort(u||hp),n.length>1&&n.sort(u||hp)}}}function Kv(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new dp,r.set(e,[n])):t>=i.length?(n=new dp,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function Jv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Xe};break;case"SpotLight":t={position:new L,direction:new L,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new L,halfWidth:new L,halfHeight:new L}}return r[e.id]=t,t}}}function Zv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3}}return r[e.id]=t,t}}}var Qv=0;function ey(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function ty(r){let e=new Jv,t=Zv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new L);let n=new L,a=new je,s=new je;return{setup:function(o){let u=0,l=0,c=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let h=0,m=0,d=0,p=0,_=0,g=0,f=0,x=0,y=0,E=0,S=0,M=0,P=0,C=0;o.sort(ey);for(let U=0,X=o.length;U<X;U++){let B=o[U],q=B.color,te=B.intensity,he=B.distance,re=null;if(B.shadow&&B.shadow.map&&(re=B.shadow.map.texture.format===Rn?B.shadow.map.texture:B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)u+=q.r*te,l+=q.g*te,c+=q.b*te;else if(B.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(B.sh.coefficients[G],te);C++}else if(B.isSunLight){let G=e.get(B);if(G.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Y=B.shadow,ie=t.get(B);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=ie,i.sunShadowMap[m]=re;let w=Y.getViewportCount();for(let me=0;me<w;me++)i.sunShadowMatrix[d+me]=Y.getMatrix(me),i.sunShadowCascade[d+me]=Y._cascadeData[me];d+=w,m++}i.sun[h]=G,h++}else if(B.isDirectionalLight){let G=e.get(B);if(G.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Y=B.shadow,ie=t.get(B);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=re,i.directionalShadowMatrix[p]=B.shadow.matrix,y++}i.directional[p]=G,p++}else if(B.isSpotLight){let G=e.get(B);G.position.setFromMatrixPosition(B.matrixWorld),G.color.copy(q).multiplyScalar(te),G.distance=he,G.coneCos=Math.cos(B.angle),G.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),G.decay=B.decay,i.spot[g]=G;let Y=B.shadow;if(B.map&&(i.spotLightMap[M]=B.map,M++,Y.updateMatrices(B),B.castShadow&&P++),i.spotLightMatrix[g]=Y.matrix,B.castShadow){let ie=t.get(B);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,i.spotShadow[g]=ie,i.spotShadowMap[g]=re,S++}g++}else if(B.isRectAreaLight){let G=e.get(B);G.color.copy(q).multiplyScalar(te),G.halfWidth.set(.5*B.width,0,0),G.halfHeight.set(0,.5*B.height,0),i.rectArea[f]=G,f++}else if(B.isPointLight){let G=e.get(B);if(G.color.copy(B.color).multiplyScalar(B.intensity),G.distance=B.distance,G.decay=B.decay,B.castShadow){let Y=B.shadow,ie=t.get(B);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,ie.shadowCameraNear=Y.camera.near,ie.shadowCameraFar=Y.camera.far,i.pointShadow[_]=ie,i.pointShadowMap[_]=re,i.pointShadowMatrix[_]=B.shadow.matrix,E++}i.point[_]=G,_++}else if(B.isHemisphereLight){let G=e.get(B);G.skyColor.copy(B.color).multiplyScalar(te),G.groundColor.copy(B.groundColor).multiplyScalar(te),i.hemi[x]=G,x++}}f>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=l,i.ambient[2]=c;let O=i.hash;O.sunLength===h&&O.directionalLength===p&&O.pointLength===_&&O.spotLength===g&&O.rectAreaLength===f&&O.hemiLength===x&&O.numSunShadows===m&&O.numDirectionalShadows===y&&O.numPointShadows===E&&O.numSpotShadows===S&&O.numSpotMaps===M&&O.numLightProbes===C||(i.sun.length=h,i.directional.length=p,i.spot.length=g,i.rectArea.length=f,i.point.length=_,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=d,i.sunShadowCascade.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,O.sunLength=h,O.directionalLength=p,O.pointLength=_,O.spotLength=g,O.rectAreaLength=f,O.hemiLength=x,O.numSunShadows=m,O.numDirectionalShadows=y,O.numPointShadows=E,O.numSpotShadows=S,O.numSpotMaps=M,O.numLightProbes=C,i.version=Qv++)},setupView:function(o,u){let l=0,c=0,h=0,m=0,d=0,p=0,_=u.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let x=o[g];if(x.isSunLight){let y=i.sun[l];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(_),l++}else if(x.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(_),c++}else if(x.isSpotLight){let y=i.spot[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(_),y.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(_),m++}else if(x.isRectAreaLight){let y=i.rectArea[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(_),s.identity(),a.copy(x.matrixWorld),a.premultiply(_),s.extractRotation(a),y.halfWidth.set(.5*x.width,0,0),y.halfHeight.set(0,.5*x.height,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),d++}else if(x.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(_),h++}else if(x.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(_),p++}}},state:i}}function pp(r){let e=new ty(r),t=[],i=[],n=[],a={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,i.length=0,n.length=0},state:a,setupLights:function(){e.setup(t),n.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?n.push(s):t.push(s)},pushShadow:function(s){i.push(s)}}}function iy(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),a;return n===void 0?(a=new pp(r),e.set(t,[a])):i>=n.length?(a=new pp(r),n.push(a)):a=n[i],a},dispose:function(){e=new WeakMap}}}var ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`,ay=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],sy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],mp=new je,wa=new L,vu=new L;function oy(r,e,t){let i=new Bi,n=new ve,a=new ve,s=new lt,o=new to,u=new io,l={},c=t.maxTextureSize,h={[gr]:Ft,[Ft]:gr,[yi]:yi},m=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:ny,fragmentShader:ry}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let p=new pt;p.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ot(p,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ba;let f=this.type;function x(M,P){let C=e.update(_);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Gt(n.x,n.y,{format:Rn,type:bi}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),m.uniforms.shadow_pass.value=M.map.depthTexture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(P,null,C,m,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(P,null,C,d,_,null)}function y(M,P,C,O){let U=null,X=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(X!==void 0)U=X;else if(U=C.isPointLight===!0?u:o,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let B=U.uuid,q=P.uuid,te=l[B];te===void 0&&(te={},l[B]=te);let he=te[q];he===void 0&&(he=U.clone(),te[q]=he,P.addEventListener("dispose",S)),U=he}return U.visible=P.visible,U.wireframe=P.wireframe,U.side=O===fr?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:h[P.side],U.alphaMap=P.alphaMap,U.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,U.map=P.map,U.clipShadows=P.clipShadows,U.clippingPlanes=P.clippingPlanes,U.clipIntersection=P.clipIntersection,U.displacementMap=P.displacementMap,U.displacementScale=P.displacementScale,U.displacementBias=P.displacementBias,U.wireframeLinewidth=P.wireframeLinewidth,U.linewidth=P.linewidth,C.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(r.properties.get(U).light=C),U}function E(M,P,C,O,U,X){if(M.visible===!1)return;if(M.layers.test(U)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&X===fr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let q=e.update(M),te=M.material;if(Array.isArray(te)){let he=q.groups;for(let re=0,G=he.length;re<G;re++){let Y=he[re],ie=te[Y.materialIndex];if(ie&&ie.visible){let w=y(M,ie,O,X);M.onBeforeShadow(r,M,P,C,q,w,Y),r.renderBufferDirect(C,null,q,w,M,Y),M.onAfterShadow(r,M,P,C,q,w,Y)}}}else if(te.visible){let he=y(M,te,O,X);M.onBeforeShadow(r,M,P,C,q,he,null),r.renderBufferDirect(C,null,q,he,M,null),M.onAfterShadow(r,M,P,C,q,he,null)}}let B=M.children;for(let q=0,te=B.length;q<te;q++)E(B[q],P,C,O,U,X)}function S(M){M.target.removeEventListener("dispose",S);for(let P in l){let C=l[P],O=M.target.uuid;O in C&&(C[O].dispose(),delete C[O])}}this.render=function(M,P,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Kh&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ba);let O=r.getRenderTarget(),U=r.getActiveCubeFace(),X=r.getActiveMipmapLevel(),B=r.state;B.setBlending(An),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let q=f!==this.type;q&&P.traverse(function(te){te.material&&(Array.isArray(te.material)?te.material.forEach(he=>he.needsUpdate=!0):te.material.needsUpdate=!0)});for(let te=0,he=M.length;te<he;te++){let re=M[te],G=re.shadow;if(G===void 0){Be("WebGLShadowMap:",re,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let Y=G.getFrameExtents();n.multiply(Y),a.copy(G.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(a.x=Math.floor(c/Y.x),n.x=a.x*Y.x,G.mapSize.x=a.x),n.y>c&&(a.y=Math.floor(c/Y.y),n.y=a.y*Y.y,G.mapSize.y=a.y));let ie=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=ie,G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===fr){if(re.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Gt(n.x,n.y,{format:Rn,type:bi,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),G.map.texture.name=re.name+".shadowMap",G.map.depthTexture=new ki(n.x,n.y,Gi),G.map.depthTexture.name=re.name+".shadowMapDepth",G.map.depthTexture.format=yr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=an,G.map.depthTexture.magFilter=an}else re.isPointLight?(G.map=new Ca(n.x),G.map.depthTexture=new aa(n.x,on)):(G.map=new Gt(n.x,n.y),G.map.depthTexture=new ki(n.x,n.y,on)),G.map.depthTexture.name=re.name+".shadowMap",G.map.depthTexture.format=yr,this.type===ba?(G.map.depthTexture.compareFunction=ie?eu:Qc,G.map.depthTexture.minFilter=Jt,G.map.depthTexture.magFilter=Jt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=an,G.map.depthTexture.magFilter=an);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget===!0||G.map.width===n.x&&G.map.height===n.y||G.map.setSize(n.x,n.y);let w=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();re.isPointLight!==!0&&G.updateMatrices(re,C);let me=4294967294&G.camera.layers.mask?G.camera.layers:C.layers;for(let F=0;F<w;F++){let Z=G.getCamera(F);if(re.isPointLight){let ee=G.camera,de=G.matrix,be=re.distance||ee.far;be!==ee.far&&(ee.far=be,ee.updateProjectionMatrix()),wa.setFromMatrixPosition(re.matrixWorld),ee.position.copy(wa),vu.copy(ee.position),vu.add(ay[F]),ee.up.copy(sy[F]),ee.lookAt(vu),ee.updateMatrixWorld(),de.makeTranslation(-wa.x,-wa.y,-wa.z),mp.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),G._frustum.setFromProjectionMatrix(mp,ee.coordinateSystem,ee.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,F),r.clear();else{F===0&&(r.setRenderTarget(G.map),r.clear());let ee=G.getViewport(F);s.set(a.x*ee.x,a.y*ee.y,a.x*ee.z,a.y*ee.w),B.viewport(s)}i=G.getFrustum(F),E(P,C,Z,re,me,this.type)}G.isPointLightShadow!==!0&&this.type===fr&&x(G,C),G.needsUpdate=!1}f=this.type,g.needsUpdate=!1,r.setRenderTarget(O,U,X)}}function ly(r,e){let t=new function(){let A=!1,$=new lt,b=null,v=new lt(0,0,0,0);return{setMask:function(I){b===I||A||(r.colorMask(I,I,I,I),b=I)},setLocked:function(I){A=I},setClear:function(I,H,V,W,le){le===!0&&(I*=W,H*=W,V*=W),$.set(I,H,V,W),v.equals($)===!1&&(r.clearColor(I,H,V,W),v.copy($))},reset:function(){A=!1,b=null,v.set(-1,0,0,0)}}},i=new function(){let A=!1,$=!1,b=null,v=null,I=null;return{setReversed:function(H){if($!==H){let V=e.get("EXT_clip_control");H?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT),$=H;let W=I;I=null,this.setClear(W)}},getReversed:function(){return $},setTest:function(H){H?de(r.DEPTH_TEST):be(r.DEPTH_TEST)},setMask:function(H){b===H||A||(r.depthMask(H),b=H)},setFunc:function(H){if($&&(H=Bd[H]),v!==H){switch(H){case ec:r.depthFunc(r.NEVER);break;case tc:r.depthFunc(r.ALWAYS);break;case ic:r.depthFunc(r.LESS);break;case po:r.depthFunc(r.LEQUAL);break;case nc:r.depthFunc(r.EQUAL);break;case rc:r.depthFunc(r.GEQUAL);break;case ac:r.depthFunc(r.GREATER);break;case sc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}v=H}},setLocked:function(H){A=H},setClear:function(H){I!==H&&(I=H,$&&(H=1-H),r.clearDepth(H))},reset:function(){A=!1,b=null,v=null,I=null,$=!1}}},n=new function(){let A=!1,$=null,b=null,v=null,I=null,H=null,V=null,W=null,le=null;return{setTest:function(D){A||(D?de(r.STENCIL_TEST):be(r.STENCIL_TEST))},setMask:function(D){$===D||A||(r.stencilMask(D),$=D)},setFunc:function(D,ce,Se){b===D&&v===ce&&I===Se||(r.stencilFunc(D,ce,Se),b=D,v=ce,I=Se)},setOp:function(D,ce,Se){H===D&&V===ce&&W===Se||(r.stencilOp(D,ce,Se),H=D,V=ce,W=Se)},setLocked:function(D){A=D},setClear:function(D){le!==D&&(r.clearStencil(D),le=D)},reset:function(){A=!1,$=null,b=null,v=null,I=null,H=null,V=null,W=null,le=null}}},a={},s=new WeakMap,o={},u={},l={},c=new WeakMap,h=[],m=null,d=!1,p=null,_=null,g=null,f=null,x=null,y=null,E=null,S=new Xe(0,0,0),M=0,P=!1,C=null,O=null,U=null,X=null,B=null,q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,he=0,re=r.getParameter(r.VERSION);re.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(re)[1]),te=he>=1):re.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),te=he>=2);let G=null,Y={},ie=r.getParameter(r.SCISSOR_BOX),w=r.getParameter(r.VIEWPORT),me=new lt().fromArray(ie),F=new lt().fromArray(w);function Z(A,$,b,v){let I=new Uint8Array(4),H=r.createTexture();r.bindTexture(A,H),r.texParameteri(A,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(A,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let V=0;V<b;V++)A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY?r.texImage3D($,0,r.RGBA,1,1,v,0,r.RGBA,r.UNSIGNED_BYTE,I):r.texImage2D($+V,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,I);return H}let ee={};function de(A){o[A]!==!0&&(r.enable(A),o[A]=!0)}function be(A){o[A]!==!1&&(r.disable(A),o[A]=!1)}ee[r.TEXTURE_2D]=Z(r.TEXTURE_2D,r.TEXTURE_2D,1),ee[r.TEXTURE_CUBE_MAP]=Z(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[r.TEXTURE_2D_ARRAY]=Z(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ee[r.TEXTURE_3D]=Z(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),de(r.DEPTH_TEST),i.setFunc(po),Oe(!1),ne(Kl),de(r.CULL_FACE),Me(An);let ge={[_r]:r.FUNC_ADD,[Zh]:r.FUNC_SUBTRACT,[Qh]:r.FUNC_REVERSE_SUBTRACT};ge[ed]=r.MIN,ge[td]=r.MAX;let pe={[id]:r.ZERO,[nd]:r.ONE,[rd]:r.SRC_COLOR,[sd]:r.SRC_ALPHA,[dd]:r.SRC_ALPHA_SATURATE,[ud]:r.DST_COLOR,[ld]:r.DST_ALPHA,[ad]:r.ONE_MINUS_SRC_COLOR,[od]:r.ONE_MINUS_SRC_ALPHA,[hd]:r.ONE_MINUS_DST_COLOR,[cd]:r.ONE_MINUS_DST_ALPHA,[pd]:r.CONSTANT_COLOR,[md]:r.ONE_MINUS_CONSTANT_COLOR,[fd]:r.CONSTANT_ALPHA,[gd]:r.ONE_MINUS_CONSTANT_ALPHA};function Me(A,$,b,v,I,H,V,W,le,D){if(A!==An){if(d===!1&&(de(r.BLEND),d=!0),A===Jh)I=I||$,H=H||b,V=V||v,$===_&&I===x||(r.blendEquationSeparate(ge[$],ge[I]),_=$,x=I),b===g&&v===f&&H===y&&V===E||(r.blendFuncSeparate(pe[b],pe[v],pe[H],pe[V]),g=b,f=v,y=H,E=V),W.equals(S)!==!1&&le===M||(r.blendColor(W.r,W.g,W.b,le),S.copy(W),M=le),p=A,P=!1;else if(A!==p||D!==P){if(_===_r&&x===_r||(r.blendEquation(r.FUNC_ADD),_=_r,x=_r),D)switch(A){case Ma:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jl:r.blendFunc(r.ONE,r.ONE);break;case Zl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ql:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:We("WebGLState: Invalid blending: ",A)}else switch(A){case Ma:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Zl:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",A)}g=null,f=null,y=null,E=null,S.set(0,0,0),M=0,p=A,P=D}}else d===!0&&(be(r.BLEND),d=!1)}function Oe(A){C!==A&&(A?r.frontFace(r.CW):r.frontFace(r.CCW),C=A)}function ne(A){A!==Yh?(de(r.CULL_FACE),A!==O&&(A===Kl?r.cullFace(r.BACK):A===$h?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):be(r.CULL_FACE),O=A}function _e(A,$,b){A?(de(r.POLYGON_OFFSET_FILL),X===$&&B===b||(X=$,B=b,i.getReversed()&&($=-$,b=-b),r.polygonOffset($,b))):be(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:de,disable:be,bindFramebuffer:function(A,$){return l[A]!==$&&(r.bindFramebuffer(A,$),l[A]=$,A===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=$),A===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=$),!0)},drawBuffers:function(A,$){let b=h,v=!1;if(A){b=c.get($),b===void 0&&(b=[],c.set($,b));let I=A.textures;if(b.length!==I.length||b[0]!==r.COLOR_ATTACHMENT0){for(let H=0,V=I.length;H<V;H++)b[H]=r.COLOR_ATTACHMENT0+H;b.length=I.length,v=!0}}else b[0]!==r.BACK&&(b[0]=r.BACK,v=!0);v&&r.drawBuffers(b)},useProgram:function(A){return m!==A&&(r.useProgram(A),m=A,!0)},setBlending:Me,setMaterial:function(A,$){A.side===yi?be(r.CULL_FACE):de(r.CULL_FACE);let b=A.side===Ft;$&&(b=!b),Oe(b),A.blending===Ma&&A.transparent===!1?Me(An):Me(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),i.setFunc(A.depthFunc),i.setTest(A.depthTest),i.setMask(A.depthWrite),t.setMask(A.colorWrite);let v=A.stencilWrite;n.setTest(v),v&&(n.setMask(A.stencilWriteMask),n.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),n.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),_e(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?de(r.SAMPLE_ALPHA_TO_COVERAGE):be(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Oe,setCullFace:ne,setLineWidth:function(A){A!==U&&(te&&r.lineWidth(A),U=A)},setPolygonOffset:_e,setScissorTest:function(A){A?de(r.SCISSOR_TEST):be(r.SCISSOR_TEST)},activeTexture:function(A){A===void 0&&(A=r.TEXTURE0+q-1),G!==A&&(r.activeTexture(A),G=A)},bindTexture:function(A,$,b){b===void 0&&(b=G===null?r.TEXTURE0+q-1:G);let v=Y[b];v===void 0&&(v={type:void 0,texture:void 0},Y[b]=v),v.type===A&&v.texture===$||(G!==b&&(r.activeTexture(b),G=b),r.bindTexture(A,$||ee[A]),v.type=A,v.texture=$)},unbindTexture:function(){let A=Y[G];A!==void 0&&A.type!==void 0&&(r.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(A){We("WebGLState:",A)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(A){We("WebGLState:",A)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(A){We("WebGLState:",A)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(A){We("WebGLState:",A)}},pixelStorei:function(A,$){u[A]!==$&&(r.pixelStorei(A,$),u[A]=$)},getParameter:function(A){return u[A]!==void 0?u[A]:r.getParameter(A)},updateUBOMapping:function(A,$){let b=s.get($);b===void 0&&(b=new WeakMap,s.set($,b));let v=b.get(A);v===void 0&&(v=r.getUniformBlockIndex($,A.name),r.uniformBlockBinding($,v,v),b.set(A,v))},uniformBlockBinding:function(A,$,b){let v=s.get($).get(A);a[v]!==b&&(r.bindBufferBase(r.UNIFORM_BUFFER,v,b),a[v]=b)},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(A){We("WebGLState:",A)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(A){We("WebGLState:",A)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(A){We("WebGLState:",A)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(A){We("WebGLState:",A)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(A){We("WebGLState:",A)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(A){We("WebGLState:",A)}},scissor:function(A){me.equals(A)===!1&&(r.scissor(A.x,A.y,A.z,A.w),me.copy(A))},viewport:function(A){F.equals(A)===!1&&(r.viewport(A.x,A.y,A.z,A.w),F.copy(A))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),o={},u={},G=null,Y={},l={},a={},c=new WeakMap,h=[],m=null,d=!1,p=null,_=null,g=null,f=null,x=null,y=null,E=null,S=new Xe(0,0,0),M=0,P=!1,C=null,O=null,U=null,X=null,B=null,me.set(0,0,r.canvas.width,r.canvas.height),F.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function cy(r,e,t,i,n,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new ve,c=new WeakMap,h=new Set,m,d=new WeakMap,p=new Set,_=new FinalizationRegistry(b=>p.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,v){return g?new OffscreenCanvas(b,v):tr("canvas")}function x(b,v,I){let H=1,V=$(b);if((V.width>I||V.height>I)&&(H=I/Math.max(V.width,V.height)),H<1){if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let W=Math.floor(H*V.width),le=Math.floor(H*V.height);m===void 0&&(m=f(W,le));let D=v?f(W,le):m;return D.width=W,D.height=le,D.getContext("2d").drawImage(b,0,0,W,le),Be("WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+W+"x"+le+")."),D}return"data"in b&&Be("WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),b}return b}function y(b){return b.generateMipmaps}function E(b){r.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?r.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(b,v,I,H,V,W=!1){if(b!==null){if(r[b]!==void 0)return r[b];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let le;H&&(le=e.get("EXT_texture_norm16"),le||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=v;if(v===r.RED&&(I===r.FLOAT&&(D=r.R32F),I===r.HALF_FLOAT&&(D=r.R16F),I===r.UNSIGNED_BYTE&&(D=r.R8),I===r.UNSIGNED_SHORT&&le&&(D=le.R16_EXT),I===r.SHORT&&le&&(D=le.R16_SNORM_EXT)),v===r.RED_INTEGER&&(I===r.UNSIGNED_BYTE&&(D=r.R8UI),I===r.UNSIGNED_SHORT&&(D=r.R16UI),I===r.UNSIGNED_INT&&(D=r.R32UI),I===r.BYTE&&(D=r.R8I),I===r.SHORT&&(D=r.R16I),I===r.INT&&(D=r.R32I)),v===r.RG&&(I===r.FLOAT&&(D=r.RG32F),I===r.HALF_FLOAT&&(D=r.RG16F),I===r.UNSIGNED_BYTE&&(D=r.RG8),I===r.UNSIGNED_SHORT&&le&&(D=le.RG16_EXT),I===r.SHORT&&le&&(D=le.RG16_SNORM_EXT)),v===r.RG_INTEGER&&(I===r.UNSIGNED_BYTE&&(D=r.RG8UI),I===r.UNSIGNED_SHORT&&(D=r.RG16UI),I===r.UNSIGNED_INT&&(D=r.RG32UI),I===r.BYTE&&(D=r.RG8I),I===r.SHORT&&(D=r.RG16I),I===r.INT&&(D=r.RG32I)),v===r.RGB_INTEGER&&(I===r.UNSIGNED_BYTE&&(D=r.RGB8UI),I===r.UNSIGNED_SHORT&&(D=r.RGB16UI),I===r.UNSIGNED_INT&&(D=r.RGB32UI),I===r.BYTE&&(D=r.RGB8I),I===r.SHORT&&(D=r.RGB16I),I===r.INT&&(D=r.RGB32I)),v===r.RGBA_INTEGER&&(I===r.UNSIGNED_BYTE&&(D=r.RGBA8UI),I===r.UNSIGNED_SHORT&&(D=r.RGBA16UI),I===r.UNSIGNED_INT&&(D=r.RGBA32UI),I===r.BYTE&&(D=r.RGBA8I),I===r.SHORT&&(D=r.RGBA16I),I===r.INT&&(D=r.RGBA32I)),v===r.RGB&&(I===r.UNSIGNED_SHORT&&le&&(D=le.RGB16_EXT),I===r.SHORT&&le&&(D=le.RGB16_SNORM_EXT),I===r.UNSIGNED_INT_5_9_9_9_REV&&(D=r.RGB9_E5),I===r.UNSIGNED_INT_10F_11F_11F_REV&&(D=r.R11F_G11F_B10F)),v===r.RGBA){let ce=W?Zc:nt.getTransfer(V);I===r.FLOAT&&(D=r.RGBA32F),I===r.HALF_FLOAT&&(D=r.RGBA16F),I===r.UNSIGNED_BYTE&&(D=ce===ct?r.SRGB8_ALPHA8:r.RGBA8),I===r.UNSIGNED_SHORT&&le&&(D=le.RGBA16_EXT),I===r.SHORT&&le&&(D=le.RGBA16_SNORM_EXT),I===r.UNSIGNED_SHORT_4_4_4_4&&(D=r.RGBA4),I===r.UNSIGNED_SHORT_5_5_5_1&&(D=r.RGB5_A1)}return D!==r.R16F&&D!==r.R32F&&D!==r.RG16F&&D!==r.RG32F&&D!==r.RGBA16F&&D!==r.RGBA32F||e.get("EXT_color_buffer_float"),D}function P(b,v){let I;return b?v===null||v===on||v===Cn?I=r.DEPTH24_STENCIL8:v===Gi?I=r.DEPTH32F_STENCIL8:v===Ea&&(I=r.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===on||v===Cn?I=r.DEPTH_COMPONENT24:v===Gi?I=r.DEPTH_COMPONENT32F:v===Ea&&(I=r.DEPTH_COMPONENT16),I}function C(b,v){return y(b)===!0||b.isFramebufferTexture&&b.minFilter!==an&&b.minFilter!==Jt?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function O(b){let v=new WeakRef(b);i.get(b).__ref=v,p.add(v),_.register(b,v,v)}function U(b){let v=i.get(b).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function X(b){q(b.target)}function B(b){te(b.target)}function q(b){b.removeEventListener("dispose",X),U(b),(function(v){let I=i.get(v);if(I.__webglInit===void 0)return;let H=v.source,V=d.get(H);if(V){let W=V[I.__cacheKey];W.usedTimes--,W.usedTimes===0&&he(v),Object.keys(V).length===0&&d.delete(H)}i.remove(v)})(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&h.delete(b)}function te(b){b.removeEventListener("dispose",B),U(b),(function(v){let I=i.get(v);I.__depthDisposeCallback&&I.__depthDisposeCallback();let H=v.depthTexture;if(H&&H.renderTarget===v&&q(H),v.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(I.__webglFramebuffer[W]))for(let le=0;le<I.__webglFramebuffer[W].length;le++)r.deleteFramebuffer(I.__webglFramebuffer[W][le]);else r.deleteFramebuffer(I.__webglFramebuffer[W]);I.__webglDepthbuffer&&r.deleteRenderbuffer(I.__webglDepthbuffer[W])}else{if(Array.isArray(I.__webglFramebuffer))for(let W=0;W<I.__webglFramebuffer.length;W++)r.deleteFramebuffer(I.__webglFramebuffer[W]);else r.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&r.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&r.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let W=0;W<I.__webglColorRenderbuffer.length;W++)I.__webglColorRenderbuffer[W]&&r.deleteRenderbuffer(I.__webglColorRenderbuffer[W]);I.__webglDepthRenderbuffer&&r.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let V=v.textures;for(let W=0,le=V.length;W<le;W++){let D=i.get(V[W]);D.__webglTexture&&(r.deleteTexture(D.__webglTexture),s.memory.textures--),i.remove(V[W])}i.remove(v)})(b)}function he(b){let v=i.get(b);r.deleteTexture(v.__webglTexture);let I=b.source;delete d.get(I)[v.__cacheKey],s.memory.textures--}let re=0;function G(b,v){let I=i.get(b);if(b.isVideoTexture&&(function(H){let V=s.render.frame;c.get(H)!==V&&(c.set(H,V),H.update())})(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&I.__version!==b.version){let H=b.image;if(H===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else{if(H.complete!==!1)return void de(I,b,v);Be("WebGLRenderer: Texture marked for update but image is incomplete")}}else b.isExternalTexture&&(I.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,I.__webglTexture,r.TEXTURE0+v)}function Y(b,v){let I=i.get(b);b.version>0&&I.__version!==b.version?(function(H,V,W){if(V.image.length!==6)return;let le=Z(H,V),D=V.source;t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+W);let ce=i.get(D);if(D.version!==ce.__version||le===!0){t.activeTexture(r.TEXTURE0+W);let Se=nt.getPrimaries(nt.workingColorSpace),Ce=V.colorSpace===Pn?null:nt.getPrimaries(V.colorSpace),ue=V.colorSpace===Pn||Se===Ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,V.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,V.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ke=V.isCompressedTexture||V.image[0].isCompressedTexture,Ie=V.image[0]&&V.image[0].isDataTexture,Le=[];for(let Fe=0;Fe<6;Fe++)Le[Fe]=ke||Ie?Ie?V.image[Fe].image:V.image[Fe]:x(V.image[Fe],!0,n.maxCubemapSize),Le[Fe]=A(V,Le[Fe]);let at=Le[0],$e=a.convert(V.format,V.colorSpace),Ae=a.convert(V.type),Ue=M(V.internalFormat,$e,Ae,V.normalized,V.colorSpace),Ye=V.isVideoTexture!==!0,rt=ce.__version===void 0||le===!0,ot=D.dataReady,st,ut=C(V,at);if(F(r.TEXTURE_CUBE_MAP,V),V.isDepthTexture){if(Ue=P(V.format===ln,V.type),rt)if(Ye)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Ue,at.width,at.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ue,at.width,at.height,0,$e,Ae,null)}else if(ke){Ye&&rt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ut,Ue,at.width,at.height);for(let Fe=0;Fe<6;Fe++){st=Le[Fe].mipmaps;for(let Qe=0;Qe<st.length;Qe++){let Ke=st[Qe];V.format!==Vi?$e!==null?Ye?ot&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Qe,0,0,Ke.width,Ke.height,$e,Ke.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Qe,Ue,Ke.width,Ke.height,0,Ke.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?ot&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Qe,0,0,Ke.width,Ke.height,$e,Ae,Ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Qe,Ue,Ke.width,Ke.height,0,$e,Ae,Ke.data)}}}else{if(st=V.mipmaps,Ye&&rt){st.length>0&&ut++;let Fe=$(Le[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ut,Ue,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(Ie){Ye?ot&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Le[Fe].width,Le[Fe].height,$e,Ae,Le[Fe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ue,Le[Fe].width,Le[Fe].height,0,$e,Ae,Le[Fe].data);for(let Qe=0;Qe<st.length;Qe++){let Ke=st[Qe].image[Fe].image;Ye?ot&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Qe+1,0,0,Ke.width,Ke.height,$e,Ae,Ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Qe+1,Ue,Ke.width,Ke.height,0,$e,Ae,Ke.data)}}else{Ye?ot&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,$e,Ae,Le[Fe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ue,$e,Ae,Le[Fe]);for(let Qe=0;Qe<st.length;Qe++){let Ke=st[Qe];Ye?ot&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Qe+1,0,0,$e,Ae,Ke.image[Fe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Qe+1,Ue,$e,Ae,Ke.image[Fe])}}}y(V)&&V.mipmapsAutoUpdate===!0&&E(r.TEXTURE_CUBE_MAP),ce.__version=D.version,V.onUpdate&&V.onUpdate(V)}H.__version=V.version})(I,b,v):t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+v)}let ie={[xd]:r.REPEAT,[go]:r.CLAMP_TO_EDGE,[bd]:r.MIRRORED_REPEAT},w={[an]:r.NEAREST,[Md]:r.NEAREST_MIPMAP_NEAREST,[Ta]:r.NEAREST_MIPMAP_LINEAR,[Jt]:r.LINEAR,[_o]:r.LINEAR_MIPMAP_NEAREST,[sn]:r.LINEAR_MIPMAP_LINEAR},me={[Id]:r.NEVER,[tu]:r.ALWAYS,[Ld]:r.LESS,[Qc]:r.LEQUAL,[Nd]:r.EQUAL,[eu]:r.GEQUAL,[Dd]:r.GREATER,[Ud]:r.NOTEQUAL};function F(b,v){if(v.type!==Gi||e.has("OES_texture_float_linear")!==!1||v.magFilter!==Jt&&v.magFilter!==_o&&v.magFilter!==Ta&&v.magFilter!==sn&&v.minFilter!==Jt&&v.minFilter!==_o&&v.minFilter!==Ta&&v.minFilter!==sn||Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(b,r.TEXTURE_WRAP_S,ie[v.wrapS]),r.texParameteri(b,r.TEXTURE_WRAP_T,ie[v.wrapT]),b!==r.TEXTURE_3D&&b!==r.TEXTURE_2D_ARRAY||r.texParameteri(b,r.TEXTURE_WRAP_R,ie[v.wrapR]),r.texParameteri(b,r.TEXTURE_MAG_FILTER,w[v.magFilter]),r.texParameteri(b,r.TEXTURE_MIN_FILTER,w[v.minFilter]),v.compareFunction&&(r.texParameteri(b,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(b,r.TEXTURE_COMPARE_FUNC,me[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===an||v.minFilter!==Ta&&v.minFilter!==sn||v.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");r.texParameterf(b,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Z(b,v){let I=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",X),O(v));let H=v.source,V=d.get(H);V===void 0&&(V={},d.set(H,V));let W=(function(le){let D=[];return D.push(le.wrapS),D.push(le.wrapT),D.push(le.wrapR||0),D.push(le.magFilter),D.push(le.minFilter),D.push(le.anisotropy),D.push(le.internalFormat),D.push(le.format),D.push(le.type),D.push(le.generateMipmaps),D.push(le.mipmapsAutoUpdate),D.push(le.premultiplyAlpha),D.push(le.flipY),D.push(le.unpackAlignment),D.push(le.colorSpace),D.join()})(v);if(W!==b.__cacheKey){V[W]===void 0&&(V[W]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,I=!0),V[W].usedTimes++;let le=V[b.__cacheKey];le!==void 0&&(V[b.__cacheKey].usedTimes--,le.usedTimes===0&&he(v)),b.__cacheKey=W,b.__webglTexture=V[W].texture}return I}function ee(b,v,I){return Math.floor(Math.floor(b/I)/v)}function de(b,v,I){let H=r.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(H=r.TEXTURE_2D_ARRAY),v.isData3DTexture&&(H=r.TEXTURE_3D);let V=Z(b,v),W=v.source;t.bindTexture(H,b.__webglTexture,r.TEXTURE0+I);let le=i.get(W);if(W.version!==le.__version||V===!0){if(t.activeTexture(r.TEXTURE0+I),!(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)){let Ae=nt.getPrimaries(nt.workingColorSpace),Ue=v.colorSpace===Pn?null:nt.getPrimaries(v.colorSpace),Ye=v.colorSpace===Pn||Ae===Ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment);let D=x(v.image,!1,n.maxTextureSize);D=A(v,D);let ce=a.convert(v.format,v.colorSpace),Se=a.convert(v.type),Ce,ue=M(v.internalFormat,ce,Se,v.normalized,v.colorSpace,v.isVideoTexture);F(H,v);let ke=v.mipmaps,Ie=v.isVideoTexture!==!0,Le=le.__version===void 0||V===!0,at=W.dataReady,$e=C(v,D);if(v.isDepthTexture)ue=P(v.format===ln,v.type),Le&&(Ie?t.texStorage2D(r.TEXTURE_2D,1,ue,D.width,D.height):t.texImage2D(r.TEXTURE_2D,0,ue,D.width,D.height,0,ce,Se,null));else if(v.isDataTexture)if(ke.length>0){Ie&&Le&&t.texStorage2D(r.TEXTURE_2D,$e,ue,ke[0].width,ke[0].height);for(let Ae=0,Ue=ke.length;Ae<Ue;Ae++)Ce=ke[Ae],Ie?at&&t.texSubImage2D(r.TEXTURE_2D,Ae,0,0,Ce.width,Ce.height,ce,Se,Ce.data):t.texImage2D(r.TEXTURE_2D,Ae,ue,Ce.width,Ce.height,0,ce,Se,Ce.data);v.generateMipmaps=!1}else Ie?(Le&&t.texStorage2D(r.TEXTURE_2D,$e,ue,D.width,D.height),at&&(function(Ae,Ue,Ye,rt){let ot=Ae.updateRanges;if(ot.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ue.width,Ue.height,Ye,rt,Ue.data);else{ot.sort((Ke,xt)=>Ke.start-xt.start);let st=0;for(let Ke=1;Ke<ot.length;Ke++){let xt=ot[st],bt=ot[Ke],mt=xt.start+xt.count,_t=ee(bt.start,Ue.width,4),ei=ee(xt.start,Ue.width,4);bt.start<=mt+1&&_t===ei&&ee(bt.start+bt.count-1,Ue.width,4)===_t?xt.count=Math.max(xt.count,bt.start+bt.count-xt.start):(++st,ot[st]=bt)}ot.length=st+1;let ut=t.getParameter(r.UNPACK_ROW_LENGTH),Fe=t.getParameter(r.UNPACK_SKIP_PIXELS),Qe=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,Ue.width);for(let Ke=0,xt=ot.length;Ke<xt;Ke++){let bt=ot[Ke],mt=Math.floor(bt.start/4),_t=Math.ceil(bt.count/4),ei=mt%Ue.width,z=Math.floor(mt/Ue.width),Ei=_t;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ei),t.pixelStorei(r.UNPACK_SKIP_ROWS,z),t.texSubImage2D(r.TEXTURE_2D,0,ei,z,Ei,1,Ye,rt,Ue.data)}Ae.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,ut),t.pixelStorei(r.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(r.UNPACK_SKIP_ROWS,Qe)}})(v,D,ce,Se)):t.texImage2D(r.TEXTURE_2D,0,ue,D.width,D.height,0,ce,Se,D.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ie&&Le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,$e,ue,ke[0].width,ke[0].height,D.depth);for(let Ae=0,Ue=ke.length;Ae<Ue;Ae++)if(Ce=ke[Ae],v.format!==Vi)if(ce!==null)if(Ie){if(at)if(v.layerUpdates.size>0){let Ye=hu(Ce.width,Ce.height,v.format,v.type);for(let rt of v.layerUpdates){let ot=Ce.data.subarray(rt*Ye/Ce.data.BYTES_PER_ELEMENT,(rt+1)*Ye/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ae,0,0,rt,Ce.width,Ce.height,1,ce,ot)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ae,0,0,0,Ce.width,Ce.height,D.depth,ce,Ce.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ae,ue,Ce.width,Ce.height,D.depth,0,Ce.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?at&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ae,0,0,0,Ce.width,Ce.height,D.depth,ce,Se,Ce.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ae,ue,Ce.width,Ce.height,D.depth,0,ce,Se,Ce.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Ie&&Le&&t.texStorage2D(r.TEXTURE_2D,$e,ue,ke[0].width,ke[0].height);for(let Ae=0,Ue=ke.length;Ae<Ue;Ae++)Ce=ke[Ae],v.format!==Vi?ce!==null?Ie?at&&t.compressedTexSubImage2D(r.TEXTURE_2D,Ae,0,0,Ce.width,Ce.height,ce,Ce.data):t.compressedTexImage2D(r.TEXTURE_2D,Ae,ue,Ce.width,Ce.height,0,Ce.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?at&&t.texSubImage2D(r.TEXTURE_2D,Ae,0,0,Ce.width,Ce.height,ce,Se,Ce.data):t.texImage2D(r.TEXTURE_2D,Ae,ue,Ce.width,Ce.height,0,ce,Se,Ce.data)}else if(v.isDataArrayTexture)if(Ie){if(Le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,$e,ue,D.width,D.height,D.depth),at)if(v.layerUpdates.size>0){let Ae=hu(D.width,D.height,v.format,v.type);for(let Ue of v.layerUpdates){let Ye=D.data.subarray(Ue*Ae/D.data.BYTES_PER_ELEMENT,(Ue+1)*Ae/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ue,D.width,D.height,1,ce,Se,Ye)}v.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,ce,Se,D.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ue,D.width,D.height,D.depth,0,ce,Se,D.data);else if(v.isData3DTexture)Ie?(Le&&t.texStorage3D(r.TEXTURE_3D,$e,ue,D.width,D.height,D.depth),at&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,ce,Se,D.data)):t.texImage3D(r.TEXTURE_3D,0,ue,D.width,D.height,D.depth,0,ce,Se,D.data);else if(v.isFramebufferTexture){if(Le)if(Ie)t.texStorage2D(r.TEXTURE_2D,$e,ue,D.width,D.height);else{let Ae=D.width,Ue=D.height;for(let Ye=0;Ye<$e;Ye++)t.texImage2D(r.TEXTURE_2D,Ye,ue,Ae,Ue,0,ce,Se,null),Ae>>=1,Ue>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in r){let Ae=r.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),D.parentNode!==Ae)return Ae.appendChild(D),h.add(v),Ae.onpaint=Ue=>{let Ye=Ue.changedElements;for(let rt of h)Ye.includes(rt.image)&&(rt.needsUpdate=!0)},void Ae.requestPaint();if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,D);else{let Ye=r.RGBA,rt=r.RGBA,ot=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ye,rt,ot,D)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ke.length>0){if(Ie&&Le){let Ae=$(ke[0]);t.texStorage2D(r.TEXTURE_2D,$e,ue,Ae.width,Ae.height)}for(let Ae=0,Ue=ke.length;Ae<Ue;Ae++)Ce=ke[Ae],Ie?at&&t.texSubImage2D(r.TEXTURE_2D,Ae,0,0,ce,Se,Ce):t.texImage2D(r.TEXTURE_2D,Ae,ue,ce,Se,Ce);v.generateMipmaps=!1}else if(Ie){if(Le){let Ae=$(D);t.texStorage2D(r.TEXTURE_2D,$e,ue,Ae.width,Ae.height)}at&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ce,Se,D)}else t.texImage2D(r.TEXTURE_2D,0,ue,ce,Se,D);y(v)&&v.mipmapsAutoUpdate===!0&&E(H),le.__version=W.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function be(b,v,I,H,V,W){let le=a.convert(I.format,I.colorSpace),D=a.convert(I.type),ce=M(I.internalFormat,le,D,I.normalized,I.colorSpace),Se=i.get(v),Ce=i.get(I);if(Ce.__renderTarget=v,!Se.__hasExternalTextures){let ue=Math.max(1,v.width>>W),ke=Math.max(1,v.height>>W);V===r.TEXTURE_3D||V===r.TEXTURE_2D_ARRAY?t.texImage3D(V,W,ce,ue,ke,v.depth,0,le,D,null):t.texImage2D(V,W,ce,ue,ke,0,le,D,null)}t.bindFramebuffer(r.FRAMEBUFFER,b),_e(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,H,V,Ce.__webglTexture,0,ne(v)):(V===r.TEXTURE_2D||V>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,H,V,Ce.__webglTexture,W),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ge(b,v,I){if(r.bindRenderbuffer(r.RENDERBUFFER,b),v.depthBuffer){let H=v.depthTexture,V=H&&H.isDepthTexture?H.type:null,W=P(v.stencilBuffer,V),le=v.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;_e(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ne(v),W,v.width,v.height):I?r.renderbufferStorageMultisample(r.RENDERBUFFER,ne(v),W,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,W,v.width,v.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,le,r.RENDERBUFFER,b)}else{let H=v.textures;for(let V=0;V<H.length;V++){let W=H[V],le=a.convert(W.format,W.colorSpace),D=a.convert(W.type),ce=M(W.internalFormat,le,D,W.normalized,W.colorSpace);_e(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ne(v),ce,v.width,v.height):I?r.renderbufferStorageMultisample(r.RENDERBUFFER,ne(v),ce,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,ce,v.width,v.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function pe(b,v,I){let H=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,b),!v.depthTexture||!v.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let V=i.get(v.depthTexture);V.__renderTarget=v;let W=H?v.depthTexture.image[0]:v.depthTexture.image;V.__webglTexture&&W.width===v.width&&W.height===v.height||(W.width=v.width,W.height=v.height,v.depthTexture.needsUpdate=!0),H?Y(v.depthTexture,0):G(v.depthTexture,0);let le=V.__webglTexture,D=ne(v),ce=H?r.TEXTURE_CUBE_MAP_POSITIVE_X+I:r.TEXTURE_2D,Se=v.depthTexture.format===ln?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(v.depthTexture.format===yr)_e(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Se,ce,le,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,Se,ce,le,0);else{if(v.depthTexture.format!==ln)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");_e(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Se,ce,le,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,Se,ce,le,0)}}function Me(b){let v=i.get(b),I=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let H=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),H){let V=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,H.removeEventListener("dispose",V)};H.addEventListener("dispose",V),v.__depthDisposeCallback=V}v.__boundDepthTexture=H}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(I)for(let H=0;H<6;H++)pe(v.__webglFramebuffer[H],b,H);else b.texture.mipmaps.length>0?pe(v.__webglFramebuffer[0],b,0):pe(v.__webglFramebuffer,b,0);else if(I){v.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[H]),v.__webglDepthbuffer[H]===void 0)v.__webglDepthbuffer[H]=r.createRenderbuffer(),ge(v.__webglDepthbuffer[H],b,!1);else{let V=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer[H];r.bindRenderbuffer(r.RENDERBUFFER,W),r.framebufferRenderbuffer(r.FRAMEBUFFER,V,r.RENDERBUFFER,W)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=r.createRenderbuffer(),ge(v.__webglDepthbuffer,b,!1);else{let H=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,V=v.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,V),r.framebufferRenderbuffer(r.FRAMEBUFFER,H,r.RENDERBUFFER,V)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Oe=[];function ne(b){return Math.min(n.maxSamples,b.samples)}function _e(b){let v=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function A(b,v){let I=b.colorSpace,H=b.format,V=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||I!==To&&I!==Pn&&(nt.getTransfer(I)===ct?H===Vi&&V===ci||Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",I)),v}function $(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=function(){let b=re;return b>=n.maxTextures&&Be("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+n.maxTextures),re+=1,b},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(b){re=b},this.setTexture2D=G,this.setTexture2DArray=function(b,v){let I=i.get(b);b.isRenderTargetTexture===!1&&b.version>0&&I.__version!==b.version?de(I,b,v):(b.isExternalTexture&&(I.__webglTexture=b.sourceTexture?b.sourceTexture:null),t.bindTexture(r.TEXTURE_2D_ARRAY,I.__webglTexture,r.TEXTURE0+v))},this.setTexture3D=function(b,v){let I=i.get(b);b.isRenderTargetTexture===!1&&b.version>0&&I.__version!==b.version?de(I,b,v):t.bindTexture(r.TEXTURE_3D,I.__webglTexture,r.TEXTURE0+v)},this.setTextureCube=Y,this.rebindTextures=function(b,v,I){let H=i.get(b);v!==void 0&&be(H.__webglFramebuffer,b,b.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),I!==void 0&&Me(b)},this.setupRenderTarget=function(b){let v=b.texture,I=i.get(b),H=i.get(v);b.addEventListener("dispose",B),O(b);let V=b.textures,W=b.isWebGLCubeRenderTarget===!0,le=V.length>1;if(le||(H.__webglTexture===void 0&&(H.__webglTexture=r.createTexture()),H.__version=v.version,s.memory.textures++),W){I.__webglFramebuffer=[];for(let D=0;D<6;D++)if(v.mipmaps.length>0){I.__webglFramebuffer[D]=[];for(let ce=0;ce<v.mipmaps.length;ce++)I.__webglFramebuffer[D][ce]=r.createFramebuffer()}else I.__webglFramebuffer[D]=r.createFramebuffer()}else{if(v.mipmaps.length>0){I.__webglFramebuffer=[];for(let D=0;D<v.mipmaps.length;D++)I.__webglFramebuffer[D]=r.createFramebuffer()}else I.__webglFramebuffer=r.createFramebuffer();if(le)for(let D=0,ce=V.length;D<ce;D++){let Se=i.get(V[D]);Se.__webglTexture===void 0&&(Se.__webglTexture=r.createTexture(),s.memory.textures++)}if(b.samples>0&&_e(b)===!1){I.__webglMultisampledFramebuffer=r.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let D=0;D<V.length;D++){let ce=V[D];I.__webglColorRenderbuffer[D]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,I.__webglColorRenderbuffer[D]);let Se=a.convert(ce.format,ce.colorSpace),Ce=a.convert(ce.type),ue=M(ce.internalFormat,Se,Ce,ce.normalized,ce.colorSpace,b.isXRRenderTarget===!0),ke=ne(b);r.renderbufferStorageMultisample(r.RENDERBUFFER,ke,ue,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,I.__webglColorRenderbuffer[D])}r.bindRenderbuffer(r.RENDERBUFFER,null),b.depthBuffer&&(I.__webglDepthRenderbuffer=r.createRenderbuffer(),ge(I.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(W){t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture),F(r.TEXTURE_CUBE_MAP,v);for(let D=0;D<6;D++)if(v.mipmaps.length>0)for(let ce=0;ce<v.mipmaps.length;ce++)be(I.__webglFramebuffer[D][ce],b,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,ce);else be(I.__webglFramebuffer[D],b,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);y(v)?E(r.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(le){for(let D=0,ce=V.length;D<ce;D++){let Se=V[D],Ce=i.get(Se),ue=r.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ue=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ue,Ce.__webglTexture),F(ue,Se),be(I.__webglFramebuffer,b,Se,r.COLOR_ATTACHMENT0+D,ue,0),y(Se)&&E(ue)}t.unbindTexture()}else{let D=r.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(D=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(D,H.__webglTexture),F(D,v),v.mipmaps.length>0)for(let ce=0;ce<v.mipmaps.length;ce++)be(I.__webglFramebuffer[ce],b,v,r.COLOR_ATTACHMENT0,D,ce);else be(I.__webglFramebuffer,b,v,r.COLOR_ATTACHMENT0,D,0);y(v)?E(D):v.mipmaps.length>0&&r.texParameteri(D,r.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Me(b)},this.updateRenderTargetMipmap=function(b){let v=b.textures;for(let I=0,H=v.length;I<H;I++){let V=v[I];if(y(V)&&V.mipmapsAutoUpdate===!0){let W=S(b),le=i.get(V).__webglTexture;t.bindTexture(W,le),E(W),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(b){if(b.samples>0){if(_e(b)===!1){let v=b.textures,I=b.width,H=b.height,V=r.COLOR_BUFFER_BIT,W=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=i.get(b),D=v.length>1;if(D)for(let ce=0;ce<v.length;ce++)t.bindFramebuffer(r.FRAMEBUFFER,le.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,le.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ce=0;ce<v.length;ce++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(V|=r.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(V|=r.STENCIL_BUFFER_BIT)),D){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);let Se=i.get(v[ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Se,0)}r.blitFramebuffer(0,0,I,H,0,0,I,H,V,r.NEAREST),u===!0&&(Oe.length=0,Oe.push(r.COLOR_ATTACHMENT0+ce),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Oe.push(W),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),D)for(let ce=0;ce<v.length;ce++){t.bindFramebuffer(r.FRAMEBUFFER,le.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);let Se=i.get(v[ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,le.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,Se,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&u){let v=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[v])}}},this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=be,this.useMultisampledRTT=_e,this.dispose=function(){for(let b of p){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?te(v):q(v))}p.clear(),h.clear()}}function uy(r,e){return{convert:function(t,i=Pn){let n,a=nt.getTransfer(i);if(t===ci)return r.UNSIGNED_BYTE;if(t===fc)return r.UNSIGNED_SHORT_4_4_4_4;if(t===gc)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Ed)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===wd)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===Sd)return r.BYTE;if(t===Td)return r.SHORT;if(t===Ea)return r.UNSIGNED_SHORT;if(t===mc)return r.INT;if(t===on)return r.UNSIGNED_INT;if(t===Gi)return r.FLOAT;if(t===bi)return r.HALF_FLOAT;if(t===Ad)return r.ALPHA;if(t===Cd)return r.RGB;if(t===Vi)return r.RGBA;if(t===yr)return r.DEPTH_COMPONENT;if(t===ln)return r.DEPTH_STENCIL;if(t===Rd)return r.RED;if(t===_c)return r.RED_INTEGER;if(t===Rn)return r.RG;if(t===vc)return r.RG_INTEGER;if(t===yc)return r.RGBA_INTEGER;if(t===vo||t===yo||t===xo||t===bo)if(a===ct){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===vo)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===yo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===xo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===bo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===vo)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===yo)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===xo)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===bo)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===xc||t===bc||t===Mc||t===Sc){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===xc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===bc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Mc)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Sc)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Tc||t===Ec||t===wc||t===Ac||t===Cc||t===Mo||t===Rc){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===Tc||t===Ec)return a===ct?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===wc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(t===Ac)return n.COMPRESSED_R11_EAC;if(t===Cc)return n.COMPRESSED_SIGNED_R11_EAC;if(t===Mo)return n.COMPRESSED_RG11_EAC;if(t===Rc)return n.COMPRESSED_SIGNED_RG11_EAC}if(t===Pc||t===Ic||t===Lc||t===Nc||t===Dc||t===Uc||t===Oc||t===Fc||t===zc||t===Bc||t===kc||t===Gc||t===Vc||t===Hc){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===Pc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Ic)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Lc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Nc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Dc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Uc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Oc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Fc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===zc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Bc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===kc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Gc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Vc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Hc)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Wc||t===jc||t===Xc){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===Wc)return a===ct?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===jc)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Xc)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===qc||t===Yc||t===So||t===$c){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===qc)return n.COMPRESSED_RED_RGTC1_EXT;if(t===Yc)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===So)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===$c)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Cn?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new sa(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new vi({vertexShader:hy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends oi{constructor(e,t){super();let i=this,n=null,a=1,s=null,o="local-floor",u=1,l=null,c=null,h=null,m=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new Eu,f={},x=t.getContextAttributes(),y=null,E=null,S=[],M=[],P=new ve,C=null,O=null,U=new Dt;U.viewport=new lt;let X=new Dt;X.viewport=new lt;let B=[U,X],q=new uo,te=null,he=null;function re(F){let Z=M.indexOf(F.inputSource);if(Z===-1)return;let ee=S[Z];ee!==void 0&&(ee.update(F.inputSource,F.frame,l||s),ee.dispatchEvent({type:F.type,data:F.inputSource}))}function G(){n.removeEventListener("select",re),n.removeEventListener("selectstart",re),n.removeEventListener("selectend",re),n.removeEventListener("squeeze",re),n.removeEventListener("squeezestart",re),n.removeEventListener("squeezeend",re),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",Y);for(let F=0;F<S.length;F++){let Z=M[F];Z!==null&&(M[F]=null,S[F].disconnect(Z))}te=null,he=null,g.reset();for(let F in f)delete f[F];if(e.setRenderTarget(y),d=null,m=null,h=null,n=null,E=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(P.width,P.height,!1),O!==null){let F=O.camera;F.fov=O.fov,F.zoom=O.zoom,F.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}function Y(F){for(let Z=0;Z<F.removed.length;Z++){let ee=F.removed[Z],de=M.indexOf(ee);de>=0&&(M[de]=null,S[de].disconnect(ee))}for(let Z=0;Z<F.added.length;Z++){let ee=F.added[Z],de=M.indexOf(ee);if(de===-1){for(let ge=0;ge<S.length;ge++){if(ge>=M.length){M.push(ee),de=ge;break}if(M[ge]===null){M[ge]=ee,de=ge;break}}if(de===-1)break}let be=S[de];be&&be.connect(ee)}}function ie(F,Z){Z===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(Z.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let Z=S[F];return Z===void 0&&(Z=new ar,S[F]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(F){let Z=S[F];return Z===void 0&&(Z=new ar,S[F]=Z),Z.getGripSpace()},this.getHand=function(F){let Z=S[F];return Z===void 0&&(Z=new ar,S[F]=Z),Z.getHandSpace()},this.setFramebufferScaleFactor=function(F){a=F,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(n,t)),h},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(F){if(n=F,n!==null){if(y=e.getRenderTarget(),n.addEventListener("select",re),n.addEventListener("selectstart",re),n.addEventListener("selectend",re),n.addEventListener("squeeze",re),n.addEventListener("squeezestart",re),n.addEventListener("squeezeend",re),n.addEventListener("end",G),n.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,ee=null,de=null;x.depth&&(de=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=x.stencil?ln:yr,ee=x.stencil?Cn:on);let be={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};h=this.getBinding(),m=h.createProjectionLayer(be),n.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),E=new Gt(m.textureWidth,m.textureHeight,{format:Vi,type:ci,depthTexture:new ki(m.textureWidth,m.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Z={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(n,t,Z),n.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Gt(d.framebufferWidth,d.framebufferHeight,{format:Vi,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(u),l=null,s=await n.requestReferenceSpace(o),me.setContext(n),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(F){if(n===null)return;let Z=F.near,ee=F.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),q.near=X.near=U.near=Z,q.far=X.far=U.far=ee,te===q.near&&he===q.far||(n.updateRenderState({depthNear:q.near,depthFar:q.far}),te=q.near,he=q.far),q.layers.mask=6|F.layers.mask,U.layers.mask=-5&q.layers.mask,X.layers.mask=-3&q.layers.mask;let de=F.parent,be=q.cameras;ie(q,de);for(let ge=0;ge<be.length;ge++)ie(be[ge],de);q.projectionMatrix.copy(U.projectionMatrix),q.projectionMatrixInverse.copy(U.projectionMatrixInverse),O===null&&F.isPerspectiveCamera&&(O={camera:F,fov:F.fov,zoom:F.zoom}),(function(ge,pe,Me){Me===null?ge.matrix.copy(pe.matrixWorld):(ge.matrix.copy(Me.matrixWorld),ge.matrix.invert(),ge.matrix.multiply(pe.matrixWorld)),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.updateMatrixWorld(!0),ge.projectionMatrix.copy(pe.projectionMatrix),ge.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ge.isPerspectiveCamera&&(ge.fov=2*Sn*Math.atan(1/ge.projectionMatrix.elements[5]),ge.zoom=1)})(F,q,de)},this.getCamera=function(){return q},this.getFoveation=function(){if(m!==null||d!==null)return u},this.setFoveation=function(F){u=F,m!==null&&(m.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(F){return f[F]};let w=null,me=new gp;me.setAnimationLoop(function(F,Z){if(c=Z.getViewerPose(l||s),p=Z,c!==null){let ee=c.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let de=!1;ee.length!==q.cameras.length&&(q.cameras.length=0,de=!0);for(let ge=0;ge<ee.length;ge++){let pe=ee[ge],Me=null;if(d!==null)Me=d.getViewport(pe);else{let ne=h.getViewSubImage(m,pe);Me=ne.viewport,ge===0&&(e.setRenderTargetTextures(E,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(E))}let Oe=B[ge];Oe===void 0&&(Oe=new Dt,Oe.layers.enable(ge),Oe.viewport=new lt,B[ge]=Oe),Oe.matrix.fromArray(pe.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(pe.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Me.x,Me.y,Me.width,Me.height),ge===0&&(q.matrix.copy(Oe.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),de===!0&&q.cameras.push(Oe)}let be=n.enabledFeatures;if(be&&be.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let ge=h.getDepthInformation(ee[0]);ge&&ge.isValid&&ge.texture&&g.init(ge,n.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let ge=0;ge<ee.length;ge++){let pe=ee[ge].camera;if(pe){let Me=f[pe];Me||(Me=new sa,f[pe]=Me);let Oe=h.getCameraImage(pe);Me.sourceTexture=Oe}}}}for(let ee=0;ee<S.length;ee++){let de=M[ee],be=S[ee];de!==null&&be!==void 0&&be.update(de,Z,l||s)}w&&w(F,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),p=null}),this.setAnimationLoop=function(F){w=F},this.dispose=function(){}}},py=new je,Tp=new qe;function my(r,e){function t(n,a){n.matrixAutoUpdate===!0&&n.updateMatrix(),a.value.copy(n.matrix)}function i(n,a){n.opacity.value=a.opacity,a.color&&n.diffuse.value.copy(a.color),a.emissive&&n.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(n.map.value=a.map,t(a.map,n.mapTransform)),a.alphaMap&&(n.alphaMap.value=a.alphaMap,t(a.alphaMap,n.alphaMapTransform)),a.bumpMap&&(n.bumpMap.value=a.bumpMap,t(a.bumpMap,n.bumpMapTransform),n.bumpScale.value=a.bumpScale,a.side===Ft&&(n.bumpScale.value*=-1)),a.normalMap&&(n.normalMap.value=a.normalMap,t(a.normalMap,n.normalMapTransform),n.normalScale.value.copy(a.normalScale),a.side===Ft&&n.normalScale.value.negate()),a.displacementMap&&(n.displacementMap.value=a.displacementMap,t(a.displacementMap,n.displacementMapTransform),n.displacementScale.value=a.displacementScale,n.displacementBias.value=a.displacementBias),a.emissiveMap&&(n.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,n.emissiveMapTransform)),a.specularMap&&(n.specularMap.value=a.specularMap,t(a.specularMap,n.specularMapTransform)),a.alphaTest>0&&(n.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,u=s.envMapRotation;o&&(n.envMap.value=o,n.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(u)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&n.envMapRotation.value.premultiply(Tp),n.reflectivity.value=a.reflectivity,n.ior.value=a.ior,n.refractionRatio.value=a.refractionRatio),a.lightMap&&(n.lightMap.value=a.lightMap,n.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,n.lightMapTransform)),a.aoMap&&(n.aoMap.value=a.aoMap,n.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,a){a.color.getRGB(n.fogColor.value,cu(r)),a.isFog?(n.fogNear.value=a.near,n.fogFar.value=a.far):a.isFogExp2&&(n.fogDensity.value=a.density)},refreshMaterialUniforms:function(n,a,s,o,u){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?i(n,a):a.isMeshLambertMaterial?(i(n,a),a.envMap&&(n.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(i(n,a),(function(l,c){c.gradientMap&&(l.gradientMap.value=c.gradientMap)})(n,a)):a.isMeshPhongMaterial?(i(n,a),(function(l,c){l.specular.value.copy(c.specular),l.shininess.value=Math.max(c.shininess,1e-4)})(n,a),a.envMap&&(n.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(i(n,a),(function(l,c){l.metalness.value=c.metalness,c.metalnessMap&&(l.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,l.metalnessMapTransform)),l.roughness.value=c.roughness,c.roughnessMap&&(l.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,l.roughnessMapTransform)),c.envMap&&(l.envMapIntensity.value=c.envMapIntensity)})(n,a),a.isMeshPhysicalMaterial&&(function(l,c,h){l.ior.value=c.ior,c.diffuseRoughness>0&&(l.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(l.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,l.diffuseRoughnessMapTransform))),c.sheen>0&&(l.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),l.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(l.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,l.sheenColorMapTransform)),c.sheenRoughnessMap&&(l.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,l.sheenRoughnessMapTransform))),c.clearcoat>0&&(l.clearcoat.value=c.clearcoat,l.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(l.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,l.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(l.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Ft&&l.clearcoatNormalScale.value.negate())),c.dispersion>0&&(l.dispersion.value=c.dispersion),c.retroreflectivity>0&&(l.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(l.iridescence.value=c.iridescence,l.iridescenceIOR.value=c.iridescenceIOR,l.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,l.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(l.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,l.iridescenceMapTransform)),c.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),c.transmission>0&&(l.transmission.value=c.transmission,l.transmissionSamplerMap.value=h.texture,l.transmissionSamplerSize.value.set(h.width,h.height),c.transmissionMap&&(l.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,l.transmissionMapTransform)),l.thickness.value=c.thickness,c.thicknessMap&&(l.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=c.attenuationDistance,l.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(l.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(l.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=c.specularIntensity,l.specularColor.value.copy(c.specularColor),c.specularColorMap&&(l.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,l.specularColorMapTransform)),c.specularIntensityMap&&(l.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,l.specularIntensityMapTransform))})(n,a,u)):a.isMeshMatcapMaterial?(i(n,a),(function(l,c){c.matcap&&(l.matcap.value=c.matcap)})(n,a)):a.isMeshDepthMaterial?i(n,a):a.isMeshDistanceMaterial?(i(n,a),(function(l,c){let h=e.get(c).light;l.referencePosition.value.setFromMatrixPosition(h.matrixWorld),l.nearDistance.value=h.shadow.camera.near,l.farDistance.value=h.shadow.camera.far})(n,a)):a.isMeshNormalMaterial?i(n,a):a.isLineBasicMaterial?((function(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,c.map&&(l.map.value=c.map,t(c.map,l.mapTransform))})(n,a),a.isLineDashedMaterial&&(function(l,c){l.dashSize.value=c.dashSize,l.totalSize.value=c.dashSize+c.gapSize,l.scale.value=c.scale})(n,a)):a.isPointsMaterial?(function(l,c,h,m){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.size.value=c.size*h,l.scale.value=.5*m,c.map&&(l.map.value=c.map,t(c.map,l.uvTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,t(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)})(n,a,s,o):a.isSpriteMaterial?(function(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.rotation.value=c.rotation,c.map&&(l.map.value=c.map,t(c.map,l.mapTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,t(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)})(n,a):a.isShadowMaterial?(n.color.value.copy(a.color),n.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function fy(r,e,t,i){let n={},a={};function s(h,m,d,p){if((function(_,g,f,x){let y=_.value,E=g+"_"+f;if(Array.isArray(y)){x[E]===void 0&&(x[E]=[]);let S=x[E],M=!1;for(let P=0;P<y.length;P++)u(y[P],S,P)===!0&&(M=!0);return M}return u(y,x,E)})(h,m,d,p)===!0){let _=h.__offset,g=h.value;if(Array.isArray(g)){let f=0;for(let x=0;x<g.length;x++){let y=g[x],E=l(y,!0);o(y,h.__data,f),f+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else o(g,h.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,h.__data)}}function o(h,m,d){typeof h=="number"||typeof h=="boolean"?m[d]=h:h.isMatrix3?(m[d]=h.elements[0],m[d+1]=h.elements[1],m[d+2]=h.elements[2],m[d+3]=0,m[d+4]=h.elements[3],m[d+5]=h.elements[4],m[d+6]=h.elements[5],m[d+7]=0,m[d+8]=h.elements[6],m[d+9]=h.elements[7],m[d+10]=h.elements[8],m[d+11]=0):ArrayBuffer.isView(h)?m.set(h.subarray(0,m.length-d),d):h.toArray(m,d)}function u(h,m,d){if(m[d]===void 0)return typeof h=="number"||typeof h=="boolean"?m[d]=h:ArrayBuffer.isView(h)?m[d]=h.slice():m[d]=h.clone(),!0;{let p=m[d];if(typeof h=="number"||typeof h=="boolean"){if(p!==h)return m[d]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(p.equals(h)===!1)return p.copy(h),!0}}return!1}function l(h,m){let d={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(d.boundary=4,d.storage=4):h.isVector2?(d.boundary=8,d.storage=8):h.isVector3||h.isColor?(d.boundary=16,d.storage=12):h.isVector4?(d.boundary=16,d.storage=16):h.isMatrix3?(d.boundary=16,d.storage=48):h.isMatrix4?(d.boundary=16,d.storage=64):h.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(d.boundary=16,d.storage=h.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",h),m===!0&&(d.boundary=16,d.storage=16*Math.ceil(d.storage/16)),d}function c(h){let m=h.target;m.removeEventListener("dispose",c),r.deleteBuffer(n[m.id]),delete n[m.id],delete a[m.id]}return{bind:function(h,m){let d=m.program;i.uniformBlockBinding(h,d,n[h.id])},update:function(h,m){let d=n[h.id];d===void 0&&((function(g){let f=g.uniforms,x=0,y=16;for(let S=0,M=f.length;S<M;S++){let P=Array.isArray(f[S])?f[S]:[f[S]];for(let C=0,O=P.length;C<O;C++){let U=P[C],X=Array.isArray(U.value)?U.value:[U.value],B=Array.isArray(f[S])||Array.isArray(U.value),q=x;for(let he=0,re=X.length;he<re;he++){let G=l(X[he],B),Y=x%y,ie=Y%G.boundary,w=Y+ie;x+=ie,w!==0&&y-w<G.storage&&(x+=y-w),he===0&&(q=x),x+=G.storage}let te=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new te((x-q)/Float32Array.BYTES_PER_ELEMENT),U.__offset=q}}let E=x%y;E>0&&(x+=y-E),g.__size=x,g.__cache={}})(h),d=(function(g){let f=r.createBuffer(),x=g.__size,y=g.usage;return r.bindBuffer(r.UNIFORM_BUFFER,f),r.bufferData(r.UNIFORM_BUFFER,x,y),r.bindBuffer(r.UNIFORM_BUFFER,null),f})(h),n[h.id]=d,h.addEventListener("dispose",c));let p=m.program;i.updateUBOMapping(h,p);let _=e.render.frame;a[h.id]!==_&&((function(g){let f=n[g.id],x=g.uniforms,y=g.__cache;r.bindBuffer(r.UNIFORM_BUFFER,f);for(let E=0,S=x.length;E<S;E++){let M=x[E];if(Array.isArray(M))for(let P=0,C=M.length;P<C;P++)s(M[P],E,P,y);else s(M,E,0,y)}r.bindBuffer(r.UNIFORM_BUFFER,null)})(h),a[h.id]=_)},dispose:function(){for(let h in n)r.deleteBuffer(n[h]);n={},a={}}}}Tp.set(-1,0,0,0,1,0,0,0,1);var gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function _y(){return Mi===null&&(Mi=new sr(gy,16,16,Rn,bi),Mi.name="DFG_LUT",Mi.minFilter=Jt,Mi.magFilter=Jt,Mi.wrapS=go,Mi.wrapT=go,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var fp=class{constructor(e={}){let{canvas:t=Od(),context:i=null,depth:n=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1,outputBufferType:d=ci}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let _=d,g=new Set([yc,vc,_c]),f=new Set([ci,on,Ea,Cn,fc,gc]),x=new Uint32Array(4),y=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},S=null,M=null,P=[],C=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,X=!1,B=null,q=null,te=null,he=null;this._outputColorSpace=Jc;let re=0,G=0,Y=null,ie=-1,w=null,me=new lt,F=new lt,Z=null,ee=new Xe(0),de=0,be=t.width,ge=t.height,pe=1,Me=null,Oe=null,ne=new lt(0,0,be,ge),_e=new lt(0,0,be,ge),A=!1,$=new Bi,b=new ia,v=!1,I=!1,H=new je,V=new L,W=new lt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function ce(){return Y===null?pe:1}let Se,Ce,ue,ke,Ie,Le,at,$e,Ae,Ue,Ye,rt,ot,st,ut,Fe,Qe,Ke,xt,bt,mt,_t,ei,z=i;function Ei(T,k){return t.getContext(T,k)}try{let T={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Nn,!1),t.addEventListener("webglcontextrestored",Dn,!1),t.addEventListener("webglcontextcreationerror",Er,!1),z===null){let k="webgl2";if(z=Ei(k,T),z===null)throw Ei(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ln()}catch(T){throw t.removeEventListener("webglcontextlost",Nn,!1),t.removeEventListener("webglcontextrestored",Dn,!1),t.removeEventListener("webglcontextcreationerror",Er,!1),We("WebGLRenderer: "+T.message),T}function Ln(){Se=new R0(z),Se.init(),mt=new uy(z,Se),Ce=new b0(z,Se,e,mt),ue=new ly(z,Se),Ce.reversedDepthBuffer&&m&&ue.buffers.depth.setReversed(!0),q=z.createFramebuffer(),te=z.createFramebuffer(),he=z.createFramebuffer(),ke=new L0(z),Ie=new Yv,Le=new cy(z,Se,ue,Ie,Ce,mt,ke),at=new C0(U),$e=new Ff(z),_t=new y0(z,$e),Ae=new P0(z,$e,ke,_t),Ue=new D0(z,Ae,$e,_t,ke),Ke=new N0(z,Ce,Le),ut=new M0(Ie),Ye=new qv(U,at,Se,Ce,_t,ut),rt=new my(U,Ie),ot=new Kv,st=new iy(Se),Qe=new v0(U,at,ue,Ue,p,u),Fe=new oy(U,Ue,Ce),ei=new fy(z,ke,Ce,ue),xt=new x0(z,Se,ke),bt=new I0(z,Se,ke),ke.programs=Ye.programs,U.capabilities=Ce,U.extensions=Se,U.properties=Ie,U.renderLists=ot,U.shadowMap=Fe,U.state=ue,U.info=ke}_!==ci&&(O=new O0(_,t.width,t.height,o,n,a));let vt=new wu(U,z);function Nn(T){T.preventDefault(),Kr("WebGLRenderer: Context Lost."),X=!0}function Dn(){Kr("WebGLRenderer: Context Restored."),X=!1;let T=ke.autoReset,k=Fe.enabled,Q=Fe.autoUpdate,se=Fe.needsUpdate,ae=Fe.type;Ln(),ke.autoReset=T,Fe.enabled=k,Fe.autoUpdate=Q,Fe.needsUpdate=se,Fe.type=ae}function Er(T){We("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Na(T){let k=T.target;k.removeEventListener("dispose",Na),(function(Q){(function(se){let ae=Ie.get(se).programs;ae!==void 0&&(ae.forEach(function(Ee){Ye.releaseProgram(Ee)}),se.isShaderMaterial&&Ye.releaseShaderCache(se))})(Q),Ie.remove(Q)})(k)}function Da(T,k,Q,se){B!==null&&T.isNodeMaterial&&B.setObject(se,T),v===!0&&ut.setState(T,Q,!1),T.transparent===!0&&T.side===yi&&T.forceSinglePass===!1?(T.side=Ft,T.needsUpdate=!0,ji(T,k,se),T.side=gr,T.needsUpdate=!0,ji(T,k,se),T.side=yi):ji(T,k,se)}this.xr=vt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=Se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(T){T!==void 0&&(pe=T,this.setSize(be,ge,!1))},this.getSize=function(T){return T.set(be,ge)},this.setSize=function(T,k,Q=!0){vt.isPresenting?Be("WebGLRenderer: Can't change size while VR device is presenting."):(be=T,ge=k,t.width=Math.floor(T*pe),t.height=Math.floor(k*pe),Q===!0&&(t.style.width=T+"px",t.style.height=k+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,T,k))},this.getDrawingBufferSize=function(T){return T.set(be*pe,ge*pe).floor()},this.setDrawingBufferSize=function(T,k,Q){be=T,ge=k,pe=Q,t.width=Math.floor(T*Q),t.height=Math.floor(k*Q),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(_!==ci){if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(T||[])}else We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(T){return T.copy(me)},this.getViewport=function(T){return T.copy(ne)},this.setViewport=function(T,k,Q,se){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,k,Q,se),ue.viewport(me.copy(ne).multiplyScalar(ce()).round())},this.getScissor=function(T){return T.copy(_e)},this.setScissor=function(T,k,Q,se){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,k,Q,se),ue.scissor(F.copy(_e).multiplyScalar(ce()).round())},this.getScissorTest=function(){return A},this.setScissorTest=function(T){ue.setScissorTest(A=T)},this.setOpaqueSort=function(T){Me=T},this.setTransparentSort=function(T){Oe=T},this.getClearColor=function(T){return T.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,Q=!0){let se=0;if(T){let ae=!1;if(Y!==null){let Ee=Y.texture.format;ae=g.has(Ee)}if(ae){let Ee=Y.texture.type,ye=f.has(Ee),R=Qe.getClearColor(),N=Qe.getClearAlpha(),j=R.r,K=R.g,Te=R.b;ye?(x[0]=j,x[1]=K,x[2]=Te,x[3]=N,z.clearBufferuiv(z.COLOR,0,x)):(y[0]=j,y[1]=K,y[2]=Te,y[3]=N,z.clearBufferiv(z.COLOR,0,y))}else se|=z.COLOR_BUFFER_BIT}k&&(se|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(se|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&z.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Nn,!1),t.removeEventListener("webglcontextrestored",Dn,!1),t.removeEventListener("webglcontextcreationerror",Er,!1),Qe.dispose(),ot.dispose(),st.dispose(),Le.dispose(),Ie.dispose(),at.dispose(),Ue.dispose(),Ae.dispose(),_t.dispose(),ei.dispose(),Ye.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Ua),vt.removeEventListener("sessionend",Oa),wi.stop()},this.renderBufferDirect=function(T,k,Q,se,ae,Ee){k===null&&(k=le);let ye=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,R=(function(Re,Ge,He,Ne,ze){Ge.isScene!==!0&&(Ge=le),Le.resetTextureUnits();let Mt=Ge.fog,Do=Ne.isMeshStandardMaterial||Ne.isMeshLambertMaterial||Ne.isMeshPhongMaterial?Ge.environment:null,Rr=Y===null?U.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:nt.workingColorSpace,Pr=Ne.isMeshStandardMaterial||Ne.isMeshLambertMaterial&&!Ne.envMap||Ne.isMeshPhongMaterial&&!Ne.envMap,pi=at.get(Ne.envMap||Do,Pr),Un=Ne.vertexColors===!0&&!!He.attributes.color&&He.attributes.color.itemSize===4,Ai=!!He.attributes.tangent&&(!!Ne.normalMap||Ne.anisotropy>0),Uo=!!He.morphAttributes.position,On=!!He.morphAttributes.normal,$p=!!He.morphAttributes.color,Oo=xi;Ne.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(Oo=U.toneMapping));let Fu=He.morphAttributes.position||He.morphAttributes.normal||He.morphAttributes.color,Kp=Fu!==void 0?Fu.length:0,Ze=Ie.get(Ne),Ci=M.state.lights;if(v===!0&&(I===!0||Re!==w)){let ht=Re===w&&Ne.id===ie;ut.setState(Ne,Re,ht)}let ti=!1,Fo=!1;Ne.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Ci.state.version||ze.isBatchedMesh&&Ze.batching===!1?ti=!0:ze.isBatchedMesh||Ze.batching!==!0?ze.isBatchedMesh&&Ze.batchingColor===!0&&ze._colorsTexture===null||ze.isBatchedMesh&&Ze.batchingColor===!1&&ze._colorsTexture!==null||ze.isInstancedMesh&&Ze.instancing===!1?ti=!0:ze.isInstancedMesh||Ze.instancing!==!0?ze.isSkinnedMesh&&Ze.skinning===!1?ti=!0:ze.isSkinnedMesh||Ze.skinning!==!0?ze.isInstancedMesh&&Ze.instancingColor===!0&&ze.instanceColor===null||ze.isInstancedMesh&&Ze.instancingColor===!1&&ze.instanceColor!==null||ze.isInstancedMesh&&Ze.instancingMorph===!0&&ze.morphTexture===null||ze.isInstancedMesh&&Ze.instancingMorph===!1&&ze.morphTexture!==null||Ze.envMap!==pi||Ne.fog===!0&&Ze.fog!==Mt?ti=!0:Ze.numClippingPlanes===void 0||Ze.numClippingPlanes===ut.numPlanes&&Ze.numIntersection===ut.numIntersection?Ze.vertexAlphas!==Un||Ze.vertexTangents!==Ai||Ze.morphTargets!==Uo||Ze.morphNormals!==On||Ze.morphColors!==$p||Ze.morphTargetsCount!==Kp||Ze.numLightProbeGrids!==Fa(M.state.lightProbeGridArray)?ti=!0:Ze.outputColorSpace===Rr&&Ze.toneMapping===Oo||(Fo=!0):ti=!0:ti=!0:ti=!0:ti=!0:(ti=!0,Ze.__version=Ne.version);let qi=Ze.currentProgram;ti!==!0&&Fo!==!0||(qi=Fo===!0?(function(ht,qt,ii,Lr,Bu){let gn=Ie.get(ht),ku=gn.currentProgram.id+","+Lr+","+Bu,Nr=gn.programVariants.get(ku);return Nr===void 0?(Nr=ji(ht,qt,ii),gn.programVariants.set(ku,Nr)):(gn.currentProgram=Nr,gn.uniformsList=null,gn.outputColorSpace=Lr,gn.toneMapping=Bu),Nr})(Ne,Ge,ze,Rr,Oo):ji(Ne,Ge,ze),B&&Ne.isNodeMaterial&&B.onUpdateProgram(Ne,qi,Ze));let zu=!1,Ir=!1,zo=!1,ft=qi.getUniforms(),jt=Ze.uniforms;if(ue.useProgram(qi.program)&&(zu=!0,Ir=!0,zo=!0),Ne.id!==ie&&(ie=Ne.id,Ir=!0),zu||w!==Re){ue.buffers.depth.getReversed()&&Re.reversedDepth!==!0&&(Re._reversedDepth=!0,Re.updateProjectionMatrix()),ft.setValue(z,"projectionMatrix",Re.projectionMatrix),ft.setValue(z,"viewMatrix",Re.matrixWorldInverse);let ht=ft.map.cameraPosition;ht!==void 0&&ht.setValue(z,V.setFromMatrixPosition(Re.matrixWorld)),Ce.logarithmicDepthBuffer&&ft.setValue(z,"logDepthBufFC",2/(Math.log(Re.far+1)/Math.LN2)),(Ne.isMeshPhongMaterial||Ne.isMeshToonMaterial||Ne.isMeshLambertMaterial||Ne.isMeshBasicMaterial||Ne.isMeshStandardMaterial||Ne.isShaderMaterial)&&ft.setValue(z,"isOrthographic",Re.isOrthographicCamera===!0),w!==Re&&(w=Re,Ir=!0,zo=!0)}if(Ze.needsLights&&(Ci.state.sunShadowMap.length>0&&ft.setValue(z,"sunShadowMap",Ci.state.sunShadowMap,Le),Ci.state.directionalShadowMap.length>0&&ft.setValue(z,"directionalShadowMap",Ci.state.directionalShadowMap,Le),Ci.state.spotShadowMap.length>0&&ft.setValue(z,"spotShadowMap",Ci.state.spotShadowMap,Le),Ci.state.pointShadowMap.length>0&&ft.setValue(z,"pointShadowMap",Ci.state.pointShadowMap,Le)),ze.isSkinnedMesh){ft.setOptional(z,ze,"bindMatrix"),ft.setOptional(z,ze,"bindMatrixInverse");let ht=ze.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),ft.setValue(z,"boneTexture",ht.boneTexture,Le))}ze.isBatchedMesh&&(ft.setOptional(z,ze,"batchingTexture"),ft.setValue(z,"batchingTexture",ze._matricesTexture,Le),ft.setOptional(z,ze,"batchingIdTexture"),ft.setValue(z,"batchingIdTexture",ze._indirectTexture,Le),ft.setOptional(z,ze,"batchingColorTexture"),ze._colorsTexture!==null&&ft.setValue(z,"batchingColorTexture",ze._colorsTexture,Le));let Bo=He.morphAttributes;if(Bo.position===void 0&&Bo.normal===void 0&&Bo.color===void 0||Ke.update(ze,He,qi),(Ir||Ze.receiveShadow!==ze.receiveShadow)&&(Ze.receiveShadow=ze.receiveShadow,ft.setValue(z,"receiveShadow",ze.receiveShadow)),(Ne.isMeshStandardMaterial||Ne.isMeshLambertMaterial||Ne.isMeshPhongMaterial)&&Ne.envMap===null&&Ge.environment!==null&&(jt.envMapIntensity.value=Ge.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=_y()),Ir){if(ft.setValue(z,"toneMappingExposure",U.toneMappingExposure),Ze.needsLights&&(zt=zo,(Xt=jt).ambientLightColor.needsUpdate=zt,Xt.lightProbe.needsUpdate=zt,Xt.sunLights.needsUpdate=zt,Xt.sunLightShadows.needsUpdate=zt,Xt.directionalLights.needsUpdate=zt,Xt.directionalLightShadows.needsUpdate=zt,Xt.pointLights.needsUpdate=zt,Xt.pointLightShadows.needsUpdate=zt,Xt.spotLights.needsUpdate=zt,Xt.spotLightShadows.needsUpdate=zt,Xt.rectAreaLights.needsUpdate=zt,Xt.hemisphereLights.needsUpdate=zt),Mt&&Ne.fog===!0&&rt.refreshFogUniforms(jt,Mt),rt.refreshMaterialUniforms(jt,Ne,pe,ge,M.state.transmissionRenderTarget[Re.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let ht=E,qt=0;for(let ii of M.state.lightProbeGridArray)ii.texture!==null&&(ht.textures[qt]=ii.texture,ht.min[qt]=ii.boundingBox.min,ht.max[qt]=ii.boundingBox.max,ht.resolution[qt]=ii.resolution,qt++);for(let ii in ht)ht[ii].length=qt;jt.probesSH.value=ht.textures,jt.probesMin.value=ht.min,jt.probesMax.value=ht.max,jt.probesResolution.value=ht.resolution}xr.upload(z,Xi(Ze),jt,Le)}var Xt,zt;if(Ne.isShaderMaterial&&Ne.uniformsNeedUpdate===!0&&(xr.upload(z,Xi(Ze),jt,Le),Ne.uniformsNeedUpdate=!1),Ne.isSpriteMaterial&&ft.setValue(z,"center",ze.center),ft.setValue(z,"modelViewMatrix",ze.modelViewMatrix),ft.setValue(z,"normalMatrix",ze.normalMatrix),ft.setValue(z,"modelMatrix",ze.matrixWorld),Ne.uniformsGroups!==void 0){let ht=Ne.uniformsGroups;for(let qt=0,ii=ht.length;qt<ii;qt++){let Lr=ht[qt];ei.update(Lr,qi),ei.bind(Lr,qi)}}return qi})(T,k,Q,se,ae);ue.setMaterial(se,ye);let N=Q.index,j=1;if(se.wireframe===!0){if(N=Ae.getWireframeAttribute(Q),N===void 0)return;j=2}let K=Q.drawRange,Te=Q.attributes.position,J=K.start*j,De=(K.start+K.count)*j;Ee!==null&&(J=Math.max(J,Ee.start*j),De=Math.min(De,(Ee.start+Ee.count)*j)),N!==null?(J=Math.max(J,0),De=Math.min(De,N.count)):Te!=null&&(J=Math.max(J,0),De=Math.min(De,Te.count));let oe=De-J;if(oe<0||oe===1/0)return;let xe;_t.setup(ae,se,R,Q,N);let fe=xt;if(N!==null&&(xe=$e.get(N),fe=bt,fe.setIndex(xe)),ae.isMesh)se.wireframe===!0?(ue.setLineWidth(se.wireframeLinewidth*ce()),fe.setMode(z.LINES)):fe.setMode(z.TRIANGLES);else if(ae.isLine){let Re=se.linewidth;Re===void 0&&(Re=1),ue.setLineWidth(Re*ce()),ae.isLineSegments?fe.setMode(z.LINES):ae.isLineLoop?fe.setMode(z.LINE_LOOP):fe.setMode(z.LINE_STRIP)}else ae.isPoints?fe.setMode(z.POINTS):ae.isSprite&&fe.setMode(z.TRIANGLES);if(ae.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))fe.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Re=ae._multiDrawStarts,Ge=ae._multiDrawCounts,He=ae._multiDrawCount,Ne=N?$e.get(N).bytesPerElement:1,ze=Ie.get(se).currentProgram.getUniforms();for(let Mt=0;Mt<He;Mt++)ze.setValue(z,"_gl_DrawID",Mt),fe.render(Re[Mt]/Ne,Ge[Mt])}else if(ae.isInstancedMesh)fe.renderInstances(J,oe,ae.count);else if(Q.isInstancedBufferGeometry){let Re=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ge=Math.min(Q.instanceCount,Re);fe.renderInstances(J,oe,Ge)}else fe.render(J,oe)},this.compile=function(T,k,Q=null){Q===null&&(Q=T),B!==null&&B.renderStart(T,k,Q),M=st.get(Q),M.init(k),C.push(M),Q.traverseVisible(function(ae){ae.isLight&&ae.layers.test(k.layers)&&(M.pushLight(ae),ae.castShadow&&M.pushShadow(ae))}),T!==Q&&T.traverseVisible(function(ae){ae.isLight&&ae.layers.test(k.layers)&&(M.pushLight(ae),ae.castShadow&&M.pushShadow(ae))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),I=this.localClippingEnabled,v=ut.init(this.clippingPlanes,I),v===!0&&ut.setGlobalState(this.clippingPlanes,k),B!==null&&Fe.render(M.state.shadowsArray,Q,k);let se=new Set;return T.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ee=ae.material;if(Ee)if(Array.isArray(Ee))for(let ye=0;ye<Ee.length;ye++){let R=Ee[ye];Da(R,Q,k,ae),se.add(R)}else Da(Ee,Q,k,ae),se.add(Ee)}),M=C.pop(),B!==null&&B.renderEnd(),se},this.compileAsync=function(T,k,Q=null){let se=this.compile(T,k,Q);return new Promise(ae=>{function Ee(){se.forEach(function(ye){let R=Ie.get(ye).currentProgram;(R===void 0||R.isReady())&&se.delete(ye)}),se.size!==0?setTimeout(Ee,10):ae(T)}Se.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Wi=null;function Ua(){wi.stop()}function Oa(){wi.start()}let wi=new gp;function pn(T,k,Q,se){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Ee=k.isArrayCamera?b:$;if(!T.frustumCulled||T.intersectsFrustum(Ee)){se&&W.setFromMatrixPosition(T.matrixWorld).applyMatrix4(H);let ye=Ue.update(T),R=T.material;R.visible&&S.push(T,ye,R,Q,W.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Ee=k.isArrayCamera?b:$;if(!T.frustumCulled||T.intersectsFrustum(Ee)){let ye=Ue.update(T),R=T.material;if(se&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),W.copy(T.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),W.copy(ye.boundingSphere.center)),W.applyMatrix4(T.matrixWorld).applyMatrix4(H)),Array.isArray(R)){let N=ye.groups;for(let j=0,K=N.length;j<K;j++){let Te=N[j],J=R[Te.materialIndex];J&&J.visible&&S.push(T,ye,J,Q,W.z,Te,k)}}else R.visible&&S.push(T,ye,R,Q,W.z,null,k)}}}let ae=T.children;for(let Ee=0,ye=ae.length;Ee<ye;Ee++)pn(ae[Ee],k,Q,se)}function wr(T,k,Q,se){let{opaque:ae,transmissive:Ee,transparent:ye}=T;M.setupLightsView(Q),v===!0&&ut.setGlobalState(U.clippingPlanes,Q),se&&ue.viewport(me.copy(se)),ae.length>0&&di(ae,k,Q),Ee.length>0&&di(Ee,k,Q),ye.length>0&&di(ye,k,Q),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function mn(T,k,Q,se){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[se.id]===void 0){let Te=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[se.id]=new Gt(1,1,{generateMipmaps:!0,type:Te?bi:ci,minFilter:sn,samples:Math.max(4,Ce.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let ae=M.state.transmissionRenderTarget[se.id],Ee=se.viewport||me;ae.setSize(Ee.z*U.transmissionResolutionScale,Ee.w*U.transmissionResolutionScale);let ye=U.getRenderTarget(),R=U.getActiveCubeFace(),N=U.getActiveMipmapLevel();U.setRenderTarget(ae),U.getClearColor(ee),de=U.getClearAlpha(),de<1&&U.setClearColor(16777215,.5),U.clear(),D&&Qe.render(Q);let j=U.toneMapping;U.toneMapping=xi;let K=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),M.setupLightsView(se),v===!0&&ut.setGlobalState(U.clippingPlanes,se),di(T,Q,se),Le.updateMultisampleRenderTarget(ae),Le.updateRenderTargetMipmap(ae),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let J=0,De=k.length;J<De;J++){let oe=k[J],{object:xe,geometry:fe,material:Re,group:Ge}=oe;if(Re.side===yi&&xe.layers.test(se.layers)){let He=Re.side;Re.side=Ft,Re.needsUpdate=!0,fn(xe,Q,se,fe,Re,Ge),Re.side=He,Re.needsUpdate=!0,Te=!0}}Te===!0&&(Le.updateMultisampleRenderTarget(ae),Le.updateRenderTargetMipmap(ae))}U.setRenderTarget(ye,R,N),U.setClearColor(ee,de),K!==void 0&&(se.viewport=K),U.toneMapping=j}function di(T,k,Q){let se=k.isScene===!0?k.overrideMaterial:null;for(let ae=0,Ee=T.length;ae<Ee;ae++){let ye=T[ae],{object:R,geometry:N,group:j}=ye,K=ye.material;K.allowOverride===!0&&se!==null&&(K=se),R.layers.test(Q.layers)&&fn(R,k,Q,N,K,j)}}function fn(T,k,Q,se,ae,Ee){B!==null&&ae.isNodeMaterial&&B.setObject(T,ae),T.onBeforeRender(U,k,Q,se,ae,Ee),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ae.onBeforeRender(U,k,Q,se,T,Ee),ae.transparent===!0&&ae.side===yi&&ae.forceSinglePass===!1?(ae.side=Ft,ae.needsUpdate=!0,U.renderBufferDirect(Q,k,se,ae,T,Ee),ae.side=gr,ae.needsUpdate=!0,U.renderBufferDirect(Q,k,se,ae,T,Ee),ae.side=yi):U.renderBufferDirect(Q,k,se,ae,T,Ee),T.onAfterRender(U,k,Q,se,ae,Ee)}function Fa(T){let k=0;for(let Q of T)Q.texture!==null&&k++;return k}function ji(T,k,Q){k.isScene!==!0&&(k=le);let se=Ie.get(T),ae=M.state.lights,Ee=M.state.shadowsArray,ye=ae.state.version,R=Ye.getParameters(T,ae.state,Ee,k,Q,M.state.lightProbeGridArray),N=Ye.getProgramCacheKey(R),j=se.programs;se.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,se.fog=k.fog;let K=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;se.envMap=at.get(T.envMap||se.environment,K),se.envMapRotation=se.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,j===void 0&&(T.addEventListener("dispose",Na),j=new Map,se.programs=j,se.programVariants=new Map);let Te=j.get(N);if(Te!==void 0){if(se.currentProgram===Te&&se.lightsStateVersion===ye)return Ar(T,R),Te}else R.uniforms=Ye.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,Q,R),T.onBeforeCompile(R,U),Te=Ye.acquireProgram(R,N),j.set(N,Te),se.uniforms=R.uniforms;let J=se.uniforms;return(T.isShaderMaterial||T.isRawShaderMaterial)&&T.clipping!==!0||(J.clippingPlanes=ut.uniform),Ar(T,R),se.needsLights=(function(De){return De.isMeshLambertMaterial||De.isMeshToonMaterial||De.isMeshPhongMaterial||De.isMeshStandardMaterial||De.isShadowMaterial||De.isShaderMaterial&&De.lights===!0})(T),se.lightsStateVersion=ye,se.needsLights&&(J.ambientLightColor.value=ae.state.ambient,J.lightProbe.value=ae.state.probe,J.sunLights.value=ae.state.sun,J.sunLightShadows.value=ae.state.sunShadow,J.directionalLights.value=ae.state.directional,J.directionalLightShadows.value=ae.state.directionalShadow,J.spotLights.value=ae.state.spot,J.spotLightShadows.value=ae.state.spotShadow,J.rectAreaLights.value=ae.state.rectArea,J.ltc_1.value=ae.state.rectAreaLTC1,J.ltc_2.value=ae.state.rectAreaLTC2,J.pointLights.value=ae.state.point,J.pointLightShadows.value=ae.state.pointShadow,J.hemisphereLights.value=ae.state.hemi,J.sunShadowMatrix.value=ae.state.sunShadowMatrix,J.sunShadowCascade.value=ae.state.sunShadowCascade,J.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,J.spotLightMatrix.value=ae.state.spotLightMatrix,J.spotLightMap.value=ae.state.spotLightMap,J.pointShadowMatrix.value=ae.state.pointShadowMatrix),se.numLightProbeGrids=Fa(M.state.lightProbeGridArray),se.currentProgram=Te,se.uniformsList=null,Te}function Xi(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=xr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Ar(T,k){let Q=Ie.get(T);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function Cr(T){let k=Ie.get(T);return k.__readFormat===T.format&&k.__readType===T.type||(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Ce.textureFormatReadable(T.format),k.__typeReadable=Ce.textureTypeReadable(T.type)),k}wi.setAnimationLoop(function(T){Wi&&Wi(T)}),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(T){Wi=T,vt.setAnimationLoop(T),T===null?wi.stop():wi.start()},vt.addEventListener("sessionstart",Ua),vt.addEventListener("sessionend",Oa),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0)return void We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(X===!0)return;B!==null&&B.renderStart(T,k);let Q=vt.enabled===!0&&vt.isPresenting===!0,se=O!==null&&(Y===null||Q)&&O.begin(U,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),vt.enabled!==!0||vt.isPresenting!==!0||O!==null&&O.isCompositing()!==!1||(vt.cameraAutoUpdate===!0&&vt.updateCamera(k),k=vt.getCamera()),T.isScene===!0&&T.onBeforeRender(U,T,k,Y),M=st.get(T,C.length),M.init(k),M.state.textureUnits=Le.getTextureUnits(),C.push(M),H.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?b.setFromArrayCamera(k):$.setFromProjectionMatrix(H,nu,k.reversedDepth),I=this.localClippingEnabled,v=ut.init(this.clippingPlanes,I),S=ot.get(T,P.length),S.init(),P.push(S),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Ee=U.xr.getDepthSensingMesh();Ee!==null&&pn(Ee,k,-1/0,U.sortObjects)}pn(T,k,0,U.sortObjects),S.finish(),B!==null&&B.updateLights(M.state.lightsArray),U.sortObjects===!0&&S.sort(Me,Oe),D=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,D&&Qe.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),v===!0&&ut.beginShadows();let ae=M.state.shadowsArray;if(Fe.render(ae,T,k),v===!0&&ut.endShadows(),(se&&O.hasRenderPass())===!1){let Ee=S.opaque,ye=S.transmissive;if(M.setupLights(),k.isArrayCamera){let R=k.cameras;if(ye.length>0)for(let N=0,j=R.length;N<j;N++)mn(Ee,ye,T,R[N]);D&&Qe.render(T);for(let N=0,j=R.length;N<j;N++){let K=R[N];wr(S,T,K,K.viewport)}}else ye.length>0&&mn(Ee,ye,T,k),D&&Qe.render(T),wr(S,T,k)}Y!==null&&G===0&&(Le.updateMultisampleRenderTarget(Y),Le.updateRenderTargetMipmap(Y)),se&&O.end(U),T.isScene===!0&&T.onAfterRender(U,T,k),_t.resetDefaultState(),ie=-1,w=null,C.pop(),C.length>0?(M=C[C.length-1],Le.setTextureUnits(M.state.textureUnits),v===!0&&ut.setGlobalState(U.clippingPlanes,M.state.camera)):M=null,P.pop(),S=P.length>0?P[P.length-1]:null,B!==null&&B.renderEnd()},this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,k,Q){let se=Ie.get(T);se.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Ie.get(T.texture).__webglTexture=k,Ie.get(T.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:Q,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let Q=Ie.get(T);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,Q=0){Y=T,re=k,G=Q;let se=null,ae=!1,Ee=!1;if(T){let ye=Ie.get(T);if(ye.__useDefaultFramebuffer!==void 0)return ue.bindFramebuffer(z.FRAMEBUFFER,ye.__webglFramebuffer),me.copy(T.viewport),F.copy(T.scissor),Z=T.scissorTest,ue.viewport(me),ue.scissor(F),ue.setScissorTest(Z),void(ie=-1);if(ye.__webglFramebuffer===void 0)Le.setupRenderTarget(T);else if(ye.__hasExternalTextures)Le.rebindTextures(T,Ie.get(T.texture).__webglTexture,Ie.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let j=T.depthTexture;if(ye.__boundDepthTexture!==j){if(j!==null&&Ie.has(j)&&(T.width!==j.image.width||T.height!==j.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(T)}}let R=T.texture;(R.isData3DTexture||R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Ee=!0);let N=Ie.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(se=Array.isArray(N[k])?N[k][Q]:N[k],ae=!0):se=T.samples>0&&Le.useMultisampledRTT(T)===!1?Ie.get(T).__webglMultisampledFramebuffer:Array.isArray(N)?N[Q]:N,me.copy(T.viewport),F.copy(T.scissor),Z=T.scissorTest}else me.copy(ne).multiplyScalar(pe).floor(),F.copy(_e).multiplyScalar(pe).floor(),Z=A;if(Q!==0&&(se=q),ue.bindFramebuffer(z.FRAMEBUFFER,se)&&ue.drawBuffers(T,se),ue.viewport(me),ue.scissor(F),ue.setScissorTest(Z),ae){let ye=Ie.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,ye.__webglTexture,Q)}else if(Ee){let ye=k;for(let R=0;R<T.textures.length;R++){let N=Ie.get(T.textures[R]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+R,N.__webglTexture,Q,ye)}}else if(T!==null&&Q!==0){let ye=Ie.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ye.__webglTexture,Q)}ie=-1},this.readRenderTargetPixels=function(T,k,Q,se,ae,Ee,ye,R=0){if(!T||!T.isWebGLRenderTarget)return void We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let N=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(N=N[ye],Array.isArray(N)&&(N=N[0])),N){ue.bindFramebuffer(z.FRAMEBUFFER,N);try{let j=T.textures[R],K=j.format,Te=j.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+R);let J=Cr(j);if(J.__formatReadable===!1)return void We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(J.__typeReadable===!1)return void We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");k>=0&&k<=T.width-se&&Q>=0&&Q<=T.height-ae&&z.readPixels(k,Q,se,ae,mt.convert(K),mt.convert(Te),Ee)}finally{let j=Y!==null?Ie.get(Y).__webglFramebuffer:null;ue.bindFramebuffer(z.FRAMEBUFFER,j)}}},this.readRenderTargetPixelsAsync=async function(T,k,Q,se,ae,Ee,ye,R=0){if(!T||!T.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let N=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(N=N[ye],Array.isArray(N)&&(N=N[0])),N){if(k>=0&&k<=T.width-se&&Q>=0&&Q<=T.height-ae){ue.bindFramebuffer(z.FRAMEBUFFER,N);let j=T.textures[R],K=j.format,Te=j.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+R);let J=Cr(j);if(J.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(J.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,De),z.bufferData(z.PIXEL_PACK_BUFFER,Ee.byteLength,z.STREAM_READ),z.readPixels(k,Q,se,ae,mt.convert(K),mt.convert(Te),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let oe=Y!==null?Ie.get(Y).__webglFramebuffer:null;ue.bindFramebuffer(z.FRAMEBUFFER,oe);let xe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await zd(z,xe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,De),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ee),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(De),z.deleteSync(xe),Ee}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,k=null,Q=0){let se=Math.pow(2,-Q),ae=Math.floor(T.image.width*se),Ee=Math.floor(T.image.height*se),ye=k!==null?k.x:0,R=k!==null?k.y:0;Le.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,ye,R,ae,Ee),ue.unbindTexture()},this.copyTextureToTexture=function(T,k,Q=null,se=null,ae=0,Ee=0){let ye,R,N,j,K,Te,J,De,oe,xe=T.isCompressedTexture?T.mipmaps[Ee]:T.image;if(Q!==null)ye=Q.max.x-Q.min.x,R=Q.max.y-Q.min.y,N=Q.isBox3?Q.max.z-Q.min.z:1,j=Q.min.x,K=Q.min.y,Te=Q.isBox3?Q.min.z:0;else{let pi=Math.pow(2,-ae);ye=Math.floor(xe.width*pi),R=Math.floor(xe.height*pi),N=T.isDataArrayTexture?xe.depth:T.isData3DTexture?Math.floor(xe.depth*pi):1,j=0,K=0,Te=0}se!==null?(J=se.x,De=se.y,oe=se.z):(J=0,De=0,oe=0);let fe=mt.convert(k.format),Re=mt.convert(k.type),Ge;k.isData3DTexture?(Le.setTexture3D(k,0),Ge=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Le.setTexture2DArray(k,0),Ge=z.TEXTURE_2D_ARRAY):(Le.setTexture2D(k,0),Ge=z.TEXTURE_2D),ue.activeTexture(z.TEXTURE0),ue.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),ue.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ue.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let He=ue.getParameter(z.UNPACK_ROW_LENGTH),Ne=ue.getParameter(z.UNPACK_IMAGE_HEIGHT),ze=ue.getParameter(z.UNPACK_SKIP_PIXELS),Mt=ue.getParameter(z.UNPACK_SKIP_ROWS),Do=ue.getParameter(z.UNPACK_SKIP_IMAGES);ue.pixelStorei(z.UNPACK_ROW_LENGTH,xe.width),ue.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xe.height),ue.pixelStorei(z.UNPACK_SKIP_PIXELS,j),ue.pixelStorei(z.UNPACK_SKIP_ROWS,K),ue.pixelStorei(z.UNPACK_SKIP_IMAGES,Te);let Rr=T.isDataArrayTexture||T.isData3DTexture,Pr=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let pi=Ie.get(T),Un=Ie.get(k),Ai=Ie.get(pi.__renderTarget),Uo=Ie.get(Un.__renderTarget);ue.bindFramebuffer(z.READ_FRAMEBUFFER,Ai.__webglFramebuffer),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,Uo.__webglFramebuffer);for(let On=0;On<N;On++)Rr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ie.get(T).__webglTexture,ae,Te+On),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ie.get(k).__webglTexture,Ee,oe+On)),z.blitFramebuffer(j,K,j+ye,K+R,J,De,J+ye,De+R,z.DEPTH_BUFFER_BIT,z.NEAREST);ue.bindFramebuffer(z.READ_FRAMEBUFFER,null),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ae!==0||T.isRenderTargetTexture||Ie.has(T)){let pi=Ie.get(T),Un=Ie.get(k);ue.bindFramebuffer(z.READ_FRAMEBUFFER,te),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,he);for(let Ai=0;Ai<N;Ai++)Rr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pi.__webglTexture,ae,Te+Ai):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pi.__webglTexture,ae),Pr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Un.__webglTexture,Ee,oe+Ai):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Un.__webglTexture,Ee),ae!==0?z.blitFramebuffer(j,K,j+ye,K+R,J,De,J+ye,De+R,z.COLOR_BUFFER_BIT,z.NEAREST):Pr?z.copyTexSubImage3D(Ge,Ee,J,De,oe+Ai,j,K,ye,R):z.copyTexSubImage2D(Ge,Ee,J,De,j,K,ye,R);ue.bindFramebuffer(z.READ_FRAMEBUFFER,null),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Pr?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Ge,Ee,J,De,oe,ye,R,N,fe,Re,xe.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Ge,Ee,J,De,oe,ye,R,N,fe,xe.data):z.texSubImage3D(Ge,Ee,J,De,oe,ye,R,N,fe,Re,xe):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ee,J,De,ye,R,fe,Re,xe.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ee,J,De,xe.width,xe.height,fe,xe.data):z.texSubImage2D(z.TEXTURE_2D,Ee,J,De,ye,R,fe,Re,xe);ue.pixelStorei(z.UNPACK_ROW_LENGTH,He),ue.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ne),ue.pixelStorei(z.UNPACK_SKIP_PIXELS,ze),ue.pixelStorei(z.UNPACK_SKIP_ROWS,Mt),ue.pixelStorei(z.UNPACK_SKIP_IMAGES,Do),Ee===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Ge),ue.unbindTexture()},this.initRenderTarget=function(T){Ie.get(T).__webglFramebuffer===void 0&&Le.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Le.setTextureCube(T,0):T.isData3DTexture?Le.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Le.setTexture2DArray(T,0):Le.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){re=0,G=0,Y=null,ue.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nu}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Io={metal:"duro",vidrio:"duro",porcelana:"duro",plastico:"duro",madera:"duro",hule:"blando",papel:"blando",tela:"blando",granos:"blando",agua:"fluido",gas:"fluido",fuego:"fuego",cerillo:"fuego",pantalla:"pantalla"},Hi={"golpe suave":{clase:"efecto",prioridad:2,cada:120},golpe:{clase:"efecto",prioridad:3,cada:120},clic:{clase:"efecto",prioridad:3,cada:90},tocar:{clase:"efecto",prioridad:1,cada:90},raspar:{clase:"efecto",prioridad:3,cada:200},encender:{clase:"efecto",prioridad:4,cada:300},apagar:{clase:"efecto",prioridad:3,cada:300},gotear:{clase:"efecto",prioridad:2,cada:150},burbuja:{clase:"efecto",prioridad:1,cada:120},chapotear:{clase:"efecto",prioridad:2,cada:200},derramar:{clase:"efecto",prioridad:3,cada:300},crujir:{clase:"efecto",prioridad:4,cada:300},romper:{clase:"efecto",prioridad:5,cada:500},doblar:{clase:"efecto",prioridad:2,cada:150},estirar:{clase:"efecto",prioridad:2,cada:150},apretar:{clase:"efecto",prioridad:2,cada:150},sacudir:{clase:"efecto",prioridad:2,cada:200},aviso:{clase:"aviso",prioridad:5,cada:300},girar:{clase:"continuo",prioridad:1,cada:0},deslizar:{clase:"continuo",prioridad:1,cada:0},frotar:{clase:"continuo",prioridad:1,cada:0},verter:{clase:"continuo",prioridad:2,cada:0},burbujear:{clase:"continuo",prioridad:1,cada:0},sisear:{clase:"continuo",prioridad:2,cada:0},arder:{clase:"continuo",prioridad:1,cada:0}},vy=4,yy=2,Ep=500,xy=.02,by=1.5,Au=r=>r.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim().replace(/\s+/g," ");function cn(r){let[e,t]=typeof r=="string"?r.split("·").map(Au):[Au(r?.material||""),Au(r?.accion||"")];if(!Io[e])throw new Error(`Caquiztli: material desconocido «${e}» (en «${typeof r=="string"?r:JSON.stringify(r)}»). Hay: ${Object.keys(Io).join(", ")}`);if(!Hi[t])throw new Error(`Caquiztli: acción desconocida «${t}» (en «${typeof r=="string"?r:JSON.stringify(r)}»). Hay: ${Object.keys(Hi).join(", ")}`);return{material:e,accion:t}}var My=r=>Hi[r]?.clase||"efecto";function Sy(r){let e=2166136261;for(let t=0;t<r.length;t++)e^=r.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}function Ty(r,e){return e.accion!==r.accion?-1:e.material===r.material?4:Io[e.material]===Io[r.material]?2:0}function Ey(r,e){let t=null,i=-1,n=-1;for(let a of e){let s=Ty(r,a);if(s<0)continue;let o=Sy(r.material+"|"+r.accion+"|"+a.archivo);(s>i||s===i&&o>n)&&(t=a,i=s,n=o)}return t?{s:t,p:i}:null}function wp(r,e,t=[]){let i=new Set(t),n=e.filter(o=>!i.has(o.archivo)),a={},s={};for(let o of Object.keys(r).sort()){let u=cn(r[o]),l=Ey(u,n);a[o]=l?{archivo:l.s.archivo,material:u.material,accion:u.accion,clase:My(u.accion),puntos:l.p,comparte:!1}:null,l&&(s[l.s.archivo]=(s[l.s.archivo]||0)+1)}for(let o of Object.values(a))o&&(o.comparte=s[o.archivo]>1);return a}function Ap({reloj:r,encendido:e=()=>!0}){let t=[],i=[],n={},a=[],s={},o={},u=null,l=()=>null,c=new Map,h=()=>{let p=null;try{p=l()??null}catch{}return p!==null&&c.set(p,r()),p},m=p=>{let _=h();p.paso=_;let g=[...c].filter(([f,x])=>f!==_&&p.t-x<=by).map(([f])=>f);return g.length&&(p.recientes=g),t.push(p),t.length>Ep&&t.splice(0,t.length-Ep),p},d=p=>{for(let _=i.length-1;_>=0;_--)i[_].fin<=p&&i.splice(_,1);for(;u&&u.fin<=p;){u=null;let _=a.shift();_&&(u={..._,fin:Math.max(p,_.desde)+_.dura},m({t:p,evento:_.evento,clase:"aviso",sonido:_.sonido,sono:!0,motivo:"en_cola"}),_.alSonar?.())}};return{pedir(p,{sonido:_,accion:g,dura:f=.3,cada:x,declarado:y=!0,alSonar:E}){let S=r(),M=Hi[g]||Hi.golpe,P=M.clase;d(S);let C={t:S,evento:p,clase:P,sonido:_,sono:!1,motivo:null};if(!y)return C.motivo="no_declarado",m(C);if(!_)return C.motivo="sin_sonido",m(C);if(!e())return C.motivo="apagado",m(C);if(P==="continuo"){let U=s[p];return s[p]=S,C.sono=!0,U!==void 0&&S-U<.25?C:m(C)}let O=(x??M.cada)/1e3;if(n[p]!==void 0&&S-n[p]<O)return C.motivo="repetido",m(C);if(P==="aviso")return u?a.length>=yy?(C.motivo="cola_llena",m(C)):(a.push({evento:p,sonido:_,dura:f,desde:S,alSonar:E}),n[p]=S,C.motivo="espera",m(C)):(u={evento:p,fin:S+f},n[p]=S,C.sono=!0,m(C));if(i.length>=vy){let U=0;for(let X=1;X<i.length;X++)i[X].prioridad<i[U].prioridad&&(U=X);if(i[U].prioridad>=M.prioridad)return C.motivo="lleno",m(C);m({t:S,evento:i[U].evento,clase:"efecto",sonido:i[U].sonido,sono:!1,motivo:"cortado"}),i.splice(U,1)}return i.push({evento:p,sonido:_,prioridad:M.prioridad,fin:S+f}),n[p]=S,C.sono=!0,m(C)},nivel(p,{sonido:_,accion:g,nivel:f}){let x=r(),y=Number.isFinite(f)?Math.min(1,Math.max(0,f)):0,E=o[p]||0,S=Hi[g]?.clase||"continuo",M=y>xy;if(o[p]=M?y:0,M&&!E){let P={t:x,evento:p,clase:S,sonido:_,sono:!1,motivo:null,nivel:+y.toFixed(3)};_?e()?P.sono=!0:P.motivo="apagado":P.motivo="sin_sonido",m(P)}else!M&&E&&m({t:x,evento:p,clase:S,sonido:_,sono:!1,motivo:"termina",nivel:0});return M&&_&&e()?y:0},ponerPaso(p){l=typeof p=="function"?p:()=>null},marcarPaso(){h()},sonando(){return d(r()),{efectos:i.length,aviso:u?.evento||null,cola:a.length}},registro:()=>t.slice(),vaciar(){t=[]}}}function Cp(r,e,t,i,n){let[a,s,o,u]=i,l=Number.isFinite(e)?e:0,c=o===a?l>=o?1:0:Math.min(1,Math.max(0,(l-a)/(o-a))),h=s+(u-s)*c;if(n==="continuo")return{nivel:Math.min(1,Math.max(0,h)),golpes:0};if(!(h>0)||!(t>0))return r.acum=0,{nivel:0,golpes:0};r.acum+=Math.min(h*t,4);let m=Math.floor(r.acum+1e-9);return r.acum=Math.max(0,r.acum-m),{nivel:0,golpes:m}}var Zt={"microscopio/macro.gira":"metal · girar","microscopio/micro.gira":"metal · girar","microscopio/revolver.encaja":"metal · clic","microscopio/revolver.gira":"metal · girar","microscopio/carro.desliza":"metal · deslizar","microscopio/pinza.cierra":"metal · golpe","microscopio/interruptor.cambia":"plastico · clic","microscopio/luz.gira":"plastico · girar","microscopio/diafragma.desliza":"metal · deslizar","microscopio/laminilla.toca":"vidrio · golpe suave","microscopio/objetivo.cruje":"vidrio · crujir","microscopio/aceite.gotea":"agua · gotear","microscopio/gotero.asienta":"hule · golpe suave","microscopio/papel.toma":"papel · golpe suave","microscopio/papel.frota":"papel · frotar","estereoscopio/enfoque.gira":"plastico · girar","estereoscopio/selector.encaja":"plastico · clic","estereoscopio/tubos.desliza":"plastico · deslizar","estereoscopio/dioptrias.gira":"plastico · girar","estereoscopio/interruptor.cambia":"hule · clic","estereoscopio/placa.asienta":"plastico · golpe suave","estereoscopio/pinzas.cierra":"metal · golpe","mechero/cerillo.sale":"madera · deslizar","mechero/cerillo.raspa":"cerillo · raspar","mechero/cerillo.prende":"cerillo · encender","mechero/cerillo.cae":"madera · golpe suave","mechero/llave.gira":"metal · girar","mechero/llave.tope":"metal · golpe","mechero/collarin.gira":"metal · girar","mechero/collarin.tope":"metal · golpe","mechero/flama.enciende":"fuego · encender","mechero/flama.llamarada":"fuego · encender","mechero/flama.cala":"fuego · encender","mechero/manguera.desliza":"hule · deslizar","mechero/manguera.revisa":"hule · golpe suave","mechero/manguera.conecta":"hule · golpe suave","mechero/manguera.saca":"hule · golpe suave","mechero/fuga.sisea":"gas · sisear","mechero/sonda.mueve":"metal · clic","mechero/pinzas-crisol.cierra":"metal · golpe","mechero/capsula.asienta":"porcelana · golpe suave","mechero/capsula.cae":"porcelana · golpe","mechero/capsula.limpia":"papel · frotar","mechero/pinza-madera.cierra":"madera · golpe","mechero/pinza-madera.suelta":"madera · golpe suave","mechero/tubo.sale":"vidrio · golpe suave","mechero/tubo.asienta":"vidrio · golpe suave","mechero/tubo.hierve":"agua · burbujear","mechero/tubo.proyecta":"agua · burbuja","mechero/error.avisa":"pantalla · aviso","mechero/preparar.marca":"pantalla · tocar","mechero/gas.sale":"gas · sisear","mechero/flama.arde":"fuego · arder","mechero/alambre.chasquea":"metal · clic","separacion/error.avisa":"pantalla · aviso","separacion/pesa.encaja":"metal · clic","separacion/cuchara.toma":"granos · crujir","separacion/polvo.cae":"granos · verter","separacion/polvo.recoge":"granos · crujir","separacion/papel.vacia":"granos · verter","separacion/papel.llega":"papel · golpe suave","separacion/papel.dobla":"papel · doblar","separacion/papel.embudo":"papel · golpe suave","separacion/papel.moja":"agua · gotear","separacion/papel.tira":"papel · golpe suave","separacion/piseta.chorrea":"agua · verter","separacion/piseta.asienta":"plastico · golpe suave","separacion/probeta.asienta":"vidrio · golpe suave","separacion/probeta.tira":"agua · derramar","separacion/vaso.asienta":"vidrio · golpe suave","separacion/agua.vierte":"agua · verter","separacion/filtro.gota":"agua · gotear","separacion/agitador.mueve":"vidrio · frotar","separacion/agitador.guia":"vidrio · golpe suave","separacion/tela.pone":"metal · golpe suave","separacion/capsula.asienta":"porcelana · golpe suave","separacion/capsula.hierve":"agua · burbujear","separacion/capsula.rompe":"porcelana · romper","separacion/sal.chisporrotea":"granos · crujir","separacion/pinzas.cierra":"metal · golpe","separacion/pinzas.borde":"metal · golpe suave","balanza/pesa.desliza":"metal · deslizar","balanza/pesa.diente":"metal · clic","balanza/pesa.encaja":"metal · clic","balanza/perilla.gira":"metal · girar","balanza/perilla.tope":"metal · golpe","balanza/fiel.tope":"metal · golpe","balanza/muestra.pone":"metal · golpe suave","balanza/muestra.quita":"metal · golpe suave","balanza/recipiente.pone":"vidrio · golpe suave","balanza/base.asienta":"metal · golpe suave","balanza/base.golpe":"metal · golpe","balanza/base.recarga":"metal · golpe","balanza/base.cruje":"metal · crujir","balanza/pano.frota":"tela · frotar","termometro/agua.sirve":"agua · chapotear","termometro/agua.hierve":"agua · burbujear","termometro/agua.chasquea":"agua · burbuja","termometro/vaso.cambia":"vidrio · golpe suave","termometro/vaso.estrella":"vidrio · romper","termometro/termometro.asienta":"vidrio · golpe suave","termometro/termometro.sumerge":"agua · chapotear","termometro/termometro.fondo":"vidrio · golpe suave","termometro/termometro.estrella":"vidrio · romper","termometro/pinza.diente":"metal · clic","termometro/pinza.abajo":"metal · golpe","termometro/lectura.paralaje":"pantalla · aviso","termometro/minuto.marca":"pantalla · tocar","dinamometro/objeto.cuelga":"metal · estirar","dinamometro/objeto.platillo":"metal · golpe suave","dinamometro/objeto.mesa":"metal · golpe suave","dinamometro/resorte.suelta":"metal · estirar","dinamometro/resorte.tope":"metal · golpe","dinamometro/fiel.tope":"metal · golpe","dinamometro/tuerca.diente":"metal · clic","dinamometro/pesa.encaja":"metal · clic","dinamometro/pesa.diente":"metal · clic","dinamometro/error.avisa":"pantalla · aviso","dinamometro/respuesta.bien":"pantalla · tocar","ollin/vaso.hierve":"agua · burbujear","probeta/agua.vierte":"agua · verter","probeta/gota.cae":"agua · gotear","probeta/agua.derrama":"agua · derramar","probeta/probeta.inclina":"vidrio · deslizar","probeta/probeta.asienta":"vidrio · golpe suave","probeta/probeta.rompe":"vidrio · romper","probeta/solido.golpea":"vidrio · golpe","probeta/solido.resbala":"vidrio · golpe suave","probeta/solido.sale":"vidrio · golpe suave","probeta/protector.cambia":"plastico · golpe suave","probeta/error.avisa":"pantalla · aviso","ph/gotero.asienta":"vidrio · golpe suave","ph/gota.cae":"agua · gotear","ph/pipeta.carga":"agua · gotear","ph/envase.abre":"plastico · clic","ph/envase.cierra":"plastico · clic","ph/tira.sale":"papel · golpe suave","ph/tira.sumerge":"agua · chapotear","ph/carta.marca":"papel · golpe suave","ph/mezcla.burbujea":"agua · burbujear","ph/frascos.repone":"vidrio · golpe suave","ph/vaso.lava":"agua · verter","ph/tabla.anota":"pantalla · tocar","ph/error.avisa":"pantalla · aviso","clasifica/ficha.abre":"papel · golpe suave","clasifica/tarjeta.elige":"papel · golpe suave","clasifica/tarjeta.pone":"papel · golpe suave","clasifica/euglena.llega":"papel · golpe suave","clasifica/foto.observa":"pantalla · tocar","clasifica/criterio.cambia":"pantalla · tocar","clasifica/rama.elige":"pantalla · tocar","clasifica/arbol.une":"pantalla · tocar","clasifica/arbol.separa":"pantalla · tocar","clasifica/arbol.compara":"pantalla · tocar","clasifica/vista.cambia":"pantalla · tocar","clasifica/respuesta.bien":"pantalla · tocar","clasifica/respuesta.mal":"pantalla · aviso","clasifica/error.avisa":"pantalla · aviso","vacunas/agente.abre":"papel · golpe suave","vacunas/tarjeta.elige":"papel · golpe suave","vacunas/tarjeta.pone":"papel · golpe suave","vacunas/antibiotico.da":"plastico · sacudir","vacunas/micro.abre":"pantalla · tocar","vacunas/micro.encuentra":"pantalla · tocar","vacunas/electronico.ve":"pantalla · tocar","vacunas/vacunados.cambia":"pantalla · tocar","vacunas/prediccion.elige":"pantalla · tocar","vacunas/brote.suelta":"pantalla · tocar","vacunas/contagio.cuenta":"pantalla · tocar","vacunas/brote.termina":"pantalla · tocar","vacunas/conclusion.anota":"pantalla · tocar","vacunas/vista.cambia":"pantalla · tocar","vacunas/respuesta.bien":"pantalla · tocar","vacunas/respuesta.mal":"pantalla · aviso","vacunas/error.avisa":"pantalla · aviso","unidad-lo-vivo-de-cerca/foto.enfoca":"pantalla · tocar","unidad-lo-vivo-de-cerca/respuesta.bien":"pantalla · tocar","unidad-lo-vivo-de-cerca/pagina.guarda":"papel · golpe suave","sub-celula-vegetal/gota.cae":"agua · gotear","sub-celula-vegetal/gotero.asienta":"vidrio · golpe suave","sub-celula-vegetal/papel.sale":"papel · golpe suave","sub-celula-vegetal/pagina.guarda":"papel · golpe suave","sub-celula-vegetal/micrometrico.gira":"metal · girar","sub-celula-vegetal/revolver.cae":"metal · clic"};var wy=[["kit/sonidos/anillo-dioptrias","plastico","girar","estereoscopio/dioptrias",2.9],["kit/sonidos/boton-luz","hule","clic","estereoscopio/interruptor",2.9],["kit/sonidos/carro","metal","deslizar","microscopio/carro",2.9],["kit/sonidos/cremallera","plastico","girar","estereoscopio/enfoque",2.9],["kit/sonidos/flama","fuego","arder","mechero/flama",34.1],["kit/sonidos/hervor","agua","burbujear","termometro/hervor",26.4],["kit/sonidos/interruptor-balancin","plastico","clic","microscopio/interruptor",2.5],["kit/sonidos/palanca-diafragma","metal","deslizar","microscopio/diafragma",2.9],["kit/sonidos/perilla-luz","plastico","girar","microscopio/luz",2.5],["kit/sonidos/pinza-platina","metal","golpe","estereoscopio/pinzas",2.9],["kit/sonidos/pinza-resorte","metal","golpe","microscopio/pinza",3.7],["kit/sonidos/placa","plastico","golpe suave","estereoscopio/placa",4.5],["kit/sonidos/revolver","metal","clic","microscopio/revolver",2.9],["kit/sonidos/selector-aumentos","plastico","clic","estereoscopio/selector",4.1],["kit/sonidos/tornillo-macro","metal","girar","microscopio/macro",2.9],["kit/sonidos/tornillo-micro","metal","girar","microscopio/micro",1.5],["kit/sonidos/tubos","plastico","deslizar","estereoscopio/tubos",3.3],["mechero/sonidos/cerillo","cerillo","raspar","mechero/cerillo",11.7],["mechero/sonidos/collarin","metal","girar","mechero/collarin",10.4],["mechero/sonidos/encendido","fuego","encender","mechero/encendido",8.5],["mechero/sonidos/gas","gas","sisear","mechero/gas",31.7],["~/balanza-base-b","madera","golpe","balanza/base",12.3],["~/balanza-base-c","madera","golpe","balanza/base",6.2],["~/balanza-base-d","madera","golpe","balanza/base",6.6],["~/balanza-fiel-tope-b","metal","golpe","balanza/fiel-tope",7.8],["~/balanza-fiel-tope-c","metal","golpe","balanza/fiel-tope",11.5],["~/balanza-fiel-tope-d","metal","golpe","balanza/fiel-tope",2.9],["~/balanza-fiel-tope-e","metal","golpe","balanza/fiel-tope",7.2],["~/balanza-muestra-b","metal","golpe suave","balanza/muestra",9.2],["~/balanza-muestra-c","metal","golpe suave","balanza/muestra",4.3],["~/balanza-muestra-d","metal","golpe suave","balanza/muestra",9.6],["~/balanza-muestra-e","metal","golpe suave","balanza/muestra",10.4],["~/balanza-pesa-desliza-b","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-c","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-d","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-e","metal","deslizar","balanza/pesa-desliza",14.9],["~/balanza-pesa-muesca-b","metal","clic","balanza/pesa-muesca",7.2],["~/balanza-pesa-muesca-c","metal","clic","balanza/pesa-muesca",7.2],["~/balanza-pesa-muesca-d","metal","clic","balanza/pesa-muesca",9.4],["~/balanza-pesa-muesca-e","metal","clic","balanza/pesa-muesca",9.4],["~/balanza-recipiente-b","vidrio","golpe suave","balanza/recipiente",5.6],["~/balanza-recipiente-c","vidrio","golpe suave","balanza/recipiente",2.9],["~/balanza-recipiente-d","vidrio","golpe suave","balanza/recipiente",3.3],["~/balanza-recipiente-e","vidrio","golpe suave","balanza/recipiente",10.9],["~/balanza-tornillo-cero-b","metal","girar","balanza/tornillo-cero",20],["~/balanza-tornillo-cero-c","metal","girar","balanza/tornillo-cero",20],["~/balanza-tornillo-cero-d","metal","girar","balanza/tornillo-cero",20],["~/clasifica-boton-b","pantalla","tocar","clasifica/boton",3.3],["~/clasifica-boton-c","pantalla","tocar","clasifica/boton",2.1],["~/clasifica-boton-d","pantalla","tocar","clasifica/boton",3.7],["~/clasifica-tarjeta-b","papel","golpe suave","clasifica/tarjeta",8.8],["~/clasifica-tarjeta-c","papel","golpe suave","clasifica/tarjeta",2.9],["~/clasifica-tarjeta-d","papel","golpe suave","clasifica/tarjeta",4.5],["~/clasifica-tarjeta-e","papel","golpe suave","clasifica/tarjeta",3.1],["~/dinamometro-cilindro-mesa-b","metal","golpe","dinamometro/cilindro-mesa",3.7],["~/dinamometro-cilindro-mesa-c","metal","golpe","dinamometro/cilindro-mesa",13.1],["~/dinamometro-cilindro-mesa-d","metal","golpe","dinamometro/cilindro-mesa",10.4],["~/dinamometro-cilindro-mesa-e","metal","golpe","dinamometro/cilindro-mesa",10.7],["~/dinamometro-pesa-desliza-b","metal","deslizar","dinamometro/pesa-desliza",20],["~/dinamometro-pesa-desliza-c","metal","deslizar","dinamometro/pesa-desliza",14.1],["~/dinamometro-pesa-desliza-d","metal","deslizar","dinamometro/pesa-desliza",11.7],["~/dinamometro-pesa-desliza-e","metal","deslizar","dinamometro/pesa-desliza",20],["~/dinamometro-pesa-platillo-b","metal","golpe suave","dinamometro/pesa-platillo",3.3],["~/dinamometro-pesa-platillo-c","metal","golpe suave","dinamometro/pesa-platillo",2.5],["~/dinamometro-pesa-platillo-d","metal","golpe suave","dinamometro/pesa-platillo",6.6],["~/dinamometro-pesa-platillo-e","metal","golpe suave","dinamometro/pesa-platillo",6.4],["~/dinamometro-resorte-b","metal","estirar","dinamometro/resorte",24.3],["~/dinamometro-resorte-c","metal","estirar","dinamometro/resorte",27.4],["~/dinamometro-resorte-d","metal","estirar","dinamometro/resorte",9.6],["~/dinamometro-resorte-e","metal","estirar","dinamometro/resorte",23.5],["~/dinamometro-soltar-b","metal","golpe","dinamometro/soltar",10.7],["~/dinamometro-soltar-c","metal","golpe","dinamometro/soltar",7.2],["~/dinamometro-soltar-d","metal","golpe","dinamometro/soltar",20.7],["~/dinamometro-soltar-e","metal","golpe","dinamometro/soltar",7.2],["~/dinamometro-tope-b","plastico","golpe","dinamometro/tope",3.5],["~/dinamometro-tope-c","plastico","golpe","dinamometro/tope",8.4],["~/dinamometro-tope-d","plastico","golpe","dinamometro/tope",3.3],["~/dinamometro-tope-e","plastico","golpe","dinamometro/tope",2.5],["~/dinamometro-tornillo-cero-b","metal","girar","dinamometro/tornillo-cero",20],["~/dinamometro-tornillo-cero-c","metal","girar","dinamometro/tornillo-cero",20],["~/dinamometro-tornillo-cero-d","metal","girar","dinamometro/tornillo-cero",19.6],["~/dinamometro-tornillo-cero-e","metal","girar","dinamometro/tornillo-cero",20],["~/estereoscopio-dioptrias-b","plastico","girar","estereoscopio/dioptrias",12.3],["~/estereoscopio-dioptrias-c","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-dioptrias-d","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-dioptrias-e","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-enfoque-b","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-c","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-d","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-e","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-interruptor-b","hule","clic","estereoscopio/interruptor",7.6],["~/estereoscopio-interruptor-c","hule","clic","estereoscopio/interruptor",7.8],["~/estereoscopio-interruptor-d","hule","clic","estereoscopio/interruptor",7.4],["~/estereoscopio-interruptor-e","hule","clic","estereoscopio/interruptor",7.6],["~/estereoscopio-pinzas-b","metal","golpe","estereoscopio/pinzas",6.8],["~/estereoscopio-pinzas-c","metal","golpe","estereoscopio/pinzas",7.2],["~/estereoscopio-pinzas-d","metal","golpe","estereoscopio/pinzas",7],["~/estereoscopio-pinzas-e","metal","golpe","estereoscopio/pinzas",9.2],["~/estereoscopio-placa-b","plastico","golpe suave","estereoscopio/placa",5.1],["~/estereoscopio-placa-c","plastico","golpe suave","estereoscopio/placa",5.6],["~/estereoscopio-placa-d","plastico","golpe suave","estereoscopio/placa",2.9],["~/estereoscopio-placa-e","plastico","golpe suave","estereoscopio/placa",2.9],["~/estereoscopio-selector-b","plastico","clic","estereoscopio/selector",10.7],["~/estereoscopio-selector-c","plastico","clic","estereoscopio/selector",14.9],["~/estereoscopio-selector-d","plastico","clic","estereoscopio/selector",24.9],["~/estereoscopio-selector-e","plastico","clic","estereoscopio/selector",8.2],["~/estereoscopio-tubos-b","plastico","deslizar","estereoscopio/tubos",20],["~/estereoscopio-tubos-c","plastico","deslizar","estereoscopio/tubos",20],["~/estereoscopio-tubos-d","plastico","deslizar","estereoscopio/tubos",9],["~/estereoscopio-tubos-e","plastico","deslizar","estereoscopio/tubos",20],["~/mechero-borboteo-b","agua","burbuja","mechero/borboteo",27.4],["~/mechero-borboteo-c","agua","burbuja","mechero/borboteo",27.4],["~/mechero-borboteo-d","agua","burbuja","mechero/borboteo",27.4],["~/mechero-capsula-b","porcelana","golpe suave","mechero/capsula",15.6],["~/mechero-capsula-c","porcelana","golpe suave","mechero/capsula",2.5],["~/mechero-capsula-d","porcelana","golpe suave","mechero/capsula",3.1],["~/mechero-cerillo-b","cerillo","raspar","mechero/cerillo",2.5],["~/mechero-cerillo-c","cerillo","raspar","mechero/cerillo",8.6],["~/mechero-cerillo-d","cerillo","raspar","mechero/cerillo",4.3],["~/mechero-cerillo-e","cerillo","raspar","mechero/cerillo",27.4],["~/mechero-collarin-b","metal","girar","mechero/collarin",20],["~/mechero-collarin-c","metal","girar","mechero/collarin",20],["~/mechero-collarin-d","metal","girar","mechero/collarin",20],["~/mechero-encendido-b","fuego","encender","mechero/encendido",13.7],["~/mechero-encendido-c","fuego","encender","mechero/encendido",23.1],["~/mechero-encendido-d","fuego","encender","mechero/encendido",10],["~/mechero-encendido-e","fuego","encender","mechero/encendido",4.9],["~/mechero-flama-b","fuego","arder","mechero/flama",20],["~/mechero-flama-c","fuego","arder","mechero/flama",20],["~/mechero-flama-d","fuego","arder","mechero/flama",20],["~/mechero-flama-e","fuego","arder","mechero/flama",20],["~/mechero-gas-b","gas","sisear","mechero/gas",20],["~/mechero-gas-c","gas","sisear","mechero/gas",20],["~/mechero-gas-d","gas","sisear","mechero/gas",20],["~/mechero-gas-e","gas","sisear","mechero/gas",20],["~/mechero-llave-gas-b","metal","girar","mechero/llave-gas",20],["~/mechero-llave-gas-c","metal","girar","mechero/llave-gas",11.9],["~/mechero-llave-gas-d","metal","girar","mechero/llave-gas",20],["~/mechero-manguera-b","hule","golpe suave","mechero/manguera",9],["~/mechero-manguera-c","hule","golpe suave","mechero/manguera",8.8],["~/mechero-manguera-d","hule","golpe suave","mechero/manguera",11.9],["~/mechero-papel-b","papel","frotar","mechero/papel",20],["~/mechero-papel-c","papel","frotar","mechero/papel",20],["~/mechero-papel-d","papel","frotar","mechero/papel",13.9],["~/mechero-pinza-madera-b","madera","golpe","mechero/pinza-madera",7.2],["~/mechero-pinza-madera-c","madera","golpe","mechero/pinza-madera",7],["~/mechero-pinza-madera-d","madera","golpe","mechero/pinza-madera",3.5],["~/mechero-pinzas-crisol-b","metal","golpe","mechero/pinzas-crisol",2.7],["~/mechero-pinzas-crisol-c","metal","golpe","mechero/pinzas-crisol",7.8],["~/mechero-pinzas-crisol-d","metal","golpe","mechero/pinzas-crisol",8],["~/mechero-sonda-b","metal","golpe suave","mechero/sonda",2.9],["~/mechero-sonda-c","metal","golpe suave","mechero/sonda",9],["~/mechero-sonda-d","metal","golpe suave","mechero/sonda",20.7],["~/mechero-sonda-e","metal","golpe suave","mechero/sonda",12.9],["~/mechero-tubo-ensayo-b","vidrio","golpe suave","mechero/tubo-ensayo",2.9],["~/mechero-tubo-ensayo-c","vidrio","golpe suave","mechero/tubo-ensayo",3.5],["~/mechero-tubo-ensayo-d","vidrio","golpe suave","mechero/tubo-ensayo",3.9],["~/microscopio-carro-b","metal","deslizar","microscopio/carro",20],["~/microscopio-carro-c","metal","deslizar","microscopio/carro",19.8],["~/microscopio-carro-d","metal","deslizar","microscopio/carro",13.9],["~/microscopio-carro-e","metal","deslizar","microscopio/carro",20],["~/microscopio-crujido-b","vidrio","crujir","microscopio/crujido",5.8],["~/microscopio-crujido-c","vidrio","crujir","microscopio/crujido",3.7],["~/microscopio-crujido-d","vidrio","crujir","microscopio/crujido",24.5],["~/microscopio-crujido-e","vidrio","crujir","microscopio/crujido",3.5],["~/microscopio-diafragma-b","metal","deslizar","microscopio/diafragma",20],["~/microscopio-diafragma-c","metal","deslizar","microscopio/diafragma",20],["~/microscopio-diafragma-d","metal","deslizar","microscopio/diafragma",20],["~/microscopio-interruptor-b","plastico","clic","microscopio/interruptor",7.2],["~/microscopio-interruptor-c","plastico","clic","microscopio/interruptor",5.1],["~/microscopio-interruptor-d","plastico","clic","microscopio/interruptor",4.1],["~/microscopio-interruptor-e","plastico","clic","microscopio/interruptor",4.3],["~/microscopio-laminilla-b","vidrio","golpe suave","microscopio/laminilla",3.9],["~/microscopio-laminilla-c","vidrio","golpe suave","microscopio/laminilla",2.5],["~/microscopio-laminilla-d","vidrio","golpe suave","microscopio/laminilla",8.8],["~/microscopio-laminilla-e","vidrio","golpe suave","microscopio/laminilla",2.9],["~/microscopio-luz-b","plastico","girar","microscopio/luz",20],["~/microscopio-luz-c","plastico","girar","microscopio/luz",20],["~/microscopio-luz-d","plastico","girar","microscopio/luz",20],["~/microscopio-luz-e","plastico","girar","microscopio/luz",20],["~/microscopio-macro-b","metal","girar","microscopio/macro",20],["~/microscopio-macro-c","metal","girar","microscopio/macro",20],["~/microscopio-macro-d","metal","girar","microscopio/macro",20],["~/microscopio-macro-e","metal","girar","microscopio/macro",20],["~/microscopio-micro-b","metal","girar","microscopio/micro",20],["~/microscopio-micro-c","metal","girar","microscopio/micro",20],["~/microscopio-micro-d","metal","girar","microscopio/micro",20],["~/microscopio-micro-e","metal","girar","microscopio/micro",20],["~/microscopio-pinza-b","metal","golpe","microscopio/pinza",7],["~/microscopio-pinza-c","metal","golpe","microscopio/pinza",8.6],["~/microscopio-pinza-d","metal","golpe","microscopio/pinza",2.5],["~/microscopio-pinza-e","metal","golpe","microscopio/pinza",2.3],["~/microscopio-revolver-b","metal","clic","microscopio/revolver",7.4],["~/microscopio-revolver-c","metal","clic","microscopio/revolver",7.4],["~/microscopio-revolver-d","metal","clic","microscopio/revolver",7.6],["~/microscopio-revolver-e","metal","clic","microscopio/revolver",8.6],["~/ph-carta-b","papel","golpe suave","ph/carta",3.3],["~/ph-carta-c","papel","golpe suave","ph/carta",12.3],["~/ph-carta-d","papel","golpe suave","ph/carta",3.3],["~/ph-carta-e","papel","golpe suave","ph/carta",7.2],["~/ph-efervescencia-b","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-c","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-d","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-e","agua","burbujear","ph/efervescencia",20],["~/ph-envase-b","plastico","clic","ph/envase",3.5],["~/ph-envase-c","plastico","clic","ph/envase",7.4],["~/ph-envase-d","plastico","clic","ph/envase",7.2],["~/ph-envase-e","plastico","clic","ph/envase",3.1],["~/ph-gota-b","agua","gotear","ph/gota",2.7],["~/ph-gota-c","agua","gotear","ph/gota",19],["~/ph-gota-d","agua","gotear","ph/gota",27],["~/ph-gotero-frasco-b","vidrio","golpe suave","ph/gotero-frasco",8.8],["~/ph-gotero-frasco-c","vidrio","golpe suave","ph/gotero-frasco",7.8],["~/ph-gotero-frasco-d","vidrio","golpe suave","ph/gotero-frasco",3.7],["~/ph-gotero-frasco-e","vidrio","golpe suave","ph/gotero-frasco",3.3],["~/ph-lavar-b","agua","verter","ph/lavar",20],["~/ph-lavar-c","agua","verter","ph/lavar",18],["~/ph-lavar-d","agua","verter","ph/lavar",20],["~/ph-lavar-e","agua","verter","ph/lavar",20],["~/ph-tira-b","papel","golpe suave","ph/tira",5.3],["~/ph-tira-c","papel","golpe suave","ph/tira",4.5],["~/ph-tira-d","papel","golpe suave","ph/tira",4.3],["~/ph-tira-e","papel","golpe suave","ph/tira",24.3],["~/ph-tira-mojada-b","agua","chapotear","ph/tira-mojada",7.4],["~/ph-tira-mojada-c","agua","chapotear","ph/tira-mojada",2.5],["~/ph-tira-mojada-d","agua","chapotear","ph/tira-mojada",2.7],["~/ph-tira-mojada-e","agua","chapotear","ph/tira-mojada",2.7],["~/prensa-jeringas-abrazadera-b","metal","clic","prensa-jeringas/abrazadera",20.7],["~/prensa-jeringas-abrazadera-c","metal","clic","prensa-jeringas/abrazadera",20.7],["~/prensa-jeringas-abrazadera-d","metal","clic","prensa-jeringas/abrazadera",2.5],["~/prensa-jeringas-burbuja-b","agua","burbuja","prensa-jeringas/burbuja",12.7],["~/prensa-jeringas-burbuja-c","agua","burbuja","prensa-jeringas/burbuja",27.4],["~/prensa-jeringas-burbuja-d","agua","burbuja","prensa-jeringas/burbuja",20.2],["~/prensa-jeringas-burbuja-e","agua","burbuja","prensa-jeringas/burbuja",27.4],["~/prensa-jeringas-doblez-b","plastico","doblar","prensa-jeringas/doblez",4.5],["~/prensa-jeringas-doblez-c","plastico","doblar","prensa-jeringas/doblez",17.2],["~/prensa-jeringas-doblez-d","plastico","doblar","prensa-jeringas/doblez",4.1],["~/prensa-jeringas-doblez-e","plastico","doblar","prensa-jeringas/doblez",19.6],["~/prensa-jeringas-embolo-b","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-c","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-d","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-e","hule","frotar","prensa-jeringas/embolo",12.3],["~/prensa-jeringas-manguera-b","plastico","golpe suave","prensa-jeringas/manguera",11.1],["~/prensa-jeringas-manguera-c","plastico","golpe suave","prensa-jeringas/manguera",2.5],["~/prensa-jeringas-manguera-d","plastico","golpe suave","prensa-jeringas/manguera",8],["~/prensa-jeringas-manguera-e","plastico","golpe suave","prensa-jeringas/manguera",2.7],["~/prensa-jeringas-pesa-b","metal","golpe suave","prensa-jeringas/pesa",4.3],["~/prensa-jeringas-pesa-c","metal","golpe suave","prensa-jeringas/pesa",9.6],["~/prensa-jeringas-pesa-d","metal","golpe suave","prensa-jeringas/pesa",6],["~/prensa-jeringas-pesa-e","metal","golpe suave","prensa-jeringas/pesa",9.4],["~/prensa-jeringas-regla-b","plastico","golpe suave","prensa-jeringas/regla",9.2],["~/prensa-jeringas-regla-c","plastico","golpe suave","prensa-jeringas/regla",15.3],["~/prensa-jeringas-regla-d","plastico","golpe suave","prensa-jeringas/regla",6],["~/prensa-jeringas-regla-e","plastico","golpe suave","prensa-jeringas/regla",7.8],["~/prensa-jeringas-tope-b","metal","golpe","prensa-jeringas/tope",4.3],["~/prensa-jeringas-tope-c","metal","golpe","prensa-jeringas/tope",7.6],["~/prensa-jeringas-tope-d","metal","golpe","prensa-jeringas/tope",6],["~/prensa-jeringas-tope-e","metal","golpe","prensa-jeringas/tope",7.6],["~/prensa-jeringas-trapo-b","tela","frotar","prensa-jeringas/trapo",10.2],["~/prensa-jeringas-trapo-c","tela","frotar","prensa-jeringas/trapo",20],["~/prensa-jeringas-trapo-d","tela","frotar","prensa-jeringas/trapo",20],["~/probeta-derrame-b","agua","derramar","probeta/derrame",8.6],["~/probeta-derrame-c","agua","derramar","probeta/derrame",16],["~/probeta-derrame-d","agua","derramar","probeta/derrame",27.4],["~/probeta-gota-b","agua","gotear","probeta/gota",2.7],["~/probeta-gota-c","agua","gotear","probeta/gota",3.5],["~/probeta-gota-d","agua","gotear","probeta/gota",7.6],["~/probeta-gota-e","agua","gotear","probeta/gota",3.3],["~/probeta-inclinar-b","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-c","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-d","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-e","vidrio","deslizar","probeta/inclinar",20],["~/probeta-protector-b","plastico","golpe suave","probeta/protector",7.8],["~/probeta-protector-c","plastico","golpe suave","probeta/protector",4.1],["~/probeta-protector-d","plastico","golpe suave","probeta/protector",10.9],["~/probeta-protector-e","plastico","golpe suave","probeta/protector",8.2],["~/probeta-rotura-b","vidrio","romper","probeta/rotura",27.4],["~/probeta-rotura-c","vidrio","romper","probeta/rotura",6.2],["~/probeta-rotura-d","vidrio","romper","probeta/rotura",10.9],["~/probeta-rotura-e","vidrio","romper","probeta/rotura",4.9],["~/probeta-solido-b","vidrio","golpe","probeta/solido",9.6],["~/probeta-solido-c","vidrio","golpe","probeta/solido",8.2],["~/probeta-solido-d","vidrio","golpe","probeta/solido",15.8],["~/probeta-solido-e","vidrio","golpe","probeta/solido",7.2],["~/probeta-vertido-b","agua","verter","probeta/vertido",20],["~/probeta-vertido-c","agua","verter","probeta/vertido",20],["~/probeta-vertido-d","agua","verter","probeta/vertido",20],["~/probeta-vertido-e","agua","verter","probeta/vertido",20],["~/probeta-vidrio-b","vidrio","golpe suave","probeta/vidrio",4.5],["~/probeta-vidrio-c","vidrio","golpe suave","probeta/vidrio",5.1],["~/probeta-vidrio-d","vidrio","golpe suave","probeta/vidrio",2.7],["~/probeta-vidrio-e","vidrio","golpe suave","probeta/vidrio",8.6],["~/separacion-agitador-b","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-c","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-d","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-e","vidrio","frotar","separacion/agitador",20],["~/separacion-capsula-b","porcelana","golpe suave","separacion/capsula",9.4],["~/separacion-capsula-c","porcelana","golpe suave","separacion/capsula",5.3],["~/separacion-capsula-d","porcelana","golpe suave","separacion/capsula",9.8],["~/separacion-capsula-e","porcelana","golpe suave","separacion/capsula",8.8],["~/separacion-chisporroteo-b","granos","crujir","separacion/chisporroteo",3.5],["~/separacion-chisporroteo-c","granos","crujir","separacion/chisporroteo",8],["~/separacion-chisporroteo-d","granos","crujir","separacion/chisporroteo",9.6],["~/separacion-chisporroteo-e","granos","crujir","separacion/chisporroteo",13.9],["~/separacion-gota-b","agua","gotear","separacion/gota",10],["~/separacion-gota-c","agua","gotear","separacion/gota",26.2],["~/separacion-gota-d","agua","gotear","separacion/gota",7.2],["~/separacion-gota-e","agua","gotear","separacion/gota",2.3],["~/separacion-hervor-b","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-c","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-d","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-e","agua","burbujear","separacion/hervor",20],["~/separacion-papel-b","papel","doblar","separacion/papel",8.8],["~/separacion-papel-c","papel","doblar","separacion/papel",9.6],["~/separacion-papel-d","papel","doblar","separacion/papel",11.5],["~/separacion-pesa-b","metal","clic","separacion/pesa",5.6],["~/separacion-pesa-c","metal","clic","separacion/pesa",5.6],["~/separacion-pesa-d","metal","clic","separacion/pesa",10.4],["~/separacion-pinzas-b","metal","clic","separacion/pinzas",8],["~/separacion-pinzas-c","metal","clic","separacion/pinzas",7.8],["~/separacion-pinzas-d","metal","clic","separacion/pinzas",2.7],["~/separacion-pinzas-e","metal","clic","separacion/pinzas",7.2],["~/separacion-piseta-b","plastico","apretar","separacion/piseta",14.9],["~/separacion-piseta-c","plastico","apretar","separacion/piseta",14.5],["~/separacion-piseta-d","plastico","apretar","separacion/piseta",13.7],["~/separacion-piseta-e","plastico","apretar","separacion/piseta",27.4],["~/separacion-polvo-b","granos","verter","separacion/polvo",20],["~/separacion-polvo-c","granos","verter","separacion/polvo",11.1],["~/separacion-polvo-d","granos","verter","separacion/polvo",20],["~/separacion-polvo-e","granos","verter","separacion/polvo",20],["~/separacion-rotura-b","porcelana","romper","separacion/rotura",9.8],["~/separacion-rotura-c","porcelana","romper","separacion/rotura",5.3],["~/separacion-rotura-d","porcelana","romper","separacion/rotura",4.3],["~/separacion-rotura-e","porcelana","romper","separacion/rotura",7.8],["~/separacion-tela-b","metal","golpe suave","separacion/tela",13.5],["~/separacion-tela-c","metal","golpe suave","separacion/tela",13.9],["~/separacion-tela-d","metal","golpe suave","separacion/tela",13.3],["~/separacion-verter-b","agua","verter","separacion/verter",20],["~/separacion-verter-c","agua","verter","separacion/verter",20],["~/separacion-verter-d","agua","verter","separacion/verter",20],["~/separacion-verter-e","agua","verter","separacion/verter",20],["~/termometro-bulbo-b","vidrio","golpe suave","termometro/bulbo",9],["~/termometro-bulbo-c","vidrio","golpe suave","termometro/bulbo",6.6],["~/termometro-bulbo-d","vidrio","golpe suave","termometro/bulbo",7.2],["~/termometro-bulbo-e","vidrio","golpe suave","termometro/bulbo",4.7],["~/termometro-hervor-b","agua","burbujear","termometro/hervor",20],["~/termometro-hervor-c","agua","burbujear","termometro/hervor",20],["~/termometro-hervor-d","agua","burbujear","termometro/hervor",20],["~/termometro-minuto-b","plastico","clic","termometro/minuto",8],["~/termometro-minuto-c","plastico","clic","termometro/minuto",7.2],["~/termometro-minuto-d","plastico","clic","termometro/minuto",4.5],["~/termometro-pinza-b","metal","clic","termometro/pinza",12.5],["~/termometro-pinza-c","metal","clic","termometro/pinza",8],["~/termometro-pinza-d","metal","clic","termometro/pinza",9.2],["~/termometro-rotura-b","vidrio","romper","termometro/rotura",3.3],["~/termometro-rotura-c","vidrio","romper","termometro/rotura",8.6],["~/termometro-rotura-d","vidrio","romper","termometro/rotura",5.6],["~/termometro-servir-b","agua","verter","termometro/servir",20],["~/termometro-servir-c","agua","verter","termometro/servir",20],["~/termometro-servir-d","agua","verter","termometro/servir",20],["~/termometro-soporte-b","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-c","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-d","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-e","metal","deslizar","termometro/soporte",20],["~/termometro-vaso-b","vidrio","golpe suave","termometro/vaso",2.9],["~/termometro-vaso-c","vidrio","golpe suave","termometro/vaso",8.8],["~/termometro-vaso-d","vidrio","golpe suave","termometro/vaso",2.7],["~/termometro-vaso-e","vidrio","golpe suave","termometro/vaso",8.4],["~/vacunas-antibiotico-b","plastico","sacudir","vacunas/antibiotico",6.6],["~/vacunas-antibiotico-c","plastico","sacudir","vacunas/antibiotico",10.2],["~/vacunas-antibiotico-d","plastico","sacudir","vacunas/antibiotico",9.2],["~/vacunas-antibiotico-e","plastico","sacudir","vacunas/antibiotico",6.2],["~/vacunas-boton-b","pantalla","tocar","vacunas/boton",2.3],["~/vacunas-boton-c","pantalla","tocar","vacunas/boton",2.9],["~/vacunas-boton-d","pantalla","tocar","vacunas/boton",7.4],["~/vacunas-boton-e","pantalla","tocar","vacunas/boton",2.3],["~/vacunas-contagio-b","pantalla","aviso","vacunas/contagio",2.5],["~/vacunas-contagio-c","pantalla","aviso","vacunas/contagio",2.5],["~/vacunas-contagio-d","pantalla","aviso","vacunas/contagio",7.8],["~/vacunas-contagio-e","pantalla","aviso","vacunas/contagio",2.7],["~/vacunas-tarjeta-b","papel","golpe suave","vacunas/tarjeta",4.3],["~/vacunas-tarjeta-c","papel","golpe suave","vacunas/tarjeta",8.6],["~/vacunas-tarjeta-d","papel","golpe suave","vacunas/tarjeta",9.4],["~/vacunas-tarjeta-e","papel","golpe suave","vacunas/tarjeta",11.9],["sonidos-piezas/burbuja","agua","burbuja","prensa-jeringas/burbuja",13.2],["sonidos-piezas/embolo","hule","frotar","prensa-jeringas/embolo",8.9],["sonidos-piezas/gotero","agua","gotear","ph/gota",4.1],["sonidos-piezas/manguera","plastico","golpe suave","prensa-jeringas/manguera",2],["sonidos-piezas/papel","papel","doblar","separacion/papel",12.9],["sonidos-piezas/polvo","granos","verter","separacion/polvo",17],["sonidos-piezas/resorte","metal","estirar","dinamometro/resorte",10.6],["sonidos-piezas/termometro","vidrio","golpe suave","termometro/bulbo",5.3],["sonidos-piezas/tira","papel","golpe suave","ph/tira",3.4],["sonidos-piezas/trapo","tela","frotar","prensa-jeringas/trapo",10.6]],Rp=wy.map(([r,e,t,i,n])=>({archivo:r.replace("~/","sala-sonidos/candidatos/"),material:e,accion:t,origen:i,kb:n}));var Pp=[];var Ay=.6,Cy=.04,Ry={clic:"interruptor",golpe:"tope","golpe suave":"tope",gotear:"gota",crujir:"crujido"},Py=()=>performance.now()/1e3,Cu=[],un={},Ru=new Map,hi=Ap({reloj:Py,encendido:qu});function Lp(){un=wp(Zt,Rp,[...Pp,...Cu]);for(let r of Ru.values())r._declarar()}Lp();function Np(r){let e=[...new Set((r||[]).filter(t=>typeof t=="string"))].sort();e.join("|")!==Cu.join("|")&&(Cu=e,Lp())}var Iy=()=>({...un}),OM=(r,e,t)=>()=>{let i=r.ver(e)?.[t];return i===!0?1:i===!1?0:Number(i)||0},Pa=[],Ly=!1,Pu=!1,Lo=0,Ip=0;function Dp(r){let e=Lo?Math.min(.25,(r-Lo)/1e3):0;Lo=r;let t=Ly||typeof document<"u"&&document.hidden;for(let i of Pa){let n=0;if(!t)try{n=i.fuente()}catch{n=0}let a=un[i.ev],{accion:s}=cn(Zt[i.ev]),{nivel:o,golpes:u}=Cp(i.estado,n,e,i.curva,i.clase);if(i.clase==="continuo"){let l=hi.nivel(i.ev,{sonido:a?.archivo||null,accion:s,nivel:o});i.archivo&&i.archivo!==a?.archivo&&Ba(i.archivo,!1,0),i.archivo=a?.archivo||null,i.archivo&&Ba(i.archivo,l>0,l)}else for(let l=0;l<u;l++)i.S.suena(i.hecho)}Pa.length?requestAnimationFrame(Dp):(Pu=!1,Lo=0)}function FM({pieza:r,paso:e}){e&&(hi.ponerPaso(e),Ip||(Ip=setInterval(()=>hi.marcarPaso(),100)));let t=Object.keys(Zt).filter(s=>s.startsWith(r+"/"));t.length||console.warn(`Caquiztli: la pieza «${r}» no tiene eventos en kit/sonidos/eventos.js`);let i=s=>s.slice(r.length+1),n={_declarar(){let s={};for(let o of t){let u=un[o],{accion:l}=cn(Zt[o]),c=Hi[l];s[i(o)]={archivo:u?.archivo,gan:Ay,varia:c.clase==="continuo"?0:Cy,cada:0,continuo:c.clase==="continuo",respaldo:Ry[l]}}Yu(r,s)},suena(s,{fuerza:o=1}={}){let u=r+"/"+s;if(!Zt[u])return a(u);let l=un[u],{accion:c}=cn(Zt[u]),h=hi.pedir(u,{sonido:l?.archivo||null,accion:c});return h.sono&&$u(u,o),h.sono},mueve(s,o,u){let l=r+"/"+s;if(!Zt[l])return a(l);let c=un[l],{accion:h}=cn(Zt[l]),m=hi.pedir(l,{sonido:c?.archivo||null,accion:h});return m.sono&&Ku(l,o,u),m.sono},seguir(s,o,{curva:u=[0,0,1,1]}={}){let l=r+"/"+s;if(!Zt[l])return a(l),()=>{};let c=Hi[cn(Zt[l]).accion].clase,h={S:n,ev:l,hecho:s,fuente:o,curva:u,clase:c,estado:{acum:0},archivo:null};return Pa.push(h),!Pu&&typeof requestAnimationFrame<"u"&&(Pu=!0,requestAnimationFrame(Dp)),()=>{let m=Pa.indexOf(h);m>=0&&Pa.splice(m,1);let d=un[l];c==="continuo"&&(hi.nivel(l,{sonido:d?.archivo||null,accion:cn(Zt[l]).accion,nivel:0}),d?.archivo&&Ba(d.archivo,!1,0))}},eventos:()=>t.slice(),eleccion:()=>Object.fromEntries(t.map(s=>[s,un[s]?.archivo||null])),registro:hi.registro,vaciarRegistro:hi.vaciar,quitar(){Ru.delete(r)}};function a(s){return hi.pedir(s,{sonido:null,accion:"golpe",declarado:!1}),console.warn(`Caquiztli: «${s}» no está declarado en kit/sonidos/eventos.js`),!1}return Ru.set(r,n),n._declarar(),n}Np(Gu("sonidosVetados"));Vu(r=>Np(r.valor),"sonidosVetados");window.__caquiztli={registro:hi.registro,vaciar:hi.vaciar,eleccion:Iy};var Ny="1.0",Dy="1.0.0",Iu=1,Uy=50,Oy=["mecanica","fluidos","electricidad","quimica","termico","optica"],Fy=["ambiente","estante","cuarentena"],Lu=8192;function GM(r){let{calibracion:e,semilla:t=1,depurar:i=!1,auditarCada:n=20,reloj:a=null,transaccion:s=!0,compensar:o=!0}=r;if(!e||typeof e!="object")throw new Error("Ollin: falta la calibración (no hay valores por omisión, docs/motor.md §1.3)");let u=R=>Oy.indexOf(R.id),l=[...r.modulos].sort((R,N)=>u(R)-u(N)),c=l.length;for(let R=0;R<c;R++){let N=l[R];if(N.interfaz!==Iu)throw new Error(`Ollin: el módulo «${N.id}» usa la interfaz ${N.interfaz} y este núcleo la ${Iu}`);for(let j of N.requiere||[]){let K=l.findIndex(Te=>Te.id===j);if(K<0||K>R)throw new Error(`Ollin: «${N.id}» requiere el módulo «${j}» antes que él`)}}let h=r.dtMs||Uy,m=h/1e3,d=[],p=new Map,_=[],g=!1;function f(R,N={}){if(g)throw new Error(`Ollin: la mesa ya está armada; «${R}» se declara antes del primer paso`);if(typeof R!="string"||!R)throw new Error("Ollin: una entidad necesita un id de texto");if(p.has(R))throw new Error(`Ollin: ya hay una entidad «${R}»`);return p.set(R,d.length),d.push({id:R,deposito:!!N.deposito,clase:N.clase||"objeto",props:N.props||{},de:N.de??-1}),d.length-1}let x=R=>{let N=p.get(R);if(N===void 0)throw new Error(`Ollin: no hay ninguna entidad «${R}»`);return N},y=0,E=0,S=0,M=0,P=0,C=new Float64Array(0),O=C,U=C,X=[],B=[],q=[],te=[],he=[],re=[],G=["cuarentena"],Y=[],ie=0,w=0,me=new Int32Array(0),F=me,Z=new Uint8Array(0),ee=me,de=Z,be=0,ge=0,pe=0,Me=0,Oe=0,ne=0,_e=0,A=new Int32Array(Lu*3),$=new Float64Array(Lu),b=0,v=0,I=0,H=0,V=[{nombre:"ollin_falla",mod:-1,atencion:!0}],W=0,le=0,D=0,ce=!1,Se=0,Ce=0,ue=new Uint8Array(c),ke=[],Ie=[],Le=new Uint8Array(0),at=new Int32Array(0),$e=new Float64Array(0),Ae=$e,Ue=[],Ye=[],rt="",ot=new Float64Array(1),st=new Float64Array(2),ut=new Float64Array(4),Fe=new Int32Array(16384),Qe=new Float64Array(16384),Ke=new Int32Array(1);function xt(R,N,j){let K=me[N],Te=F[N];Z[N]&&j>R[K]&&(j=R[K]>0?R[K]:0);let J=R[K],De=-j,oe=J+De;o&&(R[K+be]+=(J<0?-J:J)>=(j<0?-j:j)?J-oe+De:De-oe+J),R[K]=oe,J=R[Te],oe=J+j,o&&(R[Te+be]+=(J<0?-J:J)>=(j<0?-j:j)?J-oe+j:j-oe+J),R[Te]=oe;let xe=ge+N;J=R[xe],oe=J+j,o&&(R[xe+S]+=(J<0?-J:J)>=(j<0?-j:j)?J-oe+j:j-oe+J),R[xe]=oe,ot[0]=j}function bt(R,N){xt(O,R,N)}function mt(){let R=Ke[0];for(let N=0;N<R;N++)xt(O,Fe[N],Qe[N]);Ke[0]=0}function _t(R,N,j){if(v<Lu){let K=v*3;A[K]=W,A[K+1]=R,A[K+2]=N,$[v]=j===void 0?0:j,v++}else H++;V[R].atencion&&(ce=!0)}function ei(){let R=O[ne]+1831565813>>>0;O[ne]=R;let N=Math.imul(R^R>>>15,R|1);N^=N+Math.imul(N^N>>>7,N|61),ut[0]=((N^N>>>14)>>>0)/4294967296}function z(){if(g)return;for(let oe of Fy)f(oe,{deposito:!0,clase:"deposito"});let R={entidad:f,indice:x,entidades:d,calibracion:e,tiene:oe=>p.has(oe)};for(let oe of l)oe.entidades?.(R);g=!0,y=d.length,de=new Uint8Array(y);for(let oe=0;oe<y;oe++)de[oe]=d[oe].deposito?1:0,de[oe]||P++;_e=x("cuarentena");for(let oe=0;oe<c;oe++)for(let[xe,fe]of Object.entries(l[oe].libros||{}))for(let Re of fe.porSustancia||[xe]){let Ge=fe.porSustancia?`${xe}:${Re}`:xe;if(X.some(Ne=>Ne.id===Ge))continue;let He=fe.partes||[""];X.push({id:Ge,unidad:fe.unidad,noNegativa:!!fe.noNegativa,partes:He,base:w,mod:oe}),w+=He.length*y}E=X.length;for(let oe=0;oe<c;oe++){let xe=l[oe];for(let[fe,Re]of Object.entries(xe.campos||{})){if(Y.some(Ge=>Ge.nombre===fe))throw new Error(`Ollin: el campo «${fe}» ya tiene dueño (regla N2)`);Y.push({nombre:fe,mod:oe,o:Y.length,min:Re.min??-1/0,max:Re.max??1/0,inicial:Re.inicial??0,unidad:Re.unidad})}for(let[fe,Re]of Object.entries(xe.eventos||{}))V.push({nombre:fe,mod:oe,atencion:!!Re.atencion,causa:Re.causa||null}),Re.evento_salida&&V.push({nombre:Re.evento_salida,mod:oe,atencion:!1,causa:Re.causa_salida||null})}let N=oe=>{let xe=X.findIndex(fe=>fe.id===oe);if(xe<0)throw new Error(`Ollin: no hay libro «${oe}»`);return xe},j=(oe,xe)=>{if(typeof xe=="number")return xe;let fe=X[oe].partes.indexOf(xe||"");if(fe<0)throw new Error(`Ollin: el libro «${X[oe].id}» no tiene la parte «${xe}»`);return fe},K=oe=>{let xe=G.indexOf(oe);return xe<0&&(xe=G.length,G.push(oe)),xe};function Te(oe,xe,fe,Re,Ge,He){let Ne=typeof oe=="number"?oe:N(oe),ze=X[Ne];return B.push(ze.base+j(Ne,fe)*y+xe),q.push(ze.base+j(Ne,Ge)*y+Re),te.push(Ne),he.push(K(He)),re.push(ze.noNegativa&&!de[xe]?1:0),B.length-1}let J=oe=>{let xe=V.findIndex(fe=>fe.nombre===oe);if(xe<0)throw new Error(`Ollin: no hay evento «${oe}»`);return xe};for(let oe=0;oe<c;oe++){let xe=l[oe],fe=xe.datos||{},Re=He=>He&&typeof He=="object"&&"valor"in He?He.valor:He,Ge={N:y,dtS:m,dtMs:h,esDeposito:de,entidades:d,indice:x,calibracion:e,mio:null,modulo:xe.id,libro:N,cuenta:Te,evento:J,casilla:(He,Ne)=>{let ze=N(He);return X[ze].base+j(ze,Ne)*y},campo:He=>{let Ne=Y.find(ze=>ze.nombre===He);if(!Ne)throw new Error(`Ollin: no hay campo «${He}»`);return Ne.o},extras:He=>{let Ne=ie;return ie+=He,Ne},dato(He,Ne,ze){let Mt=Re(fe[He]?.[Ne]?.[ze]);if(Mt==null)throw new Error(`Ollin: falta un dato: ${Ne}.${ze} (tabla de «${xe.id}», grupo ${He})`);return Mt},datoSi(He,Ne,ze){let Mt=Re(fe[He]?.[Ne]?.[ze]);return Mt===void 0?null:Mt},cal(He){let Ne=e;for(let Mt of He.split("."))Ne=Ne?.[Mt];let ze=Re(Ne);if(ze==null)throw new Error(`Ollin: falta en la calibración: ${He}`);return ze},mover:bt,movido:ot,colaCu:Fe,colaQ:Qe,nCola:Ke,asentar:mt,emitir:_t,azar:ei,mat:ut,expEn:Hu,lnEn:Wu,potenciaEn:ju,oCas:0,oCam:0,oExt:0,oCuar:0,get paso(){return W}};Ue.push(Ge),xe.armar(Ge)}ee=new Int32Array(w).fill(-1);for(let oe=0;oe<E;oe++)for(let xe=0;xe<X[oe].partes.length;xe++)for(let fe=0;fe<y;fe++)de[fe]||(ee[X[oe].base+xe*y+fe]=Te(oe,fe,xe,_e,0,"cuarentena"));S=B.length,me=Int32Array.from(B),F=Int32Array.from(q),Z=Uint8Array.from(re),be=w,ge=2*w,pe=ge+2*S,Me=pe+y,Oe=Me+Y.length*y,ne=Oe+ie,M=ne+1,C=new Float64Array(M),O=s?new Float64Array(M):C,U=i?new Float64Array(M):C,Le=new Uint8Array(y),at=new Int32Array(y),$e=new Float64Array(E),Ae=new Float64Array(E);for(let oe of Y)for(let xe=0;xe<y;xe++)C[Me+oe.o*y+xe]=oe.inicial;C[ne]=t>>>0;for(let oe=0;oe<c;oe++){let xe=Ue[oe];xe.oCam=Me,xe.oExt=Oe,xe.oCuar=pe,l[oe].iniciar?.(xe,C)}let De=O;O=C;for(let[oe,xe,fe]of _){let Re=l[oe].acciones[xe],Ge=Re.preparar(Ue[oe],...fe);Ie.push({mod:oe,acc:xe,v:Array.from(Ge)}),Re.aplicar(Ue[oe],C,Ge)}for(let oe=0;oe<c;oe++)l[oe].derivar?.(Ue[oe],C);O=De,b=v,_.length=0;for(let oe=0;oe<E;oe++){Ei(C,oe,o),$e[oe]=st[0];let xe=0,fe=X[oe];for(let Re=0;Re<fe.partes.length*y;Re++){let Ge=C[fe.base+Re];de[Re%y]||(xe+=Ge<0?-Ge:Ge)}Ae[oe]=xe}if(!Dn(C,!0)||!Nn(C))throw new Error(`Ollin: la mesa no pasa los invariantes al armarse (${rt})`);Fa()}function Ei(R,N,j){let K=X[N],Te=K.partes.length*y,J=0,De=0;for(let oe=0;oe<Te;oe++){let xe=R[K.base+oe],fe=J+xe;De+=(J<0?-J:J)>=(xe<0?-xe:xe)?J-fe+xe:xe-fe+J,J=fe,j&&(xe=R[be+K.base+oe],fe=J+xe,De+=(J<0?-J:J)>=(xe<0?-xe:xe)?J-fe+xe:xe-fe+J,J=fe)}st[0]=J+De}function Ln(R,N){let j=0;for(let K=0;K<S;K++)te[K]===N&&de[me[K]%y]&&R[ge+K]>0&&(j+=R[ge+K]);st[1]=j>Ae[N]?j:Ae[N]}function vt(R=C,N=o){z();let j=[];for(let K=0;K<E;K++){Ei(R,K,N),Ln(R,K);let Te=st[0]-$e[K],J=st[1];j.push({libro:X[K].id,unidad:X[K].unidad,error:Te,escala:J,relativo:J>0?Math.abs(Te)/J:Math.abs(Te)})}return j}function Nn(R){for(let N=0;N<E;N++){Ei(R,N,o),Ln(R,N);let j=st[0]-$e[N];if(!((j<0?-j:j)<=1e-9*st[1]))return rt=`el libro «${X[N].id}» no cuadra`,!1}return!0}function Dn(R,N){let j=0;for(let K=0;K<y;K++)if(Le[K]=0,!(de[K]||R[pe+K])){for(let Te=0;Te<E;Te++){let J=X[Te];for(let De=0;De<J.partes.length;De++){let oe=R[J.base+De*y+K];(oe-oe!==0||J.noNegativa&&oe<0)&&(Le[K]=1,rt=`«${d[K].id}»: ${J.id} no es un número válido`)}}if(N)for(let Te=0;Te<Y.length;Te++){let J=R[Me+Te*y+K];J>=Y[Te].min&&J<=Y[Te].max||(Le[K]=1,rt=`«${d[K].id}»: ${Y[Te].nombre} fuera de rango`)}Le[K]&&j++}for(let K=0;K<c;K++){let Te=l[K].invariantes;if(!ue[K]&&Te){let J=Te(Ue[K],R,Le);J&&(j+=J,rt=`invariante de «${l[K].id}»`)}}return j===0}function Er(R){for(let N=0;N<Y.length;N++){if(Y[N].mod===R)continue;let j=Me+N*y;for(let K=0;K<y;K++)if(O[j+K]!==U[j+K]&&!(O[j+K]!==O[j+K]&&U[j+K]!==U[j+K]))return Y[N].nombre}return null}function Na(){for(;D<ke.length&&ke[D].paso<=W;){let R=ke[D++];R.acc!=="__nula"&&!ue[R.mod]&&l[R.mod].acciones[R.acc].aplicar(Ue[R.mod],O,R.v)}}function Da(){if(s){let R=C;C=O,O=R}b=v,le=D}function Wi(R,N,j){Ye.push({paso:W,modulo:j>=0?l[j].id:"",invariante:R,entidad:N>=0?d[N].id:null})}function Ua(){let R=i||(W+1)%n===0;for(let N=0;N<=P+c+8;N++){s&&O.set(C),v=b,D=le,ce=!1;let j=!1,K=-1,Te=!0,J=null;try{Na(),Te=!1;for(let fe=0;fe<c&&!J;fe++){if(ue[fe])continue;K=fe,i&&U.set(O);let Re=l[fe],Ge=Re.subpasos||1;for(let He=0;He<Ge;He++)Re.paso(Ue[fe],O,m/Ge);if(i&&(J=Er(fe),J)){rt=`«${Re.id}» escribió en una casilla ajena: ${J} (regla N2)`;break}K=-1}!J&&K<0&&(j=Dn(O,R),j&&R&&(j=Nn(O)))}catch(fe){rt=`«${Te?"una acción de la mano":l[K].id}» lanzó: ${fe instanceof Error?fe.message:fe}`,Te&&(K=-2)}if(j){Da(),W++;return}if(Ce++,K>=0){s&&O.set(C),v=b,ue[K]=1,_t(0,-1,K),Wi(rt,-1,K),Se++,b=v;continue}if(K===-2){let fe=D-1;s&&O.set(C),v=b,Wi(rt,-1,-1),Se++,fe>=le&&fe<ke.length&&(ke[fe]={paso:ke[fe].paso,mod:ke[fe].mod,acc:"__nula",v:[]}),_t(0,-1,-1),b=v;continue}let De=0;for(let fe=0;fe<c&&De===0;fe++){let Re=l[fe].culpables;!ue[fe]&&Re&&(De=Re(Ue[fe],O,Le,at))}if(De===0)for(let fe=0;fe<y;fe++)Le[fe]&&(at[De++]=fe);if(s&&O.set(C),v=b,D=le,De===0||!s){for(let fe=0;fe<c;fe++)ue[fe]=1;_t(0,-1,-1),Wi(rt,-1,-1),b=v,Se++,W++;return}let oe=!1;for(let fe=0;fe<De;fe++){let Re=at[fe];for(let Ge=Re;Ge<w;Ge+=y)if(ee[Ge]>=0){let He=O[Ge];He-He===0?xt(O,ee[Ge],He):(O[Ge]=0,oe=!0)}O[pe+Re]=1,_t(0,Re,0),Wi(rt,Re,-1),Se++}(oe||!Oa(O))&&wi(O);let xe=C;C=O,O=xe,b=v}for(let N=0;N<c;N++)ue[N]=1;W++}function Oa(R){for(let N=0;N<2*w+2*S;N++)if(R[N]-R[N]!==0)return!1;return!0}function wi(R){for(let N=0;N<2*w+2*S;N++)R[N]-R[N]!==0&&(R[N]=0);for(let N=0;N<E;N++)Ei(R,N,o),$e[N]=st[0];Ye.push({paso:W,modulo:"",invariante:"un libro tenía un número roto: se volvió a anclar",entidad:null})}let pn=new Map;function wr(){for(;I<b;I++){let R=I*3,N=V[A[R+1]].nombre,j=A[R+2],K=j>=0?d[j].id:"";for(let Te of[`${N}|${K}`,`${N}|*`]){let J=pn.get(Te);if(J)for(let De of J)try{De({evento:N,id:K,paso:A[R],dato:$[I]})}catch(oe){console.warn("ollin: falló quien escuchaba",N,oe)}}}}let mn={__t:0},di=[],fn=-1;function Fa(){for(let R=0;R<c;R++)l[R].planos?.(Ue[R],(N,j)=>{di.push([N,j]),mn[N]=j(C)})}let ji=new Map,Xi=new Map,Ar=new Map;function Cr(){for(let R of Xi.values())W>=R.sig&&(R.t.push(W*h/1e3),R.v.push(+R.leer(C)),R.sig=W+R.cada)}let T=0,k=-1,Q=new Map,se=0;function ae(){for(se>b&&(se=b);se<b;se++){let R=se*3,N=V[A[R+1]];if(!N.causa)continue;let j=A[R+2],K=j>=0?d[j].id:"",Te=null;try{Te=N.causa(Ue[N.mod],C,j,$[se])}catch(De){console.warn(`Ollin: la causa de «${N.nombre}» lanzó:`,De)}if(!Te)continue;let J=Object.freeze({evento:N.nombre,id:K,paso:A[R],t_s:A[R]*h/1e3,...Te});if(Q.delete(`${N.nombre}|${K}`),Q.set(`${N.nombre}|${K}`,J),Q.set(`${N.nombre}|*`,J),Q.size>512)for(let De of Q.keys()){Q.delete(De);break}}}function Ee(){Ua(),ae(),Xi.size&&Cr()}let ye={factor:1,presupuestoMs:1/0,pausado:!1,get paso(){return W},get t_s(){return W*h/1e3},get fallas(){return Se},get descartes(){return Ce},get armado(){return g},get eventosPerdidos(){return H},get adelantando(){return k>=0},dtMs:h,reportes:Ye,get version(){return{api:Ny,nucleo:Dy,interfaz:Iu,modulos:Object.fromEntries(l.map(R=>[R.id,R.version])),datos:Object.fromEntries(l.filter(R=>R.datos).map(R=>[R.id,`${R.datos?.version} (${R.datos?.fecha})`])),calibracion:e.version||"sin versión"}},armar(){return z(),ye},objeto(R,N={}){return f(R,{props:N,clase:N.clase||"objeto"}),ye},apagado:R=>ue[l.findIndex(N=>N.id===R)]===1,enCuarentena(R){return z(),C[pe+x(R)]===1},darPasos(R){z();for(let N=0;N<R;N++)Ee();wr()},adelantar(R,N=64){z(),k=W+Math.round(R*1e3/h),ye.factor=N},pausar(R=!0){ye.pausado=R},cuadro(R){if(z(),ye.pausado||!(R>0))return 0;R>250&&(R=250),T+=R*ye.factor;let N=250*ye.factor;T>N&&(T=N);let j=0,K=ye.presupuestoMs<1/0&&a?a():0;for(;T>=h;){if(k>=0&&W>=k){k=-1,ye.factor=1,T=0;break}if(Ee(),T-=h,j++,ce&&ye.factor>1){k=-1,ye.factor=1,T=0;break}if(ye.presupuestoMs<1/0&&a&&(j&7)===0&&a()-K>ye.presupuestoMs)break}return j&&wr(),j},ver(R){z();let N=x(R),j=ji.get(R);j||(j={id:R,en_cuarentena:!1},ji.set(R,j)),j.en_cuarentena=C[pe+N]===1;for(let K=0;K<c;K++)l[K].vista?.(Ue[K],C,N,j);return j},estado(){if(z(),fn!==W){fn=W,mn.__t=W*h;for(let R=0;R<di.length;R++)mn[di[R][0]]=di[R][1](C)}return mn},cuando(R,N,j){typeof N=="function"&&(j=N,N="*");let K=`${R}|${N}`,Te=pn.get(K);Te||(Te=[],pn.set(K,Te)),Te.push(j);let J=Te;return()=>{let De=J.indexOf(j);De>=0&&J.splice(De,1)}},porque(R,N){return R&&typeof R=="object"&&(N=R.id,R=R.evento),Q.get(`${R}|${N===void 0?"*":N}`)??null},eventos(){let R=[];for(let N=0;N<b;N++)R.push({paso:A[N*3],evento:V[A[N*3+1]].nombre,id:A[N*3+2]>=0?d[A[N*3+2]].id:"",dato:$[N]});return R},auditar:vt,seguir(R,{cada_s:N=1}={}){z();let j=di.find(K=>K[0]===R);if(!j)throw new Error(`Ollin: no hay casilla «${R}» en M.estado()`);Xi.has(R)||Xi.set(R,{cada:Math.max(1,Math.round(N*1e3/h)),leer:j[1],t:[],v:[],sig:W}),Cr()},historial(R){let N=Xi.get(R);return N?{t_s:N.t,valor:N.v}:null},marcar(R){z(),Ar.set(R,{paso:W,acu:C.slice(ge,ge+2*S)})},balance(R,{desde:N}={}){z();let j=x(R),K=N?Ar.get(N):null,Te=[];if(N&&!K)throw new Error(`Ollin: no hay ninguna marca «${N}»`);for(let J=0;J<S;J++){let De=me[J]%y,oe=F[J]%y;if(De!==j&&oe!==j)continue;let xe=C[ge+J]+C[ge+S+J]-(K?K.acu[J]+K.acu[S+J]:0);xe!==0&&Te.push({libro:X[te[J]].id,unidad:X[te[J]].unidad,de:d[De].id,a:d[oe].id,motivo:G[he[J]],cantidad:xe})}return Te},huella(){z();let[R,N]=za(new Uint8Array(C.buffer,C.byteOffset,C.byteLength));return[R,N]=za(new Uint8Array(A.buffer,0,b*12),R,N),[R,N]=za(Uint8Array.of(W&255,W>>>8&255,W>>>16&255,W>>>24,...ue),R,N),ko(R)+ko(N)},guardar(){z();let R=new Uint8Array(C.buffer,C.byteOffset,C.byteLength),N="";for(let j=0;j<R.length;j++)N+=(R[j]<16?"0":"")+R[j].toString(16);return JSON.stringify({ollin:ye.version,tam:M,paso:W,iBit:le,apagados:Array.from(ue),fallas:Se,nEv:b,ev:Array.from(A.subarray(0,b*3)),evd:Array.from($.subarray(0,b)),semilla:t,iniciales:Ie,bitacora:ke,tot0:Array.from($e),estado:N})},cargar(R){z();let N=JSON.parse(R);if(JSON.stringify(N.ollin)!==JSON.stringify(ye.version)||N.tam!==M)throw new Error("Ollin: estado guardado de otra versión o de otra mesa: la práctica empieza de cero");let j=new Uint8Array(C.buffer,C.byteOffset,C.byteLength);for(let K=0;K<j.length;K++)j[K]=parseInt(N.estado.substr(K*2,2),16);W=N.paso,le=N.iBit,ue.set(N.apagados),Se=N.fallas,b=N.nEv,A.set(N.ev),$.set(N.evd),I=b,se=b,Q.clear(),T=0,k=-1,ye.factor=1,ke.length=0;for(let K of N.bitacora)ke.push(K);$e.set(N.tot0),fn=-1},reporte(){return z(),{ollin:ye.version,semilla:t,paso:W,iniciales:Ie,bitacora:ke.slice(),fallas:Ye.slice(),huella:ye.huella()}},bitacora:()=>ke.slice(),interno(){return z(),{E:C,N:y,NL:E,NC:S,TAM:M,libros:X,campos:Y,ents:d,motivos:G,oCam:Me,oExt:Oe,oCuar:pe,oAcu:ge,ctxs:Ue,modulos:l}}};for(let R=0;R<c;R++)for(let[N,j]of Object.entries(l[R].acciones||{})){if(N in ye)throw new Error(`Ollin: la acción «${N}» de «${l[R].id}» choca con el núcleo o con otro módulo`);ye[N]=(...K)=>{if(!g)return j.definir?.({entidad:f,indice:x,entidades:d,tiene:J=>p.has(J)},...K),_.push([R,N,K]),ye;let Te=j.preparar(Ue[R],...K);return ke.push({paso:W,mod:R,acc:N,v:Array.from(Te)}),fn=-1,ye}}for(let R=0;R<c;R++)for(let[N,j]of Object.entries(l[R].consultas||{})){if(N in ye)throw new Error(`Ollin: la consulta «${N}» de «${l[R].id}» choca con el núcleo o con otro módulo`);ye[N]=(...K)=>(z(),j(Ue[R],C,...K))}return ye}var hn={version:"1.3.0",fecha:"2026-12-24",nota:"Tabla del módulo térmico de Ollin. Cada valor trae su fuente (claves en «fuentes», las mismas de docs/motor.md §1.4). Un dato sin fuente abierta va con «verificar»: si además no tiene valor (null), la mesa que lo necesite no se arma. Unidades SI salvo que el nombre diga otra cosa.",fuentes:{MI:"MakeItFrom, IEC 60672 tipo C 110, porcelana silícea (makeitfrom.com/material-properties/Plastic-Processed-Siliceous-Porcelain-IEC-60672-Type-C-110)",N:"NIST Chemistry WebBook (webbook.nist.gov): agua ID=C7732185, etanol ID=C64175, cloruro de sodio ID=C7647145",O:"OpenStax, University Physics Volume 2 (CC BY), cap. 1: tablas 1.3, 1.4 y 1.5",O1:"OpenStax, University Physics Volume 1 (CC BY), tabla 14.2",P:"PubChem (PUG-View): etanol CID 702, cloruro de sodio CID 5234, sacarosa CID 5988",F:"Flinn Scientific, citada en plantilla/modelos/mechero/datos.json (fuente S1)",A:"Arizona State University, citada en plantilla/modelos/mechero/datos.json (fuente S2)",R:"docs/referencias/calor.md (fichero de referencias de calor). §2, alambre de nicrom: verificado con Claude Science el 16 dic 2026 (modelo de bloque único; script calculos_lab.py) y aprobado por Gato; fichas Nichrome 80 y Kanthal Nikrothal citadas ahí"},sustancias:{agua:{c_liquido:{valor:4186,unidad:"J/(kg·K)",fuente:"O t. 1.3"},c_vapor:{valor:2020,unidad:"J/(kg·K)",fuente:"O t. 1.3"},calor_vaporizacion:{valor:2256e3,unidad:"J/kg",fuente:"O t. 1.4"},ebullicion_normal_K:{valor:373.15,unidad:"K",fuente:"O t. 1.4 (100.0 °C)"},masa_molar_kg_mol:{valor:.0180153,unidad:"kg/mol",fuente:"N (encabezado de la página del agua)",verificar:"valor de libro; confirmar con la página a la vista"},densidad_kg_m3:{valor:998.2,unidad:"kg/m³",fuente:"O1 t. 14.2 (20 °C)"},antoine_ebullicion:{valor:[5.08354,1663.125,-45.622],unidad:"log10 P(bar) = A − B/(T(K) + C)",fuente:"N (Bridgeman y Aldrich, 1964), 344 a 373 K"},antoine:{valor:[4.6543,1435.264,-64.848],unidad:"log10 P(bar) = A − B/(T(K) + C)",fuente:"N (Stull, 1947), 255.9 a 373 K; para evaporar sin hervir"}},etanol:{c_liquido:{valor:2450,unidad:"J/(kg·K)",fuente:"O t. 1.3"},calor_vaporizacion:{valor:854e3,unidad:"J/kg",fuente:"O t. 1.4"},ebullicion_normal_K:{valor:351.45,unidad:"K",fuente:"O t. 1.4 (78.3 °C)"},masa_molar_kg_mol:{valor:.04607,unidad:"kg/mol",fuente:"P"},densidad_kg_m3:{valor:789.3,unidad:"kg/m³",fuente:"P (CRC, 95.ª ed.), 20 °C"},antoine:{valor:[5.24677,1598.673,-46.424],unidad:"log10 P(bar) = A − B/(T(K) + C)",fuente:"N (Ambrose y Sprake, 1970), 292.77 a 366.63 K"}},sal:{c_solido:{valor:864,unidad:"J/(kg·K)",fuente:"N (Shomate, Chase 1998): 50.50 J/(mol·K) a 298 K entre 58.44 g/mol"},masa_molar_kg_mol:{valor:.05844,unidad:"kg/mol",fuente:"P"},iones:{valor:2,fuente:"NaCl → Na⁺ + Cl⁻"},densidad_kg_m3:{valor:2170,unidad:"kg/m³",fuente:"P (CRC, 94.ª ed.), 25 °C"},solubilidad_g_100g:{valor:[[25,36]],unidad:"[°C, g por 100 g de agua]",fuente:"P (CRC, 94.ª ed.)"},solubilidad_caliente_pendiente:{valor:null,candidato:[100,40.1],fuente:"P (Merck Index, 2013): 1 g en 2.6 mL de agua hirviendo",verificar:"supone que los mL se miden en caliente; cuando se confirme (T7) entra como segundo punto de solubilidad_g_100g"}},azucar:{c_solido:{valor:null,verificar:"calor específico de la sacarosa: sin fuente abierta"},masa_molar_kg_mol:{valor:.3423,unidad:"kg/mol",fuente:"P",verificar:"valor de libro; confirmar con la página a la vista"},iones:{valor:1,fuente:"no se disocia"},solubilidad_g_100g:{valor:[[25,200.6]],unidad:"[°C, g por 100 g de agua]",fuente:"P (ICSC): 200 g por 100 mL a 25 °C"}},arena:{c_solido:{valor:840,unidad:"J/(kg·K)",fuente:"O t. 1.3 («concreto, granito»: aproximación)"},densidad_kg_m3:{valor:2600,unidad:"kg/m³",verificar:"sin fuente abierta (igual que en sustancias.json)"}}},materiales:{vidrio:{calor_especifico:{valor:840,unidad:"J/(kg·K)",fuente:"O t. 1.3"}},borosilicato:{calor_especifico:{valor:840,unidad:"J/(kg·K)",fuente:"O t. 1.3 (vidrio genérico)",verificar:"la ficha de DURAN solo trae gráfica"}},cobre:{calor_especifico:{valor:387,unidad:"J/(kg·K)",fuente:"O t. 1.3"}},hierro:{calor_especifico:{valor:452,unidad:"J/(kg·K)",fuente:"O t. 1.3 (hierro, acero)"}},aluminio:{calor_especifico:{valor:900,unidad:"J/(kg·K)",fuente:"O t. 1.3"}},madera:{calor_especifico:{valor:1700,unidad:"J/(kg·K)",fuente:"O t. 1.3"}},porcelana:{calor_especifico:{valor:830,unidad:"J/(kg·K)",fuente:"MI",verificar:"porcelana C 110, el tipo de la de laboratorio; la página no dice a qué temperatura. Confirmar con una ficha de laboratorio (Engineering ToolBox da 1070 a 1085, sin decir qué porcelana)"}},acero_inoxidable:{calor_especifico:{valor:null,verificar:"sin fuente abierta"}},nicromo:{calor_especifico:{valor:450,unidad:"J/(kg·K)",fuente:"R §2 (0.44–0.46 J/(g·°C) a 20 °C; sube a ≈ 0.63 a 800 °C)",verificar:"valor tomado del fichero; el carril A no abrió la ficha de Kanthal. No cambia los tiempos del alambre (salen de τ), solo cuánta energía guarda"}},laton:{calor_especifico:{valor:null,verificar:"sin fuente abierta"}},tela_asbesto:{calor_especifico:{valor:null,verificar:"sin fuente abierta"}}},alambres:{"nicrom_0.5mm":{diametro_mm:{valor:.5,unidad:"mm",fuente:"R §2 (aprobado por Gato, 16 dic)"},tau_calentar_s:{valor:1.2,unidad:"s",fuente:"R §2: hacia la temperatura máxima en la flama azul (modelo completo: 1.0–1.3 s)"},maximo_en_flama_C:{valor:950,unidad:"°C",fuente:"R §2: 862–955 °C en flama de 1300 °C con gases de 1.5 a 6 m/s"},tau_enfriar_s:{valor:4.8,unidad:"s",fuente:"R §2: hacia el ambiente (modelo completo: 4.5–5.2 s)"},rojo_C:{valor:800,unidad:"°C",fuente:"R §2: bandera alambre_rojo, rojo cereza opaco (aprobado por Gato, 16 dic; antes 900)"},deja_de_brillar_C:{valor:525,unidad:"°C",fuente:"R §2: punto de Draper"},histeresis_rojo_C:{valor:25,unidad:"°C",ilustrativo:"sin fuente: solo evita que la bandera parpadee justo en 800 °C"}}},flama:{azul_punta_C:{valor_min:1200,valor_max:1500,unidad:"°C",fuente:"A («about 1200 °C») y F (1500 °C)"},azul_cono_C:{valor_min:300,valor_max:350,unidad:"°C",fuente:"F: dentro del cono de gas sin quemar"},azul_pared_C:{valor:null,verificar:"sin fuente abierta; la orilla sí quema la madera (University of Waterloo, Chem 13 News)"},azul_envoltura_C:{valor:null,verificar:"sin fuente abierta"},amarilla_C:{valor:null,verificar:"no se encontró"}}};var it=273.15,By=567e-10,Tr=2.302585092994046,ky=.2,Gy=8.314462618,Vy=44.097,Ti=1e-6,Mr=1,Sr=5e3,Hy=4,Up=["liquido","disuelto","solido"],dn=0,Ia=1,Nu=2,Op=["apagada","amarilla","azul","calada","sopla"],Fp=["ninguno","aviso","rojo"],Qt=Object.keys(hn.sustancias),we=Qt.length,Ct=r=>r-r===0,Tt=(r,e)=>{if(typeof r!="number"||!Ct(r))throw new Error(`Ollin: ${e} debe ser un número (llegó ${r})`);return r},tt=(r,e)=>{if(Tt(r,e)<0)throw new Error(`Ollin: ${e} no puede ser negativo (llegó ${r})`);return r},zp={id:"termico",version:"1.6.1",interfaz:1,requiere:[],libros:{energia:{unidad:"J"},masa:{unidad:"kg",porSustancia:Qt,partes:Up,noNegativa:!0}},campos:{temperatura_K:{unidad:"K",inicial:it+20,min:Mr,max:Sr,lectura:"°C"},potencia_W:{unidad:"W",inicial:0,min:-1e6,max:1e6},flama_W:{unidad:"W",inicial:0,min:0,max:1e6},flama_de:{unidad:"índice",inicial:-1,min:-1,max:1e6},hirviendo:{unidad:"0/1",inicial:0,min:0,max:1},racha:{unidad:"pasos",inicial:0,min:-1e9,max:1e9},hierve:{unidad:"0/1",inicial:0,min:0,max:1},ebullicion_K:{unidad:"K",inicial:0,min:0,max:Sr},vapor_kg_s:{unidad:"kg/s",inicial:0,min:0,max:1e3},pos_x:{unidad:"m",inicial:0,min:-1e3,max:1e3},pos_y:{unidad:"m",inicial:0,min:-1e3,max:1e3},pos_z:{unidad:"m",inicial:0,min:-1e3,max:1e3},con_pos:{unidad:"0/1",inicial:0,min:0,max:1},cercania:{unidad:"0–1",inicial:0,min:0,max:1},caliente:{unidad:"0/1",inicial:0,min:0,max:1},casi_seco:{unidad:"0/1/2",inicial:0,min:0,max:2},seco:{unidad:"0/1",inicial:1,min:0,max:1},saturado:{unidad:"0/1",inicial:0,min:0,max:1},cristales:{unidad:"0/1",inicial:0,min:0,max:1},agitacion:{unidad:"0–1",inicial:0,min:0,max:1},mezcla_sin_datos:{unidad:"0/1",inicial:0,min:0,max:1},llave:{unidad:"grados",inicial:0,min:0,max:360},collarin:{unidad:"grados",inicial:0,min:0,max:360},encendida:{unidad:"0/1",inicial:0,min:0,max:1},tipo_flama:{unidad:"0–4",inicial:0,min:0,max:4},util_W:{unidad:"W",inicial:0,min:0,max:1e6},cerca_azul:{unidad:"0–1",inicial:0,min:0,max:1},rojo:{unidad:"0/1",inicial:0,min:0,max:1},riesgo_violenta:{unidad:"0/1",inicial:0,min:0,max:1},gas_g_s:{unidad:"g/s",inicial:0,min:0,max:1e3},gas_suelto_g:{unidad:"g",inicial:0,min:0,max:1e3},sopla_s:{unidad:"s",inicial:0,min:0,max:1e6},sostiene:{unidad:"índice",inicial:-1,min:-1,max:1e6},mano_K:{unidad:"K",inicial:it+20,min:Mr,max:Sr},mano_nivel:{unidad:"0/1/2",inicial:0,min:0,max:2},mano_causa:{unidad:"índice",inicial:-1,min:-1,max:1e6}},derivadas:{temperatura:{unidad:"K",min:Mr,max:Sr,lectura:"°C"}},subpasos:1,datos:hn,eventos:{hierve:{umbral:!0,atencion:!0,entra:"4 pasos seguidos hirviendo (0.2 s)",sale:"20 pasos seguidos sin hervir (1 s)",evento_salida:"deja_de_hervir",causa(r,e,t){let i=r.mio,n=i.cont[t];if(!(n>=0))return null;let a=0;for(let s=0;s<we;s++)a+=e[i.casM[s*3+1]+n];return{causa:"llega_a_ebullicion",datos:{temperatura_C:e[i.o_temperatura_K+n]-it,ebullicion_C:e[i.o_ebullicion_K+n]-it,ebullicion_agua_del_lugar_C:Du(r,e[i.xAmb+1])-it,presion_kPa:e[i.xAmb+1]*.001,disuelto_g:a*1e3,calor_de_flama_W:e[i.o_flama_W+t]},regla:"temperatura_C >= ebullicion_C",que_lo_cambiaria:[{que:"calor_de_flama_W",hacia:"menos",hasta:null},{que:"presion_kPa",hacia:"mas",hasta:null}]}}},se_seca:{atencion:!0},casi_seco:{umbral:!0,atencion:!0,entra:"menos de casi_seco_mL.entra de líquido",sale:"más de casi_seco_mL.sale"},cristaliza:{umbral:!0,entra:"aparece el primer cristal",sale:"ya no quedan cristales",causa:(r,e,t)=>Xp(r,e,t,"queda_solido_y_ya_casi_no_cabe","sin_disolver_g > 0 y disuelto_g >= 0.98 * maximo_g")},se_satura:{umbral:!0,entra:"lo disuelto llega al máximo",sale:"baja de 98 % del máximo",causa:(r,e,t)=>Xp(r,e,t,"disuelto_llega_al_maximo","disuelto_g >= maximo_g")},caliente:{umbral:!0,entra:"sube de caliente_C.entra",sale:"baja de caliente_C.sale",evento_salida:"se_enfria"},se_enciende:{},se_apaga:{causa(r,e,t,i){let n=r.mio,a=n.fl,s=Math.min(1,e[n.o_llave+t]/a.llave_max_grados),o=a.aire_primario_max*Math.min(1,e[n.o_collarin+t]/a.collarin_max_grados),u={gas:s,aire_primario:o,flama_anterior:i,aire_max_sin_soplar:a.lambda_2,gas_min_para_soplar:a.gas_poco,sopla_apaga_s:a.sopla_apaga_s};return s>0?i===4?{causa:"flama_despegada",datos:u,regla:"aire_primario > aire_max_sin_soplar y gas >= gas_min_para_soplar durante sopla_apaga_s",que_lo_cambiaria:[{que:"aire_primario",hacia:"menos",hasta:a.lambda_2},{que:"gas",hacia:"menos",hasta:a.gas_poco}]}:{causa:"se_apago_a_mano",datos:u,regla:"encendida == 0",que_lo_cambiaria:[]}:{causa:"se_cerro_el_gas",datos:u,regla:"gas == 0",que_lo_cambiaria:[{que:"gas",hacia:"mas",hasta:null}]}}},llamarada:{atencion:!0,causa(r,e,t,i){let n=r.mio.gas;return n?{causa:"gas_suelto_en_rango",datos:{gas_fraccion:i,limite_inferior:n.lie,limite_superior:n.lse,volumen_L:n.vol_m3*1e3},regla:"gas_fraccion >= limite_inferior al prender (arriba del superior prende por la orilla de la nube)",que_lo_cambiaria:[{que:"gas_fraccion",hacia:"menos",hasta:n.lie}]}:null}},peligro_aviso:{umbral:!0,entra:"lo más caliente cerca de la mano llega a peligro.aviso_C (o baja de rojo a aviso)",sale:"baja de aviso_C − histeresis_C",evento_salida:"peligro_pasa"},peligro_rojo:{umbral:!0,atencion:!0,entra:"llega a peligro.rojo_C",sale:"baja de rojo_C − histeresis_C"},alambre_rojo:{umbral:!0,entra:"el alambre llega a su rojo_C (tabla «alambres»: 800 °C, rojo cereza opaco)",sale:"baja de rojo_C − histeresis_rojo_C",evento_salida:"alambre_deja_el_rojo"},ebullicion_violenta:{umbral:!0,atencion:!0,entra:"recipiente de boca angosta en la flama, líquido quieto y a menos de ebullicion_violenta.margen_C de hervir",sale:"se retira de la flama, se agita, se seca o se enfría margen_C + histeresis_C",evento_salida:"ebullicion_violenta_pasa"}},limites:[{que:"Un cuerpo, una sola temperatura",deja_de_valer:"cuerpo largo o grueso calentado de un lado",hace:"la pieza lo parte en tramos"},{que:"El líquido es una sola temperatura",deja_de_valer:"líquido quieto calentado solo del fondo (hervor violento, §2.7)",hace:"la proyección no se simula (no hay evento «proyecta»); sí se avisa el riesgo con «ebullicion_violenta»"},{que:"El alambre delgado sigue una exponencial de calibración",deja_de_valer:"otra flama que la azul de 1300 °C, otro grosor, alambre a medias dentro de la flama",hace:"solo calienta en la flama azul; cada grosor es una fila de la tabla «alambres»; se aleja ≤ 27 °C del modelo completo"},{que:"Método de primer orden (Euler implícito)",deja_de_valer:"algo cambia más rápido que el paso de 50 ms",hace:"llega al mismo final y conserva la energía; el camino se suaviza"},{que:"La flama es una zona con potencia de calibración",deja_de_valer:"viento, varias flamas sobre un mismo cuerpo",hace:"cada cuerpo recibe de una sola flama; el viento no se simula"},{que:"El cono de gas sin quemar es una pregunta (M.enFlama), no una zona fría para los cuerpos",deja_de_valer:"un cuerpo chico puesto justo adentro del cono",hace:"la zona caliente lo calienta como siempre; la pieza que entra a la flama pregunta con M.enFlama. El alto del cono sale de una rapidez del gas supuesta"},{que:"Tipo de flama por cortes de calibración",deja_de_valer:"se quiere el mechero real: los cortes del collarín, cuánto calienta la calada y cuánto dura la que sopla no tienen fuente",hace:"luminosa, azul, calada o sopla según collarín y llave; la calada y la que sopla calientan una fracción de la azul (factor_calada, factor_sopla) en la misma zona; la que sopla se apaga a los sopla_apaga_s. La calada no calienta el tubo del mechero (no es un cuerpo de Ollin todavía)"},{que:"Gasto de gas de calibración",deja_de_valer:"se quiere el gasto real del mechero de la escuela o su relación con la potencia útil",hace:"gas_g_s = gasto_max_g_s × llave / llave_max (lineal); gasto_max_g_s es de prueba, «verificar» (T8). La potencia útil sigue saliendo de potencia_util_W, no del gasto"},{que:"Gas suelto como un solo número cerca de la boca",deja_de_valer:"importa dónde está el gas (corrientes, cuarto cerrado) o la llamarada",hace:"se junta lo que no arde y se dispersa con τ = gas_ventila_s. La llamarada es un evento al prender (fracción de gas en flama.llamarada.volumen_L, un supuesto, desde el límite inferior del propano; arriba del superior prende por la orilla de la nube, que no se dibuja aparte): no tiene tamaño, forma ni calor, y solo la prende la flama del propio quemador"},{que:"Convección al aire y películas con coeficiente constante",deja_de_valer:"corriente fuerte; líquido hirviendo o agitado",hace:"calibración; se declara"},{que:"Lo disuelto sube el punto de ebullición con la cuenta ideal",deja_de_valer:"salmuera concentrada (al saturar da +5.7 °C y lo medido es +8.3 °C)",hace:"se declara en la ficha"},{que:"Mezclas de líquidos con la cuenta ideal",deja_de_valer:"agua con alcohol (sin coeficientes de actividad con fuente)",hace:"marca «no_se_simula»: la ebullición es solo una tendencia"},{que:"Presión de vapor del agua con Antoine por tramos",deja_de_valer:"fuera de 0.5 a 1.1 bar de presión del ambiente",hace:"el mundo no se arma con esa presión"},{que:"Sin calor de disolución ni de mezcla",deja_de_valer:"sales que enfrían o calientan mucho al disolverse",hace:"lista cerrada de sustancias"},{que:"El vapor desaparece al ambiente",deja_de_valer:"recipiente tapado o cerrado",hace:"no se simula"},{que:"Sin hollín ni daño por temperatura",deja_de_valer:"flama amarilla sobre algo frío; vidrio sobrecalentado; azúcar a más de 160 °C",hace:"todavía no se simula (pendiente de datos «verificar»)"},{que:"La temperatura «cerca de la mano» es la del cuerpo más caliente a menos de un radio, o la de la flama si la mano entra a su zona",deja_de_valer:"aire caliente sobre una flama fuera de la zona declarada",hace:"no se simula el aire: solo cuerpos y zonas"}],entidades(r){for(let e of r.entidades.slice())!e.deposito&&e.clase==="objeto"&&e.props.capacidad_mL!==void 0&&r.entidad(`${e.id}:contenido`,{clase:"contenido",de:r.indice(e.id),props:{}});r.entidad("fuente",{deposito:!0,clase:"deposito"}),r.tiene("mano")||r.entidad("mano",{deposito:!0,clase:"mano"})},armar(r){let e=r.N,t=r.entidades,i=Hy*e,n=c=>new Float64Array(c),a=c=>new Int32Array(c).fill(-1),s=r.cal("termico"),o=r.mio={N:e,KMAX:i,iAmb:r.indice("ambiente"),iEst:r.indice("estante"),iFue:r.indice("fuente"),iMano:r.indice("mano"),tipo:new Uint8Array(e),de:a(e),cont:a(e),Cf:n(e),Ga:n(e),eA:n(e),Asup:n(e),Amoj:n(e),flamas:[],tauCal:n(e),TmaxK:n(e),rojoK:n(e),histRojo:n(e),brillaK:n(e),Gw:n(e),Gf:n(e),angosta:new Uint8Array(e),viol:null,cl:n(we),cs:n(we),cv:n(we),Lv:n(we),Tn:n(we),Mm:n(we),iones:n(we),rho:n(we),volatil:new Uint8Array(we),soluto:new Uint8Array(we),antE:n(we*3),antV:n(we*3),sol:[],hPel:tt(s.h_pelicula_W_m2K,"termico.h_pelicula_W_m2K"),hSeco:tt(s.h_seco_W_m2K,"termico.h_seco_W_m2K"),ke:tt(s.k_e_kg_s_m2_Pa,"termico.k_e_kg_s_m2_Pa"),kd:tt(s.k_d_1_s,"termico.k_d_1_s"),util:tt(s.potencia_util_W,"termico.potencia_util_W"),fl:(tt(s.flama.factor_calada,"termico.flama.factor_calada"),tt(s.flama.factor_sopla,"termico.flama.factor_sopla"),tt(s.flama.sopla_apaga_s,"termico.flama.sopla_apaga_s"),s.flama),cal:s.caliente_C,casi:s.casi_seco_mL,contacto:s.contacto_W_m2K,pel:r.cal("peligro"),zonaAzul_K:it+hn.flama.azul_punta_C.valor_min,cono:s.flama.cono?{radio:tt(s.flama.cono.radio_m,"termico.flama.cono.radio_m"),rapidez:tt(s.flama.cono.rapidez_max,"termico.flama.cono.rapidez_max"),pared:tt(s.flama.cono.pared_m,"termico.flama.cono.pared_m"),punta:tt(s.flama.cono.punta_m,"termico.flama.cono.punta_m")}:null,gas:s.flama?.gasto_max_g_s===void 0?null:{max:tt(s.flama.gasto_max_g_s,"termico.flama.gasto_max_g_s"),tau:tt(s.flama.gas_ventila_s,"termico.flama.gas_ventila_s")||1,vol_m3:s.flama.llamarada?tt(s.flama.llamarada.volumen_L,"termico.flama.llamarada.volumen_L")*.001:0,lie:s.flama.llamarada?tt(s.flama.llamarada.limite_inferior,"termico.flama.llamarada.limite_inferior"):0,lse:s.flama.llamarada?tt(s.flama.llamarada.limite_superior,"termico.flama.llamarada.limite_superior"):0},A:n(e*e),b:n(e),x:n(e),T:n(e),C:n(e),Gr:n(e),Gi:n(e),src:n(e),act:new Uint8Array(e),fijo:new Uint8Array(e),teb:n(e),md:n(e*we),xs:n(we),ord:new Int32Array(e),cuAire:a(e),cuRad:a(e),cuFuente:a(e),cuFlama:new Map,cuPar:a(e*e),cuInt:a(e),cuSeco:a(e),cuVapE:a(e),cuVapM:a(e*we),cuResE:a(e),cuResM:a(e*we),cuDis:a(e*we),cuCri:a(e*we),cuPonE:a(e),cuPonM:a(e*we*3),cuDerE:a(e),cuDerM:a(e*we*2),cuVerE:new Map,cuVerM:new Map};for(let c=0;c<we;c++){let h=Qt[c],m=g=>r.datoSi("sustancias",h,g),d=g=>{let f=m(g);return f===null?NaN:f};o.cl[c]=d("c_liquido"),o.cs[c]=d("c_solido"),o.cv[c]=m("c_vapor")===null?o.cl[c]:d("c_vapor"),o.Lv[c]=d("calor_vaporizacion"),o.Tn[c]=d("ebullicion_normal_K"),o.Mm[c]=d("masa_molar_kg_mol"),o.iones[c]=m("iones")===null?1:d("iones"),o.rho[c]=d("densidad_kg_m3"),o.volatil[c]=Ct(o.cl[c])&&Ct(o.Lv[c])?1:0,o.soluto[c]=m("solubilidad_g_100g")?1:0;let p=m("antoine_ebullicion")||m("antoine"),_=m("antoine")||m("antoine_ebullicion");for(let g=0;g<3;g++)o.antE[c*3+g]=p?p[g]:NaN,o.antV[c*3+g]=_?_[g]:NaN;o.sol.push(m("solubilidad_g_100g")||[])}let u=tt(s.h_aire_W_m2K,"termico.h_aire_W_m2K"),l=tt(s.emisividad,"termico.emisividad");for(let c=0;c<e;c++){let h=t[c],m=h.props;if(h.clase==="flama"){o.tipo[c]=3,o.flamas.push(c);continue}if(h.deposito){o.tipo[c]=9;continue}if(h.clase==="contenido"){let d=t[h.de].props;o.tipo[c]=1,o.de[c]=h.de,o.cont[h.de]=c,o.Asup[c]=tt(d.area_superficie_cm2??0,`${t[h.de].id}.area_superficie_cm2`)*1e-4,o.Amoj[c]=tt(d.area_mojada_cm2,`${t[h.de].id}.area_mojada_cm2 (el área de líquido que toca el recipiente)`)*1e-4,o.Ga[c]=u*o.Asup[c],o.eA[c]=l*o.Asup[c]}else{if(typeof m.material!="string")throw new Error(`Ollin: «${h.id}» no dice de qué material es`);let d=r.dato("materiales",m.material,"calor_especifico"),p=tt(m.masa_g,`${h.id}.masa_g`)*.001,_=tt(m.area_aire_cm2,`${h.id}.area_aire_cm2`)*1e-4;if(!(p>0))throw new Error(`Ollin: «${h.id}» necesita masa_g mayor que cero`);if(o.Cf[c]=p*d,o.Ga[c]=(m.h_aire_W_m2K===void 0?u:tt(m.h_aire_W_m2K,`${h.id}.h_aire_W_m2K`))*_,o.eA[c]=(m.emisividad===void 0?l:tt(m.emisividad,`${h.id}.emisividad`))*_,m.alambre!==void 0){let g=y=>tt(r.dato("alambres",m.alambre,y),`alambres.${m.alambre}.${y}`),f=g("tau_calentar_s"),x=g("tau_enfriar_s");if(!(f>0)||!(x>0))throw new Error(`Ollin: los tiempos del alambre «${m.alambre}» deben ser mayores que cero`);o.tauCal[c]=f,o.TmaxK[c]=it+g("maximo_en_flama_C"),o.rojoK[c]=it+g("rojo_C"),o.histRojo[c]=g("histeresis_rojo_C"),o.brillaK[c]=it+g("deja_de_brillar_C"),o.Ga[c]=o.Cf[c]/x,o.eA[c]=0}if(m.boca_angosta&&(o.angosta[c]=1,!o.viol)){let g=r.cal("termico.ebullicion_violenta");o.viol={margen:tt(g.margen_C,"termico.ebullicion_violenta.margen_C"),hist:tt(g.histeresis_C,"termico.ebullicion_violenta.histeresis_C"),agita:tt(g.agitacion_min,"termico.ebullicion_violenta.agitacion_min")}}}o.cuAire[c]=r.cuenta("energia",c,0,o.iAmb,0,"al aire"),o.cuRad[c]=r.cuenta("energia",c,0,o.iAmb,0,"radiación"),o.cuFuente[c]=r.cuenta("energia",o.iFue,0,c,0,"fuente de calor")}for(let c of o.flamas)for(let h=0;h<e;h++)o.tipo[h]===0&&o.cuFlama.set(c*e+h,r.cuenta("energia",c,0,h,0,"flama"));for(let c=0;c<e;c++)for(let h=c+1;h<e;h++)o.tipo[c]<=1&&o.tipo[h]<=1&&(o.cuPar[c*e+h]=r.cuenta("energia",c,0,h,0,"contacto"));for(let c=0;c<e;c++){if(o.tipo[c]!==1)continue;let h=o.de[c];o.cuInt[c]=r.cuenta("energia",h,0,c,0,"pared del recipiente"),o.cuSeco[c]=r.cuenta("energia",c,0,h,0,"se secó"),o.cuVapE[c]=r.cuenta("energia",c,0,o.iAmb,0,"vapor"),o.cuResE[c]=r.cuenta("energia",c,0,o.iAmb,0,"residuo al secarse"),o.cuPonE[c]=r.cuenta("energia",o.iEst,0,c,0,"poner");for(let m=0;m<we;m++){let d=`masa:${Qt[m]}`;o.cuVapM[c*we+m]=r.cuenta(d,c,dn,o.iAmb,dn,"vapor"),o.cuResM[c*we+m]=r.cuenta(d,c,dn,o.iAmb,dn,"residuo al secarse"),o.cuDis[c*we+m]=r.cuenta(d,c,Nu,c,Ia,"disolver"),o.cuCri[c*we+m]=r.cuenta(d,c,Ia,c,Nu,"cristalizar");for(let p=0;p<3;p++)o.cuPonM[(c*we+m)*3+p]=r.cuenta(d,o.iEst,p,c,p,"poner")}o.cuDerE[c]=r.cuenta("energia",c,0,o.iAmb,0,"derramar");for(let m=0;m<we;m++)for(let d=0;d<2;d++)o.cuDerM[(c*we+m)*2+d]=r.cuenta(`masa:${Qt[m]}`,c,d,o.iAmb,d,"derramar");for(let m=0;m<e;m++)if(m!==c&&t[m].clase==="contenido"){o.cuVerE.set(c*e+m,r.cuenta("energia",c,0,m,0,"verter"));for(let d=0;d<we;d++)for(let p=0;p<2;p++)o.cuVerM.set(((c*e+m)*we+d)*2+p,r.cuenta(`masa:${Qt[d]}`,c,p,m,p,"verter"))}}o.xK=r.extras(i*3),o.xAmb=r.extras(4);for(let c of Object.keys(zp.campos||{}))o["o_"+c]=r.campo(c);o.evs={};for(let c of["hierve","deja_de_hervir","se_seca","casi_seco","cristaliza","se_satura","caliente","se_enfria","se_enciende","se_apaga","llamarada","peligro_aviso","peligro_rojo","peligro_pasa","alambre_rojo","alambre_deja_el_rojo","ebullicion_violenta","ebullicion_violenta_pasa"])o.evs[c]=r.evento(c)},iniciar(r,e){let t=r.mio,i=t.N,n=r.cal("ambiente");for(let s of Object.keys(zp.campos||{}))t["o_"+s]=r.oCam+t["o_"+s]*i;t.casE=r.casilla("energia",0),t.casM=new Int32Array(we*3);for(let s=0;s<we;s++)for(let o=0;o<3;o++)t.casM[s*3+o]=r.casilla(`masa:${Qt[s]}`,o);t.xK+=r.oExt,t.xAmb+=r.oExt;let a=it+Tt(n.temperatura_C,"ambiente.temperatura_C");e[t.xAmb]=a,e[t.xAmb+1]=Wp(n),e[t.xAmb+2]=jp(n.humedad),e[t.xAmb+3]=n.corriente===void 0?0:tt(n.corriente,"ambiente.corriente");for(let s=0;s<t.KMAX;s++)e[t.xK+s*3]=-1,e[t.xK+s*3+1]=-1;for(let s=0;s<i;s++){if(e[t.o_temperatura_K+s]=a,t.tipo[s]!==0)continue;let o=r.entidades[s].props,u=o.temperatura_C===void 0?a:it+Tt(o.temperatura_C,`${r.entidades[s].id}.temperatura_C`);e[t.casE+s]=t.Cf[s]*(u-it),e[t.o_temperatura_K+s]=u}e[t.o_mano_K+t.iMano]=a},derivar(r,e){let t=r.mio;kp(r,e),No(t,e)},paso(r,e,t){let i=r.mio,n=i.N,a=r.colaCu,s=r.colaQ,o=r.mat,u=1/t,l=r.oCuar,{A:c,b:h,x:m,T:d,C:p,Gr:_,Gi:g,src:f,act:x,fijo:y,teb:E,md:S,tipo:M,de:P,casE:C,casM:O,Cf:U,Ga:X,eA:B,Gw:q,Gf:te}=i,he=e[i.xAmb],re=e[i.xAmb+1],G=e[i.xAmb+2],Y=1+e[i.xAmb+3],ie=0;for(let w=0;w<n;w++){if(x[w]=0,_[w]=0,g[w]=0,f[w]=0,q[w]=0,te[w]=0,M[w]>1||e[l+w])continue;let me=U[w],F=0;if(M[w]===1){if(e[l+P[w]])continue;me=0;for(let ee=0;ee<we;ee++){let de=e[O[ee*3]+w];S[w*we+ee]=0,de>0&&(me+=de*i.cl[ee],F+=de);let be=e[O[ee*3+1]+w]+e[O[ee*3+2]+w];be>0&&(me+=be*i.cs[ee])}}if(p[w]=me,me!==me){e[i.o_temperatura_K+w]=me;continue}if(!(me>0)){e[i.o_hirviendo+w]=0,e[i.o_racha+w]=0,e[i.o_vapor_kg_s+w]=0,M[w]===1&&e[i.o_hierve+w]&&(e[i.o_hierve+w]=0,r.emitir(i.evs.deja_de_hervir,P[w],0));continue}let Z=it+e[C+w]/me;if(d[w]=Z,x[w]=1,_[w]=By*B[w]*(Z*Z+he*he)*(Z+he),f[w]=e[i.o_potencia_W+w]+e[i.o_flama_W+w],q[w]=X[w],i.tauCal[w]>0){let ee=e[i.o_cerca_azul+w];q[w]=(1-ee)*X[w],te[w]=ee*me/i.tauCal[w]}if(M[w]===1){if(g[w]=(F>Ti?i.hPel:i.hSeco)*i.Amoj[w],!(F>Ti)){e[i.o_hirviendo+w]=0,E[w]=0;continue}if(E[w]=qp(r,i,e,w,re),e[i.o_ebullicion_K+w]=E[w],!e[i.o_hirviendo+w]&&i.ke>0&&i.Asup[w]>0)for(let ee=0;ee<we;ee++){if(!(i.xs[ee]>0))continue;o[0]=Tr*(i.antV[ee*3]-i.antV[ee*3+1]/(Z+i.antV[ee*3+2])),r.expEn(o,0);let de=i.xs[ee]*o[0];if(ee===0&&G>0&&(o[0]=Tr*(i.antV[0]-i.antV[1]/(he+i.antV[2])),r.expEn(o,0),de-=G*o[0]),de>0){let be=i.ke*i.Asup[w]*de*1e5*Y;S[w*we+ee]=be,f[w]-=be*(i.Lv[ee]+(i.cl[ee]-i.cv[ee])*(i.Tn[ee]-Z))}}}}for(let w=0;w<3;w++){c.fill(0);for(let F=0;F<n;F++)if(y[F]=!x[F]||e[i.o_hirviendo+F]?1:0,y[F])c[F*n+F]=1,h[F]=x[F]?E[F]:0;else{let Z=q[F]+_[F];c[F*n+F]=p[F]*u+Z+te[F],h[F]=p[F]*u*d[F]+Z*he+f[F]+te[F]*i.TmaxK[F]}for(let F=0;F<n;F++){let Z=g[F];Z>0&&x[F]&&x[P[F]]&&Bp(c,h,y,E,n,P[F],F,Z)}for(let F=0;F<i.KMAX;F++){let Z=e[i.xK+F*3+2];if(!(Z>0))continue;let ee=e[i.xK+F*3],de=e[i.xK+F*3+1];ee<0||!x[ee]||!x[de]||Bp(c,h,y,E,n,ee,de,Z)}for(let F=0;F<n;F++){let Z=F*n,ee=c[Z+F];for(let be=0;be<F;be++){let ge=c[Z+be];ee-=ge*ge}ee=Math.sqrt(ee),c[Z+F]=ee;let de=1/ee;for(let be=F+1;be<n;be++){let ge=be*n,pe=c[ge+F];if(!(pe===0&&F===0)){for(let Me=0;Me<F;Me++)pe-=c[ge+Me]*c[Z+Me];c[ge+F]=pe*de}}}for(let F=0;F<n;F++){let Z=F*n,ee=h[F];for(let de=0;de<F;de++)ee-=c[Z+de]*m[de];m[F]=ee/c[Z+F]}for(let F=n-1;F>=0;F--){let Z=m[F];for(let ee=F+1;ee<n;ee++)Z-=c[ee*n+F]*m[ee];m[F]=Z/c[F*n+F]}let me=!1;for(let F=0;F<n;F++)if(M[F]===1&&x[F]&&!y[F]&&E[F]>0&&m[F]>E[F]){e[i.o_hirviendo+F]=1,me=!0;for(let Z=0;Z<we;Z++)S[F*we+Z]>0&&(f[F]+=S[F*we+Z]*(i.Lv[Z]+(i.cl[Z]-i.cv[Z])*(i.Tn[Z]-d[F])),S[F*we+Z]=0)}if(!me)break}for(let w=0;w<n;w++){let me=g[w];me>0&&x[w]&&x[P[w]]&&(a[ie]=i.cuInt[w],s[ie++]=me*(m[P[w]]-m[w])*t)}for(let w=0;w<i.KMAX;w++){let me=e[i.xK+w*3+2];if(!(me>0))continue;let F=e[i.xK+w*3],Z=e[i.xK+w*3+1];F<0||!x[F]||!x[Z]||(a[ie]=i.cuPar[F*n+Z],s[ie++]=me*(m[F]-m[Z])*t)}for(let w=0;w<n;w++){if(!x[w])continue;let me=m[w]-he;q[w]!==0&&(a[ie]=i.cuAire[w],s[ie++]=q[w]*me*t),te[w]!==0&&(a[ie]=i.cuFlama.get(e[i.o_flama_de+w]*n+w),s[ie++]=te[w]*(i.TmaxK[w]-m[w])*t),_[w]!==0&&(a[ie]=i.cuRad[w],s[ie++]=_[w]*me*t);let F=e[i.o_potencia_W+w];F!==0&&(a[ie]=i.cuFuente[w],s[ie++]=F*t);let Z=e[i.o_flama_W+w];Z!==0&&(a[ie]=i.cuFlama.get(e[i.o_flama_de+w]*n+w),s[ie++]=Z*t)}r.nCola[0]=ie,r.asentar(),ie=0;for(let w=0;w<n;w++){if(M[w]!==1||!x[w])continue;let me=e[C+w],F=0,Z=0;for(let pe=0;pe<we;pe++)F+=e[O[pe*3]+w];if(F>Ti)if(e[i.o_hirviendo+w]){let pe=E[w]-it,Me=me-p[w]*pe;if(Me>0){let Oe=0,ne=0;for(let A=0;A<we;A++){i.xs[A]=0;let $=e[O[A*3]+w];if(!($>0))continue;o[0]=Tr*(i.antE[A*3]-i.antE[A*3+1]/(E[w]+i.antE[A*3+2])),r.expEn(o,0);let b=$*o[0];i.xs[A]=b,Oe+=b}for(let A=0;A<we;A++)i.xs[A]>0&&(i.xs[A]/=Oe,ne+=i.xs[A]*(i.Lv[A]+(i.cl[A]-i.cv[A])*(i.Tn[A]-E[w])));let _e=Me/ne;for(let A=0;A<we;A++){if(!(i.xs[A]>0))continue;let $=_e*i.xs[A],b=e[O[A*3]+w];$>b&&($=b);let v=$*(i.cl[A]*pe+i.Lv[A]+(i.cl[A]-i.cv[A])*(i.Tn[A]-E[w]));a[ie]=i.cuVapM[w*we+A],s[ie++]=$,a[ie]=i.cuVapE[w],s[ie++]=v,me-=v,F-=$,Z+=$}}else e[i.o_hirviendo+w]=0}else for(let pe=0;pe<we;pe++){let Me=S[w*we+pe]*t;if(!(Me>0))continue;let Oe=e[O[pe*3]+w];Me>Oe&&(Me=Oe);let ne=Me*(i.cl[pe]*(d[w]-it)+i.Lv[pe]+(i.cl[pe]-i.cv[pe])*(i.Tn[pe]-d[w]));a[ie]=i.cuVapM[w*we+pe],s[ie++]=Me,a[ie]=i.cuVapE[w],s[ie++]=ne,me-=ne,F-=Me,Z+=Me}e[i.o_vapor_kg_s+w]=Z*u,r.nCola[0]=ie,r.asentar(),ie=0;let ee=0;for(let pe=0;pe<we;pe++)ee+=e[O[pe*3]+w];if(ee<Ti&&!e[i.o_seco+w]){if(ee>0){let Me=La(i,e,w),Oe=it+e[C+w]/Me;for(let ne=0;ne<we;ne++){let _e=e[O[ne*3]+w];_e>0&&(a[ie]=i.cuResM[w*we+ne],s[ie++]=_e,a[ie]=i.cuResE[w],s[ie++]=_e*i.cl[ne]*(Oe-it))}}let pe=0;for(let Me=0;Me<we;Me++){let Oe=e[O[Me*3+1]+w];Oe>0&&(a[ie]=i.cuCri[w*we+Me],s[ie++]=Oe),pe+=Oe+e[O[Me*3+2]+w]}r.nCola[0]=ie,r.asentar(),ie=0,pe>0||r.mover(i.cuSeco[w],e[C+w]),e[i.o_hirviendo+w]=0,e[i.o_seco+w]=1,e[i.o_saturado+w]=0,r.emitir(i.evs.se_seca,P[w],0)}else if(ee>=Ti){e[i.o_seco+w]=0;let pe=e[O[0]+w];if(pe>Ti){let Me=La(i,e,w),Oe=e[C+w]/Me,ne=0,_e=0;for(let A=0;A<we;A++){if(!i.soluto[A])continue;let $=e[O[A*3+1]+w],b=e[O[A*3+2]+w];if(!($>0)&&!(b>0))continue;let v=Uu(i.sol[A],Oe)*pe/100;if($>v)r.mover(i.cuCri[w*we+A],$-v),ne=1;else if(b>0&&i.kd>0){let I=i.kd*(1+e[i.o_agitacion+w])*(1-$/v)*b*t;I>v-$&&(I=v-$),I>0&&r.mover(i.cuDis[w*we+A],I),$+I>=v*.999999999&&(ne=1)}else $>=v*(e[i.o_saturado+w]?.98:.999999999)&&(ne=1);e[O[A*3+2]+w]>0&&$>=v*.98&&(_e=1)}ne&&!e[i.o_saturado+w]?(e[i.o_saturado+w]=1,r.emitir(i.evs.se_satura,P[w],0)):ne||(e[i.o_saturado+w]=0),_e&&!e[i.o_cristales+w]?(e[i.o_cristales+w]=1,r.emitir(i.evs.cristaliza,P[w],0)):_e||(e[i.o_cristales+w]=0)}}else for(let pe=0;pe<we;pe++){let Me=e[O[pe*3+1]+w];Me>0&&r.mover(i.cuCri[w*we+pe],Me)}let de=e[i.o_racha+w];if(e[i.o_hirviendo+w]){let pe=de>0?de+1:1;e[i.o_racha+w]=pe,!e[i.o_hierve+w]&&pe>=4&&(e[i.o_hierve+w]=1,r.emitir(i.evs.hierve,P[w],0))}else{let pe=de<0?de-1:-1;e[i.o_racha+w]=pe,e[i.o_hierve+w]&&pe<=-20&&(e[i.o_hierve+w]=0,r.emitir(i.evs.deja_de_hervir,P[w],0))}let be=0;for(let pe=0;pe<we;pe++){let Me=e[O[pe*3]+w];Me>0&&(be+=Me/i.rho[pe])}be*=1e6;let ge=e[i.o_casi_seco+w];be>i.casi.sale?e[i.o_casi_seco+w]=1:ge===1&&be<i.casi.entra&&be>0?(e[i.o_casi_seco+w]=2,r.emitir(i.evs.casi_seco,P[w],0)):be===0&&ge!==0&&(e[i.o_casi_seco+w]=0)}kp(r,e);for(let w=0;w<n;w++)if(!(M[w]!==3||e[l+w])){if(e[i.o_tipo_flama+w]!==4){e[i.o_sopla_s+w]=0;continue}e[i.o_sopla_s+w]+=t,e[i.o_sopla_s+w]>=i.fl.sopla_apaga_s-1e-9&&(e[i.o_tipo_flama+w]=0,e[i.o_encendida+w]=0,e[i.o_util_W+w]=0,e[i.o_sopla_s+w]=0,r.emitir(i.evs.se_apaga,w,4),No(i,e))}if(i.gas)for(let w=0;w<n;w++){if(M[w]!==3||e[l+w])continue;let me=e[i.o_llave+w]/i.fl.llave_max_grados,F=i.gas.max*(me>1?1:me>0?me:0),Z=e[i.o_tipo_flama+w],ee=e[i.o_encendida+w]===1&&Z>=1&&Z<=4;e[i.o_gas_g_s+w]=F,e[i.o_gas_suelto_g+w]=(e[i.o_gas_suelto_g+w]+(ee?0:F*t))/(1+t/i.gas.tau)}for(let w=0;w<n;w++){if(M[w]!==0||e[l+w])continue;let me=e[i.o_temperatura_K+w]-it;if(e[i.o_caliente+w]?me<i.cal.sale&&(e[i.o_caliente+w]=0,r.emitir(i.evs.se_enfria,w,me)):me>i.cal.entra&&(e[i.o_caliente+w]=1,r.emitir(i.evs.caliente,w,me)),i.rojoK[w]>0){let Z=e[i.o_temperatura_K+w];e[i.o_rojo+w]?Z<i.rojoK[w]-i.histRojo[w]&&(e[i.o_rojo+w]=0,r.emitir(i.evs.alambre_deja_el_rojo,w,me)):Z>=i.rojoK[w]&&(e[i.o_rojo+w]=1,r.emitir(i.evs.alambre_rojo,w,me))}let F=i.cont[w];if(F>=0&&i.angosta[w]){let Z=e[i.o_riesgo_violenta+F],ee=e[i.o_temperatura_K+F],de=e[i.o_ebullicion_K+F],be=!e[i.o_seco+F]&&!e[l+F]&&de>0&&e[i.o_flama_W+w]>0&&e[i.o_agitacion+F]<i.viol.agita&&ee>=de-i.viol.margen-(Z?i.viol.hist:0)?1:0;be!==Z&&(e[i.o_riesgo_violenta+F]=be,r.emitir(be?i.evs.ebullicion_violenta:i.evs.ebullicion_violenta_pasa,w,ee-it))}}Wy(r,e)},vista(r,e,t,i){let n=r.mio,a=n.tipo[t];if(a===0){i.temperatura_C=e[n.o_temperatura_K+t]-it,i.caliente=e[n.o_caliente+t]===1,i.cercania_flama=e[n.o_cercania+t],i.calor_de_flama_W=e[n.o_flama_W+t],i.hollin_mg=null,i.daño="ninguno",n.rojoK[t]>0&&(i.alambre_rojo=e[n.o_rojo+t]===1,i.brilla=e[n.o_temperatura_K+t]>=n.brillaK[t],i.en_flama_azul=e[n.o_cerca_azul+t]);let s=n.cont[t];if(s>=0&&n.angosta[t]&&(i.riesgo_ebullicion_violenta=e[n.o_riesgo_violenta+s]===1),s>=0){let o=0,u=0,l=0;i.disuelto_g=i.disuelto_g||{},i.solido_g=i.solido_g||{},i.liquidos_g=i.liquidos_g||{};for(let c=0;c<we;c++){let h=e[n.casM[c*3]+s],m=e[n.casM[c*3+1]+s],d=e[n.casM[c*3+2]+s];o+=h,h>0&&(u+=h/n.rho[c]),n.volatil[c]?i.liquidos_g[Qt[c]]=h*1e3:(i.disuelto_g[Qt[c]]=m*1e3,i.solido_g[Qt[c]]=d*1e3,n.soluto[c]&&(l+=d))}i.liquido_g=o*1e3,i.liquido_mL=u*1e6,i.agua_g=e[n.casM[0]+s]*1e3,i.cristales_g=l*1e3,i.temperatura_liquido_C=e[n.o_temperatura_K+s]-it,i.ebullicion_C=o>Ti?e[n.o_ebullicion_K+s]-it:null,i.hierve=e[n.o_hierve+s]===1,i.evapora_g_s=e[n.o_vapor_kg_s+s]*1e3,i.burbujeo=i.hierve&&e[n.o_hirviendo+s]?Math.min(1,i.evapora_g_s/ky):0,i.seco=!(o>=Ti),i.saturado=e[n.o_saturado+s]===1,i.casi_seco=e[n.o_casi_seco+s]===2,i.no_se_simula=e[n.o_mezcla_sin_datos+s]===1?"mezcla de líquidos sin coeficientes con fuente: la ebullición es solo una tendencia":null}}else if(a===3){let s=e[n.o_tipo_flama+t];i.tipo_de_flama=Op[s],i.color=s===1?"amarilla":s===2||s===4?"azul":null,i.potencia_W=e[n.o_util_W+t],i.se_apaga_en_s=s===4?Math.max(0,n.fl.sopla_apaga_s-e[n.o_sopla_s+t]):null,i.llave_grados=e[n.o_llave+t],i.collarin_grados=e[n.o_collarin+t],i.encendida=e[n.o_encendida+t]===1,i.gas_g_s=n.gas?e[n.o_gas_g_s+t]:null,i.gas_sale=n.gas?e[n.o_gas_g_s+t]/(n.gas.max||1):null,i.gas_suelto_g=n.gas?e[n.o_gas_suelto_g+t]:null;let o=n.gas&&n.gas.vol_m3>0?Hp(n,e,t):null;i.gas_fraccion=o,i.gas_inflamable=o===null?null:o>=n.gas.lie,i.cono_m=Gp(n,e,t),i.zona_caliente_C=s===2?n.zonaAzul_K-it:null}else t===n.iMano?(i.temperatura_C=e[n.o_mano_K+t]-it,i.nivel=Fp[e[n.o_mano_nivel+t]],i.causa=e[n.o_mano_causa+t]>=0?r.entidades[e[n.o_mano_causa+t]].id:null,i.sostiene=e[n.o_sostiene+t]>=0?r.entidades[e[n.o_sostiene+t]].id:null):t===n.iAmb&&(i.temperatura_C=e[n.xAmb]-it,i.presion_kPa=e[n.xAmb+1]*.001,i.humedad=e[n.xAmb+2],i.corriente=e[n.xAmb+3],i.ebullicion_agua_C=Du(r,e[n.xAmb+1])-it);return i},planos(r,e){let t=r.mio,i=t.N;for(let n=0;n<i;n++){let a=r.entidades[n].id,s=t.tipo[n];if(s===0){e(`${a}_temperatura`,u=>u[t.o_temperatura_K+n]-it),e(`${a}_caliente`,u=>u[t.o_caliente+n]===1),t.rojoK[n]>0&&e(`${a}_alambre_rojo`,u=>u[t.o_rojo+n]===1);let o=t.cont[n];o>=0&&t.angosta[n]&&e(`${a}_riesgo_ebullicion_violenta`,u=>u[t.o_riesgo_violenta+o]===1),o>=0&&(e(`${a}_hierve`,u=>u[t.o_hierve+o]===1),e(`${a}_liquido_g`,u=>{let l=0;for(let c=0;c<we;c++)l+=u[t.casM[c*3]+o];return l*1e3}),e(`${a}_agua_mL`,u=>u[t.casM[0]+o]/t.rho[0]*1e6),e(`${a}_cristales_g`,u=>{let l=0;for(let c=0;c<we;c++)t.soluto[c]&&(l+=u[t.casM[c*3+2]+o]);return l*1e3}),e(`${a}_seco`,u=>{let l=0;for(let c=0;c<we;c++)l+=u[t.casM[c*3]+o];return!(l>=Ti)}),e(`${a}_temperatura_liquido`,u=>u[t.o_temperatura_K+o]-it))}else s===3&&(e(`${a}_tipo_de_flama`,o=>Op[o[t.o_tipo_flama+n]]),e(`${a}_llave`,o=>o[t.o_llave+n]),e(`${a}_collarin`,o=>o[t.o_collarin+n]))}e("mano_temperatura",n=>n[t.o_mano_K+t.iMano]-it),e("mano_peligro",n=>Fp[n[t.o_mano_nivel+t.iMano]]),e("mano_causa",n=>n[t.o_mano_causa+t.iMano]>=0?r.entidades[n[t.o_mano_causa+t.iMano]].id:""),e("ambiente_temperatura",n=>n[t.xAmb]-it),e("ambiente_presion_kPa",n=>n[t.xAmb+1]*.001),e("ambiente_ebullicion",n=>Du(r,n[t.xAmb+1])-it)},consultas:{masa_g(r,e,t){let i=r.mio,n=r.indice(t),a=i.cont[n],s=Number(r.entidades[n].props.masa_g)||0;if(a>=0)for(let o=0;o<we;o++)for(let u=0;u<3;u++)s+=e[i.casM[o*3+u]+a]*1e3;return s},peligroEn(r,e,t,i){let n=r.mio,a=i===void 0?n.pel.radio_m:i,s=e[n.xAmb],o="ambiente";if(typeof t=="string"){let l=r.indice(t);s=e[n.o_temperatura_K+l],o=t}else for(let l=0;l<n.N;l++){if(n.tipo[l]===0&&e[n.o_con_pos+l]&&!e[r.oCuar+l]){let c=e[n.o_pos_x+l]-t[0],h=e[n.o_pos_y+l]-t[1],m=e[n.o_pos_z+l]-t[2];c*c+h*h+m*m<=a*a&&e[n.o_temperatura_K+l]>s&&(s=e[n.o_temperatura_K+l],o=r.entidades[l].id)}n.tipo[l]===3&&e[n.o_tipo_flama+l]>=1&&e[n.o_tipo_flama+l]<=2&&Ou(n,e,l,t[0],t[1],t[2])>0&&n.zonaAzul_K>s&&(s=n.zonaAzul_K,o=r.entidades[l].id)}let u=s-it;return{temperatura_C:u,nivel:u>=n.pel.rojo_C?"rojo":u>=n.pel.aviso_C?"aviso":"ninguno",causa:o}},enFlama(r,e,t,i){let n=r.mio,a=r.indice(t);if(n.tipo[a]!==3)throw new Error(`Ollin: «${t}» no es una flama`);let[s,o,u]=[Tt(i?.[0],"x"),Tt(i?.[1],"y"),Tt(i?.[2],"z")],l=Gp(n,e,a),c={zona:"fuera",temperatura_C:null,prende:!1,honda_m:null};if(l===null||!e[n.o_con_pos+a])return c;let h=s-e[n.o_pos_x+a],m=u-e[n.o_pos_z+a],d=Math.sqrt(h*h+m*m),p=o-e[n.o_pos_y+a],_=n.cono.radio,g=(_*(l-p)-d*l)/Math.sqrt(_*_+l*l),f=Math.sqrt(d*d+(p-l)*(p-l))<=n.cono.punta;return p<0?c:f?{zona:"punta",temperatura_C:[hn.flama.azul_punta_C.valor_min,hn.flama.azul_punta_C.valor_max],prende:!0,honda_m:g}:Math.abs(g)<=n.cono.pared/2?{zona:"pared",temperatura_C:null,prende:!0,honda_m:g}:g>0?{zona:"cono",temperatura_C:[hn.flama.azul_cono_C.valor_min,hn.flama.azul_cono_C.valor_max],prende:!1,honda_m:g}:d<=n.fl.zona.radio_m&&p<=n.fl.zona.alto_max_m?{zona:"envoltura",temperatura_C:null,prende:!0,honda_m:g}:{...c,honda_m:g}},umbralesPeligro(r){let e=r.mio.pel;return{aviso_C:e.aviso_C,rojo_C:e.rojo_C,histeresis_C:e.histeresis_C,radio_m:e.radio_m}}},invariantes(r,e,t){let i=r.mio,n=0;for(let a=0;a<i.N;a++){if(i.tipo[a]>1||e[r.oCuar+a])continue;let s=e[i.o_temperatura_K+a];s>=Mr&&s<=Sr||(t[a]||(t[a]=1),n++)}return n},culpables(r,e,t,i){let n=r.mio,a=n.N,s=0,o=h=>n.tipo[h]===1?n.de[h]:h,u=h=>{let m=o(h);for(let d=0;d<s;d++)if(i[d]===m)return;i[s++]=m,n.cont[m]>=0&&!e[r.oCuar+n.cont[m]]&&(i[s++]=n.cont[m])};for(let h=0;h<a;h++)n.tipo[h]>1||e[r.oCuar+h]||(!Ct(n.Cf[h])||!Ct(e[n.o_potencia_W+h])||!Ct(e[n.o_flama_W+h])||!Ct(e[n.casE+h])||n.Cf[h]<0)&&u(h);if(s)return s;for(let h=0;h<a;h++)if(!(n.tipo[h]!==1||e[r.oCuar+h]))for(let m=0;m<we*3;m++){let d=e[n.casM[m]+h];if(!Ct(d)||d<0){u(h);break}}if(s)return s;for(let h=0;h<n.KMAX;h++){let m=e[n.xK+h*3+2];if(!Ct(m)||m<0){let d=e[n.xK+h*3];d>=0&&!e[r.oCuar+d]&&u(d)}}if(s)return s;let l=-1,c=0;for(let h=0;h<a;h++){if(n.tipo[h]>1||e[r.oCuar+h])continue;let m=e[n.o_temperatura_K+h];if(Ct(m)){let d=m<Mr?Mr-m:m-Sr;d>c&&(c=d,l=h)}else l<0&&(l=h)}return l>=0&&u(l),s},acciones:{poner:{preparar(r,e,t={}){let i=r.mio,n=i.cont[r.indice(e)];if(!(n>=0))throw new Error(`Ollin: «${e}» no es un recipiente (le falta capacidad_mL)`);let a=new Array(2+we*3).fill(0);a[0]=n,a[1]=t.temperatura_C===void 0?NaN:it+Tt(t.temperatura_C,"temperatura_C");let s=(o,u,l)=>{let c=Qt.indexOf(o);if(c<0)throw new Error(`Ollin: «${o}» no está en la tabla de sustancias: esta mezcla no se simula`);let h=u===dn?Ct(i.cl[c])?Ct(i.Lv[c])?Ct(i.antE[c*3])?Ct(i.rho[c])?Ct(i.Mm[c])?"":"masa_molar_kg_mol":"densidad_kg_m3":"antoine":"calor_vaporizacion":"c_liquido":Ct(i.cs[c])?u===Ia&&!Ct(i.Mm[c])?"masa_molar_kg_mol":u===Ia&&!i.soluto[c]?"solubilidad_g_100g":"":"c_solido";if(h)throw new Error(`Ollin: falta un dato: ${o}.${h} (no se puede poner como ${Up[u]})`);a[2+c*3+u]+=tt(l,`${o} (g)`)*.001};for(let[o,u]of Object.entries(t))if(o.endsWith("_g")&&typeof u=="number")s(o.slice(0,-2),dn,u);else if(o!=="temperatura_C"&&o!=="disuelto_g"&&o!=="solido_g")throw new Error(`Ollin: poner no entiende «${o}»`);for(let[o,u]of Object.entries(t.disuelto_g||{}))s(o,Ia,u);for(let[o,u]of Object.entries(t.solido_g||{}))s(o,Nu,u);return a},aplicar(r,e,t){let i=r.mio,n=t[0],a=(t[1]===t[1]?t[1]:e[i.xAmb])-it,s=0;for(let o=0;o<we;o++)for(let u=0;u<3;u++){let l=t[2+o*3+u];l>0&&(r.mover(i.cuPonM[(n*we+o)*3+u],l),s+=l*(u===dn?i.cl[o]:i.cs[o])*a)}r.mover(i.cuPonE[n],s)}},verter:{preparar(r,e,t,i={}){let n=r.mio,a=n.cont[r.indice(e)],s=n.cont[r.indice(t)];if(!(a>=0)||!(s>=0)||a===s)throw new Error(`Ollin: verter necesita dos recipientes distintos («${e}» → «${t}»)`);return[a,s,tt(i.masa_g,"masa_g")*.001]},aplicar(r,e,t){let i=r.mio,n=t[0]*i.N+t[1];Vp(r,e,t[0],t[2],(a,s)=>i.cuVerM.get((n*we+a)*2+s),i.cuVerE.get(n))}},derramar:{preparar(r,e,t={}){let i=r.mio.cont[r.indice(e)];if(!(i>=0))throw new Error(`Ollin: «${e}» no es un recipiente (le falta capacidad_mL)`);return[i,tt(t.masa_g,"masa_g")*.001]},aplicar(r,e,t){let i=r.mio,n=t[0];Vp(r,e,n,t[1],(a,s)=>i.cuDerM[(n*we+a)*2+s],i.cuDerE[n])}},contacto:{preparar(r,e,t,i={}){let n=r.mio,a=r.indice(e),s=r.indice(t);if(a===s||n.tipo[a]!==0||n.tipo[s]!==0)throw new Error(`Ollin: un contacto une dos objetos distintos («${e}», «${t}»)`);if(a>s){let u=a;a=s,s=u}let o=i.conductancia_W_K;if(o===void 0){let u=n.contacto?.[i.tipo||"apoyado"];if(u===void 0)throw new Error(`Ollin: falta en la calibración: termico.contacto_W_m2K.${i.tipo||"apoyado"}`);o=u*tt(i.area_cm2,"area_cm2")*1e-4}return[a,s,tt(o,"conductancia_W_K")]},aplicar(r,e,t){let i=r.mio,n=-1;for(let s=0;s<i.KMAX;s++){let o=i.xK+s*3;if(e[o]===t[0]&&e[o+1]===t[1]){n=s;break}n<0&&e[o]<0&&(n=s)}if(n<0)throw new Error("Ollin: ya no caben más contactos en esta mesa");let a=i.xK+n*3;t[2]>0?(e[a]=t[0],e[a+1]=t[1],e[a+2]=t[2]):(e[a]=-1,e[a+1]=-1,e[a+2]=0)}},soltar:{preparar(r,e,t){let i=r.indice(e),n=r.indice(t);if(i>n){let a=i;i=n,n=a}return[i,n]},aplicar(r,e,t){let i=r.mio;for(let n=0;n<i.KMAX;n++){let a=i.xK+n*3;e[a]===t[0]&&e[a+1]===t[1]&&(e[a]=-1,e[a+1]=-1,e[a+2]=0)}}},mover:{preparar(r,e,t){let i=r.indice(e);if(r.mio.tipo[i]!==0)throw new Error(`Ollin: «${e}» no es un objeto que se mueva`);return t?[i,1,Tt(t[0],"x"),Tt(t[1],"y"),Tt(t[2],"z")]:[i,0,0,0,0]},aplicar(r,e,t){let i=r.mio,n=t[0];e[i.o_con_pos+n]=t[1],e[i.o_pos_x+n]=t[2],e[i.o_pos_y+n]=t[3],e[i.o_pos_z+n]=t[4],No(i,e)}},flama:{definir(r,e){r.tiene(e)||r.entidad(e,{deposito:!0,clase:"flama"})},preparar(r,e,t={}){let i=r.indice(e);if(r.mio.tipo[i]!==3)throw new Error(`Ollin: «${e}» no es una flama (se declara con M.flama antes del primer paso)`);if(t.gas!==void 0&&t.gas!=="lp")throw new Error(`Ollin: el gas «${t.gas}» no está en la tabla`);let n=(s,o)=>s===void 0?NaN:tt(s,o),a=t.boca_m;return[i,n(t.llave_grados,"llave_grados"),n(t.collarin_grados,"collarin_grados"),t.encendida===void 0?NaN:t.encendida?1:0,a?Tt(a[0],"x"):NaN,a?Tt(a[1],"y"):NaN,a?Tt(a[2],"z"):NaN]},aplicar(r,e,t){let i=r.mio,n=t[0],a=e[i.o_tipo_flama+n];t[1]===t[1]&&(e[i.o_llave+n]=t[1]>360?360:t[1]),t[2]===t[2]&&(e[i.o_collarin+n]=t[2]>360?360:t[2]),t[3]===t[3]&&(e[i.o_encendida+n]=t[3]),t[4]===t[4]&&(e[i.o_pos_x+n]=t[4],e[i.o_pos_y+n]=t[5],e[i.o_pos_z+n]=t[6],e[i.o_con_pos+n]=1);let s=i.fl,o=Math.min(1,e[i.o_llave+n]/s.llave_max_grados),u=s.aire_primario_max*Math.min(1,e[i.o_collarin+n]/s.collarin_max_grados),l=0;if(e[i.o_encendida+n]&&o>0){let c=a===2?.98:a===1?1.02:1;l=u<s.lambda_1*c?1:u<=s.lambda_2?2:o<s.gas_poco?3:4}else o>0||(e[i.o_encendida+n]=0);if(e[i.o_tipo_flama+n]=l,l!==4&&(e[i.o_sopla_s+n]=0),e[i.o_util_W+n]=i.util*o*(l===2?1:l===1?s.factor_amarilla:l===3?s.factor_calada:l===4?s.factor_sopla:0),l&&!a){r.emitir(i.evs.se_enciende,n,l);let c=Hp(i,e,n);i.gas&&i.gas.vol_m3>0&&c>=i.gas.lie&&(r.emitir(i.evs.llamarada,n,c),e[i.o_gas_suelto_g+n]=0)}else!l&&a&&r.emitir(i.evs.se_apaga,n,a);No(i,e)}},fuente:{preparar(r,e,t={}){let i=r.mio,n=r.indice(e);if(t.al_contenido&&(n=i.cont[n]),!(n>=0)||i.tipo[n]>1)throw new Error(`Ollin: «${e}» no puede recibir una fuente de calor`);let a=Tt(t.potencia_W,"potencia_W");if(a<-1e6||a>1e6)throw new Error("Ollin: potencia_W fuera de rango (±1 000 000 W)");return[n,a]},aplicar(r,e,t){e[r.mio.o_potencia_W+t[0]]=t[1]}},ambiente:{preparar(r,e={}){return[e.temperatura_C===void 0?NaN:it+Tt(e.temperatura_C,"temperatura_C"),e.presion_kPa===void 0&&e.altitud_m===void 0?NaN:Wp(e),e.humedad===void 0?NaN:jp(e.humedad),e.corriente===void 0?NaN:tt(e.corriente,"corriente")]},aplicar(r,e,t){let i=r.mio;for(let n=0;n<4;n++)t[n]===t[n]&&(e[i.xAmb+n]=t[n])}},agitar:{preparar(r,e,t=1){let i=r.mio.cont[r.indice(e)];if(!(i>=0))throw new Error(`Ollin: «${e}» no es un recipiente`);return[i,Math.min(1,tt(t,"nivel"))]},aplicar(r,e,t){e[r.mio.o_agitacion+t[0]]=t[1]}},mano:{preparar(r,e,t={}){return[e?1:0,e?Tt(e[0],"x"):0,e?Tt(e[1],"y"):0,e?Tt(e[2],"z"):0,t.sostiene?r.indice(t.sostiene):-1]},aplicar(r,e,t){let i=r.mio,n=i.iMano;e[i.o_con_pos+n]=t[0],e[i.o_pos_x+n]=t[1],e[i.o_pos_y+n]=t[2],e[i.o_pos_z+n]=t[3],e[i.o_sostiene+n]=t[4]}}}};function Bp(r,e,t,i,n,a,s,o){if(a>s){let u=a;a=s,s=u}t[a]||(r[a*n+a]+=o,t[s]&&(e[a]+=o*i[s])),t[s]||(r[s*n+s]+=o,t[a]?e[s]+=o*i[a]:r[s*n+a]-=o)}function qp(r,e,t,i,n){let a=e.casM,s=r.mat,o=0,u=0,l=-1;for(let m=0;m<we;m++){let d=t[a[m*3]+i];if(e.xs[m]=0,d>0){let _=d/e.Mm[m];e.xs[m]=_,o+=_,u++,l=m}let p=t[a[m*3+1]+i];p>0&&(o+=e.iones[m]*p/e.Mm[m])}for(let m=0;m<we;m++)e.xs[m]/=o;if(t[e.o_mezcla_sin_datos+i]=u>1?1:0,u===1){let m=l;return s[0]=n*1e-5/e.xs[m],r.lnEn(s,0),e.antE[m*3+1]/(e.antE[m*3]-s[0]/Tr)-e.antE[m*3+2]}let c=250,h=450;for(let m=0;m<40;m++){let d=.5*(c+h),p=0;for(let _=0;_<we;_++)e.xs[_]>0&&(s[0]=Tr*(e.antE[_*3]-e.antE[_*3+1]/(d+e.antE[_*3+2])),r.expEn(s,0),p+=e.xs[_]*s[0]);p*1e5<n?c=d:h=d}return .5*(c+h)}function La(r,e,t){let i=0;for(let n=0;n<we;n++){let a=e[r.casM[n*3]+t];a!==0&&(i+=a*r.cl[n]);let s=e[r.casM[n*3+1]+t]+e[r.casM[n*3+2]+t];s!==0&&(i+=s*r.cs[n])}return i}function Uu(r,e){if(!r.length)return 1/0;if(e<=r[0][0])return r[0][1];for(let t=1;t<r.length;t++)if(e<=r[t][0])return r[t-1][1]+(r[t][1]-r[t-1][1])*(e-r[t-1][0])/(r[t][0]-r[t-1][0]);return r[r.length-1][1]}function kp(r,e){let t=r.mio,i=t.N;for(let n=0;n<i;n++)t.tipo[n]===0&&!e[r.oCuar+n]&&(e[t.o_temperatura_K+n]=it+e[t.casE+n]/t.Cf[n]);for(let n=0;n<i;n++){if(t.tipo[n]!==1||e[r.oCuar+n])continue;let a=La(t,e,n);e[t.o_temperatura_K+n]=a>0?it+e[t.casE+n]/a:e[t.o_temperatura_K+t.de[n]];let s=0;for(let o=0;o<we;o++)s+=e[t.casM[o*3]+n];s>Ti&&(e[t.o_ebullicion_K+n]=qp(r,t,e,n,e[t.xAmb+1]))}}function Gp(r,e,t){if(!r.cono||e[r.o_tipo_flama+t]!==2)return null;let i=r.cono.rapidez*Math.min(1,e[r.o_llave+t]/r.fl.llave_max_grados),n=i*i-1;return r.cono.radio*Math.sqrt(n>.35?n:.35)}function Ou(r,e,t,i,n,a){if(!e[r.o_con_pos+t])return 0;let s=r.fl.zona,o=i-e[r.o_pos_x+t],u=a-e[r.o_pos_z+t],l=Math.sqrt(o*o+u*u),c=n-e[r.o_pos_y+t],h=l<=s.radio_m?1:l>=s.radio_m+s.franja_m?0:1-(l-s.radio_m)/s.franja_m,m=c<s.alto_min_m-s.franja_m||c>s.alto_max_m+s.franja_m?0:c<s.alto_min_m?1-(s.alto_min_m-c)/s.franja_m:c>s.alto_max_m?1-(c-s.alto_max_m)/s.franja_m:1;return h*m}function No(r,e){let t=r.N,i=r.ord,n=0;for(let a=0;a<t;a++)r.tipo[a]===0&&(e[r.o_flama_W+a]=0,e[r.o_flama_de+a]=-1,e[r.o_cercania+a]=0,e[r.o_cerca_azul+a]=0,e[r.o_con_pos+a]&&(i[n++]=a));for(let a=1;a<n;a++){let s=i[a],o=a-1;for(;o>=0&&e[r.o_pos_y+i[o]]>e[r.o_pos_y+s];)i[o+1]=i[o],o--;i[o+1]=s}for(let a of r.flamas){let s=e[r.o_util_W+a],o=1;for(let u=0;u<n;u++){let l=i[u],c=Ou(r,e,a,e[r.o_pos_x+l],e[r.o_pos_y+l],e[r.o_pos_z+l]);if(c>e[r.o_cercania+l]&&(e[r.o_cercania+l]=c),r.tauCal[l]>0){e[r.o_tipo_flama+a]===2&&c>e[r.o_cerca_azul+l]&&(e[r.o_cerca_azul+l]=c,e[r.o_flama_de+l]=a);continue}if(!(c>0)||!(s>0)||!(o>0))continue;let h=s*c*o;h>e[r.o_flama_W+l]&&(e[r.o_flama_W+l]=h,e[r.o_flama_de+l]=a),o-=c*o}}}function Wy(r,e){let t=r.mio,i=t.iMano,n=t.pel,a=e[t.xAmb],s=-1,o=e[t.o_sostiene+i];if(o>=0&&!e[r.oCuar+o]&&e[t.o_temperatura_K+o]>a&&(a=e[t.o_temperatura_K+o],s=o),e[t.o_con_pos+i]){let h=e[t.o_pos_x+i],m=e[t.o_pos_y+i],d=e[t.o_pos_z+i],p=n.radio_m*n.radio_m;for(let _=0;_<t.N;_++)if(t.tipo[_]===0&&e[t.o_con_pos+_]&&!e[r.oCuar+_]){let g=e[t.o_pos_x+_]-h,f=e[t.o_pos_y+_]-m,x=e[t.o_pos_z+_]-d;g*g+f*f+x*x<=p&&e[t.o_temperatura_K+_]>a&&(a=e[t.o_temperatura_K+_],s=_)}else if(t.tipo[_]===3){let g=e[t.o_tipo_flama+_];(g===1||g===2)&&t.zonaAzul_K>a&&Ou(t,e,_,h,m,d)>0&&(a=t.zonaAzul_K,s=_)}}e[t.o_mano_K+i]=a,e[t.o_mano_causa+i]=s;let u=a-it,l=e[t.o_mano_nivel+i],c=u>=n.rojo_C||l===2&&u>=n.rojo_C-n.histeresis_C?2:u>=n.aviso_C||l>=1&&u>=n.aviso_C-n.histeresis_C?1:0;c!==l&&(e[t.o_mano_nivel+i]=c,r.emitir(c===2?t.evs.peligro_rojo:c===1?t.evs.peligro_aviso:t.evs.peligro_pasa,i,u))}function Vp(r,e,t,i,n,a){let s=r.mio,o=La(s,e,t),u=0,l=0;for(let m=0;m<we;m++)u+=e[s.casM[m*3]+t]+e[s.casM[m*3+1]+t];if(!(u>0))return;let c=i>=u?1:i/u,h=e[s.casE+t]/o;for(let m=0;m<we;m++)for(let d=0;d<2;d++){let p=e[s.casM[m*3+d]+t]*c;p>0&&(r.mover(n(m,d),p),l+=r.movido[0]*(d===dn?s.cl[m]:s.cs[m])*h)}r.mover(a,l)}function Hp(r,e,t){if(!r.gas||!(r.gas.vol_m3>0))return 0;let i=e[r.o_gas_suelto_g+t]*Gy*e[r.xAmb]/(Vy*e[r.xAmb+1]*r.gas.vol_m3);return i>1?1:i>0?i:0}function Wp(r){let e=r.presion_kPa!==void 0&&r.presion_kPa!==null?Tt(r.presion_kPa,"ambiente.presion_kPa")*1e3:r.altitud_m!==void 0&&r.altitud_m!==null?Xu(Tt(r.altitud_m,"ambiente.altitud_m")):NaN;if(e!==e)throw new Error("Ollin: falta la presión del ambiente (presion_kPa o altitud_m): no hay valor por omisión");if(e<5e4||e>11e4)throw new Error(`Ollin: presión del ambiente fuera de lo que se simula (50 a 110 kPa; llegó ${(e/1e3).toFixed(1)} kPa)`);return e}function jp(r){if(r==null)throw new Error("Ollin: falta la humedad del ambiente (0 a 1): no hay valor por omisión");if(tt(r,"ambiente.humedad")>1)throw new Error("Ollin: la humedad va de 0 a 1");return r}function Du(r,e){let t=r.mio,i=r.mat;return i[0]=e*1e-5,r.lnEn(i,0),t.antE[1]/(t.antE[0]-i[0]/Tr)-t.antE[2]}function Xp(r,e,t,i,n){let a=r.mio,s=a.cont[t];if(!(s>=0))return null;let o=e[a.casM[0]+s],u=e[a.casE+s]/La(a,e,s),l=-1,c=-1;for(let p=0;p<we;p++){if(!a.soluto[p])continue;let _=Uu(a.sol[p],u)*o/100,g=_>0?e[a.casM[p*3+1]+s]/_:0;g>c&&(c=g,l=p)}if(l<0)return null;let h=Uu(a.sol[l],u),m=e[a.casM[l*3+1]+s],d=e[a.casM[l*3+2]+s];return{causa:i,sustancia:Qt[l],datos:{disuelto_g:m*1e3,maximo_g:h*o*10,sin_disolver_g:d*1e3,agua_g:o*1e3,temperatura_C:u,solubilidad_g_100g:h},regla:n,que_lo_cambiaria:[{que:"agua_g",hacia:"mas",hasta:h>0?(m+d)*1e5/h:null},{que:"temperatura_C",hacia:"mas",hasta:null}]}}var YM={version:"prueba-2 (2026-12-24)",nota:"Calibración DE PRUEBA de Ollin: ningún valor de «termico» está medido todavía en la escuela (docs/motor.md §10). Sirve para armar mesas y pruebas; las piezas reales usarán la calibración medida. Los comentarios de cada valor van en «notas».",ambiente:{lugar:"ciudad-de-mexico",altitud_m:2240,temperatura_C:22,humedad:.4,corriente:0},termico:{potencia_util_W:250,h_aire_W_m2K:8,emisividad:.9,h_pelicula_W_m2K:500,h_seco_W_m2K:50,k_e_kg_s_m2_Pa:5e-8,k_d_1_s:.05,contacto_W_m2K:{apoyado:100,pinza:50},caliente_C:{entra:50,sale:45},casi_seco_mL:{entra:2,sale:5},ebullicion_violenta:{margen_C:25,histeresis_C:2,agitacion_min:.2},flama:{aire_primario_max:1,lambda_1:.25,lambda_2:.85,gas_poco:.4,factor_amarilla:.6,factor_calada:.15,factor_sopla:.5,sopla_apaga_s:2.5,llave_max_grados:90,collarin_max_grados:90,gasto_max_g_s:.0216,gas_ventila_s:4,llamarada:{volumen_L:1,limite_inferior:.021,limite_superior:.095},zona:{radio_m:.03,alto_min_m:.02,alto_max_m:.12,franja_m:.01},cono:{radio_m:.00532,rapidez_max:7.4,pared_m:8e-4,punta_m:.003}}},peligro:{aviso_C:44,rojo_C:49,histeresis_C:2,radio_m:.05},notas:{"termico.flama.cono":"de C (sub-flama): boca de 5.6 mm de radio; rapidez_max es la del gas entre el paso de la llama con la llave abierta. Supuesto, «verificar»: da los 25 mm del mechero de la página con la llave a dos tercios. pared_m y punta_m: del dibujo.","ambiente.altitud_m":"Ciudad de México, 2240 m (altitud general de la ciudad; fuente en lugares.json, «altitud_ciudad»). Con la atmósfera estándar: 77.2 kPa y el agua hierve a 92.6 °C.","ambiente.temperatura_C":"de prueba; lo pone el alumno o la medición T9","ambiente.humedad":"de prueba; medición T9","termico.potencia_util_W":"250 W: el valor de hoy en separacion.js, «verificar» (medición T1/T8)","termico.flama.gasto_max_g_s":"0.0216 g/s de gas con la llave abierta: 1.0 kW de potencia química con propano (46.33 kJ/g, docs/motor.md §2.1), dentro de los 0.4–2.1 kW de un mechero escolar (docs/referencias/calor.md §1). De prueba, «verificar» (medición T8: pesar el tanque antes y después)","termico.flama.gas_ventila_s":"4 s: cuánto tarda en dispersarse el gas suelto junto a la boca en un salón sin corrientes. Supuesto de prueba, «verificar»","termico.flama.llamarada":"límites de inflamabilidad del propano en aire, 2.1 % a 9.5 % en volumen (docs/motor.md §2.1). volumen_L = 1: el litro de aire junto a la boca donde se reparte el gas suelto; supuesto de prueba, «verificar». Con la llave abierta y sin prender, el gas llega a 86 mg: 6.2 % en la Ciudad de México y 4.7 % al nivel del mar (inflamable); con menos de un tercio de llave no llega al 2.1 %","termico.h_aire_W_m2K":"8: valor típico sin fuente abierta, «verificar» (T3)","termico.emisividad":"0.9 de prueba, «verificar»","termico.h_pelicula_W_m2K":"500 de prueba, «verificar» (T1 con dos termómetros)","termico.h_seco_W_m2K":"50 de prueba: costra seca contra la pared","termico.k_e_kg_s_m2_Pa":"5e-8 de prueba (T3 destapado menos tapado)","termico.k_d_1_s":"0.05 de prueba (qué tan rápido se disuelve)","termico.contacto_W_m2K":"de prueba","termico.ebullicion_violenta":"ilustrativo (no es física, es cuándo avisar): el aviso para Tlamatini entra cuando al líquido quieto de un recipiente de boca angosta le faltan 25 °C para hervir (unos 10 s antes, a medio gas); moverlo (agitar ≥ 0.2) lo quita. docs/referencias/calor.md §5","termico.flama":"zona de prueba. Cortes del tipo de flama (19 dic): un solo par para Ollin y la pieza, los de mechero/quemador.js: luminosa con collarín < 0.25, azul hasta 0.85 y, con más aire, calada si el gas es < 0.4 o sopla si es más. Sin fuente: «verificar» con el mechero de la escuela (docs/motor.md §6, riesgo 1)","termico.flama.factor_calada":"0.15: la flama calada arde dentro del tubo, junto a la boquilla; a lo que está sobre la boca le llega poco calor (15 % de la azul con el mismo gas). Supuesto de prueba, «verificar»","termico.flama.factor_sopla":"0.5: la flama que sopla está despegada de la boca y es inestable; mientras dura calienta la mitad que la azul. Supuesto de prueba, «verificar»","termico.flama.sopla_apaga_s":"2.5 s: lo que tarda en apagarse la flama despegada (el valor de la pieza del mechero, quemador.js). Supuesto de prueba, «verificar»",peligro:"44 °C (aviso) y 49 °C (rojo): los dio Gato en el encargo del 16 dic; la fuente va en docs/referencias/calor.md. Histéresis y radio: de prueba."}};var $M={quema:49,aviso:44},KM="Todavía se siente caliente: espera a que se enfríe un poco más.",JM=8,ZM=18,Yp={huele:"Huele a gas: avisa a tu maestro. No prendas ni apagues nada. Cierra la llave si es seguro, y sal si sigue oliendo.",ventila:"La llave ya está cerrada, pero todavía hay gas. Espera a que se ventile y no prendas nada.",listo:"Ya se ventiló. Empieza otra vez: primero el cerillo encendido y luego el gas."},Xy="La flama se apagó. Enciende otra vez: cerillo encendido a la boca del tubo y luego el gas.";function QM(r){let e=r.findIndex(i=>i.id==="gas"),t=r.findIndex(i=>/(^|_)apagar$/.test(i.id));return r.map((i,n)=>{let a=o=>n>e&&n<t&&i.control&&!i.pide&&!o.encendido,s=(o,u)=>typeof o=="function"?o(u):o;return{...i,hecho:o=>i.hecho(o)&&!o.huele_a_gas,texto:o=>o.huele_a_gas?o.llave>0?Yp.huele:Yp.ventila:a(o)?Xy:s(i.texto,o),control:o=>o.huele_a_gas?o.llave>0?"gas":null:i.id==="gas"&&!o.encendido||a(o)?o.cerillo==="encendido_en_la_boca"?"gas":"cerillo":s(i.control,o)}})}var eS={llave:0,collarin:0,cerillo:"guardado",encendido:!1,gas_suelto_s:0,tipo_de_flama:"apagada",tubo_caliente:!1,llamarada:!1,huele_a_gas:!1,cerillo_consumido:!1,flama_calada:!1,flama_sopla:!1,quemadura:!1};export{Jp as a,Zp as b,gr as c,Ft as d,yi as e,An as f,Ma as g,Jl as h,Jh as i,_r as j,id as k,nd as l,rd as m,ad as n,xd as o,go as p,bd as q,an as r,Md as s,Ta as t,Jt as u,_o as v,sn as w,Gi as x,Qp as y,em as z,tm as A,im as B,nm as C,Jc as D,To as E,bm as F,ve as G,Kt as H,L as I,qe as J,nt as K,It as L,lt as M,Gt as N,je as O,zi as P,yt as Q,bn as R,Xe as S,gl as T,Vt as U,$t as V,Ve as W,Ht as X,pt as Y,Ms as Z,ea as _,si as $,li as aa,Ss as ba,_l as ca,en as da,Ts as ea,Ot as fa,vl as ga,Es as ha,yl as ia,ta as ja,xl as ka,ws as la,na as ma,Ml as na,Sl as oa,Rs as pa,El as qa,wl as ra,ki as sa,Tn as ta,Is as ua,oa as va,Ls as wa,Ds as xa,Os as ya,cr as za,qs as Aa,$s as Ba,Js as Ca,vi as Da,eo as Ea,Pl as Fa,nn as Ga,ur as Ha,hr as Ia,ya as Ja,Il as Ka,rn as La,Nl as Ma,Dl as Na,Ul as Oa,Dt as Pa,Fl as Qa,Bl as Ra,xa as Sa,Gl as Ta,Vl as Ua,Hl as Va,dt as Wa,jl as Xa,ql as Ya,$l as Za,fp as _a,OM as $a,FM as ab,GM as bb,hn as cb,zp as db,YM as eb,$M as fb,KM as gb,JM as hb,ZM as ib,Yp as jb,QM as kb,eS as lb};
