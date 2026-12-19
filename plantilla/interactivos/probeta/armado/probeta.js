var Ir={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Dr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hm=0,hu=1,um=2;var No=1,dm=2,hs=3,Ni=0,jt=1,hn=2,ta=0,Oo=1,Fo=2,uu=3,du=4,pm=5;var us=100,fm=101,mm=102,gm=103,vm=104,bm=200,_m=201,xm=202,ym=203,Mm=204,Sm=205,Em=206,Tm=207,wm=208,Am=209,Rm=210,Cm=211,Pm=212,Lm=213,Im=214,pu=0,fu=1,mu=2,Tc=3,gu=4,vu=5,bu=6,_u=7,Dm=0,Nm=1,Om=2,Oi=0,xu=1,yu=2,Mu=3,Su=4,Eu=5,Tu=6,wu=7;var Uo=301,ds=302,wc=303,Ac=304,ps=1e3,fs=1001,Rc=1002,gi=1003,Cc=1004;var na=1005;var un=1006,ms=1007;var vi=1008;var bi=1009,Fm=1010,Um=1011,Bo=1012,Au=1013,Nr=1014,ur=1015,Fi=1016,Ru=1017,Cu=1018,ia=1020,Bm=35902,km=35899,zm=1021,Gm=1022,dr=1023,gs=1026,Or=1027,Hm=1028,Pu=1029,ra=1030,Lu=1031;var Iu=1033,Pc=33776,Lc=33777,Ic=33778,Dc=33779,Du=35840,Nu=35841,Ou=35842,Fu=35843,Uu=36196,Bu=37492,ku=37496,zu=37488,Gu=37489,Nc=37490,Hu=37491,Vu=37808,ju=37809,Wu=37810,qu=37811,Xu=37812,Yu=37813,Ku=37814,Ju=37815,$u=37816,Zu=37817,Qu=37818,ed=37819,td=37820,nd=37821,id=36492,rd=36494,ad=36495,sd=36283,od=36284,Oc=36285,ld=36286;var cd=2300,Fc=2301;var hd=0,ko=1,vs=2;var ud=0,Vm=1,aa="",$n="srgb",Cn="srgb-linear",dd="linear",Et="srgb";var jm=512,Wm=513,qm=514,pd=515,Xm=516,Ym=517,fd=518,md=519;var gd="300 es",vd=2e3;function Kv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Jv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Km(){let i=ka("canvas");return i.style.display="block",i}var mf={},za=null;function no(...i){let e="THREE."+i.shift();za?za("log",e,...i):console.log(e,...i)}function Jm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){let e="THREE."+(i=Jm(i)).shift();if(za)za("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){let e="THREE."+(i=Jm(i)).shift();if(za)za("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yr(...i){let e=i.join(" ");e in mf||(mf[e]=!0,Ne(...i))}function $m(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var Zm={[pu]:0,[mu]:6,[gu]:4,[Tc]:5,[fu]:1,[bu]:2,[_u]:7,[vu]:3},mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gf=1234567,Ua=Math.PI/180,Kr=180/Math.PI;function _i(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(ln[255&i]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[255&e]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[63&t|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[255&n]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function bd(i,e){return(i%e+e)%e}function $v(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Zv(i,e,t){return i!==e?(t-i)/(e-i):0}function Qs(i,e,t){return(1-t)*i+t*e}function Qv(i,e,t,n){return Qs(i,e,1-Math.exp(-t*n))}function eb(i,e=1){return e-Math.abs(bd(i,2*e)-e)}function tb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function nb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function ib(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rb(i,e){return i+Math.random()*(e-i)}function ab(i){return i*(.5-Math.random())}function sb(i){i!==void 0&&(gf=i);let e=gf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function ob(i){return i*Ua}function lb(i){return i*Kr}function cb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function hb(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _d(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ub(i,e,t,n,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),h=s((e+n)/2),u=a((e-n)/2),f=s((e-n)/2),p=a((n-e)/2),d=s((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*d,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*d,o*c);break;case"ZYZ":i.set(l*d,l*p,o*h,o*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xd(i,e){if(e.constructor===Float32Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function yd(i,e){if(e.constructor===Float32Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pn={DEG2RAD:Ua,RAD2DEG:Kr,generateUUID:_i,clamp:Ke,euclideanModulo:bd,mapLinear:$v,inverseLerp:Zv,lerp:Qs,damp:Qv,pingpong:eb,smoothstep:tb,smootherstep:nb,randInt:ib,randFloat:rb,randFloatSpread:ab,seededRandom:sb,degToRad:ob,radToDeg:lb,isPowerOfTwo:cb,ceilPowerOfTwo:hb,floorPowerOfTwo:_d,setQuaternionFromProperEuler:ub,normalize:yd,denormalize:xd},wd=class wd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wd.prototype.isVector2=!0;var re=wd,Nt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=a[s+0],p=a[s+1],d=a[s+2],v=a[s+3];if(u!==v||l!==f||c!==p||h!==d){let g=l*f+c*p+h*d+u*v;g<0&&(f=-f,p=-p,d=-d,v=-v,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),_=Math.sin(b);m=Math.sin(m*b)/_,l=l*m+f*(o=Math.sin(o*b)/_),c=c*m+p*o,h=h*m+d*o,u=u*m+v*o}else{l=l*m+f*o,c=c*m+p*o,h=h*m+d*o,u=u*m+v*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=a[s],f=a[s+1],p=a[s+2],d=a[s+3];return e[t]=o*d+h*u+l*p-c*f,e[t+1]=l*d+h*f+c*u-o*p,e[t+2]=c*d+h*p+o*f-l*u,e[t+3]=h*d-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(a/2),f=l(n/2),p=l(r/2),d=l(a/2);switch(s){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-n*c,this._z=a*h+s*c+n*l-r*o,this._w=s*h-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ad=class Ad{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),h=2*(o*t-a*r),u=2*(a*n-s*t);return this.x=t+l*c+s*u-o*h,this.y=n+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eh.copy(this).projectOnVector(e),this.sub(Eh)}reflect(e){return this.sub(Eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ad.prototype.isVector3=!0;var w=Ad,Eh=new w,vf=new Nt,Rd=class Rd{constructor(e,t,n,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],v=r[0],g=r[3],m=r[6],b=r[1],_=r[4],y=r[7],x=r[2],M=r[5],S=r[8];return a[0]=s*v+o*b+l*x,a[3]=s*g+o*_+l*M,a[6]=s*m+o*y+l*S,a[1]=c*v+h*b+u*x,a[4]=c*g+h*_+u*M,a[7]=c*m+h*y+u*S,a[2]=f*v+p*b+d*x,a[5]=f*g+p*_+d*M,a[8]=f*m+p*y+d*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*a*h+n*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,f=o*l-h*a,p=c*a-s*l,d=t*u+n*f+r*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=u*v,e[1]=(r*c-h*n)*v,e[2]=(o*n-r*s)*v,e[3]=f*v,e[4]=(h*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(s*t-n*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return Yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(e,t)),this}rotate(e){return Yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-e)),this}translate(e,t){return Yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rd.prototype.isMatrix3=!0;var Ge=Rd,Th=new Ge,bf=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function db(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=rr(r.r),r.g=rr(r.g),r.b=rr(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=Ba(r.r),r.g=Ba(r.g),r.b=Ba(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cn]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:bf,fromXYZ:_f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[$n]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:bf,fromXYZ:_f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var nt=db();function rr(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Ba(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Ta,ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ta===void 0&&(Ta=ka("canvas")),Ta.width=e.width,Ta.height=e.height;let r=Ta.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ta}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ka("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*rr(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*rr(t[n]/255)):t[n]=rr(t[n]);return{data:t,width:e.width,height:e.height}}return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pb=0,Ga=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pb++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(wh(r[s].image)):a.push(wh(r[s]))}else a=wh(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var fb=0,Ah=new w,$t=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fb++}),this.uuid=_i(),this.name="",this.source=new Ga(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:Ne(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null,$t.DEFAULT_MAPPING=300,$t.DEFAULT_ANISOTROPY=1;var Cd=class Cd{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(p+1)/2,x=(m+1)/2,M=(h+f)/4,S=(u+v)/4,C=(d+g)/4;return _>y&&_>x?_<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(_),r=M/n,a=S/n):y>x?y<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),n=M/r,a=C/r):x<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(x),n=S/a,r=C/a),this.set(n,r,a,t),this}let b=Math.sqrt((g-d)*(g-d)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-d)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cd.prototype.isVector4=!0;var vt=Cd,Xl=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new $t({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ga(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Xl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},io=class extends $t{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends $t{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ec=class Ec{constructor(e,t,n,r,a,s,o,l,c,h,u,f,p,d,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,h,u,f,p,d,v,g)}set(e,t,n,r,a,s,o,l,c,h,u,f,p,d,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=a,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=d,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ec().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/wa.setFromMatrixColumn(e,0).length(),a=1/wa.setFromMatrixColumn(e,1).length(),s=1/wa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let f=s*h,p=s*u,d=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=d+p*c,t[10]=s*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f+v*o,t[4]=d*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-d,t[6]=v+f*o,t[10]=s*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f-v*o,t[4]=-s*u,t[8]=d+p*o,t[1]=p+d*o,t[5]=s*h,t[9]=v-f*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let f=s*h,p=s*u,d=o*h,v=o*u;t[0]=l*h,t[4]=d*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let f=s*l,p=s*c,d=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=d*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+d,t[10]=f-v*u}else if(e.order==="XZY"){let f=s*l,p=s*c,d=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=s*h,t[9]=p*u-d,t[2]=d*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mb,e,gb)}lookAt(e,t,n){let r=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),yr.crossVectors(n,Un),yr.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),yr.crossVectors(n,Un)),yr.normalize(),gl.crossVectors(Un,yr),r[0]=yr.x,r[4]=gl.x,r[8]=Un.x,r[1]=yr.y,r[5]=gl.y,r[9]=Un.y,r[2]=yr.z,r[6]=gl.z,r[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],v=n[6],g=n[10],m=n[14],b=n[3],_=n[7],y=n[11],x=n[15],M=r[0],S=r[4],C=r[8],P=r[12],A=r[1],U=r[5],L=r[9],F=r[13],j=r[2],X=r[6],q=r[10],z=r[14],W=r[3],se=r[7],ce=r[11],ye=r[15];return a[0]=s*M+o*A+l*j+c*W,a[4]=s*S+o*U+l*X+c*se,a[8]=s*C+o*L+l*q+c*ce,a[12]=s*P+o*F+l*z+c*ye,a[1]=h*M+u*A+f*j+p*W,a[5]=h*S+u*U+f*X+p*se,a[9]=h*C+u*L+f*q+p*ce,a[13]=h*P+u*F+f*z+p*ye,a[2]=d*M+v*A+g*j+m*W,a[6]=d*S+v*U+g*X+m*se,a[10]=d*C+v*L+g*q+m*ce,a[14]=d*P+v*F+g*z+m*ye,a[3]=b*M+_*A+y*j+x*W,a[7]=b*S+_*U+y*X+x*se,a[11]=b*C+_*L+y*q+x*ce,a[15]=b*P+_*F+y*z+x*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],d=e[3],v=e[7],g=e[11],m=e[15],b=l*p-c*f,_=o*p-c*u,y=o*f-l*u,x=s*p-c*h,M=s*f-l*h,S=s*u-o*h;return t*(v*b-g*_+m*y)-n*(d*b-g*x+m*M)+r*(d*_-v*x+m*S)-a*(d*y-v*M+g*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(s*h-o*c)-n*(a*h-o*l)+r*(a*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],d=e[12],v=e[13],g=e[14],m=e[15],b=t*o-n*s,_=t*l-r*s,y=t*c-a*s,x=n*l-r*o,M=n*c-a*o,S=r*c-a*l,C=h*v-u*d,P=h*g-f*d,A=h*m-p*d,U=u*g-f*v,L=u*m-p*v,F=f*m-p*g,j=b*F-_*L+y*U+x*A-M*P+S*C;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/j;return e[0]=(o*F-l*L+c*U)*X,e[1]=(r*L-n*F-a*U)*X,e[2]=(v*S-g*M+m*x)*X,e[3]=(f*M-u*S-p*x)*X,e[4]=(l*A-s*F-c*P)*X,e[5]=(t*F-r*A+a*P)*X,e[6]=(g*y-d*S-m*_)*X,e[7]=(h*S-f*y+p*_)*X,e[8]=(s*L-o*A+c*C)*X,e[9]=(n*A-t*L-a*C)*X,e[10]=(d*M-v*y+m*b)*X,e[11]=(u*y-h*M-p*b)*X,e[12]=(o*P-s*U-l*C)*X,e[13]=(t*U-n*P+r*C)*X,e[14]=(v*_-d*x-g*b)*X,e[15]=(h*x-u*_+f*b)*X,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,f=a*c,p=a*h,d=a*u,v=s*h,g=s*u,m=o*u,b=l*c,_=l*h,y=l*u,x=n.x,M=n.y,S=n.z;return r[0]=(1-(v+m))*x,r[1]=(p+y)*x,r[2]=(d-_)*x,r[3]=0,r[4]=(p-y)*M,r[5]=(1-(f+m))*M,r[6]=(g+b)*M,r[7]=0,r[8]=(d+_)*S,r[9]=(g-b)*S,r[10]=(1-(f+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=wa.set(r[0],r[1],r[2]).length(),o=wa.set(r[4],r[5],r[6]).length(),l=wa.set(r[8],r[9],r[10]).length();a<0&&(s=-s),di.copy(this);let c=1/s,h=1/o,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,h=2*a/(t-e),u=2*a/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r),d,v;if(l)d=a/(s-a),v=s*a/(s-a);else if(o===2e3)d=-(s+a)/(s-a),v=-2*s*a/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-s/(s-a),v=-s*a/(s-a)}return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r),d,v;if(l)d=1/(s-a),v=s/(s-a);else if(o===2e3)d=-2/(s-a),v=-(s+a)/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);d=-1/(s-a),v=-a/(s-a)}return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ec.prototype.isMatrix4=!0;var Fe=Ec,wa=new w,di=new Fe,mb=new w(0,0,0),gb=new w(1,1,1),yr=new w,gl=new w,Un=new w,xf=new Fe,yf=new Nt,bn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ke(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yf.setFromEuler(this),this.setFromQuaternion(yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vb=0,Mf=new w,Aa=new Nt,Ki=new Fe,vl=new w,Vs=new w,bb=new w,_b=new Nt,Sf=new w(1,0,0),Ef=new w(0,1,0),Tf=new w(0,0,1),wf={type:"added"},xb={type:"removed"},Ra={type:"childadded",child:null},Rh={type:"childremoved",child:null},Dt=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new bn,n=new Nt,r=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Ge}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Aa.setFromAxisAngle(e,t),this.quaternion.multiply(Aa),this}rotateOnWorldAxis(e,t){return Aa.setFromAxisAngle(e,t),this.quaternion.premultiply(Aa),this}rotateX(e){return this.rotateOnAxis(Sf,e)}rotateY(e){return this.rotateOnAxis(Ef,e)}rotateZ(e){return this.rotateOnAxis(Tf,e)}translateOnAxis(e,t){return Mf.copy(e).applyQuaternion(this.quaternion),this.position.add(Mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sf,e)}translateY(e){return this.translateOnAxis(Ef,e)}translateZ(e){return this.translateOnAxis(Tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vl.copy(e):vl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Vs,vl,this.up):Ki.lookAt(vl,Vs,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Aa.setFromRotationMatrix(Ki),this.quaternion.premultiply(Aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wf),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xb),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wf),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,bb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,_b,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),f=s(e.skeletons),p=s(e.animations),d=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=r,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Dt.DEFAULT_UP=new w(0,1,0),Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},yb={type:"move"},Va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},bl={h:0,s:0,l:0};function Ch(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=bd(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Ch(s,a,e+1/3),this.g=Ch(s,a,e),this.b=Ch(s,a,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function n(a){a!==void 0&&parseFloat(a)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Qm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=Ba(e.r),this.g=Ba(e.g),this.b=Ba(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return nt.workingToColorSpace(cn.copy(this),e),65536*Math.round(Ke(255*cn.r,0,255))+256*Math.round(Ke(255*cn.g,0,255))+Math.round(Ke(255*cn.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(cn.copy(this),t);let n=cn.r,r=cn.g,a=cn.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case n:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-n)/u+2;break;case a:l=(n-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e="srgb"){nt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,r=cn.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(bl);let n=Qs(Mr.h,bl.h,t),r=Qs(Mr.s,bl.s,t),a=Qs(Mr.l,bl.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Le;Le.NAMES=Qm;var ro=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new w,Ji=new w,Ph=new w,$i=new w,Ca=new w,Pa=new w,Af=new w,Lh=new w,Ih=new w,Dh=new w,Nh=new vt,Oh=new vt,Fh=new vt,tr=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pi.subVectors(e,t),r.cross(pi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){pi.subVectors(r,t),Ji.subVectors(n,t),Ph.subVectors(e,t);let s=pi.dot(pi),o=pi.dot(Ji),l=pi.dot(Ph),c=Ji.dot(Ji),h=Ji.dot(Ph),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(s*h-o*l)*f;return a.set(1-p-d,d,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,$i)!==null&&$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,$i.x),l.addScaledVector(s,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return Nh.setScalar(0),Oh.setScalar(0),Fh.setScalar(0),Nh.fromBufferAttribute(e,t),Oh.fromBufferAttribute(e,n),Fh.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Nh,a.x),s.addScaledVector(Oh,a.y),s.addScaledVector(Fh,a.z),s}static isFrontFacing(e,t,n,r){return pi.subVectors(n,t),Ji.subVectors(e,t),pi.cross(Ji).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),.5*pi.cross(Ji).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;Ca.subVectors(r,n),Pa.subVectors(a,n),Lh.subVectors(e,n);let l=Ca.dot(Lh),c=Pa.dot(Lh);if(l<=0&&c<=0)return t.copy(n);Ih.subVectors(e,r);let h=Ca.dot(Ih),u=Pa.dot(Ih);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),t.copy(n).addScaledVector(Ca,s);Dh.subVectors(e,a);let p=Ca.dot(Dh),d=Pa.dot(Dh);if(d>=0&&p<=d)return t.copy(a);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(Pa,o);let g=h*d-p*u;if(g<=0&&u-h>=0&&p-d>=0)return Af.subVectors(a,r),o=(u-h)/(u-h+(p-d)),t.copy(r).addScaledVector(Af,o);let m=1/(g+v+f);return s=v*m,o=f*m,t.copy(n).addScaledVector(Ca,s).addScaledVector(Pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,fi):fi.fromBufferAttribute(a,s),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_l.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_l.copy(n.boundingBox)),_l.applyMatrix4(e.matrixWorld),this.union(_l)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),xl.subVectors(this.max,js),La.subVectors(e.a,js),Ia.subVectors(e.b,js),Da.subVectors(e.c,js),Sr.subVectors(Ia,La),Er.subVectors(Da,Ia),jr.subVectors(La,Da);let t=[0,-Sr.z,Sr.y,0,-Er.z,Er.y,0,-jr.z,jr.y,Sr.z,0,-Sr.x,Er.z,0,-Er.x,jr.z,0,-jr.x,-Sr.y,Sr.x,0,-Er.y,Er.x,0,-jr.y,jr.x,0];return!!Uh(t,La,Ia,Da,xl)&&(t=[1,0,0,0,1,0,0,0,1],!!Uh(t,La,Ia,Da,xl)&&(yl.crossVectors(Sr,Er),t=[yl.x,yl.y,yl.z],Uh(t,La,Ia,Da,xl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(fi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new w,new w,new w,new w,new w,new w,new w,new w],fi=new w,_l=new bt,La=new w,Ia=new w,Da=new w,Sr=new w,Er=new w,jr=new w,js=new w,xl=new w,yl=new w,Wr=new w;function Uh(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){Wr.fromArray(i,a);let o=r.x*Math.abs(Wr.x)+r.y*Math.abs(Wr.y)+r.z*Math.abs(Wr.z),l=e.dot(Wr),c=t.dot(Wr),h=n.dot(Wr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var KT=Mb();function Mb(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var Gt=new w,Ml=new re,Sb=0,Zt=class extends mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ml.fromBufferAttribute(this,t),Ml.applyMatrix3(e),this.setXY(t,Ml.x,Ml.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yd(e,this.array)}};var ao=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var so=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ze=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Eb=new bt,Ws=new w,Bh=new w,_n=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Eb.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);let t=Ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Ws,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(Bh)),this.expandByPoint(Ws.copy(e.center).sub(Bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tb=0,Yn=new Fe,kh=new Dt,Na=new w,Bn=new bt,qs=new bt,Jt=new w,pt=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tb++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kv(e)?so:ao)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Ge().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return kh.lookAt(e),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Na).negate(),this.translate(Na.x,Na.y,Na.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ze(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Bn.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Bn.min,qs.min),Bn.expandByPoint(Jt),Jt.addVectors(Bn.max,qs.max),Bn.expandByPoint(Jt)):(Bn.expandByPoint(qs.min),Bn.expandByPoint(qs.max))}Bn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Jt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Jt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Jt.fromBufferAttribute(o,c),l&&(Na.fromBufferAttribute(e,c),Jt.add(Na)),r=Math.max(r,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===n.count||(s=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new w,l[P]=new w;let h=new w,u=new w,f=new w,p=new re,d=new re,v=new re,g=new w,m=new w;function b(P,A,U){c[P]=c[A]=c[U]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,U),p.fromBufferAttribute(a,P),d.fromBufferAttribute(a,A),v.fromBufferAttribute(a,U),u.sub(h),f.sub(h),d.sub(p),v.sub(p);let L=1/(d.x*v.y-v.x*d.y);isFinite(L)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(L),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(L),o[P].add(g),o[A].add(g),o[U].add(g),l[P].add(m),l[A].add(m),l[U].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,A=_.length;P<A;++P){let U=_[P],L=U.start;for(let F=L,j=L+U.count;F<j;F+=3)b(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new w,x=new w,M=new w,S=new w;function C(P){M.fromBufferAttribute(r,P),S.copy(M);let A=o[P];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),x.crossVectors(S,A);let U=x.dot(l[P])<0?-1:1;s.setXYZW(P,y.x,y.y,y.z,U)}for(let P=0,A=n.count;P<A;++P)c[P]&&C(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new w,a=new w,s=new w,o=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let v=0,g=l.length;v<g;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let m=0;m<h;m++)f[d++]=c[p++]}return new Zt(f,h,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let f=e(c[h],n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ja=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_i()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new w,Wa=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Uc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){no("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){no("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yd(e,this.data.array)}},zh=new w,wb=new w,Ab=new Ge,vn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=zh.subVectors(n,t).cross(wb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(zh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ab.getNormalMatrix(e),r=this.coplanarPoint(zh).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var Rb=0,Rn=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rb++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:Ne(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var JT=new w,$T=new w,ZT=new w,QT=new re,ew=new re,tw=new Fe,nw=new w,iw=new w,rw=new w,aw=new re,sw=new re,ow=new re;var lw=new w,cw=new w;var Qi=new w,Gh=new w,Sl=new w,El=new w,Pi=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Gh.copy(e).add(t).multiplyScalar(.5),Sl.copy(t).sub(e).normalize(),El.copy(this.origin).sub(Gh);let a=.5*e.distanceTo(t),s=-this.direction.dot(Sl),o=El.dot(this.direction),l=-El.dot(Sl),c=El.lengthSq(),h=Math.abs(1-s*s),u,f,p,d;if(h>0)if(u=s*l-o,f=s*o-l,d=a*h,u>=0)if(f>=-d)if(f<=d){let v=1/h;u*=v,f*=v,p=u*(u+s*f+2*o)+f*(s*u+f+2*l)+c}else f=a,u=Math.max(0,-(s*f+o)),p=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(s*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-s*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-a,-l),a),p=f*(f+2*l)+c):(u=Math.max(0,-(s*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+f*(f+2*l)+c);else f=s>0?-a:a,u=Math.max(0,-(s*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Gh).addScaledVector(Sl,f),p}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let n=Qi.dot(this.direction),r=Qi.dot(Qi)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(a=(e.min.y-f.y)*h,s=(e.max.y-f.y)*h):(a=(e.max.y-f.y)*h,s=(e.min.y-f.y)*h),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-s.x,f=e.y-s.y,p=e.z-s.z,d=t.x-s.x,v=t.y-s.y,g=t.z-s.z,m=n.x-s.x,b=n.y-s.y,_=n.z-s.z,y=Math.abs(l),x=Math.abs(c),M=Math.abs(h),S,C,P,A,U,L,F,j,X,q,z,W;if(y>=x&&y>=M?(P=l,L=u,X=d,W=m,l>=0?(S=c,C=h,A=f,U=p,F=v,j=g,q=b,z=_):(S=h,C=c,A=p,U=f,F=g,j=v,q=_,z=b)):x>=M?(P=c,L=f,X=v,W=b,c>=0?(S=h,C=l,A=p,U=u,F=g,j=d,q=_,z=m):(S=l,C=h,A=u,U=p,F=d,j=g,q=m,z=_)):(P=h,L=p,X=g,W=_,h>=0?(S=l,C=c,A=u,U=f,F=d,j=v,q=m,z=b):(S=c,C=l,A=f,U=u,F=v,j=d,q=b,z=m)),P===0)return null;let se=S/P,ce=C/P,ye=A-se*L,J=U-ce*L,le=F-se*X,pe=j-ce*X,ue=q-se*W,xe=z-ce*W,fe=ue*pe-xe*le,Ae=ye*xe-J*ue,Pe=le*J-pe*ye;if(r){if(fe<0||Ae<0||Pe<0)return null}else if((fe<0||Ae<0||Pe<0)&&(fe>0||Ae>0||Pe>0))return null;let De=fe+Ae+Pe;if(De===0)return null;let ee=1/P*(fe*L+Ae*X+Pe*W);return(De>0?ee<0:ee>0)?null:this.at(ee/De,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cf=new Fe,qr=new Pi,Tl=new _n,Pf=new w,wl=new w,Al=new w,Rl=new w,Hh=new w,Cl=new w,Lf=new w,Pl=new w,lt=class extends Dt{constructor(e=new pt,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Cl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(Hh.fromBufferAttribute(u,e),s?Cl.addScaledVector(Hh,h):Cl.addScaledVector(Hh.sub(t),h))}t.add(Cl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(a),qr.copy(e.ray).recast(e.near),Tl.containsPoint(qr.origin)===!1&&(qr.intersectSphere(Tl,Pf)===null||qr.origin.distanceToSquared(Pf)>(e.far-e.near)**2))return;Cf.copy(a).invert(),qr.copy(e.ray).applyMatrix4(Cf),n.boundingBox!==null&&qr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,qr)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let d=0,v=f.length;d<v;d++){let g=f[d],m=s[g.materialIndex];for(let b=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));b<_;b+=3)r=Ll(this,m,e,n,c,h,u,o.getX(b),o.getX(b+1),o.getX(b+2)),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);d<v;d+=3)r=Ll(this,s,e,n,c,h,u,o.getX(d),o.getX(d+1),o.getX(d+2)),r&&(r.faceIndex=Math.floor(d/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let d=0,v=f.length;d<v;d++){let g=f[d],m=s[g.materialIndex];for(let b=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));b<_;b+=3)r=Ll(this,m,e,n,c,h,u,b,b+1,b+2),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);d<v;d+=3)r=Ll(this,s,e,n,c,h,u,d,d+1,d+2),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}};function Cb(i,e,t,n,r,a,s,o){let l;if(l=e.side===1?n.intersectTriangle(s,a,r,!0,o):n.intersectTriangle(r,a,s,e.side===0,o),l===null)return null;Pl.copy(o),Pl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pl);return c<t.near||c>t.far?null:{distance:c,point:Pl.clone(),object:i}}function Ll(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,wl),i.getVertexPosition(l,Al),i.getVertexPosition(c,Rl);let h=Cb(i,e,t,n,wl,Al,Rl,Lf);if(h){let u=new w;tr.getBarycoord(Lf,wl,Al,Rl,u),r&&(h.uv=tr.getInterpolatedAttribute(r,o,l,c,u,new re)),a&&(h.uv1=tr.getInterpolatedAttribute(a,o,l,c,u,new re)),s&&(h.normal=tr.getInterpolatedAttribute(s,o,l,c,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new w,materialIndex:0};tr.getNormal(wl,Al,Rl,f.normal),h.face=f,h.barycoord=u}return h}var Xs=new vt,If=new vt,Df=new vt,Pb=new vt,Nf=new Fe,Il=new w,Vh=new _n,Of=new Fe,jh=new Pi,oo=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Il),this.boundingBox.expandByPoint(Il)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Il),this.boundingSphere.expandByPoint(Il)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vh.copy(this.boundingSphere),Vh.applyMatrix4(r),e.ray.intersectsSphere(Vh)!==!1&&(Of.copy(r).invert(),jh.copy(e.ray).applyMatrix4(Of),this.boundingBox!==null&&jh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,jh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;If.fromBufferAttribute(r.attributes.skinIndex,e),Df.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Xs.copy(t),t.set(0,0,0,0)):(Xs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Xs.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=Df.getComponent(a);if(s!==0){let o=If.getComponent(a);Nf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Pb.copy(Xs).applyMatrix4(Nf),s)}}return t.isVector4&&(t.w=Xs.w),t.applyMatrix4(this.bindMatrixInverse)}},qa=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xa=class extends $t{constructor(e=null,t=1,n=1,r,a,s,o,l,c=1003,h=1003,u,f){super(null,s,o,l,c,h,r,a,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ff=new Fe,Lb=new Fe,lo=class i{constructor(e=[],t=[]){this.uuid=_i(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:Lb;Ff.multiplyMatrices(o,t[a]),Ff.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xa(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(Ne("Skeleton: No bone found with UUID:",a),s=new qa),this.bones.push(s),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},ar=class extends Zt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oa=new Fe,Uf=new Fe,Dl=[],Bf=new bt,Ib=new Fe,Ys=new lt,Ks=new _n,co=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ib)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oa),Bf.copy(e.boundingBox).applyMatrix4(Oa),this.boundingBox.union(Bf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oa),Ks.copy(e.boundingSphere).applyMatrix4(Oa),this.boundingSphere.union(Ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),e.ray.intersectsSphere(Ks)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Oa),Uf.multiplyMatrices(n,Oa),Ys.matrixWorld=Uf,Ys.raycast(e,Dl);for(let s=0,o=Dl.length;s<o;s++){let l=Dl[s];l.instanceId=a,l.object=this,t.push(l)}Dl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xa(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xr=new _n,Db=new re(.5,.5),Nl=new w,sr=class{constructor(e=new vn,t=new vn,n=new vn,r=new vn,a=new vn,s=new vn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],f=a[6],p=a[7],d=a[8],v=a[9],g=a[10],m=a[11],b=a[12],_=a[13],y=a[14],x=a[15];if(r[0].setComponents(c-s,p-h,m-d,x-b).normalize(),r[1].setComponents(c+s,p+h,m+d,x+b).normalize(),r[2].setComponents(c+o,p+u,m+v,x+_).normalize(),r[3].setComponents(c-o,p-u,m-v,x-_).normalize(),n)r[4].setComponents(l,f,g,y).normalize(),r[5].setComponents(c-l,p-f,m-g,x-y).normalize();else if(r[4].setComponents(c-l,p-f,m-g,x-y).normalize(),t===2e3)r[5].setComponents(c+l,p+f,m+g,x+y).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,f,g,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){Xr.center.set(0,0,0);let t=Db.distanceTo(e.center);return Xr.radius=.7071067811865476+t,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Nl.x=r.normal.x>0?e.max.x:e.min.x,Nl.y=r.normal.y>0?e.max.y:e.min.y,Nl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kf=new Fe,ho=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];kf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new sr),n[r].setFromProjectionMatrix(kf,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Zh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},hw=new Fe,uw=new Le(1,1,1),dw=new sr,pw=new ho,fw=new bt,mw=new _n,gw=new w,vw=new w,bw=new w,_w=new w,xw=new Zh,yw=new lt;var Ar=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kl=new w,Jl=new w,zf=new Fe,Js=new Pi,Ol=new _n,Wh=new w,Gf=new w,Jr=class extends Dt{constructor(e=new pt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)Kl.fromBufferAttribute(t,r-1),Jl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Kl.distanceTo(Jl);e.setAttribute("lineDistance",new ze(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(r),Ol.radius+=a,e.ray.intersectsSphere(Ol)===!1)return;zf.copy(r).invert(),Js.copy(e.ray).applyMatrix4(zf);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let d=f,v=p-1;d<v;d+=c){let g=h.getX(d),m=h.getX(d+1),b=Fl(this,e,Js,l,g,m,d);b&&t.push(b)}if(this.isLineLoop){let d=h.getX(p-1),v=h.getX(f),g=Fl(this,e,Js,l,d,v,p-1);g&&t.push(g)}}else{let f=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let d=f,v=p-1;d<v;d+=c){let g=Fl(this,e,Js,l,d,d+1,d);g&&t.push(g)}if(this.isLineLoop){let d=Fl(this,e,Js,l,p-1,f,p-1);d&&t.push(d)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Fl(i,e,t,n,r,a,s){let o=i.geometry.attributes.position;if(Kl.fromBufferAttribute(o,r),Jl.fromBufferAttribute(o,a),t.distanceSqToSegment(Kl,Jl,Wh,Gf)>n)return;Wh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Wh);return l<e.near||l>e.far?void 0:{distance:l,point:Gf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Hf=new w,Vf=new w,$r=class extends Jr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)Hf.fromBufferAttribute(t,r),Vf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Hf.distanceTo(Vf);e.setAttribute("lineDistance",new ze(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},uo=class extends Jr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ya=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jf=new Fe,Qh=new Pi,Ul=new _n,Bl=new w,po=class extends Dt{constructor(e=new pt,t=new Ya){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(r),Ul.radius+=a,e.ray.intersectsSphere(Ul)===!1)return;jf.copy(r).invert(),Qh.copy(e.ray).applyMatrix4(jf);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);u<f;u++){let p=c.getX(u);Bl.fromBufferAttribute(h,p),Wf(Bl,p,l,r,e,t,this)}else for(let u=Math.max(0,s.start),f=Math.min(h.count,s.start+s.count);u<f;u++)Bl.fromBufferAttribute(h,u),Wf(Bl,u,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Wf(i,e,t,n,r,a,s){let o=Qh.distanceSqToPoint(i);if(o<t){let l=new w;Qh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var fo=class extends $t{constructor(e=[],t=301,n,r,a,s,o,l,c,h){super(e,t,n,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var or=class extends $t{constructor(e,t,n=1014,r,a,s,o=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},r,a,s,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ga(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mo=class extends or{constructor(e,t=1014,n=301,r,a,s=1003,o=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,r,a,s,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},go=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kn=class i extends pt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=0,p=0;function d(v,g,m,b,_,y,x,M,S,C,P){let A=y/S,U=x/C,L=y/2,F=x/2,j=M/2,X=S+1,q=C+1,z=0,W=0,se=new w;for(let ce=0;ce<q;ce++){let ye=ce*U-F;for(let J=0;J<X;J++){let le=J*A-L;se[v]=le*b,se[g]=ye*_,se[m]=j,c.push(se.x,se.y,se.z),se[v]=0,se[g]=0,se[m]=M>0?1:-1,h.push(se.x,se.y,se.z),u.push(J/S),u.push(1-ce/C),z+=1}}for(let ce=0;ce<C;ce++)for(let ye=0;ye<S;ye++){let J=f+ye+X*ce,le=f+ye+X*(ce+1),pe=f+(ye+1)+X*(ce+1),ue=f+(ye+1)+X*ce;l.push(J,le,ue),l.push(le,pe,ue),W+=6}o.addGroup(p,W,P),p+=W,f+=z}d("z","y","x",-1,-1,n,t,e,s,a,0),d("z","y","x",1,-1,n,t,-e,s,a,1),d("x","z","y",1,1,e,n,t,r,s,2),d("x","z","y",1,-1,e,n,-t,r,s,3),d("x","y","z",1,-1,e,t,n,r,a,4),d("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},$l=class i extends pt{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,p=2*u+f,d=2*n+a,v=r+1,g=new w,m=new w;for(let b=0;b<=d;b++){let _=0,y=0,x=0,M=0;if(b<=n){let P=b/n,A=P*Math.PI/2;y=-h-e*Math.cos(A),x=e*Math.sin(A),M=-e*Math.cos(A),_=P*u}else if(b<=n+a){let P=(b-n)/a;y=P*t-h,x=e,M=0,_=u+P*f}else{let P=(b-n-a)/n,A=P*Math.PI/2;y=h+e*Math.sin(A),x=e*Math.cos(A),M=e*Math.sin(A),_=u+f+P*u}let S=Math.max(0,Math.min(1,_/p)),C=0;b===0?C=.5/r:b===d&&(C=-.5/r);for(let P=0;P<=r;P++){let A=P/r,U=A*Math.PI*2,L=Math.sin(U),F=Math.cos(U);m.x=-x*F,m.y=y,m.z=x*L,o.push(m.x,m.y,m.z),g.set(-x*F,M,x*L),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+C,S)}if(b>0){let P=(b-1)*v;for(let A=0;A<r;A++){let U=P+A,L=P+A+1,F=b*v+A,j=b*v+A+1;s.push(U,L,F),s.push(L,j,F)}}}this.setIndex(s),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ka=class i extends pt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new w,h=new re;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[f]/e+1)/2,h.y=(s[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(o,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jn=class i extends pt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],p=[],d=0,v=[],g=n/2,m=0;function b(_){let y=d,x=new re,M=new w,S=0,C=_===!0?e:t,P=_===!0?1:-1;for(let U=1;U<=r;U++)u.push(0,g*P,0),f.push(0,P,0),p.push(.5,.5),d++;let A=d;for(let U=0;U<=r;U++){let L=U/r*l+o,F=Math.cos(L),j=Math.sin(L);M.x=C*j,M.y=g*P,M.z=C*F,u.push(M.x,M.y,M.z),f.push(0,P,0),x.x=.5*F+.5,x.y=.5*j*P+.5,p.push(x.x,x.y),d++}for(let U=0;U<r;U++){let L=y+U,F=A+U;_===!0?h.push(F,F+1,L):h.push(F+1,F,L),S+=3}c.addGroup(m,S,_===!0?1:2),m+=S}(function(){let _=new w,y=new w,x=0,M=(t-e)/n;for(let S=0;S<=a;S++){let C=[],P=S/a,A=P*(t-e)+e;for(let U=0;U<=r;U++){let L=U/r,F=L*l+o,j=Math.sin(F),X=Math.cos(F);y.x=A*j,y.y=-P*n+g,y.z=A*X,u.push(y.x,y.y,y.z),_.set(j,M,X).normalize(),f.push(_.x,_.y,_.z),p.push(L,1-P),C.push(d++)}v.push(C)}for(let S=0;S<r;S++)for(let C=0;C<a;C++){let P=v[C][S],A=v[C+1][S],U=v[C+1][S+1],L=v[C][S+1];(e>0||C!==0)&&(h.push(P,A,L),x+=3),(t>0||C!==a-1)&&(h.push(A,U,L),x+=3)}c.addGroup(m,x,0),m+=x})(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zl=class i extends Jn{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rr=class i extends pt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function o(p,d,v,g){let m=g+1,b=[];for(let _=0;_<=m;_++){b[_]=[];let y=p.clone().lerp(v,_/m),x=d.clone().lerp(v,_/m),M=m-_;for(let S=0;S<=M;S++)b[_][S]=S===0&&_===m?y:y.clone().lerp(x,S/M)}for(let _=0;_<m;_++)for(let y=0;y<2*(m-_)-1;y++){let x=Math.floor(y/2);y%2==0?(l(b[_][x+1]),l(b[_+1][x]),l(b[_][x])):(l(b[_][x+1]),l(b[_+1][x+1]),l(b[_+1][x]))}}function l(p){a.push(p.x,p.y,p.z)}function c(p,d){let v=3*p;d.x=e[v+0],d.y=e[v+1],d.z=e[v+2]}function h(p,d,v,g){g<0&&p.x===1&&(s[d]=p.x-1),v.x===0&&v.z===0&&(s[d]=g/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let d=new w,v=new w,g=new w;for(let m=0;m<t.length;m+=3)c(t[m+0],d),c(t[m+1],v),c(t[m+2],g),o(d,v,g,p)})(r),(function(p){let d=new w;for(let v=0;v<a.length;v+=3)d.x=a[v+0],d.y=a[v+1],d.z=a[v+2],d.normalize().multiplyScalar(p),a[v+0]=d.x,a[v+1]=d.y,a[v+2]=d.z})(n),(function(){let p=new w;for(let d=0;d<a.length;d+=3){p.x=a[d+0],p.y=a[d+1],p.z=a[d+2];let v=u(p)/2/Math.PI+.5,g=f(p)/Math.PI+.5;s.push(v,1-g)}(function(){let d=new w,v=new w,g=new w,m=new w,b=new re,_=new re,y=new re;for(let x=0,M=0;x<a.length;x+=9,M+=6){d.set(a[x+0],a[x+1],a[x+2]),v.set(a[x+3],a[x+4],a[x+5]),g.set(a[x+6],a[x+7],a[x+8]),b.set(s[M+0],s[M+1]),_.set(s[M+2],s[M+3]),y.set(s[M+4],s[M+5]),m.copy(d).add(v).add(g).divideScalar(3);let S=u(m);h(b,M+0,d,S),h(_,M+2,v,S),h(y,M+4,g,S)}})(),(function(){for(let d=0;d<s.length;d+=6){let v=s[d+0],g=s[d+2],m=s[d+4],b=Math.max(v,g,m),_=Math.min(v,g,m);b>.9&&_<.1&&(v<.2&&(s[d+0]+=1),g<.2&&(s[d+2]+=1),m<.2&&(s[d+4]+=1))}})()})(),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(a.slice(),3)),this.setAttribute("uv",new ze(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ql=class i extends Rr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},kl=new w,zl=new w,qh=new w,Gl=new tr,Ja=class extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Ua*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){s?(c[0]=s.getX(d),c[1]=s.getX(d+1),c[2]=s.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:v,b:g,c:m}=Gl;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Gl.getNormal(qh),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let b=0;b<3;b++){let _=(b+1)%3,y=u[b],x=u[_],M=Gl[h[b]],S=Gl[h[_]],C=`${y}_${x}`,P=`${x}_${y}`,A=f.get(P);A?(qh.dot(A.normal)<=a&&(p.push(M.x,M.y,M.z),p.push(S.x,S.y,S.z)),f.set(P,null)):f.has(C)||f.set(C,{index0:c[b],index1:c[_],normal:qh.clone()})}}for(let d of f.values())if(d){let{index0:v,index1:g}=d;kl.fromBufferAttribute(o,v),zl.fromBufferAttribute(o,g),p.push(kl.x,kl.y,kl.z),p.push(zl.x,zl.y,zl.z)}this.setAttribute("position",new ze(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ne("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let h=n[r];return(r+(s-h)/(n[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new re:new w);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,r=[],a=[],s=[],o=new w,l=new Fe;for(let p=0;p<=e;p++){let d=p/e;r[p]=this.getTangentAt(d,new w)}a[0]=new w,s[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Ke(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,d))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(Ke(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let d=1;d<=e;d++)a[d].applyMatrix4(l.makeRotationAxis(r[d],p*d)),s[d].crossVectors(r[d],a[d])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$a=class extends zn{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ec=class extends $a{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Md(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let f=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;f*=h,p*=h,r(s,o,f,p)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var qf=new w,Xf=new w,Xh=new Md,Yh=new Md,Kh=new Md,Za=class extends zn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new w){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(Xf.subVectors(r[0],r[1]).add(r[0]),o=Xf);let u=r[c%a],f=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(qf.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=qf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(l),p);v<1e-4&&(v=1),d<1e-4&&(d=v),g<1e-4&&(g=v),Xh.initNonuniformCatmullRom(o.x,u.x,f.x,l.x,d,v,g),Yh.initNonuniformCatmullRom(o.y,u.y,f.y,l.y,d,v,g),Kh.initNonuniformCatmullRom(o.z,u.z,f.z,l.z,d,v,g)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(o.x,u.x,f.x,l.x,this.tension),Yh.initCatmullRom(o.y,u.y,f.y,l.y,this.tension),Kh.initCatmullRom(o.z,u.z,f.z,l.z,this.tension));return n.set(Xh.calc(h),Yh.calc(h),Kh.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yf(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),o=i*i;return(2*t-2*n+a+s)*(i*o)+(-3*t+3*n-2*a-s)*o+a*i+t}function Nb(i,e){let t=1-i;return t*t*e}function Ob(i,e){return 2*(1-i)*i*e}function Fb(i,e){return i*i*e}function eo(i,e,t,n){return Nb(i,e)+Ob(i,t)+Fb(i,n)}function Ub(i,e){let t=1-i;return t*t*t*e}function Bb(i,e){let t=1-i;return 3*t*t*i*e}function kb(i,e){return 3*(1-i)*i*i*e}function zb(i,e){return i*i*i*e}function to(i,e,t,n,r){return Ub(i,e)+Bb(i,t)+kb(i,n)+zb(i,r)}var vo=class extends zn{constructor(e=new re,t=new re,n=new re,r=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new re){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(to(e,r.x,a.x,s.x,o.x),to(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tc=class extends zn{constructor(e=new w,t=new w,n=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(to(e,r.x,a.x,s.x,o.x),to(e,r.y,a.y,s.y,o.y),to(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bo=class extends zn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends zn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends zn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(eo(e,r.x,a.x,s.x),eo(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends zn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(eo(e,r.x,a.x,s.x),eo(e,r.y,a.y,s.y),eo(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return n.set(Yf(o,l.x,c.x,h.x,u.x),Yf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new re().fromArray(r))}return this}},ic=Object.freeze({__proto__:null,ArcCurve:ec,CatmullRomCurve3:Za,CubicBezierCurve:vo,CubicBezierCurve3:tc,EllipseCurve:$a,LineCurve:bo,LineCurve3:nc,QuadraticBezierCurve:_o,QuadraticBezierCurve3:xo,SplineCurve:yo}),rc=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ic[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Mo=class extends rc{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bo(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new _o(this.currentPoint.clone(),new re(e,t),new re(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new vo(this.currentPoint.clone(),new re(e,t),new re(n,r),new re(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new yo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){let c=new $a(e,t,n,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},So=class extends Mo{constructor(e){super(e),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Mo().fromJSON(r))}return this}};function Gb(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=eg(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=qb(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<r;f+=t){let p=i[f],d=i[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Eo(a,s,t,o,l,c,0),s}function eg(i,e,t,n,r){let a;if(r===i_(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=Kf(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=Kf(s/n|0,i[s],i[s+1],a);return a&&Qa(a,a.next)&&(wo(a),a=a.next),a}function Zr(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Qa(n,n.next)&&It(n.prev,n,n.next)!==0)n=n.next;else{if(wo(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Eo(i,e,t,n,r,a,s){if(!i)return;!s&&a&&$b(i,n,r,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(a?Vb(i,n,r,a):Hb(i))e.push(l.i,i.i,c.i),wo(i),i=c.next,o=c.next;else if((i=c)===o){s?s===1?Eo(i=jb(Zr(i),e),e,t,n,r,a,2):s===2&&Wb(i,e,t,n,r,a):Eo(Zr(i),e,t,n,r,a,1);break}}}function Hb(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(r,a,s),u=Math.min(o,l,c),f=Math.max(r,a,s),p=Math.max(o,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&$s(r,o,a,l,s,c,d.x,d.y)&&It(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Vb(i,e,t,n){let r=i.prev,a=i,s=i.next;if(It(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,f=s.y,p=Math.min(o,l,c),d=Math.min(h,u,f),v=Math.max(o,l,c),g=Math.max(h,u,f),m=eu(p,d,e,t,n),b=eu(v,g,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=m&&y&&y.z<=b;){if(_.x>=p&&_.x<=v&&_.y>=d&&_.y<=g&&_!==r&&_!==s&&$s(o,h,l,u,c,f,_.x,_.y)&&It(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=v&&y.y>=d&&y.y<=g&&y!==r&&y!==s&&$s(o,h,l,u,c,f,y.x,y.y)&&It(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=v&&_.y>=d&&_.y<=g&&_!==r&&_!==s&&$s(o,h,l,u,c,f,_.x,_.y)&&It(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=b;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=g&&y!==r&&y!==s&&$s(o,h,l,u,c,f,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function jb(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Qa(n,r)&&ng(n,t,t.next,r)&&To(n,r)&&To(r,n)&&(e.push(n.i,t.i,r.i),wo(t),wo(t.next),t=i=r),t=t.next}while(t!==i);return Zr(t)}function Wb(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&e_(s,o)){let l=ig(s,o);return s=Zr(s,s.next),l=Zr(l,l.next),Eo(s,e,t,n,r,a,0),void Eo(l,e,t,n,r,a,0)}o=o.next}s=s.next}while(s!==i)}function qb(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let o=eg(i,e[a]*n,a<s-1?e[a+1]*n:i.length,n,!1);o===o.next&&(o.steiner=!0),r.push(Qb(o))}r.sort(Xb);for(let a=0;a<r.length;a++)t=Yb(r[a],t);return t}function Xb(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Yb(i,e){let t=Kb(i,e);if(!t)return e;let n=ig(t,i);return Zr(n,n.next),Zr(t,t.next)}function Kb(i,e){let t=e,n=i.x,r=i.y,a,s=-1/0;if(Qa(i,t))return t;do{if(Qa(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&tg(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);To(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Jb(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Jb(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function $b(i,e,t,n){let r=i;do r.z===0&&(r.z=eu(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Zb(r)}function Zb(i){let e,t=1;do{let n,r=i;i=null;let a=null;for(e=0;r;){e++;let s=r,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,o--):(n=s,s=s.nextZ,l--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;r=s}a.nextZ=null,t*=2}while(e>1);return i}function eu(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Qb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function tg(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function $s(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&tg(i,e,t,n,r,a,s,o)}function e_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!t_(i,e)&&(To(i,e)&&To(e,i)&&n_(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Qa(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Qa(i,e){return i.x===e.x&&i.y===e.y}function ng(i,e,t,n){let r=Vl(It(i,e,t)),a=Vl(It(i,e,n)),s=Vl(It(t,n,i)),o=Vl(It(t,n,e));return r!==a&&s!==o||!(r!==0||!Hl(i,t,e))||!(a!==0||!Hl(i,n,e))||!(s!==0||!Hl(t,i,n))||!(o!==0||!Hl(t,e,n))}function Hl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Vl(i){return i>0?1:i<0?-1:0}function t_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ng(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function To(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function n_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ig(i,e){let t=tu(i.i,i.x,i.y),n=tu(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Kf(i,e,t,n){let r=tu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i_(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var nu=class{static triangulate(e,t,n=2){return Gb(e,t,n)}},Ri=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];Jf(e),$f(n,e);let s=e.length;t.forEach(Jf);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,$f(n,t[l]);let o=nu.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Jf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $f(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ac=class i extends pt{constructor(e=new So([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:r_,_,y,x,M,S,C=!1;if(m){_=m.getSpacedPoints(h),C=!0,f=!1;let ee=!!m.isCatmullRomCurve3&&m.closed;y=m.computeFrenetFrames(h,ee),x=new w,M=new w,S=new w}f||(g=0,p=0,d=0,v=0);let P=o.extractPoints(c),A=P.shape,U=P.holes;if(!Ri.isClockWise(A)){A=A.reverse();for(let ee=0,de=U.length;ee<de;ee++){let D=U[ee];Ri.isClockWise(D)&&(U[ee]=D.reverse())}}function L(ee){let de=10000000000000001e-36,D=ee[0];for(let Q=1;Q<=ee.length;Q++){let T=Q%ee.length,E=ee[T],I=E.x-D.x,G=E.y-D.y,k=I*I+G*G,Y=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(D.x),Math.abs(D.y));k<=de*Y*Y?(ee.splice(T,1),Q--):D=E}}L(A),U.forEach(L);let F=U.length,j=A;for(let ee=0;ee<F;ee++){let de=U[ee];A=A.concat(de)}function X(ee,de,D){return de||Ve("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(de,D)}let q=A.length;function z(ee,de,D){let Q,T,E,I=ee.x-de.x,G=ee.y-de.y,k=D.x-ee.x,Y=D.y-ee.y,te=I*I+G*G,O=I*Y-G*k;if(Math.abs(O)>Number.EPSILON){let ne=Math.sqrt(te),me=Math.sqrt(k*k+Y*Y),ge=de.x-G/ne,oe=de.y+I/ne,We=((D.x-Y/me-ge)*Y-(D.y+k/me-oe)*k)/(I*Y-G*k);Q=ge+I*We-ee.x,T=oe+G*We-ee.y;let Se=Q*Q+T*T;if(Se<=2)return new re(Q,T);E=Math.sqrt(Se/2)}else{let ne=!1;I>Number.EPSILON?k>Number.EPSILON&&(ne=!0):I<-Number.EPSILON?k<-Number.EPSILON&&(ne=!0):Math.sign(G)===Math.sign(Y)&&(ne=!0),ne?(Q=-G,T=I,E=Math.sqrt(te)):(Q=I,T=G,E=Math.sqrt(te/2))}return new re(Q/E,T/E)}let W=[];for(let ee=0,de=j.length,D=de-1,Q=ee+1;ee<de;ee++,D++,Q++)D===de&&(D=0),Q===de&&(Q=0),W[ee]=z(j[ee],j[D],j[Q]);let se=[],ce,ye,J=W.concat();for(let ee=0,de=F;ee<de;ee++){let D=U[ee];ce=[];for(let Q=0,T=D.length,E=T-1,I=Q+1;Q<T;Q++,E++,I++)E===T&&(E=0),I===T&&(I=0),ce[Q]=z(D[Q],D[E],D[I]);se.push(ce),J=J.concat(ce)}if(g===0)ye=Ri.triangulateShape(j,U);else{let ee=[],de=[];for(let D=0;D<g;D++){let Q=D/g,T=p*Math.cos(Q*Math.PI/2),E=d*Math.sin(Q*Math.PI/2)+v;for(let I=0,G=j.length;I<G;I++){let k=X(j[I],W[I],E);xe(k.x,k.y,-T),Q===0&&ee.push(k)}for(let I=0,G=F;I<G;I++){let k=U[I];ce=se[I];let Y=[];for(let te=0,O=k.length;te<O;te++){let ne=X(k[te],ce[te],E);xe(ne.x,ne.y,-T),Q===0&&Y.push(ne)}Q===0&&de.push(Y)}}ye=Ri.triangulateShape(ee,de)}let le=ye.length,pe=d+v;for(let ee=0;ee<q;ee++){let de=f?X(A[ee],J[ee],pe):A[ee];C?(M.copy(y.normals[0]).multiplyScalar(de.x),x.copy(y.binormals[0]).multiplyScalar(de.y),S.copy(_[0]).add(M).add(x),xe(S.x,S.y,S.z)):xe(de.x,de.y,0)}for(let ee=1;ee<=h;ee++)for(let de=0;de<q;de++){let D=f?X(A[de],J[de],pe):A[de];C?(M.copy(y.normals[ee]).multiplyScalar(D.x),x.copy(y.binormals[ee]).multiplyScalar(D.y),S.copy(_[ee]).add(M).add(x),xe(S.x,S.y,S.z)):xe(D.x,D.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let de=ee/g,D=p*Math.cos(de*Math.PI/2),Q=d*Math.sin(de*Math.PI/2)+v;for(let T=0,E=j.length;T<E;T++){let I=X(j[T],W[T],Q);xe(I.x,I.y,u+D)}for(let T=0,E=U.length;T<E;T++){let I=U[T];ce=se[T];for(let G=0,k=I.length;G<k;G++){let Y=X(I[G],ce[G],Q);C?xe(Y.x,Y.y+_[h-1].y,_[h-1].x+D):xe(Y.x,Y.y,u+D)}}}function ue(ee,de){let D=ee.length;for(;--D>=0;){let Q=D,T=D-1;T<0&&(T=ee.length-1);for(let E=0,I=h+2*g;E<I;E++){let G=q*E,k=q*(E+1);Ae(de+Q+G,de+T+G,de+T+k,de+Q+k)}}}function xe(ee,de,D){l.push(ee),l.push(de),l.push(D)}function fe(ee,de,D){Pe(ee),Pe(de),Pe(D);let Q=r.length/3,T=b.generateTopUV(n,r,Q-3,Q-2,Q-1);De(T[0]),De(T[1]),De(T[2])}function Ae(ee,de,D,Q){Pe(ee),Pe(de),Pe(Q),Pe(de),Pe(D),Pe(Q);let T=r.length/3,E=b.generateSideWallUV(n,r,T-6,T-3,T-2,T-1);De(E[0]),De(E[1]),De(E[3]),De(E[1]),De(E[2]),De(E[3])}function Pe(ee){r.push(l[3*ee+0]),r.push(l[3*ee+1]),r.push(l[3*ee+2])}function De(ee){a.push(ee.x),a.push(ee.y)}(function(){let ee=r.length/3;if(f){let de=0,D=q*de;for(let Q=0;Q<le;Q++){let T=ye[Q];fe(T[2]+D,T[1]+D,T[0]+D)}de=h+2*g,D=q*de;for(let Q=0;Q<le;Q++){let T=ye[Q];fe(T[0]+D,T[1]+D,T[2]+D)}}else{for(let de=0;de<le;de++){let D=ye[de];fe(D[2],D[1],D[0])}for(let de=0;de<le;de++){let D=ye[de];fe(D[0]+q*h,D[1]+q*h,D[2]+q*h)}}n.addGroup(ee,r.length/3-ee,0)})(),(function(){let ee=r.length/3,de=0;ue(j,de),de+=j.length;for(let D=0,Q=U.length;D<Q;D++){let T=U[D];ue(T,de),de+=T.length}n.addGroup(ee,r.length/3-ee,1)})()}this.setAttribute("position",new ze(r,3)),this.setAttribute("uv",new ze(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return a_(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ic[r.type]().fromJSON(r)),new i(n,e.options)}},r_={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new re(a,s),new re(o,l),new re(c,h)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],f=e[3*r],p=e[3*r+1],d=e[3*r+2],v=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new re(s,1-l),new re(c,1-u),new re(f,1-d),new re(v,1-m)]:[new re(o,1-l),new re(h,1-u),new re(p,1-d),new re(g,1-m)]}};function a_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var es=class i extends Rr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ts=class i extends pt{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ke(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new w,f=new re,p=new w,d=new w,v=new w,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,p.x=1*m,p.y=-g,p.z=0*m,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,p.x=1*m,p.y=-g,p.z=0*m,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let b=0;b<=t;b++){let _=n+b*h*r,y=Math.sin(_),x=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*x,s.push(u.x,u.y,u.z),f.x=b/t,f.y=M/(e.length-1),o.push(f.x,f.y);let S=l[3*M+0]*y,C=l[3*M+1],P=l[3*M+0]*x;c.push(S,C,P)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let y=_+b*e.length,x=y,M=y+e.length,S=y+e.length+1,C=y+1;a.push(x,M,C),a.push(S,C,M)}this.setIndex(a),this.setAttribute("position",new ze(s,3)),this.setAttribute("uv",new ze(o,2)),this.setAttribute("normal",new ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},sc=class i extends Rr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ns=class i extends pt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,f=t/l,p=[],d=[],v=[],g=[];for(let m=0;m<h;m++){let b=m*f-s;for(let _=0;_<c;_++){let y=_*u-a;d.push(y,-b,0),v.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let _=b+c*m,y=b+c*(m+1),x=b+1+c*(m+1),M=b+1+c*m;p.push(_,y,M),p.push(y,x,M)}this.setIndex(p),this.setAttribute("position",new ze(d,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},oc=class i extends pt{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/(r=Math.max(1,r)),p=new w,d=new re;for(let v=0;v<=r;v++){for(let g=0;g<=n;g++){let m=a+g/n*s;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,h.push(d.x,d.y)}u+=f}for(let v=0;v<r;v++){let g=v*(n+1);for(let m=0;m<n;m++){let b=m+g,_=b,y=b+n+1,x=b+n+2,M=b+1;o.push(_,y,M),o.push(y,x,M)}}this.setIndex(o),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},lc=class i extends pt{constructor(e=new So([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,f=h.extractPoints(t),p=f.shape,d=f.holes;Ri.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=d.length;g<m;g++){let b=d[g];Ri.isClockWise(b)===!0&&(d[g]=b.reverse())}let v=Ri.triangulateShape(p,d);for(let g=0,m=d.length;g<m;g++){let b=d[g];p=p.concat(b)}for(let g=0,m=p.length;g<m;g++){let b=p[g];r.push(b.x,b.y,0),a.push(0,0,1),s.push(b.x,b.y)}for(let g=0,m=v.length;g<m;g++){let b=v[g],_=b[0]+u,y=b[1]+u,x=b[2]+u;n.push(_,y,x),l+=3}}this.setIndex(n),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return s_(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function s_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Cr=class i extends pt{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new w,f=new w,p=[],d=[],v=[],g=[];for(let m=0;m<=n;m++){let b=[],_=m/n,y=s+_*o,x=e*Math.cos(y),M=Math.sqrt(e*e-x*x),S=0;m===0&&s===0?S=.5/t:m===n&&l===Math.PI&&(S=-.5/t);for(let C=0;C<=t;C++){let P=C/t,A=r+P*a;u.x=-M*Math.cos(A),u.y=x,u.z=M*Math.sin(A),d.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(P+S,1-_),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let _=h[m][b+1],y=h[m][b],x=h[m+1][b],M=h[m+1][b+1];(m!==0||s>0)&&p.push(_,y,M),(m!==n-1||l<Math.PI)&&p.push(y,x,M)}this.setIndex(p),this.setAttribute("position",new ze(d,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},cc=class i extends Rr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},hc=class i extends pt{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI,s=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],f=new w,p=new w,d=new w;for(let v=0;v<=n;v++){let g=s+v/n*o;for(let m=0;m<=r;m++){let b=m/r*a;p.x=(e+t*Math.cos(g))*Math.cos(b),p.y=(e+t*Math.cos(g))*Math.sin(b),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(m/r),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=r;g++){let m=(r+1)*v+g-1,b=(r+1)*(v-1)+g-1,_=(r+1)*(v-1)+g,y=(r+1)*v+g;l.push(m,b,y),l.push(b,_,y)}this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},uc=class i extends pt{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new w,f=new w,p=new w,d=new w,v=new w,g=new w,m=new w;for(let _=0;_<=n;++_){let y=_/n*a*Math.PI*2;b(y,a,s,e,p),b(y+.01,a,s,e,d),g.subVectors(d,p),m.addVectors(d,p),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let x=0;x<=r;++x){let M=x/r*Math.PI*2,S=-t*Math.cos(M),C=t*Math.sin(M);u.x=p.x+(S*m.x+C*v.x),u.y=p.y+(S*m.y+C*v.y),u.z=p.z+(S*m.z+C*v.z),l.push(u.x,u.y,u.z),f.subVectors(u,p).normalize(),c.push(f.x,f.y,f.z),h.push(_/n),h.push(x/r)}}for(let _=1;_<=n;_++)for(let y=1;y<=r;y++){let x=(r+1)*(_-1)+(y-1),M=(r+1)*_+(y-1),S=(r+1)*_+y,C=(r+1)*(_-1)+y;o.push(x,M,C),o.push(M,S,C)}function b(_,y,x,M,S){let C=Math.cos(_),P=Math.sin(_),A=x/y*_,U=Math.cos(A);S.x=M*(2+U)*.5*C,S.y=M*(2+U)*P*.5,S.z=M*Math.sin(A)*.5}this.setIndex(o),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},is=class i extends pt{constructor(e=new xo(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new w,l=new w,c=new re,h=new w,u=[],f=[],p=[],d=[];function v(g){h=e.getPointAt(g/t,h);let m=s.normals[g],b=s.binormals[g];for(let _=0;_<=r;_++){let y=_/r*Math.PI*2,x=Math.sin(y),M=-Math.cos(y);l.x=M*m.x+x*b.x,l.y=M*m.y+x*b.y,l.z=M*m.z+x*b.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)v(g);v(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,p.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let b=(r+1)*(g-1)+(m-1),_=(r+1)*g+(m-1),y=(r+1)*g+m,x=(r+1)*(g-1)+m;d.push(b,_,x),d.push(_,y,x)}})()})(),this.setIndex(d),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},dc=class extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new w,a=new w;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start;for(let p=f,d=f+u.count;p<d;p+=3)for(let v=0;v<3;v++){let g=o.getX(p+v),m=o.getX(p+(v+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),Zf(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),Zf(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new ze(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Zf(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var Mw=Object.freeze({__proto__:null,BoxGeometry:Kn,CapsuleGeometry:$l,CircleGeometry:Ka,ConeGeometry:Zl,CylinderGeometry:Jn,DodecahedronGeometry:Ql,EdgesGeometry:Ja,ExtrudeGeometry:ac,IcosahedronGeometry:es,LatheGeometry:ts,OctahedronGeometry:sc,PlaneGeometry:ns,PolyhedronGeometry:Rr,RingGeometry:oc,ShapeGeometry:lc,SphereGeometry:Cr,TetrahedronGeometry:cc,TorusGeometry:hc,TorusKnotGeometry:uc,TubeGeometry:is,WireframeGeometry:dc});function sa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Qf(r))r.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Qf(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=sa(i[t]);for(let r in n)e[r]=n[r]}return e}function Qf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function o_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var rg={clone:sa,merge:dn},l_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l_,this.fragmentShader=c_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sa(e.uniforms),this.uniformsGroups=o_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(r.value);break;case"v2":this.uniforms[n].value=new re().fromArray(r.value);break;case"v3":this.uniforms[n].value=new w().fromArray(r.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pc=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qr=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xn=class extends Qr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fc=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mc=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wr(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function Zs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function h_(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function em(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let o=t[a]*e;for(let l=0;l!==e;++l)r[s++]=i[o+l]}return r}function u_(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push(...s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var Li=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gc=class extends Li{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,o=2*t-n;break;case 2402:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,l=2*n-t;break;case 2402:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-t)/(r-t),v=d*d,g=v*d,m=-f*g+2*f*v-f*d,b=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*d+1,_=(-1-p)*g+(1.5+p)*v+.5*d,y=p*g-p*v;for(let x=0;x!==o;++x)a[x]=m*s[h+x]+b*s[c+x]+_*s[l+x]+y*s[u+x];return a}},vc=class extends Li{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)a[f]=s[c+f]*u+s[l+f]*h;return a}},bc=class extends Li{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_c=class extends Li{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-t)/(r-t),v=1-d;for(let g=0;g!==o;++g)a[g]=s[c+g]*v+s[l+g]*d;return a}let f=2*o,p=e-1;for(let d=0;d!==o;++d){let v=s[c+d],g=s[l+d],m=p*f+2*d,b=u[m],_=u[m+1],y=e*f+2*d,x=h[y],M=h[y+1],S=p_(n,t,b,x,r);a[d]=ag(S,v,_,M,g)}return a}};function ag(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function d_(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function p_(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let o=ag(a,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=d_(a,e,t,n,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var An=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wr(t,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wr(e.times,Array),values:wr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Zs(e.settings)&&(n.settings={inTangents:wr(e.settings.inTangents,Array),outTangents:wr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _c(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Zs(this.settings)&&(tm(this.settings.inTangents,e),tm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Zs(this.settings)&&(nm(this.settings.inTangents,e),nm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&Jv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){let d=t[h+p];if(d!==t[u+p]||d!==t[f+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*n,u=s*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Zs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function tm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function nm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="",An.prototype.TimeBufferType=Float32Array,An.prototype.ValueBufferType=Float32Array,An.prototype.DefaultInterpolation=2301;var nr=class extends An{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="bool",nr.prototype.ValueBufferType=Array,nr.prototype.DefaultInterpolation=2300,nr.prototype.InterpolantFactoryMethodLinear=void 0,nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};Ao.prototype.ValueTypeName="color";var lr=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};lr.prototype.ValueTypeName="number";var xc=class extends Li{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Nt.slerpFlat(a,0,s,c-o,s,c,l);return a}},Ii=class extends An{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};Ii.prototype.ValueTypeName="quaternion",Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends An{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="string",ir.prototype.ValueBufferType=Array,ir.prototype.DefaultInterpolation=2300,ir.prototype.InterpolantFactoryMethodLinear=void 0,ir.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};cr.prototype.ValueTypeName="vector";var rs=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=_i(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(m_(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=n.length;a!==s;++a)t.push(An.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let h=h_(l);l=em(l,1,h),c=em(c,1,h),r||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new lr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(a);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(c)}}let s=[];for(let o in r)s.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return s}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function f_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return lr;case"vector":case"vector2":case"vector3":case"vector4":return cr;case"color":return Ao;case"quaternion":return Ii;case"bool":case"boolean":return nr;case"string":return ir}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function m_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=f_(i.type);if(i.times===void 0){let n=[],r=[];u_(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return t=e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation),Zs(i.settings)&&(t.settings={inTangents:wr(i.settings.inTangents,Float32Array),outTangents:wr(i.settings.outTangents,Float32Array)}),t}var Ci={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(im(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!im(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function im(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var yc=class{constructor(e,t,n){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sg=new yc,Di=class{constructor(e){this.manager=e!==void 0?e:sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var er={},iu=class extends Error{constructor(e,t){super(e),this.response=t}},as=class extends Di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Ci.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(er[e]!==void 0)return void er[e].push({onLoad:t,onProgress:n,onError:r});er[e]=[],er[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=er[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,d=p!==0,v=0,g=new ReadableStream({start(m){(function b(){u.read().then(({done:_,value:y})=>{if(_)m.close();else{v+=y.byteLength;let x=new ProgressEvent("progress",{lengthComputable:d,loaded:v,total:p});for(let M=0,S=h.length;M<S;M++){let C=h[M];C.onProgress&&C.onProgress(x)}m.enqueue(y),b()}},_=>{m.error(_)})})()}});return new Response(g)}throw new iu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ci.add(`file:${e}`,c);let h=er[e];delete er[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=er[e];if(h===void 0)throw this.manager.itemError(e),c;delete er[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fa=new WeakMap,Mc=class extends Di{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Ci.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let u=Fa.get(s);u===void 0&&(u=[],Fa.set(s,u)),u.push({onLoad:t,onError:r})}return s}let o=ka("img");function l(){h(),t&&t(this);let u=Fa.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Fa.delete(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),Ci.remove(`image:${e}`);let f=Fa.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}Fa.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ci.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ro=class extends Di{constructor(e){super(e)}load(e,t,n,r){let a=new $t,s=new Mc(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},ss=class extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Jh=new Fe,rm=new w,am=new w,os=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rm.setFromMatrixPosition(e.matrixWorld),t.position.copy(rm),am.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(am),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Jh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Jh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jl=new w,Wl=new Nt,Ai=new w,ls=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jl,Wl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Wl,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(jl,Wl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Wl,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Tr=new w,sm=new re,om=new re,Ft=class extends ls{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Kr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ua*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Kr*Math.atan(Math.tan(.5*Ua*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,sm,om),t.subVectors(om,sm)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ua*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ru=class extends os{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Kr*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Co=class extends ss{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new ru}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},au=class extends os{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0}},Po=class extends ss{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new au}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ea=class extends ls{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},su=class extends os{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lo=class extends ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new su}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var hr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var $h=new WeakMap,Io=class extends Di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Ci.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{$h.has(s)===!0?(r&&r($h.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ci.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),$h.set(l,c),Ci.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Ci.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sw=new Fe,Ew=new Fe,Tw=new Fe;var cs=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ft(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new Ft(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new Ft(-90,1,e,t);s.layers=this.layers,this.add(s);let o=new Ft(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new Ft(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new Ft(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Sc=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ww=new w,Aw=new Nt,Rw=new w,Cw=new w,Pw=new w;var Lw=new w,Iw=new Nt,Dw=new w,Nw=new w;var g_=new RegExp("[\\[\\]\\.:\\/]","g"),Ed="[^\\[\\]\\.:\\/]",v_="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",b_=/((?:WC+[\/:])*)/.source.replace("WC",Ed),__=/(WCOD+)?/.source.replace("WCOD",v_),x_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ed),y_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ed),M_=new RegExp("^"+b_+__+x_+y_+"$"),S_=["material","materials","bones","map"],ou=class{constructor(e,t,n){let r=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g_,"")}static parseTrackName(e){let t=M_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);S_.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Ne("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void Ve("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=ou,St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray],St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ow=new Float32Array(1);var lm=new Fe,Pr=class{constructor(e,t,n=0,r=1/0){this.ray=new Pi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lm),this}intersectObject(e,t=!0,n=[]){return lu(e,this,n,t),n.sort(cm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)lu(e[r],this,n,t);return n.sort(cm),n}};function cm(i,e){return i.distance-e.distance}function lu(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,o=a.length;s<o;s++)lu(a[s],e,t,!0)}}var Lr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Pd=class Pd{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};Pd.prototype.isMatrix2=!0;var cu=Pd,Fw=new re;var Uw=new w,Bw=new w,kw=new w,zw=new w,Gw=new w,Hw=new w,Vw=new w;var jw=new w;var Ww=new w,qw=new Fe,Xw=new Fe;var Yw=new w,Kw=new Le,Jw=new Le;var $w=new w,Zw=new w,Qw=new w;var eA=new w,tA=new ls;var nA=new bt;var iA=new w;var Do=class extends mi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Td(i,e,t,n){let r=E_(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function E_(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ag(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function C_(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(s,h),i.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(i.bindBuffer(o,a),c.length===0)i.bufferSubData(o,0,l);else{c.sort((u,f)=>u.start-f.start);let h=0;for(let u=1;u<c.length;u++){let f=c[h],p=c[u];p.start<=f.start+f.count+1?f.count=Math.max(f.count,p.start+p.count-f.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,f=c.length;u<f;u++){let p=c[u];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var P_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L_=`#ifdef USE_ALPHAHASH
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
#endif`,I_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F_=`#ifdef USE_AOMAP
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
#endif`,U_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B_=`#ifdef USE_BATCHING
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
#endif`,k_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V_=`#ifdef USE_IRIDESCENCE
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
#endif`,j_=`#ifdef USE_BUMPMAP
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
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q_=`#define PI 3.141592653589793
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
} // validated`,ex=`vec3 transformedNormal = objectNormal;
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
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ox=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gx=`#ifdef USE_GRADIENTMAP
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
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wx=`PhysicalMaterial material;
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
#endif`,Ax=`uniform sampler2D dfgLUT;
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
}`,Rx=`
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kx=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ey=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ty=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ny=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ry=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ly=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fy=`float getShadowMask() {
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
}`,my=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gy=`#ifdef USE_SKINNING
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
#endif`,_y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,My=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Py=`uniform sampler2D t2D;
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
}`,Ly=`varying vec3 vWorldDirection;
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`#include <common>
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
}`,Fy=`#if DEPTH_PACKING == 3200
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
}`,Uy=`#define DISTANCE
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
}`,By=`#define DISTANCE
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
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`uniform float scale;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,jy=`uniform vec3 diffuse;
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
}`,Wy=`#define LAMBERT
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
}`,qy=`#define LAMBERT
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
}`,Xy=`#define MATCAP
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
}`,Ky=`#define NORMAL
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
}`,Jy=`#define NORMAL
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
}`,$y=`#define PHONG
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
}`,Zy=`#define PHONG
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
}`,Qy=`#define STANDARD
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
}`,e1=`#define STANDARD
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
}`,t1=`#define TOON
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
}`,n1=`#define TOON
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
}`,i1=`uniform float size;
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
}`,r1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,s1=`uniform vec3 color;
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
}`,o1=`uniform float rotation;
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
}`,l1=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:P_,alphahash_pars_fragment:L_,alphamap_fragment:I_,alphamap_pars_fragment:D_,alphatest_fragment:N_,alphatest_pars_fragment:O_,aomap_fragment:F_,aomap_pars_fragment:U_,batching_pars_vertex:B_,batching_vertex:k_,begin_vertex:z_,beginnormal_vertex:G_,bsdfs:H_,iridescence_fragment:V_,bumpmap_pars_fragment:j_,clipping_planes_fragment:W_,clipping_planes_pars_fragment:q_,clipping_planes_pars_vertex:X_,clipping_planes_vertex:Y_,color_fragment:K_,color_pars_fragment:J_,color_pars_vertex:$_,color_vertex:Z_,common:Q_,defaultnormal_vertex:ex,displacementmap_pars_vertex:tx,displacementmap_vertex:nx,emissivemap_fragment:ix,emissivemap_pars_fragment:rx,colorspace_fragment:ax,colorspace_pars_fragment:sx,envmap_fragment:ox,envmap_common_pars_fragment:lx,envmap_pars_fragment:cx,envmap_pars_vertex:hx,envmap_physical_pars_fragment:yx,envmap_vertex:ux,fog_vertex:dx,fog_pars_vertex:px,fog_fragment:fx,fog_pars_fragment:mx,gradientmap_pars_fragment:gx,lightmap_pars_fragment:vx,lights_lambert_fragment:bx,lights_lambert_pars_fragment:_x,lights_pars_begin:xx,lights_toon_fragment:Mx,lights_toon_pars_fragment:Sx,lights_phong_fragment:Ex,lights_phong_pars_fragment:Tx,lights_physical_fragment:wx,lights_physical_pars_fragment:Ax,lights_fragment_begin:Rx,lights_fragment_maps:Cx,lights_fragment_end:Px,lightprobes_pars_fragment:Lx,logdepthbuf_fragment:Ix,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Ox,map_fragment:Fx,map_pars_fragment:Ux,map_particle_fragment:Bx,map_particle_pars_fragment:kx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:Gx,morphinstance_vertex:Hx,morphcolor_vertex:Vx,morphnormal_vertex:jx,morphtarget_pars_vertex:Wx,morphtarget_vertex:qx,normal_fragment_begin:Xx,normal_fragment_maps:Yx,normal_pars_fragment:Kx,normal_pars_vertex:Jx,normal_vertex:$x,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:ey,clearcoat_pars_fragment:ty,iridescence_pars_fragment:ny,opaque_fragment:iy,packing:ry,premultiplied_alpha_fragment:ay,project_vertex:sy,dithering_fragment:oy,dithering_pars_fragment:ly,roughnessmap_fragment:cy,roughnessmap_pars_fragment:hy,shadowmap_pars_fragment:uy,shadowmap_pars_vertex:dy,shadowmap_vertex:py,shadowmask_pars_fragment:fy,skinbase_vertex:my,skinning_pars_vertex:gy,skinning_vertex:vy,skinnormal_vertex:by,specularmap_fragment:_y,specularmap_pars_fragment:xy,tonemapping_fragment:yy,tonemapping_pars_fragment:My,transmission_fragment:Sy,transmission_pars_fragment:Ey,uv_pars_fragment:Ty,uv_pars_vertex:wy,uv_vertex:Ay,worldpos_vertex:Ry,background_vert:Cy,background_frag:Py,backgroundCube_vert:Ly,backgroundCube_frag:Iy,cube_vert:Dy,cube_frag:Ny,depth_vert:Oy,depth_frag:Fy,distance_vert:Uy,distance_frag:By,equirect_vert:ky,equirect_frag:zy,linedashed_vert:Gy,linedashed_frag:Hy,meshbasic_vert:Vy,meshbasic_frag:jy,meshlambert_vert:Wy,meshlambert_frag:qy,meshmatcap_vert:Xy,meshmatcap_frag:Yy,meshnormal_vert:Ky,meshnormal_frag:Jy,meshphong_vert:$y,meshphong_frag:Zy,meshphysical_vert:Qy,meshphysical_frag:e1,meshtoon_vert:t1,meshtoon_frag:n1,points_vert:i1,points_frag:r1,shadow_vert:a1,shadow_frag:s1,sprite_vert:o1,sprite_frag:l1},_e={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Bi={basic:{uniforms:dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:dn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:dn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Le(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:dn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:dn([_e.points,_e.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:dn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:dn([_e.common,_e.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:dn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:dn([_e.sprite,_e.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:dn([_e.common,_e.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:dn([_e.lights,_e.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Bi.physical={uniforms:dn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Bc={r:0,b:0,g:0},c1=new Fe,Rg=new Ge;function h1(i,e,t,n,r,a){let s=new Le(0),o,l,c=r===!0?0:1,h=null,u=0,f=null;function p(v){let g=v.isScene===!0?v.background:null;if(g&&g.isTexture){let m=v.backgroundBlurriness>0;g=e.get(g,m)}return g}function d(v,g){v.getRGB(Bc,Sd(i)),t.buffers.color.setClear(Bc.r,Bc.g,Bc.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(v,g=1){s.set(v),c=g,d(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(s,c)},render:function(v){let g=!1,m=p(v);m===null?d(s,c):m&&m.isColor&&(d(m,1),g=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(v,g){let m=p(g);m&&m.isCubeTexture?(l===void 0&&(l=new lt(new Kn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:sa(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,_,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Rg),l.material.toneMapped=nt.getTransfer(m.colorSpace)!==Et,h===m&&u===m.version&&f===i.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new lt(new ns(2,2),new an({name:"BackgroundMaterial",uniforms:sa(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=nt.getTransfer(m.colorSpace)!==Et,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&f===i.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,f=i.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function u1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function o(m){return i.bindVertexArray(m)}function l(m){return i.deleteVertexArray(m)}function c(m){let b=[],_=[],y=[];for(let x=0;x<t;x++)b[x]=0,_[x]=0,y[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:_,attributeDivisors:y,object:m,attributes:{},index:null}}function h(){let m=a.newAttributes;for(let b=0,_=m.length;b<_;b++)m[b]=0}function u(m){f(m,0)}function f(m,b){let _=a.newAttributes,y=a.enabledAttributes,x=a.attributeDivisors;_[m]=1,y[m]===0&&(i.enableVertexAttribArray(m),y[m]=1),x[m]!==b&&(i.vertexAttribDivisor(m,b),x[m]=b)}function p(){let m=a.newAttributes,b=a.enabledAttributes;for(let _=0,y=b.length;_<y;_++)b[_]!==m[_]&&(i.disableVertexAttribArray(_),b[_]=0)}function d(m,b,_,y,x,M,S){S===!0?i.vertexAttribIPointer(m,b,_,x,M):i.vertexAttribPointer(m,b,_,y,x,M)}function v(){g(),s=!0,a!==r&&(a=r,o(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,b,_,y,x){let M=!1,S=(function(C,P,A,U){let L=U.wireframe===!0,F=n[P.id];F===void 0&&(F={},n[P.id]=F);let j=C.isInstancedMesh===!0?C.id:0,X=F[j];X===void 0&&(X={},F[j]=X);let q=X[A.id];q===void 0&&(q={},X[A.id]=q);let z=q[L];return z===void 0&&(z=c(i.createVertexArray()),q[L]=z),z})(m,y,_,b);a!==S&&(a=S,o(a.object)),M=(function(C,P,A,U){let L=a.attributes,F=P.attributes,j=0,X=A.getAttributes();for(let q in X)if(X[q].location>=0){let z=L[q],W=F[q];if(W===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),z===void 0||z.attribute!==W||W&&z.data!==W.data)return!0;j++}return a.attributesNum!==j||a.index!==U})(m,y,_,x),M&&(function(C,P,A,U){let L={},F=P.attributes,j=0,X=A.getAttributes();for(let q in X)if(X[q].location>=0){let z=F[q];z===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(z=C.instanceColor));let W={};W.attribute=z,z&&z.data&&(W.data=z.data),L[q]=W,j++}a.attributes=L,a.attributesNum=j,a.index=U})(m,y,_,x),x!==null&&e.update(x,i.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(C,P,A,U){h();let L=U.attributes,F=A.getAttributes(),j=P.defaultAttributeValues;for(let X in F){let q=F[X];if(q.location>=0){let z=L[X];if(z===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),z!==void 0){let W=z.normalized,se=z.itemSize,ce=e.get(z);if(ce===void 0)continue;let ye=ce.buffer,J=ce.type,le=ce.bytesPerElement,pe=J===i.INT||J===i.UNSIGNED_INT||z.gpuType===Au;if(z.isInterleavedBufferAttribute){let ue=z.data,xe=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,fe=z.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Ae=0;Ae<q.locationSize;Ae++)f(q.location+Ae,ue.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ae=0;Ae<q.locationSize;Ae++)u(q.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let Ae=0;Ae<q.locationSize;Ae++)d(q.location+Ae,se/q.locationSize,J,W,xe*le,(fe+se/q.locationSize*Ae)*le,pe)}else{if(z.isInstancedBufferAttribute){for(let ue=0;ue<q.locationSize;ue++)f(q.location+ue,z.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ue=0;ue<q.locationSize;ue++)u(q.location+ue);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let ue=0;ue<q.locationSize;ue++)d(q.location+ue,se/q.locationSize,J,W,se*le,se/q.locationSize*ue*le,pe)}}else if(j!==void 0){let W=j[X];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(q.location,W);break;case 3:i.vertexAttrib3fv(q.location,W);break;case 4:i.vertexAttrib4fv(q.location,W);break;default:i.vertexAttrib1fv(q.location,W)}}}}p()})(m,b,_,y),x!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(x).buffer))},reset:v,resetDefaultState:g,dispose:function(){v();for(let m in n){let b=n[m];for(let _ in b){let y=b[_];for(let x in y){let M=y[x];for(let S in M)l(M[S].object),delete M[S];delete y[x]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let b=n[m.id];for(let _ in b){let y=b[_];for(let x in y){let M=y[x];for(let S in M)l(M[S].object),delete M[S];delete y[x]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let b in n){let _=n[b],y=m.isInstancedMesh===!0?m.id:0,x=_[y];if(x!==void 0){for(let M in x){let S=x[M];for(let C in S)l(S[C].object),delete S[C];delete x[M]}delete _[y],Object.keys(_).length===0&&delete n[b]}}},releaseStatesOfProgram:function(m){for(let b in n){let _=n[b];for(let y in _){let x=_[y];if(x[m.id]===void 0)continue;let M=x[m.id];for(let S in M)l(M[S].object),delete M[S];delete x[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function d1(i,e,t){let n;this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=function(r,a,s){s!==0&&(i.drawArraysInstanced(n,r,a,s),t.update(a,n,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,s);let o=0;for(let l=0;l<s;l++)o+=a[l];t.update(o,n,1)}}function p1(i,e,t,n){let r;function a(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(Ne("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(h){return h===dr||n.convert(h)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==bi&&h!==ur&&!u&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function f1(i){let e=this,t=null,n=0,r=!1,a=!1,s=new vn,o=new Ge,l={value:null,needsUpdate:!1};function c(h,u,f,p){let d=h!==null?h.length:0,v=null;if(d!==0){if(v=l.value,p!==!0||v===null){let g=f+4*d,m=u.matrixWorldInverse;o.getNormalMatrix(m),(v===null||v.length<g)&&(v=new Float32Array(g));for(let b=0,_=f;b!==d;++b,_+=4)s.copy(h[b]).applyMatrix4(m,o),s.normal.toArray(v,_),v[_+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||r;return r=u,n=h.length,f},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,d=h.clipIntersection,v=h.clipShadows,g=i.get(h);if(!r||p===null||p.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=a?0:n,b=4*m,_=g.clippingState||null;l.value=_,_=c(p,u,b,f);for(let y=0;y!==b;++y)_[y]=t[y];g.clippingState=_,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=m}}}Rg.set(-1,0,0,0,1,0,0,0,1);var Ho=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Kn(5,5,5),a=new an({name:"CubemapFromEquirect",uniforms:sa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:ta});a.uniforms.tEquirect.value=t;let s=new lt(r,a),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=un),new cs(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}};var m1=new w,g1=new Le,zc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cs(1,10,null),this._boxMesh=new lt(new Kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:o=m1}=a,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(g1));let g=new cs(n,r,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,_d(e))}_fromTexture(e,t){e.mapping===Uo||e.mapping===ds?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=og(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=og(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Uo||e.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=cg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=v1(),this._integrationMaterial=b1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=n;s++){let o=i.lodToRoughness(s,n);if(s>n-3)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_1());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function og(i,e,t){return new Ho(i,{minFilter:vi,generateMipmaps:e,type:Fi,colorSpace:Cn,depthBuffer:t})}function Vo(i,e,t){return new an({name:i,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:jt,blending:ta,depthTest:!1,depthWrite:!1})}function v1(){return Vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function b1(){return Vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function _1(){return Vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function lg(){return Vo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cg(){return Vo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function x1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(o,l){return l===wc?o.mapping=Uo:l===Ac&&(o.mapping=ds),o}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===wc||h===Ac,f=h===Uo||h===ds;if(u||f){let p=t.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new zc(i)),p=u?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let v=c.image;return u&&v&&v.height>0||f&&v&&(function(g){let m=0,b=6;for(let _=0;_<b;_++)g[_]!==void 0&&m++;return m===b})(v)?(n===null&&(n=new zc(i)),p=u?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",s),p.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===wc||h===Ac){if(e.has(c))return r(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let f=new Ho(u.height);return f.fromEquirectangularTexture(i,c),e.set(c,f),c.addEventListener("dispose",a),r(f.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function y1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Yr("WebGLRenderer: "+n+" extension not supported."),r}}}function M1(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(h=>delete r[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let f in h.attributes)e.remove(h.attributes[f]);h.removeEventListener("dispose",o),delete r[h.id],s.unregister(h);let u=a.get(h);u&&(e.remove(u),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,f=h.attributes.position,p=0;if(f===void 0)return;let d=u!==null?u.array.length:f.array.length/3-1,v=new(f.count>=65535?so:ao)(6*Math.ceil(d/3),1),g=v.array;if(u!==null){let b=u.array;p=u.version;for(let _=0,y=0;_<d;_+=3){let x=b[_+0],M=b[_+1],S=b[_+2];g[y++]=x,g[y++]=M,g[y++]=M,g[y++]=S,g[y++]=S,g[y++]=x}}else{p=f.version;for(let b=0,_=0;b<d;b+=3){let y=b+0,x=b+1,M=b+2;g[_++]=y,g[_++]=x,g[_++]=x,g[_++]=M,g[_++]=M,g[_++]=y}}v.version=p;let m=a.get(h);m&&e.remove(m),a.set(h,v)}return{get:function(h,u){return r[u.id]!==void 0||(u.addEventListener("dispose",o),r[u.id]=new WeakRef(u),s.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=a.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return a.get(h)},dispose:function(){for(let h in r){let u=r[h].deref();u!==void 0&&l(u)}}}}function S1(i,e,t){let n,r,a;this.setMode=function(s){n=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,o){i.drawElements(n,o,r,s*a),t.update(o,n,1)},this.renderInstances=function(s,o,l){l!==0&&(i.drawElementsInstanced(n,o,r,s*a,l),t.update(o,n,l))},this.renderMultiDraw=function(s,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,s,0,l);let c=0;for(let h=0;h<l;h++)c+=o[h];t.update(c,n,1)}}function E1(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:Ve("WebGLInfo: Unknown draw mode:",n)}}}}function T1(i,e,t){let n=new WeakMap,r=new vt;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(s);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let f=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,d=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),d===!0&&(b=3);let _=s.attributes.position.count*b,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let x=new Float32Array(_*y*4*h),M=new io(x,_,y,h);M.type=ur,M.needsUpdate=!0;let S=4*b;for(let C=0;C<h;C++){let P=v[C],A=g[C],U=m[C],L=_*y*4*C;for(let F=0;F<P.count;F++){let j=F*S;f===!0&&(r.fromBufferAttribute(P,F),x[L+j+0]=r.x,x[L+j+1]=r.y,x[L+j+2]=r.z,x[L+j+3]=0),p===!0&&(r.fromBufferAttribute(A,F),x[L+j+4]=r.x,x[L+j+5]=r.y,x[L+j+6]=r.z,x[L+j+7]=0),d===!0&&(r.fromBufferAttribute(U,F),x[L+j+8]=r.x,x[L+j+9]=r.y,x[L+j+10]=r.z,x[L+j+11]=U.itemSize===4?r.w:1)}}u={count:h,texture:M,size:new re(_,y)},n.set(s,u),s.addEventListener("dispose",function C(){M.dispose(),n.delete(s),s.removeEventListener("dispose",C)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let d=0;d<l.length;d++)f+=l[d];let p=s.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function w1(i,e,t,n,r){let a=new WeakMap;function s(o){let l=o.target;l.removeEventListener("dispose",s),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,h=e.get(o,c);if(a.get(h)!==l&&(e.update(h),a.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),a.get(o)!==l&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),a.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;a.get(u)!==l&&(u.update(),a.set(u,l))}return h},dispose:function(){a=new WeakMap}}}var A1={[xu]:"LINEAR_TONE_MAPPING",[yu]:"REINHARD_TONE_MAPPING",[Mu]:"CINEON_TONE_MAPPING",[Su]:"ACES_FILMIC_TONE_MAPPING",[Tu]:"AGX_TONE_MAPPING",[wu]:"NEUTRAL_TONE_MAPPING",[Eu]:"CUSTOM_TONE_MAPPING"};function R1(i,e,t,n,r,a){let s=new kn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new pt;h.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ze([0,2,0,0,2,0],2));let u=new pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new lt(h,u),p=new ea(-1,1,1,-1,0,1),d,v=null,g=null,m=!1,b=null,_=[],y=!1;this.setSize=function(x,M){s.setSize(x,M),o!==null&&o.setSize(x,M),l!==null&&l.setSize(x,M);for(let S=0;S<_.length;S++){let C=_[S];C.setSize&&C.setSize(x,M)}},this.setEffects=function(x){_=x,y=_.length>0&&_[0].isRenderPass===!0;let M=s.width,S=s.height;_.length>0&&o===null&&(o=new kn(M,S,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),l=new kn(M,S,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&_.some(P=>P.needsDepthTexture===!0);C!==(s.depthTexture!==null)&&(C===!0&&c===null&&(c=new or(M,S),a===!0&&(c.format=Or,c.type=ia)),s.dispose(),s.depthTexture=C?c:null,s.resolveDepthBuffer=C,s.storeMultisampledDepthBuffer=C);for(let P=0;P<_.length;P++){let A=_[P];A.setSize&&A.setSize(M,S),C&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(x,M){if(m||x.toneMapping===Oi&&_.length===0)return!1;if(b=M,M!==null){let S=M.width,C=M.height;s.width===S&&s.height===C||this.setSize(S,C)}return y===!1&&x.setRenderTarget(s),d=x.toneMapping,x.toneMapping=Oi,!0},this.hasRenderPass=function(){return y},this.end=function(x,M){x.toneMapping=d,m=!0;let S=s,C=o;for(let P=0;P<_.length;P++){let A=_[P];A.enabled!==!1&&(A.render(x,C,S,M),A.needsSwap!==!1&&(S=C,C=C===o?l:o))}if(v!==x.outputColorSpace||g!==x.toneMapping){v=x.outputColorSpace,g=x.toneMapping,u.defines={},nt.getTransfer(v)===Et&&(u.defines.SRGB_TRANSFER="");let P=A1[g];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,x.setRenderTarget(b),x.render(f,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Cg=new $t,Pg=new or(1,1),Lg=new mo(1),Ig=new io,Dg=new Yl,Ng=new fo,hg=[],ug=[],dg=new Float32Array(16),pg=new Float32Array(9),fg=new Float32Array(4);function _s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=hg[r];if(a===void 0&&(a=new Float32Array(r),hg[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hc(i,e){let t=ug[e];t===void 0&&(t=new Int32Array(e),ug[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function P1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function L1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function D1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;fg.set(n),i.uniformMatrix2fv(this.addr,!1,fg),qt(t,n)}}function N1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;pg.set(n),i.uniformMatrix3fv(this.addr,!1,pg),qt(t,n)}}function O1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;dg.set(n),i.uniformMatrix4fv(this.addr,!1,dg),qt(t,n)}}function F1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function U1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function B1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function k1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function G1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Vc(i){return i.version===0&&(i.compareFunction=md,i.needsUpdate=!0),i}function j1(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_2D_SHADOW?Vc(Pg):Cg,t.setTexture2D(e||a,r)}function W1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Dg,r)}function q1(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_CUBE_SHADOW?Vc(Lg):Ng,t.setTextureCube(e||a,r)}function X1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ig,r)}function Y1(i){switch(i){case 5126:return C1;case 35664:return P1;case 35665:return L1;case 35666:return I1;case 35674:return D1;case 35675:return N1;case 35676:return O1;case 5124:case 35670:return F1;case 35667:case 35671:return U1;case 35668:case 35672:return B1;case 35669:case 35673:return k1;case 5125:return z1;case 36294:return G1;case 36295:return H1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return X1}}function K1(i,e){i.uniform1fv(this.addr,e)}function J1(i,e){let t=_s(e,this.size,2);i.uniform2fv(this.addr,t)}function $1(i,e){let t=_s(e,this.size,3);i.uniform3fv(this.addr,t)}function Z1(i,e){let t=_s(e,this.size,4);i.uniform4fv(this.addr,t)}function Q1(i,e){let t=_s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eM(i,e){let t=_s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tM(i,e){let t=_s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nM(i,e){i.uniform1iv(this.addr,e)}function iM(i,e){i.uniform2iv(this.addr,e)}function rM(i,e){i.uniform3iv(this.addr,e)}function aM(i,e){i.uniform4iv(this.addr,e)}function sM(i,e){i.uniform1uiv(this.addr,e)}function oM(i,e){i.uniform2uiv(this.addr,e)}function lM(i,e){i.uniform3uiv(this.addr,e)}function cM(i,e){i.uniform4uiv(this.addr,e)}function hM(i,e,t){let n=this.cache,r=e.length,a=Hc(t,r),s;Wt(n,a)||(i.uniform1iv(this.addr,a),qt(n,a)),s=this.type===i.SAMPLER_2D_SHADOW?Vc(Pg):Cg;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function uM(i,e,t){let n=this.cache,r=e.length,a=Hc(t,r);Wt(n,a)||(i.uniform1iv(this.addr,a),qt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Dg,a[s])}function dM(i,e,t){let n=this.cache,r=e.length,a=Hc(t,r),s;Wt(n,a)||(i.uniform1iv(this.addr,a),qt(n,a)),s=this.type===i.SAMPLER_CUBE_SHADOW?Vc(Lg):Ng;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function pM(i,e,t){let n=this.cache,r=e.length,a=Hc(t,r);Wt(n,a)||(i.uniform1iv(this.addr,a),qt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Ig,a[s])}function fM(i){switch(i){case 5126:return K1;case 35664:return J1;case 35665:return $1;case 35666:return Z1;case 35674:return Q1;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return rM;case 35669:case 35673:return aM;case 5125:return sM;case 36294:return oM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return pM}}var Dd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y1(t.type)}},Nd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fM(t.type)}},Od=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},Ld=/(\w+)(\])?(\[|\.)?/g;function mg(i,e){i.seq.push(e),i.map[e.id]=e}function mM(i,e,t){let n=i.name,r=n.length;for(Ld.lastIndex=0;;){let a=Ld.exec(n),s=Ld.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){mg(t,c===void 0?new Dd(o,i,e):new Nd(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new Od(o),mg(t,h)),t=h}}}var bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s);mM(o,e.getUniformLocation(t,o.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function gg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gM=0;function vM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var vg=new Ge;function bM(i){nt._getMatrix(vg,nt.workingColorSpace,i);let e=`mat3( ${vg.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case dd:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vM(i.getShaderSource(e),s)}return r}function _M(i,e){let t=bM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xM={[xu]:"Linear",[yu]:"Reinhard",[Mu]:"Cineon",[Su]:"ACESFilmic",[Tu]:"AgX",[wu]:"Neutral",[Eu]:"Custom"};function yM(i,e){let t=xM[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kc=new w;function MM(){return nt.getLuminanceCoefficients(kc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${kc.x.toFixed(4)}, ${kc.y.toFixed(4)}, ${kc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function EM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function TM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function Go(i){return i!==""}function _g(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fd(i){return i.replace(wM,AM)}function AM(i,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fd(t)}var RM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yg(i){return i.replace(RM,CM)}function CM(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Mg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var PM={[No]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function LM(i){return PM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IM={[ds]:"ENVMAP_MODE_REFRACTION"};function DM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":IM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var NM={[Dm]:"ENVMAP_BLENDING_MULTIPLY",[Nm]:"ENVMAP_BLENDING_MIX",[Om]:"ENVMAP_BLENDING_ADD"};function OM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":NM[i.combine]||"ENVMAP_BLENDING_NONE"}function FM(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=LM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=DM(t),u=OM(t),f=SM(t),p=EM(a),d=r.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Go).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Go).join(`
`),g.length>0&&(g+=`
`)):(v=[Mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),g=[Mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Oi?yM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,_M("linearToOutputTexel",t.outputColorSpace),MM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Go).join(`
`)),s=Fd(s),s=_g(s,t),s=xg(s,t),o=Fd(o),o=_g(o,t),o=xg(o,t),s=yg(s),o=yg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+v+s,_=m+g+o,y=gg(r,r.VERTEX_SHADER,b),x=gg(r,r.FRAGMENT_SHADER,_);function M(A){if(i.debug.checkShaderErrors){let U=r.getProgramInfoLog(d)||"",L=r.getShaderInfoLog(y)||"",F=r.getShaderInfoLog(x)||"",j=U.trim(),X=L.trim(),q=F.trim(),z=!0,W=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,y,x);else{let se=bg(r,y,"vertex"),ce=bg(r,x,"fragment");Ve("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+j+`
`+se+`
`+ce)}else j!==""?Ne("WebGLProgram: Program Info Log:",j):X!==""&&q!==""||(W=!1);W&&(A.diagnostics={runnable:z,programLog:j,vertexShader:{log:X,prefix:v},fragmentShader:{log:q,prefix:g}})}r.deleteShader(y),r.deleteShader(x),S=new bs(r,d),C=TM(r,d)}let S,C;r.attachShader(d,y),r.attachShader(d,x),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return S===void 0&&M(this),S},this.getAttributes=function(){return C===void 0&&M(this),C};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(d,37297)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gM++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=x,this}var UM=0,Ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bd(e),t.set(e,n)),n}},Bd=class{constructor(e){this.id=UM++,this.code=e,this.usedTimes=0}};function BM(i){return i===ra||i===Nc||i===Oc}function kM(i,e,t,n,r,a){let s=new Ha,o=new Ud,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,v,g,m,b,_){let y=m.fog,x=b.geometry,M=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?m.environment:null,S=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,C=e.get(d.envMap||M,S),P=f[d.type],A=n.precision;d.precision!==null&&(A=n.getMaxPrecision(d.precision),A!==d.precision&&Ne("WebGLProgram.getParameters:",d.precision,"not supported, using",A,"instead."));let U=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,L=U!==void 0?U.length:0,F,j,X,q,z=0;if(x.morphAttributes.position!==void 0&&(z=1),x.morphAttributes.normal!==void 0&&(z=2),x.morphAttributes.color!==void 0&&(z=3),P){let H=Bi[P];F=H.vertexShader,j=H.fragmentShader}else{F=d.vertexShader,j=d.fragmentShader;let H=o.getVertexShaderStage(d),K=o.getFragmentShaderStage(d);o.update(d,H,K),X=H.id,q=K.id}let W=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),ce=b.isInstancedMesh===!0,ye=b.isBatchedMesh===!0,J=!!d.map,le=!!d.matcap,pe=!!C,ue=pe&&C.isPMREMTexture===!0,xe=!!d.aoMap,fe=!!d.lightMap,Ae=!!d.bumpMap&&d.wireframe===!1,Pe=!!d.normalMap,De=!!d.displacementMap,ee=!!d.emissiveMap,de=!!d.metalnessMap,D=!!d.roughnessMap,Q=d.anisotropy>0,T=d.clearcoat>0,E=d.diffuseRoughness>0,I=d.dispersion>0,G=d.retroreflectivity>0,k=d.iridescence>0,Y=d.sheen>0,te=d.transmission>0,O=Q&&!!d.anisotropyMap,ne=T&&!!d.clearcoatMap,me=T&&!!d.clearcoatNormalMap,ge=T&&!!d.clearcoatRoughnessMap,oe=E&&!!d.diffuseRoughnessMap,We=k&&!!d.iridescenceMap,Se=k&&!!d.iridescenceThicknessMap,Ee=Y&&!!d.sheenColorMap,ut=Y&&!!d.sheenRoughnessMap,et=!!d.specularMap,be=!!d.specularColorMap,Be=!!d.specularIntensityMap,Xe=te&&!!d.transmissionMap,wt=te&&!!d.thicknessMap,gt=!!d.gradientMap,tt=!!d.alphaMap,$e=d.alphaTest>0,Te=!!d.alphaHash,Ze=!!d.extensions,Ye=Oi;d.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(Ye=i.toneMapping));let Vt=ue?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,zt={shaderID:P,shaderType:d.type,shaderName:d.name,vertexShader:F,fragmentShader:j,defines:d.defines,customVertexShaderID:X,customFragmentShaderID:q,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:A,batching:ye,batchingColor:ye&&b._colorsTexture!==null,instancing:ce,instancingColor:ce&&b.instanceColor!==null,instancingMorph:ce&&b.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:J,matcap:le,envMap:pe,envMapMode:pe&&C.mapping,envMapPMREM:ue,envMapMaxLod:ue?Vt.length-1:null,envMapSize:ue?Vt[0].width:null,aoMap:xe,lightMap:fe,bumpMap:Ae,normalMap:Pe,displacementMap:De,emissiveMap:ee,normalMapObjectSpace:Pe&&d.normalMapType===Vm,normalMapTangentSpace:Pe&&d.normalMapType===ud,packedNormalMap:Pe&&d.normalMapType===ud&&BM(d.normalMap.format),metalnessMap:de,roughnessMap:D,anisotropy:Q,anisotropyMap:O,clearcoat:T,clearcoatMap:ne,clearcoatNormalMap:me,clearcoatRoughnessMap:ge,diffuseRoughness:E,diffuseRoughnessMap:oe,dispersion:I,retroreflection:G,iridescence:k,iridescenceMap:We,iridescenceThicknessMap:Se,sheen:Y,sheenColorMap:Ee,sheenRoughnessMap:ut,specularMap:et,specularColorMap:be,specularIntensityMap:Be,transmission:te,transmissionMap:Xe,thicknessMap:wt,gradientMap:gt,opaque:d.transparent===!1&&d.blending===Oo&&d.alphaToCoverage===!1,alphaMap:tt,alphaTest:$e,alphaHash:Te,combine:d.combine,mapUv:J&&p(d.map.channel),aoMapUv:xe&&p(d.aoMap.channel),lightMapUv:fe&&p(d.lightMap.channel),bumpMapUv:Ae&&p(d.bumpMap.channel),normalMapUv:Pe&&p(d.normalMap.channel),displacementMapUv:De&&p(d.displacementMap.channel),emissiveMapUv:ee&&p(d.emissiveMap.channel),metalnessMapUv:de&&p(d.metalnessMap.channel),roughnessMapUv:D&&p(d.roughnessMap.channel),anisotropyMapUv:O&&p(d.anisotropyMap.channel),clearcoatMapUv:ne&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:We&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:ut&&p(d.sheenRoughnessMap.channel),specularMapUv:et&&p(d.specularMap.channel),specularColorMapUv:be&&p(d.specularColorMap.channel),specularIntensityMapUv:Be&&p(d.specularIntensityMap.channel),transmissionMapUv:Xe&&p(d.transmissionMap.channel),thicknessMapUv:wt&&p(d.thicknessMap.channel),alphaMapUv:tt&&p(d.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(Pe||Q),vertexNormals:!!x.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!x.attributes.uv&&(J||tt),fog:!!y,useFog:d.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||x.attributes.normal===void 0&&Pe===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:z,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:_.filter(H=>H.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:J&&d.map.isVideoTexture===!0&&nt.getTransfer(d.map.colorSpace)===Et,decodeVideoTextureEmissive:ee&&d.emissiveMap.isVideoTexture===!0&&nt.getTransfer(d.emissiveMap.colorSpace)===Et,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===hn,flipSided:d.side===jt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ze&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&d.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt},getProgramCacheKey:function(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let g in d.defines)v.push(g),v.push(d.defines[g]);return d.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(v,d),(function(g,m){s.disableAll(),m.instancing&&s.enable(0),m.instancingColor&&s.enable(1),m.instancingMorph&&s.enable(2),m.matcap&&s.enable(3),m.envMap&&s.enable(4),m.normalMapObjectSpace&&s.enable(5),m.normalMapTangentSpace&&s.enable(6),m.clearcoat&&s.enable(7),m.iridescence&&s.enable(8),m.alphaTest&&s.enable(9),m.vertexColors&&s.enable(10),m.vertexAlphas&&s.enable(11),m.vertexUv1s&&s.enable(12),m.vertexUv2s&&s.enable(13),m.vertexUv3s&&s.enable(14),m.vertexTangents&&s.enable(15),m.anisotropy&&s.enable(16),m.alphaHash&&s.enable(17),m.batching&&s.enable(18),m.dispersion&&s.enable(19),m.retroreflection&&s.enable(24),m.diffuseRoughness&&s.enable(25),m.batchingColor&&s.enable(20),m.gradientMap&&s.enable(21),m.packedNormalMap&&s.enable(22),m.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),m.numLightProbeGrids>0&&s.enable(22),m.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(v,d),v.push(i.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()},getUniforms:function(d){let v=f[d.type],g;if(v){let m=Bi[v];g=rg.clone(m.uniforms)}else g=d.uniforms;return g},acquireProgram:function(d,v){let g=h.get(v);return g!==void 0?++g.usedTimes:(g=new FM(i,v,d,r),c.push(g),h.set(v,g)),g},releaseProgram:function(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:c,dispose:function(){o.dispose()}}}function zM(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function GM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Eg(){let i=[],e=0,t=[],n=[],r=[];function a(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function s(o,l,c,h,u,f){let p=i[e];return p===void 0?(p={id:o.id,object:o,geometry:l,material:c,materialVariant:a(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:f},i[e]=p):(p.id=o.id,p.object=o,p.geometry=l,p.material=c,p.materialVariant=a(o),p.groupOrder=h,p.renderOrder=o.renderOrder,p.z=u,p.group=f),e++,p}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(o,l,c,h,u,f,p){p.reversedDepth===!0&&(u=-u);let d=s(o,l,c,h,u,f);c.transmission>0?n.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(o,l,c,h,u,f){let p=s(o,l,c,h,u,f);c.transmission>0?n.unshift(p):c.transparent===!0?r.unshift(p):t.unshift(p)},finish:function(){for(let o=e,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||GM),n.length>1&&n.sort(l||Sg),r.length>1&&r.sort(l||Sg)}}}function HM(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Eg,i.set(e,[r])):t>=n.length?(r=new Eg,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function VM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Le};break;case"SpotLight":t={position:new w,direction:new w,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new w,halfWidth:new w,halfHeight:new w}}return i[e.id]=t,t}}}function jM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var WM=0;function qM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function XM(i){let e=new VM,t=jM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new w);let r=new w,a=new Fe,s=new Fe;return{setup:function(o){let l=0,c=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let u=0,f=0,p=0,d=0,v=0,g=0,m=0,b=0,_=0,y=0,x=0,M=0,S=0,C=0;o.sort(qM);for(let A=0,U=o.length;A<U;A++){let L=o[A],F=L.color,j=L.intensity,X=L.distance,q=null;if(L.shadow&&L.shadow.map&&(q=L.shadow.map.texture.format===ra?L.shadow.map.texture:L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)l+=F.r*j,c+=F.g*j,h+=F.b*j;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],j);C++}else if(L.isSunLight){let z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,se=t.get(L);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[f]=se,n.sunShadowMap[f]=q;let ce=W.getViewportCount();for(let ye=0;ye<ce;ye++)n.sunShadowMatrix[p+ye]=W.getMatrix(ye),n.sunShadowCascade[p+ye]=W._cascadeData[ye];p+=ce,f++}n.sun[u]=z,u++}else if(L.isDirectionalLight){let z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,se=t.get(L);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,n.directionalShadow[d]=se,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=L.shadow.matrix,_++}n.directional[d]=z,d++}else if(L.isSpotLight){let z=e.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(F).multiplyScalar(j),z.distance=X,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[g]=z;let W=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,W.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[g]=W.matrix,L.castShadow){let se=t.get(L);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,n.spotShadow[g]=se,n.spotShadowMap[g]=q,x++}g++}else if(L.isRectAreaLight){let z=e.get(L);z.color.copy(F).multiplyScalar(j),z.halfWidth.set(.5*L.width,0,0),z.halfHeight.set(0,.5*L.height,0),n.rectArea[m]=z,m++}else if(L.isPointLight){let z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let W=L.shadow,se=t.get(L);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,se.shadowCameraNear=W.camera.near,se.shadowCameraFar=W.camera.far,n.pointShadow[v]=se,n.pointShadowMap[v]=q,n.pointShadowMatrix[v]=L.shadow.matrix,y++}n.point[v]=z,v++}else if(L.isHemisphereLight){let z=e.get(L);z.skyColor.copy(L.color).multiplyScalar(j),z.groundColor.copy(L.groundColor).multiplyScalar(j),n.hemi[b]=z,b++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let P=n.hash;P.sunLength===u&&P.directionalLength===d&&P.pointLength===v&&P.spotLength===g&&P.rectAreaLength===m&&P.hemiLength===b&&P.numSunShadows===f&&P.numDirectionalShadows===_&&P.numPointShadows===y&&P.numSpotShadows===x&&P.numSpotMaps===M&&P.numLightProbes===C||(n.sun.length=u,n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=b,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,P.sunLength=u,P.directionalLength=d,P.pointLength=v,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=b,P.numSunShadows=f,P.numDirectionalShadows=_,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=M,P.numLightProbes=C,n.version=WM++)},setupView:function(o,l){let c=0,h=0,u=0,f=0,p=0,d=0,v=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let b=o[g];if(b.isSunLight){let _=n.sun[c];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(v),c++}else if(b.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(v),h++}else if(b.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(v),f++}else if(b.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(v),s.identity(),a.copy(b.matrixWorld),a.premultiply(v),s.extractRotation(a),_.halfWidth.set(.5*b.width,0,0),_.halfHeight.set(0,.5*b.height,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),p++}else if(b.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(v),u++}else if(b.isHemisphereLight){let _=n.hemi[d];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(v),d++}}},state:n}}function Tg(i){let e=new XM(i),t=[],n=[],r=[],a={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,n.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){n.push(s)}}}function YM(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new Tg(i),e.set(t,[a])):n>=r.length?(a=new Tg(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var KM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JM=`uniform sampler2D shadow_pass;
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
}`,$M=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],ZM=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],wg=new Fe,zo=new w,Id=new w;function QM(i,e,t){let n=new sr,r=new re,a=new re,s=new vt,o=new fc,l=new mc,c={},h=t.maxTextureSize,u={[Ni]:jt,[jt]:Ni,[hn]:hn},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:KM,fragmentShader:JM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new pt;d.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new lt(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let m=this.type;function b(M,S){let C=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new kn(r.x,r.y,{format:ra,type:Fi}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,C,f,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,C,p,v,null)}function _(M,S,C,P){let A=null,U=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)A=U;else if(A=C.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let L=A.uuid,F=S.uuid,j=c[L];j===void 0&&(j={},c[L]=j);let X=j[F];X===void 0&&(X=A.clone(),j[F]=X,S.addEventListener("dispose",x)),A=X}return A.visible=S.visible,A.wireframe=S.wireframe,A.side=P===hs?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:u[S.side],A.alphaMap=S.alphaMap,A.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,A.map=S.map,A.clipShadows=S.clipShadows,A.clippingPlanes=S.clippingPlanes,A.clipIntersection=S.clipIntersection,A.displacementMap=S.displacementMap,A.displacementScale=S.displacementScale,A.displacementBias=S.displacementBias,A.wireframeLinewidth=S.wireframeLinewidth,A.linewidth=S.linewidth,C.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(i.properties.get(A).light=C),A}function y(M,S,C,P,A,U){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===hs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let F=e.update(M),j=M.material;if(Array.isArray(j)){let X=F.groups;for(let q=0,z=X.length;q<z;q++){let W=X[q],se=j[W.materialIndex];if(se&&se.visible){let ce=_(M,se,P,U);M.onBeforeShadow(i,M,S,C,F,ce,W),i.renderBufferDirect(C,null,F,ce,M,W),M.onAfterShadow(i,M,S,C,F,ce,W)}}}else if(j.visible){let X=_(M,j,P,U);M.onBeforeShadow(i,M,S,C,F,X,null),i.renderBufferDirect(C,null,F,X,M,null),M.onAfterShadow(i,M,S,C,F,X,null)}}let L=M.children;for(let F=0,j=L.length;F<j;F++)y(L[F],S,C,P,A,U)}function x(M){M.target.removeEventListener("dispose",x);for(let S in c){let C=c[S],P=M.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}this.render=function(M,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===dm&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=No);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ta),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=m!==this.type;F&&S.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(X=>X.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,X=M.length;j<X;j++){let q=M[j],z=q.shadow;if(z===void 0){Ne("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let W=z.getFrameExtents();r.multiply(W),a.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/W.x),r.x=a.x*W.x,z.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/W.y),r.y=a.y*W.y,z.mapSize.y=a.y));let se=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=se,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===hs){if(q.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new kn(r.x,r.y,{format:ra,type:Fi,minFilter:un,magFilter:un,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new or(r.x,r.y,ur),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=gs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=gi,z.map.depthTexture.magFilter=gi}else q.isPointLight?(z.map=new Ho(r.x),z.map.depthTexture=new mo(r.x,Nr)):(z.map=new kn(r.x,r.y),z.map.depthTexture=new or(r.x,r.y,Nr)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=gs,this.type===No?(z.map.depthTexture.compareFunction=se?fd:pd,z.map.depthTexture.minFilter=un,z.map.depthTexture.magFilter=un):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=gi,z.map.depthTexture.magFilter=gi);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget===!0||z.map.width===r.x&&z.map.height===r.y||z.map.setSize(r.x,r.y);let ce=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,C);let ye=4294967294&z.camera.layers.mask?z.camera.layers:C.layers;for(let J=0;J<ce;J++){let le=z.getCamera(J);if(q.isPointLight){let pe=z.camera,ue=z.matrix,xe=q.distance||pe.far;xe!==pe.far&&(pe.far=xe,pe.updateProjectionMatrix()),zo.setFromMatrixPosition(q.matrixWorld),pe.position.copy(zo),Id.copy(pe.position),Id.add($M[J]),pe.up.copy(ZM[J]),pe.lookAt(Id),pe.updateMatrixWorld(),ue.makeTranslation(-zo.x,-zo.y,-zo.z),wg.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),z._frustum.setFromProjectionMatrix(wg,pe.coordinateSystem,pe.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,J),i.clear();else{J===0&&(i.setRenderTarget(z.map),i.clear());let pe=z.getViewport(J);s.set(a.x*pe.x,a.y*pe.y,a.x*pe.z,a.y*pe.w),L.viewport(s)}n=z.getFrustum(J),y(S,C,le,q,ye,this.type)}z.isPointLightShadow!==!0&&this.type===hs&&b(z,C),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,A,U)}}function eS(i,e){let t=new function(){let D=!1,Q=new vt,T=null,E=new vt(0,0,0,0);return{setMask:function(I){T===I||D||(i.colorMask(I,I,I,I),T=I)},setLocked:function(I){D=I},setClear:function(I,G,k,Y,te){te===!0&&(I*=Y,G*=Y,k*=Y),Q.set(I,G,k,Y),E.equals(Q)===!1&&(i.clearColor(I,G,k,Y),E.copy(Q))},reset:function(){D=!1,T=null,E.set(-1,0,0,0)}}},n=new function(){let D=!1,Q=!1,T=null,E=null,I=null;return{setReversed:function(G){if(Q!==G){let k=e.get("EXT_clip_control");G?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT),Q=G;let Y=I;I=null,this.setClear(Y)}},getReversed:function(){return Q},setTest:function(G){G?ue(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(G){T===G||D||(i.depthMask(G),T=G)},setFunc:function(G){if(Q&&(G=Zm[G]),E!==G){switch(G){case pu:i.depthFunc(i.NEVER);break;case fu:i.depthFunc(i.ALWAYS);break;case mu:i.depthFunc(i.LESS);break;case Tc:i.depthFunc(i.LEQUAL);break;case gu:i.depthFunc(i.EQUAL);break;case vu:i.depthFunc(i.GEQUAL);break;case bu:i.depthFunc(i.GREATER);break;case _u:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}E=G}},setLocked:function(G){D=G},setClear:function(G){I!==G&&(I=G,Q&&(G=1-G),i.clearDepth(G))},reset:function(){D=!1,T=null,E=null,I=null,Q=!1}}},r=new function(){let D=!1,Q=null,T=null,E=null,I=null,G=null,k=null,Y=null,te=null;return{setTest:function(O){D||(O?ue(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(O){Q===O||D||(i.stencilMask(O),Q=O)},setFunc:function(O,ne,me){T===O&&E===ne&&I===me||(i.stencilFunc(O,ne,me),T=O,E=ne,I=me)},setOp:function(O,ne,me){G===O&&k===ne&&Y===me||(i.stencilOp(O,ne,me),G=O,k=ne,Y=me)},setLocked:function(O){D=O},setClear:function(O){te!==O&&(i.clearStencil(O),te=O)},reset:function(){D=!1,Q=null,T=null,E=null,I=null,G=null,k=null,Y=null,te=null}}},a={},s=new WeakMap,o={},l={},c={},h=new WeakMap,u=[],f=null,p=!1,d=null,v=null,g=null,m=null,b=null,_=null,y=null,x=new Le(0,0,0),M=0,S=!1,C=null,P=null,A=null,U=null,L=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,X=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(q)[1]),j=X>=1):q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),j=X>=2);let z=null,W={},se=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),ye=new vt().fromArray(se),J=new vt().fromArray(ce);function le(D,Q,T,E){let I=new Uint8Array(4),G=i.createTexture();i.bindTexture(D,G),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let k=0;k<T;k++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,E,0,i.RGBA,i.UNSIGNED_BYTE,I):i.texImage2D(Q+k,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,I);return G}let pe={};function ue(D){o[D]!==!0&&(i.enable(D),o[D]=!0)}function xe(D){o[D]!==!1&&(i.disable(D),o[D]=!1)}pe[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),ue(i.DEPTH_TEST),n.setFunc(Tc),De(!1),ee(hu),ue(i.CULL_FACE),Pe(ta);let fe={[us]:i.FUNC_ADD,[fm]:i.FUNC_SUBTRACT,[mm]:i.FUNC_REVERSE_SUBTRACT};fe[gm]=i.MIN,fe[vm]=i.MAX;let Ae={[bm]:i.ZERO,[_m]:i.ONE,[xm]:i.SRC_COLOR,[Mm]:i.SRC_ALPHA,[Rm]:i.SRC_ALPHA_SATURATE,[wm]:i.DST_COLOR,[Em]:i.DST_ALPHA,[ym]:i.ONE_MINUS_SRC_COLOR,[Sm]:i.ONE_MINUS_SRC_ALPHA,[Am]:i.ONE_MINUS_DST_COLOR,[Tm]:i.ONE_MINUS_DST_ALPHA,[Cm]:i.CONSTANT_COLOR,[Pm]:i.ONE_MINUS_CONSTANT_COLOR,[Lm]:i.CONSTANT_ALPHA,[Im]:i.ONE_MINUS_CONSTANT_ALPHA};function Pe(D,Q,T,E,I,G,k,Y,te,O){if(D!==ta){if(p===!1&&(ue(i.BLEND),p=!0),D===pm)I=I||Q,G=G||T,k=k||E,Q===v&&I===b||(i.blendEquationSeparate(fe[Q],fe[I]),v=Q,b=I),T===g&&E===m&&G===_&&k===y||(i.blendFuncSeparate(Ae[T],Ae[E],Ae[G],Ae[k]),g=T,m=E,_=G,y=k),Y.equals(x)!==!1&&te===M||(i.blendColor(Y.r,Y.g,Y.b,te),x.copy(Y),M=te),d=D,S=!1;else if(D!==d||O!==S){if(v===us&&b===us||(i.blendEquation(i.FUNC_ADD),v=us,b=us),O)switch(D){case Oo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fo:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",D)}else switch(D){case Oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uu:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",D)}g=null,m=null,_=null,y=null,x.set(0,0,0),M=0,d=D,S=O}}else p===!0&&(xe(i.BLEND),p=!1)}function De(D){C!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),C=D)}function ee(D){D!==hm?(ue(i.CULL_FACE),D!==P&&(D===hu?i.cullFace(i.BACK):D===um?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),P=D}function de(D,Q,T){D?(ue(i.POLYGON_OFFSET_FILL),U===Q&&L===T||(U=Q,L=T,n.getReversed()&&(Q=-Q,T=-T),i.polygonOffset(Q,T))):xe(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:ue,disable:xe,bindFramebuffer:function(D,Q){return c[D]!==Q&&(i.bindFramebuffer(D,Q),c[D]=Q,D===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Q),D===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Q),!0)},drawBuffers:function(D,Q){let T=u,E=!1;if(D){T=h.get(Q),T===void 0&&(T=[],h.set(Q,T));let I=D.textures;if(T.length!==I.length||T[0]!==i.COLOR_ATTACHMENT0){for(let G=0,k=I.length;G<k;G++)T[G]=i.COLOR_ATTACHMENT0+G;T.length=I.length,E=!0}}else T[0]!==i.BACK&&(T[0]=i.BACK,E=!0);E&&i.drawBuffers(T)},useProgram:function(D){return f!==D&&(i.useProgram(D),f=D,!0)},setBlending:Pe,setMaterial:function(D,Q){D.side===hn?xe(i.CULL_FACE):ue(i.CULL_FACE);let T=D.side===jt;Q&&(T=!T),De(T),D.blending===Oo&&D.transparent===!1?Pe(ta):Pe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),n.setFunc(D.depthFunc),n.setTest(D.depthTest),n.setMask(D.depthWrite),t.setMask(D.colorWrite);let E=D.stencilWrite;r.setTest(E),E&&(r.setMask(D.stencilWriteMask),r.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),r.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),de(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:De,setCullFace:ee,setLineWidth:function(D){D!==A&&(j&&i.lineWidth(D),A=D)},setPolygonOffset:de,setScissorTest:function(D){D?ue(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)},activeTexture:function(D){D===void 0&&(D=i.TEXTURE0+F-1),z!==D&&(i.activeTexture(D),z=D)},bindTexture:function(D,Q,T){T===void 0&&(T=z===null?i.TEXTURE0+F-1:z);let E=W[T];E===void 0&&(E={type:void 0,texture:void 0},W[T]=E),E.type===D&&E.texture===Q||(z!==T&&(i.activeTexture(T),z=T),i.bindTexture(D,Q||pe[D]),E.type=D,E.texture=Q)},unbindTexture:function(){let D=W[z];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}},pixelStorei:function(D,Q){l[D]!==Q&&(i.pixelStorei(D,Q),l[D]=Q)},getParameter:function(D){return l[D]!==void 0?l[D]:i.getParameter(D)},updateUBOMapping:function(D,Q){let T=s.get(Q);T===void 0&&(T=new WeakMap,s.set(Q,T));let E=T.get(D);E===void 0&&(E=i.getUniformBlockIndex(Q,D.name),i.uniformBlockBinding(Q,E,E),T.set(D,E))},uniformBlockBinding:function(D,Q,T){let E=s.get(Q).get(D);a[E]!==T&&(i.bindBufferBase(i.UNIFORM_BUFFER,E,T),a[E]=T)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(D){Ve("WebGLState:",D)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(D){Ve("WebGLState:",D)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}},scissor:function(D){ye.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ye.copy(D))},viewport:function(D){J.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),J.copy(D))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),o={},l={},z=null,W={},c={},a={},h=new WeakMap,u=[],f=null,p=!1,d=null,v=null,g=null,m=null,b=null,_=null,y=null,x=new Le(0,0,0),M=0,S=!1,C=null,P=null,A=null,U=null,L=null,ye.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function tS(i,e,t,n,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(T=>d.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,E){return g?new OffscreenCanvas(T,E):ka("canvas")}function b(T,E,I){let G=1,k=Q(T);if((k.width>I||k.height>I)&&(G=I/Math.max(k.width,k.height)),G<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(G*k.width),te=Math.floor(G*k.height);f===void 0&&(f=m(Y,te));let O=E?m(Y,te):f;return O.width=Y,O.height=te,O.getContext("2d").drawImage(T,0,0,Y,te),Ne("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+Y+"x"+te+")."),O}return"data"in T&&Ne("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),T}return T}function _(T){return T.generateMipmaps}function y(T){i.generateMipmap(T)}function x(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,E,I,G,k,Y=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let te;G&&(te=e.get("EXT_texture_norm16"),te||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=E;if(E===i.RED&&(I===i.FLOAT&&(O=i.R32F),I===i.HALF_FLOAT&&(O=i.R16F),I===i.UNSIGNED_BYTE&&(O=i.R8),I===i.UNSIGNED_SHORT&&te&&(O=te.R16_EXT),I===i.SHORT&&te&&(O=te.R16_SNORM_EXT)),E===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(O=i.R8UI),I===i.UNSIGNED_SHORT&&(O=i.R16UI),I===i.UNSIGNED_INT&&(O=i.R32UI),I===i.BYTE&&(O=i.R8I),I===i.SHORT&&(O=i.R16I),I===i.INT&&(O=i.R32I)),E===i.RG&&(I===i.FLOAT&&(O=i.RG32F),I===i.HALF_FLOAT&&(O=i.RG16F),I===i.UNSIGNED_BYTE&&(O=i.RG8),I===i.UNSIGNED_SHORT&&te&&(O=te.RG16_EXT),I===i.SHORT&&te&&(O=te.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(O=i.RG8UI),I===i.UNSIGNED_SHORT&&(O=i.RG16UI),I===i.UNSIGNED_INT&&(O=i.RG32UI),I===i.BYTE&&(O=i.RG8I),I===i.SHORT&&(O=i.RG16I),I===i.INT&&(O=i.RG32I)),E===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(O=i.RGB8UI),I===i.UNSIGNED_SHORT&&(O=i.RGB16UI),I===i.UNSIGNED_INT&&(O=i.RGB32UI),I===i.BYTE&&(O=i.RGB8I),I===i.SHORT&&(O=i.RGB16I),I===i.INT&&(O=i.RGB32I)),E===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),I===i.UNSIGNED_INT&&(O=i.RGBA32UI),I===i.BYTE&&(O=i.RGBA8I),I===i.SHORT&&(O=i.RGBA16I),I===i.INT&&(O=i.RGBA32I)),E===i.RGB&&(I===i.UNSIGNED_SHORT&&te&&(O=te.RGB16_EXT),I===i.SHORT&&te&&(O=te.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(O=i.R11F_G11F_B10F)),E===i.RGBA){let ne=Y?dd:nt.getTransfer(k);I===i.FLOAT&&(O=i.RGBA32F),I===i.HALF_FLOAT&&(O=i.RGBA16F),I===i.UNSIGNED_BYTE&&(O=ne===Et?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&te&&(O=te.RGBA16_EXT),I===i.SHORT&&te&&(O=te.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return O!==i.R16F&&O!==i.R32F&&O!==i.RG16F&&O!==i.RG32F&&O!==i.RGBA16F&&O!==i.RGBA32F||e.get("EXT_color_buffer_float"),O}function S(T,E){let I;return T?E===null||E===Nr||E===ia?I=i.DEPTH24_STENCIL8:E===ur?I=i.DEPTH32F_STENCIL8:E===Bo&&(I=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Nr||E===ia?I=i.DEPTH_COMPONENT24:E===ur?I=i.DEPTH_COMPONENT32F:E===Bo&&(I=i.DEPTH_COMPONENT16),I}function C(T,E){return _(T)===!0||T.isFramebufferTexture&&T.minFilter!==gi&&T.minFilter!==un?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function P(T){let E=new WeakRef(T);n.get(T).__ref=E,d.add(E),v.register(T,E,E)}function A(T){let E=n.get(T).__ref;E!==void 0&&(d.delete(E),v.unregister(E))}function U(T){F(T.target)}function L(T){j(T.target)}function F(T){T.removeEventListener("dispose",U),A(T),(function(E){let I=n.get(E);if(I.__webglInit===void 0)return;let G=E.source,k=p.get(G);if(k){let Y=k[I.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&X(E),Object.keys(k).length===0&&p.delete(G)}n.remove(E)})(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function j(T){T.removeEventListener("dispose",L),A(T),(function(E){let I=n.get(E);I.__depthDisposeCallback&&I.__depthDisposeCallback();let G=E.depthTexture;if(G&&G.renderTarget===E&&F(G),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(I.__webglFramebuffer[Y]))for(let te=0;te<I.__webglFramebuffer[Y].length;te++)i.deleteFramebuffer(I.__webglFramebuffer[Y][te]);else i.deleteFramebuffer(I.__webglFramebuffer[Y]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[Y])}else{if(Array.isArray(I.__webglFramebuffer))for(let Y=0;Y<I.__webglFramebuffer.length;Y++)i.deleteFramebuffer(I.__webglFramebuffer[Y]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Y=0;Y<I.__webglColorRenderbuffer.length;Y++)I.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[Y]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let k=E.textures;for(let Y=0,te=k.length;Y<te;Y++){let O=n.get(k[Y]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),s.memory.textures--),n.remove(k[Y])}n.remove(E)})(T)}function X(T){let E=n.get(T);i.deleteTexture(E.__webglTexture);let I=T.source;delete p.get(I)[E.__cacheKey],s.memory.textures--}let q=0;function z(T,E){let I=n.get(T);if(T.isVideoTexture&&(function(G){let k=s.render.frame;h.get(G)!==k&&(h.set(G,k),G.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&I.__version!==T.version){let G=T.image;if(G===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else{if(G.complete!==!1)return void ue(I,T,E);Ne("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+E)}function W(T,E){let I=n.get(T);T.version>0&&I.__version!==T.version?(function(G,k,Y){if(k.image.length!==6)return;let te=le(G,k),O=k.source;t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+Y);let ne=n.get(O);if(O.version!==ne.__version||te===!0){t.activeTexture(i.TEXTURE0+Y);let me=nt.getPrimaries(nt.workingColorSpace),ge=k.colorSpace===aa?null:nt.getPrimaries(k.colorSpace),oe=k.colorSpace===aa||me===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,k.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,k.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let We=k.isCompressedTexture||k.image[0].isCompressedTexture,Se=k.image[0]&&k.image[0].isDataTexture,Ee=[];for(let Te=0;Te<6;Te++)Ee[Te]=We||Se?Se?k.image[Te].image:k.image[Te]:b(k.image[Te],!0,r.maxCubemapSize),Ee[Te]=D(k,Ee[Te]);let ut=Ee[0],et=a.convert(k.format,k.colorSpace),be=a.convert(k.type),Be=M(k.internalFormat,et,be,k.normalized,k.colorSpace),Xe=k.isVideoTexture!==!0,wt=ne.__version===void 0||te===!0,gt=O.dataReady,tt,$e=C(k,ut);if(J(i.TEXTURE_CUBE_MAP,k),k.isDepthTexture){if(Be=S(k.format===Or,k.type),wt)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Be,ut.width,ut.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Be,ut.width,ut.height,0,et,be,null)}else if(We){Xe&&wt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Be,ut.width,ut.height);for(let Te=0;Te<6;Te++){tt=Ee[Te].mipmaps;for(let Ze=0;Ze<tt.length;Ze++){let Ye=tt[Ze];k.format!==dr?et!==null?Xe?gt&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,0,0,Ye.width,Ye.height,et,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,Be,Ye.width,Ye.height,0,Ye.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,0,0,Ye.width,Ye.height,et,be,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,Be,Ye.width,Ye.height,0,et,be,Ye.data)}}}else{if(tt=k.mipmaps,Xe&&wt){tt.length>0&&$e++;let Te=Q(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Be,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Se){Xe?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,Ee[Te].width,Ee[Te].height,et,be,Ee[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Be,Ee[Te].width,Ee[Te].height,0,et,be,Ee[Te].data);for(let Ze=0;Ze<tt.length;Ze++){let Ye=tt[Ze].image[Te].image;Xe?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,0,0,Ye.width,Ye.height,et,be,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,Be,Ye.width,Ye.height,0,et,be,Ye.data)}}else{Xe?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,et,be,Ee[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Be,et,be,Ee[Te]);for(let Ze=0;Ze<tt.length;Ze++){let Ye=tt[Ze];Xe?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,0,0,et,be,Ye.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,Be,et,be,Ye.image[Te])}}}_(k)&&k.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ne.__version=O.version,k.onUpdate&&k.onUpdate(k)}G.__version=k.version})(I,T,E):t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+E)}let se={[ps]:i.REPEAT,[fs]:i.CLAMP_TO_EDGE,[Rc]:i.MIRRORED_REPEAT},ce={[gi]:i.NEAREST,[Cc]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[ms]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},ye={[jm]:i.NEVER,[md]:i.ALWAYS,[Wm]:i.LESS,[pd]:i.LEQUAL,[qm]:i.EQUAL,[fd]:i.GEQUAL,[Xm]:i.GREATER,[Ym]:i.NOTEQUAL};function J(T,E){if(E.type!==ur||e.has("OES_texture_float_linear")!==!1||E.magFilter!==un&&E.magFilter!==ms&&E.magFilter!==na&&E.magFilter!==vi&&E.minFilter!==un&&E.minFilter!==ms&&E.minFilter!==na&&E.minFilter!==vi||Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,se[E.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,se[E.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,se[E.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ce[E.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ce[E.minFilter]),E.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ye[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===gi||E.minFilter!==na&&E.minFilter!==vi||E.type===ur&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function le(T,E){let I=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",U),P(E));let G=E.source,k=p.get(G);k===void 0&&(k={},p.set(G,k));let Y=(function(te){let O=[];return O.push(te.wrapS),O.push(te.wrapT),O.push(te.wrapR||0),O.push(te.magFilter),O.push(te.minFilter),O.push(te.anisotropy),O.push(te.internalFormat),O.push(te.format),O.push(te.type),O.push(te.generateMipmaps),O.push(te.mipmapsAutoUpdate),O.push(te.premultiplyAlpha),O.push(te.flipY),O.push(te.unpackAlignment),O.push(te.colorSpace),O.join()})(E);if(Y!==T.__cacheKey){k[Y]===void 0&&(k[Y]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,I=!0),k[Y].usedTimes++;let te=k[T.__cacheKey];te!==void 0&&(k[T.__cacheKey].usedTimes--,te.usedTimes===0&&X(E)),T.__cacheKey=Y,T.__webglTexture=k[Y].texture}return I}function pe(T,E,I){return Math.floor(Math.floor(T/I)/E)}function ue(T,E,I){let G=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(G=i.TEXTURE_3D);let k=le(T,E),Y=E.source;t.bindTexture(G,T.__webglTexture,i.TEXTURE0+I);let te=n.get(Y);if(Y.version!==te.__version||k===!0){if(t.activeTexture(i.TEXTURE0+I),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let be=nt.getPrimaries(nt.workingColorSpace),Be=E.colorSpace===aa?null:nt.getPrimaries(E.colorSpace),Xe=E.colorSpace===aa||be===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let O=b(E.image,!1,r.maxTextureSize);O=D(E,O);let ne=a.convert(E.format,E.colorSpace),me=a.convert(E.type),ge,oe=M(E.internalFormat,ne,me,E.normalized,E.colorSpace,E.isVideoTexture);J(G,E);let We=E.mipmaps,Se=E.isVideoTexture!==!0,Ee=te.__version===void 0||k===!0,ut=Y.dataReady,et=C(E,O);if(E.isDepthTexture)oe=S(E.format===Or,E.type),Ee&&(Se?t.texStorage2D(i.TEXTURE_2D,1,oe,O.width,O.height):t.texImage2D(i.TEXTURE_2D,0,oe,O.width,O.height,0,ne,me,null));else if(E.isDataTexture)if(We.length>0){Se&&Ee&&t.texStorage2D(i.TEXTURE_2D,et,oe,We[0].width,We[0].height);for(let be=0,Be=We.length;be<Be;be++)ge=We[be],Se?ut&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ge.width,ge.height,ne,me,ge.data):t.texImage2D(i.TEXTURE_2D,be,oe,ge.width,ge.height,0,ne,me,ge.data);E.generateMipmaps=!1}else Se?(Ee&&t.texStorage2D(i.TEXTURE_2D,et,oe,O.width,O.height),ut&&(function(be,Be,Xe,wt){let gt=be.updateRanges;if(gt.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be.width,Be.height,Xe,wt,Be.data);else{gt.sort((Ye,Vt)=>Ye.start-Vt.start);let tt=0;for(let Ye=1;Ye<gt.length;Ye++){let Vt=gt[tt],zt=gt[Ye],H=Vt.start+Vt.count,K=pe(zt.start,Be.width,4),he=pe(Vt.start,Be.width,4);zt.start<=H+1&&K===he&&pe(zt.start+zt.count-1,Be.width,4)===K?Vt.count=Math.max(Vt.count,zt.start+zt.count-Vt.start):(++tt,gt[tt]=zt)}gt.length=tt+1;let $e=t.getParameter(i.UNPACK_ROW_LENGTH),Te=t.getParameter(i.UNPACK_SKIP_PIXELS),Ze=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,Be.width);for(let Ye=0,Vt=gt.length;Ye<Vt;Ye++){let zt=gt[Ye],H=Math.floor(zt.start/4),K=Math.ceil(zt.count/4),he=H%Be.width,N=Math.floor(H/Be.width),Oe=K;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,he,N,Oe,1,Xe,wt,Be.data)}be.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$e),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze)}})(E,O,ne,me)):t.texImage2D(i.TEXTURE_2D,0,oe,O.width,O.height,0,ne,me,O.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,oe,We[0].width,We[0].height,O.depth);for(let be=0,Be=We.length;be<Be;be++)if(ge=We[be],E.format!==dr)if(ne!==null)if(Se){if(ut)if(E.layerUpdates.size>0){let Xe=Td(ge.width,ge.height,E.format,E.type);for(let wt of E.layerUpdates){let gt=ge.data.subarray(wt*Xe/ge.data.BYTES_PER_ELEMENT,(wt+1)*Xe/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,wt,ge.width,ge.height,1,ne,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ge.width,ge.height,O.depth,ne,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,oe,ge.width,ge.height,O.depth,0,ge.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?ut&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ge.width,ge.height,O.depth,ne,me,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,oe,ge.width,ge.height,O.depth,0,ne,me,ge.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Se&&Ee&&t.texStorage2D(i.TEXTURE_2D,et,oe,We[0].width,We[0].height);for(let be=0,Be=We.length;be<Be;be++)ge=We[be],E.format!==dr?ne!==null?Se?ut&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,ge.width,ge.height,ne,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,be,oe,ge.width,ge.height,0,ge.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?ut&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ge.width,ge.height,ne,me,ge.data):t.texImage2D(i.TEXTURE_2D,be,oe,ge.width,ge.height,0,ne,me,ge.data)}else if(E.isDataArrayTexture)if(Se){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,oe,O.width,O.height,O.depth),ut)if(E.layerUpdates.size>0){let be=Td(O.width,O.height,E.format,E.type);for(let Be of E.layerUpdates){let Xe=O.data.subarray(Be*be/O.data.BYTES_PER_ELEMENT,(Be+1)*be/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,O.width,O.height,1,ne,me,Xe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ne,me,O.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,O.width,O.height,O.depth,0,ne,me,O.data);else if(E.isData3DTexture)Se?(Ee&&t.texStorage3D(i.TEXTURE_3D,et,oe,O.width,O.height,O.depth),ut&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ne,me,O.data)):t.texImage3D(i.TEXTURE_3D,0,oe,O.width,O.height,O.depth,0,ne,me,O.data);else if(E.isFramebufferTexture){if(Ee)if(Se)t.texStorage2D(i.TEXTURE_2D,et,oe,O.width,O.height);else{let be=O.width,Be=O.height;for(let Xe=0;Xe<et;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,oe,be,Be,0,ne,me,null),be>>=1,Be>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let be=i.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),O.parentNode!==be)return be.appendChild(O),u.add(E),be.onpaint=Be=>{let Xe=Be.changedElements;for(let wt of u)Xe.includes(wt.image)&&(wt.needsUpdate=!0)},void be.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,O);else{let Xe=i.RGBA,wt=i.RGBA,gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,wt,gt,O)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(We.length>0){if(Se&&Ee){let be=Q(We[0]);t.texStorage2D(i.TEXTURE_2D,et,oe,be.width,be.height)}for(let be=0,Be=We.length;be<Be;be++)ge=We[be],Se?ut&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ne,me,ge):t.texImage2D(i.TEXTURE_2D,be,oe,ne,me,ge);E.generateMipmaps=!1}else if(Se){if(Ee){let be=Q(O);t.texStorage2D(i.TEXTURE_2D,et,oe,be.width,be.height)}ut&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne,me,O)}else t.texImage2D(i.TEXTURE_2D,0,oe,ne,me,O);_(E)&&E.mipmapsAutoUpdate===!0&&y(G),te.__version=Y.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function xe(T,E,I,G,k,Y){let te=a.convert(I.format,I.colorSpace),O=a.convert(I.type),ne=M(I.internalFormat,te,O,I.normalized,I.colorSpace),me=n.get(E),ge=n.get(I);if(ge.__renderTarget=E,!me.__hasExternalTextures){let oe=Math.max(1,E.width>>Y),We=Math.max(1,E.height>>Y);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,Y,ne,oe,We,E.depth,0,te,O,null):t.texImage2D(k,Y,ne,oe,We,0,te,O,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,k,ge.__webglTexture,0,ee(E)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,k,ge.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(T,E,I){if(i.bindRenderbuffer(i.RENDERBUFFER,T),E.depthBuffer){let G=E.depthTexture,k=G&&G.isDepthTexture?G.type:null,Y=S(E.stencilBuffer,k),te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(E),Y,E.width,E.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(E),Y,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Y,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,T)}else{let G=E.textures;for(let k=0;k<G.length;k++){let Y=G[k],te=a.convert(Y.format,Y.colorSpace),O=a.convert(Y.type),ne=M(Y.internalFormat,te,O,Y.normalized,Y.colorSpace);de(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(E),ne,E.width,E.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(E),ne,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ne,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(T,E,I){let G=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=n.get(E.depthTexture);k.__renderTarget=E;let Y=G?E.depthTexture.image[0]:E.depthTexture.image;k.__webglTexture&&Y.width===E.width&&Y.height===E.height||(Y.width=E.width,Y.height=E.height,E.depthTexture.needsUpdate=!0),G?W(E.depthTexture,0):z(E.depthTexture,0);let te=k.__webglTexture,O=ee(E),ne=G?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,me=E.depthTexture.format===Or?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===gs)de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ne,te,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,me,ne,te,0);else{if(E.depthTexture.format!==Or)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ne,te,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,me,ne,te,0)}}function Pe(T){let E=n.get(T),I=T.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==T.depthTexture){let G=T.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),G){let k=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,G.removeEventListener("dispose",k)};G.addEventListener("dispose",k),E.__depthDisposeCallback=k}E.__boundDepthTexture=G}if(T.depthTexture&&!E.__autoAllocateDepthBuffer)if(I)for(let G=0;G<6;G++)Ae(E.__webglFramebuffer[G],T,G);else T.texture.mipmaps.length>0?Ae(E.__webglFramebuffer[0],T,0):Ae(E.__webglFramebuffer,T,0);else if(I){E.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[G]),E.__webglDepthbuffer[G]===void 0)E.__webglDepthbuffer[G]=i.createRenderbuffer(),fe(E.__webglDepthbuffer[G],T,!1);else{let k=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,Y)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),fe(E.__webglDepthbuffer,T,!1);else{let G=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,k)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let De=[];function ee(T){return Math.min(r.maxSamples,T.samples)}function de(T){let E=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function D(T,E){let I=T.colorSpace,G=T.format,k=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||I!==Cn&&I!==aa&&(nt.getTransfer(I)===Et?G===dr&&k===bi||Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",I)),E}function Q(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=q;return T>=r.maxTextures&&Ne("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,T},this.resetTextureUnits=function(){q=0},this.getTextureUnits=function(){return q},this.setTextureUnits=function(T){q=T},this.setTexture2D=z,this.setTexture2DArray=function(T,E){let I=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version?ue(I,T,E):(T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+E))},this.setTexture3D=function(T,E){let I=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version?ue(I,T,E):t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=W,this.rebindTextures=function(T,E,I){let G=n.get(T);E!==void 0&&xe(G.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Pe(T)},this.setupRenderTarget=function(T){let E=T.texture,I=n.get(T),G=n.get(E);T.addEventListener("dispose",L),P(T);let k=T.textures,Y=T.isWebGLCubeRenderTarget===!0,te=k.length>1;if(te||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=E.version,s.memory.textures++),Y){I.__webglFramebuffer=[];for(let O=0;O<6;O++)if(E.mipmaps.length>0){I.__webglFramebuffer[O]=[];for(let ne=0;ne<E.mipmaps.length;ne++)I.__webglFramebuffer[O][ne]=i.createFramebuffer()}else I.__webglFramebuffer[O]=i.createFramebuffer()}else{if(E.mipmaps.length>0){I.__webglFramebuffer=[];for(let O=0;O<E.mipmaps.length;O++)I.__webglFramebuffer[O]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(te)for(let O=0,ne=k.length;O<ne;O++){let me=n.get(k[O]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),s.memory.textures++)}if(T.samples>0&&de(T)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let O=0;O<k.length;O++){let ne=k[O];I.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[O]);let me=a.convert(ne.format,ne.colorSpace),ge=a.convert(ne.type),oe=M(ne.internalFormat,me,ge,ne.normalized,ne.colorSpace,T.isXRRenderTarget===!0),We=ee(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,oe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,I.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(I.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),J(i.TEXTURE_CUBE_MAP,E);for(let O=0;O<6;O++)if(E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)xe(I.__webglFramebuffer[O][ne],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ne);else xe(I.__webglFramebuffer[O],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);_(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(te){for(let O=0,ne=k.length;O<ne;O++){let me=k[O],ge=n.get(me),oe=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(oe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,ge.__webglTexture),J(oe,me),xe(I.__webglFramebuffer,T,me,i.COLOR_ATTACHMENT0+O,oe,0),_(me)&&y(oe)}t.unbindTexture()}else{let O=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(O=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,G.__webglTexture),J(O,E),E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)xe(I.__webglFramebuffer[ne],T,E,i.COLOR_ATTACHMENT0,O,ne);else xe(I.__webglFramebuffer,T,E,i.COLOR_ATTACHMENT0,O,0);_(E)?y(O):E.mipmaps.length>0&&i.texParameteri(O,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Pe(T)},this.updateRenderTargetMipmap=function(T){let E=T.textures;for(let I=0,G=E.length;I<G;I++){let k=E[I];if(_(k)&&k.mipmapsAutoUpdate===!0){let Y=x(T),te=n.get(k).__webglTexture;t.bindTexture(Y,te),y(Y),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(de(T)===!1){let E=T.textures,I=T.width,G=T.height,k=i.COLOR_BUFFER_BIT,Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(T),O=E.length>1;if(O)for(let ne=0;ne<E.length;ne++)t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let ne=0;ne<E.length;ne++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[ne]);let me=n.get(E[ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,I,G,0,0,I,G,k,i.NEAREST),l===!0&&(De.length=0,De.push(i.COLOR_ATTACHMENT0+ne),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&De.push(Y),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let ne=0;ne<E.length;ne++){t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,te.__webglColorRenderbuffer[ne]);let me=n.get(E[ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let E=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=de,this.dispose=function(){for(let T of d){let E=T.deref();E!==void 0&&(E.isRenderTarget===!0?j(E):F(E))}d.clear(),u.clear()}}function nS(i,e){return{convert:function(t,n=aa){let r,a=nt.getTransfer(n);if(t===bi)return i.UNSIGNED_BYTE;if(t===Ru)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Cu)return i.UNSIGNED_SHORT_5_5_5_1;if(t===Bm)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===km)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Fm)return i.BYTE;if(t===Um)return i.SHORT;if(t===Bo)return i.UNSIGNED_SHORT;if(t===Au)return i.INT;if(t===Nr)return i.UNSIGNED_INT;if(t===ur)return i.FLOAT;if(t===Fi)return i.HALF_FLOAT;if(t===zm)return i.ALPHA;if(t===Gm)return i.RGB;if(t===dr)return i.RGBA;if(t===gs)return i.DEPTH_COMPONENT;if(t===Or)return i.DEPTH_STENCIL;if(t===Hm)return i.RED;if(t===Pu)return i.RED_INTEGER;if(t===ra)return i.RG;if(t===Lu)return i.RG_INTEGER;if(t===Iu)return i.RGBA_INTEGER;if(t===Pc||t===Lc||t===Ic||t===Dc)if(a===Et){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Pc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Pc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Dc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Du||t===Nu||t===Ou||t===Fu){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Du)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Nu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Ou)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Fu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Uu||t===Bu||t===ku||t===zu||t===Gu||t===Nc||t===Hu){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Uu||t===Bu)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===ku)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===zu)return r.COMPRESSED_R11_EAC;if(t===Gu)return r.COMPRESSED_SIGNED_R11_EAC;if(t===Nc)return r.COMPRESSED_RG11_EAC;if(t===Hu)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===Vu||t===ju||t===Wu||t===qu||t===Xu||t===Yu||t===Ku||t===Ju||t===$u||t===Zu||t===Qu||t===ed||t===td||t===nd){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Vu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===ju)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Wu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===qu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Xu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Yu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ku)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Ju)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===$u)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Zu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Qu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ed)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===td)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===nd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===id||t===rd||t===ad){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===id)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===rd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===ad)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===sd||t===od||t===Oc||t===ld){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===sd)return r.COMPRESSED_RED_RGTC1_EXT;if(t===od)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===ld)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ia?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var iS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rS=`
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

}`,kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new go(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:iS,fragmentShader:rS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zd=class extends mi{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",g=new kd,m={},b=t.getContextAttributes(),_=null,y=null,x=[],M=[],S=new re,C=null,P=null,A=new Ft;A.viewport=new vt;let U=new Ft;U.viewport=new vt;let L=[A,U],F=new Sc,j=null,X=null;function q(J){let le=M.indexOf(J.inputSource);if(le===-1)return;let pe=x[le];pe!==void 0&&(pe.update(J.inputSource,J.frame,c||s),pe.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",W);for(let J=0;J<x.length;J++){let le=M[J];le!==null&&(M[J]=null,x[J].disconnect(le))}j=null,X=null,g.reset();for(let J in m)delete m[J];if(e.setRenderTarget(_),p=null,f=null,u=null,r=null,y=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}function W(J){for(let le=0;le<J.removed.length;le++){let pe=J.removed[le],ue=M.indexOf(pe);ue>=0&&(M[ue]=null,x[ue].disconnect(pe))}for(let le=0;le<J.added.length;le++){let pe=J.added[le],ue=M.indexOf(pe);if(ue===-1){for(let fe=0;fe<x.length;fe++){if(fe>=M.length){M.push(pe),ue=fe;break}if(M[fe]===null){M[fe]=pe,ue=fe;break}}if(ue===-1)break}let xe=x[ue];xe&&xe.connect(pe)}}function se(J,le){le===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(le.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let le=x[J];return le===void 0&&(le=new Va,x[J]=le),le.getTargetRaySpace()},this.getControllerGrip=function(J){let le=x[J];return le===void 0&&(le=new Va,x[J]=le),le.getGripSpace()},this.getHand=function(J){let le=x[J];return le===void 0&&(le=new Va,x[J]=le),le.getHandSpace()},this.setFramebufferScaleFactor=function(J){a=J,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",z),r.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,pe=null,ue=null;b.depth&&(ue=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=b.stencil?Or:gs,pe=b.stencil?ia:Nr);let xe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(xe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new kn(f.textureWidth,f.textureHeight,{format:dr,type:bi,depthTexture:new or(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new kn(p.framebufferWidth,p.framebufferHeight,{format:dr,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),ye.setContext(r),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(J){if(r===null)return;let le=J.near,pe=J.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),F.near=U.near=A.near=le,F.far=U.far=A.far=pe,j===F.near&&X===F.far||(r.updateRenderState({depthNear:F.near,depthFar:F.far}),j=F.near,X=F.far),F.layers.mask=6|J.layers.mask,A.layers.mask=-5&F.layers.mask,U.layers.mask=-3&F.layers.mask;let ue=J.parent,xe=F.cameras;se(F,ue);for(let fe=0;fe<xe.length;fe++)se(xe[fe],ue);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),(function(fe,Ae,Pe){Pe===null?fe.matrix.copy(Ae.matrixWorld):(fe.matrix.copy(Pe.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(Ae.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(Ae.projectionMatrix),fe.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=2*Kr*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)})(J,F,ue)},this.getCamera=function(){return F},this.getFoveation=function(){if(f!==null||p!==null)return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(J){return m[J]};let ce=null,ye=new Ag;ye.setAnimationLoop(function(J,le){if(h=le.getViewerPose(c||s),d=le,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ue=!1;pe.length!==F.cameras.length&&(F.cameras.length=0,ue=!0);for(let fe=0;fe<pe.length;fe++){let Ae=pe[fe],Pe=null;if(p!==null)Pe=p.getViewport(Ae);else{let ee=u.getViewSubImage(f,Ae);Pe=ee.viewport,fe===0&&(e.setRenderTargetTextures(y,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(y))}let De=L[fe];De===void 0&&(De=new Ft,De.layers.enable(fe),De.viewport=new vt,L[fe]=De),De.matrix.fromArray(Ae.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Ae.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),fe===0&&(F.matrix.copy(De.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ue===!0&&F.cameras.push(De)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let fe=u.getDepthInformation(pe[0]);fe&&fe.isValid&&fe.texture&&g.init(fe,r.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let fe=0;fe<pe.length;fe++){let Ae=pe[fe].camera;if(Ae){let Pe=m[Ae];Pe||(Pe=new go,m[Ae]=Pe);let De=u.getCameraImage(Ae);Pe.sourceTexture=De}}}}for(let pe=0;pe<x.length;pe++){let ue=M[pe],xe=x[pe];ue!==null&&xe!==void 0&&xe.update(ue,le,c||s)}ce&&ce(J,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),d=null}),this.setAnimationLoop=function(J){ce=J},this.dispose=function(){}}},aS=new Fe,Og=new Ge;function sS(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===jt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===jt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,r.envMapRotation.value.setFromMatrix4(aS.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(Og),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Sd(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?n(r,a):a.isMeshLambertMaterial?(n(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(n(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(n(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===jt&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(n(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,f){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*f,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function oS(i,e,t,n){let r={},a={};function s(u,f,p,d){if((function(v,g,m,b){let _=v.value,y=g+"_"+m;if(Array.isArray(_)){b[y]===void 0&&(b[y]=[]);let x=b[y],M=!1;for(let S=0;S<_.length;S++)l(_[S],x,S)===!0&&(M=!0);return M}return l(_,b,y)})(u,f,p,d)===!0){let v=u.__offset,g=u.value;if(Array.isArray(g)){let m=0;for(let b=0;b<g.length;b++){let _=g[b],y=c(_,!0);o(_,u.__data,m),m+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else o(g,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,u.__data)}}function o(u,f,p){typeof u=="number"||typeof u=="boolean"?f[p]=u:u.isMatrix3?(f[p]=u.elements[0],f[p+1]=u.elements[1],f[p+2]=u.elements[2],f[p+3]=0,f[p+4]=u.elements[3],f[p+5]=u.elements[4],f[p+6]=u.elements[5],f[p+7]=0,f[p+8]=u.elements[6],f[p+9]=u.elements[7],f[p+10]=u.elements[8],f[p+11]=0):ArrayBuffer.isView(u)?f.set(u.subarray(0,f.length-p),p):u.toArray(f,p)}function l(u,f,p){if(f[p]===void 0)return typeof u=="number"||typeof u=="boolean"?f[p]=u:ArrayBuffer.isView(u)?f[p]=u.slice():f[p]=u.clone(),!0;{let d=f[p];if(typeof u=="number"||typeof u=="boolean"){if(d!==u)return f[p]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(d.equals(u)===!1)return d.copy(u),!0}}return!1}function c(u,f){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=16,p.storage=48):u.isMatrix4?(p.boundary=16,p.storage=64):u.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(p.boundary=16,p.storage=u.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",u),f===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function h(u){let f=u.target;f.removeEventListener("dispose",h),i.deleteBuffer(r[f.id]),delete r[f.id],delete a[f.id]}return{bind:function(u,f){let p=f.program;n.uniformBlockBinding(u,p,r[u.id])},update:function(u,f){let p=r[u.id];p===void 0&&((function(g){let m=g.uniforms,b=0,_=16;for(let x=0,M=m.length;x<M;x++){let S=Array.isArray(m[x])?m[x]:[m[x]];for(let C=0,P=S.length;C<P;C++){let A=S[C],U=Array.isArray(A.value)?A.value:[A.value],L=Array.isArray(m[x])||Array.isArray(A.value),F=b;for(let X=0,q=U.length;X<q;X++){let z=c(U[X],L),W=b%_,se=W%z.boundary,ce=W+se;b+=se,ce!==0&&_-ce<z.storage&&(b+=_-ce),X===0&&(F=b),b+=z.storage}let j=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new j((b-F)/Float32Array.BYTES_PER_ELEMENT),A.__offset=F}}let y=b%_;y>0&&(b+=_-y),g.__size=b,g.__cache={}})(u),p=(function(g){let m=i.createBuffer(),b=g.__size,_=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,b,_),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(u),r[u.id]=p,u.addEventListener("dispose",h));let d=f.program;n.updateUBOMapping(u,d);let v=e.render.frame;a[u.id]!==v&&((function(g){let m=r[g.id],b=g.uniforms,_=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let y=0,x=b.length;y<x;y++){let M=b[y];if(Array.isArray(M))for(let S=0,C=M.length;S<C;S++)s(M[S],y,S,_);else s(M,y,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);r={},a={}}}}Og.set(-1,0,0,0,1,0,0,0,1);var lS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function cS(){return Ui===null&&(Ui=new Xa(lS,16,16,ra,Fi),Ui.name="DFG_LUT",Ui.minFilter=un,Ui.magFilter=un,Ui.wrapS=fs,Ui.wrapT=fs,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Gc=class{constructor(e={}){let{canvas:t=Km(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=bi}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=s;let v=p,g=new Set([Iu,Lu,Pu]),m=new Set([bi,Nr,Bo,ia,Ru,Cu]),b=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},x=null,M=null,S=[],C=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,L=null,F=null,j=null,X=null;this._outputColorSpace=$n;let q=0,z=0,W=null,se=-1,ce=null,ye=new vt,J=new vt,le=null,pe=new Le(0),ue=0,xe=t.width,fe=t.height,Ae=1,Pe=null,De=null,ee=new vt(0,0,xe,fe),de=new vt(0,0,xe,fe),D=!1,Q=new sr,T=new ho,E=!1,I=!1,G=new Fe,k=new w,Y=new vt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function ne(){return W===null?Ae:1}let me,ge,oe,We,Se,Ee,ut,et,be,Be,Xe,wt,gt,tt,$e,Te,Ze,Ye,Vt,zt,H,K,he,N=n;function Oe(R,V){return t.getContext(R,V)}try{let R={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",Mt,!1),t.addEventListener("webglcontextcreationerror",Ct,!1),N===null){let V="webgl2";if(N=Oe(V,R),N===null)throw Oe(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(R){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",Ct,!1),Ve("WebGLRenderer: "+R.message),R}function He(){me=new y1(N),me.init(),H=new nS(N,me),ge=new p1(N,me,e,H),oe=new eS(N,me),ge.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),F=N.createFramebuffer(),j=N.createFramebuffer(),X=N.createFramebuffer(),We=new E1(N),Se=new zM,Ee=new tS(N,me,oe,Se,ge,H,We),ut=new x1(A),et=new C_(N),K=new u1(N,et),be=new M1(N,et,We,K),Be=new w1(N,be,et,K,We),Ye=new T1(N,ge,Ee),$e=new f1(Se),Xe=new kM(A,ut,me,ge,K,$e),wt=new sS(A,Se),gt=new HM,tt=new YM(me),Ze=new h1(A,ut,oe,Be,d,l),Te=new QM(A,Be,ge),he=new oS(N,We,ge,oe),Vt=new d1(N,me,We),zt=new S1(N,me,We),We.programs=Xe.programs,A.capabilities=ge,A.extensions=me,A.properties=Se,A.renderLists=gt,A.shadowMap=Te,A.state=oe,A.info=We}v!==bi&&(P=new R1(v,t.width,t.height,o,r,a));let rt=new zd(A,N);function mt(R){R.preventDefault(),no("WebGLRenderer: Context Lost."),U=!0}function Mt(){no("WebGLRenderer: Context Restored."),U=!1;let R=We.autoReset,V=Te.enabled,$=Te.autoUpdate,ie=Te.needsUpdate,Z=Te.type;He(),We.autoReset=R,Te.enabled=V,Te.autoUpdate=$,Te.needsUpdate=ie,Te.type=Z}function Ct(R){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function nn(R){let V=R.target;V.removeEventListener("dispose",nn),(function($){(function(ie){let Z=Se.get(ie).programs;Z!==void 0&&(Z.forEach(function(ve){Xe.releaseProgram(ve)}),ie.isShaderMaterial&&Xe.releaseShaderCache(ie))})($),Se.remove($)})(V)}function mn(R,V,$,ie){L!==null&&R.isNodeMaterial&&L.setObject(ie,R),E===!0&&$e.setState(R,$,!1),R.transparent===!0&&R.side===hn&&R.forceSinglePass===!1?(R.side=jt,R.needsUpdate=!0,wn(R,V,ie),R.side=Ni,R.needsUpdate=!0,wn(R,V,ie),R.side=hn):wn(R,V,ie)}this.xr=rt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(R){R!==void 0&&(Ae=R,this.setSize(xe,fe,!1))},this.getSize=function(R){return R.set(xe,fe)},this.setSize=function(R,V,$=!0){rt.isPresenting?Ne("WebGLRenderer: Can't change size while VR device is presenting."):(xe=R,fe=V,t.width=Math.floor(R*Ae),t.height=Math.floor(V*Ae),$===!0&&(t.style.width=R+"px",t.style.height=V+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,V))},this.getDrawingBufferSize=function(R){return R.set(xe*Ae,fe*Ae).floor()},this.setDrawingBufferSize=function(R,V,$){xe=R,fe=V,Ae=$,t.width=Math.floor(R*$),t.height=Math.floor(V*$),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(v!==bi){if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])}else Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(R){return R.copy(ye)},this.getViewport=function(R){return R.copy(ee)},this.setViewport=function(R,V,$,ie){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,V,$,ie),oe.viewport(ye.copy(ee).multiplyScalar(ne()).round())},this.getScissor=function(R){return R.copy(de)},this.setScissor=function(R,V,$,ie){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,V,$,ie),oe.scissor(J.copy(de).multiplyScalar(ne()).round())},this.getScissorTest=function(){return D},this.setScissorTest=function(R){oe.setScissorTest(D=R)},this.setOpaqueSort=function(R){Pe=R},this.setTransparentSort=function(R){De=R},this.getClearColor=function(R){return R.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,$=!0){let ie=0;if(R){let Z=!1;if(W!==null){let ve=W.texture.format;Z=g.has(ve)}if(Z){let ve=W.texture.type,we=m.has(ve),Re=Ze.getClearColor(),Ce=Ze.getClearAlpha(),ke=Re.r,ot=Re.g,dt=Re.b;we?(b[0]=ke,b[1]=ot,b[2]=dt,b[3]=Ce,N.clearBufferuiv(N.COLOR,0,b)):(_[0]=ke,_[1]=ot,_[2]=dt,_[3]=Ce,N.clearBufferiv(N.COLOR,0,_))}else ie|=N.COLOR_BUFFER_BIT}V&&(ie|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(ie|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&N.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",Ct,!1),Ze.dispose(),gt.dispose(),tt.dispose(),Ee.dispose(),Se.dispose(),ut.dispose(),Be.dispose(),be.dispose(),K.dispose(),he.dispose(),Xe.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",qi),rt.removeEventListener("sessionend",jn),Tn.stop()},this.renderBufferDirect=function(R,V,$,ie,Z,ve){V===null&&(V=te);let we=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Re=(function(st,At,rn,je,qe){At.isScene!==!0&&(At=te),Ee.resetTextureUnits();let ci=At.fog,bh=je.isMeshStandardMaterial||je.isMeshLambertMaterial||je.isMeshPhongMaterial?At.environment:null,Bs=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:nt.workingColorSpace,ks=je.isMeshStandardMaterial||je.isMeshLambertMaterial&&!je.envMap||je.isMeshPhongMaterial&&!je.envMap,wi=ut.get(je.envMap||bh,ks),Sa=je.vertexColors===!0&&!!rn.attributes.color&&rn.attributes.color.itemSize===4,Xi=!!rn.attributes.tangent&&(!!je.normalMap||je.anisotropy>0),_h=!!rn.morphAttributes.position,Ea=!!rn.morphAttributes.normal,Xv=!!rn.morphAttributes.color,xh=Oi;je.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(xh=A.toneMapping));let uf=rn.morphAttributes.position||rn.morphAttributes.normal||rn.morphAttributes.color,Yv=uf!==void 0?uf.length:0,Je=Se.get(je),Yi=M.state.lights;if(E===!0&&(I===!0||st!==ce)){let Tt=st===ce&&je.id===se;$e.setState(je,st,Tt)}let hi=!1,yh=!1;je.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Yi.state.version||qe.isBatchedMesh&&Je.batching===!1?hi=!0:qe.isBatchedMesh||Je.batching!==!0?qe.isBatchedMesh&&Je.batchingColor===!0&&qe._colorsTexture===null||qe.isBatchedMesh&&Je.batchingColor===!1&&qe._colorsTexture!==null||qe.isInstancedMesh&&Je.instancing===!1?hi=!0:qe.isInstancedMesh||Je.instancing!==!0?qe.isSkinnedMesh&&Je.skinning===!1?hi=!0:qe.isSkinnedMesh||Je.skinning!==!0?qe.isInstancedMesh&&Je.instancingColor===!0&&qe.instanceColor===null||qe.isInstancedMesh&&Je.instancingColor===!1&&qe.instanceColor!==null||qe.isInstancedMesh&&Je.instancingMorph===!0&&qe.morphTexture===null||qe.isInstancedMesh&&Je.instancingMorph===!1&&qe.morphTexture!==null||Je.envMap!==wi||je.fog===!0&&Je.fog!==ci?hi=!0:Je.numClippingPlanes===void 0||Je.numClippingPlanes===$e.numPlanes&&Je.numIntersection===$e.numIntersection?Je.vertexAlphas!==Sa||Je.vertexTangents!==Xi||Je.morphTargets!==_h||Je.morphNormals!==Ea||Je.morphColors!==Xv||Je.morphTargetsCount!==Yv||Je.numLightProbeGrids!==li(M.state.lightProbeGridArray)?hi=!0:Je.outputColorSpace===Bs&&Je.toneMapping===xh||(yh=!0):hi=!0:hi=!0:hi=!0:hi=!0:(hi=!0,Je.__version=je.version);let xr=Je.currentProgram;hi!==!0&&yh!==!0||(xr=yh===!0?(function(Tt,Xn,ui,Gs,pf){let Vr=Se.get(Tt),ff=Vr.currentProgram.id+","+Gs+","+pf,Hs=Vr.programVariants.get(ff);return Hs===void 0?(Hs=wn(Tt,Xn,ui),Vr.programVariants.set(ff,Hs)):(Vr.currentProgram=Hs,Vr.uniformsList=null,Vr.outputColorSpace=Gs,Vr.toneMapping=pf),Hs})(je,At,qe,Bs,xh):wn(je,At,qe),L&&je.isNodeMaterial&&L.onUpdateProgram(je,xr,Je));let df=!1,zs=!1,Mh=!1,Rt=xr.getUniforms(),Wn=Je.uniforms;if(oe.useProgram(xr.program)&&(df=!0,zs=!0,Mh=!0),je.id!==se&&(se=je.id,zs=!0),df||ce!==st){oe.buffers.depth.getReversed()&&st.reversedDepth!==!0&&(st._reversedDepth=!0,st.updateProjectionMatrix()),Rt.setValue(N,"projectionMatrix",st.projectionMatrix),Rt.setValue(N,"viewMatrix",st.matrixWorldInverse);let Tt=Rt.map.cameraPosition;Tt!==void 0&&Tt.setValue(N,k.setFromMatrixPosition(st.matrixWorld)),ge.logarithmicDepthBuffer&&Rt.setValue(N,"logDepthBufFC",2/(Math.log(st.far+1)/Math.LN2)),(je.isMeshPhongMaterial||je.isMeshToonMaterial||je.isMeshLambertMaterial||je.isMeshBasicMaterial||je.isMeshStandardMaterial||je.isShaderMaterial)&&Rt.setValue(N,"isOrthographic",st.isOrthographicCamera===!0),ce!==st&&(ce=st,zs=!0,Mh=!0)}if(Je.needsLights&&(Yi.state.sunShadowMap.length>0&&Rt.setValue(N,"sunShadowMap",Yi.state.sunShadowMap,Ee),Yi.state.directionalShadowMap.length>0&&Rt.setValue(N,"directionalShadowMap",Yi.state.directionalShadowMap,Ee),Yi.state.spotShadowMap.length>0&&Rt.setValue(N,"spotShadowMap",Yi.state.spotShadowMap,Ee),Yi.state.pointShadowMap.length>0&&Rt.setValue(N,"pointShadowMap",Yi.state.pointShadowMap,Ee)),qe.isSkinnedMesh){Rt.setOptional(N,qe,"bindMatrix"),Rt.setOptional(N,qe,"bindMatrixInverse");let Tt=qe.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),Rt.setValue(N,"boneTexture",Tt.boneTexture,Ee))}qe.isBatchedMesh&&(Rt.setOptional(N,qe,"batchingTexture"),Rt.setValue(N,"batchingTexture",qe._matricesTexture,Ee),Rt.setOptional(N,qe,"batchingIdTexture"),Rt.setValue(N,"batchingIdTexture",qe._indirectTexture,Ee),Rt.setOptional(N,qe,"batchingColorTexture"),qe._colorsTexture!==null&&Rt.setValue(N,"batchingColorTexture",qe._colorsTexture,Ee));let Sh=rn.morphAttributes;if(Sh.position===void 0&&Sh.normal===void 0&&Sh.color===void 0||Ye.update(qe,rn,xr),(zs||Je.receiveShadow!==qe.receiveShadow)&&(Je.receiveShadow=qe.receiveShadow,Rt.setValue(N,"receiveShadow",qe.receiveShadow)),(je.isMeshStandardMaterial||je.isMeshLambertMaterial||je.isMeshPhongMaterial)&&je.envMap===null&&At.environment!==null&&(Wn.envMapIntensity.value=At.environmentIntensity),Wn.dfgLUT!==void 0&&(Wn.dfgLUT.value=cS()),zs){if(Rt.setValue(N,"toneMappingExposure",A.toneMappingExposure),Je.needsLights&&(Fn=Mh,(qn=Wn).ambientLightColor.needsUpdate=Fn,qn.lightProbe.needsUpdate=Fn,qn.sunLights.needsUpdate=Fn,qn.sunLightShadows.needsUpdate=Fn,qn.directionalLights.needsUpdate=Fn,qn.directionalLightShadows.needsUpdate=Fn,qn.pointLights.needsUpdate=Fn,qn.pointLightShadows.needsUpdate=Fn,qn.spotLights.needsUpdate=Fn,qn.spotLightShadows.needsUpdate=Fn,qn.rectAreaLights.needsUpdate=Fn,qn.hemisphereLights.needsUpdate=Fn),ci&&je.fog===!0&&wt.refreshFogUniforms(Wn,ci),wt.refreshMaterialUniforms(Wn,je,Ae,fe,M.state.transmissionRenderTarget[st.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Tt=y,Xn=0;for(let ui of M.state.lightProbeGridArray)ui.texture!==null&&(Tt.textures[Xn]=ui.texture,Tt.min[Xn]=ui.boundingBox.min,Tt.max[Xn]=ui.boundingBox.max,Tt.resolution[Xn]=ui.resolution,Xn++);for(let ui in Tt)Tt[ui].length=Xn;Wn.probesSH.value=Tt.textures,Wn.probesMin.value=Tt.min,Wn.probesMax.value=Tt.max,Wn.probesResolution.value=Tt.resolution}bs.upload(N,Fs(Je),Wn,Ee)}var qn,Fn;if(je.isShaderMaterial&&je.uniformsNeedUpdate===!0&&(bs.upload(N,Fs(Je),Wn,Ee),je.uniformsNeedUpdate=!1),je.isSpriteMaterial&&Rt.setValue(N,"center",qe.center),Rt.setValue(N,"modelViewMatrix",qe.modelViewMatrix),Rt.setValue(N,"normalMatrix",qe.normalMatrix),Rt.setValue(N,"modelMatrix",qe.matrixWorld),je.uniformsGroups!==void 0){let Tt=je.uniformsGroups;for(let Xn=0,ui=Tt.length;Xn<ui;Xn++){let Gs=Tt[Xn];he.update(Gs,xr),he.bind(Gs,xr)}}return xr})(R,V,$,ie,Z);oe.setMaterial(ie,we);let Ce=$.index,ke=1;if(ie.wireframe===!0){if(Ce=be.getWireframeAttribute($),Ce===void 0)return;ke=2}let ot=$.drawRange,dt=$.attributes.position,Ie=ot.start*ke,at=(ot.start+ot.count)*ke;ve!==null&&(Ie=Math.max(Ie,ve.start*ke),at=Math.min(at,(ve.start+ve.count)*ke)),Ce!==null?(Ie=Math.max(Ie,0),at=Math.min(at,Ce.count)):dt!=null&&(Ie=Math.max(Ie,0),at=Math.min(at,dt.count));let Kt=at-Ie;if(Kt<0||Kt===1/0)return;let Pt;K.setup(Z,ie,Re,$,Ce);let Lt=Vt;if(Ce!==null&&(Pt=et.get(Ce),Lt=zt,Lt.setIndex(Pt)),Z.isMesh)ie.wireframe===!0?(oe.setLineWidth(ie.wireframeLinewidth*ne()),Lt.setMode(N.LINES)):Lt.setMode(N.TRIANGLES);else if(Z.isLine){let st=ie.linewidth;st===void 0&&(st=1),oe.setLineWidth(st*ne()),Z.isLineSegments?Lt.setMode(N.LINES):Z.isLineLoop?Lt.setMode(N.LINE_LOOP):Lt.setMode(N.LINE_STRIP)}else Z.isPoints?Lt.setMode(N.POINTS):Z.isSprite&&Lt.setMode(N.TRIANGLES);if(Z.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let st=Z._multiDrawStarts,At=Z._multiDrawCounts,rn=Z._multiDrawCount,je=Ce?et.get(Ce).bytesPerElement:1,qe=Se.get(ie).currentProgram.getUniforms();for(let ci=0;ci<rn;ci++)qe.setValue(N,"_gl_DrawID",ci),Lt.render(st[ci]/je,At[ci])}else if(Z.isInstancedMesh)Lt.renderInstances(Ie,Kt,Z.count);else if($.isInstancedBufferGeometry){let st=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,At=Math.min($.instanceCount,st);Lt.renderInstances(Ie,Kt,At)}else Lt.render(Ie,Kt)},this.compile=function(R,V,$=null){$===null&&($=R),L!==null&&L.renderStart(R,V,$),M=tt.get($),M.init(V),C.push(M),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),R!==$&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),I=this.localClippingEnabled,E=$e.init(this.clippingPlanes,I),E===!0&&$e.setGlobalState(this.clippingPlanes,V),L!==null&&Te.render(M.state.shadowsArray,$,V);let ie=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ve=Z.material;if(ve)if(Array.isArray(ve))for(let we=0;we<ve.length;we++){let Re=ve[we];mn(Re,$,V,Z),ie.add(Re)}else mn(ve,$,V,Z),ie.add(ve)}),M=C.pop(),L!==null&&L.renderEnd(),ie},this.compileAsync=function(R,V,$=null){let ie=this.compile(R,V,$);return new Promise(Z=>{function ve(){ie.forEach(function(we){let Re=Se.get(we).currentProgram;(Re===void 0||Re.isReady())&&ie.delete(we)}),ie.size!==0?setTimeout(ve,10):Z(R)}me.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let ya=null;function qi(){Tn.stop()}function jn(){Tn.start()}let Tn=new Ag;function Ma(R,V,$,ie){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let ve=V.isArrayCamera?T:Q;if(!R.frustumCulled||R.intersectsFrustum(ve)){ie&&Y.setFromMatrixPosition(R.matrixWorld).applyMatrix4(G);let we=Be.update(R),Re=R.material;Re.visible&&x.push(R,we,Re,$,Y.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let ve=V.isArrayCamera?T:Q;if(!R.frustumCulled||R.intersectsFrustum(ve)){let we=Be.update(R),Re=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Y.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Y.copy(we.boundingSphere.center)),Y.applyMatrix4(R.matrixWorld).applyMatrix4(G)),Array.isArray(Re)){let Ce=we.groups;for(let ke=0,ot=Ce.length;ke<ot;ke++){let dt=Ce[ke],Ie=Re[dt.materialIndex];Ie&&Ie.visible&&x.push(R,we,Ie,$,Y.z,dt,V)}}else Re.visible&&x.push(R,we,Re,$,Y.z,null,V)}}}let Z=R.children;for(let ve=0,we=Z.length;ve<we;ve++)Ma(Z[ve],V,$,ie)}function Ti(R,V,$,ie){let{opaque:Z,transmissive:ve,transparent:we}=R;M.setupLightsView($),E===!0&&$e.setGlobalState(A.clippingPlanes,$),ie&&oe.viewport(ye.copy(ie)),Z.length>0&&si(Z,V,$),ve.length>0&&si(ve,V,$),we.length>0&&si(we,V,$),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function ai(R,V,$,ie){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ie.id]===void 0){let dt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ie.id]=new kn(1,1,{generateMipmaps:!0,type:dt?Fi:bi,minFilter:vi,samples:Math.max(4,ge.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let Z=M.state.transmissionRenderTarget[ie.id],ve=ie.viewport||ye;Z.setSize(ve.z*A.transmissionResolutionScale,ve.w*A.transmissionResolutionScale);let we=A.getRenderTarget(),Re=A.getActiveCubeFace(),Ce=A.getActiveMipmapLevel();A.setRenderTarget(Z),A.getClearColor(pe),ue=A.getClearAlpha(),ue<1&&A.setClearColor(16777215,.5),A.clear(),O&&Ze.render($);let ke=A.toneMapping;A.toneMapping=Oi;let ot=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),M.setupLightsView(ie),E===!0&&$e.setGlobalState(A.clippingPlanes,ie),si(R,$,ie),Ee.updateMultisampleRenderTarget(Z),Ee.updateRenderTargetMipmap(Z),me.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Ie=0,at=V.length;Ie<at;Ie++){let Kt=V[Ie],{object:Pt,geometry:Lt,material:st,group:At}=Kt;if(st.side===hn&&Pt.layers.test(ie.layers)){let rn=st.side;st.side=jt,st.needsUpdate=!0,oi(Pt,$,ie,Lt,st,At),st.side=rn,st.needsUpdate=!0,dt=!0}}dt===!0&&(Ee.updateMultisampleRenderTarget(Z),Ee.updateRenderTargetMipmap(Z))}A.setRenderTarget(we,Re,Ce),A.setClearColor(pe,ue),ot!==void 0&&(ie.viewport=ot),A.toneMapping=ke}function si(R,V,$){let ie=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,ve=R.length;Z<ve;Z++){let we=R[Z],{object:Re,geometry:Ce,group:ke}=we,ot=we.material;ot.allowOverride===!0&&ie!==null&&(ot=ie),Re.layers.test($.layers)&&oi(Re,V,$,Ce,ot,ke)}}function oi(R,V,$,ie,Z,ve){L!==null&&Z.isNodeMaterial&&L.setObject(R,Z),R.onBeforeRender(A,V,$,ie,Z,ve),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(A,V,$,ie,R,ve),Z.transparent===!0&&Z.side===hn&&Z.forceSinglePass===!1?(Z.side=jt,Z.needsUpdate=!0,A.renderBufferDirect($,V,ie,Z,R,ve),Z.side=Ni,Z.needsUpdate=!0,A.renderBufferDirect($,V,ie,Z,R,ve),Z.side=hn):A.renderBufferDirect($,V,ie,Z,R,ve),R.onAfterRender(A,V,$,ie,Z,ve)}function li(R){let V=0;for(let $ of R)$.texture!==null&&V++;return V}function wn(R,V,$){V.isScene!==!0&&(V=te);let ie=Se.get(R),Z=M.state.lights,ve=M.state.shadowsArray,we=Z.state.version,Re=Xe.getParameters(R,Z.state,ve,V,$,M.state.lightProbeGridArray),Ce=Xe.getProgramCacheKey(Re),ke=ie.programs;ie.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,ie.fog=V.fog;let ot=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ie.envMap=ut.get(R.envMap||ie.environment,ot),ie.envMapRotation=ie.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,ke===void 0&&(R.addEventListener("dispose",nn),ke=new Map,ie.programs=ke,ie.programVariants=new Map);let dt=ke.get(Ce);if(dt!==void 0){if(ie.currentProgram===dt&&ie.lightsStateVersion===we)return Us(R,Re),dt}else Re.uniforms=Xe.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,$,Re),R.onBeforeCompile(Re,A),dt=Xe.acquireProgram(Re,Ce),ke.set(Ce,dt),ie.uniforms=Re.uniforms;let Ie=ie.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(Ie.clippingPlanes=$e.uniform),Us(R,Re),ie.needsLights=(function(at){return at.isMeshLambertMaterial||at.isMeshToonMaterial||at.isMeshPhongMaterial||at.isMeshStandardMaterial||at.isShadowMaterial||at.isShaderMaterial&&at.lights===!0})(R),ie.lightsStateVersion=we,ie.needsLights&&(Ie.ambientLightColor.value=Z.state.ambient,Ie.lightProbe.value=Z.state.probe,Ie.sunLights.value=Z.state.sun,Ie.sunLightShadows.value=Z.state.sunShadow,Ie.directionalLights.value=Z.state.directional,Ie.directionalLightShadows.value=Z.state.directionalShadow,Ie.spotLights.value=Z.state.spot,Ie.spotLightShadows.value=Z.state.spotShadow,Ie.rectAreaLights.value=Z.state.rectArea,Ie.ltc_1.value=Z.state.rectAreaLTC1,Ie.ltc_2.value=Z.state.rectAreaLTC2,Ie.pointLights.value=Z.state.point,Ie.pointLightShadows.value=Z.state.pointShadow,Ie.hemisphereLights.value=Z.state.hemi,Ie.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ie.sunShadowCascade.value=Z.state.sunShadowCascade,Ie.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ie.spotLightMatrix.value=Z.state.spotLightMatrix,Ie.spotLightMap.value=Z.state.spotLightMap,Ie.pointShadowMatrix.value=Z.state.pointShadowMatrix),ie.numLightProbeGrids=li(M.state.lightProbeGridArray),ie.currentProgram=dt,ie.uniformsList=null,dt}function Fs(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=bs.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Us(R,V){let $=Se.get(R);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function ml(R){let V=Se.get(R);return V.__readFormat===R.format&&V.__readType===R.type||(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=ge.textureFormatReadable(R.format),V.__typeReadable=ge.textureTypeReadable(R.type)),V}Tn.setAnimationLoop(function(R){ya&&ya(R)}),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(R){ya=R,rt.setAnimationLoop(R),R===null?Tn.stop():Tn.start()},rt.addEventListener("sessionstart",qi),rt.addEventListener("sessionend",jn),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0)return void Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(U===!0)return;L!==null&&L.renderStart(R,V);let $=rt.enabled===!0&&rt.isPresenting===!0,ie=P!==null&&(W===null||$)&&P.begin(A,W);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),rt.enabled!==!0||rt.isPresenting!==!0||P!==null&&P.isCompositing()!==!1||(rt.cameraAutoUpdate===!0&&rt.updateCamera(V),V=rt.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,V,W),M=tt.get(R,C.length),M.init(V),M.state.textureUnits=Ee.getTextureUnits(),C.push(M),G.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?T.setFromArrayCamera(V):Q.setFromProjectionMatrix(G,vd,V.reversedDepth),I=this.localClippingEnabled,E=$e.init(this.clippingPlanes,I),x=gt.get(R,S.length),x.init(),S.push(x),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let ve=A.xr.getDepthSensingMesh();ve!==null&&Ma(ve,V,-1/0,A.sortObjects)}Ma(R,V,0,A.sortObjects),x.finish(),L!==null&&L.updateLights(M.state.lightsArray),A.sortObjects===!0&&x.sort(Pe,De),O=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,O&&Ze.addToRenderList(x,R),this.info.autoReset===!0&&this.info.reset(),E===!0&&$e.beginShadows();let Z=M.state.shadowsArray;if(Te.render(Z,R,V),E===!0&&$e.endShadows(),(ie&&P.hasRenderPass())===!1){let ve=x.opaque,we=x.transmissive;if(M.setupLights(),V.isArrayCamera){let Re=V.cameras;if(we.length>0)for(let Ce=0,ke=Re.length;Ce<ke;Ce++)ai(ve,we,R,Re[Ce]);O&&Ze.render(R);for(let Ce=0,ke=Re.length;Ce<ke;Ce++){let ot=Re[Ce];Ti(x,R,ot,ot.viewport)}}else we.length>0&&ai(ve,we,R,V),O&&Ze.render(R),Ti(x,R,V)}W!==null&&z===0&&(Ee.updateMultisampleRenderTarget(W),Ee.updateRenderTargetMipmap(W)),ie&&P.end(A),R.isScene===!0&&R.onAfterRender(A,R,V),K.resetDefaultState(),se=-1,ce=null,C.pop(),C.length>0?(M=C[C.length-1],Ee.setTextureUnits(M.state.textureUnits),E===!0&&$e.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,S.pop(),x=S.length>0?S[S.length-1]:null,L!==null&&L.renderEnd()},this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,V,$){let ie=Se.get(R);ie.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Se.get(R.texture).__webglTexture=V,Se.get(R.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:$,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let $=Se.get(R);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,$=0){W=R,q=V,z=$;let ie=null,Z=!1,ve=!1;if(R){let we=Se.get(R);if(we.__useDefaultFramebuffer!==void 0)return oe.bindFramebuffer(N.FRAMEBUFFER,we.__webglFramebuffer),ye.copy(R.viewport),J.copy(R.scissor),le=R.scissorTest,oe.viewport(ye),oe.scissor(J),oe.setScissorTest(le),void(se=-1);if(we.__webglFramebuffer===void 0)Ee.setupRenderTarget(R);else if(we.__hasExternalTextures)Ee.rebindTextures(R,Se.get(R.texture).__webglTexture,Se.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ke=R.depthTexture;if(we.__boundDepthTexture!==ke){if(ke!==null&&Se.has(ke)&&(R.width!==ke.image.width||R.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(R)}}let Re=R.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ve=!0);let Ce=Se.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(ie=Array.isArray(Ce[V])?Ce[V][$]:Ce[V],Z=!0):ie=R.samples>0&&Ee.useMultisampledRTT(R)===!1?Se.get(R).__webglMultisampledFramebuffer:Array.isArray(Ce)?Ce[$]:Ce,ye.copy(R.viewport),J.copy(R.scissor),le=R.scissorTest}else ye.copy(ee).multiplyScalar(Ae).floor(),J.copy(de).multiplyScalar(Ae).floor(),le=D;if($!==0&&(ie=F),oe.bindFramebuffer(N.FRAMEBUFFER,ie)&&oe.drawBuffers(R,ie),oe.viewport(ye),oe.scissor(J),oe.setScissorTest(le),Z){let we=Se.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,we.__webglTexture,$)}else if(ve){let we=V;for(let Re=0;Re<R.textures.length;Re++){let Ce=Se.get(R.textures[Re]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Re,Ce.__webglTexture,$,we)}}else if(R!==null&&$!==0){let we=Se.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,we.__webglTexture,$)}se=-1},this.readRenderTargetPixels=function(R,V,$,ie,Z,ve,we,Re=0){if(!R||!R.isWebGLRenderTarget)return void Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){oe.bindFramebuffer(N.FRAMEBUFFER,Ce);try{let ke=R.textures[Re],ot=ke.format,dt=ke.type;R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Re);let Ie=ml(ke);if(Ie.__formatReadable===!1)return void Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)return void Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");V>=0&&V<=R.width-ie&&$>=0&&$<=R.height-Z&&N.readPixels(V,$,ie,Z,H.convert(ot),H.convert(dt),ve)}finally{let ke=W!==null?Se.get(W).__webglFramebuffer:null;oe.bindFramebuffer(N.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(R,V,$,ie,Z,ve,we,Re=0){if(!R||!R.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){if(V>=0&&V<=R.width-ie&&$>=0&&$<=R.height-Z){oe.bindFramebuffer(N.FRAMEBUFFER,Ce);let ke=R.textures[Re],ot=ke.format,dt=ke.type;R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Re);let Ie=ml(ke);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.bufferData(N.PIXEL_PACK_BUFFER,ve.byteLength,N.STREAM_READ),N.readPixels(V,$,ie,Z,H.convert(ot),H.convert(dt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Kt=W!==null?Se.get(W).__webglFramebuffer:null;oe.bindFramebuffer(N.FRAMEBUFFER,Kt);let Pt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $m(N,Pt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ve),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(at),N.deleteSync(Pt),ve}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,$=0){let ie=Math.pow(2,-$),Z=Math.floor(R.image.width*ie),ve=Math.floor(R.image.height*ie),we=V!==null?V.x:0,Re=V!==null?V.y:0;Ee.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,we,Re,Z,ve),oe.unbindTexture()},this.copyTextureToTexture=function(R,V,$=null,ie=null,Z=0,ve=0){let we,Re,Ce,ke,ot,dt,Ie,at,Kt,Pt=R.isCompressedTexture?R.mipmaps[ve]:R.image;if($!==null)we=$.max.x-$.min.x,Re=$.max.y-$.min.y,Ce=$.isBox3?$.max.z-$.min.z:1,ke=$.min.x,ot=$.min.y,dt=$.isBox3?$.min.z:0;else{let wi=Math.pow(2,-Z);we=Math.floor(Pt.width*wi),Re=Math.floor(Pt.height*wi),Ce=R.isDataArrayTexture?Pt.depth:R.isData3DTexture?Math.floor(Pt.depth*wi):1,ke=0,ot=0,dt=0}ie!==null?(Ie=ie.x,at=ie.y,Kt=ie.z):(Ie=0,at=0,Kt=0);let Lt=H.convert(V.format),st=H.convert(V.type),At;V.isData3DTexture?(Ee.setTexture3D(V,0),At=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ee.setTexture2DArray(V,0),At=N.TEXTURE_2D_ARRAY):(Ee.setTexture2D(V,0),At=N.TEXTURE_2D),oe.activeTexture(N.TEXTURE0),oe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),oe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),oe.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);let rn=oe.getParameter(N.UNPACK_ROW_LENGTH),je=oe.getParameter(N.UNPACK_IMAGE_HEIGHT),qe=oe.getParameter(N.UNPACK_SKIP_PIXELS),ci=oe.getParameter(N.UNPACK_SKIP_ROWS),bh=oe.getParameter(N.UNPACK_SKIP_IMAGES);oe.pixelStorei(N.UNPACK_ROW_LENGTH,Pt.width),oe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Pt.height),oe.pixelStorei(N.UNPACK_SKIP_PIXELS,ke),oe.pixelStorei(N.UNPACK_SKIP_ROWS,ot),oe.pixelStorei(N.UNPACK_SKIP_IMAGES,dt);let Bs=R.isDataArrayTexture||R.isData3DTexture,ks=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let wi=Se.get(R),Sa=Se.get(V),Xi=Se.get(wi.__renderTarget),_h=Se.get(Sa.__renderTarget);oe.bindFramebuffer(N.READ_FRAMEBUFFER,Xi.__webglFramebuffer),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,_h.__webglFramebuffer);for(let Ea=0;Ea<Ce;Ea++)Bs&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(R).__webglTexture,Z,dt+Ea),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(V).__webglTexture,ve,Kt+Ea)),N.blitFramebuffer(ke,ot,ke+we,ot+Re,Ie,at,Ie+we,at+Re,N.DEPTH_BUFFER_BIT,N.NEAREST);oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||Se.has(R)){let wi=Se.get(R),Sa=Se.get(V);oe.bindFramebuffer(N.READ_FRAMEBUFFER,j),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,X);for(let Xi=0;Xi<Ce;Xi++)Bs?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wi.__webglTexture,Z,dt+Xi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,wi.__webglTexture,Z),ks?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Sa.__webglTexture,ve,Kt+Xi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Sa.__webglTexture,ve),Z!==0?N.blitFramebuffer(ke,ot,ke+we,ot+Re,Ie,at,Ie+we,at+Re,N.COLOR_BUFFER_BIT,N.NEAREST):ks?N.copyTexSubImage3D(At,ve,Ie,at,Kt+Xi,ke,ot,we,Re):N.copyTexSubImage2D(At,ve,Ie,at,ke,ot,we,Re);oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ks?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(At,ve,Ie,at,Kt,we,Re,Ce,Lt,st,Pt.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(At,ve,Ie,at,Kt,we,Re,Ce,Lt,Pt.data):N.texSubImage3D(At,ve,Ie,at,Kt,we,Re,Ce,Lt,st,Pt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ve,Ie,at,we,Re,Lt,st,Pt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ve,Ie,at,Pt.width,Pt.height,Lt,Pt.data):N.texSubImage2D(N.TEXTURE_2D,ve,Ie,at,we,Re,Lt,st,Pt);oe.pixelStorei(N.UNPACK_ROW_LENGTH,rn),oe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,je),oe.pixelStorei(N.UNPACK_SKIP_PIXELS,qe),oe.pixelStorei(N.UNPACK_SKIP_ROWS,ci),oe.pixelStorei(N.UNPACK_SKIP_IMAGES,bh),ve===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&N.generateMipmap(At),oe.unbindTexture()},this.initRenderTarget=function(R){Se.get(R).__webglFramebuffer===void 0&&Ee.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ee.setTextureCube(R,0):R.isData3DTexture?Ee.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ee.setTexture2DArray(R,0):Ee.setTexture2D(R,0),oe.unbindTexture()},this.resetState=function(){q=0,z=0,W=null,oe.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};function Gd(i,e){if(e===hd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===vs||e===ko){let t=i.getIndex();if(t===null){let a=[],s=i.getAttribute("position");if(s!==void 0){for(let o=0;o<s.count;o++)a.push(o);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===vs)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Fg(i){let e=new Map,t=new Map,n=i.clone();return Ug(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),o=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function Ug(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ug(i.children[n],e.children[n],t)}var jc=class extends Di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Wc(t,it.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wc(t,it.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new lp(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=hr.extractUrlBase(e);s=hr.resolveURL(c,this.path)}else s=hr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new as(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Hg){try{s[it.KHR_BINARY_GLTF]=new cp(e)}catch(u){r&&r(u);return}a=JSON.parse(s[it.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new gp(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,s[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let u=a.extensionsUsed[h],f=a.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:s[u]=new qd;break;case it.KHR_DRACO_MESH_COMPRESSION:s[u]=new hp(a,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:s[u]=new up;break;case it.KHR_MESH_QUANTIZATION:s[u]=new dp;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function hS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ot(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wd=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,h=new Le(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Cn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Lo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Po(h),c.distance=u;break;case"spot":c=new Co(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},qd=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){let r=[];e.color=new Le(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Cn),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,$n))}return Promise.all(r)}},Xd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Yd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(a,a)}return Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},$d=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Zd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Cn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,$n)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},Qd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},ep=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(a[0],a[1],a[2],Cn),Promise.all(r)}},tp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},np=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(a[0],a[1],a[2],Cn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,$n)),Promise.all(r)}},ip=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},rp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},ap=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},sp=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},op=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},Wc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(h*u);return s.decodeGltfBuffer(new Uint8Array(p),h,u,f,r.mode,r.filter),p})})}else return null}},lp=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Zn.TRIANGLES&&c.mode!==Zn.TRIANGLE_STRIP&&c.mode!==Zn.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let d of u){let v=new Fe,g=new w,m=new Nt,b=new w(1,1,1),_=new co(d.geometry,d.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,x),l.SCALE&&b.fromBufferAttribute(l.SCALE,x),_.setMatrixAt(x,v.compose(g,m,b));let y=null;for(let x in l)if(x==="_COLOR_0"){let M=l[x];_.instanceColor=new ar(M.array,M.itemSize,M.normalized)}else if(x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"){if(y===null){let S=_.geometry;y=new pt,y.name=S.name;for(let C in S.attributes)y.setAttribute(C,S.attributes[C]);for(let C in S.morphAttributes)y.morphAttributes[C]=S.morphAttributes[C];S.index!==null&&y.setIndex(S.index),y.morphTargetsRelative=S.morphTargetsRelative;for(let C of S.groups)y.addGroup(C.start,C.count,C.materialIndex);S.boundingBox!==null&&(y.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(y.boundingSphere=S.boundingSphere.clone()),y.drawRange.start=S.drawRange.start,y.drawRange.count=S.drawRange.count,y.userData=Object.assign({},S.userData),_.geometry=y}let M=l[x];y.setAttribute(x,new ar(M.array,M.itemSize,M.normalized))}Dt.prototype.copy.call(_,d),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Hg="glTF",jo=12,Bg={JSON:1313821514,BIN:5130562},cp=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Hg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-jo,a=new DataView(e,jo),s=0;for(;s<r;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===Bg.JSON){let c=new Uint8Array(e,jo+s,o);this.content=n.decode(c)}else if(l===Bg.BIN){let c=jo+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let h in s){let u=fp[h]||h.toLowerCase();o[u]=s[h]}for(let h in e.attributes){let u=fp[h]||h.toLowerCase();if(s[h]!==void 0){let f=n.accessors[e.attributes[h]],p=ys[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(p){for(let d in p.attributes){let v=p.attributes[d],g=l[d];g!==void 0&&(v.normalized=g)}u(p)},o,c,Cn,f)})})}},up=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},dp=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},qc=class extends Li{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,u=(n-t)/h,f=u*u,p=f*u,d=e*c,v=d-c,g=-2*p+3*f,m=p-f,b=1-g,_=m-f+u;for(let y=0;y!==o;y++){let x=s[v+y+o],M=s[v+y+l]*h,S=s[d+y+o],C=s[d+y]*h;a[y]=b*x+_*M+g*S+m*C}return a}},uS=new Nt,pp=class extends qc{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return uS.fromArray(a).normalize().toArray(a),a}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},kg={9728:gi,9729:un,9984:Cc,9985:ms,9986:na,9987:vi},zg={33071:fs,33648:Rc,10497:ps},Hd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},fp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dS={CUBICSPLINE:void 0,LINEAR:Fc,STEP:cd},Vd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ni})),i.DefaultMaterial}function oa(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fS(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;s.push(f)}if(r){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(a){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),a&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function mS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gS(i){let e,t=i.extensions&&i.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+jd(t.attributes):e=i.indices+":"+jd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+jd(i.targets[n]);return e}function jd(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function mp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var bS=new Fe,gp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&s<98?(this.textureLoader=new Ro(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new as(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let o={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return oa(a,o,r),ki(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,h]of s.children.entries())a(h,o.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(hr.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=Hd[r.type],o=ys[r.componentType],l=r.normalized===!0,c=new o(r.count*s);return Promise.resolve(new Zt(c,s,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=Hd[r.type],c=ys[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,d=r.normalized===!0,v,g;if(p&&p!==u){let m=Math.floor(f/p),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,_=t.cache.get(b);_||(v=new c(o,m*p,r.count*p/h),_=new ja(v,p/h),t.cache.add(b,_)),g=new Wa(_,l,f%p/h,d)}else o===null?v=new c(r.count*l):v=new c(o,f,r.count*l),g=new Zt(v,l,d);if(r.sparse!==void 0){let m=Hd.SCALAR,b=ys[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,x=new b(s[1],_,r.sparse.count*m),M=new c(s[2],y,r.sparse.count*l);o!==null&&(g=new Zt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,C=x.length;S<C;S++){let P=x[S];if(g.setX(P,M[S*l]),l>=2&&g.setY(P,M[S*l+1]),l>=3&&g.setZ(P,M[S*l+2]),l>=4&&g.setW(P,M[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=n.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=s.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(a.samplers||{})[s.sampler]||{};return h.magFilter=kg[f.magFilter]||un,h.minFilter=kg[f.minFilter]||vi,h.wrapS=zg[f.wrapS]||ps,h.wrapT=zg[f.wrapT]||ps,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==gi&&h.minFilter!==un,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let s=r.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)h=n.getDependency("bufferView",s.bufferView).then(function(f){return new Promise(function(p,d){t.parse(f,p,d)})});else{if(s.bufferView!==void 0)l=n.getDependency("bufferView",s.bufferView).then(function(f){c=!0;let p=new Blob([f],{type:s.mimeType});return l=o.createObjectURL(p),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(p,d){let v=p;t.isImageBitmapLoader===!0&&(v=function(g){let m=new $t(g);m.needsUpdate=!0,p(m)}),t.load(hr.resolveURL(f,a.path),v,void 0,d)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),ki(f,s),f.userData.mimeType=s.mimeType||vS(s.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[it.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ya,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ar,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||a||s){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Qr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,o={},l=a.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){let u=r[it.KHR_MATERIALS_UNLIT];s=u.getMaterialType(),c.push(u.extendParams(o,a,t))}else{let u=a.pbrMetallicRoughness||{};if(o.color=new Le(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Cn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,$n)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),s=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=hn);let h=a.alphaMode||Vd.OPAQUE;if(h===Vd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Vd.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==kt&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new re(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&s!==kt&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==kt){let u=a.emissiveFactor;o.emissive=new Le().setRGB(u[0],u[1],u[2],Cn)}return a.emissiveTexture!==void 0&&s!==kt&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,$n)),Promise.all(c).then(function(){let u=new s(o);return a.name&&(u.name=a.name),ki(u,a),t.associations.set(u,{materials:e}),a.extensions&&oa(r,u,a),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(o){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Gg(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=gS(c),u=r[h];if(u)s.push(u.promise);else{let f;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?f=a(c):f=Gg(new pt,c,t),c.mode===Zn.TRIANGLE_STRIP?f=f.then(p=>Gd(p,ko)):c.mode===Zn.TRIANGLE_FAN&&(f=f.then(p=>Gd(p,vs))),r[h]={primitive:c,promise:f},s.push(f)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l].material===void 0?pS(this.cache):this.getDependency("material",s[l].material);o.push(h)}return o.push(t.loadGeometries(s)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,d=h.length;p<d;p++){let v=h[p],g=s[p],m,b=c[p];if(g.mode===Zn.TRIANGLES||g.mode===Zn.TRIANGLE_STRIP||g.mode===Zn.TRIANGLE_FAN||g.mode===void 0){let _=a.isSkinnedMesh===!0,y=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");_&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&y?new oo(v,b):new lt(v,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Zn.LINES)m=new $r(v,b);else if(g.mode===Zn.LINE_STRIP)m=new Jr(v,b);else if(g.mode===Zn.LINE_LOOP)m=new uo(v,b);else if(g.mode===Zn.POINTS)m=new po(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&mS(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),ki(m,a),g.extensions&&oa(r,m,g),t.assignFinalMaterial(m),u.push(m)}for(let p=0,d=u.length;p<d;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return a.extensions&&oa(r,u[0],a),u[0];let f=new Ht;a.extensions&&oa(r,f,a),t.associations.set(f,{meshes:e});for(let p=0,d=u.length;p<d;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(Pn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new ea(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,o=[],l=[];for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u){o.push(u);let f=new Fe;a!==null&&f.fromArray(a.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new lo(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],o=[],l=[],c=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){let p=r.channels[u],d=r.samplers[p.sampler],v=p.target,g=v.node,m=r.parameters!==void 0?r.parameters[d.input]:d.input,b=r.parameters!==void 0?r.parameters[d.output]:d.output;v.node!==void 0&&(s.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(d),h.push(v))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],d=u[2],v=u[3],g=u[4],m=[];for(let _=0,y=f.length;_<y;_++){let x=f[_],M=p[_],S=d[_],C=v[_],P=g[_];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let A=n._createAnimationTracks(x,M,S,C,P);if(A)for(let U=0;U<A.length;U++)m.push(A[U])}let b=new rs(a,void 0,m);return ki(b,r),b})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)s.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,bS)});for(let p=0,d=u.length;p<d;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){let p=h.userData.pivot,d=u[0];h.pivot=new w().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],d.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new qa:c.length>1?h=new Ht:c.length===1?h=c[0]:h=new Dt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=s),ki(h,a),a.extensions&&oa(n,h,a),a.matrix!==void 0){let u=new Fe;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let u=r.associations.get(h);r.associations.set(h,{...u})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new Ht;n.name&&(a.name=r.createUniqueName(n.name)),ki(a,n),n.extensions&&oa(t,a,n);let s=n.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(r.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?a.add(Fg(f)):a.add(f)}let c=h=>{let u=new Map;for(let[f,p]of r.associations)(f instanceof Rn||f instanceof $t)&&u.set(f,p);return h.traverse(f=>{let p=r.associations.get(f);p!=null&&u.set(f,p)}),u};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Fr[a.path]===Fr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Fr[a.path]){case Fr.weights:h=lr;break;case Fr.rotation:h=Ii;break;case Fr.translation:case Fr.scale:h=cr;break;default:n.itemSize===1?h=lr:h=cr;break}let u=r.interpolation!==void 0?dS[r.interpolation]:Fc,f=this._getArrayFromAccessor(n);for(let p=0,d=l.length;p<d;p++){let v=new h(l[p]+"."+Fr[a.path],t.array,f,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),s.push(v)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=mp(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Ii?pp:qc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _S(i,e,t){let n=e.attributes,r=new bt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),o.normalized){let h=mp(ys[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new w,l=new w;for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,d=f.max;if(p!==void 0&&d!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(d[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(d[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(d[2]))),f.normalized){let v=mp(ys[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let s=new _n;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function Gg(i,e,t){let n=e.attributes,r=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){i.setAttribute(o,l)})}for(let s in n){let o=fp[s]||s.toLowerCase();o in i.attributes||r.push(a(n[s],o))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(s)}return nt.workingColorSpace!==Cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),ki(i,e),_S(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?fS(i,e.targets,t):i})}var Vg={type:"change"},bp={type:"start"},Wg={type:"end"},Xc=new Pi,jg=new vn,xS=Math.cos(70*Pn.DEG2RAD),Xt=new w,Ln=2*Math.PI,ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vp=1e-6,Yc=class extends Do{constructor(e,t=null){super(e,t),this.state=ft.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ir.ROTATE,MIDDLE:Ir.DOLLY,RIGHT:Ir.PAN},this.touches={ONE:Dr.ROTATE,TWO:Dr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new Nt,this._lastTargetPosition=new w,this._quat=new Nt().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Lr,this._sphericalDelta=new Lr,this._scale=1,this._panOffset=new w,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new w,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=MS.bind(this),this._onPointerDown=yS.bind(this),this._onPointerUp=SS.bind(this),this._onContextMenu=PS.bind(this),this._onMouseWheel=wS.bind(this),this._onKeyDown=AS.bind(this),this._onTouchStart=RS.bind(this),this._onTouchMove=CS.bind(this),this._onMouseDown=ES.bind(this),this._onMouseMove=TS.bind(this),this._interceptControlDown=LS.bind(this),this._interceptControlUp=IS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ft.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vg),this.update(),this.state=ft.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Xt.copy(t).sub(this.target),Xt.applyQuaternion(this._quat),this._spherical.setFromVector3(Xt),this.autoRotate&&this.state===ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Ln:n>Math.PI&&(n-=Ln),r<-Math.PI?r+=Ln:r>Math.PI&&(r-=Ln),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(Xt.setFromSpherical(this._spherical),Xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=Xt.length();s=this._clampDistance(o*this._scale);let l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new w(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),s=Xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(Xc.origin.copy(this.object.position),Xc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xc.direction))<xS?this.object.lookAt(this.target):(jg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xc.intersectPlane(jg,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>vp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vp||this._lastTargetPosition.distanceToSquared(this.target)>vp?(this.dispatchEvent(Vg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ln/60*this.autoRotateSpeed*e:Ln/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xt.setFromMatrixColumn(t,0),Xt.multiplyScalar(-e),this._panOffset.add(Xt)}_panUp(e,t){this.screenSpacePanning===!0?Xt.setFromMatrixColumn(t,1):(Xt.setFromMatrixColumn(t,0),Xt.crossVectors(this.object.up,Xt)),Xt.multiplyScalar(e),this._panOffset.add(Xt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Xt.copy(r).sub(this.target);let a=Xt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top,s=n.width,o=n.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function yS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function MS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function SS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wg),this.state=ft.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ES(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ir.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ft.DOLLY;break;case Ir.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ft.ROTATE}break;case Ir.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ft.PAN}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(bp)}function TS(i){switch(this.state){case ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function wS(i){this.enabled===!1||this.enableZoom===!1||this.state!==ft.NONE||(i.preventDefault(),this.dispatchEvent(bp),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wg))}function AS(i){this.enabled!==!1&&this._handleKeyDown(i)}function RS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Dr.ROTATE:if(this.enableRotate===!1){this.state=ft.NONE;break}this._handleTouchStartRotate(i),this.state=ft.TOUCH_ROTATE;break;case Dr.PAN:if(this.enablePan===!1){this.state=ft.NONE;break}this._handleTouchStartPan(i),this.state=ft.TOUCH_PAN;break;default:this.state=ft.NONE}break;case 2:switch(this.touches.TWO){case Dr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ft.TOUCH_DOLLY_PAN;break;case Dr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ft.TOUCH_DOLLY_ROTATE;break;default:this.state=ft.NONE}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(bp)}function CS(i){switch(this._trackPointer(i),this.state){case ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ft.NONE}}function PS(i){this.enabled!==!1&&i.preventDefault()}function LS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function IS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var qg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),a,s=WebAssembly.instantiate(r,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),_=0;_<m.length;++_){var y=m.charCodeAt(_);b[_]=y>96?y-97:y>64?y-39:y+4}for(var x=0,_=0;_<m.length;++_)b[x++]=b[_]<60?n[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,x)}function l(m,b,_,y,x,M,S){var C=m.exports.sbrk,P=y+3&-4,A=C(P*x),U=C(M.length),L=new Uint8Array(m.exports.memory.buffer);L.set(M,U);var F=b(A,y,x,U,M.length);if(F==0&&S&&S(A,P,x),_.set(L.subarray(A,A+y*x)),C(A-C(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function p(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(_){var y=_.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function d(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(_),x=u.length;x<m;++x)u[x]=p(y);for(var x=m;x<u.length;++x)u[x].object.postMessage({});u.length=m,URL.revokeObjectURL(y)}function v(m,b,_,y,x){for(var M=u[0],S=1;S<u.length;++S)u[S].pending<M.pending&&(M=u[S]);return new Promise(function(C,P){var A=new Uint8Array(_),U=++f;M.pending+=m,M.requests[U]={resolve:C,reject:P},M.object.postMessage({id:U,count:m,size:b,source:A,mode:y,filter:x},[A.buffer])})}function g(m){var b=m.data;self.ready.then(function(_){if(!b.id)return self.close();try{var y=new Uint8Array(b.count*b.size);l(_,_.exports[b.mode],y,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:y},[y.buffer])}catch(x){self.postMessage({id:b.id,count:b.count,action:"reject",value:x})}})}return{ready:s,supported:!0,useWorkers:function(m){d(m)},decodeVertexBuffer:function(m,b,_,y,x){l(a,a.exports.meshopt_decodeVertexBuffer,m,b,_,y,a.exports[c[x]])},decodeIndexBuffer:function(m,b,_,y){l(a,a.exports.meshopt_decodeIndexBuffer,m,b,_,y)},decodeIndexSequence:function(m,b,_,y){l(a,a.exports.meshopt_decodeIndexSequence,m,b,_,y)},decodeGltfBuffer:function(m,b,_,y,x,M){l(a,a.exports[h[x]],m,b,_,y,a.exports[c[M]])},decodeGltfBufferAsync:function(m,b,_,y,x){return u.length>0?v(m,b,_,h[y],c[x]):s.then(function(){var M=new Uint8Array(m*b);return l(a,a.exports[h[y]],M,m,b,_,a.exports[c[x]]),M})}}})();var DS=`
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
}`,NS=`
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
}`,Yg=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,Kg=`
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;var OS=`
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
}`,FS=`
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`,US={value:0},la={value:new w},Wo={value:0},_p=new Map,JC=new Le("#fff3c4"),BS=new Le("#c9c2ae"),kS={led:null};function zS(i){let e=new Le("#"+i),t={};return e.getHSL(t,$n),new Le().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,$n)}var Xg=!1;var GS={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function xp(i){let e=i.userData||{},t=e.cv_tipo||"toon",n=e.cv_hex||"888888";if(_p.has(i.name))return _p.get(i.name);let r;if(t==="flama"||t==="luz")r=new an({vertexShader:OS,fragmentShader:FS,transparent:!0,depthWrite:!1,blending:Fo,side:hn,uniforms:{uColor:{value:new Le("#"+n)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:US,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new kt({color:"#"+n}),t==="led"&&(kS.led=r,r.color.copy(BS));else{let a=n==="2B2D33",s=n==="FFF4D6";r=new an({vertexShader:DS,fragmentShader:NS,uniforms:{uColor:{value:new Le("#"+n)},uSol:la,uSombra:{value:new w(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:Wo,...Xg?{uPapel:{value:t==="toon"?GS[n]??.2:0}}:{}},...Xg?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:hn})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=n,_p.set(i.name,r),r}function Ur(i,e,t=null){let n=new lt(i.geometry,t||new an({vertexShader:Yg,fragmentShader:Kg,side:jt,uniforms:{uGrosor:{value:e},uColor:{value:zS(i.material.userData.hex)}}}));return n.raycast=()=>{},t||(n.userData.cvContorno=!0),i.add(n),n}function Ms(i="#a8323e"){return new an({vertexShader:Yg,fragmentShader:Kg,side:jt,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Le(i)}}})}var Jg=i=>typeof i=="number"&&Number.isFinite(i);var qo=1e-6;function $g(i,e,t,n){let r=!1;Jg(n)&&i[1]<n+e&&(i[1]=n+e,r=!0);for(let a=0;a<2;a++){let s=!1;for(let o=0;o<t.length;o++){let l=t[o];if(!l)continue;let c=l.y+l.alto+e-i[1],h=i[1]-(l.y-e);if(!(c>qo)||!(h>qo))continue;let u=i[0]-l.x,f=i[2]-l.z,p,d=0,v=0;if(l.tipo===0){let m=l.hx+e-Math.abs(u),b=l.hz+e-Math.abs(f);if(!(m>qo)||!(b>qo))continue;m<b?(p=m,d=u<0?-1:1):(p=b,v=f<0?-1:1)}else{let m=Math.sqrt(u*u+f*f);if(p=l.r+e-m,!(p>qo))continue;m>1e-9?(d=u/m,v=f/m):d=1}let g=!Jg(n)||l.y-e>=n+e;c<=p&&(c<=h||!g)?i[1]+=c:g&&h<p&&h<c?i[1]-=h:(i[0]+=d*p,i[2]+=v*p),s=r=!0}if(!s)break}return r}var HS=[new w(0,1,0),new w(1,.35,0).normalize(),new w(-.3,.4,1).normalize()],VS=["#vistas",".barra","#pasos","#b-sonido"],jS=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],Zg=["#pasos"];function Qg({camara:i,controles:e,lienzo:t,mallas:n,lejos:r,volver:a,activo:s=()=>!0,libre:o=()=>!0,margen:l=1.25,pegado:c=.028,marco:h=!1,cambio:u=()=>{}}){let f={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function p(){let H=t.getBoundingClientRect();if(!H.width||!H.height)return null;let K=rt=>{let mt=document.querySelector(rt);if(!mt||mt.hidden||mt.closest("[hidden]"))return null;let Mt=mt.getBoundingClientRect(),Ct=H.left+H.width*.3,nn=H.right-H.width*.3;return Mt.width&&Mt.height&&Mt.right>Ct&&Mt.left<nn&&Mt.bottom>H.top&&Mt.top<H.bottom?Mt:null},he=H.top+H.height*.5,N=rt=>(rt.top+rt.bottom)/2,Oe=rt=>{let mt=0,Mt=H.height;for(let Ct of VS){let nn=Zg.includes(Ct);if(nn&&!rt)continue;let mn=K(Ct);mn&&(nn?N(mn)<he:mn.top-H.top<H.height*.5)&&(mt=Math.max(mt,mn.bottom-H.top+6))}for(let Ct of jS){let nn=Zg.includes(Ct);if(nn&&!rt)continue;let mn=K(Ct);mn&&(nn?N(mn)>=he:mn.bottom-H.top>H.height*.5)&&(Mt=Math.min(Mt,mn.top-H.top-6))}return{a:mt,b:Mt}},He=Oe(!0);return He.b-He.a<H.height*.3&&(He=Oe(!1)),He.b-He.a<H.height*.3?{a:0,b:H.height}:He}function d(){let H=t.clientWidth,K=t.clientHeight;if(!(!H||!K)){if(f.a<=.5&&Math.abs(f.b-K)<=.5)i.clearViewOffset(),i.aspect=H/K,f.puesto=!1;else{let he=Math.max(1,f.b-f.a);i.aspect=H/he,i.setViewOffset(H,he,0,-f.a,H,K),f.puesto=!0}f.aspecto=i.aspect,i.updateProjectionMatrix(),u()}}function v(H){if(H-f.t>160){f.t=H;let Oe=p();Oe&&(f.b||(f.a=Oe.a,f.b=Oe.b),f.ta=Oe.a,f.tb=Oe.b)}let K=(Oe,He)=>Math.abs(Oe-He)<.5,he=K(f.a,f.ta)?f.ta:f.a+(f.ta-f.a)*.22,N=K(f.b,f.tb)?f.tb:f.b+(f.tb-f.b)*.22;(he!==f.a||N!==f.b||Math.abs(i.aspect-f.aspecto)>1e-6)&&(f.a=he,f.b=N,d())}function g(){f.a=0,f.b=0,f.t=-1e9,f.puesto&&(i.clearViewOffset(),f.puesto=!1)}let m=new Pr,b=new w,_=new w,y=new w,x=new bt,M={rescates:0,sacadas:0,cajasRotas:0,dobles:0,encuadres:0,agarres:0,selecciones:0},S=!1,C=0,P=0,A=-1e9,U=null,L=null,F=-1/0,j=1/0,X=-1e9,q=null,z=-1/0,W=[0,0,0];e.zoomToCursor=!0,t.addEventListener("pointerdown",H=>{e.enablePan=H.pointerType==="mouse"},{capture:!0});let se=new w(1e9,0,0);function ce(){e.maxDistance=Math.max(e.minDistance*2,r()*l)}function ye(H,K,he){_.subVectors(K,H);let N=_.length();return m.set(H,_.divideScalar(N)),m.near=0,m.far=N,m.intersectObjects(he,!1).length}function J(H=n(),K=i.position){if(!H.length)return!1;for(let he of HS)if(b.copy(K).addScaledVector(he,4),ye(b,K,H)<=ye(K,b,H))return!1;return!0}function le(H=n()){return H.length?(i.getWorldDirection(_),m.set(i.position,_),m.near=0,m.far=c,m.intersectObjects(H,!1).length>0):!1}function pe(){let H=n(),K=new bt,he=new w,N=new Pr,Oe={dentro:null,pegada:null};for(let He of H){if(K.setFromObject(He),K.isEmpty())continue;let rt=K.max.x-K.min.x>.03&&K.max.z-K.min.z>.03;K.getCenter(he),N.set(he.clone().setY(K.max.y+.05),new w(0,-1,0));let mt=N.intersectObject(He,!1)[0];N.set(he.clone().setY(K.min.y-.05),new w(0,1,0));let Mt=N.intersectObject(He,!1)[0];if(mt){if(!Oe.pegada&&rt&&(Oe.pegada={p:[mt.point.x+5e-4,mt.point.y+.012,mt.point.z],t:[mt.point.x,mt.point.y-.2,mt.point.z]}),!Oe.dentro&&Mt&&mt.point.y-Mt.point.y>.004){let Ct=mt.point.clone().lerp(Mt.point,.5);J(H,Ct)&&(Oe.dentro={p:Ct.toArray(),t:[Ct.x+.1,Ct.y-.08,Ct.z+.08]})}if(Oe.dentro&&Oe.pegada)break}}return Oe}let ue=(H,K)=>!!o({clientX:H,clientY:K}),xe=()=>i.position.distanceTo(e.target);function fe(H){if(h&&v(H),U){Be(H);return}if(!S&&H-X>600&&Number.isFinite(e.target.y)&&(j=Math.min(j,e.target.y)),H-A>2e3){A=H,x.makeEmpty();for(let he of n())x.expandByObject(he);x.isEmpty()?F=-1/0:(F=x.min.y,x.expandByScalar(x.getSize(b).length()*.1))}if(!x.isEmpty()&&!(Number.isFinite(x.min.lengthSq())&&Number.isFinite(x.max.lengthSq()))&&(x.makeEmpty(),F=-1/0,M.cajasRotas++),x.isEmpty()||(y.copy(x.min),y.y=Math.max(y.y,Math.min(F,j)),e.target.clamp(y,x.max)),q){let he=null;try{he=q()}catch{}Array.isArray(he)&&(W[0]=i.position.x,W[1]=i.position.y,W[2]=i.position.z,$g(W,Math.max(.012,(i.near||.01)*1.5),he,z)&&(i.position.set(W[0],W[1],W[2]),i.lookAt(e.target),M.sacadas++,u()))}if(S||!s()||H-C<220||(C=H,se.distanceToSquared(i.position)<1e-10&&!P))return;se.copy(i.position);let K=n();Ae()||J(K)||le(K)?++P>=2&&(P=0,M.rescates++,a()):P=0}let Ae=()=>i.position.y<F-1e-4;e.addEventListener("start",()=>{S=!0,U=null,X=performance.now()}),e.addEventListener("end",()=>{S=!1,se.set(1e9,0,0),X=performance.now()});let Pe=new Set,De=null,ee=null;t.addEventListener("pointerdown",H=>{Pe.add(H.pointerId),De=Pe.size===1?{x:H.clientX,y:H.clientY,t:performance.now(),id:H.pointerId}:null,Pe.size>1&&(ee=null)});let de=H=>{Pe.delete(H.pointerId),De?.id===H.pointerId&&(De=null)};t.addEventListener("pointercancel",de),t.addEventListener("pointerup",H=>{let K=De;de(H);let he=performance.now();if(!K||K.id!==H.pointerId||he-K.t>300||Math.hypot(H.clientX-K.x,H.clientY-K.y)>10){ee=null;return}let N=H.pointerType==="mouse";if(ee&&he-ee.t<380&&Math.hypot(H.clientX-ee.x,H.clientY-ee.y)<36){if(ee=null,L?.ocupada())return;if(!N&&k){ge();return}if(!N&&I(H.clientX,H.clientY)){oe(H.clientX,H.clientY);return}let Oe=N?be(H.clientX,H.clientY):null;(Oe||o(H))&&setTimeout(()=>{s()!==!1&&(Oe?Xe(Oe):(M.dobles++,a()))},0);return}ee={x:H.clientX,y:H.clientY,t:he}});let D=20,Q=Ms("#2f7fd0"),T=()=>document.getElementById("b-conocer")?.getAttribute("aria-pressed")==="true",E=(H,K)=>document.elementFromPoint(H,K)===t,I=(H,K)=>!T()&&!ue(H,K),G=null,k=null,Y=new Set;function te(H,K){for(let he=5;he<=D;he+=5)for(let N=0;N<12;N++){let Oe=H+he*Math.cos(N*Math.PI/6),He=K+he*Math.sin(N*Math.PI/6);if(E(Oe,He)&&I(Oe,He))return[Oe,He]}return null}function O(H,K,he,N,Oe=K.timeStamp){let He=new PointerEvent(H,{pointerId:K.pointerId,pointerType:K.pointerType,isPrimary:K.isPrimary,clientX:he,clientY:N,button:K.button,buttons:H==="pointerup"||H==="pointercancel"?0:1,pressure:K.pressure,width:K.width,height:K.height,bubbles:!0,cancelable:!0,composed:!0});Object.defineProperty(He,"timeStamp",{value:Oe}),t.dispatchEvent(He)}let ne=H=>{H.stopImmediatePropagation(),H.cancelable&&H.preventDefault()},me=H=>H.isTrusted&&H.pointerType!=="mouse";function ge(){if(k){for(let H of k.hulls)H.removeFromParent();k=null,u()}}function oe(H,K){let he=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new re((H-he.left)/he.width*2-1,-(K-he.top)/he.height*2+1),i);let N=m.intersectObjects(n(),!1)[0];if(!N)return;ge();let Oe=et(N.object);k={o:Oe,malla:N.object,local:N.object.worldToLocal(N.point.clone()),hulls:[]},Oe.traverse(He=>{He.isMesh&&He.visible&&He.material?.visible!==!1&&He.raycast===lt.prototype.raycast&&k.hulls.push(Ur(He,.0018,Q))});for(let He of k.hulls)He.renderOrder=3;M.selecciones++,u()}function We(){let H=k.malla.localToWorld(k.local.clone()).project(i),K=t.getBoundingClientRect();return H.z>1?null:[K.left+(H.x+1)/2*K.width,K.top+(1-H.y)/2*K.height]}addEventListener("pointerdown",H=>{if(!me(H)||(Y.add(H.pointerId),H.target!==t)||L?.atiende(H))return;if(Y.size>1){if(G&&!G.espera&&!G.movio&&O("pointercancel",G.ev0,G.ev0.clientX+G.dx,G.ev0.clientY+G.dy),G&&(G.espera||!G.movio)){let Oe=G;G=null,O("pointerdown",Oe.ev0,Oe.ev0.clientX,Oe.ev0.clientY)}return}let K=H.clientX,he=H.clientY;if(I(K,he))return;let N=te(K,he);if(N){ne(H),M.agarres++,G={ev0:H,dx:N[0]-K,dy:N[1]-he,espera:!1},O("pointerdown",H,N[0],N[1]);return}k&&(ne(H),G={ev0:H,dx:0,dy:0,espera:!0})},!0),addEventListener("pointermove",H=>{if(!(!G||!me(H)||H.pointerId!==G.ev0.pointerId)){if(ne(H),!G.movio&&Math.hypot(H.clientX-G.ev0.clientX,H.clientY-G.ev0.clientY)>6&&(G.movio=!0),G.espera){if(Math.hypot(H.clientX-G.ev0.clientX,H.clientY-G.ev0.clientY)<=6)return;let K=k&&We();if(!K){G=null;return}G.espera=!1,G.dx=K[0]-G.ev0.clientX,G.dy=K[1]-G.ev0.clientY,M.agarres++,O("pointerdown",G.ev0,K[0],K[1],H.timeStamp)}O("pointermove",H,H.clientX+G.dx,H.clientY+G.dy)}},!0);let Se=H=>{if(!me(H)||(Y.delete(H.pointerId),!G||H.pointerId!==G.ev0.pointerId))return;ne(H);let K=G;if(G=null,K.espera){H.type==="pointerup"&&ge();return}O(H.type,H,H.clientX+K.dx,H.clientY+K.dy)};addEventListener("pointerup",Se,!0),addEventListener("pointercancel",Se,!0);let Ee=new bt,ut=H=>Ee.setFromObject(H).isEmpty()?0:Ee.getSize(b).length();function et(H){Ee.makeEmpty();for(let N of n())Ee.expandByObject(N);let K=Ee.isEmpty()?0:Ee.getSize(b).length(),he=H;for(;he.parent&&!he.parent.isScene;)he=he.parent;if(K&&ut(he)>K*.6)for(he=H;he.parent&&!he.parent.isScene&&ut(he.parent)<K*.3;)he=he.parent;return he}function be(H,K){let he=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new re((H-he.left)/he.width*2-1,-(K-he.top)/he.height*2+1),i);let N=m.intersectObjects(n(),!1)[0];return N?et(N.object):null}function Be(H){let K=U;K.inicio==null&&(K.inicio=H);let he=K.dur?Math.min(1,(H-K.inicio)/K.dur):1,N=1-Math.pow(1-he,3);i.position.lerpVectors(K.p0,K.p,N),e.target.lerpVectors(K.t0,K.t,N),i.lookAt(e.target),he>=1&&(U=null,WS(e)),u()}function Xe(H){let K=Vt({objetos:[H],margen:.8});if(!K)return;let he=Math.max(K.d,e.minDistance*1.02),N=i.position.clone().sub(e.target).normalize();M.encuadres++,wt({p:K.t.clone().addScaledVector(N,he),t:K.t})}function wt(H,K=450){e.dispatchEvent({type:"start"}),e.dispatchEvent({type:"end"}),U={p0:i.position.clone(),t0:e.target.clone(),p:H.p.clone(),t:H.t.clone(),inicio:null,dur:K},u()}function gt(H){let K=t.getBoundingClientRect(),he=1/0,N=1/0,Oe=-1/0,He=-1/0;i.updateMatrixWorld();for(let rt of Ye([H])){$e.copy(rt).project(i);let mt=K.left+($e.x+1)/2*K.width,Mt=K.top+(1-$e.y)/2*K.height;he=Math.min(he,mt),Oe=Math.max(Oe,mt),N=Math.min(N,Mt),He=Math.max(He,Mt)}return[he,N,Oe,He]}let tt=new Ft,$e=new w,Te=new bt;function Ze(H=[]){let K=t.getBoundingClientRect(),he=p()||{a:0,b:K.height};for(let N of H)for(let Oe of document.querySelectorAll(N)){if(Oe.hidden||Oe.closest("[hidden]"))continue;let He=Oe.getBoundingClientRect();!He.width||!He.height||He.bottom<=K.top||He.top>=K.bottom||((He.top+He.bottom)/2<K.top+K.height/2?he.a=Math.max(he.a,He.bottom-K.top+6):he.b=Math.min(he.b,He.top-K.top-6))}return he.b-he.a<K.height*.3?{a:0,b:K.height}:he}let Ye=H=>{let K=[];for(let he of H)if(he&&(Te.setFromObject(he),!Te.isEmpty()))for(let N=0;N<8;N++)K.push(new w(N&1?Te.max.x:Te.min.x,N&2?Te.max.y:Te.min.y,N&4?Te.max.z:Te.min.z));return K};function Vt({objetos:H=n(),dir:K=null,margen:he=.92,evitar:N=[]}={}){let Oe=Ye(H);if(!Oe.length)return null;let He=new bt().setFromPoints(Oe),rt=He.getCenter(new w),mt=K?new w(...K).normalize():i.position.clone().sub(e.target).normalize(),Mt=t.clientWidth,Ct=t.clientHeight,nn=Ze(N),mn=Math.max(1,nn.b-nn.a);tt.fov=i.fov,tt.aspect=Mt/mn,tt.near=.005,tt.far=50,tt.updateProjectionMatrix();let ya=Ti=>{let ai=li=>(tt.position.copy(Ti).addScaledVector(mt,li),tt.lookAt(Ti),tt.updateMatrixWorld(),Oe.every(wn=>($e.copy(wn).project(tt),$e.z<1&&Math.abs($e.x)<=he&&Math.abs($e.y)<=he))),si=.02,oi=20;for(let li=0;li<36;li++){let wn=(si+oi)/2;ai(wn)?oi=wn:si=wn}return ai(oi),oi},qi=rt.clone(),jn=ya(qi);for(let Ti=0;Ti<4;Ti++){let ai=1/0,si=-1/0,oi=1/0,li=-1/0;for(let V of Oe)$e.copy(V).project(tt),ai=Math.min(ai,$e.x),si=Math.max(si,$e.x),oi=Math.min(oi,$e.y),li=Math.max(li,$e.y);let wn=(ai+si)/2,Fs=(oi+li)/2;if(Math.abs(wn)<.01&&Math.abs(Fs)<.01)break;let Us=2*Math.tan(Pn.degToRad(tt.fov)/2)*jn,ml=new w().setFromMatrixColumn(tt.matrixWorld,0),R=new w().setFromMatrixColumn(tt.matrixWorld,1);qi.addScaledVector(ml,wn*Us*tt.aspect/2).addScaledVector(R,Fs*Us/2),jn=ya(qi)}let Tn=h?p()||{a:0,b:Ct}:{a:0,b:Ct},Ma=Math.max(1,Tn.b-Tn.a);if(Math.abs(nn.a-Tn.a)>.5||Math.abs(nn.b-Tn.b)>.5){jn=jn*Ma/mn;let Ti=new w().setFromMatrixColumn(tt.matrixWorld,1),ai=2*Math.tan(Pn.degToRad(i.fov)/2)*jn;qi.addScaledVector(Ti,((nn.a+nn.b)/2-(Tn.a+Tn.b)/2)/Ma*ai)}return jn*1.02>e.maxDistance&&(e.maxDistance=jn*1.05),{p:qi.clone().addScaledVector(mt,jn),t:qi,d:jn}}function zt({objetos:H=n(),evitar:K=[],holgura:he=2}={}){let N=t.getBoundingClientRect(),Oe=Ze(K),He=[];i.updateMatrixWorld();for(let rt of H)if(rt)for(let mt of Ye([rt])){$e.copy(mt).project(i);let Mt=($e.x+1)/2*N.width,Ct=(1-$e.y)/2*N.height;if($e.z>1||Mt<-he||Mt>N.width+he||Ct<Oe.a-he||Ct>Oe.b+he){He.push(rt.name||"(sin nombre)");break}}return He}return ce(),Object.assign(M,{limites:ce,revisar:fe,sinMarco:g,dentro:J,pegada:le,bajoLaMesa:Ae,suelo:()=>F,posesDePrueba:pe,libreEn:ue,distancia:xe,marco:()=>({a:f.a,b:f.b}),medirMarco:p,verTodo:Vt,cortadas:zt,mallas:n,objetoDe:et,objetoEn:be,pantallaDe:gt,ir:wt,viajando:()=>!!U,seleccion:()=>k?.o.name??null,soltarSeleccion:ge,conMano:H=>{L=H},conSolidos:(H,K)=>{q=typeof H=="function"?H:null,z=typeof K=="number"?K:-1/0}})}var t2=new Lr,n2=new w;function WS(i){let e=i.object,t=e.position.clone(),n=i.target.clone(),r=i.enableDamping;i.enableDamping=!1,i.update(),e.position.copy(t),i.target.copy(n),i.update(),e.lookAt(n),i.enableDamping=r}var i2=new Ft;function e0({contenedor:i,camara:e,lienzo:t}){let n=document.createElement("div");n.className="kit-senal",n.hidden=!0,n.setAttribute("aria-hidden","true"),n.innerHTML='<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>',i.appendChild(n);let r=new w,a=[],s=[],o=null,l=null,c=0;function h(v){l=null,cancelAnimationFrame(c),delete n.dataset.viaja,o=v&&v.length?v:null,o||(n.hidden=!0)}function u(v){let g=typeof v=="function"?v():v;if(!g)return null;if(g.getBoundingClientRect){if(g.hidden||g.closest?.("[hidden]"))return null;let m=g.getBoundingClientRect();return m.width||m.height?{x:m.left+m.width/2,y:m.top}:null}return Number.isFinite(g.x)&&Number.isFinite(g.y)?g:null}function f(v,{hacia:g=null,ciclo:m=1700}={}){if(o=null,cancelAnimationFrame(c),l=v?{que:v,hacia:g,ciclo:m,t0:performance.now()}:null,!l){n.hidden=!0,delete n.dataset.viaja;return}n.dataset.viaja=g?"1":"0";let b=()=>{l&&(p(),c=requestAnimationFrame(b))};b()}function p(v=performance.now()){let g=u(l.que),m=l.hacia?u(l.hacia):null;if(!g){n.hidden=!0;return}let b=g.x,_=g.y-6;if(m){let M=(v-l.t0)%l.ciclo/l.ciclo,S=Math.min(1,Math.max(0,(M-.15)/.6)),C=S*S*(3-2*S);b=g.x+(m.x-g.x)*C,_=g.y-6+(m.y-g.y)*C}let y=(n.parentElement||i).getBoundingClientRect(),x=22;b=Math.min(y.right-x,Math.max(y.left+x,b)),_=Math.min(y.bottom-4,Math.max(y.top+50,_)),n.hidden=!1,n.style.left=`${b-y.left}px`,n.style.top=`${_-y.top}px`,n.style.setProperty("--giro","0deg")}function d(){if(l){p();return}if(!o||!e||!t){n.hidden=!0;return}a.length=0;for(let A of o)A.traverse(U=>{var j;let L=U.geometry;if(!L?.attributes?.position)return;L.boundingBox||L.computeBoundingBox();let F=L.boundingBox;if(!F.isEmpty()){U.updateWorldMatrix(!0,!1);for(let X=0;X<8;X++){let q=s[j=a.length]||(s[j]=new w);a.push(q.set(X&1?F.max.x:F.min.x,X&2?F.max.y:F.min.y,X&4?F.max.z:F.min.z).applyMatrix4(U.matrixWorld))}}});if(!a.length){n.hidden=!0;return}let v=t.getBoundingClientRect(),g=(n.parentElement||i).getBoundingClientRect();if(!v.width||!v.height){n.hidden=!0;return}let m=1/0,b=-1/0,_=1/0,y=-1/0,x=0;for(let A of a){if(r.copy(A).project(e),r.z>1){x++;continue}let U=(r.x+1)/2*v.width,L=(1-r.y)/2*v.height;m=Math.min(m,U),b=Math.max(b,U),_=Math.min(_,L),y=Math.max(y,L)}if(x===a.length){n.hidden=!0;return}let M=(m+b)/2,S=Math.max(_-10,(_+y)/2-24),C=0,P=30;if(M<P||M>v.width-P||S<P+26||S>v.height-P){let A=v.width/2,U=v.height/2,L=Math.min(v.width-P,Math.max(P,M)),F=Math.min(v.height-P,Math.max(P+26,S));(L!==M||F!==S+0)&&(C=Math.atan2(S-U,M-A)*180/Math.PI-90),M=L,S=F}n.hidden=!1,n.style.left=`${v.left-g.left+M}px`,n.style.top=`${v.top-g.top+S}px`,n.style.setProperty("--giro",`${C}deg`)}return{apuntar:h,apuntar2D:f,colocar:d,el:n,en2D:()=>!!l}}var qS={girar:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><ellipse class="tenue" cx="120" cy="52" rx="62" ry="20"/><rect class="tenue" x="104" y="20" width="32" height="44" rx="6"/><path d="M52 40c-10 8-10 20 2 28M48 62l6 7 8-5"/><path d="M188 40c10 8 10 20-2 28M192 62l-6 7-8-5"/></svg>',mover:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><circle class="tenue" cx="120" cy="48" r="30"/><path class="tenue" d="M120 18v12M120 66v12M90 48h12M138 48h12"/><path d="M160 20a44 44 0 0 1 0 56M166 68l-7 9-9-6"/><path d="M118 52v-16a5 5 0 0 1 10 0v14l10 3c4 1 6 4 5 8l-3 13h-20l-9-14c-2-4 3-8 7-5z"/></svg>',guia:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><rect class="tenue" x="40" y="14" width="160" height="44" rx="10"/><path class="tenue" d="M56 30h90M56 42h60"/><path d="M120 62v14M112 70l8 9 8-9"/><circle cx="120" cy="88" r="4"/></svg>'};function t0({clave:i,tarjetas:e,pieza:t="una perilla",alCerrar:n}={}){let r=new URLSearchParams(location.search);if(!(r.get("bienvenida")==="1")){if(r.has("captura")||r.get("bienvenida")==="0")return n?.(!1),null;try{if(localStorage.getItem(i))return n?.(!1),null}catch{}}let s=e||[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se mueve con tu mano",texto:`Pon el dedo sobre ${t} y arrástralo: se mueve como en el de verdad.`},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}],o=document.createElement("section");o.className="kit-bienvenida",o.id="bienvenida",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-labelledby","bienvenida-titulo"),o.innerHTML=`<div class="kit-bienvenida-panel"><div id="bienvenida-dibujo"></div><p class="kit-bienvenida-num" id="bienvenida-num"></p>
    <h2 id="bienvenida-titulo"></h2><p class="kit-bienvenida-texto" id="bienvenida-texto"></p>
    <div class="kit-bienvenida-botones"><button type="button" class="boton" id="bienvenida-saltar">Saltar</button>
    <button type="button" class="boton principal" id="bienvenida-sig">Siguiente</button></div></div>`,document.body.appendChild(o);let l=f=>o.querySelector("#"+f),c=0,h=()=>{let f=s[c];l("bienvenida-dibujo").innerHTML=qS[f.dibujo]||"",l("bienvenida-num").textContent=`${c+1} de ${s.length}`,l("bienvenida-titulo").textContent=f.titulo,l("bienvenida-texto").textContent=f.texto,l("bienvenida-sig").textContent=c===s.length-1?"Empezar":"Siguiente",l("bienvenida-saltar").hidden=c===s.length-1},u=f=>{o.remove();try{localStorage.setItem(i,"1")}catch{}n?.(f)};return l("bienvenida-sig").addEventListener("click",()=>{c===s.length-1?u(!0):(c++,h())}),l("bienvenida-saltar").addEventListener("click",()=>u(!1)),o.addEventListener("keydown",f=>{f.key==="Escape"&&u(!1)}),h(),l("bienvenida-sig").focus(),{cerrar:u,el:o}}var Mp="codice-ajustes",Kc=(...i)=>e=>i.includes(e),Jc=i=>typeof i=="boolean",Xo={estiloMano:{grupo:"mano",omision:"holograma",valida:Kc("suave","cristal","holograma"),texto:"suave | cristal | holograma"},vibracion:{grupo:"sonido",omision:!0,valida:Jc,texto:"true | false · vibración corta del cel al tocar, encajar y topar"},volumen:{grupo:"sonido",omision:.6,valida:i=>typeof i=="number"&&i>=0&&i<=1,texto:"número de 0 a 1"},sonidosVetados:{grupo:"sonido",avanzado:!0,omision:[],valida:i=>Array.isArray(i)&&i.length<=200&&i.every(e=>typeof e=="string"&&/^[a-z0-9~][a-z0-9/_.~-]{0,119}$/i.test(e)),texto:"lista (hasta 200) de archivos de sonido, desde interactivos/ y sin .mp3"},calidad:{grupo:"vista",avanzado:!0,omision:"auto",valida:Kc("auto","ligera","media","alta"),texto:"auto | ligera | media | alta · «Forzar calidad» (solo en Avanzadas, regla del 9 dic)"},ciudad:{grupo:"lugar",omision:null,valida:i=>i===null||typeof i=="string"&&/^[a-z0-9-]{1,60}$/.test(i),texto:"null o el id de un lugar de la tabla de lugares del motor de física (solo se recuerda en el aparato)"},altitud:{grupo:"lugar",omision:null,valida:i=>i===null||typeof i=="number"&&i>=-100&&i<=5e3,texto:"null (la de la ciudad) o metros de −100 a 5000 escritos a mano"},letraGrande:{grupo:"vista",omision:!1,valida:Jc,texto:"true | false"},altoContraste:{grupo:"vista",omision:!1,valida:Jc,texto:"true | false"},colores:{grupo:"vista",omision:"normal",valida:Kc("normal","rojo-verde","azul-amarillo"),texto:"normal | rojo-verde | azul-amarillo (qué colores se confunden; los que son contenido, como el pH o la flama, no cambian)"},reducirMovimiento:{grupo:"vista",omision:"auto",valida:Kc("auto","si","no"),texto:"auto (el del sistema) | si | no"},modoClase:{grupo:"clase",omision:!1,valida:Jc,texto:"true | false · «Modo clase / Preparar para proyector»: entre otras cosas quita la mano"}},$c={volumen:"codice-volumen",estiloMano:"cv-manos-estilo"},n0=()=>{try{return typeof localStorage<"u"?localStorage:null}catch{return null}},Ss=i=>Array.isArray(i)?i.slice():i,i0=(i,e)=>JSON.stringify(i)===JSON.stringify(e);function r0(){let i={},e={},t=n0();try{e=JSON.parse(t?.getItem(Mp)||"{}")||{}}catch{e={}}for(let[n,r]of Object.entries(Xo)){let a=e[n];if(n==="modoClase"&&a===void 0&&e.proyector!==void 0&&(a=e.proyector),(a===void 0||!r.valida(a))&&$c[n]&&t)try{let s=t.getItem($c[n]);s!==null&&(a=n==="volumen"?parseFloat(s):s)}catch{}i[n]=a!==void 0&&r.valida(a)?Ss(a):Ss(r.omision)}return i}var zi=r0(),yp=new Set;function XS(){let i=n0();if(i)try{i.setItem(Mp,JSON.stringify({v:1,...zi})),i.setItem($c.volumen,String(zi.volumen)),i.setItem($c.estiloMano,zi.estiloMano)}catch{}}function a0(i,e){for(let t of i)for(let n of yp)if(!n.clave||n.clave===t.clave)try{n.fn({...t,de:e})}catch(r){console.error("ajustes: un oyente falló",r)}}function Yo(i){if(!Xo[i])throw new Error(`ajustes: no existe «${i}». Hay: ${Object.keys(Xo).join(", ")}`);return Ss(zi[i])}function YS(i){let e=[];for(let[t,n]of Object.entries(i||{})){let r=Xo[t];if(!r){console.warn(`ajustes: no existe «${t}»`);continue}if(!r.valida(n)){console.warn(`ajustes: «${t}» no acepta ${JSON.stringify(n)} (${r.texto})`);continue}i0(zi[t],n)||(e.push({clave:t,valor:Ss(n),antes:zi[t]}),zi[t]=Ss(n))}return e.length&&(XS(),a0(e,"aqui")),e.map(t=>t.clave)}var s0=(i,e)=>YS({[i]:e}).length>0;function o0(i,e){let t={fn:i,clave:e};return yp.add(t),()=>yp.delete(t)}typeof window<"u"&&window.addEventListener&&window.addEventListener("storage",i=>{if(i.key!==Mp)return;let e=r0(),t=[];for(let n of Object.keys(Xo))i0(e[n],zi[n])||t.push({clave:n,valor:Ss(e[n]),antes:zi[n]});zi=e,t.length&&a0(t,"otra-pestana")});var Ue=null,xi=null,$o=null,p0=null,Ko=null,Gn=!1,JS=!1,ua=Yo("volumen");var f0=i=>i*i*1.1;function m0(i){ua=Math.min(1,Math.max(0,i)),$o&&$o.gain.setTargetAtTime(f0(ua),Ue.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(ua*100)&&(e.value=String(Math.round(ua*100)))}function $S(i){m0(i),s0("volumen",ua)}o0(i=>m0(i.valor),"volumen");var g0=()=>Gn;function v0(){if(!Ue){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Ue=new i,xi=Ue.createGain(),xi.gain.value=0;let e=Ue.createBiquadFilter(),t=Ue.createBiquadFilter(),n=Ue.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,$o=Ue.createGain(),$o.gain.value=f0(ua),xi.connect(e).connect(t).connect(n).connect($o).connect(Ue.destination);let r=Ue.sampleRate,a=Ue.createBuffer(1,r,r),s=a.getChannelData(0);for(let o=0;o<r;o++)s[o]=Math.random()*2-1;p0=a}Gn=!Gn,Gn&&(Ue.resume?.(),cE()),xi.gain.setTargetAtTime(Gn?1:0,Ue.currentTime,.015),uE();for(let i of Object.keys(Tp))M0(i);return Gn}var b0=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),ZS=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],Zo={},Tp={},Zc={},QS=.2;function eE(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,QS/n):1}var _0={},Jo={};function tE(i){let e=i.getChannelData(0),t=i.sampleRate,n=Math.max(1,Math.round(t*.005)),r=Math.floor(e.length/n),a=new Float32Array(r),s=0;for(let f=0;f<r;f++){let p=0;for(let d=f*n;d<(f+1)*n;d++)p+=e[d]*e[d];a[f]=Math.sqrt(p/n),s=Math.max(s,a[f])}let o=s*.02,l=18,c=[],h=-1,u=0;for(let f=0;f<=r;f++)if(f<r&&a[f]>o)h<0&&(h=f),u=0;else if(h>=0&&(++u>=l||f===r)){let d=f-u+1;(d-h)*.005>=.012&&c.push([Math.max(0,h-1)*.005,(d-h+3)*.005]),h=-1,u=0}return c.length>1?c:null}function nE(i){let e=_0[i];if(!e)return null;let t=Math.floor(Math.random()*(e.length-1));return t>=(Jo[i]??-1)&&Jo[i]!==void 0&&t++,Jo[i]=t%e.length,e[Jo[i]]}var iE=new URL("../",new URL("../../kit/sonido.js",import.meta.url).href),rE="codice-sonidos-elegidos",x0={},aE=i=>i.includes("/")?new URL(i+".mp3",iE):new URL(i+".mp3",b0),sE=i=>x0[i]||y0[i]?.archivo;function oE(){let i={};try{i=JSON.parse(localStorage.getItem(rE)||"{}")||{}}catch{}return fetch(new URL("elecciones.json",b0)).then(e=>e.ok?e.json():{}).catch(()=>({})).then(e=>{x0={...e.elecciones||{},...i}})}var l0=!1,lE=null;function c0(i){return!i||Zo[i]||Sp[i]?Sp[i]:Sp[i]=fetch(aE(i)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Ue.decodeAudioData(e,t,n))).then(e=>{Zo[i]=e,Zc[i]=eE(e);let t=tE(e);t&&(_0[i]=t),(window.__sonidosReales||(window.__sonidosReales=[])).push(i);for(let n of Object.keys(Tp))M0(n)}).catch(()=>{})}var Sp={};function cE(){if(!(l0||!Ue)){l0=!0;for(let i of ZS)c0(i);(lE=oE()).then(()=>{for(let i of Object.keys(y0))c0(sE(i))})}}var y0={};function pr(i,{gan:e=1,tono:t=1,desde:n=0,dur:r=0,cuando:a=0,toma:s=!1}={}){let o=Zo[i];if(!o)return!1;if(Br>=S0)return!0;e*=Zc[i]||1;let l=Ue.currentTime+a,c=Ue.createBufferSource(),h=Ue.createGain();c.buffer=o,c.playbackRate.value=t,Br++,c.onended=()=>{Br--};let u=s?nE(i):null;if(u){let f=u[1]/t;return h.gain.setValueAtTime(e,l),h.gain.setValueAtTime(e,l+Math.max(0,f-.012)),h.gain.linearRampToValueAtTime(1e-4,l+f),c.connect(h).connect(xi),c.start(l,u[0],u[1]+.01),(window.__tomas||(window.__tomas=[])).push(`${i}#${Jo[i]}`),!0}return r?(h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(e,l+.04),h.gain.setValueAtTime(e,l+r-.08),h.gain.linearRampToValueAtTime(1e-4,l+r)):h.gain.value=e,c.connect(h).connect(xi),r?c.start(l,n,r+.02):c.start(l,n),!0}function M0(i){let e=Tp[i];if(!e||!Ue)return;let t=Gn&&e.on&&Zo[i];if(t&&!e.nodo){let n=Ue.createBufferSource(),r=Ue.createGain(),a=Zo[i];n.buffer=a,n.loop=!0,n.loopStart=.15,n.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,Ue.currentTime),r.gain.setTargetAtTime(e.vol*.6*(Zc[i]||1),Ue.currentTime,.12),n.connect(r).connect(xi),n.start(0,.15),e.nodo={f:n,g:r},yn("bucle:"+i)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(Zc[i]||1),Ue.currentTime,.12);else if(!t&&e.nodo){let{f:n,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,Ue.currentTime,.08),n.stop(Ue.currentTime+.5)}}function yn(i){(window.__sonidos||(window.__sonidos=[])).push(i)}var S0=8,h0={},Br=0;function hE(i,e){let t=performance.now();return t-(h0[i]??-1e9)<e?!1:(h0[i]=t,!0)}function pn(i,{f:e=2e3,q:t=3,dur:n=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=Ue.createBufferSource(),o=Ue.createBiquadFilter(),l=Ue.createGain();s.buffer=p0,o.type=a,o.frequency.value=e,o.Q.value=t,l.gain.setValueAtTime(r,i),l.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(o).connect(l).connect(xi),Br++,s.onended=()=>{Br--},s.start(i,Math.random()*.5,n+.02)}function ca(i,{f:e=800,dur:t=.06,gan:n=.2,forma:r="sine"}={}){let a=Ue.createOscillator(),s=Ue.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(n,i),s.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(s).connect(xi),Br++,a.onended=()=>{Br--},a.start(i),a.stop(i+t+.02)}var In=(i,e=90)=>Gn&&Ue&&Ue.state!=="closed"&&Br<S0&&hE(i,e),Qt={revolver(){if(!In("revolver",150)||(yn("revolver"),pr("clic",{gan:.8,tono:.8})))return;let i=Ue.currentTime;pn(i,{f:2600,q:5,dur:.025,gan:.55}),ca(i,{f:950,dur:.045,gan:.18,forma:"triangle"}),pn(i+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(i=.5){if(!In("trinquete",45)||(yn("trinquete"),pr("perilla",{gan:.2+.25*Math.min(1,i),tono:.92+Math.random()*.16})))return;let e=Ue.currentTime;pn(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,i)})},interruptor(){if(!In("interruptor",90)||(yn("interruptor"),pr("interruptor",{gan:.8})))return;let i=Ue.currentTime;pn(i,{f:1800,q:2,dur:.02,gan:.5}),ca(i,{f:180,dur:.05,gan:.25}),pn(i+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!In("pinza",120)||(yn("pinza"),pr("clic",{gan:.6,tono:1.15})))return;let i=Ue.currentTime;pn(i,{f:3e3,q:4,dur:.02,gan:.5}),ca(i,{f:1250,dur:.07,gan:.12,forma:"triangle"}),pn(i+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!In("vidrio",200)||(yn("vidrio"),pr("vidrio",{gan:.6})))return;let i=Ue.currentTime;pn(i,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,n]of[[2390,.06,.35],[3710,.035,.25]])ca(i+.003,{f:e,dur:n,gan:t});pn(i+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!In("crujido",500))return;yn("crujido");let i=Ue.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;pn(i+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}ca(i,{f:2400,dur:.18,gan:.03})},pesa(){if(!In("pesa",90)||(yn("pesa"),pr("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let i=Ue.currentTime;pn(i,{f:1500,q:4,dur:.018,gan:.45}),ca(i,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(i=.6){if(!In("tope",120))return;yn("tope");let e=Ue.currentTime;pn(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,i),tipo:"lowpass"}),ca(e,{f:140,dur:.07,gan:.2*Math.min(1,i)})},gota(i=.5){if(!In("gota",70))return;yn("gota");let e=Ue.currentTime,t=Ue.createOscillator(),n=Ue.createGain(),r=900+900*i;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.18,e+.005),n.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(n).connect(xi),t.start(e),t.stop(e+.09)},verter(i=.5){if(!In("verter",100)||(yn("verter"),pr("agua",{gan:.25+.35*Math.min(1,i),desde:.3+Math.random()*1.6,dur:.32})))return;let e=Ue.currentTime,t=Math.min(1,i);pn(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!In("hervor",250))return;yn("hervor");let i=Ue.currentTime;for(let e=0;e<3;e++)pn(i+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(In("servir",1200)&&(yn("servir"),!pr("agua",{gan:.6,desde:.25,dur:1.4})))for(let i=0;i<6;i++)pn(Ue.currentTime+i*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!In("vertido",400))return;yn("vertido");let i=Ue.currentTime;pn(i,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function uE(){if(!Ue)return;let i=Gn&&JS;if(i&&!Ko){let e=Ue.createOscillator(),t=Ue.createOscillator(),n=Ue.createBiquadFilter(),r=Ue.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,n.type="lowpass",n.frequency.value=420,r.gain.setValueAtTime(0,Ue.currentTime),r.gain.linearRampToValueAtTime(.012,Ue.currentTime+.3),e.connect(n),t.connect(n),n.connect(r).connect(xi),e.start(),t.start(),Ko={o:e,o2:t,g:r},yn("zumbido")}else if(!i&&Ko){let e=Ko,t=Ue.currentTime;Ko=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function kr(i=10){if(Yo("vibracion")!==!1){(window.__vibraciones||(window.__vibraciones=[])).push(i);try{navigator.vibrate?.(i)}catch{}}}var Es=!1,u0=0;function ha(i){Es=i,clearTimeout(u0),i&&(u0=setTimeout(()=>ha(!1),6e3)),Ep()}function Ep(){let i=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!i||!e)return;let t=Gn&&Es&&!i.hidden;if(e.hidden=!t,!t)return;let n=i.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,n.right-r)))}px`}function d0(){let i=document.getElementById("b-sonido");if(!i||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),n=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",n.type="range",n.id="volumen",n.min="0",n.max="100",n.step="5",n.value=String(Math.round(ua*100)),n.setAttribute("aria-label","Volumen del sonido"),n.addEventListener("input",()=>{$S(+n.value/100),ha(!0)}),n.addEventListener("change",()=>{In("prueba-volumen",250)&&pr("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>i.click()),e.append(t,n,r),i.after(e),i.addEventListener("click",a=>{if(Gn&&!Es){a.stopImmediatePropagation(),a.preventDefault(),ha(!0);return}if(Gn&&Es){ha(!1);return}setTimeout(()=>ha(Gn),0)},!0),addEventListener("pointerdown",a=>{let s=a.target;Es&&!e.contains(s)&&!i.contains(s)&&ha(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&Es&&ha(!1)}),new MutationObserver(Ep).observe(i,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",Ep)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d0):d0());var E0={abs:Math.abs,min:Math.min,max:Math.max,piso:(i,e=1)=>Math.floor(i/e+1e-9)*e,limitar:(i,e,t)=>Math.min(t,Math.max(e,i))},dE=new Set(["y","o","no"]),T0="A-Za-z_áéíóúñÁÉÍÓÚÑ",wp=`\\w${T0.slice(7)}`,pE=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${wp}])|(?![${wp}.]))|([${T0}\\d][${wp}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`,"y");function fE(i){let e=[],t=pE,n,r=0;for(i=i.trim();r<i.length;){if(t.lastIndex=r,n=t.exec(i),!n||n[0].length===0)return null;for(n[1]!==void 0?e.push({n:+n[1]}):n[2]!==void 0?e.push(dE.has(n[2])?{p:n[2]}:{id:n[2]}):e.push({op:n[3]==="−"?"-":n[3]==="×"?"*":n[3]}),r=t.lastIndex;r<i.length&&/\s/.test(i[r]);)r++}return e}function Ap(i){if(typeof i!="string")return null;let e=fE(i);if(!e||!e.length)return null;let t=0,n=!1,r=()=>e[t],a=(g,m)=>e[t]&&e[t][g]===m;function s(){let g=o();for(;a("p","o");){t++;let m=o(),b=g;g=_=>b(_)||m(_)}return g}function o(){let g=l();for(;a("p","y");){t++;let m=l(),b=g;g=_=>b(_)&&m(_)}return g}function l(){let g=c();if(!a("id","durante"))return g;t++;let m=e[t++],b=m?.id&&/^(\d+(?:\.\d+)?)s$/.exec(m.id);if(b)m={n:+b[1]};else{if(!m||m.n===void 0||!a("id","s"))throw 0;t++}n=!0;let _=null;return y=>{let x=y.__t??globalThis.performance.now();return g(y)?(_??(_=x),x-_>=m.n*1e3):(_=null,!1)}}function c(){if(a("p","no")){t++;let g=c();return m=>!g(m)}return h()}function h(){let g=f(),m=r();if(a("id","entre")){t++;let b=f();if(!a("p","y"))throw 0;t++;let _=f();return y=>{let x=g(y);return x>=b(y)-1e-9&&x<=_(y)+1e-9}}if(m&&["==","!=","<",">","<=",">="].includes(m.op)){t++;let b=f(),_=m.op,y=u();if(y&&(_==="=="||_==="!="))return _==="=="?M=>Math.abs(g(M)-b(M))<=y(M)+1e-9:M=>Math.abs(g(M)-b(M))>y(M)+1e-9;if(y)throw 0;let x=(M,S)=>typeof M=="number"&&typeof S=="number"?Math.abs(M-S)<1e-9:M===S;return{"==":M=>x(g(M),b(M)),"!=":M=>!x(g(M),b(M)),"<":M=>g(M)<b(M)-1e-9,">":M=>g(M)>b(M)+1e-9,"<=":M=>g(M)<=b(M)+1e-9,">=":M=>g(M)>=b(M)-1e-9}[_]}return g}function u(){if(a("op","±"))return t++,f();if(a("op","(")&&e[t+1]?.op==="±"){t+=2;let g=f();if(!a("op",")"))throw 0;return t++,g}return null}function f(){let g=p();for(;a("op","+")||a("op","-");){let m=e[t++].op,b=p(),_=g;g=m==="+"?y=>_(y)+b(y):y=>_(y)-b(y)}return g}function p(){let g=d();for(;a("op","*")||a("op","/");){let m=e[t++].op,b=d(),_=g;g=m==="*"?y=>_(y)*b(y):y=>_(y)/b(y)}return g}function d(){if(a("op","-")){t++;let g=d();return m=>-g(m)}return v()}function v(){let g=e[t++];if(!g)throw 0;if(g.n!==void 0)return()=>g.n;if(g.op==="("){let m=s();if(!a("op",")"))throw 0;return t++,m}if(g.id!==void 0){if(a("op","(")&&E0[g.id]){let b=E0[g.id];t++;let _=[];if(!a("op",")"))for(_.push(s());a("op",",");)t++,_.push(s());if(!a("op",")"))throw 0;return t++,y=>b(..._.map(x=>x(y)))}let m=g.id;return m==="verdadero"||m==="true"?()=>!0:m==="falso"||m==="false"?()=>!1:m==="null"||m==="nulo"?()=>null:b=>m in b?b[m]:m}throw 0}try{let g=s();return t!==e.length?null:(g.durante=n,g)}catch{return null}}var Rp=["secundaria","prepa","examen"],mE=["id","nombre","modelo","variables","partes","controles","guia","cuidado","errores","resultado","prueba"];async function A0(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`No se pudo leer ${i} (${t.status})`);return bE(await t.json(),e)}function w0(i){let e=i.split(/[.:;]/)[0].trim().split(/\s+/);return e.length>5?`${e.slice(0,5).join(" ")}…`:e.join(" ")}var gE=(i="")=>/±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(i)?.[1]||"";function vE(){let i=typeof location<"u"?new URLSearchParams(location.search).get("nivel"):null;return Rp.includes(i)?i:"secundaria"}function bE(i,{hechos:e={},formulas:t={},cuando:n={},nivel:r=vE()}={}){let a=mE.filter(S=>!(S in i)),s=[],o=Rp.indexOf(r),l=S=>Rp.indexOf(S.nivel||"secundaria")<=o,c=Object.fromEntries((i.variables||[]).map(S=>[S.id,S.inicial])),h=(i.derivadas||[]).map(S=>{let C=t[S.id]||Ap(S.formula);return!C&&S.la_calcula!=="pagina"&&s.push(`derivada ${S.id}: ${S.formula}`),[S.id,C]});function u(S){let C={...S};for(let[P,A]of h)A&&(C[P]=A(C));return C}let f=(S,C,P,A)=>{if(P)return P;let U=Ap(C);if(!U)return s.push(`${A} ${S}: ${C}`),null;let L=F=>!!U(u(F));return L.durante=U.durante,L},p=Object.fromEntries((i.controles||[]).map(S=>[S.nodo,S.id])),d=(S,C,P)=>{let A=S.id||`${P}${C+1}`,U=f(A,S.se_cumple,e[A],"paso"),L=(S.textos||[]).map((q,z)=>({f:f(`${A}.textos${z+1}`,q.si,null,"texto"),texto:q.texto})).filter(q=>q.f),F=S.pide_respuesta,j=typeof F=="object"&&F?F:{},X=F?{variable:j.variable||"respuesta",unidad:j.unidad??gE(S.se_cumple),etiqueta:j.etiqueta||S.titulo||w0(S.texto),opciones:j.opciones||S.opciones||null,boton:j.boton||null}:null;return{id:A,titulo:S.titulo||w0(S.texto),corto:S.corto,apunta:S.apunta||null,texto:L.length?q=>L.find(z=>z.f(q))?.texto??S.texto:S.texto,control:S.control||(S.apunta?p[S.apunta]||S.apunta:null),hecho:U||(()=>!1),manual:!U,cadaCuadro:!!U?.durante,pide:X}},v=(i.errores||[]).map(S=>({...S,cuenta:S.cuenta_como_error!==!1,f:S.en_esta_pagina===!1?null:f(S.id,S.cuando,n[S.id],"error")})),g=(i.prueba?.retos||[]).filter(l).map(S=>({...S,arranque:S.arranque||{},condiciones:(S.condiciones||[]).map((C,P)=>{let A=typeof C=="string",U=A?C:C.texto,L=!A&&C.se_cumple?f(`${S.id}.${P+1}`,C.se_cumple,null,"reto"):null;return{...A?{}:C,texto:U,f:L,manual:!L}})})),m=(i.guia||[]).map((S,C)=>d(S,C,"paso")),b={antes:(i.cuidado?.antes||[]).map((S,C)=>d(S,C,"antes")),despues:(i.cuidado?.despues||[]).map((S,C)=>d(S,C,"despues")),seguridad:i.cuidado?.seguridad||[]},_=Object.fromEntries([...b.antes,...m,...b.despues].map(S=>[S.id,S])),y=i.orden_guiame||null;for(let S of y||[])_[S]||a.push(`orden_guiame: ${S}`);let{nota:x,...M}=i.arranque_guia||{};return{datos:i,faltan:a,sinEntender:s,id:i.id,nombre:i.nombre,corto:i.nombre_corto||i.nombre,inicial:c,derivar:u,fichas:Object.fromEntries((i.partes||[]).map(S=>[S.nodo,[S.nombre,S.para_que,S.como,S.error]])),orden:(i.partes||[]).map(S=>S.nodo),alias:Object.fromEntries((i.partes||[]).flatMap(S=>(S.otros_nodos||[]).map(C=>[C,S.nodo]))),controles:i.controles||[],controlDe:p,pasos:m,cuidado:b,guiame:y?y.filter(S=>_[S]).map(S=>_[S]):m,arranqueGuia:M,errores:v,resumenErrores:v.filter(S=>S.cuenta).map(S=>[S.id,S.etiqueta||S.id]),preguntas:(i.prueba?.preguntas||[]).filter(l).map(S=>[S.pregunta,S.opciones,S.correcta,S.porque]),retos:g,resultado:i.resultado||{},niveles:i.niveles||{}}}var Qn=i=>document.getElementById(i),Pp=()=>innerWidth<600,zr=i=>!!i&&!i.hidden&&i.getClientRects().length>0,Qo={guia:0,conocer:0,avisos:0},Qc=()=>{let i=Qn("pasos");return zr(i)&&!i.classList.contains("minimizada")},eh=()=>zr(Qn("conocer-banda"))||Qn("b-conocer")?.getAttribute("aria-pressed")==="true";function R0(){let i=Qn("pasos");!Pp()||!Qc()||!Qn("pasos-pastilla")||(i.classList.add("minimizada"),Qo.guia++)}function _E(){if(!Pp()||!eh())return;let i=Qn("b-conocer");i?.getAttribute("aria-pressed")==="true"?(i.click(),Qo.conocer++):zr(Qn("ficha"))&&(Qn("ficha").hidden=!0,Qo.conocer++)}var xE="button, summary, input, select, output, [role=status], [role=slider], [role=toolbar], .lectura, .estado, .barra-estado";function Cp(i){if(!Pp()||!zr(i)||i.closest(".portada, dialog, .cajon"))return;let e=i.offsetParent;if(!e)return;i.style.top="";let t=e.getBoundingClientRect(),n=i.getBoundingClientRect(),r=[...e.querySelectorAll(xE)].filter(o=>!i.contains(o)&&!o.closest(".aviso")&&zr(o)&&!o.closest("[hidden]")).map(o=>o.getBoundingClientRect()).filter(o=>o.width>0&&o.height>0&&o.right>n.left&&o.left<n.right),a=o=>r.some(l=>l.bottom>o-4&&l.top<o+n.height+4);if(!a(n.top))return;let s=t.bottom-n.height-8;for(let o=8;o<=t.height;o+=8)for(let l of[n.top+o,n.top-o])if(!(l<t.top+4||l>s||a(l))){i.style.top=`${Math.round(l-t.top)}px`,Qo.avisos++;return}}var C0=!1;function yE(){if(C0||typeof document>"u"||/[?&]paneles=no\b/.test(location.search))return;C0=!0,window.__paneles=Qo,document.addEventListener("scroll",e=>{let t=e.target;if(!t||!t.classList||!t.classList.contains("cajon-panel"))return;let n=t.querySelector(":scope > .cerrar");n&&(n.style.top=`${t.scrollTop+12}px`)},!0);let i=()=>{let e=Qn("pasos"),t=Qn("conocer-banda"),n=Qn("ficha"),r={guia:Qc(),conocer:eh(),ficha:zr(n)},a=()=>{let l={guia:Qc(),conocer:eh(),ficha:zr(n)};l.guia&&!r.guia?_E():(l.conocer&&!r.conocer||l.ficha&&!r.ficha||l.guia&&(l.conocer||l.ficha))&&R0(),r={guia:Qc(),conocer:eh(),ficha:zr(n)}},s=new MutationObserver(a);for(let l of[e,t,n,Qn("b-conocer")])l&&s.observe(l,{attributes:!0,attributeFilter:["hidden","class","aria-pressed"]});let o=l=>{l.__paneles||(l.__paneles=!0,new MutationObserver(()=>Cp(l)).observe(l,{attributes:!0,attributeFilter:["hidden"],childList:!0,characterData:!0,subtree:!0}),Cp(l))};document.querySelectorAll(".aviso").forEach(o),new MutationObserver(l=>{for(let c of l)for(let h of c.addedNodes)h.nodeType===1&&(h.matches?.(".aviso")&&o(h),h.querySelectorAll?.(".aviso").forEach(o))}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("resize",()=>{a(),document.querySelectorAll(".aviso").forEach(Cp)}),a()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}yE();var ME=(i,e,t)=>i.x0<e.x1+t&&i.x1>e.x0-t&&i.y0<e.y1+t&&i.y1>e.y0-t;function P0(i,{zona:e,primero:t=[],sep:n=4,margen:r=3,lugares:a=null}={}){let s=e||{x0:-1/0,y0:-1/0,x1:1/0,y1:1/0},o=d=>t.includes(d.id),l=[...i].sort((d,v)=>o(v)-o(d)||d.x-v.x||d.y-v.y),c=d=>[d.y+n,d.y-n-d.h,d.y+n+d.h+2,d.y-n-2*d.h-2].map(v=>({x:d.x-d.w/2,y:v})),h=d=>(a||c)(d).map((v,g)=>{let m=Math.min(Math.max(v.x,s.x0),Math.max(s.x0,s.x1-d.w));return{x:m,y:v.y,lugar:g,x0:m,y0:v.y,x1:m+d.w,y1:v.y+d.h}}),u=[],f={},p=!1;for(let d of l){let v=h(d),g=v.filter(b=>b.y0>=s.y0&&b.y1<=s.y1),m=(g.length?g:v).find(b=>u.every(_=>!ME(b,_,r)));if(m)u.push(m),f[d.id]={x:m.x,y:m.y,lugar:m.lugar};else if(o(d)){let b=g[0]||v[0];u.push(b),f[d.id]={x:b.x,y:b.y,lugar:b.lugar},p=!0}else f[d.id]=null,p=!0}if(p)for(let d of i)o(d)||(f[d.id]=null);return f}var L0=!1;function SE({cada:i=120}={}){if(L0||typeof document>"u"||/[?&]rotulos=no\b/.test(location.search))return;L0=!0;let e=document.createElement("style");e.textContent=".rotulo.kit-encimado { visibility: hidden !important; }",document.head.append(e);let t=null,n=0;addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,t:performance.now()}},!0);let r=window.__rotulos={vistos:0,corridos:0,escondidos:0};function a(s){if(requestAnimationFrame(a),s-n<i)return;n=s;let o=document.getElementById("rotulos");if(!o||o.hidden||!o.getClientRects().length)return;let l=o.getBoundingClientRect(),c=[],h=new Map,u=0;for(let d of o.querySelectorAll(".rotulo")){if(d.hidden||d.style.display==="none"){d.classList.remove("kit-encimado");continue}let v=d.getBoundingClientRect();if(!v.width||!v.height)continue;let g=d.__kx||0,m=d.__ky||0,b="r"+u++;c.push({id:b,x:v.left-g+v.width/2,y:v.top-m,w:v.width,h:v.height}),h.set(b,d)}if(r.vistos=c.length,r.corridos=0,r.escondidos=0,!c.length)return;let f=[];for(let d of c)h.get(d.id).matches(".elegida, .del-paso, [data-elegida]")&&f.push(d.id);if(t&&s-t.t<4e3){let d=null,v=90;for(let g of c){let m=Math.hypot(g.x-t.x,g.y-20-t.y);m<v&&(v=m,d=g.id)}d&&!f.includes(d)&&f.push(d)}let p=P0(c,{zona:{x0:l.left+2,y0:l.top,x1:l.right-2,y1:l.bottom},primero:f,margen:2,lugares:d=>[0,1,2,3].map(v=>({x:d.x-d.w/2,y:d.y+v*(d.h+3)}))});for(let d of c){let v=h.get(d.id),g=p[d.id];if(v.classList.toggle("kit-encimado",!g),!g){r.escondidos++;continue}let m=Math.round(g.x-(d.x-d.w/2)),b=Math.round(g.y-d.y);(m||b)&&r.corridos++,(m!==(v.__kx||0)||b!==(v.__ky||0))&&(v.__kx=m,v.__ky=b,v.style.translate=m||b?`${m}px ${b}px`:"")}}requestAnimationFrame(a)}SE();var Gi=i=>document.getElementById(i),I0=(i,e,t)=>Math.min(t,Math.max(e,i));function D0(i){Gi("ficha-titulo").textContent=i[0],Gi("ficha-sirve").textContent=i[1],Gi("ficha-uso").textContent=i[2],Gi("ficha-error").textContent=i[3],Gi("ficha").hidden=!1}function N0({partes:i,parteDe:e,parteEn:t,camara:n,lienzo:r,escena:a,zonaLibre:s,titulo:o,activo:l=()=>!0,cambio:c=()=>{},grosor:h=.0015}){let u=Ms(),f=new Ar({color:u.uniforms.uColor.value}),p=null,d={nombre:null,t:0,i:0,f:.4};function v(y){if(p?.nombre===y)return;g();let x=i[y];if(!x)return;let M=[];x.traverse(A=>{A.isMesh&&A.material.userData?.tipo&&e(A)===y&&M.push(A)});let S=[],C=new Map;for(let A of M){if(A.material.userData.tipo==="vidrio"){let U=new $r(new Ja(A.geometry,30),f);U.renderOrder=3,A.add(U),S.push(U)}else{let U=Ur(A,h,u);U.renderOrder=3,S.push(U)}if(A.material.isShaderMaterial){if(!C.has(A.material)){let U=A.material.clone();U.uniforms.uSol=la,U.uniforms.uAtenuar={value:0},C.set(A.material,U)}A.userData.materialOriginal=A.material,A.material=C.get(A.material)}}let P=[];x.traverse(A=>{A.userData?.cvJunta&&A.material.uniforms?.uElegida&&e(A)===y&&(A.material.uniforms.uElegida.value=1,P.push(A))}),p={nombre:y,base:M,extras:S,juntas:P},Gi("etiqueta").textContent=o(y),c()}function g(){if(p){for(let y of p.extras)y.parent?.remove(y),y.isLineSegments&&y.geometry.dispose();for(let y of p.juntas)y.material.uniforms.uElegida.value=0;for(let y of p.base)y.userData.materialOriginal&&(y.material.dispose(),y.material=y.userData.materialOriginal,delete y.userData.materialOriginal);p=null,Gi("etiqueta").hidden=!0,Gi("etiqueta-linea").toggleAttribute("hidden",!0)}}function m(y,x){let M=1/0,S=1/0,C=-1/0,P=-1/0;for(let A=0;A<8;A++){let U=new w(A&1?y.max.x:y.min.x,A&2?y.max.y:y.min.y,A&4?y.max.z:y.min.z).project(n),L=(U.x+1)/2*x.width,F=(1-U.y)/2*x.height;M=Math.min(M,L),C=Math.max(C,L),S=Math.min(S,F),P=Math.max(P,F)}return{x0:M,y0:S,x1:C,y1:P}}function b(){let y=new bt;for(let x of p.base)y.expandByObject(x);return y}function _(){let y=Gi("etiqueta"),x=Gi("etiqueta-linea");if(!p||!l()){y.hidden=!0,x.toggleAttribute("hidden",!0);return}let M=b(),S=M.getCenter(new w).project(n),{r:C,arriba:P,abajo:A}=s(),U=a.getBoundingClientRect(),L=(S.x+1)/2*C.width,F=(1-S.y)/2*C.height;if(S.z>1||L<0||L>C.width||F<0||F>C.height){y.hidden=!0,x.toggleAttribute("hidden",!0);return}y.hidden=!1,x.toggleAttribute("hidden",!1);let j=y.offsetWidth,X=y.offsetHeight,q=8,z=26,W=m(M,C),se=(De,ee)=>De+d.f*(ee-De),ce=[{lx:W.x1+z+j/2,ly:F,aire:C.width-q-(W.x1+z+j),dx:se(L,W.x1),dy:F},{lx:W.x0-z-j/2,ly:F,aire:W.x0-z-j-q,dx:se(L,W.x0),dy:F},{lx:L,ly:W.y0-z-X/2,aire:W.y0-z-X-P,dx:L,dy:se(F,W.y0)},{lx:L,ly:W.y1+z+X/2,aire:A-(W.y1+z+X),dx:L,dy:se(F,W.y1)}],ye=De=>[I0(De.lx,j/2+q,C.width-j/2-q),I0(De.ly,P+X/2,Math.max(P+X/2,A-X/2))],J=performance.now();if(d.nombre!==p.nombre||J-d.t>250){let De=k=>{let[Y,te]=ye(k);return[-.4,0,.4].every(O=>!t({clientX:C.left+Y+O*j,clientY:C.top+te}))},ee=(k,Y)=>Y.aire>k.aire?Y:k,de=ce.map((k,Y)=>({q:k,i:Y})).filter(k=>k.q.aire>=0),D=de.filter(k=>De(k.q)),Q=k=>k.find(Y=>Y.i<2)||(k.length?k.reduce((Y,te)=>ee(Y.q,te.q)===te.q?te:Y):null),T=Q(D)||Q(de);d.i=T?T.i:ce.indexOf(ee(ee(ce[0],ce[1]),ee(ce[2],ce[3])));let E=ce[d.i],I=d.i===0?W.x1:d.i===1?W.x0:L,G=d.i<2?F:d.i===2?W.y0:W.y1;d.f=[.4,.6,.2,0,.8].find(k=>t({clientX:C.left+L+k*(I-L),clientY:C.top+F+k*(G-F)})===p.nombre)??.4,d.nombre=p.nombre,d.t=J,ce[d.i]={...E,dx:L+d.f*(I-L),dy:F+d.f*(G-F)}}let le=ce[d.i],[pe,ue]=ye(le);y.dataset.lado=String(ce.indexOf(le));let xe=C.left-U.left,fe=C.top-U.top;y.style.left=`${xe+pe}px`,y.style.top=`${fe+ue}px`;let Ae=x.querySelector("line"),Pe=x.querySelector("circle");Ae.setAttribute("x1",String(pe)),Ae.setAttribute("y1",String(ue)),Ae.setAttribute("x2",String(le.dx)),Ae.setAttribute("y2",String(le.dy)),Pe.setAttribute("cx",le.dx),Pe.setAttribute("cy",le.dy)}return{seleccionar:v,quitar:g,colocar:_,caja:b,rectPantalla:m,material:u,actual:()=>p}}function Lp(i){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(i).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function Ts(i,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let n=document.createElement("p");n.className="kit-respuesta-nota",n.setAttribute("role","alert"),n.hidden=!0;let r=u=>{n.textContent=u||"",n.hidden=!u},a=u=>{let f=e(u);return typeof f=="string"?r(f):f!==!1&&(r(""),t.reset()),f};if(i.opciones?.length){let u=document.createElement("div");u.className="kit-respuesta-ops",u.setAttribute("role","group"),u.setAttribute("aria-label",i.etiqueta);for(let f of i.opciones){let p=document.createElement("button");p.type="button",p.className="boton",p.textContent=String(f),p.dataset.valor=String(f),p.addEventListener("click",()=>a(f)),u.append(p)}return t.append(u,n),t.addEventListener("submit",f=>f.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let o=document.createElement("span");o.className="kit-respuesta-etiqueta",o.textContent=i.etiqueta;let l=document.createElement("input");l.type="text",l.inputMode="decimal",l.autocomplete="off",l.placeholder="0.0",l.setAttribute("aria-label",i.unidad?`${i.etiqueta} en ${i.unidad}`:i.etiqueta),l.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=i.unidad||"",s.append(o,l,c);let h=document.createElement("button");return h.type="submit",h.className="boton principal",h.textContent=i.boton||"Responder",t.append(s,h,n),t.addEventListener("submit",u=>{u.preventDefault();let f=Lp(l.value);if(!Number.isFinite(f)){r(`Escribe el número${i.unidad?` en ${i.unidad}`:""}, por ejemplo 12.4`),l.focus();return}a(f)}),t}var Gr=i=>document.getElementById(i),O0=(i,e)=>typeof i?.texto=="function"?i.texto(e):i?.texto??"";function F0({pasos:i,sesion:e,listo:t,alListo:n,alCambiarPaso:r,responder:a,arranque:s,aplicar:o}){let l={activa:!1,paso:0,marcados:0,usado:{}};function c(p){l.activa=p,l.paso=0,l.marcados=0,l.usado={};let d=Gr("paso-acciones");d&&(d.dataset.paso=""),p&&o&&o({...s||{}})}function h(p){if(!l.activa)return;for(;l.paso<i.length&&i[l.paso].hecho(p);)l.paso++;let d=Math.min(l.paso+1,i.length),v=l.paso>=i.length;Gr("paso-num").textContent=v?"¡Listo!":`Paso ${d} de ${i.length}`,v&&n?.(),Gr("paso-texto").textContent=v?t:O0(i[l.paso],p);let g=v?null:i[l.paso],m=g?.acciones,b=Gr("paso-acciones");if(b.dataset.paso!==String(v?-1:l.paso)){b.dataset.paso=String(v?-1:l.paso);let _=(m||[]).map(([y,x])=>{let M=document.createElement("button");return M.type="button",M.className="boton",M.textContent=y,M.addEventListener("click",x),M});g?.pide&&a&&_.push(Ts(g.pide,y=>a(g.pide.variable,y,g))),b.replaceChildren(..._),b.hidden=!_.length}l.paso>l.marcados&&(e?.pasos(l.paso-l.marcados),l.marcados=l.paso),Gr("pasos-barra-txt").textContent=`${d}/${i.length}`,Gr("pasos-relleno").style.width=`${Math.min(l.paso,i.length)/i.length*100}%`,Gr("pasos-pastilla").textContent=v?"¡Listo!":`Paso ${d} · ${i[l.paso].titulo}`,r?.(l.paso),document.querySelectorAll("#pasos-lista li").forEach((_,y)=>{_.dataset.estado=y<l.paso?"hecho":y===l.paso?"actual":"",_.setAttribute("aria-label",`${y+1}. ${i[y].titulo}${y<l.paso?" (hecho)":""}`)})}function u(p){let d=i[l.paso];return d?{paso:d,n:l.paso+1,de:i.length,texto:O0(d,p),control:typeof d.control=="function"?d.control(p):d.control,sentido:d.sentido?.(p)??0,cadaCuadro:!!d.cadaCuadro}:null}function f(p=Gr("pasos-lista")){p.replaceChildren(...i.map((d,v)=>{let g=document.createElement("li");return g.textContent=d.titulo,g.dataset.corto=d.corto||d.titulo,g.dataset.k=String(v),g}))}return{G:l,reiniciar:c,evaluar:h,actual:u,llenarLista:f,pasos:i}}var th=i=>{let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function U0(i,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),n=null;try{n=JSON.parse(localStorage.getItem(i))}catch{}(!n||typeof n!="object"||!n.errores)&&(n=t());let r=()=>{try{localStorage.setItem(i,JSON.stringify(n))}catch{}};return{datos:()=>n,pasos(a){n.pasos+=a,r()},error(a){n.errores[a]=(n.errores[a]||0)+1,r()},pregunta(a){n.preguntas.total++,a&&n.preguntas.bien++,r()},examen(a,s){n.examenes.push({bien:a,de:s}),r()},reto(a){n.retos.push(a),r()},anotar(a,s){(n[a]||(n[a]=[])).push(s),r()},guardar:r,reiniciar(){n=t(),r()}}}function B0(i,e,t){let n=Math.max(0,Math.round((Date.now()-i.inicio)/6e4)),r=i.retos.filter(o=>o.ok),a=r.length?Math.min(...r.map(o=>o.ms)):null,s=i.examenes[i.examenes.length-1];return[["Tiempo de la sesión",n<1?"menos de 1 min":`${n} min`],["Pasos de Guíame completados",String(i.pasos)],...e.map(([o,l])=>[l,String(i.errores[o]||0)]),["Preguntas contestadas bien",`${i.preguntas.bien} de ${i.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${i.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":th(a)]]}function k0(i,e){i.replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=n,r.append(a,s),r}))}function z0(i,{sesion:e,alEntrar:t,alSalir:n}={}){let r=i.filter(a=>a.f).map(a=>({e:a,activo:!1}));return{revisar(a){let s=[];for(let o of r){let l=!!o.e.f(a);l&&!o.activo?(o.e.cuenta&&e?.error(o.e.id),s.push(o.e),t?.(o.e,a)):!l&&o.activo&&n?.(o.e,a),o.activo=l}return s},reiniciar(){for(let a of r)a.activo=!1},activos:()=>r.filter(a=>a.activo).map(a=>a.e.id)}}var yi=i=>document.getElementById(i);function ei(i,e,t=!1){let n=document.createElement("button");return n.type="button",n.className="boton"+(t?" principal":""),n.textContent=i,n.addEventListener("click",e),n}function G0({preguntas:i,reto:e,retos:t,sesion:n,abrirResumen:r,perfecto:a,repaso:s,vibrar:o=()=>{},aplicar:l,barajar:c=!1,campo:h=null}){let u={i:0,aciertos:0},f={activo:!1,t0:0,reloj:0,i:0},p=t?.length?t:e?[e]:[],d=()=>p[f.i],v=new Proxy({},{get:(F,j)=>d()?.[j]});function g(F=!0,j="preguntas"){yi("prueba").hidden=!F,F&&(j==="preguntas"&&(u.i=0,u.aciertos=0,m()),yi("prueba-cerrar").focus())}function m(){let[F,j,X,q]=i[u.i],z=yi("prueba-cuerpo"),W=document.createElement("p");W.className="prueba-num",W.textContent=`Pregunta ${u.i+1} de ${i.length}`;let se=document.createElement("p");se.className="prueba-pregunta",se.textContent=F,se.id="prueba-q";let ce=document.createElement("div");ce.className="prueba-ops",ce.setAttribute("role","group"),ce.setAttribute("aria-labelledby","prueba-q");let ye=document.createElement("p");ye.className="prueba-explica",ye.hidden=!0;let J=document.createElement("div");J.className="prueba-botones";let le=j.map((pe,ue)=>ue);if(c)for(let pe=le.length-1;pe>0;pe--){let ue=Math.floor(Math.random()*(pe+1));[le[pe],le[ue]]=[le[ue],le[pe]]}le.forEach(pe=>{let ue=j[pe],xe=document.createElement("button");xe.type="button",xe.className="prueba-op",xe.textContent=ue,xe.dataset.k=String(pe),xe.addEventListener("click",()=>{let fe=pe===X;fe&&u.aciertos++,n?.pregunta(fe),ce.querySelectorAll("button").forEach(Pe=>{Pe.disabled=!0,+Pe.dataset.k===X&&(Pe.dataset.estado="bien")}),fe||(xe.dataset.estado="mal"),ye.textContent=(fe?"¡Correcto! ":`No: es «${j[X]}». `)+q,ye.hidden=!1;let Ae=u.i===i.length-1;J.replaceChildren(ei(Ae?"Ver resultado":"Siguiente",()=>{Ae?b():(u.i++,m())},!0)),J.querySelector("button").focus()}),ce.appendChild(xe)}),J.append(ei("Saltar al reto",_)),u.i===0&&r&&J.append(ei("Resumen de la sesión",()=>{g(!1),r(!0)})),z.replaceChildren(W,se,ce,ye,J)}function b(){n?.examen(u.aciertos,i.length);let F=document.createElement("p");F.className="prueba-resultado",F.textContent=`${u.aciertos} de ${i.length} bien`;let j=document.createElement("p");j.className="prueba-explica",j.textContent=u.aciertos===i.length?a:s;let X=document.createElement("div");X.className="prueba-botones",X.append(ei("Reto práctico",_,!0),ei("Repetir preguntas",()=>g(!0))),yi("prueba-cuerpo").replaceChildren(F,j,X)}function _(){let F=document.createElement("p");F.className="prueba-pregunta",F.textContent=v.titulo;let j=document.createElement("p");j.className="prueba-explica",j.textContent=v.texto;let X=document.createElement("div");X.className="prueba-botones",X.append(ei(v.boton,A,!0));let q=[F,j,X];if(p.length>1){let z=document.createElement("p");z.className="prueba-num",z.textContent=`Reto ${f.i+1} de ${p.length}`,q.unshift(z),X.append(ei("Otro reto",()=>{P(f.i+1),_()}))}yi("prueba-cuerpo").replaceChildren(...q)}let y=null,x=null,M=document.documentElement;function S(){x?.disconnect(),x=null,y?.remove(),y=null,M.style.removeProperty("--reto-alto")}function C(){S();let F=d(),j=F?.pide;if(!h||!j)return;y=document.createElement("section"),y.id="kit-reto-campo",y.className="kit-reto-campo",y.setAttribute("aria-label","Respuesta del reto");let X=document.createElement("p");X.className="paso-texto",X.textContent=F.datos?.texto||F.texto;let q=document.createElement("div");q.className="kit-reto-respuesta",q.append(Ts({etiqueta:j.etiqueta,unidad:j.unidad,opciones:j.opciones,boton:j.boton||"Listo"},W=>h.alResponder(j.variable,W,F))),y.append(X,q),(h.contenedor||document.querySelector(".acciones")||document.body).prepend(y);let z=()=>{y&&M.style.setProperty("--reto-alto",`${y.offsetHeight+10}px`)};z(),typeof ResizeObserver=="function"&&(x=new ResizeObserver(z),x.observe(y))}function P(F){return!f.activo&&p.length&&(f.i=(F%p.length+p.length)%p.length),d()}function A(){g(!1),l&&d().arranque&&l({...d().arranque}),d().empezar?.(d()),Object.assign(f,{activo:!0,t0:performance.now()}),yi("reto-reloj").hidden=!1,clearInterval(f.reloj),f.reloj=setInterval(()=>{let F=v.limite-(performance.now()-f.t0);yi("reto-reloj").textContent=`Reto · ${th(Math.max(0,F))}`,yi("reto-reloj").classList.toggle("poco",F<2e4),F<=0&&L(!1,v.fueraDeTiempo,"tiempo")},250),C(),d().alEmpezar?.(d())}function U(F,{final:j=!1}={}){if(!f.activo)return null;let X=(d().condiciones||[]).find(q=>q.f&&!q.f(F));return X?j?(L(!1,`Faltó: ${X.texto.charAt(0).toLowerCase()}${X.texto.slice(1)}.`,"condicion"),!1):null:(L(!0),!0)}function L(F,j="",X=F?"logrado":"tiempo"){if(!f.activo)return;let q=performance.now()-f.t0;f.activo=!1,clearInterval(f.reloj),yi("reto-reloj").hidden=!0,S();let z=d();n?.reto({ok:F,ms:Math.round(q),motivo:X,...z.id?{reto:z.id}:{}});let W=document.createElement("p");W.className="prueba-resultado",W.textContent=F?`¡Lo lograste en ${th(q)}!`:"Esta vez no";let se=document.createElement("p");se.className="prueba-explica",se.textContent=F?typeof z.bien=="function"?z.bien(q):z.bien:j;let ce=document.createElement("div");ce.className="prueba-botones",F&&p.length>1?ce.append(ei("Siguiente reto",()=>{P(f.i+1),_()},!0),ei("Repetir reto",A)):ce.append(ei("Repetir reto",A,!0)),ce.append(ei("Cerrar",()=>g(!1))),n&&r&&ce.append(ei("Resumen de la sesión",()=>{g(!1),r(!0)})),yi("prueba-cuerpo").replaceChildren(W,se,ce),yi("prueba").hidden=!1,ce.querySelector("button").focus(),F&&o(30)}return{abrir:g,mostrarReto:_,empezarReto:A,terminarReto:L,revisar:U,irReto:P,actual:d,retos:p,reto:f,estado:u,campo:()=>y}}function H0(i,e={}){let t=(i.condiciones||[]).map(n=>n.texto.charAt(0).toLowerCase()+n.texto.slice(1)).join("; ");return{id:i.id,titulo:i.titulo||"Reto",texto:t?`${i.texto} Debes cumplir: ${t}.`:i.texto,boton:`Empezar reto (${i.tiempo_s} s)`,limite:i.tiempo_s*1e3,arranque:i.arranque||{},condiciones:i.condiciones||[],pide:i.pide||null,bien:"¡Reto logrado!",fueraDeTiempo:"Se acabó el tiempo.",datos:i,...e}}var EE=1e6,Dp=1e6,TE=`
varying vec3 vN; varying vec3 vV; varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mv = viewMatrix * w;
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,wE=`
uniform vec3 uColor, uSol; uniform float uOpacidad, uNivel, uAtenuar, uFondo;
varying vec3 vN; varying vec3 vV; varying vec3 vW;
void main() {
  if (vW.y > uNivel) discard;
  vec3 n = normalize(vN), v = normalize(vV);
  vec3 c; float a;
  if (uFondo > 0.5) {                 // cara de atrás = superficie vista por la boca (o pared del fondo): plana y clara
    c = min(uColor * 1.1 + vec3(0.05), vec3(1.0));
    a = uOpacidad * 0.92 + 0.06;
  } else {
    float l = dot(n, uSol) * 0.5 + 0.5;
    c = mix(uColor * vec3(0.7, 0.74, 0.86), uColor, smoothstep(0.28, 0.5, l));
    float borde = 1.0 - abs(dot(n, v));                          // más grueso visto de canto
    a = uOpacidad + (1.0 - uOpacidad) * borde * 0.3;
    float men = 1.0 - smoothstep(0.0, 0.0009, uNivel - vW.y);    // raya del menisco a la altura del nivel
    c = mix(c, min(c * 1.35 + vec3(0.12), vec3(1.0)), men * 0.8);
    a = max(a, men * 0.85);
  }
  float gris = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(c, mix(mix(c, vec3(gris), 0.7), vec3(0.42), 0.4), uAtenuar);
  gl_FragColor = vec4(c, a);
  #include <colorspace_fragment>
}`;function V0({color:i="8CC4EC",opacidad:e=.55}={}){let t={uColor:{value:new Le("#"+i)},uOpacidad:{value:e},uNivel:{value:Dp},uSol:la,uAtenuar:Wo},n=r=>{let a=new an({vertexShader:TE,fragmentShader:wE,transparent:!0,depthWrite:!1,side:r?jt:Ni,uniforms:{...t,uFondo:{value:r?1:0}}});return a.userData.tipo="liquido",a.userData.hex=i,a};return{frente:n(!1),fondo:n(!0),uniforms:t}}function Np(i,e){e?.color&&(i.uColor.value.set("#"+e.color),i.uOpacidad.value=Math.min(1,e.opacidad??.55))}function AE(i){let e=i.attributes.position,t=i.index,n=new w,r=t?t.count:e.count,a=new Float32Array(r*3);for(let s=0;s<r;s++)n.fromBufferAttribute(e,t?t.getX(s):s),a[s*3]=n.x,a[s*3+1]=n.y,a[s*3+2]=n.z;return a}function RE(i,e,t,n){let r=0,a=[[0,0,0],[0,0,0],[0,0,0]],s=[];for(let o=0;o<i.length;o+=9){for(let l=0;l<3;l++)a[l][0]=i[o+l*3]-t,a[l][1]=i[o+l*3+1]-e,a[l][2]=i[o+l*3+2]-n;if(!(a[0][1]>=0&&a[1][1]>=0&&a[2][1]>=0)){s.length=0;for(let l=0;l<3;l++){let c=a[l],h=a[(l+1)%3];if(c[1]<=0&&s.push(c),c[1]<=0!=h[1]<=0){let u=c[1]/(c[1]-h[1]);s.push([c[0]+(h[0]-c[0])*u,0,c[2]+(h[2]-c[2])*u])}}for(let l=1;l+1<s.length;l++){let c=s[0],h=s[l],u=s[l+1];r+=c[0]*(h[1]*u[2]-h[2]*u[1])-c[1]*(h[0]*u[2]-h[2]*u[0])+c[2]*(h[0]*u[1]-h[1]*u[0])}}}return r/6}function Op(i,{contenido:e=null,tabla:t=null,raiz:n=null}={}){let r=i.isMesh?i:null;if(r||i.traverse(x=>{!r&&x.isMesh&&(r=x)}),!r)throw new Error(`${i.name}: no tiene malla`);r.updateWorldMatrix(!0,!1);let a=V0();r.material=a.frente,r.renderOrder=-1;let s=new lt(r.geometry,a.fondo);s.renderOrder=-2,s.raycast=()=>{},r.add(s);let o=AE(r.geometry),l=new Float32Array(o.length),c=-1/0;for(let x=1;x<o.length;x+=3)c=Math.max(c,o[x]);let h=[];for(let x=0;x<o.length;x+=3)o[x+1]>c-2e-4&&h.push(new w(o[x],o[x+1],o[x+2]));let u=new Fe().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),f=1,p={nodo:i,malla:r,contenido:e,tabla:t,uniforms:a.uniforms,nivel:Dp,total:0,cap:0,pico:new w,centro:new w,eje:new w(0,1,0),radio:0,calibracion:1,bocaY:0,inclinacion:0,_v:-1,get volumen(){return e?e.volumen:p._manual??0},set volumen(x){if(e)throw new Error("con contenido, el volumen cambia con agregar/sacar");p._manual=x},actualizar(x=!1){r.updateWorldMatrix(!0,!1);let M=r.matrixWorld,S=x||!M.equals(u);S&&(u.copy(M),b());let C=p.volumen;return(S||Math.abs(C-p._v)>1e-6)&&(p._v=C,p.nivel=y(C),a.uniforms.uNivel.value=p.nivel),r.visible=C>.005,e?.apariencia&&Np(a.uniforms,e.apariencia()),p},capacidad:()=>p.cap,exceso:()=>Math.max(0,p.volumen-p.cap),alturaDe:x=>y(x),pintar:x=>Np(a.uniforms,x)},d=0,v=0,g=0,m=0;function b(){let x=r.matrixWorld.elements;d=1/0,v=-1/0,g=0,m=0;for(let P=0;P<o.length;P+=3){let A=o[P],U=o[P+1],L=o[P+2],F=x[0]*A+x[4]*U+x[8]*L+x[12],j=x[1]*A+x[5]*U+x[9]*L+x[13],X=x[2]*A+x[6]*U+x[10]*L+x[14];l[P]=F,l[P+1]=j,l[P+2]=X,g+=F,m+=X,j<d&&(d=j),j>v&&(v=j)}g/=o.length/3,m/=o.length/3,p.total=_(v+1),p.centro.set(0,0,0);let M=1/0,S=new w;for(let P of h)S.copy(P).applyMatrix4(r.matrixWorld),p.centro.add(S),S.y<M&&(M=S.y,p.pico.copy(S));p.centro.divideScalar(h.length||1),p.radio=0;for(let P of h)S.copy(P).applyMatrix4(r.matrixWorld),p.radio=Math.max(p.radio,Math.hypot(S.x-p.centro.x,S.z-p.centro.z));p.bocaY=p.centro.y,p.fondoY=d;let C=new w(0,1,0).applyMatrix3(new Ge().setFromMatrix4(r.matrixWorld)).normalize();p.inclinacion=Math.acos(Math.min(1,Math.max(-1,C.y))),p.cap=Math.min(p.total,_(M)),p.eje.set(0,1,0).applyMatrix3(new Ge().setFromMatrix4(r.matrixWorld)).normalize()}function _(x){return Math.abs(RE(l,x,g,m))*EE*f}function y(x){if(!(x>0))return-Dp;if(x>=p.total)return v+1e-4;let M=d,S=v;for(let C=0;C<32;C++){let P=(M+S)/2;_(P)<x?M=P:S=P}return(M+S)/2}if(p.actualizar(!0),t?.length>1&&p.inclinacion<.02){if(!n){let P=i.name.replace(/_liquido$/,"");for(let A=i.parent;A&&!n;A=A.parent)A.name===P&&(n=A)}n||(n=i.parent);let[x,M]=t[Math.round((t.length-1)*.6)],S=n.localToWorld(new w(0,M,0)).y,C=_(S);C>0&&x>0&&(f=x/C,p.calibracion=f,p.actualizar(!0))}return p}var Ip=9.81;function j0(i,e,t,{chorro:n=null,guia:r=null,piso:a=0,caudalMax:s=60}={}){i.actualizar();let o=i.exceso();if(!(o>.01))return n?.ocultar(),{salio:0,destino:null,derrame:0,caudal:0,fin:null};let l=Math.min(s,15+4*o),c=t>0?Math.min(o,l*t):0,h=i.pico.clone(),u=new w(i.eje.x,0,i.eje.z);u.lengthSq()<1e-8&&u.set(h.x-i.centro.x,0,h.z-i.centro.z),u.lengthSq()<1e-10&&u.set(1,0,0),u.normalize();let f=.08+.025*Math.sqrt(l),p=(_,y)=>Math.hypot(_.x-y.centro.x,_.z-y.centro.z)<y.radio*.92,d=[],v=null,g;if(r&&CE(h,r.arriba,r.abajo)<.015)d=[h,W0(h,r.arriba,r.abajo),r.abajo.clone()],g=r.abajo.clone(),v=e.find(_=>(_.actualizar(),p(g,_)&&g.y<=_.bocaY+.005))||null;else{for(let x of e){if(x.actualizar(),x.bocaY>=h.y)continue;let M=Math.sqrt(2*(h.y-x.bocaY)/Ip),S=h.clone().addScaledVector(u,f*M).setY(x.bocaY);p(S,x)&&(!v||x.bocaY>v.bocaY)&&(v=x,g=S)}let _=v?Math.max(v.volumen>.005?v.nivel:v.fondoY,a):a,y=Math.sqrt(2*Math.max(0,h.y-_)/Ip);for(let x=0;x<=10;x++){let M=y*x/10;d.push(new w(h.x+u.x*f*M,h.y-.5*Ip*M*M,h.z+u.z*f*M))}g=d[d.length-1]}if(!(t>0))return{salio:0,destino:v,derrame:0,caudal:l,fin:g};let b=i.contenido?i.contenido.sacar(c):null;return i.contenido||(i.volumen=i.volumen-c),v&&(v.contenido&&b?v.contenido.agregar(b):v.contenido||(v.volumen=v.volumen+c),v.actualizar()),i.actualizar(),n?.mostrar(d,7e-4+25e-5*Math.sqrt(l),i.contenido?.apariencia?.()),{salio:c,destino:v,derrame:v?0:c,caudal:l,fin:g,parte:b}}function W0(i,e,t){let n=t.clone().sub(e),r=Math.min(1,Math.max(0,i.clone().sub(e).dot(n)/n.lengthSq()));return e.clone().addScaledVector(n,r)}var CE=(i,e,t)=>W0(i,e,t).distanceTo(i);function Fp(i){let e=V0({opacidad:.7}),t=new lt(new pt,e.frente);t.renderOrder=-1,t.visible=!1,t.raycast=()=>{},t.frustumCulled=!1,i.add(t);let n="";return{malla:t,mostrar(r,a,s){let o=r.map(l=>`${l.x.toFixed(4)},${l.y.toFixed(4)},${l.z.toFixed(4)}`).join("|")+a.toFixed(5);o!==n&&(n=o,t.geometry.dispose(),t.geometry=new is(new Za(r),Math.max(8,r.length*2),a,6,!1)),s&&Np(e.uniforms,{...s,opacidad:Math.max(.6,s.opacidad)}),t.visible=!0},ocultar(){t.visible=!1}}}var q0="#1c2333",X0="#525a6b",Up="#d9694f",Bp="#2e8b57",PE="#f4f1e8",kp=(i,e,t)=>Math.min(t,Math.max(e,i));var zp=i=>i*12.9/286.95;function Gp(i,e,t,n,{gotero:r=!0}={}){i.setTransform(1,0,0,1,0,0),i.fillStyle=PE,i.fillRect(0,0,e,t);let a=Math.min(e/640,t/440),s=e*.5,o=108*a,l=11*a,c=o/12.9,h=c*1.913,u=Math.max(0,n.nivel||0),f=kp(u,9,104),p=t*.58,d=A=>p-(A-f)*h,v=u+zp(n.ojos||0),g=d(v),m=2.5*c,b=2.7*c,_=(n.inclinacion||0)*Math.PI/180,y=A=>g-m*Math.exp(-(o-Math.abs(A-s))/b)+(A-s)*Math.tan(Math.min(_,1.2));if(i.fillStyle="#c9d8e3",i.fillRect(s-o-l,-4,2*(o+l),t+8),i.fillStyle="#e3edf4",i.fillRect(s-o,-4,2*o,t+8),n.solido_mm>0){let A=d(n.solido_mm/1.913),U=d(0);A<t&&(i.fillStyle=n.solido_tipo==="canicas"?"#7fb6a5":n.solido_tipo==="tornillo"?"#9aa1ab":"#8d8a84",i.beginPath(),i.roundRect(s-o*.78,A,o*1.56,Math.max(4,U-A+20*a),26*a),i.fill(),i.strokeStyle="rgba(28,35,51,.45)",i.lineWidth=1.5*a,i.stroke())}if(u>.02){i.beginPath(),i.moveTo(s-o,t+4);for(let U=s-o;U<=s+o+.5;U+=3*a)i.lineTo(U,y(U));i.lineTo(s+o,t+4),i.closePath(),i.fillStyle="rgba(120,178,226,.62)",i.fill();let A=Math.min(o*.5,o*Math.abs(n.ojos||0)/150);A>2*a&&_<.03&&(i.beginPath(),i.ellipse(s,g-m*.35,o*.97,A,0,0,Math.PI*2),i.fillStyle=n.ojos>0?"rgba(200,226,246,.75)":"rgba(80,140,200,.45)",i.fill()),i.beginPath();for(let U=s-o;U<=s+o+.5;U+=2*a)U===s-o?i.moveTo(U,y(U)):i.lineTo(U,y(U));i.strokeStyle="#2f6ea8",i.lineWidth=3.2*a,i.stroke()}i.textAlign="left",i.textBaseline="middle",i.font=`700 ${Math.round(19*a)}px system-ui, sans-serif`;for(let A=Math.max(10,Math.floor(f-16));A<=Math.min(100,Math.ceil(f+16));A++){let U=d(A);if(U<-10||U>t+10)continue;let L=A%10===0?.62:A%5===0?.42:.26;i.lineCap="round",i.strokeStyle="rgba(28,35,51,.55)",i.lineWidth=(A%10===0?5.4:4)*a,i.beginPath(),i.moveTo(s-o*L,U),i.lineTo(s+o*L,U),i.stroke(),i.strokeStyle="#fbfaf5",i.lineWidth=(A%10===0?3.2:2.2)*a,i.beginPath(),i.moveTo(s-o*L,U),i.lineTo(s+o*L,U),i.stroke(),A%10===0&&(i.lineWidth=4*a,i.strokeStyle="rgba(28,35,51,.6)",i.strokeText(String(A),s+o*.68,U),i.fillStyle="#fbfaf5",i.fillText(String(A),s+o*.68,U))}if(n.rota){i.strokeStyle="#39404d",i.lineWidth=2*a,i.beginPath();let A=s-o*.9,U=t*.9;i.moveTo(A,U);for(let L=0;L<8;L++)A+=o*.24,U-=(L%2?26:8)*a,i.lineTo(A,U);i.stroke()}if(i.fillStyle="rgba(255,255,255,.5)",i.fillRect(s+o*.82,-4,6*a,t+8),n.orilla&&u>0){let A=(U,L,F,j)=>{i.strokeStyle=L,i.lineWidth=2.5*a,i.setLineDash([9*a,6*a]),i.beginPath(),i.moveTo(s-o-40*a,U),i.lineTo(s+o+30*a,U),i.stroke(),i.setLineDash([]),i.font=`700 ${Math.round(14*a)}px system-ui, sans-serif`,i.textAlign="right",i.fillStyle=L,i.fillText(F,s-o-46*a,U+(j?9:-9)*a)};A(y(s-o+1),Up,"Leíste aquí (orilla)",!1),A(y(s),Bp,"Aquí se lee (lo más bajo)",!0)}let x={ojosPx:t*.4/120,gotero:null};if(r&&n.gotero){let A=kp(n.gotero.y>=1?g+34*a:g-70*a,26*a,t-20*a),U=13*a;if(i.fillStyle="rgba(250,250,250,.92)",i.strokeStyle="#7d8796",i.lineWidth=1.6*a,i.beginPath(),i.moveTo(s-U/2,-4),i.lineTo(s-U/2,A-20*a),i.lineTo(s-2.5*a,A),i.lineTo(s+2.5*a,A),i.lineTo(s+U/2,A-20*a),i.lineTo(s+U/2,-4),i.closePath(),i.fill(),i.stroke(),n.gotero.y>=1&&(i.fillStyle="rgba(120,178,226,.8)",i.fillRect(s-U/2+2*a,Math.min(g,A-22*a),U-4*a,A-22*a-Math.min(g,A-22*a))),n.gotero.gota!=null&&n.gotero.y<1){let L=n.gotero.gota,F=A+6*a+(g-A-6*a)*L*L;i.fillStyle="#5a9fd6",i.beginPath(),i.ellipse(s,F,4.5*a,6*a,0,0,Math.PI*2),i.fill()}if(i.font=`700 ${Math.round(13*a)}px system-ui, sans-serif`,i.textAlign="left",i.fillStyle=X0,i.fillText("Gotero",s+U/2+8*a,Math.max(16*a,A-40*a)),n.gotero.guia){let L=s+U/2+34*a,F=Math.max(30*a,A-70*a);i.strokeStyle=Up,i.lineWidth=4*a,i.lineCap="round",i.beginPath(),i.moveTo(L+30*a,F-24*a),i.lineTo(L,F),i.moveTo(L,F),i.lineTo(L+14*a,F-1*a),i.moveTo(L,F),i.lineTo(L+2*a,F-14*a),i.stroke()}x.gotero={x0:s-46*a,x1:s+46*a,y0:0,y1:A+12*a}}let M=n.ojos||0,S=d(u),C=kp(S-M*x.ojosPx,18*a,t-18*a),P=Math.max(26*a,s-o-l-92*a);return i.strokeStyle=Math.abs(M)<=5?Bp:Up,i.lineWidth=2.2*a,i.setLineDash([7*a,6*a]),i.beginPath(),i.moveTo(P+18*a,C),i.lineTo(s,g),i.stroke(),i.setLineDash([]),i.fillStyle="#fff",i.strokeStyle=q0,i.lineWidth=1.6*a,i.beginPath(),i.ellipse(P,C,16*a,9.5*a,0,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle=q0,i.beginPath(),i.arc(P+4*a,C,4.8*a,0,Math.PI*2),i.fill(),i.font=`700 ${Math.round(13*a)}px system-ui, sans-serif`,i.textAlign="center",i.fillStyle=Math.abs(M)<=5?Bp:X0,n.orilla||(i.fillText("Tus ojos",P,C-20*a),i.fillText(Math.abs(M)<=5?"a nivel":M>0?"arriba":"abajo",P,C+22*a)),x}var Y0=new Set,K0=window.__avisosError||(window.__avisosError=[]),Hp="",fr=null,ws=null,LE=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/,IE=i=>i==null?"error desconocido":typeof i=="string"?i:`${i.name&&i.name!=="Error"?`${i.name}: `:""}${i.message||String(i)}`;function ti(i,e=""){let t=IE(i),n=`${e?`${e}: `:""}${t}`.slice(0,160);return(window.__errores||(window.__errores=[])).push(t),Y0.has(n)||(Y0.add(n),console.error(`[${Hp||"kit"}] ${e}`,i),LE.test(t))?!1:(K0.push(n),$0(),!0)}function J0(i=""){if(Hp=i,window.__avisosInstalados)return;window.__avisosInstalados=!0,addEventListener("error",t=>{let n=t.target;if(n&&n!==window&&n.nodeType===1){let r=n.currentSrc||n.src||n.href||"";r&&ti(`no cargó ${String(r).split("/").pop().split("?")[0]}`,"carga");return}ti(t.error||t.message||"error","página")},!0),addEventListener("unhandledrejection",t=>ti(t.reason,"promesa"));let e=0;addEventListener("webglcontextlost",()=>{clearTimeout(e),e=setTimeout(()=>ti("la vista 3D se apagó y no volvió (contexto WebGL perdido)","3D"),4e3)},!0),addEventListener("webglcontextrestored",()=>clearTimeout(e),!0)}function $0(){if(!document.body){addEventListener("DOMContentLoaded",$0,{once:!0});return}if(!fr){document.getElementById("aviso-error")?.remove(),fr=document.createElement("div"),fr.id="aviso-error",fr.setAttribute("role","alert"),fr.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";let e=document.createElement("strong");e.textContent="Algo falló en este dispositivo. Toma captura de pantalla y mándala.",e.style.cssText="display:block;margin:0 34px 6px 0;",ws=document.createElement("div"),ws.style.cssText="font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";let t=document.createElement("button");t.type="button",t.textContent="✕",t.setAttribute("aria-label","Cerrar el aviso"),t.style.cssText="position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;",t.addEventListener("click",()=>{fr.hidden=!0}),fr.append(e,ws,t),document.body.append(fr)}ws.textContent="";for(let e of K0.slice(-4)){let t=document.createElement("div");t.textContent=`• ${e}`,ws.append(t)}let i=document.createElement("div");i.style.opacity=".75",i.textContent=`${Hp||"instrumento"} · ${DE()}`,ws.append(i),fr.hidden=!1}function DE(){let i=navigator.userAgent||"",e=/(?:iPhone OS|CPU OS) ([\d_]+)/.exec(i),t=/Android [\d.]+/.exec(i)?.[0]||(e?`iOS ${e[1].replace(/_/g,".")}`:/Windows|Mac OS X|Linux|CrOS/.exec(i)?.[0]||"?"),n=/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(i)?.[0]||/Version\/[\d.]+.*Safari/.exec(i)?.[0]?.replace(/Version\/([\d.]+).*/,"Safari/$1")||"?";return`${t} · ${n} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio||1).toFixed(2)}`}var Q0="codice-lienzo-seguro",NE=4096,OE=()=>{try{return localStorage.getItem(Q0)==="1"}catch{return!1}},jp=new URLSearchParams(location.search).get("seguro");if(jp==="0")try{localStorage.removeItem(Q0)}catch{}var FE={activo:jp==="1"||jp!=="0"&&OE(),porVigia:!1};function ev(i,e=FE.activo){return i.getContext("2d",e?{willReadFrequently:!0}:void 0)}var Z0=i=>Math.max(1,Math.min(NE,Math.round(i)));function UE(i,e=i){let t=document.createElement("canvas");return t.width=Z0(i),t.height=Z0(e),ev(t,!0),t}var Vp=null;function BE(i,e=.6){try{if(!i||!i.width||!i.height)return null;Vp||(Vp=UE(16,16));let t=ev(Vp,!0),n=Math.min(i.width,i.height)*e;t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.imageSmoothingEnabled=!0,t.fillStyle="#000",t.fillRect(0,0,16,16),t.drawImage(i,(i.width-n)/2,(i.height-n)/2,n,n,0,0,16,16);let r=t.getImageData(0,0,16,16).data,a=0,s=0,o=255;for(let l=0;l<r.length;l+=4){let c=(r[l]+r[l+1]+r[l+2])/3;a+=c,c>s&&(s=c),c<o&&(o=c)}return{media:a/256,max:s,min:o}}catch{return null}}var kE=(i,e=14)=>!!i&&i.max<=e;function tv({nombre:i,lienzo:e,debeVerse:t,detalle:n,alFallar:r,espera:a=450}){let s=0,o=0,l=!0,c={fallas:0,ultima:null},h=()=>{s=0;let f=!1;try{f=!!t()}catch{return}if(!f||!l)return;let p=e(),d=BE(p);if(c.ultima=d,!kE(d)||(c.fallas=++o,o>2))return;let v="";try{v=n?.()||""}catch{}ti(`${i} quedó en negro${o>1?" también en modo seguro":""}${v?` (${v})`:""}`,o>1?"campo, 2.ª vez":"campo");try{r?.(o)}catch(g){ti(g,"modo seguro")}},u=()=>{clearTimeout(s);try{l=!!t()}catch{l=!1}s=setTimeout(h,a)};return u.ahora=()=>{l=!0,h()},u.estado=c,u.debe=()=>{try{return!!t()}catch{return!1}},u}function nv({nombre:i,lienzo:e,debeVerse:t=()=>!0,detalle:n}){let r=0,a=0,s=0,o=!1,l={revisiones:0,planas:0,ultima:null},c=(h=performance.now(),u=!1)=>{if(r||(r=h),o||!u&&(a>=3||h-r<[2e3,4e3,14e3][a]))return l;r=h;try{if(!t())return l;let f=e();if(!f||!f.width||f.getBoundingClientRect().width<2)return l;let p=f.getContext("webgl2")||f.getContext("webgl");if(!p||p.isContextLost())return l;let d=[255,255,255,255],v=[0,0,0,0],g=p.drawingBufferWidth,m=p.drawingBufferHeight,b=new Uint8Array(Math.max(g,m)*4),_=x=>{for(let M=0;M<x*4;M++){let S=M&3;b[M]<d[S]&&(d[S]=b[M]),b[M]>v[S]&&(v[S]=b[M])}};for(let x=0;x<12;x++)p.readPixels(0,Math.floor(m*(x+.5)/12),g,1,p.RGBA,p.UNSIGNED_BYTE,b),_(g),p.readPixels(Math.floor(g*(x+.5)/12),0,1,m,p.RGBA,p.UNSIGNED_BYTE,b),_(m);let y=v.every((x,M)=>x-d[M]<=4);if(a++,l.revisiones=a,l.ultima={plano:y,alfa:v[3]},!y)return s=0,l;if(l.planas++,++s>=2){o=!0;let x="";try{x=n?.()||""}catch{}ti(`${i} quedó vacía${x?` (${x})`:""}`,"3D")}}catch{}return l};return c.estado=l,c}var zE=1.25,GE=160;function iv({holgura:i=1.25,cuadros:e=160}={}){zE=Math.max(1,i),GE=Math.max(8,e|0)}var nh=["ligera","media","alta"],ih={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},HE=1e3/24,VE=1e3/12,jE=45,WE=250,qE=3e3;function XE(i){try{let e=i?.getExtension("WEBGL_debug_renderer_info");return String(e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?.getParameter(i.RENDERER)||"")}catch{return""}}var YE=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,KE=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function JE(){try{let i=document.createElement("canvas");i.width=i.height=1;let e=i.getContext("webgl2")||i.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function $E({gl:i,nav:e=globalThis.navigator||{}}={}){let t=XE(i),n=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",o="equipo con memoria y tarjeta suficientes";return YE.test(t)?(s="ligera",o=`dibujo por software (${t})`):n&&n<=2?(s="ligera",o=`memoria de ${n} GB`):KE.test(t)?(s="ligera",o=`tarjeta de gama baja (${t})`):(n&&n<=4||r<=4||a)&&(s="media",o=a?"ahorro de datos":n&&n<=4?`memoria de ${n} GB`:`${r} núcleos`),{nivel:s,razon:o,gpu:t,mem:n??null,nucleos:r}}function rv({renderer:i,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let n=new URLSearchParams(t).get("calidad")||Yo("calidad"),r=nh.includes(n)?n:null,a=$E({gl:i?.getContext?.()||JE()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?new URLSearchParams(t).get("calidad")?"?calidad= en el enlace":"ajustes del aparato":a.razon,t:0}],get p(){return ih[s.nivel]},dpr(d=globalThis.devicePixelRatio||1){return Math.min(d,ih[s.nivel].dpr)},dprCampo(d=globalThis.devicePixelRatio||1){return Math.min(d,ih[s.nivel].dprCampo)},poner:u,bajar:f,cuadro:p,cps:0},o=0,l=[],c=0;function h(d=!1){let v=ih[s.nivel];if(iv({holgura:v.holgura,cuadros:v.cuadros}),!d)try{e?.(v,s)}catch(g){console.warn("calidad:",g)}}function u(d,v=""){return!nh.includes(d)||d===s.nivel?!1:(s.nivel=d,s.historia.push({nivel:d,razon:v,t:Math.round(performance.now())}),h(),!0)}function f(d="cuadros lentos"){let v=nh.indexOf(s.nivel);return v>0?u(nh[v-1],d):!1}function p(d=performance.now()){let v=d-o;if(o=d,!(v>0)||v>WE||(l.push(v),l.length<jE))return;let g=[...l].sort((b,_)=>b-_),m=g[g.length>>1];s.cps=Math.round(1e3/m),l=[],!(s.forzada||d-c<qE)&&(m>VE&&s.nivel!=="ligera"?(c=d,u("ligera",`${s.cps} cuadros por segundo`)):m>HE&&(c=d,f(`${s.cps} cuadros por segundo`)))}return h(!0),globalThis.__calidad=s,s}function av(i,e){let t=0;return i?.traverse?.(n=>{for(let r of[].concat(n.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],o=s?.image,l=o?.width||0,c=o?.height||0;if(!l||Math.max(l,c)<=e||s.userData?.cvLimitada)continue;let h=e/Math.max(l,c),u=document.createElement("canvas");u.width=Math.max(1,Math.round(l*h)),u.height=Math.max(1,Math.round(c*h)),u.getContext("2d").drawImage(o,0,0,u.width,u.height),s.image=u,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function Wp(i,e){let t=0;return i?.traverse?.(n=>{if(n.userData?.cvContornoJunto){n.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!n.userData?.cvContorno)return;let r=n.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=n.scale.clone();n.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),o=!(e>0&&s<e);n.visible!==o&&(n.visible=o),o||t++}),t}var sv=new bt,rh=new w;function QE(i,e){for(let t=i;t;t=t.parent)if(t.name&&e[t.name])return e[t.name];return sv.setFromObject(i),sv.getSize(rh),Math.max(rh.x,rh.y,rh.z)<.02?6e-4:8e-4}J0("probeta");var ae=i=>document.getElementById(i),Ds=(i,e,t)=>Math.min(t,Math.max(e,i)),da=i=>i*i*(3-2*i),ah=new URLSearchParams(location.search).get("captura"),eT=["probeta","vaso"],tT=eT.map(i=>fetch(`${i}.glb`).then(e=>{if(!e.ok)throw new Error(`modelo ${i}`);return e.arrayBuffer()})),nT=A0("probeta.json"),Mv=.05,sh=112,ov=1/1.913,lv=-.031,iT=1.12,rT=2,aT=8,sT=.5,oT=.8,Sv=new w(.125,0,.02),cv=Pn.degToRad(62),mr={x:-.25,z:0,ancho:.2,fondo:.13,alto:.045},lT=new w(-.125,.0075,.13),cT=new w(.07,0,.1),hT=[[0,.0026],[25,.01084],[50,.01852],[75,.02619],[100,.03387],[125,.04154],[150,.04922],[175,.05689],[200,.06457],[225,.07224],[250,.07992],[275,.08747]],uT=[[0,.0122],[50,.0122+50*.001913],[100,.0122+100*.001913]],B={agua:0,solido:0,sumergido:0,solido_elegido:"piedra",ojos:90,inclinacion:0,protector:"puesto",rota:!1,revisada:!1,de_cerca:!1,vertiendo:!1,objetivo:0,derramado:!1,de_golpe:!1,respuesta:"nada",respondio:!1,pregunta:"nivel",vaso:200,ojosMeta:null,orilla:0,pistaGotero:0,charco:!1,modo:"normal",conocer:!1},dT={...B},xt=null,ga={};function Ns(){let i={};for(let e of Object.keys(xt?.inicial||{}))e in B&&(i[e]=B[e]);return xt?xt.derivar(i):i}var Rs=()=>B.agua+B.sumergido,Nn=()=>B.inclinacion<2;function oh(){let i=ga[B.solido_elegido];if(!(B.solido>0)||!i)return 0;let e=B.solido,t=e/i.alto;return(B.agua+e)/ov>=i.alto?e:Math.min(e,t*(B.agua/(ov-t)))}var ma=rv({alCambiar:(i,e)=>{Bt.setPixelRatio(e.dpr()),i.contornoMin>0&&Yt.children.length&&Wp(Yt,i.contornoMin),al(),ht()}}),Bt=new Gc({antialias:ma.p.antialias,alpha:!0,preserveDrawingBuffer:ah==="portada"});Bt.setPixelRatio(ma.dpr());Bt.setClearColor(0,0);var Yt=new ro,yt=new Ft(30,1,.005,10),pT=new w(-.5,.78,.55).normalize(),En,rl=null,Ps=null,Mn=null,cl="completa",va=!1,Hi=!0,ht=()=>{Hi=!0};function Ev(i){let e=Pn.degToRad(yt.fov),t=2*Math.atan(Math.tan(e/2)*yt.aspect);return i/Math.sin(Math.min(e,t)/2)*(yt.aspect<1?.72:1.04)}function lh(i){let e=(t,n,r,a)=>{let s=new w(...t);return{p:s.clone().addScaledVector(new w(...n).normalize(),Ev(yt.aspect<1&&a||r)),t:s}};if(i==="escala"){let t=Sn?Ds(Sn.nivel,.03,.22):.11;return e([0,t,0],[.05,.06,1],.06,.075)}return i==="boca"?e([-.01,.235,0],[.25,.9,1],.07):e([-.04,yt.aspect<1?.105:.09,.05],[.16,.3,1],.22,.16)}function tf(i){yt.position.copy(i.p),En&&(En.target.copy(i.t),En.update()),yt.lookAt(i.t)}function Tv(i,e){if(!e){tf(i),Mn=null;return}Mn={t0:performance.now(),dur:e,p0:yt.position.clone(),p1:i.p,q0:En.target.clone(),q1:i.t}}function br(i,e=!1){al(),va=!1,cl=i,document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===i))),Tv(lh(i),e?0:850)}function al(){let i=ae("lienzo"),e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;Bt.setSize(e,t,!1),Bt.domElement.style.width=`${e}px`,Bt.domElement.style.height=`${t}px`,yt.aspect=e/t,yt.updateProjectionMatrix(),ht()}var sn={},sl=[],Ls=[],Si={},wv={},hv={revisar:["probeta"],leer:["probeta"],inclinar:["probeta"],mirar:["probeta"],protector:["probeta_protector"],verter:["vaso"],gotero:["gotero"],meter_solido:["solido"]},gr=[],nf=null,ii=null,fn=null,fa=null,Sn=null,Kp=null,Jp=null,$p=null,Ei=null,Cs=null,qp=null,pa=null,As=null,Mi=null,ni={},On=.25,tl=.035,Is=.095;function Av(i){for(;i;){if(i.userData?.nombre)return i.userData.nombre;if(i.name&&sn[i.name])return i.name;i=i.parent}return null}function Rv(i){for(;i;){if(gr.some(e=>e.nodo===i.name))return i.name;i=i.parent}return null}function fT(i){return i?i==="probeta_protector"?"protector":i.startsWith("probeta")?"probeta":i.startsWith("vaso")?"verter":i==="gotero"?"gotero":i==="solido"?"solido":null:null}var mT=i=>i.material?.userData?.tipo,ba=(i,e,t="toon")=>xp({name:i,userData:{cv_tipo:t,cv_hex:e}});function _a(i,e,t=6e-4){let n=new lt(i,e);return t&&Ur(n,t),n}var gT=(i,e=28)=>new ts(i.map(([t,n])=>new re(t,n)),e);function vT(){let i=new Ht;i.name="gotero",i.userData.nombre="gotero";let e=ba("gotero_plastico","EEF1F3");i.add(_a(gT([[7e-4,0],[.0011,0],[.0029,.014],[.0029,.112],[.0055,.118],[.0075,.13],[.0072,.145],[.004,.152],[0,.153]]),e));for(let n=1;n<=3;n++){let r=_a(new Jn(.00295,.00295,5e-4,16),ba("gotero_raya","7D8796"),0);r.position.y=.03+n*.012,i.add(r)}let t=new lt(new Jn(.012,.012,.16,10),new kt({visible:!1}));return t.position.y=.08,t.userData.nombre="gotero",i.add(t),Ls.push(t),i}function bT(){let i=new es(1,2),e=i.attributes.position;for(let n=0;n<e.count;n++){let r=e.getX(n),a=e.getY(n),s=e.getZ(n),o=1+.07*Math.sin(r*7.1+a*3.3)+.05*Math.cos(s*6.2);e.setXYZ(n,r*.011*o,(a+1)*.0195*o,s*.0098*o)}i.computeVertexNormals();let t=new Ht;return t.add(_a(i,ba("piedra","8D8A84"))),t.userData.acomodar=n=>{t.children[0].rotation.set(0,0,n?.18:0)},t.userData.mesa={rot:new bn(0,.5,Math.PI/2),y:.0108},t}function _T(){let i=new Ht,e=.008,t=["7FB6A5","6A9BD1","D9A35A","7FB6A5","C77A8A"];for(let n=0;n<5;n++)i.add(_a(new Cr(e,20,14),ba(`canica_${n}`,t[n],"toon")));return i.userData.acomodar=n=>i.children.forEach((r,a)=>{n?r.position.set((a%2?1:-1)*.0049,e+a*.0126,0):r.position.set([-.012,.004,.02,-.004,.012][a],e,[.006,-.008,.004,.014,.018][a])}),i.userData.mesa={rot:new bn(0,0,0),y:0},i}function xT(){let i=new Ht,e=ba("tornillo","9AA1AB","metal"),t=_a(new Jn(.004,.004,.05,16),e);t.position.y=.025;let n=_a(new Jn(.0075,.0075,.0055,6),e);n.position.y=.0528;let r=new Ht;return r.add(t,n),i.add(r),i.userData.acomodar=a=>{r.rotation.set(0,0,a?.22:0)},i.userData.mesa={rot:new bn(0,-.4,Math.PI/2),y:.0075},i}function yT(){let i=new Ht;i.name="tina",i.userData.nombre="tina";let e=ba("tina","8E9AA8"),{ancho:t,fondo:n,alto:r}=mr,a=.004;for(let[s,o,l,c,h,u]of[[t,a,n,0,a/2,0],[t,r,a,0,r/2,n/2],[t,r,a,0,r/2,-n/2],[a,r,n,t/2,r/2,0],[a,r,n,-t/2,r/2,0]]){let f=_a(new Kn(s,o,l),e);f.position.set(c,h,u),i.add(f)}return i.position.set(mr.x,0,mr.z),i}function MT(i){let[e,t]=i;for(let h of i)h.traverse(u=>{/^(probeta|vaso)/.test(u.name)&&(sn[u.name]=u)});fn=sn.probeta,fa=t;for(let h of Object.keys(hv))Si[h]={material:Ms(),mallas:[]};ii=new Ht,ii.position.set(lv,0,0),Yt.add(ii),e.position.x=-lv,ii.add(e),t.position.copy(Sv),Yt.add(t);for(let h of["vaso_arena","vaso_sal"])sn[h]&&(sn[h].visible=!1);let n=new lt(new Kn(.78,.002,.5),ba("mesa_p","C9CFD8"));n.position.set(-.06,-.0011,.03),Yt.add(n),qp=yT(),Yt.add(qp),Ei=vT(),Yt.add(Ei),Cs=new lt(new Cr(.0018,10,8),new kt({color:"#5a9fd6"})),Cs.visible=!1,Cs.raycast=()=>{},Yt.add(Cs),ni.piedra=bT(),ni.canicas=_T(),ni.tornillo=xT();for(let[h,u]of Object.entries(ni)){u.name=`solido_${h}`,u.userData.nombre="solido";let f=new lt(new Cr(.026,10,8),new kt({visible:!1}));f.position.y=.012,f.userData.nombre="solido",u.add(f),Ls.push(f),u.userData.zona=f,Yt.add(u)}pa=new lt(new Ka(.06,36),new kt({color:"#9cc8e8",transparent:!0,opacity:.55,depthWrite:!1})),pa.rotation.x=-Math.PI/2,pa.position.set(-.045,4e-4,.05),pa.scale.set(1,.7,1),pa.visible=!1,Yt.add(pa);let r=[];for(let h of[...i,Ei,qp,...Object.values(ni)])h.traverse(u=>{u.isMesh&&u.material.visible!==!1&&r.push(u)});for(let h of r){if(h.parent?.isMesh&&h.geometry===h.parent.geometry)continue;let u=Av(h);i.some(p=>{let d=h;for(;d;){if(d===p)return!0;d=d.parent}return!1})&&(h.material=xp(h.material));let f=mT(h);if(f==="liquido"){u==="probeta_menisco"&&(h.material.transparent=!0,h.material.depthWrite=!1,h.material.uniforms.uOpacidad.value=.7,h.renderOrder=1,h.raycast=()=>{});continue}f==="vidrio"&&h.material.uniforms?.uOpacidad&&(h.material.uniforms.uOpacidad.value=.42),sl.push(h),(i.includes(h.parent)||/^(probeta|vaso)/.test(u||""))&&(f==="toon"||f==="metal"||f==="coral")&&Ur(h,QE(h,{}));for(let[p,d]of Object.entries(hv)){if(f==="vidrio"||!d.some(g=>{let m=h;for(;m;){if(m.name===g||m.userData?.nombre===g||g==="solido"&&m.userData?.nombre==="solido")return!0;m=m.parent}return!1}))continue;let v=Ur(h,.0017,Si[p].material);v.visible=!1,v.renderOrder=2,Si[p].mallas.push(v)}}Mi=sn.probeta_protector.clone(),Mi.name="probeta_protector",Yt.add(Mi),Mi.position.set(-.085,0,.085),Mi.rotation.set(0,0,0),Mi.updateMatrixWorld(!0),Mi.position.y-=new bt().setFromObject(Mi).min.y,Mi.traverse(h=>{h.isMesh&&!(h.parent?.isMesh&&h.geometry===h.parent.geometry)&&sl.push(h)}),Mi.visible=!1,t.updateMatrixWorld(!0);let a=new bt().setFromObject(sn.vaso_cuerpo);tl=(a.max.x-a.min.x)/2,Is=a.max.y-a.min.y;let s=new lt(new Jn(tl*1.02,tl*1.02,Is,32,1,!0),new kt({visible:!1}));s.position.set(0,Is/2,0),s.userData.nombre="vaso_cuerpo",t.add(s),Ls.push(s),Si.verter.mallas.push(s),fn.updateMatrixWorld(!0),On=new bt().setFromObject(sn.probeta_cuerpo).max.y;let o=new lt(new Jn(.024,.024,On,12),new kt({visible:!1}));o.position.y=On/2,o.userData.nombre="probeta_cuerpo",fn.add(o),Ls.push(o);for(let h of["revisar","leer","inclinar","mirar"])Si[h].mallas.length||Si[h].mallas.push(o);let l=new lt(new Kn(.02,.03,.02),new kt({visible:!1}));l.position.y=On*.62,l.raycast=()=>{};let c=new Ht;c.add(l),fn.add(c);for(let h of["revisar","leer","inclinar","mirar"])wv[h]=[l];As=new lt(new Kn(6e-4,.03,6e-4),new kt({color:"#39404d"})),As.position.set(.004,.022,.0147),As.rotation.z=.5,As.visible=!1,fn.add(As),sn.probeta_liquido.scale.y=iT,fn.updateMatrixWorld(!0),Sn=Op(sn.probeta_liquido,{tabla:uT}),Kp=Op(sn.vaso_liquido,{tabla:hT}),Jp=Fp(Yt),$p=Fp(Yt)}var vr=0,ol=!1,Cv=0,ch=0,Me={pose:"casa",k:1,de:null,t0:0,activo:!1,pendientes:0,tSig:0,tHold:0,sacando:!1,cayendo:null,tSuelto:0},_t=null,Xp=new Nt,rP=new Nt,uv=new w,aP=new w;function ST(i){let e=Sn&&B.agua+B.sumergido>.05?Sn.nivel:.0122;return i==="arriba"?{p:uv.set(.003,On+.012,0).clone(),q:Xp.identity().clone()}:i==="dentro"?{p:uv.set(.003,Math.max(.022,e-.012),0).clone(),q:Xp.identity().clone()}:{p:lT.clone(),q:Xp.setFromEuler(new bn(0,0,-Math.PI/2)).clone()}}function hh(i){Me.pose!==i&&(Me.de={p:Ei.position.clone(),q:Ei.quaternion.clone()},Me.pose=i,Me.k=0,Me.t0=performance.now())}var dv=()=>Me.k>=1&&Me.pose!=="casa";function ET(i=1){return fn.updateMatrixWorld(!0),{p:fn.localToWorld(new w(0,.0125+(1-i)*(On-.06),0)),q:fn.getWorldQuaternion(new Nt)}}function TT(i,e){if(!ii)return;let t=Pn.degToRad(B.inclinacion);ii.rotation.z=t,ii.position.y=.15*da(Ds((B.inclinacion-60)/40,0,1)),sn.probeta_protector.visible=B.protector==="puesto",Mi.visible=B.protector!=="puesto",As.visible=B.rota,pa.visible=B.charco,vr=Ds(vr+(ol&&B.vaso>0&&Nn()?1:-1)*e/450,0,1);let n=da(vr),r=new w(-tl,Is,0),a=new bn(0,0,cv),s=r.clone().applyEuler(a),o=new w(.002-s.x,On+.03-s.y,0);fa.position.lerpVectors(Sv,o,n),fa.position.y+=Math.sin(vr*Math.PI)*.02,fa.rotation.set(0,0,cv*n),Kp.volumen=B.vaso,Kp.actualizar(),ii.updateMatrixWorld(!0),Sn.volumen=Math.min(sh,Rs()),Sn.actualizar();let l=Sn.nivel;if(sn.probeta_menisco.visible=Nn()&&Rs()>.05,sn.probeta_menisco.position.y=.012+.001913*Math.min(sh,Rs()),B.vertiendo){fa.updateMatrixWorld(!0);let u=fa.localToWorld(r.clone()),f=Math.max(.0125,Rs()>.05?l:.0125);Jp.mostrar([u,new w(u.x*.5+.001,u.y-.008,0),new w(.002,u.y-.03,0),new w(.002,f,0)],Zp()<1?.0011:.0019)}else Jp.ocultar();if(!Nn()&&Sn.exceso()>.01){let u=j0(Sn,[],e/1e3,{chorro:$p,piso:0});u.salio>0&&(B.agua=Math.max(0,B.agua-u.salio),u.fin&&Math.abs(u.fin.x-mr.x)<mr.ancho/2&&Math.abs(u.fin.z-mr.z)<mr.fondo/2||(B.derramado=!0,B.charco=!0),i-ch>120&&(Qt.verter(.6),ch=i))}else $p.ocultar();Me.k<1&&(Me.k=Math.min(1,(i-Me.t0)/320));let c=ST(Me.pose),h=da(Me.k);if(Me.de?(Ei.position.lerpVectors(Me.de.p,c.p,h),Ei.quaternion.slerpQuaternions(Me.de.q,c.q,h)):(Ei.position.copy(c.p),Ei.quaternion.copy(c.q)),Me.pose!=="casa"&&(Ei.position.y+=Math.sin(Me.k*Math.PI)*.03),Cs.visible=!!Me.cayendo&&B.modo==="normal",Me.cayendo){let u=Me.cayendo.k;Cs.position.set(.003,Me.cayendo.y0+(Me.cayendo.y1-Me.cayendo.y0)*u*u,0)}for(let[u,f]of Object.entries(ni)){let p=u===B.solido_elegido;if(f.visible=p,f.userData.zona.visible=p&&!(B.solido>0),!p||Hr)continue;let d=B.solido>0&&(!_t||_t.tipo!=="sale");f.userData.acomodar(d&&(!_t||_t.tipo!=="casa"));let v=_t?Math.min(1,(i-_t.t0)/_t.dur):1;if(d){let g=ET(_t?_t.tipo==="cae"?v*v:da(v):1);_t&&v<.15&&_t.de?f.position.lerpVectors(_t.de,g.p,v/.15):f.position.copy(g.p),f.quaternion.copy(g.q)}else if(_t?.tipo==="sale"){let g=_t.de,m=new w(mr.x,.006,mr.z);f.position.lerpVectors(g,m,da(v)),f.position.y+=Math.sin(v*Math.PI)*.03}else{let g=f.userData.mesa,m=cT.clone().setY(g.y);_t?.tipo==="casa"?(f.position.lerpVectors(_t.de,m,da(v)),f.position.y+=Math.sin(v*Math.PI)*.05):f.position.copy(m),f.quaternion.setFromEuler(g.rot)}if(_t&&v>=1){let g=_t.tipo;_t=null,g==="sale"&&(_t={tipo:"casa",t0:i+500,dur:700,de:f.position.clone()}),(g==="resbala"||g==="cae")&&Qt.gota(.15)}}}var Zp=()=>(performance.now()-Cv)/1e3;function wT(i,e){let t=i/1e3,n=B.agua,r=!1;if(B.ojosMeta!==null){let s=B.ojosMeta-B.ojos,o=160*t;B.ojos=Math.abs(s)<=o?B.ojosMeta:B.ojos+Math.sign(s)*o,B.ojos===B.ojosMeta&&(B.ojosMeta=null),r=!0}if(!ae("respuesta").hidden)return r;let a=B.vertiendo;if(B.vertiendo=ol&&vr>=1&&B.vaso>0&&Nn(),B.vertiendo&&!a&&(Cv=performance.now()),a&&!B.vertiendo&&B.vaso<=0&&on("El vaso se quedó sin agua: llénalo otra vez en «Material»."),B.vertiendo){let s=Math.min(B.vaso,(Zp()<1?rT:aT)*t);B.agua+=s,B.vaso-=s,e-ch>120&&(Qt.verter(Zp()<1?.3:.8),ch=e)}if((ol||vr>0&&vr<1)&&(r=!0),Me.k<1&&(r=!0),dv()&&Me.pose==="arriba"&&!Me.cayendo&&(Me.pendientes>0||Me.activo&&e>=Me.tSig)){Me.pendientes>0&&Me.pendientes--;let s=Math.max(100,330-230*Math.min(1,(e-Me.tHold)/2e3));Me.tSig=e+s;let o=Rs()>.05?Sn.nivel:.0125;Me.cayendo={t0:e,k:0,y0:On+.01,y1:o,dur:Math.min(380,140+1400*Math.sqrt(Math.max(0,On-o)*.01))}}if(Me.cayendo&&(Me.cayendo.k=Math.min(1,(e-Me.cayendo.t0)/Me.cayendo.dur),Me.cayendo.k>=1&&(Me.cayendo=null,B.agua+=Mv,Qt.gota(.6),kr(4),Vn()),r=!0),Me.sacando&&dv()&&Me.pose==="dentro"&&B.agua>0&&(B.agua=Math.max(0,B.agua-sT*t),r=!0),!Me.activo&&!Me.sacando&&!Me.cayendo&&!Me.pendientes&&Me.pose!=="casa"&&e-Me.tSuelto>1500&&hh("casa"),Me.pose!=="casa"&&(r=!0),B.sumergido=oh(),Nn()&&Rs()>sh&&(B.agua=Math.max(0,sh-B.sumergido),B.sumergido=oh(),B.derramado||(Qt.vertido(),kr(30)),B.derramado=!0,B.charco=!0),B.rota&&B.agua>0&&(B.agua=Math.max(0,B.agua-oT*t),r=!0),B.solido>0&&B.inclinacion>95&&!_t){let s=ni[B.solido_elegido];B.solido=0,B.de_golpe=!1,B.sumergido=0,_t={tipo:"sale",t0:e,dur:600,de:s.position.clone()},Qt.vidrio()}return _t&&(r=!0),B.charco&&Nn()&&B.agua<.1&&!_r?.reto.activo&&(B.charco=!1,B.derramado=!1),Math.abs(B.agua-n)>1e-6&&(B.respondio=!1,r=!0),r||!Nn()||B.orilla>e||B.pistaGotero>e}var Pv=4500,pv=0;function on(i,e=Pv){let t=B.modo==="ocular"?ae("o-aviso"):ae("aviso");B.modo==="ocular"?t.textContent=i:ae("aviso-texto").textContent=i,t.hidden=!1,clearTimeout(pv),pv=setTimeout(hl,e)}function hl(){ae("aviso").hidden=!0,ae("o-aviso").hidden=!0}var rf=null,Lv=[],AT={se_paso:i=>`Te pasaste de la raya de ${i.objetivo}: el agua quedó arriba. Saca el agua de más con el gotero: arrástralo hacia abajo, dentro de la probeta.`,derrame:()=>"¡Se derramó! Pasó de 112 mL y el agua salió por el pico a la mesa. Arriba de 100 ya no hay rayas: vacíala y empieza con menos.",solido_de_golpe:()=>"¡Cayó de golpe! Salpicó agua y el golpe estrelló el fondo: el agua se sale. Inclina la probeta para que el sólido resbale.",no_cubre:()=>"El sólido asoma sobre el agua: lo que subió el nivel es menos que su volumen. Necesitas más agua desde el principio."},fv={inclinada:()=>"La probeta está inclinada: el agua toca dos rayas distintas. Tócala para ponerla de pie y vuelve a leer.",paralaje:i=>`Leíste con los ojos ${i.ojos>0?"arriba":"abajo"} del agua: la raya parece otra. Mira cómo cambia al bajar a nivel y vuelve a leer.`,contestar_pasado:i=>`El agua quedó arriba de la raya de ${i.objetivo}: así no vale. Saca el agua de más con el gotero hasta la raya.`,orilla_del_menisco:()=>"Leíste en la orilla de la curva, donde el agua se sube por el vidrio. Se lee en lo más bajo: mira las dos líneas."},RT=["inclinada","paralaje","contestar_pasado","orilla_del_menisco"];function CT(i,e){on(AT[i.id]?.(e)||i.consecuencia,6e3),kr(30),i.id==="se_paso"&&(B.pistaGotero=performance.now()+7e3),ht()}function Vn(){B.respondio=!1,ht()}function Iv(i){let e=Math.round(Ds(i,0,110)*10)/10;e!==B.inclinacion&&(Math.floor(e/15)!==Math.floor(B.inclinacion/15)&&Qt.trinquete(.2),B.inclinacion=e<2?0:e,Vn())}function Dv(){B.inclinacion>0&&(B.inclinacion=0,Qt.vidrio(),kr(10),Vn())}function Nv(){B.revisada=!0,Vn(),on(B.rota?"Está estrellada: no la uses. Pide otra en «Material» y avisa a tu maestra o maestro.":"Revisada: el vidrio está entero, sin grietas ni despostilladas.")}function Ov(){B.protector=B.protector==="puesto"?"quitado":"puesto",Qt.pinza(),Vn(),B.protector==="quitado"&&on("Sin el anillo de plástico, si la probeta se cae pega el vidrio. Tócalo para regresarlo.")}function Qp(i){if(i&&!Nn()){on("Ponla de pie para verter: toca la probeta.");return}if(i&&B.vaso<=0){on("El vaso ya no tiene agua: llénalo en «Material».");return}if(i&&B.rota){on("Está estrellada: el agua se sale. Pide otra probeta en «Material».");return}ol=i,ht()}function af(i){if(!Nn()){on("Ponla de pie para verter.");return}let e=Math.min(B.vaso,i);B.agua+=e,B.vaso-=e,Qt.servir(),Vn()}function dh(i=performance.now()){return Nn()?(Me.activo=!0,Me.pendientes=Math.max(Me.pendientes,1),Me.tHold=i,Me.tSig=i+330,Me.sacando=!1,hh("arriba"),ht(),!0):(on("Ponla de pie para agregar gotas."),!1)}function ph(i){i&&!Nn()||(Me.sacando=i,i?(Me.activo=!1,Me.pendientes=0,hh("dentro")):(Me.tSuelto=performance.now(),hh("arriba")),ht())}function sf(){Me.activo=!1,Me.tSuelto=performance.now(),Me.sacando&&ph(!1),ht()}function Fv(i){i>0?dh()&&(Me.activo=!1):(B.agua=Math.max(0,B.agua-Mv),Qt.gota(.8),Vn()),Me.tSuelto=performance.now()}function Uv(i=null){if(B.solido>0||_t)return;let e=ga[B.solido_elegido],t=ni[B.solido_elegido],n=B.inclinacion<20;B.solido=e.volumen,B.sumergido=oh(),_t={tipo:n?"cae":"resbala",t0:performance.now(),dur:n?260:1100,de:i||t.position.clone()},n?(B.de_golpe=!0,B.agua=Math.max(0,B.agua-Math.min(2,B.agua)),B.solido_elegido!=="canicas"&&(B.rota=!0,setTimeout(()=>Qt.crujido(),230)),Qt.vidrio(),kr(40)):(Qt.vidrio(),on("Resbaló por la pared, despacio. Ahora ponla de pie para leer.",3e3)),Vn()}function fh(i){B.ojosMeta=null,B.ojos=Ds(Math.round((B.ojos+i)*10)/10,-120,120),Vn()}function mh(i){let e=typeof i=="number"?i:Lp(i);if(!Number.isFinite(e))return"Escribe el número en mililitros, por ejemplo 37";let t=!!_r?.reto.activo,n=xt.derivar({...Ns(),respuesta:e,respondio:!0}),r=RT.map(o=>Lv.find(l=>l.id===o)).filter(o=>o&&o.f(n));for(let o of r)ji.error(o.id);let a=B.pregunta==="volumen"?n.volumen_del_solido:n.nivel;if(ji.anotar("respuestas",{dif:+(e-a).toFixed(2),ojos:Math.round(B.ojos),pregunta:B.pregunta,reto:t?_r.actual().id:null}),r.some(o=>o.id==="paralaje")&&(B.ojosMeta=0,Qt.tope(.4)),r.some(o=>o.id==="orilla_del_menisco")&&(B.orilla=performance.now()+8e3),r.some(o=>o.id==="contestar_pasado")&&(B.pistaGotero=performance.now()+7e3),t)return B.respuesta=e,xa(!1),!_r.revisar({...Ns(),respuesta:e},{final:!0})&&r.length&&on(fv[r[0].id](n),6e3),ht(),!0;if(r.length)return kr(30),ht(),fv[r[0].id](n);B.respuesta=e,B.respondio=!0;let s=B.pregunta==="volumen"?1:.5;return Math.abs(e-a)>s?(ht(),B.pregunta==="volumen"?"No coincide: lee el nivel nuevo con los ojos a nivel y réstale el de antes.":"No coincide: busca el número de abajo y cuenta las rayas hasta lo más bajo de la curva."):(on(B.pregunta==="volumen"?`¡Bien! El sólido mide ${e} mL: lo que subió el agua.`:`¡Bien! Marca ${e} mL.`,3e3),xa(!1),ht(),!0)}function xa(i=!0){if(ae("respuesta").hidden=!i,!i){ht();return}ae("respuesta-titulo").textContent=B.pregunta==="volumen"?"¿Cuánto subió el agua?":"¿Cuánto marca?",ae("respuesta-sub").textContent=B.pregunta==="volumen"?"Nivel con el sólido menos nivel sin él, en mililitros. El reloj se detiene mientras escribes.":"Escríbelo en mililitros. El reloj se detiene mientras escribes.",ae("respuesta-nota").hidden=!0,ae("respuesta-valor").value="",ah||ae("respuesta-valor").focus()}var Ut=null,Dn=null,_r=null,ji=null,en=null,nl=0,Bv=-1,el=0,PT=new Set(["verter","inclinar","meter_solido","revisar","protector"]),LT={normal:{},ocular:{mirar:".b-paso[data-control=mirar]"}};function IT(){let{nota:i,...e}=xt.datos.arranque_usar||{};return{...dT,...xt.inicial,...e,modo:B.modo,conocer:B.conocer}}function ef(i){let{nota:e,...t}=i||{};Object.assign(B,IT(),t),ol=!1,vr=0,_t=null,Hr=null,Object.assign(Me,{pose:"casa",k:1,de:null,activo:!1,pendientes:0,sacando:!1,cayendo:null}),B.sumergido=oh(),rf?.reiniciar(),ht()}function DT(){Lv=xt.errores.filter(n=>n.al_responder&&n.f);let i=xt.errores.filter(n=>n.f&&n.cuenta).map(n=>n.id);ji=U0("probeta-sesion-v1",i),window.__sesion=ji,rf=z0(xt.errores.filter(n=>!n.al_responder),{sesion:ji,alEntrar:CT}),Ut=F0({pasos:xt.guiame,sesion:ji,arranque:xt.arranqueGuia,aplicar:n=>ef(n),responder:(n,r)=>mh(r),listo:"Mediste como en el laboratorio: 50 mL con los ojos a nivel, el volumen de la piedra por desplazamiento y la probeta vacía, de pie y protegida.",alListo:()=>{nl||(nl=setTimeout(()=>{nl=0,Ut.G.paso>=xt.guiame.length&&ll(!1)},Pv))}}),Ut.llenarLista(),Dn=N0({partes:sn,parteDe:Rv,parteEn:cf,camara:yt,lienzo:Bt.domElement,escena:ae("escena"),zonaLibre:FT,titulo:()=>nf?.f[0]||"",activo:()=>B.modo==="normal",cambio:ht,grosor:9e-4});let e={justo_37:"37 mL justos: vertiste despacio, terminaste gota a gota y leíste con los ojos a nivel.",piedra:n=>`Lo que subió el agua es el volumen de la piedra. Resbaló por la pared y la probeta quedó entera (${Math.round(n/1e3)} s).`},t=xt.retos.filter(n=>!n.usa&&n.condiciones.length&&n.condiciones.every(r=>r.f)).map(n=>H0(n,{empezar:()=>{Ut.G.activa&&ll(!1),B.modo==="ocular"&&Os(),br("completa"),ht()},alEmpezar:r=>{on(`¡Reto! ${r.datos.texto}`),ht()},bien:e[n.id]||"¡Reto logrado!",fueraDeTiempo:"Se acabó el tiempo. Recuerda: vierte despacio, termina con el gotero y lee lo más bajo de la curva con los ojos a nivel."}));_r=G0({preguntas:xt.preguntas,retos:t,sesion:ji,abrirResumen:ul,vibrar:kr,barajar:!0,aplicar:n=>ef(n),perfecto:"¡Perfecto! Ahora demuéstralo con la probeta.",repaso:"Repasa con «Conocer» o sigue con el reto práctico."})}function ul(i=!0){if(ae("resumen").hidden=!i,!i)return;let e=ji.datos(),t=e.respuestas||[],n=B0(e,xt.resumenErrores.filter(([r])=>xt.errores.some(a=>a.id===r&&a.f)),xt.preguntas.length);n.push(["Lecturas escritas / diferencia media",t.length?`${t.length} / ${(t.reduce((r,a)=>r+Math.abs(a.dif),0)/t.length).toFixed(1)} mL`:"—"]),k0(ae("resumen-lista"),n),ae("resumen-ok").focus()}function ll(i=!0){clearTimeout(nl),nl=0,hl(),i&&B.modo==="ocular"&&Os(),Ut.reiniciar(i),ae("pasos").hidden=!i,ae("b-guia").setAttribute("aria-pressed",String(i)),i?(ae("ficha").hidden=!0,ae("pista").hidden=!0,Dn.quitar(),B.modo==="normal"&&br("completa")):(ae("pista").hidden=!1,B.objetivo=0),Bv=-1,ht()}function NT(i){let e=Ut.actual(i);return e?{control:e.control,id:e.paso.id,pide:e.paso.pide,cadaCuadro:e.cadaCuadro,texto:`Paso ${e.n} de ${e.de} · ${e.texto}`}:null}var mv="";function OT(){let i=en?`${B.modo}:${Ut.G.paso}`:"";i!==mv&&(mv=i,en&&B.modo==="normal"&&!Hn.activo&&(cl!=="completa"||va)&&br("completa"))}function of(i,e=gr.find(t=>t.nodo===i)){B.modo!=="normal"||!e||(nf=e,D0(e.f),ae("pista").hidden=!0,Dn.seleccionar(e.nodo),ae("etiqueta").textContent=e.f[0],e.nodo==="probeta_cuerpo"&&(B.revisada=!0,ht()))}function dl(i=!B.conocer){B.conocer=i,ae("b-conocer").setAttribute("aria-pressed",String(i)),ae("conocer-banda").hidden=!i,ae("pista").hidden=i||Ut.G.activa,i||(zv(!1),ae("ficha").hidden=!0,Dn.quitar(),nf=null)}var Hn={activo:!1,i:0};function gh(i){Hn.i=Ds(i,0,gr.length-1);let e=gr[Hn.i];of(e.nodo,e),ae("rec-num").textContent=`${Hn.i+1} de ${gr.length}`,ae("rec-ant").disabled=Hn.i===0,ae("rec-sig").disabled=Hn.i===gr.length-1;let t,n;if(e.punto)fn.updateMatrixWorld(!0),t=new w(...e.punto).applyMatrix4(fn.matrixWorld),n=.05;else{let r=Dn.caja();t=r.getCenter(new w),n=Math.min(.16,r.getSize(new w).length())}va=!1,Tv({p:t.clone().addScaledVector(new w(.45,.4,1.1).normalize(),Math.max(Ev(Math.max(n*.55,.03))*1.35,.12)),t},900)}function kv(){B.modo==="normal"&&(B.conocer||dl(!0),Hn.activo=!0,ae("conocer-banda").hidden=!0,ae("recorrido").hidden=!1,ae("escena").classList.add("enfoque"),gh(0))}function zv(i=!0){Hn.activo&&(Hn.activo=!1,ae("recorrido").hidden=!0,ae("escena").classList.remove("enfoque"),ae("conocer-banda").hidden=!B.conocer,ae("ficha").hidden=!0,Dn.quitar(),i&&br("completa"))}function FT(){let i=Bt.domElement.getBoundingClientRect(),e=0;for(let r of[ae("vistas"),document.querySelector(".barra"),ae("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.bottom<i.top+i.height*.6&&(e=Math.max(e,a.bottom-i.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),n=t.left>i.left+i.width/2||t.height===0?i.height:Math.min(i.height,t.top-i.top-8);return{r:i,arriba:e>i.height*.6?0:e,abajo:Math.max(n,e+60)}}var vh=new Pr,gv=new re;function lf(i){let e=Bt.domElement.getBoundingClientRect();gv.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),vh.setFromCamera(gv,yt)}var Gv=i=>{for(;i;i=i.parent)if(!i.visible)return!1;return!0};function cf(i){lf(i);let e=vh.intersectObjects([...sl,...Ls],!1).find(n=>Gv(n.object));if(!e)return null;let t=e.object.userData.nombre;return t&&gr.some(n=>n.nodo===t)?t:Rv(e.object)}function il(i){lf(i);for(let e of vh.intersectObjects([...sl,...Ls],!1)){if(!Gv(e.object))continue;let t=Av(e.object),n=fT(t);return n==="solido"&&B.solido>0&&(n="probeta"),n?{control:n,nombre:t}:null}return null}function Vi(i){let e=Bt.domElement.getBoundingClientRect(),t=i.clone().project(yt);return{x:e.left+(t.x+1)/2*e.width,y:e.top+(1-t.y)/2*e.height}}var ct=null,Hr=null,vv=new vn,Yp=new w;function UT(){let i=Bt.domElement;i.addEventListener("pointerdown",t=>{if(B.modo!=="normal"||ct)return;let n=B.conocer?null:il(t);if(!n){ct={conocer:!0,x0:t.clientX,y0:t.clientY,id:t.pointerId};return}let r=performance.now();ct={...n,x0:t.clientX,y0:t.clientY,id:t.pointerId,movio:!1,t0:r,th0:B.inclinacion},n.control==="probeta"&&(ii.updateMatrixWorld(!0),ct.P=Vi(ii.localToWorld(new w(0,0,0))),ct.a0=Math.atan2(ct.P.x-t.clientX,ct.P.y-t.clientY),ct.lejos=Math.hypot(ct.P.x-t.clientX,ct.P.y-t.clientY)>40),n.control==="verter"&&Qp(!0),n.control==="gotero"&&dh(r),En.enabled=!1;try{i.setPointerCapture(t.pointerId)}catch{}ht()}),i.addEventListener("pointermove",t=>{if(!ct||ct.conocer||t.pointerId!==ct.id)return;let n=t.clientX-ct.x0,r=t.clientY-ct.y0;if(!ct.movio&&Math.hypot(n,r)>8&&(ct.movio=!0,ct.control==="solido"&&!(B.solido>0))){let a=ni[B.solido_elegido];vv.setFromNormalAndCoplanarPoint(yt.getWorldDirection(new w).negate(),a.position.clone().setY(a.position.y+.02)),Hr={id:B.solido_elegido}}if(ct.movio)if(ct.control==="probeta"){let a=Math.atan2(ct.P.x-t.clientX,ct.P.y-t.clientY);Iv(ct.lejos?ct.th0+Pn.radToDeg(a-ct.a0):ct.th0-n*.5)}else ct.control==="gotero"&&r>25&&!Me.sacando?ph(!0):Hr&&(lf(t),vh.ray.intersectPlane(vv,Yp)&&(ni[Hr.id].position.copy(Yp).setY(Math.max(.004,Yp.y)),ht()))});let e=t=>{if(!ct||t.pointerId!==ct.id)return;let n=ct;if(ct=null,En.enabled=!0,n.control==="verter"&&Qp(!1),n.control==="gotero"&&sf(),Hr){let a=Hr.id,s=ni[a].position.clone();Hr=null,ii.updateMatrixWorld(!0);let o=Vi(fn.localToWorld(new w(0,On,0))),l=Math.max(46,Math.hypot(Vi(fn.localToWorld(new w(.03,On,0))).x-o.x,1)*1.6);Math.hypot(t.clientX-o.x,t.clientY-o.y)<l?Uv(s):(_t={tipo:"casa",t0:performance.now(),dur:450,de:s},on("Suéltalo en la boca de la probeta, arriba del tubo.",2500)),ht();return}if(ht(),n.movio||Math.hypot(t.clientX-n.x0,t.clientY-n.y0)>8)return;if(n.conocer){let a=cf(t);a&&B.conocer&&of(a);return}let r=Ut?.G.activa?en?.control:null;n.control==="probeta"?r==="revisar"&&!B.revisada?Nv():Nn()?hf():Dv():n.control==="protector"?Ov():n.control==="solido"&&on("Arrástralo hasta la boca de la probeta. Antes, inclina la probeta: arrastra su boca hacia la izquierda.",4e3)};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",t=>{ct&&t.pointerId===ct.id&&e(t)})}var tn=ae("campo"),BT=tn.getContext("2d"),Hv=tv({nombre:"la lectura de cerca de la probeta",lienzo:()=>tn,debeVerse:()=>B.modo==="ocular"&&tn.getBoundingClientRect().width>0,detalle:()=>`lado ${tn.width}×${tn.height}`}),Vv=nv({nombre:"la vista 3D de la probeta",lienzo:()=>Bt.domElement,debeVerse:()=>ae("cargando").hidden}),ri=null;function kT(i){let e=ga[B.solido_elegido];return{nivel:i.nivel,ojos:B.ojos,inclinacion:B.inclinacion,rota:B.rota,solido_mm:B.solido>0?e.alto:0,solido_tipo:B.solido_elegido,gotero:{y:Me.sacando?1:0,gota:Me.cayendo?Me.cayendo.k:null,guia:en?.control==="gotero"||B.pistaGotero>performance.now()},orilla:B.orilla>performance.now()}}function jv(){let i=tn.getBoundingClientRect(),e=ma.dprCampo(),t=Math.round((i.width||640)*e),n=Math.round((i.height||440)*e);(tn.width!==t||tn.height!==n)&&(tn.width=t,tn.height=n);let r=Ns();ri=Gp(BT,t,n,kT(r)),ri.dpr=t/(i.width||640),ae("ocular-info").textContent=r.nivel>.05?`Lo más bajo de la curva parece tocar ${(r.nivel+zp(B.ojos)).toFixed(1)} mililitros. Tus ojos están ${bv()}.`:`La probeta está vacía. Tus ojos están ${bv()}.`}var bv=()=>Math.abs(B.ojos)<=5?"a la altura del agua":`${Math.abs(Math.round(B.ojos))} mm ${B.ojos>0?"arriba":"abajo"} del agua`;function zT(i){let e=ri?.gotero;if(!e)return!1;let t=tn.getBoundingClientRect(),n=(i.clientX-t.left)*ri.dpr,r=(i.clientY-t.top)*ri.dpr;return n>=e.x0&&n<=e.x1&&r>=e.y0&&r<=e.y1}function GT(){let i=null;tn.addEventListener("pointerdown",t=>{if(ri){i={id:t.pointerId,y:t.clientY,y0:t.clientY,gotero:zT(t)},i.gotero&&dh();try{tn.setPointerCapture(t.pointerId)}catch{}}}),tn.addEventListener("pointermove",t=>{if(!i||t.pointerId!==i.id)return;if(i.gotero){t.clientY-i.y0>25*(ri.dpr>1.5,1)&&!Me.sacando&&ph(!0);return}let n=-(t.clientY-i.y)*ri.dpr/ri.ojosPx;i.y=t.clientY,fh(n)});let e=t=>{!i||t.pointerId!==i.id||(i.gotero?sf():(B.ojos=Math.round(B.ojos),ht()),i=null)};tn.addEventListener("pointerup",e),tn.addEventListener("pointercancel",e)}var Wi=null,Wv=0;function hf(){B.modo!=="ocular"&&(Wv=performance.now(),B.modo="ocular",B.de_cerca=!0,hl(),Bv=-1,B.conocer&&dl(!1),Dn?.quitar(),ae("escena").hidden=!0,ae("ocular").hidden=!1,ht())}function Os(){B.modo==="ocular"&&(B.modo="normal",B.de_cerca=!1,hl(),el=0,ae("ocular").hidden=!0,ae("escena").hidden=!1,al(),ht())}function HT(i){let e=i?.pide?i.id:null;Wi.dataset.paso!==String(e)&&(Wi.dataset.paso=String(e),Wi.replaceChildren(...e?[Ts(i.pide,t=>mh(t))]:[]),Wi.hidden=!e)}function pl(i=!0){if(ae("cajon").hidden=!i,!i)return;let e=(n,r,a,s,o)=>{let l=document.createElement("button");l.type="button",l.className="laminilla",l.dataset.muestra=n,l.setAttribute("aria-pressed",String(s));let c=document.createElement("strong");c.textContent=r;let h=document.createElement("span");return h.className="laminilla-ve",h.textContent=a,l.append(c,h),l.addEventListener("click",()=>{o(),pl(!1)}),l},t=n=>()=>{if(B.solido>0){on("Primero vacía la probeta: el sólido está dentro.");return}B.solido_elegido=n,Vn()};ae("cajon-lista").replaceChildren(...["piedra","canicas","tornillo"].map(n=>e(n,ga[n].nombre,`${ga[n].nota_corta}`,B.solido_elegido===n,t(n))),e("vaso","Llenar el vaso (200 mL)",`Ahora tiene ${Math.round(B.vaso)} mL.`,!1,()=>{B.vaso=200,Qt.servir(),Vn()}),e("otra","Otra probeta",B.rota?"Esta se estrelló: avisa a tu maestra o maestro y usa otra.":"Vacía, de pie y revisada.",!1,()=>{Object.assign(B,{agua:0,solido:0,sumergido:0,rota:!1,inclinacion:0,derramado:!1,charco:!1,de_golpe:!1,protector:"puesto"}),_t=null,Qt.vidrio(),Vn()})),ae("cajon-cerrar").focus()}var uh={i:0};function fl(i=!0){if(ae("foto-tarjeta").hidden=!i,!i)return;let e=xt.resultado.lecturas_reales.filter(a=>a.nivel_mL!=null),t=e[uh.i%e.length],n=ae("foto-lectura"),r=t.con_solido_mL??t.nivel_mL;Gp(n.getContext("2d"),n.width,n.height,{nivel:r,ojos:0},{gotero:!1}),ae("foto-pie").textContent=t.con_solido_mL!=null?`Con el sólido: ${t.con_solido_mL} mL (antes ${t.nivel_mL} mL)`:`${t.nivel_mL} mL`,ae("foto-nota").textContent=(t.nota?t.nota.charAt(0).toUpperCase()+t.nota.slice(1)+". ":"")+xt.resultado.lectura.como_se_lee,ae("foto-otra").textContent=`Otra lectura (${uh.i%e.length+1}/${e.length})`}function VT(i){if(B.rota)return"Estrellada";let e=Nn()?"de pie":B.inclinacion>90?"boca abajo":"inclinada";return i.nivel<.05?`Vacía · ${e}`:`Con agua${B.solido>0?` y ${ga[B.solido_elegido].corto}`:""} · ${e}`}function jT(i){ae("estado").textContent=VT(i),ae("v-ojos").textContent=Math.abs(B.ojos)<=5?"a nivel":`${Math.abs(Math.round(B.ojos))} mm ${B.ojos>0?"arriba":"abajo"}`}function WT(i){return Nn()?i.nivel<.05?"Está vacía: vuelve a la mesa y mantén el dedo en el vaso para verter.":i.ojos_a_nivel?"Ojos a nivel: lee la raya que toca lo más bajo de la curva. Toca el gotero para una gota; arrástralo hacia abajo para sacar.":"Pon los ojos a la altura del agua: arrastra hacia abajo o arriba sobre el dibujo.":"La probeta está inclinada: vuelve a la mesa y tócala para ponerla de pie."}var _v=0;function qT(i){let e=Math.min(100,i-(_v||i));if(_v=i,rl&&B.modo==="normal"&&rl.revisar(i),Mn){let s=Math.min(1,(i-Mn.t0)/Mn.dur),o=da(s);yt.position.lerpVectors(Mn.p0,Mn.p1,o);let l=new w().lerpVectors(Mn.q0,Mn.q1,o);En.target.copy(l),yt.lookAt(l),s>=1&&(Mn=null),Hi=!0}else B.modo==="normal"&&En?.update()&&(Hi=!0);if(xt&&wT(e,i)&&(Hi=!0),en?.cadaCuadro&&(Hi=!0),!Hi)return;if(Hi=!1,Ut){if(Ut.G.activa){let o=xt.guiame[Ut.G.paso]?.id;B.pregunta=o==="leer2"?"volumen":"nivel",Ut.G.paso>xt.guiame.findIndex(l=>l.id==="leer")&&(B.objetivo=0)}let s=Ns();rf.revisar(s),Ut.evaluar(s),en=Ut.G.activa?NT(s):null,OT()}let t=Ns();jT(t),TT(i,e),B.modo==="normal"&&cl==="escala"&&!va&&!Mn&&tf(lh("escala")),B.modo==="ocular"&&en&&PT.has(en.control)?(el?i>=el&&Os():el=i+1800,Hi=!0):el=0;let n=B.pistaGotero>i?"gotero":null,r=en?.control||n;for(let[s,o]of Object.entries(Si)){let l=B.modo==="normal"&&r===s;for(let c of o.mallas)c.visible=l&&c.material.visible!==!1}Ps?.apuntar(B.modo==="normal"&&r&&Si[r]&&!Hn.activo?wv[r]||Si[r].mallas:null),document.querySelectorAll(".guiada").forEach(s=>s.classList.remove("guiada"));let a=en&&LT[B.modo==="ocular"?"ocular":"normal"][en.control];if(a&&document.querySelector(a)?.classList.add("guiada"),ae("o-pista-guia").textContent=en?en.texto:WT(t),Wi&&HT(B.modo==="ocular"?en:null),en&&(ae("paso-acciones").hidden=!!en.pide&&B.modo==="normal"&&!ae("paso-acciones").querySelector("button:not([type=submit])")),Dn?.actual()&&(Dn.material.uniforms.uGrosor.value=9e-4+5e-4*(.5+.5*Math.sin(i/260))),Wo.value=Dn?.actual()&&B.modo==="normal"?1:0,B.modo==="ocular"){try{jv()}catch(s){ti(s,"pintar la lectura")}Hv()}else yt.updateMatrixWorld(),la.value.copy(pT).transformDirection(yt.matrixWorldInverse),Bt.render(Yt,yt),ma.cuadro(i),Vv(i),Ps?.colocar(),Dn?.colocar(),Dn?.actual()&&(Hi=!0)}var xv=!1;function qv(){if(xv)return;xv=!0,ae("b-sonido").hidden=!1,ae("portada").hidden=!0,ae("escena").hidden=!1,ae("lienzo").appendChild(Bt.domElement),al(),new ResizeObserver(()=>{al(),rl?.limites(),B.modo==="normal"&&!va&&!Mn&&tf(lh(cl))}).observe(ae("lienzo")),new ResizeObserver(ht).observe(tn),En=new Yc(yt,Bt.domElement),Object.assign(En,{enableDamping:!0,enablePan:!1,minDistance:.08,maxDistance:2.4,maxPolarAngle:1.52,rotateSpeed:.8}),En.addEventListener("start",()=>{va=!0}),Ps=e0({contenedor:ae("escena"),camara:yt,lienzo:Bt.domElement}),rl=Qg({camara:yt,controles:En,lienzo:Bt.domElement,mallas:()=>sl,volver:()=>br("completa"),lejos:()=>Math.max(...["completa","boca"].map(e=>{let t=lh(e);return t.p.distanceTo(t.t)})),marco:!0,cambio:ht,activo:()=>B.modo==="normal"&&!Mn&&!ct,libre:e=>!il(e)&&!(B.conocer&&cf(e))}),Wi=document.createElement("div"),Wi.id="o-campo",Wi.className="o-campo",Wi.hidden=!0,ae("ocular-pista").after(Wi),br("completa",!0),UT(),GT();let i=e=>{ae("cargando").textContent="No se pudo cargar la mesa.",yv(e)};Promise.all([Promise.all(tT),nT]).then(([e,t])=>{xt=t,window.__probeta.L=xt,gr=xt.datos.partes.map(s=>({key:s.id_ficha||s.nodo,nodo:s.nodo,f:[s.nombre,s.para_que,s.como,s.error],punto:s.punto}));let n={piedra:"la piedra",canicas:"las canicas",tornillo:"el tornillo"},r={piedra:"Cabe por la boca: 2 × 2 × 4 cm.",canicas:"Cinco, una sobre otra: luego divides entre 5.",tornillo:"De acero: chico y pesado."};ga=Object.fromEntries(xt.resultado.muestras.filter(s=>s.alto_en_la_probeta_mm).map(s=>[s.id,{...s,volumen:s.volumen_mL,alto:s.alto_en_la_probeta_mm,corto:n[s.id]||s.nombre,nota_corta:r[s.id]||""}]));let a=new jc().setMeshoptDecoder(qg);return Promise.all(e.map(s=>new Promise((o,l)=>a.parse(s,"",c=>o(c.scene),l)))).then(s=>{MT(s),DT(),ef(null),ae("cargando").hidden=!0,br("completa",!0),ht(),YT(),av(Yt,ma.p.texturas),ma.p.contornoMin>0&&Wp(Yt,ma.p.contornoMin),document.dispatchEvent(new Event("probeta-listo")),t0({clave:"probeta-bienvenida-v1",tarjetas:[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se usa con tu mano",texto:"Deja el dedo sobre el vaso con agua: se inclina y vierte en la probeta. Arrastra la boca de la probeta para inclinarla."},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}]})})}).catch(i),Bt.setAnimationLoop(e=>{try{qT(e)}catch(t){yv(t),Hi=!0}})}var XT=.14;function YT(){Yt.traverse(i=>{if(!i.isMesh||i.material?.userData?.tipo!=="vidrio"||i.userData.cvVasoClaro||!i.material.uniforms?.uOpacidad)return;let e=i;for(;e&&!/^vaso/.test(e.name||"");)e=e.parent;if(!e)return;let t=i.material.clone();t.uniforms={...i.material.uniforms,uOpacidad:{value:XT}},t.userData={...i.material.userData},i.material=t,i.userData.cvVasoClaro=!0})}function yv(i){ti(i,"probeta")}ae("empezar").addEventListener("click",qv);document.querySelectorAll("#vistas button").forEach(i=>i.addEventListener("click",()=>br(i.dataset.vista)));ae("b-ocular").addEventListener("click",hf);ae("o-volver").addEventListener("click",Os);ae("ocular").addEventListener("click",i=>{performance.now()-Wv<450&&(i.stopPropagation(),i.preventDefault())},!0);ae("o-nivel").addEventListener("click",()=>{B.ojosMeta=null,B.ojos=0,Vn()});ae("o-verter10").addEventListener("click",()=>af(10));ae("o-verter1").addEventListener("click",()=>af(1));ae("o-verfoto").addEventListener("click",()=>{uh.i=0,fl()});ae("foto-otra").addEventListener("click",()=>{uh.i++,fl()});ae("foto-cerrar").addEventListener("click",()=>fl(!1));ae("b-laminilla").addEventListener("click",()=>pl());ae("cajon-cerrar").addEventListener("click",()=>pl(!1));document.querySelectorAll(".b-paso button").forEach(i=>i.addEventListener("click",()=>{i.dataset.ojos?fh(+i.dataset.ojos*5):i.dataset.gota&&Fv(+i.dataset.gota)}));document.querySelector(".b-paso[data-control=mirar]").addEventListener("keydown",i=>{(i.key==="ArrowUp"||i.key==="ArrowDown")&&(i.preventDefault(),fh(i.key==="ArrowUp"?5:-5))});ae("b-responder").addEventListener("click",()=>xa(!0));ae("o-responder").addEventListener("click",()=>xa(!0));ae("respuesta-cerrar").addEventListener("click",()=>xa(!1));ae("respuesta-forma").addEventListener("submit",i=>{i.preventDefault();let e=mh(ae("respuesta-valor").value);typeof e=="string"&&(ae("respuesta-nota").textContent=e,ae("respuesta-nota").hidden=!1)});ae("b-guia").addEventListener("click",()=>ll(!Ut.G.activa));ae("pasos-cerrar").addEventListener("click",()=>ll(!1));ae("pasos-barra").addEventListener("click",()=>{let i=!ae("pasos").classList.contains("desplegada");ae("pasos").classList.toggle("desplegada",i),ae("pasos-barra").setAttribute("aria-expanded",String(i))});ae("pasos-min").addEventListener("click",()=>ae("pasos").classList.add("minimizada"));ae("pasos-pastilla").addEventListener("click",()=>ae("pasos").classList.remove("minimizada"));ae("b-conocer").addEventListener("click",()=>dl());ae("b-usar").addEventListener("click",()=>dl(!1));ae("b-recorrido").addEventListener("click",kv);ae("rec-ant").addEventListener("click",()=>gh(Hn.i-1));ae("rec-sig").addEventListener("click",()=>gh(Hn.i+1));ae("ficha-cerrar").addEventListener("click",()=>{Hn.activo?zv():(ae("ficha").hidden=!0,Dn.quitar())});ae("b-prueba").addEventListener("click",()=>_r?.abrir(!0));ae("prueba-cerrar").addEventListener("click",()=>_r?.abrir(!1));ae("resumen-ok").addEventListener("click",()=>ul(!1));ae("resumen-cerrar").addEventListener("click",()=>ul(!1));ae("resumen-nueva").addEventListener("click",()=>{ji.reiniciar(),ul(!0)});ae("aviso-cerrar").addEventListener("click",hl);ae("b-sonido").addEventListener("click",()=>{let i=v0();ae("b-sonido").dataset.activo=String(i),ae("b-sonido").setAttribute("aria-label",i?"Silenciar":"Activar sonido")});addEventListener("keydown",i=>{i.key==="Escape"&&(ae("respuesta").hidden?ae("cajon").hidden?ae("foto-tarjeta").hidden?B.modo==="ocular"&&Os():fl(!1):pl(!1):xa(!1))});window.__probeta={sonda3d:()=>(Bt.render(Yt,yt),Vv(performance.now(),!0).ultima),campoDebe:()=>Hv.debe(),E:B,G:Me,estado:Ns,abrirOcular:hf,cerrarOcular:Os,inclinar:Iv,ponerDePie:Dv,revisar:Nv,protector:Ov,sostenerVaso:Qp,verterYa:af,goteroEmpezar:dh,goteroSacar:ph,goteroSoltar:sf,unaGota:Fv,meterSolido:Uv,moverOjos:fh,responder:mh,abrirGuia:ll,abrirCajon:pl,abrirFoto:fl,abrirRespuesta:xa,modoConocer:dl,ficha:of,abrirRecorrido:kv,irA:br,irParte:gh,abrirResumen:ul,aviso:on,guia:()=>({activa:Ut?.G.activa,paso:Ut?.G.paso,de:xt?.guiame.length,id:xt?.guiame[Ut?.G.paso]?.id||null,control:en?.control||null}),prueba:()=>_r,reto:()=>_r?.actual()?.id,sesion:()=>JSON.parse(JSON.stringify(ji.datos())),seleccion:()=>Dn?.actual()?.nombre||null,fichas:()=>gr.length,puntoQue(i,e){for(let t=0;t<=70;t+=4)for(let n=0;n<(t?12:1);n++){let r=Math.round(i.x+t*Math.cos(n*Math.PI/6)),a=Math.round(i.y+t*Math.sin(n*Math.PI/6));if(document.elementFromPoint(r,a)!==Bt.domElement)continue;let s=il({clientX:r,clientY:a});if(s&&e(s))return{x:r,y:a}}return i},pantalla(i){return yt.updateMatrixWorld(),ii.updateMatrixWorld(!0),Yt.updateMatrixWorld(!0),i==="probeta"?this.puntoQue(Vi(fn.localToWorld(new w(0,On*.8,0))),e=>e.control==="probeta"):i==="base"?this.puntoQue(Vi(fn.localToWorld(new w(0,.03,0))),e=>e.control==="probeta"):i==="boca"?Vi(fn.localToWorld(new w(0,On,0))):i==="vaso"?this.puntoQue(Vi(fa.localToWorld(new w(0,Is*.5,0))),e=>e.control==="verter"):i==="gotero"?this.puntoQue(Vi(Ei.localToWorld(new w(0,.12,0))),e=>e.control==="gotero"):i==="solido"?this.puntoQue(Vi(ni[B.solido_elegido].localToWorld(new w(0,.01,0))),e=>e.control==="solido"):i==="protector"?this.puntoQue(Vi(sn.probeta_protector.getWorldPosition(new w)),e=>e.control==="protector"):null},pantallaGoteroCampo(){let i=ri?.gotero;if(!i)return null;let e=tn.getBoundingClientRect();return{x:e.left+(i.x0+i.x1)/2/ri.dpr,y:e.top+(i.y1-40)/ri.dpr}},bajo:(i,e)=>il({clientX:i,clientY:e}),aLaVista(){let i=en,e=i?.control;if(!i||B.modo!=="normal"||!Si[e])return null;let t={verter:"vaso",meter_solido:"solido",protector:"protector",gotero:"gotero"}[e]||(i.id==="de_pie"||i.id==="guardar"?"base":"probeta"),n={vaso:"verter",solido:"solido",protector:"protector",gotero:"gotero"}[t]||"probeta",r=this.pantalla(t);if(!r)return null;let a=Bt.domElement.getBoundingClientRect(),s=il({clientX:r.x,clientY:r.y}),o=r.x>=a.left&&r.x<=a.right&&r.y>=a.top&&r.y<=a.bottom,l=s?.control===n,c=document.elementFromPoint(r.x,r.y)===Bt.domElement,h=new bt;for(let _ of Si[e].mallas)h.expandByObject(_);(e==="revisar"||e==="leer"||e==="inclinar"||e==="mirar")&&h.expandByObject(sn.probeta_cuerpo);let u=1/0,f=-1/0,p=1/0,d=-1/0,v=new w;yt.updateMatrixWorld();for(let _=0;_<8;_++){v.set(_&1?h.max.x:h.min.x,_&2?h.max.y:h.min.y,_&4?h.max.z:h.min.z).project(yt);let y=a.left+(v.x+1)/2*a.width,x=a.top+(1-v.y)/2*a.height;u=Math.min(u,y),f=Math.max(f,y),p=Math.min(p,x),d=Math.max(d,x)}let g=Ps?.el&&!Ps.el.hidden?Ps.el.getBoundingClientRect():null,m=g&&{x:g.left+g.width/2,y:g.bottom},b=m?m.x>=u-12&&m.x<=f+12&&m.y>=p-40&&m.y<=d:null;return{id:i.id,c:e,dentro:o,tocable:l,libre:c,flecha:b,punta:m&&[Math.round(m.x),Math.round(m.y)],pieza:[u,p,f,d].map(Math.round),x:Math.round(r.x),y:Math.round(r.y)}},listo:()=>!!Ut,cambio:ht,sonido:g0,cam:()=>yt.position.toArray().map(i=>+i.toFixed(5)),irPaso(i){Ut.G.paso=i,Ut.G.marcados=i,ht()},camaraKit:()=>rl,ponerCam(i,e){yt.position.set(...i),e&&En.target.set(...e),En.update(),va=!0,ht()},objetivo:()=>En.target.toArray(),viajando:()=>!!Mn,vista:()=>cl,pintarCampo:jv,quieto:()=>!Mn&&!Me.cayendo&&!_t&&Me.k>=1&&vr===0&&B.ojosMeta===null,medidas:()=>({bocaY:On,vasoR:tl,vasoH:Is,nivelY:Sn?.nivel,capacidad:Sn?.capacidad(),total:Sn?.total,calibracion:Sn?.calibracion})};ah&&ah!=="frio"&&qv();
