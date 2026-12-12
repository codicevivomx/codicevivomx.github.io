var yr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Mr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Em=0,vu=1,Tm=2;var Ao=1,wm=2,ns=3,Sr=0,Zt=1,Qt=2,Yr=0,Ro=1,Ei=2,bu=3,xu=4,Am=5;var is=100,Rm=101,Cm=102,Pm=103,Lm=104,Dm=200,Im=201,Nm=202,Om=203,Fm=204,Um=205,Bm=206,km=207,zm=208,Gm=209,Hm=210,Vm=211,jm=212,Wm=213,qm=214,yu=0,Mu=1,Su=2,Cc=3,Eu=4,Tu=5,wu=6,Au=7,Xm=0,Km=1,Ym=2,Ti=0,Ru=1,Cu=2,Pu=3,Lu=4,Du=5,Iu=6,Nu=7;var Co=301,rs=302,Pc=303,Lc=304,as=1e3,ss=1001,Dc=1002,ii=1003,Ic=1004;var Jr=1005;var an=1006,os=1007;var ri=1008;var ai=1009,Jm=1010,$m=1011,Po=1012,Ou=1013,Er=1014,nr=1015,wi=1016,Fu=1017,Uu=1018,$r=1020,Zm=35902,Qm=35899,eg=1021,tg=1022,ir=1023,ls=1026,Tr=1027,ng=1028,Bu=1029,Zr=1030,ku=1031;var zu=1033,Nc=33776,Oc=33777,Fc=33778,Uc=33779,Gu=35840,Hu=35841,Vu=35842,ju=35843,Wu=36196,qu=37492,Xu=37496,Ku=37488,Yu=37489,Bc=37490,Ju=37491,$u=37808,Zu=37809,Qu=37810,ed=37811,td=37812,nd=37813,id=37814,rd=37815,ad=37816,sd=37817,od=37818,ld=37819,cd=37820,hd=37821,ud=36492,dd=36494,pd=36495,fd=36283,md=36284,kc=36285,gd=36286;var _d=2300,zc=2301;var vd=0,Lo=1,cs=2;var bd=0,ig=1,Qr="",En="srgb",Tn="srgb-linear",xd="linear",ft="srgb";var rg=512,ag=513,sg=514,yd=515,og=516,lg=517,Md=518,Sd=519;var Ed="300 es",Td=2e3;function $_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Z_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cg(){let i=Na("canvas");return i.style.display="block",i}var Af={},Oa=null;function Ys(...i){let e="THREE."+i.shift();Oa?Oa("log",e,...i):console.log(e,...i)}function hg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){let e="THREE."+(i=hg(i)).shift();if(Oa)Oa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){let e="THREE."+(i=hg(i)).shift();if(Oa)Oa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Gr(...i){let e=i.join(" ");e in Af||(Af[e]=!0,De(...i))}function ug(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var dg={[yu]:0,[Su]:6,[Eu]:4,[Cc]:5,[Mu]:1,[wu]:2,[Au]:7,[Tu]:3},ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rf=1234567,Da=Math.PI/180,Hr=180/Math.PI;function si(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(nn[255&i]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[255&e]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[63&t|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[255&n]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function wd(i,e){return(i%e+e)%e}function Q_(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function ev(i,e,t){return i!==e?(t-i)/(e-i):0}function qs(i,e,t){return(1-t)*i+t*e}function tv(i,e,t,n){return qs(i,e,1-Math.exp(-t*n))}function nv(i,e=1){return e-Math.abs(wd(i,2*e)-e)}function iv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function rv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function av(i,e){return i+Math.floor(Math.random()*(e-i+1))}function sv(i,e){return i+Math.random()*(e-i)}function ov(i){return i*(.5-Math.random())}function lv(i){i!==void 0&&(Rf=i);let e=Rf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function cv(i){return i*Da}function hv(i){return i*Hr}function uv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function dv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ad(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pv(i,e,t,n,r){let a=Math.cos,s=Math.sin,l=a(t/2),o=s(t/2),c=a((e+n)/2),h=s((e+n)/2),u=a((e-n)/2),d=s((e-n)/2),p=a((n-e)/2),f=s((n-e)/2);switch(r){case"XYX":i.set(l*h,o*u,o*d,l*c);break;case"YZY":i.set(o*d,l*h,o*u,l*c);break;case"ZXZ":i.set(o*u,o*d,l*h,l*c);break;case"XZX":i.set(l*h,o*f,o*p,l*c);break;case"YXY":i.set(o*p,l*h,o*f,l*c);break;case"ZYZ":i.set(o*f,o*p,l*h,l*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Gc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rd(i,e){if(e.constructor===Float32Array)return i;let t=Gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Cd(i,e){if(e.constructor===Float32Array)return i;let t=Gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Vn={DEG2RAD:Da,RAD2DEG:Hr,generateUUID:si,clamp:qe,euclideanModulo:wd,mapLinear:Q_,inverseLerp:ev,lerp:qs,damp:tv,pingpong:nv,smoothstep:iv,smootherstep:rv,randInt:av,randFloat:sv,randFloatSpread:ov,seededRandom:lv,degToRad:cv,radToDeg:hv,isPowerOfTwo:uv,ceilPowerOfTwo:dv,floorPowerOfTwo:Ad,setQuaternionFromProperEuler:pv,normalize:Cd,denormalize:Rd},Nd=class Nd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nd.prototype.isVector2=!0;var re=Nd,Tt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,l){let o=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=a[s+0],p=a[s+1],f=a[s+2],_=a[s+3];if(u!==_||o!==d||c!==p||h!==f){let g=o*d+c*p+h*f+u*_;g<0&&(d=-d,p=-p,f=-f,_=-_,g=-g);let m=1-l;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);m=Math.sin(m*v)/b,o=o*m+d*(l=Math.sin(l*v)/b),c=c*m+p*l,h=h*m+f*l,u=u*m+_*l}else{o=o*m+d*l,c=c*m+p*l,h=h*m+f*l,u=u*m+_*l;let v=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=v,c*=v,h*=v,u*=v}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,a,s){let l=n[r],o=n[r+1],c=n[r+2],h=n[r+3],u=a[s],d=a[s+1],p=a[s+2],f=a[s+3];return e[t]=l*f+h*u+o*p-c*d,e[t+1]=o*f+h*d+c*u-l*p,e[t+2]=c*f+h*p+l*d-o*u,e[t+3]=h*f-l*u-o*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(r/2),u=l(a/2),d=o(n/2),p=o(r/2),f=o(a/2);switch(s){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],l=t[5],o=t[9],c=t[2],h=t[6],u=t[10],d=n+l+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-o)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-o)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+s*l+r*c-a*o,this._y=r*h+s*o+a*l-n*c,this._z=a*h+s*c+n*o-r*l,this._w=s*h-n*l-r*o-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,a=-a,s=-s,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+n*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Od=class Od{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,l=e.z,o=e.w,c=2*(s*r-l*n),h=2*(l*t-a*r),u=2*(a*n-s*t);return this.x=t+o*c+s*u-l*h,this.y=n+o*h+l*c-a*u,this.z=r+o*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,l=t.y,o=t.z;return this.x=r*o-a*l,this.y=a*s-n*o,this.z=n*l-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lh.copy(this).projectOnVector(e),this.sub(Lh)}reflect(e){return this.sub(Lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Od.prototype.isVector3=!0;var w=Od,Lh=new w,Cf=new Tt,Fd=class Fd{constructor(e,t,n,r,a,s,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,l,o,c)}set(e,t,n,r,a,s,l,o,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=l,h[3]=t,h[4]=a,h[5]=o,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],_=r[0],g=r[3],m=r[6],v=r[1],b=r[4],x=r[7],M=r[2],y=r[5],S=r[8];return a[0]=s*_+l*v+o*M,a[3]=s*g+l*b+o*y,a[6]=s*m+l*x+o*S,a[1]=c*_+h*v+u*M,a[4]=c*g+h*b+u*y,a[7]=c*m+h*x+u*S,a[2]=d*_+p*v+f*M,a[5]=d*g+p*b+f*y,a[8]=d*m+p*x+f*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*s*h-t*l*c-n*a*h+n*l*o+r*a*c-r*s*o}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=h*s-l*c,d=l*o-h*a,p=c*a-s*o,f=t*u+n*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=u*_,e[1]=(r*c-h*n)*_,e[2]=(l*n-r*s)*_,e[3]=d*_,e[4]=(h*t-r*o)*_,e[5]=(r*a-l*t)*_,e[6]=p*_,e[7]=(n*o-c*t)*_,e[8]=(s*t-n*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,l){let o=Math.cos(a),c=Math.sin(a);return this.set(n*o,n*c,-n*(o*s+c*l)+s+e,-r*c,r*o,-r*(-c*s+o*l)+l+t,0,0,1),this}scale(e,t){return Gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(e,t)),this}rotate(e){return Gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-e)),this}translate(e,t){return Gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fd.prototype.isMatrix3=!0;var Ge=Fd,Dh=new Ge,Pf=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fv(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=Xi(r.r),r.g=Xi(r.g),r.b=Xi(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=Ia(r.r),r.g=Ia(r.g),r.b=Ia(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tn]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:Pf,fromXYZ:Lf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[En]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:Pf,fromXYZ:Lf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var Je=fv();function Xi(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Ia(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var ga,Kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ga===void 0&&(ga=Na("canvas")),ga.width=e.width,ga.height=e.height;let r=ga.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ga}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Xi(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Xi(t[n]/255)):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mv=0,Fa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,l=r.length;s<l;s++)r[s].isDataTexture?a.push(Ih(r[s].image)):a.push(Ih(r[s]))}else a=Ih(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var gv=0,Nh=new w,Gt=class i extends ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,l=1023,o=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=si(),this.name="",this.source=new Fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nh).x}get height(){return this.source.getSize(Nh).y}get depth(){return this.source.getSize(Nh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:De(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null,Gt.DEFAULT_MAPPING=300,Gt.DEFAULT_ANISOTROPY=1;var Ud=class Ud{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,o=e.elements,c=o[0],h=o[4],u=o[8],d=o[1],p=o[5],f=o[9],_=o[2],g=o[6],m=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(f+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,x=(p+1)/2,M=(m+1)/2,y=(h+d)/4,S=(u+_)/4,P=(f+g)/4;return b>x&&b>M?b<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(b),r=y/n,a=S/n):x>M?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=y/r,a=P/r):M<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(M),n=S/a,r=P/a),this.set(n,r,a,t),this}let v=Math.sqrt((g-f)*(g-f)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-f)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ud.prototype.isVector4=!0;var ht=Ud,Yl=class extends ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Gt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Js=class extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jl=class extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Rc=class Rc{constructor(e,t,n,r,a,s,l,o,c,h,u,d,p,f,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,l,o,c,h,u,d,p,f,_,g)}set(e,t,n,r,a,s,l,o,c,h,u,d,p,f,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=a,m[5]=s,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=f,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_a.setFromMatrixColumn(e,0).length(),a=1/_a.setFromMatrixColumn(e,1).length(),s=1/_a.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),l=Math.sin(n),o=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,f=l*h,_=l*u;t[0]=o*h,t[4]=-o*u,t[8]=c,t[1]=p+f*c,t[5]=d-_*c,t[9]=-l*o,t[2]=_-d*c,t[6]=f+p*c,t[10]=s*o}else if(e.order==="YXZ"){let d=o*h,p=o*u,f=c*h,_=c*u;t[0]=d+_*l,t[4]=f*l-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-l,t[2]=p*l-f,t[6]=_+d*l,t[10]=s*o}else if(e.order==="ZXY"){let d=o*h,p=o*u,f=c*h,_=c*u;t[0]=d-_*l,t[4]=-s*u,t[8]=f+p*l,t[1]=p+f*l,t[5]=s*h,t[9]=_-d*l,t[2]=-s*c,t[6]=l,t[10]=s*o}else if(e.order==="ZYX"){let d=s*h,p=s*u,f=l*h,_=l*u;t[0]=o*h,t[4]=f*c-p,t[8]=d*c+_,t[1]=o*u,t[5]=_*c+d,t[9]=p*c-f,t[2]=-c,t[6]=l*o,t[10]=s*o}else if(e.order==="YZX"){let d=s*o,p=s*c,f=l*o,_=l*c;t[0]=o*h,t[4]=_-d*u,t[8]=f*u+p,t[1]=u,t[5]=s*h,t[9]=-l*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-_*u}else if(e.order==="XZY"){let d=s*o,p=s*c,f=l*o,_=l*c;t[0]=o*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=s*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=l*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_v,e,vv)}lookAt(e,t,n){let r=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ur.crossVectors(n,Pn),ur.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ur.crossVectors(n,Pn)),ur.normalize(),ml.crossVectors(Pn,ur),r[0]=ur.x,r[4]=ml.x,r[8]=Pn.x,r[1]=ur.y,r[5]=ml.y,r[9]=Pn.y,r[2]=ur.z,r[6]=ml.z,r[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],_=n[6],g=n[10],m=n[14],v=n[3],b=n[7],x=n[11],M=n[15],y=r[0],S=r[4],P=r[8],D=r[12],R=r[1],z=r[5],O=r[9],L=r[13],G=r[2],q=r[6],X=r[10],U=r[14],W=r[3],ae=r[7],he=r[11],me=r[15];return a[0]=s*y+l*R+o*G+c*W,a[4]=s*S+l*z+o*q+c*ae,a[8]=s*P+l*O+o*X+c*he,a[12]=s*D+l*L+o*U+c*me,a[1]=h*y+u*R+d*G+p*W,a[5]=h*S+u*z+d*q+p*ae,a[9]=h*P+u*O+d*X+p*he,a[13]=h*D+u*L+d*U+p*me,a[2]=f*y+_*R+g*G+m*W,a[6]=f*S+_*z+g*q+m*ae,a[10]=f*P+_*O+g*X+m*he,a[14]=f*D+_*L+g*U+m*me,a[3]=v*y+b*R+x*G+M*W,a[7]=v*S+b*z+x*q+M*ae,a[11]=v*P+b*O+x*X+M*he,a[15]=v*D+b*L+x*U+M*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],l=e[5],o=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],f=e[3],_=e[7],g=e[11],m=e[15],v=o*p-c*d,b=l*p-c*u,x=l*d-o*u,M=s*p-c*h,y=s*d-o*h,S=s*u-l*h;return t*(_*v-g*b+m*x)-n*(f*v-g*M+m*y)+r*(f*b-_*M+m*S)-a*(f*x-_*y+g*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(s*h-l*c)-n*(a*h-l*o)+r*(a*c-s*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],_=e[13],g=e[14],m=e[15],v=t*l-n*s,b=t*o-r*s,x=t*c-a*s,M=n*o-r*l,y=n*c-a*l,S=r*c-a*o,P=h*_-u*f,D=h*g-d*f,R=h*m-p*f,z=u*g-d*_,O=u*m-p*_,L=d*m-p*g,G=v*L-b*O+x*z+M*R-y*D+S*P;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/G;return e[0]=(l*L-o*O+c*z)*q,e[1]=(r*O-n*L-a*z)*q,e[2]=(_*S-g*y+m*M)*q,e[3]=(d*y-u*S-p*M)*q,e[4]=(o*R-s*L-c*D)*q,e[5]=(t*L-r*R+a*D)*q,e[6]=(g*x-f*S-m*b)*q,e[7]=(h*S-d*x+p*b)*q,e[8]=(s*O-l*R+c*P)*q,e[9]=(n*R-t*O-a*P)*q,e[10]=(f*y-_*x+m*v)*q,e[11]=(u*x-h*y-p*v)*q,e[12]=(l*D-s*z-o*P)*q,e[13]=(t*z-n*D+r*P)*q,e[14]=(_*b-f*M-g*v)*q,e[15]=(h*M-u*b+d*v)*q,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,l=e.y,o=e.z,c=a*s,h=a*l;return this.set(c*s+n,c*l-r*o,c*o+r*l,0,c*l+r*o,h*l+n,h*o-r*s,0,c*o-r*l,h*o+r*s,a*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,l=t._z,o=t._w,c=a+a,h=s+s,u=l+l,d=a*c,p=a*h,f=a*u,_=s*h,g=s*u,m=l*u,v=o*c,b=o*h,x=o*u,M=n.x,y=n.y,S=n.z;return r[0]=(1-(_+m))*M,r[1]=(p+x)*M,r[2]=(f-b)*M,r[3]=0,r[4]=(p-x)*y,r[5]=(1-(d+m))*y,r[6]=(g+v)*y,r[7]=0,r[8]=(f+b)*S,r[9]=(g-v)*S,r[10]=(1-(d+_))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=_a.set(r[0],r[1],r[2]).length(),l=_a.set(r[4],r[5],r[6]).length(),o=_a.set(r[8],r[9],r[10]).length();a<0&&(s=-s),$n.copy(this);let c=1/s,h=1/l,u=1/o;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,t.setFromRotationMatrix($n),n.x=s,n.y=l,n.z=o,this}makePerspective(e,t,n,r,a,s,l=2e3,o=!1){let c=this.elements,h=2*a/(t-e),u=2*a/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),f,_;if(o)f=a/(s-a),_=s*a/(s-a);else if(l===2e3)f=-(s+a)/(s-a),_=-2*s*a/(s-a);else{if(l!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);f=-s/(s-a),_=-s*a/(s-a)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,l=2e3,o=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),p=-(n+r)/(n-r),f,_;if(o)f=1/(s-a),_=s/(s-a);else if(l===2e3)f=-2/(s-a),_=-(s+a)/(s-a);else{if(l!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);f=-1/(s-a),_=-a/(s-a)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Rc.prototype.isMatrix4=!0;var Fe=Rc,_a=new w,$n=new Fe,_v=new w(0,0,0),vv=new w(1,1,1),ur=new w,ml=new w,Pn=new w,Df=new Fe,If=new Tt,$t=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],l=r[8],o=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Df.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Df,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return If.setFromEuler(this),this.setFromQuaternion(If,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},bv=0,Nf=new w,va=new Tt,ki=new Fe,gl=new w,Is=new w,xv=new w,yv=new Tt,Of=new w(1,0,0),Ff=new w(0,1,0),Uf=new w(0,0,1),Bf={type:"added"},Mv={type:"removed"},ba={type:"childadded",child:null},Oh={type:"childremoved",child:null},Et=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new $t,n=new Tt,r=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Ge}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return va.setFromAxisAngle(e,t),this.quaternion.multiply(va),this}rotateOnWorldAxis(e,t){return va.setFromAxisAngle(e,t),this.quaternion.premultiply(va),this}rotateX(e){return this.rotateOnAxis(Of,e)}rotateY(e){return this.rotateOnAxis(Ff,e)}rotateZ(e){return this.rotateOnAxis(Uf,e)}translateOnAxis(e,t){return Nf.copy(e).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Of,e)}translateY(e){return this.translateOnAxis(Ff,e)}translateZ(e){return this.translateOnAxis(Uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gl.copy(e):gl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Is,gl,this.up):ki.lookAt(gl,Is,this.up),this.quaternion.setFromRotationMatrix(ki),r&&(ki.extractRotation(r.matrixWorld),va.setFromRotationMatrix(ki),this.quaternion.premultiply(va.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bf),ba.child=e,this.dispatchEvent(ba),ba.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mv),Oh.child=e,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bf),ba.child=e,this.dispatchEvent(ba),ba.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,xv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,yv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,l=a.length;s<l;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];a(e.shapes,u)}else a(e.shapes,o)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(a(e.materials,this.material[o]));r.material=l}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];r.animations.push(a(e.animations,o))}}if(t){let l=s(e.geometries),o=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),f=s(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=r,n;function s(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Et.DEFAULT_UP=new w(0,1,0),Et.DEFAULT_MATRIX_AUTO_UPDATE=!0,Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sv={type:"move"},Ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Sv)))}return l!==null&&(l.visible=r!==null),o!==null&&(o.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},_l={h:0,s:0,l:0};function Fh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Je.workingColorSpace){if(e=wd(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Fh(s,a,e+1/3),this.g=Fh(s,a,e),this.b=Fh(s,a,e-1/3)}return Je.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function n(a){a!==void 0&&parseFloat(a)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],l=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=pg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Je.workingToColorSpace(rn.copy(this),e),65536*Math.round(qe(255*rn.r,0,255))+256*Math.round(qe(255*rn.g,0,255))+Math.round(qe(255*rn.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(rn.copy(this),t);let n=rn.r,r=rn.g,a=rn.b,s=Math.max(n,r,a),l=Math.min(n,r,a),o,c,h=(l+s)/2;if(l===s)o=0,c=0;else{let u=s-l;switch(c=h<=.5?u/(s+l):u/(2-s-l),s){case n:o=(r-a)/u+(r<a?6:0);break;case r:o=(a-n)/u+2;break;case a:o=(n-r)/u+4}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e="srgb"){Je.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,r=rn.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(dr),this.setHSL(dr.h+e,dr.s+t,dr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dr),e.getHSL(_l);let n=qs(dr.h,_l.h,t),r=qs(dr.s,_l.s,t),a=qs(dr.l,_l.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Le;Le.NAMES=pg;var $s=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new w,zi=new w,Uh=new w,Gi=new w,xa=new w,ya=new w,kf=new w,Bh=new w,kh=new w,zh=new w,Gh=new ht,Hh=new ht,Vh=new ht,mi=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Zn.subVectors(e,t),r.cross(Zn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){Zn.subVectors(r,t),zi.subVectors(n,t),Uh.subVectors(e,t);let s=Zn.dot(Zn),l=Zn.dot(zi),o=Zn.dot(Uh),c=zi.dot(zi),h=zi.dot(Uh),u=s*c-l*l;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*o-l*h)*d,f=(s*h-l*o)*d;return a.set(1-p-f,f,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Gi)!==null&&Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,r,a,s,l,o){return this.getBarycoord(e,t,n,r,Gi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,Gi.x),o.addScaledVector(s,Gi.y),o.addScaledVector(l,Gi.z),o)}static getInterpolatedAttribute(e,t,n,r,a,s){return Gh.setScalar(0),Hh.setScalar(0),Vh.setScalar(0),Gh.fromBufferAttribute(e,t),Hh.fromBufferAttribute(e,n),Vh.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Gh,a.x),s.addScaledVector(Hh,a.y),s.addScaledVector(Vh,a.z),s}static isFrontFacing(e,t,n,r){return Zn.subVectors(n,t),zi.subVectors(e,t),Zn.cross(zi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),.5*Zn.cross(zi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,l;xa.subVectors(r,n),ya.subVectors(a,n),Bh.subVectors(e,n);let o=xa.dot(Bh),c=ya.dot(Bh);if(o<=0&&c<=0)return t.copy(n);kh.subVectors(e,r);let h=xa.dot(kh),u=ya.dot(kh);if(h>=0&&u<=h)return t.copy(r);let d=o*u-h*c;if(d<=0&&o>=0&&h<=0&&o-h>0)return s=o/(o-h),t.copy(n).addScaledVector(xa,s);zh.subVectors(e,a);let p=xa.dot(zh),f=ya.dot(zh);if(f>=0&&p<=f)return t.copy(a);let _=p*c-o*f;if(_<=0&&c>=0&&f<=0)return l=c/(c-f),t.copy(n).addScaledVector(ya,l);let g=h*f-p*u;if(g<=0&&u-h>=0&&p-f>=0)return kf.subVectors(a,r),l=(u-h)/(u-h+(p-f)),t.copy(r).addScaledVector(kf,l);let m=1/(g+_+d);return s=_*m,l=d*m,t.copy(n).addScaledVector(xa,s).addScaledVector(ya,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_t=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,l=a.count;s<l;s++)e.isMesh===!0?e.getVertexPosition(s,Qn):Qn.fromBufferAttribute(a,s),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vl.copy(n.boundingBox)),vl.applyMatrix4(e.matrixWorld),this.union(vl)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),bl.subVectors(this.max,Ns),Ma.subVectors(e.a,Ns),Sa.subVectors(e.b,Ns),Ea.subVectors(e.c,Ns),pr.subVectors(Sa,Ma),fr.subVectors(Ea,Sa),Ur.subVectors(Ma,Ea);let t=[0,-pr.z,pr.y,0,-fr.z,fr.y,0,-Ur.z,Ur.y,pr.z,0,-pr.x,fr.z,0,-fr.x,Ur.z,0,-Ur.x,-pr.y,pr.x,0,-fr.y,fr.x,0,-Ur.y,Ur.x,0];return!!jh(t,Ma,Sa,Ea,bl)&&(t=[1,0,0,0,1,0,0,0,1],!!jh(t,Ma,Sa,Ea,bl)&&(xl.crossVectors(pr,fr),t=[xl.x,xl.y,xl.z],jh(t,Ma,Sa,Ea,bl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Qn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new w,new w,new w,new w,new w,new w,new w,new w],Qn=new w,vl=new _t,Ma=new w,Sa=new w,Ea=new w,pr=new w,fr=new w,Ur=new w,Ns=new w,bl=new w,xl=new w,Br=new w;function jh(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){Br.fromArray(i,a);let l=r.x*Math.abs(Br.x)+r.y*Math.abs(Br.y)+r.z*Math.abs(Br.z),o=e.dot(Br),c=t.dot(Br),h=n.dot(Br);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var BT=Ev();function Ev(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[256|o]=32768,r[o]=24,r[256|o]=24):c<-14?(n[o]=1024>>-c-14,n[256|o]=1024>>-c-14|32768,r[o]=-c-1,r[256|o]=-c-1):c<=15?(n[o]=c+15<<10,n[256|o]=c+15<<10|32768,r[o]=13,r[256|o]=13):c<128?(n[o]=31744,n[256|o]=64512,r[o]=24,r[256|o]=24):(n[o]=31744,n[256|o]=64512,r[o]=13,r[256|o]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[o]=c|h}for(let o=1024;o<2048;++o)a[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)s[o]=o<<23;s[31]=1199570944,s[32]=2147483648;for(let o=33;o<63;++o)s[o]=2147483648+(o-32<<23);s[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:l}}var kt=new w,yl=new re,Tv=0,Yt=class extends ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Gc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yl.fromBufferAttribute(this,t),yl.applyMatrix3(e),this.setXY(t,yl.x,yl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cd(e,this.array)}};var Zs=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qs=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Be=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wv=new _t,Os=new w,Wh=new w,pn=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wv.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);let t=Os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Os,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(Wh)),this.expandByPoint(Os.copy(e.center).sub(Wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Av=0,Hn=new Fe,qh=new Et,Ta=new w,Ln=new _t,Fs=new _t,Kt=new w,rt=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($_(e)?Qs:Zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Ge().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return qh.lookAt(e),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ta).negate(),this.translate(Ta.x,Ta.y,Ta.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Ln.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let l=t[a];Fs.setFromBufferAttribute(l),this.morphTargetsRelative?(Kt.addVectors(Ln.min,Fs.min),Ln.expandByPoint(Kt),Kt.addVectors(Ln.max,Fs.max),Ln.expandByPoint(Kt)):(Ln.expandByPoint(Fs.min),Ln.expandByPoint(Fs.max))}Ln.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Kt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Kt));if(t)for(let a=0,s=t.length;a<s;a++){let l=t[a],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Kt.fromBufferAttribute(l,c),o&&(Ta.fromBufferAttribute(e,c),Kt.add(Ta)),r=Math.max(r,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===n.count||(s=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let l=[],o=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new w,o[D]=new w;let h=new w,u=new w,d=new w,p=new re,f=new re,_=new re,g=new w,m=new w;function v(D,R,z){c[D]=c[R]=c[z]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,z),p.fromBufferAttribute(a,D),f.fromBufferAttribute(a,R),_.fromBufferAttribute(a,z),u.sub(h),d.sub(h),f.sub(p),_.sub(p);let O=1/(f.x*_.y-_.x*f.y);isFinite(O)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(O),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(O),l[D].add(g),l[R].add(g),l[z].add(g),o[D].add(m),o[R].add(m),o[z].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,R=b.length;D<R;++D){let z=b[D],O=z.start;for(let L=O,G=O+z.count;L<G;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let x=new w,M=new w,y=new w,S=new w;function P(D){y.fromBufferAttribute(r,D),S.copy(y);let R=l[D];x.copy(R),x.sub(y.multiplyScalar(y.dot(R))).normalize(),M.crossVectors(S,R);let z=M.dot(o[D])<0?-1:1;s.setXYZW(D,x.x,x.y,x.z,z)}for(let D=0,R=n.count;D<R;++D)c[D]&&P(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new w,a=new w,s=new w,l=new w,o=new w,c=new w,h=new w,u=new w;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),l.fromBufferAttribute(n,f),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.add(h),o.add(h),c.add(h),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(o.length*h),p=0,f=0;for(let _=0,g=o.length;_<g;_++){p=l.isInterleavedBufferAttribute?o[_]*l.data.stride+l.offset:o[_]*h;for(let m=0;m<h;m++)d[f++]=c[p++]}return new Yt(d,h,u)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let l in r){let o=e(r[l],n);t.setAttribute(l,o)}let a=this.morphAttributes;for(let l in a){let o=[],c=a[l];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);o.push(d)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,o=s.length;l<o;l++){let c=s[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let r={},a=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[o]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var un=new w,_r=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Gc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Ys("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ys("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cd(e,this.data.array)}},Xh=new w,Rv=new w,Cv=new Ge,dn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Xh.subVectors(n,t).cross(Rv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Xh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cv.getNormalMatrix(e),r=this.coplanarPoint(Xh).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wa,Pv=0,fn=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=si(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:De(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let l in a){let o=a[l];delete o.metadata,s.push(o)}return s}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ki=class extends fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Us=new w,Aa=new w,Ra=new w,Ca=new re,Bs=new re,fg=new Fe,Ml=new w,ks=new w,Sl=new w,Gf=new re,Kh=new re,Hf=new re,vr=class extends Et{constructor(e=new Ki){if(super(),this.isSprite=!0,this.type="Sprite",wa===void 0){wa=new rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vr(t,5);wa.setIndex([0,1,2,0,2,3]),wa.setAttribute("position",new _r(n,3,0,!1)),wa.setAttribute("uv",new _r(n,2,3,!1))}this.geometry=wa,this.material=e,this.center=new re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Aa.setFromMatrixScale(this.matrixWorld),fg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ra.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Aa.multiplyScalar(-Ra.z);let n=this.material.rotation,r,a;n!==0&&(a=Math.cos(n),r=Math.sin(n));let s=this.center;El(Ml.set(-.5,-.5,0),Ra,s,Aa,r,a),El(ks.set(.5,-.5,0),Ra,s,Aa,r,a),El(Sl.set(.5,.5,0),Ra,s,Aa,r,a),Gf.set(0,0),Kh.set(1,0),Hf.set(1,1);let l=e.ray.intersectTriangle(Ml,ks,Sl,!1,Us);if(l===null&&(El(ks.set(-.5,.5,0),Ra,s,Aa,r,a),Kh.set(0,1),l=e.ray.intersectTriangle(Ml,Sl,ks,!1,Us),l===null))return;let o=e.ray.origin.distanceTo(Us);o<e.near||o>e.far||t.push({distance:o,point:Us.clone(),uv:mi.getInterpolation(Us,Ml,ks,Sl,Gf,Kh,Hf,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function El(i,e,t,n,r,a){Ca.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Bs.x=a*Ca.x-r*Ca.y,Bs.y=r*Ca.x+a*Ca.y):Bs.copy(Ca),i.copy(e),i.x+=Bs.x,i.y+=Bs.y,i.applyMatrix4(fg)}var kT=new w,zT=new w;var Vi=new w,Yh=new w,Tl=new w,wl=new w,vi=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Yh.copy(e).add(t).multiplyScalar(.5),Tl.copy(t).sub(e).normalize(),wl.copy(this.origin).sub(Yh);let a=.5*e.distanceTo(t),s=-this.direction.dot(Tl),l=wl.dot(this.direction),o=-wl.dot(Tl),c=wl.lengthSq(),h=Math.abs(1-s*s),u,d,p,f;if(h>0)if(u=s*o-l,d=s*l-o,f=a*h,u>=0)if(d>=-f)if(d<=f){let _=1/h;u*=_,d*=_,p=u*(u+s*d+2*l)+d*(s*u+d+2*o)+c}else d=a,u=Math.max(0,-(s*d+l)),p=-u*u+d*(d+2*o)+c;else d=-a,u=Math.max(0,-(s*d+l)),p=-u*u+d*(d+2*o)+c;else d<=-f?(u=Math.max(0,-(-s*a+l)),d=u>0?-a:Math.min(Math.max(-a,-o),a),p=-u*u+d*(d+2*o)+c):d<=f?(u=0,d=Math.min(Math.max(-a,-o),a),p=d*(d+2*o)+c):(u=Math.max(0,-(s*a+l)),d=u>0?a:Math.min(Math.max(-a,-o),a),p=-u*u+d*(d+2*o)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+l)),p=-u*u+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Yh).addScaledVector(Tl,d),p}intersectSphere(e,t){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),r=Vi.dot(Vi)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),l=n-s,o=n+s;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),u>=0?(l=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),n>o||l>r?null:((l>n||n!=n)&&(n=l),(o<r||r!=r)&&(r=o),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=e.x-s.x,d=e.y-s.y,p=e.z-s.z,f=t.x-s.x,_=t.y-s.y,g=t.z-s.z,m=n.x-s.x,v=n.y-s.y,b=n.z-s.z,x=Math.abs(o),M=Math.abs(c),y=Math.abs(h),S,P,D,R,z,O,L,G,q,X,U,W;if(x>=M&&x>=y?(D=o,O=u,q=f,W=m,o>=0?(S=c,P=h,R=d,z=p,L=_,G=g,X=v,U=b):(S=h,P=c,R=p,z=d,L=g,G=_,X=b,U=v)):M>=y?(D=c,O=d,q=_,W=v,c>=0?(S=h,P=o,R=p,z=u,L=g,G=f,X=b,U=m):(S=o,P=h,R=u,z=p,L=f,G=g,X=m,U=b)):(D=h,O=p,q=g,W=b,h>=0?(S=o,P=c,R=u,z=d,L=f,G=_,X=m,U=v):(S=c,P=o,R=d,z=u,L=_,G=f,X=v,U=m)),D===0)return null;let ae=S/D,he=P/D,me=R-ae*O,Y=z-he*O,V=L-ae*q,J=G-he*q,se=X-ae*W,pe=U-he*W,ue=se*J-pe*V,fe=me*pe-Y*se,Ee=V*Y-J*me;if(r){if(ue<0||fe<0||Ee<0)return null}else if((ue<0||fe<0||Ee<0)&&(ue>0||fe>0||Ee>0))return null;let ve=ue+fe+Ee;if(ve===0)return null;let ee=1/D*(ue*O+fe*q+Ee*W);return(ve>0?ee<0:ee>0)?null:this.at(ee/ve,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vf=new Fe,kr=new vi,Al=new pn,jf=new w,Rl=new w,Cl=new w,Pl=new w,Jh=new w,Ll=new w,Wf=new w,Dl=new w,tt=class extends Et{constructor(e=new rt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ll.set(0,0,0);for(let o=0,c=a.length;o<c;o++){let h=l[o],u=a[o];h!==0&&(Jh.fromBufferAttribute(u,e),s?Ll.addScaledVector(Jh,h):Ll.addScaledVector(Jh.sub(t),h))}t.add(Ll)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(a),kr.copy(e.ray).recast(e.near),Al.containsPoint(kr.origin)===!1&&(kr.intersectSphere(Al,jf)===null||kr.origin.distanceToSquared(jf)>(e.far-e.near)**2))return;Vf.copy(a).invert(),kr.copy(e.ray).applyMatrix4(Vf),n.boundingBox!==null&&kr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,kr)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,l=a.index,o=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(l!==null)if(Array.isArray(s))for(let f=0,_=d.length;f<_;f++){let g=d[f],m=s[g.materialIndex];for(let v=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));v<b;v+=3)r=Il(this,m,e,n,c,h,u,l.getX(v),l.getX(v+1),l.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);f<_;f+=3)r=Il(this,s,e,n,c,h,u,l.getX(f),l.getX(f+1),l.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(o!==void 0)if(Array.isArray(s))for(let f=0,_=d.length;f<_;f++){let g=d[f],m=s[g.materialIndex];for(let v=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));v<b;v+=3)r=Il(this,m,e,n,c,h,u,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);f<_;f+=3)r=Il(this,s,e,n,c,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function Lv(i,e,t,n,r,a,s,l){let o;if(o=e.side===1?n.intersectTriangle(s,a,r,!0,l):n.intersectTriangle(r,a,s,e.side===0,l),o===null)return null;Dl.copy(l),Dl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Dl);return c<t.near||c>t.far?null:{distance:c,point:Dl.clone(),object:i}}function Il(i,e,t,n,r,a,s,l,o,c){i.getVertexPosition(l,Rl),i.getVertexPosition(o,Cl),i.getVertexPosition(c,Pl);let h=Lv(i,e,t,n,Rl,Cl,Pl,Wf);if(h){let u=new w;mi.getBarycoord(Wf,Rl,Cl,Pl,u),r&&(h.uv=mi.getInterpolatedAttribute(r,l,o,c,u,new re)),a&&(h.uv1=mi.getInterpolatedAttribute(a,l,o,c,u,new re)),s&&(h.normal=mi.getInterpolatedAttribute(s,l,o,c,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new w,materialIndex:0};mi.getNormal(Rl,Cl,Pl,d.normal),h.face=d,h.barycoord=u}return h}var zs=new ht,qf=new ht,Xf=new ht,Dv=new ht,Kf=new Fe,Nl=new w,$h=new pn,Yf=new Fe,Zh=new vi,eo=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _t),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nl),this.boundingBox.expandByPoint(Nl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nl),this.boundingSphere.expandByPoint(Nl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$h.copy(this.boundingSphere),$h.applyMatrix4(r),e.ray.intersectsSphere($h)!==!1&&(Yf.copy(r).invert(),Zh.copy(e.ray).applyMatrix4(Yf),this.boundingBox!==null&&Zh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Zh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;qf.fromBufferAttribute(r.attributes.skinIndex,e),Xf.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(zs.copy(t),t.set(0,0,0,0)):(zs.set(t.x,t.y,t.z,1),t.set(0,0,0)),zs.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=Xf.getComponent(a);if(s!==0){let l=qf.getComponent(a);Kf.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(Dv.copy(zs).applyMatrix4(Kf),s)}}return t.isVector4&&(t.w=zs.w),t.applyMatrix4(this.bindMatrixInverse)}},ka=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},za=class extends Gt{constructor(e=null,t=1,n=1,r,a,s,l,o,c=1003,h=1003,u,d){super(null,s,l,o,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jf=new Fe,Iv=new Fe,to=class i{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let l=e[a]?e[a].matrixWorld:Iv;Jf.multiplyMatrices(l,t[a]),Jf.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new za(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(De("Skeleton: No bone found with UUID:",a),s=new ka),this.bones.push(s),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let l=n[r];e.boneInverses.push(l.toArray())}return e}},Yi=class extends Yt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pa=new Fe,$f=new Fe,Ol=[],Zf=new _t,Nv=new Fe,Gs=new tt,Hs=new pn,no=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Nv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _t),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pa),Zf.copy(e.boundingBox).applyMatrix4(Pa),this.boundingBox.union(Zf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pa),Hs.copy(e.boundingSphere).applyMatrix4(Pa),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),e.ray.intersectsSphere(Hs)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Pa),$f.multiplyMatrices(n,Pa),Gs.matrixWorld=$f,Gs.raycast(e,Ol);for(let s=0,l=Ol.length;s<l;s++){let o=Ol[s];o.instanceId=a,o.object=this,t.push(o)}Ol.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new za(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let l=this.geometry.morphTargetsRelative?1:1-s,o=r*e;return a[o]=l,a.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zr=new pn,Ov=new re(.5,.5),Fl=new w,Ji=class{constructor(e=new dn,t=new dn,n=new dn,r=new dn,a=new dn,s=new dn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(a),l[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,s=a[0],l=a[1],o=a[2],c=a[3],h=a[4],u=a[5],d=a[6],p=a[7],f=a[8],_=a[9],g=a[10],m=a[11],v=a[12],b=a[13],x=a[14],M=a[15];if(r[0].setComponents(c-s,p-h,m-f,M-v).normalize(),r[1].setComponents(c+s,p+h,m+f,M+v).normalize(),r[2].setComponents(c+l,p+u,m+_,M+b).normalize(),r[3].setComponents(c-l,p-u,m-_,M-b).normalize(),n)r[4].setComponents(o,d,g,x).normalize(),r[5].setComponents(c-o,p-d,m-g,M-x).normalize();else if(r[4].setComponents(c-o,p-d,m-g,M-x).normalize(),t===2e3)r[5].setComponents(c+o,p+d,m+g,M+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(o,d,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){zr.center.set(0,0,0);let t=Ov.distanceTo(e.center);return zr.radius=.7071067811865476+t,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Fl.x=r.normal.x>0?e.max.x:e.min.x,Fl.y=r.normal.y>0?e.max.y:e.min.y,Fl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qf=new Fe,io=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];Qf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ji),n[r].setFromProjectionMatrix(Qf,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ji),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var su=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let l=a[this.index];s.push(l),this.index++,l.start=e,l.count=t,l.z=n,l.index=r}reset(){this.list.length=0,this.index=0}},GT=new Fe,HT=new Le(1,1,1),VT=new Ji,jT=new io,WT=new _t,qT=new pn,XT=new w,KT=new w,YT=new w,JT=new w,$T=new su,ZT=new tt;var bi=class extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$l=new w,Zl=new w,em=new Fe,Vs=new vi,Ul=new pn,Qh=new w,tm=new w,jr=class extends Et{constructor(e=new rt,t=new bi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)$l.fromBufferAttribute(t,r-1),Zl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=$l.distanceTo(Zl);e.setAttribute("lineDistance",new Be(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(r),Ul.radius+=a,e.ray.intersectsSphere(Ul)===!1)return;em.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(em);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let f=d,_=p-1;f<_;f+=c){let g=h.getX(f),m=h.getX(f+1),v=Bl(this,e,Vs,o,g,m,f);v&&t.push(v)}if(this.isLineLoop){let f=h.getX(p-1),_=h.getX(d),g=Bl(this,e,Vs,o,f,_,p-1);g&&t.push(g)}}else{let d=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let f=d,_=p-1;f<_;f+=c){let g=Bl(this,e,Vs,o,f,f+1,f);g&&t.push(g)}if(this.isLineLoop){let f=Bl(this,e,Vs,o,p-1,d,p-1);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Bl(i,e,t,n,r,a,s){let l=i.geometry.attributes.position;if($l.fromBufferAttribute(l,r),Zl.fromBufferAttribute(l,a),t.distanceSqToSegment($l,Zl,Qh,tm)>n)return;Qh.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(Qh);return o<e.near||o>e.far?void 0:{distance:o,point:tm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var nm=new w,im=new w,$i=class extends jr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)nm.fromBufferAttribute(t,r),im.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+nm.distanceTo(im);e.setAttribute("lineDistance",new Be(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ro=class extends jr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ga=class extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rm=new Fe,ou=new vi,kl=new pn,zl=new w,ao=class extends Et{constructor(e=new rt,t=new Ga){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(r),kl.radius+=a,e.ray.intersectsSphere(kl)===!1)return;rm.copy(r).invert(),ou.copy(e.ray).applyMatrix4(rm);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);u<d;u++){let p=c.getX(u);zl.fromBufferAttribute(h,p),am(zl,p,o,r,e,t,this)}else for(let u=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);u<d;u++)zl.fromBufferAttribute(h,u),am(zl,u,o,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function am(i,e,t,n,r,a,s){let l=ou.distanceSqToPoint(i);if(l<t){let o=new w;ou.closestPointToPoint(i,o),o.applyMatrix4(n);let c=r.ray.origin.distanceTo(o);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var so=class extends Gt{constructor(e=[],t=301,n,r,a,s,l,o,c,h){super(e,t,n,r,a,s,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ha=class extends Gt{constructor(e,t,n,r,a,s,l,o,c){super(e,t,n,r,a,s,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Gt{constructor(e,t,n=1014,r,a,s,l=1003,o=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},r,a,s,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oo=class extends Zi{constructor(e,t=1014,n=301,r,a,s=1003,l=1003,o,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,r,a,s,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lo=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ti=class i extends rt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let l=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let o=[],c=[],h=[],u=[],d=0,p=0;function f(_,g,m,v,b,x,M,y,S,P,D){let R=x/S,z=M/P,O=x/2,L=M/2,G=y/2,q=S+1,X=P+1,U=0,W=0,ae=new w;for(let he=0;he<X;he++){let me=he*z-L;for(let Y=0;Y<q;Y++){let V=Y*R-O;ae[_]=V*v,ae[g]=me*b,ae[m]=G,c.push(ae.x,ae.y,ae.z),ae[_]=0,ae[g]=0,ae[m]=y>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(Y/S),u.push(1-he/P),U+=1}}for(let he=0;he<P;he++)for(let me=0;me<S;me++){let Y=d+me+q*he,V=d+me+q*(he+1),J=d+(me+1)+q*(he+1),se=d+(me+1)+q*he;o.push(Y,V,se),o.push(V,J,se),W+=6}l.addGroup(p,W,D),p+=W,d+=U}f("z","y","x",-1,-1,n,t,e,s,a,0),f("z","y","x",1,-1,n,t,-e,s,a,1),f("x","z","y",1,1,e,n,t,r,s,2),f("x","z","y",1,-1,e,n,-t,r,s,3),f("x","y","z",1,-1,e,t,n,r,a,4),f("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(o),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Wr=class i extends rt{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],l=[],o=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,f=2*n+a,_=r+1,g=new w,m=new w;for(let v=0;v<=f;v++){let b=0,x=0,M=0,y=0;if(v<=n){let D=v/n,R=D*Math.PI/2;x=-h-e*Math.cos(R),M=e*Math.sin(R),y=-e*Math.cos(R),b=D*u}else if(v<=n+a){let D=(v-n)/a;x=D*t-h,M=e,y=0,b=u+D*d}else{let D=(v-n-a)/n,R=D*Math.PI/2;x=h+e*Math.sin(R),M=e*Math.cos(R),y=e*Math.sin(R),b=u+d+D*u}let S=Math.max(0,Math.min(1,b/p)),P=0;v===0?P=.5/r:v===f&&(P=-.5/r);for(let D=0;D<=r;D++){let R=D/r,z=R*Math.PI*2,O=Math.sin(z),L=Math.cos(z);m.x=-M*L,m.y=x,m.z=M*O,l.push(m.x,m.y,m.z),g.set(-M*L,y,M*O),g.normalize(),o.push(g.x,g.y,g.z),c.push(R+P,S)}if(v>0){let D=(v-1)*_;for(let R=0;R<r;R++){let z=D+R,O=D+R+1,L=v*_+R,G=v*_+R+1;s.push(z,O,L),s.push(O,G,L)}}}this.setIndex(s),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Va=class i extends rt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],l=[],o=[],c=new w,h=new re;s.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,o.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ni=class i extends rt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,l=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:l,thetaLength:o};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],p=[],f=0,_=[],g=n/2,m=0;function v(b){let x=f,M=new re,y=new w,S=0,P=b===!0?e:t,D=b===!0?1:-1;for(let z=1;z<=r;z++)u.push(0,g*D,0),d.push(0,D,0),p.push(.5,.5),f++;let R=f;for(let z=0;z<=r;z++){let O=z/r*o+l,L=Math.cos(O),G=Math.sin(O);y.x=P*G,y.y=g*D,y.z=P*L,u.push(y.x,y.y,y.z),d.push(0,D,0),M.x=.5*L+.5,M.y=.5*G*D+.5,p.push(M.x,M.y),f++}for(let z=0;z<r;z++){let O=x+z,L=R+z;b===!0?h.push(L,L+1,O):h.push(L+1,L,O),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}(function(){let b=new w,x=new w,M=0,y=(t-e)/n;for(let S=0;S<=a;S++){let P=[],D=S/a,R=D*(t-e)+e;for(let z=0;z<=r;z++){let O=z/r,L=O*o+l,G=Math.sin(L),q=Math.cos(L);x.x=R*G,x.y=-D*n+g,x.z=R*q,u.push(x.x,x.y,x.z),b.set(G,y,q).normalize(),d.push(b.x,b.y,b.z),p.push(O,1-D),P.push(f++)}_.push(P)}for(let S=0;S<r;S++)for(let P=0;P<a;P++){let D=_[P][S],R=_[P+1][S],z=_[P+1][S+1],O=_[P][S+1];(e>0||P!==0)&&(h.push(D,R,O),M+=3),(t>0||P!==a-1)&&(h.push(R,z,O),M+=3)}c.addGroup(m,M,0),m+=M})(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ql=class i extends ni{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,l=2*Math.PI){super(0,e,t,n,r,a,s,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},br=class i extends rt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function l(p,f,_,g){let m=g+1,v=[];for(let b=0;b<=m;b++){v[b]=[];let x=p.clone().lerp(_,b/m),M=f.clone().lerp(_,b/m),y=m-b;for(let S=0;S<=y;S++)v[b][S]=S===0&&b===m?x:x.clone().lerp(M,S/y)}for(let b=0;b<m;b++)for(let x=0;x<2*(m-b)-1;x++){let M=Math.floor(x/2);x%2==0?(o(v[b][M+1]),o(v[b+1][M]),o(v[b][M])):(o(v[b][M+1]),o(v[b+1][M+1]),o(v[b+1][M]))}}function o(p){a.push(p.x,p.y,p.z)}function c(p,f){let _=3*p;f.x=e[_+0],f.y=e[_+1],f.z=e[_+2]}function h(p,f,_,g){g<0&&p.x===1&&(s[f]=p.x-1),_.x===0&&_.z===0&&(s[f]=g/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let f=new w,_=new w,g=new w;for(let m=0;m<t.length;m+=3)c(t[m+0],f),c(t[m+1],_),c(t[m+2],g),l(f,_,g,p)})(r),(function(p){let f=new w;for(let _=0;_<a.length;_+=3)f.x=a[_+0],f.y=a[_+1],f.z=a[_+2],f.normalize().multiplyScalar(p),a[_+0]=f.x,a[_+1]=f.y,a[_+2]=f.z})(n),(function(){let p=new w;for(let f=0;f<a.length;f+=3){p.x=a[f+0],p.y=a[f+1],p.z=a[f+2];let _=u(p)/2/Math.PI+.5,g=d(p)/Math.PI+.5;s.push(_,1-g)}(function(){let f=new w,_=new w,g=new w,m=new w,v=new re,b=new re,x=new re;for(let M=0,y=0;M<a.length;M+=9,y+=6){f.set(a[M+0],a[M+1],a[M+2]),_.set(a[M+3],a[M+4],a[M+5]),g.set(a[M+6],a[M+7],a[M+8]),v.set(s[y+0],s[y+1]),b.set(s[y+2],s[y+3]),x.set(s[y+4],s[y+5]),m.copy(f).add(_).add(g).divideScalar(3);let S=u(m);h(v,y+0,f,S),h(b,y+2,_,S),h(x,y+4,g,S)}})(),(function(){for(let f=0;f<s.length;f+=6){let _=s[f+0],g=s[f+2],m=s[f+4],v=Math.max(_,g,m),b=Math.min(_,g,m);v>.9&&b<.1&&(_<.2&&(s[f+0]+=1),g<.2&&(s[f+2]+=1),m<.2&&(s[f+4]+=1))}})()})(),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(a.slice(),3)),this.setAttribute("uv",new Be(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},ec=class i extends br{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Gl=new w,Hl=new w,eu=new w,Vl=new mi,ja=class extends rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Da*t),s=e.getIndex(),l=e.getAttribute("position"),o=s?s.count:l.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,p=[];for(let f=0;f<o;f+=3){s?(c[0]=s.getX(f),c[1]=s.getX(f+1),c[2]=s.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:_,b:g,c:m}=Vl;if(_.fromBufferAttribute(l,c[0]),g.fromBufferAttribute(l,c[1]),m.fromBufferAttribute(l,c[2]),Vl.getNormal(eu),u[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,u[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let b=(v+1)%3,x=u[v],M=u[b],y=Vl[h[v]],S=Vl[h[b]],P=`${x}_${M}`,D=`${M}_${x}`,R=d.get(D);R?(eu.dot(R.normal)<=a&&(p.push(y.x,y.y,y.z),p.push(S.x,S.y,S.z)),d.set(D,null)):d.has(P)||d.set(P,{index0:c[v],index1:c[b],normal:eu.clone()})}}for(let f of d.values())if(f){let{index0:_,index1:g}=f;Gl.fromBufferAttribute(l,_),Hl.fromBufferAttribute(l,g),p.push(Gl.x,Gl.y,Gl.z),p.push(Hl.x,Hl.y,Hl.z)}this.setAttribute("position",new Be(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let l,o=0,c=a-1;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-s,l<0)o=r+1;else{if(!(l>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let h=n[r];return(r+(s-h)/(n[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),l=this.getPoint(a),o=t||(s.isVector2?new re:new w);return o.copy(l).sub(s).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,r=[],a=[],s=[],l=new w,o=new Fe;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new w)}a[0]=new w,s[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],l),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),l.crossVectors(r[p-1],r[p]),l.length()>Number.EPSILON){l.normalize();let f=Math.acos(qe(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(o.makeRotationAxis(l,f))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(qe(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(l.crossVectors(a[0],a[e]))>0&&(p=-p);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(r[f],p*f)),s[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wa=class extends In{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new re){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let l=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,p=c-this.aY;o=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tc=class extends Wa{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Pd(){let i=0,e=0,t=0,n=0;function r(a,s,l,o){i=a,e=l,t=-3*a+3*s-2*l-o,n=2*a-2*s+l+o}return{initCatmullRom:function(a,s,l,o,c){r(s,l,c*(l-a),c*(o-s))},initNonuniformCatmullRom:function(a,s,l,o,c,h,u){let d=(s-a)/c-(l-a)/(c+h)+(l-s)/h,p=(l-s)/h-(o-s)/(h+u)+(o-l)/u;d*=h,p*=h,r(s,l,d,p)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var sm=new w,om=new w,tu=new Pd,nu=new Pd,iu=new Pd,nc=class extends In{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new w){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,l,o,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?l=r[(c-1)%a]:(om.subVectors(r[0],r[1]).add(r[0]),l=om);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?o=r[(c+2)%a]:(sm.subVectors(r[a-1],r[a-2]).add(r[a-1]),o=sm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(o),p);_<1e-4&&(_=1),f<1e-4&&(f=_),g<1e-4&&(g=_),tu.initNonuniformCatmullRom(l.x,u.x,d.x,o.x,f,_,g),nu.initNonuniformCatmullRom(l.y,u.y,d.y,o.y,f,_,g),iu.initNonuniformCatmullRom(l.z,u.z,d.z,o.z,f,_,g)}else this.curveType==="catmullrom"&&(tu.initCatmullRom(l.x,u.x,d.x,o.x,this.tension),nu.initCatmullRom(l.y,u.y,d.y,o.y,this.tension),iu.initCatmullRom(l.z,u.z,d.z,o.z,this.tension));return n.set(tu.calc(h),nu.calc(h),iu.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lm(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),l=i*i;return(2*t-2*n+a+s)*(i*l)+(-3*t+3*n-2*a-s)*l+a*i+t}function Fv(i,e){let t=1-i;return t*t*e}function Uv(i,e){return 2*(1-i)*i*e}function Bv(i,e){return i*i*e}function Xs(i,e,t,n){return Fv(i,e)+Uv(i,t)+Bv(i,n)}function kv(i,e){let t=1-i;return t*t*t*e}function zv(i,e){let t=1-i;return 3*t*t*i*e}function Gv(i,e){return 3*(1-i)*i*i*e}function Hv(i,e){return i*i*i*e}function Ks(i,e,t,n,r){return kv(i,e)+zv(i,t)+Gv(i,n)+Hv(i,r)}var co=class extends In{constructor(e=new re,t=new re,n=new re,r=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new re){let n=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return n.set(Ks(e,r.x,a.x,s.x,l.x),Ks(e,r.y,a.y,s.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends In{constructor(e=new w,t=new w,n=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return n.set(Ks(e,r.x,a.x,s.x,l.x),Ks(e,r.y,a.y,s.y,l.y),Ks(e,r.z,a.z,s.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends In{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends In{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends In{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Xs(e,r.x,a.x,s.x),Xs(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends In{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Xs(e,r.x,a.x,s.x),Xs(e,r.y,a.y,s.y),Xs(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),l=a-s,o=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return n.set(lm(l,o.x,c.x,h.x,u.x),lm(l,o.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new re().fromArray(r))}return this}},ac=Object.freeze({__proto__:null,ArcCurve:tc,CatmullRomCurve3:nc,CubicBezierCurve:co,CubicBezierCurve3:ic,EllipseCurve:Wa,LineCurve:ho,LineCurve3:rc,QuadraticBezierCurve:uo,QuadraticBezierCurve3:po,SplineCurve:fo}),sc=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,l=this.curves[a],o=l.getLength(),c=o===0?0:1-s/o;return l.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],l=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ac[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},mo=class extends sc{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ho(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new uo(this.currentPoint.clone(),new re(e,t),new re(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let l=new co(this.currentPoint.clone(),new re(e,t),new re(n,r),new re(a,s));return this.curves.push(l),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,a,s,l,o),this}absellipse(e,t,n,r,a,s,l,o){let c=new Wa(e,t,n,r,a,s,l,o);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},go=class extends mo{constructor(e){super(e),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new mo().fromJSON(r))}return this}};function Vv(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=mg(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let l,o,c;if(n&&(a=Kv(i,e,a,t)),i.length>80*t){l=i[0],o=i[1];let h=l,u=o;for(let d=t;d<r;d+=t){let p=i[d],f=i[d+1];p<l&&(l=p),f<o&&(o=f),p>h&&(h=p),f>u&&(u=f)}c=Math.max(h-l,u-o),c=c!==0?32767/c:0}return _o(a,s,t,l,o,c,0),s}function mg(i,e,t,n,r){let a;if(r===ab(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=cm(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=cm(s/n|0,i[s],i[s+1],a);return a&&qa(a,a.next)&&(bo(a),a=a.next),a}function qr(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!qa(n,n.next)&&Ct(n.prev,n,n.next)!==0)n=n.next;else{if(bo(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function _o(i,e,t,n,r,a,s){if(!i)return;!s&&a&&Qv(i,n,r,a);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(a?Wv(i,n,r,a):jv(i))e.push(o.i,i.i,c.i),bo(i),i=c.next,l=c.next;else if((i=c)===l){s?s===1?_o(i=qv(qr(i),e),e,t,n,r,a,2):s===2&&Xv(i,e,t,n,r,a):_o(qr(i),e,t,n,r,a,1);break}}}function jv(i){let e=i.prev,t=i,n=i.next;if(Ct(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,l=e.y,o=t.y,c=n.y,h=Math.min(r,a,s),u=Math.min(l,o,c),d=Math.max(r,a,s),p=Math.max(l,o,c),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&js(r,l,a,o,s,c,f.x,f.y)&&Ct(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Wv(i,e,t,n){let r=i.prev,a=i,s=i.next;if(Ct(r,a,s)>=0)return!1;let l=r.x,o=a.x,c=s.x,h=r.y,u=a.y,d=s.y,p=Math.min(l,o,c),f=Math.min(h,u,d),_=Math.max(l,o,c),g=Math.max(h,u,d),m=lu(p,f,e,t,n),v=lu(_,g,e,t,n),b=i.prevZ,x=i.nextZ;for(;b&&b.z>=m&&x&&x.z<=v;){if(b.x>=p&&b.x<=_&&b.y>=f&&b.y<=g&&b!==r&&b!==s&&js(l,h,o,u,c,d,b.x,b.y)&&Ct(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=p&&x.x<=_&&x.y>=f&&x.y<=g&&x!==r&&x!==s&&js(l,h,o,u,c,d,x.x,x.y)&&Ct(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=m;){if(b.x>=p&&b.x<=_&&b.y>=f&&b.y<=g&&b!==r&&b!==s&&js(l,h,o,u,c,d,b.x,b.y)&&Ct(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=_&&x.y>=f&&x.y<=g&&x!==r&&x!==s&&js(l,h,o,u,c,d,x.x,x.y)&&Ct(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function qv(i,e){let t=i;do{let n=t.prev,r=t.next.next;!qa(n,r)&&_g(n,t,t.next,r)&&vo(n,r)&&vo(r,n)&&(e.push(n.i,t.i,r.i),bo(t),bo(t.next),t=i=r),t=t.next}while(t!==i);return qr(t)}function Xv(i,e,t,n,r,a){let s=i;do{let l=s.next.next;for(;l!==s.prev;){if(s.i!==l.i&&nb(s,l)){let o=vg(s,l);return s=qr(s,s.next),o=qr(o,o.next),_o(s,e,t,n,r,a,0),void _o(o,e,t,n,r,a,0)}l=l.next}s=s.next}while(s!==i)}function Kv(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let l=mg(i,e[a]*n,a<s-1?e[a+1]*n:i.length,n,!1);l===l.next&&(l.steiner=!0),r.push(tb(l))}r.sort(Yv);for(let a=0;a<r.length;a++)t=Jv(r[a],t);return t}function Yv(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Jv(i,e){let t=$v(i,e);if(!t)return e;let n=vg(t,i);return qr(n,n.next),qr(t,t.next)}function $v(i,e){let t=e,n=i.x,r=i.y,a,s=-1/0;if(qa(i,t))return t;do{if(qa(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&gg(r<c?n:s,r,o,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);vo(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Zv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==l);return a}function Zv(i,e){return Ct(i.prev,i,e.prev)<0&&Ct(e.next,i,i.next)<0}function Qv(i,e,t,n){let r=i;do r.z===0&&(r.z=lu(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,eb(r)}function eb(i){let e,t=1;do{let n,r=i;i=null;let a=null;for(e=0;r;){e++;let s=r,l=0;for(let c=0;c<t&&(l++,s=s.nextZ,s);c++);let o=t;for(;l>0||o>0&&s;)l!==0&&(o===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,l--):(n=s,s=s.nextZ,o--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;r=s}a.nextZ=null,t*=2}while(e>1);return i}function lu(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function tb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gg(i,e,t,n,r,a,s,l){return(r-s)*(e-l)>=(i-s)*(a-l)&&(i-s)*(n-l)>=(t-s)*(e-l)&&(t-s)*(a-l)>=(r-s)*(n-l)}function js(i,e,t,n,r,a,s,l){return!(i===s&&e===l)&&gg(i,e,t,n,r,a,s,l)}function nb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ib(i,e)&&(vo(i,e)&&vo(e,i)&&rb(i,e)&&(Ct(i.prev,i,e.prev)||Ct(i,e.prev,e))||qa(i,e)&&Ct(i.prev,i,i.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qa(i,e){return i.x===e.x&&i.y===e.y}function _g(i,e,t,n){let r=Wl(Ct(i,e,t)),a=Wl(Ct(i,e,n)),s=Wl(Ct(t,n,i)),l=Wl(Ct(t,n,e));return r!==a&&s!==l||!(r!==0||!jl(i,t,e))||!(a!==0||!jl(i,n,e))||!(s!==0||!jl(t,i,n))||!(l!==0||!jl(t,e,n))}function jl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Wl(i){return i>0?1:i<0?-1:0}function ib(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&_g(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vo(i,e){return Ct(i.prev,i,i.next)<0?Ct(i,e,i.next)>=0&&Ct(i,i.prev,e)>=0:Ct(i,e,i.prev)<0||Ct(i,i.next,e)<0}function rb(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vg(i,e){let t=cu(i.i,i.x,i.y),n=cu(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function cm(i,e,t,n){let r=cu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ab(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var hu=class{static triangulate(e,t,n=2){return Vv(e,t,n)}},gi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];hm(e),um(n,e);let s=e.length;t.forEach(hm);for(let o=0;o<t.length;o++)r.push(s),s+=t[o].length,um(n,t[o]);let l=hu.triangulate(n,r);for(let o=0;o<l.length;o+=3)a.push(l.slice(o,o+3));return a}};function hm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function um(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var oc=class i extends rt{constructor(e=new go([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let l=0,o=e.length;l<o;l++)s(e[l]);function s(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:sb,b,x,M,y,S,P=!1;if(m){b=m.getSpacedPoints(h),P=!0,d=!1;let ee=!!m.isCatmullRomCurve3&&m.closed;x=m.computeFrenetFrames(h,ee),M=new w,y=new w,S=new w}d||(g=0,p=0,f=0,_=0);let D=l.extractPoints(c),R=D.shape,z=D.holes;if(!gi.isClockWise(R)){R=R.reverse();for(let ee=0,de=z.length;ee<de;ee++){let I=z[ee];gi.isClockWise(I)&&(z[ee]=I.reverse())}}function O(ee){let de=10000000000000001e-36,I=ee[0];for(let $=1;$<=ee.length;$++){let T=$%ee.length,E=ee[T],N=E.x-I.x,j=E.y-I.y,B=N*N+j*j,K=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(I.x),Math.abs(I.y));B<=de*K*K?(ee.splice(T,1),$--):I=E}}O(R),z.forEach(O);let L=z.length,G=R;for(let ee=0;ee<L;ee++){let de=z[ee];R=R.concat(de)}function q(ee,de,I){return de||ke("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(de,I)}let X=R.length;function U(ee,de,I){let $,T,E,N=ee.x-de.x,j=ee.y-de.y,B=I.x-ee.x,K=I.y-ee.y,ie=N*N+j*j,F=N*K-j*B;if(Math.abs(F)>Number.EPSILON){let oe=Math.sqrt(ie),ge=Math.sqrt(B*B+K*K),ye=de.x-j/oe,ce=de.y+N/oe,He=((I.x-K/ge-ye)*K-(I.y+B/ge-ce)*B)/(N*K-j*B);$=ye+N*He-ee.x,T=ce+j*He-ee.y;let Se=$*$+T*T;if(Se<=2)return new re($,T);E=Math.sqrt(Se/2)}else{let oe=!1;N>Number.EPSILON?B>Number.EPSILON&&(oe=!0):N<-Number.EPSILON?B<-Number.EPSILON&&(oe=!0):Math.sign(j)===Math.sign(K)&&(oe=!0),oe?($=-j,T=N,E=Math.sqrt(ie)):($=N,T=j,E=Math.sqrt(ie/2))}return new re($/E,T/E)}let W=[];for(let ee=0,de=G.length,I=de-1,$=ee+1;ee<de;ee++,I++,$++)I===de&&(I=0),$===de&&($=0),W[ee]=U(G[ee],G[I],G[$]);let ae=[],he,me,Y=W.concat();for(let ee=0,de=L;ee<de;ee++){let I=z[ee];he=[];for(let $=0,T=I.length,E=T-1,N=$+1;$<T;$++,E++,N++)E===T&&(E=0),N===T&&(N=0),he[$]=U(I[$],I[E],I[N]);ae.push(he),Y=Y.concat(he)}if(g===0)me=gi.triangulateShape(G,z);else{let ee=[],de=[];for(let I=0;I<g;I++){let $=I/g,T=p*Math.cos($*Math.PI/2),E=f*Math.sin($*Math.PI/2)+_;for(let N=0,j=G.length;N<j;N++){let B=q(G[N],W[N],E);pe(B.x,B.y,-T),$===0&&ee.push(B)}for(let N=0,j=L;N<j;N++){let B=z[N];he=ae[N];let K=[];for(let ie=0,F=B.length;ie<F;ie++){let oe=q(B[ie],he[ie],E);pe(oe.x,oe.y,-T),$===0&&K.push(oe)}$===0&&de.push(K)}}me=gi.triangulateShape(ee,de)}let V=me.length,J=f+_;for(let ee=0;ee<X;ee++){let de=d?q(R[ee],Y[ee],J):R[ee];P?(y.copy(x.normals[0]).multiplyScalar(de.x),M.copy(x.binormals[0]).multiplyScalar(de.y),S.copy(b[0]).add(y).add(M),pe(S.x,S.y,S.z)):pe(de.x,de.y,0)}for(let ee=1;ee<=h;ee++)for(let de=0;de<X;de++){let I=d?q(R[de],Y[de],J):R[de];P?(y.copy(x.normals[ee]).multiplyScalar(I.x),M.copy(x.binormals[ee]).multiplyScalar(I.y),S.copy(b[ee]).add(y).add(M),pe(S.x,S.y,S.z)):pe(I.x,I.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let de=ee/g,I=p*Math.cos(de*Math.PI/2),$=f*Math.sin(de*Math.PI/2)+_;for(let T=0,E=G.length;T<E;T++){let N=q(G[T],W[T],$);pe(N.x,N.y,u+I)}for(let T=0,E=z.length;T<E;T++){let N=z[T];he=ae[T];for(let j=0,B=N.length;j<B;j++){let K=q(N[j],he[j],$);P?pe(K.x,K.y+b[h-1].y,b[h-1].x+I):pe(K.x,K.y,u+I)}}}function se(ee,de){let I=ee.length;for(;--I>=0;){let $=I,T=I-1;T<0&&(T=ee.length-1);for(let E=0,N=h+2*g;E<N;E++){let j=X*E,B=X*(E+1);fe(de+$+j,de+T+j,de+T+B,de+$+B)}}}function pe(ee,de,I){o.push(ee),o.push(de),o.push(I)}function ue(ee,de,I){Ee(ee),Ee(de),Ee(I);let $=r.length/3,T=v.generateTopUV(n,r,$-3,$-2,$-1);ve(T[0]),ve(T[1]),ve(T[2])}function fe(ee,de,I,$){Ee(ee),Ee(de),Ee($),Ee(de),Ee(I),Ee($);let T=r.length/3,E=v.generateSideWallUV(n,r,T-6,T-3,T-2,T-1);ve(E[0]),ve(E[1]),ve(E[3]),ve(E[1]),ve(E[2]),ve(E[3])}function Ee(ee){r.push(o[3*ee+0]),r.push(o[3*ee+1]),r.push(o[3*ee+2])}function ve(ee){a.push(ee.x),a.push(ee.y)}(function(){let ee=r.length/3;if(d){let de=0,I=X*de;for(let $=0;$<V;$++){let T=me[$];ue(T[2]+I,T[1]+I,T[0]+I)}de=h+2*g,I=X*de;for(let $=0;$<V;$++){let T=me[$];ue(T[0]+I,T[1]+I,T[2]+I)}}else{for(let de=0;de<V;de++){let I=me[de];ue(I[2],I[1],I[0])}for(let de=0;de<V;de++){let I=me[de];ue(I[0]+X*h,I[1]+X*h,I[2]+X*h)}}n.addGroup(ee,r.length/3-ee,0)})(),(function(){let ee=r.length/3,de=0;se(G,de),de+=G.length;for(let I=0,$=z.length;I<$;I++){let T=z[I];se(T,de),de+=T.length}n.addGroup(ee,r.length/3-ee,1)})()}this.setAttribute("position",new Be(r,3)),this.setAttribute("uv",new Be(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ob(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let l=t[e.shapes[a]];n.push(l)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ac[r.type]().fromJSON(r)),new i(n,e.options)}},sb={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],l=e[3*n],o=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new re(a,s),new re(l,o),new re(c,h)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],l=e[3*t+1],o=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*r],p=e[3*r+1],f=e[3*r+2],_=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(l-h)<Math.abs(s-c)?[new re(s,1-o),new re(c,1-u),new re(d,1-f),new re(_,1-m)]:[new re(l,1-o),new re(h,1-u),new re(p,1-f),new re(g,1-m)]}};function ob(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var lc=class i extends br{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Xa=class i extends rt{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=qe(r,0,2*Math.PI);let a=[],s=[],l=[],o=[],c=[],h=1/t,u=new w,d=new re,p=new w,f=new w,_=new w,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=1*m,p.y=-g,p.z=0*m,_.copy(p),p.normalize(),o.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),o.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=1*m,p.y=-g,p.z=0*m,f.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),o.push(p.x,p.y,p.z),_.copy(f)}for(let v=0;v<=t;v++){let b=n+v*h*r,x=Math.sin(b),M=Math.cos(b);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*x,u.y=e[y].y,u.z=e[y].x*M,s.push(u.x,u.y,u.z),d.x=v/t,d.y=y/(e.length-1),l.push(d.x,d.y);let S=o[3*y+0]*x,P=o[3*y+1],D=o[3*y+0]*M;c.push(S,P,D)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let x=b+v*e.length,M=x,y=x+e.length,S=x+e.length+1,P=x+1;a.push(M,y,P),a.push(S,P,y)}this.setIndex(a),this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(l,2)),this.setAttribute("normal",new Be(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},cc=class i extends br{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ka=class i extends rt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,l=Math.floor(n),o=Math.floor(r),c=l+1,h=o+1,u=e/l,d=t/o,p=[],f=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*d-s;for(let b=0;b<c;b++){let x=b*u-a;f.push(x,-v,0),_.push(0,0,1),g.push(b/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let v=0;v<l;v++){let b=v+c*m,x=v+c*(m+1),M=v+1+c*(m+1),y=v+1+c*m;p.push(b,x,y),p.push(x,M,y)}this.setIndex(p),this.setAttribute("position",new Be(f,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},hc=class i extends rt{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let l=[],o=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new w,f=new re;for(let _=0;_<=r;_++){for(let g=0;g<=n;g++){let m=a+g/n*s;p.x=u*Math.cos(m),p.y=u*Math.sin(m),o.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let _=0;_<r;_++){let g=_*(n+1);for(let m=0;m<n;m++){let v=m+g,b=v,x=v+n+1,M=v+n+2,y=v+1;l.push(b,x,y),l.push(x,M,y)}}this.setIndex(l),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},uc=class i extends rt{constructor(e=new go([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],l=0,o=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(l,o,h),l+=o,o=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;gi.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=f.length;g<m;g++){let v=f[g];gi.isClockWise(v)===!0&&(f[g]=v.reverse())}let _=gi.triangulateShape(p,f);for(let g=0,m=f.length;g<m;g++){let v=f[g];p=p.concat(v)}for(let g=0,m=p.length;g<m;g++){let v=p[g];r.push(v.x,v.y,0),a.push(0,0,1),s.push(v.x,v.y)}for(let g=0,m=_.length;g<m;g++){let v=_[g],b=v[0]+u,x=v[1]+u,M=v[2]+u;n.push(b,x,M),o+=3}}this.setIndex(n),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return lb(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function lb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var xr=class i extends rt{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(s+l,Math.PI),c=0,h=[],u=new w,d=new w,p=[],f=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],b=m/n,x=s+b*l,M=e*Math.cos(x),y=Math.sqrt(e*e-M*M),S=0;m===0&&s===0?S=.5/t:m===n&&o===Math.PI&&(S=-.5/t);for(let P=0;P<=t;P++){let D=P/t,R=r+D*a;u.x=-y*Math.cos(R),u.y=M,u.z=y*Math.sin(R),f.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(D+S,1-b),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let b=h[m][v+1],x=h[m][v],M=h[m+1][v],y=h[m+1][v+1];(m!==0||s>0)&&p.push(b,x,y),(m!==n-1||o<Math.PI)&&p.push(x,M,y)}this.setIndex(p),this.setAttribute("position",new Be(f,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},dc=class i extends br{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},pc=class i extends rt{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI,s=0,l=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:l},n=Math.floor(n),r=Math.floor(r);let o=[],c=[],h=[],u=[],d=new w,p=new w,f=new w;for(let _=0;_<=n;_++){let g=s+_/n*l;for(let m=0;m<=r;m++){let v=m/r*a;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(m/r),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=r;g++){let m=(r+1)*_+g-1,v=(r+1)*(_-1)+g-1,b=(r+1)*(_-1)+g,x=(r+1)*_+g;o.push(m,v,x),o.push(v,b,x)}this.setIndex(o),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},fc=class i extends rt{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let l=[],o=[],c=[],h=[],u=new w,d=new w,p=new w,f=new w,_=new w,g=new w,m=new w;for(let b=0;b<=n;++b){let x=b/n*a*Math.PI*2;v(x,a,s,e,p),v(x+.01,a,s,e,f),g.subVectors(f,p),m.addVectors(f,p),_.crossVectors(g,m),m.crossVectors(_,g),_.normalize(),m.normalize();for(let M=0;M<=r;++M){let y=M/r*Math.PI*2,S=-t*Math.cos(y),P=t*Math.sin(y);u.x=p.x+(S*m.x+P*_.x),u.y=p.y+(S*m.y+P*_.y),u.z=p.z+(S*m.z+P*_.z),o.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(b/n),h.push(M/r)}}for(let b=1;b<=n;b++)for(let x=1;x<=r;x++){let M=(r+1)*(b-1)+(x-1),y=(r+1)*b+(x-1),S=(r+1)*b+x,P=(r+1)*(b-1)+x;l.push(M,y,P),l.push(y,S,P)}function v(b,x,M,y,S){let P=Math.cos(b),D=Math.sin(b),R=M/x*b,z=Math.cos(R);S.x=y*(2+z)*.5*P,S.y=y*(2+z)*D*.5,S.z=y*Math.sin(R)*.5}this.setIndex(l),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},mc=class i extends rt{constructor(e=new po(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let l=new w,o=new w,c=new re,h=new w,u=[],d=[],p=[],f=[];function _(g){h=e.getPointAt(g/t,h);let m=s.normals[g],v=s.binormals[g];for(let b=0;b<=r;b++){let x=b/r*Math.PI*2,M=Math.sin(x),y=-Math.cos(x);o.x=y*m.x+M*v.x,o.y=y*m.y+M*v.y,o.z=y*m.z+M*v.z,o.normalize(),d.push(o.x,o.y,o.z),l.x=h.x+n*o.x,l.y=h.y+n*o.y,l.z=h.z+n*o.z,u.push(l.x,l.y,l.z)}}(function(){for(let g=0;g<t;g++)_(g);_(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,p.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let v=(r+1)*(g-1)+(m-1),b=(r+1)*g+(m-1),x=(r+1)*g+m,M=(r+1)*(g-1)+m;f.push(v,b,M),f.push(b,x,M)}})()})(),this.setIndex(f),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ac[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},gc=class extends rt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new w,a=new w;if(e.index!==null){let s=e.attributes.position,l=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:l.count,materialIndex:0}]);for(let c=0,h=o.length;c<h;++c){let u=o[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let _=0;_<3;_++){let g=l.getX(p+_),m=l.getX(p+(_+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),dm(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let l=0,o=s.count/3;l<o;l++)for(let c=0;c<3;c++){let h=3*l+c,u=3*l+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),dm(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function dm(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var QT=Object.freeze({__proto__:null,BoxGeometry:ti,CapsuleGeometry:Wr,CircleGeometry:Va,ConeGeometry:Ql,CylinderGeometry:ni,DodecahedronGeometry:ec,EdgesGeometry:ja,ExtrudeGeometry:oc,IcosahedronGeometry:lc,LatheGeometry:Xa,OctahedronGeometry:cc,PlaneGeometry:Ka,PolyhedronGeometry:br,RingGeometry:hc,ShapeGeometry:uc,SphereGeometry:xr,TetrahedronGeometry:dc,TorusGeometry:pc,TorusKnotGeometry:fc,TubeGeometry:mc,WireframeGeometry:gc});function ea(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(pm(r))r.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(pm(r[0])){let a=[];for(let s=0,l=r.length;s<l;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=ea(i[t]);for(let r in n)e[r]=n[r]}return e}function pm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ld(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var bg={clone:ea,merge:sn},hb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ub=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hb,this.fragmentShader=ub,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ea(e.uniforms),this.uniformsGroups=cb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(r.value);break;case"v2":this.uniforms[n].value=new re().fromArray(r.value);break;case"v3":this.uniforms[n].value=new w().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_c=class extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xr=class extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gn=class extends Xr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Gr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Gr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var vc=class extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bc=class extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gr(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function Ws(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function db(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function fm(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let l=t[a]*e;for(let o=0;o!==e;++o)r[s++]=i[l+o]}return r}function pb(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push(...s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var xi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let l=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let l=t[1];e<l&&(n=2,a=l);for(let o=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let l=n+s>>>1;e<t[l]?s=l:n=l+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xc=class extends xi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,l=r[a],o=r[s];if(l===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,l=2*t-n;break;case 2402:a=r.length-2,l=t+r[a]-r[a+1];break;default:a=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,o=2*n-t;break;case 2402:s=1,o=n+r[1]-r[0];break;default:s=e-1,o=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(r-t),_=f*f,g=_*f,m=-d*g+2*d*_-d*f,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*f+1,b=(-1-p)*g+(1.5+p)*_+.5*f,x=p*g-p*_;for(let M=0;M!==l;++M)a[M]=m*s[h+M]+v*s[c+M]+b*s[o+M]+x*s[u+M];return a}},yc=class extends xi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==l;++d)a[d]=s[c+d]*u+s[o+d]*h;return a}},Mc=class extends xi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sc=class extends xi{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(n-t)/(r-t),_=1-f;for(let g=0;g!==l;++g)a[g]=s[c+g]*_+s[o+g]*f;return a}let d=2*l,p=e-1;for(let f=0;f!==l;++f){let _=s[c+f],g=s[o+f],m=p*d+2*f,v=u[m],b=u[m+1],x=e*d+2*f,M=h[x],y=h[x+1],S=mb(n,t,v,M,r);a[f]=xg(S,_,b,y,g)}return a}};function xg(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function fb(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function mb(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let l=xg(a,e,t,n,r)-i;if(Math.abs(l)<1e-10)break;let o=fb(a,e,t,n,r);if(Math.abs(o)<1e-10)break;a=Math.max(0,Math.min(1,a-l/o))}return a}var Sn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gr(t,this.TimeBufferType),this.values=gr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gr(e.times,Array),values:gr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Ws(e.settings)&&(n.settings={inTangents:gr(e.settings.inTangents,Array),outTangents:gr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ws(this.settings)&&(mm(this.settings.inTangents,e),mm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ws(this.settings)&&(gm(this.settings.inTangents,e),gm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let l=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*l,s*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let l=0;l!==a;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){ke("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(s!==null&&s>o){ke("KeyframeTrack: Out of order keys.",this,l,o,s),e=!1;break}s=o}if(r!==void 0&&Z_(r))for(let l=0,o=r.length;l!==o;++l){let c=r[l];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let l=1;l<a;++l){let o=!1,c=e[l];if(c!==e[l+1]&&(l!==1||c!==e[0]))if(r)o=!0;else{let h=l*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){o=!0;break}}}if(o){if(l!==s){e[s]=e[l];let h=l*n,u=s*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let l=a*n,o=s*n,c=0;c!==n;++c)t[o+c]=t[l+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ws(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function mm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Sn.prototype.ValueTypeName="",Sn.prototype.TimeBufferType=Float32Array,Sn.prototype.ValueBufferType=Float32Array,Sn.prototype.DefaultInterpolation=2301;var Wi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool",Wi.prototype.ValueBufferType=Array,Wi.prototype.DefaultInterpolation=2300,Wi.prototype.InterpolantFactoryMethodLinear=void 0,Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}};xo.prototype.ValueTypeName="color";var Qi=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}};Qi.prototype.ValueTypeName="number";var Ec=class extends xi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=(n-t)/(r-t),c=e*l;for(let h=c+l;c!==h;c+=4)Tt.slerpFlat(a,0,s,c-l,s,c,o);return a}},yi=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}};yi.prototype.ValueTypeName="quaternion",yi.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Sn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string",qi.prototype.ValueBufferType=Array,qi.prototype.DefaultInterpolation=2300,qi.prototype.InterpolantFactoryMethodLinear=void 0,qi.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}};er.prototype.ValueTypeName="vector";var Ya=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,l=n.length;s!==l;++s)t.push(_b(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=n.length;a!==s;++a)t.push(Sn.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let l=0;l<a;l++){let o=[],c=[];o.push((l+a-1)%a,l,(l+1)%a),c.push(0,1,0);let h=db(o);o=fm(o,1,h),c=fm(c,1,h),r||o[0]!==0||(o.push(a),c.push(c[0])),s.push(new Qi(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],h=c.name.match(a);if(h&&h.length>1){let u=h[1],d=r[u];d||(r[u]=d=[]),d.push(c)}}let s=[];for(let l in r)s.push(this.CreateFromMorphTargetSequence(l,r[l],t,n));return s}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function gb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qi;case"vector":case"vector2":case"vector3":case"vector4":return er;case"color":return xo;case"quaternion":return yi;case"bool":case"boolean":return Wi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function _b(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=gb(i.type);if(i.times===void 0){let n=[],r=[];pb(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return t=e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation),Ws(i.settings)&&(t.settings={inTangents:gr(i.settings.inTangents,Float32Array),outTangents:gr(i.settings.outTangents,Float32Array)}),t}var _i={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(_m(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!_m(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function _m(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Tc=class{constructor(e,t,n){let r=this,a,s=!1,l=0,o=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,l,o),s=!0},this.itemEnd=function(h){l++,r.onProgress!==void 0&&r.onProgress(h,l,o),l===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yg=new Tc,Mi=class{constructor(e){this.manager=e!==void 0?e:yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ji={},uu=class extends Error{constructor(e,t){super(e),this.response=t}},Ja=class extends Mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=_i.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(ji[e]!==void 0)return void ji[e].push({onLoad:t,onProgress:n,onError:r});ji[e]=[],ji[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&De("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ji[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,_=0,g=new ReadableStream({start(m){(function v(){u.read().then(({done:b,value:x})=>{if(b)m.close();else{_+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:f,loaded:_,total:p});for(let y=0,S=h.length;y<S;y++){let P=h[y];P.onProgress&&P.onProgress(M)}m.enqueue(x),v()}},b=>{m.error(b)})})()}});return new Response(g)}throw new uu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(l),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{_i.add(`file:${e}`,c);let h=ji[e];delete ji[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=ji[e];if(h===void 0)throw this.manager.itemError(e),c;delete ji[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var La=new WeakMap,wc=class extends Mi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=_i.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let u=La.get(s);u===void 0&&(u=[],La.set(s,u)),u.push({onLoad:t,onError:r})}return s}let l=Na("img");function o(){h(),t&&t(this);let u=La.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}La.delete(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),_i.remove(`image:${e}`);let d=La.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}La.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),_i.add(`image:${e}`,l),a.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var yo=class extends Mi{constructor(e){super(e)}load(e,t,n,r){let a=new Gt,s=new wc(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(l){a.image=l,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},$a=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var ru=new Fe,vm=new w,bm=new w,Za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vm.setFromMatrixPosition(e.matrixWorld),t.position.copy(vm),bm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ru,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,l=r?r.w/a.y:1,o=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ql=new w,Xl=new Tt,fi=new w,Qa=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ql,Xl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,Xl,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ql,Xl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,Xl,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},mr=new w,xm=new re,ym=new re,Ut=class extends Qa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Hr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Da*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Hr*Math.atan(Math.tan(.5*Da*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mr.x,mr.y).multiplyScalar(-e/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mr.x,mr.y).multiplyScalar(-e/mr.z)}getViewSize(e,t){return this.getViewBounds(e,xm,ym),t.subVectors(ym,xm)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Da*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/o,t-=s.offsetY*n/c,r*=s.width/o,n*=s.height/c}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},du=class extends Za{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Hr*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Mo=class extends $a{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new du}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},pu=class extends Za{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0}},So=class extends $a{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new pu}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Kr=class extends Qa{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,l=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fu=class extends Za{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends $a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new fu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var tr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var au=new WeakMap,To=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&De("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&De("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=_i.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{au.has(s)===!0?(r&&r(au.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return _i.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),au.set(o,c),_i.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});_i.add(`image-bitmap:${e}`,o),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ew=new Fe,tw=new Fe,nw=new Fe;var es=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ut(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new Ut(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new Ut(-90,1,e,t);s.layers=this.layers,this.add(s);let l=new Ut(-90,1,e,t);l.layers=this.layers,this.add(l);let o=new Ut(-90,1,e,t);o.layers=this.layers,this.add(o);let c=new Ut(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,l,o]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,l,o,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ac=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var iw=new w,rw=new Tt,aw=new w,sw=new w,ow=new w;var lw=new w,cw=new Tt,hw=new w,uw=new w;var vb=new RegExp("[\\[\\]\\.:\\/]","g"),Dd="[^\\[\\]\\.:\\/]",bb="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",xb=/((?:WC+[\/:])*)/.source.replace("WC",Dd),yb=/(WCOD+)?/.source.replace("WCOD",bb),Mb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dd),Sb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dd),Eb=new RegExp("^"+xb+yb+Mb+Sb+"$"),Tb=["material","materials","bones","map"],mu=class{constructor(e,t,n){let r=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vb,"")}static parseTrackName(e){let t=Eb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Tb.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let l=a[s];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void De("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void ke("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void ke("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void ke("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void ke("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=mu,pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray],pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dw=new Float32Array(1);var Mm=new Fe,Si=class{constructor(e,t,n=0,r=1/0){this.ray=new vi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mm),this}intersectObject(e,t=!0,n=[]){return gu(e,this,n,t),n.sort(Sm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)gu(e[r],this,n,t);return n.sort(Sm),n}};function Sm(i,e){return i.distance-e.distance}function gu(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,l=a.length;s<l;s++)gu(a[s],e,t,!0)}}var ts=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Bd=class Bd{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};Bd.prototype.isMatrix2=!0;var _u=Bd,pw=new re;var fw=new w,mw=new w,gw=new w,_w=new w,vw=new w,bw=new w,xw=new w;var yw=new w;var Mw=new w,Sw=new Fe,Ew=new Fe;var Tw=new w,ww=new Le,Aw=new Le;var Rw=new w,Cw=new w,Pw=new w;var Lw=new w,Dw=new Qa;var Iw=new _t;var Nw=new w;var wo=class extends ei{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Id(i,e,t,n){let r=wb(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wb(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hg(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Pb(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let l=a.array,o=a.usage,c=l.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(s,h),i.bufferData(s,l,o),a.onUploadCallback(),l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)u=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,l){let o=s.array,c=s.updateRanges;if(i.bindBuffer(l,a),c.length===0)i.bufferSubData(l,0,o);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];i.bufferSubData(l,p.start*o.BYTES_PER_ELEMENT,o,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var Lb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Db=`#ifdef USE_ALPHAHASH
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
#endif`,Ib=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ob=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ub=`#ifdef USE_AOMAP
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
#endif`,Bb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kb=`#ifdef USE_BATCHING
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
#endif`,zb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jb=`#ifdef USE_IRIDESCENCE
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
#endif`,Wb=`#ifdef USE_BUMPMAP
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
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ex=`#define PI 3.141592653589793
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
} // validated`,tx=`vec3 transformedNormal = objectNormal;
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
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_x=`#ifdef USE_GRADIENTMAP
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
}`,vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ax=`PhysicalMaterial material;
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
#endif`,Rx=`uniform sampler2D dfgLUT;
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
}`,Cx=`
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zx=`#if defined( USE_POINTS_UV )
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
#endif`,Gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qx=`#ifdef USE_NORMALMAP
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
#endif`,ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,my=`float getShadowMask() {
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
}`,gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_y=`#ifdef USE_SKINNING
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
#endif`,vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,by=`#ifdef USE_SKINNING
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
#endif`,xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,My=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,Ty=`#ifdef USE_TRANSMISSION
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ly=`uniform sampler2D t2D;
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`uniform float backgroundBlurriness;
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`#include <common>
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
}`,Uy=`#if DEPTH_PACKING == 3200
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
}`,By=`#define DISTANCE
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
}`,ky=`#define DISTANCE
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`uniform float scale;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Wy=`uniform vec3 diffuse;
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
}`,qy=`#define LAMBERT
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
}`,Xy=`#define LAMBERT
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
}`,Ky=`#define MATCAP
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
}`,Yy=`#define MATCAP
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
}`,Jy=`#define NORMAL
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
}`,$y=`#define NORMAL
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
}`,Zy=`#define PHONG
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
}`,Qy=`#define PHONG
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
}`,e1=`#define STANDARD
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
}`,t1=`#define STANDARD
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
}`,n1=`#define TOON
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
}`,i1=`#define TOON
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
}`,r1=`uniform float size;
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
}`,a1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,o1=`uniform vec3 color;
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
}`,l1=`uniform float rotation;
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
}`,c1=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Lb,alphahash_pars_fragment:Db,alphamap_fragment:Ib,alphamap_pars_fragment:Nb,alphatest_fragment:Ob,alphatest_pars_fragment:Fb,aomap_fragment:Ub,aomap_pars_fragment:Bb,batching_pars_vertex:kb,batching_vertex:zb,begin_vertex:Gb,beginnormal_vertex:Hb,bsdfs:Vb,iridescence_fragment:jb,bumpmap_pars_fragment:Wb,clipping_planes_fragment:qb,clipping_planes_pars_fragment:Xb,clipping_planes_pars_vertex:Kb,clipping_planes_vertex:Yb,color_fragment:Jb,color_pars_fragment:$b,color_pars_vertex:Zb,color_vertex:Qb,common:ex,defaultnormal_vertex:tx,displacementmap_pars_vertex:nx,displacementmap_vertex:ix,emissivemap_fragment:rx,emissivemap_pars_fragment:ax,colorspace_fragment:sx,colorspace_pars_fragment:ox,envmap_fragment:lx,envmap_common_pars_fragment:cx,envmap_pars_fragment:hx,envmap_pars_vertex:ux,envmap_physical_pars_fragment:Mx,envmap_vertex:dx,fog_vertex:px,fog_pars_vertex:fx,fog_fragment:mx,fog_pars_fragment:gx,gradientmap_pars_fragment:_x,lightmap_pars_fragment:vx,lights_lambert_fragment:bx,lights_lambert_pars_fragment:xx,lights_pars_begin:yx,lights_toon_fragment:Sx,lights_toon_pars_fragment:Ex,lights_phong_fragment:Tx,lights_phong_pars_fragment:wx,lights_physical_fragment:Ax,lights_physical_pars_fragment:Rx,lights_fragment_begin:Cx,lights_fragment_maps:Px,lights_fragment_end:Lx,lightprobes_pars_fragment:Dx,logdepthbuf_fragment:Ix,logdepthbuf_pars_fragment:Nx,logdepthbuf_pars_vertex:Ox,logdepthbuf_vertex:Fx,map_fragment:Ux,map_pars_fragment:Bx,map_particle_fragment:kx,map_particle_pars_fragment:zx,metalnessmap_fragment:Gx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Vx,morphcolor_vertex:jx,morphnormal_vertex:Wx,morphtarget_pars_vertex:qx,morphtarget_vertex:Xx,normal_fragment_begin:Kx,normal_fragment_maps:Yx,normal_pars_fragment:Jx,normal_pars_vertex:$x,normal_vertex:Zx,normalmap_pars_fragment:Qx,clearcoat_normal_fragment_begin:ey,clearcoat_normal_fragment_maps:ty,clearcoat_pars_fragment:ny,iridescence_pars_fragment:iy,opaque_fragment:ry,packing:ay,premultiplied_alpha_fragment:sy,project_vertex:oy,dithering_fragment:ly,dithering_pars_fragment:cy,roughnessmap_fragment:hy,roughnessmap_pars_fragment:uy,shadowmap_pars_fragment:dy,shadowmap_pars_vertex:py,shadowmap_vertex:fy,shadowmask_pars_fragment:my,skinbase_vertex:gy,skinning_pars_vertex:_y,skinning_vertex:vy,skinnormal_vertex:by,specularmap_fragment:xy,specularmap_pars_fragment:yy,tonemapping_fragment:My,tonemapping_pars_fragment:Sy,transmission_fragment:Ey,transmission_pars_fragment:Ty,uv_pars_fragment:wy,uv_pars_vertex:Ay,uv_vertex:Ry,worldpos_vertex:Cy,background_vert:Py,background_frag:Ly,backgroundCube_vert:Dy,backgroundCube_frag:Iy,cube_vert:Ny,cube_frag:Oy,depth_vert:Fy,depth_frag:Uy,distance_vert:By,distance_frag:ky,equirect_vert:zy,equirect_frag:Gy,linedashed_vert:Hy,linedashed_frag:Vy,meshbasic_vert:jy,meshbasic_frag:Wy,meshlambert_vert:qy,meshlambert_frag:Xy,meshmatcap_vert:Ky,meshmatcap_frag:Yy,meshnormal_vert:Jy,meshnormal_frag:$y,meshphong_vert:Zy,meshphong_frag:Qy,meshphysical_vert:e1,meshphysical_frag:t1,meshtoon_vert:n1,meshtoon_frag:i1,points_vert:r1,points_frag:a1,shadow_vert:s1,shadow_frag:o1,sprite_vert:l1,sprite_frag:c1},Me={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Ri={basic:{uniforms:sn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:sn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:sn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:sn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:sn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:sn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:sn([Me.points,Me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:sn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:sn([Me.common,Me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:sn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:sn([Me.sprite,Me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:sn([Me.common,Me.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:sn([Me.lights,Me.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ri.physical={uniforms:sn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Hc={r:0,b:0,g:0},h1=new Fe,Vg=new Ge;function u1(i,e,t,n,r,a){let s=new Le(0),l,o,c=r===!0?0:1,h=null,u=0,d=null;function p(_){let g=_.isScene===!0?_.background:null;if(g&&g.isTexture){let m=_.backgroundBlurriness>0;g=e.get(g,m)}return g}function f(_,g){_.getRGB(Hc,Ld(i)),t.buffers.color.setClear(Hc.r,Hc.g,Hc.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(_,g=1){s.set(_),c=g,f(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,f(s,c)},render:function(_){let g=!1,m=p(_);m===null?f(s,c):m&&m.isColor&&(f(m,1),g=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(_,g){let m=p(g);m&&m.isCubeTexture?(o===void 0&&(o=new tt(new ti(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:ea(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(v,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=m,o.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(h1.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Vg),o.material.toneMapped=Je.getTransfer(m.colorSpace)!==ft,h===m&&u===m.version&&d===i.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new tt(new Ka(2,2),new mn({name:"BackgroundMaterial",uniforms:ea(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Je.getTransfer(m.colorSpace)!==ft,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&d===i.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function d1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function l(m){return i.bindVertexArray(m)}function o(m){return i.deleteVertexArray(m)}function c(m){let v=[],b=[],x=[];for(let M=0;M<t;M++)v[M]=0,b[M]=0,x[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:b,attributeDivisors:x,object:m,attributes:{},index:null}}function h(){let m=a.newAttributes;for(let v=0,b=m.length;v<b;v++)m[v]=0}function u(m){d(m,0)}function d(m,v){let b=a.newAttributes,x=a.enabledAttributes,M=a.attributeDivisors;b[m]=1,x[m]===0&&(i.enableVertexAttribArray(m),x[m]=1),M[m]!==v&&(i.vertexAttribDivisor(m,v),M[m]=v)}function p(){let m=a.newAttributes,v=a.enabledAttributes;for(let b=0,x=v.length;b<x;b++)v[b]!==m[b]&&(i.disableVertexAttribArray(b),v[b]=0)}function f(m,v,b,x,M,y,S){S===!0?i.vertexAttribIPointer(m,v,b,M,y):i.vertexAttribPointer(m,v,b,x,M,y)}function _(){g(),s=!0,a!==r&&(a=r,l(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,v,b,x,M){let y=!1,S=(function(P,D,R,z){let O=z.wireframe===!0,L=n[D.id];L===void 0&&(L={},n[D.id]=L);let G=P.isInstancedMesh===!0?P.id:0,q=L[G];q===void 0&&(q={},L[G]=q);let X=q[R.id];X===void 0&&(X={},q[R.id]=X);let U=X[O];return U===void 0&&(U=c(i.createVertexArray()),X[O]=U),U})(m,x,b,v);a!==S&&(a=S,l(a.object)),y=(function(P,D,R,z){let O=a.attributes,L=D.attributes,G=0,q=R.getAttributes();for(let X in q)if(q[X].location>=0){let U=O[X],W=L[X];if(W===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),U===void 0||U.attribute!==W||W&&U.data!==W.data)return!0;G++}return a.attributesNum!==G||a.index!==z})(m,x,b,M),y&&(function(P,D,R,z){let O={},L=D.attributes,G=0,q=R.getAttributes();for(let X in q)if(q[X].location>=0){let U=L[X];U===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(U=P.instanceColor));let W={};W.attribute=U,U&&U.data&&(W.data=U.data),O[X]=W,G++}a.attributes=O,a.attributesNum=G,a.index=z})(m,x,b,M),M!==null&&e.update(M,i.ELEMENT_ARRAY_BUFFER),(y||s)&&(s=!1,(function(P,D,R,z){h();let O=z.attributes,L=R.getAttributes(),G=D.defaultAttributeValues;for(let q in L){let X=L[q];if(X.location>=0){let U=O[q];if(U===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(U=P.instanceColor)),U!==void 0){let W=U.normalized,ae=U.itemSize,he=e.get(U);if(he===void 0)continue;let me=he.buffer,Y=he.type,V=he.bytesPerElement,J=Y===i.INT||Y===i.UNSIGNED_INT||U.gpuType===Ou;if(U.isInterleavedBufferAttribute){let se=U.data,pe=se.isInterleavedBuffer===!0?se.stride:se.itemSize,ue=U.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)d(X.location+fe,se.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let fe=0;fe<X.locationSize;fe++)u(X.location+fe);i.bindBuffer(i.ARRAY_BUFFER,me);for(let fe=0;fe<X.locationSize;fe++)f(X.location+fe,ae/X.locationSize,Y,W,pe*V,(ue+ae/X.locationSize*fe)*V,J)}else{if(U.isInstancedBufferAttribute){for(let se=0;se<X.locationSize;se++)d(X.location+se,U.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let se=0;se<X.locationSize;se++)u(X.location+se);i.bindBuffer(i.ARRAY_BUFFER,me);for(let se=0;se<X.locationSize;se++)f(X.location+se,ae/X.locationSize,Y,W,ae*V,ae/X.locationSize*se*V,J)}}else if(G!==void 0){let W=G[q];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(X.location,W);break;case 3:i.vertexAttrib3fv(X.location,W);break;case 4:i.vertexAttrib4fv(X.location,W);break;default:i.vertexAttrib1fv(X.location,W)}}}}p()})(m,v,b,x),M!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:_,resetDefaultState:g,dispose:function(){_();for(let m in n){let v=n[m];for(let b in v){let x=v[b];for(let M in x){let y=x[M];for(let S in y)o(y[S].object),delete y[S];delete x[M]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let v=n[m.id];for(let b in v){let x=v[b];for(let M in x){let y=x[M];for(let S in y)o(y[S].object),delete y[S];delete x[M]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let v in n){let b=n[v],x=m.isInstancedMesh===!0?m.id:0,M=b[x];if(M!==void 0){for(let y in M){let S=M[y];for(let P in S)o(S[P].object),delete S[P];delete M[y]}delete b[x],Object.keys(b).length===0&&delete n[v]}}},releaseStatesOfProgram:function(m){for(let v in n){let b=n[v];for(let x in b){let M=b[x];if(M[m.id]===void 0)continue;let y=M[m.id];for(let S in y)o(y[S].object),delete y[S];delete M[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function p1(i,e,t){let n;this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=function(r,a,s){s!==0&&(i.drawArraysInstanced(n,r,a,s),t.update(a,n,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,s);let l=0;for(let o=0;o<s;o++)l+=a[o];t.update(l,n,1)}}function f1(i,e,t,n){let r;function a(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",l=a(s);l!==s&&(De("WebGLRenderer:",s,"not supported, using",l,"instead."),s=l);let o=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&o===!1;return t.reversedDepthBuffer===!0&&o===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&o===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(h){return h===ir||n.convert(h)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==ai&&h!==nr&&!u&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:o,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function m1(i){let e=this,t=null,n=0,r=!1,a=!1,s=new dn,l=new Ge,o={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,_=null;if(f!==0){if(_=o.value,p!==!0||_===null){let g=d+4*f,m=u.matrixWorldInverse;l.getNormalMatrix(m),(_===null||_.length<g)&&(_=new Float32Array(g));for(let v=0,b=d;v!==f;++v,b+=4)s.copy(h[v]).applyMatrix4(m,l),s.normal.toArray(_,b),_[b+3]=s.constant}o.value=_,o.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,_}this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,_=h.clipShadows,g=i.get(h);if(!r||p===null||p.length===0||a&&!_)a?c(null):(function(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=a?0:n,v=4*m,b=g.clippingState||null;o.value=b,b=c(p,u,v,d);for(let x=0;x!==v;++x)b[x]=t[x];g.clippingState=b,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=m}}}Vg.set(-1,0,0,0,1,0,0,0,1);var No=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new so(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ti(5,5,5),a=new mn({name:"CubemapFromEquirect",uniforms:ea(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:Yr});a.uniforms.tEquirect.value=t;let s=new tt(r,a),l=t.minFilter;return t.minFilter===ri&&(t.minFilter=an),new es(1,10,this).update(e,s),t.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}};var g1=new w,_1=new Le,jc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new es(1,10,null),this._boxMesh=new tt(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:l=g1}=a,o=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,d=o.autoClearColor,p=o.autoClearDepth,f=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(_1));let g=new es(n,r,h);return g.position.copy(l),g.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=p,o.autoClearStencil=f,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,Ad(e))}_fromTexture(e,t){e.mapping===Co||e.mapping===rs?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mg(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Co||e.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=v1(),this._integrationMaterial=b1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=n;s++){let l=i.lodToRoughness(s,n);if(s>n-3)a.roughness.value=l,this._renderCube(e,s,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=o,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=x1());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function Mg(i,e,t){return new No(i,{minFilter:ri,generateMipmaps:e,type:wi,colorSpace:Tn,depthBuffer:t})}function Oo(i,e,t){return new mn({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Zt,blending:Yr,depthTest:!1,depthWrite:!1})}function v1(){return Oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function b1(){return Oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function x1(){return Oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Sg(){return Oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eg(){return Oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function y1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(l,o){return o===Pc?l.mapping=Co:o===Lc&&(l.mapping=rs),l}function a(l){let o=l.target;o.removeEventListener("dispose",a);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(l){let o=l.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}return{get:function(l,o=!1){return l==null?null:o?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===Pc||h===Lc,d=h===Co||h===rs;if(u||d){let p=t.get(c),f=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return n===null&&(n=new jc(i)),p=u?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let _=c.image;return u&&_&&_.height>0||d&&_&&(function(g){let m=0,v=6;for(let b=0;b<v;b++)g[b]!==void 0&&m++;return m===v})(_)?(n===null&&(n=new jc(i)),p=u?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",s),p.texture):null}}}return c})(l):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===Pc||h===Lc){if(e.has(c))return r(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let d=new No(u.height);return d.fromEquirectangularTexture(i,c),e.set(c,d),c.addEventListener("dispose",a),r(d.texture,c.mapping)}return null}}}return c})(l)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function M1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Gr("WebGLRenderer: "+n+" extension not supported."),r}}}function S1(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(h=>delete r[h]);function l(h){o(h.target)}function o(h){h.index!==null&&e.remove(h.index);for(let d in h.attributes)e.remove(h.attributes[d]);h.removeEventListener("dispose",l),delete r[h.id],s.unregister(h);let u=a.get(h);u&&(e.remove(u),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,d=h.attributes.position,p=0;if(d===void 0)return;let f=u!==null?u.array.length:d.array.length/3-1,_=new(d.count>=65535?Qs:Zs)(6*Math.ceil(f/3),1),g=_.array;if(u!==null){let v=u.array;p=u.version;for(let b=0,x=0;b<f;b+=3){let M=v[b+0],y=v[b+1],S=v[b+2];g[x++]=M,g[x++]=y,g[x++]=y,g[x++]=S,g[x++]=S,g[x++]=M}}else{p=d.version;for(let v=0,b=0;v<f;v+=3){let x=v+0,M=v+1,y=v+2;g[b++]=x,g[b++]=M,g[b++]=M,g[b++]=y,g[b++]=y,g[b++]=x}}_.version=p;let m=a.get(h);m&&e.remove(m),a.set(h,_)}return{get:function(h,u){return r[u.id]!==void 0||(u.addEventListener("dispose",l),r[u.id]=new WeakRef(u),s.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=a.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return a.get(h)},dispose:function(){for(let h in r){let u=r[h].deref();u!==void 0&&o(u)}}}}function E1(i,e,t){let n,r,a;this.setMode=function(s){n=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,l){i.drawElements(n,l,r,s*a),t.update(l,n,1)},this.renderInstances=function(s,l,o){o!==0&&(i.drawElementsInstanced(n,l,r,s*a,o),t.update(l,n,o))},this.renderMultiDraw=function(s,l,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,s,0,o);let c=0;for(let h=0;h<o;h++)c+=l[h];t.update(c,n,1)}}function T1(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:ke("WebGLInfo: Unknown draw mode:",n)}}}}function w1(i,e,t){let n=new WeakMap,r=new ht;return{update:function(a,s,l){let o=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(s);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,f=s.morphAttributes.color!==void 0,_=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),f===!0&&(v=3);let b=s.attributes.position.count*v,x=1;b>e.maxTextureSize&&(x=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*x*4*h),y=new Js(M,b,x,h);y.type=nr,y.needsUpdate=!0;let S=4*v;for(let P=0;P<h;P++){let D=_[P],R=g[P],z=m[P],O=b*x*4*P;for(let L=0;L<D.count;L++){let G=L*S;d===!0&&(r.fromBufferAttribute(D,L),M[O+G+0]=r.x,M[O+G+1]=r.y,M[O+G+2]=r.z,M[O+G+3]=0),p===!0&&(r.fromBufferAttribute(R,L),M[O+G+4]=r.x,M[O+G+5]=r.y,M[O+G+6]=r.z,M[O+G+7]=0),f===!0&&(r.fromBufferAttribute(z,L),M[O+G+8]=r.x,M[O+G+9]=r.y,M[O+G+10]=r.z,M[O+G+11]=z.itemSize===4?r.w:1)}}u={count:h,texture:y,size:new re(b,x)},n.set(s,u),s.addEventListener("dispose",function P(){y.dispose(),n.delete(s),s.removeEventListener("dispose",P)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let f=0;f<o.length;f++)d+=o[f];let p=s.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",o)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function A1(i,e,t,n,r){let a=new WeakMap;function s(l){let o=l.target;o.removeEventListener("dispose",s),n.releaseStatesOfObject(o),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(l){let o=r.render.frame,c=l.geometry,h=e.get(l,c);if(a.get(h)!==o&&(e.update(h),a.set(h,o)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==o&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,o))),l.isSkinnedMesh){let u=l.skeleton;a.get(u)!==o&&(u.update(),a.set(u,o))}return h},dispose:function(){a=new WeakMap}}}var R1={[Ru]:"LINEAR_TONE_MAPPING",[Cu]:"REINHARD_TONE_MAPPING",[Pu]:"CINEON_TONE_MAPPING",[Lu]:"ACES_FILMIC_TONE_MAPPING",[Iu]:"AGX_TONE_MAPPING",[Nu]:"NEUTRAL_TONE_MAPPING",[Du]:"CUSTOM_TONE_MAPPING"};function C1(i,e,t,n,r,a){let s=new Dn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new rt;h.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Be([0,2,0,0,2,0],2));let u=new _c({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new tt(h,u),p=new Kr(-1,1,1,-1,0,1),f,_=null,g=null,m=!1,v=null,b=[],x=!1;this.setSize=function(M,y){s.setSize(M,y),l!==null&&l.setSize(M,y),o!==null&&o.setSize(M,y);for(let S=0;S<b.length;S++){let P=b[S];P.setSize&&P.setSize(M,y)}},this.setEffects=function(M){b=M,x=b.length>0&&b[0].isRenderPass===!0;let y=s.width,S=s.height;b.length>0&&l===null&&(l=new Dn(y,S,{type:wi,depthBuffer:!1,stencilBuffer:!1}),o=new Dn(y,S,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let P=r===!0&&b.some(D=>D.needsDepthTexture===!0);P!==(s.depthTexture!==null)&&(P===!0&&c===null&&(c=new Zi(y,S),a===!0&&(c.format=Tr,c.type=$r)),s.dispose(),s.depthTexture=P?c:null,s.resolveDepthBuffer=P,s.storeMultisampledDepthBuffer=P);for(let D=0;D<b.length;D++){let R=b[D];R.setSize&&R.setSize(y,S),P&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,y){if(m||M.toneMapping===Ti&&b.length===0)return!1;if(v=y,y!==null){let S=y.width,P=y.height;s.width===S&&s.height===P||this.setSize(S,P)}return x===!1&&M.setRenderTarget(s),f=M.toneMapping,M.toneMapping=Ti,!0},this.hasRenderPass=function(){return x},this.end=function(M,y){M.toneMapping=f,m=!0;let S=s,P=l;for(let D=0;D<b.length;D++){let R=b[D];R.enabled!==!1&&(R.render(M,P,S,y),R.needsSwap!==!1&&(S=P,P=P===l?o:l))}if(_!==M.outputColorSpace||g!==M.toneMapping){_=M.outputColorSpace,g=M.toneMapping,u.defines={},Je.getTransfer(_)===ft&&(u.defines.SRGB_TRANSFER="");let D=R1[g];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,M.setRenderTarget(v),M.render(d,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h.dispose(),u.dispose()}}var jg=new Gt,Wg=new Zi(1,1),qg=new oo(1),Xg=new Js,Kg=new Jl,Yg=new so,Tg=[],wg=[],Ag=new Float32Array(16),Rg=new Float32Array(9),Cg=new Float32Array(4);function us(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Tg[r];if(a===void 0&&(a=new Float32Array(r),Tg[r]=a),e!==0){n.toArray(a,0);for(let s=1,l=0;s!==e;++s)l+=t,i[s].toArray(a,l)}return a}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qc(i,e){let t=wg[e];t===void 0&&(t=new Int32Array(e),wg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function P1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function N1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;Cg.set(n),i.uniformMatrix2fv(this.addr,!1,Cg),Vt(t,n)}}function O1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;Rg.set(n),i.uniformMatrix3fv(this.addr,!1,Rg),Vt(t,n)}}function F1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;Ag.set(n),i.uniformMatrix4fv(this.addr,!1,Ag),Vt(t,n)}}function U1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function B1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function k1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function z1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function G1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function H1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function j1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function Xc(i){return i.version===0&&(i.compareFunction=Sd,i.needsUpdate=!0),i}function W1(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_2D_SHADOW?Xc(Wg):jg,t.setTexture2D(e||a,r)}function q1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Kg,r)}function X1(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_CUBE_SHADOW?Xc(qg):Yg,t.setTextureCube(e||a,r)}function K1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Xg,r)}function Y1(i){switch(i){case 5126:return P1;case 35664:return L1;case 35665:return D1;case 35666:return I1;case 35674:return N1;case 35675:return O1;case 35676:return F1;case 5124:case 35670:return U1;case 35667:case 35671:return B1;case 35668:case 35672:return k1;case 35669:case 35673:return z1;case 5125:return G1;case 36294:return H1;case 36295:return V1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return K1}}function J1(i,e){i.uniform1fv(this.addr,e)}function $1(i,e){let t=us(e,this.size,2);i.uniform2fv(this.addr,t)}function Z1(i,e){let t=us(e,this.size,3);i.uniform3fv(this.addr,t)}function Q1(i,e){let t=us(e,this.size,4);i.uniform4fv(this.addr,t)}function eM(i,e){let t=us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tM(i,e){let t=us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function nM(i,e){let t=us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function iM(i,e){i.uniform1iv(this.addr,e)}function rM(i,e){i.uniform2iv(this.addr,e)}function aM(i,e){i.uniform3iv(this.addr,e)}function sM(i,e){i.uniform4iv(this.addr,e)}function oM(i,e){i.uniform1uiv(this.addr,e)}function lM(i,e){i.uniform2uiv(this.addr,e)}function cM(i,e){i.uniform3uiv(this.addr,e)}function hM(i,e){i.uniform4uiv(this.addr,e)}function uM(i,e,t){let n=this.cache,r=e.length,a=qc(t,r),s;Ht(n,a)||(i.uniform1iv(this.addr,a),Vt(n,a)),s=this.type===i.SAMPLER_2D_SHADOW?Xc(Wg):jg;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||s,a[l])}function dM(i,e,t){let n=this.cache,r=e.length,a=qc(t,r);Ht(n,a)||(i.uniform1iv(this.addr,a),Vt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Kg,a[s])}function pM(i,e,t){let n=this.cache,r=e.length,a=qc(t,r),s;Ht(n,a)||(i.uniform1iv(this.addr,a),Vt(n,a)),s=this.type===i.SAMPLER_CUBE_SHADOW?Xc(qg):Yg;for(let l=0;l!==r;++l)t.setTextureCube(e[l]||s,a[l])}function fM(i,e,t){let n=this.cache,r=e.length,a=qc(t,r);Ht(n,a)||(i.uniform1iv(this.addr,a),Vt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Xg,a[s])}function mM(i){switch(i){case 5126:return J1;case 35664:return $1;case 35665:return Z1;case 35666:return Q1;case 35674:return eM;case 35675:return tM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return rM;case 35668:case 35672:return aM;case 35669:case 35673:return sM;case 5125:return oM;case 36294:return lM;case 36295:return cM;case 36296:return hM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return dM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return fM}}var Gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y1(t.type)}},Hd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mM(t.type)}},Vd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let l=r[a];l.setValue(e,t[l.id],n)}}},kd=/(\w+)(\])?(\[|\.)?/g;function Pg(i,e){i.seq.push(e),i.map[e.id]=e}function gM(i,e,t){let n=i.name,r=n.length;for(kd.lastIndex=0;;){let a=kd.exec(n),s=kd.lastIndex,l=a[1],o=a[2]==="]",c=a[3];if(o&&(l|=0),c===void 0||c==="["&&s+2===r){Pg(t,c===void 0?new Gd(l,i,e):new Hd(l,i,e));break}{let h=t.map[l];h===void 0&&(h=new Vd(l),Pg(t,h)),t=h}}}var hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let l=e.getActiveUniform(t,s);gM(l,e.getUniformLocation(t,l.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let l=t[a],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Lg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _M=0;function vM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let l=s+1;n.push(`${l===e?">":" "} ${l}: ${t[s]}`)}return n.join(`
`)}var Dg=new Ge;function bM(i){Je._getMatrix(Dg,Je.workingColorSpace,i);let e=`mat3( ${Dg.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case xd:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ig(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vM(i.getShaderSource(e),s)}return r}function xM(i,e){let t=bM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yM={[Ru]:"Linear",[Cu]:"Reinhard",[Pu]:"Cineon",[Lu]:"ACESFilmic",[Iu]:"AgX",[Nu]:"Neutral",[Du]:"Custom"};function MM(i,e){let t=yM[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vc=new w;function SM(){return Je.getLuminanceCoefficients(Vc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Vc.x.toFixed(4)}, ${Vc.y.toFixed(4)}, ${Vc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function TM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,l=1;a.type===i.FLOAT_MAT2&&(l=2),a.type===i.FLOAT_MAT3&&(l=3),a.type===i.FLOAT_MAT4&&(l=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:l}}return t}function Io(i){return i!==""}function Ng(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Og(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var AM=/^[ \t]*#include +<([\w\d./]+)>/gm;function jd(i){return i.replace(AM,RM)}function RM(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jd(t)}var CM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fg(i){return i.replace(CM,PM)}function PM(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Ug(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var LM={[Ao]:"SHADOWMAP_TYPE_PCF",[ns]:"SHADOWMAP_TYPE_VSM"};function DM(i){return LM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IM={[rs]:"ENVMAP_MODE_REFRACTION"};function NM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":IM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var OM={[Xm]:"ENVMAP_BLENDING_MULTIPLY",[Km]:"ENVMAP_BLENDING_MIX",[Ym]:"ENVMAP_BLENDING_ADD"};function FM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":OM[i.combine]||"ENVMAP_BLENDING_NONE"}function UM(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,l=t.fragmentShader,o=DM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=NM(t),u=FM(t),d=EM(t),p=TM(a),f=r.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Io).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Io).join(`
`),g.length>0&&(g+=`
`)):(_=[Ug(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),g=[Ug(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ti?MM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,xM("linearToOutputTexel",t.outputColorSpace),SM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),s=jd(s),s=Ng(s,t),s=Og(s,t),l=jd(l),l=Ng(l,t),l=Og(l,t),s=Fg(s),l=Fg(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+s,b=m+g+l,x=Lg(r,r.VERTEX_SHADER,v),M=Lg(r,r.FRAGMENT_SHADER,b);function y(R){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(f)||"",O=r.getShaderInfoLog(x)||"",L=r.getShaderInfoLog(M)||"",G=z.trim(),q=O.trim(),X=L.trim(),U=!0,W=!0;if(r.getProgramParameter(f,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,f,x,M);else{let ae=Ig(r,x,"vertex"),he=Ig(r,M,"fragment");ke("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(f,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+ae+`
`+he)}else G!==""?De("WebGLProgram: Program Info Log:",G):q!==""&&X!==""||(W=!1);W&&(R.diagnostics={runnable:U,programLog:G,vertexShader:{log:q,prefix:_},fragmentShader:{log:X,prefix:g}})}r.deleteShader(x),r.deleteShader(M),S=new hs(r,f),P=wM(r,f)}let S,P;r.attachShader(f,x),r.attachShader(f,M),t.index0AttributeName!==void 0?r.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(f,0,"position"),r.linkProgram(f),this.getUniforms=function(){return S===void 0&&y(this),S},this.getAttributes=function(){return P===void 0&&y(this),P};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(f,37297)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_M++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=x,this.fragmentShader=M,this}var BM=0,Wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qd(e),t.set(e,n)),n}},qd=class{constructor(e){this.id=BM++,this.code=e,this.usedTimes=0}};function kM(i){return i===Zr||i===Bc||i===kc}function zM(i,e,t,n,r,a){let s=new Ua,l=new Wd,o=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return o.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,_,g,m,v,b){let x=m.fog,M=v.geometry,y=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?m.environment:null,S=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,P=e.get(f.envMap||y,S),D=d[f.type],R=n.precision;f.precision!==null&&(R=n.getMaxPrecision(f.precision),R!==f.precision&&De("WebGLProgram.getParameters:",f.precision,"not supported, using",R,"instead."));let z=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,O=z!==void 0?z.length:0,L,G,q,X,U=0;if(M.morphAttributes.position!==void 0&&(U=1),M.morphAttributes.normal!==void 0&&(U=2),M.morphAttributes.color!==void 0&&(U=3),D){let dt=Ri[D];L=dt.vertexShader,G=dt.fragmentShader}else{L=f.vertexShader,G=f.fragmentShader;let dt=l.getVertexShaderStage(f),Ot=l.getFragmentShaderStage(f);l.update(f,dt,Ot),q=dt.id,X=Ot.id}let W=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),he=v.isInstancedMesh===!0,me=v.isBatchedMesh===!0,Y=!!f.map,V=!!f.matcap,J=!!P,se=J&&P.isPMREMTexture===!0,pe=!!f.aoMap,ue=!!f.lightMap,fe=!!f.bumpMap&&f.wireframe===!1,Ee=!!f.normalMap,ve=!!f.displacementMap,ee=!!f.emissiveMap,de=!!f.metalnessMap,I=!!f.roughnessMap,$=f.anisotropy>0,T=f.clearcoat>0,E=f.diffuseRoughness>0,N=f.dispersion>0,j=f.retroreflectivity>0,B=f.iridescence>0,K=f.sheen>0,ie=f.transmission>0,F=$&&!!f.anisotropyMap,oe=T&&!!f.clearcoatMap,ge=T&&!!f.clearcoatNormalMap,ye=T&&!!f.clearcoatRoughnessMap,ce=E&&!!f.diffuseRoughnessMap,He=B&&!!f.iridescenceMap,Se=B&&!!f.iridescenceThicknessMap,we=K&&!!f.sheenColorMap,at=K&&!!f.sheenRoughnessMap,Ie=!!f.specularMap,be=!!f.specularColorMap,Oe=!!f.specularIntensityMap,We=ie&&!!f.transmissionMap,yt=ie&&!!f.thicknessMap,lt=!!f.gradientMap,bt=!!f.alphaMap,xt=f.alphaTest>0,Re=!!f.alphaHash,Ye=!!f.extensions,te=Ti;f.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(te=i.toneMapping));let xe=se?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,je={shaderID:D,shaderType:f.type,shaderName:f.name,vertexShader:L,fragmentShader:G,defines:f.defines,customVertexShaderID:q,customFragmentShaderID:X,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:R,batching:me,batchingColor:me&&v._colorsTexture!==null,instancing:he,instancingColor:he&&v.instanceColor!==null,instancingMorph:he&&v.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Y,matcap:V,envMap:J,envMapMode:J&&P.mapping,envMapPMREM:se,envMapMaxLod:se?xe.length-1:null,envMapSize:se?xe[0].width:null,aoMap:pe,lightMap:ue,bumpMap:fe,normalMap:Ee,displacementMap:ve,emissiveMap:ee,normalMapObjectSpace:Ee&&f.normalMapType===ig,normalMapTangentSpace:Ee&&f.normalMapType===bd,packedNormalMap:Ee&&f.normalMapType===bd&&kM(f.normalMap.format),metalnessMap:de,roughnessMap:I,anisotropy:$,anisotropyMap:F,clearcoat:T,clearcoatMap:oe,clearcoatNormalMap:ge,clearcoatRoughnessMap:ye,diffuseRoughness:E,diffuseRoughnessMap:ce,dispersion:N,retroreflection:j,iridescence:B,iridescenceMap:He,iridescenceThicknessMap:Se,sheen:K,sheenColorMap:we,sheenRoughnessMap:at,specularMap:Ie,specularColorMap:be,specularIntensityMap:Oe,transmission:ie,transmissionMap:We,thicknessMap:yt,gradientMap:lt,opaque:f.transparent===!1&&f.blending===Ro&&f.alphaToCoverage===!1,alphaMap:bt,alphaTest:xt,alphaHash:Re,combine:f.combine,mapUv:Y&&p(f.map.channel),aoMapUv:pe&&p(f.aoMap.channel),lightMapUv:ue&&p(f.lightMap.channel),bumpMapUv:fe&&p(f.bumpMap.channel),normalMapUv:Ee&&p(f.normalMap.channel),displacementMapUv:ve&&p(f.displacementMap.channel),emissiveMapUv:ee&&p(f.emissiveMap.channel),metalnessMapUv:de&&p(f.metalnessMap.channel),roughnessMapUv:I&&p(f.roughnessMap.channel),anisotropyMapUv:F&&p(f.anisotropyMap.channel),clearcoatMapUv:oe&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:He&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:at&&p(f.sheenRoughnessMap.channel),specularMapUv:Ie&&p(f.specularMap.channel),specularColorMapUv:be&&p(f.specularColorMap.channel),specularIntensityMapUv:Oe&&p(f.specularIntensityMap.channel),transmissionMapUv:We&&p(f.transmissionMap.channel),thicknessMapUv:yt&&p(f.thicknessMap.channel),alphaMapUv:bt&&p(f.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(Ee||$),vertexNormals:!!M.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!M.attributes.uv&&(Y||bt),fog:!!x,useFog:f.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||M.attributes.normal===void 0&&Ee===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:U,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:b.filter(dt=>dt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Y&&f.map.isVideoTexture===!0&&Je.getTransfer(f.map.colorSpace)===ft,decodeVideoTextureEmissive:ee&&f.emissiveMap.isVideoTexture===!0&&Je.getTransfer(f.emissiveMap.colorSpace)===ft,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Qt,flipSided:f.side===Zt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ye&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&f.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return je.vertexUv1s=o.has(1),je.vertexUv2s=o.has(2),je.vertexUv3s=o.has(3),o.clear(),je},getProgramCacheKey:function(f){let _=[];if(f.shaderID?_.push(f.shaderID):(_.push(f.customVertexShaderID),_.push(f.customFragmentShaderID)),f.defines!==void 0)for(let g in f.defines)_.push(g),_.push(f.defines[g]);return f.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(_,f),(function(g,m){s.disableAll(),m.instancing&&s.enable(0),m.instancingColor&&s.enable(1),m.instancingMorph&&s.enable(2),m.matcap&&s.enable(3),m.envMap&&s.enable(4),m.normalMapObjectSpace&&s.enable(5),m.normalMapTangentSpace&&s.enable(6),m.clearcoat&&s.enable(7),m.iridescence&&s.enable(8),m.alphaTest&&s.enable(9),m.vertexColors&&s.enable(10),m.vertexAlphas&&s.enable(11),m.vertexUv1s&&s.enable(12),m.vertexUv2s&&s.enable(13),m.vertexUv3s&&s.enable(14),m.vertexTangents&&s.enable(15),m.anisotropy&&s.enable(16),m.alphaHash&&s.enable(17),m.batching&&s.enable(18),m.dispersion&&s.enable(19),m.retroreflection&&s.enable(24),m.diffuseRoughness&&s.enable(25),m.batchingColor&&s.enable(20),m.gradientMap&&s.enable(21),m.packedNormalMap&&s.enable(22),m.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),m.numLightProbeGrids>0&&s.enable(22),m.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(_,f),_.push(i.outputColorSpace)),_.push(f.customProgramCacheKey),_.join()},getUniforms:function(f){let _=d[f.type],g;if(_){let m=Ri[_];g=bg.clone(m.uniforms)}else g=f.uniforms;return g},acquireProgram:function(f,_){let g=h.get(_);return g!==void 0?++g.usedTimes:(g=new UM(i,_,f,r),c.push(g),h.set(_,g)),g},releaseProgram:function(f){if(--f.usedTimes===0){let _=c.indexOf(f);c[_]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:c,dispose:function(){l.dispose()}}}function GM(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function HM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Bg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kg(){let i=[],e=0,t=[],n=[],r=[];function a(l){let o=0;return l.isInstancedMesh&&(o+=2),l.isSkinnedMesh&&(o+=1),o}function s(l,o,c,h,u,d){let p=i[e];return p===void 0?(p={id:l.id,object:l,geometry:o,material:c,materialVariant:a(l),groupOrder:h,renderOrder:l.renderOrder,z:u,group:d},i[e]=p):(p.id=l.id,p.object=l,p.geometry=o,p.material=c,p.materialVariant=a(l),p.groupOrder=h,p.renderOrder=l.renderOrder,p.z=u,p.group=d),e++,p}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(l,o,c,h,u,d,p){p.reversedDepth===!0&&(u=-u);let f=s(l,o,c,h,u,d);c.transmission>0?n.push(f):c.transparent===!0?r.push(f):t.push(f)},unshift:function(l,o,c,h,u,d){let p=s(l,o,c,h,u,d);c.transmission>0?n.unshift(p):c.transparent===!0?r.unshift(p):t.unshift(p)},finish:function(){for(let l=e,o=i.length;l<o;l++){let c=i[l];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(l,o){t.length>1&&t.sort(l||HM),n.length>1&&n.sort(o||Bg),r.length>1&&r.sort(o||Bg)}}}function VM(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new kg,i.set(e,[r])):t>=n.length?(r=new kg,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function jM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Le};break;case"SpotLight":t={position:new w,direction:new w,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new w,halfWidth:new w,halfHeight:new w}}return i[e.id]=t,t}}}function WM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var qM=0;function XM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function KM(i){let e=new jM,t=WM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);let r=new w,a=new Fe,s=new Fe;return{setup:function(l){let o=0,c=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let u=0,d=0,p=0,f=0,_=0,g=0,m=0,v=0,b=0,x=0,M=0,y=0,S=0,P=0;l.sort(XM);for(let R=0,z=l.length;R<z;R++){let O=l[R],L=O.color,G=O.intensity,q=O.distance,X=null;if(O.shadow&&O.shadow.map&&(X=O.shadow.map.texture.format===Zr?O.shadow.map.texture:O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)o+=L.r*G,c+=L.g*G,h+=L.b*G;else if(O.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(O.sh.coefficients[U],G);P++}else if(O.isSunLight){let U=e.get(O);if(U.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let W=O.shadow,ae=t.get(O);ae.shadowIntensity=W.intensity,ae.shadowBias=W.bias,ae.shadowNormalBias=W.normalBias,ae.shadowRadius=W.radius,ae.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[d]=ae,n.sunShadowMap[d]=X;let he=W.getViewportCount();for(let me=0;me<he;me++)n.sunShadowMatrix[p+me]=W.getMatrix(me),n.sunShadowCascade[p+me]=W._cascadeData[me];p+=he,d++}n.sun[u]=U,u++}else if(O.isDirectionalLight){let U=e.get(O);if(U.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let W=O.shadow,ae=t.get(O);ae.shadowIntensity=W.intensity,ae.shadowBias=W.bias,ae.shadowNormalBias=W.normalBias,ae.shadowRadius=W.radius,ae.shadowMapSize=W.mapSize,n.directionalShadow[f]=ae,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=O.shadow.matrix,b++}n.directional[f]=U,f++}else if(O.isSpotLight){let U=e.get(O);U.position.setFromMatrixPosition(O.matrixWorld),U.color.copy(L).multiplyScalar(G),U.distance=q,U.coneCos=Math.cos(O.angle),U.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),U.decay=O.decay,n.spot[g]=U;let W=O.shadow;if(O.map&&(n.spotLightMap[y]=O.map,y++,W.updateMatrices(O),O.castShadow&&S++),n.spotLightMatrix[g]=W.matrix,O.castShadow){let ae=t.get(O);ae.shadowIntensity=W.intensity,ae.shadowBias=W.bias,ae.shadowNormalBias=W.normalBias,ae.shadowRadius=W.radius,ae.shadowMapSize=W.mapSize,n.spotShadow[g]=ae,n.spotShadowMap[g]=X,M++}g++}else if(O.isRectAreaLight){let U=e.get(O);U.color.copy(L).multiplyScalar(G),U.halfWidth.set(.5*O.width,0,0),U.halfHeight.set(0,.5*O.height,0),n.rectArea[m]=U,m++}else if(O.isPointLight){let U=e.get(O);if(U.color.copy(O.color).multiplyScalar(O.intensity),U.distance=O.distance,U.decay=O.decay,O.castShadow){let W=O.shadow,ae=t.get(O);ae.shadowIntensity=W.intensity,ae.shadowBias=W.bias,ae.shadowNormalBias=W.normalBias,ae.shadowRadius=W.radius,ae.shadowMapSize=W.mapSize,ae.shadowCameraNear=W.camera.near,ae.shadowCameraFar=W.camera.far,n.pointShadow[_]=ae,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=O.shadow.matrix,x++}n.point[_]=U,_++}else if(O.isHemisphereLight){let U=e.get(O);U.skyColor.copy(O.color).multiplyScalar(G),U.groundColor.copy(O.groundColor).multiplyScalar(G),n.hemi[v]=U,v++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=o,n.ambient[1]=c,n.ambient[2]=h;let D=n.hash;D.sunLength===u&&D.directionalLength===f&&D.pointLength===_&&D.spotLength===g&&D.rectAreaLength===m&&D.hemiLength===v&&D.numSunShadows===d&&D.numDirectionalShadows===b&&D.numPointShadows===x&&D.numSpotShadows===M&&D.numSpotMaps===y&&D.numLightProbes===P||(n.sun.length=u,n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=v,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+y-S,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=P,D.sunLength=u,D.directionalLength=f,D.pointLength=_,D.spotLength=g,D.rectAreaLength=m,D.hemiLength=v,D.numSunShadows=d,D.numDirectionalShadows=b,D.numPointShadows=x,D.numSpotShadows=M,D.numSpotMaps=y,D.numLightProbes=P,n.version=qM++)},setupView:function(l,o){let c=0,h=0,u=0,d=0,p=0,f=0,_=o.matrixWorldInverse;for(let g=0,m=l.length;g<m;g++){let v=l[g];if(v.isSunLight){let b=n.sun[c];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(_),c++}else if(v.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),h++}else if(v.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),d++}else if(v.isRectAreaLight){let b=n.rectArea[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),s.identity(),a.copy(v.matrixWorld),a.premultiply(_),s.extractRotation(a),b.halfWidth.set(.5*v.width,0,0),b.halfHeight.set(0,.5*v.height,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),p++}else if(v.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),u++}else if(v.isHemisphereLight){let b=n.hemi[f];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(_),f++}}},state:n}}function zg(i){let e=new KM(i),t=[],n=[],r=[],a={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,n.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,l)=>s.priority-l.priority||s.id-l.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){n.push(s)}}}function YM(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new zg(i),e.set(t,[a])):n>=r.length?(a=new zg(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var JM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$M=`uniform sampler2D shadow_pass;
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
}`,ZM=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],QM=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],Gg=new Fe,Do=new w,zd=new w;function eS(i,e,t){let n=new Ji,r=new re,a=new re,s=new ht,l=new vc,o=new bc,c={},h=t.maxTextureSize,u={[Sr]:Zt,[Zt]:Sr,[Qt]:Qt},d=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:JM,fragmentShader:$M}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new rt;f.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new tt(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let m=this.type;function v(y,S){let P=e.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new Dn(r.x,r.y,{format:Zr,type:wi}):y.mapPass.width===y.map.width&&y.mapPass.height===y.map.height||y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(S,null,P,d,_,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(S,null,P,p,_,null)}function b(y,S,P,D){let R=null,z=P.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(z!==void 0)R=z;else if(R=P.isPointLight===!0?o:l,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let O=R.uuid,L=S.uuid,G=c[O];G===void 0&&(G={},c[O]=G);let q=G[L];q===void 0&&(q=R.clone(),G[L]=q,S.addEventListener("dispose",M)),R=q}return R.visible=S.visible,R.wireframe=S.wireframe,R.side=D===ns?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:u[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,P.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(i.properties.get(R).light=P),R}function x(y,S,P,D,R,z){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&z===ns)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,y.matrixWorld);let L=e.update(y),G=y.material;if(Array.isArray(G)){let q=L.groups;for(let X=0,U=q.length;X<U;X++){let W=q[X],ae=G[W.materialIndex];if(ae&&ae.visible){let he=b(y,ae,D,z);y.onBeforeShadow(i,y,S,P,L,he,W),i.renderBufferDirect(P,null,L,he,y,W),y.onAfterShadow(i,y,S,P,L,he,W)}}}else if(G.visible){let q=b(y,G,D,z);y.onBeforeShadow(i,y,S,P,L,q,null),i.renderBufferDirect(P,null,L,q,y,null),y.onAfterShadow(i,y,S,P,L,q,null)}}let O=y.children;for(let L=0,G=O.length;L<G;L++)x(O[L],S,P,D,R,z)}function M(y){y.target.removeEventListener("dispose",M);for(let S in c){let P=c[S],D=y.target.uuid;D in P&&(P[D].dispose(),delete P[D])}}this.render=function(y,S,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===wm&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ao);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Yr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=m!==this.type;L&&S.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(q=>q.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,q=y.length;G<q;G++){let X=y[G],U=X.shadow;if(U===void 0){De("WebGLShadowMap:",X,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let W=U.getFrameExtents();r.multiply(W),a.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/W.x),r.x=a.x*W.x,U.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/W.y),r.y=a.y*W.y,U.mapSize.y=a.y));let ae=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=ae,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ns){if(X.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Dn(r.x,r.y,{format:Zr,type:wi,minFilter:an,magFilter:an,generateMipmaps:!1}),U.map.texture.name=X.name+".shadowMap",U.map.depthTexture=new Zi(r.x,r.y,nr),U.map.depthTexture.name=X.name+".shadowMapDepth",U.map.depthTexture.format=ls,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ii,U.map.depthTexture.magFilter=ii}else X.isPointLight?(U.map=new No(r.x),U.map.depthTexture=new oo(r.x,Er)):(U.map=new Dn(r.x,r.y),U.map.depthTexture=new Zi(r.x,r.y,Er)),U.map.depthTexture.name=X.name+".shadowMap",U.map.depthTexture.format=ls,this.type===Ao?(U.map.depthTexture.compareFunction=ae?Md:yd,U.map.depthTexture.minFilter=an,U.map.depthTexture.magFilter=an):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ii,U.map.depthTexture.magFilter=ii);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget===!0||U.map.width===r.x&&U.map.height===r.y||U.map.setSize(r.x,r.y);let he=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();X.isPointLight!==!0&&U.updateMatrices(X,P);let me=4294967294&U.camera.layers.mask?U.camera.layers:P.layers;for(let Y=0;Y<he;Y++){let V=U.getCamera(Y);if(X.isPointLight){let J=U.camera,se=U.matrix,pe=X.distance||J.far;pe!==J.far&&(J.far=pe,J.updateProjectionMatrix()),Do.setFromMatrixPosition(X.matrixWorld),J.position.copy(Do),zd.copy(J.position),zd.add(ZM[Y]),J.up.copy(QM[Y]),J.lookAt(zd),J.updateMatrixWorld(),se.makeTranslation(-Do.x,-Do.y,-Do.z),Gg.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Gg,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(U.map),i.clear());let J=U.getViewport(Y);s.set(a.x*J.x,a.y*J.y,a.x*J.z,a.y*J.w),O.viewport(s)}n=U.getFrustum(Y),x(S,P,V,X,me,this.type)}U.isPointLightShadow!==!0&&this.type===ns&&v(U,P),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,R,z)}}function tS(i,e){let t=new function(){let I=!1,$=new ht,T=null,E=new ht(0,0,0,0);return{setMask:function(N){T===N||I||(i.colorMask(N,N,N,N),T=N)},setLocked:function(N){I=N},setClear:function(N,j,B,K,ie){ie===!0&&(N*=K,j*=K,B*=K),$.set(N,j,B,K),E.equals($)===!1&&(i.clearColor(N,j,B,K),E.copy($))},reset:function(){I=!1,T=null,E.set(-1,0,0,0)}}},n=new function(){let I=!1,$=!1,T=null,E=null,N=null;return{setReversed:function(j){if($!==j){let B=e.get("EXT_clip_control");j?B.clipControlEXT(B.LOWER_LEFT_EXT,B.ZERO_TO_ONE_EXT):B.clipControlEXT(B.LOWER_LEFT_EXT,B.NEGATIVE_ONE_TO_ONE_EXT),$=j;let K=N;N=null,this.setClear(K)}},getReversed:function(){return $},setTest:function(j){j?se(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(j){T===j||I||(i.depthMask(j),T=j)},setFunc:function(j){if($&&(j=dg[j]),E!==j){switch(j){case yu:i.depthFunc(i.NEVER);break;case Mu:i.depthFunc(i.ALWAYS);break;case Su:i.depthFunc(i.LESS);break;case Cc:i.depthFunc(i.LEQUAL);break;case Eu:i.depthFunc(i.EQUAL);break;case Tu:i.depthFunc(i.GEQUAL);break;case wu:i.depthFunc(i.GREATER);break;case Au:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}E=j}},setLocked:function(j){I=j},setClear:function(j){N!==j&&(N=j,$&&(j=1-j),i.clearDepth(j))},reset:function(){I=!1,T=null,E=null,N=null,$=!1}}},r=new function(){let I=!1,$=null,T=null,E=null,N=null,j=null,B=null,K=null,ie=null;return{setTest:function(F){I||(F?se(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(F){$===F||I||(i.stencilMask(F),$=F)},setFunc:function(F,oe,ge){T===F&&E===oe&&N===ge||(i.stencilFunc(F,oe,ge),T=F,E=oe,N=ge)},setOp:function(F,oe,ge){j===F&&B===oe&&K===ge||(i.stencilOp(F,oe,ge),j=F,B=oe,K=ge)},setLocked:function(F){I=F},setClear:function(F){ie!==F&&(i.clearStencil(F),ie=F)},reset:function(){I=!1,$=null,T=null,E=null,N=null,j=null,B=null,K=null,ie=null}}},a={},s=new WeakMap,l={},o={},c={},h=new WeakMap,u=[],d=null,p=!1,f=null,_=null,g=null,m=null,v=null,b=null,x=null,M=new Le(0,0,0),y=0,S=!1,P=null,D=null,R=null,z=null,O=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=q>=1):X.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=q>=2);let U=null,W={},ae=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),me=new ht().fromArray(ae),Y=new ht().fromArray(he);function V(I,$,T,E){let N=new Uint8Array(4),j=i.createTexture();i.bindTexture(I,j),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let B=0;B<T;B++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,E,0,i.RGBA,i.UNSIGNED_BYTE,N):i.texImage2D($+B,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,N);return j}let J={};function se(I){l[I]!==!0&&(i.enable(I),l[I]=!0)}function pe(I){l[I]!==!1&&(i.disable(I),l[I]=!1)}J[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),se(i.DEPTH_TEST),n.setFunc(Cc),ve(!1),ee(vu),se(i.CULL_FACE),Ee(Yr);let ue={[is]:i.FUNC_ADD,[Rm]:i.FUNC_SUBTRACT,[Cm]:i.FUNC_REVERSE_SUBTRACT};ue[Pm]=i.MIN,ue[Lm]=i.MAX;let fe={[Dm]:i.ZERO,[Im]:i.ONE,[Nm]:i.SRC_COLOR,[Fm]:i.SRC_ALPHA,[Hm]:i.SRC_ALPHA_SATURATE,[zm]:i.DST_COLOR,[Bm]:i.DST_ALPHA,[Om]:i.ONE_MINUS_SRC_COLOR,[Um]:i.ONE_MINUS_SRC_ALPHA,[Gm]:i.ONE_MINUS_DST_COLOR,[km]:i.ONE_MINUS_DST_ALPHA,[Vm]:i.CONSTANT_COLOR,[jm]:i.ONE_MINUS_CONSTANT_COLOR,[Wm]:i.CONSTANT_ALPHA,[qm]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(I,$,T,E,N,j,B,K,ie,F){if(I!==Yr){if(p===!1&&(se(i.BLEND),p=!0),I===Am)N=N||$,j=j||T,B=B||E,$===_&&N===v||(i.blendEquationSeparate(ue[$],ue[N]),_=$,v=N),T===g&&E===m&&j===b&&B===x||(i.blendFuncSeparate(fe[T],fe[E],fe[j],fe[B]),g=T,m=E,b=j,x=B),K.equals(M)!==!1&&ie===y||(i.blendColor(K.r,K.g,K.b,ie),M.copy(K),y=ie),f=I,S=!1;else if(I!==f||F!==S){if(_===is&&v===is||(i.blendEquation(i.FUNC_ADD),_=is,v=is),F)switch(I){case Ro:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.ONE,i.ONE);break;case bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",I)}else switch(I){case Ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bu:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",I)}g=null,m=null,b=null,x=null,M.set(0,0,0),y=0,f=I,S=F}}else p===!0&&(pe(i.BLEND),p=!1)}function ve(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function ee(I){I!==Em?(se(i.CULL_FACE),I!==D&&(I===vu?i.cullFace(i.BACK):I===Tm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),D=I}function de(I,$,T){I?(se(i.POLYGON_OFFSET_FILL),z===$&&O===T||(z=$,O=T,n.getReversed()&&($=-$,T=-T),i.polygonOffset($,T))):pe(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:se,disable:pe,bindFramebuffer:function(I,$){return c[I]!==$&&(i.bindFramebuffer(I,$),c[I]=$,I===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=$),I===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=$),!0)},drawBuffers:function(I,$){let T=u,E=!1;if(I){T=h.get($),T===void 0&&(T=[],h.set($,T));let N=I.textures;if(T.length!==N.length||T[0]!==i.COLOR_ATTACHMENT0){for(let j=0,B=N.length;j<B;j++)T[j]=i.COLOR_ATTACHMENT0+j;T.length=N.length,E=!0}}else T[0]!==i.BACK&&(T[0]=i.BACK,E=!0);E&&i.drawBuffers(T)},useProgram:function(I){return d!==I&&(i.useProgram(I),d=I,!0)},setBlending:Ee,setMaterial:function(I,$){I.side===Qt?pe(i.CULL_FACE):se(i.CULL_FACE);let T=I.side===Zt;$&&(T=!T),ve(T),I.blending===Ro&&I.transparent===!1?Ee(Yr):Ee(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),n.setFunc(I.depthFunc),n.setTest(I.depthTest),n.setMask(I.depthWrite),t.setMask(I.colorWrite);let E=I.stencilWrite;r.setTest(E),E&&(r.setMask(I.stencilWriteMask),r.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),r.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),de(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ve,setCullFace:ee,setLineWidth:function(I){I!==R&&(G&&i.lineWidth(I),R=I)},setPolygonOffset:de,setScissorTest:function(I){I?se(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)},activeTexture:function(I){I===void 0&&(I=i.TEXTURE0+L-1),U!==I&&(i.activeTexture(I),U=I)},bindTexture:function(I,$,T){T===void 0&&(T=U===null?i.TEXTURE0+L-1:U);let E=W[T];E===void 0&&(E={type:void 0,texture:void 0},W[T]=E),E.type===I&&E.texture===$||(U!==T&&(i.activeTexture(T),U=T),i.bindTexture(I,$||J[I]),E.type=I,E.texture=$)},unbindTexture:function(){let I=W[U];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(I){ke("WebGLState:",I)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(I){ke("WebGLState:",I)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(I){ke("WebGLState:",I)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(I){ke("WebGLState:",I)}},pixelStorei:function(I,$){o[I]!==$&&(i.pixelStorei(I,$),o[I]=$)},getParameter:function(I){return o[I]!==void 0?o[I]:i.getParameter(I)},updateUBOMapping:function(I,$){let T=s.get($);T===void 0&&(T=new WeakMap,s.set($,T));let E=T.get(I);E===void 0&&(E=i.getUniformBlockIndex($,I.name),i.uniformBlockBinding($,E,E),T.set(I,E))},uniformBlockBinding:function(I,$,T){let E=s.get($).get(I);a[E]!==T&&(i.bindBufferBase(i.UNIFORM_BUFFER,E,T),a[E]=T)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(I){ke("WebGLState:",I)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(I){ke("WebGLState:",I)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(I){ke("WebGLState:",I)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(I){ke("WebGLState:",I)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ke("WebGLState:",I)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ke("WebGLState:",I)}},scissor:function(I){me.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),me.copy(I))},viewport:function(I){Y.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Y.copy(I))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},o={},U=null,W={},c={},a={},h=new WeakMap,u=[],d=null,p=!1,f=null,_=null,g=null,m=null,v=null,b=null,x=null,M=new Le(0,0,0),y=0,S=!1,P=null,D=null,R=null,z=null,O=null,me.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function nS(i,e,t,n,r,a,s){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,_=new FinalizationRegistry(T=>f.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,E){return g?new OffscreenCanvas(T,E):Na("canvas")}function v(T,E,N){let j=1,B=$(T);if((B.width>N||B.height>N)&&(j=N/Math.max(B.width,B.height)),j<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let K=Math.floor(j*B.width),ie=Math.floor(j*B.height);d===void 0&&(d=m(K,ie));let F=E?m(K,ie):d;return F.width=K,F.height=ie,F.getContext("2d").drawImage(T,0,0,K,ie),De("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+K+"x"+ie+")."),F}return"data"in T&&De("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),T}return T}function b(T){return T.generateMipmaps}function x(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,E,N,j,B,K=!1){if(T!==null){if(i[T]!==void 0)return i[T];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ie;j&&(ie=e.get("EXT_texture_norm16"),ie||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=E;if(E===i.RED&&(N===i.FLOAT&&(F=i.R32F),N===i.HALF_FLOAT&&(F=i.R16F),N===i.UNSIGNED_BYTE&&(F=i.R8),N===i.UNSIGNED_SHORT&&ie&&(F=ie.R16_EXT),N===i.SHORT&&ie&&(F=ie.R16_SNORM_EXT)),E===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(F=i.R8UI),N===i.UNSIGNED_SHORT&&(F=i.R16UI),N===i.UNSIGNED_INT&&(F=i.R32UI),N===i.BYTE&&(F=i.R8I),N===i.SHORT&&(F=i.R16I),N===i.INT&&(F=i.R32I)),E===i.RG&&(N===i.FLOAT&&(F=i.RG32F),N===i.HALF_FLOAT&&(F=i.RG16F),N===i.UNSIGNED_BYTE&&(F=i.RG8),N===i.UNSIGNED_SHORT&&ie&&(F=ie.RG16_EXT),N===i.SHORT&&ie&&(F=ie.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(F=i.RG8UI),N===i.UNSIGNED_SHORT&&(F=i.RG16UI),N===i.UNSIGNED_INT&&(F=i.RG32UI),N===i.BYTE&&(F=i.RG8I),N===i.SHORT&&(F=i.RG16I),N===i.INT&&(F=i.RG32I)),E===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(F=i.RGB8UI),N===i.UNSIGNED_SHORT&&(F=i.RGB16UI),N===i.UNSIGNED_INT&&(F=i.RGB32UI),N===i.BYTE&&(F=i.RGB8I),N===i.SHORT&&(F=i.RGB16I),N===i.INT&&(F=i.RGB32I)),E===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),N===i.UNSIGNED_INT&&(F=i.RGBA32UI),N===i.BYTE&&(F=i.RGBA8I),N===i.SHORT&&(F=i.RGBA16I),N===i.INT&&(F=i.RGBA32I)),E===i.RGB&&(N===i.UNSIGNED_SHORT&&ie&&(F=ie.RGB16_EXT),N===i.SHORT&&ie&&(F=ie.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),E===i.RGBA){let oe=K?xd:Je.getTransfer(B);N===i.FLOAT&&(F=i.RGBA32F),N===i.HALF_FLOAT&&(F=i.RGBA16F),N===i.UNSIGNED_BYTE&&(F=oe===ft?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&ie&&(F=ie.RGBA16_EXT),N===i.SHORT&&ie&&(F=ie.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return F!==i.R16F&&F!==i.R32F&&F!==i.RG16F&&F!==i.RG32F&&F!==i.RGBA16F&&F!==i.RGBA32F||e.get("EXT_color_buffer_float"),F}function S(T,E){let N;return T?E===null||E===Er||E===$r?N=i.DEPTH24_STENCIL8:E===nr?N=i.DEPTH32F_STENCIL8:E===Po&&(N=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Er||E===$r?N=i.DEPTH_COMPONENT24:E===nr?N=i.DEPTH_COMPONENT32F:E===Po&&(N=i.DEPTH_COMPONENT16),N}function P(T,E){return b(T)===!0||T.isFramebufferTexture&&T.minFilter!==ii&&T.minFilter!==an?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function D(T){let E=new WeakRef(T);n.get(T).__ref=E,f.add(E),_.register(T,E,E)}function R(T){let E=n.get(T).__ref;E!==void 0&&(f.delete(E),_.unregister(E))}function z(T){L(T.target)}function O(T){G(T.target)}function L(T){T.removeEventListener("dispose",z),R(T),(function(E){let N=n.get(E);if(N.__webglInit===void 0)return;let j=E.source,B=p.get(j);if(B){let K=B[N.__cacheKey];K.usedTimes--,K.usedTimes===0&&q(E),Object.keys(B).length===0&&p.delete(j)}n.remove(E)})(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function G(T){T.removeEventListener("dispose",O),R(T),(function(E){let N=n.get(E);N.__depthDisposeCallback&&N.__depthDisposeCallback();let j=E.depthTexture;if(j&&j.renderTarget===E&&L(j),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(N.__webglFramebuffer[K]))for(let ie=0;ie<N.__webglFramebuffer[K].length;ie++)i.deleteFramebuffer(N.__webglFramebuffer[K][ie]);else i.deleteFramebuffer(N.__webglFramebuffer[K]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[K])}else{if(Array.isArray(N.__webglFramebuffer))for(let K=0;K<N.__webglFramebuffer.length;K++)i.deleteFramebuffer(N.__webglFramebuffer[K]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let K=0;K<N.__webglColorRenderbuffer.length;K++)N.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[K]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let B=E.textures;for(let K=0,ie=B.length;K<ie;K++){let F=n.get(B[K]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),s.memory.textures--),n.remove(B[K])}n.remove(E)})(T)}function q(T){let E=n.get(T);i.deleteTexture(E.__webglTexture);let N=T.source;delete p.get(N)[E.__cacheKey],s.memory.textures--}let X=0;function U(T,E){let N=n.get(T);if(T.isVideoTexture&&(function(j){let B=s.render.frame;h.get(j)!==B&&(h.set(j,B),j.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&N.__version!==T.version){let j=T.image;if(j===null)De("WebGLRenderer: Texture marked for update but no image data found.");else{if(j.complete!==!1)return void se(N,T,E);De("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+E)}function W(T,E){let N=n.get(T);T.version>0&&N.__version!==T.version?(function(j,B,K){if(B.image.length!==6)return;let ie=V(j,B),F=B.source;t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+K);let oe=n.get(F);if(F.version!==oe.__version||ie===!0){t.activeTexture(i.TEXTURE0+K);let ge=Je.getPrimaries(Je.workingColorSpace),ye=B.colorSpace===Qr?null:Je.getPrimaries(B.colorSpace),ce=B.colorSpace===Qr||ge===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let He=B.isCompressedTexture||B.image[0].isCompressedTexture,Se=B.image[0]&&B.image[0].isDataTexture,we=[];for(let Re=0;Re<6;Re++)we[Re]=He||Se?Se?B.image[Re].image:B.image[Re]:v(B.image[Re],!0,r.maxCubemapSize),we[Re]=I(B,we[Re]);let at=we[0],Ie=a.convert(B.format,B.colorSpace),be=a.convert(B.type),Oe=y(B.internalFormat,Ie,be,B.normalized,B.colorSpace),We=B.isVideoTexture!==!0,yt=oe.__version===void 0||ie===!0,lt=F.dataReady,bt,xt=P(B,at);if(Y(i.TEXTURE_CUBE_MAP,B),B.isDepthTexture){if(Oe=S(B.format===Tr,B.type),yt)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Oe,at.width,at.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Oe,at.width,at.height,0,Ie,be,null)}else if(He){We&&yt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Oe,at.width,at.height);for(let Re=0;Re<6;Re++){bt=we[Re].mipmaps;for(let Ye=0;Ye<bt.length;Ye++){let te=bt[Ye];B.format!==ir?Ie!==null?We?lt&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye,0,0,te.width,te.height,Ie,te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye,Oe,te.width,te.height,0,te.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye,0,0,te.width,te.height,Ie,be,te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye,Oe,te.width,te.height,0,Ie,be,te.data)}}}else{if(bt=B.mipmaps,We&&yt){bt.length>0&&xt++;let Re=$(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Oe,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Se){We?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,we[Re].width,we[Re].height,Ie,be,we[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Oe,we[Re].width,we[Re].height,0,Ie,be,we[Re].data);for(let Ye=0;Ye<bt.length;Ye++){let te=bt[Ye].image[Re].image;We?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye+1,0,0,te.width,te.height,Ie,be,te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye+1,Oe,te.width,te.height,0,Ie,be,te.data)}}else{We?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Ie,be,we[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Oe,Ie,be,we[Re]);for(let Ye=0;Ye<bt.length;Ye++){let te=bt[Ye];We?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye+1,0,0,Ie,be,te.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye+1,Oe,Ie,be,te.image[Re])}}}b(B)&&B.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),oe.__version=F.version,B.onUpdate&&B.onUpdate(B)}j.__version=B.version})(N,T,E):t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+E)}let ae={[as]:i.REPEAT,[ss]:i.CLAMP_TO_EDGE,[Dc]:i.MIRRORED_REPEAT},he={[ii]:i.NEAREST,[Ic]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[os]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},me={[rg]:i.NEVER,[Sd]:i.ALWAYS,[ag]:i.LESS,[yd]:i.LEQUAL,[sg]:i.EQUAL,[Md]:i.GEQUAL,[og]:i.GREATER,[lg]:i.NOTEQUAL};function Y(T,E){if(E.type!==nr||e.has("OES_texture_float_linear")!==!1||E.magFilter!==an&&E.magFilter!==os&&E.magFilter!==Jr&&E.magFilter!==ri&&E.minFilter!==an&&E.minFilter!==os&&E.minFilter!==Jr&&E.minFilter!==ri||De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ae[E.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ae[E.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,ae[E.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,he[E.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,he[E.minFilter]),E.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,me[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ii||E.minFilter!==Jr&&E.minFilter!==ri||E.type===nr&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function V(T,E){let N=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",z),D(E));let j=E.source,B=p.get(j);B===void 0&&(B={},p.set(j,B));let K=(function(ie){let F=[];return F.push(ie.wrapS),F.push(ie.wrapT),F.push(ie.wrapR||0),F.push(ie.magFilter),F.push(ie.minFilter),F.push(ie.anisotropy),F.push(ie.internalFormat),F.push(ie.format),F.push(ie.type),F.push(ie.generateMipmaps),F.push(ie.mipmapsAutoUpdate),F.push(ie.premultiplyAlpha),F.push(ie.flipY),F.push(ie.unpackAlignment),F.push(ie.colorSpace),F.join()})(E);if(K!==T.__cacheKey){B[K]===void 0&&(B[K]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,N=!0),B[K].usedTimes++;let ie=B[T.__cacheKey];ie!==void 0&&(B[T.__cacheKey].usedTimes--,ie.usedTimes===0&&q(E)),T.__cacheKey=K,T.__webglTexture=B[K].texture}return N}function J(T,E,N){return Math.floor(Math.floor(T/N)/E)}function se(T,E,N){let j=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=i.TEXTURE_3D);let B=V(T,E),K=E.source;t.bindTexture(j,T.__webglTexture,i.TEXTURE0+N);let ie=n.get(K);if(K.version!==ie.__version||B===!0){if(t.activeTexture(i.TEXTURE0+N),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let be=Je.getPrimaries(Je.workingColorSpace),Oe=E.colorSpace===Qr?null:Je.getPrimaries(E.colorSpace),We=E.colorSpace===Qr||be===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let F=v(E.image,!1,r.maxTextureSize);F=I(E,F);let oe=a.convert(E.format,E.colorSpace),ge=a.convert(E.type),ye,ce=y(E.internalFormat,oe,ge,E.normalized,E.colorSpace,E.isVideoTexture);Y(j,E);let He=E.mipmaps,Se=E.isVideoTexture!==!0,we=ie.__version===void 0||B===!0,at=K.dataReady,Ie=P(E,F);if(E.isDepthTexture)ce=S(E.format===Tr,E.type),we&&(Se?t.texStorage2D(i.TEXTURE_2D,1,ce,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,ce,F.width,F.height,0,oe,ge,null));else if(E.isDataTexture)if(He.length>0){Se&&we&&t.texStorage2D(i.TEXTURE_2D,Ie,ce,He[0].width,He[0].height);for(let be=0,Oe=He.length;be<Oe;be++)ye=He[be],Se?at&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ye.width,ye.height,oe,ge,ye.data):t.texImage2D(i.TEXTURE_2D,be,ce,ye.width,ye.height,0,oe,ge,ye.data);E.generateMipmaps=!1}else Se?(we&&t.texStorage2D(i.TEXTURE_2D,Ie,ce,F.width,F.height),at&&(function(be,Oe,We,yt){let lt=be.updateRanges;if(lt.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe.width,Oe.height,We,yt,Oe.data);else{lt.sort((te,xe)=>te.start-xe.start);let bt=0;for(let te=1;te<lt.length;te++){let xe=lt[bt],je=lt[te],dt=xe.start+xe.count,Ot=J(je.start,Oe.width,4),Ft=J(xe.start,Oe.width,4);je.start<=dt+1&&Ot===Ft&&J(je.start+je.count-1,Oe.width,4)===Ot?xe.count=Math.max(xe.count,je.start+je.count-xe.start):(++bt,lt[bt]=je)}lt.length=bt+1;let xt=t.getParameter(i.UNPACK_ROW_LENGTH),Re=t.getParameter(i.UNPACK_SKIP_PIXELS),Ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,Oe.width);for(let te=0,xe=lt.length;te<xe;te++){let je=lt[te],dt=Math.floor(je.start/4),Ot=Math.ceil(je.count/4),Ft=dt%Oe.width,k=Math.floor(dt/Oe.width),Bn=Ot;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),t.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,Ft,k,Bn,1,We,yt,Oe.data)}be.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,xt),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye)}})(E,F,oe,ge)):t.texImage2D(i.TEXTURE_2D,0,ce,F.width,F.height,0,oe,ge,F.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ce,He[0].width,He[0].height,F.depth);for(let be=0,Oe=He.length;be<Oe;be++)if(ye=He[be],E.format!==ir)if(oe!==null)if(Se){if(at)if(E.layerUpdates.size>0){let We=Id(ye.width,ye.height,E.format,E.type);for(let yt of E.layerUpdates){let lt=ye.data.subarray(yt*We/ye.data.BYTES_PER_ELEMENT,(yt+1)*We/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,yt,ye.width,ye.height,1,oe,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ye.width,ye.height,F.depth,oe,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,ce,ye.width,ye.height,F.depth,0,ye.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?at&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ye.width,ye.height,F.depth,oe,ge,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,ce,ye.width,ye.height,F.depth,0,oe,ge,ye.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Se&&we&&t.texStorage2D(i.TEXTURE_2D,Ie,ce,He[0].width,He[0].height);for(let be=0,Oe=He.length;be<Oe;be++)ye=He[be],E.format!==ir?oe!==null?Se?at&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,ye.width,ye.height,oe,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,be,ce,ye.width,ye.height,0,ye.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?at&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ye.width,ye.height,oe,ge,ye.data):t.texImage2D(i.TEXTURE_2D,be,ce,ye.width,ye.height,0,oe,ge,ye.data)}else if(E.isDataArrayTexture)if(Se){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ce,F.width,F.height,F.depth),at)if(E.layerUpdates.size>0){let be=Id(F.width,F.height,E.format,E.type);for(let Oe of E.layerUpdates){let We=F.data.subarray(Oe*be/F.data.BYTES_PER_ELEMENT,(Oe+1)*be/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,F.width,F.height,1,oe,ge,We)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,oe,ge,F.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,F.width,F.height,F.depth,0,oe,ge,F.data);else if(E.isData3DTexture)Se?(we&&t.texStorage3D(i.TEXTURE_3D,Ie,ce,F.width,F.height,F.depth),at&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,oe,ge,F.data)):t.texImage3D(i.TEXTURE_3D,0,ce,F.width,F.height,F.depth,0,oe,ge,F.data);else if(E.isFramebufferTexture){if(we)if(Se)t.texStorage2D(i.TEXTURE_2D,Ie,ce,F.width,F.height);else{let be=F.width,Oe=F.height;for(let We=0;We<Ie;We++)t.texImage2D(i.TEXTURE_2D,We,ce,be,Oe,0,oe,ge,null),be>>=1,Oe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let be=i.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),F.parentNode!==be)return be.appendChild(F),u.add(E),be.onpaint=Oe=>{let We=Oe.changedElements;for(let yt of u)We.includes(yt.image)&&(yt.needsUpdate=!0)},void be.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,F);else{let We=i.RGBA,yt=i.RGBA,lt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,We,yt,lt,F)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(He.length>0){if(Se&&we){let be=$(He[0]);t.texStorage2D(i.TEXTURE_2D,Ie,ce,be.width,be.height)}for(let be=0,Oe=He.length;be<Oe;be++)ye=He[be],Se?at&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,oe,ge,ye):t.texImage2D(i.TEXTURE_2D,be,ce,oe,ge,ye);E.generateMipmaps=!1}else if(Se){if(we){let be=$(F);t.texStorage2D(i.TEXTURE_2D,Ie,ce,be.width,be.height)}at&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,ge,F)}else t.texImage2D(i.TEXTURE_2D,0,ce,oe,ge,F);b(E)&&E.mipmapsAutoUpdate===!0&&x(j),ie.__version=K.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function pe(T,E,N,j,B,K){let ie=a.convert(N.format,N.colorSpace),F=a.convert(N.type),oe=y(N.internalFormat,ie,F,N.normalized,N.colorSpace),ge=n.get(E),ye=n.get(N);if(ye.__renderTarget=E,!ge.__hasExternalTextures){let ce=Math.max(1,E.width>>K),He=Math.max(1,E.height>>K);B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?t.texImage3D(B,K,oe,ce,He,E.depth,0,ie,F,null):t.texImage2D(B,K,oe,ce,He,0,ie,F,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),de(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,B,ye.__webglTexture,0,ee(E)):(B===i.TEXTURE_2D||B>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,B,ye.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(T,E,N){if(i.bindRenderbuffer(i.RENDERBUFFER,T),E.depthBuffer){let j=E.depthTexture,B=j&&j.isDepthTexture?j.type:null,K=S(E.stencilBuffer,B),ie=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(E),K,E.width,E.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,T)}else{let j=E.textures;for(let B=0;B<j.length;B++){let K=j[B],ie=a.convert(K.format,K.colorSpace),F=a.convert(K.type),oe=y(K.internalFormat,ie,F,K.normalized,K.colorSpace);de(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(E),oe,E.width,E.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(E),oe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,oe,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(T,E,N){let j=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=n.get(E.depthTexture);B.__renderTarget=E;let K=j?E.depthTexture.image[0]:E.depthTexture.image;B.__webglTexture&&K.width===E.width&&K.height===E.height||(K.width=E.width,K.height=E.height,E.depthTexture.needsUpdate=!0),j?W(E.depthTexture,0):U(E.depthTexture,0);let ie=B.__webglTexture,F=ee(E),oe=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,ge=E.depthTexture.format===Tr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ls)de(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,oe,ie,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ge,oe,ie,0);else{if(E.depthTexture.format!==Tr)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");de(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,oe,ie,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ge,oe,ie,0)}}function Ee(T){let E=n.get(T),N=T.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==T.depthTexture){let j=T.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){let B=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",B)};j.addEventListener("dispose",B),E.__depthDisposeCallback=B}E.__boundDepthTexture=j}if(T.depthTexture&&!E.__autoAllocateDepthBuffer)if(N)for(let j=0;j<6;j++)fe(E.__webglFramebuffer[j],T,j);else T.texture.mipmaps.length>0?fe(E.__webglFramebuffer[0],T,0):fe(E.__webglFramebuffer,T,0);else if(N){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=i.createRenderbuffer(),ue(E.__webglDepthbuffer[j],T,!1);else{let B=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,K)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ue(E.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,B)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let ve=[];function ee(T){return Math.min(r.maxSamples,T.samples)}function de(T){let E=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function I(T,E){let N=T.colorSpace,j=T.format,B=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||N!==Tn&&N!==Qr&&(Je.getTransfer(N)===ft?j===ir&&B===ai||De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",N)),E}function $(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=X;return T>=r.maxTextures&&De("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,T},this.resetTextureUnits=function(){X=0},this.getTextureUnits=function(){return X},this.setTextureUnits=function(T){X=T},this.setTexture2D=U,this.setTexture2DArray=function(T,E){let N=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version?se(N,T,E):(T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+E))},this.setTexture3D=function(T,E){let N=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version?se(N,T,E):t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=W,this.rebindTextures=function(T,E,N){let j=n.get(T);E!==void 0&&pe(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ee(T)},this.setupRenderTarget=function(T){let E=T.texture,N=n.get(T),j=n.get(E);T.addEventListener("dispose",O),D(T);let B=T.textures,K=T.isWebGLCubeRenderTarget===!0,ie=B.length>1;if(ie||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=E.version,s.memory.textures++),K){N.__webglFramebuffer=[];for(let F=0;F<6;F++)if(E.mipmaps.length>0){N.__webglFramebuffer[F]=[];for(let oe=0;oe<E.mipmaps.length;oe++)N.__webglFramebuffer[F][oe]=i.createFramebuffer()}else N.__webglFramebuffer[F]=i.createFramebuffer()}else{if(E.mipmaps.length>0){N.__webglFramebuffer=[];for(let F=0;F<E.mipmaps.length;F++)N.__webglFramebuffer[F]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(ie)for(let F=0,oe=B.length;F<oe;F++){let ge=n.get(B[F]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),s.memory.textures++)}if(T.samples>0&&de(T)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let F=0;F<B.length;F++){let oe=B[F];N.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[F]);let ge=a.convert(oe.format,oe.colorSpace),ye=a.convert(oe.type),ce=y(oe.internalFormat,ge,ye,oe.normalized,oe.colorSpace,T.isXRRenderTarget===!0),He=ee(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,ce,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,N.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(N.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Y(i.TEXTURE_CUBE_MAP,E);for(let F=0;F<6;F++)if(E.mipmaps.length>0)for(let oe=0;oe<E.mipmaps.length;oe++)pe(N.__webglFramebuffer[F][oe],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,oe);else pe(N.__webglFramebuffer[F],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);b(E)?x(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let F=0,oe=B.length;F<oe;F++){let ge=B[F],ye=n.get(ge),ce=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ce=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ye.__webglTexture),Y(ce,ge),pe(N.__webglFramebuffer,T,ge,i.COLOR_ATTACHMENT0+F,ce,0),b(ge)&&x(ce)}t.unbindTexture()}else{let F=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(F=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,j.__webglTexture),Y(F,E),E.mipmaps.length>0)for(let oe=0;oe<E.mipmaps.length;oe++)pe(N.__webglFramebuffer[oe],T,E,i.COLOR_ATTACHMENT0,F,oe);else pe(N.__webglFramebuffer,T,E,i.COLOR_ATTACHMENT0,F,0);b(E)?x(F):E.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Ee(T)},this.updateRenderTargetMipmap=function(T){let E=T.textures;for(let N=0,j=E.length;N<j;N++){let B=E[N];if(b(B)&&B.mipmapsAutoUpdate===!0){let K=M(T),ie=n.get(B).__webglTexture;t.bindTexture(K,ie),x(K),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(de(T)===!1){let E=T.textures,N=T.width,j=T.height,B=i.COLOR_BUFFER_BIT,K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(T),F=E.length>1;if(F)for(let oe=0;oe<E.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let oe=0;oe<E.length;oe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(B|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(B|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[oe]);let ge=n.get(E[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,N,j,0,0,N,j,B,i.NEAREST),o===!0&&(ve.length=0,ve.push(i.COLOR_ATTACHMENT0+oe),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ve.push(K),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let oe=0;oe<E.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ie.__webglColorRenderbuffer[oe]);let ge=n.get(E[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&o){let E=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=de,this.dispose=function(){for(let T of f){let E=T.deref();E!==void 0&&(E.isRenderTarget===!0?G(E):L(E))}f.clear(),u.clear()}}function iS(i,e){return{convert:function(t,n=Qr){let r,a=Je.getTransfer(n);if(t===ai)return i.UNSIGNED_BYTE;if(t===Fu)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Uu)return i.UNSIGNED_SHORT_5_5_5_1;if(t===Zm)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Qm)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Jm)return i.BYTE;if(t===$m)return i.SHORT;if(t===Po)return i.UNSIGNED_SHORT;if(t===Ou)return i.INT;if(t===Er)return i.UNSIGNED_INT;if(t===nr)return i.FLOAT;if(t===wi)return i.HALF_FLOAT;if(t===eg)return i.ALPHA;if(t===tg)return i.RGB;if(t===ir)return i.RGBA;if(t===ls)return i.DEPTH_COMPONENT;if(t===Tr)return i.DEPTH_STENCIL;if(t===ng)return i.RED;if(t===Bu)return i.RED_INTEGER;if(t===Zr)return i.RG;if(t===ku)return i.RG_INTEGER;if(t===zu)return i.RGBA_INTEGER;if(t===Nc||t===Oc||t===Fc||t===Uc)if(a===ft){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Nc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Nc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Fc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Uc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Gu||t===Hu||t===Vu||t===ju){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Gu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Hu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Vu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===ju)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Wu||t===qu||t===Xu||t===Ku||t===Yu||t===Bc||t===Ju){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Wu||t===qu)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Xu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===Ku)return r.COMPRESSED_R11_EAC;if(t===Yu)return r.COMPRESSED_SIGNED_R11_EAC;if(t===Bc)return r.COMPRESSED_RG11_EAC;if(t===Ju)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===$u||t===Zu||t===Qu||t===ed||t===td||t===nd||t===id||t===rd||t===ad||t===sd||t===od||t===ld||t===cd||t===hd){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===$u)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Zu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Qu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===ed)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===td)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===nd)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===id)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===rd)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===ad)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===sd)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===od)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ld)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===cd)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===hd)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===ud||t===dd||t===pd){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===ud)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===dd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===pd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===fd||t===md||t===kc||t===gd){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===fd)return r.COMPRESSED_RED_RGTC1_EXT;if(t===md)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===gd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===$r?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var rS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aS=`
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

}`,Xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lo(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:rS,fragmentShader:aS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Ka(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kd=class extends ei{constructor(e,t){super();let n=this,r=null,a=1,s=null,l="local-floor",o=1,c=null,h=null,u=null,d=null,p=null,f=null,_=typeof XRWebGLBinding<"u",g=new Xd,m={},v=t.getContextAttributes(),b=null,x=null,M=[],y=[],S=new re,P=null,D=null,R=new Ut;R.viewport=new ht;let z=new Ut;z.viewport=new ht;let O=[R,z],L=new Ac,G=null,q=null;function X(Y){let V=y.indexOf(Y.inputSource);if(V===-1)return;let J=M[V];J!==void 0&&(J.update(Y.inputSource,Y.frame,c||s),J.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",W);for(let Y=0;Y<M.length;Y++){let V=y[Y];V!==null&&(y[Y]=null,M[Y].disconnect(V))}G=null,q=null,g.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(S.width,S.height,!1),D!==null){let Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}function W(Y){for(let V=0;V<Y.removed.length;V++){let J=Y.removed[V],se=y.indexOf(J);se>=0&&(y[se]=null,M[se].disconnect(J))}for(let V=0;V<Y.added.length;V++){let J=Y.added[V],se=y.indexOf(J);if(se===-1){for(let ue=0;ue<M.length;ue++){if(ue>=y.length){y.push(J),se=ue;break}if(y[ue]===null){y[ue]=J,se=ue;break}}if(se===-1)break}let pe=M[se];pe&&pe.connect(J)}}function ae(Y,V){V===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(V.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let V=M[Y];return V===void 0&&(V=new Ba,M[Y]=V),V.getTargetRaySpace()},this.getControllerGrip=function(Y){let V=M[Y];return V===void 0&&(V=new Ba,M[Y]=V),V.getGripSpace()},this.getHand=function(Y){let V=M[Y];return V===void 0&&(V=new Ba,M[Y]=V),V.getHandSpace()},this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",U),r.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,J=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=v.stencil?Tr:ls,J=v.stencil?$r:Er);let pe={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Dn(d.textureWidth,d.textureHeight,{format:ir,type:ai,depthTexture:new Zi(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let V={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,V),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Dn(p.framebufferWidth,p.framebufferHeight,{format:ir,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),c=null,s=await r.requestReferenceSpace(l),me.setContext(r),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(Y){if(r===null)return;let V=Y.near,J=Y.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(J=g.depthFar)),L.near=z.near=R.near=V,L.far=z.far=R.far=J,G===L.near&&q===L.far||(r.updateRenderState({depthNear:L.near,depthFar:L.far}),G=L.near,q=L.far),L.layers.mask=6|Y.layers.mask,R.layers.mask=-5&L.layers.mask,z.layers.mask=-3&L.layers.mask;let se=Y.parent,pe=L.cameras;ae(L,se);for(let ue=0;ue<pe.length;ue++)ae(pe[ue],se);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),(function(ue,fe,Ee){Ee===null?ue.matrix.copy(fe.matrixWorld):(ue.matrix.copy(Ee.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(fe.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(fe.projectionMatrix),ue.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=2*Hr*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)})(Y,L,se)},this.getCamera=function(){return L},this.getFoveation=function(){if(d!==null||p!==null)return o},this.setFoveation=function(Y){o=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return m[Y]};let he=null,me=new Hg;me.setAnimationLoop(function(Y,V){if(h=V.getViewerPose(c||s),f=V,h!==null){let J=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let se=!1;J.length!==L.cameras.length&&(L.cameras.length=0,se=!0);for(let ue=0;ue<J.length;ue++){let fe=J[ue],Ee=null;if(p!==null)Ee=p.getViewport(fe);else{let ee=u.getViewSubImage(d,fe);Ee=ee.viewport,ue===0&&(e.setRenderTargetTextures(x,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(x))}let ve=O[ue];ve===void 0&&(ve=new Ut,ve.layers.enable(ue),ve.viewport=new ht,O[ue]=ve),ve.matrix.fromArray(fe.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(fe.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),ue===0&&(L.matrix.copy(ve.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),se===!0&&L.cameras.push(ve)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let ue=u.getDepthInformation(J[0]);ue&&ue.isValid&&ue.texture&&g.init(ue,r.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let ue=0;ue<J.length;ue++){let fe=J[ue].camera;if(fe){let Ee=m[fe];Ee||(Ee=new lo,m[fe]=Ee);let ve=u.getCameraImage(fe);Ee.sourceTexture=ve}}}}for(let J=0;J<M.length;J++){let se=y[J],pe=M[J];se!==null&&pe!==void 0&&pe.update(se,V,c||s)}he&&he(Y,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),f=null}),this.setAnimationLoop=function(Y){he=Y},this.dispose=function(){}}},sS=new Fe,Jg=new Ge;function oS(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Zt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Zt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),l=s.envMap,o=s.envMapRotation;l&&(r.envMap.value=l,r.envMapRotation.value.setFromMatrix4(sS.makeRotationFromEuler(o)).transpose(),l.isCubeTexture&&l.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(Jg),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Ld(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,l,o){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?n(r,a):a.isMeshLambertMaterial?(n(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(n(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(n(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Zt&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,o)):a.isMeshMatcapMaterial?(n(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,l):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function lS(i,e,t,n){let r={},a={};function s(u,d,p,f){if((function(_,g,m,v){let b=_.value,x=g+"_"+m;if(Array.isArray(b)){v[x]===void 0&&(v[x]=[]);let M=v[x],y=!1;for(let S=0;S<b.length;S++)o(b[S],M,S)===!0&&(y=!0);return y}return o(b,v,x)})(u,d,p,f)===!0){let _=u.__offset,g=u.value;if(Array.isArray(g)){let m=0;for(let v=0;v<g.length;v++){let b=g[v],x=c(b,!0);l(b,u.__data,m),m+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else l(g,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,u.__data)}}function l(u,d,p){typeof u=="number"||typeof u=="boolean"?d[p]=u:u.isMatrix3?(d[p]=u.elements[0],d[p+1]=u.elements[1],d[p+2]=u.elements[2],d[p+3]=0,d[p+4]=u.elements[3],d[p+5]=u.elements[4],d[p+6]=u.elements[5],d[p+7]=0,d[p+8]=u.elements[6],d[p+9]=u.elements[7],d[p+10]=u.elements[8],d[p+11]=0):ArrayBuffer.isView(u)?d.set(u.subarray(0,d.length-p),p):u.toArray(d,p)}function o(u,d,p){if(d[p]===void 0)return typeof u=="number"||typeof u=="boolean"?d[p]=u:ArrayBuffer.isView(u)?d[p]=u.slice():d[p]=u.clone(),!0;{let f=d[p];if(typeof u=="number"||typeof u=="boolean"){if(f!==u)return d[p]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(f.equals(u)===!1)return f.copy(u),!0}}return!1}function c(u,d){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=16,p.storage=48):u.isMatrix4?(p.boundary=16,p.storage=64):u.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(p.boundary=16,p.storage=u.byteLength):De("WebGLRenderer: Unsupported uniform value type.",u),d===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function h(u){let d=u.target;d.removeEventListener("dispose",h),i.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p,r[u.id])},update:function(u,d){let p=r[u.id];p===void 0&&((function(g){let m=g.uniforms,v=0,b=16;for(let M=0,y=m.length;M<y;M++){let S=Array.isArray(m[M])?m[M]:[m[M]];for(let P=0,D=S.length;P<D;P++){let R=S[P],z=Array.isArray(R.value)?R.value:[R.value],O=Array.isArray(m[M])||Array.isArray(R.value),L=v;for(let q=0,X=z.length;q<X;q++){let U=c(z[q],O),W=v%b,ae=W%U.boundary,he=W+ae;v+=ae,he!==0&&b-he<U.storage&&(v+=b-he),q===0&&(L=v),v+=U.storage}let G=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new G((v-L)/Float32Array.BYTES_PER_ELEMENT),R.__offset=L}}let x=v%b;x>0&&(v+=b-x),g.__size=v,g.__cache={}})(u),p=(function(g){let m=i.createBuffer(),v=g.__size,b=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(u),r[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let _=e.render.frame;a[u.id]!==_&&((function(g){let m=r[g.id],v=g.uniforms,b=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let x=0,M=v.length;x<M;x++){let y=v[x];if(Array.isArray(y))for(let S=0,P=y.length;S<P;S++)s(y[S],x,S,b);else s(y,x,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),a[u.id]=_)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);r={},a={}}}}Jg.set(-1,0,0,0,1,0,0,0,1);var cS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function hS(){return Ai===null&&(Ai=new za(cS,16,16,Zr,wi),Ai.name="DFG_LUT",Ai.minFilter=an,Ai.magFilter=an,Ai.wrapS=ss,Ai.wrapT=ss,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Wc=class{constructor(e={}){let{canvas:t=cg(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ai}=e,f;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=s;let _=p,g=new Set([zu,ku,Bu]),m=new Set([ai,Er,Po,$r,Fu,Uu]),v=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,y=null,S=[],P=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,z=!1,O=null,L=null,G=null,q=null;this._outputColorSpace=En;let X=0,U=0,W=null,ae=-1,he=null,me=new ht,Y=new ht,V=null,J=new Le(0),se=0,pe=t.width,ue=t.height,fe=1,Ee=null,ve=null,ee=new ht(0,0,pe,ue),de=new ht(0,0,pe,ue),I=!1,$=new Ji,T=new io,E=!1,N=!1,j=new Fe,B=new w,K=new ht,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function oe(){return W===null?fe:1}let ge,ye,ce,He,Se,we,at,Ie,be,Oe,We,yt,lt,bt,xt,Re,Ye,te,xe,je,dt,Ot,Ft,k=n;function Bn(A,H){return t.getContext(A,H)}try{let A={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Nr,!1),t.addEventListener("webglcontextrestored",cr,!1),t.addEventListener("webglcontextcreationerror",ct,!1),k===null){let H="webgl2";if(k=Bn(H,A),k===null)throw Bn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pa()}catch(A){throw t.removeEventListener("webglcontextlost",Nr,!1),t.removeEventListener("webglcontextrestored",cr,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),ke("WebGLRenderer: "+A.message),A}function pa(){ge=new M1(k),ge.init(),dt=new iS(k,ge),ye=new f1(k,ge,e,dt),ce=new tS(k,ge),ye.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),L=k.createFramebuffer(),G=k.createFramebuffer(),q=k.createFramebuffer(),He=new T1(k),Se=new GM,we=new nS(k,ge,ce,Se,ye,dt,He),at=new y1(R),Ie=new Pb(k),Ot=new d1(k,Ie),be=new S1(k,Ie,He,Ot),Oe=new A1(k,be,Ie,Ot,He),te=new w1(k,ye,we),xt=new m1(Se),We=new zM(R,at,ge,ye,Ot,xt),yt=new oS(R,Se),lt=new VM,bt=new YM(ge),Ye=new u1(R,at,ce,Oe,f,o),Re=new eS(R,Oe,ye),Ft=new lS(k,He,ye,ce),xe=new p1(k,ge,He),je=new E1(k,ge,He),He.programs=We.programs,R.capabilities=ye,R.extensions=ge,R.properties=Se,R.renderLists=lt,R.shadowMap=Re,R.state=ce,R.info=He}_!==ai&&(D=new C1(_,t.width,t.height,l,r,a));let wt=new Kd(R,k);function Nr(A){A.preventDefault(),Ys("WebGLRenderer: Context Lost."),z=!0}function cr(){Ys("WebGLRenderer: Context Restored."),z=!1;let A=He.autoReset,H=Re.enabled,Q=Re.autoUpdate,le=Re.needsUpdate,ne=Re.type;pa(),He.autoReset=A,Re.enabled=H,Re.autoUpdate=Q,Re.needsUpdate=le,Re.type=ne}function ct(A){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xn(A){let H=A.target;H.removeEventListener("dispose",Xn),(function(Q){(function(le){let ne=Se.get(le).programs;ne!==void 0&&(ne.forEach(function(_e){We.releaseProgram(_e)}),le.isShaderMaterial&&We.releaseShaderCache(le))})(Q),Se.remove(Q)})(H)}function di(A,H,Q,le){O!==null&&A.isNodeMaterial&&O.setObject(le,A),E===!0&&xt.setState(A,Q,!1),A.transparent===!0&&A.side===Qt&&A.forceSinglePass===!1?(A.side=Zt,A.needsUpdate=!0,As(A,H,le),A.side=Sr,A.needsUpdate=!0,As(A,H,le),A.side=Qt):As(A,H,le)}this.xr=wt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A!==void 0&&(fe=A,this.setSize(pe,ue,!1))},this.getSize=function(A){return A.set(pe,ue)},this.setSize=function(A,H,Q=!0){wt.isPresenting?De("WebGLRenderer: Can't change size while VR device is presenting."):(pe=A,ue=H,t.width=Math.floor(A*fe),t.height=Math.floor(H*fe),Q===!0&&(t.style.width=A+"px",t.style.height=H+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,H))},this.getDrawingBufferSize=function(A){return A.set(pe*fe,ue*fe).floor()},this.setDrawingBufferSize=function(A,H,Q){pe=A,ue=H,fe=Q,t.width=Math.floor(A*Q),t.height=Math.floor(H*Q),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(_!==ai){if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])}else ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(me)},this.getViewport=function(A){return A.copy(ee)},this.setViewport=function(A,H,Q,le){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,H,Q,le),ce.viewport(me.copy(ee).multiplyScalar(oe()).round())},this.getScissor=function(A){return A.copy(de)},this.setScissor=function(A,H,Q,le){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,H,Q,le),ce.scissor(Y.copy(de).multiplyScalar(oe()).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(A){ce.setScissorTest(I=A)},this.setOpaqueSort=function(A){Ee=A},this.setTransparentSort=function(A){ve=A},this.getClearColor=function(A){return A.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,Q=!0){let le=0;if(A){let ne=!1;if(W!==null){let _e=W.texture.format;ne=g.has(_e)}if(ne){let _e=W.texture.type,Te=m.has(_e),Ae=Ye.getClearColor(),Ce=Ye.getClearAlpha(),Ue=Ae.r,et=Ae.g,st=Ae.b;Te?(v[0]=Ue,v[1]=et,v[2]=st,v[3]=Ce,k.clearBufferuiv(k.COLOR,0,v)):(b[0]=Ue,b[1]=et,b[2]=st,b[3]=Ce,k.clearBufferiv(k.COLOR,0,b))}else le|=k.COLOR_BUFFER_BIT}H&&(le|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(le|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&k.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Nr,!1),t.removeEventListener("webglcontextrestored",cr,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),Ye.dispose(),lt.dispose(),bt.dispose(),we.dispose(),Se.dispose(),at.dispose(),Oe.dispose(),be.dispose(),Ot.dispose(),Ft.dispose(),We.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",pl),wt.removeEventListener("sessionend",mf),Or.stop()},this.renderBufferDirect=function(A,H,Q,le,ne,_e){H===null&&(H=ie);let Te=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ae=(function(Qe,Mt,Jt,ze,Ve){Mt.isScene!==!0&&(Mt=ie),we.resetTextureUnits();let Kn=Mt.fog,Th=ze.isMeshStandardMaterial||ze.isMeshLambertMaterial||ze.isMeshPhongMaterial?Mt.environment:null,Rs=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Je.workingColorSpace,Cs=ze.isMeshStandardMaterial||ze.isMeshLambertMaterial&&!ze.envMap||ze.isMeshPhongMaterial&&!ze.envMap,pi=at.get(ze.envMap||Th,Cs),fa=ze.vertexColors===!0&&!!Jt.attributes.color&&Jt.attributes.color.itemSize===4,Ui=!!Jt.attributes.tangent&&(!!ze.normalMap||ze.anisotropy>0),wh=!!Jt.morphAttributes.position,ma=!!Jt.morphAttributes.normal,Y_=!!Jt.morphAttributes.color,Ah=Ti;ze.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(Ah=R.toneMapping));let Sf=Jt.morphAttributes.position||Jt.morphAttributes.normal||Jt.morphAttributes.color,J_=Sf!==void 0?Sf.length:0,Xe=Se.get(ze),Bi=y.state.lights;if(E===!0&&(N===!0||Qe!==he)){let gt=Qe===he&&ze.id===ae;xt.setState(ze,Qe,gt)}let Yn=!1,Rh=!1;ze.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Bi.state.version||Ve.isBatchedMesh&&Xe.batching===!1?Yn=!0:Ve.isBatchedMesh||Xe.batching!==!0?Ve.isBatchedMesh&&Xe.batchingColor===!0&&Ve._colorsTexture===null||Ve.isBatchedMesh&&Xe.batchingColor===!1&&Ve._colorsTexture!==null||Ve.isInstancedMesh&&Xe.instancing===!1?Yn=!0:Ve.isInstancedMesh||Xe.instancing!==!0?Ve.isSkinnedMesh&&Xe.skinning===!1?Yn=!0:Ve.isSkinnedMesh||Xe.skinning!==!0?Ve.isInstancedMesh&&Xe.instancingColor===!0&&Ve.instanceColor===null||Ve.isInstancedMesh&&Xe.instancingColor===!1&&Ve.instanceColor!==null||Ve.isInstancedMesh&&Xe.instancingMorph===!0&&Ve.morphTexture===null||Ve.isInstancedMesh&&Xe.instancingMorph===!1&&Ve.morphTexture!==null||Xe.envMap!==pi||ze.fog===!0&&Xe.fog!==Kn?Yn=!0:Xe.numClippingPlanes===void 0||Xe.numClippingPlanes===xt.numPlanes&&Xe.numIntersection===xt.numIntersection?Xe.vertexAlphas!==fa||Xe.vertexTangents!==Ui||Xe.morphTargets!==wh||Xe.morphNormals!==ma||Xe.morphColors!==Y_||Xe.morphTargetsCount!==J_||Xe.numLightProbeGrids!==bf(y.state.lightProbeGridArray)?Yn=!0:Xe.outputColorSpace===Rs&&Xe.toneMapping===Ah||(Rh=!0):Yn=!0:Yn=!0:Yn=!0:Yn=!0:(Yn=!0,Xe.__version=ze.version);let hr=Xe.currentProgram;Yn!==!0&&Rh!==!0||(hr=Rh===!0?(function(gt,Gn,Jn,Ls,Tf){let Fr=Se.get(gt),wf=Fr.currentProgram.id+","+Ls+","+Tf,Ds=Fr.programVariants.get(wf);return Ds===void 0?(Ds=As(gt,Gn,Jn),Fr.programVariants.set(wf,Ds)):(Fr.currentProgram=Ds,Fr.uniformsList=null,Fr.outputColorSpace=Ls,Fr.toneMapping=Tf),Ds})(ze,Mt,Ve,Rs,Ah):As(ze,Mt,Ve),O&&ze.isNodeMaterial&&O.onUpdateProgram(ze,hr,Xe));let Ef=!1,Ps=!1,Ch=!1,St=hr.getUniforms(),kn=Xe.uniforms;if(ce.useProgram(hr.program)&&(Ef=!0,Ps=!0,Ch=!0),ze.id!==ae&&(ae=ze.id,Ps=!0),Ef||he!==Qe){ce.buffers.depth.getReversed()&&Qe.reversedDepth!==!0&&(Qe._reversedDepth=!0,Qe.updateProjectionMatrix()),St.setValue(k,"projectionMatrix",Qe.projectionMatrix),St.setValue(k,"viewMatrix",Qe.matrixWorldInverse);let gt=St.map.cameraPosition;gt!==void 0&&gt.setValue(k,B.setFromMatrixPosition(Qe.matrixWorld)),ye.logarithmicDepthBuffer&&St.setValue(k,"logDepthBufFC",2/(Math.log(Qe.far+1)/Math.LN2)),(ze.isMeshPhongMaterial||ze.isMeshToonMaterial||ze.isMeshLambertMaterial||ze.isMeshBasicMaterial||ze.isMeshStandardMaterial||ze.isShaderMaterial)&&St.setValue(k,"isOrthographic",Qe.isOrthographicCamera===!0),he!==Qe&&(he=Qe,Ps=!0,Ch=!0)}if(Xe.needsLights&&(Bi.state.sunShadowMap.length>0&&St.setValue(k,"sunShadowMap",Bi.state.sunShadowMap,we),Bi.state.directionalShadowMap.length>0&&St.setValue(k,"directionalShadowMap",Bi.state.directionalShadowMap,we),Bi.state.spotShadowMap.length>0&&St.setValue(k,"spotShadowMap",Bi.state.spotShadowMap,we),Bi.state.pointShadowMap.length>0&&St.setValue(k,"pointShadowMap",Bi.state.pointShadowMap,we)),Ve.isSkinnedMesh){St.setOptional(k,Ve,"bindMatrix"),St.setOptional(k,Ve,"bindMatrixInverse");let gt=Ve.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),St.setValue(k,"boneTexture",gt.boneTexture,we))}Ve.isBatchedMesh&&(St.setOptional(k,Ve,"batchingTexture"),St.setValue(k,"batchingTexture",Ve._matricesTexture,we),St.setOptional(k,Ve,"batchingIdTexture"),St.setValue(k,"batchingIdTexture",Ve._indirectTexture,we),St.setOptional(k,Ve,"batchingColorTexture"),Ve._colorsTexture!==null&&St.setValue(k,"batchingColorTexture",Ve._colorsTexture,we));let Ph=Jt.morphAttributes;if(Ph.position===void 0&&Ph.normal===void 0&&Ph.color===void 0||te.update(Ve,Jt,hr),(Ps||Xe.receiveShadow!==Ve.receiveShadow)&&(Xe.receiveShadow=Ve.receiveShadow,St.setValue(k,"receiveShadow",Ve.receiveShadow)),(ze.isMeshStandardMaterial||ze.isMeshLambertMaterial||ze.isMeshPhongMaterial)&&ze.envMap===null&&Mt.environment!==null&&(kn.envMapIntensity.value=Mt.environmentIntensity),kn.dfgLUT!==void 0&&(kn.dfgLUT.value=hS()),Ps){if(St.setValue(k,"toneMappingExposure",R.toneMappingExposure),Xe.needsLights&&(Cn=Ch,(zn=kn).ambientLightColor.needsUpdate=Cn,zn.lightProbe.needsUpdate=Cn,zn.sunLights.needsUpdate=Cn,zn.sunLightShadows.needsUpdate=Cn,zn.directionalLights.needsUpdate=Cn,zn.directionalLightShadows.needsUpdate=Cn,zn.pointLights.needsUpdate=Cn,zn.pointLightShadows.needsUpdate=Cn,zn.spotLights.needsUpdate=Cn,zn.spotLightShadows.needsUpdate=Cn,zn.rectAreaLights.needsUpdate=Cn,zn.hemisphereLights.needsUpdate=Cn),Kn&&ze.fog===!0&&yt.refreshFogUniforms(kn,Kn),yt.refreshMaterialUniforms(kn,ze,fe,ue,y.state.transmissionRenderTarget[Qe.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let gt=x,Gn=0;for(let Jn of y.state.lightProbeGridArray)Jn.texture!==null&&(gt.textures[Gn]=Jn.texture,gt.min[Gn]=Jn.boundingBox.min,gt.max[Gn]=Jn.boundingBox.max,gt.resolution[Gn]=Jn.resolution,Gn++);for(let Jn in gt)gt[Jn].length=Gn;kn.probesSH.value=gt.textures,kn.probesMin.value=gt.min,kn.probesMax.value=gt.max,kn.probesResolution.value=gt.resolution}hs.upload(k,xf(Xe),kn,we)}var zn,Cn;if(ze.isShaderMaterial&&ze.uniformsNeedUpdate===!0&&(hs.upload(k,xf(Xe),kn,we),ze.uniformsNeedUpdate=!1),ze.isSpriteMaterial&&St.setValue(k,"center",Ve.center),St.setValue(k,"modelViewMatrix",Ve.modelViewMatrix),St.setValue(k,"normalMatrix",Ve.normalMatrix),St.setValue(k,"modelMatrix",Ve.matrixWorld),ze.uniformsGroups!==void 0){let gt=ze.uniformsGroups;for(let Gn=0,Jn=gt.length;Gn<Jn;Gn++){let Ls=gt[Gn];Ft.update(Ls,hr),Ft.bind(Ls,hr)}}return hr})(A,H,Q,le,ne);ce.setMaterial(le,Te);let Ce=Q.index,Ue=1;if(le.wireframe===!0){if(Ce=be.getWireframeAttribute(Q),Ce===void 0)return;Ue=2}let et=Q.drawRange,st=Q.attributes.position,Pe=et.start*Ue,Ze=(et.start+et.count)*Ue;_e!==null&&(Pe=Math.max(Pe,_e.start*Ue),Ze=Math.min(Ze,(_e.start+_e.count)*Ue)),Ce!==null?(Pe=Math.max(Pe,0),Ze=Math.min(Ze,Ce.count)):st!=null&&(Pe=Math.max(Pe,0),Ze=Math.min(Ze,st.count));let Xt=Ze-Pe;if(Xt<0||Xt===1/0)return;let At;Ot.setup(ne,le,Ae,Q,Ce);let Rt=xe;if(Ce!==null&&(At=Ie.get(Ce),Rt=je,Rt.setIndex(At)),ne.isMesh)le.wireframe===!0?(ce.setLineWidth(le.wireframeLinewidth*oe()),Rt.setMode(k.LINES)):Rt.setMode(k.TRIANGLES);else if(ne.isLine){let Qe=le.linewidth;Qe===void 0&&(Qe=1),ce.setLineWidth(Qe*oe()),ne.isLineSegments?Rt.setMode(k.LINES):ne.isLineLoop?Rt.setMode(k.LINE_LOOP):Rt.setMode(k.LINE_STRIP)}else ne.isPoints?Rt.setMode(k.POINTS):ne.isSprite&&Rt.setMode(k.TRIANGLES);if(ne.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Rt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Qe=ne._multiDrawStarts,Mt=ne._multiDrawCounts,Jt=ne._multiDrawCount,ze=Ce?Ie.get(Ce).bytesPerElement:1,Ve=Se.get(le).currentProgram.getUniforms();for(let Kn=0;Kn<Jt;Kn++)Ve.setValue(k,"_gl_DrawID",Kn),Rt.render(Qe[Kn]/ze,Mt[Kn])}else if(ne.isInstancedMesh)Rt.renderInstances(Pe,Xt,ne.count);else if(Q.isInstancedBufferGeometry){let Qe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Mt=Math.min(Q.instanceCount,Qe);Rt.renderInstances(Pe,Xt,Mt)}else Rt.render(Pe,Xt)},this.compile=function(A,H,Q=null){Q===null&&(Q=A),O!==null&&O.renderStart(A,H,Q),y=bt.get(Q),y.init(H),P.push(y),Q.traverseVisible(function(ne){ne.isLight&&ne.layers.test(H.layers)&&(y.pushLight(ne),ne.castShadow&&y.pushShadow(ne))}),A!==Q&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test(H.layers)&&(y.pushLight(ne),ne.castShadow&&y.pushShadow(ne))}),y.setupLights(),O!==null&&O.updateLights(y.state.lightsArray),N=this.localClippingEnabled,E=xt.init(this.clippingPlanes,N),E===!0&&xt.setGlobalState(this.clippingPlanes,H),O!==null&&Re.render(y.state.shadowsArray,Q,H);let le=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let _e=ne.material;if(_e)if(Array.isArray(_e))for(let Te=0;Te<_e.length;Te++){let Ae=_e[Te];di(Ae,Q,H,ne),le.add(Ae)}else di(_e,Q,H,ne),le.add(_e)}),y=P.pop(),O!==null&&O.renderEnd(),le},this.compileAsync=function(A,H,Q=null){let le=this.compile(A,H,Q);return new Promise(ne=>{function _e(){le.forEach(function(Te){let Ae=Se.get(Te).currentProgram;(Ae===void 0||Ae.isReady())&&le.delete(Te)}),le.size!==0?setTimeout(_e,10):ne(A)}ge.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Fi=null;function pl(){Or.stop()}function mf(){Or.start()}let Or=new Hg;function Eh(A,H,Q,le){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let _e=H.isArrayCamera?T:$;if(!A.frustumCulled||A.intersectsFrustum(_e)){le&&K.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);let Te=Oe.update(A),Ae=A.material;Ae.visible&&M.push(A,Te,Ae,Q,K.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let _e=H.isArrayCamera?T:$;if(!A.frustumCulled||A.intersectsFrustum(_e)){let Te=Oe.update(A),Ae=A.material;if(le&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),K.copy(A.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),K.copy(Te.boundingSphere.center)),K.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(Ae)){let Ce=Te.groups;for(let Ue=0,et=Ce.length;Ue<et;Ue++){let st=Ce[Ue],Pe=Ae[st.materialIndex];Pe&&Pe.visible&&M.push(A,Te,Pe,Q,K.z,st,H)}}else Ae.visible&&M.push(A,Te,Ae,Q,K.z,null,H)}}}let ne=A.children;for(let _e=0,Te=ne.length;_e<Te;_e++)Eh(ne[_e],H,Q,le)}function gf(A,H,Q,le){let{opaque:ne,transmissive:_e,transparent:Te}=A;y.setupLightsView(Q),E===!0&&xt.setGlobalState(R.clippingPlanes,Q),le&&ce.viewport(me.copy(le)),ne.length>0&&fl(ne,H,Q),_e.length>0&&fl(_e,H,Q),Te.length>0&&fl(Te,H,Q),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function _f(A,H,Q,le){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[le.id]===void 0){let st=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[le.id]=new Dn(1,1,{generateMipmaps:!0,type:st?wi:ai,minFilter:ri,samples:Math.max(4,ye.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let ne=y.state.transmissionRenderTarget[le.id],_e=le.viewport||me;ne.setSize(_e.z*R.transmissionResolutionScale,_e.w*R.transmissionResolutionScale);let Te=R.getRenderTarget(),Ae=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(ne),R.getClearColor(J),se=R.getClearAlpha(),se<1&&R.setClearColor(16777215,.5),R.clear(),F&&Ye.render(Q);let Ue=R.toneMapping;R.toneMapping=Ti;let et=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),y.setupLightsView(le),E===!0&&xt.setGlobalState(R.clippingPlanes,le),fl(A,Q,le),we.updateMultisampleRenderTarget(ne),we.updateRenderTargetMipmap(ne),ge.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Pe=0,Ze=H.length;Pe<Ze;Pe++){let Xt=H[Pe],{object:At,geometry:Rt,material:Qe,group:Mt}=Xt;if(Qe.side===Qt&&At.layers.test(le.layers)){let Jt=Qe.side;Qe.side=Zt,Qe.needsUpdate=!0,vf(At,Q,le,Rt,Qe,Mt),Qe.side=Jt,Qe.needsUpdate=!0,st=!0}}st===!0&&(we.updateMultisampleRenderTarget(ne),we.updateRenderTargetMipmap(ne))}R.setRenderTarget(Te,Ae,Ce),R.setClearColor(J,se),et!==void 0&&(le.viewport=et),R.toneMapping=Ue}function fl(A,H,Q){let le=H.isScene===!0?H.overrideMaterial:null;for(let ne=0,_e=A.length;ne<_e;ne++){let Te=A[ne],{object:Ae,geometry:Ce,group:Ue}=Te,et=Te.material;et.allowOverride===!0&&le!==null&&(et=le),Ae.layers.test(Q.layers)&&vf(Ae,H,Q,Ce,et,Ue)}}function vf(A,H,Q,le,ne,_e){O!==null&&ne.isNodeMaterial&&O.setObject(A,ne),A.onBeforeRender(R,H,Q,le,ne,_e),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(R,H,Q,le,A,_e),ne.transparent===!0&&ne.side===Qt&&ne.forceSinglePass===!1?(ne.side=Zt,ne.needsUpdate=!0,R.renderBufferDirect(Q,H,le,ne,A,_e),ne.side=Sr,ne.needsUpdate=!0,R.renderBufferDirect(Q,H,le,ne,A,_e),ne.side=Qt):R.renderBufferDirect(Q,H,le,ne,A,_e),A.onAfterRender(R,H,Q,le,ne,_e)}function bf(A){let H=0;for(let Q of A)Q.texture!==null&&H++;return H}function As(A,H,Q){H.isScene!==!0&&(H=ie);let le=Se.get(A),ne=y.state.lights,_e=y.state.shadowsArray,Te=ne.state.version,Ae=We.getParameters(A,ne.state,_e,H,Q,y.state.lightProbeGridArray),Ce=We.getProgramCacheKey(Ae),Ue=le.programs;le.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,le.fog=H.fog;let et=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;le.envMap=at.get(A.envMap||le.environment,et),le.envMapRotation=le.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Ue===void 0&&(A.addEventListener("dispose",Xn),Ue=new Map,le.programs=Ue,le.programVariants=new Map);let st=Ue.get(Ce);if(st!==void 0){if(le.currentProgram===st&&le.lightsStateVersion===Te)return yf(A,Ae),st}else Ae.uniforms=We.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,Q,Ae),A.onBeforeCompile(Ae,R),st=We.acquireProgram(Ae,Ce),Ue.set(Ce,st),le.uniforms=Ae.uniforms;let Pe=le.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Pe.clippingPlanes=xt.uniform),yf(A,Ae),le.needsLights=(function(Ze){return Ze.isMeshLambertMaterial||Ze.isMeshToonMaterial||Ze.isMeshPhongMaterial||Ze.isMeshStandardMaterial||Ze.isShadowMaterial||Ze.isShaderMaterial&&Ze.lights===!0})(A),le.lightsStateVersion=Te,le.needsLights&&(Pe.ambientLightColor.value=ne.state.ambient,Pe.lightProbe.value=ne.state.probe,Pe.sunLights.value=ne.state.sun,Pe.sunLightShadows.value=ne.state.sunShadow,Pe.directionalLights.value=ne.state.directional,Pe.directionalLightShadows.value=ne.state.directionalShadow,Pe.spotLights.value=ne.state.spot,Pe.spotLightShadows.value=ne.state.spotShadow,Pe.rectAreaLights.value=ne.state.rectArea,Pe.ltc_1.value=ne.state.rectAreaLTC1,Pe.ltc_2.value=ne.state.rectAreaLTC2,Pe.pointLights.value=ne.state.point,Pe.pointLightShadows.value=ne.state.pointShadow,Pe.hemisphereLights.value=ne.state.hemi,Pe.sunShadowMatrix.value=ne.state.sunShadowMatrix,Pe.sunShadowCascade.value=ne.state.sunShadowCascade,Pe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Pe.spotLightMatrix.value=ne.state.spotLightMatrix,Pe.spotLightMap.value=ne.state.spotLightMap,Pe.pointShadowMatrix.value=ne.state.pointShadowMatrix),le.numLightProbeGrids=bf(y.state.lightProbeGridArray),le.currentProgram=st,le.uniformsList=null,st}function xf(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=hs.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function yf(A,H){let Q=Se.get(A);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function Mf(A){let H=Se.get(A);return H.__readFormat===A.format&&H.__readType===A.type||(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=ye.textureFormatReadable(A.format),H.__typeReadable=ye.textureTypeReadable(A.type)),H}Or.setAnimationLoop(function(A){Fi&&Fi(A)}),typeof self<"u"&&Or.setContext(self),this.setAnimationLoop=function(A){Fi=A,wt.setAnimationLoop(A),A===null?Or.stop():Or.start()},wt.addEventListener("sessionstart",pl),wt.addEventListener("sessionend",mf),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0)return void ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(z===!0)return;O!==null&&O.renderStart(A,H);let Q=wt.enabled===!0&&wt.isPresenting===!0,le=D!==null&&(W===null||Q)&&D.begin(R,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),wt.enabled!==!0||wt.isPresenting!==!0||D!==null&&D.isCompositing()!==!1||(wt.cameraAutoUpdate===!0&&wt.updateCamera(H),H=wt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,H,W),y=bt.get(A,P.length),y.init(H),y.state.textureUnits=we.getTextureUnits(),P.push(y),j.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?T.setFromArrayCamera(H):$.setFromProjectionMatrix(j,Td,H.reversedDepth),N=this.localClippingEnabled,E=xt.init(this.clippingPlanes,N),M=lt.get(A,S.length),M.init(),S.push(M),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let _e=R.xr.getDepthSensingMesh();_e!==null&&Eh(_e,H,-1/0,R.sortObjects)}Eh(A,H,0,R.sortObjects),M.finish(),O!==null&&O.updateLights(y.state.lightsArray),R.sortObjects===!0&&M.sort(Ee,ve),F=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,F&&Ye.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),E===!0&&xt.beginShadows();let ne=y.state.shadowsArray;if(Re.render(ne,A,H),E===!0&&xt.endShadows(),(le&&D.hasRenderPass())===!1){let _e=M.opaque,Te=M.transmissive;if(y.setupLights(),H.isArrayCamera){let Ae=H.cameras;if(Te.length>0)for(let Ce=0,Ue=Ae.length;Ce<Ue;Ce++)_f(_e,Te,A,Ae[Ce]);F&&Ye.render(A);for(let Ce=0,Ue=Ae.length;Ce<Ue;Ce++){let et=Ae[Ce];gf(M,A,et,et.viewport)}}else Te.length>0&&_f(_e,Te,A,H),F&&Ye.render(A),gf(M,A,H)}W!==null&&U===0&&(we.updateMultisampleRenderTarget(W),we.updateRenderTargetMipmap(W)),le&&D.end(R),A.isScene===!0&&A.onAfterRender(R,A,H),Ot.resetDefaultState(),ae=-1,he=null,P.pop(),P.length>0?(y=P[P.length-1],we.setTextureUnits(y.state.textureUnits),E===!0&&xt.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,S.pop(),M=S.length>0?S[S.length-1]:null,O!==null&&O.renderEnd()},this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,H,Q){let le=Se.get(A);le.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),Se.get(A.texture).__webglTexture=H,Se.get(A.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:Q,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let Q=Se.get(A);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,Q=0){W=A,X=H,U=Q;let le=null,ne=!1,_e=!1;if(A){let Te=Se.get(A);if(Te.__useDefaultFramebuffer!==void 0)return ce.bindFramebuffer(k.FRAMEBUFFER,Te.__webglFramebuffer),me.copy(A.viewport),Y.copy(A.scissor),V=A.scissorTest,ce.viewport(me),ce.scissor(Y),ce.setScissorTest(V),void(ae=-1);if(Te.__webglFramebuffer===void 0)we.setupRenderTarget(A);else if(Te.__hasExternalTextures)we.rebindTextures(A,Se.get(A.texture).__webglTexture,Se.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ue=A.depthTexture;if(Te.__boundDepthTexture!==Ue){if(Ue!==null&&Se.has(Ue)&&(A.width!==Ue.image.width||A.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(A)}}let Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(_e=!0);let Ce=Se.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(le=Array.isArray(Ce[H])?Ce[H][Q]:Ce[H],ne=!0):le=A.samples>0&&we.useMultisampledRTT(A)===!1?Se.get(A).__webglMultisampledFramebuffer:Array.isArray(Ce)?Ce[Q]:Ce,me.copy(A.viewport),Y.copy(A.scissor),V=A.scissorTest}else me.copy(ee).multiplyScalar(fe).floor(),Y.copy(de).multiplyScalar(fe).floor(),V=I;if(Q!==0&&(le=L),ce.bindFramebuffer(k.FRAMEBUFFER,le)&&ce.drawBuffers(A,le),ce.viewport(me),ce.scissor(Y),ce.setScissorTest(V),ne){let Te=Se.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,Te.__webglTexture,Q)}else if(_e){let Te=H;for(let Ae=0;Ae<A.textures.length;Ae++){let Ce=Se.get(A.textures[Ae]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ae,Ce.__webglTexture,Q,Te)}}else if(A!==null&&Q!==0){let Te=Se.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Te.__webglTexture,Q)}ae=-1},this.readRenderTargetPixels=function(A,H,Q,le,ne,_e,Te,Ae=0){if(!A||!A.isWebGLRenderTarget)return void ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){ce.bindFramebuffer(k.FRAMEBUFFER,Ce);try{let Ue=A.textures[Ae],et=Ue.format,st=Ue.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ae);let Pe=Mf(Ue);if(Pe.__formatReadable===!1)return void ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)return void ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");H>=0&&H<=A.width-le&&Q>=0&&Q<=A.height-ne&&k.readPixels(H,Q,le,ne,dt.convert(et),dt.convert(st),_e)}finally{let Ue=W!==null?Se.get(W).__webglFramebuffer:null;ce.bindFramebuffer(k.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(A,H,Q,le,ne,_e,Te,Ae=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){if(H>=0&&H<=A.width-le&&Q>=0&&Q<=A.height-ne){ce.bindFramebuffer(k.FRAMEBUFFER,Ce);let Ue=A.textures[Ae],et=Ue.format,st=Ue.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ae);let Pe=Mf(Ue);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ze),k.bufferData(k.PIXEL_PACK_BUFFER,_e.byteLength,k.STREAM_READ),k.readPixels(H,Q,le,ne,dt.convert(et),dt.convert(st),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Xt=W!==null?Se.get(W).__webglFramebuffer:null;ce.bindFramebuffer(k.FRAMEBUFFER,Xt);let At=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ug(k,At,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ze),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_e),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ze),k.deleteSync(At),_e}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,Q=0){let le=Math.pow(2,-Q),ne=Math.floor(A.image.width*le),_e=Math.floor(A.image.height*le),Te=H!==null?H.x:0,Ae=H!==null?H.y:0;we.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,Te,Ae,ne,_e),ce.unbindTexture()},this.copyTextureToTexture=function(A,H,Q=null,le=null,ne=0,_e=0){let Te,Ae,Ce,Ue,et,st,Pe,Ze,Xt,At=A.isCompressedTexture?A.mipmaps[_e]:A.image;if(Q!==null)Te=Q.max.x-Q.min.x,Ae=Q.max.y-Q.min.y,Ce=Q.isBox3?Q.max.z-Q.min.z:1,Ue=Q.min.x,et=Q.min.y,st=Q.isBox3?Q.min.z:0;else{let pi=Math.pow(2,-ne);Te=Math.floor(At.width*pi),Ae=Math.floor(At.height*pi),Ce=A.isDataArrayTexture?At.depth:A.isData3DTexture?Math.floor(At.depth*pi):1,Ue=0,et=0,st=0}le!==null?(Pe=le.x,Ze=le.y,Xt=le.z):(Pe=0,Ze=0,Xt=0);let Rt=dt.convert(H.format),Qe=dt.convert(H.type),Mt;H.isData3DTexture?(we.setTexture3D(H,0),Mt=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(we.setTexture2DArray(H,0),Mt=k.TEXTURE_2D_ARRAY):(we.setTexture2D(H,0),Mt=k.TEXTURE_2D),ce.activeTexture(k.TEXTURE0),ce.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),ce.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ce.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let Jt=ce.getParameter(k.UNPACK_ROW_LENGTH),ze=ce.getParameter(k.UNPACK_IMAGE_HEIGHT),Ve=ce.getParameter(k.UNPACK_SKIP_PIXELS),Kn=ce.getParameter(k.UNPACK_SKIP_ROWS),Th=ce.getParameter(k.UNPACK_SKIP_IMAGES);ce.pixelStorei(k.UNPACK_ROW_LENGTH,At.width),ce.pixelStorei(k.UNPACK_IMAGE_HEIGHT,At.height),ce.pixelStorei(k.UNPACK_SKIP_PIXELS,Ue),ce.pixelStorei(k.UNPACK_SKIP_ROWS,et),ce.pixelStorei(k.UNPACK_SKIP_IMAGES,st);let Rs=A.isDataArrayTexture||A.isData3DTexture,Cs=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let pi=Se.get(A),fa=Se.get(H),Ui=Se.get(pi.__renderTarget),wh=Se.get(fa.__renderTarget);ce.bindFramebuffer(k.READ_FRAMEBUFFER,Ui.__webglFramebuffer),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,wh.__webglFramebuffer);for(let ma=0;ma<Ce;ma++)Rs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Se.get(A).__webglTexture,ne,st+ma),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Se.get(H).__webglTexture,_e,Xt+ma)),k.blitFramebuffer(Ue,et,Ue+Te,et+Ae,Pe,Ze,Pe+Te,Ze+Ae,k.DEPTH_BUFFER_BIT,k.NEAREST);ce.bindFramebuffer(k.READ_FRAMEBUFFER,null),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||Se.has(A)){let pi=Se.get(A),fa=Se.get(H);ce.bindFramebuffer(k.READ_FRAMEBUFFER,G),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,q);for(let Ui=0;Ui<Ce;Ui++)Rs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pi.__webglTexture,ne,st+Ui):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pi.__webglTexture,ne),Cs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fa.__webglTexture,_e,Xt+Ui):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fa.__webglTexture,_e),ne!==0?k.blitFramebuffer(Ue,et,Ue+Te,et+Ae,Pe,Ze,Pe+Te,Ze+Ae,k.COLOR_BUFFER_BIT,k.NEAREST):Cs?k.copyTexSubImage3D(Mt,_e,Pe,Ze,Xt+Ui,Ue,et,Te,Ae):k.copyTexSubImage2D(Mt,_e,Pe,Ze,Ue,et,Te,Ae);ce.bindFramebuffer(k.READ_FRAMEBUFFER,null),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Cs?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Mt,_e,Pe,Ze,Xt,Te,Ae,Ce,Rt,Qe,At.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Mt,_e,Pe,Ze,Xt,Te,Ae,Ce,Rt,At.data):k.texSubImage3D(Mt,_e,Pe,Ze,Xt,Te,Ae,Ce,Rt,Qe,At):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_e,Pe,Ze,Te,Ae,Rt,Qe,At.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_e,Pe,Ze,At.width,At.height,Rt,At.data):k.texSubImage2D(k.TEXTURE_2D,_e,Pe,Ze,Te,Ae,Rt,Qe,At);ce.pixelStorei(k.UNPACK_ROW_LENGTH,Jt),ce.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ze),ce.pixelStorei(k.UNPACK_SKIP_PIXELS,Ve),ce.pixelStorei(k.UNPACK_SKIP_ROWS,Kn),ce.pixelStorei(k.UNPACK_SKIP_IMAGES,Th),_e===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(Mt),ce.unbindTexture()},this.initRenderTarget=function(A){Se.get(A).__webglFramebuffer===void 0&&we.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?we.setTextureCube(A,0):A.isData3DTexture?we.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?we.setTexture2DArray(A,0):we.setTexture2D(A,0),ce.unbindTexture()},this.resetState=function(){X=0,U=0,W=null,ce.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Td}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};function Yd(i,e){if(e===vd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===cs||e===Lo){let t=i.getIndex();if(t===null){let a=[],s=i.getAttribute("position");if(s!==void 0){for(let l=0;l<s.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===cs)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function $g(i){let e=new Map,t=new Map,n=i.clone();return Zg(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),l=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=l.map(function(o){return t.get(o)}),a.bind(a.skeleton,a.bindMatrix)}),n}function Zg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Zg(i.children[n],e.children[n],t)}var Kc=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new np(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new Yc(t,$e.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Yc(t,$e.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new gp(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=tr.extractUrlBase(e);s=tr.resolveURL(c,this.path)}else s=tr.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},o=new Ja(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{a.parse(c,s,function(h){t(h),a.manager.itemEnd(e)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},l={},o=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===i0){try{s[$e.KHR_BINARY_GLTF]=new _p(e)}catch(u){r&&r(u);return}a=JSON.parse(s[$e.KHR_BINARY_GLTF].content)}else a=JSON.parse(o.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ep(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[u.name]=u,s[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let u=a.extensionsUsed[h],d=a.extensionsRequired||[];switch(u){case $e.KHR_MATERIALS_UNLIT:s[u]=new ep;break;case $e.KHR_DRACO_MESH_COMPRESSION:s[u]=new vp(a,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:s[u]=new bp;break;case $e.KHR_MESH_QUANTIZATION:s[u]=new xp;break;default:d.indexOf(u)>=0&&l[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(s),c.setPlugins(l),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function uS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Pt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Qd=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,h=new Le(16777215);o.color!==void 0&&h.setRGB(o.color[0],o.color[1],o.color[2],Tn);let u=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new Eo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new So(h),c.distance=u;break;case"spot":c=new Mo(h),c.distance=u,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),Ci(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],l=(a.extensions&&a.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},ep=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){let r=[];e.color=new Le(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Tn),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,En))}return Promise.all(r)}},tp=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},np=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(a,a)}return Promise.all(r)}},ip=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},rp=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ap=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},sp=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,En)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},op=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},lp=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(a[0],a[1],a[2],Tn),Promise.all(r)}},cp=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},hp=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(a[0],a[1],a[2],Tn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,En)),Promise.all(r)}},up=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},dp=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},pp=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},fp=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],l=r.images[s.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,s.source,o)}},mp=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],l=r.images[s.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,s.source,o)}},Yc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(l){let o=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,d=new Uint8Array(l,o,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,u,d,r.mode,r.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(h*u);return s.decodeGltfBuffer(new Uint8Array(p),h,u,d,r.mode,r.filter),p})})}else return null}},gp=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==jn.TRIANGLES&&c.mode!==jn.TRIANGLE_STRIP&&c.mode!==jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,l=[],o={};for(let c in s)l.push(this.parser.getDependency("accessor",s[c]).then(h=>(o[c]=h,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let f of u){let _=new Fe,g=new w,m=new Tt,v=new w(1,1,1),b=new no(f.geometry,f.material,d);for(let M=0;M<d;M++)o.TRANSLATION&&g.fromBufferAttribute(o.TRANSLATION,M),o.ROTATION&&m.fromBufferAttribute(o.ROTATION,M),o.SCALE&&v.fromBufferAttribute(o.SCALE,M),b.setMatrixAt(M,_.compose(g,m,v));let x=null;for(let M in o)if(M==="_COLOR_0"){let y=o[M];b.instanceColor=new Yi(y.array,y.itemSize,y.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(x===null){let S=b.geometry;x=new rt,x.name=S.name;for(let P in S.attributes)x.setAttribute(P,S.attributes[P]);for(let P in S.morphAttributes)x.morphAttributes[P]=S.morphAttributes[P];S.index!==null&&x.setIndex(S.index),x.morphTargetsRelative=S.morphTargetsRelative;for(let P of S.groups)x.addGroup(P.start,P.count,P.materialIndex);S.boundingBox!==null&&(x.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(x.boundingSphere=S.boundingSphere.clone()),x.drawRange.start=S.drawRange.start,x.drawRange.count=S.drawRange.count,x.userData=Object.assign({},S.userData),b.geometry=x}let y=o[M];x.setAttribute(M,new Yi(y.array,y.itemSize,y.normalized))}Et.prototype.copy.call(b,f),this.parser.assignFinalMaterial(b),p.push(b)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},i0="glTF",Fo=12,Qg={JSON:1313821514,BIN:5130562},_p=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Fo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==i0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Fo,a=new DataView(e,Fo),s=0;for(;s<r;){let l=a.getUint32(s,!0);s+=4;let o=a.getUint32(s,!0);if(s+=4,o===Qg.JSON){let c=new Uint8Array(e,Fo+s,l);this.content=n.decode(c)}else if(o===Qg.BIN){let c=Fo+s;this.body=e.slice(c,c+l)}s+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},vp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,l={},o={},c={};for(let h in s){let u=Mp[h]||h.toLowerCase();l[u]=s[h]}for(let h in e.attributes){let u=Mp[h]||h.toLowerCase();if(s[h]!==void 0){let d=n.accessors[e.attributes[h]],p=ps[d.componentType];c[u]=p.name,o[u]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,d){r.decodeDracoFile(h,function(p){for(let f in p.attributes){let _=p.attributes[f],g=o[f];g!==void 0&&(_.normalized=g)}u(p)},l,c,Tn,d)})})}},bp=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},xp=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},Jc=class extends xi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,h=r-t,u=(n-t)/h,d=u*u,p=d*u,f=e*c,_=f-c,g=-2*p+3*d,m=p-d,v=1-g,b=m-d+u;for(let x=0;x!==l;x++){let M=s[_+x+l],y=s[_+x+o]*h,S=s[f+x+l],P=s[f+x]*h;a[x]=v*M+b*y+g*S+m*P}return a}},dS=new Tt,yp=class extends Jc{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return dS.fromArray(a).normalize().toArray(a),a}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ps={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},e0={9728:ii,9729:an,9984:Ic,9985:os,9986:Jr,9987:ri},t0={33071:ss,33648:Dc,10497:as},Jd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Mp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},wr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pS={CUBICSPLINE:void 0,LINEAR:zc,STEP:_d},$d={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function fS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Xr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Sr})),i.DefaultMaterial}function ta(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function mS(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],l=[],o=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;s.push(d)}if(r){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;l.push(d)}if(a){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;o.push(d)}}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(o)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),a&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function gS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _S(i){let e,t=i.extensions&&i.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zd(t.attributes):e=i.indices+":"+Zd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Zd(i.targets[n]);return e}function Zd(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Sp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var bS=new Fe,Ep=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new uS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);r=n&&o?parseInt(o[1],10):-1,a=l.indexOf("Firefox")>-1,s=a?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&s<98?(this.textureLoader=new yo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new To(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ja(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let l={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return ta(a,l,r),Ci(l,r),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let l=0,o=s.length;l<o;l++)e[s[l]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,l)=>{let o=this.associations.get(s);o!=null&&this.associations.set(l,o);for(let[c,h]of s.children.entries())a(h,l.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(tr.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=Jd[r.type],l=ps[r.componentType],o=r.normalized===!0,c=new l(r.count*s);return Promise.resolve(new Yt(c,s,o))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let l=s[0],o=Jd[r.type],c=ps[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*o,d=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,f=r.normalized===!0,_,g;if(p&&p!==u){let m=Math.floor(d/p),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,b=t.cache.get(v);b||(_=new c(l,m*p,r.count*p/h),b=new Vr(_,p/h),t.cache.add(v,b)),g=new _r(b,o,d%p/h,f)}else l===null?_=new c(r.count*o):_=new c(l,d,r.count*o),g=new Yt(_,o,f);if(r.sparse!==void 0){let m=Jd.SCALAR,v=ps[r.sparse.indices.componentType],b=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,M=new v(s[1],b,r.sparse.count*m),y=new c(s[2],x,r.sparse.count*o);l!==null&&(g=new Yt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,P=M.length;S<P;S++){let D=M[S];if(g.setX(D,y[S*o]),o>=2&&g.setY(D,y[S*o+1]),o>=3&&g.setZ(D,y[S*o+2]),o>=4&&g.setW(D,y[S*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=f}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],l=this.textureLoader;if(s.uri){let o=n.manager.getHandler(s.uri);o!==null&&(l=o)}return this.loadTextureImage(e,a,l)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],l=a.images[t],o=(l.uri||l.bufferView)+":"+s.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=s.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let d=(a.samplers||{})[s.sampler]||{};return h.magFilter=e0[d.magFilter]||an,h.minFilter=e0[d.minFilter]||ri,h.wrapS=t0[d.wrapS]||as,h.wrapT=t0[d.wrapT]||as,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ii&&h.minFilter!==an,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let s=r.images[e],l=self.URL||self.webkitURL,o=s.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)h=n.getDependency("bufferView",s.bufferView).then(function(d){return new Promise(function(p,f){t.parse(d,p,f)})});else{if(s.bufferView!==void 0)o=n.getDependency("bufferView",s.bufferView).then(function(d){c=!0;let p=new Blob([d],{type:s.mimeType});return o=l.createObjectURL(p),o});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(o).then(function(d){return new Promise(function(p,f){let _=p;t.isImageBitmapLoader===!0&&(_=function(g){let m=new Gt(g);m.needsUpdate=!0,p(m)}),t.load(tr.resolveURL(d,a.path),_,void 0,f)})})}let u=h.then(function(d){return c===!0&&l.revokeObjectURL(o),Ci(d,s),d.userData.mimeType=s.mimeType||vS(s.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[$e.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=a.associations.get(s);s=a.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(s,l),a.associations.set(s,o)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Ga,fn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new bi,fn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(r||a||s){let l="ClonedMaterial:"+n.uuid+":";r&&(l+="derivative-tangents:"),a&&(l+="vertex-colors:"),s&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),a&&(o.vertexColors=!0),s&&(o.flatShading=!0),r&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return Xr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,l={},o=a.extensions||{},c=[];if(o[$e.KHR_MATERIALS_UNLIT]){let u=r[$e.KHR_MATERIALS_UNLIT];s=u.getMaterialType(),c.push(u.extendParams(l,a,t))}else{let u=a.pbrMetallicRoughness||{};if(l.color=new Le(1,1,1),l.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],Tn),l.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",u.baseColorTexture,En)),l.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,l.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",u.metallicRoughnessTexture))),s=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}a.doubleSided===!0&&(l.side=Qt);let h=a.alphaMode||$d.OPAQUE;if(h===$d.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===$d.MASK&&(l.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==Bt&&(c.push(t.assignTexture(l,"normalMap",a.normalTexture)),l.normalScale=new re(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;l.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&s!==Bt&&(c.push(t.assignTexture(l,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==Bt){let u=a.emissiveFactor;l.emissive=new Le().setRGB(u[0],u[1],u[2],Tn)}return a.emissiveTexture!==void 0&&s!==Bt&&c.push(t.assignTexture(l,"emissiveMap",a.emissiveTexture,En)),Promise.all(c).then(function(){let u=new s(l);return a.name&&(u.name=a.name),Ci(u,a),t.associations.set(u,{materials:e}),a.extensions&&ta(r,u,a),u})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(l){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return n0(o,l,t)})}let s=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],h=_S(c),u=r[h];if(u)s.push(u.promise);else{let d;c.extensions&&c.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=n0(new rt,c,t),c.mode===jn.TRIANGLE_STRIP?d=d.then(p=>Yd(p,Lo)):c.mode===jn.TRIANGLE_FAN&&(d=d.then(p=>Yd(p,cs))),r[h]={primitive:c,promise:d},s.push(d)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,l=[];for(let o=0,c=s.length;o<c;o++){let h=s[o].material===void 0?fS(this.cache):this.getDependency("material",s[o].material);l.push(h)}return l.push(t.loadGeometries(s)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),h=o[o.length-1],u=[];for(let p=0,f=h.length;p<f;p++){let _=h[p],g=s[p],m,v=c[p];if(g.mode===jn.TRIANGLES||g.mode===jn.TRIANGLE_STRIP||g.mode===jn.TRIANGLE_FAN||g.mode===void 0){let b=a.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");b&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=b&&x?new eo(_,v):new tt(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===jn.LINES)m=new $i(_,v);else if(g.mode===jn.LINE_STRIP)m=new jr(_,v);else if(g.mode===jn.LINE_LOOP)m=new ro(_,v);else if(g.mode===jn.POINTS)m=new ao(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&gS(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),Ci(m,a),g.extensions&&ta(r,m,g),t.assignFinalMaterial(m),u.push(m)}for(let p=0,f=u.length;p<f;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return a.extensions&&ta(r,u[0],a),u[0];let d=new Mn;a.extensions&&ta(r,d,a),t.associations.set(d,{meshes:e});for(let p=0,f=u.length;p<f;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ut(Vn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Kr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,l=[],o=[];for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u){l.push(u);let d=new Fe;a!==null&&d.fromArray(a.array,c*16),o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new to(l,o)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],l=[],o=[],c=[],h=[];for(let u=0,d=r.channels.length;u<d;u++){let p=r.channels[u],f=r.samplers[p.sampler],_=p.target,g=_.node,m=r.parameters!==void 0?r.parameters[f.input]:f.input,v=r.parameters!==void 0?r.parameters[f.output]:f.output;_.node!==void 0&&(s.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",v)),c.push(f),h.push(_))}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],f=u[2],_=u[3],g=u[4],m=[];for(let b=0,x=d.length;b<x;b++){let M=d[b],y=p[b],S=f[b],P=_[b],D=g[b];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let R=n._createAnimationTracks(M,y,S,P,D);if(R)for(let z=0;z<R.length;z++)m.push(R[z])}let v=new Ya(a,void 0,m);return Ci(v,r),v})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(l){if(l.isMesh)for(let o=0,c=r.weights.length;o<c;o++)l.morphTargetInfluences[o]=r.weights[o]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],l=r.children||[];for(let c=0,h=l.length;c<h;c++)s.push(n.getDependency("node",l[c]));let o=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),o]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,bS)});for(let p=0,f=u.length;p<f;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){let p=h.userData.pivot,f=u[0];h.pivot=new w().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],f.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",l=[],o=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),a.camera!==void 0&&l.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let h;if(a.isBone===!0?h=new ka:c.length>1?h=new Mn:c.length===1?h=c[0]:h=new Et,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=s),Ci(h,a),a.extensions&&ta(n,h,a),a.matrix!==void 0){let u=new Fe;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let u=r.associations.get(h);r.associations.set(h,{...u})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new Mn;n.name&&(a.name=r.createUniqueName(n.name)),Ci(a,n),n.extensions&&ta(t,a,n);let s=n.nodes||[],l=[];for(let o=0,c=s.length;o<c;o++)l.push(r.getDependency("node",s[o]));return Promise.all(l).then(function(o){for(let h=0,u=o.length;h<u;h++){let d=o[h];d.parent!==null?a.add($g(d)):a.add(d)}let c=h=>{let u=new Map;for(let[d,p]of r.associations)(d instanceof fn||d instanceof Gt)&&u.set(d,p);return h.traverse(d=>{let p=r.associations.get(d);p!=null&&u.set(d,p)}),u};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],l=e.name?e.name:e.uuid,o=[];function c(p){p.morphTargetInfluences&&o.push(p.name?p.name:p.uuid)}wr[a.path]===wr.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(l);let h;switch(wr[a.path]){case wr.weights:h=Qi;break;case wr.rotation:h=yi;break;case wr.translation:case wr.scale:h=er;break;default:n.itemSize===1?h=Qi:h=er;break}let u=r.interpolation!==void 0?pS[r.interpolation]:zc,d=this._getArrayFromAccessor(n);for(let p=0,f=o.length;p<f;p++){let _=new h(o[p]+"."+wr[a.path],t.array,d,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),s.push(_)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Sp(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof yi?yp:Jc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xS(i,e,t){let n=e.attributes,r=new _t;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(r.set(new w(o[0],o[1],o[2]),new w(c[0],c[1],c[2])),l.normalized){let h=Sp(ps[l.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let l=new w,o=new w;for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(o.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),o.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),o.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){let _=Sp(ps[d.componentType]);o.multiplyScalar(_)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}i.boundingBox=r;let s=new pn;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function n0(i,e,t){let n=e.attributes,r=[];function a(s,l){return t.getDependency("accessor",s).then(function(o){i.setAttribute(l,o)})}for(let s in n){let l=Mp[s]||s.toLowerCase();l in i.attributes||r.push(a(n[s],l))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});r.push(s)}return Je.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),Ci(i,e),xS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?mS(i,e.targets,t):i})}var r0={type:"change"},wp={type:"start"},s0={type:"end"},$c=new vi,a0=new dn,yS=Math.cos(70*Vn.DEG2RAD),jt=new w,wn=2*Math.PI,ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Tp=1e-6,Zc=class extends wo{constructor(e,t=null){super(e,t),this.state=ot.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:yr.ROTATE,MIDDLE:yr.DOLLY,RIGHT:yr.PAN},this.touches={ONE:Mr.ROTATE,TWO:Mr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new Tt,this._lastTargetPosition=new w,this._quat=new Tt().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ts,this._sphericalDelta=new ts,this._scale=1,this._panOffset=new w,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new w,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=SS.bind(this),this._onPointerDown=MS.bind(this),this._onPointerUp=ES.bind(this),this._onContextMenu=LS.bind(this),this._onMouseWheel=AS.bind(this),this._onKeyDown=RS.bind(this),this._onTouchStart=CS.bind(this),this._onTouchMove=PS.bind(this),this._onMouseDown=TS.bind(this),this._onMouseMove=wS.bind(this),this._interceptControlDown=DS.bind(this),this._interceptControlUp=IS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ot.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(r0),this.update(),this.state=ot.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=wn:n>Math.PI&&(n-=wn),r<-Math.PI?r+=wn:r>Math.PI&&(r-=wn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let l=jt.length();s=this._clampDistance(l*this._scale);let o=l-s;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),a=!!o}else if(this.object.isOrthographicCamera){let l=new w(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=o!==this.object.zoom;let c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),s=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):($c.origin.copy(this.object.position),$c.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($c.direction))<yS?this.object.lookAt(this.target):(a0.setFromNormalAndCoplanarPoint(this.object.up,this.target),$c.intersectPlane(a0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Tp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Tp||this._lastTargetPosition.distanceToSquared(this.target)>Tp?(this.dispatchEvent(r0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?wn/60*this.autoRotateSpeed*e:wn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;jt.copy(r).sub(this.target);let a=jt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top,s=n.width,l=n.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(s,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function MS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function SS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ES(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(s0),this.state=ot.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function TS(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case yr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ot.DOLLY;break;case yr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ot.ROTATE}break;case yr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ot.PAN}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(wp)}function wS(i){switch(this.state){case ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function AS(i){this.enabled===!1||this.enableZoom===!1||this.state!==ot.NONE||(i.preventDefault(),this.dispatchEvent(wp),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(s0))}function RS(i){this.enabled!==!1&&this._handleKeyDown(i)}function CS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Mr.ROTATE:if(this.enableRotate===!1){this.state=ot.NONE;break}this._handleTouchStartRotate(i),this.state=ot.TOUCH_ROTATE;break;case Mr.PAN:if(this.enablePan===!1){this.state=ot.NONE;break}this._handleTouchStartPan(i),this.state=ot.TOUCH_PAN;break;default:this.state=ot.NONE}break;case 2:switch(this.touches.TWO){case Mr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ot.TOUCH_DOLLY_PAN;break;case Mr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ot.TOUCH_DOLLY_ROTATE;break;default:this.state=ot.NONE}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(wp)}function PS(i){switch(this._trackPointer(i),this.state){case ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ot.NONE}}function LS(i){this.enabled!==!1&&i.preventDefault()}function DS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function IS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var NS=[new w(0,1,0),new w(1,.35,0).normalize(),new w(-.3,.4,1).normalize()],OS=["#vistas",".barra","#pasos","#b-sonido"],FS=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],o0=["#pasos"];function l0({camara:i,controles:e,lienzo:t,mallas:n,lejos:r,volver:a,activo:s=()=>!0,libre:l=()=>!0,margen:o=1.25,pegado:c=.028,marco:h=!1,cambio:u=()=>{}}){let d={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function p(){let V=t.getBoundingClientRect();if(!V.width||!V.height)return null;let J=Ee=>{let ve=document.querySelector(Ee);if(!ve||ve.hidden||ve.closest("[hidden]"))return null;let ee=ve.getBoundingClientRect(),de=V.left+V.width*.3,I=V.right-V.width*.3;return ee.width&&ee.height&&ee.right>de&&ee.left<I&&ee.bottom>V.top&&ee.top<V.bottom?ee:null},se=V.top+V.height*.5,pe=Ee=>(Ee.top+Ee.bottom)/2,ue=Ee=>{let ve=0,ee=V.height;for(let de of OS){let I=o0.includes(de);if(I&&!Ee)continue;let $=J(de);$&&(I?pe($)<se:$.top-V.top<V.height*.5)&&(ve=Math.max(ve,$.bottom-V.top+6))}for(let de of FS){let I=o0.includes(de);if(I&&!Ee)continue;let $=J(de);$&&(I?pe($)>=se:$.bottom-V.top>V.height*.5)&&(ee=Math.min(ee,$.top-V.top-6))}return{a:ve,b:ee}},fe=ue(!0);return fe.b-fe.a<V.height*.3&&(fe=ue(!1)),fe.b-fe.a<V.height*.3?{a:0,b:V.height}:fe}function f(){let V=t.clientWidth,J=t.clientHeight;if(!(!V||!J)){if(d.a<=.5&&Math.abs(d.b-J)<=.5)i.clearViewOffset(),i.aspect=V/J,d.puesto=!1;else{let se=Math.max(1,d.b-d.a);i.aspect=V/se,i.setViewOffset(V,se,0,-d.a,V,J),d.puesto=!0}d.aspecto=i.aspect,i.updateProjectionMatrix(),u()}}function _(V){if(V-d.t>160){d.t=V;let ue=p();ue&&(d.b||(d.a=ue.a,d.b=ue.b),d.ta=ue.a,d.tb=ue.b)}let J=(ue,fe)=>Math.abs(ue-fe)<.5,se=J(d.a,d.ta)?d.ta:d.a+(d.ta-d.a)*.22,pe=J(d.b,d.tb)?d.tb:d.b+(d.tb-d.b)*.22;(se!==d.a||pe!==d.b||Math.abs(i.aspect-d.aspecto)>1e-6)&&(d.a=se,d.b=pe,f())}function g(){d.a=0,d.b=0,d.t=-1e9,d.puesto&&(i.clearViewOffset(),d.puesto=!1)}let m=new Si,v=new w,b=new w,x=new _t,M={rescates:0,dobles:0},y=!1,S=0,P=0,D=-1e9,R=new w(1e9,0,0);function z(){e.maxDistance=Math.max(e.minDistance*2,r()*o)}function O(V,J,se){b.subVectors(J,V);let pe=b.length();return m.set(V,b.divideScalar(pe)),m.near=0,m.far=pe,m.intersectObjects(se,!1).length}function L(V=n(),J=i.position){if(!V.length)return!1;for(let se of NS)if(v.copy(J).addScaledVector(se,4),O(v,J,V)<=O(J,v,V))return!1;return!0}function G(V=n()){return V.length?(i.getWorldDirection(b),m.set(i.position,b),m.near=0,m.far=c,m.intersectObjects(V,!1).length>0):!1}function q(){let V=n(),J=new _t,se=new w,pe=new Si,ue={dentro:null,pegada:null};for(let fe of V){if(J.setFromObject(fe),J.isEmpty())continue;let Ee=J.max.x-J.min.x>.03&&J.max.z-J.min.z>.03;J.getCenter(se),pe.set(se.clone().setY(J.max.y+.05),new w(0,-1,0));let ve=pe.intersectObject(fe,!1)[0];pe.set(se.clone().setY(J.min.y-.05),new w(0,1,0));let ee=pe.intersectObject(fe,!1)[0];if(ve){if(!ue.pegada&&Ee&&(ue.pegada={p:[ve.point.x+5e-4,ve.point.y+.012,ve.point.z],t:[ve.point.x,ve.point.y-.2,ve.point.z]}),!ue.dentro&&ee&&ve.point.y-ee.point.y>.004){let de=ve.point.clone().lerp(ee.point,.5);L(V,de)&&(ue.dentro={p:de.toArray(),t:[de.x+.1,de.y-.08,de.z+.08]})}if(ue.dentro&&ue.pegada)break}}return ue}let X=(V,J)=>!!l({clientX:V,clientY:J}),U=()=>i.position.distanceTo(e.target);function W(V){if(h&&_(V),e.enablePan&&V-D>2e3){D=V,x.makeEmpty();for(let se of n())x.expandByObject(se)}if(e.enablePan&&!x.isEmpty()&&e.target.clamp(x.min,x.max),y||!s()||V-S<220||(S=V,R.distanceToSquared(i.position)<1e-10&&!P))return;R.copy(i.position);let J=n();L(J)||G(J)?++P>=2&&(P=0,M.rescates++,a()):P=0}e.addEventListener("start",()=>{y=!0}),e.addEventListener("end",()=>{y=!1,R.set(1e9,0,0)});let ae=new Set,he=null,me=null;t.addEventListener("pointerdown",V=>{ae.add(V.pointerId),he=ae.size===1?{x:V.clientX,y:V.clientY,t:performance.now(),id:V.pointerId}:null,ae.size>1&&(me=null)});let Y=V=>{ae.delete(V.pointerId),he?.id===V.pointerId&&(he=null)};return t.addEventListener("pointercancel",Y),t.addEventListener("pointerup",V=>{let J=he;Y(V);let se=performance.now();if(!J||J.id!==V.pointerId||se-J.t>300||Math.hypot(V.clientX-J.x,V.clientY-J.y)>10){me=null;return}if(me&&se-me.t<380&&Math.hypot(V.clientX-me.x,V.clientY-me.y)<36){me=null,l(V)&&setTimeout(()=>{s()!==!1&&(M.dobles++,a())},0);return}me=l(V)?{x:V.clientX,y:V.clientY,t:se}:null}),z(),Object.assign(M,{limites:z,revisar:W,sinMarco:g,dentro:L,pegada:G,posesDePrueba:q,libreEn:X,distancia:U,marco:()=>({a:d.a,b:d.b}),medirMarco:p})}function c0(i){let e=i.object,t=e.position.clone(),n=i.target.clone(),r=i.enableDamping;i.enableDamping=!1,i.update(),e.position.copy(t),i.target.copy(n),i.update(),e.lookAt(n),i.enableDamping=r}var EC=new Ut;function h0({contenedor:i,camara:e,lienzo:t}){let n=document.createElement("div");n.className="kit-senal",n.hidden=!0,n.setAttribute("aria-hidden","true"),n.innerHTML='<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>',i.appendChild(n);let r=new w,a=[],s=[],l=null,o=null,c=0;function h(_){o=null,cancelAnimationFrame(c),delete n.dataset.viaja,l=_&&_.length?_:null,l||(n.hidden=!0)}function u(_){let g=typeof _=="function"?_():_;if(!g)return null;if(g.getBoundingClientRect){if(g.hidden||g.closest?.("[hidden]"))return null;let m=g.getBoundingClientRect();return m.width||m.height?{x:m.left+m.width/2,y:m.top}:null}return Number.isFinite(g.x)&&Number.isFinite(g.y)?g:null}function d(_,{hacia:g=null,ciclo:m=1700}={}){if(l=null,cancelAnimationFrame(c),o=_?{que:_,hacia:g,ciclo:m,t0:performance.now()}:null,!o){n.hidden=!0,delete n.dataset.viaja;return}n.dataset.viaja=g?"1":"0";let v=()=>{o&&(p(),c=requestAnimationFrame(v))};v()}function p(_=performance.now()){let g=u(o.que),m=o.hacia?u(o.hacia):null;if(!g){n.hidden=!0;return}let v=g.x,b=g.y-6;if(m){let y=(_-o.t0)%o.ciclo/o.ciclo,S=Math.min(1,Math.max(0,(y-.15)/.6)),P=S*S*(3-2*S);v=g.x+(m.x-g.x)*P,b=g.y-6+(m.y-g.y)*P}let x=(n.parentElement||i).getBoundingClientRect(),M=22;v=Math.min(x.right-M,Math.max(x.left+M,v)),b=Math.min(x.bottom-4,Math.max(x.top+50,b)),n.hidden=!1,n.style.left=`${v-x.left}px`,n.style.top=`${b-x.top}px`,n.style.setProperty("--giro","0deg")}function f(){if(o){p();return}if(!l||!e||!t){n.hidden=!0;return}a.length=0;for(let R of l)R.traverse(z=>{var G;let O=z.geometry;if(!O?.attributes?.position)return;O.boundingBox||O.computeBoundingBox();let L=O.boundingBox;if(!L.isEmpty()){z.updateWorldMatrix(!0,!1);for(let q=0;q<8;q++){let X=s[G=a.length]||(s[G]=new w);a.push(X.set(q&1?L.max.x:L.min.x,q&2?L.max.y:L.min.y,q&4?L.max.z:L.min.z).applyMatrix4(z.matrixWorld))}}});if(!a.length){n.hidden=!0;return}let _=t.getBoundingClientRect(),g=(n.parentElement||i).getBoundingClientRect();if(!_.width||!_.height){n.hidden=!0;return}let m=1/0,v=-1/0,b=1/0,x=-1/0,M=0;for(let R of a){if(r.copy(R).project(e),r.z>1){M++;continue}let z=(r.x+1)/2*_.width,O=(1-r.y)/2*_.height;m=Math.min(m,z),v=Math.max(v,z),b=Math.min(b,O),x=Math.max(x,O)}if(M===a.length){n.hidden=!0;return}let y=(m+v)/2,S=Math.max(b-10,(b+x)/2-24),P=0,D=30;if(y<D||y>_.width-D||S<D+26||S>_.height-D){let R=_.width/2,z=_.height/2,O=Math.min(_.width-D,Math.max(D,y)),L=Math.min(_.height-D,Math.max(D+26,S));(O!==y||L!==S+0)&&(P=Math.atan2(S-z,y-R)*180/Math.PI-90),y=O,S=L}n.hidden=!1,n.style.left=`${_.left-g.left+y}px`,n.style.top=`${_.top-g.top+S}px`,n.style.setProperty("--giro",`${P}deg`)}return{apuntar:h,apuntar2D:d,colocar:f,el:n,en2D:()=>!!o}}var US={girar:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><ellipse class="tenue" cx="120" cy="52" rx="62" ry="20"/><rect class="tenue" x="104" y="20" width="32" height="44" rx="6"/><path d="M52 40c-10 8-10 20 2 28M48 62l6 7 8-5"/><path d="M188 40c10 8 10 20-2 28M192 62l-6 7-8-5"/></svg>',mover:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><circle class="tenue" cx="120" cy="48" r="30"/><path class="tenue" d="M120 18v12M120 66v12M90 48h12M138 48h12"/><path d="M160 20a44 44 0 0 1 0 56M166 68l-7 9-9-6"/><path d="M118 52v-16a5 5 0 0 1 10 0v14l10 3c4 1 6 4 5 8l-3 13h-20l-9-14c-2-4 3-8 7-5z"/></svg>',guia:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><rect class="tenue" x="40" y="14" width="160" height="44" rx="10"/><path class="tenue" d="M56 30h90M56 42h60"/><path d="M120 62v14M112 70l8 9 8-9"/><circle cx="120" cy="88" r="4"/></svg>'};function u0({clave:i,tarjetas:e,pieza:t="una perilla",alCerrar:n}={}){let r=new URLSearchParams(location.search);if(!(r.get("bienvenida")==="1")){if(r.has("captura")||r.get("bienvenida")==="0")return n?.(!1),null;try{if(localStorage.getItem(i))return n?.(!1),null}catch{}}let s=e||[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se mueve con tu mano",texto:`Pon el dedo sobre ${t} y arrástralo: se mueve como en el de verdad.`},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}],l=document.createElement("section");l.className="kit-bienvenida",l.id="bienvenida",l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-labelledby","bienvenida-titulo"),l.innerHTML=`<div class="kit-bienvenida-panel"><div id="bienvenida-dibujo"></div><p class="kit-bienvenida-num" id="bienvenida-num"></p>
    <h2 id="bienvenida-titulo"></h2><p class="kit-bienvenida-texto" id="bienvenida-texto"></p>
    <div class="kit-bienvenida-botones"><button type="button" class="boton" id="bienvenida-saltar">Saltar</button>
    <button type="button" class="boton principal" id="bienvenida-sig">Siguiente</button></div></div>`,document.body.appendChild(l);let o=d=>l.querySelector("#"+d),c=0,h=()=>{let d=s[c];o("bienvenida-dibujo").innerHTML=US[d.dibujo]||"",o("bienvenida-num").textContent=`${c+1} de ${s.length}`,o("bienvenida-titulo").textContent=d.titulo,o("bienvenida-texto").textContent=d.texto,o("bienvenida-sig").textContent=c===s.length-1?"Empezar":"Siguiente",o("bienvenida-saltar").hidden=c===s.length-1},u=d=>{l.remove();try{localStorage.setItem(i,"1")}catch{}n?.(d)};return o("bienvenida-sig").addEventListener("click",()=>{c===s.length-1?u(!0):(c++,h())}),o("bienvenida-saltar").addEventListener("click",()=>u(!1)),l.addEventListener("keydown",d=>{d.key==="Escape"&&u(!1)}),h(),o("bienvenida-sig").focus(),{cerrar:u,el:l}}var d0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?l(e):l(i),a,s=WebAssembly.instantiate(r,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function l(m){for(var v=new Uint8Array(m.length),b=0;b<m.length;++b){var x=m.charCodeAt(b);v[b]=x>96?x-97:x>64?x-39:x+4}for(var M=0,b=0;b<m.length;++b)v[M++]=v[b]<60?n[v[b]]:(v[b]-60)*64+v[++b];return v.buffer.slice(0,M)}function o(m,v,b,x,M,y,S){var P=m.exports.sbrk,D=x+3&-4,R=P(D*M),z=P(y.length),O=new Uint8Array(m.exports.memory.buffer);O.set(y,z);var L=v(R,x,M,z,y.length);if(L==0&&S&&S(R,D,M),b.set(O.subarray(R,R+x*M)),P(R-P(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(b){var x=b.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function f(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+o.toString()+g.toString(),b=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(b),M=u.length;M<m;++M)u[M]=p(x);for(var M=m;M<u.length;++M)u[M].object.postMessage({});u.length=m,URL.revokeObjectURL(x)}function _(m,v,b,x,M){for(var y=u[0],S=1;S<u.length;++S)u[S].pending<y.pending&&(y=u[S]);return new Promise(function(P,D){var R=new Uint8Array(b),z=++d;y.pending+=m,y.requests[z]={resolve:P,reject:D},y.object.postMessage({id:z,count:m,size:v,source:R,mode:x,filter:M},[R.buffer])})}function g(m){var v=m.data;self.ready.then(function(b){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);o(b,b.exports[v.mode],x,v.count,v.size,v.source,b.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:s,supported:!0,useWorkers:function(m){f(m)},decodeVertexBuffer:function(m,v,b,x,M){o(a,a.exports.meshopt_decodeVertexBuffer,m,v,b,x,a.exports[c[M]])},decodeIndexBuffer:function(m,v,b,x){o(a,a.exports.meshopt_decodeIndexBuffer,m,v,b,x)},decodeIndexSequence:function(m,v,b,x){o(a,a.exports.meshopt_decodeIndexSequence,m,v,b,x)},decodeGltfBuffer:function(m,v,b,x,M,y){o(a,a.exports[h[M]],m,v,b,x,a.exports[c[y]])},decodeGltfBufferAsync:function(m,v,b,x,M){return u.length>0?_(m,v,b,h[x],c[M]):s.then(function(){var y=new Uint8Array(m*v);return o(a,a.exports[h[x]],y,m,v,b,a.exports[c[M]]),y})}}})();var BS=`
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
}`,kS=`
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
}`,f0=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,m0=`
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;var zS=`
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
}`,GS=`
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`,HS={value:0},Uo={value:new w},Rp={value:0},Ap=new Map,CC=new Le("#fff3c4"),VS=new Le("#c9c2ae"),jS={led:null};function WS(i){let e=new Le("#"+i),t={};return e.getHSL(t,En),new Le().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,En)}var p0=!1;var qS={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function na(i){let e=i.userData||{},t=e.cv_tipo||"toon",n=e.cv_hex||"888888";if(Ap.has(i.name))return Ap.get(i.name);let r;if(t==="flama"||t==="luz")r=new mn({vertexShader:zS,fragmentShader:GS,transparent:!0,depthWrite:!1,blending:Ei,side:Qt,uniforms:{uColor:{value:new Le("#"+n)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:HS,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new Bt({color:"#"+n}),t==="led"&&(jS.led=r,r.color.copy(VS));else{let a=n==="2B2D33",s=n==="FFF4D6";r=new mn({vertexShader:BS,fragmentShader:kS,uniforms:{uColor:{value:new Le("#"+n)},uSol:Uo,uSombra:{value:new w(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:Rp,...p0?{uPapel:{value:t==="toon"?qS[n]??.2:0}}:{}},...p0?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:Qt})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=n,Ap.set(i.name,r),r}function Ar(i,e,t=null){let n=new tt(i.geometry,t||new mn({vertexShader:f0,fragmentShader:m0,side:Zt,uniforms:{uGrosor:{value:e},uColor:{value:WS(i.material.userData.hex)}}}));return n.raycast=()=>{},t||(n.userData.cvContorno=!0),i.add(n),n}function Qc(i="#a8323e"){return new mn({vertexShader:f0,fragmentShader:m0,side:Zt,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Le(i)}}})}var Ne=null,Pi=null,ko=null,x0=null,Bo=null,Nn=!1,XS=!1,y0="codice-volumen",Rr=(()=>{try{let i=parseFloat(localStorage.getItem(y0));return i>=0&&i<=1?i:.6}catch{return .6}})(),nh=()=>Rr,M0=i=>i*i*1.1;function KS(i){Rr=Math.min(1,Math.max(0,i));try{localStorage.setItem(y0,String(Rr))}catch{}ko&&ko.gain.setTargetAtTime(M0(Rr),Ne.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(Rr*100)&&(e.value=Math.round(Rr*100))}var aa=()=>Nn;function S0(){if(!Ne){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Ne=new i,Pi=Ne.createGain(),Pi.gain.value=0;let e=Ne.createBiquadFilter(),t=Ne.createBiquadFilter(),n=Ne.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,ko=Ne.createGain(),ko.gain.value=M0(Rr),Pi.connect(e).connect(t).connect(n).connect(ko).connect(Ne.destination);let r=Ne.sampleRate,a=Ne.createBuffer(1,r,r),s=a.getChannelData(0);for(let l=0;l<r;l++)s[l]=Math.random()*2-1;x0=a}Nn=!Nn,Nn&&(Ne.resume?.(),QS()),Pi.gain.setTargetAtTime(Nn?1:0,Ne.currentTime,.015),tE();for(let i of Object.keys(ms))Pp(i);return Nn}var YS=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),JS=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],eh={},ms={},th={},$S=.2;function ZS(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,$S/n):1}var g0=!1;function QS(){if(!(g0||!Ne)){g0=!0;for(let i of JS)fetch(new URL(i+".mp3",YS)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Ne.decodeAudioData(e,t,n))).then(e=>{eh[i]=e,th[i]=ZS(e),(window.__sonidosReales||(window.__sonidosReales=[])).push(i);for(let t of Object.keys(ms))Pp(t)}).catch(()=>{})}}function rr(i,{gan:e=1,tono:t=1,desde:n=0,dur:r=0,cuando:a=0}={}){let s=eh[i];if(!s)return!1;if(Cr>=E0)return!0;e*=th[i]||1;let l=Ne.currentTime+a,o=Ne.createBufferSource(),c=Ne.createGain();return o.buffer=s,o.playbackRate.value=t,Cr++,o.onended=()=>{Cr--},r?(c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(e,l+.04),c.gain.setValueAtTime(e,l+r-.08),c.gain.linearRampToValueAtTime(1e-4,l+r)):c.gain.value=e,o.connect(c).connect(Pi),r?o.start(l,n,r+.02):o.start(l,n),!0}function ih(i,e,t=1){let n=ms[i]||(ms[i]={on:!1,vol:1,nodo:null});n.on===!!e&&n.vol===t||(n.on=!!e,n.vol=t,Pp(i))}function Pp(i){let e=ms[i];if(!e||!Ne)return;let t=Nn&&e.on&&eh[i];if(t&&!e.nodo){let n=Ne.createBufferSource(),r=Ne.createGain(),a=eh[i];n.buffer=a,n.loop=!0,n.loopStart=.15,n.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,Ne.currentTime),r.gain.setTargetAtTime(e.vol*.6*(th[i]||1),Ne.currentTime,.12),n.connect(r).connect(Pi),n.start(0,.15),e.nodo={f:n,g:r},_n("bucle:"+i)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(th[i]||1),Ne.currentTime,.12);else if(!t&&e.nodo){let{f:n,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,Ne.currentTime,.08),n.stop(Ne.currentTime+.5)}}function _n(i){(window.__sonidos||(window.__sonidos=[])).push(i)}var E0=8,_0={},Cr=0;function eE(i,e){let t=performance.now();return t-(_0[i]??-1e9)<e?!1:(_0[i]=t,!0)}function on(i,{f:e=2e3,q:t=3,dur:n=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=Ne.createBufferSource(),l=Ne.createBiquadFilter(),o=Ne.createGain();s.buffer=x0,l.type=a,l.frequency.value=e,l.Q.value=t,o.gain.setValueAtTime(r,i),o.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(l).connect(o).connect(Pi),Cr++,s.onended=()=>{Cr--},s.start(i,Math.random()*.5,n+.02)}function ia(i,{f:e=800,dur:t=.06,gan:n=.2,forma:r="sine"}={}){let a=Ne.createOscillator(),s=Ne.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(n,i),s.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(s).connect(Pi),Cr++,a.onended=()=>{Cr--},a.start(i),a.stop(i+t+.02)}var An=(i,e=90)=>Nn&&Ne&&Ne.state!=="closed"&&Cr<E0&&eE(i,e),On={revolver(){if(!An("revolver",150)||(_n("revolver"),rr("clic",{gan:.8,tono:.8})))return;let i=Ne.currentTime;on(i,{f:2600,q:5,dur:.025,gan:.55}),ia(i,{f:950,dur:.045,gan:.18,forma:"triangle"}),on(i+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(i=.5){if(!An("trinquete",45)||(_n("trinquete"),rr("perilla",{gan:.2+.25*Math.min(1,i),tono:.92+Math.random()*.16})))return;let e=Ne.currentTime;on(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,i)})},interruptor(){if(!An("interruptor",90)||(_n("interruptor"),rr("interruptor",{gan:.8})))return;let i=Ne.currentTime;on(i,{f:1800,q:2,dur:.02,gan:.5}),ia(i,{f:180,dur:.05,gan:.25}),on(i+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!An("pinza",120)||(_n("pinza"),rr("clic",{gan:.6,tono:1.15})))return;let i=Ne.currentTime;on(i,{f:3e3,q:4,dur:.02,gan:.5}),ia(i,{f:1250,dur:.07,gan:.12,forma:"triangle"}),on(i+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!An("vidrio",200)||(_n("vidrio"),rr("vidrio",{gan:.6})))return;let i=Ne.currentTime;on(i,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,n]of[[2390,.06,.35],[3710,.035,.25]])ia(i+.003,{f:e,dur:n,gan:t});on(i+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!An("crujido",500))return;_n("crujido");let i=Ne.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;on(i+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}ia(i,{f:2400,dur:.18,gan:.03})},pesa(){if(!An("pesa",90)||(_n("pesa"),rr("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let i=Ne.currentTime;on(i,{f:1500,q:4,dur:.018,gan:.45}),ia(i,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(i=.6){if(!An("tope",120))return;_n("tope");let e=Ne.currentTime;on(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,i),tipo:"lowpass"}),ia(e,{f:140,dur:.07,gan:.2*Math.min(1,i)})},gota(i=.5){if(!An("gota",70))return;_n("gota");let e=Ne.currentTime,t=Ne.createOscillator(),n=Ne.createGain(),r=900+900*i;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.18,e+.005),n.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(n).connect(Pi),t.start(e),t.stop(e+.09)},verter(i=.5){if(!An("verter",100)||(_n("verter"),rr("agua",{gan:.25+.35*Math.min(1,i),desde:.3+Math.random()*1.6,dur:.32})))return;let e=Ne.currentTime,t=Math.min(1,i);on(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!An("hervor",250))return;_n("hervor");let i=Ne.currentTime;for(let e=0;e<3;e++)on(i+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(An("servir",1200)&&(_n("servir"),!rr("agua",{gan:.6,desde:.25,dur:1.4})))for(let i=0;i<6;i++)on(Ne.currentTime+i*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!An("vertido",400))return;_n("vertido");let i=Ne.currentTime;on(i,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function tE(){if(!Ne)return;let i=Nn&&XS;if(i&&!Bo){let e=Ne.createOscillator(),t=Ne.createOscillator(),n=Ne.createBiquadFilter(),r=Ne.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,n.type="lowpass",n.frequency.value=420,r.gain.setValueAtTime(0,Ne.currentTime),r.gain.linearRampToValueAtTime(.012,Ne.currentTime+.3),e.connect(n),t.connect(n),n.connect(r).connect(Pi),e.start(),t.start(),Bo={o:e,o2:t,g:r},_n("zumbido")}else if(!i&&Bo){let e=Bo,t=Ne.currentTime;Bo=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function ln(i=10){(window.__vibraciones||(window.__vibraciones=[])).push(i);try{navigator.vibrate?.(i)}catch{}}var fs=!1,v0=0;function ra(i){fs=i,clearTimeout(v0),i&&(v0=setTimeout(()=>ra(!1),6e3)),Cp()}function Cp(){let i=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!i||!e)return;let t=Nn&&fs&&!i.hidden;if(e.hidden=!t,!t)return;let n=i.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,n.right-r)))}px`}function b0(){let i=document.getElementById("b-sonido");if(!i||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),n=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",n.type="range",n.id="volumen",n.min="0",n.max="100",n.step="5",n.value=String(Math.round(Rr*100)),n.setAttribute("aria-label","Volumen del sonido"),n.addEventListener("input",()=>{KS(+n.value/100),ra(!0)}),n.addEventListener("change",()=>{An("prueba-volumen",250)&&rr("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>i.click()),e.append(t,n,r),i.after(e),i.addEventListener("click",a=>{if(Nn&&!fs){a.stopImmediatePropagation(),a.preventDefault(),ra(!0);return}if(Nn&&fs){ra(!1);return}setTimeout(()=>ra(Nn),0)},!0),addEventListener("pointerdown",a=>{fs&&!e.contains(a.target)&&!i.contains(a.target)&&ra(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&fs&&ra(!1)}),new MutationObserver(Cp).observe(i,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",Cp)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",b0):b0());var nE=new URL("./",new URL("../../sonidos-piezas/sonidos.js",import.meta.url).href),iE=.2,Fn=null,zo=null,T0=new Set,Dp=new Set,Lp={},A0={},w0={},rE=i=>i*i*1.1;function aE(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,iE/n):1}function sE(){for(let i of Dp)T0.has(i)||(T0.add(i),fetch(new URL(i+".mp3",nE)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Fn.decodeAudioData(e,t,n))).then(e=>{Lp[i]=e,A0[i]=aE(e),(window.__sonidosPiezas||(window.__sonidosPiezas=[])).push(i)}).catch(()=>{}))}function R0(){if(!aa())return!1;if(!Fn){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Fn=new i;let e=Fn.createBiquadFilter(),t=Fn.createBiquadFilter(),n=Fn.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,zo=Fn.createGain(),e.connect(t).connect(n).connect(zo).connect(Fn.destination),zo.entrada=e}return Fn.state==="suspended"&&Fn.resume?.(),zo.gain.setTargetAtTime(rE(nh()),Fn.currentTime,.03),sE(),!0}function C0(i){for(let t of i)Dp.add(t);let e=()=>{R0()&&removeEventListener("pointerdown",e,!0)};addEventListener("pointerdown",e,!0)}function Ip(i,{gan:e=1,tono:t=1,ms:n=120}={}){let r=performance.now();if(r-(w0[i]??-1e9)<n||(w0[i]=r,(window.__sonidos||(window.__sonidos=[])).push("pieza:"+i),Dp.add(i),!R0()||!Lp[i]))return;let a=Fn.createBufferSource(),s=Fn.createGain();a.buffer=Lp[i],a.playbackRate.value=t,s.gain.value=e*(A0[i]||1),a.connect(s).connect(zo.entrada),a.start()}var P0={abs:Math.abs,min:Math.min,max:Math.max,piso:(i,e=1)=>Math.floor(i/e+1e-9)*e,limitar:(i,e,t)=>Math.min(t,Math.max(e,i))},oE=new Set(["y","o","no"]),L0="A-Za-z_áéíóúñÁÉÍÓÚÑ",Np=`\\w${L0.slice(7)}`,lE=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${Np}])|(?![${Np}.]))|([${L0}\\d][${Np}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`,"y");function cE(i){let e=[],t=lE,n,r=0;for(i=i.trim();r<i.length;){if(t.lastIndex=r,n=t.exec(i),!n||n[0].length===0)return null;for(n[1]!==void 0?e.push({n:+n[1]}):n[2]!==void 0?e.push(oE.has(n[2])?{p:n[2]}:{id:n[2]}):e.push({op:n[3]==="−"?"-":n[3]==="×"?"*":n[3]}),r=t.lastIndex;r<i.length&&/\s/.test(i[r]);)r++}return e}function gs(i){if(typeof i!="string")return null;let e=cE(i);if(!e||!e.length)return null;let t=0,n=!1,r=()=>e[t],a=(g,m)=>e[t]&&e[t][g]===m;function s(){let g=l();for(;a("p","o");){t++;let m=l(),v=g;g=b=>v(b)||m(b)}return g}function l(){let g=o();for(;a("p","y");){t++;let m=o(),v=g;g=b=>v(b)&&m(b)}return g}function o(){let g=c();if(!a("id","durante"))return g;t++;let m=e[t++],v=m?.id&&/^(\d+(?:\.\d+)?)s$/.exec(m.id);if(v)m={n:+v[1]};else{if(!m||m.n===void 0||!a("id","s"))throw 0;t++}n=!0;let b=null;return x=>{let M=x.__t??globalThis.performance.now();return g(x)?(b??(b=M),M-b>=m.n*1e3):(b=null,!1)}}function c(){if(a("p","no")){t++;let g=c();return m=>!g(m)}return h()}function h(){let g=d(),m=r();if(a("id","entre")){t++;let v=d();if(!a("p","y"))throw 0;t++;let b=d();return x=>{let M=g(x);return M>=v(x)-1e-9&&M<=b(x)+1e-9}}if(m&&["==","!=","<",">","<=",">="].includes(m.op)){t++;let v=d(),b=m.op,x=u();if(x&&(b==="=="||b==="!="))return b==="=="?y=>Math.abs(g(y)-v(y))<=x(y)+1e-9:y=>Math.abs(g(y)-v(y))>x(y)+1e-9;if(x)throw 0;let M=(y,S)=>typeof y=="number"&&typeof S=="number"?Math.abs(y-S)<1e-9:y===S;return{"==":y=>M(g(y),v(y)),"!=":y=>!M(g(y),v(y)),"<":y=>g(y)<v(y)-1e-9,">":y=>g(y)>v(y)+1e-9,"<=":y=>g(y)<=v(y)+1e-9,">=":y=>g(y)>=v(y)-1e-9}[b]}return g}function u(){if(a("op","±"))return t++,d();if(a("op","(")&&e[t+1]?.op==="±"){t+=2;let g=d();if(!a("op",")"))throw 0;return t++,g}return null}function d(){let g=p();for(;a("op","+")||a("op","-");){let m=e[t++].op,v=p(),b=g;g=m==="+"?x=>b(x)+v(x):x=>b(x)-v(x)}return g}function p(){let g=f();for(;a("op","*")||a("op","/");){let m=e[t++].op,v=f(),b=g;g=m==="*"?x=>b(x)*v(x):x=>b(x)/v(x)}return g}function f(){if(a("op","-")){t++;let g=f();return m=>-g(m)}return _()}function _(){let g=e[t++];if(!g)throw 0;if(g.n!==void 0)return()=>g.n;if(g.op==="("){let m=s();if(!a("op",")"))throw 0;return t++,m}if(g.id!==void 0){if(a("op","(")&&P0[g.id]){let v=P0[g.id];t++;let b=[];if(!a("op",")"))for(b.push(s());a("op",",");)t++,b.push(s());if(!a("op",")"))throw 0;return t++,x=>v(...b.map(M=>M(x)))}let m=g.id;return m==="verdadero"||m==="true"?()=>!0:m==="falso"||m==="false"?()=>!1:m==="null"||m==="nulo"?()=>null:v=>m in v?v[m]:m}throw 0}try{let g=s();return t!==e.length?null:(g.durante=n,g)}catch{return null}}var Op=["secundaria","prepa","examen"],hE=["id","nombre","modelo","variables","partes","controles","guia","cuidado","errores","resultado","prueba"];async function I0(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`No se pudo leer ${i} (${t.status})`);return pE(await t.json(),e)}function D0(i){let e=i.split(/[.:;]/)[0].trim().split(/\s+/);return e.length>5?`${e.slice(0,5).join(" ")}…`:e.join(" ")}var uE=(i="")=>/±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(i)?.[1]||"";function dE(){let i=typeof location<"u"?new URLSearchParams(location.search).get("nivel"):null;return Op.includes(i)?i:"secundaria"}function pE(i,{hechos:e={},formulas:t={},cuando:n={},nivel:r=dE()}={}){let a=hE.filter(S=>!(S in i)),s=[],l=Op.indexOf(r),o=S=>Op.indexOf(S.nivel||"secundaria")<=l,c=Object.fromEntries((i.variables||[]).map(S=>[S.id,S.inicial])),h=(i.derivadas||[]).map(S=>{let P=t[S.id]||gs(S.formula);return!P&&S.la_calcula!=="pagina"&&s.push(`derivada ${S.id}: ${S.formula}`),[S.id,P]});function u(S){let P={...S};for(let[D,R]of h)R&&(P[D]=R(P));return P}let d=(S,P,D,R)=>{if(D)return D;let z=gs(P);if(!z)return s.push(`${R} ${S}: ${P}`),null;let O=L=>!!z(u(L));return O.durante=z.durante,O},p=Object.fromEntries((i.controles||[]).map(S=>[S.nodo,S.id])),f=(S,P,D)=>{let R=S.id||`${D}${P+1}`,z=d(R,S.se_cumple,e[R],"paso"),O=(S.textos||[]).map((X,U)=>({f:d(`${R}.textos${U+1}`,X.si,null,"texto"),texto:X.texto})).filter(X=>X.f),L=S.pide_respuesta,G=typeof L=="object"&&L?L:{},q=L?{variable:G.variable||"respuesta",unidad:G.unidad??uE(S.se_cumple),etiqueta:G.etiqueta||S.titulo||D0(S.texto),opciones:G.opciones||S.opciones||null,boton:G.boton||null}:null;return{id:R,titulo:S.titulo||D0(S.texto),corto:S.corto,apunta:S.apunta||null,texto:O.length?X=>O.find(U=>U.f(X))?.texto??S.texto:S.texto,control:S.control||(S.apunta?p[S.apunta]||S.apunta:null),hecho:z||(()=>!1),manual:!z,cadaCuadro:!!z?.durante,pide:q}},_=(i.errores||[]).map(S=>({...S,cuenta:S.cuenta_como_error!==!1,f:S.en_esta_pagina===!1?null:d(S.id,S.cuando,n[S.id],"error")})),g=(i.prueba?.retos||[]).filter(o).map(S=>({...S,arranque:S.arranque||{},condiciones:(S.condiciones||[]).map((P,D)=>{let R=typeof P=="string",z=R?P:P.texto,O=!R&&P.se_cumple?d(`${S.id}.${D+1}`,P.se_cumple,null,"reto"):null;return{...R?{}:P,texto:z,f:O,manual:!O}})})),m=(i.guia||[]).map((S,P)=>f(S,P,"paso")),v={antes:(i.cuidado?.antes||[]).map((S,P)=>f(S,P,"antes")),despues:(i.cuidado?.despues||[]).map((S,P)=>f(S,P,"despues")),seguridad:i.cuidado?.seguridad||[]},b=Object.fromEntries([...v.antes,...m,...v.despues].map(S=>[S.id,S])),x=i.orden_guiame||null;for(let S of x||[])b[S]||a.push(`orden_guiame: ${S}`);let{nota:M,...y}=i.arranque_guia||{};return{datos:i,faltan:a,sinEntender:s,id:i.id,nombre:i.nombre,corto:i.nombre_corto||i.nombre,inicial:c,derivar:u,fichas:Object.fromEntries((i.partes||[]).map(S=>[S.nodo,[S.nombre,S.para_que,S.como,S.error]])),orden:(i.partes||[]).map(S=>S.nodo),alias:Object.fromEntries((i.partes||[]).flatMap(S=>(S.otros_nodos||[]).map(P=>[P,S.nodo]))),controles:i.controles||[],controlDe:p,pasos:m,cuidado:v,guiame:x?x.filter(S=>b[S]).map(S=>b[S]):m,arranqueGuia:y,errores:_,resumenErrores:_.filter(S=>S.cuenta).map(S=>[S.id,S.etiqueta||S.id]),preguntas:(i.prueba?.preguntas||[]).filter(o).map(S=>[S.pregunta,S.opciones,S.correcta,S.porque]),retos:g,resultado:i.resultado||{},niveles:i.niveles||{}}}var Li=i=>document.getElementById(i),N0=(i,e,t)=>Math.min(t,Math.max(e,i));function O0(i){Li("ficha-titulo").textContent=i[0],Li("ficha-sirve").textContent=i[1],Li("ficha-uso").textContent=i[2],Li("ficha-error").textContent=i[3],Li("ficha").hidden=!1}function F0({partes:i,parteDe:e,parteEn:t,camara:n,lienzo:r,escena:a,zonaLibre:s,titulo:l,activo:o=()=>!0,cambio:c=()=>{},grosor:h=.0015}){let u=Qc(),d=new bi({color:u.uniforms.uColor.value}),p=null,f={nombre:null,t:0,i:0,f:.4};function _(x){if(p?.nombre===x)return;g();let M=i[x];if(!M)return;let y=[];M.traverse(R=>{R.isMesh&&R.material.userData?.tipo&&e(R)===x&&y.push(R)});let S=[],P=new Map;for(let R of y){if(R.material.userData.tipo==="vidrio"){let z=new $i(new ja(R.geometry,30),d);z.renderOrder=3,R.add(z),S.push(z)}else{let z=Ar(R,h,u);z.renderOrder=3,S.push(z)}if(R.material.isShaderMaterial){if(!P.has(R.material)){let z=R.material.clone();z.uniforms.uSol=Uo,z.uniforms.uAtenuar={value:0},P.set(R.material,z)}R.userData.materialOriginal=R.material,R.material=P.get(R.material)}}let D=[];M.traverse(R=>{R.userData?.cvJunta&&R.material.uniforms?.uElegida&&e(R)===x&&(R.material.uniforms.uElegida.value=1,D.push(R))}),p={nombre:x,base:y,extras:S,juntas:D},Li("etiqueta").textContent=l(x),c()}function g(){if(p){for(let x of p.extras)x.parent?.remove(x),x.isLineSegments&&x.geometry.dispose();for(let x of p.juntas)x.material.uniforms.uElegida.value=0;for(let x of p.base)x.userData.materialOriginal&&(x.material.dispose(),x.material=x.userData.materialOriginal,delete x.userData.materialOriginal);p=null,Li("etiqueta").hidden=!0,Li("etiqueta-linea").toggleAttribute("hidden",!0)}}function m(x,M){let y=1/0,S=1/0,P=-1/0,D=-1/0;for(let R=0;R<8;R++){let z=new w(R&1?x.max.x:x.min.x,R&2?x.max.y:x.min.y,R&4?x.max.z:x.min.z).project(n),O=(z.x+1)/2*M.width,L=(1-z.y)/2*M.height;y=Math.min(y,O),P=Math.max(P,O),S=Math.min(S,L),D=Math.max(D,L)}return{x0:y,y0:S,x1:P,y1:D}}function v(){let x=new _t;for(let M of p.base)x.expandByObject(M);return x}function b(){let x=Li("etiqueta"),M=Li("etiqueta-linea");if(!p||!o()){x.hidden=!0,M.toggleAttribute("hidden",!0);return}let y=v(),S=y.getCenter(new w).project(n),{r:P,arriba:D,abajo:R}=s(),z=a.getBoundingClientRect(),O=(S.x+1)/2*P.width,L=(1-S.y)/2*P.height;if(S.z>1||O<0||O>P.width||L<0||L>P.height){x.hidden=!0,M.toggleAttribute("hidden",!0);return}x.hidden=!1,M.toggleAttribute("hidden",!1);let G=x.offsetWidth,q=x.offsetHeight,X=8,U=26,W=m(y,P),ae=(ve,ee)=>ve+f.f*(ee-ve),he=[{lx:W.x1+U+G/2,ly:L,aire:P.width-X-(W.x1+U+G),dx:ae(O,W.x1),dy:L},{lx:W.x0-U-G/2,ly:L,aire:W.x0-U-G-X,dx:ae(O,W.x0),dy:L},{lx:O,ly:W.y0-U-q/2,aire:W.y0-U-q-D,dx:O,dy:ae(L,W.y0)},{lx:O,ly:W.y1+U+q/2,aire:R-(W.y1+U+q),dx:O,dy:ae(L,W.y1)}],me=ve=>[N0(ve.lx,G/2+X,P.width-G/2-X),N0(ve.ly,D+q/2,Math.max(D+q/2,R-q/2))],Y=performance.now();if(f.nombre!==p.nombre||Y-f.t>250){let ve=B=>{let[K,ie]=me(B);return[-.4,0,.4].every(F=>!t({clientX:P.left+K+F*G,clientY:P.top+ie}))},ee=(B,K)=>K.aire>B.aire?K:B,de=he.map((B,K)=>({q:B,i:K})).filter(B=>B.q.aire>=0),I=de.filter(B=>ve(B.q)),$=B=>B.find(K=>K.i<2)||(B.length?B.reduce((K,ie)=>ee(K.q,ie.q)===ie.q?ie:K):null),T=$(I)||$(de);f.i=T?T.i:he.indexOf(ee(ee(he[0],he[1]),ee(he[2],he[3])));let E=he[f.i],N=f.i===0?W.x1:f.i===1?W.x0:O,j=f.i<2?L:f.i===2?W.y0:W.y1;f.f=[.4,.6,.2,0,.8].find(B=>t({clientX:P.left+O+B*(N-O),clientY:P.top+L+B*(j-L)})===p.nombre)??.4,f.nombre=p.nombre,f.t=Y,he[f.i]={...E,dx:O+f.f*(N-O),dy:L+f.f*(j-L)}}let V=he[f.i],[J,se]=me(V);x.dataset.lado=String(he.indexOf(V));let pe=P.left-z.left,ue=P.top-z.top;x.style.left=`${pe+J}px`,x.style.top=`${ue+se}px`;let fe=M.querySelector("line"),Ee=M.querySelector("circle");fe.setAttribute("x1",J),fe.setAttribute("y1",se),fe.setAttribute("x2",V.dx),fe.setAttribute("y2",V.dy),Ee.setAttribute("cx",V.dx),Ee.setAttribute("cy",V.dy)}return{seleccionar:_,quitar:g,colocar:b,caja:v,rectPantalla:m,material:u,actual:()=>p}}function fE(i){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(i).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function rh(i,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let n=document.createElement("p");n.className="kit-respuesta-nota",n.setAttribute("role","alert"),n.hidden=!0;let r=u=>{n.textContent=u||"",n.hidden=!u},a=u=>{let d=e(u);return typeof d=="string"?r(d):d!==!1&&(r(""),t.reset()),d};if(i.opciones?.length){let u=document.createElement("div");u.className="kit-respuesta-ops",u.setAttribute("role","group"),u.setAttribute("aria-label",i.etiqueta);for(let d of i.opciones){let p=document.createElement("button");p.type="button",p.className="boton",p.textContent=String(d),p.dataset.valor=String(d),p.addEventListener("click",()=>a(d)),u.append(p)}return t.append(u,n),t.addEventListener("submit",d=>d.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let l=document.createElement("span");l.className="kit-respuesta-etiqueta",l.textContent=i.etiqueta;let o=document.createElement("input");o.type="text",o.inputMode="decimal",o.autocomplete="off",o.placeholder="0.0",o.setAttribute("aria-label",i.unidad?`${i.etiqueta} en ${i.unidad}`:i.etiqueta),o.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=i.unidad||"",s.append(l,o,c);let h=document.createElement("button");return h.type="submit",h.className="boton principal",h.textContent=i.boton||"Responder",t.append(s,h,n),t.addEventListener("submit",u=>{u.preventDefault();let d=fE(o.value);if(!Number.isFinite(d)){r(`Escribe el número${i.unidad?` en ${i.unidad}`:""}, por ejemplo 12.4`),o.focus();return}a(d)}),t}var Pr=i=>document.getElementById(i),U0=(i,e)=>typeof i?.texto=="function"?i.texto(e):i?.texto??"";function B0({pasos:i,sesion:e,listo:t,alListo:n,alCambiarPaso:r,responder:a,arranque:s,aplicar:l}){let o={activa:!1,paso:0,marcados:0,usado:{}};function c(p){o.activa=p,o.paso=0,o.marcados=0,o.usado={};let f=Pr("paso-acciones");f&&(f.dataset.paso=""),p&&l&&l({...s||{}})}function h(p){if(!o.activa)return;for(;o.paso<i.length&&i[o.paso].hecho(p);)o.paso++;let f=Math.min(o.paso+1,i.length),_=o.paso>=i.length;Pr("paso-num").textContent=_?"¡Listo!":`Paso ${f} de ${i.length}`,_&&n?.(),Pr("paso-texto").textContent=_?t:U0(i[o.paso],p);let g=_?null:i[o.paso],m=g?.acciones,v=Pr("paso-acciones");if(v.dataset.paso!==String(_?-1:o.paso)){v.dataset.paso=String(_?-1:o.paso);let b=(m||[]).map(([x,M])=>{let y=document.createElement("button");return y.type="button",y.className="boton",y.textContent=x,y.addEventListener("click",M),y});g?.pide&&a&&b.push(rh(g.pide,x=>a(g.pide.variable,x,g))),v.replaceChildren(...b),v.hidden=!b.length}o.paso>o.marcados&&(e?.pasos(o.paso-o.marcados),o.marcados=o.paso),Pr("pasos-barra-txt").textContent=`${f}/${i.length}`,Pr("pasos-relleno").style.width=`${Math.min(o.paso,i.length)/i.length*100}%`,Pr("pasos-pastilla").textContent=_?"¡Listo!":`Paso ${f} · ${i[o.paso].titulo}`,r?.(o.paso),document.querySelectorAll("#pasos-lista li").forEach((b,x)=>{b.dataset.estado=x<o.paso?"hecho":x===o.paso?"actual":"",b.setAttribute("aria-label",`${x+1}. ${i[x].titulo}${x<o.paso?" (hecho)":""}`)})}function u(p){let f=i[o.paso];return f?{paso:f,n:o.paso+1,de:i.length,texto:U0(f,p),control:typeof f.control=="function"?f.control(p):f.control,sentido:f.sentido?.(p)??0,cadaCuadro:!!f.cadaCuadro}:null}function d(p=Pr("pasos-lista")){p.replaceChildren(...i.map((f,_)=>{let g=document.createElement("li");return g.textContent=f.titulo,g.dataset.corto=f.corto||f.titulo,g.dataset.k=String(_),g}))}return{G:o,reiniciar:c,evaluar:h,actual:u,llenarLista:d,pasos:i}}var ah=i=>{let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function k0(i,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),n=null;try{n=JSON.parse(localStorage.getItem(i))}catch{}(!n||typeof n!="object"||!n.errores)&&(n=t());let r=()=>{try{localStorage.setItem(i,JSON.stringify(n))}catch{}};return{datos:()=>n,pasos(a){n.pasos+=a,r()},error(a){n.errores[a]=(n.errores[a]||0)+1,r()},pregunta(a){n.preguntas.total++,a&&n.preguntas.bien++,r()},examen(a,s){n.examenes.push({bien:a,de:s}),r()},reto(a){n.retos.push(a),r()},anotar(a,s){(n[a]||(n[a]=[])).push(s),r()},guardar:r,reiniciar(){n=t(),r()}}}function z0(i,e,t){let n=Math.max(0,Math.round((Date.now()-i.inicio)/6e4)),r=i.retos.filter(l=>l.ok),a=r.length?Math.min(...r.map(l=>l.ms)):null,s=i.examenes[i.examenes.length-1];return[["Tiempo de la sesión",n<1?"menos de 1 min":`${n} min`],["Pasos de Guíame completados",String(i.pasos)],...e.map(([l,o])=>[o,String(i.errores[l]||0)]),["Preguntas contestadas bien",`${i.preguntas.bien} de ${i.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${i.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":ah(a)]]}function G0(i,e){i.replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=n,r.append(a,s),r}))}var oi=i=>document.getElementById(i);function Wn(i,e,t=!1){let n=document.createElement("button");return n.type="button",n.className="boton"+(t?" principal":""),n.textContent=i,n.addEventListener("click",e),n}function H0({preguntas:i,reto:e,retos:t,sesion:n,abrirResumen:r,perfecto:a,repaso:s,vibrar:l=()=>{},aplicar:o,barajar:c=!1,campo:h=null}){let u={i:0,aciertos:0},d={activo:!1,t0:0,reloj:0,i:0},p=t?.length?t:e?[e]:[],f=()=>p[d.i],_=new Proxy({},{get:(L,G)=>f()?.[G]});function g(L=!0,G="preguntas"){oi("prueba").hidden=!L,L&&(G==="preguntas"&&(u.i=0,u.aciertos=0,m()),oi("prueba-cerrar").focus())}function m(){let[L,G,q,X]=i[u.i],U=oi("prueba-cuerpo"),W=document.createElement("p");W.className="prueba-num",W.textContent=`Pregunta ${u.i+1} de ${i.length}`;let ae=document.createElement("p");ae.className="prueba-pregunta",ae.textContent=L,ae.id="prueba-q";let he=document.createElement("div");he.className="prueba-ops",he.setAttribute("role","group"),he.setAttribute("aria-labelledby","prueba-q");let me=document.createElement("p");me.className="prueba-explica",me.hidden=!0;let Y=document.createElement("div");Y.className="prueba-botones";let V=G.map((J,se)=>se);if(c)for(let J=V.length-1;J>0;J--){let se=Math.floor(Math.random()*(J+1));[V[J],V[se]]=[V[se],V[J]]}V.forEach(J=>{let se=G[J],pe=document.createElement("button");pe.type="button",pe.className="prueba-op",pe.textContent=se,pe.dataset.k=String(J),pe.addEventListener("click",()=>{let ue=J===q;ue&&u.aciertos++,n?.pregunta(ue),he.querySelectorAll("button").forEach(Ee=>{Ee.disabled=!0,+Ee.dataset.k===q&&(Ee.dataset.estado="bien")}),ue||(pe.dataset.estado="mal"),me.textContent=(ue?"¡Correcto! ":`No: es «${G[q]}». `)+X,me.hidden=!1;let fe=u.i===i.length-1;Y.replaceChildren(Wn(fe?"Ver resultado":"Siguiente",()=>{fe?v():(u.i++,m())},!0)),Y.querySelector("button").focus()}),he.appendChild(pe)}),Y.append(Wn("Saltar al reto",b)),u.i===0&&r&&Y.append(Wn("Resumen de la sesión",()=>{g(!1),r(!0)})),U.replaceChildren(W,ae,he,me,Y)}function v(){n?.examen(u.aciertos,i.length);let L=document.createElement("p");L.className="prueba-resultado",L.textContent=`${u.aciertos} de ${i.length} bien`;let G=document.createElement("p");G.className="prueba-explica",G.textContent=u.aciertos===i.length?a:s;let q=document.createElement("div");q.className="prueba-botones",q.append(Wn("Reto práctico",b,!0),Wn("Repetir preguntas",()=>g(!0))),oi("prueba-cuerpo").replaceChildren(L,G,q)}function b(){let L=document.createElement("p");L.className="prueba-pregunta",L.textContent=_.titulo;let G=document.createElement("p");G.className="prueba-explica",G.textContent=_.texto;let q=document.createElement("div");q.className="prueba-botones",q.append(Wn(_.boton,R,!0));let X=[L,G,q];if(p.length>1){let U=document.createElement("p");U.className="prueba-num",U.textContent=`Reto ${d.i+1} de ${p.length}`,X.unshift(U),q.append(Wn("Otro reto",()=>{D(d.i+1),b()}))}oi("prueba-cuerpo").replaceChildren(...X)}let x=null,M=null,y=document.documentElement;function S(){M?.disconnect(),M=null,x?.remove(),x=null,y.style.removeProperty("--reto-alto")}function P(){S();let L=f(),G=L?.pide;if(!h||!G)return;x=document.createElement("section"),x.id="kit-reto-campo",x.className="kit-reto-campo",x.setAttribute("aria-label","Respuesta del reto");let q=document.createElement("p");q.className="paso-texto",q.textContent=L.datos?.texto||L.texto;let X=document.createElement("div");X.className="kit-reto-respuesta",X.append(rh({etiqueta:G.etiqueta,unidad:G.unidad,opciones:G.opciones,boton:G.boton||"Listo"},W=>h.alResponder(G.variable,W,L))),x.append(q,X),(h.contenedor||document.querySelector(".acciones")||document.body).prepend(x);let U=()=>{x&&y.style.setProperty("--reto-alto",`${x.offsetHeight+10}px`)};U(),typeof ResizeObserver=="function"&&(M=new ResizeObserver(U),M.observe(x))}function D(L){return!d.activo&&p.length&&(d.i=(L%p.length+p.length)%p.length),f()}function R(){g(!1),o&&f().arranque&&o({...f().arranque}),f().empezar?.(f()),Object.assign(d,{activo:!0,t0:performance.now()}),oi("reto-reloj").hidden=!1,clearInterval(d.reloj),d.reloj=setInterval(()=>{let L=_.limite-(performance.now()-d.t0);oi("reto-reloj").textContent=`Reto · ${ah(Math.max(0,L))}`,oi("reto-reloj").classList.toggle("poco",L<2e4),L<=0&&O(!1,_.fueraDeTiempo,"tiempo")},250),P(),f().alEmpezar?.(f())}function z(L,{final:G=!1}={}){if(!d.activo)return null;let q=(f().condiciones||[]).find(X=>X.f&&!X.f(L));return q?G?(O(!1,`Faltó: ${q.texto.charAt(0).toLowerCase()}${q.texto.slice(1)}.`,"condicion"),!1):null:(O(!0),!0)}function O(L,G="",q=L?"logrado":"tiempo"){if(!d.activo)return;let X=performance.now()-d.t0;d.activo=!1,clearInterval(d.reloj),oi("reto-reloj").hidden=!0,S();let U=f();n?.reto({ok:L,ms:Math.round(X),motivo:q,...U.id?{reto:U.id}:{}});let W=document.createElement("p");W.className="prueba-resultado",W.textContent=L?`¡Lo lograste en ${ah(X)}!`:"Esta vez no";let ae=document.createElement("p");ae.className="prueba-explica",ae.textContent=L?typeof U.bien=="function"?U.bien(X):U.bien:G;let he=document.createElement("div");he.className="prueba-botones",L&&p.length>1?he.append(Wn("Siguiente reto",()=>{D(d.i+1),b()},!0),Wn("Repetir reto",R)):he.append(Wn("Repetir reto",R,!0)),he.append(Wn("Cerrar",()=>g(!1))),n&&r&&he.append(Wn("Resumen de la sesión",()=>{g(!1),r(!0)})),oi("prueba-cuerpo").replaceChildren(W,ae,he),oi("prueba").hidden=!1,he.querySelector("button").focus(),L&&l(30)}return{abrir:g,mostrarReto:b,empezarReto:R,terminarReto:O,revisar:z,irReto:D,actual:f,retos:p,reto:d,estado:u,campo:()=>x}}var _s="#1c2333",Fp="#525a6b",mE="#d4202a",V0="#d9694f",gE="#f4f1e8",_E="#3e6fb0",Up=(i,e,t)=>Math.min(t,Math.max(e,i)),vE=i=>i/120*1;function Bp(i,e,t,n,{tabla:r=!0}={}){i.setTransform(1,0,0,1,0,0),i.fillStyle=gE,i.fillRect(0,0,e,t);let a=e/640,s=r?e*.52:e,l=Up(n.lectura,-4,104),o=t*.86/12,c=t*.5,h=L=>c-(L-l)*o,u=s*(r?.56:.5),d=Math.min(s*.42,150*a*(r?1:1.3));i.save(),i.beginPath(),i.roundRect(u-d/2,-10,d,t+20,10*a),i.fillStyle="#e6f1f8",i.fill(),i.strokeStyle="#9db6c8",i.lineWidth=1.5*a,i.stroke(),i.fillStyle="#fbfaf6",i.fillRect(u-d*.36,-10,d*.72,t+20),i.clip(),i.strokeStyle=_s,i.fillStyle=_s,i.textAlign="right",i.textBaseline="middle",i.font=`700 ${Math.round(17*a)}px system-ui, sans-serif`;let p=u-d*.04;for(let L=Math.floor(l-8);L<=Math.ceil(l+8);L++){if(L<-10||L>110)continue;let G=h(L),q=L%10===0?.26:L%5===0?.18:.11;i.lineWidth=(L%10===0?2.2:1.3)*a,i.beginPath(),i.moveTo(p,G),i.lineTo(p-d*q,G),i.stroke(),L%10===0&&i.fillText(String(L),p-d*.3,G)}let f=n.lectura+vE(n.ojos||0),_=Math.max(4*a,d*.07),g=u+d*.09;if(i.fillStyle=mE,n.cortada?(i.fillRect(g-_/2,h(f-5),_,t),i.fillRect(g-_/2,h(f),_,h(f-3.8)-h(f))):i.fillRect(g-_/2,h(f),_,t),i.beginPath(),i.ellipse(g,h(f),_/2,_*.35,0,Math.PI,0),i.fill(),n.estrellado){i.strokeStyle="#5b6470",i.lineWidth=1.6*a,i.beginPath();let L=u-d*.45,G=t*.72;i.moveTo(L,G);for(let q=0;q<7;q++)L+=d*.13,G+=(q%2?-1:1)*9*a-3*a,i.lineTo(L,G);i.stroke()}i.fillStyle="rgba(255,255,255,.55)",i.fillRect(u+d*.28,-10,d*.05,t+20),i.restore();let m=n.ojos||0,v=Up(h(n.lectura)-m/120*t*.4,18*a,t-18*a),b=Math.max(22*a,u-d/2-70*a);i.strokeStyle=Math.abs(m)<=5?"#2e8b57":V0,i.lineWidth=2*a,i.setLineDash([7*a,6*a]),i.beginPath(),i.moveTo(b+16*a,v),i.lineTo(g+d*.2,h(n.lectura)+(h(n.lectura)-v)*(d*.2/Math.max(1,g-b))),i.stroke(),i.setLineDash([]),i.fillStyle="#fff",i.strokeStyle=_s,i.lineWidth=1.6*a,i.beginPath(),i.ellipse(b,v,15*a,9*a,0,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle=_s,i.beginPath(),i.arc(b+4*a,v,4.5*a,0,Math.PI*2),i.fill(),i.font=`600 ${Math.round(12*a)}px system-ui, sans-serif`,i.textAlign="left",i.fillStyle=Fp,i.fillText(Math.abs(m)<=5?"a nivel":m>0?"arriba":"abajo",b-15*a,v+21*a);let x={x0:0,x1:s,ppc:o,ojosPx:t*.4/120};if(!r)return x;let M=s+30*a,y=e-14*a,S=t*.2,P=t*.86,D=n.anotaciones||[],R=Math.max(10,Math.ceil((n.minuto||0)+1),...D.map(L=>L.m+1)),z=L=>M+(y-M)*(L/R),O=L=>P-(P-S)*(Up(L,0,100)/100);i.fillStyle=_s,i.textAlign="left",i.font=`700 ${Math.round(14*a)}px system-ui, sans-serif`,i.fillText("Tu tabla",M-22*a,t*.07),i.font=`600 ${Math.round(11.5*a)}px system-ui, sans-serif`,i.fillStyle=Fp,i.fillText(`Minuto ${Math.floor(n.minuto||0)}${n.calentando?" · mechero encendido":""}`,M-22*a,t*.13),i.strokeStyle="#c8c4b8",i.lineWidth=1*a,i.textAlign="right";for(let L=0;L<=100;L+=20)i.beginPath(),i.moveTo(M,O(L)),i.lineTo(y,O(L)),i.stroke(),i.fillText(String(L),M-5*a,O(L));i.textAlign="center";for(let L=0;L<=R;L+=R>12?4:2)i.fillText(String(L),z(L),P+13*a);if(i.fillText("min",(M+y)/2,P+27*a),i.save(),i.translate(M-28*a,(S+P)/2),i.rotate(-Math.PI/2),i.fillText("°C",0,0),i.restore(),D.length){i.strokeStyle=_E,i.lineWidth=2*a,i.beginPath(),D.forEach((L,G)=>G?i.lineTo(z(L.m),O(L.t)):i.moveTo(z(L.m),O(L.t))),i.stroke(),i.fillStyle=V0,i.strokeStyle=_s,i.lineWidth=1*a;for(let L of D)i.beginPath(),i.arc(z(L.m),O(L.t),4.5*a,0,Math.PI*2),i.fill(),i.stroke()}else i.fillStyle=Fp,i.fillText("Sin lecturas: toca «Anotar»",(M+y)/2,(S+P)/2);return x}var j0=new Set,W0=window.__avisosError||(window.__avisosError=[]),kp="",ar=null,vs=null,bE=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/,xE=i=>i==null?"error desconocido":typeof i=="string"?i:`${i.name&&i.name!=="Error"?`${i.name}: `:""}${i.message||String(i)}`;function qn(i,e=""){let t=xE(i),n=`${e?`${e}: `:""}${t}`.slice(0,160);return(window.__errores||(window.__errores=[])).push(t),j0.has(n)||(j0.add(n),console.error(`[${kp||"kit"}] ${e}`,i),bE.test(t))?!1:(W0.push(n),X0(),!0)}function q0(i=""){if(kp=i,window.__avisosInstalados)return;window.__avisosInstalados=!0,addEventListener("error",t=>{let n=t.target;if(n&&n!==window&&n.nodeType===1){let r=n.currentSrc||n.src||n.href||"";r&&qn(`no cargó ${String(r).split("/").pop().split("?")[0]}`,"carga");return}qn(t.error||t.message||"error","página")},!0),addEventListener("unhandledrejection",t=>qn(t.reason,"promesa"));let e=0;addEventListener("webglcontextlost",()=>{clearTimeout(e),e=setTimeout(()=>qn("la vista 3D se apagó y no volvió (contexto WebGL perdido)","3D"),4e3)},!0),addEventListener("webglcontextrestored",()=>clearTimeout(e),!0)}function X0(){if(!document.body){addEventListener("DOMContentLoaded",X0,{once:!0});return}if(!ar){document.getElementById("aviso-error")?.remove(),ar=document.createElement("div"),ar.id="aviso-error",ar.setAttribute("role","alert"),ar.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";let e=document.createElement("strong");e.textContent="Algo falló en este dispositivo. Toma captura de pantalla y mándala.",e.style.cssText="display:block;margin:0 34px 6px 0;",vs=document.createElement("div"),vs.style.cssText="font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";let t=document.createElement("button");t.type="button",t.textContent="✕",t.setAttribute("aria-label","Cerrar el aviso"),t.style.cssText="position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;",t.addEventListener("click",()=>{ar.hidden=!0}),ar.append(e,vs,t),document.body.append(ar)}vs.textContent="";for(let e of W0.slice(-4)){let t=document.createElement("div");t.textContent=`• ${e}`,vs.append(t)}let i=document.createElement("div");i.style.opacity=".75",i.textContent=`${kp||"instrumento"} · ${yE()}`,vs.append(i),ar.hidden=!1}function yE(){let i=navigator.userAgent||"",e=/(?:iPhone OS|CPU OS) ([\d_]+)/.exec(i),t=/Android [\d.]+/.exec(i)?.[0]||(e?`iOS ${e[1].replace(/_/g,".")}`:/Windows|Mac OS X|Linux|CrOS/.exec(i)?.[0]||"?"),n=/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(i)?.[0]||/Version\/[\d.]+.*Safari/.exec(i)?.[0]?.replace(/Version\/([\d.]+).*/,"Safari/$1")||"?";return`${t} · ${n} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio||1).toFixed(2)}`}var Y0="codice-lienzo-seguro",ME=4096,SE=()=>{try{return localStorage.getItem(Y0)==="1"}catch{return!1}},Gp=new URLSearchParams(location.search).get("seguro");if(Gp==="0")try{localStorage.removeItem(Y0)}catch{}var EE={activo:Gp==="1"||Gp!=="0"&&SE(),porVigia:!1};function J0(i,e=EE.activo){return i.getContext("2d",e?{willReadFrequently:!0}:void 0)}var K0=i=>Math.max(1,Math.min(ME,Math.round(i)));function TE(i,e=i){let t=document.createElement("canvas");return t.width=K0(i),t.height=K0(e),J0(t,!0),t}var zp=null;function wE(i,e=.6){try{if(!i||!i.width||!i.height)return null;zp||(zp=TE(16,16));let t=J0(zp,!0),n=Math.min(i.width,i.height)*e;t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.imageSmoothingEnabled=!0,t.fillStyle="#000",t.fillRect(0,0,16,16),t.drawImage(i,(i.width-n)/2,(i.height-n)/2,n,n,0,0,16,16);let r=t.getImageData(0,0,16,16).data,a=0,s=0,l=255;for(let o=0;o<r.length;o+=4){let c=(r[o]+r[o+1]+r[o+2])/3;a+=c,c>s&&(s=c),c<l&&(l=c)}return{media:a/256,max:s,min:l}}catch{return null}}var AE=(i,e=14)=>!!i&&i.max<=e;function $0({nombre:i,lienzo:e,debeVerse:t,detalle:n,alFallar:r,espera:a=450}){let s=0,l=0,o=!0,c={fallas:0,ultima:null},h=()=>{s=0;let d=!1;try{d=!!t()}catch{return}if(!d||!o)return;let p=e(),f=wE(p);if(c.ultima=f,!AE(f)||(c.fallas=++l,l>2))return;let _="";try{_=n?.()||""}catch{}qn(`${i} quedó en negro${l>1?" también en modo seguro":""}${_?` (${_})`:""}`,l>1?"campo, 2.ª vez":"campo");try{r?.(l)}catch(g){qn(g,"modo seguro")}},u=()=>{clearTimeout(s);try{o=!!t()}catch{o=!1}s=setTimeout(h,a)};return u.ahora=()=>{o=!0,h()},u.estado=c,u.debe=()=>{try{return!!t()}catch{return!1}},u}function Z0({nombre:i,lienzo:e,debeVerse:t=()=>!0,detalle:n}){let r=0,a=0,s=0,l=!1,o={revisiones:0,planas:0,ultima:null},c=(h=performance.now(),u=!1)=>{if(r||(r=h),l||!u&&(a>=3||h-r<[2e3,4e3,14e3][a]))return o;r=h;try{if(!t())return o;let d=e();if(!d||!d.width||d.getBoundingClientRect().width<2)return o;let p=d.getContext("webgl2")||d.getContext("webgl");if(!p||p.isContextLost())return o;let f=[255,255,255,255],_=[0,0,0,0],g=p.drawingBufferWidth,m=p.drawingBufferHeight,v=new Uint8Array(Math.max(g,m)*4),b=M=>{for(let y=0;y<M*4;y++){let S=y&3;v[y]<f[S]&&(f[S]=v[y]),v[y]>_[S]&&(_[S]=v[y])}};for(let M=0;M<12;M++)p.readPixels(0,Math.floor(m*(M+.5)/12),g,1,p.RGBA,p.UNSIGNED_BYTE,v),b(g),p.readPixels(Math.floor(g*(M+.5)/12),0,1,m,p.RGBA,p.UNSIGNED_BYTE,v),b(m);let x=_.every((M,y)=>M-f[y]<=4);if(a++,o.revisiones=a,o.ultima={plano:x,alfa:_[3]},!x)return s=0,o;if(o.planas++,++s>=2){l=!0;let M="";try{M=n?.()||""}catch{}qn(`${i} quedó vacía${M?` (${M})`:""}`,"3D")}}catch{}return o};return c.estado=o,c}var RE=1.25,CE=160;function Q0({holgura:i=1.25,cuadros:e=160}={}){RE=Math.max(1,i),CE=Math.max(8,e|0)}var sh=["ligera","media","alta"],oh={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},PE=1e3/24,LE=1e3/12,DE=45,IE=250,NE=3e3;function OE(i){try{let e=i?.getExtension("WEBGL_debug_renderer_info");return String(e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?.getParameter(i.RENDERER)||"")}catch{return""}}var FE=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,UE=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function BE(){try{let i=document.createElement("canvas");i.width=i.height=1;let e=i.getContext("webgl2")||i.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function kE({gl:i,nav:e=globalThis.navigator||{}}={}){let t=OE(i),n=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",l="equipo con memoria y tarjeta suficientes";return FE.test(t)?(s="ligera",l=`dibujo por software (${t})`):n&&n<=2?(s="ligera",l=`memoria de ${n} GB`):UE.test(t)?(s="ligera",l=`tarjeta de gama baja (${t})`):(n&&n<=4||r<=4||a)&&(s="media",l=a?"ahorro de datos":n&&n<=4?`memoria de ${n} GB`:`${r} núcleos`),{nivel:s,razon:l,gpu:t,mem:n??null,nucleos:r}}function e_({renderer:i,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let n=new URLSearchParams(t).get("calidad"),r=sh.includes(n)?n:null,a=kE({gl:i?.getContext?.()||BE()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?"?calidad= en el enlace":a.razon,t:0}],get p(){return oh[s.nivel]},dpr(f=globalThis.devicePixelRatio||1){return Math.min(f,oh[s.nivel].dpr)},dprCampo(f=globalThis.devicePixelRatio||1){return Math.min(f,oh[s.nivel].dprCampo)},poner:u,bajar:d,cuadro:p,cps:0},l=0,o=[],c=0;function h(f=!1){let _=oh[s.nivel];if(Q0({holgura:_.holgura,cuadros:_.cuadros}),!f)try{e?.(_,s)}catch(g){console.warn("calidad:",g)}}function u(f,_=""){return!sh.includes(f)||f===s.nivel?!1:(s.nivel=f,s.historia.push({nivel:f,razon:_,t:Math.round(performance.now())}),h(),!0)}function d(f="cuadros lentos"){let _=sh.indexOf(s.nivel);return _>0?u(sh[_-1],f):!1}function p(f=performance.now()){let _=f-l;if(l=f,!(_>0)||_>IE||(o.push(_),o.length<DE))return;let g=[...o].sort((v,b)=>v-b),m=g[g.length>>1];s.cps=Math.round(1e3/m),o=[],!(s.forzada||f-c<NE)&&(m>LE&&s.nivel!=="ligera"?(c=f,u("ligera",`${s.cps} cuadros por segundo`)):m>PE&&(c=f,d(`${s.cps} cuadros por segundo`)))}return h(!0),globalThis.__calidad=s,s}function t_(i,e){let t=0;return i?.traverse?.(n=>{for(let r of[].concat(n.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],l=s?.image,o=l?.width||0,c=l?.height||0;if(!o||Math.max(o,c)<=e||s.userData?.cvLimitada)continue;let h=e/Math.max(o,c),u=document.createElement("canvas");u.width=Math.max(1,Math.round(o*h)),u.height=Math.max(1,Math.round(c*h)),u.getContext("2d").drawImage(l,0,0,u.width,u.height),s.image=u,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function Hp(i,e){let t=0;return i?.traverse?.(n=>{if(n.userData?.cvContornoJunto){n.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!n.userData?.cvContorno)return;let r=n.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=n.scale.clone();n.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),l=!(e>0&&s<e);n.visible!==l&&(n.visible=l),l||t++}),t}var zE=new URL("./sonidos/",new URL("../../mechero/sonidos.js",import.meta.url).href),GE=["gas","cerillo","encendido","collarin"],HE=.2,Wt=null,bs=null,n_=!1,Go={},jp={},i_={},Vp={},VE=i=>i*i*1.1;function jE(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,HE/n):1}function r_(){if(!aa())return!1;if(!Wt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Wt=new i;let e=Wt.createBiquadFilter(),t=Wt.createBiquadFilter(),n=Wt.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,bs=Wt.createGain(),e.connect(t).connect(n).connect(bs).connect(Wt.destination),bs.entrada=e}if(Wt.state==="suspended"&&Wt.resume?.(),bs.gain.setTargetAtTime(VE(nh()),Wt.currentTime,.03),!n_){n_=!0;for(let i of GE)fetch(new URL(i+".mp3",zE)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Wt.decodeAudioData(e,t,n))).then(e=>{Go[i]=e,jp[i]=jE(e),(window.__sonidosMechero||(window.__sonidosMechero=[])).push(i)}).catch(()=>{})}return!0}var a_=i=>(window.__sonidos||(window.__sonidos=[])).push("mechero:"+i);function Lr(i,{gan:e=1,tono:t=1,ms:n=120}={}){let r=performance.now();if(r-(i_[i]??-1e9)<n||(i_[i]=r,a_(i),!r_()||!Go[i]))return;let a=Wt.createBufferSource(),s=Wt.createGain();a.buffer=Go[i],a.playbackRate.value=t,s.gain.value=e*(jp[i]||1),a.connect(s).connect(bs.entrada),a.start()}function s_(i,e,t=1){let n=Vp[i]||(Vp[i]={on:!1,vol:1,nodo:null});n.on=!!e,n.vol=t;let r=n.on&&aa()&&r_()&&Go[i];if(r&&!n.nodo){let a=Wt.createBufferSource(),s=Wt.createGain(),l=Go[i];a.buffer=l,a.loop=!0,a.loopStart=.15,a.loopEnd=Math.max(.3,l.duration-.15),s.gain.setValueAtTime(1e-4,Wt.currentTime),a.connect(s).connect(bs.entrada),a.start(0,.15),n.nodo={f:a,g:s},a_("bucle:"+i)}if(n.nodo)if(r)n.nodo.g.gain.setTargetAtTime(Math.max(1e-4,n.vol*.6*(jp[i]||1)),Wt.currentTime,.12);else{let{f:a,g:s}=n.nodo;n.nodo=null,s.gain.setTargetAtTime(1e-4,Wt.currentTime,.08),a.stop(Wt.currentTime+.5)}}var o_=18,WE=1.5,l_=(i,e,t)=>Math.min(t,Math.max(e,i)),xs={llave:0,collarin:0,cerillo:"guardado",encendido:!1,gas_suelto_s:0,tipo_de_flama:"apagada",tubo_caliente:!1,llamarada:!1,huele_a_gas:!1,cerillo_consumido:!1,flama_calada:!1,flama_sopla:!1,quemadura:!1};function lh(i="255,255,255"){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(${i},1)`),n.addColorStop(.45,`rgba(${i},.45)`),n.addColorStop(1,`rgba(${i},0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new Ha(e);return r.colorSpace=En,r}function c_({partes:i,escena:e,camara:t,lienzo:n,contenedor:r,aviso:a=()=>{},cambio:s=()=>{},activo:l=()=>!0}){let o={...xs},c={},h=i,u=0,d=0,p=1e9,f=0,_=-1,g=null,m=null,v=null,b=!1,x=[h.mechero_flama_azul,h.mechero_flama_cono],M=h.mechero_flama_amarilla,y=h.mechero_flama_azul.position.y,S=h.mechero_flama_cono.position.y,P=M.position.y,D=h.mechero_cerillo,R=h.mechero_caja_cerillos,z={p:D.position.clone(),q:D.quaternion.clone(),padre:D.parent},O=M.clone(!0);O.visible=!1,O.position.set(0,0,0),O.scale.setScalar(.12),e.add(O);let L=h.mechero_flama_cono.clone(!0);L.visible=!1,L.scale.setScalar(.32),e.add(L);let G=new Bt({color:"#ff4a1c",transparent:!0,opacity:0,blending:Ei,depthWrite:!1}),q=new tt(new ni(.0061,.0061,.05,20,1,!0),G);q.visible=!1,q.raycast=()=>{},e.add(q);let X=lh("214,224,236"),U=lh("255,170,60"),W=[];for(let te=0;te<7;te++){let xe=new vr(new Ki({map:X,transparent:!0,opacity:0,depthWrite:!1}));xe.userData.f=te/7,xe.visible=!1,e.add(xe),W.push(xe)}let ae=new vr(new Ki({map:U,transparent:!0,opacity:0,depthWrite:!1,blending:Ei}));ae.visible=!1,e.add(ae);let he=-1,me=.05,Y=document.createElement("div");Object.assign(Y.style,{position:"absolute",inset:"0",pointerEvents:"none",background:"radial-gradient(circle at 50% 60%, rgba(255,190,90,.75), rgba(255,120,40,.25) 55%, rgba(255,120,40,0) 80%)",opacity:"0",transition:"opacity .5s ease-out",zIndex:"3"}),Y.className="destello-llamarada",r?.appendChild(Y);let V=new w,J=new w;function se(){let te=h.mechero_flama_azul.parent;return te.updateMatrixWorld(!0),V.set(0,y,0).applyMatrix4(te.matrixWorld)}let pe=()=>o.llave/90,ue=()=>o.collarin/90;function fe(){if(!o.encendido)return"apagada";let te=ue(),xe=pe();return te<.25?"luminosa":te<=.85?"azul":xe<.4?"calada":"sopla"}function Ee(te){o[te]=!0,c[te]=WE,s()}let ve=()=>.35+.65*pe(),ee=new w;function de(){return R.updateMatrixWorld(!0),ee.set(0,.06,0).applyMatrix4(R.matrixWorld)}let I=new Tt().setFromEuler(new $t(0,0,.55)),$=new Tt().setFromEuler(new $t(0,.4,.25)),T=new w(.0225,0,0);function E(te,xe){D.parent!==e&&e.attach(D),D.quaternion.copy(xe),D.updateMatrixWorld(!0);let je=T.clone().applyQuaternion(xe);D.position.copy(te).sub(je)}function N(te=new w){return D.updateMatrixWorld(!0),te.copy(T).applyMatrix4(D.matrixWorld)}function j(){z.padre.attach(D),D.position.copy(z.p),D.quaternion.copy(z.q),o.cerillo="guardado",u=0,O.visible=!1}function B(){return o.huele_a_gas?(a("Con olor a gas no se enciende nada: cierra la llave (palanca cruzada) y espera a que se ventile."),ln(30),!1):o.cerillo!=="guardado"?!1:o.encendido?(a("El mechero ya está encendido."),!1):(Lr("cerillo",{gan:.8}),ln(12),g={t0:performance.now(),dur:650,de:N(),q0:D.quaternion.clone()},e.attach(D),o.cerillo="encendido_lejos",u=o_,s(),!0)}function K(){return o.cerillo==="guardado"?!1:(g=null,E(se().clone().add(J.set(.007,.003,.002)),$),o.cerillo="encendido_en_la_boca",s(),!0)}function ie(te,xe=!0){let je=o.llave;te=l_(te,0,90),!(Math.abs(te-je)<.001)&&(o.llave=te,xe&&Math.floor(je/15)!==Math.floor(te/15)&&Lr("collarin",{gan:.35,tono:1.25,ms:220}),(te===0||te===90)&&je!==te&&(On.interruptor(),ln(10)),s())}function F(te,xe=!0){let je=o.collarin;if(te=l_(te,0,90),!(Math.abs(te-je)<.001)){if(o.tubo_caliente){oe();return}o.collarin=te,xe&&Math.floor(je/15)!==Math.floor(te/15)&&Lr("collarin",{gan:.45,ms:220}),s()}}function oe(){o.quemadura||(Ee("quemadura"),ln(40),a("¡Quema! El tubo y el collarín siguen calientes. No los toques hasta que se enfríen."),Y.style.transition="none",Y.style.opacity="0.35",requestAnimationFrame(()=>{Y.style.transition="opacity .5s ease-out",Y.style.opacity="0"}))}let ge=te=>{m={meta:te===void 0?o.llave>45?0:90:te},s()},ye=te=>{if(o.tubo_caliente){oe();return}v={meta:te===void 0?o.collarin>30?0:60:te},s()},ce=new Si,He=new re,Se=new dn,we=new w;function at(te){let xe=n.getBoundingClientRect();He.set((te.clientX-xe.left)/xe.width*2-1,-((te.clientY-xe.top)/xe.height)*2+1),ce.setFromCamera(He,t)}let Ie=null;function be(te){let xe=h.mechero_llave_palanca.getWorldPosition(new w);return at(te),Se.set(new w(0,1,0),-xe.y),ce.ray.intersectPlane(Se,we)?Vn.radToDeg(Math.atan2(we.z-xe.z,we.x-xe.x)):null}function Oe(te,xe){return l()?te==="gas"?(Ie={control:te,a0:be(xe),v0:o.llave,x0:xe.clientX},m=null,!0):te==="aire"?o.tubo_caliente?(oe(),!1):(Ie={control:te,x0:xe.clientX,v0:o.collarin},v=null,!0):te==="cerillo"&&o.cerillo!=="guardado"?(Ie={control:te,x0:xe.clientX,y0:xe.clientY,movio:!1},g=null,!0):!1:!1}function We(te){if(Ie){if(Ie.control==="gas"){let xe=be(te);if(xe===null||Ie.a0===null){ie(Ie.v0+(te.clientX-Ie.x0)*.7);return}let je=xe-Ie.a0;je=(je+540)%360-180,ie(Ie.v0+je)}else if(Ie.control==="aire")F(Ie.v0+(te.clientX-Ie.x0)*.6);else if(Ie.control==="cerillo"){let xe=se().clone();at(te),t.getWorldDirection(J),Se.setFromNormalAndCoplanarPoint(J,xe),ce.ray.intersectPlane(Se,we)&&(E(we,I),o.cerillo="encendido_lejos",Ie.movio=!0,s())}}}function yt(){if(!Ie)return;let te=Ie;Ie=null,te.control==="cerillo"&&te.movio&&(N(J).distanceTo(se())<.03?K():s())}function lt(te){return l()?te==="cerillo"?o.cerillo==="guardado"?B():!1:te==="gas"?(ge(),!0):te==="aire"?(ye(),!0):te==="mechero"?o.cerillo==="encendido_lejos"?K():o.tubo_caliente?(oe(),!0):!1:!1:!1}function bt(te){let xe=!1;for(let k of Object.keys(c))c[k]-=te,c[k]<=0&&(delete c[k],k!=="huele_a_gas"&&(o[k]=!1),xe=!0);if(m){let k=m.meta-o.llave,Bn=220*te;ie(Math.abs(k)<=Bn?m.meta:o.llave+Math.sign(k)*Bn),o.llave===m.meta&&(m=null),xe=!0}if(v){let k=v.meta-o.collarin,Bn=160*te;F(Math.abs(k)<=Bn?v.meta:o.collarin+Math.sign(k)*Bn),o.collarin===v.meta&&(v=null),xe=!0}let je=pe();je>0&&!o.encendido?o.gas_suelto_s+=te:o.llave===0?o.gas_suelto_s=Math.max(0,o.gas_suelto_s-te/2):o.gas_suelto_s=0,o.gas_suelto_s>10&&!o.huele_a_gas&&(o.huele_a_gas=!0,a("Huele a gas: la llave está abierta y no hay flama. Ciérrala (palanca cruzada) y espera a que se ventile."),ln(30),xe=!0),o.huele_a_gas&&o.gas_suelto_s<4&&(o.huele_a_gas=!1,xe=!0),je>0&&!o.encendido&&o.gas_suelto_s>2&&!b&&o.cerillo==="guardado"&&(b=!0,a("Se oye el gas salir y no hay flama: ciérralo. El cerillo encendido va primero, luego se abre el gas.")),je===0&&(b=!1),je>0&&!o.encendido&&o.cerillo==="encendido_en_la_boca"&&(o.encendido=!0,_=0,f=0,o.gas_suelto_s>3?(he=0,me=.05+Math.min(.12,o.gas_suelto_s*.012),Ee("llamarada"),ln(60),Lr("encendido",{gan:1.6,tono:.72,ms:400}),Y.style.transition="none",Y.style.opacity="1",requestAnimationFrame(()=>{Y.style.transition="opacity .6s ease-out",Y.style.opacity="0"}),a("¡Llamarada! Se juntó gas antes de acercar el cerillo. Primero el cerillo encendido en la boca y luego se abre el gas, despacio.")):Lr("encendido",{gan:.6,ms:400}),o.gas_suelto_s=0,xe=!0),o.encendido&&je===0&&(o.encendido=!1,p=0,xe=!0),o.cerillo!=="guardado"&&(u-=te,o.encendido&&_>=0&&(_+=te)>1.2?(j(),_=-1,xe=!0):(u<=0&&(j(),Ee("cerillo_consumido"),ln(30),a("¡Ay! El cerillo se consumió hasta los dedos. Enciéndelo solo cuando ya vayas a abrir el gas.")),xe=!0));let dt=o.tipo_de_flama;o.tipo_de_flama=fe(),o.tipo_de_flama==="calada"&&dt!=="calada"&&(Ee("flama_calada"),Lr("encendido",{gan:.7,tono:.5,ms:600}),a("La flama se metió al tubo (se «caló»): arde abajo, junto a la boquilla, y el tubo se pone al rojo. Cierra el gas y vuelve a encender con menos aire.")),o.tipo_de_flama==="sopla"?(f+=te,f>2.5&&(o.encendido=!1,o.tipo_de_flama="apagada",Ee("flama_sopla"),p=0,a("Demasiado aire: la flama se despegó de la boca y se apagó, pero el gas sigue saliendo. Cierra la llave."))):f=0,dt!==o.tipo_de_flama&&(xe=!0),o.encendido?(d+=te*(o.tipo_de_flama==="calada"?7:1),p=0):(p+=te,p>120&&(d=0));let Ot=o.encendido?d>=20:d>=20&&p<=120;Ot!==o.tubo_caliente&&(o.tubo_caliente=Ot,xe=!0),(o.encendido||o.gas_suelto_s>0||he>=0||g)&&(xe=!0),s_("gas",je>0&&!o.encendido,.25+.6*je);let Ft=o.tipo_de_flama;return ih("flama",Ft==="azul"||Ft==="luminosa"||Ft==="sopla"||Ft==="calada",Ft==="azul"?2.4*(.45+.55*je):Ft==="calada"?.9:1.1*(.4+.6*je)),xe}function xt(te){let xe=o.tipo_de_flama,je=pe(),dt=ue(),Ot=ve(),Ft=ct=>1+ct*Math.sin(te/53)*Math.sin(te/31);h.mechero_llave_palanca.rotation.y=-Vn.degToRad(o.llave),h.mechero_collarin.rotation.y=Vn.degToRad(o.collarin);let k=xe==="azul"||xe==="sopla",Bn=xe==="luminosa",pa=xe==="sopla"?.012+.004*Math.sin(te/40):0;for(let ct of x)ct.visible=k,ct.scale.set(1+.03*Math.sin(te/70),Ot*Ft(.04)*(ct===h.mechero_flama_cono?1.15-.4*dt:1),1+.03*Math.cos(te/61));h.mechero_flama_azul.position.y=y+pa,h.mechero_flama_cono.position.y=S+pa,M.visible=Bn,M.position.y=P,M.scale.set(1+.05*Math.sin(te/47),(.45+.55*je)*Ft(.08),1+.05*Math.cos(te/59)),M.rotation.y=te/900,L.visible=xe==="calada",L.visible&&(h.mechero_esprea.getWorldPosition(L.position),L.position.y+=.004,L.scale.setScalar(.3*Ft(.1)));let wt=o.tubo_caliente?xe==="calada"?.55:o.encendido?.12:.12*Math.max(0,1-p/120):0;if(q.visible=wt>.01,q.visible&&(h.mechero_canon.getWorldPosition(q.position),q.position.y+=.035,G.opacity=wt),g){let ct=Math.min(1,(te-g.t0)/g.dur),Xn=ct*ct*(3-2*ct),di=de(),Fi=g.de.clone().lerp(di,Xn);Fi.y+=Math.sin(ct*Math.PI)*.02;let pl=g.q0.clone().slerp(I,Xn);E(Fi,pl),ct>=1&&(g=null)}else o.cerillo==="encendido_lejos"&&!Ie&&D.parent===e&&N(J).distanceTo(de())>.2&&E(de(),I);if(O.visible=o.cerillo!=="guardado"&&(!g||te-g.t0>g.dur*.55),O.visible){N(O.position),O.position.y+=.001;let ct=Math.max(.35,u/o_);O.scale.set(.11,.12*ct*Ft(.12),.11)}let Nr=Math.min(1,o.gas_suelto_s/10),cr=se();if(W.forEach((ct,Xn)=>{if(ct.visible=Nr>.02,!ct.visible)return;let di=(ct.userData.f+te/4200)%1;ct.position.set(cr.x+Math.sin(Xn*2.1+te/1800)*.012*di,cr.y+.004+.06*di,cr.z+Math.cos(Xn*1.7)*.01*di);let Fi=.02+.07*di*(.5+Nr);ct.scale.set(Fi,Fi,1),ct.material.opacity=.32*Nr*Math.sin(di*Math.PI)}),he>=0){he+=16;let ct=he/700;if(ae.visible=ct<1,ae.visible){ae.position.copy(cr).add(J.set(0,.02+.03*ct,0));let Xn=me*(.4+1.4*Math.sqrt(ct));ae.scale.set(Xn,Xn*1.2,1),ae.material.opacity=.95*(1-ct)}else he=-1}}function Re(te={}){g=null,m=null,v=null,Ie=null,he=-1,ae.visible=!1;for(let xe of Object.keys(c))delete c[xe];Object.assign(o,xs,Object.fromEntries(Object.entries(te).filter(([xe])=>xe in xs))),d=o.tubo_caliente?25:0,p=1e9,f=0,_=-1,b=!1,o.encendido&&o.llave===0&&(o.llave=90),j(),o.tipo_de_flama=fe(),s()}function Ye(te=!o.encendido){if(!te){m=null,ie(0),o.encendido&&(o.encendido=!1,o.tipo_de_flama="apagada",p=0),s();return}if(!o.encendido){if(o.huele_a_gas){B();return}o.gas_suelto_s=0,o.cerillo==="guardado"&&(B(),g=null),K(),ie(90,!1),F(60,!1),o.encendido=!0,_=0,f=0,o.tipo_de_flama=fe(),Lr("encendido",{gan:.6,ms:400}),s()}}return{Q:o,paso:bt,dibujar:xt,reiniciar:Re,empezar:Oe,mover:We,soltar:yt,arrastrando:()=>!!Ie,tocarPieza:lt,encenderCerillo:B,acercarCerillo:K,gas:ge,aire:ye,mechero:Ye,puntoBoca:se,cabezaMundo:N,calor:()=>o.tipo_de_flama==="azul"?1:o.tipo_de_flama==="luminosa"?.35:o.tipo_de_flama==="sopla"?.5:o.tipo_de_flama==="calada"?.1:0}}C0(["termometro"]);var h_=new _t,ch=new w;function qE(i,e){for(let t=i;t;t=t.parent)if(t.name&&e[t.name])return e[t.name];return h_.setFromObject(i),h_.getSize(ch),Math.max(ch.x,ch.y,ch.z)<.02?6e-4:8e-4}q0("termómetro");var Z=i=>document.getElementById(i),or=(i,e,t)=>Math.min(t,Math.max(e,i)),b_=i=>i*i*(3-2*i),fh=new URLSearchParams(location.search).get("captura"),XE=["termometro","soporte","vaso","mechero"],KE=XE.map(i=>fetch(`${i}.glb`).then(e=>{if(!e.ok)throw new Error(`modelo ${i}`);return e.arrayBuffer()})),YE=I0("termometro.json"),bh=.001,xh=105,JE=.282,$E=.211,u_=8,ZE=3,QE=34,eT=4,x_=20,ha=new w(.13,0,.13),tT=.24,C={alto:xh,sujeto:"pinza",volumen_del_vaso:200,temperatura_del_agua:23,hielo:0,...xs,hollin:!1,vaso_estrellado:!1,real:23,temperatura_del_bulbo:23,ojos:80,columna_cortada:!1,revisado:!1,avisado:!1,dedo_en_bulbo:!1,respondio:!1,anotando:!1,respuesta:"nada",respuestas_dadas:0,lecturas_bien:0,lecturas_anotadas:0,lecturas_en_ebullicion:0,toco_el_vaso:!1,en_la_orilla:!1,enfriado_al_aire:!0,guardado:!1,errores_de_paralaje:0,errores_de_cuidado:0,minuto:0,estable:!0,estrellado:!1,anotaciones:[],minAnotado:-1,ambiente:23,ebullicion:93,ojosMeta:null,modo:"normal",conocer:!1},nT={...C},ut=null,y_={llave:x_,tibia:40,hielo:0};function da(){let i=ws(),e={};for(let t of Object.keys(ut?.inicial||{}))t in C&&(e[t]=C[t]);return Object.assign(e,{lectura:M_(),temperatura_del_bulbo:C.temperatura_del_bulbo,inmersion_mm:i,toca:Qp()?"fondo":"nada",estable:C.estable,respondio:C.respondio,anotando:C.anotando,respuesta:C.respuesta,sujeto:C.sujeto,ojos:C.ojos,de_cerca:C.modo==="ocular"}),ut?ut.derivar(e):e}var M_=()=>+(C.real+(C.columna_cortada?eT:0)).toFixed(2),Ii=[[0,.0026],[25,.01084],[50,.01852],[75,.02619],[100,.03387],[125,.04154],[150,.04922],[175,.05689],[200,.06457],[225,.07224],[250,.07992],[275,.08747]];function S_(i){for(let e=1;e<Ii.length;e++)if(i<=Ii[e][0]){let[t,n]=Ii[e-1],[r,a]=Ii[e];return n+(a-n)*(i-t)/(r-t)}return Ii[Ii.length-1][1]}var yh=()=>C.volumen_del_vaso>0?(S_(C.volumen_del_vaso)-Ii[0][1])/bh:0,ws=()=>C.sujeto==="pinza"?+Math.max(0,yh()-C.alto).toFixed(1):0,Qp=()=>C.sujeto==="pinza"&&C.alto<=.5,E_={azul:1,sopla:.5,luminosa:.35},hh=()=>C.volumen_del_vaso>0&&!C.vaso_estrellado&&E_[C.tipo_de_flama]||0,Un=()=>hh()>0,ef=()=>!!E_[C.tipo_de_flama],Kp=()=>Un()&&C.temperatura_del_agua>=C.ebullicion-.05,la=e_({alCambiar:(i,e)=>{Lt.setPixelRatio(e.dpr()),i.contornoMin>0&&en.children.length&&Hp(en,i.contornoMin),el(),it()}}),Lt=new Wc({antialias:la.p.antialias,alpha:!0,preserveDrawingBuffer:fh==="portada"});Lt.setPixelRatio(la.dpr());Lt.setClearColor(0,0);var en=new $s,mt=new Ut(30,1,.005,10),iT=new w(-.5,.78,.55).normalize(),tn,Qo=null,Es=null,vn=null,rl="completa",ua=!1,Di=!0,it=()=>{Di=!0};function uh(i){let e=Vn.degToRad(mt.fov),t=2*Math.atan(Math.tan(e/2)*mt.aspect);return i/Math.sin(Math.min(e,t)/2)*(mt.aspect<1?.72:1.04)}var rT=new w;function aT(){let i=nt.termometro;return i.updateMatrixWorld(!0),rT.set(0,.085+(or(M_(),-10,110)+10)*.0015833,.0013).applyMatrix4(i.matrixWorld)}function mh(i){let e=(n,r,a,s)=>{let l=new w(...n);return{p:l.clone().addScaledVector(new w(...r).normalize(),uh(mt.aspect<1&&s||a)),t:l}};if(i==="completa")return e([.03,.31,.03],[.42,.32,1],.33,.37);if(i==="mechero")return e([.12,.12,-.08],[.5,.42,1],.19);if(i==="estuche")return e([ha.x,.03,ha.z],[.1,1.2,1],.17);if(!nt.termometro)return e([.03,.3,.02],[.42,.32,1],.33);if(i==="bulbo"){let n=nt.termometro.getWorldPosition(new w).add(new w(0,.03,0));return{p:n.clone().addScaledVector(new w(.35,.25,1).normalize(),uh(.06)),t:n}}let t=aT().clone();return{p:t.clone().add(new w(0,C.ojos*bh,uh(.045))),t}}function tf(i){mt.position.copy(i.p),tn&&(tn.target.copy(i.t),tn.update()),mt.lookAt(i.t)}function T_(i,e){if(!e){tf(i),vn=null;return}vn={t0:performance.now(),dur:e,p0:mt.position.clone(),p1:i.p,q0:tn.target.clone(),q1:i.t}}function lr(i,e=!1){el(),ua=!1,rl=i,document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===i))),T_(mh(i),e?0:850)}function el(){let i=Z("lienzo"),e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;Lt.setSize(e,t,!1),Lt.domElement.style.width=`${e}px`,Lt.domElement.style.height=`${t}px`,mt.aspect=e/t,mt.updateProjectionMatrix(),it()}var nt={},tl=[],Ms=[],Ko={},Wp={};function sT(i){return i?i.startsWith("termometro")||i.startsWith("soporte_pinza")||i==="estuche"?"termo":i.startsWith("vaso")?"servir":i.startsWith("mechero_caja_cerillos")||i.startsWith("mechero_cerillo")?"cerillo":i.startsWith("mechero_llave")?"gas":i.startsWith("mechero_collarin")?"aire":i.startsWith("mechero_flama")?null:i.startsWith("mechero")?"mechero":null:null}var d_={conocer:["termometro"],mirar:["termometro"],leer:["termometro"],anotar:["termometro"],sujetar:["termometro"],bajar:["termometro","soporte_pinza"],guardar:["termometro","estuche"],servir:["vaso_cuerpo"],cerillo:["mechero_caja_cerillos","mechero_cerillo"],gas:["mechero_llave_palanca"],aire:["mechero_collarin"]},sr=[],nf=null,Nt=null,nl=null,rf=.09,Ir=0,Ss=0,Vo=0,w_=[],A_=[],R_=[],zt=null,Yp=null,Dr=null,oa=null,jo=null,ys=.03,ca=0,Wo=0,qo=null,sa=null,Ho=null;function C_(i){for(;i;){if(sr.some(e=>e.nodo===i.name))return i.name;i=i.parent}return null}function af(i){for(;i;){if(i.name&&(nt[i.name]||i.name==="estuche"))return i.name;i=i.parent}return null}function Jp(i){let e=new _t;return i.updateMatrixWorld(!0),i.traverse(t=>{t.isMesh&&af(t.parent)===i.name&&e.expandByObject(t)}),e}var oT=i=>i.material?.userData?.tipo;function lT(i){let[e,t,n,r]=i;for(let m of i)en.add(m),m.traverse(v=>{/^(termometro|soporte|vaso|mechero)/.test(v.name)&&(nt[v.name]=v)});for(let m of Object.keys(d_))Ko[m]={material:Qc(),mallas:[]};let a=[];for(let m of i)m.traverse(v=>{v.isMesh&&a.push(v)});for(let m of a){let v=m.material,b=af(m);m.material=na(v);let x=oT(m);if(x==="flama"){m.material=new Bt({color:"#"+v.userData.cv_hex,transparent:!0,opacity:.8,blending:Ei,depthWrite:!1}),m.material.userData.tipo="flama",m.raycast=()=>{};continue}if(x==="liquido"){m.material.transparent=!0,m.material.depthWrite=!1,m.material.uniforms.uOpacidad.value=.5,m.renderOrder=1,m.raycast=()=>{};continue}tl.push(m),b&&(x==="toon"||x==="metal"||x==="coral")&&Ar(m,qE(m,{soporte_base:.0011,soporte_varilla:.0011,mechero_base:.0011}));for(let[M,y]of Object.entries(d_)){let S=x==="vidrio"?null:y.find(D=>{let R=m;for(;R;){if(R.name===D)return!0;R=R.parent}return!1});if(!S)continue;let P=Ar(m,.0017,Ko[M].material);P.visible=!1,P.renderOrder=2,P.userData.nodo=S,Ko[M].mallas.push(P)}}for(let m of Object.keys(nt))Wp[m]={p:nt[m].position.clone(),q:nt[m].quaternion.clone()};t.updateMatrixWorld(!0);let s=new _t().setFromObject(t);t.position.y=-s.min.y,nt.soporte_anillo.position.y=$E,t.updateMatrixWorld(!0),Ss=Jp(nt.soporte_tela).max.y,Vo=Jp(nt.soporte_base).max.y,n.position.set(0,Ss,0),Ir=Ss+Ii[0][1],r.position.set(0,Vo,0),nt.mechero_llave_gas.position.y=Wp.mechero_llave_gas.p.y-Vo;for(let m of["mechero_caja_cerillos","mechero_cerillo"])nt[m]&&(nt[m].position.y=Wp[m].p.y-Vo,nt[m].position.x+=.02);nl=nt.vaso_liquido,n.updateMatrixWorld(!0),rf=new _t().setFromObject(nl).max.y-Ss;for(let m of["vaso_arena","vaso_sal"])nt[m].visible=!1;for(let m of["mechero_flama_azul","mechero_flama_cono","mechero_flama_amarilla"])nt[m].visible=!1;Nt=nt.termometro;let l=new tt(new ti(.62,.002,.52),na({name:"mesa_t",userData:{cv_tipo:"toon",cv_hex:"C9CFD8"}}));l.position.set(.03,-.0011,-.02),en.add(l),Ho=new Mn,Ho.name="estuche";let o=na({name:"estuche_t",userData:{cv_tipo:"toon",cv_hex:"2F4A6B"}}),c=na({name:"estuche_fondo",userData:{cv_tipo:"toon",cv_hex:"D9D2C3"}});for(let[m,v,b,x,M,y,S]of[[.33,.004,.034,0,.002,0,o],[.322,.001,.026,0,.0045,0,c],[.33,.014,.004,0,.007,.015,o],[.33,.014,.004,0,.007,-.015,o],[.004,.014,.034,.163,.007,0,o],[.004,.014,.034,-.163,.007,0,o]]){let P=new tt(new ti(m,v,b),S);P.position.set(x,M,y),S===o&&Ar(P,6e-4),Ho.add(P),tl.push(P)}Ho.position.copy(ha),en.add(Ho);let h=na({name:"piel_t",userData:{cv_tipo:"toon",cv_hex:"D9A07A"}});qo=new Mn;for(let[m,v,b]of[[-.008,.006,.4],[.008,.006,-.4],[0,-.008,0]]){let x=new tt(new Wr(.0055,.024,4,10),h);x.position.set(m,.29,v),x.rotation.z=b,Ar(x,6e-4),qo.add(x)}qo.visible=!1,Nt.add(qo),sa=new tt(new Wr(.0062,.03,4,10),h),sa.position.set(0,.008,.012),sa.rotation.x=Math.PI/2,Ar(sa,6e-4),sa.visible=!1,Nt.add(sa);let u=new Bt({visible:!1}),d=new tt(new ni(.012,.012,.31,10),u);d.position.y=.152,d.userData.nombre="termometro_cuerpo",Nt.add(d),Ms.push(d);let p=new tt(new xr(.03,10,8),u);p.userData.nombre="mechero_llave_palanca",nt.mechero_llave_palanca.add(p),Ms.push(p);let f=new tt(new ni(.016,.016,.03,12),u);f.position.y=.01,f.userData.nombre="mechero_collarin",nt.mechero_collarin.add(f),Ms.push(f);let _=new tt(new xr(.016,10,8),u);_.position.x=.018,_.userData.nombre="mechero_cerillo",nt.mechero_cerillo.add(_),Ms.push(_),cT();let g=na({name:"hielo_t",userData:{cv_tipo:"vidrio",cv_hex:"EEF7FF"}});for(let m=0;m<4;m++){let v=new tt(new ti(.016,.014,.016),g);v.rotation.set(.3*m,.7*m,.2),v.userData={x:[-.016,.014,-.004,.019][m],z:[.012,.01,-.017,-.01][m]},v.visible=!1,en.add(v),R_.push(v)}zt=c_({partes:nt,escena:en,camara:mt,lienzo:Lt.domElement,contenedor:Z("escena"),aviso:Dt,cambio:it,activo:()=>C.modo==="normal"})}function cT(){let i=new _t().setFromObject(nl).getSize(new w);ys=Math.min(i.x,i.z)/2;let e=Jp(nt.vaso_cuerpo),t=e.getSize(new w),n=Math.max(t.x,t.z)/2,r=new xr(1,8,6),a=new Bt({color:"#f4fbff",transparent:!0,opacity:.7,depthWrite:!1});for(let h=0;h<40;h++){let u=h<14,d=u?h*.45:h*2.39996,p=u?ys*.96:ys*.8*Math.sqrt(h*.618%1),f=new tt(r,a);f.userData={x:Math.cos(d)*p,z:Math.sin(d)*p,f:h*.37%1,k:.6+h*.29%1*.8,h:h*.53%1,pared:u},f.raycast=()=>{},f.visible=!1,f.renderOrder=2,en.add(f),w_.push(f)}let s=lh("255,255,255");for(let h=0;h<12;h++){let u=new vr(new Ki({map:s,transparent:!0,opacity:0,depthWrite:!1}));u.userData={f:h/12,x:Math.cos(h*2.4)*ys*.5,z:Math.sin(h*2.4)*ys*.5},u.visible=!1,u.raycast=()=>{},en.add(u),A_.push(u)}let l=ys;Yp=new tt(new Xa([new re(l-.0032,0),new re(l-.0016,3e-4),new re(l-6e-4,.0011),new re(l-1e-4,.0024)],48),new Bt({color:"#cfe6f7",transparent:!0,opacity:.75,side:Qt,depthWrite:!1})),Dr=new tt(new Va(l-.003,40),new Bt({color:"#d9ecf8",transparent:!0,opacity:.28,depthWrite:!1})),Dr.rotation.x=-Math.PI/2;for(let h of[Yp,Dr])h.raycast=()=>{},h.renderOrder=2,h.visible=!1,en.add(h);oa=new tt(new ni(n+4e-4,n+4e-4,.014,40,1,!0),new Bt({color:"#1d1b1a",transparent:!0,opacity:0,depthWrite:!1})),oa.position.set(0,e.min.y+.007,0),oa.raycast=()=>{},oa.visible=!1,en.add(oa);let o=[],c=n+6e-4;for(let h=0;h<5;h++){let u=-.9+h*.32,d=e.min.y+.004;for(let p=0;p<6;p++){let f=u+Math.sin(h*7+p*3)*.08,_=d+.006+(h+p)%3*.003;o.push(new w(Math.sin(u)*c,d,Math.cos(u)*c),new w(Math.sin(f)*c,_,Math.cos(f)*c)),u=f,d=_}}jo=new $i(new rt().setFromPoints(o),new bi({color:"#3a3f46"})),jo.visible=!1,jo.raycast=()=>{},en.add(jo)}function hT(i,e){let t=C.volumen_del_vaso>0&&!C.vaso_estrellado,n=C.temperatura_del_agua,r=C.ebullicion,a=Math.max(.004,e-Ir),s=t&&Kp(),l=t?or((n-40)/30,0,1):0,o=t&&Un()?or((n-72)/(r-72),0,1):0;w_.forEach((h,u)=>{let d=h.userData;if(d.pared){h.visible=u<Math.round(14*l*(s?.3:1)),h.visible&&(h.scale.setScalar(6e-4*d.k),h.position.set(d.x,Ir+.002+d.h*(a-.004),d.z));return}let p=0,f=0;if(s)f=(d.f+i/(700*d.k))%1,p=(.0012+.0016*d.k)*(.6+.6*f);else if(o>0&&u-14<Math.round(26*o)){f=(d.f+i/(1100*d.k))%1;let _=.25+.5*o;p=f<_?(9e-4+7e-4*d.k)*(1-f/_):0}h.visible=p>1e-4,h.visible&&(h.scale.setScalar(p),h.position.set(d.x+Math.sin(i/180+u)*6e-4,Ir+.002+(a-.003)*f,d.z))});let c=t?s?1:or((n-85)/(r-85),0,1)*.35:0;A_.forEach(h=>{if(h.visible=c>.01,!h.visible)return;let u=(h.userData.f+i/3200)%1,d=.012+.05*u;h.position.set(h.userData.x+Math.sin(i/900+h.userData.f*9)*.006*u,e+.004+.09*u,h.userData.z),h.scale.set(d,d*1.3,1),h.material.opacity=.42*c*Math.sin(Math.PI*u)*(1-.3*u)});for(let h of[Yp,Dr])h.visible=t,h.position.set(0,e+(h===Dr?1e-4:-2e-4),0);s?(Dr.scale.set(1+.02*Math.sin(i/60),1+.02*Math.cos(i/47),1),Dr.position.y+=6e-4*Math.sin(i/37)):Dr.scale.set(1,1,1),oa.visible=ca>.02,oa.material.opacity=Math.min(.85,ca),jo.visible=C.vaso_estrellado}function uT(i){C.tipo_de_flama==="luminosa"&&C.volumen_del_vaso>0&&!C.vaso_estrellado&&(ca=Math.min(1,ca+i/8),ca>.25&&(C.hollin=!0)),ef()&&C.volumen_del_vaso<=0&&!C.vaso_estrellado?(Wo+=i,Wo>4&&(C.vaso_estrellado=!0,Wo=0,On.crujido(),ln(40),Dt("¡Crac! El vaso vacío se estrelló con la flama. Apaga el mechero y pon otro vaso en «Vaso»: el agua va antes de encender."))):Wo=0}var cn=null,ui=null;function dT(i=C.sujeto){return i==="pinza"?{p:new w(0,Ir+C.alto*bh,0),r:new $t(0,0,0)}:i==="mano"?{p:new w(.05,Ir+.12,.13),r:new $t(.12,0,-.18)}:{p:new w(ha.x-.152,.0095,ha.z),r:new $t(0,0,-Math.PI/2)}}function dh(i,e=650){let t={p:Nt.position.clone(),q:Nt.quaternion.clone()};C.sujeto=i,cn={t0:performance.now(),dur:e,de:t},it()}var qp=new Tt;function pT(i){if(!Nt)return;let e=da(),t=dT();if(ui){let r=Math.min(1,(i-ui.t0)/1600),a=ha.z+(tT-ha.z)*Math.min(1,r*1.6),s=Math.max(0,r*1.6-1)/.6;t={p:new w(.03,.0035-.25*s*s,a+.04*s),r:new $t(r*9,0,-Math.PI/2)},r>=1&&_T()}if(qp.setFromEuler(t.r),cn){let r=Math.min(1,(i-cn.t0)/cn.dur),a=b_(r);Nt.position.lerpVectors(cn.de.p,t.p,a),Nt.position.y+=Math.sin(r*Math.PI)*.04,Nt.quaternion.slerpQuaternions(cn.de.q,qp,a),r>=1&&(cn=null,On.pinza())}else Nt.position.copy(t.p),Nt.quaternion.copy(qp);qo.visible=C.sujeto==="mano"&&!cn,sa.visible=C.dedo_en_bulbo,C.sujeto==="pinza"&&!cn&&(nt.soporte_pinza.position.y=Nt.position.y+JE-nt.soporte.position.y),nt.termometro_columna.scale.y=(.085+(or(e.lectura,-10,110)+10)*.0015833-.015)/(.275-.015),nl.visible=C.volumen_del_vaso>0,nl.scale.y=Math.max(.001,(S_(C.volumen_del_vaso)-Ii[0][1])/(rf-Ii[0][1]));let n=Ir+yh()*bh;zt.dibujar(i),hT(i,n),R_.forEach((r,a)=>{r.visible=C.hielo>0&&C.volumen_del_vaso>0&&a<Math.ceil(C.hielo/.75),r.position.set(r.userData.x,n-.003,r.userData.z)})}var al=23,ci=[];function P_(i){if(C.volumen_del_vaso<=0)return;let e=C.temperatura_del_agua;if(C.hielo>0?(C.hielo=Math.max(0,C.hielo-i*(Un()?hh():.06)),e=0):Un()?e=Math.min(C.ebullicion,110-(110-e)*Math.exp(-i*hh()/5)):e=C.ambiente+(e-C.ambiente)*Math.exp(-i/25),C.temperatura_del_agua=e,Un()&&C.hielo<=0&&e>=C.ebullicion-.01){let t=C.volumen_del_vaso;C.volumen_del_vaso=Math.max(0,t-fT*hh()*i),t>60&&C.volumen_del_vaso<=60&&Dt("Queda poca agua: se está yendo en vapor. Apaga el mechero o sirve más antes de que el vaso se quede seco.")}}var fT=8;function sl(){let i=C.ambiente;if(C.dedo_en_bulbo)return QE;if(C.sujeto!=="pinza"||C.volumen_del_vaso<=0)return i;let e=ws(),t=or(e/14,0,1),n=C.temperatura_del_agua,r=n-(e<76?2*((76-e)/76)*(n-i)/(100-i):0);return Qp()&&Un()&&(r=n+6),i+(r-i)*t}function mT(i,e){if(!Z("respuesta").hidden)return!1;let n=i/1e3,r=C.real,a=C.temperatura_del_agua;uT(n),(Un()||C.minuto>0)&&(C.minuto+=Un()?n/u_:0),P_(Un()?n/u_:n/60);let s=sl();for(al=s,C.temperatura_del_bulbo=s,C.real+=(s-C.real)*(1-Math.pow(.5,n/ZE)),Math.abs(s-C.real)<.004&&(C.real=s),ci.push([e,C.real]);ci.length>2&&ci[1][0]<=e-3e3;)ci.shift();if(C.estable=e-ci[0][0]>=2900?Math.abs(C.real-ci[0][1])<.2:ci.every(([,l])=>Math.abs(l-C.real)<.05)&&Math.abs(s-C.real)<.05,C.real>35?C.enfriado_al_aire=!1:ws()===0&&Math.abs(C.real-C.ambiente)<2&&(C.enfriado_al_aire=!0),Qp()&&Un()&&(C.toco_el_vaso=!0),C.ojosMeta!==null){let l=C.ojosMeta-C.ojos,o=160*n;return C.ojos=Math.abs(l)<=o?C.ojosMeta:C.ojos+Math.sign(l)*o,C.ojos===C.ojosMeta&&(C.ojosMeta=null),!0}return Math.abs(C.real-r)>1e-4||Math.abs(C.temperatura_del_agua-a)>1e-5||Un()||C.dedo_en_bulbo||C.volumen_del_vaso>0&&C.temperatura_del_agua>85||ef()}function gh(){if(C.volumen_del_vaso<=0){Dt("El vaso está vacío: sirve agua primero.");return}if(!Un()&&C.minuto===0){Dt("Enciende el mechero: la tabla cuenta desde que se enciende.");return}let i=Math.floor(C.minuto);P_(i+1-C.minuto),C.minuto=i+1,yn(),On.interruptor()}var L_=4500,p_=0;function Dt(i,e=L_){let t=C.modo==="ocular"?Z("o-aviso"):Z("aviso");C.modo==="ocular"?t.textContent=i:Z("aviso-texto").textContent=i,t.hidden=!1,clearTimeout(p_),p_=setTimeout(ol,e)}function ol(){Z("aviso").hidden=!0,Z("o-aviso").hidden=!0}var Ts=[],sf={toca_el_fondo:()=>"¡El bulbo toca el fondo! Mide el vidrio caliente, no el agua: la columna brinca. Súbelo un poco.",medio_sumergido:()=>"Con el bulbo casi fuera del agua marca el aire, no el agua. Bájalo: el bulbo entero dentro.",paralaje:i=>`Leíste con los ojos ${i.ojos>0?"arriba":"abajo"} de la columna: la raya parece otra. Mira cómo cambia al bajar a nivel.`,leer_antes:()=>"La columna todavía se mueve: espera a que se detenga para leer.",sacarlo_para_leer:()=>"Fuera del agua la columna ya está bajando: esa lectura no es la del agua. Regrésalo y léelo dentro.",tocar_el_bulbo:()=>"¡Tu dedo calienta el bulbo! La columna sube hacia 34 °C. Tómalo por arriba, nunca por el bulbo.",choque_termico:()=>"¡Crac! Lo metiste caliente al agua fría: el vidrio del bulbo se estrelló. Déjalo enfriar al aire antes.",orilla:()=>"Acostado en la orilla rueda… y cae. Se rompió: no recojas el vidrio con la mano, avisa. Déjalo en su estuche.",columna_cortada:()=>"La columna está cortada (tiene un hueco): marca varios grados de más. No midas con él: avisa."},$p=["sacarlo_para_leer","medio_sumergido","paralaje","leer_antes","columna_cortada"],gT=["gas_antes","fuga","cerillo_consumido","calada","sopla","tocar_caliente","vaso_vacio"];sf.calentar_con_amarilla=()=>"La flama amarilla deja hollín negro en el vaso y casi no calienta: gira el collarín hasta que la flama sea azul.";function D_(i,e=!1){for(let t of Ts){let n=(e||!$p.includes(t.id))&&!!t.f(i);n&&!t.activo&&(t.cuenta&&(Ni.error(t.id),C.errores_de_cuidado++),!$p.includes(t.id)&&!gT.includes(t.id)&&(Dt(sf[t.id]?.(i)||t.consecuencia),ln(30)),t.id==="toca_el_fondo"&&Ip("termometro"),t.id==="choque_termico"&&(C.estrellado=!0,On.crujido()),t.id==="paralaje"&&(C.errores_de_paralaje++,C.ojosMeta=0,On.pinza()),it()),t.activo=n}}function yn(){C.respondio=!1,C.anotando=!1,it()}function ll(i,e=!1){if(C.sujeto!=="pinza")return;let t=+or(i,0,xh).toFixed(1);t!==C.alto&&(Math.floor(t/5)!==Math.floor(C.alto/5)&&On.trinquete(.3),t===0&&C.alto>0&&(Ip("termometro",{gan:.8}),ln(15)),C.alto=t,yn(),e&&it())}function I_(){cn||ui||(C.sujeto==="mesa"?(C.guardado=!1,C.en_la_orilla=!1,C.alto=xh,dh("pinza")):C.sujeto==="mano"?dh("pinza"):ws()>0?(dh("mano"),Dt("Lo sacaste del agua: la columna ya empezó a bajar. Se lee dentro del líquido.",3500)):of(),yn())}function of(){if(!(cn||ui)){if(C.sujeto==="pinza"&&ws()>0){Dt("Primero súbelo fuera del agua.");return}if(!C.enfriado_al_aire){Dt("Todavía está caliente: déjalo enfriar al aire antes de guardarlo.");return}C.en_la_orilla=!1,C.guardado=!0,C.estrellado=!1,C.sujeto!=="mesa"?dh("mesa"):it()}}function N_(){cn||ui||(C.guardado=!1,C.sujeto="mesa",C.en_la_orilla=!0,ui={t0:performance.now()},it())}function _T(){ui=null,On.crujido(),ln(40),it()}function lf(i=50,e=x_){if(C.vaso_estrellado){Dt("Está estrellado: no lo uses. Pon otro vaso en «Vaso».");return}if(C.volumen_del_vaso>=250){Dt("Ya tiene 250 mL: con más se derrama al hervir.");return}let t=Math.min(250,C.volumen_del_vaso+i),n=t-C.volumen_del_vaso;C.temperatura_del_agua=C.volumen_del_vaso>0?(C.temperatura_del_agua*C.volumen_del_vaso+e*n)/t:e,C.volumen_del_vaso=t,On.servir(),ln(8),yn()}function Xo(i){if(ef()){Dt("Apaga el mechero antes de cambiar el agua.");return}C.vaso_estrellado=!1,C.hollin=!1,ca=0,C.anotaciones=[],C.minAnotado=-1,C.minuto=0,C.lecturas_anotadas=0,C.lecturas_en_ebullicion=0,i==="vaciar"?(C.volumen_del_vaso=0,C.hielo=0,C.temperatura_del_agua=C.ambiente):(C.volumen_del_vaso=200,C.temperatura_del_agua=y_[i],C.hielo=i==="hielo"?3:0),On.vidrio(),yn()}function vT(i=!C.encendido){zt.mechero(i),hf(),yn()}function Mh(i){C.ojosMeta=null,C.ojos=or(Math.round((C.ojos+i)*10)/10,-120,120),yn()}var O_={modo:"leer"};function Oi(i=!0,e="leer"){if(Z("respuesta").hidden=!i,!i){it();return}O_.modo=e,Z("respuesta-titulo").textContent=e==="anotar"?`Minuto ${Math.floor(C.minuto)}: ¿qué marca?`:"¿Qué temperatura marca?",Z("respuesta-sub").textContent=e==="anotar"?"Anótala en tu tabla, con una décima. El reloj se detiene mientras escribes.":"Escríbela en grados Celsius, con una décima. El reloj se detiene mientras escribes.",Z("respuesta-nota").hidden=!0,Z("respuesta-valor").value="",fh||Z("respuesta-valor").focus()}function F_(i){var s;let e=parseFloat(String(i).replace(",",".").replace(/[^\d.\-]/g,"")),t=l=>{Z("respuesta-nota").textContent=l,Z("respuesta-nota").hidden=!1};if(!Number.isFinite(e))return t("Escribe la temperatura con números, por ejemplo 23.5"),!1;C.respuesta=e,C.respondio=!0,C.anotando=O_.modo==="anotar",C.respuestas_dadas++;let n=da();D_(n,!0);let r=$p.map(l=>Ts.find(o=>o.id===l&&o.activo)).find(Boolean);if(hi?.reto.activo&&z_(n,{bloqueo:r?.id||null,v:e}),r)return C.respondio=!1,C.anotando=!1,t(sf[r.id](n)),ln(30),it(),!1;if(((s=Ni.datos()).respuestas||(s.respuestas=[])).push({dif:+(e-n.lectura).toFixed(2),dif_agua:+(e-C.temperatura_del_agua).toFixed(2),reto:hi?.reto.activo?It.id:null}),Ni.pasos(0),Oi(!1),hi?.reto.activo&&!C.anotando)return it(),!0;let a=Math.abs(e-n.lectura);if(C.anotando){let l=Math.floor(C.minuto);l===C.minAnotado?Dt(`Ya anotaste el minuto ${l}: espera al siguiente.`):(C.anotaciones.push({m:l,t:e}),C.minAnotado=l,a<=1?(C.lecturas_anotadas++,n.hirviendo&&C.lecturas_en_ebullicion++,Dt(`Anotado: minuto ${l}, ${e.toFixed(1)} °C.`,2200)):Dt("Anotado, pero no coincide con la columna (± 1 °C): esa no cuenta. Revisa la raya de la punta."))}else a>.5?(Dt("No coincide con la columna: lee el número de abajo y cuenta las rayas hasta la punta."),C.respondio=!1):Dt(`¡Bien! Marca ${e.toFixed(1)} °C.`);return it(),!0}function U_(){if(C.avisado=!0,yn(),hi?.reto.activo){z_(da(),{avisar:!0});return}Dt(C.columna_cortada?"Bien visto: la columna está cortada. Se reúne con golpecitos suaves, en vertical (lo hace el maestro).":C.estrellado?"Sí: el bulbo está estrellado. Pide otro termómetro.":"Revisa bien: este termómetro está entero.")}var qt=null,xn=null,hi=null,Ni=null,ph=[],It=null,Zp=null,bn=null,Yo=0,Jo=[],bT={normal:{conocer:"#b-conocer",mirar:"#b-ocular",leer:"#b-responder",anotar:"#b-ocular",esperar:"#b-ocular"},ocular:{mirar:".t-campo",leer:"#o-responder",anotar:"#o-anotar",esperar:"#o-esperar",bajar:"#o-volver"}};function xT(){let{nota:i,...e}=ut.datos.arranque_usar||{};return{...nT,...ut.inicial,...e,anotaciones:[],modo:C.modo,conocer:C.conocer}}function cf(i){cn=null,ui=null;let{nota:e,inmersion_mm:t,temperaturas:n,...r}=i||{};Object.assign(C,xT(),r),t!==void 0&&(C.alto=t>0?+(yh()-t).toFixed(1):xh),C.real=C.temperatura_del_bulbo=al=sl(),ci=[],ca=C.hollin?.5:0,Wo=0,zt?.reiniciar(C),hf();for(let a of Ts)a.activo=!1}function hf(){if(zt)for(let i of Object.keys(xs))C[i]=zt.Q[i]}function yT(){Ts=ut.errores.filter(a=>a.en_esta_pagina!==!1).map(a=>({...a,f:gs(a.cuando)||(()=>!1),activo:!1}));let i=Ts.filter(a=>a.cuenta).map(a=>a.id);Ni=k0("termometro-sesion-v1",i),window.__sesion=Ni;let e=Object.fromEntries([...ut.cuidado.antes,...ut.pasos,...ut.cuidado.despues].map(a=>[a.id,a])),t=Object.fromEntries([...ut.datos.guia,...ut.datos.cuidado.antes,...ut.datos.cuidado.despues].map(a=>[a.id,a])),n={leer:[["Escribir la temperatura",()=>Oi(!0,"leer")]],anotar:[["Anotar",()=>Oi(!0,"anotar")],["Esperar 1 min",gh]],hervir:[["Anotar",()=>Oi(!0,"anotar")],["Esperar 1 min",gh]],concluir:(t.concluir.opciones||[]).map((a,s)=>[t.concluir.textos_opciones?.[s]||a,()=>B_(a)]),guardado:[["En su estuche",of],["Acostado en la orilla",N_]]},r=()=>!C.encendido&&C.cerillo!=="encendido_en_la_boca"?"cerillo":"gas";Jo=(ut.datos.orden_guiame||ut.pasos.map(a=>a.id)).map(a=>({...e[a],acciones:n[a]||null,...a==="gas"?{control:r}:{}})),qt=B0({pasos:Jo,sesion:Ni,listo:"Mediste como en el laboratorio: bulbo dentro sin tocar el vaso, ojos a nivel, la curva hasta hervir y el termómetro frío en su estuche.",alListo:()=>{Yo||(Yo=setTimeout(()=>{Yo=0,qt.G.paso>=Jo.length&&il(!1)},L_))}}),qt.llenarLista(),xn=F0({partes:nt,parteDe:C_,parteEn:df,camara:mt,lienzo:Lt.domElement,escena:Z("escena"),zonaLibre:TT,titulo:()=>nf?.f[0]||"",activo:()=>C.modo==="normal",cambio:it,grosor:9e-4}),ph=ut.retos.map(a=>({...a,cond:a.condiciones.map(s=>({texto:s.texto,f:gs(s.se_cumple)||(()=>!1)}))})),Zp={empezar(){qt.G.activa&&il(!1),cf(It.arranque),It.temperaturas&&(C.temperatura_del_agua=It.temperaturas[0],C.real=C.temperatura_del_bulbo=al=sl(),ci=[]),C.modo==="normal"&&lr("completa"),it()},alEmpezar(){Dt(`¡Reto! ${It.texto}`),it()}},k_(0),hi=H0({preguntas:ut.preguntas,sesion:Ni,abrirResumen:cl,vibrar:ln,reto:Zp,perfecto:"¡Perfecto! Ahora demuéstralo con el termómetro.",repaso:"Repasa con «Conocer las partes» o sigue con el reto práctico."})}function B_(i){C.respuesta=i,Dt(i==="se_queda_igual"?"Así es: mientras hierve, el calor se usa en volver vapor el agua y la temperatura no sube.":"Mira tu tabla: los últimos puntos, ¿siguen subiendo?"),it()}function k_(i){It=ph[i%ph.length],It.i=i%ph.length,Object.assign(Zp,{titulo:It.titulo,texto:`${It.texto} Debes cumplir: ${It.condiciones.map(e=>e.texto.toLowerCase()).join("; ")}.`,boton:`Empezar reto (${It.tiempo_s} s)`,limite:It.tiempo_s*1e3,fueraDeTiempo:"Se acabó el tiempo. Recuerda: bulbo dentro sin tocar el vaso, ojos a la altura de la punta y esperar a que la columna se detenga.",bien:{leer_tres:"Tres lecturas bien y con los ojos a nivel. Así se lee un termómetro.",hervir:`El agua hirvió a ${C.ebullicion} °C y la temperatura se quedó quieta aunque la flama seguía.`,columna:"Bien: con la columna cortada marca de más. Se revisa antes de medir."}[It.id]||"¡Logrado!"})}function z_(i,{bloqueo:e=null,v:t=null,avisar:n=!1}={}){if(!hi?.reto.activo)return;let r=()=>It.cond.find(l=>!l.f(da())),a=(l,o)=>{l?(hi.terminarReto(!0),k_(It.i+1)):hi.terminarReto(!1,`Faltó: ${o.texto.toLowerCase()}.`,"condicion")};if(It.id==="leer_tres"){if(C.errores_de_paralaje>0){a(!1,It.cond[1]);return}if(e||t===null||C.anotando)return;if(Math.abs(t-i.lectura)>.5){Dt("No coincide: vuelve a leer la raya de la punta.");return}if(C.lecturas_bien++,C.lecturas_bien>=It.temperaturas.length){let l=r();a(!l,l);return}C.respondio=!1,C.temperatura_del_agua=It.temperaturas[C.lecturas_bien],C.real=C.temperatura_del_bulbo=al=sl(),ci=[],C.ojos=80,Dt(`Bien. Siguiente vaso (${C.lecturas_bien+1} de 3): los ojos vuelven arriba.`);return}if(It.id==="columna"){if(t!==null){a(!1,It.cond[1]);return}if(n){let l=r();a(!l,l)}return}if(e||t===null||C.anotando)return;let s=r();a(!s,s)}function cl(i=!0){if(Z("resumen").hidden=!i,!i)return;let e=Ni.datos(),t=e.respuestas||[],n=z0(e,ut.resumenErrores.filter(([r])=>Ts.some(a=>a.id===r)),ut.preguntas.length);n.push(["Lecturas escritas / diferencia media con la columna",t.length?`${t.length} / ${(t.reduce((r,a)=>r+Math.abs(a.dif),0)/t.length).toFixed(1)} °C`:"—"]),G0(Z("resumen-lista"),n),Z("resumen-ok").focus()}function il(i=!0){clearTimeout(Yo),Yo=0,ol(),qt.reiniciar(i),Z("pasos").hidden=!i,Z("b-guia").setAttribute("aria-pressed",String(i)),i?(cf(ut.datos.arranque_guia),Z("ficha").hidden=!0,Z("pista").hidden=!0,xn.quitar(),C.modo==="normal"&&lr("completa")):Z("pista").hidden=!1,it()}function MT(i){let e=qt.actual(i);return e?{id:e.paso.id,control:e.control,texto:`Paso ${e.n} de ${e.de} · ${e.texto}`}:null}var ST={revisar:"estuche",sujetar:"estuche",agua:"completa",bajar:"completa",cerca:"completa",leer:"completa",cerillo:"mechero",boca:"mechero",gas:"mechero",azul:"mechero",apagar:"mechero",sacar:"completa",enfriar:"completa",guardado:"completa"},f_="";function ET(){let i=bn?`${C.modo}:${qt.G.paso}`:"";if(i===f_)return;f_=i,bn&&!Rn.activo&&!Z("ficha").hidden&&(Z("ficha").hidden=!0,xn?.quitar());let e=bn&&ST[bn.id];e&&C.modo==="normal"&&!Rn.activo&&(e!==rl||ua)&&lr(e)}function G_(i){let e=Ko[i.control]?.mallas;if(!e)return null;if(i.control!=="cerillo")return e;let t=i.id!=="cerillo"&&C.cerillo!=="guardado"?"mechero_cerillo":"mechero_caja_cerillos",n=e.filter(r=>r.userData.nodo===t);return n.length?n:e}function _h(i,e=sr.find(t=>t.nodo===i)){C.modo!=="normal"||!e||(nf=e,O0(e.f),Z("pista").hidden=!0,xn.seleccionar(e.nodo),Z("etiqueta").textContent=e.f[0],(e.nodo==="termometro_cuerpo"||e.nodo==="termometro_columna")&&(C.revisado=!0,it()))}function hl(i=!C.conocer){C.conocer=i,Z("b-conocer").setAttribute("aria-pressed",String(i)),Z("conocer-banda").hidden=!i,Z("pista").hidden=i||qt.G.activa,i||(V_(!1),Z("ficha").hidden=!0,xn.quitar(),nf=null)}var Rn={activo:!1,i:0};function Sh(i){Rn.i=or(i,0,sr.length-1);let e=sr[Rn.i];_h(e.nodo,e),Z("rec-num").textContent=`${Rn.i+1} de ${sr.length}`,Z("rec-ant").disabled=Rn.i===0,Z("rec-sig").disabled=Rn.i===sr.length-1;let t,n;if(e.punto)Nt.updateMatrixWorld(!0),t=new w(...e.punto).applyMatrix4(Nt.matrixWorld),n=.05;else{let r=xn.caja();t=r.getCenter(new w),n=Math.min(.16,r.getSize(new w).length())}ua=!1,T_({p:t.clone().addScaledVector(new w(.45,.4,1.1).normalize(),Math.max(uh(Math.max(n*.55,.03))*1.35,.12)),t},900)}function H_(){C.modo==="normal"&&(C.conocer||hl(!0),Rn.activo=!0,Z("conocer-banda").hidden=!0,Z("recorrido").hidden=!1,Z("escena").classList.add("enfoque"),Sh(0))}function V_(i=!0){Rn.activo&&(Rn.activo=!1,Z("recorrido").hidden=!0,Z("escena").classList.remove("enfoque"),Z("conocer-banda").hidden=!C.conocer,Z("ficha").hidden=!0,xn.quitar(),i&&lr("completa"))}function TT(){let i=Lt.domElement.getBoundingClientRect(),e=0;for(let r of[Z("vistas"),document.querySelector(".barra"),Z("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.bottom<i.top+i.height*.6&&(e=Math.max(e,a.bottom-i.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),n=t.left>i.left+i.width/2||t.height===0?i.height:Math.min(i.height,t.top-i.top-8);return{r:i,arriba:e>i.height*.6?0:e,abajo:Math.max(n,e+60)}}var uf=new Si,m_=new re;function j_(i){let e=Lt.domElement.getBoundingClientRect();m_.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),uf.setFromCamera(m_,mt)}function df(i){j_(i);let e=uf.intersectObjects([...tl,...Ms],!1)[0];return e?sr.some(t=>t.nodo===e.object.userData.nombre)?e.object.userData.nombre:C_(e.object):null}var Xp=new w;function $o(i){j_(i);let e=uf.intersectObjects([...tl,...Ms],!1),t=null;for(let n of e){let r=n.object.userData.nombre||af(n.object),a=sT(r);if(!a){if(!t)return null;break}let s={control:a,nombre:r,bulbo:!1};if(a==="termo"&&r?.startsWith("termometro")&&(Nt.worldToLocal(Xp.copy(n.point)),s.bulbo=Xp.y<.022&&Math.abs(Xp.x)<.02),!t)t=s;else if(t.control==="servir"&&a==="termo"){t=s;break}if(t.control!=="servir")break}return t}function li(i){let e=Lt.domElement.getBoundingClientRect(),t=i.clone().project(mt);return{x:e.left+(t.x+1)/2*e.width,y:e.top+(1-t.y)/2*e.height}}function wT(){Nt.updateMatrixWorld(!0);let i=li(Nt.getWorldPosition(new w)),e=li(Nt.localToWorld(new w(0,.1,0)));return Math.max(.2,Math.hypot(e.x-i.x,e.y-i.y)/100)}var vt=null;function AT(){let i=Lt.domElement;i.addEventListener("pointerdown",t=>{if(C.modo!=="normal"||vt)return;let n=C.conocer?null:$o(t);if(!n){vt={conocer:!0,x0:t.clientX,y0:t.clientY,id:t.pointerId};return}vt={...n,x0:t.clientX,y0:t.clientY,id:t.pointerId,movio:!1,alto0:C.alto,ppm:n.control==="termo"?wT():1,t0:performance.now()},(n.control==="gas"||n.control==="aire"||n.control==="cerillo")&&(vt.mech=zt.empezar(n.control,t)),n.bulbo&&ws()<14&&!cn&&(C.dedo_en_bulbo=!0),tn.enabled=!1;try{i.setPointerCapture(t.pointerId)}catch{}it()}),i.addEventListener("pointermove",t=>{!vt||vt.conocer||t.pointerId!==vt.id||(!vt.movio&&Math.hypot(t.clientX-vt.x0,t.clientY-vt.y0)>6&&(vt.movio=!0,C.sujeto==="pinza"&&(C.dedo_en_bulbo=!1)),vt.movio&&(vt.control==="termo"&&C.sujeto==="pinza"&&ll(vt.alto0-(t.clientY-vt.y0)/vt.ppm),vt.mech&&(zt.mover(t),yn())))});let e=t=>{if(!vt||t.pointerId!==vt.id)return;let n=vt;vt=null,tn.enabled=!0;let r=C.dedo_en_bulbo;if(C.dedo_en_bulbo=!1,it(),n.mech&&zt.soltar(),n.movio||Math.hypot(t.clientX-n.x0,t.clientY-n.y0)>6)return;if(n.conocer){let s=df(t);s&&C.conocer&&_h(s);return}if(r&&performance.now()-n.t0>450)return;let a=qt?.G.activa?bn?.control:null;n.control==="termo"&&a==="conocer"&&!C.revisado?_h("termometro_cuerpo"):n.control==="termo"&&(a==="mirar"||a==="leer"||a==="anotar")&&C.sujeto==="pinza"?pf():n.control==="termo"?I_():n.control==="servir"?lf():zt.tocarPieza(n.control)&&yn()};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",t=>{vt&&t.pointerId===vt.id&&(vt.mech&&zt.soltar(),vt=null,C.dedo_en_bulbo=!1,tn.enabled=!0,it())})}var hn=Z("campo"),RT=hn.getContext("2d"),Zo=null;function CT(i){return{lectura:i.lectura,ojos:C.ojos,cortada:C.columna_cortada,estrellado:C.estrellado,anotaciones:C.anotaciones,minuto:C.minuto,calentando:i.calentando}}var W_=$0({nombre:"la lectura de cerca del termómetro",lienzo:()=>hn,debeVerse:()=>C.modo==="ocular"&&hn.getBoundingClientRect().width>0,detalle:()=>`lado ${hn.width}×${hn.height}`}),q_=Z0({nombre:"la vista 3D del termómetro",lienzo:()=>Lt.domElement,debeVerse:()=>Z("cargando").hidden});function X_(){let i=hn.getBoundingClientRect(),e=la.dprCampo(),t=Math.round((i.width||640)*e),n=Math.round((i.height||440)*e);(hn.width!==t||hn.height!==n)&&(hn.width=t,hn.height=n);let r=da();Zo=Bp(RT,t,n,CT(r)),Zo.dpr=t/(i.width||640),Z("ocular-info").textContent=`La columna marca ${r.lectura.toFixed(1)} grados. Tus ojos están ${PT()}. ${C.anotaciones.length} lecturas en tu tabla; minuto ${Math.floor(C.minuto)}.`}var PT=()=>Math.abs(C.ojos)<=5?"a la altura de la punta":`${Math.abs(Math.round(C.ojos))} mm ${C.ojos>0?"arriba":"abajo"} de la punta`;function LT(){let i=null;hn.addEventListener("pointerdown",t=>{if(Zo){i={id:t.pointerId,y:t.clientY};try{hn.setPointerCapture(t.pointerId)}catch{}}}),hn.addEventListener("pointermove",t=>{if(!i||t.pointerId!==i.id)return;let n=-(t.clientY-i.y)*Zo.dpr/Zo.ojosPx;i.y=t.clientY,Mh(n)});let e=t=>{!i||t.pointerId!==i.id||(i=null,C.ojos=Math.round(C.ojos),it())};hn.addEventListener("pointerup",e),hn.addEventListener("pointercancel",e)}function pf(){C.modo!=="ocular"&&(C.modo="ocular",ol(),C.conocer&&hl(!1),xn?.quitar(),Z("escena").hidden=!0,Z("ocular").hidden=!1,it())}function ff(){C.modo==="ocular"&&(C.modo="normal",ol(),Z("ocular").hidden=!0,Z("escena").hidden=!1,el(),it())}function ul(i=!0){if(Z("cajon").hidden=!i,!i)return;let e=(n,r,a,s,l)=>{let o=document.createElement("button");o.type="button",o.className="laminilla",o.dataset.muestra=n,o.setAttribute("aria-pressed",String(s));let c=document.createElement("strong");c.textContent=r;let h=document.createElement("span");return h.className="laminilla-ve",h.textContent=a,o.append(c,h),o.addEventListener("click",()=>{l(),ul(!1)}),o},t=Object.fromEntries(ut.resultado.muestras.map(n=>[n.id,n]));Z("cajon-lista").replaceChildren(e("vaciar","Vaciar el vaso","Tira el agua y empieza otra tabla.",C.volumen_del_vaso===0,()=>Xo("vaciar")),e("llave",`${t.ambiente.nombre} (200 mL)`,"La de todos los días: ¿a cuánto estará?",!1,()=>Xo("llave")),e("tibia",`${t.tibia.nombre} (200 mL)`,"Para practicar la lectura.",!1,()=>Xo("tibia")),e("hielo",`${t.hielo.nombre} (200 mL)`,"Con flama: ¿sube la temperatura mientras se funde?",!1,()=>Xo("hielo"))),Z("cajon-cerrar").focus()}var vh={i:0};function dl(i=!0){if(Z("foto-tarjeta").hidden=!i,!i)return;let e=ut.resultado.muestras.filter(r=>r.temperatura_C!=null),t=e[vh.i%e.length],n=Z("foto-lectura");Bp(n.getContext("2d"),n.width,n.height,{lectura:t.temperatura_C,ojos:0},{tabla:!1}),Z("foto-pie").textContent=`${t.nombre}: ${t.temperatura_C} °C`,Z("foto-nota").textContent=(t.nota?t.nota.charAt(0).toUpperCase()+t.nota.slice(1)+". ":"")+ut.resultado.lectura.como_se_lee,Z("foto-otra").textContent=`Otra lectura (${vh.i%e.length+1}/${e.length})`}function DT(i){return ui||C.en_la_orilla?"En la orilla de la mesa":C.sujeto==="mesa"?C.guardado?"En su estuche":"En la mesa":C.sujeto==="mano"?"En la mano, fuera del agua":i.toca==="fondo"?"Tocando el fondo":i.inmersion_mm>0?`${Math.round(i.inmersion_mm)} mm dentro del agua`:"En la pinza, fuera del agua"}function IT(i){Z("estado").textContent=`${DT(i)} · marca ${i.lectura.toFixed(1)} °C${i.calentando?` · min ${Math.floor(C.minuto)}`:""}`,Z("b-laminilla").textContent=`Vaso: ${Math.round(C.volumen_del_vaso)} mL${C.hielo>0?" con hielo":""}`,Z("t-altura-txt").textContent=i.toca==="fondo"?"Toca el fondo":i.inmersion_mm>0?`${Math.round(i.inmersion_mm)} mm dentro`:"Fuera del agua",document.querySelector(".t-altura").hidden=C.sujeto!=="pinza"||C.modo!=="normal",Z("v-ojos").textContent=Math.abs(C.ojos)<=5?"a nivel":`${Math.abs(Math.round(C.ojos))} mm ${C.ojos>0?"arriba":"abajo"}`,Z("v-inmersion").textContent=i.toca==="fondo"?"toca el fondo":`${Math.round(i.inmersion_mm)} mm`,Z("a-gas").textContent=C.llave>45?"Gas: cerrar":"Gas: abrir",Z("a-aire").textContent=C.collarin>30?"Aire: cerrar":"Aire: abrir",Z("a-acercar").disabled=C.cerillo!=="encendido_lejos",Z("a-cerillo").disabled=C.cerillo!=="guardado"||C.encendido,Z("o-anotar-txt").textContent=`Anotar (min ${Math.floor(C.minuto)})`}function NT(i){return C.sujeto==="mesa"?"El termómetro está en la mesa: vuelve al montaje y tócalo para ponerlo en la pinza.":C.sujeto==="mano"?"Lo tienes en la mano: fuera del agua la columna baja. Regrésalo a la pinza para leer.":i.inmersion_mm<14?"El bulbo no está dentro del agua: vuelve al montaje y arrastra el termómetro hacia abajo.":i.ojos_a_nivel?i.estable?"Ojos a nivel y columna quieta: lee el número de abajo y cuenta las rayas hasta la punta.":"La columna todavía se mueve: espera.":"Pon los ojos a la altura de la punta de la columna: arrastra arriba o abajo en el dibujo."}var g_=0;function OT(i){let e=Math.min(100,i-(g_||i));if(g_=i,Qo&&C.modo==="normal"&&Qo.revisar(i),ih("hervor",Kp(),.45),zt&&Z("respuesta").hidden&&(zt.paso(e/1e3)&&(Di=!0),hf()),Un()&&!Kp()&&C.temperatura_del_agua>75&&Math.random()<e/600&&On.hervor(),vn){let r=Math.min(1,(i-vn.t0)/vn.dur),a=b_(r);mt.position.lerpVectors(vn.p0,vn.p1,a);let s=new w().lerpVectors(vn.q0,vn.q1,a);tn.target.copy(s),mt.lookAt(s),r>=1&&(vn=null,c0(tn)),Di=!0}else C.modo==="normal"&&tn?.update()&&(Di=!0);if((cn||ui)&&(Di=!0),ut&&mT(e,i)&&(Di=!0),!Di)return;Di=!1;let t=da();qt&&(D_(t),qt.evaluar(t),bn=qt.G.activa?MT(t):null,ET()),IT(t),pT(i),C.modo==="normal"&&rl==="columna"&&!ua&&!vn&&tf(mh("columna"));for(let[r,a]of Object.entries(Ko)){let s=C.modo==="normal"&&bn?.control===r;for(let l of a.mallas)l.visible=s}Es?.apuntar(C.modo==="normal"&&bn&&!Rn.activo?G_(bn):null),document.querySelectorAll(".guiada").forEach(r=>r.classList.remove("guiada"));let n=bn&&bT[C.modo==="ocular"?"ocular":"normal"][bn.control];if(n&&document.querySelector(n)?.classList.add("guiada"),Z("o-pista-guia").textContent=bn?bn.texto:NT(t),xn?.actual()&&(xn.material.uniforms.uGrosor.value=9e-4+5e-4*(.5+.5*Math.sin(i/260))),Rp.value=xn?.actual()&&C.modo==="normal"?1:0,C.modo==="ocular"){try{X_()}catch(r){qn(r,"pintar la lectura")}W_()}else mt.updateMatrixWorld(),Uo.value.copy(iT).transformDirection(mt.matrixWorldInverse),Lt.render(en,mt),la.cuadro(i),q_(i),Es?.colocar(),xn?.colocar(),xn?.actual()&&(Di=!0)}var __=!1;function K_(){if(__)return;__=!0,Z("b-sonido").hidden=!1,Z("portada").hidden=!0,Z("escena").hidden=!1,Z("lienzo").appendChild(Lt.domElement),el(),new ResizeObserver(()=>{el(),Qo?.limites(),C.modo==="normal"&&!ua&&!vn&&tf(mh(rl))}).observe(Z("lienzo")),new ResizeObserver(it).observe(hn),tn=new Zc(mt,Lt.domElement),Object.assign(tn,{enableDamping:!0,enablePan:!1,minDistance:.08,maxDistance:2.4,maxPolarAngle:1.52,rotateSpeed:.8}),tn.addEventListener("start",()=>{ua=!0}),Es=h0({contenedor:Z("escena"),camara:mt,lienzo:Lt.domElement}),Qo=l0({camara:mt,controles:tn,lienzo:Lt.domElement,mallas:()=>tl,volver:()=>lr("completa"),lejos:()=>Math.max(...["completa","mechero","estuche"].map(e=>{let t=mh(e);return t.p.distanceTo(t.t)})),marco:!0,cambio:it,activo:()=>C.modo==="normal"&&!vn&&!vt,libre:e=>!$o(e)&&!(C.conocer&&df(e))}),lr("completa",!0),AT(),LT();let i=e=>{Z("cargando").textContent="No se pudo cargar el montaje.",v_(e)};Promise.all([Promise.all(KE),YE]).then(([e,t])=>{ut=t,window.__termometro.L=ut,sr=ut.datos.partes.map(r=>({key:r.id_ficha||r.nodo,nodo:r.nodo,f:[r.nombre,r.para_que,r.como,r.error],punto:r.punto})),y_={llave:ut.resultado.muestras.find(r=>r.id==="ambiente").temperatura_C,tibia:ut.resultado.muestras.find(r=>r.id==="tibia").temperatura_C,hielo:0};let n=new Kc().setMeshoptDecoder(d0);return Promise.all(e.map(r=>new Promise((a,s)=>n.parse(r,"",l=>a(l.scene),s)))).then(r=>{lT(r),yT(),cf(null),Z("cargando").hidden=!0,lr("completa",!0),it(),UT(),t_(en,la.p.texturas),la.p.contornoMin>0&&Hp(en,la.p.contornoMin),document.dispatchEvent(new Event("termometro-listo")),u0({clave:"termometro-bienvenida-v1",pieza:"el termómetro"})})}).catch(i),Lt.setAnimationLoop(e=>{try{OT(e)}catch(t){v_(t),Di=!0}})}var FT=.14;function UT(){en.traverse(i=>{if(!i.isMesh||i.material?.userData?.tipo!=="vidrio"||i.userData.cvVasoClaro||!i.material.uniforms?.uOpacidad)return;let e=i;for(;e&&!/^vaso/.test(e.name||"");)e=e.parent;if(!e)return;let t=i.material.clone();t.uniforms={...i.material.uniforms,uOpacidad:{value:FT}},t.userData={...i.material.userData},i.material=t,i.userData.cvVasoClaro=!0})}function v_(i){qn(i,"termómetro")}Z("empezar").addEventListener("click",K_);document.querySelectorAll("#vistas button").forEach(i=>i.addEventListener("click",()=>lr(i.dataset.vista)));Z("b-ocular").addEventListener("click",pf);Z("o-volver").addEventListener("click",ff);Z("o-nivel").addEventListener("click",()=>{C.ojosMeta=null,C.ojos=0,yn()});Z("o-anotar").addEventListener("click",()=>Oi(!0,"anotar"));Z("o-esperar").addEventListener("click",gh);Z("a-cerillo").addEventListener("click",()=>{zt?.encenderCerillo(),yn()});Z("a-acercar").addEventListener("click",()=>{zt?.acercarCerillo(),yn()});Z("a-gas").addEventListener("click",()=>{zt?.gas(),yn()});Z("a-aire").addEventListener("click",()=>{zt?.aire(),yn()});Z("a-servir").addEventListener("click",()=>lf());Z("o-avisar").addEventListener("click",U_);Z("o-verfoto").addEventListener("click",()=>{vh.i=0,dl()});Z("foto-otra").addEventListener("click",()=>{vh.i++,dl()});Z("foto-cerrar").addEventListener("click",()=>dl(!1));Z("b-laminilla").addEventListener("click",()=>ul());Z("cajon-cerrar").addEventListener("click",()=>ul(!1));Z("t-subir").addEventListener("click",()=>ll(C.alto+5,!0));Z("t-bajar").addEventListener("click",()=>ll(C.alto-5,!0));document.querySelectorAll(".b-paso button").forEach(i=>i.addEventListener("click",()=>{i.dataset.ojos?Mh(+i.dataset.ojos*5):ll(C.alto+ +i.dataset.alto*5,!0)}));document.querySelector(".b-paso[data-control=mirar]").addEventListener("keydown",i=>{(i.key==="ArrowUp"||i.key==="ArrowDown")&&(i.preventDefault(),Mh(i.key==="ArrowUp"?5:-5))});Z("b-responder").addEventListener("click",()=>Oi(!0,"leer"));Z("o-responder").addEventListener("click",()=>Oi(!0,"leer"));Z("respuesta-cerrar").addEventListener("click",()=>Oi(!1));Z("respuesta-forma").addEventListener("submit",i=>{i.preventDefault(),F_(Z("respuesta-valor").value)});Z("b-guia").addEventListener("click",()=>il(!qt.G.activa));Z("pasos-cerrar").addEventListener("click",()=>il(!1));Z("pasos-barra").addEventListener("click",()=>{let i=!Z("pasos").classList.contains("desplegada");Z("pasos").classList.toggle("desplegada",i),Z("pasos-barra").setAttribute("aria-expanded",String(i))});Z("pasos-min").addEventListener("click",()=>Z("pasos").classList.add("minimizada"));Z("pasos-pastilla").addEventListener("click",()=>Z("pasos").classList.remove("minimizada"));Z("b-conocer").addEventListener("click",()=>hl());Z("b-usar").addEventListener("click",()=>hl(!1));Z("b-recorrido").addEventListener("click",H_);Z("rec-ant").addEventListener("click",()=>Sh(Rn.i-1));Z("rec-sig").addEventListener("click",()=>Sh(Rn.i+1));Z("ficha-cerrar").addEventListener("click",()=>{Rn.activo?V_():(Z("ficha").hidden=!0,xn.quitar())});Z("b-prueba").addEventListener("click",()=>hi?.abrir(!0));Z("prueba-cerrar").addEventListener("click",()=>hi?.abrir(!1));Z("resumen-ok").addEventListener("click",()=>cl(!1));Z("resumen-cerrar").addEventListener("click",()=>cl(!1));Z("resumen-nueva").addEventListener("click",()=>{Ni.reiniciar(),cl(!0)});Z("aviso-cerrar").addEventListener("click",ol);Z("b-sonido").addEventListener("click",()=>{let i=S0();Z("b-sonido").dataset.activo=String(i),Z("b-sonido").setAttribute("aria-label",i?"Silenciar":"Activar sonido")});addEventListener("keydown",i=>{i.key==="Escape"&&(Z("respuesta").hidden?Z("cajon").hidden?Z("foto-tarjeta").hidden?C.modo==="ocular"&&ff():dl(!1):ul(!1):Oi(!1))});window.__termometro={sonda3d:()=>(Lt.render(en,mt),q_(performance.now(),!0).ultima),campoDebe:()=>W_.debe(),E:C,estado:da,abrirOcular:pf,cerrarOcular:ff,sujetar:I_,guardarEnEstuche:of,dejarEnOrilla:N_,servir:lf,llenar:Xo,mechero:vT,moverAlto:ll,moverOjos:Mh,esperarMinuto:gh,responder:F_,avisar:U_,elegir:B_,abrirGuia:il,abrirCajon:ul,abrirFoto:dl,abrirRespuesta:Oi,modoConocer:hl,ficha:_h,abrirRecorrido:H_,irA:lr,irParte:Sh,abrirResumen:cl,aviso:Dt,guia:()=>({activa:qt?.G.activa,paso:qt?.G.paso,de:Jo.length,id:Jo[qt?.G.paso]?.id||null,control:bn?.control||null}),prueba:()=>hi,reto:()=>It?.id,sesion:()=>JSON.parse(JSON.stringify(Ni.datos())),seleccion:()=>xn?.actual()?.nombre||null,fichas:()=>sr.length,puntoQue(i,e){for(let t=0;t<=70;t+=4)for(let n=0;n<(t?12:1);n++){let r=Math.round(i.x+t*Math.cos(n*Math.PI/6)),a=Math.round(i.y+t*Math.sin(n*Math.PI/6));if(document.elementFromPoint(r,a)!==Lt.domElement)continue;let s=$o({clientX:r,clientY:a});if(s&&e(s))return{x:r,y:a}}return i},pantalla(i){return mt.updateMatrixWorld(),Nt.updateMatrixWorld(!0),i==="termo"?this.puntoQue(li(Nt.localToWorld(new w(0,.2,0))),e=>e.control==="termo"&&!e.bulbo):i==="bulbo"?this.puntoQue(li(Nt.localToWorld(new w(0,.008,0))),e=>e.bulbo):i==="vaso"?this.puntoQue(li(new w(.03,Ss+.03,.035)),e=>e.control==="servir"):i==="mechero"?this.puntoQue(li(nt.mechero_canon.getWorldPosition(new w).add(new w(0,.06,0))),e=>e.control==="mechero"):i==="caja"?this.puntoQue(li(nt.mechero_caja_cerillos.getWorldPosition(new w).add(new w(0,.008,0))),e=>e.control==="cerillo"):i==="cerillo"?this.puntoQue(li(zt.cabezaMundo()),e=>e.control==="cerillo"):i==="palanca"?this.puntoQue(li(nt.mechero_llave_palanca.localToWorld(new w(.02,.004,0))),e=>e.control==="gas"):i==="collarin"?this.puntoQue(li(nt.mechero_collarin.localToWorld(new w(0,.01,0))),e=>e.control==="aire"):i==="boca"?li(zt.puntoBoca().clone()):null},bajo:(i,e)=>$o({clientX:i,clientY:e}),aLaVista(){let i=bn;if(!i||C.modo!=="normal")return null;let e=G_(i);if(!e)return null;let t={servir:"vaso",gas:"palanca",aire:"collarin",cerillo:e[0]?.userData.nodo==="mechero_cerillo"?"cerillo":"caja",bajar:(i.id==="sacar","termo")}[i.control]||"termo",n=this.pantalla(t);if(!n)return null;let r={vaso:"servir",palanca:"gas",collarin:"aire",cerillo:"cerillo",caja:"cerillo"}[t]||"termo",a=Lt.domElement.getBoundingClientRect(),s=$o({clientX:n.x,clientY:n.y}),l=n.x>=a.left&&n.x<=a.right&&n.y>=a.top&&n.y<=a.bottom,o=s?.control===r,c=document.elementFromPoint(n.x,n.y)===Lt.domElement,h=1/0,u=-1/0,d=1/0,p=-1/0,f=new w;mt.updateMatrixWorld();for(let v of e){let b=v.geometry;if(!b?.attributes?.position)continue;b.boundingBox||b.computeBoundingBox();let x=b.boundingBox;if(!x.isEmpty()){v.updateWorldMatrix(!0,!1);for(let M=0;M<8;M++){f.set(M&1?x.max.x:x.min.x,M&2?x.max.y:x.min.y,M&4?x.max.z:x.min.z).applyMatrix4(v.matrixWorld).project(mt);let y=a.left+(f.x+1)/2*a.width,S=a.top+(1-f.y)/2*a.height;h=Math.min(h,y),u=Math.max(u,y),d=Math.min(d,S),p=Math.max(p,S)}}}let _=Es?.el&&!Es.el.hidden?Es.el.getBoundingClientRect():null,g=_&&{x:_.left+_.width/2,y:_.bottom},m=g?g.x>=h-12&&g.x<=u+12&&g.y>=d-40&&g.y<=p:null;return{id:i.id,c:i.control,dentro:l,tocable:o,libre:c,flecha:m,punta:g&&[Math.round(g.x),Math.round(g.y)],pieza:[h,d,u,p].map(Math.round),x:Math.round(n.x),y:Math.round(n.y)}},listo:()=>!!qt,cambio:it,sonido:aa,mq:()=>zt,cam:()=>mt.position.toArray().map(i=>+i.toFixed(5)),irPaso(i){qt.G.paso=i,qt.G.marcados=i,it()},camaraKit:()=>Qo,ponerCam(i,e){mt.position.set(...i),e&&tn.target.set(...e),tn.update(),ua=!0,it()},objetivo:()=>tn.target.toArray(),viajando:()=>!!vn,vista:()=>rl,asentar(){C.real=C.temperatura_del_bulbo=al=sl(),ci=[],C.estable=!0,it()},pintarCampo:X_,quieto:()=>C.estable&&!cn&&!ui&&!vn&&C.ojosMeta===null,medidas:()=>({telaY:Ss,baseY:Vo,pisoVaso:Ir,liquidoTope:rf,agua:yh(),pinza:nt.soporte_pinza.getWorldPosition(new w).toArray()})};fh&&fh!=="frio"&&K_();
